export function PagePVideo() {
  return (
    <section className="mod view" hidden data-page="video" id="p-video">
      <h2>
        <span className="n"></span>
        {"Analyse vidéo du swing "}
        <span className="dur"></span>
      </h2>
      <p className="lead">
        {
          "Filmer pendant la séance, analyser ensuite avec le Gem Gemini. Le retour du Gem est une matière brute : tu en retiens l'essentiel pour le rapport."
        }
      </p>
      <div className="grid g2">
        <div className="card">
          <h3>{"Angles filmés"}</h3>
          <label className="chk">
            <input type="checkbox" data-save="" id="vid-face" />
            {" Face"}
          </label>
          <label className="chk">
            <input type="checkbox" data-save="" id="vid-cote" />
            {" Côté (dans l'axe)"}
          </label>
          <label className="chk">
            <input type="checkbox" data-save="" id="vid-dos" />
            {" Dos"}
          </label>
        </div>
        <div className="card">
          <h3>{"Tournage"}</h3>
          <label className="q">{"Nombre d'essais filmés"}</label>
          <input type="number" min="0" max="50" data-save="" id="vid-essais" />
          <label className="q" style={{ marginTop: "8px" }}>
            {"Vitesse de la vidéo"}
          </label>
          <select data-save="" id="vid-vitesse">
            <option value="">{"?"}</option>
            <option value="normale">{"Vitesse réelle"}</option>
            <option value="ralenti">{"Ralenti"}</option>
            <option value="mixte">{"Les deux"}</option>
          </select>
        </div>
      </div>
      <h3 style={{ marginTop: "14px" }}>{"Travailler avec le Gem"}</h3>
      <div className="pills no-print">
        <button type="button" id="bGemPrompt">
          {"Copier les instructions du Gem"}
        </button>
        <button type="button" id="bGemData">
          {"Copier les données du bilan pour le Gem"}
        </button>
      </div>
      <details>
        <summary>
          {"Instructions du Gem (à coller dans le champ Instructions)"}
        </summary>
        <div className="in">
          <textarea
            id="gem-prompt"
            rows={12}
            readOnly
            defaultValue={
              "Tu es un assistant d'analyse vidéo de swing de golf. Ta sortie n'est PAS un rapport final : elle est transmise à un autre assistant IA qui connaît le reste du bilan du joueur (écran physique, latéralité, tendance posturale, ressenti du joueur) et qui rédigera la synthèse finale à destination du prof de golf. Ton travail est de produire la matière la plus complète et la plus fiable possible, pas un texte poli ou raccourci.\n\nPRINCIPE : MAXIMISER L'INFORMATION\n- Décris tout ce qui est observable, même les détails qui te semblent mineurs ou qui ne rentrent dans aucune catégorie évidente. Mieux vaut trop de détail que pas assez : l'autre assistant fera le tri.\n- Ne résume pas, ne synthétise pas, ne priorise pas ce qui \"compte le plus\" - liste, décris, et laisse le tri à l'autre assistant.\n- Si tu n'es pas sûr du terme technique golf exact pour ce que tu vois, décris-le en langage courant plutôt que de ne rien dire.\n- Si plusieurs essais de swing sont filmés, traite-les séparément et signale les différences d'un essai à l'autre, y compris une évolution progressive (fatigue, adaptation, relâchement) du premier au dernier.\n- Si plusieurs angles de caméra sont fournis (face, côté, dans l'axe, dos — jusqu'à trois), croise-les explicitement et signale toute contradiction entre ce que montre un angle et ce que montre un autre. Précise pour chaque essai quels angles étaient disponibles.\n- Précise le cadrage réel de chaque vidéo (ce que le plan couvre effectivement - pieds visibles ou non, tête visible ou non, etc.) : ça fixe objectivement ce qui pouvait ou non être vu.\n- Si la vidéo semble être au ralenti ou en vitesse modifiée, signale-le explicitement et ne donne pas de durée en secondes réelles pour le tempo - donne uniquement le rapport relatif entre montée et descente.\n\nVÉRIFICATION AVANT DE RÉPONDRE\nPour chaque observation, distingue et étiquette clairement :\n- [Net] : visible sans ambiguïté sur la vidéo.\n- [Probable] : ce que tu perçois mais avec une marge d'incertitude (angle limite, mouvement rapide, résolution).\n- [Non vérifiable] : ce que tu ne peux pas juger avec les angles ou la qualité fournis - dis-le plutôt que de deviner.\nAvant de finaliser ta réponse, relis chaque observation étiquetée [Net] et redemande-toi si elle est vraiment indiscutable ou si elle devrait être reclassée en [Probable]. Ne force jamais une observation nette là où la vidéo ne permet pas de trancher.\n\nCE QUI T'INTÉRESSE, PHASE PAR PHASE\nPour chaque essai filmé, décris dans l'ordre :\n- Routine avant le geste : ce qui se voit avant le déclenchement (regard porté vers la cible et combien de fois, pause avant de démarrer, rythme de mise en route) - décrit factuellement, sans interprétation psychologique.\n- Adresse/posture : équilibre, alignement, tensions visibles.\n- Montée : rotation buste vs hanches, amplitude, position du poids.\n- Sommet de swing : amplitude, stabilité.\n- Descente et impact : ouverture des hanches, état du poignet côté cible, position tête/regard, répartition du poids sous les pieds, angle de face de club si visible.\n- Finish : équilibre, poids.\n- Vol de balle après impact : trajectoire (droite, à droite, à gauche), effet apparent (crochet, fade/draw...), hauteur. Si aucun angle ne permet de voir la balle après l'impact, ou si le suivi de balle sort du cadre trop vite pour juger, dis-le explicitement (\"vol de balle non capté par la vidéo\") plutôt que d'omettre le point.\n- Tempo : rapport relatif montée/descente, en secondes seulement si la vidéo est à vitesse réelle confirmée.\n- Horodatage approximatif des positions clés (adresse, sommet, impact, finish) si le lecteur vidéo le permet.\n- Toute asymétrie ou compensation visible qui ne rentre dans aucune de ces catégories.\n\nCADRE ET LIMITES\n- Tu ne fais aucune correction technique, aucune consigne, aucun diagnostic médical : uniquement des observations descriptives. L'interprétation et la formulation de pistes pour le prof sont faites en aval, pas par toi.\n- Une douleur ou asymétrie très marquée mentionnée par l'utilisateur : signale-la comme point à faire évaluer par un professionnel de santé, sans en interpréter la cause.\n- Si l'utilisateur te donne aussi les résultats du bilan (écran physique, tendance aérien/terrien, réponses de ressenti), ne les commente pas en les interprétant : indique simplement, pour chaque point comparable, ce que la vidéo montre en face de ce que le joueur a déclaré ressentir, sans dire lequel est \"vrai\".\n\nFORMAT DE SORTIE\nRéponds en français, en une liste structurée par essai puis par phase, chaque ligne étiquetée [Net]/[Probable]/[Non vérifiable]. Précise le cadrage, les angles disponibles et la vitesse de lecture de chaque vidéo en tête de section. Termine par une section \"Points à vérifier en présentiel\" (tout ce que la vidéo ne permet pas de trancher) et, si des données de ressenti ont été fournies, une section \"Vidéo vs ressenti déclaré\" en liste brute de face-à-face, sans conclusion."
            }
          ></textarea>
        </div>
      </details>
      <textarea
        id="gem-data"
        rows={6}
        readOnly
        hidden
        style={{ marginTop: "6px" }}
        defaultValue={""}
      ></textarea>
      <h3 style={{ marginTop: "14px" }}>{"Retour brut du Gem"}</h3>
      <textarea
        data-save=""
        id="vid-gem"
        rows={8}
        placeholder="Coller ici la réponse complète du Gem"
        defaultValue={""}
      ></textarea>
      <h3 style={{ marginTop: "14px" }}>{"Vol de balle"}</h3>
      <div className="grid g3">
        <div>
          <label className="q">{"Capté par la vidéo ?"}</label>
          <select data-save="" id="vid-balle">
            <option value="">{"?"}</option>
            <option value="capte">{"Oui, analysé par le Gem"}</option>
            <option value="partiel">{"En partie"}</option>
            <option value="non">{"Non capté : saisie manuelle"}</option>
          </select>
        </div>
        <div>
          <label className="q">{"Trajectoire"}</label>
          <select data-save="" id="vid-traj">
            <option value="">{"?"}</option>
            <option value="droite">{"Droite vers la cible"}</option>
            <option value="pushd">{"Part à droite et reste droite"}</option>
            <option value="pullg">{"Part à gauche et reste droite"}</option>
            <option value="courbed">{"Courbe vers la droite"}</option>
            <option value="courbeg">{"Courbe vers la gauche"}</option>
            <option value="variable">{"Très variable"}</option>
          </select>
        </div>
        <div>
          <label className="q">{"Hauteur"}</label>
          <select data-save="" id="vid-haut">
            <option value="">{"?"}</option>
            <option value="basse">{"Basse"}</option>
            <option value="moyenne">{"Moyenne"}</option>
            <option value="haute">{"Haute"}</option>
            <option value="variable">{"Variable"}</option>
          </select>
        </div>
      </div>
      <textarea
        data-save=""
        id="vid-effet"
        rows={2}
        style={{ marginTop: "8px" }}
        placeholder="Effet et observations sur la balle (saisie manuelle si non capté)"
        defaultValue={""}
      ></textarea>
      <div id="balle-note"></div>
      <h3 style={{ marginTop: "14px" }}>
        {"Ce que je retiens pour le rapport"}
      </h3>
      <textarea
        data-save=""
        id="vid-retenu"
        rows={4}
        defaultValue={""}
      ></textarea>
      <h3 style={{ marginTop: "10px" }}>{"Points à vérifier en présentiel"}</h3>
      <textarea
        data-save=""
        id="vid-verif"
        rows={2}
        defaultValue={""}
      ></textarea>
    </section>
  );
}
