import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it } from "vitest";
import App from "../src/app/App";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

it("offers the bilingual post-survey on level selection and after the level 4 introduction only", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getByRole("button", { name: "Level Selection" }));
  const checkLink = () => {
    const link = screen.getByRole("link", { name: /post-survey/ });
    expect(link).toHaveAttribute("href", "https://docs.google.com/forms/d/e/1FAIpQLSdZPQ80nPx5BlvbLNHrgYXArbIe1MxZZCGydhRH_UvxUl7S_Q/viewform");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    return link;
  };
  checkLink();
  expect(screen.getByText(/After you finish playing/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /^Level 4 / }));
  const description = screen.getByText(/More levels are still under development/);
  expect(description.parentElement).toContainElement(checkLink());
  expect(description.compareDocumentPosition(checkLink()) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(screen.getByRole("button", { name: "Start Game" })).toBeDisabled();
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
  expect(screen.getByText("后续关卡尚未开发……感谢您的游玩！如您在游玩前填写了pre-survey，请花几分钟的时间点击以下链接以继续完成post-survey。万分感谢您的支持！")).toBeInTheDocument();
  expect(checkLink()).toHaveTextContent("填写游玩后问卷");
  fireEvent.click(screen.getByRole("button", { name: "返回关卡选择" }));
  expect(screen.getByText(/完成游戏体验后，您可以点击以下链接/)).toBeInTheDocument();
  checkLink();
  fireEvent.click(screen.getByRole("button", { name: /^关卡 1 校园/ }));
  expect(screen.queryByRole("link", { name: /post-survey/ })).not.toBeInTheDocument();
});
