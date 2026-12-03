# 当前卡牌设计

更新日期：2026-12-03。以 `balance.ts`、`ocean.ts`、`definitions.ts` 的当前实现为准；修改代码设计后需同步本文件。

## 通用规则

- 卡牌 `environmentalDescription` 现为双语补充描述对象 `{ en: "...", "zh-CN": "..." }`，不再保存引用材料数组或生成链接。手牌及抽/弃牌堆详情在原引用位置按界面语言显示，沿用原小字号；当前30张卡牌使用该结构；已有补充描述予以保留，其余待提供正文。旧 environmentalDescription 背景字段已删除，本字段由原 references 改名而来；description 数值效果保持不变。敌人原引用空数组也已同名重命名。

- 所有关卡初始手牌三张，第一回合不额外抽牌；第二回合起基础抽牌数为2。行动牌结算前离开手牌，全部效果结算后移入弃牌堆；同回合重新抽到可再次使用。事件牌进入效果区；Card_001 使用后移出本场战斗。
- Campus / City / Ocean 牌池内的事件牌从打出后的下一回合开始，在敌人行动后结算持续 EP；各实例独立计时、可以叠加，到期移除。战斗结束后不会补发未触发的收益。
- 新行动牌的资源类别暂统一为 `energy`，等待人工复核；事件牌无资源子分类。此分类不决定效果行为。
- 表中费用为使用所需能量；持续效果所列总收益为全部触发时的最大值，不是打出时立即获得的收益。

## Campus / 校园（当前战斗牌组）

来源：`balance.ts`。共 8 张，每张各一张。P01–P07 对应 Card_006–012，P08 对应 Card_027（Print Cookbooks / 印制食谱）。持续效果配置4次，覆盖五回合战斗中从下一回合起的全部剩余回合，不补发剩余次数。

| 代码卡牌 ID | English name | 中文卡名 | 类型 | 能量费用 | 当前效果 |
| --- | --- | --- | --- | --- | --- |
| `Card_006` | Resident Hall Competition | 宿舍竞赛 | 事件牌 | 3 | 从下一回合起至战斗结束，每回合在敌人行动后获得 12 EP。 |
| `Card_007` | Label Trash | 标注垃圾分类 | 事件牌 | 1 | 从下一回合起至战斗结束，每回合在敌人行动后获得 4 EP。 |
| `Card_008` | Reduce Plate Waste | 减少餐盘浪费 | 行动牌 | 2 | 立即获得 18 EP。 |
| `Card_009` | Trade Showerheads | 更换淋浴喷头 | 行动牌 | 2 | 立即获得 20 EP。 |
| `Card_010` | Walk to Class | 步行上课 | 行动牌 | 3 | 立即获得 27 EP。 |
| `Card_011` | Green Infrastructure | 绿色基础设施 | 行动牌 | 3 | 立即获得 30 EP。 |
| `Card_012` | Electrify Buses | 公交电动化 | 行动牌 | 2 | 立即获得 10 EP。从下一回合起至战斗结束，每回合在敌人行动后获得 3 EP。 |

| `Card_027` | Print Cookbooks | 印制食谱 | 行动牌 | 1 | 立即抽2张牌，沿用现行抽弃牌规则。 |

## City / 城市（当前战斗牌组）

来源：`balance.ts`。共 7 张，牌池独立于 Campus；Level 2 已开放，每张起始牌各一张。暂用 Level 1 测试参数，不代表最终平衡。

| 代码卡牌 ID | English name | 中文卡名 | 类型 | 能量费用 | 当前效果 |
| --- | --- | --- | --- | --- | --- |
| `Card_013` | Share the Ride | 拼车出行 | 行动牌 | 1 | 立即获得 7 EP。 |
| `Card_014` | Rescue Surplus Food | 救助剩余食物 | 行动牌 | 2 | 立即获得 12 EP。 |
| `Card_015` | Water Wisely | 合理用水 | 行动牌 | 1 | 立即获得 8 EP。 |
| `Card_016` | Choose Reusables | 选择可重复使用物品 | 行动牌 | 0 | 立即获得 4 EP。 |
| `Card_017` | Save Energy Before the City | 从家庭开始节能 | 行动牌 | 1 | 立即获得 8 EP。 |
| `Card_018` | Connect the City | 连接城市 | 事件牌 | 3 | 从下一回合起，连续 4 回合在敌人行动后获得 7 EP；最多共 28 EP。 |
| `Card_019` | Streets Soak Up Rain | 让街道吸收雨水 | 事件牌 | 3 | 从下一回合起，连续 3 回合在敌人行动后获得 8 EP；最多共 24 EP。 |

