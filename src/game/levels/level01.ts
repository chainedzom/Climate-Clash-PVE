import type { LevelConfig } from "../types";
export const level01: LevelConfig = {
  id: "Level_01",
  name: "Level 01",
  description: {
    en: "Numbered placeholder level. All values are for testing only.",
    "zh-CN": "编号占位测试关卡，所有数值仅供验证。",
  },
  maxRounds: 5,
  EPThreshold: 100,
  enemyId: "Enemy_001",
  enemyActionSequence: [
    "EnemyAction_001",
    "EnemyAction_002",
    "EnemyAction_003",
  ],
  sequenceEnd: "loop",
  startingDeck: [
    "Card_001",
    "Card_002",
    "Card_003",
    "Card_004",
    "Card_005",
    "Card_001",
    "Card_003",
    "Card_004",
  ],
  initialHandSize: 3,
  initialEP: 100,
};
