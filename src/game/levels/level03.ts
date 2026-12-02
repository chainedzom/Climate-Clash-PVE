import type { LevelConfig } from "../types";
import { stagePools } from "./pools";

// User-approved temporary Level 1 parameters; Ocean uses its own content pools.
export const level03: LevelConfig = {
  id: "Level_03",
  name: "Level 03",
  description: {
    en: "Numbered placeholder level. All values are for testing only.",
    "zh-CN": "编号占位测试关卡，所有数值仅供验证。",
  },
  maxRounds: 5,
  EPThreshold: 100,
  enemyId: "Enemy_001",
  enemyActionSequence: stagePools.Level_03.intentIds,
  sequenceEnd: "loop",
  startingDeck: stagePools.Level_03.cardIds,
  initialHandSize: 3,
  initialEP: 100,
};
