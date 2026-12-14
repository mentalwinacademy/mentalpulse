export function PageVJoueurs() {
  return (
    <section className="view" id="v-joueurs" hidden>
      <div className="list-head">
        <h1 id="listTitle">{"Athlètes"}</h1>
        <button className="act" id="bNew" type="button">
          {"+ Nouvel athlète"}
        </button>
        <div className="new-kind" id="newKind" role="group" aria-label="Type de dossier à créer" hidden>
          <button type="button" className="sec" data-newkind="athlete">{"Athlète"}</button>
          <button type="button" className="sec" data-newkind="cab">{"Client"}</button>
          <button type="button" className="sec" data-newkind="coach">{"Coach"}</button>
          <button type="button" className="sec" data-newkind="parent">{"Parent"}</button>
        </div>
        <button className="sec" id="bGroupes" type="button" hidden>
          {"Groupes"}
        </button>
        <button className="sec" id="bEmdr" type="button" hidden>
          {"Stimulation EMDR"}
        </button>
      </div>
      <p className="lead" id="listLead">
        {"Les dossiers restent sur cet appareil."}
      </p>
      <p className="box" id="deletedUndo" role="status" hidden>
        <span id="deletedUndoText"></span>{" "}
        <button type="button" className="sec" id="deletedUndoButton">Restaurer le dossier</button>
      </p>
      <div className="list-tools">
        <div
          className="segc"
          id="listSeg"
          role="group"
          aria-label="Type de dossier"
          hidden
        >
          <button type="button" data-k="all" data-go="dossiers">
            {"Tous"}
          </button>
          <button type="button" data-k="ath" data-go="joueurs">
            {"Athlètes"}
          </button>
          <button type="button" data-k="cab" data-go="cjoueurs">
            {"Clients"}
          </button>
          <button type="button" data-k="coach" data-go="sjoueurs">
            {"Coachs"}
          </button>
          <button type="button" data-k="parent" data-go="pjoueurs">
            {"Parents"}
          </button>
        </div>
        <input
          type="search"
          id="pSearch"
          placeholder="Rechercher un athlète"
          aria-label="Rechercher un athlète"
        />
      </div>
      <label className="people-sort">Trier les dossiers
        <select id="peopleSort" defaultValue="name"><option value="name">Nom</option><option value="recent">Récemment modifiés</option></select>
      </label>
      <div id="player-list" className="plist"></div>
    </section>
  );
}
