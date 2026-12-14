# Plan de migration vers React, TypeScript et Vite

Date : 23 octobre 2026. Statut : migration des interfaces et recette complète terminées, choix React + TypeScript + Vite validé par Darius. L’état effectif et les moteurs JavaScript conservés sont décrits dans [ARCHITECTURE-REACT.md](ARCHITECTURE-REACT.md).

Référence inspectée : version 2.63, commit `80721c37ab4988fab49a61ad87ddf4da4caea820`. Référence confirmée après `git fetch origin` et `git pull --ff-only origin main` au début du chantier. Aucun changement entrant ; branche de travail `codex/migration-react-socle`. Le build et les sources ont ensuite été modifiés. La publication de la migration porte le numéro 2.64 ; voir [RECETTE-2.64.md](RECETTE-2.64.md).

## 1. Préalable impératif : pull avant toute modification de structure

Consigne de Darius : faire un pull Git avant les modifications de structure. Cette étape a été effectuée au démarrage de l’implémentation, après préservation des modifications locales. Elle reste obligatoire avant les prochains lots structurels et la publication.

1. Examiner `git status`, la branche courante et les modifications locales. Préserver le travail en cours et les stashes existants ; ne jamais écraser des changements pour obtenir un arbre propre.
2. Une fois le travail local préservé, actualiser `main` depuis le distant :

   ```sh
   git fetch origin
   git switch main
   git pull --ff-only origin main
   ```

3. Si le pull ne peut pas avancer directement, examiner la divergence et intégrer les changements de façon explicite. Aucun reset destructif ni push forcé.
4. Créer une branche `codex/migration-react-socle` depuis le `main` actualisé et y intégrer le présent plan s'il n'est pas encore dans `main`.
5. Relire les consignes, le diff reçu, la version, le build, les sauvegardes, le service worker et les parcours modifiés. Ajuster ce plan aux changements reçus et consigner le commit de départ réel.
6. Exécuter les contrôles existants sur cette base et conserver les résultats de référence. Identifier les éventuels échecs préexistants avant de toucher à la structure.

**Critère de passage :** pull effectué, changements entrants pris en compte, travail local préservé et référence de départ documentée. Les déplacements de sources, installations de dépendances, nouveaux outils de build et modifications de configuration commencent seulement après cette étape.

Avant chaque lot suivant et avant sa fusion, actualiser la connaissance du distant et intégrer les évolutions concurrentes. Le numéro de publication sera choisi d'après le distant au moment de publier, sans réserver maintenant une série de versions.

## 2. Objectif et décisions d'architecture

- Une application ADN Win, un dépôt, quatre espaces métier : Athlètes, Cabinet, Supervision et Animation en entreprise.
- Trois interfaces d'accès distinctes : administration/pratique, client et coach supervisé. Les outils de coaching constituent une bibliothèque partagée, distribuée selon les droits ; ils ne donnent pas automatiquement accès à un espace métier ou à ses dossiers.
- React pour les interfaces, TypeScript pour les nouveaux modules et Vite pour compiler les ressources.
- Logique métier indépendante de React : calculs, validation, règles de partage et sauvegarde testables sans navigateur.
- Maintien de Cloudflare Pages et des fonctions existantes pendant la migration. Pas de besoin identifié de rendu serveur pour les écrans praticien.
- Migration progressive par parcours complet, avec Entreprise comme premier espace. Les anciens écrans continuent de fonctionner pendant la transition.
- Interface tactile prioritaire : tablettes en portrait et paysage, clavier virtuel, reprise, orientation et mode sombre.
- Fonctionnement local et hors ligne conservé. Les fonctions réseau restent explicites : transmission, IA, sauvegarde Drive, accès et paiements.

Le chantier porte sur l'architecture et la fidélité des parcours. Toute modification des questionnaires, cotations, tarifs ou règles de restitution constitue un changement fonctionnel distinct.

## 3. Organisation cible

Arborescence indicative, à créer progressivement après le pull :

