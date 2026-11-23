import { describe, it, expect } from "vitest";
import {
  initializeBattle,
  playCard,
  endTurn,
  shuffle,
} from "../src/game/core/battle";
import { level01 } from "../src/game/levels/level01";
import {
  GlobalEffectManager,
  defaultModifiers,
} from "../src/game/effects/GlobalEffectManager";
import {
  EnemyIntentManager,
  enemyActions,
  intentManager,
} from "../src/game/enemies/EnemyIntentManager";
import { cards } from "../src/game/cards/definitions";
import type { ActionResult, CardInstance } from "../src/game/types";
const legacyLevel = {
  ...level01,
  startingDeck: ["Card_001", "Card_002", "Card_003", "Card_004", "Card_005", "Card_001", "Card_003", "Card_004"],
  enemyActionSequence: ["EnemyAction_001", "EnemyAction_002", "EnemyAction_003"],
};
const rng = () => 0.999;
const initial = () => initializeBattle(legacyLevel, rng);
function ok<T>(result: ActionResult<T>): T {
  if (!result.success) throw new Error(result.error);
  return result.state;
}
const instance = (id: string, index = 0): CardInstance => ({
  definitionId: id,
  instanceId: `test-${index}`,
  usedRound: null,
});
describe("initialization and drawing", () => {
  it("starts with three cards plus the first draw, 100 EP and four energy", () => {
    const s = initial();
    expect(s.round).toBe(1);
    expect(s.ep).toBe(100);
    expect(s.player.energy).toBe(4);
    expect(s.player.hand).toHaveLength(4);
    expect(s.player.drawPile).toHaveLength(4);
    expect(s.modifiers).toEqual(defaultModifiers);
    expect(s.modifiers.EPChangePerTurn).toBe(0);
  });
  it("shuffles reproducibly without mutating the input", () => {
    const input = [1, 2, 3, 4];
    expect(shuffle(input, () => 0)).toEqual([2, 3, 4, 1]);
    expect(input).toEqual([1, 2, 3, 4]);
    expect(shuffle(input, rng)).toEqual(input);
  });
  it("retains cards when the hand is full and stops when piles are empty", () => {
    const s = initial();
    s.player.hand = Array.from({ length: 99 }, (_, i) =>
      instance("Card_001", i),
    );
    const pile = structuredClone(s.player.drawPile);
    const next = ok(endTurn(s, rng));
    expect(next.player.hand).toHaveLength(99);
    expect(next.player.drawPile).toEqual(pile);
    s.player.hand = [];
    s.player.drawPile = [];
    s.player.discardPile = [];
    expect(ok(endTurn(s, rng)).player.hand).toHaveLength(0);
  });
  it("reshuffles discard only when draw pile is empty", () => {
    const s = initial();
    s.player.drawPile = [];
    s.player.discardPile = [instance("Card_001")];
    const n = ok(endTurn(s, rng));
    expect(n.player.hand).toHaveLength(5);
    expect(n.player.discardPile).toHaveLength(0);
  });
});
describe("cards and resources", () => {
  it("retains modifier action cards and allows reapplying them next round", () => {
    const s = initial();
    const id = s.player.hand[1].instanceId;
    const played = ok(playCard(s, id, rng));
    expect(played.player.hand.find((card) => card.instanceId === id)?.usedRound).toBe(1);
    expect(played.player.activeEffects).toEqual([]);
    expect(played.modifiers.energyGainedPerTurn).toBe(5);
    expect(playCard(played, id, rng)).toEqual({ success: false, error: "alreadyUsed" });
    const replayed = ok(playCard(ok(endTurn(played, rng)), id, rng));
    expect(replayed.modifiers.energyGainedPerTurn).toBe(6);
    expect(replayed.player.energy).toBe(5);
    expect(replayed.modifierSources).toEqual([{ kind: "card", id: "Card_002" }]);
    expect(s.player.energy).toBe(4);
    expect(s.modifiers.energyGainedPerTurn).toBe(4);
  });
  it("retains action cards, rejects reuse atomically and restores use next round", () => {
    const s = initial(),
      id = s.player.hand[2].instanceId;
    const n = ok(playCard(s, id, rng));
    expect(n.ep).toBe(100);
    expect(n.player.energy).toBe(3);
    expect(n.player.hand).toHaveLength(4);
    const before = structuredClone(n);
    expect(playCard(n, id, rng).success).toBe(false);
    expect(n).toEqual(before);
    expect(playCard(ok(endTurn(n, rng)), id, rng).success).toBe(true);
    expect(s.ep).toBe(100);
  });
  it("applies the food waste campaign after the enemy acts on this and later turns", () => {
    const s = initial();
    const campaign = s.player.hand[0];
    const played = ok(playCard(s, campaign.instanceId, rng));
    expect(played.ep).toBe(100);
    expect(played.player.energy).toBe(3);
    expect(played.player.hand).not.toContainEqual(campaign);
    expect(played.player.activeEffects.map((card) => card.instanceId)).toEqual([
      campaign.instanceId,
    ]);
    expect(played.modifiers.EPChangePerTurn).toBe(10);
    expect(played.modifierSources).toEqual([{ kind: "card", id: "Card_001" }]);
    const next = ok(endTurn(played, rng));
    expect(next.ep).toBe(90);
    expect(next.log.slice(-2).map((entry) => entry.type)).toEqual([
      "enemy",
      "ongoing",
    ]);
    expect(ok(endTurn(next, rng)).ep).toBe(70);
  });
  it("allows same-name instances independently", () => {
    let s = initial();
    s.player.hand = [instance("Card_001", 1), instance("Card_001", 2)];
    s = ok(playCard(s, "test-1"));
    s = ok(playCard(s, "test-2"));
    expect(s.modifiers.EPChangePerTurn).toBe(20);
  });
  it("moves event cards into the effects zone once", () => {
    let s = initial();
    s.player.hand = [instance("Card_005")];
    const id = s.player.hand[0].instanceId;
    s = ok(playCard(s, id));
    expect(s.player.hand.some((c) => c.instanceId === id)).toBe(false);
    expect(s.player.activeEffects).toHaveLength(1);
    expect(s.modifiers.EPChangePerTurn).toBe(5);
    s = ok(endTurn(s, rng));
    expect(s.player.energy).toBe(5);
    expect(playCard(s, id).success).toBe(false);
  });
  it("rejects insufficient energy and nonexistent cards without mutation", () => {
    const s = initial();
    s.player.energy = 0;
    const before = structuredClone(s);
    expect(playCard(s, s.player.hand[0].instanceId).success).toBe(false);
    expect(playCard(s, "missing").success).toBe(false);
    expect(s).toEqual(before);
  });
  it("accumulates energy and caps both turn and card gains at 999", () => {
    let s = initial();
    expect(ok(endTurn(s, rng)).player.energy).toBe(8);
    s.player.energy = 998;
    s = ok(endTurn(s, rng));
    expect(s.player.energy).toBe(999);
    s.player.hand = [instance("Card_004")];
    s = ok(playCard(s, "test-0", rng));
    expect(s.player.energy).toBe(999);
  });
  it("draws through resource effects and modifies persistent EP/draw counts", () => {
    let s = initial();
    const count = s.player.hand.length;
    s = ok(playCard(s, s.player.hand[3].instanceId, rng));
    expect(s.player.hand).toHaveLength(count + 1);
    s.player.hand = [instance("Card_005")];
    s = ok(playCard(s, "test-0"));
    expect(s.modifiers.cardsDrawnPerTurn).toBe(2);
    expect(s.modifiers.EPChangePerTurn).toBe(5);
  });
  it("executes delayed effects at next turn start once", () => {
    let s = initial();
    s = ok(playCard(s, s.player.hand[2].instanceId));
    expect(s.ep).toBe(100);
    s = ok(endTurn(s, rng));
    expect(s.ep).toBe(100);
    expect(s.delayed).toHaveLength(0);
    s = ok(endTurn(s, rng));
    expect(s.ep).toBe(70);
  });
  it("rejects an entire card when a later modifier fails", () => {
    const original = cards.Card_001;
    cards.Card_001 = {
      ...original,
      effects: [
        { type: "ep", amount: 12 },
        { type: "modifiers", changes: { cardsDrawnPerTurn: -2 } },
      ],
    };
    try {
      const s = initial(),
        before = structuredClone(s);
      expect(playCard(s, s.player.hand[0].instanceId).success).toBe(false);
      expect(s).toEqual(before);
    } finally {
      cards.Card_001 = original;
    }
  });
});
describe("global modifiers", () => {
  it("records a card definition once even when another copy changes a modifier", () => {
    let s = initial();
    s.player.hand = [instance("Card_002", 1), instance("Card_002", 2)];
    s = ok(playCard(s, "test-1"));
    s = ok(playCard(s, "test-2"));
    expect(s.modifiers.energyGainedPerTurn).toBe(6);
    expect(s.modifierSources).toEqual([{ kind: "card", id: "Card_002" }]);
  });

  it("skips capped modifier changes when recording artwork sources", () => {
    const s = initial();
    s.modifiers.energyGainedPerTurn = 999;
    const next = ok(playCard(s, s.player.hand[1].instanceId));
    expect(next.player.activeEffects).toHaveLength(0);
    expect(next.player.hand).toHaveLength(4);
    expect(next.modifierSources).toEqual([]);
  });

  it("records an enemy action once and applies its changes on each use", () => {
    const original = enemyActions.EnemyAction_001;
    enemyActions.EnemyAction_001 = {
      ...original,
      modifierChanges: { EPChangePerTurn: 5 },
    };
    try {
      const s = initializeBattle(
        { ...legacyLevel, enemyActionSequence: [original.id] },
        rng,
      );
      const first = ok(endTurn(s, rng));
      expect(first.ep).toBe(85);
      const second = ok(endTurn(first, rng));
      expect(second.ep).toBe(75);
      expect(second.modifierSources).toEqual([{ kind: "enemy", id: original.id }]);

      enemyActions.EnemyAction_001.modifierChanges = { cardsDrawnPerTurn: -2 };
      const before = structuredClone(second);
      expect(endTurn(second, rng)).toEqual({ success: false, error: "invalidModifier" });
      expect(second).toEqual(before);
    } finally {
      enemyActions.EnemyAction_001 = original;
    }
  });

  it("applies valid changes and clips upper bounds", () => {
    const result = ok(
      GlobalEffectManager.modify(defaultModifiers, {
        cardsDrawnPerTurn: 1000,
        energyGainedPerTurn: 1000,
        EPChangePerTurn: 1000,
      }),
    );
    expect(result).toEqual({
      cardsDrawnPerTurn: 999,
      energyGainedPerTurn: 999,
      EPChangePerTurn: 999,
    });
    expect(
      ok(
        GlobalEffectManager.modify(defaultModifiers, {
          EPChangePerTurn: -999,
        }),
      ).EPChangePerTurn,
    ).toBe(-999);
  });
  it("rejects multi-attribute updates below any lower limit atomically", () => {
    const before = { ...defaultModifiers };
    expect(
      GlobalEffectManager.modify(before, {
        energyGainedPerTurn: 2,
        cardsDrawnPerTurn: -2,
      }).success,
    ).toBe(false);
    expect(
      GlobalEffectManager.modify(before, { EPChangePerTurn: -1000 }).success,
    ).toBe(false);
    expect(before).toEqual(defaultModifiers);
  });
});
describe("turns, intents and outcomes", () => {
  it("previews the actual action and advances once per turn", () => {
    const s = initial();
    expect(intentManager(s).current()?.epLoss).toBe(20);
    const n = ok(endTurn(s, rng));
    expect(n.ep).toBe(80);
    expect(n.round).toBe(2);
    expect(n.enemy.intentIndex).toBe(1);
    expect(intentManager(n).current()).toEqual(intentManager(s).next());
  });
  it("supports configurable loops, stops and alternate sequences", () => {
    const manager = new EnemyIntentManager(["EnemyAction_003"], 1, "loop");
    expect(manager.current()?.epLoss).toBe(40);
    expect(
      new EnemyIntentManager(["EnemyAction_003"], 1, "stop").current(),
    ).toBeUndefined();
    expect(
      initializeBattle(
        { ...legacyLevel, enemyActionSequence: ["EnemyAction_002"] },
        rng,
      ).enemy.intentIndex,
    ).toBe(0);
  });
  it.each([
    [100, "victory"],
    [101, "defeat"],
  ])(
    "uses threshold %s after the final full settlement",
    (threshold, result) => {
      const s = initializeBattle(
        { ...legacyLevel, maxRounds: 1, EPThreshold: threshold },
        rng,
      );
      s.modifiers.EPChangePerTurn = 20;
      const n = ok(endTurn(s, rng));
      expect(n.ep).toBe(100);
      expect(n.result).toBe(result);
      const before = structuredClone(n);
      expect(endTurn(n).success).toBe(false);
      expect(playCard(n, n.player.hand[0].instanceId).success).toBe(false);
      expect(n).toEqual(before);
    },
  );
  it("completes the five-round battle", () => {
    let s = initial();
    s.ep = 250;
    for (let i = 0; i < 5; i++) s = ok(endTurn(s, rng));
    expect(s.round).toBe(5);
    expect(s.ep).toBe(110);
    expect(s.result).toBe("victory");
    expect(s.enemy.intentIndex).toBe(5);
  });
  it("fails immediately at zero from enemy action without later recovery", () => {
    const s = initial();
    s.ep = 20;
    s.modifiers.EPChangePerTurn = 100;
    const n = ok(endTurn(s, rng));
    expect(n.ep).toBe(0);
    expect(n.result).toBe("defeat");
    expect(n.round).toBe(1);
  });
  it("clamps negative EP and fails after ongoing damage", () => {
    const s = initial();
    s.modifiers.EPChangePerTurn = -999;
    const n = ok(endTurn(s, rng));
    expect(n.ep).toBe(0);
    expect(n.result).toBe("defeat");
  });
  it("supports immediate negative card EP and delay defeat", () => {
    const original = cards.Card_001;
    try {
      cards.Card_001 = { ...original, effects: [{ type: "ep", amount: -100 }] };
      const s = initial();
      expect(ok(playCard(s, s.player.hand[0].instanceId)).result).toBe(
        "defeat",
      );
    } finally {
      cards.Card_001 = original;
    }
    const s = initial();
    s.delayed = [{ dueRound: 2, effect: { type: "ep", amount: -999 } }];
    expect(ok(endTurn(s, rng)).result).toBe("defeat");
  });
});
