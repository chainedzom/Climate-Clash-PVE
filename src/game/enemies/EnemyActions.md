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


## 当前随机意图机制（2026-12-02）
本节取代上文关于可玩关卡顺序循环和未开放的历史描述。第1–3关已开放，均使用各关候选池按种子不放回抽取。

| 关卡 | 普通池 | 重击池 | 重击回合 | 最大回合 |
| --- | --- | --- | --- | --- |
| Level_01 | 004–008 | 009–010 | 5 | 5 |
| Level_02 | 011–015 | 016–017 | 4 | 5 |
| Level_03 | 018–022 | 023–024 | 1、2 | 7 |

编号均为 EnemyAction_ 前缀。Hard_Hit 是 EnemyIntent 必填布尔字段，旧001–003也显式标为false，且不加入可玩关卡池。Cool an Empty House 保留015编号、名称和效果；文档中的 Cool an Empty Toss 是笔误，不创建025。

EnemyIntentManager 的 generateIntentSchedule 校验配置并用独立的32位种子生成器，每回合从所属池剩余项中等概率抽一个并移除。生成恰好maxRounds项；池不足时拒绝初始化，不回收、不跨池补抽。种子与意图表保存在战斗状态，预览只读且不推进随机源，resolveEnemyAction执行同一表的当前项。玩家抽牌不影响本场意图顺序。

hardHitRounds 保存在各关 level01.ts、level02.ts、level03.ts。最后一回合的next返回undefined，界面显示无；结束后不预览下一项。原即时/持续效果不变，持续效果仍从下一回合开始，战斗结束后不补算。旧无hardHitRounds配置的顺序策略仅用于隔离规则的测试兼容。


## 第一关数值表（2026-12-03）
E01–E07依次对应EnemyAction_004–010；即时损失为0、0、12、15、25、55、60 EP，持续每回合变化为-6、-7、-3、-3、0、0、0 EP。持续组件配置4次，从下一回合敌人行动后结算至本关结束，不补发。004–008为普通，009–010为重击，保持前四回合普通不放回抽取、第五回合重击。现行逐实例结算及归零立即失败规则不变。


## 校园意图背景正文（2026-12-03）
EnemyAction_005–008 的 context 已采用用户提供的独自驾车通勤、快时尚、垃圾分类污染及闲置设备耗能英文说明，并提供简体中文译文。每种语言使用一个完整段落；数值效果 description 保持原样。


## 城市意图背景正文（2026-12-03）
EnemyAction_011–015 的 context 已应用用户提供的车辆空转、丢弃食物、喷灌浪费、一次性用品及空屋制冷英文正文，并同步简体中文译文。每种语言使用一个完整段落；description 数值效果及其执行不变。


## 海洋意图环境正文（2026-12-03）
EnemyAction_018–022沿用已有environmentalDescription展示位置，替换为用户提供的5段英文正文，并补齐简体中文译文。数值description、重击配置及执行规则不变。报告年份、事件描述及25%数字按用户原文录入，本次未独立核验或新增来源链接。


## 提案剩余详细正文（2026-12-03）
EnemyAction_004、009、010的context及016、017、023、024的environmentalDescription已补写英中双语详细正文，沿用用户近期两句式环境说明风格。009按提案改为份量、口味及重复菜单导致的食堂食物浪费；其余分别说明热水消耗、停车建设与驾车需求、公交削减、地面硬化、暴雨径流及沿海塑料积聚。无新增统计数字、具体案例或来源链接；数值description和执行不变。


## 当前字段迁移说明（2026-12-03）
全部旧environmentalDescription正文已按用户要求移除，包括016–024；未转存至context。原references空数组改名为environmentalDescription，沿用EducationalReference[]类型；context正文保留，界面不再拼接已删除的旧环境正文。此前各节的旧字段说明由本节取代，意图数值及执行不变。


## 第三关当前数值表（2026-12-03）
本节取代上文第三关旧数值及分类：E01–E09依次对应EnemyAction_018–026。普通池018–024共7项，重击池025–026共2项；前两回合从重击池不放回随机分配，第3–7回合从普通池不放回抽5项。仅应用附件数值，不采用附件固定重击顺序或合并持续结算规则。新增025–026分别为Cigarette Butt Litter / 烟蒂垃圾与Abandoned Fishing Gear / 遗弃渔具；context保存用户英文原文及简体中文译文，内部name继续保留编号。持续污染从下一回合末起至第7回合结束，配置6次，结束不补发，逐实例归零立即失败。

| 文档编号 | 代码编号 | 分类 | 即时损失EP | 后续每回合损失EP |
| --- | --- | --- | --- | --- |
| E01 | EnemyAction_018 | 普通 | 0 | 7 |
| E02 | EnemyAction_019 | 普通 | 0 | 8 |
| E03 | EnemyAction_020 | 普通 | 12 | 4 |
| E04 | EnemyAction_021 | 普通 | 16 | 3 |
| E05 | EnemyAction_022 | 普通 | 22 | 0 |
| E06 | EnemyAction_023 | 普通 | 26 | 0 |
| E07 | EnemyAction_024 | 普通 | 30 | 0 |
| E08 | EnemyAction_025 | 重击 | 60 | 0 |
| E09 | EnemyAction_026 | 重击 | 55 | 3 |


## 海洋新增意图正文（2026-12-03）
EnemyAction_025、026按顺序采用Cigarette Butt Litter / 烟蒂垃圾、Abandoned Fishing Gear / 遗弃渔具。英中双语正文存于context，每种语言一个完整段落，沿用名称、数值效果、背景正文的展示顺序；epLoss、持续污染、重击分类及意图调度不变。
