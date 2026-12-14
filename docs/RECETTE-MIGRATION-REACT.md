# Recette de la migration React, TypeScript et Vite

23 octobre 2026 — branche `codex/migration-react-socle`, depuis la version 2.63 (`80721c37ab4988fab49a61ad87ddf4da4caea820`). Travail local, sans commit, push ou déploiement.

## Périmètre livré

Le pull a précédé la restructuration ; aucune modification entrante. Les modifications locales et les stashes existants ont été préservés.

Les cinq entrées sont praticien, administration, client, coach supervisé et respiration. Les interfaces sont désormais des composants React en TypeScript, y compris :

- Entreprise : commercial (prospects, opportunités, propositions, devis, factures), missions, planning, animation, projection, mesures anonymes, restitution, suivi et ressources.
- Praticien : cadre applicatif, navigation, dossiers, profilage, bilans physiques, latéralité, R10, rapports et fiches, réglages, verrou et sauvegardes.
- Coaching : catalogue, passation, résultats, résultats croisés parent–athlète, bibliothèques et comptes rendus, préparation et centre de séance, respiration et stimulation bilatérale.
- Accès : administration autonome, gestion avancée praticien, réception des liens, brouillons, transmission chiffrée, outils attribués aux supervisés et aux athlètes suivis.

Les anciennes sources `base.html` et `shell.html` et leurs moteurs de rendu remplacés ont été retirés. Il n'y a pas de convertisseur générique HTML-vers-React ni de `dangerouslySetInnerHTML`. Les moteurs métier, calculs et services de données validés restent en JavaScript derrière les composants ; il ne s'agit pas d'une conversion de chaque ligne en TypeScript.

Voir [l’architecture](ARCHITECTURE-REACT.md) pour les chemins, frontières et limites ; [le plan](PLAN-MIGRATION-REACT.md), section 9, pour les lots réalisés. Le lot optionnel de stockage Entreprise dans IndexedDB n'est pas activé.

## Environnement

macOS, Node 24.19.0, Python et Playwright, Chrome dans des profils temporaires. Dépendances verrouillées et installation par `npm ci`. Données fictives, serveur local et KV en mémoire. Aucun envoi, paiement ou dépôt dans les comptes de production.

Les harnais couvrent tablette portrait et paysage, téléphone, bureau et thème sombre. Aucun essai sur iPad matériel ni Safari/WebKit : les captures Chrome ne les remplacent pas.

## Commande reproductible

```sh
npm ci
npm install --prefix tools --ignore-scripts
pip install -r tools/requirements.txt
python3 -m playwright install chromium
npx --prefix tools playwright install chromium
sh tools/check.sh full
```

`CHROMIUM` permet d'utiliser un navigateur installé. Le build vérifie les types stricts, compile les cinq entrées Vite, assemble les pages et paquets serveur, puis actualise le précache. En CI, les sorties générées doivent être commitées à jour.

## Contrôles

Résultat final : `sh tools/check.sh full` terminé avec succès sur les sources finales. La recette PWA étendue a également réussi.

| Harnais | Portée et résultat |
| --- | --- |
| TypeScript | Aucune erreur de types dans les composants, modèles et contrats |
| Architecture, API, paquets | 17 tests : capacités, offres, périmètres, expiration, suspension/révocation, isolation des retours, contenus, stockage, graphe des entrées, alertes React et paquets granulaires |
| Cotation | 3 737 vérifications ; deux anciennes assertions de rendu HTML ont été déplacées vers le test du composant React d'alerte, sans retirer leur contrôle de confidentialité |
| Sauvegarde/import/hors ligne | 55 vérifications |
| Boîtes et disponibilité | 21 contrôles |
| Parité des interfaces natives | 25 contrôles : EHI complet, rapport, R10 et échappement, préparation éditable, persistance après rechargement, stimulation, radar parent–athlète et canevas privé aux deux orientations tablette |
| Migration / administration / PWA | 26 contrôles, dont mise à jour depuis la vraie 2.63, échec d’installation d’un bundle et respiration autonome hors ligne |
| Destinataires et supervisés | 158 contrôles |
| Praticien | 131 contrôles |
| Header tablette et navigation | 447 contrôles |
| Espacements | 247 contrôles |
| Entreprise UX | 220 contrôles |
| Fiabilité entreprise | 143 contrôles |
| Continuité et commercial entreprise | 129 contrôles |
| Parcours transversaux | 51 vérifications |
| Écrans | 67 × 3 = 201 écrans mobile, sombre et bureau |
| Questionnaires | 130 passations Athlètes, Cabinet, Coachs et Parents, avec leurs sorties |
| Reproductibilité | 35 fichiers publiables identiques par SHA-256 après `npm ci` et recompilation |
| Hygiène du diff | `git diff --check` sans erreur |

Journal de référence avant modification : `/tmp/adn-react-baseline.log`. Première suite complète après remplacement des interfaces : `/tmp/adn-complete-migration-full.log`. Recette finale après retrait du code mort et sectorisation des services : `/tmp/adn-migration-complete-final.log`. Les chemins des captures figurent dans ce dernier journal. Le test PWA a été étendu et rejoué : `/tmp/adn-migration-offline-final.log` (26 contrôles).

Les captures du rapport, du résultat parent, du commercial, de l’animation sombre et de l’administration tablette ont également été relues visuellement. Journaux de réinstallation et de recompilation : `/tmp/adn-migration-final-npm-ci.log` et `/tmp/adn-migration-repro-build.log`. Empreintes : `/tmp/adn-complete-final-hashes.json`.

## Régressions corrigées pendant la migration

- Un démontage de formulaire pouvait déclencher une sauvegarde et tenter de remonter la racine sortante : garde de démontage réentrant et séparation des événements React/historiques.
- Les panneaux de préparation et de projection restent ouverts pendant les changements d'étape ; leurs notes sont conservées.
- La préparation de séance reste éditable dès le premier caractère. Les sélecteurs tactiles restaurent leurs valeurs et les bilans restent enregistrés avec les mêmes identifiants.
- Les résultats spécifiques parent–athlète et relation sportive utilisent des modèles typés et leur radar natif ; les enrichissements entre dossiers restent privés.
- Les réponses IA tardives et les audios de séance sont associés au contexte qui les a lancés ; fermeture ou changement de dossier invalident leur affichage et libèrent les URL temporaires.
- Les anciens fichiers regroupant plusieurs questionnaires sont distribués en paquets par questionnaire. Chaque paquet est chargé isolément, son enregistrement contrôlé et toutes ses notes calculées dans les tests.
- L'installation du cache est atomique pour la page et les bundles praticien/respiration. Une ressource manquante conserve l'ancienne version hors ligne ; aucune réponse API n'entre dans le cache.

## Taille, compatibilité et publication

Le chargement praticien de référence pèse 2 371 948 octets (751 008 gzip). La page et son bundle React pèsent ensemble 2 663 629 octets (820 475 gzip), soit environ +9,3 % compressés. La migration améliore l'organisation ; elle ne revendique pas une réduction du chargement.

Les liens existants, les clés de chiffrement, identifiants des champs, cotations et formats des sauvegardes sont conservés. Les contenus Entreprise sont comparés par empreinte aux contenus de référence. L'administration emploie le contrôle serveur existant ; la séparation des interfaces n'ajoute pas d'authentification multi-utilisateur ni d'isolation entre origines.

La recette locale ne valide pas la configuration des intégrations Stripe, Drive ou IA en production. La vérification Cloudflare sera à réaliser après une publication demandée, avec un numéro choisi après synchronisation du distant. La version reste 2.63 dans ce chantier non publié.
