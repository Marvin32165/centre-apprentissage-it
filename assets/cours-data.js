/* Parcours d'apprentissage — fichier GÉNÉRÉ par outils/cours.mjs depuis les pages et outils/cours-manifeste.mjs (ne pas modifier à la main). */
window.IT_COURS = [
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
