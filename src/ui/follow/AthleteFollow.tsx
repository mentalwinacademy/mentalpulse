/* Suivi à distance d'un athlète suivi, dans son dossier (5.12.74 ; 5.12.80 : « À faire maintenant »).
   Darius envoie un test à la fois, plusieurs carnets et plusieurs exercices (recherche par mot) ;
   il voit ce qui est reçu ou fait. Prochain bilan et message du mois. La gestion du compte (lien,
   paiement, suspension, durée) reste sur la page « Accès et abonnements ». Actions : attributs
   data-af, gérées par portals/administration/legacy/practitioner-access.js. */
import { useState } from "react";
import type { ReactNode } from "react";
import { Bande } from "./Bande";

type Cand = { id: string; label: string; sub: string; group: string };
type Todo = {
  test: { id: string; label: string; sent: string; got: string } | null;
  carnets: { id: string; label: string; sent: string; got: string; n: number; band: string; r7: number; r28: number }[];
  exos: { id: string; label: string; kind: string; sent: string; got: string; n: number; img?: string; g: number; band: string; r7: number; e7: number; r28: number }[];
  add: string;
  cands: Cand[] | null;
  who: string;
  maxC: boolean;
  maxX: boolean;
  noCar?: boolean;
  noRet?: boolean;
};

