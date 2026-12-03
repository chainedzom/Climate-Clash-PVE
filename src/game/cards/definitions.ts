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
    name: { en: "Find Another Way", "zh-CN": "另辟蹊径" },
    description: { en: "Immediately gain 3 EP.", "zh-CN": "立即增加 3 EP。" },
    environmentalDescription: {
      en: "You have learned so many environmental measures. Now you can find another way.",
      "zh-CN": "你了解了如此多的环境措施，现在你可以另辟蹊径了",
    },
    cost: 0,
    effects: [{ type: "ep", amount: 3 }],
    removeAfterUse: true,
    references: {
      en: ``,
      "zh-CN": ``
    },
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
      en: "Gain 1 additional energy per turn. Discard after use.",
      "zh-CN": "每回合能量补充 +1。使用后弃置。",
    },
    cost: 2,
    effects: [{ type: "modifiers", changes: { energyGainedPerTurn: 1 } }],
    references: {
      en: ``,
      "zh-CN": ``
    },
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
    references: {
      en: ``,
      "zh-CN": ``
    },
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
    references: {
      en: ``,
      "zh-CN": ``
    },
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
    references: {
      en: ``,
      "zh-CN": ``
    },
  },
};
