export function FinishDialog() {
  return (
    <div className="modal-box fin-box">
      <h3>Terminer</h3>
      <ul id="fin-steps" className="fin-steps" aria-live="polite"></ul>
      <p id="fin-msg" className="fin-msg"></p>
      <p id="fin-note" className="fin-note"></p>
      <div className="actions" style={{ margin: "12px 0 0" }}>
        <button className="act" type="button" id="fin-lock" hidden>
          Verrouiller maintenant
        </button>
        <button className="sec" type="button" id="fin-close" hidden>
          Fermer la fenêtre
        </button>
        <button className="sec" type="button" id="fin-back">
          Retour à l’appli
        </button>
      </div>
    </div>
  );
}

export function LockPrompt() {
  return (
    <form className="modal-box">
      <h3>ADN Win</h3>
      <p id="lk-msg">Saisis ton code pour ouvrir l’appli.</p>
      <input
        type="password"
        id="lk-in"
        inputMode="numeric"
        autoComplete="off"
        aria-label="Code de verrouillage"
      />
      <div className="actions" style={{ margin: "12px 0 0" }}>
        <button className="act" type="submit">
          Ouvrir
        </button>
      </div>
      <p style={{ fontSize: 12, color: "var(--muted)", margin: "12px 0 0" }}>
        Code oublié : vérifie d’abord que tu disposes d’une sauvegarde complète et de son mot de passe. Effacer les données du site sans sauvegarde empêche de récupérer les dossiers.
      </p>
    </form>
  );
}
export function LockSettings({
  active,
  delay,
}: {
  active: boolean;
  delay: number;
}) {
  return (
    <>
      <h3>Code de verrouillage</h3>
      <p style={{ fontSize: 14 }}>
        {active
          ? "Un code est actif sur cet appareil."
          : "Facultatif. Masque l’appli à l’ouverture et après un moment en arrière-plan."}{" "}
        C’est un verrou d’interface : la vraie protection reste le verrouillage
        de ton téléphone ou ordinateur.
      </p>
      {active ? (
        <>
          <label className="q" htmlFor="lk-delay">
            Reverrouiller après
          </label>
          <select
            id="lk-delay"
            defaultValue={delay}
            style={{ width: "100%", margin: "4px 0 10px" }}
          >
            <option value="0">Dès que l’appli passe en arrière-plan</option>
            <option value="60">1 minute</option>
            <option value="300">5 minutes</option>
            <option value="1800">30 minutes</option>
          </select>
        </>
      ) : (
        <>
          <label className="q" htmlFor="lk-new">
            Nouveau code (6 caractères minimum)
          </label>
          <input
            type="password"
            id="lk-new"
            inputMode="numeric"
            autoComplete="off"
            style={{ width: "100%", margin: "4px 0 8px" }}
          />
          <input
            type="password"
            id="lk-new2"
            inputMode="numeric"
            autoComplete="off"
            aria-label="Confirmer le code"
            placeholder="Confirmer"
            style={{ width: "100%", margin: "0 0 10px" }}
          />
        </>
      )}
      <div className="actions">
        {active ? (
          <button className="sec danger" type="button" id="lk-off">
            Retirer le code
          </button>
        ) : (
          <button className="act" type="button" id="lk-on">
            Activer le code
          </button>
        )}
      </div>
    </>
  );
}
export function UsageSettings({
  rows,
  total,
  onReset,
}: {
  rows: { label: string; count: number; last: string }[];
  total: number;
  onReset: () => void;
}) {
  return (
    <>
      <h3>Ce que tu utilises</h3>
      <p style={{ fontSize: 14 }}>
        Compteur local des écrans, tests et outils ouverts, pour savoir quoi
        garder ou retirer. Rien n’est envoyé.
      </p>
      {rows.length ? (
        <>
          <table className="grid">
            <thead>
              <tr>
                <th>Élément</th>
                <th>Ouvertures</th>
                <th>Dernière</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <td>{r.label}</td>
                  <td>{r.count}</td>
                  <td>{r.last}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {total > 25 && (
            <p style={{ fontSize: 13, color: "var(--muted)" }}>
              {total - 25} autres éléments moins utilisés.
            </p>
          )}
        </>
      ) : (
        <p style={{ fontSize: 14 }}>Rien encore.</p>
      )}
      <div className="actions">
        <button className="sec" type="button" id="usg-reset" onClick={onReset}>
          Remettre à zéro
        </button>
      </div>
    </>
  );
}
interface Provider {
  id: string;
  title: string;
  help: string;
  hasKey: boolean;
  model: string;
  models: { id: string; label: string }[];
}
export function AISettings({
  providers,
  both,
  preferred,
  videoAlert,
  videoName,
  textName,
}: {
  providers: Provider[];
  both: boolean;
  preferred: string;
  videoAlert: number;
  videoName: string;
  textName: string;
}) {
  return (
    <>
      <h3>Intelligence artificielle (optionnelle)</h3>
      <p style={{ fontSize: 14 }}>
        Sans clé, l’appli fonctionne normalement. Les clés restent sur cet
        appareil : elles ne figurent ni dans les sauvegardes ni dans les
        exports. À saisir une fois sur chaque appareil.
      </p>
      {providers.map((p) => (
        <div style={{ margin: "12px 0 4px" }} key={p.id}>
          <label className="q" htmlFor={"ia-key-" + p.id}>
            {p.title}
          </label>
          <div
            style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}
          >
            <input
              type="password"
              id={"ia-key-" + p.id}
              autoComplete="off"
              placeholder={
                p.hasKey
                  ? "Clé enregistrée sur cet appareil"
                  : "Colle ta clé ici"
              }
              style={{ flex: 1, minWidth: 200 }}
            />
            <button className="sec" type="button" data-ia-save={p.id}>
              Enregistrer et tester
            </button>
            {p.hasKey && (
              <button className="sec danger" type="button" data-ia-del={p.id}>
                Retirer
              </button>
            )}
          </div>
          {p.hasKey && (
            <div style={{ marginTop: 8 }}>
              <label
                className="q"
                htmlFor={"ia-model-" + p.id}
                style={{ fontWeight: 600 }}
              >
                Modèle
              </label>
              <select
                id={"ia-model-" + p.id}
                data-ia-model={p.id}
                defaultValue={p.model}
                style={{ width: "100%", marginTop: 4 }}
              >
                {p.models.length ? (
                  p.models.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))
                ) : (
                  <option value={p.model}>
                    {p.model || "Choisi au premier usage"}
                  </option>
                )}
              </select>
            </div>
          )}
          <p style={{ fontSize: 13, color: "var(--muted)", margin: "6px 0 0" }}>
            {p.help}
          </p>
        </div>
      ))}
      {both && (
        <div style={{ marginTop: 12 }}>
          <label className="q">Texte (tests, résultats, rapports) avec</label>
          <div className="segc" id="ia-redac" style={{ marginTop: 6 }}>
            <button
              type="button"
              data-v="cla"
              className={preferred === "cla" ? "on" : ""}
            >
              Claude
            </button>
            <button
              type="button"
              data-v="gem"
              className={preferred === "gem" ? "on" : ""}
            >
              Gemini
            </button>
          </div>
        </div>
      )}
      <div style={{ marginTop: 12 }}>
        <label className="q" htmlFor="ia-vid">
          Alerte avant envoi d’une vidéo plus longue que (secondes)
        </label>
        <input
          type="number"
          id="ia-vid"
          min={1}
          max={600}
          defaultValue={videoAlert}
          style={{ width: "100%", marginTop: 6 }}
        />
      </div>
      <div className="box" style={{ marginTop: 12 }}>
        <div className="t">Qui fait quoi</div>
        <b>Vidéo :</b> {videoName}.<br />
        <b>Tests, résultats de profilage, rapports et comptes rendus :</b>{" "}
        {textName}
        {both
          ? ", avec un bouton « Comparer » pour voir le texte de l’autre, sans rien écraser"
          : ""}
        .<br />
        Chaque envoi demande un clic et l’accord de l’athlète.
      </div>
      <div className="box warn" style={{ marginTop: 12 }}>
        <div className="t">Données envoyées</div>Seulement si l’athlète a donné
        son accord (case de son profil). Sont retirés automatiquement : le nom
        de la personne, celui de l’entraîneur ou de l’enfant, les noms de tous
        les autres dossiers, l’équipe, les e-mails, les numéros et les « autres
        noms à masquer » du dossier. Un aperçu du texte s’affiche avant chaque
        envoi (réglage « Confidentialité »). Tout texte produit par l’IA est un brouillon à relire.
        Sans clé, les boutons et cartes IA sont masqués dans le reste de
        l’appli.
      </div>
    </>
  );
}
export function AIConsent() {
  return (
    <>
      <input type="checkbox" data-save="" id="ia-consent" />{" "}
      <span>
        <b>
          Accord de l’athlète (ou de son représentant légal s’il est mineur)
          pour l’analyse par IA.
        </b>{" "}
        Ses données (sans son nom) et ses vidéos peuvent être envoyées à Gemini
        ou Claude pour préparer le rapport. Recueilli oralement ou par écrit
        avant l’usage.
      </span>
    </>
  );
}
export function AIVideo() {
  return (
    <>
      <h3>Analyse vidéo par IA (Gemini)</h3>
      <p style={{ fontSize: 14 }}>
        Choisis une ou plusieurs vidéos (un fichier par angle). Gemini applique
        les instructions du Gem et les résultats du bilan, puis sa réponse
        s’inscrit dans « Retour brut du Gem ».
      </p>
      <input
        type="file"
        id="ia-vid-files"
        accept="video/*"
        multiple
        style={{ margin: "6px 0", maxWidth: "100%" }}
      />
      <div className="actions" style={{ margin: "8px 0 0" }}>
        <button className="act" type="button" id="ia-vid-go">
          Analyser avec Gemini
        </button>
      </div>
      <p
        id="ia-vid-status"
        style={{ fontSize: 13, color: "var(--muted)", margin: "8px 0 0" }}
        role="status"
      />
    </>
  );
}
export function AIReport() {
  return (
    <>
      <h3>
        Rédaction par IA <span className="badge b-vio">Brouillon à relire</span>
      </h3>
      <p style={{ fontSize: 14 }}>
        L’IA reprend la synthèse de l’outil, tes notes et l’analyse vidéo, et
        rédige le rapport. Relis et corrige le texte, puis coche la case pour
        l’utiliser dans le document imprimé.
      </p>
      <div className="actions" style={{ margin: "8px 0" }}>
        <button className="act" type="button" id="ia-rap-go">
          Rédiger avec l’IA
        </button>
        <button className="sec" type="button" id="ia-rap-cmp" hidden>
          Comparer
        </button>
      </div>
      <div id="ia-rap-cmpout" className="box" hidden />
      <p
        id="ia-rap-status"
        style={{ fontSize: 13, color: "var(--muted)", margin: "0 0 8px" }}
        role="status"
      />
      <textarea
        data-save=""
        id="ia-rapport"
        rows={14}
        placeholder="Le texte rédigé apparaîtra ici. Tu peux aussi l’écrire ou le corriger à la main."
      />
      <label className="chk" style={{ marginTop: 8 }}>
        <input type="checkbox" data-save="" id="ia-rapport-ok" /> Utiliser ce
        texte relu dans le rapport imprimé
      </label>
    </>
  );
}
export function AIComparison({
  provider,
  text,
  onUse,
  onClose,
}: {
  provider: string;
  text: string;
  onUse: () => void;
  onClose: () => void;
}) {
  return (
    <>
      <p className="tm-mut" style={{ fontSize: 13 }}>
        Comparaison : {provider}. Ce texte n’est pas enregistré tant que tu ne
        le choisis pas.
      </p>
      <textarea readOnly rows={12} style={{ width: "100%" }} value={text} />
      <div className="actions">
        <button type="button" className="sec" onClick={onUse}>
          Utiliser ce texte à la place
        </button>
        <button type="button" className="sec" onClick={onClose}>
          Fermer
        </button>
      </div>
    </>
  );
}
export function RestoreCopies({
  message,
  rows,
  onRestore,
}: {
  message: string;
  rows: { key: string; label: string; date: string; count: number | null }[];
  onRestore: (key: string) => void;
}) {
  return rows.length ? (
    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14 }}>
      {rows.map((r) => (
        <li style={{ margin: "8px 0" }} key={r.key}>
          <b>{r.label}</b>
          {r.date ? " · " + r.date : ""}
          {r.count != null
            ? " · " + r.count + " dossier" + (r.count > 1 ? "s" : "")
            : ""}{" "}
          <button
            type="button"
            className="sec"
            data-restore={r.key}
            onClick={() => onRestore(r.key)}
          >
            Restaurer
          </button>
        </li>
      ))}
    </ul>
  ) : (
    <p className="tm-mut" style={{ fontSize: 14 }}>
      {message}
    </p>
  );
}
