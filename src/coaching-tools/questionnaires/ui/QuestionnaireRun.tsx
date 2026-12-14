import { Fragment, useEffect, useRef, useState } from "react";
import { AutoGrowTextarea } from "../../../ui/AutoGrowTextarea";
import { LocalSaveStatus } from "../../../core/storage/LocalSaveStatus";
export interface Answer {
  text?: string;
  score?: number | null;
  parts?: (number | null)[];
}
interface Scale {
  min: number;
  max: number;
}
interface Item {
  id: string;
  code: string;
  prompt: string;
  hint?: string;
  split?: string[];
  hasText?: boolean;
  textPlaceholder?: string;
  textPlaceholderVous?: string;
  noScale?: boolean;
  scaleTitle?: string;
  labelled?: boolean;
  skipWhen?: { id: string; eq: number };
  label: string;
  low?: string;
  high?: string;
  scale: Scale;
}
interface Section {
  id: string;
  title: string;
  intro?: string;
  noNum?: boolean;
  items: Item[];
}
export interface RunState {
  title: string;
  instructions: string;
  name: string;
  sport: string;
  sportLabel: string;
  parent: boolean;
  vous: boolean;
  recipient: boolean;
  anonymous?: boolean;
  disclosure: string;
  offline: boolean;
  session: {
    id: string;
    date: string;
    seance?: string;
    majeur?: boolean | null;
    thermo?: number | null;
    answers: Record<string, Answer>;
    recipientFirst?: string;
    recipientLast?: string;
  };
  sections: Section[];
  dimensions: boolean;
  textOnly: boolean;
  mode?: string;
  modeDescription: string;
  modes?: { id: string; label: string }[];
  choice?: { label: string; hint?: string; options: [string, string][] };
  choiceValue?: string | null;
  thermometer?: Scale & { label: string; low: string; high: string };
  progress: {
    done: number;
    total: number;
    complete: boolean;
    missing: {
      id: string;
      text?: string;
      hasText?: boolean;
      textOptional?: boolean;
    }[];
    thermo: boolean;
  };
  bicycle?: { image: string; zones: Record<string, [number, number]> };
  testId: string;
  saveStatus: string;
  sendStatus: string;
  sending: boolean;
  canUndo?: boolean;
  retry: boolean;
  identityErrors: string[];
  update: (
    kind: string,
    key: string,
    value: string | number | boolean,
    index?: number,
  ) => void;
  onSend: () => void;
}
function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  );
}
/** Sticky progress observes its own anchor and releases observers/listeners on navigation. */
function useProgress(host: React.RefObject<HTMLDivElement | null>) {
  const compact = useRef<() => void>(() => {});
  useEffect(() => {
    const box = host.current,
      prog = box?.querySelector<HTMLElement>(".tm-prog"),
      anchor = box?.querySelector(".tm-prog-anchor");
    if (!box || !prog || !anchor) return;
    let frame = 0,
      offset = -1,
      io: IntersectionObserver | undefined;
    function height() {
      const h = prog!.getBoundingClientRect().height;
      if (h)
        box!.style.setProperty(
          "--tm-progress-height",
          Math.ceil(h + 12) + "px",
        );
    }
    function setCompact(on: boolean) {
      prog!.classList.toggle("compact", on);
      height();
    }
    function update() {
      const top = parseFloat(getComputedStyle(prog!).top) || 0;
      setCompact(anchor!.getBoundingClientRect().top < top - 1);
      if (window.IntersectionObserver && offset !== top) {
        offset = top;
        io?.disconnect();
        io = new IntersectionObserver(update, {
          rootMargin: `-${top}px 0px 0px 0px`,
        });
        io.observe(anchor!);
      }
    }
    function queue() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    compact.current = () => setCompact(true);
    const ro = new ResizeObserver(queue);
    ro.observe(prog);
    const header = document.querySelector(".appbar");
    if (header) ro.observe(header);
    if (!window.IntersectionObserver)
      window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    queue();
    return () => {
      cancelAnimationFrame(frame);
      io?.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", queue);
      window.removeEventListener("scroll", queue);
      compact.current = () => {};
    };
  }, [host]);
  return compact;
}
function Bicycle({
  data,
  answers,
  onSelect,
}: {
  data: NonNullable<RunState["bicycle"]>;
  answers: Record<string, Answer>;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <p className="tm-hint">
        Touche un numéro pour aller à la question correspondante. Les couleurs
        apparaissent avec tes notes.
      </p>
      <div id="vl-draw">
        <svg
          viewBox="0 0 768 475"
          role="img"
          aria-label="Vélo avec 13 éléments numérotés"
          style={{
            width: "100%",
            maxWidth: 520,
            height: "auto",
            display: "block",
            margin: "8px auto",
            background: "#fff",
            borderRadius: 14,
          }}
        >
          <image href={data.image} x={0} y={0} width={768} height={475} />
          <g id="vl-g">
            {Object.entries(data.zones).map(([id, [x, y]]) => {
              const score = answers[id]?.score,
                colour =
                  score == null
                    ? "#6b7785"
                    : score >= 7
                      ? "#2e9e5b"
                      : score <= 4
                        ? "#d98a1f"
                        : "#3b7dd8";
              return (
                <g
                  key={id}
                  style={{ cursor: "pointer" }}
                  tabIndex={0}
                  role="button"
                  data-vz={id}
                  aria-label={"Élément " + id.slice(1)}
                  onClick={() => onSelect(id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(id);
                    }
                  }}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r={22}
                    fill={colour}
                    stroke="#fff"
                    strokeWidth={2.5}
                  />
                  <text
                    x={x}
                    y={y + 8}
                    textAnchor="middle"
                    fontSize={23}
                    fontWeight={700}
                    fill="#fff"
                    fontFamily="sans-serif"
                  >
                    {id.slice(1)}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
}
export function QuestionnaireRun({ state: s }: { state: RunState }) {
  const host = useRef<HTMLDivElement>(null),
    compact = useProgress(host),
    [navOpen, setNavOpen] = useState(false),
    se = s.session,
    c = s.progress,
    pct = c.total ? Math.round((c.done / c.total) * 100) : 0,
    onlyThermo = c.thermo && !c.missing.length;
  const onScaleKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
    const current = buttons.indexOf(event.target as HTMLButtonElement);
    if (current < 0 || !buttons.length) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (current + (event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next]?.click();buttons[next]?.focus();
  };
  const jump = (id: string, wantText = false) => {
    const question = Array.from(
      host.current?.querySelectorAll<HTMLElement>("[data-question]") || [],
    ).find((el) => el.dataset.question === id);
    if (question) {
      compact.current();
      question.scrollIntoView({ block: "start" });
      (
        question.querySelector<HTMLElement>(
          wantText ? "textarea" : "input,button",
        ) || question
      ).focus({ preventScroll: true });
    }
  };
  const jumpMissing = () => {
    const item = c.missing[0];
    if (item)
      jump(
        item.id,
        !!(
          s.textOnly ||
          (item.hasText !== false && !item.textOptional && !item.text)
        ),
      );
    else if (c.thermo) {
      const el = host.current?.querySelector<HTMLElement>("[data-thermo]");
      if (el) {
        compact.current();
        el.scrollIntoView({ block: "start" });
        (el.querySelector("button") || el).focus({ preventScroll: true });
      }
    }
  };
  const scale = (it: Item, a: Answer) =>
    Array.from({ length: it.scale.max - it.scale.min + 1 }, (_, i) => {
      const n = i + it.scale.min;
      return (
        <button
          type="button"
          key={n}
          className={a.score === n ? "on" : ""}
          data-score={it.id}
          data-v={n}
          aria-pressed={a.score === n}
          tabIndex={a.score === n || a.score == null && n === it.scale.min ? 0 : -1}
          onClick={() => s.update("score", it.id, n)}
        >
          {n}
        </button>
      );
    });
  const choicesOf = (it: Item): [number, string][] | null => {
    if (!it.labelled || !it.scaleTitle) return null;
    const out: [number, string][] = [];
    const re = /(\d+)\s*=\s*(.+?)(?=,\s*\d+\s*=|$)/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(it.scaleTitle))) out.push([Number(m[1]), (m[2] ?? "").trim()]);
    for (let n = it.scale.min; n <= it.scale.max; n++)
      if (!out.some((c) => c[0] === n)) return null;
    return out.filter((c) => c[0] >= it.scale.min && c[0] <= it.scale.max);
  };
  let blockNumber = 0;
  return (
    <div
      ref={host}
      data-react-questionnaire="run"
      data-workspace={s.sport === "coach" ? "supervision" : s.sport === "cabinet" ? "cabinet" : "athletes"}
      style={{ display: "contents" }}
    >
      <h2>{s.title}</h2>
      <details className="tm-run-instructions" open={s.recipient || undefined}>
        <summary>Consignes du questionnaire</summary>
      <p className="lead">
        {s.recipient ? (
          <>
            {s.instructions} Tes réponses sont enregistrées sur cet appareil et
            envoyées chiffrées à ton accompagnant uniquement à ta demande.
          </>
        ) : (
          <>
            {s.name} · {s.sportLabel || "sport non renseigné"}. {s.instructions}{" "}
            Les réponses sont enregistrées automatiquement sur cet appareil.
          </>
        )}
      </p>
      </details>
      {s.disclosure && <p className="box no-print">{s.disclosure}</p>}
      {s.offline && (
        <p className="box warn">
          Connexion non vérifiée. Tu peux poursuivre ton brouillon ; une
          connexion sera nécessaire pour l’envoyer.
        </p>
      )}
      <div className="tm-prog-anchor" aria-hidden="true" />
      <div className="tm-prog no-print">
        <div className="tm-prog-row">
          <div className="tm-progress-copy">
          <b id="tm-ptxt" role="status" aria-live="polite">
            {c.done} / {c.total}
            {s.textOnly ? " réponses" : " notes"}
            {c.complete ? " · terminé" : ""}
          </b>
          {!s.recipient && <LocalSaveStatus />}
          </div>
          <button
            type="button"
            className="sec tm-mini"
            id="tm-first-missing"
            hidden={c.complete}
            aria-label={
              onlyThermo
                ? "Renseigner le thermomètre"
                : "Aller à la première réponse manquante"
            }
            onClick={jumpMissing}
          >
            {onlyThermo ? "Thermomètre" : "À compléter"}
          </button>
        </div>
        <div
          className="bar"
          role="progressbar"
          aria-label="Progression du questionnaire"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <i id="tm-pbar" style={{ width: pct + "%" }} />
        </div>
        <details
          className="tm-block-nav"
          open={navOpen}
          onToggle={(e) => setNavOpen(e.currentTarget.open)}
        >
          <summary aria-label="Aller à un bloc">
            <span className="tm-nav-full">Aller à un bloc</span>
            <span className="tm-nav-short" aria-hidden="true">
              Blocs
            </span>
          </summary>
          <div className="actions">
            {s.sections.map((sec, i) => (
              <button
                type="button"
                className="sec tm-mini"
                data-block={i}
                key={sec.id}
                onClick={() => {
                  setNavOpen(false);
                  const el = host.current?.querySelector<HTMLElement>(
                    "#tm-block-" + i,
                  );
                  if (el) {
                    compact.current();
                    el.scrollIntoView({ block: "start" });
                    el.focus({ preventScroll: true });
                  }
                }}
              >
                {sec.title}
              </button>
            ))}
          </div>
        </details>
      </div>
      {s.recipient && (
        <div className="card">
          {!s.anonymous && (<>
          <h3>Ton identité</h3>
          <div className="grid g2">
            {(["recipientFirst", "recipientLast"] as const).map((key, i) => (
              <div key={key}>
                <label className="q" htmlFor={i ? "ath-nom" : "ath-pre"}>
                  {i ? "Nom" : "Prénom"} (obligatoire)
                </label>
                <input
                  id={i ? "ath-nom" : "ath-pre"}
                  autoComplete={i ? "family-name" : "given-name"}
                  maxLength={i ? 120 : 80}
                  required
                  value={se[key] || ""}
                  aria-describedby="ath-st"
                  aria-invalid={s.identityErrors.includes(key) || undefined}
                  onChange={(e) => s.update("identity", key, e.target.value)}
                />
              </div>
            ))}
          </div>
          <p className="tm-mut">
            Ton accompagnant utilise ton identité pour ranger tes réponses dans
            ton dossier. Elle est chiffrée avec elles.
          </p>
          </>)}
          <p id="recipient-save" role="status">
            {s.saveStatus}
          </p>
        </div>
      )}
      {(!s.recipient || s.thermometer) && (
        <div className="card" style={{ marginBottom: 12 }}>
          {!s.recipient && (
            <>
              <details className="tm-session-context" open={s.choice || s.modes ? true : undefined}>
                <summary>Date et contexte · {se.date ? se.date.split("-").reverse().join("/") : "Date à renseigner"}{se.seance ? " · Séance " + se.seance : ""}{s.sport !== "coach" && !s.parent ? se.majeur == null ? " · Majorité à préciser" : se.majeur ? " · Majeur" : " · Mineur" : ""}</summary>
              <div className="grid g2">
                <div>
                  <label className="q" htmlFor="tm-date">
                    Date de la passation
                  </label>
                  <input
                    type="date"
                    id="tm-date"
                    value={se.date || ""}
                    onChange={(e) =>
                      s.update("session", "date", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className="q" htmlFor="tm-seance">
                    N° de séance
                  </label>
                  <input
                    type="text"
                    id="tm-seance"
                    value={se.seance || ""}
                    placeholder="Ex : 1"
                    onChange={(e) =>
                      s.update("session", "seance", e.target.value)
                    }
                  />
                </div>
              </div>
              {s.sport !== "coach" && !s.parent && (
                <>
                  <span className="q" style={{ marginTop: 12 }}>
                    {s.sport === "cabinet" ? "Client" : "Athlète"} majeur ?
                  </span>
                  <div
                    className="segc"
                    role="group"
                    aria-label="Athlète majeur"
                  >
                    {[true, false].map((m) => (
                      <button
                        type="button"
                        key={String(m)}
                        className={se.majeur === m ? "on" : ""}
                        data-majeur={m ? "1" : "0"}
                        onClick={() => s.update("adult", "majeur", m)}
                      >
                        {m ? "Oui" : "Non"}
                      </button>
                    ))}
                  </div>
                  <p className="tm-mut" style={{ marginTop: 6 }}>
                    Adapte la formulation des questions sur la famille et le
                    stress.
                  </p>
                </>
              )}
              {s.choice && (
                <>
                  <span className="q" style={{ marginTop: 12 }}>
                    {s.choice.label}
                  </span>
                  <div
                    className="segc"
                    role="group"
                    aria-label={s.choice.label}
                  >
                    {s.choice.options.map(([key, label]) => (
                      <button
                        type="button"
                        key={key}
                        className={s.choiceValue === key ? "on" : ""}
                        data-choice={key}
                        onClick={() => s.update("choice", "", key)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  {s.choice.hint && (
                    <p className="tm-mut" style={{ marginTop: 6 }}>
                      {s.choice.hint}
                    </p>
                  )}
                </>
              )}
              {s.modes && (
                <>
                  <span className="q" style={{ marginTop: 12 }}>
                    Version du test
                  </span>
                  <div
                    className="segc"
                    role="group"
                    aria-label="Version du test"
                  >
                    {s.modes.map((m) => (
                      <button
                        type="button"
                        key={m.id}
                        className={s.mode === m.id ? "on" : ""}
                        data-mode={m.id}
                        onClick={() => s.update("mode", "mode", m.id)}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <p className="tm-mut" style={{ marginTop: 6 }}>
                    {s.modeDescription}
                  </p>
                </>
              )}
              </details>
            </>
          )}
          {s.thermometer && (
            <>
              <h3 style={{ marginTop: 14 }}>Thermomètre global</h3>
              <p style={{ margin: "2px 0 6px" }}>{s.thermometer.label}</p>
              <div className="tm-scale" data-thermo="1" role="group" aria-label={s.thermometer.label} onKeyDown={onScaleKey}>
                {Array.from(
                  { length: s.thermometer.max - s.thermometer.min + 1 },
                  (_, i) => {
                    const n = i + s.thermometer!.min;
                    return (
                      <button
                        type="button"
                        key={n}
                        className={se.thermo === n ? "on" : ""}
                        data-thermo-v={n}
                        aria-pressed={se.thermo === n}
                        tabIndex={se.thermo === n || se.thermo == null && n === s.thermometer!.min ? 0 : -1}
                        onClick={() => s.update("thermo", "thermo", n)}
                      >
                        {n}
                      </button>
                    );
                  },
                )}
              </div>
              <div className="tm-anch">
                <span>
                  {s.thermometer.min} = {s.thermometer.low}
                </span>
                <span>
                  {s.thermometer.max} = {s.thermometer.high}
                </span>
              </div>
            </>
          )}
        </div>
      )}
      {s.bicycle && (
        <Bicycle
          data={s.bicycle}
          answers={se.answers}
          onSelect={(id) => jump(id, true)}
        />
      )}
      {s.sections.map((sec, si) => {
        if (!sec.noNum) blockNumber++;
        return (
          <Fragment key={sec.id}>
            <h3 className="tm-block" id={"tm-block-" + si} tabIndex={-1}>
              {s.dimensions || sec.noNum
                ? sec.title
                : "Bloc " + blockNumber + " : " + sec.title}
            </h3>
            {sec.intro && (
              <p className="tm-hint">
                <Lines text={sec.intro} />
              </p>
            )}
            {sec.items.map((it) => {
              const a = se.answers[it.id] || {},
                choices = choicesOf(it),
                skipped = !!it.skipWhen && se.answers[it.skipWhen.id]?.score === it.skipWhen.eq,
                parts = a.parts || [null, null, null],
                sum = parts.reduce<number>((n, v) => n + (v || 0), 0);
              if (skipped)
                return (
                  <div className="card tm-question tm-skip" data-question={it.id} key={it.id}>
                    <p className="tm-mut">
                      Question {it.code} passée : tu as répondu « jamais » à la première question.
                    </p>
                  </div>
                );
              return (
                <div
                  className="card tm-question"
                  data-question={it.id}
                  key={it.id}
                  tabIndex={-1}
                  style={{ marginBottom: 12 }}
                >
                  <div className="tm-prompt" id={`question-${s.testId}-${it.id}`}>
                    <span className="tm-code">{it.code}</span>
                    <Lines text={it.prompt} />
                  </div>
                  {it.hint && <p className="tm-hint" id={`hint-${s.testId}-${it.id}`}>{it.hint}</p>}
                  {it.split && (
                    <div
                      className="tm-split"
                      role="group"
                      aria-label="Répartition du temps, total 100 %"
                    >
                      {it.split.map((label, k) => (
                        <label className="tm-sp" key={k}>
                          <span>{label}</span>
                          <input
                            type="number"
                            inputMode="numeric"
                            min={0}
                            max={100}
                            step={1}
                            data-part={it.id}
                            data-k={k}
                            value={parts[k] ?? ""}
                            aria-label={
                              it.code + " : " + label + " (pourcentage)"
                            }
                            onChange={(e) =>
                              s.update("part", it.id, e.target.value, k)
                            }
                          />
                        </label>
                      ))}
                      <div
                        className={"tm-tot" + (sum === 100 ? " ok" : "")}
                        data-tot={it.id}
                        aria-live="polite"
                      >
                        Total : {sum} %{sum === 100 ? "" : " (doit faire 100)"}
                      </div>
                    </div>
                  )}
                  {it.hasText !== false && (
                    <AutoGrowTextarea
                      id={`answer-${s.testId}-${it.id}`}
                      aria-labelledby={`question-${s.testId}-${it.id}`}
                      aria-describedby={it.hint ? `hint-${s.testId}-${it.id}` : undefined}
                      data-text={it.id}
                      placeholder={(s.vous && it.textPlaceholderVous) || it.textPlaceholder || "Ta réponse…"}
                      value={a.text || ""}
                      onChange={(e) => s.update("text", it.id, e.target.value)}
                    />
                  )}{" "}
                  {!it.split && !it.noScale && (
                    <div className="tm-scorebox">
                      <div className="tm-st" id={`score-label-${s.testId}-${it.id}`} hidden={!!choices}>{it.scaleTitle || it.label}</div>
                      {choices ? (
                        <div
                          className="tm-choices"
                          role="group"
                          aria-labelledby={`question-${s.testId}-${it.id}`}
                        >
                          {choices.map(([n, t]) => (
                            <button
                              type="button"
                              key={n}
                              className={a.score === n ? "on" : ""}
                              data-score={it.id}
                              data-v={n}
                              aria-pressed={a.score === n}
                              onClick={() => s.update("score", it.id, n)}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      ) : (
                      <div
                        className="tm-scale"
                        role="group"
                        aria-labelledby={`score-label-${s.testId}-${it.id}`}
                        aria-describedby={`question-${s.testId}-${it.id}`}
                        onKeyDown={onScaleKey}
                      >
                        {scale(it, a)}
                      </div>
                      )}
                      {!choices && (
                      <div className="tm-anch">
                        <span>
                          {it.scale.min} = {it.low || ""}
                        </span>
                        <span>
                          {it.scale.max} = {it.high || ""}
                        </span>
                      </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </Fragment>
        );
      })}
      {s.recipient ? (
        <>
          <div className="actions">
            <button
              type="button"
              className="act"
              id="ath-send"
              disabled={s.sending}
              onClick={s.onSend}
            >
              {s.retry ? "Réessayer l’envoi" : "Envoyer mes réponses"}
            </button>
          </div>
          <p className="tm-hint" id="ath-st" role="status">
            {s.sendStatus}
          </p>
        </>
      ) : (
        <div className="actions">
          <a
            className="act"
            href={
              "#/t/" + s.testId + "/" + encodeURIComponent(se.id) + "/resultat"
            }
          >
            Voir la synthèse
          </a>
          <a className="sec" href="#/tests">
            Retour aux tests
          </a>
          {s.canUndo ? (
            <button
              type="button"
              className="sec"
              onClick={() => s.update("undo", "", "")}
            >
              Annuler l’effacement
            </button>
          ) : s.progress.done > 0 ||
            se.thermo != null ||
            Object.values(se.answers || {}).some(
              (a) => a && (a.score != null || a.text),
            ) ? (
            <button
              type="button"
              className="sec"
              onClick={() => s.update("reset", "", "")}
            >
              Effacer mes réponses
            </button>
          ) : null}
        </div>
      )}
      <div className="tm-art no-print" aria-hidden="true">
        <img
          src="/silhouettes.webp"
          width={1600}
          height={334}
          alt=""
          decoding="async"
        />
      </div>
    </div>
  );
}
