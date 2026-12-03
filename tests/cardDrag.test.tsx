import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Hand } from "../src/app/Hand";
import { cardDragSettings } from "../src/app/useCardDrag";
import { cardUnavailable, initializeBattle, playCard } from "../src/game/core/battle";
import { cards } from "../src/game/cards/definitions";
import { level01 } from "../src/game/levels/level01";

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(window, "scrollBy").mockImplementation(() => {});
  // jsdom does not implement PointerEvent coordinates/identity.
  vi.stubGlobal("PointerEvent", class extends MouseEvent {
    pointerId: number; pointerType: string; isPrimary: boolean;
    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.pointerId = init.pointerId ?? 1;
      this.pointerType = init.pointerType ?? "touch";
      this.isPrimary = init.isPrimary ?? true;
    }
  });
});
afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
const pointer = { pointerId: 1, clientX: 100, clientY: 300, button: 0 };
function setup(onPlay = vi.fn(() => true)) {
  const state = initializeBattle(level01, () => 0.999);
  const view = render(<Hand state={state} language="en" onPlay={onPlay} />);
  const card = screen.getAllByRole("button", { name: /^Select card:/ })[0];
  return { state, view, card, onPlay };
}
function hold(card: HTMLElement) {
  fireEvent.pointerDown(card, pointer);
  act(() => vi.advanceTimersByTime(cardDragSettings.hold));
}
function move(y: number, pointerId = 1) {
  fireEvent.pointerMove(window, { ...pointer, pointerId, clientY: y });
}

it("requires a long press and plays only when the matching pointer releases at the upward boundary", () => {
  const { card, state, onPlay } = setup();
  fireEvent.pointerDown(card, pointer);
  act(() => vi.advanceTimersByTime(cardDragSettings.hold - 1));
  expect(document.querySelector(".hand-drag-preview")).toBeNull();
  act(() => vi.advanceTimersByTime(1));
  expect(document.querySelector(".hand-drag-preview")).toBeInTheDocument();
  move(201);
  expect(onPlay).not.toHaveBeenCalled();
  move(200, 2);
  expect(onPlay).not.toHaveBeenCalled();
  move(200);
  expect(onPlay).not.toHaveBeenCalled();
  move(150);
  expect(onPlay).not.toHaveBeenCalled();
  fireEvent.pointerUp(window, { ...pointer, pointerId: 2, clientY: 200 });
  expect(onPlay).not.toHaveBeenCalled();
  fireEvent.pointerUp(window, { ...pointer, clientY: 200 });
  expect(onPlay).toHaveBeenCalledExactlyOnceWith(state.player.hand[0].instanceId);
  fireEvent.pointerUp(window, { ...pointer, clientY: 150 });
  fireEvent.click(card, { detail: 1 });
  expect(onPlay).toHaveBeenCalledTimes(1);
  expect(card).toHaveAttribute("aria-pressed", "false");
});

it("returns on engine rejection and keeps the original battle intact", () => {
  const state = initializeBattle(level01, () => 0.999);
  state.player.energy = 0;
  const before = structuredClone(state);
  const onPlay = vi.fn((id: string) => playCard(state, id).success);
  render(<Hand state={state} language="en" onPlay={onPlay} />);
  hold(screen.getAllByRole("button", { name: /^Select card:/ })[0]);
  move(180);
  expect(onPlay).not.toHaveBeenCalled();
  fireEvent.pointerUp(window, { ...pointer, clientY: 180 });
  expect(onPlay).toHaveBeenCalledTimes(1);
  expect(document.querySelector(".hand-drag-preview")).toHaveAttribute("data-returning", "true");
  expect(state).toEqual(before);
  move(100);
  expect(onPlay).toHaveBeenCalledTimes(1);
  act(() => vi.advanceTimersByTime(cardDragSettings.returnDuration));
  expect(document.querySelector(".hand-drag-preview")).toBeNull();
});

it.each(["pointercancel", "lostpointercapture", "escape", "blur"])("returns without playing even beyond the threshold on %s", (kind) => {
  const { card, onPlay } = setup();
  hold(card);
  move(150);
  if (kind === "escape") fireEvent.keyDown(window, { key: "Escape" });
  else if (kind === "blur") fireEvent.blur(window);
  else fireEvent(window, new PointerEvent(kind, pointer));
  expect(onPlay).not.toHaveBeenCalled();
  expect(document.querySelector(".hand-drag-preview")).toHaveAttribute("data-returning", "true");
  act(() => vi.advanceTimersByTime(cardDragSettings.returnDuration));
  expect(document.querySelector(".hand-drag-preview")).toBeNull();
});

it("returns when complete engine validation rejects a card that passes the availability check", () => {
  const state = initializeBattle(level01, () => 0.999);
  state.player.hand[0].definitionId = "Card_001";
  const before = structuredClone(state);
  const original = cards.Card_001;
  cards.Card_001 = { ...original, effects: [
    { type: "ep", amount: 12 },
    { type: "modifiers", changes: { cardsDrawnPerTurn: -3 } },
  ] };
  try {
    expect(cardUnavailable(state, state.player.hand[0])).toBeNull();
    const onPlay = vi.fn((id: string) => playCard(state, id).success);
    render(<Hand state={state} language="en" onPlay={onPlay} />);
    hold(screen.getAllByRole("button", { name: /^Select card:/ })[0]);
    move(200);
    expect(onPlay).not.toHaveBeenCalled();
    fireEvent.pointerUp(window, { ...pointer, clientY: 200 });
    expect(onPlay).toHaveReturnedWith(false);
    expect(state).toEqual(before);
    expect(document.querySelector(".hand-drag-preview")).toHaveAttribute("data-returning", "true");
  } finally { cards.Card_001 = original; }
});

