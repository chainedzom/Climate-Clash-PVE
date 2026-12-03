# 当前卡牌设计

更新日期：2026-12-03。持续效果时机按2026-12-03最新规则更新，持续次数及数值保持配置值。表中效果根据effects字段记录；现有description与effects不一致的文案不在本次重构中擅自修正。

## 配置结构

卡牌按编号排序，定义在cards/placeholders.ts、level1.ts、level2.ts、level3.ts；definitions.ts仅组装cards索引。固定字段顺序为id、name、description、environmentalDescription、cardType、resourceCategory、cost、effects，按需追加removeAfterUse。双语字段均为LocalizedText，en和zh-CN分别换行并使用反引号，效果配置保留可执行的type判别字段。无效果的可选字段省略，不删除引擎使用的字段。

所有可玩关卡初始3张，首回合不额外抽牌，第二回合起基础抽2张、能量3点。行动牌全部效果结算后弃置，重新抽到可复用；事件牌进入效果区，持续效果独立计时，打出时立即生效并于当回合敌人行动后开始结算；Card_001结算后移出本场战斗。空堆重洗、双堆耗尽生成Card_001、99张手牌上限和逐实例归零立即失败规则不变。

## 通用及保留占位牌

来源：src/game/cards/placeholders.ts。Card_001仅作空堆生成牌，Card_002–005保留用于原型测试，均不加入起始牌池。

| ID | English name | 中文卡名 | 类型 | 费用 | 当前可执行效果 |
| --- | --- | --- | --- | --- | --- |
| Card_001 | Find Another Way | 另辟蹊径 | 事件牌 | 0 | 立即EP +5；结算后移出战斗。 |
| Card_002 | Card_002 | Card_002 | 行动牌 / energy | 2 | 永久全局修正：energyGainedPerTurn +1。 |
| Card_003 | Card_003 | Card_003 | 行动牌 / water | 1 | 1回合后开始时EP +20。 |
| Card_004 | Card_004 | Card_004 | 行动牌 / materials | 0 | 立即能量 +2；立即抽1张。 |
| Card_005 | Card_005 | Card_005 | 事件牌 | 3 | 永久全局修正：cardsDrawnPerTurn +1、EPChangePerTurn +5。 |

## Level 1 / 校园

来源：src/game/cards/level1.ts。本关起始牌各一张。

| ID | English name | 中文卡名 | 类型 | 费用 | 当前可执行效果 |
| --- | --- | --- | --- | --- | --- |
| Card_006 | Resident Hall Competition | 宿舍竞赛 | 事件牌 | 3 | 立即EP +8；本回合起敌人行动后EP +9，持续4次（战斗结束不补发）。 |
| Card_007 | Label Trash | 标注垃圾分类 | 事件牌 | 1 | 本回合起敌人行动后EP +4，持续4次（战斗结束不补发）。 |
| Card_008 | Reduce Plate Waste | 减少餐盘浪费 | 行动牌 / food | 2 | 立即EP +18。 |
| Card_009 | Trade Showerheads | 更换淋浴喷头 | 行动牌 / water | 2 | 立即EP +20。 |
| Card_010 | Walk to Class | 步行上课 | 行动牌 / energy | 3 | 立即EP +27。 |
| Card_011 | Green Infrastructure | 绿色基础设施 | 行动牌 / energy | 3 | 立即EP +30。 |
| Card_012 | Electrify Buses | 公交电动化 | 行动牌 / air | 2 | 立即EP +10；本回合起敌人行动后EP +3，持续4次（战斗结束不补发）。 |
| Card_027 | Print Cookbooks | 印制食谱 | 行动牌 / food | 1 | 立即抽2张。 |

## Level 2 / 城市

来源：src/game/cards/level2.ts。本关起始牌各一张。

