/* Jeu : état commun et effets (pratique express, parcours par cours, parcours de A à Z).
   Choix argumentés dans docs/recherche-jeu.md : retour immédiat et lisible, effets brefs et dosés selon l'importance,
   son synthétisé (Web Audio, aucun fichier) COUPÉ PAR DÉFAUT (usage au bureau) et retenu dans it.son,
   aucune animation si prefers-reduced-motion, jamais de changement d'état à la fin d'une animation.
   État : it.pratique (forme inchangée ; ajouts : gels, jokers, defis, badges, stats). */
(function () {
  "use strict";
  var IT = window.IT;
  if (!IT) return;
  var el = IT.el, store = IT.store;

  /* ---------- Date locale (forçable par ?date=) et état ---------- */
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  var params = {};
  (location.search || "").replace(/^\?/, "").split("&").forEach(function (p) { if (p) { var kv = p.split("="); params[kv[0]] = decodeURIComponent(kv[1] || ""); } });
  var auj = /^\d{4}-\d{2}-\d{2}$/.test(params.date || "") ? params.date : iso(new Date());
  function decale(d, n) { var x = new Date(d + "T12:00:00"); x.setDate(x.getDate() + n); return iso(x); }
  function veille(d) { return decale(d, -1); }
  function lire() {
    var st = null;
    try { st = JSON.parse(store.get("pratique") || "null"); } catch (e) { st = null; }
    if (!st || typeof st !== "object") st = {};
    st.xp = +st.xp || 0;
    ["jours", "mods", "erreurs", "chap", "vu", "controle", "erreursCours", "unites", "gels", "defis", "badges", "stats", "tirages", "seances"].forEach(function (k) { if (!st[k] || typeof st[k] !== "object") st[k] = {}; });
    if (Array.isArray(st.tirages)) st.tirages = {};
    if (Array.isArray(st.seances)) st.seances = {};
    st.jokers = +st.jokers || 0;
    return st;
  }
  function ecrire(st) { return store.set("pratique", JSON.stringify(st)); }
  function actif(st, d) { return st.jours[d] > 0 || !!st.gels[d]; }
  function serie(st) { var d = st.jours[auj] > 0 ? auj : veille(auj), n = 0; while (actif(st, d)) { n++; d = veille(d); } return n; }
  // Joker de série : protège automatiquement un jour manqué (hier), si la série tenait avant-hier.
  function appliquerJoker(st) {
    var h = veille(auj), ah = veille(h);
    if (st.jokers > 0 && !actif(st, h) && actif(st, ah)) { st.gels[h] = true; st.jokers--; return true; }
    return false;
  }

  /* ---------- Préférences : mouvement et son ---------- */
  function mouvement() { return !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function sonActif() { return store.get("son") === "1"; }
  var ctx = null;
  function son(type) {
    if (!sonActif()) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      var notes = { juste: [[880, 0, 0.09], [1318, 0.08, 0.14]], faux: [[233, 0, 0.12], [175, 0.1, 0.2]], fin: [[523, 0, 0.12], [659, 0.1, 0.12], [784, 0.2, 0.12], [1047, 0.3, 0.3]], combo: [[988, 0, 0.07], [1319, 0.06, 0.07], [1760, 0.12, 0.12]], clic: [[660, 0, 0.03]], coffre: [[392, 0, 0.1], [523, 0.09, 0.1], [784, 0.18, 0.1], [1047, 0.27, 0.25]] }[type] || [];
      var t0 = ctx.currentTime;
      notes.forEach(function (n) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type === "faux" ? "triangle" : "sine"; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t0 + n[1]); g.gain.exponentialRampToValueAtTime(0.08, t0 + n[1] + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[1] + n[2]);
        o.connect(g); g.connect(ctx.destination); o.start(t0 + n[1]); o.stop(t0 + n[1] + n[2] + 0.02);
      });
    } catch (e) { /* audio indisponible : sans son */ }
  }
  function vibrer(ms) { if (sonActif() && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) { /* ignoré */ } }
  // Bouton « Son » (persistant) ; renvoie le bouton à placer dans l'interface.
  function boutonSon() {
    var b = el("button", { type: "button", "class": "jeu-son", "aria-pressed": sonActif() ? "true" : "false" });
    function maj() { var on = sonActif(); b.setAttribute("aria-pressed", on ? "true" : "false"); b.textContent = on ? "Son activé" : "Son coupé"; b.setAttribute("aria-label", on ? "Couper le son et les vibrations" : "Activer le son et les vibrations"); }
    b.addEventListener("click", function () { store.set("son", sonActif() ? "0" : "1"); maj(); son("clic"); });
    maj();
    return b;
  }

  /* ---------- Effets visuels (Web Animations ; rien si mouvement réduit) ---------- */
  function anime(node, images, opts) { if (!mouvement() || !node || !node.animate) return null; try { return node.animate(images, opts); } catch (e) { return null; } }
  function secousse(node) { anime(node, [{ transform: "translateX(0)" }, { transform: "translateX(-8px)" }, { transform: "translateX(7px)" }, { transform: "translateX(-5px)" }, { transform: "translateX(3px)" }, { transform: "translateX(0)" }], { duration: 320, easing: "ease-out" }); }
  function pop(node) { anime(node, [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }], { duration: 260, easing: "ease-out" }); }
  function apparition(node) { anime(node, [{ transform: "translateY(24px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)" }); }
  // Tampon encré (idiome du site : RÉSOLU, ACQUIS) posé sur un élément.
  function tampon(parent, texte, classe) {
    var t = el("span", { "class": "fx-tampon" + (classe ? " " + classe : ""), "aria-hidden": "true" }, texte);
    parent.appendChild(t);
    anime(t, [{ transform: "rotate(-12deg) scale(2.2)", opacity: 0 }, { transform: "rotate(-12deg) scale(0.92)", opacity: 1, offset: 0.7 }, { transform: "rotate(-12deg) scale(1)", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.9,.3,1.2)" });
    return t;
  }
  function confettis(parent) {
    if (!mouvement() || !parent) return;
    var couches = el("div", { "class": "fx-confettis", "aria-hidden": "true" });
    parent.appendChild(couches);
    var couleurs = ["var(--accent)", "var(--green)", "var(--amber)", "var(--red)", "var(--ink-soft)"];
    for (var i = 0; i < 34; i++) {
      var c = el("span");
      c.style.background = couleurs[i % couleurs.length];
      couches.appendChild(c);
      var ang = Math.random() * Math.PI * 2, dist = 90 + Math.random() * 150, dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 60;
      anime(c, [{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: "translate(" + dx + "px," + (dy + 160) + "px) rotate(" + (Math.random() * 720 - 360) + "deg)", opacity: 0 }], { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.15,.6,.4,1)", fill: "forwards" });
    }
    setTimeout(function () { if (couches.parentNode) couches.parentNode.removeChild(couches); }, 1600);
  }
  function flotte(parent, texte) {
    if (!mouvement() || !parent) return;
    var f = el("span", { "class": "fx-flotte", "aria-hidden": "true" }, texte);
    parent.appendChild(f);
    anime(f, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-36px)", opacity: 0 }], { duration: 800, easing: "ease-out", fill: "forwards" });
    setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 900);
  }
  function compter(node, de, a, ms) {
    if (!mouvement() || !window.requestAnimationFrame) { node.textContent = a; return; }
    var t0 = null;
    function pas(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / ms); node.textContent = Math.round(de + (a - de) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(pas); }
    node.textContent = de; requestAnimationFrame(pas);
  }
  var zoneToasts = null;
  function toast(titre, texte) {
    if (!zoneToasts) { zoneToasts = el("div", { "class": "fx-toasts", role: "status", "aria-live": "polite" }); document.body.appendChild(zoneToasts); }
    var t = el("div", { "class": "fx-toast" });
    t.appendChild(el("strong", null, titre));
    if (texte) t.appendChild(el("span", null, texte));
    zoneToasts.appendChild(t);
    apparition(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 4200);
  }

  /* ---------- Récompenses : défis du jour, badges, coffres ---------- */
  var DEFIS = [
    { id: "xp", titre: "Gagner 30 XP", but: 30, val: function (d) { return d.xp || 0; } },
    { id: "seances", titre: "Terminer 2 séances", but: 2, val: function (d) { return d.seances || 0; } },
    { id: "combo", titre: "5 bonnes réponses d’affilée", but: 5, val: function (d) { return d.comboMax || 0; } },
    { id: "parfait", titre: "Une séance sans erreur", but: 1, val: function (d) { return d.parfaites || 0; } },
    { id: "revision", titre: "Réviser un chapitre déjà acquis", but: 1, val: function (d) { return d.revisions || 0; } },
    { id: "nouveau", titre: "Apprendre un nouveau chapitre", but: 1, val: function (d) { return d.nouveaux || 0; } }
  ];
  function defisDuJour() {
    // Trois défis, choisis selon la date (les mêmes toute la journée).
    var h = 0; for (var i = 0; i < auj.length; i++) h = (h * 31 + auj.charCodeAt(i)) | 0;
    var l = DEFIS.slice(), out = [];
    for (var k = 0; k < 3; k++) { h = (h * 1103515245 + 12345) | 0; out.push(l.splice(Math.abs(h) % l.length, 1)[0]); }
    return out;
  }
  function jour(st) { return st.defis[auj] = st.defis[auj] || {}; }
  var BADGES = [
    { id: "premier", titre: "Premier chapitre", texte: "Ton premier chapitre acquis.", ok: function (st) { return nbChap(st) >= 1; } },
    { id: "dix", titre: "Dix chapitres", texte: "Dix chapitres acquis.", ok: function (st) { return nbChap(st) >= 10; } },
    { id: "cinquante", titre: "Cinquante chapitres", texte: "La moitié du chemin approche.", ok: function (st) { return nbChap(st) >= 50; } },
    { id: "parfait", titre: "Sans faute", texte: "Une séance entière sans erreur.", ok: function (st) { return (st.stats.parfaites || 0) >= 1; } },
    { id: "combo10", titre: "Dix d’affilée", texte: "Dix bonnes réponses de suite.", ok: function (st) { return (st.stats.comboMax || 0) >= 10; } },
    { id: "serie3", titre: "Trois jours de suite", texte: "Une série de trois jours.", ok: function (st) { return serie(st) >= 3; } },
    { id: "serie7", titre: "Une semaine", texte: "Sept jours de suite.", ok: function (st) { return serie(st) >= 7; } },
    { id: "controle", titre: "Cours validé", texte: "Un contrôle de cours réussi.", ok: function (st) { return Object.keys(st.controle).some(function (k) { return st.controle[k] >= 0.8; }); } },
    { id: "unite", titre: "Unité validée", texte: "Une unité du parcours de A à Z.", ok: function (st) { return Object.keys(st.unites).some(function (k) { return st.unites[k].examen >= 0.8 && k !== "final"; }); } },
    { id: "xp500", titre: "500 XP", texte: "Cinq cents points d’expérience.", ok: function (st) { return st.xp >= 500; } },
    { id: "diplome", titre: "De A à Z", texte: "L’examen final du parcours.", ok: function (st) { return (st.unites.final || {}).examen >= 0.8; } }
  ];
  function nbChap(st) { return Object.keys(st.chap).filter(function (k) { return st.chap[k] > 0; }).length; }
  // Après chaque réponse : combo du moment et record.
  function reponse(st, juste, combo) {
    var d = jour(st);
    if (juste) { d.comboMax = Math.max(d.comboMax || 0, combo); st.stats.comboMax = Math.max(st.stats.comboMax || 0, combo); }
  }
  // Après une séance : compteurs du jour, joker si les trois défis sont faits, nouveaux badges (renvoyés pour les annoncer).
  function seance(st, info) {
    var d = jour(st), avant = defisDuJour().filter(function (x) { return x.val(d) >= x.but; }).length;
    d.xp = (d.xp || 0) + (info.gain || 0);
    if (info.reussi) d.seances = (d.seances || 0) + 1;
    if (info.reussi && !info.erreurs) { d.parfaites = (d.parfaites || 0) + 1; st.stats.parfaites = (st.stats.parfaites || 0) + 1; }
    if (info.revision) d.revisions = (d.revisions || 0) + 1;
    if (info.nouveau) d.nouveaux = (d.nouveaux || 0) + 1;
    var apres = defisDuJour().filter(function (x) { return x.val(d) >= x.but; }).length;
    var joker = false;
    if (apres === 3 && avant < 3 && !d.joker) { d.joker = true; if (st.jokers < 2) { st.jokers++; joker = true; } }
    var nouveaux = BADGES.filter(function (b) { return !st.badges[b.id] && b.ok(st); });
    nouveaux.forEach(function (b) { st.badges[b.id] = auj; });
    return { badges: nouveaux, defisFaits: apres, defisAvant: avant, joker: joker };
  }
  function coffre() { return 2 + Math.floor(Math.random() * 9); } // bonus variable, petit : 2 à 10 XP

  // Panneau « défis du jour » (accueil du jeu et bilan).
  function panneauDefis(st) {
    var d = jour(st), w = el("section", { "class": "jeu-defis", "aria-labelledby": "jeu-defis-titre" });
    w.appendChild(el("h2", { id: "jeu-defis-titre" }, "Défis du jour"));
    var ul = el("ul");
    defisDuJour().forEach(function (x) {
      var v = Math.min(x.but, x.val(d)), fait = v >= x.but, li = el("li", { "class": fait ? "fait" : "" });
      li.appendChild(el("span", { "class": "jeu-defi-titre" }, (fait ? "✓ " : "") + x.titre));
      var j = el("span", { "class": "jeu-defi-jauge", role: "progressbar", "aria-label": x.titre, "aria-valuemin": "0", "aria-valuemax": String(x.but), "aria-valuenow": String(v) });
      var r = el("span"); r.style.width = Math.round(v / x.but * 100) + "%"; j.appendChild(r);
      li.appendChild(j);
      li.appendChild(el("span", { "class": "jeu-defi-val" }, v + " / " + x.but));
      ul.appendChild(li);
    });
    w.appendChild(ul);
    w.appendChild(el("p", { "class": "pratique-aide" }, "Les trois défis faits : un joker de série (" + st.jokers + " / 2), qui protège automatiquement un jour manqué."));
    return w;
  }
  function panneauBadges(st) {
    var w = el("section", { "class": "jeu-badges", "aria-labelledby": "jeu-badges-titre" });
    w.appendChild(el("h2", { id: "jeu-badges-titre" }, "Badges (" + Object.keys(st.badges).length + " / " + BADGES.length + ")"));
    var ul = el("ul");
    BADGES.forEach(function (b) {
      var a = !!st.badges[b.id], li = el("li", { "class": a ? "obtenu" : "" });
      li.appendChild(el("span", { "class": "jeu-badge-medaille", "aria-hidden": "true" }, a ? "★" : "?"));
      var t = el("span"); t.appendChild(el("strong", null, b.titre)); t.appendChild(el("span", null, a ? b.texte : "À débloquer")); li.appendChild(t);
      li.setAttribute("aria-label", b.titre + (a ? ", obtenu" : ", à débloquer"));
      ul.appendChild(li);
    });
    w.appendChild(ul);
    return w;
  }

  window.IT_JEUX = {
    etat: { auj: auj, params: params, iso: iso, veille: veille, decale: decale, lire: lire, ecrire: ecrire, serie: serie, appliquerJoker: appliquerJoker },
    fx: { mouvement: mouvement, son: son, sonActif: sonActif, boutonSon: boutonSon, vibrer: vibrer, secousse: secousse, pop: pop, apparition: apparition, tampon: tampon, confettis: confettis, flotte: flotte, compter: compter, toast: toast },
    recompenses: { reponse: reponse, seance: seance, coffre: coffre, defisDuJour: defisDuJour, panneauDefis: panneauDefis, panneauBadges: panneauBadges, BADGES: BADGES }
  };
})();