it("unmounts a pending long press without submitting and allows downward dragging without play", () => {
  const { card, view, onPlay } = setup();
  fireEvent.pointerDown(card, pointer);
  view.unmount();
  act(() => vi.runAllTimers());
  expect(onPlay).not.toHaveBeenCalled();
  const next = setup();
  hold(next.card);
  move(450);
  fireEvent.pointerUp(window, { ...pointer, clientY: 450 });
  expect(next.onPlay).not.toHaveBeenCalled();
});

it.each([201, 250, 300, 350])("returns after crossing the threshold then releasing below it at y=%s", (clientY) => {
  const { card, onPlay } = setup();
  hold(card);
  move(150);
  move(clientY);
  expect(onPlay).not.toHaveBeenCalled();
  fireEvent.pointerUp(window, { ...pointer, clientY });
  expect(onPlay).not.toHaveBeenCalled();
  expect(document.querySelector(".hand-drag-preview")).toHaveAttribute("data-returning", "true");
});

it("uses the release position even when no move event reports that final position", () => {
  const { card, onPlay } = setup();
  hold(card);
  move(250);
  expect(onPlay).not.toHaveBeenCalled();
  fireEvent.pointerUp(window, { ...pointer, clientY: 190 });
  expect(onPlay).toHaveBeenCalledTimes(1);
});

it("locks horizontal browsing before the hold without ever scrolling the page", () => {
  const { card, onPlay } = setup();
  const rail = document.getElementById("hand-rail")!;
  rail.scrollLeft = 100;
  fireEvent.pointerDown(card, pointer);
  fireEvent.pointerMove(window, { ...pointer, clientX: 50 });
  expect(rail.scrollLeft).toBe(150);
  act(() => vi.advanceTimersByTime(500));
  move(100);
  expect(window.scrollBy).not.toHaveBeenCalled();
  expect(rail.scrollLeft).toBe(100);
  fireEvent.pointerUp(window, pointer);
  fireEvent.click(card, { detail: 1 });
  expect(card).toHaveAttribute("aria-pressed", "false");
  expect(onPlay).not.toHaveBeenCalled();
  expect(document.querySelector(".hand-drag-preview")).toBeNull();
});

it("keeps quick clicks and keyboard activation, translates the hint and cleans up on unmount", () => {
  const { card, state, view, onPlay } = setup();
  fireEvent.pointerDown(card, pointer);
  fireEvent.pointerUp(window, pointer);
  fireEvent.click(card, { detail: 1 });
  expect(card).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  fireEvent.click(card, { detail: 0 });
  expect(card).toHaveAttribute("aria-pressed", "true");
  hold(card);
  view.rerender(<Hand state={state} language="zh-CN" onPlay={onPlay} />);
  expect(screen.getByText(/长按卡牌后/)).toBeInTheDocument();
  expect(card).toHaveAttribute("aria-pressed", "true");
  view.unmount();
  act(() => vi.runAllTimers());
  move(100);
  expect(onPlay).not.toHaveBeenCalled();
  expect(document.querySelector(".hand-drag-preview")).toBeNull();
});

it("keeps vertical movement pending, measures the activation origin and follows the latest pointer", () => {
  const { card, onPlay } = setup();
  const bounds = vi.spyOn(card, "getBoundingClientRect");
  bounds.mockReturnValue({ left: 20, top: 400 } as DOMRect);
  fireEvent.pointerDown(card, pointer);
  move(260);
  expect(window.scrollBy).not.toHaveBeenCalled();
  expect(document.querySelector(".hand-drag-preview")).toBeNull();
  bounds.mockReturnValue({ left: 30, top: 390 } as DOMRect);
  act(() => vi.advanceTimersByTime(cardDragSettings.hold));
  expect(document.querySelector(".hand-drag-preview")).toHaveStyle({ left: "30px", top: "390px", transform: "translate(0px, -40px)" });
  move(190);
  fireEvent.pointerUp(window, { ...pointer, clientY: 190 });
  expect(onPlay).toHaveBeenCalledTimes(1);
  expect(window.scrollBy).not.toHaveBeenCalled();
});

it.each(["pointercancel", "lostpointercapture", "blur", "resize"])("cleans up vertical pending movement on %s", (kind) => {
  const { card, onPlay } = setup();
  fireEvent.pointerDown(card, pointer);
  move(250);
  fireEvent(window, new PointerEvent(kind, pointer));
  act(() => vi.advanceTimersByTime(cardDragSettings.hold));
  expect(document.querySelector(".hand-drag-preview")).toBeNull();
  expect(window.scrollBy).not.toHaveBeenCalled();
  expect(onPlay).not.toHaveBeenCalled();
});

it("focuses pointer-selected cards without requesting ancestor scrolling", () => {
  const { card } = setup();
  const focus = vi.spyOn(card, "focus");
  const rail = document.getElementById("hand-rail")!;
  rail.scrollLeft = 50;
  fireEvent.pointerDown(card, pointer);
  expect(focus).toHaveBeenCalledWith({ preventScroll: true });
  expect(rail.scrollLeft).toBe(50);
  expect(window.scrollBy).not.toHaveBeenCalled();
  fireEvent.pointerUp(window, pointer);
  fireEvent.click(card, { detail: 1 });
  expect(card).toHaveAttribute("aria-pressed", "true");
});
