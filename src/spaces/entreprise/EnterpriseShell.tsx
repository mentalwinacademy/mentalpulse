import { Fragment, useEffect, useState } from "react";
import { EnterpriseNavigation } from "./EnterpriseNavigation";
export interface ShellProps {
  view: string;
  hasMissions?: boolean;
  mission?: string;
  commercialBadge?: string;
  title: string;
  back?: string;
  exitOpen: boolean;
  incidents: [string, string][];
  saveFailed: boolean;
  message: string;
  unitIndex: number;
  resume: boolean;
  measures: boolean;
  large: boolean;
  waiting?: boolean;
}
export function EnterpriseShell(s: ShellProps) {
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 1000);
  const [expanded, setExpanded] = useState(() => {
    try { return localStorage.getItem('adnwin_ent_navigation') !== '0'; } catch { return true; }
  });
  const [drawer, setDrawer] = useState(false);
  const [concentration, setConcentration] = useState(() => { try { return localStorage.getItem('adnwin_ent_focus') !== '0'; } catch { return true; } });
  const focus = s.view === 'live' && concentration;
  const navOpen = wide ? expanded && !focus : drawer;
  function toggleFocus() { setConcentration(!concentration); try { localStorage.setItem('adnwin_ent_focus', concentration ? '0' : '1'); } catch { /* Optional preference. */ } }
  useEffect(() => {
    const media = matchMedia('(min-width:1000px)');
    const change = () => { setWide(media.matches); setDrawer(false); };
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);
  function toggleNavigation() {
    if (!wide) { setDrawer(value => !value); return; }
    if (focus) { toggleFocus(); setExpanded(true); try { localStorage.setItem('adnwin_ent_navigation', '1'); } catch { /* Optional preference. */ } return; }
    setExpanded(value => !value);
    try { localStorage.setItem('adnwin_ent_navigation', expanded ? '0' : '1'); } catch { /* Optional preference. */ }
  }
  function closeNavigation() {
    if (wide) { setExpanded(false); try { localStorage.setItem('adnwin_ent_navigation', '0'); } catch { /* Optional preference. */ } }
    else setDrawer(false);
    requestAnimationFrame(() => document.getElementById('en-nav-toggle')?.focus());
  }
  const names: Record<string, string> = {
    home: "aux accompagnements",
    run: "à la mission",
    avant: "à la préparation",
    live: "à l’animation",
    apres: "au bilan",
    crm: "à la gestion commerciale",
    crmone: "à l’offre",
    tarif: "aux tarifs",
    preuves: "aux ressources",
  };
  const backLabel = "Retour " + (names[s.back || ""] || "à l’écran précédent");
  const live = s.view === "live";
  const svg = (path: string) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
  const slot = (name: string) => <div id={"en-react-" + name} />;
  if (s.waiting)
    return (
      <div className="en-proj">
        <div className="pj-t">En attente de la séance…</div>
      </div>
    );
  if (s.view === "proj") return slot("projection");
  return (
    <>
      {!s.large && (
        <div className="en-bar">
          <button type="button" id="en-nav-toggle" aria-controls="en-navigation" aria-expanded={navOpen}
            aria-label={navOpen ? "Replier la navigation Entreprise" : "Afficher la navigation Entreprise"}
            onClick={toggleNavigation}>{svg("M4 6h16M4 12h16M4 18h16")}</button>
          {s.back && (
            <button
              className="sm"
              data-v={s.back}
              aria-label={backLabel}
              title={backLabel}
            >
              {svg("m15 18-6-6 6-6")}
              <span className="en-bt">Retour</span>
            </button>
          )}
          <button
            className="en-space"
            data-act="headerspaces"
            aria-label="Changer d’espace — Animation en entreprise"
            aria-haspopup="dialog"
            aria-controls="headerPanel"
            aria-expanded="false"
          >
            <span className="en-space-label">
              Entreprise {svg("m6 9 6 6 6-6")}
            </span>
            <b>{s.title}</b>
          </button>
          {live && <button type="button" className="sm en-focus" aria-pressed={focus} onClick={toggleFocus}>{focus ? "Quitter le mode concentration" : "Mode concentration"}</button>}
          <button
            className="sm warn"
            data-act="exit"
            aria-expanded={s.exitOpen}
            aria-label="Aide en cas d’incident — cas de sortie"
          >
            <span className="en-help-long">Aide incident</span>
            <span className="en-help-short">Incident</span>
          </button>
          <button
            className="sm en-x"
            data-act="close"
            aria-label={
              live
                ? "Réduire — le chrono continue sauf en pause"
                : "Quitter Entreprise et revenir à l’accueil"
            }
            title={live ? "Réduire l’animation" : "Retour à l’accueil"}
          >
            {svg(live ? "M5 12h14" : "m3 10 9-7 9 7M5 9v12h14V9M10 21v-7h4v7")}
            <span className="en-bt">{live ? "Réduire" : "Accueil"}</span>
          </button>
        </div>
      )}
      <div id="enterprise-resume-enterprise" className="enterprise-resume-slot en-noprint" />
      <div className={"en-workspace" + (navOpen && wide && !s.large ? " en-with-sidebar" : "")}>
      {!s.large && <EnterpriseNavigation commercialBadge={s.commercialBadge} view={s.view} mission={s.mission} mobile={!wide} open={navOpen} close={closeNavigation} />}
      <main className="en-workarea" aria-label={s.title}>
      {live ? (
        <div id="en-react-live" style={{ display: "contents" }} />
      ) : (
        <div className="en-body">
          <section
            id="en-save-recovery"
            className="en-al en-noprint"
            role="status"
            hidden={!s.saveFailed}
          >
            <b>Modifications non enregistrées</b>
            <p>
              Le brouillon reste dans cet écran. Télécharge-le avant de quitter
              ou libère de la place puis réessaie.
            </p>
            <div className="en-actions">
              <button data-act="saveretry">Réessayer</button>
              <button data-act="savedraft">Télécharger le brouillon</button>
            </div>
          </section>
          {s.exitOpen && !s.large && (
            <div className="en-ex">
              <button
                className="sm"
                data-act="exitx"
                style={{ float: "right" }}
              >
                Fermer
              </button>
              <strong>Cas de sortie : on s’arrête et on s’organise</strong>
              {s.incidents.map(([title, text]) => (
                <Fragment key={title}>
                  <b>{title}</b>
                  {text}
                </Fragment>
              ))}
              <p className="en-mut">
                Dans tous les cas : noter au journal « point de vigilance » sans
                noms, ne rien promettre sur la confidentialité au-delà du cadre,
                orienter vers le professionnel ou le service compétent. Ce n’est
                pas un conseil juridique.
              </p>
            </div>
          )}
          {s.view === "home" ? (
            <>
              <div className="en-actions en-page-heading">
                <div><p className="eyebrow">Animation en entreprise</p>
                <h2>Mes accompagnements</h2>
                <p className="en-page-intro">Tes ateliers, au même endroit.</p></div>
                {s.hasMissions !== false && <button className="pr" data-act="new">
                  Nouvel accompagnement
                </button>}
              </div>
              {slot("missions")}

            </>
          ) : s.view === "resources" || s.view === "backups" ? (
            <><h2>{s.view === "resources" ? "Ressources pour animer" : "Sauvegarde Entreprise"}</h2>{slot("resources")}</>
          ) : s.view === "run" ? (
            <>
              {slot("mission")}
              {slot("analysis")}
              <details className="en-det" id="en-run-docs">
                <summary>Restitution et suivi du parcours</summary>
                <div className="en-actions">
                  <button data-act="prfromrun">
                    Créer une preuve depuis cet accompagnement
                  </button>
                  <button data-act="synth">
                    Copier la restitution du parcours
                  </button>
                  <button className="pr" data-v="resto">
                    Document de restitution
                  </button>
                  {s.measures && (
                    <button data-v="m3">
                      Mesures anonymes (début, fin, 3 mois)
                    </button>
                  )}
                  <button data-act="ics3">Rappel bilan à 3 mois (.ics)</button>
                </div>
              </details>
            </>
          ) : (
            slot(
              (
                {
                  new: "new",
                  planning: "planning",
                  editrun: "edit",
                  avant: "preparation",
                  apres: "review",
                  resto: "report",
                  m3: "measures",
                  followup: "followup",
                  fiche: "sheet",
                  quest: "conflict",
                } as Record<string, string>
              )[s.view] || "commercial",
            )
          )}
          {["apres", "m3"].includes(s.view) && (
            <p className="en-mut" id="en-msg" role="status">
              {s.message}
            </p>
          )}
        </div>
      )}
      {s.view === "avant" && (
        <div className="en-footer">
          <div className="en-footer-in en-actions">
            <button
              className="pr"
              data-act={s.resume ? "resume" : "start"}
              data-i={s.unitIndex}
            >
              {s.resume ? "Reprendre" : "Lancer"}
            </button>
            <span className="en-mut">
              Les éléments non cochés ne bloquent pas le lancement.
            </span>
          </div>
        </div>
      )}
      </main>
      </div>
    </>
  );
}
