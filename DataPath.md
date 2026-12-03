# 游戏数据路径

本文档记录当前原型中各项游戏数据的定义、编译入口和运行时设置位置。路径均相对于项目根目录。数值仍可能是临时占位参数，最终内容以代码和 `Stages.md` 的确认记录为准。

## 数据定义与配置

| 数据项 | 定义或设置文件 | 关键字段/说明 |
| --- | --- | --- |
| 领域数据类型 | `src/game/types/index.ts` | `CardDefinition`、`LevelConfig`、`EnemyIntent`、`GlobalModifiers`、`GameState` 等类型 |
| 卡牌数据 | `src/game/cards/definitions.ts` | `cards`；每张卡的编号、双语名称/描述、费用、行动/事件分类（`cardType`）、资源类别、效果和资料字段 |
| 卡牌费用 | `src/game/cards/placeholders.ts`、`level1.ts`、`level2.ts`、`level3.ts` | 各 `Card_###` 的 `cost` 字段；卡牌使用时由 `src/game/core/battle.ts` 校验并扣除 |
| 卡牌效果 | `src/game/cards/placeholders.ts`、`level1.ts`、`level2.ts`、`level3.ts` | 各卡的 `effects` 字段；效果执行由 `src/game/core/battle.ts` 分派 |
| 敌人行为数据 | `src/game/enemies/definitions.ts` | `enemyActions`，包含编号、双语描述、`epLoss` 和可选的 `modifierChanges` |
| 敌人行为结算 | `src/game/enemies/resolveEnemyAction.ts` | `resolveEnemyAction`，由 `endTurn` 调用 |
| 敌人候选池与重击回合 | `src/game/levels/level01.ts`、`level02.ts`、`level03.ts` | `enemyActionSequence`、`hardHitRounds`、`maxRounds`；意图的 `Hard_Hit` 在 enemies 定义中配置，EnemyIntentManager 生成不重复意图表，战斗状态保存 `enemy.intentSeed` 与 `enemy.intentSchedule` |
| 关卡数据 | `src/game/levels/level01.ts` | `level01`；关卡编号、轮数、胜利阈值、敌人、牌堆和初始手牌设置 |
| 全局默认效果 | `src/game/effects/GlobalEffectManager.ts` | `defaultModifiers`：每回合抽牌数、每回合能量、每回合 EP 变化的初值 |
| 全局效果修改规则 | `src/game/effects/GlobalEffectManager.ts` | `GlobalEffectManager.modify`；下限拒绝、上限 999 截断和原子性校验 |
| 界面展示文案 | `src/app/i18n.ts` | 菜单、按钮、规则、错误和战斗日志等英文/简体中文文案；不承载核心数值规则 |

## 初始值与回合规则的设置位置

| 游戏数据 | 当前原型设置 | 设置或执行文件 |
| --- | --- | --- |
| 初始 EP | 100 | `src/game/levels/level01.ts` 的 `initialEP`；`src/game/core/battle.ts` 的 `initializeBattle` 载入 |
| 初始手牌数 | 3 | `src/game/levels/level01.ts` 的 `initialHandSize`；初始化时从洗牌后的牌堆取出 |
| 第一回合额外正常抽牌 | 0 张 | `src/game/core/battle.ts` 的 `beginRound` 仅在 round > 1 时执行正常抽牌；首回合仍补充能量 |
| 后续每回合抽牌数 | 2 张 | 同上；`src/game/core/battle.ts` 的 `beginRound` 执行，卡牌可通过全局修正改变 |
| 每回合能量 | 3 点 | `src/game/effects/GlobalEffectManager.ts` 的 `defaultModifiers.energyGainedPerTurn`；`beginRound` 增加并限制上限 |
| 初始每回合 EP 变化 | 0 | `src/game/effects/GlobalEffectManager.ts` 的 `defaultModifiers.EPChangePerTurn`；`endTurn` 在敌人行动后结算 |
| 能量上限 | 999 | `src/game/core/battle.ts` 的 `beginRound` 和效果执行逻辑 |
| 手牌上限 | 99 | `src/game/core/battle.ts` 的 `draw` |
| 全局抽牌/能量下限 | 0 | `src/game/effects/GlobalEffectManager.ts` 的 `GlobalEffectManager.modify` |
| EP 变化下限 | -999 | `src/game/effects/GlobalEffectManager.ts` 的 `GlobalEffectManager.modify` |
| EP 归零失败 | EP 截断为 0 并立即失败 | `src/game/core/changeEP.ts` 的 `changeEP` |
| 最终胜利条件 | 完整结算后 EP ≥ 关卡阈值 | `src/game/core/battle.ts` 的 `endTurn`；阈值来自 `level01.EPThreshold` |

## 牌堆与随机数据

- 起始牌堆的卡牌编号和数量位于 `src/game/levels/level01.ts` 的 `startingDeck`。
- Card_001 为双堆耗尽时按缺少抽牌数生成的「另辟蹊径」，定义于 `src/game/cards/placeholders.ts`；不加入起始牌组，使用后立即增加3 EP并移出战斗。实例编号由 `GameState.nextCardInstanceId` 单调分配。
- 行动牌在全部效果结算后移入弃牌堆，同回合重新抽到可再次使用。
- 卡牌实例、初始抽取、抽牌、弃牌堆重洗位于 `src/game/core/battle.ts`。
- Fisher–Yates 洗牌函数为 `shuffle`，随机源可由调用方注入；类型定义位于 `src/game/types/index.ts` 的 `RandomSource`。

## 运行时组装关系

`src/game/core/battle.ts` 的 `initializeBattle` 读取关卡配置、卡牌定义和全局默认效果，组装 `GameState`。战斗进行中，卡牌效果通过 `GlobalEffectManager` 修改全局修正，敌人行动通过 `EnemyIntentManager` 读取关卡中的行为序列；React 界面从 `src/app/App.tsx` 读取状态并通过 `src/app/i18n.ts` 展示文案。


## 按关卡维护定义（2026-12-03）
卡牌配置位于src/game/cards/{placeholders,level1,level2,level3}.ts，敌人配置位于src/game/enemies下同名四文件。每文件按id升序，definitions.ts仅汇总索引。关卡编号列表直接由对应数组导出，levels/pools.ts统一引用。旧balance.ts、ocean.ts、incremental.ts不再存在。

两类配置的name、description、environmentalDescription均为双语字符串对象；敌人不再有displayName、context或空引用数组。引擎与战斗日志读取敌人id，界面读取name[language]；环境正文按双空行分段显示。effects、ongoingEffects、energyChange、modifierChanges等运行时字段保持原含义与数值。
