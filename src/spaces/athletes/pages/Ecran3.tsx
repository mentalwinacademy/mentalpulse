export function PagePEcran3() {
  return (
    <section className="mod view" hidden data-page="ecran3" id="p-ecran3">
      <h2>
        <span className="n"></span>
        {"Tests physiques du sport "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Tests de terrain sans matériel spécialisé, choisis pour ce sport. Aucun ne prédit seul une blessure : on relève une tendance, un écart gauche/droite, et on oriente si besoin."
        }
      </p>
      <div className="box warn">
        <div className="t">{"À orienter vers un kinésithérapeute"}</div>
        {
          "Mesures au goniomètre (rotations d'épaule), dyskinésie de l'omoplate, force des rotateurs, rétraction musculaire, et toute douleur pendant un test."
        }
      </div>
      <div className="grid g2" id="t3-list"></div>
    </section>
  );
}
