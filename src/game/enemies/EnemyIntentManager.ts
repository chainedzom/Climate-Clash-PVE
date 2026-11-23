import type { GameState, LevelConfig } from "../types";
import { enemyActions } from "./definitions";

export { enemyActions } from "./definitions";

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
  ) {}
  current() {
    const id = this.strategy.getIntent(this.sequence, this.index, this.end);
    return id ? enemyActions[id] : undefined;
  }
  next() {
    return new EnemyIntentManager(
      this.sequence,
      this.index + 1,
      this.end,
      this.strategy,
    ).current();
  }
  advance() {
    return this.index + 1;
  }
}
export function intentManager(state: GameState) {
  return new EnemyIntentManager(
    state.level.enemyActionSequence,
    state.enemy.intentIndex,
    state.level.sequenceEnd,
  );
}
