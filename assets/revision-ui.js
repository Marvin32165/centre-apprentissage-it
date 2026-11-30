/* Révision express : fiches générées depuis les cours et tirage parmi les quiz de J1 à J9. */
(function () {
  "use strict";
  var fiches = window.IT_REVISION || [];
  var quizzes = window.IT_QUIZZES || {};
  var box = document.querySelector('[data-quiz="stage-revision"]');
  var commandes = document.querySelector("[data-revision-commandes]");
  var select = document.getElementById("revision-sujet");
  var zone = document.querySelector("[data-revision-fiches]");
  if (!box || !commandes || !select || !zone) return;

  var cartes = fiches.map(function (f) {
    var fiche = document.createElement("details");
    fiche.className = "bloc revision-fiche";
    fiche.id = "fiche-j" + f.n;
    var titre = document.createElement("summary");
    titre.textContent = "Jour " + f.n + " · " + f.court;
    fiche.appendChild(titre);
    var corps = document.createElement("div");
    corps.className = "revision-memo";
    corps.innerHTML = f.memo; // contenu généré depuis les mémos du site
    var p = document.createElement("p");
    var a = document.createElement("a");
    a.href = f.href + "#memo";
    a.textContent = "Relire le cours du jour " + f.n;
    p.appendChild(a);
    corps.appendChild(p);
    fiche.appendChild(corps);
    zone.appendChild(fiche);
    return fiche;
  });

  var fermees = [];
  window.addEventListener("beforeprint", function () {
    fermees = cartes.filter(function (fiche) { return !fiche.open; });
    fermees.forEach(function (fiche) { fiche.open = true; });
  });
  window.addEventListener("afterprint", function () {
    fermees.forEach(function (fiche) { fiche.open = false; });
    fermees = [];
  });

  var groupes = { debut: [1, 2, 3], poste: [4, 5, 6], terrain: [7, 8, 9] };
  function melanger(liste) {
    for (var i = liste.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = liste[i];
      liste[i] = liste[j];
      liste[j] = t;
    }
    return liste;
  }

  function tirer() {
    var jours = groupes[select.value] || fiches.map(function (f) { return f.n; });
    var minimum = [], complement = [];
    jours.forEach(function (n) {
      var quiz = quizzes["stage-j" + n];
      if (!quiz || !quiz.questions.length) return;
      var questions = melanger(quiz.questions.slice());
      minimum.push({ jour: n, question: questions[0] });
      questions.slice(1).forEach(function (q) { complement.push({ jour: n, question: q }); });
    });
    var questions = melanger(minimum.concat(melanger(complement).slice(0, Math.max(0, 10 - minimum.length))));
    return {
      titre: select.options[select.selectedIndex].textContent,
      tirage: true,
      sujet: groupes[select.value] ? select.value : "",
      questions: questions.map(function (x) {
        var q = x.question;
        return { jour: x.jour, q: "J" + x.jour + " · " + q.q, options: q.options, reponse: q.reponse, explication: q.explication };
      })
    };
  }

  quizzes["stage-revision"] = tirer();
  commandes.addEventListener("submit", function (e) {
    e.preventDefault();
    var quiz = tirer();
    quizzes["stage-revision"] = quiz;
    window.IT.renderQuiz(box, quiz, true);
  });
})();
