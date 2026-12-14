export function PageVNotice() {
  return (
    <section className="view" id="v-notice" hidden>
      <div className="page-head" id="noticeHead">
        <h1>{"Notice d'utilisation"}</h1>
        <p>
          {
            "Tout ce qu'il faut pour utiliser ADN Win. Choisis une rubrique : chaque page ne contient qu'elle."
          }
        </p>
      </div>
      <div id="noticeIndex"></div>
      <div id="noticeOne" hidden>
        <p style={{ margin: "0 0 10px" }}>
          <a className="sec" href="#/notice">
            {"‹ Toute la notice"}
          </a>
        </p>
        <h1 id="noticeOneTitle" style={{ margin: "0 0 14px" }}></h1>
        <div id="noticeOneBody"></div>
      </div>
      <div id="noticeAll" hidden>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.215 — Test à demander : tous les tests, par thème</summary>
          <p>{"Sous « Test à demander », tous les tests s'affichent rangés par thème, comme dans la liste des tests (Coaching et accompagnement, Bilans généraux, Habiletés mentales…). Tu ouvres un thème et tu cliques sur le test, ou tu tapes quelques lettres pour filtrer."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.214 — Test à demander : tous les tests de l'appli</summary>
          <p>{"« Test à demander » propose aussi les tests du parcours coach sportif (par exemple « Mes émotions de coach sportif »), même sans l'interrupteur « Parcours coach sportif ». Le test demandé est servi au coach, lui seul ; les autres tests de ce parcours restent fermés."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.213 — Test à demander : résultats cliquables</summary>
          <p>{"En tapant dans « Test à demander », les tests qui correspondent s'affichent sous le champ : un clic choisit le test. Ce que tu as tapé reste en place même si la page se rafraîchit."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.212 — Rechercher un test à demander</summary>
          <p>{"« Test à demander » devient une zone de recherche : tape quelques lettres du nom du test et choisis dans la liste."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.211 — Tests propres aux coachs dans les listes de choix</summary>
          <p>{"Les tests écrits pour les coachs (identité de coach, légitimité, compétences, style, alliance, usure, cadre, projet…) apparaissent maintenant dans « Choisir les tests » et « Test à demander » d'un coach accompagné. Les tests réservés au cabinet restent exclus."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.210 — Test à demander : tous les tests</summary>
          <p>{"La liste « Test à demander » propose tous les tests ouverts aux coachs, même ceux que tu n'avais pas cochés dans « Choisir les tests » : le test demandé lui est ouvert automatiquement."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.209 — Demander un test à un coach accompagné</summary>
          <p>{"Dans le dossier d'un coach accompagné (bloc de suivi), « Test à faire maintenant » : tu choisis un test parmi ceux qu'il peut faire et tu ajoutes un mot. La demande apparaît en tête de son espace (« À faire maintenant »), le test lui est ouvert, et elle est marquée faite dès qu'il te l'envoie. Un seul test demandé à la fois."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.208 — Coachs : date d'ouverture des espaces en ligne</summary>
          <p>{"Chez le coach, chaque espace en ligne (athlète et espaces orphelins) affiche sa date et son heure d'ouverture, et la dernière ouverture par l'athlète. En cas de doublon, on voit lequel supprimer."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.207 — Coachs : limite d'athlètes en ligne</summary>
          <p>{"Supprimer un athlète supprime aussi son espace en ligne (il restait sur le serveur et comptait dans la limite). Les espaces déjà orphelins sont listés sous « Ouvrir son espace en ligne », avec un bouton Supprimer."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.206 — Parcours coach sportif pour un coach accompagné</summary>
          <p>{"Dans le dossier d'un coach accompagné, « Parcours coach sportif » ajoute à sa pratique les tests propres aux coachs sportifs (en plus du suivi complet de ses athlètes). Ses résultats restent chez lui. Les tests que tu construiras ensuite pour ces coachs se rattacheront au même interrupteur."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.205 — Changer l'offre d'un coach</summary>
          <p>{"Dans le dossier d'un coach, « Offre » permet de passer un coach sportif en coach accompagné (athlètes, espace en ligne, messages, groupes, « Agir à sa place ») et inversement. Son lien reste le même."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.204 — Coachs sportifs : « Vie quotidienne »</summary>
          <p>{"Un coach sportif peut créer un groupe « Vie quotidienne » (remise en forme, personnes hors sport) : une personne seule ou un groupe avec les noms, jamais une équipe anonyme. Les tests réservés au cabinet restent fermés aux coachs."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.203 — Coachs : changer le sport d'un athlète</summary>
          <p>{"Sur la page « Mes athlètes », un coach peut corriger le sport de l'athlète choisi ou le passer en « Vie quotidienne ». Les tests déjà faits gardent leur sport ; les tests proposés suivent le nouveau."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.202 — Agir à la place d'un coach</summary>
          <p>{"Dans le dossier d'un coach, « Agir à sa place » ouvre son espace avec ses données réelles : tu crées ses athlètes, règles ses envois et vois ce qu'il voit. Le coach voit la date de ton intervention. Les dépôts de ses athlètes ne sont jamais effacés par cette session. À faire valider par la relecture juridique : les conditions des athlètes d'un coach disent que seul leur coach lit leurs données."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.201 — Coachs : ancien accès enfin reconnu pour ouvrir un espace</summary>
          <p>{"Un coach dont l'accès date d'avant le champ « offre » pouvait voir le suivi de ses athlètes proposé mais se voir refuser l'ouverture d'un espace (erreur acces). Ces accès sont maintenant traités comme des accès coach."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.200 — Coachs : message d'erreur précis à l'ouverture d'un espace</summary>
          <p>{"Quand un coach ne peut pas ouvrir l'espace d'un athlète, le message dit maintenant la cause (nombre d'athlètes absent, accès suspendu ou expiré) au lieu d'un message général."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.199 — Messages : un fil de texte avec chaque personne suivie</summary>
          <p>{"Dans le dossier d'une personne suivie en ligne, « Messages » ouvre un fil de texte entre elle et toi (ou son coach). Texte seulement, chiffré : le serveur ne lit rien. L'athlète le trouve dans son menu Messages. Pour un mineur, tu peux rattacher un parent au fil (« Rattacher un parent ») : parent, enfant et accompagnant lisent et écrivent dans le même fil, et chacun ne supprime que ses propres messages ; toi, tu peux tout supprimer. Les coachs ont le même fil avec leurs athlètes, sans rattachement de parent. Un rappel « pas pour les urgences » est affiché dans le fil. Les messages sont gardés 90 jours. À faire relire juridiquement avant d'ouvrir le fil à des mineurs."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.198 — Coachs : tests du cabinet fermés</summary>
          <p>{"Les tests réservés exclusivement au cabinet, cliniques ou non, ne sont jamais accessibles aux coachs, même par adresse directe."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.197 — Coachs : vie quotidienne</summary>
          <p>{"Un coach peut créer un athlète avec le choix « Vie quotidienne » : les tests utilisent alors les formulations hors sport. Les tests réservés au cabinet restent fermés aux coachs."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.196 — Coachs : trois informations à saisir</summary>
          <p>{"Pour ouvrir l'espace d'un coach, tu ne saisis plus que son nom, son e-mail et son téléphone (le téléphone n'est jamais montré à ses athlètes). L'adresse, le SIRET et le médiateur sont remplis par le coach lui-même, dans son menu Abonnement, à titre indicatif. Un certificat n'est plus exigé pour créer des athlètes : c'est du mentorat, et tu décides toi-même de couper l'accès ou non."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.195 — Coachs : point du jour complet et planning</summary>
          <p>{"Les coachs du Mentorat ont, pour leurs athlètes, les mêmes outils que toi : progrès, vue d'équipe (champ « Équipe ou groupe »), impression et tableur du point du jour, et l'éditeur de planning avec dépôt dans l'espace de l'athlète."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.194 — Programme de compétition : tir / arc</summary>
          <p>{"Le programme de compétition s'adapte au tir et à l'arc : visualisation de l'échéance, activation entre deux tirs, routine avant chaque tir et plans « si… alors… », séries avec enjeu, repérage du stand la veille. Un champ « Jours de compétition » (1 à 4) ajoute des étapes « Entre deux manches »."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.193 — Protocoles : envoi dans son espace</summary>
          <p>{"Quand la personne a un espace en ligne, les tests et carnets d'un protocole partent dans « À faire maintenant » (bouton « Envoyer dans son espace »). Sans espace, l'envoi par lien reste comme avant. L'état (envoyé, réponse reçue) s'affiche dans la phase."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.192 — Fin d'objectif, rendez-vous à la Clôture, carnets, parents</summary>
          <p>{"Dans le suivi du profilage, tu coches « Atteint » sur un objectif : l'appli propose un mot d'encouragement à relire, que tu peux mettre en message du mois, copier ou garder pour plus tard. À la Clôture d'une séance, un champ « Prochain rendez-vous » figure aussi sur la fiche. La fiche Tests montre la régularité des carnets sur 28 jours, et les envois de carnet ont un bouton « Voir ». Les textes de l'espace parent passent au vouvoiement."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.191 — Préparer la vérification d'un certificat</summary>
          <p>{"Dans la liste des certificats d'un coach, « Préparer la vérification » copie une consigne à coller dans Claude : il cherche la certification (intitulé, organisme, date saisis par le coach) dans le registre de France Compétences et te dit ce qu'il a trouvé et ce qu'il n'a pas pu vérifier. Le fichier n'est pas envoyé, et la décision « Vérifié » ou « Non vérifié » reste la tienne."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.190 — Certificats : deux au plus</summary>
          <p>{"Un coach dépose désormais deux certificats ou diplômes au plus (au lieu de six)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.189 — Certificats des coachs</summary>
          <p>{"Un coach dépose ses certificats (PDF, PNG ou JPEG, 500 Ko au plus, six au plus) dans son menu Abonnement, « Mes certificats ». Dans la fiche d'un coach, « Certificats du coach » t'ouvre la liste : tu retrouves la certification sur France Compétences et tu marques « Vérifié » (avec la référence si tu veux) ou « Non vérifié » (formation non reconnue). Les athlètes du coach voient ses certificats avec ce statut dans « Mes documents ». Un coach ne peut créer d'athlète qu'après avoir au moins un certificat traité par toi. Un nouveau dépôt remet le statut à « à vérifier »."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.188 — Médiateur facultatif pour l’identité d’un coach</summary>
          <p>{"Pour ouvrir le suivi des athlètes d’un coach, il faut renseigner son nom, son adresse, son SIRET et son e-mail. Le médiateur de la consommation n’est plus obligatoire. S’il est vide, les conditions de l’athlète indiquent que le médiateur est celui que le coach lui indique par écrit."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.187 — Signaux du point du jour pour le coach</summary>
          <p>{"Dans le point du jour de son athlète, le coach voit maintenant les signaux (mots d’alerte, baisses, silence) et un résumé « Depuis la mise en route » : remplissage, tendances, mots. Tout est calculé chez lui, avec la liste de mots d’alerte de l’appli (pas la tienne). Tu ne vois rien de ces données."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.186 — « Voir son espace » pour le coach</summary>
          <p>{"Le coach peut ouvrir l’espace de son athlète tel que celui-ci le voit, dans un nouvel onglet, en lecture seule : rien n’est enregistré ni envoyé, et l’ouverture n’est pas comptée. C’est le même aperçu que le tien."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.185 — Point du jour de l’athlète d’un coach</summary>
          <p>{"Le coach peut activer le point du jour de son athlète (fréquence, questions, sensibles, habitudes) et lire son remplissage, ses courbes et ses mots. Les réponses sont déchiffrées chez le coach avec la clé de l’athlète : le serveur ne les lit pas, et tu ne les vois jamais. Version allégée pour l’instant : pas encore de signaux, de « Depuis la dernière séance », d’impression ni de tableur, et les mots d’alerte restent les tiens."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.184 — Documents laissés à l’athlète d’un coach</summary>
          <p>{"Le coach peut maintenant laisser des documents à son athlète : écrire un bilan, ou déposer un fichier HTML ou PDF (500 Ko maximum, 40 documents). Ils sont chiffrés avec la clé que seul le coach détient, l’athlète les lit et les télécharge dans « Mes documents », et le coach peut les rouvrir ou les supprimer. Le compte rendu de séance n’est pas proposé aux coachs, ils n’ont pas le centre de séance. Tu ne lis jamais ces documents."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.183 — Carnets et fiches courtes pour les athlètes d’un coach</summary>
          <p>{"Le coach peut maintenant envoyer à son athlète des carnets de suivi et des fiches courtes, et lire ses notes de carnet (bouton « Voir »). Carnets permis, selon ton choix : confiance, colère, concentration, motivation, semaine, ancre, repères, journal de compétition, journal des apprentissages, sommeil, inquiétude, rituels, changement, reprise, ma place, suivi de la semaine (long et court), échanges. Les carnets cliniques restent chez toi, ainsi que les fiches « plan de retour » et « les matins d’école ». Le serveur refuse tout autre carnet ou fiche venant d’un coach."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.182 — Le coach lit les retours de son athlète</summary>
          <p>{"Les retours de l’athlète d’un coach (tests remplis, « Je l’ai fait » avec netteté et contrôle de l’image, mots) sont relevés comme chez toi, à l’ouverture de l’espace, avec un bouton « Relever ses retours » en secours. Ils sont déchiffrés chez le coach, effacés du serveur, et « À faire maintenant » montre ce qui est reçu et fait, avec les bandes de régularité sur 28 jours. Un test reçu devient une passation du dossier de l’athlète. Aucune analyse automatique, aucun dépôt dans ton Drive : tu ne vois rien des athlètes d’un coach."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.181 — « À faire maintenant » côté coach : test, exercices, message du mois</summary>
          <p>{"Sous « Son espace en ligne », le coach voit le même bloc que toi, « À faire maintenant » : il envoie un test à la fois (ceux de l’offre athlète), des exercices de la bibliothèque ou de la respiration guidée, règle la fréquence, retire, et enregistre le prochain bilan, la téléconsultation et le message du mois. Tout passe par son code, jamais par ton secret ; le serveur contrôle comme pour toi. Pas encore là : les carnets et les fiches courtes, et la lecture des retours de l’athlète, donc le bloc n’affiche ni « en attente » ni « pas encore fait » tant que les retours ne sont pas lus."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.180 — Premier écran du coach : l’espace en ligne de son athlète</summary>
          <p>{"Un coach dont tu as ouvert « Ses propres athlètes » et saisi l’identité voit, sur « Mes athlètes », un bloc « Son espace en ligne » pour l’athlète choisi : il ouvre l’espace (majeur ou mineur), copie le lien qu’il envoie lui-même, voit si l’athlète a accepté ses conditions, et peut supprimer l’espace. La clé de chiffrement reste dans la copie chiffrée du coach, jamais sur le serveur. Sans quota ou sans identité, le bloc explique pourquoi rien n’est possible. Pas encore : envoyer un test ou un exercice (« À faire maintenant »), documents, point du jour."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.179 — Conditions d’utilisation de l’athlète d’un coach</summary>
          <p>{"L’athlète que crée un coach (majeur, ou mineur avec son représentant légal) accepte désormais des conditions propres, validées avec la relecture juridique : le coach est responsable des données, toi son sous-traitant technique, sans accès aux réponses ; prix et résiliation relèvent du contrat entre le coach et l’athlète ; aucune IA ; trente jours pour enregistrer ses résultats si l’accès du coach prend fin. Les conditions nomment le coach : sur « Accès et abonnements », bouton « Identité du coach pour les conditions de ses athlètes » (nom, adresse, SIRET, e-mail, médiateur), à saisir avant qu’il puisse créer un athlète."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.178 — La régularité, vue par la personne suivie</summary>
          <p>{"Dans « Mes progrès », la personne voit maintenant, pour chaque exercice que tu lui as ouvert, les jours où elle l’a fait sur les 28 derniers jours (un point vert par jour) et le total « N jours sur 28 ». Aucun compteur de série, aucune note, aucune analyse : un jour manqué n’efface rien. C’est elle seule qui le voit ici, ta vue de suivi (bandes et signal d’accueil) reste inchangée."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.177 — Première pierre du suivi des athlètes d’un coach</summary>
          <p>{"Sur la page « Accès et abonnements », chaque coach a un nouveau réglage « Ses propres athlètes » : tu fixes le nombre d’athlètes qu’il pourra suivre en ligne (0 pour retirer). Côté serveur, un coach ainsi ouvert peut créer et gérer ses athlètes avec les mêmes actions que toi, sans jamais voir ceux d’un autre coach ni les tiens, sans pouvoir toucher au niveau, aux tests servis ni au paiement. Son écran n’est pas encore construit : cette version prépare le terrain, rien ne change encore pour lui."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.176 — Règlements : qui a payé quoi</summary>
          <p>{"Nouvel outil « Règlements » (Outils, rubrique Gérer) : un registre privé des paiements de tes clients, qui paient hors de l’appli. Pour chaque personne ajoutée par la recherche, tu choisis la formule : mensuel, forfait en échéances mensuelles, à la séance, ou abonnement Stripe (suivi dans Stripe, rien à calculer ici). Tu enregistres chaque règlement reçu (date, montant, moyen, numéro de facture saisi depuis ton logiciel). L’outil montre qui est à jour ou en retard (montant et depuis quand), la prochaine échéance, ce qui est reçu ce mois-ci et cette année. Une ligne « Règlement en retard » apparaît à l’accueil. Rien n’est prélevé, aucune facture n’est émise, la personne ne voit rien de ces données, et l’accès en ligne n’est jamais suspendu automatiquement : tu décides."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.175 — Régularité des exercices et des carnets</summary>
          <p>{"Dans l’onglet Suivi du dossier d’une personne suivie en ligne, chaque exercice a une fréquence attendue (chaque jour, ou de 1 à 5 fois par semaine) et chaque exercice ou carnet une bande des 28 derniers jours : vert = fait ou rempli, jaune = prévu chaque jour mais pas fait, gris = rien d’attendu. Dessous, le nombre de jours faits sur 28 et sur les 7 derniers jours. À l’accueil, une ligne « Exercice quotidien » apparaît quand un exercice « chaque jour » n’a reçu aucun « Je l’ai fait » depuis 3 jours ; elle sert à relancer, rien n’est envoyé. Les chiffres sont déclaratifs : hors ligne, l’appui de la personne n’arrive qu’à sa reconnexion."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.174 — Lire les PDF déposés, dans ton appli</summary>
          <p>{"Dans le dossier d’une personne suivie, « Ouvrir » sur un PDF que tu as déposé l’affiche maintenant à l’écran (pages les unes sous les autres, « Télécharger » et « Fermer » dans la barre), au lieu d’ouvrir un autre onglet. Le lecteur est gardé en mémoire hors ligne avec l’appli : la lecture marche aussi sans connexion, après une première ouverture de la version 5.12.174 avec connexion. Mêmes limites : 100 pages affichées, pas de sélection de texte."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.173 — Lire un PDF dans l’espace de la personne</summary>
          <p>{"Dans « Mes documents » de l’espace en ligne (athlète suivi, client, parent), un PDF que tu as déposé s’ouvre maintenant à l’écran avec « Lire », comme un document HTML : les pages s’affichent les unes sous les autres, sans rien télécharger ni écrire sur l’appareil. « Télécharger » reste disponible. Hors connexion, ou si l’affichage échoue, la personne garde « Télécharger ». Limites : 500 Ko par document, 100 pages affichées, pas de sélection de texte."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.172 — « Sans nouvelles » et mot d’encouragement de fin de phase</summary>
          <p>{"Accueil, « Reprises » : une ligne « Sans nouvelles » pour chaque personne suivie en ligne dont aucun retour (test, carnet, « Je l’ai fait », mot, photo) n’est arrivé depuis 10 jours, avec accès direct à son suivi. Le point du jour ne compte que s’il a déjà été lu sur cet appareil. « Plus tard » et « Masquer » comme pour les autres lignes. Rien n’est envoyé à la personne."}</p>
          <p>{"Protocole : en passant à la phase suivante (ou en terminant), un brouillon d’encouragement apparaît, à relire et à modifier. « Mettre en message du mois » le place dans l’espace de la personne (après confirmation si un message existe déjà), « Copier » le garde pour un SMS, « Plus tard » le ferme. Jamais envoyé sans ton clic."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.171 — « Ce qu’on retient » et « Écrire à mon accompagnant »</summary>
          <p>{"Séance, Clôture, « Fiche pour la personne » : le bouton « Envoyer dans son espace » dépose la fiche (ce que je retiens, ce qu’on a décidé, tâches) dans « Mes documents » de son espace en ligne, après que tu l’as relue. Chiffré, sans remplacer aucun ancien document."}</p>
          <p>{"Dans « Aujourd’hui », la personne a « Écrire à mon accompagnant » : « Avant notre séance » (ce dont elle veut parler) ou « Un mot » entre deux séances. Message chiffré, 1 000 caractères, avec la mention : pas de réponse immédiate, sujets très personnels en séance, urgence 15 ou 3114. Tu le lis dans son dossier (bloc « Ses mots »), et « Avant notre séance » apparaît dans « Ma préparation » (10 derniers jours). Tu réponds par le « Message du mois » ou à la séance. Ces mots ne partent jamais vers Drive ni vers l’IA."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.170 — Prochains rendez-vous dans l’espace de suivi</summary>
          <p>{"Dans le dossier d’un athlète suivi, bloc de suivi : « Prochain bilan (date et heure) » et « Prochaine téléconsultation (date et heure) ». Dans son espace, « Mon mois » et « Mon programme » les affichent, avec un bouton « Ajouter à mon agenda » (fichier .ics, rappel une heure avant). Une téléconsultation passée disparaît d’elle-même ; vide les champs pour effacer."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.169 — Protocole : reprise depuis la fiche, « Phase précédente »</summary>
          <p>{"Dans la fiche d’une personne, onglets Profil et Suivi, une carte « Protocole en cours » (protocole, phase, nombre de séances) avec « Reprendre le protocole » : plus besoin de tout fermer pour y revenir."}</p>
          <p>{"Dans un protocole, « Phase précédente » (à côté de « Phase suivante », à partir de la phase 2) revient à la phase d’avant après confirmation. Les séances et les critères cochés restent ; les tests et carnets de cette phase peuvent être renvoyés, les anciennes réponses restent dans le dossier. Pour un protocole terminé, « Rouvrir » puis « Phase précédente »."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.168 — Changer un coach en client, et inversement</summary>
          <p>{"Dans la fiche d’un coach, onglet Profil, « Gérer ce dossier » : « Passer en client du cabinet ». Dans la fiche d’un client : « Passer en Mentorat ». Les passations, séances et documents sont conservés ; une passation déjà faite garde les formulations de l’espace où elle a été remplie. Le dossier change ensuite d’espace et de liste, et les tests proposés sont ceux du nouvel espace. Un test propre à l’ancien espace reste dans la liste avec ses passations, à relire seulement."}</p>
          <p>{"L’accès en ligne (Accès et abonnements) n’est pas modifié : pour un espace en ligne correspondant au nouveau cadre, crée l’accès adapté."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.167 — « Fermer » de l’aperçu</summary>
          <p>{"« Voir son espace » : le bouton « Fermer » du bandeau violet ferme l’onglet de l’aperçu. Sur tablette et depuis l’appli installée, le navigateur refuse souvent qu’une page ferme son propre onglet : l’appli le détecte et indique comment revenir (« OK » ou « Terminé » en haut de l’écran, ou la croix de l’onglet). Le bandeau ne recouvre plus les onglets du téléphone ni le bas de la barre latérale de la tablette."}</p>
          <p>{"Tous les « Fermer » des écrans plein écran (séance, respiration, bibliothèque, carnets, protocoles, imagerie, exposition, arrêt, boîte de réception) ont été vérifiés sur téléphone, tablette et ordinateur."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.166 — « Retour » ramène à la page précédente</summary>
          <p>{"La flèche « Retour » en haut à gauche ramène maintenant à la page que tu viens de quitter, et rouvre le dossier qui y était ouvert. Sans page précédente (appli rouverte depuis un lien, par exemple), elle mène à la page qui contient celle-ci. Les boutons « Retour à … » mènent toujours à la page qu’ils nomment."}</p>
          <p>{"Même règle dans l’espace des coachs et dans My Mental Training : « ‹ Retour » ramène à la page précédente, ou au menu qui contient la page."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.165 — une seule page Outils</summary>
          <p>{"Le menu Outils montre tous tes outils au même endroit, quel que soit le dossier ouvert, rangés en quatre rubriques : Pendant la séance (centre de séance, respiration guidée, imagerie, stimulation EMDR), Accompagner une problématique (protocoles, recherche d’une problématique, bibliothèque, exposition, arrêt et addictions), Entre les séances (carnets de suivi, planning de la semaine, exercices) et Tests (questionnaires, tests sous licence). Les outils propres au cabinet portent la mention « Cabinet ». Une recherche filtre la page."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.164 — onglets de la fiche</summary>
          <p>{"Chaque dossier a maintenant les mêmes onglets, dans le même ordre : Profil (la fiche de la personne et « Gérer ce dossier »), Bilan, Tests (le catalogue seul), Séances (l’historique des séances), Suivi (envois par lien, espace de suivi, point du jour, regard des parents) et Documents. Bilan et Documents n’existent que pour les athlètes."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.163 — liste unique des dossiers</summary>
          <p>{"Le menu Dossiers montre maintenant tous tes dossiers au même endroit : athlètes, clients, coachs et parents, avec leur type sous le nom. Le filtre Tous, Athlètes, Clients, Coachs, Parents réduit la liste à un type. « + Nouveau dossier » demande d’abord le type. Un athlète s’ouvre sur son bilan, les autres dossiers sur leurs tests ; le retour ramène à la liste d’où tu viens."}</p>
          <p>{"Les filtres du catalogue des tests (recherche, thème) se vident quand tu changes de dossier."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.162 — les mêmes menus sur toutes les pages, accueil amélioré</summary>
          <p>{"Menus de l’appli, partout : Accueil, Dossiers, Séance, Tests, Suivi, Outils, Entreprise, Réglages. Sur ordinateur, ils sont en haut de la barre de gauche, sur toutes les pages, et le dossier ouvert vient dessous. Sur téléphone et tablette : Accueil, Dossiers, Séance, Tests et Plus en bas, y compris sur l’accueil ; Plus ouvre Suivi, Outils, Entreprise et Réglages."}</p>
          <p>{"Dossiers rouvre ta dernière liste ; un filtre Athlètes, Clients, Coachs, Parents permet de passer de l’une à l’autre. Suivi réunit la boîte de réception, les suivis à reprendre, les carnets et les accès et abonnements."}</p>
          <p>{"Accueil : « Ce matin », la boîte de réception et les suivis à reprendre sont réunis dans une seule carte ; chaque chiffre de la boîte (à lire, en attente, à envoyer) ouvre sa partie ; la sauvegarde descend en bas ; le bouton Séance indique avec qui la séance est en cours ; les tuiles d’espaces affichent le nombre de dossiers ; la recherche trouve aussi les tests et les outils."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.161 — recherche dans les espaces des coachs et des athlètes</summary>
          <p>{"Une loupe à côté de la cloche. Chez un coach : ses athlètes (un appui le choisit et ouvre ses tests), les tests (retrouvés dans le catalogue), les fiches de la boîte à outils, la respiration guidée, sa trame, ses problématiques, ses documents et les menus. Chez un athlète suivi ou un client : ses documents, ses outils, Mon mois, ses courbes et les menus. Entrée ouvre le premier résultat, Échap ferme. La recherche se fait sur l’appareil : rien n’est envoyé."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.160 — menus de « My Mental Training » et de l’espace des clients</summary>
          <p>{"L’espace de l’athlète suivi s’appelle « My Mental Training ». Il est rangé en menus : Aujourd’hui (point du jour, À faire maintenant, carte de la semaine), Mes progrès, Le terrain (ses courbes, et « J’ai utilisé un outil dans un vrai moment »), Mes documents, Mon programme (semaine type, programme, Mon mois), Mon suivi (pouls, débriefs, photo). Mes progrès et Le terrain n’apparaissent que si tu lui as ouvert le point du jour ou des outils."}</p>
          <p>{"Le client du cabinet a les mêmes menus dans « Mon espace », avec « Au quotidien » à la place de « Le terrain ». Mêmes dispositions : en haut sur ordinateur, à gauche sur tablette, en bas sur téléphone. L’espace parent ne change pas."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.159 — menus de l’espace des coachs</summary>
          <p>{"L’espace de tes coachs accompagnés est rangé en menus : Tableau de bord, Mes athlètes, Tests, Le terrain (tests envoyés, carnet de la semaine, point du jour), Groupes, Outils, Mon suivi (trame, problématiques, tes documents, débriefs). Sur ordinateur, les menus sont en haut ; sur tablette, dans une barre à gauche ; sur téléphone, quatre onglets en bas et « Plus » pour les autres. À droite : une cloche (réponses reçues, points du jour à regarder) et son compte."}</p>
          <p>{"Au niveau fiche, Mes athlètes, Le terrain et Groupes restent visibles, grisés, et renvoient vers l’abonnement. L’espace de l’athlète suivi (« My Mental Training ») et celui des clients viendront dans la version suivante."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.158 — vue d’équipe pour les coachs accompagnés</summary>
          <p>{"Coachs accompagnés : en proposant un point du jour, le coach peut indiquer l’équipe ou le groupe de l’athlète (modifiable ensuite sur la page de l’athlète). Dès 3 athlètes d’un même groupe, « Vue d’équipe » montre la moyenne du groupe par question sur 14 jours, la moyenne des 7 derniers jours et les athlètes en signal. Tout est calculé sur son appareil ; tu n’en vois rien."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.157 — vue d’équipe et exports du point du jour</summary>
          <p>{"Dans le bloc « Point du jour » d’un athlète qui a une « Équipe ou groupe » : « Vue d’équipe ». Dès 3 athlètes du groupe avec un point actif : moyenne du groupe par question sur 14 jours (un jour compte dès 3 réponses), moyenne des 7 derniers jours, et liste des membres en signal."}</p>
          <p>{"Deux exports par personne : « Imprimer (PDF) » (signaux, courbes sur 28 jours, ses mots, tableau des réponses, au nom de Mental Win) et « Tableur (CSV) » (toutes ses réponses, habitudes et mots, à ouvrir dans Excel)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.156 — chiffres d’usage du point du jour des coachs</summary>
          <p>{"Dans le dossier d’un coach accompagné, sous son suivi : « Point du jour de ses athlètes » : nombre d’athlètes avec un point actif, remplissage sur 28 jours, signaux en attente et signaux traités sur 28 jours, avec la date de réception. Aucune réponse ni repère d’athlète. Si ses athlètes remplissent peu (moins de 50 %) ou si 3 signaux ou plus restent sans suite, l’appli l’indique : à reprendre en Mentorat."}</p>
          <p>{"Ces chiffres partent de l’appareil du coach au plus toutes les 12 heures. Nouvelle phrase à l’article 5 des conditions du Mentorat : tes coachs accompagnés les accepteront de nouveau à leur prochaine ouverture. Texte à faire relire par ton épouse."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.155 — point du jour des coachs accompagnés, boîte à outils</summary>
          <p>{"Coachs accompagnés (niveau complet) : nouvelle carte « Point du jour de tes athlètes ». Le coach choisit un athlète, coche l’accord (et l’accord d’un représentant légal s’il est mineur), choisit la fréquence et les questions, et envoie le lien. L’athlète remplit sur son téléphone ; chaque point part chiffré, le coach le relève automatiquement, voit « À regarder aujourd’hui » (mêmes signaux que chez toi), une page par athlète (remplissage, courbes, mots) et une fiche « Lire un point du jour et en parler avec son athlète ». Le lien reste ouvert tant que le coach relève au moins une fois tous les 60 jours. Tu ne vois rien de ces réponses."}</p>
          <p>{"Athlètes suivis : dans « Mes progrès », la personne voit maintenant « Mes outils qui marchent le mieux pour moi » (dès 2 vrais moments notés pour un outil) et « Ma boîte à outils » : tous les outils que tu lui as ouverts restent là, même retirés d’« À faire maintenant », avec « Je l’ai fait » et la respiration guidée."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.154 — habitudes et « Mes progrès »</summary>
          <p>{"Réglage du point du jour : jusqu’à 3 habitudes à cocher (« Fait » / « Pas fait ») dans son point, et un objectif de la semaine pour chaque exercice envoyé (nombre de fois)."}</p>
          <p>{"Dans son espace, « Mes progrès » (après son point) : sa régularité (28 jours en pastilles, sans série), « Ma semaine » (une jauge par objectif, remise à zéro chaque lundi), ses habitudes, la maîtrise de chaque exercice (Découvert : fait une fois ; Éprouvé : 3 fois dont une en situation réelle ; Intégré : 5 fois au moins sur 3 semaines) et « Mes vrais moments » : le bouton « J’ai utilisé un outil en vrai » note la situation et sa tension avant / après. Aucune note, aucune analyse. Idées reprises de l’onglet Progrès de Senseï ; points, ceintures et trophées écartés."}</p>
          <p>{"Dans le dossier, « Ses progrès » : habitudes sur 7 et 28 jours, maîtrise de chaque exercice, ses vrais moments et, pour toi seul, ses outils qui font le plus baisser sa tension (dès 2 moments notés)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.153 — « Depuis la dernière séance » et « Ce qu’on a décidé »</summary>
          <p>{"Dans la clôture d’une séance, nouveau champ « Ce qu’on a décidé » (1 à 3 lignes), repris dans la fiche à remettre et dans l’export."}</p>
          <p>{"Dans le dossier, le bloc « Point du jour » commence par « Depuis la dernière séance » : la période exacte depuis ta dernière séance close (ou depuis la mise en route), une phrase de synthèse (« 9 points sur 12 prévus · Sommeil en baisse (à regarder) · Confiance stable »), ses mots de la période, les tests et notes de carnet reçus, les signaux traités et ce que vous avez décidé. Un bouton montre « Ce qu’on a décidé » en tête de son point du jour, un autre le retire. La date de la séance est marquée sur les courbes."}</p>
          <p>{"« Copier pour mes skills » copie le tout (tableau des réponses, mots, décision), sans nom, à coller dans Claude avec ton skill de préparation de séance."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.152 — signaux et carte « Ce matin »</summary>
          <p>{"En haut de l’Accueil, la carte « Ce matin » lit les points du jour de toutes les personnes suivies. Rien ne bouge : une seule ligne, « Tout va bien ». Sinon, une ligne par personne, avec la raison en clair (« Sommeil 3, d’habitude 7 · Tournoi dans 6 jours ») et la courbe des 14 derniers jours. Par défaut, seules les priorités : mot d’alerte dans sa ligne libre et écart fort ; les tendances et les silences sont derrière « Voir les autres signaux »."}</p>
          <p>{"Chaque personne est comparée à elle-même : la médiane de ses 28 derniers jours, comptée à partir de 10 points ; avant, seuls des seuils fixes (3 et moins, 8 et plus) et les mots d’alerte jouent. Une compétition à 14 jours ou moins fait remonter le signal. Boutons : « Ouvrir », « Envoyer un outil » (son dossier s’ouvre sur l’ajout d’un exercice), « Vu » puis la suite donnée (appel, message, outil, à voir en séance). Un signal traité ne revient pas avant 3 jours pour la même question, sauf aggravation."}</p>
          <p>{"Dans le dossier, le bloc « Point du jour » liste les signaux et la suite notée. La liste des mots d’alerte se modifie dans ce bloc ; elle vaut pour tout le monde. L’appli signale, tu décides : rien n’est envoyé à la personne."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.151 — Mon point du jour (suivi entre les séances, étape 1)</summary>
          <p>{"Dans le dossier d’un athlète suivi ou d’un client, bloc « Point du jour » de son espace de suivi : « Activer le point du jour », puis choisis la fréquence (chaque jour, 3 jours par semaine, une fois par semaine) et jusqu’à six questions de 0 à 10 (énergie, pression, confiance, sommeil, envie, douleur par défaut). Coche « sensible » pour qu’une question n’apparaisse jamais dans ses courbes."}</p>
          <p>{"Dans son espace, le point s’ouvre en tête : une question par carte, une réponse en un toucher, un mot, « Envoyer ». Il voit seulement « Merci, c’est bien reçu », ses 28 derniers jours en pastilles et ses courbes (sans analyse, sans questions sensibles ni mot libre). Un bouton ajoute une alarme à l’agenda de son téléphone, sans aucune donnée. La mention 3114 / 15 / 112 est sous chaque point."}</p>
          <p>{"Chez toi, le bloc affiche le remplissage sur 7 et 28 jours, ses pastilles, une courbe par question sur 28 jours (pouls de la semaine déjà reçus repris) et ses mots datés. Les réponses passent par la copie automatique chiffrée de son espace : tu les lis sur tous tes appareils où son lien est enregistré, le serveur ne peut pas les lire. Les questions sont des formulations de l’appli, à relire. Prochaine étape : les signaux et l’écran « Ce matin »."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.150 — relève automatique chez les coachs</summary>
          <p>{"Dans l’espace d’un coach accompagné, les réponses de ses athlètes sont maintenant relevées toutes seules, comme chez toi : à l’ouverture de son espace, quand il y revient et à chaque changement d’écran. Chaque test reçu a un bouton « Voir la passation » qui ouvre directement le résultat. Le bouton « Relever les réponses » reste en secours."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.149 — correction des liens envoyés par les coachs</summary>
          <p>{"Correction : quand un coach accompagné envoyait un test par lien à un athlète, la page de l’athlète n’affichait pas le bouton « Envoyer mes réponses » (seulement « Voir la synthèse », qui menait à « Lien incomplet »). Les réponses ne pouvaient donc pas partir. Le bouton est revenu ; l’athlète n’a toujours pas à donner son nom, puisque le coach sait à qui il a envoyé le lien. Autre correction : l’envoi de l’« Entretien individuel » à un athlète seul ne s’ouvrait pas. Les liens déjà envoyés fonctionnent à nouveau sans en créer de nouveaux, tant qu’ils n’ont pas 30 jours."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.148 — « Voir son espace » avec ses données</summary>
          <p>{"« Voir son espace » (dossier d’un coach, d’un athlète ou d’un client suivi) affiche maintenant ses vraies données : ses athlètes, ses passations, sa trame, telles qu’à sa dernière copie automatique (la date est dans le bandeau violet). C’est une lecture seule : rien n’est enregistré ni renvoyé, aucune réponse de ses athlètes n’est relevée, l’écran des conditions est sauté et l’ouverture n’est pas comptée. Si la personne n’a pas encore de copie automatique, l’espace s’affiche vide, comme avant. Évite d’ouvrir son vrai lien depuis ton appareil : tu agirais en son nom."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.147 — refus scolaire anxieux</summary>
          <p>{"Nouveau protocole « Refus scolaire anxieux (phobie scolaire) », 10 séances (thème Études, examens et concours). Au démarrage, l’appli te demande « Mineur » ou « Majeur », prérempli d’après le dossier (dernière passation, dossier parent lié, case étudiant) ; chaque séance affiche ensuite sa version : parents acteurs, école, PAP ou PAI pour un mineur ; accord écrit, établissement d’enseignement supérieur, choix entre reprendre, aménager ou réorienter pour un majeur. Tu peux changer de version en cours de route. Nouveaux questionnaires « Pourquoi l’école est difficile » (enfant), « … pour mon enfant » (parent, depuis le dossier parent) et « Pourquoi mes études sont difficiles » (étudiant) : la raison qui pèse le plus (angoisse, regard des autres, rester près de ses proches, ce que l’on gagne en dehors), avec alertes harcèlement (3018) et humeur (3114). Nouvelles fiches courtes « Mon plan de retour en cours » et « Les matins d’école (pour les parents) ». Textes propres à l’appli, niveau « À tester », à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.145 — espace de suivi d’un client du cabinet</summary>
          <p>{"L’espace d’un client du cabinet s’appelle « Mon espace de suivi », sans les silhouettes sportives. Son pouls de la semaine a deux phrases propres au cabinet (« confiant pour les jours qui viennent », « envie de faire les choses qui comptent pour moi »), le débrief après un match n’apparaît plus, et la mention de bas de page parle d’avis médical. Dans « Voir son espace », la ligne de sauvegarde n’annonce plus de copie : l’aperçu n’enregistre rien."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.144 — outils proposés par le skill, pour tes suivis</summary>
          <p>{"Quand tu déposes dans l’espace d’un athlète, d’un client ou d’un parent un document produit par ton skill d’analyse (fichier HTML), l’appli lit la liste des outils qu’il propose. Un encart « Proposés par le skill » apparaît dans son dossier : coche ce que tu veux, puis « Mettre la sélection dans « À faire » ». Rien ne part sans ton clic. Un seul test à la fois : les autres tests restent en attente dans l’encart (« Envoyer ce test » quand tu veux), et « Ignorer » retire une proposition. Les outils indisponibles pour cette personne sont signalés et jamais envoyés."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.143 — dossier plus lisible</summary>
          <p>{"Dans le dossier d’un athlète (Bilan), « Autres noms à masquer » est rangé dans « Identité et sport » : les étapes du bilan remontent à l’écran. Le champ reste aussi dans la fiche de la liste des tests."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.142 — espace parent et regard des parents</summary>
          <p>{"Dans le dossier d’un parent (section Parents), bloc « Espace parent » : « Préparer son espace », puis « Envoyer le lien par mail » (à son adresse personnelle). À la première ouverture, le parent choisit un code de 4 à 8 chiffres, vérifié par le serveur et demandé à chaque visite ; après 8 codes faux, l’espace est bloqué (« Réinitialiser son code » dans le dossier). Rien ne reste sur son appareil après la fermeture de la page, et un bouton « Fermer » efface tout de suite. Tu lui adresses ce que tu choisis : « Vécu du parent », « Parent de sportif », le carnet « Ce que j’observe à la maison », tes documents et un message. Ses réponses reviennent chiffrées dans son dossier parent. Dans le dossier de l’enfant, la carte « Regard des parents » met les notes du parent (sommeil, fatigue, humeur, charge) en face du pouls de la semaine de l’athlète et signale les écarts de 4 points ou plus : c’est la perception du parent, une piste à explorer. Rien de l’enfant n’apparaît dans l’espace parent, et rien du parent dans l’espace de l’enfant. Conditions de l’espace parent : /cgu-parent/ (à faire relire)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.141 — espace de suivi des clients du cabinet</summary>
          <p>{"L’espace d’un client du cabinet est préparé en version cabinet : formulations du cabinet, pas de choix de sport, pas de programme de compétition dans son dossier. Dans « À faire maintenant », tu peux maintenant lui envoyer aussi les outils du cabinet : rapport à l’activité physique, habitudes, anxiété, deuil, couple, transition, douleur, pensées obsédantes, pleine conscience et les outils de repérage (PHQ-9, GAD-7, ISI, WHO-5, SWLS, AUDIT, Fagerström, CAST, PCL-5). Dans son espace, les alertes sont remplacées par un message d’orientation ; tu les vois dans son dossier."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.140 — un espace de suivi pour chaque dossier</summary>
          <p>{"Dans la liste des tests de chaque athlète ou client, bloc « Espace de suivi » : « Préparer son espace » (ou « Préparer (mineur) ») crée son espace en un clic, sans mail, en « payé hors appli » et sans limite de durée. Tu prépares son contenu (à faire, documents, programme, protocole) ; il ne voit rien tant que le lien n’est pas envoyé. « Envoyer le lien par mail » demande alors son mail (ou celui du représentant légal) et prépare le message ; « Copier le lien » sert si tu l’envoies toi-même. Le dossier affiche « lien pas encore envoyé » ou « lien envoyé le… ». Seul le nom est gardé sur le serveur tant que le lien n’est pas envoyé."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.139 — conditions de l’athlète suivi</summary>
          <p>{"L’article 8 des conditions de l’athlète suivi décrit maintenant l’analyse automatique de ses retours (avec son accord écrit, sans son nom, dans ton Google Drive, par Claude, relue par toi). Chaque athlète suivi accepte la nouvelle version à sa prochaine ouverture. La politique de confidentialité cite Google Drive et Anthropic pour cet usage."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.138 — analyse automatique des suivis</summary>
          <p>{"Dans la liste des tests d’un athlète, d’un client ou d’un coach, partie identité : nouvelle case « Accord écrit … pour l’analyse automatique de ses retours ». Cochée (et l’option activée pour toute l’appli, Google Drive connecté dans Réglages), chaque retour relevé (test passé par lien ou dans l’espace d’un athlète suivi, notes de carnet, « Je l’ai fait ») part dans ton Drive, dossier « ADN Win suivis à analyser », sans nom : la personne y a un repère (par exemple S-7KQ2M), la correspondance reste dans l’appli. Tout part, réponses sensibles, alertes praticien et tests sous licence compris ; l’en-tête du fichier dit « vigilance : oui » quand il y a une alerte. Chaque matin, la tâche programmée de Claude lance le bon skill et range les documents dans « ADN Win à relire / Suivis / repère ». Les alertes restent aussi affichées dans l’appli dès la relève. Rien n’est remis à la personne sans ta relecture."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.137 — analyse automatique des trames des coachs</summary>
          <p>{"Dans le dossier d’un coach accompagné, bloc « Reçu du coach accompagné » : « Analyse automatique des trames » (désactivée par défaut, Google Drive connecté dans Réglages, sauvegarde automatique). Une fois activée, chaque trame, problématique ou complément relevé est déposé, avec sa consigne, dans le dossier Drive « ADN Win trames à analyser ». Une tâche programmée de Claude l’analyse avec tes skills chaque matin et range les documents dans « ADN Win à relire / <coach> », puis te prévient. Tu relis, tu déposes dans ADN Win, et les outils s’ouvrent d’un clic. « Envoyer à l’analyse automatique » renvoie un retour déjà reçu. Le texte est déposé en clair dans ton Drive (il décrit la pratique du coach) ; rien n’arrive chez le coach sans ta relecture."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.136 — ouvrir d’un clic les outils proposés par les skills</summary>
          <p>{"Quand tu déposes, dans le dossier d’un coach accompagné, un document produit par les skills d’analyse (sa fiche ou ta trame dans ses documents, ou ton tableau de bord), l’appli lit la liste des outils qu’il demande et affiche « Outils demandés par… » : ceux à ouvrir (les outils en option sont signalés), ceux déjà ouverts, et ceux qui ne peuvent pas l’être (inconnus ou non disponibles pour son accès, par exemple un outil clinique). Un clic sur « Ouvrir les outils » les ajoute à son accès. Rien ne s’ouvre sans ce clic, et rien ne se ferme. Pour un document que tu ne déposes pas, « Ouvrir les outils d’une analyse » accepte la ligne « ADNWIN-OUTILS : … » du tableau de bord, collée."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.135 — protocoles complétés</summary>
          <p>{"Des outils jusque-là absents des protocoles y entrent : « Après le sport » dans Transition de carrière ; APSQ au premier contact de Stress, Fatigue et Préparation de compétition ; MTQ10 au début et à la fin de Confiance et doute, BMSS dans Erreur et rebond ; « Force mentale » (Confiance et doute) et « Habiletés de base » (Concentration) ; « Pleine conscience » dans Stress, Inquiétude, Anxiété sociale et Ancrage ; « Rapport à l’activité physique » dans Humeur basse ; « Poids, alimentation et humeur » dans Stress et Fatigue ; « Entretien individuel » et « Charte d’équipe » dans Place dans le groupe et Relations dans le sport. Carnet « Journal de compétition » proposé dans Préparation de compétition et Erreur et rebond ; le protocole TCC-I rappelle le carnet « TCC-I ». Un test réservé à certains sports ou au cabinet n’apparaît dans un protocole que pour les dossiers concernés (par exemple « Poids » pour le combat)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.134 — suite de l’audit des tests</summary>
          <p>{"Les dimensions qui portent le nom d’une difficulté alors que 10 veut dire « peu de difficulté » affichent maintenant « (10 = faible) » ou une précision (par exemple « Fatigue physique (10 = faible) », « Intrusions (10 = faibles) », « Corps (10 = sans gêne) ») : une soixantaine de dimensions dans 33 tests. Nouveau thème « Suivi entre les séances » (Débrief express, Mon pouls de la semaine, Pouls du groupe, Ma trame, Préparer ma visio). Exercices ajoutés pour Fatigue (vigueur), Anxiété avant l’échéance (interprétation des sensations), Perfectionnisme (standards élevés), Identité (valeurs, ce que je veux incarner). Repères de lecture (« Lire ce test ») pour 46 tests qui n’en avaient pas, et pour Sommeil (rythme) et Fatigue (vigueur). AUDIT : « dépendance possible » au lieu de « dépendance probable » à partir de 20, comme l’OMS. Textes à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.133 — voir l’espace d’une personne suivie</summary>
          <p>{"Dans le dossier d’un athlète suivi ou d’un coach accompagné (bloc de suivi, à côté de « Copier son lien »), « Voir son espace » ouvre dans un nouvel onglet son espace tel qu’il le voit : à faire maintenant, son mois, son programme, ses documents, l’écran des conditions s’il ne les a pas encore acceptées. C’est un aperçu : rien n’est enregistré sur ton appareil (tout s’efface à la fermeture de l’onglet), rien n’est envoyé (ni acceptation, ni paiement, ni dépôt), et l’ouverture n’est pas comptée comme une visite de sa part. Ses données personnelles (tests faits sur son téléphone, notes, carnets) ne sont pas affichées : l’aperçu montre un appareil vierge. Il faut que son lien soit enregistré sur ton appareil."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.132 — corrections de l’audit des tests</summary>
          <p>{"Les phrases construites avec le vocabulaire du sport sont maintenant contractées correctement : « le reste du match » au lieu de « le reste de le match », « d’un coéquipier » au lieu de « de un coéquipier » (Perfectionnisme, Inventaire de performance mentale, Bilan post-compétition, Bilan des leviers, Décider, Mon style, et les consignes de l’auto-confrontation). « Notre séance » ne tient plus compte de la question écrite facultative dans sa lecture."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.131 — arrêt de travail et retour en entreprise</summary>
          <p>{"Nouveau protocole « Arrêt de travail : traverser l’arrêt et retrouver sa place » (thème « Arrêt de travail et reprise », 6 contacts et un suivi) : accueillir et protéger (couper d’abord en cas d’épuisement), faire de l’arrêt un temps utile, préparer la reprise (doutes, visite de préreprise, rendez-vous de liaison, questions au médecin du travail), préparer le premier jour (phrase choisie pour les questions sur l’absence, personnes à revoir, premier échange avec le responsable), retrouver sa place (ce qui a changé, regard des collègues), tenir ses limites et prévenir la rechute. Le test « Après ma blessure » existe au cabinet : « Après mon arrêt : ma place et mon retour » (la cinquième dimension mesure les limites tenues), avec ses exercices. Nouveau carnet « Mon retour au travail » ; le carnet « Arrêt » sert aussi hors sport. Pas de conseil juridique : conflit avec l’employeur, juriste ou syndicat. Textes à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.130 — protocoles blessure revus, outils partagés</summary>
          <p>{"Quand un protocole se termine (ou sur sa dernière phase), une carte « Suite de l’accompagnement » propose le protocole suivant d’un clic ; les tests déjà passés restent dans le dossier. Blessure 1 propose deux suites : Blessure 2 pour un arrêt de 4 semaines et plus, ou directement Blessure 3 en version allégée (contacts 1, 3 et 5) pour un arrêt court. Moins de tests en Blessure 2 (compétences mentales choisies en séance, SMART en option). Blessure 1 : parents informés pour un mineur, avec l’accord de l’athlète. Blessure 4 : l’échange avec l’entraîneur sur la place devient un critère. Les nouveaux outils servent ailleurs : carnet « Ma place » et exercices de place dans « Place dans le groupe » ; « Un mal pour un bien ? » et planning de la semaine dans « Transition de carrière » ; « Vivre mon arrêt », fiche « Mon arrêt utile » et planning dans « Douleur durable » et « Fatigue et surcharge » ; nouvelle fiche « Ce que cet échec m’a appris » dans « Erreur et rebond ». « Vivre mon arrêt » existe maintenant au cabinet (maladie, opération, arrêt de travail), formulation à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.129 — la blessure en quatre temps</summary>
          <p>{"La blessure se suit maintenant en quatre protocoles (thème « Blessure et reprise ») : « Blessure 1 : le choc » (juste après la blessure, deux contacts), « Blessure 2 : accepter et faire de l’arrêt un temps utile » (acceptation, un mal pour un bien, planning de l’arrêt, imagerie et vidéo, lien au groupe, rééducation), « Blessure 3 : préparer la reprise » (doutes listés puis repris, envie de revenir, peur de la récidive par paliers validés par le kiné, feu vert) et « Blessure 4 : retrouver sa place et rebondir plus fort » (place, concurrence et entraîneur, première compétition, ce que la blessure a appris, objectifs au-delà du niveau d’avant, suivi à 1, 3 et 6 mois). Les suivis déjà commencés en « Blessure 1, 2 ou 3 » peuvent voir leurs contacts décalés. « Vivre mon arrêt de blessure » passe à 24 affirmations (acceptation, temps utile) ; nouveau test « Après ma blessure : ma place et mon rebond » (20 affirmations, 5 dimensions). Carnet « Arrêt » : ce que j’ai fait de ce temps ; nouveau carnet « Ma place ». Deux fiches pour les athlètes suivis : « Mon arrêt utile » et « Ce que la blessure m’a appris ». Le parcours « Blessure » suit les quatre temps. Trames À TESTER, à ajuster à l’usage."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.128 — protocole en autonomie (étape 1)</summary>
          <p>{"Dans le dossier d’une personne suivie (bloc « Suivi à distance »), « Protocole en autonomie » transforme un protocole en suite d’étapes : un questionnaire (choisi parmi ceux de l’espace suivi), les carnets du protocole, le message « entre deux séances », un délai en jours et un mode : « automatique » (l’étape suivante s’ouvre seule après la réponse et le délai, même si ton appli est fermée) ou « après mon retour » (tu lis, tu déposes ton retour, puis « Débloquer l’étape suivante »). Par défaut, la première et la dernière étape attendent ton retour. Après chaque questionnaire, la personne reçoit un retour court rédigé à partir de l’analyse de l’appli (appuis, point d’attention, piste, question), jamais de note brute ni d’alerte. Toute alerte met le programme en pause et remonte en tête de l’accueil ; une réponse qui attend ton retour aussi. Pause, reprise et arrêt depuis le dossier. Les questionnaires Procrastination, Organisation et Estime de soi sont ajoutés à l’espace suivi. À roder avant d’ouvrir la formule à tous (étape 2 : prix, e-mails, conditions)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.127 — case « Étudiant » dans le dossier</summary>
          <p>{"Une case « Étudiant » se coche dans le dossier (informations facultatives du profilage, ou bloc d’identité côté tests), pour un athlète comme pour un client du cabinet. Elle fait remonter en tête : le parcours « Étudiant : méthode et équilibre » (Procrastination, Organisation, Sommeil, Perfectionnisme, puis pour un sportif Équilibre de vie et Place du sport dans mon identité pour le double projet, enfin Anxiété avant l’échéance à l’approche des examens), un groupe « Pour un étudiant » dans les protocoles (Étudiant 5 semaines, Concentration et efficacité, Examen, Organisation, Habitudes, Rebond après l’erreur) et dans les carnets (Concentration au travail, Journal des apprentissages, Blocs de travail, Démarrer une tâche). Rien n’est retiré des autres listes."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.126 — concentration et efficacité dans les études</summary>
          <p>{"Nouveau protocole « Concentration et efficacité dans les études » (5 séances, distinct de celui du sport) : mesurer sa concentration réelle, aménager l’environnement et revenir vite, apprendre efficacement (se tester au lieu de relire, étaler ses révisions, alterner, expliquer à voix haute ; niveau Solide d’après une grande revue de la recherche), énergie et rythme, bilan ; garde-fou vers le repérage TDAH si les difficultés sont anciennes et généralisées. Nouveau carnet « Concentration au travail », à remplir après un bloc : durée tenue, décrochages, méthode, téléphone, avancée ressentie, et « ce que je retiens sans regarder mes notes » ; il compare l’avancée téléphone hors de portée ou à portée. Les méthodes d’apprentissage sont ajoutées aux protocoles « Étudiant 5 semaines » et « Examen »."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.125 — accompagnement des étudiants</summary>
          <p>{"Tiré de ton dossier « boîte à outils de l’étudiant », reformulé par l’appli et sans reprendre les livres ; les niveaux de preuve sont affichés. Nouveau protocole « Étudiant : installer sa méthode de travail en 5 semaines » (un outil par semaine : commencer petit, un bloc de concentration par jour, venir à bout des gros travaux, rebondir après une mauvaise note, oral et groupe, puis bilan). Nouveau test « Procrastination » (20 affirmations, 5 dimensions, lectures qui séparent l’évitement émotionnel du manque de méthode), dans « Bilans généraux ». Nouveau carnet « Journal des apprentissages » : après chaque épreuve, quatre questions, un constat sur la méthode au lieu d’un jugement sur soi, et une leçon à relire avant la session suivante. Protocoles enrichis : Examen (pics d’énergie, rituels d’entrée et de fin de journée, découpage, analyse après l’épreuve), Organisation (audit de trois jours), Habitudes (« après X, je fais Y », deux minutes, jamais deux manques de suite), Rebond après l’erreur, Communication (retour en groupe, trois questions avant un oral). Le Journal de compétition apparaît aussi dans le groupe « Sport et performance » des carnets."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.124 — veille de décembre : nouveaux tests et dimensions</summary>
          <p>{"Tout ce que tu as validé après la veille de décembre. Trois nouveaux tests : « Tension psychologique de l’athlète » (APSQ, 10 affirmations sur 4 semaines, total de 10 à 50, repère à 17, 23 pour les non-élites, alertes sur les questions 9 et 10), « Ténacité mentale (MTQ10) » (10 affirmations, total et moyenne, repères adolescents) et « Force mentale brève (BMSS) » (6 affirmations, faire face à l’échec et aux obstacles, outil récent). Traductions de travail à valider. Tests enrichis : Profil des habiletés (« Accepter et agir », 5 affirmations, 88 dans la version complète), Anxiété avant l’échéance (« Lutte contre ses pensées »), Check-up (récupération et place du plaisir), Force mentale (esprit d’équipe, écoute, rebond, initiative), Sommeil (« Rythme et déplacements » et deux questions à voir avec un médecin), Relation avec l’entraîneur et Ma relation avec mes athlètes (« Engagement dans la relation »), Cohésion (« Liens en dehors du jeu »), pouls de la semaine et du groupe (douleur ou gêne, alerte à 4 ou 5), Après la séance (trois notes de 0 à 10 sur la séance, suivies d’une séance à l’autre). Nouveau test « Notre séance » dans l’espace Mentorat. Moteurs de motivation recentré sur les besoins, épuisement au travail réservé au cabinet et aux coachs, Humeur et bien-être retiré au profit du PHQ-9, du WHO-5 et du GAD-7 (les anciennes passations restent lisibles). Quiet eye : regard stable au putting, sans durée cible, niveau Plausible. Fiche « Accueillir ma nervosité » à envoyer à l’athlète suivi, citée au contact 2 de l’anxiété de performance et à J-21 du programme de compétition. Tabac : carnet « Envies de fumer », substitut nicotinique à voir avec le médecin, suivi à 3 et 6 mois avec Fagerström et la question de la bouffée. Imagerie : quand l’athlète suivi coche « Je l’ai fait », il note la netteté et le contrôle de l’image, et tu vois leur évolution dans son dossier (renvoie les exercices d’imagerie déjà envoyés pour en profiter)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.123 — graphique d’évolution du Journal de compétition</summary>
          <p>{"Dans l’onglet du Journal de compétition, une carte « Évolution » (ta vue, jamais montrée à l’athlète) trace les 20 derniers retours. Un premier graphique suit la performance, la confiance avant, le stress avant et la satisfaction (de 0 à 10, couleurs et traits différents) ; un point plein marque un match ou une compétition, un point creux un entraînement. Un second graphique suit une statistique du sport au choix, par exemple les points ou les rebonds. Dès trois retours de chaque côté, deux hypothèses à vérifier s’affichent : la performance selon la confiance avant, puis selon le stress avant (seuil 7)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.122 — Journal de compétition</summary>
          <p>{"Nouveau carnet « Journal de compétition » : un retour par semaine sur le match, la compétition ou le tournoi (ou un entraînement marquant). Il contient le type, l’adversaire ou l’épreuve, l’enjeu, le résultat, le rôle et une note de performance. Les statistiques du sport choisi sont toutes facultatives, avec les champs que tu as validés pour les 11 sports et deux statistiques libres pour « Autre sport ». Les ressentis se donnent avant (énergie, confiance, stress, préparation), pendant (moment fort, moment difficile, émotion) et après (satisfaction, ce que j’ai bien fait, ce que je changerais). Il s’envoie par lien à tout athlète, et chaque nouvel athlète suivi le reçoit d’office dans « À faire maintenant » ; pour un athlète suivi existant, ajoute-le depuis son dossier. Le lien d’un carnet reste valable 30 jours : renvoie-le chaque mois. Les retours s’affichent dans l’onglet du carnet, avec les moyennes récentes, et se copient pour tes skills."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.121 — perfectionnisme enrichi, cahier dans le brouillon IA, page allongeable</summary>
          <p>{"Perfectionnisme : 4 affirmations « Standards élevés » ajoutées (24 au total, tirées de ton repérage, versions sport et générique), et la grille de profils standards × préoccupations : adaptatif, inadapté, peur de l’erreur sans standards, peu perfectionniste. S’y ajoutent les lectures par dimension haute (sport ou hors sport), les questions à explorer en entretien et les liens avec le profil de personnalité et les moteurs de motivation. Les anciennes passations restent lisibles, sans profil tant que les 4 nouvelles affirmations n’ont pas de réponse. Cahier : « Allonger la page » ajoute une demi-page (jusqu’à trois pages de haut), et le texte lu des pages de la séance part avec le brouillon IA de la clôture, marqué comme notes du praticien à prendre comme points importants."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.120 — anonymisation renforcée</summary>
          <p>{"Masquage étendu de tout ce qui part vers l’IA et des copies pour tes skills : en plus du nom de la personne, de l’entraîneur ou de l’enfant, des e-mails et des numéros, sont maintenant retirés les noms de tous tes autres dossiers, l’équipe ou le groupe, et les « autres noms à masquer » que tu saisis dans le dossier (proches, coéquipiers, club, ville ; « Mérignac = [ville] » pour choisir le remplacement). Avant chaque envoi à Gemini ou Claude, un aperçu montre exactement le texte qui part, déjà masqué, et tu peux le corriger ou annuler. Dans Réglages, rubrique « Confidentialité » : « Exports anonymes » anonymise les documents HTML et PDF, les impressions et les noms de fichiers (photo retirée) ; une pastille violette le rappelle tant qu’il est actif. Les images et vidéos (pages manuscrites du cahier, vidéo de terrain) ne peuvent pas être masquées : l’appli te prévient."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.119 — cahier : pages de suite, pages qui suivent la séance</summary>
          <p>{"« + Page » ajoute à la séance une page qui prolonge la précédente (affichée « p. 2/3 » dans la liste) ; « + Note » crée une note libre. La lecture de l’écriture (IA), les exports PNG et HTML et le texte lu portent sur toutes les pages de la même séance ensemble. Quand tu réaffectes une séance à un autre dossier, ses pages de cahier la suivent ; quand tu la supprimes, elles sont supprimées avec elle (la confirmation le dit)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.118 — un cahier par dossier</summary>
          <p>{"Le cahier est maintenant unique par dossier : une page par séance, datée, plus des notes libres (« + Note ») hors séance. Depuis « En séance » ou la clôture, « Cahier » ouvre la page de la séance en cours (créée au premier appel). Depuis l’écran Séance, la ligne « Cahier » de la liste d’outils ouvre le cahier sur sa dernière page. Une liste déroulante permet de sauter à une date, et « Supprimer la page » l’enlève. La lecture de l’écriture (IA) et les exports PNG ou HTML portent sur la page affichée seulement. Un cahier créé avec la 5.12.115 à 5.12.117 n’est pas repris (aucun n’existait)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.117 — cahier : rejet de la paume</summary>
          <p>{"Dans le cahier à stylet, dès que le stylet est détecté (au contact ou en survol), les contacts de la main sont ignorés pendant 2 secondes : plus de traits ni de défilement parasites quand la paume repose sur l’écran. Un contact large ou un second doigt est aussi ignoré. Le doigt seul fait toujours défiler la page quand le stylet est rangé."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.116 — cahier : menus couleur et épaisseur</summary>
          <p>{"Dans le cahier à stylet, la couleur et l’épaisseur sont des menus déroulants. 13 couleurs au choix (noir, gris, bleus, turquoise, verts, jaune, orange, rouge, rose, violet, marron) et 8 épaisseurs."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.115 — cahier à stylet en séance</summary>
          <p>{"Un bouton « Cahier » apparaît en bas de l’écran « En séance » et à la clôture : pages quadrillées où tu écris au stylet (le doigt fait défiler la page, sauf si tu coches « Doigt aussi »). Stylo, gomme, trois couleurs, épaisseur, annuler, plusieurs pages. La pression du stylet change l’épaisseur du trait, donc un trait forcé se voit. Le cahier est rangé avec la séance, réservé à toi, inclus dans les sauvegardes. « Images (PNG) » et « Document (HTML) » servent à joindre les pages à ton skill d’analyse de séance. Avec une clé Gemini, « Lire l’écriture (IA) » transcrit les pages (en signalant souligné, entouré, trait appuyé) : le texte est modifiable et copiable. Un nom écrit à la main ne peut pas être masqué avant l’envoi : une confirmation s’affiche."}</p>
        </details>
        <details className="card tm-help">
          <summary>Retrouver un dossier, une passation et les réponses reçues</summary>
          <p>Après avoir supprimé un dossier ou une passation, utilise « Restaurer » dans la liste correspondante. Seule la dernière suppression de chaque type reste récupérable, pendant sept jours sur cet appareil. Si une suppression plus récente arrive d’un autre appareil, l’ancienne copie ne peut pas la remplacer ; utilise alors une sauvegarde adaptée.</p>
          <p>Dans la boîte de réception, « Relever maintenant » distingue une vérification complète d’un échec ou d’une relève partielle. Après un échec, vérifie ta connexion puis relance la relève ; les réponses déjà reçues sont conservées.</p>
          <p>Pour un import de dossier portant le même nom, choisis explicitement de mettre à jour le dossier existant, de créer un dossier séparé ou d’annuler. Échap et « Annuler l’import » ne changent pas les données.</p>
        </details>
        <details className="card tm-help">
          <summary>Retrouver ses tests et vérifier ses sauvegardes</summary>
          <p>La recherche des tests accepte les mots avec ou sans accents. Dans le catalogue, ajoute les tests fréquents aux favoris ; ils apparaissent avec les tests récemment ouverts. Sur l’accueil, les retests urgents passent avant les brouillons et les options d’un rappel permettent de le reporter de sept jours ou de ne plus l’afficher.</p>
          <p>Dans Réglages, « Mes données » distingue l’enregistrement sur cet appareil de la dernière sauvegarde complète confirmée et de sa destination connue. Une copie locale ne permet pas de récupérer les données après la perte de l’appareil : conserve un fichier de sauvegarde et son mot de passe.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.15 — Onze protocoles de plus</summary>
          <p>Le menu Protocoles passe de cinq à seize. Nouveaux : anxiété de performance et préparation de compétition, confiance et rapport à l’erreur, colère et frustration, fatigue et surcharge, souvenir marquant ou trauma (EMDR / DSA), panique et anxiété sociale, deuil et séparation, transition de carrière, douleur durable, alcool et cannabis, accompagnement d’un coach. Chacun a ses phases, ses tests, ses outils, ses critères, ses écarts avec tes habitudes et ses sources étiquetées Solide / Plausible / À tester. Trames de départ à valider, tu les suis, modifies ou écartes.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.14 — Outils pour les coachs accompagnés</summary>
          <p>Nouveau test « Colère et frustration en jeu », exercices ajoutés à huit tests qui n’en avaient pas, deux fiches (colère d’un athlète, statut et temps de jeu), deux parcours (colère, place dans le groupe). La boîte à outils des fiches est maintenant aussi ouverte aux coachs accompagnés coachs mentaux, sauf les fiches propres au coach sportif (mi-temps, conflit).</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.13 — Six problématiques de plus dans la trame</summary>
          <p>La trame des coachs accompagnés passe à dix-sept problématiques pour les séances 4 et 5 : concentration et distractions, erreur et rebond, préparation de compétition, émotions de jeu, place dans le groupe, transition (changement de club, fin de carrière, catégorie).</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.11 — Pendant l’arrêt de blessure</summary>
          <p>Trois outils pour accompagner un athlète blessé : le test « Vivre mon arrêt de blessure » (à refaire toutes les deux à quatre semaines), le carnet « Arrêt » hebdomadaire, et une fiche « Accompagner un athlète blessé » dans la boîte à outils des coachs accompagnés.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.10 — Carnet de reprise</summary>
          <p>Un carnet « Reprise » rejoint les Carnets de suivi : après chaque séance de rééducation ou d’entraînement, palier validé par le kiné, douleur, confiance et peur de se blesser à nouveau. Il est proposé dans le protocole de blessure.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.09 — Protocole de blessure</summary>
          <p>Un protocole standard « Blessure : de l’arrêt à la reprise » rejoint l’outil Protocoles : accueillir, tenir la rééducation, préparer la reprise et la peur de la récidive, reprendre par paliers, puis suivre à 1, 3 et 6 mois. Le kiné ou le médecin décide de la reprise.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.08 — Mot-clé en respirant</summary>
          <p>Dans la respiration guidée, le rythme « Respiration d’ancre » affiche le mot-clé de la personne à chaque expiration. Elle le tape avant de commencer ; le lien envoyé à une personne lui permet de saisir le sien.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.07 — Si… alors, respiration d’ancre</summary>
          <p>« Mon ancre » demande maintenant un plan « si… alors… ». Un rythme « Respiration d’ancre » (trois respirations, 1 minute) est ajouté à la respiration guidée. La boîte à outils payante a une huitième fiche, « Plan si… alors… avec mon athlète ».</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.06 — Ancre PNL</summary>
          <p>« Mon ancre », la fiche de la boîte à outils et la trame pour les coachs proposent une variante d’ancrage d’un état ressource (PNL), avec un souvenir positif seulement et un test de l’ancre noté sur 10. Niveau « À tester ».</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.05 — Mon ancre</summary>
          <p>Un test « Mon ancre » pour tes athlètes et tes clients : moment visé, mot-clé, geste et respiration choisis par la personne, puis l’effet noté de 0 à 10 à froid, en situation facile et en situation réelle. Chaque essai est une passation du dossier : tu suis l’évolution d’une séance à l’autre.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.04 — Ancre dans la trame</summary>
          <p>La trame des coachs accompagnés propose une dixième problématique pour les séances 4 et 5 : « Retrouver vite un état utile (ancre) ».</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.03 — Ancre dans la boîte à outils payante</summary>
          <p>La fiche « Poser une ancre avec mon athlète » rejoint la boîte à outils de l’offre coach sportif (version équipe et version individuelle). Tu l’actives pour un coach accompagné avec « Débloquer des outils ».</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.02 — Ancre avec le coaché</summary>
          <p>Un nouvel outil pour les coachs accompagnés, « Poser une ancre avec mon coaché » : le coach note le moment visé, le mot-clé, le geste et la respiration choisis par le coaché, l’entraînement et l’ajustement. Tu l’actives dans « Choisir les tests » de chaque coach accompagné.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.01 — Chercher un protocole</summary>
          <p>La liste des protocoles est rangée par thème, avec un champ de recherche. Les deux protocoles d’arrêt du tabac sont regroupés.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 3.00 — Protocole standard du tabac</summary>
          <p>Un second protocole d’arrêt du tabac, « protocole standard », est construit à partir des données publiées : évaluation et motivation, préparation du jour J, première semaine, prévention de la rechute, suivi à dates fixes. Il indique où il s’écarte de tes habitudes et sur quelles sources (avec leur niveau de preuve) il repose. Ton protocole d’origine reste disponible sous « approche de Darius ».</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 2.98 — Fagerström à ta grille</summary>
          <p>Le test de Fagerström utilise ta grille (pas de dépendance physique, faible, moyenne, forte) avec la conduite à tenir par palier, l’indice court sur 6, les points à retenir des réponses et la limite du test.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 2.97 — Fiches de séance du tabac</summary>
          <p>Chaque phase du protocole « Arrêt du tabac » affiche maintenant la fiche de ta séance : durée, ce qu’il faut reprendre, obtenir et observer, le déroulé minuté, ce qui est demandé entre les séances, ce que tu fais de ton côté et la conduite si la séance bascule.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 2.96 — Protocole d’arrêt du tabac</summary>
          <p>Le protocole « Arrêt du tabac » suit désormais ton tableau de bord : séance 0 (préparer), 1 (réduire), 2 (rituels), 3 (arrêt), 4 (identité de non-fumeur et périodes à risque), puis suivi à 6 et 12 mois. Chaque phase indique aussi ce que tu as à faire de ton côté (messages de soutien), et le protocole garde les points de vigilance et la conduite à tenir si la personne fume.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 2.95 — Protocoles</summary>
          <p>« Protocoles » (Plus et centre de séance) guide une suite de phases pour un client : arrêt du tabac, TCC-I et phobie pour commencer. Chaque phase propose son objectif, ses tests, ses outils (Arrêt et addictions, Carnets, Imagerie, EMDR, Exposition), le travail entre les séances et des critères. Le nombre de séances est modulable : tu peux refaire une phase, et l’appli te prévient, sans te bloquer, si le minimum de séances ou l’écart conseillé n’est pas atteint. « Ma préparation » affiche le protocole en cours. Trames de départ à valider.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 2.94 — TCC-I</summary>
          <p>Dans Carnets de suivi, l’onglet « TCC-I » propose, à partir du carnet de sommeil : les questions préalables (contre-indications à la restriction), une fenêtre de sommeil calculée, l’ajustement hebdomadaire selon l’efficacité, et trois fiches à copier (contrôle du stimulus, hygiène du sommeil, volet cognitif). Au moins cinq nuits de carnet sont nécessaires. Les décisions restent les tiennes ; trame de départ à tester.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 2.93 — Situations de cabinet</summary>
          <p>Six nouvelles fiches de repérage pour le cabinet (thème « Situations de vie et de santé ») : anxiété (panique, inquiétude, regard des autres), obsessions et rituels, deuil et séparation, changement de vie, relation de couple ou de famille, douleur durable. Sept parcours les regroupent avec les tests existants. « Carnets de suivi » (Plus et centre de séance) propose sept carnets : sommeil avec efficacité calculée, inquiétude, rituels, deuil, douleur, échanges, changement. Imagerie gagne « Poser l’inquiétude » et « Retrouver le lien » ; EMDR un exercice sur le deuil et un sur la première crise de panique. Les alertes de sécurité (idées de mort, violences, contrôle) sont réservées au praticien. Trames de départ à relire, sans diagnostic ; les données restent dans le dossier.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 2.92 — Arrêt et addictions</summary>
          <p>Dans Plus et dans le centre de séance, « Arrêt et addictions » suit un arrêt ou une réduction (tabac, alcool, cannabis, écrans, jeux) : cible et jours depuis l’arrêt, consommation du jour, séances du protocole, balance décisionnelle avec importance et confiance, carnet d’envies, plan de prévention de la rechute et numéros d’orientation. Nouveaux tests « Rapport à une habitude » et CAST (cannabis), thème « Addictions et habitudes », parcours « Arrêt et addictions » pour les clients du cabinet. Imagerie gagne « Surfer sur l’envie » et « Me voir tenir dans une situation à risque » ; EMDR deux exercices à tester. Trames de départ, sans diagnostic ni conseil médicamenteux ; les données restent dans le dossier.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 2.91 — Peur et phobie</summary>
          <p>Nouveau test « Repérage d’une peur ou d’une phobie » (thème Émotions) et parcours « Peur ». Dans Plus et dans le centre de séance, « Exposition (peurs) » permet de bâtir la hiérarchie des situations redoutées, de conduire une séance d’exposition guidée (prédiction, chrono, relevés de peur, ce qui a été appris) et de suivre les séances et les exercices à la maison. Imagerie gagne l’exposition imaginée et la tension appliquée ; EMDR un exercice « phobie » à tester. Trames de départ, niveaux Plausible ou À tester, sans diagnostic ; les données restent dans le dossier.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 2.90 — Exercices Senseï</summary>
          <p>Dans Plus (et dans le centre de séance), « Exercices Senseï » liste les 97 outils du livre. Cherche un exercice, copie son lien et envoie-le : la personne l’ouvre dans Senseï et le fait sur son téléphone. Ses réponses restent chez elle, rien n’est enregistré ici.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 2.70 — Un design commun, pensé pour la tablette</summary>
          <p>Les espaces Athlètes, Cabinet, Accompagnement, Entreprise et les portails personnels partagent désormais une présentation plus claire : titres lisibles, boutons bleus pour les actions principales, listes regroupées et champs confortables au doigt.</p>
          <p>Sur tablette en paysage, la navigation de l’accueil permet de rejoindre directement un espace. En portrait, utilise le menu Espaces de l’en-tête. Le bouton Pages permet toujours de replier la navigation d’un dossier.</p>
          <p>Dans Entreprise, chaque accompagnement présente sa progression et sa prochaine étape. Préparer la suite ouvre l’atelier suivant ; Ouvrir donne accès à la mission et Autres actions aux commandes complémentaires.</p>
          <p>Les données et les brouillons restent sur cet appareil. La présentation s’adapte au mode sombre, ou se règle dans Réglages (Apparence : automatique, clair, sombre) ; les outils guidés conservent leur écran immersif. Pense à sauvegarder tes dossiers depuis Réglages et sauvegarde.</p>
        </details>
        <details className="card tm-help">
          <summary>{"Espaces, outils de coaching et accès"}</summary>
          <p>
            {
              "Les dossiers sont rangés dans Athlètes, Cabinet et Accompagnement ; les missions disposent de l’espace Animation en entreprise. Dans Plus, « Outils de coaching » regroupe les outils disponibles pour l’espace actif."
            }
          </p>
          <p>
            {
              "Les personnes accompagnées et les coachs accompagnés utilisent leur lien personnel. La page séparée « Administration des accès », accessible depuis Coachs accompagnés, permet de créer, modifier, suspendre et supprimer les accès avec le secret administrateur. Déconnecte-toi après utilisation. La gestion des paiements, du suivi mensuel et des retours reste disponible dans Coachs accompagnés. Dans la fiche d’un coach accompagné, « Documents du coach accompagné » permet de déposer sa trame d’accompagnement et jusqu’à 20 retours de problématique en HTML (500 Ko maximum chacun) ; ils sont chiffrés avant l’envoi et le coach accompagné les consulte dans « Mes documents ». Au niveau complet (essai compris), le coach accompagné dispose aussi de la respiration guidée dans sa page."
            }
          </p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.54 — athlètes du coach accompagné"}</summary>
          <p>{"Un coach accompagné en niveau complet peut créer des athlètes (repère et sport, jamais le nom) et leur envoyer un test par lien. La réponse, chiffrée, arrive directement sur sa page et crée la passation. Les outils cliniques ne sont jamais proposés."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.64 — Cadre et limites du coach sportif"}</summary>
          <p>{"Le parcours coach sportif a une nouvelle étape, « Cadre et limites » : cadre posé, protection des athlètes (surtout mineurs), limites du rôle, frontières, parents et club. Les alertes sont pour toi seul (danger laissé passer, ne sait pas qui alerter, 119). Questionnaire propre à l'appli, à relire ; ce n'est ni un contrôle déontologique ni un avis juridique."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.65 — parcours coach sportif complété"}</summary>
          <p>{"Trois questionnaires sans note ouvrent, rythment et ferment le parcours coach sportif : début de parcours, débrief après un match ou une séance, bilan de fin de parcours. La lecture se fait sur les réponses écrites et en séance."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.66 — groupe et boîte à outils du coach sportif"}</summary>
          <p>{"Nouveau questionnaire « Mon groupe : climat, rôles et tensions » dans le parcours coach sportif, et trois fiches de plus dans sa boîte à outils : confiance du groupe, motivation sans pression, discours d'avant-match."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.67 — coach sportif : efficacité et compléments"}</summary>
          <p>{"Nouveau questionnaire « Mon efficacité d'entraîneur » (technique, stratégie, motivation, caractère). « Mon groupe » gagne une dimension climat de progrès ou de rivalité, « Soutien à l'autonomie » quatre questions sur le contrôle (avec une alerte pour toi sur l'intimidation) et « Charge et récupération » quatre questions sur les tensions avec le club."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.69 — coach sportif : les parents"}</summary>
          <p>{"Nouveau questionnaire « Mes relations avec les parents » (cadre et communication, attentes et pression, bord du terrain, partenariat, avec une alerte pour toi si le coach craint pour sa sécurité) et deux fiches : réunion de début de saison avec les parents, répondre à un parent qui conteste."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.70 — sources du coach sportif"}</summary>
          <p>{"La page Sources (profilage) liste maintenant les références qui appuient les concepts des questionnaires du coach sportif. Les questionnaires restent écrits par l'appli, donc À tester."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.71 — liste des tests du coach accompagné"}</summary>
          <p>{"Dans la liste des tests, la description est repliée (« Voir le détail ») et les boutons sont alignés en bas des cartes."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.72 — parcours coach sportif rangé en cinq blocs"}</summary>
          <p>{"Les 14 questionnaires du coach sportif sont rangés en cinq blocs repliés (Bien démarrer, Moi comme coach, Ma pratique avec les athlètes, Mes relations et la pression, Faire le point) : on n'ouvre que celui dont on a besoin."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.73 — groupes d'athlètes pour le coach sportif"}</summary>
          <p>{"Le coach sportif crée un groupe (une équipe, ou l'ensemble de ses élèves) et envoie un lien anonyme pour « Relation avec mon entraîneur » (et « Cohésion d'équipe » pour les sports collectifs). Les athlètes ne donnent pas leur nom ; le coach ne voit que des moyennes, à partir de 3 réponses, avec l'écart par rapport à son propre regard. Ces réponses restent sur son appareil et ne te sont pas transmises."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.74 — parcours guidé du coach sportif"}</summary>
          <p>{"En tête du parcours, une carte « Ta prochaine étape » avec une barre d'avancement. Le coach commence par « Mon point de départ » (10 affirmations, 3 minutes) qui repère ses 3 priorités ; les étapes suivantes s'ordonnent d'après ce repérage. Tous les questionnaires restent accessibles."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.75 — portrait de coach et plan sur 6 semaines"}</summary>
          <p>{"Une page « Mon portrait et mon plan » pour le coach sportif : ses points d'appui, ses priorités (d'après ses questionnaires terminés) et un plan sur 6 semaines avec un exercice par semaine, deux semaines par priorité, cases « Fait ». Calculé sur son appareil, sans IA, et non transmis à l'accompagnant."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.76 — suivi du plan du coach sportif"}</summary>
          <p>{"Dans « Mon portrait et mon plan » : un point de contrôle de 2 minutes après chaque semaine faite (pratique, énergie, une remarque), un fichier .ics de rappels pour l'agenda (une semaine par rappel, plus le retest), et à partir de la semaine 7 un retest des questionnaires prioritaires avec le tableau avant / maintenant. Tout reste sur l'appareil du coach."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.77 — cycles de saison du coach sportif"}</summary>
          <p>{"Après son plan, le coach peut clore le cycle : son portrait est archivé dans un historique de saison (tableau par thème, évolution d'un cycle à l'autre) et le parcours repart avec un nouveau point de départ, plus court. Trois temps forts par saison (avant-saison, mi-saison, fin de saison) avec rappel .ics annuel."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.78 — retours trimestriels des athlètes"}</summary>
          <p>{"Chaque lien envoyé à un groupe forme un « retour ». Le coach voit les moyennes du dernier retour (3 réponses minimum) et, dès le deuxième, un tableau d'évolution d'un retour à l'autre. Chaque groupe affiche la date du dernier retour, un conseil tous les 3 mois et un rappel .ics trimestriel."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.79 — débrief express du coach sportif"}</summary>
          <p>{"Six affirmations en 2 minutes après un match ou une séance (« Débrief express », ajouté sans remplacer le débrief écrit). La tuile « Mes débriefs » affiche l'historique des 12 derniers (moi, athlètes, séance) et une tendance dès 3 débriefs (écart sous 0,5 point = bruit). Formulation propre à l'appli, à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.80 — le point du mois"}</summary>
          <p>{"Le coach sportif voit chaque mois une fiche courte (titre, durée, étapes) et la coche quand elle est faite. Le contenu est une liste dans le contrôleur du coach (CS_MOIS) : une entrée par mois, à écrire depuis ta veille. Les trois mois fournis sont des exemples à remplacer."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.81 — pouls du groupe, athlète seul, objectif SMART"}</summary>
          <p>{"Dans « Mes groupes d'athlètes » : un nouveau test « Pouls du groupe » (5 affirmations, 1 minute) avec des conseils « Quoi faire » par règles, liés aux fiches de la boîte à outils. Un groupe peut être un seul athlète (sport individuel) : lien sans anonymat, réponses visibles dès la première, et l'objectif SMART disponible pour lui. Textes à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.82 — six fiches rapides pour le coach sportif"}</summary>
          <p>{"Boîte à outils : respirer avant l'effort, phrase de reprise après une erreur, objectif de séance en une phrase, fin de séance en trois mots, un athlète qui lâche, retour au calme après un match difficile. Versions équipe et athlète seul, trames de départ à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.83 — quatre tests pour l'athlète seul"}</summary>
          <p>{"Pour un coach sportif avec un athlète seul : préparation à la compétition, bilan de post-compétition, anxiété avant l'échéance, sommeil et récupération, par lien. Le coach lit les réponses écrites et les points bas ; les alertes du praticien ne lui sont jamais montrées."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.84 — équipe avec noms"}</summary>
          <p>{"Un groupe peut être « Équipe, avec le nom de chaque athlète » : chaque athlète donne son nom, le coach voit les réponses athlète par athlète (pouls, SMART, préparation, post-compétition, anxiété, sommeil), les notes sous 4 en gras. Réponses sur l'appareil du coach, accord des athlètes ou des parents coché avant l'envoi. Les tests sur la relation avec le coach restent anonymes."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.85 — groupes d'athlètes pour les coachs mentaux"}</summary>
          <p>{"Dans Coachs accompagnés, chaque coach mental a un bouton « Ouvrir les groupes d'athlètes » (éteint par défaut). Une fois ouvert, il retrouve le module du coach sportif : pouls, SMART, tests d'athlète seul, relation avec le coach et cohésion, en groupe anonyme, avec noms ou athlète seul."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.86 — groupes d'athlètes ouverts par défaut aux coachs mentaux"}</summary>
          <p>{"Les groupes d'athlètes sont ouverts à tous les coachs mentaux accompagnés. Le bouton de la page Coachs accompagnés permet de les retirer pour un coach précis."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.87 — fiches et point du mois pour les coachs mentaux"}</summary>
          <p>{"Les 13 fiches ajoutées pour le coach sportif (dont réunion parents et parent qui conteste) sont aussi servies aux coachs mentaux, réglables par coach accompagné dans « Choisir les tests ». Les coachs mentaux ont aussi « Le point du mois », avec leurs propres exemples (cadre de la première séance, ce que je ne dis pas, rituel de clôture), à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.88 — débrief express de séance pour les coachs mentaux"}</summary>
          <p>{"Les coachs mentaux accompagnés ont une tuile « Mes débriefs de séance » : six affirmations en 2 minutes après chaque séance (cadre, présence, place laissée à la personne, outil, suite) et une tendance dès 3 débriefs. Textes à relire. Le portrait et le plan restent à concevoir."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.89 — « Ma pratique de coach » pour l'autonomie des coachs mentaux"}</summary>
          <p>{"Bouton « Ouvrir « Ma pratique de coach » » dans Coachs accompagnés (éteint par défaut) : le coach fait lui-même ses questionnaires de pratique (identité, légitimité, compétences, alliance, cadre, usure, style, réactions, projet), puis lit son portrait et son plan de 6 semaines, comme le coach sportif. Les alertes sont remplacées par un message d'orientation. À utiliser quand tu juges qu'il peut avancer seul."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.90 — réglages des groupes pour tous les coachs"}</summary>
          <p>{"Le bouton « Groupes d'athlètes » existe aussi pour les coachs sportifs, et « Choisir les tests » règle maintenant aussi les tests disponibles dans les groupes (pouls, SMART, préparation, post-compétition, anxiété, sommeil, relation avec le coach, cohésion). Contrôlé côté serveur."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.91 — suivi de l'athlète suivi (étape 1)"}</summary>
          <p>{"L'athlète suivi a maintenant une « prochaine étape » guidée (Check-up puis les tests que tu as débloqués), « Mon suivi » (pouls de la semaine et débrief express, avec tendance), « Mon portrait et mon plan » (plan de 6 semaines, rappels d'agenda, retest, cycles de saison) et « Le point du mois ». Ses réponses te parviennent chiffrées comme avant. Textes à relire. Étape 2 : boîte à outils personnelle et trame ; étape 3 : ta vue de suivi."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.71 — « lu » ne se perd plus</summary>
          <p>{"Une réponse que tu as déjà ouverte ou analysée ne repasse plus « à lire » dans la boîte de réception : quand deux copies d’un dossier se fusionnent (autre appareil, sauvegarde ou import), l’information « lu » est gardée au lieu d’être perdue. Elle ne repasse « à lire » que si de nouvelles réponses arrivent."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.70 — boîte de réception corrigée</summary>
          <p>{"Une équipe ou un carnet envoyé par lien qui a reçu des réponses non lues compte maintenant « à lire » même si le lien est encore ouvert (avant, ces réponses restaient « en attente » jusqu’à l’expiration du lien, puis apparaissaient d’un coup). Et quand de nouvelles réponses arrivent après une lecture, la boîte les signale de nouveau."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.114 — dossiers et questionnaires</summary>
          <p>Choisis qui tu accompagnes dès la création du premier dossier. Dans Tests, cherche par nom ou pars d’une difficulté. Dans Documents, retrouve la fiche à remettre et les documents pour ta séance. Les envois collectifs indiquent les personnes à vérifier.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.113 — plus de rafraîchissement en tirant vers le bas</summary>
          <p>{"Sur téléphone et tablette, tirer la page vers le bas quand on est déjà en haut ne recharge plus l’appli : plus de perte de saisie par un geste involontaire. Pour mettre à jour l’appli, utilise le bandeau de mise à jour."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.112 — Copier pour Claude, Mes habitudes</summary>
          <p>{"Dans le Conseiller, « Copier pour Claude » copie le même texte que l’appel IA (accord de la personne exigé, aucun nom) : tu le colles dans ton abonnement Claude, puis tu colles sa réponse dans « Réponse de Claude » ; elle est contrôlée comme celle de l’API (un identifiant hors catalogue la fait rejeter). Aucune clé ni appel payant. Nouvel écran « Mes habitudes » (liste des tests) : miroir de ton journal de choix, sans IA, rien d’envoyé."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.111 — fiches du catalogue</summary>
          <p>{"Chaque protocole, test et carnet a maintenant une fiche (indications, contre-indications, prérequis, suites, dimensions mesurées, durée), préremplie d’après le contenu de l’appli. Écran « Fiches du catalogue » (liste des tests, ou réglages du Conseiller) : tu corriges, tu complètes, tu coches « validée ». Le Conseiller affiche les contre-indications dans « À vérifier », signale les prérequis manquants, repère deux tests qui mesurent des dimensions proches, et marque les fiches non validées. Le réglage « Ne proposer que les fiches validées » écarte les autres. Les validations sont gardées avec les sauvegardes."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.110 — le Conseiller</summary>
          <p>{"Un bouton « Conseiller » propose deux ou trois options choisies dans le catalogue de l’appli, à sept endroits : liste des tests d’un dossier (« prochain envoi », « parcours de tests », « un nouvel outil fait-il doublon ? »), écran des protocoles (« quelle fiche de pratique »), dossier d’un coach accompagné (« problématique suivante »), programme de compétition d’un athlète suivi (« quel format ») et espace des groupes (« prochain envoi collectif »). Les règles filtrent d’abord (un seul envoi à la fois, test de personnalité en premier, tests déjà passés écartés, écart conseillé entre deux séances, alerte épuisement). Avec une clé IA et l’accord IA du dossier, « Classer avec l’IA » classe et justifie parmi ces options, un appel par clic, sans aucun nom ; sans clé, les règles seules s’affichent. « Je choisis celle-ci » ouvre l’écran prérempli : rien n’est envoyé ni activé tout seul. Chaque choix est noté dans le journal du dossier. Les paramètres (écarts, doublons, plafond d’appels) se règlent dans le panneau."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.109 — mode d’emploi du profil de personnalité</summary>
          <p>{"Le résultat du Profil de personnalité a un nouvel onglet « Mode d’emploi » : comment communiquer, donner un retour, travailler et réagir sous pression avec le style dominant (D, I, S, C), dans trois contextes (séance, coach, cabinet ou entreprise), avec des ajustements selon le canal de communication, le mode de stress, les axes marqués et les combinaisons à surveiller. Deux documents HTML : le complet pour toi, et la version coach (contexte coach seul, avec demande de confirmation si l’accord de l’athlète n’est pas coché). Jamais visible par la personne testée, ni dans l’espace de l’athlète suivi. Hypothèses de travail, pas des étiquettes."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.108 — les nouveaux tests dans les protocoles, les parcours et les suivis</summary>
          <p>{"Le profil de personnalité est proposé dès le contact 1 de la plupart des protocoles standards (et à la séance 2 de « Fatigue »). Workaholisme, épuisement et moteurs de motivation sont ajoutés aux protocoles Fatigue, Perfectionnisme, Équilibre, Organisation, Stress, Motivation, Habitudes et Transition, et aux parcours Début de saison, Motivation, Usure et Perfectionnisme. Coachs accompagnés : la trame rappelle un test de personnalité à la séance 1 ou 2 et prévient à l’envoi s’il manque ; la consigne d’analyse le contrôle ; le profil de personnalité et les moteurs sont ouverts dans l’espace du coach. Athlète suivi : à la création de l’accès, le profil de personnalité est le premier test « À faire maintenant » et fait partie du premier mois."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.107 — quatre nouveaux tests</summary>
          <p>{"Quatre tests de Darius sont ajoutés avec leurs grilles, leurs inversions et leurs lectures croisées : Repérage du workaholisme, Repérage de l’épuisement (l’item 19, sur l’humeur, n’est jamais vu que de toi), Profil de personnalité et Moteurs de motivation. Textes sport pour les 12 sports, textes entreprise au cabinet. La personnalité et les moteurs sont des profils sans points forts ni axes de progression. Seuils indicatifs, à tester."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.106 — radar pour presque tous les tests notés</summary>
          <p>{"Le radar de l’écran résultat n’est plus limité à 8 branches : toutes les dimensions du test y figurent (18 pour le Profil des habiletés complet). Les tests sans dimensions, comme « Êtes-vous stressé ? » ou le Profil de projet, affichent un radar par section. L’Entretien individuel affiche le radar de son baromètre. Le dossier complet et le bilan de l’athlète reprennent le même radar. Les tests à total gardent leur jauge."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.105 — rappel de téléchargement</summary>
          <p>{"Dans « Mes documents » de l’athlète suivi, une phrase l’invite à télécharger les documents importants pour lui."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.104 — carte de la semaine, même design de ton côté</summary>
          <p>{"Dans le dossier de l’athlète et dans la page Groupes, la carte de la semaine s’affiche avec le même design que dans son espace (fond violet, liseré du métal)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.103 — carte de la semaine</summary>
          <p>{"Dans le dossier d’un athlète suivi (ou dans « Groupes » pour tout un groupe), « Activer la carte de la semaine » : chaque lundi, une carte de la pioche de Senseï apparaît en haut de son espace, avec « Garder » et « Partager » (image). Il garde 5 cartes au plus : une sixième l’oblige à en retirer une. Les proportions des métaux sont celles de Senseï (Légende très rare) et aucune carte ne revient avant que toutes soient passées. Un groupe reçoit la même carte. Tu vois ici la carte de la semaine telle qu’il la voit. Rien n’est envoyé : la carte est calculée sur son appareil."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.102 — groupes (U18 US Chartrons)</summary>
          <p>{"Nouveau bouton « Groupes » dans la liste des athlètes. Un groupe = les athlètes qui ont la même « Équipe ou groupe » dans leur dossier. Tu coches l’accord du représentant légal de chaque membre (avec son e-mail), tu crées tous les accès d’un coup (un lien personnel par membre, mineurs), puis « Copier tous les liens ». Tu peux envoyer à tout le groupe un test, un message du moment, un document, le planning (bouton dans l’outil Planning) et le programme de compétition (échéance commune, étapes envoyées à tous en un clic). Chaque membre ne voit que son propre espace. Le texte juridique de l’accord reste à valider par toi et ton conseil. À tester en vrai sur Cloudflare."}</p>
          <summary>Nouveautés 5.12.101 — fusions plus sûres et fiche du nom qui reste ouverte</summary>
          <p>{"Quand tu crées un athlète, un coach, un client ou un parent, la fiche où l’on écrit son nom ne se referme plus toute seule tant que le nom est vide. La fusion de deux dossiers refuse désormais deux types différents (athlète, parent, coach, client) et ne propose que les dossiers du même type. À l’import d’une sauvegarde, la préparation de séance, le programme de planning, le programme de compétition, l’historique des séances et les mois déjà vus se réunissent mieux entre deux appareils. « Préparer ma visio » peut de nouveau être envoyé à un athlète suivi depuis son dossier."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.100 — tout est replié à l’ouverture</summary>
          <p>{"À l’ouverture de l’appli et à chaque changement de page, toutes les parties repliables sont repliées. Ce que tu ouvres ensuite reste ouvert tant que tu restes sur la page."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.99 — retrouver les éléments d’un athlète sur un nouvel appareil</summary>
          <p>{"Sur un nouvel appareil, quand tu ouvres le dossier d’un athlète suivi dont les clés manquent, le dossier te demande directement ton mot de passe de synchronisation (et ton secret administrateur s’il manque aussi), retrouve les clés du coffre et recharge ses documents. Si le mot de passe est déjà gardé sur l’appareil, la synchronisation se fait toute seule à l’ouverture du dossier."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.98 — boutons inutilisables retirés du suivi à distance</summary>
          <p>{"Dans le dossier d’un athlète suivi, les boutons grisés ne s’affichent plus : « Écrire un bilan », « Déposer un fichier » et « Compte rendu d’une séance » n’apparaissent que si la clé de chiffrement est présente sur l’appareil (sinon le message d’explication reste), et « Déposer dans son espace » du planning n’apparaît que quand un planning est prêt."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.97 — logo dans le même or</summary>
          <p>{"Le logo Mental Win Academy reprend l’or du menu (#d4a62a)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.96 — effet d’enfoncement au clic et doré plus or</summary>
          <p>{"Les boutons, cartes de l’accueil, onglets et entrées de menu s’enfoncent légèrement quand on appuie dessus (effet supprimé si ton appareil réduit les animations). Le doré de la page active devient un or (#d4a62a) au lieu d’un orange."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.95 — barre du haut encore plus claire</summary>
          <p>{"La barre du haut passe à #c4d2de, avec un fin trait en dessous pour la séparer du fond."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.94 — barre du haut claire</summary>
          <p>{"La barre du haut devient un gris bleuté clair (#a3b8c9) avec un texte foncé. En mode sombre, elle reste grise et foncée."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.93 — barre du haut gris bleuté plus clair</summary>
          <p>{"La barre du haut passe à un gris bleuté plus clair (#5b7790), texte blanc."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.92 — barre du haut en gris plus clair</summary>
          <p>{"La barre du haut passe à un gris moyen (#566573), texte blanc."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.91 — barre du haut en gris foncé</summary>
          <p>{"La barre du haut passe en gris foncé avec un texte clair ; le reste garde le gris bleuté."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.90 — plus de blanc : tout est gris bleuté</summary>
          <p>{"Les cartes, champs, barres et fenêtres qui étaient blancs prennent le gris bleuté du fond ; les bordures sont un peu plus marquées pour garder les repères."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.89 — nouvelle palette de couleurs</summary>
          <p>{"L’appli reprend ta palette : fond gris bleuté, barre latérale bleu nuit avec la page active en doré, boutons et liens en bleu roi. Les textes restent bleus ou bleu nuit pour rester lisibles ; le doré sert aux fonds et aux repères. Le mode sombre suit la même logique."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.88 — programme de compétition : envoyer le test ou le remplir ensemble</summary>
          <p>{"Dans chaque étape du programme de compétition, chaque test (préparation à la compétition, confiance, ma zone optimale, ma routine, poids, sommeil) a deux boutons : « Envoyer » pour que l’athlète le remplisse seule chez elle, et « Remplir ensemble » si elle n’a pas eu le temps. Après l’envoi, la ligne indique « envoyé le… » puis « réponses reçues le… » ou « pas encore fait ». Tu relis et corriges ensuite les réponses ensemble en séance. Son espace ne propose toujours qu’un test à la fois : envoyer un test remplace celui en cours, après confirmation, et les réponses déjà reçues restent dans le dossier. « Ma zone optimale » et « Ma routine » peuvent maintenant être envoyés à un athlète suivi."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.87 — vérification de la dernière sauvegarde plus rapide</summary>
          <p>{"À l’ouverture, l’appli ne relit plus à chaque fois les derniers fichiers de sauvegarde : elle retient ceux qu’elle a déjà lus ou écrits sur cet appareil et ne lit que ceux qui viennent d’un autre appareil. Les fichiers à lire sont aussi téléchargés en même temps au lieu d’un par un. La première ouverture après cette mise à jour relit encore les derniers fichiers une fois ; les suivantes sont beaucoup plus courtes. Rien ne change dans ce qui est fusionné."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.86 — programme de compétition en combat : visualisation, imagerie et shadow</summary>
          <p>{"Le programme de compétition en combat reprend l’imagerie et la visualisation des autres familles : visualisation de l’échéance à J-28, imagerie de la situation à venir et répétition en 4 phases à J-14, imagerie sous pression et reprise après une erreur à J-7 (scripts de l’outil Imagerie et visualisation). Il ajoute le shadow avec images : une nouvelle fiche « Shadow avec images » (réservée au combat, aussi disponible dans le sélecteur d’exercices) est envoyée à J-14, J-7 et J-3. En séance, le shadow devient une imagerie en mouvement (adversaire imaginé, distance, rythme, plan « si… alors… » lancé), sans aucune correction technique. L’athlète reçoit aussi l’imagerie fidèle à la situation, la visualisation avant le combat et l’image de la veille. Texte « À tester », à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.85 — programme de compétition : collectifs, golf, tennis, endurance</summary>
          <p>{"Le programme de compétition s’adapte maintenant à quatre familles, en plus du combat. Collectifs : l’échéance est le match clé, les matchs du week-end servent de répétition de la routine ; routine d’avant-match, plans « si… alors… » (erreur, remplacement, arbitrage, temps mort), veille de match. Golf et tennis : routine avant chaque coup ou entre les points, mises en situation avec enjeu, reconnaissance du parcours ou du site ; à la création, « Jours de compétition » (1 à 4) ajoute une étape « Entre deux tours » (golf) ou « Entre deux matchs » (tennis) pour chaque jour après le premier, et le bilan est décalé après le dernier jour. Endurance : 6 semaines proposées d’office, gestion de l’activation d’avant-course, plans « si… alors… » (coup de mou, douleur ressentie, allure, ravitaillements), affûtage avec « Sommeil et récupération » rempli ensemble à J-7, imagerie du parcours. Dans les quatre familles, chaque étape cite en séance les scripts de l’outil Imagerie et visualisation (visualisation de l’échéance à J-28, imagerie de la situation à venir et répétition en 4 phases à J-14, imagerie sous pression et reprise après une erreur à J-7) et envoie à l’athlète les exercices d’imagerie et de visualisation correspondants. Textes « À tester », à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.84 — étape du programme de compétition prête : rappel à l’accueil</summary>
          <p>{"Quand une étape du programme de compétition arrive à sa date sans avoir été envoyée ni sautée, l’accueil l’affiche dans « À suivre » : nom de l’athlète, étape, jours restants avant la compétition. Un clic ouvre son dossier, où tu envoies l’étape. Une seule étape par athlète à la fois ; le rappel disparaît une semaine après la compétition. « Options » permet de le masquer ou de le reporter."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.83 — programme de compétition (4 ou 6 semaines)</summary>
          <p>{"Dans le dossier d’un athlète suivi, bloc « Suivi à distance », partie « Programme de compétition » : tu saisis la date de l’échéance et tu choisis 4 ou 6 semaines. L’appli pose les étapes datées (J-42 et J-35 pour 6 semaines, puis J-28, J-21, J-14, J-7, J-3, jour J, J+2). Chaque étape dit ce que tu fais en séance (avec des boutons pour remplir ensemble le plan de compétition, la zone optimale, la routine…) et ce qu’il reçoit dans « À faire maintenant » : exercices, carnet, questionnaire et un message du moment. Une étape arrivée à sa date est « prête à envoyer » : tu l’envoies d’un clic, tu la sautes ou tu l’envoies plus tôt. Il ne remplit seul que deux questionnaires : l’anxiété avant l’échéance (J-7) et le bilan (J+2). Rien de nouveau dans les trois derniers jours. Dans son espace, le compte à rebours s’affiche en tête (« Compétition le dimanche 20 décembre · dans 27 jours »). Sports de combat : repérage « Poids, alimentation et humeur » en J-21 (sans conseil de poids), routine entre la pesée et le combat, point après la pesée. Textes à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.82 — planning et programmes sur plusieurs semaines dans l’espace de l’athlète</summary>
          <p>{"Dans l’outil « Planning de la semaine », une partie « Programme sur plusieurs semaines » : tu choisis le lundi de départ, puis la semaine à suivre pour chaque semaine du programme (une même semaine type peut revenir plusieurs fois, l’ordre se change avec les flèches). Dans le dossier d’un athlète suivi, bloc « Suivi à distance », partie « Planning » : « Déposer dans son espace », puis « Mettre à jour dans son espace » après chaque modification (le bloc signale les modifications pas encore déposées), ou « Retirer ». Dans son espace, « Mon programme » affiche la semaine en cours (semaine 2 sur 6, dates, jour par jour) et il peut regarder les semaines précédentes et suivantes, avec les rappels des exercices mentaux de la semaine si tu les as activés. Sans programme daté, il voit tes semaines types (« Ma semaine »). Chiffré avec la clé de son lien. Le lien « Ma semaine » existant reste pour les athlètes sans accès."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.81 — documents laissés à l’athlète suivi</summary>
          <p>{"Dans le dossier d’un athlète (ou d’un client) suivi, bloc « Suivi à distance », partie « Documents » : « Écrire un bilan » (titre et texte, mis en page pour lui), « Déposer un fichier » (HTML ou PDF, 500 Ko au plus, type bilan, compte rendu de séance ou autre) ou « Compte rendu d’une séance » (les comptes rendus chargés dans le centre « Séance » de ce dossier). Les documents sont chiffrés avec la clé de son lien : le serveur ne peut pas les lire. Dans son espace, « Mes documents » les liste, marque les nouveaux, et il peut les lire et les télécharger (ou les imprimer en PDF). Tu peux ouvrir ou supprimer chaque document depuis le dossier ; 40 documents au plus."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.80 — l’espace de l’athlète suivi : « À faire maintenant »</summary>
          <p>{"L’athlète (ou le client) suivi n’a plus de liste d’outils à utiliser seul. Son espace ne montre que « À faire maintenant », « Mon mois » et « Mon suivi » (pouls de la semaine, débrief, visio). Depuis son dossier, bloc « Suivi à distance », tu lui envoies : un test à la fois (tu vois « en attente » puis « réponses reçues le… », et tu passes au suivant), plusieurs carnets de suivi (ses notes arrivent chiffrées dans le dossier), plusieurs exercices pris dans la bibliothèque du compte rendu, les rythmes de respiration guidée ou les fiches courtes, avec une recherche par mot. Tu vois quand il a fait un exercice. Après un test, il ne voit plus de synthèse : seulement « Merci, tes réponses partent chez ton accompagnant, il en parlera avec toi ». Les formulations suivent le sport de son dossier."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.79 — renvoyer le même lien</summary>
          <p>{"Le lien d’accès d’une personne est maintenant gardé sur tes appareils, avec ses clés (jamais en ligne ; synchronisé chiffré entre ton PC, ta tablette et ton téléphone). Si elle perd son lien, « Renvoyer son lien » (sur sa carte) ou « Copier son lien » / « Envoyer son lien par mail » (dans son dossier) lui renvoient le même : rien n’est annulé. « Nouveau lien (annule l’ancien) » reste là pour remplacer un lien. Pour les accès créés avant cette version, l’appli n’avait pas gardé le lien : « Enregistrer son lien actuel » te permet de le coller depuis le mail que tu lui avais envoyé (l’appli vérifie que c’est bien le sien), sans rien annuler."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.78 — « Créer son accès » en haut du dossier</summary>
          <p>{"Le bouton qui crée l’accès en ligne d’une personne n’est plus caché dans « Gérer ce dossier » : en haut du dossier (athlète, client du cabinet, coach), une ligne « Suivi à distance · Pas d’accès en ligne » propose « Créer son accès ». Une fois l’accès créé, cette ligne laisse place au bloc « Suivi à distance ». Sur un appareil pas encore connecté à « Accès et abonnements », la ligne propose « Se connecter » : après la connexion, l’appli ouvre le formulaire déjà rempli, ou la carte si l’accès existe déjà."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.77 — créer un accès depuis le dossier</summary>
          <p>{"Plus de ressaisie pour créer un accès en ligne. Dans le dossier d’un athlète, d’un client du cabinet ou d’un coach, « Gérer ce dossier » propose « Accès en ligne : lien et abonnement » : sans accès, il ouvre le formulaire déjà rempli (nom, e-mail du dossier, offre déduite de l’espace : athlète ou client suivi, coach accompagné) ; avec un accès, il ouvre sa carte. Sur la page « Accès et abonnements », « Choisir dans mes dossiers » remplit le formulaire de la même façon. Un client du cabinet peut maintenant avoir l’offre « athlète suivi » : son suivi à distance apparaît dans son dossier du cabinet et ses retours y arrivent."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.76 — le suivi des coachs dans leur dossier</summary>
          <p>{"Même fonctionnement que pour les athlètes suivis : tout le suivi d’un coach se fait dans son dossier de l’espace Mentorat. Le bloc « Suivi à distance » y réunit les documents que tu lui déposes (tableau de bord, trame, bilan, exemple, retours de problématique), la fiche du moment, le parcours et « Autoriser un nouvel envoi de la trame », son autonomie, ses groupes d’athlètes et les tests ou outils ouverts. Ses retours restent dans « Reçu du coach accompagné ». À l’accueil, les retours d’un coach ouvrent directement son dossier, qui les marque comme lus. La page « Accès et abonnements » ne sert plus qu’aux comptes : création, lien, niveau et essai, public, paiement, durée, suspension, e-mail et suppression. À la création d’un accès, les outils se choisissent ensuite dans le dossier."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.75 — retours des athlètes suivis</summary>
          <p>{"Les retours des athlètes suivis (pouls de la semaine, débriefs, tests remplis dans leur espace) ne sont plus comptés avec ceux des coachs. L’accueil les annonce à part : un seul athlète, le bouton ouvre directement son dossier ; plusieurs, le lien ouvre la liste des athlètes. Ouvrir le dossier d’un athlète suivi marque ses retours comme lus et relève les nouveaux. La page « Accès et abonnements » ne sert plus qu’aux comptes et aux retours des coachs."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.74 — suivi à distance dans le dossier de l’athlète suivi</summary>
          <p>{"Dans le dossier d’un athlète suivi, un bloc « Suivi à distance » réunit ce dont tu as besoin pour le suivre au quotidien : outils débloqués (« Débloquer pour ce mois »), date du prochain bilan, message du mois et tendances de son pouls de la semaine et de ses débriefs. Ce sont les mêmes données que sur sa carte d’accès : rien à saisir deux fois. La page « Accès des coachs » s’appelle maintenant « Accès et abonnements » : on y crée, suspend, prolonge ou supprime les accès des coachs accompagnés et des athlètes suivis, et on y gère le lien et le paiement."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.73 — planning de la semaine, un seul lien</summary>
          <p>{"Outils > « Planning de la semaine » (dossier de l’athlète ouvert) : tu construis sa semaine normale et ses semaines de préparation de compétition, jour par jour, avec des créneaux horaires (travail ou études, entraînement physique, entraînement technique, exercice mental, repos, compétition). « Partager le lien » envoie une page « Ma semaine » qu’il peut mettre sur son écran d’accueil et imprimer. Un seul lien par athlète : après une modification, « Mettre à jour pour l’athlète » suffit, il voit la nouvelle version sans nouveau lien (plan stocké chiffré, clé dans le lien, valable 365 jours après la dernière mise à jour ; « Arrêter le partage » coupe le lien). Les rappels des exercices mentaux (fichier à ajouter à l’agenda) sont éteints par défaut ; tu les actives plan par plan. Accord de l’athlète (ou du représentant légal) coché avant la création du lien."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.69 — envoyer plusieurs exercices de respiration</summary>
          <p>{"Dans la respiration guidée, « Envoyer plusieurs exercices à la personne » : tu touches les exercices à envoyer, puis Partager ou Copier le lien. La personne ne voit que ceux-là, choisit elle-même, peut refaire l’exercice et mettre la page sur son écran d’accueil, sans accès à ADN Win ni à tes dossiers. Les exercices avec rétention du souffle gardent leur avertissement et sa case à cocher avant de démarrer."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.68 — exercice de respiration sur l’écran d’accueil</summary>
          <p>{"Sur la page de respiration envoyée par lien, la personne peut refaire l’exercice (écran de fin) et le mettre sur l’écran d’accueil de son téléphone : bouton « Mettre cet exercice sur mon écran d’accueil » (invite du navigateur sur Android, consigne sur iPhone ou iPad). Il s’ouvre ensuite directement sur le même exercice, toujours sans accès à ADN Win ni à tes dossiers."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.67 — logo Mental Win Academy</summary>
          <p>{"Le logo Mental Win Academy (MWA) remplace le logo Mental Win partout : en-tête et navigation de l’appli, espace des coachs accompagnés et des athlètes suivis, page où les athlètes répondent aux tests, icône de l’appli. Sur un appareil où l’appli est déjà installée, l’ancienne icône peut rester jusqu’à ce que tu réinstalles l’appli."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.66 — titre de l’espace des suivis sur téléphone</summary>
          <p>{"Dans l’espace des coachs accompagnés et des athlètes suivis, sur téléphone, le titre du bandeau ne se coupe plus au milieu d’un mot : il passe à la ligne entre deux syllabes si la place manque."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.65 — logo Mental Win</summary>
          <p>{"Le logo Mental Win apparaît dans l’en-tête et la navigation de l’appli, dans l’espace des coachs accompagnés et des athlètes suivis, et sur la page où les athlètes répondent aux tests envoyés par lien. L’icône de l’appli sur l’écran d’accueil devient le logo : sur un appareil où l’appli est déjà installée, l’ancienne icône peut rester jusqu’à ce que tu réinstalles l’appli."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.64 — copier pour mes skills</summary>
          <p>{"« Analyser dans Claude » s’appelle maintenant « Copier pour mes skills (Claude, Gemini) » : le texte copié déclenche ton skill dans Claude comme dans Gemini (sans le nom, sans les alertes ni tes observations). Pour une analyse complète avec alertes, donne plutôt au skill le « Résultat complet (PDF) ». « Copier pour une autre IA » reste pour une IA qui n’a pas tes skills : sa consigne remplacerait celle du skill."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.63 — grille de lecture de l’entretien</summary>
          <p>{"L’« Entretien individuel » a maintenant sa grille de lecture sous le résultat : comment lire le baromètre question par question, les écarts entre notes et mots, le point d’engagement, les lectures croisées, quand orienter et le suivi. À relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.62 — mon récit en « je »</summary>
          <p>{"Sur le résultat de l’« Entretien individuel », le menu Exporter propose « Mon récit en je » (PDF ou copie) : les mots de l’athlète rangés par bloc (baromètre, point d’engagement, vécu intérieur, vécu dans le groupe, suite, engagements), sans reformulation ni IA, à relire et corriger ensemble."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.60 — engagements repris d’un entretien à l’autre</summary>
          <p>{"À l’ouverture d’un nouvel « Entretien individuel » pour un dossier, les engagements écrits la dernière fois arrivent déjà dans le « Point d’engagement » : il reste à les noter de 0 à 10 ensemble et à décider (garder, ajuster, remplacer). Ouvrir puis refermer sans rien saisir ne laisse pas de passation vide."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.59 — engagements dans l’entretien</summary>
          <p>{"Le test « Entretien individuel » contient maintenant, dans la même trame, le « Point d’engagement » (reprendre ensemble les engagements de la dernière fois, noter chacun de 0 à 10 et décider : garder, ajuster ou remplacer ; pas de total, pas de bilan) et « Mes engagements » (3 à 5 engagements choisis ensemble, chacun avec ce qu’on verra quand il est tenu). Pas de carnet à remplir : le suivi se fait à l’entretien suivant. Le baromètre seul reste inchangé."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.58 — prendre le pouls de son équipe</summary>
          <p>{"Dans « Mes groupes d’athlètes » (coachs accompagnés, offre coach sportif), le test « Entretien individuel » est proposé en deux versions : « Baromètre seul » (7 questions de 0 à 10 : groupe, place, confiance des coéquipiers, écoute du coach, club, plaisir, énergie), envoyé à l’équipe par lien anonyme avec des moyennes dès 3 réponses et leur évolution d’un retour à l’autre ; et « Entretien complet » avec le récit en je, pour un seul athlète ou une équipe avec les noms. Une équipe anonyme ne reçoit que le baromètre."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.57 — test « Entretien individuel »</summary>
          <p>{"Nouveau test (thème Relations et collectif, hors cabinet et coachs) : un baromètre du jour de 7 questions de 0 à 10 (groupe, place, confiance des coéquipiers, écoute du coach, club, plaisir, énergie) puis un récit libre en « je » en trois parties (vécu intérieur, vécu dans le groupe ou l’entourage, suite). Version « groupe » pour les sports collectifs, « entourage » pour les autres. Questions à relire. À venir : Mes engagements (suivi et point d’engagement noté ensemble)."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.56 — Effacer mes réponses</summary>
          <p>{"Dans une passation, le bouton « Effacer mes réponses » (à côté de « Retour aux tests ») remet la passation à zéro après confirmation, en gardant la date, la séance et la version choisie. Si une analyse ou des notes existaient, la confirmation le dit. Un bouton « Annuler l’effacement » restaure tout tant que tu restes sur la passation."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.55 — réponses effacées avant de fermer</summary>
          <p>{"Si tu commences un test puis effaces toutes tes réponses avant de fermer, la passation est aussi considérée comme vide et retirée de la liste, comme si elle n’avait pas été ouverte."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.54 — Bibliothèque, et passations vides retirées</summary>
          <p>{"Nouvelle entrée « Bibliothèque » (Plus et rail d’ordinateur) : tests, protocoles, carnets et parcours, avec recherche et fiche de contenu (consigne, dimensions, questions, phases, champs). Lecture seule, sans dossier ouvert : rien n’est créé. Par ailleurs, un test ouvert puis refermé sans rien saisir n’apparaît plus comme passation incomplète : la passation vide est retirée à l’affichage de la liste."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.53 — carnets : mise en page équilibrée</summary>
          <p>{"Contenu centré à côté du bandeau, formulaire sur deux colonnes (champs courts côte à côte, curseurs et notes sur toute la largeur), bouton Enregistrer à droite, bandeau de gauche plus sobre."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.52 — page Carnets refaite</summary>
          <p>{"Sur ordinateur, la liste des carnets est un bandeau à gauche (groupes, nombre de notes par carnet, carnet actif surligné) et le formulaire occupe la droite, avec le titre du carnet et son introduction en encadré. Sur téléphone, un sélecteur « Carnet : … Changer » remplace la grande zone de boutons."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.51 — messages des protocoles en bandeau</summary>
          <p>{"« Protocole repris là où tu t’étais arrêté », « Séance enregistrée » et les autres messages s’affichent dans un bandeau sous le titre, visible sans défiler, avec un bouton Fermer."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.50 — raccourcis de la conduite en vrais boutons</summary>
          <p>{"Le bandeau de gauche propose des boutons avec icône et compteur (tests reçus, critères cochés, repères, outils). La section visible est surlignée pendant le défilement."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.49 — conduite d’un protocole en pleine largeur</summary>
          <p>{"Sur ordinateur, la conduite occupe toute la largeur avec un bandeau à gauche qui reste en place : la liste des étapes (cliquables) et des raccourcis vers Repères, Tests, Boîte à outils et Critères, au lieu de faire défiler la page. Sur téléphone, rien ne change."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.48 — page Protocole refaite</summary>
          <p>{"La conduite d’un contact est plus claire : bandeau avec le protocole, « Contact N sur M » et une barre de progression ; une grande carte pour l’étape en cours avec un seul bouton principal ; la liste des étapes en coche ; les tests en cartes avec un état lisible (à envoyer, en attente, réponse reçue) et une action principale ; les outils rangés dans une boîte à outils ; les repères dans un encart à part. Les tests BDI et BAI affichent enfin leur nom."}</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.47 — l’IA reçoit tout, sauf les noms</summary>
          <p>Décision du 16/11 : pour l’analyse des tests, tout part à l’IA (notes, réponses écrites, questions sensibles comme celles de l’AUDIT, du PCL-5 ou du PHQ-9), sauf les noms, qui restent remplacés. Seuls restent exclus les tests sous licence (BDI, BAI, ASRS), dont l’IA ne reçoit que le résultat calculé, et les alertes réservées au praticien. L’accord de l’athlète reste exigé. Contrôle fait sur les 127 tests : aucun nom envoyé, aucune valeur invalide, totaux et grilles cohérents.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.46 — correction de l’analyse IA des tests sensibles</summary>
          <p>Sur les tests dont certaines ou toutes les questions sont exclues de l’IA (AUDIT, PCL-5, PHQ-9…), l’analyse approfondie recevait des lectures recalculées sur les seules questions restantes : l’AUDIT arrivait à 0/40, « faible risque ». Ces lectures ne sont plus envoyées dans ce cas : l’IA ne reçoit plus de total ni de grille faux.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.45 — plan automatique moins creux</summary>
          <p>Pour les tests sans plan écrit par point faible, le plan proposé ne dit plus « Définir un objectif concret » : il nomme le point et la note, puis indique ce qu’il reste à préciser avec la personne (situation concrète, signe observable d’un progrès, échéance).</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.44 — proposition IA mieux cadrée</summary>
          <p>Au cabinet, la proposition de l’IA parle du « client » et non de l’athlète. Elle ne rédige un point fort que s’il s’appuie sur un chiffre ou une réponse fournis, et n’invente ni délai ni contexte absent des données.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.43 — proposition IA sur les tests cliniques</summary>
          <p>Sur les tests dont les réponses ne partent jamais à l’IA (AUDIT, PHQ-9…), « Proposer avec l’IA » fonctionne maintenant : il n’envoie que le résultat calculé (total, niveau, sous-scores), sans aucune réponse individuelle, sans alerte et sans nom, et seulement avec l’accord de l’athlète. La proposition s’affiche à part, sans rien remplacer.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.42 — raison du bouton IA grisé</summary>
          <p>Quand « Proposer avec l’IA » est grisé parce qu’aucune clé n’est enregistrée sur l’appareil, un message l’explique sous le bouton.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.41 — tests cliniques plus faciles à remplir seul</summary>
          <p>Dans les tests cliniques (AUDIT, PHQ-9, GAD-7…), chaque réponse s’affiche en toutes lettres sur un bouton, au lieu d’un chiffre à faire correspondre à une ligne d’explication. AUDIT : répondre « jamais » à la première question passe les questions 2 à 8 (comptées 0, comme dans la version officielle). Une lecture croisée signale une incohérence entre les questions 2 et 3. L’alerte et la lecture disent maintenant la même chose : « dépendance probable » à partir de 20.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.40 — réponse choisie affichée</summary>
          <p>Dans l’annexe du dossier HTML et dans le PDF questions-réponses, chaque question affiche la réponse choisie (par exemple « 4 fois ou plus par semaine ») avec ses points, quand l’échelle de la question est écrite sous la forme « 0 = …, 1 = … ». Pour les tests cliniques, le plan automatique est maintenant fait de trois repères fixes (confirmer en entretien, orientation si alerte, repasser l’outil) au lieu d’un objectif générique.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.39 — partie Praticien rédigée par l’appli</summary>
          <p>L’onglet Praticien affiche d’abord une lecture automatique, calculée sans IA à partir des réponses (score, lectures croisées, points forts, axes, plan proposé). Tes notes personnelles sont en dessous. Le bouton « Proposer avec l’IA » affiche sa proposition à part, sans rien remplacer ; « Garder dans mes notes » la range. Il est désactivé pour les tests dont les réponses ne partent jamais à l’IA (AUDIT, PHQ-9…). Le dossier HTML n’exporte que la lecture automatique et tes notes : ni l’analyse IA, ni les notes gardées depuis l’IA.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.38 — énoncés dans l’annexe du dossier HTML</summary>
          <p>Dans le dossier HTML d’un test, l’annexe « réponses » affiche l’énoncé complet de chaque question au lieu de « Question 1, Question 2… ».</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.37 — onglet Coach présenté comme l’analyse IA</summary>
          <p>Les observations, points forts, axes de progression et le plan d’action s’affichent en blocs lisibles, comme l’analyse IA. Le bouton « Modifier » rouvre les champs ; ils s’affichent d’office tant que rien n’est écrit.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.36 — onglet Coach plus lisible</summary>
          <p>Dans l’onglet Coach du résultat, les observations et les trois objectifs s’affichent en entier : chaque champ s’agrandit avec le texte, plus de défilement dans une petite case. Les retours à la ligne sont conservés.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.35 — bouton Terminer</summary>
          <p>Plus, groupe Gestion (et le rail d’ordinateur) : « Terminer » force un dernier enregistrement sur l’appareil, lance la sauvegarde chiffrée si elle est activée, puis affiche « Tout est enregistré. Tu peux fermer l’appli. » Si un code de verrouillage est réglé, « Verrouiller maintenant » est proposé. Une appli web ne peut pas se quitter seule : « Fermer la fenêtre » ne marche que si le navigateur l’accepte, sinon ferme l’onglet ou l’appli toi-même.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.34 — analyse IA mieux présentée</summary>
          <p>L’analyse IA des tests s’affiche en blocs : un par titre (Lecture d’ensemble, Cohérence entre notes et réponses, Points d’appui, Axes prioritaires, Questions à poser en séance, Pistes pour le plan d’action), avec listes à puces et numérotées, sous-listes, gras, italique, citations et petits tableaux. Même présentation dans la comparaison Gemini / Claude et dans la version imprimée ou en PDF. Le texte reste inerte : aucune balise ni lien n’est exécuté.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.33 — modèles Gemini mis à jour</summary>
          <p>Le modèle Gemini se choisit seul : le plus récent des modèles Pro ou Flash proposés par ta clé (aujourd’hui gemini-3.8-flash), sans les versions Lite ni les aperçus d’image. La liste est relue tous les 14 jours, et si Google retire un modèle, l’appli en prend un autre et reprend l’appel sans que tu aies à intervenir. Un modèle que tu as choisi à la main dans Réglages est conservé tant qu’il existe. Rien n’est écrit en dur dans le code.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.32 — navigation unifiée</summary>
          <p>Même menu et mêmes noms sur téléphone, tablette et ordinateur. Quatre entrées : Accueil, la liste des personnes, Dossier, Plus. Tout le reste est dans Plus (ou dans le rail de gauche sur ordinateur, qui montre les mêmes groupes) : Séance, Suivi (carnets, protocoles, imagerie, exposition, arrêt), Dossier, Gestion. Plus a une recherche d’outil en haut. Le bouton « Outils » du haut est supprimé, « Séance » y devient un bouton permanent avec le chrono. Le rail de gauche ne se replie plus : sous 1000 px, on a la barre du bas. L’accès des coachs s’appelle « Accès Mentorat ».</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.31 — carnet de suivi pour les coachs accompagnés</summary>
          <p>Les coachs accompagnés (offres coach mental et coach sportif, niveau complet) peuvent envoyer le carnet « Suivi de la semaine » à leurs athlètes, par lien, et reçoivent les notes chiffrées dans leur portail (courbes, alertes, moyenne propre de l’athlète). Tu l’ouvres par accès avec « Débloquer des outils » (outil « Suivi de la semaine »), ou pour tous si aucune liste n’est choisie. Pas d’offre athlète suivi. Le coach recueille l’accord de l’athlète et, pour un mineur, celui d’un représentant légal. Lien ouvert 30 jours, à renouveler. Pas encore de vue d’équipe côté coach. Textes d’information à faire valider juridiquement.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.30 — carnet « Suivi de la semaine »</summary>
          <p>Deux nouveaux carnets, à envoyer par lien dans Carnets (Sport et performance) : « Suivi de la semaine » (environ 10 minutes, adultes) et « Suivi de la semaine (court) » (environ 5 minutes, thème qui tourne toutes les trois semaines, jeunes et mineurs). Repères de la semaine, mesures de la montre recopiées, sommeil sans appareil, ressenti, entourage, quelques mots. Rien n’est obligatoire : un champ vide reste « non renseigné » et tu reçois le carnet même incomplet. De ton côté : courbes par thème avec la moyenne propre de l’athlète, alertes réservées à toi, écarts ressenti / montre, vue d’équipe anonyme à partir de 3 athlètes du même groupe. Le lien reste ouvert 30 jours : renouvelle-le chaque mois pour un suivi long.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.29 — Senseï à part</summary>
          <p>Les « Exercices Senseï » ne sont plus dans ADN Win : Senseï est une appli à part, avec ses propres liens à envoyer aux athlètes. Rien d’autre ne change.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.27 — copie automatique des coachs accompagnés</summary>
          <p>Un coach accompagné ou un athlète suivi dont le lien est trop ancien (sans clé) voit maintenant que la copie automatique ne peut pas démarrer et qu’il doit te demander un nouveau lien.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.26 — consentement plus facile à valider</summary>
          <p>Le bouton « Continuer » des conditions d’utilisation reprend le style des actions principales : une cible tactile plus grande et un texte plus lisible. Les accords requis restent nécessaires avant de poursuivre.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.25 — menus lisibles en paysage</summary>
          <p>Le menu des espaces affiche le libellé Mentorat. Les options d’un suivi s’ouvrent dans la partie visible de l’écran, y compris en paysage, et s’adaptent à une rotation ou à un redimensionnement.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.24 — finition des écrans mobiles</summary>
          <p>Les en-têtes restent lisibles sur petit écran. Les options de suivi se ferment avec Échap ou un clic extérieur, les listes retrouvent leurs angles arrondis et l’aide du catalogue reste groupée avec son bouton. Le décompte des suivis respecte le singulier.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.23 — espacements harmonisés</summary>
          <p>Marges, cartes, formulaires et outils partagent des repères communs. L’accueil s’adapte aux petits écrans, les options des suivis restent visibles et la bibliothèque d’exercices affiche les libellés adaptés à ton espace.</p>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 5.12.22 — récupération et confort d’usage</summary>
          <p>La boîte de réception signale les échecs et les relèves partielles. L’import d’un homonyme donne trois choix, dont une annulation sans changement. La dernière suppression d’un dossier ou d’une passation peut être restaurée pendant sept jours sur cet appareil, sous réserve qu’une suppression plus récente ne soit pas arrivée d’un autre appareil.</p>
          <p>Le catalogue trouve les tests sans accents et propose favoris et tests récents. L’accueil met les retests en retard en premier et permet de reporter un rappel. Réglages résume la dernière sauvegarde complète et sa destination. Les notes des questionnaires se parcourent au clavier avec les flèches.</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.21 — sujet des items"}</summary>
          <p>{"Quand une alerte, une lecture ou une liste cite un item par son numéro (réponses sans note, question sensible non répondue, mots à relire, questions à inverser, lectures croisées), le sujet est maintenant écrit à côté : « 9 (J'ai pensé que je serais mieux mort…) ». Plus besoin de rouvrir le test."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.20 — réponses lues"}</summary>
          <p>{"Une réponse n'est plus « à lire » dès que tu ouvres le résultat du test. La boîte de réception propose aussi « Tout marquer comme lu » pour solder d'un coup les anciennes réponses."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.19 — bilan HTML pour l'athlète"}</summary>
          <p>{"Nouveau bouton « Bilan pour l'athlète (HTML) » (menu Exporter de l'écran résultat, et « Bilan HTML (ma charte) » dans le compte rendu) : une page à ta charte avec un mot d'ouverture, ce qui est solide, barres et radar sans notes, points forts à consolider, ce qu'on va travailler avec les exercices choisis, questions pour le prochain échange et signature Darius — Mental Win. Tu peux le modifier avec le bandeau. Jamais d'alerte praticien ni de note brute. Le compte rendu actuel reste disponible."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.18 — dossier complet en HTML"}</summary>
          <p>{"Dans l'écran résultat d'un test, « Exporter » propose maintenant « Dossier complet (HTML) » à la place de « Copier le résultat pour Notion » : une page à ta charte (bandeau d'édition, Imprimer / PDF) avec Synthèse (barres et radar), Lecture, Praticien et Analyse IA. Document praticien, jamais à remettre à la personne. Lecture mécanique de l'appli, sans interprétation clinique ajoutée."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.15 — part TCC du protocole solitude"}</summary>
          <p>{"Dans « Peur de la solitude et dépendance affective » : cercle du vide présenté comme un modèle TCC (contact 2), moments seul présentés comme des expériences comportementales (contacts 4 et 9), registre de pensées sur la croyance « seul = abandonné » au contact 5."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.14 — peur de la solitude et dépendance affective"}</summary>
          <p>{"Nouveau protocole « Peur de la solitude et dépendance affective » (10 contacts + suivi à 3 mois) et nouveau carnet « Moments seul » (prédiction, vide avant et après, ce qui a été fait), à envoyer par lien aux contacts 4, 5, 7 et 9. Trame À TESTER, à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.13 — protocole et séance reliés"}</summary>
          <p>{"« Terminer et enregistrer » dans la conduite d'un protocole crée aussi la séance dans le centre Séance (ou complète celle du jour) avec tes repères, à compléter en Clôture. Dans la préparation de séance, « Reprendre le protocole » ferme la séance et rouvre la conduite là où tu t'étais arrêté."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.12 — Ouvrir Séance depuis un protocole"}</summary>
          <p>{"Le bouton « Ouvrir Séance » de la conduite d'un protocole ouvre maintenant le centre Séance au premier plan (il s'ouvrait derrière). En fermant la séance, tu retrouves le protocole là où tu l'avais laissé."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.11 — consigne libre pour le client"}</summary>
          <p>{"Dans les protocoles, « Entre les séances » devient « Consigne libre pour le client » et n'apparaît que s'il y a quelque chose à demander en plus des tests et carnets envoyés."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.10 — ordre d'envoi des tests"}</summary>
          <p>{"Dans tous les protocoles, la liste des tests est numérotée et rappelle d'en envoyer un à la fois ; le prochain à envoyer est signalé. Pour « Peur d'être quitté et évitement du lien », chaque séance dit quels tests envoyer, dans quel ordre et à quel moment."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.09 — prochain envoi suggéré"}</summary>
          <p>{"Dans la boîte de réception, chaque réponse reçue propose le prochain envoi de la séance en cours du protocole du client (tests, puis carnets), avec un bouton pour l’envoyer. Une section « À envoyer » liste les clients en protocole sans rien en attente. Pour tous les protocoles ; la suggestion vient de ce qui est revenu, jamais d’une date."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.08 — carnets séance par séance"}</summary>
          <p>{"Dans « Peur d’être quitté et évitement du lien », le bouton d’envoi du carnet n’apparaît qu’à la séance où il sert (Analyse fonctionnelle au contact 2, Donner, recevoir, rester aux contacts 5, 7, 8 et 9), et la consigne le dit."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.07 — protocole « Peur d’être quitté et évitement du lien »"}</summary>
          <p>{"Nouveau protocole long (10 séances, suivi à 3 mois en option) pour la peur d’être quitté et l’évitement du lien : fonctionnement protecteur, histoire des liens, prendre soin de soi, donner et recevoir, expériences relationnelles graduées, bilan à la séance 6 et à la fin. Nouveau carnet « Donner, recevoir, rester », envoyable par lien. Trame À TESTER, à relire par toi."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.06 — boîte de réception"}</summary>
          <p>{"Un seul bouton « Boîte de réception » sur l’accueil : il ouvre la liste des réponses à lire puis des envois en attente (personne et test), avec « Relever maintenant »."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.05 — réponses reçues : qui et quel test"}</summary>
          <p>{"L’accueil liste les envois en attente et les réponses reçues de tous les dossiers, avec le nom de la personne et le test. Un appui sur une ligne ouvre son dossier ; « Relever les réponses maintenant » interroge tous les dossiers d’un coup."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12.04 — fusion de dossiers et noms proches"}</summary>
          <p>{"Dans la liste des personnes, « Actions » propose « Fusionner dans un autre dossier » : tu choisis le dossier à garder, les passations, séances, envois, protocoles et carnets du doublon l'y rejoignent, les champs vides du dossier gardé sont complétés, et le doublon est supprimé (sur tous tes appareils). À la relève d'un lien d'équipe, si le nom saisi par l'athlète ressemble à un dossier existant (faute de frappe, nom et prénom inversés), l'appli te demande si c'est la même personne avant de créer un nouveau dossier."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.12 — plus de chronomètre dans les protocoles"}</summary>
          <p>{"La conduite d'un protocole n'affiche plus de chronomètre : tu peux lancer un protocole juste pour envoyer un test ou un carnet et y revenir quelques jours plus tard. Les repères notés gardent leur date."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.11 — la sauvegarde est vérifiée en premier"}</summary>
          <p>{"À chaque ouverture de l'appli, un écran « Vérification de la dernière sauvegarde » s'affiche avant tout le reste : l'appli lit les dernières sauvegardes (dossier, Drive), fusionne ce qui est nouveau (suppressions comprises) puis s'ouvre. « Continuer sans attendre » reste possible, et au bout de 20 secondes l'écran se ferme seul. Si Google Drive ou le dossier demande une autorisation, un bouton te la demande sur cet écran. Rien ne s'affiche si la sauvegarde automatique n'est pas activée."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.10 — reprise proposée à l'ouverture de l'appli"}</summary>
          <p>{"Quand l'appli s'ouvre directement sur la fiche d'une personne qui a un protocole en cours, un bandeau te propose « Reprendre » ou « Plus tard », sans ouvrir le protocole d'office."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.09 — le protocole se rouvre tout seul"}</summary>
          <p>{"Quand tu ouvres une personne (liste ou recherche) qui a un protocole commencé, il s'ouvre automatiquement : sur la conduite là où tu t'étais arrêté si elle était en cours, sinon sur la phase en cours. Si plusieurs protocoles sont en cours, c'est le dernier modifié qui s'ouvre. « Fermer » te laisse sur la fiche de la personne."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.07 — conduire un protocole pas à pas"}</summary>
          <p>{"Dans un protocole démarré, « Conduire cette séance » affiche la phase étape par étape avec un chrono : tu passes à l'étape suivante, tu reviens en arrière ou tu en sautes une, tu notes des repères (phrase, émotion, à explorer, tâche, vigilance), tu lances ou envoies les tests et les carnets, tu coches les critères. « Quitter » garde la conduite en cours. À la séance suivante, la carte « Reprise » rappelle la dernière séance, les étapes passées, les repères à explorer, les critères non cochés, et l'état des envois (envoyé, pas encore reçu, reçu). La conduite est propre à l'écran des protocoles ; « Ouvrir Séance » y donne accès au centre de séance."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.06 — carnet « Repères entre les séances »"}</summary>
          <p>{"Nouveau carnet pour le protocole « Souvenir marquant ou trauma » : la personne note ce qui s'est réactivé (sans raconter le souvenir), l'intensité avant et après, ce qui l'a aidée, les cauchemars et ce qu'elle veut dire en séance. Envoi par lien comme les autres carnets. Trame à tester, à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.05 — carnets liés aux protocoles"}</summary>
          <p>{"Dans un protocole lancé, les phases avec « Carnets de suivi » proposent directement « Envoyer « le carnet » par lien » pour les carnets de ce protocole (sommeil, inquiétude, colère, etc.). « Autre carnet » ouvre la liste complète. Associations à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.04 — envoi d'un carnet depuis un protocole"}</summary>
          <p>{"Dans un protocole lancé, à côté de « Carnets de suivi », le bouton « Envoyer un carnet par lien » te laisse choisir le carnet puis ouvre la fenêtre d'envoi."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.03 — sauvegarde automatique : suppressions et vérification au lancement"}</summary>
          <p>{"Une personne supprimée sur un appareil est maintenant supprimée sur les autres : à chaque lancement, à chaque retour dans l'appli et toutes les 2 minutes, les 5 dernières sauvegardes automatiques de chaque destination (dossier, Drive) sont lues et fusionnées sans fenêtre, puis relues juste avant chaque nouvelle sauvegarde. Une suppression compte aussi comme une modification pour déclencher la sauvegarde. Si la même personne est modifiée plus tard sur un autre appareil, la version la plus récente l'emporte."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.02 — liens d'envoi dans les protocoles"}</summary>
          <p>{"Dans un protocole lancé, chaque test de la phase a maintenant « Envoyer par lien » à côté de « Ouvrir », et « Relever les réponses reçues » permet de récupérer ce que la personne a rempli. La fenêtre d'envoi s'ouvre au-dessus du protocole."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.01 — carnets par lien"}</summary>
          <p>{"Dans un carnet (sauf TCC-I), le bouton « Envoyer ce carnet par lien » crée un lien pour la personne : elle remplit le carnet sur son téléphone, garde ses notes sur son appareil et les envoie chiffrées quand elle veut (jusqu'à 60 envois, 30 jours). Tu les relèves avec « Relever les notes reçues » ; elles s'ajoutent au carnet du dossier. Les envois apparaissent dans la liste des tests du dossier, avec le nombre d'envois reçus."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 5.00 — tous les tests partent par lien"}</summary>
          <p>{"« Envoyer par lien » est maintenant ouvert à tous les tests, y compris BDI, BAI, ASRS (tes énoncés partent chiffrés avec le lien, jamais dans le code public, et restent en mémoire sur l'appareil de la personne) et « Mes parents et mon sport » (à toi de choisir selon le cas). Vérifie que ta licence autorise l'envoi en ligne des questionnaires sous licence."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.99 — protocole examen, concours, classe préparatoire"}</summary>
          <p>{"Nouveau protocole « Examen, concours, classe préparatoire » (thème Études, examens et concours, 9 contacts) : état des lieux, plan de travail en blocs, démarrage, anxiété d'épreuve, sommeil, répétition de l'épreuve, jour J, bilan. Trame à tester, à relire. Il se trouve aussi par la recherche de problématique (examen, concours, prépa, partiel)."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.98 — déplier, replier et chercher partout"}</summary>
          <p>{"Protocoles : thèmes repliables, « Toutes les phases » dans la fiche d'un protocole, Tout déplier et Tout replier. Carnets : onglets rangés par thème avec un champ de recherche. EMDR : exercices par catégorie repliable avec recherche. Outils de coaching : champ de recherche. Ma préparation : les blocs se replient, avec Tout déplier et Tout replier. La notice avait déjà sa recherche et ses rubriques."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.96 — liste des tests : tout déplier, tout replier"}</summary>
          <p>{"Deux boutons au-dessus des thèmes de la liste des tests ouvrent ou ferment tous les thèmes d'un coup."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.93 — chercher une problématique"}</summary>
          <p>{"Dans Outils de coaching et dans le centre de séance (en haut de la page des tests d'un client, en haut de « Ma préparation », dans « En séance » et dans le menu de la séance) : écris une problématique (sans nom de personne) et l'appli propose des protocoles, parcours, tests et carnets, avec les mots repérés. Si une clé IA est saisie, le bouton « Proposer avec l'IA » classe les pistes d'après ta phrase. Ce sont des hypothèses de travail, rien n'est enregistré."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.92 — attention de l'adulte (TDAH)"}</summary>
          <p>{"Nouveau protocole « Attention de l'adulte (TDAH) » dans Protocoles (17 contacts et 3 rappels) : cadre médical et coordination avec le psychiatre, organisation externe, blocs courts, démarrer et finir, impulsivité, sommeil, travail, relations. Trois carnets : Blocs de travail, Démarrer une tâche, Impulsivité et émotions. Tests sous licence : tu peux saisir les questions de ton ASRS (6 ou 18). Les protocoles organisation, habitudes, concentration et motivation indiquent les adaptations utiles. Aucun diagnostic, le traitement reste au psychiatre. Trame à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.91 — alcool : décision du psychiatre et rythme"}</summary>
          <p>{"Nouveau protocole « Alcool : protocole long » dans Protocoles (19 contacts, 3 rappels à 3, 6 et 12 mois) : un contact « décision du psychiatre » (sevrage, traitement, signes d'alerte), puis entretien motivationnel, analyse en chaîne, envies, situations à risque, milieu de travail, pensées permissives, cannabis associé, rechute, bilan intermédiaire et trousse de secours. Nouveau carnet « Consommation ». Rythme proposé : chaque semaine jusqu'au contact 9, tous les 15 jours jusqu'au 15, puis chaque mois. Trame à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.89 — TCC : protocoles, carnets et tests sous licence"}</summary>
          <p>{"Cinq protocoles TCC dans Protocoles (humeur basse, inquiétude, obsessions, anxiété sociale, pensées et croyances), en quatre phases : évaluer, expliquer, travail ciblé, bilan et rappels. Quatre carnets (SECCA, registre en cinq colonnes, journal d'activation, exposition aux sensations). Les protocoles existants gagnent l'analyse fonctionnelle, la mesure courte et la trousse de secours. Cabinet > Outils de coaching > Tests sous licence : tu saisis les énoncés de ton BDI et de ton BAI, ils restent sur cet appareil. Textes à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.88 — protocole « Coach : épuisement, émotions, contrôle et relations »"}</summary>
          <p>{"Nouveau protocole long dans Protocoles (thème Mentorat de coachs) : 17 séances à rythme mensuel pour un coach venu pour le privé et le professionnel. Il enchaîne arrêt de l'épuisement, colère et frustration, besoin de contrôle puis relations, avec des mesures de départ, un bilan à la séance 6 et un bilan final (outils du cabinet inclus). Trame de départ à valider."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.87 — respiration : le compte suit le souffle"}</summary>
          <p>{"Le chiffre affiché monte pendant l'inspiration (1, 2, 3…), descend pendant l'expiration (…3, 2, 1) et disparaît pendant les rétentions, où seul le point continue d'avancer."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.86 — respiration : un cycle = un tour du cercle"}</summary>
          <p>{"Sur les rythmes à deux temps (inspiration, expiration), un point fait un tour complet du cercle pendant un cycle : il part du haut, descend pendant l'inspiration et remonte pendant l'expiration. Les rythmes à trois et quatre temps gardaient déjà un tour de leur forme par cycle."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.85 — respiration : trois musiques au choix"}</summary>
          <p>{"Quand « Musique d'ambiance » est cochée, un menu propose Quiet Stream, Forest to Cosmos, Weightless Woodland ou la nappe douce générée sur l'appareil. Le fichier choisi est chargé à la sélection (environ 3 Mo), puis gardé pour fonctionner hors ligne ; la musique tourne en boucle, se met en pause avec l'exercice et s'éteint 5 secondes avant la fin."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.84 — respiration : musique d'ambiance et vibreur"}</summary>
          <p>{"Dans les réglages d'un exercice de respiration, la case « Musique d'ambiance » lance une nappe douce (créée sur l'appareil, sans fichier ni réseau), qui s'éteint 5 secondes avant la fin. Sur un téléphone qui vibre, les temps sont marqués par la vibration à la place des sons ; sinon les sons doux restent, plus discrets. La musique se met en pause avec l'exercice. Elle n'est pas activée dans les liens envoyés aux personnes."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.83 — respiration : une forme selon le rythme"}</summary>
          <p>{"Le guide de respiration change de forme selon le nombre de temps : cercle pour deux temps, triangle pour trois (4-7-8, 5-5-5, soupir cyclique), carré pour quatre (carrée 4-4-4-4). Un point fait le tour de la forme, un côté par temps ; le cercle intérieur continue de gonfler et de se vider."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.82 — respiration : affichage épuré"}</summary>
          <p>{"Dans les réglages d'un exercice de respiration, la case « Affichage épuré » ne garde que le cercle (sans silhouettes, halo ni ondes). Elle allège l'écran sur un téléphone qui saccade ; le choix est retenu sur l'appareil."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.81 — une seule fenêtre Google par session"}</summary>
          <p>{"La fenêtre « Sélectionnez un compte » de la sauvegarde sur Drive ne s'ouvre plus qu'une fois par session lorsqu'elle est lancée par l'appli. Le bouton de connexion des sauvegardes la rouvre quand tu le demandes."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.80 — le mot de passe de synchronisation se saisit sur la page"}</summary>
          <p>{"Sur la page « Coachs accompagnés », un encart demande le mot de passe de synchronisation (à choisir et confirmer sur l'appareil qui a les clés, à saisir sur les autres), au lieu d'une fenêtre que certains navigateurs bloquent."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.79 — tes clés de coachs suivent d'un appareil à l'autre"}</summary>
          <p>{"Les clés qui servent à lire les documents et retours de tes coachs accompagnés sont maintenant déposées sur le serveur, chiffrées avec un mot de passe de synchronisation que tu choisis une fois (le serveur ne peut pas les lire). Sur un nouvel appareil, ouvre la page « Coachs accompagnés » : l'appli te demande ce mot de passe et retrouve toutes les clés, sans manipuler de lien. Il n'est pas récupérable si tu l'oublies. Pour les accès créés avant cette version, ouvre la page une fois sur l'appareil où se trouvent les clés."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.78 — « Copier le lien » partout"}</summary>
          <p>{"Le bouton « Copier le lien » est de nouveau proposé sur téléphone comme sur ordinateur, pour les tests envoyés par lien et pour la respiration, dans ton espace comme dans celui des coachs. Le bouton « Mail » reste sur ordinateur."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.77 — bouton « Envoyer par mail » pour les coachs"}</summary>
          <p>{"Après la création d'un accès ou d'un nouveau lien, « Envoyer par mail » ouvre ta messagerie avec l'adresse du coach, l'objet, le texte et le lien déjà remplis : il ne reste qu'à envoyer. « Copier le mail » reste disponible."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.76 — textes de mail avec les liens"}</summary>
          <p>{"Après la création d'un accès ou d'un nouveau lien, un bouton « Copier le mail » copie un texte prêt à coller (objet, explication, rappel de garder le lien) avec le lien. Le message qui accompagne le lien d'un test envoyé à un athlète est plus complet : réponses chiffrées, lien à usage unique, accord d'un parent pour un mineur."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.75 — textes juridiques et compléments de la préférence motrice"}</summary>
          <p>{"Les conditions d'utilisation et la politique de confidentialité des coachs décrivent maintenant la copie automatique chiffrée (nouvelle version : chaque coach les accepte de nouveau). La copie est supprimée avec l'accès ou à son renouvellement. La page « Préférence motrice » reçoit la poussée isométrique, les échauffements par profil et les repères de course du guide (niveau « À tester »)."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.74 — préférence motrice complétée, consignes par profil"}</summary>
          <p>{"La page « Préférence motrice et biomécanique » reprend ton guide ActionTypes : coordination du tronc, ouverture des coudes, axe moteur, main et œil directeur, orientation psychomotrice, avec les protocoles d'observation et un tableau de consignes selon le profil, plus une case « Consigne retenue ». Tout est niveau « À tester », hors cabinet. Deux exercices de focalisation externe s'ajoutent aux habiletés (automatismes)."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.73 — copie automatique chiffrée des données du coach"}</summary>
          <p>{"Les données du coach (trame, brouillons, passations) sont maintenant copiées automatiquement sur le serveur, chiffrées sur son appareil avec la clé de son lien : le serveur ne peut pas les lire. En ouvrant son lien sur un autre appareil, le coach retrouve ses données ; si deux appareils diffèrent, il choisit. La sauvegarde en fichier reste disponible. Sans clé dans le lien (anciens liens), rien n'est envoyé. Les textes juridiques sont à ajuster : ils disent encore que les données restent sur l'appareil."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.71 — « Comment ça marche » à jour et rappel de garder le lien"}</summary>
          <p>{"L'aide « Comment ça marche » du coach décrit maintenant l'envoi de la trame de départ (une fois) puis des problématiques (une à une). Elle rappelle de garder le lien personnel, seul accès à l'espace, et de le rouvrir en entier sur chaque appareil ; le même rappel figure près de la sauvegarde et sur l'écran qui affiche le lien à la création."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.70 — la trame de départ ne s'envoie qu'une fois, sur tous les appareils"}</summary>
          <p>{"Dès que ta trame de départ est reçue, le serveur refuse un second envoi, même depuis un autre appareil, et le coach y est renvoyé vers ses problématiques. Pour autoriser un nouvel envoi (par exemple si tu veux une nouvelle version), utilise « Autoriser un nouvel envoi de la trame » sur la page « Accès et abonnements ». Les coachs en ancien parcours ne sont pas concernés."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.69 — rappel de sauvegarde sur l'accueil du coach"}</summary>
          <p>{"L'accueil du coach affiche une carte « Pense à sauvegarder tes données » tant qu'il a des données sans sauvegarde, ou si sa dernière sauvegarde a plus de 30 jours. Elle disparaît après une sauvegarde et n'apparaît pas s'il n'a rien saisi."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.68 — nouveau lien d'un coach : ses données ne sont plus perdues"}</summary>
          <p>{"Quand tu renouvelles le lien d'un coach, ses données restaient sur son appareil mais n'étaient plus visibles avec le nouveau lien. Désormais, en ouvrant le nouveau lien sur le même appareil, il peut reprendre ses données (il choisit). Sur un autre appareil, il lui faut toujours sa sauvegarde. La confirmation de renouvellement le rappelle."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.67 — « Mentorat de coachs » dans toute l'appli"}</summary>
          <p>{"Le nom « Accompagnement de coachs » devient « Mentorat de coachs » (espace, titres, catalogue des tests, protocole, sport « Coach »). Les trames d'accompagnement, les tests, les textes juridiques et « coach accompagné » ne changent pas."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.66 — l'espace des coachs s'appelle « Mentorat »"}</summary>
          <p>{"Le nom « Tutorat » de la 4.65 est remplacé par « Mentorat » (suivi individuel par un pair expérimenté) sur l'accueil, le menu, l'en-tête et le lien de retour. Les textes juridiques et l'expression « coach accompagné » ne changent pas."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.65 — l'espace « Accompagnement » devient « Tutorat »"}</summary>
          <p>{"Le nom de l'espace des coachs s'affiche désormais « Tutorat » sur l'accueil, dans le menu, l'en-tête et le lien de retour. Les textes juridiques et l'expression « coach accompagné » ne changent pas."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.64 — en-tête du coach accompagné sur petit écran"}</summary>
          <p>{"Sur un très petit écran (320 px), l'en-tête de l'espace du coach accompagné ne dépasse plus : le titre et la ligne d'accès passent à la ligne et le bouton « Accueil » reste visible."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.63 — accueil du coach accompagné, boutons de retour, nettoyage"}</summary>
          <p>{"Un coach accompagné a maintenant une seule entrée « Ma trame » : la trame de départ d'abord, puis ses problématiques une à une, avec une carte « Ta prochaine étape » en haut de son accueil. Tous les liens de retour sont de vrais boutons. L'adresse de contact des textes juridiques et de la page de paiement est darius@mentalwin.fr. Le code inutilisé a été retiré, sans changement visible."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.62 — « Accès des coachs » et lien avec le dossier"}</summary>
          <p>{"La page « Coachs accompagnés » s'appelle maintenant « Accès des coachs » : elle gère les liens, les offres, les tests ouverts et les retours reçus. Sur chaque carte d'accès, « Ouvrir son dossier » mène au dossier du coach dans l'espace Mentorat ; dans ce dossier, « Gérer son accès » revient à sa carte d'accès."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.53 — coachs accompagnés : trame de départ puis une problématique à la fois"}</summary>
          <p>{"Un coach accompagné remplit d'abord une trame de départ (mise en route, identité, diagnostic, bilan), envoyée une seule fois, puis envoie ses problématiques une par une (les 17 proposées, ou « Autre » avec un nom). Chaque envoi est chiffré et ne se renvoie plus : le coach modifie lui-même ses documents. Dans la page « Coachs accompagnés », le bouton « Parcours de la trame » garde l'ancienne trame d'un coach déjà analysé (comme Rose) en consultation seule : il n'envoie alors que des problématiques. Dans son dossier, « Copier pour mes skills (Claude, Gemini) » sur une trame de départ lance le skill de squelette, sur une problématique le skill de problématique avec la carte du fil et le kit d'outils tirés de son squelette déjà livré."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.52 — complément de trame : plus besoin du Drive"}</summary>
          <p>{"« Préparer le complément » ajoute au texte la carte du fil, le kit d'outils et le tableau des problématiques tirés de la trame déposée dans les documents du coach accompagné. Claude n'a plus à les chercher dans le Drive."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.51 — complément de trame : fiches déjà déposées"}</summary>
          <p>{"« Préparer le complément » reconnaît les problématiques déjà livrées d'après les fiches déposées dans « Documents du coach accompagné » (titre « Fiche — Prénom — problématique »). Plus besoin de marquer la trame comme analysée pour un coach déjà livré, comme Rose. Il faut être en ligne, avec la clé du lien sur cet appareil."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.50 — coachs accompagnés : complément de l'analyse de trame"}</summary>
          <p>{"Dans le dossier d'un coach accompagné, sous chaque trame reçue : « Marquer comme analysée » enregistre ce qui a été livré. Ensuite, « Préparer le complément » compare la nouvelle trame à cette analyse (problématiques nouvelles, écrits modifiés, disparues) et copie un texte à coller dans Claude avec le skill complément. Rien n'est envoyé au coach accompagné."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.49 — respiration guidée : personne assise plus présente"}</summary>
          <p>{"La personne assise est un peu moins transparente, tout en restant fondue dans le fond."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.48 — respiration guidée : personne assise plus fondue"}</summary>
          <p>{"La personne assise est plus discrète et ses bords s'estompent dans le fond ; seul le ventre ressort."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.47 — respiration guidée : mise en page équilibrée"}</summary>
          <p>{"Plus de chevauchement entre les silhouettes, l'anneau, le bouton Pause et la personne assise, et le ventre s'illumine nettement plus."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.46 — respiration guidée : ton image de personne assise"}</summary>
          <p>{"L'image de la personne assise remplace le dessin simple : son ventre s'illumine à l'inspiration, dans la couleur de la phase."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.45 — respiration guidée : personne assise et silhouettes en haut"}</summary>
          <p>{"Les silhouettes passent en haut de l'écran. En bas, une personne assise a le ventre qui s'illumine à l'inspiration et s'éteint à l'expiration, dans la couleur de la phase."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.44 — silhouettes en bas de la respiration guidée"}</summary>
          <p>{"L'image des silhouettes de l'appli s'affiche, en fondu, au bas de l'écran pendant l'exercice."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.43 — respiration guidée : écriture plus fine"}</summary>
          <p>{"« Inspire » et « Expire » s'écrivent en lettres fines et espacées, et le décompte est plus grand et plus léger."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.42 — respiration guidée : fond, ondes et pauses"}</summary>
          <p>{"Un fond lumineux respire avec le cercle, des ondes s'éloignent pendant l'expiration et le halo pulse doucement pendant les pauses. Tout est coupé si l'appareil demande de réduire les animations."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.41 — respiration guidée plus vivante"}</summary>
          <p>{"Le cercle change de couleur selon la phase (bleu à l'inspiration, ton chaud à l'expiration, violet pendant les pauses), un halo doux l'accompagne et un anneau se remplit pendant chaque phase pour voir le temps qui reste sans compter."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.40 — photo du coach accompagné en haut de son portail"}</summary>
          <p>{"Dans le portail, la photo choisie dans « Ma photo » remplace l'initiale en haut de la page, tout de suite, même si l'envoi à l'accompagnant échoue (message distinct dans ce cas)."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.39 — photos plus grandes, aussi dans la page des tests"}</summary>
          <p>{"La photo est plus grande dans le profil et dans la carte d'un coach accompagné, et elle s'affiche en tête de la page des tests de la personne."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.38 — photos dans le profil et dans les cartes des accompagnés"}</summary>
          <p>{"La photo d'une personne s'affiche maintenant en tête de son profil (à la place des initiales) et, dans la page « Coachs accompagnés », en haut de la carte ouverte d'un coach, quand son dossier porte une photo."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.37 — aide du portail des coachs accompagnés : envoyer un lien"}</summary>
          <p>{"L'aide « Comment ça marche » du portail d'un coach accompagné explique maintenant comment envoyer un test par lien et, en accès complet, un exercice de respiration (bouton « Partager », avec Copier le lien et Mail sur ordinateur)."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.36 — Partager : Copier et Mail sur ordinateur"}</summary>
          <p>{"Sur ordinateur, le menu de partage de Windows ne propose que les applications installées : « Copier le lien » et « Mail » sont de nouveau à côté de « Partager ». Sur téléphone, seul « Partager » reste."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.35 — correction : lien d'un exercice de respiration partagé depuis un portail de coach accompagné"}</summary>
          <p>{"Un exercice de respiration partagé depuis le portail d'un coach accompagné générait un lien cassé (adresse du portail au lieu de la page de respiration). Le lien pointe maintenant toujours vers la page de respiration autonome."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.34 — un seul bouton Partager"}</summary>
          <p>{"Pour envoyer un lien de test ou un exercice de respiration, il ne reste que le bouton « Partager » : il ouvre le menu de partage de l'appareil (WhatsApp, SMS, mail, etc.). Sur un ordinateur sans menu de partage, le même bouton copie le lien."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.33 — Après le sport, Mon plan colère, deux nouvelles fiches de méthode"}</summary>
          <p>{"Test « Après le sport » (20 affirmations, 4 dimensions : identité en dehors du sport, projet, soutien, vécu du changement) pour un changement de club ou de catégorie ou une fin de carrière, avec deux questions écrites facultatives ; envoi par lien possible. Outil « Mon plan colère » (déclencheur, premier signal, geste de pause, « si… alors… », réparation, efficacité de 0 à 10 à refaire à chaque essai). Deux fiches de méthode dans la boîte à outils : « Dire les choses à un coéquipier ou à un proche » et « Préparer l'échange avec ses parents ». Formulations génériques et niveau « À tester », à relire et à adapter par sport."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.32 — comparer les accès, portail installable à part"}</summary>
          <p>{"Page « Coachs accompagnés » : le bouton « Comparer les accès » met les accès côte à côte (offre, niveau, groupes, outils ouverts), avec les points communs et les différences. Le portail d'un coach accompagné (/superv/) a maintenant son propre manifeste : il peut s'installer sur un appareil où ADN Win est déjà installée. Chaque portail garde un seul code d'accès par navigateur : pour tester plusieurs accès à la fois, utilise un profil de navigateur par accès."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.31 — envoyer un exercice de respiration : Partager, WhatsApp, SMS, mail"}</summary>
          <p>{"Dans la fenêtre d'un exercice de respiration (chez toi comme chez un coach accompagné), à côté de « Copier le lien » : Partager, WhatsApp, SMS et Mail, avec le lien de l'exercice (rythme et durée choisis) dans le message."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.30 — envoi d'un lien : Partager, WhatsApp, SMS, mail"}</summary>
          <p>{"Quand on crée un lien pour un athlète (portail du coach accompagné compris), l'écran du lien propose toujours Copier, Partager (menu de partage du téléphone), WhatsApp, SMS et mail, même sans numéro ni adresse saisis. Pour un lien d'équipe : Copier, Partager et WhatsApp."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.29 — correction : bilan et exemple s'ouvrent chez le coach accompagné"}</summary>
          <p>{"Dans « Mes documents », le bilan et l'exemple travaillé que tu déposes ne s'ouvraient pas : le bouton « Ouvrir » ramenait à la liste. C'est corrigé ; la trame et les retours de problématique s'ouvraient déjà."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.28 — nouveau vocabulaire : coach accompagné"}</summary>
          <p>{"L'espace des coachs prend le nom « Accompagnement de coachs » (devenu « Mentorat » depuis la 4.65), et la personne suivie devient un « coach accompagné » (page « Coachs accompagnés »). Le changement touche les écrans, le portail des coachs, les tests, les conditions d'usage et la politique de confidentialité. Les liens déjà envoyés et les données restent valables. Les conditions d'usage ont une nouvelle version : chaque coach accompagné les accepte de nouveau à sa prochaine ouverture."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.27 — blessure en trois protocoles, nouveaux carnets, 14 jours entre séances"}</summary>
          <p>{"La blessure se suit maintenant en trois protocoles : « Blessure 1 : l'arrêt et l'état d'esprit », « Blessure 2 : préparer le retour » et « Blessure 3 : le retour au jeu ». L'ancien protocole reste ouvert pour les suivis déjà commencés. Cinq carnets s'ajoutent : Colère, Concentration, Motivation, Semaine (organisation) et Ancre, rappelés au premier contact du protocole concerné. Les protocoles conseillent au moins 14 jours entre deux séances (sauf tabac, insomnie, phobie, trauma et panique, qui restent hebdomadaires). Trames à tester, à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.26 — parcours et protocoles revus avec les nouveaux outils"}</summary>
          <p>{"Les 33 protocoles et les parcours athlète, cabinet et accompagnement proposent maintenant les outils ajoutés depuis : décider sous pression, dans quel mode suis-je, changer une pensée (SWITCH), S.W.O.T, valeurs, stratégie du succès, vélo, pouls de la semaine, bien-être (WHO-5), alliance, préparer et après la séance, et le bilan d'accompagnement en dernier contact. Le Carnet de confiance est rappelé dans les protocoles de confiance. Les contacts sont plus chargés : tu choisis ce que tu utilises. Trames à tester, à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.25 — bilan et exemple déposés pour un coach accompagné"}</summary>
          <p>{"Coachs accompagnés : en plus de la trame et des 20 retours de problématique, tu peux déposer un « Bilan » et un « Exemple travaillé » (fichiers HTML, chiffrés comme les autres). Le coach accompagné les retrouve dans « Mes documents », sous « Mon bilan » et « Exemple travaillé ». Chaque document déposé a un bouton « Ouvrir » pour le consulter en séance sans passer par un fichier. Tu peux aussi garder son « Tableau de bord praticien » (HTML, 300 Ko maximum) : il reste dans son dossier sur ton appareil, jamais envoyé en ligne ni visible par lui."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.24 — Carnet de confiance, entretien de départ, bilan d'accompagnement"}</summary>
          <p>{"Carnets de suivi : nouveau « Carnet de confiance » (une réussite, ce qui a été fait, une note de 0 à 10, la phrase dite), à remplir après chaque entraînement ou match. Protocoles : « Entretien de départ semi-directif », trame de premier entretien. Bilan d'accompagnement : deux questions sur le ressenti des séances. Trames à tester, à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.23 — ancrage hypnotique, version longue"}</summary>
          <p>{"Imagerie, section Auto-hypnose : « Ancrage hypnotique en 4 phases, version longue (script de Darius) » : ton script complet en six temps (induction, approfondissement, état de lucidité sous pression, ancrage pouce-index avec le mot « Clair », test à froid et projection, sortie). Deux formulations adoucies (mécanisme neuronal, « calme chirurgical » et « carburant pur »). Niveau « À tester »."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.22 — entraînement sous pression, ancrage hypnotique en 4 phases"}</summary>
          <p>{"Boîte à outils du coach sportif : fiche « Entraînement sous pression : les 4 leviers » (temps, enjeu léger, charge mentale, fatigue courte ; règle des 70 à 80 % de réussite ; pas de gage physique pour un mineur, pas d'apnée après un effort). Imagerie, section Auto-hypnose : « Ancrage hypnotique en 4 phases » (induction, approfondissement et état cible, pose de l'ancrage, test à froid et projection). Niveau « À tester », seuils non sourcés, textes à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.21 — imagerie : action en 4 phases, reprise d'un geste, reprise après une erreur"}</summary>
          <p>{"Trois scripts dans Imagerie mentale, thème « Geste et reprise » : « Répéter une action en 4 phases » (se centrer, regarder au ralenti de l'extérieur, vivre de l'intérieur à vitesse réelle, ancrer), « Reprendre un geste ou une capacité » (après un arrêt, dans le cadre validé par l'équipe soignante, sans correction technique) et « Reprendre après une erreur » (stop, rembobiner, repérer le point de bascule, ajuster, rejouer, ancrer). Le premier est en niveau « Plausible » (source non vérifiée), les deux autres en « À tester ». Textes à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.20 — Mes 5 leviers dans les parcours, et comparaison avec le bilan"}</summary>
          <p>{"Dans les parcours « Avant la compétition » et « Après la compétition », « Mes 5 leviers » et « Mon bilan de mes 5 leviers » sont proposés. Dans le résultat du bilan (vue praticien), un nouveau bloc « Prévu la veille et appliqué » met en regard, pour chaque levier, ce que l'athlète avait écrit dans sa fiche d'avant-match et la note qu'il se donne après. Pas de radar, la fiche d'avant n'ayant pas de note. Hypothèses de travail."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.19 — valeurs, stratégie du succès, phrases à éviter, W.I.N."}</summary>
          <p>{"Fiche « Mes valeurs et mes atouts » (7 questions) et fiche « Ma stratégie du succès » (trois succès en cinq temps, modèle commun, objectif à venir) : thème Bilans généraux, 12 sports, cabinet et coach. Dans la boîte à outils du coach sportif, la fiche « 12 phrases à éviter, et quoi dire à la place ». Dans le protocole Concentration, W.I.N. (« Qu'est-ce qui est important maintenant ? ») et des réponses-types écrites à l'avance. Niveau « À tester », formulations à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.18 — mode du moment, observer / hypothèse, rappels de sécurité EMDR"}</summary>
          <p>{"Fiche « Dans quel mode suis-je ? » (performance, récupération, survie, inhibition ; thème Compétition, 12 sports et cabinet). Fiche « Observer, hypothèse, vérifier, adapter » pour les coachs accompagnés (espace Mentorat). Dans la Stimulation EMDR (cabinet), une carte « Rappels de sécurité » : ressourcer d'abord, titration, pendulation, décharge, orientation en cas de trauma réel. Niveau « À tester », formulations à relire ; source des rappels EMDR non vérifiée."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.17 — guide du premier entretien"}</summary>
          <p>{"Dans Séance, « Ma préparation », un guide en 10 temps pour le premier entretien (cadre, situation, vérifier la demande, recadrage avec les cinq pourquoi, futurisation, projection, nécessité d'action, switch, ton approche, agenda), avec une note par temps. Les notes restent dans le dossier, jamais envoyées à l'IA ni montrées à la personne. Formulations adaptées à l'athlète, au client et au coach, à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.16 — sources Ellis et Hofmann"}</summary>
          <p>{"La page Sources ajoute Ellis (1962, modèle ABC) et Hofmann et coll. (2012, efficacité de la TCC) pour la fiche « Changer une pensée (SWITCH) ». Références écrites de mémoire, à vérifier."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.15 — fiche « Changer une pensée (SWITCH) »"}</summary>
          <p>{"Fiche écrite sans note en trois temps : l'ancien système (situation, pensée, émotions, actions, résultat), la remise en question de la pensée (certitude, autres, utilité), puis la construction à rebours (résultat souhaité, actions, état, nouvelle pensée) relue dans l'ordre. Thème Compétition, 12 sports, cabinet et coach, envoi par lien possible. Niveau « À tester », formulations à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.14 — SMART : évaluer, réajuster, qui je deviens"}</summary>
          <p>{"Le test « Qualité de mon objectif (SMART) » ajoute trois questions écrites : comment et quand l'athlète fera le point, ce qu'il change si ça n'avance pas, et la personne qu'il devient en atteignant l'objectif. Pas de note, pas d'effet sur les scores. Niveau « À tester », formulations à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.13 — respiration d'urgence 1-6-1"}</summary>
          <p>{"Nouveau rythme « Urgence 1-6-1 » dans la respiration, thème Se calmer : 1 minute, 6 respirations de 5 secondes, une seule fois. Niveau « Plausible »."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.12 — fiches « Décider sous pression » et « Mon analyse S.W.O.T »"}</summary>
          <p>{"Deux fiches écrites sans note, thème Compétition, 12 sports et cabinet, envoi par lien possible. Décider sous pression : six étapes (faits, options, risques, décision, exécution, contrôle), utilisable en version rapide ou longue. Mon analyse S.W.O.T : forces et faiblesses, opportunités et menaces, les quatre stratégies croisées et une première action. Niveau « À tester », formulations à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.11 — protocole Stress enrichi"}</summary>
          <p>{"Le protocole Stress ajoute la lecture d'une source de stress (contrôle, imprévu, nouveauté, ego), la relecture de l'activation du corps avant l'échéance (la nommer excitation si la personne s'y retrouve) et une séquence en 6 temps (repos, observation, acceptation, respiration, recentrage, redressement). Deux sources en niveau « Plausible ». Une vigilance précise de ne pas minimiser une anxiété importante."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.10 — protocole Ancrage enrichi"}</summary>
          <p>{"Le protocole « Retrouver vite un état utile (ancre) » ajoute le repérage des signaux d'alerte personnels, la mission du poste et ses distractions, une séquence courte (signal, respiration, déclencheur, retour à la tâche) et un test du moment où elle est lancée. Niveau « À tester »."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.09 — test « Mon bilan de mes 5 leviers »"}</summary>
          <p>{"Suite de la fiche de la veille, à remplir après le match : cinq notes de 0 à 10 (objectif, points clés, laisser agir, s'accrocher, mantra) avec commentaire facultatif, un radar à cinq branches, puis ce que l'athlète retient et sa décision pour la prochaine fois. Thème Compétition, 12 sports et cabinet, envoi par lien possible. Niveau « À tester »."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.08 — test « Mes 5 leviers pour le prochain match »"}</summary>
          <p>{"Nouvelle fiche courte (10 minutes, sans note) à remplir la veille : objectif, points clés, ce que je laisse agir, ce à quoi je m'accroche, mantra. Thème Compétition, 12 sports et cabinet, envoi par lien possible. Exemples par famille de sport écrits par l'appli, niveau « À tester », à relire."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.07 — protocole Habitudes durables"}</summary>
          <p>{"Nouveau protocole standard « Habitudes durables » (menu Protocoles, thème Motivation et engagement) : choisir un geste précis, trouver ce qui manque (envie, facilité ou signal de départ), rendre le geste très petit, le greffer sur une routine, célébrer, puis ajuster. Trois contacts et un bilan facultatif. Niveau « À tester » : trame de départ à valider."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.06 — photo ou initiales dans l'en-tête du coach accompagné"}</summary>
          <p>{"Une fois sa photo envoyée, le coach accompagné la voit à gauche du titre de son espace. Sans photo, ses initiales s'affichent."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.05 — photo envoyée par le coach accompagné"}</summary>
          <p>{"Chaque coach accompagné ou athlète suivi trouve « Ma photo » dans ses outils : la photo est réduite sur son appareil (192 px), envoyée chiffrée, et appliquée à son dossier quand tu relèves les retours. Pour un mineur, l'écran rappelle l'accord du représentant légal."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.03 — dossiers des coachs accompagnés créés d'office"}</summary>
          <p>{"Dès que tu ouvres la page Coachs accompagnés, chaque accès a son dossier même sans premier retour : les coachs dans l'espace Mentorat, les athlètes suivis dans l'espace Athlètes (sport à choisir dans la fiche)."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.02 — espace Accompagnement mis à jour"}</summary>
          <p>{"Dans le dossier d'un coach accompagné, sa trame reçue propose un bouton « Démarrer : … » pour chaque problématique qu'il a renseignée (17 possibles), et la fiche du moment choisie dans Coachs accompagnés s'affiche. La page Outils de l'espace Mentorat ouvre aussi les protocoles. Une trame déjà reçue doit être redéposée par le coach pour afficher les boutons."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.01 — changer le public d'un accès athlète"}</summary>
          <p>{"Dans la carte d'un accès « Athlète suivi », « Public de l'accès » permet de passer de adulte à mineur (ou l'inverse). La personne, ou le parent, doit alors accepter de nouveau les conditions correspondantes ; le lien reste le même."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 4.00 — Athlète suivi mineur (contrat avec les parents)"}</summary>
          <p>{"À la création d'un accès « Athlète suivi », le champ Public permet de choisir Mineur. Le lien est alors à envoyer au parent : c'est lui, représentant légal, qui accepte les conditions (nouveau texte /cgu-mineur/, à faire valider) et paie ; l'enfant utilise ensuite l'appli. Les questions réservées aux majeurs sont masquées, le message d'orientation en cas de détresse cite le 119 et un adulte de confiance, aucune analyse IA sans accord écrit du parent. Le contrat entre toi et les parents reste hors de l'appli. Le public se choisit à la création seulement."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.99 — protocole en un clic depuis le suivi de l'athlète"}</summary>
          <p>{"Dans la fiche « Suivi de l'athlète » de son dossier, un bouton « Démarrer : … » par thème renseigné de sa trame ouvre l'écran Protocoles sur le bon protocole (reprend celui en cours s'il existe)."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.98 — protocoles de ta trame des 17 problématiques"}</summary>
          <p>{"Dix protocoles ajoutés : stress, organisation, communication, soutien, pression des parents, pression du coach ou du club, ancre, blessure et retour au jeu, erreur et rebond, place dans le groupe. Les sept autres problématiques de ta trame avaient déjà le leur (confiance, préparation de compétition, colère, fatigue, concentration, motivation, transition). Chaque protocole suit ta trame : contact 1 état des lieux, contact 2 « je fais » (séance 4), contact 3 « j'analyse, je propose » (séance 5), contact 4 bilan. Trames à valider par toi, sources à vérifier."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.97 — protocoles des problématiques de l'athlète"}</summary>
          <p>{"Cinq protocoles standards ajoutés (concentration, motivation et régularité, relations dans le sport, perfectionnisme, équilibre de vie). Avec ceux qui existaient (stress et préparation, confiance et erreur, colère, fatigue), chaque thème de la trame de l'athlète a un protocole ; la fiche « Suivi de l'athlète » indique pour chaque thème renseigné le protocole à utiliser. Trames à valider par toi, sources à vérifier."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.96 — contenu du forfait « Athlète suivi » dans les conditions"}</summary>
          <p>{"Nouvel article 2 bis : une visio d'une heure par mois (ou deux de 30 minutes), visio en plus facturée à part, annulation 24 h avant, pas de report, pas d'engagement de résultat. Les athlètes doivent réaccepter les conditions. Texte à faire valider juridiquement (délai de 24 h et règle de report à confirmer par toi)."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.95 — fiche du moment choisie par toi"}</summary>
          <p>{"Plus de fiche par mois : dans la carte d'un coach accompagné, tu choisis la fiche du moment, qui reste affichée tant que tu n'en changes pas (« Ma fiche du moment »). Quand il la coche, tu reçois « fait » chiffré dans son dossier. Les neuf fiches actuelles sont des exemples à relire ; pour en ajouter, me donner le contenu."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.94 — Préparer ma visio (athlète suivi)"}</summary>
          <p>{"Dans « Mon suivi », l'athlète prépare chaque séance à distance en 5 minutes (état, faits, difficultés, objectif, question). Elle arrive chiffrée dans son dossier."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.93 — suivi de l'athlète dans son dossier"}</summary>
          <p>{"Le dossier d'un athlète suivi affiche en tête une fiche « Suivi de l'athlète » : tendance de son pouls et de ses débriefs, trame reçue. Calcul local, rien n'est envoyé."}</p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 3.92 — trame et boîte à outils de l'athlète suivi (étape 2)"}</summary>
          <p>{"« Ma trame : mes difficultés et mes objectifs » : l'athlète décrit son contexte, dix thèmes (confiance, stress, émotions, concentration, erreurs, motivation, relations, récupération, perfectionnisme, équilibre) et ses attentes ; elle arrive chiffrée chez toi comme ses autres réponses, sans note. Elle est la deuxième étape de son parcours. « Ma boîte à outils » : six fiches courtes à utiliser seul. Textes à relire."}</p>
        </details>
        <details className="card tm-help" open>
          <summary>{"Principe de l'appli"}</summary>
          <p>
            {
              "ADN Win sert à préparer, mener et suivre tes accompagnements. Tout fonctionne sans connexion et les données restent "
            }
            <b>{"sur cet appareil"}</b>
            {
              " : pas de compte, rien n'est envoyé en ligne, sauf deux cas que tu déclenches toi-même : l'envoi d'un test par lien (réponses chiffrées) et l'IA, seulement si tu ajoutes une clé dans Réglages (sans clé, les fonctions IA sont masquées)."
            }
          </p>
          <p>
            {"L'accueil range tout en trois groupes. "}
            <b>{"Espaces"}</b>
            {" : "}
            <b>{"Athlètes"}</b>
            {" (un dossier par athlète : bilan, tests, documents ; parents), "}
            <b>{"Mentorat"}</b>
            {" (coachs) et "}
            <b>{"Cabinet"}</b>
            {" (clients hors sport), et "}
            <b>{"Animation en entreprise"}</b>
            {" (missions et ateliers). "}
            <b>{"Outils"}</b>
            {" : "}
            <b>{"Séance"}</b>
            {" (le centre de séance est en tête de l'accueil), "}
            <b>{"Respiration guidée"}</b>
            {". "}
            <b>{"Gérer"}</b>
            {" : "}
            <b>{"Coachs accompagnés"}</b>
            {", "}
            <b>{"Réglages et sauvegarde"}</b>
            {" et la "}
            <b>{"Notice"}</b>
            {"."}
          </p>
        </details>
        <details className="card tm-help">
          <summary>{"Accueil, en-tête et recherche"}</summary>
          <ul>
            <li>
              <b>{"Accueil"}</b>
              {
                " : le champ de recherche, puis les rappels quand il y a lieu (test à reprendre, réponses attendues par lien, retest proche, sauvegarde trop ancienne), la carte "
              }
              <b>{"Séance"}</b>
              {" (chrono quand une séance est en cours), les "}
              <b>{"Espaces"}</b>
              {", les "}
              <b>{"Outils"}</b>
              {" et "}
              <b>{"Gérer"}</b>
              {". Touche un rappel pour y aller."}
            </li>
            <li>
              <b>{"Rechercher une personne"}</b>
              {
                " : le champ en haut de l'accueil ; partout ailleurs, la loupe de l'en-tête (ou Ctrl+K sur ordinateur). Elle cherche dans tous les dossiers (athlètes, clients, coachs, parents), sans tenir compte des accents ni des majuscules ; un parent se retrouve aussi par le nom de son enfant. Sans rien taper, la loupe montre les dossiers modifiés récemment. Touche le nom pour ouvrir le dossier ; "
              }
              <b>{"Tests"}</b>
              {" ouvre ses questionnaires ; "}
              <b>{"Séances"}</b>
              {
                " ouvre l'historique de ses séances. Entrée ouvre le premier résultat. Chaque liste garde aussi sa propre recherche."
              }
            </li>
            <li>
              <b>{"En-tête"}</b>
              {
                " : la flèche ramène à la destination indiquée (liste, dossier, accueil). Le titre de la page et le nom de la personne restent lisibles. Sur tablette et ordinateur, le sélecteur d’espace permet de changer d’activité. La loupe ouvre la recherche ; "
              }
              <b>{"Séance"}</b>
              {" ouvre le centre de séance et affiche le chrono quand une séance est en cours. La Respiration guidée, les carnets, les protocoles, les réglages et la notice sont dans "}
              <b>{"Plus"}</b>
              {
                " (et dans le rail de gauche sur ordinateur, qui montre les mêmes groupes). Le fil d’Ariane reste sous l’en-tête sur grand écran."
              }
            </li>
            <li>
              <b>{"Barre du bas"}</b>
              {" : quatre onglets, toujours les mêmes : "}
              <b>{"Accueil"}</b>
              {", "}
              <b>{"Athlètes"}</b>
              {" (ou "}
              <b>{"Coachs"}</b>
              {", "}
              <b>{"Clients"}</b>
              {"), "}
              <b>{"Dossier"}</b>
              {" (ou "}
              <b>{"Tests"}</b>
              {") et "}
              <b>{"Plus"}</b>
              {". "}
              <b>{"Plus"}</b>
              {
                " réunit les documents, les outils et les réglages de l'espace où tu te trouves."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Premiers pas"}</summary>
          <ol>
            <li>
              {
                "Sur l'accueil, ouvre un espace et crée la personne (« + Nouvel athlète », « + Nouveau client », « + Nouveau coach »). Pour un athlète, renseigne le nom et le sport, puis choisis bilan, test ou séance. Les autres informations sont facultatives."
              }
            </li>
            <li>
              {
                "Pour installer l'appli sur l'écran d'accueil du téléphone : Réglages, rubrique installation."
              }
            </li>
            <li>
              {
                "Fais régulièrement une sauvegarde complète, chiffrée par un mot de passe (voir « Sauvegarde, fusion et sécurité »)."
              }
            </li>
          </ol>
        </details>
        <details className="card tm-help">
          <summary>{"Centre de séance (Séance)"}</summary>
          <ul>
            <li>
              {"La carte "}
              <b>{"Séance"}</b>
              {" de l’accueil, ou le bouton "}
              <b>{"Séance"}</b>
              {
                " dans l’en-tête, ouvre le centre de séance. Il porte sur la personne choisie (« Changer de personne » ouvre la recherche). Le bouton signale la séance active avec son chrono et permet de la reprendre."
              }
            </li>
            <li>
              <b>{"Ma préparation"}</b>
              {
                " : charge le fichier HTML de la préparation faite avec Claude (skill « préparation de séance »), ou colle son contenu. Le bouton "
              }
              <b>{"Ouvrir"}</b>
              {
                " l'affiche tel quel, en plein écran, avec ses onglets et ses boutons ; pendant la séance, « Ouvrir ma préparation » l'affiche avec le chrono en haut, et « ‹ Retour » ramène à la séance sans refermer les onglets. Un texte simple collé s'affiche, lui, dans un volet repliable à côté du chrono. Le fichier reste sur l'appareil, rangé à part pour ne pas ralentir l'appli, et part avec la sauvegarde complète ; ses scripts n'ont aucun accès aux données de l'appli ; une police ou une bibliothèque chargée depuis internet par le fichier ne s'affiche pas. Au-dessus : la dernière séance et son compte rendu ; en dessous : tâches en cours à cocher et derniers tests. Sans préparation collée, l'écran propose aussi les objectifs du profilage et des questions pour ouvrir."
              }
            </li>
            <li>
              <b>{"Démarrer la séance"}</b>
              {
                " : chrono, repères horodatés en un appui (point marquant, phrase de la personne, émotion, corps, ressource, tâche, à explorer, vigilance), thèmes, état à l'arrivée, accès à l'écran EMDR."
              }
            </li>
            <li>
              <b>{"Enregistrement audio"}</b>
              {
                " (facultatif) : tu le déclenches toi-même, seulement après avoir coché l'accord de la personne. Le son reste sur l'appareil, n'est jamais envoyé, n'entre pas dans les sauvegardes et n'est pas transcrit par l'appli. À la clôture : écoute, téléchargement ou suppression. Sur iPhone, il s'arrête si l'appli passe en arrière-plan. La transcription reste à faire avec Plaud ou un autre outil."
              }
            </li>
            <li>
              <b>{"Clôture"}</b>
              {
                " : « Charger le fichier » pour le compte rendu HTML fait avec Claude (skill « analyse de séance »), ou zone pour le coller ; il s'ouvre comme la préparation et remonte dans « Ma préparation » la fois suivante ; préparation suivie en rappel ; données, analyse et plan préremplis depuis les repères, tâches, transcription collée ou chargée (.txt, .md, .srt, .vtt), brouillon IA facultatif (accord du dossier, noms masqués, texte montré avant envoi), fiche à imprimer ou copier, bouton « Ajouter un supplément »."
              }
            </li>
            <li>
              <b>{"Exporter la séance complète (PDF)"}</b>
              {
                " (clôture, ou bouton « Exporter (PDF) » de l'historique) : un seul document avec l'en-tête (date, durée, état), la préparation, les repères horodatés, le compte rendu, les notes, les tâches, « Ce que je retiens », les tests passés le même jour (scores, réponses écrites, observations, analyse IA), les séries EMDR enregistrées ce jour et la transcription en annexe. Les fichiers HTML (préparation, compte rendu) y sont repris en texte, sans leurs onglets ni boutons. Document pour toi seul : il peut contenir des alertes ; pour la personne, utilise la fiche ou le compte rendu du test."
              }
            </li>
            <li>
              <b>{"Réglages des séances"}</b>
              {
                " (accueil de la Séance) : nombre de séances dont l'appli garde le contenu complet (5 par défaut). Au-delà, la préparation, le compte rendu, la transcription et l'audio des séances clôturées les plus anciennes sont retirés ; la ligne de la séance reste (date, durée, tâches, « documents retirés »). La première fois, l'appli demande ton accord ; garde ces documents dans ton Drive (ou exporte la séance complète en PDF avant), le retrait est définitif."
              }
            </li>
            <li>
              <b>{"Historique"}</b>
              {
                " : liste des séances d'un dossier (aussi par le bouton « Séances » de la recherche), avec « Voir / modifier » ou Reprendre et Supprimer (confirmation ; l'audio de la séance est supprimé aussi)."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Espace Athlètes : bilan"}</summary>
          <ul>
            <li>
              <b>{"Athlètes"}</b>
              {" : une seule liste. En haut, "}
              <b>{"Athlètes"}</b>
              {" et "}
              <b>{"Parents"}</b>
              {". Touche un athlète pour ouvrir son dossier ; trois onglets : "}
              <b>{"Bilan"}</b>
              {", "}
              <b>{"Tests"}</b>
              {" et "}
              <b>{"Documents"}</b>
              {"."}
            </li>
            <li>
              <b>{"Bilan"}</b>
              {
                " (onglet du profilage, à ne pas confondre avec le bouton « Séance » de l'en-tête, voir « Centre de séance ») : le bilan pas à pas, avec identité, sport et niveau en tête du dossier. Les pages facultatives sont rangées sous « Facultatif ». L'appli garde la page où tu t'es arrêté et propose de reprendre."
              }
            </li>
            <li>
              <b>{"Documents"}</b>
              {
                " : le rapport et la fiche à remettre ou à imprimer, depuis la fiche de l'athlète (boutons Rapport et Fiche) ou depuis "
              }
              <b>{"Plus"}</b>
              {"."}
            </li>
            <li>
              <b>{"Plus"}</b>
              {
                " : documents, suivi (synthèse, évolution des bilans, suivi 6 semaines, observation de terrain), outils et réglages."
              }
            </li>
            <li>
              <b>{"Profilage : synthèse, bilans, plan d'action"}</b>
              {
                " : « Synthèse de l'athlète » réunit le dernier profilage, les derniers tests mentaux, les plans d'action et la date de retest. « Évolution des bilans » archive le bilan actuel et compare deux bilans ; « Nouveau bilan » archive puis vide les pages du bilan en gardant l'identité et les tests. À la restitution, « Observations et plan d'action » propose un brouillon par l'IA ou structure tes notes (relu avant d'être gardé, sans nom, sans douleur ni orientation). Le suivi sur 6 semaines affiche le plan et propose le retest en fichier calendrier (.ics) ; l'accueil signale un retest proche ou en retard."
              }
            </li>
            <li>
              <b>{"Préférence motrice et biomécanique"}</b>
              {
                " : page de la séance (optionnelle) avec marche observée, fréquence de vision, profil moteur G / D / R / C, notes et point à orienter. Trame de départ à compléter avec ta grille ; niveau « À tester », sources dans la page Sources. Elle entre dans la synthèse et la comparaison des bilans, et l'observation vidéo de terrain peut la relever aussi."
              }
            </li>
            <li>
              <b>{"Profil mental"}</b>
              {
                " : page de la séance (hors cabinet) qui reprend les derniers tests mentaux de l'athlète (Check-up, Force mentale, Habiletés, Habiletés de base, Confiance), avec lancement ou nouvelle passation et retour ici. Deux cases l'ajoutent au rapport et à la fiche (sans note, sans alerte coach). Les croisements physique / mental sont des hypothèses à tester."
              }
            </li>
            <li>
              <b>{"Observation vidéo de terrain"}</b>
              {
                " : dans « Plus », filme un entraînement ou un match, choisis le contexte, la vue (athlète ciblé avec son repère dans l'image, ou lecture d'équipe) et ce que tu veux regarder. Gemini rend des moments datés et des régularités, à relire et corriger ; tu enregistres ce que tu retiens et tu peux copier l'observation en Markdown. Accord de l'athlète exigé, tiers filmés à cadrer au plus serré, extraits conseillés pour un match entier. Ni diagnostic ni correction technique."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Espace Athlètes : tests"}</summary>
          <ul>
            <li>
              <b>{"Athlètes"}</b>
              {" : ouvre le dossier de l'athlète (onglet "}
              <b>{"Tests"}</b>
              {"). Le sport doit être renseigné avant la première passation."}
            </li>
            <li>
              <b>{"Tests"}</b>
              {
                " : la liste est classée par thèmes (bilans généraux, habiletés mentales, compétition, émotions et bien-être, relations et collectif, santé et reprise). Les puces de thème, en haut, filtrent la liste, et le champ « Chercher un test » la réduit par mot. Les parcours conseillés sont repliés dans un bloc compact. Chaque test indique sa durée et la date de la dernière passation ; « Autres actions » ouvre la fiche vierge, le kit complet et la vue d'équipe."
              }
            </li>
            <li>
              <b>{"Nouvelle passation"}</b>
              {" : réponds question par question. Tu peux t'arrêter et "}
              <b>{"Reprendre"}</b>
              {" plus tard."}
            </li>
            <li>
              <b>{"Résultat"}</b>
              {
                " : trois présentations selon le test. Tests notés : l'onglet Synthèse commence par l'essentiel (deux points forts, deux axes de progression, une lecture), puis les scores classés du plus faible au plus fort avec les flèches d'évolution depuis la passation précédente (à partir de 0,5 point) ; le radar n'apparaît que pour 3 à 8 axes ; le détail (par bloc, listes complètes, évolution) est replié sous « Voir le détail ». Lectures croisées dans l'onglet Lecture. Outils à score total (PHQ-9, GAD-7, ISI, WHO-5, SWLS, AUDIT, Fagerström, PCL-5, Anxiété-trait, Estime de soi) : une carte affiche le total en grand, le niveau et la grille avec le palier courant marqué. Questionnaires écrits sans note : l'onglet Synthèse présente chaque question avec la réponse, section par section ; les tests notés qui ont des réponses écrites les rangent sous « Réponses écrites »."
              }
            </li>
            <li>
              <b>{"Exporter"}</b>
              {" (menu de l'écran résultat, tout est réservé au coach) : "}
              <b>{"Imprimer"}</b>
              {" (l'écran résultat, onglets et détail compris) ; "}
              <b>{"Dossier complet (HTML)"}</b>
              {" (à la charte du cabinet, graphiques compris) ; "}
              <b>{"Résultat complet (PDF)"}</b>
              {
                " (compte rendu complet : nom, scores, points forts, axes, lectures, alertes marquées « à ne pas transmettre », réponses écrites, tes observations ; l'export à donner à ton skill d'analyse, dans Claude ou Gemini) ; "
              }
              <b>{"Questions / réponses (PDF)"}</b>
              {
                " (les questions, les réponses écrites et les notes, sans interprétation) ; "
              }
              <b>{"Pour analyse de séance (PDF)"}</b>
              {
                " (sans nom, sans alertes ni réponses sensibles, noms masqués dans les textes : la seule version à donner à Claude avec la transcription). Les PDF portent le nom du test, de la personne (sauf l'analyse de séance) et la date. Pour l'athlète, utilise le compte rendu ci-dessous."
              }
            </li>
            <li>
              <b>{"Compte rendu pour l'athlète"}</b>
              {
                " : deux onglets, « Document à remettre » (ce que l'athlète reçoit, rien d'autre ; deux exercices par axe d'office, les autres s'ajoutent avec « Inclure ») et « Préparer » (axes à inclure, recherche de pistes et message par l'IA) ; le document est une page à remettre, avec des exercices proposés selon les dimensions les plus basses. Il est fait sans IA ; tu peux ajouter, si tu le souhaites, un court message rédigé par l'IA (sans le nom de l'athlète), à relire et modifier avant de l'inclure."
              }
            </li>
            <li>
              <b>{"Envoyer par lien"}</b>
              {
                " : sur chaque test, « Envoyer par lien » crée un lien à transmettre à l'athlète (ou à son parent s'il est mineur), après avoir coché son accord. Il remplit le test sur son téléphone ; ses réponses sont chiffrées avant l'envoi et seul ton appareil peut les lire. Elles arrivent dans son dossier quand tu ouvres la liste des tests (ou « Vérifier les réponses »). Le lien est à usage unique et expire après 30 jours. Les liens en attente figurent dans la sauvegarde : chiffre-la avec un mot de passe. Pour éviter les abus, le serveur limite le nombre de demandes venant d'un même réseau : si un message demande de patienter, réessaie quelques minutes plus tard."
              }
            </li>
            <li>
              <b>{"Observations et plan d'action"}</b>
              {
                " : sur le résultat, « Proposer avec l'IA » rédige un brouillon (observations, points forts, axes, trois objectifs) et « Structurer mes notes » met en forme tes notes sans rien ajouter. Dans les deux cas tu relis et modifies avant de garder ; sans nom d'athlète, avec son accord, alertes coach exclues."
              }
            </li>
            <li>
              <b>{"Qualité de mon objectif (SMART)"}</b>
              {
                " : l'athlète écrit son objectif, son plan (pourquoi, comment, avec qui, moyens, quand) puis juge son objectif. L'onglet « Analyse IA » (accord de l'athlète, sans nom) dit si l'objectif est SMART critère par critère, propose une reformulation et des pistes. L'avis de l'IA est une aide : tu décides."
              }
            </li>
            <li>
              <b>{"Questionnaire de début de saison"}</b>
              {
                " : 40 questions écrites, sans note (la partie collective seulement pour les sports collectifs, pas au cabinet). L'onglet « Analyse IA » en tire un portrait, les motivations, le rapport à l'erreur et à la critique, des axes de travail et des questions pour le premier entretien, en hypothèses."
              }
            </li>
            <li>
              <b>{"Athlètes et Parents"}</b>
              {
                " : l'espace Athlètes a deux sections (boutons en haut de la liste). Dans "
              }
              <b>{"Parents"}</b>
              {
                ", chaque parent a son propre dossier (+ Nouveau parent) avec le nom de l'athlète concerné et son sport. « Parent de sportif » se remplit par le parent (lien d'envoi possible) ; « Mes parents et mon sport » reste dans le dossier de l'athlète et se compare automatiquement au dernier test du parent lié (même nom d'athlète). Les trois tests parents adaptent leurs formulations au sport de l'athlète : collectifs et autre sport inchangés ; tennis, golf et tir parlent du court, du parcours ou du pas de tir, de match ou de compétition, de sélection plutôt que de temps de jeu, et des autres joueurs plutôt que de coéquipiers ; en combat, « combat », aire de combat, et dans « Vécu du parent » une question de plus sur les coups reçus et une formulation des blessures plus marquée ; en endurance, « course » ou « bassin », sans question d'arbitrage. Les deux comptent neuf dimensions, dont « Soutien informationnel » (conseils proposés, explications, aide pour relativiser, comprendre les retours de l'entraîneur). Quand le parent et l'athlète ont tous deux passé leur test (dossiers liés par le nom de l'athlète), l'écran résultat superpose leurs deux regards sur un radar, et « Vécu du parent » (38 affirmations depuis la 1.52, avec une famille de stress « club et entraîneur ») est croisé avec les comportements du parent (stress marqué avec émotions fortes ou directif : hypothèse à explorer). Le bouton « Canevas d'entretien (PDF) » produit pour toi seul un entretien en trois temps, dont un temps commun structuré (cadrage, forces, deux écarts au maximum avec relances, contrat de comportement à 2 ou 3 règles à tester, point d'étape à 4 ou 6 semaines) (athlète seul, parent seul, temps commun) construit sur les écarts du dossier ; il ne cite jamais les réponses de l'athlète et rappelle la protection de l'enfant si une alerte existe. Un troisième test, « Vécu du parent » (28 affirmations de 1 à 5, 6 dimensions : stress autour de la compétition, d'organisation et d'avenir de l'enfant, puis façons d'y faire face : agir, prendre du recul, se mettre à distance), se remplit lui aussi par le parent (lien d'envoi possible) et décrit ce qu'il ressent, pas ses comportements. Formulation propre à l'appli, d'après les catégories de la littérature sur le stress des parents en sport jeune ; le parent n'est pas ton client : l'analyse IA propose d'alléger l'organisation ou l'information, pas un travail sur lui, et le test n'a pas de compte rendu pour le parent. Ils donnent des profils de fonctionnement neutres (constructif, engagé et exigeant, orienté résultat, discret), les tensions avec l'encadrement ou le groupe et l'écart entre les deux regards. Coach seulement : rien n'est remis au parent, la version de l'athlète n'est jamais montrée aux parents."
              }
            </li>
            <li>
              <b>{"Dossier et fiche"}</b>
              {
                " : le lien « Dossier » en haut de la liste des tests regroupe toutes les passations de la personne ; la fiche, repliée en une ligne, se touche pour modifier le nom, le sport, l'équipe et l'accord IA, supprimer toutes les passations (en gardant la personne) ou supprimer la personne. La corbeille de la liste supprime aussi une personne. Toujours avec confirmation."
              }
            </li>
            <li>
              <b>{"Retour de blessure"}</b>
              {
                " : environ 30 questions depuis la 1.53 (trois sur la nervosité, le risque perçu et la peur de lâcher au moment clé ; deux sur la confiance dans les gestes exigeants, formulés selon le sport, dont le contact ou le duel pour les collectifs et le combat). Questionnaire propre à l'appli, qui n'équivaut pas à l'ACL-RSI et ne remplace pas l'avis du kiné ou du médecin."
              }
            </li>
            <li>
              <b>{"Tests déjà faits"}</b>
              {
                " : dans la liste des tests, un test déjà passé par la personne se replie (coche, mention « Déjà fait » et date de la dernière passation) ; « Déplier » rouvre ses passations, « Nouvelle passation » et « Envoyer par lien »."
              }
            </li>
            <li>
              <b>{"Contacts"}</b>
              {
                " (1.55) : chaque fiche (athlète, parent, client, coach) a un téléphone et un mail facultatifs : son numéro ou son mail s'il en a (même mineur, il peut répondre sans l'influence de ses parents), sinon ceux d'un parent. Ils restent sur cet appareil, figurent dans les sauvegardes et ne sont jamais envoyés à l'IA. La recherche de personnes les retrouve (nom, numéro ou mail) et propose Appeler / Écrire. Dans « Envoyer par lien », « Envoyer par SMS » et « Envoyer par mail » ouvrent le message prêt à partir ; sans contact, « Partager » et « Copier le lien » restent disponibles. Le contact n'est pas lu dans le carnet d'adresses du téléphone ; l'accord de l'athlète (ou du représentant légal pour un mineur) reste exigé avant de créer le lien."
              }
            </li>
            <li>
              <b>{"Photo"}</b>
              {
                " (1.56) : chaque fiche peut avoir une photo facultative (bouton « Photo » de la fiche : appareil photo ou galerie). Elle est réduite sur l'appareil, remplace les initiales dans les listes et la recherche, reste dans le dossier et les sauvegardes, et n'est jamais envoyée à l'IA ni mise dans les PDF."
              }
            </li>
            <li>
              <b>{"Réaffecter une séance"}</b>
              {
                " (1.57) : en cas d'erreur de personne, le bouton « Réaffecter » d'une séance de l'historique la déplace vers un autre dossier (choisi par recherche), avec ses repères, notes, tâches, transcription, documents. Une confirmation est demandée."
              }
            </li>
            <li>
              <b>{"Préparation effacée à la clôture"}</b>
              {
                " (1.58) : quand tu clôtures une séance (bouton « Clôturer »), sa préparation est supprimée. Le brouillon la garde. Pense à imprimer ou copier la fiche avant de clôturer si tu veux la conserver avec la préparation."
              }
            </li>
            <li>
              <b>{"Tests de l'accompagné"}</b>
              {
                " (1.60, lot 1) : trois nouveaux tests pour les athlètes et les clients du cabinet, tirés de l'accompagnement de coachs : « Alliance avec mon accompagnant » (20 affirmations et 4 questions, thème Relations et collectif), « Préparer ma séance » (7 questions écrites) et « Après la séance » (8 questions écrites), thème Bilans généraux. Les autres suivent par lots. Légitimité, début d'accompagnement, fatigue et identité existaient déjà en version athlète."
              }
            </li>
            <li>
              <b>{"Tests de l'accompagné, lot 2"}</b>
              {
                " (1.61) : « Mes outils mentaux » (28 affirmations en 7 dimensions et 4 questions écrites, thème Habiletés mentales), « Mon cadre et mes limites » (20 affirmations en 5 dimensions et 4 questions écrites, alertes coach si la personne ne sait pas à qui parler en cas de danger, thème Relations et collectif) et « Bilan d'accompagnement » (10 questions écrites, thème Bilans généraux). Pour les athlètes et le cabinet."
              }
            </li>
            <li>
              <b>{"Tests de l'accompagné, lot 3"}</b>
              {
                " (1.62) : « Ma façon d'être avec les autres » (20 affirmations, 5 dimensions), « Mes réactions dans l'effort et la relation » (20 affirmations de fréquence, 5 dimensions, alerte coach si la personne dépasse souvent ses limites par engagement), « Mises en situation » (10 situations à traiter par écrit, sans note) et « Mes ressources personnelles » (24 affirmations, 6 dimensions), chacun avec 4 questions écrites (sauf les mises en situation). Les neuf tests de l'accompagnement ouverts à tous en 1.59 sont de nouveau réservés aux coachs : leurs versions pour athlètes et clients du cabinet les remplacent (sur les quinze tests d'accompagnement : dix nouvelles versions « accompagné », plus Légitimité et place, Début d'accompagnement, Fatigue et surcharge, Profil de projet et Place du sport dans mon identité qui existaient déjà)."
              }
            </li>
            <li>
              <b>{"Identité au cabinet"}</b>
              {
                " (1.63) : « Place du sport dans mon identité » s'ouvre au cabinet sous le titre « Mon identité et mes rôles » (24 affirmations sur la place du métier ou du rôle principal, mêmes 6 dimensions, formulations à relire)."
              }
            </li>
            <li>
              <b>{"Coachs accompagnés"}</b>
              {
                " (1.74, page à part depuis la 1.87 : accueil ou menu Outils) : un lien personnel par coach accompagné (page /superv/), que tu peux suspendre, réactiver, limiter dans le temps, passer de « fiche » à « complet », renouveler ou supprimer. Il faut d'abord définir le secret SUP_ADMIN dans Cloudflare. Sur la page des coachs accompagnés, la carte « Ma trame d'accompagnement » (1.96, tous niveaux ; 1.97 : explication en tête de page) Depuis la 2.03, la date d'acceptation de leurs conditions d'usage s'affiche pour chaque coach accompagné. Depuis la 2.05, les fiches vierges (PDF) ont une mise en page en tableau : en-tête, bandeaux pastel par bloc, cases de réponse alignées, lignes pour écrire (sans effet sur le contenu, lisible en noir et blanc). Depuis la 2.06, la création d'un coach accompagné demande son e-mail (modifiable ensuite), les conditions d'utilisation et d'abonnement et la politique de confidentialité sont réécrites et publiées sur /cgu/ et /confidentialite/, et chaque coach accompagné les accepte de nouveau à sa prochaine ouverture. Depuis la 2.04, tu peux offrir 7 jours du niveau complet en essai (à la création, ou « Offrir 7 jours de complet »), sans carte : à la fin, l'accès revient seul au niveau fiche, rien n'est perdu ; « Terminer l'essai » l'arrête avant. leur fait décrire une fois leur accompagnement en 6 séances (étapes fixes, puis séances 4 et 5 déclinées par problématique) : brouillon gardé sur leur appareil, export PDF ou texte à te transmettre, rien n'est envoyé. La page des coachs accompagnés (1.75) donne, selon le niveau : fiches vierges à imprimer (« fiche »), ou en plus saisie des réponses d'un coaché, synthèse et kit complet (« complet »). Les tests et les guides ne sont envoyés qu'à un accès actif, contrôlé à chaque ouverture ; les passations restent sur l'appareil du coach accompagné, sous un repère et non un nom."
              }
            </li>
            <li>
              <b>{"Mon vélo"}</b>
              {
                " (2.32) : outil d'entretien imagé, thème « Bilans généraux », athlètes et cabinet : 13 éléments d'un vélo (ce qui me guide, m'énergise, me soutient, me freine…), une phrase facultative et une note de 0 à 10 par élément, radar en 4 dimensions, sans score global ; support de conversation, lecture par l'IA en hypothèses seulement. Formulation de l'appli, à relire. 2.34 : le dessin est remplacé par ton illustration (fond transparent, sans les textes). 2.33 : le vélo est maintenant dessiné en haut du test, avec les 13 numéros à toucher (ils t'amènent à la question) ; les numéros se colorent avec les notes (vert solide, orange fragile), et le dessin figure aussi dans le résultat. Page Coachs accompagnés (2.35) : un clic sur un coach accompagné ouvre sa fiche seule, avec un bouton « Retour à la liste » ; 2.36 : de même pour un retour reçu (« Lire »). 2.37 : de même pour une observation de terrain. 2.41 : un seul espace Athlètes avec un dossier à onglets Bilan / Tests / Documents, « Plus » enrichi pour les coachs et les clients, notice découpée en pages. 2.40 (finitions) : liens et onglets plus lisibles en mode sombre, petits liens transformés en boutons accessibles, bibliothèque d'exercices et vue d'équipe alignées sur la refonte, titre de la bibliothèque corrigé. 2.39 (refonte de l'interface) : accueil rangé en Espaces, Outils et Gérer ; une seule couleur d'action, la couleur de l'espace ne sert plus qu'à s'orienter ; en-tête avec bouton retour et titre sur deux lignes ; barre du bas à quatre onglets partout ; filtre par thème sur la liste des tests, parcours replié, actions secondaires rangées ; fiche de l'athlète en sections (identité repliée, bilan par phases, documents) ; séance et tests dans le même langage visuel. 2.38 (audit des tests) : une dimension n'est notée qu'avec assez de réponses (« trop peu de réponses » sinon) ; un écart de moins de 1 point entre deux passations n'est pas lu comme un changement ; repérage local de mots de détresse dans les réponses écrites (alerte praticien) ; repères de lecture du praticien sous chaque résultat ; nouveaux items et champs de contexte (États de performance, Bilan de post-compétition, Sommeil, Retour de blessure, Anxiété avant l'échéance, tests de coachs), indice d'autonomie dans Motivation, exercices pour Mes outils mentaux, Mes ressources, Légitimité et Burn-out sportif."
              }
            </li>
            <li>
              <b>{"Fiche vierge et Kit complet"}</b>
              {
                " (1.65) : sur chaque test de l'espace athlètes, « Fiche vierge (PDF) » produit seulement la fiche à imprimer et à remettre au coaché (sans nom, sans cotation ni lecture) ; « Kit complet (PDF) » y ajoute la cotation (questions à inverser, regroupement par dimension, niveaux ou grille de lecture) et des repères de lecture (pistes, questions à poser, exercices, signaux à surveiller), pour toi. La fiche vierge peut être donnée librement ; le kit complet est à réserver. Choisis d'abord le sport dans la fiche : les formulations s'y adaptent. Les lectures calculées automatiquement n'entrent pas dans le kit. Depuis la 1.66, un test peut avoir un guide d'interprétation écrit (ce que mesure le test, comment lire, par dimension : signe d'un score bas, question à poser, première piste ; lectures croisées, signaux, suivi) : il remplace les repères automatiques dans le kit complet. Sont écrits : Sommeil et récupération, Check-up, Force mentale, Habiletés de base, Confiance et Stress (1.67), Fatigue et surcharge, Anxiété avant l'échéance, Résilience, Perfectionnisme, Estime de soi et Anxiété-trait (1.68), Préparation et Bilan de post-compétition, Flow, Équilibre de vie, Motivation et Identité (1.69), Profil des habiletés mentales, Profil de projet et Inventaire de performance mentale (1.70), Cohésion d'équipe, Relation avec l'entraîneur, Retour de blessure, Burn-out sportif et Mes parents et mon sport (1.71), Alliance, Mes outils mentaux, Mon cadre, Ma façon d'être avec les autres, Mes réactions, Mes ressources et Légitimité (1.72), Préparer ma séance, Après la séance, Bilan d'accompagnement, Mises en situation, Début d'accompagnement, Questionnaire de début de saison, SMART, Parent de sportif et Vécu du parent (1.73), avec un tableau par question pour les tests écrits. Pour les tests qui ont plusieurs versions (Profil des habiletés : courte, standard, complète), un sélecteur à côté des boutons choisit la version imprimée."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Cohésion d'équipe"}</summary>
          <p>
            {
              "Le test « Cohésion d'équipe » a une vue d'équipe : moyenne des dernières passations des athlètes qui partagent le même champ « Équipe ou groupe » et le même sport, sans noms, à partir de 3 athlètes."
            }
          </p>
        </details>
        <details className="card tm-help">
          <summary>{"Mentorat de coachs"}</summary>
          <p>
            {
              "Espace à part, accessible depuis l'accueil, avec sa propre liste de coachs (séparée des athlètes) et son bouton « + Nouveau coach ». Il contient 15 tests propres (début d'accompagnement, identité, légitimité, compétences, outils du coach mental, style, réactions en séance, cadre et éthique, cas pratiques, usure, projet professionnel, alliance, préparation de séance, débrief, bilan de fin de cycle). Parcours conseillé : début d'accompagnement, puis identité et compétences, puis style et réactions, puis cadre (avec les cas pratiques), usure et projet, et enfin alliance et bilan de fin de cycle ; les tests existants (Check-up, Force mentale, Habiletés, Confiance, Fatigue, Équilibre, Pleine conscience, etc.) y prennent une formulation adaptée. Chaque test peut être envoyé par lien au coach, qui remplit sur son téléphone ; les résultats restent réservés à l'accompagnateur, sans note globale et sans diagnostic."
            }
          </p>
          <p>
            <b>{"Parcours « coach sportif »"}</b>
            {
              " (entraîneur d'équipe ou de sport individuel, sans mission de préparation mentale) : sept tests propres, à passer dans cet ordre conseillé : Mes émotions de coach sportif, Savoir-être du coach, Soutien à l'autonomie et structure, Présence et écoute, Charge et récupération, Sous pression (dix mises en situation écrites) et Mes trois engagements (texte, sans note). Le compte rendu « pour le coach » propose des exercices par axe, que tu choisis avant de le remettre. Repères de l'appli, niveau « À tester », pas des outils validés. "
            }
            <b>{"Accès payant"}</b>
            {
              " : le parcours coach sportif se donne au coach par un accès « Parcours coach sportif » (page Coachs accompagnés, champ Offre) : il le fait lui-même sur son téléphone, avec en plus une boîte à outils de six fiches pour ses athlètes (routine avant compétition, recentrage en match, débrief après défaite, entretien difficile, gestion de conflit, mot de mi-temps), chacune en version équipe et version athlète seul, à télécharger en PDF. Rien n'est servi au niveau fiche ; le niveau complet s'obtient par l'abonnement, par un essai de 7 jours ou par un accès complet que tu accordes toi-même. "
            }
            <b>{"Miroir avec ses athlètes"}</b>
            {
              " : le test « Ma relation avec mes athlètes » est rempli par le coach ; ses athlètes remplissent « Relation avec mon entraîneur » (lien d'équipe depuis l'espace Test athlètes). Si le champ « Équipe ou groupe » est identique dans la fiche du coach et celles des athlètes, le résultat du coach affiche les deux regards sur un même radar (au moins 3 athlètes, aucun nom, réservé à toi)."
            }
          </p>
          <p>
            {
              "Parcours coach sportif : les outils se débloquent un à un. Dans « Coachs accompagnés », « Débloquer des outils » coche les questionnaires et les fiches de la boîte à outils ouverts pour ce coach (tout coché = tout le parcours) ; il voit « D'autres outils seront débloqués au fil de ton accompagnement »."
            }
          </p>
          <p>
            {
              "Parcours : en haut de la liste des tests d'un athlète (sport choisi) ou d'un coach, des parcours donnent les tests dans l'ordre d'une saison (début de saison, avant et après la compétition, retour de blessure, fatigue et récupération, bilan de saison) ou d'un accompagnement (trois temps). Les étapes s'adaptent à la famille de sport ; l'étape suivante est mise en avant et une coche apparaît quand tous ses tests sont complets."
            }
          </p>
          <p>
            {
              "Sports de combat : test « Poids, alimentation et humeur » (20 affirmations, repérage seulement, aucun conseil de poids) avec des alertes réservées au praticien ; il se glisse dans le parcours « Avant la compétition » pour le combat. Son compte rendu propose des repères généraux et sourcés (perte progressive, hydratation, récupération après la pesée, vigilance pour les mineurs), à valider avec un médecin ou un diététicien du sport ; les méthodes de coupe rapide (sauna, restriction des liquides, déshydratation volontaire) n'y figurent pas. Le test SMART a aussi ses exercices."
            }
          </p>
          <p>
            {
              "Offre « Athlète suivi » (2.23, renommée en 2.24 ; page Coachs accompagnés, champ Offre) : un abonnement pour un athlète adulte que tu connais et que tu suis, avec un bilan et un guidage environ chaque mois. Tu ouvres les tests au fil du suivi (« Débloquer pour ce mois »), tu fixes la date du prochain bilan et un message du mois (« Enregistrer le suivi ») : l'athlète les voit dans la carte « Mon mois » (tests du mois, faits ou à faire). Il fait ses parcours, 19 tests de repérage (liste fermée : ni tests cliniques, ni stress, estime, anxiété-trait, parents, coachs), son compte rendu avec exercices et sa respiration, sur son téléphone, sans toi. Majorité confirmée avant la première utilisation (consignée avec la date d'acceptation), aucun mineur en autonomie. Les alertes ne te sont plus destinées : l'athlète voit un message d'orientation (médecin, 3114, 15 ou 112), sans note ni étiquette ; pas de lecture croisée ni d'onglet praticien. Niveau complet seulement (paiement Stripe, prix optionnel STRIPE_PRICE_ATH). Conditions de consommateur à part (/cgu-athlete/, rétractation 14 jours) : à faire valider par l'avocate, le médiateur de la consommation est à compléter avant d'ouvrir l'offre. Exercices pour les coachs mentaux : le compte rendu de 9 tests d'accompagnement (identité, légitimité, compétences, alliance, réactions, usure, cadre et éthique, style, projet) propose maintenant des exercices par axe, modifiables dans « Modifier la bibliothèque »."
            }
          </p>
        </details>
        <details className="card tm-help">
          <summary>{"Retours des coachs accompagnés et athlètes suivis"}</summary>
          <p>
            {
              "Ce que remplit un coach accompagné ou un athlète suivi revient dans l'appli, chiffré (la clé est dans le lien, après le « ~ », et reste sur ton appareil). Sur l'accueil, une ligne « N retours de coachs accompagnés : à lire » s'affiche ; la page Coachs accompagnés a une carte « Retours des coachs accompagnés » (Lire, Copier, Ouvrir le résultat, Supprimer, Relever maintenant). Les tests des offres coach sportif et athlète deviennent de vraies passations dans le dossier du même nom ; la trame et les tests de l'offre accompagnement arrivent en texte (envoi manuel par le coach accompagné). Pour un accès créé avant la 2.27, clique « Nouveau lien » pour obtenir le lien avec la clé. Sur une trame reçue, « Copier pour mes skills (Claude, Gemini) » copie la trame avec la consigne d'analyse, prête à coller dans Claude (skill d'analyse de trame). Les clés ne sont pas dans les sauvegardes : ne pas les perdre. Depuis 2.44, le dossier du coach (espace Mentorat) a un bloc « Reçu du coach accompagné » : la trame et les réponses reçues (Lire, Copier, Copier pour mes skills (Claude, Gemini)) et l'état de la trame (« pas encore envoyée », « envoyée le… », « reçue le… »). Le bouton « Marquer la trame comme envoyée » sert quand tu l'envoies hors de l'appli, pour ne pas la renvoyer deux fois ; la même ligne d'état apparaît sur la carte du coach accompagné dans la page Coachs accompagnés. Le même bloc est en tête de « Toutes les passations » du coach. À côté de « Copier pour mes skills (Claude, Gemini) », « Copier pour une autre IA » copie une consigne complète (règles, grille des 6 séances, catalogue des tests proposables) suivie de la trame, à coller dans ChatGPT, Gemini ou autre ; rien n'est envoyé par l'appli. Les réponses de coachés reçues (tests d'accompagnement) ont les mêmes boutons. Sur l'écran résultat de chaque test, un menu « Analyser » (à côté d'« Exporter ») propose Copier, Copier pour mes skills (Claude, Gemini), Copier pour une autre IA et Supprimer ; les données copiées ne contiennent pas le nom."
            }
          </p>
        </details>
        <details className="card tm-help">
          <summary>{"Espace Cabinet"}</summary>
          <p>
            {
              "Les clients du cabinet ont leur espace à part (carte « Cabinet » de l'accueil, bouton « + Nouveau client ») : ils n'apparaissent pas dans la liste des athlètes. Les questions sont adaptées au cabinet (accompagné, séance, échéance au lieu de compétition). Certains tests sont réservés au cabinet. Les alertes réservées au coach (stress, humeur, sommeil, fatigue, estime) s'affichent seulement dans l'écran résultat et l'export : jamais dans le compte rendu de l'athlète ni dans l'envoi à l'IA."
            }
          </p>
        </details>
        <details className="card tm-help">
          <summary>{"Animation entreprise"}</summary>
          <ul>
            <li>
              <b>{"Mesures anonymes (2.28)"}</b>
              {
                " : sur un accompagnement managers, employés, Sprint ou Suivi à 3 mois, le bouton « Mesures anonymes (début, fin, 3 mois) » crée un lien par moment ; chaque participant répond sur son téléphone, sans nom (WHO-5, quatre curseurs, gestes), en scannant le QR code affiché en grand ou en ouvrant le lien. Réponses chiffrées, ramenées dans l'appli (« Relever maintenant »). Les cartes papier se saisissent sans nom dans le même décompte. Les moyennes ne s'affichent et ne se restituent qu'à partir de 6 réponses par moment, comparées côte à côte. En dessous de 6 participants, le lien anonyme n'est pas proposé (voie nominative avec accord). Questionnaire À TESTER, à relire"
              }
            </li>
            <li>
              {
                "Outil guidé pour animer un accompagnement en entreprise : choisis un parcours (diagnostic, cadrage, programmes dirigeants, managers et employés, Sprint 40 jours, conflits et relations, ateliers ponctuels, suivi à 3 mois), puis suis les étapes minutées avec « à dire », « à faire », conseils et matériel."
              }
            </li>
            <li>
              <b>{"Avant"}</b>
              {" : préparation et matériel à cocher. "}
              <b>{"En direct"}</b>
              {
                " : chrono par étape, avance ou retard sur le plan, pause imprévue, notes, mode projection (écran projeté ou second écran, sans « à dire » ni notes). "
              }
              <b>{"Après"}</b>
              {" : bilan de la séance et restitution collective anonymisée."}
            </li>
            <li>
              <b>{"Fiches imprimables"}</b>
              {
                " rattachées aux parcours, panneau « Cas de sortie » (menaces, détresse, harcèlement, épuisement, litige, pression sur le groupe), questionnaire « style face au conflit »."
              }
            </li>
            <li>
              <b>{"Suivi commercial"}</b>
              {", "}
              <b>{"Tarifs et devis"}</b>
              {" (grille, échéancier 30 / 40 / 30), "}
              <b>{"Preuves"}</b>
              {" (non utilisables sous 6 répondants) et "}
              <b>{"brouillons d'échéancier"}</b>
              {
                " : l'appli ne numérote ni n'émet aucune facture, le numéro vient de ton logiciel de facturation."
              }
            </li>
            <li>
              {
                "Aucun nom de participant n'est saisi. Aucune restitution sous 6 répondants pour les programmes de santé mentale. Les textes sont à tester et à relire. Les conditions de vente et les accords (dont l'enregistrement audio) sont des trames à faire valider par un juriste."
              }
            </li>
            <li>
              {
                "L'analyse IA est facultative : seuls des bilans collectifs partent, noms, e-mails et numéros masqués, avec aperçu avant envoi."
              }
            </li>
            <li>
              {"Les données de cet espace sont dans la sauvegarde complète."}
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Respiration guidée (tous les espaces)"}</summary>
          <ul>
            <li>
              <b>{"Plus → Respiration guidée"}</b>
              {
                " (ou le groupe Séance du rail de gauche sur ordinateur), bouton dans le centre de séance (accueil et séance en cours) et tuile dans Animation entreprise."
              }
            </li>
            <li>
              {
                "Un décompte de 5 secondes (« Prépare-toi ») laisse le temps de s'installer avant le premier cycle. Un cercle grandit à l'inspiration, se maintient pendant la rétention et se réduit à l'expiration, avec le décompte de chaque phase, un son doux et une vibration, tous deux activés d'office et décochables (la vibration n'existe que sur Android : la case n'apparaît pas sur iPhone, iPad ni ordinateur)."
              }
            </li>
            <li>
              {
                "Un clic sur un exercice l'ouvre : la durée, le son, la vibration, la case de précaution (rétention ou respiration rapide), « Démarrer » et « Copier le lien » sont dans sa fenêtre, avec « ‹ Exercices » pour revenir à la liste. Les rythmes sont rangés par effet recherché (se calmer, se concentrer, s'endormir, monter en énergie, sur mesure). Rythmes : cohérence 5-5, cohérence 4-6, soupir cyclique (double inspiration puis longue expiration), carrée 4-4-4-4, 4-7-8, 5-5-5, tonique 3-3, activation thoracique (inspiration 2 s, expiration 1 s, 3 minutes au plus, avec précaution à cocher) et rythme libre (durées réglables). Chaque rythme porte son niveau de preuve (Plausible ou À tester) ; sources dans la page Sources. Durée de 1 à 20 minutes. Pause, arrêt et retour au réglage à tout moment."
              }
            </li>
            <li>
              <b>{"Rétention du souffle"}</b>
              {
                " (carrée, 4-7-8, 5-5-5, rythme libre avec rétention) : à déconseiller en cas de grossesse, d'hypertension, de trouble cardiaque, respiratoire ou anxieux. Le démarrage demande de cocher que le rythme convient à la personne ; ces repères sont à valider par le coach."
              }
            </li>
            <li>
              {
                "Le bouton « Copier le lien » de la fenêtre de l'exercice donne un lien de ce guide (rythme et durée choisis) : la personne ouvre une page de respiration indépendante (adresse /respi/), qui ne contient ni l'appli, ni tes dossiers, ni aucun bouton pour y entrer. Elle a seulement une case de précaution à cocher pour les rythmes avec rétention ou rapides. À la fin de l'exercice ou quand elle clique sur « Arrêter », la page affiche un message de remerciement (avec « Refaire l'exercice »), sans rien d'autre. Aucune donnée n'est envoyée ni enregistrée."
              }
            </li>
            <li>
              {
                "Dans le compte rendu pour l'athlète, les exercices de respiration de la bibliothèque (cohérence, expiration longue, respiration 4-6) affichent ce lien, y compris à l'impression et dans le PDF."
              }
            </li>
            <li>
              {
                "Rien n'est mesuré ni enregistré dans les dossiers ; seuls le dernier rythme, la durée et les options restent sur l'appareil."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Stimulation EMDR (espace Cabinet)"}</summary>
          <p>
            {
              "Bouton « Stimulation EMDR » de la liste des clients (et du menu Outils) : écran plein écran piloté par le coach, avec cible (horizontale, verticale, diagonales, cercle, huit, sauts, point fixe, tapotement, yeux fermés, respiration guidée), vitesse, amplitude, taille, couleurs, séries chronométrées, son alterné gauche / droite au casque et vibration (Android seulement). 22 exercices guidés (stabilisation, calme, souvenirs, tabac, sport), des mesures avant / après et un résumé copiable ; l'enregistrement dans le dossier est facultatif et n'est jamais envoyé à l'IA. Aucun suivi des yeux. C'est un outil de stimulation : l'appli ne promet rien sur l'effet des mouvements oculaires, et les trames sont à adapter par le coach."
            }
          </p>
        </details>
        <details className="card tm-help">
          <summary>{"Analyse par IA (facultative)"}</summary>
          <ul>
            <li>{"L'appli est entièrement utilisable sans IA."}</li>
            <li>
              {"Dans "}
              <b>{"Réglages"}</b>
              {
                ", saisis une clé Gemini ou Claude. Elle reste sur cet appareil et n'apparaît jamais dans les sauvegardes ni les exports ; à refaire sur chaque appareil."
              }
            </li>
            <li>
              {
                "Rien n'est envoyé sans que la case d'accord de l'athlète (ou de son représentant légal s'il est mineur) soit cochée. Le nom n'est jamais transmis."
              }
            </li>
            <li>
              {
                "Dans le compte rendu, la recherche d'exercices par l'IA propose des pistes sourcées ; rien n'entre dans la bibliothèque sans ton clic."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Sauvegarde, fusion et sécurité"}</summary>
          <ul>
            <li>
              <b>{"Où enregistrer"}</b>
              {
                " : à chaque export ou téléchargement (sauvegarde, PDF, CSV, .ics, audio), l'appli demande où enregistrer. Sur ordinateur (Chrome, Edge) : fenêtre « Enregistrer sous », choix du dossier et du nom. Sur téléphone et tablette : menu de partage, puis « Enregistrer dans Fichiers », Drive ou une autre appli. Dans Safari ou Firefox sur ordinateur, ou si la fenêtre ne peut pas s'ouvrir : téléchargement classique dans le dossier Téléchargements (réglage du navigateur pour qu'il demande l'emplacement)."
              }
            </li>
            <li>
              <b>{"Changer d'appareil"}</b>
              {
                " : sur l'appareil A, Réglages puis « Sauvegarde complète ». Sur l'appareil B, Réglages puis importer ce fichier. Avant de fusionner, l'appli affiche la date de la sauvegarde et, athlète par athlète, ce qui est plus récent dans le fichier ou sur l'appareil. Pour chaque athlète, la version la plus récente est gardée et les passations de tests des deux côtés sont réunies. Fais la même chose en sens inverse pour retourner sur A."
              }
            </li>
            <li>
              {
                "La sauvegarde contient tous les dossiers, séances (avec les préparations et comptes rendus HTML), passations de tests, Animation entreprise et ta bibliothèque d'exercices modifiée. Les enregistrements audio n'y sont pas."
              }
            </li>
            <li>
              {
                "Avant de fusionner entre deux appareils, mets-les tous les deux à la dernière version."
              }
            </li>
            <li>
              {
                "Elle ne contient pas, volontairement, les clés IA ni le code de verrouillage : à saisir une fois sur chaque appareil."
              }
            </li>
            <li>
              <b>{"Mot de passe"}</b>
              {
                " (facultative) : chiffre le fichier. Sans elle, il est illisible, garde-la précieusement."
              }
            </li>
            <li>
              <b>{"Code de verrouillage"}</b>
              {
                " (facultatif) : verrouille l'interface seulement, il ne chiffre pas les données."
              }
            </li>
            <li>
              {
                "Les données restent en local : si tu perds un appareil sans sauvegarde, elles sont perdues."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Mises à jour"}</summary>
          <p>
            {
              "Quand une nouvelle version est disponible, un bandeau s'affiche : touche-le pour l'activer. La version installée est indiquée dans Réglages."
            }
          </p>
        </details>
        <details className="card tm-help">
          <summary>{"Bon à savoir"}</summary>
          <ul>
            <li>
              {
                "Les questionnaires sont des outils de repérage et de dialogue, pas des diagnostics. Plusieurs sont écrits pour l'appli et ne sont pas des outils validés."
              }
            </li>
            <li>
              {
                "Les douleurs physiques sont à orienter vers un kinésithérapeute ou un médecin."
              }
            </li>
            <li>{"Les variantes cabinet sont à relire avant usage."}</li>
            <li>{"L'appli ne corrige pas la technique du geste."}</li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 2.54 — liens et accompagnement"}</summary>
          <ul>
            <li>
              {
                "Page destinataire dédiée : accueil du questionnaire, identité et brouillon conservés, reprise et vérification du lien avant de commencer."
              }
            </li>
            <li>
              {
                "Complétion cohérente : notes, écrits attendus et thermomètre vérifiés avant transmission. Les brouillons et les dépôts confirmés ont des états distincts."
              }
            </li>
            <li>
              {
                "Coachs accompagnés : accueil et conditions plus lisibles, recherche avec état vide, documents dans les options, actions de reprise et de consultation adaptées."
              }
            </li>
            <li>
              {
                "Trame : progression en six séances, reprise à la dernière séance et statut des versions transmises."
              }
            </li>
            <li>
              {
                "Athlète suivi et coach sportif : envoi automatique expliqué avant la saisie, confirmation datée et nouvelle tentative en cas d’échec, synthèse adaptée à un usage personnel."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 2.53 — parcours plus simples"}</summary>
          <ul>
            <li>
              <b>{"Nouveau dossier"}</b>
              {
                " : nom et sport d’abord, informations facultatives repliées, puis choix entre bilan, test et séance."
              }
            </li>
            <li>
              <b>{"Tests"}</b>
              {
                " : accès aux parcours conseillés avant le catalogue, recherche avec indication du nombre de résultats, actions « Consulter » et « Modifier les réponses » pour les passations terminées."
              }
            </li>
            <li>
              <b>{"Passation"}</b>
              {
                " : progression visible pendant le défilement, accès aux blocs et à la première réponse manquante."
              }
            </li>
            <li>
              <b>{"Résultats"}</b>
              {
                " : état explicite sans réponse ; résultat et compte rendu signalés provisoires lorsque la saisie reste incomplète, y compris dans les exports. La suppression est rangée dans « Gérer la passation »."
              }
            </li>
            <li>
              <b>{"Accueil"}</b>
              {
                " : reprises et retests de tous les dossiers ; informations de sauvegarde regroupées, import proposé pour reprendre sur un autre appareil."
              }
            </li>
            <li>
              <b>{"Sauvegarde"}</b>
              {
                " : périmètre et protection choisis avant l’enregistrement, chiffrement proposé par défaut, dossier nommé pour l’export individuel."
              }
            </li>
            <li>
              <b>{"Clavier"}</b>
              {
                " : Échap, parcours du focus et retour au déclencheur dans les confirmations, la saisie de mot de passe et la recherche de personnes."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 2.52"}</summary>
          <ul>
            <li>
              <b>{"Alertes praticien"}</b>
              {
                " : elles s'affichent maintenant en tête de l'onglet Synthèse du résultat (elles n'y apparaissaient pas), et l'offre « Athlète suivi » montre à la personne un message d'orientation sans le détail. Elles restent absentes du compte rendu remis et de l'IA."
              }
            </li>
            <li>
              <b>{"Notes plus fiables"}</b>
              {
                " : la moyenne globale n'est plus calculée sur une passation partielle (« trop peu de réponses »), et la vue d'équipe lit chaque athlète avec son propre sport."
              }
            </li>
            <li>
              <b>{"Compte rendu"}</b>
              {
                " : les sections marquées « pas dans le compte rendu » (par exemple la famille du Profil de projet) n'apparaissent plus dans « Ce qui est déjà solide »."
              }
            </li>
            <li>
              <b>{"Copies de secours"}</b>
              {
                " : Réglages permet de restaurer la copie faite avant un import ou une migration, et les copies automatiques. Un avertissement s'affiche si un autre onglet modifie les données, pour éviter d'écraser un changement."
              }
            </li>
            <li>
              <b>{"Import"}</b>
              {
                " : un fichier dont les identifiants ou la photo ne sont pas conformes est refusé proprement, au lieu d'être affiché dans une page."
              }
            </li>
            <li>
              <b>{"Contrôles"}</b>
              {
                " : tests de cotation du moteur et contrôle automatique avant chaque mise en ligne."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help" open>
          <summary>Nouveautés 2.69 : confort sur tablette</summary>
          <ul>
            <li>En paysage, le bouton Pages permet de replier ou d’ouvrir la navigation. Ton choix est conservé sur cet appareil.</li>
            <li>Les commandes tactiles sont agrandies et les cartes de consignes fermées prennent moins de place. Les essais de latéralité annoncent leur test et leur numéro.</li>
            <li>La recherche apparaît en tête du catalogue. Les réponses écrites grandissent avec ton texte ; « Afficher toute la réponse » permet de relire un texte très long.</li>
            <li>Le statut d’enregistrement confirme l’écriture sur cet appareil. En cas d’échec, garde la page ouverte et utilise « Réessayer l’enregistrement ».</li>
            <li>R10 distingue les mesures essentielles et avancées. Les champs signés acceptent toujours les nombres négatifs.</li>
            <li>Animation en entreprise rejoint les Espaces de l’accueil. La création d’accompagnement est plus compacte ; les états vides distinguent premier atelier, recherche et archives.</li>
            <li>Entreprise dispose maintenant de sa propre navigation : Accompagnements, Suivi commercial, Tarifs, Ressources, Preuves et Sauvegarde. En paysage, le volet reste visible et peut se replier ; en portrait, le bouton de navigation ouvre un tiroir. Les pages ont leur propre adresse et se retrouvent après rechargement.</li>
            <li>La proposition commerciale présente les paramètres et le montant avant l’acceptation. Les brouillons de messages s’ouvrent à la demande.</li>
          </ul>
        </details>
        <details className="card tm-help" open>
          <summary>Nouveautés 2.65 : imagerie et visualisation</summary>
          <ul>
            <li>
              2.66 et 2.67 : l’outil est aussi accessible depuis la Séance, dans
              les Outils de l’accueil et en bas de l’onglet « En séance ».
            </li>
            <li>
              Nouvel outil « Imagerie et visualisation » (Plus, ou Outils de
              coaching) : la visualisation se regarde de l’extérieur pour
              préparer un résultat et le chemin ; l’imagerie mentale se revit
              avec tous les sens et les émotions, de l’intérieur, de l’extérieur
              ou en alternance.
            </li>
            <li>
              Chaque script défile phrase par phrase, à ton rythme, avec une
              voix de synthèse facultative. Tu peux enregistrer ta propre voix
              sur un script : elle prend alors le relais. Les enregistrements
              restent sur l’appareil, hors sauvegardes.
            </li>
            <li>
              Mesures avant et après, résumé copiable et enregistrement
              facultatif dans le dossier. Les scripts sont des trames de départ
              au niveau « À tester », à relire.
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>Nouveautés 2.64 : espaces et accès organisés</summary>
          <ul>
            <li>
              Les espaces Athlètes, Cabinet, Accompagnement et Animation en
              entreprise conservent leurs dossiers et leurs outils, avec une
              interface commune adaptée aux tablettes.
            </li>
            <li>
              L’administration des accès dispose de sa propre page depuis
              Coachs accompagnés. Les clients et les coachs accompagnés continuent
              d’utiliser leur lien personnel et les outils qui leur sont
              attribués.
            </li>
            <li>
              Le commercial Entreprise, les bilans, les questionnaires et le
              centre de séance gardent leurs fonctions et leurs données. Les
              sauvegardes et les liens existants restent compatibles.
            </li>
            <li>
              La respiration autonome et l’application restent disponibles hors
              ligne après une installation complète de la mise à jour.
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>
            {"Nouveautés 2.63 : navigation et accès entreprise"}
          </summary>
          <ul>
            <li>
              {
                "Sur tablette, le sélecteur d’espace reste visible dans l’en-tête. Sur téléphone, appuie sur le nom de l’espace en haut. Choisis Athlètes, Accompagnement, Cabinet ou Animation en entreprise sans repasser par l’accueil."
              }
            </li>
            <li>
              {
                "Le bouton Séance de l’en-tête signale la séance en cours. Recherche reste directement accessible dans un dossier ; les noms longs peuvent occuper plusieurs lignes."
              }
            </li>
            <li>
              {
                "Les retours indiquent leur destination. Dans Entreprise, Retour ramène à l’écran précédent du parcours ; Accueil quitte cet espace. Pendant l’animation, Réduire conserve le chrono. Le bouton Incident ouvre directement l’aide prévue en cas d’incident."
              }
            </li>
            <li>
              {
                "L’accueil propose un accès direct aux réglages. La signature Mental Win et son site sont dans À propos, dans les réglages."
              }
            </li>
            <li>
              {
                "Le bouton Animation entreprise est plus haut pour mieux voir la scène de groupe. Son titre et sa description restent lisibles dans un bandeau sombre, et toute la carte ouvre l’espace entreprise."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 2.62 : sauvegarde automatique"}</summary>
          <ul>
            <li>
              {
                "Réglages, « Sauvegarde automatique » : un mot de passe, puis un dossier de l’ordinateur (Chrome ou Edge, par exemple ton dossier Drive) et/ou Google Drive directement, y compris sur téléphone et tablette. Fichiers chiffrés avant l’envoi ; l’appli ne voit que son dossier « ADN Win sauvegardes »."
              }
            </li>
            <li>
              {
                "Un nouveau fichier daté est ajouté quand des données ont changé (contrôle toutes les 30 secondes, passage en arrière-plan, fermeture), sans jamais écraser : les 60 plus récents sont gardés."
              }
            </li>
            <li>
              {
                "Au démarrage, la plus récente est lue ; s’il y a du nouveau, la fenêtre de fusion habituelle s’affiche. La connexion Google ou l’autorisation du dossier est parfois à renouveler : un bouton apparaît alors."
              }
            </li>
            <li>
              {
                "Mot de passe, dossier et connexion restent sur l’appareil, jamais dans une sauvegarde."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 2.60 : repères visuels"}</summary>
          <p>
            {
              "Les boutons des espaces de l’accueil et l’entrée Animation entreprise sont illustrés en arrière-plan, avec un voile sombre pour garder les textes lisibles et leur format compact. Les dossiers basket, golf, tennis et combat reprennent une image de leur discipline ; le choix d’un parcours entreprise présente une illustration de son format. Ces images sont conservées sur l’appareil pour le hors-ligne après installation de la mise à jour."
            }
          </p>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 2.59 : parcours entreprise"}</summary>
          <ul>
            <li>
              {
                "Les bilans d’entretiens individuels restent dans l’espace praticien et sont exclus des restitutions collectives. Les suites générales publiques se rédigent près de leur aperçu ; les documents évitent les mentions répétées."
              }
            </li>
            <li>
              {
                "Recherche tes missions par entreprise, groupe, programme ou date, puis filtre leur état. Les offres pour plusieurs unités passent par une confirmation des groupes, effectifs et dates avant création de missions indépendantes ou d’une mission commune choisie."
              }
            </li>
            <li>
              {
                "Planifie chaque séance (date, horaire, lieu), exporte son calendrier et confirme la base du suivi à trois mois. Les dates prévues restent distinctes des bilans et chronomètres réels."
              }
            </li>
            <li>
              {
                "Les quantités et remises sont validées. Une offre acceptée possède une référence datée ; une nouvelle version explicite conserve l’historique et les montants déjà préparés. Le récapitulatif financier explique les écarts. Les échéances non préparées suivent les montants courants."
              }
            </li>
            <li>
              {
                "Corrige les dates des brouillons d’échéance et conserve la date de paiement saisie pendant la navigation. Personnalise les messages, complète leurs informations pratiques et distingue la copie du modèle de celle du message prêt. Aucun envoi ni paiement automatique."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 2.57 : animation en entreprise"}</summary>
          <ul>
            <li>
              {
                "L’accueil entreprise met les missions en cours et leur prochaine séance en premier. Le choix d’un parcours dispose d’une recherche, de catégories et d’un aperçu du public, des séances et du matériel."
              }
            </li>
            <li>
              {
                "La préparation indique les éléments prêts et regroupe les imprimés. Les actions évoluent avec l’état de la séance, puis proposent de préparer la suivante."
              }
            </li>
            <li>
              {
                "Pendant l’atelier, le chrono, la pause, les étapes et l’écran groupe restent accessibles. Un sommaire permet de changer d’étape ; les sauts sont confirmés. Sur ordinateur, le script et les repères de l’animateur sont côte à côte."
              }
            </li>
            <li>
              {
                "Le bilan distingue les informations collectives et les notes internes, avec un état d’enregistrement et un aperçu actualisé de la restitution. Le suivi commercial est organisé en quatre rubriques : Informations, Proposition, Organisation et Facturation."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>
            {"Nouveautés 2.56 : espacements et lecture sur mobile"}
          </summary>
          <ul>
            <li>
              {
                "Les formulaires d’accès et d’entreprise séparent mieux les champs et leurs explications. Le choix des tests autorisés utilise davantage de largeur, avec des commandes d’enregistrement plus compactes."
              }
            </li>
            <li>
              {
                "Sur téléphone, les champs du bilan et le texte des rapports disposent de plus de place. Les options, rubriques repliables et bandeaux ont des marges plus régulières. Les marges d’impression sont conservées."
              }
            </li>
            <li>
              {
                "Pendant une passation, la progression se compacte au défilement. « À compléter » et « Blocs » restent accessibles ; revenir en haut rétablit la présentation détaillée."
              }
            </li>
            <li>
              {
                "Les titres des parcours restent lisibles sur petit écran. Les commandes des ateliers sont alignées sur leur contenu, et l’accueil ne réserve plus l’espace d’une barre d’onglets masquée."
              }
            </li>
          </ul>
        </details>
        <details className="card tm-help">
          <summary>{"Nouveautés 2.55 : personnes, séances et accès"}</summary>
          <ul>
            <li>
              {
                "Parents et clients : l’espace choisi est respecté. Après l’identité, choisis un test ou prépare une séance. Les coordonnées et suppressions sont dans des rubriques séparées. Recherche un athlète existant pour le dossier d’un parent ; les réponses restent séparées."
              }
            </li>
            <li>
              {
                "Séance : choisis d’abord une personne. Les commandes restent visibles pendant la séance et la clôture ; les imports, transcriptions et exports sont repliables. L’état d’enregistrement indique si les notes sont conservées."
              }
            </li>
            <li>
              {
                "Coachs accompagnés : les choix sont gardés après une erreur. Un message mensuel non validé reste un brouillon sur cet appareil, jamais envoyé avant « Enregistrer le suivi ». La recherche et le filtre des outils gardent les cases cochées. Un récapitulatif présente l’offre avant création."
              }
            </li>
            <li>
              {
                "Le clavier reste dans la fenêtre active des outils, y compris lors d’une recherche imbriquée. Les devis signalent les coordonnées manquantes et permettent de les compléter avant impression."
              }
            </li>
          </ul>
        </details>
        <details className="tm-help"><summary>Nouveautés 2.87 — Plus de place sur tablette et un accent par espace</summary>
          <p>Les espaces Athlètes, Accompagnement, Cabinet et Entreprise ont chacun leur accent. Les dossiers, les tests et les passations gardent leurs commandes tactiles tout en présentant les actions plus haut.</p>
          <p>La notice est rangée par usage, les réglages proposent des accès directs et le choix d’un parcours Entreprise montre son aperçu avant création.</p>
        </details>
        <details className="tm-help"><summary>Nouveautés 2.88 — Continuité de séance et confort tablette</summary>
          <p>Un atelier réduit reste accessible depuis un indicateur avec chrono et pause. Le mode concentration laisse plus de place au script et garde l’aide incident disponible.</p>
          <p>Les nouveaux prospects demandent un choix d’offre. Les rapports signalent les sections à compléter avant export.</p>
          <p>Les mesures des exercices restent non renseignées tant que tu ne les choisis pas. Le catalogue propose recherche, famille et durée ; la lecture précise la pause et l’arrêt anticipé.</p>
          <p>Accueil paysage, dossiers triables, menus des résultats et consignes du bilan sont adaptés à la tablette. Les données antérieures sont conservées.</p>
        </details>
        <details className="tm-help"><summary>Nouveautés 2.89 — Navigation et finitions tablette</summary>
          <p>La reprise d’un atelier réserve sa place sous l’en-tête. Les menus Actions se ferment par Échap ou au toucher à l’extérieur, et les boutons indisponibles expliquent ce qui manque.</p>
          <p>Coachs accompagnés est accessible depuis le sélecteur et distingue connexion au suivi et gestion des accès. Les ressources Entreprise proposent une recherche de fiches et un filtre par parcours.</p>
          <p>Le sommaire des étapes s’ouvre dans un volet dédié. Les formulaires alignent leurs réponses, les rapports résument les rubriques restantes et les libellés accessibles suivent le sport affiché.</p>
        </details>
      </div>
    </section>
  );
}
