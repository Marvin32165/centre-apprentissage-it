/* Matière de « Pratique express » — fichier GÉNÉRÉ par outils/pratique.mjs depuis les pages des modules et le glossaire (ne pas modifier à la main). */
window.IT_PRATIQUE = [
 {
  "id": "support-windows",
  "titre": "Support poste Windows : méthode, journaux et réparation",
  "memo": [
   {
    "k": "quatre-axes",
    "terme": "Quatre axes",
    "def": "autre utilisateur, autre poste, mode sans échec, hors réseau."
   },
   {
    "k": "demarrage",
    "terme": "Démarrage",
    "def": "alimentation → POST → disque de démarrage → Windows → session. Là où ça s'arrête oriente vers un maillon (écran et câble vérifiés d'abord)."
   },
   {
    "k": "journaux",
    "terme": "Journaux",
    "def": "heure du problème, niveaux critique et erreur ; ID 41, 6008, 1001, 1000."
   },
   {
    "k": "ecran-bleu",
    "terme": "Écran bleu",
    "def": "noter le code d'arrêt, ce qui a changé, lire 41 et 1001 ; ne rien deviner."
   },
   {
    "k": "lenteur",
    "terme": "Lenteur",
    "def": "disque, mémoire, processeur, démarrage : mesurer avant de conclure."
   },
   {
    "k": "application",
    "terme": "Application",
    "def": "réparer avant de réinitialiser, tester avec un autre compte, démarrage minimal, remettre le démarrage normal."
   },
   {
    "k": "disque-suspect",
    "terme": "Disque suspect",
    "def": "sauvegarder d'abord, escalader ensuite."
   }
  ],
  "tables": [
   {
    "k": "journal-id-ce-qu-il-indique-journaux",
    "entetes": [
     "Journal · ID",
     "Ce qu'il indique"
    ],
    "ancre": "journaux",
    "lignes": [
     [
      "Système · 41 (Kernel-Power)",
      "Le système a redémarré sans s'être arrêté proprement : coupure de courant, blocage, écran bleu, bouton maintenu."
     ],
     [
      "Système · 6008",
      "Le dernier arrêt était inattendu (avec la date)."
     ],
     [
      "Système · 1001 (BugCheck)",
      "Un écran bleu a eu lieu : le message contient le code d'arrêt."
     ],
     [
      "Application · 1000 (Application Error)",
      "Une application a planté : nom du programme et du module fautif."
     ]
    ]
   },
   {
    "k": "code-d-arret-piste-raisonnable-a-confirm-ecran-bleu",
    "entetes": [
     "Code d'arrêt",
     "Piste raisonnable (à confirmer, pas à affirmer)"
    ],
    "ancre": "ecran-bleu",
    "lignes": [
     [
      "`INACCESSIBLE_BOOT_DEVICE`",
      "Windows n'accède plus au volume de démarrage : disque, câble, pilote de stockage, mode du contrôleur dans le firmware."
     ],
     [
      "`MEMORY_MANAGEMENT`",
      "Problème de mémoire : barrette défectueuse ou pilote fautif ; lancer le diagnostic mémoire."
     ],
     [
      "`CRITICAL_PROCESS_DIED`",
      "Un processus système indispensable s'est arrêté : fichiers système abîmés, pilote, disque."
     ]
    ]
   }
  ],
  "glossaire": [
   {
    "k": "g-clean-boot",
    "en": "Clean boot",
    "fr": "démarrage en mode minimal",
    "def": "Démarrage avec les seuls services Microsoft et sans applications de démarrage, pour trouver un conflit."
   },
   {
    "k": "g-event-viewer",
    "en": "Event Viewer",
    "fr": "Observateur d'événements",
    "def": "Outil qui affiche les journaux de Windows (Système, Application, Sécurité)."
   },
   {
    "k": "g-memory-dump",
    "en": "Memory dump",
    "fr": "fichier de vidage de mémoire",
    "def": "Copie de la mémoire écrite lors d'un écran bleu, analysée par un niveau supérieur."
   },
   {
    "k": "g-safe-mode",
    "en": "Safe mode",
    "fr": "mode sans échec",
    "def": "Démarrage de Windows avec un minimum de pilotes et de services, pour isoler une cause."
   },
   {
    "k": "g-stop-error",
    "en": "Stop error (bug check)",
    "fr": "écran bleu (code d'arrêt)",
    "def": "Arrêt brutal de Windows qui affiche un code ; on le note avant toute action."
   },
   {
    "k": "g-task-manager",
    "en": "Task Manager",
    "fr": "Gestionnaire des tâches",
    "def": "Outil qui montre les processus et ce qui sature (processeur, mémoire, disque)."
   }
  ]
 },
 {
  "id": "itil",
  "titre": "ITIL 4 pour le service desk : pratiques et flux",
  "memo": [
   {
    "k": "quatre-dimensions",
    "terme": "Quatre dimensions",
    "def": "personnes, information et technologie, partenaires, flux et processus."
   },
   {
    "k": "chaine-de-valeur",
    "terme": "Chaîne de valeur",
    "def": "planifier, améliorer, impliquer, concevoir et faire la transition, obtenir ou construire, fournir et soutenir. Le desk : surtout « impliquer » et « fournir et soutenir »."
   },
   {
    "k": "incident",
    "terme": "Incident",
    "def": "rétablir vite ; contournement accepté."
   },
   {
    "k": "incident-majeur",
    "terme": "Incident majeur",
    "def": "procédure dédiée, même symptôme vérifié, signalement relié, communication officielle."
   },
   {
    "k": "probleme",
    "terme": "Problème",
    "def": "la cause, réelle ou potentielle."
   },
   {
    "k": "erreur-connue",
    "terme": "Erreur connue",
    "def": "problème analysé, pas encore résolu ; contournement noté s'il existe."
   },
   {
    "k": "changement",
    "terme": "Changement",
    "def": "standard (pré-autorisé), normal (évalué), urgent (circuit accéléré, avec trace). Pas de changement de ta propre initiative."
   },
   {
    "k": "indicateurs",
    "terme": "Indicateurs",
    "def": "une question à creuser, pas un objectif à gonfler."
   }
  ],
  "tables": [
   {
    "k": "notion-itil-dans-l-outil-jira",
    "entetes": [
     "Notion ITIL",
     "Dans l'outil"
    ],
    "ancre": "jira",
    "lignes": [
     [
      "Incident, demande de service, problème, changement",
      "Types de demande / types de ticket proposés selon le modèle de projet (ITSM) ; les noms exacts dépendent de la configuration."
     ],
     [
      "Priorité (impact × urgence)",
      "Champs priorité, éventuellement impact et urgence selon la configuration."
     ],
     [
      "SLA, délai cible",
      "Objectifs de niveau de service avec chronomètre, qui peut se mettre en pause sur certains statuts."
     ],
     [
      "Base de connaissances",
      "Articles liés au service, proposés au demandeur et à l'agent (jour 3)."
     ],
     [
      "Lien incident ↔ problème",
      "Liens entre tickets (« est causé par », « est lié à »)."
     ]
    ]
   }
  ],
  "glossaire": [
   {
    "k": "g-change",
    "en": "Change",
    "fr": "changement",
    "def": "Ajout, modification ou retrait de ce qui peut affecter un service, préparé et autorisé avant d'agir."
   },
   {
    "k": "g-first-contact-resolution",
    "en": "First contact resolution",
    "fr": "résolution au premier contact",
    "def": "Part des demandes entièrement résolues au premier contact, sans rappel, relance ni escalade."
   },
   {
    "k": "g-known-error",
    "en": "Known error",
    "fr": "erreur connue",
    "def": "Problème enregistré dans la base de connaissances avec les symptômes des incidents liés et le contournement connu."
   },
   {
    "k": "g-major-incident",
    "en": "Major incident",
    "fr": "incident majeur",
    "def": "Incident qui perturbe fortement l'activité et demande une réponse urgente et prioritaire ; Jira le range dans une file dédiée."
   },
   {
    "k": "g-problem",
    "en": "Problem",
    "fr": "problème",
    "def": "Cause, réelle ou potentielle, d'un ou plusieurs incidents."
   },
   {
    "k": "g-queue",
    "en": "Queue",
    "fr": "file",
    "def": "Liste de tickets qui répondent à un filtre, dans laquelle les agents choisissent leur travail."
   },
   {
    "k": "g-workaround",
    "en": "Workaround",
    "fr": "contournement",
    "def": "Moyen de rétablir le travail de l'utilisateur sans traiter la cause."
   }
  ]
 },
 {
  "id": "jira-quotidien",
  "titre": "Jira Service Management au quotidien",
  "memo": [
   {
    "k": "file",
    "terme": "File",
    "def": "vérifie le périmètre, le filtre, l’assignation et le tri."
   },
   {
    "k": "sla",
    "terme": "SLA",
    "def": "lis l’objectif, le temps restant, la condition de pause et le calendrier."
   },
   {
    "k": "reponse",
    "terme": "Réponse",
    "def": "confirme la prise en charge et annonce une prochaine action."
   },
   {
    "k": "note-interne",
    "terme": "Note interne",
    "def": "consigne le test, son résultat et le relais attendu."
   },
   {
    "k": "lien",
    "terme": "Lien",
    "def": "vérifie le type de relation et son sens."
   },
   {
    "k": "article-ou-reponse-type",
    "terme": "Article ou réponse type",
    "def": "vérifie l’accès et relis avant publication."
   },
   {
    "k": "automatisation",
    "terme": "Automatisation",
    "def": "suis l’événement, la condition, l’action et le résultat."
   }
  ],
  "tables": [],
  "glossaire": []
 },
 {
  "id": "reseau-base",
  "titre": "Réseau de base : du câble à la page web",
  "memo": [
   {
    "k": "depanner",
    "terme": "Dépanner",
    "def": "liaison → adresse → passerelle → sortie → nom → port → application."
   },
   {
    "k": "meme-reseau",
    "terme": "Même réseau ?",
    "def": "Applique le masque aux deux adresses ; sinon, passerelle (qui doit être dans le réseau du poste)."
   },
   {
    "k": "bloc",
    "terme": "Bloc",
    "def": "2^(32 − préfixe) adresses ; réseau = début du bloc, diffusion = fin, utilisables = bloc − 2 (jusqu'à /30 ; un /31 point à point a 2 adresses utilisables, un /32 désigne une seule adresse)."
   },
   {
    "k": "169-254-x-x",
    "terme": "169.254.x.x",
    "def": "pas de bail DHCP (cause à chercher)."
   },
   {
    "k": "ports",
    "terme": "Ports",
    "def": "53 DNS, 67/68 DHCP, 80/443 web, 445 partages, 3389 RDP, 88 Kerberos, 389/636 LDAP."
   },
   {
    "k": "commandes",
    "terme": "Commandes",
    "def": "`ipconfig /all`, `ping`, `tracert`, `nslookup` / `Resolve-DnsName`, `Test-NetConnection -Port`, `netstat -ano`."
   }
  ],
  "tables": [
   {
    "k": "type-contenu-dns",
    "entetes": [
     "Type",
     "Contenu"
    ],
    "ancre": "dns",
    "lignes": [
     [
      "`A` / `AAAA`",
      "Adresse IPv4 / IPv6 d'un nom."
     ],
     [
      "`CNAME`",
      "Alias : un nom qui renvoie vers un autre nom."
     ],
     [
      "`MX`",
      "Serveur de messagerie d'un domaine."
     ],
     [
      "`PTR`",
      "Résolution inverse : de l'adresse vers le nom."
     ],
     [
      "`TXT`",
      "Texte libre (vérifications de domaine, politiques de messagerie)."
     ],
     [
      "`SRV`",
      "Localise un service (par exemple le contrôleur de domaine : voir le module Active Directory)."
     ]
    ]
   }
  ],
  "glossaire": [
   {
    "k": "g-default-gateway",
    "en": "Default gateway",
    "fr": "passerelle par défaut",
    "def": "Routeur par lequel le poste sort de son réseau local."
   },
   {
    "k": "g-dhcp-lease",
    "en": "DHCP lease",
    "fr": "bail DHCP",
    "def": "Adresse et réglages prêtés à un poste pour une durée limitée."
   },
   {
    "k": "g-dns",
    "en": "DNS (Domain Name System)",
    "fr": "système de noms de domaine",
    "def": "Service qui traduit un nom (example.org) en adresse IP."
   },
   {
    "k": "g-ip-address",
    "en": "IP address",
    "fr": "adresse IP",
    "def": "Adresse d'une machine sur le réseau (IPv4 : quatre nombres de 0 à 255)."
   },
   {
    "k": "g-link-local-address",
    "en": "Link-local address (APIPA)",
    "fr": "adresse de lien local",
    "def": "Adresse en 169.254.x.x qu'un poste se donne faute de bail DHCP."
   },
   {
    "k": "g-nat",
    "en": "NAT (network address translation)",
    "fr": "traduction d'adresses",
    "def": "Remplacement des adresses privées par une adresse publique à la sortie du réseau."
   },
   {
    "k": "g-port",
    "en": "Port",
    "fr": "port",
    "def": "Numéro qui désigne un service sur une machine (443 pour HTTPS, 445 pour les partages)."
   },
   {
    "k": "g-private-address",
    "en": "Private address",
    "fr": "adresse privée",
    "def": "Adresse des plages 10/8, 172.16/12 et 192.168/16, non routée sur Internet."
   },
   {
    "k": "g-vlan",
    "en": "VLAN",
    "fr": "réseau local virtuel",
    "def": "Découpage d'un commutateur en réseaux logiques séparés."
   }
  ]
 },
 {
  "id": "ad-support",
  "titre": "Active Directory pour le support : comprendre l'annuaire",
  "memo": [
   {
    "k": "hierarchie",
    "terme": "Hiérarchie",
    "def": "forêt › domaine › OU › objets ; site = réseau physique."
   },
   {
    "k": "identifier",
    "terme": "Identifier",
    "def": "sAMAccountName, UPN, DN (change si l'objet bouge), SID/GUID (stables)."
   },
   {
    "k": "pas-de-domaine",
    "terme": "Pas de domaine ?",
    "def": "DNS en premier (SRV), heure (±5 min pour Kerberos), canal sécurisé."
   },
   {
    "k": "groupes",
    "terme": "Groupes",
    "def": "lus à l'ouverture de session → déconnexion/reconnexion. AGDLP : comptes → global → domaine local → permission."
   },
   {
    "k": "compte",
    "terme": "Compte",
    "def": "désactivé, verrouillé, expiré, mot de passe expiré, horaires : cinq causes, cinq remèdes."
   },
   {
    "k": "replication",
    "terme": "Réplication",
    "def": "patienter, vérifier quel DC, escalader si le décalage est anormal."
   },
   {
    "k": "delegation",
    "terme": "Délégation",
    "def": "seulement ce qui t'est confié ; « accès refusé » : vérifier compte, OU et tâche, puis demander à l'équipe habilitée."
   }
  ],
  "tables": [
   {
    "k": "niveau-role-structure",
    "entetes": [
     "Niveau",
     "Rôle"
    ],
    "ancre": "structure",
    "lignes": [
     [
      "Domaine",
      "Une partition de l'annuaire avec ses comptes, ses ordinateurs et ses stratégies, hébergée par des contrôleurs de domaine (DC)."
     ],
     [
      "Unité d'organisation (OU)",
      "Un conteneur à l'intérieur d'un domaine : sert à ranger, à appliquer des GPO et à déléguer des droits."
     ],
     [
      "Objet",
      "Un utilisateur, un ordinateur, un groupe, etc., décrit par des attributs."
     ],
     [
      "Site",
      "Représentation du réseau physique (sous-réseaux bien connectés) : aide les postes à choisir un DC proche et règle la réplication."
     ]
    ]
   }
  ],
  "glossaire": [
   {
    "k": "g-access-token",
    "en": "Access token",
    "fr": "jeton d'accès",
    "def": "Objet créé à l'ouverture de session qui décrit le contexte de sécurité de l'utilisateur : son SID, les SID de ses groupes et ses privilèges."
   },
   {
    "k": "g-delegation",
    "en": "Delegation",
    "fr": "délégation",
    "def": "Droits limités donnés sur une OU (par exemple au service desk)."
   },
   {
    "k": "g-domain-controller",
    "en": "Domain controller (DC)",
    "fr": "contrôleur de domaine",
    "def": "Serveur qui héberge l'annuaire Active Directory et authentifie les comptes."
   },
   {
    "k": "g-kerberos",
    "en": "Kerberos",
    "fr": "Kerberos",
    "def": "Protocole d'authentification d'Active Directory qui vérifie l'identité d'un utilisateur ou d'une machine."
   },
   {
    "k": "g-replication",
    "en": "Replication",
    "fr": "réplication",
    "def": "Copie des modifications de l'annuaire d'un contrôleur de domaine à l'autre."
   },
   {
    "k": "g-secure-channel",
    "en": "Secure channel",
    "fr": "canal sécurisé",
    "def": "Liaison sécurisée entre un poste membre et un contrôleur de domaine, fondée sur le mot de passe du compte ordinateur ; quand elle casse, Windows signale l'échec de la relation d'approbation."
   },
   {
    "k": "g-security-group",
    "en": "Security group",
    "fr": "groupe de sécurité",
    "def": "Groupe auquel on donne des droits, plutôt qu'à chaque personne."
   },
   {
    "k": "g-security-identifier",
    "en": "Security identifier (SID)",
    "fr": "identificateur de sécurité",
    "def": "Numéro unique et stable d'un compte, auquel sont attachés les droits."
   },
   {
    "k": "g-user-principal-name",
    "en": "User principal name (UPN)",
    "fr": "nom principal d'utilisateur",
    "def": "Identifiant au format courriel (jdupont@lab.local)."
   }
  ]
 },
 {
  "id": "materiel-pc",
  "titre": "Matériel et PC : identifier, vérifier, diagnostiquer",
  "memo": [
   {
    "k": "identifier",
    "terme": "Identifier",
    "def": "`msinfo32` (modèle, BIOS), `Win32_ComputerSystem`, `Win32_BIOS` (numéro de série), `Win32_PhysicalMemory`, `Get-PhysicalDisk`."
   },
   {
    "k": "compatibilite",
    "terme": "Compatibilité",
    "def": "socket, liste de la carte, DDR4 ou DDR5, DIMM ou SO-DIMM, slot M.2 NVMe ou SATA, format, longueur."
   },
   {
    "k": "post",
    "terme": "POST",
    "def": "bips, LED et clignotements se lisent dans le manuel du modèle ; configuration minimale, puis une pièce à la fois."
   },
   {
    "k": "memoire",
    "terme": "Mémoire",
    "def": "`mdsched.exe`, résultat dans le journal Système ; tester les barrettes une par une."
   },
   {
    "k": "disque",
    "terme": "Disque",
    "def": "`Get-StorageReliabilityCounter` ; disque suspect = sauvegarder d'abord ; UEFI = GPT."
   },
   {
    "k": "alimentation",
    "terme": "Alimentation",
    "def": "arrêts sous charge, événement 41 (arrêt non propre, cause à chercher) ; on n'ouvre jamais un bloc ; batterie : `powercfg /batteryreport`, batterie gonflée = danger."
   },
   {
    "k": "chaleur",
    "terme": "Chaleur",
    "def": "lent puis coupé sous charge ; aérations, ventilateur, diagnostic constructeur."
   },
   {
    "k": "usb-c",
    "terme": "USB-C",
    "def": "une prise, pas une vitesse ; le câble et le port doivent gérer la vidéo."
   },
   {
    "k": "constructeur",
    "terme": "Constructeur",
    "def": "diagnostic avant démarrage ; code d'échec + numéro de série pour ouvrir le dossier de garantie (prise en charge selon la couverture et le contrat)."
   }
  ],
  "tables": [
   {
    "k": "connecteur-alimente-alimentation",
    "entetes": [
     "Connecteur",
     "Alimente"
    ],
    "ancre": "alimentation",
    "lignes": [
     [
      "ATX 24 broches",
      "La carte mère."
     ],
     [
      "EPS 8 broches (4+4), parfois deux",
      "Le processeur, près du socket."
     ],
     [
      "PCIe 8 broches (6+2), ou 16 broches 12V-2x6 / 12VHPWR",
      "La carte graphique dédiée, selon le modèle."
     ],
     [
      "SATA (alimentation)",
      "Disques SATA, certains accessoires."
     ]
    ]
   }
  ],
  "glossaire": [
   {
    "k": "g-dual-channel",
    "en": "Dual channel",
    "fr": "double canal",
    "def": "Fonctionnement de la mémoire sur deux canaux du contrôleur ; le processeur doit le prendre en charge, et plusieurs barrettes par canal peuvent abaisser la vitesse maximale."
   },
   {
    "k": "g-post",
    "en": "POST (power-on self-test)",
    "fr": "test de démarrage",
    "def": "Vérification rapide des composants essentiels (processeur, affichage…) faite à chaque mise sous tension, avant le chargement du système."
   },
   {
    "k": "g-service-tag-serial-number",
    "en": "Service tag / serial number",
    "fr": "numéro de service / de série",
    "def": "Identifiant d'un poste chez le constructeur, qui donne accès à la garantie, aux pilotes et à l'assistance."
   }
  ]
 },
 {
  "id": "depannage-distance",
  "titre": "Dépannage à distance : outils, sécurité et déroulé d'une session",
  "memo": [
   {
    "k": "assistance-rapide",
    "terme": "Assistance rapide",
    "def": "le support génère un code à 6 chiffres, l'utilisateur le saisit et autorise ; contrôle sur demande, retirable (Annuler le contrôle) ; mêmes droits que l'utilisateur ; aucun journal sur les postes."
   },
   {
    "k": "bureau-a-distance",
    "terme": "Bureau à distance",
    "def": "hôte en édition Pro, Entreprise ou Éducation (pas Famille), activé dans Paramètres → Système, TCP 3389 ; `mstsc /v:nom /prompt` ; tester le port avec `Test-NetConnection -Port 3389`."
   },
   {
    "k": "powershell-a-distance",
    "terme": "PowerShell à distance",
    "def": "`Enter-PSSession` (interactif), `Invoke-Command` (bloc de commandes) ; en lecture seulement en stage."
   },
   {
    "k": "faux-support",
    "terme": "Faux support",
    "def": "appel ou message « IT Support », Ctrl+Win+Q, code, contrôle → incident de sécurité."
   },
   {
    "k": "session",
    "terme": "Session",
    "def": "identité, accord explicite, annoncer chaque action, l'utilisateur répond aux invites, Quitter, tout noter dans le ticket."
   },
   {
    "k": "sur-place",
    "terme": "Sur place",
    "def": "pas de réseau, matériel, pas d'accord, droits manquants."
   }
  ],
  "tables": [
   {
    "k": "option-effet-bureau-distance",
    "entetes": [
     "Option",
     "Effet"
    ],
    "ancre": "bureau-distance",
    "lignes": [
     [
      "`/v:nom[:port]`",
      "L'ordinateur distant (et le port, s'il n'est pas le port par défaut)."
     ],
     [
      "`/prompt`",
      "Demande les identifiants à la connexion."
     ],
     [
      "`/f`",
      "Plein écran."
     ],
     [
      "`/w:` et `/h:`",
      "Largeur et hauteur de la fenêtre, à utiliser ensemble."
     ],
     [
      "`/admin`",
      "Session d'administration d'un serveur."
     ],
     [
      "`/shadow:ID`, `/control`",
      "Observer (et contrôler) une session existante : réservé aux procédures qui le prévoient."
     ]
    ]
   }
  ],
  "glossaire": [
   {
    "k": "g-quick-assist",
    "en": "Quick Assist",
    "fr": "Assistance rapide",
    "def": "Outil de Windows pour voir et, avec accord, contrôler l'écran d'un utilisateur."
   },
   {
    "k": "g-remote-desktop",
    "en": "Remote Desktop (RDP)",
    "fr": "Bureau à distance",
    "def": "Connexion à une session sur un autre ordinateur, sur le port TCP 3389 par défaut."
   },
   {
    "k": "g-tech-support-scam",
    "en": "Tech support scam",
    "fr": "escroquerie au support technique",
    "def": "Faux technicien (appel ou fenêtre surgissante) qui demande l'accès à distance, des informations ou un paiement."
   }
  ]
 },
 {
  "id": "m365-messagerie",
  "titre": "Microsoft 365 et messagerie : Outlook, Teams, OneDrive et MFA en profondeur",
  "memo": [
   {
    "k": "deux-outlook",
    "terme": "Deux Outlook",
    "def": "classique (`outlook.exe`) et nouveau (`olk.exe`) ; bouton en haut à droite ; PST dans le nouveau = classique installé aussi."
   },
   {
    "k": "commutateurs",
    "terme": "Commutateurs",
    "def": "(un seul à la fois) : `/safe` (compléments désactivés), `/resetnavpane`, `/resetfolders`, `/cleanviews` (vues perdues), `/profiles` ; nouveau : `--safe`, `--reset` (efface le local)."
   },
   {
    "k": "boite-partagee",
    "terme": "Boîte partagée",
    "def": "Accès total pour lire ; pour répondre, Envoyer en tant que (ou de la part de, selon l'organisation) ; l'accès total seul ne permet pas d'envoyer."
   },
   {
    "k": "teams",
    "terme": "Teams",
    "def": "pas de vidage du cache pour des messages manquants (journaux) ; sinon Réinitialiser dans Applications."
   },
   {
    "k": "onedrive",
    "terme": "OneDrive",
    "def": "nuage bleu = en ligne ; Libérer de l'espace ≠ supprimer ; corbeille jusqu'à 93 jours (pro, réglable par l'admin), 30 jours (perso) ; `onedrive.exe /reset` sans perte de données."
   },
   {
    "k": "mfa",
    "terme": "MFA",
    "def": "correspondance de nombres ; demande inattendue = ne pas approuver, signaler ; méthodes résistantes à l'hameçonnage : Windows Hello, FIDO2, certificat."
   }
  ],
  "tables": [
   {
    "k": "outlook-classique-effet-commutateurs",
    "entetes": [
     "Outlook classique",
     "Effet"
    ],
    "ancre": "commutateurs",
    "lignes": [
     [
      "`outlook.exe /safe:3`",
      "Désactive seulement les compléments COM."
     ],
     [
      "`outlook.exe /resetnavpane`",
      "Vide et régénère le volet des dossiers du profil courant."
     ],
     [
      "`outlook.exe /resetfolders`",
      "Restaure les dossiers manquants à leur emplacement par défaut."
     ],
     [
      "`outlook.exe /cleanviews`",
      "Remet les vues par défaut : les vues personnalisées sont perdues (préviens l'utilisateur)."
     ],
     [
      "`outlook.exe /profiles`",
      "Affiche le choix du profil au démarrage."
     ],
     [
      "`outlook.exe /profile \"Nom du profil\"`",
      "Ouvre un profil précis (guillemets si le nom contient un espace)."
     ]
    ]
   },
   {
    "k": "icone-signification-onedrive",
    "entetes": [
     "Icône",
     "Signification"
    ],
    "ancre": "onedrive",
    "lignes": [
     [
      "Nuage bleu",
      "En ligne seulement : n'occupe pas d'espace, ne s'ouvre pas hors connexion."
     ],
     [
      "Coche verte",
      "Disponible sur l'appareil (téléchargé à l'ouverture), ouvrable hors connexion."
     ],
     [
      "Cercle vert plein, coche blanche",
      "Toujours conserver sur cet appareil : occupe de l'espace, toujours disponible."
     ]
    ]
   }
  ],
  "glossaire": [
   {
    "k": "g-files-on-demand",
    "en": "Files On-Demand",
    "fr": "fichiers à la demande",
    "def": "Fichiers OneDrive visibles sur le poste sans y occuper de place tant qu'on ne les ouvre pas."
   },
   {
    "k": "g-full-access",
    "en": "Full Access",
    "fr": "accès total",
    "def": "Droit d'ouvrir une boîte et de gérer son contenu, sans droit d'envoi."
   },
   {
    "k": "g-number-matching",
    "en": "Number matching",
    "fr": "correspondance de nombres",
    "def": "Code à taper dans l'application d'authentification pour approuver une connexion."
   },
   {
    "k": "g-outlook-data-file",
    "en": "Outlook data file (PST / OST)",
    "fr": "fichier de données Outlook",
    "def": "PST : fichier local (archive, export) ; OST : copie hors connexion de la boîte."
   },
   {
    "k": "g-send-as",
    "en": "Send As",
    "fr": "envoyer en tant que",
    "def": "Droit d'envoyer un message qui semble venir de la boîte."
   },
   {
    "k": "g-send-on-behalf",
    "en": "Send on Behalf",
    "fr": "envoyer de la part de",
    "def": "Droit d'envoyer « de la part de » la boîte, le nom de la personne apparaissant."
   },
   {
    "k": "g-shared-mailbox",
    "en": "Shared mailbox",
    "fr": "boîte aux lettres partagée",
    "def": "Boîte aux lettres commune à une équipe, utilisée grâce à des droits."
   }
  ]
 },
 {
  "id": "sauvegarde-restauration",
  "titre": "Sauvegarde et restauration",
  "memo": [
   {
    "k": "localiser",
    "terme": "Localiser",
    "def": "chemin, compte, stockage et heure du dernier état correct."
   },
   {
    "k": "onedrive",
    "terme": "OneDrive",
    "def": "fichier écrasé → historique. Fichier supprimé → corbeille de l’emplacement web."
   },
   {
    "k": "local",
    "terme": "Local",
    "def": "vérifier corbeille et Historique des fichiers, si un point existe."
   },
   {
    "k": "partage",
    "terme": "Partage",
    "def": "vérifier les versions exposées ou transmettre aux responsables."
   },
   {
    "k": "avant-d-agir",
    "terme": "Avant d’agir",
    "def": "préserver l’état courant et les changements encore locaux."
   },
   {
    "k": "valider",
    "terme": "Valider",
    "def": "restaurer et ouvrir un échantillon, puis tracer le résultat."
   }
  ],
  "tables": [],
  "glossaire": []
 },
 {
  "id": "securite-poste",
  "titre": "Sécurité du poste : hameçonnage, Defender, mises à jour et compte compromis",
  "memo": [
   {
    "k": "hameconnage",
    "terme": "Hameçonnage",
    "def": "lien qui ne mène pas où il dit, demande d'informations, expéditeur presque juste, message inattendu, macros à activer → vérifier par un canal connu, signaler à la sécurité."
   },
   {
    "k": "defender",
    "terme": "Defender",
    "def": "Sécurité Windows → Protection contre les virus et les menaces (Analyse rapide) ; Historique de la protection (deux semaines) ; `Get-MpComputerStatus` (`AMRunningMode`, `RealTimeProtectionEnabled`, `AntivirusSignatureLastUpdated`)."
   },
   {
    "k": "quarantaine",
    "terme": "Quarantaine",
    "def": "bloqué, pas supprimé ; dans le doute on laisse en quarantaine ; jamais « Autoriser » sur la parole de l'utilisateur ; ne jamais désactiver l'antivirus."
   },
   {
    "k": "mises-a-jour",
    "terme": "Mises à jour",
    "def": "Paramètres → Windows Update → Rechercher, installer, redémarrer ; Windows 10 sans mises à jour gratuites depuis le 14/10/2025."
   },
   {
    "k": "compte-compromis",
    "terme": "Compte compromis",
    "def": "règles de transfert inconnues, envois suspects, verrouillages → signaler tout de suite, noter, mot de passe par un canal sûr (jamais par courriel), ne rien effacer."
   },
   {
    "k": "cle-usb-inconnue",
    "terme": "Clé USB inconnue",
    "def": "ne pas brancher, remettre au service désigné."
   },
   {
    "k": "poste",
    "terme": "Poste",
    "def": "Windows + L dès qu'on le quitte."
   }
  ],
  "tables": [
   {
    "k": "propriete-ce-qu-elle-dit-defender",
    "entetes": [
     "Propriété",
     "Ce qu'elle dit"
    ],
    "ancre": "defender",
    "lignes": [
     [
      "`AntivirusEnabled`, `RealTimeProtectionEnabled`",
      "Antivirus et protection en temps réel activés (`True`) ou non."
     ],
     [
      "`AntivirusSignatureLastUpdated`",
      "Date de la dernière mise à jour des définitions."
     ],
     [
      "`QuickScanEndTime`",
      "Fin de la dernière analyse rapide."
     ]
    ]
   }
  ],
  "glossaire": []
 },
 {
  "id": "deploiement-postes",
  "titre": "Déploiement et gestion des postes : cycle de vie, Autopilot, Intune et inventaire",
  "memo": [
   {
    "k": "cycle-de-vie",
    "terme": "Cycle de vie",
    "def": "réception → inventaire → préparation → remise → vie du poste → retrait (sauvegarde, effacement, sortie d'inventaire)."
   },
   {
    "k": "methodes-microsoft",
    "terme": "Méthodes (Microsoft)",
    "def": "moderne (Autopilot, mise à niveau sur place) · dynamique (abonnement, Entra ID et MDM, packages) · traditionnelle (image : poste vierge, actualisation, remplacement)."
   },
   {
    "k": "intune",
    "terme": "Intune",
    "def": "gestion des appareils et applications dans le cloud"
   },
   {
    "k": "autopilot",
    "terme": "Autopilot",
    "def": "l'utilisateur se connecte au réseau et s'identifie, le reste est automatisé"
   },
   {
    "k": "wipe",
    "terme": "Wipe",
    "def": "retour aux paramètres d'usine, tout est effacé."
   },
   {
    "k": "inventaire",
    "terme": "Inventaire",
    "def": "n° d'inventaire, n° de série (`Win32_BIOS`), modèle (`Win32_ComputerSystem`), nom, lieu, utilisateur, état."
   },
   {
    "k": "retrait",
    "terme": "Retrait",
    "def": "sauvegarder et vérifier, effacer selon la procédure (NIST SP 800-88 : selon la sensibilité), mettre à jour inventaire et annuaire."
   }
  ],
  "tables": [],
  "glossaire": []
 },
 {
  "id": "linux-support",
  "titre": "Bases de Linux pour le support : SSH, journaux, services, disque et droits",
  "memo": [
   {
    "k": "ssh",
    "terme": "SSH",
    "def": "`ssh -V` (client présent ?) ; `ssh utilisateur@serveur` ; première connexion : comparer l'empreinte, puis `yes`."
   },
   {
    "k": "se-reperer",
    "terme": "Se repérer",
    "def": "`pwd` · `ls -l`, `ls -a` · `cd` · `cat` · `less` (q)."
   },
   {
    "k": "journaux",
    "terme": "Journaux",
    "def": "`journalctl -u service -b -n 50` · `-p err` · `-e` · `-f` ; journal du système : root ou groupes `systemd-journal`, `adm`, `wheel`."
   },
   {
    "k": "service",
    "terme": "Service",
    "def": "`systemctl status service` → Loaded, Active, dernières lignes ; on ne redémarre pas."
   },
   {
    "k": "disque-et-reseau",
    "terme": "Disque et réseau",
    "def": "`df -h` · `ip a` · `ping -c 4 hôte`."
   },
   {
    "k": "droits",
    "terme": "Droits",
    "def": "`-rw-r-----` = type, puis propriétaire / groupe / autres (r, w, x)."
   },
   {
    "k": "sudo",
    "terme": "`sudo`",
    "def": "jamais sans procédure."
   }
  ],
  "tables": [
   {
    "k": "commande-ce-qu-elle-fait-reperer",
    "entetes": [
     "Commande",
     "Ce qu'elle fait"
    ],
    "ancre": "reperer",
    "lignes": [
     [
      "`pwd`",
      "Affiche le chemin complet du répertoire courant (« où suis-je ? »)."
     ],
     [
      "`cd /var/log`, `cd`",
      "Change de répertoire ; sans argument, ramène au répertoire personnel."
     ],
     [
      "`cat fichier`",
      "Affiche le contenu d'un fichier d'un coup (bien pour un fichier court)."
     ],
     [
      "`less fichier`",
      "Affiche un fichier page par page ; q pour quitter."
     ]
    ]
   },
   {
    "k": "option-effet-journaux",
    "entetes": [
     "Option",
     "Effet"
    ],
    "ancre": "journaux",
    "lignes": [
     [
      "`-u nom.service`",
      "Seulement les messages d'un service (une « unité »)."
     ],
     [
      "`-b`",
      "Seulement les messages du démarrage en cours."
     ],
     [
      "`-p err`",
      "Seulement les messages de priorité « err » ou plus grave (niveaux de 0 « emerg » à 7 « debug »)."
     ],
     [
      "`-n 50`",
      "Les 50 entrées les plus récentes (10 si on ne précise pas le nombre)."
     ],
     [
      "`-e`",
      "Va directement à la fin du journal dans le pager."
     ],
     [
      "`-f`",
      "Suit le journal en direct (Ctrl+C pour arrêter)."
     ]
    ]
   }
  ],
  "glossaire": []
 },
 {
  "id": "imprimantes-peripheriques",
  "titre": "Imprimantes et périphériques : méthode, pilotes, caméra et Bluetooth",
  "memo": [
   {
    "k": "imprimante-dans-l-ordre",
    "terme": "Imprimante, dans l'ordre",
    "def": "redémarrer (30 s débranchée), connexion, supprimer et réinstaller, pilote, spouleur, remettre en ligne ; « en erreur » = papier, toner, capot, bourrage."
   },
   {
    "k": "point-and-print",
    "terme": "Point and Print",
    "def": "depuis 2021, installer un pilote depuis un serveur demande des droits d'administrateur ; jamais d'identifiants admin à l'utilisateur."
   },
   {
    "k": "pilotes",
    "terme": "Pilotes",
    "def": "Windows Update d'abord ; Gestionnaire de périphériques ; Restaurer le pilote après une mise à jour (admin) ; pas de sites tiers."
   },
   {
    "k": "commandes",
    "terme": "Commandes",
    "def": "`Get-Printer [-ComputerName]` ; `printui.dll,PrintUIEntry /in /n\\\\serveur\\imprimante`, `/y`, `/p`, `/dl`."
   },
   {
    "k": "camera",
    "terme": "Caméra",
    "def": "Confidentialité et sécurité → Caméra ; appareil, applications Store, applications de bureau (toutes à la fois) ; grisé = administrateur."
   },
   {
    "k": "bluetooth",
    "terme": "Bluetooth",
    "def": "mode appairage, vignette Bluetooth → Nouveaux appareils ; découverte en mode Avancé si absent."
   }
  ],
  "tables": [
   {
    "k": "reglage-effet-camera",
    "entetes": [
     "Réglage",
     "Effet"
    ],
    "ancre": "camera",
    "lignes": [
     [
      "Accès à la caméra (l'appareil)",
      "Autorise ou non les applications à utiliser la caméra sur ce poste. Grisé : seul un administrateur du poste peut le changer."
     ],
     [
      "Autoriser les applications à accéder à la caméra",
      "Pour les applications du Microsoft Store, puis application par application."
     ],
     [
      "Autoriser les applications de bureau à accéder à la caméra",
      "Pour toutes les applications de bureau à la fois (Teams, Edge…), sans réglage individuel."
     ]
    ]
   }
  ],
  "glossaire": [
   {
    "k": "g-driver",
    "en": "Driver",
    "fr": "pilote",
    "def": "Logiciel qui permet à Windows d'utiliser un matériel."
   },
   {
    "k": "g-print-spooler",
    "en": "Print spooler",
    "fr": "spouleur d'impression",
    "def": "Service Windows qui gère la file d'impression."
   }
  ]
 },
 {
  "id": "sous-reseaux",
  "titre": "Sous-réseaux et plan d'adressage : calculer, découper, dépanner",
  "memo": [
   {
    "k": "masque",
    "terme": "Masque",
    "def": "bits à 1 contigus ; /24 = 255.255.255.0 ; /23 = 255.255.254.0 ; /20 = 255.255.240.0. Classes abandonnées : jamais de masque deviné au premier octet."
   },
   {
    "k": "hotes",
    "terme": "Hôtes",
    "def": "2^bits d'hôte − 2 (réseau et diffusion) ; /31 permis sur une liaison point à point."
   },
   {
    "k": "methode-du-pas",
    "terme": "Méthode du pas",
    "def": "octet ni 255 ni 0 → pas = 256 − valeur → multiple juste inférieur dans cet octet = réseau (octets de droite à 0) ; réseau + pas − 1 dans cet octet, octets de droite à 255 = diffusion. /8, /16, /24 : octets entiers ; /31 : deux hôtes ; /32 : une adresse."
   },
   {
    "k": "local-ou-distant",
    "terme": "Local ou distant",
    "def": "(une carte, route par défaut seule) : même réseau après le masque = direct ; sinon passerelle. Routes plus précises : `route print`."
   },
   {
    "k": "decoupage",
    "terme": "Découpage",
    "def": "du plus grand besoin au plus petit, le plus petit bloc suffisant, sans chevauchement."
   },
   {
    "k": "plages",
    "terme": "Plages",
    "def": "privées 10/8, 172.16/12, 192.168/16 ; 169.254/16 lien local ; 127/8 boucle ; 100.64/10 partagée."
   },
   {
    "k": "depanner",
    "terme": "Dépanner",
    "def": "masque faux = certains voisins injoignables ; passerelle fausse = local OK, distant KO."
   }
  ],
  "tables": [
   {
    "k": "plage-usage-plan-adressage",
    "entetes": [
     "Plage",
     "Usage"
    ],
    "ancre": "plan-adressage",
    "lignes": [
     [
      "`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`",
      "Adresses privées : à utiliser pour un réseau interne ; elles ne sont pas routées sur Internet."
     ],
     [
      "`127.0.0.0/8`",
      "Boucle locale (la machine elle-même)."
     ],
     [
      "`100.64.0.0/10`",
      "« Espace d'adresses partagé », réservé à un usage particulier : ce n'est pas une plage privée ordinaire."
     ]
    ]
   }
  ],
  "glossaire": [
   {
    "k": "g-broadcast-address",
    "en": "Broadcast address",
    "fr": "adresse de diffusion",
    "def": "Adresse qui vise toutes les machines d'un réseau ; elle ne s'attribue pas à un poste."
   },
   {
    "k": "g-prefix",
    "en": "Prefix (CIDR)",
    "fr": "préfixe",
    "def": "Nombre de bits de la partie réseau, écrit après une barre oblique (/24)."
   },
   {
    "k": "g-subnet-mask",
    "en": "Subnet mask",
    "fr": "masque de sous-réseau",
    "def": "Sépare la partie réseau de la partie hôte d'une adresse (ex. 255.255.255.0 = /24)."
   }
  ]
 },
 {
  "id": "powershell",
  "titre": "PowerShell pour l'administration : chercher, filtrer, exporter, simuler",
  "memo": [
   {
    "k": "trouver",
    "terme": "Trouver",
    "def": "`Get-Command *mot*` · `Get-Help commande` · `| Get-Member`."
   },
   {
    "k": "lire-ou-agir",
    "terme": "Lire ou agir",
    "def": "`Get` lit ; `Set`, `Stop`, `Restart`, `Remove` agissent."
   },
   {
    "k": "filtrer",
    "terme": "Filtrer",
    "def": "`Where-Object Status -eq 'Stopped'` · `Sort-Object` · `Select-Object`."
   },
   {
    "k": "exporter",
    "terme": "Exporter",
    "def": "`Export-Csv -NoTypeInformation -UseCulture`, jamais après `Format-Table`."
   },
   {
    "k": "journaux",
    "terme": "Journaux",
    "def": "`Get-WinEvent -FilterHashtable @{…}`."
   },
   {
    "k": "script-bloque",
    "terme": "Script bloqué",
    "def": "on demande, on ne contourne pas."
   }
  ],
  "tables": [
   {
    "k": "commande-ce-qu-elle-t-apprend-commandes",
    "entetes": [
     "Commande",
     "Ce qu'elle t'apprend"
    ],
    "ancre": "commandes",
    "lignes": [
     [
      "`Get-Command`",
      "les commandes installées sur la machine"
     ],
     [
      "`Get-Help Get-Service`",
      "le mode d'emploi d'une commande"
     ],
     [
      "`Get-Service | Get-Member`",
      "les propriétés et méthodes de ce que la commande renvoie"
     ],
     [
      "`Get-Verb`",
      "les verbes admis et leur sens"
     ]
    ]
   },
   {
    "k": "strategie-effet-scripts",
    "entetes": [
     "Stratégie",
     "Effet"
    ],
    "ancre": "scripts",
    "lignes": [
     [
      "`Restricted`",
      "défaut sur un Windows client : commandes permises, scripts refusés"
     ],
     [
      "`RemoteSigned`",
      "défaut sur Windows Server : un script téléchargé doit être signé, un script local non"
     ],
     [
      "`AllSigned`",
      "tout script doit être signé par un éditeur approuvé"
     ]
    ]
   }
  ],
  "glossaire": []
 },
 {
  "id": "windows-server",
  "titre": "Windows Server : rôles de base, du symptôme au bon service",
  "memo": [
   {
    "k": "ad-ds",
    "terme": "AD DS",
    "def": "comptes, connexion, stratégies."
   },
   {
    "k": "dns",
    "terme": "DNS",
    "def": "noms, et contrôleur de domaine."
   },
   {
    "k": "dhcp",
    "terme": "DHCP",
    "def": "adresse, masque, passerelle, DNS, pour la durée du bail."
   },
   {
    "k": "fichiers-smb",
    "terme": "Fichiers (SMB)",
    "def": "nom, puis connexion, puis droits."
   },
   {
    "k": "server-core",
    "terme": "Server Core",
    "def": "pas de bureau, c'est voulu."
   },
   {
    "k": "preuves",
    "terme": "Preuves",
    "def": "`ipconfig /all`, `gpresult /r`, message exact, heure, un poste ou plusieurs."
   }
  ],
  "tables": [
   {
    "k": "message-maillon-a-examiner-fichiers",
    "entetes": [
     "Message",
     "Maillon à examiner"
    ],
    "ancre": "fichiers",
    "lignes": [
     [
      "le chemin réseau est introuvable",
      "nom ou réseau"
     ],
     [
      "demande d'identifiants répétée",
      "compte, mot de passe"
     ],
     [
      "accès refusé",
      "droits du compte sur ce dossier"
     ]
    ]
   }
  ],
  "glossaire": []
 },
 {
  "id": "hyper-v",
  "titre": "Hyper-V : créer et dépanner des machines virtuelles",
  "memo": [
   {
    "k": "prerequis",
    "terme": "Prérequis",
    "def": "Windows Pro ou Entreprise, SLAT, virtualisation activée, mémoire."
   },
   {
    "k": "generation",
    "terme": "Génération",
    "def": "2 par défaut ; définitive ; obligatoire pour Windows 11."
   },
   {
    "k": "commutateur",
    "terme": "Commutateur",
    "def": "externe = réseau ; interne = hôte ; privé = machines entre elles."
   },
   {
    "k": "memoire",
    "terme": "Mémoire",
    "def": "l'installation n'utilise que la mémoire de démarrage."
   },
   {
    "k": "point-de-controle",
    "terme": "Point de contrôle",
    "def": "retour en arrière, pas sauvegarde ; jamais d'`.avhdx` effacé à la main."
   }
  ],
  "tables": [],
  "glossaire": []
 },
 {
  "id": "docker",
  "titre": "Conteneurs Docker : images, ports, données et Compose",
  "memo": [
   {
    "k": "image",
    "terme": "Image",
    "def": "modèle en lecture seule."
   },
   {
    "k": "conteneur",
    "terme": "Conteneur",
    "def": "image qui tourne."
   },
   {
    "k": "etat",
    "terme": "État",
    "def": "`docker ps -a`"
   },
   {
    "k": "cause",
    "terme": "cause",
    "def": "`docker logs nom`."
   },
   {
    "k": "port",
    "terme": "Port",
    "def": "hôte à gauche, conteneur à droite ; `127.0.0.1:` pour rester local."
   },
   {
    "k": "donnees",
    "terme": "Données",
    "def": "volume ou montage, sinon perdues avec `docker rm`."
   },
   {
    "k": "compose",
    "terme": "Compose",
    "def": "`up -d`, `ps`, `logs`, `down` ; `--volumes` efface les données."
   }
  ],
  "tables": [
   {
    "k": "commande-effet-cycle",
    "entetes": [
     "Commande",
     "Effet"
    ],
    "ancre": "cycle",
    "lignes": [
     [
      "`docker ps`",
      "conteneurs en marche"
     ],
     [
      "`docker ps -a`",
      "tous, y compris les arrêtés (« Exited »)"
     ],
     [
      "`docker logs web`",
      "ce que l'application a écrit"
     ],
     [
      "`docker exec -it web sh`",
      "ouvre un terminal dans le conteneur"
     ],
     [
      "`docker stop web`",
      "arrête, sans rien effacer"
     ],
     [
      "`docker rm web`",
      "supprime le conteneur et ce qu'il a écrit"
     ]
    ]
   },
   {
    "k": "valeur-de-restart-comportement-compose",
    "entetes": [
     "Valeur de `restart`",
     "Comportement"
    ],
    "ancre": "compose",
    "lignes": [
     [
      "`no`",
      "ne redémarre pas (défaut)"
     ],
     [
      "`on-failure`",
      "redémarre après une erreur"
     ],
     [
      "`always`",
      "redémarre toujours"
     ],
     [
      "`unless-stopped`",
      "comme `always`, sauf si on l'a arrêté soi-même"
     ]
    ]
   }
  ],
  "glossaire": []
 }
];
