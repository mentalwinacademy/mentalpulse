import { matchesCatalogue } from "./catalogue-filter";
import { useState } from "react";
export interface CatalogueSession {
  id: string;
  who: string;
  date: string;
  sport: string;
  state: string;
  sentAt: string;
  complete: boolean;
}
export interface CatalogueTest {
  id: string;
  title: string;
  description: string;
  parent: boolean;
  mode: string;
  modes: { id: string; label: string }[];
  sessions: CatalogueSession[];
  sendable?: boolean;
}
export interface CatalogueProps {
  tests: CatalogueTest[];
  themes: { label: string; tests: string[] }[];
  sports: { id: string; label: string }[];
  sport: string;
  full: boolean;
  offer: "super" | "athlete" | "coachsport";
  query: string;
  remember: (query: string) => void;
  onSessionSport: (testId: string, sessionId: string, sport: string) => void;
}
const CS_GROUPS = [
  { label: "Bien démarrer", tests: ["departsport", "debutsport"] },
  {
    label: "Moi, comme coach",
    tests: ["emotionssport", "savoiretresport", "presencesport", "chargesport"],
  },
  {
    label: "Ma pratique avec les athlètes",
    tests: ["autonomiesport", "efficacitesport", "groupesport", "cadresport"],
  },
  {
    label: "Mes relations et la pression",
    tests: ["relationsport", "parentssport", "pressionsport"],
  },
  {
    label: "Faire le point",
    tests: ["expresssport", "debriefsport", "engagementsport", "bilansport"],
  },
];
function Theme({
  label,
  children,
  count,
  searching,
}: {
  label: string;
  children: React.ReactNode;
  count: number;
  searching: boolean;
}) {
  const [opened, setOpened] = useState(searching);
  return (
    <details
      className="tm-theme"
      open={searching || opened}
      onToggle={(e) => {
        if (!searching) setOpened(e.currentTarget.open);
      }}
    >
      <summary>
        <b>{label}</b>{" "}
        <span className="tm-mut">
          {count} test{count > 1 ? "s" : ""}
        </span>
      </summary>
      {children}
    </details>
  );
}
export function Catalogue({
  tests,
  themes,
  sports,
  sport,
  full,
  offer,
  query,
  remember,
  onSessionSport,
}: CatalogueProps) {
  const [search, setSearch] = useState(query),
    q = search.trim().toLowerCase(),
    supervised = offer === "super";
  const filtered = tests.filter((test) =>
    matchesCatalogue(test, search, sports),
  );
  function card(test: CatalogueTest) {
    return (
      <div
        className="card tm-tc"
        data-k={(test.title + " " + test.description).toLowerCase()}
        style={{ marginBottom: 12 }}
        key={test.id}
      >
        <div className="tm-ch">
          <h3>
            {offer === "coachsport" ? `${tests.indexOf(test) + 1}. ` : ""}
            {test.title}
            {supervised && test.parent ? (
              <span className="tm-mut"> (rempli par le parent)</span>
            ) : null}
          </h3>
        </div>
        <details className="tm-desc">
          <summary>Voir le détail</summary>
          <p className="lead">{test.description}</p>
        </details>
        <div className="actions" style={{ margin: "0 0 10px" }}>
          {full ? (
            <button type="button" className="act" data-new={test.id}>
              {supervised
                ? "Saisir une passation"
                : test.sessions.length
                  ? "Nouvelle passation"
                  : "Commencer"}
            </button>
          ) : (
            <button type="button" className="act" data-kit={test.id}>
              Fiche vierge (PDF)
            </button>
          )}
          {full && supervised && test.sendable ? (
            <button type="button" className="sec" data-envoi={test.id}>
              Envoyer à l’athlète
            </button>
          ) : null}
        </div>
        {supervised ? (
          <details className="tm-more">
            <summary>Options et documents</summary>
            <div className="actions">
              {full ? (
                <select
                  id={"nsp-" + test.id}
                  aria-label="Autre sport pour cette passation"
                  defaultValue=""
                >
                  <option value="">
                    Sport choisi :{" "}
                    {sports.find((row) => row.id === sport)?.label}
                  </option>
                  {sports.map((row) => (
                    <option key={row.id} value={row.id}>
                      {row.label}
                    </option>
                  ))}
                </select>
              ) : null}
              {test.modes.length > 1 ? (
                <select
                  className="tm-kitmode"
                  id={"kitm-" + test.id}
                  aria-label="Version à imprimer"
                  defaultValue={test.mode}
                >
                  {test.modes.map((mode) => (
                    <option key={mode.id} value={mode.id}>
                      {mode.label}
                    </option>
                  ))}
                </select>
              ) : null}
              {full ? (
                <>
                  <button type="button" className="sec" data-kit={test.id}>
                    Fiche vierge (PDF)
                  </button>
                  <button
                    type="button"
                    className="sec"
                    data-kit={test.id}
                    data-full="1"
                  >
                    Kit complet (PDF)
                  </button>
                </>
              ) : null}
            </div>
          </details>
        ) : null}
        {test.sessions.length ? (
          <div className="prog-list">
            {test.sessions.map((row) => {
              const base = `#/t/${test.id}/${row.id}`,
                result = base + (row.complete ? "/resultat" : "/reprendre");
              return (
                <div className="tm-row" key={row.id}>
                  <a className="prow" href={result}>
                    <span>
                      {supervised ? (
                        <>
                          <b>{row.who || "Sans repère"}</b> ·{" "}
                          {row.date || "Sans date"} ·{" "}
                          {sports.find((item) => item.id === row.sport)
                            ?.label || ""}
                        </>
                      ) : (
                        <b>{row.date || "Sans date"}</b>
                      )}
                      <br />
                      <span className="in-s">
                        {row.state}
                        {row.sentAt ? ` · dernier dépôt : ${row.sentAt}` : ""}
                      </span>
                    </span>
                  </a>
                  <span className="tm-side">
                    {supervised ? (
                      <select
                        className="tm-mini"
                        data-ssp={`${test.id}/${row.id}`}
                        aria-label="Sport de cette passation"
                        value={row.sport}
                        onChange={(e) => {
                          e.stopPropagation();
                          onSessionSport(test.id, row.id, e.target.value);
                        }}
                      >
                        {sports.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    ) : null}
                    <a className="sec tm-mini" href={result}>
                      {row.complete ? "Consulter" : "Reprendre"}
                    </a>
                    {row.complete ? (
                      <a className="sec tm-mini" href={base}>
                        Modifier les réponses
                      </a>
                    ) : null}
                    <button
                      type="button"
                      className="sec danger tm-mini"
                      data-del={`${test.id}/${row.id}`}
                    >
                      Supprimer
                    </button>
                  </span>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    );
  }
  const base = offer === "coachsport" ? CS_GROUPS : themes;
  const assigned = new Set(base.flatMap((theme) => theme.tests));
  const groups = [
    ...base,
    {
      label: "Autres tests",
      tests: tests
        .filter((test) => !assigned.has(test.id))
        .map((test) => test.id),
    },
  ];
  return (
    <div data-react-portal="catalogue">
      {offer === "athlete" ? (
        <h3 style={{ marginTop: 18 }}>Tous les tests</h3>
      ) : null}
      {tests.length ? (
        <>
          <div className="tm-search">
            <label className="q" htmlFor="tm-q">
              Chercher un test ou un repère
            </label>
            <input
              type="search"
              id="tm-q"
              autoComplete="off"
              value={search}
              onInput={(e) => e.stopPropagation()}
              onChange={(e) => {
                e.stopPropagation();
                setSearch(e.target.value);
                remember(e.target.value);
              }}
            />
          </div>
          {!full && offer === "super" && (
            <p className="box warn" role="note">
              L’usage des tests est restreint sans abonnement : tu peux imprimer
              les fiches vierges, mais la saisie des réponses et la synthèse
              sont réservées à l’accès complet.
            </p>
          )}
          <p id="sup-search-status" role="status">
            {filtered.length
              ? `${filtered.length} test${filtered.length > 1 ? "s" : ""} trouvé${filtered.length > 1 ? "s" : ""}`
              : "Aucun résultat. Essaie un autre mot ou efface la recherche."}
          </p>
        </>
      ) : (
        <div className="card">
          <p className="tm-mut">Aucun test disponible pour ce sport.</p>
        </div>
      )}
      {groups.map((group, index) => {
        const rows = filtered.filter((test) => group.tests.includes(test.id));
        return rows.length ? (
          <Theme
            key={index}
            label={group.label}
            count={rows.length}
            searching={!!q}
          >
            {rows.map(card)}
          </Theme>
        ) : null;
      })}
    </div>
  );
}
