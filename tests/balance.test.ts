import { describe, expect, it } from "vitest";
import { level1Cards, level1CardIds as campusCardIds } from "../src/game/cards/level1";
import { level2Cards, level2CardIds as cityCardIds } from "../src/game/cards/level2";
import { cards } from "../src/game/cards/definitions";
import { level1Intents, level1IntentIds as campusIntentIds } from "../src/game/enemies/level1";
import { level2Intents, level2IntentIds as cityIntentIds } from "../src/game/enemies/level2";
import { enemyActions } from "../src/game/enemies/definitions";
import { initializeBattle, playCard, endTurn } from "../src/game/core/battle";
import { GlobalEffectManager } from "../src/game/effects/GlobalEffectManager";
import { level01 } from "../src/game/levels/level01";
import { initializeLevel } from "../src/game/core/initializeLevel";
import { stagePools } from "../src/game/levels/pools";
import type { ActionResult, GameState } from "../src/game/types";
const balanceCards = [...level1Cards.slice(0, 7), ...level2Cards, level1Cards[7]];
const balanceIntents = [...level1Intents, ...level2Intents.slice(0, 5)];
const rng = () => 0.999;
function ok(result: ActionResult<GameState>) {
  if (!result.success) throw new Error(result.error);
  return result.state;
}
function setup(id: string) {
  return initializeBattle({ ...level01, hardHitRounds: undefined, maxRounds: 10, startingDeck: [id, id, id, id], enemyActionSequence: [], sequenceEnd: "stop" }, rng);
}
describe("approved stage balance", () => {
  it("registers isolated Campus and City pools and opens City", () => {
    expect(campusCardIds).toHaveLength(8);
    expect(cityCardIds).toHaveLength(7);
    expect(campusIntentIds).toHaveLength(7);
    expect(cityIntentIds).toHaveLength(7);
    expect(cards.Card_027.name.en).toBe("Print Cookbooks");
    expect(level01.startingDeck).toEqual(stagePools.Level_01.cardIds);
    expect(level01.enemyActionSequence).toEqual(stagePools.Level_01.intentIds);
    expect(stagePools.Level_02.cardIds).toEqual(cityCardIds);
    expect(campusCardIds.filter((id) => cityCardIds.includes(id))).toEqual([]);
    for (const card of balanceCards) expect(cards[card.id]).toBe(card);
    for (const intent of balanceIntents) expect(enemyActions[intent.id]).toBe(intent);
    expect(initializeLevel(2, rng).success).toBe(true);
    const state = initializeBattle(level01, rng);
    expect([state.ep, state.player.energy, state.player.hand.length]).toEqual([100, 3, 3]);
    expect([level01.maxRounds, level01.EPThreshold]).toEqual([5, 100]);
    expect(cards.Card_001.environmentalDescription.en).toContain("now it's time to FIND ANOTHER WAY!");
  });
  it.each(balanceCards)("applies cost, timing, lifetime and expiration for $id", (card) => {
    const state = setup(card.id);
    state.player.energy = card.cost;
    const before = structuredClone(state);
    let played = ok(playCard(state, state.player.hand[0].instanceId, rng));
    expect(state).toEqual(before);
    expect(played.player.energy).toBe(0);
    expect(playCard(played, state.player.hand[0].instanceId).success).toBe(false);
    const immediate = card.effects.reduce((sum, effect) => sum + (effect.type === "ep" ? effect.amount : 0), 0);
    const ongoing = card.effects.filter(effect => effect.type === "ongoing");
    expect(played.ep).toBe(100 + immediate);
    expect(played.player.activeEffects).toHaveLength(card.cardType === "event" ? 1 : 0);
    expect(played.player.discardPile).toHaveLength(card.cardType === "action" ? 1 : 0);
    expect(played.ongoingEffects.map(effect => [effect.startRound, effect.remaining])).toEqual(ongoing.map(effect => [1, effect.duration]));
    const duration = Math.max(1, ...ongoing.map(effect => effect.duration));
    for (let turn = 1; turn <= duration; turn++) {
      played = ok(endTurn(played, rng));
      expect(played.ep).toBe(100 + immediate + ongoing.reduce((sum, effect) => sum + effect.amount * Math.min(turn, effect.duration), 0));
    }
    expect(played.ongoingEffects).toEqual([]);
    expect(played.player.activeEffects).toEqual([]);
    expect(ok(endTurn(played, rng)).ep).toBe(played.ep);
    if (card.cost > 0) {
      state.player.energy = card.cost - 1;
      const snapshot = structuredClone(state);
      expect(playCard(state, state.player.hand[0].instanceId)).toEqual({ success: false, error: "insufficientEnergy" });
      expect(state).toEqual(snapshot);
    }
  });
  it.each(balanceIntents)("executes immediate and future components for $id", (intent) => {
    let state = setup("Card_010");
    state.level.enemyActionSequence = [intent.id];
    state.player.energy = 0;
    state = ok(endTurn(state, rng));
    expect(state.ep).toBe(100 - intent.epLoss);
    expect(state.player.energy).toBe(3);
    const effect = intent.ongoingEffects?.[0];
    if (effect) {
      expect(state.ongoingEffects[0].remaining).toBe(effect.duration);
      for (let i = 1; i <= effect.duration; i++) {
        state = ok(endTurn(state, rng));
        expect(state.ep).toBe(100 - intent.epLoss + i * effect.amount);
      }
      expect(state.ongoingEffects).toEqual([]);
      expect(ok(endTurn(state, rng)).ep).toBe(state.ep);
    }
  });
  it("matches the approved balance table independently of the effect resolver", () => {
    expect(balanceCards.map((card) => [card.cost, card.effects.reduce((sum, effect) => sum + (effect.type === "ongoing" ? effect.amount * effect.duration : effect.type === "ep" ? effect.amount : 0), 0)])).toEqual([
      [3, 44], [1, 16], [2, 18], [2, 20], [3, 27], [3, 30], [2, 22],
      [3, 50], [1, 15], [3, 30], [3, 32], [3, 38], [3, 35], [1, 7], [1, 0],
    ]);
    expect(balanceIntents.map((intent) => [intent.epLoss, intent.ongoingEffects?.[0]?.amount ?? 0, intent.ongoingEffects?.[0]?.duration ?? 0])).toEqual([
      [0, -6, 4], [0, -7, 4], [12, -3, 4], [15, -3, 4], [25, 0, 0], [55, 0, 0], [60, 0, 0],
      [0, -8, 4], [15, -4, 4], [22, 0, 0], [26, 0, 0], [30, 0, 0],
    ]);
  });
  it("includes delayed enemy damage in the final threshold check", () => {
    let state = setup("Card_010");
    state.level.maxRounds = 2;
    state.level.EPThreshold = 75;
    state.level.enemyActionSequence = ["EnemyAction_008"];
    state = ok(endTurn(state, rng));
    state = ok(endTurn(state, rng));
    expect([state.ep, state.result]).toEqual([75, "victory"]);
  });
  it("preserves carryover without a City energy penalty", () => {
    const state = setup("Card_010");
    state.level.enemyActionSequence = ["EnemyAction_015"];
    state.player.energy = 5;
    expect(ok(endTurn(state, rng)).player.energy).toBe(8);
  });
  it("stacks independently and removes each expired event instance", () => {
    let state = setup("Card_006");
    state.player.energy = 20;
    state = ok(playCard(state, state.player.hand[0].instanceId, rng));
    state = ok(endTurn(state, rng));
    state = ok(playCard(state, state.player.hand[0].instanceId, rng));
    state = ok(endTurn(state, rng));
    expect(state.ep).toBe(143);
    expect(state.ongoingEffects.map((effect) => effect.remaining)).toEqual([2, 3]);
    state = ok(endTurn(state, rng));
    state = ok(endTurn(state, rng));
    expect(state.player.activeEffects).toHaveLength(1);
    state = ok(endTurn(state, rng));
    expect(state.ep).toBe(188);
    expect(state.player.activeEffects).toHaveLength(0);
    state = ok(endTurn(state, rng));
    expect(state.ep).toBe(188);
    expect(state.player.activeEffects).toEqual([]);
  });
  it("checks defeat after each reduction before later recovery", () => {
    const state = setup("Card_006");
    state.round = 2;
    state.ep = 5;
    GlobalEffectManager.schedule(state, { kind: "enemy", id: "EnemyAction_008" }, -5, 3);
    GlobalEffectManager.schedule(state, { kind: "card", id: "Card_006" }, 100, 3);
    state.ongoingEffects.forEach((effect) => { effect.startRound = 2; });
    const next = ok(endTurn(state, rng));
    expect([next.ep, next.result]).toEqual([0, "defeat"]);
    expect(next.ongoingEffects[1].remaining).toBe(3);
    state.level.enemyActionSequence = ["EnemyAction_008"];
    state.modifiers.EPChangePerTurn = 100;
    expect(ok(endTurn(state, rng)).ep).toBe(0);
  });
  it("resolves final scheduled EP before threshold and grants no future benefits", () => {
    let state = setup("Card_006");
    state.level.maxRounds = 2;
    state.level.EPThreshold = 126;
    state = ok(playCard(state, state.player.hand[0].instanceId, rng));
    state = ok(endTurn(state, rng));
    state = ok(endTurn(state, rng));
    expect([state.ep, state.result]).toEqual([126, "victory"]);
    expect(state.ongoingEffects[0].remaining).toBe(2);
    expect(endTurn(state).success).toBe(false);
    const final = setup("Card_006");
    final.level.maxRounds = 1;
    final.level.EPThreshold = 101;
    const played = ok(playCard(final, final.player.hand[0].instanceId, rng));
    expect(ok(endTurn(played, rng)).result).toBe("victory");
  });
});

