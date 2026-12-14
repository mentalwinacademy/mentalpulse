import { Fragment, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { foldText } from "./domain/missions";
export interface Sheet {
  id: string;
  t: string;
  u: string[];
  s: {
    p?: string;
    chk?: string[];
    cols?: string[];
    rows?: number;
    lines?: [string, number][];
  }[];
}
export interface ResourceCategory {
  id: string;
  title: string;
  programmes: {
    id: string;
    t: string;
    pub: string;
    desc: string;
    sheets: Sheet[];
  }[];
  orphans: Sheet[];
}
export interface ResourceFilters { query: string; programme: string; scroll: number }
export function Resources({
  categories,
  section,
  onRestore,
  filters = { query: "", programme: "", scroll: 0 },
  remember,
}: {
  categories: ResourceCategory[];
  section?: "resources" | "backups";
  badge: string;
  onRestore: (file: File) => void;
  filters?: ResourceFilters;
  remember?: (filters: ResourceFilters) => void;
}) {
  const [search, setSearch] = useState(filters);
  const root = useRef<HTMLDivElement>(null);
  const current = useRef(search);
  current.current = search;
  useEffect(() => {
    const body = root.current?.closest(".en-body");
    if (!body || section !== "resources") return;
    const frame = requestAnimationFrame(() => { body.scrollTop = filters.scroll; });
    const savePosition = () => remember?.({ ...current.current, scroll: body.scrollTop });
    body.addEventListener("scroll", savePosition, { passive: true });
    return () => { cancelAnimationFrame(frame); body.removeEventListener("scroll", savePosition); };
  }, [remember, section, filters.scroll]);
  function update(query: string, programme: string) {
    const next = { query, programme, scroll: 0 };
    current.current = next;
    setSearch(next);
    remember?.(next);
    const body = root.current?.closest(".en-body");
    if (body) body.scrollTop = 0;
  }
  const programmes = categories.flatMap(c => c.programmes);
  const records = categories.flatMap(c => [
    ...c.programmes.flatMap(p => p.sheets.map(sheet => ({ sheet, programme: p.id, title: p.t, category: c.title }))),
    ...c.orphans.map(sheet => ({ sheet, programme: "other", title: "Autres fiches", category: c.title })),
  ]);
  const filtered = !!search.query.trim() || !!search.programme;
  const results = records.filter(r => (!search.programme || r.programme === search.programme) && (!search.query.trim() || foldText([r.sheet.t, ...r.sheet.u, ...r.sheet.s.flatMap(b => [b.p || "", ...(b.chk || []), ...(b.cols || []), ...(b.lines || []).map(x => x[0])])].join(" ")).includes(foldText(search.query.trim())))).sort((a, b) => Number(foldText(b.sheet.t).includes(foldText(search.query.trim()))) - Number(foldText(a.sheet.t).includes(foldText(search.query.trim()))));
  const tile = (
    title: string,
    sub: string,
    attrs: Record<string, string>,
    colour: string,
  ) => (
    <button
      className="en-tile"
      style={{ "--tc": `var(--${colour})` } as CSSProperties}
      {...attrs}
    >
      <b>{title}</b>
      <span>{sub}</span>
    </button>
  );
  const sheets = (list: Sheet[]) => (
    <p>
      {list.map((f) => (
        <Fragment key={f.id}>
          <button className="sm" data-act="fiche" data-f={f.id}>
            {f.t}
          </button>{" "}
        </Fragment>
      ))}
    </p>
  );
  return (
    <div data-react-enterprise="resources" ref={root}>
      {section === "backups" && <section className="en-card">
        <h3>Brouillons entreprise</h3>
        <p>
          Un brouillon téléchargé contient les données entreprise de cet
          appareil. Sa restauration remplace ces données.
        </p>
        <button data-act="savedraft">Télécharger le brouillon</button>
        <label>
          Restaurer un brouillon entreprise
          <input
            type="file"
            data-ent-draft="1"
            accept=".json,.txt,application/json,text/plain"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onRestore(file);
              e.target.value = "";
            }}
          />
        </label>
      </section>}
      {section === "resources" && <section id="en-resources">
        <div className="en-tiles">
          {tile(
            "Style face au conflit",
            "Questionnaire imprimable",
            { "data-v": "quest" },
            "c4",
          )}
          {tile(
            "Respiration guidée",
            "Guide visuel et sonore pour le groupe",
            { "data-resp": "1" },
            "c1",
          )}
        </div>
        <div className="en-resource-filters">
          <label>Rechercher une fiche<input type="search" id="en-resource-query" value={search.query} placeholder="Titre ou mot-clé, ex. sommeil" onChange={e => update(e.target.value, search.programme)} /></label>
          <label>Parcours<select id="en-resource-programme" value={search.programme} onChange={e => update(search.query, e.target.value)}><option value="">Tous les parcours</option>{programmes.map(p => <option key={p.id} value={p.id}>{p.t}</option>)}{records.some(r => r.programme === "other") && <option value="other">Autres fiches</option>}</select></label>
        </div>
        <div className="en-resource-status"><p className="en-mut" id="en-resource-count" role="status">{filtered ? `${results.length} fiche${results.length > 1 ? "s" : ""} trouvée${results.length > 1 ? "s" : ""}` : `${records.length} fiches disponibles`}</p>{filtered && <button className="sm" type="button" onClick={() => update("", "")}>Effacer les filtres</button>}</div>
        {filtered ? <section className="en-resource-results" aria-label="Fiches trouvées">{!results.length ? <p>Aucune fiche ne correspond. Efface les filtres ou change de parcours.</p> : results.map(r => <article className="en-card" key={r.programme + ":" + r.sheet.id}><h3>{r.sheet.t}</h3><p className="en-mut">{r.title} · {r.category}</p><button className="sm" data-act="fiche" data-f={r.sheet.id} aria-label={"Ouvrir la fiche " + r.sheet.t}>Ouvrir la fiche</button></article>)}</section> : <><h3>Parcours et fiches par catégorie</h3>
        {categories
          .filter((c) => c.programmes.length || c.orphans.length)
          .map((c) => (
            <details
              className="en-det"
              key={c.id}
              id={"en-resource-cat-" + c.id}
              style={
                {
                  "--dc": `var(--${({ deb: "c5", prog: "c1", conf: "c6", pon: "c3" } as Record<string, string>)[c.id] || "c2"})`,
                } as CSSProperties
              }
            >
              <summary>
                <span style={{ flex: 1 }}>{c.title}</span>
                <span
                  className="en-mut"
                  style={{
                    fontWeight: 400,
                    whiteSpace: "nowrap",
                    marginRight: 8,
                  }}
                >
                  {c.programmes.length} parcours ·{" "}
                  {c.programmes.reduce((n, p) => n + p.sheets.length, 0) +
                    c.orphans.length}{" "}
                  fiches
                </span>
              </summary>
              {c.programmes.map((p) => (
                <div className="en-pc" key={p.id}>
                  <b>{p.t}</b>
                  <span className="en-bad">{p.pub}</span>
                  <br />
                  <span className="en-mut">{p.desc}</span>
                  <p>
                    <button className="pr sm" data-act="newp" data-p={p.id}>
                      Démarrer ce parcours
                    </button>
                  </p>
                  {!!p.sheets.length && (
                    <details className="en-sub" id={"en-resource-sheets-" + p.id}>
                      <summary>Fiches à imprimer ({p.sheets.length})</summary>
                      {sheets(p.sheets)}
                    </details>
                  )}
                </div>
              ))}
              {!!c.orphans.length && sheets(c.orphans)}
            </details>
          ))}</>}
      </section>}
      <p className="en-mut">
        Données sur cet appareil, sans nom de participant. Textes « À tester »,
        à relire après le premier pilote.
      </p>
    </div>
  );
}
export function PrintableSheet({ sheet }: { sheet: Sheet }) {
  return (
    <div data-react-enterprise="sheet">
      <p className="en-noprint">
        <button className="pr" data-act="print">
          Imprimer
        </button>{" "}
        <span className="en-mut">
          Un exemplaire par participant. Rien n’est saisi dans l’appli.
        </span>
      </p>
      <h2>{sheet.t}</h2>
      {sheet.s.map((block, i) => (
        <Fragment key={i}>
          {block.p ? (
            <p>{block.p}</p>
          ) : block.chk ? (
            block.chk.map((line, j) => <p key={j}>☐ {line}</p>)
          ) : block.cols ? (
            <table className="en-grid">
              <thead>
                <tr>
                  {block.cols.map((col, j) => (
                    <th key={j}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: block.rows || 0 }, (_, j) => (
                  <tr key={j}>
                    {block.cols!.map((_, k) => (
                      <td key={k} style={{ height: 34 }} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : block.lines ? (
            block.lines.map(([label, n], j) => (
              <Fragment key={j}>
                <p style={{ margin: "12px 0 0" }}>
                  <b>{label}</b>
                </p>
                {Array.from({ length: n }, (_, k) => (
                  <div className="en-ln" key={k} />
                ))}
              </Fragment>
            ))
          ) : null}
        </Fragment>
      ))}
    </div>
  );
}
export function ConflictQuestionnaire({
  questions,
  styles,
}: {
  questions: [string, string][];
  styles: { id: string; t: string; d: string }[];
}) {
  return (
    <div data-react-enterprise="conflict">
      <p className="en-noprint">
        <button className="pr" data-act="print">
          Imprimer
        </button>{" "}
        <span className="en-mut">
          Un exemplaire par participant. Les participants le remplissent sur
          papier : rien n’est saisi dans l’appli.
        </span>
      </p>
      <h2>Mon style face au conflit</h2>
      <p>
        Pour chaque affirmation, entoure : 1 pas du tout, 2 plutôt pas, 3
        plutôt, 4 tout à fait. Réponds selon ce que tu fais le plus souvent au
        travail.
      </p>
      <table>
        <tbody>
          {questions.map((q, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{q[1]}</td>
              <td style={{ whiteSpace: "nowrap" }}>
                1&nbsp;&nbsp;2&nbsp;&nbsp;3&nbsp;&nbsp;4
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Mon total par style</h3>
      <table>
        <tbody>
          {styles.map((s) => (
            <Fragment key={s.id}>
              <tr>
                <td>
                  <b>{s.t}</b> (affirmations{" "}
                  {questions
                    .flatMap((q, i) => (q[0] === s.id ? [i + 1] : []))
                    .join(", ")}
                  )
                </td>
                <td>Total : ______ / 12</td>
              </tr>
              <tr>
                <td colSpan={2} className="en-mut">
                  {s.d}
                </td>
              </tr>
            </Fragment>
          ))}
        </tbody>
      </table>
      <p className="en-mut">
        Lecture : aucun style n’est le bon. Le plus utile est de savoir lequel
        on choisit par habitude, lequel on pourrait choisir ici. Repère de
        l’appli, pas un test validé.
      </p>
    </div>
  );
}
export function Analysis({
  available,
  transcript,
  names,
  consent,
  preview,
  result,
  status,
  includeNotes,
  update,
  onFile,
}: {
  available: boolean;
  transcript: string;
  names: string;
  consent: boolean;
  preview: string;
  result: string;
  status: string;
  includeNotes: boolean;
  update: (key: string, value: string | boolean) => void;
  onFile: (file: File) => void;
}) {
  const [transcriptOpen, setTranscriptOpen] = useState(!!transcript);
  return (
    <div data-react-enterprise="analysis" className="en-card ia-only">
      <b>Analyse par l’IA</b> <span className="en-bad">facultatif</span>
      <p className="en-mut">
        Envoie à l’IA seulement les bilans collectifs de tes séances (sans nom
        d’entreprise ni de participant). Le résultat est un brouillon
        d’hypothèses que tu relis.
      </p>
      {available ? (
        <>
          <label className="en-tk">
            <input
              type="checkbox"
              id="en-ai-notes"
              checked={includeNotes}
              onChange={(e) => update("notes", e.target.checked)}
            />
            <span>
              Inclure aussi mes notes d’animation (vérifie qu’elles ne
              contiennent aucun nom)
            </span>
          </label>
          <details
            open={transcriptOpen}
            onToggle={(e) => setTranscriptOpen(e.currentTarget.open)}
          >
            <summary>Ajouter une transcription (facultatif, sensible)</summary>
            <p className="en-mut">
              À utiliser seulement si chaque participant a signé la fiche
              d’accord d’enregistrement et accepté l’analyse par un service
              d’IA. La transcription n’est jamais enregistrée dans l’appli :
              elle disparaît quand tu fermes l’outil.
            </p>
            <label>
              Fichier .txt, .md, .srt ou .vtt
              <input
                type="file"
                id="en-ai-file"
                accept=".txt,.md,.srt,.vtt,text/plain"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) onFile(f);
                }}
              />
            </label>
            <label>
              Ou colle le texte
              <textarea
                id="en-ai-tr"
                rows={4}
                value={transcript}
                onChange={(e) => update("transcript", e.target.value)}
              />
            </label>
            <label className="en-tk">
              <input
                type="checkbox"
                id="en-ai-ok"
                checked={consent}
                onChange={(e) => update("consent", e.target.checked)}
              />
              <span>
                J’ai l’accord écrit de tous les participants pour cette analyse,
                et j’ai relu l’aperçu
              </span>
            </label>
          </details>
          <label>
            Prénoms et noms à masquer partout (bilans, notes, transcription ;
            ils deviennent « un participant », les e-mails et numéros aussi)
            <textarea
              id="en-ai-names"
              rows={2}
              value={names}
              onChange={(e) => update("names", e.target.value)}
            />
          </label>
          <p>
            <button className="sm" data-act="aiprev">
              Aperçu de ce qui sera envoyé
            </button>
          </p>
          {preview && (
            <pre
              style={{
                whiteSpace: "pre-wrap",
                maxHeight: 240,
                overflow: "auto",
              }}
            >
              {preview}
            </pre>
          )}
          <p>
            <button className="pr sm" data-act="ai">
              Analyser
            </button>{" "}
            <span className="en-mut" id="en-aist" role="status">
              {status}
            </span>
          </p>
        </>
      ) : (
        <p className="en-mut">
          Ajoute une clé Gemini ou Claude dans Réglages pour activer cette
          fonction.
        </p>
      )}
      {result && (
        <>
          <h3>Dernière analyse</h3>
          <div style={{ whiteSpace: "pre-wrap" }}>{result}</div>
          <p>
            <button className="sm" data-act="aicopy">
              Copier
            </button>{" "}
            <button className="sm" data-act="aiuse">
              Mettre dans « Suites proposées » du document
            </button>{" "}
            <button className="sm" data-act="aidel">
              Supprimer
            </button>
          </p>
        </>
      )}
    </div>
  );
}
