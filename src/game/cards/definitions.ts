import type { CardDefinition } from "../types";
export const cards: Record<string, CardDefinition> = {
  Card_001: {
    id: "Card_001",
    name: "Card_001",
    description: {
      en: "Immediately gain 12 EP.",
      "zh-CN": "立即增加 12 EP。",
    },
    cost: 1,
    type: "normal",
    effects: [{ type: "ep", amount: 12 }],
    references: [],
  },
  Card_002: {
    id: "Card_002",
    name: "Card_002",
    description: {
      en: "Enter the active effects zone. Gain 1 additional energy per turn.",
      "zh-CN": "进入效果区，每回合能量补充 +1。",
    },
    cost: 2,
    type: "special",
    effects: [{ type: "modifiers", changes: { energyGainedPerTurn: 1 } }],
    references: [],
  },
  Card_003: {
    id: "Card_003",
    name: "Card_003",
    description: {
      en: "Gain 20 EP at the start of the next round.",
      "zh-CN": "下一回合开始时增加 20 EP。",
    },
    cost: 1,
    type: "normal",
    effects: [
      { type: "delayed", rounds: 1, effect: { type: "ep", amount: 20 } },
    ],
    references: [],
  },
  Card_004: {
    id: "Card_004",
    name: "Card_004",
    description: {
      en: "Gain 2 energy and draw 1 card.",
      "zh-CN": "获得 2 能量并抽 1 张牌。",
    },
    cost: 0,
    type: "normal",
    effects: [
      { type: "energy", amount: 2 },
      { type: "draw", amount: 1 },
    ],
    references: [],
  },
  Card_005: {
    id: "Card_005",
    name: "Card_005",
    description: {
      en: "Enter the active effects zone. Draw 1 additional card per turn; ongoing EP change +5.",
      "zh-CN": "进入效果区，每回合抽牌 +1，EP 变化 +5。",
    },
    cost: 3,
    type: "special",
    effects: [
      {
        type: "modifiers",
        changes: { cardsDrawnPerTurn: 1, EPChangePerTurn: 5 },
      },
    ],
    references: [],
  },
};
