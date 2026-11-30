// Paths are relative to public/. Entries may use PNG, JPG, JPEG, WebP or SVG.
export const placeholderArtwork = "images/artwork-placeholder.png";

export const cardArtwork: Record<string, string> = {
  Card_001: "cards/Card_001.svg",
  Card_002: "cards/Card_002.svg",
  Card_003: "cards/Card_003.svg",
  Card_004: "cards/Card_004.svg",
  Card_005: "cards/Card_005.svg",
  Card_006: "cards/Card_006.svg",
  Card_007: "cards/Card_007.svg",
  Card_008: "cards/Card_008.svg",
  Card_009: "cards/Card_009.svg",
  Card_010: "cards/Card_010.svg",
  Card_011: "cards/Card_011.svg",
  Card_012: "cards/Card_012.svg",
  Card_013: "cards/Card_013.svg",
  Card_014: "cards/Card_014.svg",
  Card_015: "cards/Card_015.svg",
  Card_016: "cards/Card_016.svg",
  Card_017: "cards/Card_017.svg",
  Card_018: "cards/Card_018.svg",
  Card_019: "cards/Card_019.svg",
  Card_020: "cards/Card_020.svg",
  Card_021: "cards/Card_021.svg",
  Card_022: "cards/Card_022.svg",
  Card_023: "cards/Card_023.svg",
  Card_024: "cards/Card_024.svg",
  Card_025: "cards/Card_025.svg",
  Card_026: "cards/Card_026.svg",
};

export const enemyArtwork: Record<string, string> = {
  EnemyAction_001: "enemy-actions/EnemyAction_001.png",
  EnemyAction_002: "enemy-actions/EnemyAction_002.svg",
  EnemyAction_003: "enemy-actions/EnemyAction_003.svg",
  EnemyAction_004: "enemy-actions/EnemyAction_004.png",
  EnemyAction_005: "enemy-actions/EnemyAction_005.png",
  EnemyAction_006: "enemy-actions/EnemyAction_006.png",
  EnemyAction_007: "enemy-actions/EnemyAction_007.png",
  EnemyAction_008: "enemy-actions/EnemyAction_008.png",
  EnemyAction_009: "enemy-actions/EnemyAction_009.png",
  EnemyAction_010: "enemy-actions/EnemyAction_010.png",
  EnemyAction_011: "enemy-actions/EnemyAction_011.png",
  EnemyAction_012: "enemy-actions/EnemyAction_012.png",
  EnemyAction_013: "enemy-actions/EnemyAction_013.png",
  EnemyAction_014: "enemy-actions/EnemyAction_014.png",
  EnemyAction_015: "enemy-actions/EnemyAction_015.png",
};

export function getArtworkPath(kind: "card" | "enemy", id: string): string {
  const artwork = kind === "card" ? cardArtwork : enemyArtwork;
  return Object.hasOwn(artwork, id) ? artwork[id] : placeholderArtwork;
}

export function publicAssetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}
