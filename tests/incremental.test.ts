import { describe, expect, it } from "vitest";
import { level3Cards as oceanCards, level3CardIds as oceanCardIds } from "../src/game/cards/level3";
import { level3IntentIds as oceanIntentIds } from "../src/game/enemies/level3";
import { enemyActions } from "../src/game/enemies/definitions";
import { initializeBattle, playCard, endTurn } from "../src/game/core/battle";
import { level01 } from "../src/game/levels/level01";
import { level02 } from "../src/game/levels/level02";
import { level03 } from "../src/game/levels/level03";
import { GlobalEffectManager } from "../src/game/effects/GlobalEffectManager";
import type { ActionResult, GameState } from "../src/game/types";
const rng = () => 0.999;
function ok(result: ActionResult<GameState>) {
  if (!result.success) throw new Error(result.error);
  return result.state;
}
function setup(cardId = "Card_020", intentId?: string, maxRounds = 7) {
  return initializeBattle({ ...level03, hardHitRounds: undefined, maxRounds,
    startingDeck: Array.from({ length: 20 }, () => cardId),
    enemyActionSequence: intentId ? [intentId] : [], sequenceEnd: "stop",
  }, rng);
}
const end = (s: GameState) => ok(endTurn(s, rng));
const play = (s: GameState) => ok(playCard(s, s.player.hand[0].instanceId, rng));
const playerRows = [
  [3, 0, 8, 0], [1, 0, 3, 0], [2, 22, 0, 0], [3, 30, 0, 0], [3, 31, 0, 0],
  [3, 33, 0, 0], [3, 34, 0, 0], [3, 17, 3, 0], [1, 10, 0, 1], [1, 0, 0, 2],
];
describe("Ocean numerical design", () => {
  it("maps the ten cards and nine intents in document order and isolates the pools", () => {
    expect(oceanCardIds).toEqual(["Card_020", "Card_021", "Card_022", "Card_023", "Card_024", "Card_025", "Card_026", "Card_028", "Card_029", "Card_030"]);
    expect(oceanIntentIds).toEqual(Array.from({ length: 9 }, (_, i) => `EnemyAction_${String(i + 18).padStart(3, "0")}`));
    expect(oceanCardIds.some(id => level01.startingDeck.includes(id) || level02.startingDeck.includes(id))).toBe(false);
    for (const level of [level01, level02, level03]) {
      const s = initializeBattle(level, rng);
      expect(s.player.hand).toHaveLength(3);
      expect(s.player.energy).toBe(3);
      expect(s.ep).toBe(100);
    }
    for (const [index, card] of oceanCards.slice(7).entries()) {
      expect(card.name).toEqual([
        { en: "Choose Mineral Sunscreen", "zh-CN": "选择矿物防晒霜" },
        { en: "Beach Cleanup", "zh-CN": "海滩清理" },
        { en: "Wash Cars Responsibly", "zh-CN": "负责任地洗车" },
      ][index]);
      expect(card.description).toEqual([
  {
    "en": "Immediately gain 17 EP. Gain 3 EP after the enemy acts on each remaining turn.",
    "zh-CN": "立即获得 17 EP。每回合在敌人行动后获得 3 EP。"
  },
  {
    "en": "Immediately gain 10 EP and draw 1 card.",
    "zh-CN": "立即获得 10 EP，并抽 1 张牌。"
  },
  {
    "en": "Immediately draw 2 cards.",
    "zh-CN": "立即抽 2 张牌。"
  }
][index]);
      expect(card.environmentalDescription.en).not.toBe("");
      expect(card.environmentalDescription["zh-CN"]).not.toBe("");
    }
  });
  it.each(playerRows.map(([cost, ep, ongoing, draw], i) => ({ id: oceanCardIds[i], cost, ep, ongoing, draw, i })))("executes $id with the specified resources and destination", ({ id, cost, ep, ongoing, draw, i }) => {
    const s = setup(id); s.player.energy = cost;
    const next = play(s);
    expect(next.ep).toBe(100 + ep);
    expect(next.player.energy).toBe(0);
    expect(next.player.hand).toHaveLength(2 + draw);
    expect(next.player.activeEffects).toHaveLength(i < 2 ? 1 : 0);
    expect(next.player.discardPile).toHaveLength(i < 2 ? 0 : 1);
    expect(next.ongoingEffects.map(e => [e.amount, e.startRound, e.remaining])).toEqual(ongoing ? [[ongoing, 1, 6]] : []);
    expect(oceanCards[i].cost).toBe(cost);
    expect(oceanCards[i].cardType).toBe(i < 2 ? "event" : "action");
    s.player.energy = cost - 1;
    const before = structuredClone(s);
    expect(playCard(s, s.player.hand[0].instanceId)).toEqual({ success: false, error: "insufficientEnergy" });
    expect(s).toEqual(before);
  });
  it.each([["Card_020", 0, 8], ["Card_021", 0, 3], ["Card_028", 17, 3]] as const)("keeps %s active through the last round then checks victory", (id, immediate, amount) => {
    let s = setup(id); s.level.EPThreshold = 100 + immediate + 6 * amount;
    s = play(s); s = end(s);
    expect(s.ep).toBe(100 + immediate);
    for (let i = 1; i <= 6; i++) { s = end(s); expect(s.ep).toBe(100 + immediate + amount * i); }
    expect(s.result).toBe("victory");
    expect(s.ongoingEffects).toEqual([]);
    expect(s.player.activeEffects).toEqual([]);
    expect(endTurn(s).success).toBe(false);
  });
  it.each([[0, 7], [0, 8], [12, 4], [16, 3], [22, 0], [26, 0], [30, 0], [60, 0], [55, 3]].map(([loss, ongoing], i) => ({ id: oceanIntentIds[i], loss, ongoing, i })))("executes $id immediate loss and delayed pollution", ({ id, loss, ongoing, i }) => {
    let s = setup("Card_022", id); s.ep = 1000;
    s = end(s); expect(s.ep).toBe(1000 - loss);
    expect(enemyActions[id].Hard_Hit).toBe(i >= 7);
    for (let turn = 1; turn <= 6; turn++) { s = end(s); expect(s.ep).toBe(1000 - loss - ongoing * turn); }
    expect(s.ongoingEffects).toEqual([]);
  });
  it("stacks ongoing recovery with independent starts", () => {
    let s = end(play(setup())); s.player.energy = 3; s = end(play(s));
    expect(s.ep).toBe(108);
    expect(s.ongoingEffects.map(e => e.remaining)).toEqual([5, 6]);
    while (s.result === "playing") s = end(s);
    expect(s.ep).toBe(188);
    expect(s.ongoingEffects.map(e => e.remaining)).toEqual([1]);
  });
  it("does not pay future effects after a final-round activation", () => {
    let s = setup("Card_028", "EnemyAction_026", 1); s.ep = 200;
    s = end(play(s));
    expect(s.ep).toBe(162);
    expect(s.ongoingEffects.map(e => e.remaining)).toEqual([6, 6]);
    expect(endTurn(s).success).toBe(false);
  });
  it("fails on immediate damage and on pollution before a later recovery", () => {
    const s = setup("Card_022", "EnemyAction_025"); s.ep = 60; s.modifiers.EPChangePerTurn = 100;
    expect(end(s)).toMatchObject({ ep: 0, result: "defeat", round: 1 });
    let delayed = setup("Card_022", "EnemyAction_018"); delayed.ep = 7; delayed = end(delayed);
    GlobalEffectManager.schedule(delayed, { kind: "card", id: "Card_020" }, 100, 6);
    delayed.ongoingEffects[1].startRound = 2;
    expect(end(delayed)).toMatchObject({ ep: 0, result: "defeat" });
  });
  it("reshuffles before generating fallback cards and never draws the resolving card", () => {
    const s = setup("Card_030"); s.player.drawPile = [];
    s.player.discardPile = ["a", "b"].map(instanceId => ({ instanceId, definitionId: "Card_022" }));
    const next = ok(playCard(s, s.player.hand[0].instanceId, () => 0));
    expect(next.player.hand.slice(-2).map(c => c.instanceId)).toEqual(["b", "a"]);
    expect(next.player.discardPile).toEqual([s.player.hand[0]]);
    s.player.discardPile = [];
    const empty = play(s);
    expect(empty.ep).toBe(100);
    expect(empty.player.hand.slice(-2).map(c => c.definitionId)).toEqual(["Card_001", "Card_001"]);
  });
  it("stops extra draws at the hand limit", () => {
    const s = setup("Card_030"); s.player.hand = Array.from({ length: 99 }, (_, i) => ({ instanceId: `full-${i}`, definitionId: "Card_030" }));
    const next = play(s);
    expect(next.player.hand).toHaveLength(99);
    expect(next.player.drawPile).toHaveLength(s.player.drawPile.length - 1);
  });
  it.each([-1, 1.5, 100, NaN, Infinity])("rejects invalid initial hand size %s", initialHandSize => {
    expect(() => initializeBattle({ ...level03, initialHandSize }, rng)).toThrow();
  });
  it("removes City energy penalties and preserves carryover", () => {
    let s = setup("Card_022", "EnemyAction_016"); s.ep = 999; s.player.energy = 0; s.modifiers.energyGainedPerTurn = 0;
    s = end(s); expect(s.player.energy).toBe(0);
    s.modifiers.energyGainedPerTurn = 4; s.player.energy = 5;
    s = end(s); expect(s.player.energy).toBe(9);
  });
});
