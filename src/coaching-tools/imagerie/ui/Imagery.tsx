type Metric = [string, number, number, string];
export interface ImgScript {
  id: string;
  kind: "vis" | "img" | "rel";
  theme: string;
  t: string;
  lvl: string;
  intro: string;
  m: string[];
  post: string[];
  count: number;
  minutes: number;
}
export interface ImgCurrent {
  script: ImgScript;
  persp: string;
  pre: Record<string, number>;
  after: Record<string, number>;
  note: string;
  steps: string[];
  completed?: boolean;
  reached?: number;
  duration?: string;
}
export interface ImgRun {
  idx: number;
  total: number;
  text: string;
  secs: number;
  paused: boolean;
  audio: boolean;
  elapsed: string;
  remaining?: string;
  remainingPercent?: number;
}
export interface ImgRec {
  state: "idle" | "rec" | "review";
  secs: string;
  url: string;
}
export interface ImageryState {
  mode: "home" | "list" | "pre" | "run" | "post" | "done" | "rec" | "hist";
  kind: "vis" | "img" | "rel" | null;
  filters: { query: string; theme: string; duration: string };
  kinds: { id: "vis" | "img" | "rel"; t: string; d: string }[];
  themes: Record<string, string>;
  scripts: ImgScript[];
  have: string[];
  metrics: Record<string, Metric>;
  perspectives: [string, string][];
  cur: ImgCurrent | null;
  run: ImgRun | null;
  rec: ImgRec | null;
  speed: number;
  voice: boolean;
  voiceOk: boolean;
  recOk: boolean;
  history: {
    id: string;
    date: string;
    title: string;
    kind: string;
    persp: string;
    pre: Record<string, number>;
    after: Record<string, number>;
    note?: string;
    completed?: boolean;
    reached?: number;
    durationSeconds?: number;
  }[];
  dossier: string;
  safe: string;
  info: string;
  saveStatus: string;
  onChange: (key: string, value: string | number) => void;
}
function Level({ value }: { value: string }) {
  return <span className="im-lvl">{value}</span>;
}
function Sliders({
  s,
  keys,
  values,
  group,
}: {
  s: ImageryState;
  keys: string[];
  values: Record<string, number>;
  group: "pre" | "after";
}) {
  return (
    <>
      {keys.map((k) => {
        const m = s.metrics[k];
        if (!m) return null;
        const chosen = values[k] !== undefined;
        const val = values[k] ?? Math.round((m[1] + m[2]) / 2);
        return (
          <div className="im-row" key={k}>
            <b>
              {m[0]} <span className="im-val">{chosen ? val + " / " + m[2] : "À renseigner"}</span>
            </b>
            <input
              type="range"
              min={m[1]}
              max={m[2]}
              step={1}
              value={val}
              aria-label={m[0]}
              aria-valuetext={chosen ? val + " sur " + m[2] : "À renseigner"}
              onChange={(e) => s.onChange(group + ":" + k, +e.target.value)}
            />
            <div className="im-chips im-measure-choice">
              {!chosen && <button type="button" onClick={() => s.onChange(group + ":" + k, val)}>Choisir {val} / {m[2]}</button>}
              {chosen && <button type="button" onClick={() => s.onChange("clear:" + group + ":" + k, "")}>Non renseigné</button>}
              <span className="im-val">{m[3]}</span>
            </div>
          </div>
        );
      })}
    </>
  );
}
function Home({ s }: { s: ImageryState }) {
  return (
    <>
      <p className="im-note">
        Deux démarches différentes. La visualisation se regarde de l’extérieur
        et sert à préparer un résultat et le chemin pour l’atteindre.
        L’imagerie mentale se revit avec tous les sens et les émotions, de
        l’intérieur, de l’extérieur ou en alternance.
        La relaxation, l’auto-hypnose et la PNL travaillent l’état du corps et
        de l’esprit.
      </p>
      <div className="im-cards">
        {s.kinds.map((k) => (
          <button
            type="button"
            className="im-card"
            data-im-kind={k.id}
            key={k.id}
          >
            <b>{k.t}</b>
            <span>{k.d}</span>
          </button>
        ))}
      </div>
      <div className="im-chips" style={{ marginTop: 12 }}>
        <button type="button" data-im-a="hist">
          Séances enregistrées
        </button>
      </div>
    </>
  );
}
function List({ s }: { s: ImageryState }) {
  const q = s.filters.query.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const scripts = s.scripts.filter(x => (!s.filters.theme || x.theme === s.filters.theme) &&
    (!s.filters.duration || (s.filters.duration === "short" ? x.minutes <= 4 : x.minutes > 4)) &&
    (!q || (x.t + " " + x.intro).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(q)));
  const families = [...new Set(scripts.map(x => x.id.replace(/_long$/, "")))];
  return <>
    <p className="im-note">Trames au niveau « À tester », à relire et adapter. Choisis une technique et sa durée. Le texte défile à ton rythme ; ta voix enregistrée peut prendre le relais.</p>
    <div className="im-filters">
      <label>Rechercher un protocole<input type="search" value={s.filters.query} placeholder="Nom, objectif ou mot-clé" onChange={e => s.onChange("filter:query", e.target.value)} /></label>
      <label>Famille<select aria-label="Famille" value={s.filters.theme} onChange={e => s.onChange("filter:theme", e.target.value)}><option value="">Toutes les familles</option>{Object.entries(s.themes).map(([id,t]) => <option key={id} value={id}>{t}</option>)}</select></label>
      <label>Durée<select aria-label="Durée" value={s.filters.duration} onChange={e => s.onChange("filter:duration", e.target.value)}><option value="">Toutes les durées</option><option value="short">Jusqu’à 4 min</option><option value="long">Plus de 4 min</option></select></label>
    </div>
    <p className="im-note" role="status">{scripts.length} protocole{scripts.length > 1 ? "s" : ""} disponible{scripts.length > 1 ? "s" : ""}</p>
    {(q || s.filters.theme || s.filters.duration) && <button type="button" data-im-a="filters-clear">Effacer les filtres</button>}
    {!scripts.length && <p>Aucun protocole ne correspond à ces filtres.</p>}
    {families.map(family => {
      const variants = scripts.filter(x => x.id.replace(/_long$/, "") === family);
      const first = s.scripts.find(x => x.id === family) || variants[0]!;
      return <section className="im-family" key={family}>
        <p className="im-val">{s.themes[first.theme]}</p><h3>{first.t}</h3>
        <div className="im-variants">{variants.map(x => <div className="im-script" key={x.id}>
          <button type="button" className="im-ex" data-im-sc={x.id} aria-label={x.t + " · environ " + x.minutes + " min"}>
            <b>{variants.length > 1 ? x.id.endsWith("_long") ? "Version longue" : "Version courte" : "Préparer cet exercice"}</b><span>{x.minutes} min · {x.count} étapes</span>
          </button>
          <details><summary>Détails et voix{ s.have.includes(x.id) ? " · voix enregistrée" : ""}</summary><p className="im-note">{x.intro}</p><Level value={x.lvl} />
            {s.recOk && <button type="button" data-im-rec={x.id}>{s.have.includes(x.id) ? "Réenregistrer ma voix" : "Enregistrer ma voix"}</button>}
          </details>
        </div>)}</div>
      </section>;
    })}
  </>;
}
function Pre({ s }: { s: ImageryState }) {
  const c = s.cur;
  if (!c) return null;
  const rec = s.have.includes(c.script.id);
  return (
    <>
      <h3>{c.script.t}</h3>
      <p className="im-note">{c.script.intro}</p>
      {c.script.kind === "img" && (
        <div className="im-row">
          <b>Perspective</b>
          <div className="im-chips">
            {s.perspectives.map(([id, label]) => (
              <button
                type="button"
                key={id}
                data-im-persp={id}
                className={c.persp === id ? "on" : ""}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
      {(c.script.kind === "vis" || c.script.kind === "img") && (
        <details className="im-row">
          <summary>
            <b style={{ display: "inline" }}>Avant : aligner l’image avec la réalité (PETTLEP)</b>
          </summary>
          <p className="im-note">
            Plus l’image ressemble à la situation réelle, plus elle sert.
            Prends un instant pour caler : la posture et la tenue (Physical),
            le lieu (Environment), la tâche précise (Task), le rythme réel
            (Timing), ton niveau du moment (Learning), l’émotion vécue
            (Emotion) et la perspective (Perspective).
          </p>
        </details>
      )}
      <h3>Avant</h3>
      <Sliders s={s} keys={c.script.m} values={c.pre} group="pre" />
      <div className="im-row">
        <b>Lecture</b>
        <div className="im-chips">
          {rec ? (
            <span className="im-lvl">Ta voix enregistrée sera lue</span>
          ) : (
            <>
              <button
                type="button"
                data-im-a="voice"
                className={s.voice ? "on" : ""}
                disabled={!s.voiceOk}
              >
                {s.voiceOk
                  ? s.voice
                    ? "Voix de synthèse : oui"
                    : "Voix de synthèse : non"
                  : "Voix de synthèse indisponible"}
              </button>
              {[0.75, 1, 1.25].map((v) => (
                <button
                  type="button"
                  key={v}
                  data-im-speed={v}
                  className={s.speed === v ? "on" : ""}
                >
                  {v === 1 ? "Rythme normal" : v < 1 ? "Plus lent" : "Plus vite"}
                </button>
              ))}
            </>
          )}
        </div>
      </div>
      <p className="im-note">{s.safe}</p>
      <div className="im-chips" style={{ marginTop: 10 }}>
        <button type="button" className="go" data-im-a="start">
          Commencer
        </button>
        <button type="button" data-im-a="back">
          Retour
        </button>
      </div>
    </>
  );
}
function Run({ s }: { s: ImageryState }) {
  const r = s.run;
  if (!r) return null;
  return (
    <div className="im-run" aria-label="Séance guidée">
      <h2 className="im-run-title">{s.cur?.script.t}</h2>
      <p className="im-run-state"><span role="status">{r.paused ? "En pause" : "Lecture en cours"}</span>{r.remaining ? " · Reste environ " + r.remaining : ""}</p>
      <div className="im-count">
        {r.audio
          ? "Lecture de ta voix · " + r.elapsed
          : "Étape " + (r.idx + 1) + " sur " + r.total}
      </div>
      {r.audio ? (
        <div className="im-text">{s.cur?.script.t}</div>
      ) : (
        <div className="im-text" aria-live="polite">
          {r.text}
        </div>
      )}
      {!r.audio && (
        <div className="im-bar" aria-hidden="true">
          <i style={{ width: (r.remainingPercent ?? 100) + "%", animation: "none" }} />
        </div>
      )}
      <div className="im-chips" style={{ justifyContent: "center" }}>
        {!r.audio && (
          <button type="button" data-im-a="prev">
            Précédent
          </button>
        )}
        <button type="button" className="go" data-im-a="pause">
          {r.paused ? "Reprendre" : "Pause"}
        </button>
        {!r.audio && (
          <button type="button" data-im-a="next">
            Suivant
          </button>
        )}
        <button type="button" data-im-a="stop">
          Arrêter l’exercice
        </button>
      </div>
    </div>
  );
}
function Post({ s }: { s: ImageryState }) {
  const c = s.cur;
  if (!c) return null;
  const keys = c.script.m.concat(c.script.post);
  return (
    <>
      <h3>Après l’exercice</h3>
      <p className="im-note">{c.completed ? "Exercice terminé" : "Exercice interrompu"} · étape {c.reached} sur {c.steps.length} · durée active {c.duration}</p>
      <p className="im-note">Choisis tes mesures après l’exercice. Tu peux aussi les laisser non renseignées.</p>
      <Sliders s={s} keys={keys} values={c.after} group="after" />
      <div className="im-row">
        <b>Note libre</b>
        <textarea
          value={c.note}
          aria-label="Note libre"
          placeholder={
            c.script.kind === "vis"
              ? "Action choisie, obstacle repéré, étape clé…"
              : c.script.kind === "rel"
                ? "Ce qui a changé, geste ou mot choisi, à refaire…"
                : "Scène choisie, sens les plus présents, émotion, mot d’ancrage…"
          }
          onChange={(e) => s.onChange("note", e.target.value)}
        />
      </div>
      <div className="im-chips" style={{ marginTop: 10 }}>
        <button type="button" className="go" data-im-a="finish">
          Voir le bilan
        </button>
      </div>
    </>
  );
}
function Done({ s }: { s: ImageryState }) {
  const c = s.cur;
  if (!c) return null;
  const keys = c.script.m.concat(c.script.post);
  return (
    <>
      <h3>Résumé · {c.script.t}</h3>
      <p className="im-note">{c.completed ? "Exercice terminé" : "Exercice interrompu"} · étape {c.reached} sur {c.steps.length} · durée active {c.duration}</p>
      <table>
        <thead>
          <tr>
            <th>Mesure</th>
            <th>Avant</th>
            <th>Après</th>
          </tr>
        </thead>
        <tbody>
          {keys.map((k) => (
            <tr key={k}>
              <td>{s.metrics[k]?.[0]}</td>
              <td>{c.pre[k] !== undefined ? c.pre[k] : "Non renseigné"}</td>
              <td>{c.after[k] !== undefined ? c.after[k] : "Non renseigné"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {c.note && <p className="im-note">{c.note}</p>}
      <div className="im-chips" style={{ marginTop: 10 }}>
        <button type="button" data-im-a="copy">
          Copier le résumé
        </button>
        <button type="button" className="go" data-im-a="save">
          Enregistrer dans le dossier{s.dossier ? " de " + s.dossier : ""}
        </button>
        <button type="button" data-im-a="home">
          Autre séance
        </button>
      </div>
      {s.saveStatus && <p className="im-note">{s.saveStatus}</p>}
    </>
  );
}
function Rec({ s }: { s: ImageryState }) {
  const r = s.rec,
    script = s.scripts.find((x) => x.id === s.cur?.script.id);
  if (!r || !s.cur || !script) return null;
  return (
    <>
      <h3>Enregistrer ma voix : {script.t}</h3>
      <p className="im-note">
        Lis le texte ci-dessous à voix posée, avec des pauses. Tu peux
        recommencer autant de fois que tu veux. L’enregistrement reste sur cet
        appareil.
      </p>
      <ol className="im-steps">
        {s.cur.steps.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ol>
      <div className="im-chips" style={{ marginTop: 10 }}>
        {r.state === "idle" && (
          <button type="button" className="go" data-im-a="rec-start">
            Démarrer l’enregistrement
          </button>
        )}
        {r.state === "rec" && (
          <>
            <span className="im-lvl">Enregistrement {r.secs}</span>
            <button type="button" className="go" data-im-a="rec-stop">
              Arrêter
            </button>
          </>
        )}
        {r.state === "review" && (
          <>
            <audio controls src={r.url} />
            <button type="button" className="go" data-im-a="rec-save">
              Garder cet enregistrement
            </button>
            <button type="button" data-im-a="rec-start">
              Recommencer
            </button>
          </>
        )}
        {s.have.includes(script.id) && r.state === "idle" && (
          <button type="button" data-im-a="rec-del">
            Supprimer l’enregistrement actuel
          </button>
        )}
        <button type="button" data-im-a="back">
          Retour
        </button>
      </div>
    </>
  );
}
function Hist({ s }: { s: ImageryState }) {
  return (
    <>
      <h3>Séances enregistrées{s.dossier ? " : " + s.dossier : ""}</h3>
      {!s.history.length && (
        <p className="im-note">
          Aucune séance enregistrée dans ce dossier.
        </p>
      )}
      {s.history.map((h) => (
        <div className="im-ex" key={h.id} style={{ cursor: "default" }}>
          <b>{h.title}</b> <span className="im-val">{h.date}</span>
          {h.completed !== undefined && <p className="im-note">{h.completed ? "Exercice terminé" : "Exercice interrompu"}{h.reached !== undefined ? " · étape " + h.reached : ""}</p>}
          <br />
          <span className="im-val">
            {Array.from(new Set([...Object.keys(h.pre), ...Object.keys(h.after)]))
              .map(
                (k) =>
                  (s.metrics[k]?.[0] || k) +
                  " " +
                  (h.pre[k] !== undefined ? h.pre[k] : "Non renseigné") +
                  " → " +
                  (h.after[k] !== undefined ? h.after[k] : "–"),
              )
              .join(" · ")}
          </span>
          {h.note && <p className="im-note">{h.note}</p>}
          <button type="button" data-im-del={h.id}>
            Supprimer
          </button>
        </div>
      ))}
      <div className="im-chips" style={{ marginTop: 10 }}>
        <button type="button" data-im-a="home">
          Retour
        </button>
      </div>
    </>
  );
}
export function ImageryPanel({ state: s }: { state: ImageryState }) {
  if (s.mode === "run") return <Run s={s} />;
  const title =
    s.kind === "vis"
      ? "Visualisation"
      : s.kind === "img"
        ? "Imagerie mentale"
        : s.kind === "rel"
          ? "Relaxation et états"
          : "Imagerie et visualisation";
  return (
    <div className="im-panel">
      <div className="im-top">
        <h2>{title}</h2>
        <div className="im-chips">
          {s.mode !== "home" && s.mode !== "done" && (
            <button type="button" data-im-a="home">
              Accueil de l’outil
            </button>
          )}
          <button type="button" id="im-quit">
            Quitter
          </button>
        </div>
      </div>
      {s.info && <p className="im-note">{s.info}</p>}
      {s.mode === "home" && <Home s={s} />}
      {s.mode === "list" && <List s={s} />}
      {s.mode === "pre" && <Pre s={s} />}
      {s.mode === "post" && <Post s={s} />}
      {s.mode === "done" && <Done s={s} />}
      {s.mode === "rec" && <Rec s={s} />}
      {s.mode === "hist" && <Hist s={s} />}
    </div>
  );
}
