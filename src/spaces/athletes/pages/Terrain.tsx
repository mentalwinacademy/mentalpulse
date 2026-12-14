export function PagePTerrain() {
  return (
    <section className="mod view" hidden data-page="terrain" id="p-terrain">
      <h2>
        <span className="n"></span>
        {"Observation vidéo de terrain"}
      </h2>
      <p className="lead">
        {
          "Entraînement ou match filmé : Gemini repère des moments datés et des régularités, tu relis et tu retiens. Matière brute, hypothèses à vérifier : ni diagnostic ni correction technique."
        }
      </p>
      <div id="terrain"></div>
    </section>
  );
}
