  /* =====================================================================
     PROTOCOLES (tous espaces, pensé pour le cabinet) : suites de phases guidées, à côté des parcours (les parcours restent des suites de tests).
     Demandé par Darius le 2026-10-24 : nombre de séances MODULABLE (jamais le même selon les personnes) mais avec un MINIMUM et un ÉCART MINIMAL entre séances pour ne pas aller trop vite et
     préserver la consolidation. L'appli propose, ne bloque jamais : avertissement (confirmation) si le minimum de séances, l'écart conseillé ou les critères ne sont pas atteints.
     Définition (PROTOS) : suite (5.12.130, [[id, libellé]] = protocoles proposés à la clôture), id, hidden (4.27 : gardé pour les suivis commencés, absent de la liste), titre, but, min (séances minimum), vigilance[], siFume[], ecartsHab[] (écarts avec les habitudes du praticien) et sources[[texte,niveau]] (facultatifs), phases [{titre, opt, ecart (jours conseillés depuis la séance précédente), objectif, tests[], outils[], entre, prat (côté praticien), duree, reprise[], obtenir[], observer[], deroule[[titre,texte]], bascule[], criteres[]}].
     Tabac standard (2.100) : protocole de référence construit de A à Z à partir de sources publiées (demande du 24/10/2026 : protocoles standards que Darius suit, modifie ou écarte, pour sortir de ses automatismes). Tabac de Darius : structure tirée du tableau de bord du praticien (séances 0 à 4 + suivi M6 / M12) ; fiches de séance 0 à 4 intégrées (2.97), anonymisées ; déroulé complet vérifié (2.99).
     Une phase peut être refaite autant de fois que nécessaire (plusieurs séances enregistrées dans la même phase). Trames de départ, niveau « À tester », À VALIDER par Darius
     (contenu clinique : séances, consignes, scripts d'hypnose à fournir par lui). Aucun diagnostic.
     Données : store.__proto = entrées { id, k:'i' instance, proto, phase, seances:[{date,phase,note}], crit:{<phase>:[bool]}, statut:'cours'|'fini', at, upd, deleted? }, fusionnées par id,
     jamais envoyées à l'IA. Les outils s'ouvrent par-dessus l'écran (arretOpen, carnetsOpen, imgOpen, emdrOpen, expoOpen).
     ===================================================================== */
  (function(){
    var ov=null,view='list',sel='',msg='',cpick=false;
    var TOOLS={arret:['Arrêt et addictions','arretOpen'],carnets:['Carnets de suivi','carnetsOpen'],img:['Imagerie et visualisation','imgOpen'],emdr:['Stimulation EMDR','emdrOpen'],expo:['Exposition (peurs)','expoOpen'],respi:['Respiration guidée','respiOpen'],plan:['Planning de la semaine','planOpen']};
    var PROTOS=[
      {id:'tabacstd',theme:'Addictions : arrêt du tabac',titre:'Arrêt du tabac, protocole standard',min:4,
        but:"Protocole de référence construit à partir des données publiées (accompagnement comportemental et motivationnel structuré, traitement médicamenteux orienté vers le médecin, suivi à dates fixes). Au moins quatre contacts, plus si besoin ; l'hypnose et l'EMDR sont des compléments facultatifs.",
        ecartsHab:["Tu pars de la motivation et de la balance décisionnelle avant tout travail sur les rituels, et tu mesures (Fagerström, CO) avant d'agir.","Une date d'arrêt est fixée avant la fin de la préparation, avec les traitements en place avant le jour J ; tu ne la laisses pas ouverte.","Le traitement médicamenteux est discuté d'emblée avec la personne et un prescripteur ; tu ne l'écartes pas parce que la dépendance semble faible sans l'avoir mesurée.","Les contacts après l'arrêt sont planifiés à dates fixes (J2 à J7, J14, M1, M3, M6, M12), pas seulement des messages libres.","L'hypnose et l'EMDR passent en complément ciblé (envie forte sur un déclencheur précis), pas au cœur du protocole.","Chaque séance se termine par un critère observable (mesure, plan écrit), pas seulement une impression."],
        sources:[["Arrêt brutal ou progressif : aucune différence à long terme dans la revue Cochrane de Lindson 2019 (22 essais, 9 219 personnes) ; les recommandations privilégient l'arrêt brutal. Si la personne refuse l'arrêt brutal, une réduction avec une date d'arrêt fixée d'avance est défendable.","Solide"],["Hypnothérapie pour arrêter de fumer : preuve faible à très faible, pas supérieure au soutien comportemental ni aux médicaments (Cochrane 2019, 14 études, 1 926 personnes). Au mieux un effet modeste en complément.","Plausible"],["Recommandations HAS (document de 2006 lu ; recommandation de 2014 non consultable ici, à relire) : substituts nicotiniques en première intention, association possible si dépendance forte ou sous-dosage, TCC et conseil individuel recommandés, hypnose et acupuncture non recommandées, réévaluation à 1 à 2 semaines, suivi prolongé, rechercher anxiété, dépression et co-consommations.","Solide"],["Substituts nicotiniques combinés (patch + forme orale) plus efficaces qu'un seul substitut ; varénicline au moins aussi efficace que les substituts combinés ; soutien comportemental multi-séances qui augmente les chances d'arrêt. Reprise de mémoire de la littérature Cochrane, non vérifiée ici : à vérifier.","À tester"]],
        vigilance:["Tu n'es pas prescripteur : traitement, doses et contre-indications relèvent du médecin, de la sage-femme, de l'infirmier ou du pharmacien. Orienter, ne pas conseiller de dose.","Grossesse, allaitement, maladie cardiaque, épilepsie, troubles psychiatriques : avis médical avant tout médicament.","Dépression, anxiété, alcool, cannabis : les repérer en début de suivi (PHQ-9, AUDIT) ; l'arrêt peut démasquer ou aggraver une humeur basse.","Humeur très basse ou idées suicidaires pendant l'arrêt : voir avec la personne et le médecin ; 3114.","Prise de poids et irritabilité : en parler d'avance, ne pas laisser la personne les découvrir seule.","Cigarette électronique ou autre produit : à discuter ouvertement, sans jugement, avec un prescripteur."],
        siFume:["Un écart n'est pas une rechute. Dédramatiser sans minimiser, noter où et quand, continuer le traitement et le plan, ne pas repousser la date.","Analyse en chaîne de l'écart : situation, émotion, pensée, décision. Fixer une réponse écrite pour la prochaine fois.","Reprise régulière : ne pas chercher un coupable. Réévaluer la motivation et la confiance, ajuster le traitement avec le médecin, fixer une nouvelle date ; une nouvelle tentative fait partie du parcours habituel."],
        phases:[
          {titre:'Contact 1 : évaluer et motiver',ecart:0,duree:'1 h',objectif:"Mesurer la dépendance, la motivation et la confiance, repérer les comorbidités, décider de la date d'arrêt et orienter vers un prescripteur.",
            reprise:[],
            obtenir:["Fagerström, nombre de cigarettes, première cigarette du matin ; CO expiré si disponible.","Importance et confiance (0 à 10) avec ses mots, balance décisionnelle.","Humeur, anxiété et alcool repérés ; traitements en cours.","Une date d'arrêt choisie par la personne (dans les 2 à 3 semaines)."],
            observer:["Ambivalence : ce qui retient, ce qui pousse.","Soutien ou frein de l'entourage fumeur.","Tentatives passées : ce qui a tenu, ce qui a craqué."],
            deroule:[["Substitut","Substitut nicotinique : en parler avec son médecin."],["Cadre","Nombre de contacts non figé (au moins quatre), disponibilité entre les séances."],["Évaluation","Fagerström, CO, humeur et alcool, tentatives passées."],["Motivation","Entretien motivationnel : importance et confiance, balance décisionnelle, pas de persuasion."],["Date","Fixer la date d'arrêt ; expliquer le rôle des traitements et orienter vers un prescripteur avant le jour J."]],
            tests:['fagerstrom','importconf','phq9','audit'],outils:['arret','carnets'],
            entre:"Voir un prescripteur (médecin, pharmacien, tabacologue) si dépendance moyenne ou forte, ou si traitement souhaité. Noter chaque cigarette, l'heure, la situation et l'envie. Carnet des envies entre les séances : moment, intensité de 0 à 10, ce que j'ai fait.",
            prat:"Compte rendu au prescripteur avec l'accord de la personne. Préparer le contact 2.",
            bascule:["Peu motivée : rester sur l'ambivalence, ne pas fixer de date, proposer un nouveau rendez-vous.","Dépression ou alcool importants : traiter ou orienter d'abord ; l'arrêt peut attendre.","Pas de dépendance physique mais forte habitude : même protocole, l'accent passe sur les situations."],
            criteres:["Dépendance mesurée","Importance et confiance notées","Humeur et alcool repérés","Date d'arrêt choisie","Orientation vers un prescripteur proposée"]},
          {titre:'Contact 2 : préparer le jour J',ecart:10,duree:'1 h',objectif:"À partir du carnet, comprendre à quoi sert chaque cigarette et préparer une réponse écrite aux situations à risque, avant la date d'arrêt.",
            reprise:["Carnet des cigarettes.","Rendez-vous avec le prescripteur et traitement choisi.","Importance et confiance (0 à 10)."],
            obtenir:["Les cigarettes classées : automatiques, de contexte, d'émotion, de besoin physique.","Pour les cinq situations les plus à risque, une réponse écrite (éviter, remplacer, retarder, respirer).","L'entourage informé ; cendriers et paquets enlevés la veille.","Traitement en place avant la date, si prescrit."],
            observer:["Confiance qui monte ou non.","Cigarette que la personne n'imagine pas pouvoir lâcher.","Alcool et café associés à la cigarette."],
            deroule:[["Carnet","Lecture des cigarettes : quand, avec qui, quelle émotion."],["Situations","Les cinq plus à risque, et la réponse choisie pour chacune."],["Envie","Une envie dure quelques minutes ; apprendre à la laisser passer, respiration, délai de 10 minutes."],["Jour J","Entourage, matériel, premier jour planifié."]],
            tests:[],outils:['arret','carnets','img'],
            entre:"Appliquer le plan dès aujourd'hui sur une situation facile. Préparer le matériel de la date d'arrêt.",
            prat:"Vérifier que le traitement est prévu. Message la veille du jour J.",
            bascule:["Confiance basse (moins de 5 sur 10) : travailler la confiance, repousser la date d'une semaine au plus.","Pas de prescripteur vu : relancer, ne pas attendre au-delà d'une semaine.","Carnet non rempli : le remplir ensemble sur la journée d'hier, sans reproche."],
            criteres:["Cigarettes classées","Réponse écrite aux situations à risque","Traitement en place ou choix assumé de s'en passer","Entourage informé"]},
          {titre:'Contact 3 : la première semaine',ecart:7,duree:'45 min à 1 h',objectif:"Réévaluer à une semaine de l'arrêt : manque, envies, traitement, écarts, et ajuster.",
            reprise:["Nombre de jours sans fumer, écarts éventuels.","Intensité du manque et des envies.","Tolérance du traitement."],
            obtenir:["Les écarts, s'il y en a, analysés en chaîne.","Le traitement ajusté avec le prescripteur si le manque est fort ou si le traitement est mal toléré.","Un plan pour les moments qui reviennent le plus."],
            observer:["Humeur, sommeil, irritabilité.","Fierté, privation, ou sentiment de perte.","Alcool ou café qui augmentent."],
            deroule:[["Bilan","Jours sans fumer, manque, envies, effets du traitement."],["Écart ou envie forte","Analyse en chaîne : situation, émotion, pensée, décision."],["Ajustement","Plan de la semaine suivante, contact prévu."]],
            tests:[],outils:['arret'],
            entre:"Continuer le traitement. Noter les envies fortes. Appeler dans les 24 à 48 heures en cas d'écart.",
            prat:"Contacts planifiés à J2 et J7 après l'arrêt. Informer le prescripteur d'un effet indésirable.",
            bascule:["A refumé régulièrement : réévaluer la motivation, nouvelle date plutôt que forcer.","Humeur basse marquée : voir le médecin ; 3114 si idées suicidaires.","Aucun manque : bon signe, ne pas arrêter les contacts prévus."],
            criteres:["Écarts analysés","Traitement réévalué","Humeur repérée","Prochain contact fixé"]},
          {titre:'Contact 4 : prévenir la rechute',ecart:14,duree:'1 h',objectif:"Consolider autour de deux à quatre semaines et préparer les situations à risque à venir : repas, alcool, fêtes, stress, événements.",
            reprise:["Jours sans fumer.","Écarts depuis le dernier contact.","Situations encore difficiles."],
            obtenir:["Un plan anti-rechute écrit : signaux d'alerte, réponses, personnes à appeler.","Les prochaines dates à risque repérées.","La règle « pas une seule » comprise et formulée par la personne.","Dates de suivi fixées (M1, M3, M6, M12)."],
            observer:["La pensée « une seule ne me fera rien ».","Le lien entre stress, humeur et envie.","Le poids et le sommeil."],
            deroule:[["Bilan","Ce qui a changé : santé, souffle, argent, humeur."],["Situations à venir","Les trois prochaines situations à risque et la réponse choisie."],["Plan écrit","Signaux d'alerte, outils, personnes, conduite en cas d'écart."],["Suite","Contacts de suivi fixés."]],
            tests:['fagerstrom'],outils:['arret','img','emdr'],
            entre:"Garder le plan sur soi. Contact à un mois.",
            prat:"Planifier et envoyer les contacts à M1, M3, M6 et M12.",
            bascule:["Envies encore fortes : un contact de plus plutôt que clore.","Écart récent : revoir le plan avant de passer au suivi.","Événement de vie difficile à venir : le préparer d'abord."],
            criteres:["Plan anti-rechute écrit","Dates à risque préparées","Dates de suivi fixées"]},
          {titre:'Suivi à M1, M3, M6 et M12',opt:true,ecart:30,duree:'',objectif:"Contacts brefs à dates fixes ; réévaluer et traiter un écart sans attendre.",
            reprise:[],obtenir:["Statut tabagique à chaque date (jours sans fumer, écarts), avec la question « Avez-vous fumé, même une bouffée, depuis notre dernier échange ? »","À 3 et 6 mois : Fagerström refait.","Un ajustement du plan si une situation nouvelle apparaît."],observer:["Pensée de la cigarette « récompense » qui revient.","Nouvelle situation à risque."],deroule:[],bascule:["Écart ou reprise : contact rapide, analyse en chaîne, voir plus haut la conduite si la personne fume."],
            tests:['fagerstrom'],outils:['arret'],entre:"Rien de demandé ; garder le plan.",
            prat:"Message ou appel à M1, M3, M6, M12 ; noter le statut.",
            criteres:["M1 fait","M3 fait","M6 fait","M12 fait"]}]},
      {id:'tabac',theme:'Addictions : arrêt du tabac',titre:'Arrêt du tabac, approche de Darius',min:5,
        but:"Protocole d'arrêt du tabac en séances 0 à 4 (d'après ton tableau de bord : préparer, réduire, rituels, arrêt, identité de non-fumeur), puis suivi à 3, 6 et 12 mois. Séances espacées pour consolider ; tu peux en ajouter ou en refaire.",
        vigilance:["Grossesse ou allaitement : pas de substituts nicotiniques sans avis médical, et une dépendance physique faible ne les justifie pas.","Suivi psychologique en cours : clarifier avec la personne l'articulation entre les deux accompagnements.","Souvenir douloureux lié à la cigarette (deuil, drame) : ne pas s'en servir pour dégoûter du tabac.","Entourage fumeur ou arrêt à deux : pacte de transparence, l'arrêt de l'un ne doit pas dépendre de celui de l'autre ; le secret est le premier signe de rechute.","Ne pas montrer que l'enjeu est aussi le tien (« un échec pour moi ») : la personne risque de taire un écart.","Nausées, fatigue ou autres symptômes attribués au tabac : suggérer d'en parler au médecin."],
        siFume:["Pendant la réduction : une cigarette hors plan n'est pas un échec. Elle se dit, on regarde ce qui s'est passé juste avant, et le plan continue.","Après l'arrêt, un écart : le danger est le raisonnement « j'ai fumé, donc j'ai échoué, donc autant reprendre » et le « mode descendant » (deux cigarettes le premier jour, puis une, puis une). Dédramatiser sans minimiser, appel dans les 24 à 48 heures, analyse en chaîne (situation, émotion, pensée, décision), cibler ce déclencheur en hypnose ou en EMDR, jeter les cigarettes restantes.","Après l'arrêt, une rechute : ne pas rejouer le rituel des trois à l'identique ; s'en servir comme d'une question (« que s'est-il passé ? »). Réévaluer la motivation, fixer une nouvelle date ou suspendre en laissant la porte ouverte."],
        phases:[
          {titre:'Séance 0 : poser le cadre',ecart:0,duree:'1 h 15 à 1 h 30',objectif:"Motif, histoire du tabac, test de dépendance, cigarettes réflexes, rituel des trois et première hypnose. Pas de date d'arrêt imposée si la personne préfère un arrêt progressif.",
            reprise:[],
            obtenir:["Score de dépendance et nombre de cigarettes par jour.","Ses raisons d'arrêter, avec ses mots.","Les moments réflexes (café du matin, après le repas, soir, avant de dormir, pause récompense au travail).","Cadre posé : nombre de séances non figé (au moins trois), messages, appels possibles hors facturation."],
            observer:["La décision prise en fin d'hypnose (à recueillir avant de clore).","Le rôle du couple et de l'entourage (reprises en cachette, conjoint qui veut arrêter aussi).","Un souvenir ou un événement lié à la première cigarette ou à une rechute."],
            deroule:[["Motif","Pourquoi arrêter maintenant, cycles de réduction et de reprise passés."],["Histoire","Première cigarette, arrêts précédents, rechutes et ce qui les a déclenchées."],["Test","Test de dépendance, posé à l'oral ou sur l'appli ; attention à l'ordre des questions."],["Réflexes","Les quatre ou cinq moments de la journée, et le rôle de la cigarette (décharge, récompense, lien)."],["Rituel des trois","Ne pas le rejouer à l'identique si la réponse reste hésitante."],["Hypnose","Externaliser la cigarette, image de l'objet unique et inestimable."]],
            tests:['fagerstrom','importconf'],outils:['arret','carnets'],
            entre:"Remarquer l'envie, attendre 30 secondes, faire autre chose. Carnet des envies entre les séances : moment, intensité de 0 à 10, ce que j'ai fait. Appeler ou écrire si besoin (inclus dans l'accompagnement).",
            prat:"Messages de soutien pendant la semaine (promis en séance). Préparer la séance 1 : plan de réduction et date d'arrêt.",
            bascule:[],
            criteres:["Cadre posé","Histoire du tabac recueillie","Test de dépendance passé","Moments réflexes repérés","Décision de fin d'hypnose recueillie","Points de vigilance repérés"]},
          {titre:'Séance 1 : structurer la réduction',ecart:7,duree:'1 h 15 à 1 h 30',objectif:"Transformer le souhait d'arrêt progressif en plan structuré, avec une date d'arrêt total, pour sortir du cycle réduction-reprise.",
            reprise:["Décision prise en fin d'hypnose (séance 0).","Résultat des 30 secondes d'attente.","Consommation de la semaine.","Où en est le conjoint ou l'entourage qui veut arrêter aussi."],
            obtenir:["La décision de la séance 0, avec ses mots.","Un ordre de suppression des cigarettes et une date d'arrêt total (par exemple le début du Mois sans tabac, en novembre, si le calendrier s'y prête).","Un pacte de transparence avec l'entourage fumeur : on se dit quand on fume, plus rien de caché."],
            observer:["Ce qu'ont donné les 30 secondes.","Réaction à une date : soulagement ou pression (certaines personnes résistent à la contrainte).","Si un souvenir douloureux lié au tabac revient, et comment."],
            deroule:[["Substitut","Substitut nicotinique : en parler avec son médecin."],["10 min : ouverture","Décision de fin de séance 0, puis la semaine (cigarettes, envies, effet des 30 secondes)."],["20 min : plan de réduction","Co-construire l'ordre : d'abord les pauses récompense et la cigarette du coucher, puis le café du matin, enfin midi et soir (les plus ancrées). Fixer la date d'arrêt total."],["15 min : le couple","Pacte de transparence ; son arrêt ne dépend pas de celui de l'autre ; proposer de ne pas fumer devant elle."],["30 min : hypnose du soir","Installer un sas du soir : retrouver l'état « tout poser » sans cigarette, avec un geste nouveau au même moment et au même endroit ; ancrer ; réactiver l'image « inestimable »."],["10 min : plan écrit","Cigarettes supprimées d'ici la séance 2 et leur remplacement, date d'arrêt, règle de transparence, possibilité d'appeler."]],
            tests:[],outils:['arret','carnets','img'],
            entre:"Supprimer les cigarettes prévues et noter celles qui sont fumées. Poser le pacte de transparence dès le week-end. Sas du soir chaque soir.",
            prat:"Message de soutien en milieu de semaine. Réécouter la séance : cigarettes restantes, réaction à la date.",
            bascule:["Déjà arrêté depuis la séance 0 : passer en logique d'ancien fumeur et consolider.","Fume davantage (comme après une autre méthode vécue comme une contrainte) : ne pas imposer de date, explorer ce qui résiste, réduction plus lente.","Souvenir douloureux qui revient avec émotion : accueillir, ne pas s'en servir pour dégoûter du tabac, voir si c'est un sujet pour son suivi psy ou pour un travail EMDR ici.","L'entourage a repris ou n'a pas commencé : recentrer sur son propre arrêt, indépendant de l'autre."],
            criteres:["Plan de réduction posé","Date d'arrêt envisagée","Pacte de transparence discuté","Sas du soir installé","Plan écrit remis"]},
          {titre:'Séance 2 : désamorcer les rituels',ecart:14,duree:'1 h 15',objectif:"À mi-parcours de la réduction, faire tomber la charge des cigarettes les plus ancrées (soir et midi) avant la date d'arrêt : c'est le moment de l'EMDR.",
            reprise:["Plan de réduction suivi ?","Cigarettes restantes.","Pacte de transparence tenu ?","Date d'arrêt fixée ?"],
            obtenir:["Niveau d'envie de la cigarette du soir, puis de celle de midi, ramené à 0 ou 1 sur 10.","Une auto-hypnose de 2 minutes enregistrée avec elle.","La date d'arrêt confirmée."],
            observer:["Des écarts dits ou cachés.","Où en est l'entourage, et l'effet sur elle.","Fierté ou sentiment de privation."],
            deroule:[["15 min : bilan","Plan de réduction, cigarettes restantes, pacte de transparence, sas du soir."],["35 min : EMDR","DeTUR sur la cigarette du soir, puis celle de midi si le temps le permet, jusqu'à 0 ou 1 sur 10, puis installation de l'état positif."],["15 min : l'envie comme une vague","Elle monte, culmine et redescend en quelques minutes : l'observer passer. Enregistrer l'auto-hypnose de 2 minutes."],["10 min : couple","Point sur l'entourage et sur le pacte ; ajuster si besoin."]],
            tests:[],outils:['emdr','arret','img'],
            entre:"Auto-hypnose de 2 minutes une fois par jour et à chaque envie forte. Continuer le plan de réduction jusqu'à la date d'arrêt. Noter ses victoires, pas seulement ses difficultés.",
            prat:"Message de soutien une semaine après. Préparer les trois premiers jours de l'arrêt pour la séance 3.",
            bascule:["La réduction bloque : garder la date si elle y tient, sinon la décaler une fois, pas plus.","Si un deuil ou un souvenir douloureux ressort pendant l'EMDR : s'arrêter, en parler avant toute cible liée au deuil, en lien avec son suivi psy.","L'entourage a repris : pacte de transparence, et rappel qu'elle a déjà tenu seule."],
            criteres:["Envie du soir ramenée à 0 ou 1","Envie de midi travaillée","Auto-hypnose de 2 minutes enregistrée","Date d'arrêt confirmée"]},
          {titre:'Séance 3 : arrêter',ecart:14,duree:'1 h 30',objectif:"Passer à zéro à la date choisie et préparer les trois premiers jours, là où la personne a toujours refumé.",
            reprise:["Cigarettes restantes.","Envie soir et midi après EMDR.","Où en est l'entourage."],
            obtenir:["L'arrêt posé, avec une clôture qu'elle choisit elle-même.","Un plan écrit pour les trois premiers jours.","La consigne d'écart comprise : une cigarette se dit, elle ne se cache pas."],
            observer:["Une hésitation au moment de l'arrêt.","L'entourage aligné ou non.","Le réflexe « une ou deux le premier jour, puis une »."],
            deroule:[["15 min : bilan de la réduction","Ce qui a été lâché, ce qui reste, ce qui a aidé."],["10 min : clôture","Une clôture choisie par elle (jeter le dernier paquet, écrire ce qu'elle laisse) ; ne pas rejouer le rituel des trois à l'identique."],["35 min : hypnose","Projection en non-fumeuse dans chaque rituel ; réactiver « inestimable » ; introduire la règle « pas une bouffée »."],["15 min : plan des trois jours","Une réponse à chaque rituel, un message du praticien chaque jour, ce qu'elle fait si elle craque."],["5 min : consigne d'écart","« Si tu fumes, tu m'appelles. Ce n'est pas un échec, c'est une information. »"]],
            tests:[],outils:['arret','img','emdr'],
            entre:"Sas du soir et auto-hypnose chaque jour. Appeler en cas d'écart, dans les 24 heures.",
            prat:"Messages à J1, J2 et J3. Appel à J7.",
            bascule:["Pas prête : décaler la date d'une à deux semaines au maximum.","L'entourage n'arrête pas : règle de ne pas fumer devant elle, et rappel de ce qu'elle a déjà tenu seule.","Écart dans les trois premiers jours : appel, analyse de ce qui s'est passé juste avant, pas de redescente progressive."],
            criteres:["Date d'arrêt fixée","Clôture choisie par la personne","Hypnose de projection faite","Plan des trois premiers jours écrit","Consigne d'écart comprise","Messages J1 à J3 et appel J7 prévus"]},
          {titre:'Séance 4 : consolider, devenir non-fumeur',ecart:42,duree:'1 h 15',objectif:"Préparer la période la plus risquée de l'année pour la personne (dates chargées, fêtes) et ancrer l'identité de non-fumeur.",
            reprise:["Semaines sans fumer.","Écarts.","Situations encore chargées."],
            obtenir:["Les dates à risque (anniversaires, fêtes, dates liées à un deuil ou à la première cigarette) préparées et désensibilisées.","La règle « pas une bouffée » formulée par elle.","Un plan anti-rechute écrit, et la porte ouverte."],
            observer:["Comment elle se décrit : « j'ai arrêté » ou « je ne fume pas ».","Sa réaction quand l'entourage ou d'autres fument devant elle.","L'émotion autour de la date chargée à l'approche."],
            deroule:[["15 min : bilan","Semaines sans fumer, écarts éventuels, ce qu'elle a gagné (santé, économie)."],["25 min : EMDR Flash Forward","Les soirées et dates chargées, jusqu'à ce qu'elles deviennent supportables sans cigarette. Si un deuil est au premier plan, en parler avec elle et son psy avant de travailler dessus."],["20 min : hypnose identitaire","Non-fumeur plutôt qu'ancien fumeur ; « pas une bouffée » comme une évidence."],["15 min : plan et clôture","Plan anti-rechute écrit (signaux d'alerte, outils, qui appeler, que faire en cas d'écart), messages aux dates à risque, séance supplémentaire possible."]],
            tests:[],outils:['emdr','img','arret'],
            entre:"Garder le plan anti-rechute sur elle pendant la période à risque. Écrire si l'envie est forte aux dates chargées.",
            prat:"Messages aux dates à risque. Suivi à 3, 6 et 12 mois après l'arrêt.",
            bascule:["Envies encore fortes : prévoir une séance de plus plutôt que clore.","« Une seule, ça ne me fera rien » : retravailler la règle avant de clore."],
            criteres:["Identité de non-fumeur travaillée","Dates à risque préparées (EMDR Flash Forward)","Règle « pas une bouffée » formulée par la personne","Plan anti-rechute écrit","Messages aux dates à risque prévus"]},
          {titre:'Suivi à 3, 6 et 12 mois',opt:true,ecart:90,duree:'',objectif:"Messages entre les séances, puis suivi à 3, 6 et 12 mois après l'arrêt.",
            reprise:[],obtenir:["À chaque suivi, la question « Avez-vous fumé, même une bouffée, depuis notre dernier échange ? »","À 3 et 6 mois : Fagerström refait."],observer:[],deroule:[],bascule:["Une bouffée ou plus : contact rapide, regarder ce qui s'est passé juste avant, sans redescente progressive."],
            tests:['fagerstrom'],outils:['arret','carnets'],entre:"Aucun travail demandé ; garder le plan.",
            prat:"Contact à 3 mois, à 6 mois et à 12 mois (Fagerström à 3 et 6 mois).",
            criteres:["Suivi à 6 mois fait","Suivi à 12 mois fait","Suivi à 3 mois fait"]}]},
      {id:'blessure',hidden:true,theme:'Blessure et reprise',titre:'Blessure : de l\'arrêt à la reprise, protocole standard',min:4,
        but:"Remplacé en 4.27 par les protocoles « Blessure 1, 2 et 3 » (quatre depuis 5.12.129) ; gardé pour les suivis déjà commencés. Accompagner une blessure sur le plan mental, de l'annonce à la reprise : émotions et identité, rééducation, confiance et peur de la récidive, retour par paliers. Ne remplace pas l'avis du kiné ou du médecin, qui décident de la reprise.",
        ecartsHab:["Chaque phase a un critère observable (mesure, plan écrit), pas seulement un ressenti de la séance.","La préparation psychologique est mesurée avant la reprise (test « Retour de blessure », anxiété avant l'échéance), pas devinée.","Les objectifs de rééducation sont des objectifs de processus (ce que l'athlète contrôle), validés avec le kiné.","La peur de la récidive est nommée et travaillée par exposition graduée, pas évitée ni minimisée.","Le calendrier suit les critères médicaux et fonctionnels du kiné, jamais une date choisie par l'athlète ou le club.","Un suivi après le retour (1, 3, 6 mois) est prévu dès le départ."],
        sources:[["Revue systématique (Scand J Med Sci Sports 2013, athlètes après lésion du ligament croisé antérieur) : le contrôle interne perçu et l'auto-efficacité, une faible peur de la re-blessure et la fixation d'objectifs (liée à l'adhésion à la rééducation) sont associés à une meilleure récupération. Association, pas preuve de cause.","Plausible"],["Consensus sur le retour au sport (Ardern et coll., BJSM 2016) : retour fondé sur des critères, modèle biopsychosocial, la peur et l'anxiété peuvent peser sur la reprise. Texte original non lu, billet de présentation seulement.","Plausible"],["Environ la moitié des athlètes qui ne reviennent pas à leur sport après reconstruction du ligament croisé citent la peur de se blesser à nouveau ; un score ACL-RSI bas est associé à une seconde rupture plus fréquente, surtout chez les 20 ans et moins (source secondaire, non vérifiée) ; repères d'environ 65 et plus (jusqu'à 90 en sports à pivots) à prendre comme un point de départ de discussion, jamais comme un critère de validation. Test non intégré à l'appli.","À tester"],["Exposition graduée aux gestes évités et exercices de confiance : pratique décrite pour la peur de la récidive, niveau de preuve non établi ici.","À tester"]],
        vigilance:["Tu ne décides jamais de la reprise ni de la charge : c'est le kiné ou le médecin. Si l'athlète évoque une douleur, un gonflement ou une instabilité : retour vers eux.","Pas de correction technique du geste.","Humeur très basse, perte d'intérêt, idées noires ou sommeil très perturbé : PHQ-9 au cabinet, voir un médecin ; 3114 si idées suicidaires.","Pression de l'entourage, du club ou des parents pour revenir vite : la nommer avec l'athlète, ne pas la reporter sur lui.","Athlète mineur : informer et associer les parents, cadre du club.","Un souvenir traumatique de l'accident ne se travaille qu'au cabinet, avec stabilisation avant."],
        siFume:[],
        phases:[
          {titre:'Contact 1 : accueillir et clarifier',ecart:0,duree:'1 h',objectif:"Accueillir le choc, comprendre ce que la blessure représente pour l'athlète, recueillir le cadre médical et poser les premiers objectifs.",
            reprise:[],
            obtenir:["Ce qu'il a compris du diagnostic et du calendrier annoncé par le médecin ou le kiné.","Ce que la blessure change pour lui (place du sport dans son identité, projet, entourage).","Sommeil et humeur repérés.","Deux ou trois objectifs de processus pour les semaines qui viennent."],
            observer:["Colère, tristesse, déni ou soulagement : toutes réactions habituelles.","L'identité réduite au sport.","Les personnes qui le soutiennent ou le pressent."],
            deroule:[["Accueil","Laisser raconter l'accident et ce qu'il ressent, sans conseil."],["Cadre médical","Ce qui est dit, ce qui est interdit, la date de la prochaine consultation."],["Identité","Ce que le sport lui apporte, ce qu'il peut garder pendant l'arrêt (rôle, présence, apprentissage)."],["Objectifs","Deux ou trois objectifs de processus (exercices, sommeil, contact avec l'équipe) validés avec le kiné."]],
            tests:['identite','resilience','sommeil','arretblessure'],outils:['img','carnets'],
            entre:"Faire ses exercices prescrits, garder un lien régulier avec l'équipe ou le club, remplir le carnet « Arrêt » une fois par semaine.",
            prat:"Prévenir le kiné ou le médecin avec l'accord de l'athlète. Préparer le contact 2.",
            bascule:["Humeur très basse ou sommeil très perturbé : voir un médecin, PHQ-9 au cabinet.","Refus de la blessure : ne pas forcer, revenir à ce qui est concret et contrôlable.","Un traumatisme de l'accident domine : orienter vers un travail de stabilisation au cabinet."],
            criteres:["Diagnostic et calendrier médicaux compris","Place du sport dans l'identité explorée","Objectifs de processus posés","Humeur et sommeil repérés"]},
          {titre:'Contact 2 : tenir la rééducation',ecart:14,duree:'45 min à 1 h',objectif:"Soutenir l'adhésion à la rééducation et la motivation, avec des objectifs de processus et des ressources mentales.",
            reprise:["Exercices faits ou non, et pourquoi.","Douleur et progrès tels que le kiné les décrit.","Humeur et sommeil."],
            obtenir:["Adhérence à la rééducation décrite par l'athlète et le kiné.","Un objectif de processus suivi chaque semaine.","Une ressource pour les jours difficiles (imagerie, respiration, appel à quelqu'un)."],
            observer:["Découragement après un plateau.","Retours trop rapides par impatience.","Comparaison avec les coéquipiers."],
            deroule:[["Bilan","Ce qui a été fait, ce qui a coincé."],["Objectifs","Ajuster les objectifs de processus avec ce que dit le kiné."],["Ressource","Imagerie de la rééducation (film d'un geste réussi), respiration, soutien."],["Prochaine étape","Ce qui sera évalué à la prochaine consultation."]],
            tests:['motivation','arretblessure'],outils:['img','carnets'],
            entre:"Continuer la rééducation. Noter les séances faites et l'humeur.",
            prat:"Rester en lien avec le kiné sur les critères à venir.",
            bascule:["Il fait trop : lui rappeler que la charge est décidée par le kiné.","Il n'adhère plus : explorer le sens, ne pas faire de reproche.","Douleur nouvelle ou inhabituelle : retour au kiné ou au médecin."],
            criteres:["Adhérence repérée","Objectif de processus suivi","Ressource choisie pour les jours difficiles"]},
          {titre:'Contact 3 : préparer la reprise et la peur de la récidive',ecart:21,duree:'1 h',objectif:"Mesurer la préparation psychologique avant la reprise et travailler la peur de se blesser à nouveau par exposition graduée, une fois le feu vert médical annoncé.",
            reprise:["Étapes validées par le kiné.","Ce qu'il imagine quand il pense au retour.","Sommeil et humeur."],
            obtenir:["Préparation psychologique mesurée : test « Retour de blessure » et anxiété avant l'échéance.","Une liste des gestes ou situations évités, classés de 0 à 100.","Un premier palier d'exposition choisi avec le kiné.","Confiance travaillée sur la réussite des gestes du jour."],
            observer:["Hésitation, protection du membre, gestes évités.","Pensées « et si ça recasse ».","Écart entre ce que disent les tests physiques et ce qu'il ressent."],
            deroule:[["Mesure","Test « Retour de blessure », anxiété avant l'échéance, confiance."],["Hiérarchie","Gestes et situations évités, classés de 0 à 100."],["Premier palier","Exposition graduée avec le kiné, anticipation et note de peur avant et après."],["Imagerie","Se voir réussir les gestes, puis les réussir en vrai."]],
            tests:['blessure','anxetat','confiance'],outils:['expo','img','emdr','carnets'],
            entre:"Faire les gestes du palier validé. Remplir le carnet « Reprise » après chaque séance : douleur, confiance, peur.",
            prat:"Informer le kiné des résultats avec l'accord de l'athlète.",
            bascule:["Score de préparation bas : ne pas valider la reprise, prolonger le travail.","Souvenir traumatique de l'accident : EMDR au cabinet, avec stabilisation avant.","Peur massive malgré un bon bilan médical : en parler au médecin, ne pas minimiser."],
            criteres:["Préparation psychologique mesurée","Hiérarchie des gestes évités faite","Premier palier d'exposition réalisé","Kiné informé"]},
          {titre:'Contact 4 : reprise par paliers',ecart:14,duree:'45 min à 1 h',objectif:"Accompagner le retour progressif au sport (entraînement, puis compétition) selon les critères du kiné, sans précipiter.",
            reprise:["Paliers validés par le kiné.","Peur avant et après chaque palier.","Sensations dans le corps."],
            obtenir:["Retour à l'entraînement puis à la compétition selon les critères médicaux.","Un plan pour les moments de doute (mot-clé, respiration, si… alors).","Une règle pour la première compétition : objectifs de processus seulement."],
            observer:["Surcompensation ou hésitation dans les gestes.","Pression de l'entourage ou du club pour jouer plus.","Retour de la peur après un petit aléa."],
            deroule:[["Bilan","Paliers franchis, ressenti, peur."],["Plan de doute","Ancre, respiration d'ancre, plan si… alors."],["Première compétition","Objectifs de processus, durée de jeu décidée avec l'équipe médicale."],["Suite","Dates de suivi."]],
            tests:['anxetat'],outils:['expo','img','carnets'],
            entre:"Appliquer le plan de doute. Garder les paliers validés.",
            prat:"Contacter le kiné si la peur ou une douleur apparaît.",
            bascule:["Douleur nouvelle : arrêt et retour au kiné ou au médecin.","Peur qui monte : revenir au palier précédent plutôt que forcer.","Pression d'un tiers : recadrer avec l'athlète, informer l'encadrement avec son accord."],
            criteres:["Paliers de reprise franchis","Plan de doute écrit","Règle de première compétition posée","Dates de suivi fixées"]},
          {titre:'Suivi à 1, 3 et 6 mois',opt:true,ecart:30,duree:'',objectif:"Contacts brefs après le retour pour repérer une peur qui revient, une récidive ou un abandon.",
            reprise:[],obtenir:["Statut : participe-t-il comme avant, avec quelle confiance (0 à 10).","Un ajustement du plan si besoin."],observer:["Hésitation durable.","Abandon progressif du sport.","Nouvelle blessure."],deroule:[],bascule:["Nouvelle blessure : reprendre le protocole au contact 1.","Désinvestissement du sport : explorer le sens, orienter si humeur basse."],
            tests:['blessure','confiance'],outils:['img'],entre:"Rien de demandé.",
            prat:"Message ou appel à 1, 3 et 6 mois.",
            criteres:["Suivi à 1 mois fait","Suivi à 3 mois fait","Suivi à 6 mois fait"]}]},
      {id:'tcci',theme:'Sommeil',titre:'Insomnie : TCC-I',min:4,
        but:"TCC de l'insomnie : carnet de sommeil, fenêtre de sommeil et ajustement hebdomadaire, contrôle du stimulus, volet cognitif. Minimum quatre séances ; les décisions de restriction du sommeil restent les tiennes.",
        phases:[
          {titre:'Évaluer et préparer',ecart:0,objectif:"Mesurer l'insomnie, vérifier les contre-indications, expliquer le principe, lancer le carnet de sommeil.",tests:['isi','sommeil'],outils:['carnets'],entre:"Remplir le carnet de sommeil chaque matin pendant au moins une semaine.",criteres:["ISI passé","Contre-indications à la restriction vérifiées (onglet TCC-I)","Carnet de sommeil lancé"]},
          {titre:'Fenêtre de sommeil et contrôle du stimulus',ecart:7,objectif:"Fixer l'heure de lever et la fenêtre de sommeil d'après le carnet ; remettre la fiche de contrôle du stimulus.",tests:[],outils:['carnets'],entre:"Respecter la fenêtre, se lever si l'endormissement ne vient pas, ne pas faire de sieste.",criteres:["Au moins 5 nuits de carnet","Fenêtre enregistrée","Fiche de contrôle du stimulus remise","Somnolence et prudence au volant rappelées"]},
          {titre:'Ajuster la fenêtre',ecart:7,objectif:"Ajuster la fenêtre selon l'efficacité de la semaine (+15 min si 85 % ou plus, -15 min sous 80 %).",tests:[],outils:['carnets'],entre:"Continuer le carnet et la fenêtre ajustée.",criteres:["Efficacité de la semaine relue","Fenêtre ajustée ou maintenue","Difficultés rencontrées notées"]},
          {titre:'Volet cognitif',ecart:7,objectif:"Travailler les croyances sur le sommeil, le temps d'inquiétude hors du lit, l'hygiène en complément.",tests:[],outils:['carnets','img'],entre:"Temps d'inquiétude en fin d'après-midi ; ne plus regarder l'heure la nuit.",criteres:["Croyances sur le sommeil repérées","Temps d'inquiétude installé","Fiche cognitive remise"]},
          {titre:'Consolider et espacer',opt:true,ecart:14,objectif:"Refaire l'ISI, relire les progrès, assouplir la fenêtre, prévenir la rechute.",tests:['isi'],outils:['carnets'],entre:"Garder le rythme de lever fixe.",criteres:["ISI refait","Efficacité stable","Plan en cas de mauvaise nuit"]}]},
      {id:'phobie',theme:'Peurs et phobies',titre:'Phobie : exposition graduée',min:4,
        but:"Phobie spécifique : repérage, hiérarchie de situations, expositions répétées, consolidation. Minimum quatre séances ; la phobie du sang commence par la tension appliquée.",
        phases:[
          {titre:'Repérer et construire la hiérarchie',ecart:0,objectif:"Situer la peur, expliquer l'évitement, construire la hiérarchie (peur attendue de 0 à 100), vérifier l'événement déclencheur et la réaction vagale.",tests:['phobie'],outils:['expo'],entre:"Observer sans s'exposer : noter les situations évitées.",criteres:["Test de repérage passé","Hiérarchie de 8 à 10 situations","Événement déclencheur exploré (EMDR si traumatique)","Tension appliquée enseignée si réaction vagale"]},
          {titre:'Première exposition',ecart:7,objectif:"Premier palier (30 à 40 sur 100) avec prédiction et note de peur toutes les 2 minutes.",tests:[],outils:['expo','img'],entre:"Refaire le même palier chaque jour, sans comportement de sécurité.",criteres:["Prédiction notée avant","Peur relevée pendant","Écart prédiction / réalité formulé"]},
          {titre:'Expositions répétées',ecart:7,objectif:"Monter dans la hiérarchie, varier les contextes, supprimer les comportements de sécurité.",tests:[],outils:['expo','img'],entre:"Exposition à la maison notée dans le suivi.",criteres:["Palier suivant atteint","Comportements de sécurité repérés","Exposition à la maison réalisée"]},
          {titre:'Consolider',ecart:14,objectif:"Atteindre le haut de la hiérarchie, prévenir la rechute, espacer les séances.",tests:['phobie'],outils:['expo'],entre:"S'exposer de temps en temps pour garder l'acquis.",criteres:["Haut de la hiérarchie abordé","Test de repérage refait","Plan d'entretien convenu"]}]}
    ];
    PROTOS=PROTOS.concat(window.PROTOS_MORE||[]);
    /* 4.26 : revue de tous les protocoles avec les outils ajoutés depuis (leviers, décider, modes, SWITCH, SWOT, valeurs, stratégie du succès, vélo, pouls, bilan d'accompagnement à 12 questions, alliance, préparer / après la séance, carnet de confiance, entretien de départ).
       Trame À TESTER, À RELIRE par Darius. Les tests s'ajoutent à la phase indiquée (sans doublon) ; chaque test reste soumis à ses règles d'espace (un test non disponible pour le dossier n'est pas proposé). */
    var ADD={
      perfcomp:{1:['modes','decider'],2:['leviers'],3:['decider','expressathlete'],4:['bilanleviers','expressathlete']},
      confdoute:{1:['switch'],2:['succes'],3:['ppi']},
      colere:{1:['modes'],2:['switch'],3:['expressathlete']},
      fatigue:{1:['poulsathlete','modes'],3:['poulsathlete']},
      panique:{0:['who5'],1:['switch'],3:['poulsathlete','who5']},
      deuil:{0:['who5'],3:['who5']},
      transition:{1:['valeurs','swot'],2:['velo','succes']},
      douleur:{0:['who5'],1:['switch'],3:['who5','arretblessure']},
      usages:{1:['valeurs'],2:['switch']},
      accompagnement:{1:['observer'],2:['trameathlete','ancrecoach'],3:['expresscoach']},
      concentration:{0:['habiletes'],1:['modes'],2:['decider']},
      motivation:{0:['valeurs'],1:['swot'],2:['succes']},
      habitudes:{0:['valeurs'],2:['succes']},
      relationssport:{1:['swot'],2:['poulsgroupe']},
      perfectionnisme:{1:['switch'],2:['succes']},
      solitude:{0:['who5'],6:['valeurs'],9:['who5']},
      lienabandon:{0:['who5'],3:['valeurs'],5:['who5'],9:['who5']},
      equilibre:{1:['velo','swot']},
      stress:{1:['modes'],2:['switch','poulsathlete']},
      organisation:{1:['swot'],2:['velo']},
      communication:{1:['modes'],2:['switch']},
      soutien:{1:['swot']},
      pressionparents:{2:['parentvecu']},
      pressionclub:{1:['swot'],2:['modes']},
      ancrage:{1:['modes'],2:['decider']},
      blessure:{1:['switch'],3:['expressathlete']},
      erreurrebond:{1:['switch','expressathlete'],2:['decider']},
      placegroupe:{1:['swot'],2:['poulsgroupe']},
      tcci:{},tabacstd:{},tabac:{},phobie:{1:['switch']},blesschoc:{},blessarret:{},blessprepa:{},blessretour:{},arrettravail:{}
    };
    /* 5.12.135 (validé par Darius) : outils jusque-là absents des protocoles. Un test réservé à certains sports n'apparaît que pour eux (voir tl). */
    var ADD2={
      transition:{0:['apresport']},
      perfcomp:{0:['apsq']},stress:{0:['apsq','poids'],1:['pleineconscience']},fatigue:{0:['apsq','poids']},
      confdoute:{0:['mtq10'],1:['forcementale'],3:['mtq10']},erreurrebond:{0:['bmss'],3:['bmss']},concentration:{0:['habiletesbase']},
      inquietude:{4:['pleineconscience']},anxsociale:{3:['pleineconscience']},ancrage:{0:['pleineconscience']},
      humeurbasse:{2:['activite']},
      placegroupe:{0:['entretien'],2:['charte']},relationssport:{0:['entretien'],1:['charte']}
    };
    var NOGLOBAL={accompagnement:1,entretiendepart:1,trauma:1};
    function addTests(f,l){l.forEach(function(t){if(f.tests.indexOf(t)<0)f.tests.push(t)})}
    /* 5.12.135 : tests de la phase disponibles pour le sport du dossier (un test réservé à un sport, comme « Poids, alimentation et humeur » pour le combat, n'apparaît que là) */
    function tl(f){var s='';try{var se=document.getElementById('f-sport');s=se?se.value:''}catch(e){}return (f.tests||[]).filter(function(t){var T=(typeof TM!=='undefined')&&TM.tests[t];if(!T)return true;var o=T.only,n=T.not;return (!o||(s&&o.indexOf(s)>-1))&&!(n&&s&&n.indexOf(s)>-1)})}
    /* 5.12.147 : protocoles à deux versions (option `ages`, refus scolaire) : tout texte {mineur:…, majeur:…} prend la version de l'instance (i.age).
       p.phases = les deux versions réunies (catalogue, recherche) ; p.__v.mineur / p.__v.majeur = chaque version ; les ajouts communs ci-dessous
       s'appliquent aux trois (allP). Tests propres à un âge : AGE_TEST. */
    var AGE_TEST={ecolediff:'mineur',ecolediffparent:'mineur',parentvecu:'mineur',etudesdiff:'majeur'};
    function isAO(o){return !!o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===2&&('mineur' in o)&&('majeur' in o)}
    function ageBoth(a,b){
      if(JSON.stringify(a)===JSON.stringify(b))return a;
      if(typeof a==='string'||typeof b==='string')return (a?'Mineur : '+a:'')+(a&&b?' · ':'')+(b?'Majeur : '+b:'');
      if(Array.isArray(a)&&Array.isArray(b)){
        var ids=a.concat(b).every(function(x){return typeof x==='string'&&/^[a-z0-9]+$/.test(x)});
        if(ids){var u=[];a.concat(b).forEach(function(x){if(u.indexOf(x)<0)u.push(x)});return u}
        var pf=function(l){return function(x){return Array.isArray(x)?['('+l+') '+x[0]].concat(x.slice(1)):'('+l+') '+x}};
        return a.map(pf('mineur')).concat(b.map(pf('majeur')));
      }
      return a;
    }
    function ageRes(x,m){
      if(isAO(x))return m==='both'?ageBoth(ageRes(x.mineur,m),ageRes(x.majeur,m)):ageRes(x[m],m);
      if(Array.isArray(x))return x.map(function(y){return ageRes(y,m)});
      if(x&&typeof x==='object'){var o={};Object.keys(x).forEach(function(k){o[k]=ageRes(x[k],m)});if(m!=='both'&&Array.isArray(o.tests))o.tests=o.tests.filter(function(t){return !AGE_TEST[t]||AGE_TEST[t]===m});return o}
      return x;
    }
    PROTOS.forEach(function(p){if(!p.ages||p.__v)return;var raw=p.phases;p.__but=p.but;p.__v={mineur:ageRes(raw,'mineur'),majeur:ageRes(raw,'majeur')};p.phases=ageRes(raw,'both');p.but=ageRes(p.but,'both')});
    function allP(){var L=[];PROTOS.forEach(function(p){L.push(p);if(p.__v){L.push({id:p.id,phases:p.__v.mineur});L.push({id:p.id,phases:p.__v.majeur})}});return L}
    allP().forEach(function(p){
      var n=(p.phases||[]).length,m=ADD[p.id]||{};
      p.phases.forEach(function(f,i){f.tests=f.tests||[];if(m[i])addTests(f,m[i]);var m2=ADD2[p.id];if(m2&&m2[i])addTests(f,m2[i])});
      if(p.id==='tcci'&&p.phases[1])p.phases[1].entre=(p.phases[1].entre?p.phases[1].entre+' ':'')+"Carnet « TCC-I » (rubrique Carnets, sur ton appareil) : calcule la fenêtre de sommeil à partir du carnet de sommeil reçu.";
      if(NOGLOBAL[p.id]||n<3)return;
      /* outils communs : préparer la séance, après la séance, alliance à mi-parcours, bilan d'accompagnement au dernier contact */
      addTests(p.phases[1],['prepaseance']);
      addTests(p.phases[Math.max(1,Math.floor(n/2))],['alliance']);
      if(n>=4)addTests(p.phases[n-2],['apresseance']);
      addTests(p.phases[n-1],['bilanaccomp']);
      /* entretien de départ : rappel au premier contact */
      var f0=p.phases[0];f0.obtenir=(f0.obtenir||[]).concat(["Premier contact : le protocole « Entretien de départ semi-directif » peut servir de trame d'ouverture."]);
      /* carnet de confiance : pour les protocoles qui travaillent la confiance */
      if(p.id==='confdoute'||p.id==='erreurrebond'||p.id==='perfcomp'||p.id==='blessure'||p.id==='blessprepa'){p.phases.forEach(function(f,i){if(i===1)f.entre=(f.entre?f.entre+' ':'')+"Carnet de confiance (rubrique Carnets) : une réussite, ce qui a été fait, une note de 0 à 10 et la phrase dite, après chaque entraînement ou match."})}
    });
    /* 4.27 (demande de Darius du 29/10/2026) : 14 jours au moins entre deux séances, plus si besoin. Les phases facultatives (bilan après l'échéance, suivis) gardent leur écart ;
       les protocoles cliniques à rythme hebdomadaire (tabac, TCC-I, phobie, trauma, panique) restent à 7 jours, à trancher par Darius. */
    var ECART_MIN=14,ECART_HORS={tabacstd:1,tabac:1,tcci:1,phobie:1,trauma:1,panique:1,alcoollong:1,refusscolaire:1};
    allP().forEach(function(p){if(ECART_HORS[p.id])return;p.phases.forEach(function(f,i){if(i>0&&!f.opt&&(f.ecart||0)<ECART_MIN)f.ecart=ECART_MIN})});
    /* 4.89 : apports du cadre TCC aux protocoles cliniques existants (analyse fonctionnelle au premier contact, mesure courte et risque à chaque séance, trousse de secours et rappels à la fin). Trame À TESTER, À RELIRE par Darius. */
    var TCC_AMELIORE={panique:1,phobie:1,stress:1,perfcomp:1,perfectionnisme:1,fatigue:1,douleur:1};
    allP().forEach(function(p){if(!TCC_AMELIORE[p.id])return;var n=p.phases.length,f=p.phases[0],l=p.phases[n-1];
      f.obtenir=(f.obtenir||[]).concat(["Analyse fonctionnelle d'une situation récente avec le carnet « SECCA » (rubrique Carnets) ; objectif écrit en une phrase mesurable."]);
      if(f.outils.indexOf('carnets')<0)f.outils.push('carnets');
      p.phases.forEach(function(g,i){if(i>0)g.prat=(g.prat?g.prat+' ':'')+"Mesure courte de 0 à 10 en début de séance ; risque évalué (idées noires : 3114)."});
      l.obtenir=(l.obtenir||[]).concat(["Trousse de secours écrite (signaux précoces, premiers gestes, personnes ressources) et rappels à 3, 6 et 12 mois."]);
      if(p.id==='panique'||p.id==='phobie'){p.phases.forEach(function(g,i){if(i>0&&!g.entre)return;if(i>0)g.entre=(g.entre||'')+" Principe d'exposition : rester jusqu'à ce que la peur baisse, sans comportement de sécurité, assez souvent, en variant les contextes."})}
      if(p.id==='panique'){addTests(f,['bai','phq9']);f.obtenir=f.obtenir.concat(["Exposition aux sensations : repérage médical fait avant (carnet « Exposition aux sensations »)."])}
    });
    /* 4.92 : adaptations si un trouble de l'attention est connu (information de contexte, aucun diagnostic) pour les protocoles d'organisation, d'habitudes, de concentration et de motivation. */
    var ADAPT_ATT={organisation:1,habitudes:1,concentration:1,motivation:1};
    allP().forEach(function(p){if(!ADAPT_ATT[p.id])return;var f=p.phases[0];
      f.prat=(f.prat?f.prat+' ':'')+"Si la personne a un trouble de l'attention connu : un seul devoir par séance, écrit et visible ; agenda unique avec rappels ; blocs courts avec minuteur ; premier geste de moins de 2 minutes (carnets « Blocs de travail » et « Démarrer une tâche ») ; résumé écrit en fin de séance. Le traitement relève du psychiatre. Voir le protocole « Attention de l'adulte ».";
      if(f.outils.indexOf('carnets')<0)f.outils.push('carnets')});
    /* 4.27 : carnets ajoutés (colère, concentration, motivation, semaine, ancre), rappelés au premier contact du protocole concerné */
    var CARN_PROTO={colere:['Colère',"après chaque match ou entraînement où la colère est montée : situation, premier signal, ce qui a été fait, résultat"],concentration:['Concentration',"après chaque match ou entraînement : ce qui a fait décrocher, temps pour revenir, ce qui a servi"],motivation:['Motivation',"une fois par semaine : l'engagement pris, tenu ou non, l'envie, un moment de plaisir ou de sens"],organisation:['Semaine',"une fois par semaine : ce qui était prévu, fait, ce qui a débordé, un ajustement"],ancrage:['Ancre',"à chaque essai de l'ancre : à froid, en situation facile, en situation réelle, état avant et après"]};
    allP().forEach(function(p){var c=CARN_PROTO[p.id];if(!c)return;var f=p.phases[0];f.entre=(f.entre?f.entre+' ':'')+'Carnet « '+c[0]+' » (rubrique Carnets) '+c[1]+'.';if(f.outils.indexOf('carnets')<0)f.outils.push('carnets')});
    /* 5.05 : carnets liés à chaque protocole (clés de window.carnetList), proposés en « Envoyer par lien » dans les phases qui ont l'outil Carnets. Trame À RELIRE par Darius. */
    var CARN_BY={refusscolaire:['reperes','secca'],solitude:['solitude','secca','colonnes'],lienabandon:['liens','secca'],trauma:['reperes','sommeil'],humeurbasse:['activation','colonnes'],inquietude:['inquietude','secca'],toc:['rituels','secca'],anxsociale:['secca','colonnes'],restructuration:['colonnes'],alcoollong:['conso','secca'],tdahadulte:['blocs','demarrage','impuls'],examen:['blocs','demarrage','inquietude','apprentissages','concetude'],etudiant:['demarrage','blocs','apprentissages','concetude'],etudeconcentration:['concetude','blocs','apprentissages'],perfcomp:['secca','journal'],confdoute:['confiance'],colere:['colere','impuls'],fatigue:['sommeil','semaine','secca'],panique:['interoc','secca'],deuil:['deuil'],transition:['transition'],douleur:['douleur'],usages:['conso'],concentration:['attention'],motivation:['engagement','semaine'],habitudes:['semaine'],relationssport:['echanges'],perfectionnisme:['secca','colonnes'],equilibre:['semaine'],stress:['secca','sommeil'],organisation:['blocs','demarrage'],communication:['echanges'],soutien:['echanges'],pressionparents:['echanges'],pressionclub:['echanges'],ancrage:['ancre'],blesschoc:['arret'],arrettravail:['arret','retourtravail'],blessarret:['arret'],blessprepa:['reprise','confiance'],blessretour:['reprise','maplace'],erreurrebond:['secca','apprentissages','journal'],placegroupe:['echanges','maplace'],tcci:['sommeil','tcci'],tabac:['envies'],tabacstd:['envies']};
    function carnBtns(pid,f){
      if(!window.envoiCarnet||!window.carnetList)return '';
      var L=window.carnetList(),by={};L.forEach(function(c){by[c[0]]=c[1]});
      return (f&&f.carn?f.carn:CARN_BY[pid]||[]).filter(function(k){return by[k]}).map(function(k){return '<button type="button" class="pr-s" data-pr="cgo" data-id="'+esc(k)+'">Envoyer « '+esc(by[k])+' » '+(window.afProto&&window.afProto.canCarnet(k)?'dans son espace':'par lien')+'</button>'}).join('');
    }
    function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    function $x(id){return document.getElementById(id)}
    function dossier(){return (typeof v==='function'&&v('f-nom'))||''}
    function nid(){return 'pi'+Date.now().toString(36)+Math.random().toString(36).slice(2,4)}
    function nowIso(){return new Date().toISOString()}
    function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
    function dstr(x){try{return new Date(x+'T12:00:00').toLocaleDateString('fr-FR')}catch(e){return ''}}
    function days(a,b){return Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/864e5)}
    function ageGuess(){
      var best=null,why='';
      try{var T=store.__tests||{};Object.keys(T).forEach(function(tid){(T[tid]||[]).forEach(function(se){if(!se||se.deleted||typeof se.majeur!=='boolean')return;var k=String(se.date||se.updatedAt||'');if(!best||k>best.k)best={k:k,a:se.majeur?'majeur':'mineur'}})})}catch(e){}
      if(best)return {a:best.a,why:'d’après la dernière passation de test ('+(best.a==='majeur'?'majeur':'mineur')+')'};
      try{var P=(DB.peek()||{}).players||{},me=String(dossier()).trim().toLowerCase();if(me&&Object.keys(P).some(function(id){var d=P[id]&&P[id].data;return d&&!P[id].deleted&&d.__role==='parent'&&String(d['f-enfant']||'').trim().toLowerCase()===me}))return {a:'mineur',why:'un dossier parent est lié à cette personne'}}catch(e){}
      try{var et=document.getElementById('f-etudiant');if(et&&et.checked)return {a:'majeur',why:'le dossier est marqué « étudiant »'}}catch(e){}
      return {a:'mineur',why:'aucun indice dans le dossier'};
    }
    function def(id,inst){var p=PROTOS.filter(function(p){return p.id===id})[0];if(!p||!p.__v||!inst)return p;var a=inst.age||ageGuess().a;return Object.assign({},p,{phases:p.__v[a],but:ageRes(p.__but,a),ageNow:a})}
    function ageCard(i,p){
      if(!p.__v)return '';
      if(!i.age){var g=ageGuess();return '<div class="pr-card" style="border:2px solid var(--line,#9aa)"><b>Mineur ou majeur ?</b><div class="pr-note">Ce protocole a deux versions (parents et école pour un mineur ; accord écrit et établissement d’enseignement supérieur pour un majeur). Proposé : <b>'+g.a+'</b>, '+esc(g.why)+'.</div><div class="pr-row" style="margin-top:6px"><button type="button" class="pr-p" data-pr="age" data-id="'+g.a+'">Confirmer : '+g.a+'</button><button type="button" class="pr-s" data-pr="age" data-id="'+(g.a==='mineur'?'majeur':'mineur')+'">Plutôt '+(g.a==='mineur'?'majeur':'mineur')+'</button></div></div>'}
      return '<p class="pr-note">Version <b>'+i.age+'</b>. <button type="button" class="pr-link" data-pr="age" data-id="'+(i.age==='mineur'?'majeur':'mineur')+'">Passer en version '+(i.age==='mineur'?'majeur':'mineur')+'</button></p>';
    }
    /* 5.12.130 : enchaînement d'un protocole au suivant (option `suite` de la définition : [[id, libellé facultatif], …]), proposé à la clôture ou sur la dernière phase ; les passations du dossier restent, la nouvelle instance garde l'origine dans `from`. */
    function suiteCard(i,p){
      if(!p.suite||!p.suite.length)return '';var last=(i.phase===p.phases.length-1);if(i.statut!=='fini'&&!last)return '';
      var B=p.suite.map(function(x){var q=def(x[0]);if(!q)return '';var run=insts().some(function(o){return o.proto===x[0]&&o.statut!=='fini'});
        return '<button type="button" class="'+(i.statut==='fini'?'pr-p':'')+'" data-pr="suite" data-id="'+esc(x[0])+'">'+(run?'Reprendre ':'Passer à ')+esc(q.titre)+'</button>'+(x[1]?'<span class="pr-note">'+esc(x[1])+'</span>':'')}).join('');
      return '<div class="pr-card"><b>Suite de l’accompagnement</b><p class="pr-note">'+(i.statut==='fini'?'Ce protocole est terminé.':'Dernière phase : à la clôture, le protocole suivant peut démarrer.')+' Les tests déjà passés restent dans le dossier.</p><div class="pr-row">'+B+'</div></div>';
    }
    function insts(){return (store.__proto||[]).filter(function(x){return !x.deleted&&x.k==='i'})}
    function inst(id){return insts().filter(function(x){return x.id===id})[0]}
    function put(o){o.upd=nowIso();if(!o.at)o.at=o.upd;var a=(store.__proto=store.__proto||[]),i=a.findIndex(function(x){return x.id===o.id});if(i>=0)a[i]=o;else a.push(o);saveStore()}
    function del(id){var a=store.__proto||[],i=a.findIndex(function(x){return x.id===id});if(i>=0){a[i]={id:id,deleted:true,at:nowIso(),upd:nowIso()};saveStore()}}
    function css(){
      if($x('pr-css'))return;
      var st=document.createElement('style');st.id='pr-css';
      st.textContent='#proto{position:fixed;inset:0;z-index:9990;display:flex;flex-direction:column;background:var(--bg,#f2f5f8);color:var(--text,#12202e);font-family:inherit}'+
      '#proto .pr-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:var(--surface,#fff);border-bottom:1px solid var(--line,#e3e8ee)}'+
      '#proto .pr-top h2{margin:0;font-size:18px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
      '#proto button{min-height:44px;border:1px solid var(--line2,#d2dae3);border-radius:10px;background:var(--surface,#fff);color:inherit;font:inherit;font-size:14px;font-weight:600;padding:0 12px;cursor:pointer}'+
      '#proto button.pr-p{background:var(--accent,#1f6feb);border-color:transparent;color:#fff}#proto button.pr-s{min-height:36px;font-size:13px;padding:0 10px}'+
      '#proto .pr-body{flex:1;overflow:auto;padding:12px 14px calc(28px + env(safe-area-inset-bottom,0px));max-width:820px;width:100%;margin:0 auto;box-sizing:border-box}'+
      '#proto .pr-card{background:var(--surface,#fff);border:1px solid var(--line,#e3e8ee);border-radius:12px;padding:10px 12px;margin:8px 0}'+
      '#proto .pr-note{color:var(--muted,#5c6b7a);font-size:13px;margin:6px 0}#proto .pr-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#proto .pr-grow{flex:1;min-width:0}'+
      '#proto .pr-steps{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}#proto .pr-chip{border:1px solid var(--line2,#d2dae3);border-radius:999px;padding:4px 10px;font-size:12px}'+
      '#proto .pr-chip.on{background:var(--accent,#1f6feb);color:#fff;border-color:transparent}#proto .pr-chip.ok{border-color:#1b7a3a;color:#1b7a3a}'+
      '#proto input[type=text]{width:100%;box-sizing:border-box;border:1px solid var(--line2,#d2dae3);border-radius:10px;padding:10px;font:inherit;background:var(--surface,#fff);color:inherit;min-height:44px}'+
      '#proto .pr-ban{display:flex;align-items:center;gap:10px;padding:10px 16px;background:#e8f1fe;color:#12202e;border-bottom:1px solid #b9d2fb;font-size:14px;font-weight:600}#proto .pr-ban[hidden]{display:none}#proto .pr-ban .pr-link{color:inherit}'+
      '#proto .pr-link{min-height:32px;border:0;background:none;color:var(--muted,#5c6b7a);font-size:13px;font-weight:500;text-decoration:underline;padding:0 6px}'+
      '#proto .pr-kick{font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted,#5c6b7a);font-weight:700}'+
      '#proto .pr-hero{background:var(--surface,#fff);border:1px solid var(--line,#e3e8ee);border-radius:14px;padding:12px 14px;margin:4px 0 10px}#proto .pr-ptitle{font-size:19px;font-weight:700;margin:6px 0 2px;line-height:1.25}'+
      '#proto .pr-bar{height:6px;border-radius:99px;background:var(--line,#e3e8ee);margin-top:10px;overflow:hidden}#proto .pr-bar i{display:block;height:100%;background:var(--accent,#1f6feb);border-radius:99px}'+
      '#proto .pr-cur{background:var(--surface,#fff);border:2px solid var(--accent,#1f6feb);border-radius:16px;padding:16px;margin:10px 0}#proto .pr-ctitle{font-size:22px;font-weight:700;margin:4px 0 6px;line-height:1.25}#proto .pr-ctext{font-size:17px;line-height:1.5;margin:6px 0 14px}'+
      '#proto button.pr-big{width:100%;min-height:52px;font-size:16px;border-radius:12px}'+
      '#proto .pr-ol{list-style:none;margin:8px 0 0;padding:0}#proto .pr-li{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:0;background:none;min-height:40px;font-weight:500;padding:2px 4px}#proto .pr-li.on{font-weight:700}'+
      '#proto .pr-dot{flex:none;width:26px;height:26px;border-radius:50%;border:1.5px solid var(--line2,#d2dae3);display:inline-flex;align-items:center;justify-content:center;font-size:12px}#proto .pr-dot.ok{background:#1b7a3a;border-color:#1b7a3a;color:#fff}#proto .pr-dot.sk{color:var(--muted,#5c6b7a)}'+
      '#proto .pr-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}#proto .pr-mk{margin:8px 0 0;padding-left:18px;font-size:14px}'+
      '#proto .pr-tcard{display:flex;align-items:center;gap:10px;background:var(--surface,#fff);border:1px solid var(--line,#e3e8ee);border-radius:12px;padding:10px 12px;margin:6px 0}#proto .pr-tn{flex:none;width:26px;height:26px;border-radius:50%;background:var(--line,#e3e8ee);display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700}'+
      '#proto .pr-st{display:inline-block;font-size:12px;border-radius:99px;padding:2px 9px;border:1px solid var(--line2,#d2dae3);color:var(--muted,#5c6b7a);margin-top:3px}#proto .pr-st.ok{border-color:#1b7a3a;color:#1b7a3a}#proto .pr-st.wait{border-color:#b26a00;color:#b26a00}#proto .pr-st.now{background:var(--accent,#1f6feb);border-color:transparent;color:#fff}'+
      '#proto .pr-more{position:relative}#proto .pr-more summary{list-style:none;cursor:pointer;min-width:40px;min-height:36px;display:flex;align-items:center;justify-content:center;border:1px solid var(--line2,#d2dae3);border-radius:10px;font-size:18px}#proto .pr-more summary::-webkit-details-marker{display:none}'+
      '#proto .pr-pop{position:absolute;right:0;top:40px;z-index:5;background:var(--surface,#fff);border:1px solid var(--line2,#d2dae3);border-radius:10px;padding:6px;box-shadow:0 6px 18px rgba(0,0,0,.15);min-width:170px}#proto .pr-pop button{width:100%}'+
      '#proto#proto .pr-body.wide{max-width:1320px}#proto .pr-nav{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}#proto .pr-ni{display:flex;align-items:center;gap:10px;min-height:44px;font-weight:600;text-align:left;background:var(--surface,#fff)}#proto .pr-ni.on{border-color:var(--accent,#1f6feb);box-shadow:inset 3px 0 0 var(--accent,#1f6feb)}#proto .pr-bdg{font-size:12px;border-radius:99px;padding:1px 8px;background:var(--line,#e3e8ee);color:var(--muted,#5c6b7a)}#proto .pr-nav .pr-kick{flex-basis:100%}'+
      '@media(max-width:999px){#proto .pr-run{display:flex;flex-direction:column}#proto .pr-side{order:2}#proto .pr-nav{display:none}}'+
      '@media(min-width:1000px){#proto .pr-run{display:grid;grid-template-columns:280px minmax(0,1fr);gap:20px;align-items:start}#proto .pr-side{position:sticky;top:0}#proto .pr-nav{flex-direction:column;align-items:stretch}#proto .pr-ni{width:100%}#proto .pr-ctext{font-size:19px;max-width:70ch}}'+
      '#proto .pr-box summary,#proto .pr-list summary{cursor:pointer}'+
      '#proto label{display:flex;gap:8px;align-items:flex-start;font-size:14px;margin:8px 0}#proto .pr-ok{color:#1b7a3a;font-size:13px}#proto h3{font-size:14px;margin:14px 0 4px}';
      document.head.appendChild(st);
    }
    var LICT={bdi:'BDI : inventaire de dépression de Beck',bai:'BAI : inventaire d\'anxiété de Beck',asrs:'ASRS : repérage de l\'attention et de l\'agitation'};
    function testTitle(id){try{if(TM.tests[id])return TM.resolve(TM.tests[id],null).title}catch(e){}return LICT[id]||id}
    function nbPhase(i,ph){return (i.seances||[]).filter(function(s){return s.phase===ph}).length}
    function lastDate(i){var s=(i.seances||[]).slice().sort(function(a,b){return a.date<b.date?1:-1})[0];return s?s.date:null}
    function listView(){
      var h='<p class="pr-note">Un protocole est une suite de phases guidées. Le nombre de séances est modulable : un minimum et un écart conseillé protègent la consolidation, mais c\'est toi qui décides. Trames de départ à valider.</p>'+(dossier()?'<p><button type="button" class="pr-s" data-conseil="fiche">Conseiller : quelle fiche de pratique ?</button></p>':'');
      var I=insts();
      if(I.length){h+='<h3>En cours et terminés</h3>';I.forEach(function(i){var p=def(i.proto,i);if(!p)return;var n=(i.seances||[]).length;
        h+='<div class="pr-card pr-row"><span class="pr-grow"><b>'+esc(p.titre)+'</b><br><span class="pr-note">'+(i.statut==='fini'?'Terminé':'Phase '+(i.phase+1)+' sur '+p.phases.length+' : '+esc(p.phases[i.phase].titre))+' · '+n+' séance'+(n>1?'s':'')+(lastDate(i)?' · dernière le '+dstr(lastDate(i)):'')+'</span></span><button type="button" class="pr-p pr-s" data-pr="open" data-id="'+esc(i.id)+'">Ouvrir</button><button type="button" class="pr-s" data-pr="idel" data-id="'+esc(i.id)+'">Supprimer</button></div>'})}
      h+='<h3>Protocoles disponibles</h3><input type="search" id="prQ" placeholder="Chercher un protocole (tabac, sommeil, peur…)" autocomplete="off" style="width:100%;min-height:44px;margin:6px 0 10px"><div class="pr-row" style="margin-bottom:6px"><button type="button" class="pr-s" data-pr="expall">Tout déplier</button><button type="button" class="pr-s" data-pr="colall">Tout replier</button></div>';
      var G={},order=[];PROTOS.forEach(function(p){if(p.hidden)return;var t=p.theme||'Autres';if(!G[t]){G[t]=[];order.push(t)}G[t].push(p)});
      order.sort();
      /* 5.12.127 : dossier coché « Étudiant » : groupe « Pour un étudiant » en tête (les protocoles restent aussi dans leur thème). */
      if(typeof store!=='undefined'&&store&&store['f-etudiant']){var EP=['etudiant','etudeconcentration','examen','organisation','habitudes','erreurrebond'];G['Pour un étudiant']=EP.map(function(id){return PROTOS.filter(function(p){return p.id===id&&!p.hidden})[0]}).filter(Boolean);if(G['Pour un étudiant'].length)order.unshift('Pour un étudiant')}
      order.forEach(function(t){h+='<details class="pr-grp" open><summary class="pr-note" style="margin:10px 0 4px;cursor:pointer"><b>'+esc(t)+'</b> · '+G[t].length+'</summary>';
        G[t].forEach(function(p){var run=I.some(function(i){return i.proto===p.id&&i.statut!=='fini'});
          h+='<div class="pr-card pr-it" data-s="'+esc((p.titre+' '+t+' '+p.but).toLowerCase())+'"><b>'+esc(p.titre)+'</b> <span class="pr-note">minimum '+p.min+' séances · '+p.phases.length+' phases</span><div class="pr-note">'+esc(p.but)+'</div>'+(run?'<span class="pr-note">Déjà en cours pour ce dossier.</span>':'<button type="button" class="pr-p pr-s" data-pr="start" data-id="'+p.id+'">Démarrer</button>')+'</div>'});
        h+='</details>'});
      h+='<p class="pr-note" id="prNone" style="display:none">Aucun protocole ne correspond.</p>';
      return h;
    }
    /* 5.07 : état des envois d'un test ou d'un carnet depuis le démarrage du protocole (lu dans store.__envois, rien n'est enregistré en plus). */
    /* 5.12.169 : depuis un retour à une phase (« Phase précédente »), les envois comptent à partir de ce retour : les tests de la phase peuvent être renvoyés, les anciennes passations restent dans le dossier. */
    var enc=null;/* 5.12.171 : brouillon de message d'encouragement en fin de phase, proposé à Darius, jamais envoyé seul */
    function since(i){return (i&&i.back&&i.back[i.phase])||(i&&i.at)||''}
    function envOf(id,car,i){var L=(store.__envois||[]).filter(function(e){return e.t===id&&!!e.car===car&&(!i||(e.at||'')>=since(i))}).sort(function(x,y){return x.at<y.at?1:-1});var ap=window.afProto&&window.afProto.has()?window.afProto.state(car?'carnet':'test',id):null;if(ap&&(!i||ap.at>=since(i))&&(!L[0]||ap.at>(L[0].at||'')))return ap;return L[0]||null}
    function envTxt(e){
      var d=e.at?new Date(e.at).toLocaleDateString('fr-FR'):'';
      if(e.en)return e.car?'envoyé dans son espace le '+d+' · '+(e.cnt||0)+' envoi'+((e.cnt||0)>1?'s':'')+' reçu'+((e.cnt||0)>1?'s':''):(e.st==='attente'?'envoyé dans son espace le '+d+', pas encore reçu':'réponse reçue (envoyé dans son espace le '+d+')');
      if(e.car)return 'envoyé le '+d+' · '+(e.cnt||0)+' envoi'+((e.cnt||0)>1?'s':'')+' reçu'+((e.cnt||0)>1?'s':'');
      return e.st==='attente'?(e.exp&&e.exp<Date.now()?'lien expiré (envoyé le '+d+')':'envoyé le '+d+', pas encore reçu'):'réponse reçue (envoyé le '+d+')';
    }
    function sentCarnets(i,p){
      var ks=(CARN_BY[p.id]||[]).slice(),seen={};(store.__envois||[]).forEach(function(e){if(e.car&&(e.at||'')>=since(i)&&ks.indexOf(e.t)<0)ks.push(e.t)});
      return ks.filter(function(k){if(seen[k])return false;seen[k]=1;return envOf(k,true,i)}).map(function(k){return '<div class="pr-note">Carnet « '+esc(window.carnetTitle?window.carnetTitle(k):k)+' » : '+esc(envTxt(envOf(k,true,i)))+'</div>'}).join('');
    }
    function testCard(t,j,nxt,i){
      var e=envOf(t,false,i),ex=!!TM.tests[t],can=ex&&window.envoiTest&&!TM.tests[t].noSend,esp=ex&&window.afProto&&window.afProto.canTest(t),lbl=esp?'Envoyer dans son espace':'Envoyer par lien',chip,det='';
      if(!ex)chip='<span class="pr-st">Énoncés non saisis sur cet appareil</span>';
      else if(e){var att=e.st==='attente';chip='<span class="pr-st '+(att?'wait':'ok')+'">'+(att?'En attente de réponse':'Réponse reçue')+'</span>';det='<span class="pr-note">'+esc(envTxt(e))+'</span>'}
      else if(j===nxt)chip='<span class="pr-st now">À envoyer maintenant</span>';
      else chip='<span class="pr-st">À venir</span>';
      var main='',more='';
      if(ex){
        if(!e&&(can||esp)){main='<button type="button" class="pr-p pr-s" data-pr="tsend" data-id="'+esc(t)+'">'+lbl+'</button>';more='<button type="button" class="pr-s" data-pr="test" data-id="'+esc(t)+'">Remplir ici</button>'}
        else{main='<button type="button" class="pr-p pr-s" data-pr="test" data-id="'+esc(t)+'">Ouvrir</button>';if(can||esp)more='<button type="button" class="pr-s" data-pr="tsend" data-id="'+esc(t)+'">'+(e?(esp?'Renvoyer dans son espace':'Renvoyer par lien'):lbl)+'</button>'}
      }
      return '<div class="pr-tcard"><span class="pr-tn">'+(j+1)+'</span><div class="pr-grow"><b>'+esc(testTitle(t))+'</b><div>'+chip+(det?' '+det:'')+'</div></div>'+main+(more?'<details class="pr-more"><summary aria-label="Autres actions">⋯</summary><div class="pr-pop">'+more+'</div></details>':'')+'</div>';
    }
    function toolsBlock(p,f,i){
      var h='';
      var FT=tl(f);if(FT.length){var nxt=-1;FT.forEach(function(t,j){var e=envOf(t,false,i);if(nxt<0&&!e)nxt=j;if(e&&e.st!=='reçu'&&nxt<0)nxt=-2});
        h+='<h3 id="pr-a-tests">Tests de cette phase</h3><div class="pr-note" style="margin-top:0">Un à la fois, le suivant après le retour du précédent ; tu décides du rythme.'+(f.testsNote?' '+esc(f.testsNote):'')+'</div>'+FT.map(function(t,j){return testCard(t,j,nxt,i)}).join('');
        if(window.envoiPollNow)h+='<div class="pr-row" style="margin:6px 0"><button type="button" class="pr-s" data-pr="tcheck">Relever les réponses reçues</button></div>'}
      if(f.outils.length){h+='<details class="pr-card pr-box" id="pr-a-outils"><summary><b>Boîte à outils</b> <span class="pr-note">'+f.outils.length+' outil'+(f.outils.length>1?'s':'')+'</span></summary><div class="pr-row" style="margin-top:8px">'+f.outils.map(function(o){return '<button type="button" class="pr-s" data-pr="tool" data-id="'+o+'">'+esc(TOOLS[o][0])+'</button>'+(o==='carnets'&&window.envoiCarnet&&window.carnetList?(carnBtns(p.id,f)+'<button type="button" class="pr-s" data-pr="csend">'+(CARN_BY[p.id]?'Autre carnet':'Envoyer un carnet par lien')+'</button>'):'')}).join('')+'</div>'+(cpick&&window.carnetList?'<div class="pr-row" role="group" aria-label="Choisir le carnet à envoyer" style="margin-top:6px">'+window.carnetList().map(function(c){return '<button type="button" class="pr-s" data-pr="cgo" data-id="'+esc(c[0])+'">'+esc(c[1])+'</button>'}).join('')+'</div>':'')+'</details>'}
      h+=sentCarnets(i,p);
      return h;
    }
    /* 5.07 : CONDUITE d'une phase pas à pas (demande de Darius du 07/11/2026) : étapes du déroulé une par une avec chrono, repères horodatés, tests et carnets à portée de main,
       critères de passage ; la phase en cours est gardée dans i.run (reprise possible) et la séance enregistrée garde durée, étapes passées et repères. Rien n'est envoyé à l'IA. */
    var KM={Q:'Phrase de la personne',E:'Émotion',X:'À explorer',T:'Tâche donnée',V:'Vigilance'};
    var tickPr=0;
    function stepsOf(f){
      if(f.deroule&&f.deroule.length)return f.deroule.map(function(x){return [x[0],x[1]]});
      if(f.obtenir&&f.obtenir.length)return f.obtenir.map(function(x){return [x,'']});
      return [[f.titre,f.objectif||'']];
    }
    function elapsed(r){return Math.max(0,Math.round((Date.now()-new Date(r.start).getTime())/1000))}
    function ft(sec){var m=Math.floor(sec/60),x=sec%60;return ('0'+m).slice(-2)+':'+('0'+x).slice(-2)}
    function consigneTxt(f){return String(f.entre||'').replace(/^\s*Rien (d'obligatoire|de demandé|d'obligatoire à faire)\.?\s*/i,'').trim()}
    function consigne(f){var t=consigneTxt(f);return t?'<div class="pr-note" style="margin-top:8px"><b>Consigne libre pour le client :</b> '+esc(t)+'</div>':''}
    var NI={rep:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',tests:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12l2 2 4-4"/>',outils:'<path d="M14 7a4 4 0 0 0-5 5l-6 6 2 2 6-6a4 4 0 0 0 5-5l-3 3-2-2z"/>',crit:'<circle cx="12" cy="12" r="8"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>'};
    function navHtml(f,i,r){
      var ck=(i.crit&&i.crit[r.ph])||[],nc=f.criteres.filter(function(c,j){return ck[j]}).length,FT2=tl(f),nr=FT2.filter(function(t){var e=envOf(t,false,i);return e&&e.st==='reçu'}).length;
      var L=[['pr-a-rep','rep','Repères',(r.notes||[]).length?String((r.notes||[]).length):''],['pr-a-tests','tests','Tests',FT2.length?nr+'/'+FT2.length:''],['pr-a-outils','outils','Boîte à outils',f.outils.length?String(f.outils.length):''],['pr-a-crit','crit','Critères',nc+'/'+f.criteres.length]].filter(function(x){return x[0]==='pr-a-rep'||x[0]==='pr-a-crit'||x[3]});
      return '<nav class="pr-nav" aria-label="Aller à"><b class="pr-kick">Aller à</b>'+L.map(function(x){return '<button type="button" class="pr-ni" data-pr="jump" data-id="'+x[0]+'"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+NI[x[1]]+'</svg><span class="pr-grow">'+x[2]+'</span>'+(x[3]?'<span class="pr-bdg">'+x[3]+'</span>':'')+'</button>'}).join('')+'</nav>';
    }
    function runView(){
      var i=inst(sel);if(!i||!i.run)return detailView();
      var p=def(i.proto,i),r=i.run,f=p.phases[r.ph],S=stepsOf(f),k=Math.min(r.step,S.length-1),h='';
      var nDone=0;S.forEach(function(x,j){if(r.done[j])nDone++});
      h+='<div class="pr-hero"><div class="pr-kick">'+esc(p.titre)+'</div>'+
        '<div class="pr-ptitle">Contact '+(r.ph+1)+' sur '+p.phases.length+' : '+esc(String(f.titre).replace(/^(Contact|Phase|Séance)\s*\d+\s*:\s*/i,''))+'</div>'+(f.duree?'<div class="pr-note" style="margin:0">Durée prévue '+esc(f.duree)+'</div>':'')+
        '<div class="pr-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+S.length+'" aria-valuenow="'+nDone+'"><i style="width:'+Math.round(100*nDone/S.length)+'%"></i></div>'+
        '<div class="pr-row" style="margin-top:4px"><span class="pr-grow pr-note" style="margin:0">'+nDone+' étape'+(nDone>1?'s':'')+' sur '+S.length+' traitée'+(nDone>1?'s':'')+'</span><button type="button" class="pr-link" data-pr="rquit">Quitter, la conduite est gardée</button></div></div>';
      var cur=S[k];
      h+='<div class="pr-cur"><div class="pr-kick">Étape '+(k+1)+' sur '+S.length+'</div><div class="pr-ctitle">'+esc(cur[0])+'</div>'+(cur[1]?'<p class="pr-ctext">'+esc(cur[1])+'</p>':'')+
        '<button type="button" class="pr-p pr-big" data-pr="rstep" data-id="ok">'+(k===S.length-1?'Fait, terminer les étapes':'Fait, étape suivante')+'</button>'+
        '<div class="pr-row" style="margin-top:6px;justify-content:center">'+(k>0?'<button type="button" class="pr-link" data-pr="rstep" data-id="prev">Étape précédente</button>':'')+'<button type="button" class="pr-link" data-pr="rstep" data-id="skip">Passer cette étape</button></div></div>';
      var top=h;h='';
      var side='<details class="pr-card pr-list"'+(window.innerWidth>=1000?' open':'')+'><summary><b>Toutes les étapes</b></summary><ol class="pr-ol">'+S.map(function(x,j){var st=r.done[j];return '<li><button type="button" class="pr-li'+(j===k?' on':'')+'" data-pr="rgo" data-id="'+j+'"><span class="pr-dot '+(st==='ok'?'ok':st==='skip'?'sk':'')+'">'+(st==='ok'?'✓':st==='skip'?'–':(j+1))+'</span><span>'+esc(x[0])+(st==='skip'?' <i class="pr-note">(passée)</i>':'')+'</span></button></li>'}).join('')+'</ol></details>'+navHtml(f,i,r);
      if(k===0&&f.reprise&&f.reprise.length)h+='<details class="pr-card" open><summary><b>À reprendre de la séance précédente</b></summary><ul>'+f.reprise.map(function(x){return '<li class="pr-note">'+esc(x)+'</li>'}).join('')+'</ul></details>';
      var vg=(p.vigilance||[]).concat(f.bascule||[]);
      if(vg.length)h+='<details class="pr-card"><summary><b>Points de vigilance</b> <span class="pr-note">'+vg.length+'</span></summary><ul>'+vg.map(function(x){return '<li class="pr-note">'+esc(x)+'</li>'}).join('')+'</ul></details>';
      h+='<div class="pr-card pr-rep" id="pr-a-rep"><b>Repères de séance</b><div class="pr-note" style="margin-top:2px">Note une ligne, puis choisis ce que c\'est.</div><input type="text" id="pr-mark" maxlength="200" placeholder="Ce qui compte, en une ligne"><div class="pr-chips">'+Object.keys(KM).map(function(c){return '<button type="button" class="pr-s" data-pr="rmark" data-id="'+c+'">'+esc(KM[c])+'</button>'}).join('')+'</div>';
      if((r.notes||[]).length)h+='<ul class="pr-mk">'+r.notes.map(function(m,j){return '<li>'+(m.d?'<span class="pr-note">'+dstr(m.d)+'</span> ':'')+'<b>'+esc(KM[m.k]||m.k)+'</b> : '+esc(m.x)+' <button type="button" class="pr-link" data-pr="rmdel" data-id="'+j+'">Supprimer</button></li>'}).join('')+'</ul>';
      h+='</div>';
      h+=toolsBlock(p,f,i);
      if(window.scOpen)h+='<div class="pr-row" style="margin-top:8px"><button type="button" class="pr-s" data-pr="rsc">Ouvrir Séance (chrono, comptes rendus, EMDR)</button></div>';
      var ck=(i.crit&&i.crit[r.ph])||[];
      h+='<h3 id="pr-a-crit">Critères pour passer à la suite</h3>'+f.criteres.map(function(c,j){return '<label><input type="checkbox" data-pr-ck="'+j+'"'+(ck[j]?' checked':'')+' style="min-width:20px;min-height:20px;margin-top:2px"> '+esc(c)+'</label>'}).join('');
      h+=consigne(f);
      h+='<div class="pr-row" style="margin-top:14px"><button type="button" class="pr-p pr-big" data-pr="rend">Terminer et enregistrer la séance</button></div>';
      return '<div class="pr-run"><aside class="pr-side">'+side+'</aside><div class="pr-main">'+top+h+'</div></div>';
    }
    function startTick(){
      if(tickPr)clearInterval(tickPr);tickPr=0;
      var i=inst(sel);if(view!=='run'||!i||!i.run)return;
      return;
    }
    /* Reprise : ce qui reste de la dernière séance de ce suivi (étapes passées, repères à explorer ou tâches, critères non cochés) et l'état des envois. */
    function repriseCard(i,p){
      var S=(i.seances||[]).slice().sort(function(a,b){return (a.date+(a.id||''))<(b.date+(b.id||''))?1:-1}),l=S[0],L=[];
      if(i.run)return '<div class="pr-card"><b>Conduite en cours</b><div class="pr-note">Phase '+(i.run.ph+1)+', étape '+(Math.min(i.run.step,stepsOf(p.phases[i.run.ph]).length-1)+1)+'.</div><div class="pr-row"><button type="button" class="pr-p" data-pr="run">Reprendre la conduite</button></div></div>';
      if(!l)return '';
      if(l.skipped&&l.skipped.length)L.push('Étapes passées : '+l.skipped.join(' ; '));
      (l.marks||[]).filter(function(m){return m.k==='X'||m.k==='T'}).forEach(function(m){L.push(KM[m.k]+' : '+m.x)});
      var f=p.phases[i.phase],ck=(i.crit&&i.crit[i.phase])||[];
      if(f&&i.statut!=='fini'){var nc=f.criteres.filter(function(c,j){return !ck[j]});if(nc.length&&l.phase===i.phase)L.push('Critères pas encore cochés : '+nc.join(' ; '))}
      return '<div class="pr-card"><b>Reprise</b><div class="pr-note">Dernière séance le '+dstr(l.date)+' (phase '+(l.phase+1)+')'+'.'+(l.note?' '+esc(l.note):'')+'</div>'+(L.length?'<ul>'+L.map(function(x){return '<li class="pr-note">'+esc(x)+'</li>'}).join('')+'</ul>':'')+'</div>';
    }
    function detailView(){
      var i=inst(sel);if(!i)return listView();
      var p=def(i.proto,i),f=p.phases[i.phase],h='';
      h+='<div class="pr-row"><button type="button" class="pr-s" data-pr="back">Tous les protocoles</button></div>';
      h+=ageCard(i,p);
      h+='<div class="pr-steps">'+p.phases.map(function(ph,k){var n=nbPhase(i,k);return '<span class="pr-chip'+(k===i.phase&&i.statut!=='fini'?' on':n?' ok':'')+'">'+(k+1)+'. '+esc(ph.titre)+(ph.opt?' (facultative)':'')+(n?' · '+n:'')+'</span>'}).join('')+'</div>';
      h+='<details class="pr-card"><summary><b>Toutes les phases ('+p.phases.length+')</b></summary>'+p.phases.map(function(ph,k){return '<details class="pr-ph" style="margin:6px 0"><summary class="pr-note"><b>'+(k+1)+'. '+esc(ph.titre)+'</b>'+(ph.opt?' (facultative)':'')+'</summary><div class="pr-note">'+esc(ph.objectif||'')+'</div>'+(ph.duree?'<div class="pr-note"><b>Durée :</b> '+esc(ph.duree)+(ph.ecart?' · écart conseillé : '+ph.ecart+' jours':'')+'</div>':'')+(ph.criteres&&ph.criteres.length?'<ul>'+ph.criteres.map(function(c){return '<li class="pr-note">'+esc(c)+'</li>'}).join('')+'</ul>':'')+'</details>'}).join('')+'</details>';
      h+='<div class="pr-row" style="margin:6px 0"><button type="button" class="pr-s" data-pr="expall">Tout déplier</button><button type="button" class="pr-s" data-pr="colall">Tout replier</button></div>';
      var total=(i.seances||[]).length;
      h+='<p class="pr-note">'+total+' séance'+(total>1?'s':'')+' faite'+(total>1?'s':'')+' sur un minimum conseillé de '+p.min+'.'+(i.statut==='fini'?' Protocole terminé.':'')+'</p>';
      h+=repriseCard(i,p);
      if(enc&&enc.iid===i.id)h+='<div class="pr-card" id="pr-enc"><b>Un mot d’encouragement ?</b><div class="pr-note">Brouillon à relire et modifier : rien n’est envoyé sans ton clic.</div><textarea id="pr-enc-txt" rows="4" maxlength="600" style="width:100%">'+esc(enc.txt)+'</textarea><div class="pr-row" style="margin-top:6px">'+(window.afSetNote?'<button type="button" class="pr-p" data-pr="encsend">Mettre en message du mois</button>':'')+'<button type="button" data-pr="enccopy">Copier</button><button type="button" data-pr="encno">Plus tard</button></div></div>';
      if(i.statut!=='fini'){
        var nb=nbPhase(i,i.phase),ld=lastDate(i),ecart=f.ecart&&ld?days(ld,today()):null;
        h+='<div class="pr-card"><b>Phase '+(i.phase+1)+' : '+esc(f.titre)+'</b>'+(f.opt?' <span class="pr-note">(facultative)</span>':'')+'<div class="pr-note">'+esc(f.objectif)+'</div><div class="pr-row" style="margin:6px 0"><button type="button" class="pr-p" data-pr="run">'+(i.run?'Reprendre la conduite':'Conduire cette séance')+'</button></div>';
        if(f.ecart&&ld)h+='<div class="pr-note">'+(ecart<f.ecart?'Dernière séance il y a '+ecart+' jour'+(ecart>1?'s':'')+' ; écart conseillé : '+f.ecart+' jours.':'Dernière séance il y a '+ecart+' jours (écart conseillé : '+f.ecart+' jours).')+'</div>';
        h+=toolsBlock(p,f,i);
        function L(t,a){return a&&a.length?'<details class="pr-card"><summary><b>'+t+'</b></summary><ul>'+a.map(function(x){return '<li class="pr-note">'+esc(x)+'</li>'}).join('')+'</ul></details>':''}
        if(f.duree)h+='<div class="pr-note"><b>Durée :</b> '+esc(f.duree)+'</div>';
        h+=L('À reprendre de la séance précédente',f.reprise)+L('À obtenir',f.obtenir)+L('À observer',f.observer);
        if(f.deroule&&f.deroule.length)h+='<details class="pr-card"><summary><b>Déroulé</b></summary><ul>'+f.deroule.map(function(x){return '<li class="pr-note"><b>'+esc(x[0])+'</b> : '+esc(x[1])+'</li>'}).join('')+'</ul></details>';
        h+=consigne(f);
        if(f.prat)h+='<div class="pr-note"><b>Côté praticien :</b> '+esc(f.prat)+'</div>';
        h+=L('Si la séance bascule',f.bascule);
        var ck=(i.crit&&i.crit[i.phase])||[];
        h+='<div class="pr-note"><b>Critères pour passer à la suite</b></div>'+f.criteres.map(function(c,k){return '<label><input type="checkbox" data-pr-ck="'+k+'"'+(ck[k]?' checked':'')+' style="min-width:20px;min-height:20px;margin-top:2px"> '+esc(c)+'</label>'}).join('');
        h+='<div class="pr-note" style="margin-top:8px">Note de séance (facultatif)</div><input type="text" id="pr-note" maxlength="300" placeholder="Ex. a tenu 3 jours, envie forte le soir">';
        h+='<div class="pr-row" style="margin-top:10px"><button type="button" class="pr-p" data-pr="seance">Enregistrer la séance</button>'+(i.phase>0?'<button type="button" data-pr="prev">Phase précédente</button>':'')+'<button type="button" data-pr="next">'+(i.phase===p.phases.length-1?'Terminer le protocole':'Phase suivante')+'</button></div>';
        h+='<div class="pr-note">'+(nb?nb+' séance'+(nb>1?'s':'')+' dans cette phase. ':'')+'Tu peux refaire une phase autant de fois que nécessaire en enregistrant une autre séance.</div></div>';
      }
      if(p.vigilance)h+='<details class="pr-card"><summary><b>Points de vigilance</b></summary><ul>'+p.vigilance.map(function(x){return '<li class="pr-note">'+esc(x)+'</li>'}).join('')+'</ul></details>';
      if(p.ecartsHab)h+='<details class="pr-card"><summary><b>Où ce protocole s\'écarte de tes habitudes</b></summary><ul>'+p.ecartsHab.map(function(x){return '<li class="pr-note">'+esc(x)+'</li>'}).join('')+'</ul></details>';
      if(p.sources)h+='<details class="pr-card"><summary><b>Sources et niveau de preuve</b></summary><ul>'+p.sources.map(function(x){return '<li class="pr-note"><b>'+esc(x[1])+'</b> : '+esc(x[0])+'</li>'}).join('')+'</ul></details>';
      if(p.siFume)h+='<details class="pr-card"><summary><b>Si la personne fume</b></summary><ul>'+p.siFume.map(function(x){return '<li class="pr-note">'+esc(x)+'</li>'}).join('')+'</ul></details>';
      var S=(i.seances||[]).slice().sort(function(a,b){return a.date<b.date?1:-1});
      if(S.length){h+='<h3>Séances faites</h3>';S.forEach(function(s,k){h+='<div class="pr-row pr-note"><span class="pr-grow"><b>'+dstr(s.date)+'</b> · phase '+(s.phase+1)+' ('+esc(p.phases[s.phase]?p.phases[s.phase].titre:'')+')'+(s.note?' · '+esc(s.note):'')+'</span><button type="button" class="pr-s" data-pr="sdel" data-id="'+esc(s.id)+'">Supprimer</button></div>'})}
      h+='<div class="pr-row" style="margin-top:12px"><button type="button" data-pr="copy">Copier un résumé</button>'+(i.statut==='fini'?'<button type="button" data-pr="reopen">Rouvrir</button>':'')+'</div>';
      h+=suiteCard(i,p);
      return h;
    }
    function render(){
      var b=$x('pr-body');if(!b)return;
      var d=dossier();
      b.innerHTML=(d?'':'<p class="pr-note">Aucun dossier ouvert : ouvre ou crée la personne avant de démarrer un protocole.</p>')+(view==='run'?runView():view==='detail'?detailView():listView());
      var ban=$x('pr-ban');if(ban){ban.innerHTML=msg?'<span class="pr-grow">'+esc(msg)+'</span><button type="button" class="pr-link" data-pr="banx" aria-label="Fermer le message">Fermer</button>':'';ban.hidden=!msg}b.classList.toggle('wide',!!b.querySelector('.pr-run'));if(!b._spy){b._spy=1;b.addEventListener('scroll',function(){var best=null;['pr-a-rep','pr-a-tests','pr-a-outils','pr-a-crit'].forEach(function(k){var e=$x(k);if(e&&e.getBoundingClientRect().top<window.innerHeight*0.4)best=k});ov&&ov.querySelectorAll('.pr-ni').forEach(function(n){n.classList.toggle('on',n.dataset.id===best)})},{passive:true})}msg='';startTick();
    }
    function summary(i){
      var p=def(i.proto,i),L=[p.titre+' · '+dossier()+' · '+new Date().toLocaleDateString('fr-FR')];
      L.push('Séances : '+(i.seances||[]).length+' (minimum conseillé '+p.min+')');
      (i.seances||[]).slice().sort(function(a,b){return a.date<b.date?-1:1}).forEach(function(s,k){L.push((k+1)+'. '+dstr(s.date)+' · '+(p.phases[s.phase]?p.phases[s.phase].titre:'')+(s.note?' · '+s.note:''))});
      if(i.statut!=='fini')L.push('Phase en cours : '+(i.phase+1)+'. '+p.phases[i.phase].titre);else L.push('Terminé.');
      return L.join('\n');
    }
    function onClick(e){
      var t=e.target.closest&&e.target.closest('button');if(!t||!ov||!ov.contains(t))return;
      if(t.dataset.prClose){close();return}
      var a=t.dataset.pr,id=t.dataset.id;if(!a)return;
      if(a==='jump'){ov.querySelectorAll('.pr-ni').forEach(function(n){n.classList.toggle('on',n===t)});var el=$x(id);if(el){if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView({behavior:'smooth',block:'start'})}return}
      if(a==='banx'){msg='';var bb=$x('pr-ban');if(bb){bb.hidden=true;bb.innerHTML=''}return}
      if(a==='back'){view='list';render();return}
      if(a==='expall'||a==='colall'){ov.querySelectorAll('details').forEach(function(d){d.open=(a==='expall')});return}
      if(a==='open'){sel=id;view='detail';render();return}
      if(a==='idel'){if(!confirm('Supprimer ce protocole et ses séances enregistrées ?'))return;del(id);view='list';render();return}
      if(a==='sdel'){if(!confirm('Supprimer cette séance ?'))return;var i0=inst(sel);if(i0){i0.seances=(i0.seances||[]).filter(function(s){return s.id!==id});put(i0)}render();return}
      if(a==='tool'){var T=TOOLS[id];if(T&&typeof window[T[1]]==='function')window[T[1]]();else{msg='Outil indisponible ici.';render()}return}
      if(a==='tcheck'){msg='Vérification…';render();window.envoiPollNow().then(function(n){msg=n?n+' réponse'+(n>1?'s':'')+' reçue'+(n>1?'s':'')+' : à retrouver dans la liste des tests du dossier.':'Rien de nouveau pour l’instant.';render()},function(){msg='Vérification impossible pour l’instant.';render()});return}
      if(a==='csend'){cpick=!cpick;render();return}
      if(a==='cgo'){cpick=false;if(window.afProto&&window.afProto.canCarnet(id)){msg='Envoi…';render();window.afProto.sendCarnet(id).then(function(m){msg=m;render()});return}if(window.envoiCarnet)window.envoiCarnet(id);return}
      if(a==='tsend'){if(window.afProto&&window.afProto.canTest(id)){msg='Envoi…';render();window.afProto.sendTest(id).then(function(m){msg=m;render()});return}if(window.envoiTest)window.envoiTest(id);return}
      if(a==='test'){if(typeof tmCreate==='function'&&typeof tmSid==='function'){var se=tmCreate(id);location.hash='#/t/'+id+'/'+tmSid(se.id);close()}else{location.hash='#/tests';close()}return}
      if(a==='copy'){var i1=inst(sel);if(!i1)return;try{navigator.clipboard.writeText(summary(i1)).then(function(){msg='Résumé copié.';render()},function(){msg='Copie impossible sur cet appareil.';render()})}catch(x){msg='Copie impossible sur cet appareil.';render()}return}
      if(!dossier()){msg='Aucun dossier ouvert : ouvre ou crée la personne avant de démarrer un protocole.';render();return}
      if(a==='age'){var ia=inst(sel);if(!ia||(id!=='mineur'&&id!=='majeur'))return;if(ia.age&&ia.age!==id&&!confirm('Passer ce protocole en version '+id+' ? Les séances déjà faites restent.'))return;ia.age=id;put(ia);msg='Version '+id+' retenue.';render();return}
      if(a==='start'){var pr=def(id);if(!pr)return;var o={id:nid(),k:'i',proto:id,phase:0,seances:[],crit:{},statut:'cours'};put(o);sel=o.id;view='detail';msg='Protocole démarré.';render();return}
      var i=inst(sel);if(!i)return;var p=def(i.proto,i);
      if(a==='reopen'){i.statut='cours';put(i);render();return}
      if(a==='suite'){var q=def(id);if(!q)return;if(i.statut!=='fini'){if(!confirm('Terminer « '+p.titre+' » et passer à « '+q.titre+' » ?'))return;i.statut='fini';put(i)}
        var ex=insts().filter(function(x){return x.proto===id&&x.statut!=='fini'})[0];if(ex){sel=ex.id;msg='Protocole en cours repris.'}else{var o2={id:nid(),k:'i',proto:id,phase:0,seances:[],crit:{},statut:'cours',from:i.id};put(o2);sel=o2.id;msg='« '+q.titre+' » démarré ; les tests déjà passés restent dans le dossier.'}view='detail';render();return}
      if(a==='run'){if(!i.run||i.run.ph!==i.phase)i.run={ph:i.phase,start:nowIso(),step:0,done:{},notes:[]};put(i);view='run';render();return}
      if(a==='rquit'){view='detail';render();return}
      if(a==='rgo'&&i.run){i.run.step=+id;put(i);render();return}
      if(a==='rstep'&&i.run){var Sx=stepsOf(p.phases[i.run.ph]),kx=Math.min(i.run.step,Sx.length-1);if(id==='prev')i.run.step=Math.max(0,kx-1);else{i.run.done[kx]=(id==='ok'?'ok':'skip');i.run.step=Math.min(Sx.length-1,kx+1)}put(i);render();return}
      if(a==='rmark'&&i.run){var mi=$x('pr-mark'),tx=mi?mi.value.trim():'';if(!tx){msg='Écris d’abord le repère.';render();return}i.run.notes.push({d:today(),k:id,x:tx});put(i);render();return}
      if(a==='rmdel'&&i.run){i.run.notes.splice(+id,1);put(i);render();return}
      if(a==='rsc'){if(window.scOpen)window.scOpen();return}
      if(a==='rend'&&i.run){
        var rr=i.run,Sr=stepsOf(p.phases[rr.ph]),nok=0,sk=[];Sr.forEach(function(x,j){if(rr.done[j]==='ok')nok++;else sk.push(x[0])});
        var W2=[];if(sk.length)W2.push(sk.length+' étape'+(sk.length>1?'s':'')+' non faite'+(sk.length>1?'s':'')+' : elle'+(sk.length>1?'s':'')+' sera'+(sk.length>1?'ent':'')+' rappelée'+(sk.length>1?'s':'')+' à la prochaine séance.');
        if(W2.length&&!confirm(W2.join('\n')+'\n\nEnregistrer quand même ?'))return;
        var mk=rr.notes.filter(function(m){return m.k!=='V'}).map(function(m){return KM[m.k]+' : '+m.x}).join(' ; ').slice(0,300);
        var sl=window.scLink?window.scLink({i:i.id,ph:rr.ph,t:p.titre,marks:rr.notes}):null;(i.seances=i.seances||[]).push({id:'s'+Date.now().toString(36),date:today(),phase:rr.ph,note:mk,skipped:sk,marks:rr.notes.slice(),sid:sl||undefined});
        delete i.run;put(i);view='detail';msg='Séance enregistrée ('+nok+' étape'+(nok>1?'s':'')+' faite'+(nok>1?'s':'')+').';render();return}
      if(a==='seance'){var nt=$x('pr-note');(i.seances=i.seances||[]).push({id:'s'+Date.now().toString(36),date:today(),phase:i.phase,note:nt?nt.value.trim():''});put(i);msg='Séance enregistrée.';render();return}
      if(a==='encno'){enc=null;render();return}
      if(a==='enccopy'){var te=$x('pr-enc-txt'),tt=te?te.value:'';try{navigator.clipboard.writeText(tt).then(function(){msg='Message copié.';render()},function(){msg='Copie impossible sur cet appareil.';render()})}catch(x){msg='Copie impossible sur cet appareil.';render()}return}
      if(a==='encsend'){var te2=$x('pr-enc-txt'),t2=te2?te2.value.trim():'';if(!t2){msg='Le message est vide.';render();return}
        if(!window.afSetNote){msg='Envoi indisponible ici : copie le message.';render();return}
        msg='Envoi…';render();window.afSetNote(t2).then(function(m){if(/^Message du mois/.test(m||''))enc=null;msg=m;render()});return}
      if(a==='prev'){
        if(i.statut==='fini'||i.phase<1)return;
        var pf=p.phases[i.phase-1];
        if(!confirm('Revenir à la phase '+i.phase+' : '+pf.titre+' ?\nLes séances et les critères déjà enregistrés restent. Les tests de cette phase pourront être renvoyés ; les anciennes réponses restent dans le dossier.'))return;
        if(i.run)delete i.run;enc=null;
        i.phase-=1;i.back=i.back||{};i.back[i.phase]=nowIso();
        put(i);msg='Retour à la phase '+(i.phase+1)+' : '+pf.titre+'.';render();return}
      if(a==='next'){
        var f=p.phases[i.phase],nbp=nbPhase(i,i.phase),ck=(i.crit&&i.crit[i.phase])||[],ok=f.criteres.every(function(c,k){return ck[k]}),tot=(i.seances||[]).length,last=(i.phase===p.phases.length-1),W=[];
        if(!nbp)W.push('Aucune séance enregistrée dans cette phase.');
        if(!ok)W.push('Des critères ne sont pas cochés.');
        if(last&&tot<p.min)W.push('Le minimum conseillé est de '+p.min+' séances ; '+tot+' faite'+(tot>1?'s':'')+'.');
        var nx=p.phases[i.phase+1],ld=lastDate(i);
        if(!last&&nx&&nx.ecart&&ld&&days(ld,today())<nx.ecart)W.push('Écart conseillé avant la phase suivante : '+nx.ecart+' jours ; dernière séance il y a '+days(ld,today())+' jour(s).');
        if(W.length&&!confirm(W.join('\n')+'\n\nContinuer quand même ?'))return;
        var prevT=f.titre;if(last){i.statut='fini'}else{i.phase+=1}
        enc={iid:i.id,txt:last?'Bravo : tu as mené ce travail jusqu’au bout ('+p.titre.replace(/,? protocole (standard|long)$/,'')+'). Ce que tu as mis en place t’appartient maintenant. On fait le point ensemble à la prochaine séance.':'Bravo pour cette étape (« '+prevT+' »). La suite : « '+p.phases[i.phase].titre+' ». On en parle à la prochaine séance.'};
        put(i);render();return}
    }
    function onChange(e){var t=e.target;if(t.dataset&&t.dataset.prCk!=null&&t.dataset.prCk!==''){var i=inst(sel);if(!i)return;i.crit=i.crit||{};var arr=(i.crit[i.phase]||[]).slice();arr[+t.dataset.prCk]=!!t.checked;i.crit[i.phase]=arr;put(i)}}
    function onKey(e){if(e.key==='Escape')close()}
    function close(){enc=null;if(tickPr){clearInterval(tickPr);tickPr=0}if(ov){ov.remove();ov=null}document.removeEventListener('keydown',onKey)}
    function open(){
      if(ov)return;css();view='list';msg='';
      var I=insts().filter(function(x){return x.statut!=='fini'});if(I.length===1){sel=I[0].id;view='detail'}
      ov=document.createElement('div');ov.id='proto';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Protocoles');
      ov.innerHTML='<div class="pr-top"><h2>Protocoles'+(dossier()?' · '+esc(dossier()):'')+'</h2><button type="button" data-pr-close="1">Fermer</button></div><div class="pr-ban" id="pr-ban" role="status" hidden></div><div class="pr-body" id="pr-body"></div>';
      document.body.appendChild(ov);document.addEventListener('keydown',onKey);
      ov.addEventListener('click',onClick);ov.addEventListener('change',onChange);ov.addEventListener('input',function(e){if(e.target.id!=='prQ')return;var q=e.target.value.toLowerCase().trim(),n=0;ov.querySelectorAll('.pr-it').forEach(function(c){var ok=!q||c.getAttribute('data-s').indexOf(q)>-1;c.style.display=ok?'':'none';if(ok)n++});ov.querySelectorAll('.pr-grp').forEach(function(g){var vis=[].some.call(g.querySelectorAll('.pr-it'),function(c){return c.style.display!=='none'});g.style.display=vis?'':'none';if(q&&vis)g.open=true});var z=ov.querySelector('#prNone');if(z)z.style.display=n?'none':''});
      render();
    }
    /* résumé pour « Ma préparation » du centre de séance */
    window.protoBrief=function(){
      return insts().filter(function(i){return i.statut!=='fini'&&def(i.proto,i)}).map(function(i){var p=def(i.proto,i),f=p.phases[i.phase],n=(i.seances||[]).length;
        return {title:p.titre,step:'Phase '+(i.phase+1)+' sur '+p.phases.length+' : '+f.titre,sessions:n,min:p.min,objective:f.objectif,between:consigneTxt(f)}})};
    document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-proto]');if(b){e.preventDefault();if(b.closest('#seance')&&window.scClose)window.scClose();if(!window.protoAuto||!window.protoAuto())open()}});
    window.protoOpen=open;window.protoDefs=function(){return PROTOS};window.protoHors=function(){return ECART_HORS};window.protoCarnets=function(id){return (CARN_BY[id]||[]).slice()};
    /* 5.09 : à l'ouverture d'une personne, le protocole commencé (statut « cours ») se rouvre seul, sur la conduite en cours si elle existe, sinon sur la phase en cours (le plus récemment modifié si plusieurs). */
    window.protoPropose=function(){
      if(ov||!dossier()||$x('pr-propose'))return false;
      var I=insts().filter(function(x){return x.statut!=='fini'&&def(x.proto,x)}).sort(function(a,b){return (a.upd||'')<(b.upd||'')?1:-1});
      if(!I.length)return false;
      var i=I[0],p=def(i.proto,i),b=document.createElement('div');b.id='pr-propose';b.setAttribute('role','status');
      b.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:9980;max-width:520px;margin:0 auto;background:var(--surface,#fff);color:var(--text,#12202e);border:1px solid var(--line2,#d2dae3);border-radius:14px;padding:12px 14px;box-shadow:0 6px 24px rgba(0,0,0,.2)';
      b.innerHTML='<div style="font-size:14px"><b>Protocole en cours</b> · '+esc(dossier())+'<div class="pr-note" style="margin:4px 0 8px">'+esc(p.titre)+' · phase '+(i.phase+1)+(i.run?' · conduite en cours':'')+'</div></div><div style="display:flex;gap:8px"><button type="button" data-pp="go" style="min-height:44px;flex:1;border-radius:10px;border:0;background:var(--accent,#1f6feb);color:#fff;font:inherit;font-weight:600">Reprendre</button><button type="button" data-pp="no" style="min-height:44px;flex:1;border-radius:10px;border:1px solid var(--line2,#d2dae3);background:transparent;color:inherit;font:inherit;font-weight:600">Plus tard</button></div>';
      b.onclick=function(e){var t=e.target.closest('button');if(!t)return;b.remove();if(t.dataset.pp==='go')window.protoAuto()};
      document.body.appendChild(b);return true;
    };
    /* 5.12.09 : prochain envoi suggéré, pour tous les protocoles (lu dans les données d'un dossier : instance en cours, séance en cours, envois déjà faits depuis le départ ; rien n'est enregistré). Ordre : tests de la séance, puis carnets (`f.carn` de la séance, sinon ceux du protocole). */
    window.protoNext=function(d){
      var I=((d&&d.__proto)||[]).filter(function(x){return !x.deleted&&x.k==='i'&&x.statut!=='fini'&&def(x.proto,x)}).sort(function(a,b){return (a.upd||'')<(b.upd||'')?1:-1})[0];
      if(!I)return null;
      var p=def(I.proto,I),f=p.phases[I.phase];if(!f)return null;
      var E=d.__envois||[];
      function sent(id,car){return E.some(function(e){return e.t===id&&!!e.car===car&&(e.at||'')>=((I.back&&I.back[I.phase])||I.at||'')})}
      var items=[];
      tl(f).forEach(function(t){if(TM.tests[t]&&!TM.tests[t].noSend)items.push({kind:'test',id:t,label:testTitle(t)})});
      (f.carn?f.carn:CARN_BY[p.id]||[]).forEach(function(k){items.push({kind:'car',id:k,label:window.carnetTitle?window.carnetTitle(k):k})});
      var nx=items.filter(function(x){return !sent(x.id,x.kind==='car')})[0]||null;
      return {proto:p.titre.replace(/,? protocole (standard|long)$/,''),phase:I.phase+1,total:p.phases.length,titre:f.titre,next:nx,all:items.length>0&&!nx};
    };
    window.protoAuto=function(){
      if(ov||!dossier())return false;
      var I=insts().filter(function(x){return x.statut!=='fini'&&def(x.proto,x)}).sort(function(a,b){return (a.upd||'')<(b.upd||'')?1:-1});
      if(!I.length)return false;
      open();sel=I[0].id;view=I[0].run?'run':'detail';msg='Protocole repris là où tu t’étais arrêté.';render();return true;
    };

    window.protoDetail=function(id){var p=def(id);if(!p||p.hidden)return null;return {titre:p.titre,but:p.but||'',min:p.min,theme:p.theme||'',vigilance:p.vigilance||[],phases:(p.phases||[]).map(function(f){return {titre:f.titre,objectif:f.objectif||'',duree:f.duree||'',tests:(f.tests||[]).map(testTitle),criteres:f.criteres||[]}})}};
    window.protoCatalog=function(){return PROTOS.filter(function(p){return !p.hidden}).map(function(p){var kw=[];(p.phases||[]).forEach(function(f){kw.push(f.titre,f.objectif||'');(f.tests||[]).forEach(function(t){kw.push(t)})});return {id:p.id,titre:p.titre,theme:p.theme||'',but:p.but||'',n:(p.phases||[]).length,min:p.min,extra:kw.join(' ')}})};
    /* ouvre l'écran sur un protocole précis pour le dossier courant : reprend l'instance en cours ou en démarre une */
    window.protoStart=function(id){if(!def(id))return false;if(!ov)open();if(!dossier()){msg='Aucun dossier ouvert : ouvre ou crée la personne avant de démarrer un protocole.';render();return false}var ex=insts().filter(function(x){return x.proto===id&&x.statut!=='fini'})[0];if(ex){sel=ex.id;msg='Protocole en cours repris.'}else{var o={id:nid(),k:'i',proto:id,phase:0,seances:[],crit:{},statut:'cours'};put(o);sel=o.id;msg='Protocole démarré.'}view='detail';render();return true};
  })();
