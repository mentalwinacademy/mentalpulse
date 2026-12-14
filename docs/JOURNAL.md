## 5.12.215 — Test à demander : liste complète par thème (14/12/2026)
- `todoGroups` remplace `todoHits` (plafonné à 8) : tous les tests rangés par `TM_THEMES` (+ « Autres tests »), thèmes repliés sans saisie, dépliés et filtrés avec une saisie. `tools/todo-ux.cjs` vérifie que toute la liste est présente.

## 5.12.214 — Test à demander : tests du parcours coach sportif (14/12/2026)
- `todoList` / `todoOpts` appellent `cands(offre, true)` (tests `CSIDS` inclus) ; `bundleFor(..., todoId)` sert au coach `super` le seul fichier `test-coachsport-*` qui enregistre le test demandé (demande non faite), sans ouvrir le reste du parcours. « Choisir les tests » reste inchangé (parcours coach sportif seulement avec l'interrupteur `csp`).

## 5.12.213 — Test à demander : résultats cliquables (14/12/2026)
- La liste `datalist` ne s'ouvrait pas de façon fiable et « identit » correspondait à deux tests (message d'erreur sans issue). Les correspondances s'affichent maintenant en boutons sous le champ (`todopick:<id>`, `todoHits`), la saisie et le mot sont gardés dans `todoDraft` (champs contrôlés via `onInput`) pour survivre au rafraîchissement. Recette `tools/todo-ux.cjs`.

## 5.12.212 — Recherche dans « Test à demander » (14/12/2026)
- Liste déroulante remplacée par un champ de recherche avec `datalist` (nom du test, sans accents ni casse) ; la demande exige un nom exact ou une correspondance unique.

## 5.12.211 — Tests de coachs absents des listes de choix (14/12/2026)
- `cands('super')` excluait tout test dont `only` ne contenait que cabinet / coach, donc aussi les tests `only:['coach']` : absents de « Choisir les tests » et de « Test à demander ». Règle alignée sur `supCabOnly` du coach (exclu seulement si `cabinet` sans `coach`) ; les tests `CSIDS` du parcours coach sportif n'apparaissent que si l'interrupteur `csp` est actif (paramètre `csp` de `cands`).

## 5.12.210 — Test à demander : tous les tests (14/12/2026)
- `todoOpts` = `cands(offre)` (tous les tests des coachs, sans les tests réservés au cabinet) au lieu de la liste cochée ; le serveur ajoute le test demandé à `tests`.

## 5.12.209 — Mentorat : test demandé à un coach accompagné (14/12/2026)
- Champ `todo` de l'accès (`{id,m,at,done}`), posé par Darius seul (`set`, interdit au coach : `COACH_DENY`), ajoute le test à `tests` s'il est restreint, renvoyé par `app`, marqué `done` au dépôt (`dep` avec `tid`). Coach : carte `#sup-todo` (`supTodoCard`) sur le tableau de bord et la liste des tests, bouton « Faire ce test ». Darius : bloc « Test à faire maintenant » du dossier du coach (`data-ac="todo"` / `todoclr`). Pas pour les athlètes suivis (ils ont `af`).

