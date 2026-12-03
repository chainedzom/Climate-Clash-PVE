import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import App from "../src/app/App";
import { level01 } from "../src/game/levels/level01";
import { oceanCards } from "../src/game/cards/ocean";
import { incrementalIntents } from "../src/game/enemies/incremental";
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
it("displays both scheduled components, environment context and bilingual durations without resetting", () => {
  const original = structuredClone(level01);
  try {
    // Exercise the Ocean components with a controlled Campus test configuration.
    Object.assign(level01, { ...original, hardHitRounds: undefined,
      startingDeck: ["Card_026", ...Array.from({ length: 15 }, () => "Card_020")],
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
    fireEvent.click(screen.getByRole("button", { name: /Select card: Tide-Pool Protection/ }));
    expect(screen.getByText(oceanCards[6].environmentalDescription!.en)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Use" }));
    const playerEffects = screen.getAllByText(/Player: Tide-Pool Protection/);
    expect(playerEffects).toHaveLength(2);
    expect(playerEffects[0]).toHaveTextContent("Cards per turn +1");
    expect(playerEffects[0]).toHaveTextContent("Turn start");
    expect(playerEffects[1]).toHaveTextContent("EP +7");
    expect(playerEffects[1]).toHaveTextContent("After enemy action");
    fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
    expect(screen.getByText("Round 2 / 5")).toBeInTheDocument();
    const enemyEffects = screen.getAllByText(/Enemy: Cut Transit Service/);
    expect(enemyEffects[0]).toHaveTextContent("Available energy -1");
    expect(enemyEffects[0]).toHaveTextContent("turns remaining: 2");
    expect(enemyEffects[1]).toHaveTextContent("turns remaining: 3");
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
    expect(screen.getByText("回合 2 / 5")).toBeInTheDocument();
    const chinese = screen.getAllByText(/玩家: 潮池保护/);
    expect(chinese[0]).toHaveTextContent("回合开始");
    expect(chinese[0]).toHaveTextContent("剩余回合: 2");
    expect(chinese[1]).toHaveTextContent("敌人行动后");
    expect(screen.getAllByText(/敌人: 削减公交服务/)).toHaveLength(2);
    expect(screen.getByText("第 1 轮：削减公交服务，EP −0")).toBeInTheDocument();
    expect(incrementalIntents.every((intent) => intent.environmentalDescription.length === 0)).toBe(true);
  } finally {
    Object.assign(level01, original);
  }
});
