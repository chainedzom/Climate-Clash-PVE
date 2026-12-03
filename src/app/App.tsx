import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ActionResult, GameState, ModifierSource } from "../game/types";
import {
  playCard,
  endTurn,
} from "../game/core/battle";
import { cards } from "../game/cards/definitions";
import { findLevel, levels } from "../game/levels/catalog";
import { initializeLevel } from "../game/core/initializeLevel";
import { enemyActions } from "../game/enemies/definitions";
import { intentManager } from "../game/enemies/EnemyIntentManager";
import { concepts, formatLog, initialLanguage, messages, signed } from "./i18n";
import type { Language } from "./i18n";
import { Hand } from "./Hand";
import { CardClassificationLabel } from "./CardClassificationLabel";
import { ArtworkImage } from "./ArtworkImage";
import { placeholderArtwork, getArtworkPath, publicAssetUrl } from "./assets/artwork";

const postSurveyUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdZPQ80nPx5BlvbLNHrgYXArbIe1MxZZCGydhRH_UvxUl7S_Q/viewform";

export default function App() {
  const [state, setState] = useState<GameState | null>(null),
    [error, setError] = useState("");
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [page, setPage] = useState<"menu" | "survey" | "levels" | "description">("menu");
  const [selectedLevelId, setSelectedLevelId] = useState(1);
  const [battleVersion, setBattleVersion] = useState(0);
  const restartCancel = useRef<HTMLButtonElement>(null);
  const restartDialog = useRef<HTMLDialogElement>(null);
  const leaveDialog = useRef<HTMLDialogElement>(null);
  const selectedLevel = findLevel(selectedLevelId);
  const nextLevel = levels.slice(levels.findIndex((level) => level.id === selectedLevelId) + 1)
    .find((level) => !level.hidden);
  const t = messages[language];
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  useLayoutEffect(() => {
    if (battleVersion > 0) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [battleVersion]);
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
      setBattleVersion((version) => version + 1);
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
  // Derive temporary event artwork from live instances so expiration removes it.
  const effectArtworkSources = new Map<string, ModifierSource>();
  if (state) {
    for (const source of state.modifierSources) {
      effectArtworkSources.set(`${source.kind}:${source.id}`, source);
    }
    for (const card of state.player.activeEffects) {
      effectArtworkSources.set(`card:${card.definitionId}`, { kind: "card", id: card.definitionId });
    }
  }
  const ongoingEP = state ? state.modifiers.EPChangePerTurn + state.ongoingEffects
    .filter((effect) => effect.remaining > 0 && effect.startRound <= state.round &&
      (!effect.resource || effect.resource === "ep"))
    .reduce((total, effect) => total + effect.amount, 0) : 0;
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
          <button onClick={() => setPage("survey")}>{t.start}</button>
        </section>
      ) : !state && page === "survey" ? (
        <section className="level-page" aria-labelledby="survey-title">
          <h2 id="survey-title">{t.surveyTitle}</h2>
          <p>{t.surveyIntro}</p>
          <p>
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSdZPQ80nPx5BlvbLNHrgYXArbIe1MxZZCGydhRH_UvxUl7S_Q/formResponse"
              target="_blank" rel="noopener noreferrer">{t.surveyLink}</a>
          </p>
          <p>{t.surveyContinue}</p>
          <button onClick={() => setPage("levels")}>{t.levelSelection}</button>
        </section>
      ) : !state ? (
        <section className="level-page">
          {page === "levels" ? (
            <>
              <h2>{t.levelSelection}</h2>
              <div className="level-grid">
                {levels.filter((level) => !level.hidden).map((level) => (
                  <button key={level.id} className="level-option"
                    aria-current={selectedLevelId === level.id ? "true" : undefined}
                    onClick={() => {
                      setSelectedLevelId(level.id);
                      setPage("description");
                      setError("");
                    }}>
                    <span>{t.level} {level.id}</span>
                    <strong>{level.title[language]}</strong>
                    <span className="level-availability" data-available={level.implemented}>{level.implemented ? t.available : t.comingSoon}</span>
                  </button>
                ))}
              </div>
              <p>{t.postSurveyPrompt}</p>
              <p><a href={postSurveyUrl} target="_blank" rel="noopener noreferrer">{t.postSurveyLink}</a></p>
              <button className="secondary" onClick={() => setPage("menu")}>{t.backMenu}</button>
            </>
          ) : (
            <>
              <p className="eyebrow">{t.level} {selectedLevelId}</p>
              <h2>{selectedLevel?.title[language] ?? t.invalidLevel}</h2>
              <p className="level-availability" data-available={!!selectedLevel?.implemented}>
                {selectedLevel?.implemented ? t.available : t.comingSoon}
              </p>
              <div className="level-content">
                <div>
                  <p className="level-description">{selectedLevel?.description[language]}</p>
                  {selectedLevel?.showPostSurvey && (
                    <p className="level-survey"><a href={postSurveyUrl} target="_blank" rel="noopener noreferrer">{t.postSurveyLink}</a></p>
                  )}
                </div>
                {selectedLevel && (
                  <ArtworkImage
                    className="level-illustration"
                    path={selectedLevel.illustration}
                    alt={`${t.levelIllustration} · ${t.level} ${selectedLevel.id} · ${selectedLevel.title[language]}`}
                    width={640}
                    height={360}
                  />
                )}
              </div>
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
              <strong aria-live="polite">
                <span>{state.ep}</span>{" "}
                <small>{t.epPerTurn.replace("{amount}", signed(ongoingEP))}</small>
              </strong>
            </div>
            <div>
              <small>{t.threshold}</small>
              <strong>≥ {state.level.EPThreshold}</strong>
            </div>
          </section>
          <section className="arena">
            <div className="intent-text">
              <p className="eyebrow">{state.enemy.id}</p>
              <h2>
                {state.result === "playing"
                  ? (intent?.current()?.name[language] ?? t.noAction)
                  : t.ended}
              </h2>
              {state.result === "playing" && intent?.current()?.Hard_Hit && <span className="badge hard-hit-badge">{t.hardHit}</span>}
              <p>
                {state.result === "playing"
                  ? intent?.current()?.description[language]
                  : t.locked}
              </p>
              {state.result === "playing" && intent?.current()?.environmentalDescription[language].split("\n\n").filter(Boolean).map((paragraph, index) => (
                <p className="intent-context" key={index}>{paragraph}</p>
              ))}
              <small>
                {t.nextIntent}: {intent?.next()?.name[language] ?? t.none}
                {intent?.next()?.Hard_Hit ? ` (${t.hardHit})` : ""} {" "}
                {t.references}
              </small>
            </div>
            <ArtworkImage className="intent-art"
              path={state.result === "playing" && intent?.current()
                ? getArtworkPath("enemy", intent.current()!.id) : placeholderArtwork}
              alt={state.result === "playing" && intent?.current()
                ? `${t.intentIllustration}: ${intent.current()?.name[language]}`
                : t.intentIllustrationEnded} />
          </section>
          {state.result !== "playing" && (
            <section className="result" role="status">
              <div className="result-summary">
                <h2>{state.result === "victory" ? t.victory : t.defeat}</h2>
                <p>
                  {t.finalEP}: {state.ep} · {t.threshold} ≥{" "}
                  {state.level.EPThreshold}
                </p>
              </div>
              {state.result === "defeat" && <button onClick={start}>{t.restart}</button>}
              {state.result === "victory" && nextLevel && (
                <button onClick={() => {
                  setState(null);
                  setError("");
                  setSelectedLevelId(nextLevel.id);
                  setPage("description");
                  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                }}>{t.nextLevel}</button>
              )}
            </section>
          )}
          <Hand key={`${battleVersion}:${state.round}:${state.result}`}
            endTurnControl={<button className="end-turn" disabled={state.result !== "playing"}
              onClick={() => act(endTurn(state))}>{t.endTurn} →</button>}
            state={state} language={language} onPlay={(id) => {
              const result = playCard(state, id);
              act(result);
              return result.success;
            }} />
          <p role="alert">{error ? errorText(error) : ""}</p>
          <section className="effects">
            <h2>{t.effects}</h2>
            <p>
              {t.energyPerTurn} +{state.modifiers.energyGainedPerTurn} ·{" "}
              {t.drawPerTurn} {state.modifiers.cardsDrawnPerTurn} ·{" "}
              {t.ongoingEP} {signed(ongoingEP)}
            </p>
            <p>
              {t.active}:{" "}
              {state.player.activeEffects
                .map((card) => cards[card.definitionId].name[language])
                .join(", ") || t.none}
            </p>
            <ul className="effect-art-list" aria-label={t.effectArt}>
              {Array.from(effectArtworkSources.values()).map(({ kind, id }) => (
                <li key={`${kind}:${id}`}>
                  <ArtworkImage
                    className="card-art"
                    path={getArtworkPath(kind, id)}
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
            <p>{t.scheduled}:</p>
            <ul>
              {state.ongoingEffects.map((effect, index) => (
                <li key={index}>
                  {effect.source.kind === "card" ? t.playerSource : t.enemySource}: {effect.source.kind === "card"
                    ? cards[effect.source.id].name[language]
                    : enemyActions[effect.source.id].name?.[language] ?? effect.source.id}
                  {` · ${effect.resource === "energy" ? t.energy : effect.resource === "draw" ? t.drawPerTurn : "EP"} ${signed(effect.amount)} · ${t.remaining}: ${effect.remaining} · ${t.begins}: ${effect.startRound} · ${effect.resource && effect.resource !== "ep" ? t.turnStart : t.afterEnemy}`}
                </li>
              ))}
            </ul>
            {state.delayed.length > 0 && <p>
              {t.delayed}:{" "}
              {state.delayed
                .map((item) =>
                  language === "en"
                    ? `Start of round ${item.dueRound}: EP ${signed(item.effect.amount)}`
                    : `第 ${item.dueRound} 轮开始 EP ${signed(item.effect.amount)}`,
                )
                .join("; ")}
            </p>}
          </section>
          <details>
            <summary>{t.log}</summary>
            <ol>
              {state.log.map((entry, i) => (
                <li key={i}>{formatLog(entry, language)}</li>
              ))}
            </ol>
          </details>
          <button className="secondary restart-level" onClick={() => {
            restartDialog.current?.showModal();
            restartCancel.current?.focus();
          }}>
            {t.restartLevel}
          </button>
          <dialog ref={restartDialog} aria-labelledby="restart-warning" className="leave-dialog">
            <p id="restart-warning">{t.restartWarning}</p>
            <div className="level-navigation">
              <button onClick={() => {
                restartDialog.current?.close();
                start();
              }}>{t.restart}</button>
              <button ref={restartCancel} onClick={() => restartDialog.current?.close()}>{t.cancelCard}</button>
            </div>
          </dialog>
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
      <aside className="game-qr" aria-label={t.scanToPlay}>
        <details open>
          <summary>{t.scanToPlay}</summary>
          <img src={publicAssetUrl("climate-clash-qr.png")} alt={t.gameQrAlt} width={720} height={720} />
        </details>
      </aside>
    </main>
  );
}
