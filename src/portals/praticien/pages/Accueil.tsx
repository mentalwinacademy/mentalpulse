import { useState } from "react";

export function PageVAccueil() {
  const [choosing, setChoosing] = useState(false);
  return (
    <section className="view" id="v-accueil" hidden>
      <div className="card welcome" id="welcome" hidden>
        <span><b>Bienvenue.</b> Commence par créer un dossier ou retrouve tes données depuis une sauvegarde.</span>
        <div className="actions"><button type="button" className="act" id="welcomeCreate" aria-expanded={choosing} onClick={() => setChoosing(!choosing)}>Créer mon premier dossier</button><a className="sec" href="#/reglages/donnees">Importer mes données</a></div>
        {choosing && (
          <form className="card welcome-person" onSubmit={event => {
            event.preventDefault();
            const fields = new FormData(event.currentTarget);
            const name = String(fields.get("name") || "").trim();
            if (!name) return;
            document.dispatchEvent(new CustomEvent("adn:first-person", {
              detail: { kind: fields.get("kind"), name }
            }));
            setChoosing(false);
          }}>
            <label className="q" htmlFor="welcome-kind">Qui accompagnes-tu ?</label>
            <select id="welcome-kind" name="kind" defaultValue="" required autoFocus>
              <option value="" disabled>Choisir le type de dossier</option>
              <option value="athlete">Athlète</option>
              <option value="cab">Client en cabinet</option>
              <option value="coach">Coach en mentorat</option>
            </select>
            <label className="q" htmlFor="welcome-name">Nom de la personne</label>
            <input id="welcome-name" name="name" required pattern=".*\S.*" />
            <button className="act" type="submit">Créer le dossier</button>
          </form>
        )}
        <button type="button" className="sec" id="welcomeOk" onClick={() => setChoosing(false)}>
          {"Plus tard"}
        </button>
      </div>
      <div className="home-hero">
        <p className="eyebrow">{"Tes espaces de travail"}</p>
        <h1 className="home-title">{"Où veux-tu aller ?"}</h1>
        <p className="home-sub">
          {"Retrouve tes dossiers et prépare ta prochaine séance."}
        </p>
      </div>
      <div className="home-find" id="homeFind">
        <input
          type="search"
          id="hSearch"
          placeholder="Rechercher une personne"
          aria-label="Rechercher une personne par son nom (athlète, client, coach, parent)"
          autoComplete="off"
        />
        <div className="hfound" id="hFound" role="list" hidden></div>
        <div className="hfound hfound-more" id="hFoundMore" hidden></div>
      </div>
      <section className="home-today" id="homeToday" aria-label="Ce qui t’attend">
        <div id="homeMatin" hidden></div>
        <div className="home-info" id="home-info"></div>
        <div id="homeFollowups" hidden></div>
      </section>
      <div className="home-cols">
        <div className="hcol">
          <a className="home-resume" href="#" id="goSea">
            <span className="hr-i" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M12 7v5l3 2"></path>
              </svg>
            </span>
            <span className="hb-t">
              <b>{"Séance"}</b>
              <span id="goSeaSub">
                {"Préparer, mener et clôturer une séance"}
              </span>
            </span>
            <i className="hb-c" aria-hidden="true">
              {"›"}
            </i>
          </a>
          <h2 className="sect">{"Espaces"}</h2>
          <div className="home-cards">
            <a
              className="home-btn k-prof illustrated-action"
              href="#/joueurs"
              id="goProf"
            >
              <img
                className="space-art"
                src="images/sport-mental-coaching.webp"
                width="1280"
                height="853"
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="hb-t">
                <b>{"Athlètes"}</b>
                <span>{"Bilan, tests et documents"}</span>
              </span>
              <i className="hb-c" aria-hidden="true">
                {"›"}
              </i>
            </a>
            <a
              className="home-btn k-super illustrated-action"
              href="#/sjoueurs"
              id="goSuper"
            >
              <img
                className="space-art"
                src="images/leadership-mental-coaching-v2.webp"
                width="1280"
                height="853"
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="hb-t">
                <b>{"Mentorat"}</b>
                <span>{"Coachs et coachs sportifs"}</span>
              </span>
              <i className="hb-c" aria-hidden="true">
                {"›"}
              </i>
            </a>
            <a
              className="home-btn k-cab wide illustrated-action"
              href="#/cjoueurs"
              id="goCab"
            >
              <img
                className="space-art"
                src="images/executive-coaching.webp"
                width="1280"
                height="853"
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="hb-t">
                <b>{"Cabinet"}</b>
                <span>{"Clients hors sport"}</span>
              </span>
              <i className="hb-c" aria-hidden="true">
                {"›"}
              </i>
            </a>
            <a className="tool-row" href="#/supervises" id="goSup">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"></path>
                  <path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Accès et abonnements"}</b>
                <span>{"Coachs et athlètes suivis : liens, offres, abonnements, retours"}</span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </a>
            <a className="tool-row illustrated-action" href="#" id="goEnt">
              <img
                className="tool-art"
                src="images/team-workshop.webp"
                width="1280"
                height="853"
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="ent-cta">
                <span className="tr-i" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="3" width="16" height="18" rx="1.5"></rect>
                    <path d="M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1"></path>
                  </svg>
                </span>
                <span className="tr-t">
                  <b>{"Animation entreprise"}</b>
                  <span>
                    {"Ateliers et entretiens guidés, sans nom de participant"}
                  </span>
                </span>
                <span className="tr-ch" aria-hidden="true">
                  {"›"}
                </span>
              </span>
            </a>
          </div>
        </div>
        <div className="hcol">
          <h2 className="sect">{"Outils"}</h2>
          <div className="tool-list">
            <button type="button" className="tool-row" data-resp="1">
              <span className="tr-i" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 8h10a3 3 0 1 0-3-3"></path>
                  <path d="M3 12h15a3 3 0 1 1-3 3"></path>
                  <path d="M3 16h7"></path>
                </svg>
              </span>
              <span className="tr-t">
                <b>{"Respiration guidée"}</b>
                <span>
                  {"Un exercice à faire ensemble, sans rien enregistrer"}
                </span>
              </span>
              <span className="tr-ch" aria-hidden="true">
                {"›"}
              </span>
            </button>

          </div>
        </div>
      </div>
      <div id="backup-banner"></div>
      <div className="home-bottom">
        <img
          className="home-art"
          src="silhouettes.webp"
          width="1600"
          height="334"
          alt=""
          decoding="async"
        />
        <p className="home-foot">{"ADN Win · Mental Win"}</p>
      </div>
    </section>
  );
}
