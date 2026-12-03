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
    "cost": 2,
    "effects": [
      {
        "type": "ep",
        "amount": 13
      }
    ],
    "environmentalDescription": {
      "en": `Pick up litter around streets and storm-drain entrances before rainfall. Removing waste on land helps prevent rain from carrying it into rivers, beaches, and the ocean.`,
      "zh-CN": `在降雨前清理街道和雨水排水口附近的垃圾。在陆地上清除垃圾，有助于防止雨水将其带入河流、海滩和海洋。`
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
    "cost": 1,
    "effects": [
      {
        "type": "ep",
        "amount": 8
      }
    ],
    "environmentalDescription": {
      "en": `Keep using reusable bags, bottles, and containers instead of disposable alternatives. Preventing plastic waste at its source helps keep it out of coastal habitats.`,
      "zh-CN": `持续使用可重复使用的袋子、水瓶和容器，替代一次性用品。从源头减少塑料垃圾，有助于防止它们进入沿海栖息地。`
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
    "cost": 0,
    "effects": [
      {
        "type": "ep",
        "amount": 4
      }
    ],
    "environmentalDescription": {
      "en": `Small animals and algae can be difficult to spot on coastal rocks. Step carefully on bare rock or sandy areas to avoid crushing marine life.`,
      "zh-CN": `海岸岩石上的小动物和藻类可能不易察觉。请小心踩在裸露岩石或沙地上，避免踩伤海洋生物。`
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
    "cost": 1,
    "effects": [
      {
        "type": "ep",
        "amount": 7
      }
    ],
    "environmentalDescription": {
      "en": `Observe tide-pool animals without removing them from their habitat. Leaving animals, shells, and rocks in place helps preserve the homes and relationships that support this ecosystem.`,
      "zh-CN": `观察潮池动物，不将它们带离栖息地。让动物、贝壳和岩石留在原处，有助于保护维系这一生态系统的栖息环境和相互关系。`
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
    "cost": 1,
    "effects": [
      {
        "type": "ep",
        "amount": 7
      }
    ],
    "environmentalDescription": {
      "en": `Sun-protective clothing helps protect your skin while reducing the area that needs sunscreen. This can help limit sunscreen ingredients washing into the ocean while maintaining sun protection.`,
      "zh-CN": `防晒衣物有助于保护皮肤，并减少需要涂抹防晒产品的面积。这能在保持防晒效果的同时，帮助减少被冲入海洋的防晒成分。`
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
    "cost": 3,
    "effects": [
      {
        "type": "ongoing",
        "amount": 7,
        "duration": 4
      }
    ],
    "environmentalDescription": {
      "en": `Capture and filter polluted runoff before it reaches the coast. At La Jolla Shores, San Diego’s Kellogg Park Green Lot project was designed to collect, filter, and infiltrate runoff from parking areas and nearby streets, helping protect coastal waters.`,
      "zh-CN": `在受污染的径流到达海岸前将其收集并过滤。在拉霍亚海滩，圣迭戈的凯洛格公园绿色停车场项目旨在收集、过滤停车区域及附近街道的径流，并让其下渗，以帮助保护沿海水域。`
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
    "environmentalDescription": {
      "en": `Visitor education and careful management help protect fragile tide-pool habitats. In San Diego, Cabrillo National Monument launched its Tidepool Protection, Education, and Restoration Program in 1996 after research identified damage from trampling, collecting, and disturbing marine life.`,
      "zh-CN": `游客教育和细致管理有助于保护脆弱的潮池栖息地。在圣迭戈，研究发现踩踏、采集和干扰海洋生物造成了损害后，卡布里约国家纪念地于1996年启动了潮池保护、教育与恢复计划。`
    }
  }
];

export const oceanCardIds = oceanCards.map((card) => card.id);
