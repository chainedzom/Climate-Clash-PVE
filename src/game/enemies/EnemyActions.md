# 敌人意图与行为

更新日期：2026-12-03。定义分为enemies/placeholders.ts、level1.ts、level2.ts、level3.ts，每个文件按id升序；definitions.ts仅组装enemyActions索引。

统一字段顺序为id、name、description、environmentalDescription、Hard_Hit、epLoss，再按需添加energyChange、ongoingEffects、modifierChanges。name、description、environmentalDescription均为LocalizedText；displayName已合入name，重复编号name删除，context正文逐段以空行连接后迁入environmentalDescription，空引用数组及EducationalReference类型已删除。内部标识与战斗日志始终使用id，不使用翻译名称。

## 当前定义

| 文件 | ID | English name | 中文名 | 重击 | 即时EP损失 | 其他效果 |
| --- | --- | --- | --- | --- | --- | --- |
| placeholders.ts | EnemyAction_001 | EnemyAction_001 | EnemyAction_001 | 否 | 20 | 无 |
| placeholders.ts | EnemyAction_002 | EnemyAction_002 | EnemyAction_002 | 否 | 30 | 无 |
| placeholders.ts | EnemyAction_003 | EnemyAction_003 | EnemyAction_003 | 否 | 40 | 无 |
| level1.ts | EnemyAction_004 | 30 Minute Shower | 淋浴三十分钟 | 否 | 0 | 下一回合起敌人行动后EP -6，持续4次 |
| level1.ts | EnemyAction_005 | Solo Car Commute | 独自驾车通勤 | 否 | 0 | 下一回合起敌人行动后EP -7，持续4次 |
| level1.ts | EnemyAction_006 | Fast Fashion Haul | 大量购买快时尚 | 否 | 12 | 下一回合起敌人行动后EP -3，持续4次 |
| level1.ts | EnemyAction_007 | Contaminate Trash | 污染垃圾分类 | 否 | 15 | 下一回合起敌人行动后EP -3，持续4次 |
| level1.ts | EnemyAction_008 | Leave Electronics Plugged/Running | 电器持续通电运行 | 否 | 25 | 无 |
| level1.ts | EnemyAction_009 | Ruin Dining Halls | 破坏食堂 | 是 | 55 | 无 |
| level1.ts | EnemyAction_010 | Construct Parking | 修建停车场 | 是 | 60 | 无 |
| level2.ts | EnemyAction_011 | Idle Away | 车辆空转 | 否 | 0 | 下一回合起EP -8，持续4次 |
| level2.ts | EnemyAction_012 | Food to the Trashcan | 食物扔进垃圾桶 | 否 | 15 | 下一回合起EP -4，持续4次 |
| level2.ts | EnemyAction_013 | Sprinkler Spill | 喷灌浪费 | 否 | 22 | 无 |
| level2.ts | EnemyAction_014 | Use Once Throw | 用完即扔 | 否 | 26 | 无 |
| level2.ts | EnemyAction_015 | Cool an Empty House | 给空屋制冷 | 否 | 30 | 无 |
| level2.ts | EnemyAction_016 | Cut Transit Service | 削减公交服务 | 是 | 60 | 无 |
| level2.ts | EnemyAction_017 | Pave Over Green Space | 铺平绿地 | 是 | 56 | 下一回合起EP -4，持续4次 |
| level3.ts | EnemyAction_018 | Oily Runoff | 含油径流 | 否 | 0 | 下一回合起敌人行动后EP -7，持续6次 |
| level3.ts | EnemyAction_019 | Plastic Litter | 塑料垃圾 | 否 | 0 | 下一回合起敌人行动后EP -8，持续6次 |
| level3.ts | EnemyAction_020 | Tide-Pool Trampling | 踩踏潮池 | 否 | 12 | 下一回合起敌人行动后EP -4，持续6次 |
| level3.ts | EnemyAction_021 | Bucket Collectors | 提桶采集者 | 否 | 16 | 下一回合起敌人行动后EP -3，持续6次 |
| level3.ts | EnemyAction_022 | Sunscreen Wash off | 防晒产品冲入海水 | 否 | 22 | 无 |
| level3.ts | EnemyAction_023 | Runoff Surge | 径流激增 | 否 | 26 | 无 |
| level3.ts | EnemyAction_024 | Plastic Tide | 塑料潮 | 否 | 30 | 无 |
| level3.ts | EnemyAction_025 | Cigarette Butt Litter | 烟蒂垃圾 | 是 | 60 | 无 |
| level3.ts | EnemyAction_026 | Abandoned Fishing Gear | 遗弃渔具 | 是 | 55 | 下一回合起敌人行动后EP -3，持续6次 |

## 执行与调度

EnemyIntentManager使用关卡候选池、hardHitRounds与种子生成不放回意图表。第一关第5回合、第三关第1和2回合重击；第二关第3回合从016–017抽1个重击，其余回合从011–015不放回抽4个普通意图；第三关从7个普通意图抽5项。当前与下一意图、执行共用同一张表。resolveEnemyAction先结算即时EP并检查归零，再注册持续组件与全局修正。持续组件从下一回合起结算，战斗结束后不补发；能量变化最低截断为0。界面显示双语名称、数值效果、环境正文、下一意图；环境正文按空行分段。

## 候选行为（待开发）

| 候选行为 | 待确认规则 |
| --- | --- |
| 禁用玩家手牌中的部分卡牌 | 目标数量、选择方式、禁用时长与恢复时机。 |
| 摧毁玩家手牌中的部分卡牌 | 目标数量、选择方式，以及销毁后是否在本场战斗中永久移除。 |
| 从玩家抽牌堆移除卡牌 | 目标数量、选择方式及移除后的去向。 |
| 向玩家抽牌堆加入卡牌 | 卡牌来源、数量及插入位置。 |
| 移除玩家产生的全局效果 | 可移除范围、目标选择方式，以及如何撤销该来源的数值贡献并同步效果区。 |


## 第二关PDF设计对照（2026-12-03）
City的7个attacker主题已对应EnemyAction_011–017；按附件补齐016「削减公交服务」与017「铺平绿地」的双语环境正文。EnemyAction_027–028已按用户要求删除；第二关依最新数值设计将016–017设为重击，保留第3回合重击安排。
