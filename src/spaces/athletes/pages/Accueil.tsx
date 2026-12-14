export function PagePAccueil() {
  return (
    <section className="mod view" hidden data-page="accueil" id="p-accueil">
      <h2>
        <span className="n"></span>
        {"Accueil et dépistage "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Contexte, attentes, douleurs et signaux visuels à orienter. Ce que l'entraîneur a déjà repéré oriente la suite des tests."
        }
      </p>
      <div className="grid g2">
        <div className="card">
          <h3>
            <span data-only="golf">{"Défaut de swing repéré par le prof"}</span>
            <span data-only="tennis">
              {"Point technique repéré par le prof"}
            </span>
            <span data-not="golf tennis">
              {"Point technique signalé par l'entraîneur"}
            </span>
          </h3>
          <textarea
            data-save=""
            id="acc-defaut"
            rows={3}
            placeholder="Ce que l'entraîneur voit revenir"
            defaultValue={""}
          ></textarea>
        </div>
        <div className="card">
          <h3>{"Objectif de l'athlète"}</h3>
          <textarea
            data-save=""
            id="acc-objectif"
            rows={3}
            placeholder="Ex : régularité, préparer une compétition, un chrono..."
            defaultValue={""}
          ></textarea>
        </div>
      </div>
      <h3 style={{ marginTop: "14px" }}>
        {"Le regard de l'athlète sur son propre jeu"}
      </h3>
      <p className="lead" style={{ marginBottom: "8px" }}>
        {
          "Recueilli avant les tests, pour le comparer à ce que le bilan montre. C'est la base de la confiance : dans ce qu'il sait déjà faire, et dans ce qu'il va apprendre."
        }
      </p>
      <div className="grid g2">
        <div className="card">
          <h3>{"Selon toi, qu'est-ce que tu fais déjà bien ?"}</h3>
          <textarea
            data-save=""
            id="acc-fort"
            rows={2}
            defaultValue={""}
          ></textarea>
        </div>
        <div className="card">
          <h3>{"Selon toi, qu'est-ce qui te freine aujourd'hui ?"}</h3>
          <textarea
            data-save=""
            id="acc-frein"
            rows={2}
            defaultValue={""}
          ></textarea>
        </div>
      </div>
      <div className="card" style={{ marginTop: "12px" }}>
        <h3>
          {"Confiance dans ta progression actuelle (0 à 10) "}
          <span className="badge b-vio">{"Interne"}</span>
        </h3>
        <input
          type="number"
          min="0"
          max="10"
          data-save=""
          id="acc-conf"
          style={{ width: "80px" }}
        />
        <span style={{ fontSize: "13px", color: "var(--muted)" }}>
          {" Ne figure pas dans le rapport transmis à l'entraîneur."}
        </span>
      </div>
      <h3 style={{ marginTop: "14px" }}>{"Douleurs et antécédents"}</h3>
      <div className="grid g3">
        <label className="chk">
          <input type="checkbox" data-save="" data-pain="" id="pain-dos" />
          {" Douleur ou gêne au dos"}
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-pain="" id="pain-epaule" />
          {" Douleur ou gêne à l'épaule"}
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-pain="" id="pain-hanche" />
          {" Douleur ou gêne à la hanche"}
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-pain="" id="pain-genou" />
          {" Douleur ou gêne au genou"}
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-pain="" id="pain-cheville" />
          {" Douleur ou gêne à la cheville ou au pied"}
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-pain="" id="pain-poignet" />
          {" Douleur ou gêne au poignet"}
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-pain="" id="pain-autre" />
          {" Autre douleur signalée"}
        </label>
      </div>
      <div id="pain-banner"></div>
      <h3 style={{ marginTop: "14px" }}>{"Drapeaux rouges visuels"}</h3>
      <p className="lead" style={{ marginBottom: "8px" }}>
        {
          "Une seule case cochée suffit à orienter vers un orthoptiste ou un ophtalmologue. Aucun cache ni exercice de convergence avant avis."
        }
      </p>
      <div>
        <label className="chk">
          <input type="checkbox" data-save="" data-flag="" id="fl1" />
          {" Vision double (diplopie), même occasionnelle"}
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-flag="" id="fl2" />
          {" Un œil qui dévie ou qui « part »"}
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-flag="" id="fl3" />
          {
            " Maux de tête ou fatigue visuelle à l'effort de fixation ou à la lecture"
          }
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-flag="" id="fl4" />
          {" Baisse d'acuité récente ou gêne à porter une correction"}
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-flag="" id="fl5" />
          {" Lunettes ou lentilles non contrôlées depuis plus de deux ans"}
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-flag="" id="fl6" />
          {" Traumatisme crânien ou commotion récents"}
        </label>
        <label className="chk">
          <input type="checkbox" data-save="" data-flag="" id="fl7" />
          {
            " Convergence : rupture au-delà d'environ 10 cm du nez, ou double vision pendant le test"
          }
        </label>
      </div>
      <div id="flagbanner"></div>
    </section>
  );
}
