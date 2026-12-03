import { expect, it } from "vitest";
import { cards } from "../src/game/cards/definitions";
import { initializeBattle, playCard, endTurn } from "../src/game/core/battle";
import { level01 } from "../src/game/levels/level01";
import type { ActionResult, GameState } from "../src/game/types";
const rng = () => 0.999;
const ok = (result: ActionResult<GameState>) => { if (!result.success) throw new Error(result.error); return result.state; };
const ongoingCards = Object.values(cards).filter(card => card.effects.some(effect => effect.type === "ongoing"));
function setup(id: string, rounds = 10, enemyActionSequence: string[] = []) {
  const state = initializeBattle({ ...level01, hardHitRounds: undefined, maxRounds: rounds, startingDeck: [id, id, id], enemyActionSequence, sequenceEnd: "stop" }, rng);
  state.player.energy = 100;
  return state;
}
it.each(ongoingCards)("activates $id immediately and preserves its EP amount and trigger count", card => {
  const state = setup(card.id);
  let next = ok(playCard(state, state.player.hand[0].instanceId, rng));
  const initial = next.ep;
  const effects = card.effects.filter(effect => effect.type === "ongoing");
  expect(effects.every(effect => !effect.resource || effect.resource === "ep")).toBe(true);
  expect(next.ongoingEffects.map(effect => effect.startRound)).toEqual(effects.map(() => 1));
  const duration = Math.max(...effects.map(effect => effect.duration));
  for (let turn = 1; turn <= duration; turn++) {
    next = ok(endTurn(next, rng));
    expect(next.ep).toBe(initial + effects.reduce((sum, effect) => sum + Math.min(turn, effect.duration) * effect.amount, 0));
  }
  expect(next.ongoingEffects).toEqual([]);
  expect(next.player.activeEffects).toEqual([]);
  expect(ok(endTurn(next, rng)).ep).toBe(next.ep);
  for (const text of Object.values(card.description)) {
    expect(text).not.toContain("从下一回合起至战斗结束，");
    expect(text).not.toContain(", starting next turn");
  }
});
it("counts final-round ongoing recovery before checking victory", () => {
  const state = setup("Card_006", 1); state.level.EPThreshold = 117;
  const played = ok(playCard(state, state.player.hand[0].instanceId, rng));
  expect(played.ep).toBe(108);
  const finished = ok(endTurn(played, rng));
  expect(finished).toMatchObject({ ep: 117, result: "victory" });
  expect(finished.ongoingEffects[0].remaining).toBe(3);
  expect(endTurn(finished).success).toBe(false);
});
it("stacks two played instances in the same round", () => {
  let state = setup("Card_006");
  state = ok(playCard(state, state.player.hand[0].instanceId, rng));
  state = ok(playCard(state, state.player.hand[0].instanceId, rng));
  const next = ok(endTurn(state, rng));
  expect(next.ep).toBe(134);
  expect(next.ongoingEffects.map(effect => effect.remaining)).toEqual([3, 3]);
});
it("keeps enemy pollution delayed while player recovery starts this round", () => {
  let state = setup("Card_006", 10, ["EnemyAction_004"]);
  state = ok(playCard(state, state.player.hand[0].instanceId, rng));
  state = ok(endTurn(state, rng));
  expect(state.ep).toBe(117);
  expect(state.ongoingEffects.map(effect => [effect.source.kind, effect.startRound, effect.remaining])).toEqual([["card", 1, 3], ["enemy", 2, 4]]);
  expect(ok(endTurn(state, rng)).ep).toBe(120);
});
it("does not let same-turn recovery rescue immediate defeat", () => {
  let state = setup("Card_006", 10, ["EnemyAction_008"]); state.ep = 17;
  state = ok(playCard(state, state.player.hand[0].instanceId, rng));
  const next = ok(endTurn(state, rng));
  expect(next).toMatchObject({ ep: 0, result: "defeat" });
  expect(next.ongoingEffects[0].remaining).toBe(4);
});
