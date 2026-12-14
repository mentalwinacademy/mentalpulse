export function PagePSuivi() {
  return (
    <section className="mod view" hidden data-page="suivi" id="p-suivi">
      <h2>
        <span className="n"></span>
        {"Suivi sur 6 semaines"}
      </h2>
      <p className="lead">
        {"3 séances courtes par semaine, retest à la semaine 6."}
      </p>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th style={{ width: "70px" }}>{"Semaine"}</th>
              <th>{"Contenu"}</th>
              <th style={{ width: "120px" }} id="wk-h1">
                {"Fixation /10"}
              </th>
              <th style={{ width: "120px" }} id="wk-h2">
                {"Réussite /10"}
              </th>
              <th style={{ width: "120px" }}>{"Progression"}</th>
            </tr>
          </thead>
          <tbody id="track"></tbody>
        </table>
      </div>
      <div className="box">
        <div className="t">{"Retest"}</div>
        <span id="retest"></span>
        {" Refaire les tests en échec dans les mêmes conditions et comparer."}
      </div>
      <div id="suivi-plan" className="no-print"></div>
    </section>
  );
}
