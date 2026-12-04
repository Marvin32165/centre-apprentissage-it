/* Atelier de relève : compare la priorité, sans noter la rédaction. */
(function () {
  "use strict";
  var IT = window.IT;
  if (!IT) return;
  document.querySelectorAll("form[data-releve]").forEach(function (form) {
    var cle = "releve." + form.dataset.releve;
    var correction = form.parentElement.querySelector("[data-priorite]");
    var choix = Array.from(form.querySelectorAll("input[type=radio]"));
    var lignes = Array.from(form.querySelectorAll("[data-ligne]"));
    var sauvegarde = form.querySelector("[data-sauvegarde]");
    var verdict = form.querySelector("[data-verdict]");
    var dernier = IT.store.get(cle) || "";
    try {
      var debut = JSON.parse(dernier || "{}");
      choix.forEach(function (bouton) { bouton.checked = bouton.value === debut.priorite; });
      lignes.forEach(function (champ, i) {
        if (debut.lignes && typeof debut.lignes[i] === "string") champ.value = debut.lignes[i].slice(0, champ.maxLength);
      });
      if (dernier) sauvegarde.textContent = "Brouillon retrouvé.";
    } catch (e) { /* Un brouillon mal formé n’empêche pas l’exercice. */ }

    function priorite() { return choix.find(function (b) { return b.checked; }); }
    function informer(texte) { if (sauvegarde.textContent !== texte) sauvegarde.textContent = texte; }
    form.addEventListener("input", function (e) {
      if (e.target.type === "radio") verdict.textContent = "";
      var p = priorite();
      var nouveau = JSON.stringify({ priorite: p ? p.value : null, lignes: lignes.map(function (champ) { return champ.value; }) });
      var actuel = IT.store.get(cle) || "";
      if (actuel !== dernier && actuel !== nouveau) {
        informer("Le brouillon a changé dans un autre onglet. Copie tes notes avant de recharger.");
        return;
      }
      if (!IT.store.set(cle, nouveau)) {
        informer("Brouillon non enregistré. Copie tes notes avant de quitter.");
        return;
      }
      dernier = nouveau;
      informer("Brouillon enregistré.");
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var p = priorite();
      if (!p) {
        verdict.textContent = "Choisis le dossier que tu traiterais en premier.";
        choix[0].focus();
        return;
      }
      verdict.textContent = p.value === correction.dataset.priorite
        ? "Ton choix correspond à la priorité proposée. Compare maintenant tes trois lignes au corrigé."
        : "Reconsidère le délai, le périmètre et le contournement avant d’ouvrir le corrigé.";
    });
    form.querySelector("[data-commandes]").hidden = false;
  });
})();