```text
src/
  app/                     # démarrage, routes, contexte actif, assemblage
  portals/
    administration/        # gestion des accès, catalogue et configuration
    praticien/             # travail de Darius dans les quatre espaces métier
    client/                # parcours personnel et éléments partagés
    coach-supervise/       # outils attribués et retours au superviseur
  ui/                      # composants accessibles et styles communs
  core/
    access/                # contrats des rôles, permissions et périmètres
    storage/               # adaptateurs IndexedDB et localStorage
    backup/                # import/export, chiffrement, sauvegardes
    questionnaires/        # moteur, calculs, contrats des questionnaires
    documents/             # exports et impression
    messaging/             # échanges chiffrés, états de transmission
    ai/                    # appels fournisseurs et interfaces communes
  coaching-tools/          # catalogue, fiches, exercices et interfaces des outils
  spaces/
    athletes/              # dossiers sportifs, profilage, équipes
    cabinet/               # dossiers clients, outils et règles cabinet
    supervision/           # coachs, pratique, gestion des accès
    entreprise/
      domain/              # types et règles métier
      data/                # programmes, fiches, contenus validés
      storage/             # lecture/écriture via les services communs
      missions/
      preparation/
      animation/
      mesures/
      restitution/
      commercial/
  entries/                 # assemblages séparés admin/praticien, client, supervisé, respiration
  legacy/                  # code ancien déplacé uniquement lorsque nécessaire
functions/                 # API Cloudflare existantes
tools/                     # génération et vérification
docs/                      # décisions, recettes et suivi de migration
```

Ne pas déplacer tous les fichiers pour remplir cette arborescence dès le premier lot. Les modules existants sont déplacés au moment où leurs dépendances et leurs sorties sont maîtrisées.

### Règles de dépendance

- `core` ne dépend ni de React, ni des écrans, ni d'un dossier sélectionné dans le DOM.
- `ui` contient des composants réutilisables ; il ne décide pas des règles métier ou des accès.
- Chaque espace utilise `core` et `ui`, sans importer les composants internes d'un autre espace.
- `app` assemble les espaces et leur transmet un contexte explicite.
- Les adaptateurs de transition isolent les fonctions anciennes et les variables globales. Leur suppression est suivie dans l'inventaire de migration.
- Les entrées destinataires et supervisées reçoivent seulement leurs dépendances nécessaires. Les autorisations serveur existantes restent la référence pour les paquets supervisés.
- Les portails assemblent les parcours autorisés ; les espaces définissent le métier ; la bibliothèque d'outils fournit les capacités réutilisables. Aucun portail externe n'importe l'assemblage administration/praticien.
- `core/access` décrit les permissions pour l'interface ; pour les opérations distantes, leur application est contrôlée dans les fonctions Cloudflare, indépendamment de l'affichage React.

## 4. Ce qui est partagé et ce qui reste sectorisé

| Sujet | Socle partagé | Responsabilité de l'espace |
| --- | --- | --- |
| Interface | Boutons, champs, dialogues, listes, états vides, notifications, espacements | Écrans, actions, navigation et vocabulaire |
| Contexte | Identifiants et contrat du contexte actif | Athlète, client, coach ou mission sélectionnée |
| Questionnaires | Moteur de saisie, progression et cotation | Catalogue, variantes, interprétations et règles d'accès |
| Données | Lecture/écriture, traitement des erreurs, export/import | Modèles, validations et fusion des entités |
| Documents | Impression, téléchargement, structure technique | Contenu et règles de diffusion |
| IA | Appels fournisseurs et gestion des erreurs | Consentements, sélection des données, anonymisation et consignes |
| Temps | Mesure du temps écoulé, reprise et synchronisation | Déroulé d'une séance ou d'une animation |
| Échanges | Transport chiffré et suivi de dépôt | Nature du questionnaire, destinataire et traitement du retour |

Partager les composants ne partage pas automatiquement les données. Aucun accès direct d'Entreprise aux notes cliniques du Cabinet. Les règles d'anonymat et d'exclusion des entretiens individuels restent propres à Entreprise.

Le contexte métier distinguera l'espace, le rôle de l'utilisateur et l'entité active. Il ne sera plus déduit partout du champ sport. Dans un premier temps, un adaptateur traduit les valeurs existantes (`coach`, `cabinet`, rôle parent) sans réécrire les dossiers. Les parents restent un parcours rattaché à Athlètes ; un supervisé ou un répondant est un rôle d'accès, pas un cinquième espace praticien.

### Interfaces selon le public et accès aux outils

