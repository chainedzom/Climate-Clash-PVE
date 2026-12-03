import type { EnemyIntent } from "../types";
import { placeholderIntents } from "./placeholders";
import { level1Intents } from "./level1";
import { level2Intents } from "./level2";
import { level3Intents } from "./level3";

export const enemyActions: Record<string, EnemyIntent> = Object.fromEntries(
  [...placeholderIntents, ...level1Intents, ...level2Intents, ...level3Intents]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((entry) => [entry.id, entry]),
);
