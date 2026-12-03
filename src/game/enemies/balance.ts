import { extraCityIntentIds } from "./incremental";
import type { EnemyIntent } from "../types";

export const balanceIntents: EnemyIntent[] = [
  {
    "id": "EnemyAction_004",
    "Hard_Hit": false,
    "name": "EnemyAction_004",
    "displayName": {
      "en": "30 Minute Shower",
      "zh-CN": "淋浴三十分钟"
    },
    "context": {
      "en": [
        "A long shower uses more water than needed."
      ],
      "zh-CN": [
        "过长的淋浴时间会带来不必要的水资源浪费！"
      ]
    },
    "description": {
      "en": "From the next turn until the battle ends, lose 6 EP after the enemy acts.",
      "zh-CN": "从下一回合起至战斗结束，每回合在敌人行动后损失 6 EP。"
    },
    "epLoss": 0,
    "references": [],
    "ongoingEffects": [
      {
        "amount": -6,
        "duration": 4
      }
    ]
  },
  {
    "id": "EnemyAction_005",
    "Hard_Hit": false,
    "name": "EnemyAction_005",
    "displayName": {
      "en": "Solo Car Commute",
      "zh-CN": "独自驾车通勤"
    },
    "context": {
      "en": ["Driving alone means one traveler accounts for the vehicle’s fuel use and emissions. Sharing a comparable trip through carpooling usually lowers emissions per person."],
      "zh-CN": ["独自驾车意味着车辆的燃油消耗和排放由一名出行者承担。在相近的行程中，拼车通常能降低人均排放。"]
    },
    "description": {
      "en": "From the next turn until the battle ends, lose 7 EP after the enemy acts.",
      "zh-CN": "从下一回合起至战斗结束，每回合在敌人行动后损失 7 EP。"
    },
    "epLoss": 0,
    "references": [],
    "ongoingEffects": [
      {
        "amount": -7,
        "duration": 4
      }
    ]
  },
  {
    "id": "EnemyAction_006",
    "Hard_Hit": false,
    "name": "EnemyAction_006",
    "displayName": {
      "en": "Fast Fashion Haul",
      "zh-CN": "大量购买快时尚"
    },
    "context": {
      "en": ["Buying more clothes than you use leaves garments unworn or quickly discarded. Buying thoughtfully, rewearing, and repairing clothes reduces resource use and textile waste."],
      "zh-CN": ["购买超出实际需要的衣物，会让衣服闲置或很快被丢弃。理性购买、重复穿着和修补衣物，可以减少资源消耗和纺织废弃物。"]
    },
    "description": {
      "en": "Immediately lose 12 EP. From the next turn until the battle ends, lose 3 EP after the enemy acts.",
      "zh-CN": "立即损失 12 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 3 EP。"
    },
    "epLoss": 12,
    "references": [],
    "ongoingEffects": [
      {
        "amount": -3,
        "duration": 4
      }
    ]
  },
  {
    "id": "EnemyAction_007",
    "Hard_Hit": false,
    "name": "EnemyAction_007",
    "displayName": {
      "en": "Contaminate Trash",
      "zh-CN": "污染垃圾分类"
    },
    "context": {
      "en": ["Food, liquids, and unaccepted items can contaminate recycling. Check bin labels before disposal to help materials reach the correct waste stream."],
      "zh-CN": ["食物、液体以及不被接收的物品可能污染可回收物。投放前查看垃圾桶标签，帮助各类材料进入正确的废物处理渠道。"]
    },
    "description": {
      "en": "Immediately lose 15 EP. From the next turn until the battle ends, lose 3 EP after the enemy acts.",
      "zh-CN": "立即损失 15 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 3 EP。"
    },
    "epLoss": 15,
    "references": [],
    "ongoingEffects": [
      {
        "amount": -3,
        "duration": 4
      }
    ]
  },
  {
    "id": "EnemyAction_008",
    "Hard_Hit": false,
    "name": "EnemyAction_008",
    "displayName": {
      "en": "Leave Electronics Plugged/Running",
      "zh-CN": "电器持续通电运行"
    },
    "context": {
      "en": ["Lights, fans, and air conditioning consume energy even in empty rooms, and some devices draw standby power. Switch off unnecessary equipment before leaving."],
      "zh-CN": ["即使房间无人，灯、风扇和空调仍会消耗能源，一些设备在待机时也会耗电。离开前请关闭不需要的设备。"]
    },
    "description": {
      "en": "Immediately lose 25 EP.",
      "zh-CN": "立即损失 25 EP。"
    },
    "epLoss": 25,
    "references": []
  },
  {
    "id": "EnemyAction_009",
    "Hard_Hit": true,
    "name": "EnemyAction_009",
    "displayName": {
      "en": "Ruin Dining Halls",
      "zh-CN": "破坏食堂"
    },
    "context": {
      "en": [
        "Dining hall facilities are damaged."
      ],
      "zh-CN": [
        "食堂设施遭到破坏。"
      ]
    },
    "description": {
      "en": "Immediately lose 55 EP.",
      "zh-CN": "立即损失 55 EP。"
    },
    "epLoss": 55,
    "references": []
  },
  {
    "id": "EnemyAction_010",
    "Hard_Hit": true,
    "name": "EnemyAction_010",
    "displayName": {
      "en": "Construct Parking",
      "zh-CN": "修建停车场"
    },
    "context": {
      "en": [
        "More space is set aside for parking."
      ],
      "zh-CN": [
        "更多空间被用于修建停车场。"
      ]
    },
    "description": {
      "en": "Immediately lose 60 EP.",
      "zh-CN": "立即损失 60 EP。"
    },
    "epLoss": 60,
    "references": []
  },
  {
    "id": "EnemyAction_011",
    "Hard_Hit": false,
    "name": "EnemyAction_011",
    "displayName": {
      "en": "Idle Away",
      "zh-CN": "车辆空转"
    },
    "context": {
      "en": ["A parked car with its engine running still burns fuel and releases exhaust. Avoiding unnecessary idling saves fuel and reduces air pollution."],
      "zh-CN": ["停放的汽车在发动机运转时仍会消耗燃油并排放尾气。避免不必要的怠速空转，可以节省燃油并减少空气污染。"]
    },
    "description": {
      "en": "Immediately lose 8 EP.",
      "zh-CN": "立即损失 8 EP。"
    },
    "epLoss": 8,
    "references": []
  },
  {
    "id": "EnemyAction_012",
    "Hard_Hit": false,
    "name": "EnemyAction_012",
    "displayName": {
      "en": "Food to the Trashcan",
      "zh-CN": "食物扔进垃圾桶"
    },
    "context": {
      "en": ["Discarding edible food wastes the resources used to produce it. In landfills, food can decompose without oxygen and release methane, a greenhouse gas."],
      "zh-CN": ["丢弃可食用的食物会浪费生产食物所需的资源。在垃圾填埋场，食物可能在缺氧条件下分解，释放温室气体甲烷。"]
    },
    "description": {
      "en": "Immediately lose 10 EP.",
      "zh-CN": "立即损失 10 EP。"
    },
    "epLoss": 10,
    "references": []
  },
  {
    "id": "EnemyAction_013",
    "Hard_Hit": false,
    "name": "EnemyAction_013",
    "displayName": {
      "en": "Sprinkler Spill",
      "zh-CN": "喷灌浪费"
    },
    "context": {
      "en": ["Water sprayed onto pavement is wasted and may carry fertilizer into storm drains. Adjust sprinkler direction and watering time to prevent unnecessary runoff."],
      "zh-CN": ["喷洒到路面的水会被浪费，还可能将肥料带入雨水排水系统。调整喷头方向和浇水时间，可以避免不必要的径流。"]
    },
    "description": {
      "en": "Lose 6 EP after the enemy acts on each of the next 2 turns.",
      "zh-CN": "从下一回合起，连续 2 回合在敌人行动后损失 6 EP。"
    },
    "epLoss": 0,
    "references": [],
    "ongoingEffects": [
      {
        "amount": -6,
        "duration": 2
      }
    ]
  },
  {
    "id": "EnemyAction_014",
    "Hard_Hit": false,
    "name": "EnemyAction_014",
    "displayName": {
      "en": "Use Once Throw",
      "zh-CN": "用完即扔"
    },
    "context": {
      "en": ["Disposable products consume materials and energy for only brief use. Choosing durable alternatives and reusing them helps reduce waste and demand for new resources."],
      "zh-CN": ["一次性用品消耗材料和能源，却只被短暂使用。选择耐用的替代品并重复使用，有助于减少垃圾和对新资源的需求。"]
    },
    "description": {
      "en": "Immediately lose 7 EP.",
      "zh-CN": "立即损失 7 EP。"
    },
    "epLoss": 7,
    "references": []
  },
  {
    "id": "EnemyAction_015",
    "Hard_Hit": false,
    "name": "EnemyAction_015",
    "displayName": {
      "en": "Cool an Empty House",
      "zh-CN": "给空屋制冷"
    },
    "context": {
      "en": ["Keeping an empty home colder than needed wastes electricity. Adjusting the thermostat while away reduces unnecessary cooling and the environmental impact of energy use."],
      "zh-CN": ["让无人居住的房屋保持过低温度会浪费电力。外出时调整恒温器设置，可以减少不必要的制冷及能源使用对环境的影响。"]
    },
    "description": {
      "en": "Immediately lose 8 EP. Lose 1 energy (minimum 0).",
      "zh-CN": "立即损失 8 EP。损失 1 能量（最低为 0）。"
    },
    "epLoss": 8,
    "references": [],
    "energyChange": -1
  }
];

export const campusIntentIds = balanceIntents.slice(0, 7).map((intent) => intent.id);
export const cityIntentIds = [...balanceIntents.slice(7).map((intent) => intent.id), ...extraCityIntentIds];
