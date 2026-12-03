import type { CardDefinition } from "../types";

export const level2Cards: CardDefinition[] = [
  {
    id: "Card_013",
    name: {
      en: `Share the Ride`,
      "zh-CN": `拼车出行`
    },
    description: {
      en: `Gain 10 EP after the enemy acts on each remaining turn, including this turn.`,
      "zh-CN": `从本回合起至战斗结束，每回合在敌人行动后获得 10 EP。`
    },
    environmentalDescription: {
      en: `Share a trip instead of taking separate cars. Carrying more people in one vehicle can reduce fuel use and emissions per person.`,
      "zh-CN": `共同乘车出行，减少各自开车。同一辆车搭载更多乘客，可以降低人均燃油消耗和排放。`
    },
    cardType: "event",
    resourceCategory: null,
    cost: 3,
    effects: [
      {
        type: "ongoing",
        amount: 10,
        duration: 5
      }
    ]
  },
  {
    id: "Card_014",
    name: {
      en: `Rescue Surplus Food`,
      "zh-CN": `分享富余食物`
    },
    description: {
      en: `Gain 3 EP after the enemy acts on each remaining turn, including this turn.`,
      "zh-CN": `从本回合起至战斗结束，每回合在敌人行动后获得 3 EP。`
    },
    environmentalDescription: {
      en: `Share safe, edible surplus food with people who need it. Preventing food waste also saves the water and energy used to produce it.`,
      "zh-CN": `将安全、可食用的剩余食物分享给有需要的人。减少食物浪费，也能节约生产食物所消耗的水和能源。`
    },
    cardType: "event",
    resourceCategory: null,
    cost: 1,
    effects: [
      {
        type: "ongoing",
        amount: 3,
        duration: 5
      }
    ]
  },
  {
    id: "Card_015",
    name: {
      en: `Water Wisely`,
      "zh-CN": `合理用水`
    },
    description: {
      en: `Immediately gain 30 EP.`,
      "zh-CN": `立即获得 30 EP。`
    },
    environmentalDescription: {
      en: `Repair leaks and aim sprinklers at plants instead of pavement. Watering only when needed conserves freshwater and reduces unnecessary runoff.`,
      "zh-CN": `修复漏水，将喷头对准植物而非路面。仅在需要时浇水，可以节约淡水并减少不必要的径流。`
    },
    cardType: "action",
    resourceCategory: "water",
    cost: 3,
    effects: [
      {
        type: "ep",
        amount: 30
      }
    ]
  },
  {
    id: "Card_016",
    name: {
      en: `Choose Reusables`,
      "zh-CN": `选择可重复使用物品`
    },
    description: {
      en: `Immediately gain 32 EP.`,
      "zh-CN": `立即获得 32 EP。`
    },
    environmentalDescription: {
      en: `Keep reusing bags, cups, and containers instead of choosing disposable products. Longer use reduces waste and the resources needed to make replacements.`,
      "zh-CN": `持续重复使用袋子、杯子和容器，减少选择一次性用品。延长使用时间可以减少垃圾，以及制造替代用品所需的资源。`
    },
    cardType: "action",
    resourceCategory: "materials",
    cost: 3,
    effects: [
      {
        type: "ep",
        amount: 32
      }
    ]
  },
  {
    id: "Card_017",
    name: {
      en: `Save Energy Before the City`,
      "zh-CN": `从家庭开始节能`
    },
    description: {
      en: `Immediately gain 18 EP. Gain 4 EP after the enemy acts on each remaining turn, including this turn.`,
      "zh-CN": `立即获得 18 EP。从本回合起至战斗结束，每回合在敌人行动后获得 4 EP。`
    },
    environmentalDescription: {
      en: `Turn off unnecessary lights and appliances and adjust the thermostat before leaving. Small daily habits reduce wasted electricity and its environmental impact.`,
      "zh-CN": `离家前关闭不需要的灯具和电器，并调整恒温器设置。日常小习惯可以减少电力浪费及其对环境的影响。`
    },
    cardType: "action",
    resourceCategory: "energy",
    cost: 3,
    effects: [
      {
        type: "ep",
        amount: 18
      },
      {
        type: "ongoing",
        amount: 4,
        duration: 5
      }
    ]
  },
  {
    id: "Card_018",
    name: {
      en: `Connect the City`,
      "zh-CN": `完善公交衔接`
    },
    description: {
      en: `Immediately gain 20 EP. Gain 3 EP after the enemy acts on each remaining turn, including this turn.`,
      "zh-CN": `立即获得 20 EP。从本回合起至战斗结束，每回合在敌人行动后获得 3 EP。`
    },
    environmentalDescription: {
      en: `Frequent buses and convenient transfers make public transport easier to use. Better connections help residents drive less, reducing traffic and transport emissions.`,
      "zh-CN": `班次频繁的公交和便捷的换乘让公共交通更方便。更好的交通衔接有助于居民减少驾车，缓解交通拥堵并降低交通排放。`
    },
    cardType: "action",
    resourceCategory: "energy",
    cost: 3,
    effects: [
      {
        type: "ep",
        amount: 20
      },
      {
        type: "ongoing",
        amount: 3,
        duration: 5
      }
    ]
  },
  {
    id: "Card_019",
    name: {
      en: `Streets Soak Up Rain`,
      "zh-CN": `建设透水街道`
    },
    description: {
      en: `Immediately gain 7 EP. Draw 1 card.`,
      "zh-CN": `立即获得 7 EP。抽 1 张牌。`
    },
    environmentalDescription: {
      en: `Rain gardens and permeable surfaces help rain soak into the ground, reducing runoff that carries oil, litter, and other pollutants into waterways.`,
      "zh-CN": `雨水花园和透水地面有助于雨水渗入土壤，减少将油污、垃圾和其他污染物带入水道的径流。`
    },
    cardType: "action",
    resourceCategory: "water",
    cost: 1,
    effects: [
      {
        type: "ep",
        amount: 7
      },
      {
        type: "draw",
        amount: 1
      }
    ]
  }
];

export const level2CardIds = level2Cards.map((entry) => entry.id);
