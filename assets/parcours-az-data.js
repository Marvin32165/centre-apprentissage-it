/* Parcours complet « de A à Z » (parcours.html) : l'ordre d'apprentissage de toute la plateforme.
   Chaque unité enchaîne des cours (assets/cours-data.js : chapitres « je montre » puis exercices, contrôle du cours),
   puis une révision d'unité et un examen d'unité (80 %). Les épreuves pratiques renvoient aux entraînements existants
   (tickets, permanence, atelier) ; elles sont conseillées, pas bloquantes. Aucun contenu technique ici : seulement l'ordre. */
window.IT_AZ = {
  unites: [
    { id: "metier", titre: "Le métier de service desk", but: "Comprendre à quoi sert le service desk, trier une demande et décider de sa priorité.",
      cours: ["prepa-j1", "itil"],
      epreuves: [{ type: "tickets", ids: ["T01", "T02", "T03", "T04"], titre: "Qualifier quatre appels", href: "stage/tickets.html" }] },
    { id: "telephone", titre: "Le téléphone et l'utilisateur", but: "Conduire un appel en six temps, reformuler, vérifier l'identité et déjouer l'ingénierie sociale.",
      cours: ["prepa-j2"],
      epreuves: [{ type: "permanence", cas: "impression", titre: "Permanence : imprimante partagée" }, { type: "permanence", cas: "portail-etudiant", titre: "Permanence : accès au portail étudiant" }, { type: "lien", titre: "Premier appel de bout en bout", href: "stage/index.html#premier-appel" }] },
    { id: "tickets", titre: "Les tickets dans Jira", but: "Lire, rédiger, commenter et suivre un ticket jusqu'à la base de connaissances.",
      cours: ["prepa-j3", "jira-quotidien"],
      epreuves: [{ type: "tickets", ids: ["T05", "T06", "T07", "T08", "T09", "T10", "T11", "T12"], titre: "Qualifier les huit derniers appels", href: "stage/tickets.html" }, { type: "permanence", cas: "incident-deja-signale", titre: "Permanence : rattacher un appel à un incident" }] },
    { id: "windows", titre: "Le poste Windows", but: "Localiser une panne, lire les journaux, réparer dans l'ordre et sans rien détruire.",
      cours: ["prepa-j4", "support-windows"],
      epreuves: [{ type: "lien", titre: "Exercices guidés : lire un poste sans le toucher", href: "stage/j4.html#labo" }, { type: "permanence", cas: "profil-session", titre: "Permanence : session sans les fichiers habituels" }] },
    { id: "reseau", titre: "Le réseau", but: "Lire une configuration, suivre la méthode du plus proche au plus lointain, calculer un sous-réseau.",
      cours: ["prepa-j5", "reseau-base", "sous-reseaux"],
      epreuves: [{ type: "permanence", cas: "reseau", titre: "Permanence : site inaccessible" }, { type: "permanence", cas: "dock-reseau", titre: "Permanence : réseau par une station" }, { type: "lien", titre: "Exercices guidés : quatre pannes à lire", href: "stage/j5.html#labo" }] },
    { id: "annuaire", titre: "Comptes et annuaire", but: "Réinitialiser, déverrouiller, donner un accès dans les règles, lire les GPO.",
      cours: ["prepa-j6", "ad-support"],
      epreuves: [{ type: "permanence", cas: "compte", titre: "Permanence : compte verrouillé" }, { type: "permanence", cas: "tiers-presse", titre: "Permanence : demande de droits par un tiers" }] },
    { id: "messagerie", titre: "Messagerie, cloud et données", but: "Dépanner Outlook, Teams et OneDrive, réagir à la MFA, retrouver et restaurer des fichiers.",
      cours: ["prepa-j7", "m365-messagerie", "sauvegarde-restauration"],
      epreuves: [{ type: "permanence", cas: "messagerie", titre: "Permanence : Outlook au démarrage" }] },
    { id: "distance", titre: "À distance et sécurité", but: "Prendre la main avec l'accord de l'utilisateur, diagnostiquer avec méthode, réagir à un incident de sécurité.",
      cours: ["prepa-j8", "depannage-distance", "securite-poste"],
      epreuves: [{ type: "permanence", cas: "securite", titre: "Permanence : notifications inattendues" }, { type: "permanence", cas: "distance-interrompue", titre: "Permanence : assistance interrompue" }] },
    { id: "materiel", titre: "Matériel et parc", but: "Comprendre un PC, réceptionner un colis, intégrer et déployer des postes, gérer imprimantes et périphériques.",
      cours: ["prepa-j9", "materiel-pc", "imprimantes-peripheriques", "deploiement-postes"],
      epreuves: [
        { type: "permanence", cas: "materiel", titre: "Permanence : PC de salle sans image" }, { type: "permanence", cas: "deploiement-salle", titre: "Permanence : valider un poste de salle" },
        { type: "unite", unit: "atelier-s1", titre: "Atelier : monter un PC bureautique", href: "atelier/montage.html?s=bureautique-intel" },
        { type: "lien", titre: "Atelier : réceptionner un colis", href: "atelier/missions.html?m=colis" }
      ] },
    { id: "linux", titre: "Aller plus loin : Linux", but: "Se connecter en SSH, lire journaux et services, comprendre les droits, sans rien modifier.",
      cours: ["linux-support"], examen: 6, epreuves: [] }
  ],
  final: { titre: "Examen final et répétition générale", quiz: "stage-j10",
    epreuves: [
      { type: "lien", titre: "Dix appels simulés", href: "stage/j10.html#appels" },
      { type: "unite", unit: "atelier-pannes-eval", titre: "Atelier : épreuve de diagnostic de pannes", href: "atelier/pannes-eval.html" }
    ] }
};
