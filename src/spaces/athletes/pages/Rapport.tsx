import { DocumentChoices } from "./DocumentChoices";

export function PagePRapport() {
  return (
    <section className="mod view" hidden data-page="rapport" id="p-rapport">
      <h2>
        <span className="n"></span>
        <span className="rap-title">{"Rapport pour l'entraîneur"}</span>
      </h2>
      <DocumentChoices current="rapport" />
      <p className="lead">
        {"Le rapport reprend les observations disponibles dans le dossier."}
      </p>
      <div id="report-readiness" />
      <div id="rapport" className="doc"></div>
      <p className="no-print">
        <button className="act" data-print="p-rapport">
          {"Imprimer / exporter le rapport"}
        </button>
      </p>
    </section>
  );
}
