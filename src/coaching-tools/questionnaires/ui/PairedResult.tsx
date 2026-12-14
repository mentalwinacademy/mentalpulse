import { Fragment } from "react";
export type PairedResultModel = {
  title?: string;
  message?: string;
  labels?: string[];
  first?: (number | null)[];
  second?: (number | null)[];
  legend?: string;
  lines?: string[];
  conclusion?: string;
  canevas?: boolean;
};
export function PairedResult({
  model: m,
  onCanevas,
}: {
  model: PairedResultModel;
  onCanevas: () => void;
}) {
  const labels = m.labels || [];
  const point = (i: number, value: number) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * i) / labels.length;
    return [
      260 + (Math.cos(angle) * 130 * value) / 10,
      204 + (Math.sin(angle) * 130 * value) / 10,
    ];
  };
  return (
    <>
      {m.title && (
        <div className="tm-rdw">
          <h4>{m.title}</h4>
          {m.message && <p className="tm-mut">{m.message}</p>}
          {labels.length > 0 && (
            <svg
              viewBox="0 0 520 400"
              width="100%"
              role="img"
              aria-label={m.title}
            >
              {[2.5, 5, 7.5, 10].map((v) => (
                <polygon
                  key={v}
                  className={v === 5 ? "tm-rd-thr" : "tm-rd-ring"}
                  points={labels.map((_, i) => point(i, v).join(",")).join(" ")}
                />
              ))}
              {labels.map((label, i) => {
                const [x, y] = point(i, 10),
                  [lx, ly] = point(i, 11.6),
                  c = Math.cos(
                    -Math.PI / 2 + (2 * Math.PI * i) / labels.length,
                  );
                return (
                  <Fragment key={i}>
                    <line
                      className="tm-rd-axis"
                      x1={260}
                      y1={204}
                      x2={x}
                      y2={y}
                    />
                    <text
                      className="tm-rd-lbl"
                      x={lx}
                      y={ly}
                      textAnchor={
                        Math.abs(c) < 0.2 ? "middle" : c > 0 ? "start" : "end"
                      }
                      dominantBaseline="middle"
                    >
                      {label}
                    </text>
                  </Fragment>
                );
              })}
              {[m.first, m.second].map(
                (values, j) =>
                  values && (
                    <g key={j}>
                      <polygon
                        points={values
                          .map((v, i) => point(i, v ?? 0).join(","))
                          .join(" ")}
                        fill={j ? "rgba(192,87,43,.08)" : "rgba(43,106,79,.15)"}
                        stroke={j ? "#c0572b" : "#2b6a4f"}
                        strokeWidth={2.5}
                        strokeDasharray={j ? "6 4" : undefined}
                      />
                      {values.map((v, i) => {
                        if (v === null) return null;
                        const [x, y] = point(i, v);
                        return (
                          <circle
                            key={i}
                            cx={x}
                            cy={y}
                            r={3.5}
                            fill={j ? "#c0572b" : "#2b6a4f"}
                          />
                        );
                      })}
                    </g>
                  ),
              )}
            </svg>
          )}
          {m.legend && <p className="tm-mut">{m.legend}</p>}
          {m.lines && (
            <ul>
              {m.lines.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          )}
          {m.conclusion && <p>{m.conclusion}</p>}
        </div>
      )}
      {m.canevas && (
        <p className="no-print" style={{ marginTop: 12 }}>
          <button
            type="button"
            className="sec"
            id="pr-canevas"
            onClick={onCanevas}
          >
            Canevas d'entretien (PDF)
          </button>{" "}
          <span className="tm-mut">
            Pour toi seul : questions construites sur les écarts de ce dossier.
          </span>
        </p>
      )}
    </>
  );
}
