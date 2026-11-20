import type { ActionResult, GameState, RandomSource } from "../types";
import { findLevel } from "../levels/catalog";
import { initializeBattle } from "./battle";

export function initializeLevel(
  levelId: number,
  random: RandomSource = Math.random,
): ActionResult<GameState> {
  const level = findLevel(levelId);
  if (!level) return { success: false, error: "invalidLevel" };
  if (!level.implemented || !level.gameplay)
    return { success: false, error: "unavailableLevel" };
  return { success: true, state: initializeBattle(level.gameplay, random) };
}
