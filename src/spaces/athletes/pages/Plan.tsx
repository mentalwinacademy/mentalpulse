export function PagePPlan() {
  return (
    <section className="mod view" hidden data-page="plan" id="p-plan">
      <h2>
        <span className="n"></span>
        {"Plan de séance et chrono"}
      </h2>
      <p className="lead">
        {
          "Coche les pages de cette séance : seules celles-ci s'affichent. Le bilan peut se répartir sur plusieurs séances, ou une partie s'intégrer dans une séance de suivi. Les résultats saisis sont conservés d'une séance à l'autre."
        }
      </p>
      <div className="pills" id="presets"></div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th style={{ width: "70px" }}>{"Au programme"}</th>
              <th>{"Page"}</th>
              <th style={{ width: "80px" }}>{"Budget"}</th>
              <th style={{ width: "110px" }}>{"Temps réel (min)"}</th>
              <th style={{ width: "55px" }}>{"Fait"}</th>
              <th style={{ width: "80px" }}>{"Écart"}</th>
            </tr>
          </thead>
          <tbody id="plan-grid"></tbody>
        </table>
      </div>
      <div className="kpis">
        <div className="kpi">
          <div className="l">{"Budget de la séance"}</div>
          <div className="v" id="ch-budget">
            {"0 min"}
          </div>
        </div>
        <div className="kpi">
          <div className="l">{"Total réel"}</div>
          <div className="v" id="ch-total">
            {"0 min"}
          </div>
        </div>
        <div className="kpi">
          <div className="l">{"Durée prévue"}</div>
          <div className="v">
            <select
              id="ch-plafond"
              data-save=""
              style={{ fontSize: "15px", fontWeight: "700" }}
            >
              <option value="60">{"60 min"}</option>
              <option value="90">{"90 min"}</option>
              <option value="120">{"120 min"}</option>
              <option value="150">{"150 min"}</option>
            </select>
          </div>
        </div>
        <div className="kpi">
          <div className="l">{"Marge restante"}</div>
          <div className="v" id="ch-marge">
            {"-"}
          </div>
        </div>
      </div>
      <div id="chrono-banner"></div>
      <h3 style={{ marginTop: "14px" }}>
        {"Historique des séances de cet athlète"}
      </h3>
      <p className="lead" style={{ marginBottom: "8px" }}>
        {
          "En fin de séance, enregistre ce qui a été fait : la séance suivante repart de là."
        }
      </p>
      <button className="sec no-print" id="bHist">
        {"Enregistrer la séance du jour"}
      </button>
      <ul className="hist" id="hist"></ul>
    </section>
  );
}
