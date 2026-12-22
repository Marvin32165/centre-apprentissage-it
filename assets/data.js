/* Données communes : rubriques, dates du stage, unités de progression, quiz.
   Les lots suivants ajoutent leurs identifiants dans `units` et leurs quiz dans IT_QUIZZES. */
window.IT_DATA = {
  stage: {
    debut: "2026-12-07",
    finPremierBloc: "2026-12-18",
    reprise: "2027-01-04",
    fin: "2027-02-05",
    periodes: "du 7 au 18 décembre 2026, puis du 4 janvier au 5 février 2027, de 8 h 30 à 16 h",
    /* Le programme date les séances, pas les dix cours de référence. */
    prepa: [
      { id: "vendredi", date: "2026-12-04", titre: "Appel et ticket", chapeau: "Construis un ticket qu’un collègue peut reprendre sans rappeler la personne.", duree: "2 h 30" },
      { id: "samedi", date: "2026-12-05", titre: "Diagnostic et accès", chapeau: "Distingue poste, réseau et compte. Propose un test à la fois, sans dépasser tes autorisations.", duree: "2 h 30" },
      { id: "dimanche", date: "2026-12-06", titre: "Simulation et premier jour", chapeau: "Rejoue un appel de bout en bout, reprends une erreur et prépare ton arrivée lundi.", duree: "1 h 45" }
    ],
    jours: [
      { n: 1, href: "stage/j1.html", court: "Service desk", sujet: "le métier de <em>service desk</em>", chapeau: "ITIL, priorités, SLA et escalade : le vocabulaire que ton équipe utilisera dès le premier jour.", duree: "≈ 1 h 45", blocs: 6 },
      { n: 2, href: "stage/j2.html", court: "Téléphone", sujet: "le <em>téléphone</em>", chapeau: "Accueillir, questionner, reformuler, rester calme face à un utilisateur difficile et déjouer l'ingénierie sociale.", duree: "≈ 1 h 45", blocs: 7 },
      { n: 3, href: "stage/j3.html", court: "Jira", sujet: "<em>Jira</em>, de l'ouverture à la clôture", chapeau: "L'anatomie d'un ticket, ses statuts, une rédaction claire et la base de connaissances.", duree: "≈ 3 h 30", blocs: 7 },
      { n: 4, href: "stage/j4.html", court: "Windows", sujet: "<em>Windows</em> côté poste", chapeau: "Outils de diagnostic, profils, mises à jour, sfc et DISM, environnement de récupération.", duree: "≈ 1 h 45", blocs: 7 },
      { n: 5, href: "stage/j5.html", court: "Réseau", sujet: "le <em>réseau</em> côté utilisateur", chapeau: "DHCP, DNS, ping et tracert, eduroam, lecteurs réseau et imprimantes.", duree: "≈ 1 h 45", blocs: 6 },
      { n: 6, href: "stage/j6.html", court: "Active Directory", sujet: "<em>Active Directory</em> côté support", chapeau: "Mots de passe, comptes verrouillés, groupes, OU et GPO, PowerShell en lecture.", duree: "≈ 1 h 45", blocs: 6 },
      { n: 7, href: "stage/j7.html", court: "Microsoft 365", sujet: "messagerie et <em>Microsoft 365</em>", chapeau: "Outlook, Teams, OneDrive et MFA : les demandes les plus fréquentes du quotidien.", duree: "≈ 1 h 45", blocs: 7 },
      { n: 8, href: "stage/j8.html", court: "À distance", sujet: "dépannage à distance et <em>méthode</em>", chapeau: "Assistance rapide, RDP, consentement, méthode de diagnostic et incident de sécurité.", duree: "≈ 1 h 45", blocs: 7 },
      { n: 9, href: "stage/j9.html", court: "Matériel", sujet: "matériel et <em>PC</em>", chapeau: "BIOS/UEFI, TPM, BitLocker, déploiement, salles informatiques, colis et inventaire.", duree: "≈ 1 h 45", blocs: 6 },
      { n: 10, href: "stage/j10.html", court: "Révision", sujet: "<em>révision</em> et répétition générale", chapeau: "Dix appels simulés, examen blanc, permanence simulée et check-list du premier jour.", duree: "≈ 2 h", blocs: 5 }
    ]
  },
  rubriques: [
    { id: "accueil", titre: "Accueil", menu: "Aujourd'hui", href: "index.html" },
    { id: "jeu", titre: "Parcours A à Z", menu: "Jouer", href: "parcours.html", units: [] },
    { id: "stage", titre: "Prépa stage", href: "stage/index.html",
      desc: "Trois jours avant le stage, avec dix cours de référence.",
      units: ["stage-j1", "stage-j2", "stage-j3", "stage-j4", "stage-j5", "stage-j6", "stage-j7", "stage-j8", "stage-j9", "stage-j10"] },
    { id: "modules", titre: "Modules", href: "modules/index.html",
      desc: "Des cours ciblés, du support poste au réseau en passant par Active Directory.",
      units: ["module-support-windows", "module-itil", "module-reseau-base", "module-ad-support", "module-materiel-pc", "module-depannage-distance", "module-m365-messagerie", "module-imprimantes-peripheriques", "module-sous-reseaux", "module-jira-quotidien", "module-sauvegarde-restauration", "module-securite-poste", "module-deploiement-postes", "module-linux-support", "module-powershell", "module-windows-server", "module-hyper-v", "module-docker"] },
    { id: "suivi", titre: "Suivi", href: "suivi.html" },
    { id: "themes", titre: "Thèmes", href: "themes.html",
      desc: "Les grands domaines de l'IT, avec des liens vers les modules.", units: [] },
    { id: "atelier", titre: "Atelier hardware", menu: "Atelier", href: "atelier/index.html",
      desc: "Monter, démonter et dépanner des maquettes de PC, pièce par pièce.", units: ["atelier-s1", "atelier-s2", "atelier-s3", "atelier-s4", "atelier-s5", "atelier-s6", "atelier-c1", "atelier-c2", "atelier-c3", "atelier-eval", "atelier-pannes", "atelier-pannes-eval"] }
  ]
};
window.IT_QUIZZES = window.IT_QUIZZES || {};
