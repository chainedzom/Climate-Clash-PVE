import type { EnemyIntent } from "../types";

import { incrementalIntents } from "./incremental";
import { balanceIntents } from "./balance";

export const enemyActions: Record<string, EnemyIntent> = Object.fromEntries(
  [...incrementalIntents.map((intent) => [intent.id, intent] as const), ...balanceIntents.map((intent) => [intent.id, intent] as const), ...[20, 30, 40].map((epLoss, i) => {
    const id = `EnemyAction_00${i + 1}`;
    return [
      id,
      {
        Hard_Hit: false,
        id,
        name: id,
        description: {
          en: `Placeholder action: EP −${epLoss}`,
          "zh-CN": `占位行为：EP −${epLoss}`,
        },
        epLoss,
        environmentalDescription: [],
      },
    ];
  })],
);
