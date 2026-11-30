import type { CardDefinition } from "../types";
import { oceanCards } from "./ocean";
import { balanceCards } from "./balance";
export const cards: Record<string, CardDefinition> = {
  ...Object.fromEntries(balanceCards.map((card) => [card.id, card])),
  ...Object.fromEntries(oceanCards.map((card) => [card.id, card])),
  Card_001: {
    id: "Card_001",
    cardType: "event",
    resourceCategory: null,
    name: {
      en: "Awareness campaign for food waste",
      "zh-CN": "进行减少食物浪费的宣传活动",
    },
    description: {
      en: "Enter the active effects zone. Gain 10 EP at the end of each turn.",
      "zh-CN": "进入效果区。每回合结束时 EP +10。",
    },
    cost: 1,
    effects: [{ type: "modifiers", changes: { EPChangePerTurn: 10 } }],
    references: [
      {
        title: "ScienceDirect · S2772912524000538",
        url: "https://www.sciencedirect.com/science/article/pii/S2772912524000538?via%3Dihub",
        sourceName: "ScienceDirect",
      },
    ],
  },
  // Classifications for Card_002–005 are temporary until their themes are defined.
  Card_002: {
    id: "Card_002",
    cardType: "action",
    resourceCategory: "energy",
    name: {
      en: "Card_002", 
      "zh-CN": "Card_002" 
    },
    description: {
      en: "Gain 1 additional energy per turn. Stays in your hand; usable once per round.",
      "zh-CN": "每回合能量补充 +1。使用后留在手牌，每回合可用一次。",
    },
    cost: 2,
    effects: [{ type: "modifiers", changes: { energyGainedPerTurn: 1 } }],
    references: [],
  },
  Card_003: {
    id: "Card_003",
    cardType: "action",
    resourceCategory: "water",
    name: { en: "Card_003", "zh-CN": "Card_003" },
    description: {
      en: "Gain 20 EP at the start of the next round.",
      "zh-CN": "下一回合开始时增加 20 EP。",
    },
    cost: 1,
    effects: [
      { type: "delayed", rounds: 1, effect: { type: "ep", amount: 20 } },
    ],
    references: [],
  },
  Card_004: {
    id: "Card_004",
    cardType: "action",
    resourceCategory: "materials",
    name: { en: "Card_004", "zh-CN": "Card_004" },
    description: {
      en: "Gain 2 energy and draw 1 card.",
      "zh-CN": "获得 2 能量并抽 1 张牌。",
    },
    cost: 0,
    effects: [
      { type: "energy", amount: 2 },
      { type: "draw", amount: 1 },
    ],
    references: [],
  },
  Card_005: {
    id: "Card_005",
    cardType: "event",
    resourceCategory: null,
    name: { en: "Card_005", "zh-CN": "Card_005" },
    description: {
      en: "Enter the active effects zone. Draw 1 additional card per turn; ongoing EP change +5.",
      "zh-CN": "进入效果区，每回合抽牌 +1，EP 变化 +5。",
    },
    cost: 3,
    effects: [
      {
        type: "modifiers",
        changes: { cardsDrawnPerTurn: 1, EPChangePerTurn: 5 },
      },
    ],
    references: [],
  },
};
