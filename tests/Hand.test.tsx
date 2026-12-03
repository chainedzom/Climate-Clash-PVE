import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Hand } from "../src/app/Hand";
import { initializeBattle } from "../src/game/core/battle";
import { level01 } from "../src/game/levels/level01";

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
it("selects, switches, cancels, retains selection across language and clears only successful use", () => {
  const state = initializeBattle(level01, () => 0.999);
  const onPlay = vi.fn(() => false);
  const view = render(<Hand state={state} language="en" onPlay={onPlay} />);
  expect(screen.getByRole("button", { name: "Use" })).toBeDisabled();
  const selections = screen.getAllByRole("button", { name: /^Select card:/ });
  fireEvent.click(selections[0]);
  expect(onPlay).not.toHaveBeenCalled();
  expect(selections[0]).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(selections[1]);
  expect(selections[0]).toHaveAttribute("aria-pressed", "false");
  expect(selections[1]).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(screen.getByRole("button", { name: "Use" })).toBeDisabled();
  fireEvent.click(selections[0]);
  view.rerender(<Hand state={state} language="zh-CN" onPlay={onPlay} />);
  expect(screen.getByRole("button", { name: "使用" })).toBeEnabled();
  fireEvent.click(screen.getByRole("button", { name: "使用" }));
  expect(onPlay).toHaveBeenCalledWith(state.player.hand[0].instanceId);
  expect(screen.getByRole("button", { name: "使用" })).toBeEnabled();
  onPlay.mockReturnValue(true);
  fireEvent.click(screen.getByRole("button", { name: "使用" }));
  expect(screen.getByRole("button", { name: "使用" })).toBeDisabled();
});
it("updates independent scroll boundaries on scroll and resize, scrolls a viewport and observes cleanup", () => {
  const disconnect = vi.fn();
  let resize = () => {};
  vi.stubGlobal("ResizeObserver", class {
    constructor(callback: () => void) { resize = callback; }
    observe = vi.fn();
    disconnect = disconnect;
  });
  const state = initializeBattle(level01, () => 0.999);
  const view = render(<Hand state={state} language="en" onPlay={() => true} />);
  const rail = document.getElementById("hand-rail")!;
  let left = 0;
  Object.defineProperties(rail, {
    clientWidth: { configurable: true, value: 400 },
    scrollWidth: { configurable: true, value: 944 },
    scrollLeft: { configurable: true, get: () => left },
    scrollBy: { configurable: true, value: vi.fn(({ left: amount }: { left: number }) => {
      left = Math.max(0, Math.min(544, left + amount));
      fireEvent.scroll(rail);
    }) },
  });
  fireEvent(window, new Event("resize"));
  const previous = screen.getByRole("button", { name: "Scroll hand left" });
  const next = screen.getByRole("button", { name: "Scroll hand right" });
  expect(previous).toBeDisabled();
  expect(next).toBeEnabled();
  fireEvent.click(next);
  expect(previous).toBeEnabled();
  expect(next).toBeEnabled();
  fireEvent.click(next);
  expect(next).toBeDisabled();
  fireEvent.click(previous);
  expect(next).toBeEnabled();
  Object.defineProperty(rail, "clientWidth", { value: 944 });
  left = 0;
  fireEvent(window, new Event("resize"));
  resize();
  expect(previous).toBeDisabled();
  expect(next).toBeDisabled();
  view.unmount();
  expect(disconnect).toHaveBeenCalled();
});
it("allows inspecting unaffordable cards without enabling use or changing battle state", () => {
  const state = initializeBattle(level01, () => 0.999);
  state.player.energy = 0;
  const before = structuredClone(state);
  const onPlay = vi.fn(() => true);
  render(<Hand state={state} language="en" onPlay={onPlay} />);
  fireEvent.click(screen.getAllByRole("button", { name: /^Select card:/ })[0]);
  expect(screen.getByRole("region", { name: "Card details" })).toHaveTextContent("Not enough energy");
  expect(screen.getByRole("button", { name: "Use" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Use" }));
  expect(onPlay).not.toHaveBeenCalled();
  expect(state).toEqual(before);
});

it.each([
  { left: -30, right: 190, expected: 70 },
  { left: 200, right: 420, expected: 220 },
  { left: 20, right: 240, expected: 100 },
])("keeps keyboard focus scrolling inside the hand rail: $left", ({ left, right, expected }) => {
  const state = initializeBattle(level01, () => 0.999);
  render(<Hand state={state} language="en" onPlay={() => true} />);
  const card = screen.getAllByRole("button", { name: /^Select card:/ })[0];
  const rail = document.getElementById("hand-rail")!;
  rail.scrollLeft = 100;
  vi.spyOn(card, "matches").mockReturnValue(true);
  vi.spyOn(card, "getBoundingClientRect").mockReturnValue({ left, right } as DOMRect);
  vi.spyOn(rail, "getBoundingClientRect").mockReturnValue({ left: 0, right: 300 } as DOMRect);
  const scrollIntoView = vi.fn();
  Object.defineProperty(card, "scrollIntoView", { configurable: true, value: scrollIntoView });
  fireEvent.focus(card);
  expect(rail.scrollLeft).toBe(expected);
  expect(scrollIntoView).not.toHaveBeenCalled();
});
