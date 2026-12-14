export function ReportReadiness({ missing }: { missing: { id: string; title: string }[] }) {
  const next = missing[0];
  return <section className="report-readiness no-print" aria-label="Préparation du rapport">
    <b>{next ? "Rapport provisoire · bilan à compléter" : "Rapport préparé · sections du bilan confirmées"}</b>
    {next ? <><p>{missing.length} rubrique{missing.length > 1 ? "s" : ""} à compléter ou confirmer. Tu peux exporter cette version.</p>
      <a className="report-next" href={"#/p/" + next.id}>Poursuivre : {next.title.replace(/ : à compléter ou confirmer$/, "")}</a>
      <details><summary>Voir toutes les rubriques ({missing.length})</summary>
        <ul>{missing.map(x => <li key={x.id}><a href={"#/p/" + x.id}>{x.title}</a></li>)}</ul>
      </details>
    </> : <p>Relis le document avant de le partager.</p>}
  </section>;
}
