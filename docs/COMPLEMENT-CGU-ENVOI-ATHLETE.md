# Complément aux CGU : envoi d'un test par le supervisé à un athlète (projet, à faire valider)

Document de travail pour la relecture juridique. Il n'est branché nulle part : `src/legal.py` n'est pas modifié. Si le texte est validé, il s'ajoute aux CGU des supervisés, et `VERSION` de `legal.py` change pour forcer une nouvelle acceptation.

## Ce que fait la fonction (faits techniques)

- Un supervisé en accès complet crée un « athlète » : un repère (initiales ou numéro) et un sport, jamais un nom. Ces données restent dans son navigateur.
- Il peut envoyer un test à cet athlète par un lien. L'athlète remplit sur son téléphone ; ses réponses sont chiffrées (AES-256-GCM) sur son appareil avant d'être déposées. La clé figure dans le lien, après le « # », et n'est jamais transmise au serveur.
- Le dépôt est conservé 30 jours au plus, relevé une seule fois par le supervisé depuis sa page, déchiffré chez lui, puis effacé du serveur. L'éditeur ne peut pas lire le contenu ; il ne reçoit aucune copie.
- Un accord est coché par le supervisé avant la création du lien (athlète majeur, ou représentant légal pour un mineur).
- Sont exclus de l'envoi : les outils cliniques (PHQ-9, GAD-7, ISI, WHO-5, SWLS, AUDIT, Fagerström, PCL-5, ABQ, « Humeur et bien-être »), les tests destinés aux parents et ceux réservés au cabinet ou à la supervision. Certains tests envoyables comportent des alertes (sommeil, fatigue, estime de soi, stress, poids, protection) qui s'affichent au supervisé.

## Projet de clause (à insérer après l'article 7)

**Article 7 bis : Envoi d'un test à une personne accompagnée**

1. Le Supervisé peut envoyer un test à une personne qu'il accompagne par un lien personnel. Il agit alors en qualité de responsable de traitement des réponses, conformément à l'article 7.
2. Avant de créer le lien, le Supervisé informe la personne de l'usage qui sera fait de ses réponses et obtient son accord ; pour une personne mineure, il obtient l'accord de son représentant légal et lui adresse le lien. Il coche l'accord dans l'application avant la création du lien.
3. Le Supervisé n'envoie le lien qu'à la personne concernée (ou à son représentant légal) et par un canal dont il s'est assuré qu'il est personnel. Quiconque détient le lien peut répondre une fois ; il appartient au Supervisé de ne pas le diffuser.
4. Le Supervisé n'utilise pas cette fonction pour recueillir des informations sur la santé physique ou psychique de la personne au-delà de ce que son accompagnement justifie, ni pour un usage étranger à son activité.
5. Les réponses déposées sont chiffrées sur l'appareil de la personne ; l'éditeur ne peut pas les lire et n'en conserve aucune copie. Elles sont conservées sur le serveur 30 jours au plus, puis supprimées, ou supprimées dès leur relève.
6. Les résultats et les alertes affichés par l'application sont des hypothèses de travail, jamais un diagnostic. Le Supervisé reste seul responsable de leur lecture et des suites données, y compris de ses obligations légales de protection d'une personne en danger (en France, 119 pour un mineur, 3114 pour une détresse suicidaire) et de l'orientation vers un professionnel de santé.
7. Le Supervisé ne conserve pas les réponses plus longtemps que nécessaire à l'accompagnement et sécurise son appareil. Il répond aux demandes d'accès, de rectification ou d'effacement de la personne.

## Ligne à ajouter dans la politique de confidentialité (section 3)

« **Athlètes accompagnés par un supervisé (boîte aux lettres éphémère).** Lorsqu'un Supervisé envoie un test à une personne qu'il accompagne, les réponses sont chiffrées (AES-256) sur l'appareil de la personne avant d'être déposées sur le serveur ; la clé figure uniquement dans le lien, après le « # ». L'éditeur ne peut pas les lire. Le dépôt est conservé 30 jours au plus et effacé dès sa relève par le Supervisé. Base légale : le consentement de la personne (ou de son représentant légal) recueilli par le Supervisé, responsable de traitement. »

## Questions pour l'avocate

1. **Rôle de l'éditeur.** Il héberge un dépôt chiffré qu'il ne peut pas lire. Est-il sous-traitant, simple hébergeur technique ou autre ? Faut-il un contrat de sous-traitance avec chaque supervisé ?
2. **Données de santé.** Plusieurs tests touchent à la santé (sommeil, fatigue, stress, poids, estime de soi). Le chiffrement de bout en bout suffit-il, ou faut-il un hébergeur certifié HDS ? L'accord à recueillir doit-il être explicite et distinct ?
3. **Mineurs.** L'accord du représentant légal suffit-il, ou faut-il aussi l'information du mineur ? À partir de quel âge le consentement du mineur seul est-il valable pour ce type de test ?
4. **Alertes.** Le supervisé qui voit une alerte (danger, mise à l'écart, intimidation) a-t-il un devoir précis ? La mention du 119 et du responsable du club dans l'application est-elle suffisante ?
5. **Preuve de l'accord.** Une case cochée côté supervisé suffit-elle, ou faut-il une trace conservée (date, version du texte) ?
6. **Durée.** 30 jours de conservation sur le serveur : acceptable, ou à raccourcir ?
