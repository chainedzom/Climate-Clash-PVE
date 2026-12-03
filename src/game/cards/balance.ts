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
      "en": "From the next turn until the battle ends, gain 12 EP after the enemy acts.",
      "zh-CN": "从下一回合起至战斗结束，每回合在敌人行动后获得 12 EP。"
    },
    "cost": 3,
    "effects": [
      {
        "type": "ongoing",
        "amount": 12,
        "duration": 4
      }
    ],
    "environmentalDescription": {
      "en": `Residence halls compete to save energy by switching off unused lights and appliances and conserving hot water. Small actions add up when everyone participates.`,
      "zh-CN": `各宿舍楼通过关闭闲置的灯具和电器、节约热水等方式开展节能竞赛。人人参与，点滴行动也能积少成多。`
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
      "en": "From the next turn until the battle ends, gain 4 EP after the enemy acts.",
      "zh-CN": "从下一回合起至战斗结束，每回合在敌人行动后获得 4 EP。"
    },
    "cost": 1,
    "effects": [
      {
        "type": "ongoing",
        "amount": 4,
        "duration": 4
      }
    ],
    "environmentalDescription": {
      "en": `Clear labels and pictures help people sort waste correctly. Following campus sorting guidelines reduces contamination and supports effective recycling and food-scrap processing.`,
      "zh-CN": `清晰的标签和图片有助于人们正确分类垃圾。遵循校园垃圾分类指南，可以减少混杂污染，帮助有效回收和处理厨余垃圾。`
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
      "en": "Immediately gain 18 EP.",
      "zh-CN": "立即获得 18 EP。"
    },
    "cost": 2,
    "effects": [
      {
        "type": "ep",
        "amount": 18
      }
    ],
    "environmentalDescription": {
      "en": `Take portions that match your appetite and get more if needed. Preventing leftovers also saves the water and energy used to grow, process, and transport food.`,
      "zh-CN": `按自己的食量取餐，需要时再添。减少剩餐也能节约种植、加工和运输食物所需的水和能源。`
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
      "en": "Immediately gain 20 EP.",
      "zh-CN": "立即获得 20 EP。"
    },
    "cost": 2,
    "effects": [
      {
        "type": "ep",
        "amount": 20
      }
    ],
    "environmentalDescription": {
      "en": `Water-saving showerheads reduce water flow during use. Using less hot water conserves both water and the energy needed to heat it.`,
      "zh-CN": `节水型淋浴喷头可减少使用时的水流量。减少热水用量既能节约用水，也能节省加热热水所需的能源。`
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
      "en": "Immediately gain 27 EP.",
      "zh-CN": "立即获得 27 EP。"
    },
    "cost": 3,
    "effects": [
      {
        "type": "ep",
        "amount": 27
      }
    ],
    "environmentalDescription": {
      "en": `Walking to nearby classes avoids unnecessary car trips. It produces no vehicle exhaust and helps ease campus traffic and parking demand.`,
      "zh-CN": `步行前往附近的课堂可以避免不必要的驾车出行。步行不产生汽车尾气，还有助于缓解校园交通和停车需求。`
    }
  },
  {
    "id": "Card_011",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Green Infrastructure",
      "zh-CN": "绿色基础设施"
    },
    "description": {
      "en": "Immediately gain 30 EP.",
      "zh-CN": "立即获得 30 EP。"
    },
    "cost": 3,
    "effects": [
      {
        "type": "ep",
        "amount": 30
      }
    ],
    "environmentalDescription": {
      "en": `Build sustainability into campus: solar panels generate renewable electricity, while rain gardens capture and filter runoff. These installations provide lasting environmental benefits.`,
      "zh-CN": `将可持续发展融入校园建设：太阳能电池板产生可再生电力，雨水花园收集并过滤径流。这些设施能带来持久的环境效益。`
    }
  },
  {
    "id": "Card_012",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Electrify Buses",
      "zh-CN": "公交电动化"
    },
    "description": {
      "en": "Immediately gain 10 EP. From the next turn until the battle ends, gain 3 EP after the enemy acts.",
      "zh-CN": "立即获得 10 EP。从下一回合起至战斗结束，每回合在敌人行动后获得 3 EP。"
    },
    "cost": 2,
    "effects": [
      {
        "type": "ep",
        "amount": 10
      },
      {
        "type": "ongoing",
        "amount": 3,
        "duration": 4
      }
    ],
    "environmentalDescription": {
      "en": `Electric buses produce no tailpipe emissions, helping improve air quality along campus roads. Shared public transport also reduces the number of vehicles needed for travel.`,
      "zh-CN": `电动公交车不产生尾气排放，有助于改善校园道路沿线的空气质量。共享公共交通还能减少出行所需的车辆数量。`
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
    "environmentalDescription": {
      "en": `Share a trip instead of taking separate cars. Carrying more people in one vehicle can reduce fuel use and emissions per person.`,
      "zh-CN": `共同乘车出行，减少各自开车。同一辆车搭载更多乘客，可以降低人均燃油消耗和排放。`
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
    "environmentalDescription": {
      "en": `Share safe, edible surplus food with people who need it. Preventing food waste also saves the water and energy used to produce it.`,
      "zh-CN": `将安全、可食用的剩余食物分享给有需要的人。减少食物浪费，也能节约生产食物所消耗的水和能源。`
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
    "environmentalDescription": {
      "en": `Repair leaks and aim sprinklers at plants instead of pavement. Watering only when needed conserves freshwater and reduces unnecessary runoff.`,
      "zh-CN": `修复漏水，将喷头对准植物而非路面。仅在需要时浇水，可以节约淡水并减少不必要的径流。`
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
    "environmentalDescription": {
      "en": `Keep reusing bags, cups, and containers instead of choosing disposable products. Longer use reduces waste and the resources needed to make replacements.`,
      "zh-CN": `持续重复使用袋子、杯子和容器，减少选择一次性用品。延长使用时间可以减少垃圾，以及制造替代用品所需的资源。`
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
    "environmentalDescription": {
      "en": `Turn off unnecessary lights and appliances and adjust the thermostat before leaving. Small daily habits reduce wasted electricity and its environmental impact.`,
      "zh-CN": `离家前关闭不需要的灯具和电器，并调整恒温器设置。日常小习惯可以减少电力浪费及其对环境的影响。`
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
    "environmentalDescription": {
      "en": `Frequent buses and convenient transfers make public transport easier to use. Better connections help residents drive less, reducing traffic and transport emissions.`,
      "zh-CN": `班次频繁的公交和便捷的换乘让公共交通更方便。更好的交通衔接有助于居民减少驾车，缓解交通拥堵并降低交通排放。`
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
    "environmentalDescription": {
      "en": `Rain gardens and permeable surfaces help rain soak into the ground, reducing runoff that carries oil, litter, and other pollutants into waterways.`,
      "zh-CN": `雨水花园和透水地面有助于雨水渗入土壤，减少将油污、垃圾和其他污染物带入水道的径流。`
    }
  },
  {
    "id": "Card_027",
    "cardType": "action",
    "resourceCategory": "energy",
    "name": {
      "en": "Print Cookbooks",
      "zh-CN": "印制食谱"
    },
    "description": {
      "en": "Immediately draw 2 cards.",
      "zh-CN": "立即抽 2 张牌。"
    },
    "cost": 1,
    "effects": [
      {
        "type": "draw",
        "amount": 2
      }
    ],
    "environmentalDescription": {
      "en": `Share practical recipes that help students prepare meals and use ingredients they already have. Planning portions and cooking at home when possible can reduce food waste and reliance on individually delivered meals.`,
      "zh-CN": `分享实用食谱，帮助学生自己做饭并利用已有食材。合理规划份量，并在条件允许时在家烹饪，可以减少食物浪费和对单独配送餐食的依赖。`
    }
  }
];

export const campusCardIds = [...balanceCards.slice(0, 7), balanceCards[14]].map((card) => card.id);
export const cityCardIds = balanceCards.slice(7, 14).map((card) => card.id);
