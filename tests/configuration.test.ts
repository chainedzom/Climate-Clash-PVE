import { expect, it } from "vitest";
import { cards } from "../src/game/cards/definitions";
import { enemyActions } from "../src/game/enemies/definitions";
import { placeholderCards } from "../src/game/cards/placeholders";
import { level1Cards } from "../src/game/cards/level1";
import { level2Cards } from "../src/game/cards/level2";
import { level3Cards } from "../src/game/cards/level3";
import { placeholderIntents } from "../src/game/enemies/placeholders";
import { level1Intents } from "../src/game/enemies/level1";
import { level2Intents } from "../src/game/enemies/level2";
import { level3Intents } from "../src/game/enemies/level3";
import { stagePools } from "../src/game/levels/pools";

it("registers every ordered definition exactly once in its own group", () => {
  const cardGroups = [placeholderCards, level1Cards, level2Cards, level3Cards];
  const intentGroups = [placeholderIntents, level1Intents, level2Intents, level3Intents];
  for (const groups of [cardGroups, intentGroups]) {
    const ids = groups.flat().map(entry => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const group of groups) expect(group.map(entry => entry.id)).toEqual(group.map(entry => entry.id).sort());
  }
  expect(cardGroups.map(group => group.length)).toEqual([5, 8, 7, 10]);
  expect(intentGroups.map(group => group.length)).toEqual([3, 7, 7, 9]);
  for (const [index, pool] of Object.values(stagePools).entries()) {
    expect(pool.cardIds).toEqual(cardGroups[index + 1].map(card => card.id));
    expect(pool.intentIds).toEqual(intentGroups[index + 1].map(intent => intent.id));
  }
  for (const card of cardGroups.flat()) expect(cards[card.id]).toBe(card);
  for (const intent of intentGroups.flat()) expect(enemyActions[intent.id]).toBe(intent);
  for (const pool of Object.values(stagePools)) {
    expect(pool.cardIds.some(id => placeholderCards.some(card => card.id === id))).toBe(false);
    expect(pool.intentIds.some(id => placeholderIntents.some(intent => intent.id === id))).toBe(false);
  }
});
it("uses the same bilingual text fields and removes redundant enemy fields", () => {
  for (const definition of [...Object.values(cards), ...Object.values(enemyActions)]) {
    for (const field of [definition.name, definition.description, definition.environmentalDescription]) {
      expect(Object.keys(field)).toEqual(["en", "zh-CN"]);
      expect(typeof field.en).toBe("string");
      expect(typeof field["zh-CN"]).toBe("string");
    }
    expect(definition).not.toHaveProperty("displayName");
    expect(definition).not.toHaveProperty("context");
    expect(definition).not.toHaveProperty("references");
  }
});
