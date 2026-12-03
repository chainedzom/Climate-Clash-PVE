import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { existsSync } from "node:fs";
import App from "../src/app/App";

afterEach(() => { cleanup(); localStorage.clear(); });

it("keeps the supplied QR available across navigation and language changes", () => {
  localStorage.clear();
  render(<App />);
  const image = screen.getByRole("img", { name: "QR code to open Climate Clash" });
  expect(image).toHaveAttribute("src", "/climate-clash-qr.png");
  expect(existsSync("public/climate-clash-qr.png")).toBe(true);
  const panel = screen.getByRole("complementary", { name: "Scan the QR code to start playing" });
  expect(panel.querySelector("details")).toHaveAttribute("open");
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getByRole("button", { name: "Level Selection" }));
  fireEvent.click(screen.getByRole("button", { name: /Level 1 Campus/ }));
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  expect(image).toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
  expect(screen.getByText("扫描二维码开始游戏")).toBeInTheDocument();
  expect(screen.getByRole("img", { name: "打开 Climate Clash 的二维码" })).toBe(image);
  expect(screen.getByRole("button", { name: /结束回合/ })).toBeInTheDocument();
});
