# Refonte de l'interface d'ADN Win

Document de travail de la refonte 2.39 : analyse de l'existant, décisions de
regroupement et de séparation, nouvelle architecture d'information et système
visuel. Il ne remplace pas `CLAUDE.md` (règles du produit) ni `docs/JOURNAL.md`
(historique des versions).

## 1. Périmètre analysé

L'appli est une PWA locale, générée par `src/build.py` dans `public/index.html`.
L'interface tient dans trois sources :

- `src/shell.html` : en-tête, accueil, listes, Réglages, Notice, onglets, styles.
- `src/newnav.js` : routeur par hash, navigation, accueil, recherche de personne.
- `src/tests.js` et `src/parcours.js` : liste des tests, passation, résultat.
- `src/seance.js`, `src/respiration.js`, `src/entreprise.js`, `src/emdr.js` :
  écrans plein écran (overlays) hors du routeur.

### Ce que l'appli contient réellement

| Ensemble | Nature | Volume |
|---|---|---|
| Accueil | hub | 9 entrées de même poids |
| Athlètes | espace + dossier unique | 20 pages de bilan, ~60 tests, documents, parents |
| Supervision de coachs | espace | 23 tests, parcours coach sportif |
| Cabinet | espace | tests cliniques, EMDR |
| Animation entreprise | outil autonome | 1 overlay, parcours et documents |
| Séance | outil transversal | 1 overlay (préparation, direct, clôture) |
| Supervisés | gestion d'accès | liens, offres, retours |
| Réglages / Notice | administration | sauvegarde, IA, installation, aide |
| Respiration | outil transversal | 1 overlay + page publique `/respi/` |
| Recherche de personne | outil transversal | 1 overlay + champ d'accueil |

Routes : `#/accueil`, `#/joueurs`, `#/tjoueurs`, `#/pjoueurs`, `#/sjoueurs`,
`#/cjoueurs`, `#/joueur`, `#/tests`, `#/tests/dossier`, `#/t/<test>/<id>`,
`#/t/<test>/<id>/resultat`, `/compterendu`, `#/t/<test>/exercices`,
`#/t/<test>/equipe`, `#/p/<page>`, `#/plus`, `#/reglages`, `#/notice`,
`#/supervises`.

## 2. Problèmes constatés

1. **Accueil sans hiérarchie.** Neuf pavés de même taille et de même poids
   (5 espaces, 1 outil, 3 pages d'administration). Rien ne distingue « travailler »
   de « gérer » ou « installer ».
2. **Deux listes pour la même personne.** « Profilage ADN > Athlètes » et
   « Test athlètes > Athlètes » affichent la même population ; les onglets
   Bilan / Tests / Parents sont dans la liste, pas dans le dossier.
3. **Le mot « Séance » désigne trois choses** : le centre de séance (overlay),
   la page « Plan de séance et chrono » du bilan, et l'onglet « Bilan » de la
   barre du bas. Un utilisateur ne peut pas savoir où il va.
4. **La barre du bas change de sens selon l'espace** (Accueil, Athlètes, Bilan,
   Documents, Plus en profilage ; Accueil, Athlètes, Tests, Réglages en tests),
   sans que rien ne l'explique.
5. **En-tête surchargé** : trois pastilles rondes identiques (loupe, respiration,
   horloge) sans libellé sur téléphone, titre tronqué (« Plan de séa… »),
   aucun bouton retour. Le fil d'Ariane compense, mais en double.
6. **Rail d'ordinateur interminable** : les 20 pages du bilan sont affichées
   comme des entrées de navigation même quand aucun athlète n'est ouvert.
