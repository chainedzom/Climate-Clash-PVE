import { initializeLevel } from "../src/game/core/initializeLevel";
import { intentManager } from "../src/game/enemies/EnemyIntentManager";
import { cardArtwork, getArtworkPath, publicAssetUrl } from "../src/app/assets/artwork";
import { fireEvent, render, screen, cleanup, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../src/app/App";
import { enemyActions } from "../src/game/enemies/EnemyIntentManager";
import { level01 } from "../src/game/levels/level01";
const currentLevel = structuredClone(level01);
const campaignName = "Find Another Way";
const campaignNameZh = "另辟蹊径";
it("offers an optional bilingual pre-survey before level selection", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  expect(screen.getByRole("heading", { name: "Before you play" })).toBeInTheDocument();
  expect(screen.getByText(/Your responses will help us understand/)).toBeInTheDocument();
  const link = screen.getByRole("link", { name: /Complete the pre-survey/ });
  expect(link).toHaveAttribute("href", "https://docs.google.com/forms/d/e/1FAIpQLSdZPQ80nPx5BlvbLNHrgYXArbIe1MxZZCGydhRH_UvxUl7S_Q/formResponse");
  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "noopener noreferrer");
  expect(screen.queryByRole("button", { name: /^Level 1 Campus/ })).not.toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
  expect(screen.getByRole("heading", { name: "开始游戏前" })).toBeInTheDocument();
  expect(screen.getByText("如您已完成填写或不想填写此文件，点击这里进入游戏")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /填写游戏前问卷/ })).toHaveAttribute("target", "_blank");
  fireEvent.click(screen.getByRole("button", { name: "关卡选择" }));
  expect(screen.getByRole("heading", { name: "关卡选择" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "返回主菜单" }));
  fireEvent.click(screen.getByRole("button", { name: "开始游戏" }));
  expect(screen.getByRole("heading", { name: "开始游戏前" })).toBeInTheDocument();
});
function startLevel(chinese = false) {
  const start = chinese ? "开始游戏" : "Start Game";
  fireEvent.click(screen.getByRole("button", { name: start }));
  fireEvent.click(screen.getByRole("button", { name: chinese ? "关卡选择" : "Level Selection" }));
  fireEvent.click(screen.getByRole("button", { name: chinese ? /关卡 1 校园/ : /Level 1 Campus/ }));
  fireEvent.click(screen.getByRole("button", { name: start }));
}
beforeEach(() => {
  Object.defineProperty(HTMLDialogElement.prototype, "showModal", { configurable: true, value: function(this: HTMLDialogElement) { this.setAttribute("open", ""); } });
  Object.defineProperty(HTMLDialogElement.prototype, "close", { configurable: true, value: function(this: HTMLDialogElement) { this.removeAttribute("open"); } });
  Object.assign(level01, { ...currentLevel,
    startingDeck: ["Card_001", "Card_002", "Card_003", "Card_004", "Card_005", "Card_001", "Card_003", "Card_004"],
    hardHitRounds: undefined,
    enemyActionSequence: ["EnemyAction_001", "EnemyAction_002", "EnemyAction_003"],
  });
  localStorage.clear();
  vi.spyOn(Math, "random").mockReturnValue(0.999);
});
afterEach(() => {
  Object.assign(level01, currentLevel);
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
    startLevel();
    const artwork = screen.getByRole("list", { name: "Global modifier artwork" });
    expect(artwork).toBeEmptyDOMElement();
    fireEvent.click(screen.getByRole("button", { name: /^Select card: Card_002/ }));
    fireEvent.click(screen.getByRole("button", { name: "Use" }));
    fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
    expect(
      within(artwork).getAllByAltText("").map((image) => image.getAttribute("src")),
    ).toEqual([
      publicAssetUrl(getArtworkPath("card", "Card_002")),
      publicAssetUrl(getArtworkPath("enemy", "EnemyAction_001")),
    ]);
    const [playerArtwork, enemyArtwork] = within(artwork).getAllByRole("listitem");
    expect(playerArtwork).toHaveTextContent("ACTION / ENERGY");
    expect(enemyArtwork).toHaveTextContent(/^EnemyAction_001$/);
    fireEvent.click(screen.getByRole("button", { name: "Restart level" }));
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Restart" }));
    expect(artwork).toBeEmptyDOMElement();
  } finally {
    enemyActions.EnemyAction_001 = original;
  }
});
it("shows each hand card's classification and translates it in place", () => {
  render(<App />);
  startLevel();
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
  startLevel();
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  const images = container.querySelectorAll(".card img");
  expect(Array.from(images, (image) => image.getAttribute("src"))).toEqual(
    ["Card_001", "Card_002", "Card_003", "Card_004", "Card_005"].map(
      (id) => publicAssetUrl(getArtworkPath("card", id)),
    ),
  );
  for (const image of images) expect(image).toHaveAttribute("alt", "");
});
it("defaults to English, completes and restarts a battle", () => {
  render(<App />);
  expect(document.documentElement.lang).toBe("en");
  expect(screen.getByRole("combobox", { name: "Language" })).toHaveValue("en");
  startLevel();
  expect(screen.getByRole("heading", { name: campaignName })).toBeInTheDocument();
  expect(screen.getByText("Placeholder action: EP −20")).toBeInTheDocument();
  for (let i = 0; i < 4; i++)
    fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  expect(screen.getByRole("heading", { name: "Defeat" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /End Turn/ })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Restart" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Restart level" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Restart" }));
  expect(screen.getByText("Round 1 / 5")).toBeInTheDocument();
});
it("switches all battle text and past logs without losing battle progress", () => {
  const view = render(<App />);
  startLevel();
  const campaign = within(
    screen.getByRole("heading", { name: campaignName }).closest("article")!,
  );
  fireEvent.click(campaign.getByRole("button"));
  const detail = within(screen.getByRole("region", { name: "Card details" }));
  expect(detail.getByText("When one approach cannot solve an environmental problem, try reducing demand, reusing resources, or choosing a lower-impact alternative. Effective solutions prevent pollution rather than simply moving it elsewhere.")).toBeInTheDocument();
  expect(detail.queryByRole("link")).not.toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
    target: { value: "zh-CN" },
  });
  expect(campaign.getByRole("heading", { name: campaignNameZh })).toBeInTheDocument();
  expect(detail.getByText("立即增加 3 EP。")).toBeInTheDocument();
  expect(detail.getByText("当一种方法无法解决环境问题时，可以尝试减少需求、重复利用资源，或选择环境影响更小的替代方案。有效的解决方案应预防污染，而非仅将污染转移到别处。")).toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox", { name: "语言" }), {
    target: { value: "en" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Use" }));
  expect(screen.queryByRole("heading", { name: campaignName })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  fireEvent.click(screen.getByRole("combobox", { name: "Language" }));
  fireEvent.change(screen.getByRole("combobox", { name: "Language" }), {
    target: { value: "zh-CN" },
  });
  expect(document.documentElement.lang).toBe("zh-CN");
  expect(screen.getByText("回合 2 / 5")).toBeInTheDocument();
  expect(screen.getByText("83")).toBeInTheDocument();
  expect(screen.getByRole("list", { name: /卡图/ })).toBeEmptyDOMElement();
  expect(screen.getByText("占位行为：EP −30")).toBeInTheDocument();
  fireEvent.click(screen.getByText("战斗记录"));
  expect(screen.getByText(`第 1 轮：使用 ${campaignNameZh}`)).toBeInTheDocument();
  expect(screen.getByText("持续效果：EP +0")).toBeInTheDocument();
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
  startLevel(true);
  const card = within(
    screen.getByRole("heading", { name: "Card_003" }).closest("article")!,
  );
  fireEvent.click(card.getByRole("button"));
  fireEvent.click(screen.getByRole("button", { name: "使用" }));
  expect(screen.queryByRole("heading", { name: "Card_003" })).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "使用" })).toBeDisabled();
  for (let i = 0; i < 5; i++)
    fireEvent.click(screen.getByRole("button", { name: /结束回合/ }));
  expect(screen.getByRole("heading", { name: "失败" })).toBeInTheDocument();
  fireEvent.click(screen.getAllByRole("button", { name: /^选中卡牌: Card_003/ })[0]);
  expect(screen.getByRole("button", { name: "使用" })).toBeDisabled();
  expect(screen.getByRole("region", { name: "卡牌详情" })).toHaveTextContent("游戏已经结束");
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

