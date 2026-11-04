import type { ActionResult, GlobalModifiers } from "../types";
export const defaultModifiers: GlobalModifiers = {
  cardsDrawnPerTurn: 1,
  energyGainedPerTurn: 4,
  EPChangePerTurn: 0,
};
export class GlobalEffectManager {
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
