/* Parcours complet « de A à Z » (parcours.html) : toutes les unités dans l'ordre, chaque étape débloque la suivante.
   Étapes d'une unité : les chapitres de chaque cours (apprendre), le contrôle de chaque cours, la révision d'unité,
   l'examen d'unité (80 %). Les séances se jouent dans modules/pratique.html (assets/cours.js) et reviennent ici.
   Répétition espacée : un chapitre acquis revient « à réviser » après 1, 3 puis 7 jours selon son niveau.
   État : it.pratique (chap, vu, controle, unites, xp, jours), partagé avec la pratique et les parcours par cours.
   La date du jour peut être forcée pour tester : parcours.html?date=2026-12-05 */
(function () {
  "use strict";
  var IT = window.IT, AZ = window.IT_AZ, C = window.IT_COURS || [];
  var box = document.querySelector("[data-parcours-az]");
  if (!IT || !AZ || !box) return;
  var el = IT.el, SEUIL = 0.8, INTERVALLE = [0, 1, 3, 7];

  // État, date et série : module commun (assets/jeu-effets.js).
  var J = window.IT_JEUX, E = J.etat, auj = E.auj, suffixe = E.params.date ? "&date=" + E.params.date : "", lire = E.lire;
  function jours(a, b) { return Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5); }
  function cours(id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return C[i]; return null; }
  function court(t) { return String(t).split(" : ")[0]; }
  var P = "modules/pratique.html?";

  /* ---------- La suite des étapes ---------- */
  function etapes(st) {
    var out = [];
    AZ.unites.forEach(function (u, iu) {
      var saute = !!(st.unites[u.id] || {}).saute;
      u.cours.forEach(function (cid) {
        var c = cours(cid); if (!c) return;
        c.chapitres.forEach(function (ch) {
          var k = c.id + "#" + ch.id, n = st.chap[k] || 0;
          out.push({ u: u, iu: iu, c: c, genre: "chapitre", id: "etape-" + c.id + "-" + ch.id, titre: ch.titre, niveau: n,
            fait: n > 0 || saute, href: P + "c=" + c.id + "&ch=" + ch.id + "&az=1" + suffixe, ch: ch, k: k });
        });
        var sc = st.controle[c.id];
        out.push({ u: u, iu: iu, c: c, genre: "controle", id: "etape-" + c.id + "-controle", titre: "Contrôle : " + court(c.titre),
          fait: (sc != null && sc >= SEUIL) || saute, score: sc, href: P + "c=" + c.id + "&ch=controle&az=1" + suffixe });
      });
      var su = st.unites[u.id] || {};
      out.push({ u: u, iu: iu, genre: "revision", id: "etape-" + u.id + "-revision", titre: "Révision d’unité", fait: !!su.revision || saute, href: P + "u=" + u.id + "&ch=revision" + suffixe });
      out.push({ u: u, iu: iu, genre: "examen", id: "etape-" + u.id + "-examen", titre: "Examen d’unité", fait: su.examen >= SEUIL || !!su.saute, score: su.examen, href: P + "u=" + u.id + "&ch=examen" + suffixe });
    });
    var ouvert = true;
    out.forEach(function (e) { e.ouvert = ouvert || e.fait; if (!e.fait) ouvert = false; });
    return out;
  }
  function aReviser(st) {
    // Chapitres acquis dont la dernière réussite date d'au moins 1, 3 ou 7 jours selon le niveau (niveau 3 : 7 jours).
    var liste = [];
    C.forEach(function (c) { c.chapitres.forEach(function (ch) {
      var k = c.id + "#" + ch.id, n = st.chap[k] || 0, vu = st.vu[k];
      if (!n || !vu) return;
      var ecart = jours(vu, auj), attendu = INTERVALLE[Math.min(n, 3)];
      if (ecart >= attendu) liste.push({ c: c, ch: ch, n: n, retard: ecart - attendu });
    }); });
    return liste.sort(function (a, b) { return b.retard - a.retard; });
  }
  var serie = E.serie;

  function raccourci(href, texte) {
    return el("a", { "class": "btn ghost", href: href }, texte);
  }

  function detail(texte) {
    var d = el("details", { "class": "az-detail" });
    d.appendChild(el("summary", null, texte));
    return d;
  }

  function listeEtapes(EU) {
    var liste = el("ol", { "class": "az-liens-liste" });
    EU.forEach(function (e) {
      var ligne = el("li");
      if (e.ouvert) ligne.appendChild(el("a", { href: e.href }, e.titre));
      else ligne.appendChild(el("span", null, e.titre));
      ligne.appendChild(document.createTextNode(" · " + (e.fait ? "Terminée" : e.ouvert ? "Disponible" : "Verrouillée")));
      liste.appendChild(ligne);
    });
    return liste;
  }

  function hrefEpreuve(e, origine) {
    return e.type === "permanence" ? "stage/permanence.html?cas=" + e.cas +
      (origine ? "&depuis=" + encodeURIComponent(origine) : "") + "#dossier" : e.href;
  }

  function cataloguePratique() {
    var liste = [];
    AZ.unites.forEach(function (u) {
      u.epreuves.forEach(function (e) { liste.push({ e: e, unite: u.titre, id: u.id }); });
    });
    AZ.final.epreuves.forEach(function (e) { liste.push({ e: e, unite: "Répétition générale", id: "final" }); });
    var bloc = detail("Trouver une épreuve pratique (" + liste.length + ")");
    bloc.classList.add("az-navigation-secondaire");
    var filtre = el("select", { id: "az-type-pratique", "class": "btn ghost" });
    var categories = [
      ["toutes", "Toutes les épreuves"], ["appels", "Appels simulés"], ["tickets", "Tickets à qualifier"],
      ["atelier", "Atelier hardware"], ["autres", "Autres exercices guidés"]
    ];
    categories.forEach(function (c) { filtre.appendChild(el("option", { value: c[0] }, c[1])); });
    var controles = el("p", { "class": "pratique-mod-actions" });
    controles.appendChild(el("label", { "for": "az-type-pratique" }, "Type d’épreuve"));
    controles.appendChild(filtre);
    bloc.appendChild(controles);
    bloc.appendChild(el("p", { "class": "pratique-aide" }, "Tu peux faire ces exercices sans ouvrir les unités correspondantes."));
    var resultat = el("p", { "class": "pratique-aide", role: "status" });
    var liens = el("ul", { "class": "az-liens-liste" });
    bloc.appendChild(resultat);
    bloc.appendChild(liens);
    function afficher() {
      liens.textContent = "";
      var n = 0;
      liste.forEach(function (item) {
        var e = item.e;
        var type = e.type === "permanence" || e.href === "stage/j10.html#appels" ? "appels" : e.type === "tickets" ? "tickets" :
          e.href && e.href.indexOf("atelier/") === 0 ? "atelier" : "autres";
        if (filtre.value !== "toutes" && filtre.value !== type) return;
        var li = el("li");
        li.appendChild(el("a", { href: hrefEpreuve(e, item.id) }, e.titre));
        li.appendChild(document.createTextNode(" · " + item.unite + (etatEpreuve(e) ? " · Terminée" : "")));
        liens.appendChild(li);
        n++;
      });
      resultat.textContent = n + (n === 1 ? " épreuve affichée" : " épreuves affichées");
    }
    filtre.addEventListener("change", afficher);
    afficher();
    return bloc;
  }

  /* ---------- Rendu ---------- */
  function rendre() {
    var st = lire(), E = etapes(st), prochaine = null;
    for (var i = 0; i < E.length; i++) if (!E[i].fait) { prochaine = E[i]; break; }
    var nbCh = E.filter(function (e) { return e.genre === "chapitre"; }), acquis = nbCh.filter(function (e) { return e.niveau > 0; }).length;
    function ok(u) { return window.IT_JEU_SUIVI.uniteValidee(st, u.id); }
    var unitesOk = AZ.unites.filter(ok).length;
    var fin = st.unites.final || {};
    box.textContent = "";
    var suiviJeu = window.IT_JEU_SUIVI.panneau(st, C, auj, false);
    if (suiviJeu) box.appendChild(suiviJeu);

    var tableau = el("div", { "class": "az-tableau" });
    var resume = el("section", { "class": "az-resume", "aria-labelledby": "az-resume-titre" });
    resume.appendChild(el("h2", { id: "az-resume-titre" }, "Ton avancement"));
    var stats = el("div", { "class": "pratique-stats az-stats" });
    [["Progression", Math.round(acquis / nbCh.length * 100) + " %"], ["Unités validées", unitesOk + " / " + AZ.unites.length], ["Série", serie(st) + (serie(st) > 1 ? " jours" : " jour")], ["Aujourd’hui", (st.jours[auj] || 0) + " XP"]].forEach(function (s) {
      var d = el("div", { "class": "pratique-stat" }); d.appendChild(el("span", { "class": "label" }, s[0])); d.appendChild(el("strong", null, s[1])); stats.appendChild(d);
    });
    resume.appendChild(stats);
    var j = el("div", { "class": "pratique-jauge", role: "progressbar", "aria-label": "Chapitres acquis sur tout le parcours", "aria-valuemin": "0", "aria-valuemax": String(nbCh.length), "aria-valuenow": String(acquis) });
    var r = el("span"); r.style.width = Math.round(acquis / nbCh.length * 100) + "%"; j.appendChild(r); resume.appendChild(j);
    resume.appendChild(el("p", { "class": "pratique-aide" }, acquis + (acquis > 1 ? " chapitres acquis" : " chapitre acquis") + " sur " + nbCh.length + " · " + AZ.unites.length + " unités · " + C.length + " cours."));

    // Prochaine étape et révisions du jour
    var next = el("section", { "class": "az-prochaine", id: "az-prochaine", "aria-labelledby": "az-prochaine-titre" });
    next.appendChild(el("h2", { id: "az-prochaine-titre" }, "Ta prochaine étape"));
    if (prochaine) {
      next.appendChild(el("p", { "class": "kicker" }, "Unité " + (prochaine.iu + 1) + " · " + prochaine.u.titre));
      next.appendChild(el("p", { "class": "az-prochaine-titre" }, prochaine.titre));
      var pn = el("p", { "class": "pratique-mod-actions" });
      pn.appendChild(el("a", { "class": "btn", href: prochaine.href }, prochaine.genre === "chapitre" ? "Apprendre ce chapitre" : prochaine.genre === "controle" ? "Passer le contrôle" : prochaine.genre === "revision" ? "Réviser l’unité" : "Passer l’examen d’unité"));
      pn.appendChild(el("a", { href: "#" + prochaine.id }, "Voir dans le parcours"));
      next.appendChild(pn);

      var pratique = prochaine.c || cours(prochaine.u.cours[0]);
      var dossier = el("a", { "class": "az-mission", href: P + "c=" + pratique.id + "&ch=mission" + suffixe });
      dossier.appendChild(IT.icon("ticket"));
      var nom = el("span");
      nom.appendChild(el("strong", null, "Jouer une mise en situation"));
      nom.appendChild(el("small", null, "Un dossier fictif · deux décisions à prendre"));
      dossier.appendChild(nom);
      dossier.appendChild(IT.icon("arrow"));
      next.appendChild(dossier);
    } else if (!(fin.examen >= SEUIL)) {
      next.appendChild(el("p", null, "Toutes les unités sont validées : il reste l’examen final."));
      next.appendChild(el("p", { "class": "pratique-mod-actions" })).appendChild(el("a", { "class": "btn", href: P + "u=final&ch=examen" + suffixe }, "Passer l’examen final"));
    } else next.appendChild(el("p", null, "Parcours terminé. Garde ta série avec les révisions du jour."));
    var dues = aReviser(st);
    if (dues.length) {
      next.appendChild(el("h3", null, "À réviser aujourd’hui (" + dues.length + ")"));
      var ul = el("ul", { "class": "az-revisions" });
      function ajouterRevision(liste, d) {
        var li = el("li");
        li.appendChild(el("a", { href: P + "c=" + d.c.id + "&ch=" + d.ch.id + "&az=1" + suffixe }, d.ch.titre));
        li.appendChild(document.createTextNode(" · " + court(d.c.titre) + " · niveau " + d.n + "/3"));
        liste.appendChild(li);
      }
      dues.slice(0, 5).forEach(function (d) { ajouterRevision(ul, d); });
      next.appendChild(ul);
      if (dues.length > 5) {
        var plus = detail(dues.length === 6 ? "Afficher la révision restante" : "Afficher les " + (dues.length - 5) + " révisions restantes");
        var autres = el("ul", { "class": "az-revisions" });
        dues.slice(5).forEach(function (d) { ajouterRevision(autres, d); });
        plus.appendChild(autres);
        next.appendChild(plus);
      }
      next.appendChild(el("p", { "class": "pratique-aide" }, "Un chapitre revient après 1, 3 puis 7 jours : réviser au bon moment fixe la mémoire."));
    }
    tableau.appendChild(next);
    tableau.appendChild(resume);
    box.appendChild(tableau);

    // Défis du jour (méta : docs/recherche-jeu.md)
    if (J.recompenses) {
      var defis = el("details", { "class": "az-defis" });
      defis.appendChild(el("summary", null, "Voir les défis du jour"));
      defis.appendChild(J.recompenses.panneauDefis(st));
      box.appendChild(defis);
    }

    // Sélecteur d'unités (pastilles) : saute à une unité
    var sel = el("nav", { id: "az-unites", "class": "az-unites-nav", "aria-label": "Unités du parcours" });
    var sommaire = detail("Afficher les unités par nom");
    sommaire.classList.add("az-navigation-secondaire");
    var listeUnites = el("ol", { "class": "az-liens-liste" });
    AZ.unites.forEach(function (u, iu) {
      var EU = E.filter(function (e) { return e.u === u; });
      var faits = EU.filter(function (e) { return e.fait; }).length;
      var v = ok(u), en = !v && EU[0].ouvert;
      var etat = v ? "validée" : en ? "disponible" : "verrouillée";
      var a = el("a", { href: "#unite-" + u.id, "class": "az-pastille" + (v ? " validee" : en ? " en-cours" : ""), "aria-label": "Unité " + (iu + 1) + " : " + u.titre + ", " + etat }, String(iu + 1));
      sel.appendChild(a);
      var li = el("li");
      li.appendChild(el("a", { href: "#unite-" + u.id }, u.titre));
      li.appendChild(document.createTextNode(" · " + etat + " · " + faits + "/" + EU.length + " étapes"));
      listeUnites.appendChild(li);
    });
    sommaire.appendChild(listeUnites);
    box.appendChild(sel);
    box.appendChild(sommaire);
    box.appendChild(el("a", { "class": "az-dossiers", href: "stage/dossiers.html" }, "Rédiger un ticket sur pièces"));
    box.appendChild(cataloguePratique());

    // Les unités : la carte en chemin est dessinée pour l'unité en cours ; les autres la montrent sur demande.
    AZ.unites.forEach(function (u, iu) {
      var EU = E.filter(function (e) { return e.u === u; });
      var su = st.unites[u.id] || {}, valide = ok(u), ouverte = EU[0].ouvert, enCours = ouverte && !valide;
      var faits = EU.filter(function (e) { return e.fait; }).length;
      var sec = el("section", { "class": "az-unite" + (valide ? " validee" : enCours ? " en-cours" : " fermee"), id: "unite-" + u.id, "aria-labelledby": "unite-" + u.id + "-titre" });
      var tete = el("header", { "class": "az-unite-tete" });
      tete.appendChild(el("p", { "class": "kicker" }, "Unité " + (iu + 1) + (valide ? " · validée" + (su.saute ? " d’avance" : "") : enCours ? " · en cours" : " · verrouillée")));
      tete.appendChild(el("h2", { id: "unite-" + u.id + "-titre" }, u.titre));
      tete.appendChild(el("p", null, u.but));
      var ju = el("div", { "class": "pratique-jauge", role: "progressbar", "aria-label": "Étapes faites dans l’unité", "aria-valuemin": "0", "aria-valuemax": String(EU.length), "aria-valuenow": String(faits) });
      var ru = el("span"); ru.style.width = Math.round(faits / EU.length * 100) + "%"; ju.appendChild(ru); tete.appendChild(ju);
      tete.appendChild(el("p", { "class": "pratique-aide" }, faits + " / " + EU.length + " étapes"));
      if (valide) tete.appendChild(el("span", { "class": "jeu-tampon", "aria-hidden": "true" }, "Validée"));
      sec.appendChild(tete);
      if (!ouverte) {
        var ps = el("p", { "class": "pratique-mod-actions" });
        ps.appendChild(el("a", { "class": "btn ghost", href: P + "u=" + u.id + "&ch=saut" + suffixe }, "Je connais déjà : test de positionnement"));
        sec.appendChild(ps);
        sec.appendChild(el("p", { "class": "pratique-aide" }, "Réussis le test à 80 % pour valider cette unité d’avance. Chaque unité a son propre test."));
        if (prochaine) {
          var blocage = el("p", { "class": "pratique-mod-actions" });
          blocage.appendChild(raccourci("#az-prochaine", "Reprendre la première étape manquante"));
          sec.appendChild(el("p", { "class": "pratique-aide" }, "Pour avancer dans l’ordre : " + prochaine.u.titre + " · " + prochaine.titre + "."));
          sec.appendChild(blocage);
        }
      }
      var compacte = detail("Voir les étapes en liste compacte");
      compacte.appendChild(listeEtapes(EU));
      sec.appendChild(compacte);
      if (enCours) sec.appendChild(chemin(EU, prochaine));
      else {
        var d = el("details", { "class": "az-detail" });
        d.appendChild(el("summary", null, "Voir le chemin de l’unité (" + EU.length + " étapes)"));
        var fait1 = false;
        d.addEventListener("toggle", function () { if (d.open && !fait1) { fait1 = true; d.appendChild(chemin(EU, prochaine)); } });
        sec.appendChild(d);
      }
      if (u.epreuves.length) sec.appendChild(epreuves(u.epreuves, u.id));
      box.appendChild(sec);
    });

    // Final
    var tousOk = AZ.unites.every(ok);
    var sf = el("section", { "class": "az-unite az-final" + (fin.examen >= SEUIL ? " validee" : tousOk ? " en-cours" : " fermee"), id: "unite-final" });
    sf.appendChild(el("p", { "class": "kicker" }, "Arrivée"));
    sf.appendChild(el("h2", null, AZ.final.titre));
    sf.appendChild(el("p", null, "22 questions sur les dix unités et la répétition générale. Il faut 80 % pour valider."));
    var pf = el("p", { "class": "pratique-mod-actions" });
    if (tousOk) pf.appendChild(el("a", { "class": "btn", href: P + "u=final&ch=examen" + suffixe }, fin.examen >= SEUIL ? "Repasser l’examen final" : "Passer l’examen final"));
    else {
      var restantes = AZ.unites.filter(function (u) { return !ok(u); });
      pf.appendChild(el("span", { "class": "pratique-aide" }, restantes.length === 1 ? "Il reste une unité à valider." : "Il reste " + restantes.length + " unités à valider."));
      pf.appendChild(raccourci("#unite-" + restantes[0].id, "Voir la première unité à valider"));
    }
    sf.appendChild(pf);
    sf.appendChild(epreuves(AZ.final.epreuves));
    if (fin.examen >= SEUIL) {
      var cert = el("div", { "class": "az-certificat", id: "certificat" });
      cert.appendChild(el("p", { "class": "kicker" }, "Certificat de parcours"));
      cert.appendChild(el("p", { "class": "az-cert-titre" }, "Parcours IT de A à Z : terminé"));
      cert.appendChild(el("p", null, AZ.unites.length + " unités validées, " + nbCh.length + " chapitres, examen final réussi à " + Math.round(fin.examen * 100) + " %" + (fin.fini ? ", le " + fin.fini.split("-").reverse().join("/") : "") + "."));
      cert.appendChild(el("span", { "class": "jeu-tampon grand", "aria-hidden": "true" }, "Diplômé"));
      var bp = el("button", { type: "button", "class": "btn ghost" }, "Imprimer le certificat");
      bp.addEventListener("click", function () { window.print(); });
      cert.appendChild(el("p")).appendChild(bp);
      sf.appendChild(cert);
    }
    box.appendChild(sf);
    if (J.recompenses) box.appendChild(J.recompenses.panneauBadges(st));
  }


  /* ---------- Carte en chemin sinueux (pastilles reliées), une unité ---------- */
  var ICONES = {
    chapitre: '<path d="M5 4.5h6.5v15H5zM12.5 4.5H19v15h-6.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    controle: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    revision: '<path d="M19 12a7 7 0 1 1-2-4.9M19 4v4h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    examen: '<path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    verrou: '<rect x="6" y="11" width="12" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 11V8a3 3 0 0 1 6 0v3" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    fait: '<path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  var DECALAGE = [0, 1, 2, 1, 0, -1, -2, -1], PAS = 118, LARGE = 300;
  function chemin(EU, prochaine) {
    var w = el("div", { "class": "az-carte" });
    var h = EU.length * PAS + 30, cx = function (i) { return LARGE / 2 + DECALAGE[i % 8] * 42; }, cy = function (i) { return i * PAS + 50; };
    var d = "", dFait = "";
    EU.forEach(function (e, i) {
      if (!i) return;
      var seg = "M" + cx(i - 1) + " " + cy(i - 1) + " C" + cx(i - 1) + " " + (cy(i - 1) + PAS / 2) + " " + cx(i) + " " + (cy(i) - PAS / 2) + " " + cx(i) + " " + cy(i) + " ";
      if (EU[i - 1].fait && e.fait) dFait += seg; else d += seg;
    });
    w.innerHTML = '<svg class="az-trace" viewBox="0 0 ' + LARGE + " " + h + '" width="100%" height="' + h + '" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="' + d + '" class="az-trace-reste"/><path d="' + dFait + '" class="az-trace-fait"/></svg>';
    var ol = el("ol", { "class": "jeu-chemin az-noeuds" });
    ol.style.height = h + "px";
    EU.forEach(function (e, i) {
      var etat = e.fait ? "acquis" : e.ouvert ? "ouvert" : "ferme", courant = prochaine === e;
      var li = el("li", { "class": "jeu-etape az-noeud " + etat + " az-" + e.genre + (courant ? " courant" : ""), id: e.id });
      li.style.left = cx(i) / LARGE * 100 + "%"; li.style.top = cy(i) + "px";
      var nom = (e.genre === "chapitre" ? "Chapitre : " : "") + e.titre;
      var etatTxt = e.fait ? (e.genre === "chapitre" ? "acquis, niveau " + Math.max(1, e.niveau) + " sur 3" : e.score != null ? "fait, " + Math.round(e.score * 100) + " %" : "fait") : e.ouvert ? "à faire" : "verrouillé";
      var rond = e.ouvert ? el("a", { "class": "az-rond", href: e.href, "aria-label": nom + " (" + etatTxt + ")" }) : el("span", { "class": "az-rond", role: "img", "aria-label": nom + " (" + etatTxt + ")" });
      rond.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false">' + ICONES[e.fait ? "fait" : e.ouvert ? e.genre : "verrou"] + "</svg>";
      li.appendChild(rond);
      if (courant) li.appendChild(el("span", { "class": "az-bulle", "aria-hidden": "true" }, e.genre === "chapitre" ? "Commencer" : e.genre === "examen" ? "Examen" : "À toi"));
      var lab = el("span", { "class": "az-noeud-titre", "aria-hidden": "true" }, e.titre);
      li.appendChild(lab);
      if (e.genre === "chapitre" && e.fait) {
        var niv = el("span", { "class": "az-niveau", "aria-hidden": "true" });
        for (var k = 1; k <= 3; k++) niv.appendChild(el("span", { "class": k <= Math.max(1, e.niveau) ? "on" : "" }));
        li.appendChild(niv);
      }
      ol.appendChild(li);
    });
    w.appendChild(ol);
    return w;
  }

  function epreuves(liste, origine) {
    var w = el("div", { "class": "az-epreuves" });
    w.appendChild(el("h3", null, "Épreuves pratiques (conseillées)"));
    var ul = el("ul");
    liste.forEach(function (e) {
      var fait = etatEpreuve(e), li = el("li", { "class": fait ? "faite" : "" });
      li.appendChild(el("span", { "class": "az-coche", "aria-hidden": "true" }, fait ? "✓" : "○"));
      li.appendChild(el("a", { href: hrefEpreuve(e, origine) }, e.titre));
      if (fait) li.appendChild(el("span", { "class": "sr-only" }, " (faite)"));
      ul.appendChild(li);
    });
    w.appendChild(ul);
    return w;
  }
  function etatEpreuve(e) {
    try {
      if (e.type === "permanence") { var p = JSON.parse(IT.store.get("permanence." + e.cas) || "null"); return !!(p && Number.isInteger(p.action) && p.action >= 0); }
      if (e.type === "tickets") { var t = JSON.parse(IT.store.get("tickets") || "{}"); return e.ids.every(function (id) { return t[id] && t[id].justes === 4; }); }
      if (e.type === "unite") return IT.isDone(e.unit);
    } catch (x) { return false; }
    return false;
  }

  (function () { var st = lire(); if (E.appliquerJoker(st)) { E.ecrire(st); if (J.fx) J.fx.toast("Joker de série utilisé", "Ta série est sauvée pour hier."); } })();
  rendre();
})();
