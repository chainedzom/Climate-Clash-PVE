import type { GameState, LevelConfig, RandomSource } from "../types";
import { enemyActions } from "./definitions";

export { enemyActions } from "./definitions";

/** Mulberry32: a local, deterministic generator, independent of card shuffling. */
function seededRandom(seed: number): RandomSource {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6D2B79F5) >>> 0;
    let mixed = Math.imul(value ^ (value >>> 15), value | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateIntentSchedule(level: LevelConfig, seed: number): string[] {
  const rounds = level.hardHitRounds;
  const ids = level.enemyActionSequence;
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xFFFFFFFF || !rounds ||
    !Number.isInteger(level.maxRounds) || level.maxRounds < 1 ||
    new Set(rounds).size !== rounds.length ||
    rounds.some((round) => !Number.isInteger(round) || round < 1 || round > level.maxRounds) ||
    new Set(ids).size !== ids.length || ids.some((id) => !enemyActions[id])) {
    throw new Error("Invalid enemy intent configuration");
  }
  const normal = ids.filter((id) => !enemyActions[id].Hard_Hit);
  const heavy = ids.filter((id) => enemyActions[id].Hard_Hit);
  if (heavy.length < rounds.length || normal.length < level.maxRounds - rounds.length) {
    throw new Error("Insufficient enemy intents for draws without replacement");
  }
  const random = seededRandom(seed);
  return Array.from({ length: level.maxRounds }, (_, index) => {
    const pool = rounds.includes(index + 1) ? heavy : normal;
    return pool.splice(Math.floor(random() * pool.length), 1)[0];
  });
}

export interface EnemyIntentStrategy {
  getIntent(
    sequence: string[],
    index: number,
    end: LevelConfig["sequenceEnd"],
  ): string | undefined;
}
export class SequentialIntentStrategy implements EnemyIntentStrategy {
  getIntent(
    sequence: string[],
    index: number,
    end: LevelConfig["sequenceEnd"],
  ) {
    return end === "loop" ? sequence[index % sequence.length] : sequence[index];
  }
}
export class EnemyIntentManager {
  constructor(
    private sequence: string[],
    private index: number,
    private end: LevelConfig["sequenceEnd"],
    private strategy: EnemyIntentStrategy = new SequentialIntentStrategy(),
    private maxRounds: number = Infinity,
  ) {}
  current() {
    if (this.index >= this.maxRounds) return undefined;
    const id = this.strategy.getIntent(this.sequence, this.index, this.end);
    return id ? enemyActions[id] : undefined;
  }
  next() {
    return new EnemyIntentManager(
      this.sequence,
      this.index + 1,
      this.end,
      this.strategy,
      this.maxRounds,
    ).current();
  }
  advance() {
    return this.index + 1;
  }
}
export function intentManager(state: GameState) {
  return new EnemyIntentManager(
    state.enemy.intentSchedule ?? state.level.enemyActionSequence,
    state.enemy.intentIndex,
    state.enemy.intentSchedule ? "stop" : state.level.sequenceEnd,
    undefined,
    state.result === "playing" ? state.level.maxRounds : 0,
  );
}
