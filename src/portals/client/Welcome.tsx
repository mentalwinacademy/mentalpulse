export interface WelcomeProps {
  title: string;
  description: string;
  duration: string;
  recipient?: string;
  expires?: number;
  resume: boolean;
  saved: boolean;
  onStart: () => void;
}
export function Welcome({
  title,
  description,
  duration,
  recipient,
  expires,
  resume,
  saved,
  onStart,
}: WelcomeProps) {
  return (
    <div className="card" data-react-portal="client">
      <p className="eyebrow">Questionnaire personnel</p>
      <h1>{title}</h1>
      <p>{description}</p>
      <p>
        <b>Durée indicative :</b> {duration || "à ton rythme"}
      </p>
      <p>
        <b>Destination :</b> ton accompagnant, qui t’a envoyé ce lien
        {recipient ? ` · ${recipient}` : ""}. Tes réponses et ton identité sont
        chiffrées avant l’envoi.
      </p>
      <p>
        Tu peux t’interrompre et rouvrir le même lien sur cet appareil.
      </p>
      {expires ? (
        <p className="tm-mut">
          Lien valable jusqu’au {new Date(expires).toLocaleDateString("fr-FR")}.
        </p>
      ) : null}
      <p id="recipient-save" role="status">
        {saved
          ? "Brouillon enregistré sur cet appareil."
          : "Enregistrement local impossible : garde cette page ouverte jusqu’à l’envoi."}
      </p>
      <p>L’envoi a lieu uniquement quand tu choisis « Envoyer mes réponses ».</p>
      <button
        type="button"
        className="act"
        id="recipient-start"
        onClick={onStart}
      >
        {resume ? "Reprendre mes réponses" : "Commencer"}
      </button>
    </div>
  );
}
export interface ReceiptActions {
  onRetry?: () => void;
  onResume?: () => void;
  newLink?: boolean;
}
export function Receipt({
  title,
  text,
  onRetry,
  onResume,
  newLink = false,
}: { title: string; text: string; newLink?: boolean } & ReceiptActions) {
  return (
    <div className="card" data-react-portal="client">
      <h1 tabIndex={-1}>{title}</h1>
      <p>{text}</p>
      {newLink && <p>
        Pour obtenir un nouveau lien, contacte la personne qui te l’a envoyé.
      </p>}
      {onRetry ? (
        <button className="act" onClick={onRetry}>
          Réessayer
        </button>
      ) : null}
      {onResume ? (
        <button className="sec" onClick={onResume}>
          Reprendre le brouillon
        </button>
      ) : null}
    </div>
  );
}
