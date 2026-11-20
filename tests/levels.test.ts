import { expect, it } from "vitest";
import { initializeLevel } from "../src/game/core/initializeLevel";
import { initializeBattle } from "../src/game/core/battle";
import { level01 } from "../src/game/levels/level01";
import { levels } from "../src/game/levels/catalog";

it("registers five stable IDs and reuses the original battle configuration", () => {
  expect(levels.map((level) => level.id)).toEqual([1, 2, 3, 4, 5]);
  expect(levels[0].gameplay).toBe(level01);
  expect(initializeLevel(1, () => 0.5)).toEqual({
    success: true, state: initializeBattle(level01, () => 0.5),
  });
});
it.each([2, 3, 4, 5])("rejects unimplemented level %s at initialization", (id) => {
  expect(initializeLevel(id, () => { throw new Error("Must not initialize"); }))
    .toEqual({ success: false, error: "unavailableLevel" });
});
it.each([0, -1, 6, 1.5, NaN, Infinity])("rejects invalid level %s", (id) => {
  expect(initializeLevel(id)).toEqual({ success: false, error: "invalidLevel" });
});
