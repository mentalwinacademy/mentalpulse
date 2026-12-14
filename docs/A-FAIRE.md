# ADN Win — à faire

Tout ce qui reste à faire, mis à jour le 10/12/2026. Rien n'est construit tant que Darius ne l'a pas demandé. Ajouter chaque nouvelle idée qu'il veut garder ; retirer une ligne quand elle est faite (en le notant dans `JOURNAL.md`).

## 1. À décider ou à fournir par Darius

### Fonctions proposées, en attente de son choix
- ~~Visionneuse PDF~~ : faite en 5.12.173 (option 1, pdf.js). À essayer sur iPhone, iPad et Android. Reste : lecture côté praticien, sélection de texte si besoin.
- **Régularité des exercices quotidiens d'un suivi** : points 1 à 3 et bande des carnets faits en 5.12.175 ; point 4 (côté personne : ses jours faits par exercice, sans compteur de série) fait en 5.12.178. Texte d'origine (10/12/2026) : Existant : « Je l'ai fait » (`supExoSave`, dépôt `kind:'fait'`, `xid`) ; le dossier (`afView`) montre date d'envoi, nombre de fois, dernière fois, netteté et contrôle de l'imagerie. Manque : les jours précis, la fréquence attendue, un signal d'arrêt. Proposition, point par point :
  1. fréquence par exercice choisie à l'envoi (chaque jour, ou n fois par semaine) ;
  2. bande des 28 derniers jours dans le dossier (fait / prévu non fait / non prévu), comme le point du jour, avec un taux sur 7 et 28 jours ;
  3. signal dans les retours de l'accueil (ex. « 3 jours sans exercice quotidien ») ;
  4. côté personne : ses jours remplis, sans compteur de série.
  Limites : déclaratif ; hors ligne, l'appui reste sur l'appareil jusqu'à la reconnexion.
  Même chose pour les carnets (11/12/2026, demande de Darius) : dans l'onglet Suivi, pour chaque carnet, bande des 28 derniers jours (jours remplis) et liste des dates sous « Voir » ; bouton « Voir » aussi pour les carnets envoyés par lien (carte « Envois par lien », aujourd'hui seulement « n envois reçus »). À faire avec la régularité des exercices, même bande.
- **Suivi des règlements des clients** : registre privé fait en 5.12.176 (points 2 et 3 ; le point 4 existe déjà dans « Accès et abonnements »). Reste le point 1 (lecture de l'état Stripe d'un client, à décider) et, pour les coachs, le registre de leurs propres athlètes (chantier coachs). Texte d'origine (10/12/2026) : Les clients paient hors appli, chacun un montant différent ; certains par abonnement mensuel créé directement dans Stripe. Proposition :
  1. clients Stripe : relier le dossier à la fiche client Stripe (e-mail) ; bouton « Vérifier les paiements » = action admin dans `functions/api/sup/[op].js` sur le modèle de `pay` (clé `STRIPE_KEY`), qui renvoie l'état de l'abonnement (actif / impayé / résilié), le montant, le dernier et le prochain paiement ; le serveur relaie sans rien garder ;
  2. autres clients (virement, chèque, espèces) : formule dans le dossier (forfait / séance / mois / année, montant, échéancier, suppléments), « Reçu le … » et moyen de paiement par échéance ; données locales, aucune facture émise (numéro saisi depuis son logiciel, comme Entreprise) ;
  3. page « Règlements » dans Suivi : à jour / à venir / en retard, totaux du mois et de l'année (plafond micro-entreprise) ; signal à l'accueil en cas de retard ;
  4. option : suspendre à la main l'accès en ligne d'un client en retard (jamais automatique, le serveur ne connaît pas les montants).
  À demander à Darius : les clients payés à la main règlent-ils au forfait avec échéances ou au mois ? veut-il le point 4 ? En attendant : filtre « En retard » des abonnements dans le tableau de bord Stripe.