it("provides bilingual environmental descriptions for every balance intent", () => {
  for (const intent of balanceIntents) {
    for (const language of ["en", "zh-CN"] as const) {
      expect(intent.environmentalDescription[language].length).toBeGreaterThan(0);
      expect(intent.environmentalDescription[language].split("\n\n").every((paragraph) => paragraph.trim().length > 0)).toBe(true);
    }
  }
});

it("matches every Campus component and its primary resource category", () => {
  expect(campusCardIds.map((id) => {
    const card = cards[id];
    expect(card.resourceCategory).toBe([null, null, "food", "water", "energy", "energy", "air", "food"][campusCardIds.indexOf(id)]);
    return [card.cost, card.cardType, card.effects];
  })).toEqual([
    [3, "event", [{ type: "ep", amount: 8 }, { type: "ongoing", amount: 9, duration: 4 }]],
    [1, "event", [{ type: "ongoing", amount: 4, duration: 4 }]],
    [2, "action", [{ type: "ep", amount: 18 }]],
    [2, "action", [{ type: "ep", amount: 20 }]],
    [3, "action", [{ type: "ep", amount: 27 }]],
    [3, "action", [{ type: "ep", amount: 30 }]],
    [2, "action", [{ type: "ep", amount: 10 }, { type: "ongoing", amount: 3, duration: 4 }]],
    [1, "action", [{ type: "draw", amount: 2 }]],
  ]);
});
it("settles the Campus sequence with same-turn ongoing activation", () => {
  let state = initializeBattle({ ...level01, hardHitRounds: undefined,
    enemyActionSequence: ["EnemyAction_005", "EnemyAction_004", "EnemyAction_007", "EnemyAction_008", "EnemyAction_010"],
  }, rng);
  const turns = [["Card_006"], ["Card_007", "Card_012"], ["Card_011"], ["Card_010"], ["Card_009"]];
  turns.forEach((ids, index) => {
    state.player.hand = ids.map((definitionId) => ({ definitionId, instanceId: "example-" + definitionId }));
    for (const card of [...state.player.hand]) state = ok(playCard(state, card.instanceId, rng));
    state = ok(endTurn(state, rng));
    expect(state.ep).toBe([117, 136, 154, 156, 107][index]);
  });
  expect(state.result).toBe("victory");
});
