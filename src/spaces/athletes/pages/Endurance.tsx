export function PagePEndurance() {
  return (
    <section className="mod view" hidden data-page="endurance" id="p-endurance">
      <h2>
        <span className="n"></span>
        {"Focus attentionnel en endurance "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "L'axe découverte de la préparation mentale en endurance : où va l'attention pendant l'effort, ce que le sportif se dit, et comment il gère son allure. On observe, on compare, on ouvre une piste."
        }
      </p>
      <div className="box ok">
        <div className="t">
          {"Cadre : planifier, surveiller, évaluer (Brick et al., 2016)"}
        </div>
        {
          "Les coureurs élites planifient, surveillent et évaluent leur propre attention. Changer de focus modifie l'effort perçu, donc l'allure : l'enjeu est de savoir passer d'un focus à l'autre selon la phase de l'effort. "
        }
        <span className="badge b-ok">{"Cadre théorique solide"}</span>
      </div>
      <div className="grid g2">
        <div className="card">
          <h3>
            {"Associer ou dissocier "}
            <span className="badge b-ok">{"Solide"}</span>
          </h3>
          <p>
            {
              "Se couper de ses sensations aide à intensité faible à modérée ; l'effet diminue près du maximum, quand les signaux du corps prennent toute la place (Lind et al., 2009). Les coureurs élites restent plutôt à l'écoute de leurs sensations pour régler l'allure (Morgan et Pollock, 1977, historique)."
            }
          </p>
        </div>
        <div className="card">
          <h3>
            {"Focus et économie d'effort "}
            <span className="badge b-ok">{"Solide"}</span>
          </h3>
          <p>
            {
              "À allure fixe, se concentrer sur son mouvement ou sa respiration augmente la consommation d'oxygène (38,0 et 38,1 mL/kg/min) ; écouter ses sensations globales ne la dégrade pas (37,2, contrôle 36,9) (Schücker et al., 2014). À vélo, penser « pédaler rond » coûte plus que regarder une vidéo (Schücker et al., 2016). Nuance : aucune différence mesurée sur une course jusqu'à épuisement (Vitali et al., 2019)."
            }
          </p>
        </div>
        <div className="card">
          <h3>
            {"Discours interne "}
            <span className="badge b-ok">{"Solide"}</span>
          </h3>
          <p>
            {
              "Deux semaines de discours interne motivationnel : temps jusqu'à épuisement à vélo de 637 à 750 s, effort perçu à mi-parcours de 7,3 à 6,4 (Blanchfield et al., 2014). Imagerie, discours interne et objectifs améliorent l'endurance ; la fatigue mentale la dégrade (McCormick et al., 2015)."
            }
          </p>
        </div>
        <div className="card">
          <h3>{"Outils de terrain"}</h3>
          <p>
            <b>{"Effort perçu (0 à 10)"}</b>
            {" après chaque bloc. "}
            <b>{"Talk test :"}</b>
            {
              " « je parle à l'aise » = sous le seuil ventilatoire, « incertain » = proche, « non » = au-dessus (Reed et Pipe, 2014)."
            }
          </p>
        </div>
      </div>
      <div className="box warn">
        <div className="t">{"Deux cadrages"}</div>
        {
          "Éviter de recommander un focus sur la technique pendant l'effort (le plus coûteux). Présenter la dissociation comme utile à intensité modérée, pas près du maximum."
        }
      </div>
      <h3 style={{ marginTop: "14px" }}>
        {"Entretien après un effort "}
        <span className="badge b-vio">{"Grille non validée"}</span>
      </h3>
      <p className="lead" style={{ marginBottom: "8px" }}>
        {
          "Aucun questionnaire court validé n'existe pour une première séance : c'est une grille d'entretien."
        }
      </p>
      <div className="grid g2">
        <div>
          <label className="q">
            {"À quoi pensais-tu au début, au milieu, à la fin ?"}
          </label>
          <textarea
            data-save=""
            id="end-q1"
            rows={2}
            defaultValue={""}
          ></textarea>
        </div>
        <div>
          <label className="q">
            {
              "Tu surveillais quoi : souffle, foulée ou coup de pédale, sensations, environnement ?"
            }
          </label>
          <textarea
            data-save=""
            id="end-q2"
            rows={2}
            defaultValue={""}
          ></textarea>
        </div>
        <div>
          <label className="q">
            {"À quel moment as-tu décroché ? C'était voulu ?"}
          </label>
          <textarea
            data-save=""
            id="end-q3"
            rows={2}
            defaultValue={""}
          ></textarea>
        </div>
        <div>
          <label className="q">
            {"Que te disais-tu quand ça devenait dur ?"}
          </label>
          <textarea
            data-save=""
            id="end-q4"
            rows={2}
            defaultValue={""}
          ></textarea>
        </div>
        <div>
          <label className="q">{"Focus dominant spontané"}</label>
          <select data-save="" id="end-focus">
            <option value="">{"?"}</option>
            <option value="technique">
              {"Technique (foulée, pédalage, nage)"}
            </option>
            <option value="respiration">{"Respiration"}</option>
            <option value="sensations">{"Sensations globales du corps"}</option>
            <option value="externe">
              {"Extérieur (repère, paysage, adversaire)"}
            </option>
            <option value="ailleurs">{"Pensées ailleurs"}</option>
            <option value="variable">{"Variable"}</option>
          </select>
        </div>
        <div>
          <label className="q">{"Discours interne dans le dur"}</label>
          <select data-save="" id="end-talk">
            <option value="">{"?"}</option>
            <option value="motivationnel">{"Motivationnel"}</option>
            <option value="negatif">{"Négatif"}</option>
            <option value="neutre">{"Neutre, descriptif"}</option>
            <option value="aucun">{"Aucun remarqué"}</option>
          </select>
        </div>
        <div>
          <label className="q">{"Gestion du départ"}</label>
          <select data-save="" id="end-depart">
            <option value="">{"?"}</option>
            <option value="regulier">{"Régulier"}</option>
            <option value="rapide">{"Trop rapide"}</option>
            <option value="prudent">{"Trop prudent"}</option>
          </select>
        </div>
      </div>
      <h3 style={{ marginTop: "14px" }}>
        {"Protocole de contraste "}
        <span className="badge b-vio">{"À tester"}</span>
      </h3>
      <p className="lead" style={{ marginBottom: "8px" }}>
        {
          "Blocs de 6 min à allure fixe et modérée, avec une consigne de focus différente à chaque bloc. Peut se faire à l'entraînement, hors séance."
        }
      </p>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>{"Bloc"}</th>
              <th style={{ width: "110px" }}>{"Effort perçu /10"}</th>
              <th style={{ width: "110px" }}>{"FC moyenne"}</th>
              <th style={{ width: "150px" }}>{"Talk test"}</th>
            </tr>
          </thead>
          <tbody id="end-grid"></tbody>
        </table>
      </div>
      <div id="end-note" className="box"></div>
      <h3 style={{ marginTop: "14px" }}>{"Plan attentionnel par phase"}</h3>
      <div className="grid g3">
        <div>
          <label className="q">{"Au départ (surveiller)"}</label>
          <textarea
            data-save=""
            id="end-plan1"
            rows={2}
            placeholder="Ex : sensations, allure"
            defaultValue={""}
          ></textarea>
        </div>
        <div>
          <label className="q">{"Dans le dur (ma phrase)"}</label>
          <textarea
            data-save=""
            id="end-plan2"
            rows={2}
            placeholder="Ex : « je reste solide »"
            defaultValue={""}
          ></textarea>
        </div>
        <div>
          <label className="q">
            {"Pour tenir (focus externe ou relâchement)"}
          </label>
          <textarea
            data-save=""
            id="end-plan3"
            rows={2}
            placeholder="Ex : le coureur devant, relâcher les épaules"
            defaultValue={""}
          ></textarea>
        </div>
      </div>
      <div className="adj" data-only="running">
        <ul>
          <li>
            {
              "Focus externe simple : un repère devant soi, un coureur à suivre, le paysage."
            }
          </li>
        </ul>
      </div>
      <div className="adj" data-only="velo">
        <ul>
          <li>
            {
              "Éviter la consigne « pédale rond » pendant l'effort : plus coûteuse (Schücker et al., 2016). Préférer un repère externe (roue devant, route)."
            }
          </li>
        </ul>
      </div>
      <div className="adj" data-only="natation">
        <ul>
          <li>
            {
              "Un focus externe (« pousser l'eau ») a été plus rapide qu'un focus interne, mais sur 16 m en sprint chez des nageurs intermédiaires (Freudenheim et al., 2010) : à tester en endurance. "
            }
            <span className="badge b-vio">{"À tester"}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
