import type { CardDefinition } from "../types";

// New Action categories are temporary energy placeholders pending user review.
export const oceanCards: CardDefinition[] = [
  {
    "id": "Card_020",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Before the Rain",
      "zh-CN": "雨前清理"
    },
    "description": {
      "en": "Immediately gain 13 EP.",
      "zh-CN": "立即获得 13 EP。"
    },
    "environmentalDescription": {
      "en": "Remove street litter before rainfall washes it into the ocean.",
      "zh-CN": "在降雨将街道垃圾冲入海洋前将其清理。"
    },
    "cost": 2,
    "effects": [
      {
        "type": "ep",
        "amount": 13
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  },
  {
    "id": "Card_021",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Ditch Disposables",
      "zh-CN": "告别一次性用品"
    },
    "description": {
      "en": "Immediately gain 8 EP.",
      "zh-CN": "立即获得 8 EP。"
    },
    "environmentalDescription": {
      "en": "Choose reusable items to reduce disposable plastic waste along the coast.",
      "zh-CN": "选择可重复使用物品，减少沿岸一次性塑料垃圾。"
    },
    "cost": 1,
    "effects": [
      {
        "type": "ep",
        "amount": 8
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  },
  {
    "id": "Card_022",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Watch Your Step",
      "zh-CN": "留意脚下"
    },
    "description": {
      "en": "Immediately gain 4 EP.",
      "zh-CN": "立即获得 4 EP。"
    },
    "environmentalDescription": {
      "en": "Avoid stepping on tide-pool animals and damaging their habitats.",
      "zh-CN": "避免踩踏潮池动物及破坏其栖息地。"
    },
    "cost": 0,
    "effects": [
      {
        "type": "ep",
        "amount": 4
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  },
  {
    "id": "Card_023",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Look, Don't Collect",
      "zh-CN": "观察而不采集"
    },
    "description": {
      "en": "Immediately gain 7 EP.",
      "zh-CN": "立即获得 7 EP。"
    },
    "environmentalDescription": {
      "en": "Observe marine animals without removing them from their natural habitats.",
      "zh-CN": "观察海洋动物，不将其带离自然栖息地。"
    },
    "cost": 1,
    "effects": [
      {
        "type": "ep",
        "amount": 7
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  },
  {
    "id": "Card_024",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Sun Short",
      "zh-CN": "穿衣防晒"
    },
    "description": {
      "en": "Immediately gain 7 EP.",
      "zh-CN": "立即获得 7 EP。"
    },
    "environmentalDescription": {
      "en": "Wear sun-protection clothing to help reduce sunscreen wash-off into coastal waters while maintaining appropriate sun protection.",
      "zh-CN": "穿着防晒衣物，在保持适当防晒的同时减少防晒产品冲入近岸水域。"
    },
    "cost": 1,
    "effects": [
      {
        "type": "ep",
        "amount": 7
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  },
  {
    "id": "Card_025",
    "cardType": "event",
    "resourceCategory": null,
    "name": {
      "en": "Stormwater Treatment Network",
      "zh-CN": "雨水处理网络"
    },
    "description": {
      "en": "Gain 7 EP after the enemy acts on each of the next 4 turns.",
      "zh-CN": "从下一回合起，连续 4 回合在敌人行动后获得 7 EP。"
    },
    "environmentalDescription": {
      "en": "Collect and treat polluted stormwater runoff before it reaches the ocean.",
      "zh-CN": "在受污染的雨水径流进入海洋前进行收集和处理。"
    },
    "cost": 3,
    "effects": [
      {
        "type": "ongoing",
        "amount": 7,
        "duration": 4
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  },
  {
    "id": "Card_026",
    "cardType": "event",
    "resourceCategory": null,
    "name": {
      "en": "Tide-Pool Protection",
      "zh-CN": "潮池保护"
    },
    "description": {
      "en": "Draw 1 additional card at the start and gain 7 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "从下一回合起，连续 3 回合在回合开始时额外抽 1 张牌，在敌人行动后获得 7 EP。"
    },
    "environmentalDescription": {
      "en": "Install educational signs and organize patrols to discourage tide-pool trampling and wildlife collection.",
      "zh-CN": "设置教育标牌并组织巡护，劝阻潮池踩踏和野生动物采集。"
    },
    "cost": 3,
    "effects": [
      {
        "type": "ongoing",
        "resource": "draw",
        "amount": 1,
        "duration": 3
      },
      {
        "type": "ongoing",
        "amount": 7,
        "duration": 3
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  }
];

export const oceanCardIds = oceanCards.map((card) => card.id);
