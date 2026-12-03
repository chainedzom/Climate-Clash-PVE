import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../src/app/App";
import { enemyArtwork, placeholderArtwork, publicAssetUrl } from "../src/app/assets/artwork";

function startBattle() {
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getByRole("button", { name: "Level Selection" }));
  fireEvent.click(screen.getByRole("button", { name: /^Level 1 Campus/ }));
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
}
beforeEach(() => {
  localStorage.clear();
  vi.spyOn(Math, "random").mockReturnValue(0.999);
  Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
    configurable: true,
    value: function(this: HTMLDialogElement) { this.setAttribute("open", ""); },
  });
  Object.defineProperty(HTMLDialogElement.prototype, "close", {
    configurable: true,
    value: function(this: HTMLDialogElement) { this.removeAttribute("open"); },
  });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it.each([false, true])("confirms only the bottom restart, preserves selection on cancel and resets on confirmation (Chinese: %s)", (chinese) => {
  render(<App />);
  startBattle();
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  fireEvent.click(screen.getAllByRole("button", { name: /^Select card:/ })[0]);
  if (chinese) fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
  const restart = screen.getByRole("button", { name: chinese ? "重新开始关卡" : "Restart level" });
  expect(restart).toHaveClass("restart-level");
  expect(screen.queryByRole("button", { name: chinese ? "重新开始" : "Restart" })).not.toBeInTheDocument();
  const selected = screen.getAllByRole("button", { name: chinese ? /^选中卡牌:/ : /^Select card:/ })[0];
  const calls = vi.mocked(window.scrollTo).mock.calls.length;
  fireEvent.click(restart);
  const dialog = screen.getByRole("dialog", { name: chinese ? "这将重新开始本关！" : "This will restart the current level!" });
  expect(within(dialog).getByRole("button", { name: chinese ? "取消" : "Cancel" })).toHaveFocus();
  fireEvent.click(within(dialog).getByRole("button", { name: chinese ? "取消" : "Cancel" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(selected).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText(chinese ? "回合 2 / 5" : "Round 2 / 5")).toBeInTheDocument();
  expect(window.scrollTo).toHaveBeenCalledTimes(calls);
  fireEvent.click(restart);
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: chinese ? "重新开始" : "Restart" }));
  expect(screen.getByText(chinese ? "回合 1 / 5" : "Round 1 / 5")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: chinese ? "使用" : "Use" })).toBeDisabled();
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(window.scrollTo).toHaveBeenCalledTimes(calls + 1);
});

it("places end turn after Use and Cancel and resets scroll only when entering or re-entering battle", () => {
  render(<App />);
  expect(window.scrollTo).not.toHaveBeenCalled();
  startBattle();
  expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 0, left: 0, behavior: "instant" });
  expect(window.scrollTo).toHaveBeenCalledTimes(1);
  const end = screen.getByRole("button", { name: /End Turn/ });
  expect(within(end.parentElement!).getAllByRole("button").map(button => button.textContent)).toEqual(["Use", "Cancel", "End Turn →"]);
  expect(end).toHaveClass("end-turn");
  fireEvent.click(screen.getAllByRole("button", { name: /^Select card:/ })[0]);
  fireEvent.click(screen.getByRole("button", { name: "Use" }));
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
  expect(window.scrollTo).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("button", { name: "返回关卡选择" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "我要离开" }));
  fireEvent.click(screen.getByRole("button", { name: /^关卡 1 校园/ }));
  fireEvent.click(screen.getByRole("button", { name: "开始游戏" }));
  expect(window.scrollTo).toHaveBeenCalledTimes(2);
});

it("updates current intent artwork and translated alt text, falls back on error and uses placeholder after battle", () => {
  const original4 = enemyArtwork.EnemyAction_007;
  const original5 = enemyArtwork.EnemyAction_005;
  enemyArtwork.EnemyAction_007 = "enemy-actions/EnemyAction_001.svg";
  enemyArtwork.EnemyAction_005 = "enemy-actions/EnemyAction_002.svg";
  try {
    render(<App />);
    startBattle();
    const image = screen.getByRole("img", { name: /Current enemy intent illustration: Contaminate Trash/ });
    expect(image).toHaveAttribute("src", publicAssetUrl(enemyArtwork.EnemyAction_007));
    fireEvent.error(image);
    expect(image).toHaveAttribute("src", publicAssetUrl(placeholderArtwork));
    fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
    expect(screen.getByRole("img", { name: /Current enemy intent illustration: Solo Car Commute/ })).toHaveAttribute("src", publicAssetUrl(enemyArtwork.EnemyAction_005));
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
    expect(screen.getByRole("img", { name: /当前敌人意图插图: 独自驾车通勤/ })).toBeInTheDocument();
    for (let i = 0; i < 5; i++) fireEvent.click(screen.getByRole("button", { name: /结束回合/ }));
    expect(screen.getByRole("img", { name: "敌人意图插图占位 — 战斗已结束" })).toHaveAttribute("src", publicAssetUrl(placeholderArtwork));
    expect(screen.getByRole("button", { name: /结束回合/ })).toBeDisabled();
    expect(screen.queryByRole("button", { name: "重新开始" })).not.toBeInTheDocument();
  } finally {
    if (original4 === undefined) delete enemyArtwork.EnemyAction_007; else enemyArtwork.EnemyAction_007 = original4;
    if (original5 === undefined) delete enemyArtwork.EnemyAction_005; else enemyArtwork.EnemyAction_005 = original5;
  }
});
