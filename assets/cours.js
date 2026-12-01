/* Parcours d'apprentissage (modules/pratique.html?c=<cours>, ou ?m=<module> quand le module a un parcours).
   Un cours = des chapitres (sections de la page). Premier passage d'un chapitre : « je montre » (cartes copiées de la page),
   puis les exercices qui portent sur la carte qu'on vient de lire. Passages suivants : révision (niveaux 1 à 3).
   Contrôle final : le quiz du module (au moins 80 %). Données : assets/cours-data.js (généré par outils/cours.mjs).
   État dans it.pratique (champs chap, controle, erreursCours), partagé avec la pratique express (xp, jours). */
(function () {
  "use strict";
  var C = window.IT_COURS || [];
  window.IT_JEU = { cours: function (id) { for (var i = 0; i < C.length; i++) if (C[i].id === id) return C[i]; return null; }, lancer: lancer };
  var NIV_MAX = 3, SEUIL = 0.8, B = window.IT_QUESTIONS_JEU;

  function lancer(api) {
    var IT = window.IT, el = IT.el, box = api.box, params = api.params;
    // Unité du parcours A à Z (?u=<unité>&ch=revision|examen) : séance mêlant les cours de l'unité.
    var AZ = window.IT_AZ, unite = null;
    if (params.u && AZ) {
      AZ.unites.forEach(function (u) { if (u.id === params.u) unite = u; });
      if (params.u === "carnet" && params.ch === "erreurs") unite = { id: "carnet", cours: [AZ.unites[0].cours[0]] };
      if (!unite && params.u === "final") unite = { id: "final", titre: AZ.final.titre, cours: [AZ.unites[0].cours[0]], quiz: AZ.final.quiz, examen: 12 };
    }
    var cours = unite ? window.IT_JEU.cours(unite.cours[0]) : window.IT_JEU.cours(params.c || params.m);
    if (!cours) return false;
    var suffixe = params.date ? "&date=" + params.date : "";
    // Venu du parcours A à Z : on y revient (ancre de l'étape), au lieu de la carte du cours.
    var pageAZ = "../parcours.html" + (params.date ? "?date=" + params.date : "");
    var ancreAZ = unite ? "#unite-" + unite.id : "#etape-" + cours.id + "-" + (params.ch || "");
    var retourAZ = params.az === "1" || unite ? pageAZ + (unite && unite.id === "carnet" ? "" : ancreAZ) : null;
    var urlPratique = "pratique.html?c=" + cours.id + suffixe;
    var urlCours = retourAZ || urlPratique;
    var urlActuelle = location.pathname.split("/").pop() + location.search;
    var suivi = window.IT_JEU_SUIVI, route = suivi.route(params);

    function reprendre(st) { return suivi.reprise(st, route); }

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
          p.appendChild(el("a", { "class": "btn" + (n ? " ghost" : ""), href: urlPratique + (retourAZ ? "&az=1" : "") + "&ch=" + ch.id }, n ? (n >= NIV_MAX ? "Revoir" : "Réviser (niveau " + (n + 1) + ")") : "Apprendre"));
          if (n) p.appendChild(el("a", { href: urlPratique + (retourAZ ? "&az=1" : "") + "&ch=" + ch.id + "&relire=1" }, "Relire les cartes"));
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
      if (quizOk(st)) { var pq = el("p", { "class": "pratique-mod-actions" }); pq.appendChild(el("a", { "class": "btn", href: urlPratique + (retourAZ ? "&az=1" : "") + "&ch=controle" }, best != null ? "Repasser le contrôle" : "Passer le contrôle")); tq.appendChild(pq); }
      if (best != null && best >= SEUIL) tq.appendChild(el("span", { "class": "jeu-tampon", "aria-hidden": "true" }, "Validé"));
      lq.appendChild(tq); ol.appendChild(lq);
      box.appendChild(ol);
      var bas = el("p", { "class": "pratique-mod-actions" });
      var nbErr = Object.keys(st.erreursCours).filter(function (k) { return k.indexOf(cours.id + "#") === 0 && suivi.disponible(st.erreursCours[k], api.auj) && (trouver(k) || questionsFermees.get(k)); }).length;
      if (nbErr) bas.appendChild(el("a", { "class": "btn", href: urlPratique + "&ch=erreurs" }, "Rejouer mes erreurs (" + nbErr + ")"));
      if (B.dossiers(cours).length) bas.appendChild(el("a", { "class": "btn ghost", href: urlPratique + "&ch=mission" }, "Jouer une mise en situation"));
      if ((window.IT_PRATIQUE || []).some(function (x) { return x.id === cours.id; })) bas.appendChild(el("a", { "class": "btn ghost", href: "pratique.html?r=" + cours.id + suffixe }, "Révision rapide (mélange)"));
      bas.appendChild(el("a", { href: "../" + cours.page }, cours.id.indexOf("prepa-") === 0 ? "Lire le jour" : "Lire le module"));
      bas.appendChild(el("a", { href: "pratique.html" + (params.date ? "?date=" + params.date : "") }, "Tous les modules"));
      box.appendChild(bas);
    }
    function trouver(k, crs) {
      var chapitres = (crs || cours).chapitres || [];
      for (var i = 0; i < chapitres.length; i++) for (var j = 0; j < chapitres[i].exercices.length; j++) if (chapitres[i].exercices[j].k === k) return { ch: chapitres[i], ex: chapitres[i].exercices[j] };
      return null;
    }

    var banqueCours = B.banque(cours);
    var questionsFermees = new Map(banqueCours.rappel.concat(banqueCours.pratique).map(function (q) { return [q.k, q]; }));

    function historique(st, cle) {
      return Array.isArray(st.tirages[cle]) ? st.tirages[cle] : [];
    }

    function retenir(st, cle, liste) {
      if (!reprendre(st)) {
        st.tirages[cle] = B.clefsVues(historique(st, cle), liste);
        api.ecrire(st);
      }
      return liste.map(function (q) { return { q: q }; });
    }

    function lancerExamen(st, cle, groupes, taille, options) {
      var qs = B.tirage(groupes, taille, historique(st, cle), melange);
      seance(retenir(st, cle, qs), options);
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
        return [q({ type: "choix", consigne: "Complète la phrase" + (intertitre ? " · " + intertitre : " · " + ch.titre), enonce: B.masquerTerme(ex), options: [ex.terme].concat(ex.leurres), rep: ex.terme, expl: ex.t })];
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
      var st = etat(), ancien = reprendre(st);
      etapes = ancien ? ancien.plan : etapes.map(function (e) {
        return e.carte ? { carte: e.carte, ch: { titre: e.ch.titre } } : e;
      });
      var dernier = ancien ? ancien.bilan : { vies: opts.vies, justes: 0, erreurs: 0, faits: 0, combo: 0, comboMax: 0, bonusSerie: 0, echecs: 0 };
      var file = ancien ? ancien.file.slice() : etapes.map(function (e, i) { return { i: i, rejoue: false }; });
      var nbQ = etapes.filter(function (e) { return e.q; }).length, vies = dernier.vies;
      var justes = dernier.justes, erreurs = dernier.erreurs, faits = dernier.faits, combo = dernier.combo, comboMax = dernier.comboMax, bonusSerie = dernier.bonusSerie;
      var corrections = ancien ? ancien.corrections.slice() : [], echecsRepris = dernier.echecs;
      var id = ancien ? ancien.id : String(Date.now()) + "-" + Math.random().toString(36).slice(2);
      var tour = ancien ? ancien.tour : 0, sauvegarde = !!route;
      if (!ancien) enregistrer();
      function enregistrer() {
        if (sauvegarde) {
          st.seances[route.cle] = {
            v: suivi.V, id: id, date: Date.now(), titre: opts.titre, params: route.params,
            plan: etapes, file: file, corrections: corrections, tour: ++tour,
            bilan: { vies: vies, justes: justes, erreurs: erreurs, faits: faits, combo: combo, comboMax: comboMax, bonusSerie: bonusSerie, echecs: echecsRepris }
          };
          // Garder les douze séances les plus récentes pour borner le poids du fichier exporté.
          suivi.liste(st).slice(12).forEach(function (s) { delete st.seances[s.cle]; });
        }
        var ecrit = api.ecrire(st);
        if (ecrit === false) sauvegarde = false;
      }
      document.body.classList.add("jeu-focus");
      box.textContent = "";
      var tete = el("div", { "class": "pratique-tete jeu-tete-lecon" });
      var bq = el("button", { type: "button", "class": "pratique-quitter", "aria-label": "Quitter la séance" }, "✕");
      bq.addEventListener("click", function () {
        if (box.querySelector(".jeu-quitter")) return;
        var pq = el("div", { "class": "jeu-quitter", role: "alertdialog", "aria-label": "Quitter la séance ?" });
        pq.appendChild(el("p", null, sauvegarde ? "Tes réponses validées et ton tirage sont sauvegardés." : "Le navigateur n’a pas pu sauvegarder cette séance."));
        var oui = el("a", { "class": "btn", href: urlCours }, sauvegarde ? "Mettre en pause" : "Quitter"), non = el("button", { type: "button", "class": "btn ghost" }, "Continuer la séance");
        non.addEventListener("click", function () { pq.parentNode.removeChild(pq); bq.focus(); });
        var pa = el("p", { "class": "pratique-mod-actions" }); pa.appendChild(oui); pa.appendChild(non);
        if (sauvegarde) {
          var abandonner = el("button", { type: "button", "class": "btn ghost" }, "Effacer cette séance");
          abandonner.addEventListener("click", function () {
            if (!actualiser()) return;
            delete st.seances[route.cle];
            api.ecrire(st);
            location.assign(urlCours);
          });
          pa.appendChild(abandonner);
        }
        pq.appendChild(pa);
        tete.parentNode.insertBefore(pq, tete.nextSibling); non.focus();
      });
      tete.appendChild(bq);
      var barre = el("div", { "class": "pratique-jauge jeu-barre", role: "progressbar", "aria-label": "Avancement", "aria-valuemin": "0", "aria-valuemax": String(etapes.length), "aria-valuenow": "0" });
      var rempli = el("span"); barre.appendChild(rempli); tete.appendChild(barre);
      var comboEl = el("span", { "class": "jeu-combo", "aria-live": "polite" }); tete.appendChild(comboEl);
      var vie = el("span", { "class": "pratique-vies jeu-vies" }); if (vies < 99) tete.appendChild(vie);
      if (FX) tete.appendChild(FX.boutonSon());
      box.appendChild(tete);
      var entete = el("div", { "class": "jeu-session" });
      var compteur = el("p", { "class": "jeu-compteur" });
      entete.appendChild(el("h1", null, opts.titre));
      entete.appendChild(compteur);
      box.appendChild(entete);
      var zone = el("div", { "class": "pratique-zone" }); box.appendChild(zone);
      var fb = el("div", { "class": "pratique-retour jeu-verdict", role: "status", "aria-live": "polite" }); box.appendChild(fb);
      var question = null;
      function actualiser() {
        st = etat();
        if (!sauvegarde) return true;
        var active = reprendre(st);
        if (active && active.id === id && active.tour === tour) return true;
        document.removeEventListener("keydown", touches);
        fermerVerdict();
        var quitter = box.querySelector(".jeu-quitter");
        if (quitter) quitter.remove();
        zone.textContent = "";
        var conflit = el("div", { "class": "callout attention", role: "status", tabindex: "-1" });
        conflit.appendChild(el("p", null, "Cette séance a changé dans un autre onglet. Recharge-la pour retrouver l’avancement enregistré."));
        conflit.appendChild(el("a", { href: urlActuelle, "class": "btn" }, "Recharger la séance"));
        zone.appendChild(conflit);
        conflit.focus();
        return false;
      }
      function maj() {
        rempli.style.width = Math.round(faits / etapes.length * 100) + "%"; barre.setAttribute("aria-valuenow", String(faits));
        vie.innerHTML = COEUR; vie.appendChild(document.createTextNode(" " + vies)); vie.setAttribute("aria-label", vies + (vies > 1 ? " vies restantes" : " vie restante"));
        compteur.textContent = Math.min(faits, etapes.length) + " / " + etapes.length + " étapes";
        comboEl.textContent = !opts.examen && combo >= 2 ? combo + " d’affilée" : "";
        comboEl.classList.toggle("chaud", combo >= 5);
      }
      function fermerVerdict() { fb.textContent = ""; fb.className = "pratique-retour jeu-verdict"; document.body.classList.remove("verdict-ouvert"); }
      function retour(ok, cur, bonne, expl, lien, choixDonne) {
        var x = cur.e.q;
        if (!actualiser()) return;
        if (opts.examen || (!ok && !cur.rejoue)) corrections.push({ i: cur.i, juste: ok, reponse: choixDonne, attendue: bonne, explication: expl });
        if (!ok && cur.rejoue) echecsRepris++;
        if (ok) {
          if (!cur.rejoue) {
            justes++; combo++; comboMax = Math.max(comboMax, combo);
            if (combo >= 5) bonusSerie++;
            if (suivi.disponible(st.erreursCours[x.k], api.auj)) delete st.erreursCours[x.k];
          } else st.erreursCours[x.k] = { du: window.IT_JEUX.etat.decale(api.auj, 1) };
          faits++;
        }
        else {
          erreurs++; combo = 0; if (vies < 99) vies--; st.erreursCours[x.k] = 1;
          if (!cur.rejoue && !opts.sansRejeu) file.push({ i: cur.i, rejoue: true }); else faits++;
        }
        if (REC) REC.reponse(st, ok, combo);
        enregistrer(); maj();
        // Effets dosés : tampon et son pour une réponse, plus pour une série (docs/recherche-jeu.md).
        if (FX && !opts.examen) {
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
        fb.textContent = ""; fb.className = "pratique-retour jeu-verdict" + (opts.examen ? "" : ok ? " ok" : " ko");
        document.body.classList.add("verdict-ouvert");
        var tv = el("p", { "class": "pratique-verdict" }, opts.examen ? "Réponse enregistrée" : (ok ? "✓ " + auHasard(BRAVO) : "✗ " + auHasard(OUPS) + (cur.rejoue || vies <= 0 ? "" : " · À reprendre en fin de séance")));
        fb.appendChild(tv);
        if (!opts.examen) {
          if (!ok && bonne) fb.appendChild(riche(el("p"), "Bonne réponse : " + bonne));
          if (expl) fb.appendChild(riche(el("p", { "class": "pratique-expl" }), expl));
        }
        var pl = el("p", { "class": "pratique-suite" });
        var b = el("button", { type: "button", "class": "btn" }, vies <= 0 ? "Voir le bilan" : "Continuer");
        b.addEventListener("click", function () { fermerVerdict(); suivant(); });
        pl.appendChild(b);
        if (suivi.lienCours(lien) && !opts.examen) pl.appendChild(el("a", { href: lien }, "Revoir dans le cours"));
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
        if (x.dossier) {
          var ticket = el("div", { "class": "jeu-dossier" });
          var repere = !opts.examen && opts.mission ? " · Décision " + x.position + " / " + x.total : "";
          var titre = el("p", { "class": "jeu-dossier-titre" });
          titre.appendChild(IT.icon("ticket"));
          titre.appendChild(document.createTextNode(x.dossier + repere));
          ticket.appendChild(titre);
          ticket.appendChild(el("p", { "class": "jeu-dossier-meta" }, "Dossier fictif"));
          ticket.appendChild(riche(el("p"), x.enonce));
          q.appendChild(ticket);
          q.appendChild(el("h2", { "class": "pratique-enonce" }, x.consigne));
        } else {
          q.appendChild(el("p", { "class": "pratique-consigne" }, x.consigne));
          q.appendChild(riche(el("h2", { "class": "pratique-enonce" }), x.enonce));
        }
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
          bs.forEach(function (b, i) {
            b.setAttribute("disabled", "");
            if (opts.examen) return;
            if (opts2[i] === x.rep) b.classList.add("juste");
            else if (opts2[i] === sel) b.classList.add("faux");
          });
          verif.remove(); retour(sel === x.rep, cur, x.rep, x.expl, x.lien, sel);
        });
        var commandes = el("div", { "class": "jeu-commandes" });
        if (x.indice && !opts.examen) {
          var indice = el("details", { "class": "jeu-indice" });
          indice.appendChild(el("summary", null, "Voir un indice"));
          indice.appendChild(el("p", null, x.indice));
          commandes.appendChild(indice);
        }
        commandes.appendChild(verif);
        q.appendChild(commandes);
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
        cur.e = etapes[cur.i];
        if (cur.e.carte) {
          var d = rendreCarte(cur.e.ch, cur.e.carte, zone);
          var b = el("button", { type: "button", "class": "btn pratique-verifier" }, file.length && etapes[file[0].i].carte ? "J’ai lu, carte suivante" : "J’ai lu, je m’entraîne");
          b.addEventListener("click", function () {
            if (!actualiser()) return;
            faits++; enregistrer(); maj(); FX && FX.son("clic"); suivant();
          });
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
        if (!actualiser()) return;
        document.removeEventListener("keydown", touches);
        zone.textContent = ""; fermerVerdict(); rempli.style.width = "100%"; barre.setAttribute("aria-valuenow", String(etapes.length));
        var reussi = vies > 0 && (!opts.exigerCorrection || echecsRepris === 0);
        var res = opts.fin(st, { reussi: reussi, vies: vies, justes: justes, erreurs: erreurs, nbQ: nbQ });
        if (res.ok === false) reussi = false;
        var gain = res.gain + (reussi ? bonusSerie : 0);
        st.xp += gain; st.jours[api.auj] = (st.jours[api.auj] || 0) + gain;
        var rec = REC ? REC.seance(st, { gain: gain, reussi: reussi, erreurs: erreurs, nouveau: opts.nouveau && reussi, revision: opts.revision && reussi }) : null;
        if (sauvegarde) delete st.seances[route.cle];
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
        if (res.texte) b.appendChild(el("p", null, res.texte));
        if (corrections.length) {
          var corrige = el("details", { "class": "correction jeu-corrige" });
          corrige.appendChild(el("summary", null, opts.examen ? "Voir le corrigé des " + corrections.length + " questions" : "Revoir les réponses à reprendre"));
          var liste = el("ol");
          corrections.forEach(function (r) {
            var item = el("li"), q = etapes[r.i].q;
            if (q.dossier) item.appendChild(el("p", { "class": "kicker" }, q.dossier));
            item.appendChild(riche(el("p", { "class": "jeu-corrige-question" }), q.dossier ? q.consigne : q.enonce || q.consigne));
            if (r.reponse) item.appendChild(riche(el("p"), "Ta réponse : " + r.reponse));
            if (r.attendue && !r.juste) item.appendChild(riche(el("p"), "Réponse attendue : " + r.attendue));
            if (r.explication) item.appendChild(riche(el("p"), r.explication));
            var lien = suivi.lienCours(q.lien);
            if (lien) item.appendChild(el("a", { href: lien }, "Revoir dans le cours"));
            liste.appendChild(item);
          });
          corrige.appendChild(liste);
          b.appendChild(corrige);
        }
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
        if (opts.examen) act.appendChild(el("a", { "class": "btn ghost", href: urlActuelle }, "Rejouer avec un autre tirage"));
        if (!res.suite || res.suite[1] !== urlCours) {
          act.appendChild(el("a", { "class": "btn" + (res.suite ? " ghost" : ""), href: urlCours }, "Retour au parcours"));
        }
        b.appendChild(act);
        zone.appendChild(b);
        if (FX) { FX.son(reussi ? "fin" : "faux"); if (reussi) FX.confettis(b); }
        window.scrollTo(0, 0);
        var h = b.querySelector("h2"); if (h) h.focus({ preventScroll: true });
      }
      maj(); suivant();
    }

    function erreursDuCours(st, crs) {
      var banque = crs === cours ? banqueCours : B.banque(crs);
      var fermes = crs === cours ? questionsFermees : new Map(banque.rappel.concat(banque.pratique).map(function (q) { return [q.k, q]; }));
      return Object.keys(st.erreursCours).flatMap(function (k) {
        if (!k.startsWith(crs.id + "#") || !suivi.disponible(st.erreursCours[k], api.auj)) return [];
        var t = trouver(k, crs);
        var q = fermes.get(k);
        return (t ? questions(t.ex, t.ch, crs) : q ? [q] : []).slice(0, 1).map(function (question) { return { q: question }; });
      });
    }

    function reprendreErreurs(st, groupes) {
      var files = melange(groupes).map(melange).filter(function (g) { return g.length; });
      var items = [];
      while (files.length && items.length < 10) {
        var g = files.shift();
        items.push(g.shift());
        if (g.length) files.push(g);
      }
      if (!items.length && !reprendre(st)) {
        if (unite) location.replace(urlCours); else carte();
        return;
      }
      seance(items, { titre: "Erreurs à reprendre", vies: 3, exigerCorrection: true, fin: function (st, b) {
        return {
          titre: b.reussi ? "Erreurs reprises" : "Erreurs à retravailler",
          gain: b.justes + (b.reussi ? 5 : 0),
          texte: "Une réponse retrouvée après correction revient le lendemain."
        };
      } });
    }

    /* ---------- Séances d'unité (parcours A à Z) ---------- */
    if (unite) {
      if (params.ch === "erreurs" && (unite.id === "final" || unite.id === "carnet")) {
        var stF = etat(), finale = { id: "final", quiz: AZ.final.quiz, page: "stage/j10.html" };
        var coursCibles = unite.id === "carnet" ? C.concat([finale]) : [finale];
        reprendreErreurs(stF, coursCibles.map(function (c) { return erreursDuCours(stF, c); }));
        return true;
      }
      var crsU = unite.cours.map(function (id) { return window.IT_JEU.cours(id); }).filter(Boolean);
      if (params.ch === "revision") {
        // Révision d'unité : exercices tirés de tous les chapitres déjà acquis de l'unité, mélangés.
        var stR = etat(), poolR = [], casR = [], cleRevision = "revision:" + unite.id;
        crsU.forEach(function (c) { c.chapitres.forEach(function (chx) {
          if (!stR.chap[c.id + "#" + chx.id] && !(stR.unites[unite.id] || {}).saute) return;
          chx.exercices.forEach(function (ex) { questions(ex, chx, c).forEach(function (q) { poolR.push({ q: q }); }); });
          B.dossiers(c).filter(function (d) { return d.section === chx.section; }).forEach(function (d) {
            casR = casR.concat(B.situation(c, d));
          });
        }); });
        if (!poolR.length && !reprendre(stR)) { location.replace(retourAZ); return true; }
        var casChoisis = B.ordonner(casR, historique(stR, cleRevision), melange).slice(0, 4);
        var revision = melange(melange(poolR).slice(0, 12 - casChoisis.length).concat(retenir(stR, cleRevision, casChoisis)));
        seance(revision, { titre: "Révision d’unité · " + unite.titre, vies: 3, coffre: true, revision: true, fin: function (st, b) {
          st.unites[unite.id] = st.unites[unite.id] || {};
          if (b.reussi) { st.unites[unite.id].revision = api.auj; }
          return { titre: b.reussi ? "Révision d’unité réussie" : "Plus de vies", tampon: b.reussi ? "Révisé" : "", gain: b.reussi ? 15 + b.justes : b.justes,
            texte: b.reussi ? "Les notions de l’unité tiennent ensemble. Passe à l’examen d’unité." : "Reprends les chapitres où tu as hésité, puis recommence.",
            suite: b.reussi ? ["Étape suivante du parcours", retourAZ] : ["Recommencer la révision", location.pathname.split("/").pop() + location.search] };
        } });
        return true;
      }
      if (params.ch === "examen" || params.ch === "saut") {
        var saut = params.ch === "saut";
        var groupes = crsU.map(function (c) { return [c]; });
        var taille = crsU.length === 1 ? 6 : 12;
        if (unite.id === "final") {
          groupes = AZ.unites.map(function (u) { return u.cours.map(window.IT_JEU.cours).filter(Boolean); });
          groupes.push([{ id: "final", quiz: unite.quiz, page: "stage/j10.html" }]);
          taille = groupes.length * 2;
        }
        lancerExamen(etat(), "u:" + unite.id + ":" + params.ch, groupes, taille, {
          titre: unite.id === "final" ? unite.titre : (saut ? "Test de positionnement · " : "Examen d’unité · ") + unite.titre,
          vies: 99, sansRejeu: true, examen: true, coffre: true, fin: function (st, b) {
            var score = b.nbQ ? b.justes / b.nbQ : 0, ok = score >= SEUIL;
            var u = st.unites[unite.id] = st.unites[unite.id] || {};
            u.examen = Math.max(u.examen || 0, score);
            if (ok && unite.id === "final") u.fini = u.fini || api.auj;
            if (ok && saut) {
              // Valide les unités précédentes sans toucher aux niveaux des chapitres.
              for (var i = 0; i < AZ.unites.length; i++) {
                var x = st.unites[AZ.unites[i].id] = st.unites[AZ.unites[i].id] || {};
                x.saute = true;
                if (AZ.unites[i].id === unite.id) break;
              }
            }
            return { ok: ok, titre: ok ? (unite.id === "final" ? "Examen final réussi" : saut ? "Unité validée d’avance" : "Unité validée") : "Pas encore validée", tampon: ok ? "Validé" : "", gain: ok ? 30 : 5,
              texte: "Score : " + Math.round(score * 100) + " % (80 % pour valider)." + (ok ? "" : " Ouvre le corrigé et reprends les décisions qui t’ont fait hésiter."),
              suite: ["Retour au parcours A à Z", retourAZ] };
          }
        });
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
      lancerExamen(st0, "c:" + cours.id, [[cours]], 6, {
        titre: "Contrôle · " + cours.titre, vies: 99, sansRejeu: true, examen: true, coffre: true, fin: function (st, b) {
          var score = b.nbQ ? b.justes / b.nbQ : 0, ok = score >= SEUIL;
          st.controle[cours.id] = Math.max(st.controle[cours.id] || 0, score);
          return { ok: ok, titre: ok ? "Module validé" : "Pas encore validé", tampon: ok ? "Validé" : "", gain: ok ? 20 : 5,
            texte: "Score : " + Math.round(score * 100) + " % (80 % pour valider).",
            suite: ok && retourAZ ? ["Étape suivante du parcours", retourAZ] : null };
        }
      });
      return true;
    }
    if (ch === "mission") {
      var cleMission = "mission:" + cours.id;
      var dossiers = B.dossiers(cours).map(function (d) { return B.situation(cours, d); });
      if (!dossiers.length) { carte(); return true; }
      var premiere = B.ordonner(dossiers.map(function (d) { return d[0]; }), historique(st0, cleMission), melange)[0];
      var mission = dossiers.find(function (d) { return d[0] === premiere; });
      seance(retenir(st0, cleMission, mission), {
        titre: "Mise en situation", vies: 3, mission: true, exigerCorrection: true, fin: function (st, b) {
          return { titre: b.reussi ? "Dossier traité" : "Dossier à reprendre", gain: b.reussi ? 8 + b.justes : b.justes,
            texte: "Compare ton raisonnement à celui du cours, puis essaie un autre dossier.",
            suite: ["Jouer un autre dossier", urlActuelle] };
        }
      });
      return true;
    }
    if (ch === "erreurs") {
      reprendreErreurs(st0, [erreursDuCours(st0, cours)]);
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
    var dansCeChapitre = B.dossiers(cours).filter(function (d) { return d.section === chap.section; });
    if (dansCeChapitre.length) {
      var cleChapitre = "chapitre:" + cours.id + ":" + chap.id;
      var casDuChapitre = dansCeChapitre.flatMap(function (d) { return B.situation(cours, d); });
      var decision = B.ordonner(casDuChapitre, historique(st0, cleChapitre), melange).slice(0, 1);
      etapes = etapes.concat(retenir(st0, cleChapitre, decision));
    }
    var suivantCh = cours.chapitres[idx + 1];
    seance(etapes, { titre: "Chapitre " + chap.n + " · " + chap.titre + (n0 && !relire ? " · révision" : ""), vies: n0 && !relire ? 3 : 5, nouveau: !n0, revision: !!n0 && !relire, coffre: true, exigerCorrection: true,
      sources: chap.source, umons: chap.umons, fin: function (st, b) {
        var cle = cours.id + "#" + chap.id, avant = st.chap[cle] || 0;
        if (b.reussi) { st.chap[cle] = Math.min(NIV_MAX, avant + 1); st.vu[cle] = api.auj; }
        var nv = st.chap[cle] || 0;
        var suite = null;
        var base = "pratique.html?c=" + cours.id + suffixe + (retourAZ ? "&az=1" : "");
        if (retourAZ && b.reussi) suite = ["Étape suivante du parcours", retourAZ];
        else if (b.reussi) suite = suivantCh ? ["Chapitre suivant : " + suivantCh.titre, base + "&ch=" + suivantCh.id] : quizOk(st) ? ["Passer le contrôle du module", base + "&ch=controle"] : null;
        else suite = ["Recommencer le chapitre", base + "&ch=" + chap.id + (n0 ? "&relire=1" : "")];
        return { titre: b.reussi ? (avant ? "Révision terminée" : "Chapitre acquis") : b.vies <= 0 ? "Plus de vies" : "Chapitre à reprendre",
          tampon: b.reussi && !avant ? "Acquis" : "",
          gain: b.reussi ? (avant ? 10 : 15) + b.justes + (b.erreurs ? 0 : 5) : b.justes,
          texte: b.reussi ? "Niveau du chapitre : " + nv + " / " + NIV_MAX + "." : "Les cartes du chapitre sont là pour ça : « Recommencer le chapitre » les remontre avant les exercices.",
          suite: suite };
      } });
    return true;
  }
})();