| ID | English name | 中文卡名 | 类型 | 费用 | 当前可执行效果 |
| --- | --- | --- | --- | --- | --- |
| Card_013 | Share the Ride | 拼车出行 | 事件牌 | 3 | 本回合起敌人行动后EP +10，持续5次（战斗结束不补发）。 |
| Card_014 | Rescue Surplus Food | 救助剩余食物 | 事件牌 | 1 | 本回合起敌人行动后EP +3，持续5次（战斗结束不补发）。 |
| Card_015 | Water Wisely | 合理用水 | 行动牌 / water | 3 | 立即EP +30。 |
| Card_016 | Choose Reusables | 选择可重复使用物品 | 行动牌 / materials | 3 | 立即EP +32。 |
| Card_017 | Save Energy Before the City | 从家庭开始节能 | 行动牌 / energy | 3 | 立即EP +18。本回合起敌人行动后EP +4，持续5次（战斗结束不补发）。 |
| Card_018 | Connect the City | 连接城市 | 行动牌 / energy | 3 | 立即EP +20。本回合起敌人行动后EP +3，持续5次（战斗结束不补发）。 |
| Card_019 | Streets Soak Up Rain | 让街道吸收雨水 | 行动牌 / water | 1 | 立即EP +7。立即抽1张。 |

第二关仅保留Card_013–019，各一张；Card_031–033已按用户要求删除。

## Level 3 / 海洋

来源：src/game/cards/level3.ts。本关起始牌各一张。

| ID | English name | 中文卡名 | 类型 | 费用 | 当前可执行效果 |
| --- | --- | --- | --- | --- | --- |
| Card_020 | Before the Rain | 雨前清理 | 事件牌 | 3 | 本回合起敌人行动后EP +11，持续6次（战斗结束不补发）。 |
| Card_021 | Ditch Disposables | 告别一次性用品 | 事件牌 | 1 | 本回合起敌人行动后EP +4，持续6次（战斗结束不补发）。 |
| Card_022 | Watch Your Step | 留意脚下 | 行动牌 / wildlife | 2 | 立即EP +22。 |
| Card_023 | Look, Don't Collect | 观察而不采集 | 行动牌 / wildlife | 1 | 立即EP +11。 |
| Card_024 | Sun Short | 穿衣防晒 | 事件牌 | 2 | 本回合起敌人行动后EP +6，持续6次（战斗结束不补发）；立即EP +6。 |
| Card_025 | Stormwater Treatment Network | 雨水处理网络 | 行动牌 / water | 4 | 立即EP +60。 |
| Card_026 | Tide-Pool Protection | 潮池保护 | 行动牌 / wildlife | 3 | 立即EP +20；立即抽2张。 |
| Card_028 | Choose Mineral Sunscreen | 选择矿物防晒霜 | 行动牌 / ocean | 3 | 立即EP +18；本回合起敌人行动后EP +5，持续6次（战斗结束不补发）。 |
| Card_029 | Beach Cleanup | 海滩清理 | 事件牌 | 2 | 本回合起敌人行动后EP +8，持续6次（战斗结束不补发）。 |
| Card_030 | Wash Cars Responsibly | 负责任地洗车 | 行动牌 / water | 1 | 立即抽2张；立即EP +6。 |

双语环境正文完整保存在各关卡定义的environmentalDescription；没有正文时为双语空字符串。不得将正文或效果在本说明中视为独立的第二份配置。

## 卡牌ongoing当回合生效（2026-12-03）
全部现有ongoing卡牌组件均为EP：打出后startRound为当前回合，立即计入每回合变化显示，第一次收益仍在本回合敌人行动后结算，不在打出瞬间重复发放。amount与duration保持原值，第一次结算占一次持续次数，到期移除；末回合可结算当回合收益，结束不补发。敌人持续效果继续从下一回合生效。description已删除指定延后生效短语及同义文案；既有其他英中数值不一致沿用用户现有内容，表中以effects为准。

## 行动牌自然资源分类（2026-12-03）
按environmentalDescription中的主要资源分配一个类别：食物浪费与食谱归food，节水及径流/废水管理归water，重复用品归materials，潮池生物保护归wildlife，减少防晒成分对海洋影响归ocean；公交电动化侧重空气质量归air，步行、公共交通衔接、家庭节电和太阳能基础设施归energy。多资源牌选取其一；事件牌保持null，无环境正文的旧占位牌保留原分类。分类仅用于展示，不改变费用或执行效果。