## 5.12.208 — Coachs : date d'ouverture des espaces en ligne (14/12/2026)
- `supOnlDate` : date et heure d'ouverture (champ serveur `c`) dans la ligne de l'athlète et dans la liste des espaces orphelins (avec dernière ouverture ou « jamais ouvert par l'athlète »), pour choisir lequel supprimer en cas de doublon. L'ancien champ `x.at` n'existait pas côté serveur.

## 5.12.207 — Coachs : espaces en ligne orphelins et limite d'athlètes (14/12/2026)
- Rose (limite 5) voyait « limite atteinte » avec 2 athlètes : le serveur compte les accès `own` du coach ; `supCoachDel` ne supprimait que les données locales, l'accès restait. Corrigé : `supCoachDel` supprime aussi l'espace (`act:'del'`), et le bloc « Son espace en ligne » liste les espaces du serveur sans athlète local (`data-onl="orph"`) avec suppression. Cause probable des 3 orphelins de Rose : essais d'ouverture d'espace (aperçu / athlètes supprimés avant ce correctif).

## 5.12.206 — Parcours coach sportif pour un coach accompagné (14/12/2026)
- Demande de Darius : les coachs sportifs gardent leurs 7 tests et en auront d'autres, avec le même suivi que les coachs mentaux. Champ `csp` de l'accès (admin `set`, interdit au coach : `COACH_DENY`), `bundleFor(..., csp)` sert les fichiers `test-coachsport-*` à l'offre `super` quand `csp` est vrai ; `supSelfIds` ajoute `CS_SCORED` à la pratique (`supAutoOn` accepte `csp`) ; résultats jamais envoyés à Darius (comme les tests de pratique). Bouton « Parcours coach sportif » dans le dossier du coach. Tests : access-api, coach-nav-ux.

## 5.12.205 — Changer l'offre d'un coach (14/12/2026)
- Décision de Darius : les coachs sportifs ont le même suivi que les coachs mentaux, seuls leurs tests (leur pratique) diffèrent ; il construira plus tard des outils propres. Plutôt que de dupliquer le suivi dans l'espace coach sportif (risque : envoi des résultats des athlètes à Darius, cet espace étant personnel), un coach sportif passe en `super` : bouton `data-a="offre"` (AccessManagement.tsx / practitioner-access.js, `set offre` existait côté serveur).

## 5.12.204 — Coachs sportifs : « Vie quotidienne » pour leurs groupes (14/12/2026)
- Demande de Darius : les coachs sportifs accompagnent aussi des personnes en remise en forme. Le coach sportif n'a pas de liste d'athlètes (ses athlètes passent par des groupes) : `supGrpNew` propose `cabinet` (libellé « Vie quotidienne », `SUPSPQ`), avec type forcé « un seul athlète » ou « avec les noms ». Libellé aussi pour l'offre `coachsport`.

## 5.12.203 — Coachs : changer le sport d'un athlète (14/12/2026)
- `CoachPicker.tsx` : liste `#sp-cchg` sous l'athlète choisi ; `supCoachSport` (controller.js, clé `coach-sport`) met à jour `c.sport` et `f-sport` ; les passations gardent `se.sport`. Chez Darius, le champ Sport et `#tm-convert` existaient déjà.

## 5.12.202 — « Agir à sa place » : Darius prend la main sur l'espace d'un coach (14/12/2026)
- Décision de Darius (option 2, malgré la réserve sur la confidentialité : les CGU des athlètes d'un coach disent que seul le coach lit ses données, À FAIRE VALIDER par sa relecture juridique avant tout usage sur de vrais athlètes). Bouton `data-af-link="act"` (AccessManagement.tsx, handler practitioner-access.js) : ouvre `/superv/#@<code>~<clé>`.
- boot.html : mode `assist` = aperçu (stockage d'onglet, bandeau rouge) mais écriture permise : `sput` non bloqué, CGU et paiement et `dep` (envoi à Darius) restent factices, aucune suppression de dépôt (`/api/box` non GET et act `rdel` factices) ; seule l'op `app` porte `apercu` + `assist` + X-Admin.
- Serveur : `app` avec secret administrateur valide ajoute `{at}` à `r.interv` (20 max), renvoyé au coach (`interv`, 5 dernières) et affiché en tête de son tableau de bord (`supIntervNote`). Test dans access-api.test.ts. Limite connue : seule l'ouverture de session est journalisée, pas chaque action.

## 5.12.201 — Coachs : accès sans champ `offre` reconnu par l'op `coach` (14/12/2026)
- `functions/api/sup/[op].js` : l'op `coach` exigeait `offre === 'super'` explicite alors que l'ouverture de l'appli traite l'absence d'offre comme « super » : un ancien accès (Rose, 13/12) voyait le suivi ouvert mais recevait `acces` à la création d'un athlète. Hypothèse la plus probable de l'erreur, à confirmer chez Rose.

## 5.12.200 — Coachs : erreurs d'ouverture d'espace distinguées (14/12/2026)
- `supOnlErr` (superv controller.js) : `athl` (pas de nombre d'athlètes sur l'accès) et `acces` (accès non actif au niveau complet) ont chacun leur message, avec le code d'erreur, pour diagnostiquer un échec d'ouverture d'espace.

## 5.12.199 — Messages : fil de texte avec chaque personne suivie (14/12/2026)
- Décisions de Darius : fil partagé (athlète, accompagnant, et le parent rattaché pour un mineur : il ne veut pas exclure les parents de la conversation), texte seul, Darius et les coachs peuvent écrire à leurs coachés et inversement ; ce qui doit rester privé avec l'enfant ou les parents se dit de vive voix, hors de l'appli. Pas de chat instantané ni de notification poussée (PWA, attentes de réponse, urgences).
- Serveur (`functions/api/sup/[op].js`) : op membre `msg` (`list` / `put` / `del`, accès athlète ou parent rattaché), actes `mlist` / `mput` / `mdel` / `mclr` / `mlink` (Darius seul) / `mstat`, ajoutés aux `COACH_ACTS` sauf `mlink` / `mclr` ; messages `sup:m:<fil>:<horodatage>-<auteur>-<hasard>` chiffrés côté client (AES-GCM, clé du fil déposée chiffrée dans l'emplacement `fil` de chaque membre), auteur (`o` accompagnant, `a` athlète, `p` parent) fixé par le serveur, 300 messages par fil, 6000 caractères chiffrés, durée de vie 90 jours, effacés avec l'accès. Le fil est identifié par `fil` (aléatoire) dans l'accès de l'athlète et celui du parent rattaché ; `base.fil` annonce le fil à l'athlète. Chacun ne supprime que ses propres messages ; l'accompagnant supprime tout.
- Client : `src/core/messaging/thread.js` (`window.MWThread`, texte affiché par `textContent`, jamais interprété) ; Darius : bloc Messages sous le suivi (`msgMount`, clé `F:<accès>` avec les autres clés, « Rattacher un parent » via `adnFind`) ; coach : `supMsgCoach` (clé `fk` dans `store.__online`) ; athlète : menu Messages et page `#/messages` ; parent : carte « Messages » sur sa page. Le fichier `thread.js` est servi aux athlètes, parents et coachs avec suivi ouvert (garde dans `bundleFor`).
- Limite : un coach ne peut pas créer d'accès parent (règle existante) : pas de parent dans le fil d'un athlète de coach. Indicateur de messages non lus : chez l'athlète et le parent (menu, carte) ; pas encore à l'accueil de Darius.
- À faire valider juridiquement avant d'ouvrir le fil à des mineurs (conditions d'usage inchangées : `legal.py` non modifié, `VERSION` non changée).
- Piège rencontré : l'identifiant `sup-msg` existe déjà (message d'état du coach) ; le fil du coach utilise `sup-fil`.

## 5.12.198 — Coachs : tests réservés au cabinet fermés (14/12/2026)
- Décision de Darius : un test `only:['cabinet']` (clinique ou non) n'est jamais accessible à un coach (offre `super`) : `supCabOnly` / `supAllowed` (listes, envoi, adresse directe). Les tests `only` contenant aussi `coach` restent ouverts. Adaptation ou allègement pour les coachs : à voir plus tard.

## 5.12.197 — Coachs : accompagner des personnes dans la vie quotidienne (14/12/2026)
- Option A validée par Darius : dans l'espace d'un coach (offre `super`), le choix de sport « Vie quotidienne » (= sport `cabinet`, libellé remplacé côté coach seulement) est proposé à la création d'un athlète ; les formulations hors sport (variantes `cabinet`) s'appliquent. Pas proposé pour les groupes d'équipe (`SUPSPG`). Les tests `only:['cabinet']` (dont les outils cliniques) restent fermés aux coachs (`supTests`, `supSendable`) : option B à décider avec Darius, test par test.
- Limite connue : les textes cabinet parlent « d'accompagnant » ; à relire pour des coachs (option C).

## 5.12.196 — Coach : seuls nom, e-mail et téléphone obligatoires côté Darius (14/12/2026)
- Décision de Darius : pour ouvrir le suivi des athlètes d'un coach, il ne saisit que le nom, l'e-mail et le téléphone (`ident` : `identReady` dans `[op].js`) ; adresse, SIRET et médiateur deviennent indicatifs et sont remplis par le coach (nouvel acte `idset` de l'op `coach`, champ `idc` de son accès, carte « Mes informations professionnelles » du menu Abonnement ; `identOf` fusionne : `idc` d'abord, sinon ce que Darius avait saisi). Le téléphone n'est jamais renvoyé à l'athlète du coach ni écrit dans ses conditions. Un coach dont l'identité n'a pas de téléphone doit être complété par Darius avant de pouvoir ouvrir un athlète.
- Les conditions de l'athlète (`COACH_ID`) sont inchangées : un champ non rempli par le coach s'y affiche « (non renseigné) ». À faire valider juridiquement.
- Certificat plus exigé pour créer un athlète (décision de Darius : mentorat, c'est à lui de couper l'accès) ; les certificats restent déposables et vérifiables.
- Contrôles : `access-api.test.ts` (téléphone obligatoire, `idset`, pas de téléphone côté athlète), harnais `coach-nav-ux`.

## 5.12.195 — Même suivi pour les coachs : point du jour complet et planning (14/12/2026)
- Point du jour d'un athlète de coach (coach-supervise/legacy/controller.js) : `supPdjLoad(r, force, cid)` lit aussi `__faits` et `__moments` ; `supPdjProgress` (habitudes, outils, moments difficiles, comme `pdjView`) ; `supPdjTeam` : vue d'équipe des athlètes du même « Équipe ou groupe » (champ `eq` du dossier de l'athlète chez le coach, saisi dans « Son espace en ligne », 3 au moins, moyenne dès 3 réponses, sans nom dans les courbes) ; « Imprimer (PDF) » et « Tableur (CSV) » (`data-pdjp="print|csv"`), sans le bouton « Copier pour mes skills » ni les mots d'alerte de Darius (`lite`). `supDownload` accepte un type MIME.
- Planning : l'éditeur (`coaching-tools/planning/legacy/controller.js`) lit ses données par `PS()` (`window.planStore`, sinon le dossier ouvert) ; servi aux coachs par `build.py` (`planning.js`, garde dans `bundleFor` : niveau complet, offre `super`, `athl`) ; plans rangés par athlète dans `store.__planc[<dossier>]`, supprimés avec l'athlète ; `window.afPlanDeposit` côté coach (emplacement `plan` chiffré avec la clé de l'athlète, comme les documents), bloc « Planning » (`supPlView`, boutons Construire / Déposer / Retirer). Le dépôt à tout un groupe reste réservé à Darius.
- Harnais `coach-nav-ux` 203 (impression, tableur, vue d'équipe annoncée, éditeur du planning).
- Reste : test réel Cloudflare (dépôt `plan` chiffré lu par l'athlète du coach).

## 5.12.194 — Programme de compétition : tir / arc (14/12/2026)
- Ajustements validés par Darius le 14/12/2026 : `CP_STEPS.f.tir` (clé sport, famille précision hors golf) à J-28 (visualisation de l'échéance), J-21 (activation entre deux tirs et attente sur la ligne), J-14 (routine avant chaque tir, plans « si… alors… », imagerie), J-7 (séries avec enjeu), J-3 (repérage du stand, routine du matin) ; `CP_MID.tir` = étapes « Entre deux manches » et champ « Jours de compétition » (1 à 4), comme golf et tennis. Aucune correction technique du geste ni de la visée. « Autre sport » : inchangé (contenu de base).

## 5.12.193 — Protocole : envoi dans « À faire maintenant » (14/12/2026)
- `window.afProto` (practitioner-access.js : `has`, `canTest`, `canCarnet`, `state`, `sendTest`, `sendCarnet`) : si le dossier a un espace en ligne, les boutons du protocole (test de la phase, carnets liés) envoient dans « À faire maintenant » au lieu d'un lien ; sans espace, ou pour un test / carnet non autorisé là, le lien reste. État (envoyé, réponse reçue, nombre d'envois) lu dans l'accès et les retours (`envOf` du protocole), jamais dans `store.__envois`. Remplacement du test en cours : confirmation ; 8 carnets au plus.

## 5.12.192 — Vouvoiement des parents, régularité des carnets, rendez-vous à la Clôture, fin d'objectif (14/12/2026)
- Parents : `vous:true` passé au composant de passation (`RunState.vous`, `textPlaceholderVous`) et lu par `tmBilanHtml` (le bilan ne tutoie plus) ; textes de l'espace parent (`supDisclosure`, `Consent`, `CoachLanding`, carnet `parentobs`) au vouvoiement.
- Carnets : bande de régularité sur 28 jours dans la fiche Tests (`tmCarnetBande`, composant partagé `src/ui/follow/Bande.tsx`) et bouton « Voir » sur les envois par lien de carnet (`data-carnetview`, `window.carnetsOpen({only})`).
- Séance, Clôture : champ « Prochain rendez-vous » (`s.rdv`, `data-f="rdv"`), repris dans la fiche, le Markdown et l'impression.
- Fin d'objectif (profilage, page Suivi) : case « Atteint » sur chacun des 3 objectifs (`store.__plan.done`), brouillon d'encouragement à relire (« Mettre en message du mois » via `afSetNote`, « Copier », « Plus tard »), jamais envoyé seul ; « (atteint) » dans la synthèse.

## 5.12.191 — Préparer la vérification d'un certificat (13/12/2026)
- Bouton `data-cert="prep"` du panneau des certificats : copie une consigne (intitulé, organisme, date saisis par le coach, nom du coach) à coller dans Claude pour chercher la certification sur France Compétences ; aucun fichier ni appel IA depuis l'appli, rien n'est envoyé. Si le presse-papiers refuse, la consigne s'affiche dans un champ à copier. L'IA ne confirme jamais l'authenticité : la décision reste à Darius.

## 5.12.190 — Certificats : deux au plus (13/12/2026)
- Décision de Darius : deux certificats ou diplômes au plus par coach (`CERTN = 2` dans `[op].js`, deux emplacements dans `supCerts`). Un dépôt déjà fait dans les emplacements 3 à 6 n'existe pas encore (5.12.189 publiée quelques minutes avant).

## 5.12.189 — Certificats des coachs (13/12/2026)
- Demande de Darius : les coachs déposent leurs certificats, lui les voit et leurs athlètes aussi ; il vérifie auprès de France Compétences et marque « Vérifié » ou « Non vérifié » (formations non reconnues).
- Serveur (`functions/api/sup/[op].js`) : KV `sup:g:<empreinte du coach>:<n>` (n 1 à 6), PDF / PNG / JPEG ≤ 700 000 caractères base64, EN CLAIR (diplômes, pas de donnée de santé, pas de chiffrement de bout en bout). Actes coach `glist` / `gput` / `gdel` / `gget` (possibles avant l'ouverture de `athl`) ; actes administrateur `glist` / `gget` / `gvu` (`st` 1 vérifié, 2 non vérifié, `vu:false` remet à vérifier, `rn` référence) / `gdel` ; le coach ne se vérifie pas lui-même ; un nouveau dépôt remet `vu` à 0. Op athlète `cert` (code de l'athlète, seulement `r.own`, seulement si traité) ; `open` renvoie `coach.certs` (métadonnées des certificats traités). Création d'athlète par un coach refusée (`e:'cert'`, 409) sans au moins un certificat traité. `del` et `renew` du coach emportent ses certificats. Liste administrateur : `certN` / `certV` / `certX`.
- Écrans : coach, menu Abonnement, carte « Mes certificats » (`supCerts`, `#sup-certs`) ; Darius, bouton « Certificats du coach » (`data-ac="certs"`, panneau `#cert-panel`, `certOpen`) ; athlète, « Mes documents » (`supMyCoach`, `#sup-mycoach`).
- Tests : access-api 19 (certificats dans le test du coach), coach-nav-ux 196, practitioner-ux 126. Non testé sur un vrai Cloudflare ; la lecture de l'athlète n'a pas de scénario de navigateur.

## 5.12.188 — Identité du coach : médiateur facultatif (13/12/2026)
- Décision de Darius : le médiateur n'est plus exigé. Serveur (`ident` : nom, adr, siret, mail obligatoires ; `med` facultatif, ≤ 300), saisie de Darius (`a==='ident'`), conditions de l'athlète : `{{COACH_MED}}` vide devient « celui que le Coach lui indique par écrit » (`supCoSections`). Test `access-api` : coach sans médiateur accepté, athlète reçoit `med` vide.
- À noter pour Darius : un professionnel qui vend à des consommateurs doit en principe leur communiquer un médiateur de la consommation (Code de la consommation) ; point à voir avec son épouse. Le texte généré pour les pages statiques `/cgu/` n'est pas modifié.

## 5.12.187 — Même suivi pour les coachs, tranche D : signaux du point du jour (13/12/2026)
- `supPdjSince` / `supPdjTrend` (coach-supervise/legacy/controller.js) : résumé depuis la mise en route (pas de séance clôturée chez le coach) ; signaux par `PDJ.signals` avec la liste de mots de l'appli, sans états « Vu / Noté ». `PdjBlock` : « Copier pour mes skills » masqué en `lite`.
- Vérifié : la section « Abonnement » du coach n'affiche aucun montant ; `__reg` (règlements) n'est lu que par Darius (décision : jamais visible des athlètes ni des coachs).
- Harnais `coach-nav-ux` 193 (attente de la barre d'aperçu rendue robuste).
- Reste : progrès / vue d'équipe / impression du point du jour pour les coachs, test réel Cloudflare.

## 5.12.186 — Même suivi pour les coachs, tranche E : « Voir son espace » (13/12/2026)
- Bouton `data-onl="view"` dans `supOnline` : ouvre `/superv/#!<code>~<clé>` (aperçu existant depuis 5.12.133 : stockage de l'onglet seulement, envois bloqués, ouverture non comptée). Aucun changement serveur ni page.
- Harnais `coach-nav-ux` 192. Fin du chantier prévu ; restent signaux et « Depuis la dernière séance » du point du jour, règlements.

## 5.12.185 — Même suivi pour les coachs, tranche D : point du jour (13/12/2026)
- Côté coach (`supPdj*`, coach-supervise/legacy/controller.js) : réglage `af.pj` via `supAfSave(..., extra)` (le test et les exercices repartent avec), lecture par `sget` avec le code de l'athlète et la clé de `store.__online` (clé de synchro = SHA-256(clé + '|sync')), déchiffrée chez le coach seulement, rien gardé. `PdjBlock` : option `lite` (pas de mots d'alerte, d'impression ni de tableur) et `since` facultatif.
- Pas de changement serveur : `pj` passait déjà par `afOf`.
- Harnais `coach-nav-ux` 190 (réglage, arrêt, réponses chiffrées relues avec courbe et mot).
- Reste : signaux, « Depuis la dernière séance », progrès, vue d'équipe, impression / tableur pour les coachs ; règlements ; « Voir son espace ».

## 5.12.184 — Même suivi pour les coachs, tranche D : documents (13/12/2026)
- Côté coach (`supAd*` dans coach-supervise/legacy/controller.js) : emplacements `a01` à `a40`, `dlist` / `dput` / `dget` / `ddel` de l'op `coach`, chiffrement AES-GCM avec la clé de l'athlète (`store.__online`), bilan écrit ou fichier HTML / PDF (500 Ko), ouverture dans un iframe isolé (`sandbox` sans `allow-same-origin`) ou pdf.js (`supPdfView`). Composant partagé `AthleteFollow.tsx` : option `noCr` (pas de compte rendu de séance pour un coach).
- Aucun changement serveur : l'op `coach` autorisait déjà les actes documents, avec le contrôle `own`.
- Harnais `coach-nav-ux` 184 (dépôt chiffré, relecture, suppression ; l'erreur « serviceWorker / sandboxed » de l'iframe isolée est filtrée).
- Reste : point du jour, règlements, « Voir son espace ». Le dépôt `plan` (planning) n'est pas encore proposé aux coachs.

## 5.12.183 — Même suivi pour les coachs, tranche B2 suite : carnets et fiches courtes (13/12/2026)
- Décision de Darius : carnets permis aux coachs = sélection sportive (`COACH_CARN` dans `[op].js`, dupliquée `AFC_CARN` côté coach) ; fiches courtes : toutes sauf `planretour` et `matins` (`COACH_NOFICHE`). Le serveur refuse (400) tout autre carnet ou fiche dans un `set af` venu d'un coach (`scope`), Darius garde tout.
- Paquet du coach : `carnets.js` servi aussi quand `athl` > 0 (`bundleFor(..., athl)`), nouveau fichier `fiches.js` généré par `build.py` à partir de `AT_OUTILS` de practitioner-access.js (source unique) et servi aux coachs avec `athl` > 0.
- Côté coach : candidats carnets / fiches dans « À faire maintenant », relève des carnets (`carnetMerge` avec `cid` = dossier du coach pour ne rien mélanger entre athlètes), bandes de régularité des carnets, bouton « Voir » (`supAfSee`, notes en lecture seule). Tests : `coach-nav-ux` 180, `access-api` (carnet clinique et fiche d'école refusés pour un coach).
- Reste : documents, point du jour, règlements, « Voir son espace ».

## 5.12.182 — Même suivi pour les coachs, tranche B3 : retours de l'athlète (13/12/2026)
- Relève (`supOnlPoll`, coach-supervise/legacy/controller.js) : `inbox` de l'op `coach`, déchiffrement avec la clé de `store.__online`, rangement (`supOnlFile`) : test = passation du dossier du coach (`who` = repère, comme les tests par lien), « fait » et « mot » dans `store.__onlRec[<dossier>]`, puis `rdel`. Automatique avec `supAutoPoll` (décision de Darius : relève automatique oui, analyse automatique non : aucun dépôt Drive pour les athlètes d'un coach), bouton « Relever ses retours » en secours.
- `supAfView` lit les retours : test reçu, exercices faits, bandes 28 jours, image ; `noRet` n'est plus posé. « Ses mots » affichés. Harnais `coach-nav-ux` 175.
- Reste : carnets et fiches courtes (hors paquet du coach), documents, point du jour, règlements, « Voir son espace ».

## 5.12.181 — Même suivi pour les coachs, tranche B2 : « À faire maintenant » (13/12/2026)
- `AthleteFollow.tsx` déplacé de `portals/praticien/` à `src/ui/follow/` (partagé : le graphe d'entrées interdit aux portails externes de dépendre de `portals/praticien`) ; exporté par `entries/coach.tsx` (`ADNCoach.athleteFollow`). Options ajoutées à `Todo` : `noCar` (masque les carnets) et `noRet` (masque « en attente », « pas encore fait » et les bandes tant que les retours ne sont pas lus).
- `supAf*` (coach-supervise/legacy/controller.js, hôte `#sup-af` dans CoachLanding.tsx, sous `#sup-online`) : tests candidats = catalogue renvoyé par `list` (offre `athlete`, sans le suivi de la semaine), exercices = `TM_EXO_DEF` / `TM.exoLib` des tests présents dans le paquet du coach + respiration guidée ; envois par `POST /api/sup/coach` `set` avec `af` (`c:[]`, le serveur recontrôle `afOf`), fréquence `g`, retrait, bilan / téléconsultation / message du mois. Le démontage du composant passe par `ADNCoach.release` (vider l'hôte à la main cassait le montage suivant). Harnais : `coach-nav-ux` 173.
- Reste (B3 et suite) : lecture des retours (`inbox`, tests, « fait », bandes), carnets et fiches courtes (hors paquet du coach), documents, point du jour, règlements, « Voir son espace ».

## 5.12.180 — Même suivi pour les coachs, tranche B1 : l'espace en ligne de l'athlète (13/12/2026)
- `supOnline` (coach-supervise/legacy/controller.js) : bloc `#sup-online` de la vue « Mes athlètes » (hôte posé dans CoachLanding.tsx) ; réservé aux accès avec `athl` > 0 (`SUPI.athl`, `SUPI.identOk` renvoyés par le serveur dans `app`) ; création par l'op `coach` (`create` avec le repère du dossier local, case « mineur »), clé AES générée sur place et gardée dans `store.__online[<dossier>]` (copie chiffrée du coach, `syPush`), lien `/superv/#<code>~<clé>` copié par le coach (marque `envoi`), état lu par `list` (conditions acceptées, dernière ouverture), suppression par `del` avec confirmation. Messages explicites si limite atteinte (409 `limite`) ou identité absente (409 `ident`). Test : coach-nav-ux (sans quota / sans identité / ouvert : création mineur sans clé envoyée, lien avec clé, copie marquée envoyée, clé gardée, état relu, suppression). Reste : « À faire maintenant » (test, exercices, carnets), documents, point du jour, retours, règlements, aperçu « Voir son espace ».

## 5.12.179 — Même suivi pour les coachs, tranche C : conditions de l'athlète d'un coach (13/12/2026)
- `src/legal.py` : `CGU_COACH` (athlète majeur) et `CGU_COACH_MIN` (représentant légal, dérivé comme `CGU_MIN`), versions `VERSION_COACH` = 2026-12-13-co1 et `VERSION_COACH_MIN` ; texte rédigé dans un Claude Doc, validé par Darius après relecture de son épouse. Le coach est responsable du traitement, Darius sous-traitant technique ; prix, rétractation et résiliation hors appli (contrat coach / athlète) ; aucune IA ; fin de l'accès du coach = 30 jours pour enregistrer ses résultats ; majeurs et mineurs. Jetons `{{COACH_NOM}}`, `{{COACH_ADR}}`, `{{COACH_SIRET}}`, `{{COACH_MAIL}}`, `{{COACH_MED}}` remplacés à l'affichage (`supCoSections`). Pages publiques `/cgu-coach-athlete/` et `/cgu-coach-mineur/` (jetons génériques).
- Serveur : champ `ident` de l'accès du coach (admin `set ident`, cinq champs obligatoires, e-mail contrôlé, jamais réglable par le coach : `COACH_DENY`) ; `create` par un coach refusé sans identité (409 `ident`) ; `open` / `app` d'un athlète qui porte `own` renvoie `coach` (identité de SON coach). Mineur permis à la création par un coach. Bouton « Identité du coach… » sous « Ses propres athlètes ». Tests : access-api (19), recipient-ux (conditions propres, identité, souscripteur du mineur, pas le forfait de Darius). Reste : écran « Mes athlètes » du coach (tranche B).

## 5.12.178 — Régularité côté personne suivie (13/12/2026)
- `supPdjProg` (coach-supervise/legacy/controller.js) : section « Mes exercices, jour par jour » : par exercice de la boîte à outils, 28 points (jours où un « Je l'ai fait » `store.__faits` ou un vrai moment `__pdj` moments existe), total « N jours sur 28 », message sans culpabilité ; pas de série ni de note ; masqué pour un exercice jamais fait. Test : pdj-ux (97).

## 5.12.177 — Même suivi pour les coachs, tranche A : serveur (13/12/2026)
- Chantier « même suivi pour les coachs » (validation juridique faite par l'épouse de Darius, 13/12). Serveur `functions/api/sup/[op].js` : nouvelle op `coach` (code personnel du coach au lieu du secret administrateur) qui réutilise les actions d'administration (`COACH_ACTS` : list, inbox, rdel, create, dlist, dput, dmeta, dget, ddel, del, renew, set) avec une portée `scope` : le coach doit être actif, non expiré, offre `super` / `coachsport`, niveau complet, et porter `athl` (entier 1 à 200 posé par Darius, `set athl`) ; ses athlètes portent `own` = empreinte du coach ; toute action sur un accès sans ce `own` répond 404 ; la liste et la relève (`inbox`, `rdel`) sont filtrées ; création forcée (offre athlete, niveau complet, hors appli, sans mail, pas de parent) et limitée à `athl` (409 `limite`) ; champs interdits ignorés (`COACH_DENY` : niveau, offre, tests servis, hors, athl, par, abo, essai…) ; pas de coffre, pas de paiement. Réglage « Ses propres athlètes » dans la page des comptes (AccessManagement.tsx, bouton `athl`). Test : `tools/access-api.test.ts` (19 tests, dont étanchéité entre coachs et avec Darius). Reste : écran du coach (accès, « À faire maintenant »), clés de ses athlètes gardées chez lui, conditions d'usage de l'athlète d'un coach, puis carnets, documents, point du jour, retours, aperçu « Voir son espace ».

## 5.12.176 — Règlements : registre privé des paiements (13/12/2026)
- Demande de Darius (`docs/A-FAIRE.md`, suivi des règlements ; « ça reste privé »). Nouvel outil `src/coaching-tools/reglements/legacy/controller.js` (`window.regOpen`, `regLate`, `regState`), carte « Règlements » du catalogue (rubrique « Gérer », ajoutée à `TOOL_GROUPS`), action `reglements` dans la navigation. Données dans le dossier de la personne : `store.__reg` = `plan` (mode mois / forfait / seance / stripe, montant, n, jour, debut, fin, note) et paiements `t:'p'` (d, m, moy, ref) ; fusion par id (`practitioner-db.js`) et contrôle d'import (`backup/runtime/controller.js`) ; jamais envoyé à l'IA ni au serveur, aucun champ dans l'espace de la personne. Calcul : échéances dues (mois : au jour choisi ; forfait : n échéances mensuelles égales, la dernière absorbe l'arrondi) comparées au total reçu ; retard et date depuis laquelle. Accueil : ligne « Règlement en retard » (priorité 2, clé `pid|reg|<date>`). Test : `tools/reglements-ux.cjs` (19 contrôles) ; `praticien-nav-ux` : Outils passe à cinq rubriques. Non fait : lien avec la fiche client Stripe (action admin de lecture sur le modèle de `pay`, à décider) ; suspension manuelle de l'accès en ligne (existe déjà dans « Accès et abonnements »).

## 5.12.175 — Régularité des exercices et des carnets (13/12/2026)
- Demande de Darius (`docs/A-FAIRE.md`, régularité, points 1 à 3 et bande des carnets). Serveur : `afOf` accepte `g` (1 à 6 fois par semaine, absent = chaque jour) par exercice. practitioner-access.js : `afBande` (28 jours, f / m / n / x), `afView` ajoute `g`, `band`, `r7`, `e7`, `r28` aux exercices et `band`, `r7`, `r28` aux carnets (dates de `store.__carnets`), écouteur `change` sur `[data-af-freq]` (envoie `g` par `afSave`), `window.supExoStale(n)` (exercice « chaque jour » envoyé depuis n jours sans « Je l'ai fait » ; accès athlète actif) ; ligne « Exercice quotidien » (priorité 2, clé `pid|ex|<jour>`) dans `renderFollowups`. `AthleteFollow.tsx` : `Bande`, sélecteur de fréquence. Test : section 2b de `tools/pdj-ux.cjs`. Non fait : point 4 (côté personne : ses jours remplis, sans série) ; hors ligne le retour reste sur l'appareil jusqu'à la reconnexion.

## 5.12.174 — Lecture des PDF côté praticien (13/12/2026)
- Demande de Darius : la visionneuse existe aussi dans son appli. `showPdf` / `pdfBlobOpen` dans practitioner-access.js (même rendu pdf.js que l'espace de la personne, plein écran, « Télécharger » / « Fermer ») utilisés par `adOpen` (dossier d'un athlète suivi) et `docsOpen` (coach accompagné) ; `window.adnShowPdf` exposé pour le test. Service worker : `/superv/pdfjs/` servi cache d'abord (exception placée avant l'exclusion de `/superv/`), et les deux fichiers pdf.js ajoutés à `ASSETS` (src/build.py) : lecture hors ligne, installation de la version plus lourde d'environ 1,8 Mo. Test : `tools/pdf-praticien-ux.cjs` (lecture, bouton Télécharger, fermeture, cache, lecture hors ligne).

## 5.12.173 — Lecture des PDF dans l'espace de la personne (13/12/2026)
- Demande de Darius (visionneuse PDF, option 1 de `docs/A-FAIRE.md`). pdf.js 4.10.38 (build `legacy`, Apache 2.0) copié dans `public/superv/pdfjs/` (`pdf.min.mjs`, `pdf.worker.min.mjs`, `LICENSE`) ; chargé par `import()` seulement à l'ouverture d'un PDF (`supPdfView`, coach-supervise/legacy/controller.js) : pages dessinées sur des canevas (largeur du conteneur, résolution ≤ 2×, 100 pages au plus), `isEvalSupported:false`, `enableScripting:false`, document gardé en mémoire. CSP inchangée (`script-src 'self'`, `worker-src 'self'`, `object-src 'none'`). `CoachLanding.tsx` : « Lire » proposé aussi pour un PDF (deux listes). `/superv/` n'est jamais mis en cache par le service worker : la lecture demande une connexion, sinon repli « Télécharger ». Test : `tools/pdf-ux.cjs` (PDF de deux pages fabriqué, chiffré comme l'appli de Darius, CSP réelle appliquée, 390 et 820 px). À essayer sur iPhone, iPad et Android réels. Non fait : sélection de texte, zoom dédié, lecture côté praticien (ses PDF déposés s'ouvrent toujours par téléchargement).

## 5.12.172 — « Sans nouvelles » et encouragement de fin de phase (13/12/2026)
- Lot 2, points 4 et 6. `supSansNouvelles(n)` (practitioner-access.js) : accès athlète actif, créé depuis plus de n jours, dernier retour = max des `__recus` du dossier, du point du jour déjà chargé (`PDJC`) et de la création ; ligne « Sans nouvelles » dans `renderFollowups` (navigation/controller.js, priorité 2, clé `pid|sn|<jour du dernier retour>`, mêmes « Plus tard » / « Masquer »). La liste des accès n'est chargée qu'à l'accueil (`pdjMatin`) : après son chargement, `inboxRefresh` redessine l'accueil. Protocole : `enc` (brouillon proposé au passage de phase ou à la fin, carte `#pr-enc`), `window.afSetNote` (champ `note` = « Message du mois », confirmation avant de remplacer) ; jamais envoyé seul. Test : `praticien-nav-ux.cjs` (brouillon, pas d'envoi sans espace, « Plus tard »). « Sans nouvelles » non testé de bout en bout (dépend de la liste des accès en ligne). Côté coach : à reporter avec le chantier « même suivi ».

## 5.12.171 — « Ce qu'on retient », « Avant notre séance », « Un mot » (13/12/2026)
- Lot 2, points 1, 2 et 3. Séance (`SessionCentre.tsx`, `seance/legacy/controller.js`) : bouton `sendfiche` (relecture par confirm, puis `window.afDepositFiche` de `practitioner-access.js` : lit `dlist`, prend le premier emplacement `aNN` libre, dépôt chiffré kind `cr`, rien remplacé). Espace de l'athlète : `WriteBox` (CoachLanding.tsx, sous « À faire maintenant ») ; `supMotSend` dépose `{kind:'mot', sub:'avant'|'mot', txt ≤ 1000}` par `supDeposit` ; refusé en aperçu ; mention 15 / 3114. Réception : `recvFile` range `ent.kind='mot'` (`sub`, `txt`), jamais `sqQueue` (rien vers Drive ni IA) ; `AthleteFollow.tsx` : bloc « Ses mots » (12 derniers) ; `afAvant()` alimente la carte « Ce qu'elle veut aborder » de « Ma préparation » (10 jours, 3 max). Réponse : « Message du mois » existant (pas de messagerie). Tests : `pdj-ux.cjs` (présence, mention 3114, message vide refusé). Pas de test de bout en bout du dépôt (à essayer en vrai avec un lien d'athlète). Côté coach : à reporter avec le chantier « même suivi ».

## 5.12.170 — Prochains rendez-vous dans l'espace de suivi (13/12/2026)
- Lot 2 (« être plus proche entre les séances », point 5). Serveur `functions/api/sup/[op].js` : champs `bilanH` (HH:MM) et `tele` (`YYYY-MM-DDTHH:MM`, heure locale) de l'accès, écrits par `set`, rendus dans `mois`. `AthleteFollow.tsx` + `practitioner-access.js` : champs « Prochain bilan (date et heure) » et « Prochaine téléconsultation ». Espace de l'athlète : composant `NextMeetings` (CoachLanding.tsx) aux trois endroits où s'affichait « Prochain bilan », bouton « Ajouter à mon agenda » (`supRdvIcs`, .ics en heure locale de l'appareil, rappel 1 h avant, `onChange('ics-rdv')`) ; téléconsultation passée masquée (`supRdvText`). Tests : `access-api.test.ts` (set / lecture / refus des formats), `pdj-ux.cjs` (affichage et bouton). Pas de lien visio ni d'envoi de rappel automatique (l'appli ne notifie pas). Côté coach : à reporter avec le chantier « même suivi ».

## 5.12.169 — Protocole : carte de reprise et « Phase précédente » (13/12/2026)
- Demande de Darius (lot 1 de `docs/A-FAIRE.md`). `protocoles/legacy/controller.js` : bouton `data-pr="prev"` (confirmation, `i.phase` - 1, `i.run` effacé, `i.back[phase]` = date du retour) ; `since(i)` remplace `i.at` dans `envOf`, dans la liste des carnets envoyés et dans `protoNext` : les envois comptent depuis le retour à la phase, donc les tests se renvoient, les anciennes passations restent. Séances et critères conservés. Protocole terminé : `Rouvrir` existant puis « Phase précédente ». `engine.js` : état `protos` (= `protoBrief()`) passé au catalogue ; `QuestionnaireCatalogue.tsx` : carte `#tm-proto-resume` (onglets Profil et Suivi seulement) avec `data-proto` (même ouverture que le menu : `protoAuto`). Partie coach : à reporter avec le chantier « même suivi que Darius » (aucun protocole côté coach aujourd'hui).

## 5.12.168 — Changer le type d'un dossier coach / client (10/12/2026)
- Demande de Darius (coach technique créé en Mentorat, test déjà rempli, à suivre d'abord au cabinet puis à repasser en Mentorat). Bouton `#tm-convert` dans « Gérer ce dossier » (coach ↔ cabinet) : marque chaque passation sans `sport` avec l'ancien type (`se.sport`), puis change `f-sport`. `TM.resolve` lit `session.sport` avant `sport()` : une passation garde ses formulations d'origine. Les tests de l'ancien espace qui ont des passations restent listés (`tmAv`, champ `past` : sans « Nouvelle passation » ni envoi, hors favoris). Accès en ligne non converti. Plutôt qu'un onglet personnel, qui mélangerait les deux cadres (découplage 2.63.0). Contrôles : praticien-nav-ux.

## 5.12.167 — « Fermer » de l'aperçu sur tablette (09/12/2026)
- Signalé par Darius : le « Fermer » du bandeau de l'aperçu (« Voir son espace ») ne faisait rien sur tablette : `window.close()` est refusé quand l'onglet n'est pas fermable par la page (appli installée, iPad). `window.__apClose` (boot.html) essaie, puis affiche la consigne et masque le bouton. Bandeau mesuré (`--ap-h`, classe `ap-mode`) : onglets du téléphone et barre latérale de la tablette remontés au-dessus. Vérification de tous les « Fermer » plein écran du praticien (clic réel, rien par-dessus) dans praticien-nav-ux (260) ; aperçu dans coach-nav-ux (140).

## 5.12.166 — « Retour » = page précédente (09/12/2026)
- Décision de Darius : « Retour » ramène à la page consultée juste avant ; « Retour à … » mène à la page nommée. Praticien : pile `NAVH` (sessionStorage `adnwin_navh`, 60 entrées, `{h, d}` = adresse et dossier), `navNote` (appelé avec `headerContext`), `navBack` (rouvre le dossier de la page, sinon `parentRoute`), libellé « Retour à la page précédente ». Coachs et athlètes suivis : `SUPH`, `supNavNote`, liens `a[data-back]` (sinon `supBackHref`). Contrôles : praticien-nav-ux (152), coach-nav-ux (135).

## 5.12.165 — Une seule page Outils (étape 4) (09/12/2026)
- `catalogue.ts` : champ `group`, outils ajoutés (bibliothèque, exposition, arrêt, carnets), `TOOL_GROUPS`, `allTools` (tous les outils autorisés, hors entreprise) ; `CoachingTools.tsx` rangé par rubrique avec recherche et mention « Cabinet » ; actions `lib` / `expo` / `arret` / `carnets` relayées aux gestionnaires existants. Fin de la refonte de la navigation du praticien (étapes 1 à 4). Contrôles : praticien-nav-ux (136).

## 5.12.164 — Onglets de la fiche (étape 3) (09/12/2026)
- `#dosTabs` pour tous les dossiers : Profil `#/tests/profil`, Bilan `#/joueur` (athlètes), Tests `#/tests`, Séances (`data-seances` → `scOpen('hist')`), Suivi `#/tests/suivi`, Documents `#/p/rapport` (athlètes). `CatalogueState.section` (lu dans le hash par `tmViewList`) et attribut `data-section` : la page des tests ne montre que la partie de l'onglet (CSS, les blocs restent montés pour `supAthMount` / `supCoachMount`), `.cat-suivi`, `.cat-suivi-empty`. Fil d'Ariane et titre par onglet. Contrôles : praticien-nav-ux (120).

## 5.12.163 — Liste unique des dossiers (étape 2) (09/12/2026)
- `#/dossiers` = tous les dossiers (`renderPlayers` kind `all`, `PeopleList` kind `all`), filtre `#listSeg` Tous / Athlètes / Clients / Coachs / Parents, « + Nouveau dossier » ouvre `#newKind` (puis `adnNewPerson`), ouverture selon le type (athlète → bilan, autres → tests), `DB.meta('lastList')` pour le retour (« Retour aux dossiers »). Le menu Dossiers ouvre la liste unique (et non plus la dernière liste). Catalogue des tests : `tmQueryFor` vide recherche et thème au changement de dossier. Contrôles : praticien-nav-ux (84).

## 5.12.162 — Menus du praticien (étape 1) et accueil amélioré (09/12/2026)
- Décision de Darius : menus communs Accueil, Dossiers (`#/dossiers` → dernière liste, `DB.meta('lastList')`), Séance (`data-seance`), Tests, Suivi (`#/suivi`, `PageVSuivi`, `renderSuivi`), Outils, Entreprise, Réglages. `HomeNavigation` (barre de l'accueil), `buildNav` (groupe « Menus » d'abord, puis « Dossier ouvert »), `Tabs` à 5 onglets partout (y compris l'accueil), Plus : liste « Menus ». Filtre `#listSeg` en quatre (Athlètes, Clients, Coachs, Parents) sur toutes les listes.
- Accueil : `#homeToday` réunit `#homeMatin`, `#home-info`, `#homeFollowups` ; `HomeInbox` en chiffres cliquables (`data-inbox` = rec / att / todo, `inboxOpen(sec)`) ; `#backup-banner` en bas ; bouton Séance avec le nom (`updChip`) ; compte `.hb-n` sur les tuiles ; `renderFindMore` (tests via `window.tmSetQuery`, outils). Contrôles : praticien-nav-ux.
- Étapes suivantes : liste unique des dossiers, onglets de la fiche, rangement des outils.

## 5.12.161 — Recherche des menus (09/12/2026)
- `NavSearch.tsx` (loupe de `CoachNav`, classement : début du libellé, puis début d'un mot), `supFindList` (menus, athlètes, pages de Mon suivi, outils, tests ; côté athlète : documents, outils, pages), routes `#/choisir/<id>` (choisit l'athlète puis ouvre Tests) et `#/cherche/<titre>` (préremplit `supQ` du catalogue). Rien n'est envoyé. Contrôles : coach-nav-ux (128).

## 5.12.160 — Menus de « My Mental Training » et de l'espace des clients (09/12/2026)
- Athlète suivi (titre « My Mental Training ») et client du cabinet (« Mon espace ») : `supAthNav` (Aujourd'hui `#/`, Mes progrès `#/progres` si point du jour ou outils ouverts, Le terrain / Au quotidien `#/terrain` = `supPdjCurves` si point du jour, Mes documents `#/documents`, Mon programme `#/programme`, Mon suivi `#/suivi`), vues `today` / `docs` / `programme` / `suivi` dans CoachLanding.tsx, pastilles (point du jour à faire, documents nouveaux). `supPdjProg` accepte l'absence de point du jour. Espace parent et niveau fiche de l'athlète inchangés. Contrôles : coach-nav-ux (111).

## 5.12.159 — Menus de l'espace des coachs (09/12/2026)
- Décision de Darius : espace des coachs (offres `super` et `coachsport`) en menus : Tableau de bord `#/`, Mes athlètes `#/athletes`, Tests `#/tests`, Le terrain `#/terrain` (Sends, `supCarCard`, `supPjCard`), Groupes `#/groupes`, Outils `#/boite`, Mon suivi `#/suivi`. `CoachNav.tsx` (ordinateur : barre collante en haut ; 720 à 1099 px : barre latérale ; téléphone : 4 onglets + « Plus »), cloche (`SUPRECVN` + athlètes en signal) et compte. `coachView` dans CoachLanding.tsx (prop `view`, `dash`), `supNavProps`, `supDash`, `supOnLanding`, `supBackHref` (retours vers le menu parent). Niveau fiche : menus réservés grisés, `#/abonnement`. Le lien personnel ouvre `#/` (boot.html). Athlète suivi et parents inchangés (page unique) : version suivante. Contrôles : coach-nav-ux (63), pdj-coach-ux et recipient-ux adaptés.

## 5.12.158 — Vue d'équipe du coach accompagné (08/12/2026)
- Champ `g` (groupe) de l'envoi de point du jour (création, bouton « Groupe » de la page athlète), `supPjGroups`, `supPjTeam`, route `#/pdjg/<groupe>` (`supPjTeamPage`) : 3 athlètes au moins, moyenne par jour dès 3 réponses, membres en signal. Contrôles : pdj-coach-ux (22).

## 5.12.157 — Vue d'équipe et exports du point du jour (lot 6) (08/12/2026)
- `pdjTeam` (practitioner-access.js) : membres du même `f-equipe` (`grOf`, `grAccess`) au point actif, 3 au moins ; moyennes par jour dès 3 réponses sur 14 jours, moyenne 7 jours, membres en signal ; volet repliable « Vue d'équipe » du bloc.
- `pdjPrint` (page à imprimer) et `pdjCsv` (UTF-8 avec BOM, séparateur « ; », virgule décimale). Contrôles : pdj-ux (78).
- Reste ouvert : vue d'équipe côté coach accompagné.

## 5.12.156 — Chiffres d'usage du point du jour des coachs (08/12/2026)
- Décision de Darius (« je veux tout ») : `POST /api/sup/stat {c, s:{n,r,o,t}}` (entiers bornés, refusé pour l'offre athlète et les parents), gardé dans `r.pjs` avec la date ; envoyé par `supPjStat` (superv.js) après chaque relève et chaque signal traité, au plus toutes les 12 h sauf changement, jamais en aperçu.
- Dossier du coach : `pjStatsShow` (practitioner-access.js), « à reprendre en Mentorat » si remplissage < 50 % ou 3 signaux en attente.
- CGU du Mentorat : phrase ajoutée à l'article 5, `VERSION` 2026-12-08-cgu8 (nouvelle acceptation), à faire valider juridiquement.

## 5.12.155 — Point du jour des coachs accompagnés, boîte à outils (08/12/2026)
- Décisions de Darius : l'athlète voit ses outils qui marchent le mieux ; il garde tous les outils ouverts.
- Boîte « pj » (box/[id].js) : `POST {h, pj:1}`, 120 dépôts, vie de 60 jours renouvelée à chaque lecture du coach (`life`, `PJTTL`). Tests : tools/box.test.js.
- `PDJ.remote` (page /repondre/, `RP.a==='pdj'`, réglage dans le lien `p:{q,f,s,at}`) : cartes, courbes, rappel .ics, file d'envoi hors ligne (`adnwin_pdjr_<id>`).
- Coach (superv.js) : `supPjCard` (« À regarder aujourd'hui », fiche de méthode), `supPjNew` (accord, majorité, fréquence, questions), `supPjPoll` (relève automatique dans `supAutoPoll`, `store.__pdjc[cid]`), `#/pdjc/<cid>` (`supPjPage`), états vus dans `store.__pdjcSeen`. Contrôles : tools/pdj-coach-ux.cjs.
- Athlète suivi : `store.__boite` (tous les outils ouverts, gardés), « Ma boîte à outils » et « Mes outils qui marchent le mieux pour moi » dans `#/progres`.

## 5.12.154 — Habitudes et « Mes progrès » (lot 3, partie 2) (08/12/2026)
- Serveur : `af.pj.h` (3 habitudes {id,t}) et `af.pj.w` (objectif hebdomadaire par exercice envoyé, 1 à 14).
- `PDJ.mastery` (Découvert / Éprouvé / Intégré, idées de Senseï), `weekCount`, `habitRate`, `stageDots`.
- Espace de suivi : carte habitudes dans le point (`e.h`), `#/progres` (`supPdjProg` : régularité, ma semaine, habitudes, maîtrise, vrais moments), « J'ai utilisé un outil en vrai » (`pdjMomentAsk`, `store.__moments`, transmis par la copie chiffrée). Points, ceintures, trophées écartés (décision de l'étude).
- Dossier : réglage des habitudes et objectifs, « Ses progrès » (outils qui marchent le mieux : praticien seul, dès 2 moments, en attendant la décision de Darius sur leur affichage à l'athlète).

## 5.12.153 — « Depuis la dernière séance » et « Ce qu’on a décidé » (lot 3, partie 1) (08/12/2026)
- Séance : champ `decide` (Clôture, fiche, export). Serveur : `af.dc = {t, d}` (absent = gardé, null = retiré). Espace de suivi : `dc` en tête de `#sup-pdj`.
- Dossier (`pdjSince`, `pdjTrend`, `pdjSkills`) : période depuis la dernière séance close (`store.__seances`), synthèse (remplissage, tendance par question contre la médiane des 28 jours avant la séance, seuil 1 point), mots, tests et carnets reçus, signaux traités, décision montrable / retirable, séance marquée sur les courbes ; « Copier pour mes skills » en Markdown passé par `pseudo()`, accord IA demandé s'il manque.

## 5.12.152 — Signaux du point du jour et carte « Ce matin » (lot 2) (08/12/2026)
- Questions du point du jour validées par Darius ; fréquence par défaut 3 jours par semaine, gardée.
- `PDJ.signals` (pointdujour.js, calcul pur) : médiane 28 jours dès 10 points, écart médian (plancher 1), seuils fixes avant ; types 1 mot d'alerte (`wordHit` : expressions normalisées, négation proche ignorée), 2 écart fort, 3 tendance, 4 silence (2 fois la période, 2 jours au moins) ; compétition à 14 jours ou moins = un rang de plus. Tests : `tools/pdj-signals.test.js` (14, dans check.sh).
- `window.pdjMatin` (practitioner-access.js) dans `#homeMatin` (Accueil.tsx, renderHome) : lit les copies de toutes les personnes au point actif, priorités seules par défaut, « Vu » + suite (`DB.meta('pdjSeen')`, 3 jours de silence par question sauf aggravation), « Envoyer un outil » ouvre l'ajout d'exercice du dossier. Mots d'alerte modifiables (`DB.meta('pdjMots')`).
- Dossier : signaux, suite notée, état de la référence (« n points sur 10 »).

## 5.12.151 — Mon point du jour, lot 1 du suivi entre les séances (08/12/2026)
- Étude de conception (Claude Doc « ADN Win · Suivi entre les séances — étude de conception ») ; construction lancée par Darius, décisions au fil de l'eau.
- `src/coaching-tools/suivi/pointdujour.js` (`window.PDJ`, partagé appli / paquet superv) : bibliothèque de 14 questions 0-10 (base / cabinet, `NOT_MIN`, `bad`, `sens`), fréquences `j` / `3` / `h`, `due`, `rate`, courbe SVG, pastilles 28 jours (sans série), `.ics` de rappel sans donnée. Formulations à relire.
- Serveur : `af.pj = {q, f, s, at}` dans `afOf` (absent = gardé, null = arrêté).
- Espace de suivi : `#sup-pdj` en tête (CoachLanding), `supPdj` (cartes, un toucher, retour, un mot, envoi), `store.__pdj` (une entrée par jour) poussé par `syPush`, `#/courbes` (`supPdjCurves`, sans items sensibles ni mot libre), mention 3114 / 15 / 112.
- Dossier : `PdjBlock` (AthleteFollow.tsx), `pdjView` / `pdjLoad` (practitioner-access.js) : lecture de la copie automatique chiffrée (`sget` avec le code du lien, clé `SHA-256(clé du lien|sync)`), rien gardé sur l'appareil, pouls de la semaine repris (1-5 -> 0-10). Choix : la copie plutôt qu'une relève qui efface, pour que PC, tablette et téléphone voient les mêmes points.
- Contrôles : `tools/pdj-ux.cjs` (38), test API du réglage.

## 5.12.150 — Relève automatique chez les coachs accompagnés (08/12/2026)
- Demande de Darius (« comme de mon côté »). `supAutoPoll` (superv.js) : relève à l'ouverture, au retour sur l'espace (`visibilitychange`) et à chaque `hashchange`, au plus une fois toutes les 20 s ; `e.sid` gardé à la relève, `supSendRows` renvoie `href`, bouton « Voir la passation » dans `Sends` (CoachPicker.tsx). Vérifié de bout en bout sans recharger la page.

## 5.12.149 — Liens des coachs accompagnés : retour du bouton d'envoi (08/12/2026)
- Vérification demandée par Darius (relève des réponses). Bug : liens individuels du coach accompagné (`u:1`, sans identité) rendus avec `recipient:false` dans `tmViewRun` (engine.js), donc sans `#ath-send` et avec « Voir la synthèse » (route praticien → « Lien incomplet ») : aucune réponse ne pouvait partir. Correctif : `recipient:!!ATH` + `anonymous` (masque seulement le bloc identité dans QuestionnaireRun.tsx). Bug 2 : `supSendDialog` référençait `g` non défini pour `entretien` (ReferenceError) : modes complets pour un athlète seul. Contrôle ajouté à tools/recipient-ux.cjs. Vérifié de bout en bout : création, dépôt, relève au niveau complet et au niveau fiche, boîte effacée après relève.

## 5.12.148 — Aperçu en lecture seule avec les données (08/12/2026)
- Demande de Darius (comprendre ce qu'un coach dit de ses athlètes). boot.html : `sget` n'est plus bloqué dans l'aperçu (`sput`, `dep`, `cgu`, `pay` et écritures `/api/box` le restent), données gardées dans l'onglet au rechargement qui suit la lecture (`ap:__keep`), bandeau `__apBase`. superv : `apReadOnly` (lecture de la copie `sup:y:` déchiffrée avec la clé du lien, pas de `syPush`, pas de relève `supSendPoll` / `supCarPoll`, pas de migration), `syPost` n'autorise que `sget` en aperçu, conditions sautées en aperçu, `bkStatus` avec la date de la copie. Revient sur le choix de 5.12.133 (aperçu sans les données) à la demande de Darius.

## 5.12.147 — Protocole refus scolaire anxieux, mineur ou majeur (08/12/2026)
- Validé par Darius. definitions.js : `refusscolaire` (10 séances, `ages:true`, sources `RS_SRC` : Maynard 2018, Kearney et Silverman, Revelli 2019 ; vigilance `RS_VIG`), textes {mineur, majeur}. controller.js : `ageRes` / `ageBoth` / `AGE_TEST`, `p.__v` (une version par âge), `allP` (ajouts communs appliqués aux trois), `def(id, inst)` selon `inst.age`, `ageGuess` (dernière passation, dossier parent lié, case étudiant), carte « Mineur ou majeur ? » (`ageCard`, action `age`), écart hebdomadaire gardé (`ECART_HORS`), carnets `reperes` / `secca`. Nouveaux tests test-ecolediff.js (`ecolediff`, `ecolediffparent` respondent parent, `etudesdiff` : 16 items, 4 dimensions fonctionnelles, 2 questions de vigilance, option moteur `noBlocks`), thème émotions, `ATH_IDS`. Fiches courtes `planretour`, `matins`. KW / SYN de la recherche.

## 5.12.146 — Catalogue des skills : fiches courtes (08/12/2026)
- Les 11 fiches courtes envoyables dans « À faire maintenant » (`AT_OUTILS` : souffle, reprise, rituel, objectif, shadow, ancrage, nervosite, bilan3, arretutile, appris, echecappris) manquaient au catalogue : prep.py les extrait, gen.cjs écrit `fiche-<id>.md` et une section de l'index (identifiant pour l'étiquette `adnwin-outils`). Rien de changé dans l'appli.

## 5.12.145 — Espace de suivi d'un client du cabinet (08/12/2026)
- Validé par Darius. Header.tsx / CoachShell.tsx : `cabinet` (titre « Mon espace de suivi », pas de silhouettes, classe `sup-head-plain`, mention « avis médical »). superv : `cabinet` passé au cadre, débrief express masqué pour le cabinet, aperçu sans copie (`syPost` et `bkStatus`). test-athletesuivi.js : pa3 et pa5 avec variante `cabinet` (coach et sports inchangés).

## 5.12.144 — Outils proposés par le skill au dépôt d'un document (suivis) (07/12/2026)
- Demande de Darius (même fonctionnement que pour les coachs, décision toujours à lui). practitioner-access.js : `ovRead` (étiquette `adnwin-outils` lue par `ouvParse` au dépôt d'un document HTML par `adPut`), `ovClassify` (test, carnet, exercice ou fiche selon les candidats de la personne, sinon « introuvable »), `store.__ouvAth`, `ovView`, `ovSend` (un seul test à la fois, 8 carnets, 10 exercices ; tests restants en attente), actions `data-ov` (send, one, skip, clear). AthleteFollow.tsx : `OuvAthBlock`. Proposition de modification du skill analyse-resultats-adn-win (étiquette dans le bilan).

## 5.12.143 — Corrections du contrôle complet (07/12/2026)
- Demande de Darius. Joueur.tsx : « Autres noms à masquer » (`ia-noms`, même identifiant) déplacé dans « Identité et sport » : les deux premières étapes du bilan tiennent à l'écran en paysage 1024 × 768 (tools/tablet-271.cjs). tools/ux-qol.cjs : la passation à supprimer est dans la carte repliée de son test (thèmes repliables) ; le test déplie la carte avant de cliquer « Supprimer ». Aucun changement de données.

## 5.12.142 — Espace parent, carnet du parent, regard des parents (07/12/2026)
- Demande de Darius (communiquer avec les parents, y déposer ce que l'athlète n'a pas à savoir, croiser l'environnement avec les dires du mineur ; ouvert à tous les parents, Darius choisit le contenu). [op].js : accès `par` (offre athlète, sans test ni carnet d'office, pas de mineur), op `pin` (code 4 à 8 chiffres, empreinte PBKDF2 `pinH` / `pinS`, `PINMAX` = 8 essais, `pinReset`), code exigé pour toute opération sauf aperçu avec `X-Admin`, `sget` / `sput` refusés, `pinH` / `pinS` jamais renvoyés (`pin` booléen), `par` dans l'inbox et dans la réponse de l'appli ; `af` d'un parent sans pouls de la semaine ; `ATH_IDS` + `parent`, `parentvecu`. boot.html : écran du code, lien gardé dans l'onglet seulement, stockage de l'onglet (`pa:`), code ajouté à chaque appel, bouton « Fermer ». superv : `SUPPAR` (rôle parent, conditions `CGU_PAR` / `/cgu-parent/`, pas de mois, de suivi ni de copie de sauvegarde). legal.py : `CGU_PAR` (version par1, À FAIRE VALIDER). Carnet `parentobs` (champs validés par Darius). practitioner-access.js : bloc du dossier parent (`afIsPar`, préparation, premier mail en vouvoiement, réinitialisation du code, rappel athlète majeur), relève vers le dossier parent (`findParent`), « Regard des parents » (`parentRegardMount`, pouls `pa4` / `pa1` à ± 4 jours, écart ≥ 4). Test d'API ajouté.

## 5.12.141 — Espace de suivi des clients du cabinet (07/12/2026)
- Phase 2 de l'espace de suivi. `ATH_IDS` (serveur et appli) : outils du cabinet ajoutés (activite, habitude, anxcab, deuil, couple, transition, douleur, obsessions, pleineconscience, phq9, gad7, isi, who5, swls, audit, fagerstrom, cast, pcl5). [op].js : `create` accepte `s` (sport du dossier, `cabinet` compris) mis dans `af.s` (sport verrouillé dans l'espace). practitioner-access.js : `afPrep` envoie `s:afSport()` ; pas de bloc de compétition pour un client du cabinet. Titre des conditions « offre athlète » vu par un client : signalé à Darius, non modifié.

## 5.12.140 — Un espace de suivi pour chaque dossier (07/12/2026)
- Décision de Darius (chaque personne a son espace, il décide d'envoyer le lien ; tout le monde paie hors appli). [op].js : `create` accepte `hors:true` (offre athlète seulement) sans mail, champ `hors` ; `set` : `hors`, `envoi` (true = date, false = retiré). practitioner-access.js : `afPrep` (bouton « Préparer son espace » / « Préparer (mineur) » du bloc du dossier, niveau complet, sans expiration), `afSend` / `afFirstMail` (premier envoi : mail demandé à ce moment, message de premier envoi, `envoi`), `afSent` (envoyé si `envoi`, déjà ouvert ou accès sans `hors`). AthleteFollow.tsx : « Espace de suivi », encart « lien pas encore envoyé ». Test d'API ajouté. Phase 2 à faire : version cabinet de l'espace.

## 5.12.139 — Conditions de l'athlète suivi : analyse automatique (07/12/2026)
- Validé par Darius. legal.py : article 8 des conditions de l'athlète suivi (consentement écrit, repère sans nom, Google Drive et Claude, relecture par Darius, retrait de l'accord) ; `VERSION_ATH` = 2026-12-07-ath7 (nouvelle acceptation par chaque athlète suivi) ; politique de confidentialité : destinataires Google Drive et Anthropic pour l'analyse automatique. Conditions des mineurs (`CGU_MIN`, article 8) inchangées. Relecture juridique à faire.

## 5.12.138 — Analyse automatique des suivis (07/12/2026)
- Décision de Darius (« tout part, après anonymisation »). practitioner-access.js : option globale `adnwin_autosuivi` + case du dossier `ia-auto` (accord écrit, champ `data-save` caché dans Joueur.tsx, case dans QuestionnaireCatalogue.tsx) ; repère `store.__anon` (S- + 5 caractères) ; file `store.__autoq` (références seulement : test tid/sid, carnet ck/ids, fait txt), alimentée par `recvFile` (athlète suivi, coach sport) et `envoiPoll` / `envoiTeamAdd` (liens) ; `sqRun` (fin de `supInbox` et d'`envoiPoll`) reconstruit chaque texte dans son dossier puis dépose via `adnDriveText` dans « ADN Win suivis à analyser » (en-tête `ADNWIN-SUIVI v1`, vigilance oui / non). engine.js : `tmAiText(t,se,a,full)` (tests sous licence inclus, alertes praticien ajoutées). carnets : `window.carnetText(k,ids)`. Tâche programmée mise à jour (deux dossiers). Article 8 des conditions de l'athlète suivi à revoir (proposition faite à Darius, non modifié).

## 5.12.137 — Analyse automatique des trames (07/12/2026)
- Demande de Darius. automatic.js : `window.adnDriveText(dossier, nom, texte)` (dépôt Markdown en clair, même jeton Google, portée drive.file), `window.adnDriveReady`. practitioner-access.js : option `adnwin_autotrame` (localStorage, désactivée par défaut), file `AQ` alimentée par `recvFile` (offre super, kinds trame / squelette / probleme), `autoRun` après `supInbox`, texte = en-tête `<!-- ADNWIN-TRAME v1 | type | coach | problématique | reçu le -->` + `consigneClaude` (+ extraits du squelette pour une problématique), fichier « AAAA-MM-JJ HHhMM <coach> - <type>.md » dans « ADN Win trames à analyser » ; marque `r.drv`. Records.tsx : ligne d'état et bouton « Activer / Désactiver », bouton « Envoyer / Renvoyer à l'analyse automatique ». Tâche programmée Claude créée côté claude.ai (lecture du dossier, skills, « ADN Win à relire / <coach> », journal `_traitées.md`, notification). Sixième exception dans CLAUDE.md.

## 5.12.136 — Ouverture des outils proposés par les skills (07/12/2026)
- Demande de Darius (trop de travail pour recocher les outils). practitioner-access.js : `OUV`, `ouvParse` (bloc JSON `script#adnwin-outils` {ouvrir, option} ou lignes « ADNWIN-OUTILS : » / « ADNWIN-OPTION : »), `ouvSet` (statut par outil : ouvert / à ouvrir / inconnu / non disponible selon `cands(offre)` et `r.tests`), `ouvView` ; lecture après `docsPut` (documents du coach) et `tdbPut` (tableau de bord) ; actions `ouvread` (collage), `ouvgo` (`set tests` = union, jamais de retrait ; accès « tous les tests » inchangé), `ouvclose`. AccessManagement.tsx : `OuvrirCard` et champ de collage dans Documents. Attention : aucun « </script> » littéral dans un commentaire d'un fichier JS (l'index les met en ligne : erreur de syntaxe constatée puis corrigée avant la mise en ligne). Skills d'analyse à compléter (étiquette).

## 5.12.135 — Protocoles complétés avec les outils absents (07/12/2026)
- Validé par Darius. Controller protocoles : `ADD2` (apresport, apsq, poids, mtq10, bmss, forcementale, habiletesbase, pleineconscience, activite, entretien, charte), note TCC-I en phase 2 de `tcci`, `CARN_BY` perfcomp / erreurrebond + `journal`, tcci + `tcci`. Nouveau `tl(f)` : les tests d'une phase sont filtrés selon `only` / `not` et le sport du dossier (affichage, compteur, conduite pas à pas).

## 5.12.134 — Audit des tests, suite (07/12/2026)
- Décisions de Darius après l'audit. Engine : `TM_LOW` + `tmLowSuffix` (appelé par `TM.register`) ajoute « (10 = faible / faibles) » ou une précision au titre des dimensions nommées d'après la difficulté (33 tests). Thème `suivi` dans `TM_THEMES`. Exercices `fa_vg*`, `an_in*`, `pf_st*`, `id_va1`, `id_in1`. test-guides.js : helper `G()` et 46 guides (tous les tests à dimensions sauf `humeur`, retiré), `sommeil.ryt`, `fatigue.vig`. AUDIT : zone 20-40 « dépendance possible » (libellé OMS) et alerte reformulée.

## 5.12.133 — Aperçu de l'espace d'une personne suivie (07/12/2026)
- Demande de Darius (voir ce qui s'affiche chez ses suivis). Bouton « Voir son espace » (`data-af-link="view"`, AthleteFollow.tsx et AccessManagement.tsx partie suivi) : ouvre `/superv/#!<code>~<clé>` (lien gardé `L:<accès>`). boot.html : mode aperçu (drapeau `adnwin_apercu` en sessionStorage, survit au rechargement de l'onglet) : `localStorage` remplacé par un stockage d'onglet préfixé `ap:` (rien sur l'appareil de Darius), `fetch` bloque `cgu`, `pay`, `dep`, `sput`, `sget` (réponses simulées, bandeau « rien n'a été envoyé ») et les écritures `/api/box`, ajoute `apercu:1` aux lectures ; serveur : `b.apercu===1` ne compte pas l'ouverture (`n`, `last`). La copie de sauvegarde de la personne n'est jamais lue (choix de confidentialité). Vérifié sur serveur local : compteurs, CGU et localStorage inchangés.

## 5.12.132 — Audit des tests : corrections techniques (07/12/2026)
- Audit de tous les questionnaires (harnais Node sur sup-bundle : structure, inversions, profils extrêmes favorable / défavorable sur lectures et alertes, passations vides / partielles / mineurs / toutes versions, références des lectures, grilles cliniques, protocoles, carnets, exercices, guides, thèmes, parcours). Corrigé : `tmTok` (vocabulary.js) contracte « de / à » + jeton commençant par « le / les / un / une » (du, des, au, aux, d'un) ; `notreseance` : lecture limitée aux items notés. Le reste est proposé à Darius (libellés de dimensions inversées, thèmes manquants, exercices et guides manquants).

## 5.12.131 — Arrêt de travail et retour en entreprise (07/12/2026)
- Demande de Darius (« c'est dur aussi de revenir dans son entreprise et de retrouver sa place »). Protocole `arrettravail` (definitions.js, `AT_SRC` : cadre légal vérifié sur code.travail.gouv.fr / service-public / INRS, Solide ; `AT_VIG`) : 6 contacts + suivi, `CARN_BY` `arret` + `retourtravail`, `ADD.arrettravail={}`. `apresblessure` : variante cabinet « Après mon arrêt : ma place et mon retour » (`CAB`, dimensions renommées, `amb` = « Tenir mes limites », lectures et alerte selon `isCab()`), `not:['coach']`. Exercices `apc_*` `only:['cabinet']`, exercices sportifs `not:['cabinet']` (nouveau : `tmExOk` gère `not`). Carnet `retourtravail` (groupe « Arrêt et retour au travail ») ; carnet `arret` généralisé (soins, collègues). KW, SYN (`maladie`, `manager`), CKW.

## 5.12.130 — Protocoles blessure revus, outils partagés (07/12/2026)
- Darius retient toutes les propositions. Controller protocoles : option de définition `suite` ([[id, libellé]]), `suiteCard` (à la clôture ou sur la dernière phase), action `suite` (termine l'instance après confirmation, démarre ou reprend la suivante, champ `from`). `blesschoc` → `blessarret` ou `blessprepa` (arrêt court) ; `blessarret` → `blessprepa` → `blessretour`. Règle de durée écrite dans `but` (moins de 4 semaines : contact 1 puis Blessure 3 allégée, contacts 1, 3, 5 ; `blessprepa.min` = 3). Blessure 2 : contact 3 sans test, contact 4 = `arretblessure` seul (SMART en option dans le déroulé). Blessure 1 : parents d'un mineur (obtenir, déroulé, critère). Blessure 4 contact 2 : critère « échange avec l'entraîneur fait ou programmé ».
- Outils ailleurs : `placegroupe` (étapes « Ce que j'ai à montrer », « Concurrence », `CARN_BY` + `maplace`), `transition` (« Perte et gain », planning `plan`), `douleur` (étape « Acceptation », `plan`, `ADD` contact 4 + `arretblessure`), `fatigue` (étape « Semaine » et « Arrêt », `plan`), `erreurrebond` (étape « Ce que j'ai appris », fiche `AT_OUTILS.echecappris`). Fiche `arretutile` et carnet `maplace` généralisés. `arretblessure` : variante cabinet « Vivre mon arrêt » (`CAB`, dimensions lien / reed renommées, `not:['coach']`), À RELIRE.

## 5.12.129 — Blessure en quatre temps (07/12/2026)
- Demande de Darius : 1 le choc, 2 accepter et faire de l'arrêt un temps utile, 3 préparer la reprise (doutes, envie, confiance), 4 retrouver sa place et rebondir plus fort ; « construis, j'ajusterai à l'usage ». Protocoles (definitions.js) : nouveau `blesschoc` (2 contacts) ; `blessarret` = phase 2 (5 phases : accepter, rester lié, temps utile avec planning, rééducation, suivi) ; `blessprepa` = phase 3 (contact 4 « lever les doutes et retrouver l'envie » ajouté, feu vert en contact 5) ; `blessretour` = phase 4 (contact 2 « retrouver sa place », contact 4 « rebondir plus fort »). Indices des contacts décalés pour les suivis en cours. Sources `BL_SRC.gr` (Wadey 2011, Roy-Davis 2017) et `BL_SRC.po` (Podlog et Eklund 2006), Plausible. Outil `plan` (planOpen) dans `TOOLS`. `CARN_BY` corrigé (phases 1-2 → `arret`, 3 → `reprise` + `confiance`, 4 → `reprise` + `maplace`).
- Tests : `arretblessure` v17 à v24 (dimensions `acc`, `temps`, ajoutées en fin) ; nouveau `test-apres-blessure.js` (`apresblessure`, 20 items 1 à 5, dimensions place / conf / peur / mat / amb, variantes base / collectif, alerte praticien si A10 ≥ 4, `not:['cabinet','coach']`) dans TEST_FILES, thème santé, ATH_IDS (avec `arretblessure`), guides `TM_GUIDES.arretblessure` / `apresblessure`, exercices `TM_EXO_DEF` (À tester).
- Carnets : champ `tps` du carnet `arret` ; nouveau carnet `maplace` ; `arret` sorti du groupe « Addiction » (remplacé par `envies`) et rangé dans « Sport et performance ». Fiches `AT_OUTILS` `arretutile` et `appris`. KW, CKW, `PB_PROTO` (4 temps), parcours `pc-blessure` (6 étapes).

## 5.12.128 — Protocole en autonomie, étape 1 (06/12/2026)
- Décisions de Darius : retour rédigé à partir de l'analyse de l'appli (court, phrases simples) ; ouverture à tous, prix et formule à part, e-mails : étape 2. Serveur ([op].js) : `r.pq` (`pqOf`, `pqApply` = « à faire » de l'étape, `pqAdvance`, `pqTick` à chaque ouverture, `pqView` dans la réponse), `set` accepte `pq` (lancement) et `pqAct` (`go`, `pause`, `reprise`, `stop`) ; `dep` reçoit en clair seulement `tid` (identifiant du test) et `al` (alerte repérée par l'appareil) : l'étape du test se termine (pause si alerte, attente si mode retour, sinon étape suivante après le délai). ATH_IDS + `procrastination`, `organisation`, `estime` (deux copies). Portail : bandeau du programme dans « À faire maintenant », `supAutoRetour` (sections, guides, exercices ; rien si alerte ; décision 5.12.80 assouplie pour les programmes en autonomie seulement), bouton « Ouvrir l'étape suivante » (recharge le paquet). Dossier : `PqBlock` (AthleteFollow.tsx), `pqDraft` (phases du protocole, premier test autorisé, carnets `protoCarnets`, message `entre`, délai = écart de la phase suivante, première et dernière étapes en mode retour), `pqUi` ; accueil : `pqWaiting` (attente du retour, alerte). Test serveur ajouté à tools/access-api.test.ts ; parcours complet vérifié avec un serveur local branché sur la vraie fonction.

## 5.12.127 — Case « Étudiant » dans le dossier (06/12/2026)
- Demande de Darius (porte d'entrée étudiant, pas de nouvel espace). Champ `f-etudiant` (case `data-save`, Joueur.tsx ; `tm-etudiant` dans le catalogue des tests, `etudiant:on('f-etudiant')`, `onField('etudiant')`). courses.js : parcours `pc-etudiant` (`pub:'etu'`, visible si la case est cochée, sauf coach ; étape double projet `not:['cabinet']`), panneau des parcours ouvert et renommé quand la case est cochée. Protocoles : groupe « Pour un étudiant » en tête (doublon volontaire avec les thèmes). Carnets : groupe « Pour un étudiant » en tête, ouvert (hors lien).

## 5.12.126 — Concentration et efficacité dans les études (06/12/2026)
- Demande de Darius (« des choses adaptées pour les étudiants »). definitions-tcc.js : protocole `etudeconcentration` (5 séances, `SRC_APP` : Dunlosky et coll. 2013 = Solide pour se tester et étaler, Plausible pour expliquer et alterner), retouches `etudiant` (semaines 2 et 3) et `examen` (contacts 3 et 7). Carnet `concetude` (CE_ME, CE_TEL, rappel sans notes, comparaison téléphone hors de portée / à portée dès deux blocs de chaque), groupe « Attention et organisation », `CARN_BY`, mots-clés.

## 5.12.125 — Accompagnement des étudiants (06/12/2026)
- Demande de Darius (dossier PDF « boîte à outils du développement personnel pour étudiants » ; tout étudiant ; les trois pistes ; test de procrastination). Outils reformulés, aucun texte des ouvrages repris. definitions-tcc.js : protocole `etudiant` (5 semaines) et enrichissement d'`examen` (contacts 3, 4, 9 ; sources `SRC_ETU` avec niveaux Solide / Plausible / À tester) ; definitions.js : `organisation`, `habitudes`, `erreurrebond`, `communication` enrichis (bloc final) ; controller.js protocoles : `CARN_BY` (`etudiant`, `examen`, `erreurrebond` → `apprentissages`). Carnet `apprentissages` (AP_TY, AP_PE, leçons à relire dans `stat`), groupe « Attention et organisation » ; `journal` ajouté au groupe « Sport et performance » (il n'était dans aucun groupe). Test `procrastination` (test-procrastination.js, 20 items k1-k20, 5 dimensions, texte unique, `readings`), TM_THEMES bilans, guide, mots-clés.

## 5.12.124 — Veille de décembre : nouveaux tests et dimensions (01/12/2026)
- Validé par Darius (« Ok pour tout et ajoute quand même l'MTQ10, la BMSS »). Nouveaux tests : `apsq`, `mtq10`, `bmss` (thèmes émotions / habiletés, `ATH_IDS` des deux fichiers, `KW`), `notreseance` (Mentorat). Dimensions : habiletés `acc` (+ exercices acc1 / acc2), anxetat `lut`, checkup q8b / q8c (+ 2 lectures), forcementale q22 à q25, sommeil `ryt` + s22 / s23 (alertes médicales), relationcoach / relationsport `eng`, cohésion `soc`, pouls `corps` (alertes, conseil « Quoi faire » du coach sportif), apresseance `sea` (0-10, lecture). Guides mis à jour.
- Moteurs : besoins seuls (24 items), lectures croisées avec « Motivation » si les items 25 à 34 manquent ; perfectionnisme lit la pression interne de « Motivation » à défaut. Épuisement : cabinet et coach. Humeur retiré (`only:['retire']`, scoring.test.js l'admet), parcours vers PHQ-9 / WHO-5 / GAD-7 ; ABQ dans les parcours et protocoles du surinvestissement. Quiet eye : regard stable au putting, Plausible (assessment.js, Preuve.tsx).
- Fiche `nervosite` (AT_OUTILS), citée au contact 2 de perfcomp et à J-21 de CP_STEPS. Tabac : carnet `envies`, CARN_BY tabac / tabacstd (pointaient vers le carnet « Arrêt » de blessure), substitut nicotinique à voir avec le médecin, suivi 3 / 6 / 12 mois avec la question de la bouffée (critères ajoutés en fin pour garder les cases cochées).
- Imagerie : `afIm` / `AF_IMG` (practitioner-access.js) marque les exercices d'imagerie, `afOf` garde `im`, `supImgAsk` / `supExoSave` (superv) demandent netteté et contrôle, `recvFile` range `ent.im`, `AthleteFollow` affiche l'évolution ; le bouton « Je l'ai fait » se réactive après l'envoi (restait désactivé jusqu'au rechargement). Tests : recipient-ux (12 réponses au Check-up), /tmp/scr/im-e2e.cjs, /tmp/scr/veille-ui.cjs.

## 5.12.123 — Graphique d'évolution du Journal de compétition (30/11/2026)
- Demande de Darius. carnets/legacy/controller.js : `jcView` (praticien seul, `!remote`), `jcChart` (SVG, 20 derniers retours, 4 séries 0-10 avec couleurs et pointillés distincts, point plein = compétition, creux = entraînement), courbe d'une statistique numérique du sport le plus fréquent (`#ca-jc-stat`, `jcStatSel`, seulement les retours renseignés), hypothèses performance × confiance avant et × stress avant (3 retours minimum de chaque côté).

## 5.12.122 — Journal de compétition (29/11/2026)
- Demande de Darius, statistiques validées sport par sport, un retour par semaine, pour tout le monde. carnets/legacy/controller.js : `CARN.journal` (`JC_F`, `JC_ST` par sport, champs préfixés, `JC_OF`, `jcSync` = affichage des statistiques du sport choisi, vide les champs masqués, sport prérempli par le dossier, le lien (`RP.s` passé par la page /repondre/) ou le dernier choix de l'appareil `adnwin_jc_sp`), `jcLine`, `jcStat`. Athlète suivi : `af.c` contient `journal` d'office à la création ([op].js). Mots-clés de recherche ajoutés. Bilan de post-compétition gardé pour les grandes échéances.

## 5.12.121 — Perfectionnisme enrichi, cahier dans le brouillon IA, page allongeable (29/11/2026)
- Décisions de Darius (« ok pour tout »). test-perfectionnisme.js : items p21 à p24 (dimension `sta`, non inversée, base = sport, cabinet / coach = générique), `prof()` = S (somme 4-20, haut ≥ 14) × P (préoccupations p5-p20 ramenées sur 60, haut ≥ 36, bas ≤ 28), lectures par dimension haute E / A / R / S selon sport ou hors sport, questions à explorer, croisements via `window.TM_TRAVAIL` (exposé par test-travail.js : `pe()`, `mo()`, `TH`). Guide mis à jour. Séance : `aiRun` lit le cahier (`cahRead`) et ajoute le texte lu des pages de la séance ; la confirmation ancienne ne s'affiche plus quand l'aperçu IA est actif. Cahier : champ `h` par page, bouton `longer` (+ ½ page, max 3 pages), quadrillage recalculé.

## 5.12.120 — Anonymisation renforcée (29/11/2026)
- Demande de Darius (« le maximum »). assistant.js : `iaMasks()` (noms `ia-noms` du dossier avec « = remplacement », `f-equipe`, `f-nom` / `f-enfant` de tous les autres dossiers via `DB.peek()`, parties capitalisées, limites de mot Unicode, cache) appelé par `pseudo()` ; dates ISO et jj-mm-aaaa non prises pour des numéros ; `iaGate` = aperçu modifiable avant `gemGenerate`, `claGenerate`, `iaSearch` (re-masquage, réglage `iaCfg().preview`, défaut actif) ; `window.adnAnon` (localStorage `adnwin_anonexp`) branché sur `tmDlHtml`, `pdfDownload`, fiche de séance, exports du cahier, `beforeprint` / `afterprint` ; carte « Confidentialité » dans Réglages, pastille `#anonBadge`. Champ `ia-noms` (data-save) dans Joueur.tsx et le catalogue des tests. Les sauvegardes ne sont pas anonymisées (ce sont les données).

## 5.12.119 — Cahier : suite de page, pages qui suivent la séance (29/11/2026)
- Demande de Darius. Champ `g` (groupe) des pages : séance = `sid`, continuation = même `g` (`+ Page`, `grp()`, `hm()` = page de tête qui porte le texte lu) ; IA et exports sur le groupe. `cahRead` / `cahWrite` : `smove` déplace les pages de la séance vers le cahier du dossier cible, `sdel` les supprime. Testé : groupe de pages, suppression de séance.

## 5.12.118 — Un cahier par dossier (29/11/2026)
- Demande de Darius (un seul cahier, une page par séance, exports et IA par page). `store.__cahier` = {cahDoc,upd}, contenu JSON v2 `{pages:[{id,date,sid,txt,strokes}]}` rangé comme document (DSPEC `cah`, docRefs / ref / sauvegardes mis à jour) ; `inkOpen(sid|null)` ; bouton `inkhub` dans les outils du hub. Remplace le stockage par séance de 5.12.115 à 5.12.117 (`inkDoc` / `inkTxt`, aucune migration : aucun cahier existant). La suppression d'une séance garde sa page ; une séance réaffectée à un autre dossier laisse sa page dans l'ancien.

## 5.12.117 — Cahier : rejet de la paume (29/11/2026)
- Demande de Darius. `INK.penAt` (dernier événement stylet, survol compris) : tout `touch` ignoré pendant 2 s, contact large (>30 px) ou second doigt ignoré (`palm`, `touches`) ; `.ik-wrap{touch-action:none}`. À valider sur la Galaxy Tab S12+ (Chrome peut déjà annuler le tactile pendant le stylet).

## 5.12.116 — Cahier : menus couleur et épaisseur (29/11/2026)
- Demande de Darius. `INK_COLS` (13 couleurs), menu `data-ik=colmenu` (`.ik-pop`), épaisseur en `<select data-ik=wdsel>` (1 à 10).

## 5.12.115 — Cahier à stylet en séance (29/11/2026)
- Demande de Darius (Galaxy Tab S12+). seance/legacy/controller.js : bloc `ink*` (overlay `#sc-ink`, traits vectoriels `{c,w,p:[x,y,pression…]}` sur 1000×1414, pages, gomme par trait, annuler, doigt = défilement sauf case) ; rangé comme document `inkDoc` (DSPEC `ink`, JSON) donc inclus dans docRefs (indexed-db.js), sauvegardes (backup controller), GC ; `s.inkTxt` = lecture de l'écriture ; export PNG / HTML ; lecture IA = `gemGenerate` avec images, Gemini seulement, confirmation (noms non masquables). Boutons `data-act="ink"` dans SessionCentre.tsx. Non envoyé à l'IA de la clôture (brouillon) : à brancher si Darius le demande.

## 5.12.114 — Dossiers, questionnaires et envois collectifs
- Choix du profil au premier dossier, recherche des tests par intention, règle d’envoi près du questionnaire, documents par destinataire et suivi individuel des envois de groupe.

## 5.12.113 — Plus de tirer pour rafraîchir (27/11/2026)
- Demande de Darius : `html,body{overscroll-behavior-y:none}` en tête de application.css (désactive le rafraîchissement par tirage vers le bas sur mobile ; les défilements internes gardent leur `contain`).

## 5.12.109 — Mode d'emploi du profil de personnalité (27/11/2026)
- Demande de Darius, contenu validé par lui sur un document de proposition. Option moteur `modeEmploi(items)` (test-travail.js : `MODE` = 4 styles D/I/S/C × contextes séance / coach / cabinet, canal, stress, axes, combinaisons) ; engine.js : onglet `mode` ajouté seulement si le test le fournit et hors `personal`, actions `tm-mode` / `tm-mode-coach` (`tmModeHtml`, confirmation si `ia-consent` absent) ; QuestionnaireResult.tsx : panneau `data-pane="mode"`. Praticien et coachs seulement. Test : tools/travail.test.js (1506).

## 5.12.108 — Nouveaux tests dans protocoles, parcours, trames et suivis (27/11/2026)
- Demande de Darius. Protocoles (`definitions.js`) : `personnalite` au contact 1 de perfcomp, confdoute, colere, concentration, motivation, habitudes, relationssport, perfectionnisme, equilibre, stress, organisation, communication, soutien, pressionparents, pressionclub, ancrage, erreurrebond, placegroupe, entretiendepart, transition et au contact 2 de fatigue ; `epuisement` / `workaholisme` / `moteurs` dans fatigue, perfectionnisme, equilibre, organisation, stress, motivation, habitudes, transition. Pas dans les protocoles cliniques (tabac, phobie, TCC-I, trauma, panique, deuil, douleur, usages, blessure) ni dans le mentorat. Parcours `courses.js` : pc-debut (« Mon profil »), pc-motivation, pc-usure, pc-perfectionnisme. Coachs accompagnés : texte guide de la trame (s1, s2), confirmation à l'envoi si aucun test de personnalité en séance 1 ou 2, consigne d'analyse du squelette, `personnalite` et `moteurs` dans `TM_COACH_OK` (texte coach = texte entreprise). Athlète suivi : `ATH_IDS` (aux deux endroits) + création d'accès : `af.t = personnalite`, `deb.personnalite`, `tests` = AF_SUIVI + personnalite. Les accès athlète déjà créés ne sont pas modifiés.

## 5.12.107 — Quatre tests : workaholisme, épuisement, personnalité, moteurs (27/11/2026)
- Demande de Darius (5 fichiers HTML + récapitulatif). `src/coaching-tools/questionnaires/test-travail.js` (exception à « un fichier par test » : calculateurs `cWk`, `cEp`, `cPe`, `cMo` et lectures croisées partagés ; seuils indicatifs dans l'objet `TH` en tête de fichier). `workaholisme` (12 items, 3 sous-échelles, repérage positif, alerte item 12), `epuisement` (19 items, item 19 de vigilance `unscored` + `noAI`, alertes praticien 3114 et total ≥ 72), `personnalite` (80 items, 25 inversés, Big Five + facettes, DISC, axes, code 4 lettres, communication, stress, combinaisons), `moteurs` (34 items, 8 besoins, 5 régulations, indice d'autonomie). Texte `base` = sport, `cabinet` = entreprise d'origine ; coachs : pas de variante. Perfectionnisme non touché (en attente de la décision de Darius : le test existant couvre déjà le thème). Moteur : options `neutral` (aucun point fort ni axe, pas de niveau) et `radarDims` (radar limité à certaines dimensions : Big Five). Guides, thèmes (`TM_THEMES`), mots-clés de recherche (`KW`). Lectures croisées entre ces tests via les dernières passations du dossier (`lastRaw`).
- À faire : régénérer le catalogue des skills (`tools/catalogue/run.sh`), relire les textes sport (coéquipiers / équipe en sport individuel).

## 5.12.106 — Radar sans plafond (27/11/2026)
- Demande de Darius (aller vite : vue d'ensemble puis détail ; pas de regroupement même à 10 branches). `tmRadarUnits(t,a)` (engine.js) : dimensions notées, sinon sections notées (≥ 3), sinon 3 à 8 questions ; option `radarSection` (Entretien individuel : baromètre) ; plus de plafond de 8. `tmRadarSvg` et `Radar` (QuestionnaireResult.tsx) : étiquettes sur plusieurs lignes, rayon et corps de texte réduits au-delà de 8 / 10 / 12 branches ; état `radar` du résultat ; mêmes unités dans le dossier complet et le bilan athlète. Étiquettes courtes `short` pour les sections de « Profil de projet » et « Êtes-vous stressé ? ». Les tests à total gardent leur jauge (`ScoreCard`) ; ceux à réponses écrites seulement n'ont pas de radar.

## 5.12.105 — Rappel de téléchargement (25/11/2026)
- CoachLanding.tsx : phrase au-dessus de la liste « Mes documents » (téléchargement conseillé : les documents sont effacés avec l'accès).

## 5.12.104 — Carte de la semaine, rendu côté Darius (25/11/2026)
- `cwView` fournit `html` (`cartesSem.html`, échappé) ; `CarteBlock` l'affiche via `dangerouslySetInnerHTML` ; même rendu dans la page Groupes.

## 5.12.103 — Carte de la semaine (25/11/2026)
- Demande de Darius. `src/coaching-tools/cartes/legacy/cartes.js` (`window.cartesSem`) : les 1000 cartes de la pioche de Senseï (copie du `TIR_DATA`, à régénérer si Senseï les change ; texte + source après « — », lien d'outil non repris), `pick(graine, n)` déterministe (mêmes proportions que Senseï, permutation par métal : pas de répétition avant d'avoir tout vu), `week(lundiDeDépart)`, image de partage canvas. Champ `af.w = {s: graine, d: lundi}` (serveur : `afOf`, conservé si absent du corps, `null` = retiré) ; `cartes.js` servi à l'athlète suivi seulement si `af.w` (`bundleFor`). Espace de l'athlète : `supCartes` (hôte `#sup-cartes` dans CoachLanding.tsx), `store.__cartes` = 5 cartes gardées au plus, échange obligatoire à la sixième. Côté Darius : `CarteBlock` (AthleteFollow.tsx, `cwView`, `cwNew`, actions `cwon` / `cwoff`) ; groupe : graine `g:<équipe>` et lundi communs (même carte pour tous), interrupteur dans la page Groupes. Rien envoyé : calcul local.

## 5.12.102 — Groupes (U18 US Chartrons) (24/11/2026)
- Demande de Darius. Module `gr*` dans practitioner-access.js : groupe = dossiers athlètes de même `f-equipe` (aucun stockage nouveau, pas de notion de groupe côté serveur) ; accord du représentant légal `d.__rl={at}` + `d.__rlmail` avant création des accès (`create` avec `mineur:true`, offre `athlete`) ; « Copier tous les liens » ; envois collectifs = même opération répétée sur chaque accès (`grEach`) : test, message `m`, document (slots a01-a40), planning (`afPlanDepositGroup`, bouton `depg` de l'outil Planning), programme de compétition (`cpset` sur `__compet` de chaque membre, `cpgo` = variante de `cpSend` avec `SPO` = sport du groupe). Bouton `#bGroupes` (Joueurs.tsx, visible dans la liste des athlètes), superposition `#grp`. Texte juridique de l'accord : à valider par Darius et son conseil. À tester en vrai sur Cloudflare.

## 5.12.100 — Tout replié à l'ouverture (24/11/2026)
- Demande de Darius. `foldAll` / `foldSoon` (app/navigation/controller.js) : au démarrage et à chaque `hashchange`, les `<details open>` de `main` sont refermés (à 60 et 350 ms, après le rendu React) ; attribut `data-keep` pour garder un bloc ouvert. Les changements de contenu dans la même page ne referment rien.

## 5.12.99 — Nouvel appareil : le dossier demande le mot de passe et synchronise (24/11/2026)
- Demande de Darius (trop compliqué de passer par la page des accès). `adVault(r)` / action `vsync` dans practitioner-access.js (réutilise `vsync` du coffre 4.79, synchronisation automatique si le mot de passe est déjà gardé, champ du secret administrateur si absent), formulaire dans `AthleteFollow.tsx` (ids `ad-vsec`, `ad-vpw`). Après succès, `AD.k` est remis à vide pour recharger les documents. Non testé avec un vrai coffre Cloudflare : à essayer sur le téléphone.

## 5.12.98 — Boutons grisés retirés (24/11/2026)
- Demande de Darius (capture mobile). `AthleteFollow.tsx` : boutons de dépôt de documents masqués sans clé (`d.hasKey`), bouton `pldep` du planning masqué sans planning (`p.has`).

## 5.12.97 — Logo dans le même or (24/11/2026)
- `public/logo-mental-win.png` recoloré de `#da9b27` vers `#d4a62a` (transparence conservée). Les icônes d'installation (icon-*.png) ne sont pas modifiées.

## 5.12.96 — Effet d'enfoncement et doré plus or (24/11/2026)
- Demande de Darius. `:active` scale(.97) + brightness(.94) en 120 ms sous `prefers-reduced-motion:no-preference` (fin de application.css, pas de transform sur `.view`) ; `--gold` `#d4a62a`, `--gold-d` `#755500` (texte sur fond clair), sombre `#e3b84a`.

## 5.12.95 — Barre du haut encore plus claire (24/11/2026)
- `--bar` `#c4d2de`, trait `--line` en dessous.

## 5.12.94 — Barre du haut claire (24/11/2026)
- Texte blanc impossible plus clair : barre `#a3b8c9`, texte `#12202e` ; jetons `--bar-chip` / `--bar-chip-line` ; mode sombre : `#2e3b47` texte clair.

## 5.12.93 — Barre du haut gris bleuté plus clair (24/11/2026)
- `--bar` `#5b7790` (blanc dessus : contraste 4,7:1, limite basse pour garder le texte blanc).

## 5.12.92 — Barre du haut plus claire (24/11/2026)
- `--bar` `#566573`, texte blanc (contraste 7:1).

## 5.12.91 — Barre du haut en gris foncé (24/11/2026)
- Demande de Darius : seulement la barre en gris foncé. Jetons `--bar` `#2e3b47`, `--bar-text`, `--bar-mut` (application.css), règles `#app .appbar` dans studio.css.

## 5.12.90 — Plus de blanc (24/11/2026)
- Demande de Darius : tout ce qui était blanc prend le gris du fond. `--studio-canvas` = `#d6e0e6`, `--studio-soft` `#cbd7df`, bordures `#b0c0cb` / `#8499a8`, bleu doux `#c3d1ee` (studio-tokens.css).

## 5.12.89 — Palette de Darius (24/11/2026)
- Demande de Darius (maquette) : fond gris bleuté un peu plus foncé que la maquette (`#d6e0e6`), barre latérale `#102e44`, actif doré `#ca7806` (texte bleu nuit dessus), bleu `#163e9b`. Jetons dans `studio-tokens.css` (`--studio-bg` séparé de `--studio-canvas` : les cartes restent blanches) et `application.css` (`--nav`, `--gold`) ; règles du rail dans `studio.css`. Mode sombre : fond `#0e141a`, rail `#0b2233`.

## 5.12.88 — Programme de compétition : envoyer le test ou le remplir ensemble (24/11/2026)
- Demande de Darius : pas le temps de remplir en séance ; l'athlète remplit seule chez elle, on corrige ensemble, et « Remplir ensemble » reste possible si elle n'a pas eu le temps. `cpTool(r,id)` (état envoyé / reçu d'après `af.t` et `afRecus`), action `cptest` (envoi comme le sélecteur de tests : `af.t={id}`, confirmation si un autre test est en cours, `afSave` garde `m` et `e`), deux boutons par test dans `CompetBlock`. Un seul test à la fois dans l'espace de l'athlète (décision 5.12.80 inchangée) : pour les étapes à deux tests (J-42 en 6 semaines, J-21 en combat, J-7 en endurance), l'un est envoyé et l'autre rempli ensemble, ou l'inverse. `izof` et `routine` ajoutés à `ATH_IDS` (practitioner-access.js et functions/api/sup/[op].js) pour pouvoir être envoyés. Textes des étapes : « rempli ensemble » devient « relu et corrigé ensemble ». Le test J-7 (anxiété) et le bilan J+2 restent envoyés d'office avec l'étape.

## 5.12.87 — Vérification de la dernière sauvegarde plus rapide (24/11/2026)
- Demande de Darius (« la vérification de la dernière sauvegarde est longue »). Cause : `st.seen` (fichiers déjà lus) n'existait qu'en mémoire, donc `checkLatest` relisait et déchiffrait (PBKDF2) jusqu'à 5 fichiers par destination, l'un après l'autre, à chaque ouverture. `automatic.js` : `saveSeen()` garde les 60 derniers noms dans la base à part `adnwin-auto` (clé `seen`, jamais dans les sauvegardes ; effacée par « Désactiver ») ; lu au démarrage ; les lectures des fichiers à traiter partent en parallèle, déchiffrement et fusion restant dans l'ordre. Mesure simulée (Drive simulé, 6 fichiers) : 5 lectures au premier démarrage, 0 ensuite. Reste incompressible : connexion Google silencieuse (`gToken(true)`) et liste du dossier.

## 5.12.86 — Programme de compétition en combat : visualisation, imagerie, shadow (24/11/2026)
- Demande de Darius. `CP_STEPS.f.combat` : J-28 visualisation de l'échéance ; J-14 imagerie (`i_avenir`, `i_geste4`) + shadow avec images ; J-7 imagerie sous pression (`i_avenir`, `i_erreur`) + shadow sous pression ; J-3 shadow court la veille ; l'athlète reçoit `img2`, `vis`, `ima` et la nouvelle fiche `shadow` (`AT_OUTILS`, champ `fam:'combat'` : masquée du sélecteur hors combat ; trame écrite par l'appli, niveau « À tester », sans correction technique du geste). Les autres étapes du combat sont inchangées.

## 5.12.85 — Programme de compétition : collectifs, golf, tennis, endurance (24/11/2026)
- Ajustements validés par Darius le 24/11/2026 (famille par famille). `CP_STEPS` : le champ `combat` devient `f:{combat|collectif|endurance|golf|tennis:{se (ajouté), tools (ajoutés), x (remplace), m (remplace)}}` (clé sport avant famille) ; `cpSteps(c, sport)`. Collectifs : échéance = match clé, matchs du week-end = répétition de la routine, aucune étape ajoutée. Golf et tennis : `CP_MID` + `c.n` (1 à 4 jours, champ « Jours de compétition » à la création, seulement pour golf et tennis) = étapes `jr1`… `jr(n-1)` « Entre deux tours / matchs » aux jours J+1…, `jp2` décalé à J+n+1. Endurance : 6 semaines par défaut (`dw`), `sommeil` rempli ensemble à J-7. Combat inchangé.
- Imagerie et visualisation (demande de Darius) : `CP_R` gagne `img2` (habiletes.img2), `vis` (precompet.pc_p3), `ima` / `ima2` (outilsmentaux.out_ima1 / out_ima2) pour ce que l'athlète reçoit ; la colonne séance cite les scripts de l'outil Imagerie et visualisation (`v_echeance`, `i_avenir`, `i_geste4`, `i_erreur`). Combat : pas modifié (à proposer). Correction de grammaire dans la bibliothèque : l'exercice `precompet.pc_p3` s'intitulait « Visualisation de {{cadre}} » (« de le match », « de le tour ») : devient « Visualisation avant {{cadre}} ». `window.cpGets` (contrôle : chaque exercice prévu est bien trouvé dans la bibliothèque du sport du dossier).

## 5.12.84 — Étape de compétition prête : rappel à l'accueil (24/11/2026)
- Demande de Darius : être prévenu à l'accueil quand une étape du programme de compétition est prête à envoyer. `window.cpReady()` (practitioner-access.js) parcourt les dossiers (`DB.peek()`), une étape par athlète (première non envoyée ni sautée dont la date est arrivée, plus rien après J+7) ; `cpSteps(c, sport)` accepte le sport du dossier lu (`cpFamOf`). Accueil : `renderFollowups` ajoute une ligne « Programme de compétition » (clé `pid|compet|étape`, priorité 3, route `tests` = dossier de l'athlète, mêmes Options masquer / reporter). Notice mise à jour. Ajustements par famille (collectifs, golf / tennis, endurance) : toujours à valider, rien construit.

## 5.12.83 — Programme de compétition, 4 ou 6 semaines (23/11/2026)
- Demande de Darius (premier essai réel : kick-boxing, compétition le 20/12/2026, 4 semaines). Contenu validé dans la conversation du 23/11 ; textes « À tester », à relire. Ajustements validés pour le combat seulement ; les autres familles (collectifs, golf / tennis, endurance) restent à proposer sport par sport.
- practitioner-access.js : `CP_STEPS` (j42, j35 pour 6 semaines ; j28, j21, j14, j7, j3, j0, jp2), `CP_R` (exercices par titre ou identifiant dans `afExoAll`), `cpSteps` (variantes 6 semaines et combat), `cpView`, `cpSend` (remplace les exercices et carnets posés par l'étape précédente, `cx` / `cc`, pose le questionnaire de l'étape, le message `m` et l'échéance `e`), actions `cpnew` / `cpsend` / `cpskip` / `cpundo` / `cptool` / `cpdel` ; `store.__compet` dans le dossier. `afSave` garde `m` et `e` tant qu'un programme existe.
- Serveur : `afOf` accepte `m` (500 caractères) et `e` (`{d, t}`). Portail : `TodoNow` affiche l'échéance (jusqu'à J+3) et le message du moment.
- Dossier : `CompetBlock` dans `AthleteFollow`.

## 5.12.82 — Planning et programmes sur plusieurs semaines dans l'espace de l'athlète suivi (23/11/2026)
- Demande de Darius : déposer le planning dans l'espace de l'athlète, et plusieurs semaines pour faire des programmes modifiables. Outil Planning : `store.__planprog = {start (lundi), w:[id de plan, répétables], upd}`, partie « Programme sur plusieurs semaines » (`progHtml`, actions `padd` / `prm` / `pup` / `pdown` / `pclear` / `dep`, champ `pl-start` ramené au lundi), `window.planPayload()` (`{v:2,start,w:[semaines],p:[semaines types cochées]}`), `window.planDirty(at)`.
- Dossier : `PlanBlock` dans `AthleteFollow` (`plView`, `window.afPlanDeposit`, actions `plopen` / `pldep` / `plrm`) ; dépôt chiffré dans l'emplacement `plan` des documents (`SLOT`) ; `store.__plandep` = date du dernier dépôt ; la fermeture du Planning redessine le bloc (`window.afRedrawExt`).
- Portail : `supProgLoad` (copie hors ligne `store.__planVu`, effacée si le planning est retiré), composant `WeekPlan` (« Mon programme » : semaine en cours calculée depuis le lundi de départ, semaines précédentes / suivantes, jours en grille ; sinon « Ma semaine » avec onglets des semaines types), rappels `.ics` datés de la semaine affichée (`supProgIcs`, exercices mentaux, seulement si activés).

## 5.12.81 — Documents laissés à l'athlète suivi (23/11/2026)
- Demande de Darius : laisser des bilans et des comptes rendus de séance à l'athlète, lisibles et téléchargeables dans son espace. Réutilise les documents chiffrés des coachs accompagnés (`sup:d:<accès>:<emplacement>`, clé du lien après `~`, `dput` / `dget` / `ddel`) avec de nouveaux emplacements `a01` à `a40` (`SLOT` dans `[op].js`). Méta chiffrée `{titre, kind:'bilan'|'cr'|'doc', f:'html'|'pdf'}`, contenu `{titre, kind, f, html|pdf(base64)}`.
- Dossier : `DocsBlock` dans `AthleteFollow` (`adView` / `adLoad` / `adPut` / `adFile` / `adOpen` dans practitioner-access.js, actions `data-ad`) : écrire un bilan (`adWriteHtml`, texte échappé, signature Darius — Mental Win), déposer un fichier HTML ou PDF (500 Ko), déposer le compte rendu d'une séance du dossier (`window.scCrList` / `scCrGet`, nouveaux, dans le contrôleur Séance).
- Portail : carte « Mes documents » (`supADocsLoad`, `supADocsProps`, marque « nouveau » via localStorage `adnwin_sup_docseen`), lecture `#/documents/aNN` (`supADocView`, iframe isolée, impression), téléchargement (`supADocDownload`, HTML ou PDF).

## 5.12.80 — Espace de l'athlète suivi : « À faire maintenant » (23/11/2026)
- Décision de Darius : l'athlète suivi n'a plus de liste d'outils à utiliser seul. Champ `af` de l'accès (`{t:{id,at}, c:[{id,at}], x:[{k:'exo'|'resp'|'fiche', id, t, d, b[], o, q, f, r?, m?, at}], s}`), validé par `afOf` dans `functions/api/sup/[op].js` (un test de `ATH_IDS`, 8 carnets, 10 exercices au plus ; dates gardées côté serveur) ; `set` avec `af` recalcule `tests` = `AF_SUIVI` (pouls, débrief, visio) + le test en cours ; `app`/`open` renvoient `af` ; `bundleFor(..., af)` ne sert `carnets.js` à l'athlète que s'il a un carnet. Contenu des exercices en clair (générique, comme la liste des tests), jamais de réponse.
- Dossier (`AthleteFollow`, `afView` / `afSave` dans practitioner-access.js) : test (en attente / réponses reçues le…, d'après `store.__recus`), carnets (`Voir` ouvre `carnetsOpen({only})`), exercices (fait N fois) ; sélecteur avec recherche par mot (`Picker`, état React local) : tests ATH_IDS du sport, `carnetList()`, `afExoAll()` = `TM.exoLib` (jetons résolus par `tmTokE`, tests réservés aux coachs exclus, doublons de titre retirés) + `respRhythms()` + `AT_OUTILS` (déplacées du portail). `recvFile` : `kind:'carnet'` → `carnetMerge`, `kind:'fait'` avec `xid`.
- Portail (`CoachLanding`, branche athlète) : « À faire maintenant » (`TodoNow`), « Mon mois », « Mon suivi » (+ Ma photo) ; plus de parcours, liste de tests, boîte à outils, portrait ni fiche du moment (routes renvoyées à l'accueil). Fin de test : `supAck` (accusé de réception, envoi chiffré par `supResultSend`), sauf pouls / débrief / visio. Carnet : `carnetsRemote` avec `send` = dépôt `kind:'carnet'`, marque d'envoi par carnet (`last` / `mark`, `store.__carSentK`), bouton Fermer (`close`). Exercice : `respOpenAt(k,min)` (nouveau, respiration), « Je l'ai fait » = `store.__faits` + dépôt `kind:'fait'`. Sport de l'athlète repris du dossier (`af.s`).

## 5.12.79 — Renvoyer le même lien (23/11/2026)
- Demande de Darius, sans annuler les liens existants. Le code du lien est gardé dans le trousseau local des clés (`adnwin_supkeys`, entrée `L:<accès>`, donc aussi dans le coffre synchronisé chiffré ; jamais sur le serveur, qui ne garde que l'empreinte) à la création et au renouvellement (`codeOf`, `linkOf`). Carte (part `account`) : « Renvoyer son lien » (`relink`, panneau `fresh.resend`, mail « Ton lien Mental Win ») ou « Enregistrer son lien actuel » (`savelink` → `saveLink(r)` : lien collé, empreinte SHA-256 du code comparée à `r.k`, clé comparée à celle de l'appareil) ; « Nouveau lien (annule l'ancien) ». Dossier (blocs athlète et coach) : `data-af-link` = `copy` / `mail` / `save`. Aucun lien existant n'est annulé.

## 5.12.78 — « Créer son accès » en haut du dossier (23/11/2026)
- Darius ne trouvait pas le bouton dans « Gérer ce dossier » : retiré de ce menu ; `afInvite(host)` affiche dans `#tm-athlete-follow` (athlète, client) ou `#tm-access-follow` (coach) une ligne « Suivi à distance · Pas d'accès en ligne » + « Créer son accès » (`AthleteFollow` en mode `invite`) quand aucun accès ne porte le nom du dossier ; sans secret administrateur : « Se connecter », et `pendingCreate` décide après `load()` (carte si l'accès existe, sinon formulaire prérempli : pas de doublon).

## 5.12.77 — Créer un accès depuis le dossier (23/11/2026)
- Demande de Darius : ne plus ressaisir les personnes. Pas de création automatique d'accès pour tous les dossiers (mettrait en ligne nom et e-mail de toute la patientèle), mais : bouton `[data-af-create]` « Accès en ligne : lien et abonnement » dans « Gérer ce dossier » (athlète, client, coach ; pas les parents) → `goCreate` (accès existant de même nom : carte ouverte ; sinon formulaire prérempli par `prefillFrom` : nom, `f-mail`, offre `athlete` ou `super`) ; bouton « Choisir dans mes dossiers » (`data-ac=pickdos`, `adnFind`) dans le formulaire. Clients du cabinet : `findDossier(nom,true)` accepte les dossiers `cabinet` (offre athlète suivi, retours rangés dans le dossier du cabinet, pas de doublon à la création), bloc `AthleteFollow` aussi au cabinet (« Client suivi », « vu par le client »).

## 5.12.76 — Suivi des coachs dans leur dossier, page des accès réduite aux comptes (23/11/2026)
- Décision de Darius : même fonctionnement pour les coachs que pour les athlètes suivis ; « Accès et abonnements » ne sert qu'aux comptes. `AccessDetails` prend `part` (`account` = page : photo, ouvrir le dossier, lien chiffré et nouveau lien, niveau et essai, public, abonnement et paiement, durée, suspension, e-mail, suppression ; `follow` = dossier : documents, fiche du moment, parcours et `skreset`, autonomie, groupes, tests et outils avec `ToolPicker`, suivi mensuel). Nouveau composant `AccessFollow` (`ADNReact.accessFollow`, emplacement `#tm-access-follow` du dossier coach, monté par `window.supCoachMount` : clé `FK`, `openK` = même accès, `docsLoad`). Le rendu `render()` calcule l'état `ST` une fois et dessine la page (sans retours : `returns:[]`) puis le bloc du dossier ; écouteurs `data-ac` factorisés dans `bindHost(host)` (page et dossier). Les retours ne s'affichent plus sur la page : accueil et boîte de réception regroupent ceux des coachs (`supRecvList('coach')`, composant `ReturnsNotice`) comme ceux des athlètes, un seul = bouton qui ouvre son dossier, plusieurs = lien vers `#/sjoueurs` ; `supCoachSeen(pid)` marque lus les retours du coach à l'ouverture de son dossier, puis relève. Création avec « Je les choisis après création » : plus de sélecteur sur la page, message vers le dossier (dossier créé par `ensureDossiers`). Harnais adaptés : `practitioner-ux` (suivi et outils testés dans le dossier de l'athlète), `spacing-ux` (sélecteur d'outils mesuré dans le dossier du coach). Contrôle complet vert.

## 5.12.75 — Retours des athlètes suivis lus dans leur dossier (23/11/2026)
- Décision de Darius : pour un athlète suivi, tout se fait dans l'espace Athlètes ; « Accès et abonnements » ne sert qu'aux comptes. `supRecvCount(kind)` / `supRecvList(kind)` (`'ath'` = `r.off==='athlete'`, `'coach'` = le reste ; liste groupée par dossier avec `pid`) ; accueil (`HomeInbox`, prop `athletes`) : un athlète = bouton `data-athgo` qui ouvre son dossier (`openPerson(pid,'tests')`), plusieurs = lien vers `#/tjoueurs` ; boîte de réception : section « Athlètes suivis » (boutons `data-ibgo`) ; le compteur des coachs n'inclut plus les athlètes. `supAthSeen(pid)` marque lus les retours `off:'athlete'` du dossier à l'affichage du bloc Suivi à distance, qui lance aussi une relève (`supInbox`, limitée à une toutes les 90 s) puis redessine la liste des tests s'il y a du nouveau.

## 5.12.74 — Suivi à distance dans le dossier, page « Accès et abonnements » (23/11/2026)
- Décision de Darius : le suivi au quotidien d'un athlète suivi se fait depuis son dossier. Bloc « Suivi à distance » (`src/portals/praticien/AthleteFollow.tsx`, `ADNReact.athleteFollow`, emplacement `#tm-athlete-follow` du dossier athlète, monté par `window.supAthMount` dans `practitioner-access.js`) : état de l'accès et de l'abonnement, outils débloqués avec « Débloquer pour ce mois » (mêmes candidats `cands('athlete')` et même `act:'set', tests`), prochain bilan et message du mois (`act:'set', bilan, note` ; efface le brouillon local de la carte), tendances `suiviTxt()` (pouls, débriefs), bouton « Gérer l'accès ». Affiché seulement avec le secret administrateur et quand un accès `offre:'athlete'` porte le même nom que le dossier ; liste chargée à la demande. Page `#/supervises` renommée « Accès et abonnements » partout (menu, Plus, accueil, en-tête, titre) ; texte d'aide de l'offre : adulte, ou mineur avec l'accord d'un parent.

## 5.12.71 — « lu » conservé à la fusion (19/11/2026)
- `fuse` (practitioner-db.js) : `__envois` fusionnés par `mergeEnvoi` (état le plus avancé, puis le plus de dépôts ; `vu` vrai si une copie l'avait lu avec au moins autant de dépôts ; `got` en union). Avant : la copie locale gagnait à état égal et la lecture faite ailleurs était perdue.

## 5.12.70 — Boîte de réception (19/11/2026)
- `envoiOverview` : les boîtes d'équipe et carnets avec dépôts non lus (`cnt>0`, `!vu`) passent en « à lire » avant le test « en attente » (le statut `attente` reste tant que le lien est ouvert) ; `envoiPoll` remet `vu=false` à chaque nouveau dépôt. Reste à vérifier avec les données réelles de Darius (8 à lire / 3 en attente / 2 à envoyer le 19/11 à 20:50).

## 5.12.69 — Respiration : lien à sélection (19/11/2026)
- Lien `/respi/#/respi/sel/<k1>,<k2>…` (12 max, clés connues) : `soloOpen` ouvre le menu filtré (`solo.sel`, état `pick`), retour « Mes autres exercices » après l'exercice, retour au menu depuis le réglage. Côté praticien : bouton `#rs-pk` (composant `Menu`), `linkSel` / `onCopySel`. Rétention : avertissement et case inchangés. Durée = celle par défaut de chaque exercice.

## 5.12.68 — Respiration : écran d'accueil (19/11/2026)
- Page autonome `/respi/` : manifeste généré à l'ouverture (`start_url` = le lien reçu, `scope` /respi/), métas Apple, bouton `#rs-home` (`homeState` / `homeAsk`, invite `beforeinstallprompt` ou consigne), masqué si déjà installée. « Refaire l'exercice » existait déjà. Aucune donnée, aucun retour.

## 5.12.67 — Logo Mental Win Academy (18/11/2026)
- Demande de Darius : le logo Mental Win Academy (MWA, fourni en JPEG) remplace partout le logo Mental Win de la 5.12.65. Même fichier `public/logo-mental-win.png` (400 × 258, doré #DA9B28 sur fond transparent) et mêmes icônes PWA refaites (logo sur fond blanc, marge de sécurité pour l'icône masquable) ; textes alternatifs « Mental Win Academy ».

## 5.12.66 — Contrôles remis à jour, titre de l'espace des suivis (18/11/2026)
- Six harnais du contrôle complet échouaient depuis la navigation unifiée (5.12.32) et la purge des passations vides (5.12.54), sans défaut de l'appli : `tablet-ux`, `tablet-271`, `tablet-288` (plus de bouton `#bRail`, menu toujours visible), `spacing-ux`, `tablet-288` (plus de `#bTools`, `#bSeance` dans l'en-tête), `tablet-289` (premier groupe de Plus sans bloc au-dessus), `production-ui` (bordures des suivis contrôlées avant la liste des tests, qui retire les passations vides du jeu d'essai). `ux-qol` : la passation créée reçoit une réponse avant le retour à la liste (sinon purgée). `migration-ux` lit l'index du commit 80721c3 : dans un clone superficiel, le récupérer d'abord (`git fetch --depth=1 origin 80721c37ab4988fab49a61ad87ddf4da4caea820`). Contrôle complet entièrement vert. Espace des suivis sur téléphone : titre du bandeau coupé entre syllabes (`hyphens:auto`) au lieu d'au milieu d'un mot, 16 px et pastille de 40 px sous 420 px.

## 5.12.65 — Logo Mental Win (18/11/2026)
- Demande de Darius : logo Mental Win (doré, fourni en PNG) dans l'appli et chez les suivis. `public/logo-mental-win.png` (400 × 258, fond transparent, couleur unique #DEA434 avec alpha tirés de l'image fournie) : en-tête praticien (`.header-logo` dans `#bSpace`), navigation d'accueil et Animation entreprise (`.studio-nav-logo`), en-tête de l'espace des coachs accompagnés et athlètes suivis (`.sup-logo`, et remplace l'icône de repli), écran de chargement `/superv/`, page `/repondre/`. Icônes PWA (`icon-192`, `icon-512`, `icon-maskable-512` avec marge de sécurité, `apple-touch-icon`) refaites avec le logo sur fond blanc. Logo ajouté au cache hors ligne.

## 5.12.64 — Copier pour mes skills (18/11/2026)
- Demande de Darius (skill d'analyse importé dans Gemini) : bouton « Analyser dans Claude » renommé « Copier pour mes skills (Claude, Gemini) » partout (résultat des tests `tm-aclaude`, trames reçues `ana` / `rana`), messages « colle-le dans Claude ou Gemini (tes skills) » ; notice : menu Exporter mis à jour (« Copier pour Notion » retiré en 5.12.18). Consignes inchangées.

## 5.12.63 — Guide de lecture de l'entretien (17/11/2026)
- `TM_GUIDES.entretien` (test-guides.js) : mesure, lire (par question, écarts, point d'engagement, équipe anonyme), dims.bar, croise, signaux, suivi. Catalogue à régénérer : `entretien.md` du Drive à remplacer.

## 5.12.62 — Récit en je (17/11/2026)
- Option de test `recit(t,se)` (markdown) : boutons `tm-recit` (PDF) et `tm-recitc` (copie) dans Exporter (`hasRecit`) ; `entretien` l'implémente à partir des réponses, sans IA.

## 5.12.61 — Description de l'entretien (17/11/2026)
- Description du test `entretien` : mention des engagements ; catalogue régénéré (nouveau fichier `entretien.md` déposé dans le Drive ; `00-index.md`, `audit.md`, `pcl5.md` à remplacer à la main).

## 5.12.60 — Reprise des engagements (17/11/2026)
- Option moteur `prefill(prev)` (engine.js, `tmCreate`) : texte repris de la dernière passation qui en a (`s.pre` mémorise ce qui est prérempli, `tmPurgeEmpty` l'ignore). `entretien` : e1 à e5 → p1 à p5.

## 5.12.59 — Engagements dans l'entretien (17/11/2026)
- `test-entretien.js` : sections `pt` (point d'engagement, p1 à p5, note 0-10 + texte facultatif, décision garder / ajuster / remplacer, jamais « bilan ») et `eng` (engagements e1 à e5, texte, familles en indice) ; décision de Darius : tout dans la même trame, pas de carnet. Mode `bar` inchangé. Piste : préremplir le point d'engagement depuis la passation précédente.

## 5.12.58 — Entretien individuel pour les coachs accompagnés (17/11/2026)
- `entretien` ajouté à `GRP_T` (coach-supervise), `CSIDS` (practitioner-access.js), `CS_GROUP_FILES(_IDS)` (`functions/api/sup/[op].js`, fichier `test-entretien.js`) ; option moteur `modes` : `bar` (b1 à b8) et `full` ; équipe anonyme = `bar` seulement (pas de texte libre), groupe nominatif ou athlète seul = les deux, récit lisible par le coach. Pas dans `SOLO_T` (le baromètre sert aussi aux équipes anonymes). Suite : « Mes engagements » (carnet).

## 5.12.57 — Test Entretien individuel (17/11/2026)
- `test-entretien.js` (`entretien`, thème `relations`, `not:['cabinet','coach']`) : baromètre 7 items 0-10 + `b8` « ce qui pèse le plus », blocs texte `int` / `grp` / `suite` (`noNum`, `noCR`, `unscored`, `noScale`, `textOptional`), variantes `{base, collectif}` (groupe / entourage), pas de score global. Formulation propre à l'appli, À RELIRE. Suite prévue : « Mes engagements » (carnet) et compte rendu en « je ».

## 5.12.56 — Effacer mes réponses (17/11/2026)
- `update('reset'|'undo')` dans engine.js (`tmResetSnap`), boutons dans `QuestionnaireRun.tsx` (côté praticien seulement, pas dans la page de l'athlète). Efface réponses, thermomètre, notes praticien et IA ; garde date, séance, version, identité.

## 5.12.55 — Passation vidée = passation vide (17/11/2026)
- `tmPurgeEmpty` : le vide se juge sur le contenu (score, texte, parts), pas sur la présence de clés dans `answers` (effacer une réponse laisse la clé avec score null / texte vide).

## 5.12.54 — Bibliothèque ; passations vides retirées (17/11/2026)
- `coaching-tools/bibliotheque/legacy/controller.js` (`libOpen`, `data-lib`) : consultation en lecture seule des tests (TM_THEMES), protocoles (`protoDetail`), carnets (`carnetDetail`), parcours ; entrée dans Plus et le rail.
- `tmPurgeEmpty` (engine.js) : une passation sans réponse, thermomètre, séance, IA ni notes est retirée (marqueur de suppression) à l'affichage de la liste des tests.

## 5.12.53 — Carnets : mise en page équilibrée (17/11/2026)
- `.ca-form` en grille 2 colonnes dès 700 px (`.ca-fld`, `.full` pour curseurs, notes, intertitres), contenu centré (820 px), rail sans cadres de groupes.

## 5.12.52 — Page Carnets refaite (17/11/2026)
- `carnets/legacy/controller.js` : `.ca-wrap` (bandeau gauche 320 px dès 1000 px, sélecteur repliable sur mobile), `drawTabs` en liste verticale avec compteurs, titre `.ca-h1` et introduction `.ca-intro`.

## 5.12.51 — Messages de protocole en bandeau (17/11/2026)
- `#pr-ban` sous `.pr-top` remplace le paragraphe `msg` du corps ; bouton Fermer (`banx`).

## 5.12.50 — Raccourcis de conduite en boutons (17/11/2026)
- `navHtml` : boutons `.pr-ni` avec icône SVG et compteur, section active surlignée (défilement + clic).

## 5.12.49 — Conduite de protocole en pleine largeur (17/11/2026)
- `runView` : grille `.pr-run` (bandeau gauche collant `.pr-side` : étapes + raccourcis `jump`, colonne `.pr-main`) dès 1000 px ; `.pr-body.wide` (1320 px, surcharge la largeur de lecture de studio.css).

## 5.12.48 — Page Protocole refaite (17/11/2026)
- `protocoles/legacy/controller.js` : `runView` (bandeau, progression, carte d'étape unique, liste d'étapes en coche), `testCard` (état + action principale + menu), boîte à outils repliable, repères en encart ; `testTitle` avec repli `LICT` pour bdi / bai / asrs (tests sous licence non enregistrés sans énoncés).

## 5.12.47 — L'IA reçoit tout sauf les noms (16/11/2026)
- Décision de Darius : `noAI` n'exclut plus rien de l'analyse IA (`tmAiText`, vue d'équipe) ; `tmAiSkip` / `TM_AI_LICENSED` (bdi, bai, asrs) garde seulement les tests sous licence, qui n'envoient que le résultat calculé (`tmAiSummaryText`). Les alertes praticien ne partent pas. `noAI` garde son effet sur le compte rendu de l'athlète. Les notes « Jamais transmis à l'IA » de l'AUDIT et du PCL-5 sont retirées. Hors périmètre : EMDR, carnets, séance, exposition, arrêt (toujours jamais envoyés). Contrôle sur 127 tests × sports × 6 scénarios (harnais Playwright exposant `tmAiText`, `tmAutoPrat`, `tmDossierHtml`, `tmQrMd`, `tmMarkdown`) : aucune exception, aucun nom dans les envois, aucune valeur invalide, monotonie des notes, totaux dans la grille. À valider par Darius : grilles du CAST et du Fagerström.

## 5.12.46 — Correction : lectures fausses envoyées à l'IA (16/11/2026)
- Bug : `tmAiText` recalculait l'analyse sans les items `noAI` mais gardait `readings` / `alerts` du test, qui s'exécutaient sur une liste vide (`full([])` vrai, total 0) : l'AUDIT partait à « 0/40, faible risque ». `readings` et `alerts` sont retirés du test recalculé. Reste à décider : envoyer le résultat calculé (comme `tmAiSummaryText`) à l'analyse approfondie des tests entièrement `noAI`.

## 5.12.45 — Plan automatique (16/11/2026)
- `planDraft` (engine.js) : le texte par défaut « Définir un objectif concret » devient « à préciser avec la personne : situation concrète, signe observable, échéance » (82 tests sans `levers.weak`). Écrire de vrais leviers par test reste à faire avec Darius.

## 5.12.44 — Consigne de la proposition IA (16/11/2026)
- `tmSysProp` (engine.js) : « client » au cabinet, point fort seulement s'il s'appuie sur une donnée fournie, ni délai ni contexte inventé. Utilisée par « Proposer avec l'IA » seulement.

## 5.12.43 — Proposition IA sur les tests exclus de l'IA (16/11/2026)
- Décision de Darius (option 1) : `tmAiSummaryText` (engine.js) n'envoie que le résultat calculé (total / niveau de `card`, moyennes par dimension, `scoreNote`, majeur oui/non) quand tous les items sont `noAI` (`aiBlank`) ; jamais de réponse, d'alerte, de lecture croisée ni de nom ; accord `ia-consent` exigé par `iaReady`. Seule « Proposer avec l'IA » est concernée ; l'Analyse IA et « Copier les données » restent inchangées.

## 5.12.42 — Bouton IA grisé expliqué (16/11/2026)
- QuestionnaireResult.tsx : message sous « Proposer avec l'IA » quand `aiAvailable` est faux (pas de clé).

## 5.12.41 — Tests cliniques remplissables seul (16/11/2026)
- `item.labelled` (posé par `mk`) : QuestionnaireRun affiche les réponses en toutes lettres (parse de `scaleTitle`, repli sur les chiffres si l'échelle n'est pas couverte). `item.skipWhen {id,eq}` : `TM.analyze` compte 0 et pose `skipped`, l'écran remplace la question par une ligne (AUDIT u2 à u8 si u1 = 0) ; annexe et PDF « Question passée ». AUDIT : lecture d'incohérence u2 ≥ 3 avec u3 = 0, vocabulaire « dépendance probable » unifié.

## 5.12.40 — Réponse choisie et plan des tests cliniques (16/11/2026)
- `tmAnsLabel` (engine.js) : libellé de la réponse lu dans `scaleTitle` (« 0 = …, 1 = … ») selon `raw`, affiché dans l'annexe du dossier HTML et `tmQrMd` ; vide si le format ne correspond pas. Option moteur `fixedPlan` (remplace `planDraft`) posée par `mk` dans test-cliniques.js.

## 5.12.39 — Partie Praticien automatique (16/11/2026)
- Demande de Darius : l'appli conçoit la partie Praticien, l'IA propose en dessous sans rien remplacer, l'export HTML sans IA. `tmAutoPrat` / `tmAutoPratMd` (engine.js) : texte calculé à partir de `a` (aucune IA). Onglet : lecture automatique, `Mes notes` (`CoachNotesView`), proposition IA affichée à part (`notesMd(preview)`), bouton « Proposer avec l'IA » désactivé si `aiBlank` (tout `noAI`). `notes.src='ia'` posé par « Garder dans mes notes », remis à vide à la première modification : `tmDossierHtml` n'exporte que l'auto et les notes sans `src:'ia'`, plus de section Analyse IA. Bouton « Proposer un brouillon de plan » retiré (le plan proposé est dans la lecture automatique).

## 5.12.38 — Annexe du dossier HTML (16/11/2026)
- `tmDossierHtml` : l'annexe affiche `prompt` quand le libellé est générique (« Question n »).

## 5.12.37 — Onglet Coach en blocs (16/11/2026)
- Demande de Darius : plus de champs, un rendu comme l'analyse IA. `CoachNotesView` (QuestionnaireResult.tsx) : `notesMd` → `PlainMarkdown sections`, bouton Modifier qui rouvre `NotesForm` (champs d'office si vide).

## 5.12.36 — Onglet Coach lisible (16/11/2026)
- `AutoArea` (QuestionnaireResult.tsx) : observations et objectifs du plan en textareas qui s'agrandissent avec le contenu (classe `.coach-area`), objectifs plus en `input` d'une ligne.

## 5.12.35 — Bouton Terminer (16/11/2026)
- Demande de Darius : un bouton pour quitter en enregistrant. Une PWA ne peut pas se fermer : `window.adnFinish` (lock.js) ouvre un dialogue (`FinishDialog`, Settings.tsx) qui lance l'enregistrement (`pagehide`, `DB.flush`), la sauvegarde chiffrée forcée (`adnBackupNow`, `adnBackupState` dans automatic.js, délai 25 s), signale une séance ouverte, affiche « Tout est enregistré », propose « Verrouiller maintenant » (`lkShow`, seulement si un code existe) et « Fermer la fenêtre » (`window.close`, message de repli). Entrées : Plus > Gestion et rail (`[data-finish]`).

## 5.12.34 — Mise en forme de l'analyse IA des tests (16/11/2026)
- `src/ui/PlainMarkdown.tsx` réécrit (analyse par blocs : titres, listes à puces / numérotées avec retraits, gras, italique, code, citations, filets, tableaux ; texte inerte) avec l'option `sections` (chaque titre `##` = bloc à filet d'accent) utilisée par `QuestionnaireResult` (analyse et comparaison) ; CSS `.md*` dans application.css ; `tmMdHtml` dans engine.js pour la version imprimée (avant : texte brut avec `<br>`). Les autres usages de `PlainMarkdown` (profil, dossiers, document) gagnent le même rendu sans les blocs. Testé : sections, liste numérotée, tableau, italique, balises affichées comme texte, pas de débordement à 390 et 1200 px.

## 5.12.33 — Modèles Gemini (16/11/2026)
- Demande de Darius : mettre à jour les modèles Gemini. Aucun identifiant n'est écrit en dur : `pickDefault('gem')` choisissait le premier `-pro` ou `-flash` de la liste de l'API (souvent un ancien) et excluait `-pro-preview`, et le modèle enregistré n'était jamais revu. Maintenant : version la plus haute parmi Pro / Flash (hors lite, customtools, latest, thinking, exp, image), à version égale Pro puis stable ; `ensureModel` relit la liste tous les 14 jours (`modelsAt`) en gardant un choix manuel encore listé ; `gemPost` refait l'appel une fois si le modèle est introuvable (404) après avoir relu la liste. Le 16/11/2026 la doc Google liste gemini-3.8-flash (GA), gemini-3.6-flash, gemini-3.1-pro-preview (aperçu, pas de Pro stable) et gemini-4-argon (non rangé Pro / Flash, donc non choisi d'office mais sélectionnable dans Réglages) ; gemini-3.7-flash et 3.5-flash sont redirigés ; 2.0 arrêté ; 2.5 réservé aux anciens utilisateurs. Testé par simulation (liste, 404 puis reprise).

## 5.12.32 — Navigation unifiée (16/11/2026)
- Audit demandé par Darius : mêmes noms et même logique sur téléphone, tablette et PC, utilisable sans notice. Décisions : « Dossier » (pas « Bilan ») pour la fiche de la personne ; quatre entrées (Accueil, personnes, Dossier, Plus) ; Plus en quatre groupes Séance / Suivi / Dossier / Gestion avec recherche d'outil (`plusFilter`, `#plusSearch`) ; le rail (`buildNav`) reprend les mêmes groupes ; bouton `#bTools` et panneau « Outils de séance » supprimés (panneau d'en-tête = changement d'espace seulement), `#bSeance` permanent dans l'en-tête, puce respiration retirée de l'en-tête ; `TabletControls` ne rend plus le bouton `#bRail` : le rail ne se replie plus (il pouvait rester caché sur PC sans autre navigation) ; « Accès des coachs » devient « Accès Mentorat » ; libellés du rail alignés sur les pages de Plus. Espaces Mentorat et Cabinet : l'entrée de la personne reste « Tests ».

## 5.12.31 — Carnet de suivi pour les coachs accompagnés (16/11/2026)
- Demande de Darius : ouvrir « Suivi de la semaine » aux mentorés (offres `super` et `coachsport`, niveau complet, pas `athlete`) ; mineurs non exclus (accord du représentant légal recueilli par le coach). `carnets.js` ajouté au paquet serveur (`build.py`, `bundleFor` : seulement si l'accès autorise l'outil `outilsuivi`, déblocage dans `practitioner-access.js`). Portail (`coach-supervise/legacy/controller.js`) : `supCar*` (carte, envoi via `ADNCoach.createLink` avec `carnet:true`, relève chiffrée, vue par athlète), carnets rangés par `cid`, `window.carnetsOpen(view)` filtre onglets et données, `supSendPoll` ignore les boîtes `e.car`. Testé de bout en bout avec KV simulé (envoi, dépôt athlète, relève, vue, rien en clair) pour `super` et `coachsport` ; à tester en vrai sur Cloudflare. Limites : lien 30 jours, pas de vue d'équipe côté coach, CGU non modifiées.

## 5.12.30 — Carnet « Suivi de la semaine » (16/11/2026)
- Demande de Darius : retour hebdomadaire de l'athlète. `carnets/legacy/controller.js` : carnets `suivi` (complet, environ 10 min) et `suivic` (court, thème tournant sur 3 semaines via `suWeek`, champs `SU_EXT` masqués, `SU_TH` par groupe) ; nouveaux types de champ `h` (intertitre), `a` (texte long), `q` (curseur sans valeur de départ : pas de réponse tant qu'on n'y touche pas), `z` (choix avec ligne vide) ; option de carnet `vis` (champs affichés). Aucun champ obligatoire, enregistrement dès une seule réponse, « non renseigné » dans les courbes. Montre recopiée (sommeil, FC repos, VFC, score de marque, pas), sommeil sans appareil (coucher, lever, réveils, qualité). Vue praticien `suView` (jamais montrée à l'athlète) : alertes, courbes avec moyenne propre, charge, écarts ressenti / montre, mots de l'athlète, vue d'équipe anonyme (`suTeam`, même `f-equipe` et même sport, 3 athlètes minimum, retours des 14 derniers jours). Envoi par lien et relève inchangés (`envoiCarnet`, `carnetMerge`). Limite : le lien reste ouvert 30 jours (`ENV_DAYS`) et 60 dépôts, à renouveler chaque mois. Trame À TESTER.

## 5.12.29 — Senseï retiré d'ADN Win (15/11/2026)
- Demande de Darius : deux applis distinctes. Module `coaching-tools/sensei` (liste de liens, 97 outils), entrées Plus, centre de séance et menu supprimés ; catalogue des skills sans la page `seance-sensei` (à régénérer).

## 5.12.28 — Liste Senseï complète (15/11/2026)
- `coaching-tools/sensei/legacy/controller.js` : la liste de liens `EXS` passe de 74 à 97 outils (générée depuis Senseï 2.11.89 : id, titre, type, chapitre, durée). Aucun texte copié ; les liens `?x=<id>` ouvrent l'outil dans Senseï.

## 5.12.27 — Copie automatique : avertissement si le lien n'a pas de clé (14/11/2026)
- Portail coach accompagné et athlète suivi (`coach-supervise/legacy/controller.js`) : un lien sans clé ne peut pas démarrer la copie chiffrée (`syOk` faux) et rien ne le disait. `bkRemind` et `bkStatus` affichent maintenant « lien trop ancien, demande un nouveau lien à Darius » (même message que l'avertissement existant des envois). Vérifié par un test de bout en bout avec le vrai serveur et un KV fictif : copie chiffrée et restauration sur appareil neuf pour les offres coach mental, coach sportif et athlète suivi.

## 5.12.26 — Bouton de consentement harmonisé (13/11/2026)
- Le bouton « Continuer » des portails coach et athlète utilise le style des actions principales, à la place du bouton natif de 18 à 22 px. Les contrôles de régression vérifient une cible d’au moins 44 px, un texte lisible, les accords nécessaires et le focus clavier visible. Aucun changement de configuration Cloudflare.

## 5.12.25 — Menus des espaces et des suivis (13/11/2026)
- Le sélecteur utilise les identifiants typés des espaces : Mentorat retrouve son libellé et un libellé manquant est détecté à la compilation. Les options d’un suivi choisissent leur position selon la zone visible, au-dessus si nécessaire, puis se repositionnent au défilement ou à la rotation. Les contrôles de régression vérifient les libellés, la destination Mentorat, les actions accessibles en petite hauteur et la rotation sous Chromium et WebKit. Aucun changement de configuration Cloudflare.

## Correctif serveur Stripe — non publié (12/11/2026)
- Le webhook signé relit l'abonnement courant via la clé `STRIPE_KEY` déjà utilisée pour les paiements, au lieu de déduire les droits du contenu d'un événement ancien. Les rejeux et les événements de l'ancien abonnement ne remplacent pas le nouvel abonnement actif ; un échec réseau ou une réponse invalide ne modifie aucun droit et permet une nouvelle livraison. Tests sans dépendance ajoutés à `tools/stripe.test.js` et au contrôle habituel. Portée limitée à Stripe : aucun changement des dépôts, du KV ou de la configuration Cloudflare, aucun déploiement.

## 4.79 — Coffre des clés du praticien (04/11/2026)
- Demande de Darius (passer du PC au smartphone ou à la tablette sans manipuler de liens). `functions/api/sup/[op].js` : actions admin `vget` / `vput` (blob `sup:v:admin`, 409 si une version plus récente existe) ; `practitioner-access.js` : `vsync` / `vpush`, clés `adnwin_supkeys` chiffrées (PBKDF2 250000 + AES-GCM) avec un mot de passe de synchronisation gardé dans `adnwin_supvp` (hors sauvegardes), fusion des clés à l'ouverture de la page des accès, dépôt après chaque création ou renouvellement. Le serveur ne connaît pas ce mot de passe (choix de Darius : mot de passe séparé du secret administrateur). Tests : `access-api.test.ts`, `vault-ux.cjs` (ajouté à `check.sh`).

## 4.78 — « Copier le lien » sur tous les appareils (04/11/2026)
- Demande de Darius. `QuestionnaireLinks.tsx` (`env-cp`) et `Breathing.tsx` (`rs-cp`) : le bouton n'est plus réservé à l'ordinateur ; « Mail » reste sur ordinateur. Texte d'aide de `CoachLanding.tsx` mis à jour.

## 4.77 — Bouton « Envoyer par mail » (04/11/2026)
- Demande de Darius. `practitioner-access.js` : action `sendmail` (mailto avec destinataire `fresh.to`, objet, texte et lien), `copymail` partage le même texte ; `AccessManagement.tsx` : bouton « Envoyer par mail ». Pas d'envoi automatique : le lien contient la clé, qui ne doit pas passer par un serveur de messagerie.

## 4.76 — Textes de mail avec les liens (04/11/2026)
- Demande de Darius (risque que les liens passent pour malveillants dans les mails ; textes validés). `practitioner-access.js` : action `copymail` (`fresh.mail` = `new` ou `renew`) et bouton « Copier le mail » dans `AccessManagement.tsx` (`mailable`) ; `links.js` : message d'accompagnement du lien de test d'un athlète plus complet (tutoiement ou vouvoiement selon `vous`). Le domaine propre (`app.mentalwin.fr`) et SPF / DKIM / DMARC restent à régler côté Cloudflare et messagerie.

## 4.75 — Textes juridiques de la copie chiffrée, compléments moteurs (04/11/2026)
- Demande de Darius (CGU validées le 04/11/2026, version `2026-11-04-cgu7`). `src/legal.py` : article 5 (copie de synchronisation, conservation du lien) et ligne confidentialité ; `[op].js` : clé de la copie renommée `sup:y:` (`sup:s:` sert déjà au suivi des abonnements Stripe), suppression à `del` et à `renew`. `Motricite.tsx` : poussée isométrique, échauffements par profil, repères de course (cadence, drop) du guide, « À tester », avec rappel que ce sont des repères non sourcés (reprise demandée par Darius). `CLAUDE.md` : clé `sup:y:`.

## 4.74 — Préférence motrice complétée (guide ActionTypes), consignes par profil (04/11/2026)
- Demande de Darius (PDF « Encyclopédie ActionTypes » et « Biomécanique », intégration validée, tous sports hors cabinet). `Motricite.tsx` : huit sélecteurs `pm-coord`, `pm-ouv`, `pm-axe`, `pm-main`, `pm-oeil`, `pm-ei`, `pm-sn`, `pm-tf`, champ `pm-consigne`, protocoles d'observation (marche, rotation, œil directeur), tableau de consignes selon le profil, niveaux « À tester » et ligne Wulf 2013 « Plausible » ; `profile.js` : champs repris dans la synthèse. Exercices `auto4` et `auto5` (focalisation externe, habiletés) ; `auto1` existait déjà. Non repris volontairement : chiffres du guide (cadence, drop, temps de contact), poussée isométrique, échauffements physiques et prescription de matériel (hors cadre : pas de correction technique).

## 4.73 — Copie automatique chiffrée des données du coach (04/11/2026)
- Demande de Darius (données qui suivent d'un appareil à l'autre). Serveur `functions/api/sup/[op].js` : actions `sput` / `sget`, un blob `sup:s:<empreinte>` (iv + texte chiffré, 1,5 Mo max), refus 409 si une copie plus récente existe (`base`). Client (`coach-supervise/legacy/controller.js`, `syPush` / `syPull` / `syStart`) : clé AES = SHA-256(clé du lien + « |sync »), chiffrement avant envoi des `BK_KEYS`, reprise au démarrage si la copie est plus récente (question seulement si l'appareil a des changements non copiés), envoi toutes les 45 s et à la mise en arrière-plan ; `bkRemind` se tait et `bkStatus` indique la copie. Limite : un renouvellement de lien change la clé et l'empreinte, donc la copie de l'ancien lien n'est pas lisible (la reprise locale 4.68 reste). Tests : `access-api.test.ts` (copie, conflit, isolation), `recipient-ux.cjs` (deux appareils). À valider par Darius : CGU et confidentialité (`src/legal.py`) disent encore que les données restent dans le navigateur.

## 4.72 — Notice : plus de « supervision » (03/11/2026)
- Demande de Darius. `Notice.tsx` : l'entrée historique du renommage ne cite plus « supervision » ni « supervisé » (reformulée, mentionne le passage à « Mentorat » en 4.65). Aucun autre changement.

## 4.71 — Aide du coach à jour, rappel de garder le lien (03/11/2026)
- Demande de Darius. `CoachLanding.tsx` : étape d'envoi de la trame réécrite pour l'offre `super` (trame de départ une fois, problématiques une à une), paragraphe « Garde ton lien personnel » ; `CoachShell.tsx` : ligne dans le bloc de sauvegarde ; `AccessManagement.tsx` : rappel dans l'écran qui affiche le lien. Constat : le lien n'est plus dans l'adresse après ouverture (code gardé en local, jamais synchronisé par Chrome).

## 4.70 — La trame de départ ne s'envoie qu'une fois, sur tous les appareils (03/11/2026)
- Demande de Darius : un coach qui ouvre son lien sur un second appareil voyait la trame « pas envoyée » (état gardé en local) et pouvait la renvoyer. Serveur (`functions/api/sup/[op].js`) : champ `sk` de l'accès posé au premier dépôt `squelette` ; second dépôt refusé en 409 `deja` (sauf ancien parcours) ; `sk` renvoyé par `app` ; action admin `set` avec `skReset:true` pour autoriser un nouvel envoi (bouton « Autoriser un nouvel envoi de la trame », page Accès des coachs). Client : `boot.html` passe `sk` à `__SUP`, `supGo` marque la trame comme envoyée (redirection vers `#/probleme`), message sur 409. Tests : `access-api.test.ts` (+1), `recipient-ux.cjs` (+2).

## 4.69 — Rappel de sauvegarde sur l'accueil du coach (03/11/2026)
- Demande de Darius, suite à la 4.68 (nouveau lien sur un autre appareil = données perdues sans sauvegarde). `CoachLanding.tsx` : prop `bkRemind` et carte `#sup-bk-card` (bouton `#sup-bk-remind`, même action que `#sup-bk-save`) ; `controller.js` : `bkRemind()` (données présentes et aucune sauvegarde, ou sauvegarde de plus de 30 jours) ; la carte disparaît après `bkSave`. Tous les niveaux et offres. `tools/recipient-ux.cjs` : 3 contrôles.

## 4.68 — Nouveau lien d'un coach : reprise de ses données (03/11/2026)
- Demande de Darius. Les données du coach sont rangées sous l'empreinte SHA-256 de son code : un nouveau lien (renouvellement) créait un rangement vide et laissait l'ancien orphelin. `boot.html` : si le code précédent de l'appareil a des données et que le nouveau n'en a pas, le coach choisit de les reprendre (copie, l'ancien rangement n'est pas effacé) ; jamais automatique, pour ne pas donner les données d'une personne à une autre sur un même appareil. La migration de 2.53 reprend aussi `adnwin_sup_pb` (problématiques). Confirmation de renouvellement (practitioner-access.js) complétée. `tools/recipient-ux.cjs` : cas renouvellement et deux cas d'isolation (refus de la reprise).

## 4.67 — « Accompagnement de coachs » devient « Mentorat de coachs » (03/11/2026)
- Demande de Darius, « seulement dans le cadre qui convient » : libellés de l'espace et de la relation Darius / coach (`SPACE_NAMES`, fil d'Ariane, `definition.ts`, catalogue des tests, sport `coach`, thème et titre du protocole `supervision`, mentions « espace Mentorat » dans l'aide et la page des accès). Inchangés : trames d'accompagnement et tests (accompagnement des athlètes par le coach), CGU et confidentialité, « coach accompagné ».

## 4.66 — « Tutorat » remplacé par « Mentorat » (03/11/2026)
- Demande de Darius (sens : transfert de compétences ou suivi individuel par un pair expérimenté). Même portée que la 4.65 : nom de l'espace seulement ; `tools/header-ux.cjs` mis à jour.

## 4.65 — Espace « Accompagnement » renommé « Tutorat » (03/11/2026)
- Demande de Darius, portée limitée au nom de l'espace : carte d'accueil, menu, en-tête (`HeaderContext`), lien de retour (`navigation/controller.js`), mode d'emploi. CGU, confidentialité, « coach accompagné » et notices anciennes inchangés. `tools/header-ux.cjs` mis à jour.

## 4.64 — Test recipient-ux remis à jour, en-tête du coach accompagné à 320 px (03/11/2026)
- Demande de Darius. `tools/recipient-ux.cjs` réécrit pour le parcours actuel (choix de l'athlète par `#sp-crep` / `#sp-csport`, trame de départ envoyée une fois puis problématique séparée, lecture seule après envoi) : 173 contrôles. Le test a révélé un vrai défaut : à 320 px l'en-tête du coach accompagné débordait (bouton « Accueil » à 355 px) ; le bloc titre peut maintenant rétrécir et passer à la ligne (`supervise-desktop.css`). `VERSION` 4.64.

## 4.63 — Nettoyage du code mort (03/11/2026)
- Demande de Darius. Retrait de 10 fonctions jamais appelées (entreprise : planAt, unitAction, catOfFiche, catOfParc, plus3 ; reqPhases ; mdToHtml ; rContact ; escA ; esc2), de personKind / spaceForKind, de variables inutilisées (APP_VERSION dans PractitionerShell, index dans Catalogue, badge dans Resources, import Space de people.ts, readJSON du test d'architecture). `tools/recipient-ux.cjs` : erreur isOutilsFile corrigée, mais le test reste périmé (il attend &#35;sp-sport pour l'offre accompagnement) et n'est pas relancé par `check.sh` rapide. Entrée de notice 4.63 ajoutée (le test `practitioner-ux` l'exige). `tools/header-ux.cjs` mis à jour (libellé d'espace « Accompagnement », plus « Supervision »). Aucun changement visible dans l'appli. `VERSION` 4.63.

## 4.62 — « Accès des coachs » et liens accès / dossier (03/11/2026)
- Demande de Darius. « Coachs accompagnés » (page `#/supervises`) renommée « Accès des coachs » (accueil, Plus, menu, titre, alertes). Carte d'accès : « Ouvrir son dossier » (`data-ac=dos`, DB.select + `#/tests`). Dossier du coach : « Gérer son accès » (`data-sd=acces`, `wantName` ouvre la carte après chargement). Mentions historiques de la notice et des textes juridiques inchangées. `VERSION` 4.62.

## 4.61 — Derniers liens « ‹ Tests » en boutons (03/11/2026)
- Demande de Darius (tous les liens de retour en bouton). Records.tsx (2) et ExerciseLibrary.tsx. Plus aucun lien de retour en simple texte dans src. `VERSION` 4.61.

## 4.60 — Liens de retour du coach accompagné en vrais boutons (03/11/2026)
- Demande de Darius. Les liens « ‹ Mon parcours », « ‹ Retour », « ‹ Tests »… de l'espace du coach accompagné prennent le style bouton (`sec`). `VERSION` 4.60.

## 4.59 — Adresse de contact : darius@mentalwin.fr (03/11/2026)
- Demande de Darius. Remplace contact@mentalwin.fr partout (legal.py, CoachLanding, boot.html, public/paiement). Les `VERSION` des textes juridiques ne sont pas changées : pas de nouvelle acceptation forcée pour un changement d'adresse. `VERSION` 4.59.

## 4.58 — Accueil du coach accompagné : ordre des blocs (03/11/2026)
- Demande de Darius. Carte « Ta prochaine étape » (trame, première problématique, autre problématique), bloc « Mon accompagnement » (trame, documents, pratique, débriefs, fiche du moment), puis « Avec mes athlètes » (athlète, tests, boîte à outils, groupes, respiration), « Réglages » (photo). Autres offres : photo en dernier. `VERSION` 4.58.

## 4.57 — Trame et problématiques : une seule entrée « Ma trame » (03/11/2026)
- Demande de Darius. Une seule tuile « Ma trame » (`#/trame`) : avant l'envoi, la trame de départ ; après (ou ancien parcours), `#/trame` renvoie vers `#/probleme` avec une ligne « Consulter ma trame » (`#/trame/lecture`). Après l'envoi de la trame, bascule automatique vers les problématiques. `VERSION` 4.57.

## 4.56 — Trame de départ : mise en garde avant envoi (03/11/2026)
- Demande de Darius. Texte sous la trame : n'envoyer que complète et sûre, un seul envoi ; la confirmation demande si la trame est complète. `VERSION` 4.56.

## 4.55 — Accueil : nom du coach sur la ligne des retours (03/11/2026)
- Demande de Darius. `supRecvList` (practitioner-access.js) regroupe les retours non lus par coach ; la ligne d'accueil (, prop ) affiche « Nom (libellés) ». `VERSION` 4.55.

## 4.54 — Coachs accompagnés : libellé du parcours plus clair (03/11/2026)
- Le bouton « Parcours de la trame » indiquait l'action et non l'état : le libellé affiche maintenant « Parcours actuel : ancien / nouveau » et un bouton « Passer au … ». `VERSION` 4.54.

## 4.53 — Coachs accompagnés : trame de départ puis une problématique à la fois (03/11/2026)
- Conception validée par Darius le 03/11/2026. Parcours `nouveau` (défaut) : `#/trame` ne montre plus que les étapes 1, 2, 3 et 6 (« trame de départ »), envoyée une fois (dépôt `squelette`, kind `squelette`) puis verrouillée ; `#/probleme[/id]` (`supProbleme`, `ProblemForm`) envoie une problématique par dépôt chiffré `pb-<id>` (kind `probleme`, ids des 17 de `TR_PB`, ou `x1`, `x2`… « Autre » avec nom), non renvoyable, brouillon dans `adnwin_sup_pb` (inclus dans `BK_KEYS`). Parcours `ancien` (champ `parc` de l'accès, réglé par le bouton « Parcours de la trame », `set {parc}` dans `[op].js`, renvoyé par `open` / `app` et lu dans `boot.html`) : l'ancienne trame reste lisible, verrouillée, seules les problématiques s'envoient.
- Réception (practitioner-access.js) : `recvFile` range `squelette` et `probleme` dans `store.__recus` ; `peutAnalyser`, `consigneClaude` (consignes vers `analyse-trame-supervise` et `analyse-problematique-supervise`), `trameEtat` ; pour une problématique, « Analyser dans Claude » ajoute les extraits du squelette déjà livré (`trameDeposee`). Le complément 4.50 à 4.52 reste valable pour l'ancienne trame. `VERSION` 4.53.

## 4.52 — Complément de trame : extraits de la trame déposée (02/11/2026)
- `trameExtraits` / `trameDeposee` (practitioner-access.js) : lit la trame déposée (slot `trame`), en tire par titre de carte (`.card h2`) la carte du fil, le kit d'outils, le tableau des séances 4 et suivantes et le modèle de bilan, en lignes « a | b | c », ajoutés au texte du complément. Si la trame déposée manque ou change de titres, la section est omise. `VERSION` 4.52.

## 4.51 — Complément de trame : fiches déposées comme source du « déjà livré » (02/11/2026)
- Demande de Darius. `fichesLivrees` (practitioner-access.js) lit la liste `dlist` des documents du coach accompagné, déchiffre les titres et les rapproche des problématiques de la trame (sans accents ni casse) ; `trDiff(md,liv)` les ajoute à la base ; le bouton « Préparer le complément » est visible même sans analyse marquée. `VERSION` 4.51.

## 4.50 — Coachs accompagnés : complément de l'analyse de trame dans l'appli (02/11/2026)
- Demande de Darius : ne plus dépendre d'un fichier d'état du skill. `store.__analyses` (id, v, at, upd, rid, probs, etapes ; fusionné par id, validé à l'import) enregistre ce qui est livré ; `trParse` / `trSnap` / `trDiff` / `trameInfo` / `consigneComplement` dans practitioner-access.js comparent la trame reçue à la dernière analyse (nouvelles, modifiées, disparues, étapes modifiées) ; boutons « Marquer comme analysée », « Préparer le complément », « Annuler la dernière marque » (Records.tsx). Le skill complement-trame-supervise sera raccourci. `VERSION` 4.50.

## 4.49 — Respiration guidée : personne assise un peu moins transparente (02/11/2026)
- Retour de Darius : 4.48 trop transparent. Opacité 0,72, assombrissement réduit, masque radial plus large. `VERSION` 4.49.

## 4.48 — Respiration guidée : personne assise plus fondue (02/11/2026)
- Demande de Darius. Image de la personne assise : opacité 0,5, légèrement assombrie, bords estompés par un masque radial pour qu'elle se fonde dans le fond ; le ventre lumineux garde sa force. `VERSION` 4.48.

## 4.47 — Respiration guidée : mise en page équilibrée, ventre plus lumineux (02/11/2026)
- Retour de Darius (capture sur téléphone) : l'anneau touchait les silhouettes, le bouton Pause chevauchait la tête, le ventre ne s'illuminait pas assez. `.rs-run` passe en colonne sans éléments flottants (silhouettes, scène, infos, bouton, personne assise : `order`, `justify-content:space-evenly`) ; taille de la scène `--st: min(66vw, 30vh, 330px)` avec marge pour l'anneau ; personne assise `min(46vw, 22vh, 190px)` ; éléments du haut et du bas masqués sous 520 px de haut. Ventre : mélange normal (le mode `screen` ne se voyait pas sur le gris clair), cœur blanc, opacité de 0,25 à 1 et échelle de 0,7 à 1,3. `VERSION` 4.47.

## 4.46 — Respiration guidée : image de la personne assise fournie par Darius (02/11/2026)
- Demande de Darius : utiliser son image de personne assise, fond retiré, à la place du dessin de 4.45. `public/assise.webp` (720 px, fond damier retiré par détection des pixels neutres clairs, bord adouci, 36 Ko) ; `Run` : `<img>` plus disque lumineux `.gl` (mélange `screen`, couleur de la phase) au niveau du ventre, mêmes réglages que le disque de 4.45 (opacité et échelle suivant le cercle). Chemin `/assise.webp` sur `/respi/`, relatif ailleurs ; ajoutée au cache hors ligne. `VERSION` 4.46.

## 4.45 — Respiration guidée : silhouettes en haut, personne assise dont le ventre s'illumine en bas (02/11/2026)
- Demande de Darius : l'image « silhouettes » en haut, et en bas une silhouette de personne assise avec le ventre qui s'illumine. `Run` : `.rs-sil` passe en haut (fondu vers le bas) ; SVG `.rs-fig` dessiné dans l'appli (aucune image ajoutée), disque `.gl` dont l'opacité et l'échelle suivent l'échelle du cercle (poumons vides à pleins) et dont la couleur suit la phase (`var(--c)`). Marges de `.rs-run` pour ne pas recouvrir le cercle ; les deux éléments sont masqués si l'écran fait moins de 560 px de haut. `VERSION` 4.45.

## 4.44 — Respiration guidée : silhouettes de l'appli en bas de l'écran (02/11/2026)
- Demande de Darius : l'image « silhouettes » de l'appli en bas de l'écran de respiration. `Run` (`Breathing.tsx`) : `<img class="rs-sil">` en bas du plein écran, opacité 0,5, fondu vers le haut (masque), derrière les boutons ; chemin `/silhouettes.webp` sur la page autonome `/respi/`, relatif ailleurs (déjà dans le cache hors ligne). `VERSION` 4.44.

## 4.43 — Respiration guidée : police plus fine pour la phase et le décompte (02/11/2026)
- Demande de Darius : la police de « Inspire / Expire » n'était ni fine ni élégante. `.rs-ph` : police système d'affichage (SF Pro, Segoe UI Variable, Helvetica Neue, Roboto), graisse 300, majuscules espacées ; décompte en graisse 200, plus grand. Aucune police téléchargée (hors ligne, CSP). `VERSION` 4.43.

## 4.42 — Respiration guidée : fond ambiant, ondes à l'expiration, pause qui pulse (02/11/2026)
- Suite de 4.41, demande de Darius. Les variables de couleur passent de la scène à `.rs-run` (`data-k`, posé par `Run`) pour que tout le plein écran les partage. Fond ambiant `.rs-amb` (dégradé radial mis à l'échelle avec le cercle, uniquement `transform`) ; deux ondes `.rs-wv` à l'expiration ; halo et anneau qui pulsent pendant les rétentions ; `prefers-reduced-motion` : ondes masquées, pulsations et transitions coupées. `VERSION` 4.42.

## 4.41 — Respiration guidée : couleur par phase, halo, anneau de progression (02/11/2026)
- Demande de Darius : embellir les animations des exercices de respiration. `controller.js` : `paint` reçoit en plus la nature de la phase (`in` / `out` / `hold` / `pre` / `end`, déduite des échelles de départ et d'arrivée) et la part écoulée ; `Breathing.tsx` (`Run`) : anneau SVG (`stroke-dashoffset`), halo mis à l'échelle comme le cercle, `data-k` sur la scène (couleur par variables CSS `--c` / `--g`, transition 0,9 s, désactivée si `prefers-reduced-motion`). Cercle : reflets en dégradés superposés sur une couleur de fond. Mise à jour par références (pas de rendu React à chaque image). Valable aussi pour `/respi/` et le portail des coachs accompagnés. `VERSION` 4.41.

## 4.40 — Photo du coach accompagné en tête de son portail (02/11/2026)
- Demande de Darius : la photo à la place de l'initiale dans l'en-tête du portail. L'en-tête affichait déjà la photo déposée par « Ma photo » ; elle n'était gardée sur l'appareil qu'après une transmission réussie. Elle est maintenant gardée d'abord (l'en-tête change tout de suite, même hors ligne), puis transmise ; message distinct si la transmission échoue. En-tête : photo de 64 px. `VERSION` 4.40.

## 4.39 — Photos plus grandes, et dans la page des tests (02/11/2026)
- Demande de Darius : photo plus grande et visible aussi sur la page des tests d'une personne (athlète, coach, client, parent). `QuestionnaireCatalogue.tsx` : photo de 128 px dans l'en-tête de la page ; profil : avatar 112 px quand il porte une photo (CSS) ; carte d'un coach accompagné : 160 px. `VERSION` 4.39.

## 4.38 — Photos visibles dans le profil et dans les cartes des coachs accompagnés (02/11/2026)
- Demande de Darius : voir la photo des athlètes et des accompagnés quand il ouvre leur carte. Le profil (`#dashAv`, `navigation/controller.js`) n'affichait que les initiales : il affiche maintenant `f-photo` (validée par `tmPhotoOk`) ; CSS : l'avatar avec photo reste visible quand l'illustration du sport est affichée (mobile). Page Coachs accompagnés : `accessPhoto(r)` (`practitioner-access.js`) lit la photo du dossier de même nom, affichée en tête du détail de la carte (`AccessManagement.tsx`). `VERSION` 4.38.

## 4.37 — « Comment ça marche » du portail : envoyer un test ou un exercice de respiration (02/11/2026)
- Demande de Darius : expliquer côté coach accompagné comment envoyer un lien de test ou d'exercice de respiration. `CoachLanding.tsx` : deux étapes ajoutées à l'aide (envoi par « Partager », Copier et Mail sur ordinateur ; respiration guidée en accès complet). `VERSION` 4.37.

## 4.36 — Partager : Copier et Mail sur ordinateur (02/11/2026)
- Retour de Darius : sur Windows, le menu de partage du système ne propose que les applis installées (pas de mail). Sur ordinateur (pointeur non tactile), « Copier le lien » et « Mail » reviennent à côté de « Partager » (tests et respiration) ; sur téléphone, « Partager » seul. `VERSION` 4.36.

## 4.35 — Lien de respiration partagé depuis le portail des coachs accompagnés (02/11/2026)
- Signalé par Darius : les liens d'exercices de respiration partagés ne déclenchent pas l'exercice. Cause trouvée : `linkFor` (respiration `controller.js`) construisait le lien depuis `location.pathname` ; dans le portail `/superv/` (même fichier dans le paquet), le lien devenait `/superv/respi/#/respi/...` (page inexistante). Corrigé : le segment `superv/` est retiré. Le lien depuis l'appli principale (`/respi/#/respi/...`) fonctionnait déjà (testé : l'exercice s'ouvre et démarre). `VERSION` 4.35.

## 4.34 — Un seul bouton Partager (02/11/2026)
- Demande de Darius (02/11/2026) : pour le partage des outils, ne garder que le bouton « Partager » de l'appli.
- `QuestionnaireLinks.tsx` (fenêtre « Lien à envoyer ») : Copier, SMS, mail et WhatsApp retirés ; un bouton « Partager » (`env-sh`) ouvre le partage système, ou copie le lien sans partage système (ordinateur) ; le champ du lien n'apparaît que si la copie échoue.
- `Breathing.tsx` (exercice de respiration) : même règle, bouton `rs-sh`. `VERSION` 4.34.

## 4.33 — Outils manquants : Après le sport, Mon plan colère, deux fiches de méthode (02/11/2026)
- Demande de Darius (02/11/2026), après la révision du skill d'analyse de trame (durées de protocole par problématique validées) : créer les outils manquants, y compris pour la colère même non validée.
- `src/coaching-tools/questionnaires/test-apresport.js` : « Après le sport » (`apresport`), 20 affirmations, 4 dimensions (identité hors du sport, projet, soutien, vécu), 2 questions écrites facultatives, `not:['cabinet']`, alerte praticien (vécu très difficile, 3114 / 119), thème « Santé et reprise ». Doublon partiel avec `identite`, gardé distinct. Formulations génériques, à adapter par sport avec Darius.
- `src/coaching-tools/questionnaires/test-plancolere.js` : « Mon plan colère » (`plancolere`), trame de construction (modèle `ancre`), complète `colere` (mesure) et la fiche coach `colere` ; niveau « À tester », thème « Émotions et bien-être ».
- `test-coachsport-outils.js` : fiches `communication` et `echangeparents` (versions équipe et individuelle, accord du sportif, mineurs), servies comme les fiches `colere` / `statut` (non `cs`).
- Enregistrés dans `TEST_FILES` (`build.py`) et `TM_THEMES` (`engine.js`). `VERSION` 4.33.

## 4.32 — Comparaison des accès et manifeste du portail (30/10/2026)

- `AccessManagement.tsx` (`Compare`) + `practitioner-access.js` (`compareTools`, `toolIds` par accès) : tableau des accès côte à côte, filtres Tout / Points communs / Différences. `build.py` génère `public/superv/manifest.webmanifest` (id et scope `/superv/`), lié depuis `coach-supervise/boot.html`. Limite connue : un seul code d'accès par navigateur (`adnwin_supcode`).

## 4.31 — Partage des exercices de respiration (30/10/2026)

- `respiration/ui/Breathing.tsx` + `legacy/controller.js` (`link`) : boutons Partager (si disponible), WhatsApp, SMS, Mail à côté de « Copier le lien » ; la barre passe à la ligne.

## 4.30 — Bouton Partager et WhatsApp sur les liens d'envoi (30/10/2026)

- `core/messaging/ui/QuestionnaireLinks.tsx` : SMS et mail toujours proposés (destinataire vide accepté), bouton WhatsApp (`wa.me`), partage natif avec un seul texte message + lien. Demande de Darius : le coach accompagné n'avait que « Copier le lien » quand le navigateur n'offre pas le partage natif.

## 4.29 — Bilan et exemple ouvrables dans le portail du coach accompagné (30/10/2026)

- Cause : la route `#/documents/<id>` du portail (`coach-supervise/legacy/controller.js`) n'acceptait que `trame` et `p01`-`p20` ; `bilan` et `exemple` (acceptés par le serveur et listés) retombaient sur la liste. Regex alignée sur `SLOT` de `functions/api/sup/[op].js`.

## 4.28 — « Supervision » devient « Accompagnement de coachs » (29/10/2026)

- Décision de Darius (29/10/2026), pour écarter tout risque de confusion avec la supervision clinique ou une responsabilité sur la pratique du coach : supervision -> accompagnement, supervisé -> coach accompagné, superviseur -> accompagnateur. Libellés visibles seulement (écrans, tests, textes juridiques, CLAUDE.md) ; identifiants internes inchangés (`super`, `supervises`, `/superv/`, `data-workspace=supervision`, clés `sup:`). CGU : `VERSION` 2026-10-29-cgu6 (nouvelle acceptation), définition « Coach accompagné ». À faire relire par l'avocate. Les anciennes entrées de ce journal gardent l'ancien vocabulaire.

## 4.27 — Blessure en trois protocoles, carnets manquants, 14 jours entre séances (29/10/2026)
Demande de Darius après le tableau de bord des 17 trames. definitions.js : « Blessure et retour au jeu » (identifiant `blessure` en double avec controller.js, donc jamais affiché) remplacé par `blessarret`, `blessprepa`, `blessretour` (thème « Blessure et reprise », sources vérifiées en ligne le 29/10/2026 : Wiese-Bjornstal 1998, Evans et Hardy 2002, Ardern 2016, Webster 2008, Cupal et Brewer 2001, Multhaupt et Beuth 2018, Arvinen-Barrow et coll.) ; le protocole `blessure` de controller.js passe `hidden:true` (gardé pour les instances existantes, absent de la liste). controller.js : `ECART_MIN` = 14 jours pour les phases obligatoires (hors `ECART_HORS` : tabacstd, tabac, tcci, phobie, trauma, panique) ; `CARN_PROTO` rappelle le carnet au premier contact (colère, concentration, motivation, organisation, ancrage) ; carnet de confiance aussi rappelé dans `blessprepa`. carnets : `CARN.colere`, `attention`, `engagement`, `semaine`, `ancre` (À TESTER). practitioner-access.js : `PB_PROTO` « ble » → les trois protocoles (`protosOf` accepte une liste). Les tests réservés au cabinet restent inaccessibles aux athlètes (décision de Darius).

## 4.26 — Revue des parcours et protocoles avec les nouveaux outils (29/10/2026)
Demande de Darius. `ADD` dans protocoles/legacy/controller.js (tests ajoutés par protocole et par phase, sans doublon ; outils communs prepaseance / alliance à mi-parcours / apresseance / bilanaccomp au dernier contact ; rappel de l'entretien de départ au contact 1 ; carnet de confiance rappelé dans confdoute, erreurrebond, perfcomp, blessure) ; `X` dans courses.js (étapes ajoutées en fin de parcours, bilanaccomp ajouté aux parcours athlète et cabinet). Exclus des outils communs : supervision, entretiendepart, trauma. Les fiches `outil*` (boîte à outils des supervisés) ne sont pas des tests : non rattachées. À TESTER, À RELIRE.

## 4.25 — Dépôts « bilan » et « exemple » pour un supervisé (29/10/2026)
Emplacements fixes `bilan` et `exemple` en plus de `trame` et `p01`..`p20` (`SLOT` dans functions/api/sup/[op].js, `FIXED` dans practitioner-access.js, lignes `DocRow` dans AccessManagement.tsx, sections « Mon bilan » et « Exemple travaillé » dans « Mes documents »). Chiffrement et clé du lien inchangés. Bouton « Ouvrir » sur chaque document déposé : action admin `dget` (renvoie le blob chiffré), déchiffrement local, cadre isolé plein écran (`showDoc`). Tableau de bord praticien : `store.__tdbSup` = {title,html,at} dans le dossier du supervisé (local, 300 Ko, ouverture en iframe sandbox), hors serveur et hors « Mes documents ».

## 4.24 — Carnet de confiance, entretien de départ, bilan d'accompagnement (29/10/2026)
Demande de Darius après la trame de Rose Beleng (outils cités sans contenu fourni). `CARN.confiance` (carnets), protocole `entretiendepart` (definitions.js, theme « Entretiens et bilans »), `bilanaccomp` passe à 12 questions (bf11 ressenti, bf12 ce que je changerais) à la place d'un « Questionnaire de satisfaction » (doublon évité). Trames propres à l'appli, À TESTER, à relire.

## 4.23 — Ancrage hypnotique, version longue (28/10/2026)
Script `h_ancre_long` (theme hypno), texte fourni par Darius ; pauses = 3 s, silences = 5 s ; trois adoucissements (fibres musculaires et neurones, calme chirurgical / froid, carburant pur).

## 4.22 — Entraînement sous pression, ancrage hypnotique (28/10/2026)
Fiche `pression` (`cs:1`) dans `test-coachsport-outils.js` (encadrée : pas de gage physique pour mineur, pas d'apnée après effort) ; script `h_ancre` (theme hypno) dans imagerie controller ; trames fournies par Darius, validées.

## 4.21 — Imagerie : 4 phases, reprise de geste, reprise après erreur (28/10/2026)
Scripts `i_geste4`, `i_reprisegeste`, `i_erreur` (thème `geste`) dans imagerie controller ; demandés par Darius d'après un texte généré qu'il a collé : l'acronyme SWITCH à 6 lettres n'est pas repris (le SWITCH du PDF = changement de croyances, fiche `switch`), le script d'erreur est nommé « Reprendre après une erreur » ; pas de correction technique du geste.

## 4.20 — Leviers dans les parcours, comparaison avec le bilan (28/10/2026)
`courses.js` : étapes `leviers` (pc-avant) et `bilanleviers` (pc-apres). `TM.tests.bilanleviers.resultModel` (texte prévu de la dernière fiche `leviers` du dossier + note appliquée, sans radar), vue praticien ; validé par Darius.

## 4.19 — Valeurs, Stratégie du succès, 12 phrases, W.I.N. (28/10/2026)
Tests `valeurs` (7 cases) et `succes` (3 succès x 6 cases + modèle + objectif), 12 sports + cabinet + coach ; fiche `phrases` (`cs:1`) dans `test-coachsport-outils.js` ; W.I.N. dans le protocole `concentration` (contact 2 et 3, source À tester) ; source PDF PNP 2.3, 2.5, 3.7, 5.1 ; validé par Darius.

## 4.18 — Modes, Observer/hypothèse, rappels EMDR (28/10/2026)
Tests `modes` (6 cases, 12 sports + cabinet) et `observer` (`only:['coach']`, ajouté à `TM_COACH_OK` et au thème coachs) ; `RULES` dans emdr controller + `<details>` dans `Stimulation.tsx` ; source PDF PNP 1.6, mission 3, 5.6 ; validé par Darius.

## 4.17 — Guide du premier entretien (28/10/2026)
`GE` / `guideState` dans seance controller, carte repliable dans `SessionCentre.tsx` (Préparation), notes `store.__entretien1` ; source PDF PNP 7.2 ; validé par Darius.

## 4.16 — Sources Ellis et Hofmann (28/10/2026)
Ajout à `Sources.tsx` pour `switch` ; références de mémoire, à vérifier.

## 4.15 — Fiche Changer une pensée / SWITCH (28/10/2026)
Test `switch` (14 cases en 3 temps, `textOnly`), 12 sports + cabinet + coach (ajouté à `TM_COACH_OK`), thème Compétition ; source PDF PNP 5.4 (Ellis/TCC) ; validé par Darius.

## 4.14 — SMART : évaluer, réajuster, identité (28/10/2026)
Section `ev` (v1 à v3, texte seul, `noCR`) ajoutée à `smart`, proposée à Darius (SMARTER + question d'identité), format validé par la demande « continue ».

## 4.13 — Respiration d'urgence 1-6-1 (28/10/2026)
Rythme `r161` (5-5, 1 min) ajouté au thème « calm » de la respiration, demandé par Darius ; Plausible.

## 4.12 — Fiches Décider sous pression et S.W.O.T (28/10/2026)
Tests `decider` (7 cases en 6 étapes) et `swot` (9 cases en 3 temps), `textOnly`, sans note, thème Compétition, 12 sports + cabinet, pas de coach ni de parent, validés par Darius ; externe du S.W.O.T par famille ; niveau « À tester », à relire.

## 4.11 — Protocole Stress enrichi (28/10/2026)
Protocole `stress` : lecture de la source (contrôle, imprévu, nouveauté, ego : Lupien), relecture de l'activation (Brooks, Jamieson, Crum, de mémoire, Plausible), séquence en 6 temps (contact 2), vigilance ajoutée. Aucune phase supprimée.

## 4.10 — Protocole Ancrage enrichi (28/10/2026)
Protocole `ancrage` : signaux d'alerte (contact 1), mission et distractions (contact 1), séquence signal-respiration-déclencheur-retour à la tâche (contact 2), moment de lancement analysé (contact 3), source « rouge puis bleu » ajoutée (À tester). Aucune phase supprimée.

## 4.09 — Test « Mon bilan de mes 5 leviers » (28/10/2026)
`test-bilanleviers.js` (id `bilanleviers`, 5 notes 0-10 `dim` l1 à l5, radar, 2 réponses écrites, thème Compétition, 12 sports + cabinet) ; validé par Darius, à part du « Bilan de post-compétition » qu'il n'altère pas ; contrôles : 5087 cotations, parcours basket et cabinet OK.

## 4.08 — Test « Mes 5 leviers pour le prochain match » (28/10/2026)
`test-leviers.js` (id `leviers`, `textOnly`, 5 réponses, thème Compétition, 12 sports + cabinet, pas de coach ni de parent) ; validé par Darius (format et sports) ; exemples d'objectif par famille à relire ; contrôles : 5068 cotations, parcours basket et cabinet OK.

## 4.07 — Protocole Habitudes durables (28/10/2026)
Nouveau protocole `habitudes` (definitions.js, thème Motivation et engagement) : MCD d'après le modèle de Fogg, intentions « si… alors… », délai médian de 66 jours ; 3 contacts + bilan facultatif ; sources de mémoire à vérifier ; pas de contenu repris de la formation PNP (formulations propres à l'appli).

## 4.06 — Photo ou initiales dans l'en-tête des supervisés (28/10/2026)
`CoachHeader` : prop `photo` (lue par `supMyPhoto`, localStorage `adnwin_sup_photo`) ou initiales du nom, icône de l'appli si pas de nom.

## 4.05 — Photo envoyée par le supervisé (28/10/2026)
Route `#/photo` (`supPhotoPage`, controller supervisés), tuile « Ma photo » (CoachLanding), dépôt `kind:'photo'` chiffré (JPEG 192 px, `tmPhotoOk`), relève : `store['f-photo']` du dossier (recvFile). Tous les accès.

## 4.03 — Dossiers des supervisés créés d'office (28/10/2026)
`ensureDossiers` (practitioner-access.js) crée le dossier de sport `coach` pour chaque accès `super` / `coachsport` au chargement de la liste, sans doublon (`findDossier`). Offre athlète : dossier créé sans sport (à choisir), dans l'espace Athlètes.

## 4.02 — Espace Supervision mis à jour (28/10/2026)
Dossier du coach : boutons protocole par problématique renseignée de sa trame (`pbHit`, `PB_PROTO`, `ent.pb` dans `recvFile`), fiche du moment affichée (`ficheDossier`), outil « Protocoles » dans le catalogue de l'espace Supervision (action `protocoles`). Une trame reçue avant 4.02 n'a pas `ent.pb` : le coach doit la redéposer.

## 4.01 — Changer le public d'un accès athlète (28/10/2026)

- Action `set` `mineur` (offre athlète seulement, remet `cgu` à null), bouton `min` dans la carte.

## 4.00 — Athlète suivi mineur (28/10/2026)

- Champ `mineur` de l'accès (création, `/app`), `CGU_MIN` / `VERSION_MIN` (legal.py, page /cgu-mineur/), acceptation par le représentant légal (`rl` au lieu de `maj`, même contrôle au paiement), `TM_MINOR` / `TM_ADULT` (majeur de la session fixé d'office), message de détresse avec 119, sélecteur Public dans le formulaire d'accès. Conditions mineur À FAIRE VALIDER.

## 3.99 — Protocole en un clic depuis le suivi (27/10/2026)

- `window.protoStart(id)` (protocoles), bouton `data-sd="proto"` (Records.tsx), `PROTOS_SV` dans `suiviTxt`.

## 3.98 — Protocoles des 17 problématiques (27/10/2026)

- definitions.js : `stress`, `organisation`, `communication`, `soutien`, `pressionparents`, `pressionclub`, `ancrage`, `blessure`, `erreurrebond`, `placegroupe` (4 contacts calqués sur la trame 17 problématiques de Darius). Correspondance problématique -> protocole : confiance=confdoute, stress=stress/perfcomp, organisation=organisation, motivation=motivation, communication=communication, soutien=soutien, fatigue=fatigue, pression parents=pressionparents, pression coach/club=pressionclub, ancre=ancrage, blessure=blessure, concentration=concentration, erreur et rebond=erreurrebond, préparation=perfcomp, émotions de jeu=colere, place dans le groupe=placegroupe, transition=transition.

## 3.97 — Protocoles des problématiques de l'athlète (27/10/2026)

- definitions.js : `concentration`, `motivation`, `relationssport`, `perfectionnisme`, `equilibre` (sources de mémoire, à vérifier). `suiviTxt` associe chaque thème renseigné de la trame au protocole. Correctif : `trameathlete` n'est plus `textOnly` (tous les champs facultatifs bloquaient la complétion).

## 3.96 — Contenu du forfait athlète (27/10/2026)

- `CGU_ATH` article 2 bis (visio mensuelle, supplément, annulation 24 h, pas de report), `VERSION_ATH` 2026-10-27-ath6 (réacceptation). Prix 120 €/mois : variable `STRIPE_PRICE_ATH`, à créer dans Stripe.

## 3.95 — Fiche du moment choisie par Darius (27/10/2026)

- Champs `fiche` / `ficheAt` de l'accès (action `set`, renvoyés par `/app`), `supFicheId` (contrôleur) et `ficheId` / `FICHES` (practitioner-access.js, à tenir à jour avec `CS_MOIS`), kind `fait` déposé à la case « Fait » (clé = fiche + date de choix : une fiche reprise compte à nouveau). Sans choix, la tuile est masquée.

## 3.94 — Préparer ma visio (27/10/2026)

- Test `visioathlete` (1 note d'état + 5 champs écrits, `ATH_IDS`), bouton dans `supDebriefsPage` pour l'offre athlète.

## 3.93 — Suivi de l'athlète dans le dossier (27/10/2026)

- `suiviTxt` (practitioner-access.js) : enregistrement de tête « Suivi de l'athlète » dans `supDossierMount` (pouls, débriefs, trame).

## 3.92 — Athlète suivi : trame et boîte à outils (27/10/2026)

- Test `trameathlete` (textOnly, 10 thèmes à 2 champs + contexte + attentes, dans `ATH_IDS`), étape 2 du guide ; `AT_OUTILS` (six fiches) et page `#/outils` pour l'offre athlète. Reste : vue de suivi pour Darius (étape 3), prix.

## 3.91 — Athlète suivi : étape 1 du suivi personnel (27/10/2026)

- Tests `poulsathlete` et `expressathlete` (test-athletesuivi.js, dans `ATH_IDS` serveur et admin). `SUPPG = SUPCS||SUPAT` : guide (`AT_FLOW` après le Check-up, limité aux tests débloqués), portrait / plan / cycles (`AT_SCORED`), `#/debriefs` = « Mon suivi » (`supTrendBlock`), point du mois (`o:'ath'`). Reste : outils personnels, trame des problématiques, vue de suivi pour Darius, prix.

## 3.90 — Réglages des groupes pour tous les coachs (27/10/2026)

- `gcs` serveur = groupes ouverts (`groupes !== false`) pour `coachsport` et `super` ; ids de groupe filtrés par `tests` côté serveur et `supAllowed` côté client ; ids de groupe ajoutés à `CSIDS` du sélecteur ; bouton « Groupes d'athlètes » pour les deux offres.

## 27/10/2026 — Validation

- Darius a validé le texte d'information aux athlètes et aux parents (groupes anonymes, avec noms, athlète seul). Contenu mensuel (`CS_MOIS`) : à fournir plus tard par Darius ; les entrées actuelles sont des exemples.

## 3.89 — Ma pratique de coach : autonomie des coachs mentaux (27/10/2026)

- Champ `autonomie` de l'accès (défaut faux), `SELF_IDS` côté serveur, `supAutoOn`, `SUP_SELF` / `supScored` (portrait et plan réutilisés), `supSelfList`, `TM_SELF` activé pour les tests de pratique du coach mental (alertes remplacées), tuile « Ma pratique de coach ». Non fait : cycles de saison et point de départ propres aux coachs mentaux.

## 3.88 — Débrief express de séance pour les coachs mentaux (27/10/2026)

- Test `expresscoach` (test-coachs.js, `only:['coach']`), `supDebTid` selon l'offre, démarrage avec `se.sport='coach'` sans changer `f-sport` ni `f-nom` du supervisé (`own` dans la route `t`), résultat par `tmViewResult` seul. Tuile « Mes débriefs de séance ». Non fait : portrait et plan pour coachs mentaux (pas d'autoévaluation de pratique dans leur appli aujourd'hui).

## 3.87 — Fiches et point du mois pour les coachs mentaux (27/10/2026)

- Fichiers d'outils `cs:1` servis à l'offre `super` ; `supOutilsOk` sans filtre `cs`. `CS_MOIS` : champ `o:'super'` (trois exemples coach mental) ; `supMoisCur` filtre par offre ; tuile via `moisNote`. Non fait : débrief express et portrait / plan pour les coachs mentaux (à concevoir sur leurs tests de supervision).

## 3.86 — Groupes ouverts par défaut aux coachs mentaux (27/10/2026)

- Décision de Darius : un coach mental connaît ses sportifs, l'identification ne pose pas de problème. `groupes` vaut vrai sauf `false` explicite (retrait par coach dans Supervisés).

## 3.85 — Groupes d'athlètes pour les coachs mentaux (27/10/2026)

- Champ `groupes` de l'accès (action `set`), `bundleFor(full,tests,offre,grp)` : `gcs` sert les fichiers de groupe à l'offre `super` quand l'interrupteur est ouvert ; bouton « Ouvrir les groupes d'athlètes » dans AccessManagement (offre super seulement) ; `supGrpOn` accepte `SUPI.groupes`. Groupes limités aux sports de `SUPSP` (pas de client hors sport).

## 3.84 — Coach sportif : équipe avec noms (27/10/2026)

- Groupe `named` (`supGrpIndiv` = solo ou named, min 1, lien d'équipe `u:0` : l'athlète saisit son nom, rangé dans `r.n` de `__gres`), tableau athlète par athlète `supNamedTable`, lecture des textes et points bas par athlète. `relationcoach` et `cohesion` restent réservés aux groupes anonymes. À faire valider juridiquement (données de santé nommées chez le coach, mineurs).

## 3.83 — Coach sportif : quatre tests pour l'athlète seul (27/10/2026)

- `SOLO_T` (smart, precompet, postcompet, anxetat, sommeil) ajoutés à `GRP_T`, proposés seulement aux groupes `solo`, servis à l'offre coach sportif (`CS_GROUP_FILES`). Résultat : textes écrits et deux points bas, jamais les alertes praticien (la vue de groupe n'affiche que moyennes et textes).

## 3.82 — Coach sportif : six fiches rapides (27/10/2026)

- Fiches `respiration`, `reprise`, `objectifseance`, `troismots`, `athletelache`, `retourmatch` (`cs:1`, versions équipe et individuelle, niveau « À tester »). 22 fiches au total ; test d'accès mis à jour. Les conseils du pouls pourront les citer (pas encore reliés).

## 3.81 — Coach sportif : pouls du groupe, athlète seul, SMART (27/10/2026)

- Test `poulsgroupe` (bloc S5j, `open:true`, 5 items, dimension pression inversée) ajouté à `GRP_T`, avec `supPulsAdvice` (règles, seuil 5,5, 3 conseils max, liens vers les fiches). Groupe `solo` (`g.solo`, min 1 via `supGrpMin`, lien `solo` : count 2, textes sans anonymat) ; `smart` servi à l'offre coach sportif (`CS_GROUP_FILES`) et réservé aux groupes solo, lecture des textes et des points bas sans IA.

## 3.80 — Coach sportif : le point du mois (27/10/2026)

- `CS_MOIS` (superv controller : `{m:'AAAA-MM',titre,duree,texte,etapes,source}`), `supMoisCur` (dernière entrée dont le mois est atteint), page `#/mois`, case « Fait » dans `store.__mois`, tuile d'accueil. Trois entrées d'exemple à remplacer par le contenu de la veille de Darius.

## 3.79 — Coach sportif : débrief express et suivi (27/10/2026)

- Test `expresssport` (bloc S5i de test-coachsport.js : 6 items 1-5, 3 dimensions moi / ath / sea, 1 phrase libre ; ne remplace pas `debriefsport`, qui reste le débrief écrit). Page `#/debriefs` (`supDebriefsPage`, `supDebList`, `supDebMean`, `supDebNote`) : 12 derniers débriefs, tendance des 3 derniers contre les 3 précédents (bruit 0,5), tuile d'accueil « Mes débriefs ». Hors `CS_FLOW` (réutilisable à chaque match). Reste à faire : contenu mensuel renouvelé.

## 3.78 — Coach sportif : retours trimestriels des athlètes et évolution (27/10/2026)

- Dépôts d'un groupe rangés par vague (`w` = id du lien, `wd` = date), `supGrpWaves`, `supGrpLatest`, tableau d'évolution entre vagues (≥ 3 réponses chacune, seuil de bruit 0,5), `supGrpDue` / `supGrpIcs` (rappel trimestriel `RRULE` tous les 3 mois), note sur la tuile d'accueil. Les anciens dépôts sans lien forment une vague « ancien ».

- 4.80 : mot de passe de synchronisation des clés saisi dans un encart de la page « Coachs accompagnés » (états create / enter) au lieu de `prompt()`, bloqué par certains navigateurs ou applis installées.

- 4.81 : sauvegarde Drive, connexion Google lancée par l'appli (premier appui, ouverture de la page) limitée à une fois par session (`autoToken`, sessionStorage `adnwin_gauto`) ; les boutons restent sans limite.

- 4.82 : respiration, case « Affichage épuré » (`S.epu`, classe `rs-epu` sur `#resp`), retenue dans localStorage `adnwin_resp`. Comparaison avec Cardia : écran allumé, compte à rebours et sons par phase existaient déjà ; restent à étudier (propositions) : forme selon le rythme, musique + vibreur, soupirs inversés (durées de Darius), reprise d'une séance interrompue.

- 4.83 : respiration, forme du guide selon le nombre de phases (`phases` passé par le contrôleur : 3 = triangle, 4 = carré, sinon anneau circulaire), point qui parcourt le contour (`cyc` ajouté à `paint`), cercle intérieur réduit à 0,55 dans le triangle.

- 4.84 : respiration, case « Musique d'ambiance » (`S.mus`, nappe Web Audio `padStart` / `padOff`, extinction 5 s avant la fin, suspend à la pause) ; avec vibration disponible, les sons de phase sont coupés (`tone`), sinon réduits de moitié ; désactivée dans les liens solo.

- 4.85 : respiration, musiques fournies par Darius (public/musique/*.mp3, recompressées à 96 kb/s, ~3 Mo chacune), choix `S.trk` (menu `rs-trk`, `TRK` dans controller.js) ; chargement complet en blob (`musLoad`) pour démarrer dans le geste et fonctionner hors ligne via le cache d'exécution du service worker ; boucle, pause, fondu des 5 dernières secondes ; `pad` = nappe générée.

- 4.86 : respiration, l'anneau circulaire suit le cycle entier (`cyc`) au lieu de la phase, avec un point sur le cercle ; un cycle = un tour.

- 4.87 : respiration, compte affiché : montant à l'inspiration, descendant à l'expiration, vide pendant la rétention (`cnt` dans `tick`).

- 4.88 : protocole `coachtransfo` (« Coach : épuisement, émotions, contrôle et relations, protocole long », thème Mentorat de coachs, 17 phases à écart de 30 jours, bilan à la séance 6 et bilan final) dans `protocoles/legacy/definitions.js`. Demande de Darius du 05/11/2026 : coach venu pour le privé et le professionnel, isolé, épuisé, besoin de contrôle ; outils du cabinet autorisés (PHQ-9, GAD-7, ISI, WHO-5, SWLS) ; relations et peur de l'abandon traitées de façon discrète, sans objectif de rencontre. Niveau « À tester », à valider.

- 4.89 : TCC. `protocoles/legacy/definitions-tcc.js` (gabarit en quatre phases `tccPhases` + cinq protocoles : `humeurbasse`, `inquietude`, `toc`, `anxsociale`, `restructuration`) ; apports aux protocoles existants dans `protocoles/legacy/controller.js` (`TCC_AMELIORE`) ; carnets `secca`, `colonnes`, `activation`, `interoc` ; `test-licences.js` (BDI-II / BAI : énoncés saisis par Darius, localStorage `adnwin_lic`, jamais dans le code, les sauvegardes, les exports, l'IA ni les liens) ; carte Protocoles ouverte à l'espace Cabinet. Trames À TESTER, à relire.

- 4.90 : protocole `alcoollong` (21 phases dont 3 rappels facultatifs) dans `protocoles/legacy/definitions-tcc.js` ; carnet `conso` ; coordination avec le psychiatre qui suit le traitement. Demande de Darius du 06/11/2026 (suivi long d'un client, usage d'alcool avec rechutes au travail). Trame À TESTER.

- 4.91 : `alcoollong` : contact 2 « décision du psychiatre » (accord écrit, décision notée, signes d'alerte), 19 contacts ; rythme hebdomadaire jusqu'au contact 9, 14 jours du 10 au 15, puis mensuel (`alcoollong` dans `ECART_HORS`, à trancher par Darius).

- 4.92 : protocole `tdahadulte` (20 phases dont 3 rappels), carnets `blocs`, `demarrage`, `impuls`, ASRS en saisie locale dans `test-licences.js` (6 ou 18 questions, repérage partie A : questions 1 à 3 à « parfois » ou plus, 4 à 6 à « souvent » ou plus, seuil 4 sur 6, repères de la littérature à contrôler), adaptations `ADAPT_ATT` pour organisation, habitudes, concentration, motivation. Aucun diagnostic.

- 4.93 : recherche d'une problématique (`coaching-tools/recherche/legacy/controller.js`, `window.rechOpen`, `data-rech`) : champ libre, propositions de protocoles, parcours, tests et carnets par mots-clés (`KW`, `SYN`, à compléter pour tout nouveau protocole ou test) et bouton « Proposer avec l'IA » (`ia-only`, texte passé par `pseudo()`, liste d'identifiants seulement, rien d'enregistré). Entrées : Outils de coaching (action `recherche`) et centre de séance. Exports `protoCatalog`, `carnetsCatalog`.

- 4.94 : bouton « Chercher une problématique » ajouté en haut de « Ma préparation » et dans « En séance » (`data-rech`).

- 4.95 : bouton « Chercher une problématique » en haut de la page des tests d'un dossier (`QuestionnaireCatalogue.tsx`).

- 4.96 : boutons « Tout déplier » et « Tout replier » au-dessus des thèmes de la liste des tests (`QuestionnaireCatalogue.tsx`).

- 4.97 : déplier / replier / chercher : protocoles (thèmes `details`, « Toutes les phases », `expall` / `colall`), carnets (`GRP`, `drawTabs`, champ `ca-q`), exercices EMDR (`details.em-cat`, recherche), Outils de coaching (recherche), « Ma préparation » (`Card fold`). Notice : recherche et rubriques déjà présentes.

- 4.98 : correctif de la 4.97 (erreur de syntaxe dans les carnets, champs texte `x` au lieu de `t` pour Tâche et Émotion). Contrôler la sortie de `python3 src/build.py` avant de pousser.

- 4.99 : protocole `examen` (Examen, concours, classe préparatoire ; 9 contacts, thème « Études, examens et concours », réutilise anxetat, sommeil, fatigue, precompet, postcompet, smart, carnets blocs / démarrage / SECCA / colonnes ; mots-clés dans `KW`). À tester, à relire.

- 5.00 : envoi par lien ouvert à tous les tests : `noSend` retiré de `parentmiroir`, BDI / BAI / ASRS par lien (`licExport` / `licInject`, `PUT/GET /api/box/<id>?lic=1` dans functions/api/box/[id].js, indicateur `l` dans le lien, `RP.l` dans portals/client). Carnets et outils de protocole par lien : à faire.

- 5.01 : carnets par lien (`window.envoiCarnet`, `envoiPollNow`, `carnetsRemote`, `carnetMerge`, `carnetSendable`, `carnetTitle` ; envoi `e.car` = boîte à dépôts multiples n = 60, lien `a:'car'`, `carnets.js` ajouté à la page /repondre/, `carnet` dans ShareQuestionnaireLink). TCC-I exclu. À tester en vrai sur Cloudflare.

- 5.02 : protocoles : « Envoyer par lien » (`window.envoiTest`) et « Relever les réponses reçues » (`envoiPollNow`) pour les tests de la phase ; modale d'envoi (`envModal`) au-dessus des écrans plein écran (z-index 10050) ; `envToast` remplace `#toolMsg` absent.

- 5.03 : sauvegarde automatique : `stamp` compte les pierres tombales, `checkLatest` fusionne en silence les 5 derniers fichiers non vus de chaque destination (`adnAuto.merge` = `applyImport(o,true)`), au lancement, au retour au premier plan et toutes les 2 min (`CHK`), et avant chaque écriture.

- 5.04 : protocoles : bouton « Envoyer un carnet par lien » (`csend` / `cgo`, `window.carnetList`) à côté de l'outil Carnets de suivi.

- 5.05 : protocoles : `CARN_BY` (carnets par protocole) et `carnBtns` : boutons « Envoyer « carnet » par lien » dans les phases avec l'outil Carnets ; « Autre carnet » = liste complète.

- 5.06 : carnet `reperes` (« Repères entre les séances », trauma : déclencheur sans récit, intensité avant / après, ressource, cauchemar, à dire en séance) ; `CARN_BY.trauma=['reperes','sommeil']`.

- 5.07 : protocoles : conduite pas à pas (`i.run`, `runView`, `stepsOf`, repères `KM`, séance enregistrée avec `dur`, `skipped`, `marks`), carte `repriseCard`, état des envois lu dans `store.__envois` (`envOf`, `envTag`, `sentCarnets`), `toolsBlock` partagé entre la fiche et la conduite.

- 5.08 : liste des tests : « Tout déplier / Tout replier » masqués pendant une recherche (le résultat et son bouton tenaient plus bas que l'écran en paysage 1024x768 ; défaut déjà présent en 5.02, contrôle tablet-271).

- 5.09 : `protoAuto` : à l'ouverture d'une personne (liste, recherche), le protocole en cours se rouvre sur la conduite ou la phase en cours.

- 5.10 : `protoPropose` : à l'ouverture de l'appli sur la fiche d'une personne, bandeau « Protocole en cours : Reprendre / Plus tard » (pas d'ouverture d'office).

- 5.11 : sauvegarde automatique : écran de lancement `gate` (automatic.js) = première action à l'ouverture, `boot` sans délai, demande d'autorisation Drive / dossier sur cet écran, `checkLatest` renvoie le nombre de fichiers fusionnés ; testé avec un Drive simulé (suppression distante appliquée au lancement).

- 5.12 : protocoles : chronomètre retiré de la conduite (plus de `dur`, repères datés `d`).

- 5.12.01 : numérotation en trois nombres `X.YY.ZZ` : chaque mise en ligne n'augmente que le dernier (décision de Darius du 07/11/2026).

- 5.12.02 : Habiletés de base, sport Tir / Arc : item b_z « Je sais imaginer mes différentes positions de tirs sur un terrain » (texte donné par Darius, 08/11/2026).

- 5.12.03 : retour au texte d'origine de l'item b_z (Tir / Arc), demandé par Darius (changement fait par erreur).

- 5.12.04 : `DB.mergePlayers(from,to)` (fuse + alias + pierre tombale), action « Fusionner dans un autre dossier » (`mergeInto`, `adnFind`), `envNear` (noms proches à la relève d'un lien d'équipe).
- 5.12.05 : accueil = envois de tous les dossiers (personne, test, état), « Relever les réponses maintenant » (`envoiPollAll`), réponses reçues signalées jusqu'à ouverture du dossier (`e.vu`, `envoiSeen`).
- 5.12.06 : accueil = un seul bouton « Boîte de réception » (`inboxOpen` dans links.js : à lire / en attente, relève globale) à la place des lignes par envoi.
- 5.12.07 : protocole `lienabandon` (« Peur d'être quitté et évitement du lien », 10 séances + suivi, thème « Liens et attachement », dans definitions.js), carnet `liens` (« Donner, recevoir, rester »), mots-clés de recherche (`KW`, `SYN`), tests et outils par séance (`EXTRAS`).
- 5.12.08 : champ `carn` par séance (protocoles) : boutons d'envoi des carnets limités à la séance concernée pour `lienabandon` ; consignes « Entre les séances » mises à jour.
- 5.12.09 : `window.protoNext(data)` (prochain envoi suggéré, tous protocoles), `envoiTodo` (clients en protocole sans rien en attente), suggestions et boutons « Envoyer » dans la boîte de réception.
- 5.12.10 : liste des tests des protocoles numérotée, « un à la fois », repère « à envoyer maintenant » (tous protocoles) ; champ `testsNote` par séance (renseigné pour `lienabandon`).
- 5.12.11 : « Entre les séances » = « Consigne libre pour le client » (`consigne(f)`), masqué si seulement « Rien d'obligatoire ».
- 5.12.12 : correction : #seance (z-index 9000) s'ouvrait derrière #proto (9990) ; #seance 9995, #sc-hv 9996.
- 5.12.13 : `window.scLink` (séance du centre créée ou complétée à « Terminer et enregistrer », champ `proto` de la séance, `sid` de la séance du protocole), `window.scClose`, « Reprendre le protocole » (fermer la séance, `protoAuto`), consigne libre dans la préparation.
- 5.12.14 : protocole `solitude` (definitions.js, 10 contacts + suivi 3 mois, `testsNote` et `carn` par contact), carnet `CARN.solitude` « Moments seul » (ORD, GRP, CKW), `CARN_BY` / `EXTRAS` / `KW` / `SYN`. Trame À TESTER, à relire par Darius.
- 5.12.15 : protocole `solitude`, part TCC explicite (cercle du vide comme modèle, expériences comportementales, carnet `colonnes` au contact 5, `CARN_BY.solitude`).
- 5.12.16 : `tools/catalogue/` (prep.py, load.cjs, load2.cjs, gen.cjs, run.sh) : générateur du catalogue des outils pour les skills Claude (dossier Drive « L pour Skills / skills ») : un fichier Markdown par test (dont BDI / BAI / ASRS sans énoncés), fiche de méthode, protocole (`proto-`), carnet (`carnet-`), outil de séance (`seance-`), `parcours.md` et `00-index.md` ; reprend du catalogue précédent les repères et les sections « À compléter par Darius » remplies. Seuil « axe de progression » écrit selon le code (note < seuil + 1). Aucun changement de l'appli.
- 5.12.17 : générateur du catalogue (`tools/catalogue/gen.cjs`) : marques « ALERTE » par question (symptômes critiques et idées suicidaires de « Êtes-vous stressé ? »), données des règles (`d.flags`, `d.D`, `d.sugg`, `d.calm`) des tests de situations de vie, items de chaque version (Profil des habiletés), rubrique « Portail des accès » (offres super / coachsport / athlete, `ATH_IDS` lu dans `functions/api/sup/[op].js`), règles générales du moteur dans l'index (thermomètre ±2, scores ≥ 8,5, mots de détresse `TM_WATCH`), légende des espaces. Source de chaque test lue dans son propre fichier. Aucun changement de l'appli.
- 5.12.18 : `tmDossierHtml` (engine.js) = dossier complet HTML à la charte du cabinet (Synthèse avec barres et radar SVG, Lecture, Praticien, Analyse IA, annexe réponses), bouton `tm-dos` ; retrait de « Copier pour Notion » (`tm-md`) ; `#tm-dos` masqué côté coach accompagné. ADN Win ne travaille plus avec Notion (décision de Darius du 10/11/2026).
- 5.12.19 : `tmBilanHtml` (engine.js) = bilan HTML pour l'athlète à la charte du cabinet (tutoiement, vouvoiement au cabinet ; unités `tmUnitsCR`, axes et exercices du compte rendu, barres et radar sans notes, `tmRadarSvg`, `TM_DOC_CSS` / `TM_DOC_JS` factorisés avec le dossier complet) ; boutons `tm-bil` (menu Exporter) et `cr-html` (page du compte rendu), masqués côté coach accompagné ; coexiste avec le compte rendu existant.
- 5.12.20 : `envoiSeenTest` (résultat ouvert = réponse lue, appelé par `tmViewResult`), `envoiSeenAll` et bouton « Tout marquer comme lu » dans la boîte de réception ; les réponses reçues avant 5.12.05 n'avaient pas de marque `vu` et restaient « à lire ».
- 5.12.21 : `TM.itemRef` (engine.js) = numéro d'item + sujet court (short, sinon label, sinon début de l'énoncé quand le label est générique « Question N »), utilisé pour les réponses à compléter, la question sensible non répondue, les mots à relire, les questions à inverser / non notées de la grille et les conditions des lectures croisées du Markdown.
- 5.12.22 : qualité d’usage : relève globale avec états complet / partiel / impossible et date de dernière relève, import d’homonyme à trois choix explicites, restauration locale de la dernière suppression de dossier et de passation pendant sept jours (refus après fusion plus récente), recherche des tests sans accents avec favoris et récents, suivis triés par urgence et rappels reportables, état de sauvegarde et destination dans Réglages, première action guidée, textes d’envoi corrigés, clavier des échelles et erreurs anonymes ciblées. Tests de régression `tools/ux-qol.cjs` et parcours visuels.

- 5.12.23 : harmonisation des espacements par tokens sémantiques, gouttières et densités communes, réserve basse calculée selon les barres visibles, menus de suivis non découpés, accueil vierge à 320 px, bibliothèque d’exercices contextualisée, composant d’erreur cohérent et détection des erreurs dans la recette visuelle.

- 5.12.24 : six corrections issues de l’audit de production : en-tête Entreprise mobile sur deux rangées, identité praticien tronquée proprement avec texte complet accessible, fermeture des options de suivi (Échap, clic extérieur, navigation, ouverture exclusive), enveloppes de listes arrondies séparées des menus, aide du catalogue en bloc responsive et singulier des suivis.

- 5.12.72 : planning de la semaine par lien (demande de Darius du 19/11/2026) : outil « Planning de la semaine » (`coaching-tools/planning/legacy/controller.js`, `window.planOpen`, `store.__planning` fusionné par id), page autonome `/planning/` (`coaching-tools/planning/page.js`, générée par build.py, préchargée par le service worker). Le plan est compressé (deflate-raw, base64url) dans le fragment du lien (`#1z…`, `#1j…` sans compression) : rien envoyé au serveur, aucun nom ; modifier un plan demande de renvoyer le lien (mise à jour sans nouveau lien = piste ouverte, demanderait une boîte à contenu remplaçable côté Cloudflare). Plusieurs versions par athlète (semaine normale, compétition), types de créneaux à couleurs, rappels .ics des exercices mentaux activés plan par plan (hebdomadaires pour la semaine normale, une seule semaine pour la compétition), impression PDF, accord de l'athlète ou du représentant légal avant lien. Tests Playwright : création, copie de jour, lien, rendu téléphone, .ics.

- 5.12.73 : planning de la semaine, un seul lien modifiable (correction : la 5.12.72 mettait le plan dans le lien, donc un lien par modification). Boîte de planning côté Cloudflare (`POST {h,pl:1}`, `PUT ?plan=1` avec jeton, `GET ?plan=1` public, DELETE, 365 jours après la dernière publication), contenu chiffré AES-GCM, clé dans le lien `/planning/#<id>.<clé>` ; `store.__planlien = {id,k,rt,at}` ; boutons Mettre à jour / Arrêter le partage, indicateur de modifications non envoyées ; page : copie locale pour l'usage hors ligne. Testé avec le vrai handler (box.test.js) et Playwright ; à tester en vrai sur Cloudflare.

- 5.12.101 : audit et nettoyage (demande de Darius du 24/11/2026, rien de visible) : `fuse` (practitioner-db.js) fusionne désormais `__prepa`, `__planprog` et `__compet` par date `upd` (la version la plus récente gagne même si le dossier entrant est plus ancien), `__hist` par réunion sans doublon et `__mois` par clé ; `mergePlayers` refuse de fusionner deux dossiers de types différents (athlète / parent / coach / client), et la recherche « Fusionner dans… » ne propose que le même type ; le garde de route du profilage réutilise un dossier vide au lieu d'en créer un à chaque passage ; `ATH_IDS` : `visioathlete` manquait côté appli (l'envoi de « Préparer ma visio » depuis le dossier était refusé), nouveau test `tools/consistency.test.js` qui compare les deux listes et vérifie la fusion ; 4 fonctions mortes retirées (`envTag`, `trPbDone`, `trStatus`, `arm`). Restent à part : `__plan`, `__cycles`, `__faits`, `__gres`, `__coachs`, `__groupes` (copie la plus récente du dossier ; pas de date ni de marqueur de suppression, la fusion par réunion ferait revenir des éléments supprimés) ; `tmParcoursHtml` (courses.js) n'est appelée nulle part (la rubrique « Par où commencer ? » est rendue par `Courses.tsx`, vérifié par `tools/ux.py`) : copie morte, laissée en place faute de test dédié ; `supStart` non appelée par son nom, à ne pas toucher sans test.

- 5.12.101 (suite) : `foldAll` (5.12.100) ne referme plus une fiche dont le champ du nom (`#f-nom`, `#tm-nom`) est vide : la création d'un athlète, coach, client ou parent refermait le formulaire du nom 350 ms plus tard. Tests d'interface remis d'aplomb après la 5.12.100 (attente de 420 à 450 ms après chaque changement de page pour laisser passer le repli automatique : tablet-289, tablet-271, tablet-ux, layout-rhythm, practitioner-ux, production-ui, spacing-ux, studio-design, ux-qol, ux.py) ; couleur d'accent des athlètes attendue `rgb(22, 62, 155)` (palette de la 5.12.90) ; notice 5.12.101 ajoutée.

- 5.12.110 : Conseiller (demande de Darius du 27/11/2026, cahier des charges `cahier-des-charges-conseiller-adn-win.md`, décisions : clés locales, aucune restriction pour les mineurs, contrat des parents) : `src/coaching-tools/conseiller/legacy/controller.js`, bouton `data-conseil="envoi|parcours|fiche"`, panneau règles seules ou règles + IA (`iaGen`, un appel par clic, délai de 15 s, validation des identifiants, plafond mensuel d'appels), accord IA du dossier exigé, paquet sans nom (`__cid`, `pseudo()`), journal `store.__conseil` (fusionné par id dans `fuse`, inclus dans la sauvegarde), paramètres `adnwin_cons`. `window.rechCatalog`, `protoDefs`, `protoHors`, `protoCarnets` exposés pour lui. Phase 1 du cahier des charges (écrans 1 à 3).

- 5.12.110 (suite) : Conseiller, écrans `coach` (`window.pbInfo`, règle une problématique à la fois, silence du coach), `compet` (lit `#cp-date` et `#cp-w`, choisit la durée), `groupe` (`window.grInfo`, accord IA de chaque membre exigé, doublon par la moitié du groupe) et `doublon` (verdict par règles + IA) ; passerelles en lecture seule dans practitioner-access.js ; journal hors dossier dans localStorage `adnwin_cons_j`. Les 7 écrans du cahier des charges sont en place ; à valider en vrai (clé IA, dossier d'un coach accompagné avec accès, groupe réel).

- 5.12.111 : fiches du catalogue (phase 0 du Conseiller) : `ficheOf(k,id)` dérive indications, contre-indications (`vigilance` des protocoles), durée, suites (carnets liés), dimensions (tests) ; surcharges et validation de Darius dans `DB.meta('fiches')` (sauvegardées), écran `conseillerFiches` ; le Conseiller affiche contre-indications, prérequis manquants, dimensions proches (doublon de dimensions), fiche non validée ; réglage `seulementValidees` (désactivé par défaut).
- 5.12.112 : Conseiller : « Copier pour Claude » (`copyForClaude`, texte système + contexte pseudonymisé, accord exigé via `consentOk`) et « Utiliser cette réponse » (`applyOut`, validation commune avec l'API : ids dans les candidats, sinon rejet), mode journal `regles+claude` ; écran « Mes habitudes » (`conseillerHabitudes`, agrège `__conseil` de tous les dossiers + `adnwin_cons_j`, sans IA).