it("browses visible descriptions, remembers selection, and returns to menu", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getByRole("button", { name: "Level Selection" }));
  expect(screen.queryByRole("button", { name: /End Turn/ })).not.toBeInTheDocument();
  expect(screen.getAllByRole("button", { name: /^Level [1-5] / })).toHaveLength(4);
  expect(screen.queryByRole("button", { name: /^Level 5 / })).not.toBeInTheDocument();
  for (let id = 1; id <= 4; id++) {
    fireEvent.click(screen.getByRole("button", { name: new RegExp(`^Level ${id} `) }));
    expect(screen.getByRole("heading", { name: ["Campus", "City", "Ocean", "Level under development...", "Placeholder 5"][id - 1] })).toBeInTheDocument();
    expect(screen.getByText(new RegExp(id === 1 ? "^The bell rings" : `^Level ${id} description placeholder`))).toBeInTheDocument();
    const start = screen.getByRole("button", { name: "Start Game" });
    if (id > 3) {
      expect(start).toBeDisabled();
      fireEvent.click(start);
      expect(screen.queryByRole("button", { name: /End Turn/ })).not.toBeInTheDocument();
    } else expect(start).toBeEnabled();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
    expect(screen.getByRole("heading", { name: ["校园", "城市", "海洋", "关卡待开发...", "占位主题 5"][id - 1] })).toBeInTheDocument();
    expect(screen.getByText(new RegExp(id === 1 ? "^铃声响起" : `^关卡 ${id} 介绍占位文字`))).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "返回关卡选择" }));
    expect(screen.getByRole("button", { name: new RegExp(`^关卡 ${id} `) })).toHaveAttribute("aria-current", "true");
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "en" } });
  }
  fireEvent.click(screen.getByRole("button", { name: "Back to Main Menu" }));
  expect(screen.getByRole("button", { name: "Start Game" })).toBeInTheDocument();
});

