import { describe, expect, it } from "vitest";
import { initializeBattle, playCard, endTurn } from "../src/game/core/battle";
import { GlobalEffectManager } from "../src/game/effects/GlobalEffectManager";
import { cards } from "../src/game/cards/definitions";
import { level01 } from "../src/game/levels/level01";
import { stagePools } from "../src/game/levels/pools";
import type { ActionResult, GameState } from "../src/game/types";
const rng = () => 0.999;
function ok(result: ActionResult<GameState>) {
  if (!result.success) throw new Error(result.error);
  return result.state;
}
function setup() {
  return initializeBattle({ ...level01, hardHitRounds: undefined, startingDeck: ["Card_004", "Card_010", "Card_008"],
    enemyActionSequence: [], sequenceEnd: "stop" }, rng);
}
const instance = (definitionId: string, instanceId: string) => ({ definitionId, instanceId });

describe("draw, discard and Find Another Way rules", () => {
  it("starts with three cards and three energy, draws two only on subsequent rounds", () => {
    const state = setup();
    expect(state.player.hand).toHaveLength(3);
    expect(state.player.energy).toBe(3);
    expect(state.modifiers.cardsDrawnPerTurn).toBe(2);
    const next = ok(endTurn(state, rng));
    expect(next.player.hand.slice(3).map(card => card.definitionId)).toEqual(["Card_001", "Card_001"]);
    expect(next.ep).toBe(100); // Generated cards must be played to gain EP.
    expect(next.player.energy).toBe(6);
  });
  it("draws existing cards, reshuffles all discards with a fixed random source, then fills only missing draws", () => {
    const state = setup();
    state.modifiers.cardsDrawnPerTurn = 5;
    state.player.drawPile = [instance("Card_008", "draw")];
    state.player.discardPile = [instance("Card_010", "discard-a"), instance("Card_009", "discard-b")];
    const before = structuredClone(state);
    const next = ok(endTurn(state, () => 0));
    expect(next.player.hand.slice(3).map(card => card.instanceId)).toEqual(["draw", "discard-b", "discard-a", "card-3", "card-4"]);
    expect(next.player.hand.slice(-2).map(card => card.definitionId)).toEqual(["Card_001", "Card_001"]);
    expect(next.player.drawPile).toEqual([]);
    expect(next.player.discardPile).toEqual([]);
    expect(state).toEqual(before);
  });
  it("does not shuffle discards while cards remain in the draw pile", () => {
    const state = setup();
    state.player.drawPile = [instance("Card_008", "a"), instance("Card_009", "b"), instance("Card_010", "c")];
    state.player.discardPile = [instance("Card_008", "d")];
    const next = ok(endTurn(state, () => { throw new Error("Must not shuffle"); }));
    expect(next.player.drawPile.map(card => card.instanceId)).toEqual(["c"]);
    expect(next.player.discardPile).toEqual(state.player.discardPile);
  });
  it("puts an action in discard only after resolving and allows the same instance again when redrawn", () => {
    let state = setup();
    state.player.hand = [state.player.hand[0]]; // Draw-one action; it cannot draw itself.
    state = ok(playCard(state, "card-0", rng));
    expect(state.player.hand.map(card => card.definitionId)).toEqual(["Card_001"]);
    expect(state.player.discardPile.map(card => card.instanceId)).toEqual(["card-0"]);
    const original = cards.Card_001;
    try {
      cards.Card_001 = { ...original, effects: [{ type: "draw", amount: 1 }] };
      state = ok(playCard(state, state.player.hand[0].instanceId, rng));
      expect(state.player.hand[0].instanceId).toBe("card-0");
      state = ok(playCard(state, "card-0", rng));
      expect(state.round).toBe(1);
      expect(state.player.discardPile.map(card => card.instanceId)).toEqual(["card-0"]);
      expect(state.player.energy).toBe(7);
    } finally { cards.Card_001 = original; }
  });
  it("uses the same fallback for scheduled, normal and immediate draws with unique IDs even after removal", () => {
    let state = setup();
    GlobalEffectManager.schedule(state, { kind: "card", id: "Card_026" }, 1, 2, undefined, "draw");
    state = ok(endTurn(state, rng));
    const generated = state.player.hand.slice(3);
    expect(generated).toHaveLength(3);
    for (const card of generated) state = ok(playCard(state, card.instanceId, rng));
    expect(state.ep).toBe(109);
    state = ok(playCard(state, "card-0", rng));
    state = ok(endTurn(state, rng));
    const all = [...state.player.hand, ...state.player.drawPile, ...state.player.discardPile];
    expect(new Set(all.map(card => card.instanceId)).size).toBe(all.length);
    expect(all.some(card => generated.some(old => old.instanceId === card.instanceId))).toBe(false);
  });
  it.each([98, 99])("respects the hand limit at %s without deferring generated cards", (size) => {
    const state = setup();
    state.player.hand = Array.from({ length: size }, (_, i) => instance("Card_010", `full-${i}`));
    const next = ok(endTurn(state, rng));
    expect(next.player.hand).toHaveLength(99);
    expect(next.nextCardInstanceId - state.nextCardInstanceId).toBe(99 - size);
    next.player.hand = [];
    expect(ok(endTurn(next, rng)).player.hand).toHaveLength(2);
  });
  it("does not generate or reshuffle when draw count is zero", () => {
    const state = setup();
    state.modifiers.cardsDrawnPerTurn = 0;
    state.player.discardPile = [instance("Card_010", "discard")];
    const next = ok(endTurn(state, rng));
    expect(next.player.hand).toEqual(state.player.hand);
    expect(next.player.discardPile).toEqual(state.player.discardPile);
    expect(next.nextCardInstanceId).toBe(state.nextCardInstanceId);
  });
  it("rolls back energy, movement, generated IDs and effects when a later effect fails", () => {
    const original = cards.Card_004;
    const state = setup();
    const before = structuredClone(state);
    try {
      cards.Card_004 = { ...original, effects: [...original.effects, { type: "modifiers", changes: { cardsDrawnPerTurn: -3 } }] };
      expect(playCard(state, "card-0", rng)).toEqual({ success: false, error: "invalidModifier" });
      expect(state).toEqual(before);
    } finally { cards.Card_004 = original; }
  });
  it("registers Card_001 only as a shared generated event and removes it after immediate EP", () => {
    expect(cards.Card_001).toMatchObject({ name: { en: "Find Another Way", "zh-CN": "另辟蹊径" }, cost: 0, cardType: "event", removeAfterUse: true,
      environmentalDescription: { "zh-CN": "当一种方法无法解决环境问题时，可以尝试减少需求、重复利用资源，或选择环境影响更小的替代方案。有效的解决方案应预防污染，而非仅将污染转移到别处。" } });
    for (const pool of Object.values(stagePools)) expect(pool.cardIds).not.toContain("Card_001");
    const state = setup();
    state.player.hand = [instance("Card_001", "fallback")];
    state.player.energy = 0;
    const next = ok(playCard(state, "fallback", rng));
    expect(next.ep).toBe(103);
    expect(next.player.energy).toBe(0);
    expect(next.player.hand).toEqual([]);
    expect(next.player.discardPile).toEqual([]);
    expect(next.player.activeEffects).toEqual([]);
    expect(next.ongoingEffects).toEqual([]);
  });
  it("checks the final threshold after playing fallback and does not draw after the final round", () => {
    let state = setup();
    state.level.maxRounds = 1;
    state.level.EPThreshold = 103;
    state.player.hand = [instance("Card_001", "fallback")];
    state = ok(playCard(state, "fallback", rng));
    state = ok(endTurn(state, rng));
    expect([state.ep, state.result, state.player.hand.length]).toEqual([103, "victory", 0]);
    expect(endTurn(state).success).toBe(false);
    expect(playCard(state, "fallback").success).toBe(false);
  });
});
