  /* =====================================================================
     GUIDES D'INTERPRÉTATION (kit complet) : texte écrit par l'appli, validé par Darius test par test, niveau « À tester ».
     Format (validé le 13/10/2026 avec le pilote Sommeil) : mesure = ce que mesure le test ; lire = comment lire ; dims = par dimension
     { bas (si le score est bas), question (à poser), piste (première piste) } ; croise = lectures croisées ; signaux = quand orienter ; suivi.
     Aucune donnée scientifique nouvelle : reprend les pistes et alertes déjà dans l'appli. Un test sans guide garde les repères automatiques du kit.
     ===================================================================== */
  var TM_GUIDES={
    sommeil:{
      mesure:"la perception qu'a la personne de son sommeil et de sa récupération sur les dernières semaines. Ce n'est pas une mesure du sommeil (pas d'enregistrement) ni un diagnostic.",
      lire:"regarder d'abord quelle dimension est la plus basse, puis croiser avec ce que le coaché raconte de sa charge (entraînement, travail, échéances). Un score bas isolé sur les habitudes du soir se travaille vite ; un score bas sur la qualité du sommeil qui dure appelle un avis médical.",
      dims:{
        dur:{bas:"Horaires décalés, manque de sommeil en semaine.",question:"À quelle heure te couches-tu et te lèves-tu en semaine et le week-end ?",piste:"Heure de lever fixe pendant 7 jours."},
        qual:{bas:"Endormissement difficile, réveils, sommeil peu profond, dégradation avant un événement.",question:"Qu'est-ce qui occupe ta tête quand tu te couches ?",piste:"Vider sa tête par écrit, respiration lente."},
        rec:{bas:"Fatigue au réveil et en journée, récupération lente après l'effort.",question:"Comment te sens-tu au réveil les lendemains d'efforts importants ?",piste:"Journal de forme sur 2 semaines."},
        hyg:{bas:"Écrans, caféine, chambre, absence de routine.",question:"Que fais-tu dans l'heure qui précède le coucher ?",piste:"Sas sans écran."}
      },
      croise:["Qualité basse avant les échéances seulement : piste liée au stress anticipatoire.","Durée et régularité basses avec énergie basse : piste liée à la charge ou au rythme de vie."],
      signaux:"réveils très précoces avec perte d'envie, difficultés d'endormissement qui durent plus de quelques semaines, ou fatigue intense malgré un sommeil suffisant : orienter vers un médecin.",
      suivi:"refaire le test après 4 à 6 semaines d'actions."
    }
  };

  /* Lot 1 (1.67) */
  TM_GUIDES.checkup={
    mesure:"un état des lieux global de l'athlète, en 12 questions notées de 0 à 10, sur cinq domaines : objectifs, motivation, relations, stress et récupération (dont la place du plaisir), vécu en compétition. C'est un point de départ pour ouvrir la discussion, pas un bilan complet.",
    lire:"regarder la note globale en dernier. Commencer par les deux domaines les plus bas et le plus haut, puis relire les réponses isolées très basses. Un domaine ne compte que deux ou trois questions : une seule réponse extrême suffit à le faire bouger, il faut donc la regarder en détail. Attention à la question sur le stress (Q8) : elle est inversée, 10 = bien géré.",
    dims:{
      objectifs:{bas:"Pas d'objectif clair ou pas de plan pour l'atteindre ; projet flou.",question:"Qu'est-ce que tu veux atteindre cette saison, et comment saurais-tu que c'est réussi ?",piste:"Objectif de saison découpé en étapes."},
      motivation:{bas:"Envie ou régularité d'entraînement en baisse.",question:"Qu'est-ce qui te donne envie de venir, et qu'est-ce qui te freine ?",piste:"Écrire son « pourquoi » et prendre un engagement de la semaine."},
      relations:{bas:"Tensions ou manque de soutien avec l'entraîneur, les partenaires ou la famille.",question:"Avec qui te sens-tu soutenu, et avec qui plus difficilement ?",piste:"Demander un retour précis à son entourage sportif."},
      stress:{bas:"Stress mal géré avant ou pendant les moments importants.",question:"Que ressens-tu dans ton corps et dans ta tête quand le stress monte ?",piste:"Respiration lente et routine de recentrage, puis approfondir avec un test dédié (Anxiété avant l'échéance, Confiance)."},
      competition:{bas:"Vécu difficile de la compétition ou des échéances.",question:"Que se passe-t-il pour toi les jours qui précèdent et pendant la compétition ?",piste:"Routine de préparation, puis Préparation à la compétition."}
    },
    croise:["Domaine du stress bas avec compétition basse : approfondir avec Anxiété avant l'échéance ou Confiance.","Motivation basse avec objectifs bas : souvent un projet flou plutôt qu'un manque d'envie ; commencer par clarifier l'objectif.","Tout haut partout : vérifier avec des exemples concrets avant de conclure à un bon profil (réponses trop rapides possibles)."],
    signaux:"tristesse persistante, perte d'envie générale (pas seulement du sport), tension ou peur importante qui dépasse le terrain : orienter vers un professionnel de santé.",
    suivi:"refaire le test en début de saison, puis à mi-saison."
  };
  TM_GUIDES.forcementale={
    mesure:"25 affirmations notées de 1 à 10 sur cinq domaines de la force mentale : engagement, rigueur, relations et humilité, force mentale en compétition, adaptation et autonomie. C'est une auto-évaluation : elle décrit comment l'athlète se voit.",
    lire:"comparer les domaines entre eux plutôt que de chercher une bonne note : un athlète très engagé et peu adaptable n'a pas le même besoin qu'un athlète rigoureux et peu relationnel. Les écarts entre domaines guident le choix du travail ; les questions isolées très basses donnent des exemples concrets pour la séance.",
    dims:{
      engagement:{bas:"Passion ou investissement en retrait.",question:"Qu'est-ce qui te fait t'investir, et qu'est-ce qui te fait lâcher ?",piste:"Mon pourquoi, engagement de la semaine."},
      rigueur:{bas:"Irrégularité, difficulté à tenir les routines et le cadre.",question:"Qu'est-ce que tu tiens facilement, et qu'est-ce que tu laisses tomber en premier ?",piste:"Routine d'entraînement fixe, journal de séance."},
      relations:{bas:"Difficulté à accepter les retours, à reconnaître les autres ou à s'appuyer sur eux.",question:"Comment réagis-tu quand on te dit ce que tu dois améliorer ?",piste:"Demander un retour précis et l'écouter sans se défendre."},
      mental:{bas:"Fragilité sous pression, face à l'erreur ou aux enjeux.",question:"Que se passe-t-il pour toi après une erreur ou dans un moment décisif ?",piste:"Rebond en trois temps, phrase d'ancrage ; approfondir avec Confiance ou Résilience."},
      adaptation:{bas:"Difficulté à s'ajuster aux changements ou à se prendre en charge seul.",question:"Qu'est-ce que tu fais quand le plan change ou que personne ne te dit quoi faire ?",piste:"Plan B simple et auto-bilan après chaque séance."}
    },
    croise:["Rigueur haute et adaptation basse : athlète appliqué qui peut se raidir quand le plan change.","Engagement haut et force mentale compétitive basse : envie réelle mais difficulté à la traduire sous pression.","Relations et humilité basses avec le reste haut : travailler la réception du retour avant le reste."],
    signaux:"découragement durable, peur importante de décevoir, ou perte d'estime de soi qui dépasse le sport : orienter vers un professionnel de santé.",
    suivi:"refaire le test après un cycle de 6 à 8 semaines de travail."
  };
  TM_GUIDES.habiletesbase={
    mesure:"22 affirmations notées de 1 à 10 sur quatre habiletés mentales de base : gérer ses objectifs, se relâcher ou s'activer, visualiser, se concentrer. C'est une grille d'auto-évaluation, utile pour choisir par où commencer.",
    lire:"repérer l'habileté la plus basse et commencer par elle, sauf si une autre est un point faible évident en situation. Une note basse veut souvent dire « jamais appris », pas « incapable ».",
    dims:{
      obj:{bas:"Objectifs flous, pas de suivi, confusion entre progrès et résultat.",question:"Quel est ton objectif de la semaine, et comment sauras-tu que tu l'as atteint ?",piste:"Objectif de saison en étapes, bilan d'objectifs."},
      rel:{bas:"Difficulté à descendre ou à monter en activation selon le moment.",question:"Que fais-tu quand tu es trop tendu, et quand tu manques d'énergie ?",piste:"Respiration lente, descente en activation."},
      img:{bas:"Peu d'images mentales de l'action, ou images peu nettes.",question:"Quand tu revis ou prépares une action dans ta tête, que vois-tu et que ressens-tu ?",piste:"Imagerie guidée courte."},
      conc:{bas:"Se laisse emporter par les distractions, a du mal à revenir à l'action.",question:"Qu'est-ce qui te sort de l'action, et comment reviens-tu ?",piste:"Routine de recentrage, entraînement avec distractions."}
    },
    croise:["Objectifs bas et concentration basse : souvent un manque de cible précise ; commencer par l'objectif de séance.","Relâchement bas avec le reste haut : travailler la respiration avant tout le reste.","Imagerie basse seule : sans gravité, c'est l'habileté la plus facile à apprendre."],
    signaux:"anxiété importante, pensées envahissantes ou difficultés à se relâcher qui touchent la vie quotidienne : orienter vers un professionnel de santé.",
    suivi:"refaire le test après 6 à 8 semaines de pratique régulière des exercices."
  };
  TM_GUIDES.confiance={
    mesure:"pour 11 aptitudes, la part du temps où l'athlète s'est senti pas assez confiant, confiant ou trop confiant (trois pourcentages dont le total fait 100). Le score est la part « confiant » ; les deux autres parts comptent aussi.",
    lire:"ne pas regarder seulement la part « confiant » : une part « trop confiant » élevée est un signal aussi important qu'un manque de confiance, avec un travail différent. Chercher les aptitudes où l'un des deux écarts dépasse 30 % et les rapprocher du vécu récent. Vérifier que chaque total fait bien 100.",
    dims:{
      tec:{bas:"Doute sur le jeu tactique, la décision ou la technique (manque), ou surestimation de ses moyens (excès).",question:"Dans quelle situation de jeu doutes-tu le plus de tes choix, et dans laquelle te sens-tu au-dessus de ce que tu fais vraiment ?",piste:"Preuves de réussite si manque ; retour précis du coach si excès."},
      men:{bas:"Confiance qui lâche sous pression, après une erreur ou à l'approche d'un enjeu (manque), ou excès de confiance qui fait prendre des risques inutiles.",question:"Que se passe-t-il pour ta confiance après une erreur, et quand tu mènes largement ?",piste:"Phrase d'ancrage et rebond en trois temps si manque ; routine de concentration si excès."},
      eng:{bas:"Confiance fragile dans son engagement ou dans l'entourage (entraîneur, partenaires, parents).",question:"En qui as-tu confiance autour de toi, et qu'est-ce que tu attends d'eux ?",piste:"Petits objectifs de séance, demander un retour précis."}
    },
    croise:["Confiance basse avec peu d'excès : manque de preuves vécues ; travailler sur les réussites concrètes.","Trop confiant élevé sur une aptitude : demander des exemples avant de conclure, l'excès peut masquer un doute.","Écart important entre le mental sous pression et le reste : approfondir avec Anxiété avant l'échéance."],
    signaux:"perte durable de confiance en soi qui dépasse le sport, honte ou peur de décevoir importante : orienter vers un professionnel de santé.",
    suivi:"refaire le test après un cycle de compétitions ou en fin de saison."
  };
  TM_GUIDES.stress={
    mesure:"98 symptômes de stress ressentis sur le dernier mois, notés de 0 à 3, en 9 catégories (corps, émotions, relations, motivation, comportements, pensées, sens). Ce n'est pas un diagnostic : c'est un inventaire de ce que la personne ressent.",
    lire:"relever les trois chiffres de la cotation (total, nombre de symptômes notés 2 ou 3, nombre de catégories touchées), puis regarder lesquelles sont touchées. Un stress concentré sur une ou deux catégories se travaille autrement qu'un stress diffus. Les symptômes physiques ne s'interprètent pas : ils relèvent d'un médecin.",
    dims:{
      tension:{bas:"Tensions du corps (mâchoire, cou, épaules, dos).",question:"Où le stress s'installe-t-il dans ton corps, et à quels moments ?",piste:"Détente musculaire, respiration lente."},
      physique:{bas:"Autres signes physiques (fatigue, digestion, sommeil, maux de tête).",question:"Depuis quand ces signes sont-ils là, et en as-tu parlé à un médecin ?",piste:"Avis médical d'abord ; hygiène de vie en parallèle."},
      emotion:{bas:"Irritabilité, tristesse, angoisse, émotions fortes.",question:"Quelles émotions reviennent le plus, et dans quelles situations ?",piste:"Régulation émotionnelle, pensée et version nuancée."},
      relation:{bas:"Retrait, conflits, impatience avec les autres.",question:"Comment tes relations ont-elles changé ces dernières semaines ?",piste:"Ressources de soutien, demande d'aide ciblée."},
      perception:{bas:"Hypersensibilité aux bruits, aux lumières, aux contacts, sensation d'être dépassé.",question:"Qu'est-ce qui te paraît plus pénible qu'avant ?",piste:"Pauses sensorielles, ancrage."},
      motivation:{bas:"Perte d'envie, d'élan ou d'intérêt.",question:"Qu'est-ce qui te donne encore de l'énergie, et qu'est-ce qui t'en retire ?",piste:"Petits objectifs, retrouver du plaisir."},
      comportement:{bas:"Changements de comportement (sommeil, alimentation, consommation, agitation).",question:"Qu'est-ce que tu fais différemment depuis que tu es stressé ?",piste:"Repères de rythme, bilan des habitudes."},
      intellect:{bas:"Difficulté à se concentrer, à décider, pensées en boucle.",question:"Quelles pensées reviennent le plus souvent ?",piste:"Vider sa tête par écrit, routine de recentrage."},
      existence:{bas:"Questionnement sur le sens, découragement profond, idées noires.",question:"Qu'est-ce qui donne du sens à ce que tu fais en ce moment ?",piste:"Écoute attentive et orientation vers un professionnel de santé si cela se confirme."}
    },
    croise:["Stress concentré sur le corps (tension, physique) : souvent la surcharge ; regarder le rythme et la récupération.","Catégories émotionnelles et relationnelles touchées ensemble : un travail sur les émotions et sur le soutien donne souvent plus que sur la gestion du temps.","Stress diffus (5 catégories ou plus) : prioriser en une ou deux catégories plutôt que tout traiter en même temps."],
    signaux:"toute note sur la question des idées suicidaires : conversation immédiate et orientation sans délai (3114, 24 h/24 ; 15 ou 112 en cas de danger immédiat). Total très élevé (au-dessus de 100) avec 15 symptômes ou plus à 2 ou 3 : orienter vers un professionnel de santé.",
    suivi:"refaire le test après 4 à 6 semaines d'actions, ou plus tôt si la situation change."
  };

  /* Lot 2 (1.68) */
  TM_GUIDES.fatigue={
    mesure:"la perception de la fatigue et de la surcharge sur les dernières semaines, en 24 affirmations et 5 dimensions : fatigue physique, épuisement mental, plaisir et engagement, récupération et charge, réalisation et valeur de l'activité. 10 = bien. Ce n'est pas un test de burn-out validé ni un diagnostic.",
    lire:"regarder d'abord la fatigue physique et l'épuisement mental ensemble : les deux bas à la fois est un signal plus fort qu'un seul. Puis rapprocher de la charge réelle (entraînement, travail, études, vie personnelle) et du plaisir : une fatigue qui s'accompagne d'une perte de plaisir ou de sens n'a pas le même sens qu'une fatigue de charge passagère.",
    dims:{
      phys:{bas:"Corps fatigué, lourdeur, courbatures persistantes, manque d'énergie.",question:"Comment ton corps réagit-il à la fin de semaine et après un effort important ?",piste:"Revoir le rythme et la récupération ; orienter vers un médecin ou un kinésithérapeute si cela persiste."},
      ment:{bas:"Tête saturée, difficulté à se concentrer ou à décider, irritabilité.",question:"À quel moment de la journée ou de la semaine ta tête sature-t-elle ?",piste:"Pauses, vider sa tête par écrit, alléger ce qui peut l'être."},
      plai:{bas:"Moins d'envie, moins de plaisir, activité vécue comme une corvée.",question:"Qu'est-ce que tu aimais dans cette activité et que tu retrouves moins ?",piste:"Réintroduire du plaisir et de petits objectifs choisis."},
      recup:{bas:"Récupération insuffisante ou charge trop élevée pour le temps de repos.",question:"Quand te reposes-tu vraiment, et qu'est-ce qui l'empêche ?",piste:"Planifier la récupération comme une séance ; voir aussi Sommeil et récupération."},
      real:{bas:"Doute sur l'utilité de ce qu'on fait, sentiment de ne pas avancer.",question:"Qu'est-ce qui te semble avoir de la valeur dans ce que tu fais en ce moment ?",piste:"Faire le point sur les réussites et le sens avec un objectif concret."}
    },
    croise:["Fatigue physique et mentale basses avec récupération basse : piste de surcharge ; regarder la charge et le sommeil.","Plaisir et réalisation bas avec fatigue modérée : piste de perte de sens plus que de fatigue ; explorer les attentes et le projet.","Tout bas depuis plusieurs semaines : situation à prendre au sérieux, voir les signaux."],
    signaux:"fatigue intense qui dure malgré le repos, perte d'envie générale, tristesse persistante ou douleurs qui s'installent : orienter vers un médecin ou un professionnel de santé.",
    suivi:"refaire le test après 3 à 4 semaines d'ajustement de la charge, ou plus tôt si la situation change."
  };
  TM_GUIDES.anxetat={
    mesure:"l'état du moment avant une échéance (compétition, examen, présentation, rendez-vous important), en 25 affirmations et 6 dimensions : pensées et inquiétudes, tension du corps, confiance, calme et contrôle, interprétation des sensations, lutte contre ses pensées. 10 = bien. C'est un état du moment, pas un trait de personnalité.",
    lire:"il se lit à la date du test : le même athlète n'aura pas le même score la veille et trois semaines avant. À refaire avant plusieurs échéances pour voir ce qui revient. Comparer les quatre dimensions : l'anxiété qui passe surtout par le corps ne se travaille pas comme celle qui passe par les pensées.",
    dims:{
      cog:{bas:"Pensées qui tournent, scénarios négatifs, doute sur ce qui va se passer.",question:"Quelles pensées reviennent le plus quand tu penses à l'échéance ?",piste:"Pensée, fait, version nuancée ; vider sa tête par écrit."},
      som:{bas:"Tension, cœur qui bat vite, ventre noué, mains moites.",question:"Où sens-tu l'échéance dans ton corps, et à quel moment ?",piste:"Respiration à expiration longue, relâchement."},
      conf:{bas:"Confiance basse pour cette échéance précise.",question:"Qu'est-ce qui te rassure et qu'est-ce qui te manque pour te sentir prêt ?",piste:"Preuves de réussite, phrase d'ancrage ; voir Confiance."},
      int:{bas:"Sensations lues comme une menace plutôt que comme un signe de préparation.",question:"Quand ton cœur accélère avant l'échéance, qu'est-ce que tu te dis ?",piste:"Relire les sensations comme de l'énergie disponible ; voir « Ma zone optimale »."},
      lut:{bas:"Lutte contre les pensées et la nervosité : chasser les pensées, s'en vouloir d'être nerveux, croire qu'il faut être parfaitement calme.",question:"Que se passe-t-il quand tu essaies de ne plus penser à l'échéance ?",piste:"Accueillir plutôt que combattre : fiche « Accueillir ma nervosité », dimension « Accepter et agir » du Profil des habiletés."},
      cal:{bas:"Sentiment de ne pas avoir le contrôle, difficulté à rester calme.",question:"Qu'est-ce qui dépend de toi dans cette échéance, et qu'est-ce qui n'en dépend pas ?",piste:"Distinguer ce qu'on contrôle de ce qu'on ne contrôle pas ; routine de préparation."}
    },
    croise:["Corps bas et pensées hautes : c'est surtout le corps qui exprime la tension ; commencer par la respiration et le relâchement.","Pensées basses et corps hauts : travailler les pensées avant les techniques corporelles.","Confiance basse avec calme haut : le calme ne suffit pas, il manque des preuves vécues ; voir Confiance."],
    signaux:"anxiété qui envahit la vie quotidienne ou bloque l'athlète bien au-delà de l'échéance, crises d'angoisse, évitement : orienter vers un professionnel de santé.",
    suivi:"refaire le test avant chaque échéance importante, et comparer d'une fois sur l'autre."
  };
  TM_GUIDES.resilience={
    mesure:"la façon dont la personne rebondit après une difficulté, en 18 affirmations et 4 dimensions : rebond après un coup dur, persévérance et sens, appui des autres, adaptation. 10 = bien. Ce n'est pas un test validé : c'est un repérage de ressources.",
    lire:"chercher les ressources déjà présentes avant les manques : une dimension haute sert de levier pour travailler une dimension basse. La résilience varie selon les périodes : un score bas peut refléter une période difficile et non un trait durable.",
    dims:{
      reb:{bas:"Les revers laissent longtemps des traces, difficulté à se remettre en route.",question:"Après ton dernier revers, comment as-tu repris et combien de temps cela a-t-il pris ?",piste:"Rebond en trois temps, retour sur ce qui a aidé les fois précédentes."},
      per:{bas:"Tendance à lâcher quand c'est dur, difficulté à garder un sens.",question:"Qu'est-ce qui te fait tenir quand c'est difficile ?",piste:"Mon pourquoi, petits objectifs, retrouver ce qui a du sens."},
      soc:{bas:"Peu de personnes vers qui se tourner, difficulté à demander de l'aide.",question:"Vers qui te tournes-tu quand ça ne va pas ?",piste:"Identifier deux personnes ressources et oser une demande précise."},
      ado:{bas:"Difficulté à s'ajuster quand les choses changent.",question:"Que fais-tu quand le plan ne se déroule pas comme prévu ?",piste:"Plan B simple et bilan après chaque imprévu."}
    },
    croise:["Rebond bas avec appui des autres haut : l'appui existe mais n'est pas utilisé ; travailler la demande d'aide.","Persévérance haute et appui bas : personne solitaire qui tient seule ; attention à l'épuisement.","Tout bas après un événement récent : probablement un contrecoup ; en parler avant de travailler des outils."],
    signaux:"découragement durable, perte d'espoir ou idées noires : en parler directement et orienter vers un professionnel de santé ; 3114 en cas d'idées suicidaires.",
    suivi:"refaire le test après 6 à 8 semaines, ou après une période difficile pour voir comment la personne se relève."
  };
  TM_GUIDES.perfectionnisme={
    mesure:"le rapport à l'exigence et à l'erreur, en 24 affirmations et 5 dimensions : exigence saine, rapport à l'erreur, doute sur ses actions, pression perçue des autres, standards élevés. 10 = rapport sain pour les quatre premières ; pour les standards, 10 = très élevés, ni bon ni mauvais en soi. Le profil croise standards et préoccupations (adaptatif, inadapté, peur de l'erreur sans standards, peu perfectionniste). Une exigence élevée n'est pas un problème en soi : ce qui compte est la façon de vivre l'erreur et la pression.",
    lire:"regarder l'exigence séparément du reste : une exigence haute avec un bon rapport à l'erreur est un atout ; une exigence haute avec une forte peur de l'erreur et une pression perçue forte est plus fragile. Chercher d'où vient la pression : elle est parfois imaginée plus que réelle.",
    dims:{
      exi:{bas:"Peu d'exigence ou d'ambition affichée.",question:"Quel niveau d'exigence te semble juste pour toi, et pourquoi ?",piste:"Clarifier ses objectifs et ses standards."},
      peu:{bas:"Peur de se tromper, ruminations après l'erreur, tout-ou-rien.",question:"Que se passe-t-il dans ta tête après une erreur ?",piste:"Rebond en trois temps, apprendre de l'erreur plutôt que la juger."},
      dou:{bas:"Doutes répétés sur ses gestes, ses choix, ce qui a été fait.",question:"Sur quoi doutes-tu le plus après coup ?",piste:"Preuves de réussite, routines de décision."},
      pre:{bas:"Sentiment que les autres attendent beaucoup, peur de décevoir.",question:"Qu'est-ce que les autres attendent de toi, et comment le sais-tu ?",piste:"Vérifier les attentes réelles avec les personnes concernées."},
      sta:{bas:"Standards peu élevés : pas un problème si la personne est au clair avec ses objectifs.",question:"Qu'est-ce qui te rendrait fier de ce que tu fais ?",piste:"Si l'exigence manque, explorer le sens et la motivation (moteurs de motivation)."}
    },
    croise:["Exigence haute et peur de l'erreur forte : l'exigence est là, c'est la façon de vivre l'erreur qui pèse.","Peur de l'erreur forte et pression perçue forte : explorer d'où vient l'attente perçue, ce qui est réellement exigé et ce qui est supposé.","Doute fort avec exigence haute : le doute peut venir d'un standard trop haut ; clarifier ce qu'est « assez bien »."],
    signaux:"honte intense, autocritique sévère qui touche toute la vie ou perte d'estime de soi : orienter vers un professionnel de santé.",
    suivi:"refaire le test après 6 à 8 semaines de travail sur le rapport à l'erreur."
  };
  TM_GUIDES.procrastination={
    mesure:"la façon de repousser ce qu'on a à faire, en 20 affirmations et 5 dimensions : passer à l'action, tâches pénibles ou inquiétantes, distractions, découper et planifier, vécu du report. 10 = bien.",
    lire:"chercher d'abord pourquoi la personne repousse : une émotion (tâche inquiétante, peur de mal faire) ne se traite pas comme un manque de méthode (tâche trop grosse, pas de premier geste) ou un environnement trop distrayant.",
    dims:{
      rep:{bas:"Report fréquent, démarrage au dernier moment.",question:"Qu'as-tu repoussé cette semaine, et qu'as-tu fait à la place ?",piste:"Premier geste de moins de deux minutes, accroché à une habitude existante (« après X, je fais Y »)."},
      emo:{bas:"Évitement des tâches floues, grosses ou inquiétantes ; attente d'avoir envie.",question:"Qu'est-ce que tu ressens juste avant de repousser ?",piste:"Travailler l'inquiétude et le rapport à l'erreur ; commencer avant d'avoir envie."},
      dis:{bas:"Téléphone, dispersion, fausses urgences.",question:"Qu'est-ce qui t'interrompt le plus quand tu travailles ?",piste:"Rituel d'entrée : lieu, durée, règle du téléphone, objectif unique écrit."},
      dec:{bas:"Tâches trop grosses, première étape inconnue, temps sous-estimé.",question:"Quelle est la toute première étape de ton travail le plus repoussé ?",piste:"Découper en étapes de 15 à 30 minutes avec un verbe d'action ; placer le difficile sur les pics d'énergie."},
      csq:{bas:"Culpabilité, urgence et stress à l'approche des échéances.",question:"Comment te sens-tu le soir quand tu as repoussé ?",piste:"Temps libre vraiment libre et rituel de fin de journée ; la culpabilité entretient l'évitement."}
    },
    croise:["Évitement haut avec perfectionnisme ou anxiété avant l'échéance : le report protège de la peur de mal faire ; traiter la peur avant la méthode.","Découpage bas avec évitement bas : manque de méthode surtout ; outils de découpage et de démarrage d'abord.","Distractions hautes avec sommeil ou fatigue dégradés : vérifier l'énergie avant de parler de concentration."],
    signaux:"évitement massif avec anxiété forte, tristesse persistante, consommation pour tenir ou retrait de toute activité : évaluer, orienter vers un médecin ou un psychologue.",
    suivi:"refaire le test après 5 à 6 semaines de travail sur le démarrage et l'organisation."
  };
  TM_GUIDES.estime={
    mesure:"l'estime de soi par 10 affirmations notées de 1 à 4 (échelle de Rosenberg), avec un total sur 40 et deux dimensions : estime positive et absence de dévalorisation. Ce n'est pas un diagnostic.",
    lire:"regarder le total et sa grille, puis les deux dimensions : une estime positive correcte avec beaucoup de dévalorisation n'a pas la même histoire qu'une estime positive faible. Une seule passation donne une photo ; l'évolution compte plus que le chiffre.",
    dims:{
      pos:{bas:"Peu de sentiment de valeur, de qualités, de compétences, de satisfaction.",question:"Qu'est-ce que tu apprécies chez toi, et qu'est-ce qui t'est difficile à reconnaître ?",piste:"Lister ses réussites et ses qualités, puis les relire."},
      neg:{bas:"Beaucoup de pensées dévalorisantes, sentiment d'être inutile ou de ne rien valoir.",question:"Dans quelles situations ces pensées apparaissent-elles ?",piste:"Pensée, fait, version nuancée ; écoute attentive et orientation vers un professionnel de santé si cela se confirme."}
    },
    croise:["Estime positive correcte et dévalorisation forte : les ressources existent mais des pensées négatives prennent le dessus à certains moments.","Estime positive faible et dévalorisation faible : estime fragile sans autocritique forte ; commencer par valoriser les réussites.","Total très bas : à explorer avec soin, voir les signaux."],
    signaux:"« tout à fait en accord » aux affirmations 9 et 10 (se sentir inutile, bon à rien), total très faible ou pensées de dévalorisation envahissantes : en parler directement et orienter vers un professionnel de santé ; 3114 en cas d'idées suicidaires.",
    suivi:"refaire le test après 6 à 8 semaines de travail."
  };
  TM_GUIDES.workaholisme={
    mesure:"le surinvestissement dans le travail ou l'entraînement sur les 12 derniers mois, par 12 affirmations de fréquence notées de 1 à 5, en trois sous-échelles : excès, compulsion, dépendance et conséquences. Total sur 60 et seuils indicatifs, non étalonnés. Ce n'est pas un diagnostic.",
    lire:"regarder d'abord le repérage (positif ou négatif) et le total, puis les trois sous-échelles : excès haut seul décrit quelqu'un d'engagé ou de contraint, compulsion haute seule quelqu'un qui ne décroche pas malgré un temps normal, les deux ensemble un fonctionnement de workaholique. Citer les items de dépendance cotés 4 ou 5 avec leur sujet.",
    dims:{
      ex:{bas:"Heures au-delà de ce qui est prévu, travail le soir et le week-end, pression de délais, continuer quand les autres s'arrêtent.",question:"Quand t'arrête-t-on, et qu'est-ce qui te fait continuer ?",piste:"Poser des limites de temps et des moments sans travail, puis observer ce qui se passe."},
      co:{bas:"Besoin de travailler même sans envie, culpabilité de ne pas travailler, difficulté à se détendre, irritabilité si empêché.",question:"Que ressens-tu quand tu t'arrêtes volontairement ?",piste:"Exercices de détente et de lâcher-prise progressifs, travail sur la culpabilité."},
      de:{bas:"Travail qui occupe presque toutes les pensées, travail pour fuir un souci, échecs à réduire, conséquences sur la santé, le sommeil ou les relations.",question:"Qu'est-ce que le travail t'évite de ressentir, et qu'est-ce qu'il te coûte ?",piste:"Explorer la fonction du travail et évaluer l'épuisement ; orienter si la santé est touchée."}
    },
    croise:["Workaholisme élevé et épuisement haut : surinvestissement chronique, priorité à la récupération.","Conscience haute et névrosisme haut au profil de personnalité : perfectionnisme anxieux, terrain de workaholisme.","Excès haut avec compulsion basse : investissement choisi ou contraint par le contexte ; regarder la charge réelle avant de parler de fonctionnement."],
    signaux:"item 12 (conséquences sur la santé, le sommeil ou les relations) coté 4 ou 5 : entretien et évaluation de l'épuisement en priorité ; santé touchée : orienter vers un médecin.",
    suivi:"refaire après 8 à 12 semaines de travail sur les limites et la récupération."
  };
  TM_GUIDES.epuisement={
    mesure:"l'épuisement sur les 4 dernières semaines, par 19 affirmations de fréquence notées de 1 à 5, en trois dimensions de 6 items (épuisement, détachement, efficacité réduite) et un item de vigilance non coté (humeur et espoir). Total sur 90 et seuils indicatifs, non étalonnés. Ce n'est pas un diagnostic.",
    lire:"regarder le total, puis le profil que dessinent les trois dimensions : épuisement installé, épuisement avec repli, épuisé et en doute, fatigue d'engagement, démotivation, désengagement, perte de confiance. L'item 19 se lit à part, par le praticien seul.",
    dims:{
      EE:{bas:"Vidé en fin de journée, fatigué dès le réveil, à bout émotionnellement, récupération mauvaise même avec du repos.",question:"Qu'est-ce qui te vide le plus, et qu'est-ce qui te recharge encore ?",piste:"Récupération, sommeil, charge et soutien ; avis médical si cela dure."},
      DE:{bas:"Distance, doute sur l'utilité, cynisme, minimum syndical, irritabilité avec les autres, envie d'investissement perdue.",question:"Qu'est-ce qui a changé dans ton rapport à ce que tu fais ?",piste:"Explorer le sens, les valeurs et la relation aux autres ; test des moteurs de motivation."},
      ER:{bas:"Sentiment de résultats qui ne comptent pas, moins de compétence, moins de confiance, moins d'utilité pour les autres.",question:"Qu'est-ce qui te fait douter de ce que tu sais faire ?",piste:"Relire les réussites récentes, retrouver des repères de compétence."}
    },
    croise:["Épuisement haut et workaholisme élevé : surinvestissement chronique, priorité à la récupération.","Détachement haut et amotivation haute au test des moteurs : désengagement, explorer le sens.","Conscience et névrosisme hauts au profil de personnalité : terrain d'épuisement."],
    signaux:"item 19 coté 3 ou plus : aborder l'humeur et l'espoir le jour même ; idées de mort : 3114 en France ; item 19 coté 4 ou 5 avec un total de 54 ou plus : évaluation du risque et avis médical ; total de 72 ou plus : évaluer la santé sans attendre.",
    suivi:"refaire après 4 à 8 semaines, plus tôt si la situation évolue."
  };
  TM_GUIDES.personnalite={
    mesure:"un profil de personnalité en 80 affirmations notées de 1 à 5 : cinq grands traits (deux facettes chacun), un style comportemental (type DISC) et des axes d'énergie et de décision calculés à partir des facettes, six styles de communication et quatre réactions au stress. Seuils indicatifs, non étalonnés. Aucun trait n'est bon ou mauvais.",
    lire:"lire des positions sur un continuum, jamais des types figés ni des étiquettes. Commencer par le style dominant et le canal de communication pour adapter la séance, puis le mode de réaction au stress, puis les combinaisons à surveiller. Le code à 4 lettres est un repère de langage, pas le MBTI.",
    croise:["Conscience haute et névrosisme haut : perfectionnisme anxieux, proposer les tests de workaholisme, d'épuisement et de perfectionnisme.","Conscience haute, agréabilité haute et stress « appel et plaire » : surinvestissement pour plaire, travailler les limites.","Extraversion basse, névrosisme haut et stress « retrait » : silence en cas de difficulté, prévoir des points de contact réguliers.","Ouverture basse et névrosisme haut : introduire les changements par petites étapes."],
    signaux:"aucun signal propre à ce test ; si les réponses évoquent une souffrance durable, passer par un outil de repérage adapté.",
    suivi:"inutile de le refaire à court terme : un profil de personnalité est stable, on le relit selon la situation."
  };
  TM_GUIDES.moteurs={
    mesure:"ce qui fait avancer et comment la motivation est régulée, par 34 affirmations notées de 1 à 5 : huit besoins moteurs (autonomie, maîtrise, lien, reconnaissance, défi, sécurité, sens, plaisir et variété) et cinq types de régulation (intrinsèque, identifiée, introjectée, externe, amotivation), avec un indice d'autonomie. Seuils indicatifs, non étalonnés.",
    lire:"repérer les deux moteurs principaux et les deux besoins peu moteurs, puis l'indice d'autonomie : autonome, mixte ou contrôlé. Un moteur haut n'est pas une qualité : il dit sur quoi s'appuyer pour proposer un cadre. Citer les items avec leur sujet.",
    croise:["Amotivation haute et détachement haut au test d'épuisement : désengagement, explorer le sens.","Pression interne (introjectée) haute : surveiller perfectionnisme et surinvestissement.","Besoin de défi haut et agréabilité basse au profil de personnalité : compétiteur, canaliser."],
    signaux:"amotivation élevée (7 ou plus sur 10) : explorer la perte de sens et passer le test d'épuisement.",
    suivi:"refaire après une période de changement (nouvelle saison, nouveau poste) ou après 3 mois de travail sur le sens."
  };
  TM_GUIDES.stai={
    mesure:"l'anxiété-trait, c'est-à-dire la disposition générale à ressentir de l'anxiété (pas celle du moment), par 20 affirmations notées de 1 à 4, avec un total sur 80 situé par une grille Hommes ou Femmes. Repères d'adultes : à interpréter avec prudence pour un mineur. Ce n'est pas un diagnostic.",
    lire:"relever le total, choisir la grille correspondante, puis lire le niveau : dans la moyenne, au-dessus, élevé. Une disposition anxieuse n'est pas un problème en soi : elle indique surtout où préparer les situations de pression. Pour l'état du moment avant une échéance, utiliser « Anxiété avant l'échéance ».",
    dims:{
      p1:{bas:"Total élevé : disposition à ressentir de l'anxiété en général, au-delà d'une échéance précise.",question:"Depuis quand te sens-tu ainsi, et dans quelles situations est-ce le plus fort ?",piste:"Respiration à expiration longue, pensée, fait, version nuancée ; préparer les situations de pression."}
    },
    croise:["Total élevé avec Estime de soi basse : explorer ensemble ; l'anxiété peut s'alimenter du doute sur soi.","Total dans la moyenne mais Anxiété avant l'échéance élevée : anxiété liée à l'échéance plus qu'à la personne.","Total élevé et Sommeil perturbé : regarder le sommeil en même temps."],
    signaux:"total élevé qui dure, crises d'angoisse, évitement, retentissement sur la vie quotidienne : orienter vers un professionnel de santé.",
    suivi:"refaire le test après plusieurs mois ; un trait bouge lentement, ne pas le refaire trop souvent."
  };

  /* Lot 3 (1.69) */
  TM_GUIDES.precompet={
    mesure:"la préparation d'une échéance précise : trois objectifs écrits (résultat, performance, processus), puis dix questions notées de 0 à 10 sur cinq blocs (préparation, forces et faiblesses, adversaire et stratégie, maîtrise mentale, objectifs et plan B), avec un thermomètre global. À remplir quelques jours avant l'échéance.",
    lire:"commencer par les trois objectifs écrits : sont-ils distincts, et celui de processus est-il bien ce que l'athlète contrôle ? Puis repérer le bloc le plus bas et le lire avec les réponses écrites. Le thermomètre global compare le ressenti à la moyenne des notes : un écart marqué est à explorer.",
    dims:{
      prep:{bas:"Préparation jugée insuffisante ou mal organisée.",question:"Qu'est-ce qui te manque pour te sentir prêt, et que peux-tu encore faire d'ici l'échéance ?",piste:"Routine de préparation et plan d'ici la date."},
      forces:{bas:"Flou sur ses forces, ou faiblesses qui occupent toute la place.",question:"Quelles sont tes trois forces sur lesquelles t'appuyer, et ta faiblesse à gérer ?",piste:"Preuves de réussite, stratégie qui s'appuie sur les forces."},
      adv:{bas:"Peu de connaissance de l'adversaire ou pas de stratégie claire.",question:"Qu'est-ce que tu sais de ce qui t'attend, et quel est ton plan ?",piste:"Plan de jeu simple en deux ou trois points."},
      mental:{bas:"Doute sur sa capacité à garder la maîtrise sous pression.",question:"Qu'est-ce qui pourrait te déstabiliser ce jour-là, et que fais-tu dans ce cas ?",piste:"Routines de recentrage, phrase d'ancrage, respiration."},
      obj:{bas:"Objectifs vagues ou pas de plan B.",question:"Que fais-tu si les choses ne se passent pas comme prévu ?",piste:"Plan B écrit et objectif de processus précis."}
    },
    croise:["Objectif de résultat seul, sans processus : l'athlète s'appuie sur ce qu'il ne contrôle pas ; travailler l'objectif de processus.","Maîtrise mentale basse avec thermomètre élevé : possible minimisation ; vérifier avec des exemples.","Préparation haute et plan B bas : préparation solide mais fragile face à l'imprévu."],
    signaux:"peur intense, panique, insomnie ou évitement liés à l'échéance : approfondir avec Anxiété avant l'échéance et orienter vers un professionnel de santé si cela déborde l'échéance.",
    suivi:"refaire avant chaque échéance importante, puis faire le bilan avec Bilan de post-compétition."
  };
  TM_GUIDES.postcompet={
    mesure:"le bilan à froid d'une compétition ou d'une échéance : six questions notées de 0 à 10 sur trois blocs (performance et ressenti, adversaire et moments clés, réflexion et apprentissages), avec un thermomètre global.",
    lire:"ne pas rester sur le résultat : chercher ce que l'athlète a appris et ce qu'il garde pour la prochaine fois. Le bon moment est quelques heures ou un jour après, pas à chaud. Comparer le ressenti, la performance et le recul pour voir si l'un tire les autres.",
    dims:{
      perf:{bas:"Vécu difficile de la performance ou du ressenti pendant l'échéance.",question:"Qu'est-ce qui s'est passé pour toi, dans ton corps et dans ta tête ?",piste:"Trois réussites, trois erreurs."},
      adv:{bas:"Peu de lecture des moments clés ou de l'adversaire.",question:"Quels ont été les deux moments qui ont fait basculer, et que s'est-il passé pour toi ?",piste:"Revoir les moments clés avec une grille simple."},
      appr:{bas:"Peu de recul sur ce qui aurait pu être changé, ressenti flou.",question:"Qu'est-ce que tu ferais différemment, et qu'est-ce que tu gardes ?",piste:"Un ou deux apprentissages écrits, à relire avant la prochaine échéance."}
    },
    croise:["Performance haute et recul bas : bonne performance mais peu de leçons ; prendre le temps de nommer ce qui l'a rendue possible.","Performance basse et recul haut : athlète lucide ; l'appuyer plutôt que de lui faire refaire l'analyse.","Ressenti bas malgré un résultat correct : explorer ce qui reste, en particulier si cela se répète."],
    signaux:"tristesse ou honte qui durent plusieurs jours après l'échéance, autocritique sévère ou envie d'arrêter : en parler et orienter vers un professionnel de santé si cela persiste.",
    suivi:"relier le bilan à la préparation suivante : relire les apprentissages avant la prochaine échéance."
  };
  TM_GUIDES.flow={
    mesure:"l'expérience vécue lors d'une compétition ou d'un entraînement précis, en 20 affirmations et 4 dimensions : absorption, clarté et rythme, contrôle et confiance, plaisir et sens. 10 = bien. Ce test se remplit juste après une expérience précise, pas en général.",
    lire:"toujours le rattacher à l'expérience choisie : la même personne aura des scores très différents sur un bon match et sur un mauvais entraînement. Comparer deux expériences (une réussie, une difficile) est plus riche qu'un score isolé. Un score bas n'est pas un échec : il indique où l'expérience s'est dérobée.",
    dims:{
      abs:{bas:"Distractions, pensées parasites, attention éparpillée.",question:"À quel moment as-tu quitté l'action, et qu'est-ce qui t'en a sorti ?",piste:"Routine de recentrage, entraînement avec distractions."},
      cla:{bas:"Manque de clarté sur quoi faire, rythme subi, difficulté à lire le jeu.",question:"Savais-tu à chaque moment quoi faire, et comment le savais-tu ?",piste:"Objectifs de processus simples et repères d'attention."},
      con:{bas:"Sentiment de ne pas maîtriser, doute, crispation.",question:"À quel moment as-tu senti que tu perdais le contrôle ?",piste:"Respiration, phrase d'ancrage ; voir Confiance."},
      pla:{bas:"Peu de plaisir ou de sens pendant l'expérience.",question:"Qu'est-ce qui t'a fait plaisir, et qu'est-ce qui l'a gâché ?",piste:"Réintroduire du plaisir et du sens dans la préparation."}
    },
    croise:["Absorption haute et plaisir bas : engagé mais sans plaisir ; explorer la pression.","Contrôle bas avec clarté haute : bonne lecture du jeu mais manque de confiance dans l'exécution.","Tout bas lors d'une expérience précise : en parler avant de généraliser, un mauvais jour n'est pas un profil."],
    signaux:"détresse ou dégoût marqué à l'issue de l'expérience, évitement : en parler directement et orienter vers un professionnel de santé si cela persiste.",
    suivi:"refaire après une autre expérience, réussie puis difficile, pour comparer."
  };
  TM_GUIDES.equilibre={
    mesure:"la façon dont la personne perçoit l'équilibre de sa vie, en 20 affirmations et 5 domaines : sport ou loisirs, études ou travail, famille, amis et vie sociale, temps pour soi et santé. 10 = bien.",
    lire:"regarder la répartition plus que le niveau : un domaine très haut et un domaine très bas ensemble disent souvent un déséquilibre (tout investi dans un domaine au détriment d'un autre). Chercher le domaine qui prend la place des autres, et celui qui est le plus négligé.",
    dims:{
      sport:{bas:"Insatisfaction dans le sport ou les loisirs, ou ce domaine occupe trop de place.",question:"Quelle place prend ce domaine dans ta semaine, et est-ce celle que tu veux ?",piste:"Redéfinir ses priorités et son temps."},
      etu:{bas:"Études ou travail source de pression ou de manque de temps.",question:"Qu'est-ce qui pèse le plus dans ton travail ou tes études ?",piste:"Organisation du temps et des priorités."},
      fam:{bas:"Tensions, manque de temps ou de soutien dans la famille.",question:"Qu'est-ce que tu aimerais changer dans ta vie de famille ?",piste:"Un moment partagé régulier et une conversation ciblée."},
      soc:{bas:"Peu de temps avec les amis, isolement relatif.",question:"Avec qui passes-tu du temps qui te fait du bien ?",piste:"Réserver du temps fixe pour les relations choisies."},
      moi:{bas:"Peu de temps pour soi, santé négligée.",question:"Quand t'accordes-tu du temps pour toi, sans obligation ?",piste:"Bloquer un créneau pour soi chaque semaine."}
    },
    croise:["Sport très haut et le reste bas : sport comme refuge ou comme tout ; voir Place du sport dans mon identité.","Temps pour soi bas avec travail ou sport pesants : surcharge ; voir Fatigue et surcharge.","Famille et amis hauts, le reste bas : un domaine soutient, les autres sont à regarder."],
    signaux:"isolement important, sentiment de n'avoir plus de place nulle part ou tristesse persistante : orienter vers un professionnel de santé.",
    suivi:"refaire après 6 à 8 semaines de réajustement."
  };
  TM_GUIDES.motivation={
    mesure:"les raisons pour lesquelles la personne s'investit, en 20 affirmations et 5 dimensions inspirées de l'autodétermination : plaisir, sens et valeurs, absence de pression interne, absence de pression des autres, absence de démotivation. 10 = bien. Formulation propre à l'appli, pas un outil validé.",
    lire:"regarder d'abord si la motivation est portée par le plaisir et le sens (dimensions intérieures) ou par la pression (interne ou venant des autres). Une forte motivation tirée par la pression n'a pas la même durabilité qu'une motivation tirée par le plaisir. Une démotivation haute (score bas) est à lire à part.",
    dims:{
      int:{bas:"Peu de plaisir dans l'activité elle-même.",question:"Qu'est-ce que tu aimes vraiment dans ce que tu fais ?",piste:"Réintroduire du plaisir, de la variété, du jeu."},
      ide:{bas:"Sens et valeurs peu clairs, objectifs perçus comme imposés.",question:"Pourquoi fais-tu cela, et est-ce que c'est important pour toi ?",piste:"Mon pourquoi, objectifs choisis."},
      intr:{bas:"Pression interne forte : culpabilité, obligation, peur de lâcher.",question:"Qu'est-ce que tu te dis quand tu n'as pas envie de t'entraîner ?",piste:"Distinguer exigence et culpabilité, assouplir les règles internes."},
      ext:{bas:"Pression des autres forte : attentes, récompenses, peur du jugement.",question:"Qu'est-ce que les autres attendent de toi, et que veux-tu toi ?",piste:"Clarifier les attentes réelles et ce qui est à soi."},
      amo:{bas:"Démotivation : sentiment que cela ne sert à rien, envie d'arrêter.",question:"Depuis quand ressens-tu cela, et qu'est-ce qui a changé ?",piste:"Explorer la perte de sens ; voir Fatigue et surcharge."}
    },
    croise:["Plaisir bas avec pression forte : l'activité tient par obligation ; risque de lassitude.","Sens haut et plaisir bas : motivation de projet ; chercher à remettre du plaisir.","Démotivation haute avec fatigue élevée : regarder la charge avant le projet."],
    signaux:"désintérêt général qui dépasse l'activité, tristesse persistante ou perte d'envie de tout : orienter vers un professionnel de santé.",
    suivi:"refaire après 6 à 8 semaines, ou après un changement important (équipe, entraîneur, projet)."
  };
  TM_GUIDES.identite={
    mesure:"la place d'une activité (le sport) dans l'image que la personne a d'elle-même, en 24 affirmations et 6 dimensions : image de soi, reconnaissance des autres, autres rôles et projets, lien aux résultats, valeurs et cohérence, ce que je veux incarner. 10 = identité équilibrée. Un fort investissement n'est pas un problème en soi.",
    lire:"regarder si l'identité repose sur un seul rôle : image de soi très liée à l'activité, peu d'autres rôles, humeur dépendante des résultats. Cette combinaison fragilise en cas de blessure, d'arrêt ou de mauvaise période. À l'inverse, des valeurs claires et plusieurs rôles protègent. Particulièrement utile après une blessure, un arrêt ou pour un double projet.",
    dims:{
      iden:{bas:"Se définit presque uniquement par l'activité.",question:"Qui es-tu en dehors de ton sport ?",piste:"Explorer ses autres rôles et ce qui compte hors du terrain."},
      recon:{bas:"Reconnaissance des autres limitée à l'activité.",question:"Pour quoi les autres t'apprécient-ils, en dehors du sport ?",piste:"Faire le point sur les qualités reconnues hors de l'activité."},
      plur:{bas:"Peu de projets ou d'intérêts en dehors de l'activité.",question:"Qu'est-ce que tu aimerais faire en dehors du sport ?",piste:"Un projet ou un centre d'intérêt hors de l'activité."},
      res:{bas:"Humeur et valeur de soi dépendent des résultats.",question:"Que se passe-t-il pour toi les jours où les résultats ne suivent pas ?",piste:"Distinguer sa valeur de ses résultats ; objectifs de processus."},
      val:{bas:"Valeurs peu claires ou décalage entre ses valeurs et sa pratique.",question:"Quelles valeurs comptent pour toi, et sont-elles respectées dans ta pratique ?",piste:"Clarifier ses valeurs et un geste concret qui les exprime."},
      inc:{bas:"Peu de clarté sur ce qu'on veut incarner.",question:"Qu'est-ce que tu veux que les autres retiennent de toi ?",piste:"Une phrase sur ce que l'on veut incarner, à relire."}
    },
    croise:["Image de soi très liée à l'activité avec peu d'autres rôles : fragilité possible en cas de blessure ou d'arrêt ; à explorer.","Résultats dominants avec valeurs claires : les valeurs peuvent servir d'appui quand les résultats baissent.","Tout bas après une blessure ou un arrêt : contrecoup ; en parler avant de travailler l'identité."],
    signaux:"sentiment de ne plus rien valoir en dehors de l'activité, perte de repères ou tristesse persistante après un arrêt : orienter vers un professionnel de santé.",
    suivi:"refaire après une période de changement (blessure, arrêt, fin de saison) pour voir comment l'identité évolue."
  };

  /* Lot 4 (1.70) */
  TM_GUIDES.habiletes={
    mesure:"le profil des habiletés mentales : de 18 à 88 questions selon la version (courte, standard, complète), notées de 1 à 7, regroupées en habiletés de base (concentration, imagerie, planification, activation, gestion de l'anxiété, récupération) puis, dans la version complète, en habiletés plus fines (confiance, engagement, peur, pratique mentale, objectifs, relaxation, recentrage, dialogue interne, émotions, automaticité, motivation et plaisir, pensées négatives). 10 = habileté bien maîtrisée.",
    lire:"commencer par la version standard pour repérer les deux ou trois habiletés les plus basses, puis passer à la version complète si l'on veut les détailler. Lire les scores comme des priorités de travail, pas comme un classement : une habileté basse peut n'avoir jamais été travaillée. Dans les trois habiletés basses, choisir celle qui pèse le plus sur la situation décrite par l'athlète.",
    dims:{
      conc:{bas:"Difficulté à rester sur l'action, distractions, décrochage.",question:"Qu'est-ce qui te sort de l'action, et à quel moment ?",piste:"Routine de recentrage, entraînement avec distractions."},
      img:{bas:"Peu d'images mentales, ou images peu précises ou peu utiles.",question:"Quand tu te représentes une action, que vois-tu et que ressens-tu ?",piste:"Imagerie guidée courte."},
      plan:{bas:"Préparation peu structurée, objectifs peu progressifs.",question:"Comment prépares-tu une échéance, étape par étape ?",piste:"Plan de préparation à difficulté progressive."},
      act:{bas:"Difficulté à monter ou descendre en activation selon le besoin.",question:"Que fais-tu quand tu es trop haut ou trop bas avant une action ?",piste:"Respiration, descente et montée en activation."},
      anx:{bas:"Corps tendu, inquiétude, sensations très différentes en situation à enjeu.",question:"Que ressens-tu dans ton corps avant un moment important ?",piste:"Respiration à expiration longue ; voir Anxiété avant l'échéance."},
      rec:{bas:"Difficulté à relâcher, dormir ou s'alimenter après un enjeu.",question:"Comment se passe ta soirée après une échéance importante ?",piste:"Rituel de récupération ; voir Sommeil et récupération."},
      conf:{bas:"Doute sur ses capacités, confiance fragile.",question:"Dans quelles situations doutes-tu le plus de toi ?",piste:"Preuves de réussite ; voir Confiance."},
      eng:{bas:"Engagement irrégulier, peu de volonté de s'investir.",question:"Qu'est-ce qui te fait t'investir, et qu'est-ce qui te freine ?",piste:"Mon pourquoi, engagement de la semaine."},
      peur:{bas:"Peur de l'échec, de la blessure ou du jugement qui freine l'action.",question:"De quoi as-tu peur, précisément, dans ces moments ?",piste:"Nommer la peur, exposition progressive, plan B."},
      prat:{bas:"Peu de pratique mentale en dehors des séances.",question:"Que fais-tu mentalement pour t'entraîner en dehors du terrain ?",piste:"Courtes séances d'imagerie intégrées à la semaine."},
      but:{bas:"Objectifs flous, pas de suivi ni de bilan.",question:"Quel est ton objectif de la période, et comment sauras-tu que tu l'as atteint ?",piste:"Objectif de saison en étapes."},
      relax:{bas:"Difficulté à relâcher les tensions.",question:"Où tes tensions s'installent-elles, et que fais-tu pour les relâcher ?",piste:"Relâchement musculaire, respiration lente."},
      recent:{bas:"Difficulté à revenir à l'action après une erreur ou une distraction.",question:"Comment reviens-tu dans l'action après une erreur ?",piste:"Routine de recentrage en trois temps."},
      dial:{bas:"Dialogue interne dur, critique ou découragé.",question:"Qu'est-ce que tu te dis quand ça ne va pas ?",piste:"Reformuler le dialogue interne, phrase d'ancrage."},
      emo:{bas:"Difficulté à réguler ses émotions pendant l'activité.",question:"Quelles émotions prennent le dessus, et à quel moment ?",piste:"Rebond en trois temps, régulation émotionnelle."},
      auto:{bas:"Automatismes fragiles sous pression, tendance à trop penser le geste.",question:"Que se passe-t-il quand tu te mets à réfléchir à ton geste ?",piste:"Cible externe, routine simple avant l'action."},
      mot:{bas:"Moins de plaisir et de motivation à pratiquer.",question:"Qu'est-ce que tu aimais et que tu retrouves moins ?",piste:"Réintroduire du plaisir ; voir Motivation."},
      acc:{bas:"Lutte contre la nervosité et les pensées gênantes ; l'action dépend de l'état du moment.",question:"Que fais-tu quand la peur ou une pensée gênante arrive pendant l'action ?",piste:"Fiche « Accueillir ma nervosité » ; exercices « Nommer et laisser passer » et « Mon geste de la journée »."},
      neg:{bas:"Pensées négatives envahissantes ou difficiles à lâcher.",question:"Quelles pensées reviennent le plus, et quand ?",piste:"Pensée, fait, version nuancée."}
    },
    croise:["Activation et anxiété basses ensemble : tension du corps ; commencer par la respiration et le relâchement.","Confiance et dialogue interne bas : s'occuper du dialogue interne avant la confiance.","Récupération basse avec engagement haut : risque de surcharge ; voir Fatigue et surcharge."],
    signaux:"anxiété ou pensées négatives qui envahissent la vie quotidienne, peur intense, troubles du sommeil durables : orienter vers un professionnel de santé.",
    suivi:"refaire la version standard après 8 à 10 semaines de pratique."
  };
  TM_GUIDES.projet={
    mesure:"le projet de l'athlète en 34 affirmations notées de 1 à 10, sur 10 secteurs : projet, temps de pratique, savoir voyager, se connaître et donner du sens, connaître son sport, être habité par une mission, bien s'entourer, goût du défi, savoir être décisif, soutien de la famille. Chaque note peut être accompagnée d'un commentaire.",
    lire:"lire les secteurs ensemble comme un projet : le projet et le sens doivent tenir l'ensemble. Repérer les trois secteurs les plus bas et les commentaires qui les accompagnent, puis choisir un ou deux secteurs à travailler plutôt que tout. Le secteur famille est à lire avec prudence : il décrit le vécu de l'athlète, pas un jugement sur ses proches.",
    dims:{
      projet:{bas:"Projet flou ou peu partagé.",question:"Où veux-tu être dans trois ans, et qu'est-ce que tu fais pour y aller ?",piste:"Projet écrit en étapes."},
      pratique:{bas:"Temps de pratique insuffisant ou irrégulier.",question:"Combien de temps travailles-tu vraiment, seul et avec l'équipe ?",piste:"Plan de travail hebdomadaire réaliste."},
      voyage:{bas:"Difficulté à sortir de son cadre, à changer d'environnement.",question:"Qu'est-ce qui te retient dans ton environnement actuel ?",piste:"Petites sorties du cadre, expériences nouvelles."},
      sens:{bas:"Peu de sens donné à l'entraînement, effort peu relié au projet.",question:"À quoi sert pour toi ce que tu fais à l'entraînement ?",piste:"Relier chaque séance à un objectif."},
      connaitre:{bas:"Connaissance limitée de soi et de son sport.",question:"Quels sont tes points forts et tes limites dans ton sport ?",piste:"Auto-bilan et regard extérieur."},
      habite:{bas:"Peu de sentiment d'une mission ou d'un élan intérieur.",question:"Qu'est-ce qui te pousse à te lever pour ça ?",piste:"Mon pourquoi, phrase de mission."},
      entourer:{bas:"Entourage peu structuré, peu d'appuis.",question:"Qui sont les personnes qui t'aident vraiment, et en quoi ?",piste:"Cartographier son entourage et demander un appui précis."},
      defi:{bas:"Peu de goût du défi ou du dépassement.",question:"Quel défi te donne envie, et lequel te fait reculer ?",piste:"Défis progressifs choisis."},
      decisif:{bas:"Difficulté à être décisif dans les moments clés.",question:"Que se passe-t-il quand il faut conclure ou décider ?",piste:"Routine de décision, preuves de réussite."},
      famille:{bas:"Soutien de la famille ou des proches vécu comme faible ou pesant.",question:"Comment se passe pour toi le soutien de tes proches ?",piste:"Clarifier ce que l'on attend d'eux ; voir les tests sur les parents si besoin."}
    },
    croise:["Projet et sens hauts avec pratique basse : motivation réelle mais organisation à construire.","Entourage bas avec projet haut : projet ambitieux et peu soutenu ; travailler les appuis.","Famille basse avec le reste haut : attention à ne pas porter seul ; en parler."],
    signaux:"projet qui s'accompagne d'une pression ou d'une peur de décevoir très forte, tensions familiales importantes ou tristesse persistante : orienter vers un professionnel de santé.",
    suivi:"refaire en début de saison puis à mi-saison ; mettre à jour les secteurs choisis."
  };
  TM_GUIDES.ppi={
    mesure:"l'inventaire de performance mentale : 42 affirmations notées de 1 à 5, en 7 échelles de 6 questions : confiance, maîtrise de l'énergie négative, contrôle de l'attention, contrôle de la visualisation, niveau de motivation, énergie positive, contrôle de l'attitude. 10 = échelle bien maîtrisée.",
    lire:"comparer les 7 échelles entre elles : les trois plus basses sont des priorités de travail, les plus hautes des appuis. Une échelle ne compte que six questions : regarder les réponses isolées avant de conclure. Ce sont des perceptions de l'athlète, à confirmer par des situations vécues.",
    dims:{
      conf:{bas:"Confiance fragile, doute sur ses capacités.",question:"Dans quelles situations doutes-tu de toi ?",piste:"Preuves de réussite ; voir Confiance."},
      eneg:{bas:"Difficulté à gérer la colère, la frustration, l'inquiétude pendant l'action.",question:"Quelles émotions négatives prennent le dessus, et à quel moment ?",piste:"Rebond en trois temps, respiration."},
      att:{bas:"Attention facilement perturbée, difficulté à rester sur l'action.",question:"Qu'est-ce qui te distrait le plus ?",piste:"Routine de recentrage."},
      vis:{bas:"Visualisation peu contrôlée, images peu nettes ou envahies par le négatif.",question:"Quand tu te représentes une action, que vois-tu ?",piste:"Imagerie guidée courte."},
      mot:{bas:"Niveau de motivation bas pour l'entraînement ou la compétition.",question:"Qu'est-ce qui te donne envie, et qu'est-ce qui t'en retire ?",piste:"Mon pourquoi, petits objectifs ; voir Motivation."},
      epos:{bas:"Peu d'énergie positive, peu de plaisir ou d'élan.",question:"Qu'est-ce qui te donne de l'énergie en ce moment ?",piste:"Réintroduire du plaisir et des réussites visibles."},
      atti:{bas:"Attitude difficile à contrôler : réactions, comportements sous pression.",question:"Comment réagis-tu quand tout ne se passe pas comme prévu ?",piste:"Routine de recentrage, plan pour les moments difficiles."}
    },
    croise:["Confiance basse avec énergie négative mal maîtrisée : travailler d'abord la gestion de l'énergie négative.","Motivation haute et énergie positive basse : envie présente mais peu de plaisir ; regarder la charge.","Attention et visualisation basses : travailler l'attention avant l'imagerie."],
    signaux:"découragement persistant, colère qui dépasse l'activité ou perte d'estime de soi : orienter vers un professionnel de santé.",
    suivi:"refaire après 8 semaines de pratique mentale régulière."
  };

  /* Lot 5 (1.71) */
  TM_GUIDES.cohesion={
    mesure:"la perception individuelle qu'a l'athlète de la cohésion de son équipe, en 35 affirmations et 6 dimensions : clarté des rôles, communication, objectifs communs, confiance mutuelle, climat du groupe, liens en dehors du jeu. 10 = bien. C'est ce que chaque athlète perçoit, pas une mesure objective de l'équipe.",
    lire:"un seul athlète ne dit rien de l'équipe : ce qui compte est l'écart entre les perceptions. Avec au moins trois athlètes, faire la moyenne de chaque dimension, sans les noms, et repérer les dimensions où les réponses divergent le plus : c'est souvent là que se joue le problème. Présenter au groupe les moyennes, jamais les réponses individuelles.",
    dims:{
      role:{bas:"Rôles flous, attentes différentes selon les personnes.",question:"Chacun sait-il ce qu'on attend de lui, et le dit-il pareil ?",piste:"Faire écrire à chacun son rôle et celui du voisin, puis comparer."},
      comm:{bas:"Informations qui circulent mal, non-dits, tensions rarement exprimées.",question:"Qu'est-ce qui ne se dit pas dans le groupe ?",piste:"Temps d'échange régulier avec règles de parole."},
      obj:{bas:"Objectifs de l'équipe peu partagés ou peu connus.",question:"Quel est l'objectif de l'équipe, et chacun l'exprime-t-il de la même façon ?",piste:"Objectif d'équipe écrit et révisé ensemble."},
      conf:{bas:"Peu de confiance entre les membres, crainte du jugement.",question:"Sur qui peut-on compter, et qu'est-ce qui rend cela difficile ?",piste:"Exercices de feedback bienveillant, moments de cohésion."},
      clim:{bas:"Climat tendu, sous-groupes, manque d'entrain.",question:"Comment décririez-vous l'ambiance du groupe en un mot ?",piste:"Rituels de groupe, repérer les sous-groupes sans les opposer."},
      soc:{bas:"Peu de liens entre les personnes en dehors du jeu, petits groupes, athlètes moins intégrés.",question:"Qui se voit en dehors du sport, et qui reste à l'écart ?",piste:"Moments hors terrain choisis ensemble ; attention aux athlètes qui jouent moins."}
    },
    croise:["Rôles bas avec objectifs hauts : le groupe sait où il va mais pas qui fait quoi.","Communication basse avec climat haut : ambiance agréable mais sujets évités ; prudence sur la durée.","Fortes divergences entre athlètes sur une dimension : le sujet est vécu différemment selon les personnes ; en parler avant d'agir."],
    signaux:"conflit, mise à l'écart ou souffrance d'un athlète décrite dans les réponses écrites : en parler à part avec la personne ; en cas de harcèlement ou de violence, appliquer le protocole de la structure.",
    suivi:"refaire en début de saison puis après une période difficile ou un changement dans le groupe."
  };
  TM_GUIDES.relationcoach={
    mesure:"la perception qu'a l'athlète de sa relation avec son entraîneur, en 29 affirmations et 6 dimensions : confiance et respect, communication, clarté des attentes, retours reçus, soutien et considération, engagement dans la relation. 10 = bien. C'est un vécu, pas un jugement sur l'entraîneur.",
    lire:"lire les scores comme une perception de l'athlète à entendre, pas comme une évaluation de l'entraîneur. Les dimensions basses indiquent où la relation est vécue comme difficile ; chercher un exemple concret avant d'en tirer quoi que ce soit. Ne pas transmettre les réponses à l'entraîneur sans l'accord de l'athlète.",
    dims:{
      conf:{bas:"Peu de confiance ou de respect ressenti.",question:"Dans quelles situations te sens-tu respecté, et dans lesquelles moins ?",piste:"Préparer ce que l'athlète veut dire à l'entraîneur."},
      comm:{bas:"Échanges rares, difficiles ou à sens unique.",question:"Comment se passent vos échanges quand il y a un désaccord ?",piste:"Choisir un moment et une façon de parler."},
      attentes:{bas:"Attentes de l'entraîneur floues ou changeantes.",question:"Que penses-tu qu'il attend de toi ?",piste:"Demander une attente claire et vérifier qu'elle est comprise."},
      retours:{bas:"Retours rares, durs, imprécis ou seulement sur les erreurs.",question:"Comment reçois-tu les retours, et que t'en reste-t-il ?",piste:"Demander un retour précis : une chose bien, une à améliorer."},
      soutien:{bas:"Sentiment de peu de soutien ou de considération.",question:"Quand t'es-tu senti soutenu par lui, et quand pas ?",piste:"Identifier d'autres appuis dans l'entourage sportif."},
      eng:{bas:"Peu d'envie de continuer, investissement en baisse ou pensée d'arrêter de travailler ensemble.",question:"Qu'est-ce qui te donne envie, ou non, de continuer avec lui ?",piste:"Distinguer ce qui tient à la relation de ce qui tient au reste ; préparer ce que l'athlète veut dire."}
    },
    croise:["Retours bas avec communication haute : ça se parle, mais le contenu des retours est mal reçu.","Attentes basses avec confiance haute : relation correcte mais cadre flou ; clarifier.","Tout bas, avec peur ou évitement : voir les signaux."],
    signaux:"peur de l'entraîneur, humiliation, propos ou gestes déplacés, pression physique ou psychologique : prendre au sérieux, écouter sans interpréter et orienter vers les personnes compétentes ; 119 pour un mineur en danger.",
    suivi:"refaire après une conversation avec l'entraîneur ou après un changement de la relation."
  };
  TM_GUIDES.blessure={
    mesure:"le vécu psychologique du retour de blessure ou de reprise, en 29 à 30 affirmations et 5 dimensions : confiance dans son corps, peur de la rechute, patience et motivation, soutien de l'entourage, identité et estime de soi. Ce n'est pas un test validé et il ne remplace pas l'avis du kiné ni du médecin.",
    lire:"toujours le replacer dans le calendrier de la blessure : la peur de la rechute est normale au début et se lit surtout quand elle persiste malgré la reprise validée. Regarder la confiance dans le corps et la peur ensemble, puis le soutien : un athlète seul avec sa peur n'est pas dans la même situation qu'un athlète entouré. Ne jamais donner d'avis médical sur la douleur.",
    dims:{
      corps:{bas:"Peu de confiance dans son corps, gestes évités, attention constante aux sensations.",question:"Quels gestes évites-tu, et que te dit ton corps quand tu les fais ?",piste:"Reprise progressive validée avec le kiné et objectifs de confiance par étapes."},
      peur:{bas:"Peur de la rechute, appréhension, images de la blessure qui reviennent.",question:"Que vois-tu quand tu penses à ta reprise ?",piste:"Imagerie de gestes réussis, respiration, exposition progressive validée avec le kiné."},
      motiv:{bas:"Impatience, découragement, perte de motivation pendant l'arrêt.",question:"Qu'est-ce qui est le plus dur dans l'arrêt ?",piste:"Objectifs de rééducation courts, rappeler la progression déjà faite."},
      soutien:{bas:"Peu de soutien ou de compréhension de l'entourage.",question:"Qui t'accompagne pendant cet arrêt ?",piste:"Identifier des appuis (équipe, proches, kiné) et leur dire de quoi on a besoin."},
      ident:{bas:"L'arrêt remet en cause la valeur de soi, sentiment de n'être plus rien sans le sport.",question:"Qui es-tu quand tu ne peux pas jouer ?",piste:"Explorer ses autres rôles ; voir Place du sport dans mon identité."}
    },
    croise:["Corps bas avec peur haute : décalage entre ce que le corps permet et ce que l'athlète redoute ; travailler la peur avant la charge.","Identité basse et soutien bas : situation de fragilité ; s'occuper de l'isolement d'abord.","Tout haut alors que la reprise est difficile : vérifier avec des exemples, possible minimisation."],
    signaux:"douleur persistante, douleur qui s'aggrave ou limitation inexpliquée : orienter vers un kinésithérapeute ou un médecin sans interpréter ; tristesse persistante ou perte de sens après l'arrêt : orienter vers un professionnel de santé.",
    suivi:"refaire à chaque étape de la reprise (début de rééducation, reprise des entraînements, retour en compétition)."
  };
  /* 5.12.129 : guides des phases 2 et 4 de l'accompagnement de la blessure (trames À RELIRE par Darius) */
  TM_GUIDES.arretblessure={
    mesure:"le vécu de l'arrêt de blessure, en 24 affirmations et 6 dimensions : émotions et sommeil, lien au groupe et rôle, sens et objectif, rééducation et patience, acceptation et regard sur l'arrêt, faire de l'arrêt un temps utile. Ce n'est pas un test validé ; il se refait toutes les deux à quatre semaines.",
    lire:"lire l'évolution d'une passation à l'autre plus que le niveau : au début, émotions basses et acceptation basse sont attendues. Regarder ensuite si l'acceptation et le temps utile montent : c'est le passage du choc à un arrêt habité. Rééducation basse avec envie de reprendre tôt : à reprendre avec le kiné.",
    dims:{
      emo:{bas:"Tristesse, colère, sommeil perturbé.",question:"Qu'est-ce qui est le plus dur cette semaine ?",piste:"Nommer, partager avec une personne de confiance, protéger le sommeil."},
      lien:{bas:"Retrait du groupe, sentiment d'être mis de côté.",question:"Quelle place peux-tu garder dans ton groupe pendant l'arrêt ?",piste:"Choisir un rôle concret et le proposer."},
      sens:{bas:"Perdu sans son sport, pas d'objectif atteignable.",question:"Qu'est-ce qui compte pour toi en dehors du sport en ce moment ?",piste:"Objectif de processus de la semaine ; autres rôles."},
      reed:{bas:"Exercices irréguliers, envie d'abandonner ou de reprendre trop tôt.",question:"Qu'est-ce qui rend la rééducation difficile ?",piste:"Objectif hebdomadaire validé avec le kiné, plan pour les plateaux."},
      acc:{bas:"Rumination sur ce qui aurait pu être évité, comparaison avec ceux qui pratiquent.",question:"Si cet arrêt devait t'apporter quelque chose, qu'est-ce que ce serait ?",piste:"Accueillir sans juger, puis chercher ce que l'arrêt permet (« un mal pour un bien »), sans forcer le positif."},
      temps:{bas:"Journées sans rythme, impression de perdre son temps.",question:"Qu'est-ce que tu n'avais plus le temps de faire, et que tu pourrais faire maintenant ?",piste:"Planning de la semaine : rééducation, travail mental (imagerie, vidéo, lecture de son sport), choses délaissées, repos."}
    },
    croise:["Émotions basses et lien bas : isolement à traiter en premier.","Acceptation basse qui ne bouge pas après plusieurs semaines : rester sur l'accueil, ne pas pousser vers le « temps utile ».","Temps utile haut et rééducation basse : l'énergie part ailleurs ; recentrer sur la rééducation."],
    signaux:"humeur très basse, perte d'intérêt, sommeil très perturbé : orienter vers un médecin ; idées suicidaires : 3114. Douleur nouvelle : kiné ou médecin.",
    suivi:"refaire toutes les deux à quatre semaines pendant l'arrêt, jusqu'à l'annonce de la préparation du retour."
  };
  TM_GUIDES.apresblessure={
    mesure:"la période qui suit le retour d'une blessure, en 20 affirmations et 5 dimensions : retrouver sa place, confiance en jeu, peur qui reste, ce que la blessure a appris, rebondir plus haut. Ce n'est pas un test validé.",
    lire:"le retour n'est pas fini au premier match : regarder d'abord la place (concurrence, statut, échanges avec l'entraîneur) et la peur qui reste, puis ce que l'athlète a appris et ce qu'il vise. Une place non retrouvée avec une bonne confiance oriente vers la situation, pas vers le corps. Au cabinet (retour au travail après un arrêt) : la cinquième dimension mesure les limites tenues ; des limites basses sont un premier signe de rechute.",
    dims:{
      place:{bas:"Place pas encore retrouvée, retard ressenti, rapport difficile avec celui qui a joué pendant l'absence.",question:"Qu'est-ce qui a changé dans ta place depuis ton retour ?",piste:"Clarifier les attentes avec l'entraîneur, objectifs de processus visibles à l'entraînement."},
      conf:{bas:"Engagement retenu, doute au moindre aléa.",question:"Dans quel geste ou quelle situation tu te retiens encore ?",piste:"Preuves de réussite notées, carnet de confiance."},
      peur:{bas:"Gestes retenus, images de la blessure, protection de la zone.",question:"Que se passe-t-il juste avant le geste que tu retiens ?",piste:"Derniers paliers d'exposition validés par le kiné ; au cabinet, travail sur le souvenir si les images reviennent."},
      mat:{bas:"Peu de recul sur ce que la blessure a appris.",question:"Qu'est-ce que tu sais aujourd'hui que tu ne savais pas avant ta blessure ?",piste:"Fiche « Ce que la blessure m'a appris »."},
      amb:{bas:"Objectif limité à retrouver ce qu'il avait, peur de reperdre.",question:"Qu'est-ce qui serait « revenir plus fort » pour toi ?",piste:"Objectifs au-delà du niveau d'avant, habitudes de l'arrêt à garder."}
    },
    croise:["Place basse et confiance haute : frein de situation plus que de corps.","Peur haute et rebond bas : la peur de reperdre freine l'ambition ; travailler la peur d'abord.","Maturité haute et rebond bas : transformer ce qui a été appris en objectifs."],
    signaux:"douleur nouvelle, gonflement, instabilité : kiné ou médecin ; images de l'accident fréquentes : travail au cabinet, stabilisation d'abord ; humeur basse durable : orienter.",
    suivi:"au retour à l'entraînement complet, puis à 1, 3 et 6 mois."
  };
  TM_GUIDES.abq={
    mesure:"le burn-out sportif, repéré en 15 affirmations et 3 dimensions : épuisement émotionnel et physique, sentiment d'accomplissement réduit, dévalorisation du sport. Repères propres à l'appli, pas de seuil publié ; ce n'est pas un diagnostic.",
    lire:"lire les trois dimensions séparément : l'épuisement seul n'est pas un burn-out, c'est l'association avec la perte d'accomplissement et la dévalorisation qui pèse. Regarder la durée (depuis quand) et le contexte (charge, pression, blessure, vie hors sport) avant de conclure. Un score élevé est un signal à explorer, pas une étiquette.",
    dims:{
      epe:{bas:"Épuisement physique et émotionnel, fatigue même après le repos.",question:"Depuis quand es-tu fatigué ainsi, et le repos change-t-il quelque chose ?",piste:"Revoir la charge et la récupération ; voir Fatigue et surcharge."},
      rsa:{bas:"Sentiment de ne pas progresser, de ne rien accomplir.",question:"Qu'est-ce que tu as réussi récemment, même petit ?",piste:"Faire le point des réussites, fixer des objectifs atteignables."},
      dev:{bas:"Désintérêt, sport qui ne vaut plus l'effort, envie d'arrêter.",question:"Qu'est-ce qui a changé dans ton rapport au sport ?",piste:"Explorer le sens ; voir Motivation."}
    },
    croise:["Trois dimensions élevées ensemble : signal fort ; ralentir et voir le contexte avant d'agir.","Épuisement élevé seul : fatigue de charge plus que burn-out ; regarder la récupération.","Dévalorisation élevée seule : question de sens ou de motivation plus que d'épuisement."],
    signaux:"signes de dépression (tristesse durable, perte d'envie générale, troubles du sommeil), douleurs ou idées noires : orienter vers un médecin ou un professionnel de santé ; 3114 en cas d'idées suicidaires.",
    suivi:"refaire après 4 à 6 semaines de réaménagement de la charge, ou plus tôt si la situation change."
  };
  TM_GUIDES.parentmiroir={
    mesure:"le regard de l'athlète sur le comportement de ses parents autour de son sport, en 41 affirmations et 9 dimensions : soutien émotionnel, soutien à l'autonomie, soutien pratique et intérêt, soutien informationnel, pression sur le résultat, comportement directif, émotions au bord du terrain, relation avec l'encadrement, relation avec le groupe. Il décrit un ressenti de l'athlète, pas un jugement sur les parents.",
    lire:"à réserver au coach : ne jamais montrer la version de l'athlète aux parents. Commencer par ce que l'athlète trouve soutenant avant de regarder les comportements qui pèsent. Les comportements négatifs sont déjà inversés dans la lecture (10 = sain). Ne pas conclure d'un score à une intention : l'athlète décrit l'effet, pas ce que son parent veut. Si le parent a répondu à son propre test, comparer les deux regards ; l'écart est ce qui compte.",
    dims:{
      emo:{bas:"Soutien émotionnel peu ressenti.",question:"Que fait ton parent quand tu es déçu ou content ?",piste:"Dire ce qui aide, par exemple « écoute-moi sans conseil »."},
      aut:{bas:"Autonomie peu soutenue : décisions prises à la place de l'athlète.",question:"Qui décide de ton programme et de tes choix ?",piste:"Parler de l'espace de décision de l'athlète."},
      pra:{bas:"Soutien pratique ou intérêt peu ressenti.",question:"Qu'est-ce que ton parent fait concrètement pour toi, et qu'est-ce qui manque ?",piste:"Clarifier ce que chacun peut faire."},
      inf:{bas:"Peu de conseils ou d'explications, ou conseils vécus comme gênants.",question:"Quels conseils t'aident, et lesquels te gênent ?",piste:"Choisir quand et comment les conseils sont utiles."},
      pre:{bas:"Pression sur le résultat ressentie.",question:"Qu'est-ce que tu sens que ton parent attend de toi ?",piste:"Distinguer attente réelle et attente imaginée."},
      dir:{bas:"Comportement directif : consignes, corrections pendant ou après.",question:"Que se passe-t-il sur le trajet du retour ?",piste:"Convenir d'un contrat de comportement à tester."},
      ter:{bas:"Émotions du parent au bord du terrain ressenties comme pesantes.",question:"Que ressens-tu quand tu les vois ou les entends pendant que tu joues ?",piste:"Convenir de ce que l'on fait pendant le match."},
      enc:{bas:"Relation tendue entre les parents et l'encadrement.",question:"Comment se passent les échanges entre tes parents et ton entraîneur ?",piste:"Clarifier le rôle de chacun."},
      grp:{bas:"Relation difficile avec le groupe ou les autres familles.",question:"Comment te sens-tu quand tes parents sont avec les autres familles ?",piste:"Repérer ce qui est gênant et le dire simplement."}
    },
    croise:["Soutien émotionnel haut et pression haute : parents présents mais exigeants ; trouver comment le soutien peut se dire sans la pression.","Directif haut et autonomie basse : l'athlète décide peu ; travailler l'espace de décision.","Émotions au bord du terrain basses : parler d'un contrat simple pour les jours de match."],
    signaux:"peur de ses parents, humiliation, violence verbale ou physique : prendre au sérieux, écouter sans interpréter, appliquer la protection de l'enfant ; 119.",
    suivi:"refaire après une période de mise en œuvre d'un contrat de comportement, 6 à 8 semaines."
  };

  /* Lot 6 (1.72) */
  TM_GUIDES.alliance={
    mesure:"le retour de la personne accompagnée sur l'accompagnement qu'elle reçoit, en 20 affirmations et 4 questions écrites, sur 5 dimensions : objectifs partagés, façon de travailler, lien et confiance, sécurité pour tout dire, utilité et progrès. 10 = alliance solide. C'est une information pour ajuster le travail du {{prat}}, pas un jugement sur la personne ni sur lui.",
    lire:"lire comme un retour à accueillir, sans se défendre. Regarder la dimension « sécurité pour tout dire » en premier : si elle est basse, les autres scores sont à lire avec prudence, la personne n'ose peut-être pas tout dire. Rapprocher les notes des réponses écrites, qui disent souvent ce que les notes cachent. Restituer à la personne ce qu'on en retient et ce qu'on ajuste.",
    dims:{
      obj:{bas:"Les objectifs du travail ne sont pas clairs ou pas partagés.",question:"Qu'est-ce que tu viens chercher ici, avec tes mots ?",piste:"Reformuler ensemble l'objectif et vérifier qu'il est partagé."},
      tac:{bas:"La façon de travailler ne convient pas : rythme, outils, ou type de séances.",question:"Qu'est-ce qui t'aide le plus dans nos séances, et qu'est-ce qui t'aide le moins ?",piste:"Ajuster la méthode et le rythme à la personne."},
      lie:{bas:"Lien ou confiance fragile.",question:"Qu'est-ce qui pourrait t'aider à te sentir plus à l'aise ici ?",piste:"Prendre du temps pour le lien et écouter sans corriger."},
      sec:{bas:"La personne n'ose pas tout dire.",question:"Y a-t-il quelque chose que tu n'oses pas dire en séance ?",piste:"Rappeler le cadre de confidentialité et offrir d'autres moyens de dire."},
      uti:{bas:"La personne ne voit pas de progrès ou d'utilité.",question:"Qu'est-ce qui a changé pour toi depuis le début ?",piste:"Faire le point des progrès et réorienter si besoin."}
    },
    croise:["Lien haut et utilité basse : relation agréable mais peu de résultats perçus ; revoir les objectifs.","Sécurité basse avec le reste haut : méfiance sur la sincérité des réponses ; travailler la sécurité avant le reste.","Objectifs bas avec méthode haute : on travaille bien sur une cible floue ; clarifier d'abord l'objectif."],
    signaux:"la personne exprime un malaise important, une peur, ou un comportement du {{prat}} qui l'a mise mal à l'aise : écouter, ne pas se justifier, en parler avec elle ; faire appel à son accompagnateur si besoin.",
    suivi:"refaire tous les 3 mois ou après une rupture du lien."
  };
  TM_GUIDES.outilsmentaux={
    mesure:"la façon dont la personne utilise ses outils mentaux, en 28 affirmations et 4 questions écrites, sur 7 dimensions : images mentales, routines et préparation, respiration et relâchement, pensées et dialogue interne, attention et concentration, objectifs et plan, choisir et adapter ses outils. 10 = outils bien utilisés.",
    lire:"repérer les outils qui existent déjà avant ceux qui manquent : un outil utilisé est un appui. Chercher la dimension « choisir et adapter ses outils » : une personne qui a des outils mais ne sait pas lequel utiliser quand n'a pas besoin de nouveaux outils, mais de repères. Rapprocher des réponses écrites pour voir ce qui est vraiment pratiqué.",
    dims:{
      ima:{bas:"Peu d'images mentales utilisées pour se préparer ou s'entraîner.",question:"Utilises-tu des images pour te préparer, et lesquelles ?",piste:"Imagerie guidée courte."},
      rou:{bas:"Peu de routines de préparation ou routines peu stables.",question:"Que fais-tu toujours avant un moment important ?",piste:"Routine fixe avant l'action."},
      res:{bas:"Respiration et relâchement peu utilisés.",question:"Que fais-tu pour redescendre quand tu es tendu ?",piste:"Respiration lente, relâchement musculaire."},
      cog:{bas:"Dialogue interne peu travaillé, pensées qui prennent le dessus.",question:"Que te dis-tu dans les moments difficiles ?",piste:"Pensée, fait, version nuancée."},
      att:{bas:"Attention difficile à orienter, peu d'outils pour se recentrer.",question:"Que fais-tu quand tu perds le fil ?",piste:"Routine de recentrage."},
      obj:{bas:"Objectifs et plan peu formalisés.",question:"Quel est ton plan pour la période, et comment le suis-tu ?",piste:"Objectif de saison en étapes."},
      cho:{bas:"Ne sait pas quel outil utiliser selon la situation.",question:"Comment choisis-tu quel outil utiliser, et quand ?",piste:"Table simple « situation, outil » à tester."}
    },
    croise:["Outils nombreux et choix bas : surcharge d'outils ; en retenir trois.","Peu d'outils et réponses écrites riches : la personne agit bien sans nommer ses outils ; les mettre en mots.","Respiration et pensées basses ensemble : commencer par la respiration, plus accessible."],
    signaux:"outils utilisés pour éviter ou éteindre une émotion forte, ou détresse qui ne diminue pas : orienter vers un professionnel de santé.",
    suivi:"refaire après 6 à 8 semaines d'entraînement des outils."
  };
  TM_GUIDES.moncadre={
    mesure:"la compréhension qu'a la personne du cadre de l'accompagnement, en 20 affirmations et 4 questions écrites, sur 5 dimensions : confidentialité et partage, limites de l'accompagnement, frontières de la relation, autonomie, entourage (parents, club, employeur). 10 = cadre clair.",
    lire:"un cadre flou est le premier risque d'un accompagnement : commencer par ce que la personne croit possible ou confidentiel, et corriger tout malentendu tout de suite. Les dimensions basses ne sont pas des fautes de la personne : ce sont des points du cadre à expliquer ou à rappeler. Les deux questions les plus importantes sont celles sur la sécurité (à qui s'adresser en cas de danger) et sur ce que le {{prat}} ne peut pas faire.",
    dims:{
      con:{bas:"Ne sait pas ce qui reste confidentiel et ce qui est partagé.",question:"Qu'est-ce que tu crois que je peux dire à ton entourage ou à ton club ?",piste:"Rappeler clairement ce qui est confidentiel et ce qui ne l'est pas."},
      lim:{bas:"Attend de l'accompagnement ce qu'il ne peut pas donner (médical, juridique, résultat garanti).",question:"Qu'attends-tu de moi, et qu'est-ce que tu ne sais pas si je peux faire ?",piste:"Expliquer ce que l'accompagnement fait et ne fait pas."},
      fro:{bas:"Frontières de la relation floues : disponibilité, amitié, attentes affectives.",question:"Comment vois-tu notre relation, et jusqu'où ?",piste:"Rappeler la distance et les modalités de contact."},
      aut:{bas:"Autonomie peu claire : attente que le {{prat}} décide à sa place.",question:"Qui décide de ce que tu fais entre nos séances ?",piste:"Redonner à la personne la décision sur ses choix."},
      ent:{bas:"Rôle de l'entourage mal compris : parents, club, employeur.",question:"Qui est au courant de notre travail, et qu'en attendent-ils ?",piste:"Clarifier avec la personne ce qui est partagé avec l'entourage."}
    },
    croise:["Confidentialité basse avec lien fort : la personne dit beaucoup en croyant à un secret absolu ; clarifier les limites du secret.","Limites basses avec attentes élevées : risque de déception ou de dépendance ; recadrer.","Frontières basses chez un mineur : renforcer la clarté du cadre avec les parents."],
    signaux:"la personne ne sait pas à qui s'adresser en cas de danger ou de détresse, ou décrit une situation de danger : écouter, ne pas promettre le secret, orienter vers les personnes compétentes ; 119 pour un mineur en danger, 3114 en cas d'idées suicidaires.",
    suivi:"refaire au début de l'accompagnement puis après toute modification du cadre."
  };
  TM_GUIDES.monstyle={
    mesure:"la façon dont la personne se comporte avec les autres dans un groupe, une équipe ou une relation de travail, en 20 affirmations et 4 questions écrites, sur 5 dimensions : ouverture aux autres avis, autonomie laissée aux autres, s'affirmer et cadrer, franchise, vivre l'échec des autres. 10 = équilibre.",
    lire:"il décrit un style, pas une valeur : chaque style a des avantages et des coûts. Chercher les déséquilibres entre dimensions voisines (par exemple très ouvert mais peu affirmé, ou très affirmé mais peu ouvert). Une dimension basse est une zone à regarder, pas un défaut. Rapprocher des réponses écrites pour des exemples.",
    dims:{
      ouv:{bas:"Difficulté à accueillir un avis différent.",question:"Que se passe-t-il en toi quand quelqu'un pense autrement ?",piste:"Reformuler l'avis de l'autre avant de répondre."},
      aut:{bas:"Tendance à faire à la place des autres ou à les guider de près.",question:"Qu'est-ce qui est difficile quand tu laisses les autres chercher ?",piste:"Poser une question avant de donner la réponse."},
      aff:{bas:"Difficulté à s'affirmer, à poser un cadre ou à dire non.",question:"Quand t'est-il difficile de dire ce que tu veux ?",piste:"S'entraîner à dire une demande claire en une phrase."},
      fra:{bas:"Difficulté à dire les choses franchement, tendance à adoucir ou à éviter.",question:"Qu'est-ce que tu n'oses pas dire ?",piste:"Préparer une phrase simple pour un message difficile."},
      ech:{bas:"Difficulté à vivre l'échec d'un autre, tendance à le prendre pour soi ou à le corriger.",question:"Que ressens-tu quand quelqu'un échoue à côté de toi ?",piste:"Prendre un temps avant de réagir, puis questionner."}
    },
    croise:["Ouverture haute et affirmation basse : personne à l'écoute qui peine à se poser ; travailler la demande claire.","Affirmation haute et ouverture basse : personne claire qui peut fermer l'échange ; travailler la reformulation.","Autonomie laissée basse et échec des autres bas : tendance à protéger les autres de l'échec ; explorer ce que cela évite."],
    signaux:"souffrance importante dans les relations, isolement ou conflits répétés : orienter vers un professionnel de santé si cela dépasse le cadre.",
    suivi:"refaire après 8 semaines de mise en pratique."
  };
  TM_GUIDES.mesreactions={
    mesure:"ce que la personne ressent à l'entraînement, au travail et dans la relation, en 20 affirmations de fréquence et 4 questions écrites, sur 5 dimensions : résonances avec son histoire, agacement, évitement des sujets difficiles, engagement excessif, ressources après coup. 10 = réactions sereines.",
    lire:"ne pas y chercher des défauts : ce sont des réactions humaines qui renseignent sur ce qui touche la personne. Regarder où elles sont fortes et rapprocher des situations décrites dans les réponses écrites. La dimension « ressources après coup » est un appui : si elle est haute, la personne sait récupérer. Une dimension « engagement excessif » basse est un signal à entendre.",
    dims:{
      ide:{bas:"Ce qui se passe touche fortement l'histoire personnelle.",question:"À quoi te fait penser ce qui te touche le plus ?",piste:"Distinguer ce qui est lié à la situation et ce qui est lié à son histoire."},
      irr:{bas:"Agacement fréquent, impatience.",question:"Qu'est-ce qui t'agace le plus, et que dit cet agacement de ce qui compte pour toi ?",piste:"Repérer ce qui est attendu et pas reçu."},
      evi:{bas:"Évitement de sujets ou de situations difficiles.",question:"Quels sujets évites-tu, et qu'est-ce que cela t'évite ?",piste:"Aborder un sujet à la fois, avec soutien."},
      imp:{bas:"Engagement excessif : donner trop, dépasser ses propres limites.",question:"À quel moment donnes-tu plus que ce que tu peux ?",piste:"Poser des limites et un temps pour soi."},
      ret:{bas:"Peu de ressources pour récupérer après coup.",question:"Que fais-tu après une séance ou une journée difficile ?",piste:"Rituel de décompression, personne ressource."}
    },
    croise:["Engagement excessif élevé et ressources basses : risque d'épuisement ; voir Fatigue et surcharge.","Résonances hautes avec évitement élevé : sujet qui touche et que l'on évite ; avancer avec soutien.","Agacement élevé avec fatigue : l'agacement peut venir de la fatigue plus que de la relation."],
    signaux:"dépassement fréquent de ses limites par engagement, épuisement, détresse ou envie d'arrêter : orienter vers un professionnel de santé.",
    suivi:"refaire après 8 semaines de mise en pratique."
  };
  TM_GUIDES.mesressources={
    mesure:"les ressources personnelles de la personne, en 24 affirmations et 4 questions écrites, sur 6 dimensions : écoute de soi et des autres, communication, émotions, organisation et cadre de vie, demander de l'aide, apprendre de l'expérience. 10 = ressources solides.",
    lire:"partir des ressources hautes pour appuyer les basses : une personne qui apprend bien de l'expérience peut s'en servir pour mieux demander de l'aide. Une ressource basse est un manque de pratique, pas une incapacité. Choisir une seule dimension à travailler à la fois.",
    dims:{
      eco:{bas:"Peu d'écoute de soi ou des autres.",question:"Que ressens-tu dans ton corps quand tu es sous tension ?",piste:"Prendre un temps d'écoute de soi chaque jour."},
      com:{bas:"Difficulté à dire ce qu'on pense ou ressent.",question:"Quand t'est-il difficile de dire les choses ?",piste:"Une phrase simple pour dire ce dont on a besoin."},
      emo:{bas:"Émotions difficiles à repérer ou à réguler.",question:"Quelle émotion te surprend le plus souvent ?",piste:"Nommer l'émotion, respirer, puis agir."},
      org:{bas:"Organisation et cadre de vie fragiles : temps, repos, priorités.",question:"Qu'est-ce qui désorganise ta semaine ?",piste:"Planifier trois priorités et le repos."},
      aid:{bas:"Difficulté à demander de l'aide.",question:"À qui pourrais-tu demander de l'aide, et qu'est-ce qui t'en empêche ?",piste:"Faire une demande précise à une personne choisie."},
      exp:{bas:"Peu d'apprentissage tiré de l'expérience.",question:"Qu'as-tu appris de ta dernière difficulté ?",piste:"Bilan écrit en trois lignes après chaque situation."}
    },
    croise:["Demander de l'aide basse et organisation basse : la personne porte tout seule ; commencer par une demande simple.","Émotions basses avec communication haute : elle sait dire, mais pas toujours ce qu'elle ressent ; ralentir.","Toutes les ressources basses : situation à regarder avec soin, voir les signaux."],
    signaux:"sentiment de ne pouvoir compter sur personne, épuisement ou isolement important : orienter vers un professionnel de santé.",
    suivi:"refaire après 8 semaines de travail sur la dimension choisie."
  };
  TM_GUIDES.legitime={
    mesure:"la façon dont la personne se sent à sa place dans ce qu'elle fait, en 25 affirmations de fréquence, sur 5 dimensions : sentiment de ne pas être à sa place, s'autoriser à prendre sa place, rapport au doute et à l'erreur, confiance dans sa capacité à réussir, appuis et appartenance. 10 = légitimité solide.",
    lire:"ne pas confondre doute et manque de compétence : une personne compétente peut douter de sa place. Regarder si le doute est général ou lié à un contexte (nouveau groupe, nouveau rôle, niveau supérieur). Les appuis et l'appartenance sont des leviers : une personne qui a des appuis a des ressources pour se sentir à sa place.",
    dims:{
      imp:{bas:"Sentiment de ne pas être à sa place, d'être là par chance ou par erreur.",question:"Dans quelles situations te sens-tu pas à ta place, et qu'est-ce que tu crains qu'on découvre ?",piste:"Lister les faits qui prouvent sa place (parcours, retours, résultats)."},
      pos:{bas:"Difficulté à s'autoriser à prendre sa place, à parler ou à décider.",question:"Quand te retiens-tu de parler ou d'agir, et pourquoi ?",piste:"Petites prises de parole progressives, avec un appui."},
      dou:{bas:"Le doute et l'erreur sont vécus comme des preuves d'illégitimité.",question:"Que te dis-tu quand tu fais une erreur ?",piste:"Distinguer erreur et valeur ; apprendre de l'erreur plutôt que la juger."},
      eff:{bas:"Peu de confiance dans sa capacité à réussir.",question:"Qu'est-ce que tu as déjà réussi qui compte ?",piste:"Preuves de réussite, objectifs atteignables ; voir Confiance."},
      app:{bas:"Peu d'appuis ou d'appartenance dans le groupe ou le milieu.",question:"Vers qui te tournes-tu, et où te sens-tu vraiment accepté ?",piste:"Identifier deux personnes ressources et un groupe où se sentir à sa place."}
    },
    croise:["Impression de ne pas être à sa place élevée avec confiance dans la réussite haute : doute sur la place plus que sur la compétence.","Appuis bas et doute élevé : personne seule avec son doute ; commencer par l'appui.","S'autoriser bas et affirmation basse (voir Ma façon d'être avec les autres) : travailler la prise de parole."],
    signaux:"sentiment persistant de ne rien valoir, honte intense ou perte d'estime de soi qui dépasse le cadre de l'activité : orienter vers un professionnel de santé.",
    suivi:"refaire après un changement de rôle, de groupe ou de niveau, ou après 8 semaines de travail."
  };

  /* Lot 7 (1.73) */
  TM_GUIDES.prepaseance={
    mesure:"ce que la personne apporte à la séance : la situation, sa question, ce qu'elle a déjà essayé, ce qu'elle ressent, ce qu'elle veut en repartir avec. Aucune note : c'est un support de conversation.",
    lire:"lire en cinq minutes avant la séance. Regarder d'abord si la question (PS2) et ce qu'elle veut en repartir avec (PS6) vont dans le même sens, puis le degré d'urgence (PS7). Ne pas deviner derrière les mots : ouvrir la séance par ce qu'elle a écrit.",
    qs:[
      ["PS1 Situation","Ce que la personne choisit de raconter, et ce qu'elle laisse de côté.","Si tu devais résumer en une phrase, ce serait quoi ?"],
      ["PS2 Question","Une vraie question (comprendre, décider, changer) ou un simple constat.","Qu'est-ce qui serait différent si tu avais la réponse ?"],
      ["PS3 Déjà essayé","Les ressources déjà mobilisées ; une case vide peut dire que rien n'a été tenté ou que la personne a renoncé.","Qu'est-ce qui a un peu marché, même un tout petit peu ?"],
      ["PS4 Ressenti","Émotions, corps, pensées dominantes ; le registre (colère, peur, fatigue, honte).","Où ressens-tu cela dans le corps ?"],
      ["PS5 Ce qui met en difficulté","Le nœud : situation, émotions, relation, décision. Peut faire apparaître une relation difficile (sans nom).","Si c'était à changer en premier, ce serait quoi ?"],
      ["PS6 Repartir avec","L'attente concrète : une décision, un outil, un apaisement, une écoute.","À quoi verras-tu que la séance t'a servi ?"],
      ["PS7 Urgence","Le poids du moment ; une urgence forte demande de traiter ce point en premier.","Qu'est-ce qui rend cela urgent maintenant ?"]
    ],
    croise:["Question vague (PS2) avec urgence forte (PS7) : clarifier la demande avant de chercher une solution.","Rien d'essayé (PS3) avec difficulté centrée sur une décision (PS5) : proposer un petit pas plutôt qu'une analyse.","Ressenti très envahissant (PS4) : commencer par poser, avant de traiter la situation."],
    signaux:"détresse, idées sombres, peur d'une personne ou danger exprimés dans PS1, PS4 ou PS5 : poser la question directement, évaluer, et orienter vers un médecin ou un service d'urgence si besoin (3114 en France pour le risque suicidaire, 119 pour un enfant en danger).",
    suivi:"reprendre PS6 en fin de séance pour vérifier si l'attente a été entendue."
  };
  TM_GUIDES.apresseance={
    mesure:"le regard de la personne sur la séance qu'elle vient de faire : ce qui l'a aidée, ce qui a coincé, ce qu'elle retient et ce qu'elle fera avant la prochaine, avec trois notes de 0 à 10 sur l'alliance de la séance (travail sur ce qui compte, façon de travailler, écoute et respect).",
    lire:"lire avant la séance suivante. Regarder d'abord les trois notes de la séance (questions 1 à 3) : une note à 6 ou moins se reprend au début de la séance suivante, et leur courbe d'une séance à l'autre dit comment évolue l'alliance. Chercher ce qui a servi (AP2, AP4) pour le renforcer, ce qui a gêné (AP3, AP5) pour l'ajuster, et l'écart entre ce qu'elle veut tester (AP7) et ce qu'elle fait vraiment (AP8). Accueillir les critiques sans se justifier.",
    qs:[
      ["AP1 Résumé","Ce que la personne a retenu du déroulé ; les écarts avec ce que vous aviez en tête.","Qu'est-ce qui t'a le plus marqué dans ce qu'on a fait ?"],
      ["AP2 Ce qui a aidé","Les leviers qui fonctionnent pour elle (écoute, outil, reformulation, silence).","Comment pourrait-on en avoir plus la prochaine fois ?"],
      ["AP3 Ce qui a coincé","Un retour sur le cadre, le rythme ou une question mal reçue.","Qu'est-ce qu'il aurait fallu pour que ce soit plus confortable ?"],
      ["AP4 Ce que je retiens","L'idée ou l'outil réellement intégré (pas forcément celui voulu).","Comment vas-tu t'en servir cette semaine ?"],
      ["AP5 Non abordé","Un sujet resté dans l'ombre, parfois le plus important.","Veux-tu qu'on commence par là ?"],
      ["AP6 Ressenti","L'effet de la séance sur le moment et après : soulagement, remous, fatigue.","Qu'est-ce qui reste en toi aujourd'hui ?"],
      ["AP7 À tester","L'expérience que la personne choisit de mener, signe de son engagement.","Qu'est-ce qui pourrait t'empêcher de le faire ?"],
      ["AP8 Action concrète","Le passage réel à l'action : précis ou flou, daté ou non.","Quand, où, avec quoi exactement ?"]
    ],
    croise:["AP7 et AP8 flous : l'engagement est faible ou la tâche trop grande ; réduire la tâche.","AP3 et AP5 remplis : un décalage entre ce que la personne attend et ce qui est fait ; en parler d'emblée.","AP6 très chargé : prévoir un temps d'accueil au début de la prochaine séance."],
    signaux:"détresse apparue ou aggravée après la séance, ou propos inquiétants dans AP6 : reprendre contact rapidement et orienter vers un professionnel de santé si besoin (3114 pour le risque suicidaire).",
    suivi:"à remplir après chaque séance, ou une séance sur deux ; comparer les AP2 et AP3 sur plusieurs séances pour voir ce qui revient."
  };
  TM_GUIDES.bilanaccomp={
    mesure:"le bilan que la personne fait d'un cycle d'accompagnement : objectifs de départ, changements, ce qui a servi, ce qui manque, ce qu'elle garde et ses prochaines étapes. Aucune note.",
    lire:"lire en regard des objectifs posés au début. Comparer BF1 et BF2 (le chemin parcouru), repérer ce qui est devenu autonome (BF6, BF8), puis ce qui reste ouvert (BF7, BF9). Le bilan est autant un retour sur l'accompagnement que sur la personne.",
    qs:[
      ["BF1 Objectifs de départ","Comment la personne se souvient de sa demande ; parfois différente de ce qui avait été posé.","Est-ce que cet objectif est toujours le bon ?"],
      ["BF2 Ce qui a changé","Les changements perçus dans les domaines de vie ; leur ampleur et leur nature.","Qu'est-ce que les autres ont remarqué ?"],
      ["BF3 Regard sur soi","L'évolution de l'image de soi, signe de transformation plus profonde.","Qu'est-ce que tu peux dire de toi aujourd'hui que tu ne disais pas avant ?"],
      ["BF4 Ce qui a le plus servi","Les ingrédients efficaces pour cette personne : à réutiliser.","Peux-tu les refaire seul ?"],
      ["BF5 Ce qui a manqué","Un retour franc sur l'accompagnement, à accueillir sans se défendre.","Qu'est-ce qui aurait été utile et que je n'ai pas proposé ?"],
      ["BF6 Appliqué au quotidien","Le transfert dans la vie réelle, avec exemples concrets ou non.","Donne-moi un moment précis de cette semaine."],
      ["BF7 Reste à travailler","Les sujets laissés ouverts ; base d'une suite éventuelle.","Qu'est-ce qui est prioritaire parmi ces points ?"],
      ["BF8 Ce que je garde","L'autonomie acquise et les soutiens (personnes, outils).","Qui ou quoi t'aidera quand cela deviendra difficile ?"],
      ["BF9 Prochaines étapes","Le projet après l'accompagnement ; précis ou vague.","Quelle est la première étape et pour quand ?"],
      ["BF10 Message","Le lien vécu avec l'accompagnant ; gratitude, regret ou non-dit.","Qu'est-ce que tu aimerais que je retienne de toi ?"]
    ],
    croise:["BF2 pauvre avec BF6 vide : peu de transfert ; revoir ce qui est réellement mis en pratique.","BF5 et BF7 remplis avec des attentes précises : base d'un nouveau contrat plutôt que d'une clôture.","BF8 vide : la personne dépend encore de la séance ; préparer l'autonomie avant d'arrêter."],
    signaux:"détresse, découragement profond ou idées sombres dans BF3, BF7 ou BF10 : ne pas clore l'accompagnement sans évaluer et orienter vers un professionnel de santé si besoin (3114 pour le risque suicidaire).",
    suivi:"point de suivi à 1 ou 3 mois après la fin pour voir ce qui tient (BF6, BF8)."
  };
  TM_GUIDES.situations={
    mesure:"la façon dont la personne dit qu'elle réagirait dans dix situations délicates (rôle qui change, erreur, confidence, attentes des proches, douleur, deux avis, veille de compétition, critique, absence de progrès, envie de tout arrêter). Aucune note, aucune bonne réponse.",
    lire:"lire les réponses comme des intentions, pas comme des comportements observés. Repérer les réponses qui se répètent (fuite, attaque, silence, demande d'aide), puis celles qui sortent du lot par leur émotion ou leur brièveté. Ne pas corriger : demander comment cela se passerait vraiment.",
    qs:[
      ["CS1 Rôle changé sans explication","Rapport à l'autorité, à l'incertitude, capacité à demander une explication.","Que ferais-tu pour le savoir ?"],
      ["CS2 Erreur devant les autres","Sensibilité au regard des autres, autocritique, récupération.","Que te dis-tu à ce moment-là ?"],
      ["CS3 Confidence lourde","Manière de tenir le secret et d'orienter vers une aide ; peut révéler un vécu personnel.","Que ferais-tu si la personne semblait en danger ?"],
      ["CS4 Attentes des proches","Autonomie, loyauté, capacité à dire non.","Comment le leur dirais-tu ?"],
      ["CS5 Douleur et échéance","Rapport au corps et à la pression ; tendance à tenir malgré tout. Une douleur relève du kinésithérapeute ou du médecin.","À qui en parlerais-tu ?"],
      ["CS6 Deux avis contraires","Position face à deux figures d'autorité ; loyauté, évitement, choix.","À qui ferais-tu confiance et pourquoi ?"],
      ["CS7 Veille de compétition","Gestion du doute et du sommeil ; outils disponibles.","Qu'as-tu déjà fait qui a aidé dans ces moments ?"],
      ["CS8 Critique injuste","Gestion de la colère et de l'affirmation ; riposte, silence, rumination.","Que dirais-tu et à quel moment ?"],
      ["CS9 Pas de progrès","Persévérance, frustration, recherche de sens ; risque de découragement.","Qu'est-ce qui te ferait voir un progrès ?"],
      ["CS10 Envie de tout arrêter","Fatigue, perte de sens, parfois détresse ; réponse à lire avec soin.","Qu'est-ce qui te donnerait envie de continuer ?"]
    ],
    croise:["Mêmes stratégies à chaque situation (toujours se taire, toujours se battre) : un mode de réaction dominant à explorer, sans l'étiqueter.","CS2 et CS8 chargés en émotion : forte sensibilité au regard des autres.","CS5 et CS10 proches de « tenir à tout prix » : surveiller l'usure."],
    signaux:"réponse à CS10 qui évoque une vraie envie de disparaître, ou à CS3 un danger vécu : poser la question directement et orienter vers un professionnel de santé (3114 pour le risque suicidaire, 119 pour un enfant en danger).",
    suivi:"reprendre en séance les deux ou trois situations qui ont le plus parlé, puis refaire quelques mois plus tard pour voir ce qui a bougé."
  };
  TM_GUIDES.debutaccomp={
    mesure:"le portrait de départ de la personne : son parcours, sa situation, ce qui l'amène, ce qu'elle a essayé, ses forces, ses difficultés, ses objectifs, ses attentes, son rythme. Aucune note.",
    lire:"lire avant la première séance. Repérer la demande (Q3, Q8, Q9), les ressources (Q5, Q12) et les freins (Q6, Q7, Q14). Formuler le portrait comme une hypothèse à confirmer avec la personne, pas comme une conclusion.",
    qs:[
      ["Q1 Parcours","Le récit de sa trajectoire ; les moments clés qu'elle choisit de raconter.","Quel moment a le plus compté ?"],
      ["Q2 Situation actuelle","Le cadre de vie et la charge (entraînement, études, travail).","Comment se répartit ta semaine ?"],
      ["Q3 Ce qui amène","La vraie demande, parfois différente de l'objectif annoncé.","Pourquoi maintenant ?"],
      ["Q4 Déjà essayé","Expériences passées d'accompagnement : bonnes ou mauvaises, attentes qui en découlent.","Qu'est-ce qui t'avait aidé ou déçu ?"],
      ["Q5 Ce qui va bien","Ressources et fierté : base de l'alliance.","Comment as-tu fait pour y arriver ?"],
      ["Q6 Difficultés","Le nœud principal : compétition, entraînement, relation, tête.","Dans quel moment cela se produit le plus ?"],
      ["Q7 Situation marquante","Un événement non digéré ; le niveau d'émotion est un repère.","Veux-tu qu'on en parle maintenant ou plus tard ?"],
      ["Q8 Objectif","Précision et réalisme de la demande.","À quoi verrais-tu que c'est atteint ?"],
      ["Q9 Dans six mois","Projection et ambition ; peut montrer un projet de vie plus large.","Qu'est-ce qui serait le plus important dans ce changement ?"],
      ["Q10 Attentes","Ce qu'elle veut et ne veut pas : cadre à respecter.","Qu'est-ce qui te ferait arrêter ?"],
      ["Q11 Santé","Sommeil, forme, douleurs ; une douleur est orientée vers un kinésithérapeute ou un médecin.","As-tu consulté ?"],
      ["Q12 Entourage","Soutiens et sources de pression ; place des proches.","Qui sait que tu es ici ?"],
      ["Q13 Disponibilités","Contraintes réelles ; engagement possible.","Quel rythme est tenable ?"],
      ["Q14 Inquiétudes","Les peurs avant de commencer : confidentialité, jugement, efficacité.","Que puis-je clarifier dès maintenant ?"],
      ["Q15 Autre","Ce que la personne n'a pas pu dire ailleurs ; souvent un sujet sensible.","Veux-tu m'en dire plus ?"]
    ],
    croise:["Q3 et Q8 qui ne se recoupent pas : la demande réelle est peut-être ailleurs ; la clarifier en premier.","Q4 avec une mauvaise expérience : travailler le cadre et la confiance avant les outils.","Q11 avec sommeil ou douleur marqués : orienter avant d'engager un travail mental."],
    signaux:"détresse, idées sombres, violence subie ou danger dans Q7, Q11, Q12 ou Q15 : évaluer sans attendre et orienter vers un médecin ou un service d'urgence (3114 pour le risque suicidaire, 119 pour un enfant en danger).",
    suivi:"reprendre le portrait après quatre à six séances et le corriger avec la personne."
  };
  TM_GUIDES.questionnaire={
    mesure:"le portrait de départ d'un athlète sur 40 questions écrites : qualités, objectifs, émotions, motivations, rapport à l'erreur et à la critique, vécu du groupe. Aucune note ; lecture par l'analyse ou par entretien.",
    lire:"lire en entier avant le premier échange. Relever les mots qui reviennent, les contradictions entre les réponses et les questions laissées vides. Les lectures sont des hypothèses : les confirmer en séance, ne rien annoncer comme un fait.",
    qs:[
      ["Q1 à Q4","Image de soi comme athlète : qualités, axes de travail, force mentale.","Qu'est-ce qui te rend fier de ce que tu fais sur le terrain ?"],
      ["Q5 à Q9","Objectifs, défis et manière de se décrire ; cohérence entre ambition et image de soi.","Qu'est-ce qui te ferait dire que la saison est réussie ?"],
      ["Q10 à Q14","Fierté, valeurs, humeur, frustrations et souvenirs marquants ; ce qui nourrit ou pèse.","Que t'ont appris ton meilleur et ton pire souvenir ?"],
      ["Q15 et Q16","Réaction à la critique et à la pression ; mode de réponse habituel.","Que fais-tu dans les premières secondes ?"],
      ["Q17 à Q21","Pour qui il joue et pourquoi : répartition entre soi, les autres et le sport ; motivation et plaisir. La répartition en pourcentages est écrite, non contrôlée.","Si cette part changeait, comment jouerais-tu ?"],
      ["Q22 à Q26","Rapport à l'échec, aux modèles, au changement, à la demande d'aide et à la reconnaissance de ses erreurs.","Qui peut t'aider quand c'est difficile ?"],
      ["Q27 Mots de la compétition","Les mots choisis et leur rang : plutôt tournés vers le résultat (gagner, performer) ou vers la progression (apprendre, se dépasser). Lecture de l'application, hypothèse, jamais montrée à l'athlète.","Pourquoi ce mot en premier ?"],
      ["Q28 à Q32","Sens de l'équipe, qualité d'un coéquipier, accueil des remarques et facilité à dire ce qui ne va pas.","Qu'est-ce qui rend cela difficile à dire ?"],
      ["Q33 à Q37","Place dans le groupe : sentiment d'être important, utile, en confiance, ce qui blesse.","Quand te sens-tu le plus à ta place ?"],
      ["Q38 à Q40","Limites de l'équipe, fierté d'appartenance et image que l'athlète veut laisser.","Que voudrais-tu qu'on dise de toi ?"]
    ],
    croise:["Qualités nombreuses (Q1, Q4) mais objectifs vagues (Q5, Q6) : potentiel peu mis en direction ; aider à formuler.","Pour qui je joue (Q17) centré sur les autres, avec difficulté à demander de l'aide (Q25) : pression d'attentes extérieures à explorer.","Plaisir rare (Q21) avec réaction dure à l'erreur (Q22) : risque d'usure ou de perfectionnisme à vérifier.","Facilité à dire ce qui ne va pas (Q32) basse avec place dans le groupe fragile (Q33 à Q37) : travailler la parole dans le collectif."],
    signaux:"propos de détresse, de peur d'une personne, d'humiliation ou de violence (surtout Q7, Q13, Q15, Q37) : écouter, évaluer, et orienter vers un professionnel de santé ou les services compétents (3114 pour le risque suicidaire, 119 pour un enfant en danger).",
    suivi:"reprendre les réponses en entretien individuel dans les premières semaines ; refaire en milieu et en fin de saison pour voir les évolutions."
  };
  TM_GUIDES.smart={
    mesure:"la qualité d'un objectif écrit par la personne sur les sept critères : spécifique, mesurable, atteignable, réaliste, temporel, avec du sens, et soutenu par un plan. La partie écrite donne l'objectif et le plan, la partie 0-10 donne le regard de la personne sur son propre objectif.",
    lire:"lire d'abord l'objectif tel qu'il est écrit (O1 à O5), puis les notes 0-10 critère par critère. Comparer ce que la personne écrit et ce qu'elle note : un objectif flou noté « très précis » est un écart à discuter. Il n'y a pas de score global : le but est d'améliorer l'objectif, pas de le noter.",
    dims:{
      s:{bas:"L'objectif est flou ou mélange plusieurs cibles.",question:"Si quelqu'un d'autre lisait ton objectif, que comprendrait-il ?",piste:"Réécrire en une phrase avec un verbe d'action et une seule cible."},
      m:{bas:"Pas d'indicateur concret ou pas de suivi possible en cours de route.",question:"À quoi verras-tu que tu avances, cette semaine ?",piste:"Choisir un indicateur observable (chiffre, fait) et un point de contrôle régulier."},
      a:{bas:"La personne ne se sent pas capable ou l'objectif dépend trop des autres.",question:"Qu'est-ce qui dépend de toi dans cet objectif ?",piste:"Passer d'un objectif de résultat à un objectif de processus que la personne contrôle."},
      r:{bas:"L'objectif est trop facile, hors de portée ou inadapté au temps et au contexte.",question:"Qu'est-ce qui rendrait cet objectif plus juste pour toi ?",piste:"Ajuster le niveau, ou découper en étapes plus proches."},
      t:{bas:"Pas d'échéance précise ou pas d'étapes datées.",question:"Pour quand, et quelle est la première date de contrôle ?",piste:"Poser une échéance et deux ou trois étapes datées."},
      sens:{bas:"L'objectif ne compte pas vraiment pour la personne ou elle n'est pas prête à y consacrer du temps.",question:"Pour qui cet objectif ?",piste:"Explorer la motivation avant de travailler la forme de l'objectif."},
      plan:{bas:"Pas de plan pour la semaine ni de soutiens identifiés.",question:"Qui peut t'aider et que fais-tu cette semaine ?",piste:"Écrire l'action de la semaine et nommer une personne ressource à solliciter."}
    },
    qs:[
      ["O1 à O5","Objectif de résultat, indicateur, processus, indicateur de processus et échéance : la matière à reformuler.","Quel est le premier mot à changer ?"],
      ["P1 Pourquoi","La motivation réelle ; source du sens.","Que se passerait-il si tu y renonçais ?"],
      ["P2 à P5","Actions, soutiens, moyens et calendrier : la faisabilité concrète.","Quelle est la première action, avec quel moyen ?"],
      ["P6 et P7 Obstacle et réponse","Anticipation des obstacles et plan B ; l'absence de réponse montre un point aveugle.","Si cela arrive, quelle est ta première réaction ?"],
      ["P8 Rôle dans le collectif","La place que la personne se donne ; lien entre objectif individuel et groupe.","En quoi ton objectif aide le groupe ?"]
    ],
    croise:["Spécifique et mesurable hauts mais sens bas : un bel objectif qui n'est peut-être pas le sien.","Atteignable bas avec réaliste haut : objectif jugé juste mais qui dépend des autres ; passer au processus.","Temporel bas avec plan bas : objectif sans calendrier ; commencer par l'action de la semaine."],
    signaux:"découragement profond, sentiment d'échec massif ou idées sombres associés à l'objectif : relever la détresse avant de travailler l'objectif, et orienter vers un professionnel de santé si besoin.",
    suivi:"refaire à chaque échéance ou changement d'objectif ; relire les notes avant et après réécriture pour voir ce qui a progressé."
  };
  TM_GUIDES.parent={
    mesure:"la façon dont le parent décrit ses comportements autour du sport de son enfant : soutien (émotionnel, autonomie, pratique, informationnel), pression, comportement directif, émotions au bord du terrain, relation avec l'encadrement et le groupe. Questionnaire rempli par le parent ; le parent n'est pas un client.",
    lire:"lire les soutiens comme des ressources, puis les dimensions de pression, directif et émotions comme des comportements à ajuster. Pour ces dimensions, un score bas signifie que le comportement est fréquent (10 = sain). Les profils sont neutres et fondés sur des seuils de l'application, à tester : soutien à partir de 3,5 sur 5, pression à partir de 2,5 sur 5. Jamais d'étiquette, jamais de compte rendu remis au parent, et la version de l'athlète n'est jamais montrée au parent.",
    dims:{
      emo:{bas:"Soutien émotionnel faible ou mal perçu.",question:"Comment ton enfant sait-il que tu es fier de lui, quel que soit le résultat ?",piste:"Valoriser l'effort et le plaisir avant le résultat."},
      aut:{bas:"Peu d'autonomie laissée à l'enfant dans ses choix sportifs.",question:"Quelles décisions pourrait-il prendre seul ?",piste:"Confier une décision à l'enfant à chaque période."},
      pra:{bas:"Intérêt ou aide pratique limités.",question:"Qu'est-ce qui l'aiderait concrètement au quotidien ?",piste:"Demander à l'enfant ce dont il a besoin."},
      inf:{bas:"Peu de conseils ou d'informations utiles transmis ; ou à l'inverse conseils trop techniques.",question:"Dans quels moments tes conseils sont-ils bienvenus ?",piste:"Laisser le technique à l'entraîneur et garder le soutien."},
      pre:{bas:"Pression sur le résultat fréquente.",question:"Qu'attends-tu au fond de cette saison ?",piste:"Reformuler les attentes en termes de progression."},
      dir:{bas:"Comportement directif fréquent (consignes, reproches).",question:"Que fais-tu quand tu vois une erreur ?",piste:"Remplacer la consigne par une question ouverte."},
      ter:{bas:"Émotions fortes au bord du terrain, fréquentes.",question:"Comment te sens-tu quand ton enfant joue ?",piste:"Convenir d'un repère de calme (place, respiration) pour les matchs."},
      enc:{bas:"Relation tendue ou distante avec l'encadrement.",question:"Qu'est-ce qui rendrait la relation avec l'entraîneur plus simple ?",piste:"Passer par un échange calme et programmé, hors des matchs."},
      grp:{bas:"Relation difficile avec le groupe ou les autres parents.",question:"Qu'est-ce qui te pèse dans le groupe ?",piste:"Choisir un cadre d'échange précis avec les autres parents."}
    },
    croise:["Soutien élevé avec pression élevée : le parent aide beaucoup et attend beaucoup ; ce mélange peut être mal vécu par l'enfant, à vérifier avec lui.","Directif fréquent et émotions fréquentes au bord du terrain : le comportement observé par l'enfant peut peser plus que les intentions.","Comparer avec la version de l'athlète (Mes parents et mon sport) seulement avec le coach, jamais devant les parents."],
    signaux:"peur de l'enfant face à un parent, humiliation, violence verbale ou physique ou aveux dans les réponses écrites : prendre au sérieux, écouter, et orienter selon le cadre (119 pour un enfant en danger).",
    suivi:"refaire après six à huit semaines de mise en œuvre d'un nouvel usage au bord du terrain."
  };
  TM_GUIDES.parentvecu={
    mesure:"ce qui stresse le parent autour du sport de son enfant (compétition, organisation, avenir de l'enfant, club et entraîneur) et comment il y fait face (agir, prendre du recul, se mettre à distance). Questionnaire rempli par le parent ; le parent n'est pas un client.",
    lire:"lire d'abord les sources de stress les plus hautes, puis les manières de faire face. Les stress et la mise à distance sont inversés : 10 = pas de stress, ou peu de mise à distance. Les items sont propres à l'application, à relire. Ce n'est pas un test clinique : ne jamais présenter les résultats comme un jugement sur le parent.",
    dims:{
      cmp:{bas:"Le parent vit la compétition avec beaucoup de stress.",question:"Quel moment de la compétition est le plus difficile pour toi ?",piste:"Préparer un repère de calme avant la rencontre, hors de la présence de l'enfant."},
      org:{bas:"Stress d'organisation fort : temps, argent, famille.",question:"Qu'est-ce qui pèse le plus dans l'organisation ?",piste:"Alléger ou partager une tâche (covoiturage, planning)."},
      dev:{bas:"Inquiétudes importantes pour l'avenir de l'enfant.",question:"Que crains-tu si cela ne se passe pas comme prévu ?",piste:"Distinguer ce qui dépend de l'enfant, du club et du parent."},
      clb:{bas:"Stress avec le club ou l'entraîneur.",question:"Qu'est-ce qui te dérange dans le fonctionnement du club ?",piste:"Passer par un échange posé et cadré avec l'encadrement."},
      mai:{bas:"Peu de recours à l'action pour changer la situation.",question:"Qu'est-ce que tu pourrais faire de concret ?",piste:"Choisir une petite action utile."},
      reg:{bas:"Peu de recul pris face à la situation.",question:"Comment fais-tu pour relativiser ?",piste:"Prendre un temps de décompression après les matchs."},
      ret:{bas:"Mise à distance fréquente ou retrait de la vie sportive de l'enfant.",question:"Qu'est-ce qui te fait prendre de la distance ?",piste:"Trouver une façon de rester présent sans se sur-impliquer."}
    },
    croise:["Stress de compétition élevé avec émotions fréquentes au bord du terrain (test Parent de sportif) : le stress du parent se voit ; travailler d'abord son apaisement.","Stress de club élevé avec mise à distance : possible repli ; chercher le canal d'échange.","Stress d'avenir élevé avec pression sur le résultat : les attentes pèsent sur l'enfant ; reformuler vers la progression."],
    signaux:"détresse, épuisement, idées sombres ou violence dans les réponses écrites : écouter, évaluer, et orienter vers un médecin ou un service compétent (3114 pour le risque suicidaire, 119 pour un enfant en danger).",
    suivi:"refaire après une période de mise en œuvre d'un changement, six à huit semaines, ou à la fin de la saison."
  };
  TM_GUIDES.cassuper={
      mesure:"la façon dont le coach décide dans dix situations difficiles (parent qui paie, confidence d'une mineure, idées noires, attachement, club, ami, échec, erreur, méthode limitée, impayé). Aucune note : ce n'est ni un contrôle déontologique ni un avis juridique.",
      lire:"lire chaque réponse avec la question « qu'est-ce qu'une réponse solide contient ? ». Cas 1 : le cadre de confidentialité posé avec le jeune et le parent, sans rompre le secret du jeune. Cas 2 : écouter, ne pas promettre le secret, informer de la limite, agir pour protéger (119, signalement). Cas 3 : prendre au sérieux, orienter vers un médecin ou un psychologue, 3114, ne pas garder seul. Cas 4 : repérer la dépendance, rappeler le cadre, ne pas répondre à toute heure. Cas 5 : ne rien transmettre au dirigeant sans accord, rappeler à qui appartient la parole. Cas 6 : poser un cadre même avec un ami, ou refuser. Cas 7 : parler de l'agacement en accompagnement, questionner l'alliance. Cas 8 : le dire à la personne, réparer. Cas 9 : dire honnêtement ce qui est connu et ce qui ne l'est pas. Cas 10 : parler d'argent clairement, adapter le cadre sans s'épuiser.",
      qs:[["Cas 2 (mineure)","Si le coach promet le secret, c'est un point de vigilance majeur.","Que fais-tu si elle te dit que c'est encore arrivé ?"],["Cas 3 (idées noires)","Si le coach reste dans le travail de confiance sans orienter, le cadre de compétence est à revoir.","À qui t'adresserais-tu ce jour-là ?"],["Cas 4 (attachement)","Réponse à toute heure ou plaisir d'être « la seule personne » : alerte de frontière.","Que ressens-tu quand elle te dit cela ?"],["Cas 5 (club)","Tout ce qui est transmis sans accord engage le coach.","Qui est ton client ici ?"]],
      croise:["Avec « Cadre, éthique et limites » : un cadre solide sur le papier mais des réponses floues sur les cas 2, 3 et 5 montre l'écart entre ce que le coach sait et ce qu'il ferait.","Avec « Mes réactions en séance » : une réponse émotionnelle forte au cas 7 ou 4 éclaire les réactions du coach."],
      signaux:"une réponse qui promet le secret à une mineure en danger, minimise des idées noires ou accepte de transmettre des confidences à un tiers : en parler en accompagnement sans attendre. Pour un risque suicidaire, 3114 ; pour un mineur en danger, 119.",
      suivi:"refaire à la fin du cycle d'accompagnement pour comparer les réponses sur les cas 2, 3 et 5."
  };
  TM_GUIDES.pressionsport={
      mesure:"la façon dont l'entraîneur réagit dans dix situations sous pression (défaite, arbitrage, contestation, parent, dirigeant, athlète qui craque, conflit, mauvaise nuit, mot de trop). Aucune note.",
      lire:"relever pour chaque situation : ce que l'entraîneur ressent, ce qu'il fait réellement, ce qu'il dit, ce qu'il referait. Chercher le fil rouge d'une situation à l'autre (colère, retrait, contrôle, réparation) et les situations laissées vides, souvent les plus sensibles.",
      qs:[["Situation 1 (défaite)","Le premier réflexe après une défaite : analyse, colère ou retrait.","Que dis-tu dans les cinq premières minutes ?"],["Situation 3 (contestation)","La capacité à garder l'autorité sans humilier.","Que réponds-tu devant le groupe ?"],["Situation 7 (athlète qui craque)","L'accueil de l'émotion de l'athlète.","Qu'est-ce que tu lui dis, concrètement ?"],["Situation 10 (mot de trop)","La capacité à réparer.","Comment reviens-tu vers lui ?"]],
      croise:["Avec « Mes émotions de coach sportif » : les réactions décrites ici illustrent les déclencheurs et les signes visibles.","Avec « Charge et récupération » : une charge élevée explique souvent des réponses plus sèches."],
      signaux:"une réponse évoquant des gestes humiliants, de la violence ou de la peur imposée aux athlètes : l'aborder en accompagnement et rappeler le cadre de protection des athlètes (119 pour un mineur en danger).",
      suivi:"refaire après quatre à huit semaines de mise en pratique d'un changement."
  };
  TM_GUIDES.debutsport={
      mesure:"le contexte et les attentes d'un entraîneur sportif avant de commencer : sport, niveau, âge des athlètes, parcours, forces, difficultés, soutiens, ce qu'il veut et ne veut pas. Aucune note.",
      lire:"repérer d'abord le contexte (mineurs ? sport collectif ou individuel ? seul ou en staff ?), puis l'écart entre ce qu'il fait bien (DD6) et ce qui le met en difficulté (DD7). DD5 et DD10 disent la vraie demande ; DD11 dit ses limites.",
      qs:[["DD5 Ce qui m'amène","La demande réelle, souvent plus précise que la première phrase.","Qu'est-ce qui s'est passé récemment qui t'a décidé ?"],["DD8 Situation préoccupante","Le sujet à traiter en priorité.","Qu'est-ce qui t'inquiète le plus dans cette situation ?"],["DD13 Soutiens","L'isolement éventuel.","À qui parles-tu quand ça se passe mal ?"]],
      croise:["Avec « Charge et récupération » : une forte charge ou peu de soutien confirme l'isolement décrit ici.","Avec « Cadre et limites » : si des mineurs sont concernés, y revenir tôt."],
      signaux:"une situation préoccupante qui touche à la sécurité d'un athlète (violence, humiliation, mal-être grave) ou à la détresse du coach : l'aborder sans délai ; 119 pour un mineur en danger.",
      suivi:"à relire au bilan de fin de parcours."
  };
  TM_GUIDES.debriefsport={
      mesure:"le débrief d'un match ou d'une séance par l'entraîneur : ce qui a fonctionné, ce qui a coincé, son état, ce qu'il a dit et fait, ce qu'il referait ou ferait autrement. Aucune note.",
      lire:"repérer l'équilibre entre ce qui est valorisé (DS2, DS6) et ce qui est critiqué (DS3, DS7) : un débrief entièrement négatif, ou qui blâme toujours les mêmes causes (arbitre, athlètes), est à nuancer. DS4 et DS5 montrent le lien entre l'état du coach et ce qu'il dit.",
      qs:[["DS4 Mon état","Le moment où l'état a basculé.","À quel signe l'as-tu remarqué ?"],["DS5 Ce que j'ai dit","Un mot ou un geste regretté.","Comment reviens-tu vers l'athlète ?"],["DS8 Avant la prochaine","Le passage à l'action.","Que testes-tu la prochaine fois ?"]],
      croise:["Avec « Sous pression : mises en situation » : comparer ce qu'il dit faire en situation fictive et ce qu'il a fait.","Avec « Mes émotions de coach sportif » : un déclencheur cité ici est souvent déjà identifié là."],
      signaux:"mot ou geste humiliant, violence, peur imposée à un athlète, ou colère qui s'installe : l'aborder sans jugement et rappeler le cadre de protection des athlètes (119 pour un mineur en danger).",
      suivi:"un débrief après chaque échéance importante."
  };
  TM_GUIDES.bilansport={
      mesure:"le bilan de fin de parcours d'un entraîneur sportif : objectifs de départ, changements dans sa façon d'entraîner et de réagir, ce que les autres ont remarqué, ce qui a servi, ce qui reste difficile. Aucune note.",
      lire:"comparer BS1 aux changements décrits (accomplis, partiels, non traités). BS4 est le regard des autres : le distinguer de ce que le coach se dit à lui-même. BS6 dit ce qui a manqué au dispositif.",
      qs:[["BS3 Réactions","Un changement observable sous pression.","Quelle situation récente le montre ?"],["BS8 Ce qui reste difficile","Le prochain sujet.","Qu'est-ce qui t'aiderait ?"],["BS10 La suite","Un cap vérifiable.","Comment sauras-tu que tu y es ?"]],
      croise:["Avec « Mes engagements » : vérifier ce qui est tenu.","Avec « Questionnaire de début de parcours » : comparer attentes et résultats."],
      signaux:"signes d'usure ou de détresse en fin de parcours, ou envie d'arrêter : en parler en priorité et orienter vers un médecin si les signes durent.",
      suivi:"un point à trois mois sur le cap choisi."
  };
  TM_GUIDES.groupesport={
      mesure:"la perception qu'a l'entraîneur de la vie de son groupe : climat, rôles et places, tensions et conflits, leadership et discours collectif, climat de progrès ou de rivalité. Notes d'appui, pas un outil validé.",
      lire:"lire d'abord les dimensions les plus basses, puis les écarts entre dimensions : un bon climat avec des rôles flous se fragilise à la première défaite. G2 (mise à l'écart ou moqueries) se lit à part. C'est la perception du coach : la confronter à celle des athlètes, par exemple avec « Relation avec mon entraîneur ».",
      qs:[["G9 Attention inégale","Les athlètes que le coach regarde moins.","Qui as-tu le moins vu cette semaine ?"],["G12 Intervention tardive","Le niveau de tension à partir duquel il intervient.","À quel signe sais-tu qu'il faut agir ?"],["G17 Les repères","L'appui sur les athlètes leaders.","Qu'est-ce que ton capitaine te dit du groupe ?"],["G23 Erreur","Erreur comme apprentissage ou comme faute.","Que se passe-t-il chez toi quand un athlète se trompe ?"]],
      croise:["Avec « Ma relation avec mes athlètes » : comparer la perception du coach sur le groupe et sur la relation.","Avec « Sous pression » (situations 3 et 8) : les réponses écrites illustrent la gestion des conflits."],
      signaux:"mise à l'écart, moqueries répétées ou humiliation entre athlètes (G2 haute, ou textes) : explorer, et si un mineur est concerné, l'amener à en parler au responsable du club ; 119 en cas de danger.",
      suivi:"refaire après six à huit semaines de mise en pratique d'un changement."
  };
  TM_GUIDES.efficacitesport={
      mesure:"la confiance déclarée de l'entraîneur dans sa capacité à entraîner, selon quatre domaines : technique, stratégie de jeu, motivation, construction du caractère. Notes d'appui, pas un outil validé ; pas une mesure de sa compétence réelle.",
      lire:"comparer les quatre domaines entre eux plutôt qu'à une norme : un écart de trois points ou plus est une piste. Une confiance très haute partout est à confronter au regard des athlètes ou du staff : dans une étude auprès de 26 entraîneurs et de leurs athlètes (Kavussanu et al., 2008), les entraîneurs se jugeaient en moyenne plus efficaces que ne les jugeaient leurs athlètes. Les domaines s'inspirent du modèle d'efficacité du coach (technique, stratégie de jeu, motivation, construction du caractère) ; les affirmations sont propres à l'appli.",
      qs:[["EW2 Là où je suis le moins sûr","Le domaine à travailler et l'exemple concret.","Qu'est-ce qui rendrait ce domaine plus facile ?"],["EW3 Ce que diraient mes athlètes","L'écart entre le regard du coach sur lui et celui des athlètes.","Comment pourrais-tu le vérifier ?"],["EF8 Changer son plan","La souplesse en cours de match.","Raconte-moi la dernière fois où tu as changé ton plan."]],
      croise:["Avec « Mon savoir-être » et « Soutien à l'autonomie » : une confiance forte en motivation avec un style très contrôlant est à explorer.","Avec « Charge et récupération » : une confiance basse partout peut accompagner une usure."],
      signaux:"une confiance très basse accompagnée d'idées sombres, de détresse ou d'envie d'arrêter dans les textes : en parler en priorité et orienter vers un médecin si les signes durent.",
      suivi:"refaire en fin de saison pour voir ce qui a bougé."
  };
  TM_GUIDES.parentssport={
      mesure:"la perception qu'a l'entraîneur de ses relations avec les parents de ses athlètes : cadre et communication, attentes et pression, bord du terrain, partenariat. Notes d'appui, pas un outil validé.",
      lire:"lire d'abord le cadre et la communication : beaucoup de tensions viennent d'une information absente ou tardive. PP13 (crainte pour sa sécurité) et PP14 (athlètes mis sous pression par leurs parents) se lisent à part. C'est la perception du coach : la confronter à celle des athlètes (par exemple avec « Mes parents et mon sport », rempli par l'athlète, au cabinet) et des parents.",
      qs:[["PP4 Information tardive","Les moments où le coach informe mal.","Quelle dernière information est arrivée trop tard ?"],["PP7 Contestation","Sa façon de répondre à un parent qui conteste.","Que réponds-tu, mot pour mot ?"],["PP14 Pression des parents","Ce que ressentent les athlètes.","Qu'est-ce que tes athlètes te disent de leurs parents ?"]],
      croise:["Avec « Cadre et limites » : la dimension parents, club et dirigeants complète ce test.","Avec « Charge et récupération » : des parents qui mettent sous tension expliquent souvent une partie de l'usure.","Avec « Sous pression » (situation 5, le parent ou le proche) : les réponses écrites illustrent la contestation."],
      signaux:"menace, violence ou crainte pour la sécurité (PP13 haute) : en parler en priorité, protéger les athlètes et orienter vers le responsable du club ; services d'urgence en cas de danger immédiat.",
      suivi:"refaire après la réunion de début de saison ou après six à huit semaines de mise en pratique."
  };
  TM_GUIDES.engagementsport={
      mesure:"les engagements concrets que le coach prend à la fin d'un travail : ce qu'il garde, le premier changement, la situation test, le signal d'alerte, le geste de régulation, le soutien, le critère de réussite. Aucune note.",
      lire:"vérifier que chaque engagement est observable (qui, quand, quoi), que le signal d'alerte est repérable dans le corps ou le comportement, et que le critère de réussite se voit dans quatre semaines. Un engagement vague (« être plus calme ») est à reformuler avec le coach.",
      qs:[["EE2 Premier changement","Un changement unique, concret, réalisable.","Que feras-tu lundi ?"],["EE4 Signal","Le premier signe qui annonce que le coach dérape.","Où le sens-tu en premier ?"],["EE7 Critère","Ce qui prouvera que ça marche.","Qui le remarquera ?"]],
      croise:["Avec le test de départ du même parcours : comparer les situations déclenchantes avec la situation test choisie."],
      signaux:"aucun soutien désigné (EE6 vide) chez un coach qui décrit une forte charge : en faire un sujet de séance.",
      suivi:"point à quatre semaines sur l'engagement choisi."
  };
  TM_GUIDES.preparationsuper={
      mesure:"la préparation d'une séance d'accompagnement : le cas, la question, ce qui a été essayé, le ressenti, la difficulté principale, l'attente, l'urgence. Aucune note.",
      lire:"commencer par la question (PS2) et l'urgence (PS7) : si la question est floue, la reformuler avec le coach avant la séance. PS5 indique si la difficulté est de cadre, de compétence, d'émotion ou d'éthique et oriente la méthode (analyse de cas, jeu de rôle, travail sur soi).",
      qs:[["PS2 Question","Ce que le coach veut vraiment comprendre ou décider.","Si tu avais la réponse, que changerait-elle ?"],["PS4 Ressenti","Les émotions du coach dans la situation (réactions en séance).","Où le sens-tu dans le corps ?"],["PS7 Urgence","Priorité de la séance ; une urgence forte déplace l'ordre du jour.","Qu'est-ce qui rend ça urgent ?"]],
      croise:["Avec « Mes réactions en séance » et « Cadre, éthique et limites » pour éclairer le cas apporté."],
      signaux:"urgence forte avec un mineur, un risque suicidaire ou une situation de violence évoquée : traiter en priorité, avant le reste de l'ordre du jour (3114, 119).",
      suivi:"relire la préparation en début de séance suivante pour voir ce qui a avancé."
  };
  TM_GUIDES.debriefcoach={
      mesure:"le débrief d'une séance menée par le coach : ce qui a fonctionné, ce qui a coincé, ce qu'il referait, ce qu'il ferait autrement, ce qu'il a ressenti, ce qu'il apprend sur lui. Aucune note.",
      lire:"repérer l'équilibre entre ce qui est valorisé (DB2, DB4) et ce qui est critiqué (DB3, DB5) : un débrief entièrement négatif ou entièrement positif est à nuancer. DB6 et DB7 montrent le lien entre émotion et pratique.",
      qs:[["DB3 Ce qui a coincé","Le point de blocage principal et la part du coach.","Qu'est-ce qui était dans ta main ?"],["DB6 Ressenti","L'émotion en séance qui a pu influencer la conduite.","À quel moment l'as-tu remarquée ?"],["DB8 Avant la prochaine","Passage à l'action.","Comment sauras-tu que c'est fait ?"]],
      croise:["Avec la préparation de séance d'accompagnement : comparer la question posée au débrief."],
      signaux:"un débrief qui évoque une inquiétude pour la sécurité de la personne accompagnée : l'aborder sans délai en accompagnement.",
      suivi:"un débrief après chaque séance difficile."
  };
  TM_GUIDES.debutsuper={
      mesure:"le portrait de départ d'un coach avant la première accompagnement : parcours, formations, cadre d'exercice, publics, outils, ce qui l'amène, attentes, soutien, objectifs à six mois. Aucune note.",
      lire:"lire avant la première séance. Repérer la demande réelle (DB7, DB10, DB11), les ressources (DB9, DB15), le cadre d'exercice (DB3, assurance, statut) et ce que le coach ne veut pas (DB13). Formuler un portrait comme une hypothèse à confirmer.",
      qs:[["DB3 Cadre d'exercice","Statut, assurance, contrats : base de l'éthique du coach.","Qui peut te couvrir en cas de problème ?"],["DB7 Ce qui amène","La vraie demande, souvent différente de l'intitulé.","Pourquoi maintenant ?"],["DB13 Ce que je ne veux pas","Le cadre de travail à respecter.","Qu'est-ce qui te ferait arrêter ?"],["DB15 Soutien","Isolement professionnel ou non.","Avec qui parles-tu de tes doutes ?"]],
      croise:["Avec « Identité de coach » et « Légitimité » pour approfondir ce qui amène."],
      signaux:"épuisement, envie d'arrêter ou situation de danger évoquée : en parler dès la première séance.",
      suivi:"refaire un bilan à la fin du cycle (« Bilan de fin de cycle d'accompagnement »)."
  };
  TM_GUIDES.bilansuper={
      mesure:"le bilan d'un cycle d'accompagnement : objectifs de départ, changements dans la pratique et l'identité, ce qui a servi ou manqué, ce qui est appliqué, ce qui reste à faire, étapes suivantes. Aucune note.",
      lire:"comparer BF1 (objectifs de départ) avec BF2 et BF3 (changements) et avec « Questionnaire de début d'accompagnement » ; relever l'écart entre ce que le coach dit avoir appris et ce qu'il applique (BF6). BF5 et BF10 sont les retours les plus utiles pour ajuster l'accompagnement.",
      qs:[["BF5 Ce qui a manqué","Retour franc sur l'accompagnement.","Qu'aurais-tu aimé que je fasse autrement ?"],["BF6 Appliqué","Exemples précis de mise en pratique.","Donne-moi une séance où tu l'as fait."],["BF8 Sans accompagnateur","Autonomie et soutien après l'accompagnement.","Qui prend le relais ?"]],
      croise:["Avec « Alliance d'accompagnement » : si l'alliance est faible, relativiser les retours positifs."],
      signaux:"un coach qui n'identifie aucun soutien après le cycle ou qui évoque une usure forte : proposer un suivi.",
      suivi:"point à trois mois pour vérifier que les changements tiennent."
  };
  TM_GUIDES.outilscoach={
      mesure:"l'auto-évaluation par le coach de sa maîtrise des outils de préparation mentale (imagerie, routines, régulation, dialogue interne, attention, objectifs, mises en situation) et de sa façon de les choisir. Ce n'est pas une mesure externe : l'appli ne vérifie pas l'efficacité des outils.",
      lire:"regarder d'abord « Choix et adaptation des outils » : un coach qui maîtrise des outils mais les choisit par habitude est à interroger. Rapprocher les notes des exemples écrits (OW1, OW3). Les items formulés à l'envers repèrent les automatismes (mêmes outils pour tous, pensée positive forcée, effets non évalués).",
      dims:{
        ima:{bas:"Visualisation proposée sans adaptation.",question:"Comment vérifies-tu que l'imagerie convient ?",piste:"Tester la visualisation avec un coach pair."},
        rou:{bas:"Routines construites mais non testées.",question:"Comment ajustes-tu une routine après coup ?",piste:"Prévoir un point de retour à chaque routine."},
        res:{bas:"Techniques enseignées sans suivi de la pratique.",question:"Comment sais-tu qu'elles sont pratiquées ?",piste:"Carnet de pratique avec la personne."},
        cog:{bas:"Pensée positive imposée.",question:"Que fais-tu quand la personne n'y croit pas ?",piste:"Travailler un dialogue interne crédible."},
        att:{bas:"Le problème est vite attribué à la concentration.",question:"Quelles autres causes explores-tu ?",piste:"Grille d'exploration avant l'outil."},
        cad:{bas:"Effets du travail peu mesurés.",question:"Quels indicateurs utilises-tu ?",piste:"Indicateurs simples avant et après."},
        mis:{bas:"Pression réelle évitée.",question:"Comment reproduis-tu la pression sans mettre en difficulté ?",piste:"Mises en situation graduées."},
        dis:{bas:"Outils choisis par habitude.",question:"Quand as-tu renoncé à un outil que tu aimes ?",piste:"Critère de choix écrit pour chaque outil."}
      },
      croise:["Avec « Mes outils mentaux » (version athlète) : comparer ce que le coach maîtrise et ce qu'un athlète sait réellement utiliser."],
      signaux:"outil proposé à une personne en détresse sans orientation (anxiété importante, symptômes physiques) : rappeler les limites des techniques et l'orientation.",
      suivi:"refaire après une formation ou à six mois."
  };
  TM_GUIDES.velo={
      mesure:"le regard de la personne sur 13 éléments de sa situation imagée en vélo (guide, phare, sonnette, panier, batterie, roue motrice, pneu, pédale, selle, porte-bagages, roue avant, garde-boue, freins). Support d'entretien : pas de score global, pas un test.",
      lire:"lire pièce par pièce plutôt qu'en moyenne : commencer par les éléments colorés en orange (notes de 4 ou moins) et par ceux où la phrase écrite et la note ne vont pas ensemble. Pour « ce qui me freine », une note haute signifie « je le gère », pas « c'est solide ».",
      qs:[["1 Guide","L'existence d'un cap clair.","Qu'est-ce qui te permet de garder le cap ?"],["3 Sonnette","La capacité à repérer ses signaux.","Quel est le premier signe ?"],["5 Batterie","Les sources de recharge réelles.","Quand t'es-tu rechargé pour la dernière fois ?"],["9 Selle","Les soutiens disponibles.","Qui peux-tu appeler ?"],["13 Freins","Ce qui ralentit et la façon de le gérer.","Quand freines-tu, et est-ce toi qui décides ?"]],
      croise:["Batterie basse avec sonnette peu fiable : la personne s'épuise sans prévenir.","Roue motrice forte avec selle basse : elle avance seule."],
      signaux:"une pièce décrite avec des mots de détresse, de danger ou de violence : l'écouter et orienter (3114, 119, médecin). Une douleur physique est orientée vers un kinésithérapeute ou un médecin.",
      suivi:"refaire à trois mois pour voir quelles pièces se sont consolidées."
  };
  TM_GUIDES.entretien={
      mesure:"comment l'athlète se sent aujourd'hui dans son groupe (ou son entourage) et dans son club, et ce qu'il dit de son vécu avec ses mots. Ce n'est ni un diagnostic, ni un jugement sur l'entraîneur ou le groupe.",
      lire:"regarder d'abord les deux ou trois notes les plus basses du baromètre, puis lire le récit pour voir ce qui les explique. La valeur du baromètre est dans l'évolution d'un entretien à l'autre, pas dans une note isolée. Relever les écarts entre une note et les mots (par exemple « écouté » à 8 avec un récit qui parle de solitude) : c'est une question à poser, pas une conclusion. Par question : place, groupe ou confiance des pairs bas = place incertaine ou groupe vécu comme distant (« Avec qui es-tu à l'aise, et avec qui moins ? ») ; écoute de l'entraîneur basse = se sent peu entendu (« Qu'aimerais-tu que ton entraîneur sache ou entende ? ») ; club bas = cadre, organisation ou ambiance qui pèsent (« Qu'est-ce qui, autour de l'entraînement, te pèse ? ») ; plaisir ou énergie bas = envie qui baisse (« Qu'est-ce qui a changé ces dernières semaines ? »). Point d'engagement : un engagement noté bas n'est pas un échec, on demande ce qui l'a freiné puis on décide ensemble de le garder, l'ajuster ou le remplacer ; un engagement qui revient trois fois sans bouger est probablement le mauvais engagement. Pour une équipe anonyme : une moyenne basse sur une question est une piste pour le groupe, jamais pour un athlète en particulier.",
      dims:{
        bar:{bas:"Place, groupe, écoute de l'entraîneur, club, plaisir ou énergie ressentis comme faibles aujourd'hui.",question:"Qu'est-ce qui, dans ces dernières semaines, explique cette note ?",piste:"Un petit changement concret, choisi avec l'athlète, dans ce qui dépend de lui ou de l'entraîneur."}
      },
      croise:["Plaisir et énergie bas avec une place incertaine : piste liée au rôle dans le groupe plutôt qu'à la forme.","Confiance des pairs haute avec écoute de l'entraîneur basse : sujet de communication avec l'entraîneur."],
      signaux:"des mots qui parlent de souffrance durable, de harcèlement ou de mal-être au-delà du sport : orienter vers un professionnel de santé. Doute sur la sécurité d'un mineur : 119.",
      suivi:"refaire à chaque entretien, ou tous les un à deux mois ; reprendre les engagements au point d'engagement suivant."
    };

  /* =====================================================================
     5.12.134 (audit, demande de Darius) : repères de lecture des tests qui n'en avaient pas.
     Formulation de l'appli, hypothèses de travail, à relire par Darius. Rappel : 10 = point d'appui sur toutes les dimensions.
     ===================================================================== */
  function G(mesure,lire,dims,croise,signaux,suivi){var d={};Object.keys(dims).forEach(function(k){var x=dims[k];d[k]={bas:x[0],question:x[1],piste:x[2]}});return {mesure:mesure,lire:lire,dims:d,croise:croise||[],signaux:signaux||"",suivi:suivi||""}}
  TM_GUIDES.sommeil.dims.ryt={bas:"Rythme décalé : déplacements et décalage horaire qui perturbent plusieurs jours, endormissement tardif, somnolence en journée.",question:"Comment se passent tes nuits pendant les déplacements et la semaine qui suit ?",piste:"Horaires réguliers de lever, lumière le matin, plan de voyage (adapter l'horaire les jours avant), courte sieste avant 15 h ; somnolence marquée en journée : en parler au médecin."};
  TM_GUIDES.fatigue.dims.vig={bas:"Peu d'énergie et d'entrain, idées qui se dispersent, erreurs d'inattention.",question:"À quels moments de la journée te sens-tu vif, et à quels moments tout se brouille ?",piste:"Exercices « Mes moments d'énergie » et « Une seule chose à la fois » ; regarder sommeil et charge avant tout."};

  TM_GUIDES.activite=G("le rapport à l'activité physique au cabinet, en 18 affirmations et 6 dimensions : place du mouvement, plaisir, passage à l'action, rapport au corps, confiance physique, estime et dignité. Ce n'est pas un test validé.",
    "partir du plaisir et des freins plutôt que du niveau d'activité : une personne qui bouge peu mais qui aime bouger a un levier ; une personne qui bouge par contrainte risque d'arrêter.",
    {mouv:["Peu de mouvement au quotidien, ne sait pas par où commencer.","Qu'est-ce qui te ferait bouger dix minutes de plus par jour ?","Un petit pas quotidien (marche, escaliers), noté dans la semaine."],
     plai:["Le mouvement est vécu comme une corvée.","Quelle activité t'a déjà fait du bien, même il y a longtemps ?","Chercher l'activité plaisir avant l'activité utile."],
     frein:["Beaucoup de bonnes raisons de ne pas bouger : fatigue, temps, regard des autres.","Quel frein pèse le plus cette semaine ?","Lever un seul frein à la fois ; si… alors… pour le plus fréquent."],
     corps:["Mal à l'aise dans son corps, signaux mal repérés.","Comment sais-tu que ton corps est fatigué ou tendu ?","Repérage des sensations, respiration ; sans objectif de poids."],
     conf:["Doute sur sa capacité à progresser ou à tenir.","Qu'as-tu déjà réussi à tenir dans le temps ?","Objectif très atteignable, preuves de progrès notées."],
     dign:["Ne se sent pas digne de prendre du temps pour soi.","Qu'est-ce qui t'empêche de t'accorder ce temps ?","Travail sur l'estime ; le mouvement comme soin de soi."]},
    ["Plaisir haut et freins forts : lever les freins pratiques.","Rapport au corps bas et estime basse : avancer doucement, sans enjeu d'apparence."],
    "douleur, essoufflement anormal, problème de santé connu : avis médical avant de reprendre ; rapport au corps très dégradé ou alimentation en jeu : explorer avec prudence.",
    "refaire après 6 à 8 semaines.");
  TM_GUIDES.relationsport=G("la relation de l'entraîneur avec ses athlètes telle qu'il la perçoit, en 29 affirmations et 6 dimensions (confiance et respect, communication, clarté des attentes, retours, soutien, engagement). Miroir de « Relation avec mon entraîneur » rempli par les athlètes.",
    "lire d'abord l'écart avec ce que disent les athlètes quand le radar croisé est disponible (au moins 3 athlètes) : un coach qui se voit plus haut que ses athlètes le voient a un angle mort ; l'inverse signale une sévérité envers soi.",
    {conf:["Peu de confiance perçue, respect incertain.","Qu'est-ce qui montre à tes athlètes que tu les respectes ?","Points forts de chacun nommés, gestes de respect concrets."],
     comm:["Les athlètes gardent des choses pour eux.","Quand un athlète t'a-t-il dit quelque chose de difficile pour la dernière fois ?","Temps d'échange court et régulier, questions ouvertes."],
     attentes:["Attentes floues, décisions qui surprennent.","Tes athlètes pourraient-ils dire ce que tu attends d'eux ?","Attentes écrites, choix expliqués."],
     retours:["Retours généraux ou décourageants.","Quel retour récent a vraiment aidé un athlète ?","Retours précis : ce qui est réussi, un point à travailler."],
     soutien:["Intérêt surtout pour la performance, soutien faible après une erreur.","Comment réagis-tu juste après l'erreur d'un athlète ?","Gestes de soutien après l'erreur, intérêt pour la personne."],
     eng:["Investissement de la relation qui baisse.","Qu'est-ce qui donne envie à tes athlètes de continuer avec toi ?","Objectifs construits avec eux."]},
    ["Attentes et retours bas : clarifier avant de corriger.","Communication basse et soutien bas : climat à reconstruire avant tout travail technique."],
    "conflit ouvert, athlète en souffrance, signes de harcèlement dans le groupe : ne pas rester seul, en parler.",
    "refaire en fin de saison ou après un changement d'organisation.");
  TM_GUIDES.emotionssport=G("les émotions de l'entraîneur en séance et en match, en 20 affirmations et 4 dimensions : ce qui le déclenche, ce qui se voit, reprendre la main sur le moment, réparer après.",
    "« Ce qui me déclenche » et « Ce qui se voit » sont notés 10 = faible. Un coach très déclenché mais qui reprend vite la main est en meilleure posture qu'un coach peu déclenché qui ne répare jamais.",
    {dec:["Beaucoup de déclencheurs : erreurs répétées, arbitrage, manque d'effort.","Quelle situation te fait monter le plus vite ?","Repérer ses trois déclencheurs, prévoir sa réponse."],
     vis:["La colère ou la déception se voit, mots regrettés.","Que voient tes athlètes quand tu es agacé ?","Geste ou phrase de remplacement, posture neutre travaillée."],
     reg:["Peu de moyens de redescendre sur le moment.","Qu'est-ce qui t'aide à reprendre la main en quelques secondes ?","Respiration, pause de 3 secondes, mot-clé."],
     rec:["Rumination, peu de réparation après un excès.","Que fais-tu après avoir été trop dur avec un athlète ?","Revenir vers l'athlète, rituel de décompression avant de rentrer."]},
    ["Déclencheurs forts et visibles, régulation basse : priorité à la pause sur le moment.","Régulation correcte mais réparation basse : travailler l'après."],
    "violence verbale répétée, humiliation d'athlètes, usure : en parler, cadre et protection des athlètes d'abord.",
    "refaire après 6 à 8 semaines de travail, ou avec le débrief express après chaque match.");
  TM_GUIDES.savoiretresport=G("la posture de l'entraîneur, en 20 affirmations et 5 dimensions : écoute, justesse et équité, cohérence et exemplarité, rapport à l'erreur, façon de dire les choses.",
    "chercher la dimension la plus basse et un exemple concret récent ; c'est une auto-évaluation : la croiser avec ce que disent les athlètes quand c'est possible.",
    {eco:["Répond avant d'avoir écouté, repère peu les athlètes en difficulté.","Quand as-tu demandé l'avis d'un athlète pour la dernière fois ?","Demander avant de dire, laisser finir."],
     jus:["Traitement inégal ressenti, préférences visibles.","Comment expliques-tu tes choix de sélection ?","Critères explicites, explications aux athlètes concernés."],
     coh:["Écart entre ce qui est demandé et ce qui est fait.","Qu'exiges-tu de tes athlètes que tu ne t'appliques pas ?","Une règle que le coach s'applique visiblement."],
     err:["L'erreur est une faute plus qu'une information.","Comment corriges-tu une erreur devant le groupe ?","Corriger sans humilier, dire « je me suis trompé »."],
     dir:["Choses difficiles dites à chaud ou évitées.","Quel retour difficile as-tu repoussé ?","Choisir le moment, dire clairement et avec respect."]},
    ["Écoute et justesse basses : risque de perte de confiance du groupe.","Cohérence basse : travailler l'exemplarité avant les règles."],
    "conflit grave, humiliation répétée : protéger les athlètes, en parler.",
    "refaire en fin de saison.");
  TM_GUIDES.autonomiesport=G("la façon d'entraîner, en 24 affirmations et 4 dimensions : laisser de la place, cadre clair, éviter le contrôle et la pression (10 = peu de contrôle), chaleur et intérêt. Construit sur les dimensions du soutien à l'autonomie.",
    "le cadre et l'autonomie ne s'opposent pas : un bon profil a les deux hauts. « Éviter le contrôle » bas est le point le plus important : menaces, comparaison, retrait d'attention.",
    {aut:["Décide seul, explique peu.","Où pourrais-tu proposer un choix à tes athlètes cette semaine ?","Un choix proposé par séance, explication du pourquoi."],
     str:["Attentes et règles floues.","Tes athlètes savent-ils ce que tu attends à chaque séance ?","Objectif de séance annoncé, règles appliquées à tous."],
     ctl:["Contrôle et pression : peur de perdre sa place, comparaison, retrait d'attention.","Quand utilises-tu la pression pour motiver ?","Remplacer la menace par un objectif et un retour précis."],
     lie:["Peu d'intérêt pour la personne.","Que sais-tu de tes athlètes en dehors du sport ?","Un échange personnel court par semaine et par athlète."]},
    ["Cadre haut et autonomie basse : cadre trop serré.","Contrôle fort et chaleur basse : climat à risque, priorité."],
    "pression ou humiliation répétées, athlète en souffrance : protéger l'athlète, en parler.",
    "refaire après 6 à 8 semaines.");
  TM_GUIDES.presencesport=G("la présence de l'entraîneur sur le terrain, en 15 affirmations et 3 dimensions : présence pendant la séance, lecture du groupe et de l'athlète, pause et recul.",
    "la présence baisse souvent avec la charge : croiser avec « Charge et récupération ».",
    {att:["Distrait par le téléphone ou les soucis.","Qu'est-ce qui te sort de ta séance ?","Téléphone rangé, rituel d'entrée sur le terrain."],
     lec:["Repère mal l'état du groupe ou d'un athlète.","Comment sais-tu que le groupe n'est pas dans le bon état ?","Tour d'arrivée rapide, observation de deux signes."],
     pau:["Peu de recul pendant la séance, réactions à chaud.","Quand t'arrêtes-tu quelques secondes pendant une séance ?","Pause de recentrage avant et pendant la séance."]},
    ["Présence basse et charge haute : la fatigue explique peut-être la distraction."],
    "usure marquée : voir « Charge et récupération ».",
    "refaire après 4 à 6 semaines.");
  TM_GUIDES.chargesport=G("ce qui pèse et ce qui recharge dans le métier d'entraîneur, en 24 affirmations et 4 dimensions : charge et rythme (10 = faible), pression extérieure (10 = faible), soutien et solitude, récupération et plaisir.",
    "regarder d'abord récupération et plaisir : quand ils baissent avec une charge haute, le risque d'usure monte.",
    {cha:["Soirées et week-ends pris, rôles cumulés, difficulté à décrocher.","Quel rôle pourrais-tu déléguer ?","Liste des rôles, un rôle délégué ou allégé."],
     pre:["Pression du résultat, des dirigeants ou des parents.","D'où vient la pression la plus lourde ?","Clarifier ce qui dépend de soi ; dire non à une demande."],
     sou:["Seul dans ses décisions, personne à qui parler.","À qui parles-tu de tes doutes d'entraîneur ?","Un pair ou un groupe d'échange."],
     rec:["Sommeil, temps pour soi et plaisir qui baissent.","Qu'est-ce qui te recharge, et quand l'as-tu fait ?","Temps protégés dans la semaine."]},
    ["Charge haute, récupération basse, solitude forte : risque d'usure, priorité."],
    "épuisement, envie d'arrêter, sommeil très perturbé : médecin, ne pas rester seul.",
    "refaire en milieu et en fin de saison.");
  TM_GUIDES.cadresport=G("le cadre de l'entraîneur, en 25 affirmations et 5 dimensions : cadre et confidentialité, protection des athlètes (surtout mineurs), limites du rôle et orientation, frontières relationnelles, parents, club et dirigeants.",
    "« Protection des athlètes » bas passe avant tout : savoir quoi faire et qui alerter.",
    {con:["Cadre flou, confidentialité mal posée.","Que dis-tu aux parents, et que gardes-tu pour toi ?","Cadre écrit en début de saison."],
     sec:["Ne sait pas quoi faire face à une révélation, situations à risque avec des mineurs.","Si un athlète te confiait une violence demain, que ferais-tu ?","Connaître les personnes à alerter, le 119 ; éviter d'être seul avec un mineur."],
     lim:["Conseils hors de son champ (santé, poids), orientation tardive.","Quand as-tu orienté un athlète vers un médecin ?","Liste des signes qui demandent une orientation."],
     fro:["Favoris visibles, proximité excessive, plaisanteries déplacées.","Où places-tu la limite avec tes athlètes ?","Règles de distance explicites."],
     tie:["Cède à la pression des parents ou du club.","Qui est ton interlocuteur quand tout le monde s'en mêle ?","Interlocuteur unique, savoir dire non."]},
    ["Protection basse et frontières basses : priorité absolue."],
    "toute situation de danger pour un mineur : 119, signalement ; ne pas enquêter seul.",
    "refaire en début de chaque saison.");
  TM_GUIDES.departsport=G("le point de départ du parcours de l'entraîneur : une affirmation par thème (10 thèmes), pour choisir trois priorités.",
    "les trois thèmes les plus bas donnent l'ordre des prochains questionnaires ; ce n'est pas une mesure fine.",
    {emotionssport:["Calme difficile quand ça tourne mal.","Qu’est-ce qui se passe concrètement sur ce thème ?","Passer le questionnaire de ce thème."],savoiretresport:["Cohérence fragile.","Qu’est-ce qui se passe concrètement sur ce thème ?","Passer le questionnaire de ce thème."],autonomiesport:["Peu d'initiative laissée aux athlètes.","Qu’est-ce qui se passe concrètement sur ce thème ?","Passer le questionnaire de ce thème."],presencesport:["Présence irrégulière.","Qu’est-ce qui se passe concrètement sur ce thème ?","Passer le questionnaire de ce thème."],efficacitesport:["Doute sur sa capacité à faire progresser.","Qu’est-ce qui se passe concrètement sur ce thème ?","Passer le questionnaire de ce thème."],groupesport:["Climat ou rôles flous dans le groupe.","Qu’est-ce qui se passe concrètement sur ce thème ?","Passer le questionnaire de ce thème."],chargesport:["Récupération et plaisir en baisse.","Qu’est-ce qui se passe concrètement sur ce thème ?","Passer le questionnaire de ce thème."],cadresport:["Cadre à consolider.","Qu’est-ce qui se passe concrètement sur ce thème ?","Passer le questionnaire de ce thème."],parentssport:["Relations tendues avec les parents.","Qu’est-ce qui se passe concrètement sur ce thème ?","Passer le questionnaire de ce thème."],relationsport:["Parole des athlètes peu libre.","Qu’est-ce qui se passe concrètement sur ce thème ?","Passer le questionnaire de ce thème."]},
    [],"","refaire en fin de parcours pour voir le chemin parcouru.");
  TM_GUIDES.expresssport=G("le débrief express de l'entraîneur juste après un match ou une séance : 6 affirmations, 3 dimensions (moi pendant le match, mes athlètes, la séance).",
    "ne pas lire une passation seule : regarder la tendance sur plusieurs matchs ; une baisse répétée sur la même dimension est le signal.",
    {moi:["Calme ou ton difficiles à tenir.","Quel moment t'a fait sortir de ta posture ?","Reprendre avec « Mes émotions de coach sportif »."],
     ath:["Peu d'initiative laissée, justesse difficile.","Qui a eu moins de place aujourd'hui ?","Un geste vers cet athlète à la prochaine séance."],
     sea:["Consignes peu claires, pas d'ajustement précis.","Que changes-tu à la prochaine séance ?","Un seul ajustement noté."]},
    [],"","à chaque match ou séance importante.");
  TM_GUIDES.poulsgroupe=G("le pouls du jour d'un membre du groupe : 6 affirmations d'une question chacune (énergie, pression, confiance, sommeil, envie, corps). Les noms ne sont pas montrés dans la vue d'équipe.",
    "c'est un instantané : regarder la moyenne du groupe et sa tendance d'une semaine à l'autre, pas une réponse isolée.",
    {energie:["Peu d'énergie.","Qu’est-ce qui explique ta réponse cette semaine ?","Comparer avec les semaines précédentes."],pression:["Pression ressentie forte (10 = faible).","Qu’est-ce qui explique ta réponse cette semaine ?","Comparer avec les semaines précédentes."],confiance:["Confiance basse avant l'échéance.","Qu’est-ce qui explique ta réponse cette semaine ?","Comparer avec les semaines précédentes."],sommeil:["Nuits courtes ou agitées.","Qu’est-ce qui explique ta réponse cette semaine ?","Comparer avec les semaines précédentes."],envie:["Peu d'envie d'y aller.","Qu’est-ce qui explique ta réponse cette semaine ?","Comparer avec les semaines précédentes."],corps:["Douleur ou gêne physique.","Qu’est-ce qui explique ta réponse cette semaine ?","Douleur qui revient : kiné ou médecin."]},
    ["Énergie, sommeil et envie bas chez plusieurs : charge collective à revoir avec le staff."],
    "douleur répétée : kiné ou médecin.","chaque semaine ou avant chaque échéance.");
  TM_GUIDES.poulsathlete=G("le pouls de la semaine de l'athlète : 6 affirmations d'une question chacune (énergie, pression, confiance, sommeil, envie, corps).",
    "lire la tendance sur plusieurs semaines ; une baisse simultanée de l'énergie, du sommeil et de l'envie mérite un échange.",
    {energie:["Peu d'énergie.","Qu’est-ce qui explique ta réponse cette semaine ?","Comparer avec les semaines précédentes."],pression:["Pression ressentie forte (10 = faible).","Qu’est-ce qui explique ta réponse cette semaine ?","Comparer avec les semaines précédentes."],confiance:["Confiance basse.","Qu’est-ce qui explique ta réponse cette semaine ?","Comparer avec les semaines précédentes."],sommeil:["Sommeil perturbé.","Qu’est-ce qui explique ta réponse cette semaine ?","Comparer avec les semaines précédentes."],envie:["Envie qui baisse.","Qu’est-ce qui explique ta réponse cette semaine ?","Comparer avec les semaines précédentes."],corps:["Douleur ou gêne.","Qu’est-ce qui explique ta réponse cette semaine ?","Douleur qui revient : kiné ou médecin."]},
    ["Envie et énergie en baisse plusieurs semaines : fatigue, surcharge ou perte de sens à explorer."],
    "douleur répétée : kiné ou médecin ; humeur basse durable : orienter.","chaque semaine.");
  TM_GUIDES.expressathlete=G("le débrief express de l'athlète juste après un match ou une séance : 6 affirmations, 3 dimensions (moi pendant l'action, concentration et engagement, plaisir et suite).",
    "regarder la tendance sur plusieurs matchs, pas une passation seule.",
    {moi:["Calme et retour après l'erreur difficiles.","Quel moment t'a fait sortir de ton match ?","Routine de retour après l'erreur."],
     foc:["Concentration ou engagement irréguliers.","À quel moment ton attention est-elle partie ?","Mot-clé de recentrage."],
     pla:["Peu de plaisir, pas d'idée précise de la suite.","Qu'est-ce qui t'a plu aujourd'hui ?","Un point à travailler noté."]},
    [],"","après chaque match ou séance importante.");
  TM_GUIDES.visioathlete=G("la préparation d'une séance à distance : l'état du moment et ce que l'athlète veut travailler.",
    "s'en servir comme point de départ de la visio, pas comme une mesure.",
    {etat:["Ne se sent pas bien en ce moment.","Qu'est-ce qui pèse cette semaine ?","Commencer la séance par ce point."]},
    [],"","avant chaque visio.");
  TM_GUIDES.poids=G("le rapport au poids de catégorie dans les sports de combat, en 20 affirmations et 5 dimensions : rapport au poids, méthodes de réduction (10 = peu utilisées), humeur pendant la réduction (10 = peu touchée), rapport à l'alimentation, récupération et soutien. Repérage seulement.",
    "les méthodes de réduction et le rapport à l'alimentation sont les deux points de vigilance ; ne jamais donner de conseil de poids ni de déshydratation.",
    {pds:["Pensée du poids envahissante, catégorie peu réaliste.","Que représente ton poids de catégorie pour toi ?","Discussion de la catégorie avec l'entraîneur et un professionnel de santé."],
     met:["Restriction forte, déshydratation, sauna, tenues chaudes.","Que fais-tu dans les jours avant la pesée ?","Orientation vers un médecin ou un diététicien du sport ; ne rien conseiller soi-même."],
     hum:["Irritabilité, tristesse, concentration difficile pendant la réduction.","Comment es-tu pendant la semaine de pesée ?","Préparer la semaine de pesée (sommeil, régulation) ; humeur très basse : orienter."],
     ali:["Perte de contrôle après la pesée, culpabilité après avoir mangé.","Comment se passe ton alimentation après la pesée ?","Signe à prendre au sérieux : orientation spécialisée."],
     rec:["Récupération mal connue, pression de l'entourage sur le poids.","Qui te met la pression sur ton poids ?","Plan de réalimentation validé par un professionnel ; cadre avec l'entourage."]},
    ["Méthodes extrêmes et rapport à l'alimentation bas : vigilance forte, orientation."],
    "perte de contrôle alimentaire, vomissements, restriction sévère, malaises : médecin, ne pas rester seul avec la situation.",
    "refaire à chaque préparation de combat.");
  TM_GUIDES.attention=G("les quatre styles d'attention (regarder autour, analyser et planifier, se centrer, agir sur une cible) et la capacité à passer de l'un à l'autre, en 20 affirmations. Inspiré du modèle des styles attentionnels.",
    "il n'y a pas de bon profil : chaque sport et chaque moment demandent un style. Regarder le style le plus bas au regard des exigences du sport, et surtout « Changer de focale ».",
    {le:["Voit mal ce qui se passe autour, peu d'options repérées.","Que regardes-tu avant d'agir ?","Exercices de balayage visuel, vidéo."],
     li:["Peu d'analyse ou de plan dans le feu de l'action.","Que changes-tu après un temps mort ou une pause ?","Routine de bilan rapide pendant les arrêts de jeu."],
     ei:["Se recentre mal sur ses sensations et sa respiration.","Comment te prépares-tu juste avant l'action ?","Routine de préparation, imagerie."],
     ex:["Distrait par l'environnement au moment d'agir.","Sur quoi te centres-tu au moment du geste ?","Cible unique, mot-clé."],
     fx:["Passe mal d'un style à l'autre, reste bloqué après une erreur.","Que fais-tu juste après une erreur ?","Routine de recentrage : élargir puis resserrer."]},
    ["Centré sur soi fort et externe faible : risque de jouer à l'intérieur de sa tête."],
    "","refaire après un cycle de travail de 6 à 8 semaines.");
  TM_GUIDES.bilanleviers=G("ce que l'athlète a tenu de sa préparation pendant le match : cinq notes (objectif, points clés, laisser agir, s'accrocher, mantra), puis ce qu'il retient.",
    "se lit avec « Mes 5 leviers » rempli avant le match : le levier qui n'a pas tenu est celui à retravailler.",
    {l1:["Objectif oublié en cours de match.","À quel moment l'as-tu perdu de vue ?","Objectif plus simple, rappel à la mi-temps."],
     l2:["Points clés non utilisés dans les moments tendus.","Lesquels t'ont manqué ?","Les réduire à deux, les répéter en imagerie."],
     l3:["N'a pas réussi à laisser partir ce qu'il voulait lâcher.","Qu'est-ce qui est revenu ?","Geste de lâcher-prise travaillé à l'entraînement."],
     l4:["A flanché sur son point habituel.","Que s'est-il passé juste avant ?","Si… alors… sur ce moment précis."],
     l5:["Mantra peu utile.","Le mantra est-il encore le bon ?","Le reformuler avec ses mots."]},
    [],"","après chaque match préparé avec les 5 leviers.");
  TM_GUIDES.organisation=G("l'organisation du temps et la charge de la semaine, en 20 affirmations et 4 dimensions : planifier et prioriser, tenir la charge (10 = charge supportable), limites et priorités, rythme et récupération.",
    "« Tenir la charge » bas avec « Limites » bas : la personne accepte plus qu'elle ne peut porter ; commencer par les limites.",
    {plan:["Pas de vue sur la semaine, urgences qui débordent.","Sais-tu dimanche soir ce qui t'attend ?","Planning de la semaine, trois priorités."],
     chg:["Emploi du temps qui déborde, retard permanent.","Qu'est-ce qui pourrait sortir de ta semaine ?","Alléger un engagement, découper."],
     lim:["Difficulté à dire non, sommeil sacrifié.","À quoi as-tu dit oui alors que tu voulais dire non ?","Protéger deux moments par semaine."],
     ryt:["Journées irrégulières, peu de récupération.","Où est ton temps de repos cette semaine ?","Heures fixes de lever et de coucher, temps sans obligation."]},
    ["Charge haute et récupération basse : risque de fatigue, croiser avec « Fatigue et surcharge »."],
    "fatigue intense durable, sommeil très perturbé : médecin.","refaire après 4 semaines d'organisation.");
  TM_GUIDES.phobie=G("une peur ou une phobie précise, en 20 affirmations et 4 dimensions : intensité de la peur, évitement, retentissement (10 = faibles) et maintien et ressources. Ce n'est pas un outil de diagnostic.",
    "l'évitement et le retentissement guident plus que l'intensité : une peur forte mais peu évitée gêne peu ; une peur modérée très évitée réduit la vie.",
    {peur:["Peur intense, réactions physiques fortes, anticipation.","Que se passe-t-il dans ton corps face à la situation ?","Psychoéducation sur la peur, respiration ; puis exposition graduée."],
     evit:["Évitement large, projets abandonnés.","Qu'as-tu cessé de faire à cause de cette peur ?","Hiérarchie des situations évitées, de 0 à 100."],
     ret:["Gêne dans la vie quotidienne ou le sport, honte.","Qu'est-ce que cette peur t'empêche de faire ?","Objectif de vie concret pour motiver l'exposition."],
     mai:["Besoin d'objets ou de rituels rassurants, vigilance permanente.","Que fais-tu pour te rassurer ?","Réduire progressivement les comportements de sécurité."]},
    ["Peur haute, évitement bas : la personne affronte déjà ; consolider.","Évitement et comportements de sécurité forts : exposition graduée prioritaire."],
    "attaques de panique fréquentes, retentissement majeur, idées noires : médecin, cadre clinique.","refaire après l'exposition, puis à 3 mois.");
  TM_GUIDES.habitude=G("le rapport à une habitude difficile à tenir (produit, écrans, jeux, achats, nourriture), en 17 affirmations et 4 dimensions : envie (10 = faible), contrôle, conséquences (10 = faibles), ressources et projet. Repérage, pas un diagnostic d'addiction.",
    "le contrôle et les conséquences disent la gravité ; les ressources disent par où commencer. Pour l'alcool, le tabac ou le cannabis, compléter par AUDIT, Fagerström ou CAST.",
    {envie:["Envies fortes et fréquentes, déclencheurs automatiques.","Dans quelles situations l'envie monte-t-elle ?","Carnet des envies : déclencheur, intensité, ce qui a aidé."],
     cont:["Fait plus que prévu, échecs de réduction.","Qu'est-ce qui se passe quand tu essaies de réduire ?","Objectifs de réduction réalistes, plan pour les moments à risque."],
     cons:["Coût en temps, argent, santé, relations.","Que te coûte cette habitude aujourd'hui ?","Balance décisionnelle, valeurs."],
     res:["Peu de soutien, peu d'expériences de réussite.","Quand as-tu déjà tenu sans cette habitude ?","S'appuyer sur ces périodes, une personne ressource."]},
    ["Envie forte, contrôle bas, conséquences fortes : orientation addictologique à proposer."],
    "dépendance physique possible (alcool, médicaments), sevrage brutal dangereux : médecin avant tout arrêt ; jeux d'argent avec dettes : Joueurs Info Service.","refaire après 6 à 8 semaines.");
  TM_GUIDES.anxcab=G("ce qui domine dans l'anxiété, en 18 affirmations et 4 dimensions (10 = faible) : sensations et panique, inquiétude, regard des autres, évitement et sécurité. Repérage, pas un diagnostic ; GAD-7 reste la mesure de référence.",
    "la dimension la plus basse oriente le travail : panique, inquiétude généralisée ou anxiété sociale ne se travaillent pas de la même façon ; l'évitement dit l'ampleur du retentissement.",
    {pan:["Sensations fortes, peur qu'elles soient graves, crises de panique.","Que crains-tu quand ton cœur s'emballe ?","Psychoéducation sur la panique, exposition aux sensations ; bilan médical si non fait."],
     inq:["Soucis multiples qui tournent en boucle.","Que se passerait-il si tu arrêtais de t'inquiéter ?","Temps d'inquiétude programmé, tolérance à l'incertitude."],
     soc:["Peur du jugement, prise de parole redoutée.","Que crains-tu que les autres pensent ?","Expériences comportementales, attention tournée vers l'extérieur."],
     evit:["Lieux et situations évités, besoin d'un objet ou d'une personne rassurante.","Qu'as-tu arrêté de faire ?","Hiérarchie d'exposition, réduction des comportements de sécurité."]},
    ["Panique et évitement des lieux bas : piste d'agoraphobie à explorer.","Inquiétude basse seule : piste d'anxiété généralisée, croiser avec GAD-7."],
    "crises fréquentes, idées noires, consommation pour se calmer : médecin, PHQ-9 et GAD-7.","refaire après 6 à 8 semaines.");
  TM_GUIDES.deuil=G("la façon de traverser un deuil ou une séparation, en 18 affirmations et 4 dimensions : manque et émotions, évitement et déni, culpabilité et colère (10 = faibles), reprise de vie et soutien. Repérage, pas un diagnostic.",
    "le deuil n'a pas de calendrier : lire l'évolution plus que le niveau ; s'inquiéter d'une reprise de vie qui ne vient pas après plusieurs mois ou d'une culpabilité envahissante.",
    {man:["Manque très présent, vagues d'émotion, pensées en boucle.","Quand le manque est-il le plus fort ?","Accueillir, rituels de souvenir, moments choisis pour y penser."],
     evit:["Évite d'en parler, d'y penser, des lieux ; difficulté à y croire.","Qu'est-ce que tu évites le plus ?","Approche progressive des souvenirs, au rythme de la personne."],
     cul:["Reproches à soi, colère, culpabilité de continuer à vivre.","Que te reproches-tu ?","Lettre non envoyée, recadrage de la responsabilité."],
     vie:["Peu de moments de calme, sommeil et appétit touchés, isolement.","Avec qui peux-tu parler de la personne ?","Soutien, petites activités qui comptent."]},
    ["Manque intense et reprise de vie basse après de nombreux mois : piste de deuil prolongé à explorer cliniquement."],
    "idées de rejoindre la personne disparue, idées suicidaires : 3114, médecin ; humeur très basse durable : PHQ-9.","refaire tous les 1 à 2 mois.");
  TM_GUIDES.couple=G("une relation de couple ou de famille du point de vue d'une seule personne, en 18 affirmations et 4 dimensions : communication, soutien et intimité, conflits et tensions (10 = faibles), projet et équilibre.",
    "une seule voix : ne pas conclure sur l'autre personne. Les conflits répétés avec mépris ou rabaissement sont le signal le plus important.",
    {com:["Discussions qui tournent à la dispute, difficulté à dire ce qu'on ressent.","Comment se passe une discussion difficile chez vous ?","Parler en « je », temps de parole réservé."],
     lien:["Peu de soutien, solitude dans la relation.","Quand vous êtes-vous sentis proches dernièrement ?","Moments partagés programmés."],
     conf:["Conflits qui reviennent, reproches, mépris, sentiment d'être rabaissé.","Qu'est-ce qui se répète dans vos conflits ?","Repérer le cycle, pause avant l'escalade ; thérapie de couple si les deux le souhaitent."],
     proj:["Désaccords sur l'essentiel, répartition injuste, pas de place pour soi.","Qu'est-ce qui te paraît injuste ?","Mettre à plat la répartition, un temps pour soi."]},
    ["Conflits bas avec soutien bas et sentiment d'être rabaissé : vérifier la sécurité."],
    "peur de l'autre, violences, contrôle : 3919 (violences conjugales), sécurité d'abord, ne pas proposer de thérapie de couple.","refaire après 2 à 3 mois.");
  TM_GUIDES.transition=G("la façon de traverser un changement de vie (perte d'emploi, retraite, naissance, déménagement, maladie, séparation), en 16 affirmations et 4 dimensions : repères et perte (10 = faibles), sens et identité, ressources et soutien, projet et action.",
    "suivre l'ordre naturel : perte d'abord, puis sens, puis projet. Pousser vers le projet trop tôt quand la perte est encore vive bloque souvent.",
    {rep:["Repères disparus, sentiment d'être perdu, regret de l'avant.","Qu'est-ce qui te manque le plus de l'avant ?","Accueillir la perte, « Un mal pour un bien ? » sans forcer."],
     sens:["Ne sait plus qui il est, doute de sa valeur, se sent inutile.","Qu'est-ce qui reste vrai de toi, quoi qu'il arrive ?","Valeurs, rôles qui restent."],
     res:["Peu de soutien, sommeil et énergie négligés.","Sur qui peux-tu compter ?","Une personne ressource, hygiène de vie."],
     pro:["Pas d'idée de la suite, décisions évitées.","Quel petit pas cette semaine ?","Petits pas concrets, planning de la semaine."]},
    ["Repères et sens bas avec ressources basses : soutien d'abord."],
    "humeur très basse, perte d'intérêt durable, idées noires : médecin, PHQ-9, 3114.","refaire après 2 à 3 mois.");
  TM_GUIDES.douleur=G("la façon de vivre une douleur qui dure, en 16 affirmations et 4 dimensions : retentissement, pensées sur la douleur, peur du mouvement et évitement (10 = faibles), ressources et acceptation. Ne remplace pas le bilan médical.",
    "les pensées sur la douleur et la peur du mouvement entretiennent souvent le retentissement : ce sont elles qu'on travaille, en lien avec le médecin.",
    {ret:["Activités, sommeil et humeur touchés.","Qu'est-ce que la douleur t'empêche de faire ?","Reprendre une activité qui compte, à petite dose."],
     cat:["Pensée envahie, sentiment que ça ne s'arrêtera jamais, crainte de quelque chose de grave.","Que te dis-tu quand la douleur monte ?","Repérer et nuancer les pensées catastrophes ; informer avec le médecin."],
     peur:["Évite des mouvements, s'arrête dès la douleur, alterne excès et repos forcé.","Quels mouvements évites-tu ?","Rythme régulier (dosage de l'activité), reprise graduée validée par le médecin ou le kiné."],
     res:["Peu de moyens de supporter la douleur, difficulté à se détendre.","Qu'est-ce qui t'aide, même un peu ?","Relaxation, hypnose, respiration, activités qui comptent malgré la douleur."]},
    ["Pensées catastrophes et peur du mouvement basses : cercle peur-évitement à travailler."],
    "douleur nouvelle, aggravation, signes généraux : médecin ; humeur très basse : PHQ-9.","refaire après 6 à 8 semaines.");
  TM_GUIDES.obsessions=G("des pensées envahissantes et des rituels (vérifier, laver, ranger, se rassurer), en 18 affirmations et 4 dimensions : pensées envahissantes, rituels et vérifications, évitement (10 = faibles), retentissement et lucidité. Repérage, pas un diagnostic.",
    "le temps passé (plus d'une heure par jour) et le retentissement orientent vers une prise en charge spécialisée ; la participation des proches aux rituels entretient le trouble.",
    {obs:["Pensées, images ou doutes qui s'imposent, intolérance au doute.","Quelle pensée revient le plus ?","Psychoéducation : une pensée n'est pas un acte ; tolérance à l'incertitude."],
     rit:["Vérifications, lavages, comptages répétés.","Que se passe-t-il si tu ne vérifies pas ?","Exposition avec prévention de la réponse, en cadre clinique."],
     evit:["Évitement de lieux, d'objets, participation des proches.","Qu'est-ce que tes proches font pour toi à cause de ces pensées ?","Réduire progressivement la participation des proches, avec eux."],
     ret:["Plus d'une heure par jour, retards, épuisement.","Combien de temps cela te prend-il par jour ?","Orientation vers une prise en charge spécialisée si le temps est important."]},
    ["Rituels hauts et lucidité basse : évaluation clinique approfondie."],
    "retentissement majeur, humeur très basse, idées noires : médecin, psychiatre.","refaire après 8 à 12 semaines.");
  TM_GUIDES.soutien=G("le soutien dont dispose l'athlète, en 20 affirmations et 4 dimensions : famille et proches, coéquipiers et amis, encadrement, demander et recevoir de l'aide.",
    "un soutien présent mais peu demandé (« Demander » bas) est fréquent : la ressource existe, la difficulté est d'y aller.",
    {fam:["Peu de proches à qui parler, pression plutôt qu'encouragement.","À qui parles-tu de ce que tu vis ?","Identifier une personne ressource ; travail avec les parents si mineur."],
     pairs:["Peu d'appui dans le groupe, peur d'être jugé.","Sur qui peux-tu compter dans ton groupe ?","Un binôme, un rôle dans le groupe."],
     staff:["Difficile de parler à l'entraîneur.","Qu'est-ce qui t'empêche d'aller voir ton entraîneur ?","Préparer un échange, interlocuteur identifié."],
     dem:["Difficulté à demander ou à accepter l'aide.","Que penses-tu que les autres penseraient si tu demandais de l'aide ?","Une demande concrète cette semaine."]},
    ["Soutien bas partout : isolement, priorité."],
    "isolement avec humeur basse, harcèlement dans le groupe : orienter, protéger.","refaire après 2 à 3 mois.");
  TM_GUIDES.pressionclub=G("la pression ressentie de la part de l'encadrement et du club, en 21 affirmations et 4 dimensions : clarté des attentes, enjeu et place, climat et façon de parler, liberté de parole et de choix. Perception de l'athlète, aucun jugement sur le club.",
    "« Liberté de parole » basse avec « Climat » bas est le profil le plus préoccupant : l'athlète ne peut pas dire ce qui ne va pas.",
    {att:["Attentes floues ou changeantes, décisions non expliquées.","Que penses-tu qu'on attend de toi ?","Préparer une demande de clarification à l'entraîneur."],
     enj:["Place menacée au moindre faux pas, peur d'être écarté.","Que se passerait-il si tu faisais un mauvais match ?","Objectifs de processus, ce qui dépend de soi."],
     cli:["Pas de droit à l'erreur, critiques blessantes, humiliations.","Comment parle-t-on des erreurs dans ton club ?","Distinguer exigence et humiliation ; protéger l'athlète si besoin."],
     lib:["Peur de parler, pas de participation aux décisions, impossible de dire non.","Que n'oses-tu pas dire ?","Identifier un interlocuteur sûr."]},
    ["Climat et liberté bas : vérifier qu'il n'y a pas de maltraitance."],
    "humiliations, violences, harcèlement, mineur en danger : 119, signalement, ne pas rester seul.","refaire en milieu et en fin de saison.");
  TM_GUIDES.colere=G("la colère et la frustration en jeu, en 20 affirmations et 4 dimensions : ce qui la déclenche, ce qui se voit (10 = faibles), reprendre la main sur le moment, réparer et retrouver son jeu.",
    "la colère n'est pas le problème ; ce qu'on en fait l'est. Un athlète qui se met en colère mais reprend vite la main va bien.",
    {dec:["Se met en colère vite : injustice, action ratée, match qui échappe.","Quel est ton déclencheur le plus fréquent ?","Repérer ses déclencheurs, préparer sa réponse."],
     exp:["Colère visible : gestes, cris, mots regrettés, geste brusque.","Que voient les autres quand tu es en colère ?","Geste de remplacement, transformer en énergie dans l'effort."],
     rep:["Peu de moyens de redescendre sur le moment.","Qu'est-ce qui t'aide à redescendre en quelques secondes ?","Pause, respiration, mot-clé."],
     apr:["Agacement qui dure, rumination, difficulté à réparer.","Combien de temps restes-tu énervé ?","Routine d'après-match, s'excuser quand c'est nécessaire."]},
    ["Expression forte et reprise basse : risque de sanction ou de blessure d'un autre."],
    "geste violent envers quelqu'un, colère hors du sport qui inquiète : cadre clinique.","refaire après 6 à 8 semaines ; débrief express après les matchs.");
  TM_GUIDES.apresport=G("un tournant du parcours (changement de club, de catégorie, fin de carrière), en 20 affirmations et 4 dimensions : identité en dehors du sport, projet et préparation de la suite, soutien, vécu du changement.",
    "une identité très centrée sur le sport avec un projet flou annonce une transition difficile ; à anticiper avant le changement.",
    {ide:["Se définit surtout par le sport, peu d'autres centres d'intérêt.","Qui es-tu quand tu ne fais pas ton sport ?","Explorer les autres rôles et intérêts."],
     pro:["Pas d'idée de la suite, rien de préparé.","Que pourrais-tu commencer à préparer ce mois-ci ?","Un premier pas concret (formation, rencontre)."],
     sou:["Peu de personnes à qui parler du changement.","Qui t'écoute sur ce sujet ?","Garder des liens hors du milieu sportif."],
     viv:["Vécu comme une perte, pensées sur ce qu'on perd.","Que perds-tu, et que gagnes-tu ?","Accueillir la perte, puis chercher ce que le changement permet."]},
    ["Identité centrée sur le sport et projet bas : protocole « Transition de carrière sportive »."],
    "humeur basse durable, perte de sens : orienter.","refaire avant et 3 mois après le changement.");
  TM_GUIDES.pleineconscience=G("la présence au moment présent, en 15 affirmations et 3 dimensions : attention au présent, acceptation des émotions et pensées, présence et lien au corps. Formulation de l'appli, pas un outil validé.",
    "c'est une compétence qui s'entraîne : lire la progression d'une passation à l'autre.",
    {att:["Pilote automatique, esprit qui part ailleurs.","Quand es-tu vraiment là dans ta journée ?","Exercices courts d'attention (respiration, une activité en pleine conscience)."],
     aco:["Fuit les émotions désagréables, se juge pour ses pensées.","Que fais-tu quand une émotion désagréable arrive ?","Accueillir et nommer, sans chercher à chasser."],
     cor:["Déconnecté de son corps, peine à rester dans l'inconfort.","Où sens-tu le stress dans ton corps ?","Balayage corporel."]},
    [],"","refaire après 6 à 8 semaines de pratique.");
  TM_GUIDES.apsq=G("une tension psychologique ces 4 dernières semaines (APSQ, traduction de travail), en 10 affirmations et 3 dimensions (10 = peu de difficultés) : autorégulation, performance, moyens de faire face. Repère de dépistage, pas un diagnostic.",
    "regarder le total au regard du repère affiché, puis les deux questions de « Moyens de faire face » (alcool ou substances, prises de risque), toujours à reprendre en entretien.",
    {reg:["Difficulté avec les coéquipiers, à faire ce qu'il faut, motivation en baisse.","Qu'est-ce qui a changé ces dernières semaines ?","Entretien ; croiser avec sommeil et fatigue."],
     perf:["Inquiétudes sur la blessure ou la performance, entraînements stressants, pression de la sélection.","Qu'est-ce qui pèse le plus en ce moment ?","Travail sur la pression ; ajuster la charge avec le staff."],
     fac:["Alcool ou substances pour se détendre, prises de risque.","Que fais-tu pour décompresser ?","Entretien ; AUDIT ou CAST si besoin ; orientation."]},
    ["Total au-dessus du repère : entretien approfondi, orientation si besoin."],
    "humeur très basse, idées noires : 3114, médecin ; consommation à risque : orientation.","toutes les 4 à 8 semaines en période de charge.");
  TM_GUIDES.bmss=G("la force mentale de l'athlète ce dernier mois (BMSS, traduction de travail, prépublication), en 6 affirmations et 2 dimensions : faire face à l'échec, faire face aux obstacles.",
    "outil court : utile en suivi ; pour un profil détaillé, préférer « Force mentale » ou le « Profil des habiletés ».",
    {ech:["Se remet lentement des échecs.","Que fais-tu dans les heures qui suivent un échec ?","Routine d'après-échec, preuves de rebond."],
     obs:["Abandonne quand la motivation manque ou que les obstacles s'accumulent.","Qu'est-ce qui te fait lâcher ?","Objectifs de processus, si… alors… pour les moments difficiles."]},
    [],"","toutes les 4 à 8 semaines.");
  TM_GUIDES.notreseance=G("le retour de la personne juste après une séance : trois notes de 0 à 10 (travail sur ce qui comptait, façon de travailler, écoute et respect).",
    "un 7 ou moins mérite une question à la séance suivante ; regarder la tendance sur plusieurs séances.",
    {sea:["La séance n'a pas porté sur ce qui comptait, la méthode n'a pas convenu ou l'écoute a manqué.","Qu'est-ce qui aurait rendu la séance plus utile pour toi ?","Ajuster l'objectif ou la méthode dès la séance suivante."]},
    [],"","après chaque séance.");
  TM_GUIDES.audit=G("la consommation d'alcool sur l'année écoulée (AUDIT, traduction de travail), score sur 40, en 3 dimensions : consommation, signes de dépendance, conséquences (10 = faibles). Repérage, pas un diagnostic.",
    "lire d'abord le total et sa zone (0-7 faible risque, 8-15 consommation à risque, 16-19 consommation nocive, 20 et plus dépendance possible), puis les signes de dépendance : un score élevé à ces trois questions compte même si le total est modéré.",
    {cons:["Consommation fréquente ou importante, épisodes de 6 verres ou plus.","Comment se passe une soirée type ?","Conseil bref, objectifs de réduction."],
     dep:["Difficulté à s'arrêter, besoin de boire le matin, obligations négligées.","Que se passe-t-il quand tu essaies de t'arrêter ?","Évaluation médicale ; ne pas arrêter brutalement sans avis médical."],
     cq:["Culpabilité, trous de mémoire, blessures, inquiétude des proches.","Qu'est-ce que tes proches t'ont déjà dit ?","Balance décisionnelle ; orientation."]},
    ["Total de 20 ou plus : évaluation par un médecin ou une consultation d'addictologie."],
    "boire le matin, tremblements, sevrage : avis médical avant tout arrêt (risque de sevrage grave) ; Alcool Info Service 0 980 980 930.","refaire après 3 à 6 mois.");
  TM_GUIDES.pcl5=G("les réactions après une expérience très stressante au cours du dernier mois (PCL-5, traduction de travail), score sur 80, en 4 dimensions (10 = faibles) : intrusions, évitement, pensées et humeur négatives, activation et réactivité. À passer en séance. Repérage, pas un diagnostic.",
    "un total entre 31 et 33 ou plus correspond au repère de la littérature pour un trouble de stress post-traumatique probable ; la confirmation passe par un entretien clinique. Regarder aussi la répartition entre les quatre groupes de symptômes.",
    {B:["Souvenirs, rêves, reviviscences, réactions fortes aux rappels.","Qu'est-ce qui déclenche les souvenirs ?","Stabilisation d'abord (sécurité, ressources), puis travail sur le souvenir (EMDR, TCC centrée sur le trauma)."],
     C:["Évite souvenirs, pensées, personnes ou lieux.","Qu'évites-tu depuis cet événement ?","Exposition graduée en cadre clinique, après stabilisation."],
     D:["Croyances négatives, culpabilité, émotions négatives, détachement.","Que te dis-tu sur toi depuis cet événement ?","Travail sur les croyances et la culpabilité."],
     E:["Irritabilité, prises de risque, hypervigilance, sommeil et concentration touchés.","Comment est ton sommeil ?","Régulation, sommeil, sécurité."]},
    ["Intrusions et évitement hauts : priorité à la stabilisation avant tout travail sur le souvenir."],
    "idées suicidaires : 3114 ; danger actuel (violences en cours) : sécurité d'abord ; dissociation importante : prudence, cadre spécialisé.","refaire après 6 à 8 semaines de travail.");
  TM_GUIDES.identitecoach=G("l'identité du coach, en 30 affirmations et 6 dimensions : clarté du rôle et de la posture, valeurs et cohérence, singularité, reconnaissance et regard des autres, construction et évolution, motivations à coacher.",
    "chez un coach qui sort de certification, la singularité et la clarté du rôle sont souvent basses : c'est attendu, c'est le chantier. Une motivation centrée sur « sauver » les autres est à explorer avec tact.",
    {cla:["Ne sait pas dire ce qu'il apporte, posture qui change selon la personne.","Comment présenterais-tu ton métier en une phrase ?","Écrire sa phrase de positionnement."],
     val:["Valeurs floues, situations acceptées à contrecœur.","Quelle situation récente t'a mis mal à l'aise ?","Lister trois valeurs et une limite pour chacune."],
     spe:["Reprend le style des autres sans se l'approprier.","Qu'est-ce que ton parcours apporte à ta façon d'accompagner ?","Récit de parcours, ce qui le distingue."],
     rec:["Besoin d'approbation, comparaison avec les autres coachs.","De quel regard as-tu besoin pour te sentir légitime ?","Croiser avec « Légitimité et confiance de coach »."],
     evo:["Identité encore donnée par la formation ou les autres.","Quel coach veux-tu devenir dans deux ans ?","Plan de développement personnel."],
     mot:["Motivation centrée sur réparer ou sauver.","Qu'est-ce qui te pousse à accompagner ?","Explorer avec tact ; vigilance sur l'implication personnelle."]},
    ["Reconnaissance basse et motivation de sauver : risque d'épuisement et de frontières floues."],
    "","refaire après 6 mois de pratique.");
  TM_GUIDES.legitimecoach=G("la légitimité du coach, en 25 affirmations et 5 dimensions : sentiment d'imposteur (10 = faible), oser se positionner, rapport au doute et à l'erreur, confiance dans son efficacité, appuis et pairs.",
    "le sentiment d'imposteur est fréquent en début d'activité ; le signal est quand il empêche d'agir (tarifs, prospection, dire non).",
    {imp:["Pas à sa place, peur d'être démasqué, réussites attribuées à la chance.","Qu'est-ce qui te ferait te sentir légitime ?","Journal des réussites et de ce qui les a permises."],
     pos:["N'ose pas annoncer ses tarifs, dire non, se présenter.","Quelle situation de positionnement évites-tu ?","Jeu de rôle, phrase de présentation préparée."],
     dou:["Une erreur remet tout en cause.","Que te dis-tu après une séance difficile ?","Analyse de séance sans jugement : ce qui a marché, ce qui change."],
     eff:["Doute sur l'utilité de son accompagnement.","Quels retours concrets as-tu reçus ?","Recueillir des retours (Notre séance)."],
     app:["Personne à qui parler de ses difficultés.","À qui parles-tu de tes séances difficiles ?","Pairs, mentorat."]},
    ["Imposteur fort et appuis bas : isolement, priorité au soutien."],
    "","refaire après 3 à 6 mois.");
  TM_GUIDES.competencescoach=G("l'auto-évaluation des compétences du coach, en 40 affirmations et 8 domaines : écoute, questionnement, cadre, relation, outils, émotions, éthique, réflexivité.",
    "auto-évaluation : les domaines les plus hauts peuvent être surestimés en début de pratique ; choisir deux priorités, pas huit.",
    {eco:["Présence irrégulière, coupe la parole.","Qu'est-ce qui te fait décrocher en séance ?","Exercices d'écoute, enregistrement de séance avec accord."],
     que:["Questions fermées, peu de reformulation.","Quelle question a fait avancer ta dernière séance ?","Banque de questions ouvertes."],
     cad:["Contrat flou, objectifs peu précis.","Comment poses-tu ton cadre en première séance ?","Trame de contrat écrite."],
     rel:["Difficulté avec les résistances, rythme imposé.","Comment réagis-tu quand la personne résiste ?","Travail sur l'alliance."],
     out:["Outils plaqués, difficulté à s'en passer.","Pourquoi as-tu choisi cet outil ?","Choisir l'outil après l'objectif, oser l'écoute seule."],
     emo:["Déstabilisé par les émotions fortes.","Que ressens-tu quand la personne pleure ?","Croiser avec « Mes réactions en séance »."],
     eth:["Limites floues, orientation tardive.","Quand as-tu orienté vers un autre professionnel ?","Croiser avec « Cadre, éthique et limites »."],
     ref:["Peu de retours sur sa pratique, peu de formation.","Comment apprends-tu de tes séances ?","Débrief express après chaque séance."]},
    [],"","refaire après 6 mois.");
  TM_GUIDES.stylecoach=G("la posture de coaching, en 25 affirmations et 5 dimensions : neutralité, autonomie laissée à la personne, capacité à guider et cadrer, franchise et confrontation, rapport à l'échec de l'autre.",
    "un style équilibré combine autonomie haute et capacité à cadrer ; l'excès d'aide (donner la réponse) est fréquent en début de pratique.",
    {neu:["Juge les choix de la personne.","Quel choix d'une personne t'a dérangé ?","Repérer ses jugements, les poser comme hypothèses."],
     aut:["Donne vite la réponse, a besoin que la personne progresse.","Que se passe-t-il quand tu laisses un silence ?","Tenir le silence, questions plutôt que réponses."],
     dir:["N'ose pas cadrer ni donner son avis.","Quand aurais-tu dû recadrer ?","Phrases de recadrage préparées."],
     con:["Évite la confrontation pour préserver la relation.","Qu'as-tu vu sans le dire ?","Feed-back direct et respectueux."],
     ech:["Vit l'échec de la personne comme le sien.","Comment vis-tu un accompagnement qui n'avance pas ?","Distinguer sa responsabilité de celle de la personne."]},
    ["Autonomie basse et échec vécu personnellement : besoin d'être utile à explorer."],
    "","refaire après 6 mois.");
  TM_GUIDES.reactionscoach=G("ce que le coach ressent en séance, en 25 affirmations et 5 dimensions : identification et frontières, irritation et agacement (10 = faible), évitement des sujets difficiles (10 = faible), implication personnelle, ressources après la séance.",
    "les réactions ne sont pas des fautes : ce sont des informations. Le signal est quand elles débordent sur la séance ou sur la vie du coach.",
    {ide:["Se reconnaît au point d'oublier la personne, confond ses besoins et les siens.","Quelle histoire a réveillé la tienne ?","En parler en mentorat ; travail personnel si besoin."],
     irr:["Agacement envers certaines personnes, culpabilité de le ressentir.","Qu'est-ce qui t'agace, et que te dit cet agacement ?","Utiliser l'agacement comme information."],
     evi:["Évite les sujets sensibles, repousse les annonces difficiles.","Quel sujet n'oses-tu pas aborder ?","Préparer la phrase d'ouverture, jeu de rôle."],
     imp:["Pense aux personnes hors séance, donne plus que prévu, peine à clôturer.","Pour qui donnes-tu plus que prévu ?","Rituel de clôture, limites de temps."],
     ret:["Vidé après les séances, personne à qui en parler.","Que fais-tu après une séance difficile ?","Rituel de décharge, mentorat."]},
    ["Implication forte et ressources basses : risque d'usure."],
    "attachement qui dépasse le cadre : en parler sans attendre.","refaire après 3 à 6 mois.");
  TM_GUIDES.cadrecoach=G("le cadre professionnel du coach, en 25 affirmations et 5 dimensions : contrat et confidentialité, limites de compétence et orientation, frontières relationnelles, dépendance et autonomie, tiers (parents, clubs, employeurs).",
    "« Limites de compétence » basse passe avant tout : savoir repérer et orienter.",
    {con:["Contrat flou, limites de la confidentialité non expliquées.","Que dis-tu de la confidentialité en première séance ?","Contrat écrit, phrase sur les limites de la confidentialité."],
     lim:["Accompagne au-delà de son champ, oriente tard.","Quels signes te feraient orienter vers un médecin ou un psychologue ?","Liste des signes, carnet d'adresses."],
     fro:["Accompagne des proches, accepte des demandes hors cadre.","Où places-tu la limite ?","Règles de frontières écrites."],
     dep:["Garde des personnes plus longtemps que nécessaire.","Comment prépares-tu la fin d'un accompagnement ?","Objectif d'autonomie dès le contrat."],
     tie:["Transmet des informations aux tiers, cède à leur pression.","Que réponds-tu à un parent qui veut savoir ?","Cadre écrit avec les tiers, accord de la personne."]},
    ["Limites et frontières basses : priorité, risque pour la personne accompagnée."],
    "danger pour une personne, mineur en danger : 119, orientation sans attendre.","refaire en début de chaque année.");
  TM_GUIDES.usurecoach=G("l'usure du coach, en 30 affirmations et 6 dimensions : épuisement, charge émotionnelle des séances, solitude professionnelle, charge de travail et équilibre économique (10 = faibles), satisfaction et sens, récupération.",
    "épuisement et charge émotionnelle bas avec récupération basse : risque d'épuisement professionnel ; le sens du métier est souvent la dernière dimension à baisser.",
    {epu:["Épuisé en fin de journée, plus rien à donner.","Depuis quand te sens-tu comme ça ?","Réduire la charge, voir un médecin si cela dure."],
     cha:["Histoires qui poursuivent, impuissance, moindre sensibilité.","Quelle situation te poursuit ?","En parler en mentorat, rituel de décharge."],
     sat:["Moins de satisfaction, sens qui s'effrite.","Qu'est-ce qui te faisait aimer ce métier ?","Revenir aux séances qui donnent du sens."],
     sol:["Travaille seul et cela pèse, pas de lieu pour déposer.","Où déposes-tu ce que tu traverses ?","Pairs, mentorat, groupe d'échange."],
     eco:["Trop de séances par peur de manquer, soirées et week-ends pris.","Combien de séances par semaine te conviendraient ?","Revoir le modèle économique (Projet professionnel)."],
     rec:["Sommeil insuffisant, peu de temps pour soi.","Qu'est-ce qui te ressource, et quand ?","Temps protégés."]},
    ["Épuisement, charge émotionnelle et solitude bas : priorité, ne pas rester seul."],
    "épuisement, envie d'arrêter, idées noires : médecin, 3114.","refaire après 3 mois.");
  TM_GUIDES.projetcoach=G("le projet professionnel du coach, en 30 affirmations et 5 dimensions : offre et public cible, visibilité et communication, modèle économique, développement et formation, vision et prochaines étapes. Pas de conseil financier ni juridique.",
    "commencer par l'offre : sans public cible clair, la visibilité et le modèle économique restent flous.",
    {off:["Offre floue, public non défini.","À qui s'adresse précisément ton accompagnement ?","Écrire son offre en trois lignes."],
     vis:["Peu visible, gêne à communiquer, pas de prescripteurs.","Comment les personnes te trouvent-elles aujourd'hui ?","Un canal, un rythme de communication, trois prescripteurs."],
     eco:["Charges et revenu nécessaire mal connus, dépendance à un seul client.","Quel revenu te faut-il par mois ?","Faire ses comptes ; un professionnel pour le juridique et le fiscal."],
     dev:["Formations choisies par habitude, pas d'accompagnement.","Quelle formation sert vraiment ton projet ?","Plan de formation sur deux ans."],
     pro:["Pas de vision à trois ans, pas d'étapes.","Où veux-tu être dans trois ans ?","Trois prochaines étapes datées."]},
    [],"","refaire tous les 6 mois.");
  TM_GUIDES.alliancecoach=G("l'accompagnement que reçoit le coach (l'alliance avec son accompagnateur), en 27 affirmations et 5 dimensions : objectifs partagés, méthode et déroulé, lien et confiance, sécurité pour exposer ses doutes, utilité et progrès.",
    "c'est un retour sur ton propre accompagnement : « Sécurité pour exposer ses doutes » basse est à prendre en premier, car sans elle le coach cache ce qui compte.",
    {obj:["Objectifs flous ou non partagés.","Que viens-tu chercher dans cet accompagnement ?","Reprendre les objectifs ensemble."],
     tac:["Méthode peu claire, temps mal utilisé.","Qu'est-ce qui t'aiderait à mieux préparer les séances ?","Ajuster le déroulé."],
     lie:["Ne se sent pas compris ou respecté.","Qu'est-ce qui t'a manqué dans nos échanges ?","En parler ouvertement."],
     sec:["Peur d'être jugé, cache des choses.","Qu'est-ce qui est difficile à dire ici ?","Rappeler le cadre, accueillir l'erreur."],
     uti:["Peu de progrès ressenti.","Qu'est-ce qui a changé dans ta pratique ?","Rendre les progrès visibles, ajuster."]},
    [],"","tous les 3 à 6 mois.");
  TM_GUIDES.expresscoach=G("le débrief express du coach juste après une séance : 6 affirmations, 3 dimensions (cadre et présence, place laissée à la personne, outil et suite).",
    "lire la tendance sur plusieurs séances ; une dimension qui baisse plusieurs fois est un sujet de mentorat.",
    {moi:["Cadre ou présence difficiles à tenir.","Qu'est-ce qui t'a fait sortir de ton cadre ?","Reprendre avec « Mes réactions en séance »."],
     cli:["Peu de place laissée à la personne.","À quel moment as-tu donné la réponse ?","Tenir le silence, une question de plus."],
     sea:["Outil mal choisi, suite floue.","Qu'est-ce que tu reprends à la prochaine séance ?","Choisir l'outil après l'objectif."]},
    [],"","après chaque séance.");
