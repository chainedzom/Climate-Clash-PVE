import { level1CardArtwork, level1EnemyArtwork } from "./level1";
import { level2CardArtwork, level2EnemyArtwork } from "./level2";
import { level3CardArtwork, level3EnemyArtwork } from "./level3";

// Paths are relative to public/. Entries may use PNG, JPG, JPEG, WebP or SVG.
export const placeholderArtwork = "images/artwork-placeholder.png";

export const cardArtwork: Record<string, string> = {
  Card_001: placeholderArtwork,
  Card_002: "cards/Card_002.svg",
  Card_003: "cards/Card_003.svg",
  Card_004: "cards/Card_004.svg",
  Card_005: "cards/Card_005.svg",
  ...level1CardArtwork,
  ...level2CardArtwork,
  ...level3CardArtwork,
};

export const enemyArtwork: Record<string, string> = {
  EnemyAction_001: "enemy-actions/EnemyAction_001.png",
  EnemyAction_002: "enemy-actions/EnemyAction_002.svg",
  EnemyAction_003: "enemy-actions/EnemyAction_003.svg",
  ...level1EnemyArtwork,
  ...level2EnemyArtwork,
  ...level3EnemyArtwork,
};

export function getArtworkPath(kind: "card" | "enemy", id: string): string {
  const artwork = kind === "card" ? cardArtwork : enemyArtwork;
  return Object.hasOwn(artwork, id) ? artwork[id] : placeholderArtwork;
}

export function publicAssetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}
