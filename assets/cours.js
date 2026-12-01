/* Parcours d'apprentissage (modules/pratique.html?c=<cours>, ou ?m=<module> quand le module a un parcours).
   Un cours = des chapitres (sections de la page). Premier passage d'un chapitre : « je montre » (cartes copiées de la page),
   puis les exercices qui portent sur la carte qu'on vient de lire. Passages suivants : révision (niveaux 1 à 3).
   Contrôle final : le quiz du module (au moins 80 %). Données : assets/cours-data.js (généré par outils/cours.mjs).
   État dans it.pratique (champs chap, controle, erreursCours), partagé avec la pratique express (xp, jours). */
(function () {
  "use strict";
  var C = window.IT_COURS || [];
  window.IT_JEU = { cours: function (id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return C[i]; return null; }, lancer: lancer };
  var NIV_MAX = 3, SEUIL = 0.8;

  function lancer(api) {
    var IT = window.IT, el = IT.el, box = api.box, params = api.params;
    // Unité du parcours A à Z (?u=<unité>&ch=revision|examen) : séance mêlant les cours de l'unité.
    var AZ = window.IT_AZ, unite = null;
    if (params.u && AZ) {
      AZ.unites.forEach(function (u) { if (u.id === params.u) unite = u; });
      if (!unite && params.u === "final") unite = { id: "final", titre: AZ.final.titre, cours: [AZ.unites[0].cours[0]], quiz: AZ.final.quiz, examen: 12 };
    }
    var cours = unite ? window.IT_JEU.cours(unite.cours[0]) : window.IT_JEU.cours(params.c || params.m);
    if (!cours) return false;
    var suffixe = params.date ? "&date=" + params.date : "";
    // Venu du parcours A à Z : on y revient (ancre de l'étape), au lieu de la carte du cours.
    var retourAZ = params.az === "1" || unite ? "../parcours.html" + (params.date ? "?date=" + params.date : "") + "#" + (unite ? "unite-" + unite.id : "etape-" + cours.id + "-" + (params.ch || "")) : null;
    var urlCours = retourAZ || "pratique.html?c=" + cours.id + suffixe;

    function etat() { var st = api.lire(); st.chap = st.chap || {}; st.controle = st.controle || {}; st.erreursCours = st.erreursCours || {}; st.vu = st.vu || {}; st.unites = st.unites || {}; return st; }
    function niv(st, ch) { return st.chap[cours.id + "#" + ch.id] || 0; }
    // Une unité validée d'avance (test de positionnement du parcours A à Z) ouvre tous les chapitres de ses cours.
    function saute(st) { return !!(AZ && AZ.unites.some(function (u) { return u.cours.indexOf(cours.id) >= 0 && (st.unites || {})[u.id] && st.unites[u.id].saute; })); }
    function ouvert(st, i) { return i === 0 || niv(st, cours.chapitres[i - 1]) > 0 || saute(st); }
    function quizOk(st) { return saute(st) || cours.chapitres.every(function (ch) { return niv(st, ch) > 0; }); }
    function riche(node, s) {
      // `code` et **gras** ; le reste en texte (jamais d'innerHTML).
      String(s).split("`").forEach(function (part, i) {
        if (!part) return;
        if (i % 2) { node.appendChild(el("code", null, part)); return; }
        part.split("**").forEach(function (q, j) { if (q) node.appendChild(j % 2 ? el("strong", null, q) : document.createTextNode(q)); });
      });
      return node;
    }
    function nu(s) { return String(s).replace(/\*\*/g, "").replace(/`/g, ""); }
    var melange = api.melange;

    /* ---------- Carte du parcours ---------- */
    function carte() {
      var st = etat();
      box.textContent = "";
      var faits = cours.chapitres.filter(function (ch) { return niv(st, ch) > 0; }).length;
      var tete = el("div", { "class": "jeu-tete" });
      tete.appendChild(el("p", { "class": "kicker" }, "Parcours d’apprentissage"));
      tete.appendChild(el("h2", { id: "parcours", "class": "jeu-titre" }, cours.titre));
      var j = el("div", { "class": "pratique-jauge", role: "progressbar", "aria-label": "Chapitres acquis", "aria-valuemin": "0", "aria-valuemax": String(cours.chapitres.length), "aria-valuenow": String(faits) });
      var r = el("span"); r.style.width = Math.round(faits / cours.chapitres.length * 100) + "%"; j.appendChild(r);
      tete.appendChild(j);
      tete.appendChild(el("p", { "class": "pratique-aide" }, faits + " chapitre" + (faits > 1 ? "s" : "") + " acquis sur " + cours.chapitres.length + ". Chaque chapitre te montre la notion, puis te la fait pratiquer tout de suite."));
      box.appendChild(tete);
      var ol = el("ol", { "class": "jeu-chemin" });
      cours.chapitres.forEach(function (ch, i) {
        var n = niv(st, ch), ok = ouvert(st, i);
        var li = el("li", { "class": "jeu-etape" + (n ? " acquis" : ok ? " ouvert" : " ferme"), id: "chapitre-" + ch.id });
        var t = el("div", { "class": "jeu-ticket" });
        var h = el("header");
        h.appendChild(el("span", { "class": "cas-id" }, "CH-" + (i < 9 ? "0" : "") + (i + 1)));
        h.appendChild(el("span", { "class": "jeu-etat" }, n ? "Acquis · niveau " + n + "/" + NIV_MAX : ok ? "À apprendre" : "Verrouillé"));
        t.appendChild(h);
        t.appendChild(el("p", { "class": "jeu-ch-titre" }, ch.titre));
        t.appendChild(el("p", { "class": "pratique-aide" }, ch.cartes.length + " carte" + (ch.cartes.length > 1 ? "s" : "") + " · " + ch.exercices.length + " exercice" + (ch.exercices.length > 1 ? "s" : "")));
        if (ok) {
          var p = el("p", { "class": "pratique-mod-actions" });
          p.appendChild(el("a", { "class": "btn" + (n ? " ghost" : ""), href: urlCours + "&ch=" + ch.id }, n ? (n >= NIV_MAX ? "Revoir" : "Réviser (niveau " + (n + 1) + ")") : "Apprendre"));
          if (n) p.appendChild(el("a", { href: urlCours + "&ch=" + ch.id + "&relire=1" }, "Relire les cartes"));
          t.appendChild(p);
        }
        if (n) t.appendChild(el("span", { "class": "jeu-tampon", "aria-hidden": "true" }, "Acquis"));
        li.appendChild(t); ol.appendChild(li);
      });
      var best = st.controle[cours.id];
      var lq = el("li", { "class": "jeu-etape controle" + (best != null && best >= SEUIL ? " acquis" : quizOk(st) ? " ouvert" : " ferme"), id: "chapitre-controle" });
      var tq = el("div", { "class": "jeu-ticket" });
      var hq = el("header"); hq.appendChild(el("span", { "class": "cas-id" }, "CONTRÔLE"));
      hq.appendChild(el("span", { "class": "jeu-etat" }, best != null ? "Meilleur score : " + Math.round(best * 100) + " %" : quizOk(st) ? "Ouvert" : "Après tous les chapitres"));
      tq.appendChild(hq);
      tq.appendChild(el("p", { "class": "jeu-ch-titre" }, "Contrôle du module : le quiz, sans aide (80 % pour valider)"));
      if (quizOk(st)) { var pq = el("p", { "class": "pratique-mod-actions" }); pq.appendChild(el("a", { "class": "btn", href: urlCours + "&ch=controle" }, best != null ? "Repasser le contrôle" : "Passer le contrôle")); tq.appendChild(pq); }
      if (best != null && best >= SEUIL) tq.appendChild(el("span", { "class": "jeu-tampon", "aria-hidden": "true" }, "Validé"));
      lq.appendChild(tq); ol.appendChild(lq);
      box.appendChild(ol);
      var bas = el("p", { "class": "pratique-mod-actions" });
      var nbErr = Object.keys(st.erreursCours).filter(function (k) { return k.indexOf(cours.id + "#") === 0 && trouver(k); }).length;
      if (nbErr) bas.appendChild(el("a", { "class": "btn", href: urlCours + "&ch=erreurs" }, "Rejouer mes erreurs (" + nbErr + ")"));
      if ((window.IT_PRATIQUE || []).some(function (x) { return x.id === cours.id; })) bas.appendChild(el("a", { "class": "btn ghost", href: "pratique.html?r=" + cours.id + suffixe }, "Révision rapide (mélange)"));
      bas.appendChild(el("a", { href: "../" + cours.page }, cours.id.indexOf("prepa-") === 0 ? "Lire le jour" : "Lire le module"));
      bas.appendChild(el("a", { href: "pratique.html" + (params.date ? "?date=" + params.date : "") }, "Tous les modules"));
      box.appendChild(bas);
    }
    function trouver(k) {
      for (var i = 0; i < cours.chapitres.length; i++) for (var j = 0; j < cours.chapitres[i].exercices.length; j++) if (cours.chapitres[i].exercices[j].k === k) return { ch: cours.chapitres[i], ex: cours.chapitres[i].exercices[j] };
      return null;
    }

    /* ---------- Exercices : chaque exercice du manifeste devient une ou plusieurs questions ---------- */
    function maj1(s) { s = String(s); return s.charAt(0).toUpperCase() + s.slice(1); }
    function questions(ex, ch, crs) {
      var lien = "../" + (crs || cours).page + "#" + ch.section;
      // Contexte de la carte (intertitre) : « Complète la phrase · Incident ».
      var carteEx = ch.cartes[ex.carte], intertitre = "";
      if (carteEx) carteEx.parts.forEach(function (p) { if (p.genre === "titre" && !intertitre) intertitre = nu(p.t); });
      function q(o) { o.k = ex.k; o.lien = lien; o.carte = ex.carte; return o; }
      if (ex.type === "notion") {
        var termes = ex.items.map(function (x) { return x[0]; });
        return melange(ex.items).slice(0, 2).map(function (it) {
          return q({ type: "choix", consigne: "Quelle notion correspond à cette description ?", enonce: maj1(it[1]), options: [it[0]].concat(melange(termes.filter(function (t) { return t !== it[0]; })).slice(0, 3)), rep: it[0], expl: "**" + nu(it[0]) + "** : " + it[1] });
        });
      }
      if (ex.type === "trou") {
        // Toutes les occurrences du terme (mot entier) sont masquées, pour ne pas donner la réponse plus loin dans la phrase.
        var motif = new RegExp("(^|[^\\p{L}\\d])" + ex.terme.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}\\d])", "gu");
        return [q({ type: "choix", consigne: "Complète la phrase" + (intertitre ? " · " + intertitre : " · " + ch.titre), enonce: ex.t.replace(motif, "$1_____"), options: [ex.terme].concat(ex.leurres), rep: ex.terme, expl: ex.t })];
      }
      if (ex.type === "ligne") {
        var col = ex.lignes.map(function (l) { return l[0]; });
        return melange(ex.lignes).slice(0, 2).map(function (l) {
          return q({ type: "choix", consigne: "Choisis la bonne réponse dans la colonne « " + nu(ex.entetes[0]) + " ».", enonce: l[1], options: [l[0]].concat(melange(col.filter(function (c) { return c !== l[0]; })).slice(0, 3)), rep: l[0], expl: "**" + nu(l[0]) + "** : " + l[1] });
        });
      }
      if (ex.type === "saisie") {
        return melange(ex.lignes).slice(0, 2).map(function (l) {
          return q({ type: "saisie", consigne: "Écris la réponse (" + nu(ex.entetes[0]).toLowerCase() + ").", enonce: l[1], rep: nu(l[0]), expl: "**" + nu(l[0]) + "** : " + l[1] });
        });
      }
      if (ex.type === "paires") return [q({ type: "paires", consigne: ex.consigne || "Associe chaque « " + nu(ex.entetes[0]).toLowerCase() + " » à « " + nu(ex.entetes[1]).toLowerCase() + " ».", lignes: melange(ex.lignes).slice(0, 4) })];
      if (ex.type === "ordre") return [q({ type: "ordre", consigne: "Remets les étapes dans l’ordre.", items: ex.items })];
      return [];
    }

    /* ---------- Rendu d'une carte « je montre » ---------- */
    // Listes et tableaux longs : affichés par paquets de 5 (« Afficher la suite »), pour garder des étapes courtes.
    function parPaquets(parent, items, faire) {
      var PAQ = 5, n = 0;
      function encore() { items.slice(n, n + PAQ).forEach(faire); n += PAQ; if (n >= items.length && plus.parentNode) plus.parentNode.removeChild(plus); else plus.textContent = "Afficher la suite (" + (items.length - n) + ")"; }
      var plus = el("button", { type: "button", "class": "btn ghost jeu-suite" });
      plus.addEventListener("click", function () { encore(); FX && FX.son("clic"); });
      encore();
      if (n < items.length) parent.appendChild(plus);
    }
    function rendreCarte(ch, c, zone) {
      var d = el("article", { "class": "jeu-carte" });
      d.appendChild(el("p", { "class": "kicker" }, "Je montre · " + ch.titre));
      c.parts.forEach(function (p) {
        if (p.genre === "texte") d.appendChild(riche(el("p"), p.t));
        else if (p.genre === "titre") d.appendChild(riche(el("h3"), p.t));
        else if (p.genre === "encadre") d.appendChild(riche(el("aside", { "class": "callout " + p.nature }), p.t));
        else if (p.genre === "liste" || p.genre === "etapes") {
          var l = el(p.genre === "liste" ? "ul" : "ol"); d.appendChild(l);
          parPaquets(d, p.items, function (x) { l.appendChild(riche(el("li"), x)); });
        } else if (p.genre === "tableau") {
          var w = el("div", { "class": "table-wrap" }), tb0 = el("table"), th = el("thead"), tr = el("tr");
          p.entetes.forEach(function (h) { tr.appendChild(riche(el("th"), h)); }); th.appendChild(tr); tb0.appendChild(th);
          var tb = el("tbody"); tb0.appendChild(tb); w.appendChild(tb0); d.appendChild(w);
          parPaquets(d, p.lignes, function (lg) { var r = el("tr"); lg.forEach(function (x) { r.appendChild(riche(el("td"), x)); }); tb.appendChild(r); });
        }
      });
      zone.appendChild(d);
      FX && FX.apparition(d);
      return d;
    }

    /* ---------- Une séance (apprentissage, révision, erreurs, contrôle) ---------- */
    var FX = window.IT_JEUX && window.IT_JEUX.fx, REC = window.IT_JEUX && window.IT_JEUX.recompenses;
    var BRAVO = ["Exact !", "Bien vu !", "Parfait !", "C’est ça !", "Bravo !", "Excellent !"], OUPS = ["Pas tout à fait", "Presque", "À revoir"];
    function auHasard(l) { return l[Math.floor(Math.random() * l.length)]; }
    var COEUR = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.6 4.5c2 0 3.4 1.1 4.2 2.4h2.4c.8-1.3 2.2-2.4 4.2-2.4 3.6 0 5.7 3.8 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>';
    function seance(etapes, opts) {
      // etapes : [{ carte }, { q }] ; opts : { titre, vies, fin(st, bilan), sansRejeu, sources, umons, nouveau, revision, coffre }
      var st = etat(), file = etapes.map(function (e) { return { e: e, rejoue: false }; });
      var nbQ = etapes.filter(function (e) { return e.q; }).length, vies = opts.vies, justes = 0, erreurs = 0, faits = 0, combo = 0, comboMax = 0, bonusSerie = 0;
      document.body.classList.add("jeu-focus");
      box.textContent = "";
      var tete = el("div", { "class": "pratique-tete jeu-tete-lecon" });
      var bq = el("button", { type: "button", "class": "pratique-quitter", "aria-label": "Quitter la séance" }, "✕");
      bq.addEventListener("click", function () {
        if (box.querySelector(".jeu-quitter")) return;
        var pq = el("div", { "class": "jeu-quitter", role: "alertdialog", "aria-label": "Quitter la séance ?" });
        pq.appendChild(el("p", null, "Quitter ? La séance en cours ne sera pas comptée."));
        var oui = el("a", { "class": "btn", href: urlCours }, "Quitter"), non = el("button", { type: "button", "class": "btn ghost" }, "Continuer la séance");
        non.addEventListener("click", function () { pq.parentNode.removeChild(pq); bq.focus(); });
        var pa = el("p", { "class": "pratique-mod-actions" }); pa.appendChild(oui); pa.appendChild(non); pq.appendChild(pa);
        tete.parentNode.insertBefore(pq, tete.nextSibling); non.focus();
      });
      tete.appendChild(bq);
      var barre = el("div", { "class": "pratique-jauge jeu-barre", role: "progressbar", "aria-label": "Avancement", "aria-valuemin": "0", "aria-valuemax": String(etapes.length), "aria-valuenow": "0" });
      var rempli = el("span"); barre.appendChild(rempli); tete.appendChild(barre);
      var comboEl = el("span", { "class": "jeu-combo", "aria-live": "polite" }); tete.appendChild(comboEl);
      var vie = el("span", { "class": "pratique-vies jeu-vies" }); if (vies < 99) tete.appendChild(vie);
      if (FX) tete.appendChild(FX.boutonSon());
      box.appendChild(tete);
      box.appendChild(el("p", { "class": "kicker" }, opts.titre));
      var zone = el("div", { "class": "pratique-zone" }); box.appendChild(zone);
      var fb = el("div", { "class": "pratique-retour jeu-verdict", role: "status", "aria-live": "polite" }); box.appendChild(fb);
      var question = null;
      function maj() {
        rempli.style.width = Math.round(faits / etapes.length * 100) + "%"; barre.setAttribute("aria-valuenow", String(faits));
        vie.innerHTML = COEUR; vie.appendChild(document.createTextNode(" " + vies)); vie.setAttribute("aria-label", vies + (vies > 1 ? " vies restantes" : " vie restante"));
        comboEl.textContent = combo >= 2 ? combo + " d’affilée" : "";
        comboEl.classList.toggle("chaud", combo >= 5);
      }
      function fermerVerdict() { fb.textContent = ""; fb.className = "pratique-retour jeu-verdict"; document.body.classList.remove("verdict-ouvert"); }
      function retour(ok, cur, bonne, expl, lien) {
        var x = cur.e.q;
        if (ok) { if (!cur.rejoue) { justes++; combo++; comboMax = Math.max(comboMax, combo); if (combo >= 5) bonusSerie++; } delete st.erreursCours[x.k]; faits++; }
        else {
          erreurs++; combo = 0; if (vies < 99) vies--; st.erreursCours[x.k] = 1;
          if (!cur.rejoue && !opts.sansRejeu) file.push({ e: cur.e, rejoue: true }); else faits++;
        }
        if (REC) REC.reponse(st, ok, combo);
        api.ecrire(st); maj();
        // Effets dosés : tampon et son pour une réponse, plus pour une série (docs/recherche-jeu.md).
        if (FX) {
          if (ok) {
            FX.son(combo === 3 || combo === 5 || combo === 10 ? "combo" : "juste");
            if (question) FX.tampon(question, "Juste");
            FX.flotte(barre, combo >= 5 ? "+2 XP" : "+1 XP");
            if (combo >= 2) FX.pop(comboEl);
          } else {
            FX.son("faux"); FX.vibrer(60);
            if (question) FX.secousse(question);
            if (vies < 99) FX.pop(vie);
          }
        }
        fb.textContent = ""; fb.className = "pratique-retour jeu-verdict " + (ok ? "ok" : "ko");
        document.body.classList.add("verdict-ouvert");
        var tv = el("p", { "class": "pratique-verdict" }, (ok ? "✓ " + auHasard(BRAVO) : "✗ " + auHasard(OUPS) + (cur.rejoue || opts.sansRejeu ? "" : " : cette question reviendra plus loin.")));
        fb.appendChild(tv);
        if (!ok && bonne) fb.appendChild(riche(el("p"), "Bonne réponse : " + bonne));
        if (expl) fb.appendChild(riche(el("p", { "class": "pratique-expl" }), expl));
        var pl = el("p", { "class": "pratique-suite" });
        var b = el("button", { type: "button", "class": "btn" }, vies <= 0 ? "Voir le bilan" : "Continuer");
        b.addEventListener("click", function () { fermerVerdict(); suivant(); });
        pl.appendChild(b);
        if (lien) pl.appendChild(el("a", { href: lien }, "Revoir dans le cours"));
        fb.appendChild(pl);
        if (FX) FX.apparition(fb);
        b.focus({ preventScroll: true });
      }
      function enQuestion(cur) {
        question = el("article", { "class": "jeu-question" });
        if (cur.rejoue) question.appendChild(el("p", { "class": "pratique-rejoue" }, "↺ Erreur à reprendre"));
        zone.appendChild(question);
        if (FX) FX.apparition(question);
        return question;
      }
      function choix(cur) {
        var x = cur.e.q, sel = null, opts2 = melange(x.options), q = enQuestion(cur);
        q.appendChild(el("p", { "class": "pratique-consigne" }, x.consigne));
        q.appendChild(riche(el("p", { "class": "pratique-enonce" }), x.enonce));
        var g = el("div", { "class": "pratique-options", role: "group", "aria-label": "Réponses", "data-k": x.k });
        var verif = el("button", { type: "button", "class": "btn pratique-verifier", disabled: "" }, "Vérifier");
        var bs = opts2.map(function (o, i) {
          var b = el("button", { type: "button", "class": "pratique-option", "aria-pressed": "false", "data-v": nu(o) });
          b.appendChild(el("span", { "class": "jeu-touche", "aria-hidden": "true" }, String(i + 1)));
          riche(b, o);
          b.addEventListener("click", function () { bs.forEach(function (y) { y.setAttribute("aria-pressed", "false"); }); b.setAttribute("aria-pressed", "true"); sel = o; verif.removeAttribute("disabled"); FX && FX.son("clic"); });
          g.appendChild(b); return b;
        });
        q.appendChild(g);
        verif.addEventListener("click", function () {
          if (sel == null) return;
          bs.forEach(function (b, i) { b.setAttribute("disabled", ""); if (opts2[i] === x.rep) b.classList.add("juste"); else if (opts2[i] === sel) b.classList.add("faux"); });
          verif.remove(); retour(sel === x.rep, cur, x.rep, x.expl, x.lien);
        });
        q.appendChild(verif);
      }
      function saisie(cur) {
        var x = cur.e.q, q = enQuestion(cur);
        q.appendChild(el("p", { "class": "pratique-consigne" }, x.consigne));
        q.appendChild(riche(el("p", { "class": "pratique-enonce" }), x.enonce));
        var f = el("form", { "class": "jeu-saisie", "data-k": x.k });
        var champ = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Ta réponse" });
        f.appendChild(champ);
        f.appendChild(el("button", { type: "submit", "class": "btn" }, "Vérifier"));
        var passe = el("button", { type: "button", "class": "btn ghost" }, "Je ne sais pas");
        f.appendChild(passe);
        q.appendChild(f);
        function norm(s) { return String(s).toLowerCase().replace(/\s+/g, " ").trim(); }
        function fin(ok) { champ.setAttribute("disabled", ""); Array.prototype.forEach.call(f.querySelectorAll("button"), function (b) { b.remove(); }); retour(ok, cur, x.rep, x.expl, x.lien); }
        f.addEventListener("submit", function (e) { e.preventDefault(); if (champ.value.trim()) fin(norm(champ.value) === norm(x.rep)); });
        passe.addEventListener("click", function () { fin(false); });
      }
      function paires(cur) {
        var x = cur.e.q, lignes = x.lignes, fautes = 0, reste = lignes.length, actif = null, q = enQuestion(cur);
        q.appendChild(el("p", { "class": "pratique-consigne" }, x.consigne));
        q.appendChild(el("p", { "class": "pratique-aide" }, "Touche un élément à gauche, puis sa correspondance à droite."));
        var gr = el("div", { "class": "pratique-paires", "data-k": x.k });
        var cg = el("div", { role: "group", "aria-label": "Colonne de gauche" }), cd = el("div", { role: "group", "aria-label": "Colonne de droite" });
        var gauche = lignes.map(function (l, i) {
          var b = riche(el("button", { type: "button", "class": "pratique-option", "aria-pressed": "false", "data-i": String(i) }), l[0]);
          b.addEventListener("click", function () { gauche.forEach(function (y) { y.setAttribute("aria-pressed", "false"); }); b.setAttribute("aria-pressed", "true"); actif = i; FX && FX.son("clic"); });
          cg.appendChild(b); return b;
        });
        melange(lignes.map(function (l, i) { return i; })).forEach(function (i) {
          var b = riche(el("button", { type: "button", "class": "pratique-option", "data-i": String(i) }), lignes[i][1]);
          b.addEventListener("click", function () {
            if (actif == null) { fb.className = "pratique-retour"; fb.textContent = "Choisis d’abord un élément à gauche."; return; }
            if (actif === i) {
              [gauche[i], b].forEach(function (y) { y.setAttribute("disabled", ""); y.classList.add("juste"); y.setAttribute("aria-pressed", "false"); if (FX) FX.pop(y); });
              actif = null; reste--; fb.className = "pratique-retour"; fb.textContent = "✓ Paire trouvée."; FX && FX.son("clic");
              var suivanteG = gauche.filter(function (y) { return !y.hasAttribute("disabled"); })[0]; if (suivanteG) suivanteG.focus({ preventScroll: true });
              if (!reste) { fb.textContent = ""; retour(fautes === 0, cur, null, fautes ? fautes + (fautes > 1 ? " associations fausses" : " association fausse") + " avant de tout trouver." : "Toutes les paires du premier coup.", x.lien); }
            } else { fautes++; fb.className = "pratique-retour ko"; fb.textContent = "✗ Ce n’est pas la bonne paire, essaie encore (l’exercice comptera comme une erreur)."; if (FX) { FX.secousse(b); FX.son("faux"); } }
          });
          cd.appendChild(b);
        });
        gr.appendChild(cg); gr.appendChild(cd); q.appendChild(gr);
      }
      function ordre(cur) {
        var x = cur.e.q, choisi = [], q = enQuestion(cur);
        q.appendChild(el("p", { "class": "pratique-consigne" }, x.consigne));
        q.appendChild(el("p", { "class": "pratique-aide" }, "Touche les étapes dans l’ordre ; touche une étape déjà placée pour la retirer."));
        var rep = el("ol", { "class": "jeu-ordre-rep", "aria-label": "Ton ordre" });
        var res = el("div", { "class": "pratique-options", role: "group", "aria-label": "Étapes à placer", "data-k": x.k });
        var verif = el("button", { type: "button", "class": "btn pratique-verifier", disabled: "" }, "Vérifier");
        function dessiner() {
          rep.textContent = ""; res.textContent = "";
          choisi.forEach(function (i, pos) {
            var li = el("li"), b = riche(el("button", { type: "button", "class": "pratique-option", "data-i": String(i) }), x.items[i]);
            b.addEventListener("click", function () { choisi.splice(pos, 1); dessiner(); });
            li.appendChild(b); rep.appendChild(li);
          });
          melangeOrdre.forEach(function (i) {
            if (choisi.indexOf(i) >= 0) return;
            var b = riche(el("button", { type: "button", "class": "pratique-option", "data-i": String(i) }), x.items[i]);
            b.addEventListener("click", function () { choisi.push(i); dessiner(); FX && FX.son("clic"); });
            res.appendChild(b);
          });
          if (choisi.length === x.items.length) verif.removeAttribute("disabled"); else verif.setAttribute("disabled", "");
        }
        var melangeOrdre = melange(x.items.map(function (s, i) { return i; }));
        q.appendChild(rep); q.appendChild(res); q.appendChild(verif);
        dessiner();
        verif.addEventListener("click", function () {
          var ok = choisi.every(function (i, pos) { return i === pos; });
          Array.prototype.forEach.call(q.querySelectorAll("button"), function (b) { b.setAttribute("disabled", ""); });
          verif.remove();
          retour(ok, cur, null, ok ? "" : "L’ordre attendu : " + x.items.map(function (s, i) { return (i + 1) + ". " + nu(s).split(" : ")[0]; }).join(" · "), x.lien);
        });
      }
      function suivant() {
        zone.textContent = ""; question = null;
        if (vies <= 0 || !file.length) return bilan();
        var cur = file.shift();
        if (cur.e.carte) {
          var d = rendreCarte(cur.e.ch, cur.e.carte, zone);
          var b = el("button", { type: "button", "class": "btn pratique-verifier" }, file.length && file[0].e.carte ? "J’ai lu, carte suivante" : "J’ai lu, je m’entraîne");
          b.addEventListener("click", function () { faits++; maj(); FX && FX.son("clic"); suivant(); });
          d.appendChild(b); b.focus({ preventScroll: true }); window.scrollTo(0, 0);
          return;
        }
        var t = cur.e.q.type;
        if (t === "paires") paires(cur); else if (t === "ordre") ordre(cur); else if (t === "saisie") saisie(cur); else choix(cur);
        window.scrollTo(0, 0);
        var champ = zone.querySelector("input"); if (champ) champ.focus({ preventScroll: true }); else if (question) { question.setAttribute("tabindex", "-1"); question.focus({ preventScroll: true }); }
      }
      // Raccourcis : 1 à 9 choisissent une réponse, Entrée vérifie ou continue (coupés pendant une saisie, sans / ni Ctrl+K).
      function touches(e) {
        if (!document.body.contains(box) || e.ctrlKey || e.metaKey || e.altKey) return;
        var cible = e.target, tag = cible && cible.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || (cible && cible.isContentEditable)) return;
        if (/^[1-9]$/.test(e.key)) {
          var o = zone.querySelectorAll(".pratique-options button[data-v]:not([disabled])")[+e.key - 1];
          if (o) { o.click(); o.focus({ preventScroll: true }); e.preventDefault(); }
        } else if (e.key === "Enter" && tag !== "A" && !(tag === "BUTTON" && !cible.classList.contains("pratique-option"))) {
          var c = fb.querySelector(".pratique-suite .btn") || zone.querySelector(".pratique-verifier:not([disabled])");
          if (c) { c.click(); e.preventDefault(); }
        }
      }
      document.addEventListener("keydown", touches);
      function bilan() {
        document.removeEventListener("keydown", touches);
        zone.textContent = ""; fermerVerdict(); rempli.style.width = "100%"; barre.setAttribute("aria-valuenow", String(etapes.length));
        var reussi = vies > 0;
        st = etat();
        var res = opts.fin(st, { reussi: reussi, justes: justes, erreurs: erreurs, nbQ: nbQ });
        var gain = res.gain + (reussi ? bonusSerie : 0);
        st.xp += gain; st.jours[api.auj] = (st.jours[api.auj] || 0) + gain;
        var rec = REC ? REC.seance(st, { gain: gain, reussi: reussi, erreurs: erreurs, nouveau: opts.nouveau && reussi, revision: opts.revision && reussi }) : null;
        api.ecrire(st);
        var b = el("div", { "class": "pratique-bilan jeu-bilan" + (reussi ? " reussi" : "") });
        b.appendChild(el("h2", { id: "bilan", tabindex: "-1" }, res.titre));
        if (res.tampon) { var tp = el("div", { "class": "jeu-bilan-tampon" }); b.appendChild(tp); if (FX) FX.tampon(tp, res.tampon, "grand"); else tp.appendChild(el("p", { "class": "jeu-tampon grand", "aria-hidden": "true" }, res.tampon)); }
        var g = el("p", { "class": "pratique-gain" }); g.appendChild(document.createTextNode("+")); var gv = el("span", null, String(gain)); g.appendChild(gv); g.appendChild(document.createTextNode(" XP")); b.appendChild(g);
        if (FX) FX.compter(gv, 0, gain, 700);
        var tuiles = el("div", { "class": "pratique-stats jeu-bilan-tuiles" });
        [["Précision", nbQ ? Math.round(justes / nbQ * 100) + " %" : "—"], ["Meilleure série", comboMax + " d’affilée"], ["Série de jours", api.serie(st) + (api.serie(st) > 1 ? " jours" : " jour")]].forEach(function (s) {
          var d = el("div", { "class": "pratique-stat" }); d.appendChild(el("span", { "class": "label" }, s[0])); d.appendChild(el("strong", null, s[1])); tuiles.appendChild(d);
        });
        b.appendChild(tuiles);
        b.appendChild(el("p", null, justes + " bonne" + (justes > 1 ? "s" : "") + " réponse" + (justes > 1 ? "s" : "") + " du premier coup sur " + nbQ + (erreurs ? " · " + erreurs + " erreur" + (erreurs > 1 ? "s" : "") : " · aucune erreur") + "."));
        var ligneJour = el("p", { "class": "pratique-aide" }, "Aujourd’hui : " + (st.jours[api.auj] || 0) + " XP" + (reussi && bonusSerie ? " · dont bonus de série : +" + bonusSerie + " XP" : ""));
        b.appendChild(ligneJour);
        if (nbQ) { var prc = justes / nbQ; b.appendChild(el("p", { "class": "jeu-chef" }, "Le chef de poste : « " + (!reussi ? "Pas grave. Relis les cartes, puis retente : ça va venir." : prc >= 0.9 ? "Prêt pour le standard !" : prc >= 0.7 ? "Solide. Un passage de plus et c’est acquis." : "Ça rentre. Refais ce chapitre demain pour l’ancrer.") + " »")); }
        if (res.texte) b.appendChild(el("p", null, res.texte));
        // Coffre : petite récompense variable, seulement après une séance réussie (jamais à la place de l'exercice).
        if (reussi && opts.coffre && REC) {
          var cf = el("div", { "class": "jeu-coffre" });
          var dessin = el("div", { "class": "jeu-coffre-dessin", "aria-hidden": "true" });
          dessin.innerHTML = '<svg viewBox="0 0 120 90" width="120" height="90"><rect class="corps" x="14" y="42" width="92" height="42" rx="6"/><rect class="bande" x="54" y="42" width="12" height="42"/><g class="couvercle"><path class="corps" d="M14 44v-14a16 16 0 0 1 16-16h60a16 16 0 0 1 16 16v14z"/><rect class="bande" x="54" y="14" width="12" height="30"/></g><rect class="serrure" x="54" y="46" width="12" height="12" rx="2"/></svg>';
          cf.appendChild(dessin);
          var bc = el("button", { type: "button", "class": "btn jeu-coffre-btn" }, "Ouvrir le coffre");
          bc.addEventListener("click", function () {
            var bonus = REC.coffre(), s2 = etat();
            s2.xp += bonus; s2.jours[api.auj] = (s2.jours[api.auj] || 0) + bonus; s2.defis[api.auj] = s2.defis[api.auj] || {}; s2.defis[api.auj].xp = (s2.defis[api.auj].xp || 0) + bonus;
            api.ecrire(s2);
            cf.classList.add("ouvert");
            bc.setAttribute("disabled", ""); bc.textContent = "Coffre ouvert : +" + bonus + " XP";
            var avant = +gv.textContent || gain; if (FX) FX.compter(gv, avant, avant + bonus, 600); else gv.textContent = avant + bonus;
            ligneJour.textContent = "Aujourd’hui : " + (s2.jours[api.auj] || 0) + " XP (coffre compris)";
            if (FX) { FX.son("coffre"); FX.pop(bc); FX.confettis(cf); }
          });
          cf.appendChild(bc);
          b.appendChild(cf);
        }
        if (rec) {
          var ul = el("ul", { "class": "jeu-recompenses" });
          rec.badges.forEach(function (x) { ul.appendChild(el("li", { "class": "rec-badge" }, "Nouveau badge : " + x.titre + " · " + x.texte)); });
          if (rec.defisFaits > rec.defisAvant) ul.appendChild(el("li", null, "Défi du jour réussi : " + rec.defisFaits + " / 3"));
          else ul.appendChild(el("li", null, "Défis du jour : " + rec.defisFaits + " / 3"));
          if (rec.joker) ul.appendChild(el("li", { "class": "rec-badge" }, "Joker de série gagné : il protégera un jour manqué"));
          b.appendChild(ul);
          if (FX) Array.prototype.forEach.call(ul.children, function (li, i) { setTimeout(function () { FX.apparition(li); }, 300 + i * 200); });
        }
        (opts.sources || []).forEach(function (s) { b.appendChild(riche(el("aside", { "class": "callout source" }), s)); });
        (opts.umons || []).forEach(function (s) { b.appendChild(riche(el("aside", { "class": "callout umons" }), s)); });
        var act = el("p", { "class": "pratique-mod-actions" });
        if (res.suite) act.appendChild(el("a", { "class": "btn", href: res.suite[1] }, res.suite[0]));
        act.appendChild(el("a", { "class": "btn" + (res.suite ? " ghost" : ""), href: urlCours }, "Retour au parcours"));
        b.appendChild(act);
        zone.appendChild(b);
        if (FX) { FX.son(reussi ? "fin" : "faux"); if (reussi) FX.confettis(b); }
        window.scrollTo(0, 0);
        var h = b.querySelector("h2"); if (h) h.focus({ preventScroll: true });
      }
      maj(); suivant();
    }

    /* ---------- Séances d'unité (parcours A à Z) ---------- */
    if (unite) {
      var crsU = unite.cours.map(function (id) { return window.IT_JEU.cours(id); }).filter(Boolean);
      if (params.ch === "revision") {
        // Révision d'unité : exercices tirés de tous les chapitres déjà acquis de l'unité, mélangés.
        var stR = etat(), poolR = [];
        crsU.forEach(function (c) { c.chapitres.forEach(function (chx) {
          if (!stR.chap[c.id + "#" + chx.id] && !(stR.unites[unite.id] || {}).saute) return;
          chx.exercices.forEach(function (ex) { questions(ex, chx, c).forEach(function (q) { poolR.push({ q: q }); }); });
        }); });
        seance(melange(poolR).slice(0, 12), { titre: "Révision d’unité · " + unite.titre, vies: 3, coffre: true, revision: true, fin: function (st, b) {
          st.unites[unite.id] = st.unites[unite.id] || {};
          if (b.reussi) { st.unites[unite.id].revision = api.auj; }
          return { titre: b.reussi ? "Révision d’unité réussie" : "Plus de vies", tampon: b.reussi ? "Révisé" : "", gain: b.reussi ? 15 + b.justes : b.justes,
            texte: b.reussi ? "Les notions de l’unité tiennent ensemble. Passe à l’examen d’unité." : "Reprends les chapitres où tu as hésité, puis recommence.",
            suite: b.reussi ? ["Étape suivante du parcours", retourAZ] : ["Recommencer la révision", location.pathname.split("/").pop() + location.search] };
        } });
        return true;
      }
      if (params.ch === "examen" || params.ch === "saut") {
        // Examen d'unité : questions des quiz de chaque cours de l'unité, réparties, sans aide. « saut » = test de positionnement.
        var listeQuiz = function (id, page, titre, pref) {
          var qz = (window.IT_QUIZZES || {})[id];
          return melange((qz ? qz.questions : []).map(function (x, i) { return { q: { type: "choix", k: pref + "#quiz:" + i, consigne: "Examen · " + titre, enonce: x.q, options: x.options, rep: x.options[x.reponse], expl: x.explication || "", lien: "../" + page + "#quiz" } }; }));
        };
        var parCours = unite.quiz ? [listeQuiz(unite.quiz, "stage/j10.html", "Examen final", "final")] : crsU.map(function (c) {
          var qz = (window.IT_QUIZZES || {})[c.quiz];
          return melange((qz ? qz.questions : []).map(function (x, i) { return { q: { type: "choix", k: c.id + "#quiz:" + i, consigne: "Examen · " + c.titre, enonce: x.q, options: x.options, rep: x.options[x.reponse], expl: x.explication || "", lien: "../" + c.page + "#quiz" } }; }));
        });
        var qsU = [], max = unite.examen || 12;
        for (var r = 0; qsU.length < max && r < 20; r++) parCours.forEach(function (l) { if (l[r] && qsU.length < max) qsU.push(l[r]); });
        var saut = params.ch === "saut";
        seance(melange(qsU), { titre: (saut ? "Test de positionnement · " : "Examen d’unité · ") + unite.titre, vies: 99, sansRejeu: true, coffre: true, fin: function (st, b) {
          var score = b.nbQ ? b.justes / b.nbQ : 0, ok = score >= SEUIL;
          var u = st.unites[unite.id] = st.unites[unite.id] || {};
          u.examen = Math.max(u.examen || 0, score);
          if (ok && unite.id === "final") u.fini = u.fini || api.auj;
          if (ok && saut) {
            // Le test de positionnement réussi ouvre l'unité et toutes celles d'avant (sans toucher aux niveaux des chapitres).
            for (var i = 0; i < AZ.unites.length; i++) { var x = st.unites[AZ.unites[i].id] = st.unites[AZ.unites[i].id] || {}; x.saute = true; if (AZ.unites[i].id === unite.id) break; }
          }
          return { titre: ok ? (saut ? "Unité validée d’avance" : "Unité validée") : "Pas encore validée", tampon: ok ? "Validé" : "", gain: ok ? 30 : 5,
            texte: "Score : " + Math.round(score * 100) + " % (80 % pour valider)." + (ok ? "" : " Reprends les chapitres de l’unité, puis repasse l’examen."),
            suite: ["Retour au parcours A à Z", retourAZ] };
        } });
        return true;
      }
      return false;
    }

    /* ---------- Aiguillage du cours ---------- */
    var ch = params.ch;
    var st0 = etat();
    if (!ch) { carte(); return true; }
    if (ch === "controle") {
      if (!quizOk(st0)) { carte(); return true; }
      var quiz = (window.IT_QUIZZES || {})[cours.quiz];
      var qs = quiz ? quiz.questions.map(function (x, i) { return { q: { type: "choix", k: cours.id + "#quiz:" + i, consigne: "Contrôle du module", enonce: x.q, options: x.options, rep: x.options[x.reponse], expl: x.explication || "", lien: "../" + cours.page + "#quiz" } }; }) : [];
      seance(melange(qs), { titre: "Contrôle · " + cours.titre, vies: 99, sansRejeu: true, coffre: true, fin: function (st, b) {
        var score = b.nbQ ? b.justes / b.nbQ : 0, ok = score >= SEUIL;
        st.controle[cours.id] = Math.max(st.controle[cours.id] || 0, score);
        return { titre: ok ? "Module validé" : "Pas encore validé", tampon: ok ? "Validé" : "", gain: ok ? 20 : 5,
          texte: ok ? "Tu as validé le contrôle avec " + Math.round(score * 100) + " %." : "Score : " + Math.round(score * 100) + " % (80 % pour valider). Révise les chapitres où tu as hésité, puis repasse le contrôle.",
          suite: ok ? (retourAZ ? ["Étape suivante du parcours", retourAZ] : null) : ["Repasser le contrôle", "pratique.html?c=" + cours.id + suffixe + (retourAZ ? "&az=1" : "") + "&ch=controle"] };
      } });
      return true;
    }
    if (ch === "erreurs") {
      var items = [];
      Object.keys(st0.erreursCours).forEach(function (k) { var t = trouver(k); if (t) questions(t.ex, t.ch).forEach(function (q) { items.push({ q: q }); }); });
      if (!items.length) { carte(); return true; }
      seance(melange(items).slice(0, 10), { titre: "Parcours · tes erreurs à reprendre", vies: 3, fin: function (st, b) {
        return { titre: b.reussi ? "Erreurs reprises" : "Plus de vies", gain: b.justes + (b.reussi ? 5 : 0) };
      } });
      return true;
    }
    var idx = -1;
    cours.chapitres.forEach(function (c, i) { if (c.id === ch) idx = i; });
    if (idx < 0 || !ouvert(st0, idx)) { carte(); return true; }
    var chap = cours.chapitres[idx], n0 = niv(st0, chap), relire = params.relire === "1";
    var etapes = [];
    if (!n0 || relire) {
      // Premier passage : chaque carte, puis les exercices qui portent sur elle.
      chap.cartes.forEach(function (c, i) {
        etapes.push({ carte: c, ch: chap });
        chap.exercices.forEach(function (ex) { if (ex.carte === i) questions(ex, chap).forEach(function (q) { etapes.push({ q: q }); }); });
      });
    } else {
      chap.exercices.forEach(function (ex) { questions(ex, chap).forEach(function (q) { etapes.push({ q: q }); }); });
      etapes = melange(etapes);
    }
    var suivantCh = cours.chapitres[idx + 1];
    seance(etapes, { titre: "Chapitre " + chap.n + " · " + chap.titre + (n0 && !relire ? " · révision" : ""), vies: n0 && !relire ? 3 : 5, nouveau: !n0, revision: !!n0 && !relire, coffre: true,
      sources: chap.source, umons: chap.umons, fin: function (st, b) {
        var cle = cours.id + "#" + chap.id, avant = st.chap[cle] || 0;
        if (b.reussi) { st.chap[cle] = Math.min(NIV_MAX, avant + 1); st.vu[cle] = api.auj; }
        var nv = st.chap[cle] || 0;
        var suite = null;
        var base = "pratique.html?c=" + cours.id + suffixe + (retourAZ ? "&az=1" : "");
        if (retourAZ && b.reussi) suite = ["Étape suivante du parcours", retourAZ];
        else if (b.reussi) suite = suivantCh ? ["Chapitre suivant : " + suivantCh.titre, base + "&ch=" + suivantCh.id] : quizOk(st) ? ["Passer le contrôle du module", base + "&ch=controle"] : null;
        else suite = ["Recommencer le chapitre", base + "&ch=" + chap.id + (n0 ? "&relire=1" : "")];
        return { titre: b.reussi ? (avant ? "Révision terminée" : "Chapitre acquis") : "Plus de vies",
          tampon: b.reussi && !avant ? "Acquis" : "",
          gain: b.reussi ? (avant ? 10 : 15) + b.justes + (b.erreurs ? 0 : 5) : b.justes,
          texte: b.reussi ? "Niveau du chapitre : " + nv + " / " + NIV_MAX + "." : "Les cartes du chapitre sont là pour ça : « Recommencer le chapitre » les remontre avant les exercices.",
          suite: suite };
      } });
    return true;
  }
})();