7. **Liste des tests noyée** : le bloc « Parcours » (500 px de haut) précède
   les tests, donc la première action utile est sous la ligne de flottaison.
   Carte dans carte, cinq boutons de même poids par test (passation, envoi,
   fiche vierge, kit complet, vue d'équipe), thèmes repliés sans filtre visible.
8. **Fiche athlète = formulaire plein écran** : l'identité occupe tout, les
   actions et l'avancement passent derrière ; « Reprendre le bilan » et
   « Préparer le bilan » se ressemblent.
9. **Couleurs d'espace appliquées à tout** : chaque espace repeint ses boutons,
   ses liens et ses tableaux. L'orientation est utile, le bruit visuel ne l'est pas.
10. **Notice illisible** : ~20 blocs dépliables de plusieurs paragraphes, sans
    sommaire ni recherche. Réglages : cartes empilées sans index.
11. **Pas de repère de retour** : sur téléphone, quitter une page profonde
    oblige à passer par l'onglet ou le fil d'Ariane.

## 3. Décisions : regrouper ou séparer

### À regrouper

| Groupe | Contenu | Pourquoi |
|---|---|---|
| **Travailler** (accueil) | les 5 espaces + la séance en cours | une seule décision : où je vais travailler |
| **Outils** | Séance, Respiration, Animation entreprise | outils autonomes, utilisés depuis n'importe quel espace |
| **Gérer** | Supervisés, Réglages et sauvegarde, Notice | administration, hors du flux de travail |
| **Le dossier d'une personne** | bilan, tests, documents, outils | une personne = un dossier, quel que soit l'espace |
| **Bilan en phases** | Préparer, Observer, Mesurer, Comprendre, Restituer | 20 pages deviennent 5 groupes lisibles |
| **Documents** | Rapport et Fiche | deux sorties du même dossier, sous une seule entrée |
| **PDF d'un test** | Fiche vierge et Kit complet | une seule entrée « PDF » dans un menu |
| **Outils d'espace** | EMDR (cabinet), respiration, Supervisés | un seul endroit « Outils » par espace |

### À séparer

| Séparation | Décision |
|---|---|
| Les 4 espaces métier | restent séparés (données, vocabulaire et listes différents) |
| Parents | restent une section de l'espace Test athlètes, pas une liste mélangée |
| Animation entreprise | sort de la grille des espaces : c'est un outil, pas un dossier |
| Supervisés | sort de l'accueil principal : c'est de la gestion |
| Les écrans plein écran | gardent leur propre en-tête (Séance, Respiration, EMDR) mais reprennent les composants |
| La recherche globale | une seule loupe (en-tête), le champ de l'accueil reste un raccourci |
| La séance et le bilan | vocabulaire distinct : « Séance » = overlay, « Bilan » = parcours de profilage |

## 4. Nouvelle architecture d'information

```
Accueil
├── (alertes) reprise, retours de supervisés, envois en attente, retest, sauvegarde
├── Reprendre / Séance en cours
├── Espaces ................ Athlètes · Supervision · Cabinet
├── Outils ................. Séance · Respiration · Animation entreprise
└── Gérer .................. Supervisés · Réglages et sauvegarde · Notice

Espace (liste)
├── en-tête d'espace : titre, phrase, action principale (+ Nouveau…)
├── recherche
├── sections (Athlètes / Tests / Parents pour l'espace tests)
└── cartes de personnes : avatar, nom, sport, activité, actions rapides

Dossier d'une personne
├── identité (repliable)
├── actions : Continuer le bilan · Tests · Rapport · Fiche
├── bilan : phases et avancement
├── documents
├── historique
└── zone sensible (supprimer)

Espace Test athlètes (dossier)
├── bandeau : nom, sport, modifier
├── actions secondaires : Dossier · Bilan ADN · Synthèse
├── filtres de thème (puces)
├── recherche de test
├── parcours (bloc compact, replié)
├── tests par thème
└── chaque test : titre, durée, dernière passation, « Nouvelle passation »,
    menu secondaire (envoyer, PDF, vue d'équipe), historique replié
```

## 5. Système visuel

- **Couleur** : une seule couleur d'action (`#153450`) pour tous les boutons
  primaires ; la couleur d'espace ne sert plus qu'à l'identifier (filet de
  l'en-tête, pastille, icône, onglet actif).
- **Typographie** : échelle 12 / 13 / 15 / 17 / 20 / 26, titres 800, interligne 1,5.
- **Espacement** : 4 / 8 / 12 / 16 / 24 / 32.
- **Rayons** : 12 (contrôles), 16 (cartes), 20 (feuilles).
- **Composants** (noms réellement utilisés) :
  - `.card` (contenu), `.mod` (section de page), `.tool-row` (accès),
  - `.act` action principale, `.sec` action secondaire, `.pills` / `.segc`
    contrôles segmentés, `.q` étiquette de champ,
  - `.badge` état, `.box` information, `.empty` état vide,
  - `.eyebrow` sur-titre, `.sect` intertitre de groupe, `.page-head` en-tête
    de page, `.sheet` fiche d'une personne, `.tm-chips` filtres de thème,
  - `.tm-parcours` parcours replié, `.tm-more` actions secondaires d'un test,
  - `.notice-toc-wrap` sommaire de la notice, `.home-cols` accueil en deux
    colonnes sur ordinateur.
- **États** : focus visible (`outline` 2 px), survol, actif, désactivé, sombre.
- **Cibles tactiles** : 44 px minimum, testé à 390 px de large.

## 6. Écrans repris

| Écran | Traitement |
|---|---|
| Accueil | trois groupes (Espaces / Outils / Gérer), alerte en tête, séance au-dessus des espaces, deux colonnes sur ordinateur |
| Liste des personnes | titre de page, phrase d'aide, segments Athlètes/Parents, recherche, cartes plus compactes |
| En-tête | retour, titre sur deux lignes, trois actions (loupe, respiration, séance) |
| Barre du bas | Accueil · Athlètes/Coachs/Clients · Bilan/Tests · Plus |
| Rail | carte de la personne, accueil, liste, dossier, prochaines étapes, outils, gérer |
| Fiche d'une personne | identité repliée, quatre actions, bilan par phases, dernières séances ; onglets Bilan / Tests / Documents |
| Liste des tests | en-tête de page, actions secondaires, filtres de thème, recherche, parcours replié, cartes de test avec « Autres actions » |
| Résultat d'un test | actions principales en tête, export en feuille basse sur téléphone |
| Réglages / Supervisés / Notice | en-têtes de page, boîte de chiffrement compacte, sommaire de la notice |
| Séance / Respiration / Entreprise / EMDR | mêmes jetons et boutons ; la palette pastel d'Animation entreprise est conservée (choix de Darius) |
| Bibliothèque d'exercices | en-tête de page, habileté dans une carte, un bloc par exercice avec Supprimer en tête |
| Dossier et vue d'équipe | en-tête de page et barre d'outils communes |

## 7. Finitions 2.40

- Jeton `--link` distinct de la couleur d'action : liens, onglets actifs et
  pastilles lisibles en mode sombre (axe-core sans violation).
- Message éphémère `#toolMsg` retiré de l'arbre d'accessibilité quand il est vide.
- Petits liens transformés en boutons (plan, suivi 6 semaines, retour des vues
  d'équipe) ; vérification à 320 px et en paysage.
- Bibliothèque d'exercices, dossier et vue d'équipe alignés ; titre
  « [object Object] » de la bibliothèque corrigé.
- CSS mort de l'ancien accueil retiré.

## 8. Vérifications

Harnais Playwright (Chromium) exécuté sur trois profils — mobile 390 × 844,
sombre 390 × 844, bureau 1280 × 800 — en parcourant les routes de l'accueil, des
quatre espaces, des 20 pages du bilan, des tests (passation, résultat, compte
rendu, exercices, équipe), des réglages, de la notice, des supervisés et des
overlays (séance, respiration, entreprise, EMDR, recherche).

- aucune erreur console ni exception ;
- aucun débordement horizontal (`scrollWidth` = largeur de la fenêtre) ;
- impression du rapport et de la fiche vérifiée ;
- identifiants `data-save` et routes inchangés ; seuls des identifiants ont été
  ajoutés (`#bBack`, `#dashAv`, `#dashId`, `#listLead`, `#noticeToc`,
  `#ia-consent-slot`, `#plusProf`, `#plusManage`, `#plusLead`).

`tools/check.sh` reste la référence ; son étape `tools/smoke.py` demande
`playwright` pour Python, absent de cette machine, d'où le harnais Node
équivalent utilisé ici.

## 8. Décisions produit (2.41)

- **Un seul espace Athlètes** : `#/joueurs` (liste et parents), dossier à onglets
  **Bilan / Tests / Documents**. `#/tjoueurs` reste une adresse de compatibilité
  qui renvoie à la liste. La barre du bas affiche **Dossier**. L'espace « tests »
  ne sert plus qu'aux coachs (`super`) et aux clients (`cab`).
- **Plus enrichi** pour Coachs et Clients : dossier (ouvrir, toutes les
  passations), outils (respiration, EMDR au cabinet), gérer.
- **Notice découpée** : index cherchable et une page par rubrique
  (`#/notice/<i>`), avec retour et titre dans l'en-tête.
- **Finitions** : en-têtes Respiration et EMDR, accueil Animation entreprise
  (espacements, barre), impression exhaustive (les blocs repliés de l'écran
  visible s'ouvrent avant impression ; kit complet Stress 12 pages, fiche
  vierge 10 pages).

## 9. Ce qui ne change pas

- Les identifiants `data-save` et les clés de stockage.
- Les routes existantes et les liens partagés (`/respi/`, `/superv/`, `/cgu/`).
- Le moteur des tests, les cotations, les alertes, les textes des questionnaires.
- Les contrats DOM utilisés par les modules : `#goSea`, `#goSeaSub`,
  `#playerChip`, `#viewTitle`, `#viewSub`, `#v-reglages > .card` (première carte),
  `#v-joueur .actions` (accord IA).
- L'impression : les documents gardent leur mise en page papier.
