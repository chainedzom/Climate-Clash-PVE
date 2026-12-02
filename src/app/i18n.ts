import type {
  BattleLog,
  CardClassification,
  LocalizedText,
  ResourceCategory,
} from "../game/types";
import { enemyActions } from "../game/enemies/definitions";
import { cards } from "../game/cards/definitions";
export type Language = "en" | "zh-CN";
export const cardTypes: Record<CardClassification["cardType"], LocalizedText> = {
  action: { en: "ACTION", "zh-CN": "行动牌" },
  event: { en: "EVENT", "zh-CN": "事件牌" },
};
export const resourceCategories: Record<ResourceCategory, LocalizedText> = {
  water: { en: "WATER", "zh-CN": "水资源" },
  energy: { en: "ENERGY", "zh-CN": "能源" },
  food: { en: "FOOD", "zh-CN": "食物" },
  air: { en: "AIR", "zh-CN": "空气" },
  land: { en: "LAND", "zh-CN": "土地" },
  materials: { en: "MATERIALS", "zh-CN": "材料资源" },
  wildlife: { en: "WILDLIFE", "zh-CN": "野生动植物与生态" },
  ocean: { en: "OCEAN", "zh-CN": "海洋" },
};
const en = {
  subtitle: "UCSD · Environmental education card prototype",
  version: "v0.1 · Placeholder content",
  tagline: "ACT · PLAN · MAKE A LASTING IMPACT",
  hero: "Make choices for the environment, one round at a time.",
  intro:
    "Play cards, plan your time, and see how your actions affect future rounds. This numbered prototype uses placeholder content and unbalanced values.",
  start: "Start Game",
  surveyTitle: "Before you play",
  postSurveyLink: "Complete the post-survey (opens in a new window or tab)",
  postSurveyPrompt: "After you finish playing, click the link below to complete the post-survey. Thank you for your support!",
  surveyIntro: "Please take a few minutes to complete our pre-survey before playing Climate Clash. Your responses will help us understand how this game affects people's understanding of and views on environmental issues. Thank you for your time!",
  surveyLink: "Complete the pre-survey (opens in a new window or tab)",
  surveyContinue: "If you have already completed the survey or prefer not to fill it out, click below to enter the game.",
  levelSelection: "Level Selection",
  level: "Level",
  levelIllustration: "Level illustration",
  available: "Available",
  comingSoon: "Coming Soon · Not implemented",
  backMenu: "Back to Main Menu",
  backLevels: "Back to Level Selection",
  leaveWarning: "Your current progress will not be saved when you return to level selection!",
  returnBattle: "Return to Battle",
  confirmLeave: "Leave Battle",
  invalidLevel: "Invalid level identifier",
  unavailableLevel: "This level is not available yet",
  battleStatus: "Battle status",
  round: "Round",
  ep: "Environment Points (EP)",
  threshold: "Victory threshold",
  energy: "Available energy",
  noAction: "No further action",
  ended: "Battle ended",
  locked: "Actions are locked. You can restart the battle.",
  nextIntent: "Next intent",
  none: "None",
  references: "Educational references coming soon",
  researchReference: "Research reference",
  endTurn: "End Turn",
  victory: "Victory",
  nextLevel: "Next Level",
  defeat: "Defeat",
  finalEP: "Final EP",
  restart: "Restart",
  hand: "Your hand",
  scrollPileLeft: "Scroll pile left",
  scrollPileRight: "Scroll pile right",
  closePile: "Close",
  emptyPile: "This pile is empty.",
  inspectPileHint: "Select a card to read its details.",
  drawPile: "Draw pile",
  discardPile: "Discard pile",
  details: "Card details",
  instance: "Instance",
  play: "Play card",
  useCard: "Use",
  cancelCard: "Cancel",
  dragCardHint: "Hold a card, drag upward, then release to play.",
  selectCard: "Select card",
  selectedCard: "Selected",
  selectCardHint: "Select a card to read its details, then choose Use or Cancel.",
  scrollHandLeft: "Scroll hand left",
  scrollHandRight: "Scroll hand right",
  effects: "Global modifiers & active effects",
  energyPerTurn: "Energy per turn",
  drawPerTurn: "Cards per turn",
  ongoingEP: "EP after enemy action",
  active: "Active cards",
  effectArt: "Global modifier artwork",
  delayed: "Delayed effects",
  scheduled: "Scheduled effects",
  turnStart: "Turn start",
  afterEnemy: "After enemy action",
  remaining: "turns remaining",
  begins: "Starts in round",
  playerSource: "Player",
  enemySource: "Enemy",
  log: "Battle log",
  restartLevel: "Restart level",
  restartWarning: "This will restart the current level!",
  intentIllustration: "Current enemy intent illustration",
  intentIllustrationEnded: "Enemy intent illustration placeholder — battle ended",
  rules: "Game rules",
  concepts: "Game concepts & real-world meaning",
  rulesBody:
    "Start with 100 EP and three cards; do not draw on round one. Draw 2 cards per turn from round two. Gain 4 energy each turn; unused energy carries over. Action cards are discarded after resolving and may be played again if redrawn in the same round. Event cards enter the active effects zone, except Find Another Way, which gains 3 EP immediately and is removed after use. Reshuffle the discard pile when the draw pile is empty. If both piles are empty, gain one Find Another Way card for each missing draw; the hand limit is 99. After the enemy acts, apply the ongoing EP change, initially 0. EP ≤ 0 causes immediate defeat. After the final round fully resolves, EP ≥ the threshold wins. All content and values are placeholders.",
  time: "Each round provisionally represents a quarter (four months); this wording awaits confirmation. Each turn still grants four energy.",
  footer:
    "Level 01 · Numbered prototype · More levels and educational references coming later",
  gameEnded: "Game has ended",
  insufficientEnergy: "Not enough energy",
  cardNotInHand: "Card is not in your hand",
  invalidModifier: "Global modifier is invalid or below its minimum",
  unknownError: "This action could not be completed",
};
const zh: typeof en = {
  subtitle: "UCSD · 环境教育卡牌原型",
  version: "v0.1 · 占位内容",
  tagline: "行动 · 规划 · 持续影响",
  hero: "在有限的回合里，为环境做出选择。",
  intro:
    "使用卡牌、安排时间，观察行动如何影响后续回合。当前为编号占位关卡，数值尚未平衡。",
  start: "开始游戏",
  surveyTitle: "开始游戏前",
  postSurveyLink: "填写游玩后问卷（post-survey，在新窗口或标签页打开）",
  postSurveyPrompt: "完成游戏体验后，您可以点击以下链接填写游玩后问卷（post-survey）。感谢您的支持！",
  surveyIntro: "在开始 Climate Clash 之前，拜托您花几分钟时间填写这份游戏前问卷（pre-survey）。您的回答将帮助我们了解本游戏如何影响人们对环境问题的了解程度与看法。感谢您的时间与支持！",
  surveyLink: "填写游戏前问卷（在新窗口或标签页打开）",
  surveyContinue: "如您已完成填写或不想填写此文件，点击这里进入游戏",
  levelSelection: "关卡选择",
  level: "关卡",
  levelIllustration: "关卡插图",
  available: "可开始",
  comingSoon: "即将推出 · 尚未实现",
  backMenu: "返回主菜单",
  backLevels: "返回关卡选择",
  leaveWarning: "返回选关页面时，当前进度不会保存！",
  returnBattle: "返回战斗",
  confirmLeave: "我要离开",
  invalidLevel: "无效关卡编号",
  unavailableLevel: "此关卡尚未开放",
  battleStatus: "战斗状态",
  round: "回合",
  ep: "环境点数 EP",
  threshold: "胜利阈值",
  energy: "可用能量",
  noAction: "无后续行动",
  ended: "战斗已结束",
  locked: "所有操作已锁定，可重新开始。",
  nextIntent: "下一意图",
  none: "无",
  references: "教育资料待补充",
  researchReference: "研究文献",
  endTurn: "结束回合",
  victory: "胜利",
  nextLevel: "下一关",
  defeat: "失败",
  finalEP: "最终 EP",
  restart: "重新开始",
  hand: "你的手牌",
  scrollPileLeft: "向左滚动牌堆",
  scrollPileRight: "向右滚动牌堆",
  closePile: "关闭",
  emptyPile: "此牌堆为空。",
  inspectPileHint: "选择卡牌查看完整详情。",
  drawPile: "抽牌堆",
  discardPile: "弃牌堆",
  details: "卡牌详情",
  instance: "实例",
  play: "使用卡牌",
  useCard: "使用",
  cancelCard: "取消",
  dragCardHint: "长按卡牌后向上拖动，松开时判定出牌；上滑距离不足则放回手牌，按 Esc 可取消。",
  selectCard: "选中卡牌",
  selectedCard: "已选中",
  selectCardHint: "选中卡牌以查看详情，然后点击使用或取消。",
  scrollHandLeft: "向左滚动手牌",
  scrollHandRight: "向右滚动手牌",
  effects: "全局效果与效果区",
  energyPerTurn: "每轮能量",
  drawPerTurn: "每轮抽牌",
  ongoingEP: "敌人行动后 EP",
  active: "持续卡牌",
  effectArt: "全局效果卡图",
  delayed: "延迟效果",
  scheduled: "持续效果",
  turnStart: "回合开始",
  afterEnemy: "敌人行动后",
  remaining: "剩余回合",
  begins: "起始回合",
  playerSource: "玩家",
  enemySource: "敌人",
  log: "战斗记录",
  restartLevel: "重新开始关卡",
  restartWarning: "这将重新开始本关！",
  intentIllustration: "当前敌人意图插图",
  intentIllustrationEnded: "敌人意图插图占位 — 战斗已结束",
  rules: "游戏规则",
  concepts: "概念与现实对应说明",
  rulesBody:
    "初始 EP 100、起始三张手牌，第一轮不额外抽牌，第二轮起每轮抽 2 张。每轮能量 +4，未使用能量保留。行动牌结算后弃置，若同轮重新抽到可再次使用；事件牌进入效果区，但另辟蹊径立即增加 3 EP 后移出本场战斗。抽牌堆耗尽后重洗弃牌堆；两堆均空时，每缺少一次抽牌获得一张另辟蹊径，手牌上限 99。敌人行动后结算持续 EP 变化，初值为 0。EP ≤ 0 立即失败；最后一轮完整结算后 EP ≥ 阈值获胜。当前所有内容和数值均为占位。",
  time: "每轮暂代表一个季度（四个月），表述待确认；每轮仍补充四点能量。",
  footer: "Level 01 · 编号原型 · 后续关卡与真实教育资料待开发",
  gameEnded: "游戏已经结束",
  insufficientEnergy: "能量不足",
  cardNotInHand: "卡牌不在手牌中",
  invalidModifier: "全局属性低于下限或数值无效",
  unknownError: "无法完成此操作",
};
export const messages = { en, "zh-CN": zh };
export const concepts = {
  en: [
    [
      "Level enemy",
      "Groups, organizations, or entities that harm the environment",
    ],
    ["Playable character", "Ordinary people trying to improve the environment"],
    ["Player cards", "Actions with positive environmental impacts"],
    ["Enemy actions", "Actions with negative environmental impacts"],
    ["Enemy turn", "Time between harmful environmental actions"],
    ["Card energy cost", "Time required to carry out an environmental action"],
    ["Player turn", "A period for planning environmental action"],
    ["Energy gained each turn", "New time resources available in each period"],
    ["Acquiring cards", "Learning new ways to improve the environment"],
    [
      "Environment Points",
      "Environmental impact accumulated from environmental issues",
    ],
    [
      "Global effects",
      "Lasting impacts on environmental change or the ability to act",
    ],
  ],
  "zh-CN": [
    ["关卡敌人", "对环境产生不利影响的群体、组织或实体"],
    ["可操作角色", "尝试改善环境的普通群众"],
    ["玩家卡牌", "对环境产生正面影响的行为"],
    ["敌人行动", "对环境产生不利影响的行为"],
    ["敌人回合", "不利环境行为之间的时间间隔"],
    ["卡牌能量消耗", "执行环境措施需要付出的时间成本"],
    ["玩家回合", "安排环境改善行动的时间周期"],
    ["每回合补充能量", "一个周期内可投入的新时间资源"],
    ["获取卡牌", "了解到新的环境改善措施"],
    ["环境点数", "环境问题累积造成的环境影响"],
    ["全局效果", "对后续环境变化或行动能力的持续影响"],
  ],
};
export const signed = (value: number) => `${value >= 0 ? "+" : ""}${value}`;
export function formatLog(entry: BattleLog, language: Language): string {
  const chinese = language === "zh-CN";
  switch (entry.type) {
    case "start":
      return chinese ? "战斗开始" : "Battle started";
    case "card":
      return chinese
        ? `第 ${entry.round} 轮：使用 ${cards[entry.cardId].name[language]}`
        : `Round ${entry.round}: played ${cards[entry.cardId].name[language]}`;
    case "enemy":
      return chinese
        ? `第 ${entry.round} 轮：${enemyActions[entry.name]?.displayName?.[language] ?? entry.name}，EP −${entry.amount}`
        : `Round ${entry.round}: ${enemyActions[entry.name]?.displayName?.[language] ?? entry.name}, EP −${entry.amount}`;
    case "ongoing":
      return chinese
        ? `持续效果：EP ${signed(entry.amount)}`
        : `Ongoing effects: EP ${signed(entry.amount)}`;
  }
}
export function initialLanguage(): Language {
  try {
    return localStorage.getItem("climate-clash-language") === "zh-CN"
      ? "zh-CN"
      : "en";
  } catch {
    return "en";
  }
}
