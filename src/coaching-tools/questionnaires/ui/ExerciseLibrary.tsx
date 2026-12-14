import { Fragment } from "react";
export interface Exercise {
  id: string;
  titre: string;
  duree: string;
  niveau: string;
  consigne: string;
  objectif: string;
  clinique?: boolean;
  ref?: { url: string; txt: string } | null;
  respiration?: string;
  included?: boolean;
  source?: {
    url?: string;
    auteurs?: string;
    annee?: string | number;
    titre?: string;
  };
  nouveaute?: string;
}
export interface ExerciseLibraryProps {
  title: string;
  dimension: string;
  dimensions: { id: string; title: string }[];
  exercises: Exercise[];
  onDimension: (id: string) => void;
  onChange: (index: number, key: string, value: string) => void;
  onAction: (action: string, index?: number) => void;
}
export function ExerciseLibrary(p: ExerciseLibraryProps) {
  const field = (
    e: Exercise,
    i: number,
    key: "titre" | "duree" | "consigne" | "objectif",
    label: string,
    prefix: string,
  ) => (
    <>
      <label className="q" htmlFor={prefix + i}>
        {label}
      </label>
      {key === "consigne" ? (
        <textarea
          id={prefix + i}
          data-f={key}
          data-i={i}
          value={e[key] || ""}
          onChange={(event) => p.onChange(i, key, event.target.value)}
        />
      ) : (
        <input
          type="text"
          id={prefix + i}
          data-f={key}
          data-i={i}
          value={e[key] || ""}
          onChange={(event) => p.onChange(i, key, event.target.value)}
        />
      )}
    </>
  );
  return (
    <div data-react-questionnaire="library">
      <div className="tm-tools no-print">
        <a className="sec" href="#/tests">‹ Tests</a>
      </div>
      <div className="page-head">
        <p className="eyebrow">Bibliothèque d’exercices</p>
        <h1>{p.title}</h1>
        <p>
          {
            "Modifie, supprime ou ajoute des exercices. Les changements sont enregistrés sur cet appareil et servent pour tous les comptes rendus. Jetons possibles : {{act}} (l’action clé), {{cadre}} (le match, le combat, la course…), {{err}}, {{mime}}, {{rit}}."
          }
        </p>
      </div>
      <div className="card">
        <label className="q" htmlFor="ex-dim">
          Habileté à modifier
        </label>
        <select
          id="ex-dim"
          style={{ width: "100%" }}
          value={p.dimension}
          onChange={(e) => p.onDimension(e.target.value)}
        >
          {p.dimensions.map((d) => (
            <option value={d.id} key={d.id}>
              {d.title}
            </option>
          ))}
        </select>
      </div>
      {p.exercises.map((e, i) => (
        <div className="card" key={e.id}>
          <div className="tm-ch">
            <h3>Exercice {i + 1}</h3>
            <button
              type="button"
              className="sec danger tm-mini"
              data-rm={i}
              onClick={() => p.onAction("remove", i)}
            >
              Supprimer
            </button>
          </div>
          {field(e, i, "titre", "Titre", "ex-t")}
          <div className="grid g2">
            <div>{field(e, i, "duree", "Durée", "ex-d")}</div>
            <div>
              <label className="q" htmlFor={"ex-n" + i}>
                Niveau de preuve
              </label>
              <select
                id={"ex-n" + i}
                data-f="niveau"
                data-i={i}
                value={e.niveau}
                onChange={(event) =>
                  p.onChange(i, "niveau", event.target.value)
                }
              >
                {["Solide", "Plausible", "À tester"].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </div>
          </div>
          {field(e, i, "consigne", "Consigne", "ex-c")}
          {field(e, i, "objectif", "Objectif", "ex-o")}
        </div>
      ))}
      <div className="actions">
        <button
          type="button"
          className="act"
          id="ex-add"
          onClick={() => p.onAction("add")}
        >
          Ajouter un exercice
        </button>
        <button
          type="button"
          className="sec"
          id="ex-reset"
          onClick={() => p.onAction("reset")}
        >
          Rétablir les exercices d’origine pour cette habileté
        </button>
      </div>
    </div>
  );
}
export interface ReportProps {
  testId: string;
  sessionId: string;
  complete: boolean;
  done: number;
  total: number;
  name: string;
  date: string;
  sportLabel: string;
  tab: string;
  units: {
    id: string;
    label: string;
    level: string;
    norm: number;
    selected: boolean;
    levelLabel: string;
    exercises: Exercise[];
  }[];
  aiAvailable: boolean;
  provider: string;
  hasAnalysis: boolean;
  clinical: boolean;
  aiUse: boolean;
  aiText: string;
  aiOn: boolean;
  suggestions: Record<string, Exercise[]>;
  links: { url: string; title: string }[];
  status: string;
  textStatus: string;
  busy: boolean;
  textBusy: boolean;
  onTab: (tab: string) => void;
  onChange: (kind: string, key: string, value: boolean | string) => void;
  onAction: (action: string, key?: string, index?: number) => void;
}
export function QuestionnaireReport(p: ReportProps) {
  const base = "#/t/" + p.testId + "/" + encodeURIComponent(p.sessionId),
    selected = p.units.filter((u) => u.selected),
    strong = p.units
      .filter((u) => u.level === "strong")
      .sort((a, b) => b.norm - a.norm);
  const exercise = (e: Exercise) => (
    <div
      className={"tm-ex" + (e.included ? "" : " no-print tm-off")}
      key={e.id}
    >
      <label className="chk no-print" style={{ margin: "0 0 4px" }}>
        <input
          type="checkbox"
          data-xo={e.id}
          checked={!!e.included}
          onChange={(event) =>
            p.onChange("exercise", e.id, event.target.checked)
          }
        />{" "}
        <span className="tm-mut">Inclure</span>
      </label>
      <p style={{ margin: 0 }}>
        <b>{e.titre}</b> <span className="tm-mut">· {e.duree}</span>
      </p>
      <p style={{ margin: "4px 0" }}>{e.consigne}</p>
      <p className="tm-mut" style={{ margin: 0 }}>
        Objectif : {e.objectif}
        {e.niveau && (
          <span className="no-print">
            {e.clinique ? " · Cabinet (clinique)" : ""} · {e.niveau}
            {e.ref && (
              <>
                {" "}
                ·{" "}
                <a href={e.ref.url} target="_blank" rel="noopener">
                  {e.ref.txt || "source"}
                </a>
              </>
            )}
          </span>
        )}
      </p>
      {e.respiration && (
        <p style={{ margin: "4px 0 0" }}>
          Guide de respiration à suivre sur ton téléphone :{" "}
          <a href={e.respiration}>{e.respiration}</a>
        </p>
      )}
    </div>
  );
  const button = (id: string, label: string, disabled = false, cls = "sec") => (
    <button
      type="button"
      className={cls}
      id={id}
      disabled={disabled}
      onClick={() => p.onAction(id)}
    >
      {label}
    </button>
  );
  return (
    <div data-react-questionnaire="report">
      {!p.complete && (
        <div className="box warn tm-entry-notice" role="status">
          <b>Résultat provisoire · questionnaire incomplet</b>
          <p>
            {p.done} / {p.total} questions notées. Des réponses restent à
            compléter. Les réponses manquantes ne permettent pas de conclure à
            une absence de difficulté.
          </p>
          <a className="act no-print" href={base + "/reprendre"}>
            Continuer le questionnaire
          </a>
        </div>
      )}
      <div className="no-print tm-top">
        <a className="sec" href={base + "/resultat"}>
          ‹ Synthèse
        </a>
        {button("cr-print", "Imprimer", false, "act")}
        {button("cr-md", "Copier le texte")}
        {button("cr-mdf", "Télécharger (PDF)")}
        {button("cr-html", "Bilan HTML (ma charte)")}
        <a className="sec" href={"#/t/" + p.testId + "/exercices"}>
          Modifier la bibliothèque
        </a>
      </div>
      <div className="tm-tabs no-print" role="tablist" id="cr-tabs">
        <button
          type="button"
          role="tab"
          data-ctab="doc"
          className={p.tab === "doc" ? "on" : ""}
          aria-selected={p.tab === "doc"}
          onClick={() => p.onTab("doc")}
        >
          Document à remettre
        </button>
        <button
          type="button"
          role="tab"
          data-ctab="prep"
          className={p.tab === "prep" ? "on" : ""}
          aria-selected={p.tab === "prep"}
          onClick={() => p.onTab("prep")}
        >
          Préparer<span className="ia-only"> (axes, IA)</span>
          <span className="no-ia-only"> les axes</span>
        </button>
      </div>
      <div
        className={"tm-cpane no-print" + (p.tab === "prep" ? "" : " tm-coff")}
        data-cp="prep"
      >
        <div className="card no-print" style={{ marginBottom: 12 }}>
          <h3>Axes à inclure</h3>
          <p className="tm-hint">
            Les trois habiletés les plus faibles sont proposées. Coche ou
            décoche. Deux exercices par axe sont proposés d’office ; les autres
            apparaissent grisés dans le document, coche « Inclure » pour les
            ajouter. C’est toi qui décides de ce que l’athlète reçoit.
          </p>
          {p.units
            .slice()
            .sort((a, b) => a.norm - b.norm)
            .map((u) => (
              <label className="chk" key={u.id}>
                <input
                  type="checkbox"
                  data-axe={u.id}
                  checked={u.selected}
                  onChange={(e) => p.onChange("axis", u.id, e.target.checked)}
                />{" "}
                <span>
                  {u.label} <span className="tm-mut">({u.levelLabel})</span>
                </span>
              </label>
            ))}
        </div>
        <div className="card no-print ia-only" style={{ marginBottom: 12 }}>
          <h3>Chercher de nouvelles pistes d’exercices (IA)</h3>
          <p className="tm-hint">
            L’IA cherche sur le web des travaux récents pour les axes cochés
            ci-dessus et propose des exercices avec leurs sources. Envoyé : le
            sport, les noms des habiletés et les titres des exercices déjà en
            bibliothèque, jamais le nom de l’athlète. Les propositions sont à
            vérifier avant de les donner : rien n’est ajouté sans ton clic.
          </p>
          <label className="chk" style={{ margin: "8px 0" }}>
            <input
              type="checkbox"
              id="cr-clin"
              checked={p.clinical}
              onChange={(e) => p.onChange("clinical", "", e.target.checked)}
            />{" "}
            <span>
              Inclure des pistes cliniques (usage cabinet) : elles restent hors
              du compte rendu de l’athlète tant que tu ne les coches pas.
            </span>
          </label>
          {button(
            "cr-ai",
            p.aiAvailable
              ? "Chercher avec " + p.provider
              : "Ajoute une clé IA dans Réglages",
            !p.aiAvailable || p.busy,
            "act",
          )}{" "}
          <span className="tm-mut" id="cr-ai-st" role="status">
            {p.status}
          </span>
          {Object.entries(p.suggestions).map(([id, list]) => {
            const unit = p.units.find((u) => u.id === id);
            return unit ? (
              <Fragment key={id}>
                <h4>{unit.label}</h4>
                {list.length ? (
                  list.map((e, k) => (
                    <div className="tm-ex" key={k}>
                      <p style={{ margin: 0 }}>
                        <b>{e.titre}</b>{" "}
                        <span className="tm-mut">
                          · {e.duree} · {e.niveau || "À tester"}
                        </span>
                      </p>
                      <p style={{ margin: "4px 0" }}>{e.consigne}</p>
                      <p className="tm-mut" style={{ margin: 0 }}>
                        Objectif : {e.objectif}
                      </p>
                      {e.clinique && (
                        <p className="tm-mut" style={{ margin: "4px 0 0" }}>
                          Piste clinique : cabinet seulement.
                        </p>
                      )}
                      {e.nouveaute && (
                        <p className="tm-mut" style={{ margin: "4px 0 0" }}>
                          Nouveauté : {e.nouveaute}
                        </p>
                      )}
                      <p className="tm-mut" style={{ margin: "4px 0 0" }}>
                        Source :{" "}
                        {e.source?.url ? (
                          <a href={e.source.url} target="_blank" rel="noopener">
                            {[
                              e.source.auteurs,
                              e.source.annee,
                              e.source.titre || "lien",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                          </a>
                        ) : (
                          [e.source?.auteurs, e.source?.annee, e.source?.titre]
                            .filter(Boolean)
                            .join(" ") || "non fournie"
                        )}
                      </p>
                      <p style={{ margin: "6px 0 0" }}>
                        <button
                          type="button"
                          className="sec tm-mini"
                          data-aiadd={id + "|" + k}
                          onClick={() => p.onAction("add", id, k)}
                        >
                          Ajouter à la bibliothèque
                        </button>{" "}
                        <button
                          type="button"
                          className="sec tm-mini"
                          data-aiskip={id + "|" + k}
                          onClick={() => p.onAction("skip", id, k)}
                        >
                          Écarter
                        </button>
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="tm-mut">Rien de fiable trouvé pour cet axe.</p>
                )}
              </Fragment>
            ) : null;
          })}
          {!!p.links.length && (
            <details style={{ marginTop: 8 }}>
              <summary className="tm-mut">Pages consultées par l’IA</summary>
              <ul>
                {p.links.map((link, i) => (
                  <li key={i}>
                    <a href={link.url} target="_blank" rel="noopener">
                      {link.title || link.url}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
        <div className="card no-print ia-only" style={{ marginBottom: 12 }}>
          <h3>Texte personnalisé par l’IA (facultatif)</h3>
          <p className="tm-hint">
            Le compte rendu ci-dessous reste celui de ta bibliothèque. Tu peux y
            ajouter un court message rédigé par l’IA, que tu relis et modifies
            avant de le remettre. Envoyé : le sport, les noms des habiletés avec
            leur niveau, les titres des exercices retenus ; jamais le nom ni les
            textes de l’athlète.
          </p>
          {p.hasAnalysis ? (
            <label className="chk">
              <input
                type="checkbox"
                id="cr-aiuse"
                checked={p.aiUse}
                onChange={(e) => p.onChange("aiUse", "", e.target.checked)}
              />{" "}
              <span>
                S’appuyer sur l’analyse IA du résultat (hypothèses, lectures
                croisées) pour orienter le message
              </span>
            </label>
          ) : (
            <p className="tm-mut">
              Astuce : lance d’abord « Analyse IA » sur l’écran résultat ; le
              message pourra alors s’en inspirer.
            </p>
          )}
          <p>
            {button(
              "cr-aitxt",
              p.aiText ? "Réécrire avec l’IA" : "Rédiger avec l’IA",
              p.textBusy,
            )}{" "}
            <span className="tm-mut" id="cr-aitxt-st" role="status">
              {p.textStatus}
            </span>
          </p>
          {p.aiText && (
            <>
              <label className="q" htmlFor="cr-aitext">
                Message (modifiable)
              </label>
              <textarea
                id="cr-aitext"
                rows={8}
                value={p.aiText}
                onChange={(e) => p.onChange("aiText", "", e.target.value)}
              />
              <label className="chk">
                <input
                  type="checkbox"
                  id="cr-aion"
                  checked={p.aiOn}
                  onChange={(e) => p.onChange("aiOn", "", e.target.checked)}
                />{" "}
                <span>Inclure ce message dans le compte rendu</span>
              </label>
            </>
          )}
        </div>
      </div>
      <div
        className={"tm-cpane" + (p.tab === "doc" ? "" : " tm-coff")}
        data-cp="doc"
      >
        <div className="doc" id="tm-doc">
          <div className="fh">
            <h2>Ton compte rendu{p.complete ? "" : " provisoire"}</h2>
            <div className="fs">
              {p.name} · {p.date}
              {p.sportLabel ? " · " + p.sportLabel : ""}
            </div>
          </div>
          {p.aiOn && p.aiText && (
            <>
              <h4>Un mot pour toi</h4>
              {p.aiText.split(/\n\s*\n/).map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </>
          )}
          {!!strong.length && (
            <>
              <h4>Ce qui est déjà solide</h4>
              <ul>
                {strong.map((u) => (
                  <li key={u.id}>{u.label}</li>
                ))}
              </ul>
            </>
          )}
          <h4>Ce qu’on va travailler</h4>
          {selected.length ? (
            <>
              <p className="tm-crsum">
                {selected.length}
                {selected.length > 1
                  ? " axes, un exercice à choisir dans chacun : "
                  : " axe : "}
                {selected.map((u) => u.label).join(" · ")}.
              </p>
              {selected.map((u) => {
                const off = u.exercises.filter((e) => !e.included);
                return (
                  <div className="card" style={{ marginBottom: 12 }} key={u.id}>
                    <h3>
                      {u.label} <span className="tm-mut">· {u.levelLabel}</span>
                    </h3>
                    {u.exercises.filter((e) => e.included).map(exercise)}
                    {!!off.length && (
                      <details className="no-print tm-others" data-ax={u.id}>
                        <summary>
                          {off.length} autre{off.length > 1 ? "s" : ""} exercice
                          {off.length > 1 ? "s" : ""} disponible
                          {off.length > 1 ? "s" : ""} (non inclus)
                        </summary>
                        {off.map(exercise)}
                      </details>
                    )}
                  </div>
                );
              })}
            </>
          ) : (
            <p className="tm-mut">Aucun axe sélectionné.</p>
          )}
          <p className="tm-mut">
            Choisis un exercice par axe et pratique-le régulièrement. On en
            reparle à la prochaine séance. Ce document est un support de
            travail, pas un diagnostic.
          </p>
        </div>
      </div>
    </div>
  );
}
