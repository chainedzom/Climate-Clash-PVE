import { expect, it } from "vitest";
import { initializeLevel } from "../src/game/core/initializeLevel";
import { initializeBattle } from "../src/game/core/battle";
import { level01 } from "../src/game/levels/level01";
import { levels } from "../src/game/levels/catalog";
import { stagePools } from "../src/game/levels/pools";
import { endTurn } from "../src/game/core/battle";

it("registers five stable IDs and reuses the original battle configuration", () => {
  expect(levels.map((level) => level.id)).toEqual([1, 2, 3, 4, 5]);
  expect(levels[0].gameplay).toBe(level01);
  expect(initializeLevel(1, () => 0.5)).toEqual({
    success: true, state: initializeBattle(level01, () => 0.5),
  });
});
it.each([4, 5])("rejects unimplemented level %s at initialization", (id) => {
  expect(initializeLevel(id, () => { throw new Error("Must not initialize"); }))
    .toEqual({ success: false, error: "unavailableLevel" });
});
it.each([2, 3] as const)("starts and resolves level %s with its own content pool", (id) => {
  const pool = stagePools[id === 2 ? "Level_02" : "Level_03"];
  const first = initializeLevel(id, () => 0.999);
  expect(first.success).toBe(true);
  if (!first.success) throw new Error(first.error);
  let state = first.state;
  expect(state.level.id).toBe(`Level_0${id}`);
  expect(state.level.enemyActionSequence).toEqual(pool.intentIds);
  expect([...state.player.hand, ...state.player.drawPile].map((card) => card.definitionId).sort())
    .toEqual([...pool.cardIds].sort());
  expect([state.level.maxRounds, state.level.EPThreshold, state.ep, state.player.hand.length, state.player.energy])
    .toEqual([id === 3 ? 7 : 5, 100, 100, id === 3 ? 5 : 3, 3]);
  while (state.result === "playing") {
    const next = endTurn(state, () => 0.999);
    if (!next.success) throw new Error(next.error);
    state = next.state;
  }
  expect(state.round).toBeLessThanOrEqual(id === 3 ? 7 : 5);
  expect(state.result).toBe("defeat");
  expect(initializeLevel(id, () => 0.999)).toEqual(first);
});

it("hides only the fifth entry and localizes the fourth title", () => {
  expect(levels.filter((level) => !level.hidden).map((level) => level.id)).toEqual([1, 2, 3, 4]);
  expect(levels[3].title).toEqual({ en: "Level under development...", "zh-CN": "关卡待开发..." });
});
it.each([0, -1, 6, 1.5, NaN, Infinity])("rejects invalid level %s", (id) => {
  expect(initializeLevel(id)).toEqual({ success: false, error: "invalidLevel" });
});
