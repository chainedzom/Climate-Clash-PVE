import type { CardDefinition } from "../types";

export const level1Cards: CardDefinition[] = [
  {
    id: "Card_006",
    name: {
      en: `Resident Hall Competition`,
      "zh-CN": `宿舍节能竞赛`,
    },
    description: {
      en: `Immediately gain 8 EP. Gain 9 EP after the enemy acts each turn, starting this turn, for up to 4 triggers or until battle ends.`,
      "zh-CN": `立即获得 8 EP。从本回合起，每回合在敌人行动后获得 9 EP，最多触发 4 次，战斗结束时停止。`,
    },
    environmentalDescription: {
      en: `Residence halls compete to save energy by switching off unused lights and appliances and conserving hot water. Small actions add up when everyone participates.`,
      "zh-CN": `各宿舍楼通过关闭闲置的灯具和电器、节约热水等方式开展节能竞赛。人人参与，点滴行动也能积少成多。`,
    },
    cardType: "event",
    resourceCategory: null,
    cost: 3,
    effects: [
      {
        type: "ep",
        amount: 8,
      },
      {
        type: "ongoing",
        amount: 9,
        duration: 4,
      },
    ],
  },
  {
    id: "Card_007",
    name: {
      en: `Label Trash`,
      "zh-CN": `设置垃圾分类标识`,
    },
    description: {
      en: `Gain 4 EP after the enemy acts each turn, starting this turn, for up to 4 triggers or until battle ends.`,
      "zh-CN": `从本回合起，每回合在敌人行动后获得 4 EP，最多触发 4 次，战斗结束时停止。`,
    },
    environmentalDescription: {
      en: `Clear labels and pictures help people sort waste correctly. Following campus sorting guidelines reduces contamination and supports effective recycling and food-scrap processing.`,
      "zh-CN": `清晰的标签和图片有助于人们正确分类垃圾。遵循校园垃圾分类指南，可以减少混杂污染，帮助有效回收和处理厨余垃圾。`,
    },
    cardType: "event",
    resourceCategory: null,
    cost: 1,
    effects: [
      {
        type: "ongoing",
        amount: 4,
        duration: 4,
      },
    ],
  },
  {
    id: "Card_008",
    name: {
      en: `Reduce Plate Waste`,
      "zh-CN": `减少剩餐浪费`,
    },
    description: {
      en: `Immediately gain 18 EP.`,
      "zh-CN": `立即获得 18 EP。`,
    },
    environmentalDescription: {
      en: `Take portions that match your appetite and get more if needed. Preventing leftovers also saves the water and energy used to grow, process, and transport food.`,
      "zh-CN": `按自己的食量取餐，需要时再添。减少剩餐也能节约种植、加工和运输食物所需的水和能源。`,
    },
    cardType: "action",
    resourceCategory: "food",
    cost: 2,
    effects: [
      {
        type: "ep",
        amount: 18,
      },
    ],
  },
  {
    id: "Card_009",
    name: {
      en: `Trade Showerheads`,
      "zh-CN": `换用节水喷头`,
    },
    description: {
      en: `Immediately gain 20 EP.`,
      "zh-CN": `立即获得 20 EP。`,
    },
    environmentalDescription: {
      en: `Water-saving showerheads reduce water flow during use. Using less hot water conserves both water and the energy needed to heat it.`,
      "zh-CN": `节水型淋浴喷头可减少使用时的水流量。减少热水用量既能节约用水，也能节省加热热水所需的能源。`,
    },
    cardType: "action",
    resourceCategory: "water",
    cost: 2,
    effects: [
      {
        type: "ep",
        amount: 20,
      },
    ],
  },
  {
    id: "Card_010",
    name: {
      en: `Walk to Class`,
      "zh-CN": `步行上课`,
    },
    description: {
      en: `Immediately gain 27 EP.`,
      "zh-CN": `立即获得 27 EP。`,
    },
    environmentalDescription: {
      en: `Walking to nearby classes avoids unnecessary car trips. It produces no vehicle exhaust and helps ease campus traffic and parking demand.`,
      "zh-CN": `步行前往附近的课堂可以避免不必要的驾车出行。步行不产生汽车尾气，还有助于缓解校园交通和停车需求。`,
    },
    cardType: "action",
    resourceCategory: "energy",
    cost: 3,
    effects: [
      {
        type: "ep",
        amount: 27,
      },
    ],
  },
  {
    id: "Card_011",
    name: {
      en: `Green Infrastructure`,
      "zh-CN": `绿色基础设施`,
    },
    description: {
      en: `Immediately gain 30 EP.`,
      "zh-CN": `立即获得 30 EP。`,
    },
    environmentalDescription: {
      en: `Build sustainability into campus: solar panels generate renewable electricity, while rain gardens capture and filter runoff. These installations provide lasting environmental benefits.`,
      "zh-CN": `将可持续发展融入校园建设：太阳能电池板产生可再生电力，雨水花园收集并过滤径流。这些设施能带来持久的环境效益。`,
    },
    cardType: "action",
    resourceCategory: "energy",
    cost: 3,
    effects: [
      {
        type: "ep",
        amount: 30,
      },
    ],
  },
  {
    id: "Card_012",
    name: {
      en: `Electrify Buses`,
      "zh-CN": `公交电动化`,
    },
    description: {
      en: `Immediately gain 10 EP. Gain 3 EP after the enemy acts each turn, starting this turn, for up to 4 triggers or until battle ends.`,
      "zh-CN": `立即获得 10 EP。从本回合起，每回合在敌人行动后获得 3 EP，最多触发 4 次，战斗结束时停止。`,
    },
    environmentalDescription: {
      en: `Electric buses produce no tailpipe emissions, helping improve air quality along campus roads. Shared public transport also reduces the number of vehicles needed for travel.`,
      "zh-CN": `电动公交车不产生尾气排放，有助于改善校园道路沿线的空气质量。共享公共交通还能减少出行所需的车辆数量。`,
    },
    cardType: "action",
    resourceCategory: "air",
    cost: 2,
    effects: [
      {
        type: "ep",
        amount: 10,
      },
      {
        type: "ongoing",
        amount: 3,
        duration: 4,
      },
    ],
  },
  {
    id: "Card_027",
    name: {
      en: `Print Cookbooks`,
      "zh-CN": `印制食谱`,
    },
    description: {
      en: `Immediately draw 2 cards.`,
      "zh-CN": `立即抽 2 张牌。`,
    },
    environmentalDescription: {
      en: `Share practical recipes that help students prepare meals and use ingredients they already have. Planning portions and cooking at home when possible can reduce food waste and reliance on individually delivered meals.`,
      "zh-CN": `分享实用食谱，帮助学生自己做饭并利用已有食材。合理规划份量，并在条件允许时在家烹饪，可以减少食物浪费和对单独配送餐食的依赖。`,
    },
    cardType: "action",
    resourceCategory: "food",
    cost: 1,
    effects: [
      {
        type: "draw",
        amount: 2,
      },
    ],
  },
];

export const level1CardIds = level1Cards.map((entry) => entry.id);
