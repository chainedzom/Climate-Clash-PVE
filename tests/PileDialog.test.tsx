import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Hand } from "../src/app/Hand";
import { initializeBattle } from "../src/game/core/battle";
import { level01 } from "../src/game/levels/level01";
import { cards } from "../src/game/cards/definitions";

it.each(["drawPile", "discardPile"] as const)("shows localized reference text in hand and %s without links", (pile) => {
  const state = initializeBattle(level01, () => 0.999);
  const card = cards[state.player.hand[0].definitionId];
  const original = card.environmentalDescription;
  card.environmentalDescription = { en: "Additional card description.", "zh-CN": "补充卡牌描述。" };
  try {
    state.player[pile] = [state.player.hand[0]];
    const before = structuredClone(state);
    const view = render(<Hand state={state} language="en" onPlay={() => true} />);
    fireEvent.click(screen.getAllByRole("button", { name: /^Select card:/ })[0]);
    const detail = screen.getByRole("region", { name: "Card details" });
    expect(within(detail).getByText("Additional card description.").tagName).toBe("SMALL");
    expect(within(detail).queryByRole("link")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: pile === "drawPile" ? "Draw pile" : "Discard pile" }));
    const dialog = screen.getByRole("dialog");
    fireEvent.click(within(dialog).getByRole("button", { name: /^Select card:/ }));
    expect(within(dialog).getByText("Additional card description.")).toBeInTheDocument();
    view.rerender(<Hand state={state} language="zh-CN" onPlay={() => true} />);
    expect(within(detail).getByText("补充卡牌描述。")).toBeInTheDocument();
    expect(within(dialog).getByText("补充卡牌描述。").tagName).toBe("SMALL");
    expect(within(dialog).queryByRole("link")).not.toBeInTheDocument();
    expect(state).toEqual(before);
    card.environmentalDescription = { en: "", "zh-CN": "" };
    view.rerender(<Hand state={state} language="en" onPlay={() => true} />);
    expect(screen.queryByText("Additional card description.")).not.toBeInTheDocument();
    expect(screen.queryByText("Educational references coming soon")).not.toBeInTheDocument();
  } finally { card.environmentalDescription = original; }
});

beforeEach(() => {
  Object.defineProperty(HTMLDialogElement.prototype, "showModal", { configurable: true, value: function(this: HTMLDialogElement) { this.setAttribute("open", ""); } });
  Object.defineProperty(HTMLDialogElement.prototype, "close", { configurable: true, value: function(this: HTMLDialogElement) {
    this.removeAttribute("open"); this.dispatchEvent(new Event("close"));
  } });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
it("inspects ordered duplicate instances, preserves hand selection and state, closes and restores focus", () => {
  const state = initializeBattle(level01, () => 0.999);
  state.player.drawPile = [state.player.hand[0], { ...state.player.hand[0], instanceId: "duplicate" }];
  const before = structuredClone(state);
  const onPlay = vi.fn(() => true);
  const view = render(<Hand state={state} language="en" onPlay={onPlay} />);
  const handCard = screen.getAllByRole("button", { name: /^Select card:/ })[0];
  fireEvent.click(handCard);
  const trigger = screen.getByRole("button", { name: "Draw pile" });
  trigger.focus(); fireEvent.click(trigger);
  let dialog = screen.getByRole("dialog", { name: "Draw pile (2)" });
  const items = within(dialog).getAllByRole("button", { name: /^Select card:/ });
  expect(items).toHaveLength(2);
  expect(items[1]).toHaveAccessibleName(/duplicate/);
  fireEvent.click(items[1]);
  expect(within(dialog).getByRole("region", { name: "Card details" })).toHaveTextContent("duplicate");
  expect(within(dialog).queryByRole("button", { name: "Use" })).not.toBeInTheDocument();
  view.rerender(<Hand state={state} language="zh-CN" onPlay={onPlay} />);
  dialog = screen.getByRole("dialog", { name: "抽牌堆 (2)" });
  fireEvent.click(within(dialog).getByRole("button", { name: "关闭" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
  expect(handCard).toHaveAttribute("aria-pressed", "true");
  expect(state).toEqual(before); expect(onPlay).not.toHaveBeenCalled();
});
it("opens empty discard pile and handles native dismissal without changing state", () => {
  const state = initializeBattle(level01, () => 0.999);
  render(<Hand state={state} language="en" onPlay={() => true} />);
  fireEvent.click(screen.getByRole("button", { name: "Discard pile" }));
  const dialog = screen.getByRole("dialog", { name: "Discard pile (0)" });
  expect(within(dialog).getByText("This pile is empty.")).toBeInTheDocument();
  fireEvent(dialog, new Event("close"));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
