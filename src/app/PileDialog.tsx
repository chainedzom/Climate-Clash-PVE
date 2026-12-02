import { useEffect, useRef, useState } from "react";
import type { CardInstance } from "../game/types";
import { cards } from "../game/cards/definitions";
import { CardFace } from "./CardFace";
import { messages, type Language } from "./i18n";

export function PileDialog({ pile, instances, language, onClose }: {
  pile: "drawPile" | "discardPile";
  instances: CardInstance[];
  language: Language;
  onClose: () => void;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const t = messages[language];
  const instance = instances.find((item) => item.instanceId === selectedId);
  const selected = instance ? cards[instance.definitionId] : null;
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return <dialog ref={dialog} className="pile-dialog" aria-labelledby="pile-title" onClose={onClose}>
    <div className="section-title">
      <h2 id="pile-title">{t[pile]} ({instances.length})</h2>
      <button autoFocus onClick={() => dialog.current?.close()}>{t.closePile}</button>
    </div>
    {instances.length ? <>
      <div className="hand-detail" role="region" aria-label={t.details} aria-live="polite">
        {selected && instance ? <>
          <strong>{selected.name[language]}</strong>
          <p>{selected.description[language]}</p>
          {selected.environmentalDescription && <p>{selected.environmentalDescription[language]}</p>}
          <small>{t.instance}: {instance.instanceId}</small>
          <div>{selected.references.length ? selected.references.map((reference) =>
            <a key={reference.url} href={reference.url} target="_blank" rel="noopener noreferrer">
              {t.researchReference} · {reference.title}
            </a>) : <small>{t.references}</small>}</div>
        </> : <p>{t.inspectPileHint}</p>}
      </div>
      <div className="hand-row">
      <button className="hand-scroll" aria-label={t.scrollPileLeft} onClick={() => rail.current?.scrollBy({ left: -236, behavior: "instant" })}>‹</button>
      <div className="cards hand-rail" ref={rail} role="region" aria-label={t[pile]} tabIndex={0}>
        {instances.map((item) => <article className="card" key={item.instanceId}>
          <button className="card-select" aria-pressed={selectedId === item.instanceId}
            aria-label={`${t.selectCard}: ${cards[item.definitionId].name[language]} · ${t.instance} ${item.instanceId}`}
            onFocus={(event) => event.currentTarget.scrollIntoView?.({ block: "nearest", inline: "nearest" })}
            onClick={() => setSelectedId(item.instanceId)}>
            <CardFace instance={item} language={language} isSelected={selectedId === item.instanceId} />
          </button>
        </article>)}
      </div>
      <button className="hand-scroll" aria-label={t.scrollPileRight} onClick={() => rail.current?.scrollBy({ left: 236, behavior: "instant" })}>›</button>
      </div>
    </> : <p>{t.emptyPile}</p>}
  </dialog>;
}
