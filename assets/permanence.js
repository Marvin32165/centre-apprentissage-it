/* Permanence simulée : cadrer l'appel, choisir la suite et rédiger une transmission. */
(function () {
  "use strict";
  var IT = window.IT, cas = window.IT_PERMANENCE || [];
  var queue = document.querySelector("[data-permanence-file]");
  var zone = document.querySelector("[data-permanence-cas]");
  var bilan = document.querySelector("[data-permanence-bilan]");
  var reprise = document.querySelector("[data-permanence-reprise]");
  var filtre = document.querySelector("[data-permanence-filtre]");
  var select = document.getElementById("permanence-filtre-etat");
  var visibles = document.querySelector("[data-permanence-visibles]");
  var surprise = document.querySelector("[data-permanence-surprise]");
  if (!IT || !queue || !zone || !bilan || !cas.length) return;
  var el = IT.el;
  var recherche = new URLSearchParams(location.search);
  var demande = recherche.get("cas");
  var depuis = recherche.get("depuis") || "";
  if (!/^[a-z][a-z0-9-]{0,40}$/.test(depuis)) depuis = "";
  var actif = cas.find(function (c) { return c.id === demande; }) || cas[0];
  var cle = "permanence." + actif.id;
  var cleBrouillon = "permanence-note." + actif.id;
  var indices = window.IT_PERMANENCE_INDICES || {};
  var variantes = window.IT_PERMANENCE_VARIANTES || {};
  var brouillon;
  try { brouillon = JSON.parse(IT.store.get(cleBrouillon) || "null"); } catch (e) { brouillon = null; }
  if (!brouillon || typeof brouillon !== "object" || Array.isArray(brouillon)) brouillon = {};
  var etats = {};

  function choixValide(valeur, options) {
    return Number.isInteger(valeur) && valeur >= 0 && valeur < options.length;
  }

  cas.forEach(function (c) {
    var st;
    try { st = JSON.parse(IT.store.get("permanence." + c.id) || "null"); } catch (e) { st = null; }
    etats[c.id] = st && choixValide(st.question, c.questions)
      ? { question: st.question, action: choixValide(st.action, c.actions) ? st.action : null, entame: Number.isFinite(st.entame) ? st.entame : 0 }
      : { question: null, action: null };
  });
  var etat = etats[actif.id];

  function href(c) { return "permanence.html?cas=" + c.id + (depuis ? "&depuis=" + encodeURIComponent(depuis) : "") + "#dossier"; }
  function score(c) {
    var st = etats[c.id];
    return Number(st.question === c.choixQuestion) + Number(st.action === c.choixAction);
  }
  function etatDossier(c) {
    var st = etats[c.id];
    return st.action !== null ? "termine" : st.question !== null ? "encours" : "nouveau";
  }
  function filtrerFile() {
    var filtreActif = select ? select.value : "tous";
    var nombre = 0;
    Array.prototype.forEach.call(queue.children, function (li) {
      li.hidden = filtreActif !== "tous" && li.dataset.etat !== filtreActif;
      if (!li.hidden) nombre++;
    });
    if (visibles) visibles.textContent = !nombre ? "Aucun appel dans cet état." :
      nombre + (nombre === 1 ? " appel affiché" : " appels affichés");
  }

  function rendreFile() {
    var resolus = cas.filter(function (c) { return etats[c.id].action !== null; }).length;
    bilan.textContent = resolus + " dossier" + (resolus === 1 ? "" : "s") + " traité" + (resolus === 1 ? "" : "s") + " sur " + cas.length;
    if (reprise) {
      var commencés = cas.filter(function (c) { return etatDossier(c) === "encours"; })
        .sort(function (a, b) { return (etats[b.id].entame || 0) - (etats[a.id].entame || 0); });
      reprise.textContent = "";
      reprise.hidden = !commencés.length;
      if (commencés.length) {
        reprise.appendChild(el("a", { "class": "btn", href: href(commencés[0]) }, "Reprendre l’appel en cours : " + commencés[0].titre));
      }
    }
    if (surprise) {
      var nouveaux = cas.filter(function (c) { return etats[c.id].question === null; });
      var autres = nouveaux.filter(function (c) { return c !== actif; });
      var pool = autres.length ? autres : nouveaux;
      surprise.textContent = "";
      surprise.hidden = !pool.length;
      if (pool.length) {
        var tire = pool[Math.floor(Math.random() * pool.length)];
        surprise.appendChild(el("a", { "class": "btn ghost", href: href(tire) }, "Tirer un appel non commencé"));
      }
    }
    queue.textContent = "";
    cas.forEach(function (c) {
      var li = el("li", { "data-etat": etatDossier(c) });
      var a = el("a", { href: href(c) }, c.titre);
      if (c === actif) a.setAttribute("aria-current", "page");
      var st = etats[c.id];
      var statut = st.action !== null ? score(c) + " / 2" : st.question !== null ? "En cours" : "À traiter";
      a.appendChild(el("span", null, statut));
      li.appendChild(a);
      queue.appendChild(li);
    });
    filtrerFile();
  }

  function formulaire(legende, options, bouton, terminer) {
    var form = el("form", { "class": "tk-form" });
    var champ = el("fieldset");
    champ.appendChild(el("legend", null, legende));
    options.forEach(function (texte, i) {
      var lac = el("label", { "class": "opt" });
      lac.appendChild(el("input", { type: "radio", name: "choix", value: String(i), required: "" }));
      lac.appendChild(el("span", null, texte));
      champ.appendChild(lac);
    });
    form.appendChild(champ);
    form.appendChild(el("button", { type: "submit", "class": "btn" }, bouton));
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      terminer(+form.elements.choix.value);
      IT.store.set(cle, JSON.stringify(etat));
      rendre(true);
    });
    return form;
  }

  function indice(phase) {
    var texte = (indices[actif.id] || [])[phase];
    if (!texte) return null;
    var piste = el("details", { "class": "correction" });
    piste.appendChild(el("summary", null, phase === 0 ? "Un indice pour choisir ma question" : "Un indice pour décider de la suite"));
    piste.appendChild(el("p", null, texte));
    return piste;
  }

  function relireTicket() {
    var relire = el("details", { "class": "correction" });
    relire.appendChild(el("summary", null, "Relire mon ticket avant le corrigé"));
    var liste = el("ul");
    ["Mon titre dit ce qui ne fonctionne pas et pour qui.",
     "Ma note distingue ce que la personne a dit, ce que j’ai vérifié et ce qui reste une hypothèse.",
     "La prochaine action et son responsable sont clairs, ou j’indique ce qu’il reste à confirmer.",
     "Mon message public annonce la suite sans secret ni délai non confirmé."]
      .forEach(function (texte) { liste.appendChild(el("li", null, texte)); });
    relire.appendChild(liste);
    return relire;
  }

  function redigerTicket() {
    var zoneTicket = el("section", { "class": "permanence-ticket", "aria-labelledby": "permanence-ticket-section" });
    zoneTicket.appendChild(el("h4", { id: "permanence-ticket-section", tabindex: "-1" }, "Rédiger le ticket"));
    zoneTicket.appendChild(el("p", null, actif.redaction));
    zoneTicket.appendChild(el("p", { "class": "permanence-aide", id: "permanence-ticket-aide" },
      "Note uniquement des faits fictifs. Le brouillon reste dans ce navigateur et voyage avec ton fichier de progression. Il n’est ni envoyé ni noté."));
    var statut = el("p", { "class": "permanence-aide", role: "status" });
    [["titre", "Résumé du ticket", "Un symptôme et un périmètre, en une ligne.", 120],
     ["interne", "Note interne", "Faits observés, hypothèse si utile et prochaine action à vérifier.", 1200],
     ["publique", "Message à l’appelant", "La suite que tu peux annoncer, sans promesse de délai non confirmé.", 500]]
      .forEach(function (champ) {
        var id = "permanence-ticket-" + champ[0];
        var label = el("label", { "for": id }, champ[1]);
        var input = el(champ[0] === "titre" ? "input" : "textarea", {
          id: id, maxlength: String(champ[3]), placeholder: champ[2], "aria-describedby": "permanence-ticket-aide"
        });
        if (champ[0] !== "titre") input.rows = 3;
        else input.type = "text";
        input.value = typeof brouillon[champ[0]] === "string" ? brouillon[champ[0]].slice(0, champ[3]) : "";
        input.addEventListener("input", function () {
          brouillon[champ[0]] = input.value;
          brouillon.modifie = Date.now();
          if (depuis) brouillon.depuis = depuis;
          statut.textContent = IT.store.set(cleBrouillon, JSON.stringify(brouillon)) ? "Brouillon enregistré sur cet appareil." :
            "Impossible d’enregistrer le brouillon. Copie ton texte ailleurs avant de quitter.";
        });
        var ligne = el("div");
        ligne.appendChild(label);
        ligne.appendChild(input);
        zoneTicket.appendChild(ligne);
      });
    zoneTicket.appendChild(statut);
    zoneTicket.appendChild(relireTicket());
    return zoneTicket;
  }

  function exerciceVariante() {
    var donnees = variantes[actif.id];
    if (!donnees) return null;
    var zoneVariante = el("section", { "class": "permanence-variante", "aria-labelledby": "permanence-variante-titre" });
    zoneVariante.appendChild(el("h4", { id: "permanence-variante-titre", tabindex: "-1" }, "Et si la situation changeait ?"));
    zoneVariante.appendChild(el("p", { "class": "permanence-reponse" }, donnees[0]));
    zoneVariante.appendChild(el("p", null, "Dis ou écris quelle décision tu changes, quel fait tu ajoutes au ticket et ce qui reste à vérifier."));
    var details = el("details", { "class": "correction" });
    details.appendChild(el("summary", null, "Voir le raisonnement de la variante"));
    details.appendChild(el("p", null, donnees[1]));
    zoneVariante.appendChild(details);
    return zoneVariante;
  }

  function rendre(focus) {
    rendreFile();
    zone.textContent = "";
    var article = el("article", { "class": "ticket-cas dossier-permanence", "aria-labelledby": "permanence-titre" });
    var titre = el("h3", { id: "permanence-titre", tabindex: "-1" }, actif.titre);
    article.appendChild(titre);
    article.appendChild(el("p", { "class": "tk-appel" }, actif.appel));
    var cible = titre;
    if (etat.question === null) {
      var pisteQuestion = indice(0);
      if (pisteQuestion) article.appendChild(pisteQuestion);
      article.appendChild(formulaire("Quelle question poses-tu d’abord ?", actif.questions.map(function (q) { return q[0]; }),
        "Poser la question", function (i) { etat.question = i; etat.entame = Date.now(); }));
    } else {
      var titreReponse = el("h4", { tabindex: "-1" }, "Réponse de l’appelant");
      article.appendChild(titreReponse);
      article.appendChild(el("p", { "class": "permanence-reponse" }, actif.questions[etat.question][1]));
      cible = titreReponse;
      if (etat.action === null) {
        var pisteAction = indice(1);
        if (pisteAction) article.appendChild(pisteAction);
        article.appendChild(el("p", null, "Après cette décision, tu pourras rédiger ton ticket avant d’ouvrir le corrigé."));
        article.appendChild(formulaire("Quelle suite choisis-tu ?", actif.actions,
          "Terminer le dossier", function (i) { etat.action = i; }));
      } else {
        var n = score(actif);
        var scoreTexte = el("p", { "class": "permanence-score", tabindex: "-1" },
          n + " / 2 · " + (n === 2 ? "Tes deux décisions conviennent." : n === 1 ? "Une décision à retravailler." : "Deux décisions à retravailler."));
        article.appendChild(scoreTexte);
        cible = scoreTexte;
        article.appendChild(el("p", { "class": "permanence-aide" },
          "Première question : " + (etat.question === actif.choixQuestion ? "pertinente" : "à revoir") +
          " · Suite proposée : " + (etat.action === actif.choixAction ? "pertinente" : "à revoir") + ". Le score ne note pas le ticket."));
        var variante = exerciceVariante();
        if (variante) {
          var raccourci = el("div", { "class": "mission-actions" });
          var rejouer = el("button", { "class": "btn", type: "button" }, "Rejouer avec un fait différent");
          rejouer.addEventListener("click", function () {
            var titreVariante = variante.querySelector("h4");
            titreVariante.focus({ preventScroll: true });
            titreVariante.scrollIntoView({ block: "start", behavior: "instant" });
          });
          raccourci.appendChild(rejouer);
          article.appendChild(raccourci);
        }
        article.appendChild(redigerTicket());
        var corrige = el("details", { "class": "correction" });
        corrige.appendChild(el("summary", null, "Comparer ma réponse et ma transmission"));
        var liste = el("ul");
        liste.appendChild(el("li", null, "Question attendue — " + actif.questions[actif.choixQuestion][0]));
        if (etat.question !== actif.choixQuestion) {
          liste.appendChild(el("li", null, "Ce que cette question aurait révélé — " + actif.questions[actif.choixQuestion][1]));
        }
        if (etat.action !== actif.choixAction) {
          liste.appendChild(el("li", null, "Suite choisie — " + actif.actions[etat.action]));
        }
        liste.appendChild(el("li", null, "Suite attendue — " + actif.actions[actif.choixAction]));
        liste.appendChild(el("li", null, "Exemple de transmission — " + actif.attendu));
        corrige.appendChild(liste);
        corrige.appendChild(el("p", null, actif.retour));
        corrige.appendChild(el("p", null, "Relis ta transmission : indique-t-elle le symptôme et son périmètre, un fait vérifié, puis la prochaine action sans transformer une hypothèse en certitude ? As-tu écarté les secrets et les informations inutiles ?"));
        var revoir = el("p");
        revoir.appendChild(el("a", { href: actif.cours }, actif.lecture));
        corrige.appendChild(revoir);
        article.appendChild(corrige);
        if (variante) article.appendChild(variante);

        var actions = el("div", { "class": "mission-actions" });
        var prochain = cas.find(function (c) { return c !== actif && etats[c.id].action === null; });
        if (prochain) actions.appendChild(el("a", { "class": "btn", href: href(prochain) }, "Dossier suivant"));
        article.appendChild(el("p", { "class": "permanence-aide", id: "permanence-restart-aide" },
          "Reprendre à zéro remet le score et les décisions à zéro, sans effacer le brouillon enregistré."));
        var refaire = el("button", { "class": "btn ghost", type: "button", "aria-describedby": "permanence-restart-aide" },
          "Reprendre le cas d’origine à zéro");
        refaire.addEventListener("click", function () {
          etat.question = etat.action = null;
          etat.entame = 0;
          IT.store.del(cle);
          rendre(true);
        });
        actions.appendChild(refaire);
        actions.appendChild(el("a", { "class": "btn ghost", href: "../parcours.html" + (depuis ? "#unite-" + depuis : "") }, "Retour à Jouer"));
        article.appendChild(actions);
      }
    }

    zone.appendChild(article);
    if (focus) cible.focus();
  }

  if (filtre) filtre.hidden = false;
  if (select) select.addEventListener("change", filtrerFile);
  rendre(false);
})();
