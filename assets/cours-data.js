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
 },
 {
  "id": "prepa-j1",
  "page": "stage/j1.html",
  "titre": "Jour 1 · Le métier de service desk",
  "quiz": "stage-j1",
  "chapitres": [
   {
    "id": "role",
    "section": "role",
    "titre": "Le rôle du service desk",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Le service desk est le **point de contact unique** entre les utilisateurs et le service informatique. Toute demande y entre, qu'elle arrive par téléphone, par courriel, par un portail ou au guichet. L'utilisateur n'a pas besoin de savoir qui gère le Wi-Fi ou les imprimantes : il appelle le service desk, qui oriente."
       }
      ]
     },
     {
      "k": "p2+l1",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Sa mission tient en trois verbes :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Enregistrer** : chaque demande devient un ticket, même celle résolue en deux minutes. Ce qui n'est pas tracé n'existe pas (ni statistiques, ni historique, ni preuve).",
         "**Résoudre** ce qui peut l'être dès le premier contact : mot de passe, compte bloqué, configuration simple, question d'utilisation.",
         "**Orienter** le reste vers la bonne équipe, avec un ticket assez complet pour qu'elle n'ait pas à rappeler l'utilisateur."
        ]
       }
      ]
     },
     {
      "k": "h1+t1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Les niveaux de support"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Niveau",
         "Qui",
         "Exemples"
        ],
        "lignes": [
         [
          "**N0**",
          "L'utilisateur lui-même",
          "FAQ, tutoriels, portail de réinitialisation du mot de passe"
         ],
         [
          "**N1**",
          "Service desk : c'est ton poste",
          "Prise d'appel, diagnostic de base, procédures connues"
         ],
         [
          "**N2**",
          "Techniciens de proximité, support poste de travail",
          "Intervention sur site, réinstallation, panne matérielle, logiciel métier"
         ],
         [
          "**N3**",
          "Administrateurs, ingénieurs",
          "Serveurs, réseau, Active Directory, messagerie, sécurité"
         ],
         [
          "**N4**",
          "Experts, éditeurs, constructeurs, prestataires",
          "Bogue logiciel, garantie, expertise pointue"
         ]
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
        "t": "Retiens le principe plutôt que les numéros : plus on monte, plus c'est spécialisé et plus le temps de ces personnes est rare. Ton travail au N1 protège ce temps."
       }
      ]
     },
     {
      "k": "h2+p4",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Le taux de résolution au premier contact"
       },
       {
        "k": "p4",
        "genre": "texte",
        "t": "Un indicateur courant est le **FCR** (First Contact Resolution) : la part des demandes résolues pendant le premier échange, sans transfert ni rappel. Trois habitudes peuvent l'aider : connaître les procédures, savoir questionner, documenter ce qu'on apprend (ce sont des pistes de travail, pas une règle mesurée)."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j1#role:1",
      "type": "notion",
      "carte": 1,
      "items": [
       [
        "Enregistrer",
        "chaque demande devient un ticket, même celle résolue en deux minutes. Ce qui n'est pas tracé n'existe pas (ni statistiques, ni historique, ni preuve)."
       ],
       [
        "Résoudre",
        "ce qui peut l'être dès le premier contact : mot de passe, compte bloqué, configuration simple, question d'utilisation."
       ],
       [
        "Orienter",
        "le reste vers la bonne équipe, avec un ticket assez complet pour qu'elle n'ait pas à rappeler l'utilisateur."
       ]
      ]
     },
     {
      "k": "prepa-j1#role:2",
      "type": "paires",
      "carte": 2,
      "entetes": [
       "Niveau",
       "Qui"
      ],
      "lignes": [
       [
        "**N0**",
        "L'utilisateur lui-même"
       ],
       [
        "**N1**",
        "Service desk : c'est ton poste"
       ],
       [
        "**N2**",
        "Techniciens de proximité, support poste de travail"
       ],
       [
        "**N3**",
        "Administrateurs, ingénieurs"
       ],
       [
        "**N4**",
        "Experts, éditeurs, constructeurs, prestataires"
       ]
      ]
     },
     {
      "k": "prepa-j1#role:3",
      "type": "ligne",
      "carte": 2,
      "entetes": [
       "Niveau",
       "Exemples"
      ],
      "lignes": [
       [
        "**N0**",
        "FAQ, tutoriels, portail de réinitialisation du mot de passe"
       ],
       [
        "**N1**",
        "Prise d'appel, diagnostic de base, procédures connues"
       ],
       [
        "**N2**",
        "Intervention sur site, réinstallation, panne matérielle, logiciel métier"
       ],
       [
        "**N3**",
        "Serveurs, réseau, Active Directory, messagerie, sécurité"
       ],
       [
        "**N4**",
        "Bogue logiciel, garantie, expertise pointue"
       ]
      ]
     },
     {
      "k": "prepa-j1#role:4",
      "type": "trou",
      "carte": 4,
      "t": "Un indicateur courant est le FCR (First Contact Resolution) : la part des demandes résolues pendant le premier échange, sans transfert ni rappel. Trois habitudes peuvent l'aider : connaître les procédures, savoir questionner, documenter ce qu'on apprend (ce sont des pistes de travail, pas une règle mesurée).",
      "terme": "FCR",
      "leurres": [
       "SLA",
       "KB"
      ]
     }
    ],
    "source": [
     "ITIL® 4 (PeopleCert / Axelos) : pratique « Service desk » (point de contact entre l'organisation et ses utilisateurs). Les niveaux N0 à N4 sont une convention courante, pas une règle ITIL."
    ],
    "umons": [
     "La numérotation varie d'une organisation à l'autre. Ta convention évoque des « projets avec des experts (N4) » : demande à ton tuteur ce que recouvre chaque niveau à la DSI et vers qui tu passes la main pour chaque type de demande."
    ],
    "n": 1
   },
   {
    "id": "types",
    "section": "types",
    "titre": "Incident, demande, problème, changement",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Ces quatre mots viennent d'**ITIL**, un référentiel de bonnes pratiques de gestion des services informatiques. Jira Service Management reprend ces notions dans ses types de tickets. Les confondre fait mal classer les tickets, et un ticket mal classé arrive dans la mauvaise file."
       }
      ]
     },
     {
      "k": "h1+p2+p3",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Incident"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "Une **interruption non planifiée** d'un service, ou une **baisse de sa qualité** : quelque chose qui marchait ne marche plus, ou marche mal. Exemples : « Je n'ai plus Internet », « Outlook plante à l'ouverture », « L'imprimante imprime des pages blanches »."
       },
       {
        "k": "p3",
        "genre": "texte",
        "t": "**Objectif : rétablir le service le plus vite possible**, quitte à contourner. Si redémarrer le service d'impression remet l'imprimante en route, l'incident est résolu, même si l'on ne sait pas encore pourquoi elle s'était bloquée."
       }
      ]
     },
     {
      "k": "h2+p4+p5",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Demande de service"
       },
       {
        "k": "p4",
        "genre": "texte",
        "t": "Une demande **standard**, prévue, souvent pré-approuvée. Rien n'est cassé : l'utilisateur veut quelque chose. Exemples : un accès à un dossier partagé, l'installation d'un logiciel, un compte pour un nouvel arrivant."
       },
       {
        "k": "p5",
        "genre": "texte",
        "t": "**Objectif : la traiter selon la procédure**, avec les validations prévues (par exemple l'accord du responsable pour un accès)."
       }
      ]
     },
     {
      "k": "h3+p6+p7",
      "parts": [
       {
        "k": "h3",
        "genre": "titre",
        "t": "Problème"
       },
       {
        "k": "p6",
        "genre": "texte",
        "t": "La **cause**, souvent inconnue au départ, d'un ou de plusieurs incidents. Dix personnes qui appellent pour la même erreur : ce sont dix signalements, souvent de la même interruption (selon l'organisation, un incident principal et des tickets reliés). Le nombre d'appels ne prouve pas une cause ; il peut justifier d'ouvrir un problème pour la chercher."
       },
       {
        "k": "p7",
        "genre": "texte",
        "t": "Ce n'est pas toi qui le résous au N1, mais tu as un rôle clé : **repérer la répétition**. Trois appels identiques en une heure, c'est le moment de prévenir ton responsable ou le N2 et de relier les tickets entre eux."
       }
      ]
     },
     {
      "k": "h4+p8",
      "parts": [
       {
        "k": "h4",
        "genre": "titre",
        "t": "Changement"
       },
       {
        "k": "p8",
        "genre": "texte",
        "t": "L'ajout, la modification ou le retrait d'un élément du système d'information : mise à jour d'un serveur, remplacement des PC d'une salle, nouvelle règle de pare-feu. ITIL 4 parle de « change enablement » : un changement est **évalué, planifié et approuvé**, parce qu'il peut provoquer des incidents. Au service desk, tu dois surtout **savoir qu'il a lieu** : si une maintenance a eu lieu hier soir, les appels de ce matin ont peut-être la même origine."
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
        "t": "Le test rapide : « Est-ce que ça marchait avant ? » Si oui, c'est probablement un incident, à condition que l'arrêt soit imprévu (un service retiré comme prévu ou un accès arrivé à échéance n'est pas un incident). Si l'utilisateur veut quelque chose de nouveau, c'est une demande."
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
         "Phrase de l'utilisateur",
         "Type"
        ],
        "lignes": [
         [
          "« Mon PC ne démarre plus. »",
          "Incident"
         ],
         [
          "« Je voudrais un deuxième écran. »",
          "Demande"
         ],
         [
          "« Comment partager un fichier OneDrive ? »",
          "Demande d'information"
         ],
         [
          "« Le Wi-Fi coupe toutes les dix minutes depuis lundi, tout le bâtiment est touché. »",
          "Incident, avec probablement un problème derrière"
         ],
         [
          "« Mon mot de passe a expiré. »",
          "Souvent une demande (procédure standard) ; certaines organisations la classent en incident"
         ]
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j1#types:1",
      "type": "trou",
      "carte": 1,
      "t": "Objectif : rétablir le service le plus vite possible, quitte à contourner. Si redémarrer le service d'impression remet l'imprimante en route, l'incident est résolu, même si l'on ne sait pas encore pourquoi elle s'était bloquée.",
      "terme": "rétablir le service le plus vite possible",
      "leurres": [
       "trouver la cause profonde",
       "attendre une validation"
      ]
     },
     {
      "k": "prepa-j1#types:2",
      "type": "trou",
      "carte": 3,
      "t": "Ce n'est pas toi qui le résous au N1, mais tu as un rôle clé : repérer la répétition. Trois appels identiques en une heure, c'est le moment de prévenir ton responsable ou le N2 et de relier les tickets entre eux.",
      "terme": "repérer la répétition",
      "leurres": [
       "corriger la cause",
       "fermer les tickets"
      ]
     },
     {
      "k": "prepa-j1#types:3",
      "type": "ligne",
      "carte": 6,
      "entetes": [
       "Type",
       "Phrase de l'utilisateur"
      ],
      "lignes": [
       [
        "Incident",
        "« Mon PC ne démarre plus. »"
       ],
       [
        "Demande",
        "« Je voudrais un deuxième écran. »"
       ],
       [
        "Demande d'information",
        "« Comment partager un fichier OneDrive ? »"
       ]
      ]
     }
    ],
    "source": [
     "ITIL® 4 Foundation (PeopleCert / Axelos) : pratiques « Incident management », « Service request management », « Problem management » et « Change enablement ». Documentation Atlassian : types de demande et de ticket dans Jira Service Management."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "priorite",
    "section": "priorite",
    "titre": "Priorité, SLA et cycle de vie",
    "cartes": [
     {
      "k": "h1+p1+l1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Priorité = impact × urgence"
       },
       {
        "k": "p1",
        "genre": "texte",
        "t": "On ne traite pas les tickets dans l'ordre d'arrivée, ni selon qui crie le plus fort. La priorité se déduit de deux critères :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Impact** : combien de personnes, ou quel service important, sont touchés ? Une personne, un service, un bâtiment, toute l'université.",
         "**Urgence** : à quelle vitesse cela devient-il grave ? Peut-il travailler autrement ? Y a-t-il une échéance (examen, cours, paie, défense) ?"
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
         "Impact ↓ / Urgence →",
         "Élevée",
         "Moyenne",
         "Faible"
        ],
        "lignes": [
         [
          "Élevé (beaucoup de monde)",
          "**P1 Critique**",
          "P2 Haute",
          "P3 Moyenne"
         ],
         [
          "Moyen (un service)",
          "P2 Haute",
          "P3 Moyenne",
          "P4 Basse"
         ],
         [
          "Faible (une personne)",
          "P3 Moyenne",
          "P4 Basse",
          "P4 Basse"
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
        "t": "Cette matrice est un **exemple** : chaque organisation définit la sienne. Exemple d'application : un enseignant dont le vidéoprojecteur ne marche pas, cours dans dix minutes devant 200 étudiants. Impact : une salle, mais 200 personnes attendent ; urgence : immédiate. Priorité haute, même si une seule personne appelle."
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
        "t": "Le titre de l'appelant ne change pas la priorité en théorie. Certaines organisations ont des règles pour certaines fonctions : ne décide pas seul, applique la règle de la maison et demande en cas de doute."
       }
      ]
     },
     {
      "k": "h2+p3+l2",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "SLA"
       },
       {
        "k": "p3",
        "genre": "texte",
        "t": "Un **SLA** (Service Level Agreement, accord de niveau de service) fixe des délais selon la priorité. Jira Service Management les affiche sous forme de compteurs dans le ticket. Deux délais sont très souvent suivis :"
       },
       {
        "k": "l2",
        "genre": "liste",
        "items": [
         "**Première réponse** : le temps avant qu'une personne réponde réellement à l'utilisateur (un accusé de réception automatique ne compte généralement pas).",
         "**Résolution** : le temps avant que le ticket soit résolu. Le compteur peut être mis en pause quand le ticket attend une réponse de l'utilisateur, selon la configuration."
        ]
       }
      ]
     },
     {
      "k": "h3+p4+o1",
      "parts": [
       {
        "k": "h3",
        "genre": "titre",
        "t": "Cycle de vie d'un ticket"
       },
       {
        "k": "p4",
        "genre": "texte",
        "t": "Les noms exacts et les étapes dépendent du flux de travail configuré dans Jira. Voici le schéma d'exercice que nous utilisons (proche du modèle ITSM d'Atlassian) :"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Ouvert / À trier** : le ticket vient d'arriver.",
         "**En cours** : un agent l'a pris (il est « assigné »).",
         "**En attente du client** : on attend une information ou un test de l'utilisateur.",
         "**En attente d'un tiers / escaladé** : une autre équipe ou un fournisseur doit agir.",
         "**Résolu** : la solution est appliquée et l'utilisateur est prévenu.",
         "**Fermé** : après confirmation de l'utilisateur ou après un délai sans réponse."
        ]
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
        "t": "« Résolu » n'est pas « fermé ». On résout quand la solution est en place, mais l'utilisateur doit pouvoir répondre « non, ça ne marche toujours pas ». Ne ferme jamais un ticket sans avoir prévenu la personne."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j1#priorite:1",
      "type": "trou",
      "carte": 0,
      "t": "Impact : combien de personnes, ou quel service important, sont touchés ? Une personne, un service, un bâtiment, toute l'université.",
      "terme": "Impact",
      "leurres": [
       "Urgence",
       "Priorité"
      ]
     },
     {
      "k": "prepa-j1#priorite:2",
      "type": "trou",
      "carte": 0,
      "t": "Urgence : à quelle vitesse cela devient-il grave ? Peut-il travailler autrement ? Y a-t-il une échéance (examen, cours, paie, défense) ?",
      "terme": "Urgence",
      "leurres": [
       "Impact",
       "Statut"
      ]
     },
     {
      "k": "prepa-j1#priorite:3",
      "type": "trou",
      "carte": 4,
      "t": "Un SLA (Service Level Agreement, accord de niveau de service) fixe des délais selon la priorité. Jira Service Management les affiche sous forme de compteurs dans le ticket. Deux délais sont très souvent suivis :",
      "terme": "SLA",
      "leurres": [
       "FCR",
       "KB"
      ]
     },
     {
      "k": "prepa-j1#priorite:4",
      "type": "ordre",
      "carte": 5,
      "items": [
       "**Ouvert / À trier** : le ticket vient d'arriver.",
       "**En cours** : un agent l'a pris (il est « assigné »).",
       "**En attente du client** : on attend une information ou un test de l'utilisateur.",
       "**En attente d'un tiers / escaladé** : une autre équipe ou un fournisseur doit agir.",
       "**Résolu** : la solution est appliquée et l'utilisateur est prévenu.",
       "**Fermé** : après confirmation de l'utilisateur ou après un délai sans réponse."
      ]
     }
    ],
    "source": [
     "Atlassian Support, JSM Cloud : impact, urgence et priorité, SLA, flux de travail des incidents, clôture automatique des tickets résolus ; schéma : réouverture d'un ticket résolu commenté, fermeture automatique (Atlassian)."
    ],
    "umons": [
     "Les niveaux de priorité, la matrice et les délais utilisés par la DSI. Jira propose par défaut cinq niveaux (de « Highest » à « Lowest »), mais chaque site peut les adapter."
    ],
    "n": 3
   },
   {
    "id": "escalade",
    "section": "escalade",
    "titre": "L'escalade : quand et comment",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Escalader n'est pas un échec, c'est une partie normale du travail. Ce qui compte, c'est d'escalader **au bon moment** et **proprement**."
       }
      ]
     },
     {
      "k": "h1+l1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Deux sortes d'escalade"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Fonctionnelle** : vers une équipe plus compétente sur le sujet (N2, réseau, système). C'est celle que tu feras le plus souvent au N1.",
         "**Hiérarchique** : vers un responsable, quand il faut une décision ou un arbitrage, ou quand la situation devient sensible (utilisateur très mécontent, demande hors procédure, sécurité)."
        ]
       }
      ]
     },
     {
      "k": "h2+l2",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Quand escalader"
       },
       {
        "k": "l2",
        "genre": "liste",
        "items": [
         "Tu as épuisé la procédure connue et les vérifications de base.",
         "Il faut des droits que tu n'as pas (normal en stage).",
         "Il faut se déplacer et ce n'est pas ton rôle à ce moment-là.",
         "Le délai du SLA approche.",
         "Plusieurs personnes signalent la même panne : incident de masse probable.",
         "Tu suspectes un incident de sécurité (hameçonnage suivi d'une saisie de mot de passe, compte compromis, rançongiciel) : **immédiatement**."
        ]
       }
      ]
     },
     {
      "k": "h3+p2+l3",
      "parts": [
       {
        "k": "h3",
        "genre": "titre",
        "t": "Comment escalader proprement"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "L'équipe qui reçoit ton ticket ne doit pas avoir à rappeler l'utilisateur pour reposer les mêmes questions. Un ticket escaladé contient :"
       },
       {
        "k": "l3",
        "genre": "liste",
        "items": [
         "qui, où, comment le joindre, depuis quand ;",
         "le symptôme exact (message d'erreur recopié ou capture) ;",
         "ce qui a déjà été testé, avec le résultat de chaque test ;",
         "l'impact et l'urgence (« cours à 14 h », « tout le service comptabilité ») ;",
         "la raison de l'escalade (« nécessite des droits d'administration », « matériel à remplacer »)."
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
        "t": "Et tu préviens l'utilisateur : « Je transmets à l'équipe X, qui vous recontactera. Votre numéro de ticket est le SD-1234. »"
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j1#escalade:1",
      "type": "trou",
      "carte": 1,
      "t": "Fonctionnelle : vers une équipe plus compétente sur le sujet (N2, réseau, système). C'est celle que tu feras le plus souvent au N1.",
      "terme": "Fonctionnelle",
      "leurres": [
       "Hiérarchique",
       "Automatique"
      ]
     },
     {
      "k": "prepa-j1#escalade:2",
      "type": "trou",
      "carte": 1,
      "t": "Hiérarchique : vers un responsable, quand il faut une décision ou un arbitrage, ou quand la situation devient sensible (utilisateur très mécontent, demande hors procédure, sécurité).",
      "terme": "Hiérarchique",
      "leurres": [
       "Fonctionnelle",
       "Technique"
      ]
     },
     {
      "k": "prepa-j1#escalade:3",
      "type": "trou",
      "carte": 2,
      "t": "Plusieurs personnes signalent la même panne : incident de masse probable.",
      "terme": "incident de masse",
      "leurres": [
       "changement standard",
       "demande de service"
      ]
     }
    ],
    "source": [
     "Atlassian : politiques d'escalade et niveaux de support ; relier des tickets."
    ],
    "umons": [],
    "n": 4
   }
  ]
 },
 {
  "id": "prepa-j2",
  "page": "stage/j2.html",
  "titre": "Jour 2 · Le téléphone",
  "quiz": "stage-j2",
  "chapitres": [
   {
    "id": "structure",
    "section": "structure",
    "titre": "La structure d'un appel",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Dans nos exercices, un appel suit six temps : **accueil → écoute → questionnement → reformulation → action → clôture**. Quand un appel dérape, vérifie si une étape n'a pas été sautée (la reformulation, par exemple)."
       }
      ]
     },
     {
      "k": "h1+p2",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Accueil"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "L'utilisateur est souvent déjà agacé : il a perdu du temps avant de t'appeler. Un accueil clair et chaleureux change le ton de tout l'appel. Il contient le nom du service, ton prénom et une invitation à parler."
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
        "t": "Exemple : « Service desk, bonjour, ici [ton prénom]. Que puis-je faire pour vous ? » Parle un peu plus lentement que d'habitude et souris : cela s'entend."
       }
      ]
     },
     {
      "k": "h2+p3",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Écoute"
       },
       {
        "k": "p3",
        "genre": "texte",
        "t": "Laisse l'utilisateur décrire son problème **sans l'interrompre**, même si tu crois avoir compris au bout de dix secondes. Note les mots exacts (messages d'erreur, noms d'applications, lieux). Un « d'accord », « je vois » ou « je note » montre que tu es présent."
       }
      ]
     },
     {
      "k": "h3+p4",
      "parts": [
       {
        "k": "h3",
        "genre": "titre",
        "t": "Questionnement"
       },
       {
        "k": "p4",
        "genre": "texte",
        "t": "Commence par des **questions ouvertes** (« Que se passe-t-il quand vous cliquez ? »), puis resserre avec des **questions fermées** (« Le message est-il rouge ? Oui ou non ? »). Les questions ouvertes font sortir l'information, les fermées la précisent."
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
         "Quoi savoir",
         "Question type"
        ],
        "lignes": [
         [
          "**Qui**",
          "« Pouvez-vous me donner votre nom, votre service et un numéro où vous joindre ? »"
         ],
         [
          "**Quoi**",
          "« Quel message voyez-vous exactement ? Que cherchiez-vous à faire ? »"
         ],
         [
          "**Depuis quand**",
          "« Est-ce que cela fonctionnait avant ? Depuis quand ne fonctionne-t-il plus ? »"
         ],
         [
          "**Où**",
          "« Sur quel poste, dans quel bâtiment ? En Wi-Fi ou en câble ? »"
         ],
         [
          "**Combien**",
          "« Vos collègues sont-ils touchés aussi ? »"
         ],
         [
          "**Ce qui a changé**",
          "« Quelque chose a-t-il changé récemment : mise à jour, déménagement, nouveau mot de passe ? »"
         ],
         [
          "**Déjà essayé**",
          "« Qu'avez-vous déjà tenté ? Avez-vous redémarré ? »"
         ]
        ]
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
        "t": "Ces réponses nourrissent directement le ticket (jour 3) et l'impact / l'urgence (jour 1). Une question sur l'impact (« Combien de personnes ? ») et une sur l'urgence (« Pour quand en avez-vous besoin ? ») ne sont jamais de trop."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j2#structure:1",
      "type": "trou",
      "carte": 4,
      "t": "Commence par des questions ouvertes (« Que se passe-t-il quand vous cliquez ? »), puis resserre avec des questions fermées (« Le message est-il rouge ? Oui ou non ? »). Les questions ouvertes font sortir l'information, les fermées la précisent.",
      "terme": "questions ouvertes",
      "leurres": [
       "questions pièges",
       "questions personnelles"
      ]
     },
     {
      "k": "prepa-j2#structure:2",
      "type": "paires",
      "carte": 5,
      "entetes": [
       "Quoi savoir",
       "Question type"
      ],
      "lignes": [
       [
        "**Qui**",
        "« Pouvez-vous me donner votre nom, votre service et un numéro où vous joindre ? »"
       ],
       [
        "**Quoi**",
        "« Quel message voyez-vous exactement ? Que cherchiez-vous à faire ? »"
       ],
       [
        "**Depuis quand**",
        "« Est-ce que cela fonctionnait avant ? Depuis quand ne fonctionne-t-il plus ? »"
       ],
       [
        "**Où**",
        "« Sur quel poste, dans quel bâtiment ? En Wi-Fi ou en câble ? »"
       ],
       [
        "**Combien**",
        "« Vos collègues sont-ils touchés aussi ? »"
       ],
       [
        "**Ce qui a changé**",
        "« Quelque chose a-t-il changé récemment : mise à jour, déménagement, nouveau mot de passe ? »"
       ],
       [
        "**Déjà essayé**",
        "« Qu'avez-vous déjà tenté ? Avez-vous redémarré ? »"
       ]
      ]
     },
     {
      "k": "prepa-j2#structure:3",
      "type": "ligne",
      "carte": 5,
      "entetes": [
       "Quoi savoir",
       "Question type"
      ],
      "lignes": [
       [
        "**Qui**",
        "« Pouvez-vous me donner votre nom, votre service et un numéro où vous joindre ? »"
       ],
       [
        "**Quoi**",
        "« Quel message voyez-vous exactement ? Que cherchiez-vous à faire ? »"
       ],
       [
        "**Depuis quand**",
        "« Est-ce que cela fonctionnait avant ? Depuis quand ne fonctionne-t-il plus ? »"
       ],
       [
        "**Où**",
        "« Sur quel poste, dans quel bâtiment ? En Wi-Fi ou en câble ? »"
       ],
       [
        "**Combien**",
        "« Vos collègues sont-ils touchés aussi ? »"
       ],
       [
        "**Ce qui a changé**",
        "« Quelque chose a-t-il changé récemment : mise à jour, déménagement, nouveau mot de passe ? »"
       ],
       [
        "**Déjà essayé**",
        "« Qu'avez-vous déjà tenté ? Avez-vous redémarré ? »"
       ]
      ]
     }
    ],
    "source": [
     "Pour la conduite d'un entretien (écouter, clarifier, reformuler, expliquer la suite) : guide d'entretien du Parliamentary and Health Service Ombudsman (Royaume-Uni). La trame en six temps est celle de nos exercices, pas une norme ; celle de la DSI est à vérifier sur place."
    ],
    "umons": [
     "La formule d'accueil attendue (nom du service, vouvoiement, présentation) et les outils de téléphonie utilisés : ton tuteur te donnera le modèle de la maison."
    ],
    "n": 1
   },
   {
    "id": "reformuler",
    "section": "reformuler",
    "titre": "Reformuler et guider à distance",
    "cartes": [
     {
      "k": "h1+p1+l1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Reformuler"
       },
       {
        "k": "p1",
        "genre": "texte",
        "t": "Reformuler, c'est redire avec tes mots ce que tu as compris, pour que l'utilisateur confirme ou corrige. C'est la manière la plus rapide d'éviter une heure de dépannage dans la mauvaise direction."
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**L'écho** : répéter les mots-clés. « Donc l'imprimante affiche \"bourrage papier\". »",
         "**Le résumé** : condenser. « Si je comprends bien : depuis ce matin, Outlook se ferme à l'ouverture, et seulement sur votre poste. »",
         "**La vérification** : « Est-ce bien cela ? »"
        ]
       }
      ]
     },
     {
      "k": "h2+l2",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Guider à distance"
       },
       {
        "k": "l2",
        "genre": "liste",
        "items": [
         "Une seule action à la fois, puis attends la confirmation : « Appuyez sur la touche Windows de votre clavier (le logo à quatre carreaux). Dites-moi quand c'est fait. » (Sous Windows 11, le bouton Démarrer est centré par défaut, mais sa place peut être changée : un repère au clavier est plus sûr.)",
         "Décris ce que l'utilisateur doit voir, pas seulement ce qu'il doit faire : « Une fenêtre grise doit s'ouvrir avec trois onglets. »",
         "Évite le jargon, ou explique-le : « le navigateur, c'est le programme que vous utilisez pour aller sur Internet. »",
         "Annonce ce que tu vas faire avant les silences : « Je vais regarder votre dossier, cela me prend une minute. »",
         "N'enchaîne jamais trois manipulations dont tu n'as pas expliqué l'utilité : l'utilisateur doit comprendre ce qu'il fait, surtout s'il s'agit de supprimer ou de modifier quelque chose."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j2#reformuler:1",
      "type": "notion",
      "carte": 0,
      "items": [
       [
        "L'écho",
        "répéter les mots-clés. « Donc l'imprimante affiche \"bourrage papier\". »"
       ],
       [
        "Le résumé",
        "condenser. « Si je comprends bien : depuis ce matin, Outlook se ferme à l'ouverture, et seulement sur votre poste. »"
       ],
       [
        "La vérification",
        "« Est-ce bien cela ? »"
       ]
      ]
     },
     {
      "k": "prepa-j2#reformuler:2",
      "type": "trou",
      "carte": 1,
      "t": "Une seule action à la fois, puis attends la confirmation : « Appuyez sur la touche Windows de votre clavier (le logo à quatre carreaux). Dites-moi quand c'est fait. » (Sous Windows 11, le bouton Démarrer est centré par défaut, mais sa place peut être changée : un repère au clavier est plus sûr.)",
      "terme": "Une seule action à la fois",
      "leurres": [
       "Trois actions d'un coup",
       "Toutes les actions ensemble"
      ]
     }
    ],
    "source": [
     "Microsoft Support : personnaliser la barre des tâches (alignement des icônes sous Windows 11)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "difficile",
    "section": "difficile",
    "titre": "L'utilisateur difficile",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Souvent, un utilisateur en colère ne l'est pas contre toi : ils sont bloqués, stressés, parfois en retard. Quelques profils fréquents :"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Profil",
         "Ce qui aide"
        ],
        "lignes": [
         [
          "**Le pressé / stressé** (échéance)",
          "Montrer que tu prends l'urgence au sérieux, poser peu de questions mais les bonnes, donner un délai honnête."
         ],
         [
          "**Le fâché**",
          "Le laisser s'exprimer, reconnaître l'émotion (« Je comprends que ce soit gênant »), puis recentrer sur une question fermée."
         ],
         [
          "**Le perdu** (peu à l'aise)",
          "Parler simplement, aller très lentement, ne jamais le faire sentir bête."
         ],
         [
          "**Le bavard**",
          "Résumer et recentrer poliment : « Pour avancer sur votre problème, j'aurais besoin de… »"
         ],
         [
          "**Celui qui invoque sa fonction**",
          "Rester courtois, appliquer la priorité qui découle de l'impact et de l'urgence, demander à ton responsable si une règle spéciale existe."
         ]
        ]
       }
      ]
     },
     {
      "k": "h1+l1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Quelques réflexes"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Reconnaître sans t'excuser pour ce qui n'est pas de ta faute** : « Je comprends que ce soit frustrant » plutôt que « c'est la faute du réseau ».",
         "**Proposer une action concrète et un délai réaliste**. Ne promets jamais ce que tu ne contrôles pas (« ce sera réglé dans une heure ») ; dis ce que tu fais toi-même et quand tu rappelles.",
         "**Ne pas répondre à l'agressivité par l'agressivité**, ni à la familiarité par la familiarité. Ton calme est ton meilleur outil.",
         "**Si l'appel devient insultant**, tu peux le dire calmement une fois, puis passer la main à ton responsable. Tu n'as pas à encaisser les insultes."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j2#difficile:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Profil",
       "Ce qui aide"
      ],
      "lignes": [
       [
        "**Le pressé / stressé** (échéance)",
        "Montrer que tu prends l'urgence au sérieux, poser peu de questions mais les bonnes, donner un délai honnête."
       ],
       [
        "**Le fâché**",
        "Le laisser s'exprimer, reconnaître l'émotion (« Je comprends que ce soit gênant »), puis recentrer sur une question fermée."
       ],
       [
        "**Le perdu** (peu à l'aise)",
        "Parler simplement, aller très lentement, ne jamais le faire sentir bête."
       ],
       [
        "**Le bavard**",
        "Résumer et recentrer poliment : « Pour avancer sur votre problème, j'aurais besoin de… »"
       ],
       [
        "**Celui qui invoque sa fonction**",
        "Rester courtois, appliquer la priorité qui découle de l'impact et de l'urgence, demander à ton responsable si une règle spéciale existe."
       ]
      ]
     },
     {
      "k": "prepa-j2#difficile:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Profil",
       "Ce qui aide"
      ],
      "lignes": [
       [
        "**Le pressé / stressé** (échéance)",
        "Montrer que tu prends l'urgence au sérieux, poser peu de questions mais les bonnes, donner un délai honnête."
       ],
       [
        "**Le fâché**",
        "Le laisser s'exprimer, reconnaître l'émotion (« Je comprends que ce soit gênant »), puis recentrer sur une question fermée."
       ],
       [
        "**Le perdu** (peu à l'aise)",
        "Parler simplement, aller très lentement, ne jamais le faire sentir bête."
       ],
       [
        "**Le bavard**",
        "Résumer et recentrer poliment : « Pour avancer sur votre problème, j'aurais besoin de… »"
       ],
       [
        "**Celui qui invoque sa fonction**",
        "Rester courtois, appliquer la priorité qui découle de l'impact et de l'urgence, demander à ton responsable si une règle spéciale existe."
       ]
      ]
     }
    ],
    "source": [],
    "umons": [
     "La conduite à tenir face à un appel agressif (avertissement, transfert au responsable, trace dans le ticket) est propre à chaque organisation : à demander à ton tuteur."
    ],
    "n": 3
   },
   {
    "id": "identite",
    "section": "identite",
    "titre": "Vérification d'identité et ingénierie sociale",
    "cartes": [
     {
      "k": "h1+p1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Pourquoi vérifier"
       },
       {
        "k": "p1",
        "genre": "texte",
        "t": "Le service desk dispose d'un pouvoir rare : il peut réinitialiser un mot de passe, débloquer un compte, ouvrir un accès. C'est exactement ce que cherche une personne malveillante qui appelle en se faisant passer pour quelqu'un d'autre."
       }
      ]
     },
     {
      "k": "h2+l1",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Les règles de base"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**On ne demande jamais le mot de passe** d'un utilisateur, et on ne l'accepte pas s'il le propose (« voici mon mot de passe »). Il doit rester secret, y compris pour le support.",
         "**Pour les actions sensibles** (mot de passe, accès, authentification multifacteur, redirection de courriel), on **vérifie l'identité** avec la méthode prévue par l'organisation (rappel sur un numéro déjà connu, code envoyé sur un moyen déjà enregistré, passage sur place avec une pièce d'identité…). Un matricule, une date de naissance ou le nom d'un responsable servent à retrouver le dossier, mais d'autres personnes peuvent les connaître : seuls, ils ne prouvent pas l'identité.",
         "Quand c'est possible, on **rappelle la personne sur un numéro déjà connu** de l'organisation, pas sur celui qu'elle donne au téléphone.",
         "On ne divulgue **aucune information** sur un autre compte (« Est-ce que Mme X est en congé ? », « Quel est son identifiant ? »).",
         "La procédure s'applique **même** si l'appelant est pressé, sympathique ou important."
        ]
       }
      ]
     },
     {
      "k": "h3+p2+l2",
      "parts": [
       {
        "k": "h3",
        "genre": "titre",
        "t": "L'ingénierie sociale"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "L'**ingénierie sociale** consiste à manipuler une personne pour obtenir une information ou une action, plutôt que de s'attaquer à une machine. Par téléphone, on parle aussi de vishing (hameçonnage vocal). Les ficelles reviennent souvent :"
       },
       {
        "k": "l2",
        "genre": "liste",
        "items": [
         "**L'autorité** : « Je suis le directeur / le responsable informatique / la sécurité. »",
         "**L'urgence** : « Je suis en réunion dans cinq minutes, c'est vital. »",
         "**La sympathie ou la pitié** : « Je suis nouveau, j'ai peur de me faire gronder. »",
         "**Le faux prétexte** (pretexting) : un scénario crédible, avec des détails glanés ailleurs (noms de collègues, vocabulaire interne).",
         "**L'inversion** : l'appelant se fait passer pour du support et te demande, à toi, un code ou un accès."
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
        "t": "Si tu te sens poussé à « faire une exception rapide », c'est le signe qu'il faut au contraire appliquer la procédure à la lettre. Tu peux dire : « C'est la procédure, elle vous protège autant que moi. » Si l'appel te paraît suspect, signale-le à ton responsable ou à la sécurité, même si tu n'as pas de preuve."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j2#identite:1",
      "type": "trou",
      "carte": 1,
      "t": "Quand c'est possible, on rappelle la personne sur un numéro déjà connu de l'organisation, pas sur celui qu'elle donne au téléphone.",
      "terme": "numéro déjà connu",
      "leurres": [
       "numéro qu'elle donne",
       "numéro masqué"
      ]
     },
     {
      "k": "prepa-j2#identite:2",
      "type": "notion",
      "carte": 2,
      "items": [
       [
        "L'autorité",
        "« Je suis le directeur / le responsable informatique / la sécurité. »"
       ],
       [
        "L'urgence",
        "« Je suis en réunion dans cinq minutes, c'est vital. »"
       ],
       [
        "La sympathie ou la pitié",
        "« Je suis nouveau, j'ai peur de me faire gronder. »"
       ],
       [
        "Le faux prétexte",
        "(pretexting) : un scénario crédible, avec des détails glanés ailleurs (noms de collègues, vocabulaire interne)."
       ],
       [
        "L'inversion",
        "l'appelant se fait passer pour du support et te demande, à toi, un code ou un accès."
       ]
      ]
     }
    ],
    "source": [
     "Centre pour la Cybersécurité Belgique (CCB) et Safeonweb.be : fiches grand public sur l'hameçonnage et l'ingénierie sociale. ENISA : rapports « Threat Landscape » sur l'ingénierie sociale. Ces sources décrivent les techniques ; la procédure à appliquer est celle de la DSI. NIST SP 800-63B : les questions de sécurité ne sont pas un moyen d'authentification acceptable ; récupération d'un compte."
    ],
    "umons": [
     "Les méthodes acceptées pour vérifier une identité (et ce qui sert seulement à retrouver le dossier), la procédure de réinitialisation et le cas des étudiants par rapport au personnel : à demander à ton tuteur. Ne les invente pas."
    ],
    "n": 4
   },
   {
    "id": "cloture",
    "section": "cloture",
    "titre": "Clôturer un appel",
    "cartes": [
     {
      "k": "p1+o1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "La clôture est facile à expédier quand on est pressé. Elle sert à rassurer et à dire clairement la suite, ce qui évite des malentendus."
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Récapituler** : ce qui a été fait, ce qui reste à faire, et par qui.",
         "**Donner le numéro du ticket** et expliquer comment le rappeler ou le suivre.",
         "**Donner un délai honnête** pour la suite.",
         "**Vérifier** : « Est-ce que cela vous convient ? Y a-t-il autre chose que je peux faire ? »",
         "**Remercier** et raccrocher après l'utilisateur.",
         "**Documenter tout de suite** : le ticket est complété pendant que tu t'en souviens."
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
        "t": "Modèle : « Pour résumer : j'ai redémarré votre session et le dossier réseau est revenu. Si cela se reproduit, rappelez-nous en donnant le numéro SD-1234. Y a-t-il autre chose pour vous aujourd'hui ? »"
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j2#cloture:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "**Récapituler** : ce qui a été fait, ce qui reste à faire, et par qui.",
       "**Donner le numéro du ticket** et expliquer comment le rappeler ou le suivre.",
       "**Donner un délai honnête** pour la suite.",
       "**Vérifier** : « Est-ce que cela vous convient ? Y a-t-il autre chose que je peux faire ? »",
       "**Remercier** et raccrocher après l'utilisateur.",
       "**Documenter tout de suite** : le ticket est complété pendant que tu t'en souviens."
      ]
     }
    ],
    "source": [
     "Pour l'utilisateur difficile et la clôture, même référence : conduite d'un entretien (écouter, clarifier, reformuler, expliquer la suite) : guide d'entretien du Parliamentary and Health Service Ombudsman (Royaume-Uni)."
    ],
    "umons": [],
    "n": 5
   }
  ]
 },
 {
  "id": "prepa-j3",
  "page": "stage/j3.html",
  "titre": "Jour 3 · Jira, du ticket à la clôture",
  "quiz": "stage-j3",
  "chapitres": [
   {
    "id": "jsm",
    "section": "jsm",
    "titre": "Jira Service Management en bref",
    "cartes": [
     {
      "k": "p1+l1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Jira Service Management (JSM) est l'outil de tickets d'Atlassian pour les services informatiques. Il présente **deux faces** :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Le **portail** : ce que voit l'utilisateur (le « client » ou « demandeur »). Il choisit un **type de demande** (« Signaler un incident », « Demander un logiciel », etc.), remplit un formulaire, suit ses tickets et lit les articles de la base de connaissances.",
         "La **vue agent** : ce que voit le service desk. Les tickets arrivent dans des **files d'attente** (queues) ; l'agent les ouvre, change le statut, commente, assigne, relie."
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
        "t": "Un ticket peut aussi naître d'un **courriel** envoyé à l'adresse du service, ou être créé par l'agent après un appel (sans doute fréquent pour toi ; la part de chaque canal à l'UMONS est à vérifier sur place)."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j3#jsm:1",
      "type": "trou",
      "carte": 0,
      "t": "La vue agent : ce que voit le service desk. Les tickets arrivent dans des files d'attente (queues) ; l'agent les ouvre, change le statut, commente, assigne, relie.",
      "terme": "files d'attente",
      "leurres": [
       "types de demande",
       "articles"
      ]
     }
    ],
    "source": [
     "Atlassian Support, JSM Cloud : comment les clients envoient leurs demandes (portail, courriel, création par un agent)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "anatomie",
    "section": "anatomie",
    "titre": "Anatomie d'un ticket et statuts",
    "cartes": [
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Champ",
         "À quoi il sert"
        ],
        "lignes": [
         [
          "**Clé** (ex. `SD-123`)",
          "Identifiant unique : c'est ce que tu donnes à l'utilisateur."
         ],
         [
          "**Résumé**",
          "Le titre. Il doit être lisible dans une liste."
         ],
         [
          "**Description**",
          "Le détail : contexte, message d'erreur, ce qui a été testé."
         ],
         [
          "**Type de ticket**",
          "Incident, demande de service, problème, changement…"
         ],
         [
          "**Demandeur** (reporter)",
          "La personne qui a le besoin. Peut différer de celle qui a appelé."
         ],
         [
          "**Responsable** (assignee)",
          "La personne chargée du ticket maintenant. L'équipe se lit plutôt dans la file d'attente ou dans un champ d'équipe, selon la configuration."
         ],
         [
          "**Priorité**",
          "Déduite de l'impact et de l'urgence (jour 1)."
         ],
         [
          "**Statut**",
          "L'étape du cycle de vie (voir plus bas)."
         ],
         [
          "**SLA**",
          "Compteurs de première réponse et de résolution, selon configuration."
         ],
         [
          "**Pièces jointes**",
          "Captures d'écran, journaux. Jamais de mots de passe."
         ],
         [
          "**Liens**",
          "Relier à un autre ticket (doublon, lié, bloque, ticket principal…)."
         ],
         [
          "**Étiquettes / composants**",
          "Classer pour retrouver et faire des statistiques (selon configuration)."
         ],
         [
          "**Activité**",
          "Historique des commentaires, des notes internes, des modifications de champs et des changements de statut."
         ]
        ]
       }
      ]
     },
     {
      "k": "h1+p1+t2",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Les statuts"
       },
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un statut décrit où en est le ticket ; le **flux de travail** (workflow) définit les passages autorisés d'un statut à l'autre (les transitions). Voici des exemples courants, sans garantie que ta DSI utilise les mêmes noms :"
       },
       {
        "k": "t2",
        "genre": "tableau",
        "entetes": [
         "Statut (exemple)",
         "Sens"
        ],
        "lignes": [
         [
          "Ouvert / Nouveau",
          "Le ticket vient d'arriver, personne ne l'a pris."
         ],
         [
          "En cours",
          "Un agent y travaille."
         ],
         [
          "En attente du client",
          "On attend la réponse de l'utilisateur ; le compteur SLA est souvent en pause."
         ],
         [
          "En attente d'un tiers / Escaladé",
          "Une autre équipe ou un fournisseur doit agir."
         ],
         [
          "Résolu",
          "La solution est en place, l'utilisateur est prévenu."
         ],
         [
          "Fermé / Annulé",
          "Terminé après confirmation, ou abandonné (avec raison notée)."
         ]
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j3#anatomie:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Champ",
       "À quoi il sert"
      ],
      "lignes": [
       [
        "**Clé** (ex. `SD-123`)",
        "Identifiant unique : c'est ce que tu donnes à l'utilisateur."
       ],
       [
        "**Résumé**",
        "Le titre. Il doit être lisible dans une liste."
       ],
       [
        "**Description**",
        "Le détail : contexte, message d'erreur, ce qui a été testé."
       ],
       [
        "**Type de ticket**",
        "Incident, demande de service, problème, changement…"
       ],
       [
        "**Demandeur** (reporter)",
        "La personne qui a le besoin. Peut différer de celle qui a appelé."
       ],
       [
        "**Responsable** (assignee)",
        "La personne chargée du ticket maintenant. L'équipe se lit plutôt dans la file d'attente ou dans un champ d'équipe, selon la configuration."
       ],
       [
        "**Priorité**",
        "Déduite de l'impact et de l'urgence (jour 1)."
       ],
       [
        "**Statut**",
        "L'étape du cycle de vie (voir plus bas)."
       ],
       [
        "**SLA**",
        "Compteurs de première réponse et de résolution, selon configuration."
       ],
       [
        "**Pièces jointes**",
        "Captures d'écran, journaux. Jamais de mots de passe."
       ],
       [
        "**Liens**",
        "Relier à un autre ticket (doublon, lié, bloque, ticket principal…)."
       ],
       [
        "**Étiquettes / composants**",
        "Classer pour retrouver et faire des statistiques (selon configuration)."
       ],
       [
        "**Activité**",
        "Historique des commentaires, des notes internes, des modifications de champs et des changements de statut."
       ]
      ]
     },
     {
      "k": "prepa-j3#anatomie:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Champ",
       "À quoi il sert"
      ],
      "lignes": [
       [
        "**Clé** (ex. `SD-123`)",
        "Identifiant unique : c'est ce que tu donnes à l'utilisateur."
       ],
       [
        "**Résumé**",
        "Le titre. Il doit être lisible dans une liste."
       ],
       [
        "**Description**",
        "Le détail : contexte, message d'erreur, ce qui a été testé."
       ],
       [
        "**Type de ticket**",
        "Incident, demande de service, problème, changement…"
       ],
       [
        "**Demandeur** (reporter)",
        "La personne qui a le besoin. Peut différer de celle qui a appelé."
       ],
       [
        "**Responsable** (assignee)",
        "La personne chargée du ticket maintenant. L'équipe se lit plutôt dans la file d'attente ou dans un champ d'équipe, selon la configuration."
       ],
       [
        "**Priorité**",
        "Déduite de l'impact et de l'urgence (jour 1)."
       ],
       [
        "**Statut**",
        "L'étape du cycle de vie (voir plus bas)."
       ],
       [
        "**SLA**",
        "Compteurs de première réponse et de résolution, selon configuration."
       ],
       [
        "**Pièces jointes**",
        "Captures d'écran, journaux. Jamais de mots de passe."
       ],
       [
        "**Liens**",
        "Relier à un autre ticket (doublon, lié, bloque, ticket principal…)."
       ],
       [
        "**Étiquettes / composants**",
        "Classer pour retrouver et faire des statistiques (selon configuration)."
       ],
       [
        "**Activité**",
        "Historique des commentaires, des notes internes, des modifications de champs et des changements de statut."
       ]
      ]
     },
     {
      "k": "prepa-j3#anatomie:3",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Statut (exemple)",
       "Sens"
      ],
      "lignes": [
       [
        "Ouvert / Nouveau",
        "Le ticket vient d'arriver, personne ne l'a pris."
       ],
       [
        "En cours",
        "Un agent y travaille."
       ],
       [
        "En attente du client",
        "On attend la réponse de l'utilisateur ; le compteur SLA est souvent en pause."
       ],
       [
        "En attente d'un tiers / Escaladé",
        "Une autre équipe ou un fournisseur doit agir."
       ],
       [
        "Résolu",
        "La solution est en place, l'utilisateur est prévenu."
       ],
       [
        "Fermé / Annulé",
        "Terminé après confirmation, ou abandonné (avec raison notée)."
       ]
      ]
     },
     {
      "k": "prepa-j3#anatomie:4",
      "type": "ligne",
      "carte": 1,
      "entetes": [
       "Statut (exemple)",
       "Sens"
      ],
      "lignes": [
       [
        "Ouvert / Nouveau",
        "Le ticket vient d'arriver, personne ne l'a pris."
       ],
       [
        "En cours",
        "Un agent y travaille."
       ],
       [
        "En attente du client",
        "On attend la réponse de l'utilisateur ; le compteur SLA est souvent en pause."
       ],
       [
        "En attente d'un tiers / Escaladé",
        "Une autre équipe ou un fournisseur doit agir."
       ],
       [
        "Résolu",
        "La solution est en place, l'utilisateur est prévenu."
       ],
       [
        "Fermé / Annulé",
        "Terminé après confirmation, ou abandonné (avec raison notée)."
       ]
      ]
     }
    ],
    "source": [
     "Documentation Atlassian (Atlassian Support) : « Jira Service Management Cloud », rubriques sur les files d'attente, les flux de travail, les SLA et les types de demande ; les personnes liées à un ticket ; l'activité d'un ticket."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "rediger",
    "section": "rediger",
    "titre": "Bien rédiger un ticket",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Pose-toi la question : **« Si quelqu'un d'autre ouvre ce ticket dans trois jours, sans m'appeler, peut-il agir ? »**"
       }
      ]
     },
     {
      "k": "h1+p2+t1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Le résumé"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "Une phrase courte qui dit **quoi, où, quel symptôme**. Évite « Problème », « Urgent », « PC »."
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "À éviter",
         "À préférer"
        ],
        "lignes": [
         [
          "Imprimante",
          "Imprimante du 2e étage, bâtiment A : pages blanches"
         ],
         [
          "Ne marche pas",
          "Outlook se ferme à l'ouverture sur le poste de Mme X (depuis ce matin)"
         ],
         [
          "URGENT !!!",
          "Salle B204 : 4 PC sur 24 sans affichage, examen demain 8 h 30"
         ],
         [
          "Mot de passe",
          "Déverrouillage du compte de M. Y après vérification d'identité"
         ]
        ]
       }
      ]
     },
     {
      "k": "h3+l1",
      "parts": [
       {
        "k": "h3",
        "genre": "titre",
        "t": "Les règles d'or"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Des faits, pas des opinions** : « le message dit 0x80070005 » plutôt que « Windows bugue ».",
         "**Un ticket = un sujet**. Deux problèmes distincts, deux tickets (liés si besoin).",
         "**Pas de données sensibles** : jamais de mot de passe, de code de vérification ou de donnée personnelle inutile, ni dans la description, ni dans les commentaires, ni dans les pièces jointes.",
         "**Une capture d'écran vaut dix lignes**, à condition qu'elle ne montre rien de sensible.",
         "**Relis-toi** : orthographe, noms, numéros de salle. Un ticket est un document de travail et une trace."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j3#rediger:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "À éviter",
       "À préférer"
      ],
      "lignes": [
       [
        "Imprimante",
        "Imprimante du 2e étage, bâtiment A : pages blanches"
       ],
       [
        "Ne marche pas",
        "Outlook se ferme à l'ouverture sur le poste de Mme X (depuis ce matin)"
       ],
       [
        "URGENT !!!",
        "Salle B204 : 4 PC sur 24 sans affichage, examen demain 8 h 30"
       ],
       [
        "Mot de passe",
        "Déverrouillage du compte de M. Y après vérification d'identité"
       ]
      ]
     },
     {
      "k": "prepa-j3#rediger:2",
      "type": "notion",
      "carte": 2,
      "items": [
       [
        "Des faits, pas des opinions",
        "« le message dit 0x80070005 » plutôt que « Windows bugue »."
       ],
       [
        "Un ticket = un sujet",
        ". Deux problèmes distincts, deux tickets (liés si besoin)."
       ],
       [
        "Pas de données sensibles",
        "jamais de mot de passe, de code de vérification ou de donnée personnelle inutile, ni dans la description, ni dans les commentaires, ni dans les pièces jointes."
       ],
       [
        "Une capture d'écran vaut dix lignes",
        ", à condition qu'elle ne montre rien de sensible."
       ],
       [
        "Relis-toi",
        "orthographe, noms, numéros de salle. Un ticket est un document de travail et une trace."
       ]
      ]
     }
    ],
    "source": [
     "Consortium for Service Innovation, KCS v6 Practices Guide : décrire le problème avec les mots et le contexte du demandeur. Le modèle de description ci-dessus est une méthode d'exercice ; celui de la DSI est à vérifier sur place."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "commentaires",
    "section": "commentaires",
    "titre": "Commentaires publics et notes internes",
    "cartes": [
     {
      "k": "p1+l1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Dans JSM, un commentaire peut être :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Public** (« Répondre au client ») : l'utilisateur le voit et reçoit en général une notification. C'est la réponse officielle.",
         "**Interne** (« Ajouter une note interne ») : le demandeur ne la voit pas sur le portail ; les agents la voient, ainsi que les collaborateurs du projet autorisés, selon les permissions. C'est l'endroit des échanges techniques, des pistes testées, des consignes pour l'équipe suivante."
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
        "t": "Vérifie le bouton avant d'envoyer : une note technique ou un jugement envoyé au client en commentaire public ne se rattrape pas. Et même en note interne, écris comme si le texte pouvait être relu par la hiérarchie ou par l'utilisateur lors d'une réclamation : factuel et courtois."
       }
      ]
     },
     {
      "k": "h1+l2",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Bien commenter"
       },
       {
        "k": "l2",
        "genre": "liste",
        "items": [
         "**Public** : remercie, explique ce qui a été fait, dis ce que l'utilisateur doit faire ensuite et à quelle échéance. Pas de jargon, pas de reproche.",
         "**Interne** : dis ce que tu as testé et ce que tu en déduis, pour que personne ne refasse la même chose.",
         "Mets **chaque appel ou contact** en commentaire (heure, résumé), pour garder l'historique."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j3#commentaires:1",
      "type": "trou",
      "carte": 0,
      "t": "Public (« Répondre au client ») : l'utilisateur le voit et reçoit en général une notification. C'est la réponse officielle.",
      "terme": "Public",
      "leurres": [
       "Interne",
       "Privé"
      ]
     },
     {
      "k": "prepa-j3#commentaires:2",
      "type": "trou",
      "carte": 0,
      "t": "Interne (« Ajouter une note interne ») : le demandeur ne la voit pas sur le portail ; les agents la voient, ainsi que les collaborateurs du projet autorisés, selon les permissions. C'est l'endroit des échanges techniques, des pistes testées, des consignes pour l'équipe suivante.",
      "terme": "Interne",
      "leurres": [
       "Public",
       "Urgent"
      ]
     }
    ],
    "source": [
     "Atlassian Support, JSM Cloud : répondre au client ou ajouter une note interne ; les collaborateurs et ce qu'ils voient."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "kb",
    "section": "kb",
    "titre": "La base de connaissances",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Une base de connaissances (knowledge base, KB) rassemble des articles que l'on peut réutiliser : la réponse au problème qui revient. Dans l'écosystème Atlassian, JSM s'associe à **Confluence** pour héberger les articles et les montrer dans le portail et dans le ticket (selon la configuration)."
       }
      ]
     },
     {
      "k": "p2+l1",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Elle sert à deux publics :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Les **utilisateurs** (N0) : articles publics qui évitent d'ouvrir un ticket (« Configurer eduroam », « Réinitialiser mon mot de passe »).",
         "Les **agents** : procédures internes, plus techniques."
        ]
       }
      ]
     },
     {
      "k": "h1+l2",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Un bon article"
       },
       {
        "k": "l2",
        "genre": "liste",
        "items": [
         "**Titre** : le symptôme tel que l'utilisateur le dirait (« Je ne reçois plus mes courriels sur mon téléphone »).",
         "**Cause** en une phrase, si elle est établie (sinon, on ne l'invente pas).",
         "**Solution** en étapes numérotées, une action par étape, avec captures.",
         "**Quand escalader** et vers qui.",
         "**Mots-clés** pour que la recherche le trouve.",
         "**Date et auteur**, pour savoir quand le revoir."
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
        "t": "Avant d'écrire, **cherche** : ne crée pas un doublon. Après avoir résolu un ticket, relie l'article au ticket pour mesurer ce qui est réellement utile."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j3#kb:1",
      "type": "notion",
      "carte": 2,
      "items": [
       [
        "Titre",
        "le symptôme tel que l'utilisateur le dirait (« Je ne reçois plus mes courriels sur mon téléphone »)."
       ],
       [
        "Cause",
        "en une phrase, si elle est établie (sinon, on ne l'invente pas)."
       ],
       [
        "Solution",
        "en étapes numérotées, une action par étape, avec captures."
       ],
       [
        "Quand escalader",
        "et vers qui."
       ],
       [
        "Mots-clés",
        "pour que la recherche le trouve."
       ],
       [
        "Date et auteur",
        ", pour savoir quand le revoir."
       ]
      ]
     },
     {
      "k": "prepa-j3#kb:2",
      "type": "trou",
      "carte": 3,
      "t": "Avant d'écrire, cherche : ne crée pas un doublon. Après avoir résolu un ticket, relie l'article au ticket pour mesurer ce qui est réellement utile.",
      "terme": "cherche",
      "leurres": [
       "écris",
       "supprime"
      ]
     }
    ],
    "source": [
     "Consortium for Service Innovation, KCS v6 Practices Guide : structure d'un article (problème, environnement, résolution ; la cause est facultative)."
    ],
    "umons": [
     "Où se trouve la base de connaissances de la DSI (Confluence ? autre ?), qui peut y écrire, et quel modèle d'article utiliser : à demander à ton tuteur."
    ],
    "n": 5
   }
  ]
 },
 {
  "id": "prepa-j4",
  "page": "stage/j4.html",
  "titre": "Jour 4 · Windows côté poste",
  "quiz": "stage-j4",
  "chapitres": [
   {
    "id": "outils",
    "section": "outils",
    "titre": "Les outils de diagnostic intégrés",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Avant de chercher la cause, **regarde ce que Windows te dit déjà**. Tous ces outils sont installés d'origine. Ouvre-les avec Windows + R (Exécuter) en tapant la commande."
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Outil",
         "Commande",
         "Ce qu'on y cherche"
        ],
        "lignes": [
         [
          "Gestionnaire des tâches",
          "Ctrl + Maj + Échap",
          "Quel processus consomme processeur, mémoire, disque ? Programmes au démarrage."
         ],
         [
          "Moniteur de ressources",
          "`resmon`",
          "Détail disque / réseau par processus."
         ],
         [
          "Observateur d'événements",
          "`eventvwr`",
          "Erreurs et avertissements : journaux « Système » et « Application »."
         ],
         [
          "Gestionnaire de périphériques",
          "`devmgmt.msc`",
          "Pilotes manquants ou en erreur (point d'exclamation jaune)."
         ],
         [
          "Gestion des disques",
          "`diskmgmt.msc`",
          "Disques, partitions, espace libre."
         ],
         [
          "Services",
          "`services.msc`",
          "Service arrêté, démarré, type de démarrage."
         ],
         [
          "Informations système",
          "`msinfo32`",
          "Version de Windows, BIOS/UEFI, mémoire, état du démarrage sécurisé."
         ],
         [
          "Version de Windows",
          "`winver`",
          "Version et build installés."
         ],
         [
          "Gestion de l'ordinateur",
          "`compmgmt.msc`",
          "Entrée commune vers la plupart des outils ci-dessus."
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
        "t": "Un poste lent : regarde dans l'ordre **le disque** (utilisation à 100 % ?), **la mémoire**, **le processeur**, puis **les programmes au démarrage**. Une cause évidente (une mise à jour en cours, un antivirus qui analyse) évite bien des recherches."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j4#outils:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Outil",
       "Ce qu'on y cherche"
      ],
      "lignes": [
       [
        "Gestionnaire des tâches",
        "Quel processus consomme processeur, mémoire, disque ? Programmes au démarrage."
       ],
       [
        "Moniteur de ressources",
        "Détail disque / réseau par processus."
       ],
       [
        "Observateur d'événements",
        "Erreurs et avertissements : journaux « Système » et « Application »."
       ],
       [
        "Gestionnaire de périphériques",
        "Pilotes manquants ou en erreur (point d'exclamation jaune)."
       ],
       [
        "Gestion des disques",
        "Disques, partitions, espace libre."
       ],
       [
        "Services",
        "Service arrêté, démarré, type de démarrage."
       ],
       [
        "Informations système",
        "Version de Windows, BIOS/UEFI, mémoire, état du démarrage sécurisé."
       ],
       [
        "Version de Windows",
        "Version et build installés."
       ],
       [
        "Gestion de l'ordinateur",
        "Entrée commune vers la plupart des outils ci-dessus."
       ]
      ]
     },
     {
      "k": "prepa-j4#outils:2",
      "type": "saisie",
      "carte": 0,
      "entetes": [
       "Commande",
       "Outil"
      ],
      "lignes": [
       [
        "`resmon`",
        "Moniteur de ressources"
       ],
       [
        "`eventvwr`",
        "Observateur d'événements"
       ],
       [
        "`devmgmt.msc`",
        "Gestionnaire de périphériques"
       ],
       [
        "`services.msc`",
        "Services"
       ],
       [
        "`winver`",
        "Version de Windows"
       ]
      ]
     },
     {
      "k": "prepa-j4#outils:3",
      "type": "trou",
      "carte": 1,
      "t": "Un poste lent : regarde dans l'ordre le disque (utilisation à 100 % ?), la mémoire, le processeur, puis les programmes au démarrage. Une cause évidente (une mise à jour en cours, un antivirus qui analyse) évite bien des recherches.",
      "terme": "le disque",
      "leurres": [
       "l'écran",
       "la souris"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : documentation de `systeminfo`, `tasklist` et `Get-WinEvent` (références de commandes Windows et PowerShell)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "profils",
    "section": "profils",
    "titre": "Profils utilisateur",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un **profil** contient tout ce qui est propre à un utilisateur : bureau, documents, réglages d'applications, fond d'écran. Sur un poste, il se trouve dans `C:\\Users\\nom_utilisateur`. Le profil est créé à la **première ouverture de session** à partir du profil par défaut (`C:\\Users\\Default`)."
       }
      ]
     },
     {
      "k": "h1+l1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Types de profils"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Local** : stocké sur ce poste uniquement.",
         "**Itinérant** (roaming) : copié depuis et vers un serveur, pour suivre l'utilisateur d'un poste à l'autre.",
         "**Temporaire** : Windows ouvre une session avec un profil provisoire quand le vrai profil ne peut pas être chargé ; tout ce qui est modifié est perdu à la déconnexion."
        ]
       }
      ]
     },
     {
      "k": "h2+l2",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Symptômes d'un profil abîmé"
       },
       {
        "k": "l2",
        "genre": "liste",
        "items": [
         "Message du type « Nous ne pouvons pas nous connecter à votre compte » ou « Impossible de charger votre profil ».",
         "Bureau vide, documents « disparus », fond d'écran par défaut, menu Démarrer qui ne s'ouvre plus. Ces signes seuls ne suffisent pas : on cherche le message affiché à la connexion et le profil réellement chargé.",
         "Applications qui oublient leurs réglages à chaque ouverture."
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
        "t": "Un profil temporaire **n'efface pas l'ancien profil** : les données s'y trouvent en général encore, mais on ne peut pas le garantir avant vérification. Ne supprime donc rien et ne promets pas de « tout retrouver » : escalade selon la procédure, en précisant le message exact et le compte concerné."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j4#profils:1",
      "type": "notion",
      "carte": 1,
      "items": [
       [
        "Local",
        "stocké sur ce poste uniquement."
       ],
       [
        "Itinérant",
        "(roaming) : copié depuis et vers un serveur, pour suivre l'utilisateur d'un poste à l'autre."
       ],
       [
        "Temporaire",
        "Windows ouvre une session avec un profil provisoire quand le vrai profil ne peut pas être chargé ; tout ce qui est modifié est perdu à la déconnexion."
       ]
      ]
     },
     {
      "k": "prepa-j4#profils:2",
      "type": "trou",
      "carte": 3,
      "t": "Un profil temporaire n'efface pas l'ancien profil : les données s'y trouvent en général encore, mais on ne peut pas le garantir avant vérification. Ne supprime donc rien et ne promets pas de « tout retrouver » : escalade selon la procédure, en précisant le message exact et le compte concerné.",
      "terme": "n'efface pas l'ancien profil",
      "leurres": [
       "supprime l'ancien profil",
       "remplace l'ancien profil"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : types de profils utilisateur ; Microsoft Support : « Nous ne pouvons pas nous connecter à votre compte » (profil temporaire)."
    ],
    "umons": [
     "À l'UMONS, la gestion des profils (itinérants ? redirection de dossiers vers un serveur ? OneDrive ?) conditionne la réparation. À demander à ton tuteur, ainsi que la procédure de sauvegarde avant intervention."
    ],
    "n": 2
   },
   {
    "id": "maj",
    "section": "maj",
    "titre": "Mises à jour Windows",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Les mises à jour de sécurité et de qualité arrivent régulièrement. Elles sont à l'origine de nombreux appels : redémarrage non prévu, lenteur, échec d'installation."
       }
      ]
     },
     {
      "k": "h1+l1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Où regarder"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Paramètres → Windows Update** : état, mises à jour en attente, **historique des mises à jour** (réussites et échecs, avec un code d'erreur), possibilité de **désinstaller** une mise à jour récente.",
         "**services.msc** : le service « Windows Update » est-il arrêté ou désactivé ?",
         "**Espace disque** : une mise à jour a besoin de place libre."
        ]
       }
      ]
     },
     {
      "k": "h2+o1",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Que faire quand une mise à jour échoue"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "Noter le **code d'erreur** de l'historique.",
         "Vérifier l'espace disque et l'heure / le fuseau horaire du poste.",
         "Redémarrer, puis relancer la recherche de mises à jour.",
         "Utiliser l'**utilitaire de résolution des problèmes** Windows Update : sous Windows 11, Paramètres → Système → Résolution des problèmes → Autres utilitaires ; sous Windows 10, Paramètres → Mise à jour et sécurité → Résolution des problèmes. Selon la version, Windows peut renvoyer vers l'application Obtenir de l'aide.",
         "Réparer l'image système (`DISM` puis `sfc`, voir la section suivante).",
         "Si cela persiste : escalader avec le code d'erreur et ce qui a été tenté."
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
        "t": "Dans un parc géré, les mises à jour sont souvent déployées par un outil central (WSUS, Intune, Configuration Manager…) : l'utilisateur n'a pas la main sur les versions installées. Ne force pas de mise à jour sans l'accord de l'équipe qui gère le parc."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j4#maj:1",
      "type": "ordre",
      "carte": 2,
      "items": [
       "Noter le **code d'erreur** de l'historique.",
       "Vérifier l'espace disque et l'heure / le fuseau horaire du poste.",
       "Redémarrer, puis relancer la recherche de mises à jour.",
       "Utiliser l'**utilitaire de résolution des problèmes** Windows Update : sous Windows 11, Paramètres → Système → Résolution des problèmes → Autres utilitaires ; sous Windows 10, Paramètres → Mise à jour et sécurité → Résolution des problèmes. Selon la version, Windows peut renvoyer vers l'application Obtenir de l'aide.",
       "Réparer l'image système (`DISM` puis `sfc`, voir la section suivante).",
       "Si cela persiste : escalader avec le code d'erreur et ce qui a été tenté."
      ]
     },
     {
      "k": "prepa-j4#maj:2",
      "type": "trou",
      "carte": 2,
      "t": "Noter le code d'erreur de l'historique.",
      "terme": "code d'erreur",
      "leurres": [
       "nom du poste",
       "mot de passe"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : « Résoudre les problèmes de Windows Update » et « Historique des mises à jour Windows » (documentation pour Windows 10 et 11) ; Microsoft Support : utilitaire de résolution des problèmes de Windows Update."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "reparer",
    "section": "reparer",
    "titre": "Réparer : sfc, DISM, chkdsk",
    "cartes": [
     {
      "k": "p1+t1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Trois outils, trois niveaux de réparation. Ils s'exécutent dans une invite de commandes ou un PowerShell **« en tant qu'administrateur »**."
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Outil",
         "Rôle",
         "Commande"
        ],
        "lignes": [
         [
          "**DISM**",
          "Vérifier et réparer l'image Windows (la source des composants système).",
          "`DISM /Online /Cleanup-Image /RestoreHealth`"
         ],
         [
          "**sfc**",
          "Vérifier les fichiers système et les remplacer par des copies saines.",
          "`sfc /scannow`"
         ],
         [
          "**chkdsk**",
          "Vérifier le système de fichiers du disque.",
          "`chkdsk C: /scan`"
         ]
        ]
       }
      ]
     },
     {
      "k": "h1+p2",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Dans quel ordre ?"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "La documentation de Microsoft indique, quand `sfc` ne parvient pas à réparer, d'exécuter `DISM` pour restaurer l'image, puis de relancer `sfc`. Une pratique courante est donc : **DISM `/RestoreHealth`, puis `sfc /scannow`**, puis redémarrer."
       }
      ]
     },
     {
      "k": "h2+l1",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Lire le résultat de sfc"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "« La Protection des ressources Windows n'a trouvé aucune violation d'intégrité » : rien à réparer de ce côté.",
         "« …a trouvé des fichiers corrompus et les a réparés » : redémarre et teste.",
         "« …a trouvé des fichiers corrompus mais n'a pas pu en réparer certains » : lance DISM puis recommence ; sinon, escalade avec le journal."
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
        "t": "Les journaux sont dans `C:\\Windows\\Logs\\CBS\\CBS.log` (sfc) et `C:\\Windows\\Logs\\DISM\\dism.log` (DISM)."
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
        "t": "`chkdsk` avec réparation (`/f`, `/r`) peut nécessiter un redémarrage et durer longtemps. Sur un disque qui montre des signes de défaillance (bruits, erreurs répétées), la priorité est la **sauvegarde** des données, pas la réparation."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j4#reparer:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Outil",
       "Rôle"
      ],
      "lignes": [
       [
        "**DISM**",
        "Vérifier et réparer l'image Windows (la source des composants système)."
       ],
       [
        "**sfc**",
        "Vérifier les fichiers système et les remplacer par des copies saines."
       ],
       [
        "**chkdsk**",
        "Vérifier le système de fichiers du disque."
       ]
      ]
     },
     {
      "k": "prepa-j4#reparer:2",
      "type": "saisie",
      "carte": 0,
      "entetes": [
       "Commande",
       "Rôle"
      ],
      "lignes": [
       [
        "`sfc /scannow`",
        "Vérifier les fichiers système et les remplacer par des copies saines."
       ],
       [
        "`chkdsk C: /scan`",
        "Vérifier le système de fichiers du disque."
       ]
      ]
     },
     {
      "k": "prepa-j4#reparer:3",
      "type": "trou",
      "carte": 2,
      "t": "« …a trouvé des fichiers corrompus mais n'a pas pu en réparer certains » : lance DISM puis recommence ; sinon, escalade avec le journal.",
      "terme": "DISM",
      "leurres": [
       "chkdsk",
       "winver"
      ]
     }
    ],
    "source": [
     "Microsoft Learn / Microsoft Support : « Utiliser l'outil Vérificateur des fichiers système », « Réparer une image Windows » (DISM), référence de `chkdsk`."
    ],
    "umons": [],
    "n": 4
   },
   {
    "id": "winre",
    "section": "winre",
    "titre": "WinRE : l'environnement de récupération",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "**WinRE** (Windows Recovery Environment) est un mini-Windows installé sur une partition de récupération. Il permet de réparer un poste qui ne démarre plus."
       }
      ]
     },
     {
      "k": "h1+l1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Comment y accéder"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Depuis Windows** : maintenir Maj en cliquant sur Redémarrer, ou la commande `shutdown /r /o /t 0`.",
         "**Automatiquement** : après plusieurs échecs de démarrage consécutifs, Windows lance la réparation automatique, qui conduit à WinRE.",
         "**Depuis un support d'installation** Windows : « Réparer l'ordinateur » à la place d'« Installer maintenant »."
        ]
       }
      ]
     },
     {
      "k": "h2+p2+t1",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Ce qu'on y trouve (Dépannage, puis Options avancées)"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "« Réinitialiser ce PC » est directement sous **Dépannage** ; les autres outils sont dans **Dépannage → Options avancées**."
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Option",
         "À quoi elle sert"
        ],
        "lignes": [
         [
          "Réparation du démarrage",
          "Tente de corriger automatiquement les problèmes de démarrage."
         ],
         [
          "Restauration du système",
          "Revient à un point de restauration antérieur, si la protection était activée."
         ],
         [
          "Désinstaller les mises à jour",
          "Supprime la dernière mise à jour de qualité ou de fonctionnalités."
         ],
         [
          "Invite de commandes",
          "Outils en ligne de commande (`sfc`, `DISM`, `chkdsk`) sur l'installation hors ligne."
         ],
         [
          "Paramètres de démarrage",
          "Dont le mode sans échec."
         ],
         [
          "Réinitialiser ce PC (sous Dépannage)",
          "Réinstalle Windows, en conservant ou non les fichiers. **Dernier recours.**"
         ]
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
        "t": "La commande `reagentc /info` indique si WinRE est activé sur le poste et où il est installé."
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
        "t": "Avant « Réinitialiser ce PC » ou toute réinstallation, vérifie qu'il y a une sauvegarde et que la procédure de la maison l'autorise. Sur un poste d'organisation, le master ou l'outil de déploiement fait normalement ce travail (jour 9)."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j4#winre:1",
      "type": "paires",
      "carte": 2,
      "entetes": [
       "Option",
       "À quoi elle sert"
      ],
      "lignes": [
       [
        "Réparation du démarrage",
        "Tente de corriger automatiquement les problèmes de démarrage."
       ],
       [
        "Restauration du système",
        "Revient à un point de restauration antérieur, si la protection était activée."
       ],
       [
        "Désinstaller les mises à jour",
        "Supprime la dernière mise à jour de qualité ou de fonctionnalités."
       ],
       [
        "Invite de commandes",
        "Outils en ligne de commande (`sfc`, `DISM`, `chkdsk`) sur l'installation hors ligne."
       ],
       [
        "Paramètres de démarrage",
        "Dont le mode sans échec."
       ],
       [
        "Réinitialiser ce PC (sous Dépannage)",
        "Réinstalle Windows, en conservant ou non les fichiers. **Dernier recours.**"
       ]
      ]
     },
     {
      "k": "prepa-j4#winre:2",
      "type": "ligne",
      "carte": 2,
      "entetes": [
       "Option",
       "À quoi elle sert"
      ],
      "lignes": [
       [
        "Réparation du démarrage",
        "Tente de corriger automatiquement les problèmes de démarrage."
       ],
       [
        "Restauration du système",
        "Revient à un point de restauration antérieur, si la protection était activée."
       ],
       [
        "Désinstaller les mises à jour",
        "Supprime la dernière mise à jour de qualité ou de fonctionnalités."
       ],
       [
        "Invite de commandes",
        "Outils en ligne de commande (`sfc`, `DISM`, `chkdsk`) sur l'installation hors ligne."
       ],
       [
        "Paramètres de démarrage",
        "Dont le mode sans échec."
       ],
       [
        "Réinitialiser ce PC (sous Dépannage)",
        "Réinstalle Windows, en conservant ou non les fichiers. **Dernier recours.**"
       ]
      ]
     },
     {
      "k": "prepa-j4#winre:3",
      "type": "trou",
      "carte": 3,
      "t": "La commande reagentc /info indique si WinRE est activé sur le poste et où il est installé.",
      "terme": "reagentc /info",
      "leurres": [
       "winver",
       "sfc /scannow"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : « Windows Recovery Environment (Windows RE) » et « Options de démarrage avancées » (documentation Windows 10 et 11)."
    ],
    "umons": [],
    "n": 5
   }
  ]
 },
 {
  "id": "prepa-j5",
  "page": "stage/j5.html",
  "titre": "Jour 5 · Le réseau côté utilisateur",
  "quiz": "stage-j5",
  "chapitres": [
   {
    "id": "notions",
    "section": "notions",
    "titre": "Les notions utiles",
    "cartes": [
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Notion",
         "En clair"
        ],
        "lignes": [
         [
          "**Adresse IP**",
          "L'adresse du poste sur le réseau (ex. `192.168.1.25`)."
         ],
         [
          "**Masque de sous-réseau**",
          "Dit quelles adresses sont « dans le même réseau » (ex. `255.255.255.0`, noté `/24`)."
         ],
         [
          "**Passerelle par défaut**",
          "Le routeur par lequel on sort du réseau local, notamment vers Internet."
         ],
         [
          "**DHCP**",
          "Service qui distribue automatiquement adresse, masque, passerelle et serveurs DNS."
         ],
         [
          "**DNS**",
          "L'annuaire qui traduit un nom (`www.example.org`) en adresse IP."
         ],
         [
          "**Adresse MAC**",
          "Identifiant de la carte réseau, utilisé sur le réseau local."
         ]
        ]
       }
      ]
     },
     {
      "k": "h1+o1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "DHCP : la poignée de main en quatre temps"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Discover** : le poste crie, en diffusion, « Y a-t-il un serveur DHCP ? ».",
         "**Offer** : un serveur propose une adresse.",
         "**Request** : le poste demande formellement cette adresse.",
         "**Acknowledge** : le serveur confirme et fixe la durée du **bail** (lease)."
        ]
       }
      ]
     },
     {
      "k": "h2+p1",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "APIPA : l'adresse 169.254.x.x"
       },
       {
        "k": "p1",
        "genre": "texte",
        "t": "Si un poste configuré en DHCP ne reçoit aucune réponse, Windows s'attribue lui-même une adresse en **169.254.0.0/16** (adressage « link-local », appelé APIPA chez Microsoft). Cette adresse ne permet de parler qu'au réseau local immédiat, pas à Internet."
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
        "t": "Une adresse en `169.254.x.x` veut dire « **le poste n'a pas réussi à joindre un serveur DHCP** ». Ce n'est pas un problème de DNS ni de site web : cherche du côté du câble / Wi-Fi, du port, du VLAN, ou du service DHCP."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j5#notions:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Notion",
       "En clair"
      ],
      "lignes": [
       [
        "**Adresse IP**",
        "L'adresse du poste sur le réseau (ex. `192.168.1.25`)."
       ],
       [
        "**Masque de sous-réseau**",
        "Dit quelles adresses sont « dans le même réseau » (ex. `255.255.255.0`, noté `/24`)."
       ],
       [
        "**Passerelle par défaut**",
        "Le routeur par lequel on sort du réseau local, notamment vers Internet."
       ],
       [
        "**DHCP**",
        "Service qui distribue automatiquement adresse, masque, passerelle et serveurs DNS."
       ],
       [
        "**DNS**",
        "L'annuaire qui traduit un nom (`www.example.org`) en adresse IP."
       ],
       [
        "**Adresse MAC**",
        "Identifiant de la carte réseau, utilisé sur le réseau local."
       ]
      ]
     },
     {
      "k": "prepa-j5#notions:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Notion",
       "En clair"
      ],
      "lignes": [
       [
        "**Adresse IP**",
        "L'adresse du poste sur le réseau (ex. `192.168.1.25`)."
       ],
       [
        "**Masque de sous-réseau**",
        "Dit quelles adresses sont « dans le même réseau » (ex. `255.255.255.0`, noté `/24`)."
       ],
       [
        "**Passerelle par défaut**",
        "Le routeur par lequel on sort du réseau local, notamment vers Internet."
       ],
       [
        "**DHCP**",
        "Service qui distribue automatiquement adresse, masque, passerelle et serveurs DNS."
       ],
       [
        "**DNS**",
        "L'annuaire qui traduit un nom (`www.example.org`) en adresse IP."
       ],
       [
        "**Adresse MAC**",
        "Identifiant de la carte réseau, utilisé sur le réseau local."
       ]
      ]
     },
     {
      "k": "prepa-j5#notions:3",
      "type": "ordre",
      "carte": 1,
      "items": [
       "**Discover** : le poste crie, en diffusion, « Y a-t-il un serveur DHCP ? ».",
       "**Offer** : un serveur propose une adresse.",
       "**Request** : le poste demande formellement cette adresse.",
       "**Acknowledge** : le serveur confirme et fixe la durée du **bail** (lease)."
      ]
     }
    ],
    "source": [
     "RFC 2131 (DHCP), RFC 3927 (adresses IPv4 link-local), RFC 1918 (adresses privées), RFC 1034 et 1035 (DNS), RFC 792 (ICMP, utilisé par ping). Microsoft Learn : documentation des commandes `ipconfig`, `ping`, `tracert`, `nslookup`."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "methode",
    "section": "methode",
    "titre": "Du plus proche au plus lointain",
    "cartes": [
     {
      "k": "p1+o1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Le principe : tester d'abord ce qui est près de l'utilisateur, puis s'éloigner. Le premier test qui échoue oriente vers une zone à vérifier. Prudence : un équipement peut fonctionner tout en refusant le ping (pare-feu), donc un échec de ping est un indice, pas une preuve."
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Le poste lui-même** : `ping 127.0.0.1`. Échec = la pile réseau du poste est en cause.",
         "**Sa configuration** : `ipconfig /all`. Adresse valide ? 169.254 ? passerelle présente ?",
         "**La passerelle** : `ping` de l'adresse de la passerelle. Échec = piste locale (câble, Wi-Fi, port, VLAN), sauf si la passerelle filtre le ping : compare avec un poste voisin.",
         "**Une adresse publique** : `ping 8.8.8.8` par exemple (le résolveur public de Google ; la cible à utiliser à l'UMONS est à vérifier sur place). Réussite = cette adresse est joignable : la sortie fonctionne au moins pour ce test.",
         "**La résolution de noms** : `nslookup www.example.org` ou `ping www.example.org`. Si le nom est introuvable alors que l'étape 4 réussit, la **résolution de noms (DNS)** est la piste. Si le nom se résout mais que le ping expire, ce n'est pas le DNS : la destination peut filtrer le ping, teste le service lui-même (`Test-NetConnection … -Port 443`).",
         "**Le chemin** : `tracert` liste les routeurs qui répondent ; un saut muet (`*`) n'est pas forcément une panne. `pathping` ajoute des mesures de perte sur les sauts qui répondent."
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
        "t": "Une réponse « Délai d'attente de la demande dépassé » à un `ping` ne prouve pas que la machine est éteinte : elle peut simplement ne pas répondre au ping. Pour un service, teste le port avec `Test-NetConnection`."
       }
      ]
     },
     {
      "k": "h1+t1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Les commandes"
       },
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Commande",
         "Ce qu'elle fait"
        ],
        "lignes": [
         [
          "`ipconfig /all`",
          "Affiche adresse IP, masque, passerelle, serveurs DNS, serveur DHCP, bail, adresse MAC."
         ],
         [
          "`ipconfig /release` puis `/renew`",
          "Rend l'adresse actuelle puis en redemande une au serveur DHCP."
         ],
         [
          "`ipconfig /flushdns`",
          "Vide le cache DNS local (utile si un nom pointe vers une ancienne adresse)."
         ],
         [
          "`ping`",
          "Envoie des paquets ICMP et mesure la réponse. Un pare-feu peut bloquer le ping même si le service fonctionne."
         ],
         [
          "`tracert`",
          "Liste les routeurs traversés, un par un, jusqu'à la destination."
         ],
         [
          "`nslookup`",
          "Interroge un serveur DNS pour un nom, éventuellement un serveur précis (second argument)."
         ],
         [
          "`Test-NetConnection`",
          "(PowerShell) teste l'accès à un port TCP précis, par exemple 443 (HTTPS)."
         ]
        ]
       }
      ]
     },
     {
      "k": "h2+p2",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Quand rien ne va plus : la réinitialisation"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "Réservées aux postes dont la configuration réseau semble corrompue, et à faire avec l'accord de la procédure, ces commandes s'exécutent en administrateur et demandent un redémarrage :"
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
        "t": "Ces deux commandes réinitialisent la pile réseau : à ne pas lancer à l'aveugle. Essaie d'abord `ipconfig /release`, `/renew` et `/flushdns`, puis éventuellement le redémarrage de la carte (désactiver / réactiver)."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j5#methode:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "**Le poste lui-même** : `ping 127.0.0.1`. Échec = la pile réseau du poste est en cause.",
       "**Sa configuration** : `ipconfig /all`. Adresse valide ? 169.254 ? passerelle présente ?",
       "**La passerelle** : `ping` de l'adresse de la passerelle. Échec = piste locale (câble, Wi-Fi, port, VLAN), sauf si la passerelle filtre le ping : compare avec un poste voisin.",
       "**Une adresse publique** : `ping 8.8.8.8` par exemple (le résolveur public de Google ; la cible à utiliser à l'UMONS est à vérifier sur place). Réussite = cette adresse est joignable : la sortie fonctionne au moins pour ce test.",
       "**La résolution de noms** : `nslookup www.example.org` ou `ping www.example.org`. Si le nom est introuvable alors que l'étape 4 réussit, la **résolution de noms (DNS)** est la piste. Si le nom se résout mais que le ping expire, ce n'est pas le DNS : la destination peut filtrer le ping, teste le service lui-même (`Test-NetConnection … -Port 443`).",
       "**Le chemin** : `tracert` liste les routeurs qui répondent ; un saut muet (`*`) n'est pas forcément une panne. `pathping` ajoute des mesures de perte sur les sauts qui répondent."
      ]
     },
     {
      "k": "prepa-j5#methode:2",
      "type": "paires",
      "carte": 2,
      "entetes": [
       "Commande",
       "Ce qu'elle fait"
      ],
      "lignes": [
       [
        "`ipconfig /all`",
        "Affiche adresse IP, masque, passerelle, serveurs DNS, serveur DHCP, bail, adresse MAC."
       ],
       [
        "`ipconfig /release` puis `/renew`",
        "Rend l'adresse actuelle puis en redemande une au serveur DHCP."
       ],
       [
        "`ipconfig /flushdns`",
        "Vide le cache DNS local (utile si un nom pointe vers une ancienne adresse)."
       ],
       [
        "`ping`",
        "Envoie des paquets ICMP et mesure la réponse. Un pare-feu peut bloquer le ping même si le service fonctionne."
       ],
       [
        "`tracert`",
        "Liste les routeurs traversés, un par un, jusqu'à la destination."
       ],
       [
        "`nslookup`",
        "Interroge un serveur DNS pour un nom, éventuellement un serveur précis (second argument)."
       ],
       [
        "`Test-NetConnection`",
        "(PowerShell) teste l'accès à un port TCP précis, par exemple 443 (HTTPS)."
       ]
      ]
     },
     {
      "k": "prepa-j5#methode:3",
      "type": "saisie",
      "carte": 2,
      "entetes": [
       "Commande",
       "Ce qu'elle fait"
      ],
      "lignes": [
       [
        "`ipconfig /all`",
        "Affiche adresse IP, masque, passerelle, serveurs DNS, serveur DHCP, bail, adresse MAC."
       ],
       [
        "`ipconfig /flushdns`",
        "Vide le cache DNS local (utile si un nom pointe vers une ancienne adresse)."
       ],
       [
        "`tracert`",
        "Liste les routeurs traversés, un par un, jusqu'à la destination."
       ]
      ]
     }
    ],
    "source": [
     "Microsoft Learn, commandes Windows : ping, tracert, pathping, nslookup, ipconfig ; PowerShell : Test-NetConnection. Noms d'exemple réservés : RFC 2606 (`example.org`)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "eduroam",
    "section": "eduroam",
    "titre": "eduroam et le Wi-Fi d'organisation",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "**eduroam** (education roaming) est un réseau Wi-Fi mondial pour l'enseignement et la recherche : un utilisateur d'une institution peut se connecter dans une autre avec **son propre compte institutionnel**. Il repose sur l'authentification **802.1X** (WPA2 ou WPA3 « Enterprise ») : le poste prouve son identité avec un identifiant et un mot de passe, et non avec une clé Wi-Fi partagée."
       }
      ]
     },
     {
      "k": "h1+l1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Les pannes classiques"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Identifiant mal saisi** : eduroam attend en général un identifiant complet, de la forme `nom@domaine`, où le domaine est celui de l'institution.",
         "**Mot de passe changé récemment** (si l'institution utilise une connexion par mot de passe) : le poste peut garder l'ancien. On met à jour le mot de passe enregistré, ou on « oublie » le réseau, puis on se reconnecte avec le profil officiel de l'institution. Certaines institutions utilisent des certificats plutôt qu'un mot de passe.",
         "**Certificat du serveur** : un message d'avertissement ou de refus lié au certificat, souvent après un changement de configuration. Le profil de configuration fourni par l'institution règle normalement ce point.",
         "**Mauvais réseau choisi** : un réseau « invité » ou un réseau au nom proche, alors que la connexion doit se faire sur eduroam.",
         "**Appareil personnel** : configurations très variées ; le support se limite souvent à renvoyer vers le guide officiel."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j5#eduroam:1",
      "type": "notion",
      "carte": 1,
      "items": [
       [
        "Identifiant mal saisi",
        "eduroam attend en général un identifiant complet, de la forme `nom@domaine`, où le domaine est celui de l'institution."
       ],
       [
        "Mot de passe changé récemment",
        "(si l'institution utilise une connexion par mot de passe) : le poste peut garder l'ancien. On met à jour le mot de passe enregistré, ou on « oublie » le réseau, puis on se reconnecte avec le profil officiel de l'institution. Certaines institutions utilisent des certificats plutôt qu'un mot de passe."
       ],
       [
        "Certificat du serveur",
        "un message d'avertissement ou de refus lié au certificat, souvent après un changement de configuration. Le profil de configuration fourni par l'institution règle normalement ce point."
       ],
       [
        "Mauvais réseau choisi",
        "un réseau « invité » ou un réseau au nom proche, alors que la connexion doit se faire sur eduroam."
       ],
       [
        "Appareil personnel",
        "configurations très variées ; le support se limite souvent à renvoyer vers le guide officiel."
       ]
      ]
     }
    ],
    "source": [
     "eduroam.org : fonctionnement du service et outil de configuration (CAT). IEEE 802.1X : authentification par port. Microsoft Learn : réseaux sans fil WPA2/WPA3 Enterprise."
    ],
    "umons": [
     "La configuration d'eduroam à l'UMONS (domaine de l'identifiant, outil de configuration, certificat, réseaux invités, ce que le service desk prend en charge) : à demander à ton tuteur. Ne communique aucune information réelle à un utilisateur sans l'avoir confirmée."
    ],
    "n": 3
   },
   {
    "id": "lecteurs",
    "section": "lecteurs",
    "titre": "Lecteurs réseau et imprimantes",
    "cartes": [
     {
      "k": "h1+p1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Lecteurs réseau"
       },
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un lecteur réseau (`P:`, `S:`…) est un raccourci vers un dossier partagé sur un serveur, via le protocole SMB. Un chemin réseau s'écrit `\\\\serveur\\partage`."
       }
      ]
     },
     {
      "k": "p2+o1",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Quand « le lecteur P: ne marche plus », pose-toi ces questions dans l'ordre :"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "L'utilisateur est-il **sur le bon réseau** (sur site, ou à distance via VPN si l'accès l'exige) ?",
         "Le **nom du serveur** se résout-il (`nslookup`, `ping`) ?",
         "L'utilisateur a-t-il **encore le droit** d'y accéder (groupe, changement de service) ?",
         "Son **mot de passe a-t-il changé** ? Des identifiants anciens en cache peuvent bloquer l'accès.",
         "D'autres utilisateurs sont-ils touchés ? Si oui, la cause est commune (serveur, réseau, ou autorisations d'un groupe) : escalade avec le chemin, le message exact et les personnes touchées."
        ]
       }
      ]
     },
     {
      "k": "h2+p3+l1",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Imprimantes"
       },
       {
        "k": "p3",
        "genre": "texte",
        "t": "Une imprimante en réseau se connecte généralement de deux façons :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "via un **serveur d'impression** (`\\\\serveur\\imprimante`) qui centralise pilotes et files d'attente ;",
         "directement par **adresse IP** (port TCP/IP)."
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
        "t": "Un cas fréquent : une file bloquée. Sur un poste, on vérifie la file d'impression, puis on redémarre le **spouleur** (le service qui gère les travaux en attente) :"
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
        "t": "Ces commandes demandent un invite de commandes administrateur et **suppriment les travaux en attente** : prévient l'utilisateur. Sur un serveur d'impression partagé, ne touche à rien sans l'équipe responsable."
       }
      ]
     },
     {
      "k": "p5",
      "parts": [
       {
        "k": "p5",
        "genre": "texte",
        "t": "Autres causes fréquentes : mauvaise imprimante par défaut, pilote manquant ou obsolète, imprimante éteinte ou hors réseau, bourrage papier ou consommable à remplacer, droit d'impression absent."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j5#lecteurs:1",
      "type": "ordre",
      "carte": 1,
      "items": [
       "L'utilisateur est-il **sur le bon réseau** (sur site, ou à distance via VPN si l'accès l'exige) ?",
       "Le **nom du serveur** se résout-il (`nslookup`, `ping`) ?",
       "L'utilisateur a-t-il **encore le droit** d'y accéder (groupe, changement de service) ?",
       "Son **mot de passe a-t-il changé** ? Des identifiants anciens en cache peuvent bloquer l'accès.",
       "D'autres utilisateurs sont-ils touchés ? Si oui, la cause est commune (serveur, réseau, ou autorisations d'un groupe) : escalade avec le chemin, le message exact et les personnes touchées."
      ]
     },
     {
      "k": "prepa-j5#lecteurs:2",
      "type": "trou",
      "carte": 2,
      "t": "via un serveur d'impression (\\\\serveur\\imprimante) qui centralise pilotes et files d'attente ;",
      "terme": "serveur d'impression",
      "leurres": [
       "contrôleur de domaine",
       "serveur DNS"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : accès impossible à un dossier partagé ; Microsoft Support : travaux d'impression bloqués dans la file."
    ],
    "umons": [
     "La façon dont les imprimantes sont déployées à l'UMONS (serveur d'impression, impression « sécurisée » par badge, nommage des files) et ce que le service desk peut faire seul : à demander à ton tuteur."
    ],
    "n": 4
   }
  ]
 },
 {
  "id": "prepa-j6",
  "page": "stage/j6.html",
  "titre": "Jour 6 · Active Directory côté support",
  "quiz": "stage-j6",
  "chapitres": [
   {
    "id": "notions",
    "section": "notions",
    "titre": "Les notions utiles",
    "cartes": [
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Notion",
         "En clair"
        ],
        "lignes": [
         [
          "**Active Directory (AD DS)**",
          "L'annuaire de Microsoft : il centralise comptes, ordinateurs et groupes, et vérifie qui a le droit de faire quoi."
         ],
         [
          "**Domaine**",
          "Un ensemble de comptes et d'ordinateurs gérés ensemble, avec un nom (ex. `lab.local` dans notre labo)."
         ],
         [
          "**Contrôleur de domaine (DC)**",
          "Le serveur qui héberge l'annuaire et authentifie les connexions."
         ],
         [
          "**Objet**",
          "Un compte utilisateur, un ordinateur, un groupe, une imprimante…"
         ],
         [
          "**Unité d'organisation (OU)**",
          "Un « dossier » de l'annuaire, qui range les objets et permet de leur appliquer des GPO ou de déléguer des droits."
         ],
         [
          "**Groupe**",
          "Un ensemble d'utilisateurs auquel on donne des droits (accès à un dossier, une imprimante, une application). On donne les droits au groupe, pas à chaque personne."
         ],
         [
          "**GPO** (stratégie de groupe)",
          "Un jeu de paramètres appliqué automatiquement aux utilisateurs ou aux ordinateurs ; une GPO se lie à un site, au domaine ou à une OU (fond d'écran, lecteurs réseau, pare-feu…). Les règles de mot de passe des comptes du domaine se définissent au niveau du domaine, pas d'une OU."
         ],
         [
          "**Authentification Kerberos**",
          "Le mécanisme par défaut qui permet de se connecter au domaine sans renvoyer le mot de passe à chaque service."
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
        "t": "**Droits = groupes. Paramètres = GPO. Rangement = OU.** Si quelqu'un « n'a pas accès », on regarde d'abord ses groupes (c'est une piste, pas une certitude). Si un poste « n'a pas le bon réglage », on regarde les GPO qui s'y appliquent."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j6#notions:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Notion",
       "En clair"
      ],
      "lignes": [
       [
        "**Domaine**",
        "Un ensemble de comptes et d'ordinateurs gérés ensemble, avec un nom (ex. `lab.local` dans notre labo)."
       ],
       [
        "**Contrôleur de domaine (DC)**",
        "Le serveur qui héberge l'annuaire et authentifie les connexions."
       ],
       [
        "**Unité d'organisation (OU)**",
        "Un « dossier » de l'annuaire, qui range les objets et permet de leur appliquer des GPO ou de déléguer des droits."
       ],
       [
        "**Groupe**",
        "Un ensemble d'utilisateurs auquel on donne des droits (accès à un dossier, une imprimante, une application). On donne les droits au groupe, pas à chaque personne."
       ],
       [
        "**GPO** (stratégie de groupe)",
        "Un jeu de paramètres appliqué automatiquement aux utilisateurs ou aux ordinateurs ; une GPO se lie à un site, au domaine ou à une OU (fond d'écran, lecteurs réseau, pare-feu…). Les règles de mot de passe des comptes du domaine se définissent au niveau du domaine, pas d'une OU."
       ]
      ]
     },
     {
      "k": "prepa-j6#notions:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Notion",
       "En clair"
      ],
      "lignes": [
       [
        "**Active Directory (AD DS)**",
        "L'annuaire de Microsoft : il centralise comptes, ordinateurs et groupes, et vérifie qui a le droit de faire quoi."
       ],
       [
        "**Domaine**",
        "Un ensemble de comptes et d'ordinateurs gérés ensemble, avec un nom (ex. `lab.local` dans notre labo)."
       ],
       [
        "**Contrôleur de domaine (DC)**",
        "Le serveur qui héberge l'annuaire et authentifie les connexions."
       ],
       [
        "**Objet**",
        "Un compte utilisateur, un ordinateur, un groupe, une imprimante…"
       ],
       [
        "**Unité d'organisation (OU)**",
        "Un « dossier » de l'annuaire, qui range les objets et permet de leur appliquer des GPO ou de déléguer des droits."
       ],
       [
        "**Groupe**",
        "Un ensemble d'utilisateurs auquel on donne des droits (accès à un dossier, une imprimante, une application). On donne les droits au groupe, pas à chaque personne."
       ],
       [
        "**GPO** (stratégie de groupe)",
        "Un jeu de paramètres appliqué automatiquement aux utilisateurs ou aux ordinateurs ; une GPO se lie à un site, au domaine ou à une OU (fond d'écran, lecteurs réseau, pare-feu…). Les règles de mot de passe des comptes du domaine se définissent au niveau du domaine, pas d'une OU."
       ],
       [
        "**Authentification Kerberos**",
        "Le mécanisme par défaut qui permet de se connecter au domaine sans renvoyer le mot de passe à chaque service."
       ]
      ]
     },
     {
      "k": "prepa-j6#notions:3",
      "type": "trou",
      "carte": 1,
      "t": "Droits = groupes. Paramètres = GPO. Rangement = OU. Si quelqu'un « n'a pas accès », on regarde d'abord ses groupes (c'est une piste, pas une certitude). Si un poste « n'a pas le bon réglage », on regarde les GPO qui s'y appliquent.",
      "terme": "Droits = groupes",
      "leurres": [
       "Droits = GPO",
       "Droits = OU"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Active Directory Domain Services overview, Group Policy overview (liens sur site, domaine et OU), Group Policy processing, Account Policies (stratégie de compte au niveau du domaine), Active Directory security groups (droits donnés aux groupes)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "actes",
    "section": "actes",
    "titre": "Les actes du support",
    "cartes": [
     {
      "k": "h1+o1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Réinitialiser un mot de passe"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Vérifie l'identité** selon la procédure (jour 2) : jamais de réinitialisation sur la seule base « c'est moi ».",
         "Réinitialise avec un **mot de passe temporaire** et coche « l'utilisateur doit changer son mot de passe à la prochaine ouverture de session ».",
         "Transmets-le par le canal prévu (jamais par courriel en clair), puis note l'action dans le ticket **sans écrire le mot de passe**."
        ]
       }
      ]
     },
     {
      "k": "h2+p1+l1",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Déverrouiller un compte"
       },
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un compte se verrouille après un certain nombre d'échecs de connexion (seuil défini par la **stratégie de verrouillage du compte** ; un seuil à 0 désactive ce verrouillage). Le **déverrouiller ne suffit pas** s'il se reverrouille cinq minutes plus tard : cherche qui envoie encore un mauvais mot de passe."
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Un **téléphone** ou une **messagerie** qui a gardé l'ancien mot de passe.",
         "Un **lecteur réseau** ou une **session ouverte sur un autre poste** (salle, bureau, bureau à distance).",
         "Une **tâche planifiée** ou un **service** configuré avec l'ancien mot de passe.",
         "Une **tentative malveillante** : si les échecs viennent d'ailleurs, escalade (sécurité)."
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
        "t": "Sur un contrôleur de domaine, l'événement de sécurité **4740** (« compte verrouillé ») indique le nom de l'ordinateur à l'origine du verrouillage. Si tu n'y as pas accès, donne l'heure et le nom du compte à l'équipe qui l'a."
       }
      ]
     },
     {
      "k": "h3+p2",
      "parts": [
       {
        "k": "h3",
        "genre": "titre",
        "t": "Groupes"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "« Il n'a plus accès au dossier » ou « il vient d'arriver dans le service » : la première piste est l'**appartenance à un groupe**, sans être la seule (autorisations du dossier lui-même, groupes imbriqués, session ouverte avant l'ajout et donc jeton d'accès sans le nouveau groupe). Vérifie à quels groupes appartient l'utilisateur, compare avec un collègue du même service, mais **ne modifie l'appartenance que sur demande validée** (responsable ou procédure). Après un ajout, l'utilisateur doit **fermer puis rouvrir sa session**, connecté au réseau de l'université (ou au VPN), pour que son jeton d'accès soit reconstruit par un contrôleur de domaine qui connaît déjà le nouveau groupe : une ouverture de session avec les informations en cache, ou un DC pas encore à jour (réplication), ne donne pas le groupe."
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
        "t": "Ne donne jamais de droits « pour dépanner vite » : ajouter quelqu'un à un groupe d'administration ou de partage sensible sans validation est une faute de sécurité, même bien intentionnée."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j6#actes:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "**Vérifie l'identité** selon la procédure (jour 2) : jamais de réinitialisation sur la seule base « c'est moi ».",
       "Réinitialise avec un **mot de passe temporaire** et coche « l'utilisateur doit changer son mot de passe à la prochaine ouverture de session ».",
       "Transmets-le par le canal prévu (jamais par courriel en clair), puis note l'action dans le ticket **sans écrire le mot de passe**."
      ]
     },
     {
      "k": "prepa-j6#actes:2",
      "type": "trou",
      "carte": 2,
      "t": "Sur un contrôleur de domaine, l'événement de sécurité 4740 (« compte verrouillé ») indique le nom de l'ordinateur à l'origine du verrouillage. Si tu n'y as pas accès, donne l'heure et le nom du compte à l'équipe qui l'a.",
      "terme": "4740",
      "leurres": [
       "4625",
       "1001"
      ]
     },
     {
      "k": "prepa-j6#actes:3",
      "type": "trou",
      "carte": 1,
      "t": "Une tâche planifiée ou un service configuré avec l'ancien mot de passe.",
      "terme": "tâche planifiée",
      "leurres": [
       "imprimante",
       "fond d'écran"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Active Directory security groups ; Access tokens (les groupes sont lus à l'ouverture de session) ; événement 4740."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "gpo",
    "section": "gpo",
    "titre": "Les GPO côté support",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Les GPO s'appliquent au démarrage de l'ordinateur et à l'ouverture de session, puis sont réactualisées périodiquement (environ toutes les 90 minutes pour un poste, avec un décalage aléatoire). Deux commandes à retenir :"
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
          "`gpupdate /force`",
          "Redemande tout de suite le traitement de tous les paramètres, même inchangés. Certains (installation de logiciels, redirection de dossiers) ne s'appliquent qu'à la déconnexion ou au redémarrage suivant."
         ],
         [
          "`gpresult /r`",
          "Résume les GPO appliquées à l'utilisateur et à l'ordinateur, et celles qui sont filtrées."
         ],
         [
          "`gpresult /h fichier.html`",
          "Produit un rapport détaillé lisible dans un navigateur (le plus utile pour comparer deux postes)."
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
        "t": "Cas typique : un lecteur réseau ou un réglage manque sur un poste mais pas sur le poste voisin. On compare les deux rapports `gpresult` : la GPO apparaît-elle dans « appliquées » ? dans « refusées » ? Le poste est-il dans la bonne **OU** ? Un poste mal rangé dans l'annuaire n'a pas les bonnes stratégies."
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
        "t": "Le support **lit** les GPO ; leur modification relève de l'équipe d'administration. Une GPO touche des centaines de postes : ne la change jamais « pour essayer »."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j6#gpo:1",
      "type": "paires",
      "carte": 1,
      "entetes": [
       "Commande",
       "Ce qu'elle fait"
      ],
      "lignes": [
       [
        "`gpupdate /force`",
        "Redemande tout de suite le traitement de tous les paramètres, même inchangés. Certains (installation de logiciels, redirection de dossiers) ne s'appliquent qu'à la déconnexion ou au redémarrage suivant."
       ],
       [
        "`gpresult /r`",
        "Résume les GPO appliquées à l'utilisateur et à l'ordinateur, et celles qui sont filtrées."
       ],
       [
        "`gpresult /h fichier.html`",
        "Produit un rapport détaillé lisible dans un navigateur (le plus utile pour comparer deux postes)."
       ]
      ]
     },
     {
      "k": "prepa-j6#gpo:2",
      "type": "saisie",
      "carte": 1,
      "entetes": [
       "Commande",
       "Ce qu'elle fait"
      ],
      "lignes": [
       [
        "`gpupdate /force`",
        "Redemande tout de suite le traitement de tous les paramètres, même inchangés. Certains (installation de logiciels, redirection de dossiers) ne s'appliquent qu'à la déconnexion ou au redémarrage suivant."
       ],
       [
        "`gpresult /r`",
        "Résume les GPO appliquées à l'utilisateur et à l'ordinateur, et celles qui sont filtrées."
       ]
      ]
     }
    ],
    "source": [
     "Microsoft Learn : gpupdate, gpresult, Group Policy processing."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "powershell",
    "section": "powershell",
    "titre": "PowerShell en lecture",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Les cmdlets de lecture ne modifient rien : tu peux les utiliser sans risque (si tu as le droit de lire l'annuaire). Elles demandent le module **ActiveDirectory**, installé avec les outils d'administration à distance (RSAT) ou sur le contrôleur de domaine."
       }
      ]
     },
     {
      "k": "p2",
      "parts": [
       {
        "k": "p2",
        "genre": "texte",
        "t": "Et les deux actions que le support fait le plus souvent (à n'utiliser que dans le cadre de ta procédure) :"
       }
      ]
     },
     {
      "k": "p3",
      "parts": [
       {
        "k": "p3",
        "genre": "texte",
        "t": "Sur le **poste** de l'utilisateur, quelques commandes en lecture suffisent souvent :"
       }
      ]
     },
     {
      "k": "p4",
      "parts": [
       {
        "k": "p4",
        "genre": "texte",
        "t": "`nltest /dsgetdc:` teste la localisation d'un contrôleur de domaine et affiche celui qui est trouvé (le résultat peut venir du cache). Un échec oriente vers la découverte du domaine ou la connectivité (réseau, DNS, VPN), sans désigner seul la cause."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j6#powershell:1",
      "type": "trou",
      "carte": 3,
      "t": "nltest /dsgetdc: teste la localisation d'un contrôleur de domaine et affiche celui qui est trouvé (le résultat peut venir du cache). Un échec oriente vers la découverte du domaine ou la connectivité (réseau, DNS, VPN), sans désigner seul la cause.",
      "terme": "nltest /dsgetdc:",
      "leurres": [
       "gpupdate /force",
       "ipconfig /all"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Get-ADUser, Unlock-ADAccount, Set-ADAccountPassword (module ActiveDirectory) ; Locating Active Directory domain controllers (localisation et cache), Cached domain logon information (ouverture de session en cache) ; Account lockout threshold (seuil à 0 : pas de verrouillage)."
    ],
    "umons": [],
    "n": 4
   }
  ]
 },
 {
  "id": "prepa-j7",
  "page": "stage/j7.html",
  "titre": "Jour 7 · Messagerie et Microsoft 365",
  "quiz": "stage-j7",
  "chapitres": [
   {
    "id": "notions",
    "section": "notions",
    "titre": "Les notions utiles",
    "cartes": [
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Notion",
         "En clair"
        ],
        "lignes": [
         [
          "**Microsoft 365**",
          "Une suite de services en ligne (messagerie Exchange Online, Teams, OneDrive, SharePoint, applications Office) liés à un compte professionnel ou scolaire."
         ],
         [
          "**Microsoft Entra ID**",
          "Le service d'identité en ligne de Microsoft 365 (anciennement Azure Active Directory) : il gère la connexion, la MFA et les licences."
         ],
         [
          "**Licence**",
          "Le droit d'utiliser un service. Sans licence, un compte peut exister mais ne pas avoir de boîte aux lettres ni d'application."
         ],
         [
          "**Client lourd / application web**",
          "Outlook installé sur le poste, ou Outlook sur le web : même compte, mais des logiciels différents."
         ],
         [
          "**Boîte partagée**",
          "Une boîte aux lettres commune à une équipe (ex. un guichet), sans mot de passe propre, accessible par des droits."
         ]
        ]
       }
      ]
     },
     {
      "k": "h1+p1+l1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "La question magique : « Et sur le web ? »"
       },
       {
        "k": "p1",
        "genre": "texte",
        "t": "Quand « la messagerie ne marche pas », demande à l'utilisateur d'ouvrir la même boîte dans un **navigateur** (Outlook sur le web). Le résultat t'oriente, sans rien prouver à lui seul :"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Ça marche sur le web, pas dans Outlook** → cherche d'abord sur le **poste** et le client : profil, cache, module complémentaire, mise à jour. Un réglage propre au client ou un incident partiel reste possible.",
         "**Ça ne marche pas non plus sur le web** → cherche d'abord du côté du **compte ou du service** : mot de passe, licence, MFA, droits, panne du service ; mais le navigateur, le réseau ou une règle d'accès peuvent aussi bloquer.",
         "**Ça marche pour l'un mais pas pour le collègue** → un problème propre à l'utilisateur, ou un incident de masse si plusieurs sont touchés."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j7#notions:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Notion",
       "En clair"
      ],
      "lignes": [
       [
        "**Microsoft 365**",
        "Une suite de services en ligne (messagerie Exchange Online, Teams, OneDrive, SharePoint, applications Office) liés à un compte professionnel ou scolaire."
       ],
       [
        "**Microsoft Entra ID**",
        "Le service d'identité en ligne de Microsoft 365 (anciennement Azure Active Directory) : il gère la connexion, la MFA et les licences."
       ],
       [
        "**Licence**",
        "Le droit d'utiliser un service. Sans licence, un compte peut exister mais ne pas avoir de boîte aux lettres ni d'application."
       ],
       [
        "**Client lourd / application web**",
        "Outlook installé sur le poste, ou Outlook sur le web : même compte, mais des logiciels différents."
       ],
       [
        "**Boîte partagée**",
        "Une boîte aux lettres commune à une équipe (ex. un guichet), sans mot de passe propre, accessible par des droits."
       ]
      ]
     },
     {
      "k": "prepa-j7#notions:2",
      "type": "trou",
      "carte": 1,
      "t": "Ça marche sur le web, pas dans Outlook → cherche d'abord sur le poste et le client : profil, cache, module complémentaire, mise à jour. Un réglage propre au client ou un incident partiel reste possible.",
      "terme": "poste",
      "leurres": [
       "compte",
       "service"
      ]
     },
     {
      "k": "prepa-j7#notions:3",
      "type": "trou",
      "carte": 1,
      "t": "Ça ne marche pas non plus sur le web → cherche d'abord du côté du compte ou du service : mot de passe, licence, MFA, droits, panne du service ; mais le navigateur, le réseau ou une règle d'accès peuvent aussi bloquer.",
      "terme": "compte ou du service",
      "leurres": [
       "poste ou du client",
       "câble ou du Wi-Fi"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Synchronization issues between Outlook and Outlook Web App, Outlook continually prompts for password, How to check Microsoft 365 service health (l'état du service, consultable par les administrateurs)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "outlook",
    "section": "outlook",
    "titre": "Outlook",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Les profils, le mode mis en cache et le commutateur `outlook.exe /safe` ci-dessous concernent **Outlook classique** (l'application de bureau de Microsoft 365). Avec le nouvel Outlook pour Windows, ou si le client classique n'est pas installé, on commence par tester Outlook sur le web."
       }
      ]
     },
     {
      "k": "h1+p2",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Profil, mode mis en cache et fichier OST"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "Un **profil Outlook** regroupe les comptes et paramètres de l'utilisateur. En **mode mis en cache**, une copie de la boîte aux lettres est conservée sur le poste dans un fichier **.ost** : l'affichage est rapide, et la boîte se resynchronise avec le serveur. Ce fichier n'est **qu'une copie** : le supprimer ou le recréer ne détruit pas les messages du serveur."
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
        "t": "Un fichier **.pst** est différent : c'est un fichier local qui sert à stocker, archiver ou exporter des éléments ; il peut contenir des messages que le serveur n'a plus, ou des copies. Faute de savoir lesquels, ne supprime jamais un .pst sans accord, et avant toute intervention, vérifie où se trouvent les archives de l'utilisateur."
       }
      ]
     },
     {
      "k": "h2+l1",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Les pannes classiques et les réflexes"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Outlook classique se bloque ou ne démarre pas** : lancer en mode sans échec (`outlook.exe /safe`, depuis Exécuter). S'il fonctionne ainsi, un module complémentaire devient la piste : on les désactive, puis on les réactive un par un pour trouver le coupable.",
         "**Mot de passe demandé en boucle** : mot de passe changé, identifiants en cache obsolètes (Gestionnaire d'identifiants Windows), MFA, ou compte verrouillé (jour 6).",
         "**Courriels qui n'arrivent pas, dossiers pas à jour** : vérifier le mode « Travail hors connexion », la connexion Internet, l'espace de la boîte, puis tester sur le web.",
         "**Profil corrompu** : créer un **nouveau profil** (Panneau de configuration → Courrier → Afficher les profils → Ajouter), l'essayer, puis le définir par défaut s'il fonctionne. L'ancien reste en réserve.",
         "**Boîte pleine** : il y a plusieurs seuils : un avertissement, puis l'interdiction d'envoyer, puis l'interdiction d'envoyer et de recevoir. Vérifie le quota et le message reçu, puis propose vidage et archivage selon les règles du service."
        ]
       }
      ]
     },
     {
      "k": "h3+p3+l2",
      "parts": [
       {
        "k": "h3",
        "genre": "titre",
        "t": "Boîte partagée"
       },
       {
        "k": "p3",
        "genre": "texte",
        "t": "Un utilisateur y accède grâce à des **droits** attribués par les administrateurs : « Contrôle total » (Full Access : ouvrir la boîte et gérer son contenu, sans droit d'envoi) ; pour envoyer, « Envoyer en tant que » (le message semble venir de la boîte) ou « Envoyer de la part de » (le destinataire voit le nom de la personne « de la part de » la boîte). La boîte apparaît généralement toute seule dans Outlook (mappage automatique) après l'ajout du droit, parfois avec un délai. Pour dépanner :"
       },
       {
        "k": "l2",
        "genre": "liste",
        "items": [
         "Les droits ont-ils bien été donnés (et validés par le responsable) ?",
         "L'utilisateur a-t-il relancé Outlook, et attendu un peu ?",
         "La boîte s'ouvre-t-elle sur le web (« Ouvrir une autre boîte aux lettres ») ? Vérifie aussi l'adresse saisie et le message exact."
        ]
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j7#outlook:1",
      "type": "notion",
      "carte": 3,
      "items": [
       [
        "Outlook classique se bloque ou ne démarre pas",
        "lancer en mode sans échec (`outlook.exe /safe`, depuis Exécuter). S'il fonctionne ainsi, un module complémentaire devient la piste : on les désactive, puis on les réactive un par un pour trouver le coupable."
       ],
       [
        "Mot de passe demandé en boucle",
        "mot de passe changé, identifiants en cache obsolètes (Gestionnaire d'identifiants Windows), MFA, ou compte verrouillé (jour 6)."
       ],
       [
        "Courriels qui n'arrivent pas, dossiers pas à jour",
        "vérifier le mode « Travail hors connexion », la connexion Internet, l'espace de la boîte, puis tester sur le web."
       ],
       [
        "Profil corrompu",
        "créer un **nouveau profil** (Panneau de configuration → Courrier → Afficher les profils → Ajouter), l'essayer, puis le définir par défaut s'il fonctionne. L'ancien reste en réserve."
       ],
       [
        "Boîte pleine",
        "il y a plusieurs seuils : un avertissement, puis l'interdiction d'envoyer, puis l'interdiction d'envoyer et de recevoir. Vérifie le quota et le message reçu, puis propose vidage et archivage selon les règles du service."
       ]
      ]
     },
     {
      "k": "prepa-j7#outlook:2",
      "type": "trou",
      "carte": 2,
      "t": "Un fichier .pst est différent : c'est un fichier local qui sert à stocker, archiver ou exporter des éléments ; il peut contenir des messages que le serveur n'a plus, ou des copies. Faute de savoir lesquels, ne supprime jamais un .pst sans accord, et avant toute intervention, vérifie où se trouvent les archives de l'utilisateur.",
      "terme": ".pst",
      "leurres": [
       ".ost",
       ".exe"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Command-line switches for Microsoft Office products (`/safe`), Turn on Cached Exchange Mode, Create an Outlook Data File (.pst), Open and use a shared mailbox in Outlook ; Microsoft Learn : Exchange Online limits (seuils de quota), Manage permissions for recipients (Full Access, Send As, Send on Behalf)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "teams-onedrive",
    "section": "teams-onedrive",
    "titre": "Teams et OneDrive",
    "cartes": [
     {
      "k": "h1+l1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Teams"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "**Pas de son ou de micro** : choisir le bon périphérique dans les paramètres de Teams, puis dans Windows (Paramètres → Son), vérifier les autorisations de confidentialité du micro et de la caméra, et tester avec un autre périphérique.",
         "**Comportement étrange ou mises à jour de l'application** : fermer complètement Teams (y compris dans la zone de notification), le relancer, puis tester la version web. La procédure de vidage du cache dépend de la version de l'application : suis la page à jour de Microsoft Learn.",
         "**« Je ne vois pas l'équipe »** : l'utilisateur est-il membre de l'équipe ? C'est un droit, géré par le propriétaire de l'équipe."
        ]
       }
      ]
     },
     {
      "k": "h2+l2",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "OneDrive"
       },
       {
        "k": "l2",
        "genre": "liste",
        "items": [
         "L'**icône nuage** de la zone de notification indique l'état : à jour, synchronisation en cours, en pause, erreur. Cliquer dessus donne le message.",
         "Causes fréquentes : **espace plein**, **nom de fichier invalide** (caractères interdits, chemin trop long), **fichier ouvert** par une autre application, compte déconnecté ou mot de passe changé.",
         "**Fichiers à la demande** : un fichier avec un nuage n'est pas sur le disque ; sans connexion, il n'est pas accessible.",
         "En dernier recours, la **réinitialisation** de l'application (commande `onedrive.exe /reset`, depuis le dossier d'installation) force une nouvelle synchronisation, **sans supprimer les fichiers** du serveur : fais-la seulement en suivant la procédure."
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
        "t": "Pour OneDrive comme pour Outlook, **l'accès web** (office.com) est ton témoin : ce qui est là-bas est bien sur le serveur. Mais une modification faite sur le poste et pas encore synchronisée n'y est pas encore : ne supprime ni ne réinitialise rien avant d'avoir vérifié."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j7#teams-onedrive:1",
      "type": "trou",
      "carte": 1,
      "t": "L'icône nuage de la zone de notification indique l'état : à jour, synchronisation en cours, en pause, erreur. Cliquer dessus donne le message.",
      "terme": "icône nuage",
      "leurres": [
       "barre des tâches",
       "corbeille"
      ]
     },
     {
      "k": "prepa-j7#teams-onedrive:2",
      "type": "trou",
      "carte": 2,
      "t": "Pour OneDrive comme pour Outlook, l'accès web (office.com) est ton témoin : ce qui est là-bas est bien sur le serveur. Mais une modification faite sur le poste et pas encore synchronisée n'y est pas encore : ne supprime ni ne réinitialise rien avant d'avoir vérifié.",
      "terme": "l'accès web",
      "leurres": [
       "le cache local",
       "le mode hors connexion"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Restrictions and limitations in OneDrive and SharePoint (noms et chemins), Fix OneDrive sync problems, Reset OneDrive ; Microsoft Learn : Clear the Teams client cache."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "mfa",
    "section": "mfa",
    "titre": "L'authentification multifacteur",
    "cartes": [
     {
      "k": "p1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "La MFA combine au moins deux preuves de types différents : ce que l'on sait (un mot de passe), ce que l'on possède (un téléphone, une clé de sécurité), ce que l'on est (empreinte, visage). Le cas le plus courant : le mot de passe, puis une notification dans l'application d'authentification, un code ou un SMS ; certaines méthodes sans mot de passe (clé de sécurité, Windows Hello) réunissent déjà deux facteurs. Elle bloque l'immense majorité des piratages par mot de passe volé."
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
         "**Nouveau téléphone, ancien téléphone perdu** : l'utilisateur n'a plus sa deuxième preuve. Selon le cas : s'il a déjà une **autre méthode enregistrée** (autre téléphone, SMS, clé), il s'en sert pour se connecter puis met à jour ses méthodes ; sinon, la réinscription passe par le canal autorisé (un administrateur peut exiger un nouvel enregistrement de la MFA), toujours **après vérification d'identité renforcée**.",
         "**Notifications MFA reçues sans connexion en cours** : c'est le signe d'une tentative de connexion, sans certitude sur la façon dont elle se fait (un tiers connaît peut-être le mot de passe). Il ne faut **jamais approuver** : changement de mot de passe et signalement immédiat à la sécurité.",
         "**Code qui ne marche pas** : l'heure du téléphone est-elle correcte (codes basés sur l'heure) ? La bonne application, le bon compte ?"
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
        "t": "N'accepte **jamais** de contourner ou désactiver la MFA « parce que c'est urgent » : c'est précisément ce que cherche un attaquant qui se fait passer pour l'utilisateur."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j7#mfa:1",
      "type": "notion",
      "carte": 1,
      "items": [
       [
        "Nouveau téléphone, ancien téléphone perdu",
        "l'utilisateur n'a plus sa deuxième preuve. Selon le cas : s'il a déjà une **autre méthode enregistrée** (autre téléphone, SMS, clé), il s'en sert pour se connecter puis met à jour ses méthodes ; sinon, la réinscription passe par le canal autorisé (un administrateur peut exiger un nouvel enregistrement de la MFA), toujours **après vérification d'identité renforcée**."
       ],
       [
        "Notifications MFA reçues sans connexion en cours",
        "c'est le signe d'une tentative de connexion, sans certitude sur la façon dont elle se fait (un tiers connaît peut-être le mot de passe). Il ne faut **jamais approuver** : changement de mot de passe et signalement immédiat à la sécurité."
       ],
       [
        "Code qui ne marche pas",
        "l'heure du téléphone est-elle correcte (codes basés sur l'heure) ? La bonne application, le bon compte ?"
       ]
      ]
     },
     {
      "k": "prepa-j7#mfa:2",
      "type": "trou",
      "carte": 2,
      "t": "N'accepte jamais de contourner ou désactiver la MFA « parce que c'est urgent » : c'est précisément ce que cherche un attaquant qui se fait passer pour l'utilisateur.",
      "terme": "jamais",
      "leurres": [
       "toujours",
       "parfois"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : How it works: Microsoft Entra multifactor authentication, What is Microsoft Entra authentication?. ; Microsoft Learn : Manage user authentication methods (exiger un nouvel enregistrement de la MFA)."
    ],
    "umons": [
     "Méthodes de MFA acceptées à l'UMONS, procédure en cas de perte du téléphone, personnes habilitées à réinitialiser une méthode : à vérifier sur place."
    ],
    "n": 4
   }
  ]
 },
 {
  "id": "prepa-j8",
  "page": "stage/j8.html",
  "titre": "Jour 8 · Dépannage à distance et méthode",
  "quiz": "stage-j8",
  "chapitres": [
   {
    "id": "outils",
    "section": "outils",
    "titre": "Les outils",
    "cartes": [
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Outil",
         "Principe",
         "À savoir"
        ],
        "lignes": [
         [
          "**Assistance rapide** (Quick Assist)",
          "Application disponible sous Windows 10 et 11 (menu Démarrer) ; selon le poste, elle est à installer ou à mettre à jour depuis le Microsoft Store. L'aidant génère un **code à 6 chiffres** à communiquer à l'utilisateur, qui le saisit et accepte la session.",
          "L'utilisateur est **présent** et voit tout. Le code est de courte durée (quelques minutes). Mode « afficher l'écran » ou « prendre le contrôle »."
         ],
         [
          "**Bureau à distance** (RDP, `mstsc`)",
          "Ouvre une session sur un autre ordinateur, par le réseau (port TCP **3389** par défaut).",
          "Le poste cible doit l'autoriser, être joignable (réseau, VPN), et le compte doit avoir le droit de s'y connecter : par défaut, les administrateurs du poste et les membres du groupe « Utilisateurs du Bureau à distance », sauf si une stratégie en décide autrement. Sur un poste de bureau, la session locale est verrouillée pendant la connexion."
         ],
         [
          "**Outil de gestion à distance de l'organisation**",
          "Logiciel déployé par le service, avec journal et droits.",
          "À vérifier sur place : c'est probablement l'outil à connaître en premier."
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
        "t": "Trois choses différentes : l'**accord de l'utilisateur**, indispensable pour voir ou prendre sa session ; l'**habilitation technique** (ton compte a-t-il le droit de se connecter ?) ; l'**autorisation de l'organisation** (politique interne, charte informatique), qui dit quand une intervention de maintenance est permise. Sans les trois, ou sans certitude, ne prends pas la main : demande à ton tuteur (à vérifier sur place)."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j8#outils:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Outil",
       "Principe"
      ],
      "lignes": [
       [
        "**Assistance rapide** (Quick Assist)",
        "Application disponible sous Windows 10 et 11 (menu Démarrer) ; selon le poste, elle est à installer ou à mettre à jour depuis le Microsoft Store. L'aidant génère un **code à 6 chiffres** à communiquer à l'utilisateur, qui le saisit et accepte la session."
       ],
       [
        "**Bureau à distance** (RDP, `mstsc`)",
        "Ouvre une session sur un autre ordinateur, par le réseau (port TCP **3389** par défaut)."
       ],
       [
        "**Outil de gestion à distance de l'organisation**",
        "Logiciel déployé par le service, avec journal et droits."
       ]
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Use Quick Assist to help users, Enable Remote Desktop on your PC, Allow log on through Remote Desktop Services (comptes autorisés par défaut) ; Microsoft Support : Solve PC problems remotely using Quick Assist (code à 6 chiffres donné par l'aidant)."
    ],
    "umons": [],
    "n": 1
   },
   {
    "id": "consentement",
    "section": "consentement",
    "titre": "Consentement, confidentialité, traçabilité",
    "cartes": [
     {
      "k": "o1",
      "parts": [
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Demander l'accord** avant toute prise en main : « Je vais prendre le contrôle de votre écran pour résoudre le problème. Êtes-vous d'accord ? »",
         "**Expliquer ce que tu fais**, en continu : l'utilisateur n'est pas un spectateur muet.",
         "**Ne pas fouiller** : tu ouvres ce qui est nécessaire au dépannage, rien d'autre (courriels, documents, photos, navigateur).",
         "**Ne pas saisir ses mots de passe** à sa place : il les saisit lui-même.",
         "**Fermer** la session à la fin, vérifier avec lui que le problème est résolu.",
         "**Tracer** dans le ticket : accord obtenu, heure, outil, actions menées, résultat."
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
        "t": "Le cadre légal et les chartes varient : en cas de doute sur ce qu'on a le droit de voir (données personnelles, données de recherche, cas d'un étudiant), **arrête et demande à ton tuteur**."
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
        "t": "Méfie-toi d'un appel **non sollicité** qui te demande de donner un code ou d'installer un outil « pour que le support t'aide » : c'est le scénario habituel d'une arnaque au faux support. Le sens du code dépend de l'outil (avec Assistance rapide, c'est l'aidant qui donne le code et l'utilisateur qui le saisit) ; dans tous les cas, avant de donner ou saisir un code, on vérifie le ticket ou on rappelle sur un numéro officiel de l'organisation."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j8#consentement:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "**Demander l'accord** avant toute prise en main : « Je vais prendre le contrôle de votre écran pour résoudre le problème. Êtes-vous d'accord ? »",
       "**Expliquer ce que tu fais**, en continu : l'utilisateur n'est pas un spectateur muet.",
       "**Ne pas fouiller** : tu ouvres ce qui est nécessaire au dépannage, rien d'autre (courriels, documents, photos, navigateur).",
       "**Ne pas saisir ses mots de passe** à sa place : il les saisit lui-même.",
       "**Fermer** la session à la fin, vérifier avec lui que le problème est résolu.",
       "**Tracer** dans le ticket : accord obtenu, heure, outil, actions menées, résultat."
      ]
     },
     {
      "k": "prepa-j8#consentement:2",
      "type": "trou",
      "carte": 2,
      "t": "Méfie-toi d'un appel non sollicité qui te demande de donner un code ou d'installer un outil « pour que le support t'aide » : c'est le scénario habituel d'une arnaque au faux support. Le sens du code dépend de l'outil (avec Assistance rapide, c'est l'aidant qui donne le code et l'utilisateur qui le saisit) ; dans tous les cas, avant de donner ou saisir un code, on vérifie le ticket ou on rappelle sur un numéro officiel de l'organisation.",
      "terme": "non sollicité",
      "leurres": [
       "attendu",
       "programmé"
      ]
     }
    ],
    "source": [
     "Microsoft Support : Solve PC problems remotely using Quick Assist, Protect yourself from online scams and attacks. Le RGPD (règlement (UE) 2016/679, article 5 : limitation des finalités, minimisation) éclaire le « ne pas fouiller » ; son application précise à l'UMONS est à vérifier sur place."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "methode",
    "section": "methode",
    "titre": "La méthode de diagnostic en sept étapes",
    "cartes": [
     {
      "k": "o1",
      "parts": [
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Décrire le symptôme** avec les mots de l'utilisateur : « Qu'attendiez-vous ? Que s'est-il passé ? Quel message exact ? »",
         "**Cadrer** : depuis quand, que s'est-il passé juste avant (mise à jour, installation, déplacement, mot de passe) ? Une seule personne ou plusieurs ? Un seul poste ?",
         "**Reproduire** si possible, et noter l'heure et le message.",
         "**Formuler une hypothèse**, du plus simple et du plus probable au plus rare.",
         "**Tester une seule chose à la fois**, et noter chaque résultat. Si tu changes trois choses et que ça marche, tu ne sais pas laquelle compte.",
         "**Résoudre ou contourner**, puis **faire confirmer** par l'utilisateur.",
         "**Documenter** : cause, solution, éventuelle fiche de base de connaissances (jour 3)."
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
        "t": "Si un test n'est pas concluant, on revient à l'étape 4 avec une nouvelle hypothèse, ou on escalade."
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
         "Question à se poser",
         "Pour trouver…"
        ],
        "lignes": [
         [
          "Cela a-t-il déjà fonctionné ? Qu'est-ce qui a changé ?",
          "La cause récente (mise à jour, changement de mot de passe, nouvelle installation)."
         ],
         [
          "Quelqu'un d'autre est-il touché ?",
          "Poste ou utilisateur seul, ou incident plus large (jour 5)."
         ],
         [
          "Cela marche-t-il avec un autre compte, un autre poste, le web ?",
          "La zone : compte, poste ou service (jour 7)."
         ],
         [
          "Qu'ont déjà essayé l'utilisateur et le support ?",
          "Les pistes à ne pas refaire, et les effets de bord possibles."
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
        "t": "Avant d'escalader, vérifie que ton ticket permettrait à N2 de **ne pas rappeler l'utilisateur** : symptôme exact, heure, poste, compte, ce qui a été testé, résultat."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j8#methode:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "**Décrire le symptôme** avec les mots de l'utilisateur : « Qu'attendiez-vous ? Que s'est-il passé ? Quel message exact ? »",
       "**Cadrer** : depuis quand, que s'est-il passé juste avant (mise à jour, installation, déplacement, mot de passe) ? Une seule personne ou plusieurs ? Un seul poste ?",
       "**Reproduire** si possible, et noter l'heure et le message.",
       "**Formuler une hypothèse**, du plus simple et du plus probable au plus rare.",
       "**Tester une seule chose à la fois**, et noter chaque résultat. Si tu changes trois choses et que ça marche, tu ne sais pas laquelle compte.",
       "**Résoudre ou contourner**, puis **faire confirmer** par l'utilisateur.",
       "**Documenter** : cause, solution, éventuelle fiche de base de connaissances (jour 3)."
      ]
     },
     {
      "k": "prepa-j8#methode:2",
      "type": "paires",
      "carte": 2,
      "entetes": [
       "Question à se poser",
       "Pour trouver…"
      ],
      "lignes": [
       [
        "Cela a-t-il déjà fonctionné ? Qu'est-ce qui a changé ?",
        "La cause récente (mise à jour, changement de mot de passe, nouvelle installation)."
       ],
       [
        "Quelqu'un d'autre est-il touché ?",
        "Poste ou utilisateur seul, ou incident plus large (jour 5)."
       ],
       [
        "Cela marche-t-il avec un autre compte, un autre poste, le web ?",
        "La zone : compte, poste ou service (jour 7)."
       ],
       [
        "Qu'ont déjà essayé l'utilisateur et le support ?",
        "Les pistes à ne pas refaire, et les effets de bord possibles."
       ]
      ]
     },
     {
      "k": "prepa-j8#methode:3",
      "type": "trou",
      "carte": 0,
      "t": "Tester une seule chose à la fois, et noter chaque résultat. Si tu changes trois choses et que ça marche, tu ne sais pas laquelle compte.",
      "terme": "une seule chose à la fois",
      "leurres": [
       "tout en même temps",
       "trois réglages d'un coup"
      ]
     }
    ],
    "source": [
     "ITIL (gestion des incidents) pour le cadre général de la résolution : PeopleCert, introduction au modèle de maturité ITIL ; démarche de dépannage : objectifs CompTIA A+ 220-1101 (méthodologie de dépannage). La démarche « une hypothèse, un test à la fois » est une pratique générale de dépannage, pas une règle propre à un éditeur."
    ],
    "umons": [],
    "n": 3
   },
   {
    "id": "securite",
    "section": "securite",
    "titre": "Incident de sécurité : reconnaître et réagir",
    "cartes": [
     {
      "k": "h1+l1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Quelques signaux"
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Un utilisateur a **saisi son mot de passe** ou ouvert une pièce jointe d'un courriel douteux.",
         "**Messages de rançon**, fichiers qui changent d'extension, fichiers inaccessibles en masse.",
         "**Notifications MFA** non sollicitées, connexions à des heures ou lieux inhabituels.",
         "Courriels envoyés **depuis son compte** qu'il n'a pas écrits, règles de redirection inconnues.",
         "Programme inconnu, **antivirus désactivé**, comportement anormal du poste.",
         "Une personne qui **demande des informations sensibles** ou des accès sans pouvoir les justifier."
        ]
       }
      ]
     },
     {
      "k": "h2+o1",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Premiers réflexes"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Ne pas paniquer et ne pas minimiser** : mieux vaut un signalement de trop qu'un manquant.",
         "**Prévenir** immédiatement selon la procédure de sécurité (équipe dédiée) ; ouvrir un ticket de sécurité avec les faits : qui, quoi, quand, quel poste.",
         "**Limiter l'extension** : demander de **déconnecter le poste du réseau** (câble, Wi-Fi) si la procédure le prévoit, sans éteindre à la légère, car l'équipe sécurité peut avoir besoin de l'état du poste.",
         "**Ne rien supprimer** : les messages, fichiers et journaux servent d'indices.",
         "**Changer le mot de passe** du compte concerné si on a soupçon de compromission (par un autre appareil sain), mais seulement dans le cadre de la procédure.",
         "**Garder le secret professionnel** : on ne diffuse pas l'incident hors des canaux prévus."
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
        "t": "Tu n'enquêtes pas, tu **signales et limites**. La conduite à tenir précise (isoler, éteindre ou laisser allumé, qui appeler, y compris hors horaires) est définie par l'organisation : à vérifier sur place le jour 1."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j8#securite:1",
      "type": "ordre",
      "carte": 1,
      "items": [
       "**Ne pas paniquer et ne pas minimiser** : mieux vaut un signalement de trop qu'un manquant.",
       "**Prévenir** immédiatement selon la procédure de sécurité (équipe dédiée) ; ouvrir un ticket de sécurité avec les faits : qui, quoi, quand, quel poste.",
       "**Limiter l'extension** : demander de **déconnecter le poste du réseau** (câble, Wi-Fi) si la procédure le prévoit, sans éteindre à la légère, car l'équipe sécurité peut avoir besoin de l'état du poste.",
       "**Ne rien supprimer** : les messages, fichiers et journaux servent d'indices.",
       "**Changer le mot de passe** du compte concerné si on a soupçon de compromission (par un autre appareil sain), mais seulement dans le cadre de la procédure.",
       "**Garder le secret professionnel** : on ne diffuse pas l'incident hors des canaux prévus."
      ]
     },
     {
      "k": "prepa-j8#securite:2",
      "type": "trou",
      "carte": 1,
      "t": "Ne rien supprimer : les messages, fichiers et journaux servent d'indices.",
      "terme": "Ne rien supprimer",
      "leurres": [
       "Tout supprimer",
       "Vider la corbeille"
      ]
     }
    ],
    "source": [
     "CISA : #StopRansomware Guide (isoler, conserver les traces, signaler) ; Microsoft Learn : Respond to a compromised email account (signaux et réaction pour un compte de messagerie)."
    ],
    "umons": [
     "Qui est l'équipe sécurité de la DSI, comment la joindre, et quelle est la procédure officielle en cas de compromission ou d'hameçonnage : à demander à ton tuteur dès le premier jour."
    ],
    "n": 4
   }
  ]
 },
 {
  "id": "prepa-j9",
  "page": "stage/j9.html",
  "titre": "Jour 9 · Matériel et PC",
  "quiz": "stage-j9",
  "chapitres": [
   {
    "id": "composants",
    "section": "composants",
    "titre": "Les composants et ce qu'ils disent d'une panne",
    "cartes": [
     {
      "k": "t1",
      "parts": [
       {
        "k": "t1",
        "genre": "tableau",
        "entetes": [
         "Composant",
         "Rôle",
         "Symptôme typique quand il lâche"
        ],
        "lignes": [
         [
          "**Alimentation**",
          "Fournit le courant à tous les composants.",
          "Rien ne s'allume, redémarrages aléatoires."
         ],
         [
          "**Carte mère**",
          "Relie tous les composants ; contient le BIOS/UEFI et la pile CMOS.",
          "Pas d'affichage, horloge remise à zéro (pile), ports qui ne marchent plus."
         ],
         [
          "**Processeur (CPU)** et refroidissement",
          "Effectue les calculs ; un ventirad le garde à bonne température.",
          "Arrêts brusques ou lenteur par surchauffe."
         ],
         [
          "**Mémoire (RAM)**",
          "Mémoire de travail.",
          "Écrans bleus aléatoires, bips au démarrage, pas d'affichage."
         ],
         [
          "**Stockage (SSD/disque)**",
          "Conserve Windows et les données.",
          "« Aucun périphérique de démarrage », lenteur extrême, erreurs de lecture."
         ],
         [
          "**Carte graphique** ou sortie vidéo",
          "Produit l'image.",
          "Pas d'image, ou image dégradée."
         ],
         [
          "**Carte réseau**",
          "Relie le poste au réseau.",
          "« Média déconnecté », pas d'adresse IP (jour 5)."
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
        "t": "Avant d'ouvrir un PC : éteins-le, **débranche l'alimentation**, décharge l'électricité statique en touchant une partie métallique du boîtier (ou bracelet antistatique), et ne manipule les composants que par les bords."
       }
      ]
     },
     {
      "k": "c2",
      "parts": [
       {
        "k": "c2",
        "genre": "encadre",
        "nature": "astuce",
        "t": "Pour une panne matérielle, le **remplacement par une pièce témoin** qui fonctionne est un bon réflexe : si le problème disparaît, la pièce d'origine est en cause. Fais-le un composant à la fois."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j9#composants:1",
      "type": "paires",
      "carte": 0,
      "entetes": [
       "Composant",
       "Rôle"
      ],
      "lignes": [
       [
        "**Alimentation**",
        "Fournit le courant à tous les composants."
       ],
       [
        "**Carte mère**",
        "Relie tous les composants ; contient le BIOS/UEFI et la pile CMOS."
       ],
       [
        "**Processeur (CPU)** et refroidissement",
        "Effectue les calculs ; un ventirad le garde à bonne température."
       ],
       [
        "**Mémoire (RAM)**",
        "Mémoire de travail."
       ],
       [
        "**Stockage (SSD/disque)**",
        "Conserve Windows et les données."
       ],
       [
        "**Carte graphique** ou sortie vidéo",
        "Produit l'image."
       ],
       [
        "**Carte réseau**",
        "Relie le poste au réseau."
       ]
      ]
     },
     {
      "k": "prepa-j9#composants:2",
      "type": "ligne",
      "carte": 0,
      "entetes": [
       "Composant",
       "Symptôme typique quand il lâche"
      ],
      "lignes": [
       [
        "**Alimentation**",
        "Rien ne s'allume, redémarrages aléatoires."
       ],
       [
        "**Carte mère**",
        "Pas d'affichage, horloge remise à zéro (pile), ports qui ne marchent plus."
       ],
       [
        "**Processeur (CPU)** et refroidissement",
        "Arrêts brusques ou lenteur par surchauffe."
       ],
       [
        "**Mémoire (RAM)**",
        "Écrans bleus aléatoires, bips au démarrage, pas d'affichage."
       ],
       [
        "**Stockage (SSD/disque)**",
        "« Aucun périphérique de démarrage », lenteur extrême, erreurs de lecture."
       ],
       [
        "**Carte graphique** ou sortie vidéo",
        "Pas d'image, ou image dégradée."
       ],
       [
        "**Carte réseau**",
        "« Média déconnecté », pas d'adresse IP (jour 5)."
       ]
      ]
     },
     {
      "k": "prepa-j9#composants:3",
      "type": "trou",
      "carte": 2,
      "t": "Pour une panne matérielle, le remplacement par une pièce témoin qui fonctionne est un bon réflexe : si le problème disparaît, la pièce d'origine est en cause. Fais-le un composant à la fois.",
      "terme": "pièce témoin",
      "leurres": [
       "pièce neuve",
       "pièce d'occasion"
      ]
     }
    ],
    "source": [],
    "umons": [],
    "n": 1
   },
   {
    "id": "demarrage",
    "section": "demarrage",
    "titre": "BIOS/UEFI, Secure Boot, TPM, BitLocker",
    "cartes": [
     {
      "k": "h1+p1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "BIOS et UEFI"
       },
       {
        "k": "p1",
        "genre": "texte",
        "t": "Le **micrologiciel** (firmware) de la carte mère démarre en premier : il teste le matériel, puis lance le système. Les PC récents utilisent l'**UEFI** (successeur du BIOS historique). On y accède au démarrage par une touche qui varie selon le constructeur (souvent F2, Suppr, F10 ou F12 pour le menu de démarrage). On y règle l'ordre de démarrage, le mode de démarrage, Secure Boot, le TPM, et on y protège l'accès par un mot de passe."
       }
      ]
     },
     {
      "k": "h2+p2",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Secure Boot"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "**Secure Boot** vérifie, au démarrage, que le chargeur de démarrage est signé par une autorité reconnue : il bloque des logiciels malveillants qui s'installeraient avant Windows. Il fonctionne avec le mode UEFI (pas avec l'ancien mode « Legacy / CSM »). Une installation d'un autre système ou un vieux média de démarrage peut ne pas passer avec Secure Boot actif."
       }
      ]
     },
     {
      "k": "h3+p3",
      "parts": [
       {
        "k": "h3",
        "genre": "titre",
        "t": "TPM"
       },
       {
        "k": "p3",
        "genre": "texte",
        "t": "Le **TPM** (Trusted Platform Module) est une puce (ou une fonction du processeur) qui stocke des clés de chiffrement de façon sécurisée. **Windows 11 demande un TPM 2.0** et le démarrage sécurisé (Secure Boot) activable. L'outil `tpm.msc` indique s'il est présent et prêt."
       }
      ]
     },
     {
      "k": "h4+p4+l1",
      "parts": [
       {
        "k": "h4",
        "genre": "titre",
        "t": "BitLocker"
       },
       {
        "k": "p4",
        "genre": "texte",
        "t": "**BitLocker** chiffre le disque : sans la clé, les données sont illisibles, même si l'on retire le disque. Il s'appuie en général sur le TPM. En cas de changement jugé suspect (modification du BIOS, changement de carte mère, certains changements de démarrage), Windows demande une **clé de récupération** de 48 chiffres."
       },
       {
        "k": "l1",
        "genre": "liste",
        "items": [
         "Cette clé est sauvegardée à un endroit défini par l'organisation (annuaire, compte en ligne, outil de gestion). **À vérifier sur place**.",
         "C'est un **secret** : on ne l'envoie pas par courriel et on ne la lit qu'à la personne dont l'identité est vérifiée.",
         "**Avant** de modifier le BIOS, de mettre à jour le micrologiciel, ou de changer du matériel sur un poste chiffré, vérifie que la clé de récupération est disponible."
        ]
       }
      ]
     },
     {
      "k": "p5",
      "parts": [
       {
        "k": "p5",
        "genre": "texte",
        "t": "`Confirm-SecureBootUEFI` renvoie `True` si Secure Boot est actif ; `msinfo32` affiche « État du démarrage sécurisé » et « Mode BIOS »."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j9#demarrage:1",
      "type": "trou",
      "carte": 1,
      "t": "Secure Boot vérifie, au démarrage, que le chargeur de démarrage est signé par une autorité reconnue : il bloque des logiciels malveillants qui s'installeraient avant Windows. Il fonctionne avec le mode UEFI (pas avec l'ancien mode « Legacy / CSM »). Une installation d'un autre système ou un vieux média de démarrage peut ne pas passer avec Secure Boot actif.",
      "terme": "Secure Boot",
      "leurres": [
       "BitLocker",
       "TPM"
      ]
     },
     {
      "k": "prepa-j9#demarrage:2",
      "type": "trou",
      "carte": 3,
      "t": "BitLocker chiffre le disque : sans la clé, les données sont illisibles, même si l'on retire le disque. Il s'appuie en général sur le TPM. En cas de changement jugé suspect (modification du BIOS, changement de carte mère, certains changements de démarrage), Windows demande une clé de récupération de 48 chiffres.",
      "terme": "BitLocker",
      "leurres": [
       "Secure Boot",
       "WinRE"
      ]
     },
     {
      "k": "prepa-j9#demarrage:3",
      "type": "trou",
      "carte": 3,
      "t": "C'est un secret : on ne l'envoie pas par courriel et on ne la lit qu'à la personne dont l'identité est vérifiée.",
      "terme": "secret",
      "leurres": [
       "identifiant public",
       "numéro de ticket"
      ]
     }
    ],
    "source": [
     "Microsoft Learn : Windows 11 requirements (TPM 2.0, Secure Boot), BitLocker overview, BitLocker recovery overview (causes d'une demande de clé), Secure Boot, manage-bde -status. Norme UEFI (uefi.org)."
    ],
    "umons": [],
    "n": 2
   },
   {
    "id": "deploiement",
    "section": "deploiement",
    "titre": "Déploiement et intégration d'un PC",
    "cartes": [
     {
      "k": "p1+o1",
      "parts": [
       {
        "k": "p1",
        "genre": "texte",
        "t": "Un PC neuf ou réinstallé doit arriver à l'utilisateur **à jour, au bon nom, dans le bon domaine, avec les bons logiciels**. Les organisations le font avec des outils (image de référence, installation automatisée, Autopilot…) pour avoir des postes identiques. Le principe se résume en étapes :"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Préparer** : vérifier le matériel reçu (inventaire, étiquette), mettre à jour le micrologiciel si la procédure le demande.",
         "**Installer** Windows (ou appliquer l'image) avec la langue, le clavier et la région prévus.",
         "**Nommer** le poste selon la nomenclature (ex. : lieu ou service + numéro).",
         "**Joindre au domaine** (jour 6) et le ranger dans la **bonne OU**, pour qu'il reçoive les bonnes GPO.",
         "**Installer les logiciels** standards et les pilotes, appliquer les mises à jour.",
         "**Activer BitLocker** et vérifier que la clé de récupération est sauvegardée.",
         "**Tester** avec un compte de test : connexion au domaine, réseau, imprimante, lecteur réseau, messagerie.",
         "**Documenter** : inventaire (nom, numéro de série, utilisateur, lieu) et ticket clôturé."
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
        "t": "Pour la jonction au domaine en PowerShell (en administrateur, sur le poste, avec un compte autorisé) :"
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j9#deploiement:1",
      "type": "ordre",
      "carte": 0,
      "items": [
       "**Préparer** : vérifier le matériel reçu (inventaire, étiquette), mettre à jour le micrologiciel si la procédure le demande.",
       "**Installer** Windows (ou appliquer l'image) avec la langue, le clavier et la région prévus.",
       "**Nommer** le poste selon la nomenclature (ex. : lieu ou service + numéro).",
       "**Joindre au domaine** (jour 6) et le ranger dans la **bonne OU**, pour qu'il reçoive les bonnes GPO.",
       "**Installer les logiciels** standards et les pilotes, appliquer les mises à jour.",
       "**Activer BitLocker** et vérifier que la clé de récupération est sauvegardée.",
       "**Tester** avec un compte de test : connexion au domaine, réseau, imprimante, lecteur réseau, messagerie.",
       "**Documenter** : inventaire (nom, numéro de série, utilisateur, lieu) et ticket clôturé."
      ]
     }
    ],
    "source": [],
    "umons": [
     "Méthode de déploiement, nomenclature des noms, rangement des postes par OU, logiciels standards, qui peut joindre un poste au domaine : à demander à ton tuteur."
    ],
    "n": 3
   },
   {
    "id": "salles",
    "section": "salles",
    "titre": "Salles, colis et inventaire",
    "cartes": [
     {
      "k": "h1+p1",
      "parts": [
       {
        "k": "h1",
        "genre": "titre",
        "t": "Salles informatiques"
       },
       {
        "k": "p1",
        "genre": "texte",
        "t": "Dans une salle (par exemple pour des cours), on veut **des postes identiques** : même image, mêmes logiciels, même configuration. Un projet de salle (renouvellement, extension) suit en général : **besoin** → **commande** → **réception** → **préparation d'un poste modèle** → **déploiement en série** → **test** → **mise en service** et suivi des premiers jours. On teste toujours un seul poste complet avant de multiplier."
       }
      ]
     },
     {
      "k": "h2+o1",
      "parts": [
       {
        "k": "h2",
        "genre": "titre",
        "t": "Réception d'un colis"
       },
       {
        "k": "o1",
        "genre": "etapes",
        "items": [
         "**Regarder l'extérieur** : carton abîmé, humide ? Le noter (et le photographier) avant de signer la livraison si c'est le cas, selon la procédure.",
         "**Comparer avec le bon de livraison / la commande** : quantité, références, modèles.",
         "**Vérifier le contenu** : appareil, alimentation, câbles, accessoires.",
         "**Relever les numéros de série** et les associer au bon de livraison.",
         "**Étiqueter** avec le numéro d'inventaire et **enregistrer** dans l'outil d'inventaire.",
         "**Ranger** en lieu sûr, signaler tout écart (manquant, abîmé) à qui de droit."
        ]
       }
      ]
     },
     {
      "k": "h3+p2",
      "parts": [
       {
        "k": "h3",
        "genre": "titre",
        "t": "Inventaire"
       },
       {
        "k": "p2",
        "genre": "texte",
        "t": "Un inventaire utile contient pour chaque appareil : numéro d'inventaire, numéro de série, modèle, date de réception, lieu, état (en stock, en service, en réparation, retiré), utilisateur ou salle, et éventuellement nom de la machine. Les écarts entre inventaire et réalité sont fréquents : tenir l'inventaire à jour à chaque mouvement évite beaucoup de temps perdu."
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
        "t": "Un appareil retiré ou renvoyé doit être **effacé de façon sûre** selon la procédure de l'organisation avant de quitter l'organisation ou d'être jeté : n'improvise pas. Un disque chiffré ne suffit pas tant que ses clés existent encore : un effacement par destruction des clés a ses propres conditions."
       }
      ]
     }
    ],
    "exercices": [
     {
      "k": "prepa-j9#salles:1",
      "type": "ordre",
      "carte": 1,
      "items": [
       "**Regarder l'extérieur** : carton abîmé, humide ? Le noter (et le photographier) avant de signer la livraison si c'est le cas, selon la procédure.",
       "**Comparer avec le bon de livraison / la commande** : quantité, références, modèles.",
       "**Vérifier le contenu** : appareil, alimentation, câbles, accessoires.",
       "**Relever les numéros de série** et les associer au bon de livraison.",
       "**Étiqueter** avec le numéro d'inventaire et **enregistrer** dans l'outil d'inventaire.",
       "**Ranger** en lieu sûr, signaler tout écart (manquant, abîmé) à qui de droit."
      ]
     },
     {
      "k": "prepa-j9#salles:2",
      "type": "trou",
      "carte": 3,
      "t": "Un appareil retiré ou renvoyé doit être effacé de façon sûre selon la procédure de l'organisation avant de quitter l'organisation ou d'être jeté : n'improvise pas. Un disque chiffré ne suffit pas tant que ses clés existent encore : un effacement par destruction des clés a ses propres conditions.",
      "terme": "effacé de façon sûre",
      "leurres": [
       "simplement éteint",
       "vidé de sa corbeille"
      ]
     }
    ],
    "source": [
     "NIST : SP 800-88 Rev. 2, Guidelines for Media Sanitization. Réception des colis : les délais et formalités dépendent du transporteur et du contrat (exemple : UPS Belgique, déclarer un dommage) ; la procédure de l'UMONS est à vérifier sur place."
    ],
    "umons": [],
    "n": 4
   }
  ]
 }
];
