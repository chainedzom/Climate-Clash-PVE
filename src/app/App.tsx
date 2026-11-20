import { useEffect, useRef, useState } from "react";
import type { ActionResult, GameState } from "../game/types";
import {
  playCard,
  endTurn,
  cardUnavailable,
} from "../game/core/battle";
import { cards } from "../game/cards/definitions";
import { findLevel, levels } from "../game/levels/catalog";
import { initializeLevel } from "../game/core/initializeLevel";
import { intentManager } from "../game/enemies/EnemyIntentManager";
import { concepts, formatLog, initialLanguage, messages, signed } from "./i18n";
import type { Language } from "./i18n";
import { CardClassificationLabel } from "./CardClassificationLabel";
export default function App() {
  const [state, setState] = useState<GameState | null>(null),
    [error, setError] = useState("");
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [page, setPage] = useState<"menu" | "levels" | "description">("menu");
  const [selectedLevelId, setSelectedLevelId] = useState(1);
  const leaveDialog = useRef<HTMLDialogElement>(null);
  const selectedLevel = findLevel(selectedLevelId);
  const t = messages[language];
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const changeLanguage = (value: Language) => {
    setLanguage(value);
    try {
      localStorage.setItem("climate-clash-language", value);
    } catch {
      /* Language switching works even when storage is unavailable. */
    }
  };
  const errorText = (code: string) =>
    t[code as keyof typeof t] ?? t.unknownError;
  const start = () => {
    const result = initializeLevel(selectedLevelId);
    if (result.success) {
      setState(result.state);
      setError("");
    } else setError(result.error);
  };
  const act = (result: ActionResult<GameState>) => {
    if (result.success) {
      setState(result.state);
      setError("");
    } else setError(result.error);
  };
  const intent = state ? intentManager(state) : null;
  return (
    <main>
      <header>
        <div>
          <p className="eyebrow">{t.subtitle}</p>
          <h1>Climate Clash</h1>
        </div>
        <div className="header-controls">
          <label className="language-picker">
            {language === "en" ? "Language" : "语言"}
            <select
              aria-label={language === "en" ? "Language" : "语言"}
              value={language}
              onChange={(event) =>
                changeLanguage(event.target.value as Language)
              }
            >
              <option value="en" lang="en">
                English
              </option>
              <option value="zh-CN" lang="zh-CN">
                简体中文
              </option>
            </select>
          </label>
          <span className="badge">{t.version}</span>
        </div>
      </header>
      {!state && page === "menu" ? (
        <section className="hero">
          <p className="eyebrow">{t.tagline}</p>
          <h2>{t.hero}</h2>
          <p>{t.intro}</p>
          <button onClick={() => setPage("levels")}>{t.start}</button>
        </section>
      ) : !state ? (
        <section className="level-page">
          {page === "levels" ? (
            <>
              <h2>{t.levelSelection}</h2>
              <div className="level-grid">
                {levels.map((level) => (
                  <button key={level.id} className="level-option"
                    aria-current={selectedLevelId === level.id ? "true" : undefined}
                    onClick={() => {
                      setSelectedLevelId(level.id);
                      setPage("description");
                      setError("");
                    }}>
                    <span>{t.level} {level.id}</span>
                    <strong>{level.title[language]}</strong>
                    <span>{level.implemented ? t.available : t.comingSoon}</span>
                  </button>
                ))}
              </div>
              <button className="secondary" onClick={() => setPage("menu")}>{t.backMenu}</button>
            </>
          ) : (
            <>
              <p className="eyebrow">{t.level} {selectedLevelId}</p>
              <h2>{selectedLevel?.title[language] ?? t.invalidLevel}</h2>
              <p className="level-description">{selectedLevel?.description[language]}</p>
              <p>{selectedLevel?.implemented ? t.available : t.comingSoon}</p>
              <div className="level-navigation">
                <button disabled={!selectedLevel?.implemented} onClick={start}>{t.start}</button>
                <button className="secondary" onClick={() => setPage("levels")}>{t.backLevels}</button>
              </div>
            </>
          )}
          {error && <p role="alert">{errorText(error)}</p>}
        </section>
      ) : (
        <>
          <button className="battle-back secondary" onClick={() => leaveDialog.current?.showModal()}>
            {t.backLevels}
          </button>
          <dialog ref={leaveDialog} aria-labelledby="leave-warning" className="leave-dialog">
            <p id="leave-warning">{t.leaveWarning}</p>
            <div className="level-navigation">
              <button autoFocus onClick={() => leaveDialog.current?.close()}>{t.returnBattle}</button>
              <button className="secondary" onClick={() => {
                leaveDialog.current?.close();
                setState(null);
                setError("");
                setPage("levels");
              }}>{t.confirmLeave}</button>
            </div>
          </dialog>
          <section className="stats" aria-label={t.battleStatus}>
            <div>
              <small>{t.level} {selectedLevelId} · {selectedLevel?.title[language]}</small>
              <strong>
                {t.round} {state.round} / {state.level.maxRounds}
              </strong>
            </div>
            <div>
              <small>{t.ep}</small>
              <strong aria-live="polite">{state.ep}</strong>
            </div>
            <div>
              <small>{t.threshold}</small>
              <strong>≥ {state.level.EPThreshold}</strong>
            </div>
            <div>
              <small>{t.energy}</small>
              <strong>
                {state.player.energy} <small>/ 999</small>
              </strong>
            </div>
          </section>
          <section className="arena">
            <div className="enemy-icon" aria-hidden="true">
              ◇
            </div>
            <div>
              <p className="eyebrow">{state.enemy.id}</p>
              <h2>
                {state.result === "playing"
                  ? (intent?.current()?.name ?? t.noAction)
                  : t.ended}
              </h2>
              <p>
                {state.result === "playing"
                  ? intent?.current()?.description[language]
                  : t.locked}
              </p>
              <small>
                {t.nextIntent}: {intent?.next()?.name ?? t.none} ·{" "}
                {t.references}
              </small>
            </div>
            <button
              disabled={state.result !== "playing"}
              onClick={() => act(endTurn(state))}
            >
              {t.endTurn} →
            </button>
          </section>
          {state.result !== "playing" && (
            <section className="result" role="status">
              <h2>{state.result === "victory" ? t.victory : t.defeat}</h2>
              <p>
                {t.finalEP}: {state.ep} · {t.threshold} ≥{" "}
                {state.level.EPThreshold}
              </p>
              <button onClick={start}>{t.restart}</button>
            </section>
          )}
          <section>
            <div className="section-title">
              <h2>
                {t.hand} <small>{state.player.hand.length} / 99</small>
              </h2>
              <span>
                {t.drawPile} {state.player.drawPile.length} · {t.discardPile}{" "}
                {state.player.discardPile.length}
              </span>
            </div>
            <div className="cards">
              {state.player.hand.map((instance) => {
                const card = cards[instance.definitionId],
                  reason = cardUnavailable(state, instance);
                return (
                  <article className="card" key={instance.instanceId}>
                    <div className="section-title">
                      <b className="cost">{card.cost}</b>
                    </div>
                    <CardClassificationLabel
                      classification={card}
                      language={language}
                    />
                    <h3>{card.name[language]}</h3>
                    <img
                      className="card-art"
                      src={`${import.meta.env.BASE_URL}cards/${card.id}.svg`}
                      alt=""
                    />
                    <p>{card.description[language]}</p>
                    <details>
                      <summary>{t.details}</summary>
                      <small>
                        {t.instance}: {instance.instanceId}
                        <br />
                        {card.references.length
                          ? card.references.map((reference) => (
                              <a
                                key={reference.url}
                                href={reference.url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {t.researchReference} · {reference.title}
                              </a>
                            ))
                          : t.references}
                      </small>
                    </details>
                    <button
                      disabled={!!reason}
                      onClick={() => act(playCard(state, instance.instanceId))}
                    >
                      {reason ? errorText(reason) : t.play}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
          <p role="alert">{error ? errorText(error) : ""}</p>
          <section className="effects">
            <h2>{t.effects}</h2>
            <p>
              {t.energyPerTurn} +{state.modifiers.energyGainedPerTurn} ·{" "}
              {t.drawPerTurn} {state.modifiers.cardsDrawnPerTurn} ·{" "}
              {t.ongoingEP} {signed(state.modifiers.EPChangePerTurn)}
            </p>
            <p>
              {t.active}:{" "}
              {state.player.activeEffects
                .map((card) => cards[card.definitionId].name[language])
                .join(", ") || t.none}
            </p>
            <ul className="effect-art-list" aria-label={t.effectArt}>
              {state.modifierSources.map(({ kind, id }) => (
                <li key={`${kind}:${id}`}>
                  <img
                    className="card-art"
                    src={`${import.meta.env.BASE_URL}${kind === "card" ? "cards" : "enemy-actions"}/${id}.svg`}
                    alt=""
                  />
                  <small>{kind === "card" ? cards[id].name[language] : id}</small>
                  {kind === "card" && (
                    <CardClassificationLabel
                      classification={cards[id]}
                      language={language}
                    />
                  )}
                </li>
              ))}
            </ul>
            <p>
              {t.delayed}:{" "}
              {state.delayed
                .map((item) =>
                  language === "en"
                    ? `Start of round ${item.dueRound}: EP ${signed(item.effect.amount)}`
                    : `第 ${item.dueRound} 轮开始 EP ${signed(item.effect.amount)}`,
                )
                .join("; ") || t.none}
            </p>
          </section>
          <details>
            <summary>{t.log}</summary>
            <ol>
              {state.log.map((entry, i) => (
                <li key={i}>{formatLog(entry, language)}</li>
              ))}
            </ol>
          </details>
          <button className="secondary" onClick={start}>
            {t.restartLevel}
          </button>
        </>
      )}
      <aside>
        <details>
          <summary>{t.rules}</summary>
          <p>{t.rulesBody}</p>
        </details>
        <details>
          <summary>{t.concepts}</summary>
          <dl>
            {concepts[language].map(([term, description]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
          <p>{t.time}</p>
        </details>
      </aside>
      <footer>{t.footer}</footer>
    </main>
  );
}
