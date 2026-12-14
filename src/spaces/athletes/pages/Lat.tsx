export function PagePLat() {
  return (
    <section className="mod view" hidden data-page="lat" id="p-lat">
      <h2>
        <span className="n"></span>
        {"Latéralité : œil, main, pied "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Des repères qui décrivent comment l'athlète fonctionne, pas des défauts à corriger. Version express : test 2 seul pour l'œil (3 essais), EHI-10 et pieds."
        }
      </p>
      <div className="adj" data-only="running velo">
        <div className="box warn">
          <div className="t">{"Pertinence en endurance"}</div>
          {
            "L'œil directeur n'a pas d'intérêt démontré en course ou en vélo : passe-le en version express ou saute-le. Retiens surtout le pied d'appui et les asymétries."
          }
        </div>
      </div>
      <h3>{"Œil directeur : quatre tests, deux yeux ouverts"}</h3>
      <p className="lead" style={{ marginBottom: "8px" }}>
        {
          "Trois essais par test. D, G ou ? (hésitation). Pour un cache, utiliser la paume."
        }
      </p>
      <details className="lat-protocol">
        <summary>Consignes détaillées des quatre tests</summary>
      <div className="grid g2 lat-instructions" style={{ marginBottom: "12px" }}>
        <details>
          <summary>{"Test 1 - Carte trouée (Dolman)"}</summary>
          <div className="in">
            <p>
              {
                "Feuille percée d'un trou de 2 à 3 cm, bras tendus, cible lointaine regardée à travers le trou, puis ramener lentement la feuille vers le visage. Le trou arrive devant l'œil directeur."
              }
            </p>
          </div>
        </details>
        <details>
          <summary>{"Test 2 - Triangle des mains (Miles) - express"}</summary>
          <div className="in">
            <p>
              {
                "Triangle pouces-index, bras tendus, objet à 3-4 m cadré au centre, ramener les mains vers le visage sans bouger la tête. L'ouverture se centre sur l'œil directeur."
              }
            </p>
          </div>
        </details>
        <details>
          <summary>{"Test 3 - Pointage, cache par la paume"}</summary>
          <div className="in">
            <p>
              {
                "Pointer une cible à 3 m ou plus, deux yeux ouverts, puis masquer un œil avec la paume, puis l'autre. Le doigt reste sur la cible quand l'œil directeur est seul ouvert."
              }
            </p>
          </div>
        </details>
        <details>
          <summary>{"Test 4 - Longue-vue (spontané)"}</summary>
          <div className="in">
            <p>
              {
                "Tendre un rouleau cartonné sans explication : « regarde ce point au loin avec ça ». Œil préféré en tâche monoculaire, peut différer des autres tests."
              }
            </p>
          </div>
        </details>
      </div>
      </details>
      <div className="lat-shortcuts no-print">
        <a className="sec" href="#eye-express" onClick={e => {e.preventDefault();document.querySelector('#eye-grid tr:nth-child(2) button')?.scrollIntoView({block:'center'});(document.querySelector('#eye-grid tr:nth-child(2) button') as HTMLButtonElement | null)?.focus({preventScroll:true});}}>Express · triangle des mains</a>
        <a className="sec" href="#eye-grid" onClick={e => {e.preventDefault();document.querySelector('#eye-grid button')?.scrollIntoView({block:'center'});(document.querySelector('#eye-grid button') as HTMLButtonElement | null)?.focus({preventScroll:true});}}>Saisir les essais</a>
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>{"Test"}</th>
              <th>{"Essai 1"}</th>
              <th>{"Essai 2"}</th>
              <th>{"Essai 3"}</th>
              <th>{"Résumé"}</th>
            </tr>
          </thead>
          <tbody id="eye-grid"></tbody>
        </table>
      </div>
      <div className="kpis">
        <div className="kpi">
          <div className="l">{"Essais saisis"}</div>
          <div className="v" id="k-total">
            {"0 / 12"}
          </div>
        </div>
        <div className="kpi">
          <div className="l">{"Œil directeur"}</div>
          <div className="v" id="k-eye">
            {"-"}
          </div>
        </div>
        <div className="kpi">
          <div className="l">{"Force de dominance"}</div>
          <div className="v" id="k-str">
            {"-"}
          </div>
        </div>
        <div className="kpi">
          <div className="l">{"Tests concordants"}</div>
          <div className="v" id="k-conc">
            {"-"}
          </div>
        </div>
      </div>
      <p className="lead" style={{ margin: "0" }}>
        {
          "Nette à partir de 80 % des essais du même côté, modérée de 60 à 79 %, faible en dessous. Moins de 6 essais : lecture express, indicative."
        }
      </p>
      <h3 style={{ marginTop: "16px" }}>
        {"Main : Edinburgh Handedness Inventory, version courte (EHI-10) "}
        <span className="badge b-ok">{"Validé"}</span>
      </h3>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th style={{ width: "36%" }}>{"Geste"}</th>
              <th>{"Réponse"}</th>
            </tr>
          </thead>
          <tbody id="ehi-grid"></tbody>
        </table>
      </div>
      <div className="kpis">
        <div className="kpi">
          <div className="l">{"Score (LQ)"}</div>
          <div className="v" id="ehi-score">
            {"-"}
          </div>
        </div>
        <div className="kpi">
          <div className="l">{"Résultat"}</div>
          <div className="v" id="ehi-result" style={{ fontSize: "15px" }}>
            {"-"}
          </div>
        </div>
        <div className="kpi">
          <div className="l">{"Main déclarée (si EHI non fait)"}</div>
          <div className="v">
            <select data-save="" id="lat-main" style={{ fontSize: "14px" }}>
              <option value="">{"?"}</option>
              <option value="D">{"Droite"}</option>
              <option value="G">{"Gauche"}</option>
              <option value="A">{"Ambidextre"}</option>
            </select>
          </div>
        </div>
      </div>
      <p style={{ margin: "0", color: "var(--muted)", fontSize: "12.5px" }}>
        {
          "LQ = (somme des points / gestes renseignés) x 10. Au-dessus de +40 : droitier ; de -40 à +40 : mixte ; en dessous de -40 : gaucher."
        }
      </p>
      <h3 style={{ marginTop: "16px" }}>
        {"Pied : frappe et appui "}
        <span className="badge b-ok">{"Comparatif publié"}</span>
      </h3>
      <div className="grid g2">
        <div className="box">
          <div className="t">{"Pied de frappe (précision)"}</div>
          <p>
            {
              "« Si tu devais tirer dans un ballon sur une cible, quel pied utiliserais-tu ? » La question la plus fiable pour ce côté."
            }
          </p>
          <select
            data-save=""
            id="pf-frappe"
            style={{ width: "100%", marginTop: "6px" }}
          >
            <option value="">{"?"}</option>
            <option value="D">{"Droit"}</option>
            <option value="G">{"Gauche"}</option>
          </select>
        </div>
        <div className="box">
          <div className="t">{"Pied d'appui (stabilité)"}</div>
          <p>
            {
              "Équilibre sur une jambe, bras croisés, yeux fermés, 20 s : la jambe la plus stable, ou celle choisie spontanément."
            }
          </p>
          <select
            data-save=""
            id="pf-appui"
            style={{ width: "100%", marginTop: "6px" }}
          >
            <option value="">{"?"}</option>
            <option value="D">{"Droit"}</option>
            <option value="G">{"Gauche"}</option>
          </select>
        </div>
      </div>
      <h3 style={{ marginTop: "16px" }}>{"Profil main / pied / œil"}</h3>
      <div className="kpis">
        <div className="kpi">
          <div className="l">{"Main forte"}</div>
          <div className="v" id="p-main">
            {"-"}
          </div>
        </div>
        <div className="kpi">
          <div className="l">{"Pied (frappe / appui)"}</div>
          <div className="v" id="p-pied">
            {"-"}
          </div>
        </div>
        <div className="kpi">
          <div className="l">{"Œil directeur"}</div>
          <div className="v" id="p-eye">
            {"-"}
          </div>
        </div>
        <div className="kpi">
          <div className="l">{"Profil"}</div>
          <div className="v" id="p-prof" style={{ fontSize: "15px" }}>
            {"-"}
          </div>
        </div>
      </div>
      <div id="p-note" className="box"></div>
      <div className="box">
        <div className="t">{"Appui, précision et profils croisés"}</div>
        <p>
          {"La latéralité sépare la "}
          <b>{"fonction d'appui"}</b>
          {" (le côté qui porte, équilibre, freine) et la "}
          <b>{"fonction de précision"}</b>
          {
            " (le côté qui vise, frappe, lance). De côtés opposés, on parle de synergie controlatérale : un mode de fonctionnement, pas un défaut."
          }
        </p>
        <p style={{ margin: "0" }}>
          {
            "Les profils croisés sont surreprésentés chez les athlètes (environ 42 % dans le top 50 du tennis, 53 % en football, 51 % en sports collectifs), mais une revue systématique de 14 études ne trouve "
          }
          <b>{"aucun effet direct démontré sur la performance"}</b>
          {". L'œil directeur est un élément de profil, jamais un prédicteur. "}
          <span className="badge b-warn">{"Plausible"}</span>
        </p>
      </div>
      <div className="adj" data-only="golf">
        <h3>{"Au golf : dominance oculaire et alignement"}</h3>
        <ul>
          <li>
            {
              "Un droitier à œil droit dominant doit tourner le corps pour voir la ligne au putting ; un profil croisé peut voir la cible en vision périphérique sans tourner le buste."
            }
          </li>
          <li>{"Vérifier l'alignement avec une ligne au sol ou un miroir."}</li>
          <li>
            {
              "Pied de frappe et pied d'appui opposés : à signaler au prof pour l'adresse et le transfert de poids."
            }
          </li>
        </ul>
      </div>
      <div className="adj" data-only="tennis">
        <h3>{"Au tennis"}</h3>
        <ul>
          <li>
            {
              "À tous les niveaux, les joueurs anticipent moins bien les coups des gauchers (Hagemann, 2009) : exposer volontairement l'athlète à des adversaires gauchers. "
            }
            <span className="badge b-warn">{"Plausible"}</span>
          </li>
          <li>
            {
              "Relever la main de frappe, le pied d'appui au service et l'œil directeur comme éléments de profil."
            }
          </li>
        </ul>
      </div>
      <div className="adj" data-only="foot">
        <h3>{"Au football"}</h3>
        <ul>
          <li>
            {
              "Les joueurs de Coupe du monde sont aussi souvent droitiers du pied que la population générale (environ 79 %) et très peu jouent des deux pieds ; quand ils utilisent le pied non préféré, leur réussite est équivalente (Carey et al., 2001). "
            }
            <span className="badge b-warn">{"Plausible"}</span>
          </li>
          <li>
            {
              "Noter pied de frappe, pied d'appui, et l'aisance du pied faible (page Ressenti)."
            }
          </li>
        </ul>
      </div>
      <div className="adj" data-only="hand">
        <h3>{"Au handball"}</h3>
        <ul>
          <li>
            {
              "Les gardiens anticipent moins bien les jets de gauchers (Loffing et al., 2015) : exposition volontaire aux tireurs gauchers. "
            }
            <span className="badge b-warn">{"Plausible"}</span>
          </li>
          <li>
            {"Tireur : relever main de tir, pied d'appel et œil directeur."}
          </li>
        </ul>
      </div>
      <div className="adj" data-only="volley">
        <h3>{"Au volley"}</h3>
        <ul>
          <li>
            {
              "Les attaques de gauchers sont moins bien prédites, surtout avant le contact main-ballon et chez les joueurs confirmés (Loffing et al., 2012). "
            }
            <span className="badge b-warn">{"Plausible"}</span>
          </li>
          <li>{"Relever main d'attaque et pied d'appel."}</li>
        </ul>
      </div>
      <div className="adj" data-only="basket">
        <h3>{"Au basket"}</h3>
        <ul>
          <li>
            {
              "Lancer franc : aligner ballon, coude et œil directeur. En profil croisé, tester un ballon légèrement décalé vers l'œil directeur (20 lancers par position)."
            }
          </li>
        </ul>
      </div>
      <div className="adj" data-only="combat">
        <h3>{"En sports de combat"}</h3>
        <ul>
          <li>
            {
              "Garde : relever le côté de l'œil directeur, de la main forte et du pied avancé. Mesurer la justesse de distance dans les deux gardes si l'athlète sait les tenir."
            }
          </li>
        </ul>
      </div>
      <div className="adj" data-only="tir">
        <h3>{"Au tir / à l'arc"}</h3>
        <ul>
          <li>
            {
              "Dominance croisée : ajuster l'ancrage ou une légère rotation de la tête, comparer sur 30 tirs par configuration. Changement de côté seulement avec l'entraîneur technique."
            }
          </li>
        </ul>
      </div>
      <div className="adj" data-only="running">
        <ul>
          <li>
            {
              "Retenir le pied d'appui et toute asymétrie visible de foulée. Aucun lien établi entre latéralité et performance en course. "
            }
            <span className="badge b-vio">{"À tester"}</span>
          </li>
        </ul>
      </div>
      <div className="adj" data-only="velo">
        <ul>
          <li>
            {
              "Noter le pied posé en premier sur la pédale au démarrage. Pertinence faible au-delà."
            }
          </li>
        </ul>
      </div>
      <div className="adj" data-only="natation">
        <ul>
          <li>
            {
              "Relever le côté de respiration préféré (page Ressenti) et le mettre en face de la rotation cervicale et du tronc (Écran physique) : hypothèse de travail, pas un lien établi. "
            }
            <span className="badge b-vio">{"À tester"}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
