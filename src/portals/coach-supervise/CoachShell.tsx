import { CoachHeader } from "./Header";
import type { CoachHeaderProps } from "./Header";
import { CoachNav } from "./CoachNav";
import type { CoachNavProps } from "./CoachNav";
export function CoachShell({
  header,
  disclosure,
  warning,
  nav,
}: {
  header: CoachHeaderProps;
  disclosure: string;
  warning: string;
  nav?: CoachNavProps;
}) {
  return (
    <>
      {header.cabinet ? null : (
        <img
          className="sup-art sup-art-top no-print"
          src="/silhouettes.webp"
          width="1600"
          height="334"
          alt=""
          decoding="async"
        />
      )}
      <CoachHeader {...header} nav={!!nav} />
      {nav && <CoachNav {...nav} />}
      <p
        id="sup-msg"
        className="tm-hint no-print"
        role="status"
        aria-live="polite"
      />
      {warning && <p className="box warn">{warning}</p>}
      <div id="sup-holder">
        <div id="sup-delivery" />
        <div id="sup-view" />
        <div id="sup-result-extra" />
      </div>
      {header.cabinet ? null : (
        <img
          className="sup-art sup-art-bottom no-print"
          src="/silhouettes.webp"
          width="1600"
          height="334"
          alt=""
          decoding="async"
        />
      )}
      <footer className="sup-foot no-print">
        <p>
          {header.offer === "super"
            ? "Ne saisis jamais le nom d’un athlète : utilise un repère (initiales, numéro). "
            : ""}
          {disclosure}
          {header.offer === "athlete" && header.cabinet
            ? " Ces questionnaires sont des repères, pas des diagnostics : ils ne remplacent pas un avis médical. En cas de détresse : 3114 (24 h sur 24) ; en urgence : 15 ou 112."
            : header.offer === "athlete"
            ? " Ces questionnaires sont des repères, pas des diagnostics : ils ne remplacent pas un médecin, un psychologue ou un diététicien du sport. En cas de détresse : 3114 (24 h sur 24) ; en urgence : 15 ou 112."
            : header.offer === "coachsport"
              ? " Ces questionnaires sont des repères de travail, pas des diagnostics : ils ne remplacent pas l’avis d’un professionnel de santé. Parles-en avec ton accompagnant."
              : " Ces outils sont des repères de travail, pas des diagnostics : ils ne remplacent pas l’avis d’un professionnel de santé. Tu es responsable des données que tu recueilles."}
        </p>
        <div className="sup-bk no-print">
          <b>Sauvegarde de mes données</b>
          <p className="tm-mut" id="sup-bk-status" role="status" />
          <p className="tm-mut">
            Garde aussi ton lien personnel (message ou e-mail de ton accompagnant) : sans lui, tu ne peux pas rouvrir ton espace.
          </p>
          <div className="actions">
            <button type="button" className="sec" id="sup-bk-save">
              Sauvegarder mes données
            </button>
            <button type="button" className="sec" id="sup-bk-restore">
              Restaurer une sauvegarde
            </button>
            <input
              type="file"
              id="sup-bk-file"
              accept=".json,application/json"
              style={{ display: "none" }}
            />
          </div>
        </div>
        {header.full && (
          <p>
            <button type="button" className="sec danger" id="sup-wipe">
              Supprimer les passations de cet accès sur cet appareil
            </button>
          </p>
        )}
      </footer>
    </>
  );
}
export function DeliveryStatus({
  text,
  retry,
  onRetry,
}: {
  text: string;
  retry: boolean;
  onRetry: () => void;
}) {
  return (
    <p
      className="tm-hint no-print"
      id="sup-sent"
      role="status"
      style={{ margin: "8px 0" }}
    >
      {text}
      {retry && (
        <>
          {" "}
          <button className="sec" onClick={onRetry}>
            Réessayer l’envoi
          </button>
        </>
      )}
    </p>
  );
}
