import type { CardDefinition } from "../types";

// Action resource categories remain temporary energy placeholders.
export const oceanCards: CardDefinition[] = [
  {
    "id": "Card_020",
    "cardType": "event",
    "resourceCategory": null,
    "name": {
      "en": "Before the Rain",
      "zh-CN": "雨前清理"
    },
    "description": {
      "en": "Gain 10 EP after the enemy acts on each remaining turn, starting next turn.",
      "zh-CN": "从下一回合起至战斗结束，每回合在敌人行动后获得 10 EP。"
    },
    "cost": 3,
    "effects": [
      {
        "type": "ongoing",
        "amount": 10,
        "duration": 6
      }
    ],
    "environmentalDescription": {
      "en": `Pick up litter around streets and storm-drain entrances before rainfall. Removing waste on land helps prevent rain from carrying it into rivers, beaches, and the ocean.`,
      "zh-CN": `在降雨前清理街道和雨水排水口附近的垃圾。在陆地上清除垃圾，有助于防止雨水将其带入河流、海滩和海洋。`
    }
  },
  {
    "id": "Card_021",
    "cardType": "event",
    "resourceCategory": null,
    "name": {
      "en": "Ditch Disposables",
      "zh-CN": "告别一次性用品"
    },
    "description": {
      "en": "Gain 3 EP after the enemy acts on each remaining turn, starting next turn.",
      "zh-CN": "从下一回合起至战斗结束，每回合在敌人行动后获得 3 EP。"
    },
    "cost": 1,
    "effects": [
      {
        "type": "ongoing",
        "amount": 3,
        "duration": 6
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
      "en": "Immediately gain 22 EP.",
      "zh-CN": "立即获得 22 EP。"
    },
    "cost": 2,
    "effects": [
      {
        "type": "ep",
        "amount": 22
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
      "en": "Immediately gain 9 EP.",
      "zh-CN": "立即获得 9 EP。"
    },
    "cost": 1,
    "effects": [
      {
        "type": "ep",
        "amount": 9
      }
    ],
    "environmentalDescription": {
      "en": `Observe tide-pool animals without removing them from their habitat. Leaving animals, shells, and rocks in place helps preserve the homes and relationships that support this ecosystem.`,
      "zh-CN": `观察潮池动物，不将它们带离栖息地。让动物、贝壳和岩石留在原处，有助于保护维系这一生态系统的栖息环境和相互关系。`
    }
  },
  {
    "id": "Card_024",
    "cardType": "event",
    "resourceCategory": null,
    "name": {
      "en": "Sun Short",
      "zh-CN": "穿衣防晒"
    },
    "description": {
      "en": "Immediately gain 8 EP.",
      "zh-CN": "从下一回合起至战斗结束，每回合在敌人行动后获得 8 EP。"
    },
    "cost": 2,
    "effects": [
      {
        "type": "ongoing",
        "amount": 8,
        "duration": 6
      }
    ],
    "environmentalDescription": {
      "en": `Sun-protective clothing helps protect your skin while reducing the area that needs sunscreen. This can help limit sunscreen ingredients washing into the ocean while maintaining sun protection.`,
      "zh-CN": `防晒衣物有助于保护皮肤，并减少需要涂抹防晒产品的面积。这能在保持防晒效果的同时，帮助减少被冲入海洋的防晒成分。`
    }
  },
  {
    "id": "Card_025",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Stormwater Treatment Network",
      "zh-CN": "雨水处理网络"
    },
    "description": {
      "en": "Immediately gain 33 EP.",
      "zh-CN": "立即获得 33 EP。"
    },
    "cost": 3,
    "effects": [
      {
        "type": "ep",
        "amount": 33
      }
    ],
    "environmentalDescription": {
      "en": `Capture and filter polluted runoff before it reaches the coast. At La Jolla Shores, San Diego’s Kellogg Park Green Lot project was designed to collect, filter, and infiltrate runoff from parking areas and nearby streets, helping protect coastal waters.`,
      "zh-CN": `在受污染的径流到达海岸前将其收集并过滤。在拉霍亚海滩，圣迭戈的凯洛格公园绿色停车场项目旨在收集、过滤停车区域及附近街道的径流，并让其下渗，以帮助保护沿海水域。`
    }
  },
  {
    "id": "Card_026",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Tide-Pool Protection",
      "zh-CN": "潮池保护"
    },
    "description": {
      "en": "Immediately gain 34 EP.",
      "zh-CN": "立即获得 34 EP。"
    },
    "cost": 3,
    "effects": [
      {
        "type": "ep",
        "amount": 34
      }
    ],
    "environmentalDescription": {
      "en": `Visitor education and careful management help protect fragile tide-pool habitats. In San Diego, Cabrillo National Monument launched its Tidepool Protection, Education, and Restoration Program in 1996 after research identified damage from trampling, collecting, and disturbing marine life.`,
      "zh-CN": `游客教育和细致管理有助于保护脆弱的潮池栖息地。在圣迭戈，研究发现踩踏、采集和干扰海洋生物造成了损害后，卡布里约国家纪念地于1996年启动了潮池保护、教育与恢复计划。`
    }
  },
  {
    "id": "Card_028",
    "name": {
      "en": "Choose Mineral Sunscreen",
      "zh-CN": "选择矿物防晒霜"
    },
    "environmentalDescription": {
      "en": `Choose mineral sunscreen instead of sunscreen containing potentially harmful chemical UV filters to reduce the impact of sunscreen wash-off on marine life.`,
      "zh-CN": `选择矿物防晒霜，替代含有潜在有害化学紫外线过滤成分的防晒霜，以减少防晒产品被冲入海水后对海洋生物的影响。`
    },
    "cardType": "action",
    "resourceCategory": "energy",
    "cost": 3,
    "effects": [
      {
        "type": "ep",
        "amount": 17
      },
      {
        "type": "ongoing",
        "amount": 3,
        "duration": 6
      }
    ],
    "description": {
      "en": "Immediately gain 17 EP. Gain 3 EP after the enemy acts on each remaining turn, starting next turn.",
      "zh-CN": "立即获得 17 EP。从下一回合起至战斗结束，每回合在敌人行动后获得 3 EP。"
    }
  },
  {
    "id": "Card_029",
    "name": {
      "en": "Beach Cleanup",
      "zh-CN": "海滩清理"
    },
    "environmentalDescription": {
      "en": `Organize a community beach cleanup to remove litter from the coastline before it enters the ocean and harms marine wildlife.`,
      "zh-CN": `组织社区海滩清理活动，在垃圾进入海洋并危害海洋野生动物之前，将其从海岸线上清除。`
    },
    "cardType": "action",
    "resourceCategory": "energy",
    "cost": 1,
    "effects": [
      {
        "type": "ep",
        "amount": 10
      },
      {
        "type": "draw",
        "amount": 1
      }
    ],
    "description": {
      "en": "Immediately gain 10 EP and draw 1 card.",
      "zh-CN": "立即获得 10 EP，并抽 1 张牌。"
    }
  },
  {
    "id": "Card_030",
    "name": {
      "en": "Wash Cars Responsibly",
      "zh-CN": "负责任地洗车"
    },
    "environmentalDescription": {
      "en": `Wash cars at facilities that collect and manage wastewater instead of letting dirty wash water flow into storm drains and reach the ocean.`,
      "zh-CN": `在能够收集和管理废水的设施洗车，避免污浊的洗车水流入雨水排水口并最终进入海洋。`
    },
    "cardType": "action",
    "resourceCategory": "energy",
    "cost": 1,
    "effects": [
      {
        "type": "draw",
        "amount": 2
      }
    ],
    "description": {
      "en": "Immediately draw 2 cards.",
      "zh-CN": "立即抽 2 张牌。"
    }
  }
];

export const oceanCardIds = oceanCards.map((card) => card.id);
