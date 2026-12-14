  /* =====================================================================
     TEST : INVENTAIRE DE LA PERFORMANCE PSYCHOLOGIQUE (42 affirmations, 7 échelles de 6 questions, 12 sports + cabinet). Test fourni par
     Darius. Échelles (colonnes de son tableau de notation, question n -> colonne (n - 1) modulo 7) : confiance, énergie négative, contrôle de
     l'attention, contrôle de la visualisation, niveau de motivation, énergie positive, contrôle de l'attitude. Sa feuille n'indiquait pas la clé
     de cotation : déduite de la formulation. Cotation de l'appli : 1 presque jamais à 5 presque toujours (ordre de son papier inversé, résultat
     identique), questions formulées négativement inversées, 10 = bien maîtrisé sur les 7 échelles, y compris « énergie négative ».
     « compétition » -> jeton {{cadre}} (le match, le tour, la course, le combat, la situation à enjeu) ; q36 « combat » conservé pour le combat ;
     cabinet : variantes écrites par l'appli pour les questions qui parlent de sport. Typos corrigées (émotions, événements, habiletés) et
     « interférer des émotions » (q17) reformulé « gérer mes émotions ». Pas de score global, pas de diagnostic. Aucune source affichée à l'athlète.
     ===================================================================== */
  (function(){
    var FREQ=['presque jamais','rarement','parfois','souvent','presque toujours'];
    /* id, échelle, texte (ou variantes), 1 = formulation négative (inversée) */
    var Q=[
      ['l1','conf',"Je me perçois davantage comme un perdant que comme un vainqueur pendant {{cadre}}.",1],
      ['l2','eneg',"Je deviens coléreux et frustré pendant {{cadre}}.",1],
      ['l3','att',"Je suis vite distrait et je perds mon attention pendant {{cadre}}.",1],
      ['l4','vis',"Avant {{cadre}}, je me vois réussir avec perfection.",0],
      ['l5','mot',"Je suis très motivé pour atteindre un meilleur niveau.",0],
      ['l6','epos',"Je peux conserver d'intenses émotions positives pendant {{cadre}}.",0],
      ['l7','atti',"Je pense positivement pendant {{cadre}}.",0],
      ['l8','conf',{"base": "Je crois en moi-même en tant qu'athlète.", "cabinet": "Je crois en moi-même face aux situations importantes.", "coach": "Je crois en moi-même face aux situations importantes."},0],
      ['l9','eneg',"Je deviens nerveux ou effrayé pendant {{cadre}}.",1],
      ['l10','att',"Il semble que mon esprit s'affole pendant les moments critiques de {{cadre}}.",1],
      ['l11','vis',"Je m'entraîne mentalement à revoir mes automatismes.",0],
      ['l12','mot',{"base": "Les objectifs que je me suis fixés en tant qu'athlète me font travailler plus dur.", "cabinet": "Les objectifs que je me suis fixés me font travailler plus dur.", "coach": "Les objectifs que je me suis fixés me font travailler plus dur."},0],
      ['l13','epos',"Je suis capable d'aimer {{cadre}} même quand je dois faire face à de nombreuses difficultés.",0],
      ['l14','atti',"Mon discours intérieur pendant {{cadre}} est négatif.",1],
      ['l15','conf',"Je perds ma confiance très vite.",1],
      ['l16','eneg',"Les erreurs me font réagir et penser négativement.",1],
      ['l17','att',"Je peux très vite gérer mes émotions et retrouver mon attention.",0],
      ['l18','vis',{"base": "Penser en images à propos de mon sport est facile pour moi.", "cabinet": "Penser en images à propos de ce que je dois faire est facile pour moi.", "coach": "Penser en images à propos de ce que je dois faire est facile pour moi."},0],
      ['l19','mot',{"base": "Je n'ai pas besoin d'être poussé pour pratiquer et m'entraîner durement ; je suis capable de le faire moi-même.", "cabinet": "Je n'ai pas besoin d'être poussé pour m'investir et travailler durement ; je suis capable de le faire moi-même.", "coach": "Je n'ai pas besoin d'être poussé pour m'investir et travailler durement ; je suis capable de le faire moi-même."},0],
      ['l20','epos',"Je tends à devenir mou sur le plan émotionnel quand les choses tournent en ma faveur pendant {{cadre}}.",1],
      ['l21','atti',"Je me donne à 100 % pendant {{cadre}}, quoi qu'il arrive.",0],
      ['l22','conf',"Je peux réaliser des performances au plus haut niveau de mon talent et de mes habiletés.",0],
      ['l23','eneg',"Mes muscles deviennent très tendus pendant {{cadre}}.",1],
      ['l24','att',"J'ai l'impression d'être dans un rêve pendant {{cadre}}.",0],
      ['l25','vis',"Je peux me voir en train de travailler à travers des situations dures prioritaires pendant {{cadre}}.",0],
      ['l26','mot',{"base": "Je suis prêt à tout pour exprimer pleinement mon potentiel d'athlète.", "cabinet": "Je suis prêt à tout pour exprimer pleinement mon potentiel.", "coach": "Je suis prêt à tout pour exprimer pleinement mon potentiel."},0],
      ['l27','epos',{"base": "Je m'entraîne avec une intensité très élevée.", "cabinet": "Je m'investis avec une intensité très élevée dans ce que j'entreprends.", "coach": "Je m'investis avec une intensité très élevée dans ce que j'entreprends."},0],
      ['l28','atti',"Je peux changer mes humeurs négatives en humeurs positives en contrôlant mes pensées.",0],
      ['l29','conf',"Je suis dur mentalement pendant {{cadre}}.",0],
      ['l30','eneg',{"base": "Des événements incontrôlables comme le vent, {{advs}} tricheurs ou de mauvais arbitres me mettent hors de moi.", "cabinet": "Des événements incontrôlables comme les imprévus, des personnes de mauvaise foi ou des décisions injustes me mettent hors de moi.", "coach": "Des événements incontrôlables comme les imprévus, des personnes de mauvaise foi ou des décisions injustes me mettent hors de moi."},1],
      ['l31','att',{"base": "Je me surprends à penser à des erreurs du passé ou à des opportunités manquées quand je pratique.", "cabinet": "Je me surprends à penser à des erreurs du passé ou à des opportunités manquées quand j'agis.", "coach": "Je me surprends à penser à des erreurs du passé ou à des opportunités manquées quand j'agis."},1],
      ['l32','vis',"J'utilise des images pendant {{cadre}}, ce qui m'aide à devenir meilleur.",0],
      ['l33','mot',"Je deviens lassé et fatigué.",1],
      ['l34','epos',"Je prends des initiatives et je suis inspiré dans les situations dures.",0],
      ['l35','atti',"D'après {{coachs}}, j'ai une bonne attitude.",0],
      ['l36','conf',{"base": "Je me projette l'image d'une performance confiante.", "combat": "Je me projette l'image d'un combat confiant.", "cabinet": "Je me projette l'image d'une situation importante vécue avec confiance.", "coach": "Je me projette l'image d'une situation importante vécue avec confiance."},0],
      ['l37','eneg',"Je peux rester calme pendant {{cadre}} quand les problèmes s'accumulent.",0],
      ['l38','att',"Ma concentration s'ébranle facilement.",1],
      ['l39','vis',"Quand je me visualise en pleine action, je peux voir et vivre les choses réellement.",0],
      ['l40','mot',{"base": "Je me réveille le matin et je suis réellement excité de pratiquer mon sport et de m'entraîner.", "cabinet": "Je me réveille le matin et je suis réellement excité de commencer ma journée et de me lancer dans mes projets.", "coach": "Je me réveille le matin et je suis réellement excité de commencer ma journée et de me lancer dans mes projets."},0],
      ['l41','epos',{"base": "Pratiquer mon sport me donne un véritable sentiment de joie et d'accomplissement.", "cabinet": "Agir pour mes objectifs me donne un véritable sentiment de joie et d'accomplissement.", "coach": "Agir pour mes objectifs me donne un véritable sentiment de joie et d'accomplissement."},0],
      ['l42','atti',"Je peux transformer une crise en opportunité.",0]
    ];
    var items=Q.map(function(r,i){var it={id:r[0],code:String(i+1),label:'Question '+(i+1),short:'Q'+(i+1),prompt:r[2],hasText:false,scaleTitle:"À quelle fréquence",low:FREQ[0],high:FREQ[4],dim:r[1]};if(r[3])it.inverted=true;return it});
    var D=[['conf','Confiance','Confiance'],['eneg',"Maîtrise de l'énergie négative",'Énergie négative'],['att',"Contrôle de l'attention",'Attention'],['vis','Contrôle de la visualisation','Visualisation'],['mot','Niveau de motivation','Motivation'],['epos','Énergie positive','Énergie positive'],['atti',"Contrôle de l'attitude",'Attitude']];
    TM.register({
      id:'ppi',
      title:"Inventaire de performance mentale",
      subtitle:'Confiance, énergies, attention, visualisation, motivation, attitude',
      description:"42 affirmations pour dresser ton profil en 7 points : confiance, énergie négative, attention, visualisation, motivation, énergie positive, attitude.",
      duration:'7 min',
      instructions:"Pour chaque affirmation, indique à quelle fréquence elle est vraie pour toi : 1 = presque jamais, 2 = rarement, 3 = parfois, 4 = souvent, 5 = presque toujours. Réponds spontanément, il n'y a pas de bonne ou de mauvaise réponse.",
      scale:{min:1,max:5},
      thresholds:{strong:7,weak:4},
      noGlobal:true,
      scoreNote:"10 = bien maîtrisé ; les affirmations formulées négativement sont déjà inversées.",
      aiContext:"Inventaire de 42 affirmations notées de 1 (presque jamais) à 5 (presque toujours), en 7 échelles de 6 questions : confiance, maîtrise de l'énergie négative, contrôle de l'attention, contrôle de la visualisation, niveau de motivation, énergie positive, contrôle de l'attitude. Chaque échelle est notée sur 10 avec 10 = bien maîtrisé (les affirmations formulées négativement sont déjà inversées). Pas de score global. Les seuils sont ceux de l'application, pas ceux d'un outil validé. Formuler des hypothèses à explorer en séance, jamais un diagnostic.",
      dimensions:D.map(function(d){return {id:d[0],title:d[1],short:d[2]}}),
      sections:[{id:'p1',title:'Affirmations',intro:"Indique à quelle fréquence chaque affirmation est vraie pour toi, de 1 (presque jamais) à 5 (presque toujours).",items:items}]
    });
  })();
