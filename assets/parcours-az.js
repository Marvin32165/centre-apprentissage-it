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

  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  var force = /[?&]date=(\d{4}-\d{2}-\d{2})/.exec(location.search);
  var auj = force ? force[1] : iso(new Date()), suffixe = force ? "&date=" + force[1] : "";
  function jours(a, b) { return Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5); }
  function veille(d) { var x = new Date(d + "T12:00:00"); x.setDate(x.getDate() - 1); return iso(x); }
  function lire() {
    var st = null;
    try { st = JSON.parse(IT.store.get("pratique") || "null"); } catch (e) { st = null; }
    st = st && typeof st === "object" ? st : {};
    ["chap", "vu", "controle", "unites", "jours"].forEach(function (k) { st[k] = st[k] || {}; });
    st.xp = +st.xp || 0;
    return st;
  }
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
  function serie(st) { var d = st.jours[auj] ? auj : veille(auj), n = 0; while (st.jours[d] > 0) { n++; d = veille(d); } return n; }

  /* ---------- Rendu ---------- */
  function rendre() {
    var st = lire(), E = etapes(st), prochaine = null;
    for (var i = 0; i < E.length; i++) if (!E[i].fait) { prochaine = E[i]; break; }
    var nbCh = E.filter(function (e) { return e.genre === "chapitre"; }), acquis = nbCh.filter(function (e) { return e.fait; }).length;
    function ok(u) { var x = st.unites[u.id] || {}; return x.examen >= SEUIL || !!x.saute; }
    var unitesOk = AZ.unites.filter(ok).length;
    var fin = st.unites.final || {};
    box.textContent = "";

    var stats = el("div", { "class": "pratique-stats az-stats" });
    [["Progression", Math.round(acquis / nbCh.length * 100) + " %"], ["Unités validées", unitesOk + " / " + AZ.unites.length], ["Série", serie(st) + (serie(st) > 1 ? " jours" : " jour")], ["Aujourd’hui", (st.jours[auj] || 0) + " XP"]].forEach(function (s) {
      var d = el("div", { "class": "pratique-stat" }); d.appendChild(el("span", { "class": "label" }, s[0])); d.appendChild(el("strong", null, s[1])); stats.appendChild(d);
    });
    box.appendChild(stats);
    var j = el("div", { "class": "pratique-jauge", role: "progressbar", "aria-label": "Chapitres acquis sur tout le parcours", "aria-valuemin": "0", "aria-valuemax": String(nbCh.length), "aria-valuenow": String(acquis) });
    var r = el("span"); r.style.width = Math.round(acquis / nbCh.length * 100) + "%"; j.appendChild(r); box.appendChild(j);
    box.appendChild(el("p", { "class": "pratique-aide" }, acquis + " chapitres acquis sur " + nbCh.length + " · " + AZ.unites.length + " unités · " + C.length + " cours."));

    // Prochaine étape et révisions du jour
    var next = el("section", { "class": "az-prochaine", "aria-labelledby": "az-prochaine-titre" });
    next.appendChild(el("h2", { id: "az-prochaine-titre" }, "Ta prochaine étape"));
    if (prochaine) {
      next.appendChild(el("p", { "class": "kicker" }, "Unité " + (prochaine.iu + 1) + " · " + prochaine.u.titre + (prochaine.c ? " · " + court(prochaine.c.titre) : "")));
      next.appendChild(el("p", { "class": "az-prochaine-titre" }, prochaine.titre));
      var pn = el("p", { "class": "pratique-mod-actions" });
      pn.appendChild(el("a", { "class": "btn", href: prochaine.href }, prochaine.genre === "chapitre" ? "Apprendre ce chapitre" : prochaine.genre === "controle" ? "Passer le contrôle" : prochaine.genre === "revision" ? "Réviser l’unité" : "Passer l’examen d’unité"));
      pn.appendChild(el("a", { href: "#" + prochaine.id }, "Voir dans le parcours"));
      next.appendChild(pn);
    } else if (!(fin.examen >= SEUIL)) {
      next.appendChild(el("p", null, "Toutes les unités sont validées : il reste l’examen final."));
      next.appendChild(el("p", { "class": "pratique-mod-actions" })).appendChild(el("a", { "class": "btn", href: P + "u=final&ch=examen" + suffixe }, "Passer l’examen final"));
    } else next.appendChild(el("p", null, "Parcours terminé. Garde ta série avec les révisions du jour."));
    var dues = aReviser(st);
    if (dues.length) {
      next.appendChild(el("h3", null, "À réviser aujourd’hui (" + dues.length + ")"));
      var ul = el("ul", { "class": "az-revisions" });
      dues.slice(0, 5).forEach(function (d) {
        var li = el("li");
        li.appendChild(el("a", { href: P + "c=" + d.c.id + "&ch=" + d.ch.id + "&az=1" + suffixe }, d.ch.titre));
        li.appendChild(document.createTextNode(" · " + court(d.c.titre) + " · niveau " + d.n + "/3"));
        ul.appendChild(li);
      });
      next.appendChild(ul);
      next.appendChild(el("p", { "class": "pratique-aide" }, "Un chapitre revient après 1, 3 puis 7 jours : réviser au bon moment fixe la mémoire."));
    }
    box.appendChild(next);

    // Les unités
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
      if (valide) tete.appendChild(el("span", { "class": "jeu-tampon", "aria-hidden": "true" }, "Validée"));
      sec.appendChild(tete);
      if (!ouverte) {
        var ps = el("p", { "class": "pratique-mod-actions" });
        ps.appendChild(el("a", { "class": "btn ghost", href: P + "u=" + u.id + "&ch=saut" + suffixe }, "Je connais déjà : test de positionnement"));
        sec.appendChild(ps);
        sec.appendChild(el("p", { "class": "pratique-aide" }, "Réussis l’examen de l’unité (80 %) pour l’ouvrir, ainsi que les unités précédentes."));
      }
      var d = el("details", { "class": "az-detail" });
      if (enCours) d.open = true;
      d.appendChild(el("summary", null, "Les " + EU.length + " étapes de l’unité (" + faits + " faites)"));
      var ol = el("ol", { "class": "jeu-chemin az-chemin" });
      var dernierCours = null;
      EU.forEach(function (e) {
        if (e.c && e.c !== dernierCours) { dernierCours = e.c; ol.appendChild(el("li", { "class": "az-cours" }, court(e.c.titre))); }
        var li = el("li", { "class": "jeu-etape" + (e.fait ? " acquis" : e.ouvert ? " ouvert" : " ferme") + " az-" + e.genre, id: e.id });
        var t = el("div", { "class": "jeu-ticket" });
        var h = el("header");
        h.appendChild(el("span", { "class": "cas-id" }, e.genre === "chapitre" ? "Chapitre" : e.genre === "controle" ? "Contrôle" : e.genre === "revision" ? "Révision" : "Examen"));
        h.appendChild(el("span", { "class": "jeu-etat" }, e.fait ? (e.genre === "chapitre" ? "Acquis · niveau " + Math.max(1, e.niveau) + "/3" : e.score != null ? Math.round(e.score * 100) + " %" : "Fait") : e.ouvert ? "À faire" : "Verrouillé"));
        t.appendChild(h);
        t.appendChild(el("p", { "class": "jeu-ch-titre" }, e.titre));
        if (e.ouvert) {
          var p = el("p", { "class": "pratique-mod-actions" });
          p.appendChild(el("a", { "class": "btn" + (e.fait ? " ghost" : ""), href: e.href }, e.fait ? (e.genre === "chapitre" ? "Réviser" : "Refaire") : e.genre === "chapitre" ? "Apprendre" : "Commencer"));
          t.appendChild(p);
        }
        li.appendChild(t); ol.appendChild(li);
      });
      d.appendChild(ol);
      if (u.epreuves.length) d.appendChild(epreuves(u.epreuves));
      sec.appendChild(d);
      box.appendChild(sec);
    });

    // Final
    var tousOk = AZ.unites.every(ok);
    var sf = el("section", { "class": "az-unite az-final" + (fin.examen >= SEUIL ? " validee" : tousOk ? " en-cours" : " fermee"), id: "unite-final" });
    sf.appendChild(el("p", { "class": "kicker" }, "Arrivée"));
    sf.appendChild(el("h2", null, AZ.final.titre));
    sf.appendChild(el("p", null, "Le quiz final de la prépa, sans aide (80 %), puis la répétition générale."));
    var pf = el("p", { "class": "pratique-mod-actions" });
    if (tousOk) pf.appendChild(el("a", { "class": "btn", href: P + "u=final&ch=examen" + suffixe }, fin.examen >= SEUIL ? "Repasser l’examen final" : "Passer l’examen final"));
    else pf.appendChild(el("span", { "class": "pratique-aide" }, "S’ouvre quand les " + AZ.unites.length + " unités sont validées."));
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
  }

  function epreuves(liste) {
    var w = el("div", { "class": "az-epreuves" });
    w.appendChild(el("h3", null, "Épreuves pratiques (conseillées)"));
    var ul = el("ul");
    liste.forEach(function (e) {
      var fait = etatEpreuve(e), li = el("li", { "class": fait ? "faite" : "" });
      li.appendChild(el("span", { "class": "az-coche", "aria-hidden": "true" }, fait ? "✓" : "○"));
      var href = e.type === "permanence" ? "stage/permanence.html?cas=" + e.cas + "#dossier" : e.href;
      li.appendChild(el("a", { href: href }, e.titre));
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

  rendre();
})();