## Ocean / 海洋（当前战斗牌组）

来源：`ocean.ts`。10张各一张，独立牌池 `stagePools.Level_03`。P01–P07对应Card_020–026，P08–P10对应Card_028–030。初始三张；7回合、阈值100。持续组件配置6次，覆盖下一回合末至战斗结束的全部剩余回合，结束不补发。新增卡名称及environmentalDescription已按用户提供的海洋设计填入英中双语，数值description已按现有效果补齐双语说明；旧卡保留名称及环境正文。

| 代码卡牌 ID | English name | 中文卡名 | 类型 | 能量费用 | 当前效果 |
| --- | --- | --- | --- | --- | --- |
| Card_020 | Before the Rain | 雨前清理 | 事件牌 | 3 | 从下一回合末起至战斗结束每回合获得8 EP（配置6次）。 |
| Card_021 | Ditch Disposables | 告别一次性用品 | 事件牌 | 1 | 从下一回合末起至战斗结束每回合获得3 EP（配置6次）。 |
| Card_022 | Watch Your Step | 留意脚下 | 行动牌 / energy | 2 | 立即获得22 EP。 |
| Card_023 | Look, Don't Collect | 观察而不采集 | 行动牌 / energy | 3 | 立即获得30 EP。 |
| Card_024 | Sun Short | 穿衣防晒 | 行动牌 / energy | 3 | 立即获得31 EP。 |
| Card_025 | Stormwater Treatment Network | 雨水处理网络 | 行动牌 / energy | 3 | 立即获得33 EP。 |
| Card_026 | Tide-Pool Protection | 潮池保护 | 行动牌 / energy | 3 | 立即获得34 EP。 |
| Card_028 | Choose Mineral Sunscreen | 选择矿物防晒霜 | 行动牌 / energy | 3 | 立即获得17 EP；从下一回合末起至战斗结束每回合获得3 EP（配置6次）。 |
| Card_029 | Beach Cleanup | 海滩清理 | 行动牌 / energy | 1 | 立即获得10 EP；立即抽1张牌。 |
| Card_030 | Wash Cars Responsibly | 负责任地洗车 | 行动牌 / energy | 1 | 立即抽2张牌。 |

额外抽牌沿用正常抽牌、弃牌重洗和手牌上限规则，不替代正常抽牌；抽牌堆空时将全部弃牌洗入后继续抽；两堆均空时，按缺少数量获得 Card_001。手牌已满时不生成、不补发。所有定时收益仅在战斗尚未结束时按时触发，不在最后回合后补发。卡牌的双语环境背景说明保存在 `environmentalDescription`，选中卡牌详情可查看。

## 通用生成牌（不加入关卡起始牌池）

来源：`definitions.ts`。所有关卡的正常抽牌、即时抽牌和持续额外抽牌共用空堆补偿；每缺少一次抽牌生成一个独立实例加入手牌，受99张手牌上限约束。

| 代码卡牌 ID | English name | 中文卡名 | 类型 | 能量费用 | 当前效果 |
| --- | --- | --- | --- | --- | --- |
| `Card_001` | Find Another Way | 另辟蹊径 | 事件牌 | 0 | 使用时立即增加3 EP，无持续时间；结算后移出本场战斗，不进入弃牌堆或效果区。 |

当前双语环境正文见 definitions.ts 的 environmentalDescription；旧短背景已删除。

本定义替代原「Awareness campaign for food waste / 进行减少食物浪费的宣传活动」；原持续EP效果及文献链接不再属于当前 Card_001。图片使用统一占位图。

