import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../src/app/App";
import * as levelInitializer from "../src/game/core/initializeLevel";
import { initializeBattle } from "../src/game/core/battle";
import { level01 } from "../src/game/levels/level01";
import type { GameState, OngoingEffect } from "../src/game/types";
import { getArtworkPath, placeholderArtwork, publicAssetUrl } from "../src/app/assets/artwork";

beforeEach(() => { localStorage.clear(); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
function fixture() {
  return initializeBattle({ ...level01, hardHitRounds: undefined, maxRounds: 4,
    enemyActionSequence: [], sequenceEnd: "stop",
  }, () => 0.999);
}
function show(state: GameState) {
  vi.spyOn(levelInitializer, "initializeLevel").mockReturnValue({ success: true, state });
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getByRole("button", { name: "Level Selection" }));
  fireEvent.click(screen.getByRole("button", { name: /^Level 1 Campus/ }));
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
}
function effect(amount: number, overrides: Partial<OngoingEffect> = {}): OngoingEffect {
  return { source: { kind: "card", id: "Card_020" }, amount, remaining: 2, startRound: 1, ...overrides };
}
it("shows event artwork immediately, preserves it across language changes, and removes it on expiry", () => {
  const state = fixture();
  state.player.hand = [{ instanceId: "event", definitionId: "Card_007" }];
  show(state);
  const artwork = screen.getByRole("list", { name: "Global modifier artwork" });
  expect(artwork).toBeEmptyDOMElement();
  fireEvent.click(screen.getByRole("button", { name: /Select card: Label Trash/ }));
  fireEvent.click(screen.getByRole("button", { name: "Use" }));
  expect(within(artwork).getByAltText("")).toHaveAttribute("src", publicAssetUrl(getArtworkPath("card", "Card_007")));
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
  expect(artwork).toHaveTextContent("设置垃圾分类标识");
  expect(artwork).toHaveTextContent("事件牌");
  for (let round = 0; round < 3; round++) {
    fireEvent.click(screen.getByRole("button", { name: /结束回合/ }));
    expect(within(artwork).getAllByRole("listitem")).toHaveLength(1);
  }
  fireEvent.click(screen.getByRole("button", { name: /结束回合/ }));
  expect(artwork).toBeEmptyDOMElement();
});
it("deduplicates active event sources while retaining legacy modifier artwork", () => {
  const state = fixture();
  state.modifierSources = [{ kind: "card", id: "Card_007" }, { kind: "enemy", id: "EnemyAction_001" }];
  state.player.activeEffects = [
    { instanceId: "one", definitionId: "Card_007" },
    { instanceId: "two", definitionId: "Card_007" },
    { instanceId: "three", definitionId: "Card_006" },
  ];
  show(state);
  const artwork = screen.getByRole("list", { name: "Global modifier artwork" });
  expect(within(artwork).getAllByRole("listitem")).toHaveLength(3);
  expect(within(artwork).getAllByAltText("").map(image => image.getAttribute("src"))).toEqual([
    publicAssetUrl(getArtworkPath("card", "Card_007")),
    publicAssetUrl(getArtworkPath("enemy", "EnemyAction_001")),
    publicAssetUrl(getArtworkPath("card", "Card_006")),
  ]);
});
it("falls back for failed event artwork and clears it on restart", () => {
  Object.defineProperty(HTMLDialogElement.prototype, "showModal", { configurable: true, value: function(this: HTMLDialogElement) { this.setAttribute("open", ""); } });
  Object.defineProperty(HTMLDialogElement.prototype, "close", { configurable: true, value: function(this: HTMLDialogElement) { this.removeAttribute("open"); } });
  const state = fixture();
  state.player.hand = [{ instanceId: "event", definitionId: "Card_007" }];
  show(state);
  const artwork = screen.getByRole("list", { name: "Global modifier artwork" });
  fireEvent.click(screen.getByRole("button", { name: /Select card: Label Trash/ }));
  fireEvent.click(screen.getByRole("button", { name: "Use" }));
  const image = within(artwork).getByAltText("");
  fireEvent.error(image);
  expect(image).toHaveAttribute("src", publicAssetUrl(placeholderArtwork));
  fireEvent.click(screen.getByRole("button", { name: "Restart level" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Restart" }));
  expect(artwork).toBeEmptyDOMElement();
});
it("keeps shared artwork until the last event instance expires and supports unconfigured artwork", () => {
  const state = fixture();
  state.player.activeEffects = [
    { instanceId: "first", definitionId: "Card_028" },
    { instanceId: "last", definitionId: "Card_028" },
  ];
  state.ongoingEffects = [
    effect(1, { source: { kind: "card", id: "Card_028" }, instanceId: "first", remaining: 1 }),
    effect(1, { source: { kind: "card", id: "Card_028" }, instanceId: "last", remaining: 2 }),
  ];
  show(state);
  const artwork = screen.getByRole("list", { name: "Global modifier artwork" });
  expect(within(artwork).getByAltText("")).toHaveAttribute("src", publicAssetUrl(placeholderArtwork));
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  expect(within(artwork).getAllByRole("listitem")).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  expect(artwork).toBeEmptyDOMElement();
});
it.each(["en", "zh-CN"])("sums active EP effects with legacy modifiers and hides empty delayed effects in %s", language => {
  const state = fixture(); state.modifiers.EPChangePerTurn = 5;
  state.ongoingEffects = [effect(8), effect(-6, { source: { kind: "enemy", id: "EnemyAction_018" } }),
    effect(3, { resource: "ep" }), effect(100, { startRound: 2 }),
    effect(20, { resource: "energy" }), effect(1, { resource: "draw" }), effect(100, { remaining: 0 })];
  show(state);
  if (language === "zh-CN") fireEvent.change(screen.getByRole("combobox"), { target: { value: language } });
  expect(screen.getByText(language === "en" ? /EP after enemy action \+10/ : /敌人行动后 EP \+10/)).toBeInTheDocument();
  expect(screen.getByText(language === "en" ? "(per turn +10)" : "（每回合+10）")).toBeInTheDocument();
  expect(screen.queryByText(language === "en" ? /^Delayed effects:/ : /^延迟效果:/)).not.toBeInTheDocument();
});
it("updates the summary as effects start and expire without changing battle settlement", () => {
  const state = fixture();
  state.ongoingEffects = [effect(8, { startRound: 2, remaining: 1 }),
    effect(-3, { remaining: 1, source: { kind: "enemy", id: "EnemyAction_018" } })];
  show(state);
  expect(screen.getByText(/EP after enemy action -3/)).toBeInTheDocument();
  expect(screen.getByText("(per turn -3)")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  expect(screen.getByText(/EP after enemy action \+8/)).toBeInTheDocument();
  expect(screen.getByText("(per turn +8)")).toBeInTheDocument();
  expect(screen.getByText("97")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  expect(screen.getByText(/EP after enemy action \+0/)).toBeInTheDocument();
  expect(screen.getByText("(per turn +0)")).toBeInTheDocument();
  expect(screen.getByText("105")).toBeInTheDocument();
});
it("continues to display actual delayed effects in both languages", () => {
  const state = fixture(); state.delayed = [{ dueRound: 2, effect: { type: "ep", amount: 20 } }];
  show(state);
  expect(screen.getByText("Delayed effects: Start of round 2: EP +20")).toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
  expect(screen.getByText("延迟效果: 第 2 轮开始 EP +20")).toBeInTheDocument();
});
it("updates the EP rate immediately after playing an ongoing card and pays it at this turn's end", () => {
  const state = fixture();
  state.player.hand = [{ instanceId: "now", definitionId: "Card_006" }];
  show(state);
  fireEvent.click(screen.getByRole("button", { name: /Select card: Resident Hall Competition/ }));
  fireEvent.click(screen.getByRole("button", { name: "Use" }));
  expect(screen.getByText("108")).toBeInTheDocument();
  expect(screen.getByText("(per turn +9)")).toBeInTheDocument();
  expect(screen.getByText(/Player: Resident Hall Competition/)).toHaveTextContent("Starts in round: 1");
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  expect(screen.getByText("117")).toBeInTheDocument();
  expect(screen.getByText(/Player: Resident Hall Competition/)).toHaveTextContent("turns remaining: 3");
});
