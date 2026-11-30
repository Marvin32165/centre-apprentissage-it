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
  }
];
