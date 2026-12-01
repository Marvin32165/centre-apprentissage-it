/* Parcours d'apprentissage — fichier GÉNÉRÉ par outils/cours.mjs depuis les pages et outils/cours-manifeste.mjs (ne pas modifier à la main). */
window.IT_COURS = [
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
