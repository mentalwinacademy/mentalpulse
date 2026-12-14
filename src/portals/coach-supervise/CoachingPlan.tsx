import { Fragment } from "react";
export interface CoachingPlanProps {
  step: number;
  started: number;
  fixed: [string, string, string][];
  questions: [string, string][];
  problems: [string, string][];
  values: Record<string, string | boolean>;
  status: string;
  busy: boolean;
  canSend: boolean;
  onUpdate: (key: string, value: string | boolean) => void;
  onStep: (step: number) => void;
  onAction: (action: string) => void;
  /** étapes affichées (par défaut les six) */
  steps?: number[];
  /** consultation seule : champs verrouillés, aucun envoi */
  readOnly?: boolean;
  title?: string;
  intro?: string[];
  /** lien vers le formulaire de problématique */
  nextLink?: { href: string; label: string };
  backHref?: string;
}
export function CoachingPlan(p: CoachingPlanProps) {
  const steps = p.steps || [1, 2, 3, 4, 5, 6];
  const pos = Math.max(0, steps.indexOf(p.step));
  const prevStep = steps[Math.max(0, pos - 1)] ?? 1;
  const nextStep = steps[Math.min(steps.length - 1, pos + 1)] ?? 1;
  const NAV: Record<number, string> = {
    1: "Mise en route",
    2: "Identité",
    3: "Besoins",
    4: "Selon les besoins",
    5: "Analyse et protocoles",
    6: "Bilan",
  };
  const field = (key: string, label: string, rows = 3) => (
    <label className="q">
      {label}
      <textarea
        data-tr={key}
        rows={rows}
        style={{ width: "100%", marginTop: 4 }}
        value={String(p.values[key] || "")}
        readOnly={!!p.readOnly}
        onChange={(e) => p.onUpdate(key, e.target.value)}
      />
    </label>
  );
  return (
    <div data-react-portal="coaching-plan">
      <p>
        {p.backHref ? (
          <a className="sec" href={p.backHref}>‹ Mes problématiques</a>
        ) : (
          <a className="sec" href="#/tests">‹ Retour aux tests</a>
        )}
      </p>
      <h2>{p.title || "Ma trame d’accompagnement"}</h2>
      {p.intro && (
        <div className="card">
          {p.intro.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
          {p.nextLink && (
            <p>
              <a className="act" href={p.nextLink.href}>
                {p.nextLink.label}
              </a>
            </p>
          )}
        </div>
      )}
      {!p.intro && (
      <details className="card">
        <summary>Objectif et consignes</summary>
        <p>
          Décris une seule fois comment tu conduis un accompagnement en 6
          séances. C’est ta trame de départ, à dupliquer ensuite pour chaque
          client.
        </p>
        <p>
          Réponds dans tes propres mots, comme tu travailles aujourd’hui. Pour
          les séances 4 et 5, remplis seulement les problématiques que tu
          traites et coche « pas d’outil » si nécessaire. Une réponse courte ou
          incomplète est normale.
        </p>
        <p>
          Les réponses restent sur cet appareil jusqu’à ton clic sur « Envoyer
          ma trame ». Elles sont alors chiffrées pour ton accompagnant, qui
          pourra les lire et te proposer des outils.
        </p>
      </details>
      )}
      <nav className="tr-nav no-print" aria-label="Les étapes">
        <div className="actions">
          {steps.map((n, i) => (
            <button
              type="button"
              className="sec"
              key={n}
              data-tr-nav={n}
              aria-label={"Étape " + (i + 1) + " : " + NAV[n]}
              aria-current={p.step === n ? "step" : false}
              onClick={(e) => {
                e.stopPropagation();
                p.onStep(n);
              }}
            >
              <span>{i + 1}</span>
              <span className="tr-label">. {NAV[n]}</span>
            </button>
          ))}
        </div>
        <p id="tr-progress" role="status">
          {p.started} / {steps.length} étapes amorcées · une réponse courte ou incomplète
          est normale.
        </p>
      </nav>
      {steps.map((step) => {
        const fixed = p.fixed.find((f) => f[0] === "s" + step);
        return (
          <section
            key={step}
            data-tr-step={step}
            hidden={p.step !== step}
            className="card"
          >
            <h3 tabIndex={-1}>
              {fixed
                ? fixed[1]
                : step === 4
                  ? "4. Selon les besoins"
                  : "5. Analyse et protocoles"}
            </h3>
            {step === 1 && (
              <>
                <h4>Mon point de départ</h4>
                {field(
                  "deb.pub",
                  "Le public que j’accompagne (sport, âge, niveau)",
                  2,
                )}
                {field("deb.rythme", "Durée et fréquence de mes séances", 2)}
              </>
            )}
            {fixed ? (
              <>
                <p className="tm-mut">{fixed[2]}</p>
                {p.questions.map(([key, label]) => (
                  <Fragment key={key}>
                    {field(fixed[0] + "." + key, label)}
                  </Fragment>
                ))}
              </>
            ) : (
              <>
                <p>
                  Choisis les problématiques qui correspondent à ton
                  accompagnement. Tu peux revenir sur chaque séance.
                </p>
                {p.problems.map(([id, label]) => (
                  <details className="tm-theme" key={id}>
                    <summary>{label}</summary>
                    {field(
                      "pb." + id + ".s" + step,
                      step === 4
                        ? "Ma séance 4 : ce que je fais, avec quoi"
                        : "Ma séance 5 : comment j’analyse, quel protocole",
                    )}
                    {step === 5 && (
                      <label className="chk">
                        <input
                          type="checkbox"
                          data-tr={"pb." + id + ".na"}
                          checked={!!p.values["pb." + id + ".na"]}
                          onChange={(e) =>
                            p.onUpdate("pb." + id + ".na", e.target.checked)
                          }
                        />{" "}
                        Je ne sais pas encore, ou je n’ai pas d’outil pour cette
                        problématique.
                      </label>
                    )}
                  </details>
                ))}
              </>
            )}
            {step === 6 && (
              <>
                <h4>Pour finir</h4>
                {field("fin.phrase", "Mon modèle en une phrase", 2)}
                {field("fin.manque", "Là où je me sens le moins outillé", 3)}
              </>
            )}
          </section>
        );
      })}
      <div className="actions no-print">
        <button
          type="button"
          className="sec"
          id="tr-prev"
          data-tr-nav={prevStep}
          disabled={pos === 0}
          onClick={(e) => {
            e.stopPropagation();
            p.onStep(prevStep);
          }}
        >
          Étape précédente
        </button>
        <button
          type="button"
          className="act"
          id="tr-next"
          data-tr-nav={nextStep}
          disabled={pos === steps.length - 1}
          onClick={(e) => {
            e.stopPropagation();
            p.onStep(nextStep);
          }}
        >
          Étape suivante
        </button>
      </div>
      <p className="tm-hint" id="tr-st" role="status">
        {p.status}
      </p>
      {!p.readOnly && (
        <p>
          Ne transmets ta trame que lorsqu’elle est complète et que tu en es
          sûr : elle ne s’envoie qu’une seule fois. Ensuite, tes documents se
          modifient directement.
        </p>
      )}
      <div className="actions no-print">
        {(p.readOnly
          ? [
              ["pdf", "Exporter en PDF"],
              ["copy", "Copier le texte"],
            ]
          : p.canSend
            ? [
                ["send", "Envoyer ma trame"],
                ["pdf", "Exporter en PDF"],
                ["copy", "Copier le texte"],
                ["clear", "Supprimer ma trame sur cet appareil"],
              ]
            : [
                ["pdf", "Exporter en PDF"],
                ["copy", "Copier le texte"],
                ["clear", "Supprimer ma trame sur cet appareil"],
              ]
        ).map(([key, label]) => (
          <button
            type="button"
            key={key}
            className={
              key === "send" ? "act" : key === "clear" ? "sec danger" : "sec"
            }
            data-tr-act={key}
            disabled={key === "send" && p.busy}
            onClick={(e) => {
              e.stopPropagation();
              p.onAction(key!);
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
export interface ProblemFormProps {
  problems: [string, string][];
  current: string;
  title: string;
  values: { s4: string; s5: string; na: boolean; titre: string };
  sent: Record<string, string>;
  locked: boolean;
  status: string;
  busy: boolean;
  canSend: boolean;
  skeletonSent: boolean;
  skeletonOld?: boolean;
  onSelect: (id: string) => void;
  onUpdate: (key: string, value: string | boolean) => void;
  onAction: (action: string) => void;
}
export function ProblemForm(p: ProblemFormProps) {
  const other = p.current.charAt(0) === "x";
  return (
    <div data-react-portal="problem-form">
      <p>
        <a className="sec" href="#/tests">‹ Retour aux tests</a>
      </p>
      <h2>Une problématique à la fois</h2>
      <div className="card">
        <p>
          Choisis une problématique que tu as réellement rencontrée, puis décris
          ta séance 4 (ce que tu fais, avec quoi) et ta séance 5 (comment tu
          analyses, quel protocole). Une réponse courte est normale.
        </p>
        <p>
          Une fois envoyée, une problématique ne se renvoie plus. Tu reçois sa
          fiche, que tu peux modifier toi-même. Tu peux ensuite en envoyer une
          autre.
        </p>
        {!p.skeletonSent && (
          <p>
            <b>Envoie d’abord ta trame de départ</b> (mise en route, identité,
            diagnostic, bilan) :{" "}
            <a href="#/trame">ouvrir ma trame de départ</a>.
          </p>
        )}
      </div>
      {p.skeletonSent && (
        <p className="tm-hint" style={{ margin: "8px 0 0" }}>
          {p.skeletonOld
            ? "Ta trame d’origine est conservée."
            : "Ta trame de départ est transmise."}{" "}
          <a href="#/trame/lecture">Consulter ma trame</a>
        </p>
      )}
      <label className="q" style={{ display: "block", marginTop: 12 }}>
        Problématique
        <select
          data-pb-select
          value={p.current}
          style={{ width: "100%", marginTop: 4 }}
          onChange={(e) => p.onSelect(e.target.value)}
        >
          <option value="">Choisir…</option>
          {p.problems.map(([id, label]) => (
            <option key={id} value={id}>
              {label}
              {p.sent[id] ? " (envoyée)" : ""}
            </option>
          ))}
          <option value="x1">Autre problématique (je la décris)</option>
          {Object.keys(p.sent)
            .filter((id) => id.charAt(0) === "x" && id !== "x1")
            .map((id) => (
              <option key={id} value={id}>
                {p.sent[id]} (envoyée)
              </option>
            ))}
        </select>
      </label>
      {p.current && (
        <div className="card" style={{ marginTop: 12 }}>
          <h3 tabIndex={-1}>{p.title}</h3>
          {p.locked && (
            <p className="tm-hint">
              Cette problématique est déjà envoyée. Modifie sa fiche dans « Mes
              documents ».
            </p>
          )}
          {other && (
            <label className="q">
              Nom de la problématique
              <input
                data-pb="titre"
                style={{ width: "100%", marginTop: 4 }}
                value={p.values.titre}
                readOnly={p.locked}
                onChange={(e) => p.onUpdate("titre", e.target.value)}
              />
            </label>
          )}
          <label className="q">
            Ma séance 4 : ce que je fais, avec quoi
            <textarea
              data-pb="s4"
              rows={4}
              style={{ width: "100%", marginTop: 4 }}
              value={p.values.s4}
              readOnly={p.locked}
              onChange={(e) => p.onUpdate("s4", e.target.value)}
            />
          </label>
          <label className="q">
            Ma séance 5 : comment j’analyse, quel protocole
            <textarea
              data-pb="s5"
              rows={4}
              style={{ width: "100%", marginTop: 4 }}
              value={p.values.s5}
              readOnly={p.locked}
              onChange={(e) => p.onUpdate("s5", e.target.value)}
            />
          </label>
          <label className="chk">
            <input
              type="checkbox"
              data-pb="na"
              checked={p.values.na}
              disabled={p.locked}
              onChange={(e) => p.onUpdate("na", e.target.checked)}
            />{" "}
            Je ne sais pas encore, ou je n’ai pas d’outil pour cette
            problématique.
          </label>
        </div>
      )}
      <p className="tm-hint" id="pb-st" role="status">
        {p.status}
      </p>
      <div className="actions no-print">
        {p.current && !p.locked && p.canSend && (
          <button
            type="button"
            className="act"
            data-pb-act="send"
            disabled={p.busy}
            onClick={(e) => {
              e.stopPropagation();
              p.onAction("send");
            }}
          >
            Envoyer cette problématique
          </button>
        )}
        {p.current && (
          <button
            type="button"
            className="sec"
            data-pb-act="copy"
            onClick={(e) => {
              e.stopPropagation();
              p.onAction("copy");
            }}
          >
            Copier le texte
          </button>
        )}
      </div>
    </div>
  );
}
interface ToolVariant {
  quand: string;
  etapes: string[];
  phrases: string[];
  eviter: string[];
}
export interface CoachingTool {
  id: string;
  titre: string;
  but: string;
  duree: string;
  niveau: string;
  eq: ToolVariant;
  ind: ToolVariant;
}
export function CoachTools({
  tools,
  id,
  mode,
}: {
  tools: CoachingTool[];
  id: string;
  mode: "eq" | "ind";
}) {
  const f = tools.find((f) => f.id === id);
  if (!f)
    return (
      <div data-react-portal="coach-tools">
        <p>
          <a className="sec" href="#/tests">‹ Mon parcours</a>
        </p>
        <h2>Boîte à outils pour mes athlètes</h2>
        <p className="lead">
          Des fiches courtes à utiliser avec ton équipe ou avec un athlète seul.
          Ce sont des trames de départ : adapte-les à ton sport et à tes
          athlètes.
        </p>
        {tools.map((f) => (
          <div className="card" style={{ marginBottom: 12 }} key={f.id}>
            <div className="tm-ch">
              <h3>{f.titre}</h3>
            </div>
            <p className="lead" style={{ marginBottom: 10 }}>
              {f.but}
            </p>
            <div className="actions">
              <a className="act" href={"#/outils/" + f.id + "/eq"}>
                Version équipe
              </a>
              <a className="sec" href={"#/outils/" + f.id + "/ind"}>
                Version athlète seul
              </a>
            </div>
          </div>
        ))}
      </div>
    );
  const variant = f[mode];
  return (
    <div data-react-portal="coach-tool">
      <p>
        <a className="sec" href="#/outils">‹ Boîte à outils</a>
      </p>
      <h2>{f.titre}</h2>
      <div className="actions" role="group" aria-label="Version">
        <a
          className={mode === "eq" ? "act" : "sec"}
          href={"#/outils/" + id + "/eq"}
        >
          Équipe
        </a>
        <a
          className={mode === "ind" ? "act" : "sec"}
          href={"#/outils/" + id + "/ind"}
        >
          Athlète seul
        </a>
      </div>
      <p className="tm-mut" style={{ marginTop: 8 }}>
        Durée : {f.duree} · niveau « {f.niveau} »
      </p>
      <p className="lead">{f.but}</p>
      <p>
        <b>Quand :</b> {variant.quand}
      </p>
      <h3>Déroulé</h3>
      <ol>
        {variant.etapes.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ol>
      <h3>Phrases utiles</h3>
      <ul>
        {variant.phrases.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
      <h3>À éviter</h3>
      <ul>
        {variant.eviter.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
      <p className="tm-hint">
        Trame de départ à adapter à ton équipe et à ton sport. En cas de douleur
        ou de détresse d’un athlète, oriente vers un professionnel de santé.
      </p>
      <div className="actions no-print">
        <button type="button" className="act" data-outil-pdf={id + "/" + mode}>
          Télécharger (PDF)
        </button>
        <button type="button" className="sec" data-outil-copy={id + "/" + mode}>
          Copier le texte
        </button>
      </div>
    </div>
  );
}
