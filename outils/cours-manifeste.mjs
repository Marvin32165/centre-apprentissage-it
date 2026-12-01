// Manifeste des parcours d'apprentissage (lu par outils/cours.mjs). Un cours n'entre dans le jeu que s'il est ici.
// Pour chaque chapitre : la section de la page (h2 id), les cartes montrées dans l'ordre (références proposées par
// `node outils/cours.mjs --candidats <page>` : p = paragraphe, l = liste, o = liste numérotée, t = tableau, c = encadré ;
// "p2+l1" réunit deux éléments dans une carte) et les exercices. Chaque exercice porte sur un élément montré
// dans une carte du chapitre (règle vérifiée) : au premier passage, tout se répond avec ce qui vient d'être lu.
// Types : notion (liste de notions en gras), paires / ligne / saisie (tableau : colonnes [a, b]), ordre (liste numérotée),
// trou (phrase copiée de la carte, un terme masqué ; leurres choisis à la main, de même nature).
export default [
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
  }
];
