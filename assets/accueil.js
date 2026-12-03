/* Accueil = tableau de mission : jour du jour, reprise, décompte, frise, compteurs.
   La date du jour peut être forcée pour tester : index.html?date=2026-12-01 */
(function () {
  "use strict";
  var IT = window.IT, DATA = window.IT_DATA, S = DATA.stage;
  if (!IT || !S || !S.jours) return;
  var el = IT.el;

  function parse(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function jourLong(d) { var t = d.toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" }); return t.charAt(0).toUpperCase() + t.slice(1); }
  function html(node, s) { node.innerHTML = s; return node; } // textes internes de data.js uniquement

  var force = /[?&]date=(\d{4}-\d{2}-\d{2})(?:&|$)/.exec(location.search);
  var aujourdHuiEnBelgique = new Intl.DateTimeFormat("fr-CA", {
    timeZone: "Europe/Brussels", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date()).reduce(function (champs, p) {
    champs[p.type] = p.value;
    return champs;
  }, {});
  var dateAuj = force && iso(parse(force[1])) === force[1] ? force[1]
    : aujourdHuiEnBelgique.year + "-" + aujourdHuiEnBelgique.month + "-" + aujourdHuiEnBelgique.day;
  var today = parse(dateAuj);
  var debutPrepa = parse(S.prepaDebut), debutStage = parse(S.debut), finStage = parse(S.fin);
  var enPause = dateAuj > S.finPremierBloc && dateAuj < S.reprise;
  var checklist = "stage/j10.html#checklist";
  var bilan = "stage/fiche-terrain.html#bilan";
  var planStage = "stage/plan-etude.html#semaines";
  function ecartJours(a, b) { return Math.round((a - b) / 86400000); }
  var semaine = dateAuj < S.reprise ? 1 + Math.floor(ecartJours(today, debutStage) / 7)
    : 3 + Math.floor(ecartJours(today, parse(S.reprise)) / 7);
  var objectif = "stage/plan-etude.html#semaine-" + semaine;
  var J = S.jours;
  var parDate = {};
  J.forEach(function (j) {
    if (!parDate[j.date]) parDate[j.date] = [];
    parDate[j.date].push(j);
  });
  var joursDuJour = parDate[dateAuj] || [];
  var prochain = J.find(function (j) { return j.date > dateAuj; });
  function estTermine(j) { return IT.isDone("stage-j" + j.n); }
  function rendreAccueil() {
    var faits = J.filter(estTermine).length;
    var reprise = IT.repriseStage();
    var retard = J.find(function (j) { return j.date < dateAuj && !estTermine(j); });
    function destination(j) {
      return reprise && reprise.jour === j.n ? reprise.url : j.href;
    }
    function actionJour(j, principal) {
      var verbe = estTermine(j) ? "Revoir" : reprise && reprise.jour === j.n ? "Reprendre" : "Commencer";
      return [verbe + " J" + j.n + " · " + j.court, destination(j), principal];
    }

    var m = document.querySelector("[data-mission]");
    if (m) {
      var kicker, h1, chapeau, actions = [], infos = [];
      var enCours = joursDuJour.find(function (j) { return !estTermine(j); });
      if (today < debutPrepa) {
        kicker = "La prépa commence le " + jourLong(debutPrepa).toLowerCase();
        h1 = "Prépare ton <em>stage au service desk</em>.";
        chapeau = "Commence par le service desk et le téléphone. Compte 3 h 30 pour la première séance, exercices et quiz compris. Aucun matériel n’est nécessaire : une feuille et un stylo suffisent.";
        actions = [actionJour(J[0], true), ["Voir le programme", "stage/index.html#programme"]];
      } else if (dateAuj === S.debut) {
        kicker = jourLong(today) + " · Premier jour de stage";
        h1 = "Ton <em>stage</em> a commencé.";
        chapeau = "Vérifie les détails de ton arrivée dans ta convocation, puis choisis une chose à observer pendant ton premier appel ou ticket.";
        actions = [["Check-list du premier jour", checklist, true], ["Fiche d’observation", "stage/fiche-terrain.html#observer"]];
        infos.push(el("a", { href: objectif }, "Objectif de la semaine 1"));
      } else if (enPause) {
        kicker = jourLong(today) + " · Pause de stage";
        h1 = "Ton <em>stage</em> est en pause.";
        chapeau = "Reprise le " + jourLong(parse(S.reprise)).toLowerCase() + ". Si tu veux réviser, reprends un exercice à ton rythme.";
        actions = [["Révision express", "stage/revision.html", true], ["Voir le plan des semaines", planStage]];
      } else if (dateAuj === S.reprise) {
        kicker = jourLong(today) + " · Reprise du stage";
        h1 = "Ton <em>stage</em> reprend aujourd’hui.";
        chapeau = "Cette semaine, reprends la méthode de diagnostic : un symptôme, une hypothèse et un test à la fois.";
        actions = [["Objectif de la semaine " + semaine, objectif, true], ["Bilan en cinq minutes", bilan]];
      } else if (dateAuj > S.fin) {
        kicker = jourLong(today) + " · Stage terminé";
        h1 = "Ton <em>stage</em> est terminé.";
        chapeau = "Note ce que tu sais refaire seul et choisis un geste à retravailler.";
        actions = [["Faire le bilan du stage", "stage/plan-etude.html#semaine-7", true], ["Boîte à outils", "stage/outils.html"]];
      } else if (dateAuj > S.debut) {
        kicker = jourLong(today) + (dateAuj === S.fin ? " · Dernier jour de stage" : " · Stage en cours");
        h1 = dateAuj === S.fin ? "Dernier jour de <em>stage</em>." : "Ton <em>objectif</em> de la semaine.";
        chapeau = "Choisis un geste à observer ou à refaire, puis note ton bilan sans données personnelles.";
        actions = [["Objectif de la semaine " + semaine, objectif, true], ["Bilan en cinq minutes", bilan]];
        infos.push(el("a", { href: "stage/outils.html" }, "Boîte à outils"));
      } else if (retard) {
        kicker = jourLong(today) + " · Jour " + retard.n + " à reprendre";
        h1 = "Reprends " + retard.sujet + ".";
        chapeau = retard.chapeau;
        actions = [actionJour(retard, true)];
        if (enCours) actions.push(["Séance prévue aujourd’hui", enCours.href]);
        else actions.push(["Voir le programme", "stage/index.html#programme"]);
      } else if (!enCours && joursDuJour.length) {
        kicker = jourLong(today) + " · Séance terminée";
        h1 = "Ta <em>séance</em> est terminée.";
        chapeau = prochain ? "Prochaine séance le " + jourLong(parse(prochain.date)).toLowerCase() + ", avec " + prochain.court + "." : "Vérifie ta check-list et reprends les sujets que tu veux consolider avant le premier jour.";
        actions = [["Révision express", "stage/revision.html", true], prochain ? actionJour(prochain, false) : ["Check-list du premier jour", "stage/j10.html#checklist"]];
      } else if (joursDuJour.length > 1) {
        var numeros = joursDuJour.map(function (j) { return j.n; }).join(" et ");
        kicker = jourLong(today) + " · Séance double";
        var titresDoubles = {
          1: "<em>Service desk</em> et téléphone",
          4: "<em>Windows</em> et réseau côté poste",
          6: "<em>Active Directory</em> et Microsoft 365",
          8: "<em>Dépannage à distance</em> et matériel"
        };
        h1 = (titresDoubles[joursDuJour[0].n] || "Aujourd’hui, <em>jours " + numeros + "</em>") + ".";
        chapeau = joursDuJour[0].n === 1
          ? "Apprends à qualifier une demande, puis entraîne-toi à conduire et documenter un appel."
          : joursDuJour.map(function (j) { return j.chapeau; }).join(" ");
        actions = [actionJour(enCours, true)].concat(joursDuJour.filter(function (j) { return j !== enCours; }).map(function (j) {
          return actionJour(j, false);
        }));
        infos.push("Jours " + numeros + " · " + joursDuJour.map(function (j) { return j.duree.replace("≈ ", ""); }).join(" + "));
      } else if (enCours) {
        kicker = jourLong(today) + " · Jour " + enCours.n + " sur " + J.length;
        h1 = "Aujourd’hui, " + enCours.sujet + ".";
        chapeau = enCours.chapeau;
        actions = [actionJour(enCours, true), ["Voir le plan du jour", enCours.href + "#plan"]];
        infos.push(enCours.blocs + " blocs · " + enCours.duree);
      } else {
        kicker = jourLong(today) + " · Prépa stage";
        h1 = "Aujourd’hui, on <em>révise</em>.";
        chapeau = "Relis une fiche mémo et vérifie ta check-list du premier jour.";
        actions = [["Révision express", "stage/revision.html", true], ["Voir le programme", "stage/index.html#programme"]];
      }
      if (ecartJours(debutStage, today) === 1 && actions.every(function (a) { return a[1] !== checklist; })) {
        infos.push(el("a", { href: checklist }, "Check-list du premier jour"));
      }
      if (dateAuj >= S.debut && retard) {
        infos.push(el("a", { href: destination(retard) }, "Continuer la prépa avec J" + retard.n + " · " + retard.court));
      }
      m.textContent = "";
      var k = el("p", { "class": "kicker point" }, kicker);
      m.appendChild(k);
      m.appendChild(html(el("h1"), h1));
      m.appendChild(el("p", { "class": "lead" }, chapeau));
      var pa = el("p", { "class": "mission-actions" });
      actions.forEach(function (a) {
        var b = el("a", { "class": a[2] ? "btn" : "btn ghost", href: a[1] }, a[0]);
        pa.appendChild(b);
      });
      m.appendChild(pa);
      if (reprise && actions.every(function (a) { return a[1] !== reprise.url; })) {
        infos.push(el("a", { href: reprise.url }, "Dernière lecture · J" + reprise.jour + " · " + reprise.titre));
      } else if (reprise && actions[0][1] === reprise.url) {
        infos.push(el("span", null, "Reprise " + reprise.titre));
      }
      if (infos.length) {
        var pi = el("p", { "class": "mission-infos" });
        infos.forEach(function (x) { pi.appendChild(typeof x === "string" ? el("span", null, x) : x); });
        m.appendChild(pi);
      }
    }

    /* ---------- Carte-ticket ---------- */
    var t = document.querySelector("[data-ticket]");
    if (t) {
      var n = ecartJours(debutStage, today);
      var num = t.querySelector(".ticket-num"), lbl = t.querySelector(".ticket-lbl"), etat = t.querySelector(".ticket-etat");
      if (n > 0) {
        num.textContent = String(n);
        lbl.textContent = (n === 1 ? "jour" : "jours") + " avant le premier appel";
      } else if (enPause) {
        num.textContent = String(ecartJours(parse(S.reprise), today));
        lbl.textContent = (num.textContent === "1" ? "jour" : "jours") + " avant la reprise";
        etat.textContent = "● En pause";
      } else if (today <= finStage) {
        num.textContent = "S" + semaine;
        lbl.textContent = dateAuj === S.fin ? "dernier jour de stage" : "semaine " + semaine + " du stage";
        etat.textContent = "● En cours";
      } else {
        num.textContent = "✓";
        lbl.textContent = "stage terminé le " + jourLong(finStage).toLowerCase();
        etat.textContent = "● Résolu";
      }
    }

    /* ---------- Frise du début de la prépa au 7/12 ---------- */
    var f = document.querySelector("[data-frise]");
    if (f) {
      f.textContent = "";
      for (var d = new Date(debutPrepa); d <= debutStage; d.setDate(d.getDate() + 1)) {
        var cle = iso(d), jours = parDate[cle];
        var jj = d.toLocaleDateString("fr-BE", { weekday: "short" }).replace(".", "") + " " + d.getDate();
        var li = el("li");
        var estAuj = cle === dateAuj;
        var node, cls = "case";
        if (jours) {
          var suivant = jours.find(function (j) { return !estTermine(j); });
          var fait = !suivant;
          node = el("a", { href: (suivant || jours[0]).href });
          cls += (estAuj ? " auj" : "") + (fait ? " fait" : "") + (jours.length > 1 ? " case-double" : "");
          var noms = jours.map(function (j) { return "J" + j.n; }).join(" + ");
          var sujets = jours.map(function (j) { return j.court; }).join(" et ");
          var description = jours.map(function (j) {
            return "jour " + j.n + ", " + j.court + (estTermine(j) ? ", terminé" : "");
          }).join(" ; ");
          node.appendChild(el("span", { "class": "case-date" }, jj));
          node.appendChild(el("span", { "class": "case-n" }, noms + (fait ? " ✓" : "")));
          node.appendChild(el("span", { "class": "case-sujet" }, sujets));
          node.setAttribute("aria-label", jj + " : " + description + (estAuj ? ", aujourd'hui" : ""));
        } else if (cle === S.debut) {
          node = el("a", { href: "stage/j10.html#checklist" });
          cls += " stage" + (estAuj ? " auj" : "");
          node.appendChild(el("span", { "class": "case-date" }, jj));
          node.appendChild(el("span", { "class": "case-n" }, "Stage"));
          node.appendChild(el("span", { "class": "case-sujet" }, "Premier jour"));
        } else {
          node = el("div");
          cls += " repos";
          node.appendChild(el("span", { "class": "case-date" }, jj));
          node.appendChild(el("span", { "class": "case-n", "aria-hidden": "true" }, "—"));
          node.appendChild(el("span", { "class": "case-sujet" }, "Repos"));
        }
        if (estAuj) node.setAttribute("aria-current", "date");
        node.className = cls;
        li.appendChild(node);
        f.appendChild(li);
      }
    }

    var court = document.querySelector("[data-plan-court]");
    if (court && joursDuJour.length) court.href = "stage/plan-etude.html#essentiel-" + jourLong(today).split(" ")[0].toLowerCase();

    /* ---------- Compteurs des rubriques ---------- */
    var M = window.IT_MODULES;
    function units(id) { var r = DATA.rubriques.filter(function (x) { return x.id === id; })[0]; return (r && r.units) || []; }
    function compte(id) { return units(id).filter(function (u) { return IT.isDone(u); }).length; }
    var textes = {
      stage: faits + " / " + J.length + " jours",
      modules: compte("modules") + " / " + units("modules").length,
      themes: (M && M.domaines ? M.domaines.length : 0) + " domaines",
      atelier: compte("atelier") + " / " + units("atelier").length
    };
    var ratios = {
      stage: [faits, J.length],
      modules: [compte("modules"), units("modules").length],
      atelier: [compte("atelier"), units("atelier").length]
    };
    Array.prototype.forEach.call(document.querySelectorAll("[data-compteur]"), function (n) {
      var k = n.getAttribute("data-compteur");
      n.textContent = textes[k] || "";
      var r = ratios[k];
      if (!r || !r[1]) return;
      /* Anneau de progression de la rubrique (décoratif : le compteur texte donne la valeur). */
      var pct = Math.round(r[0] / r[1] * 100);
      var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "anneau"); svg.setAttribute("viewBox", "0 0 36 36"); svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = '<circle class="anneau-fond" cx="18" cy="18" r="15.9155"/><circle class="anneau-val" cx="18" cy="18" r="15.9155" stroke-dasharray="' + pct + ' 100" transform="rotate(-90 18 18)"/>';
      var ancien = n.parentNode.querySelector(".anneau");
      if (ancien) ancien.replaceWith(svg); else n.parentNode.insertBefore(svg, n);
    });
  }
  rendreAccueil();
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) { IT.renderProgress(); rendreAccueil(); }
  });
})();
