import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../src/app/App";
import * as initialization from "../src/game/core/initializeLevel";
import { levels } from "../src/game/levels/catalog";

const initializeLevel = initialization.initializeLevel;

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(Math, "random").mockReturnValue(0.999);
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function enterBattle(id: number, victory = true) {
  vi.spyOn(initialization, "initializeLevel").mockImplementation((levelId) => {
    const result = initializeLevel(levelId);
    if (result.success) {
      result.state.ep = victory ? 999 : 1;
      result.state.level = { ...result.state.level, maxRounds: 1 };
    }
    return result;
  });
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getByRole("button", { name: "Level Selection" }));
  fireEvent.click(screen.getByRole("button", { name: new RegExp(`^Level ${id} `) }));
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  expect(screen.queryByRole("button", { name: "Next Level" })).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Restart" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
}

it.each([1, 2, 3])("opens the next visible introduction after victory in level %s", (id) => {
  enterBattle(id);
  expect(screen.getByRole("heading", { name: "Victory" })).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Restart" })).not.toBeInTheDocument();
  const calls = vi.mocked(window.scrollTo).mock.calls.length;
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
  fireEvent.click(screen.getByRole("button", { name: "下一关" }));
  expect(screen.getByRole("heading", { name: levels[id].title["zh-CN"] })).toBeInTheDocument();
  expect(screen.getByText(`关卡 ${id + 1}`)).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("zh-CN");
  expect(screen.queryByRole("button", { name: /结束回合/ })).not.toBeInTheDocument();
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(window.scrollTo).toHaveBeenCalledTimes(calls + 1);
  const start = screen.getByRole("button", { name: "开始游戏" });
  if (id === 3) expect(start).toBeDisabled();
  else {
    fireEvent.click(start);
    expect(initialization.initializeLevel).toHaveBeenLastCalledWith(id + 1);
    expect(screen.getByText("回合 1 / 1")).toBeInTheDocument();
  }
});

it("does not offer the next level after defeat", () => {
  enterBattle(1, false);
  expect(screen.getByRole("heading", { name: "Defeat" })).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Next Level" })).not.toBeInTheDocument();
});

it.each([1, 2, 3])("restarts defeated level %s directly from the bilingual settlement control", (id) => {
  enterBattle(id, false);
  const restart = screen.getByRole("button", { name: "Restart" });
  expect(screen.getByRole("status")).toContainElement(restart);
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
  expect(restart).toHaveTextContent("重新开始");
  const calls = vi.mocked(window.scrollTo).mock.calls.length;
  vi.mocked(initialization.initializeLevel).mockImplementation(initializeLevel);
  fireEvent.click(restart);
  expect(initialization.initializeLevel).toHaveBeenLastCalledWith(id);
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.getByText(`回合 1 / ${levels[id - 1].gameplay!.maxRounds}`)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /结束回合/ })).toBeEnabled();
  expect(screen.getByRole("combobox")).toHaveValue("zh-CN");
  expect(window.scrollTo).toHaveBeenCalledTimes(calls + 1);
});

it("does not offer a hidden successor when no visible level remains", () => {
  vi.spyOn(levels, "slice").mockReturnValue(levels.slice(4));
  enterBattle(3);
  expect(screen.getByRole("heading", { name: "Victory" })).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Next Level" })).not.toBeInTheDocument();
});
