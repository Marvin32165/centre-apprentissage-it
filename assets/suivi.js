/* Suivi général : aperçu de la progression locale et reprise d’un cours. */
(function () {
  "use strict";
  var IT = window.IT, data = window.IT_DATA, permanence = window.IT_PERMANENCE || [];
  var zone = document.querySelector("[data-suivi-jours]");
  if (!IT || !data || !zone) return;
  var el = IT.el;

  function lireObjet(cle) {
    try {
      var valeur = JSON.parse(IT.store.get(cle) || "null");
      return valeur && typeof valeur === "object" && !Array.isArray(valeur) ? valeur : null;
    } catch (e) { return null; }
  }

  function afficherTickets() {
    var zoneTickets = document.querySelector("[data-suivi-tickets]");
    if (!zoneTickets) return;
    var brouillons = permanence.map(function (cas, i) {
      var note = lireObjet("permanence-note." + cas.id);
      if (!note) return null;
      var remplis = ["titre", "interne", "publique"].filter(function (k) {
        return typeof note[k] === "string" && note[k].trim();
      }).length;
      if (!remplis) return null;
      return { cas: cas, rang: i, remplis: remplis, date: Number.isSafeInteger(note.modifie) && note.modifie > 0 ? note.modifie : 0,
        depuis: typeof note.depuis === "string" && /^[a-z][a-z0-9-]{0,40}$/.test(note.depuis) ? note.depuis : "" };
    }).filter(Boolean).sort(function (a, b) { return b.date - a.date || a.rang - b.rang; });
    zoneTickets.textContent = "";
    if (!brouillons.length) {
      var aide = el("p", null, "Aucun brouillon enregistré. ");
      aide.appendChild(el("a", { href: "stage/permanence.html#file" }, "Choisis un appel pour rédiger ton premier ticket"));
      zoneTickets.appendChild(aide);
      return;
    }
    var liste = el("ul", { "class": "suivi-jours" });
    brouillons.forEach(function (b) {
      var st = lireObjet("permanence." + b.cas.id);
      var decisions = st && Number.isInteger(st.question) && st.question >= 0 && st.question < b.cas.questions.length &&
        Number.isInteger(st.action) && st.action >= 0 && st.action < b.cas.actions.length;
      var lien = "stage/permanence.html?cas=" + b.cas.id + (b.depuis ? "&depuis=" + encodeURIComponent(b.depuis) : "") +
        (decisions ? "#permanence-ticket-section" : "#dossier");
      var ligne = el("li");
      ligne.appendChild(el("a", { href: lien }, b.cas.titre));
      ligne.appendChild(el("span", { "class": "suivi-etat" }, decisions ? b.remplis + " / 3 champs rédigés" : "Décisions à rejouer"));
      liste.appendChild(ligne);
    });
    zoneTickets.appendChild(liste);
  }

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

    afficherTickets();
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
