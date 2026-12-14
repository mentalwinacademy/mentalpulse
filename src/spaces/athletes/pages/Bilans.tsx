export function PagePBilans() {
  return (
    <section className="mod view" hidden data-page="bilans" id="p-bilans">
      <h2>
        <span className="n"></span>
        {"Évolution des bilans"}
      </h2>
      <p className="lead">
        {
          "Archive le bilan actuel pour pouvoir le comparer à un bilan ultérieur (retest à 6 semaines, nouvelle saison)."
        }
      </p>
      <div id="bilans"></div>
    </section>
  );
}