function norm(x: string) {
  return x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function Picker({ add, cands }: { add: string; cands: Cand[] }) {
  const [q, setQ] = useState("");
  const words = norm(q).split(/\s+/).filter(Boolean);
  const list = cands.filter((c) => {
    const t = norm(c.label + " " + c.sub + " " + c.group);
    return words.every((w) => t.includes(w));
  });
  const groups: { g: string; items: Cand[] }[] = [];
  list.forEach((c) => {
    let e = groups.find((x) => x.g === c.group);
    if (!e) groups.push((e = { g: c.group, items: [] }));
    e.items.push(c);
  });
  const what = add === "test" ? "un test" : add === "carnet" ? "un carnet" : "un exercice";
  return (
    <div className="card" style={{ margin: "8px 0 12px", padding: 10 }}>
      <label className="q" htmlFor="af-q">
        Choisir {what}
      </label>
      <input
        type="search"
        id="af-q"
        autoComplete="off"
        placeholder="Chercher par mot (confiance, sommeil, respiration…)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        style={{ width: "100%" }}
      />
      <div style={{ maxHeight: 360, overflowY: "auto", marginTop: 8 }}>
        {groups.map((g) => (
          <div key={g.g}>
            {groups.length > 1 || add === "exo" ? (
              <p className="tm-mut" style={{ margin: "8px 0 4px", fontWeight: 600 }}>
                {g.g} ({g.items.length})
              </p>
            ) : null}
            {g.items.slice(0, q ? 60 : add === "exo" ? 12 : 60).map((c) => (
              <div className="tm-row" key={c.id} style={{ alignItems: "center", gap: 8 }}>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b>{c.label}</b>
                  {c.sub ? <span className="tm-mut"> · {c.sub}</span> : null}
                </span>
                <button type="button" className="act tm-mini" data-af="pick" data-id={c.id}>
                  Envoyer
                </button>
              </div>
            ))}
            {!q && add === "exo" && g.items.length > 12 ? (
              <p className="tm-hint" style={{ margin: "4px 0" }}>
                {g.items.length - 12} autres : cherche par mot.
              </p>
            ) : null}
          </div>
        ))}
        {!list.length && <p className="tm-mut">Rien ne correspond à cette recherche.</p>}
      </div>
      <div className="actions" style={{ marginTop: 8 }}>
        <button type="button" className="sec" data-af="close">
          Fermer
        </button>
      </div>
    </div>
  );
}


function Line({ main, sub, children }: { main: string; sub: string; children?: ReactNode }) {
  return (
    <div className="tm-row" style={{ alignItems: "center", gap: 8 }}>
      <span style={{ flex: 1, minWidth: 0 }}>
        <b>{main}</b> <span className="tm-mut">· {sub}</span>
      </span>
      <div className="actions">{children}</div>
    </div>
  );
}

function TodoBlock({ t, busy }: { t: Todo; busy: boolean }) {
  return (
    <div style={{ margin: "0 0 12px" }}>
      <p className="q" style={{ margin: "0 0 4px" }}>
        À faire maintenant (vu par {t.who})
      </p>
      <p className="tm-mut" style={{ margin: "0 0 6px" }}>
        Test (un à la fois)
      </p>
      {t.test ? (
        <Line main={t.test.label} sub={"envoyé le " + t.test.sent + (t.noRet ? "" : " · " + (t.test.got ? "réponses reçues le " + t.test.got : "en attente"))}>
          <button type="button" className="sec tm-mini" data-af="rmt" disabled={busy}>
            Retirer
          </button>
        </Line>
      ) : (
        <p style={{ margin: "0 0 4px" }}>Aucun test en cours.</p>
      )}
      <div className="actions" style={{ margin: "4px 0 8px" }}>
        <button type="button" className="sec" data-af="add" data-what="test" disabled={busy}>
          {t.test ? (t.test.got ? "Envoyer le test suivant" : "Changer de test") : "Envoyer un test"}
        </button>
      </div>
      {t.add === "test" && t.cands && <Picker add="test" cands={t.cands} key="test" />}

      {!t.noCar && (
        <>
      <p className="tm-mut" style={{ margin: "8px 0 6px" }}>
        Carnets de suivi
      </p>
      {t.carnets.length ? (
        t.carnets.map((c) => (
          <div key={c.id}>
          <Line main={c.label} sub={"envoyé le " + c.sent + " · " + (c.got ? "dernières notes le " + c.got : "pas encore de notes")}>
            {c.n > 0 && (
              <button type="button" className="sec tm-mini" data-af="seec" data-id={c.id}>
                Voir ({c.n})
              </button>
            )}
            <button type="button" className="sec tm-mini" data-af="rmc" data-id={c.id} disabled={busy}>
              Retirer
            </button>
          </Line>
          <Bande band={c.band} text={c.r28 + " jour" + (c.r28 > 1 ? "s" : "") + " rempli" + (c.r28 > 1 ? "s" : "") + " sur 28 · " + c.r7 + " sur les 7 derniers"} />
          </div>
        ))
      ) : (
        <p style={{ margin: "0 0 4px" }}>Aucun carnet en cours.</p>
      )}
      <div className="actions" style={{ margin: "4px 0 8px" }}>
        <button type="button" className="sec" data-af="add" data-what="carnet" disabled={busy || t.maxC}>
          Ajouter un carnet
        </button>
      </div>
      {t.add === "carnet" && t.cands && <Picker add="carnet" cands={t.cands} key="carnet" />}
        </>
      )}

      <p className="tm-mut" style={{ margin: "8px 0 6px" }}>
        Exercices
      </p>
      {t.exos.length ? (
        t.exos.map((x) => (
          <div key={x.id}>
          <Line main={x.label} sub={x.kind + " · envoyé le " + x.sent + (t.noRet ? "" : " · " + (x.n ? "fait " + x.n + " fois, dernière le " + x.got : "pas encore fait") + (x.img ? " · " + x.img : ""))}>
            <select data-af-freq={x.id} defaultValue={String(x.g)} aria-label={"Fréquence attendue : " + x.label} disabled={busy} style={{ minWidth: 120 }}>
              <option value="7">Chaque jour</option>
              <option value="5">5 par semaine</option>
              <option value="4">4 par semaine</option>
              <option value="3">3 par semaine</option>
              <option value="2">2 par semaine</option>
              <option value="1">1 par semaine</option>
            </select>
            <button type="button" className="sec tm-mini" data-af="rmx" data-id={x.id} disabled={busy}>
              Retirer
            </button>
          </Line>
          {!t.noRet && <Bande band={x.band} text={x.r28 + " jour" + (x.r28 > 1 ? "s" : "") + " fait" + (x.r28 > 1 ? "s" : "") + " sur 28 · 7 derniers jours : " + x.r7 + " sur " + x.e7 + " attendu" + (x.e7 > 1 ? "s" : "")} />}
          </div>
        ))
      ) : (
        <p style={{ margin: "0 0 4px" }}>Aucun exercice en cours.</p>
      )}
      <div className="actions" style={{ margin: "4px 0 8px" }}>
        <button type="button" className="sec" data-af="add" data-what="exo" disabled={busy || t.maxX}>
          Ajouter un exercice
        </button>
      </div>
      {t.add === "exo" && t.cands && <Picker add="exo" cands={t.cands} key="exo" />}
    </div>
  );
}


type Docs = {
  busy: boolean;
  mode: string;
  err: string;
  hasKey: boolean;
  vault?: string;
  noCr?: boolean;
  items: { s: string; title: string; kind: string; pdf: boolean; date: string }[] | null;
  crs: { id: string; label: string }[];
};

function DocsBlock({ d, who }: { d: Docs; who: string }) {
  const kinds = (id: string) => (
    <select id={id} defaultValue="bilan" style={{ maxWidth: 260 }}>
      <option value="bilan">Bilan</option>
      <option value="cr">Compte rendu de séance</option>
      <option value="doc">Autre document</option>
    </select>
  );
  return (
    <div style={{ margin: "0 0 12px" }}>
      <p className="q" style={{ margin: "0 0 4px" }}>
        Documents pour {who} (à lire et à télécharger dans son espace)
      </p>
      {d.err && <p className="tm-mut">{d.err}</p>}
      {!d.hasKey && (
        <p className="tm-mut">
          Les documents de {who} ne sont pas encore disponibles sur cet appareil. Saisis ton mot de passe de synchronisation pour les retrouver.
        </p>
      )}
      {!d.hasKey && (
        <div className="card" style={{ margin: "0 0 12px", padding: 10 }}>
          {d.vault === "nosec" && (
            <>
              <label className="q" htmlFor="ad-vsec">
                Secret administrateur
              </label>
              <input type="password" id="ad-vsec" autoComplete="off" style={{ width: "100%" }} />
            </>
          )}
          <label className="q" htmlFor="ad-vpw">
            Mot de passe de synchronisation
          </label>
          <input type="password" id="ad-vpw" autoComplete="off" style={{ width: "100%" }} />
          <div className="actions" style={{ marginTop: 8 }}>
            <button type="button" className="act" data-ad="vsync" disabled={d.busy}>
              Retrouver mes éléments
            </button>
          </div>
        </div>
      )}
      {d.items === null ? (
        <p className="tm-mut">Chargement…</p>
      ) : d.items.length ? (
        d.items.map((x) => (
          <div className="tm-row" key={x.s} style={{ alignItems: "center", gap: 8 }}>
            <span style={{ flex: 1, minWidth: 0 }}>
              <b>{x.title}</b>{" "}
              <span className="tm-mut">
                · {x.kind}
                {x.pdf ? " (PDF)" : ""} · déposé le {x.date}
              </span>
            </span>
            <div className="actions">
              <button type="button" className="sec tm-mini" data-ad="open" data-s={x.s} disabled={d.busy}>
                Ouvrir
              </button>
              <button type="button" className="sec tm-mini" data-ad="del" data-s={x.s} disabled={d.busy}>
                Supprimer
              </button>
            </div>
          </div>
        ))
      ) : (
        <p style={{ margin: "0 0 4px" }}>Aucun document déposé.</p>
      )}
      {d.hasKey && (
        <div className="actions" style={{ margin: "4px 0 8px" }}>
          <button type="button" className="sec" data-ad="mode" data-m="write" disabled={d.busy}>
            Écrire un bilan
          </button>
          <button type="button" className="sec" data-ad="mode" data-m="file" disabled={d.busy}>
            Déposer un fichier
          </button>
          {!d.noCr && (
            <button type="button" className="sec" data-ad="mode" data-m="cr" disabled={d.busy}>
              Compte rendu d’une séance
            </button>
          )}
        </div>
      )}
      {d.mode === "write" && (
        <div className="card" style={{ margin: "8px 0 12px", padding: 10 }} key="write">
          <label className="q" htmlFor="ad-wt">
            Titre
          </label>
          <input type="text" id="ad-wt" maxLength={120} placeholder="Bilan du mois de novembre" style={{ width: "100%" }} />
          <label className="q" htmlFor="ad-wk">
            Type
          </label>
          {kinds("ad-wk")}
          <label className="q" htmlFor="ad-wx">
            Texte (un paragraphe par ligne vide)
          </label>
          <textarea id="ad-wx" rows={8} maxLength={20000} style={{ width: "100%" }} />
          <div className="actions" style={{ marginTop: 8 }}>
            <button type="button" className="act" data-ad="write" disabled={d.busy}>
              Déposer dans son espace
            </button>
          </div>
        </div>
      )}
      {d.mode === "file" && (
        <div className="card" style={{ margin: "8px 0 12px", padding: 10 }} key="file">
          <label className="q" htmlFor="ad-file">
            Fichier HTML ou PDF (500 Ko maximum)
          </label>
          <input type="file" id="ad-file" accept=".html,.htm,.pdf,text/html,application/pdf" />
          <label className="q" htmlFor="ad-kind">
            Type
          </label>
          {kinds("ad-kind")}
          <label className="q" htmlFor="ad-title">
            Titre (facultatif : sinon celui du fichier)
          </label>
          <input type="text" id="ad-title" maxLength={120} style={{ width: "100%" }} />
          <div className="actions" style={{ marginTop: 8 }}>
            <button type="button" className="act" data-ad="file" disabled={d.busy}>
              Déposer dans son espace
            </button>
          </div>
        </div>
      )}
      {d.mode === "cr" && (
        <div className="card" style={{ margin: "8px 0 12px", padding: 10 }} key="cr">
          {d.crs.length ? (
            d.crs.map((c) => (
              <div className="tm-row" key={c.id} style={{ alignItems: "center", gap: 8 }}>
                <span style={{ flex: 1, minWidth: 0 }}>{c.label}</span>
                <button type="button" className="act tm-mini" data-ad="cr" data-id={c.id} data-label={c.label} disabled={d.busy}>
                  Déposer
                </button>
              </div>
            ))
          ) : (
            <p className="tm-mut" style={{ margin: 0 }}>
              Aucune séance de ce dossier n’a de compte rendu chargé (centre « Séance », clôture). Tu peux aussi déposer le fichier directement.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

type Compet =
  | { on: false; multi?: boolean; dw?: number }
  | {
      on: true;
      n?: number;
      date: string;
      j: number;
      w: number;
      next: string | null;
      steps: {
        id: string;
        label: string;
        title: string;
        se: string;
        tools: { id: string; label: string; canSend?: boolean; sent?: string; got?: string }[];
        gets: string[];
        state: "sent" | "skip" | "ready" | "later";
        at: string;
      }[];
    };

type Carte = {
  on: boolean;
  team?: string;
  wait?: boolean;
  text?: string;
  src?: string;
  tier?: string;
  color?: string;
  since?: string;
  html?: string;
};

/* Carte de la semaine (5.12.102) : une carte de la pioche de Senseï chaque lundi dans son espace, calculée sur son appareil ; ici, la carte de la semaine telle qu'il la voit. */
function CarteBlock({ c, who, busy }: { c: Carte; who: string; busy: boolean }) {
  return (
    <section style={{ margin: "0 0 12px" }} aria-label="Carte de la semaine">
      <h4 style={{ margin: "0 0 6px" }}>Carte de la semaine</h4>
      {c.on ? (
        <>
          <p className="tm-mut" style={{ margin: "0 0 6px" }}>
            Active depuis le {c.since}. {c.team ? "Même carte pour tout le groupe « " + c.team + " »." : ""}
          </p>
          {c.html && <div style={{ maxWidth: 420 }} dangerouslySetInnerHTML={{ __html: c.html }} />}
          {c.wait && <p className="tm-mut">La première carte arrive lundi.</p>}
          <button type="button" className="sec tm-mini" data-af="cwoff" disabled={busy}>
            Arrêter les cartes
          </button>
        </>
      ) : (
        <>
          <p className="tm-mut" style={{ margin: "0 0 6px" }}>
            {who} reçoit chaque lundi une carte tirée au hasard, qu’il peut garder (5 au plus) ou partager.
            {c.team ? " Même carte pour tout le groupe « " + c.team + " »." : ""}
          </p>
          <button type="button" className="sec" data-af="cwon" disabled={busy}>
            Activer la carte de la semaine
          </button>
        </>
      )}
    </section>
  );
}

/* Point du jour (5.12.151, suivi entre les séances, lot 1) : réglage et lecture. Les réponses viennent de la copie automatique chiffrée
   de son espace, lue et déchiffrée ici (le serveur ne peut pas la lire). Actions : attributs data-pdjp, gérées par practitioner-access.js. */
type Pdj = {
  habits: string[];
  targets: { k: string; t: string; n: number }[];
  mots: string;
  on: boolean;
  edit: boolean;
  f: string;
  q: string[];
  s: string[];
  freq: { id: string; label: string }[];
  lib: { id: string; n: string; q: string; min: boolean }[];
  summary: string;
  lite?: boolean;
  data: {
    state: string;
    note: string;
    dots: string;
    sig: { text: string; type: number; state: string }[];
    learn: string;
    team: { name: string; n: number; few: boolean; wait: number; rows: { id: string; n: string; mean: string; html: string }[]; sig: { name: string; text: string }[] } | null;
    prog: { habits: string[]; exos: { t: string; st: number; label: string; detail: string }[]; best: string[]; moments: string[] };
    since?: { from: string; fromSeance: boolean; sentence: string; words: { d: string; m: string }[]; got: string[]; noted: string[]; decide: string; decideShown: string; decideAt: string };
    rate7: string;
    rate28: string;
    rows: { id: string; n: string; anchors: string; last: string; html: string; sens: boolean }[];
    words: { d: string; m: string }[];
  } | null;
};
function PdjBlock({ p, who, busy }: { p: Pdj; who: string; busy: boolean }) {
  if (p.edit)
    return (
      <section style={{ margin: "0 0 12px" }} aria-label="Réglage du point du jour" id="pdj-set">
        <h4 style={{ margin: "0 0 6px" }}>Point du jour : réglage</h4>
        <fieldset style={{ border: 0, padding: 0, margin: "0 0 10px" }}>
          <legend className="q">Fréquence</legend>
          {p.freq.map((f) => (
            <label key={f.id} style={{ display: "block", margin: "4px 0" }}>
              <input type="radio" name="pdj-f" value={f.id} defaultChecked={p.f === f.id} /> {f.label}
            </label>
          ))}
        </fieldset>
        <fieldset style={{ border: 0, padding: 0, margin: "0 0 10px" }}>
          <legend className="q">Questions (6 au plus), de 0 à 10</legend>
          {p.lib.map((it) => (
            <div key={it.id} style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", alignItems: "baseline", margin: "4px 0" }}>
              <label style={{ minWidth: 220 }}>
                <input type="checkbox" data-pdj-q={it.id} defaultChecked={p.q.includes(it.id)} /> <b>{it.n}</b> <span className="tm-mut">« {it.q} »</span>
                {it.min ? <span className="tm-mut"> (pas pour un mineur)</span> : null}
              </label>
              <label className="tm-mut" style={{ fontSize: ".85rem" }}>
                <input type="checkbox" data-pdj-s={it.id} defaultChecked={p.s.includes(it.id)} /> sensible (jamais dans ses courbes)
              </label>
            </div>
          ))}
        </fieldset>
        <fieldset style={{ border: 0, padding: 0, margin: "0 0 10px" }}>
          <legend className="q">Habitudes à cocher dans son point (3 au plus, facultatif)</legend>
          {p.habits.map((h, i) => (
            <input key={i} type="text" data-pdj-h={i} maxLength={80} defaultValue={h} placeholder={i === 0 ? "Ex. : ma routine avant l’entraînement" : ""} aria-label={"Habitude " + (i + 1)} style={{ display: "block", width: "100%", margin: "4px 0" }} />
          ))}
        </fieldset>
        {p.targets.length ? (
          <fieldset style={{ border: 0, padding: 0, margin: "0 0 10px" }}>
            <legend className="q">Objectif de la semaine pour ses exercices (nombre de fois, vide = aucun)</legend>
            {p.targets.map((x) => (
              <label key={x.k} style={{ display: "flex", gap: 8, alignItems: "center", margin: "4px 0" }}>
                <input type="number" min={1} max={14} data-pdj-w={x.k} defaultValue={x.n || ""} style={{ width: 70 }} /> {x.t}
              </label>
            ))}
          </fieldset>
        ) : null}
        <p className="tm-mut" style={{ margin: "0 0 8px" }}>
          {who} voit les courbes de ses réponses, sans analyse ni repère, sans les questions sensibles ni sa ligne libre. Sous chaque point : « Ce point n’est pas lu en temps réel. En cas de détresse : 3114 ; en urgence : 15 ou 112. »
        </p>
        <div className="actions">
          <button type="button" className="act" data-pdjp="save" disabled={busy}>
            {p.on ? "Enregistrer" : "Activer le point du jour"}
          </button>
          <button type="button" className="sec" data-pdjp="cancel">
            Annuler
          </button>
        </div>
      </section>
    );
  if (!p.on)
    return (
      <section style={{ margin: "0 0 12px" }} aria-label="Point du jour">
        <h4 style={{ margin: "0 0 6px" }}>Point du jour</h4>
        <p className="tm-mut" style={{ margin: "0 0 6px" }}>
          Six questions de 0 à 10 et un mot, en 30 secondes, les jours que tu choisis. Tu suis les courbes ici ; {who} ne voit que les siennes, sans analyse.
        </p>
        <button type="button" className="sec" data-pdjp="edit" disabled={busy}>
          Activer le point du jour
        </button>
      </section>
    );
  const d = p.data;
  return (
    <section style={{ margin: "0 0 12px" }} aria-label="Point du jour">
      <h4 style={{ margin: "0 0 6px", display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
        <span>Point du jour</span>
        <span className="tm-mut" style={{ fontWeight: 400, fontSize: ".85rem" }}>{p.summary}</span>
      </h4>
      {!d || d.state === "loading" ? (
        <p className="tm-mut">Lecture de ses réponses…</p>
      ) : d.state !== "ok" ? (
        <p className="tm-mut">{d.note}</p>
      ) : (
        <>
          <p style={{ margin: "0 0 6px" }}>
            Remplissage : <b>{d.rate7}</b> sur 7 jours · <b>{d.rate28}</b> sur 28 jours
            <span className="tm-mut"> · {d.note}</span>
          </p>
          {d.since && (
          <div className="pdj-since" style={{ margin: "8px 0", padding: "8px 10px", border: "1px solid var(--line, #cfd6de)", borderRadius: 10 }} aria-label="Depuis la dernière séance">
            <b>{d.since.fromSeance ? "Depuis la dernière séance (" + d.since.from + ")" : "Depuis la mise en route (" + d.since.from + ")"}</b>
            <p style={{ margin: "4px 0" }}>{d.since.sentence}</p>
            {d.since.words.length ? (
              <ul className="pdj-words">
                {d.since.words.map((w, i) => (
                  <li key={i}>
                    <small>{w.d}</small>« {w.m} »
                  </li>
                ))}
              </ul>
            ) : null}
            {d.since.got.length ? <p className="tm-mut" style={{ margin: "4px 0" }}>Reçu sur la période : {d.since.got.join(", ")}</p> : null}
            {d.since.noted.length ? <p className="tm-mut" style={{ margin: "4px 0" }}>Signaux traités : {d.since.noted.join(" ; ")}</p> : null}
            {d.since.decide ? (
              <div style={{ margin: "6px 0" }}>
                <span className="tm-mut">Ce qu’on a décidé : </span>
                <span style={{ whiteSpace: "pre-wrap" }}>{d.since.decide}</span>
                <div className="actions" style={{ margin: "4px 0 0" }}>
                  {d.since.decideShown === d.since.decide.trim().slice(0, 400) ? (
                    <>
                      <span className="tm-mut">Montré en tête de son point du jour.</span>
                      <button type="button" className="sec tm-mini" data-pdjp="dchide" disabled={busy}>
                        Retirer de son point du jour
                      </button>
                    </>
                  ) : (
                    <button type="button" className="sec tm-mini" data-pdjp="dcshow" disabled={busy}>
                      Le montrer en tête de son point du jour
                    </button>
                  )}
                </div>
              </div>
            ) : d.since.fromSeance ? (
              <p className="tm-mut" style={{ margin: "4px 0" }}>« Ce qu’on a décidé » : à remplir dans la clôture de la séance.</p>
            ) : null}
            {!p.lite && (
              <button type="button" className="sec tm-mini" data-pdjp="skills">
                Copier pour mes skills
              </button>
            )}
          </div>
          )}
          <div aria-label="Ses 28 derniers jours" dangerouslySetInnerHTML={{ __html: d.dots }} />
          {d.sig.length ? (
            <div style={{ margin: "6px 0" }} aria-label="Signaux">
              <b>Signaux</b>
              <ul style={{ margin: "4px 0", paddingLeft: 18 }}>
                {d.sig.map((x, i) => (
                  <li key={i} style={x.type === 1 ? { fontWeight: 600 } : undefined}>
                    {x.text}
                    {x.state ? <span className="tm-mut"> · {x.state}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="tm-mut" style={{ margin: "6px 0" }}>Aucun signal.</p>
          )}
          {d.learn ? <p className="tm-mut" style={{ margin: "0 0 6px", fontSize: ".85rem" }}>{d.learn}</p> : null}
          {d.prog.habits.length || d.prog.exos.length ? (
            <details style={{ margin: "6px 0" }} open>
              <summary>Ses progrès</summary>
              {d.prog.habits.length ? (
                <ul style={{ margin: "4px 0", paddingLeft: 18 }}>
                  {d.prog.habits.map((x, i) => (
                    <li key={i}>{x}</li>
                  ))}
                </ul>
              ) : null}
              {d.prog.exos.map((x, i) => (
                <div key={i} style={{ margin: "6px 0" }}>
                  <span className="pdj-st" aria-hidden="true">
                    {[1, 2, 3].map((n) => (
                      <i key={n} className={n <= x.st ? "on" : ""} />
                    ))}
                  </span>
                  <b>{x.t}</b> · {x.label}
                  <br />
                  <small className="tm-mut">{x.detail}</small>
                </div>
              ))}
              {d.prog.best.length ? (
                <p style={{ margin: "6px 0" }}>
                  <span className="tm-mut">Ses outils qui marchent le mieux (il les voit aussi dans « Mes progrès ») : </span>
                  {d.prog.best.join(" ; ")}
                </p>
              ) : null}
              {d.prog.moments.length ? (
                <>
                  <p className="tm-mut" style={{ margin: "6px 0 2px" }}>Ses vrais moments</p>
                  <ul style={{ margin: 0, paddingLeft: 18 }}>
                    {d.prog.moments.map((x, i) => (
                      <li key={i}>{x}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </details>
          ) : null}
          {d.rows.map((r) => (
            <div className="pdj-row" key={r.id}>
              <h4>
                <span>
                  {r.n}
                  {r.sens ? <span className="tm-mut" style={{ fontWeight: 400 }}> (sensible)</span> : null}
                </span>
                <small>
                  {r.last} · {r.anchors}
                </small>
              </h4>
              <div dangerouslySetInnerHTML={{ __html: r.html }} />
            </div>
          ))}
          {d.words.length ? (
            <details style={{ margin: "6px 0" }} open>
              <summary>Ses mots ({d.words.length})</summary>
              <ul className="pdj-words">
                {d.words.map((w, i) => (
                  <li key={i}>
                    <small>{w.d}</small>« {w.m} »
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
        </>
      )}
      {d && d.state === "ok" && d.team ? (
        <details style={{ margin: "6px 0" }}>
          <summary>Vue d’équipe « {d.team.name} »</summary>
          {d.team.few ? (
            <p className="tm-mut">{d.team.n} athlète{d.team.n > 1 ? "s" : ""} du groupe avec un point du jour actif : il en faut 3 au moins pour une moyenne.</p>
          ) : (
            <>
              <p className="tm-mut" style={{ margin: "4px 0" }}>
                {d.team.n} athlètes · moyenne du groupe sur 14 jours (un jour compte dès 3 réponses) · chiffre = moyenne des 7 derniers jours{d.team.wait ? " · lecture en cours…" : ""}
              </p>
              {d.team.sig.length ? (
                <div style={{ margin: "6px 0" }}>
                  <b>En signal</b>
                  <ul style={{ margin: "4px 0", paddingLeft: 18 }}>
                    {d.team.sig.map((x, i) => (
                      <li key={i}>
                        <b>{x.name}</b> : {x.text}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p style={{ margin: "6px 0" }}>Aucun membre en signal.</p>
              )}
              {d.team.rows.map((r) => (
                <div className="pdj-row" key={r.id}>
                  <h4>
                    <span>{r.n}</span>
                    <small>{r.mean}</small>
                  </h4>
                  <div dangerouslySetInnerHTML={{ __html: r.html }} />
                </div>
              ))}
            </>
          )}
        </details>
      ) : null}
      {!p.lite && (
      <details style={{ margin: "6px 0" }}>
        <summary>Mots d’alerte (pour toutes les personnes suivies)</summary>
        <p className="tm-mut" style={{ margin: "6px 0" }}>
          Une expression par ligne. Accents et majuscules ne comptent pas ; une négation juste avant (« pas », « plus », « réussi à ») l’annule. Un mot trouvé dans sa ligne libre remonte en tête de « Ce matin ».
        </p>
        <textarea id="pdj-mots" rows={6} style={{ width: "100%" }} defaultValue={p.mots} />
        <button type="button" className="sec tm-mini" data-pdjp="mots">
          Enregistrer les mots d’alerte
        </button>
      </details>
      )}
      <div className="actions" style={{ margin: "6px 0 0" }}>
        <button type="button" className="sec tm-mini" data-pdjp="reload" disabled={busy}>
          Actualiser
        </button>
        {d && d.state === "ok" ? (
          <>
            <button type="button" className="sec tm-mini" data-pdjp="print">
              Imprimer (PDF)
            </button>
            <button type="button" className="sec tm-mini" data-pdjp="csv">
              Tableur (CSV)
            </button>
          </>
        ) : null}
        <button type="button" className="sec tm-mini" data-pdjp="edit" disabled={busy}>
          Modifier le réglage
        </button>
        <button type="button" className="sec danger tm-mini" data-pdjp="stop" disabled={busy}>
          Arrêter le point du jour
        </button>
      </div>
    </section>
  );
}

function CompetBlock({ c, busy }: { c: Compet; busy: boolean }) {
  if (!c.on)
    return (
      <div style={{ margin: "0 0 12px" }}>
        <p className="q" style={{ margin: "0 0 4px" }}>
          Programme de compétition
        </p>
        <p className="tm-mut" style={{ margin: "0 0 6px" }}>
          Un compte à rebours accroché à la date de l’échéance : chaque étape arrive à sa date, tu l’envoies d’un clic.
        </p>
        <div className="actions" style={{ alignItems: "flex-end", flexWrap: "wrap" }}>
          <span>
            <label className="q" htmlFor="cp-date">
              Date de la compétition
            </label>
            <input type="date" id="cp-date" />
          </span>
          <span>
            <label className="q" htmlFor="cp-w">
              Durée
            </label>
            <select id="cp-w" defaultValue={String(c.dw === 6 ? 6 : 4)}>
              <option value="4">4 semaines</option>
              <option value="6">6 semaines</option>
            </select>
          </span>
          <button type="button" className="sec" data-conseil="compet">
            Conseiller : quel format ?
          </button>
          {c.multi && (
            <span>
              <label className="q" htmlFor="cp-n">
                Jours de compétition
              </label>
              <select id="cp-n" defaultValue="1">
                <option value="1">1 jour</option>
                <option value="2">2 jours</option>
                <option value="3">3 jours</option>
                <option value="4">4 jours</option>
              </select>
            </span>
          )}
          <button type="button" className="sec" data-af="cpnew" disabled={busy}>
            Créer le programme
          </button>
        </div>
      </div>
    );
  return (
    <div style={{ margin: "0 0 12px" }}>
      <p className="q" style={{ margin: "0 0 4px" }}>
        Programme de compétition · {c.w} semaines{c.n && c.n > 1 ? " · " + c.n + " jours" : ""}
      </p>
      <p style={{ margin: "0 0 8px" }}>
        <b>Compétition le {c.date}</b> ·{" "}
        {c.j > 0 ? "J-" + c.j : c.j === 0 ? "aujourd’hui" : "passée depuis " + -c.j + " jour" + (c.j < -1 ? "s" : "")}
      </p>
      {c.steps.map((x) => (
        <details
          key={x.id}
          className="tm-desc"
          open={x.id === c.next}
          style={{ margin: "0 0 6px", opacity: x.state === "skip" ? 0.6 : 1 }}
        >
          <summary>
            <b>{x.label}</b> · {x.title}{" "}
            <span className="tm-mut">
              ·{" "}
              {x.state === "sent"
                ? "envoyée le " + x.at
                : x.state === "skip"
                  ? "sautée"
                  : x.state === "ready"
                    ? "prête à envoyer"
                    : "à venir"}
            </span>
          </summary>
          <p style={{ margin: "6px 0" }}>
            <b>Séance :</b> {x.se}
          </p>
          {x.tools.length > 0 && (
            <div className="actions" style={{ margin: "0 0 6px" }}>
              {x.tools.map((t) => (
                <span key={t.id} style={{ display: "contents" }}>
                  {t.canSend && (
                    <button type="button" className="sec tm-mini" data-af="cptest" data-id={t.id} disabled={busy}>
                      {t.sent ? "Renvoyer" : "Envoyer"} : {t.label}
                    </button>
                  )}
                  <button type="button" className="sec tm-mini" data-af="cptool" data-id={t.id}>
                    Remplir ensemble : {t.label}
                  </button>
                  {t.sent && (
                    <span className="tm-mut">
                      {t.label} : envoyé le {t.sent} · {t.got ? "réponses reçues le " + t.got : "pas encore fait"}
                    </span>
                  )}
                </span>
              ))}
            </div>
          )}
          <p className="tm-mut" style={{ margin: "0 0 6px" }}>
            <b>Il reçoit :</b> {x.gets.length ? x.gets.join(" · ") : "rien de nouveau"} · et le message du moment.
          </p>
          <div className="actions">
            {x.state !== "sent" && (
              <button type="button" className={x.state === "ready" ? "act tm-mini" : "sec tm-mini"} data-af="cpsend" data-id={x.id} disabled={busy}>
                {x.state === "ready" ? "Envoyer dans son espace" : "Envoyer maintenant"}
              </button>
            )}
            {x.state === "sent" && (
              <button type="button" className="sec tm-mini" data-af="cpsend" data-id={x.id} disabled={busy}>
                Renvoyer
              </button>
            )}
            {x.state !== "sent" && x.state !== "skip" && (
              <button type="button" className="sec tm-mini" data-af="cpskip" data-id={x.id} disabled={busy}>
                Sauter
              </button>
            )}
            {(x.state === "skip" || x.state === "sent") && (
              <button type="button" className="sec tm-mini" data-af="cpundo" data-id={x.id} disabled={busy}>
                Remettre à faire
              </button>
            )}
          </div>
        </details>
      ))}
      <div className="actions" style={{ margin: "6px 0 0" }}>
        <button type="button" className="sec tm-mini" data-af="cpdel" disabled={busy}>
          Supprimer le programme
        </button>
      </div>
    </div>
  );
}

type Plan = { has: boolean; weeks: number; start: string; plans: number; dep: string; dirty: boolean };

function PlanBlock({ p, who, busy }: { p: Plan; who: string; busy: boolean }) {
  return (
    <div style={{ margin: "0 0 12px" }}>
      <p className="q" style={{ margin: "0 0 4px" }}>
        Planning (vu par {who} dans son espace)
      </p>
      <p style={{ margin: "0 0 4px" }}>
        {p.dep ? "Déposé le " + p.dep + (p.dirty ? " · modifications pas encore déposées" : " · à jour") : "Aucun planning déposé."}
      </p>
      <p className="tm-mut" style={{ margin: "0 0 6px" }}>
        {p.has
          ? p.weeks
            ? "Programme de " + p.weeks + " semaine" + (p.weeks > 1 ? "s" : "") + (p.start ? " à partir du lundi " + p.start : "") + "."
            : p.plans + " semaine" + (p.plans > 1 ? "s" : "") + " type prête" + (p.plans > 1 ? "s" : "") + " (sans programme daté)."
          : "Construis une semaine type ou un programme sur plusieurs semaines dans l’outil Planning."}
      </p>
      <div className="actions" style={{ margin: "4px 0 8px" }}>
        <button type="button" className="sec" data-af="plopen" disabled={busy}>
          Construire ou modifier
        </button>
        {p.has && (
          <button type="button" className={p.dirty || !p.dep ? "act" : "sec"} data-af="pldep" disabled={busy}>
            {p.dep ? "Mettre à jour dans son espace" : "Déposer dans son espace"}
          </button>
        )}
        {p.dep && (
          <button type="button" className="sec" data-af="plrm" disabled={busy}>
            Retirer
          </button>
        )}
      </div>
    </div>
  );
}

type PqStep = { n: string; t: string; tl: string; g: string; d: number; cur?: boolean; done?: boolean };
type Pq = {
  on: boolean;
  titre?: string;
  etat?: string;
  al?: boolean;
  canGo?: boolean;
  paused?: boolean;
  steps?: PqStep[];
  choices?: { id: string; titre: string }[];
  pick?: string;
  draft?: PqStep[] | null;
  tests?: { id: string; label: string }[];
};
/* 5.12.128 : protocole en autonomie : étapes qui s'enchaînent seules (mode « auto ») ou après le retour de Darius (mode « retour »). Actions : data-pq (practitioner-access.js). */
function PqBlock({ p, who, busy }: { p: Pq; who: string; busy: boolean }) {
  if (p.on && p.steps)
    return (
      <details className="card" open style={{ margin: "0 0 12px", padding: 10 }}>
        <summary>
          <b>Protocole en autonomie</b> · {p.titre}
        </summary>
        {p.al && (
          <p className="box warn" style={{ margin: "8px 0" }}>
            Alerte repérée dans une réponse : le programme est en pause. Lis les réponses reçues avant de débloquer la suite.
          </p>
        )}
        <p style={{ margin: "6px 0" }}>{p.etat}</p>
        <ol style={{ margin: "4px 0 8px", paddingLeft: 22 }}>
          {p.steps.map((st, i) => (
            <li key={i} style={{ margin: "3px 0", fontWeight: st.cur ? 700 : 400, opacity: st.done ? 0.65 : 1 }}>
              {st.n}
              <span className="tm-mut">
                {" · "}
                {st.tl || "sans test"} · {st.g === "retour" ? "après ton retour" : "automatique"}
                {st.d ? " · " + st.d + " j" : ""}
                {st.done ? " · faite" : st.cur ? " · en cours" : ""}
              </span>
            </li>
          ))}
        </ol>
        <div className="actions" style={{ margin: 0 }}>
          {p.canGo && (
            <button type="button" className="act" data-pq="go" disabled={busy}>
              Débloquer l’étape suivante
            </button>
          )}
          <button type="button" className="sec" data-pq={p.paused ? "reprise" : "pause"} disabled={busy}>
            {p.paused ? "Reprendre" : "Mettre en pause"}
          </button>
          <button type="button" className="sec" data-pq="stop" disabled={busy}>
            Arrêter le programme
          </button>
        </div>
      </details>
    );
  return (
    <details className="card" style={{ margin: "0 0 12px", padding: 10 }} open={!!p.draft}>
      <summary>
        <b>Protocole en autonomie</b>
      </summary>
      <p className="tm-mut" style={{ margin: "6px 0" }}>
        Les étapes s’ouvrent dans l’espace de {who} : seules (« automatique », après le délai) ou après ton retour. Après chaque questionnaire, {who} reçoit un retour court rédigé à partir de l’analyse de l’appli. Toute alerte met le programme en pause.
      </p>
      <label className="q" htmlFor="pq-pick">
        Partir d’un protocole
      </label>
      <select id="pq-pick" key={"pk" + (p.pick || "")} data-pq="pick" defaultValue={p.pick || ""} disabled={busy}>
        <option value="">Choisir…</option>
        {(p.choices || []).map((c) => (
          <option key={c.id} value={c.id}>
            {c.titre}
          </option>
        ))}
      </select>
      {p.draft && (
        <div style={{ marginTop: 10 }}>
          {p.draft.map((st, i) => (
            <div key={(p.pick || "") + i} className="tm-row" style={{ alignItems: "center", gap: 6, margin: "6px 0", flexWrap: "wrap" }}>
              <b style={{ flex: "1 1 200px" }}>
                {i + 1}. {st.n}
              </b>
              <select key={"t" + st.t} data-pq="test" data-i={i} defaultValue={st.t} disabled={busy} aria-label={"Questionnaire de l’étape " + (i + 1)}>
                <option value="">Sans questionnaire</option>
                {(p.tests || []).map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
              <select key={"g" + st.g} data-pq="mode" data-i={i} defaultValue={st.g} disabled={busy} aria-label={"Mode de l’étape " + (i + 1)}>
                <option value="auto">Automatique</option>
                <option value="retour">Après mon retour</option>
              </select>
              <label className="tm-mut">
                délai{" "}
                <input type="number" min={0} max={60} data-pq="delay" data-i={i} defaultValue={st.d} disabled={busy} style={{ width: 60 }} aria-label={"Délai en jours après l’étape " + (i + 1)} /> j
              </label>
            </div>
          ))}
          <p className="tm-mut" style={{ margin: "6px 0" }}>
            Le délai est le nombre de jours minimum avant l’ouverture de l’étape suivante. Une étape sans questionnaire se termine à la fin de son délai.
          </p>
          <div className="actions" style={{ margin: 0 }}>
            <button type="button" className="act" data-pq="launch" disabled={busy}>
              Lancer le programme
            </button>
          </div>
        </div>
      )}
    </details>
  );
}

const OV_KIND: Record<string, string> = { test: "Test", carnet: "Carnet", exo: "Exercice ou fiche", inconnu: "Introuvable" };
/* 5.12.144 : outils proposés par le skill d'analyse dans un document déposé ; rien ne part sans clic. */
function OuvAthBlock({ o, busy }: { o: { from: string; date: string; list: { id: string; kind: string; name: string; opt: boolean; st: string }[] }; busy: boolean }) {
  const wait = o.list.filter((x) => x.st === "attente");
  const tests = wait.filter((x) => x.kind === "test").length;
  return (
    <div className="card" style={{ margin: "0 0 12px", padding: "10px 12px", border: "1px solid var(--line, #9aa)" }}>
      <b>Proposés par le skill</b>
      <p className="tm-mut" style={{ margin: "2px 0 8px" }}>
        {"Document « " + o.from + " » déposé le " + o.date + ". Coche ce que tu veux mettre dans « À faire maintenant » : rien ne part sans ton clic." + (tests > 1 ? " Un seul test à la fois : le premier coché part, les autres restent en attente ici." : "")}
      </p>
      {o.list.map((x) => (
        <div key={x.id} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", margin: "4px 0" }}>
          {x.st === "attente" ? (
            <input type="checkbox" data-ov-id={x.id} defaultChecked={!x.opt} aria-label={x.name} />
          ) : (
            <span style={{ width: 16 }} />
          )}
          <span style={{ flex: "1 1 200px" }}>
            {x.name}
            <span className="tm-mut">{" · " + (OV_KIND[x.kind] || x.kind) + (x.opt ? " · en option" : "") + (x.st === "envoye" ? " · dans « À faire »" : x.st === "ignore" ? " · ignoré" : "")}</span>
          </span>
          {x.st === "attente" && x.kind === "test" ? (
            <button type="button" className="sec tm-mini" data-ov="one" data-id={x.id} disabled={busy}>
              Envoyer ce test
            </button>
          ) : null}
          {x.st === "attente" ? (
            <button type="button" className="sec tm-mini" data-ov="skip" data-id={x.id} disabled={busy}>
              Ignorer
            </button>
          ) : null}
        </div>
      ))}
      <div className="actions" style={{ margin: "8px 0 0" }}>
        <button type="button" className="act" data-ov="send" disabled={busy}>
          Mettre la sélection dans « À faire »
        </button>
        <button type="button" className="sec" data-ov="clear" disabled={busy}>
          Tout ignorer
        </button>
      </div>
    </div>
  );
}
export function AthleteFollow({
  state: s,
}: {
  state: {
    k: string;
    status: string;
    todo: Todo | null;
    docs?: Docs;
    plan?: Plan;
    compet?: Compet;
    pq?: Pq;
    carte?: Carte | null;
    pdj?: Pdj | null;
    mots?: { id: string; date: string; sub: string; txt: string }[];
    bilan: string;
    bilanH?: string;
    tele?: string;
    note: string;
    trends: string;
    busy: boolean;
    msg: string;
    who?: string;
    invite?: boolean;
    hasLink?: boolean;
    sent?: boolean;
    unsend?: boolean;
    prep?: boolean;
    ouv?: { from: string; date: string; list: { id: string; kind: string; name: string; opt: boolean; st: string }[] } | null;
    parent?: boolean;
    pinSet?: boolean;
    remind?: string;
    action?: string;
  };
}) {
  if (s.invite)
    return (
      <section className="card tm-athlete-follow" style={{ marginBottom: 12, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, justifyContent: "space-between" }}>
        <span>
          <b>{s.parent ? "Espace parent" : "Espace de suivi"}</b> · {s.status}
          {s.msg ? <span role="status" className="tm-mut" style={{ display: "block", marginTop: 4 }}>{s.msg}</span> : null}
        </span>
        {s.prep ? (
          <span className="actions" style={{ margin: 0 }}>
            <button type="button" className="act" data-af-prep="adulte" disabled={s.busy}>
              Préparer son espace
            </button>
            {s.parent ? null : (
              <button type="button" className="sec" data-af-prep="mineur" disabled={s.busy} title="Le représentant légal accepte les conditions à la première ouverture">
                Préparer (mineur)
              </button>
            )}
          </span>
        ) : (
          <button type="button" className="sec" data-af-create="1">
            {s.action || "Créer son accès"}
          </button>
        )}
      </section>
    );
  return (
    <section className="card tm-athlete-follow" style={{ marginBottom: 12 }}>
      <h3>{s.parent ? "Espace parent" : "Espace de suivi"}</h3>
      <p style={{ margin: "0 0 10px" }}>
        <b>{s.status}</b>
      </p>
      {s.remind ? (
        <p className="tm-mut" style={{ margin: "0 0 10px" }}>
          {s.remind}
        </p>
      ) : null}
      {s.hasLink && !s.sent ? (
        <div className="tm-box" style={{ margin: "0 0 10px", padding: "8px 10px", border: "1px dashed var(--line, #9aa)", borderRadius: 8 }}>
          {"Lien pas encore envoyé : " + (s.who || "l’athlète") + " ne voit rien. Prépare son contenu ci-dessous, puis envoie le lien quand tu le décides."}
          <div className="actions" style={{ margin: "6px 0 0" }}>
            <button type="button" className="act" data-af-link="mail" disabled={s.busy}>
              Envoyer le lien par mail
            </button>
            <button type="button" className="sec" data-af-link="copy" disabled={s.busy}>
              Copier le lien (je l’envoie moi-même)
            </button>
            <button type="button" className="sec" data-af-link="view" title="Ouvre son espace tel qu’il le verra, sans rien enregistrer ni envoyer">
              Voir son espace
            </button>
          </div>
        </div>
      ) : null}

      {s.pdj && <PdjBlock p={s.pdj} who={s.who || "l’athlète"} busy={s.busy} />}
      {s.pq && <PqBlock p={s.pq} who={s.who || "l’athlète"} busy={s.busy} />}
      {s.ouv && <OuvAthBlock o={s.ouv} busy={s.busy} />}
      {s.todo && <TodoBlock t={s.todo} busy={s.busy} />}
      {s.compet && <CompetBlock c={s.compet} busy={s.busy} />}
      {s.carte && <CarteBlock c={s.carte} who={s.who || "l’athlète"} busy={s.busy} />}
      {s.plan && <PlanBlock p={s.plan} who={s.who || "l’athlète"} busy={s.busy} />}
      {s.docs && <DocsBlock d={s.docs} who={s.who || "l’athlète"} />}

      {s.mots && s.mots.length > 0 && (
        <div className="card" id="af-mots" style={{ marginBottom: 12 }}>
          <h4 style={{ margin: "0 0 6px" }}>Ses mots ({s.mots.length})</h4>
          <p className="tm-mut" style={{ margin: "0 0 6px" }}>
            Écrits depuis son espace, chiffrés. Pas de réponse automatique : réponds par le « Message du mois » ci-dessous ou à la séance.
          </p>
          {s.mots.map((m) => (
            <p key={m.id} style={{ margin: "6px 0", whiteSpace: "pre-line" }}>
              <b>{m.sub}</b> · <span className="tm-mut">{m.date}</span>
              <br />
              {m.txt}
            </p>
          ))}
        </div>
      )}
      <div key={s.k}>
      <label className="q" htmlFor="af-bil">
        Prochain bilan (date et heure)
      </label>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <input type="date" id="af-bil" defaultValue={s.bilan} style={{ width: 170 }} />
        <input type="time" id="af-bilh" defaultValue={s.bilanH || ""} aria-label="Heure du bilan" style={{ width: 120 }} />
      </div>
      <label className="q" htmlFor="af-tele">
        Prochaine téléconsultation (date et heure)
      </label>
      <input type="datetime-local" id="af-tele" defaultValue={s.tele || ""} style={{ width: 230 }} />
      <label className="q" htmlFor="af-not">
        Message du mois (vu par {s.who || "l’athlète"}, sans donnée de santé)
      </label>
      <textarea id="af-not" maxLength={600} rows={3} style={{ width: "100%" }} defaultValue={s.note} />
      <div className="actions">
        <button type="button" className="act" data-af="save" disabled={s.busy}>
          Enregistrer le suivi
        </button>
      </div>
      </div>

      {s.trends && (
        <details style={{ marginTop: 10 }}>
          <summary>Tendances (pouls de la semaine, débriefs)</summary>
          <p style={{ whiteSpace: "pre-wrap", margin: "8px 0 0" }}>{s.trends}</p>
        </details>
      )}

      <p role="status" className="tm-mut" style={{ margin: "10px 0 0" }}>
        {s.msg}
      </p>
      <div className="actions" style={{ margin: "8px 0 0" }}>
        {s.hasLink && s.sent ? (
          <>
            <button type="button" className="sec" data-af-link="view" title="Ouvre son espace tel qu’il le voit, dans un nouvel onglet, sans rien enregistrer ni envoyer">
              Voir son espace
            </button>
            <button type="button" className="sec" data-af-link="copy">
              Copier son lien
            </button>
            <button type="button" className="sec" data-af-link="mail">
              Envoyer son lien par mail
            </button>
            {s.unsend ? (
              <button type="button" className="sec" data-af-link="unsent" title="Si le lien n’a finalement pas été envoyé">
                Marquer « non envoyé »
              </button>
            ) : null}
          </>
        ) : s.hasLink ? null : (
          <button type="button" className="sec" data-af-link="save">
            Enregistrer son lien actuel
          </button>
        )}
        {s.parent && s.pinSet ? (
          <button type="button" className="sec" data-af-link="pinreset" title="Si le parent a oublié son code ou a été bloqué">
            Réinitialiser son code
          </button>
        ) : null}
        <button type="button" className="sec" data-sd="acces">
          Gérer l’accès (lien, paiement, durée)
        </button>
      </div>
    </section>
  );
}
