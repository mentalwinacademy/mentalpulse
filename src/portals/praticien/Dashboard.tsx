import { useState, Fragment } from "react";
type ProgressPage = {
  id: string;
  title: string;
  minutes: number;
  optional: boolean;
  phase: string;
  status: number;
  selected: boolean;
  current?: boolean;
};
function ProgressRow({ page: p }: { page: ProgressPage }) {
  return (
    <a className={"prow" + (p.selected ? " in-seq" : "") + (p.current ? " is-current" : "")} href={`#/p/${p.id}`} aria-current={p.current ? "step" : undefined}>
      <span>
        <b>{p.title}</b>
        {p.minutes > 0 && (
          <span
            style={{ display: "block", fontSize: 11.5, color: "var(--muted)" }}
          >
            {p.minutes} min{p.optional ? " · facultatif" : ""}{p.selected ? " · Dans le plan" : ""}
          </span>
        )}
      </span>
      <span className={`st s${p.status}`}>
        {p.current && p.status < 2 ? "En cours" : ["À faire", "Commencé", "Terminé"][p.status]}
      </span>
    </a>
  );
}
export function AssessmentProgress({
  pages,
  phases,
  count,
}: {
  pages: ProgressPage[];
  phases: string[];
  count: number;
}) {
  const optional = pages.filter((p) => p.optional);
  return (
    <>
      {count > 0 && (
        <p className="lead" style={{ margin: "0 0 10px" }}>
          {count} page{count > 1 ? "s" : ""} prévue{count > 1 ? "s" : ""} pour
          cette séance.{" "}
          <a className="sec tm-mini" href="#/p/plan">
            Modifier
          </a>
        </p>
      )}
      {phases.map((phase) => {
        const items = pages.filter((p) => p.phase === phase && !p.optional);
        return (
          items.length > 0 && (
            <Fragment key={phase}>
              <div className="phase">{phase}</div>
              {items.map((p) => (
                <ProgressRow key={p.id} page={p} />
              ))}
            </Fragment>
          )
        );
      })}
      {optional.length > 0 && (
        <details
          className="prog-opt"
          open={optional.some((p) => p.status > 0) || undefined}
        >
          <summary>Facultatif ({optional.length})</summary>
          <div className="prog-list" style={{ marginTop: 6 }}>
            {optional.map((p) => (
              <ProgressRow key={p.id} page={p} />
            ))}
          </div>
        </details>
      )}
    </>
  );
}
export function SessionHistory({
  items,
  onDelete,
}: {
  items: { date: string; pages?: string[]; min?: number }[];
  onDelete?: (index: number) => void;
}) {
  return (
    <>
      {items.length ? (
        items.map((item, index) => (
          <li key={index}>
            <b>{item.date}</b> : {(item.pages || []).join(", ")}
            {item.min ? ` (${item.min} min)` : ""}
            {onDelete && (
              <>
                {" "}
                <button
                  type="button"
                  className="no-print"
                  data-del={index}
                  onClick={() => onDelete(index)}
                >
                  supprimer
                </button>
              </>
            )}
          </li>
        ))
      ) : (
        <li style={{ color: "var(--muted)" }}>Aucune séance enregistrée.</li>
      )}
    </>
  );
}
type NoticeItem = { title: string; description: string; search: string };
function noticeGroup(title: string) {
  if (/^Nouveautés/.test(title)) return "Nouveautés";
  if (/sauvegarde|mises à jour|sécurité|IA|intelligence|Bon à savoir/i.test(title)) return "Sauvegarde et dépannage";
  if (/espace|entreprise|supervis|cabinet|athlète|cohésion|respiration|EMDR/i.test(title)) return "Par espace";
  return "Démarrer";
}
const noticeGroups = ["Démarrer", "Par espace", "Sauvegarde et dépannage", "Nouveautés"];
export function NoticeIndex({ items }: { items: NoticeItem[] }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("Démarrer");
  const normal = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const rows = items.map((item, index) => ({ ...item, index, group: noticeGroup(item.title) }));
  const visible = rows.filter(item => query.trim() ? normal(item.title + " " + item.search).includes(normal(query.trim())) : item.group === group);
  if (!query && group === "Nouveautés") visible.sort((a,b) => b.title.localeCompare(a.title,"fr",{numeric:true}));
  return <>
    <div className="tm-search"><label className="q" htmlFor="notice-q">Chercher dans toute la notice</label>
      <input type="search" id="notice-q" placeholder="ex. sauvegarde, respiration, IA" autoComplete="off" value={query} onChange={e => setQuery(e.target.value)} />
    </div>
    <nav className="notice-groups" aria-label="Rubriques de la notice">{noticeGroups.map(label => <button className={!query && group === label ? "act" : "sec"} type="button" key={label} aria-pressed={!query && group === label} onClick={() => {setGroup(label);setQuery("");}}>{label}</button>)}</nav>
    <p className="tm-mut" role="status">{visible.length} rubrique{visible.length > 1 ? "s" : ""}{query ? " pour cette recherche" : " · " + group}</p>
    <div className="tool-list" id="noticeList">{visible.map(item => <a key={item.index} className="tool-row notice-row" href={"#/notice/"+item.index} data-nt={item.index}>
      <span className="tr-t"><b>{item.title}</b><span>{item.description}</span></span><span className="tr-ch" aria-hidden="true">›</span>
    </a>)}</div>
    {!visible.length && <p>Aucune rubrique trouvée. Essaie un autre mot.</p>}
  </>;
}
