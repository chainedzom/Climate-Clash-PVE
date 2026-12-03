import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import App from "../src/app/App";
import * as initialization from "../src/game/core/initializeLevel";
import { enemyActions } from "../src/game/enemies/definitions";
import { messages } from "../src/app/i18n";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });
it.each([1, 2, 3])("previews actual seeded intents and no next action on the last turn of level %s", (id) => {
  localStorage.clear();
  const original = initialization.initializeLevel;
  const result = original(id, () => 0.5);
  if (!result.success) throw new Error(result.error);
  result.state.ep = 999; // Isolate intent previews from defeat before the final round.
  vi.spyOn(initialization, "initializeLevel").mockImplementation(() => structuredClone(result));
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getByRole("button", { name: "Level Selection" }));
  fireEvent.click(screen.getByRole("button", { name: new RegExp("^Level " + id + " ") }));
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  const schedule = result.state.enemy.intentSchedule!;
  for (let index = 0; index < schedule.length; index++) {
    const intent = enemyActions[schedule[index]];
    const next = schedule[index + 1] ? enemyActions[schedule[index + 1]] : undefined;
    expect(screen.getByRole("heading", { name: intent.displayName!.en })).toBeInTheDocument();
    expect(screen.getByText(/^Next intent:/)).toHaveTextContent("Next intent: " + (next?.displayName!.en ?? messages.en.none));
    expect(screen.queryByText("Hard Hit", { exact: true }) !== null).toBe(intent.Hard_Hit);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
    expect(screen.getByRole("heading", { name: intent.displayName!["zh-CN"] })).toBeInTheDocument();
    expect(screen.getByText(/^下一意图:/)).toHaveTextContent("下一意图: " + (next?.displayName!["zh-CN"] ?? messages["zh-CN"].none));
    expect(screen.queryByText("重击", { exact: true }) !== null).toBe(intent.Hard_Hit);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "en" } });
    fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  }
  expect(screen.getByText(/^Next intent:/)).toHaveTextContent("Next intent: " + messages.en.none);
  expect(screen.getByRole("button", { name: /End Turn/ })).toBeDisabled();
});