Ajout demandé par Darius : séparer ce qui est accessible au client, à l'administrateur et aux coachs supervisés, et identifier les outils de coaching. La séparation repose sur trois axes indépendants : **qui utilise l'application**, **dans quel espace métier**, et **quelles actions sont autorisées sur quelles données**.

Le terme « client » désigne ici une personne accompagnée (athlète ou client du cabinet), ainsi que le répondant à un questionnaire qui lui est attribué. Un participant d'entreprise dispose d'un parcours anonyme adapté. Un portail pour le commanditaire de l'entreprise serait une extension distincte : il n'obtient par défaut aucun accès aux réponses individuelles, au CRM ou aux notes de préparation.

| Interface | Parcours proposé | Données et outils accessibles |
| --- | --- | --- |
| Administration | Accès, offres et droits ; catalogue des outils ; configuration | Paramètres de gestion. Le rôle administrateur ne suffit pas à lire les notes ou résultats individuels |
| Praticien, dans l'interface de Darius | Athlètes, Cabinet, Supervision, Entreprise ; préparation et suivi | Dossiers dont il a la charge, outils professionnels autorisés, résultats et notes réservés au praticien |
| Client | Mon parcours, questionnaires attribués, exercices, documents partagés, état des transmissions | Ses propres éléments autorisés ; documents et résultats explicitement partagés ; aucun accès à la base complète du praticien |
| Coach supervisé | Mes outils, accompagnements autorisés, retours au superviseur, état de l'accès | Catalogue attribué selon l'offre ; données de son périmètre ; retours explicitement prévus par le parcours ; aucun accès aux autres coachs |
| Répondant ponctuel / participant entreprise | Ouvrir le lien, répondre, reprendre, transmettre, confirmation | Questionnaire attribué et brouillon correspondant ; aucune navigation vers l'administration ; anonymat conservé pour les mesures entreprise |

Darius peut cumuler les capacités d'administration et de pratique dans une seule interface. Les distinguer dans le code évite qu'un éventuel futur gestionnaire d'accès reçoive automatiquement les droits d'un praticien. Le dossier d'un coach suivi en supervision est distinct de son espace personnel de coach supervisé : ce dernier ne voit pas les notes privées de son superviseur.

Les anciens liens ponctuels doivent continuer à fonctionner sans création de compte obligatoire. Le portail client est une enveloppe des parcours effectivement accordés ; il ne promet pas une synchronisation générale des dossiers locaux ni un historique centralisé inexistant aujourd'hui.

### Matrice de permissions cible

Cette matrice exprime les limites proposées, pas de nouveaux droits accordés immédiatement. L'offre existante, le consentement et le périmètre de la ressource précisent chaque autorisation. Les transmissions automatiques déjà prévues par certaines offres conservent leur information utilisateur ; aucun nouveau transfert automatique n'est ajouté par le changement d'interface.

| Action | Administrateur seul | Praticien habilité | Client / répondant | Coach supervisé |
| --- | --- | --- | --- | --- |
| Attribuer/révoquer des accès, gérer les offres | Oui | S'il possède aussi cette capacité | Non | Non |
| Modifier le catalogue maître des outils | Avec permission d'édition | Avec permission d'édition | Non | Non ; notes/adaptations personnelles séparées si prévues |
| Consulter dossiers et notes privées du praticien | Non | Dossiers de son périmètre | Non | Non |
| Remplir un questionnaire | Selon une capacité de pratique distincte | Dossier autorisé | Questionnaire attribué | Questionnaire et accompagnement autorisés |
| Utiliser respiration/exercices/fiches | Selon capacités attribuées | Outils autorisés | Outils partagés ou publics | Outils de son offre et niveau d'accès |
| Lire une restitution | Pas par le seul rôle admin | Dossier ou mission autorisé | Restitution explicitement partagée | Restitution prévue par l'offre et son périmètre |
| Gérer mission, tarifs et suivi commercial entreprise | Avec capacité métier distincte | Avec capacité Entreprise | Non | Non par défaut |
| Sauvegarder/exporter les dossiers praticien | Non par défaut | Son périmètre | Non | Non ; export de son périmètre uniquement si prévu |
| Déposer un retour chiffré | Pas par le seul rôle admin | Selon le parcours | Pour le lien attribué | Vers le superviseur désigné, selon l'offre |

