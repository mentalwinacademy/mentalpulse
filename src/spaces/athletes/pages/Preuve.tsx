export function PagePPreuve() {
  return (
    <section className="mod view" hidden data-page="preuve" id="p-preuve">
      <h2>
        <span className="n"></span>
        {"Repères et niveau de preuve"}
      </h2>
      <p className="lead">
        <span className="badge b-ok">{"Solide"}</span>
        <span className="badge b-warn">{"Plausible"}</span>
        <span className="badge b-vio">{"À tester"}</span>
      </p>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th style={{ width: "24%" }}>{"Méthode"}</th>
              <th>{"Ce que montre la recherche"}</th>
              <th style={{ width: "16%" }}>{"Niveau"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{"Regard stable avant le geste (quiet eye) : putting, lancer franc"}</td>
              <td>
                {
                  "1,9 putt de moins par tour après entraînement du regard (Vine et al., 2011, 22 golfeurs d'élite) ; lancer franc (Harle et Vickers, 2001). Résultats récents nuancés : la durée de la fixation finale ne distingue pas les putts réussis des putts ratés (Frontiers in Psychology, 2024, 28 golfeurs) et la durée de fixation ne prédit pas seule la réussite au lancer franc chez les jeunes (Sports, 2026). Un regard stable calibré pour chaque athlète, pas une durée cible."
                }
              </td>
              <td>
                <span className="badge b-warn">{"Plausible"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Quiet eye penalty"}</td>
              <td>
                {
                  "Tirs plus précis, 50 % d'arrêts en moins en rétention ; avantage perdu sous forte pression (Wood et Wilson, 2011)."
                }
              </td>
              <td>
                <span className="badge b-ok">{"Solide, petit essai"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Foulée aérienne / terrienne (course)"}</td>
              <td>
                {
                  "Classification visuelle corrélée à des mesures de contact et de rigidité de jambe (Gindre et al., 2016) ; économie de course comparable (Lussiana et al., 2017)."
                }
              </td>
              <td>
                <span className="badge b-warn">{"Plausible"}</span>
              </td>
            </tr>
            <tr>
              <td>{"ActionTypes (préférences motrices G, D, R, C)"}</td>
              <td>
                {
                  "Approche décrite par ses concepteurs ; pas d'étude contrôlée indépendante retrouvée."
                }
              </td>
              <td>
                <span className="badge b-vio">{"À tester"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Anticipation au tennis"}</td>
              <td>
                {
                  "Entraînement perceptif sur vidéo efficace (Williams et al., 2002). Départ avant la frappe : non démontré (Avilés et al., 2019)."
                }
              </td>
              <td>
                <span className="badge b-ok">{"Solide"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Regard du gardien (foot, hand)"}</td>
              <td>
                {
                  "Différences expert/novice ; lecture des indices plus que placement du regard."
                }
              </td>
              <td>
                <span className="badge b-warn">{"Plausible"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Réception au volley"}</td>
              <td>
                {
                  "Suivi précoce de la balle, +7 % de précision de passe sur 3 saisons."
                }
              </td>
              <td>
                <span className="badge b-warn">{"Plausible"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Profil croisé œil-main"}</td>
              <td>
                {
                  "Surreprésenté chez les athlètes, aucun effet direct démontré sur la performance."
                }
              </td>
              <td>
                <span className="badge b-warn">
                  {"Plausible (non prédictif)"}
                </span>
              </td>
            </tr>
            <tr>
              <td>{"Focus en endurance"}</td>
              <td>
                {
                  "Focus sur le mouvement ou la respiration plus coûteux ; dissociation utile à intensité modérée."
                }
              </td>
              <td>
                <span className="badge b-ok">{"Solide"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Discours interne motivationnel"}</td>
              <td>
                {
                  "Endurance à vélo +18 % après 2 semaines (Blanchfield et al., 2014)."
                }
              </td>
              <td>
                <span className="badge b-ok">{"Solide"}</span>
              </td>
            </tr>
            <tr data-only="golf">
              <td>{"Chiffres Garmin R10"}</td>
              <td>
                {
                  "Signe de la trajectoire du club et de face / trajectoire : convention établie, la face / trajectoire donne le sens de la courbe (TrackMan). Zone neutre de 2° : repère de lecture choisi pour l'outil."
                }
              </td>
              <td>
                <span className="badge b-ok">{"Solide"}</span>
                <span className="badge b-vio">{"Seuil à tester"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Écran TPI et swing"}</td>
              <td>
                {"Corrélations sur 36 golfeurs : tendance, pas certitude."}
              </td>
              <td>
                <span className="badge b-warn">{"Plausible"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Knee-to-wall"}</td>
              <td>
                {
                  "Fiabilité élevée ; seuil de 36,5° proposé chez de jeunes basketteurs, à confirmer."
                }
              </td>
              <td>
                <span className="badge b-ok">{"Fiable"}</span>
                <span className="badge b-warn">{"Seuil plausible"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Y-balance"}</td>
              <td>
                {"Fiabilité bonne ; valeur prédictive de blessure faible."}
              </td>
              <td>
                <span className="badge b-ok">{"Fiable"}</span>
                <span className="badge b-vio">{"Prédiction à tester"}</span>
              </td>
            </tr>
            <tr>
              <td>{"CKCUEST"}</td>
              <td>
                {
                  "Fiabilité bonne ; seuils issus de petits échantillons d'autres sports."
                }
              </td>
              <td>
                <span className="badge b-warn">{"Plausible"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Squat unipodal, Thomas modifié"}</td>
              <td>
                {"Observation qualitative ; validité limitée, pas de seuil."}
              </td>
              <td>
                <span className="badge b-vio">{"À tester"}</span>
              </td>
            </tr>
            <tr>
              <td>{"Profil aérien / terrien"}</td>
              <td>
                {
                  "Observation de terrain, pas de littérature contrôlée identifiée."
                }
              </td>
              <td>
                <span className="badge b-vio">{"À tester"}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3 style={{ marginTop: "14px" }}>{"Tableau de décision"}</h3>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th style={{ width: "26%" }}>{"Situation"}</th>
              <th>{"Action"}</th>
              <th style={{ width: "18%" }}>{"Retest"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{"Drapeau rouge visuel"}</td>
              <td>
                {
                  "Orthoptiste ou ophtalmologue. Pas de cache, pas de convergence."
                }
              </td>
              <td>{"Après avis"}</td>
            </tr>
            <tr>
              <td>{"Latéralité homogène, dominance nette"}</td>
              <td>{"Ne rien changer. Stabilité du regard."}</td>
              <td>{"6 semaines"}</td>
            </tr>
            <tr>
              <td>{"Latéralité croisée"}</td>
              <td>
                {
                  "Comparer deux configurations sur 20 essais, garder la plus précise."
                }
              </td>
              <td>{"3 à 6 semaines"}</td>
            </tr>
            <tr>
              <td>{"Pied de frappe et d'appui opposés"}</td>
              <td>{"Normal : synergie controlatérale, à exploiter."}</td>
              <td>{"6 semaines"}</td>
            </tr>
            <tr>
              <td>{"Écran : 1 échec isolé"}</td>
              <td>{"Exercice ciblé, retester cet item."}</td>
              <td>{"3 à 4 semaines"}</td>
            </tr>
            <tr>
              <td>{"Écran : 2 échecs ou plus, ou douleur"}</td>
              <td>
                {"Prioriser mobilité/stabilité. Douleur : kinésithérapeute."}
              </td>
              <td>{"3 à 4 semaines"}</td>
            </tr>
            <tr>
              <td>{"Écart gauche/droite marqué (tests du sport)"}</td>
              <td>
                {"Noter, exercice doux, orienter si écart d'épaule ou douleur."}
              </td>
              <td>{"4 à 6 semaines"}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
