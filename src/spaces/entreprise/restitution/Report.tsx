export interface Scope {
  label: string;
  done: number;
  total: number;
  included: string[];
  privateCount: number;
  missing: string[];
}
export interface ReportProps {
  org: string;
  group?: string;
  programme: string;
  from: string;
  to: string;
  scope: Scope;
  policy: string;
  summary: string;
  sessions: { id: string; title: string; text: string }[];
  suites: string;
  measures: string;
  followup: string;
  saveState: string;
  remember: (value: string) => void;
}
export function Report({
  org,
  group,
  programme,
  from,
  to,
  scope,
  policy,
  summary,
  sessions,
  suites,
  measures,
  followup,
  saveState,
  remember,
}: ReportProps) {
  return (
    <div
      data-react-enterprise="report"
      onInput={(e) => e.stopPropagation()}
      onChange={(e) => e.stopPropagation()}
    >
      <nav
        className="en-actions en-doc-tools en-noprint"
        aria-label="Actions de restitution"
      >
        <button className="pr" data-act="print">
          Imprimer{" "}
          {scope.label === "Intermédiaire"
            ? "le bilan intermédiaire"
            : "le document"}
        </button>
        <button data-act="synth">Copier la restitution</button>
        <button data-act="docanchor" data-target="en-suites">
          Rédiger les suites
        </button>
      </nav>
      <h2>Restitution collective</h2>
      <p>
        <b>{org || "Entreprise"}</b>
        {group ? ` · ${group}` : ""}
        <br />
        {programme}
        <br />
        Du {from} au {to}
      </p>
      <div id="en-resto-scope">
        <p>
          <strong>Restitution {scope.label}</strong> · {scope.done} /{" "}
          {scope.total} séances terminées
        </p>
        <p>
          Séances collectives incluses :{" "}
          {scope.included.join(" ; ") || "aucune"}.
          {scope.privateCount
            ? ` Entretiens individuels : ${scope.privateCount} terminé(s), détails exclus.`
            : ""}
        </p>
        {scope.missing.length ? (
          <details className="en-det en-noprint" open>
            <summary>
              Vérifications avant partage ({scope.missing.length})
            </summary>
            <ul>
              {scope.missing.map((text, i) => (
                <li key={i}>{text}</li>
              ))}
            </ul>
            <p>
              Tu peux remettre un bilan intermédiaire en conservant sa mention
              et sa portée.
            </p>
          </details>
        ) : (
          <p>
            Les informations nécessaires à la restitution finale sont
            renseignées. Relis le document avant partage.
          </p>
        )}
      </div>
      <p>{policy}</p>
      <pre className="en-public-text">{summary}</pre>
      <div id="en-resto-sessions">
        {sessions.map((row) => (
          <section key={row.id}>
            <h3>{row.title}</h3>
            <pre className="en-public-text">{row.text}</pre>
          </section>
        ))}
      </div>
      <section id="en-public-suites">
        <h3>Suites proposées</h3>
        <div className="en-noprint">
          <label>
            Suites proposées — texte public, inclus dans les copies et le
            document
            <textarea
              id="en-suites"
              rows={4}
              value={suites}
              onChange={(e) => remember(e.target.value)}
            />
          </label>
          <p className="en-mut">
            Rédige uniquement des recommandations générales. Les détails
            d’entretien et les notes internes restent dans l’espace praticien.
          </p>
          <p className="en-mut" data-en-save role="status">
            {saveState}
          </p>
          <b>Aperçu des suites</b>
        </div>
        <div id="en-suites-preview" className="en-public-text">
          {suites || "Non renseignées."}
        </div>
      </section>
      {measures ? (
        <section>
          <h3>Mesures de groupe</h3>
          <pre className="en-public-text">{measures}</pre>
        </section>
      ) : null}
      <p>{followup}</p>
      <div className="en-actions en-noprint">
        <button data-act="followopen">Configurer le suivi à trois mois</button>
        <button data-act="synth">Copier la restitution</button>
        <button data-act="print">Imprimer</button>
      </div>
    </div>
  );
}
