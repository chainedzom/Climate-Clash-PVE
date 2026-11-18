import { fireEvent, render, screen, cleanup, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../src/app/App";
import { enemyActions } from "../src/game/enemies/EnemyIntentManager";
const campaignName = "Awareness campaign for food waste";
const campaignNameZh = "进行减少食物浪费的宣传活动";
const citationUrl =
  "https://www.sciencedirect.com/science/article/pii/S2772912524000538?via%3Dihub";
beforeEach(() => {
  localStorage.clear();
  vi.spyOn(Math, "random").mockReturnValue(0.999);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
it("shows modifier artwork in the effects area when its source first applies", () => {
  const original = enemyActions.EnemyAction_001;
  enemyActions.EnemyAction_001 = {
    ...original,
    modifierChanges: { EPChangePerTurn: 5 },
  };
  try {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
    const artwork = screen.getByRole("list", { name: "Global modifier artwork" });
    expect(artwork).toBeEmptyDOMElement();
    fireEvent.click(
      within(screen.getByText("Card_002").closest("article")!).getByRole(
        "button",
        { name: "Play card" },
      ),
    );
    fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
    expect(
      within(artwork).getAllByAltText("").map((image) => image.getAttribute("src")),
    ).toEqual([
      `${import.meta.env.BASE_URL}cards/Card_002.svg`,
      `${import.meta.env.BASE_URL}enemy-actions/EnemyAction_001.svg`,
    ]);
    const [playerArtwork, enemyArtwork] = within(artwork).getAllByRole("listitem");
    expect(playerArtwork).toHaveTextContent("ACTION / ENERGY");
    expect(enemyArtwork).toHaveTextContent(/^EnemyAction_001$/);
    fireEvent.click(screen.getByRole("button", { name: "Restart level" }));
    expect(artwork).toBeEmptyDOMElement();
  } finally {
    enemyActions.EnemyAction_001 = original;
  }
});
it("shows each hand card's classification and translates it in place", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));

  expect(screen.queryByText("Normal card")).not.toBeInTheDocument();
  expect(screen.queryByText("Special card")).not.toBeInTheDocument();
  const hand = screen.getAllByRole("article");
  const classifications = hand.map((card) => card.querySelector(".card-classification"));
  expect(classifications.map((label) => label?.textContent)).toEqual([
    "EVENT",
    "ACTION / ENERGY",
    "ACTION / WATER",
    "ACTION / MATERIALS",
    "EVENT",
  ]);

  fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
    target: { value: "zh-CN" },
  });
  expect(classifications.map((label) => label?.textContent)).toEqual([
    "事件牌",
    "行动牌 / 能源",
    "行动牌 / 水资源",
    "行动牌 / 材料资源",
    "事件牌",
  ]);
  expect(screen.queryByText("普通卡")).not.toBeInTheDocument();
  expect(screen.queryByText("特殊卡")).not.toBeInTheDocument();
  expect(screen.getByText("回合 2 / 5")).toBeInTheDocument();
});
it("reserves an art slot for each hand card with its own definition's image", () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  const images = container.querySelectorAll(".card img");
  expect(Array.from(images, (image) => image.getAttribute("src"))).toEqual(
    ["Card_001", "Card_002", "Card_003", "Card_004", "Card_005"].map(
      (id) => `${import.meta.env.BASE_URL}cards/${id}.svg`,
    ),
  );
  for (const image of images) expect(image).toHaveAttribute("alt", "");
});
it("defaults to English, completes and restarts a battle", () => {
  render(<App />);
  expect(document.documentElement.lang).toBe("en");
  expect(screen.getByRole("combobox", { name: "Language" })).toHaveValue("en");
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  expect(screen.getByRole("heading", { name: campaignName })).toBeInTheDocument();
  expect(screen.getByText("Placeholder action: EP −20")).toBeInTheDocument();
  for (let i = 0; i < 4; i++)
    fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  expect(screen.getByRole("heading", { name: "Defeat" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /End Turn/ })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Restart" }));
  expect(screen.getByText("Round 1 / 5")).toBeInTheDocument();
});
it("switches all battle text and past logs without losing battle progress", () => {
  const view = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  const campaign = within(
    screen.getByRole("heading", { name: campaignName }).closest("article")!,
  );
  fireEvent.click(campaign.getByText("Card details"));
  expect(
    campaign.getByRole("link", { name: /Research reference/ }),
  ).toHaveAttribute("href", citationUrl);
  fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
    target: { value: "zh-CN" },
  });
  expect(campaign.getByRole("heading", { name: campaignNameZh })).toBeInTheDocument();
  expect(campaign.getByText("进入效果区。每回合结束时 EP +10。")).toBeInTheDocument();
  expect(campaign.getByRole("link", { name: /研究文献/ })).toHaveAttribute(
    "href",
    citationUrl,
  );
  fireEvent.change(screen.getByRole("combobox", { name: "语言" }), {
    target: { value: "en" },
  });
  fireEvent.click(campaign.getByRole("button", { name: "Play card" }));
  expect(screen.queryByRole("heading", { name: campaignName })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  fireEvent.click(screen.getByRole("combobox", { name: "Language" }));
  fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
    target: { value: "zh-CN" },
  });
  expect(document.documentElement.lang).toBe("zh-CN");
  expect(screen.getByText("回合 2 / 5")).toBeInTheDocument();
  expect(screen.getByText("90")).toBeInTheDocument();
  expect(screen.getByRole("list", { name: /卡图/ })).toHaveTextContent(campaignNameZh);
  expect(within(screen.getByRole("list", { name: /卡图/ })).getByText("事件牌")).toBeInTheDocument();
  expect(screen.getByText("占位行为：EP −30")).toBeInTheDocument();
  fireEvent.click(screen.getByText("战斗记录"));
  expect(screen.getByText(`第 1 轮：使用 ${campaignNameZh}`)).toBeInTheDocument();
  expect(screen.getByText("持续效果：EP +10")).toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox", { name: "语言" }), {
    target: { value: "en" },
  });
  expect(screen.getByText("Round 2 / 5")).toBeInTheDocument();
  expect(screen.getByText(`Round 1: played ${campaignName}`)).toBeInTheDocument();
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
  const card = within(
    screen.getByRole("heading", { name: "Card_003" }).closest("article")!,
  );
  fireEvent.click(card.getByRole("button", { name: "使用卡牌" }));
  expect(screen.getByRole("button", { name: "本回合已使用" })).toBeDisabled();
  for (let i = 0; i < 5; i++)
    fireEvent.click(screen.getByRole("button", { name: /结束回合/ }));
  expect(screen.getByRole("heading", { name: "失败" })).toBeInTheDocument();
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