it.each([2, 3])("starts, restarts and leaves newly opened level %s", (id) => {
  const expected = initializeLevel(id, () => 0.999);
  if (!expected.success) throw new Error(expected.error);
  const maxRounds = expected.state.level.maxRounds;
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getByRole("button", { name: "Level Selection" }));
  fireEvent.click(screen.getByRole("button", { name: new RegExp(`^Level ${id} `) }));
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  expect(screen.getByText(`Round 1 / ${maxRounds}`)).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: intentManager(expected.state).current()!.name!.en })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  expect(screen.getByText(`Round 2 / ${maxRounds}`)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Restart level" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Restart" }));
  expect(screen.getByText(`Round 1 / ${maxRounds}`)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Back to Level Selection" }));
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Leave Battle" }));
  expect(screen.getByRole("button", { name: new RegExp(`^Level ${id} `) })).toHaveAttribute("aria-current", "true");
});

it.each([false, true])("confirms leaving a battle and discards progress (Chinese: %s)", (chinese) => {
  // jsdom has no native modal implementation; emulate its open/close state.
  Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
    configurable: true,
    value: function (this: HTMLDialogElement) { this.setAttribute("open", ""); },
  });
  Object.defineProperty(HTMLDialogElement.prototype, "close", {
    configurable: true,
    value: function (this: HTMLDialogElement) { this.removeAttribute("open"); },
  });
  render(<App />);
  if (chinese) fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
  startLevel(chinese);
  fireEvent.click(screen.getByRole("button", { name: chinese ? /结束回合/ : /End Turn/ }));
  const back = screen.getByRole("button", { name: chinese ? "返回关卡选择" : "Back to Level Selection" });
  fireEvent.click(back);
  const warning = chinese ? "返回选关页面时，当前进度不会保存！" : "Your current progress will not be saved when you return to level selection!";
  const dialog = screen.getByRole("dialog", { name: warning });
  fireEvent.click(within(dialog).getByRole("button", { name: chinese ? "返回战斗" : "Return to Battle" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.getByText(chinese ? "回合 2 / 5" : "Round 2 / 5")).toBeInTheDocument();
  fireEvent.click(back);
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: chinese ? "我要离开" : "Leave Battle" }));
  expect(screen.getByRole("heading", { name: chinese ? "关卡选择" : "Level Selection" })).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: chinese ? /结束回合/ : /End Turn/ })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: chinese ? /关卡 1 校园/ : /Level 1 Campus/ }));
  fireEvent.click(screen.getByRole("button", { name: chinese ? "开始游戏" : "Start Game" }));
  expect(screen.getByText(chinese ? "回合 1 / 5" : "Round 1 / 5")).toBeInTheDocument();
  expect(screen.getByText("100")).toBeInTheDocument();
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

it("separates availability from descriptions and localizes level illustrations", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Start Game" }));
  fireEvent.click(screen.getByRole("button", { name: "Level Selection" }));
  expect(screen.getAllByText("Available")).toHaveLength(3);
  for (let id = 1; id <= 4; id++) {
    fireEvent.click(screen.getByRole("button", { name: new RegExp("^Level " + id + " ") }));
    const image = screen.getByRole("img", { name: /^Level illustration/ });
    expect(image).toHaveAttribute("src", import.meta.env.BASE_URL + "levels/Level_0" + id + ".png");
    expect(screen.getByText(id <= 3 ? "Available" : "Coming Soon · Not implemented")).toHaveClass("level-availability");
    fireEvent.change(screen.getByRole("combobox", { name: "Language" }), { target: { value: "zh-CN" } });
    expect(screen.getByRole("img", { name: /^关卡插图/ })).toHaveAttribute("src", image.getAttribute("src"));
    fireEvent.change(screen.getByRole("combobox", { name: "语言" }), { target: { value: "en" } });
    fireEvent.click(screen.getByRole("button", { name: "Back to Level Selection" }));
  }
});