## 保留的旧原型卡牌（不在当前 Campus / City / Ocean 牌池）

来源：`definitions.ts`。保留 Card_002–005 定义、编号及图片路径，用于兼容旧原型；其效果不采用新事件牌的有限持续回合规则。编号占位牌在代码中的英文和中文名称相同，以下如实保留。

| 代码卡牌 ID | English name | 中文卡名 | 类型 | 能量费用 | 当前效果 |
| --- | --- | --- | --- | --- | --- |
| `Card_002` | Card_002 | Card_002 | 行动牌 | 2 | 全局每回合能量补充 +1；从下一回合开始影响补充量，持续至战斗结束。后续回合再次使用可叠加。 |
| `Card_003` | Card_003 | Card_003 | 行动牌 | 1 | 下一回合开始时获得 20 EP；每次使用安排一次独立延迟效果。 |
| `Card_004` | Card_004 | Card_004 | 行动牌 | 0 | 立即获得 2 能量，并抽 1 张牌。 |
| `Card_005` | Card_005 | Card_005 | 事件牌 | 3 | 全局每回合抽牌 +1、每回合 EP 变化 +5；额外抽牌从下一回合开始，EP 从当回合敌人行动后开始结算，持续至战斗结束，无固定次数限制。 |

## Print Cookbooks 当前状态

Print Cookbooks 已由用户指定为 Card_027（印制食谱），加入第一关起始牌池；行动牌 / energy，费用1，立即抽2张。此前暂不实现的状态已被本条取代。

environmentalDescription 编写格式（2026-12-02）：与 name 对象一致，en 和 zh-CN 各自换行缩进，文本值使用反引号模板字符串，允许直接在源码内换行。当前为空值，未增加正文或更改展示样式。

```ts
environmentalDescription: {
  en: `English description`,
  "zh-CN": `中文描述`
}
```


## 校园补充描述（2026-12-03）
Card_006–012 的 environmentalDescription 已应用用户提供的七段英文环境说明，并同步简体中文译文，分别说明宿舍节能、垃圾分类标签、餐盘浪费、节水喷头、步行出行、绿色基础设施及公交电动化。完整双语正文以 balance.ts 的 environmentalDescription 为准；效果、费用、类型、energy 分类和牌池不变。


## 城市补充描述（2026-12-03）
Card_013–019 的 environmentalDescription 已应用用户提供的七段英文正文，并同步简体中文译文，依次说明拼车出行、救助剩余食物、合理用水、重复使用物品、家庭节能、连接城市及街道雨水渗透。完整双语正文见 balance.ts；费用、效果、类型、energy 分类及牌池保持不变。


## 海洋及通用卡补充描述（2026-12-03）
Card_020–026及Card_001的environmentalDescription已应用用户提供的8段英文正文并补齐简体中文译文。完整文本以ocean.ts及definitions.ts为准；旧environmentalDescription简短背景已删除，数值description、费用、类型、energy分类、牌池及移除规则不变。用户原文中的项目、年份及报告数字按提供内容录入，本次未独立核验或新增来源链接。


## 提案剩余正文补齐（2026-12-03）
Card_027的environmentalDescription已补写英中双语正文，主题为分享实用食谱、利用已有食材、合理规划份量，以及减少食物浪费和对单独配送餐食的依赖。沿用用户更新后的Print Cookbooks / 印制食谱名称；费用、抽牌效果、energy分类和牌池不变。


## 当前字段迁移说明（2026-12-03）
全部旧environmentalDescription已删除，references统一改名为environmentalDescription。卡牌新字段为必填双语正文，内容取自原references，在原小字号位置显示；不再显示旧短背景。本文历史补充记录以此字段结构为准。费用、类型、牌池和效果不变。


## 海洋新增卡牌正文（2026-12-03）
Card_028–030按顺序采用Choose Mineral Sunscreen / 选择矿物防晒霜、Beach Cleanup / 海滩清理、Wash Cars Responsibly / 负责任地洗车。environmentalDescription保存用户英文原文及简体中文译文；description数值说明已按现有效果补齐英中双语，费用、类型、效果和牌池不变。
