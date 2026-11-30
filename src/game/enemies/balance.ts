import { extraCityIntentIds } from "./incremental";
import type { EnemyIntent } from "../types";

export const balanceIntents: EnemyIntent[] = [
  {
    "id": "EnemyAction_004",
    "name": "EnemyAction_004",
    "displayName": {
      "en": "30 Minute Shower",
      "zh-CN": "淋浴三十分钟"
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
    "name": "EnemyAction_005",
    "displayName": {
      "en": "Solo Car Commute",
      "zh-CN": "独自驾车通勤"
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
    "name": "EnemyAction_006",
    "displayName": {
      "en": "Fast Fashion Haul",
      "zh-CN": "大量购买快时尚"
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
    "name": "EnemyAction_007",
    "displayName": {
      "en": "Contaminate Trash",
      "zh-CN": "污染垃圾分类"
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
    "name": "EnemyAction_008",
    "displayName": {
      "en": "Leave Electronics Plugged/Running",
      "zh-CN": "电器持续通电运行"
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
    "name": "EnemyAction_009",
    "displayName": {
      "en": "Ruin Dining Halls",
      "zh-CN": "破坏食堂"
    },
    "description": {
      "en": "Lose 8 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "从下一回合起，连续 3 回合在敌人行动后损失 8 EP。"
    },
    "epLoss": 0,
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
    "name": "EnemyAction_010",
    "displayName": {
      "en": "Construct Parking",
      "zh-CN": "修建停车场"
    },
    "description": {
      "en": "Immediately lose 8 EP. Lose 7 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "立即损失 8 EP。从下一回合起，连续 3 回合在敌人行动后损失 7 EP。"
    },
    "epLoss": 8,
    "references": [],
    "ongoingEffects": [
      {
        "amount": -7,
        "duration": 3
      }
    ]
  },
  {
    "id": "EnemyAction_011",
    "name": "EnemyAction_011",
    "displayName": {
      "en": "Idle Away",
      "zh-CN": "车辆空转"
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
    "name": "EnemyAction_012",
    "displayName": {
      "en": "Food to the Trashcan",
      "zh-CN": "食物扔进垃圾桶"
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
    "name": "EnemyAction_013",
    "displayName": {
      "en": "Sprinkler Spill",
      "zh-CN": "喷灌浪费"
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
    "name": "EnemyAction_014",
    "displayName": {
      "en": "Use Once Throw",
      "zh-CN": "用完即扔"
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
    "name": "EnemyAction_015",
    "displayName": {
      "en": "Cool an Empty House",
      "zh-CN": "给空屋制冷"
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
