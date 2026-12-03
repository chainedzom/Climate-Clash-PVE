import type { CardDefinition } from "../types";

export const placeholderCards: CardDefinition[] = [
  {
    id: "Card_001",
    name: {
      en: `Find Another Way`,
      "zh-CN": `另辟蹊径`,
    },
    description: {
      en: `Immediately gain 5 EP.`,
      "zh-CN": `立即增加 5 EP。`,
    },
    environmentalDescription: {
      en: `You've learned enough about environmental strategies—now it's time to FIND ANOTHER WAY! (Appears only when the deck is empty.)`,
      "zh-CN": `你已经了解了足够多的环境措施，你现在可以另辟蹊径了！（仅在牌堆空时出现）`,
    },
    cardType: "event",
    resourceCategory: null,
    cost: 0,
    effects: [
      {
        type: "ep",
        amount: 5,
      },
    ],
    removeAfterUse: true,
  },
  {
    id: "Card_002",
    name: {
      en: `Card_002`,
      "zh-CN": `Card_002`,
    },
    description: {
      en: `Gain 1 additional energy per turn. Discard after use.`,
      "zh-CN": `每回合能量补充 +1。使用后弃置。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    cardType: "action",
    resourceCategory: "energy",
    cost: 2,
    effects: [
      {
        type: "modifiers",
        changes: {
          energyGainedPerTurn: 1,
        },
      },
    ],
  },
  {
    id: "Card_003",
    name: {
      en: `Card_003`,
      "zh-CN": `Card_003`,
    },
    description: {
      en: `Gain 20 EP at the start of the next round.`,
      "zh-CN": `下一回合开始时增加 20 EP。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    cardType: "action",
    resourceCategory: "water",
    cost: 1,
    effects: [
      {
        type: "delayed",
        rounds: 1,
        effect: {
          type: "ep",
          amount: 20,
        },
      },
    ],
  },
  {
    id: "Card_004",
    name: {
      en: `Card_004`,
      "zh-CN": `Card_004`,
    },
    description: {
      en: `Gain 2 energy and draw 1 card.`,
      "zh-CN": `获得 2 能量并抽 1 张牌。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    cardType: "action",
    resourceCategory: "materials",
    cost: 0,
    effects: [
      {
        type: "energy",
        amount: 2,
      },
      {
        type: "draw",
        amount: 1,
      },
    ],
  },
  {
    id: "Card_005",
    name: {
      en: `Card_005`,
      "zh-CN": `Card_005`,
    },
    description: {
      en: `Enter the active effects zone. Draw 1 additional card per turn; ongoing EP change +5.`,
      "zh-CN": `进入效果区，每回合抽牌 +1，EP 变化 +5。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    cardType: "event",
    resourceCategory: null,
    cost: 3,
    effects: [
      {
        type: "modifiers",
        changes: {
          cardsDrawnPerTurn: 1,
          EPChangePerTurn: 5,
        },
      },
    ],
  },
];
