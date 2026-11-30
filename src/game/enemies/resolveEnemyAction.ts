import type { GameState } from "../types";
import { changeEP } from "../core/changeEP";
import { GlobalEffectManager } from "../effects/GlobalEffectManager";
import { intentManager } from "./EnemyIntentManager";

/** Applies the current enemy action to the caller's cloned battle state. */
export function resolveEnemyAction(state: GameState): string | null {
  const manager = intentManager(state);
  const intent = manager.current();
  if (intent) {
    changeEP(state, -intent.epLoss);
    state.log.push({
      type: "enemy",
      round: state.round,
      name: intent.name,
      amount: intent.epLoss,
    });
  }
  state.enemy.intentIndex = manager.advance();
  if (state.result !== "playing" || !intent) return null;
  state.player.energy = Math.max(0, Math.min(999, state.player.energy + (intent.energyChange ?? 0)));
  for (const effect of intent.ongoingEffects ?? []) {
    GlobalEffectManager.schedule(state, { kind: "enemy", id: intent.id }, effect.amount, effect.duration, undefined, effect.resource);
  }
  if (!intent.modifierChanges) return null;

  return GlobalEffectManager.apply(state, intent.modifierChanges, {
    kind: "enemy",
    id: intent.id,
  });
}
