export function PagePFocus() {
  return (
    <section className="mod view" hidden data-page="focus" id="p-focus">
      <h2>
        <span className="n"></span>
        {"Regard, routine et focus "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Axe découverte de la préparation mentale : ce qui se voit avant le déclenchement du geste. On observe et on ouvre une piste, on ne diagnostique pas."
        }
      </p>
      <div className="grid g3">
        <div className="card">
          <h3>{"1. Choisir"}</h3>
          <p>{"Une cible précise, petite, décidée avant le geste."}</p>
        </div>
        <div className="card">
          <h3>{"2. Poser"}</h3>
          <p>
            {
              "Le regard se stabilise sur la cible avant le mouvement, environ une seconde."
            }
          </p>
        </div>
        <div className="card">
          <h3>{"3. Tenir"}</h3>
          <p>{"Le regard reste sur la cible jusqu'à la fin du geste."}</p>
        </div>
      </div>
      <h3 style={{ marginTop: "14px" }}>
        {"Observation de la routine pré-geste"}
      </h3>
      <p className="lead" style={{ marginBottom: "8px" }}>
        {"Sur le geste de précision du sport"}
        <span data-only="collectif">
          {" (tir, lancer franc, penalty, jet de 7 m, service)"}
        </span>
        <span data-only="tennis">{" (service, retour)"}</span>
        {". En direct ou en vidéo. Factuel, sans interprétation."}
      </p>
      <div className="grid g3">
        <div>
          <label className="q">{"Source"}</label>
          <select data-save="" id="foc-source">
            <option value="">{"?"}</option>
            <option value="direct">{"Observation directe"}</option>
            <option value="video">{"Vidéo"}</option>
            <option value="les2">{"Les deux"}</option>
          </select>
        </div>
        <div>
          <label className="q">
            {"Regards vers la cible avant le geste (nombre habituel)"}
          </label>
          <input type="number" min="0" max="20" data-save="" id="foc-regards" />
        </div>
        <div>
          <label className="q">{"Pause avant le déclenchement"}</label>
          <select data-save="" id="foc-pause">
            <option value="">{"?"}</option>
            <option value="nette">{"Nette et stable"}</option>
            <option value="breve">{"Brève"}</option>
            <option value="absente">
              {"Absente, le geste part directement"}
            </option>
            <option value="variable">{"Variable selon les essais"}</option>
          </select>
        </div>
        <div>
          <label className="q">{"Régularité de la mise en route"}</label>
          <select data-save="" id="foc-regul">
            <option value="">{"?"}</option>
            <option value="stable">{"Identique d'un essai à l'autre"}</option>
            <option value="variable">{"Change d'un essai à l'autre"}</option>
            <option value="fatigue">
              {"Se raccourcit ou se dégrade en fin de séance"}
            </option>
          </select>
        </div>
        <div>
          <label className="q">
            {"Test des dix gestes : fixation respectée /10"}
          </label>
          <input type="number" min="0" max="10" data-save="" id="foc-fix" />
        </div>
        <div>
          <label className="q">{"Test des dix gestes : réussite /10"}</label>
          <input type="number" min="0" max="10" data-save="" id="foc-reus" />
        </div>
      </div>
      <textarea
        data-save=""
        id="foc-obs"
        rows={2}
        style={{ marginTop: "10px" }}
        placeholder="Autres observations factuelles (respiration visible, geste d'ancrage, parole...)"
        defaultValue={""}
      ></textarea>
      <div id="focus-note" className="box"></div>
      <details>
        <summary>{"Exercice et progression quiet eye"}</summary>
        <div className="in">
          <ol>
            <li>{"Dix gestes du sport, cible et consigne annoncées."}</li>
            <li>
              {
                "Un partenaire ou une caméra valide chaque essai : regard posé avant, tenu jusqu'au bout."
              }
            </li>
            <li>{"Noter fixation /10 et réussite /10, puis dans le suivi."}</li>
          </ol>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th style={{ width: "80px" }}>{"Niveau"}</th>
                  <th>{"Condition"}</th>
                  <th style={{ width: "200px" }}>{"Passage au suivant"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{"1"}</td>
                  <td>{"Geste statique, sans enjeu."}</td>
                  <td>{"8 / 10 sur deux séances"}</td>
                </tr>
                <tr>
                  <td>{"2"}</td>
                  <td>{"Après un effort ou avec une distraction."}</td>
                  <td>{"7 / 10 sur deux séances"}</td>
                </tr>
                <tr>
                  <td>{"3"}</td>
                  <td>{"Enjeu : score, pénalité, public, chrono."}</td>
                  <td>{"Stabilité sous pression"}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="box">
            <div className="t">{"Lien avec la routine mentale"}</div>
            {
              "Respiration, choix de la cible, regard posé, geste. Quand la cible est verrouillée, le geste part."
            }
          </div>
        </div>
      </details>
      <div className="adj" data-only="golf">
        <div className="box ok">
          <div className="t">
            {"Protocole validé - putting (Vine, Moore et Wilson, 2011)"}
          </div>
          <ol>
            <li>{"Regard sur l'arrière de la balle."}</li>
            <li>{"Trou regardé trois fois maximum."}</li>
            <li>{"Fixation finale 2 à 3 s avant de démarrer."}</li>
            <li>{"Ne pas regarder la tête du club."}</li>
            <li>{"Regard sur le green 200 à 300 ms après le contact."}</li>
          </ol>
          <p style={{ margin: "6px 0 0" }}>
            {
              "En compétition réelle : +1,92 putt réussi par parcours. Quiet eye contre les « yips » : hypothèse à l'étude, non publiée."
            }
          </p>
        </div>
      </div>
      <div className="adj" data-only="tennis">
        <ul>
          <li>
            <b>{"Anticipation :"}</b>
            {
              " les experts anticipent la direction du coup plus vite grâce à une recherche visuelle plus efficace ; un entraînement perceptif sur vidéo améliore l'anticipation, y compris sur le terrain chez des joueurs de loisir (Williams et al., 2002). "
            }
            <span className="badge b-ok">{"Solide"}</span>
          </li>
          <li>
            <b>{"Retour de service :"}</b>
            {
              " d'anciens joueurs ATP s'appuient d'abord sur le contexte (score, habitudes du serveur, main dominante), puis confirment avec le lancer de balle (Vernon et al., 2018). Protocole : faire annoncer une prédiction avant le point, regarder le lancer. "
            }
            <span className="badge b-warn">{"Plausible"}</span>
          </li>
          <li>
            <b>{"Non démontré :"}</b>
            {
              " que l'expert parte avant la frappe du serveur en conditions de match (revue d'Avilés et al., 2019). Ne pas l'enseigner comme une règle."
            }
          </li>
          <li>
            <b>{"Quiet eye au service :"}</b>
            {" aucune étude vérifiable. "}
            <span className="badge b-vio">{"À tester"}</span>
          </li>
        </ul>
      </div>
      <div className="adj" data-only="foot">
        <ul>
          <li>
            <b>{"Penalty :"}</b>
            {
              " 7 semaines d'entraînement quiet eye chez 20 joueurs universitaires : tirs plus précis et 50 % de tirs arrêtés en moins en rétention ; l'avantage disparaît sous forte pression (Wood et Wilson, 2011). Protocole : fixer le coin visé, puis le ballon au point de contact. "
            }
            <span className="badge b-ok">{"Solide, petit essai"}</span>
          </li>
          <li>
            <b>{"Sous anxiété,"}</b>
            {
              " les tireurs regardent le gardien plus tôt et plus longtemps, et tirent plus au centre (Wilson et al., 2009). Consigne : « regarde ta cible, pas le gardien », répétée sous pression simulée. "
            }
            <span className="badge b-warn">{"Plausible"}</span>
          </li>
          <li>
            <b>{"Gardien :"}</b>
            {
              " les experts font moins de fixations, plus longues ; ceux qui réussissent regardent plus longtemps la jambe d'appui et déclenchent plus tard (Savelsbergh et al., 2002). "
            }
            <span className="badge b-warn">{"Plausible"}</span>
          </li>
        </ul>
      </div>
      <div className="adj" data-only="hand">
        <ul>
          <li>
            <b>{"Gardien :"}</b>
            {
              " les gardiens d'élite prédisent mieux le côté du tir (66 % contre 51 %) ; le regard ne diffère pas, c'est l'interprétation des indices qui compte : travailler la lecture, pas le placement du regard (Loffing et al., 2015). "
            }
            <span className="badge b-warn">{"Plausible"}</span>
          </li>
          <li>
            {
              "Gardiennes et gardiens n'utilisent pas les mêmes zones (tête et tronc, ou bras et ballon) ; aucune stratégie n'est démontrée supérieure (Jedziniak et al., 2025)."
            }
          </li>
          <li>
            <b>{"Tireur à 7 m :"}</b>
            {
              " transposer le protocole du penalty (cible, puis retour au geste) reste une hypothèse. "
            }
            <span className="badge b-vio">{"À tester"}</span>
          </li>
        </ul>
      </div>
      <div className="adj" data-only="volley">
        <ul>
          <li>
            <b>{"Réception :"}</b>
            {
              " les meilleurs réceptionneurs suivent la balle plus tôt et plus longtemps ; après entraînement, précision de passe améliorée d'environ 7 % sur 3 saisons (Vickers et Adolphe, 1997, rapporté par Vickers, 2016). Protocole : regard sur le serveur et la balle dès le lancer, suivi tôt, regard stable jusqu'au contact des avant-bras. "
            }
            <span className="badge b-warn">{"Plausible"}</span>
          </li>
          <li>
            {
              "Les experts anticipent mieux la passe de la passeuse, avec moins de fixations plus longues (Piras et al., 2014)."
            }
          </li>
          <li>
            <b>{"Regard du serveur :"}</b>
            {" rien de vérifiable. "}
            <span className="badge b-vio">{"À tester"}</span>
          </li>
        </ul>
      </div>
      <div className="adj" data-only="basket">
        <ul>
          <li>
            {
              "Quiet eye sur un point précis de l'arceau, sans suivre le ballon : effet documenté sur le lancer franc (Harle et Vickers, 2001). "
            }
            <span className="badge b-ok">{"Solide"}</span>
          </li>
          <li>
            {
              "Défense et lecture de jeu : regard large, puis regard ciblé au moment de l'action."
            }
          </li>
        </ul>
      </div>
      <div className="adj" data-only="combat">
        <ul>
          <li>
            {
              "Les experts fixent le tronc ou la tête de l'adversaire plutôt que les membres ; mains et appuis lus en vision périphérique."
            }
          </li>
          <li>{"Transition regard doux / regard ciblé au déclenchement."}</li>
        </ul>
      </div>
      <div className="adj" data-only="tir">
        <ul>
          <li>{"Fixation stable sur la mire ou la cible avant le lâcher."}</li>
        </ul>
      </div>
      <div className="adj" data-only="autre">
        <ul>
          <li>
            {
              "Trois questions : où est le geste de précision décisif ? Quelle est sa cible exacte ? Combien de temps avant le geste peut-on stabiliser le regard ?"
            }
          </li>
        </ul>
      </div>
    </section>
  );
}
