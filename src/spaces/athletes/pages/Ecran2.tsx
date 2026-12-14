export function PagePEcran2() {
  return (
    <section className="mod view" hidden data-page="ecran2" id="p-ecran2">
      <h2>
        <span className="n"></span>
        {"Écran physique : compléments "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "5 écrans supplémentaires, indépendants : tu peux n'en faire qu'une partie."
        }
      </p>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th style={{ width: "16%" }}>{"Écran"}</th>
              <th style={{ width: "11%" }}>{"Outil"}</th>
              <th>{"Passation"}</th>
              <th style={{ width: "28%" }} className="ev-head">
                {"Un échec évoque"}
              </th>
              <th style={{ width: "100px" }}>{"Résultat"}</th>
            </tr>
          </thead>
          <tbody id="screen2-grid"></tbody>
        </table>
      </div>
    </section>
  );
}
