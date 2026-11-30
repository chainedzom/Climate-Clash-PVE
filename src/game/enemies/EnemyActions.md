# 敌人意图与行为

## 当前行为

| 行动编号 | 效果 |
| --- | --- |
| `EnemyAction_001` | 玩家 EP 减少 20 |
| `EnemyAction_002` | 玩家 EP 减少 30 |
| `EnemyAction_003` | 玩家 EP 减少 40 |

表中的数值均为原型占位。关卡通过 `enemyActionSequence` 指定行动顺序，通过 `sequenceEnd` 指定序列结束后循环或停止。Level 01 按表中顺序循环。

行动还可配置 `modifierChanges`，调整每回合抽牌数、能量获得量或 EP 变化量。当前三个占位行动均未配置这项效果。行动先结算 EP 损失并推进意图索引。玩家若已归零失败，回合在此结束。否则先应用行动的全局修正，再由战斗引擎结算每回合 EP 变化。

## 候选行为（待开发）

| 候选行为 | 待确认规则 |
| --- | --- |
| 禁用玩家手牌中的部分卡牌 | 目标数量、选择方式、禁用时长与恢复时机。 |
| 摧毁玩家手牌中的部分卡牌 | 目标数量、选择方式，以及销毁后是否在本场战斗中永久移除。 |
| 从玩家抽牌堆移除卡牌 | 目标数量、选择方式及移除后的去向。 |
| 向玩家抽牌堆加入卡牌 | 卡牌来源、数量及插入位置。 |
| 移除玩家产生的全局效果 | 可移除范围、目标选择方式，以及如何撤销该来源的数值贡献并同步效果区。 |

## 代码入口

- [definitions.ts](./definitions.ts) 保存行动编号、双语描述和效果配置。
- [EnemyIntentManager.ts](./EnemyIntentManager.ts) 按关卡序列查找当前意图、预览下一意图并计算下一索引。
- [resolveEnemyAction.ts](./resolveEnemyAction.ts) 在回合结束时结算当前行动。

## 当前 Campus / City 意图（2026-11-23）
- 原 EnemyAction_001–003 保留用于旧原型兼容，不再进入 Campus 的行动序列。
- Campus：EnemyAction_004–010 分别对应 30 Minute Shower、Solo Car Commute、Fast Fashion Haul、Contaminate Trash、Leave Electronics Plugged/Running、Ruin Dining Halls、Construct Parking。
- City：EnemyAction_011–015 分别对应 Idle Away、Food to the Trashcan、Sprinkler Spill、Use Once Throw、Cool an Empty House；仅注册数据，关卡继续未开放。
- 具体数值和双语描述在 balance.ts。每回合仍仅按现有顺序选择一个意图；新持续损失由 GlobalEffectManager 按独立实例在后续回合的敌人行动后结算。Cool an Empty House 扣除即时能量并截断到 0，不修改每回合能量属性。

## City / Ocean 新增意图（2026-11-29）

定义位于 `incremental.ts`，沿用顺序选择机制，不新增 Big 意图权重或稀有度规则。所有持续效果从执行后的下一回合开始，EP 仍在敌人行动后结算。

| ID | English name | 中文名 | 效果 |
| --- | --- | --- | --- |
| EnemyAction_016 | Cut Transit Service | 削减公交服务 | 未来 3 回合正常补充能量后扣 1 能量（最低 0），敌人行动后扣 6 EP；最多扣 3 能量、18 EP。 |
| EnemyAction_017 | Pave Over Green Space | 铺平绿地 | 立即扣 8 EP，未来 3 回合各扣 6 EP，最多扣 26 EP。 |
| EnemyAction_018 | Oily Runoff | 含油径流 | 立即扣 10 EP。 |
| EnemyAction_019 | Plastic Litter | 塑料垃圾 | 未来 3 回合各扣 5 EP，最多扣 15 EP。 |
| EnemyAction_020 | Tide-Pool Trampling | 踩踏潮池 | 立即扣 9 EP。 |
| EnemyAction_021 | Bucket Collectors | 提桶采集者 | 立即扣 10 EP。 |
| EnemyAction_022 | Sunscreen Wash off | 防晒产品冲入海水 | 立即扣 7 EP。 |
| EnemyAction_023 | Runoff Surge | 径流激增 | 立即扣 14 EP，未来 2 回合各扣 6 EP，最多扣 26 EP。 |
| EnemyAction_024 | Plastic Tide | 塑料潮 | 未来 4 回合各扣 7 EP，最多扣 28 EP。 |

016–017 加入 City，018–024 加入 Ocean；两个关卡保持未开放，旧定义保留。
