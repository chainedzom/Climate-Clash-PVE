import type { EnemyIntent } from "../types";

export const level2Intents: EnemyIntent[] = [
  {
    id: "EnemyAction_011",
    name: {
      en: `Idle Away`,
      "zh-CN": `车辆空转`,
    },
    description: {
      en: `Immediately lose 8 EP.`,
      "zh-CN": `立即损失 8 EP。`,
    },
    environmentalDescription: {
      en: `A parked car with its engine running still burns fuel and releases exhaust. Avoiding unnecessary idling saves fuel and reduces air pollution.`,
      "zh-CN": `停放的汽车在发动机运转时仍会消耗燃油并排放尾气。避免不必要的怠速空转，可以节省燃油并减少空气污染。`,
    },
    Hard_Hit: false,
    epLoss: 8,
  },
  {
    id: "EnemyAction_012",
    name: {
      en: `Food to the Trashcan`,
      "zh-CN": `食物扔进垃圾桶`,
    },
    description: {
      en: `Immediately lose 10 EP.`,
      "zh-CN": `立即损失 10 EP。`,
    },
    environmentalDescription: {
      en: `Discarding edible food wastes the resources used to produce it. In landfills, food can decompose without oxygen and release methane, a greenhouse gas.`,
      "zh-CN": `丢弃可食用的食物会浪费生产食物所需的资源。在垃圾填埋场，食物可能在缺氧条件下分解，释放温室气体甲烷。`,
    },
    Hard_Hit: false,
    epLoss: 10,
  },
  {
    id: "EnemyAction_013",
    name: {
      en: `Sprinkler Spill`,
      "zh-CN": `喷灌浪费`,
    },
    description: {
      en: `Lose 6 EP after the enemy acts on each of the next 2 turns.`,
      "zh-CN": `从下一回合起，连续 2 回合在敌人行动后损失 6 EP。`,
    },
    environmentalDescription: {
      en: `Water sprayed onto pavement is wasted and may carry fertilizer into storm drains. Adjust sprinkler direction and watering time to prevent unnecessary runoff.`,
      "zh-CN": `喷洒到路面的水会被浪费，还可能将肥料带入雨水排水系统。调整喷头方向和浇水时间，可以避免不必要的径流。`,
    },
    Hard_Hit: false,
    epLoss: 0,
    ongoingEffects: [
      {
        amount: -6,
        duration: 2,
      },
    ],
  },
  {
    id: "EnemyAction_014",
    name: {
      en: `Use Once Throw`,
      "zh-CN": `用完即扔`,
    },
    description: {
      en: `Immediately lose 7 EP.`,
      "zh-CN": `立即损失 7 EP。`,
    },
    environmentalDescription: {
      en: `Disposable products consume materials and energy for only brief use. Choosing durable alternatives and reusing them helps reduce waste and demand for new resources.`,
      "zh-CN": `一次性用品消耗材料和能源，却只被短暂使用。选择耐用的替代品并重复使用，有助于减少垃圾和对新资源的需求。`,
    },
    Hard_Hit: false,
    epLoss: 7,
  },
  {
    id: "EnemyAction_015",
    name: {
      en: `Cool an Empty House`,
      "zh-CN": `给空屋制冷`,
    },
    description: {
      en: `Immediately lose 8 EP. Lose 1 energy (minimum 0).`,
      "zh-CN": `立即损失 8 EP。损失 1 能量（最低为 0）。`,
    },
    environmentalDescription: {
      en: `Keeping an empty home colder than needed wastes electricity. Adjusting the thermostat while away reduces unnecessary cooling and the environmental impact of energy use.`,
      "zh-CN": `让无人居住的房屋保持过低温度会浪费电力。外出时调整恒温器设置，可以减少不必要的制冷及能源使用对环境的影响。`,
    },
    Hard_Hit: false,
    epLoss: 8,
    energyChange: -1,
  },
  {
    id: "EnemyAction_016",
    name: {
      en: `Cut Transit Service`,
      "zh-CN": `削减公交服务`,
    },
    description: {
      en: `Lose 1 energy at the start and 6 EP after the enemy acts on each of the next 3 turns.`,
      "zh-CN": `从下一回合起，连续 3 回合在正常能量补充后损失 1 能量，在敌人行动后损失 6 EP。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    Hard_Hit: true,
    epLoss: 0,
    ongoingEffects: [
      {
        resource: "energy",
        amount: -1,
        duration: 3,
      },
      {
        amount: -6,
        duration: 3,
      },
    ],
  },
  {
    id: "EnemyAction_017",
    name: {
      en: `Pave Over Green Space`,
      "zh-CN": `铺平绿地`,
    },
    description: {
      en: `Immediately lose 8 EP. Lose 6 EP after the enemy acts on each of the next 3 turns.`,
      "zh-CN": `立即损失 8 EP。从下一回合起，连续 3 回合在敌人行动后损失 6 EP。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    Hard_Hit: true,
    epLoss: 8,
    ongoingEffects: [
      {
        amount: -6,
        duration: 3,
      },
    ],
  },
];

export const level2IntentIds = level2Intents.map((entry) => entry.id);
