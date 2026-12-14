export function PagePRestit() {
  return (
    <section className="mod view" hidden data-page="restit" id="p-restit">
      <h2>
        <span className="n"></span>
        {"Synthèse et restitution "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Se met à jour à partir des pages précédentes. La restitution suit le fil qui construit la confiance."
        }
      </p>
      <div className="box ok">
        <div className="t">{"Trame de restitution orale"}</div>
        <ol>
          <li>
            <b>{"Ce que tu sais déjà faire :"}</b>
            {
              " tests réussis, points d'appui, ce qui confirme ce que l'athlète pensait bien faire."
            }
          </li>
          <li>
            <b>{"Comment tu fonctionnes :"}</b>
            {
              " latéralité, tendance posturale, regard ou focus. Des préférences, pas des défauts."
            }
          </li>
          <li>
            <b>{"Ce qui reste à travailler :"}</b>
            {
              " peu de points, reliés au geste, avec ce qui se travaille hors séance et ce qui revient à l'entraîneur."
            }
          </li>
        </ol>
      </div>
      <div data-not="endurance">
        <h3>{"Regard"}</h3>
        <div id="reco"></div>
      </div>
      <h3 style={{ marginTop: "14px" }}>{"Main, pied, physique"}</h3>
      <div id="reco2"></div>
      <div className="adj" data-only="golf">
        <h3>{"Synthèse technique swing (interne)"}</h3>
        <div id="synthese"></div>
      </div>
      <div id="conf-int"></div>
      <div
        className="card no-print"
        id="prof-coach"
        style={{ marginTop: "14px" }}
      ></div>
    </section>
  );
}
