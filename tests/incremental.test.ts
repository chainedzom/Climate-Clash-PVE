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
  [3, 0, 11, 0], [1, 0, 4, 0], [2, 22, 0, 0], [1, 11, 0, 0], [2, 6, 6, 0],
  [4, 60, 0, 0], [3, 20, 0, 2], [3, 18, 5, 0], [2, 0, 8, 0], [1, 6, 0, 2],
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
        { en: "Wash Cars Responsibly", "zh-CN": "妥善处理洗车污水" },
      ][index]);
      expect(card.description).toEqual([
        {
          en: "Immediately gain 18 EP. Gain 5 EP after the enemy acts each turn, starting this turn, for up to 6 triggers or until battle ends.",
          "zh-CN": "立即获得 18 EP。从本回合起，每回合在敌人行动后获得 5 EP，最多触发 6 次，战斗结束时停止。",
        },
        {
          en: "Gain 8 EP after the enemy acts each turn, starting this turn, for up to 6 triggers or until battle ends.",
          "zh-CN": "从本回合起，每回合在敌人行动后获得 8 EP，最多触发 6 次，战斗结束时停止。",
        },
        {
          en: "Immediately draw 2 cards, then gain 6 EP.",
          "zh-CN": "立即抽 2 张牌，然后获得 6 EP。",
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
    expect(next.player.activeEffects).toHaveLength([0, 1, 4, 8].includes(i) ? 1 : 0);
    expect(next.player.discardPile).toHaveLength([0, 1, 4, 8].includes(i) ? 0 : 1);
    expect(next.ongoingEffects.map(e => [e.amount, e.startRound, e.remaining])).toEqual(ongoing ? [[ongoing, 1, 6]] : []);
    expect(oceanCards[i].cost).toBe(cost);
    expect(oceanCards[i].cardType).toBe([0, 1, 4, 8].includes(i) ? "event" : "action");
    s.player.energy = cost - 1;
    const before = structuredClone(s);
    expect(playCard(s, s.player.hand[0].instanceId)).toEqual({ success: false, error: "insufficientEnergy" });
    expect(s).toEqual(before);
  });
  it.each([["Card_020", 0, 11], ["Card_021", 0, 4], ["Card_028", 18, 5]] as const)("resolves %s six times from this turn, expires, then checks final victory", (id, immediate, amount) => {
    let s = setup(id); s.level.EPThreshold = 100 + immediate + 6 * amount;
    s = play(s);
    expect(s.ep).toBe(100 + immediate);
    for (let turn = 1; turn <= 7; turn++) {
      s = end(s);
      expect(s.ep).toBe(100 + immediate + amount * Math.min(turn, 6));
      if (turn < 7) expect(s.result).toBe("playing");
      if (turn >= 6) expect(s.ongoingEffects).toEqual([]);
    }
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
    expect(s.ep).toBe(133);
    expect(s.ongoingEffects.map(e => e.remaining)).toEqual([4, 5]);
    while (s.result === "playing") s = end(s);
    expect(s.ep).toBe(232);
    expect(s.ongoingEffects.map(e => e.remaining)).toEqual([]);
  });
  it("does not pay future effects after a final-round activation", () => {
    let s = setup("Card_028", "EnemyAction_026", 1); s.ep = 200;
    s = end(play(s));
    expect(s.ep).toBe(168);
    expect(s.ongoingEffects.map(e => e.remaining)).toEqual([5, 6]);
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
    expect(empty.ep).toBe(106);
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