Exemples de permissions à formaliser : `access.manage`, `tools.catalog.edit`, `tools.use`, `questionnaires.answer`, `results.readShared`, `records.readPrivate`, `enterprise.manage`. Chaque décision associe identité ou preuve d'accès, action, ressource, propriétaire/périmètre, offre et statut de validité. Un identifiant de dossier ou un rôle choisi dans le navigateur n'est jamais une preuve d'autorisation.

### Bibliothèque d'outils de coaching

- Un catalogue maître : questionnaires, exercices, respiration, fiches, parcours et mécanismes de séance. Les contenus validés restent uniques, avec leurs variantes métier existantes.
- Une fiche de configuration par outil : identifiant stable, version, publics possibles, espaces compatibles, capacités requises, niveau d'offre, règles d'envoi et de restitution, comportement hors ligne.
- Des vues distinctes d'un même outil : administration du catalogue, usage praticien, usage coach supervisé et usage client. Les notes privées, interprétations réservées et commandes d'administration ne sont pas livrées dans la vue client.
- Les restrictions actuelles (fiche seule/complet, tests ouverts, offre athlète ou coach, guides/exercices autorisés) sont reprises explicitement avant toute harmonisation. Un contenu visible au praticien n'est pas automatiquement distribué aux coachs supervisés.
- Tout formulaire attribué conserve son retour chiffré et son état de transmission, conformément aux règles du dépôt. La bibliothèque ne crée pas de copies divergentes des moteurs de cotation.

### Contrôle des accès, données et hors-ligne

Le masquage d'un bouton, un répertoire de code ou une route distincte ne constitue pas un contrôle d'accès. Les fonctions Cloudflare vérifient les droits sur chaque opération distante et chaque ressource, y compris les fichiers soumis à une offre. Les ressources réservées ne doivent pas devenir des fichiers statiques publics à la faveur de la compilation Vite.

Inventorier après le pull les mécanismes existants : appareil praticien local, liens chiffrés, accès supervisés et contrôle serveur. La cible d'authentification de l'administration distante et des éventuels comptes persistants sera choisie dans le lot consacré aux accès ; un nouveau backend de dossiers ou fournisseur d'identité n'est pas implicite dans cette migration. Le verrou local ne doit pas être présenté comme une authentification serveur.

Prévoir des stockages locaux, brouillons, exports et caches délimités par portail et par accès. La séparation des chemins sur un même domaine n'isole pas les scripts vis-à-vis d'IndexedDB ou de localStorage. Pour un usage partagé du même navigateur, décider et vérifier l'isolation nécessaire (origine distincte, profil distinct ou session locale protégée) avant de promettre une séparation forte des données. Les paquets clients ne chargent pas le stockage praticien.

Le précache du praticien couvre ses espaces ; celui d'un client ou d'un coach couvre uniquement les outils autorisés pour cet accès. L'expiration ou la révocation bloque les opérations serveur lors du contrôle suivant. Hors ligne, une révocation ne peut pas effacer instantanément un contenu déjà téléchargé : définir les règles de validité locale, de reconnexion et de nettoyage sans supprimer silencieusement les brouillons non transmis. Documenter ces limites dans la recette.

## 5. Transition technique

### React et code existant

Monter React dans une zone dédiée après l'initialisation du stockage. Le code ancien et React ne doivent jamais modifier les mêmes éléments du DOM. Prévoir des interfaces explicites pour ouvrir une mission, lire les données, enregistrer une modification et fermer l'espace.

Pendant la coexistence, chaque donnée possède un seul responsable d'écriture. Les brouillons de formulaire restent locaux au composant jusqu'à leur enregistrement ; les états de sauvegarde proviennent du service de stockage. Les abonnements, événements et minuteries sont nettoyés à la fermeture.

Utiliser d'abord les états locaux et le contexte React pour les besoins réellement partagés. Ajouter une bibliothèque de gestion d'état seulement si un besoin mesuré le justifie.

### TypeScript et validation

Activer la vérification stricte sur les nouveaux modules. Définir les types des missions, séances, mesures, documents et messages échangés. Utiliser des adaptateurs typés aux frontières de l'ancien JavaScript ; les fichiers importés et les réponses API sont validés à l'exécution. Une compilation Vite réussie ne remplace pas `tsc --noEmit`.

