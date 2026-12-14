import { DocumentChoices } from "./DocumentChoices";

export function PagePFiche() {
  return (
    <section className="mod view" hidden data-page="fiche" id="p-fiche">
      <h2>
        <span className="n"></span>
        {"Fiche athlète"}
      </h2>
      <DocumentChoices current="fiche" />
      <p className="lead">
        {"Une page en langage simple, remise à l'athlète."}
      </p>
      <div id="fiche" className="doc"></div>
      <p className="no-print">
        <button className="act" data-print="p-fiche">
          {"Imprimer / exporter la fiche"}
        </button>
      </p>
    </section>
  );
}
