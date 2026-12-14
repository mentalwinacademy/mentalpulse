import { useEffect, useRef, useState } from "react";
import type { Session, Unit } from "../domain/types";
import { elapsed, timeLabel } from "../domain/missions";

export interface LiveProps {
  unit: Unit;
  state: Session;
  index: number;
  now: number;
  saveState: string;
  projectorState: string;
  opened?: string[];
  incident?: readonly (readonly string[])[];
  failed?: boolean;
  remember: (field: "notes" | "pjt", index: number, value: string) => void;
}
export function Clock({
  unit,
  state,
  index,
  now,
  projection = false,
  compact = false,
}: Omit<LiveProps, "saveState" | "remember" | "projectorState"> & {
  projection?: boolean;
  compact?: boolean;
}) {
  const step = unit.steps[index]!;
  const spent = elapsed({ ...state, i: index }, now),
    remaining = step.min * 60 - spent;
  const total =
    ((state.pausedAt ? Date.parse(state.pausedAt) : now) -
      Date.parse(state.start || "")) /
    1000;
  const planned = unit.steps
    .slice(0, index)
    .reduce((sum, item) => sum + item.min * 60, 0);
  const gap = Math.round(total - planned - spent);
  return (
    <>
      <b
        id="en-step"
        className={projection && !compact ? "pj-timer" : undefined}
        aria-label="Temps restant"
        style={{ color: remaining < 0 ? "#b03a1a" : undefined }}
      >
        {timeLabel(remaining)}
      </b>
      {!projection ? (
        <>
          <div id="en-delta" role="status">
            {state.pausedAt ? (
              <strong>En pause — chrono arrêté</strong>
            ) : Math.abs(gap) < 60 ? (
              <span className="en-ok">Dans le rythme</span>
            ) : gap > 0 ? (
              <span className="en-late">
                {Math.round(gap / 60)} min de retard sur le déroulé
              </span>
            ) : (
              <span className="en-ok">
                {Math.round(-gap / 60)} min d’avance
              </span>
            )}
          </div>
          <p className="en-mut" id="en-tot">
            Écoulé {timeLabel(total)} sur {timeLabel(unit.dur * 60)}
          </p>
        </>
      ) : null}
    </>
  );
}
export function LiveSession({
  unit,
  state,
  index,
  now,
  saveState,
  projectorState,
  remember,
  incident,
  failed,
  opened = [],
}: LiveProps) {
  const step = unit.steps[index]!,
    next = unit.steps[index + 1];
  const note = state.notes?.[index] || "";
  const projected = state.pjt?.[index] || "";
  const [planOpen, setPlanOpen] = useState(opened.includes("en-live-plan")),
    [projectionOpen, setProjectionOpen] = useState(
      opened.includes("en-live-projection"),
    );
  const planTrigger = useRef<HTMLButtonElement>(null);
  const planClose = useRef<HTMLButtonElement>(null);
  function closePlan() { setPlanOpen(false); requestAnimationFrame(() => planTrigger.current?.focus({ preventScroll: true })); }
  useEffect(() => { if (planOpen) planClose.current?.focus({ preventScroll: true }); }, [planOpen]);
  // The controller owns mission persistence. React alone owns the editable DOM.
  return (
    <div
      style={{ display: "contents" }}
      data-react-enterprise="live"
      onInput={(e) => e.stopPropagation()}
      onChange={(e) => e.stopPropagation()}
    >
      <div className="en-live-tools">
        <div className="en-live-tools-in">
          <span>
            Étape {index + 1} sur {unit.steps.length}
          </span>
          <Clock
            unit={unit}
            state={state}
            index={index}
            now={now}
            projection
            compact
          />
          {state.pausedAt ? (
            <strong className="en-clock-state">En pause</strong>
          ) : null}
          <button className="sm" data-act={state.pausedAt ? "pzend" : "pz"}>
            {state.pausedAt ? "Reprendre" : "Pause"}
          </button>
          <button
            className="sm"
            aria-expanded={planOpen}
            aria-controls="en-live-plan"
            aria-haspopup="dialog"
            ref={planTrigger}
            data-act="plan"
            onClick={(e) => {
              e.stopPropagation();
              setPlanOpen(!planOpen);
            }}
          >
            Étapes
          </button>
          <button
            className="sm"
            aria-expanded={projectionOpen}
            aria-controls="en-live-projection"
            data-act="projection"
            onClick={(e) => {
              e.stopPropagation();
              setProjectionOpen(!projectionOpen);
            }}
          >
            Écran groupe
          </button>
        </div>
      </div>
      <div className="en-body en-live-body">
        <section
          id="en-save-recovery"
          className="en-al en-noprint"
          role="status"
          hidden={!failed}
        >
          <b>Modifications non enregistrées</b>
          <p>
            Le brouillon reste dans cet écran. Télécharge-le avant de quitter ou
            libère de la place puis réessaie.
          </p>
          <div className="en-actions">
            <button data-act="saveretry">Réessayer</button>
            <button data-act="savedraft">Télécharger le brouillon</button>
          </div>
        </section>
        {incident ? (
          <div className="en-ex">
            <button className="sm" data-act="exitx" style={{ float: "right" }}>
              Fermer
            </button>
            <strong>Cas de sortie : on s'arrête et on s'organise</strong>
            {incident.map((row, i) => (
              <span key={i}>
                <b>{row[0]}</b>
                {row[1]}
              </span>
            ))}
            <p className="en-mut">
              Dans tous les cas : noter au journal « point de vigilance » sans
              noms, ne rien promettre sur la confidentialité au-delà du cadre,
              orienter vers le professionnel ou le service compétent. Ce n'est
              pas un conseil juridique.
            </p>
          </div>
        ) : null}
        <div className="en-layout">
          <section className="en-script">
            <span className="en-bad" id="en-kind">
              {step.k}
            </span>
            <h2 tabIndex={-1} id="en-live-title">
              {step.t} <span className="en-mut">({step.min} min)</span>
            </h2>
            {step.dire ? (
              <>
                <h3>À dire</h3>
                <div className="en-say">{step.dire}</div>
              </>
            ) : null}
            <h3>À faire</h3>
            <ul>
              {step.faire.map((text, i) => (
                <li key={i}>{text}</li>
              ))}
            </ul>
          </section>
          <aside className="en-side" aria-label="Repères de l’animateur">
            <Timing unit={unit} state={state} index={index} now={now} />
            {step.tips?.length ? (
              <details
                className="en-det"
                id="en-live-tips"
                open={innerWidth >= 1100 || undefined}
              >
                <summary>Repères</summary>
                <div className="en-al">
                  {step.tips.map((text, i) => (
                    <div key={i}>{text}</div>
                  ))}
                </div>
              </details>
            ) : null}
            <button className="sm en-plan-link" type="button" onClick={() => setPlanOpen(true)}>Sommaire des étapes</button>
            <div className="en-steps-layer" hidden={!planOpen} role={planOpen ? "dialog" : undefined} aria-modal={planOpen ? true : undefined} aria-labelledby="en-steps-title"
              onKeyDown={e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closePlan(); } }}
              onClick={e => { if (e.target === e.currentTarget) { e.stopPropagation(); closePlan(); } }}>
            <section className="en-steps-card" id="en-live-plan">
              <h2 id="en-steps-title">Sommaire des étapes</h2>
              <button className="sm en-steps-close" type="button" ref={planClose} onClick={closePlan}>Fermer les étapes</button>
              <ol>
                {unit.steps.map((item, i) => (
                  <li key={i}>
                    <button
                      className="sm"
                      data-act="jump"
                      data-j={i}
                      aria-current={i === index ? "step" : undefined}
                      onClick={() => { if (i === index) closePlan(); }}
                    >
                      {item.t} · {item.min} min
                      {i === index ? " — en cours" : ""}
                    </button>
                  </li>
                ))}
              </ol>
              <p className="en-mut">
                Le temps de chaque étape est conservé pendant les
                allers-retours. Un saut ne marque pas les étapes intermédiaires
                comme effectuées.
              </p>
              <button className="sm" data-act="resetstep">
                Remettre le chrono de cette étape à zéro
              </button>
            </section></div>
            <details
              className="en-det"
              id="en-live-projection"
              open={projectionOpen}
              onToggle={(e) => setProjectionOpen(e.currentTarget.open)}
            >
              <summary>Projection (facultatif)</summary>
              <p id="en-projector-state" className="en-mut" role="status">
                {projectorState}
              </p>
              <p className="en-mut">
                Aperçu public : le titre, le temps restant et le texte
                ci-dessous. Tes notes et tes consignes restent ici.
              </p>
              <div className="en-card">
                <b>{step.t}</b>
                {step.pj?.length ? (
                  <ul>
                    {step.pj.map((text, i) => (
                      <li key={i}>{text}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <label>
                Texte à afficher au groupe (facultatif)
                <textarea
                  data-pj={index}
                  value={projected}
                  onChange={(e) => {
                    remember("pjt", index, e.target.value);
                  }}
                />
              </label>
              <div className="en-actions">
                <button className="pr sm" data-act="proj2">
                  Ouvrir sur le 2e écran
                </button>
                <button className="sm" data-act="proj">
                  Projeter cette étape (recopie d’écran)
                </button>
              </div>
              <p className="en-mut">
                Déplace la nouvelle fenêtre sur le projecteur puis clique dedans
                pour passer en plein écran.
              </p>
            </details>
            <div className="en-actions">
              <button className="sm" data-act="pausequit">
                Mettre en pause et quitter
              </button>
            </div>
            <p className="en-mut">
              Réduire ferme cette fenêtre ; le chrono continue s’il est actif.
            </p>
            <label>
              Note interne (sans nom)
              <textarea
                data-note={index}
                placeholder="Ce que je veux retenir de cette étape"
                value={note}
                onChange={(e) => {
                  remember("notes", index, e.target.value);
                }}
              />
            </label>
            <p className="en-mut" data-en-save role="status">
              {saveState}
            </p>
          </aside>
        </div>
      </div>
      <div className="en-footer">
        <div className="en-footer-in">
          <div className="en-g">
            <button data-act="prev" disabled={index === 0}>
              ‹ Étape précédente
            </button>
            {next ? (
              <button className="pr" data-act="next">
                Étape suivante ›
              </button>
            ) : (
              <button className="pr" data-act="finish">
                Terminer et faire le bilan
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="en-next">
        {next ? (
          <p className="en-mut">
            À suivre : {next.t} ({next.min} min)
          </p>
        ) : null}
      </div>
    </div>
  );
}
function Timing(props: Parameters<typeof Clock>[0]) {
  const spent = elapsed({ ...props.state, i: props.index }, props.now);
  const total =
    ((props.state.pausedAt ? Date.parse(props.state.pausedAt) : props.now) -
      Date.parse(props.state.start || "")) /
    1000;
  const gap = Math.round(
    total -
      props.unit.steps
        .slice(0, props.index)
        .reduce((sum, step) => sum + step.min * 60, 0) -
      spent,
  );
  return (
    <>
      <div id="en-delta" role="status">
        {props.state.pausedAt ? (
          <strong>En pause — chrono arrêté</strong>
        ) : Math.abs(gap) < 60 ? (
          <span className="en-ok">Dans le rythme</span>
        ) : (
          <span className={gap > 0 ? "en-late" : "en-ok"}>
            {Math.round(Math.abs(gap) / 60)} min{" "}
            {gap > 0 ? "de retard sur le déroulé" : "d’avance"}
          </span>
        )}
      </div>
      <p className="en-mut" id="en-tot">
        Écoulé {timeLabel(total)} sur {timeLabel(props.unit.dur * 60)}
      </p>
    </>
  );
}
export function Projection({
  unit,
  state,
  index,
  now,
  slave,
}: Omit<LiveProps, "saveState" | "remember" | "projectorState"> & {
  slave: boolean;
}) {
  const step = unit.steps[index]!,
    next = unit.steps[index + 1];
  const lines = [
    ...(step.pj || []),
    ...(state.pjt?.[index] || "").split("\n").filter((text) => text.trim()),
  ];
  const resumeAt = new Date(
    now + (step.min * 60 - elapsed({ ...state, i: index }, now)) * 1000,
  );
  return (
    <div className="en-proj" data-react-enterprise="projection">
      <div className="pj-top">
        <span>{unit.t}</span>
        <span>
          Étape {index + 1} / {unit.steps.length}
        </span>
      </div>
      <div className="pj-t">{step.t}</div>
      <Clock unit={unit} state={state} index={index} now={now} projection />
      <div className="pj-body">
        {state.pausedAt ? (
          <div
            className="pj-t"
            style={{ textAlign: "center", marginTop: "8vh" }}
          >
            Pause
          </div>
        ) : step.k === "Pause" ? (
          <div
            className="pj-t"
            style={{ textAlign: "center", marginTop: "6vh" }}
          >
            Reprise à {String(resumeAt.getHours()).padStart(2, "0")}:
            {String(resumeAt.getMinutes()).padStart(2, "0")}
          </div>
        ) : (
          lines.map((text, i) => (
            <div className="pj-l" key={i}>
              {text}
            </div>
          ))
        )}
      </div>
      {next ? <div className="pj-next">Ensuite : {next.t}</div> : null}
      {!slave ? (
        <div className="pj-ctl">
          <button data-act="prev" disabled={index === 0}>
            ‹
          </button>
          <button data-act="unproj">Quitter la projection</button>
          <button data-act={next ? "next" : "finish"}>
            {next ? "›" : "Fin"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
