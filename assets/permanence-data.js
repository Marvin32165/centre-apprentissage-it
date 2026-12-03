/* Situations fictives. Les pages indiquées donnent les explications et leurs sources. */
window.IT_PERMANENCE = [
  {
    id: "impression", titre: "Imprimante partagée",
    appel: "« L’imprimante du secrétariat ne sort que des pages blanches et j’ai une réunion dans une heure. »",
    questions: [
      ["Qui rencontre le problème et existe-t-il une autre imprimante utilisable ?", "Une collègue a le même symptôme sur cette imprimante. L’autre imprimante du bâtiment fonctionne."],
      ["Quel est votre modèle de PC ?", "Je travaille sur un portable du service. Une collègue a le même symptôme sur cette imprimante et une autre imprimante du bâtiment fonctionne."],
      ["Le papier est-il neuf ?", "Le papier a été rechargé hier. Une collègue obtient aussi des pages blanches et une autre imprimante du bâtiment fonctionne."]
    ],
    choixQuestion: 0,
    actions: [
      "Attribuer la panne à l’ordinateur de la personne et réinstaller son pilote.",
      "Vérifier que l’autre imprimante permet de préparer la réunion, puis documenter le défaut sur le matériel partagé.",
      "Clôturer immédiatement le ticket puisque la réunion peut se tenir."
    ],
    choixAction: 1,
    redaction: "Rédige un résumé de ticket et une phrase pour annoncer la suite à l’appelant.",
    attendu: "Imprimante partagée du secrétariat : pages blanches pour deux personnes. Une autre imprimante est disponible. Demander confirmation du contournement, puis transmettre les faits au bon interlocuteur si le diagnostic se poursuit.",
    retour: "L’étendue du problème et le contournement te permettent de distinguer le besoin immédiat du diagnostic à poursuivre.",
    cours: "j1.html#priorite", lecture: "Trier par impact et urgence"
  },
  {
    id: "compte", titre: "Compte verrouillé",
    appel: "« J’ai changé mon mot de passe ce matin. Depuis, mon compte se verrouille à chaque déverrouillage. Pouvez-vous le réinitialiser encore une fois ? »",
    questions: [
      ["Quel est l’ancien mot de passe ?", "Je peux vous le donner. Mon téléphone professionnel me redemande aussi de me connecter depuis ce matin."],
      ["Quand a eu lieu le premier verrouillage, et quels appareils ou services utilisent encore ce compte ?", "Ça a commencé après la modification. Mon téléphone professionnel redemande l’identification depuis."],
      ["Souhaitez-vous désactiver la vérification d’identité pour gagner du temps ?", "Je suis pressé, mais mon téléphone professionnel redemande aussi de me connecter depuis ce matin."]
    ],
    choixQuestion: 1,
    actions: [
      "Vérifier l’identité par le canal prévu, noter quand le compte se reverrouille et rechercher la source par la procédure autorisée.",
      "Demander le mot de passe actuel pour reproduire le souci à la place de l’utilisateur.",
      "Déverrouiller en boucle en attendant que ça passe."
    ],
    choixAction: 0,
    redaction: "Écris une note interne qui distingue le constat de l’hypothèse.",
    attendu: "Verrouillages répétés après le changement du matin. Le téléphone demande une reconnexion. Hypothèse à vérifier : un appareil ou une session réutilise d’anciens identifiants. Vérifier l’identité et suivre la procédure autorisée.",
    retour: "Les verrouillages et la demande de reconnexion sont observés. Le lien entre les deux reste une hypothèse. La procédure de vérification et les droits sont à vérifier sur place.",
    cours: "j6.html#actes", lecture: "Comptes et actes du support"
  },
  {
    id: "reseau", titre: "Site inaccessible",
    appel: "« Je peux accéder à d’autres sites, mais le portail ne s’ouvre pas depuis le bureau. »",
    questions: [
      ["Pouvez-vous redémarrer le PC maintenant ?", "Pas tout de suite. Le navigateur affiche « adresse introuvable » pour le portail et d’autres sites s’ouvrent."],
      ["Quelle marque est votre écran ?", "Je ne sais pas. Le navigateur affiche « adresse introuvable » pour le portail et d’autres sites s’ouvrent."],
      ["Quel est le message exact, et quelqu’un d’autre reproduit-il la panne au même endroit ?", "« Adresse introuvable » pour le portail. Une collègue au même endroit peut ouvrir ce portail."]
    ],
    choixQuestion: 2,
    actions: [
      "Changer directement les paramètres DNS du poste.",
      "Déclarer la panne du portail pour toute l’organisation.",
      "Vérifier le nom utilisé et comparer la résolution de ce nom sur le poste touché et un poste de référence, en suivant la procédure."
    ],
    choixAction: 2,
    redaction: "Note ton premier test, son résultat attendu et ce que tu ferais si le test échoue.",
    attendu: "Confirmer l’adresse du portail, puis tester la résolution du nom depuis le poste. Comparer le résultat avec un poste qui ouvre le portail. Noter les erreurs exactes et le périmètre avant d’envisager un changement.",
    retour: "Un message navigateur oriente le diagnostic. Le test de résolution et la comparaison te donnent une observation exploitable.",
    cours: "j5.html#methode", lecture: "La méthode de diagnostic réseau"
  },
  {
    id: "messagerie", titre: "Outlook au démarrage",
    appel: "« Outlook se ferme tout seul quand je l’ouvre. Je dois lire un courriel important. »",
    questions: [
      ["La messagerie s’ouvre-t-elle sur le web, et que voyez-vous au moment où l’application se ferme ?", "Les messages sont visibles sur le web. L’application se ferme juste après la fenêtre de démarrage."],
      ["Combien de messages avez-vous reçus aujourd’hui ?", "Je les vois sur le web et je ne les ai pas comptés. L’application du poste se ferme au lancement."],
      ["Pouvez-vous supprimer tous vos anciens dossiers ?", "J’en ai besoin. Ils sont visibles sur le web, c’est l’application qui se ferme au lancement."]
    ],
    choixQuestion: 0,
    actions: [
      "Commencer par supprimer tous les fichiers de données Outlook.",
      "Utiliser le web si l’organisation le permet pour accéder au courriel, puis confirmer la version et cadrer la panne côté application.",
      "Escalader directement comme une coupure de toute la messagerie."
    ],
    choixAction: 1,
    redaction: "Écris en deux lignes ce que tu dis au demandeur et ce que tu notes pour l’équipe.",
    attendu: "Public : l’accès web fonctionne et permet de consulter le courriel, si cet accès est autorisé. Interne : l’application se ferme après son écran de démarrage, web testé avec succès, version à confirmer avant les tests sur le poste.",
    retour: "Le web fournit un contournement et oriente vers le poste. Le prochain test dépend de la version et des outils autorisés.",
    cours: "j7.html#outlook", lecture: "Les pannes Outlook"
  },
  {
    id: "securite", titre: "Notifications inattendues",
    appel: "« Je reçois des demandes d’approbation sur mon téléphone alors que je ne me connecte nulle part. Est-ce que j’en valide une pour que ça s’arrête ? »",
    questions: [
      ["Quel code est affiché ? Lisez-le-moi.", "Je n’ai communiqué aucun code et je n’ai rien approuvé."],
      ["À quelle heure les demandes ont-elles commencé, et en avez-vous approuvé une ou communiqué un code ?", "Trois demandes depuis cinq minutes. Je n’ai rien approuvé et je n’ai communiqué aucun code."],
      ["Quel modèle de téléphone utilisez-vous ?", "C’est mon téléphone habituel. Je n’ai rien approuvé et je n’ai communiqué aucun code."]
    ],
    choixQuestion: 1,
    actions: [
      "Conseiller d’approuver la prochaine notification pour confirmer qu’elle est légitime.",
      "Attendre de voir si les notifications reviennent demain.",
      "Demander de ne rien approuver, noter les faits et signaler immédiatement par le canal de sécurité prévu."
    ],
    choixAction: 2,
    redaction: "Rédige une transmission courte avec l’heure, ce qui est connu et la consigne donnée.",
    attendu: "Trois demandes MFA reçues en cinq minutes sans tentative de connexion déclarée. Aucune validation ni divulgation signalée. Consigne donnée de ne pas approuver. Transmis au canal de sécurité prévu.",
    retour: "Le signalement rapide prime. Le canal et les actions que le service desk est autorisé à faire sont à vérifier sur place.",
    cours: "j8.html#securite", lecture: "Les premiers réflexes de sécurité"
  },
  {
    id: "materiel", titre: "PC de salle sans image",
    appel: "« Ce PC de la salle s’allume, mais l’écran reste noir. Les autres machines semblent fonctionner. »",
    questions: [
      ["Quel logiciel était ouvert la veille ?", "Je ne sais pas. Le voyant du PC est allumé, et l’écran affiche « Aucun signal »."],
      ["Quelle est la couleur du bureau Windows ?", "Je ne vois pas Windows. Le voyant du PC est allumé et l’écran affiche « Aucun signal »."],
      ["Que montrent le voyant du PC et l’écran, et un poste voisin fonctionne-t-il ?", "Voyant PC allumé, écran sur « Aucun signal ». Le poste voisin est utilisable."]
    ],
    choixQuestion: 2,
    actions: [
      "Vérifier le chemin d’affichage visible, l’entrée de l’écran et le câble selon les droits, puis consigner ce qui change.",
      "Remplacer la carte mère dès le premier constat.",
      "Conclure à une panne Windows et réinstaller le système."
    ],
    choixAction: 0,
    redaction: "Prépare une transmission au collègue sur site avec un test proposé et le contournement disponible.",
    attendu: "Un PC de la salle sans image, voyant allumé, écran « Aucun signal », poste voisin utilisable. Vérifier l’entrée choisie et le raccordement de l’écran avant d’aller plus loin. Noter le résultat de chaque vérification.",
    retour: "Commence par un test visible et réversible. La panne ne se localise pas au seul voyant du PC.",
    cours: "j9.html#composants", lecture: "Composants et premiers constats"
  },
  {
    id: "portail-etudiant",
    titre: "Portail et webmail refusés",
    appel: "« MyUMONS refuse ma connexion. J’ai besoin de mon horaire dans vingt minutes. »",
    questions: [
      [
        "Quel est le message exact, et le webmail accepte-t-il le même compte ?",
        "Le portail indique « connexion refusée ». Le webmail aussi. Une autre étudiante peut ouvrir le portail."
      ],
      [
        "Avez-vous essayé de retrouver l’horaire sur un autre navigateur ?",
        "Non. Je n’ai pas encore testé les autres services avec ce compte."
      ],
      [
        "À quelle heure commence le cours ?",
        "Dans vingt minutes. Je ne sais pas si mon compte fonctionne ailleurs."
      ]
    ],
    choixQuestion: 0,
    actions: [
      "Qualifier le dossier comme un problème d’affichage de l’horaire et le transmettre uniquement à la scolarité.",
      "Vérifier l’identité selon la procédure avant toute action sur le compte, noter les deux échecs et orienter vers le canal officiel pour l’horaire.",
      "Demander un nouveau test sur le même portail, puis déclarer une panne générale s’il échoue."
    ],
    choixAction: 1,
    redaction: "Écris un titre, deux faits observés et une phrase publique qui distingue le compte de l’urgence de l’horaire.",
    attendu: "Accès MyUMONS et webmail refusé pour un même compte. Une autre étudiante accède au portail. Pas de panne générale établie. Vérification d’identité et voie de récupération à vérifier sur place. Pour l’horaire, proposer un canal officiel si disponible, sans promettre de délai.",
    retour: "L’horaire explique l’urgence, pas la cause. L’échec sur deux services oriente l’enquête vers le compte ou l’authentification sans prouver un verrouillage. Si tu as seulement établi le délai, commence par obtenir le message et le périmètre avant d’agir.",
    cours: "j2.html#identite",
    lecture: "Vérifier une identité pendant un appel"
  },
  {
    id: "salle-debut-cours",
    titre: "Salle indisponible avant un cours",
    appel: "« Quatre postes sont inutilisables et le cours commence dans dix minutes. »",
    questions: [
      [
        "Depuis quand le problème existe-t-il ?",
        "Découvert à l’ouverture de la salle. Je n’ai encore testé que les quatre postes du fond."
      ],
      [
        "Qu’est-ce qui échoue, combien de places restent disponibles et une autre salle est-elle utilisable ?",
        "Les quatre postes du fond n’ont plus accès aux ressources du cours. Les autres fonctionnent mais il manque quatre places. L’enseignant ne connaît pas de salle libre."
      ],
      [
        "Quel est le numéro d’inventaire d’un poste ?",
        "Je peux le relever. Les quatre postes concernés sont dans la même rangée."
      ]
    ],
    choixQuestion: 1,
    actions: [
      "Regrouper sous un incident de salle, préciser l’impact et le délai, puis faire vérifier une solution de repli selon les règles locales.",
      "Ouvrir quatre incidents sans les relier et attendre le diagnostic du premier poste.",
      "Déclarer tous les cours du bâtiment bloqués et demander une intervention générale."
    ],
    choixAction: 0,
    redaction: "Rédige une transmission qui explique l’urgence, le périmètre et la décision à prendre.",
    attendu: "Salle fictive : quatre places inutilisables sur une même rangée, autres places occupées, début dans dix minutes. Pas de salle de repli confirmée. Orienter selon le circuit à vérifier sur place et demander qui vérifie la capacité de remplacement.",
    retour: "Quatre postes ne veulent pas dire tout le bâtiment. L’heure de début et les places manquantes motivent la prise en charge ; le niveau exact dépend de la procédure locale.",
    cours: "j1.html#priorite",
    lecture: "Distinguer impact et urgence"
  },
  {
    id: "tiers-presse",
    titre: "Un tiers appelle pour un accès",
    appel: "« Ma collègue est absente. Pouvez-vous me donner accès à son espace juste pour cet après-midi ? »",
    questions: [
      [
        "Pouvez-vous me communiquer l’adresse de votre collègue ?",
        "Je l’ai, mais je ne sais pas si l’accès a déjà été approuvé."
      ],
      [
        "Quel dossier vous faut-il, pour quel besoin, et une demande d’accès approuvée existe-t-elle ?",
        "Seulement le dossier de l’événement. Je n’ai pas de validation ; j’en ai besoin avant 15 h."
      ],
      [
        "Vous voulez un accès temporaire ou permanent ?",
        "Temporaire. Je n’ai pas demandé d’approbation."
      ]
    ],
    choixQuestion: 1,
    actions: [
      "Accorder un accès temporaire au dossier dès qu’un second collègue confirme verbalement le besoin.",
      "Demander à la personne de récupérer le compte auprès de sa collègue absente.",
      "Consigner le besoin et son délai, puis orienter vers la demande d’accès autorisée sans modifier les droits."
    ],
    choixAction: 2,
    redaction: "Écris ce que tu notes dans le ticket puis ce que tu annonces à la personne.",
    attendu: "Accès demandé pour un dossier précis avant 15 h ; validation non fournie. Orienter vers la demande prévue, responsable d’approbation et vérification d’identité à vérifier sur place. Expliquer qu’aucun accès ne sera changé à ce stade.",
    retour: "Réduire le périmètre à un dossier aide à formuler la demande. Même temporaire, un accès ne remplace ni l’autorisation ni la vérification requise.",
    cours: "j6.html#actes",
    lecture: "Qualifier une demande de droits"
  },
  {
    id: "partage-refuse",
    titre: "Un lecteur partagé refuse l’accès",
    appel: "« Je vois le lecteur du service, mais le dossier d’équipe affiche « accès refusé ». »",
    questions: [
      [
        "Les autres services répondent-ils, quel dossier est visé et cet accès a-t-il déjà fonctionné pour vous ?",
        "Les autres services répondent. C’est le dossier d’équipe. Je viens d’arriver et je ne l’ai jamais ouvert."
      ],
      [
        "Avez-vous reconnecté le câble réseau ?",
        "Non. Le lecteur apparaît et le dossier affiche toujours le refus."
      ],
      [
        "Quel navigateur ouvrez-vous le plus souvent ?",
        "Ce n’est pas dans le navigateur : c’est dans l’explorateur de fichiers."
      ]
    ],
    choixQuestion: 0,
    actions: [
      "Reclasser le signalement comme une panne générale de partage sans autre vérification.",
      "Vérifier le chemin et qualifier une demande d’accès possible, sans ajouter de droit avant validation.",
      "Demander systématiquement la réinstallation du client réseau sur le poste."
    ],
    choixAction: 1,
    redaction: "Écris une note qui sépare le message, la portée et l’hypothèse.",
    attendu: "Lecteur visible, accès refusé au dossier, aucun accès confirmé auparavant. Autres services utilisables. Vérifier le chemin et le circuit d’habilitation. L’accès non accordé est une hypothèse ; pas de panne générale établie.",
    retour: "« Ça ne marche pas » peut signaler une panne ou un accès jamais accordé. L’historique change le tri, mais ne permet pas de déduire à lui seul quels droits sont nécessaires.",
    cours: "j5.html#lecteurs",
    lecture: "Diagnostiquer un lecteur partagé"
  },
  {
    id: "profil-session",
    titre: "Session Windows sans les fichiers habituels",
    appel: "« Depuis ma connexion, mon bureau est vide. J’ai peur d’avoir perdu mes documents. »",
    questions: [
      [
        "Avez-vous remarqué que le fond d’écran avait changé ?",
        "Oui, il est différent, mais je ne sais pas si les fichiers ont disparu."
      ],
      [
        "Pouvez-vous recréer un document pour voir ?",
        "Je préfère d’abord retrouver mon travail."
      ],
      [
        "Quel message est apparu à la connexion, et les documents sont-ils visibles dans l’emplacement habituel ou autorisé ?",
        "Windows a affiché un message sur un profil temporaire. Je n’ai pas encore vérifié l’emplacement habituel."
      ]
    ],
    choixQuestion: 2,
    actions: [
      "Ne pas utiliser ce bureau comme unique lieu de sauvegarde ; noter le message, vérifier l’emplacement autorisé et préserver les données avant toute réparation.",
      "Supprimer l’ancien profil pour laisser Windows en recréer un avant de vérifier les fichiers.",
      "Conclure que les fichiers ont été effacés parce que le bureau est vide."
    ],
    choixAction: 0,
    redaction: "Rédige une phrase rassurante qui ne promet pas que les données sont intactes.",
    attendu: "Le bureau affiché a changé et Windows signale un profil temporaire. Cela ne permet pas de conclure à une perte. Vérifier l’emplacement des données et la sauvegarde autorisée avant toute modification du profil.",
    retour: "Un bureau différent est un symptôme, pas la preuve que les documents ont disparu. Le message exact et l’emplacement des fichiers doivent guider le diagnostic.",
    cours: "j4.html#profils",
    lecture: "Comparer session et profil utilisateur"
  },
  {
    id: "wifi-visiteur",
    titre: "Un réseau invité manque au téléphone",
    appel: "« Je suis en visite et je ne vois aucun réseau qui ressemble à un Wi-Fi invité. »",
    questions: [
      [
        "Quelle est la marque du téléphone ?",
        "Un téléphone personnel. Je suis dans le hall, le Wi-Fi est activé."
      ],
      [
        "Dans quel bâtiment êtes-vous, quels réseaux voyez-vous et vous a-t-on communiqué un accès officiel ?",
        "Dans le hall. Deux réseaux apparaissent mais aucun nom ne m’a été communiqué et je n’ai pas d’identifiant institutionnel."
      ],
      [
        "Avez-vous installé un profil Wi-Fi récemment ?",
        "Non. Je ne connais pas le nom de réseau recommandé."
      ]
    ],
    choixQuestion: 1,
    actions: [
      "Vérifier par le canal officiel si un accès invité est prévu dans ce lieu et donner uniquement les instructions validées.",
      "Supposer que le réseau le plus puissant est prévu pour les visiteurs.",
      "Envoyer la procédure eduroam comme si tout visiteur disposait déjà d’un compte compatible."
    ],
    choixAction: 0,
    redaction: "Formule la réponse à donner sans inventer le nom du réseau ni la procédure locale.",
    attendu: "Visiteur dans le hall, Wi-Fi actif, accès officiel non communiqué. Vérifier sur place la couverture et le circuit d’accès invité. Donner les instructions officielles si elles existent ; ne recommander aucun réseau sur son seul nom.",
    retour: "Voir des réseaux ne garantit pas qu’ils sont prévus pour ce visiteur. Une procédure destinée à des personnes disposant d’identifiants compatibles ne s’applique pas automatiquement.",
    cours: "j5.html#eduroam",
    lecture: "Distinguer accès invité et eduroam"
  },
  {
    id: "distance-interrompue",
    titre: "La prise en main s’arrête",
    appel: "« L’assistance à distance s’est coupée juste au moment où vous regardiez mon poste. »",
    questions: [
      [
        "Pouvez-vous relancer dès que je vous envoie un autre code ?",
        "Le poste est devant moi, mais j’ai ouvert un dossier contenant des informations sensibles."
      ],
      [
        "Votre ordinateur s’est-il éteint ?",
        "Non, il fonctionne encore. J’avais ouvert un dossier sensible pendant l’intervention."
      ],
      [
        "Avez-vous encore la main, avez-vous fermé ce qui est sensible et souhaitez-vous reprendre ?",
        "J’ai la main. Le dossier sensible est toujours ouvert ; je veux le fermer avant de reprendre."
      ]
    ],
    choixQuestion: 2,
    actions: [
      "Traiter la coupure comme un accord de reprise et demander aussitôt une nouvelle autorisation dans l’outil.",
      "Laisser fermer le dossier, redire l’action prévue et obtenir un accord explicite avant de reprendre avec l’outil autorisé.",
      "Demander que le dossier reste affiché pour confirmer visuellement ce qu’il contient."
    ],
    choixAction: 1,
    redaction: "Écris la phrase qui permet une reprise consentie sans demander ce que contient le dossier.",
    attendu: "Session interrompue ; la personne a repris la main. « Fermez ce que vous ne souhaitez pas partager. Quand vous serez prêt, puis-je reprendre uniquement pour vérifier le symptôme annoncé ? » Outil et règle locale à vérifier sur place.",
    retour: "La coupure est un bon point d’arrêt. Un nouveau code ne remplace pas un accord compris, et tu n’as pas besoin de connaître le contenu du dossier sensible.",
    cours: "j8.html#consentement",
    lecture: "Cadrer une assistance à distance"
  },
  {
    id: "bitlocker",
    titre: "Écran de récupération au démarrage",
    appel: "« Le poste affiche une demande de clé BitLocker. J’ai un dossier à remettre demain. »",
    questions: [
      [
        "Que dit l’écran et de quel poste s’agit-il ? Ne lisez ni ne transmettez la clé.",
        "L’écran demande une clé de récupération. C’est un poste géré que je peux identifier par son étiquette."
      ],
      [
        "Pouvez-vous réessayer après un arrêt complet ?",
        "Je peux, mais je ne sais pas pourquoi l’écran est apparu."
      ],
      [
        "Le dossier sur le poste est-il volumineux ?",
        "Je ne sais pas. Je peux donner la référence d’inventaire du poste."
      ]
    ],
    choixQuestion: 0,
    actions: [
      "Faire réinstaller Windows dès maintenant sans vérifier les données.",
      "Demander à la personne de communiquer une éventuelle clé dans le ticket.",
      "Identifier le poste et le demandeur par le canal prévu, documenter le message et faire suivre vers la procédure de récupération autorisée."
    ],
    choixAction: 2,
    redaction: "Rédige une transmission qui conserve les observations sans inclure de secret.",
    attendu: "Poste géré identifié par son inventaire, écran de récupération BitLocker, cause inconnue. Aucun changement effectué. Vérifier l’identité, les droits et le circuit autorisé de récupération ; ne mettre aucune clé dans le ticket.",
    retour: "L’écran prouve qu’une récupération est demandée, pas pourquoi. Le droit d’accéder à une clé et le circuit de récupération se vérifient sur place.",
    cours: "j9.html#demarrage",
    lecture: "Relire le démarrage et la récupération BitLocker"
  },
  {
    id: "deploiement-salle",
    titre: "Poste de salle non prêt",
    appel: "« Un poste installé hier démarre, mais l’enseignant ne peut pas commencer sa séance dessus. »",
    questions: [
      [
        "Voulez-vous que je planifie déjà une réinstallation ?",
        "Je préférerais savoir ce qui manque. Le poste voisin fonctionne."
      ],
      [
        "Quel usage échoue, sur quel poste, et le même usage fonctionne-t-il sur un poste comparable ?",
        "Le logiciel prévu est absent sur ce poste. Il s’ouvre sur le voisin avec le même compte."
      ],
      [
        "Combien de séances sont prévues cette semaine ?",
        "Celle-ci d’abord. Nous avons un poste de repli."
      ]
    ],
    choixQuestion: 1,
    actions: [
      "Proposer le poste de repli, relever l’inventaire et comparer le poste à la liste de recette avant de le déclarer prêt.",
      "Déclarer le poste conforme car il démarre et laisser l’enseignant chercher seul.",
      "Installer une copie trouvée en ligne pour rendre le poste disponible plus vite."
    ],
    choixAction: 0,
    redaction: "Rédige le constat de recette et précise si le cours peut avancer.",
    attendu: "Poste démarré mais logiciel attendu absent ; même compte et logiciel fonctionnels sur le poste voisin. Repli disponible. Le poste n’est pas validé pour cet usage ; comparer la recette et l’installation autorisée.",
    retour: "Le repli débloque la séance sans rendre le poste conforme. Le même usage sur un poste comparable fournit un point de référence.",
    cours: "j9.html#salles",
    lecture: "Valider un poste en salle"
  },
  {
    id: "dock-reseau",
    titre: "Poste connecté, station sans réseau",
    appel: "« Le portable a Internet en Wi-Fi, mais pas via la station du bureau. »",
    questions: [
      [
        "Pouvez-vous oublier le réseau Wi-Fi ?",
        "Le Wi-Fi fonctionne. C’est en branchant la station que j’ai remarqué le problème."
      ],
      [
        "Quand le bureau a-t-il été attribué ?",
        "Aujourd’hui. Je n’ai pas encore testé la station avec un autre poste."
      ],
      [
        "Le problème suit-il le portable, la station ou cette prise ? Existe-t-il un ensemble de référence autorisé ?",
        "Le portable fonctionne avec une autre station. Personne n’a encore testé cette prise et cette station séparément."
      ]
    ],
    choixQuestion: 2,
    actions: [
      "Remplacer d’emblée la carte réseau du portable.",
      "Comparer un élément à la fois sur un ensemble autorisé et noter quel changement fait réapparaître le réseau.",
      "Modifier en même temps le câble, le port et les réglages réseau pour faire aboutir le test."
    ],
    choixAction: 1,
    redaction: "Propose deux essais successifs qui changent chacun un seul élément.",
    attendu: "Portable opérationnel sur autre station. En suivant la procédure, comparer d’abord un câble de référence sur la même installation, puis une station ou une prise de référence en gardant les autres éléments constants. Consigner chaque résultat ; le Wi-Fi est un repli si autorisé.",
    retour: "Le portable fonctionne dans une autre configuration. Cela rend utile un test comparatif, mais ne désigne encore ni le câble, ni la prise, ni la station.",
    cours: "j5.html#methode",
    lecture: "Comparer un élément à la fois"
  },
  {
    id: "collecte-poste",
    titre: "Un portable doit quitter le service",
    appel: "« On récupère le portable cet après-midi. Puis-je le remettre à zéro avant le passage ? »",
    questions: [
      [
        "Quel est l’objectif de la collecte, et la sauvegarde et l’effacement ont-ils été validés ?",
        "Le poste est rendu au parc. Je ne sais pas si les fichiers doivent être repris ni qui a demandé l’effacement."
      ],
      [
        "Pouvez-vous le brancher et le laisser allumé ?",
        "Le portable démarre. Je n’ai pas de consigne sur les données."
      ],
      [
        "Est-ce que l’ancien utilisateur a nettoyé son bureau ?",
        "Je ne sais pas. Le poste a encore son étiquette."
      ]
    ],
    choixQuestion: 0,
    actions: [
      "Lancer la remise à zéro parce que le poste quitte son utilisateur actuel.",
      "Demander qu’on copie les dossiers vers un espace personnel avant de l’effacer.",
      "Tracer la collecte et suspendre l’effacement tant que la destination des données et l’autorisation ne sont pas confirmées."
    ],
    choixAction: 2,
    redaction: "Rédige une note de prise en charge qui nomme ce qui doit être confirmé avant effacement.",
    attendu: "Retour au parc, matériel repéré, aucun effacement lancé. À vérifier sur place : personne habilitée, sort des données, sauvegarde autorisée et méthode d’effacement éventuellement requise.",
    retour: "Prendre en charge le poste et autoriser son effacement sont deux décisions distinctes. La collecte peut être documentée sans modifier le disque.",
    cours: "j9.html#salles",
    lecture: "Revoir réception, parc et effacement"
  },
  {
    id: "incident-deja-signale",
    titre: "Un nouvel appel pour un incident connu",
    appel: "« Je rappelle pour le portail. Maintenant l’accueil a le même problème que moi. »",
    questions: [
      [
        "Quel mot de passe avez-vous utilisé depuis le dernier appel ?",
        "Je ne vais pas le communiquer. Nous avons les mêmes erreurs à l’accueil."
      ],
      [
        "Avez-vous la référence du ticket, le message exact et les postes touchés depuis le dernier point ?",
        "La référence est disponible. L’accueil voit le même message sur deux postes depuis dix minutes ; le premier signalement venait d’un autre local."
      ],
      [
        "Préférez-vous qu’on vous rappelle plutôt que de noter l’information ?",
        "Oui si possible, mais l’accueil doit continuer de recevoir les visiteurs."
      ]
    ],
    choixQuestion: 1,
    actions: [
      "Vérifier que les observations concordent, rattacher l’information à l’incident et mettre à jour le périmètre et la suite annoncée.",
      "Clôturer le premier ticket puisqu’un second appel remplace le premier.",
      "Ouvrir trois incidents isolés et annoncer un délai de réparation à chaque personne."
    ],
    choixAction: 0,
    redaction: "Écris une mise à jour destinée à l’équipe et une phrase distincte destinée au demandeur.",
    attendu: "Interne : deux postes de l’accueil reproduisent le même message que le premier signalement, depuis dix minutes ; périmètre à réévaluer. Public : « J’ai ajouté l’information à l’incident en cours. Voici la prochaine étape que je peux vous confirmer. » Ne pas promettre un délai inconnu.",
    retour: "Un deuxième signalement rend le périmètre plus clair. Le rapprochement se fait sur les faits concordants, pas simplement sur le mot « portail ». Vérifier le circuit local et séparer note interne et réponse publique.",
    cours: "j3.html#commentaires",
    lecture: "Distinguer la note interne et la réponse publique"
  }
];

