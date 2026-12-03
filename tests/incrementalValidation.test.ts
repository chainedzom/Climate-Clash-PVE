import { getArtworkPath, placeholderArtwork } from "../src/app/assets/artwork";
import { expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { level3Cards as oceanCards } from "../src/game/cards/level3";
import { level3Intents } from "../src/game/enemies/level3";
import { level2Intents } from "../src/game/enemies/level2";
import { enemyActions } from "../src/game/enemies/definitions";
import { stagePools } from "../src/game/levels/pools";
import { initializeBattle, playCard, endTurn } from "../src/game/core/battle";
import { level01 } from "../src/game/levels/level01";
import type { ActionResult, GameState } from "../src/game/types";
const incrementalIntents = [...level2Intents.slice(5), ...level3Intents];
function ok(result: ActionResult<GameState>) {
  if (!result.success) throw new Error(result.error);
  return result.state;
}
it("matches current configured EP totals and documents every Ocean card with artwork or a fallback", () => {
  expect(oceanCards.reduce((total, card) => total + card.effects.reduce((sum, effect) => {
    if (effect.type === "ep") return sum + effect.amount;
    if (effect.type === "ongoing" && (!effect.resource || effect.resource === "ep")) return sum + effect.amount * effect.duration;
    return sum;
  }, 0), 0)).toBe(347);
  for (const [ids, expected] of [[stagePools.Level_02.intentIds, 273], [stagePools.Level_03.intentIds, 371]] as const) {
    expect(ids.reduce((sum, id) => sum + enemyActions[id].epLoss - (enemyActions[id].ongoingEffects ?? []).reduce((total, effect) => total + ((!effect.resource || effect.resource === "ep") ? effect.amount * effect.duration : 0), 0), 0)).toBe(expected);
  }
  const documentation = readFileSync("src/game/cards/CardDesigns.md", "utf8");
  for (const card of oceanCards) {
    expect(documentation).toContain(card.id);
    expect(documentation).toContain(card.name.en);
    expect(documentation).toContain(card.name["zh-CN"]);
    expect(existsSync(`public/${getArtworkPath("card", card.id) || placeholderArtwork}`)).toBe(true);
  }
  expect(incrementalIntents.filter((intent) => intent.name?.en === "Cool an Empty Toss")).toHaveLength(0);
});
it("expires the final scheduled benefit before evaluating the final threshold", () => {
  const rng = () => 0.999;
  let state = initializeBattle({ ...level01, hardHitRounds: undefined, maxRounds: 7, EPThreshold: 166,
    startingDeck: ["Card_020", "Card_020", "Card_021", "Card_022"], enemyActionSequence: [], sequenceEnd: "stop",
  }, rng);
  state = ok(playCard(state, state.player.hand[0].instanceId, rng));
  for (let i = 0; i < 7; i++) state = ok(endTurn(state, rng));
  expect([state.ep, state.result]).toEqual([166, "victory"]);
  expect(state.ongoingEffects).toEqual([]);
  expect(state.player.activeEffects).toEqual([]);
});
