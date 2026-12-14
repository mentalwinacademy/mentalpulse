import { LocalSaveStatus } from "../../../core/storage/LocalSaveStatus";
export function PageVJoueur() {
  return (
    <section className="mod view sheet" id="v-joueur" hidden>
      <div className="sheet-head">
        <img
          id="dashArt"
          className="dossier-art"
          width="1280"
          height="853"
          alt=""
          decoding="async"
          hidden
        />
        <span className="av" id="dashAv" aria-hidden="true">
          {"?"}
        </span>
        <div>
          <h2 id="dashName">{"Athlète"}</h2>
          <LocalSaveStatus className="dash-save no-print" />
          <p id="dashSub">
            {"Renseigne l'identité et le sport pour adapter le bilan."}
          </p>
        </div>
      </div>
      <div className="sheet-body">
        <p id="dashSetupLead" className="lead" hidden>
          {"1. Renseigne le nom et le sport. 2. Choisis comment commencer."}
        </p>
        <details className="idbox" id="dashId">
          <summary>{"Identité et sport"}</summary>
          <div className="idbar">
            <div>
              <label htmlFor="f-nom">{"Athlète"}</label>
              <input
                type="text"
                id="f-nom"
                data-save=""
                placeholder="Prénom Nom"
              />
            </div>
            <div>
              <label htmlFor="f-sport">{"Sport"}</label>
              <select id="f-sport" data-save=""></select>
            </div>
            <details className="id-extra">
              <summary>{"Informations facultatives"}</summary>
              <div className="idbar">
                <div>
                  <label htmlFor="f-equipe">{"Équipe ou groupe"}</label>
                  <input
                    type="text"
                    id="f-equipe"
                    data-save=""
                    placeholder="facultatif, ex. U18 G1"
                  />
                </div>
                <div>
                  <label className="chk" htmlFor="f-etudiant">
                    <input type="checkbox" id="f-etudiant" data-save="" />{" "}
                    <span>{"Étudiant : fait remonter les outils pour les études"}</span>
                  </label>
                </div>
                <input type="hidden" id="f-enfant" data-save="" />
                <input type="hidden" id="f-photo" data-save="" />
                <div>
                  <label htmlFor="f-tel">{"Téléphone"}</label>
                  <input
                    type="tel"
                    id="f-tel"
                    data-save=""
                    inputMode="tel"
                    autoComplete="off"
                    placeholder="facultatif"
                  />
                </div>
                <div>
                  <label htmlFor="f-mail">{"Mail"}</label>
                  <input
                    type="email"
                    id="f-mail"
                    data-save=""
                    autoComplete="off"
                    placeholder="facultatif"
                  />
                </div>
                <div>
                  <label htmlFor="f-date">{"Date du bilan"}</label>
                  <input type="date" id="f-date" data-save="" />
                </div>
                <div>
                  <label htmlFor="f-niveau">{"Niveau"}</label>
                  <select id="f-niveau" data-save="">
                    <option value="">{"Choisir"}</option>
                    <option value="debutant">{"Débutant"}</option>
                    <option value="loisir">{"Loisir régulier"}</option>
                    <option value="confirme">{"Confirmé"}</option>
                    <option value="competition">{"Compétition"}</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="f-coach">
                    <span data-only="golf tennis">{"Prof référent"}</span>
                    <span data-not="golf tennis">{"Entraîneur référent"}</span>
                  </label>
                  <input
                    type="text"
                    id="f-coach"
                    data-save=""
                    placeholder="Nom"
                  />
                </div>
                <div data-only="golf">
                  <label htmlFor="f-index">{"Index"}</label>
                  <input
                    type="text"
                    id="f-index"
                    data-save=""
                    placeholder="Ex : 18,4"
                  />
                </div>
                <div data-only="tennis">
                  <label htmlFor="f-classement">{"Classement"}</label>
                  <input
                    type="text"
                    id="f-classement"
                    data-save=""
                    placeholder="Ex : 15/2"
                  />
                </div>
                <div data-only="collectif">
                  <label htmlFor="f-poste">{"Poste"}</label>
                  <input
                    type="text"
                    id="f-poste"
                    data-save=""
                    placeholder="Ex : ailier, gardien"
                  />
                </div>
                <div data-only="endurance">
                  <label htmlFor="f-discipline">{"Distance / format"}</label>
                  <input
                    type="text"
                    id="f-discipline"
                    data-save=""
                    placeholder="Ex : semi, route, 400 m"
                  />
                </div>
                <div>
                  <label htmlFor="f-corr">{"Correction optique"}</label>
                  <select id="f-corr" data-save="">
                    <option value="">{"?"}</option>
                    <option value="non">{"Aucune"}</option>
                    <option value="oui-ok">{"Oui, à jour"}</option>
                    <option value="oui-vieille">{"Oui, à renouveler"}</option>
                  </select>
                </div>
              </div>
            </details>
            <div className="ia-names" style={{ marginTop: 10 }}>
              <label htmlFor="ia-noms">{"Autres noms à masquer (IA, copies pour mes skills, exports anonymes)"}</label>
              <textarea
                id="ia-noms"
                data-save=""
                rows={2}
                placeholder={"Proches, coéquipiers, club, ville… un par ligne ou séparés par des virgules. « Mérignac = [ville] » pour choisir le remplacement."}
              />
            </div>
          </div>
        </details>
        <div id="dashStart" hidden>
          <p className="q">{"Que veux-tu faire ?"}</p>
          <p id="dashStartHint" className="tm-mut">
            {
              "Le nom et le sport suffisent. Les autres informations sont facultatives."
            }
          </p>
          <div className="sheet-actions">
            <button type="button" className="act" data-start="bilan">
              {"Commencer un bilan"}
            </button>
            <button type="button" className="sec" data-start="tests">
              {"Choisir un test"}
            </button>
            <button type="button" className="sec" data-start="seance">
              {"Préparer une séance"}
            </button>
            <button type="button" className="sec" data-start="dossier">
              {"Ouvrir le dossier"}
            </button>
          </div>
        </div>
        <div className="sheet-actions" id="dashActions">
          <a className="act" href="#/seance" id="bResume">
            {"Commencer le bilan"}
          </a>
          <a className="sec" href="#/tests">
            {"Tests"}
          </a>
          <details className="dash-documents"><summary>Documents et exports</summary><div className="actions">
          <a className="sec" href="#/p/rapport" id="bDashRap">
            {"Rapport"}
          </a>
          <a className="sec" href="#/p/fiche">
            {"Fiche"}
          </a>
          </div></details>
        </div>
        <div id="ia-consent-slot"></div>
        <input type="checkbox" data-save="" id="ia-auto" hidden aria-hidden="true" tabIndex={-1} />
        <div id="dashBilan">
          <h3 style={{ margin: "16px 0 4px" }}>{"Bilan en cours"}</h3>
          <p className="lead" style={{ marginBottom: "10px" }}>
            {
              "Les étapes sont rangées par phase. « Dans le plan » indique les pages prévues ; « En cours » repère la page reprise."
            }
          </p>
          <div id="dash-progress" className="prog-list"></div>
          <h3 style={{ margin: "20px 0 6px" }}>{"Dernières séances"}</h3>
          <ul className="hist" id="dash-hist"></ul>
        </div>
        <div
          style={{
            marginTop: "20px",
            paddingTop: "14px",
            borderTop: "1px solid var(--line)",
          }}
        >
          <button className="sec danger" id="bDel" type="button">
            {"Supprimer cet athlète"}
          </button>
        </div>
      </div>
    </section>
  );
}
