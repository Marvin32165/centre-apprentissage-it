/* Pratique express (modules/pratique.html) : leçons courtes de 8 exercices par module.
   Matière : quiz des modules (assets/modules-quiz.js) et fiche mémo, tableaux et glossaire (assets/pratique-data.js, généré).
   Mécanique : retour immédiat avec la bonne réponse et l'explication, erreurs rejouées en fin de leçon, trois vies,
   points d'expérience, objectif du jour et série de jours. État dans it.pratique (aucune unité de progression, aucun it.quiz.*).
   La date du jour peut être forcée pour tester : pratique.html?date=2026-12-02 */
(function () {
  "use strict";
  var IT = window.IT, D = window.IT_PRATIQUE || [], Q = window.IT_QUIZZES || {}, M = window.IT_MODULES || { modules: [] };
  var box = document.querySelector("[data-pratique]");
  if (!IT || !box) return;
  var el = IT.el, store = IT.store;
  var OBJECTIF = 20, VIES = 3, NIVEAUX = 5, TAILLE = 8;

  /* ---------- Date locale (forçable) et état ---------- */
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  var params = {};
  (location.search || "").replace(/^\?/, "").split("&").forEach(function (p) { if (p) { var kv = p.split("="); params[kv[0]] = decodeURIComponent(kv[1] || ""); } });
  var auj = /^\d{4}-\d{2}-\d{2}$/.test(params.date || "") ? params.date : iso(new Date());
  function veille(d) { var x = new Date(d + "T12:00:00"); x.setDate(x.getDate() - 1); return iso(x); }
  function lire() {
    var st = null;
    try { st = JSON.parse(store.get("pratique") || "null"); } catch (e) { st = null; }
    if (!st || typeof st !== "object") st = {};
    st.xp = +st.xp || 0; st.jours = st.jours || {}; st.mods = st.mods || {}; st.erreurs = st.erreurs || {};
    return st;
  }
  function ecrire(st) { store.set("pratique", JSON.stringify(st)); }
  function serie(st) {
    var d = st.jours[auj] ? auj : veille(auj), n = 0;
    while (st.jours[d] > 0) { n++; d = veille(d); }
    return n;
  }
  function niveau(st, id) { return Math.min(NIVEAUX, (st.mods[id] && st.mods[id].lecons) || 0); }

  /* ---------- Outils ---------- */
  function melange(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function court(t) { return String(t).split(" : ")[0]; }
  function mod(id) { for (var i = 0; i < D.length; i++) if (D[i].id === id) return D[i]; return null; }
  // Texte avec `code` : rendu en nœuds (jamais d'innerHTML).
  function riche(node, s) {
    String(s).split("`").forEach(function (part, i) { if (!part) return; node.appendChild(i % 2 ? el("code", null, part) : document.createTextNode(part)); });
    return node;
  }
  function choisir(pool, n, sauf) { return melange(pool.filter(function (x) { return x !== sauf; })).slice(0, n); }

  /* ---------- Exercices d'un module ---------- */
  function exercices(m) {
    var lien = "../modules/" + m.id + ".html", out = { qcm: [], notion: [], trad: [], paires: [] };
    ((Q["module-" + m.id] || {}).questions || []).forEach(function (q) {
      out.qcm.push({ type: "choix", key: "q:" + m.id + ":" + hash(q.q), mod: m.id, consigne: "Question du module", enonce: q.q,
        options: q.options, rep: q.options[q.reponse], expl: q.explication || "", lien: lien + "#quiz" });
    });
    var termes = m.memo.map(function (x) { return x.terme; });
    if (termes.length >= 4) m.memo.forEach(function (x) {
      out.notion.push({ type: "choix", key: "m:" + m.id + ":" + x.k, mod: m.id, consigne: "Quelle notion de la fiche mémo correspond à cette description ?",
        enonce: x.def, options: [x.terme].concat(choisir(termes, 3, x.terme)), rep: x.terme, expl: x.terme + " : " + x.def, lien: lien + "#memo" });
    });
    var gl = m.glossaire, autres = [];
    D.forEach(function (o) { o.glossaire.forEach(function (g) { autres.push(g.fr); }); });
    gl.forEach(function (g) {
      var pool = gl.map(function (x) { return x.fr; }).filter(function (f) { return f !== g.fr; });
      var dist = melange(pool).slice(0, 3);
      if (dist.length < 3) dist = dist.concat(choisir(autres.filter(function (f) { return f !== g.fr && dist.indexOf(f) < 0; }), 3 - dist.length));
      out.trad.push({ type: "choix", key: "g:" + m.id + ":" + g.k, mod: m.id, consigne: "Comment dit-on ce terme en français ?", enonce: g.en,
        options: [g.fr].concat(dist), rep: g.fr, expl: g.en + " = " + g.fr + " : " + g.def, lien: "../stage/glossaire.html" });
    });
    m.tables.forEach(function (t) {
      out.paires.push({ type: "paires", key: "t:" + m.id + ":" + t.k, mod: m.id, consigne: "Associe chaque élément de gauche (" + t.entetes[0].toLowerCase() + ") à sa ligne de droite (" + t.entetes[1].toLowerCase() + ").",
        lignes: t.lignes, lien: lien + (t.ancre ? "#" + t.ancre : "") });
    });
    var courtes = m.memo.filter(function (x) { return x.def.length <= 110; });
    if (courtes.length >= 4) out.paires.push({ type: "paires", key: "p:" + m.id + ":memo", mod: m.id, consigne: "Associe chaque notion de la fiche mémo à sa description.",
      lignes: courtes.map(function (x) { return [x.terme, x.def]; }), lien: lien + "#memo" });
    if (gl.length >= 4) out.paires.push({ type: "paires", key: "p:" + m.id + ":glossaire", mod: m.id, consigne: "Associe chaque terme anglais à sa traduction.",
      lignes: gl.map(function (g) { return [g.en, g.fr]; }), lien: "../stage/glossaire.html" });
    return out;
  }
  function tous(m) { var e = exercices(m); return e.qcm.concat(e.notion, e.trad, e.paires); }
  function composer(m) {
    var e = exercices(m), q = melange(e.qcm), n = melange(e.notion), t = melange(e.trad), p = melange(e.paires);
    var liste = q.slice(0, 3).concat(n.slice(0, 2), t.slice(0, 1));
    var reste = melange(q.slice(3).concat(n.slice(2), t.slice(1)));
    while (liste.length < TAILLE - (p.length ? 1 : 0) && reste.length) liste.push(reste.shift());
    liste = melange(liste);
    if (p.length) liste.splice(Math.min(3, liste.length), 0, p[0]);
    return liste.slice(0, TAILLE);
  }
  function composerErreurs(st) {
    var cles = Object.keys(st.erreurs), liste = [];
    D.forEach(function (m) { tous(m).forEach(function (x) { if (cles.indexOf(x.key) >= 0) liste.push(x); }); });
    return melange(liste).slice(0, TAILLE);
  }

  /* ---------- Accueil de la pratique ---------- */
  function hub() {
    var st = lire(), xpJour = st.jours[auj] || 0;
    box.textContent = "";
    var stats = el("div", { "class": "pratique-stats" });
    [["Série", serie(st) + (serie(st) > 1 ? " jours" : " jour")], ["Aujourd’hui", xpJour + " / " + OBJECTIF + " XP"], ["Total", st.xp + " XP"]].forEach(function (s) {
      var d = el("div", { "class": "pratique-stat" });
      d.appendChild(el("span", { "class": "label" }, s[0])); d.appendChild(el("strong", null, s[1])); stats.appendChild(d);
    });
    box.appendChild(stats);
    var jauge = el("div", { "class": "pratique-jauge", role: "progressbar", "aria-label": "Objectif du jour", "aria-valuemin": "0", "aria-valuemax": String(OBJECTIF), "aria-valuenow": String(Math.min(xpJour, OBJECTIF)) });
    var rempli = el("span"); rempli.style.width = Math.min(100, Math.round(xpJour / OBJECTIF * 100)) + "%"; jauge.appendChild(rempli);
    box.appendChild(jauge);
    box.appendChild(el("p", { "class": "pratique-aide" }, xpJour >= OBJECTIF ? "Objectif du jour atteint. Une leçon de plus consolide ta série." : "Objectif du jour : " + OBJECTIF + " XP, soit environ deux leçons de 5 minutes."));
    var nbErr = composerErreurs(st).length;
    if (nbErr) {
      var pe = el("p");
      pe.appendChild(el("a", { "class": "btn", href: "?mode=erreurs" + (params.date ? "&date=" + params.date : "") }, "Rejouer mes erreurs (" + nbErr + ")"));
      box.appendChild(pe);
    }
    var ul = el("ul", { "class": "pratique-modules" });
    M.modules.forEach(function (mm) {
      var m = mod(mm.id); if (!m) return;
      var n = niveau(st, m.id), li = el("li", { id: "pratique-" + m.id });
      var tete = el("div", { "class": "pratique-mod-tete" });
      tete.appendChild(el("strong", null, court(mm.titre)));
      var pts = el("span", { "class": "pratique-niveau", "aria-label": n >= NIVEAUX ? "Maîtrisé" : "Niveau " + n + " sur " + NIVEAUX });
      for (var i = 1; i <= NIVEAUX; i++) pts.appendChild(el("span", { "class": i <= n ? "on" : "", "aria-hidden": "true" }));
      tete.appendChild(pts);
      li.appendChild(tete);
      var act = el("p", { "class": "pratique-mod-actions" });
      var jeu = window.IT_JEU && window.IT_JEU.cours(m.id);
      if (jeu) {
        var acq = jeu.chapitres.filter(function (ch) { return st.chap && st.chap[m.id + "#" + ch.id]; }).length;
        li.classList.add("avec-parcours");
        li.appendChild(el("p", { "class": "pratique-aide" }, "Parcours : " + acq + " / " + jeu.chapitres.length + " chapitres acquis" + (st.controle && st.controle[m.id] >= 0.8 ? " · module validé" : "")));
        act.appendChild(el("a", { "class": "btn", href: "?c=" + m.id + (params.date ? "&date=" + params.date : "") }, acq ? "Continuer le parcours" : "Commencer le parcours"));
        act.appendChild(el("a", { "class": "btn ghost", href: "?r=" + m.id + (params.date ? "&date=" + params.date : "") }, "Révision rapide"));
      } else act.appendChild(el("a", { "class": "btn" + (n ? " ghost" : ""), href: "?m=" + m.id + (params.date ? "&date=" + params.date : "") }, n >= NIVEAUX ? "Réviser" : "Leçon " + (n + 1)));
      act.appendChild(el("a", { href: "../modules/" + m.id + ".html" }, "Lire le module"));
      li.appendChild(act);
      ul.appendChild(li);
    });
    box.appendChild(ul);
    // Parcours des jours de la prépa (cours « prepa-jN » du jeu).
    var jeux = (window.IT_COURS || []).filter(function (c) { return c.id.indexOf("prepa-") === 0; });
    if (jeux.length) {
      box.appendChild(el("h2", { id: "prepa" }, "Prépa stage en chapitres"));
      var up = el("ul", { "class": "pratique-modules" });
      jeux.forEach(function (c) {
        var acq = c.chapitres.filter(function (ch) { return st.chap && st.chap[c.id + "#" + ch.id]; }).length;
        var li = el("li", { id: "pratique-" + c.id, "class": "avec-parcours" });
        li.appendChild(el("div", { "class": "pratique-mod-tete" }, null)).appendChild(el("strong", null, c.titre));
        li.appendChild(el("p", { "class": "pratique-aide" }, acq + " / " + c.chapitres.length + " chapitres acquis" + (st.controle && st.controle[c.id] >= 0.8 ? " · jour validé" : "")));
        var a = el("p", { "class": "pratique-mod-actions" });
        a.appendChild(el("a", { "class": "btn", href: "?c=" + c.id + (params.date ? "&date=" + params.date : "") }, acq ? "Continuer" : "Commencer"));
        a.appendChild(el("a", { href: "../" + c.page }, "Lire le jour"));
        li.appendChild(a); up.appendChild(li);
      });
      box.appendChild(up);
    }
  }

  /* ---------- Leçon ---------- */
  function lecon(items, id, titre) {
    var st = lire(), file = items.map(function (x) { return { x: x, rejoue: false }; }), total = items.length;
    var vies = VIES, justes = 0, erreurs = 0, faits = 0, retour = "pratique.html" + (params.date ? "?date=" + params.date : "");
    box.textContent = "";
    var tete = el("div", { "class": "pratique-tete" });
    tete.appendChild(el("a", { "class": "pratique-quitter", href: retour, "aria-label": "Quitter la leçon" }, "✕ Quitter"));
    var barre = el("div", { "class": "pratique-jauge", role: "progressbar", "aria-label": "Avancement de la leçon", "aria-valuemin": "0", "aria-valuemax": String(total), "aria-valuenow": "0" });
    var rempli = el("span"); barre.appendChild(rempli); tete.appendChild(barre);
    var vie = el("span", { "class": "pratique-vies" }); tete.appendChild(vie);
    box.appendChild(tete);
    box.appendChild(el("p", { "class": "kicker" }, titre));
    var zone = el("div", { "class": "pratique-zone" }); box.appendChild(zone);
    var fb = el("div", { "class": "pratique-retour", role: "status", "aria-live": "polite" }); box.appendChild(fb);
    function majTete() {
      rempli.style.width = Math.round(faits / total * 100) + "%"; barre.setAttribute("aria-valuenow", String(faits));
      vie.textContent = "♥ " + vies; vie.setAttribute("aria-label", vies + (vies > 1 ? " vies restantes" : " vie restante"));
    }
    function corriger(ok, cur, bonne) {
      var x = cur.x;
      if (ok) { if (!cur.rejoue) justes++; delete st.erreurs[x.key]; faits++; }
      else {
        erreurs++; vies--; st.erreurs[x.key] = 1;
        if (!cur.rejoue) file.push({ x: x, rejoue: true }); else faits++;
      }
      ecrire(st); majTete();
      fb.textContent = ""; fb.className = "pratique-retour " + (ok ? "ok" : "ko");
      fb.appendChild(el("p", { "class": "pratique-verdict" }, ok ? "✓ Correct" : "✗ Pas tout à fait" + (cur.rejoue ? "" : " : cet exercice reviendra en fin de leçon.")));
      if (!ok && bonne) fb.appendChild(riche(el("p"), "Bonne réponse : " + bonne));
      if (x.expl) fb.appendChild(riche(el("p", { "class": "pratique-expl" }), x.expl));
      var pl = el("p", { "class": "pratique-suite" });
      var b = el("button", { type: "button", "class": "btn" }, vies <= 0 ? "Voir le bilan" : "Continuer");
      b.addEventListener("click", function () { fb.textContent = ""; fb.className = "pratique-retour"; suivant(); });
      pl.appendChild(b);
      pl.appendChild(el("a", { href: x.lien }, "Revoir dans le cours"));
      fb.appendChild(pl);
      b.focus();
    }
    function choix(cur) {
      var x = cur.x, sel = null, opts = melange(x.options);
      zone.appendChild(el("p", { "class": "pratique-consigne" }, x.consigne));
      zone.appendChild(riche(el("p", { "class": "pratique-enonce" }), x.enonce));
      var g = el("div", { "class": "pratique-options", role: "group", "aria-label": "Réponses" });
      var verif = el("button", { type: "button", "class": "btn pratique-verifier", disabled: "" }, "Vérifier");
      var boutons = opts.map(function (o) {
        var b = riche(el("button", { type: "button", "class": "pratique-option", "aria-pressed": "false" }), o);
        b.addEventListener("click", function () {
          boutons.forEach(function (y) { y.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true"); sel = o; verif.removeAttribute("disabled");
        });
        g.appendChild(b); return b;
      });
      zone.appendChild(g);
      verif.addEventListener("click", function () {
        if (sel == null) return;
        var ok = sel === x.rep;
        boutons.forEach(function (b, i) {
          b.setAttribute("disabled", "");
          if (opts[i] === x.rep) b.classList.add("juste");
          else if (opts[i] === sel) b.classList.add("faux");
        });
        verif.remove();
        corriger(ok, cur, x.rep);
      });
      zone.appendChild(verif);
    }
    function paires(cur) {
      var x = cur.x, lignes = melange(x.lignes).slice(0, 4), fautes = 0, restantes = lignes.length, actif = null;
      zone.appendChild(el("p", { "class": "pratique-consigne" }, x.consigne));
      zone.appendChild(el("p", { "class": "pratique-aide" }, "Touche un élément à gauche, puis sa correspondance à droite."));
      var grille = el("div", { "class": "pratique-paires" });
      var cg = el("div", { role: "group", "aria-label": "Colonne de gauche" }), cd = el("div", { role: "group", "aria-label": "Colonne de droite" });
      var gauche = lignes.map(function (l, i) {
        var b = riche(el("button", { type: "button", "class": "pratique-option", "aria-pressed": "false" }), l[0]);
        b.addEventListener("click", function () { gauche.forEach(function (y) { y.setAttribute("aria-pressed", "false"); }); b.setAttribute("aria-pressed", "true"); actif = i; });
        cg.appendChild(b); return b;
      });
      melange(lignes.map(function (l, i) { return i; })).forEach(function (i) {
        var b = riche(el("button", { type: "button", "class": "pratique-option" }), lignes[i][1]);
        b.addEventListener("click", function () {
          if (actif == null) { fb.className = "pratique-retour"; fb.textContent = "Choisis d’abord un élément à gauche."; return; }
          if (actif === i) {
            [gauche[i], b].forEach(function (y) { y.setAttribute("disabled", ""); y.classList.add("juste"); y.setAttribute("aria-pressed", "false"); });
            b.setAttribute("aria-label", "Associé : " + lignes[i][0].replace(/`/g, "") + " — " + lignes[i][1].replace(/`/g, ""));
            actif = null; restantes--; fb.className = "pratique-retour"; fb.textContent = "✓ Paire trouvée.";
            if (!restantes) { fb.textContent = ""; cur.x = Object.assign({}, x, { expl: fautes ? fautes + (fautes > 1 ? " associations fausses" : " association fausse") + " avant de tout trouver." : "Toutes les paires du premier coup." }); corriger(fautes === 0, cur, null); }
          } else {
            fautes++; fb.className = "pratique-retour ko"; fb.textContent = "✗ Ce n’est pas la bonne paire, essaie encore.";
            b.classList.add("faux"); setTimeout(function () { b.classList.remove("faux"); }, 600);
          }
        });
        cd.appendChild(b);
      });
      grille.appendChild(cg); grille.appendChild(cd); zone.appendChild(grille);
    }
    function suivant() {
      zone.textContent = "";
      if (vies <= 0 || !file.length) return bilan();
      var cur = file.shift();
      if (cur.rejoue) zone.appendChild(el("p", { "class": "pratique-rejoue" }, "↺ Erreur à reprendre"));
      if (cur.x.type === "paires") paires(cur); else choix(cur);
      var premier = zone.querySelector("button"); if (premier) premier.focus();
    }
    function bilan() {
      zone.textContent = ""; fb.textContent = ""; fb.className = "pratique-retour";
      var reussi = vies > 0, gain = reussi ? 10 + justes + (erreurs ? 0 : 5) : justes;
      st = lire();
      st.xp += gain; st.jours[auj] = (st.jours[auj] || 0) + gain;
      if (reussi && id) { st.mods[id] = st.mods[id] || {}; st.mods[id].lecons = (st.mods[id].lecons || 0) + 1; }
      ecrire(st);
      var b = el("div", { "class": "pratique-bilan" });
      b.appendChild(el("h2", { id: "bilan", tabindex: "-1" }, reussi ? "Leçon terminée" : "Plus de vies"));
      b.appendChild(el("p", { "class": "pratique-gain" }, "+" + gain + " XP"));
      b.appendChild(el("p", null, justes + " bonne" + (justes > 1 ? "s" : "") + " réponse" + (justes > 1 ? "s" : "") + " du premier coup sur " + total + (erreurs ? " · " + erreurs + " erreur" + (erreurs > 1 ? "s" : "") : " · aucune erreur") + "."));
      b.appendChild(el("p", null, "Série : " + serie(st) + (serie(st) > 1 ? " jours" : " jour") + " · aujourd’hui : " + (st.jours[auj] || 0) + " / " + OBJECTIF + " XP."));
      if (!reussi) b.appendChild(el("p", null, "Relis la fiche mémo du module, puis recommence : les erreurs t’attendent dans « Rejouer mes erreurs »."));
      var act = el("p", { "class": "pratique-mod-actions" });
      var again = el("a", { "class": "btn", href: location.pathname.split("/").pop() + location.search }, reussi ? "Leçon suivante" : "Recommencer");
      act.appendChild(again);
      act.appendChild(el("a", { "class": "btn ghost", href: retour }, "Tous les modules"));
      if (id) act.appendChild(el("a", { href: "../modules/" + id + ".html#memo" }, "Fiche mémo"));
      b.appendChild(act);
      zone.appendChild(b);
      var h = b.querySelector("h2"); if (h) h.focus();
    }
    majTete(); suivant();
  }

  /* ---------- Aiguillage ---------- */
  // ?c=<cours> (ou ?m=<module> quand le module a un parcours) : parcours d'apprentissage (assets/cours.js).
  // ?r=<module> : révision rapide (leçon mélangée), aussi pour les modules sans parcours via ?m=.
  var page = box.closest(".pratique");
  var JEU = window.IT_JEU;
  var idCours = params.c || params.m;
  if (JEU && ((idCours && JEU.cours(idCours)) || params.u)) {
    if (page) page.classList.add("en-lecon");
    var c0 = JEU.cours(idCours); if (c0) document.title = court(c0.titre) + " — Parcours";
    if (JEU.lancer({ box: box, params: params, lire: lire, ecrire: ecrire, serie: serie, auj: auj, melange: melange })) return;
    if (page) page.classList.remove("en-lecon");
  }
  var m = params.r || params.m ? mod(params.r || params.m) : null;
  if (page && (m || params.mode === "erreurs")) page.classList.add("en-lecon");
  if (m) {
    var info = null; M.modules.forEach(function (x) { if (x.id === m.id) info = x; });
    var titre = "Pratique · " + court(info ? info.titre : m.titre) + " · leçon " + (Math.min(NIVEAUX, niveau(lire(), m.id)) + 1);
    document.title = court(info ? info.titre : m.titre) + " — Pratique express";
    lecon(composer(m), m.id, titre);
  } else if (params.mode === "erreurs") {
    var it = composerErreurs(lire());
    if (it.length) lecon(it, null, "Pratique · tes erreurs à reprendre"); else { if (page) page.classList.remove("en-lecon"); hub(); }
  } else hub();
})();
