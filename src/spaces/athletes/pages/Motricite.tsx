export function PagePMotricite() {
  return (
    <section className="mod view" hidden data-page="motricite" id="p-motricite">
      <h2>
        <span className="n"></span>
        {"Préférence motrice et biomécanique "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Observation de la façon naturelle de se mouvoir, pour que l'entraînement s'appuie dessus plutôt que de la contrarier. Hypothèses de travail à confirmer : "
        }
        <span className="badge b-vio">{"À tester"}</span>
        {
          " Ni diagnostic, ni correction technique, ni mesure médicale (douleur ou doute : kinésithérapeute ou médecin). Le test aérien / terrien du lever de chaise est dans « Tendance posturale »."
        }
      </p>
      <div className="box warn">
        <div className="t">{"Trame de départ, complétée avec ton guide ActionTypes"}</div>
        {
          "Les critères ci-dessous reprennent les descriptions publiques de l'approche ActionTypes et de la littérature sur les foulées aérienne et terrienne. Les axes (coordination, ouverture, axe moteur, œil directeur) et les consignes viennent de ton guide ActionTypes du 04/11/2026 ; corrige-les avec ta propre grille."
        }
      </div>
      <div className="grid g2">
        <div className="card">
          <h3>{"Marche observée"}</h3>
          <p className="tm-mut">
            {
              "Marche par le haut (aérien) : mouvement initié par les épaules et le haut du corps, foulée rebondie. Marche par le bas (terrien) : appui rasant, centre de gravité plus horizontal."
            }
          </p>
          <select data-save="" id="pm-marche" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="haut">{"Par le haut (aérien)"}</option>
            <option value="bas">{"Par le bas (terrien)"}</option>
            <option value="mixte">{"Mixte / non tranché"}</option>
          </select>
        </div>
        <div className="card">
          <h3>{"Fréquence de vision"}</h3>
          <p className="tm-mut">
            {
              "Manière naturelle de balayer l'espace : plutôt basse fréquence ou haute fréquence."
            }
          </p>
          <select data-save="" id="pm-vision" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="basse">{"Basse fréquence"}</option>
            <option value="haute">{"Haute fréquence"}</option>
            <option value="nt">{"Non tranchée"}</option>
          </select>
        </div>
        <div className="card">
          <h3>{"Profil moteur dominant"}</h3>
          <p className="tm-mut">
            {
              "G global (tronc et jambes, gestes linéaires, symétriques) ; D distal (motricité fine, œil-main) ; R rythme (séquences temporelles, rotations) ; C conceptuel (représentation mentale, rotations)."
            }
          </p>
          <select data-save="" id="pm-type" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="G">{"G : global"}</option>
            <option value="D">{"D : distal"}</option>
            <option value="R">{"R : rythme"}</option>
            <option value="C">{"C : conceptuel"}</option>
            <option value="mixte">{"Mixte / non tranché"}</option>
          </select>
        </div>
        <div className="card">
          <h3>{"Fiabilité de ma lecture"}</h3>
          <select data-save="" id="pm-conf" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="indicatif">{"Indicative"}</option>
            <option value="confirmer">
              {"À confirmer (autre séance, autre contexte)"}
            </option>
            <option value="solide">
              {"Confirmée par plusieurs observations"}
            </option>
          </select>
        </div>
        <div className="card">
          <h3>{"Coordination du tronc"}</h3>
          <p className="tm-mut">{"Associé : bassin et épaules tournent ensemble, geste en bloc. Dissocié : les hanches partent avant les épaules, décalage visible."}</p>
          <select data-save="" id="pm-coord" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="associe">{"Associé (en bloc)"}</option>
            <option value="dissocie">{"Dissocié (séquentiel)"}</option>
            <option value="mixte">{"Mixte / non tranché"}</option>
          </select>
        </div>
        <div className="card">
          <h3>{"Ouverture des coudes"}</h3>
          <p className="tm-mut">{"Large : coudes écartés du tronc, trajectoires enveloppées. Étroit : coudes près du corps, mouvement compact."}</p>
          <select data-save="" id="pm-ouv" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="large">{"Large (coudes ouverts)"}</option>
            <option value="etroit">{"Étroit (coudes au corps)"}</option>
            <option value="mixte">{"Mixte / non tranché"}</option>
          </select>
        </div>
        <div className="card">
          <h3>{"Axe moteur"}</h3>
          <p className="tm-mut">{"Jambe motrice (vitesse, impulsion) et jambe d'équilibre (ancrage, freinage) : de quel côté est l'axe moteur ?"}</p>
          <select data-save="" id="pm-axe" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="droit">{"Axe droit"}</option>
            <option value="gauche">{"Axe gauche"}</option>
            <option value="mixte">{"Mixte / non tranché"}</option>
          </select>
        </div>
        <div className="card">
          <h3>{"Main motrice"}</h3>
          <p className="tm-mut">{"Main utilisée spontanément pour l'action (lancer, frappe)."}</p>
          <select data-save="" id="pm-main" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="D">{"Droite"}</option>
            <option value="G">{"Gauche"}</option>
            <option value="amb">{"Ambidextre"}</option>
          </select>
        </div>
        <div className="card">
          <h3>{"Œil directeur"}</h3>
          <p className="tm-mut">{"Voir le protocole ci-dessous. Croiser avec la main motrice : homolatéral (même côté) ou croisé."}</p>
          <select data-save="" id="pm-oeil" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="D">{"Droit"}</option>
            <option value="G">{"Gauche"}</option>
            <option value="nt">{"Non tranché"}</option>
          </select>
        </div>
        <div className="card">
          <h3>{"Orientation de l'énergie"}</h3>
          <p className="tm-mut">{"Extraversion motrice : se recharge par l'échange, le mouvement, le bruit. Introversion motrice : par le calme, les routines fermées, la concentration interne."}</p>
          <select data-save="" id="pm-ei" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="ext">{"Extraversion motrice"}</option>
            <option value="int">{"Introversion motrice"}</option>
            <option value="mixte">{"Mixte / non tranché"}</option>
          </select>
        </div>
        <div className="card">
          <h3>{"Recueil d'information"}</h3>
          <p className="tm-mut">{"Sensation : détail concret, consignes précises. Intuition : vision globale, consignes imagées."}</p>
          <select data-save="" id="pm-sn" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="S">{"Sensation (détail, sens)"}</option>
            <option value="N">{"Intuition (global, vision)"}</option>
            <option value="mixte">{"Mixte / non tranché"}</option>
          </select>
        </div>
        <div className="card">
          <h3>{"Décision sous pression"}</h3>
          <p className="tm-mut">{"Pensée : critères logiques, plan préétabli. Sentiment : valeurs, lien et confiance de l'encadrement."}</p>
          <select data-save="" id="pm-tf" style={{ width: "100%" }}>
            <option value="">{"?"}</option>
            <option value="T">{"Pensée (logique, plan)"}</option>
            <option value="F">{"Sentiment (valeurs, lien)"}</option>
            <option value="mixte">{"Mixte / non tranché"}</option>
          </select>
        </div>
      </div>
      <details style={{ marginTop: "12px" }}>
        <summary>{"Protocoles d'observation (sans consigne suggestive, athlète détendu)"}</summary>
        <div className="in">
          <ul>
            <li>
              <b>{"Marche et réception d'appui"}</b>
              {
                " : marche naturelle sur 20 mètres, puis demi-tour sur commande inattendue. Terrien : talon en premier contact, déroulé complet, bassin stable. Aérien : médio-pied ou avant-pied, rebond visible, arrêt par blocage sur l'avant-pied."
              }
            </li>
            <li>
              <b>{"Rotation du tronc"}</b>
              {
                " : debout, pieds écartés de la largeur du bassin, regarder un objet dans son dos sans déplacer les pieds. Associé : bassin et épaules tournent en même temps. Dissocié : les épaules tournent largement avant que le bassin s'engage."
              }
            </li>
            <li>
              <b>{"Œil directeur (trou dans les mains)"}</b>
              {
                " : bras tendus, mains jointes en ouverture triangulaire, fixer un point à 5 mètres avec les deux yeux ; fermer un œil puis l'autre. L'œil directeur est celui pour lequel le point reste centré dans l'ouverture. Croiser avec la main motrice : homolatéral ou croisé."
              }
            </li>
            <li>
              <b>{"Poussée isométrique et stabilité"}</b>
              {
                " : athlète en posture d'attente (demi-flexion) ; une charge progressive vers le bas et l'arrière est appliquée au niveau des épaules, avec prudence et arrêt au moindre inconfort. Terrien : d'autant plus stable que le centre de gravité descend et que les appuis s'enfoncent dans le sol. Aérien : instable en enfoncement, mais se rigidifie par rebond élastique si la contrainte est oscillatoire et rapide."
              }
            </li>
          </ul>
          <p className="tm-mut">
            {
              "Observation de terrain, pas un test médical. Un doute sur une douleur ou une limitation : kinésithérapeute ou médecin."
            }
          </p>
        </div>
      </details>
      <details style={{ marginTop: "12px" }}>
        <summary>{"Consignes selon le profil (hypothèses à tester)"}</summary>
        <div className="in">
          <p className="tm-mut">
            {
              "Idée commune : une consigne tournée vers l'environnement, la cible ou l'effet (consigne externe) plutôt que vers une partie du corps. Les formulations ci-dessous sont des pistes de départ, à vérifier avec l'athlète. "
            }
            <span className="badge b-vio">{"À tester"}</span>
          </p>
          <table>
            <thead>
              <tr>
                <th>{"Profil moteur"}</th>
                <th>{"Consignes qui aident"}</th>
                <th>{"À éviter"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Terrien"}</td>
                <td>{"« Pose-toi sur tes appuis », « Sens le sol », « Reste compact »"}</td>
                <td>{"« Sois léger », « Rebondis », « Regarde en l'air »"}</td>
              </tr>
              <tr>
                <td>{"Aérien"}</td>
                <td>{"« Reste haut », « Rebondis vite », « Sois élastique », « Vise l'horizon »"}</td>
                <td>{"« Fléchis plus », « Assieds-toi dans ton appui », « Baisse la tête »"}</td>
              </tr>
              <tr>
                <td>{"Associé"}</td>
                <td>{"« Tourne d'un bloc », « Amène tout ton corps avec toi »"}</td>
                <td>{"« Dissocie le bassin », « Laisse traîner tes épaules »"}</td>
              </tr>
              <tr>
                <td>{"Dissocié"}</td>
                <td>{"« Laisse partir les hanches d'abord », « Crée le décalage »"}</td>
                <td>{"« Reste bien en face », « Tourne les épaules en même temps »"}</td>
              </tr>
              <tr>
                <td>{"Large"}</td>
                <td>{"« Ouvre les coudes », « Fais de la place autour de toi », « Enveloppe ton geste »"}</td>
                <td>{"« Garde les coudes serrés », « Reste collé »"}</td>
              </tr>
              <tr>
                <td>{"Étroit"}</td>
                <td>{"« Garde le coude près des côtes », « Pique droit », « Reste compact »"}</td>
                <td>{"« Écarte les bras », « Ouvre tes coudes »"}</td>
              </tr>
            </tbody>
          </table>
          <table style={{ marginTop: "10px" }}>
            <thead>
              <tr>
                <th>{"Profil mental"}</th>
                <th>{"Sous tension, on peut voir"}</th>
                <th>{"Pour recentrer"}</th>
                <th>{"Pour débriefer"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Extraversion motrice"}</td>
                <td>{"Agitation, dispersion, gestes précipités"}</td>
                <td>{"Un mouvement bref d'extériorisation, puis le regard sur une cible externe unique"}</td>
                <td>{"Échange : laisser l'athlète parler en premier"}</td>
              </tr>
              <tr>
                <td>{"Introversion motrice"}</td>
                <td>{"Regard fuyant, lenteur, repli"}</td>
                <td>{"Isoler des stimuli extérieurs, respiration lente, un repère corporel interne"}</td>
                <td>{"Individuel, posé, voix basse ; éviter le débriefing collectif à chaud"}</td>
              </tr>
              <tr>
                <td>{"Sensation"}</td>
                <td>{"Focalisation sur un micro-détail (chaussure, balle)"}</td>
                <td>{"Une action sensorielle simple et contrôlable (« ressens ton appui gauche »)"}</td>
                <td>{"Faits tangibles, vidéo ou statistiques"}</td>
              </tr>
              <tr>
                <td>{"Intuition"}</td>
                <td>{"Perte du timing, anticipation anxieuse"}</td>
                <td>{"Images dynamiques, vision globale du jeu"}</td>
                <td>{"Sens du projet global plutôt qu'un détail isolé"}</td>
              </tr>
              <tr>
                <td>{"Pensée"}</td>
                <td>{"Froideur, contestation, excès d'analyse"}</td>
                <td>{"Une solution logique et chiffrée, un cadre binaire « si A alors je fais B »"}</td>
                <td>{"Technique, sans charge émotionnelle"}</td>
              </tr>
              <tr>
                <td>{"Sentiment"}</td>
                <td>{"Culpabilité, sentiment de rejet"}</td>
                <td>{"Rétablir d'abord le lien (regard, confiance exprimée)"}</td>
                <td>{"Effort, valeurs de l'équipe, engagement personnel"}</td>
              </tr>
            </tbody>
          </table>
          <p style={{ marginTop: "10px" }}>
            <b>{"Échauffement selon le profil (guide ActionTypes)"}</b>
          </p>
          <ul>
            <li>{"Terrien : montée progressive en charge, travail concentrique et isométrique lent, gammes d'ancrage, fentes profondes, activation fessière et ischio-jambiers, faible volume de sauts."}</li>
            <li>{"Aérien : pliométrie légère immédiate (sauts à la corde, skips courts, rebonds de cheville), éviter les étirements statiques longs."}</li>
            <li>{"Associé : gainage dynamique, lancers à deux mains sans rotation lombaire, passes ou frappes avec verrouillage du tronc."}</li>
            <li>{"Dissocié : mobilisation de la colonne thoracique, étirements dynamiques en chaîne croisée, travail de « coup de fouet » aux élastiques."}</li>
            <li>{"Large : activation des chaînes antérieures en ouverture, rotations d'épaules coudes à 90°, lancers larges, poulies en abduction."}</li>
            <li>{"Étroit : mobilisation en adduction scapulaire, activation du grand dorsal et des triceps, éducatifs de frappe ou de poussée avec serviette coincée sous les aisselles."}</li>
          </ul>
          <p style={{ marginTop: "10px" }}>
            <b>{"Course à pied : repères du guide"}</b>
          </p>
          <ul>
            <li>{"Terrien : cadence moyenne (165 à 175 pas par minute), attaque talon ou médio-pied, chaussures à drop modéré à élevé (8 à 12 mm)."}</li>
            <li>{"Aérien : cadence plus rapide (au-delà de 180), attaque avant-pied, drop faible ou nul (0 à 6 mm)."}</li>
          </ul>
          <p className="tm-mut">
            {
              "Chiffres donnés par le guide, non sourcés : à traiter comme des repères à tester, pas comme des prescriptions. Un choix de chaussures ou une douleur : podologue, kinésithérapeute ou médecin. "
            }
            <span className="badge b-vio">{"À tester"}</span>
          </p>
        </div>
      </details>
      <label className="q" htmlFor="pm-consigne" style={{ marginTop: "12px" }}>
        {"Consigne retenue avec l'athlète (en mots externes, sa formulation)"}
      </label>
      <textarea data-save="" id="pm-consigne" rows={2} defaultValue={""}></textarea>
      <label className="q" htmlFor="pm-obs" style={{ marginTop: "12px" }}>
        {
          "Ce que j'observe (marche, appuis, déplacement, rythme, gestes naturels)"
        }
      </label>
      <textarea data-save="" id="pm-obs" rows={4} defaultValue={""}></textarea>
      <label className="q" htmlFor="pm-bio" style={{ marginTop: "8px" }}>
        {
          "Tendances biomécaniques repérées (à relier à l'écran physique et à la latéralité)"
        }
      </label>
      <textarea data-save="" id="pm-bio" rows={4} defaultValue={""}></textarea>
      <label className="chk" style={{ marginTop: "8px" }}>
        <input type="checkbox" data-save="" id="pm-orient" />
        {" Point à orienter vers un kinésithérapeute ou un médecin"}
      </label>
      <details style={{ marginTop: "12px" }}>
        <summary>{"Repères et niveau de preuve"}</summary>
        <div className="in">
          <ul>
            <li>
              <b>{"Foulées aérienne et terrienne en course"}</b>
              {
                " : une classification visuelle par des entraîneurs correspond à des différences mesurées (temps de contact, rigidité de jambe) chez 91 coureurs (Gindre et al., 2016) ; économie de course comparable entre les deux (Lussiana et al., 2017). "
              }
              <span className="badge b-warn">{"Plausible"}</span>
              {", pour la course."}
            </li>
            <li>
              <b>{"Axes de coordination, œil directeur, profils psychomoteurs (extraversion, sensation, pensée) et consignes par profil"}</b>
              {
                " : issus d'un guide de référence ActionTypes fourni par Darius ; pas de validation contrôlée indépendante retrouvée, et les chiffres du guide (cadence, temps de contact) ne sont pas repris. "
              }
              <span className="badge b-vio">{"À tester"}</span>
            </li>
            <li>
              <b>{"Consigne externe plutôt qu'interne"}</b>
              {
                " : l'effet d'une attention tournée vers l'effet du mouvement est décrit par Wulf (2013, revue de quinze ans de travaux sur la focalisation de l'attention et l'apprentissage moteur). "
              }
              <span className="badge b-warn">{"Plausible"}</span>
            </li>
            <li>
              <b>
                {
                  "ActionTypes (G, D, R, C ; marche par le haut ou par le bas ; fréquence de vision)"
                }
              </b>
              {
                " : décrit par ses auteurs, sans étude contrôlée indépendante retrouvée. "
              }
              <span className="badge b-vio">{"À tester"}</span>
              {
                " : à présenter comme une hypothèse de travail, jamais comme un résultat établi."
              }
            </li>
          </ul>
        </div>
      </details>
    </section>
  );
}
