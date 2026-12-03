import type { EnemyIntent } from "../types";

export const incrementalIntents: EnemyIntent[] = [
  {
    "id": "EnemyAction_016",
    "Hard_Hit": true,
    "name": "EnemyAction_016",
    "displayName": {
      "en": "Cut Transit Service",
      "zh-CN": "削减公交服务"
    },
    "description": {
      "en": "Lose 1 energy at the start and 6 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "从下一回合起，连续 3 回合在正常能量补充后损失 1 能量，在敌人行动后损失 6 EP。"
    },
    "epLoss": 0,
    "environmentalDescription": [],
    "ongoingEffects": [
      {
        "resource": "energy",
        "amount": -1,
        "duration": 3
      },
      {
        "amount": -6,
        "duration": 3
      }
    ]
  },
  {
    "id": "EnemyAction_017",
    "Hard_Hit": true,
    "name": "EnemyAction_017",
    "displayName": {
      "en": "Pave Over Green Space",
      "zh-CN": "铺平绿地"
    },
    "description": {
      "en": "Immediately lose 8 EP. Lose 6 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "立即损失 8 EP。从下一回合起，连续 3 回合在敌人行动后损失 6 EP。"
    },
    "epLoss": 8,
    "environmentalDescription": [],
    "ongoingEffects": [
      {
        "amount": -6,
        "duration": 3
      }
    ]
  },
  {
    "id": "EnemyAction_018",
    "Hard_Hit": false,
    "name": "EnemyAction_018",
    "displayName": {
      "en": "Oily Runoff",
      "zh-CN": "含油径流"
    },
    "description": {
      "en": "Immediately lose 10 EP.",
      "zh-CN": "立即损失 10 EP。"
    },
    "epLoss": 10,
    "environmentalDescription": []
  },
  {
    "id": "EnemyAction_019",
    "Hard_Hit": false,
    "name": "EnemyAction_019",
    "displayName": {
      "en": "Plastic Litter",
      "zh-CN": "塑料垃圾"
    },
    "description": {
      "en": "Lose 5 EP after the enemy acts on each of the next 3 turns.",
      "zh-CN": "从下一回合起，连续 3 回合在敌人行动后损失 5 EP。"
    },
    "epLoss": 0,
    "environmentalDescription": [],
    "ongoingEffects": [
      {
        "amount": -5,
        "duration": 3
      }
    ]
  },
  {
    "id": "EnemyAction_020",
    "Hard_Hit": false,
    "name": "EnemyAction_020",
    "displayName": {
      "en": "Tide-Pool Trampling",
      "zh-CN": "踩踏潮池"
    },
    "description": {
      "en": "Immediately lose 9 EP.",
      "zh-CN": "立即损失 9 EP。"
    },
    "epLoss": 9,
    "environmentalDescription": []
  },
  {
    "id": "EnemyAction_021",
    "Hard_Hit": false,
    "name": "EnemyAction_021",
    "displayName": {
      "en": "Bucket Collectors",
      "zh-CN": "提桶采集者"
    },
    "description": {
      "en": "Immediately lose 10 EP.",
      "zh-CN": "立即损失 10 EP。"
    },
    "epLoss": 10,
    "environmentalDescription": []
  },
  {
    "id": "EnemyAction_022",
    "Hard_Hit": false,
    "name": "EnemyAction_022",
    "displayName": {
      "en": "Sunscreen Wash off",
      "zh-CN": "防晒产品冲入海水"
    },
    "description": {
      "en": "Immediately lose 7 EP.",
      "zh-CN": "立即损失 7 EP。"
    },
    "epLoss": 7,
    "environmentalDescription": []
  },
  {
    "id": "EnemyAction_023",
    "Hard_Hit": true,
    "name": "EnemyAction_023",
    "displayName": {
      "en": "Runoff Surge",
      "zh-CN": "径流激增"
    },
    "description": {
      "en": "Immediately lose 14 EP. Lose 6 EP after the enemy acts on each of the next 2 turns.",
      "zh-CN": "立即损失 14 EP。从下一回合起，连续 2 回合在敌人行动后损失 6 EP。"
    },
    "epLoss": 14,
    "environmentalDescription": [],
    "ongoingEffects": [
      {
        "amount": -6,
        "duration": 2
      }
    ]
  },
  {
    "id": "EnemyAction_024",
    "Hard_Hit": true,
    "name": "EnemyAction_024",
    "displayName": {
      "en": "Plastic Tide",
      "zh-CN": "塑料潮"
    },
    "description": {
      "en": "Lose 7 EP after the enemy acts on each of the next 4 turns.",
      "zh-CN": "从下一回合起，连续 4 回合在敌人行动后损失 7 EP。"
    },
    "epLoss": 0,
    "environmentalDescription": [],
    "ongoingEffects": [
      {
        "amount": -7,
        "duration": 4
      }
    ]
  }
];

export const extraCityIntentIds = incrementalIntents.slice(0, 2).map((intent) => intent.id);
export const oceanIntentIds = incrementalIntents.slice(2).map((intent) => intent.id);
