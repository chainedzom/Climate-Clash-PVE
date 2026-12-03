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
      "en": "Rainwater can wash oil and other vehicle fluids from roads into storm drains and coastal waters. Repairing leaks and disposing of used oil properly helps prevent this pollution.",
      "zh-CN": "雨水可能将道路上的油污和其他车辆液体冲入雨水排水系统及沿海水域。修复泄漏并妥善处理废油，有助于防止这类污染。"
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
      "en": "Discarded plastic can break into smaller fragments that marine animals may swallow. San Diego County’s 2025 Marine Debris Report found that plastic fragments represented 25% of categorized cleanup items, making them the most frequently recorded trash category.",
      "zh-CN": "被丢弃的塑料可能碎裂成更小的碎片，被海洋动物吞食。圣迭戈县《2025年海洋垃圾报告》发现，塑料碎片占已分类清理物品的25%，是记录次数最多的垃圾类别。"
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
      "en": "Walking across tide-pool organisms can crush small animals and damage algae that provide food and shelter. Repeated disturbance adds pressure to an already fragile habitat.",
      "zh-CN": "踩过潮池生物可能压伤小动物，并破坏提供食物和庇护的藻类。反复干扰会给本已脆弱的栖息地增加压力。"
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
      "en": "Taking marine animals home removes them from the ecosystem they support. A January 2026 report described visitors bringing buckets and taking lobsters and crabs from La Jolla’s tide pools during extreme low tides. The report also documented people stepping on and crushing marine animals.",
      "zh-CN": "将海洋动物带回家，会使它们离开自己所维系的生态系统。2026年1月的一篇报道描述了游客在极低潮时携带水桶，从拉霍亚潮池带走龙虾和螃蟹的情况。报道还记录了人们踩踏、压伤海洋动物的行为。"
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
      "en": "Some sunscreen ingredients can wash into coastal waters and harm aquatic organisms under certain conditions. Sun-protective clothing and shade can help reduce this exposure while remaining part of a complete sun-protection routine.",
      "zh-CN": "某些防晒成分可能被冲入沿海水域，并在特定条件下伤害水生生物。防晒衣物和遮阴可以作为完整防晒措施的一部分，帮助减少这类暴露。"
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
