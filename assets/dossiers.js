/* Brouillons des exercices. Le stockage commun les inclut dans le transfert de progression. */
(function () {
  "use strict";

  var IT = window.IT;
  var modele = document.querySelector("#modele-brouillon");
  if (!IT || !modele) return;

  document.querySelectorAll("[data-brouillon]").forEach(function (zone) {
    var cle = "dossiers." + zone.dataset.brouillon;
    var fragment = modele.content.cloneNode(true);
    var champ = fragment.querySelector("textarea");
    var statut = fragment.querySelector("[role=status]");
    var valeur = IT.store.get(cle) || "";
    champ.value = valeur;
    champ.setAttribute("aria-label", "Ma réponse · " + zone.parentElement.querySelector("h2").textContent);
    if (valeur) statut.textContent = "Brouillon retrouvé sur cet appareil.";

    function informer(texte) {
      if (statut.textContent !== texte) statut.textContent = texte;
    }

    champ.addEventListener("input", function () {
      var nouveau = champ.value;
      var actuel = IT.store.get(cle) || "";
      if (actuel !== valeur && actuel !== nouveau) {
        informer("Ce brouillon a changé dans un autre onglet. Copie ton texte avant de recharger la page.");
        return;
      }
      if (!IT.store.set(cle, nouveau)) {
        informer("Brouillon non enregistré. Copie ton texte avant de quitter.");
        return;
      }
      valeur = nouveau;
      informer(nouveau ? "Brouillon enregistré." : "Brouillon effacé.");
    });

    zone.appendChild(fragment);
  });
})();
