import { useState } from "react";
interface Portrait {
  none: boolean;
  forces: { label: string; norm: number }[];
  tens: { label: string; norm: number }[];
  mv: { label: string; prev: number; cur: number; delta: number }[];
  date: string;
}
const fmt = (n: number) => String(Math.round(n * 10) / 10).replace(".", ",");
export function CoachResultTools({
  testId,
  sessionId,
  mode,
  canSend,
  complete,
  sent,
  status,
  portrait,
  signature,
  onSignature,
}: {
  testId: string;
  sessionId: string;
  mode: string;
  canSend: boolean;
  complete: boolean;
  sent: boolean;
  status: string;
  portrait: Portrait | null;
  signature: { nom: string; titre: string };
  onSignature: (key: string, value: string) => void;
}) {
  const [consent, setConsent] = useState(false);
  const base = testId + "/" + sessionId;
  return (
    <>
      <p id="sup-result-state" data-sid={sessionId} className="tm-hint">
        {status}
      </p>
      <div
        className="row"
        style={{ margin: "10px 0", gap: 8, flexWrap: "wrap" }}
      >
        <button
          type="button"
          className="sec"
          data-kit={testId}
          data-mode={mode}
          data-full="1"
        >
          Kit complet (PDF)
        </button>
        {canSend && (
          <>
            <button
              type="button"
              className="sec"
              data-send={base}
              disabled={!complete}
            >
              Envoyer à mon accompagnateur
            </button>
            <span className="tm-mut" id="sup-send-msg" role="status">
              {sent ? "Déjà transmise." : ""}
            </span>
          </>
        )}
      </div>
      <div
        style={{
          margin: "12px 0",
          padding: 12,
          border: "1px solid var(--line,#8884)",
          borderRadius: 10,
        }}
      >
        <b>Copier pour mon IA (facultatif)</b>
        <p className="tm-mut" style={{ margin: "6px 0" }}>
          Prépare un texte anonyme à coller toi-même dans l’outil d’IA de ton
          choix, pour comparer sa lecture avec la tienne. L’IA peut se tromper :
          seul ton avis de coach compte, et tu en restes responsable. Rien n’est
          envoyé par cette page.
        </p>
        <label
          style={{
            display: "flex",
            gap: 8,
            alignItems: "flex-start",
            margin: "8px 0",
          }}
        >
          <input
            type="checkbox"
            id="sup-ia-ok"
            style={{ marginTop: 3 }}
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
          />
          <span>
            Je comprends que l’IA peut se tromper, que c’est ma lecture qui
            décide, que le repère ne contient aucun nom, et que j’informe mon
            athlète de l’usage d’un outil d’IA.
          </span>
        </label>
        <button
          type="button"
          className="sec"
          id="sup-ia-copy"
          data-ia={base}
          disabled={!consent}
        >
          Copier pour mon IA
        </button>{" "}
        <span className="tm-mut" id="sup-ia-msg" role="status" />
      </div>
      {complete && (
        <div className="card no-print" style={{ margin: "12px 0" }}>
          {!portrait ? (
            <>
              <b>Portrait</b>
              <p className="tm-mut" style={{ margin: "6px 0" }}>
                Pas de portrait automatique pour ce test (réponses écrites ou
                sujet sensible) : la lecture se fait avec toi, pas dans un
                document remis.
              </p>
            </>
          ) : (
            <>
              <b>Portrait de l’athlète</b>
              <p className="tm-mut" style={{ margin: "4px 0 8px" }}>
                Construit à partir des résultats, sans IA, rien n’est envoyé. À
                relire avant de le remettre.
              </p>
              <p style={{ margin: "6px 0" }}>
                <b>
                  {portrait.none
                    ? "Ce qui tient le mieux"
                    : "Ce qui est déjà solide"}
                </b>
                <br />
                {portrait.forces
                  .map((x) => x.label + " (" + fmt(x.norm) + "/10)")
                  .join(" · ")}
              </p>
              {!!portrait.tens.length && (
                <p style={{ margin: "6px 0" }}>
                  <b>Ce qui mérite de l’attention</b>
                  <br />
                  {portrait.tens
                    .map((x) => x.label + " (" + fmt(x.norm) + "/10)")
                    .join(" · ")}
                </p>
              )}
              {!!portrait.mv.length && (
                <p style={{ margin: "6px 0" }}>
                  <b>Ce qui a bougé depuis le {portrait.date}</b>
                  {portrait.mv.map((x, i) => (
                    <span style={{ display: "block" }} key={i}>
                      {x.label} : {fmt(x.prev)} → {fmt(x.cur)} (
                      {x.delta > 0 ? "+" : ""}
                      {fmt(x.delta)})
                    </span>
                  ))}
                </p>
              )}
              <details style={{ margin: "10px 0" }}>
                <summary className="tm-mut">Mon nom sur le document</summary>
                <div className="grid g2" style={{ marginTop: 8 }}>
                  {(["nom", "titre"] as const).map((k) => (
                    <div key={k}>
                      <label className="q" htmlFor={"sg-" + k}>
                        {k === "nom" ? "Nom" : "Titre (facultatif)"}
                      </label>
                      <input
                        type="text"
                        id={"sg-" + k}
                        maxLength={60}
                        autoComplete="off"
                        defaultValue={signature[k]}
                        onChange={(e) => onSignature(k, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              </details>
              <div className="actions">
                <button type="button" className="act" data-pcr={base}>
                  Compte rendu pour mon athlète (PDF)
                </button>
                <button type="button" className="sec" data-pguide={base}>
                  Guide d’entretien pour moi (PDF)
                </button>
              </div>
              <span className="tm-mut" id="sup-pc-msg" role="status" />
            </>
          )}
        </div>
      )}
    </>
  );
}
