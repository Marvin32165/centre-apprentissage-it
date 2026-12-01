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

  function masquerTerme(ex) {
    var motif = new RegExp("(^|[^\\p{L}\\d])" + ex.terme.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}\\d])", "gu");
    return ex.t.replace(motif, "$1_____");
  }

  // Réutilise les exercices choisis dans le manifeste, avec un identifiant par question.
  function rappelsDuChapitre(cours, ch) {
    return ch.exercices.flatMap(function (ex) {
      var lien = "../" + cours.page + "#" + ch.section;
      function rappel(idx, consigne, enonce, options, rep, expl) {
        return { type: "choix", k: ex.k + ":rappel:" + idx, consigne: consigne, enonce: enonce,
          options: options, rep: rep, expl: expl, lien: lien };
      }
      if (ex.type === "trou") {
        var enonce = masquerTerme(ex);
        return enonce === ex.t ? [] : [rappel(0, "Complète la phrase · " + ch.titre, enonce,
          [ex.terme].concat(ex.leurres), ex.terme, ex.t)];
      }
      var lignes = ex.type === "notion" ? ex.items : ex.type === "ligne" ? ex.lignes : [];
      var consigne = ex.type === "ligne" ? "Choisis dans « " + ex.entetes[0] + " »" : "Quelle notion correspond à cette description ?";
      var termes = Array.from(new Set(lignes.map(function (l) { return l[0]; })));
      if (termes.length < 3) return [];
      return lignes.flatMap(function (l, i) {
        if (lignes.some(function (autre) { return autre[0] !== l[0] && autre[1] === l[1]; })) return [];
        var options = [l[0]].concat(termes.filter(function (t) { return t !== l[0]; }).slice(0, 3));
        return rappel(i, consigne, l[1], options, l[0], "**" + l[0].replace(/[`*]/g, "") + "** : " + l[1]);
      });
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
    var vus = new Set(rappel.map(function (q) { return q.enonce; }));
    (cours.chapitres || []).forEach(function (ch) {
      rappelsDuChapitre(cours, ch).forEach(function (q) {
        if (!vus.has(q.enonce)) { rappel.push(q); vus.add(q.enonce); }
      });
    });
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
      var n = quotite[i];
      var cas = Math.min(p.pratique.length, Math.ceil(n / 2));
      var casInedits = p.pratique.filter(function (q) { return !historique.includes(q.k); }).length;
      var rappelsInedits = p.rappel.filter(function (q) { return !historique.includes(q.k); }).length;
      if (casInedits + rappelsInedits >= n) {
        // Au moins un tiers d'applications, si le groupe en contient.
        cas = Math.max(Math.min(p.pratique.length, Math.ceil(n / 3)), Math.min(cas, casInedits), n - rappelsInedits);
      }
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
    dossiers: dossiers, situation: situation, banque: banque, ordonner: ordonner, masquerTerme: masquerTerme,
    tirage: tirage, clefsVues: clefsVues
  };
})();
