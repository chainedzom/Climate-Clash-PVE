import { expect, it } from "vitest";
import { level2Cards } from "../src/game/cards/level2";
import { level2Intents } from "../src/game/enemies/level2";
import { initializeBattle, playCard, endTurn } from "../src/game/core/battle";
import { cards } from "../src/game/cards/definitions";
import { enemyActions } from "../src/game/enemies/definitions";
import { level2CardArtwork, level2EnemyArtwork } from "../src/app/assets/level2";
import { level02 } from "../src/game/levels/level02";
import type { ActionResult, GameState } from "../src/game/types";

function ok(result: ActionResult<GameState>) {
  if (!result.success) throw new Error(result.error);
  return result.state;
}

it("matches every approved City numeric component", () => {
  expect(level2Cards.map((c) => [c.cost, c.cardType, ...["ep", "ongoing", "draw"].map((type) => c.effects.reduce((sum, e) => sum + (e.type === type && "amount" in e ? e.amount : 0), 0))])).toEqual([
    [3, "event", 0, 10, 0], [1, "event", 0, 3, 0],
    [3, "action", 30, 0, 0], [3, "action", 32, 0, 0],
    [3, "action", 18, 4, 0], [3, "action", 20, 3, 0],
    [1, "action", 7, 0, 1],
  ]);
  expect(level2Intents.map((e) => [e.epLoss, e.ongoingEffects?.[0].amount ?? 0, e.Hard_Hit])).toEqual([
    [0, -8, false], [15, -4, false], [22, 0, false], [26, 0, false],
    [30, 0, false], [60, 0, true], [56, -4, true],
  ]);
});

it("keeps City ongoing benefits through all five turns and checks the final threshold", () => {
  let state = initializeBattle({ ...level02, hardHitRounds: undefined, enemyActionSequence: [], EPThreshold: 150 }, () => 0.999);
  expect(state.player.hand).toHaveLength(3);
  state = ok(playCard(state, state.player.hand[0].instanceId));
  for (let round = 1; round <= 5; round++) {
    state = ok(endTurn(state, () => 0.999));
    expect(state.ep).toBe(100 + round * 10);
  }
  expect(state.result).toBe("victory");
  expect(state.ongoingEffects).toHaveLength(0);
});

it("retains immediate defeat before City recovery", () => {
  let state = initializeBattle({ ...level02, hardHitRounds: undefined, enemyActionSequence: ["EnemyAction_017"] }, () => 0.999);
  state = ok(playCard(state, state.player.hand[0].instanceId));
  state.ep = 56;
  state = ok(endTurn(state));
  expect([state.ep, state.result]).toEqual([0, "defeat"]);
});


it("removes unused City definitions and artwork and keeps only the requested round-three heavy intent", () => {
  for (const id of ["Card_031", "Card_032", "Card_033"]) {
    expect(cards).not.toHaveProperty(id);
    expect(level2CardArtwork).not.toHaveProperty(id);
  }
  for (const id of ["EnemyAction_027", "EnemyAction_028"]) {
    expect(enemyActions).not.toHaveProperty(id);
    expect(level2EnemyArtwork).not.toHaveProperty(id);
  }
  const state = initializeBattle(level02, () => 0.999, 42);
  expect(state.player.hand.length + state.player.drawPile.length).toBe(7);
  expect(level02.hardHitRounds).toEqual([3]);
  expect(state.enemy.intentSchedule).toHaveLength(5);
  expect(new Set(state.enemy.intentSchedule).size).toBe(5);
  expect(state.enemy.intentSchedule!.every((id, index) => enemyActions[id].Hard_Hit === (index === 2))).toBe(true);
});


it.each([
  ["Card_013", 3, 0, 10, 0], ["Card_014", 1, 0, 3, 0],
  ["Card_015", 3, 30, 0, 0], ["Card_016", 3, 32, 0, 0],
  ["Card_017", 3, 18, 4, 0], ["Card_018", 3, 20, 3, 0],
  ["Card_019", 1, 7, 0, 1],
] as const)("executes City %s with its updated cost, immediate gain, draw and ongoing timing", (id, cost, ep, ongoing, draw) => {
  let state = initializeBattle({ ...level02, hardHitRounds: undefined, enemyActionSequence: [],
    startingDeck: [id, "Card_015", "Card_016", "Card_018"],
  }, () => 0.999);
  const instance = state.player.hand[0];
  state = ok(playCard(state, instance.instanceId, () => 0.999));
  expect(state.player.energy).toBe(3 - cost);
  expect(state.ep).toBe(100 + ep);
  expect(state.player.hand).toHaveLength(2 + draw);
  expect(state.player.discardPile.some(card => card.instanceId === instance.instanceId)).toBe(cards[id].cardType === "action");
  expect(state.player.activeEffects.some(card => card.instanceId === instance.instanceId)).toBe(cards[id].cardType === "event");
  expect(state.ongoingEffects).toHaveLength(ongoing ? 1 : 0);
  if (ongoing) expect(state.ongoingEffects[0]).toMatchObject({ amount: ongoing, startRound: 1, remaining: 5 });
  state = ok(endTurn(state, () => 0.999));
  expect(state.ep).toBe(100 + ep + ongoing);
});

it("starts City enemy pollution next turn and settles the final heavy pollution before victory", () => {
  let state = initializeBattle({ ...level02, hardHitRounds: undefined,
    enemyActionSequence: ["EnemyAction_017"], sequenceEnd: "stop", maxRounds: 2,
    initialEP: 160, EPThreshold: 100,
  }, () => 0.999);
  state = ok(endTurn(state));
  expect(state.ep).toBe(104);
  expect(state.ongoingEffects[0]).toMatchObject({ amount: -4, startRound: 2, remaining: 4 });
  state = ok(endTurn(state));
  expect([state.ep, state.result]).toEqual([100, "victory"]);
});
