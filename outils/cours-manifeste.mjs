// Manifeste des parcours d'apprentissage (lu par outils/cours.mjs). Un cours n'entre dans le jeu que s'il est ici.
// Pour chaque chapitre : la section de la page (h2 id), les cartes montrées dans l'ordre (références proposées par
// `node outils/cours.mjs --candidats <page>` : p = paragraphe, l = liste, o = liste numérotée, t = tableau, c = encadré ;
// "p2+l1" réunit deux éléments dans une carte) et les exercices. Chaque exercice porte sur un élément montré
// dans une carte du chapitre (règle vérifiée) : au premier passage, tout se répond avec ce qui vient d'être lu.
// Types : notion (liste de notions en gras), paires / ligne / saisie (tableau : colonnes [a, b]), ordre (liste numérotée),
// trou (phrase copiée de la carte, un terme masqué ; leurres choisis à la main, de même nature).
export default [
  {
    id: "linux-support", page: "modules/linux-support.html", titre: "Bases de Linux pour le support", quiz: "module-linux-support",
    chapitres: [
      { section: "ssh", titre: "Se connecter en SSH depuis Windows", cartes: ["p1", "p2", "p3"],
        exercices: [ { type: "trou", ref: "p3", terme: "empreinte", leurres: ["adresse IP", "mot de passe"] } ] },
      { section: "reperer", titre: "Se repérer", cartes: ["p1", "t1"],
        exercices: [ { type: "paires", carte: "t1", colonnes: [0, 1] }, { type: "saisie", carte: "t1", colonnes: [0, 1], lignes: [1, 4, 5] } ] },
      { section: "journaux", titre: "Lire les journaux avec journalctl", cartes: ["p1+t1", "p2"],
        exercices: [ { type: "paires", carte: "t1", colonnes: [0, 1] }, { type: "saisie", carte: "t1", colonnes: [0, 1], lignes: [2, 3, 4] } ] },
      { section: "services", titre: "L'état d'un service", cartes: ["p1+l1", "c1"],
        exercices: [
          { type: "trou", ref: "l1.1", terme: "Loaded", leurres: ["Active", "Running"] },
          { type: "trou", ref: "c1", terme: "pour tous", leurres: ["pour toi seul", "pour une minute"] }
        ] },
      { section: "disque-reseau", titre: "Espace disque et réseau", cartes: ["l1"],
        exercices: [
          { type: "trou", ref: "l1.1", terme: "df -h", leurres: ["ip a", "ls -l"] },
          { type: "trou", ref: "l1.2", terme: "interfaces réseau", leurres: ["fichiers ouverts", "utilisateurs connectés"] }
        ] },
      { section: "droits", titre: "Les droits et sudo", cartes: ["p1+l1", "p2", "p3"],
        exercices: [
          { type: "trou", ref: "l1.2", terme: "propriétaire", leurres: ["serveur", "administrateur"] },
          { type: "trou", ref: "p3", terme: "sudo", leurres: ["ssh", "less"] }
        ] }
    ]
  },
  {
    id: "imprimantes-peripheriques", page: "modules/imprimantes-peripheriques.html", titre: "Imprimantes et périphériques", quiz: "module-imprimantes-peripheriques",
    chapitres: [
      { section: "methode-impression", titre: "L'imprimante, dans l'ordre", cartes: ["p1", "p2+o1", "p3", "c1"],
        exercices: [ { type: "ordre", carte: "o1" }, { type: "trou", ref: "o1.1", terme: "30 secondes", leurres: ["5 minutes", "une heure"] } ] },
      { section: "pilotes", titre: "Pilotes et règle Point and Print", cartes: ["p1+l1", "l2"],
        exercices: [
          { type: "trou", ref: "l2.4", terme: "sites tiers", leurres: ["sites du fabricant", "mises à jour Windows"] },
          { type: "trou", ref: "l2.3", terme: "Restaurer le pilote", leurres: ["Désinstaller l'appareil", "Analyser les modifications"] }
        ] },
      { section: "commandes", titre: "En ligne de commande", cartes: ["l1"],
        exercices: [ { type: "trou", ref: "l1.1", terme: "Get-Printer", leurres: ["Get-Service", "Get-WinEvent"] } ] },
      { section: "camera", titre: "La caméra refusée", cartes: ["p1+t1", "p2", "p3"],
        exercices: [ { type: "paires", carte: "t1", colonnes: [0, 1] }, { type: "trou", ref: "p3", terme: "Windows Hello", leurres: ["Teams", "Assistance rapide"] } ] },
      { section: "bluetooth", titre: "Appairer un périphérique Bluetooth", cartes: ["l1", "o1"],
        exercices: [ { type: "ordre", carte: "o1" }, { type: "trou", ref: "l1.3", terme: "mode Avancé", leurres: ["mode Avion", "mode sans échec"] } ] }
    ]
  },
  {
    id: "sous-reseaux", page: "modules/sous-reseaux.html", titre: "Sous-réseaux et plan d'adressage", quiz: "module-sous-reseaux",
    chapitres: [
      { section: "masque", titre: "Adresse, masque et préfixe", cartes: ["p1", "l1", "t1", "p2"],
        exercices: [
          { type: "ligne", carte: "t1", colonnes: [0, 1], lignes: [4, 5, 6, 7, 8] },
          { type: "paires", carte: "t1", colonnes: [0, 4], lignes: [5, 6, 7, 8] },
          { type: "saisie", carte: "t1", colonnes: [1, 0], lignes: [4, 6, 7] }
        ] },
      { section: "local-distant", titre: "Local ou distant", cartes: ["p1", "p3+l1", "c1", "p2"],
        exercices: [ { type: "trou", ref: "c1", terme: "masque", leurres: ["câble", "nom du poste"] } ] },
      { section: "calcul", titre: "Calculer quand le masque coupe le 3e octet", cartes: ["p1", "p2", "p3+l1", "c1"],
        exercices: [ { type: "trou", ref: "p1", terme: "ni 255 ni 0", leurres: ["égal à 255", "égal à 0"] } ] },
      { section: "plan-adressage", titre: "Découper un réseau", cartes: ["p1", "p2+o1", "t1"],
        exercices: [ { type: "ordre", carte: "o1" }, { type: "paires", carte: "t1", colonnes: [0, 1] } ] },
      { section: "depanner", titre: "Dépanner un mauvais réglage", cartes: ["p1", "t1"],
        exercices: [ { type: "paires", carte: "t1", colonnes: [0, 1] }, { type: "ligne", carte: "t1", colonnes: [0, 1] } ] }
    ]
  },
  {
    id: "sauvegarde-restauration", page: "modules/sauvegarde-restauration.html", titre: "Sauvegarde et restauration", quiz: "module-sauvegarde-restauration",
    chapitres: [
      { section: "emplacements", titre: "Retrouver où sont les données", cartes: ["p1", "t1"],
        exercices: [ { type: "ligne", carte: "t1", colonnes: [0, 1] } ] },
      { section: "onedrive", titre: "OneDrive : fichier écrasé ou supprimé", cartes: ["p1", "o1", "c1"],
        exercices: [
          { type: "ordre", carte: "o1" },
          { type: "trou", ref: "p1", terme: "Corbeille", leurres: ["Historique des versions", "Corbeille du poste"] }
        ] },
      { section: "historique-fichiers", titre: "L'Historique des fichiers sous Windows", cartes: ["p1", "p2", "p3"],
        exercices: [ { type: "trou", ref: "p2", terme: "dossier parent", leurres: ["disque système", "dossier Téléchargements"] } ] },
      { section: "avant-intervention", titre: "Sauvegarder avant d'intervenir", cartes: ["o1", "c1"],
        exercices: [
          { type: "ordre", carte: "o1" },
          { type: "trou", ref: "c1", terme: "3-2-1-1-0", leurres: ["1-1-1", "2-2-2-0"] }
        ] }
    ]
  },
  {
    id: "securite-poste", page: "modules/securite-poste.html", titre: "Sécurité du poste", quiz: "module-securite-poste",
    chapitres: [
      { section: "hameconnage", titre: "Reconnaître un hameçonnage", cartes: ["p1+l1", "p2", "c1"],
        exercices: [
          { type: "trou", ref: "p2", terme: "vérifier par un canal connu", leurres: ["répondre au message", "cliquer pour vérifier"] },
          { type: "trou", ref: "l1.5", terme: "activer des macros", leurres: ["lire le message", "fermer la fenêtre"] }
        ] },
      { section: "defender", titre: "Microsoft Defender et Sécurité Windows", cartes: ["p1", "l1", "p2", "p3+t1", "p4"],
        exercices: [
          { type: "trou", ref: "l1.2", terme: "Historique de la protection", leurres: ["Pare-feu et protection du réseau", "Contrôle des applications"] },
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "p2", terme: "mis en quarantaine", leurres: ["supprimé définitivement", "autorisé"] }
        ] },
      { section: "mises-a-jour", titre: "Mises à jour et redémarrages", cartes: ["p1", "p2", "c1"],
        exercices: [ { type: "trou", ref: "p2", terme: "14 octobre 2025", leurres: ["1er janvier 2024", "31 décembre 2026"] } ] },
      { section: "compromis", titre: "Compte compromis : dans quel ordre", cartes: ["p1+l1", "o1", "p2"],
        exercices: [
          { type: "ordre", carte: "o1" },
          { type: "trou", ref: "o1.5", terme: "Ne rien effacer", leurres: ["Tout supprimer", "Vider la corbeille"] }
        ] },
      { section: "usb", titre: "Clé USB inconnue", cartes: ["p1", "l1"],
        exercices: [ { type: "trou", ref: "l1.3", terme: "l'exécution automatique", leurres: ["la mise en veille", "le pare-feu"] } ] },
      { section: "verrouillage", titre: "Données du poste et verrouillage", cartes: ["p1", "p2"],
        exercices: [ { type: "trou", ref: "p1", terme: "sans surveillance", leurres: ["éteint", "en veille prolongée"] } ] }
    ]
  },
  {
    id: "deploiement-postes", page: "modules/deploiement-postes.html", titre: "Déploiement et gestion des postes", quiz: "module-deploiement-postes",
    chapitres: [
      { section: "cycle", titre: "Le cycle de vie d'un poste", cartes: ["p1+o1", "p2"],
        exercices: [ { type: "ordre", carte: "o1" } ] },
      { section: "methodes", titre: "Les méthodes de déploiement", cartes: ["p1+t1", "p2"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "p2", terme: "images", leurres: ["licences", "tickets"] }
        ] },
      { section: "autopilot-intune", titre: "Windows Autopilot et Microsoft Intune", cartes: ["l1", "c1"],
        exercices: [ { type: "notion", carte: "l1" } ] },
      { section: "jonction", titre: "Joint à quoi ? `dsregcmd /status`", cartes: ["p1", "t1", "p2", "p3"],
        exercices: [ { type: "trou", ref: "p2", terme: "User State", leurres: ["Device State", "SSO State"] } ] },
      { section: "inventaire", titre: "Nommer et inventorier", cartes: ["p1", "p2"],
        exercices: [ { type: "trou", ref: "p1", terme: "numéro de série", leurres: ["mot de passe", "adresse IP"] } ] },
      { section: "retrait", titre: "Retrait et effacement", cartes: ["p1+o1", "p2"],
        exercices: [ { type: "ordre", carte: "o1" } ] }
    ]
  },
  {
    id: "materiel-pc", page: "modules/materiel-pc.html", titre: "Matériel et PC", quiz: "module-materiel-pc",
    chapitres: [
      { section: "identifier", titre: "Identifier un poste et ses pièces", cartes: ["p1", "t1", "c1"],
        exercices: [ { type: "paires", carte: "t1", colonnes: [0, 1] }, { type: "ligne", carte: "t1", colonnes: [0, 2] } ] },
      { section: "compatibilite", titre: "Compatibilité des pièces", cartes: ["p1", "l1", "c1"],
        exercices: [ { type: "notion", carte: "l1" }, { type: "trou", ref: "l1.2", terme: "SO-DIMM", leurres: ["M.2", "SATA"] } ] },
      { section: "post", titre: "Avant Windows : POST, bips, LED", cartes: ["p1", "l1", "p2+o1", "c1"],
        exercices: [
          { type: "ordre", carte: "o1" },
          { type: "trou", ref: "l1.2", terme: "CPU, DRAM, VGA, BOOT", leurres: ["USB, LAN, WIFI, BT", "HDD, SSD, NVMe, SATA"] },
          { type: "trou", ref: "c1", terme: "clé de récupération", leurres: ["mot de passe du BIOS", "clé de licence"] }
        ] },
      { section: "stockage", titre: "Le stockage : SATA, NVMe, état du disque", cartes: ["t1", "p1", "c2", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 2] },
          { type: "ligne", carte: "t1", colonnes: [0, 3] },
          { type: "trou", ref: "c2", terme: "GPT", leurres: ["MBR", "NTFS"] }
        ] },
      { section: "alimentation", titre: "L'alimentation et la batterie", cartes: ["p1", "t1", "l1+p2", "c1", "c2"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "c1", terme: "condensateurs", leurres: ["fusibles", "ventilateurs"] },
          { type: "trou", ref: "c2", terme: "gonflée", leurres: ["chaude", "déchargée"] }
        ] },
      { section: "refroidissement", titre: "Le refroidissement", cartes: ["p1", "l1", "c1"],
        exercices: [
          { type: "trou", ref: "p1", terme: "réduit sa fréquence", leurres: ["augmente sa fréquence", "coupe l'écran"] },
          { type: "trou", ref: "c1", terme: "courtes rafales", leurres: ["jet continu au plus près", "chiffon humide"] }
        ] },
      { section: "connectique", titre: "Ports, câbles, stations et écrans", cartes: ["p1", "t1", "c1"],
        exercices: [
          { type: "ligne", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "p1", terme: "forme de prise", leurres: ["vitesse garantie", "norme vidéo"] }
        ] },
      { section: "diagnostic", titre: "Diagnostics constructeur et garantie", cartes: ["p1", "l1"],
        exercices: [ { type: "trou", ref: "l1.2", terme: "le code d'échec", leurres: ["la couleur du boîtier", "l'heure de démarrage"] } ] }
    ]
  },
  {
    id: "depannage-distance", page: "modules/depannage-distance.html", titre: "Dépannage à distance", quiz: "module-depannage-distance",
    chapitres: [
      { section: "choisir", titre: "Choisir l'outil", cartes: ["p1+t1", "c1", "p2"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 2] },
          { type: "trou", ref: "c1", terme: "sans son accord", leurres: ["avec son accord", "après un redémarrage"] }
        ] },
      { section: "assistance-rapide", titre: "Assistance rapide pas à pas", cartes: ["p1", "t1", "l1"],
        exercices: [
          { type: "trou", ref: "l1.1", terme: "mêmes droits que l'utilisateur", leurres: ["droits d'administrateur du domaine", "droits du service desk"] },
          { type: "trou", ref: "l1.2", terme: "Aucun journal", leurres: ["Un journal complet", "Un enregistrement vidéo"] }
        ] },
      { section: "bureau-distance", titre: "Le Bureau à distance", cartes: ["l1", "t1", "p1"],
        exercices: [
          { type: "trou", ref: "l1.1", terme: "Famille", leurres: ["Pro", "Éducation"] },
          { type: "trou", ref: "l1.3", terme: "port TCP 3389", leurres: ["port TCP 443", "port UDP 53"] },
          { type: "paires", carte: "t1", colonnes: [0, 1], lignes: [1, 2, 3, 5] },
          { type: "saisie", carte: "t1", colonnes: [0, 1], lignes: [2, 3, 5] }
        ] },
      { section: "powershell", titre: "PowerShell à distance", cartes: ["p1", "l1", "c1"],
        exercices: [
          { type: "trou", ref: "l1.2", terme: "Invoke-Command", leurres: ["Enter-PSSession", "Get-WinEvent"] },
          { type: "trou", ref: "c1", terme: "lecture", leurres: ["écriture", "administration"] }
        ] },
      { section: "faux-support", titre: "Le faux support", cartes: ["p1", "o1", "p2", "c1"],
        exercices: [
          { type: "ordre", carte: "o1" },
          { type: "trou", ref: "p2", terme: "si l'on a soi-même contacté le support", leurres: ["si l'appelant semble pressé", "si le code est court"] }
        ] },
      { section: "deroule", titre: "Une session de bout en bout", cartes: ["p1", "t1", "l1"],
        exercices: [ { type: "paires", carte: "t1", colonnes: [0, 1] }, { type: "ligne", carte: "t1", colonnes: [0, 1] } ] }
    ]
  },
  {
    id: "jira-quotidien", page: "modules/jira-quotidien.html", titre: "Jira Service Management au quotidien", quiz: "module-jira-quotidien",
    chapitres: [
      { section: "files-filtres", titre: "Files et filtres JQL", cartes: ["p1", "p2"],
        exercices: [ { type: "trou", ref: "p2", terme: "JQL", leurres: ["SQL", "CSV"] } ] },
      { section: "sla", titre: "Lire un compteur SLA", cartes: ["p1", "l1"],
        exercices: [ { type: "notion", carte: "l1" } ] },
      { section: "commentaires", titre: "Répondre au client et documenter", cartes: ["p1", "t1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "p1", terme: "Add internal note", leurres: ["Reply to customer", "Link work item"] }
        ] },
      { section: "liens-tickets", titre: "Lier sans perdre le suivi", cartes: ["p1", "p2"],
        exercices: [ { type: "trou", ref: "p1", terme: "Link work item", leurres: ["Add internal note", "Reply to customer"] } ] },
      { section: "connaissances", titre: "Articles et réponses types", cartes: ["p1", "p2"],
        exercices: [ { type: "trou", ref: "p2", terme: "réponse type", leurres: ["note interne", "file d'attente"] } ] },
      { section: "automatisations", titre: "Lire une automatisation", cartes: ["p1", "p2"],
        exercices: [ { type: "trou", ref: "p1", terme: "condition", leurres: ["file", "priorité"] } ] }
    ]
  },
  {
    id: "ad-support", page: "modules/ad-support.html", titre: "Active Directory pour le support", quiz: "module-ad-support",
    chapitres: [
      { section: "structure", titre: "La structure de l'annuaire", cartes: ["t1", "p1+l1", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] },
          { type: "notion", carte: "l1" }
        ] },
      { section: "dns-dc", titre: "L'annuaire repose sur le DNS", cartes: ["p1", "p2"],
        exercices: [
          { type: "trou", ref: "p1", terme: "par le DNS", leurres: ["par le DHCP", "par diffusion"] },
          { type: "trou", ref: "p1", terme: "SRV", leurres: ["MX", "PTR"] }
        ] },
      { section: "kerberos", titre: "L'ouverture de session et Kerberos", cartes: ["p1+o1", "p2+l1", "p3", "c1"],
        exercices: [
          { type: "ordre", carte: "o1" },
          { type: "trou", ref: "o1.1", terme: "ticket d'octroi de tickets", leurres: ["ticket de service", "jeton d'accès"] },
          { type: "trou", ref: "l1.1", terme: "5 minutes", leurres: ["30 secondes", "1 heure"] }
        ] },
      { section: "comptes", titre: "L'état d'un compte et les politiques", cartes: ["p1+t1", "l1+p2", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 2] },
          { type: "trou", ref: "c1", terme: "4625", leurres: ["1001", "6008"] }
        ] },
      { section: "groupes", titre: "Les groupes : AGDLP et jeton d'accès", cartes: ["p1+l1", "p2", "p3", "c1"],
        exercices: [
          { type: "trou", ref: "l1.1", terme: "distribution", leurres: ["délégation", "réplication"] },
          { type: "trou", ref: "p3", terme: "imbriqués", leurres: ["supprimés", "verrouillés"] }
        ] },
      { section: "replication", titre: "Réplication : pourquoi ça n'est pas instantané", cartes: ["p1", "l1", "p2"],
        exercices: [
          { type: "trou", ref: "p2", terme: "patienter quelques minutes", leurres: ["redémarrer le contrôleur", "recréer le compte"] }
        ] },
      { section: "delegation", titre: "Délégation et limites du service desk", cartes: ["p1", "p2", "c1"],
        exercices: [
          { type: "trou", ref: "c1", terme: "tracer", leurres: ["improviser", "attendre"] }
        ] }
    ]
  },
  {
    id: "m365-messagerie", page: "modules/m365-messagerie.html", titre: "Microsoft 365 et messagerie", quiz: "module-m365-messagerie",
    chapitres: [
      { section: "deux-outlook", titre: "Deux Outlook pour Windows", cartes: ["p1", "l1"],
        exercices: [
          { type: "trou", ref: "p1", terme: "olk.exe", leurres: ["teams.exe", "onedrive.exe"] },
          { type: "trou", ref: "l1.2", terme: "l'Outlook classique", leurres: ["Outlook sur le web", "Microsoft Teams"] }
        ] },
      { section: "commutateurs", titre: "Démarrer Outlook pour dépanner", cartes: ["p1+t1", "p2"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1], lignes: [1, 3, 5, 6] },
          { type: "saisie", carte: "t1", colonnes: [0, 1], lignes: [1, 3, 6] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] }
        ] },
      { section: "boite-partagee", titre: "Boîte partagée : voir n'est pas envoyer", cartes: ["p1", "t1", "p2"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] }
        ] },
      { section: "teams", titre: "Teams : le cache, avec prudence", cartes: ["c1", "p1+o1", "p2"],
        exercices: [
          { type: "trou", ref: "c1", terme: "messages manquants", leurres: ["mots de passe oubliés", "écrans noirs"] }
        ] },
      { section: "onedrive", titre: "OneDrive : place disque et réinitialisation", cartes: ["t1", "l1", "p1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "l1.1", terme: "Libérer de l'espace", leurres: ["Supprimer", "Déplacer"] },
          { type: "trou", ref: "l1.2", terme: "partout", leurres: ["seulement sur ce poste", "nulle part"] }
        ] },
      { section: "mfa", titre: "MFA : pourquoi on tape un nombre", cartes: ["p1", "c1", "l1"],
        exercices: [
          { type: "trou", ref: "p1", terme: "correspondance de nombres", leurres: ["vérification par SMS", "code par courriel"] },
          { type: "trou", ref: "l1.2", terme: "hameçonnage à distance", leurres: ["panne de courant", "perte de licence"] }
        ] }
    ]
  },
  {
    id: "support-windows", page: "modules/support-windows.html", titre: "Support poste Windows", quiz: "module-support-windows",
    chapitres: [
      { section: "axes", titre: "Quatre axes pour localiser une panne", cartes: ["p1+t1", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 2] },
          { type: "ligne", carte: "t1", colonnes: [2, 0] },
          { type: "trou", ref: "c1", terme: "une seule chose à la fois", leurres: ["tous les réglages d'un coup", "deux choses à la fois"] }
        ] },
      { section: "demarrage", titre: "La chaîne de démarrage", cartes: ["p1+t1", "p2", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 2] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "c1", terme: "clé de récupération", leurres: ["mot de passe administrateur", "code PIN du BIOS"] }
        ] },
      { section: "journaux", titre: "Lire les journaux", cartes: ["p1", "c1", "p3+t1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "c1", terme: "répétition", leurres: ["gravité", "couleur"] }
        ] },
      { section: "ecran-bleu", titre: "L'écran bleu : noter, pas deviner", cartes: ["p1", "p2", "t1", "c1"],
        exercices: [
          { type: "ligne", carte: "t1", colonnes: [0, 1], lignes: [1, 2, 3] },
          { type: "trou", ref: "p2", terme: "noter le code et l'heure", leurres: ["redémarrer aussitôt", "réinstaller Windows"] }
        ] },
      { section: "lenteur", titre: "La lenteur : trouver le goulot", cartes: ["p1", "t1", "c1"],
        exercices: [
          { type: "ligne", carte: "t1", colonnes: [0, 1] },
          { type: "paires", carte: "t1", colonnes: [0, 2] },
          { type: "trou", ref: "c1", terme: "escalade", leurres: ["termine-le", "redémarre le poste"] }
        ] },
      { section: "applications", titre: "Une application qui plante", cartes: ["o1", "p1"],
        exercices: [
          { type: "ordre", carte: "o1" },
          { type: "trou", ref: "o1.3", terme: "Réinitialiser", leurres: ["Désinstaller", "Mettre à jour"] }
        ] }
    ]
  },
  {
    id: "reseau-base", page: "modules/reseau-base.html", titre: "Réseau de base", quiz: "module-reseau-base",
    chapitres: [
      { section: "couches", titre: "Les couches : ranger les pannes", cartes: ["p1+t1", "p2"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 3] },
          { type: "trou", ref: "p2", terme: "du bas vers le haut", leurres: ["du haut vers le bas", "au hasard"] }
        ] },
      { section: "adresses", titre: "Adresses, masques et passerelle", cartes: ["p1", "p2", "p3+l1", "c1", "t1"],
        exercices: [
          { type: "trou", ref: "c1", terme: "passerelle", leurres: ["DNS", "DHCP"] },
          { type: "paires", carte: "t1", colonnes: [0, 1] }
        ] },
      { section: "dns", titre: "Le DNS : le répertoire des noms", cartes: ["p1", "t1", "p2", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "p2", terme: "ipconfig /flushdns", leurres: ["ipconfig /renew", "ipconfig /release"] },
          { type: "trou", ref: "c1", terme: "la résolution échoue", leurres: ["le câble est débranché", "la passerelle est fausse"] }
        ] },
      { section: "dhcp", titre: "Le DHCP : la distribution des adresses", cartes: ["p1", "l1", "c1"],
        exercices: [
          { type: "trou", ref: "l1.1", terme: "port UDP 68", leurres: ["port TCP 80", "port UDP 53"] },
          { type: "trou", ref: "l1.2", terme: "relais DHCP", leurres: ["serveur DNS", "pare-feu"] },
          { type: "trou", ref: "c1", terme: "conflit d'adresses", leurres: ["bail expiré", "diffusion"] }
        ] },
      { section: "ports", titre: "Les ports : choisir la bonne porte", cartes: ["p1", "t1", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "paires", carte: "t1", colonnes: [2, 3] },
          { type: "trou", ref: "c1", terme: "ICMP", leurres: ["TCP", "DHCP"] }
        ] },
      { section: "local", titre: "Réseau local : commutateur, VLAN, Wi-Fi", cartes: ["l1"],
        exercices: [
          { type: "trou", ref: "l1.2", terme: "VLAN", leurres: ["bail DHCP", "serveur DNS"] },
          { type: "trou", ref: "l1.1", terme: "commutateur", leurres: ["routeur", "pare-feu"] }
        ] }
    ]
  },
  {
    id: "itil", page: "modules/itil.html", titre: "ITIL 4 pour le service desk", quiz: "module-itil",
    chapitres: [
      { section: "svs", cle: "svs-dimensions", titre: "Valeur, quatre dimensions et principes",
        cartes: ["p1", "p2+l1", "p3", "p4"],
        exercices: [
          { type: "notion", carte: "l1" },
          { type: "trou", ref: "p4", terme: "rester simple et pratique", leurres: ["commencer là où l'on est", "optimiser et automatiser"] },
          { type: "trou", ref: "p4", terme: "se concentrer sur la valeur", leurres: ["progresser par itérations", "collaborer et favoriser la visibilité"] }
        ] },
      { section: "svs", cle: "svs-chaine", titre: "La chaîne de valeur",
        cartes: ["p5+t1", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 2], lignes: [3, 5, 6] },
          { type: "trou", ref: "c1", terme: "Fournir et soutenir", leurres: ["Concevoir et faire la transition", "Obtenir ou construire"] }
        ] },
      { section: "incident", titre: "Gestion des incidents",
        cartes: ["p1+o1", "p2", "c1"],
        exercices: [
          { type: "ordre", carte: "o1" },
          { type: "trou", ref: "o1.5", terme: "contournement", leurres: ["changement", "problème"] },
          { type: "trou", ref: "p2", terme: "procédure dédiée", leurres: ["file d'attente ordinaire", "priorité habituelle"] },
          { type: "trou", ref: "c1", terme: "même symptôme", leurres: ["même bâtiment", "même priorité"] }
        ] },
      { section: "probleme", titre: "Gestion des problèmes",
        cartes: ["p1", "l1", "l2", "p2"],
        exercices: [
          { type: "trou", ref: "p1", terme: "comprendre la cause", leurres: ["rétablir le service", "clôturer le ticket"] },
          { type: "trou", ref: "l1.1", terme: "Contournement", leurres: ["Erreur connue", "Changement"] },
          { type: "trou", ref: "l1.2", terme: "Erreur connue", leurres: ["Contournement", "Incident majeur"] },
          { type: "trou", ref: "p2", terme: "repérer et signaler", leurres: ["corriger la cause", "ouvrir une enquête de fond"] }
        ] },
      { section: "changement", titre: "Facilitation des changements",
        cartes: ["p1", "t1", "p2", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 2] },
          { type: "trou", ref: "c1", terme: "tu t'arrêtes et tu demandes", leurres: ["tu notes après coup", "tu le fais en silence"] }
        ] },
      { section: "autres", titre: "Les pratiques voisines du service desk",
        cartes: ["l1"],
        exercices: [
          { type: "notion", carte: "l1", items: [1, 2, 4, 5] }
        ] },
      { section: "indicateurs", titre: "Mesurer sans se mentir",
        cartes: ["c1", "t1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 2] },
          { type: "trou", ref: "c1", terme: "objectif", leurres: ["tableau de bord", "rapport"] }
        ] },
      { section: "jira", titre: "ITIL dans Jira Service Management",
        cartes: ["t1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1], lignes: [2, 3, 5, 6] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] }
        ] }
    ]
  },
  {
    id: "prepa-j1", page: "stage/j1.html", titre: "Jour 1 · Le métier de service desk", quiz: "stage-j1",
    chapitres: [
      { section: "role", titre: "Le rôle du service desk", cartes: ["p1", "p2+l1", "h1+t1", "p3", "h2+p4"],
        exercices: [
          { type: "notion", carte: "l1" },
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 2] },
          { type: "trou", ref: "p4", terme: "FCR", leurres: ["SLA", "KB"] }
        ] },
      { section: "types", titre: "Incident, demande, problème, changement", cartes: ["p1", "h1+p2+p3", "h2+p4+p5", "h3+p6+p7", "h4+p8", "c1", "t1"],
        exercices: [
          { type: "trou", ref: "p3", terme: "rétablir le service le plus vite possible", leurres: ["trouver la cause profonde", "attendre une validation"] },
          { type: "trou", ref: "p7", terme: "repérer la répétition", leurres: ["corriger la cause", "fermer les tickets"] },
          { type: "ligne", carte: "t1", colonnes: [1, 0], lignes: [1, 2, 3] }
        ] },
      { section: "priorite", titre: "Priorité, SLA et cycle de vie", cartes: ["h1+p1+l1", "t1", "p2", "c1", "h2+p3+l2", "h3+p4+o1", "c2"],
        exercices: [
          { type: "trou", ref: "l1.1", terme: "Impact", leurres: ["Urgence", "Priorité"] },
          { type: "trou", ref: "l1.2", terme: "Urgence", leurres: ["Impact", "Statut"] },
          { type: "trou", ref: "p3", terme: "SLA", leurres: ["FCR", "KB"] },
          { type: "ordre", carte: "o1" }
        ] },
      { section: "escalade", titre: "L'escalade : quand et comment", cartes: ["p1", "h1+l1", "h2+l2", "h3+p2+l3", "p3"],
        exercices: [
          { type: "trou", ref: "l1.1", terme: "Fonctionnelle", leurres: ["Hiérarchique", "Automatique"] },
          { type: "trou", ref: "l1.2", terme: "Hiérarchique", leurres: ["Fonctionnelle", "Technique"] },
          { type: "trou", ref: "l2.5", terme: "incident de masse", leurres: ["changement standard", "demande de service"] }
        ] }
    ]
  },
  {
    id: "prepa-j2", page: "stage/j2.html", titre: "Jour 2 · Le téléphone", quiz: "stage-j2",
    chapitres: [
      { section: "structure", titre: "La structure d'un appel", cartes: ["p1", "h1+p2", "c1", "h2+p3", "h3+p4", "t1", "c2"],
        exercices: [
          { type: "trou", ref: "p4", terme: "questions ouvertes", leurres: ["questions pièges", "questions personnelles"] },
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] }
        ] },
      { section: "reformuler", titre: "Reformuler et guider à distance", cartes: ["h1+p1+l1", "h2+l2"],
        exercices: [
          { type: "notion", carte: "l1" },
          { type: "trou", ref: "l2.1", terme: "Une seule action à la fois", leurres: ["Trois actions d'un coup", "Toutes les actions ensemble"] }
        ] },
      { section: "difficile", titre: "L'utilisateur difficile", cartes: ["p1+t1", "h1+l1"],
        exercices: [ { type: "paires", carte: "t1", colonnes: [0, 1] }, { type: "ligne", carte: "t1", colonnes: [0, 1] } ] },
      { section: "identite", titre: "Vérification d'identité et ingénierie sociale", cartes: ["h1+p1", "h2+l1", "h3+p2+l2", "c1"],
        exercices: [
          { type: "trou", ref: "l1.3", terme: "numéro déjà connu", leurres: ["numéro qu'elle donne", "numéro masqué"] },
          { type: "notion", carte: "l2" }
        ] },
      { section: "cloture", titre: "Clôturer un appel", cartes: ["p1+o1", "c1"],
        exercices: [ { type: "ordre", carte: "o1" } ] }
    ]
  },
  {
    id: "prepa-j3", page: "stage/j3.html", titre: "Jour 3 · Jira, du ticket à la clôture", quiz: "stage-j3",
    chapitres: [
      { section: "jsm", titre: "Jira Service Management en bref", cartes: ["p1+l1", "p2"],
        exercices: [ { type: "trou", ref: "l1.2", terme: "files d'attente", leurres: ["types de demande", "articles"] } ] },
      { section: "anatomie", titre: "Anatomie d'un ticket et statuts", cartes: ["t1", "h1+p1+t2"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] },
          { type: "paires", carte: "t2", colonnes: [0, 1] },
          { type: "ligne", carte: "t2", colonnes: [0, 1] }
        ] },
      { section: "rediger", titre: "Bien rédiger un ticket", cartes: ["p1", "h1+p2+t1", "h3+l1"],
        exercices: [ { type: "paires", carte: "t1", colonnes: [0, 1] }, { type: "notion", carte: "l1" } ] },
      { section: "commentaires", titre: "Commentaires publics et notes internes", cartes: ["p1+l1", "c1", "h1+l2"],
        exercices: [
          { type: "trou", ref: "l1.1", terme: "Public", leurres: ["Interne", "Privé"] },
          { type: "trou", ref: "l1.2", terme: "Interne", leurres: ["Public", "Urgent"] }
        ] },
      { section: "kb", titre: "La base de connaissances", cartes: ["p1", "p2+l1", "h1+l2", "p3"],
        exercices: [ { type: "notion", carte: "l2" }, { type: "trou", ref: "p3", terme: "cherche", leurres: ["écris", "supprime"] } ] }
    ]
  },
  {
    id: "prepa-j4", page: "stage/j4.html", titre: "Jour 4 · Windows côté poste", quiz: "stage-j4",
    chapitres: [
      { section: "outils", titre: "Les outils de diagnostic intégrés", cartes: ["p1+t1", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 2] },
          { type: "saisie", carte: "t1", colonnes: [1, 0], lignes: [2, 3, 4, 6, 8] },
          { type: "trou", ref: "c1", terme: "le disque", leurres: ["l'écran", "la souris"] }
        ] },
      { section: "profils", titre: "Profils utilisateur", cartes: ["p1", "h1+l1", "h2+l2", "c1"],
        exercices: [ { type: "notion", carte: "l1" }, { type: "trou", ref: "c1", terme: "n'efface pas l'ancien profil", leurres: ["supprime l'ancien profil", "remplace l'ancien profil"] } ] },
      { section: "maj", titre: "Mises à jour Windows", cartes: ["p1", "h1+l1", "h2+o1", "c1"],
        exercices: [ { type: "ordre", carte: "o1" }, { type: "trou", ref: "o1.1", terme: "code d'erreur", leurres: ["nom du poste", "mot de passe"] } ] },
      { section: "reparer", titre: "Réparer : sfc, DISM, chkdsk", cartes: ["p1+t1", "h1+p2", "h2+l1", "p3", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "saisie", carte: "t1", colonnes: [2, 1], lignes: [2, 3] },
          { type: "trou", ref: "l1.3", terme: "DISM", leurres: ["chkdsk", "winver"] }
        ] },
      { section: "winre", titre: "WinRE : l'environnement de récupération", cartes: ["p1", "h1+l1", "h2+p2+t1", "p3", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "p3", terme: "reagentc /info", leurres: ["winver", "sfc /scannow"] }
        ] }
    ]
  },
  {
    id: "prepa-j5", page: "stage/j5.html", titre: "Jour 5 · Le réseau côté utilisateur", quiz: "stage-j5",
    chapitres: [
      { section: "notions", titre: "Les notions utiles", cartes: ["t1", "h1+o1", "h2+p1", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] },
          { type: "ordre", carte: "o1" }
        ] },
      { section: "methode", titre: "Du plus proche au plus lointain", cartes: ["p1+o1", "c1", "h1+t1", "h2+p2", "c2"],
        exercices: [
          { type: "ordre", carte: "o1" },
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "saisie", carte: "t1", colonnes: [0, 1], lignes: [1, 3, 5] }
        ] },
      { section: "eduroam", titre: "eduroam et le Wi-Fi d'organisation", cartes: ["p1", "h1+l1"],
        exercices: [ { type: "notion", carte: "l1" } ] },
      { section: "lecteurs", titre: "Lecteurs réseau et imprimantes", cartes: ["h1+p1", "p2+o1", "h2+p3+l1", "p4", "c1", "p5"],
        exercices: [ { type: "ordre", carte: "o1" }, { type: "trou", ref: "l1.1", terme: "serveur d'impression", leurres: ["contrôleur de domaine", "serveur DNS"] } ] }
    ]
  },
  {
    id: "prepa-j6", page: "stage/j6.html", titre: "Jour 6 · Active Directory côté support", quiz: "stage-j6",
    chapitres: [
      { section: "notions", titre: "Les notions utiles", cartes: ["t1", "c1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1], lignes: [2, 3, 5, 6, 7] },
          { type: "ligne", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "c1", terme: "Droits = groupes", leurres: ["Droits = GPO", "Droits = OU"] }
        ] },
      { section: "actes", titre: "Les actes du support", cartes: ["h1+o1", "h2+p1+l1", "c1", "h3+p2", "c2"],
        exercices: [
          { type: "ordre", carte: "o1" },
          { type: "trou", ref: "c1", terme: "4740", leurres: ["4625", "1001"] },
          { type: "trou", ref: "l1.3", terme: "tâche planifiée", leurres: ["imprimante", "fond d'écran"] }
        ] },
      { section: "gpo", titre: "Les GPO côté support", cartes: ["p1", "t1", "p2", "c1"],
        exercices: [ { type: "paires", carte: "t1", colonnes: [0, 1] }, { type: "saisie", carte: "t1", colonnes: [0, 1], lignes: [1, 2] } ] },
      { section: "powershell", titre: "PowerShell en lecture", cartes: ["p1", "p2", "p3", "p4"],
        exercices: [ { type: "trou", ref: "p4", terme: "nltest /dsgetdc:", leurres: ["gpupdate /force", "ipconfig /all"] } ] }
    ]
  },
  {
    id: "prepa-j7", page: "stage/j7.html", titre: "Jour 7 · Messagerie et Microsoft 365", quiz: "stage-j7",
    chapitres: [
      { section: "notions", titre: "Les notions utiles", cartes: ["t1", "h1+p1+l1"],
        exercices: [
          { type: "paires", carte: "t1", colonnes: [0, 1] },
          { type: "trou", ref: "l1.1", terme: "poste", leurres: ["compte", "service"] },
          { type: "trou", ref: "l1.2", terme: "compte ou du service", leurres: ["poste ou du client", "câble ou du Wi-Fi"] }
        ] },
      { section: "outlook", titre: "Outlook", cartes: ["p1", "h1+p2", "c1", "h2+l1", "h3+p3+l2"],
        exercices: [ { type: "notion", carte: "l1" }, { type: "trou", ref: "c1", terme: ".pst", leurres: [".ost", ".exe"] } ] },
      { section: "teams-onedrive", titre: "Teams et OneDrive", cartes: ["h1+l1", "h2+l2", "c1"],
        exercices: [ { type: "trou", ref: "l2.1", terme: "icône nuage", leurres: ["barre des tâches", "corbeille"] }, { type: "trou", ref: "c1", terme: "l'accès web", leurres: ["le cache local", "le mode hors connexion"] } ] },
      { section: "mfa", titre: "L'authentification multifacteur", cartes: ["p1", "l1", "c1"],
        exercices: [ { type: "notion", carte: "l1" }, { type: "trou", ref: "c1", terme: "jamais", leurres: ["toujours", "parfois"] } ] }
    ]
  },
  {
    id: "prepa-j8", page: "stage/j8.html", titre: "Jour 8 · Dépannage à distance et méthode", quiz: "stage-j8",
    chapitres: [
      { section: "outils", titre: "Les outils", cartes: ["t1", "c1"],
        exercices: [ { type: "paires", carte: "t1", colonnes: [0, 1] } ] },
      { section: "consentement", titre: "Consentement, confidentialité, traçabilité", cartes: ["o1", "c1", "c2"],
        exercices: [ { type: "ordre", carte: "o1" }, { type: "trou", ref: "c2", terme: "non sollicité", leurres: ["attendu", "programmé"] } ] },
      { section: "methode", titre: "La méthode de diagnostic en sept étapes", cartes: ["o1", "p1", "t1", "c1"],
        exercices: [ { type: "ordre", carte: "o1" }, { type: "paires", carte: "t1", colonnes: [0, 1] }, { type: "trou", ref: "o1.5", terme: "une seule chose à la fois", leurres: ["tout en même temps", "trois réglages d'un coup"] } ] },
      { section: "securite", titre: "Incident de sécurité : reconnaître et réagir", cartes: ["h1+l1", "h2+o1", "c1"],
        exercices: [ { type: "ordre", carte: "o1" }, { type: "trou", ref: "o1.4", terme: "Ne rien supprimer", leurres: ["Tout supprimer", "Vider la corbeille"] } ] }
    ]
  },
  {
    id: "prepa-j9", page: "stage/j9.html", titre: "Jour 9 · Matériel et PC", quiz: "stage-j9",
    chapitres: [
      { section: "composants", titre: "Les composants et ce qu'ils disent d'une panne", cartes: ["t1", "c1", "c2"],
        exercices: [ { type: "paires", carte: "t1", colonnes: [0, 1] }, { type: "ligne", carte: "t1", colonnes: [0, 2] }, { type: "trou", ref: "c2", terme: "pièce témoin", leurres: ["pièce neuve", "pièce d'occasion"] } ] },
      { section: "demarrage", titre: "BIOS/UEFI, Secure Boot, TPM, BitLocker", cartes: ["h1+p1", "h2+p2", "h3+p3", "h4+p4+l1", "p5"],
        exercices: [
          { type: "trou", ref: "p2", terme: "Secure Boot", leurres: ["BitLocker", "TPM"] },
          { type: "trou", ref: "p4", terme: "BitLocker", leurres: ["Secure Boot", "WinRE"] },
          { type: "trou", ref: "l1.2", terme: "secret", leurres: ["identifiant public", "numéro de ticket"] }
        ] },
      { section: "deploiement", titre: "Déploiement et intégration d'un PC", cartes: ["p1+o1", "p2"],
        exercices: [ { type: "ordre", carte: "o1" } ] },
      { section: "salles", titre: "Salles, colis et inventaire", cartes: ["h1+p1", "h2+o1", "h3+p2", "c1"],
        exercices: [ { type: "ordre", carte: "o1" }, { type: "trou", ref: "c1", terme: "effacé de façon sûre", leurres: ["simplement éteint", "vidé de sa corbeille"] } ] }
    ]
  },
];
