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
      "en": ["A long shower uses more water than needed."],
      "zh-CN": ["过长的淋浴时间会带来不必要的水资源浪费！"]
    },
    "description": {
      "en": "Immediately lose 9 EP.",
      "zh-CN": "立即损失 9 EP。"
    },
    "epLoss": 9,
    "references": []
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
      "en": ["A commute with just one person in the car."],
      "zh-CN": ["独自开车完成一次通勤。"]
    },
    "description": {
      "en": "Immediately lose 10 EP.",
      "zh-CN": "立即损失 10 EP。"
    },
    "epLoss": 10,
    "references": []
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
      "en": ["Buying a large haul of fast fashion."],
      "zh-CN": ["一次购买大量快时尚衣物。"]
    },
    "description": {
      "en": "Immediately lose 11 EP.",
      "zh-CN": "立即损失 11 EP。"
    },
    "epLoss": 11,
    "references": []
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
      "en": ["Mixing waste into the wrong sorting bins."],
      "zh-CN": ["将垃圾混入不对应的分类桶。"]
    },
    "description": {
      "en": "Immediately lose 8 EP.",
      "zh-CN": "立即损失 8 EP。"
    },
    "epLoss": 8,
    "references": []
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
      "en": ["Unused electronics stay plugged in or running."],
      "zh-CN": ["闲置的电器仍保持通电或运行。"]
    },
    "description": {
      "en": "Lose 5 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "从下一回合起，连续 3 回合在敌人行动后损失 5 EP。"
    },
    "epLoss": 0,
    "references": [],
    "ongoingEffects": [
      {
        "amount": -5,
        "duration": 3
      }
    ]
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
      "en": ["Dining hall facilities are damaged."],
      "zh-CN": ["食堂设施遭到破坏。"]
    },
    "description": {
      "en": "Lose 20 EP immediately. Lose 8 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "立即损失20EP。从下一回合起，连续 3 回合在敌人行动后损失 8 EP。"
    },
    "epLoss": 20,
    "references": [],
    "ongoingEffects": [
      {
        "amount": -8,
        "duration": 3
      }
    ]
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
      "en": ["More space is set aside for parking."],
      "zh-CN": ["更多空间被用于修建停车场。"]
    },
    "description": {
      "en": "Immediately lose 40 EP. ",
      "zh-CN": "立即损失 40 EP。"
    },
    "epLoss": 8,
    "references": [],
    "ongoingEffects": [
      {
        "amount": 0,
        "duration": 0
      }
    ]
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
      "en": ["A parked vehicle is left with its engine running."],
      "zh-CN": ["车辆停放时仍让发动机持续运转。"]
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
      "en": ["Food is thrown away instead of being eaten."],
      "zh-CN": ["食物未被食用就被丢进垃圾桶。"]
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
      "en": ["Sprinklers send water beyond the intended area."],
      "zh-CN": ["喷灌的水洒到了目标区域之外。"]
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
      "en": ["An item is discarded after a single use."],
      "zh-CN": ["物品仅使用一次便被丢弃。"]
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
      "en": ["Air conditioning keeps running in an empty home."],
      "zh-CN": ["无人居住的房屋仍持续开启空调。"]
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
