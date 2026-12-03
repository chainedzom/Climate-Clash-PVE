import type { EnemyIntent } from "../types";

export const level2Intents: EnemyIntent[] = [
  {
    id: "EnemyAction_011",
    name: {
      en: `Idle Away`,
      "zh-CN": `车辆空转`
    },
    description: {
      en: `Lose 8 EP after the enemy acts on every subsequent turn.`,
      "zh-CN": `从下一回合起至战斗结束，每回合在敌人行动后损失 8 EP。`
    },
    environmentalDescription: {
      en: `A parked car with its engine running still burns fuel and releases exhaust. Avoiding unnecessary idling saves fuel and reduces air pollution.`,
      "zh-CN": `停放的汽车在发动机运转时仍会消耗燃油并排放尾气。避免不必要的怠速空转，可以节省燃油并减少空气污染。`
    },
    Hard_Hit: false,
    epLoss: 0,
    ongoingEffects: [
      {
        amount: -8,
        duration: 4
      }
    ]
  },
  {
    id: "EnemyAction_012",
    name: {
      en: `Food to the Trashcan`,
      "zh-CN": `食物扔进垃圾桶`
    },
    description: {
      en: `Immediately lose 15 EP. Lose 4 EP after the enemy acts on every subsequent turn.`,
      "zh-CN": `立即损失 15 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 4 EP。`
    },
    environmentalDescription: {
      en: `Discarding edible food wastes the resources used to produce it. In landfills, food can decompose without oxygen and release methane, a greenhouse gas.`,
      "zh-CN": `丢弃可食用的食物会浪费生产食物所需的资源。在垃圾填埋场，食物可能在缺氧条件下分解，释放温室气体甲烷。`
    },
    Hard_Hit: false,
    epLoss: 15,
    ongoingEffects: [
      {
        amount: -4,
        duration: 4
      }
    ]
  },
  {
    id: "EnemyAction_013",
    name: {
      en: `Sprinkler Spill`,
      "zh-CN": `喷灌浪费`
    },
    description: {
      en: `Immediately lose 22 EP.`,
      "zh-CN": `立即损失 22 EP。`
    },
    environmentalDescription: {
      en: `Water sprayed onto pavement is wasted and may carry fertilizer into storm drains. Adjust sprinkler direction and watering time to prevent unnecessary runoff.`,
      "zh-CN": `喷洒到路面的水会被浪费，还可能将肥料带入雨水排水系统。调整喷头方向和浇水时间，可以避免不必要的径流。`
    },
    Hard_Hit: false,
    epLoss: 22
  },
  {
    id: "EnemyAction_014",
    name: {
      en: `Use Once Throw`,
      "zh-CN": `用完即扔`
    },
    description: {
      en: `Immediately lose 26 EP.`,
      "zh-CN": `立即损失 26 EP。`
    },
    environmentalDescription: {
      en: `Disposable products consume materials and energy for only brief use. Choosing durable alternatives and reusing them helps reduce waste and demand for new resources.`,
      "zh-CN": `一次性用品消耗材料和能源，却只被短暂使用。选择耐用的替代品并重复使用，有助于减少垃圾和对新资源的需求。`
    },
    Hard_Hit: false,
    epLoss: 26
  },
  {
    id: "EnemyAction_015",
    name: {
      en: `Cool an Empty House`,
      "zh-CN": `给空屋制冷`
    },
    description: {
      en: `Immediately lose 30 EP.`,
      "zh-CN": `立即损失 30 EP。`
    },
    environmentalDescription: {
      en: `Keeping an empty home colder than needed wastes electricity. Adjusting the thermostat while away reduces unnecessary cooling and the environmental impact of energy use.`,
      "zh-CN": `让无人居住的房屋保持过低温度会浪费电力。外出时调整恒温器设置，可以减少不必要的制冷及能源使用对环境的影响。`
    },
    Hard_Hit: false,
    epLoss: 30
  },
  {
    id: "EnemyAction_016",
    name: {
      en: `Cut Transit Service`,
      "zh-CN": `削减公交服务`
    },
    description: {
      en: `Immediately lose 60 EP.`,
      "zh-CN": `立即损失 60 EP。`
    },
    environmentalDescription: {
      en: `Reduce bus routes and service frequency, making public transit less convenient. Residents may become more dependent on cars, increasing traffic and transport emissions.`,
      "zh-CN": `削减公交线路和班次，使公共交通更加不便。居民可能因此更加依赖汽车，增加交通拥堵和交通排放。`
    },
    Hard_Hit: true,
    epLoss: 60
  },
  {
    id: "EnemyAction_017",
    name: {
      en: `Pave Over Green Space`,
      "zh-CN": `铺平绿地`
    },
    description: {
      en: `Immediately lose 56 EP. Lose 4 EP after the enemy acts on every subsequent turn.`,
      "zh-CN": `立即损失 56 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 4 EP。`
    },
    environmentalDescription: {
      en: `Replace green spaces with pavement, leaving less ground for rain to soak into. More runoff can carry oil, litter, and other pollutants into waterways.`,
      "zh-CN": `用硬化路面取代绿地，减少可供雨水渗透的地面。增多的径流可能将油污、垃圾和其他污染物带入水道。`
    },
    Hard_Hit: true,
    epLoss: 56,
    ongoingEffects: [
      {
        amount: -4,
        duration: 4
      }
    ]
  }
];

export const level2IntentIds = level2Intents.map((entry) => entry.id);
