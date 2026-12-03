import { describe, expect, it, vi } from "vitest";
import { initializeBattle, endTurn, playCard } from "../src/game/core/battle";
import { generateIntentSchedule, intentManager } from "../src/game/enemies/EnemyIntentManager";
import { enemyActions } from "../src/game/enemies/definitions";
import { level01 } from "../src/game/levels/level01";
import { level02 } from "../src/game/levels/level02";
import { level03 } from "../src/game/levels/level03";
import type { LevelConfig } from "../src/game/types";

const heavy = ["EnemyAction_009", "EnemyAction_010", "EnemyAction_016", "EnemyAction_017", "EnemyAction_025", "EnemyAction_026"];
describe("seeded intent draws without replacement", () => {
  it("classifies every definition explicitly and preserves the corrected existing name", () => {
    expect(Object.values(enemyActions).filter((intent) => intent.Hard_Hit).map((intent) => intent.id).sort()).toEqual(heavy);
    expect(Object.values(enemyActions).every((intent) => typeof intent.Hard_Hit === "boolean")).toBe(true);
    expect(enemyActions.EnemyAction_015.displayName?.en).toBe("Cool an Empty House");
    expect(enemyActions.EnemyAction_025.Hard_Hit).toBe(true);
  });
  it.each([level01, level02, level03])("draws exactly maxRounds unique local intents for $id", (level) => {
    for (let seed = 0; seed < 100; seed++) {
      const schedule = generateIntentSchedule(level, seed);
      expect(schedule).toHaveLength(level.maxRounds);
      expect(new Set(schedule).size).toBe(level.maxRounds);
      schedule.forEach((id, index) => {
        expect(level.enemyActionSequence).toContain(id);
        expect(enemyActions[id].Hard_Hit).toBe(level.hardHitRounds!.includes(index + 1));
      });
    }
  });
  it("reproduces schedules without consuming the card random source during previews or execution", () => {
    const random = vi.fn(() => 0.5);
    const first = initializeBattle(level03, random, 42);
    const other = initializeBattle(level03, () => 0.1, 42);
    expect(first.enemy.intentSeed).toBe(42);
    expect(first.enemy.intentSchedule).toEqual(other.enemy.intentSchedule);
    expect(generateIntentSchedule(level03, 42)).not.toEqual(generateIntentSchedule(level03, 43));
    const before = structuredClone(first);
    const calls = random.mock.calls.length;
    for (let i = 0; i < 5; i++) { intentManager(first).current(); intentManager(first).next(); }
    expect(first).toEqual(before);
    expect(random).toHaveBeenCalledTimes(calls);
    const played = playCard(first, first.player.hand[0].instanceId, () => 0.9);
    if (played.success) expect(played.state.enemy.intentSchedule).toEqual(first.enemy.intentSchedule);
    const next = endTurn(first, () => 0.9);
    if (!next.success) throw new Error(next.error);
    expect(next.state.log.find((entry) => entry.type === "enemy")).toMatchObject({ name: intentManager(first).current()!.name });
    expect(intentManager(next.state).current()).toEqual(intentManager(first).next());
    expect(next.state.enemy.intentSchedule).toEqual(first.enemy.intentSchedule);
  });
  it("generates a fresh seed per new battle and permits explicit replay", () => {
    const first = initializeBattle(level01, () => 0.1);
    const second = initializeBattle(level01, () => 0.9);
    expect(first.enemy.intentSeed).not.toBe(second.enemy.intentSeed);
    expect(initializeBattle(level01, () => 0.5, first.enemy.intentSeed).enemy.intentSchedule).toEqual(first.enemy.intentSchedule);
  });
  it.each([
    { hardHitRounds: [0] }, { hardHitRounds: [6] }, { hardHitRounds: [1, 1] },
    { hardHitRounds: [1.5] }, { hardHitRounds: [1, 2, 3] },
    { hardHitRounds: [], maxRounds: 6 }, { enemyActionSequence: [] },
    { enemyActionSequence: ["missing"] }, { enemyActionSequence: [...level01.enemyActionSequence, "EnemyAction_004"] },
  ])("rejects invalid or insufficient pools without changing configuration: %j", (overrides) => {
    const level: LevelConfig = { ...level01, ...overrides };
    const before = structuredClone(level);
    expect(() => initializeBattle(level, () => 0.5)).toThrow();
    expect(level).toEqual(before);
  });
  it.each([-1, 0.5, NaN, Infinity, 4294967296])("rejects invalid seed %s", (seed) => {
    expect(() => initializeBattle(level01, () => 0.5, seed)).toThrow();
  });
  it("finishes Ocean only after round seven and shows no next intent on the final round", () => {
    let state = initializeBattle(level03, () => 0.5, 0);
    state.ep = 999;
    for (let round = 1; round <= 7; round++) {
      expect(state.round).toBe(round);
      expect(state.result).toBe("playing");
      const current = intentManager(state);
      expect(current.current()?.Hard_Hit).toBe(round <= 2);
      if (round === 7) expect(current.next()).toBeUndefined();
      const next = endTurn(state, () => 0.5);
      if (!next.success) throw new Error(next.error);
      expect(next.state.log.filter((entry) => entry.type === "enemy")).toHaveLength(round);
      state = next.state;
    }
    expect(state.result).toBe("victory");
    expect(state.round).toBe(7);
    expect(state.enemy.intentIndex).toBe(7);
    expect(intentManager(state).next()).toBeUndefined();
    expect(endTurn(state).success).toBe(false);
  });
  it("does not trigger a final-round heavy effect after the battle", () => {
    const state = initializeBattle(level01, () => 0.5, 0);
    state.round = 5; state.enemy.intentIndex = 4; state.ep = 500;
    expect(intentManager(state).current()?.Hard_Hit).toBe(true);
    expect(intentManager(state).next()).toBeUndefined();
    const result = endTurn(state);
    if (!result.success) throw new Error(result.error);
    expect(result.state.ep).toBe(500 - intentManager(state).current()!.epLoss);
    expect(result.state.ongoingEffects.every((effect) => effect.remaining === 3)).toBe(true);
    expect(result.state.result).toBe("victory");
  });
});
