import { useLayoutEffect, useRef, useState } from "react";
export interface Rhythm {
  k: string;
  t: string;
  d: string;
  th: string;
  ev: string;
  ret?: boolean;
  caut?: boolean;
  free?: boolean;
  dbl?: boolean;
  n: string;
}
interface Settings {
  k: string;
  min: number;
  snd: boolean;
  vib: boolean;
  epu?: boolean;
  mus?: boolean;
  trk?: string;
  free: number[];
  kw?: string;
}
export interface BreathingState {
  mode: string;
  solo: boolean;
  rhythms: Rhythm[];
  themes: string[][];
  rhythm: Rhythm;
  settings: Settings;
  pattern: string;
  retention: boolean;
  phases?: number;
  tracks?: string[][];
  max: number;
  vibration: boolean;
  home?: { hint: string } | null;
  pick?: boolean;
  linkSel?: (keys: string[]) => string;
  onCopySel?: (keys: string[]) => Promise<string>;
  onAction: (action: string, key?: string) => void;
  onChange: (key: string, value: number | boolean | string, index?: number) => void;
  onCopy: () => Promise<string>;
  link?: () => string;
  connect: (paint: Paint | null) => void;
}
export type Paint = (
  scale: number,
  phase: string,
  seconds: string,
  info: string,
  button: string,
  kind?: string,
  frac?: number,
  cyc?: number,
) => void;
function Badges({ r }: { r: Rhythm }) {
  return (
    <>
      <i className={"rs-bd " + (r.ev === "Plausible" ? "pl" : "at")}>{r.ev}</i>
      {r.ret ? (
        <i className="rs-bd tg">rétention</i>
      ) : r.caut ? (
        <i className="rs-bd tg">précaution</i>
      ) : null}
    </>
  );
}
function Run({ s }: { s: BreathingState }) {
  const poly = s.phases === 3 || s.phases === 4 ? s.phases : 0,
    shape =
      poly === 4
        ? "M4 96 L4 4 L96 4 L96 96 Z"
        : "M9.3 73.5 L50 3 L90.7 73.5 Z",
    circle = useRef<HTMLDivElement>(null),
    halo = useRef<HTMLDivElement>(null),
    stage = useRef<HTMLDivElement>(null),
    amb = useRef<HTMLDivElement>(null),
    belly = useRef<HTMLDivElement>(null),
    ring = useRef<SVGGeometryElement>(null),
    track = useRef<SVGGeometryElement>(null),
    dot = useRef<SVGCircleElement>(null),
    [frame, setFrame] = useState({
      phase: "",
      seconds: "",
      info: "",
      button: "Pause",
    });
  useLayoutEffect(() => {
    s.connect((scale0, phase, seconds, info, button, kind, frac, cyc) => {
      /* Forme : 3 temps = triangle (cercle intérieur réduit pour rester dans la forme), 4 temps = carré. */
      const scale = scale0 * (poly === 3 ? 0.55 : 1);
      if (circle.current) circle.current.style.transform = `scale(${scale})`;
      if (halo.current) halo.current.style.transform = `scale(${scale})`;
      if (belly.current) {
        /* Le ventre s'éclaire avec le cercle : de pâle (poumons vides) à lumineux (poumons pleins). */
        const k = Math.min(1, Math.max(0, (scale - 0.4) / 0.6));
        belly.current.style.opacity = String(0.25 + 0.75 * k);
        belly.current.style.transform = `scale(${0.7 + 0.6 * k})`;
      }
      if (amb.current)
        amb.current.style.transform = `scale(${0.8 + 0.6 * scale})`;
      if (stage.current && stage.current.dataset.k !== (kind || "end"))
        stage.current.dataset.k = kind || "end";
      /* Anneau : la part écoulée de la phase en cours (circonférence de r = 48, soit 301,6). */
      if (poly) {
        /* Triangle ou carré : un côté par temps, le point fait le tour du cycle. */
        const c = Math.min(1, Math.max(0, cyc || 0));
        if (ring.current) ring.current.style.strokeDashoffset = String(100 * (1 - c));
        if (track.current && dot.current) {
          const L = track.current.getTotalLength(),
            pt = track.current.getPointAtLength(L * c);
          dot.current.setAttribute("cx", String(pt.x));
          dot.current.setAttribute("cy", String(pt.y));
        }
      } else {
        /* Cercle : un cycle complet (inspiration + expiration) = un tour. */
        const c = Math.min(1, Math.max(0, cyc || 0));
        if (ring.current) ring.current.style.strokeDashoffset = String(301.6 * (1 - c));
        if (dot.current) {
          dot.current.setAttribute("cx", String(50 + 48 * Math.cos(2 * Math.PI * c)));
          dot.current.setAttribute("cy", String(50 + 48 * Math.sin(2 * Math.PI * c)));
        }
      }
      setFrame((old) =>
        old.phase === phase &&
        old.seconds === seconds &&
        old.info === info &&
        old.button === button
          ? old
          : { phase, seconds, info, button },
      );
    });
    return () => s.connect(null);
  }, [s.connect]);
  return (
    <>
      <div className="rs-top">
        <h2>{s.rhythm.t}</h2>
        <button
          type="button"
          id="rs-x"
          aria-label="Arrêter et fermer"
          onClick={() => s.onAction("stop")}
        >
          Arrêter
        </button>
      </div>
      <div className="rs-run" ref={stage} data-k="end">
        <div className="rs-amb" ref={amb} aria-hidden="true" />
        <img
          className="rs-sil"
          src={
            ((window as unknown as { RESP_STANDALONE?: number }).RESP_STANDALONE
              ? "/"
              : "") + "silhouettes.webp"
          }
          width="1600"
          height="334"
          alt=""
          aria-hidden="true"
        />
        <div className="rs-fig" aria-hidden="true">
          <img
            src={
              ((window as unknown as { RESP_STANDALONE?: number })
                .RESP_STANDALONE
                ? "/"
                : "") + "assise.webp"
            }
            width="720"
            height="662"
            alt=""
          />
          <div className="gl" ref={belly} />
        </div>
        <div className="rs-stage">
          {poly ? (
            <svg className="rs-ring poly" viewBox="0 0 100 100" aria-hidden="true">
              <path className="tr" d={shape} ref={track} />
              <path
                className="pg"
                d={shape}
                ref={ring}
                pathLength={100}
                strokeDasharray="100"
                strokeDashoffset="100"
              />
              <circle className="dot" r="2.6" cx="50" cy="50" ref={dot} />
            </svg>
          ) : (
            <svg className="rs-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle className="tr" cx="50" cy="50" r="48" />
              <circle
                className="pg"
                cx="50"
                cy="50"
                r="48"
                ref={ring as unknown as React.RefObject<SVGCircleElement>}
                strokeDasharray="301.6"
                strokeDashoffset="301.6"
              />
              <circle className="dot" r="2.6" cx="98" cy="50" ref={dot} />
            </svg>
          )}
          <div className="rs-wv" aria-hidden="true" />
          <div className="rs-wv" aria-hidden="true" />
          <div className="rs-halo" ref={halo} aria-hidden="true" />
          <div className="rs-c" id="rs-c" ref={circle} />
          <div className="rs-ph" id="rs-ph" aria-live="off">
            {frame.phase}
            <small>{frame.seconds || " "}</small>
          </div>
        </div>
        <div className="rs-info" id="rs-info">
          {frame.info}
        </div>
        <div className="rs-bt">
          <button type="button" id="rs-pa" onClick={() => s.onAction("pause")}>
            {frame.button}
          </button>
        </div>
      </div>
    </>
  );
}
function Setup({ s }: { s: BreathingState }) {
  const r = s.rhythm,
    [ok, setOk] = useState(false),
    [message, setMessage] = useState("");
  const sound = (
    <>
      {r.k === "ancre" && (
        <label className="rs-l">
          Mon mot-clé (affiché à l’expiration)
          <input
            type="text"
            id="rs-kw"
            maxLength={24}
            value={s.settings.kw || ""}
            onChange={(e) => s.onChange("kw", e.target.value)}
            style={{ marginLeft: 8, minHeight: 36 }}
          />
        </label>
      )}
      <label className="rs-l">
        <input
          type="checkbox"
          id="rs-snd"
          checked={s.settings.snd}
          onChange={(e) => s.onChange("snd", e.target.checked)}
        />
        Son doux à chaque changement de phase
      </label>
      <label className="rs-l">
        <input
          type="checkbox"
          id="rs-mus"
          checked={!!s.settings.mus}
          onChange={(e) => s.onChange("mus", e.target.checked)}
        />
        {s.vibration
          ? "Musique d'ambiance (les temps sont alors marqués par la vibration, sans les sons)"
          : "Musique d'ambiance (cet appareil ne vibre pas : les sons doux restent, à voix basse par-dessus)"}
      </label>
      {s.settings.mus && s.tracks && (
        <label className="rs-l">
          Musique
          <select
            id="rs-trk"
            value={s.settings.trk}
            onChange={(e) => s.onChange("trk", e.target.value)}
            style={{ marginLeft: 8, minHeight: 40 }}
          >
            {s.tracks.map((t) => (
              <option key={t[0]} value={t[0]}>
                {t[1]}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="rs-l">
        <input
          type="checkbox"
          id="rs-epu"
          checked={!!s.settings.epu}
          onChange={(e) => s.onChange("epu", e.target.checked)}
        />
        Affichage épuré (cercle seul, plus léger sur un téléphone qui saccade)
      </label>
      {s.vibration && (
        <label className="rs-l">
          <input
            type="checkbox"
            id="rs-vib"
            checked={s.settings.vib}
            onChange={(e) => s.onChange("vib", e.target.checked)}
          />
          Vibration à chaque changement de phase
        </label>
      )}
    </>
  );
  return (
    <>
      <div className="rs-top">
        {(!s.solo || s.pick) && (
          <button
            type="button"
            id="rs-b"
            aria-label="Retour aux exercices"
            onClick={() => s.onAction("menu")}
          >
            ‹ Exercices
          </button>
        )}
        <h2>{r.t}</h2>
        {!s.solo && (
          <button
            type="button"
            id="rs-x"
            aria-label="Fermer"
            onClick={() => s.onAction("close")}
          >
            Fermer
          </button>
        )}
      </div>
      <div className="rs-body">
        {s.solo ? (
          <>
            <p className="rs-mut">
              {r.d}. Un cercle te guide : il grandit quand tu inspires et se
              réduit quand tu expires. Rien n’est mesuré ni enregistré.
            </p>
            <p className="rs-mut">
              Rythme : {s.pattern} s. Durée : <b>{s.settings.min} min</b>.
            </p>
            {sound}
          </>
        ) : (
          <>
            <div className="rs-sel">
              <b>{r.d}</b> · {s.pattern} s
              {r.dbl
                ? ""
                : ((s.settings.free[1] || s.settings.free[3]) && r.free) ||
                    r.ret
                  ? " (inspire, retiens, expire, retiens)"
                  : " (inspire, expire)"}
              <div className="rs-bds" style={{ margin: "6px 0" }}>
                <Badges r={r} />
              </div>
              <span className="rs-mut">
                {r.n} Plausible = quelques études ; À tester = peu ou pas
                d’études directes (page Sources).
              </span>
              {r.free && (
                <div className="rs-fr">
                  {[
                    "Inspire",
                    "Retiens (poumons pleins)",
                    "Expire",
                    "Retiens (poumons vides)",
                  ].map((label, i) => (
                    <label key={i}>
                      {label} (s)
                      <input
                        type="number"
                        min={i % 2 === 0 ? 2 : 0}
                        max={12}
                        step={1}
                        data-fr={i}
                        value={s.settings.free[i]}
                        inputMode="numeric"
                        onChange={(e) => {
                          setOk(false);
                          s.onChange("free", +e.target.value, i);
                        }}
                      />
                    </label>
                  ))}
                </div>
              )}
            </div>
            <div className="rs-sel">
              <label
                className="rs-l"
                htmlFor="rs-min"
                style={{ display: "block", margin: 0 }}
              >
                Durée : <b id="rs-minv">{s.settings.min} min</b>
              </label>
              <input
                type="range"
                id="rs-min"
                min={1}
                max={s.max}
                step={1}
                value={Math.min(s.settings.min, s.max)}
                aria-label="Durée en minutes"
                onChange={(e) => s.onChange("min", +e.target.value)}
              />
              {sound}
            </div>
          </>
        )}
        {s.retention && (
          <div className="rs-warn">
            <b>
              {r.caut
                ? "Respiration rapide (3 minutes au plus)."
                : "Rétention du souffle."}
            </b>
            {s.solo
              ? " À éviter en cas de grossesse, d’hypertension, de trouble cardiaque, respiratoire ou anxieux, de crise de panique, sauf avis de ton médecin. Arrête-toi en cas de gêne, de vertige, de picotements ou d’angoisse."
              : " À déconseiller en cas de grossesse, d’hypertension, de trouble cardiaque, respiratoire ou anxieux, de crise de panique. Interrompre en cas de gêne, de vertige, de picotements ou d’angoisse. Ces repères sont à valider par le praticien : la décision lui revient."}
            <label className="rs-l">
              <input
                type="checkbox"
                id="rs-ok"
                checked={ok}
                onChange={(e) => setOk(e.target.checked)}
              />
              {s.solo
                ? "Je n’ai pas de contre-indication et je me sens bien"
                : "J’ai vérifié que cet exercice convient à la personne"}
            </label>
          </div>
        )}
        {!s.solo && (
          <>
            <p className="rs-mut">
              Ne pas utiliser en conduisant ni dans l’eau.
            </p>
            <p className="rs-mut" id="rs-msg" role="status">
              {message}
            </p>
          </>
        )}
        <div
          className={s.solo ? "rs-bt" : "rs-bar"}
          style={s.solo ? { flexWrap: "wrap" } : undefined}
        >
          <button
            type="button"
            className="pr"
            id="rs-go"
            disabled={s.retention && !ok}
            onClick={() => s.onAction("start")}
          >
            Démarrer
          </button>
          {!s.solo && (
            <button
              type="button"
              id="rs-sh"
              title="Partager le lien de cet exercice avec la personne"
              onClick={() => {
                /* Un seul bouton : partage du système ; sans partage système (ordinateur), le lien est copié. */
                const url = s.link ? s.link() : "";
                if (url && typeof navigator.share === "function") {
                  navigator
                    .share({
                      title: "Exercice de respiration",
                      text:
                        "Voici un exercice de respiration à faire au calme :\n" +
                        url,
                    })
                    .catch(() => {});
                } else {
                  s.onCopy().then(setMessage);
                }
              }}
            >
              Partager
            </button>
          )}
          {!s.solo && (
            <button
              type="button"
              id="rs-cp"
              onClick={() => {
                s.onCopy().then(setMessage);
              }}
            >
              Copier le lien
            </button>
          )}
          {!s.solo && !window.matchMedia("(pointer: coarse)").matches && (
            <>
              <a
                id="rs-ml"
                href={
                  "mailto:?subject=" +
                  encodeURIComponent("Exercice de respiration") +
                  "&body=" +
                  encodeURIComponent(
                    "Voici un exercice de respiration à faire au calme :\n" +
                      (s.link ? s.link() : ""),
                  )
                }
              >
                Mail
              </a>
            </>
          )}
        </div>
        {s.solo && s.home && (
          <>
            <button type="button" id="rs-home" onClick={() => s.onAction("home")}>
              Mettre cet exercice sur mon écran d’accueil
            </button>
            {s.home.hint && <p className="rs-mut">{s.home.hint}</p>}
          </>
        )}
        {s.solo && (
          <p className="rs-mut" style={{ marginTop: 14 }}>
            Installe-toi assis ou allongé, jamais en conduisant ni dans l’eau.
            Respire par le nez si c’est confortable, sans forcer. Arrête-toi si
            tu te sens mal. Ce guide ne remplace pas un avis médical.
          </p>
        )}
      </div>
    </>
  );
}
export function Breathing({ state: s }: { state: BreathingState }) {
  if (s.mode === "run") return <Run s={s} />;
  if (s.mode === "thanks")
    return (
      <div className="rs-thx">
        <div className="rs-thc" aria-hidden="true" />
        <h2>Merci d’avoir fait cet exercice de respiration.</h2>
        <p className="rs-mut" style={{ fontSize: 17 }}>
          À bientôt.
        </p>
        <button type="button" id="rs-again" onClick={() => s.onAction("setup")}>
          Refaire l’exercice
        </button>
        {s.pick && (
          <button type="button" id="rs-list" onClick={() => s.onAction("menu")}>
            Mes autres exercices
          </button>
        )}
        {s.home && (
          <>
            <button type="button" id="rs-home" onClick={() => s.onAction("home")}>
              Mettre cet exercice sur mon écran d’accueil
            </button>
            {s.home.hint && <p className="rs-mut">{s.home.hint}</p>}
          </>
        )}
      </div>
    );
  if (s.mode === "setup") return <Setup key={s.settings.k} s={s} />;
  return <Menu s={s} />;
}

function Menu({ s }: { s: BreathingState }) {
  const [pickMode, setPickMode] = useState(false),
    [chosen, setChosen] = useState<string[]>([]),
    [message, setMessage] = useState("");
  const toggle = (k: string) =>
    setChosen((c) => (c.includes(k) ? c.filter((x) => x !== k) : [...c, k]));
  const share = () => {
    const url = s.linkSel ? s.linkSel(chosen) : "";
    if (url && typeof navigator.share === "function") {
      navigator
        .share({
          title: "Exercices de respiration",
          text: "Voici des exercices de respiration à faire au calme :\n" + url,
        })
        .catch(() => {});
    } else if (s.onCopySel) {
      s.onCopySel(chosen).then(setMessage);
    }
  };
  return (
    <>
      <div className="rs-top">
        <h2>{s.pick ? "Mes exercices de respiration" : "Respiration guidée"}</h2>
        {!s.solo && (
          <button
            type="button"
            id="rs-x"
            aria-label="Fermer"
            onClick={() => s.onAction("close")}
          >
            Fermer
          </button>
        )}
      </div>
      <div className="rs-body">
        <p className="rs-mut">
          Choisis un exercice selon l’effet recherché. Un cercle guide la
          respiration, avec son et vibration. Rien n’est mesuré ni enregistré.{" "}
          {s.pick
            ? "Choisis celui que tu veux faire, quand tu veux."
            : "Outil de guidage, pas un soin : à adapter à la personne."}
        </p>
        {!s.solo && (
          <p>
            <button
              type="button"
              id="rs-pk"
              onClick={() => {
                setPickMode(!pickMode);
                setChosen([]);
                setMessage("");
              }}
            >
              {pickMode
                ? "Annuler le choix"
                : "Envoyer plusieurs exercices à la personne"}
            </button>
          </p>
        )}
        {pickMode && (
          <p className="rs-mut">
            Touche les exercices à envoyer : la personne ne verra que ceux-là
            et choisira elle-même. À éviter pour quelqu’un qui a des
            contre-indications aux exercices avec rétention du souffle.
          </p>
        )}
        {s.themes
          .filter(([id]) => s.rhythms.some((r) => r.th === id))
          .map(([id, label]) => (
          <section key={id}>
            <div className="rs-th">{label}</div>
            <div className="rs-g">
              {s.rhythms
                .filter((r) => r.th === id)
                .map((r) => (
                  <button
                    type="button"
                    className={
                      "rs-t" +
                      ((pickMode ? chosen.includes(r.k) : r.k === s.settings.k)
                        ? " on"
                        : "")
                    }
                    data-k={r.k}
                    key={r.k}
                    onClick={() =>
                      pickMode ? toggle(r.k) : s.onAction("select", r.k)
                    }
                  >
                    <b>{r.t}</b>
                    <span>{r.d}</span>
                    <em className="rs-bds">
                      <Badges r={r} />
                    </em>
                  </button>
                ))}
            </div>
          </section>
        ))}
        {pickMode && (
          <div className="rs-bar" style={{ marginTop: 12, flexWrap: "wrap" }}>
            <button
              type="button"
              className="pr"
              id="rs-sel-sh"
              disabled={chosen.length === 0}
              onClick={share}
            >
              Partager ({chosen.length})
            </button>
            <button
              type="button"
              id="rs-sel-cp"
              disabled={chosen.length === 0}
              onClick={() => s.onCopySel && s.onCopySel(chosen).then(setMessage)}
            >
              Copier le lien
            </button>
          </div>
        )}
        {message && <p className="rs-mut">{message}</p>}
        {s.solo && s.home && (
          <>
            <button type="button" id="rs-home" onClick={() => s.onAction("home")}>
              Mettre mes exercices sur mon écran d’accueil
            </button>
            {s.home.hint && <p className="rs-mut">{s.home.hint}</p>}
          </>
        )}
        {!s.solo && (
          <p className="rs-mut" style={{ marginTop: 16 }}>
            Plausible = quelques études ; À tester = peu ou pas d’études
            directes (page Sources).
          </p>
        )}
      </div>
    </>
  );
}
