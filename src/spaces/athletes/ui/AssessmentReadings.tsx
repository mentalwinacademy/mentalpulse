export type Reading = {
  title?: string;
  text?: string;
  tone?: string;
  paragraphs?: { text: string; muted?: boolean }[];
  list?: string[];
  ordered?: boolean;
  disclaimer?: boolean;
};
export function ReadingContent({ reading }: { reading: Reading }) {
  const List = reading.ordered ? "ol" : "ul";
  return (
    <>
      {reading.title && <div className="t">{reading.title}</div>}
      {reading.text}
      {reading.list && (
        <List>
          {reading.list.map((text, i) => (
            <li key={i}>{text}</li>
          ))}
        </List>
      )}
      {reading.paragraphs?.map((p, i) => (
        <p
          key={i}
          style={{
            margin: "6px 0 0",
            color: p.muted ? "var(--muted)" : undefined,
          }}
        >
          {p.text}
        </p>
      ))}
      {reading.disclaimer && (
        <>
          {" "}
          <i>Une ouverture, pas un diagnostic.</i>
        </>
      )}
    </>
  );
}
export function ReadingBoxes({ items }: { items: Reading[] }) {
  return (
    <>
      {items.map((item, i) => (
        <div key={i} className={"box" + (item.tone ? " " + item.tone : "")}>
          <ReadingContent reading={item} />
        </div>
      ))}
    </>
  );
}
export function GolfSynthesis({
  posture,
  failures,
}: {
  posture?: string;
  failures: { title: string; tendency: string; correction: string }[];
}) {
  return (
    <>
      {posture && (
        <div className="box">
          <div className="t">Tendance posturale</div>
          {posture}
        </div>
      )}
      {failures.length ? (
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th style={{ width: "22%" }}>Échec</th>
                <th>Tendance de swing</th>
                <th style={{ width: "28%" }}>Correctif</th>
              </tr>
            </thead>
            <tbody>
              {failures.map((f, i) => (
                <tr key={i}>
                  <td>
                    <b>{f.title}</b>
                  </td>
                  <td>{f.tendency}</td>
                  <td>{f.correction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="box ok">
          Pas de limitation physique à relier au swing sur les items testés.
        </div>
      )}
    </>
  );
}
