export function PageVPlus() {
  return (
    <section className="mod view" id="v-plus" hidden>
      <nav className="plus-menus" aria-label="Autres menus">
        <h2 className="sect">{"Menus"}</h2>
        <div className="tool-list">
          <a className="tool-row" href="#/suivi">
            <span className="tr-t">
              <b>{"Suivi"}</b>
              <span>{"Boîte de réception, suivis à reprendre, accès et abonnements"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">{"›"}</span>
          </a>
          <a className="tool-row" href="#/outils">
            <span className="tr-t">
              <b>{"Outils"}</b>
              <span>{"Outils de coaching de cet espace"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">{"›"}</span>
          </a>
          <a className="tool-row" href="#/entreprise/accompagnements">
            <span className="tr-t">
              <b>{"Entreprise"}</b>
              <span>{"Ateliers et entretiens guidés"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">{"›"}</span>
          </a>
          <a className="tool-row" href="#/reglages">
            <span className="tr-t">
              <b>{"Réglages"}</b>
              <span>{"Sauvegarde, installation, clés"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">{"›"}</span>
          </a>
        </div>
      </nav>
      <div className="page-head">
        <h1>{"Plus"}</h1>
        <p id="plusLead">{"Documents, outils et réglages de cet athlète."}</p>
        <input type="search" id="plusSearch" className="plus-search" placeholder="Chercher un outil : carnet, respiration, protocole…" aria-label="Chercher un outil" autoComplete="off" />
      </div>
      <div id="plusManage">
        <h2 className="sect">{"Séance"}</h2>
        <div className="tool-list">
          <button type="button" className="tool-row" data-seance="1">
            <span className="tr-i" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M12 7v5l3 2"></path>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Séance"}</b>
              <span>{"Préparer, mener et clôturer une séance"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </button>
          <button type="button" className="tool-row" data-resp="1">
            <span className="tr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 8h10a3 3 0 1 0-3-3"></path>
                <path d="M3 12h15a3 3 0 1 1-3 3"></path>
                <path d="M3 16h7"></path>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Respiration guidée"}</b>
              <span>{"Un exercice à faire ensemble"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </button>
        </div>
        <h2 className="sect">{"Suivi"}</h2>
        <div className="plus-prof" hidden>
          <div className="tool-list">
            <a className="tool-row" href="#/p/synthese">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 3v18h18"></path>
                  <path d="M7 15l4-4 3 3 5-6"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Synthèse de l'athlète"}</b>
                <span>{"Profilage, derniers tests, plan d'action"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
            <a className="tool-row" href="#/p/bilans">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7"></path>
                  <path d="M3 4v5h5"></path>
                  <path d="M12 7v5l3 2"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Évolution des bilans"}</b>
                <span>{"Archiver et comparer deux bilans"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
            <a className="tool-row" href="#/p/suivi">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="16" rx="2"></rect>
                  <path d="M8 3v4M16 3v4M3 11h18"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Suivi sur 6 semaines"}</b>
                <span>{"Plan et retest en fichier calendrier"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
            <a className="tool-row" href="#/p/terrain">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="6" width="14" height="12" rx="2"></rect>
                  <path d="M16 10l6-3v10l-6-3"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Observation vidéo de terrain"}</b>
                <span>{"Entraînement ou match, avec Gemini"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
            <a className="tool-row" href="#/p/exos">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 5v14M18 5v14M3 8h3M18 8h3M3 16h3M18 16h3"></path>
                  <path d="M6 12h12"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Banque d'exercices"}</b>
                <span>{"Les exercices proposés dans les comptes rendus"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
          </div>
        </div>
        <div className="tool-list">
          <button type="button" className="tool-row" data-lib="1">
            <span className="tr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"></path>
                <path d="M4 21V5"></path>
                <path d="M9 8h6"></path>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Bibliothèque"}</b>
              <span>{"Voir le contenu des tests, protocoles, carnets et parcours, sans ouvrir de dossier"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </button>
          <button type="button" className="tool-row" data-carnets="1">
            <span className="tr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"></path>
                <path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"></path>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Carnets de suivi"}</b>
              <span>{"Sommeil, inquiétude, rituels, deuil, douleur, échanges"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </button>
          <button type="button" className="tool-row" data-proto="1">
            <span className="tr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"></path>
                <path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"></path>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Protocoles"}</b>
              <span>{"Arrêt du tabac, TCC-I, phobie : phases et séances"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </button>
          <button type="button" className="tool-row" data-img="1">
            <span className="tr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Imagerie et visualisation"}</b>
              <span>{"Voir l’objectif et le chemin, ou revivre une scène"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </button>
          <button type="button" className="tool-row" data-expo="1">
            <span className="tr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"></path>
                <path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"></path>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Exposition (peurs)"}</b>
              <span>{"Hiérarchie, séance guidée et suivi"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </button>
          <button type="button" className="tool-row" data-arret="1">
            <span className="tr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"></path>
                <path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"></path>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Arrêt et addictions"}</b>
              <span>{"Suivi, balance, carnet d’envies, plan de rechute"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </button>
          <a className="tool-row" id="plusEmdr" href="#" data-emdr="1">
            <span className="tr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M3 12h3M18 12h3M12 3v3M12 18v3"></path>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Stimulation EMDR"}</b>
              <span>{"Écran plein écran, espace Cabinet"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </a>
        </div>
        <div id="plusDossier" hidden>
          <h2 className="sect">{"Dossier"}</h2>
          <div className="tool-list">
            <a className="tool-row" href="#/tests">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 11l3 3L22 4"></path>
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Ouvrir le dossier"}</b>
                <span>{"Tests et questionnaires de la personne"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
            <a className="tool-row" href="#/tests/dossier">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <path d="M14 2v6h6"></path>
                  <path d="M8 13h8M8 17h8"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Toutes les passations"}</b>
                <span>{"Historique complet de la personne"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
          </div>
        </div>
        <div className="plus-prof" hidden>
          <h2 className="sect">{"Dossier"}</h2>
          <div className="tool-list">
            <a className="tool-row" href="#/p/rapport">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <path d="M14 2v6h6"></path>
                  <path d="M8 13h8M8 17h8"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Rapport"}</b>
                <span>{"Le document complet pour toi"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
            <a className="tool-row" href="#/p/fiche">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                  <path d="M7 8h10M7 12h6M7 16h4"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Fiche athlète"}</b>
                <span>{"Une page en langage simple, à remettre"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
            <a className="tool-row" href="#/p/scope">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M12 3v18M3 12h18"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Champ de compétence"}</b>
                <span>
                  {"Ce que l'appli peut faire, et ce qu'elle ne fait pas"}
                </span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
            <a className="tool-row" href="#/p/preuve">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Repères et niveau de preuve"}</b>
                <span>{"Solide, plausible, à tester"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
            <a className="tool-row" href="#/p/sources">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                  <path d="M6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3z"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Sources"}</b>
                <span>{"Les références citées dans l'appli"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
          </div>
        </div>
        <h2 className="sect">{"Gestion"}</h2>
        <div className="tool-list">
          <button type="button" className="tool-row" data-finish="1">
            <span className="tr-i" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <path d="M16 17l5-5-5-5"></path>
                <path d="M21 12H9"></path>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Terminer"}</b>
              <span>{"Enregistrer, sauvegarder et verrouiller avant de fermer"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </button>
          <a className="tool-row" href="#/supervises">
            <span className="tr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"></path>
                <path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"></path>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Accès et abonnements"}</b>
              <span>{"Coachs et athlètes suivis : liens, abonnements, retours"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </a>
          <a className="tool-row" href="#/reglages">
            <span className="tr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h10M18 18h2"></path>
                <circle cx="16" cy="6" r="2"></circle>
                <circle cx="10" cy="12" r="2"></circle>
                <circle cx="16" cy="18" r="2"></circle>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Réglages et sauvegarde"}</b>
              <span>{"Sauvegarde, import, clés IA, installation"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </a>
          <a className="tool-row" href="#/notice">
            <span className="tr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                <path d="M6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3z"></path>
              </svg>
            </span>
            <span className="tr-t">
              <b>{"Notice d'utilisation"}</b>
              <span>{"Comment utiliser l'appli, pas à pas"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </a>
          <a className="tool-row" href="#/accueil">
            <span className="tr-i" aria-hidden="true">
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
            </span>
            <span className="tr-t">
              <b>{"Accueil"}</b>
              <span>{"Changer d'espace"}</span>
            </span>
            <span className="tr-ch" aria-hidden="true">
              {"›"}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
