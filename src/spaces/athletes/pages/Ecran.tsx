export function PagePEcran() {
  return (
    <section className="mod view" hidden data-page="ecran" id="p-ecran">
      <h2>
        <span className="n"></span>
        {"Écran physique "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "7 items de mobilité et de stabilité (type TPI), deux essais chacun. Un échec n'est pas un diagnostic : c'est une tendance qui oriente la lecture du geste."
        }
      </p>
      <div className="box warn">
        <div className="t">{"Consigne douleur"}</div>
        {
          "Toute douleur pendant un test : arrêter, cocher « Douleur », passer au suivant."
        }
      </div>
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
          <tbody id="screen-grid"></tbody>
        </table>
      </div>
      <div id="screen-note" className="box"></div>
    </section>
  );
}
