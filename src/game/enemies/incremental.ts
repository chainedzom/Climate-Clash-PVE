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
    "environmentalDescription": {
      "en": "Reducing public transit routes and services makes residents more dependent on private cars, increasing emissions and making sustainable transportation more difficult.",
      "zh-CN": "削减公共交通线路和服务使居民更依赖私家车，增加排放并使可持续出行更困难。"
    },
    "epLoss": 0,
    "references": [],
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
    "environmentalDescription": {
      "en": "Replacing green spaces with pavement increases surface runoff and allows more pollutants to enter surrounding waterways.",
      "zh-CN": "用硬化路面取代绿地会增加地表径流，使更多污染物进入周边水道。"
    },
    "epLoss": 8,
    "references": [],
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
    "environmentalDescription": {
      "en": "Rain carries oil from roads into the ocean, harming water quality and nearby coastal habitats.",
      "zh-CN": "雨水将道路油污带入海洋，损害水质和附近沿岸栖息地。"
    },
    "epLoss": 10,
    "references": []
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
    "environmentalDescription": {
      "en": "Discarded plastic reaches the ocean and may break into smaller fragments that marine animals can swallow.",
      "zh-CN": "丢弃的塑料进入海洋后可能碎裂为海洋动物能够吞食的小碎片。"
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
    "environmentalDescription": {
      "en": "Stepping on small marine creatures damages vulnerable tide-pool habitats.",
      "zh-CN": "踩踏小型海洋生物会破坏脆弱的潮池栖息地。"
    },
    "epLoss": 9,
    "references": []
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
    "environmentalDescription": {
      "en": "Removing crabs and other marine animals disrupts tide-pool ecosystems and reduces local wildlife populations.",
      "zh-CN": "带走螃蟹及其他海洋动物会干扰潮池生态系统，减少当地野生动物数量。"
    },
    "epLoss": 10,
    "references": []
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
    "environmentalDescription": {
      "en": "Some sunscreen ingredients wash into coastal waters and may harm marine life.",
      "zh-CN": "部分防晒成分被冲入近岸水域后可能损害海洋生物。"
    },
    "epLoss": 7,
    "references": []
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
    "environmentalDescription": {
      "en": "Heavy stormwater runoff carries accumulated litter and oil into the bay, spreading pollution through coastal waters.",
      "zh-CN": "大量雨水径流将积存的垃圾和油污带入海湾，使污染扩散至沿岸水域。"
    },
    "epLoss": 14,
    "references": [],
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
    "environmentalDescription": {
      "en": "Disposable plastics accumulate along the coast, creating persistent pollution and threatening marine wildlife.",
      "zh-CN": "一次性塑料在沿岸积累，造成持续污染并威胁海洋野生动物。"
    },
    "epLoss": 0,
    "references": [],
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
