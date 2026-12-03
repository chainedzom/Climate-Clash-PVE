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
      "en": "Lose 7 EP after the enemy acts on each remaining turn, starting next turn.",
      "zh-CN": "从下一回合起至战斗结束，每回合在敌人行动后损失 7 EP。"
    },
    "epLoss": 0,
    "environmentalDescription": [],
    "ongoingEffects": [
      {
        "amount": -7,
        "duration": 6
      }
    ]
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
      "en": "Lose 8 EP after the enemy acts on each remaining turn, starting next turn.",
      "zh-CN": "从下一回合起至战斗结束，每回合在敌人行动后损失 8 EP。"
    },
    "epLoss": 0,
    "environmentalDescription": [],
    "ongoingEffects": [
      {
        "amount": -8,
        "duration": 6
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
      "en": "Immediately lose 12 EP. Lose 4 EP after the enemy acts on each remaining turn, starting next turn.",
      "zh-CN": "立即损失 12 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 4 EP。"
    },
    "epLoss": 12,
    "environmentalDescription": [],
    "ongoingEffects": [
      {
        "amount": -4,
        "duration": 6
      }
    ]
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
      "en": "Immediately lose 16 EP. Lose 3 EP after the enemy acts on each remaining turn, starting next turn.",
      "zh-CN": "立即损失 16 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 3 EP。"
    },
    "epLoss": 16,
    "environmentalDescription": [],
    "ongoingEffects": [
      {
        "amount": -3,
        "duration": 6
      }
    ]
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
      "en": "Immediately lose 22 EP.",
      "zh-CN": "立即损失 22 EP。"
    },
    "epLoss": 22,
    "environmentalDescription": []
  },
  {
    "id": "EnemyAction_023",
    "Hard_Hit": false,
    "name": "EnemyAction_023",
    "displayName": {
      "en": "Runoff Surge",
      "zh-CN": "径流激增"
    },
    "description": {
      "en": "Immediately lose 26 EP.",
      "zh-CN": "立即损失 26 EP。"
    },
    "epLoss": 26,
    "environmentalDescription": []
  },
  {
    "id": "EnemyAction_024",
    "Hard_Hit": false,
    "name": "EnemyAction_024",
    "displayName": {
      "en": "Plastic Tide",
      "zh-CN": "塑料潮"
    },
    "description": {
      "en": "Immediately lose 30 EP.",
      "zh-CN": "立即损失 30 EP。"
    },
    "epLoss": 30,
    "environmentalDescription": []
  },
  {
    "id": "EnemyAction_025",
    "name": "EnemyAction_025",
    "displayName": {
      "en": "Cigarette Butt Litter",
      "zh-CN": "烟蒂垃圾"
    },
    "context": {
      "en": ["Discard cigarette butts along the coast, allowing their plastic filters and toxic chemicals to pollute the ocean and harm marine organisms."],
      "zh-CN": ["在海岸边随意丢弃烟蒂，使其中的塑料过滤嘴和有毒化学物质污染海洋，危害海洋生物。"]
    },
    "environmentalDescription": [],
    "Hard_Hit": true,
    "epLoss": 60,
    "description": {
      "en": "Immediately lose 60 EP.",
      "zh-CN": "立即损失 60 EP。"
    }
  },
  {
    "id": "EnemyAction_026",
    "name": "EnemyAction_026",
    "displayName": {
      "en": "Abandoned Fishing Gear",
      "zh-CN": "遗弃渔具"
    },
    "context": {
      "en": ["Leave fishing lines and nets in the ocean, where marine animals can become entangled, injured, or killed."],
      "zh-CN": ["将鱼线和渔网遗弃在海洋中，导致海洋动物被缠住、受伤或死亡。"]
    },
    "environmentalDescription": [],
    "Hard_Hit": true,
    "epLoss": 55,
    "description": {
      "en": "Immediately lose 55 EP. Lose 3 EP after the enemy acts on each remaining turn, starting next turn.",
      "zh-CN": "立即损失 55 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 3 EP。"
    },
    "ongoingEffects": [
      {
        "amount": -3,
        "duration": 6
      }
    ]
  }
];

export const extraCityIntentIds = incrementalIntents.slice(0, 2).map((intent) => intent.id);
export const oceanIntentIds = incrementalIntents.slice(2).map((intent) => intent.id);
