import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import App from "../src/app/App";
import { level01 } from "../src/game/levels/level01";
import { level3Cards as oceanCards } from "../src/game/cards/level3";
import { level3Intents } from "../src/game/enemies/level3";
import { level2Intents } from "../src/game/enemies/level2";
const incrementalIntents = [...level2Intents.slice(5), ...level3Intents];
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
it("displays player and enemy scheduled effects and bilingual durations without resetting", () => {
  const original = structuredClone(level01);
  try {
    // Exercise the Ocean components with a controlled Campus test configuration.
    Object.assign(level01, { ...original, hardHitRounds: undefined,
      startingDeck: ["Card_020", ...Array.from({ length: 15 }, () => "Card_022")],
      enemyActionSequence: ["EnemyAction_016"], sequenceEnd: "stop",
    });
    localStorage.clear();
    vi.spyOn(Math, "random").mockReturnValue(0.999);
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
    fireEvent.click(screen.getByRole("button", { name: "Level Selection" }));
    fireEvent.click(screen.getByRole("button", { name: /^Level 1 Campus/ }));
    fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
    expect(screen.getByRole("heading", { name: "Cut Transit Service" })).toBeInTheDocument();
    expect(screen.queryByText(/Fewer routes and less frequent service/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Select card: Before the Rain/ }));
    expect(screen.getByText(oceanCards[0].environmentalDescription!.en)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Use" }));
    const playerEffects = screen.getAllByText(/Player: Before the Rain/);
    expect(playerEffects).toHaveLength(1);
    expect(playerEffects[0]).toHaveTextContent("EP +8");
    expect(playerEffects[0]).toHaveTextContent("After enemy action");
    fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
    expect(screen.getByText("Round 2 / 5")).toBeInTheDocument();
    const enemyEffects = screen.getAllByText(/Enemy: Cut Transit Service/);
    expect(enemyEffects[0]).toHaveTextContent("Available energy -1");
    expect(enemyEffects[0]).toHaveTextContent("turns remaining: 2");
    expect(enemyEffects[1]).toHaveTextContent("turns remaining: 3");
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
    expect(screen.getByText("回合 2 / 5")).toBeInTheDocument();
    const chinese = screen.getAllByText(/玩家: 雨前清理/);
    expect(chinese[0]).toHaveTextContent("敌人行动后");
    expect(chinese[0]).toHaveTextContent("剩余回合: 6");
    expect(screen.getAllByText(/敌人: 削减公交服务/)).toHaveLength(2);
    expect(screen.getByText("第 1 轮：削减公交服务，EP −0")).toBeInTheDocument();
    expect(incrementalIntents.every((intent) => typeof intent.environmentalDescription.en === "string")).toBe(true);
  } finally {
    Object.assign(level01, original);
  }
});
