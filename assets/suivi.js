/* Suivi général : aperçu de la progression locale et reprise d’un cours. */
(function () {
  "use strict";
  var IT = window.IT, data = window.IT_DATA, permanence = window.IT_PERMANENCE || [];
  var zone = document.querySelector("[data-suivi-jours]");
  if (!IT || !data || !zone) return;
  var el = IT.el;
  var COURTES = data.stage.prepa;
  var DOSSIERS = [
    ["reseau", "Réseau · une rangée de postes est isolée"],
    ["outlook", "Outlook · un message attend dans la boîte d’envoi"],
    ["annuaire", "Annuaire · le compte se reverrouille"],
    ["mfa", "Sécurité · deux demandes MFA inattendues"],
    ["restauration", "OneDrive · récupérer une version sans perdre le travail récent"],
    ["ecran", "Salle informatique · pas de signal à travers la station"],
    ["reception", "Réception · le bon et l’étiquette divergent"],
    ["linux", "Linux · le dépôt échoue alors que le service est actif"],
    ["releve", "Relève · trois dossiers ouverts à transmettre"]
  ];

  function filtre(ancre, titre, options, changer) {
    var racine = document.querySelector(ancre);
    var id = ancre.slice(6, -1);
    var label = el("label", { "for": id }, titre);
    var select = el("select", { id: id });
    options.forEach(function (o) { select.appendChild(el("option", { value: o[0] }, o[1])); });
    racine.className = "revision-commandes";
    racine.append(label, select);
    select.addEventListener("change", changer);
    return select;
  }

  var filtreTickets = filtre("[data-suivi-filtre-tickets]", "Filtrer les brouillons",
    [["tous", "Tous les brouillons"], ["incomplets", "À compléter"], ["complets", "Trois champs rédigés"]], afficherTickets);
  var filtreJours = filtre("[data-suivi-filtre-jours]", "Filtrer les jours",
    [["tous", "Tous les jours"], ["restants", "Jours à terminer"], ["termines", "Jours terminés"], ["sans-quiz", "Sans score enregistré"]], afficherJours);

  function lireObjet(cle) {
    try {
      var valeur = JSON.parse(IT.store.get(cle) || "null");
      return valeur && typeof valeur === "object" && !Array.isArray(valeur) ? valeur : null;
    } catch (e) { return null; }
  }

  function decisionsValides(st, cas) {
    return st && Number.isInteger(st.question) && st.question >= 0 && st.question < cas.questions.length &&
      Number.isInteger(st.action) && st.action >= 0 && st.action < cas.actions.length;
  }

  function lienTicket(b) {
    return "stage/permanence.html?cas=" + b.cas.id + (b.depuis ? "&depuis=" + encodeURIComponent(b.depuis) : "") +
      (b.decisions ? "#permanence-ticket-section" : "#dossier");
  }

  function lireTickets() {
    return permanence.map(function (cas, i) {
      var note = lireObjet("permanence-note." + cas.id);
      if (!note) return null;
      var remplis = ["titre", "interne", "publique"].filter(function (k) {
        return typeof note[k] === "string" && note[k].trim();
      }).length;
      if (!remplis) return null;
      return { cas: cas, rang: i, remplis: remplis, date: Number.isSafeInteger(note.modifie) && note.modifie > 0 ? note.modifie : 0,
        depuis: typeof note.depuis === "string" && /^[a-z][a-z0-9-]{0,40}$/.test(note.depuis) ? note.depuis : "",
        decisions: decisionsValides(lireObjet("permanence." + cas.id), cas) };
    }).filter(Boolean).sort(function (a, b) { return b.date - a.date || a.rang - b.rang; });
  }

  var RELEVES = [
    ["ouverture", "Avant le premier cours"],
    ["signalement", "Deux urgences en même temps"],
    ["retour", "Le contournement ne tient plus"]
  ];

  function lireReleves() {
    return RELEVES.map(function (cas) {
      var note = lireObjet("releve." + cas[0]);
      if (!note) return null;
      var remplis = Array.isArray(note.lignes) ? note.lignes.slice(0, 3).filter(function (ligne) {
        return typeof ligne === "string" && ligne.trim();
      }).length : 0;
      var priorite = ["0", "1", "2"].indexOf(note.priorite) !== -1;
      if (!remplis && !priorite) return null;
      return { titre: cas[1], href: "stage/releve.html#" + cas[0], remplis: remplis, priorite: priorite,
        etat: remplis + " / 3 notes · " + (priorite ? "priorité choisie" : "priorité à choisir") };
    }).filter(Boolean);
  }

  function afficherReleves(brouillons) {
    var zoneReleves = document.querySelector("[data-suivi-releves]");
    if (!brouillons.length) {
      zoneReleves.replaceChildren(el("p", null, "Aucun brouillon de relève enregistré."));
      return;
    }
    var liste = el("ul", { "class": "suivi-jours" });
    brouillons.forEach(function (b) {
      var ligne = el("li");
      ligne.appendChild(el("a", { href: b.href }, b.titre));
      ligne.appendChild(el("span", { "class": "suivi-etat" }, b.etat));
      liste.appendChild(ligne);
    });
    zoneReleves.replaceChildren(liste);
  }

  var bilanTickets = el("p", { role: "status" });
  filtreTickets.parentElement.after(bilanTickets);

  function afficherTickets() {
    var zoneTickets = document.querySelector("[data-suivi-tickets]");
    var brouillons = lireTickets();
    filtreTickets.parentElement.hidden = !brouillons.length;
    filtreTickets.parentElement.classList.toggle("revision-commandes", !!brouillons.length);
    zoneTickets.textContent = "";
    if (!brouillons.length) {
      bilanTickets.textContent = "";
      var aide = el("p", null, "Aucun brouillon enregistré. ");
      aide.appendChild(el("a", { href: "stage/permanence.html#file" }, "Choisis un appel pour rédiger ton premier ticket"));
      zoneTickets.appendChild(aide);
      return;
    }
    var visibles = brouillons.filter(function (b) {
      return filtreTickets.value === "tous" || (filtreTickets.value === "complets" ? b.remplis === 3 : b.remplis < 3);
    });
    bilanTickets.textContent = visibles.length + " / " + brouillons.length + " brouillons affichés";
    if (!visibles.length) {
      zoneTickets.appendChild(el("p", null, "Aucun brouillon pour ce filtre. Choisis « Tous les brouillons » pour revoir ton travail."));
      return;
    }
    var liste = el("ul", { "class": "suivi-jours" });
    visibles.forEach(function (b) {
      var ligne = el("li");
      ligne.appendChild(el("a", { href: lienTicket(b) }, b.cas.titre));
      ligne.appendChild(el("span", { "class": "suivi-etat" }, b.decisions ? b.remplis + " / 3 champs rédigés" : "Décisions à rejouer"));
      liste.appendChild(ligne);
    });
    zoneTickets.appendChild(liste);
  }

  function afficherDossiers() {
    var zoneDossiers = document.querySelector("[data-suivi-dossiers]");
    var liste = el("ul", { "class": "suivi-jours" });
    DOSSIERS.forEach(function (cas) {
      var note = IT.store.get("dossiers." + cas[0]);
      if (typeof note !== "string" || !note.trim()) return;
      var ligne = el("li");
      ligne.appendChild(el("a", { href: "stage/dossiers.html#" + cas[0] }, cas[1]));
      liste.appendChild(ligne);
    });
    zoneDossiers.replaceChildren(liste.children.length ? liste : el("p", null, "Aucun brouillon de dossier enregistré."));
  }

  function afficherAction(st, etatJeu, courte, releves, situation) {
    var seance = window.IT_JEU_SUIVI.liste(st)[0];
    var idsCours = new Set(window.IT_COURS.map(function (c) { return c.id; }).concat("final"));
    var rappel = Object.entries(st.erreursCours || {}).some(function (e) {
      return e[0].includes("#") && idsCours.has(e[0].split("#")[0]) && window.IT_JEU_SUIVI.disponible(e[1], etatJeu.auj);
    });
    var ticket = lireTickets().find(function (b) { return b.decisions && b.remplis < 3; });
    var releve = releves.find(function (b) { return !b.priorite || b.remplis < 3; });
    var action = document.querySelector("[data-suivi-action]");
    var choix;
    if (seance) choix = [seance.href, "Reprendre la séance en pause", "La dernière séance en pause : " + seance.titre + " (" + seance.faits + " / " + seance.total + " étapes)."];
    else if (rappel) choix = ["#jeu-reprise-titre", "Ouvrir mes rappels", "Tu as des erreurs prêtes à être retravaillées dans Jouer."];
    else if (ticket) choix = [lienTicket(ticket), "Compléter mon ticket", ticket.cas.titre + " : " + ticket.remplis + " / 3 champs rédigés."];
    else if (releve) choix = [releve.href, "Reprendre ma relève", releve.titre + " : " + releve.etat + "."];
    else if (courte) choix = ["stage/plan-etude.html#essentiel-" + courte.id, "Faire la prochaine séance courte", "Séance de préparation : « " + courte.titre + " » (30 minutes)."];
    else if (situation.phase === "avant-prepa") choix = ["stage/plan-etude.html#trente-minutes", "Voir le programme de préparation", "Retrouve les trois séances essentielles et leurs approfondissements."];
    else if (situation.phase === "premier-jour") choix = ["stage/j10.html#checklist", "Ouvrir la check-list du premier jour", "Vérifie les détails de ton arrivée dans ta convocation."];
    else if (situation.phase === "pause") choix = ["stage/revision.html", "Faire une révision express", "La révision est facultative pendant la pause."];
    else if (situation.phase === "termine") choix = [situation.objectif, "Faire le bilan du stage", "Choisis ce que tu sais refaire seul et ce que tu veux retravailler."];
    else if (situation.phase === "stage" || situation.phase === "reprise") choix = [situation.objectif, "Objectif de la semaine " + situation.semaine, "Choisis un geste à observer ou à refaire cette semaine."];
    else choix = ["parcours.html", "Continuer dans Jouer", "Aucune séance en pause ni aucun rappel dû. Choisis la prochaine étape de Jouer."];
    action.href = choix[0];
    action.textContent = choix[1];
    document.querySelector("[data-suivi-action-raison]").textContent = choix[2];
  }

  function afficherJours() {
    var reprise = IT.repriseStage();
    var n = 0;
    zone.textContent = "";
    data.stage.jours.forEach(function (j) {
      var id = "stage-j" + j.n;
      var fait = IT.isDone(id);
      var score = IT.store.get("quiz." + id);
      var scoreValide = score && /^\d+ \/ \d+$/.test(score);
      if (filtreJours.value === "restants" && fait || filtreJours.value === "termines" && !fait ||
          filtreJours.value === "sans-quiz" && scoreValide) return;
      var statut = fait ? "Terminé" : reprise && reprise.jour === j.n ? "En cours" : "À faire";
      var li = el("li");
      li.appendChild(el("a", { href: reprise && reprise.jour === j.n ? reprise.url : j.href }, "J" + j.n + " · " + j.court));
      li.appendChild(el("span", { "class": fait ? "suivi-fait" : "suivi-etat" }, statut));
      li.appendChild(el("a", { href: j.href + "#quiz", "class": "suivi-quiz", "aria-label": (scoreValide ? "Rejouer" : "Faire") + " le quiz de J" + j.n + " : " + j.court + (scoreValide ? " (dernier score : " + score + ")" : "") },
        scoreValide ? "Quiz " + score : "Faire le quiz"));
      zone.appendChild(li);
      n++;
    });
    document.querySelector("[data-suivi-jours-total]").textContent = n ?
      n + " / " + data.stage.jours.length + " jours affichés" : "Aucun jour pour ce filtre.";
  }

  function afficher() {
    IT.renderProgress();
    var reprise = IT.repriseStage();
    var prochain = data.stage.jours.find(function (j) { return !IT.isDone("stage-j" + j.n); });
    var bouton = document.querySelector("[data-suivi-reprise]");
    bouton.href = reprise ? reprise.url : prochain ? prochain.href : "stage/revision.html";
    bouton.textContent = reprise ? "Reprendre J" + reprise.jour + " " + reprise.titre
      : prochain ? "Commencer J" + prochain.n + " · " + prochain.court : "Ouvrir la révision express";

    var situation = window.IT_CALENDRIER_STAGE.situation();
    var courtesRestantes = COURTES.filter(function (jour) { return !IT.isDone("weekend-" + jour.id); });
    var courte = situation.phase === "prepa" ? courtesRestantes.find(function (jour) { return jour.date === situation.date; })
      || courtesRestantes.find(function (jour) { return jour.date < situation.date; }) : null;
    var suiteCourte = document.querySelector("[data-suivi-courte-suite]");
    document.querySelector("[data-suivi-court]").textContent = COURTES.length - courtesRestantes.length + " / " + COURTES.length + " séances";
    if (courte) {
      suiteCourte.href = "stage/plan-etude.html#essentiel-" + courte.id;
      suiteCourte.textContent = "À faire : " + courte.titre;
    } else {
      suiteCourte.href = "stage/plan-etude.html#trente-minutes";
      suiteCourte.textContent = "Voir les séances de préparation";
    }
    var dossiers = permanence.filter(function (cas) { return decisionsValides(lireObjet("permanence." + cas.id), cas); }).length;
    document.querySelector("[data-suivi-permanence]").textContent = dossiers + " / " + permanence.length + " dossiers";

    afficherTickets();
    var releves = lireReleves();
    afficherReleves(releves);
    afficherDossiers();
    var jeu = document.querySelector("[data-suivi-jeu]");
    var etatJeu = window.IT_JEUX.etat;
    var st = etatJeu.lire();
    jeu.replaceChildren(window.IT_JEU_SUIVI.panneau(st, window.IT_COURS, etatJeu.auj, true));
    afficherAction(st, etatJeu, courte, releves, situation);
    afficherJours();
  }
  afficher();
  window.addEventListener("pageshow", function (e) { if (e.persisted) afficher(); });
  window.addEventListener("storage", afficher);
})();
