/* Plateforme d'apprentissage IT — script commun (aucune dépendance) */
(function () {
  "use strict";

  var PREFIX = "it.";
  var DATA = window.IT_DATA || { rubriques: [], stage: {} };
  var body = document.body;
  var root = body.getAttribute("data-root") || "";

  /* ---------- Stockage (toujours dans un try/catch) ---------- */
  var store = {
    get: function (k) { try { return localStorage.getItem(PREFIX + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(PREFIX + k, v); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(PREFIX + k); } catch (e) { /* ignoré */ } }
  };

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- Icônes (SVG en ligne, décoratives) ---------- */
  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    auto: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    /* Pictogrammes (grille 24, trait 1,5 par CSS) : rubriques et domaines */
    stage: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20c0 1.5-1.5 2.5-3.5 2.5H13"/>',
    support: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20c0 1.5-1.5 2.5-3.5 2.5H13"/>',
    modules: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M5 18a2 2 0 0 1 2-2h12"/><path d="M9 8h6"/>',
    themes: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    atelier: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    reseau: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/>',
    windows: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 4.5a3 3 0 0 1 0 6M21 20a5 5 0 0 0-3.5-4.8"/>',
    gestion: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
    materiel: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    securite: '<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    linux: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/>',
    virtualisation: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    cloud: '<path d="M7 18a4 4 0 0 1-.6-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 0 1 17.5 18z"/>',
    telephone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    ticket: '<path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4z"/><path d="M14 5v2M14 11v2M14 17v2"/>',
    fenetre: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
    courriel: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    ecran: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M9 10l2 2 4-4"/>',
    revision: '<path d="M9 5h10M9 12h10M9 19h10"/><path d="M4 5l1.2 1.2L7 4.5M4 12l1.2 1.2L7 11.5M4 19l1.2 1.2L7 18.5"/>',
    print: '<path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M6 14h12v7H6z"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>'
  };
  function picto(name) { var w = el("span", { "class": "picto", "aria-hidden": "true" }); if (ICONS[name]) w.appendChild(icon(name)); return w; }
  function icon(name) {
    var span = document.createElement("span");
    span.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICONS[name] + "</svg>";
    return span.firstChild;
  }

  /* ---------- Thème : auto / clair / sombre ---------- */
  var THEMES = ["auto", "light", "dark"];
  var THEME_LABEL = { auto: "automatique (suit le système)", light: "clair", dark: "sombre" };
  var THEME_ICON = { auto: "auto", light: "sun", dark: "moon" };
  function currentTheme() { var t = store.get("theme"); return THEMES.indexOf(t) >= 0 ? t : "auto"; }
  function applyTheme(t) {
    if (t === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", t);
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--bar").trim() || "#2C1F16");
  }

  /* ---------- En-tête, navigation, pied de page ---------- */
  function buildChrome() {
    var current = body.getAttribute("data-nav") || "";

    var skip = el("a", { "class": "skip", href: "#contenu" }, "Aller au contenu");
    var header = el("header", { "class": "site-header" });
    var bar = el("div", { "class": "wrap bar" });

    var brand = el("a", { "class": "brand", href: root + "index.html", "aria-label": "Apprentissage IT, accueil" });
    brand.appendChild(el("span", { "class": "stamp", "aria-hidden": "true" }, "IT"));
    var name = el("span", { "class": "brand-name", "aria-hidden": "true" }, "Apprentissage ");
    name.appendChild(el("span", { "class": "it" }, "IT"));
    brand.appendChild(name);
    bar.appendChild(brand);

    var nav = el("nav", { "class": "site-nav", id: "menu-principal", "aria-label": "Rubriques" });
    DATA.rubriques.forEach(function (r) {
      var a = el("a", { href: root + r.href }, r.menu || r.titre);
      if (r.id === current) a.setAttribute("aria-current", "page");
      nav.appendChild(a);
    });
    bar.appendChild(nav);

    var search = el("button", { type: "button", "class": "search-btn", "data-recherche": "", "aria-label": "Rechercher une notion (raccourci : barre oblique)", "aria-keyshortcuts": "/ Control+K" });
    search.appendChild(icon("search"));
    search.appendChild(el("span", { "class": "txt" }, "Rechercher une notion…"));
    search.appendChild(el("kbd", null, "/"));
    bar.appendChild(search);

    var themeBtn = el("button", { type: "button", "class": "icon-btn theme-btn" });
    var themeLigne = el("button", { type: "button", "class": "theme-ligne" });
    function refreshThemeBtn() {
      var t = currentTheme(), next = THEMES[(THEMES.indexOf(t) + 1) % THEMES.length];
      var label = "Thème " + THEME_LABEL[t] + ". Passer au thème " + THEME_LABEL[next] + ".";
      themeBtn.textContent = "";
      themeBtn.appendChild(icon(THEME_ICON[t]));
      themeBtn.setAttribute("aria-label", label);
      themeBtn.title = "Thème " + THEME_LABEL[t];
      themeLigne.textContent = "";
      themeLigne.appendChild(icon(THEME_ICON[t]));
      themeLigne.appendChild(el("span", null, "Thème : " + THEME_LABEL[t]));
      themeLigne.setAttribute("aria-label", label);
    }
    function cycleTheme() {
      var next = THEMES[(THEMES.indexOf(currentTheme()) + 1) % THEMES.length];
      store.set("theme", next);
      applyTheme(next);
      refreshThemeBtn();
    }
    themeBtn.addEventListener("click", cycleTheme);
    themeLigne.addEventListener("click", cycleTheme);
    nav.appendChild(themeLigne);
    refreshThemeBtn();
    bar.appendChild(themeBtn);

    var menuBtn = el("button", { type: "button", "class": "icon-btn menu-btn", "aria-controls": "menu-principal", "aria-expanded": "false", "aria-label": "Ouvrir le menu" });
    menuBtn.appendChild(icon("menu"));
    function setMenu(open) {
      header.classList.toggle("menu-ouvert", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      menuBtn.textContent = "";
      menuBtn.appendChild(icon(open ? "close" : "menu"));
    }
    menuBtn.addEventListener("click", function () { setMenu(!header.classList.contains("menu-ouvert")); });
    header.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("menu-ouvert")) { setMenu(false); menuBtn.focus(); }
    });
    bar.appendChild(menuBtn);

    header.appendChild(bar);
    body.insertBefore(header, body.firstChild);
    body.insertBefore(skip, body.firstChild);

    // Pied de page en colophon : marque, plan du site en colonnes, mentions, export de la progression.
    var footer = el("footer", { "class": "site-footer" });
    var fw = el("div", { "class": "wrap colophon" });
    var marque = el("div", { "class": "colo-marque" });
    marque.appendChild(el("span", { "class": "stamp colo-tampon", "aria-hidden": "true" }, "IT"));
    marque.appendChild(el("p", { "class": "colo-nom" }, "Apprentissage IT"));
    marque.appendChild(el("p", null, "Contenu libre, sans compte ni suivi."));
    marque.appendChild(el("p", null, "Ta progression reste dans ce navigateur."));
    fw.appendChild(marque);
    var plan = el("nav", { "class": "colo-plan", "aria-label": "Plan du site" });
    [["Prépa stage", [["Programme", "stage/index.html"], ["Plan d’étude", "stage/plan-etude.html"], ["Permanence simulée", "stage/permanence.html"], ["Dossiers pratiques", "stage/dossiers.html"], ["Boîte à outils", "stage/outils.html"], ["Révision express", "stage/revision.html"], ["Entraînement aux tickets", "stage/tickets.html"], ["Glossaire", "stage/glossaire.html"]]],
     ["Apprendre", [["Accueil", "index.html"], ["Suivi général", "suivi.html"], ["Modules", "modules/index.html"], ["Parcours A à Z", "parcours.html"], ["Pratique express", "modules/pratique.html"], ["Thèmes", "themes.html"], ["Atelier hardware", "atelier/index.html"]]]].forEach(function (col) {
      var d = el("div");
      d.appendChild(el("p", { "class": "colo-titre" }, col[0]));
      var ul = el("ul");
      col[1].forEach(function (l) { var li = el("li"); li.appendChild(el("a", { href: root + l[1] }, l[0])); ul.appendChild(li); });
      d.appendChild(ul);
      plan.appendChild(d);
    });
    var colo = el("div");
    colo.appendChild(el("p", { "class": "colo-titre" }, "Colophon"));
    colo.appendChild(el("p", null, "Composé en Newsreader, Instrument Sans et IBM Plex Mono. HTML, CSS et JavaScript natifs, sans étape de construction."));
    plan.appendChild(colo);
    fw.appendChild(plan);
    if (!document.querySelector("[data-transfert]")) fw.appendChild(progressionPortable(false));
    footer.appendChild(fw);
    body.appendChild(footer);
  }

  /* ---------- Transfert de la progression entre navigateurs ---------- */
  function progressionPortable(dedie) {
    var bloc = el("div", { "class": dedie ? "transfert-progression" : "pied-progression" });
    var actions = el("div", { "class": "transfert-actions" });
    var classe = dedie ? "btn" : "pied-btn";
    var statut = el("p", { "class": "pied-statut", role: "status" });
    var bExport = el("button", { type: "button", "class": classe }, "Exporter ma progression");
    var bImport = el("button", { type: "button", "class": dedie ? "btn ghost" : classe }, "Importer");
    var fichier = el("input", { type: "file", accept: "application/json,.json", hidden: "", "aria-label": "Fichier de progression à importer" });
    var apercu = el("div", { "class": "transfert-apercu", hidden: "" });
    var retour = el("button", { type: "button", "class": "btn ghost", hidden: "" }, "Annuler le dernier import");
    var cleRetour = "it.transfert-avant";
    var lecture = 0;
    var termine = false;

    function cleProgression(k) { return k && k.indexOf(PREFIX) === 0 && k !== cleRetour; }
    function objet(v) { return v && typeof v === "object" && !Array.isArray(v); }
    function clesValides(v) {
      return Object.keys(v).filter(function (k) { return cleProgression(k) && typeof v[k] === "string"; });
    }
    function dateLisible(d) {
      var date = new Date(d || "");
      return Number.isFinite(date.getTime()) ? " du " + date.toLocaleString("fr-BE") : "";
    }
    function lireRetour() {
      try {
        var brut = localStorage.getItem(cleRetour);
        var point = brut ? JSON.parse(brut) : null;
        return point && point.version === 1 && objet(point.cles) &&
          clesValides(point.cles).length === Object.keys(point.cles).length ? point : null;
      } catch (e) { return null; }
    }
    function majRetour() { retour.hidden = !dedie || !lireRetour(); }
    function nouvelApercu() {
      apercu.hidden = true;
      apercu.textContent = "";
      statut.textContent = "";
      return ++lecture;
    }
    function ouvrirApercu(libelle, texte, action, origine) {
      if (texte) apercu.appendChild(el("p", null, texte));
      var valider = el("button", { type: "button", "class": classe }, libelle);
      var annuler = el("button", { type: "button", "class": dedie ? "btn ghost" : classe }, "Annuler");
      var commandes = el("div", { "class": "transfert-actions" });
      commandes.appendChild(valider);
      commandes.appendChild(annuler);
      apercu.appendChild(commandes);
      apercu.hidden = false;
      annuler.addEventListener("click", function () { nouvelApercu(); origine.focus(); });
      valider.addEventListener("click", action);
      valider.focus();
    }
    function memeProgression(a, b) {
      var noms = Object.keys(a);
      return noms.length === Object.keys(b).length && noms.every(function (k) {
        return Object.prototype.hasOwnProperty.call(b, k) && a[k] === b[k];
      });
    }
    function appliquer(depart, cible) {
      try {
        Object.keys(depart).forEach(function (k) {
          if (!Object.prototype.hasOwnProperty.call(cible, k)) localStorage.removeItem(k);
        });
        Object.keys(cible).forEach(function (k) {
          if (depart[k] !== cible[k]) localStorage.setItem(k, cible[k]);
        });
        return true;
      } catch (e) { return false; }
    }
    function recharger(message) {
      termine = true;
      ++lecture;
      apercu.hidden = true;
      statut.textContent = message + " Actualisation de la page…";
      Array.prototype.forEach.call(actions.querySelectorAll("button"), function (b) { b.disabled = true; });
      setTimeout(function () { location.reload(); }, 650);
    }

    function cles() {
      var out = {};
      try {
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (cleProgression(k)) out[k] = localStorage.getItem(k);
        }
      } catch (e) { return null; }
      return out;
    }
    function sauvegarde() {
      var c = cles();
      if (!c) { statut.textContent = "Le stockage du navigateur est inaccessible."; return null; }
      var date = new Date().toISOString();
      var contenu = JSON.stringify({ format: "apprentissage-it", version: 2, date: date, cles: c }, null, 1);
      var nom = "progression-it-" + date.slice(0, 16).replace("T", "-").replace(":", "h") + ".json";
      return new File([contenu], nom, { type: "application/json" });
    }
    bExport.addEventListener("click", function () {
      var copie = sauvegarde();
      if (!copie) return;
      var url = URL.createObjectURL(copie);
      var a = el("a", { href: url, download: copie.name });
      body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      statut.textContent = "Fichier exporté. Ouvre « Suivi » sur l’autre appareil pour l’importer.";
    });
    actions.appendChild(bExport);
    if (dedie && typeof navigator.share === "function" && typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [new File(["{}"], "progression-it.json", { type: "application/json" })] })) {
      var partager = el("button", { type: "button", "class": "btn ghost" }, "Partager le fichier");
      partager.addEventListener("click", function () {
        var copie = sauvegarde();
        if (!copie) return;
        navigator.share({ files: [copie], title: "Progression Apprentissage IT" }).catch(function (e) {
          if (e.name !== "AbortError") statut.textContent = "Le partage a échoué. Tu peux télécharger le fichier avec « Exporter ma progression ».";
        });
      });
      actions.appendChild(partager);
    }
    actions.appendChild(bImport);
    if (dedie) {
      actions.appendChild(retour);
      majRetour();
      window.addEventListener("storage", function (e) { if (!e.key || e.key === cleRetour) majRetour(); });
      retour.addEventListener("click", function () {
        if (termine) return;
        nouvelApercu();
        var point = lireRetour();
        if (!point) { majRetour(); statut.textContent = "Aucune copie avant import n’est disponible."; return; }
        apercu.appendChild(el("p", null, "Copie locale avant l’import" + dateLisible(point.date) + " · " + Object.keys(point.cles).length + " éléments."));
        ouvrirApercu("Restaurer la copie locale", "La restauration remplace les progrès faits depuis l’import. Pour les garder, exporte-les avant de valider.", function () { restaurer(point); }, retour);
      });
    }
    bImport.addEventListener("click", function () { if (!termine) fichier.click(); });
    fichier.addEventListener("change", function () {
      var f = fichier.files && fichier.files[0];
      if (!f || termine) return;
      fichier.value = "";
      var numero = nouvelApercu();
      if (f.size > 2 * 1024 * 1024) { statut.textContent = "Ce fichier est trop volumineux pour une sauvegarde de progression."; return; }
      var lecteur = new FileReader();
      lecteur.onerror = function () { if (numero === lecture) statut.textContent = "Impossible de lire ce fichier."; };
      lecteur.onload = function () {
        if (numero !== lecture) return;
        var d;
        try { d = JSON.parse(lecteur.result); } catch (e) { d = null; }
        if (!d || d.format !== "apprentissage-it" || (d.version !== 1 && d.version !== 2) || !objet(d.cles)) {
          statut.textContent = "Ce fichier n'est pas un export de progression de ce site : rien n'a été modifié.";
          return;
        }
        var entrants = clesValides(d.cles);
        if (!entrants.length && Object.keys(d.cles).length) {
          statut.textContent = "La sauvegarde ne contient aucune entrée de progression lisible : rien n’a été modifié.";
          return;
        }
        var remplace = d.version === 2;
        apercu.appendChild(el("p", null, "Sauvegarde" + dateLisible(d.date) + " · " + entrants.length + " éléments."));
        var effet = remplace ? "Le fichier remplace la progression de ce navigateur. Les deux historiques ne sont pas fusionnés." :
          "Ancien format : seules les entrées présentes dans le fichier sont mises à jour.";
        if (remplace && !entrants.length) effet += " Ce fichier est vide : valider efface toute progression présente sur cet appareil.";
        ouvrirApercu("Importer ce fichier", effet + " Si la progression change, une copie de l’état précédent sera conservée jusqu’au prochain import qui la modifie.",
          function () { importer(d.cles, entrants, remplace); }, bImport);
      };
      lecteur.readAsText(f);
    });

    function importer(donnees, entrants, remplace) {
      if (termine) return;
      var avant = cles();
      if (!avant) { statut.textContent = "Le stockage du navigateur est inaccessible."; return; }
      var cible = remplace ? {} : Object.assign({}, avant);
      entrants.forEach(function (k) { cible[k] = donnees[k]; });
      if (memeProgression(avant, cible)) {
        nouvelApercu();
        majRetour();
        statut.textContent = "Ce fichier correspond déjà à la progression de cet appareil. Rien n’a été modifié.";
        bImport.focus();
        return;
      }
      var ancienneCopie;
      try {
        ancienneCopie = localStorage.getItem(cleRetour);
        localStorage.setItem(cleRetour, JSON.stringify({ version: 1, date: new Date().toISOString(), cles: avant }));
      } catch (e) {
        statut.textContent = "Impossible de créer la copie locale. Rien n’a été importé. Exporte ta progression pour en garder une copie.";
        return;
      }
      if (!appliquer(avant, cible)) {
        var ok = appliquer(cible, avant);
        if (ok) {
          try {
            if (ancienneCopie !== null) localStorage.setItem(cleRetour, ancienneCopie);
            else localStorage.removeItem(cleRetour);
          } catch (e) { /* La copie de cet essai reste utilisable. */ }
        }
        majRetour();
        apercu.hidden = true;
        statut.textContent = ok ? "Import annulé. La progression précédente a été restaurée." :
          "Le stockage a interrompu l’import et la restauration. Garde ton fichier et utilise la copie locale depuis « Suivi ».";
        bImport.focus();
        return;
      }
      recharger("Progression importée.");
    }
    function restaurer(point) {
      if (termine) return;
      var courant = lireRetour();
      if (!courant || JSON.stringify(courant) !== JSON.stringify(point)) {
        nouvelApercu();
        majRetour();
        statut.textContent = "La copie a changé dans un autre onglet. Rouvre son aperçu.";
        return;
      }
      var avant = cles();
      if (!avant) { statut.textContent = "Le stockage du navigateur est inaccessible."; return; }
      if (!appliquer(avant, point.cles)) {
        var ok = appliquer(point.cles, avant);
        statut.textContent = ok ? "Restauration annulée. La progression actuelle est intacte." :
          "Le stockage a interrompu la restauration. La copie locale reste disponible.";
        return;
      }
      try { localStorage.removeItem(cleRetour); } catch (e) { /* La copie reste disponible si elle ne peut pas être effacée. */ }
      recharger("Progression précédente restaurée.");
    }

    bloc.appendChild(actions);
    bloc.appendChild(fichier);
    bloc.appendChild(apercu);
    bloc.appendChild(statut);
    return bloc;
  }

  /* ---------- Numéros de section : « 1. Titre » devient « §1 Titre » ---------- */
  function initSections() {
    var hs = document.querySelectorAll("main h2");
    Array.prototype.forEach.call(hs, function (h) {
      var first = h.firstChild;
      if (!first || first.nodeType !== 3) return;
      var m = /^\s*(\d+)\.\s+/.exec(first.nodeValue);
      if (!m) return;
      first.nodeValue = first.nodeValue.slice(m[0].length);
      var sec = el("span", { "class": "sec" }, "§" + m[1]);
      h.insertBefore(sec, first);
      h.setAttribute("data-sec", m[1]);
    });
  }

  /* ---------- Progression ---------- */
  function isDone(id) { return store.get("done." + id) === "1"; }

  function repriseStage() {
    var reprise;
    try { reprise = JSON.parse(store.get("reprise") || "null"); } catch (e) { return null; }
    if (!reprise || typeof reprise.url !== "string" || typeof reprise.titre !== "string") return null;
    var match = /^stage\/j(10|[1-9])\.html#[a-z0-9-]+$/.exec(reprise.url);
    if (!match || +match[1] !== reprise.jour || isDone("stage-j" + reprise.jour)) return null;
    return reprise;
  }

  function initDone() {
    var boxes = document.querySelectorAll("input[data-done]");
    Array.prototype.forEach.call(boxes, function (box) {
      var id = box.getAttribute("data-done");
      box.checked = isDone(id);
      box.addEventListener("change", function () {
        if (box.checked) store.set("done." + id, "1"); else store.del("done." + id);
        renderProgress();
      });
    });
  }

  /* Pastille « terminé » à côté d'un jour : <span data-fait="id"></span> */
  function renderFait() {
    var nodes = document.querySelectorAll("[data-fait]");
    Array.prototype.forEach.call(nodes, function (n) {
      n.textContent = "";
      n.className = "";
      if (isDone(n.getAttribute("data-fait"))) { n.className = "fait"; n.textContent = "✓ terminé"; }
    });
  }

  function rubriqueStats(r) {
    var units = r.units || [];
    var n = 0;
    units.forEach(function (id) { if (isDone(id)) n++; });
    return { done: n, total: units.length };
  }

  function drawProgress(node, done, total) {
    node.textContent = "";
    if (!total) { node.appendChild(el("span", null, "Contenu à venir")); return; }
    var pct = Math.round((done / total) * 100);
    var fmt = node.getAttribute("data-progress-format");
    node.appendChild(el("span", null, fmt ? fmt.replace("{d}", done).replace("{t}", total) : done + " / " + total + " terminé" + (done > 1 ? "s" : "") + " (" + pct + " %)"));
    var track = el("div", { "class": "track", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(pct) });
    var fill = el("div", { "class": "fill" });
    fill.style.width = pct + "%";
    track.appendChild(fill);
    node.appendChild(track);
  }

  function renderProgress() {
    renderFait();
    var nodes = document.querySelectorAll("[data-progress]");
    Array.prototype.forEach.call(nodes, function (node) {
      var key = node.getAttribute("data-progress");
      var done = 0, total = 0;
      DATA.rubriques.forEach(function (r) {
        if (key === "all" || key === r.id) { var s = rubriqueStats(r); done += s.done; total += s.total; }
      });
      drawProgress(node, done, total);
    });
  }

  /* ---------- Décompte jusqu'au début du stage ---------- */
  /* ---------- Boutons copier ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = el("textarea", { "aria-hidden": "true" });
      ta.value = text;
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      ok ? resolve() : reject(new Error("copie impossible"));
    });
  }
  /* ---------- Lot 40.4 : coloration syntaxique sobre (PowerShell, invite de commandes) ---------- */
  var RE_JETON = /("[^"]*"?|'[^']*'?|\s+|[|(){};]|[^\s|(){};"']+)/g;
  function jeton(cls, txt) { return cls ? el("span", { "class": "tk-" + cls }, txt) : document.createTextNode(txt); }
  function colorerMot(frag, mot, cls) {
    // %variable% (invite de commandes) ou $env:NOM au milieu d'un chemin
    var re = /%\w+%|\$[\w:]+/g, m, i = 0;
    while ((m = re.exec(mot))) {
      if (m.index > i) frag.appendChild(jeton(cls, mot.slice(i, m.index)));
      frag.appendChild(jeton("var", m[0]));
      i = m.index + m[0].length;
    }
    if (i < mot.length) frag.appendChild(jeton(cls, mot.slice(i)));
  }
  function colorerLigne(ligne) {
    var frag = document.createDocumentFragment(), attend = true, prec = "", table = false, m;
    if (/^\s*(#|REM\b|::)/i.test(ligne)) { frag.appendChild(jeton("com", ligne)); return frag; }
    RE_JETON.lastIndex = 0;
    while ((m = RE_JETON.exec(ligne))) {
      var t = m[0];
      if (/^\s+$/.test(t)) { frag.appendChild(jeton(null, t)); continue; }
      if (t.charAt(0) === "\"" || t.charAt(0) === "'") { colorerMot(frag, t, "str"); attend = false; continue; }
      if (/^[|(){};]$/.test(t)) {
        // Dans une table @{ clé=valeur; … }, ni « { » ni « ; » n'annoncent une commande.
        if (t === "{" && prec === "@") table = true; else if (t === "}" && table) table = false;
        frag.appendChild(jeton("op", t)); attend = /[|({;]/.test(t) && !table; prec = t; continue;
      }
      prec = t;
      if (attend && !/^[-$@]/.test(t)) colorerMot(frag, t, "cmd");
      else if (/^\$/.test(t)) frag.appendChild(jeton("var", t));
      else if (/^-[A-Za-z]/.test(t)) frag.appendChild(jeton("param", t));
      else if (/^\/[A-Za-z?]/.test(t)) {
        var k = t.indexOf(":");
        if (k > 1 && k < t.length - 1) { frag.appendChild(jeton("param", t.slice(0, k + 1))); colorerMot(frag, t.slice(k + 1), null); }
        else frag.appendChild(jeton("param", t));
      }
      else if (/^[A-Z][a-z]+-[A-Z][A-Za-z]+$/.test(t)) frag.appendChild(jeton("cmd", t));
      else if (t === "@") frag.appendChild(jeton("op", t));
      else colorerMot(frag, t, null);
      attend = false;
    }
    return frag;
  }
  function colorerCode(pre) {
    var code = pre.querySelector("code") || pre;
    if (code.children.length) return;
    var lignes = code.textContent.replace(/\n$/, "").split("\n");
    code.textContent = "";
    lignes.forEach(function (l, i) {
      var s = el("span", { "class": "ln" + (l.trim() ? "" : " vide") });
      s.appendChild(colorerLigne(l));
      code.appendChild(s);
      if (i < lignes.length - 1) code.appendChild(document.createTextNode("\n"));
    });
    pre.classList.add("colore");
  }
  function initCopy() {
    var pres = document.querySelectorAll("pre[data-copy]"), legendeFaite = false;
    Array.prototype.forEach.call(pres, function (pre) {
      var wrap = el("div", { "class": "code-block" });
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      var code = pre.innerText;
      var langage = /\b[A-Z][a-z]+-[A-Z][A-Za-z]+\b|\$[A-Za-z_]/.test(code) ? "PowerShell" : "Invite de commandes ou PowerShell";
      if (pre.getAttribute("data-langage")) langage = pre.getAttribute("data-langage");
      if (/PowerShell|commandes|Linux/.test(langage)) colorerCode(pre);
      var barre = el("div", { "class": "code-titre" });
      barre.appendChild(el("span", { "class": "code-points", "aria-hidden": "true" }));
      barre.appendChild(el("span", { "class": "code-langage" }, langage));
      var btn = el("button", { type: "button", "class": "copy-btn", "aria-label": "Copier le code" });
      var lbl = el("span", null, "Copier");
      btn.appendChild(icon("copy"));
      btn.appendChild(lbl);
      var timer;
      btn.addEventListener("click", function () {
        copyText(pre.innerText.replace(/\n$/, "")).then(function () {
          lbl.textContent = "Copié"; btn.classList.add("ok");
        }, function () {
          lbl.textContent = "Échec";
        }).then(function () {
          clearTimeout(timer);
          timer = setTimeout(function () { lbl.textContent = "Copier"; btn.classList.remove("ok"); }, 1800);
        });
      });
      barre.appendChild(btn);
      wrap.insertBefore(barre, pre);
      if (pre.classList.contains("colore") && !legendeFaite) {
        legendeFaite = true;
        var lg = el("p", { "class": "code-legende" });
        [["cmd", "commande"], ["param", "paramètre"], ["str", "texte entre guillemets"], ["var", "variable"]].forEach(function (c) {
          lg.appendChild(el("span", { "class": "tk-" + c[0] }, c[1]));
        });
        wrap.appendChild(lg);
      }
    });
  }

  function mouvementReduit() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }

  /* ---------- Apparition douce au défilement (schémas, cartes, citations) ----------
     Rien n'est masqué si le mouvement est réduit, sans IntersectionObserver, ou pour les outils de contrôle automatisés (qui lisent la page sans défiler). */
  function initApparition() {
    if (mouvementReduit() || !("IntersectionObserver" in window) || navigator.webdriver) return;
    var cibles = document.querySelectorAll("main .schema, main .card, main .callout.retenir, main .quiz, main .seance");
    var h = window.innerHeight || 800;
    var io = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("revele"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(cibles, function (c) {
      if (c.getBoundingClientRect().top < h) return;
      c.classList.add("a-reveler");
      io.observe(c);
    });
  }

  /* ---------- Couvertures : pictogrammes des rubriques, programme de la prépa, couleur de la barre du navigateur ---------- */
  function initCouvertures() {
    Array.prototype.forEach.call(document.querySelectorAll("main .card.rub[href]"), function (c) {
      var h = c.getAttribute("href"), n = /stage\//.test(h) ? "stage" : /modules\//.test(h) ? "modules" : /themes/.test(h) ? "themes" : /atelier\//.test(h) ? "atelier" : null;
      if (n && !c.querySelector(".picto")) c.insertBefore(picto(n), c.firstChild);
    });
    var ul = document.querySelector("main ul.plan-jours"), J = DATA.stage && DATA.stage.jours;
    if (ul && J) {
      ul.classList.add("programme");
      Array.prototype.forEach.call(ul.children, function (li) {
        var a = li.querySelector("a"), m = a && /j(\d+)\.html/.exec(a.getAttribute("href"));
        if (!m) return;
        var j = J.filter(function (x) { return x.n === +m[1]; })[0];
        var reste = li.textContent.split(a.textContent).slice(1).join(a.textContent).replace(/\s+/g, " ").trim();
        var fait = li.querySelector("[data-fait]");
        li.textContent = "";
        li.appendChild(el("span", { "class": "prog-n", "aria-hidden": "true" }, (j && j.n < 10 ? "0" : "") + m[1]));
        var corps = el("span", { "class": "prog-corps" });
        var t = el("span", { "class": "prog-titre" }); a.textContent = a.textContent.replace(/^./, function (c) { return c.toUpperCase(); }); t.appendChild(el("span", { "class": "sr-only" }, "Jour " + m[1] + " : ")); t.appendChild(a);
        corps.appendChild(t);
        if (reste) corps.appendChild(el("span", { "class": "prog-desc" }, reste.replace(/^\(|\)$/g, "")));
        li.appendChild(corps);
        var meta = el("span", { "class": "prog-meta" });
        if (j) {
          meta.appendChild(el("span", { "class": "prog-duree" }, j.duree));
        }
        if (fait) meta.appendChild(fait);
        li.appendChild(meta);
      });
    }
    var lReprise = document.querySelector("[data-programme-reprise]");
    if (lReprise) {
      var rendreReprise = function () {
        var reprise = repriseStage();
        var a = lReprise.querySelector("a");
        if (!reprise) {
          lReprise.hidden = true;
          return;
        }
        a.href = root + reprise.url;
        a.textContent = "Reprendre J" + reprise.jour + " " + reprise.titre;
        lReprise.hidden = false;
      };
      rendreReprise();
      window.addEventListener("pageshow", function (e) {
        if (e.persisted) { rendreReprise(); renderProgress(); }
      });
    }

    var tc = document.querySelector('meta[name="theme-color"]');
    if (!tc) { tc = el("meta", { name: "theme-color" }); document.head.appendChild(tc); }
    tc.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--bar").trim() || "#2C1F16");
  }

  /* ---------- Typographie française, appliquée au texte affiché (jamais au code) :
     espace insécable avant « : » et « » », fine insécable avant « ; ? ! », insécable après « « », apostrophe typographique. ---------- */
  function initTypo() {
    var main = document.querySelector("main");
    if (!main || !document.createTreeWalker) return;
    var exclus = /^(CODE|PRE|KBD|SAMP|SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|svg|text|title|desc)$/;
    var w = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        for (var p = n.parentNode; p && p !== main; p = p.parentNode) if (exclus.test(p.nodeName) || (p.classList && p.classList.contains("no-typo"))) return NodeFilter.FILTER_REJECT;
        return /[:;?!»«']/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var noeuds = [], n;
    while ((n = w.nextNode())) noeuds.push(n);
    noeuds.forEach(function (t) {
      t.nodeValue = t.nodeValue
        .replace(/[ \u00a0]+([:»])/g, "\u00a0$1")
        .replace(/[ \u00a0]+([;?!])/g, "\u202f$1")
        .replace(/«[ \u00a0]+/g, "«\u00a0")
        .replace(/([A-Za-zÀ-ÿ])'([A-Za-zÀ-ÿ])/g, "$1\u2019$2");
    });
  }

  /* ---------- Lot 40 : pages de cours illustrées (bandeau gravé, phases, ornements) ---------- */
  var ROMAINS = { "je montre": "I", "on fait ensemble": "II", "tu fais seul": "III" };
  var PICTO_JOUR = { 1: "stage", 2: "telephone", 3: "ticket", 4: "fenetre", 5: "reseau", 6: "windows", 7: "courriel", 8: "ecran", 9: "materiel", 10: "revision" };
  function initCours() {
    var main = document.querySelector("main"), prose = main && main.querySelector(".prose");
    if (!prose) return;
    var mj = /stage\/j(\d+)\.html$/.exec(location.pathname), meta = document.querySelector("[data-module-meta]");
    var num = null, nom = null, legende = "";
    var ms = /stage\/(outils|revision|tickets|glossaire|index\.html$|$)/.exec(location.pathname);
    var PAGES_PREPA = { outils: ["Outils", "atelier"], revision: ["Révision", "revision"], tickets: ["Tickets", "ticket"], glossaire: ["Glossaire", "modules"] };
    if (mj) { num = (+mj[1] < 10 ? "0" : "") + mj[1]; nom = PICTO_JOUR[+mj[1]]; legende = "Jour"; }
    else if (ms) { var pp = PAGES_PREPA[ms[1]] || ["Programme", "stage"]; num = pp[0]; nom = pp[1]; legende = "Prépa stage"; }
    else if (meta && window.IT_MODULES) {
      var mods = window.IT_MODULES.modules, id = meta.getAttribute("data-module-meta");
      for (var i = 0; i < mods.length; i++) if (mods[i].id === id) { num = "M" + (i < 9 ? "0" : "") + (i + 1); nom = mods[i].domaine; legende = "Module"; }
    }
    if (!num) return;
    document.body.classList.add("page-cours");
    var h1 = prose.querySelector("h1"), kicker = h1 && h1.previousElementSibling;
    var b = el("div", { "class": "bandeau", "aria-hidden": "true" });
    var paths = ICONS[nom] || ICONS.modules;
    b.innerHTML = '<svg class="bandeau-svg" viewBox="0 0 720 150" preserveAspectRatio="xMinYMid meet" focusable="false">'
      + '<defs><pattern id="bd-h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" class="bd-hachure"/></pattern></defs>'
      + '<text class="bd-leg" x="4" y="20">' + legende.toUpperCase() + '</text>'
      + '<text class="bd-num' + (/^\d|^M\d/.test(num) ? '' : ' bd-mot') + '" x="0" y="' + (/^\d|^M\d/.test(num) ? 138 : 122) + '">' + num + '</text>'
      + '<line class="bd-filet" x1="250" y1="75" x2="560" y2="75"/><line class="bd-filet fin" x1="250" y1="81" x2="560" y2="81"/>'
      + '<circle class="bd-rond-h" cx="640" cy="75" r="62" fill="url(#bd-h)"/><circle class="bd-rond" cx="640" cy="75" r="62"/><circle class="bd-rond fin" cx="640" cy="75" r="54"/>'
      + '<g class="bd-picto" transform="translate(604 39) scale(3)">' + paths + '</g>'
      + '<text class="bd-orn" x="405" y="62" text-anchor="middle">✣</text></svg>';
    prose.insertBefore(b, kicker && kicker.classList.contains("kicker") ? kicker : h1);
    // Les filets partent après le numéro : leur départ dépend de sa largeur réelle (« 05 » contre « M04 »).
    function placerFilets() {
      var t = b.querySelector(".bd-num"), w = 0;
      try { w = t.getComputedTextLength(); } catch (e) { w = 0; }
      if (!w) w = num.length * 80;
      var x1 = Math.min(Math.round(w + 30), 470);
      Array.prototype.forEach.call(b.querySelectorAll(".bd-filet"), function (l) { l.setAttribute("x1", x1); });
      b.querySelector(".bd-orn").setAttribute("x", Math.round((x1 + 560) / 2));
    }
    placerFilets();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(placerFilets);
    // Lettrine seulement si le chapeau commence par une lettre (pas par « « » ni un chiffre).
    var lead = prose.querySelector(":scope > .lead");
    if (lead && /^\s*\p{L}/u.test(lead.textContent)) document.body.classList.add("lettrine");
    Array.prototype.forEach.call(prose.querySelectorAll(".phase"), function (ph) {
      var r = ROMAINS[ph.textContent.trim().toLowerCase()];
      if (r) { ph.setAttribute("data-romain", r); ph.classList.add("phase-bande"); }
    });
    ["quiz", "memo"].forEach(function (id) {
      var h = document.getElementById(id);
      if (h && h.tagName === "H2") h.parentNode.insertBefore(el("p", { "class": "ornement-sep", "aria-hidden": "true" }, "✣  ✣  ✣"), h);
    });
  }

  /* ---------- Tableaux : sur mobile, chaque ligne devient une carte (étiquettes tirées de l'en-tête) ---------- */
  function initTableaux() {
    var tables = document.querySelectorAll("main .table-wrap > table");
    Array.prototype.forEach.call(tables, function (t) {
      var ths = t.querySelectorAll("thead th");
      if (!ths.length || t.querySelector("tbody th")) return;
      var noms = Array.prototype.map.call(ths, function (th) { return th.textContent.replace(/\s+/g, " ").trim(); });
      Array.prototype.forEach.call(t.querySelectorAll("tbody tr"), function (tr) {
        Array.prototype.forEach.call(tr.children, function (td, i) { if (noms[i]) td.setAttribute("data-label", noms[i]); });
      });
      t.parentNode.classList.add("empile");
    });
    // En-tête collant sur ordinateur, seulement pour les tableaux qui tiennent dans la colonne
    // (un conteneur qui défile horizontalement empêcherait l'en-tête de coller à l'écran).
    function coller() {
      Array.prototype.forEach.call(document.querySelectorAll("main .table-wrap"), function (w) {
        w.classList.remove("colle");
        var t = w.querySelector("table");
        if (t && t.querySelector("thead") && t.offsetWidth <= w.clientWidth + 1 && w.querySelectorAll("tbody tr").length > 3) w.classList.add("colle");
      });
    }
    coller();
    var minuterie;
    window.addEventListener("resize", function () { clearTimeout(minuterie); minuterie = setTimeout(coller, 200); });
  }

  /* ---------- Notes en marge : sur grand écran, les sources et les « à vérifier sur place » d'un module passent dans la marge ---------- */
  function initMarge() {
    var main = document.querySelector("main");
    if (!main || !document.querySelector("[data-module-suite]") || !window.matchMedia) return;
    var notes = Array.prototype.slice.call(main.querySelectorAll(".prose > .callout.source, .prose > .callout.umons:not([data-titre])"));
    var places = notes.map(function (n) { var c = document.createComment("note"); n.parentNode.insertBefore(c, n); return c; });
    var mq = window.matchMedia("(min-width: 75rem)");
    function appliquer() {
      notes.forEach(function (n, i) {
        if (mq.matches) {
          var h = places[i].previousElementSibling;
          while (h && h.tagName !== "H2") h = h.previousElementSibling;
          if (!h) return;
          var cible = h.nextElementSibling;
          while (cible && cible.classList.contains("en-marge")) cible = cible.nextElementSibling;
          h.parentNode.insertBefore(n, cible);
          n.classList.add("en-marge");
        } else {
          places[i].parentNode.insertBefore(n, places[i].nextSibling);
          n.classList.remove("en-marge");
        }
      });
    }
    appliquer();
    if (mq.addEventListener) mq.addEventListener("change", appliquer); else if (mq.addListener) mq.addListener(appliquer);
  }

  /* ---------- Quiz : brouillon des questionnaires fixes, score et correction fermée ---------- */
  function renderQuiz(box, quiz, focus) {
    var id = box.getAttribute("data-quiz");
    var cleScore = "quiz." + id + (quiz.sujet ? "." + quiz.sujet : "");
    var cleBrouillon = quiz.tirage ? null : "quiz-brouillon." + id;
    var signature = cleBrouillon && JSON.stringify(quiz.questions.map(function (q) { return [q.q, q.options]; }));
    box.classList.add("quiz");
    render(quiz.questions, false, focus);

    function lireBrouillon() {
      if (!cleBrouillon) return [];
      try {
        var lu = JSON.parse(store.get(cleBrouillon) || "null");
        if (lu && lu.signature === signature && Array.isArray(lu.choix)) return lu.choix;
      } catch (e) { /* ignorer un ancien brouillon illisible */ }
      return [];
    }

    function render(questions, erreurs, prendreFocus) {
      var n = questions.length, brouillon = erreurs ? [] : lireBrouillon();
      box.textContent = "";
      box.classList.remove("corrige", "complet");
      var tete = el("div", { "class": "quiz-tete" });
      tete.appendChild(el("p", { "class": "quiz-surtitre" }, "Quiz · " + n + " question" + (n > 1 ? "s" : "")));
      var titre = el("h3", { tabindex: "-1" }, erreurs ? "Reprendre les questions ratées" : quiz.titre || "Questionnaire");
      tete.appendChild(titre);
      var compte = el("p", { "class": "quiz-compte" });
      var barre = el("div", { "class": "quiz-barre", "aria-hidden": "true" });
      var jauge = el("span");
      barre.appendChild(jauge);
      tete.appendChild(compte);
      tete.appendChild(barre);
      box.appendChild(tete);

      var form = el("form", { novalidate: "" });
      var cartes = questions.map(function (qu, i) {
        var fs = el("fieldset", { "class": "q-carte" });
        var lg = el("legend");
        lg.appendChild(el("span", { "class": "q-num" }, String(i + 1)));
        lg.appendChild(el("span", { "class": "q-texte" }, qu.q));
        fs.appendChild(lg);
        qu.options.forEach(function (opt, j) {
          var label = el("label", { "class": "opt" });
          var input = el("input", { type: "radio", name: "q" + i, value: String(j) });
          input.checked = brouillon[i] === j;
          label.appendChild(input);
          label.appendChild(el("span", { "class": "lettre", "aria-hidden": "true" }, String.fromCharCode(65 + j)));
          label.appendChild(el("span", { "class": "opt-texte" }, opt));
          fs.appendChild(label);
        });
        form.appendChild(fs);
        return fs;
      });
      function reponses() {
        return cartes.map(function (carte) {
          var choix = carte.querySelector("input:checked");
          return choix ? +choix.value : null;
        });
      }
      function rendreCompteur(choix) {
        var faites = choix.filter(function (v) { return v !== null; }).length;
        compte.textContent = faites + " / " + n + " répondue" + (faites === 1 ? "" : "s");
        jauge.style.width = Math.round(faites / n * 100) + "%";
        box.classList.toggle("complet", faites === n);
      }
      rendreCompteur(reponses());
      form.addEventListener("change", function () {
        var choix = reponses();
        rendreCompteur(choix);
        if (cleBrouillon && !erreurs) store.set(cleBrouillon, JSON.stringify({ signature: signature, choix: choix }));
      });

      var actions = el("div", { "class": "actions" });
      var submit = el("button", { type: "submit", "class": "btn" }, "Corriger");
      var out = el("p", { "class": "score", "aria-live": "polite", tabindex: "-1" });
      var prev = !erreurs && store.get(cleScore);
      if (prev) out.textContent = "Dernier score : " + prev + ".";
      actions.appendChild(submit);
      actions.appendChild(out);
      form.appendChild(actions);
      box.appendChild(form);
      if (prendreFocus) {
        titre.focus({ preventScroll: true });
        box.scrollIntoView({ block: "start" });
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (box.classList.contains("corrige")) return;
        var choix = reponses();
        var manquantes = choix.filter(function (v) { return v === null; }).length;
        if (manquantes) {
          out.textContent = "Réponds à toutes les questions (" + manquantes + " restante" + (manquantes > 1 ? "s" : "") + ").";
          cartes[choix.indexOf(null)].querySelector("input").focus();
          return;
        }
        var aRevoir = questions.filter(function (qu, i) {
          var fs = cartes[i], ok = choix[i] === qu.reponse;
          Array.prototype.forEach.call(fs.querySelectorAll(".opt"), function (lab, j) {
            lab.querySelector("input").disabled = true;
            if (j === choix[i]) lab.classList.add(ok ? "bon" : "faux");
          });
          fs.classList.add(ok ? "q-bon" : "q-faux");
          fs.appendChild(el("span", { "class": "q-tampon", "aria-hidden": "true" }, ok ? "Juste" : "À revoir"));
          var v = el("p", { "class": "verdict " + (ok ? "bon" : "faux") });
          v.appendChild(icon(ok ? "check" : "close"));
          v.appendChild(document.createTextNode(ok ? "Bonne réponse." : "Pas tout à fait."));
          fs.appendChild(v);
          var d = el("details", { "class": "correction" });
          d.appendChild(el("summary", null, "Voir la correction"));
          d.appendChild(el("p", null, "Réponse : " + qu.options[qu.reponse]));
          if (qu.explication) d.appendChild(el("p", null, qu.explication));
          if (qu.jour) {
            var lien = el("p");
            lien.appendChild(el("a", { href: "j" + qu.jour + ".html#memo" }, "Relire la fiche du jour " + qu.jour));
            d.appendChild(lien);
          }
          fs.appendChild(d);
          return !ok;
        });
        var score = n - aRevoir.length, txt = score + " / " + n;
        if (!erreurs) {
          store.set(cleScore, txt);
          if (cleBrouillon) store.del(cleBrouillon);
        }
        box.classList.add("corrige");
        submit.remove();
        out.textContent = "Score : " + txt + ".";
        var grand = el("p", { "class": "score-grand", "aria-hidden": "true" });
        var gN = el("span", { "class": "score-n" }, String(score));
        grand.appendChild(gN);
        grand.appendChild(document.createTextNode(" / " + n));
        actions.insertBefore(grand, out);
        if (!mouvementReduit() && score > 0) {
          var t0 = null;
          function pas(t) {
            if (t0 === null) t0 = t;
            var k = Math.min(1, (t - t0) / 700);
            gN.textContent = String(Math.round(score * (1 - Math.pow(1 - k, 3))));
            if (k < 1) requestAnimationFrame(pas);
          }
          gN.textContent = "0";
          requestAnimationFrame(pas);
        }
        if (aRevoir.length) {
          var reprise = el("button", { type: "button", "class": "btn" }, "Reprendre mes erreurs");
          reprise.addEventListener("click", function () { render(aRevoir, true, true); });
          actions.appendChild(reprise);
        }
        var retry = el("button", { type: "button", "class": "btn ghost" }, erreurs ? "Recommencer le quiz complet" : "Recommencer");
        retry.addEventListener("click", function () { render(quiz.questions, false, true); });
        actions.appendChild(retry);
        out.focus();
      });
    }
  }

  function initQuizzes() {
    var all = window.IT_QUIZZES || {};
    Array.prototype.forEach.call(document.querySelectorAll("[data-quiz]"), function (box) {
      var quiz = all[box.getAttribute("data-quiz")];
      if (quiz) renderQuiz(box, quiz, false);
    });
  }

  /* ---------- Reprise : dernière section vue sur une page de jour (it.reprise) ---------- */
  function titreSection(h) {
    var c = h.cloneNode(true);
    Array.prototype.forEach.call(c.querySelectorAll(".sec, .duree"), function (n) { n.remove(); });
    var t = c.textContent.replace(/\s+/g, " ").trim();
    if (t.length > 42) t = t.slice(0, 40).replace(/\s\S*$/, "") + "…";
    return (h.getAttribute("data-sec") ? "§" + h.getAttribute("data-sec") + " " : "") + "« " + t + " »";
  }
  function initReprise() {
    var m = /stage\/j(\d+)\.html$/.exec(location.pathname);
    if (!m || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (!e.isIntersecting) return;
        store.set("reprise", JSON.stringify({ jour: +m[1], url: "stage/j" + m[1] + ".html#" + e.target.id, titre: titreSection(e.target) }));
      });
    }, { rootMargin: "0px 0px -70% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll("main h2[id]"), function (h) { io.observe(h); });
  }

  /* ---------- Recherche rapide (/, Ctrl+K, bouton de l'en-tête) ----------
     Index : assets/recherche.js (généré par outils/index-recherche.mjs), chargé à la première ouverture. */
  var R = null;
  var GROUPES = ["Commandes", "Exercices", "Notions", "Glossaire", "Modules", "Atelier"];
  var EXEMPLES = ["dns", "mot de passe", "bips", "gpupdate", "priorité", "appel simulé"];
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[‘’ʼ]/g, "'"); } // apostrophe typographique = apostrophe droite
  function chargerIndex(cb) {
    if (window.IT_RECHERCHE) return cb(true);
    var sc = el("script", { src: root + "assets/recherche.js" });
    sc.onload = function () { cb(!!window.IT_RECHERCHE); };
    sc.onerror = function () { cb(false); };
    document.head.appendChild(sc);
  }
  function construireRecherche() {
    var voile = el("div", { "class": "rech-voile", hidden: "" });
    var dlg = el("div", { "class": "rech", role: "dialog", "aria-modal": "true", "aria-label": "Rechercher dans la plateforme" });
    var champ = el("div", { "class": "rech-champ" });
    champ.appendChild(icon("search"));
    var lab = el("label", { "class": "sr-only", "for": "rech-q" }, "Rechercher une commande, une notion, un module, un exercice ou une panne");
    var input = el("input", { id: "rech-q", type: "search", role: "combobox", "aria-expanded": "true", "aria-controls": "rech-res", "aria-autocomplete": "list", autocomplete: "off", spellcheck: "false", placeholder: "Une commande, une notion, un exercice…" });
    var fermer = el("button", { type: "button", "class": "rech-fermer", "aria-label": "Fermer la recherche" }, "Échap");
    champ.appendChild(lab); champ.appendChild(input); champ.appendChild(fermer);
    var res = el("div", { "class": "rech-res", id: "rech-res", role: "listbox", "aria-label": "Résultats" });
    var statut = el("p", { "class": "sr-only", "aria-live": "polite" });
    var pied = el("p", { "class": "rech-pied", "aria-hidden": "true" });
    pied.innerHTML = "<span><kbd>↑</kbd><kbd>↓</kbd> naviguer</span><span><kbd>Entrée</kbd> ouvrir</span><span class=\"rech-local\">Index local, sans réseau</span>";
    dlg.appendChild(champ); dlg.appendChild(res); dlg.appendChild(pied); dlg.appendChild(statut);
    voile.appendChild(dlg);
    body.appendChild(voile);
    R = { voile: voile, input: input, res: res, statut: statut, fermer: fermer, options: [], actif: -1, opener: null };
    input.addEventListener("input", rendreResultats);
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); activer(R.actif + (e.key === "ArrowDown" ? 1 : -1)); }
      else if (e.key === "Enter" && R.actif >= 0 && R.options[R.actif]) { e.preventDefault(); R.options[R.actif].click(); }
    });
    voile.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); fermerRecherche(); }
      else if (e.key === "Tab") {
        var focusables = Array.prototype.filter.call(dlg.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href]:not([tabindex="-1"])'), function (n) { return n.getClientRects().length; });
        if (!focusables.length) { e.preventDefault(); return; }
        var position = focusables.indexOf(document.activeElement);
        if (e.shiftKey && position <= 0) { e.preventDefault(); focusables[focusables.length - 1].focus(); }
        else if (!e.shiftKey && (position < 0 || position === focusables.length - 1)) { e.preventDefault(); focusables[0].focus(); }
      }
    });
    voile.addEventListener("mousedown", function (e) { if (e.target === voile) fermerRecherche(); });
    fermer.addEventListener("click", fermerRecherche);
  }
  function activer(i) {
    var n = R.options.length;
    if (!n) { R.actif = -1; R.input.removeAttribute("aria-activedescendant"); return; }
    i = (i + n) % n;
    R.options.forEach(function (o, k) { o.setAttribute("aria-selected", k === i ? "true" : "false"); });
    R.actif = i;
    R.input.setAttribute("aria-activedescendant", R.options[i].id);
    R.options[i].scrollIntoView({ block: "nearest" });
  }
  function rendreResultats() {
    var q = norm(R.input.value.trim());
    R.res.textContent = ""; R.options = []; R.actif = -1;
    if (!q) {
      var vide = el("div", { "class": "rech-vide" });
      vide.appendChild(el("p", null, "Tape une commande, une notion, un exercice ou une panne. Par exemple :"));
      var ex = el("p", { "class": "rech-exemples" });
      EXEMPLES.forEach(function (x) {
        var b = el("button", { type: "button", "class": "rech-ex" }, x);
        b.addEventListener("click", function () { R.input.value = x; rendreResultats(); R.input.focus(); });
        ex.appendChild(b);
      });
      vide.appendChild(ex);
      R.res.appendChild(vide);
      R.statut.textContent = "";
      activer(-1);
      return;
    }
    var mots = q.split(/\s+/);
    var trouves = (window.IT_RECHERCHE || []).map(function (e) {
      var t = norm(e.t), hay = t + " " + norm(e.o) + " " + norm(e.m);
      for (var i = 0; i < mots.length; i++) if (hay.indexOf(mots[i]) < 0) return null;
      var k = mots.filter(function (m) { return t.indexOf(m) >= 0; }).length; // à score égal, le titre qui contient le plus de mots passe devant
      return { e: e, k: k, s: t.indexOf(q) === 0 ? 0 : t.indexOf(q) >= 0 ? 1 : k === mots.length ? 2 : 3 };
    }).filter(Boolean);
    var total = 0;
    GROUPES.forEach(function (g, gi) {
      var liste = trouves.filter(function (x) { return x.e.g === g; }).sort(function (a, b) { return a.s - b.s || b.k - a.k; }).slice(0, g === "Notions" ? 8 : 6);
      if (!liste.length) return;
      var grp = el("div", { role: "group", "aria-labelledby": "rech-g" + gi });
      grp.appendChild(el("p", { "class": "rech-groupe", id: "rech-g" + gi }, g));
      liste.forEach(function (x) {
        var o = el("a", { "class": "rech-item", role: "option", id: "rech-o" + R.options.length, href: root + x.e.u, tabindex: "-1", "aria-selected": "false" });
        o.appendChild(el("span", { "class": "rech-tag" }, x.e.tag));
        var txt = el("span", { "class": "rech-txt" });
        txt.appendChild(el("span", { "class": "rech-titre" + (x.e.g === "Commandes" ? " cmd" : "") }, x.e.t));
        txt.appendChild(el("span", { "class": "rech-orig" }, x.e.o));
        o.appendChild(txt);
        var idx = R.options.length;
        o.addEventListener("mousemove", function () { if (R.actif !== idx) activer(idx); });
        o.addEventListener("click", function () { fermerRecherche(true); });
        R.options.push(o);
        grp.appendChild(o);
        total++;
      });
      R.res.appendChild(grp);
    });
    if (!total) {
      var rien = el("div", { "class": "rech-vide" });
      rien.appendChild(el("p", null, "Rien pour « " + R.input.value.trim() + " ». Essaie « dns », « bips » ou « mot de passe »."));
      R.res.appendChild(rien);
    }
    R.statut.textContent = total ? total + " résultat" + (total > 1 ? "s" : "") : "Aucun résultat";
    activer(0);
  }
  function ouvrirRecherche(opener) {
    if (!R) construireRecherche();
    if (!R.voile.hidden) return;
    R.opener = opener || document.activeElement;
    R.voile.hidden = false;
    document.documentElement.classList.add("rech-ouverte");
    R.input.focus();
    chargerIndex(function (ok) {
      if (!ok) { R.res.textContent = ""; R.res.appendChild(el("p", { "class": "rech-vide" }, "L'index de recherche n'a pas pu être chargé.")); return; }
      rendreResultats();
    });
  }
  function fermerRecherche(navigation) {
    if (!R || R.voile.hidden) return;
    R.voile.hidden = true;
    document.documentElement.classList.remove("rech-ouverte");
    if (navigation !== true && R.opener && R.opener.focus) R.opener.focus();
  }
  function initRecherche() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-recherche]"), function (b) {
      b.addEventListener("click", function () { ouvrirRecherche(b); });
    });
    document.addEventListener("keydown", function (e) {
      var t = e.target, tag = t && t.tagName;
      var saisie = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable);
      if (saisie || e.altKey) return;
      if ((e.key === "/" && !e.ctrlKey && !e.metaKey) || ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K"))) {
        e.preventDefault();
        ouvrirRecherche(document.activeElement);
      }
    });
  }

  function initPlanEtude() {
    var seances = Array.prototype.slice.call(document.querySelectorAll(".plan-etude-seance"));
    if (!seances.length) return;
    function ouvrir(ancre) {
      var seance = seances.find(function (s) { return "#" + s.id === ancre; });
      if (seance) {
        var archives = seance.closest("[data-archives]");
        if (archives) archives.open = true;
        seance.open = true;
      }
    }
    if (location.hash && location.hash !== "#trente-minutes") ouvrir(location.hash);
    else {
      var date = new Date();
      var aujourdhui = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
      var seance = seances.find(function (s) { return s.getAttribute("data-date") === aujourdhui; });
      if (seance) seance.open = true;
    }
    window.addEventListener("hashchange", function () { ouvrir(location.hash); });
  }

  /* ---------- Démarrage ---------- */
  applyTheme(currentTheme());
  buildChrome();
  var transfert = document.querySelector("[data-transfert]");
  if (transfert) transfert.appendChild(progressionPortable(true));
  initSections();
  initCouvertures();
  initCours();
  initDone();
  initPlanEtude();
  renderProgress();
  initCopy();
  initTableaux();
  initMarge();
  initQuizzes();
  initApparition();
  initReprise();
  initRecherche();
  /* Après les autres scripts différés (jour.js, modules-ui.js…), qui construisent encore du texte. */
  if (document.readyState === "complete") initTypo(); else document.addEventListener("DOMContentLoaded", initTypo);

  window.IT = { store: store, el: el, icon: icon, picto: picto, isDone: isDone, renderProgress: renderProgress, repriseStage: repriseStage, renderQuiz: renderQuiz };
})();
