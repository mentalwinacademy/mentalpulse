# Architecture React

Migration livrée en version 2.64 depuis la branche `codex/migration-react-socle`, à partir de la version 2.63 et du commit `80721c37ab4988fab49a61ad87ddf4da4caea820`. Le pull a précédé la restructuration. Voir [la recette de publication](RECETTE-2.64.md).

## Construction et entrées

React 19.3.1, TypeScript 7.0.2 strict et Vite 8.3.5 sont verrouillés. Cloudflare Pages sert toujours `public/` et les Functions existantes. `python3 src/build.py` vérifie les types, compile les interfaces, génère les pages et les paquets contrôlés par le serveur, puis actualise le précache.

| Entrée React | URL | Responsabilité |
| --- | --- | --- |
| praticien | `/` | Dossiers locaux, Athlètes, Cabinet, Supervision, Entreprise et outils professionnels |
| administration | `/admin/` | Créer, attribuer, modifier, suspendre et supprimer les accès, après vérification du secret serveur |
| client | `/repondre/` | Lien ponctuel, identité, formulaire, brouillon et transmission chiffrée |
| coach | `/superv/` | Outils attribués, consentement, passations, historique et retours chiffrés |
| respiration | `/respi/` | Exercice autonome partagé, sans dossier praticien |

L'offre « athlète suivi » conserve son URL `/superv/` et ses restrictions propres. Un espace métier, un public et une permission sur un outil sont des notions distinctes.

## Organisation

- `app/layout/PractitionerShell.tsx` compose le cadre général. `app/header/`, `app/navigation/` et les pages praticien portent la navigation commune.
- `portals/praticien/pages/` contient les pages d'accueil, dossier, outils, réglages et notice. `spaces/athletes/pages/` contient une page React par bilan : latéralité, écran physique, endurance, vidéo, R10, etc.
- `spaces/athletes/data/`, `domain/` et `runtime/` séparent les contenus, cotations et adaptations au stockage. `spaces/{cabinet,supervision}/definition.ts` fixe les variantes métier, sans dupliquer le moteur de questionnaires.
- `spaces/entreprise/` contient les missions, préparation, animation/projection, mesures anonymes, restitution, suivi, ressources et **commercial** : prospects, opportunités, propositions, devis et factures.
- `coaching-tools/` contient les questionnaires et leurs composants, la respiration, la stimulation bilatérale et le centre de séance. Le même formulaire et la même cotation servent aux publics autorisés.
- `core/access/` porte les contrats de capacités, périmètres, attributions et expiration. Les Functions contrôlent les opérations distantes.
- `core/storage/` possède IndexedDB et la base praticien ; `core/backup/` possède chiffrement, fusion, export et sauvegarde automatique. `core/documents/`, `messaging/` et `ai/` regroupent les services et leurs composants.
- `ui/` contient les composants communs, la gestion des racines, la frontière d'erreur et les styles.

`src/base.html` et `src/shell.html` ont été retirés. Le build ne découpe plus leurs balises ou leurs fonctions pour fabriquer l'application. Le document HTML d'entrée est dans `app/practitioner.html`, les styles dans `ui/styles/application.css`. `app/practitioner-controller.js` explicite l'ordre d'initialisation des services.

## Rendu et compatibilité

Toutes les interfaces remplacées sont des composants TSX : y compris catalogue et résultats de questionnaires, bibliothèque, notes de profilage, formulaires des bilans, rapports, R10, centre de séance, EMDR, réglages, dialogues et commercial Entreprise. Aucun adaptateur générique HTML-vers-React ni `dangerouslySetInnerHTML` n'est utilisé. Les documents HTML importés sont des documents utilisateur, ouverts dans un iframe isolé ; ils ne constituent pas le moteur des interfaces.

Les moteurs de calcul, cryptographie, conservation des dossiers et certains contrôleurs restent JavaScript. Leur présence ne requiert plus les anciens écrans HTML. La migration n'affirme donc pas que chaque ligne du dépôt est TypeScript. Les nouveaux composants, modèles et frontières sont typés ; une conversion stricte des moteurs validés serait un chantier supplémentaire.

Les formulaires React dynamiques reçoivent données et callbacks. Les champs fixes des bilans restent non contrôlés : l'adaptateur restaure leurs valeurs et conserve les identifiants `data-save`. Le cadre statique est monté une seule fois. Les emplacements de composants dynamiques sont des conteneurs vides dédiés ; les racines sont libérées avant fermeture. Les chronomètres et médias gardent leur moteur temporel indépendant du rendu.

## Accès et données

- Une attribution distante produit un paquet par questionnaire. `tools/questionnaire-chunks.cjs` conserve les dépendances lexicales de son enregistrement ; les autres questionnaires du fichier source ne sont pas transmis. Les enrichissements privés entre dossiers restent dans le praticien.
- L'API vérifie secret, accès actif, offre, suspension, expiration et attribution. Les portails externes n'importent pas la base praticien ni le commercial Entreprise.
- Les clés des liens, réponses chiffrées, identifiants, formats de sauvegarde et anciennes URL sont conservés. Aucun transfert de dossiers ni migration de base n'est déclenché.
- Le service worker précache les ressources praticien et respiration de façon atomique. Il ne met pas en cache les réponses API ni les accès supervisés.
- Les réponses IA arrivant après fermeture ou changement de contexte ne remplacent pas l'écran courant. Les URL temporaires des audios de séance sont révoquées.

La séparation des bundles est une frontière de code et de parcours. Le même domaine et le secret d'administration existant ne constituent pas une nouvelle authentification multi-utilisateur ou une isolation entre origines. Le verrou praticien reste un verrou local. Un administrateur externe avec un compte, une session serveur et une origine isolée demanderait une évolution dédiée de l'authentification.

Le lot 8 du plan, migration du stockage Entreprise vers IndexedDB, reste optionnel et distinct. Le format `adnwin_ent` est conservé.

## Espace Entreprise (2.69)

Entreprise dispose d’un cadre de page dédié (`EnterpriseShell.tsx`) et d’une navigation React (`EnterpriseNavigation.tsx`). Ce n’est plus un dialogue : le cadre praticien est retiré de l’affichage lorsque l’espace est ouvert, et Échap ne quitte pas une page. Le tiroir de navigation sur petit écran et les vrais dialogues conservent la gestion modale du focus.

La route principale délègue `#/entreprise/…` au contrôleur Entreprise. Chaque changement de page crée une entrée d’historique ; le rechargement et précédent/suivant restaurent la vue et ses identifiants. Les routes principales sont `accompagnements`, `commercial`, `tarifs`, `ressources`, `preuves` et `sauvegarde`. Les sous-pages portent les identifiants locaux du contexte (mission, prospect, séance, fiche, preuve ou facture). Une référence absente ramène à la liste correspondante, et les indices de séance sont contrôlés.

La sidebar reste visible à partir de 1 000 px, avec préférence de repli sur l’appareil ; sous ce seuil, elle s’ouvre en tiroir. Le contenu dispose de son propre défilement. L’état des missions et le moteur temporel sont indépendants du rendu : changer de rubrique ne réinitialise pas le chrono. Un échec de stockage peut bloquer la navigation, y compris le retour navigateur, à la demande de l’utilisateur.

`Resources.tsx` sépare ressources d’animation et récupération des brouillons. Le suivi commercial et les tarifs conservent leurs composants et stockage existants. Les entrées client, coach supervisé et administration restent séparées ; aucune nouvelle permission ou migration de données n’est introduite. La suite `tools/enterprise-space.cjs` vérifie les nouveaux parcours et s’ajoute aux trois suites Entreprise existantes.
