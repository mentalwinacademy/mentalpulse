import { PairedResult } from "./PairedResult";
import { Fragment, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { ResultState, Score, CoachNotes } from "./result-types";
import { PlainMarkdown } from "../../../ui/PlainMarkdown";
const fmt = (n: number | null | undefined) =>
  n == null ? "–" : String(Math.round(n * 10) / 10).replace(".", ",");
const date = (s: string) => new Date(s).toLocaleDateString("fr-FR");
const label = (score: Score) =>
  score.inverted && score.effLabel ? score.effLabel : score.label;
function List({
  scores,
  empty = "Aucun.",
}: {
  scores: Score[];
  empty?: string;
}) {
  return scores.length ? (
    <ul>
      {scores.map((score, i) => (
        <li key={score.id || i}>
          <b>{label(score)}</b> : {fmt(score.norm)}/10
        </li>
      ))}
    </ul>
  ) : (
    <p className="tm-mut">{empty}</p>
  );
}
const isMinor = (): boolean =>
  typeof window !== "undefined" &&
  (window as unknown as { TM_MINOR?: boolean }).TM_MINOR === true;
export function QuestionnaireAlert({
  s,
}: {
  s: Pick<ResultState, "alerts" | "self">;
}) {
  if (!s.alerts.length) return null;
  if (s.self)
    return (
      <div className="box warn" role="alert">
        <b>Un point mérite ton attention.</b>
        <br />
        Certaines de tes réponses décrivent une période difficile. Ce
        questionnaire est un repère, pas un diagnostic.{" "}
        {isMinor()
          ? "Parles-en à un adulte de confiance (tes parents, ton médecin, ton accompagnant), surtout si cela dure. Si tu te sens en danger ou en détresse : le "
          : "Parles-en à un médecin ou à un professionnel de santé, surtout si cela dure. Si tu te sens en danger ou en détresse : le "}
        <b>3114</b> (numéro national de prévention du suicide, gratuit, 24 h sur
        24){isMinor() ? <>, le <b>119</b> (enfance en danger)</> : null} ; en cas d’urgence, le <b>15</b> ou le{" "}
        <b>112</b>.
      </div>
    );
  return (
    <div style={{ margin: "0 0 10px" }}>
      {s.alerts.map((x, i) => (
        <div
          key={i}
          className={
            "box" +
            (x.tone === "warn" ? " warn" : x.tone === "good" ? " ok" : "")
          }
          role="alert"
          style={{ margin: "6px 0" }}
        >
          {x.text}
        </div>
      ))}
    </div>
  );
}
function EntryNotice({ s }: { s: ResultState }) {
  return s.entry.complete ? null : (
    <div className="box warn tm-entry-notice" role="status">
      <b>
        {s.entry.empty
          ? "Questionnaire non renseigné"
          : "Résultat provisoire · questionnaire incomplet"}
      </b>
      <p>
        {s.completion.done} / {s.completion.total}
        {s.textOnly ? " questions répondues." : " questions notées."}
        {s.entry.missing.length ? " Des réponses restent à compléter." : ""}
        {s.entry.thermo ? " Le thermomètre global reste à renseigner." : ""} Les
        réponses manquantes ne permettent pas de conclure à une absence de
        difficulté.
      </p>
      <a
        className="act no-print"
        href={
          "#/t/" +
          s.testId +
          "/" +
          encodeURIComponent(s.sessionId) +
          "/reprendre"
        }
      >
        Continuer le questionnaire
      </a>
    </div>
  );
}
function ScoreCard({ card: c }: { card: NonNullable<ResultState["card"]> }) {
  const rows = c.rows || [],
    min = rows[0]?.lo || 0,
    span = (rows.at(-1)?.hi ?? c.max) - min + 1,
    pos = Math.max(0, Math.min(100, ((c.value - min + 0.5) / span) * 100));
  return (
    <div className={"tm-sc tm-sc-" + (c.tone || "info")}>
      <div className="tm-sc-top">
        <div className="tm-sc-n">
          <b>{c.value}</b>
          <span>{c.unit}</span>
        </div>
        <div className="tm-sc-l">{c.label}</div>
      </div>
      {c.note && <p className="tm-sc-note">{c.note}</p>}
      {!!rows.length && (
        <>
          <div
            className="tm-sc-bar"
            role="img"
            aria-label="Position du score dans la grille"
          >
            {rows.map((r, i) => (
              <span
                key={i}
                className={
                  "tm-sc-seg tm-sc-" +
                  (r.tone || "info") +
                  (r.cur ? " cur" : "")
                }
                style={{ flex: r.hi - r.lo + 1 }}
              />
            ))}
            <i className="tm-sc-mk" style={{ left: pos + "%" }} />
          </div>
          <ul className="tm-sc-g">
            {rows.map((r, i) => (
              <li className={r.cur ? "cur" : ""} key={i}>
                <span>{r.hi > r.lo ? r.lo + " à " + r.hi : r.lo}</span>{" "}
                {r.label}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
function Track({ score, level }: { score: number | null; level?: string }) {
  return (
    <div className="tm-track">
      <div
        className={"tm-fill tm-f-" + (level || "mid")}
        style={{ width: (score == null ? 0 : score * 10) + "%" }}
      />
      <div className="tm-thr" />
    </div>
  );
}
function radarLines(text: string) {
  let lines: string[] = [],
    cur = "";
  String(text || "")
    .split(/\s+/)
    .forEach((w) => {
      if (cur && (cur + " " + w).length > 14) {
        lines.push(cur);
        cur = w;
      } else cur = cur ? cur + " " + w : w;
    });
  if (cur) lines.push(cur);
  if (lines.length > 3) {
    lines = lines.slice(0, 3);
    lines[2] = String(lines[2]).slice(0, -1) + "…";
  }
  return lines;
}
export function Radar({ scores }: { scores: Score[] }) {
  const n = scores.length,
    R = n > 10 ? 140 : 130,
    fontSize = n > 12 ? 12 : n > 8 ? 13 : 14,
    K = n > 10 ? 1.14 : 1.16,
    point = (i: number, value: number, r = R) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return [
        260 + (Math.cos(a) * r * value) / 10,
        204 + (Math.sin(a) * r * value) / 10,
      ] as const;
    };
  return (
    <svg
      viewBox="0 0 520 400"
      width="100%"
      role="img"
      aria-label="Profil radar des scores"
    >
      {[2.5, 5, 7.5, 10].map((v) => (
        <polygon
          key={v}
          className={v === 5 ? "tm-rd-thr" : "tm-rd-ring"}
          points={scores.map((_, i) => point(i, v).join(",")).join(" ")}
        />
      ))}
      {scores.map((s, i) => {
        const p = point(i, 10),
          l = point(i, 10 * K),
          c = Math.cos(-Math.PI / 2 + (2 * Math.PI * i) / n),
          lines = radarLines(s.short || s.code || s.label || "");
        return (
          <Fragment key={s.id}>
            <line
              className="tm-rd-axis"
              x1={260}
              y1={204}
              x2={p[0]}
              y2={p[1]}
            />
            <text
              className="tm-rd-lbl"
              style={{ fontSize }}
              x={l[0]}
              y={l[1]}
              textAnchor={
                Math.abs(c) < 0.2 ? "middle" : c > 0 ? "start" : "end"
              }
              dominantBaseline="middle"
            >
              {lines.map((z, k) => (
                <tspan
                  key={k}
                  x={l[0]}
                  dy={k ? "1.1em" : -(lines.length - 1) * 0.55 + "em"}
                >
                  {z}
                </tspan>
              ))}
            </text>
          </Fragment>
        );
      })}
      <polygon
        className="tm-rd-poly"
        points={scores.map((s, i) => point(i, s.norm || 0).join(",")).join(" ")}
      />
      {scores.map((s, i) =>
        s.norm != null ? (
          <circle
            className="tm-rd-dot"
            key={s.id}
            cx={point(i, s.norm)[0]}
            cy={point(i, s.norm)[1]}
            r={3.5}
          />
        ) : null,
      )}
    </svg>
  );
}
function Written({ s }: { s: ResultState }) {
  return (
    <>
      {s.writtenSections.map((sec) => {
        const answers = s.items.filter(
          (i) => i.sectionId === sec.id && i.hasText !== false && i.text,
        );
        return answers.length ? (
          <div className="tm-ans" key={sec.id}>
            <h4>{sec.title}</h4>
            {answers.map((i) => (
              <div className="tm-qa" key={i.id}>
                <p className="tm-q">
                  <span className="tm-qn">{i.code}</span>
                  {i.prompt || i.label}
                  {i.norm != null && (
                    <span className="tm-mut"> · note {fmt(i.raw)}</span>
                  )}
                </p>
                <p className="tm-a">{i.text}</p>
              </div>
            ))}
          </div>
        ) : null;
      })}
    </>
  );
}
function Verdict({ s }: { s: ResultState }) {
  const strengths = s.strengths.slice(0, 2),
    axes = (s.weaknesses.length ? s.weaknesses : s.mids).slice(0, 2),
    ins = s.card
      ? []
      : s.insights.filter((x) => !x.text.startsWith("Bloc le plus solide")),
    reading = ins.find((x) => x.tone === "warn") || ins[0];
  return (
    <div className="tm-verd">
      {!s.hideVerdict && (
        <div className="tm-vcols">
          <div>
            <h4>Points forts</h4>
            <List
              scores={strengths}
              empty={
                "Aucun score à " +
                s.thresholds.strong +
                " ou plus pour l’instant."
              }
            />
          </div>
          <div>
            <h4>
              {s.weaknesses.length
                ? "Axes de progression"
                : "À consolider en priorité"}
            </h4>
            <List
              scores={axes}
              empty={"Aucun score à " + s.thresholds.weak + " ou moins."}
            />
          </div>
        </div>
      )}
      {reading && (
        <p className="tm-vread">
          <b>Lecture :</b> {reading.text}
        </p>
      )}
      <p className="tm-mut tm-vsc">
        {!s.noGlobal &&
          (s.globalMean != null ? (
            <>
              Moyenne des réponses : <b>{fmt(s.globalMean)}/10</b>
              {s.evolution?.globalDelta
                ? " (" +
                  (s.evolution.globalDelta > 0 ? "+" : "") +
                  fmt(s.evolution.globalDelta) +
                  " depuis le " +
                  date(s.evolution.date) +
                  ")"
                : ""}
            </>
          ) : s.completion.done > 0 ? (
            <>
              Moyenne globale non calculée : trop peu de réponses (
              {s.completion.done} / {s.completion.total}).
            </>
          ) : null)}
        {s.thermometerMax != null && s.thermo != null && (
          <>
            {!s.noGlobal ? " · " : ""}Thermomètre :{" "}
            <b>
              {s.thermo}/{s.thermometerMax}
            </b>
          </>
        )}
      </p>
    </div>
  );
}
function Summary({ s }: { s: ResultState }) {
  const answered = s.items.filter((i) => i.hasText !== false && i.text).length,
    total = s.items.filter((i) => i.hasText !== false).length,
    scored = s.units.filter((i) => i.norm != null);
  if (s.textOnly)
    return (
      <>
        {s.scoreNote && <p className="tm-mut">{s.scoreNote}</p>}
        {answered ? (
          <>
            <p className="tm-mut">
              {answered} réponse{answered > 1 ? "s" : ""} sur {total}.
            </p>
            <Written s={s} />
          </>
        ) : (
          <p className="tm-mut">Aucune réponse écrite pour l’instant.</p>
        )}
      </>
    );
  return (
    <>
      {s.card && <ScoreCard card={s.card} />}{" "}
      {s.completion.done ? (
        <Verdict s={s} />
      ) : (
        <p className="tm-mut">
          Les réponses écrites sont disponibles ci-dessous. Aucune note n’est
          encore renseignée.
        </p>
      )}
      {!s.noRank && !!scored.length && (
        <details
          className="tm-more"
          open={(scored.length <= 10 && !s.card) || undefined}
        >
          <summary>
            {s.dimensions
              ? "Scores par dimension"
              : s.generic
                ? "Scores par bloc"
                : s.card
                  ? "Détail par question"
                  : "Tous les scores"}{" "}
            ({scored.length}
            {s.neutral ? "" : ", du plus faible au plus fort"})
          </summary>
          {scored
            .slice()
            .sort((a, b) => (s.neutral ? 0 : a.norm! - b.norm!))
            .map((score) => {
              const delta = s.evolution?.items.find(
                (x) => x.id === score.id,
              )?.delta;
              return (
                <div className="tm-rk" key={score.id}>
                  <div className="tm-rk-t">
                    <span>{label(score)}</span>
                    <b>
                      {fmt(score.norm)}/10
                      {delta != null && Math.abs(delta) >= 0.5 && (
                        <span
                          className={"tm-delta " + (delta > 0 ? "up" : "down")}
                        >
                          {" "}
                          {delta > 0 ? "▲ +" : "▼ "}
                          {fmt(delta)}
                        </span>
                      )}
                    </b>
                  </div>
                  <Track score={score.norm} level={score.level} />
                  {score.inverted && score.raw != null && (
                    <div className="tm-mut tm-rk-s">
                      {score.rawLabel || "stress brut"} {score.raw}
                    </div>
                  )}
                </div>
              );
            })}
          <p className="tm-mut">
            Trait pointillé : seuil de 5/10. Vert : point fort (à partir de{" "}
            {s.thresholds.strong}), rouge : axe de progression (moins de{" "}
            {s.thresholds.weak + 1}).
            {s.scoreNote === undefined
              ? " Le stress est inversé : 10 = stress bien géré."
              : s.scoreNote
                ? " " + s.scoreNote
                : ""}
          </p>
        </details>
      )}
      {s.radar.length >= 3 && (
        <div className="tm-rdw">
          <h4>Profil</h4>
          <Radar scores={s.radar} />
        </div>
      )}
      {s.bicycle && (
        <div className="tm-rdw">
          <h4>Mon vélo</h4>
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
            <image href={s.bicycle.image} width={768} height={475} />
            <g id="vl-g">
              {Object.entries(s.bicycle.zones).map(([id, [x, y]]) => {
                const n = s.answers[id]?.score;
                return (
                  <g key={id}>
                    <circle
                      cx={x}
                      cy={y}
                      r={22}
                      fill={
                        n == null
                          ? "#6b7785"
                          : n >= 7
                            ? "#2e9e5b"
                            : n <= 4
                              ? "#d98a1f"
                              : "#3b7dd8"
                      }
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
      )}
      {s.guide && !s.self && (
        <details className="tm-more">
          <summary>Repères de lecture (praticien)</summary>
          {s.guide.lire && (
            <p>
              <b>Comment lire.</b> {s.guide.lire}
            </p>
          )}
          {s.guide.signaux && (
            <p>
              <b>Quand orienter.</b> {s.guide.signaux}
            </p>
          )}
          {s.guide.suivi && (
            <p>
              <b>Suivi.</b> {s.guide.suivi}
            </p>
          )}
        </details>
      )}
      <details className="tm-more">
        <summary>Voir le détail</summary>
        {!s.dimensions && !s.generic && (
          <>
            <h4>Par bloc</h4>
            {s.sections
              .filter((x) => x.mean != null || x.items.some((i) => !i.unscored))
              .map((x) => (
                <div className="tm-hbar" key={x.id}>
                  <div>{x.title}</div>
                  <Track score={x.mean} level={x.level} />
                  <div className="tm-val">
                    {x.mean == null ? (
                      x.few ? (
                        <span className="tm-mut">trop peu de réponses</span>
                      ) : (
                        "–"
                      )
                    ) : (
                      fmt(x.mean) + "/10"
                    )}
                  </div>
                </div>
              ))}
          </>
        )}
        {!!s.categories.length && (
          <>
            <h4>Par grande catégorie</h4>
            {s.categories.map((x, i) => (
              <div className="tm-hbar" key={i}>
                <div>{x.title}</div>
                <Track score={x.mean} level={x.level} />
                <div className="tm-val">{fmt(x.mean)}/10</div>
              </div>
            ))}
          </>
        )}
        {!s.neutral && !!s.mids.length && (
          <>
            <h4>À consolider</h4>
            <List scores={s.mids} />
          </>
        )}
        {!s.neutral && (
          <>
            <h4>Tous les points forts</h4>
            <List scores={s.strengths} />
            <h4>Tous les axes de progression</h4>
            <List scores={s.weaknesses} />
          </>
        )}
        {s.evolution && !s.generic && (
          <>
            <h4>Évolution depuis le {date(s.evolution.date)}</h4>
            <table>
              <tbody>
                {s.evolution.items
                  .filter((x) => x.delta != null)
                  .map((x) => (
                    <tr key={x.id}>
                      <td>{label(s.items.find((i) => i.id === x.id)!)}</td>
                      <td>
                        {fmt(x.prev)} → {fmt(x.cur)}
                      </td>
                      <td>
                        <span
                          className={
                            "tm-delta " +
                            (x.delta! > 0 ? "up" : x.delta! < 0 ? "down" : "")
                          }
                        >
                          {x.delta! > 0 ? "+" : ""}
                          {fmt(x.delta)}
                        </span>
                        {!x.sure && (
                          <span className="tm-mut"> (écart faible)</span>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            <p className="tm-mut">
              Un écart de moins de 1 point sur 10 n’est pas interprété comme un
              changement.
            </p>
          </>
        )}
      </details>
      {!!answered && (
        <details className="tm-more">
          <summary>Réponses écrites ({answered})</summary>
          <Written s={s} />
        </details>
      )}
    </>
  );
}
function AutoArea({
  value,
  onChange,
  id,
  dataCoach,
  dataPlan,
}: {
  value: string;
  onChange: (v: string) => void;
  id: string;
  dataCoach?: string;
  dataPlan?: number;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const t = ref.current;
    if (!t) return;
    t.style.height = "auto";
    t.style.height = t.scrollHeight + 2 + "px";
  }, [value]);
  return (
    <textarea
      ref={ref}
      className="coach-area"
      id={id}
      data-coach={dataCoach}
      data-plan={dataPlan}
      rows={2}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
function notesMd(n: CoachNotes): string {
  const out: string[] = [];
  const add = (t: string, v: string) => {
    if (v.trim()) out.push("## " + t, v.trim(), "");
  };
  add("Observations initiales", n.observations || "");
  add("Points forts", n.strengths || "");
  add("Axes de progression", n.weaknesses || "");
  const pl = (n.plan || []).filter((x) => x && x.trim());
  if (pl.length) out.push("## Plan d’action", ...pl.map((x, i) => i + 1 + ". " + x.trim()));
  return out.join("\n");
}
function CoachNotesView({
  notes,
  onUpdate,
}: {
  notes: CoachNotes;
  onUpdate: (key: string, value: string) => void;
}) {
  const md = notesMd(notes);
  const [edit, setEdit] = useState(false);
  if (edit)
    return (
      <>
        <NotesForm notes={notes} onUpdate={onUpdate} />
        <p className="no-print">
          <button type="button" className="act" onClick={() => setEdit(false)}>
            Terminer la modification
          </button>
        </p>
      </>
    );
  return (
    <>
      {md ? (
        <PlainMarkdown text={md} sections />
      ) : (
        <p className="tm-mut">Aucune note personnelle pour l’instant.</p>
      )}
      <p className="no-print">
        <button type="button" className="sec" onClick={() => setEdit(true)}>
          {md ? "Modifier mes notes" : "Ajouter mes notes"}
        </button>
      </p>
    </>
  );
}
function NotesForm({
  notes,
  onUpdate,
  preview = false,
}: {
  notes: CoachNotes;
  onUpdate: (key: string, value: string) => void;
  preview?: boolean;
}) {
  return (
    <>
      {[
        ["observations", "Observations initiales"],
        ["strengths", "Points forts : observations"],
        ["weaknesses", "Axes de progression : observations"],
      ].map(([key, title]) => (
        <Fragment key={key}>
          <label
            className="q"
            htmlFor={(preview ? "tm-pv-" : "tm-c-") + key}
            style={{ marginTop: 8 }}
          >
            {title}
          </label>
          <AutoArea
            id={(preview ? "tm-pv-" : "tm-c-") + key}
            dataCoach={preview ? undefined : key}
            value={notes[key as "observations"] || ""}
            onChange={(v) => onUpdate(key!, v)}
          />
        </Fragment>
      ))}
      <h4>Plan d’action</h4>
      {[0, 1, 2].map((i) => (
        <Fragment key={i}>
          <label
            className="q"
            htmlFor={(preview ? "tm-pv-p" : "tm-pl") + i}
            style={{ marginTop: 8 }}
          >
            Objectif {i + 1}
          </label>
          <AutoArea
            id={(preview ? "tm-pv-p" : "tm-pl") + i}
            dataPlan={preview ? undefined : i}
            value={notes.plan[i] || ""}
            onChange={(v) => onUpdate("plan" + i, v)}
          />
        </Fragment>
      ))}
    </>
  );
}
export function QuestionnaireResult({ state: s }: { state: ResultState }) {
  const host = useRef<HTMLDivElement>(null),
    [menu, setMenu] = useState("");
  useEffect(() => {
    function close(e: Event) {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        const trigger = host.current?.querySelector<HTMLDetailsElement>(".tm-exp[open]")?.querySelector<HTMLElement>("summary");
        setMenu(""); trigger?.focus(); return;
      }
      const target = e.target;
      if (!(target instanceof Element) || !target.closest(".tm-exp"))
        setMenu("");
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  const button = (id: string, text: string, disabled = false, cls = "sec") => (
    <button
      type="button"
      className={cls}
      id={id}
      disabled={disabled}
      onClick={() => {
        setMenu("");
        s.onAction(id);
      }}
    >
      {text}
    </button>
  );
  const exp = (name: string, children: ReactNode) => (
    <details
      className="tm-exp"
      open={menu === name}
    >
      <summary className="sec" aria-expanded={menu === name} onClick={e => { e.preventDefault(); setMenu(menu === name ? "" : name); }}>{name}</summary>
      <div className="tm-expm">{children}</div>
    </details>
  );
  const base = "#/t/" + s.testId + "/" + encodeURIComponent(s.sessionId);
  if (s.entry.empty)
    return (
      <div data-react-questionnaire="result">
        <h2>{s.title}</h2>
        <QuestionnaireAlert s={s} />
        <EntryNotice s={s} />
        <a className="sec" href="#/tests">
          Retour aux tests
        </a>
      </div>
    );
  return (
    <div ref={host} data-react-questionnaire="result">
      <EntryNotice s={s} />
      <div className="no-print tm-top">
        {s.back && (
          <a className="sec" href={s.back}>
            ‹ Profil mental
          </a>
        )}
        {s.hasReport && (
          <a className={s.entry.complete ? "act" : "sec"} href={base + "/compterendu"}>
            Compte rendu {s.entry.complete ? "" : "provisoire "}pour{" "}
            {s.sport === "coach"
              ? "le coach"
              : s.sport === "cabinet"
                ? "le client"
                : "l’athlète"}
          </a>
        )}
        <a className="sec" href={base}>
          Modifier les réponses
        </a>
        {exp(
          "Exporter",
          <>
            {button("tm-print", "Imprimer")}
            {button("tm-dos", "Dossier complet (HTML)")}
            {s.hasReport && button("tm-bil", "Bilan pour l’athlète (HTML)")}
            {button("tm-mdf", "Résultat complet (PDF)")}
            {s.hasRecit && button("tm-recit", "Mon récit en « je » (PDF)")}
            {s.hasRecit && button("tm-recitc", "Copier mon récit en « je »")}
            {button("tm-qr", "Questions / réponses (PDF)")}
            {button("tm-mds", "Pour analyse de séance (PDF)")}
          </>,
        )}
        {!s.personal && (
          <>
            {exp(
              "Analyser",
              <>
                {button("tm-acopy", "Copier les données sans le nom")}
                {button("tm-aclaude", "Copier pour mes skills (Claude, Gemini)")}
                {button("tm-aia", "Copier pour une autre IA")}
              </>,
            )}
            {exp(
              "Gérer la passation",
              button(
                "tm-adel",
                "Supprimer cette passation",
                false,
                "sec danger",
              ),
            )}
          </>
        )}
      </div>
      <div className="tm-tabs no-print" role="tablist" id="tm-tabs">
        {s.tabs
          .filter(([key]) => !s.personal || !["lec", "prat"].includes(key))
          .map(([key, title]) => (
            <button
              type="button"
              role="tab"
              data-rtab={key}
              key={key}
              className={
                (s.tab === key ? "on " : "") + (key === "ia" ? "ia-only" : "")
              }
              aria-selected={s.tab === key}
              onClick={() => {
                s.onTab(key);
                window.scrollTo(0, 0);
              }}
            >
              {title}
            </button>
          ))}
      </div>
      <div
        className={"tm-pane" + (s.tab === "syn" ? "" : " tm-off")}
        data-pane="syn"
      >
        <QuestionnaireAlert s={s} />
        <Summary s={s} />
      </div>
      {!s.personal && (
        <>
          <div
            className={"tm-pane" + (s.tab === "lec" ? "" : " tm-off")}
            data-pane="lec"
          >
            <h4>Lectures croisées</h4>
            {s.insights.length ? (
              s.insights.map((x, i) => (
                <div
                  key={i}
                  className={
                    "box" +
                    (x.tone === "warn"
                      ? " warn"
                      : x.tone === "good"
                        ? " ok"
                        : "")
                  }
                  style={{ margin: "6px 0" }}
                >
                  {x.text}
                </div>
              ))
            ) : (
              <p className="tm-mut">
                Aucune lecture croisée particulière à signaler.
              </p>
            )}
            {!!s.missing.length && (
              <p className="tm-mut">
                À compléter :{" "}
                {s.missing.map((x) => x.code + " (" + x.msg + ")").join(", ")}.
              </p>
            )}
            <h4>Questions pour la séance</h4>
            {s.sessionQuestions.length ? (
              <ul>
                {s.sessionQuestions.map((q, i) => (
                  <li key={i}>
                    <b>
                      {q.code} : {q.label}
                    </b>
                    <br />
                    {q.q}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="tm-mut">
                Renseigne les notes pour obtenir des pistes de questions.
              </p>
            )}
          </div>
          <div
            className={"tm-pane" + (s.tab === "prat" ? "" : " tm-off")}
            data-pane="prat"
          >
            <h4>Observation du {s.practitioner}</h4>
            <PlainMarkdown text={s.autoMd} sections />
            <p className="tm-mut">
              Lecture automatique de l’appli : calculée à partir des réponses,
              sans IA.
            </p>
            <h4>Mes notes</h4>
            <CoachNotesView
              notes={s.notes}
              onUpdate={(key, value) => s.onUpdate("notes", key, value)}
            />
            <div
              className="no-print box ia-only"
              id="tm-cb"
              style={{ marginTop: 10 }}
            >
              <b>Proposition de l’IA</b>
              <p className="tm-mut">
                S’affiche en dessous, sans rien remplacer : tu compares avec la
                lecture automatique, puis tu gardes ou non. Avec
                l’accord de l’athlète, sans son nom ; les alertes réservées au{" "}
                {s.practitioner} ne sont jamais envoyées.
              </p>
              {button(
                "tm-cb-prop",
                "Proposer avec l’IA",
                !s.aiAvailable || s.coachBusy,
              )}
              {!s.aiAvailable && (
                <p className="tm-mut">
                  Bouton grisé : aucune clé Gemini ou Claude n’est enregistrée
                  sur cet appareil (Réglages, section IA).
                </p>
              )}
              {s.aiBlank && (
                <p className="tm-mut">
                  Ce test est sous licence : ses énoncés ne partent jamais à
                  l’IA, seul le résultat calculé part (total, niveau,
                  sous-scores), sans nom.
                </p>
              )}
              <label
                className="q"
                htmlFor="tm-cb-notes"
                style={{ marginTop: 8 }}
              >
                Mes notes en vrac (facultatif, dictée possible)
              </label>
              <textarea
                id="tm-cb-notes"
                placeholder="Colle ou dicte tes notes de séance : elles seront mises en forme sans rien ajouter."
                value={s.rawNotes}
                onChange={(e) => s.onUpdate("raw", "", e.target.value)}
              />
              {button(
                "tm-cb-str",
                "Structurer mes notes",
                !s.aiAvailable || s.coachBusy,
              )}{" "}
              <span className="tm-mut" id="tm-cb-st" role="status">
                {s.coachStatus}
              </span>
              <div id="tm-cb-out" hidden={!s.preview}>
                {s.preview && (
                  <>
                    <p className="tm-mut">
                      Proposition de l’IA, séparée de ta lecture automatique et de tes notes.
                    </p>
                    <PlainMarkdown text={notesMd(s.preview)} sections />
                    <p>
                      {button("tm-pv-ok", "Garder dans mes notes", false, "act")}{" "}
                      {button("tm-pv-no", "Ignorer")}
                    </p>
                  </>
                )}
              </div>
            </div>
</div>
        </>
      )}
      {s.hasMode && !s.personal && (
        <div
          className={"tm-pane" + (s.tab === "mode" ? "" : " tm-off")}
          data-pane="mode"
        >
          <h4>Mode d’emploi du profil</h4>
          <p className="tm-mut">
            Réservé au praticien et aux coachs : ne jamais montrer à la
            personne testée.
          </p>
          <PlainMarkdown text={s.modeMd || ""} sections />
          <div className="tm-actions no-print">
            {button("tm-mode", "Document complet (HTML)")}
            {button("tm-mode-coach", "Version coach (HTML)")}
          </div>
        </div>
      )}
      <div
        className={"tm-pane" + (s.tab === "ia" ? "" : " tm-off")}
        data-pane="ia"
      >
        <div className="card no-print" id="tm-ai" style={{ marginTop: 12 }}>
          <h3>Analyse approfondie par IA</h3>
          <p className="tm-mut">
            Envoie les réponses écrites et les notes, sans le nom de l’athlète,
            avec l’accord de l’athlète (case sur la liste des tests). Rien n’est
            envoyé tant que tu ne cliques pas. L’analyse locale ci-dessus
            fonctionne sans clé.
          </p>
          {button(
            "tm-ai-go",
            s.aiAvailable
              ? "Analyser avec " + s.provider
              : "Ajoute une clé IA dans Réglages",
            !s.aiAvailable || s.aiBusy,
            "act",
          )}
          {s.aiAvailable && s.otherProvider && (
            <>
              {" "}
              {button(
                "tm-ai-cmp",
                "Comparer avec " + s.otherProvider,
                s.aiBusy,
              )}
            </>
          )}{" "}
          <span className="tm-mut" id="tm-ai-st" role="status">
            {s.aiStatus}
          </span>
          <div id="tm-ai-cmpout" className="box" hidden={!s.comparison}>
            {s.comparison && (
              <>
                <b>Comparaison avec {s.comparison.provider}</b>
                <PlainMarkdown text={s.comparison.text} sections />
                {button("tm-ai-keep", "Garder cette analyse")}
                {button("tm-ai-close", "Fermer")}
              </>
            )}
          </div>
          <div id="tm-ai-out">
            {s.ai?.text && (
              <>
                <p className="tm-mut">
                  Généré le {date(s.ai.at)} par {s.ai.provider || "IA"} :
                  hypothèses à vérifier en séance.
                </p>
                <PlainMarkdown text={s.ai.text} sections />
              </>
            )}
          </div>
        </div>
      </div>
      {!s.personal && s.paired && (
        <PairedResult
          model={s.paired}
          onCanevas={() => s.onAction("pr-canevas")}
        />
      )}
      <div className="tm-art no-print" aria-hidden="true">
        <img
          src="silhouettes.webp"
          width={1600}
          height={334}
          alt=""
          decoding="async"
        />
      </div>
    </div>
  );
}
