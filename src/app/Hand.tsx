import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import type { GameState } from "../game/types";
import { cards } from "../game/cards/definitions";
import { cardUnavailable } from "../game/core/battle";
import { messages, type Language } from "./i18n";
import { CardClassificationLabel } from "./CardClassificationLabel";

import { ArtworkImage } from "./ArtworkImage";
import { getArtworkPath } from "./assets/artwork";

export function Hand({ state, language, onPlay, endTurnControl }: {
  endTurnControl?: ReactNode;
  state: GameState;
  language: Language;
  onPlay: (id: string) => boolean;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [scrollable, setScrollable] = useState({ left: false, right: false });
  const rail = useRef<HTMLDivElement>(null);
  const t = messages[language];
  const errorText = (code: string) => t[code as keyof typeof t] ?? t.unknownError;
  const instance = state.player.hand.find((card) => card.instanceId === selectedId);
  const selected = instance ? cards[instance.definitionId] : null;
  const reason = instance ? cardUnavailable(state, instance) : null;
  const updateScroll = () => {
    const element = rail.current;
    if (element) setScrollable({
      left: element.scrollLeft > 1,
      right: element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
    });
  };
  useEffect(() => {
    updateScroll();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateScroll) : null;
    if (rail.current) observer?.observe(rail.current);
    window.addEventListener("resize", updateScroll);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateScroll);
    };
  }, [state.player.hand.length, language]);
  const scroll = (direction: number) => rail.current?.scrollBy({
    left: direction * Math.max(236, rail.current.clientWidth - 32),
    behavior: "instant",
  });
  return (
    <section aria-label={t.hand}>
      <div className="section-title">
        <h2>{t.hand} <small>{state.player.hand.length} / 99</small></h2>
        <span>{t.drawPile} {state.player.drawPile.length} · {t.discardPile} {state.player.discardPile.length}</span>
      </div>
      <div className="hand-detail" role="region" aria-label={t.details} aria-live="polite">
        {selected && instance ? <>
          <strong>{selected.name[language]}</strong>
          <p>{selected.description[language]}</p>
            {selected.environmentalDescription && <p>{selected.environmentalDescription[language]}</p>}
          <small>{t.instance}: {instance.instanceId}</small>
          <div>{selected.references.length ? selected.references.map((reference) => (
            <a key={reference.url} href={reference.url} target="_blank" rel="noopener noreferrer">
              {t.researchReference} · {reference.title}
            </a>
          )) : <small>{t.references}</small>}</div>
          {reason && <p className="hand-unavailable">{errorText(reason)}</p>}
        </> : <p>{t.selectCardHint}</p>}
      </div>
      <div className="hand-actions">
        <div className="hand-energy">
          <small>{t.energy}</small>
          <strong aria-live="polite">{state.player.energy} <small>/ 999</small></strong>
        </div>
        <button disabled={!instance || !!reason} onClick={() => {
          if (instance && onPlay(instance.instanceId)) setSelectedId(null);
        }}>{t.useCard}</button>
        <button disabled={!instance} onClick={() => setSelectedId(null)}>{t.cancelCard}</button>
        {endTurnControl}
      </div>
      <div className="hand-row">
        <button className="hand-scroll" aria-label={t.scrollHandLeft} aria-controls="hand-rail"
          disabled={!scrollable.left} onClick={() => scroll(-1)}>‹</button>
        <div id="hand-rail" className="cards hand-rail" ref={rail} onScroll={updateScroll}>
          {state.player.hand.map((cardInstance) => {
            const card = cards[cardInstance.definitionId];
            const unavailable = cardUnavailable(state, cardInstance);
            const isSelected = selectedId === cardInstance.instanceId;
            return <article className="card" key={cardInstance.instanceId}>
              <button className="card-select" aria-pressed={isSelected}
                aria-label={`${t.selectCard}: ${card.name[language]} · ${t.instance} ${cardInstance.instanceId}`}
                onFocus={(event) => event.currentTarget.scrollIntoView?.({ block: "nearest", inline: "nearest" })}
                onClick={() => setSelectedId(cardInstance.instanceId)}>
                <span className="card-top"><b className="cost">{card.cost}</b><span>{isSelected ? t.selectedCard : ""}</span></span>
                <CardClassificationLabel classification={card} language={language} />
                <h3>{card.name[language]}</h3>
                <ArtworkImage className="card-art" path={getArtworkPath("card", card.id)} alt="" />
                <span className="card-description">{card.description[language]}</span>
                <small className="card-availability">{unavailable ? errorText(unavailable) : ""}</small>
              </button>
            </article>;
          })}
        </div>
        <button className="hand-scroll" aria-label={t.scrollHandRight} aria-controls="hand-rail"
          disabled={!scrollable.right} onClick={() => scroll(1)}>›</button>
      </div>
    </section>
  );
}
