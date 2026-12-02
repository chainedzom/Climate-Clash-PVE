import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Hand } from "../src/app/Hand";
import { initializeBattle } from "../src/game/core/battle";
import { level01 } from "../src/game/levels/level01";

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
