import type { LevelConfig } from "../types";
import { stagePools } from "./pools";

// City draws one heavy intent on round three and four normal intents without replacement.
export const level02: LevelConfig = {
  id: "Level_02",
  name: "Level 02",
  description: {
    en: "Numbered placeholder level. All values are for testing only.",
    "zh-CN": "编号占位测试关卡，所有数值仅供验证。",
  },
  maxRounds: 5,
  hardHitRounds: [3],
  EPThreshold: 100,
  enemyId: "Enemy_001",
  enemyActionSequence: stagePools.Level_02.intentIds,
  sequenceEnd: "loop",
  startingDeck: stagePools.Level_02.cardIds,
  initialHandSize: 3,
  initialEP: 100,
};
