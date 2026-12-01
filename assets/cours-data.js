/* Parcours d'apprentissage — fichier GÉNÉRÉ par outils/cours.mjs depuis les pages et outils/cours-manifeste.mjs (ne pas modifier à la main). */
window.IT_COURS = [
 {
  "id": "linux-support",
  "page": "modules/linux-support.html",
  "titre": "Bases de Linux pour le support",
  "quiz": "module-linux-support",
  "chapitres": [
   {
    "id": "ssh",
    "section": "ssh",
    "titre": "Se connecter en SSH depuis Windows",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Windows 10 (à partir de la version 1809) et Windows 11 proposent un client **OpenSSH**, un outil de connexion à distance qui chiffre tout le trafic entre le client et le serveur. C'est une fonctionnalité facultative de Windows : selon le poste, il est déjà installé ou non. Pour vérifier qu'il est là, sans rien installer :"
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "La commande affiche le numéro de version et s'arrête. (Microsoft montre aussi la vérification en PowerShell administrateur : `Get-WindowsCapability -Online | Where-Object Name -like 'OpenSSH*'`.) Pour se connecter :"
       }
      ]
     },
     {
      "k": "p3",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "À la **première connexion**, le client affiche l'empreinte (fingerprint) de la clé du serveur et demande s'il faut continuer. Répondre `yes` ajoute ce serveur à la liste des hôtes connus de ton poste ; le mot de passe est ensuite demandé, et ses caractères ne s'affichent pas pendant la saisie. Compare l'empreinte avec celle que t'indique l'équipe qui gère le serveur avant de répondre : si elle change plus tard sans raison, on prévient au lieu de forcer."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "linux-support#ssh:1",
      "type": "trou",
      "carte": 2,
      "t": "À la première connexion, le client affiche l'empreinte (fingerprint) de la clé du serveur et demande s'il faut continuer. Répondre yes ajoute ce serveur à la liste des hôtes connus de ton poste ; le mot de passe est ensuite demandé, et ses caractères ne s'affichent pas pendant la saisie. Compare l'empreinte avec celle que t'indique l'équipe qui gère le serveur avant de répondre : si elle change plus tard sans raison, on prévient au lieu de forcer.",
      "terme": "empreinte",
      "leurres": [
       "adresse IP",
       "mot de passe"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : OpenSSH for Windows overview (fonctionnalité à la demande depuis Windows 10 version 1809, pas toujours installée), Get started with OpenSSH for Windows (Windows 10 et 11, vérification, première connexion, empreinte, mot de passe masqué) ; Debian : ssh(1) (`-V` ; vérification de l'empreinte, avertissement si la clé change)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "reperer",
    "section": "reperer",
    "titre": "Se repérer",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Une fois connecté (§1), toutes les commandes de ce module se tapent **sur le serveur**, dans la fenêtre de la session SSH, et non dans PowerShell : sur ton PC Windows, elles donneraient « commande inconnue »."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Commande",
         "Ce qu'elle fait"
        ],
        "lignes": [
         [
          "`pwd`",
          "Affiche le chemin complet du répertoire courant (« où suis-je ? »)."
         ],
         [
          "`ls`, `ls -l`, `ls -a`",
          "Liste le contenu d'un répertoire ; `-l` en format long (droits, propriétaire, taille, date) ; `-a` montre aussi les fichiers cachés, dont le nom commence par un point."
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
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "linux-support#reperer:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Commande",
       "Ce qu'elle fait"
      ],
      "lignes": [
       [
        "`pwd`",
        "Affiche le chemin complet du répertoire courant (« où suis-je ? »)."
       ],
       [
        "`ls`, `ls -l`, `ls -a`",
        "Liste le contenu d'un répertoire ; `-l` en format long (droits, propriétaire, taille, date) ; `-a` montre aussi les fichiers cachés, dont le nom commence par un point."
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
      "k": "linux-support#reperer:2",
      "type": "saisie",
      "carte": 1,
      "entetes": [
       "Commande",
       "Ce qu'elle fait"
      ],
      "lignes": [
       [
        "`pwd`",
        "Affiche le chemin complet du répertoire courant (« où suis-je ? »)."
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
     }
    ],
    "source": [
     "Pages de manuel Debian (trixie) : pwd(1), ls(1), bash(1) (commande interne `cd`), cat(1), less(1) (q : quitter)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "journaux",
    "section": "journaux",
    "titre": "Lire les journaux avec journalctl",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Sur un système qui utilise systemd (c'est le cas de Debian), `journalctl` affiche les entrées du journal. Les options utiles au support :"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Option",
         "Effet"
        ],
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
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Par défaut, chacun lit son propre journal ; le **journal du système** n'est lisible que par root et par les membres de quelques groupes (`systemd-journal`, `adm`, `wheel`). Si tu ne vois rien, c'est peut-être une question de droits, pas une absence d'erreurs."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "linux-support#journaux:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Option",
       "Effet"
      ],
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
     },
     {
      "k": "linux-support#journaux:2",
      "type": "saisie",
      "carte": 0,
      "entetes": [
       "Option",
       "Effet"
      ],
      "lignes": [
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
       ]
      ]
     }
    ],
    "source": [
     "Debian : journalctl(1) (options `-u`, `-b`, `-p`, `-n`, `-e`, `-f` ; accès au journal du système) ; systemd (système d'initialisation par défaut depuis Debian 8) ; openssh-server (unité `ssh.service`)."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "services",
    "section": "services",
    "titre": "L'état d'un service",
    "cartes": [
     {
      "k": "p1+l1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "`systemctl status nom.service` affiche l'état d'exécution d'un service, suivi de ses dernières lignes de journal. Les lignes à lire :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Loaded** : le service est connu, et s'il démarre avec le système (`enabled`) ;",
         "**Active** : `active (running)` depuis telle date, ou un état d'arrêt ou d'échec ;",
         "les **dernières lignes du journal**, souvent l'explication d'une panne."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "Démarrer, arrêter ou redémarrer un service (`systemctl start`, `stop`, `restart`) change l'état du serveur pour tous ses utilisateurs : au service desk, on lit l'état et on transmet aux experts."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "linux-support#services:1",
      "type": "trou",
      "carte": 0,
      "t": "Loaded : le service est connu, et s'il démarre avec le système (enabled) ;",
      "terme": "Loaded",
      "leurres": [
       "Active",
       "Running"
      ]
     },
     {
      "k": "linux-support#services:2",
      "type": "trou",
      "carte": 1,
      "t": "Démarrer, arrêter ou redémarrer un service (systemctl start, stop, restart) change l'état du serveur pour tous ses utilisateurs : au service desk, on lit l'état et on transmet aux experts.",
      "terme": "pour tous",
      "leurres": [
       "pour toi seul",
       "pour une minute"
      ]
     }
    ],
    "source": [
     "Debian : systemctl(1) (commande `status` et exemple de sortie : Loaded, Active, journal)."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "disque-reseau",
    "section": "disque-reseau",
    "titre": "Espace disque et réseau",
    "cartes": [
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "`df -h` : l'espace utilisé et libre de chaque système de fichiers, en tailles lisibles (puissances de 1024 : `1023M`, `4,0G`). Un système de fichiers plein explique bien des pannes.",
         "`ip a` (abréviation de `ip address`) : les interfaces réseau et leurs adresses IP.",
         "`ping -c 4 serveur.example.org` : envoie quatre demandes d'écho ICMP puis s'arrête. Sans `-c`, `ping` continue jusqu'à Ctrl+C (sous Windows, il s'arrête seul après quatre)."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "linux-support#disque-reseau:1",
      "type": "trou",
      "carte": 0,
      "t": "df -h : l'espace utilisé et libre de chaque système de fichiers, en tailles lisibles (puissances de 1024 : 1023M, 4,0G). Un système de fichiers plein explique bien des pannes.",
      "terme": "df -h",
      "leurres": [
       "ip a",
       "ls -l"
      ]
     },
     {
      "k": "linux-support#disque-reseau:2",
      "type": "trou",
      "carte": 0,
      "t": "ip a (abréviation de ip address) : les interfaces réseau et leurs adresses IP.",
      "terme": "interfaces réseau",
      "leurres": [
       "fichiers ouverts",
       "utilisateurs connectés"
      ]
     }
    ],
    "source": [
     "Debian : df(1) (`-h`), ip(8) (objet `address`, abrégé `a`), ping(8) (`-c`) ; Microsoft Learn : ping (quatre demandes par défaut sous Windows)."
    ],
    "umons": [],
    "n": 5
   },
   {
    "id": "droits",
    "section": "droits",
    "titre": "Les droits et sudo",
    "cartes": [
     {
      "k": "p1+l1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "En format long, `ls -l` commence chaque ligne par dix caractères, par exemple `-rw-r-----` (un onzième caractère, comme `+`, peut suivre quand le fichier a une autre méthode de contrôle d'accès) :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "le **premier** donne le type : `-` fichier ordinaire, `d` répertoire, `l` lien symbolique ;",
         "puis trois groupes de trois : droits du **propriétaire** (u), du **groupe** du fichier (g), des **autres** (o) ;",
         "dans chaque groupe : `r` lecture, `w` écriture, `x` exécution (ou, pour un répertoire, droit de le traverser), `-` si le droit manque."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Dans l'exemple, le propriétaire lit et écrit, le groupe lit, les autres n'ont rien : un utilisateur qui « n'arrive pas à ouvrir le fichier » n'est peut-être simplement ni le propriétaire ni dans le groupe."
       }
      ]
     },
     {
      "k": "p3",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "`sudo` permet à un utilisateur autorisé d'exécuter une commande en tant que superutilisateur (root) ou autre utilisateur, selon la politique de sécurité du serveur. Avec `sudo`, une erreur touche tout le système : on ne l'utilise jamais sans procédure ni demande explicite d'un expert."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "linux-support#droits:1",
      "type": "trou",
      "carte": 0,
      "t": "puis trois groupes de trois : droits du propriétaire (u), du groupe du fichier (g), des autres (o) ;",
      "terme": "propriétaire",
      "leurres": [
       "serveur",
       "administrateur"
      ]
     },
     {
      "k": "linux-support#droits:2",
      "type": "trou",
      "carte": 2,
      "t": "sudo permet à un utilisateur autorisé d'exécuter une commande en tant que superutilisateur (root) ou autre utilisateur, selon la politique de sécurité du serveur. Avec sudo, une erreur touche tout le système : on ne l'utilise jamais sans procédure ni demande explicite d'un expert.",
      "terme": "sudo",
      "leurres": [
       "ssh",
       "less"
      ]
     }
    ],
    "source": [
     "POSIX (The Open Group) : ls (type de fichier et trois classes de droits en format long) ; Debian : chmod(1) (propriétaire u, groupe g, autres o ; `r`, `w`, `x`), sudo(8)."
    ],
    "umons": [],
    "n": 6
   }
  ]
 },
 {
  "id": "imprimantes-peripheriques",
  "page": "modules/imprimantes-peripheriques.html",
  "titre": "Imprimantes et périphériques",
  "quiz": "module-imprimantes-peripheriques",
  "chapitres": [
   {
    "id": "methode-impression",
    "section": "methode-impression",
    "titre": "L'imprimante, dans l'ordre",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "**D'abord, une question** : « vos collègues impriment-ils sur cette imprimante ? » Une seule personne touchée : tu suis les étapes ci-dessous sur son poste. Plusieurs : tu regardes l'imprimante elle-même (écran, papier, voyants) et tu escalades (encadré ci-dessous et cas 2)."
       }
      ]
     },
     {
      "k": "p2+o1",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Microsoft propose ensuite l'utilitaire automatique de l'application Obtenir de l'aide (`aka.ms/PrinterConnection`), puis cet ordre de vérifications :"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Redémarrer l'imprimante** : éteindre, débrancher, attendre 30 secondes, rebrancher, rallumer.",
         "**La connexion** : câble USB bien branché ; ou, en sans-fil, option sans fil activée, test de connectivité de l'imprimante, même réseau que le PC.",
         "**Supprimer puis réinstaller l'imprimante** : Paramètres → Bluetooth et appareils → Imprimantes et scanners (Windows 11) ; Paramètres → Appareils → Imprimantes et scanners (Windows 10).",
         "**Installer le dernier pilote** de l'imprimante.",
         "**Vider et redémarrer le spouleur** (jour 5) : arrêter le service, vider `%WINDIR%\\system32\\spool\\PRINTERS`, remettre le service en démarrage automatique.",
         "**Remettre l'imprimante « en ligne »** si Windows l'affiche hors ligne."
        ]
       }
      ]
     },
     {
      "k": "p3",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "Si l'état indique une **erreur**, regarde d'abord l'imprimante elle-même : papier, encre ou toner, capot ouvert, bourrage."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "Sur une imprimante partagée par un serveur d'impression, les étapes 3 à 5 se font sur ton poste seulement : on ne touche pas au serveur, et si plusieurs personnes sont touchées, on escalade (jour 5)."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "imprimantes-peripheriques#methode-impression:1",
      "type": "ordre",
      "carte": 1,
      "items": [
       "**Redémarrer l'imprimante** : éteindre, débrancher, attendre 30 secondes, rebrancher, rallumer.",
       "**La connexion** : câble USB bien branché ; ou, en sans-fil, option sans fil activée, test de connectivité de l'imprimante, même réseau que le PC.",
       "**Supprimer puis réinstaller l'imprimante** : Paramètres → Bluetooth et appareils → Imprimantes et scanners (Windows 11) ; Paramètres → Appareils → Imprimantes et scanners (Windows 10).",
       "**Installer le dernier pilote** de l'imprimante.",
       "**Vider et redémarrer le spouleur** (jour 5) : arrêter le service, vider `%WINDIR%\\system32\\spool\\PRINTERS`, remettre le service en démarrage automatique.",
       "**Remettre l'imprimante « en ligne »** si Windows l'affiche hors ligne."
      ]
     },
     {
      "k": "imprimantes-peripheriques#methode-impression:2",
      "type": "trou",
      "carte": 1,
      "t": "Redémarrer l'imprimante : éteindre, débrancher, attendre 30 secondes, rebrancher, rallumer.",
      "terme": "30 secondes",
      "leurres": [
       "5 minutes",
       "une heure"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Fix printer connection and printing problems in Windows."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "pilotes",
    "section": "pilotes",
    "titre": "Pilotes et règle Point and Print",
    "cartes": [
     {
      "k": "p1+l1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Depuis les mises à jour Windows du 10 août 2021 (faille CVE-2021-34481), installer ou mettre à jour un pilote d'imprimante par **Point and Print** (depuis un serveur d'impression) demande par défaut des **droits d'administrateur**. Un utilisateur standard qui ajoute une imprimante réseau voit donc une demande d'identifiants d'administrateur."
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Les solutions prévues par Microsoft : un administrateur fournit ses identifiants, ou les pilotes sont déjà inclus dans l'image du poste, ou l'organisation change le réglage (valeur `RestrictDriverInstallationToAdministrators`, que l'on peut aussi définir par stratégie de groupe).",
         "Au service desk, tu ne donnes jamais d'identifiants d'administrateur à un utilisateur et tu ne changes pas ce réglage toi-même : c'est une mesure de sécurité, la procédure de la DSI décide."
        ]
       }
      ]
     },
     {
      "k": "l2",
      "parts": [
       {
        "k": "l2",
        "genre": "liste",
        "items": [
         "En temps normal, Windows Update installe les pilotes, y compris ceux des imprimantes : Microsoft le présente comme la meilleure voie.",
         "**Gestionnaire de périphériques** → clic droit sur le périphérique → Mettre à jour le pilote → recherche automatique. Pour un pilote téléchargé chez le fabricant : Parcourir mon ordinateur.",
         "**Revenir au pilote précédent** : Propriétés du périphérique → onglet Pilote → Restaurer le pilote (Roll Back Driver), droits d'administrateur requis. Microsoft note que si le souci est apparu après une mise à jour, réinstaller le pilote précédent le règle souvent.",
         "On évite les sites tiers de pilotes : fabricant ou Windows Update seulement."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "imprimantes-peripheriques#pilotes:1",
      "type": "trou",
      "carte": 1,
      "t": "On évite les sites tiers de pilotes : fabricant ou Windows Update seulement.",
      "terme": "sites tiers",
      "leurres": [
       "sites du fabricant",
       "mises à jour Windows"
      ]
     },
     {
      "k": "imprimantes-peripheriques#pilotes:2",
      "type": "trou",
      "carte": 1,
      "t": "Revenir au pilote précédent : Propriétés du périphérique → onglet Pilote → Restaurer le pilote (Roll Back Driver), droits d'administrateur requis. Microsoft note que si le souci est apparu après une mise à jour, réinstaller le pilote précédent le règle souvent.",
      "terme": "Restaurer le pilote",
      "leurres": [
       "Désinstaller l'appareil",
       "Analyser les modifications"
      ]
     }
    ],
    "source": [
     "Microsoft Support : KB5005652, Point and Print ; Update drivers through Device Manager in Windows."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "commandes",
    "section": "commandes",
    "titre": "En ligne de commande",
    "cartes": [
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "`Get-Printer` (PowerShell) liste les imprimantes installées, sans droits d'administrateur ; avec `-ComputerName`, celles d'un autre ordinateur, par exemple un serveur d'impression.",
         "`printui.dll,PrintUIEntry` (à taper dans l'invite de commandes `cmd`) automatise la configuration des imprimantes : `/in` connecte une imprimante réseau, `/n` donne son nom, `/y` la met par défaut, `/dl` supprime une imprimante locale, `/p` affiche ses propriétés. Attention, `PrintUIEntry` respecte les majuscules."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "imprimantes-peripheriques#commandes:1",
      "type": "trou",
      "carte": 0,
      "t": "Get-Printer (PowerShell) liste les imprimantes installées, sans droits d'administrateur ; avec -ComputerName, celles d'un autre ordinateur, par exemple un serveur d'impression.",
      "terme": "Get-Printer",
      "leurres": [
       "Get-Service",
       "Get-WinEvent"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Get-Printer ; rundll32 printui.dll,PrintUIEntry."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "camera",
    "section": "camera",
    "titre": "La caméra refusée",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Trois niveaux d'autorisation, dans **Paramètres → Confidentialité et sécurité → Caméra** (Windows 11 ; sous Windows 10 : Paramètres → Confidentialité → Caméra) :"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Réglage",
         "Effet"
        ],
        "lignes": [
         [
          "Accès à la caméra (l'appareil)",
          "Autorise ou non les applications à utiliser la caméra sur ce poste. **Grisé** : seul un administrateur du poste peut le changer."
         ],
         [
          "Autoriser les applications à accéder à la caméra",
          "Pour les applications du Microsoft Store, puis application par application."
         ],
         [
          "Autoriser les applications de bureau à accéder à la caméra",
          "Pour **toutes** les applications de bureau à la fois (Teams, Edge…), sans réglage individuel."
         ]
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Avant les réglages, trois vérifications rapides que donne Microsoft : un **cache ou un interrupteur** de caméra sur le portable (certains coupent la caméra au point que Windows ne la voit plus) ; une **autre application** qui utilise déjà la caméra (la fermer) ; pour une caméra externe, le **câble USB** bien branché."
       }
      ]
     },
     {
      "k": "p3",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "Windows Hello (connexion par visage) fonctionne même si l'accès à la caméra est coupé : « Windows Hello marche, mais pas Teams » fait donc d'abord penser à ces réglages. C'est une hypothèse, pas une preuve : Windows Hello et Teams peuvent passer par des voies, voire des caméras, différentes. Vérifie aussi la caméra choisie dans les paramètres de Teams, l'autorisation du site si Teams est ouvert dans le navigateur, et teste l'application Caméra de Windows."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "imprimantes-peripheriques#camera:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Réglage",
       "Effet"
      ],
      "lignes": [
       [
        "Accès à la caméra (l'appareil)",
        "Autorise ou non les applications à utiliser la caméra sur ce poste. **Grisé** : seul un administrateur du poste peut le changer."
       ],
       [
        "Autoriser les applications à accéder à la caméra",
        "Pour les applications du Microsoft Store, puis application par application."
       ],
       [
        "Autoriser les applications de bureau à accéder à la caméra",
        "Pour **toutes** les applications de bureau à la fois (Teams, Edge…), sans réglage individuel."
       ]
      ]
     },
     {
      "k": "imprimantes-peripheriques#camera:2",
      "type": "trou",
      "carte": 2,
      "t": "Windows Hello (connexion par visage) fonctionne même si l'accès à la caméra est coupé : « Windows Hello marche, mais pas Teams » fait donc d'abord penser à ces réglages. C'est une hypothèse, pas une preuve : Windows Hello et Teams peuvent passer par des voies, voire des caméras, différentes. Vérifie aussi la caméra choisie dans les paramètres de Teams, l'autorisation du site si Teams est ouvert dans le navigateur, et teste l'application Caméra de Windows.",
      "terme": "Windows Hello",
      "leurres": [
       "Teams",
       "Assistance rapide"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Manage app permissions for a camera in Windows ; Camera doesn't work in Windows (autres vérifications)."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "bluetooth",
    "section": "bluetooth",
    "titre": "Appairer un périphérique Bluetooth",
    "cartes": [
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Le PC doit avoir le Bluetooth (sinon, un adaptateur USB) et il doit être activé (Paramètres → Bluetooth et appareils).",
         "Avec Swift Pair, une notification propose de se connecter quand l'appareil est proche et en mode appairage.",
         "Appareil absent de la liste : le réglage de découverte des appareils Bluetooth peut devoir passer en mode Avancé.",
         "Une imprimante ou un scanner Bluetooth s'ajoute par Imprimantes et scanners → Ajouter un appareil."
        ]
       }
      ]
     },
     {
      "k": "o1",
      "parts": [
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "Allume le périphérique et mets-le en mode appairage (voir sa notice).",
         "Clique sur l'icône Réseau, Son ou Batterie près de l'heure, puis sur la flèche Gérer les appareils Bluetooth de la vignette Bluetooth.",
         "Choisis l'appareil sous Nouveaux appareils, suis les instructions, puis Terminé."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "imprimantes-peripheriques#bluetooth:1",
      "type": "ordre",
      "carte": 1,
      "items": [
       "Allume le périphérique et mets-le en mode appairage (voir sa notice).",
       "Clique sur l'icône Réseau, Son ou Batterie près de l'heure, puis sur la flèche Gérer les appareils Bluetooth de la vignette Bluetooth.",
       "Choisis l'appareil sous Nouveaux appareils, suis les instructions, puis Terminé."
      ]
     },
     {
      "k": "imprimantes-peripheriques#bluetooth:2",
      "type": "trou",
      "carte": 0,
      "t": "Appareil absent de la liste : le réglage de découverte des appareils Bluetooth peut devoir passer en mode Avancé.",
      "terme": "mode Avancé",
      "leurres": [
       "mode Avion",
       "mode sans échec"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Pair a Bluetooth device in Windows. Les libellés français de l'interface peuvent différer légèrement de ceux traduits ici."
    ],
    "umons": [],
    "n": 5
   }
  ]
 },
 {
  "id": "sous-reseaux",
  "page": "modules/sous-reseaux.html",
  "titre": "Sous-réseaux et plan d'adressage",
  "quiz": "module-sous-reseaux",
  "chapitres": [
   {
    "id": "masque",
    "section": "masque",
    "titre": "Adresse, masque et préfixe",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Une adresse IPv4 est un nombre de 32 bits, écrit en quatre octets décimaux. Exemple de Microsoft : `192.168.123.132` s'écrit en binaire `11000000.10101000.01111011.10000100`. Le **masque** sépare la partie **réseau** de la partie **hôte** : avec `255.255.255.0` (24 bits à 1, puis 8 bits à 0), le réseau est `192.168.123.0` et l'hôte `0.0.0.132`."
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Notation par préfixe** (CIDR) : l'adresse, une barre oblique, puis le nombre de bits du réseau, de 0 à 32. `255.255.255.0` = `/24` ; `255.255.0.0` = `/16`.",
         "Les bits à 1 d'un masque sont toujours **contigus**, à gauche : `255.255.255.192` existe, `255.255.0.255` non.",
         "Les anciennes **classes** A, B, C (masques par défaut /8, /16, /24 selon le premier octet) ont été abandonnées au profit des préfixes : un réseau en 10.x peut très bien être un /24. Ne déduis jamais le masque du premier octet."
        ]
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Préfixe",
         "Masque",
         "Pas (dans l'octet coupé)",
         "Adresses du bloc",
         "Hôtes utilisables"
        ],
        "lignes": [
         [
          "/20",
          "255.255.240.0",
          "16 dans le 3e octet",
          "4 096",
          "4 094"
         ],
         [
          "/22",
          "255.255.252.0",
          "4 dans le 3e octet",
          "1 024",
          "1 022"
         ],
         [
          "/23",
          "255.255.254.0",
          "2 dans le 3e octet",
          "512",
          "510"
         ],
         [
          "/24",
          "255.255.255.0",
          "1 dans le 3e octet",
          "256",
          "254"
         ],
         [
          "/25",
          "255.255.255.128",
          "128 dans le 4e octet",
          "128",
          "126"
         ],
         [
          "/26",
          "255.255.255.192",
          "64 dans le 4e octet",
          "64",
          "62"
         ],
         [
          "/27",
          "255.255.255.224",
          "32 dans le 4e octet",
          "32",
          "30"
         ],
         [
          "/28",
          "255.255.255.240",
          "16 dans le 4e octet",
          "16",
          "14"
         ],
         [
          "/29",
          "255.255.255.248",
          "8 dans le 4e octet",
          "8",
          "6"
         ],
         [
          "/30",
          "255.255.255.252",
          "4 dans le 4e octet",
          "4",
          "2"
         ]
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Pourquoi « − 2 » ? Dans chaque réseau, l'adresse dont la partie hôte est tout à 0 désigne le **réseau**, et celle dont la partie hôte est tout à 1 la **diffusion** : ni l'une ni l'autre ne s'attribue à une machine. Exception : sur une liaison point à point, un **/31** est permis et ses deux adresses servent d'adresses d'hôtes."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "sous-reseaux#masque:1",
      "type": "ligne",
      "carte": 2,
      "entetes": [
       "Préfixe",
       "Masque"
      ],
      "lignes": [
       [
        "/24",
        "255.255.255.0"
       ],
       [
        "/25",
        "255.255.255.128"
       ],
       [
        "/26",
        "255.255.255.192"
       ],
       [
        "/27",
        "255.255.255.224"
       ],
       [
        "/28",
        "255.255.255.240"
       ]
      ]
     },
     {
      "k": "sous-reseaux#masque:2",
      "type": "paires",
      "carte": 2,
      "entetes": [
       "Préfixe",
       "Hôtes utilisables"
      ],
      "lignes": [
       [
        "/25",
        "126"
       ],
       [
        "/26",
        "62"
       ],
       [
        "/27",
        "30"
       ],
       [
        "/28",
        "14"
       ]
      ]
     },
     {
      "k": "sous-reseaux#masque:3",
      "type": "saisie",
      "carte": 2,
      "entetes": [
       "Masque",
       "Préfixe"
      ],
      "lignes": [
       [
        "255.255.255.0",
        "/24"
       ],
       [
        "255.255.255.192",
        "/26"
       ],
       [
        "255.255.255.224",
        "/27"
       ]
      ]
     }
    ],
    "source": [
     "Microsoft Learn : TCP/IP addressing and subnetting (adresse, masque, classes, adresses réservées) ; IETF : RFC 4632 (notation par préfixe, abandon des classes, masques contigus), RFC 3021 (préfixes /31 sur les liaisons point à point). Le tableau découle de ces règles : nombre d'adresses du bloc = 2 puissance le nombre de bits d'hôte (octets de droite compris) ; le **pas** est l'écart entre deux réseaux dans l'octet où le masque est coupé (256 moins la valeur du masque dans cet octet)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "local-distant",
    "section": "local-distant",
    "titre": "Local ou distant",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Cas simple, celui de la plupart des postes : une seule carte réseau, et la route par défaut comme seul chemin vers l'extérieur. Avant d'envoyer un paquet, le poste compare, avec son masque, l'adresse de destination et sa propre adresse. Si elles tombent dans le même réseau, il envoie directement sur le réseau local ; sinon, il envoie à sa **passerelle par défaut**."
       }
      ]
     },
     {
      "k": "p3+l1",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "L'exemple de Microsoft : les postes `192.168.123.71` et `192.168.123.133`."
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Avec `255.255.255.0` : tous deux dans `192.168.123.0`, ils se parlent directement.",
         "Avec `255.255.255.192` : le premier est dans `192.168.123.64`, le second dans `192.168.123.128` : chacun passe par sa passerelle pour joindre l'autre."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "Le même couple d'adresses peut être « local » ou « distant » selon le masque. Une erreur de masque change donc qui le poste croit pouvoir joindre directement."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Hors de ce cas simple (plusieurs cartes, VPN, routes ajoutées), une route plus précise passe avant la route par défaut : `route print` affiche la table de routage du poste."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "sous-reseaux#local-distant:1",
      "type": "trou",
      "carte": 2,
      "t": "Le même couple d'adresses peut être « local » ou « distant » selon le masque. Une erreur de masque change donc qui le poste croit pouvoir joindre directement.",
      "terme": "masque",
      "leurres": [
       "câble",
       "nom du poste"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : TCP/IP addressing and subnetting, route ; IETF : RFC 1122 (choix entre remise directe et passerelle), RFC 4632 (la route la plus précise l'emporte)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "calcul",
    "section": "calcul",
    "titre": "Calculer quand le masque coupe le 3e octet",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "La méthode du pas marche pour tout masque coupé à l'intérieur d'un octet : on repère l'**octet où le masque n'est ni 255 ni 0**, on calcule le pas (256 moins la valeur du masque dans cet octet), et on cherche dans cet octet le multiple du pas juste inférieur ou égal. Les octets de droite valent 0 pour le réseau et 255 pour la diffusion."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Pour /8, /16 et /24, aucun octet n'est coupé : on recopie les octets à 255 du masque, puis on met les autres à 0 (réseau) ou à 255 (diffusion). Un **/31** n'a pas d'adresse de réseau ni de diffusion : ses deux adresses sont des hôtes (liaison point à point) ; un **/32** désigne une seule adresse."
       }
      ]
     },
     {
      "k": "p3+l1",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "Exemple : `172.16.5.200/20`. Masque `255.255.240.0` : l'octet coupé est le 3e (240), pas de 256 − 240 = 16. Les réseaux commencent à 0, 16, 32… dans le 3e octet ; 5 tombe dans 0–15."
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "réseau : `172.16.0.0` ; diffusion : 0 + 16 − 1 = 15 dans le 3e octet, 255 dans le 4e, soit `172.16.15.255` ;",
         "hôtes : `172.16.0.1` à `172.16.15.254`, soit 2^12 − 2 = 4 094."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "astuce",
        "t": "En cas de doute, refais le calcul en binaire sur l'octet concerné seulement : les octets à 255 se recopient, ceux à 0 deviennent 0. Le calcul mental vient avec l'entraînement : fais les exercices sans calculatrice."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "sous-reseaux#calcul:1",
      "type": "trou",
      "carte": 0,
      "t": "La méthode du pas marche pour tout masque coupé à l'intérieur d'un octet : on repère l'octet où le masque n'est ni 255 ni 0, on calcule le pas (256 moins la valeur du masque dans cet octet), et on cherche dans cet octet le multiple du pas juste inférieur ou égal. Les octets de droite valent 0 pour le réseau et 255 pour la diffusion.",
      "terme": "ni 255 ni 0",
      "leurres": [
       "égal à 255",
       "égal à 0"
      ]
     }
    ],
    "source": [
     "IETF : RFC 4632 (préfixes et masques), RFC 3021 (/31) ; Microsoft Learn : TCP/IP addressing and subnetting (réseau et diffusion). La méthode du pas est une méthode de calcul ; les exemples de cette page ont été vérifiés par script."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "plan-adressage",
    "section": "plan-adressage",
    "titre": "Découper un réseau",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "L'exemple de Microsoft : un réseau `192.168.123.0/24` à répartir en trois réseaux de 50 hôtes. Le masque `255.255.255.192` (/26) donne quatre sous-réseaux de 62 hôtes : `.0`, `.64`, `.128` et `.192`, avec les plages `.1–.62`, `.65–.126`, `.129–.190` et `.193–.254`."
       }
      ]
     },
     {
      "k": "p2+o1",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Quand les besoins diffèrent, on choisit pour chacun le plus petit bloc suffisant, en commençant par le plus grand besoin (pour que chaque bloc commence sur un multiple de sa taille) :"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "lister les besoins en hôtes, du plus grand au plus petit ;",
         "pour chacun, prendre le plus petit préfixe dont le nombre d'hôtes utilisables suffit ;",
         "placer les blocs à la suite, sans chevauchement, et garder de la marge pour la croissance."
        ]
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Plage",
         "Usage"
        ],
        "lignes": [
         [
          "`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`",
          "Adresses privées : à utiliser pour un réseau interne ; elles ne sont pas routées sur Internet."
         ],
         [
          "`169.254.0.0/16`",
          "Lien local (APIPA) ; les 256 premières et 256 dernières adresses sont réservées, une adresse automatique est donc tirée entre `169.254.1.0` et `169.254.254.255`."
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
      ]
     }
    ],
    "exercices": [
     {
      "k": "sous-reseaux#plan-adressage:1",
      "type": "ordre",
      "carte": 1,
      "items": [
       "lister les besoins en hôtes, du plus grand au plus petit ;",
       "pour chacun, prendre le plus petit préfixe dont le nombre d'hôtes utilisables suffit ;",
       "placer les blocs à la suite, sans chevauchement, et garder de la marge pour la croissance."
      ]
     },
     {
      "k": "sous-reseaux#plan-adressage:2",
      "type": "paires",
      "carte": 2,
      "entetes": [
       "Plage",
       "Usage"
      ],
      "lignes": [
       [
        "`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`",
        "Adresses privées : à utiliser pour un réseau interne ; elles ne sont pas routées sur Internet."
       ],
       [
        "`169.254.0.0/16`",
        "Lien local (APIPA) ; les 256 premières et 256 dernières adresses sont réservées, une adresse automatique est donc tirée entre `169.254.1.0` et `169.254.254.255`."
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
    "source": [
     "Microsoft Learn : TCP/IP addressing and subnetting (exemple de découpage) ; IETF : RFC 1918 (adresses privées), RFC 3927 (lien local), RFC 6890 (registre des plages spéciales). La méthode de découpage « du plus grand au plus petit » est une méthode de calcul, pas une norme."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "depanner",
    "section": "depanner",
    "titre": "Dépanner un mauvais réglage",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Au service desk : compare le masque et la passerelle du poste avec ceux d'un poste voisin qui fonctionne (`ipconfig /all`). Une configuration distribuée par DHCP qui serait fausse pour tout un bâtiment se signale à l'équipe réseau, on ne la corrige pas poste par poste."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Erreur",
         "Symptôme décrit par Microsoft"
        ],
        "lignes": [
         [
          "**Masque** incorrect",
          "Le poste joint le réseau local et la plupart des réseaux distants, mais échoue vers certains réseaux « voisins », qu'il croit à tort locaux."
         ],
         [
          "**Adresse** incorrecte",
          "Des machines sur le même segment mais dans des sous-réseaux IP différents ne se joignent pas directement. Sans routeur prévu entre ces sous-réseaux (comme dans le labo ci-dessous), on met donc toutes les machines du segment dans le même sous-réseau ; avec un routage adapté, plusieurs sous-réseaux peuvent cohabiter sur un segment."
         ],
         [
          "**Passerelle** incorrecte",
          "Tout marche en local, mais pas vers certains ou tous les réseaux distants. Cas typique : plusieurs routeurs sur le segment, et le poste pointe vers le mauvais."
         ]
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "sous-reseaux#depanner:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Erreur",
       "Symptôme décrit par Microsoft"
      ],
      "lignes": [
       [
        "**Masque** incorrect",
        "Le poste joint le réseau local et la plupart des réseaux distants, mais échoue vers certains réseaux « voisins », qu'il croit à tort locaux."
       ],
       [
        "**Adresse** incorrecte",
        "Des machines sur le même segment mais dans des sous-réseaux IP différents ne se joignent pas directement. Sans routeur prévu entre ces sous-réseaux (comme dans le labo ci-dessous), on met donc toutes les machines du segment dans le même sous-réseau ; avec un routage adapté, plusieurs sous-réseaux peuvent cohabiter sur un segment."
       ],
       [
        "**Passerelle** incorrecte",
        "Tout marche en local, mais pas vers certains ou tous les réseaux distants. Cas typique : plusieurs routeurs sur le segment, et le poste pointe vers le mauvais."
       ]
      ]
     },
     {
      "k": "sous-reseaux#depanner:2",
      "type": "ligne",
      "carte": 1,
      "entetes": [
       "Erreur",
       "Symptôme décrit par Microsoft"
      ],
      "lignes": [
       [
        "**Masque** incorrect",
        "Le poste joint le réseau local et la plupart des réseaux distants, mais échoue vers certains réseaux « voisins », qu'il croit à tort locaux."
       ],
       [
        "**Adresse** incorrecte",
        "Des machines sur le même segment mais dans des sous-réseaux IP différents ne se joignent pas directement. Sans routeur prévu entre ces sous-réseaux (comme dans le labo ci-dessous), on met donc toutes les machines du segment dans le même sous-réseau ; avec un routage adapté, plusieurs sous-réseaux peuvent cohabiter sur un segment."
       ],
       [
        "**Passerelle** incorrecte",
        "Tout marche en local, mais pas vers certains ou tous les réseaux distants. Cas typique : plusieurs routeurs sur le segment, et le poste pointe vers le mauvais."
       ]
      ]
     }
    ],
    "source": [
     "Microsoft Learn : TCP/IP addressing and subnetting (section dépannage)."
    ],
    "umons": [],
    "n": 5
   }
  ]
 },
 {
  "id": "sauvegarde-restauration",
  "page": "modules/sauvegarde-restauration.html",
  "titre": "Sauvegarde et restauration",
  "quiz": "module-sauvegarde-restauration",
  "chapitres": [
   {
    "id": "emplacements",
    "section": "emplacements",
    "titre": "Retrouver où sont les données",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Demande le **chemin ou le lien exact**, le compte utilisé et l’heure du dernier état correct. Vérifie si l’utilisateur a ouvert un dossier local, un emplacement OneDrive ou un partage réseau. Deux dossiers appelés « Documents » peuvent renvoyer à deux emplacements différents."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Emplacement",
         "Où chercher"
        ],
        "lignes": [
         [
          "Profil local",
          "Vérifie les dossiers concernés sur le poste, y compris les Téléchargements et les fichiers enregistrés ailleurs. Si un fichier est supprimé, regarde la corbeille de Windows et cherche une copie dans la sauvegarde disponible."
         ],
         [
          "OneDrive",
          "Si la sauvegarde des dossiers est activée, Bureau, Documents ou Images peuvent se trouver dans OneDrive. Ouvre le bon compte sur le web pour voir ce qui est arrivé au serveur. Un nuage bleu signale un fichier disponible en ligne uniquement."
         ],
         [
          "Partage réseau",
          "Relève le chemin partagé, par exemple `\\\\serveur-test\\dossier`. Vérifie les versions précédentes uniquement si le serveur les expose. Si nécessaire, transmets le chemin, l’heure et le fichier demandé à l’équipe qui gère le partage."
         ]
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "sauvegarde-restauration#emplacements:1",
      "type": "ligne",
      "carte": 1,
      "entetes": [
       "Emplacement",
       "Où chercher"
      ],
      "lignes": [
       [
        "Profil local",
        "Vérifie les dossiers concernés sur le poste, y compris les Téléchargements et les fichiers enregistrés ailleurs. Si un fichier est supprimé, regarde la corbeille de Windows et cherche une copie dans la sauvegarde disponible."
       ],
       [
        "OneDrive",
        "Si la sauvegarde des dossiers est activée, Bureau, Documents ou Images peuvent se trouver dans OneDrive. Ouvre le bon compte sur le web pour voir ce qui est arrivé au serveur. Un nuage bleu signale un fichier disponible en ligne uniquement."
       ],
       [
        "Partage réseau",
        "Relève le chemin partagé, par exemple `\\\\serveur-test\\dossier`. Vérifie les versions précédentes uniquement si le serveur les expose. Si nécessaire, transmets le chemin, l’heure et le fichier demandé à l’équipe qui gère le partage."
       ]
      ]
     }
    ],
    "source": [
     "Microsoft : Dossiers sauvegardés avec OneDrive · Icônes et états de OneDrive · Versions précédentes sur un partage Windows · Récupérer des fichiers supprimés de OneDrive."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "onedrive",
    "section": "onedrive",
    "titre": "OneDrive : fichier écrasé ou supprimé",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Si l’élément se trouvait dans OneDrive, ouvre sa **Corbeille** sur le web, retrouve l’élément puis choisis **Restaurer**. Un fichier en ligne uniquement supprimé depuis le cloud peut être absent de la corbeille de Windows. Si c’est un fichier partagé par quelqu’un d’autre, identifie son emplacement et son propriétaire avant d’escalader."
       }
      ]
     },
     {
      "k": "o1",
      "parts": [
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "Dans OneDrive sur le web, sélectionne le fichier puis ouvre **Historique des versions**.",
         "Repère la version d’après l’heure et le contenu attendu. Dans un cas réel, préserve d’abord l’état courant si une modification récente doit être conservée.",
         "Dans le menu de la version voulue, choisis **Restaurer**. Elle devient la version courante. Microsoft indique que l’ancienne version courante reste dans l’historique. Rouvre le fichier et contrôle son contenu."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "La présence et la durée de conservation des versions et des éléments supprimés dépendent du compte et des paramètres. Vérifie ce qui est disponible dans le bon espace avant d’annoncer une récupération. Sur un poste avec des modifications encore en attente, préserve ces données avant de relancer une synchronisation."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "sauvegarde-restauration#onedrive:1",
      "type": "ordre",
      "carte": 1,
      "items": [
       "Dans OneDrive sur le web, sélectionne le fichier puis ouvre **Historique des versions**.",
       "Repère la version d’après l’heure et le contenu attendu. Dans un cas réel, préserve d’abord l’état courant si une modification récente doit être conservée.",
       "Dans le menu de la version voulue, choisis **Restaurer**. Elle devient la version courante. Microsoft indique que l’ancienne version courante reste dans l’historique. Rouvre le fichier et contrôle son contenu."
      ]
     },
     {
      "k": "sauvegarde-restauration#onedrive:2",
      "type": "trou",
      "carte": 0,
      "t": "Si l’élément se trouvait dans OneDrive, ouvre sa Corbeille sur le web, retrouve l’élément puis choisis Restaurer. Un fichier en ligne uniquement supprimé depuis le cloud peut être absent de la corbeille de Windows. Si c’est un fichier partagé par quelqu’un d’autre, identifie son emplacement et son propriétaire avant d’escalader.",
      "terme": "Corbeille",
      "leurres": [
       "Historique des versions",
       "Corbeille du poste"
      ]
     }
    ],
    "source": [
     "Microsoft : Restaurer une version précédente · Récupérer des fichiers supprimés de OneDrive · Icônes et états de OneDrive."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "historique-fichiers",
    "section": "historique-fichiers",
    "titre": "L'Historique des fichiers sous Windows",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Quand il est activé, l’**Historique des fichiers** enregistre des versions de fichiers et dossiers couverts sur un lecteur externe ou un emplacement réseau. Vérifie que le dossier était couvert, que la sauvegarde existait avant l’incident et que sa destination est disponible."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Dans l’Explorateur, remonte au dossier d’origine. Pour un fichier supprimé, sélectionne son **dossier parent**, puis ouvre **Restaurer les versions précédentes**. Choisis une version qui précède l’incident. Pour contrôler le contenu, développe **Ouvrir** puis choisis **Ouvrir dans l’historique des fichiers**. Pour préserver l’état actuel, développe **Restaurer** et choisis **Restaurer sur…** : **Restaurer** seul remplace définitivement la version actuelle. Si l’interface du poste affiche un autre libellé, c’est à vérifier sur place."
       }
      ]
     },
     {
      "k": "p3",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "Si le fichier était sur un partage, sa liste de versions dépend du serveur et de la configuration du partage. Transmets au responsable de la sauvegarde si la version recherchée n’est pas exposée."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "sauvegarde-restauration#historique-fichiers:1",
      "type": "trou",
      "carte": 1,
      "t": "Dans l’Explorateur, remonte au dossier d’origine. Pour un fichier supprimé, sélectionne son dossier parent, puis ouvre Restaurer les versions précédentes. Choisis une version qui précède l’incident. Pour contrôler le contenu, développe Ouvrir puis choisis Ouvrir dans l’historique des fichiers. Pour préserver l’état actuel, développe Restaurer et choisis Restaurer sur… : Restaurer seul remplace définitivement la version actuelle. Si l’interface du poste affiche un autre libellé, c’est à vérifier sur place.",
      "terme": "dossier parent",
      "leurres": [
       "disque système",
       "dossier Téléchargements"
      ]
     }
    ],
    "source": [
     "Microsoft : Historique des fichiers de Windows · Versions précédentes sur un partage Windows."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "avant-intervention",
    "section": "avant-intervention",
    "titre": "Sauvegarder avant d'intervenir",
    "cartes": [
     {
      "k": "o1",
      "parts": [
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Quoi ?** Avec l’utilisateur, recense les fichiers nécessaires et les données locales que l’opération peut toucher : dossiers de travail, fichiers en attente de synchronisation, données d’une application ou archives locales.",
         "**Où ?** Choisis un emplacement approuvé et distinct de ce qui va être modifié. Note le périmètre, la destination et l’heure dans le ticket, en respectant les règles d’accès.",
         "**Comment vérifier ?** Contrôle que les données attendues figurent dans la copie. Restaure un échantillon dans un emplacement autorisé, vérifie qu’il s’ouvre et que son contenu correspond. Escalade si une donnée indispensable reste sans copie récupérable."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "astuce",
        "t": "Comme repère de stratégie, Microsoft documente la stratégie **3-2-1-1-0** : trois copies au total (la production et au moins deux sauvegardes), des sauvegardes réparties sur deux types de stockage, au moins une sauvegarde hors site, au moins une isolée ou immuable, et zéro erreur de restauration grâce à des tests réguliers. En support, vérifie surtout quel point de restauration est récupérable et qui peut l’utiliser."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "sauvegarde-restauration#avant-intervention:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "**Quoi ?** Avec l’utilisateur, recense les fichiers nécessaires et les données locales que l’opération peut toucher : dossiers de travail, fichiers en attente de synchronisation, données d’une application ou archives locales.",
       "**Où ?** Choisis un emplacement approuvé et distinct de ce qui va être modifié. Note le périmètre, la destination et l’heure dans le ticket, en respectant les règles d’accès.",
       "**Comment vérifier ?** Contrôle que les données attendues figurent dans la copie. Restaure un échantillon dans un emplacement autorisé, vérifie qu’il s’ouvre et que son contenu correspond. Escalade si une donnée indispensable reste sans copie récupérable."
      ]
     },
     {
      "k": "sauvegarde-restauration#avant-intervention:2",
      "type": "trou",
      "carte": 1,
      "t": "Comme repère de stratégie, Microsoft documente la stratégie 3-2-1-1-0 : trois copies au total (la production et au moins deux sauvegardes), des sauvegardes réparties sur deux types de stockage, au moins une sauvegarde hors site, au moins une isolée ou immuable, et zéro erreur de restauration grâce à des tests réguliers. En support, vérifie surtout quel point de restauration est récupérable et qui peut l’utiliser.",
      "terme": "3-2-1-1-0",
      "leurres": [
       "1-1-1",
       "2-2-2-0"
      ]
     }
    ],
    "source": [
     "Microsoft : Dossiers sauvegardés avec OneDrive · Stratégie Azure Backup et vérification d’une restauration."
    ],
    "umons": [],
    "n": 4
   }
  ]
 },
 {
  "id": "securite-poste",
  "page": "modules/securite-poste.html",
  "titre": "Sécurité du poste",
  "quiz": "module-securite-poste",
  "chapitres": [
   {
    "id": "hameconnage",
    "section": "hameconnage",
    "titre": "Reconnaître un hameçonnage",
    "cartes": [
     {
      "k": "p1+l1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un message d'hameçonnage (phishing) cherche à faire cliquer, saisir un mot de passe ou ouvrir une pièce jointe. Microsoft liste des signes qui doivent alerter :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "un **lien** dont l'adresse réelle ne correspond pas au texte affiché, ou qui mène vers un site sans rapport avec l'expéditeur (survole le lien sans cliquer) ;",
         "une **demande d'informations personnelles** ou financières : les communications officielles n'en demandent généralement pas par courriel ;",
         "une **adresse d'expéditeur** presque juste (chiffres ajoutés, lettres changées), ou qui ne correspond pas à la signature ;",
         "un message **inattendu**, venant de quelqu'un avec qui on échange rarement ;",
         "une demande d'**activer des macros**, de modifier des réglages de sécurité ou d'installer une application ;",
         "des **fautes**, de nombreux destinataires pris au hasard, une formule d'appel qui ne te nomme pas correctement ;",
         "une page de connexion **presque familière** (logo ancien, faute, informations demandées en plus)."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Le bon réflexe, en cas de doute : **vérifier par un canal connu** (le numéro habituel, pas celui du message) et **signaler**. Microsoft demande aux organisations d'apprendre aux employés à signaler la menace tout de suite à l'équipe de sécurité. Au service desk, si l'utilisateur a déjà cliqué ou saisi son mot de passe, ce n'est plus un simple message douteux : c'est un incident de sécurité (§4)."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "Ne transfère pas le message suspect à tes collègues « pour avis » et ne clique pas sur le lien pour « voir » : suis le canal de signalement de la DSI."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "securite-poste#hameconnage:1",
      "type": "trou",
      "carte": 1,
      "t": "Le bon réflexe, en cas de doute : vérifier par un canal connu (le numéro habituel, pas celui du message) et signaler. Microsoft demande aux organisations d'apprendre aux employés à signaler la menace tout de suite à l'équipe de sécurité. Au service desk, si l'utilisateur a déjà cliqué ou saisi son mot de passe, ce n'est plus un simple message douteux : c'est un incident de sécurité (§4).",
      "terme": "vérifier par un canal connu",
      "leurres": [
       "répondre au message",
       "cliquer pour vérifier"
      ]
     },
     {
      "k": "securite-poste#hameconnage:2",
      "type": "trou",
      "carte": 0,
      "t": "une demande d'activer des macros, de modifier des réglages de sécurité ou d'installer une application ;",
      "terme": "activer des macros",
      "leurres": [
       "lire le message",
       "fermer la fenêtre"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : How to protect against phishing attacks (signes d'un hameçonnage, signalement à l'équipe des opérations de sécurité, vérification par des canaux connus)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "defender",
    "section": "defender",
    "titre": "Microsoft Defender et Sécurité Windows",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "L'application **Sécurité Windows** regroupe Microsoft Defender Antivirus, le pare-feu Windows et Smart App Control, qui assurent une protection en temps réel. Ce que tu dois savoir y lire :"
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Protection contre les virus et les menaces** : l'état de l'antivirus et l'**Analyse rapide**, que Microsoft conseille de lancer tout de suite si l'on soupçonne un programme malveillant.",
         "**Historique de la protection** : les actions de Defender (menaces bloquées, mises en quarantaine, applications indésirables retirées, services importants désactivés). Il ne garde les événements que **deux semaines**."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Un élément **mis en quarantaine** est bloqué mais pas encore supprimé ; il ne devrait plus présenter de risque. Deux actions sont possibles : **Supprimer**, ou **Restaurer** (le fichier revient, Defender le détecte de nouveau et crée un nouvel élément « Menace trouvée - action nécessaire »). Pour une menace qui attend une décision, **Autoriser sur l'appareil** laisse passer le fichier : Microsoft prévient que, s'il s'agissait bien d'une menace, les données et l'appareil sont alors exposés, et que **dans le doute, il vaut mieux la quarantaine**."
       }
      ]
     },
     {
      "k": "p3+t1",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "`Get-MpComputerStatus` affiche l'état de l'antivirus. Les lignes utiles au support :"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Propriété",
         "Ce qu'elle dit"
        ],
        "lignes": [
         [
          "`AMRunningMode`",
          "**Normal** : Defender est l'antivirus actif. **Passive mode** : il tourne, mais un autre produit est l'antivirus principal (cas des postes inscrits à Defender for Endpoint)."
         ],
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
      ]
     },
     {
      "k": "p4",
      "parts": [
       {
        "k": "p4",
        "genre": "texte",
        "t": "Sur les postes gérés, la **protection contre les falsifications** (tamper protection) empêche de modifier ces réglages : la protection en temps réel, la protection cloud et les mises à jour de sécurité restent actives. Au service desk, on **ne désactive pas l'antivirus** pour « faire passer » une installation : on escalade."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "securite-poste#defender:1",
      "type": "trou",
      "carte": 1,
      "t": "Historique de la protection : les actions de Defender (menaces bloquées, mises en quarantaine, applications indésirables retirées, services importants désactivés). Il ne garde les événements que deux semaines.",
      "terme": "Historique de la protection",
      "leurres": [
       "Pare-feu et protection du réseau",
       "Contrôle des applications"
      ]
     },
     {
      "k": "securite-poste#defender:2",
      "type": "paires",
      "carte": 3,
      "entetes": [
       "Propriété",
       "Ce qu'elle dit"
      ],
      "lignes": [
       [
        "`AMRunningMode`",
        "**Normal** : Defender est l'antivirus actif. **Passive mode** : il tourne, mais un autre produit est l'antivirus principal (cas des postes inscrits à Defender for Endpoint)."
       ],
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
     },
     {
      "k": "securite-poste#defender:3",
      "type": "trou",
      "carte": 2,
      "t": "Un élément mis en quarantaine est bloqué mais pas encore supprimé ; il ne devrait plus présenter de risque. Deux actions sont possibles : Supprimer, ou Restaurer (le fichier revient, Defender le détecte de nouveau et crée un nouvel élément « Menace trouvée - action nécessaire »). Pour une menace qui attend une décision, Autoriser sur l'appareil laisse passer le fichier : Microsoft prévient que, s'il s'agissait bien d'une menace, les données et l'appareil sont alors exposés, et que dans le doute, il vaut mieux la quarantaine.",
      "terme": "mis en quarantaine",
      "leurres": [
       "supprimé définitivement",
       "autorisé"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Rester protégé avec Sécurité Windows (analyse rapide), Historique de la protection (deux semaines, quarantaine, Autoriser sur l'appareil) ; Microsoft Learn : Get-MpComputerStatus, Microsoft Defender Antivirus in Windows (`AMRunningMode`), Tamper protection."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "mises-a-jour",
    "section": "mises-a-jour",
    "titre": "Mises à jour et redémarrages",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Pour installer les mises à jour (Windows 11) : **Démarrer → Paramètres → Windows Update → Rechercher des mises à jour Windows**, puis **Télécharger & installer** si des mises à jour sont proposées ; **redémarrer** quand Windows le demande, pour appliquer les mises à jour. Tant qu'un poste n'a pas redémarré, les mises à jour qui demandent un redémarrage ne sont pas appliquées : un poste qui « n'a pas redémarré depuis des semaines » se vérifie dans Windows Update."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Windows 10 n'est plus pris en charge depuis le **14 octobre 2025** : Microsoft ne fournit plus de mises à jour gratuites par Windows Update. Un poste encore sous Windows 10 se signale selon la procédure (remplacement, mise à niveau ou programme de mises à jour étendues : à vérifier sur place)."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "astuce",
        "t": "Avec l'utilisateur : propose un créneau (pause de midi, fin de journée) plutôt qu'un redémarrage immédiat, et note dans le ticket si le poste a été redémarré et quelle mise à jour restait en attente."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "securite-poste#mises-a-jour:1",
      "type": "trou",
      "carte": 1,
      "t": "Windows 10 n'est plus pris en charge depuis le 14 octobre 2025 : Microsoft ne fournit plus de mises à jour gratuites par Windows Update. Un poste encore sous Windows 10 se signale selon la procédure (remplacement, mise à niveau ou programme de mises à jour étendues : à vérifier sur place).",
      "terme": "14 octobre 2025",
      "leurres": [
       "1er janvier 2024",
       "31 décembre 2026"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Installer les mises à jour Windows (chemin, redémarrage, fin de prise en charge de Windows 10 le 14 octobre 2025)."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "compromis",
    "section": "compromis",
    "titre": "Compte compromis : dans quel ordre",
    "cartes": [
     {
      "k": "p1+l1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Microsoft liste les signes qui doivent faire penser qu'un compte de messagerie Microsoft 365 est compromis :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "la boîte est **bloquée à l'envoi** ; des messages ont disparu ou ont été supprimés ;",
         "des **règles de boîte de réception** suspectes : transfert automatique vers des adresses inconnues, déplacement vers Notes, Courrier indésirable ou Flux RSS ;",
         "des messages suspects dans **Éléments envoyés** ou **Éléments supprimés** ;",
         "des **changements de mot de passe** fréquents ou des **verrouillages** inexpliqués ; un **transfert externe** récemment ajouté ; une signature de message suspecte (fausse signature bancaire, par exemple)."
        ]
       }
      ]
     },
     {
      "k": "o1",
      "parts": [
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Prendre au sérieux** : l'utilisateur a saisi son mot de passe sur une page douteuse, ou un signe ci-dessus apparaît.",
         "**Signaler tout de suite** selon la procédure de sécurité, en priorité haute ; ne pas attendre la fin de l'appel pour prévenir.",
         "**Noter les faits** dans le ticket : heure du clic, message reçu (sans le transférer), ce que l'utilisateur a saisi, symptômes.",
         "**Suivre la procédure** pour le mot de passe : il est changé selon la procédure de la DSI, et le nouveau est transmis par un canal sûr, jamais par courriel (l'attaquant a peut-être accès à la boîte).",
         "**Ne rien effacer** : messages, règles et journaux sont des indices pour l'équipe de sécurité."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "La reprise du compte est un travail d'administrateur : Microsoft recommande de **désactiver le compte** pendant l'enquête ou, à défaut, de **réinitialiser le mot de passe**, sans jamais envoyer le nouveau mot de passe par courriel (l'attaquant lit peut-être la boîte), puis de nettoyer règles, transferts et mots de passe d'application. Ta part, au service desk :"
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "securite-poste#compromis:1",
      "type": "ordre",
      "carte": 1,
      "items": [
       "**Prendre au sérieux** : l'utilisateur a saisi son mot de passe sur une page douteuse, ou un signe ci-dessus apparaît.",
       "**Signaler tout de suite** selon la procédure de sécurité, en priorité haute ; ne pas attendre la fin de l'appel pour prévenir.",
       "**Noter les faits** dans le ticket : heure du clic, message reçu (sans le transférer), ce que l'utilisateur a saisi, symptômes.",
       "**Suivre la procédure** pour le mot de passe : il est changé selon la procédure de la DSI, et le nouveau est transmis par un canal sûr, jamais par courriel (l'attaquant a peut-être accès à la boîte).",
       "**Ne rien effacer** : messages, règles et journaux sont des indices pour l'équipe de sécurité."
      ]
     },
     {
      "k": "securite-poste#compromis:2",
      "type": "trou",
      "carte": 1,
      "t": "Ne rien effacer : messages, règles et journaux sont des indices pour l'équipe de sécurité.",
      "terme": "Ne rien effacer",
      "leurres": [
       "Tout supprimer",
       "Vider la corbeille"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Responding to a compromised email account (signes, désactivation du compte, réinitialisation du mot de passe, « ne pas envoyer le nouveau mot de passe par courriel »). Réflexes de la prépa : jour 8, incident de sécurité."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "usb",
    "section": "usb",
    "titre": "Clé USB inconnue",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Une clé USB peut transporter un programme malveillant qui infecte l'ordinateur sur lequel on la branche ; elle se perd et se vole aussi très facilement. La CISA (agence américaine de cybersécurité) est claire :"
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**ne pas brancher une clé inconnue** sur son ordinateur ;",
         "une clé **trouvée** se remet aux personnes désignées (service de sécurité du lieu, service informatique), sans la brancher pour voir son contenu ou retrouver son propriétaire ;",
         "**l'exécution automatique** (AutoRun) des supports amovibles doit être désactivée, pour qu'un code malveillant ne s'ouvre pas tout seul."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "securite-poste#usb:1",
      "type": "trou",
      "carte": 1,
      "t": "l'exécution automatique (AutoRun) des supports amovibles doit être désactivée, pour qu'un code malveillant ne s'ouvre pas tout seul.",
      "terme": "l'exécution automatique",
      "leurres": [
       "la mise en veille",
       "le pare-feu"
      ]
     }
    ],
    "source": [
     "CISA : Using Caution with USB Drives (page archivée, publiée le 1er février 2021)."
    ],
    "umons": [],
    "n": 5
   },
   {
    "id": "verrouillage",
    "section": "verrouillage",
    "titre": "Données du poste et verrouillage",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un poste ouvert sans surveillance donne accès à la messagerie, aux partages et aux applications de son utilisateur. Le raccourci Windows + L **verrouille le PC** immédiatement. Au service desk, montre l'exemple : verrouille ton poste dès que tu le quittes, et ne laisse pas ouvert celui d'un utilisateur après une intervention sur place."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Les sorties de commandes, captures et journaux contiennent des identifiants et des informations réseau : on ne les copie que dans le ticket. La classification des données de l'université (ce qui est sensible, où on a le droit de le stocker) est à vérifier sur place."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "securite-poste#verrouillage:1",
      "type": "trou",
      "carte": 0,
      "t": "Un poste ouvert sans surveillance donne accès à la messagerie, aux partages et aux applications de son utilisateur. Le raccourci Windows + L verrouille le PC immédiatement. Au service desk, montre l'exemple : verrouille ton poste dès que tu le quittes, et ne laisse pas ouvert celui d'un utilisateur après une intervention sur place.",
      "terme": "sans surveillance",
      "leurres": [
       "éteint",
       "en veille prolongée"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Keyboard shortcuts in Windows (Windows + L : verrouiller le PC)."
    ],
    "umons": [],
    "n": 6
   }
  ]
 },
 {
  "id": "deploiement-postes",
  "page": "modules/deploiement-postes.html",
  "titre": "Déploiement et gestion des postes",
  "quiz": "module-deploiement-postes",
  "chapitres": [
   {
    "id": "cycle",
    "section": "cycle",
    "titre": "Le cycle de vie d'un poste",
    "cartes": [
     {
      "k": "p1+o1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un poste passe par des étapes qui se retrouvent dans toutes les organisations ; les outils et les responsables changent, pas la logique :"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Réception** : contrôle du colis et du bon de livraison, relevé du numéro de série (jour 9).",
         "**Inventaire** : étiquette, enregistrement (numéro d'inventaire, série, modèle, lieu, état).",
         "**Préparation** : installation ou transformation de Windows, nom, jonction, logiciels, mises à jour, chiffrement (jour 9).",
         "**Remise** à l'utilisateur, avec un test de ses usages et la mise à jour de l'inventaire.",
         "**Vie du poste** : mises à jour, dépannages, changements d'utilisateur.",
         "**Retrait** : sauvegarde des données utiles, effacement, sortie d'inventaire, recyclage ou réemploi (§6)."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Microsoft présente Windows Autopilot comme une façon de simplifier ce cycle « du premier déploiement à la fin de vie » : il sert aussi à **réinitialiser, réaffecter et récupérer** des appareils."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "deploiement-postes#cycle:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "**Réception** : contrôle du colis et du bon de livraison, relevé du numéro de série (jour 9).",
       "**Inventaire** : étiquette, enregistrement (numéro d'inventaire, série, modèle, lieu, état).",
       "**Préparation** : installation ou transformation de Windows, nom, jonction, logiciels, mises à jour, chiffrement (jour 9).",
       "**Remise** à l'utilisateur, avec un test de ses usages et la mise à jour de l'inventaire.",
       "**Vie du poste** : mises à jour, dépannages, changements d'utilisateur.",
       "**Retrait** : sauvegarde des données utiles, effacement, sortie d'inventaire, recyclage ou réemploi (§6)."
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Overview of Windows Autopilot (cycle de vie, réinitialiser, réaffecter, récupérer)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "methodes",
    "section": "methodes",
    "titre": "Les méthodes de déploiement",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Microsoft range les façons de déployer Windows en trois familles, et recommande les méthodes **modernes** sauf besoin particulier :"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Famille",
         "Scénarios",
         "En une phrase"
        ],
        "lignes": [
         [
          "Moderne",
          "Windows Autopilot ; mise à niveau sur place",
          "Autopilot personnalise la première mise en route (OOBE) et livre un poste déjà configuré ; la mise à niveau sur place change de version en gardant applications et réglages (retour arrière dans `Windows.old`)."
         ],
         [
          "Dynamique",
          "Activation par abonnement ; Microsoft Entra ID et MDM ; packages d'approvisionnement",
          "On configure le poste existant (passage de Pro à Entreprise, jonction et configuration automatiques, package appliqué) sans le réinstaller."
         ],
         [
          "Traditionnelle",
          "Installation sur poste vierge (bare metal) ; actualisation (refresh) ; remplacement (replace)",
          "On applique une **image** : sur un poste neuf ou effacé ; en sauvegardant l'état de l'utilisateur, en effaçant puis en le restaurant (« effacer et recharger ») ; ou en transférant cet état vers un nouveau poste."
         ]
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "La différence de fond : la méthode traditionnelle construit et entretient des **images** de référence, alors qu'Autopilot part de la version de Windows **installée par le constructeur** et la transforme en poste d'entreprise (réglages et stratégies, applications, changement d'édition), sans réimager."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "deploiement-postes#methodes:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Famille",
       "Scénarios"
      ],
      "lignes": [
       [
        "Moderne",
        "Windows Autopilot ; mise à niveau sur place"
       ],
       [
        "Dynamique",
        "Activation par abonnement ; Microsoft Entra ID et MDM ; packages d'approvisionnement"
       ],
       [
        "Traditionnelle",
        "Installation sur poste vierge (bare metal) ; actualisation (refresh) ; remplacement (replace)"
       ]
      ]
     },
     {
      "k": "deploiement-postes#methodes:2",
      "type": "trou",
      "carte": 1,
      "t": "La différence de fond : la méthode traditionnelle construit et entretient des images de référence, alors qu'Autopilot part de la version de Windows installée par le constructeur et la transforme en poste d'entreprise (réglages et stratégies, applications, changement d'édition), sans réimager.",
      "terme": "images",
      "leurres": [
       "licences",
       "tickets"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Windows deployment scenarios (moderne, dynamique, traditionnel) ; Overview of Windows Autopilot (version du constructeur, pas d'image à maintenir)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "autopilot-intune",
    "section": "autopilot-intune",
    "titre": "Windows Autopilot et Microsoft Intune",
    "cartes": [
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Microsoft Intune** est un service de gestion des appareils dans le cloud : il inscrit, configure, sécurise et met à jour les appareils, déploie et protège les applications, et contrôle quels utilisateurs et appareils accèdent aux ressources. En gestion des appareils (MDM), le poste est inscrit par l'utilisateur via le **Portail d'entreprise** ou automatiquement via Autopilot, et Intune gère alors tout l'appareil.",
         "**Windows Autopilot** : selon Microsoft, la seule intervention demandée à l'utilisateur est de se connecter à un réseau et de vérifier ses identifiants ; tout le reste est automatisé (jonction, stratégies, applications).",
         "**Réinitialisation à distance** (Wipe dans Intune, « Effacer » en français) : remet l'appareil aux paramètres d'usine en supprimant toutes les données personnelles et professionnelles, applications et configurations ; on l'utilise pour un appareil retiré, réaffecté, à réinitialiser pour un dépannage, ou perdu ou volé."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "Une réinitialisation efface tout : le service desk ne la lance pas sans procédure, sans ticket et sans s'être assuré que les données utiles sont sauvegardées."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "deploiement-postes#autopilot-intune:1",
      "type": "notion",
      "carte": 0,
      "items": [
       [
        "Microsoft Intune",
        "est un service de gestion des appareils dans le cloud : il inscrit, configure, sécurise et met à jour les appareils, déploie et protège les applications, et contrôle quels utilisateurs et appareils accèdent aux ressources. En gestion des appareils (MDM), le poste est inscrit par l'utilisateur via le **Portail d'entreprise** ou automatiquement via Autopilot, et Intune gère alors tout l'appareil."
       ],
       [
        "Windows Autopilot",
        "selon Microsoft, la seule intervention demandée à l'utilisateur est de se connecter à un réseau et de vérifier ses identifiants ; tout le reste est automatisé (jonction, stratégies, applications)."
       ],
       [
        "Réinitialisation à distance",
        "(Wipe dans Intune, « Effacer » en français) : remet l'appareil aux paramètres d'usine en supprimant toutes les données personnelles et professionnelles, applications et configurations ; on l'utilise pour un appareil retiré, réaffecté, à réinitialiser pour un dépannage, ou perdu ou volé."
       ]
      ]
     }
    ],
    "source": [
     "Microsoft Learn : What is Microsoft Intune? (MDM, Portail d'entreprise, Autopilot) ; Overview of Windows Autopilot (réseau et identifiants, le reste automatisé) ; Wipe devices with Microsoft Intune."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "jonction",
    "section": "jonction",
    "titre": "Joint à quoi ? `dsregcmd /status`",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un poste peut être joint à un domaine Active Directory, à Microsoft Entra ID, ou aux deux. La commande `dsregcmd /status`, lancée avec un compte utilisateur du domaine, affiche dans sa section **Device State** trois indicateurs qui disent lequel :"
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "AzureAdJoined",
         "EnterpriseJoined",
         "DomainJoined",
         "État du poste"
        ],
        "lignes": [
         [
          "YES",
          "NO",
          "NO",
          "Joint à Microsoft Entra"
         ],
         [
          "NO",
          "NO",
          "YES",
          "Joint au domaine"
         ],
         [
          "YES",
          "NO",
          "YES",
          "Joint hybride (domaine et Microsoft Entra)"
         ],
         [
          "NO",
          "YES",
          "YES",
          "Joint au service d'inscription local (DRS)"
         ]
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "L'état **inscrit à Microsoft Entra** (Workplace Joined), celui d'un compte professionnel ajouté sur un appareil, apparaît dans la section **User State** (`WorkplaceJoined : YES`)."
       }
      ]
     },
     {
      "k": "p3",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "Côté interface : **Paramètres → Comptes → Accès Professionnel ou Scolaire** liste les comptes professionnels connectés. Le bouton **Déconnecter** retire la jonction ou l'inscription : sur un poste joint à Microsoft Entra, on ne peut ensuite plus ouvrir de session avec un compte Microsoft Entra (il faut un compte administrateur local) ; sur un appareil inscrit, l'inscription à Microsoft Entra est supprimée. C'est une action à ne faire que dans le cadre d'une procédure."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "deploiement-postes#jonction:1",
      "type": "trou",
      "carte": 2,
      "t": "L'état inscrit à Microsoft Entra (Workplace Joined), celui d'un compte professionnel ajouté sur un appareil, apparaît dans la section User State (WorkplaceJoined : YES).",
      "terme": "User State",
      "leurres": [
       "Device State",
       "SSO State"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Troubleshoot devices by using the dsregcmd command (tableau des états, section User State), Microsoft Entra device management FAQ (Déconnecter : jonction et inscription) ; Microsoft Support : Ajouter votre compte professionnel ou scolaire à un appareil Windows (Comptes → Accès Professionnel ou Scolaire, Déconnecter)."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "inventaire",
    "section": "inventaire",
    "titre": "Nommer et inventorier",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un inventaire n'est utile que s'il est juste. Pour chaque poste : numéro d'inventaire, **numéro de série**, fabricant et modèle, nom du poste, lieu, utilisateur, état (en stock, en service, en réparation, retiré). Le numéro de série et le modèle se lisent sur le poste lui-même, sans ouvrir le boîtier :"
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Le **nom du poste** suit la nomenclature de l'organisation (souvent lieu ou service, puis un numéro) : c'est lui qu'on retrouve dans l'annuaire, l'inventaire et les tickets. Un poste renommé ou déplacé sans mise à jour de l'inventaire devient introuvable."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "deploiement-postes#inventaire:1",
      "type": "trou",
      "carte": 0,
      "t": "Un inventaire n'est utile que s'il est juste. Pour chaque poste : numéro d'inventaire, numéro de série, fabricant et modèle, nom du poste, lieu, utilisateur, état (en stock, en service, en réparation, retiré). Le numéro de série et le modèle se lisent sur le poste lui-même, sans ouvrir le boîtier :",
      "terme": "numéro de série",
      "leurres": [
       "mot de passe",
       "adresse IP"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Get-CimInstance ; classes Win32_BIOS (`SerialNumber`) et Win32_ComputerSystem (`Manufacturer`, `Model`). Identifier un poste : module Matériel et PC, §1."
    ],
    "umons": [],
    "n": 5
   },
   {
    "id": "retrait",
    "section": "retrait",
    "titre": "Retrait et effacement",
    "cartes": [
     {
      "k": "p1+o1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Avant qu'un poste quitte son utilisateur (départ, remplacement, réemploi, recyclage) :"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Sauvegarder** ce qui doit l'être, et vérifier qu'un échantillon se restaure (module Sauvegarde et restauration).",
         "**Effacer** selon la procédure : réinitialisation gérée (Intune), réinstallation, ou effacement du support.",
         "**Mettre à jour** l'inventaire et l'annuaire (objet ordinateur) ; après une réinitialisation gérée, Microsoft indique qu'on peut aussi retirer l'appareil de Windows Autopilot et de Microsoft Entra ID pour le détacher complètement de l'organisation ; puis clôturer le ticket."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Pour l'effacement des supports, la référence est le guide du NIST sur l'assainissement des supports (SP 800-88, révision 2 de septembre 2025) : **assainir** un support, c'est rendre l'accès aux données infaisable pour un niveau d'effort donné, et la technique se choisit selon la **sensibilité** des informations. Supprimer des fichiers ou vider la corbeille ne suffit pas."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "deploiement-postes#retrait:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "**Sauvegarder** ce qui doit l'être, et vérifier qu'un échantillon se restaure (module Sauvegarde et restauration).",
       "**Effacer** selon la procédure : réinitialisation gérée (Intune), réinstallation, ou effacement du support.",
       "**Mettre à jour** l'inventaire et l'annuaire (objet ordinateur) ; après une réinitialisation gérée, Microsoft indique qu'on peut aussi retirer l'appareil de Windows Autopilot et de Microsoft Entra ID pour le détacher complètement de l'organisation ; puis clôturer le ticket."
      ]
     }
    ],
    "source": [
     "NIST : SP 800-88 Rev. 2, Guidelines for Media Sanitization (septembre 2025) ; Microsoft Learn : Wipe devices with Microsoft Intune."
    ],
    "umons": [],
    "n": 6
   }
  ]
 },
 {
  "id": "materiel-pc",
  "page": "modules/materiel-pc.html",
  "titre": "Matériel et PC",
  "quiz": "module-materiel-pc",
  "chapitres": [
   {
    "id": "identifier",
    "section": "identifier",
    "titre": "Identifier un poste et ses pièces",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Avant de diagnostiquer, de commander une pièce ou de remplir l'inventaire, il faut savoir **quelle machine** on a sous les yeux. L'étiquette sous le portable ou à l'arrière de la tour donne le modèle et le numéro de série ; Windows donne le reste, sans ouvrir le boîtier :"
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Ce que tu cherches",
         "Où le lire",
         "À quoi ça sert"
        ],
        "lignes": [
         [
          "Fabricant et modèle",
          "`Win32_ComputerSystem`, `msinfo32`",
          "Trouver le manuel, les pilotes et les pièces de rechange."
         ],
         [
          "Numéro de série",
          "`Win32_BIOS` (`SerialNumber`), étiquette",
          "Garantie, inventaire, ticket chez le constructeur."
         ],
         [
          "Version du micrologiciel",
          "`SMBIOSBIOSVersion`, `msinfo32`",
          "Savoir si une mise à jour du BIOS/UEFI est proposée par le constructeur."
         ],
         [
          "Barrettes de mémoire",
          "`Win32_PhysicalMemory` (une ligne par barrette, avec son emplacement)",
          "Savoir combien d'emplacements sont occupés et quelle référence ajouter."
         ],
         [
          "Disques",
          "`Get-PhysicalDisk` (`BusType` : NVMe, SATA, USB…)",
          "Savoir quel disque remplacer et lequel est externe."
         ]
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "astuce",
        "t": "Colle ces lignes dans le ticket ou la fiche d'inventaire plutôt que de recopier à la main : un numéro de série mal recopié fait perdre une demi-journée avec le constructeur. Sur une machine qui ne démarre plus, l'étiquette et l'écran d'informations du firmware (UEFI) donnent l'essentiel."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "materiel-pc#identifier:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Ce que tu cherches",
       "Où le lire"
      ],
      "lignes": [
       [
        "Fabricant et modèle",
        "`Win32_ComputerSystem`, `msinfo32`"
       ],
       [
        "Numéro de série",
        "`Win32_BIOS` (`SerialNumber`), étiquette"
       ],
       [
        "Version du micrologiciel",
        "`SMBIOSBIOSVersion`, `msinfo32`"
       ],
       [
        "Barrettes de mémoire",
        "`Win32_PhysicalMemory` (une ligne par barrette, avec son emplacement)"
       ],
       [
        "Disques",
        "`Get-PhysicalDisk` (`BusType` : NVMe, SATA, USB…)"
       ]
      ]
     },
     {
      "k": "materiel-pc#identifier:2",
      "type": "ligne",
      "carte": 1,
      "entetes": [
       "Ce que tu cherches",
       "À quoi ça sert"
      ],
      "lignes": [
       [
        "Fabricant et modèle",
        "Trouver le manuel, les pilotes et les pièces de rechange."
       ],
       [
        "Numéro de série",
        "Garantie, inventaire, ticket chez le constructeur."
       ],
       [
        "Version du micrologiciel",
        "Savoir si une mise à jour du BIOS/UEFI est proposée par le constructeur."
       ],
       [
        "Barrettes de mémoire",
        "Savoir combien d'emplacements sont occupés et quelle référence ajouter."
       ],
       [
        "Disques",
        "Savoir quel disque remplacer et lequel est externe."
       ]
      ]
     }
    ],
    "source": [
     "Dell : numéro de service lu par Win32_BIOS ; Microsoft Learn : Win32_PhysicalMemory, msinfo32, « Get-CimInstance », classes WMI `Win32_ComputerSystem`, `Win32_BIOS`, `Win32_Processor`, `Win32_PhysicalMemory` ; « Get-PhysicalDisk » (module Storage) ; « Informations système (msinfo32) »."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "compatibilite",
    "section": "compatibilite",
    "titre": "Compatibilité des pièces",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Une pièce « qui a l'air pareille » peut ne pas fonctionner. Vérifie toujours dans la **fiche technique** de la carte mère (ou du modèle de PC) et de la pièce :"
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Processeur et carte mère** : même socket (par exemple LGA 1700 chez Intel, AM5 chez AMD) et processeur présent dans la liste de compatibilité de la carte, parfois après une mise à jour du BIOS.",
         "**Mémoire** : le type (DDR4 ou DDR5) est fixé par la carte mère ; le format aussi (DIMM pour une tour, SO-DIMM pour un portable ou un mini-PC).",
         "**Stockage M.2** : un emplacement M.2 accepte NVMe, SATA ou les deux, et des longueurs précises (2242, 2280…, soit 22 mm de large et 42 ou 80 mm de long) : c'est écrit dans le manuel.",
         "**Format** : carte mère (ATX, micro-ATX, mini-ITX) et boîtier, longueur de la carte graphique, hauteur du ventirad, format de l'alimentation (ATX, SFX).",
         "**Graphique** : sur un PC dont les sorties vidéo de la carte mère sont reliées au graphique du processeur (cas courant), il faut, sans carte graphique dédiée, un processeur doté d'un graphique intégré, et l'écran se branche sur la carte mère. Vérifie dans le manuel ce que fournit la plateforme : certaines cartes ont leur propre contrôleur vidéo."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "Les vérifications de compatibilité autour de la carte mèreAutour de la carte mère : le processeur (socket et liste de compatibilité), la mémoire (DDR4 ou DDR5, DIMM ou SO-DIMM), le stockage M.2 (NVMe ou SATA, longueur), le format (carte, boîtier, alimentation) et le graphique (intégré au processeur ou carte dédiée). Carte mère sa fiche technique Processeur socket, liste de la carte Mémoire DDR4 ou DDR5 DIMM ou SO-DIMM Stockage M.2 NVMe ou SATA, longueur Format carte, boîtier, alimentation Graphique intégré ? Fig. Avant d'acheter ou de poser une pièce : cinq vérifications dans les fiches de la carte mère et des pièces. Sur un PC de marque (Dell, HP, Lenovo…), la meilleure source est la **page du modèle chez le constructeur**, retrouvée avec le numéro de série : elle liste les pièces de service compatibles. Les combinaisons se pratiquent sans risque dans l'atelier hardware."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "materiel-pc#compatibilite:1",
      "type": "notion",
      "carte": 1,
      "items": [
       [
        "Processeur et carte mère",
        "même socket (par exemple LGA 1700 chez Intel, AM5 chez AMD) et processeur présent dans la liste de compatibilité de la carte, parfois après une mise à jour du BIOS."
       ],
       [
        "Mémoire",
        "le type (DDR4 ou DDR5) est fixé par la carte mère ; le format aussi (DIMM pour une tour, SO-DIMM pour un portable ou un mini-PC)."
       ],
       [
        "Stockage M.2",
        "un emplacement M.2 accepte NVMe, SATA ou les deux, et des longueurs précises (2242, 2280…, soit 22 mm de large et 42 ou 80 mm de long) : c'est écrit dans le manuel."
       ],
       [
        "Format",
        "carte mère (ATX, micro-ATX, mini-ITX) et boîtier, longueur de la carte graphique, hauteur du ventirad, format de l'alimentation (ATX, SFX)."
       ],
       [
        "Graphique",
        "sur un PC dont les sorties vidéo de la carte mère sont reliées au graphique du processeur (cas courant), il faut, sans carte graphique dédiée, un processeur doté d'un graphique intégré, et l'écran se branche sur la carte mère. Vérifie dans le manuel ce que fournit la plateforme : certaines cartes ont leur propre contrôleur vidéo."
       ]
      ]
     },
     {
      "k": "materiel-pc#compatibilite:2",
      "type": "trou",
      "carte": 1,
      "t": "Mémoire : le type (DDR4 ou DDR5) est fixé par la carte mère ; le format aussi (DIMM pour une tour, SO-DIMM pour un portable ou un mini-PC).",
      "terme": "SO-DIMM",
      "leurres": [
       "M.2",
       "SATA"
      ]
     }
    ],
    "source": [
     "Intel : processeurs et mise à jour du BIOS de la carte ; Dell : types de mémoire, formats et clés M.2. Fiches et listes de compatibilité des constructeurs : Intel (ark.intel.com), AMD (amd.com, spécifications des processeurs), manuels des cartes mères ; JEDEC pour les normes DDR4 et DDR5 ; PCI-SIG pour le format M.2."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "post",
    "section": "post",
    "titre": "Avant Windows : POST, bips, LED",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "À l'allumage, le firmware fait le **POST** (Power-On Self-Test) : il vérifie le processeur, la mémoire et la sortie vidéo avant de chercher un disque de démarrage. Quand il échoue, il ne peut souvent rien afficher : il parle par **bips**, par **LED** de diagnostic sur la carte mère ou par un **code de clignotement** de la LED d'alimentation (fréquent sur les portables)."
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "La signification des bips et des clignotements **dépend du constructeur et du modèle** : on ne la devine pas, on la lit dans le manuel ou la page d'assistance du modèle. Note le motif exact (par exemple « 2 orange, 3 blanc »).",
         "Beaucoup de cartes mères récentes ont quatre LED étiquetées CPU, DRAM, VGA, BOOT : celle qui reste allumée désigne l'étape qui bloque."
        ]
       }
      ]
     },
     {
      "k": "p2+o1",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Quand rien ne s'affiche, on retire tout ce qui n'est pas indispensable au POST, puis on rajoute **une pièce à la fois** :"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "machine éteinte et débranchée, décharge électrostatique (jour 9) ;",
         "garder carte mère, processeur et son ventirad, **une seule** barrette de mémoire, alimentation, sortie vidéo ;",
         "débrancher disques, cartes d'extension, périphériques USB ;",
         "si le POST passe, rajouter une pièce, rallumer, et recommencer : la pièce qui fait rechuter devient la suspecte. Vérifie alors son câble, son emplacement et sa compatibilité avant de la déclarer défectueuse. Si seule une carte graphique dédiée donne l'image, elle reste dans la configuration minimale."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "Sur un poste chiffré par BitLocker, changer une pièce ou un réglage du firmware peut faire demander la **clé de récupération** au prochain démarrage : vérifie qu'elle est disponible avant d'intervenir (jour 9)."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "materiel-pc#post:1",
      "type": "ordre",
      "carte": 2,
      "items": [
       "machine éteinte et débranchée, décharge électrostatique (jour 9) ;",
       "garder carte mère, processeur et son ventirad, **une seule** barrette de mémoire, alimentation, sortie vidéo ;",
       "débrancher disques, cartes d'extension, périphériques USB ;",
       "si le POST passe, rajouter une pièce, rallumer, et recommencer : la pièce qui fait rechuter devient la suspecte. Vérifie alors son câble, son emplacement et sa compatibilité avant de la déclarer défectueuse. Si seule une carte graphique dédiée donne l'image, elle reste dans la configuration minimale."
      ]
     },
     {
      "k": "materiel-pc#post:2",
      "type": "trou",
      "carte": 1,
      "t": "Beaucoup de cartes mères récentes ont quatre LED étiquetées CPU, DRAM, VGA, BOOT : celle qui reste allumée désigne l'étape qui bloque.",
      "terme": "CPU, DRAM, VGA, BOOT",
      "leurres": [
       "USB, LAN, WIFI, BT",
       "HDD, SSD, NVMe, SATA"
      ]
     },
     {
      "k": "materiel-pc#post:3",
      "type": "trou",
      "carte": 3,
      "t": "Sur un poste chiffré par BitLocker, changer une pièce ou un réglage du firmware peut faire demander la clé de récupération au prochain démarrage : vérifie qu'elle est disponible avant d'intervenir (jour 9).",
      "terme": "clé de récupération",
      "leurres": [
       "mot de passe du BIOS",
       "clé de licence"
      ]
     }
    ],
    "source": [
     "ASUS, pas d'affichage : configuration minimale, ASUS Q-LED ; manuels et pages d'assistance des constructeurs (codes de bips et de LED par modèle) ; documentation de diagnostic Dell, HP et Lenovo sur leurs sites d'assistance."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "stockage",
    "section": "stockage",
    "titre": "Le stockage : SATA, NVMe, état du disque",
    "cartes": [
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Type",
         "Forme",
         "Branchement",
         "À savoir"
        ],
        "lignes": [
         [
          "**Disque dur** (HDD)",
          "3,5 ou 2,5 pouces",
          "Câble de données SATA + câble d'alimentation SATA",
          "Mécanique : sensible aux chocs, lent, bruit anormal = danger."
         ],
         [
          "**SSD SATA**",
          "2,5 pouces ou M.2",
          "SATA (câbles, ou slot M.2 compatible SATA)",
          "Bien plus rapide qu'un disque dur, limité par l'interface SATA."
         ],
         [
          "**SSD NVMe**",
          "M.2 (le plus souvent ; il existe d'autres formats PCIe)",
          "Slot M.2 relié au bus PCIe, sans câble",
          "En général le plus rapide des trois, selon le modèle et l'usage ; au format M.2, il ne fonctionne que dans un slot M.2 qui gère le NVMe."
         ]
        ]
       }
      ]
     },
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Les disques tiennent des indicateurs de santé (**SMART** et équivalents) ; Windows en donne un résumé, avec les compteurs que le pilote et le fournisseur exposent :"
       }
      ]
     },
     {
      "k": "c2",
      "parts": [
       {
        "k": "c2",
        "genre": "encadre",
        "nature": "retenir",
        "t": "Pour démarrer Windows en mode UEFI, le disque système doit être partitionné en **GPT** (l'ancien schéma MBR va avec le mode Legacy/CSM). Un disque cloné ou déplacé d'un vieux poste peut ne pas démarrer pour cette seule raison ; l'outil `mbr2gpt` de Microsoft convertit un disque système, après sauvegarde."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "Erreurs de lecture, bruit de cliquetis, disque qui disparaît par moments, erreurs « Disk » ou « Ntfs » dans le journal Système : **sauvegarde d'abord** (si la procédure le permet), diagnostic ensuite. Chaque redémarrage d'un disque mourant peut être le dernier. Ne lance pas une réparation longue (`chkdsk /r`) sur un disque qui contient des données uniques sans copie."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "materiel-pc#stockage:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Type",
       "Branchement"
      ],
      "lignes": [
       [
        "**Disque dur** (HDD)",
        "Câble de données SATA + câble d'alimentation SATA"
       ],
       [
        "**SSD SATA**",
        "SATA (câbles, ou slot M.2 compatible SATA)"
       ],
       [
        "**SSD NVMe**",
        "Slot M.2 relié au bus PCIe, sans câble"
       ]
      ]
     },
     {
      "k": "materiel-pc#stockage:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Type",
       "À savoir"
      ],
      "lignes": [
       [
        "**Disque dur** (HDD)",
        "Mécanique : sensible aux chocs, lent, bruit anormal = danger."
       ],
       [
        "**SSD SATA**",
        "Bien plus rapide qu'un disque dur, limité par l'interface SATA."
       ],
       [
        "**SSD NVMe**",
        "En général le plus rapide des trois, selon le modèle et l'usage ; au format M.2, il ne fonctionne que dans un slot M.2 qui gère le NVMe."
       ]
      ]
     },
     {
      "k": "materiel-pc#stockage:3",
      "type": "trou",
      "carte": 2,
      "t": "Pour démarrer Windows en mode UEFI, le disque système doit être partitionné en GPT (l'ancien schéma MBR va avec le mode Legacy/CSM). Un disque cloné ou déplacé d'un vieux poste peut ne pas démarrer pour cette seule raison ; l'outil mbr2gpt de Microsoft convertit un disque système, après sauvegarde.",
      "terme": "GPT",
      "leurres": [
       "MBR",
       "NTFS"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : MSFT_StorageReliabilityCounter, MSFT_PhysicalDisk, « Get-StorageReliabilityCounter », « Get-PhysicalDisk », « MBR2GPT.EXE », « Partitions de disque UEFI/GPT » ; PCI-SIG et NVM Express (nvmexpress.org) pour NVMe ; SATA-IO pour SATA."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "alimentation",
    "section": "alimentation",
    "titre": "L'alimentation et la batterie",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Une alimentation trop faible ou fatiguée donne des **arrêts sous charge** (en jeu, en rendu, au démarrage d'un logiciel lourd) et des redémarrages sans écran bleu ; dans le journal Système, on retrouve souvent l'événement 41 (Kernel-Power), qui dit seulement que Windows ne s'est pas arrêté proprement : la cause peut être l'alimentation, un blocage ou une autre erreur. La certification **80 PLUS** (Bronze à Titanium) mesure le rendement, pas la qualité ni la puissance."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Connecteur",
         "Alimente"
        ],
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
      ]
     },
     {
      "k": "l1+p2",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Vérifie le **chargeur d'origine** (puissance en watts sur l'étiquette) avant tout : un chargeur trop faible charge lentement ou pas du tout sous charge. En USB-C, la charge passe par USB Power Delivery ; tous les ports USB-C d'un portable ne l'acceptent pas.",
         "Une batterie s'use : sa capacité réelle baisse avec les cycles. Windows le mesure avec un rapport :"
        ]
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "Dans le rapport, compare Design capacity (capacité d'origine) et Full charge capacity (capacité actuelle) ; l'historique montre la durée réelle d'autonomie."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "**On n'ouvre jamais un bloc d'alimentation** : des condensateurs y gardent une charge dangereuse même débranché. Un bloc suspect se remplace en entier. Un connecteur 16 broches de carte graphique doit être enfoncé à fond : mal inséré, il peut chauffer."
       }
      ]
     },
     {
      "k": "c2",
      "parts": [
       {
        "k": "c2",
        "genre": "encadre",
        "nature": "attention",
        "t": "Une batterie **gonflée** (pavé tactile qui se soulève, coque qui bâille) est un danger : on n'utilise plus l'appareil, on ne la perce pas, on ne la charge plus, et on suit la procédure de remplacement et de recyclage."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "materiel-pc#alimentation:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Connecteur",
       "Alimente"
      ],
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
     },
     {
      "k": "materiel-pc#alimentation:2",
      "type": "trou",
      "carte": 3,
      "t": "On n'ouvre jamais un bloc d'alimentation : des condensateurs y gardent une charge dangereuse même débranché. Un bloc suspect se remplace en entier. Un connecteur 16 broches de carte graphique doit être enfoncé à fond : mal inséré, il peut chauffer.",
      "terme": "condensateurs",
      "leurres": [
       "fusibles",
       "ventilateurs"
      ]
     },
     {
      "k": "materiel-pc#alimentation:3",
      "type": "trou",
      "carte": 4,
      "t": "Une batterie gonflée (pavé tactile qui se soulève, coque qui bâille) est un danger : on n'utilise plus l'appareil, on ne la perce pas, on ne la charge plus, et on suit la procédure de remplacement et de recyclage.",
      "terme": "gonflée",
      "leurres": [
       "chaude",
       "déchargée"
      ]
     }
    ],
    "source": [
     "Intel : guide de conception des alimentations ATX, version 3 (connecteurs, dont 12V-2x6) ; programme 80 PLUS (CLEAResult) ; USB-IF : « USB Power Delivery » ; Microsoft Learn : « Powercfg command-line options » (`/batteryreport`)."
    ],
    "umons": [],
    "n": 5
   },
   {
    "id": "refroidissement",
    "section": "refroidissement",
    "titre": "Le refroidissement",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un processeur trop chaud **réduit sa fréquence** pour se protéger (on dit qu'il « bride ») : le poste devient lent sous charge. S'il chauffe encore, il **coupe** la machine net, sans écran bleu. Indices :"
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "ventilateur qui hurle, ou au contraire qui ne tourne pas ;",
         "lenteur qui apparaît après quelques minutes d'effort et disparaît au repos ;",
         "aérations bouchées par la poussière, portable posé sur un lit ou un canapé ;",
         "arrêt brutal pendant une tâche lourde, alors que le chargeur et la batterie sont bons."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "Nettoyage des **aérations accessibles** : machine éteinte et débranchée, air sec en courtes rafales, comme l'indiquent les constructeurs. L'accès au ventilateur, le remplacement de la pâte thermique ou le démontage d'un portable suivent le manuel de maintenance du modèle, la procédure et la garantie : à vérifier avant."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "materiel-pc#refroidissement:1",
      "type": "trou",
      "carte": 0,
      "t": "Un processeur trop chaud réduit sa fréquence pour se protéger (on dit qu'il « bride ») : le poste devient lent sous charge. S'il chauffe encore, il coupe la machine net, sans écran bleu. Indices :",
      "terme": "réduit sa fréquence",
      "leurres": [
       "augmente sa fréquence",
       "coupe l'écran"
      ]
     },
     {
      "k": "materiel-pc#refroidissement:2",
      "type": "trou",
      "carte": 2,
      "t": "Nettoyage des aérations accessibles : machine éteinte et débranchée, air sec en courtes rafales, comme l'indiquent les constructeurs. L'accès au ventilateur, le remplacement de la pâte thermique ou le démontage d'un portable suivent le manuel de maintenance du modèle, la procédure et la garantie : à vérifier avant.",
      "terme": "courtes rafales",
      "leurres": [
       "jet continu au plus près",
       "chiffon humide"
      ]
     }
    ],
    "source": [
     "Dell : surchauffe et nettoyage des aérations ; Intel et AMD : documentation sur la protection thermique des processeurs ; manuels de maintenance des constructeurs (nettoyage, remplacement du ventilateur et de la pâte)."
    ],
    "umons": [],
    "n": 6
   },
   {
    "id": "connectique",
    "section": "connectique",
    "titre": "Ports, câbles, stations et écrans",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "**USB-C est une forme de prise, pas une vitesse.** Derrière le même connecteur, un port peut offrir de l'USB 2.0 ou de l'USB4, de la vidéo (DisplayPort en mode alternatif), du Thunderbolt et la charge, ou seulement une partie de tout cela. Les logos à côté du port et la fiche du modèle le disent. Il en va de même pour les **câbles** : un câble de charge bon marché peut ne transporter ni la vidéo ni le haut débit."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Symptôme",
         "Pistes, dans l'ordre"
        ],
        "lignes": [
         [
          "Écran noir « aucun signal »",
          "Bonne entrée choisie sur l'écran ; câble bien branché aux deux bouts ; sur une tour, écran branché sur la carte graphique dédiée et non sur la carte mère ; autre câble ; autre écran."
         ],
         [
          "Écran branché à la station d'accueil, rien ne s'affiche",
          "Le port du portable gère-t-il la vidéo ? Câble d'origine de la station ; mise à jour du firmware et des pilotes de la station (outil du constructeur) ; brancher l'écran directement sur le portable pour comparer."
         ],
         [
          "Résolution ou fréquence limitée",
          "Version du câble et du port (HDMI, DisplayPort), adaptateur intermédiaire, réglages d'affichage de Windows."
         ],
         [
          "Périphérique USB qui se déconnecte",
          "Pistes : autre port, autre câble, hub non alimenté qui manque de courant, gestion de l'alimentation USB dans le Gestionnaire de périphériques (onglet Gestion de l'alimentation du concentrateur)."
         ]
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "astuce",
        "t": "Le **Gestionnaire de périphériques** (`devmgmt.msc`) montre les périphériques en erreur (triangle jaune) et, dans leurs propriétés, l'état du pilote. Débrancher et rebrancher pendant qu'il est ouvert montre si Windows voit seulement l'appareil."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "materiel-pc#connectique:1",
      "type": "ligne",
      "carte": 1,
      "entetes": [
       "Symptôme",
       "Pistes, dans l'ordre"
      ],
      "lignes": [
       [
        "Écran noir « aucun signal »",
        "Bonne entrée choisie sur l'écran ; câble bien branché aux deux bouts ; sur une tour, écran branché sur la carte graphique dédiée et non sur la carte mère ; autre câble ; autre écran."
       ],
       [
        "Écran branché à la station d'accueil, rien ne s'affiche",
        "Le port du portable gère-t-il la vidéo ? Câble d'origine de la station ; mise à jour du firmware et des pilotes de la station (outil du constructeur) ; brancher l'écran directement sur le portable pour comparer."
       ],
       [
        "Résolution ou fréquence limitée",
        "Version du câble et du port (HDMI, DisplayPort), adaptateur intermédiaire, réglages d'affichage de Windows."
       ],
       [
        "Périphérique USB qui se déconnecte",
        "Pistes : autre port, autre câble, hub non alimenté qui manque de courant, gestion de l'alimentation USB dans le Gestionnaire de périphériques (onglet Gestion de l'alimentation du concentrateur)."
       ]
      ]
     },
     {
      "k": "materiel-pc#connectique:2",
      "type": "trou",
      "carte": 0,
      "t": "USB-C est une forme de prise, pas une vitesse. Derrière le même connecteur, un port peut offrir de l'USB 2.0 ou de l'USB4, de la vidéo (DisplayPort en mode alternatif), du Thunderbolt et la charge, ou seulement une partie de tout cela. Les logos à côté du port et la fiche du modèle le disent. Il en va de même pour les câbles : un câble de charge bon marché peut ne transporter ni la vidéo ni le haut débit.",
      "terme": "forme de prise",
      "leurres": [
       "vitesse garantie",
       "norme vidéo"
      ]
     }
    ],
    "source": [
     "USB-IF (usb.org) : spécifications USB Type-C, USB4 et USB Power Delivery ; VESA : DisplayPort et DisplayPort Alt Mode ; HDMI Licensing Administrator (hdmi.org) ; Intel : Thunderbolt ; Microsoft Learn : Gestionnaire de périphériques."
    ],
    "umons": [],
    "n": 7
   },
   {
    "id": "diagnostic",
    "section": "diagnostic",
    "titre": "Diagnostics constructeur et garantie",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Les grandes marques intègrent un **diagnostic matériel** dans le firmware, lancé avant Windows (il fonctionne donc même si Windows ne démarre plus), et proposent une version à lancer sous Windows : Dell SupportAssist (diagnostics avant démarrage), HP PC Hardware Diagnostics, Lenovo Diagnostics, par exemple. Ils testent mémoire, disque, batterie, ventilateurs, écran, et donnent en cas d'échec un **code d'erreur** que le support du constructeur demande."
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "La touche pour y entrer au démarrage dépend du constructeur et du modèle : elle s'affiche souvent sur l'écran de démarrage, sinon elle est dans la page d'assistance du modèle. **À vérifier sur le modèle.**",
         "Note le code d'échec, le numéro de série et le test qui a échoué : ce sont les informations qui permettent d'ouvrir le dossier ; la prise en charge dépend ensuite de la couverture, du diagnostic et du contrat du parc.",
         "Le numéro de série saisi sur le site du constructeur affiche l'état de la garantie, les pilotes et les mises à jour du firmware."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "materiel-pc#diagnostic:1",
      "type": "trou",
      "carte": 1,
      "t": "Note le code d'échec, le numéro de série et le test qui a échoué : ce sont les informations qui permettent d'ouvrir le dossier ; la prise en charge dépend ensuite de la couverture, du diagnostic et du contrat du parc.",
      "terme": "le code d'échec",
      "leurres": [
       "la couleur du boîtier",
       "l'heure de démarrage"
      ]
     }
    ],
    "source": [
     "Dell : diagnostics intégrés et étapes après un échec ; Lenovo : état de la garantie ; sites d'assistance Dell, HP et Lenovo : documentation de SupportAssist, HP PC Hardware Diagnostics et Lenovo Diagnostics ; pages de garantie des constructeurs."
    ],
    "umons": [
     "Dans une organisation, la garantie passe souvent par un contrat ou un fournisseur, avec une procédure et un interlocuteur désignés. Qui ouvre la demande, qui accueille le technicien, où sont les pièces de rechange : à vérifier sur place."
    ],
    "n": 8
   }
  ]
 },
 {
  "id": "depannage-distance",
  "page": "modules/depannage-distance.html",
  "titre": "Dépannage à distance",
  "quiz": "module-depannage-distance",
  "chapitres": [
   {
    "id": "choisir",
    "section": "choisir",
    "titre": "Choisir l'outil",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Trois familles d'outils, pour trois situations différentes :"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Outil",
         "Quand",
         "Ce qu'il faut"
        ],
        "lignes": [
         [
          "**Assistance rapide** (Quick Assist)",
          "L'utilisateur est devant son poste et accepte de partager son écran.",
          "Côté support : un compte Microsoft ou Microsoft Entra ID. Côté utilisateur : aucune authentification, il saisit un code. Passe par Internet (port 443)."
         ],
         [
          "**Bureau à distance** (RDP, `mstsc`)",
          "Se connecter à un poste ou un serveur avec un compte autorisé, par exemple pour administrer.",
          "Un poste hôte en édition Pro, Entreprise ou Éducation (pas Famille), le Bureau à distance activé, un compte autorisé, le port TCP 3389 joignable."
         ],
         [
          "**Outil de l'organisation** (par exemple Remote Help d'Intune)",
          "C'est souvent l'outil prévu en entreprise : contrôle d'accès, rôles, journal des sessions.",
          "À vérifier sur place."
         ]
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "La commande `mstsc` a une option `/noConsentPrompt` qui permet d'observer la session d'un utilisateur **sans son accord**. Qu'elle existe ne veut pas dire qu'on peut s'en servir : au service desk, on obtient toujours le consentement de l'utilisateur avant de voir son écran, sauf procédure écrite contraire."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Microsoft recommande aux organisations qui utilisent un autre outil, comme Remote Help, de désactiver ou de retirer Assistance rapide. Ne sois donc pas surpris s'il est absent des postes de l'UMONS."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "depannage-distance#choisir:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Outil",
       "Quand"
      ],
      "lignes": [
       [
        "**Assistance rapide** (Quick Assist)",
        "L'utilisateur est devant son poste et accepte de partager son écran."
       ],
       [
        "**Bureau à distance** (RDP, `mstsc`)",
        "Se connecter à un poste ou un serveur avec un compte autorisé, par exemple pour administrer."
       ],
       [
        "**Outil de l'organisation** (par exemple Remote Help d'Intune)",
        "C'est souvent l'outil prévu en entreprise : contrôle d'accès, rôles, journal des sessions."
       ]
      ]
     },
     {
      "k": "depannage-distance#choisir:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Outil",
       "Ce qu'il faut"
      ],
      "lignes": [
       [
        "**Assistance rapide** (Quick Assist)",
        "Côté support : un compte Microsoft ou Microsoft Entra ID. Côté utilisateur : aucune authentification, il saisit un code. Passe par Internet (port 443)."
       ],
       [
        "**Bureau à distance** (RDP, `mstsc`)",
        "Un poste hôte en édition Pro, Entreprise ou Éducation (pas Famille), le Bureau à distance activé, un compte autorisé, le port TCP 3389 joignable."
       ],
       [
        "**Outil de l'organisation** (par exemple Remote Help d'Intune)",
        "À vérifier sur place."
       ]
      ]
     },
     {
      "k": "depannage-distance#choisir:3",
      "type": "trou",
      "carte": 1,
      "t": "La commande mstsc a une option /noConsentPrompt qui permet d'observer la session d'un utilisateur sans son accord. Qu'elle existe ne veut pas dire qu'on peut s'en servir : au service desk, on obtient toujours le consentement de l'utilisateur avant de voir son écran, sauf procédure écrite contraire.",
      "terme": "sans son accord",
      "leurres": [
       "avec son accord",
       "après un redémarrage"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Use Quick Assist to help users (comptes, réseau, Remote Help) ; Microsoft Support : How to use Remote Desktop ; Microsoft Learn : Enable Remote Desktop on your PC (éditions) ; Microsoft Learn : mstsc, port d'écoute du Bureau à distance (3389 par défaut)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "assistance-rapide",
    "section": "assistance-rapide",
    "titre": "Assistance rapide pas à pas",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Libellés de l'interface française (ceux de la version française de la page Microsoft), avec l'anglais entre parenthèses. Avant d'ouvrir l'outil : ticket, identité vérifiée et accord explicite (§6)."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Toi (le support, helper)",
         "L'utilisateur (sharer)"
        ],
        "lignes": [
         [
          "1. Ouvre Assistance rapide et choisis **Aider quelqu'un** (Help someone). Un **code de sécurité à 6 chiffres**, valable un temps limité, s'affiche.",
          ""
         ],
         [
          "2. Donne-lui le code au téléphone.",
          "3. Ouvre Assistance rapide (raccourci Ctrl + Windows + Q), saisit le code dans **Code de l'assistant** (Code from assistant), puis **Envoyer** (Submit)."
         ],
         [
          "",
          "4. Clique sur **Autoriser** (Allow) pour autoriser la connexion et le partage d'écran."
         ],
         [
          "5. Tu vois l'écran : pointeur laser, annotation et conversation sont disponibles. Si tu dois agir, clique sur **Demander le contrôle** (Request control).",
          "6. Accepte (**Autoriser**) ou refuse. Il peut reprendre la main à tout moment avec **Annuler le contrôle** (Cancel control)."
         ],
         [
          "7. À la fin : **Quitter** (Leave).",
          "Ou lui-même : **Quitter**."
         ],
         [
          "8. Note la session dans le ticket : outil, heures, accord, actions, résultat (§6).",
          ""
         ]
        ]
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Avec le contrôle, tu as les **mêmes droits que l'utilisateur**, pas plus. Certaines invites (contrôle de compte d'utilisateur, UAC) demandent que **l'utilisateur** réponde lui-même.",
         "**Aucun journal** n'est créé sur ton poste ni sur celui de l'utilisateur. Microsoft garde seulement des données minimales (heures, erreurs, fonctions utilisées), au plus trois jours. La trace de la session, c'est donc **ton ticket**.",
         "Assistance rapide se trouve dans le menu Démarrer (Windows 11 : **Toutes les applications** ; Windows 10 : **Accessoires Windows**) ; sa version actuelle s'installe et se déploie depuis le Microsoft Store, et une organisation peut l'avoir retiré. Sa présence sur un poste donné se vérifie : ne la suppose pas."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "depannage-distance#assistance-rapide:1",
      "type": "trou",
      "carte": 2,
      "t": "Avec le contrôle, tu as les mêmes droits que l'utilisateur, pas plus. Certaines invites (contrôle de compte d'utilisateur, UAC) demandent que l'utilisateur réponde lui-même.",
      "terme": "mêmes droits que l'utilisateur",
      "leurres": [
       "droits d'administrateur du domaine",
       "droits du service desk"
      ]
     },
     {
      "k": "depannage-distance#assistance-rapide:2",
      "type": "trou",
      "carte": 2,
      "t": "Aucun journal n'est créé sur ton poste ni sur celui de l'utilisateur. Microsoft garde seulement des données minimales (heures, erreurs, fonctions utilisées), au plus trois jours. La trace de la session, c'est donc ton ticket.",
      "terme": "Aucun journal",
      "leurres": [
       "Un journal complet",
       "Un enregistrement vidéo"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Solve PC problems remotely using Quick Assist (étapes des deux côtés) ; Microsoft Learn : Use Quick Assist to help users (UAC, journalisation, installation) ; Microsoft Security : article du 15 mai 2024 (raccourci clavier)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "bureau-distance",
    "section": "bureau-distance",
    "titre": "Le Bureau à distance",
    "cartes": [
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Il doit être en édition **Pro**, **Entreprise** ou **Éducation** (ou un Windows Server) : une édition Famille ne peut pas recevoir de connexion. Le poste depuis lequel tu te connectes, lui, peut être de n'importe quelle édition, voire un autre système.",
         "Activation : **Paramètres → Système → Bureau à distance**, activer, puis confirmer. Le **nom du PC** affiché sur cette page sert à la connexion.",
         "Le service écoute par défaut sur le **port TCP 3389** (valeur `PortNumber` sous `HKLM\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server\\WinStations\\RDP-Tcp`). Dans une organisation, on ne change pas ce réglage soi-même."
        ]
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Option",
         "Effet"
        ],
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
      ]
     },
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "`Test-NetConnection … -Port 3389` (jour 5) dit si le port répond : s'il ne répond pas, inutile d'insister avec `mstsc`, la cause est le réseau, le pare-feu ou un Bureau à distance désactivé."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "depannage-distance#bureau-distance:1",
      "type": "trou",
      "carte": 0,
      "t": "Il doit être en édition Pro, Entreprise ou Éducation (ou un Windows Server) : une édition Famille ne peut pas recevoir de connexion. Le poste depuis lequel tu te connectes, lui, peut être de n'importe quelle édition, voire un autre système.",
      "terme": "Famille",
      "leurres": [
       "Pro",
       "Éducation"
      ]
     },
     {
      "k": "depannage-distance#bureau-distance:2",
      "type": "trou",
      "carte": 0,
      "t": "Le service écoute par défaut sur le port TCP 3389 (valeur PortNumber sous HKLM\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server\\WinStations\\RDP-Tcp). Dans une organisation, on ne change pas ce réglage soi-même.",
      "terme": "port TCP 3389",
      "leurres": [
       "port TCP 443",
       "port UDP 53"
      ]
     },
     {
      "k": "depannage-distance#bureau-distance:3",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Option",
       "Effet"
      ],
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
        "`/admin`",
        "Session d'administration d'un serveur."
       ]
      ]
     },
     {
      "k": "depannage-distance#bureau-distance:4",
      "type": "saisie",
      "carte": 1,
      "entetes": [
       "Option",
       "Effet"
      ],
      "lignes": [
       [
        "`/prompt`",
        "Demande les identifiants à la connexion."
       ],
       [
        "`/f`",
        "Plein écran."
       ],
       [
        "`/admin`",
        "Session d'administration d'un serveur."
       ]
      ]
     }
    ],
    "source": [
     "Microsoft Support : How to use Remote Desktop ; Microsoft Learn : Enable Remote Desktop on your PC (éditions hôtes), mstsc, Change Remote Desktop listening port, Test-NetConnection."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "powershell",
    "section": "powershell",
    "titre": "PowerShell à distance",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Pour lire une information sur un poste sans déranger l'utilisateur, PowerShell peut exécuter des commandes sur un autre ordinateur, si les deux machines ont été **configurées pour le travail à distance** (ce que décide l'organisation)."
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "`Enter-PSSession` ouvre une session **interactive** sur un seul ordinateur : l'invite affiche le nom de l'ordinateur distant, et chaque commande s'exécute là-bas.",
         "`Invoke-Command` exécute un bloc de commandes sur un ou plusieurs ordinateurs et rapporte le résultat."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "En stage, reste en **lecture** (afficher, jamais modifier) et seulement si ton tuteur te l'a montré : une commande lancée sur le mauvais poste agit pour de vrai."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "depannage-distance#powershell:1",
      "type": "trou",
      "carte": 1,
      "t": "Invoke-Command exécute un bloc de commandes sur un ou plusieurs ordinateurs et rapporte le résultat.",
      "terme": "Invoke-Command",
      "leurres": [
       "Enter-PSSession",
       "Get-WinEvent"
      ]
     },
     {
      "k": "depannage-distance#powershell:2",
      "type": "trou",
      "carte": 2,
      "t": "En stage, reste en lecture (afficher, jamais modifier) et seulement si ton tuteur te l'a montré : une commande lancée sur le mauvais poste agit pour de vrai.",
      "terme": "lecture",
      "leurres": [
       "écriture",
       "administration"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : about_Remote (Enter-PSSession, Invoke-Command) ; les prérequis sont dans about_Remote_Requirements."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "faux-support",
    "section": "faux-support",
    "titre": "Le faux support",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "En mai 2024, l'équipe de renseignement sur les menaces de Microsoft a publié l'analyse d'attaques où un groupe criminel, qu'elle nomme Storm-1811, appelait des employés en se faisant passer pour le support informatique, puis envoyait des messages Teams signés « Help Desk » ou « IT Support ». Le déroulé :"
       }
      ]
     },
     {
      "k": "o1",
      "parts": [
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "un appel ou un message « du support », pour une prétendue correction ;",
         "la demande d'ouvrir Assistance rapide avec Ctrl + Windows + Q et de saisir un code fourni par l'attaquant ;",
         "l'acceptation du partage d'écran, puis du contrôle total ;",
         "ensuite : téléchargement d'outils malveillants, faux formulaires qui volent des identifiants, et pour finir un rançongiciel."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Ce que Microsoft conseille aux utilisateurs : **n'autoriser un aidant que si l'on a soi-même contacté le support**, ne pas céder à quelqu'un qui invoque l'urgence, se déconnecter et signaler en cas de doute. Aux organisations : retirer Assistance rapide s'il n'est pas utilisé et former les utilisateurs."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "Ta propre pratique doit rendre ce conseil facile à suivre : c'est l'utilisateur qui a appelé, ou tu le rappelles sur un numéro connu de l'organisation ; tu expliques qui tu es et pourquoi tu demandes l'accès ; et tu ne demandes **jamais** de mot de passe ni de code reçu par SMS (jour 2)."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "depannage-distance#faux-support:1",
      "type": "ordre",
      "carte": 1,
      "items": [
       "un appel ou un message « du support », pour une prétendue correction ;",
       "la demande d'ouvrir Assistance rapide avec Ctrl + Windows + Q et de saisir un code fourni par l'attaquant ;",
       "l'acceptation du partage d'écran, puis du contrôle total ;",
       "ensuite : téléchargement d'outils malveillants, faux formulaires qui volent des identifiants, et pour finir un rançongiciel."
      ]
     },
     {
      "k": "depannage-distance#faux-support:2",
      "type": "trou",
      "carte": 2,
      "t": "Ce que Microsoft conseille aux utilisateurs : n'autoriser un aidant que si l'on a soi-même contacté le support, ne pas céder à quelqu'un qui invoque l'urgence, se déconnecter et signaler en cas de doute. Aux organisations : retirer Assistance rapide s'il n'est pas utilisé et former les utilisateurs.",
      "terme": "si l'on a soi-même contacté le support",
      "leurres": [
       "si l'appelant semble pressé",
       "si le code est court"
      ]
     }
    ],
    "source": [
     "Microsoft Security : Threat actors misusing Quick Assist in social engineering attacks leading to ransomware (15 mai 2024) ; Microsoft Learn : Use Quick Assist to help users (conseils de sécurité)."
    ],
    "umons": [],
    "n": 5
   },
   {
    "id": "deroule",
    "section": "deroule",
    "titre": "Une session de bout en bout",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Cette trame est une **méthode d'exercice**, qui applique le consentement et la traçabilité vus au jour 8 ; la procédure de la DSI passe avant."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Moment",
         "Ce que tu fais"
        ],
        "lignes": [
         [
          "**Avant**",
          "Ticket ouvert ; identité vérifiée selon la procédure ; tu expliques ce que tu vas voir et faire ; tu obtiens un accord **explicite** ; tu proposes de fermer les documents et messageries personnels."
         ],
         [
          "**Pendant**",
          "Tu regardes d'abord, tu ne demandes le contrôle que si c'est utile ; tu annonces chaque action (« j'ouvre les paramètres réseau ») ; tu laisses l'utilisateur répondre aux invites UAC et saisir ses mots de passe."
         ],
         [
          "**Après**",
          "Tu quittes la session (**Quitter**) et tu vérifies avec l'utilisateur que tout fonctionne ; tu notes dans le ticket l'outil, l'heure de début et de fin, l'accord obtenu, les actions faites et le résultat."
         ]
        ]
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "le poste n'a pas de réseau, ou ne démarre pas jusqu'à Windows ;",
         "le problème est matériel (écran, câble, périphérique, bruit, odeur) ;",
         "l'utilisateur refuse la prise en main, ou il n'est pas là pour donner son accord ;",
         "il faut des droits que tu n'as pas, ou la procédure l'impose."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "depannage-distance#deroule:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Moment",
       "Ce que tu fais"
      ],
      "lignes": [
       [
        "**Avant**",
        "Ticket ouvert ; identité vérifiée selon la procédure ; tu expliques ce que tu vas voir et faire ; tu obtiens un accord **explicite** ; tu proposes de fermer les documents et messageries personnels."
       ],
       [
        "**Pendant**",
        "Tu regardes d'abord, tu ne demandes le contrôle que si c'est utile ; tu annonces chaque action (« j'ouvre les paramètres réseau ») ; tu laisses l'utilisateur répondre aux invites UAC et saisir ses mots de passe."
       ],
       [
        "**Après**",
        "Tu quittes la session (**Quitter**) et tu vérifies avec l'utilisateur que tout fonctionne ; tu notes dans le ticket l'outil, l'heure de début et de fin, l'accord obtenu, les actions faites et le résultat."
       ]
      ]
     },
     {
      "k": "depannage-distance#deroule:2",
      "type": "ligne",
      "carte": 1,
      "entetes": [
       "Moment",
       "Ce que tu fais"
      ],
      "lignes": [
       [
        "**Avant**",
        "Ticket ouvert ; identité vérifiée selon la procédure ; tu expliques ce que tu vas voir et faire ; tu obtiens un accord **explicite** ; tu proposes de fermer les documents et messageries personnels."
       ],
       [
        "**Pendant**",
        "Tu regardes d'abord, tu ne demandes le contrôle que si c'est utile ; tu annonces chaque action (« j'ouvre les paramètres réseau ») ; tu laisses l'utilisateur répondre aux invites UAC et saisir ses mots de passe."
       ],
       [
        "**Après**",
        "Tu quittes la session (**Quitter**) et tu vérifies avec l'utilisateur que tout fonctionne ; tu notes dans le ticket l'outil, l'heure de début et de fin, l'accord obtenu, les actions faites et le résultat."
       ]
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Use Quick Assist to help users (accord de l'utilisateur, contrôle retirable, invites UAC, absence de journal sur les postes, d'où la note dans le ticket) ; Microsoft Support : Solve PC problems remotely using Quick Assist (fin de session). La trame et la liste « sur place » sont une méthode d'exercice, pas une norme : la procédure de la DSI passe avant (à vérifier sur place)."
    ],
    "umons": [],
    "n": 6
   }
  ]
 },
 {
  "id": "jira-quotidien",
  "page": "modules/jira-quotidien.html",
  "titre": "Jira Service Management au quotidien",
  "quiz": "module-jira-quotidien",
  "chapitres": [
   {
    "id": "files-filtres",
    "section": "files-filtres",
    "titre": "Files et filtres JQL",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Une **file** affiche les demandes qui satisfont un filtre. Une file montre des demandes selon leur type, leur statut ou une instruction JQL plus précise. Les agents peuvent affiner une vue par type de demande, statut ou personne assignée. Lis le nom de la file, ses filtres et la colonne de tri avant de décider lequel de ses tickets traiter."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "JQL (Jira Query Language) exprime le filtre. Cet exemple de lecture affiche les demandes sans personne assignée dont la catégorie de statut n’est pas terminée. Il place les demandes créées le plus tôt en haut. Utilise-le dans le périmètre de l’espace de test ou ajoute son filtre de projet dans une recherche plus large."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "jira-quotidien#files-filtres:1",
      "type": "trou",
      "carte": 1,
      "t": "JQL (Jira Query Language) exprime le filtre. Cet exemple de lecture affiche les demandes sans personne assignée dont la catégorie de statut n’est pas terminée. Il place les demandes créées le plus tôt en haut. Utilise-le dans le périmètre de l’espace de test ou ajoute son filtre de projet dans une recherche plus large.",
      "terme": "JQL",
      "leurres": [
       "SQL",
       "CSV"
      ]
     }
    ],
    "source": [
     "Atlassian : Files et filtres · Créer une file et utiliser JQL · Champs JQL · Opérateurs JQL · Mots-clés JQL (ORDER BY)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "sla",
    "section": "sla",
    "titre": "Lire un compteur SLA",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un SLA mesure le délai par rapport à un **objectif de service**. Lis d’abord son nom. La première réponse et la résolution peuvent être mesurées séparément. Dans Jira Service Management, les conditions définissent quand la mesure commence, s’arrête ou se met en pause. Le calendrier détermine quelles heures sont comptées."
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**En cours** : lis le temps restant dans le ticket ou la file. Compare-le à l’impact et aux consignes de priorisation du service.",
         "**En pause** : identifie la condition qui suspend le compteur. Une attente de réponse du client ne suspend le compteur que si elle a été configurée ainsi.",
         "**Objectif dépassé** : relève de quel objectif il s’agit. Indique la prochaine action ou transmets selon la procédure du service."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "jira-quotidien#sla:1",
      "type": "notion",
      "carte": 1,
      "items": [
       [
        "En cours",
        "lis le temps restant dans le ticket ou la file. Compare-le à l’impact et aux consignes de priorisation du service."
       ],
       [
        "En pause",
        "identifie la condition qui suspend le compteur. Une attente de réponse du client ne suspend le compteur que si elle a été configurée ainsi."
       ],
       [
        "Objectif dépassé",
        "relève de quel objectif il s’agit. Indique la prochaine action ou transmets selon la procédure du service."
       ]
      ]
     }
    ],
    "source": [
     "Atlassian : Lire les SLA · Configurer objectifs, conditions et calendrier · Conditions de début, pause et fin · Calendriers SLA."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "commentaires",
    "section": "commentaires",
    "titre": "Répondre au client et documenter",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "**Reply to customer** publie une réponse destinée au client. **Add internal note** ajoute une note que le client ne voit pas. Vérifie le canal et les pièces jointes avant d’envoyer."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Où écrire",
         "Quoi écrire"
        ],
        "lignes": [
         [
          "Résumé et description",
          "Service, symptôme, début, périmètre et message exact utile. Exemple fictif : « Impression indisponible dans la salle de test depuis 9 h, trois postes touchés »."
         ],
         [
          "Réponse au client",
          "Ce qui a été compris, la prochaine action et le suivi que tu peux assurer. Exemple : « Pouvez-vous préciser si d’autres postes sont touchés ? Je vérifie la file d’impression. »"
         ],
         [
          "Note interne",
          "Heure, test effectué, résultat, hypothèse ouverte, relais attendu. Garde les secrets et les données sans rapport avec le dépannage hors du ticket."
         ]
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "jira-quotidien#commentaires:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Où écrire",
       "Quoi écrire"
      ],
      "lignes": [
       [
        "Résumé et description",
        "Service, symptôme, début, périmètre et message exact utile. Exemple fictif : « Impression indisponible dans la salle de test depuis 9 h, trois postes touchés »."
       ],
       [
        "Réponse au client",
        "Ce qui a été compris, la prochaine action et le suivi que tu peux assurer. Exemple : « Pouvez-vous préciser si d’autres postes sont touchés ? Je vérifie la file d’impression. »"
       ],
       [
        "Note interne",
        "Heure, test effectué, résultat, hypothèse ouverte, relais attendu. Garde les secrets et les données sans rapport avec le dépannage hors du ticket."
       ]
      ]
     },
     {
      "k": "jira-quotidien#commentaires:2",
      "type": "trou",
      "carte": 0,
      "t": "Reply to customer publie une réponse destinée au client. Add internal note ajoute une note que le client ne voit pas. Vérifie le canal et les pièces jointes avant d’envoyer.",
      "terme": "Add internal note",
      "leurres": [
       "Reply to customer",
       "Link work item"
      ]
     }
    ],
    "source": [
     "Atlassian : Échanges avec le client et l’équipe · Décrire une demande et ajouter les éléments utiles."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "liens-tickets",
    "section": "liens-tickets",
    "titre": "Lier sans perdre le suivi",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Depuis un ticket, **Link work item** permet de rechercher un autre élément et de choisir le type de relation disponible. Utilise par exemple relates to pour un ticket lié ou is blocked by si une action dépend de cet autre ticket. Lis la relation depuis le ticket courant pour vérifier son sens."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Pour deux demandes qui semblent relever d’un même incident, lie-les à l’incident de référence s’il est identifié. Conserve dans chacune les éléments propres à l’utilisateur et note qui donne le prochain point de situation."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "jira-quotidien#liens-tickets:1",
      "type": "trou",
      "carte": 0,
      "t": "Depuis un ticket, Link work item permet de rechercher un autre élément et de choisir le type de relation disponible. Utilise par exemple relates to pour un ticket lié ou is blocked by si une action dépend de cet autre ticket. Lis la relation depuis le ticket courant pour vérifier son sens.",
      "terme": "Link work item",
      "leurres": [
       "Add internal note",
       "Reply to customer"
      ]
     }
    ],
    "source": [
     "Atlassian : Lier des tickets et choisir la relation · Sens des relations."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "connaissances",
    "section": "connaissances",
    "titre": "Articles et réponses types",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Si la base de connaissances est configurée, cherche un article depuis le ticket. Vérifie qu’il correspond au cas et regarde son indication de visibilité. Partage un article accessible au client dans la réponse externe. Cite un article interne en note d’équipe."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Une réponse type (canned response) insère un texte réutilisable dans l’éditeur. Atlassian documente des réponses personnelles et partagées ainsi que des champs qui peuvent être remplis automatiquement. Relis le texte inséré, précise l’action adaptée à cette demande, puis vérifie le canal avant de publier."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "jira-quotidien#connaissances:1",
      "type": "trou",
      "carte": 1,
      "t": "Une réponse type (canned response) insère un texte réutilisable dans l’éditeur. Atlassian documente des réponses personnelles et partagées ainsi que des champs qui peuvent être remplis automatiquement. Relis le texte inséré, précise l’action adaptée à cette demande, puis vérifie le canal avant de publier.",
      "terme": "réponse type",
      "leurres": [
       "note interne",
       "file d'attente"
      ]
     }
    ],
    "source": [
     "Atlassian : Visibilité des articles · Répondre avec un article · Insérer une réponse type · Créer une réponse type."
    ],
    "umons": [],
    "n": 5
   },
   {
    "id": "automatisations",
    "section": "automatisations",
    "titre": "Lire une automatisation",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Lis dans l’ordre : **déclencheur** (événement), **condition** (test éventuel), **action** (conséquence). Exemple fictif : à la création d’un ticket, si son type est « Incident d’impression », la règle ajoute une étiquette de suivi. Un ticket portant sur un compte déclenche l’évaluation mais ne remplit pas la condition."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Si le résultat attendu manque, relève le ticket, l’heure et l’effet observé. Si tu as accès au **journal d’audit de l’automatisation**, lis l’exécution et ses étapes. Sinon, transmets ces éléments à la personne habilitée. L’exercice se limite à la lecture."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "jira-quotidien#automatisations:1",
      "type": "trou",
      "carte": 0,
      "t": "Lis dans l’ordre : déclencheur (événement), condition (test éventuel), action (conséquence). Exemple fictif : à la création d’un ticket, si son type est « Incident d’impression », la règle ajoute une étiquette de suivi. Un ticket portant sur un compte déclenche l’évaluation mais ne remplit pas la condition.",
      "terme": "condition",
      "leurres": [
       "file",
       "priorité"
      ]
     }
    ],
    "source": [
     "Atlassian : Étapes d’une automatisation · Journal d’audit des automatisations."
    ],
    "umons": [],
    "n": 6
   }
  ]
 },
 {
  "id": "ad-support",
  "page": "modules/ad-support.html",
  "titre": "Active Directory pour le support",
  "quiz": "module-ad-support",
  "chapitres": [
   {
    "id": "structure",
    "section": "structure",
    "titre": "La structure de l'annuaire",
    "cartes": [
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Niveau",
         "Rôle"
        ],
        "lignes": [
         [
          "**Forêt**",
          "Ensemble de domaines qui partagent le même schéma (la liste des types d'objets et attributs) et la même configuration. C'est la limite de sécurité de plus haut niveau."
         ],
         [
          "**Domaine**",
          "Une partition de l'annuaire avec ses comptes, ses ordinateurs et ses stratégies, hébergée par des **contrôleurs de domaine** (DC)."
         ],
         [
          "**Unité d'organisation (OU)**",
          "Un conteneur à l'intérieur d'un domaine : sert à ranger, à appliquer des GPO et à déléguer des droits."
         ],
         [
          "**Objet**",
          "Un utilisateur, un ordinateur, un groupe, etc., décrit par des **attributs**."
         ],
         [
          "**Site**",
          "Représentation du réseau physique (sous-réseaux bien connectés) : aide les postes à choisir un DC proche et règle la réplication."
         ]
        ]
       }
      ]
     },
     {
      "k": "p1+l1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Plusieurs personnes peuvent avoir le même nom : on ne s'y fie pas. Les identifiants utiles :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**`sAMAccountName`** : l'identifiant de connexion « court » (`jdupont`) ; on le tape souvent précédé du nom NetBIOS du domaine (`LAB\\jdupont`).",
         "**`userPrincipalName`** (UPN) : l'identifiant au format courriel (`jdupont@lab.local`) ; s'il est synchronisé vers le cloud, il peut y servir d'identifiant, selon la synchronisation et le suffixe (un suffixe `.local` ne peut pas servir tel quel en ligne).",
         "**`distinguishedName`** (DN) : le chemin complet dans l'annuaire, par exemple `CN=Jean Dupont,OU=Personnel,DC=lab,DC=local` (nom et domaine fictifs). Il change quand on déplace l'objet.",
         "**`objectSID`** et **`objectGUID`** : identifiants uniques et stables ; les droits sont accordés au SID, pas au nom. Renommer un compte ne change ni l'un ni l'autre."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "astuce",
        "t": "Avant d'agir sur un compte, **confirme que c'est le bon** : identifiant, service, adresse de messagerie. Deux « J. Dupont » dans deux services, c'est un cas courant de mauvaise réinitialisation."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "ad-support#structure:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Niveau",
       "Rôle"
      ],
      "lignes": [
       [
        "**Forêt**",
        "Ensemble de domaines qui partagent le même schéma (la liste des types d'objets et attributs) et la même configuration. C'est la limite de sécurité de plus haut niveau."
       ],
       [
        "**Domaine**",
        "Une partition de l'annuaire avec ses comptes, ses ordinateurs et ses stratégies, hébergée par des **contrôleurs de domaine** (DC)."
       ],
       [
        "**Unité d'organisation (OU)**",
        "Un conteneur à l'intérieur d'un domaine : sert à ranger, à appliquer des GPO et à déléguer des droits."
       ],
       [
        "**Objet**",
        "Un utilisateur, un ordinateur, un groupe, etc., décrit par des **attributs**."
       ],
       [
        "**Site**",
        "Représentation du réseau physique (sous-réseaux bien connectés) : aide les postes à choisir un DC proche et règle la réplication."
       ]
      ]
     },
     {
      "k": "ad-support#structure:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Niveau",
       "Rôle"
      ],
      "lignes": [
       [
        "**Forêt**",
        "Ensemble de domaines qui partagent le même schéma (la liste des types d'objets et attributs) et la même configuration. C'est la limite de sécurité de plus haut niveau."
       ],
       [
        "**Domaine**",
        "Une partition de l'annuaire avec ses comptes, ses ordinateurs et ses stratégies, hébergée par des **contrôleurs de domaine** (DC)."
       ],
       [
        "**Unité d'organisation (OU)**",
        "Un conteneur à l'intérieur d'un domaine : sert à ranger, à appliquer des GPO et à déléguer des droits."
       ],
       [
        "**Objet**",
        "Un utilisateur, un ordinateur, un groupe, etc., décrit par des **attributs**."
       ],
       [
        "**Site**",
        "Représentation du réseau physique (sous-réseaux bien connectés) : aide les postes à choisir un DC proche et règle la réplication."
       ]
      ]
     },
     {
      "k": "ad-support#structure:3",
      "type": "notion",
      "carte": 1,
      "items": [
       [
        "`sAMAccountName`",
        "l'identifiant de connexion « court » (`jdupont`) ; on le tape souvent précédé du nom NetBIOS du domaine (`LAB\\jdupont`)."
       ],
       [
        "`userPrincipalName`",
        "(UPN) : l'identifiant au format courriel (`jdupont@lab.local`) ; s'il est synchronisé vers le cloud, il peut y servir d'identifiant, selon la synchronisation et le suffixe (un suffixe `.local` ne peut pas servir tel quel en ligne)."
       ],
       [
        "`distinguishedName`",
        "(DN) : le chemin complet dans l'annuaire, par exemple `CN=Jean Dupont,OU=Personnel,DC=lab,DC=local` (nom et domaine fictifs). Il change quand on déplace l'objet."
       ],
       [
        "`objectSID`",
        "et **`objectGUID`** : identifiants uniques et stables ; les droits sont accordés au SID, pas au nom. Renommer un compte ne change ni l'un ni l'autre."
       ]
      ]
     }
    ],
    "source": [],
    "umons": [],
    "n": 1
   },
   {
    "id": "dns-dc",
    "section": "dns-dc",
    "titre": "L'annuaire repose sur le DNS",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un poste ne « connaît » pas ses contrôleurs de domaine : il les **trouve par le DNS** grâce à des enregistrements de service (`SRV`), par exemple `_ldap._tcp.dc._msdcs.lab.local`. Le DNS du poste doit donc être celui du domaine (et non un serveur public). Microsoft recommande de vérifier le DNS en premier quand « le poste ne trouve pas le domaine » (module Réseau de base)."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "La première commande lance une **découverte** d'un contrôleur de domaine et affiche celui qui est trouvé (le résultat peut venir du cache ; `/force` impose une nouvelle découverte) : ce n'est pas forcément le DC qui a traité l'ouverture de session. La deuxième interroge le DNS sur les enregistrements SRV du domaine. La troisième fait une découverte de DC via PowerShell (module `ActiveDirectory`, installé sur le serveur ou avec les outils RSAT)."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "ad-support#dns-dc:1",
      "type": "trou",
      "carte": 0,
      "t": "Un poste ne « connaît » pas ses contrôleurs de domaine : il les trouve par le DNS grâce à des enregistrements de service (SRV), par exemple _ldap._tcp.dc._msdcs.lab.local. Le DNS du poste doit donc être celui du domaine (et non un serveur public). Microsoft recommande de vérifier le DNS en premier quand « le poste ne trouve pas le domaine » (module Réseau de base).",
      "terme": "par le DNS",
      "leurres": [
       "par le DHCP",
       "par diffusion"
      ]
     },
     {
      "k": "ad-support#dns-dc:2",
      "type": "trou",
      "carte": 0,
      "t": "Un poste ne « connaît » pas ses contrôleurs de domaine : il les trouve par le DNS grâce à des enregistrements de service (SRV), par exemple _ldap._tcp.dc._msdcs.lab.local. Le DNS du poste doit donc être celui du domaine (et non un serveur public). Microsoft recommande de vérifier le DNS en premier quand « le poste ne trouve pas le domaine » (module Réseau de base).",
      "terme": "SRV",
      "leurres": [
       "MX",
       "PTR"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Locating domain controllers (découverte, cache), Nltest (`/force`), dépannage de la localisation des DC, erreurs réseau à la jonction, Get-ADDomainController ; attributs de nommage (§1)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "kerberos",
    "section": "kerberos",
    "titre": "L'ouverture de session et Kerberos",
    "cartes": [
     {
      "k": "p1+o1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Dans un domaine, l'authentification utilise par défaut **Kerberos**. Version simplifiée :"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "Tu t'authentifies auprès du DC (mot de passe) : tu reçois un **ticket d'octroi de tickets** (TGT).",
         "Pour chaque service (partage, messagerie interne, serveur), tu présentes le TGT et obtiens un **ticket de service**, valable un temps limité.",
         "Le service lit ce ticket et décide, d'après tes **groupes** (dans ton jeton d'accès), si tu as le droit."
        ]
       }
      ]
     },
     {
      "k": "p2+l1",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Trois conséquences pratiques :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**L'heure compte.** Kerberos tolère par défaut un écart d'au plus 5 minutes entre le poste et le DC. Au-delà, l'authentification échoue avec des messages trompeurs. Les postes du domaine se synchronisent sur le DC (service Windows Time) ; un poste dont l'horloge dérive est un suspect à vérifier.",
         "**Les groupes sont lus à l'ouverture de session.** Ajouter quelqu'un à un groupe ne change pas son jeton en cours : le premier test est une **nouvelle ouverture de session, en contact avec un DC qui a reçu la modification** (sur le réseau ou le VPN de l'organisation) (jour 6). Si l'accès manque encore : tickets Kerberos en cache, connexion déjà ouverte au partage, droits de la ressource elle-même.",
         "**Hors connexion au DC** (par exemple sur un portable hors campus), Windows peut accepter la connexion à partir d'**informations mises en cache** : l'utilisateur ouvre sa session, mais les ressources du domaine ne répondent pas."
        ]
       }
      ]
     },
     {
      "k": "p3",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "`klist` affiche les tickets Kerberos de la session ; `klist purge` les efface (ils seront redemandés au besoin ; ne le fais que pour un test, jamais en pleine intervention de l'utilisateur) ; `w32tm /query /status` montre la source et l'état de l'heure ; `Test-ComputerSecureChannel` vérifie que le poste a toujours un **canal sécurisé** valide avec le domaine (il répond `True` ou `False`)."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "Si `Test-ComputerSecureChannel` répond `False`, le test du canal sécurisé a échoué : c'est la situation qui produit souvent, à l'ouverture de session, le message « la relation d'approbation entre cette station de travail et le domaine principal a échoué ». Avant de conclure à un compte ordinateur désynchronisé, vérifie le DNS et la joignabilité d'un DC. La réparation (`-Repair`, réinitialisation du mot de passe du compte ordinateur, ou nouvelle jonction) nécessite des droits que le service desk n'a pas toujours. **Ne retire pas et ne rejoins pas le poste au domaine sans procédure** : selon la façon de faire, l'objet ordinateur peut être recréé ailleurs, sans son OU ni ses groupes ; seule la réutilisation du même objet les conserve."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "ad-support#kerberos:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "Tu t'authentifies auprès du DC (mot de passe) : tu reçois un **ticket d'octroi de tickets** (TGT).",
       "Pour chaque service (partage, messagerie interne, serveur), tu présentes le TGT et obtiens un **ticket de service**, valable un temps limité.",
       "Le service lit ce ticket et décide, d'après tes **groupes** (dans ton jeton d'accès), si tu as le droit."
      ]
     },
     {
      "k": "ad-support#kerberos:2",
      "type": "trou",
      "carte": 0,
      "t": "Tu t'authentifies auprès du DC (mot de passe) : tu reçois un ticket d'octroi de tickets (TGT).",
      "terme": "ticket d'octroi de tickets",
      "leurres": [
       "ticket de service",
       "jeton d'accès"
      ]
     },
     {
      "k": "ad-support#kerberos:3",
      "type": "trou",
      "carte": 1,
      "t": "L'heure compte. Kerberos tolère par défaut un écart d'au plus 5 minutes entre le poste et le DC. Au-delà, l'authentification échoue avec des messages trompeurs. Les postes du domaine se synchronisent sur le DC (service Windows Time) ; un poste dont l'horloge dérive est un suspect à vérifier.",
      "terme": "5 minutes",
      "leurres": [
       "30 secondes",
       "1 heure"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : relation d'approbation rompue, réutilisation d'un compte ordinateur, Access tokens."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "comptes",
    "section": "comptes",
    "titre": "L'état d'un compte et les politiques",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "« Je n'arrive pas à me connecter » peut avoir cinq causes distinctes, avec des remèdes différents :"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "État",
         "Signification",
         "Remède"
        ],
        "lignes": [
         [
          "**Désactivé** (`Enabled = False`)",
          "Compte coupé (départ, suspension).",
          "Pas au service desk de le réactiver sans décision : vérifier la demande."
         ],
         [
          "**Verrouillé** (`LockedOut`)",
          "Trop d'échecs de mot de passe.",
          "Déverrouiller, puis chercher la source (jour 6)."
         ],
         [
          "**Expiré** (date d'expiration du compte)",
          "Compte à durée limitée (stagiaire, prestataire).",
          "Prolongation = décision du responsable."
         ],
         [
          "**Mot de passe expiré**",
          "Âge maximal dépassé.",
          "Changement de mot de passe (par l'utilisateur ou réinitialisation vérifiée)."
         ],
         [
          "**Horaires ou postes autorisés**",
          "Restrictions d'ouverture de session.",
          "Vérifier la restriction avant de conclure à une panne."
         ]
        ]
       }
      ]
     },
     {
      "k": "l1+p2",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Mot de passe** : longueur minimale, complexité, historique (anciens mots de passe interdits), âge maximal et minimal.",
         "**Verrouillage** : seuil d'échecs, durée du verrouillage, délai de réinitialisation du compteur d'échecs."
        ]
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "Elles s'appliquent par défaut à tout le domaine (stratégie de domaine par défaut) ; des **stratégies de mot de passe affinées** peuvent imposer des règles différentes à certains groupes (comptes à privilèges, par exemple). Conséquence : deux utilisateurs du même domaine peuvent avoir des règles différentes."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "astuce",
        "t": "Si l'audit est activé, les journaux de sécurité racontent l'histoire d'un compte : **4625** (échec d'ouverture de session, noté sur la machine où la tentative a eu lieu), **4740** (compte verrouillé, noté sur le DC ; son champ Caller Computer Name est un indice de la machine d'origine, qui peut manquer ou désigner un intermédiaire), **4771** (échec de pré-authentification Kerberos), **4724** (tentative de réinitialisation de mot de passe), **4767** (compte déverrouillé). Le support n'y a pas toujours accès : donne à l'équipe qui les consulte le **compte** et les **heures**."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "ad-support#comptes:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "État",
       "Signification"
      ],
      "lignes": [
       [
        "**Désactivé** (`Enabled = False`)",
        "Compte coupé (départ, suspension)."
       ],
       [
        "**Verrouillé** (`LockedOut`)",
        "Trop d'échecs de mot de passe."
       ],
       [
        "**Expiré** (date d'expiration du compte)",
        "Compte à durée limitée (stagiaire, prestataire)."
       ],
       [
        "**Mot de passe expiré**",
        "Âge maximal dépassé."
       ],
       [
        "**Horaires ou postes autorisés**",
        "Restrictions d'ouverture de session."
       ]
      ]
     },
     {
      "k": "ad-support#comptes:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "État",
       "Remède"
      ],
      "lignes": [
       [
        "**Désactivé** (`Enabled = False`)",
        "Pas au service desk de le réactiver sans décision : vérifier la demande."
       ],
       [
        "**Verrouillé** (`LockedOut`)",
        "Déverrouiller, puis chercher la source (jour 6)."
       ],
       [
        "**Expiré** (date d'expiration du compte)",
        "Prolongation = décision du responsable."
       ],
       [
        "**Mot de passe expiré**",
        "Changement de mot de passe (par l'utilisateur ou réinitialisation vérifiée)."
       ],
       [
        "**Horaires ou postes autorisés**",
        "Vérifier la restriction avant de conclure à une panne."
       ]
      ]
     },
     {
      "k": "ad-support#comptes:3",
      "type": "trou",
      "carte": 2,
      "t": "Si l'audit est activé, les journaux de sécurité racontent l'histoire d'un compte : 4625 (échec d'ouverture de session, noté sur la machine où la tentative a eu lieu), 4740 (compte verrouillé, noté sur le DC ; son champ Caller Computer Name est un indice de la machine d'origine, qui peut manquer ou désigner un intermédiaire), 4771 (échec de pré-authentification Kerberos), 4724 (tentative de réinitialisation de mot de passe), 4767 (compte déverrouillé). Le support n'y a pas toujours accès : donne à l'équipe qui les consulte le compte et les heures.",
      "terme": "4625",
      "leurres": [
       "1001",
       "6008"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : événements 4625, 4740, 4771, 4724, 4767."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "groupes",
    "section": "groupes",
    "titre": "Les groupes : AGDLP et jeton d'accès",
    "cartes": [
     {
      "k": "p1+l1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un groupe a un **type** et une **étendue**."
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Type** : sécurité (sert à donner des droits) ou distribution (liste de messagerie, sans droit).",
         "**Étendue** : domaine local (donne l'accès à des ressources de ce domaine), globale (rassemble des comptes d'un même domaine), universelle (à travers plusieurs domaines d'une forêt)."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Une façon classique de s'organiser : **AGDLP** — les **A**ccounts (comptes) vont dans des groupes **G**lobaux (par fonction : « Enseignants »), qui vont dans des groupes **DL** (domaine local) attachés à une ressource (« Partage-Compta-Lecture »), sur laquelle on met les **P**ermissions. Windows sait attribuer une autorisation au SID d'un utilisateur, mais la bonne pratique, celle d'AGDLP, est de passer par des groupes : on évite de donner un droit directement à une personne."
       }
      ]
     },
     {
      "k": "p3",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "Les groupes peuvent être **imbriqués** : être membre d'un groupe, c'est aussi hériter de ses groupes parents. D'où l'intérêt de lire les groupes effectifs et pas seulement les groupes directs :"
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "Ne supprime jamais un groupe, et ne vide pas un groupe, « pour nettoyer » : de nombreuses ressources y sont attachées, de façon souvent invisible. La suppression d'un objet est sérieuse ; l'annuaire peut avoir une corbeille, mais ne compte pas dessus."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "ad-support#groupes:1",
      "type": "trou",
      "carte": 0,
      "t": "Type : sécurité (sert à donner des droits) ou distribution (liste de messagerie, sans droit).",
      "terme": "distribution",
      "leurres": [
       "délégation",
       "réplication"
      ]
     },
     {
      "k": "ad-support#groupes:2",
      "type": "trou",
      "carte": 2,
      "t": "Les groupes peuvent être imbriqués : être membre d'un groupe, c'est aussi hériter de ses groupes parents. D'où l'intérêt de lire les groupes effectifs et pas seulement les groupes directs :",
      "terme": "imbriqués",
      "leurres": [
       "supprimés",
       "verrouillés"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Active Directory security groups (étendues des groupes, droits donnés à un groupe plutôt qu'à des personnes ; le sigle AGDLP est une convention), Get-ADPrincipalGroupMembership, Get-ADGroupMember, whoami."
    ],
    "umons": [],
    "n": 5
   },
   {
    "id": "replication",
    "section": "replication",
    "titre": "Réplication : pourquoi ça n'est pas instantané",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un domaine a généralement **plusieurs** contrôleurs. Chacun possède une copie de l'annuaire du domaine (en écriture, sauf les DC en lecture seule, ou RODC) ; les modifications faites sur l'un sont **répliquées** vers les autres. Entre des DC d'un même site, c'est rapide (de quelques secondes à quelques minutes) ; entre sites, cela suit un calendrier (par défaut toutes les 180 minutes, réglable) et peut prendre bien plus de temps."
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Un utilisateur dont tu viens de réinitialiser le mot de passe sur un DC peut se heurter à un échec s'il s'authentifie sur un autre DC qui n'a pas encore l'information. Pour les mots de passe et les verrouillages, Windows prévoit des mécanismes accélérés avec un DC particulier (l'émulateur de PDC), mais un léger décalage reste possible.",
         "Une GPO ou un groupe modifié met un peu de temps à apparaître partout."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "La conduite à tenir pour le support : **patienter quelques minutes** avant de conclure à un échec, vérifier sur quel DC on a agi et quel DC le poste découvre (`nltest /dsgetdc:` montre le DC découvert, pas celui qui a traité la session ni s'il a déjà reçu la modification), et signaler à l'équipe annuaire les décalages qui dépassent les délais attendus localement (à vérifier sur place) : elle dispose d'outils de contrôle de la réplication."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "ad-support#replication:1",
      "type": "trou",
      "carte": 2,
      "t": "La conduite à tenir pour le support : patienter quelques minutes avant de conclure à un échec, vérifier sur quel DC on a agi et quel DC le poste découvre (nltest /dsgetdc: montre le DC découvert, pas celui qui a traité la session ni s'il a déjà reçu la modification), et signaler à l'équipe annuaire les décalages qui dépassent les délais attendus localement (à vérifier sur place) : elle dispose d'outils de contrôle de la réplication.",
      "terme": "patienter quelques minutes",
      "leurres": [
       "redémarrer le contrôleur",
       "recréer le compte"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : modèle logique d'AD, réplication dans un site, intervalle entre sites."
    ],
    "umons": [
     "Combien de contrôleurs de domaine, sur quels sites, et quel est le délai de réplication attendu ? Quel DC le service desk interroge-t-il par défaut ? À vérifier sur place."
    ],
    "n": 6
   },
   {
    "id": "delegation",
    "section": "delegation",
    "titre": "Délégation et limites du service desk",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Dans un annuaire bien tenu, le service desk n'est **pas administrateur du domaine**. On lui délègue un petit nombre d'actions sur des OU précises (réinitialiser des mots de passe, déverrouiller des comptes, lire les propriétés), grâce à l'assistant de délégation de contrôle. Principe du **moindre privilège** : chacun a juste ce qu'il lui faut pour son travail."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Si un geste est refusé (« accès refusé »), vérifie d'abord le compte utilisé, l'OU de l'objet visé et la tâche demandée. Si l'action est bien hors de ta délégation, ce n'est pas un bug : tu la demandes à l'équipe habilitée, avec l'identifiant et la justification dans le ticket."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "**Vérifier → agir dans ce qui t'est délégué → tracer.** Rien en dehors de la délégation, même si une faille technique le permettrait."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "ad-support#delegation:1",
      "type": "trou",
      "carte": 2,
      "t": "Vérifier → agir dans ce qui t'est délégué → tracer. Rien en dehors de la délégation, même si une faille technique le permettrait.",
      "terme": "tracer",
      "leurres": [
       "improviser",
       "attendre"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Delegation of Control Wizard."
    ],
    "umons": [],
    "n": 7
   }
  ]
 },
 {
  "id": "m365-messagerie",
  "page": "modules/m365-messagerie.html",
  "titre": "Microsoft 365 et messagerie",
  "quiz": "module-m365-messagerie",
  "chapitres": [
   {
    "id": "deux-outlook",
    "section": "deux-outlook",
    "titre": "Deux Outlook pour Windows",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Il existe aujourd'hui l'**Outlook classique** (`outlook.exe`) et le **nouvel Outlook** (`olk.exe`), au design simplifié. Première question au téléphone : « Avez-vous un bouton Nouvel Outlook en haut à droite, et est-il activé ? »"
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Basculer** : dans l'Outlook classique, activer le bouton Try the new Outlook en haut à droite ; pour revenir, le désactiver dans le nouvel Outlook, qui rouvre alors la version classique. Au premier passage, le nouvel Outlook propose d'importer les paramètres.",
         "**Fichiers PST** : le nouvel Outlook peut en ouvrir, mais il faut que l'Outlook classique soit aussi installé, dans la même architecture (32 ou 64 bits).",
         "**Dossiers publics** : leur prise en charge est limitée dans le nouvel Outlook ; quelqu'un qui en dépend reste sur le classique.",
         "Dans l'Outlook classique, un compte **POP** range ses éléments dans un fichier **PST** (emplacement courant : `Documents\\Outlook Files`) ; un compte **IMAP**, Exchange, Microsoft 365 ou Outlook.com utilise un fichier **OST**, copie hors connexion de la boîte."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "m365-messagerie#deux-outlook:1",
      "type": "trou",
      "carte": 0,
      "t": "Il existe aujourd'hui l'Outlook classique (outlook.exe) et le nouvel Outlook (olk.exe), au design simplifié. Première question au téléphone : « Avez-vous un bouton Nouvel Outlook en haut à droite, et est-il activé ? »",
      "terme": "olk.exe",
      "leurres": [
       "teams.exe",
       "onedrive.exe"
      ]
     },
     {
      "k": "m365-messagerie#deux-outlook:2",
      "type": "trou",
      "carte": 1,
      "t": "Fichiers PST : le nouvel Outlook peut en ouvrir, mais il faut que l'Outlook classique soit aussi installé, dans la même architecture (32 ou 64 bits).",
      "terme": "l'Outlook classique",
      "leurres": [
       "Outlook sur le web",
       "Microsoft Teams"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Getting started with the new Outlook for Windows ; Open and find items in an Outlook Data File (.pst) ; Create an Outlook Data File (.pst) et Open or import items from an offline Outlook Data File (.ost) (POP en PST ; IMAP, Exchange et Outlook.com en OST)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "commutateurs",
    "section": "commutateurs",
    "titre": "Démarrer Outlook pour dépanner",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "On lance Outlook avec un **commutateur** depuis Windows + R. Un seul à la fois : Microsoft ne prend pas en charge plusieurs commutateurs ensemble."
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Outlook classique",
         "Effet"
        ],
        "lignes": [
         [
          "`outlook.exe /safe`",
          "Mode sans échec : sans volet de lecture ni personnalisations, compléments (add-ins COM) désactivés. Si Outlook marche ainsi, un complément est suspect."
         ],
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
          "Remet les vues par défaut : les vues personnalisées sont **perdues** (préviens l'utilisateur)."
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
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Le nouvel Outlook a ses propres options, avec deux tirets : `olk.exe --safe` (démarrage réduit, sans PST, S/MIME, mode hors connexion ni compléments web), `olk.exe --profile nom`, et `olk.exe --reset`, qui **supprime tous les fichiers locaux** et remet l'application comme au premier lancement."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "m365-messagerie#commutateurs:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Outlook classique",
       "Effet"
      ],
      "lignes": [
       [
        "`outlook.exe /safe`",
        "Mode sans échec : sans volet de lecture ni personnalisations, compléments (add-ins COM) désactivés. Si Outlook marche ainsi, un complément est suspect."
       ],
       [
        "`outlook.exe /resetnavpane`",
        "Vide et régénère le volet des dossiers du profil courant."
       ],
       [
        "`outlook.exe /cleanviews`",
        "Remet les vues par défaut : les vues personnalisées sont **perdues** (préviens l'utilisateur)."
       ],
       [
        "`outlook.exe /profiles`",
        "Affiche le choix du profil au démarrage."
       ]
      ]
     },
     {
      "k": "m365-messagerie#commutateurs:2",
      "type": "saisie",
      "carte": 0,
      "entetes": [
       "Outlook classique",
       "Effet"
      ],
      "lignes": [
       [
        "`outlook.exe /safe`",
        "Mode sans échec : sans volet de lecture ni personnalisations, compléments (add-ins COM) désactivés. Si Outlook marche ainsi, un complément est suspect."
       ],
       [
        "`outlook.exe /resetnavpane`",
        "Vide et régénère le volet des dossiers du profil courant."
       ],
       [
        "`outlook.exe /profiles`",
        "Affiche le choix du profil au démarrage."
       ]
      ]
     },
     {
      "k": "m365-messagerie#commutateurs:3",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Outlook classique",
       "Effet"
      ],
      "lignes": [
       [
        "`outlook.exe /safe`",
        "Mode sans échec : sans volet de lecture ni personnalisations, compléments (add-ins COM) désactivés. Si Outlook marche ainsi, un complément est suspect."
       ],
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
        "Remet les vues par défaut : les vues personnalisées sont **perdues** (préviens l'utilisateur)."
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
     }
    ],
    "source": [
     "Microsoft Support : Command-line switches for Microsoft Office products (section Outlook et nouvel Outlook)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "boite-partagee",
    "section": "boite-partagee",
    "titre": "Boîte partagée : voir n'est pas envoyer",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Une boîte partagée permet à un groupe de suivre et d'envoyer des courriels depuis une adresse commune (secrétariat, helpdesk) ; les réponses semblent venir de la boîte, pas de la personne. Trois droits distincts :"
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Droit",
         "Ce qu'il permet"
        ],
        "lignes": [
         [
          "**Accès total** (Full Access)",
          "Ouvrir la boîte, lire, créer et modifier des éléments. **Pas** envoyer à lui seul."
         ],
         [
          "**Envoyer en tant que** (Send As)",
          "Envoyer comme si le message venait de la boîte."
         ],
         [
          "**Envoyer de la part de** (Send on Behalf)",
          "Envoyer « de la part de » la boîte (le nom de la personne apparaît). Se règle en PowerShell (`Set-Mailbox -GrantSendOnBehalfTo`), pas dans le centre d'administration."
         ]
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Ce sont des droits distincts : l'accès au contenu d'un côté, la façon d'envoyer de l'autre. Pour un fonctionnement normal, Microsoft indique qu'il faut **Accès total et Envoyer en tant que** ; une organisation peut aussi préférer **Envoyer de la part de**, qui s'affiche autrement chez le destinataire (à vérifier sur place). Avec l'accès total seul, on ne peut pas envoyer depuis la boîte. Quelqu'un qui « voit la boîte mais ne peut pas répondre » a souvent le premier sans le second : tu recueilles l'adresse de la boîte, le message d'erreur, et tu transmets à l'équipe qui gère les droits, avec la validation prévue par la procédure."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "m365-messagerie#boite-partagee:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Droit",
       "Ce qu'il permet"
      ],
      "lignes": [
       [
        "**Accès total** (Full Access)",
        "Ouvrir la boîte, lire, créer et modifier des éléments. **Pas** envoyer à lui seul."
       ],
       [
        "**Envoyer en tant que** (Send As)",
        "Envoyer comme si le message venait de la boîte."
       ],
       [
        "**Envoyer de la part de** (Send on Behalf)",
        "Envoyer « de la part de » la boîte (le nom de la personne apparaît). Se règle en PowerShell (`Set-Mailbox -GrantSendOnBehalfTo`), pas dans le centre d'administration."
       ]
      ]
     },
     {
      "k": "m365-messagerie#boite-partagee:2",
      "type": "ligne",
      "carte": 1,
      "entetes": [
       "Droit",
       "Ce qu'il permet"
      ],
      "lignes": [
       [
        "**Accès total** (Full Access)",
        "Ouvrir la boîte, lire, créer et modifier des éléments. **Pas** envoyer à lui seul."
       ],
       [
        "**Envoyer en tant que** (Send As)",
        "Envoyer comme si le message venait de la boîte."
       ],
       [
        "**Envoyer de la part de** (Send on Behalf)",
        "Envoyer « de la part de » la boîte (le nom de la personne apparaît). Se règle en PowerShell (`Set-Mailbox -GrantSendOnBehalfTo`), pas dans le centre d'administration."
       ]
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Shared mailboxes in Exchange Online."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "teams",
    "section": "teams",
    "titre": "Teams : le cache, avec prudence",
    "cartes": [
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "Microsoft déconseille de vider le cache pour des **messages manquants**, un historique qui ne se charge pas, un canal absent ou des compteurs de notifications faux : le cache contient les **journaux de diagnostic** dont l'équipe aura besoin. Dans ces cas, on escalade sans rien effacer."
       }
      ]
     },
     {
      "k": "p1+o1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Pour d'autres soucis du client (affichage, connexion du client), le nouveau Teams sous Windows se réinitialise de deux façons :"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Paramètres → Applications → Applications installées → Microsoft Teams → Options avancées → Réinitialiser** : les données de l'application sont supprimées, personnalisations comprises.",
         "Ou, Teams fermé : Windows + R, `%userprofile%\\appdata\\local\\Packages\\MSTeams_8wekyb3d8bbwe\\LocalCache\\Microsoft\\MSTeams`, supprimer tout le contenu, relancer Teams (le premier démarrage peut être plus long)."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Pour l'ancien client Teams (« classique ») : `%appdata%\\Microsoft\\Teams`, même principe."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "m365-messagerie#teams:1",
      "type": "trou",
      "carte": 0,
      "t": "Microsoft déconseille de vider le cache pour des messages manquants, un historique qui ne se charge pas, un canal absent ou des compteurs de notifications faux : le cache contient les journaux de diagnostic dont l'équipe aura besoin. Dans ces cas, on escalade sans rien effacer.",
      "terme": "messages manquants",
      "leurres": [
       "mots de passe oubliés",
       "écrans noirs"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Clear the Teams client cache."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "onedrive",
    "section": "onedrive",
    "titre": "OneDrive : place disque et réinitialisation",
    "cartes": [
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Icône",
         "Signification"
        ],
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
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Libérer de l'espace** (clic droit) repasse un fichier en ligne seulement : il reste dans OneDrive. C'est la bonne réponse à « mon disque est plein ».",
         "**Supprimer** un fichier, même en ligne seulement, le supprime de OneDrive **partout**. Il reste récupérable dans la corbeille OneDrive pendant un temps limité : jusqu'à 30 jours pour un compte personnel ; 93 jours pour un compte professionnel ou scolaire, sauf si l'administrateur a changé ce réglage (à vérifier sur place)."
        ]
       }
      ]
     },
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "À taper dans Windows + R. Si Windows ne trouve pas le chemin : `C:\\Program Files\\Microsoft OneDrive\\onedrive.exe /reset`, puis `C:\\Program Files (x86)\\Microsoft OneDrive\\onedrive.exe /reset`. Relance ensuite OneDrive depuis le menu Démarrer. Microsoft précise qu'on ne perd **aucune donnée** : les paramètres sont remis à zéro et une synchronisation complète suit ; les dossiers choisis en synchronisation sélective sont à re-sélectionner."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "m365-messagerie#onedrive:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Icône",
       "Signification"
      ],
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
     },
     {
      "k": "m365-messagerie#onedrive:2",
      "type": "trou",
      "carte": 1,
      "t": "Libérer de l'espace (clic droit) repasse un fichier en ligne seulement : il reste dans OneDrive. C'est la bonne réponse à « mon disque est plein ».",
      "terme": "Libérer de l'espace",
      "leurres": [
       "Supprimer",
       "Déplacer"
      ]
     },
     {
      "k": "m365-messagerie#onedrive:3",
      "type": "trou",
      "carte": 1,
      "t": "Supprimer un fichier, même en ligne seulement, le supprime de OneDrive partout. Il reste récupérable dans la corbeille OneDrive pendant un temps limité : jusqu'à 30 jours pour un compte personnel ; 93 jours pour un compte professionnel ou scolaire, sauf si l'administrateur a changé ce réglage (à vérifier sur place).",
      "terme": "partout",
      "leurres": [
       "seulement sur ce poste",
       "nulle part"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Save disk space with OneDrive Files On-Demand for Windows ; Reset OneDrive ; Restore deleted files or folders in OneDrive (durées de la corbeille)."
    ],
    "umons": [],
    "n": 5
   },
   {
    "id": "mfa",
    "section": "mfa",
    "titre": "MFA : pourquoi on tape un nombre",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Avec la **correspondance de nombres**, la page de connexion affiche un nombre que l'utilisateur doit saisir dans Microsoft Authenticator pour approuver. Elle est active pour toutes les notifications d'Authenticator et l'utilisateur ne peut pas la désactiver. Exception : si Teams ou Outlook tournent sur le même appareil qu'Authenticator, il peut parfois simplement approuver ou refuser ; depuis un navigateur, la saisie du nombre est toujours demandée."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "Un utilisateur qui reçoit une demande d'approbation alors qu'il n'est pas en train de se connecter ne doit **pas** l'approuver : quelqu'un d'autre connaît peut-être son mot de passe. C'est un signalement de sécurité (jour 7, cas 4)."
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Microsoft classe comme **résistantes à l'hameçonnage** : Windows Hello Entreprise, les clés de sécurité et passkeys FIDO2 (y compris dans Authenticator), l'authentification par certificat, Platform Credential pour macOS ; et recommande de les utiliser.",
         "La MFA « traditionnelle » (SMS, code par courriel, application d'authentification) reste exposée à l'**hameçonnage à distance**.",
         "Le **Temporary Access Pass** fait partie des méthodes prévues par Microsoft Entra (utile quand l'utilisateur a perdu son téléphone) ; s'il est utilisé à l'UMONS et par qui, c'est à vérifier sur place."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "m365-messagerie#mfa:1",
      "type": "trou",
      "carte": 0,
      "t": "Avec la correspondance de nombres, la page de connexion affiche un nombre que l'utilisateur doit saisir dans Microsoft Authenticator pour approuver. Elle est active pour toutes les notifications d'Authenticator et l'utilisateur ne peut pas la désactiver. Exception : si Teams ou Outlook tournent sur le même appareil qu'Authenticator, il peut parfois simplement approuver ou refuser ; depuis un navigateur, la saisie du nombre est toujours demandée.",
      "terme": "correspondance de nombres",
      "leurres": [
       "vérification par SMS",
       "code par courriel"
      ]
     },
     {
      "k": "m365-messagerie#mfa:2",
      "type": "trou",
      "carte": 2,
      "t": "La MFA « traditionnelle » (SMS, code par courriel, application d'authentification) reste exposée à l'hameçonnage à distance.",
      "terme": "hameçonnage à distance",
      "leurres": [
       "panne de courant",
       "perte de licence"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : How number matching works in MFA push notifications for Authenticator ; Microsoft Entra authentication methods."
    ],
    "umons": [],
    "n": 6
   }
  ]
 },
 {
  "id": "support-windows",
  "page": "modules/support-windows.html",
  "titre": "Support poste Windows",
  "quiz": "module-support-windows",
  "chapitres": [
   {
    "id": "axes",
    "section": "axes",
    "titre": "Quatre axes pour localiser une panne",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Avant de lancer la moindre commande, pose quatre questions. Chacune donne un **indice** à moindre coût : elle rend une famille de causes plus probable, sans la prouver (un essai sur un autre poste ou hors réseau change d'ailleurs plusieurs conditions à la fois) :"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Test",
         "Si le problème disparaît…",
         "…la cause est plutôt"
        ],
        "lignes": [
         [
          "Un **autre utilisateur** ouvre une session sur le même poste",
          "oui",
          "le **profil**, les droits, la licence ou les réglages propres à l'utilisateur"
         ],
         [
          "Le **même utilisateur** ouvre une session sur un autre poste",
          "oui",
          "le **poste** (matériel, Windows, logiciel)"
         ],
         [
          "Le poste démarre en **mode sans échec**",
          "oui",
          "un **pilote**, un service ou une application tierce"
         ],
         [
          "Le poste est **hors réseau** (câble ou Wi-Fi coupé)",
          "oui",
          "le **réseau**, un partage, une stratégie, un service distant"
         ]
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "**Changer une seule chose à la fois**, puis vérifier. Si tu changes trois réglages et que « ça marche », tu ne sais plus ce qui a réparé, ni quoi noter dans le ticket."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "support-windows#axes:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Test",
       "…la cause est plutôt"
      ],
      "lignes": [
       [
        "Un **autre utilisateur** ouvre une session sur le même poste",
        "le **profil**, les droits, la licence ou les réglages propres à l'utilisateur"
       ],
       [
        "Le **même utilisateur** ouvre une session sur un autre poste",
        "le **poste** (matériel, Windows, logiciel)"
       ],
       [
        "Le poste démarre en **mode sans échec**",
        "un **pilote**, un service ou une application tierce"
       ],
       [
        "Le poste est **hors réseau** (câble ou Wi-Fi coupé)",
        "le **réseau**, un partage, une stratégie, un service distant"
       ]
      ]
     },
     {
      "k": "support-windows#axes:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "…la cause est plutôt",
       "Test"
      ],
      "lignes": [
       [
        "le **profil**, les droits, la licence ou les réglages propres à l'utilisateur",
        "Un **autre utilisateur** ouvre une session sur le même poste"
       ],
       [
        "le **poste** (matériel, Windows, logiciel)",
        "Le **même utilisateur** ouvre une session sur un autre poste"
       ],
       [
        "un **pilote**, un service ou une application tierce",
        "Le poste démarre en **mode sans échec**"
       ],
       [
        "le **réseau**, un partage, une stratégie, un service distant",
        "Le poste est **hors réseau** (câble ou Wi-Fi coupé)"
       ]
      ]
     },
     {
      "k": "support-windows#axes:3",
      "type": "trou",
      "carte": 1,
      "t": "Changer une seule chose à la fois, puis vérifier. Si tu changes trois réglages et que « ça marche », tu ne sais plus ce qui a réparé, ni quoi noter dans le ticket.",
      "terme": "une seule chose à la fois",
      "leurres": [
       "tous les réglages d'un coup",
       "deux choses à la fois"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Windows startup settings (mode sans échec). Le tableau est une méthode d'orientation, pas une norme."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "demarrage",
    "section": "demarrage",
    "titre": "La chaîne de démarrage",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Le démarrage est une chaîne : chaque maillon passe la main au suivant, donc **l'endroit où ça s'arrête** oriente vers un maillon, sans le prouver : vérifie d'abord l'écran et le câble avant de conclure à une panne du POST."
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Étape",
         "Ce qui se passe",
         "Symptôme si elle échoue"
        ],
        "lignes": [
         [
          "1. Alimentation",
          "Le courant arrive, la carte mère démarre.",
          "Aucune LED, aucun ventilateur."
         ],
         [
          "2. Firmware (UEFI/BIOS) et test de démarrage (POST)",
          "Le matériel de base est testé : processeur, mémoire, affichage.",
          "Ventilateurs qui tournent mais pas d'image ni de logo (écran et câble vérifiés), bips, LED de diagnostic."
         ],
         [
          "3. Recherche d'un disque de démarrage",
          "Le firmware lit l'ordre de démarrage et appelle le gestionnaire de démarrage de Windows.",
          "Message du type « aucun périphérique de démarrage », ou retour répété au firmware."
         ],
         [
          "4. Chargement de Windows",
          "Le système et les pilotes de démarrage sont chargés (logo Windows).",
          "Redémarrage en boucle, « Réparation automatique », écran bleu."
         ],
         [
          "5. Ouverture de session",
          "Authentification, chargement du profil, stratégies, programmes de démarrage.",
          "Profil temporaire, écran noir après la connexion, grande lenteur."
         ]
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Les étapes 1 et 2 relèvent du **matériel**, l'étape 3 du firmware, avant Windows : le simulateur de pannes de l'atelier t'entraîne à les reconnaître (LED, bips, pièce témoin). Les étapes 3 à 5 relèvent de Windows et de ses outils de récupération (WinRE, jour 4)."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "**BitLocker.** Sur un poste chiffré, un changement de matériel ou de réglage du firmware peut faire demander la **clé de récupération** au démarrage. Ne désactive pas le démarrage sécurisé ni le TPM « pour essayer » : suis la procédure et demande la clé au bon endroit (jour 9)."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "support-windows#demarrage:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Étape",
       "Symptôme si elle échoue"
      ],
      "lignes": [
       [
        "1. Alimentation",
        "Aucune LED, aucun ventilateur."
       ],
       [
        "2. Firmware (UEFI/BIOS) et test de démarrage (POST)",
        "Ventilateurs qui tournent mais pas d'image ni de logo (écran et câble vérifiés), bips, LED de diagnostic."
       ],
       [
        "3. Recherche d'un disque de démarrage",
        "Message du type « aucun périphérique de démarrage », ou retour répété au firmware."
       ],
       [
        "4. Chargement de Windows",
        "Redémarrage en boucle, « Réparation automatique », écran bleu."
       ],
       [
        "5. Ouverture de session",
        "Profil temporaire, écran noir après la connexion, grande lenteur."
       ]
      ]
     },
     {
      "k": "support-windows#demarrage:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Étape",
       "Ce qui se passe"
      ],
      "lignes": [
       [
        "1. Alimentation",
        "Le courant arrive, la carte mère démarre."
       ],
       [
        "2. Firmware (UEFI/BIOS) et test de démarrage (POST)",
        "Le matériel de base est testé : processeur, mémoire, affichage."
       ],
       [
        "3. Recherche d'un disque de démarrage",
        "Le firmware lit l'ordre de démarrage et appelle le gestionnaire de démarrage de Windows."
       ],
       [
        "4. Chargement de Windows",
        "Le système et les pilotes de démarrage sont chargés (logo Windows)."
       ],
       [
        "5. Ouverture de session",
        "Authentification, chargement du profil, stratégies, programmes de démarrage."
       ]
      ]
     },
     {
      "k": "support-windows#demarrage:3",
      "type": "trou",
      "carte": 2,
      "t": "BitLocker. Sur un poste chiffré, un changement de matériel ou de réglage du firmware peut faire demander la clé de récupération au démarrage. Ne désactive pas le démarrage sécurisé ni le TPM « pour essayer » : suis la procédure et demande la clé au bon endroit (jour 9).",
      "terme": "clé de récupération",
      "leurres": [
       "mot de passe administrateur",
       "code PIN du BIOS"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Advanced troubleshooting for Windows boot problems (phases du démarrage), Windows RE, BitLocker recovery overview ; ASUS : absence d'affichage (exemple constructeur)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "journaux",
    "section": "journaux",
    "titre": "Lire les journaux",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "L'Observateur d'événements (`eventvwr`) regroupe les **journaux Windows** : Application, Sécurité, Installation, Système. Chaque événement a une **source**, un **ID** et un **niveau** (critique, erreur, avertissement, information). Le réflexe : se placer sur l'**heure du problème**, filtrer par niveau « critique » et « erreur », lire les événements juste avant l'incident."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "astuce",
        "t": "Un événement isolé n'est pas une preuve : cherche la **répétition** et la **coïncidence avec l'heure du problème**. Le Moniteur de fiabilité (`perfmon /rel`) montre sur une frise les plantages, mises à jour et installations enregistrés : pratique pour dire « ça a commencé après telle mise à jour » (sur un poste neuf, la frise est encore presque vide)."
       }
      ]
     },
     {
      "k": "p3+t1",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "Dans `-FilterHashtable`, `Level` vaut 1 (critique), 2 (erreur), 3 (avertissement) ou 4 (information). Quelques événements à connaître :"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Journal · ID",
         "Ce qu'il indique"
        ],
        "lignes": [
         [
          "Système · **41** (Kernel-Power)",
          "Le système a redémarré sans s'être arrêté proprement : coupure de courant, blocage, écran bleu, bouton maintenu."
         ],
         [
          "Système · **6008**",
          "Le dernier arrêt était inattendu (avec la date)."
         ],
         [
          "Système · **1001** (BugCheck)",
          "Un écran bleu a eu lieu : le message contient le code d'arrêt."
         ],
         [
          "Application · **1000** (Application Error)",
          "Une application a planté : nom du programme et du module fautif."
         ]
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "support-windows#journaux:1",
      "type": "paires",
      "carte": 2,
      "entetes": [
       "Journal · ID",
       "Ce qu'il indique"
      ],
      "lignes": [
       [
        "Système · **41** (Kernel-Power)",
        "Le système a redémarré sans s'être arrêté proprement : coupure de courant, blocage, écran bleu, bouton maintenu."
       ],
       [
        "Système · **6008**",
        "Le dernier arrêt était inattendu (avec la date)."
       ],
       [
        "Système · **1001** (BugCheck)",
        "Un écran bleu a eu lieu : le message contient le code d'arrêt."
       ],
       [
        "Application · **1000** (Application Error)",
        "Une application a planté : nom du programme et du module fautif."
       ]
      ]
     },
     {
      "k": "support-windows#journaux:2",
      "type": "ligne",
      "carte": 2,
      "entetes": [
       "Journal · ID",
       "Ce qu'il indique"
      ],
      "lignes": [
       [
        "Système · **41** (Kernel-Power)",
        "Le système a redémarré sans s'être arrêté proprement : coupure de courant, blocage, écran bleu, bouton maintenu."
       ],
       [
        "Système · **6008**",
        "Le dernier arrêt était inattendu (avec la date)."
       ],
       [
        "Système · **1001** (BugCheck)",
        "Un écran bleu a eu lieu : le message contient le code d'arrêt."
       ],
       [
        "Application · **1000** (Application Error)",
        "Une application a planté : nom du programme et du module fautif."
       ]
      ]
     },
     {
      "k": "support-windows#journaux:3",
      "type": "trou",
      "carte": 1,
      "t": "Un événement isolé n'est pas une preuve : cherche la répétition et la coïncidence avec l'heure du problème. Le Moniteur de fiabilité (perfmon /rel) montre sur une frise les plantages, mises à jour et installations enregistrés : pratique pour dire « ça a commencé après telle mise à jour » (sur un poste neuf, la frise est encore presque vide).",
      "terme": "répétition",
      "leurres": [
       "gravité",
       "couleur"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Get-WinEvent, événement 41 (Kernel-Power), perfmon, arrêts inattendus d'applications et de services."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "ecran-bleu",
    "section": "ecran-bleu",
    "titre": "L'écran bleu : noter, pas deviner",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un écran bleu (bugcheck) est un arrêt volontaire de Windows quand il détecte une erreur dont il ne peut pas se remettre. Il affiche un **code d'arrêt** (en majuscules, comme `CRITICAL_PROCESS_DIED`) et parfois un nom de fichier. C'est la meilleure information que tu aies : **note-la mot pour mot** (photo de l'écran si besoin)."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Démarche : (1) noter le code et l'heure ; (2) demander ce qui a changé juste avant (mise à jour, nouveau matériel, nouveau logiciel) ; (3) lire les événements 41 et 1001 ; (4) selon la piste, tester la mémoire (`mdsched.exe`), l'état du disque, les fichiers système (`DISM` puis `sfc`, jour 4) ; (5) si un pilote est suspecté, démarrer en mode sans échec et le revenir en arrière ou le désinstaller."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Code d'arrêt",
         "Piste raisonnable (à confirmer, pas à affirmer)"
        ],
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
         ],
         [
          "`KERNEL_SECURITY_CHECK_FAILURE`, `SYSTEM_SERVICE_EXCEPTION`, `IRQL_NOT_LESS_OR_EQUAL`",
          "Codes distincts, aux causes variées ; un pilote ou un logiciel de bas niveau récemment installé ou mis à jour fait partie des pistes, que l'analyse du vidage confirme ou non."
         ]
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "Un `HealthStatus` « Healthy » n'est pas une garantie : un disque qui commence à lâcher peut encore se déclarer sain. S'il y a des erreurs de disque dans les journaux (source « Disk » ou « Ntfs »), **sauvegarde avant tout** et escalade."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "support-windows#ecran-bleu:1",
      "type": "ligne",
      "carte": 2,
      "entetes": [
       "Code d'arrêt",
       "Piste raisonnable (à confirmer, pas à affirmer)"
      ],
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
     },
     {
      "k": "support-windows#ecran-bleu:2",
      "type": "trou",
      "carte": 1,
      "t": "Démarche : (1) noter le code et l'heure ; (2) demander ce qui a changé juste avant (mise à jour, nouveau matériel, nouveau logiciel) ; (3) lire les événements 41 et 1001 ; (4) selon la piste, tester la mémoire (mdsched.exe), l'état du disque, les fichiers système (DISM puis sfc, jour 4) ; (5) si un pilote est suspecté, démarrer en mode sans échec et le revenir en arrière ou le désinstaller.",
      "terme": "noter le code et l'heure",
      "leurres": [
       "redémarrer aussitôt",
       "réinstaller Windows"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Bug check code reference, conditions de création d'un vidage."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "lenteur",
    "section": "lenteur",
    "titre": "La lenteur : trouver le goulot",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "« Mon PC est lent » n'est pas un symptôme, c'est un ressenti. Transforme-le en mesure : **qu'est-ce qui est saturé ?** Le Gestionnaire des tâches (Ctrl + Maj + Échap), ouvert **pendant** le symptôme, le montre. Les causes du tableau sont des hypothèses à vérifier par la mesure."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Ce qui est saturé",
         "Causes fréquentes",
         "À faire"
        ],
        "lignes": [
         [
          "**Disque** à 100 % en continu",
          "Mise à jour ou analyse antivirus en cours, disque mécanique, disque en fin de vie, mémoire insuffisante qui force à écrire sur le disque.",
          "Identifier le processus, attendre la fin d'une tâche normale, contrôler l'état du disque, escalader si les erreurs persistent."
         ],
         [
          "**Mémoire** proche de 100 %",
          "Trop d'applications ouvertes, onglets de navigateur, fuite de mémoire d'une application.",
          "Fermer ou redémarrer l'application fautive ; si c'est chronique, signaler que la machine manque de mémoire."
         ],
         [
          "**Processeur** à 100 %",
          "Processus bloqué, analyse, mise à jour, logiciel indésirable.",
          "Repérer le processus (colonne processeur), comprendre à quoi il sert avant de le terminer."
         ],
         [
          "Rien n'est saturé, mais l'**ouverture de session** est longue",
          "Trop de programmes au démarrage, profil volumineux, lecteur réseau ou stratégie qui attend un serveur injoignable.",
          "Onglet « Applications de démarrage » ; tester hors réseau pour voir si la durée change."
         ]
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "Ne termine jamais un processus que tu ne reconnais pas sans avoir cherché ce qu'il est : certains sont des composants de Windows ou de sécurité. Dans le doute, note son nom et escalade."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "support-windows#lenteur:1",
      "type": "ligne",
      "carte": 1,
      "entetes": [
       "Ce qui est saturé",
       "Causes fréquentes"
      ],
      "lignes": [
       [
        "**Disque** à 100 % en continu",
        "Mise à jour ou analyse antivirus en cours, disque mécanique, disque en fin de vie, mémoire insuffisante qui force à écrire sur le disque."
       ],
       [
        "**Mémoire** proche de 100 %",
        "Trop d'applications ouvertes, onglets de navigateur, fuite de mémoire d'une application."
       ],
       [
        "**Processeur** à 100 %",
        "Processus bloqué, analyse, mise à jour, logiciel indésirable."
       ],
       [
        "Rien n'est saturé, mais l'**ouverture de session** est longue",
        "Trop de programmes au démarrage, profil volumineux, lecteur réseau ou stratégie qui attend un serveur injoignable."
       ]
      ]
     },
     {
      "k": "support-windows#lenteur:2",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Ce qui est saturé",
       "À faire"
      ],
      "lignes": [
       [
        "**Disque** à 100 % en continu",
        "Identifier le processus, attendre la fin d'une tâche normale, contrôler l'état du disque, escalader si les erreurs persistent."
       ],
       [
        "**Mémoire** proche de 100 %",
        "Fermer ou redémarrer l'application fautive ; si c'est chronique, signaler que la machine manque de mémoire."
       ],
       [
        "**Processeur** à 100 %",
        "Repérer le processus (colonne processeur), comprendre à quoi il sert avant de le terminer."
       ],
       [
        "Rien n'est saturé, mais l'**ouverture de session** est longue",
        "Onglet « Applications de démarrage » ; tester hors réseau pour voir si la durée change."
       ]
      ]
     },
     {
      "k": "support-windows#lenteur:3",
      "type": "trou",
      "carte": 2,
      "t": "Ne termine jamais un processus que tu ne reconnais pas sans avoir cherché ce qu'il est : certains sont des composants de Windows ou de sécurité. Dans le doute, note son nom et escalade.",
      "terme": "escalade",
      "leurres": [
       "termine-le",
       "redémarre le poste"
      ]
     }
    ],
    "source": [],
    "umons": [],
    "n": 5
   },
   {
    "id": "applications",
    "section": "applications",
    "titre": "Une application qui plante",
    "cartes": [
     {
      "k": "o1",
      "parts": [
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Reproduire et noter** : message exact, moment, déjà arrivé ? Le plantage est-il visible dans le journal Application (ID 1000) ?",
         "**Un autre utilisateur ?** Si l'application marche pour un autre compte, c'est le profil (réglages de l'application) : voir jour 4.",
         "**Réparer l'application** : Paramètres → Applications → Applications installées → l'application → Options avancées (ou Modifier) → Réparer, puis seulement Réinitialiser (qui efface les données locales de l'application : prévenir l'utilisateur).",
         "**Démarrage minimal** : un logiciel tiers (antivirus, utilitaire) entre en conflit ? Note d'abord ce qui est activé, puis démarre avec les seuls services Microsoft (`msconfig` → Services → « Masquer tous les services Microsoft » → « Tout désactiver ») et désactive aussi les applications de démarrage (onglet Démarrage → Ouvrir le Gestionnaire des tâches). Réactive ensuite les éléments un par un, ou par moitiés ; **remets le démarrage normal à la fin**, d'après ce que tu as noté.",
         "**Mises à jour de l'application et de Windows** : un correctif existe peut-être déjà."
        ]
       }
      ]
     },
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "`winget list` énumère les applications installées (si le Programme d'installation d'application, qui fournit `winget`, est présent) ; `Get-HotFix` liste les correctifs connus de la classe `Win32_QuickFixEngineering`, ce qui peut être incomplet : l'historique de Windows Update (Paramètres → Windows Update → Historique des mises à jour) complète. Deux façons de répondre à « qu'est-ce qui a changé ? »."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "support-windows#applications:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "**Reproduire et noter** : message exact, moment, déjà arrivé ? Le plantage est-il visible dans le journal Application (ID 1000) ?",
       "**Un autre utilisateur ?** Si l'application marche pour un autre compte, c'est le profil (réglages de l'application) : voir jour 4.",
       "**Réparer l'application** : Paramètres → Applications → Applications installées → l'application → Options avancées (ou Modifier) → Réparer, puis seulement Réinitialiser (qui efface les données locales de l'application : prévenir l'utilisateur).",
       "**Démarrage minimal** : un logiciel tiers (antivirus, utilitaire) entre en conflit ? Note d'abord ce qui est activé, puis démarre avec les seuls services Microsoft (`msconfig` → Services → « Masquer tous les services Microsoft » → « Tout désactiver ») et désactive aussi les applications de démarrage (onglet Démarrage → Ouvrir le Gestionnaire des tâches). Réactive ensuite les éléments un par un, ou par moitiés ; **remets le démarrage normal à la fin**, d'après ce que tu as noté.",
       "**Mises à jour de l'application et de Windows** : un correctif existe peut-être déjà."
      ]
     },
     {
      "k": "support-windows#applications:2",
      "type": "trou",
      "carte": 0,
      "t": "Réparer l'application : Paramètres → Applications → Applications installées → l'application → Options avancées (ou Modifier) → Réparer, puis seulement Réinitialiser (qui efface les données locales de l'application : prévenir l'utilisateur).",
      "terme": "Réinitialiser",
      "leurres": [
       "Désinstaller",
       "Mettre à jour"
      ]
     }
    ],
    "source": [
     "Microsoft Support : How to perform a clean boot in Windows ; Microsoft Learn : winget list, Get-HotFix."
    ],
    "umons": [
     "Dans un parc géré, l'installation, la désinstallation et la réparation d'applications passent souvent par un outil central (catalogue de logiciels, déploiement automatique). Ce que le service desk a le droit de faire lui-même : à vérifier sur place."
    ],
    "n": 6
   }
  ]
 },
 {
  "id": "reseau-base",
  "page": "modules/reseau-base.html",
  "titre": "Réseau de base",
  "quiz": "module-reseau-base",
  "chapitres": [
   {
    "id": "couches",
    "section": "couches",
    "titre": "Les couches : ranger les pannes",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un échange réseau se décrit en couches empilées ; chaque couche s'appuie sur celle d'en dessous. Pour le dépannage, retiens quatre étages du modèle TCP/IP (le modèle OSI, à sept couches, sert surtout de vocabulaire) :"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Étage",
         "Rôle",
         "Exemples",
         "Outil de test"
        ],
        "lignes": [
         [
          "**Application**",
          "Le service que l'on veut utiliser.",
          "HTTP/HTTPS, DNS, SMB, SMTP, RDP",
          "Navigateur, `Test-NetConnection -Port`"
         ],
         [
          "**Transport**",
          "Conversations entre programmes, identifiées par un port.",
          "TCP, UDP",
          "`Test-NetConnection -Port`, `netstat`"
         ],
         [
          "**Internet** (réseau)",
          "Adresser et acheminer entre réseaux.",
          "IPv4, IPv6, ICMP",
          "`ping`, `tracert`, `route print`"
         ],
         [
          "**Liaison** (accès réseau)",
          "Liaison locale : câble, Wi-Fi, adresses physiques (MAC).",
          "Ethernet, Wi-Fi (802.11), VLAN",
          "Voyants, `Get-NetAdapter`, `arp -a`"
         ]
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "La logique de dépannage en découle : **du bas vers le haut** (le câble branché, l'adresse correcte, la passerelle joignable, un nom qui se résout, un port ouvert), en s'arrêtant à la première étape qui échoue. C'est la méthode « du plus proche au plus lointain » du jour 5."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "reseau-base#couches:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Étage",
       "Rôle"
      ],
      "lignes": [
       [
        "**Application**",
        "Le service que l'on veut utiliser."
       ],
       [
        "**Transport**",
        "Conversations entre programmes, identifiées par un port."
       ],
       [
        "**Internet** (réseau)",
        "Adresser et acheminer entre réseaux."
       ],
       [
        "**Liaison** (accès réseau)",
        "Liaison locale : câble, Wi-Fi, adresses physiques (MAC)."
       ]
      ]
     },
     {
      "k": "reseau-base#couches:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Étage",
       "Outil de test"
      ],
      "lignes": [
       [
        "**Application**",
        "Navigateur, `Test-NetConnection -Port`"
       ],
       [
        "**Transport**",
        "`Test-NetConnection -Port`, `netstat`"
       ],
       [
        "**Internet** (réseau)",
        "`ping`, `tracert`, `route print`"
       ],
       [
        "**Liaison** (accès réseau)",
        "Voyants, `Get-NetAdapter`, `arp -a`"
       ]
      ]
     },
     {
      "k": "reseau-base#couches:3",
      "type": "trou",
      "carte": 1,
      "t": "La logique de dépannage en découle : du bas vers le haut (le câble branché, l'adresse correcte, la passerelle joignable, un nom qui se résout, un port ouvert), en s'arrêtant à la première étape qui échoue. C'est la méthode « du plus proche au plus lointain » du jour 5.",
      "terme": "du bas vers le haut",
      "leurres": [
       "du haut vers le bas",
       "au hasard"
      ]
     }
    ],
    "source": [
     "RFC 1122 (« Requirements for Internet Hosts — Communication Layers ») pour la pile TCP/IP ; Microsoft Learn pour les cmdlets `Test-NetConnection`, `Get-NetAdapter`, `Resolve-DnsName`."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "adresses",
    "section": "adresses",
    "titre": "Adresses, masques et passerelle",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Une adresse IPv4 s'écrit sur 32 bits, en quatre nombres de 0 à 255. Elle est toujours accompagnée d'un **masque**, qui dit quelle partie désigne le réseau et laquelle désigne la machine. Deux écritures du même masque : `255.255.255.0` ou `/24` (24 bits à 1, notation CIDR)."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "**Règle d'or :** deux machines sont dans le **même réseau** si, une fois le masque appliqué, leurs adresses donnent le même numéro de réseau. Dans ce cas, sur un même lien local, elles se parlent directement. Sinon, dans le cas courant d'un poste dont la seule sortie est la route par défaut, elles passent par la **passerelle par défaut** (le routeur), qui doit être, elle, dans le même réseau que la machine. Une route plus précise (`route print`) peut passer avant."
       }
      ]
     },
     {
      "k": "p3+l1",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "Prenons `192.168.10.77/26`. Le masque /26 laisse 6 bits pour les machines : un « bloc » de 2^6 = 64 adresses. Les blocs commencent à 0, 64, 128, 192. Le 77 tombe dans le bloc 64–127 :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "adresse du **réseau** : `192.168.10.64` (première adresse du bloc) ;",
         "adresse de **diffusion** (broadcast) : `192.168.10.127` (dernière) ;",
         "machines utilisables : `.65` à `.126`, soit 64 − 2 = **62**."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "« J'ai une adresse en 169.254.x.x » (poste en DHCP) = « je n'ai pas obtenu de bail DHCP », sans dire pourquoi. « J'ai une adresse valide mais pas d'accès hors du réseau local » = pense **passerelle** (absente, mauvaise, ou hors du réseau de la machine)."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Plage",
         "Nom",
         "Remarque"
        ],
        "lignes": [
         [
          "`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`",
          "Adresses privées (RFC 1918)",
          "Non routées sur Internet. Pour sortir, un **NAT** à la frontière peut les traduire (souvent plusieurs postes partagent une même adresse publique) ; sur un réseau isolé, il n'y en a pas besoin."
         ],
         [
          "`169.254.0.0/16`",
          "Lien local automatique (APIPA, RFC 3927)",
          "Un poste Windows en configuration automatique s'en donne une quand il n'a pas obtenu de bail DHCP utilisable : la cause reste à chercher (câble, VLAN, relais, serveur)."
         ],
         [
          "`127.0.0.0/8`",
          "Boucle locale",
          "`127.0.0.1` : la machine elle-même ; teste la pile réseau locale."
         ]
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "reseau-base#adresses:1",
      "type": "trou",
      "carte": 3,
      "t": "« J'ai une adresse en 169.254.x.x » (poste en DHCP) = « je n'ai pas obtenu de bail DHCP », sans dire pourquoi. « J'ai une adresse valide mais pas d'accès hors du réseau local » = pense passerelle (absente, mauvaise, ou hors du réseau de la machine).",
      "terme": "passerelle",
      "leurres": [
       "DNS",
       "DHCP"
      ]
     },
     {
      "k": "reseau-base#adresses:2",
      "type": "paires",
      "carte": 4,
      "entetes": [
       "Plage",
       "Nom"
      ],
      "lignes": [
       [
        "`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`",
        "Adresses privées (RFC 1918)"
       ],
       [
        "`169.254.0.0/16`",
        "Lien local automatique (APIPA, RFC 3927)"
       ],
       [
        "`127.0.0.0/8`",
        "Boucle locale"
       ]
      ]
     }
    ],
    "source": [
     "IETF : RFC 1918 (adressage privé), RFC 3022 (NAT), RFC 3927 (lien local IPv4), RFC 4632 (CIDR), RFC 3021 (/31), RFC 1122 § 3.3.1 (remise directe ou passerelle) ; Microsoft Learn : route. IPv6 : RFC 4291 (adressage, fe80::/10), RFC 3849 (2001:db8::/32 pour la documentation)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "dns",
    "section": "dns",
    "titre": "Le DNS : le répertoire des noms",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "On tape un nom (`example.org`), les machines se parlent avec des adresses. Le **DNS** fait la traduction. Le poste interroge son serveur DNS (donné par le DHCP ou configuré) ; celui-ci répond depuis son cache ou interroge d'autres serveurs."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Type",
         "Contenu"
        ],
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
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Chaque réponse porte une durée de vie (**TTL**) : pendant ce temps, les caches la gardent. Après un changement côté serveur, un poste peut donc encore utiliser l'ancienne réponse ; `ipconfig /flushdns` vide le cache du poste."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "astuce",
        "t": "**Le test qui sépare DNS et réseau :** si `ping` d'une adresse répond mais que le nom donne « hôte introuvable », le réseau marche et la résolution échoue : vérifie le serveur DNS du poste et le suffixe. Si le nom se résout mais que le ping expire, compare l'adresse obtenue (IPv4 ou IPv6 ?) avec celle qui répond, et pense au filtrage de l'ICMP. Interroge alors un autre serveur DNS pour comparer : `nslookup example.org adresse-du-serveur`."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "reseau-base#dns:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Type",
       "Contenu"
      ],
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
     },
     {
      "k": "reseau-base#dns:2",
      "type": "ligne",
      "carte": 1,
      "entetes": [
       "Type",
       "Contenu"
      ],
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
     },
     {
      "k": "reseau-base#dns:3",
      "type": "trou",
      "carte": 2,
      "t": "Chaque réponse porte une durée de vie (TTL) : pendant ce temps, les caches la gardent. Après un changement côté serveur, un poste peut donc encore utiliser l'ancienne réponse ; ipconfig /flushdns vide le cache du poste.",
      "terme": "ipconfig /flushdns",
      "leurres": [
       "ipconfig /renew",
       "ipconfig /release"
      ]
     },
     {
      "k": "reseau-base#dns:4",
      "type": "trou",
      "carte": 3,
      "t": "Le test qui sépare DNS et réseau : si ping d'une adresse répond mais que le nom donne « hôte introuvable », le réseau marche et la résolution échoue : vérifie le serveur DNS du poste et le suffixe. Si le nom se résout mais que le ping expire, compare l'adresse obtenue (IPv4 ou IPv6 ?) avec celle qui répond, et pense au filtrage de l'ICMP. Interroge alors un autre serveur DNS pour comparer : nslookup example.org adresse-du-serveur.",
      "terme": "la résolution échoue",
      "leurres": [
       "le câble est débranché",
       "la passerelle est fausse"
      ]
     }
    ],
    "source": [
     "IETF : RFC 1034 et RFC 1035 (DNS), RFC 2606 (`example.org`, nom réservé aux exemples) ; Microsoft Learn : Resolve-DnsName, nslookup, dépannage du client DNS."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "dhcp",
    "section": "dhcp",
    "titre": "Le DHCP : la distribution des adresses",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Le **DHCP** donne automatiquement à un poste : une adresse, un masque, la passerelle, les serveurs DNS, pour une durée appelée **bail**. Les quatre messages (« DORA ») : Discover (le poste cherche un serveur, en diffusion), Offer (offre), Request (demande), Acknowledge (confirmation). À la moitié du bail, le poste tente de le renouveler."
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Le poste écoute sur le **port UDP 68**, le serveur sur le **port UDP 67**.",
         "La première demande (Discover) est une **diffusion** : elle ne franchit pas un routeur sans **relais DHCP**, donc un réseau sans relais ni serveur local ne donne pas d'adresse. Le renouvellement d'un bail, lui, se fait normalement en direct avec le serveur.",
         "Une réservation lie une adresse à l'identifiant du client, en général son adresse MAC (pratique pour une imprimante)."
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "Deux appareils qui reçoivent la même adresse (**conflit d'adresses**) : cela arrive quand quelqu'un fixe une adresse à la main dans la plage distribuée par le DHCP. Windows prévient d'un conflit ; l'issue est de chercher l'appareil qui l'utilise, pas de changer au hasard."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "reseau-base#dhcp:1",
      "type": "trou",
      "carte": 1,
      "t": "Le poste écoute sur le port UDP 68, le serveur sur le port UDP 67.",
      "terme": "port UDP 68",
      "leurres": [
       "port TCP 80",
       "port UDP 53"
      ]
     },
     {
      "k": "reseau-base#dhcp:2",
      "type": "trou",
      "carte": 1,
      "t": "La première demande (Discover) est une diffusion : elle ne franchit pas un routeur sans relais DHCP, donc un réseau sans relais ni serveur local ne donne pas d'adresse. Le renouvellement d'un bail, lui, se fait normalement en direct avec le serveur.",
      "terme": "relais DHCP",
      "leurres": [
       "serveur DNS",
       "pare-feu"
      ]
     },
     {
      "k": "reseau-base#dhcp:3",
      "type": "trou",
      "carte": 2,
      "t": "Deux appareils qui reçoivent la même adresse (conflit d'adresses) : cela arrive quand quelqu'un fixe une adresse à la main dans la plage distribuée par le DHCP. Windows prévient d'un conflit ; l'issue est de chercher l'appareil qui l'utilise, pas de changer au hasard.",
      "terme": "conflit d'adresses",
      "leurres": [
       "bail expiré",
       "diffusion"
      ]
     }
    ],
    "source": [
     "IETF : RFC 2131 (DHCP : diffusion, relais, renouvellement, identifiant client) ; Microsoft Learn : ipconfig."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "ports",
    "section": "ports",
    "titre": "Les ports : choisir la bonne porte",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Une adresse désigne la machine, un **port** désigne le service. Un pare-feu peut laisser passer un port et en bloquer un autre : « je joins la machine mais pas le service » est un problème de port, pas d'adresse."
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Service",
         "Port",
         "Service",
         "Port"
        ],
        "lignes": [
         [
          "HTTP / HTTPS",
          "TCP 80 / 443",
          "SSH",
          "TCP 22"
         ],
         [
          "DNS",
          "UDP et TCP 53",
          "Bureau à distance (RDP)",
          "TCP 3389"
         ],
         [
          "DHCP (serveur / client)",
          "UDP 67 / 68",
          "Partages Windows (SMB)",
          "TCP 445"
         ],
         [
          "Kerberos",
          "TCP et UDP 88",
          "LDAP / LDAPS",
          "TCP 389 / 636"
         ],
         [
          "Messagerie sortante",
          "TCP 25, 587",
          "Heure (NTP)",
          "UDP 123"
         ]
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "Un `ping` qui ne répond pas ne prouve pas qu'une machine est éteinte : un pare-feu peut bloquer l'**ICMP** tout en laissant passer le service. Et un ping qui répond ne prouve pas que le service fonctionne : teste le port."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "reseau-base#ports:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Service",
       "Port"
      ],
      "lignes": [
       [
        "HTTP / HTTPS",
        "TCP 80 / 443"
       ],
       [
        "DNS",
        "UDP et TCP 53"
       ],
       [
        "DHCP (serveur / client)",
        "UDP 67 / 68"
       ],
       [
        "Kerberos",
        "TCP et UDP 88"
       ],
       [
        "Messagerie sortante",
        "TCP 25, 587"
       ]
      ]
     },
     {
      "k": "reseau-base#ports:2",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Service",
       "Port"
      ],
      "lignes": [
       [
        "SSH",
        "TCP 22"
       ],
       [
        "Bureau à distance (RDP)",
        "TCP 3389"
       ],
       [
        "Partages Windows (SMB)",
        "TCP 445"
       ],
       [
        "LDAP / LDAPS",
        "TCP 389 / 636"
       ],
       [
        "Heure (NTP)",
        "UDP 123"
       ]
      ]
     },
     {
      "k": "reseau-base#ports:3",
      "type": "trou",
      "carte": 2,
      "t": "Un ping qui ne répond pas ne prouve pas qu'une machine est éteinte : un pare-feu peut bloquer l'ICMP tout en laissant passer le service. Et un ping qui répond ne prouve pas que le service fonctionne : teste le port.",
      "terme": "ICMP",
      "leurres": [
       "TCP",
       "DHCP"
      ]
     }
    ],
    "source": [
     "IANA : Service Name and Transport Protocol Port Number Registry ; Microsoft Learn : Test-NetConnection."
    ],
    "umons": [],
    "n": 5
   },
   {
    "id": "local",
    "section": "local",
    "titre": "Réseau local : commutateur, VLAN, Wi-Fi",
    "cartes": [
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Un **commutateur** (switch) relie les machines d'un réseau local et apprend quelle adresse MAC se trouve sur quelle prise ; un concentrateur (hub) répète tout à tous et n'existe plus guère.",
         "Un **VLAN** découpe un commutateur en plusieurs réseaux logiques séparés (norme IEEE 802.1Q) : un poste dans le mauvais VLAN obtient une mauvaise adresse ou n'accède pas aux ressources. C'est l'équipe réseau qui gère les VLAN ; toi, tu repères le symptôme (« adresse d'un autre réseau que celle des voisins »).",
         "Le **Wi-Fi** (IEEE 802.11) est une liaison partagée par radio : signal faible, interférences, trop d'appareils. Dans une organisation, l'authentification se fait souvent par compte individuel (IEEE 802.1X), comme eduroam (voir jour 5)."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "reseau-base#local:1",
      "type": "trou",
      "carte": 0,
      "t": "Un VLAN découpe un commutateur en plusieurs réseaux logiques séparés (norme IEEE 802.1Q) : un poste dans le mauvais VLAN obtient une mauvaise adresse ou n'accède pas aux ressources. C'est l'équipe réseau qui gère les VLAN ; toi, tu repères le symptôme (« adresse d'un autre réseau que celle des voisins »).",
      "terme": "VLAN",
      "leurres": [
       "bail DHCP",
       "serveur DNS"
      ]
     },
     {
      "k": "reseau-base#local:2",
      "type": "trou",
      "carte": 0,
      "t": "Un commutateur (switch) relie les machines d'un réseau local et apprend quelle adresse MAC se trouve sur quelle prise ; un concentrateur (hub) répète tout à tous et n'existe plus guère.",
      "terme": "commutateur",
      "leurres": [
       "routeur",
       "pare-feu"
      ]
     }
    ],
    "source": [
     "IEEE : 802.1Q (VLAN), 802.11 (Wi-Fi), 802.1X (authentification) ; IETF : RFC 826 (ARP) ; Microsoft Learn : Get-NetAdapter."
    ],
    "umons": [],
    "n": 6
   }
  ]
 },
 {
  "id": "itil",
  "page": "modules/itil.html",
  "titre": "ITIL 4 pour le service desk",
  "quiz": "module-itil",
  "chapitres": [
   {
    "id": "svs-dimensions",
    "section": "svs",
    "titre": "Valeur, quatre dimensions et principes",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "ITIL 4 décrit comment une organisation crée de la **valeur** pour ses utilisateurs grâce à des services informatiques. Il ne prescrit pas un outil : il propose un ensemble cohérent de pratiques à adapter. Quatre éléments à connaître."
       }
      ]
     },
     {
      "k": "p2+l1",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Tout service s'étudie sous quatre angles ; en oublier un explique beaucoup d'échecs :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Organisations et personnes** : rôles, compétences, culture.",
         "**Information et technologie** : outils, données, connaissances.",
         "**Partenaires et fournisseurs** : prestataires, éditeurs, contrats.",
         "**Flux de valeur et processus** : comment le travail circule, étape par étape."
        ]
       }
      ]
     },
     {
      "k": "p3",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "Se concentrer sur la valeur · Commencer là où l'on est · Progresser par itérations avec du retour · Collaborer et favoriser la visibilité · Penser et travailler de façon globale · Rester simple et pratique · Optimiser et automatiser."
       }
      ]
     },
     {
      "k": "p4",
      "parts": [
       {
        "k": "p4",
        "genre": "texte",
        "t": "Au service desk, deux principes se vivent tous les jours : se concentrer sur la valeur (l'utilisateur veut travailler, pas un ticket « résolu ») et rester simple et pratique (un formulaire de vingt champs obligatoires fait contourner l'outil)."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "itil#svs-dimensions:1",
      "type": "notion",
      "carte": 1,
      "items": [
       [
        "Organisations et personnes",
        "rôles, compétences, culture."
       ],
       [
        "Information et technologie",
        "outils, données, connaissances."
       ],
       [
        "Partenaires et fournisseurs",
        "prestataires, éditeurs, contrats."
       ],
       [
        "Flux de valeur et processus",
        "comment le travail circule, étape par étape."
       ]
      ]
     },
     {
      "k": "itil#svs-dimensions:2",
      "type": "trou",
      "carte": 3,
      "t": "Au service desk, deux principes se vivent tous les jours : se concentrer sur la valeur (l'utilisateur veut travailler, pas un ticket « résolu ») et rester simple et pratique (un formulaire de vingt champs obligatoires fait contourner l'outil).",
      "terme": "rester simple et pratique",
      "leurres": [
       "commencer là où l'on est",
       "optimiser et automatiser"
      ]
     },
     {
      "k": "itil#svs-dimensions:3",
      "type": "trou",
      "carte": 3,
      "t": "Au service desk, deux principes se vivent tous les jours : se concentrer sur la valeur (l'utilisateur veut travailler, pas un ticket « résolu ») et rester simple et pratique (un formulaire de vingt champs obligatoires fait contourner l'outil).",
      "terme": "se concentrer sur la valeur",
      "leurres": [
       "progresser par itérations",
       "collaborer et favoriser la visibilité"
      ]
     }
    ],
    "source": [],
    "umons": [],
    "n": 1
   },
   {
    "id": "svs-chaine",
    "section": "svs",
    "titre": "La chaîne de valeur",
    "cartes": [
     {
      "k": "p5+t1",
      "parts": [
       {
        "k": "p5",
        "genre": "texte",
        "t": "Six activités, que l'on combine selon la demande :"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Activité",
         "Sens",
         "Où le service desk la touche"
        ],
        "lignes": [
         [
          "**Planifier**",
          "Orientations, priorités, vision commune.",
          "Peu : il en reçoit le cadre."
         ],
         [
          "**Améliorer**",
          "Amélioration continue des services et pratiques.",
          "Il fournit des données : motifs d'appel, doublons, suggestions."
         ],
         [
          "**Impliquer** (engage)",
          "Comprendre les besoins, garder de bonnes relations avec les parties prenantes.",
          "**Au centre** : accueil, suivi, communication, satisfaction."
         ],
         [
          "**Concevoir et faire la transition**",
          "Préparer un nouveau service ou un changement, le mettre en production.",
          "Il est informé, forme les utilisateurs, prépare la documentation."
         ],
         [
          "**Obtenir ou construire**",
          "Acquérir ou fabriquer les composants.",
          "Il peut réceptionner et inventorier du matériel (jour 9)."
         ],
         [
          "**Fournir et soutenir** (deliver and support)",
          "Faire fonctionner le service et l'entretenir.",
          "**Au centre** : incidents, demandes, premiers diagnostics."
         ]
        ]
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "Le service desk vit surtout dans deux activités : **Impliquer** (la relation avec l'utilisateur) et **Fournir et soutenir** (le fonctionnement au quotidien). Les pratiques ci-dessous sont des outils que ces activités mobilisent."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "itil#svs-chaine:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Activité",
       "Sens"
      ],
      "lignes": [
       [
        "**Planifier**",
        "Orientations, priorités, vision commune."
       ],
       [
        "**Améliorer**",
        "Amélioration continue des services et pratiques."
       ],
       [
        "**Impliquer** (engage)",
        "Comprendre les besoins, garder de bonnes relations avec les parties prenantes."
       ],
       [
        "**Concevoir et faire la transition**",
        "Préparer un nouveau service ou un changement, le mettre en production."
       ],
       [
        "**Obtenir ou construire**",
        "Acquérir ou fabriquer les composants."
       ],
       [
        "**Fournir et soutenir** (deliver and support)",
        "Faire fonctionner le service et l'entretenir."
       ]
      ]
     },
     {
      "k": "itil#svs-chaine:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Activité",
       "Où le service desk la touche"
      ],
      "lignes": [
       [
        "**Impliquer** (engage)",
        "**Au centre** : accueil, suivi, communication, satisfaction."
       ],
       [
        "**Obtenir ou construire**",
        "Il peut réceptionner et inventorier du matériel (jour 9)."
       ],
       [
        "**Fournir et soutenir** (deliver and support)",
        "**Au centre** : incidents, demandes, premiers diagnostics."
       ]
      ]
     },
     {
      "k": "itil#svs-chaine:3",
      "type": "trou",
      "carte": 1,
      "t": "Le service desk vit surtout dans deux activités : Impliquer (la relation avec l'utilisateur) et Fournir et soutenir (le fonctionnement au quotidien). Les pratiques ci-dessous sont des outils que ces activités mobilisent.",
      "terme": "Fournir et soutenir",
      "leurres": [
       "Concevoir et faire la transition",
       "Obtenir ou construire"
      ]
     }
    ],
    "source": [],
    "umons": [],
    "n": 2
   },
   {
    "id": "incident",
    "section": "incident",
    "titre": "Gestion des incidents",
    "cartes": [
     {
      "k": "p1+o1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Objectif : **rétablir le service normal le plus vite possible**, en limitant l'impact. Un déroulé type, modèle pédagogique à adapter à la procédure locale (ITIL demande d'enregistrer, de prioriser et d'adapter la prise en charge, sans imposer ces six étapes) :"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Enregistrer** : tout incident, même résolu en deux minutes au téléphone, a une trace (c'est la matière première de l'amélioration).",
         "**Catégoriser et prioriser** : impact et urgence (jour 1), service concerné.",
         "**Diagnostiquer** au bon niveau, avec la base de connaissances.",
         "**Escalader** si le délai ou la compétence l'exige : escalade fonctionnelle (vers un niveau plus expert) ou hiérarchique (vers la décision).",
         "**Résoudre**, éventuellement par un **contournement** (rétablir le travail sans traiter la cause).",
         "**Clôturer** après confirmation, avec la solution consignée."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Un **incident majeur** est un incident à impact très élevé, qui sort du circuit ordinaire : il a sa **procédure dédiée**, une équipe mobilisée, une personne qui coordonne et une communication régulière vers les utilisateurs. Les critères exacts (nombre d'utilisateurs, service critique, durée) sont **définis par chaque organisation**."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "astuce",
        "t": "Pendant un incident majeur, le rôle du N1 change : on vérifie que l'appel présente bien le même symptôme, puis on ne refait pas le diagnostic. Le signalement est **tracé et relié** à l'incident en cours selon la procédure (ticket lié ou commentaire, selon l'outil), l'information donnée est celle de la communication officielle, et on ne promet pas d'heure de rétablissement qu'on ne connaît pas."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "itil#incident:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "**Enregistrer** : tout incident, même résolu en deux minutes au téléphone, a une trace (c'est la matière première de l'amélioration).",
       "**Catégoriser et prioriser** : impact et urgence (jour 1), service concerné.",
       "**Diagnostiquer** au bon niveau, avec la base de connaissances.",
       "**Escalader** si le délai ou la compétence l'exige : escalade fonctionnelle (vers un niveau plus expert) ou hiérarchique (vers la décision).",
       "**Résoudre**, éventuellement par un **contournement** (rétablir le travail sans traiter la cause).",
       "**Clôturer** après confirmation, avec la solution consignée."
      ]
     },
     {
      "k": "itil#incident:2",
      "type": "trou",
      "carte": 0,
      "t": "Résoudre, éventuellement par un contournement (rétablir le travail sans traiter la cause).",
      "terme": "contournement",
      "leurres": [
       "changement",
       "problème"
      ]
     },
     {
      "k": "itil#incident:3",
      "type": "trou",
      "carte": 1,
      "t": "Un incident majeur est un incident à impact très élevé, qui sort du circuit ordinaire : il a sa procédure dédiée, une équipe mobilisée, une personne qui coordonne et une communication régulière vers les utilisateurs. Les critères exacts (nombre d'utilisateurs, service critique, durée) sont définis par chaque organisation.",
      "terme": "procédure dédiée",
      "leurres": [
       "file d'attente ordinaire",
       "priorité habituelle"
      ]
     },
     {
      "k": "itil#incident:4",
      "type": "trou",
      "carte": 2,
      "t": "Pendant un incident majeur, le rôle du N1 change : on vérifie que l'appel présente bien le même symptôme, puis on ne refait pas le diagnostic. Le signalement est tracé et relié à l'incident en cours selon la procédure (ticket lié ou commentaire, selon l'outil), l'information donnée est celle de la communication officielle, et on ne promet pas d'heure de rétablissement qu'on ne connaît pas.",
      "terme": "même symptôme",
      "leurres": [
       "même bâtiment",
       "même priorité"
      ]
     }
    ],
    "source": [
     "ITIL 4 Foundation (AXELOS, 2019), § 5.2.5 (gestion des incidents, incident majeur) ; Atlassian : Escalate an incident. Le déroulé en six étapes est un modèle pédagogique."
    ],
    "umons": [
     "Existe-t-il à la DSI une procédure d'incident majeur, qui l'annonce et par quel canal (message, page d'état, affichage) ? À vérifier sur place."
    ],
    "n": 3
   },
   {
    "id": "probleme",
    "section": "probleme",
    "titre": "Gestion des problèmes",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un **problème** est la cause, réelle ou potentielle, d'un ou plusieurs incidents (jour 1). La gestion des problèmes travaille à l'inverse de la gestion des incidents : elle accepte de prendre du temps pour **comprendre la cause**, réduire la probabilité et l'impact des incidents, et gérer contournements et erreurs connues."
       }
      ]
     },
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Contournement** (workaround) : une manière d'éviter l'impact en attendant la correction.",
         "**Erreur connue** (known error) : un problème **analysé mais pas encore résolu**. Si un contournement existe ou si une correction est prévue, on les y note. On la documente dans la base de connaissances : le N1 pourra ainsi proposer le contournement dès l'appel suivant."
        ]
       }
      ]
     },
     {
      "k": "l2",
      "parts": [
       {
        "k": "l2",
        "genre": "liste",
        "items": [
         "Le **même incident revient** (même service, même symptôme, même période).",
         "Un incident majeur vient d'être résolu **sans que la cause soit connue**.",
         "Une **tendance** apparaît dans les chiffres (une imprimante, une salle, une application dont les tickets augmentent)."
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Le rôle du service desk : **repérer et signaler** (lier les tickets, noter les points communs : lieu, heure, version), puis appliquer le contournement publié. Il n'ouvre pas une enquête de fond à lui seul."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "itil#probleme:1",
      "type": "trou",
      "carte": 0,
      "t": "Un problème est la cause, réelle ou potentielle, d'un ou plusieurs incidents (jour 1). La gestion des problèmes travaille à l'inverse de la gestion des incidents : elle accepte de prendre du temps pour comprendre la cause, réduire la probabilité et l'impact des incidents, et gérer contournements et erreurs connues.",
      "terme": "comprendre la cause",
      "leurres": [
       "rétablir le service",
       "clôturer le ticket"
      ]
     },
     {
      "k": "itil#probleme:2",
      "type": "trou",
      "carte": 1,
      "t": "Contournement (workaround) : une manière d'éviter l'impact en attendant la correction.",
      "terme": "Contournement",
      "leurres": [
       "Erreur connue",
       "Changement"
      ]
     },
     {
      "k": "itil#probleme:3",
      "type": "trou",
      "carte": 1,
      "t": "Erreur connue (known error) : un problème analysé mais pas encore résolu. Si un contournement existe ou si une correction est prévue, on les y note. On la documente dans la base de connaissances : le N1 pourra ainsi proposer le contournement dès l'appel suivant.",
      "terme": "Erreur connue",
      "leurres": [
       "Contournement",
       "Incident majeur"
      ]
     },
     {
      "k": "itil#probleme:4",
      "type": "trou",
      "carte": 3,
      "t": "Le rôle du service desk : repérer et signaler (lier les tickets, noter les points communs : lieu, heure, version), puis appliquer le contournement publié. Il n'ouvre pas une enquête de fond à lui seul.",
      "terme": "repérer et signaler",
      "leurres": [
       "corriger la cause",
       "ouvrir une enquête de fond"
      ]
     }
    ],
    "source": [
     "ITIL 4 Foundation (AXELOS, 2019), § 5.2.8 et glossaire (problème : cause réelle ou potentielle ; erreur connue : problème analysé et non résolu) ; Atlassian : ITIL problem management process."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "changement",
    "section": "changement",
    "titre": "Facilitation des changements",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Dans ITIL 4, cette pratique s'appelle change enablement : permettre que les changements réussissent, en équilibrant **vitesse** et **maîtrise du risque**. Un **changement** est l'ajout, la modification ou le retrait de ce qui peut affecter les services. Trois types :"
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Type",
         "Principe",
         "Exemple"
        ],
        "lignes": [
         [
          "**Standard**",
          "Faible risque, bien connu, procédure documentée : pré-autorisé.",
          "Installer un poste selon l'image validée ; ajouter un utilisateur à un groupe de façon courante."
         ],
         [
          "**Normal**",
          "Évalué et autorisé avant réalisation, selon le risque (le niveau d'autorité dépend de l'organisation).",
          "Migrer un serveur de fichiers ; modifier une stratégie qui touche une salle entière."
         ],
         [
          "**Urgent** (emergency)",
          "À réaliser vite pour traiter un incident majeur ou un risque pressant ; circuit accéléré, mais jamais sans trace.",
          "Corriger en urgence une faille activement exploitée."
         ]
        ]
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Ce qui compte pour toi : **tu n'effectues pas un changement « normal » de ta propre initiative**, même simple en apparence. Une action qui semble sans risque (retirer une règle, modifier un partage) peut en avoir pour des centaines d'utilisateurs. Tu la fais passer par la demande ou le changement adéquat."
       }
      ]
     },
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "attention",
        "t": "« Je fais vite, je note après » est la source de nombreux incidents causés par des changements. Si ce que tu t'apprêtes à faire dépasse l'utilisateur qui appelle, **tu t'arrêtes et tu demandes**."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "itil#changement:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Type",
       "Principe"
      ],
      "lignes": [
       [
        "**Standard**",
        "Faible risque, bien connu, procédure documentée : pré-autorisé."
       ],
       [
        "**Normal**",
        "Évalué et autorisé avant réalisation, selon le risque (le niveau d'autorité dépend de l'organisation)."
       ],
       [
        "**Urgent** (emergency)",
        "À réaliser vite pour traiter un incident majeur ou un risque pressant ; circuit accéléré, mais jamais sans trace."
       ]
      ]
     },
     {
      "k": "itil#changement:2",
      "type": "ligne",
      "carte": 1,
      "entetes": [
       "Type",
       "Exemple"
      ],
      "lignes": [
       [
        "**Standard**",
        "Installer un poste selon l'image validée ; ajouter un utilisateur à un groupe de façon courante."
       ],
       [
        "**Normal**",
        "Migrer un serveur de fichiers ; modifier une stratégie qui touche une salle entière."
       ],
       [
        "**Urgent** (emergency)",
        "Corriger en urgence une faille activement exploitée."
       ]
      ]
     },
     {
      "k": "itil#changement:3",
      "type": "trou",
      "carte": 3,
      "t": "« Je fais vite, je note après » est la source de nombreux incidents causés par des changements. Si ce que tu t'apprêtes à faire dépasse l'utilisateur qui appelle, tu t'arrêtes et tu demandes.",
      "terme": "tu t'arrêtes et tu demandes",
      "leurres": [
       "tu notes après coup",
       "tu le fais en silence"
      ]
     }
    ],
    "source": [],
    "umons": [],
    "n": 5
   },
   {
    "id": "autres",
    "section": "autres",
    "titre": "Les pratiques voisines du service desk",
    "cartes": [
     {
      "k": "l1",
      "parts": [
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Gestion des connaissances** : une réponse qui n'est écrite nulle part sera réinventée dix fois. Un bon article : titre en mots d'utilisateur, symptôme, cause, étapes numérotées, quand escalader, date de revue.",
         "**Gestion des niveaux de service** : fixer et suivre les engagements (voir les indicateurs plus bas).",
         "**Gestion des actifs informatiques** (postes, licences, sur tout leur cycle de vie) et **gestion de la configuration des services** (les éléments de configuration et leurs liens) : deux pratiques ITIL distinctes ; un inventaire juste accélère chaque diagnostic.",
         "**Surveillance et gestion des événements** : détecter avant l'utilisateur ; un événement n'est pas encore un incident.",
         "**Amélioration continue** : transformer les constats (tickets qui reviennent, articles manquants) en actions."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "itil#autres:1",
      "type": "notion",
      "carte": 0,
      "items": [
       [
        "Gestion des connaissances",
        "une réponse qui n'est écrite nulle part sera réinventée dix fois. Un bon article : titre en mots d'utilisateur, symptôme, cause, étapes numérotées, quand escalader, date de revue."
       ],
       [
        "Gestion des niveaux de service",
        "fixer et suivre les engagements (voir les indicateurs plus bas)."
       ],
       [
        "Surveillance et gestion des événements",
        "détecter avant l'utilisateur ; un événement n'est pas encore un incident."
       ],
       [
        "Amélioration continue",
        "transformer les constats (tickets qui reviennent, articles manquants) en actions."
       ]
      ]
     }
    ],
    "source": [
     "ITIL 4 Foundation (AXELOS, 2019), § 5.2.6 (gestion des actifs informatiques) et § 5.2.11 (gestion de la configuration des services), et les autres pratiques citées au chapitre 5."
    ],
    "umons": [],
    "n": 6
   },
   {
    "id": "indicateurs",
    "section": "indicateurs",
    "titre": "Mesurer sans se mentir",
    "cartes": [
     {
      "k": "c1",
      "parts": [
       {
        "k": "c1",
        "genre": "encadre",
        "nature": "retenir",
        "t": "**Quand un indicateur devient un objectif, il cesse d'être un bon indicateur** (formule courante, dite « loi de Goodhart »). Un chiffre ne dit jamais « on travaille bien » ; il pose une question à creuser : pourquoi ce motif revient-il autant ? pourquoi ces tickets sont-ils rouverts ?"
       }
      ]
     },
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Indicateur",
         "Ce qu'il montre",
         "Le piège"
        ],
        "lignes": [
         [
          "**Résolution au premier contact**",
          "Part des demandes résolues lors du premier échange, sans transmission ; le périmètre (canaux, types de tickets, période) se définit localement.",
          "Clôturer vite pour « gagner » : l'utilisateur rappelle, le ticket est rouvert."
         ],
         [
          "**Délai de réponse et de résolution** (respect des SLA)",
          "Rapidité par rapport à l'engagement.",
          "Mettre un ticket « en attente » pour arrêter l'horloge sans raison valable."
         ],
         [
          "**Volume et tendance**",
          "Où va l'activité (par motif, lieu, service).",
          "Une catégorisation approximative rend les chiffres faux."
         ],
         [
          "**Tickets rouverts**",
          "Qualité de la résolution.",
          "Les utilisateurs découragés ne rouvrent pas : ils appellent un collègue."
         ],
         [
          "**Satisfaction**",
          "Ressenti de l'utilisateur après le ticket.",
          "Peu de réponses : ne représente que ceux qui répondent."
         ]
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "itil#indicateurs:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Indicateur",
       "Ce qu'il montre"
      ],
      "lignes": [
       [
        "**Résolution au premier contact**",
        "Part des demandes résolues lors du premier échange, sans transmission ; le périmètre (canaux, types de tickets, période) se définit localement."
       ],
       [
        "**Délai de réponse et de résolution** (respect des SLA)",
        "Rapidité par rapport à l'engagement."
       ],
       [
        "**Volume et tendance**",
        "Où va l'activité (par motif, lieu, service)."
       ],
       [
        "**Tickets rouverts**",
        "Qualité de la résolution."
       ],
       [
        "**Satisfaction**",
        "Ressenti de l'utilisateur après le ticket."
       ]
      ]
     },
     {
      "k": "itil#indicateurs:2",
      "type": "ligne",
      "carte": 1,
      "entetes": [
       "Indicateur",
       "Le piège"
      ],
      "lignes": [
       [
        "**Résolution au premier contact**",
        "Clôturer vite pour « gagner » : l'utilisateur rappelle, le ticket est rouvert."
       ],
       [
        "**Délai de réponse et de résolution** (respect des SLA)",
        "Mettre un ticket « en attente » pour arrêter l'horloge sans raison valable."
       ],
       [
        "**Volume et tendance**",
        "Une catégorisation approximative rend les chiffres faux."
       ],
       [
        "**Tickets rouverts**",
        "Les utilisateurs découragés ne rouvrent pas : ils appellent un collègue."
       ],
       [
        "**Satisfaction**",
        "Peu de réponses : ne représente que ceux qui répondent."
       ]
      ]
     },
     {
      "k": "itil#indicateurs:3",
      "type": "trou",
      "carte": 0,
      "t": "Quand un indicateur devient un objectif, il cesse d'être un bon indicateur (formule courante, dite « loi de Goodhart »). Un chiffre ne dit jamais « on travaille bien » ; il pose une question à creuser : pourquoi ce motif revient-il autant ? pourquoi ces tickets sont-ils rouverts ?",
      "terme": "objectif",
      "leurres": [
       "tableau de bord",
       "rapport"
      ]
     }
    ],
    "source": [
     "PeopleCert : exemple d'examen ITIL 4 « Monitor, Support and Fulfil » (indicateurs du service desk). Les pièges du tableau sont des hypothèses à vérifier sur les données, pas des règles."
    ],
    "umons": [],
    "n": 7
   },
   {
    "id": "jira",
    "section": "jira",
    "titre": "ITIL dans Jira Service Management",
    "cartes": [
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Notion ITIL",
         "Dans l'outil"
        ],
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
          "Escalade fonctionnelle",
          "Réaffectation à un agent ou à une équipe ; les files affichent les tickets selon un filtre, et le routage dépend des champs et des règles configurés."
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
      ]
     }
    ],
    "exercices": [
     {
      "k": "itil#jira:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Notion ITIL",
       "Dans l'outil"
      ],
      "lignes": [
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
     },
     {
      "k": "itil#jira:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Notion ITIL",
       "Dans l'outil"
      ],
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
        "Escalade fonctionnelle",
        "Réaffectation à un agent ou à une équipe ; les files affichent les tickets selon un filtre, et le routage dépend des champs et des règles configurés."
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
    "source": [
     "Atlassian : Create a new queue, What do agents do, Escalate an incident (types de demande, SLA, liens entre tickets). Les intitulés dépendent de la version et de la configuration locale."
    ],
    "umons": [
     "Quel projet, quels types de ticket, quels statuts et quels SLA sont réellement configurés à la DSI ? Fais-toi montrer un ticket complet de bout en bout. À vérifier sur place."
    ],
    "n": 8
   }
  ]
 }
];
