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
export type ScheduledResource = "ep" | "energy" | "draw";
export interface ScheduledComponent {
  resource?: ScheduledResource; // Omitted means legacy end-of-turn EP.
  amount: number;
  duration: number;
}
export interface OngoingEffect {
  resource?: ScheduledResource;
  source: ModifierSource;
  startRound: number;
  remaining: number;
  amount: number;
  instanceId?: string;
}
export type CardEffect =
  | ({ type: "ongoing" } & ScheduledComponent)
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
  environmentalDescription?: LocalizedText;
  cost: number;
  effects: CardEffect[];
  removeAfterUse?: boolean;
  references: EducationalReference[];
};
export interface CardInstance {
  instanceId: string;
  definitionId: string;
}
export interface EnemyIntent {
  Hard_Hit: boolean;
  context?: { en: string[]; "zh-CN": string[] };
  id: string;
  name: string;
  description: LocalizedText;
  environmentalDescription?: LocalizedText;
  epLoss: number;
  displayName?: LocalizedText;
  energyChange?: number;
  ongoingEffects?: ScheduledComponent[];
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
  /** When present, enemyActionSequence is a candidate pool, not an ordered sequence. */
  hardHitRounds?: number[];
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
  intentSeed: number;
  intentSchedule?: string[];
}
export type GameResult = "playing" | "victory" | "defeat";
export interface GameState {
  nextCardInstanceId: number;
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
