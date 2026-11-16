import type { EnemyIntent } from "../types";

export const enemyActions: Record<string, EnemyIntent> = Object.fromEntries(
  [20, 30, 40].map((epLoss, i) => {
    const id = `EnemyAction_00${i + 1}`;
    return [
      id,
      {
        id,
        name: id,
        description: {
          en: `Placeholder action: EP −${epLoss}`,
          "zh-CN": `占位行为：EP −${epLoss}`,
        },
        epLoss,
        references: [],
      },
    ];
  }),
);
