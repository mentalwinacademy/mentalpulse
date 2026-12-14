import type { ReactNode } from "react";
import type { SessionState, Document, Session } from "./types";
const time = (s: number) => {
  s = Math.max(0, Math.floor(s));
  const h = Math.floor(s / 3600),
    m = Math.floor((s % 3600) / 60),
    sec = String(s % 60).padStart(2, "0");
  return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + sec;
};
export function DocumentCard({ doc }: { doc: Document }) {
  return (
    <div className="sc-card sc-hc">
      <h3>{doc.title}</h3>
      <p className="sc-mut">
        {doc.name || "Document HTML"}
        {doc.when ? " · " + doc.when : ""}
      </p>
      <div className="sc-g">
        <button className="pr" data-act="hvo" data-hvo={doc.key}>
          Ouvrir
        </button>
        {doc.actions?.map((a) => (
          <button key={a.id} data-act={a.id}>
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}
function Card({
  title,
  children,
  fold,
}: {
  title: string;
  children: ReactNode;
  fold?: boolean;
}) {
  if (fold)
    return (
      <details className="sc-card sc-det sc-fold" open>
        <summary>
          <b>{title}</b>
        </summary>
        {children}
      </details>
    );
  return (
    <div className="sc-card">
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      {children}
    </div>
  );
}
function Heading({ s }: { s: SessionState }) {
  return (
    <h2>
      {s.name}
      <span className="sc-bad">{s.kind}</span>
    </h2>
  );
}
function PersonButton() {
  return (
    <p style={{ margin: "0 0 6px" }}>
      <button className="sm" data-act="pick">
        Changer de personne
      </button>
    </p>
  );
}
function OpenSession({ s }: { s: SessionState }) {
  return (
    s.open && (
      <div className="sc-card">
        <b>Séance en cours : {s.open.name}</b>
        <p className="sc-mut">Démarrée à {s.open.time}</p>
        <button
          className="pr"
          data-act="resume"
          data-did={s.open.did}
          data-sid={s.open.id}
        >
          Reprendre la séance
        </button>
      </div>
    )
  );
}
function Hub({ s }: { s: SessionState }) {
  if (!s.hasPerson)
    return (
      <>
        <h2>Choisir une personne</h2>
        <p>
          Pour ranger les notes dans le bon dossier, choisis une personne avant
          de préparer ou démarrer la séance.
        </p>
        <p>
          <button className="pr" data-act="pick">
            Rechercher une personne
          </button>
        </p>
        <h3>Créer un dossier</h3>
        <div className="sc-g">
          {[
            ["ath", "Athlète"],
            ["cab", "Client du cabinet"],
            ["parent", "Parent"],
            ["coach", "Coach"],
          ].map(([id, label]) => (
            <button key={id} data-act="newperson" data-kind={id}>
              {label}
            </button>
          ))}
        </div>
        <OpenSession s={s} />
      </>
    );
  return (
    <>
      <Heading s={s} />
      <PersonButton />
      <OpenSession s={s} />
      <div className="sc-g" style={{ marginTop: 12 }}>
        <button className="sc-who" data-v="avant">
          Ma préparation<small>{s.name}</small>
        </button>
        <button className="pr sc-who" data-act="start">
          Démarrer la séance<small>{s.name}</small>
        </button>
      </div>
      <h3>Outils</h3>
      <div className="sc-list">
        <button data-act="inkhub">
          <span>
            <b>Cahier</b>
            <small>Notes au stylet de {s.name}, une page par séance</small>
          </span>
          <span className="sc-chev" aria-hidden="true">
            ›
          </span>
        </button>
        <button data-resp="1">
          <span>
            <b>Respiration guidée</b>
            <small>Exercice à faire ensemble</small>
          </span>
          <span className="sc-chev" aria-hidden="true">
            ›
          </span>
        </button>
        <button data-emdr="1">
          <span>
            <b>Stimulation EMDR</b>
            <small>Écran de stimulation, sans lancer de séance</small>
          </span>
          <span className="sc-chev" aria-hidden="true">
            ›
          </span>
        </button>
        <button data-img="1">
          <span>
            <b>Imagerie et visualisation</b>
            <small>Se voir, voir le chemin, ou revivre une scène</small>
          </span>
          <span className="sc-chev" aria-hidden="true">
            ›
          </span>
        </button>
        <button data-expo="1">
          <span>
            <b>Exposition (peurs)</b>
            <small>Hiérarchie, séance guidée, suivi</small>
          </span>
          <span className="sc-chev" aria-hidden="true">
            ›
          </span>
        </button>
        <button data-arret="1">
          <span>
            <b>Arrêt et addictions</b>
            <small>Suivi, balance, envies, plan de rechute</small>
          </span>
          <span className="sc-chev" aria-hidden="true">
            ›
          </span>
        </button>
        <button data-carnets="1">
          <span>
            <b>Carnets de suivi</b>
            <small>Sommeil, inquiétude, rituels, deuil, douleur</small>
          </span>
          <span className="sc-chev" aria-hidden="true">
            ›
          </span>
        </button>
        <button data-rech="1">
          <span>
            <b>Chercher une problématique</b>
            <small>Protocoles, parcours et tests proposés</small>
          </span>
          <span className="sc-chev" aria-hidden="true">
            ›
          </span>
        </button>
        <button data-proto="1">
          <span>
            <b>Protocoles</b>
            <small>Phase en cours et séances faites</small>
          </span>
          <span className="sc-chev" aria-hidden="true">
            ›
          </span>
        </button>
        <button data-v="hist">
          <span>
            <b>Historique</b>
            <small>Séances passées de ce dossier</small>
          </span>
          <span className="sc-chev" aria-hidden="true">
            ›
          </span>
        </button>
      </div>
      <details className="sc-card sc-det">
        <summary>
          <b>Réglages des séances</b>
        </summary>
        <label className="sc-l">
          Garder le contenu complet (préparation, compte rendu, transcription,
          audio) des dernières séances clôturées de chaque personne
          <select data-cf="keep" value={s.keep} onChange={s.onInput}>
            {[
              [3, "3 dernières"],
              [5, "5 dernières"],
              [10, "10 dernières"],
              [20, "20 dernières"],
              [0, "Tout garder"],
            ].map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <p className="sc-mut">
          Au-delà, ces documents sont retirés de l’appli (la ligne de la séance
          reste : date, durée, tâches). Garde-les dans ton Drive, ou exporte la
          séance complète en PDF (Historique) avant : le retrait est définitif.
        </p>
      </details>
      <p className="sc-mut" style={{ marginTop: 14 }}>
        Tout reste sur cet appareil. Pour Plaud : lance l’enregistrement en même
        temps que le chrono, les repères de la séance correspondront à la
        transcription.
      </p>
    </>
  );
}
function Preparation({ s }: { s: SessionState }) {
  const l = s.last,
    p = s.preparation;
  return (
    <>
      <Heading s={s} />
      <p>
        <button data-rech="1" style={{ width: "100%" }}>
          Chercher une problématique
        </button>
      </p>
      <p>
        <button
          type="button"
          onClick={(e) =>
            e.currentTarget.ownerDocument
              .querySelectorAll<HTMLDetailsElement>(
                "details.sc-fold, details.sc-det",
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
            e.currentTarget.ownerDocument
              .querySelectorAll<HTMLDetailsElement>(
                "details.sc-fold, details.sc-det",
              )
              .forEach((d) => {
                d.open = false;
              })
          }
        >
          Tout replier
        </button>
      </p>
      {l?.document && <DocumentCard doc={l.document} />}{" "}
      {l?.session.cr && (
        <details className="sc-card sc-det">
          <summary>
            <b>Compte rendu de la dernière séance</b>{" "}
            <span className="sc-mut">{l.date}</span>
          </summary>
          <div className="sc-txt">{l.session.cr}</div>
        </details>
      )}
      {!!s.avant?.length && (
        <Card title="Ce qu’elle veut aborder">
          {s.avant.map((x, k) => (
            <div key={k} className="sc-txt" style={{ marginBottom: 6 }}>
              <span className="sc-mut">{x.date}</span> · {x.txt}
            </div>
          ))}
        </Card>
      )}
      {!!s.proto?.length && (
        <Card title="Protocole en cours" fold>
          {s.proto.map((x, k) => (
            <div key={k} style={{ marginBottom: 6 }}>
              <b>{x.title}</b> · {x.step}
              <br />
              <span className="sc-mut">
                {x.sessions} séance{x.sessions > 1 ? "s" : ""} faite
                {x.sessions > 1 ? "s" : ""}, minimum conseillé {x.min}
              </span>
              <div className="sc-txt">Objectif : {x.objective}</div>
              {x.between ? (
                <div className="sc-txt">Consigne libre pour le client : {x.between}</div>
              ) : null}
            </div>
          ))}
          <button data-proto="1">Reprendre le protocole</button>
        </Card>
      )}
      <Card title="Dernière séance" fold>
        {l ? (
          <>
            <b>{l.date}</b> · {l.duration} min
            {l.session.in != null || l.session.out != null
              ? " · état " +
                (l.session.in ?? "–") +
                " → " +
                (l.session.out ?? "–")
              : ""}
            {!!l.session.tags?.length && (
              <>
                <br />
                <span className="sc-mut">{l.session.tags.join(", ")}</span>
              </>
            )}
            {l.session.p && <div className="sc-txt">Plan : {l.session.p}</div>}
            {l.session.next && (
              <div className="sc-txt">À explorer : {l.session.next}</div>
            )}
          </>
        ) : (
          <span className="sc-mut">Aucune séance enregistrée.</span>
        )}
      </Card>
      {p.document && !p.editing ? (
        <DocumentCard doc={p.document} />
      ) : (
        <Card title="Ma préparation">
          {p.editing || !p.text ? (
            <>
              <p className="sc-mut">
                Charge une préparation HTML ou colle tes notes. Il reste sur cet
                appareil et s’ouvre pendant la séance.
              </p>
              <p>
                <label className="sc-file">
                  Charger le fichier (.html)
                  <input
                    type="file"
                    data-ppf="1"
                    accept=".html,.htm,.txt,.md,text/html,text/plain"
                    onChange={s.onInput}
                  />
                </label>
              </p>
              <textarea
                data-pp="1"
                rows={8}
                placeholder="Ou colle ta préparation ici"
                value={p.text}
                onChange={s.onInput}
              />
              <div className="sc-g" style={{ marginTop: 8 }}>
                <button data-act="ppdone">Enregistrer</button>
                {p.editing && (p.text || p.document) && (
                  <button data-act="ppcancel">Annuler</button>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="sc-txt">{p.text}</div>
              <p className="sc-mut" style={{ marginTop: 8 }}>
                Collée le {p.updated}.
              </p>
              <div className="sc-g">
                <button data-act="ppedit">Modifier</button>
                <button data-act="ppclear">Supprimer</button>
              </div>
            </>
          )}
        </Card>
      )}
      <Card title="Tâches en cours" fold>
        {s.pending.length ? (
          s.pending.map((t) => (
            <label className="sc-tk" key={t.session + ":" + t.id}>
              <input
                type="checkbox"
                data-tk={t.session + ":" + t.id}
                checked={false}
                onChange={s.onInput}
              />{" "}
              <span>
                {t.text} <span className="sc-mut">({t.date})</span>
              </span>
            </label>
          ))
        ) : (
          <span className="sc-mut">Aucune.</span>
        )}
      </Card>
      <Card title="Derniers tests" fold>
        {s.tests.length ? (
          <table>
            <tbody>
              {s.tests.map((t, i) => (
                <tr key={i}>
                  <td>{t.title}</td>
                  <td>{t.date}</td>
                  <td>
                    <button className="sm" data-act="gotest" data-h={t.url}>
                      Ouvrir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <span className="sc-mut">Aucun test.</span>
        )}
      </Card>
      {!p.text && !p.document && (
        <>
          {!!s.plan.length && (
            <Card title="Objectifs du profilage" fold>
              {s.plan.map((x, i) => (
                <div key={i}>• {x}</div>
              ))}
            </Card>
          )}
          <Card title="Questions pour ouvrir" fold>
            {s.questions.map((x, i) => (
              <div key={i}>• {x}</div>
            ))}
          </Card>
        </>
      )}
      {!!s.guide?.length && (
        <details className="sc-card sc-det">
          <summary>
            <b>Guide du premier entretien</b>{" "}
            <span className="sc-mut">10 temps, notes pour toi seul</span>
          </summary>
          {s.guide.map((g, i) => (
            <div key={g.id} style={{ marginTop: 10 }}>
              <b>
                {i + 1}. {g.title}
              </b>
              {g.qs.map((q, j) => (
                <div key={j}>• {q}</div>
              ))}
              <textarea
                data-ge={g.id}
                rows={2}
                placeholder="Notes"
                value={g.note}
                onChange={s.onInput}
              />
            </div>
          ))}
        </details>
      )}
      <p>
        <button className="pr" data-act="start" style={{ width: "100%" }}>
          Démarrer la séance
        </button>
      </p>
    </>
  );
}
function Audio({ s, session: x }: { s: SessionState; session: Session }) {
  if (s.recording)
    return (
      <div className="sc-card">
        <b style={{ color: "#c0392b" }}>● Enregistrement audio en cours</b>{" "}
        <span id="sc-at">{s.audioTimer}</span>
        <div className="sc-g" style={{ marginTop: 8 }}>
          <button className="sm" data-act="astop">
            Arrêter l’enregistrement
          </button>
        </div>
        <p className="sc-mut">
          Garde l’écran allumé : sur iPhone, l’enregistrement s’arrête si
          l’appli passe en arrière-plan. Il s’arrête aussi en terminant la
          séance.
        </p>
      </div>
    );
  if (x.audio)
    return (
      <div className="sc-card">
        <b>Audio enregistré</b> :{" "}
        {Math.max(1, Math.round((x.audio.sec || 0) / 60))} min
        {x.audio.rec ? " (interrompu, partiel)" : ""}
        <p className="sc-mut">
          Tu pourras l’écouter, le télécharger ou l’effacer à la clôture.
        </p>
      </div>
    );
  return (
    <div className="sc-card">
      <b>Enregistrement audio (facultatif)</b>
      <label className="sc-tk" style={{ marginTop: 8 }}>
        <input
          type="checkbox"
          id="sc-aok"
          checked={!!x.audioConsent}
          onChange={s.onInput}
        />
        <span>
          La personne (ou son représentant légal) a donné son accord pour
          l’enregistrement audio de cette séance.
        </span>
      </label>
      <div className="sc-g">
        <button className="sm" data-act="arec">
          Lancer l’enregistrement audio
        </button>
      </div>
      <p className="sc-mut" id="sc-amsg">
        {s.audioStatus ||
          "Le son reste sur cet appareil : jamais envoyé, absent des sauvegardes, aucune transcription automatique."}
      </p>
    </div>
  );
}
function Live({ s, x }: { s: SessionState; x: Session }) {
  return (
    <>
      {s.label && (
        <p className="sc-mut" style={{ textAlign: "center", margin: 0 }}>
          {s.label}
        </p>
      )}
      <div className="sc-timer" id="sc-t">
        {s.timer}
      </div>
      <div id="sc-al">
        {s.timerWarning && <div className="sc-al">{s.timerWarning}</div>}
      </div>
      {s.documents.preparation && (
        <div className="sc-card sc-hc">
          <div className="sc-g" style={{ alignItems: "center" }}>
            <b style={{ flex: "1 1 160px" }}>Ma préparation</b>
            <button className="pr" data-act="hvo" data-hvo={"pp:" + x.id}>
              Ouvrir ma préparation
            </button>
          </div>
        </div>
      )}
      {x.prepa && (
        <details id="sc-live-prepa" className="sc-card sc-det">
          <summary>
            <b>Ma préparation</b>
          </summary>
          <div className="sc-txt sc-ppx">{x.prepa}</div>
        </details>
      )}
      <details
        id="sc-live-audio"
        className="sc-det"
        open={s.recording || undefined}
      >
        <summary>
          <b>Audio facultatif{s.recording ? " — en cours" : ""}</b>
        </summary>
        <Audio s={s} session={x} />
      </details>
      <div className="sc-g">
        <label className="sc-l" style={{ flex: "2 1 220px" }}>
          État à l’arrivée (0 à 10) : <b id="sc-inv">{x.in ?? "–"}</b>
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            aria-label="État à l’arrivée"
            aria-valuetext={x.in != null ? String(x.in) : "Non renseigné"}
            value={x.in ?? 5}
            data-in="1"
            onChange={s.onInput}
          />
        </label>
        <label className="sc-l">
          Alerte de fin
          <select data-al="1" value={s.alert} onChange={s.onInput}>
            {[0, 30, 45, 50, 60, 75, 90].map((n) => (
              <option key={n} value={n}>
                {n ? n + " min" : "Aucune"}
              </option>
            ))}
          </select>
        </label>
      </div>
      <h3>Repères (un appui = un horodatage)</h3>
      <div className="sc-g">
        {Object.entries(s.kinds).map(([id, k]) => (
          <button
            data-k={id}
            className={s.question === id ? "on" : ""}
            key={id}
          >
            {k[0]}
          </button>
        ))}
      </div>
      {s.question && (
        <div className="sc-card">
          <b>{s.kinds[s.question]?.[0]}</b>
          {s.question === "E" && (
            <div className="sc-g" style={{ margin: "6px 0" }}>
              {s.emotions.map((e) => (
                <button className="sm" data-emo={e} key={e}>
                  {e}
                </button>
              ))}
            </div>
          )}
          <input
            type="text"
            id="sc-qx"
            placeholder="Texte (facultatif), dictée du clavier possible"
            autoComplete="off"
          />
          <div className="sc-g" style={{ marginTop: 8 }}>
            <button className="pr" data-act="addmark">
              Ajouter
            </button>
            <button data-act="cancelq">Annuler</button>
          </div>
        </div>
      )}
      <h3>Thèmes</h3>
      <div className="sc-g">
        {s.tags.map((t) => (
          <button
            className={"sm " + (x.tags?.includes(t) ? "on" : "")}
            data-tag={t}
            style={{ flex: "0 0 auto" }}
            key={t}
          >
            {t}
          </button>
        ))}
      </div>
      <h3>Notes de la séance ({x.marks?.length || 0})</h3>
      <div id="sc-mk">
        {x.marks?.length ? (
          [...x.marks].reverse().map((m, i) => (
            <div className="sc-mk" key={(x.marks?.length || 0) - 1 - i}>
              <i>{time(m.t)}</i>
              <span style={{ flex: 1 }}>
                <b>{s.kinds[m.k]?.[0] || m.k}</b>
                {m.x ? " : " + m.x : ""}
              </span>
              <button
                className="sm"
                data-mdel={(x.marks?.length || 0) - 1 - i}
                aria-label="Supprimer"
              >
                ×
              </button>
            </div>
          ))
        ) : (
          <p className="sc-mut">Aucune note pour l’instant.</p>
        )}
      </div>
      <div className="sc-g" style={{ marginTop: 14 }}>
        <button data-act="emdr">Écran de stimulation EMDR</button>
        <button data-resp="1">Respiration guidée</button>
        <button data-img="1">Imagerie et visualisation</button>
        <button data-rech="1">Chercher une problématique</button>
      </div>
    </>
  );
}
function Closure({ s, x }: { s: SessionState; x: Session }) {
  const area = (
    key: "d" | "a" | "p" | "next" | "cr" | "plaud" | "retiens" | "decide",
    label: string,
    rows = 3,
    placeholder = "",
  ) => (
    <label className="sc-l">
      {label}
      <textarea
        data-f={key}
        rows={rows}
        value={x[key] || ""}
        placeholder={placeholder}
        onChange={s.onInput}
      />
    </label>
  );
  return (
    <>
      <h2>
        Séance du {s.date}
        <span className="sc-bad">
          {x.status === "done" ? "clôturée" : "à compléter"}
        </span>
      </h2>
      <p className="sc-mut">
        {s.name} · {s.duration} min
      </p>
      {x.purged && (
        <p className="sc-card sc-mut">
          Documents retirés le {x.purged} : voir ton Drive.
        </p>
      )}
      <h3>Points à retenir</h3>
      {area("d", "Données (ce qui a été dit et observé)")}
      {area("a", "Analyse (hypothèses de travail)")}
      <h3>Suite de l’accompagnement</h3>
      {area("p", "Plan")}
      {area("next", "À explorer la prochaine fois", 2)}
      <h3>Tâches pour la prochaine séance</h3>
      <div id="sc-tasks">
        {x.tasks?.length ? (
          x.tasks.map((t) => (
            <div className="sc-tk" key={t.id}>
              <input
                type="text"
                data-tx={t.id}
                value={t.x}
                aria-label="Tâche"
                onChange={s.onInput}
              />
              <button className="sm" data-tdel={t.id} aria-label="Supprimer">
                ×
              </button>
            </div>
          ))
        ) : (
          <p className="sc-mut">Aucune tâche.</p>
        )}
      </div>
      <div className="sc-g">
        <input
          type="text"
          id="sc-newtask"
          aria-label="Nouvelle tâche"
          placeholder="Ajouter une tâche"
        />
        <button data-act="addtask">Ajouter</button>
      </div>
      {/* 5.12.192 : prochain rendez-vous */}
      <label className="sc-l" style={{marginTop: 12}}>
        Prochain rendez-vous
        <input
          type="datetime-local"
          data-f="rdv"
          value={x.rdv ?? ""}
          onChange={s.onInput}
        />
      </label>
      <details id="sc-close-info" className="sc-card sc-det">
        <summary>Informations de séance</summary>
        <div className="sc-g">
          {(["n", "dur", "out"] as const).map((k, i) => (
            <label className="sc-l" key={k}>
              {
                [
                  "N° de séance",
                  "Durée (min)",
                  "État en fin de séance (0 à 10)",
                ][i]
              }
              <input
                type="number"
                data-f={k}
                min={k === "out" ? 0 : undefined}
                max={k === "out" ? 10 : undefined}
                value={k === "dur" ? s.duration : (x[k] ?? "")}
                onChange={s.onInput}
              />
            </label>
          ))}
        </div>
      </details>
      <details id="sc-close-doc" className="sc-card sc-det">
        <summary>Compte rendu et préparation</summary>
        {s.documents.report ? (
          <DocumentCard doc={s.documents.report} />
        ) : (
          <>
            <h3>Compte rendu de la séance</h3>
            <p className="sc-mut">
              Charge un compte rendu HTML ou colle son texte. Il reste sur cet
              appareil et s’affiche dans « Ma préparation » la fois suivante.
            </p>
            <p>
              <label className="sc-file">
                Charger le fichier (.html)
                <input
                  type="file"
                  data-crf="1"
                  accept=".html,.htm,.txt,.md,text/html,text/plain"
                  onChange={s.onInput}
                />
              </label>
            </p>
            {area("cr", "", 8, "Ou colle ton compte rendu ici")}
          </>
        )}
        {s.documents.preparation && (
          <DocumentCard doc={s.documents.preparation} />
        )}{" "}
        {x.prepa && (
          <details className="sc-card sc-det">
            <summary>
              <b>Préparation suivie</b>
            </summary>
            <div className="sc-txt">{x.prepa}</div>
          </details>
        )}
        <details>
          <summary>Aide pour l’import</summary>
          <p className="sc-mut">
            Tu peux utiliser un document préparé dans Claude avec ton outil
            d’analyse de séance, ou un document HTML ou texte de ton choix.
          </p>
        </details>
      </details>
      <details id="sc-close-trans" className="sc-card sc-det">
        <summary>Transcription et audio</summary>
        {x.audio && (
          <>
            <h3>Audio de la séance</h3>
            <div className="sc-card">
              <b>
                {Math.max(1, Math.round((x.audio.sec || 0) / 60))} min
                {x.audio.rec ? " (interrompu, partiel)" : ""}
              </b>{" "}
              · {Math.round(((x.audio.size || 0) / 1024 / 1024) * 10) / 10} Mo
              <audio
                id="sc-au"
                controls
                style={{ width: "100%", marginTop: 8 }}
              />
              <div className="sc-g" style={{ marginTop: 8 }}>
                <button className="sm" data-act="adl">
                  Télécharger
                </button>
                <button
                  className="sm"
                  data-act="adel"
                  style={{ color: "#a12d2d", borderColor: "#d9a0a0" }}
                >
                  Supprimer l’audio
                </button>
              </div>
              <p className="sc-mut" id="sc-amsg">
                {s.audioStatus ||
                  "Gardé sur cet appareil seulement (absent des sauvegardes). Supprime-le une fois la transcription faite."}
              </p>
            </div>
          </>
        )}
        <h3>Transcription</h3>
        <p className="sc-mut">
          Colle une transcription ou charge le fichier (.txt, .md, .srt, .vtt).
          Reste sur cet appareil.
        </p>
        {area("plaud", "", 4, "Transcription (facultatif)")}
        <input
          type="file"
          id="sc-file"
          accept=".txt,.md,.srt,.vtt,text/plain"
          style={{ marginTop: 6 }}
          onChange={s.onInput}
        />
        <div className="ia-only">
          <h3>Brouillon avec l’IA (facultatif)</h3>
          <p className="sc-mut">
            Envoie les repères et la transcription, sans le nom du dossier, à
            l’IA choisie dans Réglages. Une transcription contient des données
            sensibles : n’utilise cette fonction qu’avec l’accord de la
            personne.
          </p>
          <button data-act="ai" disabled={s.aiBusy}>
            Proposer un brouillon (Données, Analyse, Plan)
          </button>{" "}
          <span className="sc-mut" id="sc-ai-st">
            {s.aiStatus}
          </span>
          <div id="sc-ai">
            {s.ai && (
              <Card title="Brouillon à relire">
                {(["d", "a", "p"] as const).map((k, i) => (
                  <p key={k}>
                    <b>{["Données", "Analyse", "Plan"][i]}</b>
                    <span className="sc-txt" style={{ display: "block" }}>
                      {s.ai?.[k]}
                    </span>
                  </p>
                ))}
                <div className="sc-g">
                  <button className="pr" data-act="aiuse">
                    Reprendre dans les champs vides
                  </button>
                  <button data-act="aiover">Remplacer les champs</button>
                  <button data-act="aino">Ignorer</button>
                </div>
              </Card>
            )}
          </div>
          <label>
            Autres noms à masquer avant envoi (proches, employeur, ville),
            séparés par des virgules
            <input type="text" id="sc-ai-names" defaultValue={s.aiNames} />
          </label>
        </div>
      </details>
      <details id="sc-close-fiche" className="sc-card sc-det">
        <summary>Fiche pour la personne</summary>
        {area(
          "retiens",
          "Ce que je retiens",
          3,
          "2 ou 3 phrases pour la personne",
        )}
        {area(
          "decide",
          "Ce qu’on a décidé (1 à 3 lignes)",
          3,
          "Ce que la personne fait d’ici la prochaine séance. Tu peux le montrer en tête de son point du jour depuis son dossier.",
        )}
        <div className="sc-g">
          <button data-act="print">Imprimer / PDF</button>
          <button data-act="copyfiche">Copier le texte</button>
          <button data-act="sendfiche" className="sc-p">
            Envoyer dans son espace
          </button>
        </div>
      </details>
      <details id="sc-close-export" className="sc-card sc-det">
        <summary>Export complet pour le praticien</summary>
        <p className="sc-mut">
          Préparation, repères, compte rendu, notes, tâches, tests et
          transcription. Ce document peut contenir des alertes : ne le remets
          pas tel quel à la personne.
        </p>
        <button data-act="sexp" data-sid={x.id}>
          Exporter la séance complète (PDF)
        </button>
        <span id="sc-xmsg" role="status" />
      </details>
      <p className="sc-mut" id="sc-msg" role="status">
        {s.message}
      </p>
    </>
  );
}
function History({ s }: { s: SessionState }) {
  return (
    <>
      <Heading s={s} />
      <PersonButton />
      <p>
        {s.history.length} séance(s)
        {s.history.length
          ? " · " +
            s.history.reduce(
              (n, r) => n + (r.session.status === "open" ? 0 : r.duration),
              0,
            ) +
            " min au total"
          : ""}
      </p>
      {s.history.length ? (
        s.history.map((r) => {
          const x = r.session,
            tasks = x.tasks?.filter((t) => !t.done).length || 0;
          return (
            <div
              className="sc-card"
              style={{ padding: "10px 12px" }}
              key={x.id}
            >
              <b>
                {r.date}
                {r.time ? " · " + r.time : ""}
              </b>{" "}
              ·{" "}
              {x.status === "done"
                ? "clôturée"
                : x.status === "open"
                  ? "en cours"
                  : "à compléter"}
              {x.status === "open" ? "" : " · " + r.duration + " min"}
              <br />
              <span className="sc-mut">
                {r.label ? r.label + " · " : ""}
                {x.marks?.length || 0} repère(s)
                {tasks ? " · " + tasks + " tâche(s) en cours" : ""}
                {x.audio ? " · audio" : ""}
                {x.purged ? " · documents retirés (voir ton Drive)" : ""}
              </span>
              {!!x.tags?.length && (
                <>
                  <br />
                  <span className="sc-mut">{x.tags.join(" · ")}</span>
                </>
              )}
              <div className="sc-g" style={{ marginTop: 8 }}>
                <button
                  className="sm"
                  data-act="openclot"
                  data-did={s.dossierId}
                  data-sid={x.id}
                >
                  {x.status === "open" ? "Reprendre" : "Voir / modifier"}
                </button>
                <button className="sm" data-act="sexp" data-sid={x.id}>
                  Exporter (PDF)
                </button>
                <button className="sm" data-act="smove" data-sid={x.id}>
                  Réaffecter
                </button>
                <button
                  className="sm"
                  data-act="sdel"
                  data-sid={x.id}
                  style={{ color: "#a12d2d", borderColor: "#d9a0a0" }}
                >
                  Supprimer
                </button>
              </div>
            </div>
          );
        })
      ) : (
        <p className="sc-mut">Aucune séance enregistrée pour ce dossier.</p>
      )}
      <p className="sc-mut" id="sc-msg">
        {s.message ||
          "Supprimer une séance retire aussi ses repères, notes, tâches, transcription et audio ; c’est définitif. Les tests ne sont pas touchés."}
      </p>
    </>
  );
}
export function SessionCentre({ state: s }: { state: SessionState }) {
  const title =
      s.view === "avant"
        ? "Ma préparation"
        : s.view === "live"
          ? "En séance : " + s.name
          : s.view === "clot"
            ? "Clôture : " + s.name
            : s.view === "hist"
              ? "Historique des séances"
              : "Séance",
    back =
      s.view === "avant" || s.view === "hist"
        ? "hub"
        : s.view === "clot"
          ? s.back
          : "";
  return (
    <>
      <div className="sc-bar">
        {back && (
          <button className="sm" data-v={back}>
            ‹ Retour
          </button>
        )}
        <b>{title}</b>
        <button className="sm" data-act="close">
          {s.view === "live" ? "Réduire" : "Fermer"}
        </button>
      </div>
      <div
        className="sc-body"
        key={s.view + ":" + (s.session?.id || s.dossierId)}
      >
        {s.view === "avant" ? (
          <Preparation s={s} />
        ) : s.view === "live" && s.session ? (
          <Live s={s} x={s.session} />
        ) : s.view === "clot" && s.session ? (
          <Closure s={s} x={s.session} />
        ) : s.view === "hist" ? (
          <History s={s} />
        ) : (
          <Hub s={s} />
        )}
      </div>
      {s.view === "live" && (
        <div className="sc-footer">
          <div className="sc-g">
            <button data-k="M">Repère</button>
            <button data-act="quicknote">Note</button>
            <button data-act="ink">Cahier</button>
            <button className="pr" data-act="end">
              Terminer la séance
            </button>
          </div>
        </div>
      )}
      {s.view === "clot" && (
        <div className="sc-footer">
          <p className="sc-mut" id="sc-save" role="status">
            {s.saveStatus}
          </p>
          <div className="sc-g">
            <button data-act="ink">Cahier</button>
            <button data-act="draft">Garder comme brouillon</button>
            <button className="pr" data-act="done">
              Clôturer la séance
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export function SessionDocument({
  title,
  html,
  onClose,
}: {
  title: string;
  html: string;
  onClose: () => void;
}) {
  return (
    <>
      <div className="sc-hvb">
        <button type="button" data-hvx="1" onClick={onClose}>
          ‹ Retour
        </button>
        <b>{title}</b>
        <span className="sc-hvt" id="sc-hvt" />
      </div>
      <iframe
        title={title}
        srcDoc={html}
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-modals"
        referrerPolicy="no-referrer"
      />
    </>
  );
}