### Vite et génération existante

Le build Python produit plusieurs sorties : application praticien, destinataire, respiration, textes légaux et paquets supervisés. Toutes doivent être inventoriées avant de remplacer une étape.

Première phase : Vite compile uniquement les composants migrés dans un répertoire temporaire dédié, puis le build assemble leurs ressources dans la publication actuelle. Éviter la collision entre le dossier `public` de Vite et le dossier de publication `public/` existant : configurer explicitement les chemins, ne jamais vider ce dernier avec une commande de build générique. Les noms de ressources compilées sont lus depuis le manifeste Vite.

Conserver initialement la publication des fichiers générés et la configuration Cloudflare actuelle. Une commande de construction commune orchestrera Python et Vite ; la CI vérifiera la dérive des fichiers générés. Les dépendances sont verrouillées, installées avec `npm ci`, et les versions Node/Python requises sont documentées. Ignorer les dépendances locales et les sorties temporaires.

À terme, supprimer les extractions de code par marqueurs et les concaténations devenues inutiles. Toute évolution vers un build directement exécuté par Cloudflare fera l'objet d'un lot distinct avec vérification des sorties, des API, des en-têtes et du retour arrière.

### Navigation et ressources hors ligne

Conserver les adresses actuelles et leurs redirections. Introduire des routes Entreprise explicites, par exemple `#/entreprise/missions/:id`, avec un seul propriétaire de la navigation à chaque étape. Ne pas installer deux routeurs concurrents sur les mêmes adresses.

Le service worker doit précacher tous les fichiers nécessaires aux espaces autorisés de l'interface concernée, y compris ceux qui n'ont jamais été ouverts. Les fichiers réservés aux offres restent soumis à leur mécanisme de contrôle et à une politique de stockage locale explicite ; ils ne sont pas ajoutés au cache public global. Un découpage en fichiers chargés à la demande ne suffit pas à garantir le hors-ligne. Tester les imports différés, l'échec d'installation d'un cache, les anciennes pages encore ouvertes et le passage d'une version à l'autre. Ne jamais mettre les réponses API en cache.

La conservation d'une ancienne version complète du cache doit permettre de continuer à fonctionner si la nouvelle installation échoue. L'activation d'une mise à jour doit préserver la reprise des brouillons et séances en cours. Les Service Workers praticien et destinataire gardent des périmètres maîtrisés.

### Données et compatibilité

Conserver d'abord les clés, formats de sauvegarde, identifiants `data-save`, références de documents et règles de fusion. Le déplacement du code ne déclenche pas de migration de données.

Le passage éventuel d'Entreprise de localStorage à IndexedDB est un lot séparé, après stabilisation de son interface. Il nécessitera un schéma versionné, une migration rejouable, une copie de récupération et des tests d'interruption, quota et restauration. Ne supprimer aucune ancienne donnée avant validation. Un retour arrière de déploiement ne restaure pas à lui seul les données du navigateur.

## 6. Lots et critères d'acceptation

