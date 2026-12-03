import type { EnemyIntent } from "../types";

export const level1Intents: EnemyIntent[] = [
  {
    id: "EnemyAction_004",
    name: {
      en: `30 Minute Shower`,
      "zh-CN": `淋浴三十分钟`,
    },
    description: {
      en: `From the next turn until the battle ends, lose 6 EP after the enemy acts.`,
      "zh-CN": `从下一回合起至战斗结束，每回合在敌人行动后损失 6 EP。`,
    },
    environmentalDescription: {
      en: `Long showers use more water and require energy to heat it. Shortening shower time and turning off the water when it is not needed can reduce both water use and the environmental impact of heating it.`,
      "zh-CN": `长时间淋浴会消耗更多水，也需要能源来加热。缩短淋浴时间，并在不需要用水时关闭水流，可以减少用水量及加热用水带来的环境影响。`,
    },
    Hard_Hit: false,
    epLoss: 0,
    ongoingEffects: [
      {
        amount: -6,
        duration: 4,
      },
    ],
  },
  {
    id: "EnemyAction_005",
    name: {
      en: `Solo Car Commute`,
      "zh-CN": `独自驾车通勤`,
    },
    description: {
      en: `From the next turn until the battle ends, lose 7 EP after the enemy acts.`,
      "zh-CN": `从下一回合起至战斗结束，每回合在敌人行动后损失 7 EP。`,
    },
    environmentalDescription: {
      en: `Driving alone means one traveler accounts for the vehicle’s fuel use and emissions. Sharing a comparable trip through carpooling usually lowers emissions per person.`,
      "zh-CN": `独自驾车意味着车辆的燃油消耗和排放由一名出行者承担。在相近的行程中，拼车通常能降低人均排放。`,
    },
    Hard_Hit: false,
    epLoss: 0,
    ongoingEffects: [
      {
        amount: -7,
        duration: 4,
      },
    ],
  },
  {
    id: "EnemyAction_006",
    name: {
      en: `Fast Fashion Haul`,
      "zh-CN": `大量购买快时尚`,
    },
    description: {
      en: `Immediately lose 12 EP. From the next turn until the battle ends, lose 3 EP after the enemy acts.`,
      "zh-CN": `立即损失 12 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 3 EP。`,
    },
    environmentalDescription: {
      en: `Buying more clothes than you use leaves garments unworn or quickly discarded. Buying thoughtfully, rewearing, and repairing clothes reduces resource use and textile waste.`,
      "zh-CN": `购买超出实际需要的衣物，会让衣服闲置或很快被丢弃。理性购买、重复穿着和修补衣物，可以减少资源消耗和纺织废弃物。`,
    },
    Hard_Hit: false,
    epLoss: 12,
    ongoingEffects: [
      {
        amount: -3,
        duration: 4,
      },
    ],
  },
  {
    id: "EnemyAction_007",
    name: {
      en: `Contaminate Trash`,
      "zh-CN": `污染垃圾分类`,
    },
    description: {
      en: `Immediately lose 15 EP. From the next turn until the battle ends, lose 3 EP after the enemy acts.`,
      "zh-CN": `立即损失 15 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 3 EP。`,
    },
    environmentalDescription: {
      en: `Food, liquids, and unaccepted items can contaminate recycling. Check bin labels before disposal to help materials reach the correct waste stream.`,
      "zh-CN": `食物、液体以及不被接收的物品可能污染可回收物。投放前查看垃圾桶标签，帮助各类材料进入正确的废物处理渠道。`,
    },
    Hard_Hit: false,
    epLoss: 15,
    ongoingEffects: [
      {
        amount: -3,
        duration: 4,
      },
    ],
  },
  {
    id: "EnemyAction_008",
    name: {
      en: `Leave Electronics Plugged/Running`,
      "zh-CN": `电器持续通电运行`,
    },
    description: {
      en: `Immediately lose 25 EP.`,
      "zh-CN": `立即损失 25 EP。`,
    },
    environmentalDescription: {
      en: `Lights, fans, and air conditioning consume energy even in empty rooms, and some devices draw standby power. Switch off unnecessary equipment before leaving.`,
      "zh-CN": `即使房间无人，灯、风扇和空调仍会消耗能源，一些设备在待机时也会耗电。离开前请关闭不需要的设备。`,
    },
    Hard_Hit: false,
    epLoss: 25,
  },
  {
    id: "EnemyAction_009",
    name: {
      en: `Ruin Dining Halls`,
      "zh-CN": `破坏食堂`,
    },
    description: {
      en: `Immediately lose 55 EP.`,
      "zh-CN": `立即损失 55 EP。`,
    },
    environmentalDescription: {
      en: `Oversized portions, unappealing meals, and repetitive menus can leave more dining-hall food uneaten. Matching portions to appetite and improving meals through student feedback can help prevent waste and conserve the resources used to produce food.`,
      "zh-CN": `份量过大、餐食不合口味和菜单重复，都可能让更多食堂餐食无人吃完。按食量提供份量，并通过学生反馈改善餐食，有助于避免浪费，节约生产食物所需的资源。`,
    },
    Hard_Hit: true,
    epLoss: 55,
  },
  {
    id: "EnemyAction_010",
    name: {
      en: `Construct Parking`,
      "zh-CN": `修建停车场`,
    },
    description: {
      en: `Immediately lose 60 EP.`,
      "zh-CN": `立即损失 60 EP。`,
    },
    environmentalDescription: {
      en: `Building parking areas uses construction materials and energy, while additional parking can encourage more trips by car. Improving walking routes and public transport can help meet travel needs with less demand for parking and fewer transport emissions.`,
      "zh-CN": `修建停车场需要消耗建筑材料和能源，新增停车位还可能鼓励更多驾车出行。改善步行路线和公共交通，有助于在满足出行需求的同时，减少停车需求和交通排放。`,
    },
    Hard_Hit: true,
    epLoss: 60,
  },
];

export const level1IntentIds = level1Intents.map((entry) => entry.id);
