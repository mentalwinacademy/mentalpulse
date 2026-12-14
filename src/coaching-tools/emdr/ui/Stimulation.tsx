type Metric = [string, number, number, string];
interface Exercise {
  id: string;
  cat: string;
  t: string;
  lvl: string;
  intro: string;
  steps: string[];
  m: string[];
  post?: string[];
  noStim?: boolean;
}
interface SetRecord {
  vals: Record<string, number>;
  note?: string;
}
interface Current {
  ex: Exercise;
  pre: Record<string, number>;
  after: Record<string, number> | null;
  note: string;
  sets: SetRecord[];
}
interface Settings {
  pat: string;
  cyc: number;
  amp: number;
  size: number;
  vol: number;
  dur: number;
  snd: string;
  lin: boolean;
  slow: boolean;
  col: string;
  bg: string;
  vis: boolean;
  aud: boolean;
  vib: boolean;
  fx: number;
  fy: number;
}
export interface StimulationState {
  mode: string;
  settings: Settings;
  exercises: Exercise[];
  categories: Record<string, string>;
  patterns: string[][];
  colors: string[];
  backgrounds: string[][];
  metrics: Record<string, Metric>;
  current: Current | null;
  history: {
    id: string;
    date: string;
    title: string;
    pre: Record<string, number>;
    sets: SetRecord[];
    note?: string;
  }[];
  dossier: string;
  safe: string;
  rules?: string[];
  paused: boolean;
  elapsed: string;
  resume: boolean;
  info: string;
  saveStatus: string;
  vibration: boolean;
  onChange: (key: string, value: string | number, group?: string) => void;
}
export function StimulationStage() {
  return (
    <div
      className="em-stage"
      id="em-stage"
      role="application"
      aria-label="Zone de stimulation"
    >
      <div className="em-dot" id="em-dot" />
      <div className="em-dot" id="em-dot2" style={{ display: "none" }} />
      <div className="em-cue" id="em-cue" />
      <div className="em-hint" id="em-hint">
        Touche l’écran pour mettre en pause
      </div>
    </div>
  );
}
function Level({ value }: { value: string }) {
  return <span className="em-lvl">{value}</span>;
}
function Options({ s }: { s: StimulationState }) {
  const v = s.settings,
    pc = v.pat === "pacer";
  const slider = (
    id: "cyc" | "amp" | "size" | "vol",
    label: string,
    min: number,
    max: number,
    step: number,
    text: string,
  ) => (
    <div className="em-row">
      <b>
        {label}{" "}
        <span className="em-val" id={"em-" + id + "v"}>
          {text}
        </span>
      </b>
      <input
        type="range"
        id={"em-" + id}
        min={min}
        max={max}
        step={step}
        value={id === "cyc" ? Math.round(v.cyc * 10) : v[id]}
        aria-label={label}
        onChange={(e) => s.onChange(id, +e.target.value)}
      />
    </div>
  );
  return (
    <>
      <div className="em-row">
        <b>Mouvement</b>
        <div className="em-chips">
          {s.patterns.map(([id, label]) => (
            <button
              type="button"
              data-pat={id}
              key={id}
              className={v.pat === id ? "on" : ""}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {v.pat === "fix" && (
        <div className="em-row">
          <b>Position du point</b>
          <div className="em-chips">
            {[-1, 0, 1].flatMap((y) =>
              [-1, 0, 1].map((x) => (
                <button
                  type="button"
                  key={x + "," + y}
                  data-fp={x + "," + y}
                  aria-label={"Position " + x + ", " + y}
                  className={v.fx === x && v.fy === y ? "on" : ""}
                  style={{ width: 44, padding: 0 }}
                >
                  •
                </button>
              )),
            )}
          </div>
        </div>
      )}
      <div className="em-cols">
        {slider(
          "cyc",
          pc ? "Durée d’un cycle de respiration" : "Vitesse",
          pc ? 40 : 5,
          pc ? 120 : 45,
          1,
          String(v.cyc).replace(".", ",") +
            " s " +
            (pc ? "par cycle" : "par aller-retour"),
        )}
        {slider("amp", "Amplitude", 30, 100, 5, v.amp + " %")}
        {slider("size", "Taille de la cible", 24, 120, 4, v.size + " px")}
        <div className="em-row">
          <b>Durée d’une série</b>
          <select
            id="em-dur"
            aria-label="Durée d’une série"
            value={v.dur}
            onChange={(e) => s.onChange("dur", +e.target.value)}
          >
            {[
              [0, "Manuelle"],
              [8, "8 s"],
              [15, "15 s"],
              [20, "20 s"],
              [25, "25 s"],
              [30, "30 s"],
              [45, "45 s"],
              [60, "60 s"],
              [90, "90 s"],
              [120, "2 min"],
              [180, "3 min"],
              [300, "5 min"],
            ].map(([id, label]) => (
              <option value={id} key={id}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="em-row">
        <b>Trajet de la cible</b>
        <div className="em-chips">
          <button type="button" data-lin="0" className={!v.lin ? "on" : ""}>
            Fluide
          </button>
          <button type="button" data-lin="1" className={v.lin ? "on" : ""}>
            Vitesse constante
          </button>
          <button type="button" data-st="slow" className={v.slow ? "on" : ""}>
            Ralentir en fin de série
          </button>
        </div>
      </div>
      <div className="em-row">
        <b>Couleur de la cible</b>
        <div className="em-chips">
          {s.colors.map((c) => (
            <button
              type="button"
              key={c}
              className={"sw" + (v.col === c ? " on" : "")}
              data-col={c}
              style={{ background: c }}
              aria-label={"Couleur " + c}
            />
          ))}
        </div>
      </div>
      <div className="em-row">
        <b>Fond</b>
        <div className="em-chips">
          {s.backgrounds.map(([id, label]) => (
            <button
              type="button"
              key={id}
              data-bg={id}
              className={v.bg === id ? "on" : ""}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="em-row">
        <b>Stimulations</b>
        <div className="em-chips">
          {(["vis", "aud", "vib"] as const).map((id, i) => (
            <button
              type="button"
              key={id}
              data-st={id}
              aria-pressed={v[id]}
              className={v[id] ? "on" : ""}
            >
              {["Visuelle", "Son au casque", "Vibration"][i]}
            </button>
          ))}
        </div>
        <p className="em-note">
          {s.vibration
            ? "La vibration fait vibrer toute la tablette (pas un côté puis l’autre)."
            : "La vibration n’est pas disponible sur cet appareil (iPhone et iPad ne la permettent pas depuis le navigateur ; elle fonctionne sur Android)."}{" "}
          Le son alterné gauche / droite demande un casque ou des écouteurs.
        </p>
      </div>
      <div className="em-cols">
        {slider("vol", "Volume du son", 5, 100, 5, v.vol + " %")}
        <div className="em-row">
          <b>Type de son</b>
          <div className="em-chips">
            <select
              id="em-snd"
              aria-label="Type de son"
              value={v.snd}
              onChange={(e) => s.onChange("snd", e.target.value)}
            >
              {[
                ["doux", "Tonalité douce"],
                ["grave", "Tonalité grave"],
                ["clic", "Clic léger"],
              ].map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>{" "}
            <button type="button" id="em-test">
              Tester gauche puis droite
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
function Measures({
  s,
  group,
}: {
  s: StimulationState;
  group: "pre" | "post";
}) {
  const c = s.current;
  if (!c) return null;
  const previous = c.sets[c.sets.length - 1]?.vals || c.pre;
  return (
    <>
      {(group === "pre" ? c.ex.m : c.ex.post || c.ex.m).map((k) => {
        const m = s.metrics[k];
        if (!m) return null;
        const value =
          (group === "pre" ? c.pre[k] : (c.after?.[k] ?? previous[k])) ?? m[1];
        return (
          <div className="em-row" key={k}>
            <b>
              {m[0]} :{" "}
              <span className="em-val" id={"em-mv-" + group + k}>
                {value}
              </span>{" "}
              <span className="em-val">({m[3]})</span>
            </b>
            <input
              type="range"
              data-m={group + ":" + k}
              min={m[1]}
              max={m[2]}
              step={1}
              value={value}
              aria-label={m[0]}
              onChange={(e) => s.onChange(k, +e.target.value, group)}
            />
          </div>
        );
      })}
    </>
  );
}
function Recap({ s }: { s: StimulationState }) {
  const c = s.current;
  if (!c) return null;
  const keys = [
      ...c.ex.m,
      ...(c.ex.post || []).filter((k) => !c.ex.m.includes(k)),
    ],
    first = keys[0],
    m = first ? s.metrics[first] : undefined,
    points = first
      ? [c.pre[first], ...c.sets.map((v) => v.vals[first])].filter(
          (x): x is number => x !== undefined,
        )
      : [];
  return (
    <>
      <table>
        <thead>
          <tr>
            <th />
            <th>Avant</th>
            {c.sets.map((_, i) => (
              <th key={i}>S{i + 1}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {keys.map((k) => (
            <tr key={k}>
              <td>{s.metrics[k]?.[0]}</td>
              <td>{c.pre[k] ?? "–"}</td>
              {c.sets.map((v, i) => (
                <td key={i}>{v.vals[k] ?? "–"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {points.length > 1 && m && (
        <>
          <svg
            viewBox="0 0 300 70"
            width="100%"
            height="80"
            role="img"
            aria-label={"Courbe " + m[0]}
          >
            <polyline
              points={points
                .map(
                  (y, i) =>
                    ((i * 300) / (points.length - 1)).toFixed(1) +
                    "," +
                    (64 - ((y - m[1]) / (m[2] - m[1])) * 58).toFixed(1),
                )
                .join(" ")}
              fill="none"
              stroke="#4cc9f0"
              strokeWidth={3}
            />
          </svg>
          <div className="em-val">{m[0]}, de l’avant à la dernière série.</div>
        </>
      )}
    </>
  );
}
export function StimulationPanel({ state: s }: { state: StimulationState }) {
  const c = s.current,
    goVisible = s.mode === "free" || (s.mode === "ex" && !c?.ex.noStim);
  return (
    <>
      <div className="em-top">
        <h2>Stimulation et exercices</h2>
        <div>
          <button className="go" id="em-gt" type="button" hidden={!goVisible}>
            {s.resume
              ? "Reprendre"
              : s.mode === "ex"
                ? "Lancer la série " + ((c?.sets.length || 0) + 1)
                : "Démarrer"}
          </button>{" "}
          <button id="em-quit" type="button">
            Quitter
          </button>
        </div>
      </div>
      <div id="em-body">
        {["home", "free", "hist"].includes(s.mode) && (
          <div className="em-chips" style={{ margin: "6px 0 10px" }}>
            {[
              ["home", "Exercices guidés"],
              ["free", "Réglages libres"],
              ["hist", "Séances enregistrées"],
            ].map(([id, label]) => (
              <button
                type="button"
                key={id}
                data-mode={id}
                className={s.mode === id ? "on" : ""}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        {s.mode === "home" && (
          <>
            <p className="em-note">
              Trames de départ à adapter à ta formation. Niveau « Plausible » :
              pratique courante, preuves partielles ; « À tester » : piste à
              explorer avec prudence. Rien n’est promis sur l’effet des
              mouvements des yeux.
            </p>
            <div className="em-ex-tools">
              <input
                type="search"
                aria-label="Chercher un exercice"
                placeholder="Chercher un exercice (calme, tabac, deuil…)"
                autoComplete="off"
                style={{ width: "100%", minHeight: 44, padding: "0 10px" }}
                onInput={(e) => {
                  const q = e.currentTarget.value.toLowerCase().trim();
                  const root = e.currentTarget.closest(".em-ex-tools")
                    ?.parentElement as HTMLElement;
                  root.querySelectorAll<HTMLElement>(".em-ex").forEach((b) => {
                    b.style.display =
                      !q || (b.textContent || "").toLowerCase().includes(q)
                        ? ""
                        : "none";
                  });
                  root
                    .querySelectorAll<HTMLDetailsElement>("details.em-cat")
                    .forEach((d) => {
                      const vis = [
                        ...d.querySelectorAll<HTMLElement>(".em-ex"),
                      ].some((b) => b.style.display !== "none");
                      d.style.display = vis ? "" : "none";
                      if (q && vis) d.open = true;
                    });
                }}
              />
              <p>
                <button
                  type="button"
                  onClick={(e) =>
                    e.currentTarget
                      .closest(".em-ex-tools")
                      ?.parentElement?.querySelectorAll<HTMLDetailsElement>(
                        "details.em-cat",
                      )
                      .forEach((d) => {
                        d.open = true;
                      })
                  }
                >
                  Tout déplier
                </button>{" "}
                <button
                  type="button"
                  onClick={(e) =>
                    e.currentTarget
                      .closest(".em-ex-tools")
                      ?.parentElement?.querySelectorAll<HTMLDetailsElement>(
                        "details.em-cat",
                      )
                      .forEach((d) => {
                        d.open = false;
                      })
                  }
                >
                  Tout replier
                </button>
              </p>
            </div>
            {Object.entries(s.categories).map(([id, label]) => (
              <details className="em-cat" key={id} open>
                <summary>
                  <b>{label}</b>
                </summary>
                {s.exercises
                  .filter((e) => e.cat === id)
                  .map((e) => (
                    <button
                      type="button"
                      className="em-ex"
                      data-emx={e.id}
                      key={e.id}
                    >
                      <b>{e.t}</b>
                      <Level value={e.lvl} />
                      <br />
                      <span className="em-val">{e.intro}</span>
                    </button>
                  ))}
              </details>
            ))}
          </>
        )}
        {s.mode === "free" && <Options s={s} />}{" "}
        {s.mode === "hist" && (
          <>
            <p className="em-note">
              Dossier : {s.dossier || "aucun client ouvert"}
            </p>
            {s.history.length ? (
              s.history.map((x) => {
                const last = x.sets?.[x.sets.length - 1]?.vals || {};
                return (
                  <div className="em-row" key={x.id}>
                    <b>
                      {x.date} · {x.title}
                    </b>
                    {Object.keys(x.pre || {})
                      .map(
                        (k) =>
                          (s.metrics[k]?.[0] || k) +
                          " : " +
                          x.pre[k] +
                          " → " +
                          (last[k] ?? "–"),
                      )
                      .join(" ; ")}
                    {x.note && (
                      <>
                        <br />
                        <span className="em-val">{x.note}</span>
                      </>
                    )}
                    <br />
                    <button type="button" data-hdel={x.id}>
                      Supprimer
                    </button>
                  </div>
                );
              })
            ) : (
              <p>Aucune séance enregistrée pour ce client.</p>
            )}
          </>
        )}
        {s.mode === "ex" && c && (
          <>
            <div className="em-top">
              <h2>
                {c.ex.t}
                <Level value={c.ex.lvl} />
              </h2>
              <button type="button" data-mode="home">
                ‹ Exercices
              </button>
            </div>
            <p className="em-val">{c.ex.intro}</p>
            <ol>
              {c.ex.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
            <p className="em-note">{s.safe}</p>
            {!!s.rules?.length && (
              <details className="em-note">
                <summary>Rappels de sécurité</summary>
                <ul>
                  {s.rules.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </details>
            )}
            <h3>Avant la série</h3>
            <Measures s={s} group="pre" />
            {c.ex.noStim ? (
              <p className="em-note">
                Cet exercice n’utilise pas de stimulation : utilise les mesures
                avant et après.
              </p>
            ) : (
              <details style={{ marginTop: 8 }}>
                <summary>Régler la stimulation</summary>
                <Options s={s} />
              </details>
            )}
            <p className="em-val" id="em-info" style={{ marginTop: 8 }}>
              {s.paused
                ? "En pause à " + s.elapsed + "."
                : s.info ||
                  "Série " +
                    (c.sets.length + 1) +
                    (c.sets.length
                      ? " · " + c.sets.length + " enregistrée(s)"
                      : "")}
            </p>
            <div className="em-chips" style={{ marginTop: 6 }}>
              {(s.paused || c.ex.noStim) && (
                <button type="button" data-act="endpause">
                  {c.ex.noStim
                    ? "Passer aux mesures après"
                    : "Terminer la série et noter"}
                </button>
              )}
              {!!c.sets.length && (
                <button type="button" data-act="recap">
                  Terminer l’exercice
                </button>
              )}
            </div>
          </>
        )}
        {s.mode === "after" && c && (
          <>
            <h2>Après la série {c.sets.length + 1}</h2>
            <p className="em-val">Demande ce qui est venu, puis note.</p>
            <Measures s={s} group="post" />
            <div className="em-row">
              <b>Note facultative (ce qui est venu)</b>
              <textarea
                data-note="1"
                aria-label="Note"
                value={c.note || ""}
                onChange={(e) => s.onChange("note", e.target.value)}
              />
              <p className="em-note">
                Enregistrée seulement si tu l’enregistres dans le dossier ;
                jamais envoyée à l’IA.
              </p>
            </div>
            <div className="em-chips">
              <button type="button" className="go" data-act="saveset">
                Enregistrer la série et continuer
              </button>
              <button type="button" data-act="savefin">
                Enregistrer et terminer
              </button>
            </div>
          </>
        )}
        {s.mode === "recap" && c && (
          <>
            <h2>Résumé : {c.ex.t}</h2>
            <Recap s={s} />
            <div className="em-chips" style={{ marginTop: 10 }}>
              <button type="button" className="go" data-act="saveD">
                Enregistrer dans le dossier
              </button>
              <button type="button" data-act="copy">
                Copier le résumé
              </button>
              <button type="button" data-mode="home">
                Nouvel exercice
              </button>
            </div>
            <p className="em-note" id="em-sv" role="status">
              {s.saveStatus ||
                "Dossier : " +
                  (s.dossier ||
                    "aucun client ouvert (ouvre un client pour enregistrer)")}
            </p>
          </>
        )}
      </div>
    </>
  );
}
