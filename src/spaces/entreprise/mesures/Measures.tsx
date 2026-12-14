export interface MeasuresProps {
  phase: string;
  phaseLabel: string;
  phases: { id: string; title: string; count: number }[];
  planned: number | null;
  count: number;
  paper: number;
  invited?: number;
  live: boolean;
  exists: boolean;
  expires: string;
  url: string;
  large: boolean;
  qr: { size: number; path: string } | null;
  comparison: string;
  who: string[];
  cursors: string[];
  lastPaper: boolean;
}
export function Measures({
  phase,
  phaseLabel,
  phases,
  planned,
  count,
  paper,
  invited,
  live,
  exists,
  expires,
  url,
  large,
  qr,
  comparison,
  who,
  cursors,
  lastPaper,
}: MeasuresProps) {
  const phone = count - paper;
  if (large && live)
    return (
      <div style={{ textAlign: "center" }} data-react-enterprise="measures-qr">
        <p>
          <button data-act="m3big">‹ Retour</button>
        </p>
        <h2>{phaseLabel} : scannez pour répondre</h2>
        <p>Questionnaire anonyme, 3 minutes, sans nom.</p>
        {qr ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox={`0 0 ${qr.size} ${qr.size}`}
            width={Math.min(560, Math.floor(innerWidth * 0.9))}
            role="img"
            aria-label="QR code du lien anonyme"
            shapeRendering="crispEdges"
            style={{ background: "#fff", maxWidth: "100%", height: "auto" }}
          >
            <path d={qr.path} fill="#000" />
          </svg>
        ) : null}
        <p className="en-mut">
          {phone} réponse{phone > 1 ? "s" : ""} reçue{phone > 1 ? "s" : ""} sur
          le téléphone
        </p>
      </div>
    );
  const validPlanned =
    planned != null && Number.isInteger(planned) && planned >= 6;
  return (
    <div data-react-enterprise="measures">
      <p className="en-mut">
        Trois moments, un lien par moment : chacun répond sur son téléphone,
        sans nom (WHO-5, quatre curseurs
        {phase === "debut"
          ? ""
          : `, gestes${phase === "fin" ? " envisagés" : " tenus"}`}
        ). Réponses chiffrées, ramenées ici, 30 jours au plus sur le serveur.
        Crée le lien au moment de l’utiliser. Questionnaire de l’appli, À TESTER
        et à relire. En salle : chacun répond de son côté, sans regarder l’écran
        du voisin, et la carte papier reste possible.
      </p>
      <p>
        {phases.map((row) => (
          <button
            key={row.id}
            className={`${row.id === phase ? "pr " : ""}sm`}
            data-act="m3ph"
            data-p={row.id}
          >
            {row.title}
            {row.count ? ` (${row.count})` : ""}
          </button>
        ))}
      </p>
      {planned != null && planned > 0 && planned < 6 ? (
        <div className="en-card">
          <b>Groupe de moins de 6 personnes</b>
          <p className="en-mut">
            Avec {planned} participant{planned > 1 ? "s" : ""}, l’anonymat
            n’existe pas : chacun reconnaît les autres et une moyenne
            reviendrait aux réponses individuelles. Aucune moyenne ne sera
            restituée. Voie à suivre : une mesure nominative avec accord de
            chaque personne (un dossier par personne dans l’espace Cabinet,
            WHO-5 ou Humeur et bien-être envoyé par lien, comparaison début /
            fin / 3 mois dans son dossier), sans transmettre de chiffres à
            l’entreprise. Pour l’entreprise : une restitution qualitative
            (thèmes, recommandations d’organisation), relue avec les personnes
            avant l’envoi.
          </p>
        </div>
      ) : null}
      {!exists && validPlanned ? (
        <>
          <p>
            <label>
              Nombre de participants à qui tu l’envoies (6 à 60)
              <input
                type="number"
                min="6"
                max="60"
                id="m3n"
                defaultValue={planned}
              />
            </label>
          </p>
          <p>
            <button className="pr" data-act="m3new">
              Créer le lien « {phaseLabel} »
            </button>
          </p>
        </>
      ) : exists ? (
        live ? (
          <>
            <p>
              <input
                type="text"
                readOnly
                id="m3url"
                value={url}
                aria-label="Lien anonyme"
                onFocus={(e) => e.target.select()}
              />
            </p>
            <p>
              <button data-act="m3copy">Copier le lien</button>
              <button className="pr" data-act="m3big">
                Afficher le QR code en grand
              </button>
              <button data-act="m3poll">Relever maintenant</button>
              <button className="warn" data-act="m3close">
                Clôturer le lien
              </button>
            </p>
            <p className="en-mut">
              Valable jusqu’au {expires}. Une relance générale suffit, jamais
              nominative.
            </p>
          </>
        ) : (
          <p className="en-mut">Lien clôturé ou expiré.</p>
        )
      ) : null}
      {!exists && !validPlanned ? (
        <>
          <p>
            Le lien anonyme nécessite un groupe prévu d’au moins 6 personnes. Si
            l’effectif a changé, corrige la mission ; aucune valeur n’est
            augmentée automatiquement.
          </p>
          <button data-act="editrun">Corriger l’effectif prévu</button>
        </>
      ) : null}
      <p className="en-mut">
        {exists ? `${invited} personnes invitées. ` : ""}Les moyennes
        nécessitent au moins 6 réponses effectivement reçues par moment.
      </p>
      <h3>
        {count} réponse{count > 1 ? "s" : ""}
        {paper ? ` dont ${paper} carte${paper > 1 ? "s" : ""} papier` : ""}
      </h3>
      {count < 6 ? (
        <p className="en-mut">
          Moins de 6 réponses : aucune moyenne n’est affichée ni restituée, pour
          qu’aucune personne ne soit reconnaissable.
        </p>
      ) : null}
      <details>
        <summary>Ajouter une carte papier (sans nom)</summary>
        <div className="en-g">
          {who.map((text, index) => (
            <label key={"w" + index}>
              WHO-5 · {text} (0 à 5)
              <input type="number" min="0" max="5" data-pw={index} />
            </label>
          ))}
          {cursors.map((text, index) => (
            <label key={"c" + index}>
              {text} (0 à 10)
              <input type="number" min="0" max="10" data-pc={index} />
            </label>
          ))}
        </div>
        <p>
          <button data-act="m3add">Ajouter cette carte</button>
          {lastPaper ? (
            <button data-act="m3undo">Retirer la dernière carte papier</button>
          ) : null}
        </p>
      </details>
      {comparison ? (
        <>
          <h3>Restitution comparée</h3>
          <pre
            style={{
              whiteSpace: "pre-wrap",
              fontFamily: "inherit",
              background: "var(--surface2)",
              padding: 10,
              borderRadius: 10,
            }}
          >
            {comparison}
          </pre>
          <p>
            <button className="pr" data-act="m3txt">
              Copier la restitution
            </button>
          </p>
        </>
      ) : null}
    </div>
  );
}
