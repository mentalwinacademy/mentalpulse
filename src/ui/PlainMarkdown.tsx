import { Fragment, type ReactNode } from "react";

/* Rendu texte des notes générées (analyse IA, rapports). Le HTML et les liens restent du texte inerte.
 * Gère : titres (#, ##, ###), listes à puces et numérotées (avec retraits), gras, italique, code,
 * citations (>), filets (---) et tableaux à barres verticales. Avec `sections`, chaque titre « ## »
 * ouvre un bloc à part (carte à filet d'accent) pour lire une analyse longue d'un coup d'œil. */

function inline(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\*[^*\s][^*]*\*|_[^_\s][^_]*_)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**") || t.startsWith("__")) out.push(<b key={k++}>{t.slice(2, -2)}</b>);
    else if (t.startsWith("`")) out.push(<code key={k++}>{t.slice(1, -1)}</code>);
    else out.push(<em key={k++}>{t.slice(1, -1)}</em>);
    last = m.index + t.length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

type Item = { text: string; kids: List | null };
type List = { ordered: boolean; items: Item[] };
type Block =
  | { t: "h"; level: number; text: string }
  | { t: "p"; lines: string[] }
  | { t: "list"; list: List }
  | { t: "quote"; lines: string[] }
  | { t: "hr" }
  | { t: "table"; rows: string[][] };

const BULLET = /^(\s*)([-*•]|\d+[.)])\s+(.*)$/;

const bm = (t: string): [string, string, string, string] | null => {
  const r = BULLET.exec(t);
  return r ? [r[0] ?? "", r[1] ?? "", r[2] ?? "", r[3] ?? ""] : null;
};

function parse(text: string): Block[] {
  const lines = text.replace(/\r/g, "").split("\n");
  const L = (k: number): string => lines[k] ?? "";
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = L(i);
    if (!line.trim()) { i++; continue; }
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    if (h) { blocks.push({ t: "h", level: (h[1] ?? "").length, text: (h[2] ?? "").replace(/\s*#+\s*$/, "") }); i++; continue; }
    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) { blocks.push({ t: "hr" }); i++; continue; }
    if (/^\s*>/.test(line)) {
      const q: string[] = [];
      while (i < lines.length && /^\s*>/.test(L(i))) q.push(L(i++).replace(/^\s*>\s?/, ""));
      blocks.push({ t: "quote", lines: q });
      continue;
    }
    if (/^\s*\|.*\|\s*$/.test(line)) {
      const rows: string[][] = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(L(i))) {
        const cells = L(i).trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      blocks.push({ t: "table", rows });
      continue;
    }
    if (BULLET.test(line)) {
      const root: List = { ordered: /\d/.test(bm(line)![2]), items: [] };
      const stack: { indent: number; list: List }[] = [{ indent: bm(line)![1].length, list: root }];
      while (i < lines.length) {
        const b = bm(L(i));
        if (b) {
          const indent = b[1].length;
          while (stack.length > 1 && indent < stack[stack.length - 1]!.indent) stack.pop();
          let cur = stack[stack.length - 1]!;
          if (indent > cur.indent) {
            const parent = cur.list.items[cur.list.items.length - 1];
            if (parent) {
              parent.kids = parent.kids || { ordered: /\d/.test(b[2]), items: [] };
              cur = { indent, list: parent.kids };
              stack.push(cur);
            }
          }
          cur.list.items.push({ text: b[3], kids: null });
          i++;
        } else if (L(i).trim() && /^\s{2,}\S/.test(L(i)) && stack[0]!.list.items.length) {
          const l = stack[stack.length - 1]!.list;
          const last = l.items[l.items.length - 1];
          if (last) last.text += " " + L(i).trim();
          i++;
        } else break;
      }
      blocks.push({ t: "list", list: root });
      continue;
    }
    const p: string[] = [];
    while (
      i < lines.length &&
      L(i).trim() &&
      !/^(#{1,6})\s+/.test(L(i)) &&
      !BULLET.test(L(i)) &&
      !/^\s*>/.test(L(i)) &&
      !/^\s*\|.*\|\s*$/.test(L(i))
    )
      p.push(L(i++).trim());
    blocks.push({ t: "p", lines: p });
  }
  return blocks;
}

function renderList(l: List, key: number | string): ReactNode {
  const Tag = l.ordered ? "ol" : "ul";
  return (
    <Tag key={key} className="md-list">
      {l.items.map((it, k) => (
        <li key={k}>
          {inline(it.text)}
          {it.kids && renderList(it.kids, "k")}
        </li>
      ))}
    </Tag>
  );
}

function renderBlock(b: Block, key: number): ReactNode {
  switch (b.t) {
    case "h":
      return b.level <= 2 ? (
        <h4 key={key} className="md-h">{inline(b.text)}</h4>
      ) : (
        <h5 key={key} className="md-h2">{inline(b.text)}</h5>
      );
    case "hr":
      return <hr key={key} className="md-hr" />;
    case "quote":
      return <blockquote key={key} className="md-quote">{b.lines.map((l, k) => <Fragment key={k}>{k > 0 && <br />}{inline(l)}</Fragment>)}</blockquote>;
    case "table":
      return (
        <div key={key} className="md-tablewrap">
          <table className="md-table">
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri}>{r.map((c, ci) => (ri === 0 ? <th key={ci}>{inline(c)}</th> : <td key={ci}>{inline(c)}</td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "list":
      return renderList(b.list, key);
    default:
      return <p key={key} className="md-p">{b.lines.map((l, k) => <Fragment key={k}>{k > 0 && <br />}{inline(l)}</Fragment>)}</p>;
  }
}

export function PlainMarkdown({ text, sections }: { text: string; sections?: boolean }) {
  const blocks = parse(String(text || ""));
  if (!sections) return <div className="md">{blocks.map((b, i) => renderBlock(b, i))}</div>;
  const groups: { head: Block | null; body: Block[] }[] = [];
  blocks.forEach((b) => {
    if (b.t === "h" && b.level <= 2) groups.push({ head: b, body: [] });
    else {
      if (!groups.length) groups.push({ head: null, body: [] });
      groups[groups.length - 1]?.body.push(b);
    }
  });
  return (
    <div className="md md-secs">
      {groups.map((g, gi) => (
        <section key={gi} className={g.head ? "md-sec" : "md-intro"}>
          {g.head && renderBlock(g.head, 0)}
          {g.body.map((b, i) => renderBlock(b, i + 1))}
        </section>
      ))}
    </div>
  );
}