- **Protocole et espace de suivi** (carte « Reprendre le protocole » sur Profil et Suivi : fait en 5.12.169 ; envoi dans « À faire maintenant » fait en 5.12.193) (11/12/2026, demande de Darius) :
  1. carte « Protocole en cours » avec « Reprendre » en haut des onglets Profil et Suivi de la fiche (aujourd'hui : seulement Outils, Plus, centre de séance, ou réouverture du dossier via `protoAuto`) ;
  2. quand la personne a un espace en ligne, les tests et carnets envoyés depuis le protocole vont dans son « À faire maintenant » (`af`, practitioner-access.js) au lieu d'un lien séparé (`envoiTest` / `envoiCarnet`, `store.__envois`) ; le protocole lit alors l'état dans les retours du suivi (`store.__recus`) comme il lit aujourd'hui `store.__envois` (`envOf`, `protoNext`) ; le lien reste pour les personnes sans espace. Attention : « À faire maintenant » = un test à la fois, 8 carnets, 10 exercices au plus.
- ~~**Protocole : bouton « Phase précédente »**~~ : fait en 5.12.169 (confirmation, séances et critères conservés, envois comptés depuis le retour, « Rouvrir » puis « Phase précédente » pour un protocole terminé). À reporter côté coach avec le chantier « même suivi ».
- **Être plus proche entre les séances** (11/12/2026, les six retenus par Darius, à construire) :
  1. ~~« Avant notre séance »~~ : fait en 5.12.171 (zone « Écrire à mon accompagnant » ; arrive dans « Ma préparation »). À essayer en vrai.
  2. ~~« Ce qu'on retient »~~ : fait en 5.12.171 (bouton « Envoyer dans son espace » de la Clôture ; la fiche arrive dans « Mes documents », pas dans « Mon suivi »).
  3. ~~« Un mot pour Darius »~~ : fait en 5.12.171 (même zone ; réponse par le « Message du mois », pas de réponse automatique).
  4. ~~« Sans nouvelles »~~ : fait en 5.12.172 (ligne dans « Reprises » de l'accueil, seuil 10 jours ; à essayer en vrai).
  5. ~~prochains rendez-vous~~ : fait en 5.12.170 (bilan avec heure, téléconsultation, bouton « Ajouter à mon agenda » .ics ; saisis dans le bloc de suivi du dossier). Fait aussi à la Clôture de séance en 5.12.192. 
  6. ~~fin de phase~~ : fait en 5.12.172 pour les protocoles (brouillon à relire, jamais envoyé seul). ~~fin d'objectif~~ : fait en 5.12.192 (case « Atteint » + brouillon d'encouragement dans le suivi du profilage).
- **Même suivi pour les coachs que pour Darius** (11/12/2026, principe posé par Darius) : [validation juridique faite par son épouse le 13/12/2026 ; tranche A serveur faite en 5.12.177 : op `coach`, `athl`, `own`, test d'étanchéité ; B1 ouvrir l'espace (5.12.180) et B2 « À faire maintenant » test / exercices / message du mois (5.12.181) faits ; B3 retours lus (5.12.182, relève automatique, aucune analyse automatique) ; carnets et fiches courtes faits en 5.12.183, documents faits en 5.12.184, point du jour allégé en 5.12.185, aperçu « Voir son espace » en 5.12.186 ; C conditions de l'athlète d'un coach faite en 5.12.179, D documents / point du jour / signaux faits en 5.12.184 à 5.12.187, E « Voir son espace » fait en 5.12.186 ; progrès, vue d'équipe, impression / tableur du point du jour et dépôt du planning (`plan`) faits en 5.12.195 ; reste : test réel sur Cloudflare ; la bande de régularité des carnets (5.12.192) est déjà commune, car `AthleteFollow.tsx` est partagé ; le protocole, le profilage et la Clôture de séance n'existent pas dans l'espace des coachs] le suivi qu'un coach du Mentorat a pour ses athlètes (espace des coachs, `CoachLanding.tsx` : `#/athletes`, `#/boite`, `#/suivi`) doit être exactement le même que celui de Darius pour ses sportifs (fiche : onglet Suivi, « À faire maintenant », carnets, exercices, documents, programme, point du jour, protocole, et tout ce qui est ajouté dans cette liste). Toute amélioration du suivi côté Darius se fait aussi côté coach, dans la même version. Première étape : faire l'inventaire des écarts actuels entre les deux et le soumettre à Darius. Limites à garder : chaque coach ne voit que ses athlètes ; les tests et outils restent ceux autorisés par son accès ; ce que l'athlète d'un coach remplit n'est jamais visible par Darius sans l'accord prévu (règle actuelle du point du jour). Raison (13/12/2026) : quand Darius explique un outil à un coach, le coach doit voir le même écran que lui (mêmes menus, mêmes noms, mêmes boutons) ; sinon l'explication ne correspond pas à ce que le coach a sous les yeux. Conséquence de construction : réutiliser les mêmes composants et les mêmes libellés des deux côtés, pas une version « coach » réécrite à part. Le coach doit aussi avoir « Voir son espace » (aperçu en lecture seule, sans trace) pour chacun de ses athlètes, identique à celui de Darius ; Darius ne lit jamais l'espace d'un athlète de coach (validé le 13/12/2026).
- ~~**Programme de compétition**~~ : ajustements validés pour le combat (5.12.86), les collectifs, golf, tennis, endurance (5.12.85) et le tir / arc (5.12.194) ; « Autre sport » garde le contenu de base.
- **Point du jour, lots suivants** : signaux, « Ce matin » et « Depuis la dernière séance » faits côté Darius (5.12.152 à 5.12.157) et pour les coachs eux-mêmes (5.12.155 à 5.12.158) ; reste côté athlètes d'un coach : voir « Même suivi pour les coachs » ci-dessus.
- ~~**Parents** : vouvoiement~~ : fait en 5.12.192.

### À fournir
- Grille biomécanique / Action Type (pages `motricite` et observation de terrain : ne rien inventer en attendant).

### À relire ou à valider
- Traductions de travail des outils cliniques (`phq9`, `gad7`, `isi`, `who5`, `swls`, `audit`, `fagerstrom`, `pcl5`) et des tests de la veille de décembre (APSQ, MTQ10, BMSS, Notre séance), contre les versions officielles.
- Textes « à relire » : variantes cabinet et coach des tests, tests propres à l'appli, refus scolaire, parcours entreprise, exercices EMDR, formulations génériques des tests fournis pour un sport (questionnaire de début de saison, profil de projet…).
- Textes sport du lot 5.12.107 (coéquipiers / équipe en sport individuel).
- Vraies pistes par test pour `planDraft` (82 tests sans `levers.weak`, 5.12.107).
- Licence des tests BDI / BAI / ASRS envoyés par lien : à vérifier par Darius.

### Juridique (relecture par son épouse avocate)
- Hébergement des données de santé (HDS non vérifié).
- CGU du Mentorat : article 5 (version cgu8), clause « pas de surveillance en temps réel ».
- Conditions de l'athlète suivi (`CGU_ATH`) : article 8 (version ath7).
- Politique de confidentialité.
- Conditions du parent (`CGU_PAR`), rôle du parent non client et accord du parent ; article IA des conditions des mineurs.
- Complément aux CGU : envoi d'un test par le coach accompagné à un athlète (`docs/COMPLEMENT-CGU-ENVOI-ATHLETE.md`).

## 2. À tester en vrai
- Point du jour, de bout en bout.
- Boîte aux lettres sur Cloudflare : envoi par lien, lien d'équipe (`functions/api/box/[id].js`), tests sous licence envoyés par lien.
- Rejet de la paume du cahier sur la Galaxy Tab S12+ (5.12.117).

## 3. Technique
- Limite de débit Cloudflare sur `/api/box/*` à configurer dans le compte (aujourd'hui : plafonds par IP en mémoire, approximatifs).
- Constructeur `likertTest`, conversion TypeScript des moteurs métier, schéma versionné du stockage Entreprise.
- Régénérer le catalogue des skills (`tools/catalogue/run.sh`) après chaque modification de test, fiche, protocole ou carnet.

## 4. Pistes ouvertes
- Import direct depuis Plaud dans la Séance (nécessite un accès à son compte).
- EMDR : IES-R, LEC-5, DES.
