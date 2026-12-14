import { Fragment, useEffect, useRef } from "react";
export interface NavItem {
  href?: string;
  route?: string;
  key?: string;
  label: string;
  group?: boolean;
  section?: string;
  state?: number;
  respiration?: boolean;
  seance?: boolean;
  finish?: boolean;
  emdr?: boolean;
  img?: boolean;
  expo?: boolean;
  arret?: boolean;
  carnets?: boolean;
  proto?: boolean;
  lib?: boolean;
}
export function Rail({
  name,
  initials,
  space,
  personRoute,
  items,
  route,
}: {
  name: string;
  initials: string;
  space: string;
  personRoute: string;
  items: NavItem[];
  route: string;
}) {
  /* 5.12.162 : les menus d'abord, puis le dossier ouvert et ses pages */
  const cut = items.findIndex((x, n) => n > 0 && x.group),
    menus = cut > 0 && items[0]?.section === "Menus" ? items.slice(0, cut) : [],
    rest = menus.length ? items.slice(cut) : items;
  const draw = (list: NavItem[], base: number) =>
    list.map((i, k) => {
      const n = base + k;
      return i.group ? (
        <div className={"g" + (i.section === "Dossier" ? " rail-dossier" : "")} key={n}>
          {i.label}
        </div>
      ) : (
        <a
          key={n}
          href={i.href || "#"}
          data-r={i.route}
          data-resp={i.respiration ? "1" : undefined}
          data-seance={i.seance ? "1" : undefined}
          data-finish={i.finish ? "1" : undefined}
          data-emdr={i.emdr ? "1" : undefined}
          data-img={i.img ? "1" : undefined}
          data-expo={i.expo ? "1" : undefined}
          data-arret={i.arret ? "1" : undefined}
          data-carnets={i.carnets ? "1" : undefined}
          data-proto={i.proto ? "1" : undefined}
          data-lib={i.lib ? "1" : undefined}
          className={(i.route === route ? "on" : "") + (i.section === "Dossier" ? " rail-dossier" : "")}
          aria-current={i.route === route ? "page" : undefined}
        >
          <span className="k" aria-hidden="true">
            {i.key}
          </span>
          {i.label}
          {i.state !== undefined && <span className={"dot s" + i.state} />}
        </a>
      );
    });
  return (
    <>
      {draw(menus, 0)}
      <p className="studio-nav-label">{menus.length ? "Dossier ouvert" : "Menu"}</p>
      <a
        className="rail-me"
        href={"#/" + personRoute}
        data-r={personRoute}
        aria-label={"Dossier de " + name}
        title={name}
      >
        <span className="av" aria-hidden="true">
          {initials}
        </span>
        <span>
          <b>{name}</b>
          <span>{space}</span>
        </span>
      </a>
      {draw(rest, menus.length)}
    </>
  );
}
/* 5.12.162 (décision de Darius) : mêmes menus partout. Téléphone : Accueil, Dossiers, Séance, Tests, Plus (Suivi, Outils, Entreprise, Réglages). */
export function Tabs({ space }: { space: string }) {
  void space;
  const links: [string, string, string][] = [
    ["accueil", "Accueil", "#/accueil"],
    ["dossiers", "Dossiers", "#/dossiers"],
    ["seance", "Séance", "#"],
    ["tests", "Tests", "#/tests"],
    ["plus", "Plus", "#/plus"],
  ];
  return (
    <>
      {links.map(([id, label, href]) => (
        <a key={id} href={href} data-tab={id} data-seance={id === "seance" ? "1" : undefined}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {id === "accueil" ? (
              <>
                <path d="M3 11l9-8 9 8" />
                <path d="M5 10v10h14V10" />
              </>
            ) : id === "dossiers" ? (
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            ) : id === "seance" ? (
              <>
                <circle cx={12} cy={12} r={9} />
                <path d="M12 7v5l3 2" />
              </>
            ) : id === "tests" ? (
              <>
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </>
            ) : (
              <>
                {[5, 12, 19].map((cx) => (
                  <circle key={cx} cx={cx} cy={12} r={1.5} />
                ))}
              </>
            )}
          </svg>
          {label}
        </a>
      ))}
    </>
  );
}
export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return items.length > 1 ? (
    <>
      {items.map((x, i) => (
        <Fragment key={i}>
          {i > 0 && <i aria-hidden="true">›</i>}
          {x.href ? <a href={x.href}>{x.label}</a> : <b>{x.label}</b>}
        </Fragment>
      ))}
    </>
  ) : null;
}
type ReturnGroup = { pid: string; name: string; count: number; labels: string };
const deName = (n: string) => (/^[aeiouyhàâäéèêëîïôöùûü]/i.test(n) ? "d’" : "de ") + n;
/* Retours reçus par lien personnel (5.12.76) : ils se lisent dans le dossier de la personne, jamais sur la page Accès et abonnements. */
function ReturnsNotice({ groups, who, list }: { groups: ReturnGroup[]; who: string; list: string }) {
  if (!groups.length) return null;
  if (groups.length === 1) {
    const g = groups[0]!;
    return (
      <button type="button" className="envois-home" data-athgo={g.pid}>
        <b>
          {g.count} retour{g.count > 1 ? "s" : ""} {deName(g.name)}
        </b>{" "}
        ({who}) : {g.labels} · à lire dans son dossier
      </button>
    );
  }
  return (
    <a href={list}>
      <b>
        {groups.reduce((n, a) => n + a.count, 0)} retours de {who}s
      </b>{" "}
      : {groups.map((a) => a.name + " (" + a.count + ")").join(" · ")} · à lire
      dans leur dossier
    </a>
  );
}
export function HomeInbox({
  athletes,
  coaches,
  pending,
  envois,
  todo,
}: {
  returns?: number;
  athletes?: ReturnGroup[];
  coaches?: ReturnGroup[];
  from?: string;
  pending: number;
  envois?: { pid: string; name: string; label: string; st: string; cnt: number }[];
  todo?: number;
}) {
  const list = envois || [];
  return (
    <>
      <ReturnsNotice groups={athletes || []} who="athlète suivi" list="#/tjoueurs" />
      <ReturnsNotice groups={coaches || []} who="coach accompagné" list="#/sjoueurs" />
      {(list.length > 0 || (todo || 0) > 0) && (() => {
        /* 5.12.162 : chaque chiffre ouvre sa partie de la boîte de réception */
        const rec = list.filter((x) => x.st === "rec").length,
          parts: [string, string][] = [];
        if (rec > 0) parts.push(["rec", rec + " à lire"]);
        if (pending > 0) parts.push(["att", pending + " en attente"]);
        if ((todo || 0) > 0) parts.push(["todo", todo + " à envoyer"]);
        return (
          <div className="envois-home inbox-line">
            <button type="button" className="inbox-title" data-inbox="1">
              <b>Boîte de réception</b>
            </button>
            {parts.map(([k, t]) => (
              <button type="button" className="inbox-count" data-inbox={k} key={k}>
                {t}
              </button>
            ))}
          </div>
        );
      })()}
    </>
  );
}
interface Followup {
  id: string;
  key: string;
  route: string;
  name: string;
  title: string;
  detail: string;
}
export function Followups({ rows }: { rows: Followup[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = root.current;
    if (!host) return;
    const opened = () => Array.from(host.querySelectorAll<HTMLDetailsElement>(".home-followup-options[open]"));
    const close = () => opened().forEach(menu => { menu.open = false; });
    let frame = 0;
    const position = () => {
      frame = 0;
      const menus = opened();
      if (!menus.length) return;
      const viewport = window.visualViewport;
      const bar = document.getElementById("tabbar"),
        occlusion = bar && getComputedStyle(bar).display !== "none" && getComputedStyle(bar).position === "fixed" ? bar.getBoundingClientRect().height : 0;
      const bottom = (viewport?.offsetTop || 0) + (viewport?.height || innerHeight) - 12 - occlusion;
      const headerBottom = document.querySelector(".appbar")?.getBoundingClientRect().bottom || 0;
      const top = Math.min(bottom, Math.max((viewport?.offsetTop || 0) + 12, headerBottom + 8));
      menus.forEach(menu => {
        const panel = menu.querySelector<HTMLElement>(".home-followup-menu");
        const summary = menu.querySelector("summary");
        if (!panel || !summary) return;
        const anchor = summary.getBoundingClientRect();
        if (anchor.bottom <= top || anchor.top >= bottom) {
          menu.open = false;
          return;
        }
        const available = Math.max(0, bottom - top);
        const height = Math.min(panel.scrollHeight + panel.offsetHeight - panel.clientHeight, available);
        const below = anchor.bottom + 4;
        const above = anchor.top - height - 4;
        const y = below + height <= bottom ? below : above >= top ? above : Math.max(top, Math.min(below, bottom - height));
        panel.style.setProperty("--followup-menu-height", available + "px");
        panel.style.setProperty("--followup-menu-top", (y - menu.getBoundingClientRect().top) + "px");
      });
    };
    const schedulePosition = () => {
      if (!frame) frame = requestAnimationFrame(position);
    };
    const outside = (event: Event) => {
      opened().forEach(menu => { if (!menu.contains(event.target as Node)) menu.open = false; });
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const menu = opened()[0];
      if (!menu) return;
      event.preventDefault();
      event.stopPropagation();
      close();
      menu.querySelector<HTMLElement>("summary")?.focus();
    };
    const exclusive = (event: Event) => {
      const summary = event.target instanceof Element ? event.target.closest(".home-followup-options>summary") : null;
      const menu = summary?.parentElement;
      if (!(menu instanceof HTMLDetailsElement)) return;
      opened().forEach(other => { if (other !== menu) other.open = false; });
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape, true);
    window.addEventListener("hashchange", close);
    window.addEventListener("resize", schedulePosition);
    window.visualViewport?.addEventListener("resize", schedulePosition);
    window.visualViewport?.addEventListener("scroll", schedulePosition);
    document.addEventListener("scroll", schedulePosition, { capture: true, passive: true });
    host.addEventListener("toggle", schedulePosition, true);
    host.addEventListener("click", exclusive, true);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape, true);
      window.removeEventListener("hashchange", close);
      window.removeEventListener("resize", schedulePosition);
      window.visualViewport?.removeEventListener("resize", schedulePosition);
      window.visualViewport?.removeEventListener("scroll", schedulePosition);
      document.removeEventListener("scroll", schedulePosition, true);
      host.removeEventListener("toggle", schedulePosition, true);
      host.removeEventListener("click", exclusive, true);
      cancelAnimationFrame(frame);
    };
  }, [rows]);
  const render = (list: Followup[]) => (
    <div className="followup-list">
      {list.map((r) => (
        <div className="home-followup-row" key={r.key}>
          <button type="button" className="tool-row" data-follow={r.id} data-route={r.route}>
            <span className="tr-t">
              <b>{r.name} · {r.title}</b>
              <span>{r.detail}</span>
            </span>
            <span aria-hidden="true">›</span>
          </button>
          <details className="home-followup-options">
            <summary aria-label={'Options du rappel pour '+r.name}>Options</summary>
            <div className="home-followup-menu">
              <button type="button" className="sec" data-follow-quiet={r.key} data-mode="later">Reporter 7 jours</button>
              <button type="button" className="sec" data-follow-quiet={r.key} data-mode="hide">Ne plus rappeler</button>
            </div>
          </details>
        </div>
      ))}
    </div>
  );
  return rows.length ? (
    <div className="home-followups" ref={root}>
      <div className="home-followup-main">
        <h2 className="sect">Suivis à reprendre</h2>
        {render(rows.slice(0, 1))}
      </div>
      {rows.length > 1 && (
        <details>
          <summary>{rows.length === 2 ? "Voir l’autre suivi" : `Voir les ${rows.length - 1} autres suivis`}</summary>
          {render(rows.slice(1))}
        </details>
      )}
    </div>
  ) : null;
}
interface PersonResult {
  id: string;
  name: string;
  kind: string;
  label: string;
  photo: string;
  initials: string;
  phone: string;
  mail: string;
  current: boolean;
}
export function SearchResults({
  rows,
  total,
  recent,
  pick,
  sessions,
}: {
  rows: PersonResult[];
  total: number;
  recent: boolean;
  pick: boolean;
  sessions: boolean;
}) {
  return (
    <>
      {rows.map((p) => (
        <div
          className={"hf-r k-" + p.kind + (pick && p.current ? " cur" : "")}
          role="listitem"
          data-row={p.id}
          key={p.id}
        >
          <span className="av" aria-hidden="true">
            {p.photo ? <img alt="" src={p.photo} /> : p.initials}
          </span>
          <span className="hf-n">
            <b>{p.name}</b>
            <span>{p.label}</span>
            {(p.phone || p.mail) && (
              <span className="hf-c">
                {p.phone && (
                  <a href={"tel:" + p.phone.replace(/[^\d+]/g, "")}>
                    {p.phone}
                  </a>
                )}
                {p.phone && p.mail ? " · " : ""}
                {p.mail && <a href={"mailto:" + p.mail}>{p.mail}</a>}
              </span>
            )}
          </span>
          <span className="hf-a">
            {pick ? (
              <button type="button" className="act" data-pk={p.id}>
                Choisir
              </button>
            ) : (
              <>
                {sessions && (
                  <button
                    type="button"
                    className="sec"
                    data-hp={p.id}
                    data-hd="seances"
                  >
                    Séances
                  </button>
                )}
                {p.kind === "ath" && (
                  <button
                    type="button"
                    className="sec"
                    data-hp={p.id}
                    data-hd="tests"
                  >
                    Tests
                  </button>
                )}
                <button
                  type="button"
                  className="act"
                  data-hp={p.id}
                  data-hd={p.kind === "ath" ? "joueur" : "tests"}
                >
                  Ouvrir
                </button>
              </>
            )}
          </span>
        </div>
      ))}
      {!recent && total > rows.length && (
        <div className="hf-e">
          {total - rows.length} autre{total - rows.length > 1 ? "s" : ""} :
          précise le nom.
        </div>
      )}
      {!total && (
        <div className="hf-e">
          {recent
            ? "Aucun dossier pour l’instant."
            : "Aucune personne à ce nom."}
        </div>
      )}
    </>
  );
}
export function SearchDialog() {
  return (
    <div className="fo-p">
      <div className="fo-h">
        <b id="foTi" />
        <button type="button" className="sec" data-fox="1">
          Fermer
        </button>
      </div>
      <input
        type="search"
        id="foQ"
        autoComplete="off"
        placeholder="Nom, prénom (sans accents, c’est pareil)"
        aria-label="Rechercher une personne par son nom"
      />
      <div className="fo-t" id="foT" />
      <div className="hfound fo-r" id="foR" role="list" />
    </div>
  );
}
export function BackupBanner({
  used,
  needed,
  last,
}: {
  used: boolean;
  needed: boolean;
  last: string;
}) {
  return used ? (
    <details className="home-data">
      <summary>
        {needed ? "Sauvegarde à prévoir" : "Données sur cet appareil"}
      </summary>
      <p>
        {last
          ? "Dernière sauvegarde complète : " + last + "."
          : "Aucune sauvegarde complète enregistrée."}
      </p>
      <a className="sec" href="#/reglages">
        Sauvegarder ou importer
      </a>
    </details>
  ) : (
    <details className="home-data">
      <summary>Tu reprends sur un nouvel appareil ?</summary>
      <p>Importe ta sauvegarde pour retrouver tes dossiers.</p>
      <button type="button" className="sec" id="mergeGo">
        Importer une sauvegarde
      </button>
    </details>
  );
}
