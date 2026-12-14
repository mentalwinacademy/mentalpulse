import { PlainMarkdown } from "../../ui/PlainMarkdown";
interface Received {
  id: string;
  label: string;
  who: string;
  date: string;
  seen: boolean;
  tid?: string;
  sid?: string;
  off?: string;
  text: string;
  analyzable: boolean;
  protos?: { id: string; label: string }[];
  auto?: string;
  trame?: {
    has: boolean;
    last: string;
    nouv: string[];
    mod: string[];
    modE: number;
    disp: string[];
    count: number;
  };
}
export function SupervisedRecord({
  state: s,
}: {
  state: {
    status: string;
    sent: boolean;
    received: boolean;
    marked: boolean;
    open: string;
    records: Received[];
    autoOn?: boolean;
    autoReady?: boolean;
  };
}) {
  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <h3>Reçu du coach accompagné</h3>
      <p className="tm-hint" style={{ margin: "0 0 8px" }}>
        Analyse automatique des trames :{" "}
        <b>{s.autoOn ? (s.autoReady ? "activée" : "activée, mais Google Drive n’est pas connecté (Réglages, sauvegarde automatique)") : "désactivée"}</b>.{" "}
        {s.autoOn
          ? "Chaque trame, problématique ou complément relevé est déposé dans ton Drive (« ADN Win trames à analyser ») ; la tâche programmée de Claude range les documents dans « ADN Win à relire »."
          : "Si tu l’actives, chaque trame relevée part dans ton Drive pour être analysée par une tâche programmée de Claude, puis tu relis avant de déposer."}{" "}
        <button type="button" className="sec" data-sd="autotoggle">
          {s.autoOn ? "Désactiver" : "Activer"}
        </button>
      </p>
      <p style={{ margin: "0 0 8px" }}>
        <button type="button" className="sec" data-sd="acces">
          Gérer son accès
        </button>{" "}
        <button type="button" className="sec" data-conseil="coach">
          Conseiller : problématique suivante
        </button>
      </p>
      <p style={{ margin: "0 0 6px" }}>
        <b>{s.status}</b>
        {s.sent && (
          <>
            <br />
            <span className="tm-mut">
              Ne la renvoie pas : elle est déjà partie. Quand le coach la
              dépose, elle apparaît ici.
            </span>
          </>
        )}
      </p>
      {!s.received && (
        <div className="actions" style={{ margin: "0 0 8px" }}>
          <button
            type="button"
            className="sec"
            data-sd={s.marked ? "unenv" : "env"}
          >
            {s.marked
              ? "Retirer la marque « envoyée »"
              : "Marquer la trame comme envoyée"}
          </button>
        </div>
      )}
      {!s.records.length && (
        <p className="tm-mut" style={{ margin: 0 }}>
          Rien de reçu pour l’instant. La trame et les passations déposées par
          le coach arrivent ici, chiffrées, après la relève.
        </p>
      )}
      {s.records.map((r) => {
        const direct = !!(r.tid && r.sid && r.off !== "super");
        return (
          <div
            key={r.id}
            style={{
              borderTop: "1px solid var(--line,#ccc)",
              padding: "8px 0",
            }}
          >
            <b>{r.label || "Retour"}</b>
            {r.who && (
              <>
                {" "}
                <span className="tm-mut">(repère {r.who})</span>
              </>
            )}
            <br />
            <span className="tm-mut">{r.date}</span>
            {!r.seen && (
              <>
                {" "}
                <b style={{ color: "var(--accent,#2f9e6b)" }}>nouveau</b>
              </>
            )}
            <div className="actions" style={{ marginTop: 6 }}>
              {direct && (
                <button
                  className="act"
                  type="button"
                  data-sd="open"
                  data-rid={r.id}
                  data-tid={r.tid}
                  data-sid={r.sid}
                >
                  Ouvrir le résultat
                </button>
              )}
              <button
                className={direct ? "sec" : "act"}
                type="button"
                data-sd="read"
                data-rid={r.id}
              >
                {s.open === r.id ? "Masquer" : "Lire"}
              </button>
              <button
                className="sec"
                type="button"
                data-sd="copy"
                data-rid={r.id}
              >
                Copier
              </button>
              {(r.protos || []).map((p) => (
                <button
                  key={p.id}
                  className="sec"
                  type="button"
                  data-sd="proto"
                  data-pr={p.id}
                >
                  Démarrer : {p.label}
                </button>
              ))}
              {r.auto !== undefined && s.autoOn && (
                <button className="sec" type="button" data-sd="auto" data-rid={r.id} disabled={!s.autoReady}>
                  {r.auto ? "Renvoyer à l’analyse automatique" : "Envoyer à l’analyse automatique"}
                </button>
              )}
              {r.analyzable && (
                <>
                  <button
                    className={r.trame?.has ? "sec" : "act"}
                    type="button"
                    data-sd="ana"
                    data-rid={r.id}
                  >
                    {r.trame?.has
                      ? "Tout réanalyser (déconseillé)"
                      : "Copier pour mes skills (Claude, Gemini)"}
                  </button>
                  <button
                    className="sec"
                    type="button"
                    data-sd="ia2"
                    data-rid={r.id}
                  >
                    Copier pour une autre IA
                  </button>
                </>
              )}
            </div>
            {r.trame && (
              <div className="tm-hint" style={{ marginTop: 8 }}>
                {r.trame.has ? (
                  <>
                    <b>{r.trame.last}</b>
                    <br />
                    {r.trame.nouv.length ||
                    r.trame.mod.length ||
                    r.trame.modE ||
                    r.trame.disp.length ? (
                      <>
                        Depuis : {r.trame.nouv.length} nouvelle(s)
                        {r.trame.nouv.length
                          ? " (" + r.trame.nouv.join(", ") + ")"
                          : ""}
                        , {r.trame.mod.length} problématique(s) modifiée(s)
                        {r.trame.mod.length
                          ? " (" + r.trame.mod.join(", ") + ")"
                          : ""}
                        , {r.trame.modE} étape(s) modifiée(s)
                        {r.trame.disp.length
                          ? ", disparue(s) : " + r.trame.disp.join(", ")
                          : ""}
                        .
                      </>
                    ) : (
                      "Rien de nouveau depuis cette analyse."
                    )}
                  </>
                ) : (
                  "Aucune analyse enregistrée. « Préparer le complément » s'appuie alors sur les fiches déposées dans « Documents du coach accompagné » (titre « Fiche — Prénom — problématique »), ou sur « Marquer comme analysée »."
                )}
                <div className="actions" style={{ marginTop: 6 }}>
                  {(!r.trame.has ||
                    r.trame.nouv.length > 0 ||
                    r.trame.mod.length > 0 ||
                    r.trame.modE > 0 ||
                    r.trame.disp.length > 0) && (
                      <button
                        className="act"
                        type="button"
                        data-sd="comp"
                        data-rid={r.id}
                      >
                        Préparer le complément
                      </button>
                    )}
                  <button
                    className="sec"
                    type="button"
                    data-sd="mark"
                    data-rid={r.id}
                  >
                    Marquer comme analysée
                  </button>
                  {r.trame.has && (
                    <button
                      className="sec"
                      type="button"
                      data-sd="unmark"
                      data-rid={r.id}
                    >
                      Annuler la dernière marque
                    </button>
                  )}
                </div>
              </div>
            )}
            {s.open === r.id && (
              <pre
                style={{
                  whiteSpace: "pre-wrap",
                  font: "13px/1.45 system-ui",
                  margin: "8px 0 0",
                  maxHeight: 360,
                  overflow: "auto",
                }}
              >
                {r.text}
              </pre>
            )}
          </div>
        );
      })}
    </div>
  );
}
export function QuestionnaireRecord({
  name,
  coach,
  rows,
}: {
  name: string;
  coach: boolean;
  rows: {
    id: string;
    test: string;
    title: string;
    date: string;
    summary: string;
    empty: boolean;
    complete: boolean;
    done: number;
    total: number;
  }[];
}) {
  return (
    <div data-react-questionnaire="record">
      <div className="tm-tools no-print">
        <a className="sec" href="#/tests">‹ Tests</a>
      </div>
      <div className="page-head">
        <p className="eyebrow">Toutes les passations</p>
        <h1>Dossier de {name || "l’athlète"}</h1>
        <p>De la plus récente à la plus ancienne.</p>
      </div>
      {coach && <div id="tm-supervised-record" />}
      {!rows.length ? (
        !coach && (
          <div className="card">
            <p className="tm-mut">Aucune passation notée pour cet athlète.</p>
          </div>
        )
      ) : (
        <div className="card">
          <div className="prog-list">
            {rows.map((r) => {
              const base = "#/t/" + r.test + "/" + encodeURIComponent(r.id);
              return (
                <div className="tm-row" key={r.test + "|" + r.id}>
                  <a
                    className="prow"
                    href={base + (r.empty ? "/reprendre" : "/resultat")}
                  >
                    <span>
                      <b>{r.title}</b>
                      <br />
                      <span className="in-s">
                        {r.date || "Sans date"} · {r.summary}
                      </span>
                    </span>
                    <span className={"st s" + (r.complete ? 2 : 1)}>
                      {r.complete ? "Complète" : r.done + "/" + r.total}
                    </span>
                  </a>
                  {!r.empty && (
                    <a className="sec tm-mini" href={base + "/compterendu"}>
                      {r.complete ? "Compte rendu" : "Compte rendu provisoire"}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
interface Team {
  id: string;
  name: string;
  sport: string;
  count: number;
  rows: {
    label: string;
    norm: number;
    level: string;
    min: number;
    max: number;
    n: number;
  }[];
  status: string;
  text: string;
  busy: boolean;
}
const fmt = (v: number) => String(Math.round(v * 10) / 10).replace(".", ",");
export function TeamResults({
  title,
  teams,
  onAnalyze,
  onCopy,
}: {
  title: string;
  teams: Team[];
  onAnalyze: (id: string) => void;
  onCopy: (id: string) => void;
}) {
  return (
    <div data-react-questionnaire="team">
      <div className="tm-tools">
        <a className="sec" href="#/tests">‹ Tests</a>
      </div>
      <div className="page-head">
        <p className="eyebrow">Vue d’équipe</p>
        <h1>{title}</h1>
        <p>
          Moyenne des dernières passations de chaque athlète d’une même équipe
          (champ « Équipe ou groupe » du dossier). Aucun nom n’est affiché. Ce
          sont des perceptions individuelles, à explorer en séance, pas un
          diagnostic de l’équipe. Une lecture d’équipe demande au moins 3
          athlètes.
        </p>
      </div>
      {!teams.length && (
        <div className="card">
          <p className="tm-mut">
            Aucune équipe pour l’instant : renseigne « Équipe ou groupe » dans
            le dossier des athlètes et fais passer le test.
          </p>
        </div>
      )}
      {teams.map((t) => (
        <div className="card" style={{ marginBottom: 12 }} key={t.id}>
          <h3>
            {t.name} · {t.sport}
          </h3>
          <p className="tm-mut">
            {t.count} athlète{t.count > 1 ? "s" : ""} ayant répondu.
          </p>
          {t.count < 3 ? (
            <p className="tm-mut">
              Pas assez d’athlètes pour une lecture d’équipe (minimum 3).
            </p>
          ) : (
            <>
              {t.rows.length ? (
                <>
                  <div
                    className="tm-bars"
                    role="img"
                    aria-label="Moyennes du groupe sur 10"
                  >
                    {t.rows.map((r, i) => (
                      <div className="tm-bar" key={i}>
                        <span>{r.label}</span>
                        <meter
                          min={0}
                          max={10}
                          value={r.norm}
                          aria-label={r.label}
                        />
                        <b>{fmt(r.norm)}/10</b>
                      </div>
                    ))}
                  </div>
                  <h4>Écart entre athlètes</h4>
                </>
              ) : (
                <p className="tm-mut">
                  Test sans note : la lecture du groupe passe par l’analyse IA
                  ci-dessous.
                </p>
              )}
              <ul>
                {t.rows.map((r, i) => (
                  <li key={i}>
                    {r.label} : de {fmt(r.min)} à {fmt(r.max)}
                    {r.max - r.min >= 4 ? " (avis très partagés)" : ""}
                  </li>
                ))}
              </ul>
              <p className="tm-mut">
                Les dimensions sont triées de la plus faible à la plus forte.
              </p>
              <div className="no-print ia-only" style={{ marginTop: 12 }}>
                <h4>Analyse collective par l’IA</h4>
                <p className="tm-hint">
                  Envoie à l’IA les réponses anonymes (athlète 1, 2…) des
                  athlètes dont le dossier porte l’accord pour l’analyse par IA,
                  noms masqués. Minimum 3 athlètes.
                </p>
                <p className="actions" style={{ margin: 0 }}>
                  <button
                    type="button"
                    className="act"
                    data-teamai={t.id}
                    disabled={t.busy}
                    onClick={() => onAnalyze(t.id)}
                  >
                    Analyser le groupe
                  </button>
                </p>
                <p className="tm-hint" role="status" data-teamst={t.id}>
                  {t.status}
                </p>
                <div data-teamout={t.id}>
                  {t.text && (
                    <>
                      <PlainMarkdown text={t.text} />
                      <p className="actions">
                        <button
                          type="button"
                          className="sec"
                          data-teamcp="1"
                          onClick={() => onCopy(t.id)}
                        >
                          Copier le texte
                        </button>
                      </p>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
