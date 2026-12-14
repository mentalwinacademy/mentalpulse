import { useEffect, useRef, useState } from "react";
/* 5.12.161 : recherche des menus de l'espace (athlètes, tests, outils, documents, menus). Tout est cherché sur l'appareil. */
export interface SearchEntry {
  label: string;
  kind: string;
  href: string;
}
const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
export function NavSearch({ entries, hint }: { entries: SearchEntry[]; hint: string }) {
  const [open, setOpen] = useState(false),
    [q, setQ] = useState(""),
    input = useRef<HTMLInputElement>(null),
    btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open]);
  function close() {
    setOpen(false);
    setQ("");
    btn.current?.focus();
  }
  const words = norm(q).split(/\s+/).filter(Boolean),
    rank = (e: SearchEntry) => {
      const l = norm(e.label),
        w0 = words[0] || "";
      return l.startsWith(w0) ? 0 : l.split(/[\s’'-]+/).some((x) => x.startsWith(w0)) ? 1 : 2;
    },
    found = words.length
      ? entries
          .filter((e) => {
            const t = norm(e.label + " " + e.kind);
            return words.every((w) => t.includes(w));
          })
          .map((e, i) => ({ e, i, r: rank(e) }))
          .sort((a, b) => a.r - b.r || a.i - b.i)
          .map((x) => x.e)
          .slice(0, 12)
      : [];
  const go = (href: string) => {
    setOpen(false);
    setQ("");
    location.hash = href;
  };
  return (
    <>
      <button
        type="button"
        ref={btn}
        className="sn-search"
        aria-label="Rechercher"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        data-nav="search"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <div className="sup-find-bg no-print" onClick={close}>
          <div
            className="sup-find"
            role="dialog"
            aria-modal="true"
            aria-label="Rechercher"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={input}
              type="search"
              id="sup-find-q"
              value={q}
              placeholder={hint}
              aria-label="Rechercher"
              autoComplete="off"
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && found[0]) go(found[0].href);
              }}
            />
            <div className="sup-find-res" role="list" aria-live="polite">
              {!words.length ? (
                <p className="tm-mut">{hint}</p>
              ) : found.length ? (
                found.map((e, i) => (
                  <a
                    key={i}
                    role="listitem"
                    className="sup-find-i"
                    href={e.href}
                    onClick={(ev) => {
                      ev.preventDefault();
                      go(e.href);
                    }}
                  >
                    <span>{e.label}</span>
                    <small>{e.kind}</small>
                  </a>
                ))
              ) : (
                <p className="tm-mut">Aucun résultat.</p>
              )}
            </div>
            <button type="button" className="sec" onClick={close}>
              Fermer
            </button>
          </div>
        </div>
      )}
    </>
  );
}
