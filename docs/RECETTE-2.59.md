# Recette 2.59 — Continuité des parcours entreprise

Branche `codex/ux-entreprise-2.59`, depuis la 2.58 (`97c3f13`). Les douze points de l’audit du 23 octobre sont développés dans les sources. La publication n’est pas effectuée dans cette recette.

| Point | Comportement livré | Vérification ciblée |
| --- | --- | --- |
| F01 | Les détails des unités individuelles (`kind: entretien`, `per: 1`) restent dans l’espace praticien. La restitution collective les exclut ; seules les suites générales sont explicitement publiques. | Ancien bilan, aperçu, copie, synthèse et PDF ; historique conservé. Les entrées individuelles sont également exclues de la préparation automatique des bilans collectifs pour l’IA. |
| F02 | Quantité entière ≥ 1, remise entre 0 et 100 %, montants finis et non négatifs ; erreurs associées aux champs. | Bornes, valeurs vides, fractionnaires et négatives ; blocage du devis, de la copie de proposition et de la préparation d’échéance ; garde dans l’action. |
| F03 | Les échéances encore à préparer sont recalculées à l’ouverture de Facturation ; l’affichage, le devis et la création utilisent la même répartition. | Offre de deux unités : 3 760 € annoncés et préparés à mi-parcours ; première échéance de 1 410 € préservée. |
| F04 | Brouillon de date de paiement conservé dans la session lors des changements de panneau et ouvertures d’aide. | Saisie au 12 octobre, aide, navigation, annulation puis confirmation ; aucune validation implicite. |
| F05 | Référence acceptée datée, paramètres protégés, nouvelle version explicite et historique des références ; récapitulatif financier avec écarts. | Ancienne offre signée à 4 700 €, brouillon à 9 400 €, cumul de 7 990 € expliqué ; ancienne référence conservée ; date de devis stable ; devis accepté inchangé après modification de la grille, nouvelle version aux tarifs courants. |
| F06 | Correction explicite des dates de préparation et d’échéance du brouillon local. | Dates invalides refusées, saisie conservée après aide, numéro, montant et paiement inchangés. |
| F07 | Messages modifiables, informations pratiques, copie de modèle distincte du message prêt ; marqueurs manquants signalés. | Modèle incomplet volontairement copiable ; personnalisation ; brouillon retrouvé après navigation et rechargement. Aucun envoi automatique ni création de questionnaire. |
| F08 | Recherche des missions sans accents, par entreprise, groupe, parcours ou date ; filtres par état ; actions nommées distinctement. | Quinze missions, groupe ciblé, état en pause, remise à zéro ; dates et groupes visibles. |
| F09 | Revue de conversion avec choix d’une mission par unité ou d’une mission commune ; effectifs et dates confirmés ; liens conservés. | Deux groupes indépendants, choix commun explicite, annulation et champ obligatoire, réouverture sans doublon. |
| F10 | Planning par séance (date, horaire, lieu), aperçu chronologique et export calendrier. | Deux séances distinctes ; export ICS avec échappement ; dates réelles, notes et temps enregistrés conservés. |
| F11 | En-tête et mentions communes uniques, sections compactes, suites publiques proches de leur aperçu, actions de copie/impression accessibles. | Écart rédaction/aperçu inférieur à 200 px, focus du raccourci, impression sans éditeur, petit téléphone et texte agrandi. |
| F12 | Base de calcul du suivi expliquée, date provisoire avant la fin du parcours, confirmation/ajustement, suggestion selon fin réelle ou planning. | Fin de mois, date personnalisée, cohérence document/copie/ICS, persistance et calcul après dernière séance. |

## Exécuter

```sh
python3 src/build.py
node tools/enterprise-continuity.cjs
sh tools/check.sh full
```

`CHROMIUM` peut désigner Chrome. `ADN_ENT_CONTINUITY_OUT` choisit le répertoire des preuves. Le nouveau harnais est intégré au contrôle complet, en plus des harnais entreprise 2.57 et 2.58. Le scénario de conversion du harnais 2.57 confirme désormais explicitement une mission commune pour ses deux unités.

## Données et limites

Les clés locales existantes et le format de brouillon entreprise version 1 sont conservés ; les nouvelles propriétés sont facultatives. Les anciennes références signées valides sont historisées lors de leur ouverture, avec une mention de reconstitution depuis les données locales et la grille disponible, à vérifier avec le devis accepté. Les échéances existantes gardent leur montant et numéro ; les nouvelles échéances mémorisent aussi leur offre d’origine. Aucun tarif, contenu scientifique de programme, fiche ou clause n’est modifié.

Les brouillons non validés de paiement et de correction des dates restent en mémoire pendant la session ; leur simple saisie ne modifie pas l’état payé. Le planning est enregistré séparément des données réelles des séances. Une modification des séances ou du planning signale qu’un suivi déjà confirmé est à reconfirmer. Le calendrier utilise l’horaire local affiché et des événements à la journée si aucun horaire n’est fourni.

Toutes les données de recette sont fictives, dans des profils Chrome temporaires. Aucun message ni paiement réel n’est effectué. La revue couvre Chrome sur ordinateur, les formats mobiles simulés, le thème sombre et le texte agrandi. Elle ne constitue pas une certification WCAG ni une recette physique Safari/iPhone ou projecteur.

## Résultats

- Contrôle complet `sh tools/check.sh full` réussi : 3 739 cotations, 55 contrôles sauvegarde/import/hors ligne, 21 contrats de boîte, 158 parcours destinataires/supervisés, 131 praticien, 246 d’espacement, 220 entreprise, 143 de fiabilité et 125 de continuité entreprise ; 51 parcours UX, 201 écrans et 130 passations.
- Après consolidation des références commerciales et du calcul des délais, contrôle rapide réussi et répétition des trois harnais entreprise sur le code final : **220 + 143 + 129 = 492 contrôles réussis**. Les cas supplémentaires vérifient notamment le gel du devis malgré une modification tarifaire et la validation de la composition et de l’historique des références importées.
- Aucune erreur JavaScript ou débordement détecté dans les scénarios contrôlés. Les 129 contrôles ciblés n’effectuent aucun appel d’écriture à un service externe.
- Vrai téléchargement et restauration d’un brouillon 2.59, persistance des nouveaux champs hors ligne, exports calendrier et PDF vérifiés. Captures mobile, bureau, sombre et texte agrandi examinées.
- Conservation vérifiée par exécution comparée des sources 2.58 et 2.59 : 11 parcours, 81 fiches, scripts, tarifs et clauses identiques.
- Build reproductible : **19 fichiers** publiables et générés identiques avant et après une génération supplémentaire.

Les captures, PDF, brouillon téléchargé, journaux et manifestes sont conservés dans l’artifact local `recette-2.59/validation-visuelle.html`. La version est prête pour revue et commit ; aucun push ni déploiement Cloudflare n’est effectué dans cette étape.
