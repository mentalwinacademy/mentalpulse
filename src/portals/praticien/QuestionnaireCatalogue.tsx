import { Fragment, useState } from "react";
import { Bande } from "../../ui/follow/Bande";
import { Courses } from "../../coaching-tools/questionnaires/ui/Courses";
import type { Course } from "../../coaching-tools/questionnaires/ui/Courses";
interface History {
  id: string;
  date: string;
  seance: string;
  summary: string;
  done: number;
  total: number;
  complete: boolean;
  empty: boolean;
}
interface Evolution {
  noGlobal: boolean;
  points: { label: string; v: number }[];
  dates: string[];
  rows: { label: string; values: { norm: number | null; level?: string }[] }[];
  means: (number | null)[];
  scoreNote?: string;
}
interface Test {
  past?: boolean;
  id: string;
  title: string;
  description: string;
  duration: string;
  noSend: boolean;
  open: boolean;
  modes: { id: string; label: string }[];
  mode: string;
  sessions: History[];
  evolution: Evolution | null;
}
interface LinkRecord {
  id: string;
  title: string;
  date: string;
  label: string;
  active: boolean;
  team: boolean;
  waiting: boolean;
  carnet?: boolean;
  carnetKey?: string;
}
interface LocalCarnet {
  id: string;
  title: string;
  count: number;
  band: string;
  r7: number;
  r28: number;
  text: string;
}
export interface CatalogueState {
  /* 5.12.164 : onglet de la fiche (Profil, Tests, Suivi) */
  section?: string;
  /* 5.12.169 : protocoles en cours du dossier (reprise depuis les onglets Profil et Suivi) */
  protos?: { title: string; step: string; sessions: number; min: number }[];
  name: string;
  who: string;
  sport: string;
  sportLabel: string;
  coach: boolean;
  cabinet: boolean;
  parent: boolean;
  fields: Record<string, string>;
  photo: string;
  consent: boolean;
  auto?: boolean;
  autoGlobal?: boolean;
  autoReady?: boolean;
  autoCode?: string;
  autoPending?: number;
  etudiant?: boolean;
  linked: boolean;
  identityOpen: boolean;
  identitySummary: string;
  identityHint: string;
  needSport: boolean;
  sports: { id: string; label: string }[];
  collective: boolean;
  tests: Test[];
  themes: { id: string; label: string; ids: string[] }[];
  theme: string;
  query: string;
  courses: Course[];
  links: LinkRecord[];
  localCarnets: LocalCarnet[];
  undoTest: boolean;
  onField: (key: string, value: string | boolean) => void;
  onFilter: (key: string, value: string) => void;
  onPhoto: (file: File) => void;
}
const fmt = (n: number | null) =>
  n == null ? "–" : String(Math.round(n * 10) / 10).replace(".", ",");
