import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../src/app/App";
beforeEach(() => {
  localStorage.clear();
  vi.spyOn(Math, "random").mockReturnValue(0.999);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
it("defaults to English, completes and restarts a battle", () => {
  render(<App />);
  expect(document.documentElement.lang).toBe("en");
  expect(screen.getByRole("combobox", { name: "Language" })).toHaveValue("en");
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  expect(screen.getByText("Immediately gain 12 EP.")).toBeInTheDocument();
  expect(screen.getByText("Placeholder action: EP −20")).toBeInTheDocument();
  for (let i = 0; i < 5; i++)
    fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  expect(screen.getByRole("heading", { name: "Victory" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /End Turn/ })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Restart" }));
  expect(screen.getByText("Round 1 / 5")).toBeInTheDocument();
});
it("switches all battle text and past logs without losing battle progress", () => {
  const view = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getAllByRole("button", { name: "Play card" })[0]);
  expect(
    screen.getByRole("button", { name: "Already used this round" }),
  ).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  fireEvent.click(screen.getByRole("combobox", { name: "Language" }));
  fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
    target: { value: "zh-CN" },
  });
  expect(document.documentElement.lang).toBe("zh-CN");
  expect(screen.getByText("回合 2 / 5")).toBeInTheDocument();
  expect(screen.getByText("192")).toBeInTheDocument();
  expect(screen.getByText("立即增加 12 EP。")).toBeInTheDocument();
  expect(screen.getByText("占位行为：EP −30")).toBeInTheDocument();
  fireEvent.click(screen.getByText("战斗记录"));
  expect(screen.getByText("第 1 轮：使用 Card_001")).toBeInTheDocument();
  expect(screen.getByText("持续效果：EP +100")).toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox", { name: "语言" }), {
    target: { value: "en" },
  });
  expect(screen.getByText("Round 2 / 5")).toBeInTheDocument();
  expect(screen.getByText("Round 1: played Card_001")).toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
    target: { value: "zh-CN" },
  });
  view.unmount();
  render(<App />);
  expect(screen.getByRole("button", { name: "开始游戏" })).toBeInTheDocument();
});
it("supports a complete Chinese battle and localized disabled reasons", () => {
  render(<App />);
  fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
    target: { value: "zh-CN" },
  });
  fireEvent.click(screen.getByRole("button", { name: "开始游戏" }));
  fireEvent.click(screen.getAllByRole("button", { name: "使用卡牌" })[0]);
  expect(screen.getByRole("button", { name: "本回合已使用" })).toBeDisabled();
  for (let i = 0; i < 5; i++)
    fireEvent.click(screen.getByRole("button", { name: /结束回合/ }));
  expect(screen.getByRole("heading", { name: "胜利" })).toBeInTheDocument();
  for (const button of screen.getAllByRole("button", { name: "游戏已经结束" }))
    expect(button).toBeDisabled();
});
it("falls back to English with invalid or unavailable storage", () => {
  localStorage.setItem("climate-clash-language", "invalid");
  const view = render(<App />);
  expect(
    screen.getByRole("button", { name: "Start Game" }),
  ).toBeInTheDocument();
  view.unmount();
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("Storage blocked");
  });
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("Storage blocked");
  });
  render(<App />);
  fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
    target: { value: "zh-CN" },
  });
  expect(screen.getByRole("button", { name: "开始游戏" })).toBeInTheDocument();
});
