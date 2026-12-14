# Recette 2.58 — Animation en entreprise

Branche `codex/ux-entreprise-2.58`, depuis la 2.57 (`b975e4a`). Les douze points de l’audit sont implémentés dans les sources ; les fichiers publiables sont générés par `src/build.py`.

| Point | Comportement livré | Vérification |
| --- | --- | --- |
| F01 | Modifier le nom de mission, la date de début et l’effectif prévu, avec annulation. | Historique des séances, notes, préparation et bilans conservé ; correction retrouvée après rechargement, y compris la date d’un bilan saisi sans lancer le chrono. |
| F02 | Temps cumulé par étape pendant les retours et sauts ; remise à zéro explicite et confirmée. | Navigation active et en pause, annulation du reset, persistance après rechargement, conservation des notes. |
| F03 | Accueil avec état En cours / En pause, dernière étape et temps ; Mettre en pause et quitter distinct de Réduire. | Pause réelle, réduction avec chrono actif, état retrouvé après rechargement et synchronisation du second écran. |
| F04 | Erreurs de chiffres reliées aux champs ; ambiance bornée à 0–10, effectifs entiers non négatifs. | 0, 10, valeurs décimales d’ambiance, 15, nombres négatifs et effectifs fractionnaires ; anciennes valeurs invalides exclues des sorties. |
| F05 | Réessayer, téléchargement du brouillon depuis la mémoire, protection avant fermeture/navigation/rechargement. | Quota simulé, vrai téléchargement JSON du dernier texte, annulation de sortie, reprise d’enregistrement et restauration du fichier JSON ou TXT issu du partage mobile. |
| F06 | Préparation commune des sorties publiques et règle d’anonymat par séance. | Aperçu, copie, document et synthèse comparés avec 4, 5, 6 personnes et effectif inconnu ; notes internes exclues. |
| F07 | Rédaction manuelle des Suites proposées, explicitement publiques, sans IA. | Persistance, copie et PDF ; éditeur masqué à l’impression, texte public conservé. |
| F08 | Brouillon, Intermédiaire, À compléter ou Finale ; portée, séances incluses et vérifications avant partage. | Bilan 1/5 imprimable avec mention intermédiaire ; parcours terminé avec erreur distingué d’un final prêt. |
| F09 | Effectif réel prérempli pour les mesures ; correction explicite de mission si le groupe change. | Aucun lien proposé ou créé pour les petits groupes ; garde dans l’action ; invitations distinctes des réponses, moyennes seulement dès 6 réponses réelles. |
| F10 | Échéances en cartes, montant et devise ensemble, numéro intégral lisible, champs larges et actions espacées. | 320/390/1440 px, sombre et texte agrandi ; absence de débordement. |
| F11 | Confirmation du paiement avec date ; correction et annulation du marquage. | Annuler ne modifie rien ; montant figé, numéro et échéance conservés après retrait du marquage. |
| F12 | Brouillon / À compléter / Prête, formats qualitatif ou avant/après, complétude distincte des accords. | Six répondants seuls insuffisants ; preuve qualitative sans chiffres imposés ; comparaison complète ; nom et verbatim exclus sans leur accord écrit ; preuves incomplètes exclues des propositions. |

## Procédure

```sh
python3 src/build.py
node tools/enterprise-ux.cjs
node tools/enterprise-reliability.cjs
sh tools/check.sh full
```

`CHROMIUM` peut désigner Chrome. `ADN_ENT_OUT` et `ADN_ENT_RELIABILITY_OUT` choisissent les répertoires des captures et bilans JSON. Les deux harnais entreprise sont intégrés au contrôle complet.

Les tests utilisent des données fictives dans des profils Chrome temporaires. Les écrans existants sont vérifiés à 320, 390, 768, 1280 et 1440 px en clair et 390 px en sombre, ainsi qu’à petite hauteur et avec texte agrandi. L’ancienne donnée et le vrai service worker sont testés hors ligne.

## Conservation et limites

Les clés de données existantes sont conservées. Une date de séance est conservée explicitement pour les anciens bilans manuels sans heure de démarrage lorsque la date de mission est corrigée. Le tableau `steps` contient désormais les secondes cumulées par étape ; sa consultation, la pause et la navigation ne le remettent pas à zéro. Seule l’action de remise à zéro ou la relance confirmée d’une séance terminée le réinitialise.

La règle existante des parcours `sm-*` est appliquée par séance : sans effectif présent confirmé d’au moins six personnes, ses détails ne sont pas restitués. Les séances valides restent utilisables dans une restitution intermédiaire ; les suites générales sont rédigées volontairement dans leur champ public. Les mesures anonymes conservent leur seuil indépendant de six réponses effectivement reçues à chaque moment. Les chiffres invalides restent disponibles pour correction en brouillon, sans être publiés.

Le brouillon entreprise télécharge l’état en mémoire, y compris les dernières modifications non enregistrées. Sa restauration remplace uniquement les données entreprise, après confirmation ; elle ne remplace pas une sauvegarde complète de l’application.

Les onze parcours, 81 fiches, scripts, questionnaires, règles d’incident, tarifs et textes juridiques ne sont pas modifiés. Aucun service externe, paiement réel ou message à une personne n’est déclenché. La projection est vérifiée avec une seconde fenêtre Chrome ; aucun projecteur physique, Safari sur iPhone ou lecteur d’écran physique n’est évalué. Le quota plein est simulé.

## Résultats finaux

- Contrôle complet `sh tools/check.sh full` réussi : 220 contrôles entreprise, 141 nouveaux contrôles de fiabilité, 246 d’espacement, 131 praticien et 158 destinataires/supervisés.
- Après les dernières vérifications des fichiers importés et de l’échappement des dates affichées, contrôle rapide et 143 contrôles de fiabilité réussis sur le code final. Les deux cas supplémentaires refusent des métadonnées de mission et d’échéance invalides sans écraser les données locales.
- 3 739 cotations, 55 contrôles sauvegarde/import/hors ligne, 21 contrats de boîte, 51 parcours UX, 201 écrans et 130 passations réussis.
- Aucune erreur JavaScript ni aucun débordement détecté dans ces contrôles ; captures examinées en clair, sombre, à 320 px et avec texte agrandi.
- Conservation de l’historique des bilans manuels sans démarrage, temps par étape, vrai téléchargement du brouillon, restauration JSON/TXT et reprise hors ligne vérifiés.
- Catalogues et clauses comparés par exécution des sources 2.57 et 2.58 : onze parcours, 81 fiches, scripts et tarifs identiques.
- Build reproductible : 19 fichiers publiables et générés identiques avant et après une génération supplémentaire.

Les journaux, captures, PDF et manifestes sont conservés dans l’artifact local `recette-2.58`. La version est prête pour commit et push ; cette recette ne constitue pas une vérification de déploiement Cloudflare.
