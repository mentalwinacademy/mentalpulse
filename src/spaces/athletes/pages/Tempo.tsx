export function PagePTempo() {
  return (
    <section className="mod view" hidden data-page="tempo" id="p-tempo">
      <h2>
        <span className="n"></span>
        {"Tempo de swing 3:1 "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Les joueurs de tour gardent un rapport d'environ 3 pour 1 entre montée et descente, quel que soit le niveau (Grober). Un jeu de comptage suffit."
        }
      </p>
      <div className="card">
        <p>
          <b>{"Comptage :"}</b>
          {
            " « un-deux-trois » pendant la montée, clap en haut, « quatre » au contact. 3 à 5 fois à vide, puis avec balle."
          }
        </p>
        <select data-save="" id="tempo-res" style={{ width: "100%" }}>
          <option value="">{"?"}</option>
          <option value="stable">
            {"Rythme stable, à vide et avec balle"}
          </option>
          <option value="accelere">
            {"Rythme qui s'accélère avec la balle"}
          </option>
          <option value="irregulier">{"Rythme irrégulier même à vide"}</option>
        </select>
      </div>
    </section>
  );
}
