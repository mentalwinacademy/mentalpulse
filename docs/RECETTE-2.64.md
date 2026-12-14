# Recette 2.64 — publication de la migration

La migration React, TypeScript et Vite est publiée depuis la base 2.63 (`80721c3`). Le pull précédant la publication n’a reçu aucun changement concurrent.

## Référence fonctionnelle

La suite complète de migration a réussi : 17 tests architecture/API/paquets, 3 737 cotations, 55 sauvegardes/imports, 21 contrôles des boîtes, 25 contrôles de parité native tablette, 26 migration/PWA, 158 destinataires, 131 praticien, 447 header, 247 espacements, 492 Entreprise, 51 parcours transversaux, 201 écrans et 130 passations. Détail dans [RECETTE-MIGRATION-REACT.md](RECETTE-MIGRATION-REACT.md).

## Préparation de publication

Version et notice portées à 2.64. Les sorties `public/` et les paquets serveur sont reconstruits à partir des sources. Contrôles de publication réussis : types, 17 tests architecture/API/paquets, 3 737 cotations, 55 sauvegardes, 21 contrôles des boîtes et fumée. Les 25 contrôles de parité native tablette et les 26 contrôles de migration/PWA, dont la mise à jour depuis la 2.63 et la respiration hors ligne, ont également réussi. Le document HTML expose explicitement sa version pour les vérifications de publication.

## Vérification de production

Après le push, vérifier le statut Cloudflare associé au commit, la version et les empreintes des fichiers servis, les cinq entrées, les principaux parcours sur tablette, les protections d’accès et un aller-retour chiffré avec des données fictives supprimées ensuite. Le rapport de production local conserve les résultats et captures.

Aucun lien supervisé actif de test n’est disponible. Les parcours autorisés sont couverts en local avec KV simulé ; en production, les refus d’accès et le chargement des pages sont vérifiés. Les paiements Stripe, Drive et les appels IA réels ne font pas partie de cette recette.
