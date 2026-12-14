import { useEffect, useState } from "react";
import { NavSearch } from "./NavSearch";
import type { SearchEntry } from "./NavSearch";
/* 5.12.159 (décision de Darius) : menus de l'espace des coachs.
   Ordinateur : menus en haut ; tablette : barre latérale ; téléphone : quatre onglets en bas et « Plus ».
   Un menu réservé à l'accès complet reste visible, grisé, avec un renvoi vers l'abonnement. */
export interface NavItem {
  id: string;
  label: string;
  href: string;
  locked?: boolean;
  badge?: number;
}
export interface CoachNavProps {
  items: NavItem[];
  active: string;
  phone: string[];
  bell: number;
  initials: string;
  search?: SearchEntry[];
  searchHint?: string;
}
export function CoachNav({ items, active, phone, bell, initials, search, searchHint }: CoachNavProps) {
  const [more, setMore] = useState(false);
  useEffect(() => {
    if (!more) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMore(false);
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [more]);
  const link = (x: NavItem, cls: string) =>
    x.locked ? (
      <a
        key={x.id}
        className={cls + " locked"}
        href="#/abonnement"
        aria-label={x.label + " : réservé à l’accès complet"}
        title="Réservé à l’accès complet"
        data-nav={x.id}
      >
        <span>{x.label}</span>
        <small>Accès complet</small>
      </a>
    ) : (
      <a
        key={x.id}
        className={cls + (x.id === active ? " on" : "")}
        href={x.href}
        aria-current={x.id === active ? "page" : undefined}
        data-nav={x.id}
        onClick={() => setMore(false)}
      >
        <span>{x.label}</span>
        {x.badge ? <b className="sn-badge">{x.badge}</b> : null}
      </a>
    );
  const main = items.filter((x) => phone.indexOf(x.id) > -1),
    rest = items.filter((x) => phone.indexOf(x.id) < 0),
    restOn = rest.some((x) => x.id === active),
    restBadge = rest.reduce((n, x) => n + (x.locked ? 0 : x.badge || 0), 0);
  return (
    <>
      <nav className="sup-nav no-print" aria-label="Menus de mon espace">
        <div className="sn-items">{items.map((x) => link(x, "sn-i"))}</div>
        <div className="sn-side">
          {search && <NavSearch entries={search} hint={searchHint || "Chercher"} />}
          <a
            className="sn-bell"
            href="#/"
            aria-label={
              bell
                ? bell + " nouveauté" + (bell > 1 ? "s" : "") + " sur le tableau de bord"
                : "Nouveautés : rien de nouveau"
            }
            data-nav="bell"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path
                d="M12 3a6 6 0 0 0-6 6v3.5L4.5 16h15L18 12.5V9a6 6 0 0 0-6-6zm-2 15a2 2 0 0 0 4 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
            {bell ? <b className="sn-badge">{bell}</b> : null}
          </a>
          <a className="sn-me" href="#/suivi" aria-label="Mon compte et mon suivi" data-nav="me">
            {initials || "?"}
          </a>
        </div>
      </nav>
      <nav className="sup-tabs no-print" aria-label="Menus principaux">
        {main.map((x) => link(x, "st-i"))}
        <button
          type="button"
          className={"st-i" + (restOn || more ? " on" : "")}
          aria-expanded={more}
          aria-controls="sup-more"
          onClick={() => setMore(!more)}
          data-nav="plus"
        >
          <span>Plus</span>
          {restBadge ? <b className="sn-badge">{restBadge}</b> : null}
        </button>
      </nav>
      {more && (
        <div className="sup-more-bg no-print" onClick={() => setMore(false)}>
          <div
            className="sup-more"
            id="sup-more"
            role="dialog"
            aria-label="Autres menus"
            onClick={(e) => e.stopPropagation()}
          >
            {rest.map((x) => link(x, "sm-i"))}
          </div>
        </div>
      )}
    </>
  );
}
