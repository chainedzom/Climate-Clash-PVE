import { level1Intents } from "../src/game/enemies/level1";
import { level2Intents } from "../src/game/enemies/level2";
import { existsSync, readFileSync } from "node:fs";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ArtworkImage } from "../src/app/ArtworkImage";
import { cardArtwork, getArtworkPath, placeholderArtwork, publicAssetUrl } from "../src/app/assets/artwork";
const balanceIntents = [...level1Intents, ...level2Intents.slice(0, 5)];

afterEach(cleanup);

it("resolves newly supplied Ocean illustrations with their exact filenames", () => {
  const entries = [
    ["card", "Card_028", "Choose Mineral Sunscreen.png"],
    ["card", "Card_029", "beach cleanup.png"],
    ["card", "Card_030", "Wash Cars Responsibly.png"],
    ["enemy", "EnemyAction_023", "Runoff Surge.png"],
    ["enemy", "EnemyAction_025", "Cigarette Butt Litter.png"],
  ] as const;
  for (const [kind, id, filename] of entries) {
    const path = `cards/Level3/${filename}`;
    expect(getArtworkPath(kind, id)).toBe(path);
    expect(existsSync(`public/${path}`)).toBe(true);
  }
});

it("resolves card assets and accepts replaceable PNG placeholder dimensions", () => {
  const excludedCardIds = new Set(["Card_002", "Card_003", "Card_004", "Card_005"]);
  const checkedPaths = Object.entries(cardArtwork)
    .filter(([id]) => !excludedCardIds.has(id))
    .map(([, path]) => path);
  for (const path of [...checkedPaths, placeholderArtwork]) {
    expect(existsSync(`public/${path}`)).toBe(true);
  }
  const png = readFileSync(`public/${placeholderArtwork}`);
  expect([...png.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
  expect(png.readUInt32BE(16)).toBeGreaterThan(0);
  expect(png.readUInt32BE(20)).toBeGreaterThan(0);
  expect(getArtworkPath("card", "missing")).toBe(placeholderArtwork);
  expect(getArtworkPath("enemy", "missing")).toBe(placeholderArtwork);
  expect(getArtworkPath("card", "toString")).toBe(placeholderArtwork);
});

it.each(["png", "jpg", "jpeg", "webp", "svg"])("displays a configured %s without rewriting its extension", (extension) => {
  const original = cardArtwork.Card_001;
  try {
    cardArtwork.Card_001 = `cards/Card_001.${extension}`;
    render(<ArtworkImage path={getArtworkPath("card", "Card_001")} alt="Card" />);
    expect(screen.getByRole("img")).toHaveAttribute("src", publicAssetUrl(cardArtwork.Card_001));
  } finally {
    cardArtwork.Card_001 = original;
  }
});

it("falls back once, preserves image attributes, and retries when the configured path changes", () => {
  const view = render(<ArtworkImage path="cards/missing.jpeg" alt="Card" className="card-art" width={640} height={360} />);
  const image = screen.getByRole("img");
  fireEvent.error(image);
  expect(image).toHaveAttribute("src", publicAssetUrl(placeholderArtwork));
  expect(image).toHaveClass("card-art");
  expect(image).toHaveAttribute("width", "640");
  expect(image).toHaveAttribute("height", "360");
  fireEvent.error(image);
  expect(image).toHaveAttribute("src", publicAssetUrl(placeholderArtwork));
  view.rerender(<ArtworkImage path="cards/replacement.png" alt="New card" className="card-art" />);
  expect(screen.getByRole("img", { name: "New card" })).toHaveAttribute("src", publicAssetUrl("cards/replacement.png"));
});

it("uses the placeholder immediately for an empty path", () => {
  render(<ArtworkImage path="" alt="" />);
  expect(screen.getByAltText("")).toHaveAttribute("src", publicAssetUrl(placeholderArtwork));
});

it("maps balance intent artwork to its configured PNG location", () => {
  const campusFilenames = [
    "30minshower", "solo commute", "fast fashion", "Contaminate Trash",
    "Leave Electronics Plugged", "Ruin Dining Halls", "parking lot",
  ];
  for (const { id } of balanceIntents) {
    const cityIntent = level2Intents.find((intent) => intent.id === id);
    const campusIndex = level1Intents.findIndex((intent) => intent.id === id);
    const path = cityIntent ? `cards/Level2/${cityIntent.name.en}.png` : `cards/Level1/${campusFilenames[campusIndex]}.png`;
    expect(getArtworkPath("enemy", id)).toBe(path);
    expect(existsSync(`public/${path}`)).toBe(true);
  }
});
