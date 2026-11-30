import { campusCardIds, cityCardIds } from "../cards/balance";
import { campusIntentIds, cityIntentIds } from "../enemies/balance";

import { oceanCardIds } from "../cards/ocean";
import { oceanIntentIds } from "../enemies/incremental";

// City and Ocean have content only; no invented round count, threshold, or unlock changes.
export const stagePools = {
  Level_01: { cardIds: campusCardIds, intentIds: campusIntentIds },
  Level_02: { cardIds: cityCardIds, intentIds: cityIntentIds },
  Level_03: { cardIds: oceanCardIds, intentIds: oceanIntentIds },
};
