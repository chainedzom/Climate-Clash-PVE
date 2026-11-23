import type { GameState } from "../types";

export function changeEP(state: GameState, amount: number) {
  state.ep = Math.max(0, state.ep + amount);
  if (state.ep === 0) state.result = "defeat";
}
