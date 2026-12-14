export function PagePRessenti() {
  return (
    <section className="mod view" hidden data-page="ressenti" id="p-ressenti">
      <h2>
        <span className="n"></span>
        {"Ressenti de l'athlète (feel vs real) "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Ce que l'athlète ressent correspond souvent mal à ce qui se passe réellement. Un écart est une information pour l'entraîneur, pas une erreur de l'athlète. Questions posées juste après quelques gestes, à chaud."
        }
      </p>
      <div className="grid g2" id="feel-list"></div>
      <div id="feel-note" className="box"></div>
    </section>
  );
}