/* Variantes fictives : une nouvelle information oblige à revoir une décision. */
window.IT_PERMANENCE_VARIANTES = {
  impression: ["L’autre imprimante est réservée et personne ne peut y imprimer avant la réunion.", "L’ancien contournement n’est plus disponible. Demande s’il existe un autre moyen autorisé de préparer la réunion et retrie l’urgence sans déclarer toutes les imprimantes en panne."],
  compte: ["Le compte se verrouille de nouveau alors que le téléphone professionnel est éteint depuis une heure.", "Ne retiens plus le téléphone comme seule piste. Note quand le nouveau verrouillage est survenu, confirme les autres sessions possibles et suis le circuit autorisé sans multiplier les déverrouillages."],
  reseau: ["Deux collègues sur le même réseau ne peuvent plus ouvrir le portail non plus, mais les autres sites fonctionnent.", "Élargis le périmètre : plusieurs postes et un seul portail. Compare un poste affecté avec un point de référence autorisé et rapproche les signalements. Le message seul ne prouve toujours pas la cause."],
  messagerie: ["Le webmail ouvre la boîte, mais le courriel recherché ne s’y trouve pas non plus.", "Le web confirme l’accès à la boîte sans résoudre le besoin immédiat. Distingue la fermeture d’Outlook de la recherche du message ; précise ce qu’il manque et quel contrôle ou canal de suivi convient à chaque symptôme."],
  securite: ["La personne te rappelle : elle a en fait validé une des notifications sans l’avoir déclenchée.", "Mets à jour le ticket : validation rapportée, heure à préciser et contexte. Traite le signalement selon le circuit d’incident de sécurité autorisé. Ne demande ni code ni mot de passe, et ne conclus pas que le compte a été compromis sans éléments."],
  materiel: ["Le même écran affiche correctement l’image avec un autre poste et le même câble.", "Le test réduit le doute sur l’écran et le câble dans cette configuration. Oriente le contrôle vers la sortie ou le démarrage du poste initial, sans changer plusieurs pièces à la fois."],
  "portail-etudiant": ["Le webmail fonctionne finalement en navigation privée ; seul MyUMONS refuse encore la connexion dans le navigateur habituel.", "Réduis le périmètre : ne garde pas « deux services en panne ». Compare le même portail dans une session de navigateur distincte si c’est autorisé. L’horaire reste un besoin urgent à traiter séparément."],
  "salle-debut-cours": ["Une autre salle dispose de quatre places, mais elle n’a pas le logiciel dont ce cours a besoin.", "Le repli n’est pas encore utilisable. Vérifie le besoin avec l’enseignant, garde l’incident de rangée ouvert et demande qui valide une solution compatible avec le cours."],
  "tiers-presse": ["Une approbation est jointe, mais elle porte sur un autre dossier que celui demandé.", "Mentionne l’écart entre demande et approbation ; ne transpose pas l’accord. Demande une validation qui porte sur le bon dossier par le circuit prévu, sans inscrire de données inutiles."],
  "partage-refuse": ["L’appelant montre qu’il ouvrait le même dossier hier et qu’une collègue habituelle obtient maintenant le même refus.", "Le signal ne ressemble plus à une simple première demande d’accès. Vérifie le périmètre, cherche les changements ou incidents signalés et ne modifie aucun droit avant d’avoir identifié le circuit adapté."],
  "profil-session": ["Les documents sont visibles dans l’emplacement autorisé depuis un autre poste.", "Note la récupération de l’accès par ce poste comme contournement. L’incident de session initial reste à vérifier ; évite d’écrire que tous les fichiers locaux sont intacts."],
  "wifi-visiteur": ["Un autre visiteur a reçu des instructions officielles et se connecte sur place.", "Puisque l’accès invité fonctionne au moins pour une personne, vérifie que l’appelant dispose de ses propres instructions et que le lieu est le même. Ne demande pas les identifiants de l’autre visiteur."],
  "distance-interrompue": ["La personne ne veut plus reprendre la main à distance, même après avoir fermé son dossier.", "Respecte le refus. Propose un diagnostic guidé que la personne exécute elle-même ou organise la suite par le canal prévu. Note ce qui a été fait et ce qui n’a pas été vérifié."],
  bitlocker: ["L’étiquette du poste ne correspond pas au matériel associé au ticket.", "Mets la récupération en attente et fais confirmer le matériel et le demandeur par le canal autorisé. Ne fournis pas de clé sur la base de l’ancien ticket."],
  "deploiement-salle": ["Le logiciel s’ouvre finalement, mais un compte de test autorisé ne peut pas ouvrir l’exercice prévu.", "Une application qui démarre ne valide pas toute la recette. Note le compte de test et l’usage qui échoue, confirme si le poste voisin reproduit l’erreur et maintiens le repli tant que l’usage n’est pas validé."],
  "dock-reseau": ["La station fonctionne avec son ancien câble sur une autre prise autorisée.", "Le résultat réduit le doute sur le couple station–câble. Vérifie la première prise ou son environnement selon la procédure avant de demander un remplacement. Compare à conditions égales."],
  "collecte-poste": ["La sauvegarde est confirmée, mais une consigne demande de conserver le poste intact pour l’instant.", "La sauvegarde ne vaut pas autorisation d’effacer. Trace la consigne de conservation et indique qui doit autoriser la suite ; ne modifie pas le poste."],
  "incident-deja-signale": ["Le second appel évoque le même portail, mais l’erreur est différente et seule une fonctionnalité est touchée.", "Ne rattache pas automatiquement les deux appels. Compare message, heure et périmètre. Note le lien comme hypothèse ou crée un suivi distinct conformément aux règles locales."]
};

