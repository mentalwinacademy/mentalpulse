import { useState } from "react";
export type Confirmation = {
  text?: string;
  date?: string;
  last?: string;
  older?: boolean;
  changes?: [string, string][];
  same?: number;
};
export function BackupConfirmation({
  title,
  content,
  okLabel,
  onDone,
}: {
  title: string;
  content: Confirmation;
  okLabel: string;
  onDone: (ok: boolean) => void;
}) {
  return (
    <div className="modal-box">
      <h3 id="cm-title">{title}</h3>
      <div id="cm-body" style={{ maxHeight: "55vh", overflow: "auto" }}>
        {content.text && <p>{content.text}</p>}
        {content.date && (
          <p>
            Sauvegarde du <b>{content.date}</b>.
            {content.last &&
              ` Dernière sauvegarde ou fusion sur cet appareil : ${content.last}.`}
          </p>
        )}
        {content.older && (
          <p className="box warn" style={{ padding: "8px 10px" }}>
            Cette sauvegarde est plus ancienne que la dernière faite ou
            fusionnée sur cet appareil. La fusion garde de toute façon le plus
            récent pour chaque athlète, mais vérifie que c'est le bon fichier.
          </p>
        )}
        {content.changes &&
          (content.changes.length ? (
            <ul style={{ paddingLeft: 18 }}>
              {content.changes.map(([name, change], i) => (
                <li key={i}>
                  <b>{name}</b> : {change}
                </li>
              ))}
            </ul>
          ) : (
            <p>
              Rien de nouveau : cet appareil a déjà tout ce que contient cette
              sauvegarde.
            </p>
          ))}
        {!!content.same && (
          <p style={{ color: "var(--muted)" }}>
            {content.same} athlète{content.same > 1 ? "s" : ""} identique
            {content.same > 1 ? "s" : ""}.
          </p>
        )}
      </div>
      <div className="actions" style={{ margin: "12px 0 0" }}>
        <button
          className="act"
          type="button"
          id="cm-ok"
          onClick={() => onDone(true)}
        >
          {okLabel}
        </button>
        <button
          className="sec"
          type="button"
          id="cm-no"
          onClick={() => onDone(false)}
        >
          Annuler
        </button>
      </div>
    </div>
  );
}
export function BackupPassphrase({
  message,
  onDone,
}: {
  message: string;
  onDone: (value: string | null) => void;
}) {
  const [password, setPassword] = useState("");
  return (
    <form
      className="modal-box"
      onSubmit={(e) => {
        e.preventDefault();
        onDone(password);
      }}
    >
      <h3>Fichier chiffré</h3>
      <p id="pm-msg">{message}</p>
      <input
        type="password"
        id="pm-in"
        autoComplete="off"
        aria-label="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <div className="actions" style={{ margin: "12px 0 0" }}>
        <button className="act" type="submit">
          Ouvrir
        </button>
        <button
          className="sec"
          type="button"
          id="pm-no"
          onClick={() => onDone(null)}
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
export function StorageFailure() {
  return (
    <>
      Les dernières modifications n'ont pas pu être enregistrées sur cet
      appareil (espace insuffisant ou stockage bloqué).{" "}
      <a href="#/reglages">Fais une sauvegarde complète maintenant</a>, puis
      libère de l'espace.
    </>
  );
}
export function ConcurrentEdit() {
  return (
    <>
      <b>Un autre onglet a modifié les données.</b> Recharge cette page pour ne
      pas écraser ses changements.{" "}
      <button
        type="button"
        className="sec"
        id="tab-reload"
        onClick={() => location.reload()}
      >
        Recharger
      </button>
    </>
  );
}
