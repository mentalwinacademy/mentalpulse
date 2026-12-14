import { Fragment, useRef, useState } from "react";
import { PlainMarkdown } from "../../../ui/PlainMarkdown";
import { Radar } from "../../../coaching-tools/questionnaires/ui/QuestionnaireResult";
import type { Score } from "../../../coaching-tools/questionnaires/ui/result-types";
export interface SummaryItem {
  g: string;
  l: string;
  v: string;
}
export function ProfileSummary({
  name,
  sport,
  level,
  date,
  objective,
  concern,
  pains,
  flags,
  groups,
  tests,
  alerts,
  plans,
  retest,
}: {
  name: string;
  sport: string;
  level: string;
  date: string;
  objective: string;
  concern: string;
  pains: number;
  flags: number;
  groups: { g: string; items: SummaryItem[] }[];
  tests: {
    id: string;
    session: string;
    title: string;
    date: string;
    score: string;
    delta: string;
    count: number;
  }[];
  alerts: { title: string; text: string }[];
  plans: { title: string; items: string[] }[];
  retest: string;
}) {
  return (
    <>
      <div className="card">
        <h3>{name || "Athlète"}</h3>
        <p className="tm-mut">
          {sport || "Sport à choisir"}
          {level ? " · " + level : ""}
          {date ? " · bilan du " + date : ""}
        </p>
        {objective && (
          <p>
            <b>Objectif :</b> {objective}
          </p>
        )}
        {concern && (
          <p>
            <b>Point signalé :</b> {concern}
          </p>
        )}
      </div>
      {(pains > 0 || flags > 0) && (
        <div className="box warn" role="alert">
          <b>Points de vigilance :</b>{" "}
          {pains ? pains + " zone(s) douloureuse(s) signalée(s). " : ""}
          {flags ? flags + " point(s) d’orientation visuelle." : ""}
        </div>
      )}
      <h3 style={{ marginTop: 14 }}>Profilage ADN</h3>
      {groups.length ? (
        groups.map((g) => (
          <div className="card" style={{ marginBottom: 8 }} key={g.g}>
            <b>{g.g}</b>
            <ul style={{ margin: "6px 0 0" }}>
              {g.items.map((x, i) => (
                <li key={i}>
                  {x.l} : {x.v}
                </li>
              ))}
            </ul>
          </div>
        ))
      ) : (
        <p className="tm-mut">Aucun résultat de profilage pour l’instant.</p>
      )}
      <p className="no-print">
        <a className="sec" href="#/p/rapport">
          Rapport
        </a>{" "}
        <a className="sec" href="#/p/bilans">
          Évolution des bilans
        </a>
      </p>
      <h3 style={{ marginTop: 14 }}>Tests mentaux</h3>
      {tests.length ? (
        <>
          {alerts.map((x, i) => (
            <div className="box warn" role="alert" key={i}>
              <b>{x.title} :</b> {x.text}
            </div>
          ))}
          <div className="tw">
            <table className="stack">
              <thead>
                <tr>
                  {[
                    "Test",
                    "Dernière passation",
                    "Score",
                    "Évolution",
                    "Passations",
                  ].map((x) => (
                    <th key={x}>{x}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tests.map((t) => (
                  <tr key={t.id}>
                    <td data-label="Test">
                      <a href={"#/t/" + t.id + "/" + t.session + "/resultat"}>
                        {t.title}
                      </a>
                    </td>
                    <td data-label="Date">{t.date}</td>
                    <td data-label="Score">{t.score}</td>
                    <td data-label="Évolution">{t.delta}</td>
                    <td data-label="Nombre">{t.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="tm-mut">Aucune passation de test mental.</p>
      )}
      <p className="no-print">
        <a className="sec" href="#/tests">
          Ouvrir les tests
        </a>{" "}
        <a className="sec" href="#/tests/dossier">
          Dossier : toutes les passations
        </a>
      </p>
      <h3 style={{ marginTop: 14 }}>Plans d’action</h3>
      {plans.length ? (
        plans.map((p, i) => (
          <div className="card" style={{ marginBottom: 8 }} key={i}>
            <b>{p.title}</b>
            <ol style={{ margin: "6px 0 0" }}>
              {p.items.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ol>
          </div>
        ))
      ) : (
        <p className="tm-mut">
          Aucun objectif saisi. Les objectifs se saisissent à la restitution du
          profilage et sur l’écran résultat de chaque test.
        </p>
      )}
      <h3 style={{ marginTop: 14 }}>Retest</h3>
      <p>
        {retest}{" "}
        <a className="sec tm-mini" href="#/p/suivi">
          Suivi sur 6 semaines
        </a>
      </p>
    </>
  );
}
export function ProfileFollowup({
  items,
  retest,
  enabled,
  onCalendar,
  draft,
  canSend,
  message,
  onToggle,
  onDraft,
}: {
  items: { index: number; text: string; done: boolean }[];
  retest: string;
  enabled: boolean;
  onCalendar: () => void;
  draft: string | null;
  canSend: boolean;
  message: string;
  onToggle: (index: number) => void;
  onDraft: (action: "send" | "copy" | "no", text: string) => void;
}) {
  const area = useRef<HTMLTextAreaElement>(null);
  const text = () => area.current?.value ?? "";
  return (
    <div className="card" style={{ marginTop: 12 }}>
      <h3>Plan d’action et rappel</h3>
      {items.length ? (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {items.map((x) => (
            <li key={x.index} style={{ marginBottom: 6 }}>
              <label>
                <input
                  type="checkbox"
                  checked={x.done}
                  onChange={() => onToggle(x.index)}
                />{" "}
                <span
                  style={x.done ? { textDecoration: "line-through" } : undefined}
                >
                  {x.text}
                </span>
                {x.done ? " (atteint)" : ""}
              </label>
            </li>
          ))}
        </ul>
      ) : (
        <p className="tm-mut">
          Aucun objectif saisi.{" "}
          <a href="#/p/restit">Les saisir à la restitution</a>.
        </p>
      )}
      {draft !== null && (
        <div className="card no-print" style={{ marginBottom: 8 }}>
          <b>Un mot d’encouragement ?</b>
          <p className="tm-mut">
            Brouillon à relire et modifier : rien n’est envoyé sans ton clic.
          </p>
          <textarea
            ref={area}
            rows={4}
            maxLength={600}
            style={{ width: "100%" }}
            defaultValue={draft}
          />
          <p>
            {canSend && (
              <button
                type="button"
                className="act"
                onClick={() => onDraft("send", text())}
              >
                Mettre en message du mois
              </button>
            )}{" "}
            <button
              type="button"
              className="sec"
              onClick={() => onDraft("copy", text())}
            >
              Copier
            </button>{" "}
            <button
              type="button"
              className="sec"
              onClick={() => onDraft("no", text())}
            >
              Plus tard
            </button>
          </p>
        </div>
      )}
      {message && <p role="status">{message}</p>}
      <p>{retest}</p>
      <p>
        <button
          type="button"
          className="sec"
          id="pf-ics"
          disabled={!enabled}
          onClick={onCalendar}
        >
          Ajouter le retest à mon calendrier (.ics)
        </button>
      </p>
    </div>
  );
}
interface Comparison {
  group: string;
  label: string;
  a: string;
  b: string;
  change: string;
  changed: boolean;
}
export function ProfileArchives({
  archives,
  a,
  b,
  rows,
  message,
  onSelect,
  onAction,
}: {
  archives: { id: string; label: string; count: number }[];
  a: string;
  b: string;
  rows: Comparison[];
  message: string;
  onSelect: (side: string, id: string) => void;
  onAction: (action: string, id?: string) => void;
}) {
  return (
    <>
      <p className="no-print">
        <button
          type="button"
          className="act"
          id="pb-arch"
          onClick={() => onAction("archive")}
        >
          Archiver le bilan actuel
        </button>{" "}
        <button
          type="button"
          className="sec"
          id="pb-new"
          onClick={() => onAction("new")}
        >
          Archiver et commencer un nouveau bilan
        </button>{" "}
        <span className="tm-mut" id="pb-st" role="status">
          {message}
        </span>
      </p>
      <p className="tm-mut">
        « Nouveau bilan » archive le bilan actuel puis vide les pages du bilan.
        L’identité, le sport, l’historique des séances et les tests mentaux sont
        conservés.
      </p>
      {archives.length ? (
        <>
          <div className="grid g2 no-print">
            {["a", "b"].map((side, i) => (
              <div key={side}>
                <label className="q" htmlFor={"pb-" + side}>
                  Bilan {i + 1}
                </label>
                <select
                  id={"pb-" + side}
                  value={side === "a" ? a : b}
                  onChange={(e) => onSelect(side, e.target.value)}
                >
                  {archives.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.label}
                    </option>
                  ))}
                  <option value="cur">Bilan actuel</option>
                </select>
              </div>
            ))}
          </div>
          <div id="pb-out">
            {rows.length ? (
              <div className="tw">
                <table className="stack">
                  <thead>
                    <tr>
                      {["Élément", "Bilan 1", "Bilan 2", "Évolution"].map(
                        (x) => (
                          <th key={x}>{x}</th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => (
                      <Fragment key={i}>
                        {(i === 0 || r.group !== rows[i - 1]?.group) && (
                          <tr className="grp">
                            <th colSpan={4}>{r.group}</th>
                          </tr>
                        )}
                        <tr>
                          <td data-label="Élément">{r.label}</td>
                          <td data-label="Bilan 1">{r.a}</td>
                          <td data-label="Bilan 2">{r.b}</td>
                          <td
                            data-label="Évolution"
                            style={
                              r.changed
                                ? { fontWeight: 700, color: "var(--accent-d)" }
                                : undefined
                            }
                          >
                            {r.change}
                          </td>
                        </tr>
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="tm-mut">Rien à comparer.</p>
            )}
          </div>
          <h3 style={{ marginTop: 14 }}>Bilans archivés</h3>
          <ul className="no-print">
            {archives.map((x) => (
              <li key={x.id}>
                {x.label} ({x.count} résultats){" "}
                <button
                  type="button"
                  className="sec danger"
                  data-pbdel={x.id}
                  onClick={() => onAction("delete", x.id)}
                >
                  Supprimer
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="box">
          Aucun bilan archivé. Archive le bilan actuel pour pouvoir le comparer
          plus tard à un nouveau bilan.
        </div>
      )}
    </>
  );
}
export function MentalProfile({
  tests,
  cross,
  onBack,
  onNew,
}: {
  tests: {
    id: string;
    title: string;
    done: boolean;
    session?: string;
    date?: string;
    score?: string;
    alerts: string[];
    units: Score[];
    strong: string;
    mid: string;
    weak: string;
  }[];
  cross: string[];
  onBack: () => void;
  onNew: (id: string) => void;
}) {
  return (
    <>
      {tests.map((t) => (
        <div className="card" style={{ marginBottom: 10 }} key={t.id}>
          <h3>{t.title}</h3>
          {t.done ? (
            <>
              <p className="tm-mut">
                Dernière passation : {t.date}
                {t.score ? " · score global " + t.score : ""}
              </p>
              {t.alerts.map((x, i) => (
                <div className="box warn" role="alert" key={i}>
                  <b>{x}</b>
                </div>
              ))}
              <div className="grid g2">
                <div>
                  <Radar scores={t.units} />
                </div>
                <div>
                  {t.strong && (
                    <p>
                      <b>Points forts :</b> {t.strong}
                    </p>
                  )}
                  {t.mid && (
                    <p>
                      <b>À consolider :</b> {t.mid}
                    </p>
                  )}
                  {t.weak && (
                    <p>
                      <b>Axes de progression :</b> {t.weak}
                    </p>
                  )}
                </div>
              </div>
              <p className="no-print">
                <a
                  className="sec"
                  data-pfback=""
                  href={"#/t/" + t.id + "/" + t.session + "/resultat"}
                  onClick={onBack}
                >
                  Voir le résultat
                </a>{" "}
                <button
                  type="button"
                  className="sec"
                  data-pfnew={t.id}
                  onClick={() => onNew(t.id)}
                >
                  Nouvelle passation
                </button>
              </p>
            </>
          ) : (
            <>
              <p className="tm-mut">Pas encore passé.</p>
              <p className="no-print">
                <button
                  type="button"
                  className="act"
                  data-pfnew={t.id}
                  onClick={() => onNew(t.id)}
                >
                  Passer ce test
                </button>
              </p>
            </>
          )}
        </div>
      ))}
      <h3>Croisements physique / mental</h3>
      {cross.length ? (
        <>
          <ul>
            {cross.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
          <p className="tm-mut">
            Hypothèses de travail à vérifier en séance, pas des conclusions.
          </p>
        </>
      ) : (
        <p className="tm-mut">Aucun croisement marqué pour l’instant.</p>
      )}
    </>
  );
}
interface CoachNotes {
  observations: string;
  strengths: string;
  weaknesses: string;
  plan: string[];
}
export function ProfileNotes({
  notes,
  available,
  onChange,
  onGenerate,
  onAccept,
}: {
  notes: CoachNotes;
  available: boolean;
  onChange: (key: string, value: string, index?: number) => void;
  onGenerate: (kind: string, text: string) => Promise<CoachNotes>;
  onAccept: (notes: CoachNotes) => boolean;
}) {
  const [raw, setRaw] = useState(""),
    [draft, setDraft] = useState<CoachNotes | null>(null),
    [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false);
  const generate = async (kind: string) => {
    setBusy(true);
    setStatus("Rédaction en cours…");
    try {
      setDraft(await onGenerate(kind, raw));
      setStatus("");
    } catch (e) {
      setStatus(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };
  const labels = {
    observations: "Observations",
    strengths: "Points forts",
    weaknesses: "Axes de progression",
  };
  const fields = (
    value: CoachNotes,
    update: (k: string, v: string, i?: number) => void,
    prefix: string,
  ) => (
    <>
      {(Object.keys(labels) as (keyof typeof labels)[]).map((k) => (
        <div key={k}>
          <label className="q" htmlFor={prefix + k}>
            {labels[k]}
          </label>
          <textarea
            id={prefix + k}
            value={value[k] || ""}
            onChange={(e) => update(k, e.target.value)}
          />
        </div>
      ))}
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <label className="q" htmlFor={prefix + "plan" + i}>
            Objectif {i + 1}
          </label>
          <input
            type="text"
            id={prefix + "plan" + i}
            value={value.plan[i] || ""}
            onChange={(e) => update("plan", e.target.value, i)}
          />
        </div>
      ))}
    </>
  );
  return (
    <>
      <h3>Observations et plan d’action</h3>
      <p className="tm-mut">
        Brouillons à relire : rien n’est gardé sans ton clic. Avec l’accord de
        l’athlète, sans son nom ; douleurs et orientations ne sont jamais
        envoyées.
      </p>
      {fields(notes, onChange, "pc-")}
      <div className="ia-only">
        <label className="q" htmlFor="pc-notes">
          Mes notes en vrac (facultatif, dictée possible)
        </label>
        <textarea
          id="pc-notes"
          placeholder="Colle ou dicte tes notes : elles seront mises en forme sans rien ajouter."
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
        />
        <div className="actions">
          <button
            type="button"
            className="sec"
            id="pc-str"
            disabled={!available || busy}
            onClick={() => generate("str")}
          >
            Structurer mes notes
          </button>
          <button
            type="button"
            className="act"
            id="pc-prop"
            disabled={!available || busy}
            onClick={() => generate("prop")}
          >
            Proposer avec l’IA
          </button>
        </div>
        <p className="tm-mut" id="pc-st" role="status">
          {status}
        </p>
        <div id="pc-out" hidden={!draft}>
          {draft && (
            <>
              <p className="tm-mut">
                Brouillon à relire et modifier avant de le garder.
              </p>
              {fields(
                draft,
                (key, value, index) =>
                  setDraft((old) =>
                    old
                      ? {
                          ...old,
                          [key]:
                            key === "plan"
                              ? old.plan.map((x, i) =>
                                  i === index ? value : x,
                                )
                              : value,
                        }
                      : old,
                  ),
                "tm-pv-",
              )}
              <div className="actions">
                <button
                  className="act"
                  id="tm-pv-ok"
                  onClick={() => {
                    if (onAccept(draft)) setDraft(null);
                  }}
                >
                  Garder ce brouillon
                </button>
                <button
                  className="sec"
                  id="tm-pv-no"
                  onClick={() => setDraft(null)}
                >
                  Ignorer
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
export function TerrainHistory({
  records,
  onCopy,
  onDelete,
}: {
  records: {
    id: string;
    date: string;
    context: string;
    team: boolean;
    label: string;
    text: string;
    retained: string;
  }[];
  onCopy: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return records.length ? (
    <>
      {records.map((r) => (
        <details className="card" style={{ marginBottom: 8 }} key={r.id}>
          <summary>
            <b>{r.date}</b> · {r.context} · {r.team ? "équipe" : "athlète"}
            {r.label ? " · " + r.label : ""}
          </summary>
          {r.text && <PlainMarkdown text={r.text} />}{" "}
          {r.retained && (
            <>
              <h4>Ce que je retiens</h4>
              <p style={{ whiteSpace: "pre-wrap" }}>{r.retained}</p>
            </>
          )}
          <p className="no-print">
            <button
              type="button"
              className="sec"
              data-trcopy={r.id}
              onClick={() => onCopy(r.id)}
            >
              Copier (Markdown)
            </button>{" "}
            <button
              type="button"
              className="sec danger"
              data-trdel={r.id}
              onClick={() => onDelete(r.id)}
            >
              Supprimer
            </button>
          </p>
        </details>
      ))}
    </>
  ) : (
    <p className="tm-mut">Aucune observation enregistrée.</p>
  );
}
