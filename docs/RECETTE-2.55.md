# Recette 2.55 — les 12 améliorations UX

Version préparée le 22 octobre 2026, branche `codex/ux-2.55`, depuis la 2.54 (`9075fca`). Les sources, la notice et les fichiers générés portent la version 2.55. Cette préparation ne publie pas l’application.

## Périmètre réalisé

| Référence | Changement | Vérification ciblée |
|---|---|---|
| UX255-01 | Parents reste dans l’espace approprié depuis un client ou un coach. | Navigation visible vers Parents, filtrage et création d’un parent dans les trois formats d’écran. |
| UX255-02 | L’offre, le niveau, la durée et les autres choix survivent aux erreurs de création d’accès. | E-mail invalide, erreur serveur, focus sur le champ et vérification des paramètres envoyés après correction. |
| UX255-03 | Le message et la date de suivi restent un brouillon local avant validation. | Changement de panneau, rechargement, sortie annulée, erreur serveur, succès explicite, renouvellement et suppression de l’accès. Aucun envoi implicite. |
| UX255-04 | Une séance sans identité passe par le choix ou la création d’une personne. | Absence de bouton de démarrage anonyme, création d’un client et préparation dans un dossier nommé. |
| UX255-05 | Les fenêtres d’outils gardent le clavier dans la fenêtre active. | Séance, recherche imbriquée, respiration, EMDR, atelier et page autonome ; Tab/Shift+Tab, Échap et retour à la fenêtre précédente. |
| UX255-06 | Les commandes fréquentes restent accessibles pendant les séances et ateliers. | Repère, note, terminer, pause et changement d’étape ; formats 320/390 px et hauteur réduite à 420 px. |
| UX255-07 | La clôture commence par les notes et la suite ; les documents sont facultatifs et repliables. | Brouillon et clôture définitive, stockage après rechargement, import HTML séparé, PDF praticien et fiche sans notes privées. |
| UX255-08 | Client/Parent propose une prochaine action après l’identité. | Détails facultatifs repliés, choix d’un test ou préparation d’une séance ; suppressions dans la gestion du dossier. |
| UX255-09 | Le parent peut choisir un athlète existant par recherche. | Homonymes, identifiant prioritaire sur le nom, alias après fusion, cible absente, anciennes associations et séparation des dossiers. |
| UX255-10 | Les offres ont des noms courts, une aide adaptée et un récapitulatif. | Aide athlète, durée et niveau du récapitulatif, paramètres de création ; titres des tests indépendants du dossier du cabinet courant. |
| UX255-11 | Les outils autorisés ont une recherche, un filtre des choix et des actions persistantes. | Cases conservées hors filtre, compteur, annulation, erreur serveur, droits confirmés par la liste et sélection vide volontaire pour l’offre athlète. |
| UX255-12 | Le devis signale les informations manquantes avant impression. | Brouillon identifié, impression annulable/confirmée, saisie des coordonnées et retour au devis complet. |

## Exécution

Commande de contrôle général :

```sh
sh tools/check.sh full
```

Le contrôle complet inclut le build, la syntaxe des sources et des scripts assemblés, les tests de cotation et de sauvegarde, les boîtes chiffrées, les parcours destinataires, la recette praticien, les anciens parcours UX, les captures dans les trois formats et les passations de tous les questionnaires.

Le harnais praticien peut aussi être lancé seul :

```sh
node tools/practitioner-ux.cjs
```

`CHROMIUM` peut désigner l’exécutable Chrome. Les captures et les PDF de recette sont créés dans un répertoire temporaire, ou dans `ADN_UX_OUT` si cette variable est fournie. Aucun fichier de dossier personnel n’est utilisé.

## Résultats

- 130 contrôles praticien réussis sur les sources finales, sans erreur JavaScript.
- 3 739 vérifications de cotation, 55 vérifications de sauvegarde/import et 21 contrôles des boîtes réussis.
- 158 contrôles destinataires/supervisés et les 51 contrôles UX existants réussis.
- 67 écrans dans chacun des formats mobile, sombre et ordinateur : aucun échec JavaScript ni débordement horizontal.
- Rechargement réel hors ligne de l’application et de la notice 2.55 ; aucune API dans le cache ; respiration autonome utilisable avec la nouvelle gestion du clavier.
- 130 passations générales réussies : 41 en contexte athlète, 48 au cabinet, 39 en supervision et 2 pour les parents. Le contrôle complet se termine avec succès.

## Limites de cette recette

Les contrôles utilisent Chrome dans des profils temporaires, avec des données fictives. La recette ciblée couvre 390 × 844, 320 × 740 en sombre et 1280 × 844, ainsi qu’une réduction de hauteur à 420 px. Ce dernier contrôle simule une contrainte d’espace, sans reproduire un clavier de téléphone physique.

L’API d’administration des accès est simulée pour vérifier l’interface, les erreurs et les requêtes. Les parcours destinataires utilisent aussi le vrai code des boîtes avec un KV en mémoire ; les accès supervisés sont simulés. Aucun accès réel, paiement, envoi de message ou déploiement Cloudflare n’a lieu pendant ces tests. La vérification en ligne se fera après publication.

Les questions, barèmes, tarifs et conditions n’ont pas été modifiés. L’enregistrement audio réel, les appareils mobiles physiques et les lecteurs d’écran ne font pas partie de cette recette automatisée.
