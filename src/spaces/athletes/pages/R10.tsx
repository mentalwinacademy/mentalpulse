export function PagePR10() {
  return (
    <section className="mod view" hidden data-page="r10" id="p-r10">
      <h2>
        <span className="n"></span>
        {"Données Garmin R10 "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Les chiffres du radar, club par club, à mettre en face de l'écran physique, du ressenti et de la vidéo. Import du fichier CSV de l'appli Garmin Golf, ou saisie à la main."
        }
      </p>
      <div className="grid g3">
        <div>
          <label className="q">{"Conditions"}</label>
          <select data-save="" id="r10-cond">
            <option value="">{"?"}</option>
            <option value="ext">{"Practice extérieur"}</option>
            <option value="filet">{"Intérieur, filet"}</option>
            <option value="simu">{"Simulateur"}</option>
          </select>
        </div>
        <div>
          <label className="q">{"L'athlète joue"}</label>
          <select data-save="" id="r10-sens">
            <option value="">{"?"}</option>
            <option value="D">{"Droitier"}</option>
            <option value="G">{"Gaucher"}</option>
          </select>
        </div>
        <div>
          <label className="q">{"Distances"}</label>
          <select data-save="" id="r10-ud">
            <option value="">{"?"}</option>
            <option value="m">{"Mètres"}</option>
            <option value="yd">{"Yards"}</option>
          </select>
        </div>
        <div>
          <label className="q">{"Vitesses"}</label>
          <select data-save="" id="r10-us">
            <option value="">{"?"}</option>
            <option value="kmh">{"km/h"}</option>
            <option value="mph">{"mph"}</option>
            <option value="ms">{"m/s"}</option>
          </select>
        </div>
      </div>
      <div className="card no-print" style={{ marginTop: "12px" }}>
        <h3>{"Importer une séance (CSV Garmin Golf)"}</h3>
        <p style={{ margin: "0 0 8px" }}>
          {
            "Dans l'appli Garmin Golf, ouvrir la séance de practice, l'exporter en CSV et l'enregistrer sur l'appareil. L'import calcule les moyennes et la dispersion par club. Le nom du joueur contenu dans le fichier n'est pas conservé."
          }
        </p>
        <input
          type="file"
          id="r10-file"
          aria-label="Importer une séance CSV Garmin Golf"
          accept=".csv,text/csv,text/plain,text/comma-separated-values"
        />
        <div id="r10-msg"></div>
      </div>
      <h3 style={{ marginTop: "14px" }}>{"Par club"}</h3>
      <p className="lead" style={{ marginTop: "0" }}>
        {
          "Moyennes de la séance. En saisie manuelle, recopier les moyennes affichées par l'appli Garmin Golf."
        }
      </p>
      <div id="r10-clubs"></div>
      <div className="pills no-print">
        <button type="button" id="r10-add">
          {"Ajouter un club"}
        </button>
        <button type="button" id="r10-clear">
          {"Tout effacer"}
        </button>
      </div>
      <h3 style={{ marginTop: "14px" }}>{"Ce que disent les chiffres"}</h3>
      <div id="r10-lecture"></div>
      <h3 style={{ marginTop: "14px" }}>{"À mettre en face"}</h3>
      <div id="r10-face"></div>
      <h3 style={{ marginTop: "14px" }}>{"Ma lecture croisée"}</h3>
      <textarea
        data-save=""
        id="r10-note"
        rows={4}
        placeholder="Ce que les chiffres confirment ou contredisent : écran physique, ressenti, vidéo, point signalé par le prof"
        defaultValue={""}
      ></textarea>
      <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "8px" }}>
        {
          "Convention de signe (droitier) : trajectoire du club négative = de l'extérieur vers l'intérieur, positive = de l'intérieur vers l'extérieur ; face / trajectoire négative = la balle courbe vers la gauche, positive = vers la droite. "
        }
        <span className="badge b-ok">{"Solide"}</span>
        {
          " Zone « proche de zéro » fixée à 2° : repère de lecture, pas une norme. "
        }
        <span className="badge b-vio">{"À tester"}</span>
        {
          " Lecture descriptive : la correction du geste reste du ressort du prof."
        }
      </p>
    </section>
  );
}
