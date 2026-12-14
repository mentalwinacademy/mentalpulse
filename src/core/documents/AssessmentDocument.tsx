import { PlainMarkdown } from "../../ui/PlainMarkdown";
export type DocumentBlock = {
  kind: "paragraph" | "heading" | "list" | "table";
  text?: string;
  label?: string;
  muted?: boolean;
  items?: string[];
  ordered?: boolean;
  columns?: string[];
  rows?: string[][];
};
export type AssessmentDocumentModel = {
  title: string;
  subtitle: string;
  blocks: DocumentBlock[];
};
export function AssessmentDocument({
  model,
  ai,
}: {
  model: AssessmentDocumentModel;
  ai?: string;
}) {
  return (
    <>
      <div className="fh">
        <div>
          <h3>{model.title}</h3>
          <div className="fs">{model.subtitle}</div>
        </div>
        <div className="fs">Mental Win</div>
      </div>
      {ai ? (
        <>
          <PlainMarkdown text={ai} />
          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 10 }}>
            Rédaction assistée par IA, relue et validée par le coach.
          </p>
        </>
      ) : (
        model.blocks.map((b, i) => {
          if (b.kind === "heading") return <h4 key={i}>{b.text}</h4>;
          if (b.kind === "list") {
            const List = b.ordered ? "ol" : "ul";
            return (
              <List key={i}>
                {b.items?.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </List>
            );
          }
          if (b.kind === "table")
            return (
              <table key={i}>
                <thead>
                  <tr>
                    {b.columns?.map((c, j) => (
                      <th key={j}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows?.map((r, j) => (
                    <tr key={j}>
                      {r.map((c, k) => (
                        <td key={k}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            );
          return (
            <p
              key={i}
              style={
                b.muted ? { fontSize: 13, color: "var(--muted)" } : undefined
              }
            >
              {b.label && (
                <>
                  <b>{b.label}</b>{" "}
                </>
              )}
              {b.text}
            </p>
          );
        })
      )}
    </>
  );
}
