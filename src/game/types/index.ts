export type LocalizedText = { en: string; "zh-CN": string };
export type BattleLog =
  | { type: "start" }
  | { type: "card"; round: number; cardId: string }
  | { type: "enemy"; round: number; name: string; amount?: number }
  | { type: "ongoing"; amount: number };
export interface EducationalReference {
  title: string;
  url: string;
  sourceName: string;
  description?: string;
}
export interface GlobalModifiers {
  cardsDrawnPerTurn: number;
  energyGainedPerTurn: number;
  EPChangePerTurn: number;
}
export type ModifierSource = {
  kind: "card" | "enemy";
  id: string;
};
export interface OngoingEffect {
  source: ModifierSource;
  startRound: number;
  remaining: number;
  amount: number;
  instanceId?: string;
}
export type CardEffect =
  | { type: "ongoing"; amount: number; duration: number }
  | { type: "ep" | "energy" | "draw"; amount: number }
  | { type: "modifiers"; changes: Partial<GlobalModifiers> }
  | { type: "delayed"; rounds: number; effect: { type: "ep"; amount: number } };
export type ResourceCategory =
  | "water"
  | "energy"
  | "food"
  | "air"
  | "land"
  | "materials"
  | "wildlife"
  | "ocean";
export type CardClassification =
  | { cardType: "action"; resourceCategory: ResourceCategory }
  | { cardType: "event"; resourceCategory: null };
export type CardDefinition = CardClassification & {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  cost: number;
  effects: CardEffect[];
  references: EducationalReference[];
};
export interface CardInstance {
  instanceId: string;
  definitionId: string;
  usedRound: number | null;
}
export interface EnemyIntent {
  id: string;
  name: string;
  description: LocalizedText;
  epLoss: number;
  displayName?: LocalizedText;
  energyChange?: number;
  ongoingEffects?: { amount: number; duration: number }[];
  modifierChanges?: Partial<GlobalModifiers>;
  references: EducationalReference[];
}
export interface LevelConfig {
  id: string;
  name: string;
  description: LocalizedText;
  maxRounds: number;
  EPThreshold: number;
  enemyId: string;
  enemyActionSequence: string[];
  sequenceEnd: "loop" | "stop";
  startingDeck: string[];
  initialHandSize: number;
  initialEP: number;
}
export interface PlayerState {
  energy: number;
  hand: CardInstance[];
  drawPile: CardInstance[];
  discardPile: CardInstance[];
  activeEffects: CardInstance[];
}
export interface EnemyState {
  id: string;
  intentIndex: number;
}
export type GameResult = "playing" | "victory" | "defeat";
export interface GameState {
  level: LevelConfig;
  round: number;
  ep: number;
  player: PlayerState;
  enemy: EnemyState;
  modifiers: GlobalModifiers;
  modifierSources: ModifierSource[];
  result: GameResult;
  ongoingEffects: OngoingEffect[];
  delayed: { dueRound: number; effect: { type: "ep"; amount: number } }[];
  log: BattleLog[];
}
export type ActionResult<T> =
  | { success: true; state: T }
  | { success: false; error: string };
export type RandomSource = () => number;
