/* État des séances de Jouer. Les liens sont reconstruits à partir d’identifiants vérifiés. */
(function () {
  "use strict";
  var IDENTIFIANT = /^[a-z0-9][a-z0-9_-]{0,80}$/;
  var DATE = /^\d{4}-\d{2}-\d{2}$/;
  var LIEN_COURS = /^\.\.\/(?:stage|modules)\/[a-z0-9-]+\.html#[a-z0-9-]+$/;
  var V = 1;

  function route(p) {
    var id = p.u || p.c || p.m;
    if (typeof id !== "string" || !IDENTIFIANT.test(id) || typeof p.ch !== "string" || !IDENTIFIANT.test(p.ch)) return null;
    return {
      cle: (p.u ? "u:" : "c:") + id + ":" + p.ch + (p.relire === "1" ? ":lire" : ""),
      params: { u: p.u ? id : undefined, c: p.u ? undefined : id, ch: p.ch, az: p.az === "1" ? "1" : undefined,
        relire: p.relire === "1" ? "1" : undefined, date: typeof p.date === "string" && DATE.test(p.date) ? p.date : undefined },
      href: "modules/pratique.html?" + (p.u ? "u=" : "c=") + id + "&ch=" + p.ch +
        (p.az === "1" ? "&az=1" : "") + (p.relire === "1" ? "&relire=1" : "") +
        (typeof p.date === "string" && DATE.test(p.date) ? "&date=" + p.date : "")
    };
  }

  function lienCours(lien) {
    return typeof lien === "string" && LIEN_COURS.test(lien) ? lien : "";
  }

  function textes(liste) {
    return Array.isArray(liste) && liste.every(function (t) { return typeof t === "string"; });
  }

  function texteFacultatif(t) {
    return t == null || typeof t === "string";
  }

  function validite(s) {
    if (!s || s.v !== V || typeof s.id !== "string" || typeof s.titre !== "string" || !s.params ||
        !Array.isArray(s.plan) || !s.plan.length || s.plan.length > 100 || !Array.isArray(s.file) ||
        s.file.length > s.plan.length || !Array.isArray(s.corrections) || s.corrections.length > s.plan.length ||
        !s.bilan || !Number.isInteger(s.tour) || s.tour < 0 || !Number.isFinite(s.date)) return false;
    var b = s.bilan;
    if (![b.vies, b.justes, b.erreurs, b.faits, b.combo, b.comboMax, b.bonusSerie, b.echecs].every(function (n) {
      return Number.isInteger(n) && n >= 0 && n <= 200;
    }) || b.faits > s.plan.length) return false;
    return s.plan.every(function (e) {
      if (!e || typeof e !== "object") return false;
      if (e.carte) return e.ch && typeof e.ch.titre === "string" && Array.isArray(e.carte.parts) && e.carte.parts.every(function (p) {
        return p && (p.genre === "tableau" ? textes(p.entetes) && Array.isArray(p.lignes) && p.lignes.every(textes) :
          p.genre === "liste" || p.genre === "etapes" ? textes(p.items) : typeof p.t === "string" && texteFacultatif(p.nature));
      });
      var q = e.q;
      if (!q || typeof q.k !== "string" || !/^[a-z0-9-]+#/.test(q.k) || typeof q.consigne !== "string" ||
          ![q.enonce, q.dossier, q.indice, q.expl].every(texteFacultatif)) return false;
      if (q.type === "paires") return Array.isArray(q.lignes) && q.lignes.length > 0 && q.lignes.every(function (l) { return textes(l) && l.length >= 2; });
      if (q.type === "ordre") return textes(q.items);
      if (q.type === "saisie") return typeof q.rep === "string";
      return q.type === "choix" && textes(q.options) && q.options.includes(q.rep);
    }) && s.file.every(function (e) {
      return e && Number.isInteger(e.i) && e.i >= 0 && e.i < s.plan.length && typeof e.rejoue === "boolean";
    }) && s.corrections.every(function (r) {
      return r && Number.isInteger(r.i) && r.i >= 0 && s.plan[r.i] && s.plan[r.i].q &&
        [r.reponse, r.attendue, r.explication].every(texteFacultatif);
    });
  }

  function liste(st) {
    return Object.entries(st.seances || {}).flatMap(function (e) {
      var s = e[1], r = s && s.params && route(s.params);
      if (!r || r.cle !== e[0] || !validite(s)) return [];
      var dossier = r.params.ch === "mission" && s.plan[0].q && s.plan[0].q.dossier;
      var restantes = s.file.filter(function (tour) { return !tour.rejoue; }).length;
      return [{ cle: r.cle, href: r.href, titre: dossier ? s.titre + " · " + dossier : s.titre,
        faits: s.plan.length - restantes, total: s.plan.length, date: s.date }];
    }).sort(function (a, b) { return b.date - a.date; });
  }

  function reprise(st, r) {
    var s = r && st.seances && st.seances[r.cle];
    var sr = s && s.params && route(s.params);
    return sr && sr.cle === r.cle && validite(s) ? s : null;
  }

  function erreurs(st, cours, date) {
    var lignes = [], total = 0, plusTard = 0;
    var cles = Object.keys(st.erreursCours || {});
    cours.concat([{ id: "final", titre: "Examen final" }]).forEach(function (c) {
      var n = cles.filter(function (k) {
        if (!k.startsWith(c.id + "#")) return false;
        if (disponible(st.erreursCours[k], date)) return true;
        if (st.erreursCours[k] && st.erreursCours[k].du > date) plusTard++;
        return false;
      }).length;
      if (n) {
        var href = "modules/pratique.html?" + (c.id === "final" ? "u=final" : "c=" + c.id) + "&ch=erreurs";
        lignes.push({ href: href, titre: c.titre, n: n });
        total += n;
      }
    });
    lignes.sort(function (a, b) { return b.n - a.n; });
    return { lignes: lignes, total: total, plusTard: plusTard };
  }

  function disponible(erreur, date) {
    return !!erreur && (!erreur.du || erreur.du <= date);
  }

  function panneau(st, cours, date, detail) {
    var el = window.IT.el, seances = liste(st), rappels = erreurs(st, cours, date);
    if (!detail && !seances.length && !rappels.total) return null;
    var box = el("section", { "class": "jeu-reprise", "aria-labelledby": "jeu-reprise-titre" });
    box.appendChild(el("h2", { id: "jeu-reprise-titre" }, detail ? "Suivi de Jouer" : "Reprendre ton entraînement"));
    if (detail) {
      var chapitres = cours.flatMap(function (c) { return c.chapitres.map(function (ch) { return c.id + "#" + ch.id; }); });
      var acquis = chapitres.filter(function (k) { return st.chap[k] > 0; }).length;
      var controles = cours.filter(function (c) { return st.controle[c.id] >= 0.8; }).length;
      box.appendChild(el("p", null, acquis + " / " + chapitres.length + " chapitres acquis · " + controles + " / " + cours.length + " contrôles réussis"));
    }
    function listeLiens(titre, lignes, complet) {
      box.appendChild(el("h3", null, titre));
      var ul = el("ul", { "class": "jeu-reprise-liste" });
      (detail ? lignes : lignes.slice(0, 3)).forEach(function (s) {
        var li = el("li");
        li.appendChild(el("a", { href: s.href }, s.titre));
        li.appendChild(el("span", null, complet(s)));
        ul.appendChild(li);
      });
      box.appendChild(ul);
    }
    if (seances.length) listeLiens("Séances en pause (" + seances.length + ")", seances, function (s) { return s.faits + " / " + s.total + " étapes"; });
    if (rappels.total) {
      var href = "modules/pratique.html?u=carnet&ch=erreurs";
      if (window.IT_JEUX.etat.params.date && DATE.test(date)) href += "&date=" + date;
      box.appendChild(el("a", { href: href, "class": "btn" }, "Réviser mes erreurs"));
      listeLiens("Erreurs à reprendre (" + rappels.total + ")", rappels.lignes, function (s) { return s.n + (s.n === 1 ? " erreur" : " erreurs"); });
    }
    if (detail && rappels.plusTard) {
      box.appendChild(el("p", null, rappels.plusTard === 1 ? "1 erreur déjà corrigée est prévue dans un prochain rappel." : rappels.plusTard + " erreurs déjà corrigées sont prévues dans de prochains rappels."));
    }
    if (detail) box.appendChild(el("a", { href: "parcours.html", "class": "btn ghost" }, "Ouvrir Jouer"));
    else if (seances.length > 3 || rappels.lignes.length > 3) box.appendChild(el("a", { href: "suivi.html#jeu-reprise-titre", "class": "btn ghost" }, "Voir tout le suivi de Jouer"));
    return box;
  }

  function uniteValidee(st, id) {
    var unite = st.unites[id];
    return !!unite && (unite.examen >= 0.8 || unite.saute === true);
  }

  window.IT_JEU_SUIVI = { V: V, route: route, reprise: reprise, liste: liste, lienCours: lienCours,
    panneau: panneau, disponible: disponible, uniteValidee: uniteValidee };
})();
