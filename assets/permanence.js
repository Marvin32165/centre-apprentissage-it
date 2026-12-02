/* Permanence simulée : cadrer l'appel, choisir la suite et rédiger une transmission. */
(function () {
  "use strict";
  var IT = window.IT, cas = window.IT_PERMANENCE || [];
  var queue = document.querySelector("[data-permanence-file]");
  var zone = document.querySelector("[data-permanence-cas]");
  var bilan = document.querySelector("[data-permanence-bilan]");
  var surprise = document.querySelector("[data-permanence-surprise]");
  if (!IT || !queue || !zone || !bilan || !cas.length) return;
  var el = IT.el;
  var demande = new URLSearchParams(location.search).get("cas");
  var actif = cas.find(function (c) { return c.id === demande; }) || cas[0];
  var cle = "permanence." + actif.id;
  var etats = {};

  function choixValide(valeur, options) {
    return Number.isInteger(valeur) && valeur >= 0 && valeur < options.length;
  }

  cas.forEach(function (c) {
    var st;
    try { st = JSON.parse(IT.store.get("permanence." + c.id) || "null"); } catch (e) { st = null; }
    etats[c.id] = st && choixValide(st.question, c.questions)
      ? { question: st.question, action: choixValide(st.action, c.actions) ? st.action : null }
      : { question: null, action: null };
  });
  var etat = etats[actif.id];

  function href(c) { return "permanence.html?cas=" + c.id + "#dossier"; }
  function score(c) {
    var st = etats[c.id];
    return Number(st.question === c.choixQuestion) + Number(st.action === c.choixAction);
  }
  function rendreFile() {
    var resolus = cas.filter(function (c) { return etats[c.id].action !== null; }).length;
    bilan.textContent = resolus + " dossier" + (resolus === 1 ? "" : "s") + " traité" + (resolus === 1 ? "" : "s") + " sur " + cas.length;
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
      var li = el("li");
      var a = el("a", { href: href(c) }, c.titre);
      if (c === actif) a.setAttribute("aria-current", "page");
      var st = etats[c.id];
      var statut = st.action !== null ? score(c) + " / 2" : st.question !== null ? "En cours" : "À traiter";
      a.appendChild(el("span", null, statut));
      li.appendChild(a);
      queue.appendChild(li);
    });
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

  function rendre(focus) {
    rendreFile();
    zone.textContent = "";
    var article = el("article", { "class": "ticket-cas dossier-permanence", "aria-labelledby": "permanence-titre" });
    var titre = el("h3", { id: "permanence-titre", tabindex: "-1" }, actif.titre);
    article.appendChild(titre);
    article.appendChild(el("p", { "class": "tk-appel" }, actif.appel));
    var cible = titre;
    if (etat.question === null) {
      article.appendChild(formulaire("Quelle question poses-tu d’abord ?", actif.questions.map(function (q) { return q[0]; }),
        "Poser la question", function (i) { etat.question = i; }));
    } else {
      var titreReponse = el("h4", { tabindex: "-1" }, "Réponse de l’appelant");
      article.appendChild(titreReponse);
      article.appendChild(el("p", { "class": "permanence-reponse" }, actif.questions[etat.question][1]));
      cible = titreReponse;
      if (etat.action === null) {
        article.appendChild(el("p", null, actif.redaction + " Tu peux garder ta réponse sur papier."));
        article.appendChild(formulaire("Quelle suite choisis-tu ?", actif.actions,
          "Terminer le dossier", function (i) { etat.action = i; }));
      } else {
        var n = score(actif);
        var scoreTexte = el("p", { "class": "permanence-score", tabindex: "-1" },
          n + " / 2 · " + (n === 2 ? "Tes deux décisions conviennent." : n === 1 ? "Une décision à retravailler." : "Deux décisions à retravailler."));
        article.appendChild(scoreTexte);
        cible = scoreTexte;
        var corrige = el("details", { "class": "correction" });
        corrige.appendChild(el("summary", null, "Comparer ma réponse et ma transmission"));
        var liste = el("ul");
        liste.appendChild(el("li", null, "Question attendue — " + actif.questions[actif.choixQuestion][0]));
        liste.appendChild(el("li", null, "Suite attendue — " + actif.actions[actif.choixAction]));
        liste.appendChild(el("li", null, "Exemple de transmission — " + actif.attendu));
        corrige.appendChild(liste);
        corrige.appendChild(el("p", null, actif.retour));
        corrige.appendChild(el("p", null, "Relis ta transmission : indique-t-elle le symptôme et son périmètre, un fait vérifié, puis la prochaine action sans transformer une hypothèse en certitude ? As-tu écarté les secrets et les informations inutiles ?"));
        var revoir = el("p");
        revoir.appendChild(el("a", { href: actif.cours }, actif.lecture));
        corrige.appendChild(revoir);
        article.appendChild(corrige);

        var actions = el("div", { "class": "mission-actions" });
        var prochain = cas.find(function (c) { return c !== actif && etats[c.id].action === null; });
        if (prochain) actions.appendChild(el("a", { "class": "btn", href: href(prochain) }, "Dossier suivant"));
        var refaire = el("button", { "class": "btn ghost", type: "button" }, "Rejouer ce dossier");
        refaire.addEventListener("click", function () {
          etat.question = etat.action = null;
          IT.store.del(cle);
          rendre(true);
        });
        actions.appendChild(refaire);
        article.appendChild(actions);
      }
    }

    zone.appendChild(article);
    if (focus) cible.focus();
  }

  rendre(false);
})();
