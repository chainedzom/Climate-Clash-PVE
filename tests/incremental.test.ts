import { describe, expect, it } from "vitest";
import { oceanCards, oceanCardIds } from "../src/game/cards/ocean";
import { incrementalIntents, oceanIntentIds } from "../src/game/enemies/incremental";
import { cards } from "../src/game/cards/definitions";
import { enemyActions } from "../src/game/enemies/definitions";
import { stagePools } from "../src/game/levels/pools";
import { initializeBattle, playCard, endTurn } from "../src/game/core/battle";
import { initializeLevel } from "../src/game/core/initializeLevel";
import { level01 } from "../src/game/levels/level01";
import { GlobalEffectManager } from "../src/game/effects/GlobalEffectManager";
import type { ActionResult, GameState } from "../src/game/types";
const rng = () => 0.999;
function ok(result: ActionResult<GameState>) {
  if (!result.success) throw new Error(result.error);
  return result.state;
}
function setup(cardId = "Card_026", intentId?: string, maxRounds = 10) {
  return initializeBattle({ ...level01, hardHitRounds: undefined, id: "Level_03", maxRounds,
    startingDeck: Array.from({ length: 20 }, () => cardId),
    enemyActionSequence: intentId ? [intentId] : [], sequenceEnd: "stop",
  }, rng);
}
function play(state: GameState) { return ok(playCard(state, state.player.hand[0].instanceId, rng)); }
function end(state: GameState) { return ok(endTurn(state, rng)); }
describe("incremental City and Ocean content", () => {
  it("adds exactly 7 cards and 9 intents with unique IDs and isolated pools", () => {
    expect(oceanCards).toHaveLength(7);
    expect(incrementalIntents).toHaveLength(9);
    expect(Object.keys(cards)).toHaveLength(27);
    expect(Object.keys(enemyActions)).toHaveLength(24);
    expect(new Set(oceanCards.map((card) => card.id)).size).toBe(7);
    expect(new Set(incrementalIntents.map((intent) => intent.id)).size).toBe(9);
    expect(stagePools.Level_01.cardIds).toHaveLength(8);
    expect(stagePools.Level_01.intentIds).toHaveLength(7);
    expect(stagePools.Level_02.cardIds).toHaveLength(7);
    expect(stagePools.Level_02.intentIds).toHaveLength(7);
    expect(stagePools.Level_02.intentIds.slice(-2)).toEqual(["EnemyAction_016", "EnemyAction_017"]);
    expect(stagePools.Level_03).toEqual({ cardIds: oceanCardIds, intentIds: oceanIntentIds });
    expect(oceanCardIds.filter((id) => stagePools.Level_02.cardIds.includes(id))).toEqual([]);
    for (const id of [2, 3]) expect(initializeLevel(id, rng).success).toBe(true);
    expect(enemyActions.EnemyAction_015.displayName?.en).toBe("Cool an Empty House");
    expect(oceanCards[4].name.en).toBe("Sun Short");
  });
  it.each(oceanCards.slice(0, 5).map((card, i) => ({ card, cost: [2, 1, 0, 1, 1][i], ep: [13, 8, 4, 7, 7][i] })))("resolves $card.id once with the specified cost", ({ card, cost, ep }) => {
    const state = setup(card.id);
    state.player.energy = cost;
    const next = play(state);
    expect(next.ep).toBe(100 + ep);
    expect(next.player.energy).toBe(0);
    expect(next.player.hand).toHaveLength(2);
    expect(next.ongoingEffects).toEqual([]);
    expect(playCard(next, state.player.hand[0].instanceId).success).toBe(false);
    expect(card.resourceCategory).toBe("energy");
    if (cost > 0) {
      state.player.energy = cost - 1;
      const before = structuredClone(state);
      expect(playCard(state, state.player.hand[0].instanceId)).toEqual({ success: false, error: "insufficientEnergy" });
      expect(state).toEqual(before);
    }
  });
  it.each([
    ["EnemyAction_016", 0, -6, 3], ["EnemyAction_017", 8, -6, 3],
    ["EnemyAction_018", 10, 0, 0], ["EnemyAction_019", 0, -5, 3],
    ["EnemyAction_020", 9, 0, 0], ["EnemyAction_021", 10, 0, 0],
    ["EnemyAction_022", 7, 0, 0], ["EnemyAction_023", 14, -6, 2], ["EnemyAction_024", 0, -7, 4],
  ] as const)("resolves %s immediate and lifetime damage exactly", (id, immediate, perTurn, duration) => {
    let state = setup("Card_020", id);
    state = end(state);
    expect(state.ep).toBe(100 - immediate);
    for (let i = 1; i <= duration; i++) {
      state = end(state);
      expect(state.ep).toBe(100 - immediate + perTurn * i);
    }
    expect(state.ongoingEffects).toEqual([]);
    const ep = state.ep;
    expect(end(state).ep).toBe(ep);
    if (id === "EnemyAction_016") expect(state.player.energy).toBe(12); // five gains, three deductions
  });
  it.each([["Card_025", 4, 28], ["Card_026", 3, 21]] as const)("completes %s without early component expiration", (id, duration, lifetime) => {
    let state = play(setup(id));
    expect(state.ep).toBe(100);
    expect(state.player.hand).toHaveLength(2);
    state = end(state); // next turn start only, no earned EP yet
    expect(state.ep).toBe(100);
    expect(state.player.hand.length).toBe(id === "Card_026" ? 5 : 4);
    for (let i = 1; i <= duration; i++) {
      if (i === duration && id === "Card_026") {
        expect(state.ongoingEffects).toHaveLength(1); // draw exhausted; final EP pending
        expect(state.player.activeEffects).toHaveLength(1);
      }
      state = end(state);
      expect(state.ep).toBe(100 + 7 * i);
    }
    expect(state.ep).toBe(100 + lifetime);
    expect(state.player.hand.length).toBe(2 + 2 * (duration + 1) + (id === "Card_026" ? 3 : 0));
    expect(state.player.activeEffects).toEqual([]);
    expect(state.ongoingEffects).toEqual([]);
  });
  it("caps energy penalties at zero after normal gain and preserves carryover", () => {
    let state = setup("Card_020", "EnemyAction_016");
    state.player.energy = 0;
    state.modifiers.energyGainedPerTurn = 0;
    state = end(state);
    expect(state.player.energy).toBe(0);
    expect(state.ongoingEffects.map((effect) => effect.remaining)).toEqual([2, 3]);
    state.modifiers.energyGainedPerTurn = 4;
    state.player.energy = 5;
    state = end(state);
    expect(state.player.energy).toBe(8);
  });
  it.each(["EnemyAction_024", "EnemyAction_016"])("stacks overlapping %s independently", (id) => {
    let state = setup("Card_020", id);
    state.level.enemyActionSequence = [id, id];
    state = end(state);
    state = end(state);
    const epComponents = state.ongoingEffects.filter((effect) => !effect.resource);
    expect(epComponents.map((effect) => effect.remaining)).toEqual(id === "EnemyAction_024" ? [3, 4] : [2, 3]);
    const before = state.ep;
    state = end(state);
    expect(state.ep).toBe(before - (id === "EnemyAction_024" ? 14 : 12));
    while (state.ongoingEffects.length) state = end(state);
    expect(state.ep).toBe(id === "EnemyAction_024" ? 44 : 64);
    if (id === "EnemyAction_016") expect(state.player.energy).toBe(12); // six gains minus six deductions
  });
  it("stacks Tide-Pool instances with independent starts", () => {
    let state = play(setup());
    state = end(state);
    state.player.energy = 10;
    state = play(state);
    state = end(state);
    expect(state.ep).toBe(107);
    expect(state.ongoingEffects.filter((effect) => effect.resource === "draw").map((effect) => effect.remaining)).toEqual([1, 2]);
    while (state.ongoingEffects.length) state = end(state);
    expect(state.ep).toBe(142);
    expect(state.player.activeEffects).toEqual([]);
  });
  it("grants only one future turn when Tide-Pool is played near the end", () => {
    let state = play(setup("Card_026", undefined, 2));
    state.level.EPThreshold = 107;
    state = end(state);
    expect(state.player.hand).toHaveLength(5);
    state = end(state);
    expect([state.ep, state.result]).toEqual([107, "victory"]);
    expect(state.ongoingEffects.map((effect) => effect.remaining)).toEqual([2, 2]);
    expect(endTurn(state).success).toBe(false);
  });
  it("applies only one future Cut Transit turn near the end", () => {
    let state = setup("Card_020", "EnemyAction_016", 2);
    state.level.EPThreshold = 94;
    state = end(end(state));
    expect([state.ep, state.player.energy, state.result]).toEqual([94, 5, "victory"]);
  });
  it("awards no scheduled effects activated in the final round", () => {
    const state = setup("Card_026", "EnemyAction_023", 1);
    state.level.EPThreshold = 86;
    const next = end(play(state));
    expect([next.ep, next.player.hand.length, next.player.energy, next.result]).toEqual([86, 2, 0, "victory"]);
    expect(next.ongoingEffects.every((effect) => effect.remaining === (effect.resource === "draw" || effect.source.kind === "card" ? 3 : 2))).toBe(true);
  });
  it("checks immediate and scheduled defeat before subsequent recovery", () => {
    const immediate = setup("Card_020", "EnemyAction_023");
    immediate.ep = 14;
    immediate.modifiers.EPChangePerTurn = 100;
    const dead = end(immediate);
    expect([dead.ep, dead.result, dead.round]).toEqual([0, "defeat", 1]);
    expect(dead.ongoingEffects).toEqual([]);
    let scheduled = setup("Card_020", "EnemyAction_024");
    scheduled.ep = 7;
    scheduled = end(scheduled);
    GlobalEffectManager.schedule(scheduled, { kind: "card", id: "Card_025" }, 100, 1);
    scheduled.ongoingEffects[1].startRound = 2;
    expect(end(scheduled).ep).toBe(0);
    expect(end(scheduled).result).toBe("defeat");
  });
  it("uses existing reshuffle, exhaustion and hand-limit rules for extra draws", () => {
    let state = play(setup());
    const discarded = state.player.drawPile.splice(0, 2);
    state.player.drawPile = [];
    state.player.discardPile = discarded;
    state = end(state);
    expect(state.player.hand).toHaveLength(5);
    expect(state.player.discardPile).toEqual([]);
    state = end(state);
    expect(state.player.hand).toHaveLength(8);
    expect(state.player.hand.filter((card) => card.definitionId === "Card_001")).toHaveLength(4);
    const full = play(setup());
    full.player.hand = Array.from({ length: 99 }, (_, i) => ({ instanceId: `full-${i}`, definitionId: "Card_020" }));
    const pile = structuredClone(full.player.drawPile);
    const next = end(full);
    expect(next.player.drawPile).toEqual(pile);
    expect(next.player.hand).toHaveLength(99);
    expect(next.ongoingEffects[0].remaining).toBe(2);
  });
});
