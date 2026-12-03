import type { EnemyIntent } from "../types";

export const level3Intents: EnemyIntent[] = [
  {
    id: "EnemyAction_018",
    name: {
      en: `Oily Runoff`,
      "zh-CN": `含油径流`,
    },
    description: {
      en: `Lose 7 EP after the enemy acts on each remaining turn, starting next turn.`,
      "zh-CN": `从下一回合起至战斗结束，每回合在敌人行动后损失 7 EP。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    Hard_Hit: false,
    epLoss: 0,
    ongoingEffects: [
      {
        amount: -7,
        duration: 6,
      },
    ],
  },
  {
    id: "EnemyAction_019",
    name: {
      en: `Plastic Litter`,
      "zh-CN": `塑料垃圾`,
    },
    description: {
      en: `Lose 8 EP after the enemy acts on each remaining turn, starting next turn.`,
      "zh-CN": `从下一回合起至战斗结束，每回合在敌人行动后损失 8 EP。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    Hard_Hit: false,
    epLoss: 0,
    ongoingEffects: [
      {
        amount: -8,
        duration: 6,
      },
    ],
  },
  {
    id: "EnemyAction_020",
    name: {
      en: `Tide-Pool Trampling`,
      "zh-CN": `踩踏潮池`,
    },
    description: {
      en: `Immediately lose 12 EP. Lose 4 EP after the enemy acts on each remaining turn, starting next turn.`,
      "zh-CN": `立即损失 12 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 4 EP。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    Hard_Hit: false,
    epLoss: 12,
    ongoingEffects: [
      {
        amount: -4,
        duration: 6,
      },
    ],
  },
  {
    id: "EnemyAction_021",
    name: {
      en: `Bucket Collectors`,
      "zh-CN": `提桶采集者`,
    },
    description: {
      en: `Immediately lose 16 EP. Lose 3 EP after the enemy acts on each remaining turn, starting next turn.`,
      "zh-CN": `立即损失 16 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 3 EP。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    Hard_Hit: false,
    epLoss: 16,
    ongoingEffects: [
      {
        amount: -3,
        duration: 6,
      },
    ],
  },
  {
    id: "EnemyAction_022",
    name: {
      en: `Sunscreen Wash off`,
      "zh-CN": `防晒产品冲入海水`,
    },
    description: {
      en: `Immediately lose 22 EP.`,
      "zh-CN": `立即损失 22 EP。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    Hard_Hit: false,
    epLoss: 22,
  },
  {
    id: "EnemyAction_023",
    name: {
      en: `Runoff Surge`,
      "zh-CN": `径流激增`,
    },
    description: {
      en: `Immediately lose 26 EP.`,
      "zh-CN": `立即损失 26 EP。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    Hard_Hit: false,
    epLoss: 26,
  },
  {
    id: "EnemyAction_024",
    name: {
      en: `Plastic Tide`,
      "zh-CN": `塑料潮`,
    },
    description: {
      en: `Immediately lose 30 EP.`,
      "zh-CN": `立即损失 30 EP。`,
    },
    environmentalDescription: {
      en: ``,
      "zh-CN": ``,
    },
    Hard_Hit: false,
    epLoss: 30,
  },
  {
    id: "EnemyAction_025",
    name: {
      en: `Cigarette Butt Litter`,
      "zh-CN": `烟蒂垃圾`,
    },
    description: {
      en: `Immediately lose 60 EP.`,
      "zh-CN": `立即损失 60 EP。`,
    },
    environmentalDescription: {
      en: `Discard cigarette butts along the coast, allowing their plastic filters and toxic chemicals to pollute the ocean and harm marine organisms.`,
      "zh-CN": `在海岸边随意丢弃烟蒂，使其中的塑料过滤嘴和有毒化学物质污染海洋，危害海洋生物。`,
    },
    Hard_Hit: true,
    epLoss: 60,
  },
  {
    id: "EnemyAction_026",
    name: {
      en: `Abandoned Fishing Gear`,
      "zh-CN": `遗弃渔具`,
    },
    description: {
      en: `Immediately lose 55 EP. Lose 3 EP after the enemy acts on each remaining turn, starting next turn.`,
      "zh-CN": `立即损失 55 EP。从下一回合起至战斗结束，每回合在敌人行动后损失 3 EP。`,
    },
    environmentalDescription: {
      en: `Leave fishing lines and nets in the ocean, where marine animals can become entangled, injured, or killed.`,
      "zh-CN": `将鱼线和渔网遗弃在海洋中，导致海洋动物被缠住、受伤或死亡。`,
    },
    Hard_Hit: true,
    epLoss: 55,
    ongoingEffects: [
      {
        amount: -3,
        duration: 6,
      },
    ],
  },
];

export const level3IntentIds = level3Intents.map((entry) => entry.id);
