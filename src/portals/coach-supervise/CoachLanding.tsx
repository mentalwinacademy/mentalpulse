import { useState } from "react";
import type { ReactNode } from "react";
import { Courses } from "../../coaching-tools/questionnaires/ui/Courses";
import { CoachPicker, Sends } from "./CoachPicker";
import type { CoachRow, SendRow } from "./CoachPicker";
import type { Course } from "../../coaching-tools/questionnaires/ui/Courses";
export interface LandingProps {
  oldPath?: boolean;
  skSent?: boolean;
  bkRemind?: string;
  superNext?: { title: string; why: string; href: string; label: string };
  offer: "athlete" | "coachsport" | "super";
  full: boolean;
  sport: string;
  sports: { id: string; label: string }[];
  name: string;
  trialUntil: string;
  trialEnded: boolean;
  paymentFailed?: boolean;
  canPay?: boolean;
  helpOpen?: boolean;
  coachs?: CoachRow[];
  coachCur?: string;
  sends?: SendRow[];
  received?: string;
  payMsg?: string;
  restricted: boolean;
  tools: number;
  groups?: boolean;
  moisNote?: string;
  debNote?: string;
  pratique?: string;
  guide?: {
    next: { id: string; title: string; why: string; href: string } | null;
    done: number;
    total: number;
    portrait?: boolean;
    atTools?: boolean;
    rhythm?: string;
    groupsNote?: string;
    debNote?: string;
    moisNote?: string;
    week?: string;
    steps: {
      id: string;
      title: string;
      done: boolean;
      prio: boolean;
      next: boolean;
    }[];
  };
  testCount: number;
  courses: Course[];
  todo?: AthleteTodo;
  plan?: AthletePlan | null;
  docs?: { s: string; title: string; kind: string; pdf: boolean; date: string; isNew: boolean }[] | null;
  sportLocked?: boolean;
  parent?: boolean;
  /* 5.12.159 : menu ouvert dans l'espace des coachs (absent = page unique de l'athlète suivi) */
  view?: "home" | "athletes" | "tests" | "terrain" | "boite" | "suivi" | "abonnement" | "today" | "docs" | "programme";
  dash?: {
    athletes: number;
    pending: number;
    signals: number;
    cur: { rep: string; label: string } | null;
    terrain: boolean;
  };
  month: {
    date: string;
    /* 5.12.169 : heure du bilan, prochaine téléconsultation (texte prêt à afficher) */
    time?: string;
    tele?: string;
    note: string;
    tests: {
      id: string;
      title: string;
      state: string;
      session?: string;
      complete: boolean;
    }[];
  };
  onChange: (key: string, value: string) => void;
}
/* « À faire maintenant » de l'athlète suivi (5.12.80) : ce que son accompagnant lui a envoyé depuis son dossier.
   Actions : data-new (commencer le test), data-todo-car, data-todo-resp, data-todo-done (contrôleur du portail). */
