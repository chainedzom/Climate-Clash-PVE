import { changeEP } from "../core/changeEP";
import type {
  ActionResult,
  GameState,
  GlobalModifiers,
  ModifierSource,
  ScheduledResource,
} from "../types";
export const defaultModifiers: GlobalModifiers = {
  cardsDrawnPerTurn: 1,
  energyGainedPerTurn: 4,
  EPChangePerTurn: 0,
};

export class GlobalEffectManager {
  static schedule(state: GameState, source: ModifierSource, amount: number, duration: number, instanceId?: string, resource?: ScheduledResource) {
    state.ongoingEffects.push({ source, amount, remaining: duration, startRound: state.round + 1, instanceId, resource });
  }

  static resolveTurnStart(state: GameState, draw: (amount: number) => void) {
    // Apply all energy changes before any extra draws, regardless of registration order.
    for (const resource of ["energy", "draw"] as const) {
      for (const effect of state.ongoingEffects) {
        if (effect.startRound > state.round || effect.resource !== resource) continue;
        if (resource === "energy") {
          state.player.energy = Math.max(0, Math.min(999, state.player.energy + effect.amount));
        } else {
          draw(effect.amount);
        }
        effect.remaining--;
      }
    }
    this.removeExpired(state);
  }

  static resolveOngoing(state: GameState) {
    for (const effect of state.ongoingEffects) {
      if (effect.startRound > state.round || (effect.resource && effect.resource !== "ep")) continue;
      changeEP(state, effect.amount);
      state.log.push({ type: "ongoing", amount: effect.amount });
      effect.remaining--;
      if (state.result !== "playing") break;
    }
    this.removeExpired(state);
  }

  private static removeExpired(state: GameState) {
    const expired = state.ongoingEffects.filter((effect) => effect.remaining === 0);
    state.ongoingEffects = state.ongoingEffects.filter((effect) => effect.remaining > 0);
    state.player.activeEffects = state.player.activeEffects.filter((card) =>
      !expired.some((effect) => effect.instanceId === card.instanceId) ||
      state.ongoingEffects.some((effect) => effect.instanceId === card.instanceId),
    );
  }

  static apply(
    state: GameState,
    changes: Partial<GlobalModifiers>,
    source: ModifierSource,
  ): string | null {
    const result = this.modify(state.modifiers, changes);
    if (!result.success) return result.error;
    const previous = state.modifiers;
    state.modifiers = result.state;
    const changed =
      previous.cardsDrawnPerTurn !== result.state.cardsDrawnPerTurn ||
      previous.energyGainedPerTurn !== result.state.energyGainedPerTurn ||
      previous.EPChangePerTurn !== result.state.EPChangePerTurn;
    if (
      changed &&
      !state.modifierSources.some(
        (entry) => entry.kind === source.kind && entry.id === source.id,
      )
    ) {
      state.modifierSources.push(source);
    }
    return null;
  }

  static modify(
    current: GlobalModifiers,
    changes: Partial<GlobalModifiers>,
  ): ActionResult<GlobalModifiers> {
    const next = { ...current };
    for (const key of Object.keys(changes) as (keyof GlobalModifiers)[]) {
      const value = current[key] + changes[key]!;
      if (
        !Number.isFinite(value) ||
        value < (key === "EPChangePerTurn" ? -999 : 0)
      )
        return { success: false, error: "invalidModifier" };
      next[key] = Math.min(999, value);
    }
    return { success: true, state: next };
  }
}
