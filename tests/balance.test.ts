import { describe, expect, it } from "vitest";
import { balanceCards, campusCardIds, cityCardIds } from "../src/game/cards/balance";
import { cards } from "../src/game/cards/definitions";
import { balanceIntents, campusIntentIds, cityIntentIds } from "../src/game/enemies/balance";
import { enemyActions } from "../src/game/enemies/definitions";
import { initializeBattle, playCard, endTurn } from "../src/game/core/battle";
import { GlobalEffectManager } from "../src/game/effects/GlobalEffectManager";
import { level01 } from "../src/game/levels/level01";
import { initializeLevel } from "../src/game/core/initializeLevel";
import { stagePools } from "../src/game/levels/pools";
import type { ActionResult, GameState } from "../src/game/types";
const rng = () => 0.999;
function ok(result: ActionResult<GameState>) {
  if (!result.success) throw new Error(result.error);
  return result.state;
}
function setup(id: string) {
  return initializeBattle({ ...level01, maxRounds: 10, startingDeck: [id, id, id, id], enemyActionSequence: [], sequenceEnd: "stop" }, rng);
}
describe("approved stage balance", () => {
  it("registers 7+7 cards and 7+5 intents, isolates pools and leaves City locked", () => {
    expect(campusCardIds).toHaveLength(7);
    expect(cityCardIds).toHaveLength(7);
    expect(campusIntentIds).toHaveLength(7);
    expect(cityIntentIds).toHaveLength(7);
    expect(balanceCards.some((card) => card.name.en === "Print Cookbooks")).toBe(false);
    expect(level01.startingDeck).toEqual(stagePools.Level_01.cardIds);
    expect(level01.enemyActionSequence).toEqual(stagePools.Level_01.intentIds);
    expect(stagePools.Level_02.cardIds).toEqual(cityCardIds);
    expect(campusCardIds.filter((id) => cityCardIds.includes(id))).toEqual([]);
    for (const card of balanceCards) expect(cards[card.id]).toBe(card);
    for (const intent of balanceIntents) expect(enemyActions[intent.id]).toBe(intent);
    expect(initializeLevel(2)).toEqual({ success: false, error: "unavailableLevel" });
    const state = initializeBattle(level01, rng);
    expect([state.ep, state.player.energy, state.player.hand.length]).toEqual([100, 4, 4]);
    expect([level01.maxRounds, level01.EPThreshold]).toEqual([5, 100]);
    expect(cards.Card_001.references).toHaveLength(1);
  });
  it.each(balanceCards)("applies cost, timing, lifetime and expiration for $id", (card) => {
    const state = setup(card.id);
    state.player.energy = card.cost;
    const before = structuredClone(state);
    let played = ok(playCard(state, state.player.hand[0].instanceId, rng));
    expect(state).toEqual(before);
    expect(played.player.energy).toBe(0);
    expect(playCard(played, state.player.hand[0].instanceId).success).toBe(false);
    const effect = card.effects[0];
    if (effect.type === "ep") {
      expect(played.ep).toBe(100 + effect.amount);
      expect(ok(endTurn(played, rng)).ep).toBe(played.ep);
      expect(card.resourceCategory).toBe("energy");
    } else if (effect.type === "ongoing") {
      expect(played.ep).toBe(100);
      played = ok(endTurn(played, rng));
      expect(played.ep).toBe(100);
      expect(played.ongoingEffects[0].remaining).toBe(effect.duration);
      for (let i = 1; i <= effect.duration; i++) {
        played = ok(endTurn(played, rng));
        expect(played.ep).toBe(100 + effect.amount * i);
      }
      expect(played.ongoingEffects).toEqual([]);
      expect(played.player.activeEffects).toEqual([]);
      expect(ok(endTurn(played, rng)).ep).toBe(played.ep);
    }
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
    expect(state.player.energy).toBe(4);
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
    expect(balanceCards.map((card) => [card.cost, card.effects[0].type === "ongoing" ? card.effects[0].amount * card.effects[0].duration : card.effects[0].type === "ep" ? card.effects[0].amount : 0])).toEqual([
      [2, 15], [1, 9], [2, 12], [2, 13], [0, 4], [3, 28], [3, 24],
      [1, 7], [2, 12], [1, 8], [0, 4], [1, 8], [3, 28], [3, 24],
    ]);
    expect(balanceIntents.map((intent) => [intent.epLoss, intent.ongoingEffects?.[0]?.amount ?? 0, intent.ongoingEffects?.[0]?.duration ?? 0])).toEqual([
      [9, 0, 0], [10, 0, 0], [11, 0, 0], [8, 0, 0], [0, -5, 3], [0, -8, 3], [8, -7, 3],
      [8, 0, 0], [10, 0, 0], [0, -6, 2], [7, 0, 0], [8, 0, 0],
    ]);
  });
  it("includes delayed enemy damage in the final threshold check", () => {
    let state = setup("Card_010");
    state.level.maxRounds = 2;
    state.level.EPThreshold = 95;
    state.level.enemyActionSequence = ["EnemyAction_008"];
    state = ok(endTurn(state, rng));
    state = ok(endTurn(state, rng));
    expect([state.ep, state.result]).toEqual([95, "victory"]);
  });
  it("preserves carryover and clamps the City energy penalty", () => {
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
    expect(state.ep).toBe(105);
    expect(state.ongoingEffects.map((effect) => effect.remaining)).toEqual([2, 3]);
    state = ok(endTurn(state, rng));
    state = ok(endTurn(state, rng));
    expect(state.player.activeEffects).toHaveLength(1);
    state = ok(endTurn(state, rng));
    expect(state.ep).toBe(130);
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
    state.level.enemyActionSequence = ["EnemyAction_004"];
    state.modifiers.EPChangePerTurn = 100;
    expect(ok(endTurn(state, rng)).ep).toBe(0);
  });
  it("resolves final scheduled EP before threshold and grants no future benefits", () => {
    let state = setup("Card_006");
    state.level.maxRounds = 2;
    state.level.EPThreshold = 105;
    state = ok(playCard(state, state.player.hand[0].instanceId, rng));
    state = ok(endTurn(state, rng));
    state = ok(endTurn(state, rng));
    expect([state.ep, state.result]).toEqual([105, "victory"]);
    expect(state.ongoingEffects[0].remaining).toBe(2);
    expect(endTurn(state).success).toBe(false);
    const final = setup("Card_006");
    final.level.maxRounds = 1;
    final.level.EPThreshold = 101;
    const played = ok(playCard(final, final.player.hand[0].instanceId, rng));
    expect(ok(endTurn(played, rng)).result).toBe("defeat");
  });
});

it("provides bilingual context arrays for every balance intent", () => {
  for (const intent of balanceIntents) {
    for (const language of ["en", "zh-CN"] as const) {
      expect(intent.context?.[language]?.length).toBeGreaterThan(0);
      expect(intent.context?.[language].every((paragraph) => paragraph.trim().length > 0)).toBe(true);
    }
  }
});
