import { level1CardIds } from "../cards/level1";
import { level2CardIds } from "../cards/level2";
import { level3CardIds } from "../cards/level3";
import { level1IntentIds } from "../enemies/level1";
import { level2IntentIds } from "../enemies/level2";
import { level3IntentIds } from "../enemies/level3";

export const stagePools = {
  Level_01: { cardIds: level1CardIds, intentIds: level1IntentIds },
  Level_02: { cardIds: level2CardIds, intentIds: level2IntentIds },
  Level_03: { cardIds: level3CardIds, intentIds: level3IntentIds },
};