/* Indices de méthode : guider le raisonnement sans donner le choix attendu. */
window.IT_PERMANENCE_INDICES = {
  impression: ["Compare le périmètre, pas seulement le poste de la personne.", "Sépare la reprise de son travail du traitement de la panne collective."],
  compte: ["Demande ce qui a changé juste avant le premier blocage.", "Une action qui lève un blocage ne dit pas ce qui le déclenche."],
  reseau: ["Cherche un élément qui permette de comparer ce qui fonctionne et ce qui échoue.", "Le symptôme rapporté permet de cadrer un premier contrôle, pas d’annoncer la cause."],
  messagerie: ["Précise ce que la personne essaie de faire, indépendamment de l’outil.", "Distingue le besoin immédiat de la réparation de l’application."],
  securite: ["Établis ce que la personne a fait au moment de la notification.", "Le ticket doit rester exploitable sans recueillir de secret."],
  materiel: ["Vérifie ce que la personne voit sur chaque élément, sans déduire aussitôt lequel est en panne.", "Un changement à la fois facilite l’interprétation du résultat."],
  "portail-etudiant": ["Recherche un point de comparaison avec le même compte.", "Deux urgences peuvent coexister : retrouver une information et investiguer l’accès."],
  "salle-debut-cours": ["Cherche combien de personnes ou de postes sont concernés et ce qui se passe bientôt.", "Un poste disponible ne constitue un repli que s’il convient à l’activité prévue."],
  "tiers-presse": ["N’évalue pas seulement l’urgence : vérifie aussi le périmètre de la demande.", "Quel élément autorise réellement à agir ?"],
  "partage-refuse": ["Demande si l’accès a déjà fonctionné et dans quelles conditions.", "Distingue une demande individuelle d’un incident partagé."],
  "profil-session": ["Si l’écran ne correspond pas à l’habitude, recueille d’abord les faits visibles.", "L’apparence du bureau ne suffit pas à conclure sur l’état des fichiers."],
  "wifi-visiteur": ["Précise quel service l’appelant essaie d’utiliser et où il se trouve.", "Le succès ou l’échec d’une autre personne est un indice, pas une autorisation à utiliser son accès."],
  "distance-interrompue": ["Clarifie l’état actuel de la session et ce que la personne accepte.", "Ne confonds pas le droit de poursuivre et la possibilité technique de poursuivre."],
  bitlocker: ["Relève le message exact et les informations nécessaires pour identifier le matériel.", "L’identité du matériel et l’autorisation importent autant que l’urgence ressentie."],
  "deploiement-salle": ["Distingue le démarrage du poste de l’usage que la salle doit permettre.", "La recette porte sur un usage vérifié, pas uniquement sur un écran qui s’affiche."],
  "dock-reseau": ["Recherche ce qui diffère entre une configuration fonctionnelle et celle signalée.", "Formule un test dont le résultat sera interprétable sans changer plusieurs éléments à la fois."],
  "collecte-poste": ["Distingue l’état du travail en cours de la date de collecte.", "Une échéance ne remplace ni une vérification ni une autorisation."],
  "incident-deja-signale": ["Cherche les détails qui permettraient de comparer les deux appels.", "Un même nom de service ne suffit pas à démontrer qu’il s’agit du même incident."]
};
