export function PagePVisu() {
  return (
    <section className="mod view" hidden data-page="visu" id="p-visu">
      <h2>
        <span className="n"></span>
        {"Tests visuels complémentaires "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Repérage rapide. Certains points relèvent d'un matériel ou d'un spécialiste : indiqué dans chaque carte."
        }
      </p>
      <div className="adj" data-only="foot hand basket combat">
        <div className="box">
          <div className="t">{"Sport à contacts"}</div>
          {
            "Le King-Devick sert de repère de base avant la saison, pour comparer après un choc à la tête. À faire en début de saison."
          }
        </div>
      </div>
      <div className="grid g2">
        <div className="card">
          <h3>
            {"Convergence (PPC) "}
            <span className="badge b-ok">{"Solide"}</span>
          </h3>
          <p>
            {
              "Rapprocher une cible du nez sur environ 40 cm en 10 s, deux yeux ouverts. Distance de rupture (image dédoublée), puis de récupération. Moyenne de 3 essais. Rupture normale entre 6 et 10 cm ; au-delà : drapeau 7 et orientation."
            }
          </p>
          <div className="kpis" style={{ margin: "8px 0 0" }}>
            <div className="kpi">
              <div className="l">{"Rupture (cm)"}</div>
              <input
                type="number"
                min="0"
                max="40"
                step="0.5"
                data-save=""
                id="ppc-rupture"
                style={{ width: "100%" }}
              />
            </div>
            <div className="kpi">
              <div className="l">{"Récupération (cm)"}</div>
              <input
                type="number"
                min="0"
                max="40"
                step="0.5"
                data-save=""
                id="ppc-recup"
                style={{ width: "100%" }}
              />
            </div>
          </div>
        </div>
        <div className="card">
          <h3>
            {"King-Devick "}
            <span className="badge b-ok">{"Solide pour le dépistage"}</span>
          </h3>
          <p>
            {
              "Trois cartes de chiffres lues à voix haute le plus vite possible sans erreur, deux passages, garder le meilleur. L'intérêt est l'évolution (repère avant saison, comparaison après un choc), pas la performance."
            }
          </p>
          <div className="kpis" style={{ margin: "8px 0 0" }}>
            <div className="kpi">
              <div className="l">{"Temps de référence (s)"}</div>
              <input
                type="number"
                min="0"
                max="300"
                step="0.5"
                data-save=""
                id="kd-temps"
                style={{ width: "100%" }}
              />
            </div>
            <div className="kpi">
              <div className="l">{"Date"}</div>
              <input
                type="date"
                data-save=""
                id="kd-date"
                style={{ width: "100%" }}
              />
            </div>
          </div>
        </div>
        <div className="card">
          <h3>
            {"Sensibilité au contraste "}
            <span className="badge b-vio">{"À tester"}</span>
          </h3>
          <p>
            {
              "Mesure chez un spécialiste. Sur le terrain : noter si l'athlète perd la balle ou la cible dans certaines lumières."
            }
          </p>
          <textarea
            data-save=""
            id="visu-contraste"
            rows={2}
            defaultValue={""}
          ></textarea>
        </div>
        <div className="card">
          <h3>
            {"Poursuite oculaire "}
            <span className="badge b-vio">{"À tester"}</span>
          </h3>
          <p>
            {
              "S'observe avec la balle suspendue (Banque d'exercices) : à-coups répétés, ou tête qui compense."
            }
          </p>
          <textarea
            data-save=""
            id="visu-poursuite"
            rows={2}
            defaultValue={""}
          ></textarea>
        </div>
      </div>
      <div className="box">
        <div className="t">{"Limite"}</div>
        {"Ces repères ne remplacent pas un examen ophtalmologique."}
      </div>
    </section>
  );
}
