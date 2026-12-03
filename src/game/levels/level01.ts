import { level1CardIds } from "../cards/level1";
import { level1IntentIds } from "../enemies/level1";
import type { LevelConfig } from "../types";
export const level01: LevelConfig = {
  id: "Level_01",
  name: "Level 01",
  description: {
    en: "Numbered placeholder level. All values are for testing only.",
    "zh-CN": "编号占位测试关卡，所有数值仅供验证。",
  },
  maxRounds: 5,
  hardHitRounds: [5],
  EPThreshold: 100,
  enemyId: "Enemy_001",
  enemyActionSequence: level1IntentIds,
  sequenceEnd: "loop",
  startingDeck: level1CardIds,
  initialHandSize: 3,
  initialEP: 100,
};
