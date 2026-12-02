/* Suivi général : aperçu de la progression locale et reprise d’un cours. */
(function () {
  "use strict";
  var IT = window.IT, data = window.IT_DATA, permanence = window.IT_PERMANENCE || [];
  var zone = document.querySelector("[data-suivi-jours]");
  if (!IT || !data || !zone) return;
  var el = IT.el;

  function afficher() {
    IT.renderProgress();
    var reprise = IT.repriseStage();
    var prochain = data.stage.jours.find(function (j) { return !IT.isDone("stage-j" + j.n); });
    var bouton = document.querySelector("[data-suivi-reprise]");
    bouton.href = reprise ? reprise.url : prochain ? prochain.href : "stage/revision.html";
    bouton.textContent = reprise ? "Reprendre J" + reprise.jour + " " + reprise.titre
      : prochain ? "Commencer J" + prochain.n + " · " + prochain.court : "Ouvrir la révision express";

    var seances = ["mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
    var faites = seances.filter(function (jour) { return IT.isDone("essentiel-" + jour); }).length;
    document.querySelector("[data-suivi-court]").textContent = faites + " / " + seances.length + " séances";
    var dossiers = permanence.filter(function (cas) {
      try {
        var st = JSON.parse(IT.store.get("permanence." + cas.id) || "null");
        return st && Number.isInteger(st.action) && st.action >= 0 && st.action < cas.actions.length;
      } catch (e) { return false; }
    }).length;
    document.querySelector("[data-suivi-permanence]").textContent = dossiers + " / " + permanence.length + " dossiers";

    var jeu = document.querySelector("[data-suivi-jeu]");
    var etatJeu = window.IT_JEUX.etat;
    jeu.replaceChildren(window.IT_JEU_SUIVI.panneau(etatJeu.lire(), window.IT_COURS, etatJeu.auj, true));
    zone.textContent = "";
    data.stage.jours.forEach(function (j) {
      var id = "stage-j" + j.n;
      var fait = IT.isDone(id);
      var score = IT.store.get("quiz." + id);
      var statut = fait ? "Terminé" : reprise && reprise.jour === j.n ? "En cours" : "À faire";
      var li = el("li");
      li.appendChild(el("a", { href: reprise && reprise.jour === j.n ? reprise.url : j.href }, "J" + j.n + " · " + j.court));
      li.appendChild(el("span", { "class": fait ? "suivi-fait" : "suivi-etat" }, statut));
      if (score && /^\d+ \/ \d+$/.test(score)) li.appendChild(el("span", { "class": "suivi-quiz" }, "Quiz " + score));
      zone.appendChild(li);
    });
  }
  afficher();
  window.addEventListener("pageshow", function (e) { if (e.persisted) afficher(); });
  window.addEventListener("storage", afficher);
})();
