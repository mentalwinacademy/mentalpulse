import { EnterpriseResume } from "../../spaces/entreprise/EnterpriseResume";
import { TabletControls } from "./TabletControls";
import { HomeNavigation } from "./HomeNavigation";
import { LocalSaveStatus } from "../../core/storage/LocalSaveStatus";
import { PagePPlan } from '../../spaces/athletes/pages/Plan';
import { PagePAccueil } from '../../spaces/athletes/pages/Accueil';
import { PagePLat } from '../../spaces/athletes/pages/Lat';
import { PagePVisu } from '../../spaces/athletes/pages/Visu';
import { PagePPosture } from '../../spaces/athletes/pages/Posture';
import { PagePEcran } from '../../spaces/athletes/pages/Ecran';
import { PagePEcran2 } from '../../spaces/athletes/pages/Ecran2';
import { PagePEcran3 } from '../../spaces/athletes/pages/Ecran3';
import { PagePRessenti } from '../../spaces/athletes/pages/Ressenti';
import { PagePFocus } from '../../spaces/athletes/pages/Focus';
import { PagePEndurance } from '../../spaces/athletes/pages/Endurance';
import { PagePTempo } from '../../spaces/athletes/pages/Tempo';
import { PagePVideo } from '../../spaces/athletes/pages/Video';
import { PagePR10 } from '../../spaces/athletes/pages/R10';
import { PagePRestit } from '../../spaces/athletes/pages/Restit';
import { PagePRapport } from '../../spaces/athletes/pages/Rapport';
import { PagePFiche } from '../../spaces/athletes/pages/Fiche';
import { PagePMental } from '../../spaces/athletes/pages/Mental';
import { PagePMotricite } from '../../spaces/athletes/pages/Motricite';
import { PagePTerrain } from '../../spaces/athletes/pages/Terrain';
import { PagePSynthese } from '../../spaces/athletes/pages/Synthese';
import { PagePBilans } from '../../spaces/athletes/pages/Bilans';
import { PagePExos } from '../../spaces/athletes/pages/Exos';
import { PagePSuivi } from '../../spaces/athletes/pages/Suivi';
import { PagePScope } from '../../spaces/athletes/pages/Scope';
import { PagePPreuve } from '../../spaces/athletes/pages/Preuve';
import { PagePSources } from '../../spaces/athletes/pages/Sources';
import { PageVAccueil } from '../../portals/praticien/pages/Accueil';
import { PageVJoueurs } from '../../portals/praticien/pages/Joueurs';
import { PageVJoueur } from '../../portals/praticien/pages/Joueur';
import { PageVTests } from '../../portals/praticien/pages/Tests';
import { PageVOutils } from '../../portals/praticien/pages/Outils';
import { PageVPlus } from '../../portals/praticien/pages/Plus';
import { PageVSuivi } from '../../portals/praticien/pages/Suivi';
import { PageVNotice } from '../../portals/praticien/pages/Notice';
import { PageVSupervises } from '../../portals/praticien/pages/Supervises';
import { PageVReglages } from '../../portals/praticien/pages/Reglages';

