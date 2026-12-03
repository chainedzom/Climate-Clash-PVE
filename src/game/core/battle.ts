import type {
  ActionResult,
  CardEffect,
  CardInstance,
  GameState,
  LevelConfig,
  ModifierSource,
  RandomSource,
} from "../types";
import { cards } from "../cards/definitions";
import {
  defaultModifiers,
  GlobalEffectManager,
} from "../effects/GlobalEffectManager";
import { resolveEnemyAction } from "../enemies/resolveEnemyAction";
import { generateIntentSchedule } from "../enemies/EnemyIntentManager";
import { changeEP } from "./changeEP";
export function shuffle<T>(items: T[], random: RandomSource): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const value = random();
    if (value < 0 || value >= 1 || !Number.isFinite(value))
      throw new Error("随机源必须返回 [0,1)");
    const j = Math.floor(value * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function draw(state: GameState, amount: number, random: RandomSource) {
  for (let i = 0; i < amount && state.player.hand.length < 99; i++) {
    if (!state.player.drawPile.length) {
      state.player.drawPile = shuffle(state.player.discardPile, random);
      state.player.discardPile = [];
    }
    const card = state.player.drawPile.shift();
    if (card) state.player.hand.push(card);
    else state.player.hand.push({
      instanceId: `card-${state.nextCardInstanceId++}`,
      definitionId: "Card_001",
    });
  }
}
function beginRound(state: GameState, random: RandomSource) {
  const due = state.delayed.filter((item) => item.dueRound <= state.round);
  state.delayed = state.delayed.filter((item) => item.dueRound > state.round);
  for (const item of due) {
    changeEP(state, item.effect.amount);
    if (state.result !== "playing") return;
  }
  state.player.energy = Math.min(
    999,
    state.player.energy + state.modifiers.energyGainedPerTurn,
  );
  GlobalEffectManager.resolveTurnStart(state, (amount) => draw(state, amount, random));
  if (state.round > 1) draw(state, state.modifiers.cardsDrawnPerTurn, random);
}
export function initializeBattle(
  level: LevelConfig,
  random: RandomSource = Math.random,
  intentSeed?: number,
): GameState {
  if (
    level.maxRounds < 1 ||
    level.startingDeck.some((id) => !cards[id]) ||
    level.initialHandSize !== 3
  )
    throw new Error("关卡配置无效");
  const pile = shuffle(
    level.startingDeck.map(
      (definitionId, i): CardInstance => ({
        instanceId: `card-${i}`,
        definitionId,
      }),
    ),
    random,
  );
  const seedValue = intentSeed === undefined ? random() : undefined;
  if (seedValue !== undefined && (!Number.isFinite(seedValue) || seedValue < 0 || seedValue >= 1)) {
    throw new Error("Invalid random source");
  }
  const seed = intentSeed ?? Math.floor(seedValue! * 4294967296);
  const intentSchedule = level.hardHitRounds === undefined ? undefined : generateIntentSchedule(level, seed);
  const state: GameState = {
    nextCardInstanceId: level.startingDeck.length,
    level: structuredClone(level),
    round: 1,
    ep: Math.max(0, level.initialEP),
    result: level.initialEP <= 0 ? "defeat" : "playing",
    player: {
      energy: 0,
      hand: pile.splice(0, level.initialHandSize),
      drawPile: pile,
      discardPile: [],
      activeEffects: [],
    },
    enemy: { id: level.enemyId, intentIndex: 0, intentSeed: seed, intentSchedule },
    modifiers: { ...defaultModifiers },
    modifierSources: [],
    ongoingEffects: [],
    delayed: [],
    log: [{ type: "start" }],
  };
  if (state.result === "playing") beginRound(state, random);
  return state;
}
export function cardUnavailable(
  state: GameState,
  instance: CardInstance,
): string | null {
  if (state.result !== "playing") return "gameEnded";
  if (state.player.energy < cards[instance.definitionId].cost)
    return "insufficientEnergy";
  return null;
}
function applyEffect(
  state: GameState,
  effect: CardEffect,
  random: RandomSource,
  source: ModifierSource,
  instanceId: string,
): string | null {
  switch (effect.type) {
    case "ongoing":
      GlobalEffectManager.schedule(state, source, effect.amount, effect.duration, instanceId, effect.resource);
      break;
    case "ep":
      changeEP(state, effect.amount);
      break;
    case "energy":
      if (state.player.energy + effect.amount < 0) return "insufficientEnergy";
      state.player.energy = Math.min(999, state.player.energy + effect.amount);
      break;
    case "draw":
      draw(state, effect.amount, random);
      break;
    case "modifiers":
      return GlobalEffectManager.apply(state, effect.changes, source);
    case "delayed":
      state.delayed.push({
        dueRound: state.round + effect.rounds,
        effect: effect.effect,
      });
      break;
  }
  return null;
}
export function playCard(
  current: GameState,
  instanceId: string,
  random: RandomSource = Math.random,
): ActionResult<GameState> {
  const instance = current.player.hand.find(
    (card) => card.instanceId === instanceId,
  );
  if (!instance) return { success: false, error: "cardNotInHand" };
  const error = cardUnavailable(current, instance);
  if (error) return { success: false, error };
  const state = structuredClone(current),
    definition = cards[instance.definitionId];
  state.player.energy -= definition.cost;
  const played = state.player.hand.find(
    (card) => card.instanceId === instanceId,
  )!;
  // A resolving action cannot draw itself before entering the discard pile.
  state.player.hand = state.player.hand.filter((card) => card.instanceId !== instanceId);
  if (definition.cardType === "event" && !definition.removeAfterUse) {
    state.player.activeEffects.push(played);
  }
  for (const effect of definition.effects) {
    const issue = applyEffect(state, effect, random, {
      kind: "card",
      id: definition.id,
    }, instanceId);
    if (issue) return { success: false, error: issue };
    if (state.result !== "playing") break;
  }
  if (definition.cardType === "action") state.player.discardPile.push(played);
  state.log.push({ type: "card", round: state.round, cardId: definition.id });
  return { success: true, state };
}
export function endTurn(
  current: GameState,
  random: RandomSource = Math.random,
): ActionResult<GameState> {
  if (current.result !== "playing")
    return { success: false, error: "gameEnded" };
  const state = structuredClone(current);
  const issue = resolveEnemyAction(state);
  if (issue) return { success: false, error: issue };
  if (state.result !== "playing") return { success: true, state };
  changeEP(state, state.modifiers.EPChangePerTurn);
  state.log.push({ type: "ongoing", amount: state.modifiers.EPChangePerTurn });
  if (state.result !== "playing") return { success: true, state };
  GlobalEffectManager.resolveOngoing(state);
  if (state.result !== "playing") return { success: true, state };
  if (state.round === state.level.maxRounds)
    state.result = state.ep >= state.level.EPThreshold ? "victory" : "defeat";
  else {
    state.round++;
    beginRound(state, random);
  }
  return { success: true, state };
}