| Lot | Travail et livrables | Critères de passage |
| --- | --- | --- |
| 0 — Synchronisation | Pull obligatoire, lecture des changements entrants, inventaire des sorties et dépendances, référence de test et captures tablette | Commit de départ consigné ; échecs préexistants identifiés ; travail local préservé |
| 1 — Socle de construction | React/TS/Vite, dépendances verrouillées, compilation isolée, pont de démarrage, vérification des types et CI | Build reproductible ; ancienne application fonctionnelle ; aucune perte de sortie ou d'API ; ressources disponibles hors ligne |
| 2 — Frontières métier et publics | Contrats de données, contexte espace/rôle/ressource, adaptateurs de stockage, séparation des règles Entreprise, inventaire des outils et droits actuels | Résultats et sauvegardes équivalents ; aucun changement de format persistant ; matrice des accès et correspondance avec les offres existantes documentées |
| 2A — Accès et entrées séparées | Assemblages administration/praticien, client et coach supervisé ; contrôles des capacités et ressources ; catalogue distribué selon les droits ; stratégie d'identité et d'isolation locale | Accès direct non autorisé refusé ; aucun paquet privé publié en statique ; API vérifiées ; anciens liens compatibles ; expiration, révocation et limites hors ligne testées |
| 3 — Pilote Entreprise | Liste, recherche, filtres, création/reprise de mission, préparation et planning en React | Parcours complet fidèle ; état enregistré restauré ; navigation retour/rechargement ; brouillons protégés ; tablette validée |
| 4 — Entreprise complète | Animation, minuteries, projection/second écran, mesures, restitution et commercial | Parité des fonctions ; continuité après veille/rechargement ; anonymat, tarifs et calculs inchangés ; impression correcte |
| 5 — Interface commune | Extraction des composants validés, header, sélecteur d'espace, dialogues, recherche et formulaires | Focus et clavier corrects ; mêmes espacements et actions tactiles ; aucune régression dans les espaces anciens |
| 6 — Autres espaces | Migration successive Athlètes, Supervision puis Cabinet ; branchement sur la bibliothèque commune d'outils | Même cotation et même contenu ; droits par espace ; sauvegardes anciennes ; parité de chaque parcours avant bascule |
| 6A — Portails client et coach supervisé | Parcours personnels React ; outils attribués, documents partagés, brouillons, transmissions et états d'accès ; interface d'administration des attributions | Matrice des droits couverte ; aucune note privée exposée ; données de deux accès isolées ; retours chiffrés et restrictions des offres préservés ; parcours anonymes distincts |
| 7 — Consolidation | Retrait des ponts et anciens écrans remplacés, simplification du build, contrôle des dépendances, documentation finale | Aucun ancien écran requis ; toutes les entrées construites et vérifiées ; architecture et procédure de maintenance à jour |
| 8 — Stockage Entreprise, si retenu | Migration isolée vers IndexedDB et schéma versionné | Reprise après interruption ; import/export et Drive compatibles ; retour arrière des données documenté et testé |

Un lot peut nécessiter plusieurs changements internes. La publication intervient sur un état cohérent et vérifié ; aucun lot n'est assimilé d'avance à une version précise. Après le lot 0, revoir le découpage selon les changements reçus au pull et les dépendances constatées.

Le lot 2A fixe les frontières avant le pilote Entreprise et avant toute diffusion de nouveaux composants aux publics externes. Le lot 6A construit ensuite leurs interfaces complètes sur ce socle. La modernisation des outils de coaching suit leur extraction ; elle ne donne pas lieu à une troisième copie du moteur pour les coachs.

## 7. Stratégie de vérification

Conserver les harnais existants et compléter uniquement les comportements nouveaux ou les frontières déplacées. Adapter les sélecteurs d'interface lorsque nécessaire, sans affaiblir les assertions métier pour faire passer les tests.

- **Métier :** cotations, variantes sport/cabinet/supervision, dates, tarifs, échéanciers, règles de restitution, anonymat et consentements.
- **Données :** lecture des sauvegardes anciennes, aller-retour export/import, documents associés, fusion, chiffrement, erreurs et quotas. Les tests utilisent des données fictives.
- **Entreprise :** les trois harnais UX, fiabilité et continuité restent obligatoires ; tester les minuteries et le second écran indépendamment du montage des composants.
- **Parcours externes :** destinataire, supervisé, accès expiré, dépôt et relève chiffrés, restrictions des catalogues ; aucune donnée praticien dans les paquets destinataires.
- **Droits et isolation :** tester chaque ligne de la matrice, liens directs, manipulation d'identifiants, accès aux API et fichiers réservés, client A contre client B, coach A contre coach B, administrateur sans capacité praticien, notes privées du superviseur, et séparation participant/commanditaire entreprise. Vérifier les refus côté serveur et l'absence de contenu réservé dans les sorties publiques.
- **Changement d'accès :** expiration, révocation, passage fiche/complet, reconnexion et changement de profil sur le même appareil ; cache et stockage délimités ; protection des brouillons non transmis et absence de lecture croisée.
- **Tablettes :** portrait et paysage, orientation en cours de saisie, formulaires longs, menu ouvert, nom long, cibles tactiles et clavier virtuel. Les résultats distinguent émulation Chrome, tests WebKit éventuels et appareil réel.
- **PWA :** installation, fermeture/réouverture hors ligne, premier accès hors ligne à chaque espace après installation, chargement des fichiers découpés, mise à jour depuis la version précédente et absence de cache API.
- **Qualité technique :** vérification TypeScript, tests de fonctions métier, compilation reproductible, absence d'erreurs console et suite `sh tools/check.sh full` adaptée au nouveau build.
- **Mesures :** relever sur le même environnement les tailles brutes/compressées, le démarrage et la réactivité des parcours avant/après. Fixer les budgets à partir de cette référence ; ne pas promettre un gain lié au framework seul.

