import type { Review } from "../domain/restitution";
export interface ReviewProps {
  review: Review;
  individual: boolean;
  duration: number | null;
  planned: number;
  themes: string[];
  preview: string;
  errors: Record<string, string>;
  saveState: string;
  remember: (review: Review) => void;
}
export function SessionReview({
  review: b,
  individual: ind,
  duration,
  planned,
  themes,
  preview,
  errors,
  saveState,
  remember,
}: ReviewProps) {
  const text = (field: "ok" | "adj" | "inc" | "rec", label: string) => (
    <label>
      {label}
      <textarea
        data-b={field}
        value={b[field] || ""}
        onChange={(e) => remember({ ...b, [field]: e.target.value })}
      />
    </label>
  );
  return (
    <div
      data-react-enterprise="review"
      onInput={(e) => e.stopPropagation()}
      onChange={(e) => e.stopPropagation()}
    >
      <p className="en-mut">
        {duration != null
          ? `Durée réelle ${duration} min sur ${planned} prévues. `
          : ""}
        {ind
          ? "Sans nom. Ce bilan reste réservé au praticien."
          : "Aucun nom, aucun propos individuel."}
      </p>
      <section className="en-card">
        <h3>
          {ind
            ? "Bilan individuel — réservé au praticien"
            : "Informations collectives — incluses dans la restitution"}
        </h3>
        <div className="en-g en-bilan-fields">
          {(["n", "temp"] as const).map((field) => (
            <label key={field}>
              {field === "n"
                ? "Participants présents"
                : ind
                  ? "Repère de séance, de 0 à 10 (interne)"
                  : "Ambiance du groupe, de 0 à 10"}
              <input
                type="number"
                min="0"
                max={field === "temp" ? 10 : undefined}
                step={field === "n" ? 1 : "any"}
                aria-describedby={`en-error-${field}`}
                aria-invalid={!!errors[field]}
                data-b={field}
                value={b[field] ?? ""}
                onChange={(e) =>
                  remember({
                    ...b,
                    [field]:
                      e.target.value === "" ? null : Number(e.target.value),
                  })
                }
              />
              <span
                id={`en-error-${field}`}
                className="en-field-error"
                aria-live="polite"
              >
                {errors[field] || ""}
              </span>
            </label>
          ))}
        </div>
        <h3>Thèmes qui sont revenus</h3>
        {themes.map((theme) => (
          <label className="en-tk" key={theme}>
            <input
              type="checkbox"
              data-theme={theme}
              checked={(b.themes || []).includes(theme)}
              onChange={(e) =>
                remember({
                  ...b,
                  themes: e.target.checked
                    ? [...(b.themes || []), theme]
                    : (b.themes || []).filter((x) => x !== theme),
                })
              }
            />
            <span>{theme}</span>
          </label>
        ))}
        {text("ok", "Ce qui a bien fonctionné")}
        {text("adj", "À ajuster la prochaine fois")}
      </section>
      <section className="en-card">
        <h3>Notes internes — exclues de la restitution</h3>
        {text("inc", "Incident ou point de vigilance (sans noms)")}
        <label className="en-tk">
          <input
            type="checkbox"
            data-bc="exit"
            checked={!!b.exit}
            onChange={(e) => remember({ ...b, exit: e.target.checked })}
          />
          <span>Un cas de sortie a été déclenché</span>
        </label>
      </section>
      <section className="en-card">
        <h3>
          {ind
            ? "Pistes de travail — réservées au praticien"
            : "Recommandations collectives — incluses dans la restitution"}
        </h3>
        {text(
          "rec",
          ind
            ? "Pistes pour la prochaine séance (internes)"
            : "Recommandations pour l’entreprise (organisation, pas de personnes)",
        )}
      </section>
      <p className="en-mut" data-en-save role="status">
        {saveState}
      </p>
      <p className="en-g">
        <button className="pr" data-act="done">
          Marquer terminée
        </button>
        <button data-act="copy">
          {ind
            ? "Copier le rappel de confidentialité"
            : "Copier la restitution"}
        </button>
      </p>
      {ind ? (
        <>
          <p className="en-al">
            Les détails de cet entretien sont exclus des sorties collectives.
            Pour un partage intentionnel, rédige des suites générales sans
            propos individuel.
          </p>
          <button data-v="resto">Rédiger les suites générales publiques</button>
        </>
      ) : null}
      <h3>
        {ind ? "Protection du partage" : "Restitution collective (aperçu)"}
      </h3>
      <p className="en-mut">
        Relis ce texte avant de le remettre. Les notes internes et les notes
        prises pendant les étapes n’y figurent pas.
      </p>
      <pre
        id="en-restit-preview"
        style={{
          whiteSpace: "pre-wrap",
          fontFamily: "inherit",
          background: "var(--surface2)",
          padding: 10,
          borderRadius: 10,
        }}
      >
        {preview}
      </pre>
    </div>
  );
}
