import { useState } from "react";
const essential = new Set(["n", "cs", "bs", "smash", "carry", "total"]);
type Club = {
  name: string;
  fields: {
    key: string;
    label: string;
    unit: string;
    signed: boolean;
    value: string;
    dispersion: string;
  }[];
};
export function GolfRadar({
  clubs,
  onEdit,
  onRemove,
}: {
  clubs: Club[];
  onEdit: (index: number, key: string, value: string) => void;
  onRemove: (index: number) => void;
}) {
  const [draft, setDraft] = useState(clubs);
  function edit(index: number, key: string, value: string) {
    setDraft((items) =>
      items.map((c, i) =>
        i !== index
          ? c
          : key === "club"
            ? { ...c, name: value }
            : {
                ...c,
                fields: c.fields.map((f) =>
                  f.key === key ? { ...f, value, dispersion: "" } : f,
                ),
              },
      ),
    );
    onEdit(index, key, value);
  }
  return (
    <>
      {draft.length ? (
        draft.map((club, index) => (
          <div key={index} className="card r10-club" style={{ marginBottom: 10 }}>
            <div
              style={{
                display: "flex",
                gap: 8,
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <input
                type="text"
                data-r10={index}
                data-k="club"
                value={club.name}
                onChange={(e) => edit(index, "club", e.target.value)}
                placeholder="Club (ex. Fer 7)"
                style={{ flex: 1, minWidth: 0 }}
              />
              <button
                type="button"
                className="sec no-print"
                data-r10del={index}
                onClick={() => onRemove(index)}
              >
                Retirer
              </button>
            </div>
            <div className="r10-fields" aria-label="Mesures essentielles">
              {club.fields.filter(f => essential.has(f.key)).map((f) => (
                <div key={f.key}>
                  <label
                    className="q"
                    htmlFor={`r10-${index}-${f.key}`}

                  >
                    {f.label}
                    {f.unit ? ` (${f.unit})` : ""}
                  </label>
                  <input
                    id={`r10-${index}-${f.key}`}
                    type="text"
                    inputMode={f.key === "n" ? "numeric" : f.signed ? undefined : "decimal"}
                    autoComplete="off"
                    data-r10={index}
                    data-k={f.key}
                    value={f.value}
                    onChange={(e) => edit(index, f.key, e.target.value)}
                  />
                  {f.dispersion && (
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>
                      dispersion ± {f.dispersion}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <details className="r10-advanced">
              <summary>Mesures avancées : trajectoire, angles et spin</summary>
              <p className="lead">Les écarts et les angles acceptent les valeurs négatives. Tu peux saisir une virgule pour les décimales.</p>
              <div className="r10-fields">
                {club.fields.filter(f => !essential.has(f.key)).map((f) => (
                <div key={f.key}>
                  <label
                    className="q"
                    htmlFor={`r10-${index}-${f.key}`}

                  >
                    {f.label}
                    {f.unit ? ` (${f.unit})` : ""}
                  </label>
                  <input
                    id={`r10-${index}-${f.key}`}
                    type="text"
                    inputMode={f.key === "n" ? "numeric" : f.signed ? undefined : "decimal"}
                    autoComplete="off"
                    data-r10={index}
                    data-k={f.key}
                    value={f.value}
                    onChange={(e) => edit(index, f.key, e.target.value)}
                  />
                  {f.dispersion && (
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>
                      dispersion ± {f.dispersion}
                    </div>
                  )}
                </div>
                ))}
              </div>
            </details>
          </div>
        ))
      ) : (
        <p style={{ color: "var(--muted)" }}>
          Aucun club : importer un fichier ou ajouter un club.
        </p>
      )}
    </>
  );
}
export function GolfReadings({
  items,
}: {
  items: { title: string; lines: string[] }[];
}) {
  return (
    <>
      {items.length ? (
        items.map((item, i) => (
          <div key={i} className="box">
            <div className="t">{item.title}</div>
            <ul style={{ margin: "4px 0 0" }}>
              {item.lines.map((line, j) => (
                <li key={j}>{line}</li>
              ))}
            </ul>
          </div>
        ))
      ) : (
        <p style={{ color: "var(--muted)" }}>
          Renseigner au moins un club pour obtenir la lecture.
        </p>
      )}
    </>
  );
}
export function GolfCrosscheck({ items }: { items: [string, string][] }) {
  return items.length ? (
    <ul>
      {items.map(([label, text], i) => (
        <li key={i}>
          <b>{label} :</b> {text}
        </li>
      ))}
    </ul>
  ) : (
    <p style={{ color: "var(--muted)" }}>
      Les résultats des autres pages (écran physique, tempo, vidéo, ressenti,
      point signalé par le prof) s'afficheront ici.
    </p>
  );
}
