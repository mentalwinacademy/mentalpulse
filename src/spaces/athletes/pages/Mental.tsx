export function PagePMental() {
  return (
    <section className="mod view" hidden data-page="mental" id="p-mental">
      <h2>
        <span className="n"></span>
        {"Profil mental "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Lu dans la dernière passation des tests mentaux de l'athlète : aucune saisie à refaire. Ce sont des auto-évaluations, donc la perception de l'athlète, à confirmer en séance."
        }
      </p>
      <div id="mental"></div>
      <h3 style={{ marginTop: "14px" }}>{"Dans les documents"}</h3>
      <label className="chk">
        <input type="checkbox" data-save="" id="pf-mental-rap" />
        {
          " Inclure le profil mental (et les croisements physique / mental) dans le rapport"
        }
      </label>
      <label className="chk">
        <input type="checkbox" data-save="" id="pf-mental-fiche" />
        {
          " Inclure « Ton profil mental » dans la fiche remise à l'athlète (points d'appui et axes, sans note)"
        }
      </label>
    </section>
  );
}
