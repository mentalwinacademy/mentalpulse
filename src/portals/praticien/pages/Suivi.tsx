/* 5.12.162 (décision de Darius) : menu « Suivi » : ce qui revient des personnes entre les séances, au même endroit. */
export function PageVSuivi() {
  return (
    <section className="mod view" id="v-suivi" hidden>
      <div className="page-head">
        <h1>{"Suivi"}</h1>
        <p>{"Ce qui revient de tes athlètes, clients et coachs entre les séances."}</p>
      </div>
      <div className="home-info" id="suiviInbox"></div>
      <div id="suiviFollowups" hidden></div>
      <h2 className="sect">{"Outils de suivi"}</h2>
      <div className="tool-list">
        <button type="button" className="tool-row" data-inbox="1">
          <span className="tr-t">
            <b>{"Boîte de réception"}</b>
            <span>{"Tests et carnets envoyés par lien : à lire, en attente, à envoyer"}</span>
          </span>
          <span className="tr-ch" aria-hidden="true">{"›"}</span>
        </button>
        <button type="button" className="tool-row" data-carnets="1">
          <span className="tr-t">
            <b>{"Carnets de suivi"}</b>
            <span>{"Les carnets de la personne choisie"}</span>
          </span>
          <span className="tr-ch" aria-hidden="true">{"›"}</span>
        </button>
        <a className="tool-row" href="#/supervises">
          <span className="tr-t">
            <b>{"Accès et abonnements"}</b>
            <span>{"Coachs et athlètes suivis : liens, offres, abonnements"}</span>
          </span>
          <span className="tr-ch" aria-hidden="true">{"›"}</span>
        </a>
      </div>
    </section>
  );
}