export interface AthleteTodo {
  msg?: string;
  pq?: { titre: string; etape: string; info: string; reload?: boolean } | null;
  comp?: { title: string; date: string; j: number } | null;
  test: {
    id: string;
    title: string;
    dur: string;
    state: "start" | "resume" | "ready" | "sent";
    href: string;
    sentAt: string;
    canSend: boolean;
  } | null;
  carnets: { id: string; title: string; n: number; last: string }[];
  exos: {
    key: string;
    kind: string;
    title: string;
    dur: string;
    when: string;
    steps: string[];
    obj: string;
    phrase: string;
    resp: string;
    n: number;
    last: string;
  }[];
}
/* Planning déposé par l'accompagnant (5.12.82) : programme daté sur plusieurs semaines (w + start) ou semaines types (p). Créneau = [début, fin, type, précision]. */
type PlanWeek = { n: string; k: string; r: number; d: string[][][] };
export interface AthletePlan {
  start: string;
  w: PlanWeek[];
  p: PlanWeek[];
}
const PL_DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
const PL_KINDS: Record<string, [string, string]> = {
  tw: ["Travail ou études", "#5b6b7c"],
  ph: ["Entraînement physique", "#c0561e"],
  te: ["Entraînement technique", "#256a9c"],
  me: ["Exercice mental", "#6a3fb5"],
  re: ["Repos", "#2f8a57"],
  co: ["Compétition", "#b3262e"],
};
function plMonday(d: Date) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}
function plFmt(d: Date) {
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
}
/* 5.12.169 : prochains rendez-vous (bilan, téléconsultation) avec rappel dans l'agenda */
function NextMeetings({ m, onChange }: { m: { date: string; time?: string; tele?: string }; onChange: (key: string, value: string) => void }) {
  return (
    <>
      {m.date ? (
        <p style={{ margin: "4px 0" }}>
          <b>Prochain bilan :</b> {m.date}
          {m.time ? " à " + m.time : ""}
          {m.time && (
            <>
              {" "}
              <button type="button" className="sec tm-mini" onClick={() => onChange("ics-rdv", "bilan")}>
                Ajouter à mon agenda
              </button>
            </>
          )}
        </p>
      ) : (
        <p className="tm-mut" style={{ margin: "4px 0" }}>
          La date de ton prochain bilan sera fixée avec ton accompagnant.
        </p>
      )}
      {m.tele && (
        <p style={{ margin: "4px 0" }}>
          <b>Prochaine téléconsultation :</b> {m.tele}{" "}
          <button type="button" className="sec tm-mini" onClick={() => onChange("ics-rdv", "tele")}>
            Ajouter à mon agenda
          </button>
        </p>
      )}
    </>
  );
}
/* 5.12.171 : « Avant notre séance » et « Un mot » : court texte chiffré pour l'accompagnant (dépôt kind 'mot'), pas de réponse immédiate */
function WriteBox({ onChange }: { onChange: (key: string, value: string) => void }) {
  const [sub, setSub] = useState("avant");
  return (
    <details className="card" id="sup-mot" style={{ marginBottom: 12 }}>
      <summary>
        <b>Écrire à mon accompagnant</b>
      </summary>
      <p className="tm-mut" style={{ margin: "6px 0" }}>
        Ton message est chiffré : lui seul le lit. Il ne répond pas tout de suite, il le lira avant votre prochaine séance. Pour un sujet très personnel, garde-le pour la séance. En cas d’urgence : 15 ou 3114.
      </p>
      <label className="q" htmlFor="sup-mot-sub">
        C’est pour
      </label>
      <select id="sup-mot-sub" value={sub} onChange={(e) => setSub(e.target.value)}>
        <option value="avant">Avant notre séance : ce dont je veux parler</option>
        <option value="mot">Un mot pour toi, entre deux séances</option>
      </select>
      <textarea id="sup-mot-txt" maxLength={1000} rows={4} style={{ width: "100%", marginTop: 8 }} aria-label="Mon message" />
      <div className="actions">
        <button type="button" className="act" id="sup-mot-go" onClick={() => onChange("mot-send", sub)}>
          Envoyer
        </button>
      </div>
      <p id="sup-mot-msg" role="status" className="tm-hint" />
    </details>
  );
}
function WeekPlan({ plan }: { plan: AthletePlan }) {
  const prog = plan.w.length > 0 && !!plan.start;
  const weeks = prog ? plan.w : plan.p;
  const today = new Date();
  const start = prog ? plMonday(new Date(plan.start + "T12:00:00")) : plMonday(today);
  const diff = Math.floor((plMonday(today).getTime() - start.getTime()) / (7 * 864e5));
  const curIdx = prog ? Math.max(0, Math.min(weeks.length - 1, diff)) : 0;
  const [wi, setWi] = useState(curIdx);
  const w = Math.max(0, Math.min(weeks.length - 1, wi));
  const wk = weeks[w];
  const monday = new Date(start);
  if (prog) monday.setDate(start.getDate() + 7 * w);
  const isCur = prog ? diff === w : true;
  const todayIdx = (today.getDay() + 6) % 7;
  const [day, setDay] = useState(isCur ? todayIdx : 0);
  if (!wk) return null;
  const date = (i: number) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  };
  const slots = (wk.d[day] || []).slice().sort((a, b) => ((a[0] || "") < (b[0] || "") ? -1 : (a[0] || "") > (b[0] || "") ? 1 : 0));
  const hasMe = wk.r && wk.d.some((dd) => dd.some((x) => x[2] === "me"));
  return (
    <section className="card" aria-label={prog ? "Mon programme" : "Ma semaine"} style={{ marginBottom: 12 }}>
      <h3>{prog ? "Mon programme" : "Ma semaine"}</h3>
      {prog ? (
        <p className="tm-mut" style={{ margin: "2px 0 8px" }}>
          Semaine {w + 1} sur {weeks.length} · du {plFmt(date(0))} au {plFmt(date(6))}
          {wk.n ? " · " + wk.n : ""}
          {diff < 0 && w === 0 ? " · commence bientôt" : ""}
          {diff >= weeks.length && w === weeks.length - 1 ? " · programme terminé" : ""}
          {isCur && diff >= 0 && diff < weeks.length ? " · cette semaine" : ""}
        </p>
      ) : weeks.length > 1 ? null : (
        <p className="tm-mut" style={{ margin: "2px 0 8px" }}>{wk.n}</p>
      )}
      <div className="actions" style={{ margin: "0 0 8px", flexWrap: "wrap" }}>
        {prog ? (
          <>
            <button type="button" className="sec tm-mini" disabled={w === 0} onClick={() => { setWi(w - 1); setDay(0); }}>
              ‹ Semaine précédente
            </button>
            <button type="button" className="sec tm-mini" disabled={w >= weeks.length - 1} onClick={() => { setWi(w + 1); setDay(0); }}>
              Semaine suivante ›
            </button>
          </>
        ) : (
          weeks.length > 1 &&
          weeks.map((x, i) => (
            <button type="button" key={i} className={(i === w ? "act" : "sec") + " tm-mini"} aria-pressed={i === w} onClick={() => setWi(i)}>
              {x.n}
            </button>
          ))
        )}
      </div>
      <div role="tablist" aria-label="Jours" style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 4, margin: "0 0 8px" }}>
        {PL_DAYS.map((d, i) => (
          <button
            type="button"
            key={d}
            role="tab"
            aria-selected={i === day}
            className={i === day ? "act" : "sec"}
            aria-label={d + (prog ? " " + plFmt(date(i)) : "")}
            style={{ minWidth: 0, minHeight: 48, padding: "4px 0", fontSize: 12, lineHeight: 1.2, width: "100%" }}
            onClick={() => setDay(i)}
          >
            {d.slice(0, 3)}
            <br />
            {prog ? date(i).getDate() : ""}
            {(wk.d[i] || []).length ? " •" : ""}
          </button>
        ))}
      </div>
      <p style={{ margin: "0 0 6px", fontWeight: 600 }}>
        {PL_DAYS[day]}
        {prog ? " " + plFmt(date(day)) : ""}
        {isCur && day === todayIdx ? " · aujourd’hui" : ""}
      </p>
      {slots.length ? (
        slots.map((x, i) => {
          const k = PL_KINDS[x[2] || ""] || PL_KINDS.re!;
          return (
            <div key={i} style={{ borderLeft: "5px solid " + k[1], padding: "4px 0 4px 10px", margin: "0 0 6px" }}>
              <b>
                {x[0]}
                {x[1] ? " – " + x[1] : ""}
              </b>{" "}
              <span style={{ color: k[1], fontWeight: 600 }}>{k[0]}</span>
              {x[3] ? <div>{x[3]}</div> : null}
            </div>
          );
        })
      ) : (
        <p className="tm-mut" style={{ margin: 0 }}>Rien de prévu.</p>
      )}
      {hasMe ? (
        <div className="actions" style={{ marginTop: 8 }}>
          <button type="button" className="sec tm-mini" data-plan-ics={String(w)}>
            Ajouter les rappels des exercices mentaux de cette semaine à mon agenda
          </button>
        </div>
      ) : null}
    </section>
  );
}
function TodoNow({ t, parent }: { t: AthleteTodo; parent?: boolean }) {
  const empty = !t.test && !t.carnets.length && !t.exos.length && !t.msg;
  return (
    <section className="card sup-next" aria-label="À faire maintenant" style={{ marginBottom: 12 }}>
      <h3>À faire maintenant</h3>
      {t.pq && (
        <div className="box" style={{ margin: "4px 0 10px" }}>
          <b>{t.pq.titre}</b>
          <div className="tm-mut">{t.pq.etape}</div>
          {t.pq.info && <p style={{ margin: "6px 0 0" }}>{t.pq.info}</p>}
          {t.pq.reload && (
            <div className="actions" style={{ margin: "8px 0 0" }}>
              <button type="button" className="act" data-pq-reload="1">
                Ouvrir l’étape suivante
              </button>
            </div>
          )}
        </div>
      )}
      {t.comp && t.comp.j >= -3 && (
        <p style={{ margin: "4px 0 6px" }}>
          <b>
            {t.comp.title} le {t.comp.date}
          </b>
          {t.comp.j > 0 ? " · dans " + t.comp.j + " jour" + (t.comp.j > 1 ? "s" : "") : t.comp.j === 0 ? " · c’est aujourd’hui" : ""}
        </p>
      )}
      {t.msg && <p style={{ margin: "0 0 10px", whiteSpace: "pre-line" }}>{t.msg}</p>}
      {empty && (
        <p className="tm-mut" style={{ margin: "4px 0 0" }}>
          Rien pour le moment. Ton accompagnant t’enverra ici un questionnaire, un carnet ou un exercice au fil de ton suivi.
        </p>
      )}
      {t.test && (
        <div className="tm-row sup-month" style={{ alignItems: "center" }}>
          <span>
            <b>{t.test.title}</b>
            {t.test.dur ? <span className="tm-mut"> · {t.test.dur}</span> : null}
            <br />
            <span className="tm-mut">
              {t.test.state === "sent"
                ? (parent ? "Envoyé à Darius le " + t.test.sentAt + ". Il en parlera avec vous." : "Envoyé à ton accompagnant le " + t.test.sentAt + ". Il en parlera avec toi.")
                : t.test.state === "ready"
                  ? "Questionnaire terminé. Envoi à confirmer."
                  : t.test.state === "resume"
                    ? (parent ? "Commencé : vos réponses sont gardées tant que cette page reste ouverte." : "Commencé : tes réponses sont gardées sur cet appareil.")
                    : (parent ? "Un questionnaire à remplir quand vous avez un moment au calme." : "Un questionnaire à remplir quand tu as un moment au calme.")}
            </span>
          </span>
          {t.test.state !== "sent" && <p className="tm-hint">
            {t.test.canSend
              ? (parent ? "Remplissez-le d’une traite : rien n’est gardé après la fermeture de la page. Une fois le questionnaire complet, vos réponses partent chiffrées à Darius." : "Ton brouillon reste ici. Une fois le questionnaire complet, ouvrir le résultat ou revenir à la liste envoie tes réponses à ton accompagnant.")
              : "Ton brouillon reste ici. L’envoi est indisponible avec ce lien sur cet appareil."}
          </p>}
          <div className="actions">
            {t.test.state === "start" ? (
              <button type="button" className="act tm-mini" data-new={t.test.id}>
                Commencer
              </button>
            ) : (
              <a className={(t.test.state === "sent" ? "sec" : "act") + " tm-mini"} href={t.test.href}>
                {t.test.state === "sent" ? "Modifier mes réponses" : t.test.state === "ready" ? "Envoyer" : "Reprendre"}
              </a>
            )}
          </div>
        </div>
      )}
      {t.carnets.map((c) => (
        <div className="tm-row sup-month" key={c.id} style={{ alignItems: "center" }}>
          <span>
            <b>Carnet : {c.title}</b>
            <br />
            <span className="tm-mut">
              {c.n ? c.n + " note" + (c.n > 1 ? "s" : "") + " sur cet appareil" : "À remplir au fil des jours"}
              {c.last ? " · dernier envoi le " + c.last : ""}
            </span>
          </span>
          <div className="actions">
            <button type="button" className="act tm-mini" data-todo-car={c.id}>
              Ouvrir mon carnet
            </button>
          </div>
        </div>
      ))}
      {t.exos.map((x) => (
        <details className="tm-desc sup-exo" key={x.key} style={{ margin: "8px 0" }}>
          <summary>
            <b>{x.title}</b>
            {x.dur ? <span className="tm-mut"> · {x.dur}</span> : null}
            <span className="tm-mut"> · {x.n ? "fait " + x.n + " fois, dernière le " + x.last : "pas encore fait"}</span>
          </summary>
          {x.when && <p className="tm-mut">{x.when}</p>}
          {x.steps.length > 1 ? (
            <ol>
              {x.steps.map((st, i) => (
                <li key={i}>{st}</li>
              ))}
            </ol>
          ) : x.steps.length ? (
            <p>{x.steps[0]}</p>
          ) : null}
          {x.obj && (
            <p className="tm-mut">
              <b>Pourquoi :</b> {x.obj}
            </p>
          )}
          {x.phrase && (
            <p>
              <i>{x.phrase}</i>
            </p>
          )}
          <div className="actions">
            {x.resp && (
              <button type="button" className="act tm-mini" data-todo-resp={x.resp}>
                Lancer la respiration guidée
              </button>
            )}
            <button type="button" className="sec tm-mini" data-todo-done={x.key}>
              Je l’ai fait
            </button>
          </div>
        </details>
      ))}
      <p className="tm-hint" id="sup-todo-msg" role="status" style={{ margin: "6px 0 0" }} />
    </section>
  );
}
export function CoachLanding(p: LandingProps) {
  const athlete = p.offer === "athlete",
    cs = p.offer === "coachsport",
    supervised = !athlete && !cs;
  const change = (key: string, value: string) => p.onChange(key, value);
  const sport = (
    <>
      <label className="q" htmlFor="sp-sport">
        {athlete ? "Mon sport" : "Sport de l’athlète"}
      </label>
      <select
        id="sp-sport"
        value={p.sport}
        onChange={(e) => {
          e.stopPropagation();
          change("sport", e.target.value);
        }}
      >
        <option value="">Choisir…</option>
        {p.sports.map((s) => (
          <option value={s.id} key={s.id}>
            {s.label}
          </option>
        ))}
      </select>
    </>
  );
  const subscribe =
    p.canPay && (!p.full || p.trialUntil) ? (
      <section className="sup-abo" style={{ marginBottom: 12 }}>
        <b>{p.full ? "Garder l’accès complet" : "Passer à l’accès complet"}</b>
        <p className="tm-mut" style={{ margin: "4px 0 8px" }}>
          Abonnement mensuel, paiement sécurisé par Stripe. Ton accès complet
          s’active dès le paiement validé, sans rien perdre de ce que tu as
          saisi. Tu acceptes les conditions d’abonnement en payant.
        </p>
        <button type="button" className="act" id="sup-pay">
          S’abonner
        </button>
        {p.payMsg && (
          <p className="tm-hint" role="alert" style={{ margin: "8px 0 0" }}>
            {p.payMsg}
          </p>
        )}
      </section>
    ) : null;
  const trial = p.trialUntil ? (
    <div className="card" style={{ marginBottom: 12 }}>
      <b>{supervised ? "Essai du niveau complet" : "Essai"}</b>
      <p className="tm-mut" style={{ margin: "4px 0 0" }}>
        Tu as accès à toutes les fonctions jusqu’au {p.trialUntil}.
        {supervised
          ? " Ensuite ton accès revient au niveau « fiche », gratuit, sans rien perdre de ce que tu as saisi."
          : ""}
      </p>
    </div>
  ) : supervised && p.trialEnded ? (
    <div className="card" style={{ marginBottom: 12 }}>
      <b>Essai terminé</b>
      <p className="tm-mut" style={{ margin: "4px 0 0" }}>
        Ton essai du niveau complet est fini ; tu gardes le niveau « fiche ».
        Pour retrouver les fonctions complètes, contacte ton accompagnateur.
      </p>
    </div>
  ) : null;
  if (athlete && !p.full)
    return (
      <>
        <h2>Mon parcours</h2>
        <div className="card">
          <b>Abonnement non actif</b>
          <p className="tm-mut" style={{ margin: "4px 0 0" }}>
            Ton abonnement n’est pas actif pour le moment. Écris à
            darius@mentalwin.fr pour le réactiver.
          </p>
        </div>
        {subscribe}
      </>
    );
  if (cs && !p.full)
    return (
      <>
        <h2>Mon parcours</h2>
        <div className="card">
          <b>Accès payant</b>
          <p className="tm-mut" style={{ margin: "4px 0 0" }}>
            Ce parcours est réservé à l’accès complet. Contacte ton accompagnant
            pour l’activer ou le renouveler.
          </p>
        </div>
        {subscribe}
      </>
    );
  if (cs && !p.tools && !p.testCount)
    return (
      <>
        <h2>Mon parcours</h2>
        <div className="card">
          <b>Aucun outil débloqué pour l’instant</b>
          <p className="tm-mut" style={{ margin: "4px 0 0" }}>
            Ton accompagnant te donne les outils un par un, au fil de ton
            accompagnement. Reviens ici après votre prochaine séance.
          </p>
        </div>
      </>
    );
  if (athlete && p.view && !p.parent) {
    const cab = p.sport === "cabinet",
      nNew = (p.docs || []).filter((d) => d.isNew).length;
    const page = (title: string, lead: string, node: ReactNode) => (
      <div data-react-portal="coach-landing" data-view={p.view}>
        <h2>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
        {node}
      </div>
    );
    if (p.view === "docs") return page("Mes documents", "Tes bilans et les comptes rendus de tes séances.", <>
        <div id="sup-mycoach" />
        <section className="card" aria-label="Mes documents" style={{ marginBottom: 12 }}>
          {p.docs === null || p.docs === undefined ? (
            <p className="tm-mut" style={{ margin: "4px 0 0" }}>
              Chargement…
            </p>
          ) : p.docs.length ? (
            <>
            <p className="tm-mut" style={{ margin: "0 0 8px" }}>
              Pense à télécharger les documents importants pour toi : ils restent ici tant que ton accès est actif.
            </p>
            {p.docs.map((d) => (
              <div className="tm-row sup-month" key={d.s} style={{ alignItems: "center" }}>
                <span>
                  <b>{d.title}</b>
                  {d.isNew ? <span className="tm-mut"> · nouveau</span> : null}
                  <br />
                  <span className="tm-mut">
                    {d.kind}
                    {d.pdf ? " (PDF)" : ""} · {d.date}
                  </span>
                </span>
                <div className="actions">
                  <a className="act tm-mini" href={"#/documents/" + d.s}>
                    Lire
                  </a>
                  <button type="button" className="sec tm-mini" data-adoc-dl={d.s}>
                    Télécharger
                  </button>
                </div>
              </div>
            ))}
            </>
          ) : (
            <p className="tm-mut" style={{ margin: "4px 0 0" }}>
              {p.parent ? "Les documents que Darius vous adresse arriveront ici : vous pourrez les lire et les télécharger." : "Tes bilans et les comptes rendus de tes séances arriveront ici : tu pourras les lire et les télécharger."}
            </p>
          )}
        </section>
      </>);
    if (p.view === "programme") return page("Mon programme", "Ta semaine type, ton programme et ton prochain bilan.", <>
        {p.plan ? <WeekPlan plan={p.plan} key={(p.plan.start || "") + p.plan.w.length + "/" + p.plan.p.length} /> : (
          <p className="tm-mut">Ton programme arrivera ici quand ton accompagnant l’aura préparé avec toi.</p>
        )}
        <div className="card" style={{ marginBottom: 12 }}>
          <h3>Mon mois</h3>
          <NextMeetings m={p.month} onChange={p.onChange} />
          {p.month.note && <p style={{ margin: "6px 0", whiteSpace: "pre-line" }}>{p.month.note}</p>}
        </div>
      </>);
    if (p.view === "suivi") return page("Mon suivi", "", <>
        <section className="sup-tools-wrap">
          <div className="sup-tools">
            <a className="sup-tool" href="#/debriefs" key="suivi">
              <b>Mon suivi</b>
              <span>{p.debNote || "Ton pouls de la semaine et ton débrief après chaque match."}</span>
            </a>
            <a className="sup-tool" href="#/photo" key="photo">
              <b>Ma photo</b>
              <span>Pour que ton accompagnant te reconnaisse dans ton dossier.</span>
            </a>
          </div>
        </section>
        {p.bkRemind && (
          <section className="card sup-bkremind" id="sup-bk-card" aria-label="Sauvegarde">
            <b>Pense à sauvegarder tes données</b>
            <p className="tm-mut">{p.bkRemind}</p>
            <button type="button" className="act" id="sup-bk-remind">
              Sauvegarder mes données
            </button>
          </section>
        )}
      </>);
    return page("Aujourd’hui", cab ? "Ce que ton accompagnant te propose entre vos séances. Tes réponses partent chiffrées : lui seul peut les lire." : "Ton entraînement mental de tous les jours. Tes réponses partent chiffrées : ton accompagnant est le seul à pouvoir les lire.", <>
        {p.paymentFailed && (
          <p className="box warn" role="alert">
            Ton dernier paiement a été refusé. Tu gardes ton accès pour le moment : mets à jour ton moyen de paiement avec le lien reçu par e-mail de Stripe, ou contacte ton accompagnant.
          </p>
        )}
        {subscribe}
        {trial}
        {nNew > 0 && (
          <p className="box" role="status">
            {nNew === 1 ? "Un nouveau document t’attend." : nNew + " nouveaux documents t’attendent."}{" "}
            <a href="#/documents">Mes documents</a>
          </p>
        )}
        <div id="sup-pdj" />
        {!p.sportLocked && (
          <div className="card sup-sport" style={{ marginBottom: 12 }}>
            {sport}
            <p className="tm-hint" style={{ margin: "8px 0 0" }}>
              Les formulations s’adaptent à ton sport.
            </p>
          </div>
        )}
        <div id="sup-cartes" />
        {p.todo && <TodoNow t={p.todo} parent={p.parent} />}
        {!p.parent && p.todo && <WriteBox onChange={p.onChange} />}
      </>);
  }
  if (athlete)
    return (
      <div data-react-portal="coach-landing">
        <h2>Mon espace</h2>
        <p className="lead">
          {p.parent
            ? "Ce que Darius t’adresse : documents, questionnaires et ton carnet d’observation. Tes réponses et tes notes partent chiffrées : lui seul peut les lire. Rien ne reste sur cet appareil après la fermeture."
            : "Ce que ton accompagnant te propose entre vos séances. Tes réponses et tes notes partent chiffrées : lui seul peut les lire. Tes brouillons restent sur cet appareil."}
        </p>
        {p.paymentFailed && (
          <p className="box warn" role="alert">
            Ton dernier paiement a été refusé. Tu gardes ton accès pour le moment : mets à jour ton moyen de paiement avec le lien reçu par e-mail de Stripe, ou contacte ton accompagnant.
          </p>
        )}
        {subscribe}
        {trial}
        {!p.parent && <div id="sup-pdj" />}
        {!p.sportLocked && (
          <div className="card sup-sport" style={{ marginBottom: 12 }}>
            {sport}
            <p className="tm-hint" style={{ margin: "8px 0 0" }}>
              Les formulations s’adaptent à ton sport.
            </p>
          </div>
        )}
        {p.bkRemind && (
          <section className="card sup-bkremind" id="sup-bk-card" aria-label="Sauvegarde">
            <b>Pense à sauvegarder tes données</b>
            <p className="tm-mut">{p.bkRemind}</p>
            <button type="button" className="act" id="sup-bk-remind">
              Sauvegarder mes données
            </button>
          </section>
        )}
        <div id="sup-cartes" />
        {p.todo && <TodoNow t={p.todo} parent={p.parent} />}
        {!p.parent && p.todo && <WriteBox onChange={p.onChange} />}
        {p.plan && <WeekPlan plan={p.plan} key={(p.plan.start || "") + p.plan.w.length + "/" + p.plan.p.length} />}
        <section className="card" aria-label="Mes documents" style={{ marginBottom: 12 }}>
          <h3>Mes documents</h3>
          {p.docs === null || p.docs === undefined ? (
            <p className="tm-mut" style={{ margin: "4px 0 0" }}>
              Chargement…
            </p>
          ) : p.docs.length ? (
            <>
            <p className="tm-mut" style={{ margin: "0 0 8px" }}>
              Pense à télécharger les documents importants pour toi : ils restent ici tant que ton accès est actif.
            </p>
            {p.docs.map((d) => (
              <div className="tm-row sup-month" key={d.s} style={{ alignItems: "center" }}>
                <span>
                  <b>{d.title}</b>
                  {d.isNew ? <span className="tm-mut"> · nouveau</span> : null}
                  <br />
                  <span className="tm-mut">
                    {d.kind}
                    {d.pdf ? " (PDF)" : ""} · {d.date}
                  </span>
                </span>
                <div className="actions">
                  <a className="act tm-mini" href={"#/documents/" + d.s}>
                    Lire
                  </a>
                  <button type="button" className="sec tm-mini" data-adoc-dl={d.s}>
                    Télécharger
                  </button>
                </div>
              </div>
            ))}
            </>
          ) : (
            <p className="tm-mut" style={{ margin: "4px 0 0" }}>
              {p.parent ? "Les documents que Darius vous adresse arriveront ici : vous pourrez les lire et les télécharger." : "Tes bilans et les comptes rendus de tes séances arriveront ici : tu pourras les lire et les télécharger."}
            </p>
          )}
        </section>
        {p.parent ? (
          p.month.note ? (
            <div className="card" style={{ marginBottom: 12 }}>
              <h3>Message de Darius</h3>
              <p style={{ margin: "6px 0", whiteSpace: "pre-line" }}>{p.month.note}</p>
            </div>
          ) : null
        ) : (
        <div className="card" style={{ marginBottom: 12 }}>
          <h3>Mon mois</h3>
          <NextMeetings m={p.month} onChange={p.onChange} />
          {p.month.note && <p style={{ margin: "6px 0", whiteSpace: "pre-line" }}>{p.month.note}</p>}
        </div>
        )}
        {p.parent ? null : (
        <section className="sup-tools-wrap">
          <h3>Mon suivi</h3>
          <div className="sup-tools">
            <a className="sup-tool" href="#/debriefs" key="suivi">
              <b>Mon suivi</b>
              <span>{p.debNote || "Ton pouls de la semaine et ton débrief après chaque match."}</span>
            </a>
            <a className="sup-tool" href="#/photo" key="photo">
              <b>Ma photo</b>
              <span>Pour que ton accompagnant te reconnaisse dans ton dossier.</span>
            </a>
          </div>
        </section>
        )}
      </div>
    );
  const isSuperHelp = p.offer === "super";
  const help = (
    <details
      className="sup-help"
      open={p.helpOpen}
      onToggle={(e) => change("help", e.currentTarget.open ? "1" : "0")}
    >
      <summary>Comment ça marche</summary>
      <ol>
        {athlete ? (
          <>
            <li>Choisis ton sport : les formulations s’adaptent.</li>
            <li>
              Fais les questionnaires ouverts pour toi, à ton rythme. Chacun
              donne un compte rendu avec des exercices.
            </li>
            <li>
              Tes réponses sont transmises chiffrées à ton accompagnant. Tes
              brouillons restent sur cet appareil.
            </li>
          </>
        ) : cs ? (
          <>
            <li>Fais les questionnaires dans l’ordre conseillé.</li>
            <li>
              Ouvre le compte rendu : il propose des exercices pour chaque axe.
            </li>
            <li>
              Les fiches de la boîte à outils se donnent à tes athlètes, en
              équipe ou en individuel.
            </li>
          </>
        ) : (
          <>
            <li>
              Choisis ou ajoute un athlète : un repère (initiales ou numéro,
              jamais le nom) et son sport.
            </li>
            <li>
              Ouvre un test : imprime la fiche vierge ou, en accès complet,
              saisis les réponses et lis la synthèse, ou envoie le test à
              l’athlète par lien : sa réponse arrive ici, chiffrée.
            </li>
            <li>
              Pour envoyer un test à ton athlète, ouvre le test, puis appuie sur
              « Envoyer par lien » : l’appli te propose le bouton « Partager ».
              Sur téléphone, il ouvre le menu de ton appareil (WhatsApp, SMS,
              mail…). Sur ordinateur, tu peux aussi copier le lien ou l’envoyer
              par mail. Ton athlète remplit le test sur son propre appareil, une
              seule fois, et sa réponse t’arrive ici, chiffrée.
            </li>
            {p.full && (
              <li>
                Pour envoyer un exercice de respiration, ouvre la respiration
                guidée, choisis le rythme et la durée, puis appuie sur « Partager
                » ou « Copier le lien ». La personne ouvre le
                lien, appuie sur « Démarrer » et fait l’exercice, sans accès à
                tes dossiers.
              </li>
            )}
            <li>
              {isSuperHelp
                ? "Envoie ta trame de départ une seule fois, quand elle est complète, puis tes problématiques une par une. Tout part chiffré, seulement quand tu le décides."
                : "Envoie les réponses à ton accompagnateur : elles partent chiffrées, seulement quand tu le décides."}
            </li>
          </>
        )}
      </ol>
      <p className="tm-hint">
        <b>Garde ton lien personnel</b> (le message ou l’e-mail où ton
        accompagnant te l’a envoyé) : c’est ton seul accès, il ne reste pas
        dans l’adresse de la page. Pour ouvrir ton espace sur un autre appareil,
        rouvre ce lien en entier.
      </p>
      <p className="tm-hint">
        Tes données restent sur cet appareil : fais une sauvegarde en bas de
        page pour les retrouver si tu changes d’appareil.
        {!athlete && !p.full
          ? " L’accès complet ajoute la saisie, la synthèse et la respiration guidée."
          : ""}
      </p>
    </details>
  );
  const isSuper = p.offer === "super";
  const tDocs = (
    <a className="sup-tool" href="#/documents" key="docs">
      <b>Mes documents</b>
      <span>Trame et retours déposés par ton accompagnant.</span>
    </a>
  );
  const tPhoto = (
    <a className="sup-tool" href="#/photo" key="photo">
      <b>Ma photo</b>
      <span>Pour que ton accompagnant te reconnaisse dans ton dossier.</span>
    </a>
  );
  const tTrame = supervised ? (
    <a className="sup-tool" href="#/trame" key="trame">
      <b>Ma trame</b>
      <span>
        {p.skSent
          ? "Trame transmise. Envoie tes problématiques une à une, tu reçois chaque fiche."
          : "Retrouver et compléter tes séances de départ."}
      </span>
    </a>
  ) : null;
  const tPortrait =
    (cs || athlete) && p.full && p.guide?.portrait ? (
      <a className="sup-tool" href="#/portrait" key="portrait">
        <b>Mon portrait et mon plan</b>
        <span>
          {p.guide.week ||
            "Tes points d’appui, tes priorités et un plan sur 6 semaines."}
        </span>
      </a>
    ) : null;
  const tMois =
    p.full && (cs ? p.guide?.moisNote : p.moisNote) ? (
      <a className="sup-tool" href="#/mois" key="mois">
        <b>Ma fiche du moment</b>
        <span>{cs ? p.guide?.moisNote : p.moisNote}</span>
      </a>
    ) : null;
  const tPratique =
    !cs && isSuper && p.full && p.pratique ? (
      <a className="sup-tool" href="#/portrait" key="pratique">
        <b>Ma pratique de coach</b>
        <span>{p.pratique}</span>
      </a>
    ) : null;
  const tDebSuper =
    !cs && isSuper && p.full && p.debNote ? (
      <a className="sup-tool" href="#/debriefs" key="debsuper">
        <b>Mes débriefs de séance</b>
        <span>{p.debNote}</span>
      </a>
    ) : null;
  const tAthTools =
    athlete && p.full && p.guide?.atTools ? (
      <a className="sup-tool" href="#/outils" key="atools">
        <b>Ma boîte à outils</b>
        <span>Six fiches courtes à utiliser seul : souffle, reprise, rituel, objectif, présent, bilan.</span>
      </a>
    ) : null;
  const tAthSuivi =
    athlete && p.full ? (
      <a className="sup-tool" href="#/debriefs" key="suivi">
        <b>Mon suivi</b>
        <span>{p.debNote || "Ton pouls de la semaine et ton débrief après chaque match."}</span>
      </a>
    ) : null;
  const tCsDeb =
    cs && p.full ? (
      <a className="sup-tool" href="#/debriefs" key="csdeb">
        <b>Mes débriefs</b>
        <span>
          {p.guide?.debNote ||
            "Un débrief express de 2 minutes après chaque match, et ta tendance."}
        </span>
      </a>
    ) : null;
  const tGroups =
    (cs || isSuper) && p.full && p.groups ? (
      <a className="sup-tool" href="#/groupes" key="groups">
        <b>Mes groupes d’athlètes</b>
        <span>
          {p.guide?.groupsNote ||
            "Un lien anonyme pour savoir comment tes athlètes te perçoivent."}
        </span>
      </a>
    ) : null;
  const tBox =
    (cs || supervised) && p.tools > 0 ? (
      <a className="sup-tool" href="#/outils" key="box">
        <b>Boîte à outils</b>
        <span>
          {p.tools} fiche{p.tools > 1 ? "s" : ""} courte
          {p.tools > 1 ? "s" : ""} pour tes athlètes.
        </span>
      </a>
    ) : null;
  const tResp = p.full ? (
    <button type="button" className="sup-tool" data-resp="" key="resp">
      <b>Respiration guidée</b>
      <span>Un cercle qui guide ton souffle ; rien n’est enregistré.</span>
    </button>
  ) : (
    <button
      type="button"
      className="sup-tool"
      disabled
      aria-disabled="true"
      key="resp"
    >
      <b>Respiration guidée</b>
      <span>Réservé à l’accès complet.</span>
    </button>
  );
  const tools = isSuper ? null : (
    <section className="sup-tools-wrap">
      <h3>Mes outils</h3>
      <div className="sup-tools">
        {tDocs}
        {tPortrait}
        {tMois}
        {tAthTools}
        {tAthSuivi}
        {tCsDeb}
        {tGroups}
        {tBox}
        {tResp}
        {tPhoto}
      </div>
    </section>
  );
  const superNext = p.superNext && (
    <section className="card sup-next" aria-label="Ta prochaine étape">
      <span className="sup-next-k">Ta prochaine étape</span>
      <h3>{p.superNext.title}</h3>
      <p className="tm-mut">{p.superNext.why}</p>
      <a className="act" href={p.superNext.href}>
        {p.superNext.label}
      </a>
    </section>
  );
  const bkCard = p.bkRemind && (
    <section className="card sup-bkremind" id="sup-bk-card" aria-label="Sauvegarde">
      <b>Pense à sauvegarder tes données</b>
      <p className="tm-mut">{p.bkRemind}</p>
      <button type="button" className="act" id="sup-bk-remind">
        Sauvegarder mes données
      </button>
    </section>
  );
  const superAcc = isSuper && (
    <section className="sup-tools-wrap">
      <h3>Mon accompagnement</h3>
      <div className="sup-tools">
        {tTrame}
        {tDocs}
        {tPratique}
        {tDebSuper}
        {tMois}
      </div>
    </section>
  );
  const superAth = isSuper && (
    <section className="sup-tools-wrap">
      <h3>Mes outils</h3>
      <div className="sup-tools">
        {tBox}
        {tGroups}
        {tResp}
      </div>
    </section>
  );
  const superSet = isSuper && (
    <section className="sup-tools-wrap">
      <h3>Réglages</h3>
      <div className="sup-tools">{tPhoto}</div>
    </section>
  );
  const guideCard = (cs || athlete) && p.full && p.guide ? (
        <section className="card sup-next" aria-label="Ta prochaine étape">
          <span className="sup-next-k">Ta prochaine étape</span>
          {p.guide.next ? (
            <>
              <h3>{p.guide.next.title}</h3>
              <p className="tm-mut">{p.guide.next.why}</p>
              {p.guide.next.href ? (
                <a className="act" href={p.guide.next.href}>
                  Reprendre
                </a>
              ) : (
                <button
                  type="button"
                  className="act"
                  data-new={p.guide.next.id}
                >
                  Commencer
                </button>
              )}
            </>
          ) : (
            <p>
              Tu as terminé toutes les étapes. Bravo : les retests viendront
              ensuite.
            </p>
          )}
          <div
            className="sup-prog"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={p.guide.total}
            aria-valuenow={p.guide.done}
            aria-label="Avancement du parcours"
          >
            <span
              style={{
                width:
                  (p.guide.total ? (100 * p.guide.done) / p.guide.total : 0) +
                  "%",
              }}
            />
          </div>
          {p.guide.rhythm && <p className="tm-hint">{p.guide.rhythm}</p>}
          <p className="tm-hint">
            {p.guide.done} étape{p.guide.done > 1 ? "s" : ""} sur{" "}
            {p.guide.total}
          </p>
          <details className="tm-desc">
            <summary>Voir toutes les étapes</summary>
            <ol className="sup-steps">
              {p.guide.steps.map((x) => (
                <li
                  key={x.id}
                  className={x.done ? "done" : x.next ? "next" : ""}
                >
                  <button type="button" className="sup-link" data-new={x.id}>
                    {x.title}
                  </button>
                  {x.done ? " · fait" : x.prio ? " · priorité" : ""}
                </li>
              ))}
            </ol>
          </details>
        </section>
      ) : null;
  if (p.view && !athlete) return coachView(p, p.view, {
    subscribe, trial, guideCard, superNext, bkCard, help, sport, change,
    tools: { tTrame, tDocs, tPortrait, tMois, tPratique, tDebSuper, tCsDeb, tGroups, tBox, tResp, tPhoto },
  });
  return (
    <div data-react-portal="coach-landing">
      <h2>{supervised ? "Mon espace" : "Mon parcours"}</h2>
      <p className="lead">
        {athlete
          ? "Des questionnaires pour mieux te connaître, ouverts au fil de ton suivi, et pour chacun un compte rendu avec des exercices. Les questionnaires complets sont transmis automatiquement, chiffrés, à ton accompagnant. Tes brouillons restent sur cet appareil."
          : cs
            ? "Un parcours pour travailler ton savoir-être, tes émotions et tes outils avec tes athlètes. Fais les questionnaires dans l’ordre conseillé, puis ouvre le compte rendu : il propose des exercices pour chaque axe."
            : p.full
              ? "Retrouve ton accompagnement ici et les outils pour tes athlètes plus bas."
              : "Choisis le sport de l’athlète et imprime la fiche vierge d’un test à lui remettre. L’accès complet ajoute la saisie des réponses et la synthèse."}
      </p>
      {p.paymentFailed && (
        <p className="box warn" role="alert">
          Ton dernier paiement a été refusé. Tu gardes ton accès pour le moment
          : mets à jour ton moyen de paiement avec le lien reçu par e-mail de
          Stripe, ou contacte ton accompagnant. Sans régularisation, ton accès
          reviendra au niveau « fiche ».
        </p>
      )}
      {!athlete && trial}
      {subscribe}
      {guideCard}
      {superNext}
      {bkCard}
      {superAcc}
      {help}
      {supervised && (
        <h3 style={{ marginTop: 16 }}>Avec mes athlètes</h3>
      )}
      {supervised && p.full && p.coachs ? (
        <CoachPicker
          coachs={p.coachs}
          current={p.coachCur || ""}
          sports={p.sports}
          onChange={p.onChange}
        />
      ) : null}
      {supervised && p.full && p.sends ? (
        <Sends
          sends={p.sends}
          received={p.received || ""}
          onChange={p.onChange}
        />
      ) : null}
      {!cs && !(supervised && p.full && p.coachs) && (
        <div className="card sup-sport" style={{ marginBottom: 12 }}>
          {athlete ? (
            sport
          ) : (
            <div className="grid g2">
              <div>{sport}</div>
              {p.full && (
                <div>
                  <label className="q" htmlFor="sp-nom">
                    Repère de l’athlète
                  </label>
                  <input
                    type="text"
                    id="sp-nom"
                    maxLength={40}
                    autoComplete="off"
                    value={p.name}
                    placeholder="initiales ou numéro, jamais le nom"
                    onChange={(e) => {
                      e.stopPropagation();
                      change("name", e.target.value);
                    }}
                  />
                </div>
              )}
            </div>
          )}
          <p className="tm-hint" style={{ margin: "8px 0 0" }}>
            {athlete
              ? "Les formulations et les parcours s’adaptent à ton sport."
              : "Les formulations s’adaptent au sport. Ce choix sert pour la fiche vierge et la prochaine passation ; chaque passation garde son propre sport, que tu peux changer dans sa ligne."}
          </p>
        </div>
      )}
      {athlete && p.sport && (
        <>
          <div className="card" style={{ marginBottom: 12 }}>
            <h3>Mon mois</h3>
            <NextMeetings m={p.month} onChange={p.onChange} />
            {p.month.note && (
              <p style={{ margin: "6px 0", whiteSpace: "pre-line" }}>
                {p.month.note}
              </p>
            )}
            {p.month.tests.length ? (
              <>
                <div
                  style={{
                    fontSize: 13,
                    color: "var(--muted)",
                    margin: "8px 0 2px",
                  }}
                >
                  À faire avant le bilan
                </div>
                {p.month.tests.map((test) => {
                  const base =
                    "#/t/" +
                    test.id +
                    "/" +
                    encodeURIComponent(test.session || "");
                  return (
                    <div className="tm-row sup-month" key={test.id}>
                      <span>
                        {test.title}{" "}
                        <span className="tm-mut">· {test.state}</span>
                      </span>
                      <div className="actions">
                        {test.session ? (
                          <>
                            <a
                              className="sec tm-mini"
                              href={
                                base +
                                (test.complete ? "/resultat" : "/reprendre")
                              }
                            >
                              {test.complete ? "Consulter" : "Reprendre"}
                            </a>
                            {test.complete && (
                              <a className="sec tm-mini" href={base}>
                                Modifier les réponses
                              </a>
                            )}
                          </>
                        ) : (
                          <button
                            type="button"
                            className="act tm-mini"
                            data-new={test.id}
                          >
                            Commencer
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </>
            ) : (
              <p className="tm-mut" style={{ margin: "6px 0 0" }}>
                Aucun nouvel outil ce mois-ci. Tes tests déjà ouverts restent
                disponibles plus bas.
              </p>
            )}
          </div>
          {trial}
          <Courses courses={p.courses} />
        </>
      )}
      {(cs || p.sport) &&
        (p.restricted && !p.testCount && !cs ? (
          <p>
            {athlete
              ? "Aucun test n’est encore ouvert pour ton accès."
              : "Aucun test n’est encore autorisé pour ton accès. Contacte ton accompagnateur."}
          </p>
        ) : (
          <div id="sup-react-catalogue" />
        ))}
      {tools}
      {superAth}
      {superSet}
      {cs && p.restricted && (
        <p className="tm-hint">
          D’autres outils seront débloqués au fil de ton accompagnement.
        </p>
      )}
    </div>
  );
}

/* 5.12.159 : une page par menu dans l'espace des coachs (tableau de bord, mes athlètes, tests, le terrain, outils, mon suivi) */
type Parts = {
  subscribe: ReactNode;
  trial: ReactNode;
  guideCard: ReactNode;
  superNext: ReactNode;
  bkCard: ReactNode;
  help: ReactNode;
  sport: ReactNode;
  change: (key: string, value: string) => void;
  tools: Record<string, ReactNode>;
};
function Tile({ href, title, text, n }: { href: string; title: string; text: string; n?: number }) {
  return (
    <a className="sup-tool sup-dash-t" href={href}>
      <b>
        {title}
        {n ? <span className="sn-badge">{n}</span> : null}
      </b>
      <span>{text}</span>
    </a>
  );
}
function coachView(p: LandingProps, view: string, x: Parts) {
  const cs = p.offer === "coachsport",
    supervised = !cs,
    d = p.dash,
    T = x.tools;
  const head = (title: string, lead: string) => (
    <>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </>
  );
  const wrap = (node: ReactNode) => (
    <div data-react-portal="coach-landing" data-view={view}>
      {node}
    </div>
  );
  if (view === "home" || view === "abonnement") {
    const pay = p.paymentFailed && (
      <p className="box warn" role="alert">
        Ton dernier paiement a été refusé. Tu gardes ton accès pour le moment :
        mets à jour ton moyen de paiement avec le lien reçu par e-mail de
        Stripe, ou contacte ton accompagnant. Sans régularisation, ton accès
        reviendra au niveau « fiche ».
      </p>
    );
    const lock = view === "abonnement" && !p.full && (
      <p className="box" role="status">
        Ce menu est réservé à l’accès complet : saisie des réponses, synthèse,
        envoi des tests à tes athlètes, suivi entre les séances.
        {p.canPay ? " Tu peux t’abonner ci-dessous." : " Pour l’ouvrir, contacte ton accompagnateur."}
      </p>
    );
    const tiles = (
      <section className="sup-tools-wrap" aria-label="En un coup d’œil">
        <h3>En un coup d’œil</h3>
        <div className="sup-tools">
          {supervised && p.full && d && (
            <Tile
              href="#/athletes"
              title="Mes athlètes"
              text={
                d.athletes
                  ? d.athletes + " athlète" + (d.athletes > 1 ? "s" : "") + (d.cur ? " · en cours : " + d.cur.rep : "")
                  : "Ajoute ton premier athlète : un repère, jamais un nom."
              }
            />
          )}
          <Tile
            href="#/tests"
            title="Tests"
            text={
              p.full
                ? cs
                  ? "Ton parcours et tous tes questionnaires."
                  : "Saisir, envoyer par lien ou imprimer un test."
                : "Imprimer la fiche vierge d’un test pour ton athlète."
            }
          />
          {p.full && d && d.terrain && (
            <Tile
              href="#/terrain"
              title="Le terrain"
              n={d.signals}
              text={
                (d.pending
                  ? d.pending + " test" + (d.pending > 1 ? "s" : "") + " envoyé" + (d.pending > 1 ? "s" : "") + " en attente"
                  : "Tests envoyés, carnets et point du jour") +
                (d.signals ? " · " + d.signals + " point" + (d.signals > 1 ? "s" : "") + " du jour à regarder" : "")
              }
            />
          )}
          <Tile
            href="#/suivi"
            title="Mon suivi"
            text={
              supervised
                ? p.skSent
                  ? "Ta trame, tes problématiques et les documents de ton accompagnant."
                  : "Commence par ta trame de départ."
                : "Ton portrait, tes débriefs et ta fiche du moment."
            }
          />
        </div>
      </section>
    );
    return wrap(
      <>
        {head("Tableau de bord", p.full ? "Ce qui t’attend aujourd’hui, et un accès direct à chaque menu." : "Ton espace au niveau « fiche » : imprime les fiches vierges des tests pour tes athlètes.")}
        {pay}
        {lock}
        {p.received && (
          <p className="box" role="status">
            {p.received} <a href="#/terrain">Ouvrir le terrain</a>
          </p>
        )}
        {view === "abonnement" && <div id="sup-certs" />}
        {x.trial}
        {x.subscribe}
        {x.guideCard}
        {x.superNext}
        {x.bkCard}
        {tiles}
        {x.help}
      </>,
    );
  }
  if (view === "athletes")
    return wrap(
      <>
        {head("Mes athlètes", "Choisis l’athlète avec qui tu travailles : les tests, l’envoi par lien et le terrain s’ouvrent pour lui. Un repère (initiales ou numéro), jamais le nom.")}
        {p.coachs && (
          <CoachPicker coachs={p.coachs} current={p.coachCur || ""} sports={p.sports} onChange={p.onChange} />
        )}
        {d && d.cur && <div id="sup-online" />}
        {d && d.cur && <div id="sup-af" />}
        {d && d.cur && (
          <div className="actions sup-ath-go">
            <a className="act" href="#/tests">
              Ses tests
            </a>
            <a className="sec" href="#/terrain">
              Son terrain
            </a>
          </div>
        )}
      </>,
    );
  if (view === "tests") {
    const who =
      supervised && p.full && p.coachs ? (
        <div className="card sup-sport sup-who">
          {d && d.cur ? (
            <p>
              Athlète : <b>{d.cur.rep}</b>
              {d.cur.label ? <span className="tm-mut"> · {d.cur.label}</span> : null}{" "}
              <a className="sec tm-mini" href="#/athletes">
                Changer
              </a>
            </p>
          ) : (
            <p>
              Choisis d’abord un athlète.{" "}
              <a className="act tm-mini" href="#/athletes">
                Mes athlètes
              </a>
            </p>
          )}
        </div>
      ) : !cs ? (
        <div className="card sup-sport">
          {x.sport}
          <p className="tm-hint" style={{ margin: "8px 0 0" }}>
            Les formulations s’adaptent au sport. Ce choix sert pour la fiche vierge.
          </p>
        </div>
      ) : null;
    return wrap(
      <>
        {head("Tests", cs ? "Les questionnaires de ton parcours. Chacun donne un compte rendu avec des exercices." : p.full ? "Ouvre un test : saisis les réponses, envoie-le par lien à ton athlète ou imprime sa fiche vierge." : "Choisis le sport, puis imprime la fiche vierge d’un test à remettre à ton athlète.")}
        {who}
        {supervised && p.full && p.coachs && !(d && d.cur) ? null : p.restricted && !p.testCount && !cs ? (
          <p>Aucun test n’est encore autorisé pour ton accès. Contacte ton accompagnateur.</p>
        ) : (
          <div id="sup-react-catalogue" />
        )}
        {cs && p.restricted && (
          <p className="tm-hint">D’autres outils seront débloqués au fil de ton accompagnement.</p>
        )}
      </>,
    );
  }
  if (view === "terrain")
    return wrap(
      <>
        {head("Le terrain", "Ce qui se passe chez tes athlètes : les tests envoyés, le carnet de la semaine et le point du jour.")}
        {supervised && p.sends ? <Sends sends={p.sends} received={p.received || ""} onChange={p.onChange} /> : null}
      </>,
    );
  if (view === "boite")
    return wrap(
      <>
        {head("Outils", "Des fiches courtes et des exercices à faire avec tes athlètes.")}
        <section className="sup-tools-wrap">
          <div className="sup-tools">
            {T.tBox}
            {T.tResp}
          </div>
        </section>
      </>,
    );
  return wrap(
    <>
      {head("Mon suivi", supervised ? "Ton travail avec ton accompagnant : ta trame, tes problématiques, ses retours." : "Ton parcours de coach : ton portrait, tes débriefs, ta fiche du moment.")}
      {x.superNext}
      <section className="sup-tools-wrap">
        <div className="sup-tools">
          {T.tTrame}
          {T.tDocs}
          {T.tPortrait}
          {T.tPratique}
          {T.tDebSuper}
          {T.tCsDeb}
          {T.tMois}
          {T.tPhoto}
        </div>
      </section>
      {x.bkCard}
    </>,
  );
}
