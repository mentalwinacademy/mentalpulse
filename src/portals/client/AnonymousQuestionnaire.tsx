export interface AnonymousProps {
  phase: string;
  questions: string[];
  options: string[];
  points: string[];
  gestures: string[];
  draft: Record<string, string | boolean>;
  busy: boolean;
  status: string;
  invalid?: string;
  onChange: (key: string, value: string | boolean) => void;
  onSend: () => void;
}
export function AnonymousQuestionnaire(p: AnonymousProps) {
  return (
    <div className="card" data-react-portal="anonymous">
      <h2>
        {p.phase === "debut"
          ? "Où en êtes-vous aujourd’hui ?"
          : p.phase === "fin"
            ? "Où en êtes-vous à la fin du parcours ?"
            : "Où en êtes-vous, trois mois après ?"}
      </h2>
      <p className="lead">
        Questionnaire anonyme de 2 à 3 minutes. Aucun nom, aucune adresse : vos
        réponses sont chiffrées avant l’envoi et seule la moyenne du groupe sera
        restituée.
      </p>
      <h3>Les deux dernières semaines</h3>
      {p.questions.map((q, i) => (
        <fieldset key={i} style={{ border: 0, padding: 0, margin: "0 0 12px" }}>
          <legend className="q">{q}</legend>
          <div
            className="segc"
            style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px" }}
          >
            {p.options.map((option, k) => (
              <label
                key={k}
                style={{ display: "flex", gap: 6, alignItems: "center" }}
              >
                <input
                  type="radio"
                  name={"m3w" + i}
                  value={k}
                  checked={!!p.draft["m3w" + i + "|" + k]}
                  aria-invalid={p.invalid === "m3w" + i || undefined}
                  aria-describedby={p.invalid === "m3w" + i ? "m3-st" : undefined}
                  onChange={() => p.onChange("m3w" + i + "|" + k, true)}
                />{" "}
                {option}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <h3>Aujourd’hui, de 0 à 10</h3>
      <div className="grid g2">
        {p.points.map((point, i) => (
          <div key={i}>
            <label className="q" htmlFor={"m3c" + i}>
              {point}
            </label>
            <select
              id={"m3c" + i}
              value={String(p.draft["m3c" + i] ?? "")}
              aria-invalid={p.invalid === "m3c" + i || undefined}
              aria-describedby={p.invalid === "m3c" + i ? "m3-st" : undefined}
              onChange={(e) => p.onChange("m3c" + i, e.target.value)}
            >
              <option value="">Choisir</option>
              {Array.from({ length: 11 }, (_, n) => (
                <option value={n} key={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      {p.phase !== "debut" && (
        <>
          <h3>
            {p.phase === "fin"
              ? "Les gestes que vous comptez tenir"
              : "Les gestes que vous tenez encore"}
          </h3>
          {p.gestures.map((gesture, i) => (
            <label className="chk" key={i}>
              <input
                type="checkbox"
                data-m3g={i}
                checked={!!p.draft["g" + i]}
                onChange={(e) => p.onChange("g" + i, e.target.checked)}
              />{" "}
              <span>{gesture}</span>
            </label>
          ))}
        </>
      )}
      <p id="m3-st" className="tm-hint" role="status">
        {p.status}
      </p>
      <div className="actions">
        <button
          type="button"
          className="act"
          id="m3-send"
          disabled={p.busy}
          onClick={p.onSend}
        >
          Envoyer, chiffré
        </button>
      </div>
    </div>
  );
}
