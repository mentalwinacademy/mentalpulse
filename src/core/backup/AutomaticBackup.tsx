export type AutomaticBackupState = {
  enabled: boolean;
  keep: number;
  info: string;
  canDirectory: boolean;
  directory: string;
  directoryGranted: boolean;
  canDrive: boolean;
  clientConfigured: boolean;
  drive: boolean;
  driveReady: boolean;
  driveInfo: string;
  folder: string;
  wanted: boolean;
};
export function AutomaticBackup({ state: s }: { state: AutomaticBackupState }) {
  return (
    <>
      {!s.enabled ? (
        <>
          <p style={{ fontSize: 14 }}>
            Un nouveau fichier chiffré daté est ajouté à chaque sauvegarde
            (jamais d'écrasement, les {s.keep} plus récents sont gardés). Au
            démarrage, la plus récente est proposée à la fusion. Choisis une
            mot de passe (le même sur tous tes appareils), puis une ou deux
            destinations.
          </p>
          <label className="q" htmlFor="au-pass">
            Mot de passe
          </label>
          <input
            type="password"
            id="au-pass"
            autoComplete="new-password"
            style={{ width: "100%" }}
            placeholder="8 caractères minimum"
          />
          <label className="q" htmlFor="au-pass2" style={{ marginTop: 8 }}>
            Répète le mot de passe
          </label>
          <input
            type="password"
            id="au-pass2"
            autoComplete="new-password"
            style={{ width: "100%" }}
          />
          <p className="tm-mut" style={{ fontSize: 13 }}>
            Pour fonctionner sans te la demander, elle est gardée sur cet
            appareil. Elle protège les fichiers sur le Drive, pas l'appareil.
          </p>
        </>
      ) : (
        <p className="tm-mut" style={{ fontSize: 14 }}>
          Mot de passe enregistré sur cet appareil.
        </p>
      )}
      {s.info && <p className="box warn">{s.info}</p>}
      <h4 style={{ margin: "14px 0 4px" }}>Dossier de l'ordinateur</h4>
      {!s.canDirectory ? (
        <p className="tm-mut" style={{ fontSize: 14 }}>
          Chrome ou Edge sur ordinateur seulement.
        </p>
      ) : s.directory ? (
        <>
          <p>
            Actif : dossier « {s.directory} ».
            {!s.directoryGranted && (
              <span className="tm-mut">
                {" "}
                Autorisation à renouveler pour cette session.
              </span>
            )}
          </p>
          <div className="actions">
            {!s.directoryGranted && (
              <button className="act" type="button" data-au="dgrant">
                Autoriser pour cette session
              </button>
            )}
            <button className="sec" type="button" data-au="doff">
              Désactiver
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="tm-mut" style={{ fontSize: 14 }}>
            Par exemple ton dossier Drive synchronisé sur l'ordinateur.
          </p>
          <div className="actions">
            <button className="act" type="button" data-au="dpick">
              Choisir le dossier
            </button>
          </div>
        </>
      )}
      <h4 style={{ margin: "14px 0 4px" }}>Google Drive</h4>
      {!s.canDrive ? (
        <p className="tm-mut" style={{ fontSize: 14 }}>
          Indisponible ici.
        </p>
      ) : !s.clientConfigured ? (
        <>
          <p className="tm-mut" style={{ fontSize: 14 }}>
            Colle l'identifiant client Google (fourni à la création du projet
            Google Cloud). Ce n'est pas un secret.
          </p>
          <input
            type="text"
            id="au-cid"
            autoComplete="off"
            style={{ width: "100%" }}
            placeholder="xxxx.apps.googleusercontent.com"
            aria-label="Identifiant client Google"
          />
          <div className="actions">
            <button className="act" type="button" data-au="gon">
              Enregistrer et connecter
            </button>
          </div>
        </>
      ) : s.drive ? (
        <>
          <p>
            Actif : dossier « {s.folder} » dans ton Drive.{" "}
            <span className="tm-mut">
              {s.driveReady ? "Connecté." : "Connexion à renouveler."}
            </span>
          </p>
          {s.driveInfo && (
            <p className="tm-mut" style={{ fontSize: 14 }}>
              {s.driveInfo}
            </p>
          )}
          <div className="actions">
            {!s.driveReady && (
              <button className="act" type="button" data-au="gconn">
                Se reconnecter à Google
              </button>
            )}
            <button className="sec" type="button" data-au="goff">
              Désactiver
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="tm-mut" style={{ fontSize: 14 }}>
            Les sauvegardes vont dans un dossier « {s.folder} » de ton Drive ;
            l'appli ne voit que ses propres fichiers.
          </p>
          {s.driveInfo && <p className="box warn">{s.driveInfo}</p>}
          <div className="actions">
            <button className="act" type="button" data-au="gon">
              Connecter Google Drive
            </button>
          </div>
        </>
      )}
      {s.wanted && (
        <div className="actions" style={{ marginTop: 14 }}>
          <button className="sec" type="button" data-au="now">
            Sauvegarder maintenant
          </button>
          <button className="sec" type="button" data-au="load">
            Chercher la dernière sauvegarde
          </button>
          <button className="sec" type="button" data-au="forget">
            Tout désactiver et oublier le mot de passe
          </button>
        </div>
      )}
    </>
  );
}
