import { APP_VERSION } from '../../../app/version';
export function PageVReglages() {
  return (
    <section className="mod view" id="v-reglages" hidden>
      <div className="page-head">
        <h1>{"Réglages et sauvegarde"}</h1>
        <p>
          {
            "Les dossiers restent sur cet appareil. Rien n'est envoyé en ligne sans ton accord (IA facultative)."
          }
        </p>
      </div>
      <div className="card" aria-label="État de mes données">
        <h2 style={{marginTop:0}}>Mes données</h2>
        <p>Enregistrement local : consulte le statut affiché en haut de l’écran.</p>
        <p id="externalBackup">Vérification de la dernière sauvegarde complète…</p>
        <p className="tm-mut">Les copies de secours sur cet appareil ne protègent pas d’une perte de l’appareil.</p>
        <div className="actions"><a className="act" href="#/reglages/donnees">Sauvegarder</a><button type="button" className="sec" id="dataImport">Restaurer un fichier</button></div>
      </div>
      <nav className="settings-sections" aria-label="Rubriques des réglages">
        {[["donnees","Données"],["securite","Sécurité"],["utilisation","Utilisation"],["integrations","Intégrations"],["installation","Installation"]].map(([id,label]) => <a className="sec" key={id} href={"#/reglages/"+id}>{label}</a>)}
        <a className="sec" href="#/notice">Notice d’utilisation</a>
      </nav>
      <p className="settings-backup-reminder"><span id="lastBackup">Aucune sauvegarde complète enregistrée.</span> <a href="#/reglages/donnees">Ouvrir la sauvegarde</a></p>
      <div className="card">
        <h3>{"Sauvegarde"}</h3>

        <p id="backupScope" className="tm-mut"></p>
        <fieldset className="bk-mode">
          <legend>{"Protection du fichier"}</legend>
          <label className="chk">
            <input
              type="radio"
              name="bk-mode"
              defaultValue="encrypted"
              defaultChecked
            />
            <span>{"Chiffré (recommandé)"}</span>
          </label>
          <label className="chk">
            <input type="radio" name="bk-mode" defaultValue="plain" />
            <span>{"Non chiffré"}</span>
          </label>
        </fieldset>
        <div className="bk-enc" id="bkEncryption" style={{ margin: "12px 0" }}>
          <p style={{ fontSize: "14px" }}>
            {
              "Ton mot de passe protège les données du fichier. Garde-le : il n’est ni enregistré ni récupérable. Sans lui, le fichier restera illisible."
            }
          </p>
          <label className="q" htmlFor="bk-pass">
            {"Mot de passe"}
          </label>
          <input
            type="password"
            id="bk-pass"
            autoComplete="new-password"
            style={{ width: "100%" }}
            placeholder="8 caractères minimum, de préférence une phrase"
          />
          <label className="q" htmlFor="bk-pass2" style={{ marginTop: "8px" }}>
            {"Répète le mot de passe"}
          </label>
          <input
            type="password"
            id="bk-pass2"
            autoComplete="new-password"
            style={{ width: "100%" }}
          />
          <p style={{ fontSize: "13px", color: "var(--muted)" }}>
            {
            "S’applique à la sauvegarde complète et à l’export d’un dossier. À l’import d’un fichier chiffré, l’appli demande le mot de passe."
            }
          </p>
        </div>
        <p id="bkPlainHint" className="box warn" hidden>
          {
            "Le fichier sera lisible sans mot de passe. Les clés des liens en attente seront retirées."
          }
        </p>
        <div className="actions">
          <button className="act" id="bExportAll" type="button">
            {"Sauvegarde complète"}
          </button>
          <button className="sec" id="bExport" type="button">
            {"Exporter le dossier actuel"}
          </button>
          <button className="sec" id="bImport" type="button">
            {"Importer un fichier"}
          </button>
        </div>
        <input
          type="file"
          id="fImport"
          accept=".json,.txt,application/json,text/plain"
          hidden
        />
        <p style={{ fontSize: "13px", color: "var(--muted)" }}>
          {
            "Range les fichiers dans ton Drive. Un dossier importé dont l'athlète existe déjà peut remplacer sa fiche."
          }
        </p>
      </div>
      <div className="card" style={{ marginTop: "12px" }}>
        <h3>{"Sauvegarde automatique dans un dossier"}</h3>
        <div id="autoBox"></div>
      </div>
      <div className="card" style={{ marginTop: "12px" }}>
        <h3>{"Copies de secours sur l'appareil"}</h3>
        <p style={{ fontSize: "14px" }}>
          {
            "L'appli garde une copie avant chaque import et chaque migration de stockage, puis au plus une fois par jour (trois copies tournantes). Elles servent à revenir en arrière si un import s'est mal passé ; elles ne remplacent pas la sauvegarde complète sur ton Drive."
          }
        </p>
        <div id="restoreList">
          <p className="tm-mut" style={{ fontSize: "14px" }}>
            {"Recherche des copies…"}
          </p>
        </div>
      </div>
      <div className="card" style={{ marginTop: "12px" }}>
        <h3>{"Stockage sur l'appareil"}</h3>
        <p id="storageInfo">{"Vérification…"}</p>
        <p
          id="storageGauge"
          style={{ fontSize: "14px", color: "var(--muted)" }}
        ></p>
      </div>
      <div className="card" style={{ marginTop: "12px" }}>
        <h3>{"Installer l'appli"}</h3>
        <p>
          <button className="act" id="bInstall" type="button" hidden>
            {"Installer ADN Win"}
          </button>
        </p>
        <p style={{ fontSize: "14px" }}>
          <b>{"iPhone, iPad :"}</b>
          {" dans Safari, bouton Partager puis « Sur l'écran d'accueil »."}
          <br />
          <b>{"Android :"}</b>
          {" dans Chrome, menu puis « Installer l'application »."}
        </p>
      </div>
      <div className="card" style={{ marginTop: "12px" }}>
        <h3>{"À propos"}</h3>
        <p>{"Mental Win · #SenseïDarius"}</p>
        <p>
          <a
            href="https://www.mentalwin.fr/"
            target="_blank"
            rel="noopener"
            aria-label="Site Mental Win — s’ouvre dans un nouvel onglet"
          >
            {"Site Mental Win"}
          </a>
        </p>
      </div>
      <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "14px" }}>
        {"ADN Win " + APP_VERSION}
      </p>
    </section>
  );
}
