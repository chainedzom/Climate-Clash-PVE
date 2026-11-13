import type {
  ActionResult,
  GameState,
  GlobalModifiers,
  ModifierSource,
} from "../types";
export const defaultModifiers: GlobalModifiers = {
  cardsDrawnPerTurn: 1,
  energyGainedPerTurn: 4,
  EPChangePerTurn: 0,
};
export class GlobalEffectManager {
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