export function PractitionerShell() {
  return (
    <>
      <header className="appbar">
        <button id="bBack" type="button" aria-label="Retour" title="Retour">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6"></path>
          </svg>
        </button>
        <button
          className="chip"
          id="bSpace"
          type="button"
          aria-haspopup="dialog"
          aria-controls="headerPanel"
          aria-expanded="false"
          aria-label="Changer d’espace"
        >
          <img className="header-logo" src="logo-mental-win.png" alt="Mental Win Academy" width={40} height={26} />
          <span className="header-mark">{"ADN Win"}</span>
          <span className="header-space-name" id="headerSpaceLabel">
            {"Espaces"}
          </span>
          <svg
            className="header-chevron"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6"></path>
          </svg>
        </button>
        <TabletControls />
        <div className="ttl">
          <b id="viewTitle">{"Accueil"}</b>
          <span id="viewSub">{"Choisis un espace"}</span>
        </div>
        <a className="chip" id="playerChip" href="#/joueur">
          {"Athlète"}
        </a>
        <a
          className="chip"
          id="bHeaderSettings"
          href="#/reglages"
          aria-label="Réglages et sauvegarde"
          title="Réglages et sauvegarde"
        >
          <svg
            className="chip-i"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 3-.5 3-2 1.2-2.8-1.1-2 3.5L4 11v2l-2.3 1.4 2 3.5 2.8-1.1 2 1.2.5 3h6l.5-3 2-1.2 2.8 1.1 2-3.5L20 13v-2l2.3-1.4-2-3.5-2.8 1.1-2-1.2L15 3Z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        </a>
        <div
          id="headerPanel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="headerPanelTitle"
          hidden
        >
          <div className="hp-card">
            <div className="hp-heading">
              <h2 id="headerPanelTitle">{"Changer d’espace"}</h2>
              <button
                className="hp-close"
                type="button"
                data-header-close=""
                aria-label="Fermer le menu"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="m6 6 12 12M18 6 6 18"></path>
                </svg>
              </button>
            </div>
            <div id="headerSpacesView"></div>
          </div>
        </div>
      </header>
      <div id="enterprise-resume-practitioner" className="enterprise-resume-slot no-print" />
      <div
        id="storage-alert"
        className="salert no-print"
        role="alert"
        hidden
      ></div>
      <div className="layout">
        <HomeNavigation />
        <div className="rail-layer" id="railLayer">
          <div className="rail-shade" aria-hidden="true" onClick={() => window.dispatchEvent(new Event("adn:close-pages"))} />
          <nav className="rail no-print" id="rail" aria-label="Menu"></nav>
        </div>
        <main>
          <h1 className="sr-only" id="pageH1">
            {"ADN Win"}
          </h1>
          <nav
            className="crumb no-print"
            id="crumb"
            aria-label="Fil d'Ariane"
          ></nav>
          <nav className="management-nav no-print" id="managementNav" aria-label="Retour à l’espace de travail" hidden>
            <a className="sec" id="managementBack" href="#/accueil">Revenir à l’espace de travail</a>
          </nav>
          <nav
            className="dos-tabs no-print"
            id="dosTabs"
            aria-label="Dossier de la personne"
            hidden
          >
            <a href="#/tests/profil" data-dt="profil">
              {"Profil"}
            </a>
            <a href="#/joueur" data-dt="bilan">
              {"Bilan"}
            </a>
            <a href="#/tests" data-dt="tests">
              {"Tests"}
            </a>
            <a href="#" data-dt="seances" data-seances="1">
              {"Séances"}
            </a>
            <a href="#/tests/suivi" data-dt="suivi">
              {"Suivi"}
            </a>
            <a href="#/p/rapport" data-dt="docs">
              {"Documents"}
            </a>
          </nav>

          <LocalSaveStatus className="dossier-save no-print" />
          <PageVAccueil />
          <PageVJoueurs />

          <PageVJoueur />

          <PagePPlan />

          <PagePAccueil />

          <PagePLat />

          <PagePVisu />

          <PagePPosture />

          <PagePEcran />
          <PagePEcran2 />
          <PagePEcran3 />

          <PagePRessenti />

          <PagePFocus />

          <PagePEndurance />

          <PagePTempo />

          <PagePVideo />

          <PagePR10 />

          <PagePRestit />

          <PagePRapport />

          <PagePFiche />

          <PagePMental />

          <PagePMotricite />

          <PagePTerrain />

          <PagePSynthese />

          <PagePBilans />

          <PagePExos />

          <PagePSuivi />

          <PagePScope />

          <PagePPreuve />

          <PagePSources />

          <PageVTests />
          <PageVOutils />
          <PageVPlus />
          <PageVSuivi />

          <PageVNotice />
          <PageVSupervises />
          <PageVReglages />
        </main>
      </div>
      <div
        className="stepbar no-print"
        id="stepbar"
        role="navigation"
        aria-label="Étapes du bilan"
        hidden
      >
        <div className="prog">
          <i id="stepProg"></i>
        </div>
        <div className="row">
          <button type="button" id="stepPrev">
            {"‹ Précédent"}
          </button>
          <div className="lbl">
            <span id="stepCount"></span>
            <b id="stepName"></b>
          </div>
          <button type="button" className="next" id="stepNext">
            {"Suivant ›"}
          </button>
        </div>
      </div>
      <nav className="tabbar no-print n4" id="tabbar" aria-label="Onglets">
        <a href="#/accueil" data-tab="accueil">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 11l9-8 9 8"></path>
            <path d="M5 10v10h14V10"></path>
          </svg>
          {"Accueil"}
        </a>
        <a href="#/joueurs" data-tab="joueurs">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          {"Athlètes"}
        </a>
        <a href="#/joueur" data-tab="dossier">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          </svg>
          {"Dossier"}
        </a>
        <a href="#/plus" data-tab="plus">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="5" cy="12" r="1.5"></circle>
            <circle cx="12" cy="12" r="1.5"></circle>
            <circle cx="19" cy="12" r="1.5"></circle>
          </svg>
          {"Plus"}
        </a>
      </nav>
      <EnterpriseResume />
      <div id="toolMsg" role="status" aria-live="polite"></div>
      <div id="updBanner" hidden>
        {"Nouvelle version disponible "}
        <button type="button" id="bUpd">
          {"Mettre à jour"}
        </button>
      </div>
    </>
  );
}
