export function PagePExos() {
  return (
    <section className="mod view" hidden data-page="exos" id="p-exos">
      <h2>
        <span className="n"></span>
        {"Banque d'exercices"}
      </h2>
      <p className="lead">
        {
          "Coche « Ajouter à la fiche » pour composer la fiche athlète. Trois ou quatre exercices au maximum."
        }
      </p>
      <div className="pills no-print" id="filters"></div>
      <div className="grid g2" id="exlist"></div>
    </section>
  );
}
