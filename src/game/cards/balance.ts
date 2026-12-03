import type { CardDefinition } from "../types";

export const balanceCards: CardDefinition[] = [
  {
    "id": "Card_006",
    "cardType": "event",
    "resourceCategory": null,
    "name": {
      "en": "Resident Hall Competition",
      "zh-CN": "宿舍竞赛"
    },
    "description": {
      "en": "Gain 5 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "从下一回合起，连续 3 回合在敌人行动后获得 5 EP。"
    },
    "cost": 2,
    "effects": [
      {
        "type": "ongoing",
        "amount": 5,
        "duration": 3
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  },
  {
    "id": "Card_007",
    "cardType": "event",
    "resourceCategory": null,
    "name": {
      "en": "Label Trash",
      "zh-CN": "标注垃圾分类"
    },
    "description": {
      "en": "Gain 3 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "从下一回合起，连续 3 回合在敌人行动后获得 3 EP。"
    },
    "cost": 1,
    "effects": [
      {
        "type": "ongoing",
        "amount": 3,
        "duration": 3
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  },
  {
    "id": "Card_008",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Reduce Plate Waste",
      "zh-CN": "减少餐盘浪费"
    },
    "description": {
      "en": "Immediately gain 12 EP.",
      "zh-CN": "立即获得 12 EP。"
    },
    "cost": 2,
    "effects": [
      {
        "type": "ep",
        "amount": 12
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  },
  {
    "id": "Card_009",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Trade Showerheads",
      "zh-CN": "更换淋浴喷头"
    },
    "description": {
      "en": "Immediately gain 13 EP.",
      "zh-CN": "立即获得 13 EP。"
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
    "id": "Card_010",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Walk to Class",
      "zh-CN": "步行上课"
    },
    "description": {
      "en": "Immediately gain 4 EP.",
      "zh-CN": "立即获得 4 EP。"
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
    "id": "Card_011",
    "cardType": "event",
    "resourceCategory": null,
    "name": {
      "en": "Green Infrastructure",
      "zh-CN": "绿色基础设施"
    },
    "description": {
      "en": "Gain 7 EP after the enemy acts on each of the next 4 turns.",
      "zh-CN": "从下一回合起，连续 4 回合在敌人行动后获得 7 EP。"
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
    "id": "Card_012",
    "cardType": "event",
    "resourceCategory": null,
    "name": {
      "en": "Electrify Buses",
      "zh-CN": "公交电动化"
    },
    "description": {
      "en": "Gain 8 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "从下一回合起，连续 3 回合在敌人行动后获得 8 EP。"
    },
    "cost": 3,
    "effects": [
      {
        "type": "ongoing",
        "amount": 8,
        "duration": 3
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  },
  {
    "id": "Card_013",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Share the Ride",
      "zh-CN": "拼车出行"
    },
    "description": {
      "en": "Immediately gain 7 EP.",
      "zh-CN": "立即获得 7 EP。"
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
    "id": "Card_014",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Rescue Surplus Food",
      "zh-CN": "救助剩余食物"
    },
    "description": {
      "en": "Immediately gain 12 EP.",
      "zh-CN": "立即获得 12 EP。"
    },
    "cost": 2,
    "effects": [
      {
        "type": "ep",
        "amount": 12
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  },
  {
    "id": "Card_015",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Water Wisely",
      "zh-CN": "合理用水"
    },
    "description": {
      "en": "Immediately gain 8 EP.",
      "zh-CN": "立即获得 8 EP。"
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
    "id": "Card_016",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Choose Reusables",
      "zh-CN": "选择可重复使用物品"
    },
    "description": {
      "en": "Immediately gain 4 EP.",
      "zh-CN": "立即获得 4 EP。"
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
    "id": "Card_017",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Save Energy Before the City",
      "zh-CN": "从家庭开始节能"
    },
    "description": {
      "en": "Immediately gain 8 EP.",
      "zh-CN": "立即获得 8 EP。"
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
    "id": "Card_018",
    "cardType": "event",
    "resourceCategory": null,
    "name": {
      "en": "Connect the City",
      "zh-CN": "连接城市"
    },
    "description": {
      "en": "Gain 7 EP after the enemy acts on each of the next 4 turns.",
      "zh-CN": "从下一回合起，连续 4 回合在敌人行动后获得 7 EP。"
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
    "id": "Card_019",
    "cardType": "event",
    "resourceCategory": null,
    "name": {
      "en": "Streets Soak Up Rain",
      "zh-CN": "让街道吸收雨水"
    },
    "description": {
      "en": "Gain 8 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "从下一回合起，连续 3 回合在敌人行动后获得 8 EP。"
    },
    "cost": 3,
    "effects": [
      {
        "type": "ongoing",
        "amount": 8,
        "duration": 3
      }
    ],
    "references": {
      "en": ``,
      "zh-CN": ``
    }
  }
];

export const campusCardIds = balanceCards.slice(0, 7).map((card) => card.id);
export const cityCardIds = balanceCards.slice(7).map((card) => card.id);
