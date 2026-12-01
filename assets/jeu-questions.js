/* Banque des évaluations et des mises en situation. Les quiz papier restent indépendants. */
(function () {
  "use strict";

  function dossiers(cours) {
    return (window.IT_CAS_JEU || {})[cours.id] || [];
  }

  function situation(cours, dossier) {
    return dossier.decisions.map(function (d, i) {
      return {
        type: "choix", k: cours.id + "#cas:" + dossier.id + ":" + i,
        consigne: d.question, enonce: dossier.situation, dossier: dossier.titre,
        groupe: cours.id + "#" + dossier.id, position: i + 1, total: dossier.decisions.length,
        options: [d.reponse].concat(d.leurres), rep: d.reponse, expl: d.explication, indice: d.indice,
        lien: "../" + cours.page + "#" + dossier.section
      };
    });
  }

  function banque(cours) {
    var quiz = (window.IT_QUIZZES || {})[cours.quiz];
    var rappel = ((quiz && quiz.questions) || []).map(function (x, i) {
      return {
        type: "choix", k: cours.id + "#quiz:" + i, consigne: "Question de rappel", enonce: x.q,
        options: x.options, rep: x.options[x.reponse], expl: x.explication || "",
        lien: "../" + cours.page + "#quiz"
      };
    });
    var pratique = dossiers(cours).flatMap(function (d) { return situation(cours, d); });
    return { rappel: rappel, pratique: pratique };
  }

  // Mélange d'abord les questions de même ancienneté, puis privilégie les inédites.
  function ordonner(liste, historique, melange) {
    return melange(liste).sort(function (a, b) { return historique.indexOf(a.k) - historique.indexOf(b.k); });
  }

  function prendre(liste, n, historique, melange) {
    var ordonnees = ordonner(liste, historique, melange);
    var groupes = new Set(), retenues = [], supplement = [];
    ordonnees.forEach(function (q) {
      // Si deux questions sont inédites, préférer des dossiers distincts.
      var inedite = historique.indexOf(q.k) < 0;
      if (q.groupe && groupes.has(q.groupe) && inedite) supplement.push(q);
      else {
        retenues.push(q);
        if (q.groupe) groupes.add(q.groupe);
      }
    });
    var inedites = retenues.filter(function (q) { return historique.indexOf(q.k) < 0; });
    var vues = retenues.filter(function (q) { return historique.indexOf(q.k) >= 0; });
    return inedites.concat(supplement, vues).slice(0, n);
  }

  // Chaque groupe reçoit au moins une question tant que la taille de l'épreuve le permet.
  function tirage(groupes, taille, historique, melange) {
    var quotite = groupes.map(function () { return 0; }), n = 0;
    var pools = groupes.map(function (cours) {
      return cours.map(banque).reduce(function (a, b) {
        return { rappel: a.rappel.concat(b.rappel), pratique: a.pratique.concat(b.pratique) };
      }, { rappel: [], pratique: [] });
    });
    for (var tour = 0; n < taille; tour++) {
      var debut = n;
      pools.forEach(function (p, i) {
        if (n < taille && p.rappel.length + p.pratique.length > tour) { quotite[i]++; n++; }
      });
      if (debut === n) break;
    }
    var questions = pools.flatMap(function (p, i) {
      var n = quotite[i], cas = Math.min(p.pratique.length, Math.ceil(n / 2));
      var rappel = Math.min(p.rappel.length, n - cas);
      return prendre(p.pratique, n - rappel, historique, melange).concat(prendre(p.rappel, rappel, historique, melange));
    });
    return melange(questions);
  }

  function clefsVues(historique, questions) {
    var ids = questions.map(function (q) { return q.k; });
    return historique.filter(function (k) { return !ids.includes(k); }).concat(ids);
  }

  window.IT_QUESTIONS_JEU = {
    dossiers: dossiers, situation: situation, banque: banque, ordonner: ordonner,
    tirage: tirage, clefsVues: clefsVues
  };
})();
