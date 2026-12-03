import type { CardDefinition } from "../types";
import { placeholderCards } from "./placeholders";
import { level1Cards } from "./level1";
import { level2Cards } from "./level2";
import { level3Cards } from "./level3";

export const cards: Record<string, CardDefinition> = Object.fromEntries(
  [...placeholderCards, ...level1Cards, ...level2Cards, ...level3Cards]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((entry) => [entry.id, entry]),
);