it("shares a configured PNG between hand and effect artwork", () => {
  const previous = cardArtwork.Card_002;
  cardArtwork.Card_002 = "images/artwork-placeholder.png";
  try {
    render(<App />);
    startLevel();
    const card = screen.getByRole("heading", { name: "Card_002" }).closest("article")!;
    expect(card.querySelector("img")).toHaveAttribute("src", publicAssetUrl(cardArtwork.Card_002));
    fireEvent.click(within(card).getByRole("button"));
    fireEvent.click(screen.getByRole("button", { name: "Use" }));
    const effects = screen.getByRole("list", { name: "Global modifier artwork" });
    expect(effects.querySelector("img")).toHaveAttribute("src", card.querySelector("img")!.getAttribute("src"));
  } finally {
    cardArtwork.Card_002 = previous;
  }
});

it("renders intent context as separate bilingual body paragraphs without resetting battle", () => {
  level01.enemyActionSequence = ["EnemyAction_004", "EnemyAction_005"];
  const intent = enemyActions.EnemyAction_004;
  const original = intent.environmentalDescription;
  try {
    intent.environmentalDescription = { en: "First context paragraph.\n\nSecond context paragraph.", "zh-CN": "第一段背景。\n\n第二段背景。" };
    render(<App />);
    startLevel();
    const first = screen.getByText("First context paragraph.");
    expect(first.tagName).toBe("P");
    expect(first).toHaveClass("intent-context");
    expect(first.nextElementSibling).toHaveTextContent("Second context paragraph.");
    expect(first.previousElementSibling).toHaveTextContent("From the next turn until the battle ends, lose 6 EP after the enemy acts.");
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zh-CN" } });
    expect(screen.getByText("第一段背景。").nextElementSibling).toHaveTextContent("第二段背景。");
    expect(screen.getByText("第一段背景。").previousElementSibling).toHaveTextContent("从下一回合起至战斗结束，每回合在敌人行动后损失 6 EP。");
    expect(screen.getByText("回合 1 / 5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /结束回合/ }));
    expect(screen.queryByText("第一段背景。")).not.toBeInTheDocument();
    expect(screen.getByText("独自驾车意味着车辆的燃油消耗和排放由一名出行者承担。在相近的行程中，拼车通常能降低人均排放。")).toBeInTheDocument();
  } finally {
    intent.environmentalDescription = original;
  }
});
it("generates fallback cards through normal draws and shows played actions in the discard inspector", () => {
  level01.startingDeck = ["Card_010", "Card_010", "Card_010"];
  level01.enemyActionSequence = [];
  Object.defineProperty(HTMLDialogElement.prototype, "close", { configurable: true, value: function(this: HTMLDialogElement) {
    this.removeAttribute("open"); this.dispatchEvent(new Event("close"));
  } });
  render(<App />);
  startLevel();
  expect(screen.getAllByRole("article")).toHaveLength(3);
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  expect(screen.getAllByRole("heading", { name: "Find Another Way" })).toHaveLength(2);
  fireEvent.click(screen.getAllByRole("button", { name: /^Select card: Find Another Way/ })[0]);
  fireEvent.click(screen.getByRole("button", { name: "Use" }));
  expect(screen.getByText("103")).toBeInTheDocument();
  expect(screen.getAllByRole("heading", { name: "Find Another Way" })).toHaveLength(1);
  fireEvent.click(screen.getAllByRole("button", { name: /^Select card: Walk to Class/ })[0]);
  fireEvent.click(screen.getByRole("button", { name: "Use" }));
  expect(screen.getByText("130")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Discard pile" }));
  const dialog = screen.getByRole("dialog", { name: "Discard pile (1)" });
  expect(within(dialog).getByRole("heading", { name: "Walk to Class" })).toBeInTheDocument();
  expect(within(dialog).queryByRole("heading", { name: "Find Another Way" })).not.toBeInTheDocument();
  fireEvent.click(within(dialog).getByRole("button", { name: "Close" }));
  fireEvent.click(screen.getByRole("button", { name: /End Turn/ }));
  expect(screen.getAllByRole("heading", { name: "Walk to Class" })).toHaveLength(3);
  fireEvent.click(screen.getByRole("button", { name: "Discard pile" }));
  expect(screen.getByRole("dialog", { name: "Discard pile (0)" })).toHaveTextContent("This pile is empty.");
});
