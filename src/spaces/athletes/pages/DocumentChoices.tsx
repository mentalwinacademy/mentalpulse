export function DocumentChoices({ current }: { current: "fiche" | "rapport" }) {
  return (
    <nav className="card no-print" aria-label="Choisir un document">
      <h3>À remettre à l’athlète</h3>
      <a className="sec" href="#/p/fiche" aria-current={current === "fiche" ? "page" : undefined}>Voir la fiche athlète</a>
      <h3>Pour préparer ma séance</h3>
      <div className="actions">
        <a className="sec" href="#/p/synthese">Lire la synthèse</a>
        <a className="sec" href="#/p/rapport" aria-current={current === "rapport" ? "page" : undefined}>Voir le rapport détaillé</a>
      </div>
    </nav>
  );
}