Pour les API, conserver les tests locaux avec services simulés, puis effectuer la vérification Cloudflare adaptée au lot publié. Les essais réels d'envoi, paiement ou Drive nécessitent un contexte de test prévu à cet effet ; les simulations ne prouvent pas leur configuration en production.

## 8. Bascule et retour arrière

Pour chaque parcours, conserver temporairement l'implémentation précédente et un mécanisme de sélection réservé à la recette. Il ne doit pas produire de doubles écritures ni exposer les données à deux contrôleurs simultanés. Retirer ce mécanisme après validation de la bascule.

Avant publication : synchroniser le distant, choisir le prochain numéro disponible, mettre à jour la notice si le changement est visible, le journal, les recettes et tous les fichiers générés. Exécuter les contrôles adaptés, puis fusionner et publier selon le processus du dépôt.

Après publication : confirmer le commit déployé, la version réellement servie, les fichiers Vite et les entrées autonomes ; tester une mise à jour de PWA et les parcours concernés. Conserver le commit et le déploiement précédent comme références de retour. Une correction publiée avec un numéro supérieur peut être nécessaire pour faire sortir les appareils d'un cache défectueux, même après un rollback Cloudflare.

## 9. État après la continuation de la migration

- Lots 0–1 : pull effectué, socle React/TypeScript/Vite, cinq entrées et installation PWA atomique.
- Lots 2–2A : sources sectorisées, contrats d'accès et tests API ; paquets de questionnaires désormais granulaires. Le modèle d'identité existant est conservé : l'authentification multi-utilisateur et l'isolation par origine ne sont pas ajoutées implicitement.
- Lots 3–4 : tous les parcours Entreprise, y compris commercial, ressources et projection, rendus en React.
- Lots 5–6 : cadre applicatif, pages communes, bilans, dossiers, profilage, rapports et outils rendus en React. Les moteurs métier JavaScript conservent leurs données et calculs.
- Lot 6A : interfaces client et coach, formulaires, résultats, bibliothèques, administration et transmissions migrés.
- Lot 7 : anciens écrans HTML retirés, services déplacés dans leurs domaines, build explicite et documentation actualisée. La recette finale est consignée dans RECETTE-MIGRATION-REACT.md.
- Lot 8 : chantier optionnel distinct, non activé ; aucun changement de format du stockage Entreprise.

La nouvelle origine administrateur et une authentification serveur de plusieurs praticiens restent une décision de produit et d'infrastructure distincte. Le présent chantier sépare les interfaces selon les accès existants, sans promettre cette isolation supplémentaire.

## 10. Suivi de décision

- **Validé :** React + TypeScript + Vite ; documentation préalable ; pull avant toute modification de structure ; inclusion dans le plan de la séparation client/administrateur/coachs supervisés et des outils de coaching.
- **Réalisé :** Entreprise complète, autres espaces et portails en React ; conservation du stockage, des API et de la chaîne de publication ; organisation décrite ci-dessus.
- **Décisions d’implémentation :** versions verrouillées dans `package-lock.json`, routes existantes sans bibliothèque supplémentaire, droits des offres conservés. L’identité multi-utilisateur et l’isolation par origine restent des évolutions distinctes ; la migration n’étend pas les droits existants.
- **Étape ultérieure distincte :** IndexedDB pour Entreprise et éventuel déplacement du build dans Cloudflare.

## Références

- React, intégration dans une application existante : https://react.dev/learn/add-react-to-an-existing-project
- Vite, construction et modèles TypeScript : https://vite.dev/guide/
- Cloudflare Pages, configuration des builds : https://developers.cloudflare.com/pages/configuration/build-configuration/
- Consignes du dépôt : [CLAUDE.md](../CLAUDE.md).
- Recette de référence du header/tablette : [RECETTE-2.63.md](RECETTE-2.63.md).