function EvolutionChart({ data: d }: { data: Evolution }) {
  const x = (i: number) =>
      34 + (d.points.length === 1 ? 243 : (486 * i) / (d.points.length - 1)),
    y = (v: number) => 18 + 176 * (1 - v / 10);
  return (
    <>
      <h3 style={{ marginTop: 14 }}>Évolution</h3>
      {!d.noGlobal &&
        (d.points.length >= 2 ? (
          <svg
            viewBox="0 0 560 230"
            width="100%"
            role="img"
            aria-label="Évolution du score global"
          >
            {[0, 5, 10].map((v) => (
              <Fragment key={v}>
                <line
                  className={v === 5 ? "tm-ln-thr" : "tm-ln-grid"}
                  x1={34}
                  x2={520}
                  y1={y(v)}
                  y2={y(v)}
                />
                <text
                  className="tm-ln-lbl"
                  x={28}
                  y={y(v) + 4}
                  textAnchor="end"
                >
                  {v}
                </text>
              </Fragment>
            ))}
            <polyline
              className="tm-ln-line"
              points={d.points.map((p, i) => x(i) + "," + y(p.v)).join(" ")}
            />
            {d.points.map((p, i) => (
              <Fragment key={i}>
                <circle className="tm-ln-dot" cx={x(i)} cy={y(p.v)} r={4} />
                <text
                  className="tm-ln-val"
                  x={x(i)}
                  y={y(p.v) - 9}
                  textAnchor="middle"
                >
                  {fmt(p.v)}
                </text>
                {(d.points.length <= 8 ||
                  i === 0 ||
                  i === d.points.length - 1) && (
                  <text
                    className="tm-ln-lbl"
                    x={x(i)}
                    y={218}
                    textAnchor="middle"
                  >
                    {p.label}
                  </text>
                )}
              </Fragment>
            ))}
          </svg>
        ) : (
          <p className="tm-mut">
            La courbe apparaît à partir de deux passations notées.
          </p>
        ))}
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Indicateur</th>
              {d.dates.map((date, i) => (
                <th key={i}>{date}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.rows.map((row, i) => (
              <tr key={i}>
                <td>{row.label}</td>
                {row.values.map((v, k) => (
                  <td key={k} className={v.level ? "tm-c-" + v.level : ""}>
                    {fmt(v.norm)}
                  </td>
                ))}
              </tr>
            ))}
            {!d.noGlobal && (
              <tr>
                <td>
                  <b>Moyenne</b>
                </td>
                {d.means.map((mean, i) => (
                  <td key={i}>
                    <b>{fmt(mean)}</b>
                  </td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="tm-mut">
        Scores sur 10
        {d.scoreNote === undefined
          ? " ; le stress est inversé (10 = bien géré)"
          : d.scoreNote
            ? " ; " + d.scoreNote
            : ""}
        . Vert : point fort, bleu : à consolider, rouge : axe de progression.
      </p>
    </>
  );
}
function Identity({ s }: { s: CatalogueState }) {
  const subject = s.coach
    ? "Coach"
    : s.cabinet
      ? "Client"
      : s.parent
        ? "Parent"
        : "Athlète";
  const field = (
    key: string,
    label: string,
    type = "text",
    placeholder = "facultatif",
  ) => (
    <div>
      <label className="q" htmlFor={"tm-" + key}>
        {label}
      </label>
      <input
        type={type}
        id={"tm-" + key}
        inputMode={type === "tel" ? "tel" : undefined}
        value={s.fields[key] || ""}
        placeholder={placeholder}
        onChange={(e) => s.onField(key, e.target.value)}
      />
    </div>
  );
  return (
    <details
      className="card idcard tm-id"
      style={{ marginBottom: 12 }}
      open={s.identityOpen}
      onToggle={(e) => {
        if (e.currentTarget.open !== s.identityOpen)
          s.onField("identityOpen", e.currentTarget.open);
      }}
    >
      <summary>
        <b>
          {s.identitySummary ||
            (s.name ? "Modifier la fiche" : "Renseigner la fiche")}
        </b>{" "}
        <span className="tm-mut">
          {s.coach || s.cabinet
            ? subject
            : s.parent
              ? "Parent" +
                (s.fields.enfant ? " de " + s.fields.enfant : "") +
                (s.sport ? " · " + s.sportLabel : "")
              : s.sportLabel || "Sport à choisir"}
        </span>
      </summary>
      <div className="grid g2" style={{ marginTop: 10 }}>
        {field("nom", subject, "text", "Prénom Nom")}
        {s.parent && (
          <div>
            {field(
              "enfant",
              "Athlète concerné",
              "text",
              "Nom si son dossier n’existe pas",
            )}
            <div className="actions">
              <button type="button" className="sec" id="tm-link-ath">
                Rechercher un athlète
              </button>
              <button type="button" className="sec" id="tm-unlink-ath">
                Sans dossier existant
              </button>
            </div>
            <p className="tm-hint" id="tm-link-state">
              {s.identityHint ||
                (s.linked
                  ? "Dossier sélectionné. Les réponses du parent et de l’athlète restent séparées."
                  : "Nom renseigné manuellement. Tu peux choisir un dossier existant sans fusionner les réponses.")}
            </p>
          </div>
        )}
        {!s.coach && !s.cabinet && (
          <div>
            <label className="q" htmlFor="tm-sport">
              {s.parent ? "Sport de l’athlète" : "Sport"}
            </label>
            <select
              id="tm-sport"
              value={s.sport}
              onChange={(e) => s.onField("sport", e.target.value)}
            >
              {s.sports.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.label}
                </option>
              ))}
            </select>
            {s.needSport && (
              <p id="tm-need" className="tm-hint" role="alert">
                Choisis d’abord le sport de l’athlète : les questions sont
                adaptées au sport.
              </p>
            )}
          </div>
        )}
      </div>
      <details className="tm-extra">
        <summary>Informations facultatives</summary>
        <div className="grid g2">
          <div className="tm-ph" style={{ gridColumn: "1/-1" }}>
            <span className="av">
              {s.photo ? (
                <img alt="" src={s.photo} />
              ) : (
                (
                  (s.name || "?")
                    .trim()
                    .split(/\s+/)
                    .map((w) => w.charAt(0))
                    .join("")
                    .slice(0, 2) || "?"
                ).toUpperCase()
              )}
            </span>
            <label className="sec" style={{ cursor: "pointer", margin: 0 }}>
              Photo
              <input
                type="file"
                id="tm-photo"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) s.onPhoto(file);
                }}
              />
            </label>
            {s.fields.photo && (
              <button type="button" className="sec" id="tm-photo-x">
                Retirer la photo
              </button>
            )}
            <span className="tm-hint" style={{ margin: 0 }}>
              Facultative, gardée sur cet appareil, jamais envoyée à l’IA ni
              mise dans les PDF.
            </span>
          </div>
          {field("tel", "Téléphone", "tel")}
          {field("mail", "Mail", "email")}
          <p className="tm-hint" style={{ gridColumn: "1/-1", margin: 0 }}>
            Son numéro et son mail s’il en a (même mineur), sinon ceux d’un
            parent. Gardés sur cet appareil, jamais envoyés à l’IA. Servent à
            envoyer les liens.
            {s.fields.tel && (
              <>
                {" "}
                <a href={"tel:" + s.fields.tel.replace(/[^\d+]/g, "")}>
                  Appeler
                </a>
              </>
            )}
            {s.fields.mail && (
              <>
                {" "}
                <a href={"mailto:" + s.fields.mail}>Écrire</a>
              </>
            )}
          </p>
          {(s.collective || s.coach || (s.sport && !s.cabinet && !s.parent)) &&
            field("equipe", "Équipe ou groupe", "text", "ex. U18 G1")}
          {!s.coach && !s.parent && (
            <label className="chk" style={{ margin: "8px 0 0" }}>
              <input
                type="checkbox"
                id="tm-etudiant"
                checked={!!s.etudiant}
                onChange={(e) => s.onField("etudiant", e.target.checked)}
              />{" "}
              <span>
                Étudiant : fait remonter en tête le parcours, les protocoles et
                les carnets pour les études
              </span>
            </label>
          )}
        </div>
        <label className="chk ia-only" style={{ margin: "10px 0 0" }}>
          <input
            type="checkbox"
            id="tm-consent"
            checked={s.consent}
            onChange={(e) => s.onField("consent", e.target.checked)}
          />{" "}
          <span>
            {s.coach
              ? "Accord du coach pour l’analyse par IA (données sans son nom). Recueilli oralement ou par écrit avant l’usage."
              : s.cabinet
                ? "Accord du client (ou de son représentant légal s’il est mineur) pour l’analyse par IA (données sans son nom). Recueilli oralement ou par écrit avant l’usage."
                : s.parent
                  ? "Accord du parent (et de l’athlète ou de son représentant légal) pour l’analyse par IA (données sans noms). Recueilli oralement ou par écrit avant l’usage."
                  : "Accord de l’athlète (ou de son représentant légal s’il est mineur) pour l’analyse par IA (données sans son nom). Recueilli oralement ou par écrit avant l’usage."}
          </span>
        </label>
        <div className="tm-auto" style={{ margin: "10px 0 0" }}>
          <label className="chk" style={{ margin: 0 }}>
            <input
              type="checkbox"
              id="tm-auto"
              checked={!!s.auto}
              onChange={(e) => s.onField("auto", e.target.checked)}
            />{" "}
            <span>
              {"Accord écrit " +
                (s.coach ? "du coach" : s.cabinet ? "du client (ou de son représentant légal s’il est mineur)" : s.parent ? "du parent" : "de l’athlète (ou de son représentant légal s’il est mineur)") +
                " pour l’analyse automatique de ses retours : ses réponses, sans son nom, sont déposées dans mon Google Drive et analysées par Claude dans mon espace de travail. Je relis tout avant de lui remettre quoi que ce soit."}
            </span>
          </label>
          {s.auto ? (
            <p className="muted" style={{ margin: "6px 0 0 26px", fontSize: ".85rem" }}>
              {(s.autoCode ? "Repère dans le Drive : " + s.autoCode + ". " : "") +
                (!s.autoGlobal
                  ? "L’analyse automatique est désactivée pour toute l’appli."
                  : !s.autoReady
                    ? "Google Drive n’est pas connecté sur cet appareil (Réglages, sauvegarde automatique) : les retours attendent."
                    : "Chaque retour relevé part dans « ADN Win suivis à analyser ».") +
                (s.autoPending ? " En attente : " + s.autoPending + "." : "")}{" "}
              {!s.autoGlobal ? (
                <button type="button" className="sec" onClick={() => s.onField("autoGlobal", true)}>
                  Activer pour toute l’appli
                </button>
              ) : s.autoPending && s.autoReady ? (
                <button type="button" className="sec" onClick={() => s.onField("autoRun", true)}>
                  Déposer maintenant
                </button>
              ) : null}
              {s.autoGlobal ? (
                <button type="button" className="sec" onClick={() => s.onField("autoGlobal", false)}>
                  Désactiver pour toute l’appli
                </button>
              ) : null}
            </p>
          ) : null}
        </div>
        <div style={{ marginTop: 10 }}>
          <label className="q" htmlFor="tm-noms">
            Autres noms à masquer (IA, copies pour mes skills, exports anonymes)
          </label>
          <textarea
            id="tm-noms"
            rows={2}
            value={s.fields.noms || ""}
            placeholder="Proches, coéquipiers, club, ville… un par ligne ou séparés par des virgules. « Mérignac = [ville] » pour choisir le remplacement."
            onChange={(e) => s.onField("noms", e.target.value)}
          />
        </div>
      </details>
    </details>
  );
}
function TestCard({ test: t, s, favorite, onFavorite }: { test: Test; s: CatalogueState; favorite: boolean; onFavorite: (id: string) => void }) {
  const done = !!t.sessions.length,
    complete = t.sessions.filter((x) => x.complete).length,
    base = "#/t/" + t.id;
  const lead = (
    <p className="lead" style={{ marginBottom: 10 }}>
      {t.description}
    </p>
  );
  const body = (
    <>
      {done && lead}
      <div className="actions" style={{ margin: "0 0 6px" }}>
        {t.past ? (
          <p className="muted" style={{ margin: 0 }}>
            {"Passations faites avant le changement d’espace : à relire seulement."}
          </p>
        ) : (
          <button type="button" className="act" data-new={t.id}>
            Nouvelle passation
          </button>
        )}
        {!t.noSend && (
          <button type="button" className="sec" data-send={t.id}>
            Envoyer par lien
          </button>
        )}
      </div>
      <details className="tm-more">
        <summary>Autres actions</summary>
        <div className="tm-more-in">
          <div className="actions" style={{ margin: "6px 0 0" }}>
            {!s.cabinet && !s.coach && (
              <>
                {t.modes.length > 1 && (
                  <select
                    className="tm-kitmode"
                    id={"kitm-" + t.id}
                    aria-label="Version à imprimer"
                    defaultValue={t.mode}
                  >
                    {t.modes.map((m) => (
                      <option value={m.id} key={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                )}
                <button type="button" className="sec" data-kit={t.id}>
                  Fiche vierge (PDF)
                </button>
                <button
                  type="button"
                  className="sec"
                  data-kit={t.id}
                  data-full="1"
                >
                  Kit complet (PDF)
                </button>
              </>
            )}
            {!s.parent && !s.coach && s.collective && (
              <a className="sec" href={base + "/equipe"}>
                Vue d’équipe
              </a>
            )}
          </div>
        </div>
      </details>
      {done ? (
        <div className="prog-list">
          {t.sessions.map((row) => {
            const url = base + "/" + encodeURIComponent(row.id);
            return (
              <div className="tm-row" key={row.id}>
                <a className="prow" href={url + (row.empty ? "" : "/resultat")}>
                  <span>
                    <b>{row.date || "Sans date"}</b>
                    {row.seance ? " · séance " + row.seance : ""}
                    <br />
                    <span className="in-s">{row.summary}</span>
                  </span>
                </a>
                <span className="tm-side">
                  <span
                    className={"st s" + (row.complete ? 2 : 1)}
                    style={{ textAlign: "center" }}
                  >
                    {row.complete ? "Complète" : row.done + "/" + row.total}
                  </span>
                  {!row.empty && (
                    <a className="sec tm-mini" href={url + "/resultat"}>
                      Consulter
                    </a>
                  )}
                  <a
                    className="sec tm-mini"
                    href={url + (row.complete ? "" : "/reprendre")}
                  >
                    {row.complete ? "Modifier les réponses" : "Reprendre"}
                  </a>
                  <button
                    type="button"
                    className="sec danger tm-mini"
                    data-del={t.id + "|" + row.id}
                    aria-label={"Supprimer la passation du " + row.date}
                  >
                    Supprimer
                  </button>
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="tm-mut">
          Aucune passation pour{" "}
          {s.coach
            ? "ce coach"
            : s.cabinet
              ? "ce client"
              : s.parent
                ? "ce parent"
                : "cet athlète"}
          .
        </p>
      )}
      {t.evolution && <EvolutionChart data={t.evolution} />}
    </>
  );
  return (
    <div
      className={
        "card tm-tc" + (done ? " tm-done" + (t.open ? " tm-open" : "") : "")
      }
      data-k={(t.title + " " + t.description).toLowerCase()}
      style={{ marginBottom: 12 }}
    >
      <div className="tm-ch">
        <h3>
          {complete > 0 && (
            <span className="tm-ok" aria-hidden="true">
              ✓{" "}
            </span>
          )}
          {t.title}
        </h3>
        <button type="button" className="sec tm-mini" aria-pressed={favorite} aria-label={(favorite ? "Retirer des favoris : " : "Ajouter aux favoris : ") + t.title} onClick={() => onFavorite(t.id)}>{favorite ? "Favori" : "Ajouter aux favoris"}</button>
        {done && (
          <button
            type="button"
            className="sec tm-mini tm-tog"
            data-fold={t.id}
            aria-expanded={t.open}
            onClick={(e) => {
              e.stopPropagation();
              s.onFilter("fold", t.id);
            }}
          >
            {t.open ? "Replier" : "Déplier"}
          </button>
        )}
      </div>
      {!done && lead}
      <p className="tm-badges">
        <span className="tm-badge">{t.duration}</span>
        {done ? (
          <span className="tm-badge on">
            {complete
              ? complete + " complétée" + (complete > 1 ? "s" : "")
              : "En cours"}
            {t.sessions.length > 1
              ? " (" + t.sessions.length + " passations)"
              : ""}{" "}
            · dernière : {t.sessions[0]?.date || "sans date"}
          </span>
        ) : (
          <span className="tm-badge">Jamais faite</span>
        )}
      </p>
      {done ? <div className="tm-fold" style={s.query.trim() ? {display:"block"} : undefined}>{body}</div> : body}
    </div>
  );
}
export function QuestionnaireCatalogue({
  state: s,
}: {
  state: CatalogueState;
}) {
  const [favorites, setFavorites] = useState<string[]>(() => { try { const v = JSON.parse(localStorage.getItem("adnwin_test_favorites") || "[]"); return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []; } catch { return []; } });
  const toggleFavorite = (id: string) => setFavorites(old => { const next = old.includes(id) ? old.filter(x => x !== id) : [...old, id]; try { localStorage.setItem("adnwin_test_favorites", JSON.stringify(next)); } catch {} return next; });
  const usage: Record<string, { n: number; last?: string }> = (() => { try { return JSON.parse(localStorage.getItem("adnwin_usage") || "{}"); } catch { return {}; } })();
  const quick = [...s.tests].sort((a,b) => Number(favorites.includes(b.id)) - Number(favorites.includes(a.id)) || (usage["test : " + b.id]?.last || "").localeCompare(usage["test : " + a.id]?.last || "") || (usage["test : " + b.id]?.n || 0) - (usage["test : " + a.id]?.n || 0)).filter(t => !t.past).filter(t => favorites.includes(t.id) || (usage["test : " + t.id]?.n || 0) > 0).slice(0,5);
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  const query = normalize(s.query),
    visible = s.tests.filter(
      (t) =>
        (!s.theme ||
          s.themes.find((g) => g.id === s.theme)?.ids.includes(t.id)) &&
        (!query ||
          normalize(t.title + " " + t.description).includes(query)),
    );
  return (
    <div data-react-questionnaire="catalogue" data-section={s.section || "tests"}>
      {(s.section === "profil" || s.section === "suivi") && s.protos && s.protos[0] && (
        <div className="card tm-proto-resume" id="tm-proto-resume">
          <p style={{ margin: "0 0 6px" }}>
            <b>Protocole en cours</b> · {s.protos[0]!.title}
            <br />
            <span className="tm-mut">
              {s.protos[0]!.step} · {s.protos[0]!.sessions} séance{s.protos[0]!.sessions > 1 ? "s" : ""} sur {s.protos[0]!.min} conseillées
              {s.protos.length > 1 ? " · " + (s.protos.length - 1) + " autre" + (s.protos.length > 2 ? "s" : "") + " en cours" : ""}
            </span>
          </p>
          <button type="button" className="act tm-mini" data-proto="1">
            Reprendre le protocole
          </button>
        </div>
      )}
      {s.undoTest && <p className="box" id="tmDeleteUndo" role="status"><span>Dernière passation supprimée des listes, restaurable pendant 7 jours sur cet appareil.</span>{" "}<button type="button" className="sec" data-undo-test="1">Restaurer la passation</button></p>}
      <div
        className="page-head"
        style={
          s.photo
            ? { display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }
            : undefined
        }
      >
        {s.photo && (
          <img
            alt=""
            src={s.photo}
            style={{
              width: 128,
              height: 128,
              borderRadius: 20,
              objectFit: "cover",
              flex: "none",
            }}
          />
        )}
        <div style={{ flex: "1 1 220px", minWidth: 0 }}>
        <p className="eyebrow">
          {s.coach
            ? "Mentorat de coachs"
            : s.cabinet
              ? "Cabinet"
              : s.parent
                ? "Parent"
                : "Tests"}
        </p>
        <h1>{s.who}</h1>
        <p>
          {s.sportLabel || "Sport à choisir"} · les réponses restent sur cet
          appareil.
          {s.parent
            ? " Le dossier du parent est séparé de celui de l’athlète."
            : s.cabinet
              ? " Questions adaptées au cabinet."
              : ""}
        </p>
        </div>
      </div>
      {s.tests.length > 0 && (
        <div className="tm-search">
          <label className="q" htmlFor="tm-q">
            Je connais le test
          </label>
          <input
            type="search"
            id="tm-q"
            placeholder="Rechercher un test par nom ou mot-clé"
            autoComplete="off"
            value={s.query}
            onChange={(e) => s.onFilter("query", e.target.value)}
          />
        </div>
      )}
      {!s.query && !s.theme && quick.length > 0 && <div className="card" style={{marginBottom:12}}><h2 style={{fontSize:"1rem",marginTop:0}}>Favoris et tests récents</h2><div className="actions">{quick.map(t => <button type="button" className="sec" data-new={t.id} key={t.id}>{t.title}{favorites.includes(t.id) ? " · Favori" : ""}</button>)}</div></div>}
      {!query && <div className="questionnaire-discovery">
        <button type="button" className="act" data-rech="1">
          Je pars d’une difficulté
        </button>{" "}
        <span className="tm-mut">
          Protocoles, parcours, tests et carnets proposés.
        </span>
      </div>}
      <div className="catalogue-filterbar">
        <label htmlFor="tm-theme-select">Thème</label>
        <select id="tm-theme-select" value={s.theme} onChange={e => s.onFilter("theme", e.target.value)}>
          <option value="">Tous les thèmes ({s.tests.length} au catalogue)</option>
          {s.themes.map(g => <option key={g.id} value={g.id}>{g.label}</option>)}
        </select>
        {(query || s.theme) && <button type="button" className="sec" onClick={() => { s.onFilter("query", ""); s.onFilter("theme", ""); }}>Effacer les filtres</button>}
      </div>
      {(s.identityOpen || s.needSport || !s.name.trim()) && <Identity s={s} />}
      <p
        className="tm-mut"
        id="tm-search-status"
        role="status"
        aria-live="polite"
      >
        {query
          ? visible.length
            ? visible.length +
              " test" +
              (visible.length > 1 ? "s" : "") +
              " trouvé" +
              (visible.length > 1 ? "s" : "") +
              "."
            : "Aucun test trouvé. Essaie un autre mot ou un autre thème."
          : visible.length + " tests au catalogue"}
      </p>
      {!query && (
      <p>
        <button
          type="button"
          className="sec"
          onClick={() =>
            document
              .querySelectorAll<HTMLDetailsElement>("details.tm-theme")
              .forEach((d) => {
                d.open = true;
              })
          }
        >
          Tout déplier
        </button>{" "}
        <button
          type="button"
          className="sec"
          onClick={() =>
            document
              .querySelectorAll<HTMLDetailsElement>("details.tm-theme")
              .forEach((d) => {
                d.open = false;
              })
          }
        >
          Tout replier
        </button>
      </p>
      )}
      {s.themes
        .filter((g) => !s.theme || s.theme === g.id)
        .map((g) => {
          const tests = visible.filter((t) => g.ids.includes(t.id)),
            sessions = tests.reduce((n, t) => n + t.sessions.length, 0);
          return (
            <details
              className="tm-theme"
              key={g.id}
              hidden={!tests.length}
              open={!!s.theme || !!sessions || !!query || undefined}
            >
              <summary>
                <b>{g.label}</b>{" "}
                <span className="tm-mut">
                  {tests.length} test{tests.length > 1 ? "s" : ""}{query ? " trouvé" + (tests.length > 1 ? "s" : "") : ""}
                  {sessions
                    ? " · " +
                      sessions +
                      " passation" +
                      (sessions > 1 ? "s" : "")
                    : ""}
                </span>
              </summary>
              {tests.map((t) => (
                <TestCard test={t} s={s} key={t.id} favorite={favorites.includes(t.id)} onFavorite={toggleFavorite} />
              ))}
            </details>
          );
        })}
      {s.cabinet && !s.tests.length && (
        <div className="card">
          <p className="tm-mut">
            Aucun test n’est encore adapté au cabinet. Ils seront ajoutés au fur
            et à mesure.
          </p>
        </div>
      )}
        <details className="ia-keep card">
          <summary>Outils du catalogue</summary>
          <button type="button" className="sec" data-conseil="envoi">
            Conseiller : prochain envoi
          </button>{" "}
          <button type="button" className="sec" data-conseil="parcours">
            Conseiller : parcours de tests
          </button>{" "}
          <button type="button" className="sec" data-conseil="doublon">
            Un nouvel outil fait-il doublon ?
          </button>{" "}
          <button type="button" className="sec" data-conseil="fiches">
            Fiches du catalogue
          </button>{" "}
          <button type="button" className="sec" data-conseil="habitudes">
            Mes habitudes
          </button>
        </details>
      <div className="catalogue-support" aria-label="Fiche, historique et conseils">
      <div className="tm-tools">
        <a href="#/tests/dossier">Toutes les passations</a>
        {!s.coach && !s.parent && !s.cabinet && (
          <a href="#/p/synthese">Synthèse</a>
        )}
      </div>
      {!(s.identityOpen || s.needSport || !s.name.trim()) && <Identity s={s} />}
      {(s.cabinet || s.parent) && (
        <section className="card tm-next">
          <h2>Que veux-tu faire ?</h2>
          <p>
            Le nom{s.parent ? " et le sport de l’athlète" : ""} suffi
            {s.parent ? "sent" : "t"}. Les autres informations sont
            facultatives.
          </p>
          <div className="actions">
            <button className="act" type="button" data-tm-start="tests">
              Choisir un test
            </button>
            <button className="sec" type="button" data-tm-start="seance">
              Préparer une séance
            </button>
          </div>
          <p className="tm-hint" id="tm-person-save" role="status">
            Enregistrement automatique sur cet appareil.
          </p>
        </section>
      )}
      <p className="tm-mut cat-suivi-empty">Rien à suivre pour l’instant : les envois par lien, l’espace de suivi et le point du jour apparaîtront ici.</p>
      {!!s.links.length && (
        <div className="card cat-suivi" style={{ marginBottom: 12 }}>
          <h3>Envois par lien</h3>
          {s.links.map((link) => (
            <div
              className="tm-row"
              style={{ alignItems: "center" }}
              key={link.id}
            >
              <span style={{ flex: 1, minWidth: 0 }}>
                <b>{link.title}</b>
                <br />
                <span className="tm-mut">
                  {link.date} · {link.label}
                </span>
              </span>
              <span className="tm-side">
                {link.carnet && link.carnetKey && (
                  <button
                    type="button"
                    className="sec tm-mini"
                    data-carnetview={link.carnetKey}
                  >
                    Voir
                  </button>
                )}
                {link.active ? (
                  <>
                    <button
                      type="button"
                      className="sec tm-mini"
                      data-envcopy={link.id}
                    >
                      Lien
                    </button>
                    <button
                      type="button"
                      className="sec danger tm-mini"
                      data-envdel={link.id}
                    >
                      {link.team ? "Clôturer" : "Annuler"}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="sec danger tm-mini"
                    data-envrm={link.id}
                  >
                    Retirer
                  </button>
                )}
              </span>
            </div>
          ))}
          {s.links.some((link) => link.waiting) && (
            <p style={{ margin: "8px 0 0" }}>
              <button type="button" className="sec" data-envcheck="1">
                Vérifier les réponses
              </button>
            </p>
          )}
        </div>
      )}
      {!!s.localCarnets.length && (
        <div className="card cat-suivi" style={{ marginBottom: 12 }}>
          <h3>Carnets</h3>
          {s.localCarnets.map((c) => (
            <div key={c.id} style={{ marginBottom: 10 }}>
              <div className="tm-row" style={{ alignItems: "center" }}>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b>{c.title}</b>
                  <span className="tm-mut" style={{ marginLeft: 8 }}>
                    {c.count} entrée{c.count > 1 ? "s" : ""}
                  </span>
                </span>
                <button
                  type="button"
                  className="sec tm-mini"
                  data-carnetview={c.id}
                >
                  Voir
                </button>
              </div>
              <Bande band={c.band} text={c.text} />
            </div>
          ))}
        </div>
      )}
      {s.coach && <div id="tm-access-follow" hidden />}
      {s.coach && <div id="tm-supervised-record" />}
      {!s.coach && <div id="tm-athlete-follow" hidden />}
      {!s.coach && !s.parent && !s.cabinet && <div id="tm-parent-regard" hidden />}
      <details className="tm-course-discovery" open={!!s.etudiant}><summary>{s.etudiant ? "Parcours conseillé pour un étudiant" : "Besoin d’un parcours conseillé ?"}</summary><Courses courses={s.courses} /></details>
      </div>
      <details className="card tm-manage">
        <summary>Gérer ce dossier</summary>
        {s.coach || s.cabinet ? (
          <p>
            <button type="button" className="sec" id="tm-convert">
              {s.coach ? "Passer en client du cabinet" : "Passer en Mentorat"}
            </button>
          </p>
        ) : null}
        <p>
          <button type="button" className="sec danger" id="tm-delall">
            Supprimer toutes les passations (garder le dossier)
          </button>
        </p>
        <p>
          <button type="button" className="sec danger" id="tm-delath">
            Supprimer{" "}
            {s.coach
              ? "ce coach"
              : s.cabinet
                ? "ce client"
                : s.parent
                  ? "ce parent"
                  : "cet athlète"}
          </button>
        </p>
      </details>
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
