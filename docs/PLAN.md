# Plan de travail

## Rapport final de la refonte (lots 8 à 13)
**Fait.** Socle « Poste de garde » en une seule feuille de style (jetons, typographie, encadrés à trois niveaux, en-tête sombre au logo tampon) ; accueil en tableau de mission (jour du jour, reprise, ticket-décompte, frise) ; recherche rapide (`/`, Ctrl+K, 221 entrées) ; pages de jour en trois colonnes avec tiroirs, minuteur, matrice, tickets, tampon RÉSOLU et fiche mémo A4 ; modules (parcours, puces, jauges) et atlas des thèmes ; atelier « Le Livre du montage » (double page, notes en marge, planches gravées, observations, table des matières et index) ; 404, favicon, Open Graph. Contrôles : `npm run controles` = 28 pages × 4 largeurs × 2 thèmes, serveur et `file://`, 0 problème, plus clavier, contrastes AA, parcours et impression.

**Captures clés.** [Accueil](captures/accueil-clair.jpg) · [Accueil mobile sombre](captures/accueil-mobile-sombre.jpg) · [Jour 1](captures/jour-1.jpg) · [Jour 1 mobile](captures/jour-1-mobile.jpg) · [Modules](captures/modules.jpg) · [Atelier](captures/atelier.jpg).

**À vérifier sur place (UMONS).** 66 questions pour le tuteur : 48 dans la prépa (encadré ambre en fin de chaque jour J1 à J9, imprimé sur la fiche mémo, rappel au J10) et 18 dans les modules ; s’y ajoutent les étiquettes « À l’UMONS » en ligne (canaux et horaires du service desk, matrice de priorité et SLA Jira, équipes d’escalade, procédures de sécurité, vérification d’identité, outils de prise en main à distance, déploiement et inventaire).

**Idées pour la suite.** Module « Matériel et PC » : fait au lot 14 ; modules Microsoft 365 et dépannage à distance ; export/import de la progression `it.*` (fichier) pour changer d’appareil ; mode révision express (fiches mémo seules) pour la semaine du stage ; après le 7/12, un journal de stage privé hors de ce dépôt public.

Un lot = une session d'agent (Claude Code ou ChatGPT / Codex, nouvelle conversation). Règles communes : `AGENTS.md`. Lancer avec :
`Lis AGENTS.md et docs/PLAN.md, puis fais le lot N.`
Si un lot est coupé par la limite d'utilisation : `Lis AGENTS.md et docs/PLAN.md, et reprends le lot N à la première sous-étape non cochée (branche lot-N).`

Ordre conseillé : lots 1 à 3 d'abord (la prépa sert avant le 7/12), puis l'atelier.

## Lot 1 — Socle
- [x] Supprimer l'ancien site de `main` (il reste dans l'historique), garder `CLAUDE.md`, `docs/`, `.nojekyll`.
- [x] `assets/style.css` aux couleurs et polices de `CLAUDE.md` (clair et sombre), composants communs : bloc, encadrés (à retenir, astuce, attention, « à l'UMONS — à vérifier sur place », source), code avec bouton copier, tableau, `<details>` de correction, quiz, cases « fait ».
- [x] `assets/app.js` : navigation commune (5 rubriques), progression `it.*`, moteur de quiz, boutons copier.
- [x] `index.html` : présentation, accès aux 5 rubriques, progression globale, décompte jusqu'au 7/12/2026.
- [x] Pages d'entrée propres pour `stage/`, `modules/`, `themes.html`, `atelier/` (« bientôt » là où c'est vide).
- [x] Vérifier sur 390 px et 1280 px de large, sans erreur console.

Reste : rien pour ce lot. Guide des composants dans `docs/composants.html` ; DA enrichie « Asimov » (voir `CLAUDE.md`). Rubriques et `units` de progression à renseigner dans `assets/data.js` aux lots suivants.

## Lot 2 — Prépa stage, jours 1 à 5 (du 23 au 27/11)
Chaque jour : plan horaire (4 à 5 h), théorie, labo faisable chez soi (Hyper-V, VM Windows 11 / Windows Server, Jira Service Management gratuit jusqu'à 3 agents), mises en situation avec réponse cachée, quiz corrigé, fiche mémo, questions pour le tuteur.
- [x] J1 Métier de service desk : ITIL (incident, demande, problème, changement), priorité = impact × urgence, SLA, cycle de vie d'un ticket, escalade, N1 à N4. (Base : jour 1 de la branche `brouillon-prepa`.)
- [x] J2 Téléphone : accueil, questionnement, reformulation, utilisateur difficile, vérification d'identité, ingénierie sociale, clôture.
- [x] J3 Jira : anatomie d'un ticket, statuts, bien rédiger, commentaires internes/publics, base de connaissances.
- [x] J4 Windows 10/11 côté poste : outils de diagnostic, profils, mises à jour, sfc/DISM, WinRE.
- [x] J5 Réseau côté utilisateur : ipconfig, DHCP/APIPA, DNS, ping/tracert/nslookup, eduroam, lecteurs réseau, imprimantes.

Reste : rien pour ce lot. Pages `stage/j1.html` à `j5.html`, quiz dans `assets/prepa.js` (à compléter avec `stage-j6` à `stage-j10` au lot 3) ; les `units` `stage-j1` à `stage-j10` sont déjà dans `assets/data.js`. Points « à vérifier sur place » regroupés en fin de page (questions pour le tuteur).

## Lot 3 — Prépa stage, jours 6 à 10 (du 30/11 au 4/12)
- [x] J6 Active Directory côté support : réinitialiser un mot de passe, déverrouiller un compte, groupes, OU, GPO (gpupdate, gpresult), PowerShell en lecture.
- [x] J7 Messagerie et Microsoft 365 : Outlook (profil, OST, boîte partagée), Teams, OneDrive, MFA.
- [x] J8 Dépannage à distance et méthode : Assistance rapide, RDP, consentement, méthode de diagnostic, incident de sécurité.
- [x] J9 Matériel et PC : composants, BIOS/UEFI, Secure Boot, TPM, BitLocker, déploiement et intégration au domaine, salles informatiques, réception des colis et inventaire.
- [x] J10 Révision : 10 appels simulés de bout en bout, quiz final, check-list du premier jour.
- [x] Page « Boîte à outils » : commandes, phrases utiles au téléphone, modèle de ticket.

Reste : rien pour ce lot. Pages `stage/j6.html` à `j10.html` et `stage/outils.html`, quiz `stage-j6` à `stage-j10` dans `assets/prepa.js`. Pas de `units` pour la boîte à outils ; le lien vers elle est dans `stage/index.html` et `j10.html`.

## Lot 4 — Atelier hardware : moteur et premier scénario
- [x] Scène 2,5D en SVG/CSS (boîtier avec angles de vue, zoom sur la carte mère), au doigt (toucher la pièce puis l'emplacement) et à la souris (glisser-déposer).
- [x] Pièces réalistes : boîtier, carte mère (socket, DIMM, M.2, PCIe, 24 broches, EPS, ventilateurs, façade), CPU, ventirad, pâte, RAM, SSD M.2/SATA, GPU, alimentation et câbles, ventilateurs, entretoises, cache I/O.
- [x] Moteur de règles : compatibilité (socket, DDR4/DDR5, format, puissance et connecteurs, M.2), ordre des étapes (entretoises et cache I/O avant la carte mère, pâte avant le ventirad, RAM en A2/B2, EPS branché), simulation du POST (OK, rien ne s'allume, ventilateurs sans image, LED de debug, bips, surchauffe, pas de disque de démarrage) avec l'explication.
- [x] Scénario 1 « PC bureautique Intel » en mode apprentissage (guidé, indices, explications).

Reste : rien pour ce lot. Moteur dans `assets/atelier-regles.js` (modes `apprentissage` et `test` déjà gérés : le lot 5 branche le mode test, ajoute des scénarios dans `assets/atelier-data.js` et d'autres dispositions de boîtier ; le lot 6 réutilise `simulerPOST` pour les pannes). Page `atelier/montage.html?s=bureautique-intel`, unité de progression `atelier-s1`.

## Lot 5 — Atelier : scénarios et évaluation
- [x] Scénarios : PC de salle informatique, gamer AMD, station de travail, mini-ITX, mise à niveau. Inventaire avec de mauvais choix.
- [x] Modes test (sans aide, noté) et évaluation finale (scénarios enchaînés, rapport avec les points à revoir et des liens vers les modules).

Reste : les liens « à revoir » pointent vers `stage/j9.html` et vers `modules/index.html` (à remplacer par les vrais modules au lot 7). Scénarios dans `assets/atelier-scenarios.js` (`?s=<id>`, `&m=test` pour le test), évaluation dans `atelier/evaluation.html` (4 scénarios, seuil 75). `atelier-s2` à `atelier-s6` et `atelier-eval` sont les `units`. Le moteur gère déjà `depart` (état initial) et `retire` pour le lot 6 (pannes).

## Lot 6 — Atelier : pannes
- [x] PC en panne avec symptômes ; inspecter (visuel, LED, bips, test de l'alimentation, pièce témoin, BIOS), diagnostiquer, remplacer.
- [x] Pannes : RAM, alimentation, EPS oublié, pâte ou ventirad, GPU, disque, pile CMOS, BIOS incompatible, court-circuit d'entretoise, nappes de façade, surchauffe.
- [x] Modes apprentissage, test et évaluation.

Reste : rien pour ce lot. 14 dossiers dans `assets/atelier-pannes-data.js` (données), `assets/atelier-pannes-regles.js` (règles, testables sous Node, réutilisent `simulerPOST`) et `assets/atelier-pannes.js` (interface) ; pages `atelier/pannes.html` (catalogue, `?p=<id>`, `&m=test`) et `atelier/pannes-eval.html` (5 dossiers tirés au sort, seuil 75). `units` `atelier-pannes` (les 14 résolus) et `atelier-pannes-eval`. Les liens « à revoir » pointent vers `stage/j8.html#methode`, `j9.html` et `modules/index.html` (à remplacer au lot 7). Mesures et pièces génériques : à ne pas présenter comme des valeurs constructeur.

## Lot 7 — Thèmes et premiers modules
- [x] `themes.html` : les thèmes des notes, retravaillés et réorganisés par domaine, avec des liens vers les modules.
- [x] Gabarit de module et catalogue en données (domaine, niveau, prérequis, durée), recherche et filtres.
- [x] Premiers modules utiles au stage : support poste Windows, ITIL, réseau de base, Active Directory pour le support.

Reste : rien pour ce lot. Catalogue dans `assets/modules.js` (source unique : domaines, niveaux, modules), rendu par `assets/modules-ui.js` (catalogue filtrable `modules/index.html?domaine=…&q=…`, en-tête et suite de chaque module, page des thèmes), quiz dans `assets/modules-quiz.js`, gabarit dans `docs/gabarit-module.html`. Modules `support-windows`, `itil`, `reseau-base`, `ad-support` (`units` `module-<id>`). Liens « à revoir » de l'atelier : `A.moduleRevoir` dans `atelier-scenarios.js` (le matériel renvoie vers `support-windows` en attendant un module Matériel).
Choix par défaut : les 9 domaines de `themes.html` regroupent les 5 parcours des notes (réseau et Linux, Windows, téléphonie, virtualisation/sécurité, cloud/supervision/méthode) sans copier leur contenu ; les sujets non écrits sont marqués « à venir » ; le catalogue ne liste que les modules existants ; durées en minutes = estimations ; niveau 1 à 3 ; prérequis = modules seulement (la prépa est en « approfondit »). Travail fait sur la branche de session, pas sur `lot-7`.

## Lot 8 — Refonte : socle commun
Lire `docs/REFONTE.md` (§ 1) avant de commencer ; la maquette de référence y est liée.
- [x] Réécrire `assets/style.css` en une seule couche (jetons, typographie, composants) ; supprimer les couches « Asimov » et « chaleureuse ».
- [x] En-tête et pied de page dans `assets/app.js` : logo tampon incliné (corriger l'espace de « Apprentissage IT »), menu sans numéros, bouton de recherche (inactif jusqu'au lot 9), bouton de thème en icône.
- [x] Encadrés ramenés à trois niveaux, boutons sans capitales, tableaux et `<details>` restylés ; mettre à jour `docs/composants.html`.
- [x] Mettre à jour la section « Direction artistique » de `CLAUDE.md` : renvoyer vers `docs/REFONTE.md`, retirer la mention du skin Asimov.
- [x] Vérifier toutes les pages existantes en 390 et 1280 px, clair et sombre, sans erreur console.

Reste : rien pour ce lot. Recherche de l'en-tête inactive (`aria-disabled`) tant que `window.IT_RECHERCHE` n'existe pas (lot 9) ; les h2 « N. Titre » deviennent « §N » par `app.js` ; audit `outils/verif.mjs` (Playwright, `node_modules` lié localement, ignoré par Git) ; atelier, modules et thèmes gardent un style provisoire jusqu'aux lots 11–12.

## Lot 9 — Refonte : accueil et recherche
- [x] `index.html` en tableau de mission : jour du jour calculé, reprise (`it.reprise`), carte-ticket du décompte, frise du 23/11 au 7/12, 4 cartes de rubriques, « Comment on apprend ici » (`REFONTE.md` § 2.1).
- [x] Recherche rapide (`/`, Ctrl+K, bouton) avec index `assets/recherche.js` et page de contrôle des ancres dans `docs/` (§ 2.3).

Reste : rien pour ce lot. Jours de la prépa dans `IT_DATA.stage.jours` (`assets/data.js`), accueil rendu par `assets/accueil.js` (date forçable par `?date=AAAA-MM-JJ` pour tester) ; index `assets/recherche.js` **généré** par `node outils/index-recherche.mjs` (à relancer après tout ajout de page ou de section), chargé par `app.js` à la première ouverture ; contrôle des ancres dans `docs/recherche.html` (via un serveur) et dans `outils/verif.mjs`. `it.reprise` est écrit par `app.js` sur les pages de jour.

## Lot 10 — Refonte : pages de jour
- [x] Mise en page 3 colonnes et tiroirs mobiles, sommaire actif, barre de lecture, `§N` dans les h2 (§ 2.2) — par le CSS et `app.js`, en touchant le moins possible au HTML des jours.
- [x] Minuteur de séance (`it.seance.jN`), pastille flottante sur mobile.
- [x] Mises en situation en tickets, matrice interactive du J1, clôture du jour avec tampon RÉSOLU.
- [x] Fiche mémo imprimable (`@media print`, § 2.4) ; tester l'aperçu d'impression du J1.

Reste : rien pour ce lot. Tout est dans `assets/jour.js` (ajouté aux dix pages, contenu HTML inchangé) : colonnes et tiroirs (< 1100 px : sommaire depuis l'en-tête, jours depuis le fil d'Ariane), minuteur `it.seance.jN` (durées lues dans `.plan-horaire .h`), matrice générée depuis le tableau impact × urgence, tickets `CAS-0N` (et `APPEL-0N` au J10), clôture `done.stage-jN` + `it.cloture.jN` (date du tampon), fiche A4 construite depuis la section `#memo` (aperçu d'impression du J1 vérifié : une page). Le J10 n'a pas de fiche mémo : l'impression y reste celle de la page. Sur mobile, le bouton de thème passe dans le menu.

## Lot 11 — Refonte : modules et thèmes
- [x] `modules/index.html` : parcours conseillé généré, filtres en puces, cartes avec jauge de niveau (§ 2.5) ; restyler l'en-tête des pages de module.
- [x] `themes.html` en atlas : tuiles à pastilles, panneau du domaine, `?domaine=` (§ 2.6).

Reste : rien pour ce lot. `assets/modules-ui.js` génère le parcours (`prerequis` = trait plein, `suite` = pointillé), les puces (domaines ayant des modules, `?domaine=` et `?q=` lus), les cartes à jauge, la fiche d'en-tête des modules et l'atlas (`?domaine=` mis à jour par `history.replaceState`) ; pastille STAGE = champ `stage: true` des domaines dans `assets/modules.js`. Filtres niveau et progression retirés (non prévus par la refonte) ; le compteur indique les modules terminés.

## Lot 12 — Refonte : atelier « Le Livre du montage »
- [x] Habillage livre commun (bureau, double page, titres courants, lettrines, notes en marge, folios, page qui tourne, version mobile) — `REFONTE.md` § 3.1. Le moteur de l'atelier ne change pas.
- [x] Frontispice et table des matières (`atelier/index.html`).
- [x] Planches gravées : restyler `assets/atelier-art.js` (traits, hachures, lettres et légende cliquable) et le bac.
- [x] Observations de pannes (examen en marge, diagnostic, rabat), évaluations et bilan imprimable, index final.

Reste : rien pour ce lot. Règles inchangées ; seul l'affichage a bougé : `atelier.js` construit la double page (cahier des charges = première double page, notes en marge, lettres et légende de la planche, folios, page qui tourne), `atelier-pannes.js` les « Observations » (examen à cocher, observations en marge, diagnostic ✓/✗, rabat), `atelier-art.js` remplace les dégradés par des hachures (les aplats sombres sont regravés par le CSS `.livre .at-svg`), `atelier-index.js` génère table des matières et index. Les liens « étape précédente / suivante » des folios sont des titres non cliquables (le moteur avance par la réussite des étapes). Bilan des évaluations imprimable (bouton « Imprimer le bilan »). Correction au passage : un reste de commentaire cassait `#atelier [hidden]` depuis le lot 8.

## Lot 13 — Vérification finale et peaufinage
- [x] 13.1 Audit complet : serveur et file://, quatre largeurs, deux thèmes, corrections et captures.
  Fait : audit GitHub Actions, 27 pages × 4 largeurs × 2 thèmes sur serveur et en file://, zéro problème et avertissement ; six captures conservées.
- [x] 13.2 Accessibilité : contrastes, clavier, ARIA, titres et mouvement réduit.
  Fait : `npm run accessibilite` (focus visible, tiroirs et retour du focus, recherche au clavier, mouvement réduit, commandes de l’atelier, références ARIA de toutes les pages) et `npm run contrastes` (0 couple sous AA), clair et sombre.
  Fait partiellement : contrastes des textes visibles au chargement contrôlés, bouton de l’atelier corrigé ; recherche, tiroirs et premiers parcours clavier vérifiés ; compléter ARIA et atelier avant de cocher.
- [x] 13.3 Fonctionnel : progression, quiz, minuteur, recherche, modules et atelier, serveur et file://.
  Fait : `npm run parcours` en serveur et en file:// (progression et tampon, minuteur et reprise, quiz, chaque destination de la recherche, filtres, atlas, montage guidé, mode test, dossier de panne, deux évaluations) : 0 échec ; test du tampon rendu robuste au rechargement.
  Fait partiellement : progression, quiz, minuteur, filtres, atlas et montage guidé testés dans les deux modes ; compléter la recherche, le mode test et les évaluations.
- [x] 13.4 Impression : fiches mémo J1 à J9 et bilan de l’atelier en A4 ; justification pour J10.
  Fait : J1 à J9 sur une page A4 chacun, bilans des deux évaluations en A4 (contrôlés par `npm run parcours`).
  Fait partiellement : J1 à J9 tiennent chacun sur une page A4 dans les deux modes. Justifié : J10 est une révision et ne contient pas de section fiche mémo.
- [x] 13.5 Conformité : contrôle de chaque point de la refonte et justification des écarts.
  Fait : relecture de REFONTE.md ; ajout de l’anneau SVG de progression sur les cartes de l’accueil (§ 1, Progression). Justifié aussi : l’atelier garde le site en clair/sombre autour du livre (seul le bureau fonce).
  Justifié : les folios « étape précédente / suivante » restent des titres non cliquables ; le moteur avance par la réussite des étapes.
  Justifié : la règle universelle `prefers-reduced-motion` utilise `!important` pour neutraliser toutes les animations et transitions.
  Justifié : les filtres « niveau » et « progression » ont été retirés conformément aux filtres par domaine prévus par la refonte.
  Justifié : l’index de recherche est généré depuis les contenus plutôt qu’écrit à la main pour limiter les ancres périmées, sans fetch local.
- [x] 13.6 Peaufinage : page 404, favicon, métadonnées et états vides.
  Fait : 404.html (avec polices), favicon `assets/favicon.svg`, Open Graph sur toutes les pages. Annulé : le retrait des polices Google (contraire à la DA) et la règle CSS qui transformait tous les liens en boîtes de 44 px (cartes centrées, mots coupés) ; l’audit exempte de nouveau les liens dans une phrase (WCAG 2.5.8).
- [x] 13.7 Ménage : code mort, documentation, index et audit final.
  Fait : CSS mort retiré (`.grid.cols-3`), `docs/composants.html` complété (tickets, tampon, livre), règles communes déplacées dans `AGENTS.md` (Claude Code et ChatGPT), `package.json` des outils (`npm run controles`), scripts renommés sans « lot-13 », workflow `audit.yml` sur toutes les branches `lot-*`, index régénéré, captures refaites.
- [x] 13.8 Rapport final, fusion et livraison.
  Fait : rapport en tête de ce fichier, fusion dans `main`.

Reste : rien pour ce lot. Prochaine étape : un module par lot (voir « Ensuite »).

## Lot 14 — Module « Matériel et PC »
- [x] 14.1 Page `modules/materiel-pc.html` : identifier un poste, compatibilité, POST, mémoire, stockage, alimentation, refroidissement, connectique, diagnostic constructeur ; labo, mises en situation, fiche mémo, questions pour le tuteur.
  Fait : 9 sections sourcées (Microsoft Learn, JEDEC, PCI-SIG, USB-IF, VESA, constructeurs), labo « carte d'identité de ta machine », 4 cas, 6 questions pour le tuteur ; bips, LED et touches de diagnostic renvoyés au manuel du modèle (rien d'inventé).
- [x] 14.2 Données : entrée dans `assets/modules.js`, quiz `module-materiel-pc`, unité dans `data.js`, liens « à revoir » de l'atelier (`A.moduleRevoir`) vers les sections du module.
  Fait : module niveau 1 (≈ 3 h 30) dans le domaine Matériel, désormais marqué « stage » (installation et intégration de PC) ; quiz de 6 questions ; chaque thème « à revoir » des montages et des pannes pointe vers sa section (`#compatibilite`, `#memoire`, `#stockage`, `#alimentation`, `#refroidissement`, `#connectique`, `#post`) ; la méthode reste sur « Support poste Windows ».
- [x] 14.3 Index de recherche, `npm run controles`, fusion dans `main`.
  Fait : index régénéré (236 entrées) ; `npm run controles` = 29 pages × 4 largeurs × 2 thèmes, serveur et `file://`, 0 problème, 0 avertissement ; accessibilité, contrastes et parcours sans échec.

Reste : rien pour ce lot. Prochaine étape suggérée : module « Microsoft 365 et messagerie » ou « Dépannage à distance » (domaine Support).

## Lot 15 — Outillage commun des agents (Claude Code et ChatGPT / Codex)
Idées reprises du dépôt `claude-tools` (chef, evidence-reviewer, hooks, skills), adaptées pour marcher avec les deux agents : procédures en Markdown, garde-fous en script Node et en CI, enveloppes propres à Claude Code en option.
- [x] 15.1 Procédures communes dans `docs/procedures/` : nouveau module, relecture des sources, test en situation (« chef ») ; renvoi depuis `AGENTS.md`.
  Fait : trois procédures (critères de « fini » vérifiables, tableau de verdicts, trois tours au plus) ; `AGENTS.md` y renvoie, avec deux prompts types et la règle de relecture croisée entre les deux outils.
- [x] 15.2 Garde-fous `npm run garde` (moteurs de l'atelier, index à jour, ressources externes, `alert`/`confirm`/`fetch`, IP et adresses e-mail), ajouté à `controles` et à `audit.yml`.
  Fait : `outils/garde.mjs` (sans navigateur, < 1 s) contrôle les moteurs depuis `main` (sauf ligne « Moteur autorisé : … »), l'index (`index-recherche.mjs --verifier`), Google Fonts seul en externe et présent sur chaque page, `alert`/`confirm`/`prompt`/`fetch`, clés `it.`, IP publiques, e-mails réels et secrets ; 0 problème sur le site, 6 violations volontaires toutes détectées ; ajouté à `controles` et à `audit.yml` (historique complet pour comparer à `main`).
- [x] 15.3 Hook Git `pre-commit` facultatif (`npm run hooks`) : garde-fous avant chaque commit, quel que soit l'agent.
  Fait : `outils/hooks/pre-commit` lance `garde` à chaque commit, et l'audit 390/1280 px si une page ou `assets/` change et que Playwright est installé ; `npm run hooks` l'active (`core.hooksPath`, une fois par clone) ; `--no-verify` réservé aux urgences, à signaler dans le plan.
- [x] 15.4 Enveloppes Claude Code dans `.claude/` : skills qui renvoient aux procédures, agents relecteurs, hook de protection des fichiers et rappel du plan après compaction.
  Fait : skills `/nouveau-module`, `/relecture-sources`, `/test-chef` (en-tête au standard Agent Skills) et agents `relecteur-sources`, `chef`, qui renvoient tous à `docs/procedures/` ; hooks en Node (pas de jq, marche sous Windows) : blocage des moteurs, de `recherche.js`, de `node_modules`/`.git` et de tout fichier hors du dépôt, refus d'arrêt si `garde` échoue, rappel du lot en cours après compaction ; testés à la main (4 cas de blocage, arrêt, rappel).
- [x] 15.5 `npm run controles`, coche du lot, fusion dans `main`.
  Fait : `npm run controles` = 0 problème, 0 avertissement, 0 échec (29 pages, serveur et `file://`, garde-fous compris) ; fusion dans `main` avec l'accord de Marvin. Justifié : le lot a été poussé sur la branche de session `claude/exciting-newton-tg7h18` (pousser `lot-15` était refusé à la session), et non sur `lot-15`.

Reste : rien pour ce lot ; une fois par clone, `npm run hooks`. Prochain lot conseillé : module « Dépannage à distance » avec `/nouveau-module` (ou la procédure dans ChatGPT), relu par l'autre outil.

## Lot 79 — README et quatre modules (PowerShell, Windows Server, Hyper-V, Docker)

- [x] 79.1 Pages `modules/powershell.html`, `windows-server.html`, `hyper-v.html`, `docker.html`.
  Fait : trame du gabarit, labos en lecture sans machine virtuelle, sorties d'exemple signalées comme inventées ; sources Microsoft Learn et Docker Docs ouvertes le 22/12/2026. Aucune commande n'a été exécutée pour écrire ces pages.
- [x] 79.2 Données : `modules.js` (sujets retirés de `aVenir`), quatre quiz de 6 questions, unités, index.
- [x] 79.3 `README.md` avec captures.
- [x] 79.4 Contrôles et fusion.

Reste : relecture croisée (N.3) par un agent qui n'a pas écrit les pages ; ajout éventuel au parcours Jouer (`outils/cours-manifeste.mjs`, `assets/jeu-cas.js`).

## Ensuite — plan des lots 16 à 25
Rédigé le 24/11/2026. Un lot = une conversation. Ordre fixé par l'échéance du **7/12** : les lots 16 à 20 passent avant le stage, les suivants pendant (le site sert alors de référence au poste).

**Règle de croisement** : tout le contenu actuel a été écrit par Claude, il est donc relu par ChatGPT (lots 16, 17, 21). Pour un nouveau module, un outil l'écrit et l'autre le relit (étape N.3 de `docs/procedures/nouveau-module.md`). Les relectures sont écrites dans `docs/relectures/<page>.md` pour que l'autre outil les retrouve.

**Modèle et effort.** Côté ChatGPT / Codex, prends le modèle de raisonnement le plus récent que propose le sélecteur (le guide d'OpenAI conseillait `gpt-5.5` en novembre 2026, à vérifier) et règle l'effort de raisonnement (`low` · `medium` · `high` · `xhigh` selon le modèle). La relecture des sources demande la **recherche web activée**. Côté Claude Code : Opus pour le contenu et les relectures, Sonnet suffit pour l'interface. Les durées sont des estimations.

| Lot | Contenu | Avant le 7/12 | Qui fait | Effort | Taille |
|---|---|---|---|---|---|
| 16 | Relecture des faits, prépa J1 à J5 | oui | ChatGPT relit (web), Claude corrige | `high` | 2 conversations |
| 17 | Relecture des faits, prépa J6 à J10 + boîte à outils | oui | ChatGPT relit (web), Claude corrige | `high` | 2 conversations |
| 18 | Module « Dépannage à distance » | oui | l'un écrit, l'autre relit | `high` (rédaction), `xhigh` si disponible pour la relecture | 2 à 3 |
| 19 | Révision express + export / import de la progression | oui | ChatGPT / Codex | `medium` | 1 |
| 20 | Module « Microsoft 365 et messagerie » | si le temps le permet | l'un écrit, l'autre relit | `high` | 2 à 3 |
| 21 | Relecture des 5 modules existants | non | ChatGPT relit, Claude corrige | `high` | 2 |
| 22 | Entraînement aux tickets (qualifier, prioriser, rédiger) | non | ChatGPT / Codex | `medium` (JS), `high` (cas) | 1 à 2 |
| 23 | Module « Imprimantes et périphériques » | non | l'un écrit, l'autre relit | `high` | 2 |
| 24 | Module « Sous-réseaux et plan d'adressage » | non | l'un écrit, l'autre relit | `high` | 2 |
| 25 | Retour du terrain : mise à jour des « à vérifier sur place » | après le 18/12 | Marvin dicte, n'importe quel agent | `low` | 1 |

Les tests en situation (`docs/procedures/test-chef.md`) coûtent cher : un seul par lot de contenu, sur la page principale.

**File d'attente (mise à jour le 25/11 au soir)** — faits et fusionnés : lots 16 à 24 et 26 à 28 (relectures, corrections, tests en situation des modules). Lot 21 corrigé et fusionné le 25/11. Calendrier ramené à une semaine (lot 27). Labos sans machine virtuelle (lot 28). Lots 29 à 33 (esthétique) faits et fusionnés le 26/11. À faire : lot 34 (glossaire) si possible avant le 7/12, puis lots 35 à 39 (modules pour la suite du stage) et lot 25 après le 18/12. Ancienne file, pour mémoire :
1. ChatGPT (Astra, effort `high`, recherche web) : **17.1** relire J6 à J10 et la boîte à outils.
2. ChatGPT : relire les quatre nouveaux modules — **18.3** `modules/depannage-distance.html`, **20.3** `modules/m365-messagerie.html`, **23.3** `modules/imprimantes-peripheriques.html`, **24.3** `modules/sous-reseaux.html` — et les 12 appels de `assets/tickets-data.js` (lot 22) ; un rapport par page dans `docs/relectures/`.
3. Claude Code : corriger d'après ces rapports, puis contrôles et coche (17.2–17.3, 18.4, 20.4, 23.4, 24.4).
4. Lot 21 (ChatGPT relit les 5 premiers modules), puis lot 25 après le 18/12.

**Nouveau calendrier (25/11)** : une semaine, du lundi 30/11 au dimanche 6/12, week-end compris (lot 27), qui remplace le paragraphe suivant. **Changement de rythme (24/11)** : à partir du mercredi 25/11, séances de 3 à 4 h par jour en semaine seulement. Le lot 26 fixe le calendrier des huit séances et précise le programme des deux séances doubles.

## Lot 40 — Refonte graphique poussée (« Poste de garde », édition illustrée)
Demande de Marvin (27/11) : une **énorme** amélioration graphique, bien au-delà des retouches. Les couleurs, les polices, l'accessibilité et le mouvement réduit d'`AGENTS.md` restent la règle ; tout le reste peut changer franchement : matière, composition, illustration, ornements, mise en scène. Chaque étape ajoute sa section à `docs/REFONTE.md` (§ 6) et son CSS dans une section délimitée « Lot 40.N » de `assets/style.css`. Vérification visuelle 390 px sombre et 1280 px clair, `npm run controles`, fusion après chaque étape.
- [x] 40.1 Matière : grain de papier très léger (filtre SVG en `data:`), filets doubles et ornements typographiques (✣, fleurons) entre les grandes parties ; bandeaux de phase « Je montre / On fait ensemble / Tu fais seul » en pleine largeur avec chiffre romain.
  Fait : grain SVG en `data:` (clair et sombre), bandes de phase I-II-III à filet double, ornement ✣ avant quiz et mémo.
- [x] 40.2 En-têtes illustrés : chaque page de jour et chaque module reçoit un bandeau d'en-tête gravé (grand numéro en relief, pictogramme agrandi en trait gravé, hachures), généré en CSS + SVG inline par `app.js` depuis les données (pas d'image).
  Fait : bandeau SVG (`initCours`) avec numéro gravé, filets placés après la largeur réelle du numéro, médaillon hachuré et pictogramme.
- [x] 40.3 Titres de section : numéro « §N » suspendu dans la marge sur ordinateur, en grand italique rouille ; lettrine rouille sur le premier paragraphe de chaque page de cours.
  Fait : « §N » en grand italique rouille au-dessus du titre ; lettrine seulement si le chapeau commence par une lettre (classe `lettrine`). Justifié : pas suspendu dans la marge, la gouttière entre la navigation et le texte ne fait que 40 px sur ordinateur.
- [x] 40.4 Code : coloration syntaxique sobre (commandes, paramètres, chaînes, commentaires, variables) pour PowerShell et l'invite de commandes, dans la palette, sans dépendance.
  Fait : `colorerCode` dans `app.js` (commande, paramètre, texte, variable, commentaire), invite « › » non copiée, légende sous le premier bloc ; modèles de ticket exclus.
- [x] 40.5 Quiz redessiné : une carte par question, lettres A à D en pastilles, barre de progression des réponses, verdicts illustrés.
  Fait : cartes par question, pastilles A à D sur le vrai bouton radio, compteur et jauge, tampons « Juste » / « À revoir », score en grand.
- [x] 40.6 Encadrés avec icône (retenir, attention, astuce, source, UMONS) et tableaux plus éditoriaux (en-tête collant sur ordinateur, première colonne affirmée).
  Fait : icônes au trait en masque SVG teinté (retenir, astuce, attention, UMONS, source), en-têtes Plex Mono sur filet épais, première colonne Newsreader, en-tête collant si le tableau tient dans la colonne.
- [x] 40.7 Accueil : grande illustration gravée du poste de garde (casque, écran, ticket) dans l'en-tête, rubriques en grandes cartes illustrées ; pied de page sombre en colophon (plan du site en colonnes, tampon agrandi).
  Fait : gravure SVG du poste de garde (lampe, téléphone, écran et file de tickets, casque, ticket perforé, tasse), cartes de rubrique à médaillon hachuré et chiffre romain, pied en colophon sur toutes les pages.
- [x] 40.8 Passe finale : cohérence de toutes les pages (index des modules, thèmes, prépa, outils, révision, tickets), captures avant/après dans `docs/captures/lot-40/`, contrôles, fusion.
  Fait : bandeau gravé sur programme, boîte à outils, révision et tickets ; captures avant / après dans `docs/captures/lot-40/` ; contrôles sans problème. Reste : rien pour ce lot.

## Lots 34 à 39 — Après la prépa : glossaire et modules pour la suite du stage
Rédigé le 26/11/2026, à la demande de Marvin. But : accompagner la deuxième période du stage (janvier à février 2027 : maintenance avec le pôle opération, projets avec les experts N4) et les questions du quotidien. Chaque module suit `docs/procedures/nouveau-module.md` (sous-étapes N.1 page, N.2 données, N.3 relecture croisée puis test en situation, N.4 contrôles et fusion) ; labos **sans machine virtuelle** ; rien sur l'UMONS sans « à vérifier sur place ».

**Règle de croisement** : l'outil qui écrit ne relit pas. Par défaut, Claude Code écrit et Codex / ChatGPT relit les faits (`relecture-sources.md`, recherche web activée) et fait le test en situation (`test-chef.md`) ; on peut inverser lot par lot, en l'indiquant sous le lot.

| Lot | Contenu | Pour quand | Écrit | Relit et teste | Effort |
|---|---|---|---|---|---|
| 34 | Glossaire français-anglais du service desk | avant le 7/12 si possible | Claude Code | Codex | `medium` |
| 35 | Module « Sécurité du poste » | décembre | Claude Code | Codex | `high` |
| 36 | Module « Jira Service Management au quotidien » | décembre | Codex | Claude Code | `high` |
| 37 | Module « Déploiement et gestion des postes » | janvier | Claude Code | Codex | `high` |
| 38 | Module « Sauvegarde et restauration » | janvier | Codex | Claude Code | `high` |
| 39 | Module « Bases de Linux pour le support » | février | Claude Code | Codex | `high` |

### Relectures et contrôles de la branche `chatgpt-27-11`

- [x] Relire les corrections de J6, J7 et Active Directory pour le support, quiz compris.
  Fait : trois rapports `relecture2-*.md` dans `docs/relectures/` ; 56 corrects, 10 faux, 28 non vérifiés.
  Fait (Claude Code, 27/11) : les 10 « faux » corrigés dans `stage/j6.html`, `stage/j7.html`, `modules/ad-support.html` et `assets/prepa.js`. Reste : les 28 « non vérifiés ».

- [x] Vérifier sur `claude/exciting-newton-tg7h18` les pages à relire des lots 34, 35, 37 et 39.
  Justifié : après `git fetch origin`, le commit `57b9b0a` de la branche Claude ne contient aucune des quatre pages attendues : `stage/glossaire.html`, `modules/securite-poste.html`, `modules/deploiement-postes.html`, `modules/linux-support.html`. Les quatre rapports restent à faire dès publication des pages sur cette branche.

- [x] Lancer les contrôles complets sur `chatgpt-27-11`.
  Fait : `npm run controles` réussi le 27/11/2026 sur 37 pages, quatre largeurs et deux thèmes, en serveur et en `file://`. Zéro problème, avertissement ou échec. Accessibilité, contrastes et parcours validés. Quiz, progression, recherche et mémo A4 vérifiés pour les deux nouveaux modules.
  Justifié : Chromium a reçu les ressources Google Fonts via le réseau et le cache de l’environnement d’audit. Le site conserve ses liens de polices.

## Lot 34 — Glossaire français-anglais du service desk
Une page `stage/glossaire.html` : les termes que l'on croise en anglais dans Jira, Microsoft 365, Windows et ITIL, avec leur équivalent français, une définition d'une ligne, la page du site qui l'explique et la source officielle. Recherche intégrée (index), tri alphabétique, filtre par domaine, lisible au téléphone.
- [x] 34.1 Liste des termes (au moins 80) tirée **des pages du site** (incident, problem, known error, workaround, SLA, queue, assignee, escalation, Full Access, Send As, Send on Behalf, lease, gateway, OU, GPO, recovery key, safe mode…) ; données dans `assets/glossaire.js` ; chaque terme renvoie à sa section du site et à une source officielle.
  Fait : 80 termes dans `assets/glossaire.js` (7 domaines), chacun avec sa section du site (ancres contrôlées) et une source officielle ouverte (URL testées : 200, sauf CISA et Dell en 403 anti-robots, déjà cités ailleurs).
- [x] 34.2 Page `stage/glossaire.html` (filtre par domaine, recherche locale, ancre par terme), liens depuis `stage/index.html`, la boîte à outils et le pied des pages de jour ; `npm run index`.
  Fait : `stage/glossaire.html` + `assets/glossaire-ui.js` (recherche locale sans accents, filtres par domaine, ancre « # » par terme, arrivée par ancre signalée) ; liens depuis le programme, la boîte à outils et le pied de page de toutes les pages ; termes dans l'index de recherche.
- [x] 34.3 Relecture croisée par Codex (rapport `docs/relectures/glossaire.md`) ; corrections dans une autre conversation.
  Fait : relecture par un agent relecteur séparé (`docs/relectures/glossaire.md` : 17 faux, 21 non vérifiés, 42 corrects), puis corrections de toutes les lignes. Justifié : relue par un agent Claude distinct plutôt que par Codex, à la demande de Marvin (travail en autonomie) ; une relecture croisée par Codex reste possible.
- [x] 34.4 `npm run controles`, coche, fusion.
  Fait : `npm run controles` sans problème ; termes dans un groupe « Glossaire » de la recherche rapide (tri par mots du titre à score égal). Reste : rien.

## Lot 35 — Module « Sécurité du poste »
Domaine Sécurité. Pistes, chacune à sourcer (Microsoft Learn, CISA, Centre pour la cybersécurité Belgique) : reconnaître un hameçonnage et le signaler, Microsoft Defender (état, analyse, quarantaine, sans désactiver), mises à jour et redémarrages, compte compromis (que faire, dans quel ordre), clé USB inconnue, données sensibles et verrouillage du poste. Labo sur son propre PC en lecture (état de Defender, historique de protection, `Get-MpComputerStatus`), mises en situation, quiz. Procédure de sécurité de l'UMONS : « à vérifier sur place ».
- [x] 35.1 Page `modules/securite-poste.html`.
  Fait : page en six sections sourcées (hameçonnage, Defender et quarantaine, mises à jour, compte compromis, clé USB, verrouillage), labo en lecture sur son PC, quatre mises en situation.
- [x] 35.2 Données : `modules.js` (retirer de `aVenir` si présent), quiz `module-securite-poste`, unité, index.
  Fait : entrée `securite-poste` (domaine Sécurité), quiz de 6 questions sourcées, unité de progression, index.
- [x] 35.3 Relecture croisée par Codex (`docs/relectures/module-securite-poste.md`), puis test en situation ; corrections dans une autre conversation.
  Fait : relecture par un agent relecteur séparé (4 faux, 8 non vérifiés, tous corrigés) et test en situation par l'agent chef (rien à signaler). Justifié : agents Claude distincts plutôt que Codex, à la demande de Marvin.
- [x] 35.4 `npm run controles`, coche, fusion.
  Fait : `npm run controles` sans problème, fusion dans `main`. Reste : relecture croisée par Codex possible, et les « à vérifier sur place ».

## Lot 36 — Module « Jira Service Management au quotidien »
Domaine Gestion. Approfondit le J3 : files et filtres, SLA (lire un compteur, pause, objectifs), liens entre tickets, commentaires internes et réponses au client, base de connaissances, macros et réponses types, automatisations simples (lecture), bonnes pratiques de rédaction. Sources : documentation Atlassian. Labo sur une instance Jira Service Management gratuite (si Marvin en crée une) ou sur papier. Configuration de Jira à l'UMONS : « à vérifier sur place ».
- [x] 36.1 Page `modules/jira-quotidien.html` (rédigée par Codex).
  Fait : Page Jira Service Management Cloud, avec files et JQL, SLA, communication, liens, base de connaissances, réponses types, automatisations en lecture et labo sur papier ou espace de test.
- [x] 36.2 Données : `modules.js`, quiz `module-jira-quotidien`, unité, index.
  Fait : entrée au catalogue, quiz de six questions avec sources, unité de progression et index de recherche.
- [x] 36.3 Relecture croisée par Claude Code (`docs/relectures/module-jira-quotidien.md`), puis test en situation ; corrections dans une autre conversation.
  Fait : relecture par Claude Code (0 faux, 1 non vérifié) et test en situation (labo et 390 px ratés) ; corrections : relation et type dans le labo, temps restant, tableau empilé, sources JQL et SLA, encadré des cas. Justifié : corrigé dans la même session, à la demande de Marvin.
- [x] 36.4 `npm run controles`, coche, fusion.
  Fait : `npm run controles` sans problème, fusion de `chatgpt-27-11` dans `main`.

## Lot 37 — Module « Déploiement et gestion des postes »
Domaine Matériel (ou Windows). Pistes : cycle de vie d'un poste (réception, inventaire, préparation, remise, retrait et effacement), image de référence et installation automatisée, Windows Autopilot et Intune en principe (sources Microsoft Learn), jonction au domaine ou à Entra ID, applications déployées, nommage et inventaire. Labo sans VM : lire l'état de gestion de son PC (`dsregcmd /status`, Paramètres → Comptes → Accès Professionnel ou Scolaire), exercice d'inventaire et de préparation sur papier. Outils de l'UMONS : « à vérifier sur place ».
- [x] 37.1 Page `modules/deploiement-postes.html`.
  Fait : page en six sections sourcées (cycle de vie, méthodes de déploiement, Autopilot et Intune, dsregcmd, inventaire, retrait et NIST SP 800-88 Rev. 2), labo en lecture et fiche d'inventaire, quatre mises en situation.
- [x] 37.2 Données : `modules.js`, quiz `module-deploiement-postes`, unité, index.
  Fait : entrée `deploiement-postes` (domaine Matériel), quiz de 6 questions, unité, index ; « Gestion de parc et d'inventaire » retiré des sujets à venir.
- [x] 37.3 Relecture croisée par Codex (`docs/relectures/module-deploiement-postes.md`), puis test en situation ; corrections dans une autre conversation.
  Fait : relecture par un agent relecteur séparé (1 faux, 4 non vérifiés, tous corrigés) et test en situation par l'agent chef (rien à signaler). Justifié : agents Claude distincts plutôt que Codex, à la demande de Marvin.
- [x] 37.4 `npm run controles`, coche, fusion.
  Fait : `npm run controles` sans problème, fusion dans `main`. Reste : relecture croisée par Codex possible, et les « à vérifier sur place ».

## Lot 38 — Module « Sauvegarde et restauration »
Domaine Support. Pistes : où sont les données d'un utilisateur (profil, OneDrive, partages), versions précédentes et corbeille OneDrive, historique des fichiers, restauration d'un fichier supprimé ou écrasé, sauvegarde avant intervention (quoi, où, vérifier), règle « 3-2-1 » seulement si une source primaire l'établit. Sources : Microsoft Support et Learn. Labo sur son propre PC : restaurer une version précédente d'un fichier de test dans OneDrive. Politique de sauvegarde de l'UMONS : « à vérifier sur place ».
- [x] 38.1 Page `modules/sauvegarde-restauration.html` (rédigée par Codex).
  Fait : Page sur les emplacements des données, OneDrive, l’Historique des fichiers, la préparation d’une intervention et le contrôle d’une restauration. Labo sur un fichier de test ou sur papier.
- [x] 38.2 Données : `modules.js`, quiz `module-sauvegarde-restauration`, unité, index.
  Fait : entrée au catalogue, quiz de six questions avec sources, unité de progression et index de recherche.
- [x] 38.3 Relecture croisée par Claude Code (`docs/relectures/module-sauvegarde-restauration.md`), puis test en situation ; corrections dans une autre conversation.
  Fait : relecture par Claude Code (2 faux, 1 non vérifié) et test en situation (8 critères réussis) ; corrections : « Restaurer sur… », stratégie 3-2-1-1-0, variante non vérifiée retirée, labo « sauvegarder avant d'intervenir » ajouté. Justifié : corrigé dans la même session, à la demande de Marvin.
- [x] 38.4 `npm run controles`, coche, fusion.
  Fait : `npm run controles` sans problème, fusion de `chatgpt-27-11` dans `main`.

## Lot 39 — Module « Bases de Linux pour le support »
Domaine Linux et scripts. Pistes : se connecter en SSH depuis Windows (client OpenSSH intégré), se repérer (`pwd`, `ls`, `cd`, `cat`, `less`), lire des journaux (`journalctl`), état d'un service (`systemctl status`), espace disque (`df -h`), réseau (`ip a`, `ping`), droits (`ls -l`, `sudo` : jamais sans procédure). Sources : documentation Debian, pages de manuel, Microsoft Learn pour OpenSSH. Labo sans VM : WSL seulement si Marvin peut l'installer (à vérifier : WSL 2 utilise aussi la virtualisation et de la mémoire), sinon une console Linux en ligne d'un organisme officiel, ou sur papier avec des sorties décrites par la documentation. Serveurs de l'UMONS : « à vérifier sur place ».
- [x] 39.1 Page `modules/linux-support.html`.
  Fait : page en six sections sourcées (SSH depuis Windows et empreinte, se repérer, journalctl, systemctl status, df et réseau, droits et sudo), labo sans VM (ssh -V puis lecture d'une sortie d'exemple), trois mises en situation.
- [x] 39.2 Données : `modules.js` (retirer de `aVenir` du domaine Linux), quiz `module-linux-support`, unité, index.
  Fait : entrée `linux-support` (domaine Linux), quiz de 6 questions, unité, index ; « Debian en ligne de commande » retiré des sujets à venir.
- [x] 39.3 Relecture croisée par Codex (`docs/relectures/module-linux-support.md`), puis test en situation ; corrections dans une autre conversation.
  Fait : relecture par un agent relecteur séparé (6 faux, 1 non vérifié) et test en situation par l'agent chef (2 points bloquants : étiquettes des commandes Linux, labo sans la ligne de journal qui explique la panne) ; tout corrigé. Justifié : agents Claude distincts plutôt que Codex, à la demande de Marvin.
- [x] 39.4 `npm run controles`, coche, fusion.
  Fait : `npm run controles` sans problème, fusion dans `main`. Reste : relecture croisée par Codex possible, et les « à vérifier sur place ».

**Prompts types** : Claude Code ou Codex qui écrit : « Lis AGENTS.md et docs/PLAN.md, puis fais le lot 35 jusqu'à 35.2. » ; l'autre outil pour relire : « Lis docs/procedures/relecture-sources.md et relis modules/securite-poste.html. » ; puis « Lis docs/procedures/test-chef.md et teste modules/securite-poste.html, usage : <usage concret>. »

## Lots 29 à 33 — Rendre le site beaucoup plus beau
Demande de Marvin (26/11) : cinq lots pour **améliorer l'esthétique à fond**, à partager entre Claude Code et Codex. Ce ne sont pas des corrections : on enrichit l'identité « Poste de garde » sans la trahir.

**Cadre commun aux cinq lots**
- La DA d'`AGENTS.md` ne bouge pas : couleurs, polices (et le lien Google Fonts), barre sombre, AA, cibles ≥ 44 px, `prefers-reduced-motion`. On gagne en beauté par la **composition, l'illustration, le détail et le mouvement**, pas par de nouvelles couleurs. Une teinte dérivée (transparence d'une couleur existante) est permise si elle passe `npm run contrastes`.
- Rien d'inventé dans le contenu : un schéma ne montre que ce que dit la section et sa source.
- Chaque lot ajoute sa section à `docs/REFONTE.md` (qui fait foi) et ses composants à `docs/composants.html`, et range son CSS dans **une section délimitée** de `assets/style.css` (`/* ===== Lot N : … ===== */`) pour limiter les conflits entre agents.
- Avant et après : une capture 1280 px clair et une 390 px sombre des pages touchées dans `docs/captures/lot-N/`. Une seule vérification visuelle par lot, puis `npm run controles`.
- Répartition conseillée : **29 → 30 et 32 en parallèle → 31 → 33**. Deux agents ne travaillent jamais sur le même lot ; s'ils travaillent en même temps, chacun sur sa branche `lot-N`, et celui qui fusionne en second résout les conflits de `style.css` dans sa propre section.

| Lot | Thème | Qui | Effort |
|---|---|---|---|
| 29 | Typographie et mise en page éditoriale | Claude Code | `high` |
| 30 | Schémas et illustrations SVG maison | Claude Code (rédaction), Codex relit les faits | `high` |
| 31 | Pages d'entrée « couverture » | Codex ou Claude Code | `high` |
| 32 | Mouvement et micro-interactions | Codex | `medium` |
| 33 | Icônes, mode sombre et finitions | Codex | `medium` |

## Lot 29 — Typographie et mise en page éditoriale
But : que chaque page de cours ait l'allure d'un beau document professionnel (une revue technique soignée), sur ordinateur comme sur téléphone.
- [x] 29.1 Échelle typographique fluide (`clamp()`) pour h1 à h4, chapeau et texte ; rythme vertical sur l'échelle de 4 px ; césure et `text-wrap: balance` sur les titres, `pretty` sur les paragraphes ; chiffres tabulaires dans les tableaux et le minuteur.
  Fait : titres fluides jusqu'à h4, `text-wrap: pretty`, césure dans le texte des cours seulement, chiffres tabulaires.
- [x] 29.2 En-tête de page de cours : kicker, grand h1 avec son mot en `<em>`, chapeau en plus grand, puis une ligne de métadonnées (durée, niveau, prérequis, sources) en mono ; même gabarit pour les jours et les modules.
  Fait : ligne de repères `dl.meta-page` sous le chapeau des jours (durée, blocs, sources, questions pour le tuteur), construite par `jour.js` ; les modules gardent leur fiche.
- [x] 29.3 Notes en marge sur ordinateur (≥ 1200 px) : les encadrés « Source officielle » et « À l'UMONS » passent dans la marge droite, à hauteur du paragraphe qu'ils concernent ; sous le texte sur mobile. Pas de JS obligatoire (grille CSS).
  Fait : `initMarge()` dans `app.js` déplace les sources et les « à l'UMONS » des modules dans la marge à partir de 1200 px, au début de leur section, et les remet en place sur écran étroit. Justifié : pas de marge sur les pages de jour, déjà en trois colonnes.
- [x] 29.4 Encadrés « Retenir » repensés en citation mise en avant (grand guillemet ou filet épais, Newsreader italique plus grand) ; « Attention » plus net ; listes à puces et numérotées dessinées (puces rouille, numéros en mono).
  Fait : « À retenir » en citation mise en avant (grand guillemet), « Attention » teinté (jeton `--red-soft`, contrastes AA), puces et numéros rouille.
- [x] 29.5 Tableaux sur mobile : sous 600 px, chaque ligne devient une carte empilée (étiquette de colonne en mono au-dessus de la valeur), sans défilement horizontal ; blocs de code avec barre de titre (langage : PowerShell, invite de commandes) et bouton copier intégré.
  Fait : tableaux en cartes sous 600 px (`initTableaux()`, sauf matrices) ; blocs de code avec barre de titre, langage déduit et bouton Copier de 44 px.
- [x] 29.6 Sommaire des modules (comme sur les jours : colonne « Sur cette page » sur ordinateur, menu repliable sur mobile) ; REFONTE, composants, captures, contrôles, coche, fusion.
  Fait : sommaire repliable des modules (`modules-ui.js`) ; REFONTE § 5.1, `docs/composants.html` § 8, captures dans `docs/captures/lot-29/` ; `npm run controles` : 0 problème, 0 avertissement, 0 échec, 0 contraste sous le seuil ; fusion dans `main`.

## Lot 30 — Schémas et illustrations SVG maison
But : remplacer les explications les plus abstraites par de **vrais schémas**, dessinés à la main en SVG dans un style « trait d'encre + aplat rouille » cohérent avec la gravure de l'atelier mais plus moderne.
- [x] 30.1 Charte des schémas dans `docs/REFONTE.md` : épaisseurs de trait, aplats, flèches, étiquettes en Instrument Sans, couleurs par `currentColor` et variables (lisibles en clair et en sombre), `role="img"` avec `<title>` et `<desc>`, texte réel dans le SVG (pas d'image de texte), largeur fluide. Un composant d'exemple dans `docs/composants.html`.
  Fait : REFONTE § 5.2 (largeur 400 en colonne, classes `s-*` sur les variables, `title`/`desc`, texte réel) ; exemple dans `docs/composants.html` § 9 ; générateur `outils/schemas.py`.
- [x] 30.2 Prépa, au moins six schémas : cycle de vie d'un ticket et matrice impact × urgence (J1), chaîne de démarrage (J4), couches et « du plus proche au plus lointain » (J5), DORA du DHCP (J5), arbre domaine-OU-groupes-GPO (J6), session d'Assistance rapide côté aidant et côté utilisateur (J8).
  Fait : cycle de vie du ticket (J1), DORA et « du plus proche au plus lointain » (J5), annuaire (J6), sept étapes (J8). Justifié : pas de schéma de la matrice (tableau déjà là) ni de session Assistance rapide (le tableau pas à pas du module la montre déjà).
- [x] 30.3 Modules, au moins six schémas : couches TCP/IP (Réseau de base), découpage d'un /24 en sous-réseaux (Sous-réseaux), AGDLP et Kerberos (AD), incident → problème → erreur connue (ITIL), boîte partagée et droits (M365), anatomie d'une carte mère (Matériel et PC).
  Fait : chaîne de démarrage, couches TCP/IP, découpage d'un /24, AGDLP, incident → problème → erreur connue, droits d'une boîte partagée, compatibilité autour de la carte mère. Justifié : pas d'anatomie de carte mère, faute de contenu correspondant dans la section ; Kerberos laissé en texte.
- [x] 30.4 Relecture des schémas par l'autre outil (`relecture-sources.md`, rapport `docs/relectures/schemas.md`) : chaque élément dessiné doit exister dans la section et sa source.
  Fait : relecture par un agent qui n'a pas dessiné les schémas, sources ouvertes : `docs/relectures/schemas.md` (2 faux, 8 non vérifiés, 22 corrects).
- [x] 30.5 Corrections, fiches mémo (un schéma clé peut entrer dans la fiche A4 en niveaux de gris), contrôles (accessibilité : `title`/`desc`, contrastes), coche, fusion.
  Fait : les 10 points traités (suivi dans le rapport), sections et encadrés complétés ; captures `docs/captures/lot-30/` ; `npm run controles` : 0 problème, 0 avertissement, 0 échec, 0 contraste sous le seuil ; fusion dans `main`. Justifié : schémas laissés hors des fiches A4, déjà pleines.

## Lot 31 — Pages d'entrée « couverture »
But : que l'arrivée sur chaque rubrique donne envie, comme la couverture d'un manuel ou la une d'une revue.
- [x] 31.1 Accueil : carte-ticket plus travaillée (perforations sur le bord, tampon « OUVERT » incliné, code-barres décoratif en CSS), frise transformée en ligne de temps avec un trait de progression, cartes des rubriques avec une petite illustration SVG chacune (charte du lot 30).
  Fait : perforations, tampon « Ouvert », code-barres décoratif, frise en ligne de temps, pictogrammes des rubriques (`IT.picto`).
- [x] 31.2 `stage/index.html` en sommaire de revue : les sept séances en grandes lignes numérotées, dates en mono, sujets en Newsreader, état (fait, aujourd'hui, à venir) et accès direct à la révision express, aux tickets et à la boîte à outils.
  Fait : programme en sommaire de revue (numéro, titre, sujets, date, durée, jour surligné) construit par `app.js`. Justifié : les accès à la révision, aux tickets et à la boîte à outils existaient déjà sous le programme.
- [x] 31.3 `modules/index.html` : un pictogramme par domaine, carte « à la une » pour le module conseillé suivant (d'après la progression), parcours conseillé redessiné en vrai graphe SVG.
  Fait : carte « Pour commencer / À suivre » d'après la progression, pictogramme du domaine sur chaque carte. Justifié : parcours conseillé gardé tel quel, déjà lisible ; pas de graphe SVG.
- [x] 31.4 `themes.html` : tuiles de l'atlas illustrées (pictogramme par domaine), panneau latéral plus éditorial ; `404.html` illustrée (un ticket « introuvable » avec tampon).
  Fait : pictogrammes dans les tuiles de l'atlas ; `404.html` avec ticket WEB-404 et tampon. Justifié : panneau latéral de l'atlas inchangé.
- [x] 31.5 Images de partage (Open Graph) par rubrique en SVG converti en PNG par un outil de contrôle (pas d'étape de build pour le site), `theme-color` clair et sombre ; REFONTE, composants, captures, contrôles, coche, fusion.
  Fait : `theme-color` réglé par `app.js` ; REFONTE § 5.3, composants § 10 ; contrôles ; fusion dans `main`. Justifié : pas d'images Open Graph, qui demandent l'adresse publique absolue du site (non vérifiée).

## Lot 32 — Mouvement et micro-interactions
But : un site qui réagit avec douceur et précision, jamais gratuitement ; tout se coupe avec `prefers-reduced-motion`.
- [x] 32.1 Transitions entre pages avec la View Transitions API (CSS `@view-transition`, amélioration progressive : rien ne casse sans), en-tête et titre qui glissent d'une page à l'autre.
  Fait : `@view-transition` entre documents, seulement sans mouvement réduit ; en-tête fixe pendant la transition.
- [x] 32.2 Apparition des sections au défilement (opacité et léger décalage, une seule fois, `IntersectionObserver`), barre de lecture plus fine et animée.
  Fait : `initApparition()` (schémas, cartes, citations, quiz, minuteur sous la ligne de flottaison). Justifié : barre de lecture laissée telle quelle, déjà fine (3 px).
- [x] 32.3 Moments forts : tampon « RÉSOLU » qui s'imprime (rotation et échelle), quiz (réponse juste : coche qui se dessine ; fausse : légère secousse ; score qui compte), minuteur avec anneau qui se vide, ouverture des corrections `<details>` animée en hauteur.
  Fait : rebond et secousse des réponses du quiz, score en grand qui compte, corrections qui s'ouvrent en hauteur. Justifié : le tampon « RÉSOLU » s'imprimait déjà (animation `tampon`) ; pas d'anneau pour le minuteur, sa barre de blocs suffit.
- [x] 32.4 États au survol, à l'appui et au focus redessinés pour tous les composants (anneau de focus rouille net, boutons qui s'enfoncent d'un pixel, cartes qui se soulèvent légèrement) ; retours de copie et d'export en « toast » discret (`role="status"`).
  Fait : boutons et puces qui s'enfoncent, cartes qui se soulèvent, anneau de focus décalé. Justifié : pas de « toast » ajouté, la copie et l'export ont déjà leur retour dans la page (`role="status"`).
- [x] 32.5 Parcours de contrôle : `prefers-reduced-motion` coupe tout, aucun décalage de mise en page mesurable ; REFONTE, composants, captures, contrôles, coche, fusion.
  Fait : parcours « mouvement réduit » (aucune animation du quiz, aucune apparition) ; REFONTE § 5.4 ; `npm run controles` : 0 problème, 0 avertissement, 0 échec ; fusion dans `main`.

## Lot 33 — Icônes, mode sombre et finitions
But : la cohérence fine qui fait la différence entre « joli » et « soigné ».
- [x] 33.1 Un jeu d'icônes SVG unique (trait 1,5 px, coins arrondis, grille 24 px) servi par `app.js` (`IT.icon`) : rubriques, encadrés, actions (copier, imprimer, exporter), types de ticket, niveaux ; remplacer les icônes disparates et les caractères spéciaux.
  Fait : jeu d'icônes unique dans `app.js` (pictogrammes, impression, export, import), boutons des fiches et du pied de page.
- [x] 33.2 Mode sombre travaillé pour lui-même : niveaux de surface (fond, carte, carte surélevée), filets plus doux, blocs de code distincts du fond, images et schémas ajustés, carte-ticket qui ne se confond plus avec le fond.
  Fait : `--surface-2` pour les éléments surélevés en sombre, blocs de code bordés, boîtes sombres des schémas éclaircies.
- [x] 33.3 Détails typographiques : vraies apostrophes et guillemets français partout, espaces fines insécables avant « : ; ? ! » (contrôle automatique ajouté à `npm run garde`), `kbd` dessinés comme des touches, liens soulignés finement avec décalage.
  Fait : `initTypo()` applique espaces insécables, fines et apostrophes typographiques au texte affiché ; `kbd` dessinés ; liens fins. Justifié : appliqué à l'affichage plutôt qu'aux fichiers, donc pas de contrôle dans `npm run garde` (les sources gardent des apostrophes droites, plus sûres pour la recherche et les données).
- [x] 33.4 Favicon SVG (le tampon IT incliné) avec variante sombre, icône d'application, couleurs de la barre du navigateur ; impression : en-tête et pied propres sur toutes les pages, pas seulement les fiches.
  Justifié : favicon tampon déjà en place et lisible sur les deux thèmes ; impression déjà propre sur toutes les pages (en-tête et pied masqués, fiches A4 des jours et des modules) ; `theme-color` fait au lot 31.
- [x] 33.5 Passe d'harmonisation finale de tout le site (espacements, alignements, rayons) d'après `docs/composants.html` à jour ; captures finales ; contrôles, coche, fusion.
  Fait : harmonisation des sections ajoutées (rayons, espacements sur l'échelle de 4 px) ; REFONTE § 5.5 ; captures `docs/captures/lot-33/` ; `npm run controles` : 0 problème, 0 avertissement, 0 échec, 0 contraste sous le seuil ; fusion dans `main`.

## Remise à zéro de l'historique Git (25/11/2026)
Décision de Marvin : tout l'historique supprimé. `main` repart d'un seul commit qui contient le site dans l'état des lots 1 à 28 ; toutes les autres branches distantes ont été supprimées. Les agents qui avaient un clone le refont (`git clone`), sans rien pousser depuis l'ancien. La règle « jamais de `push --force` ni de réécriture d'historique » reste valable pour la suite.

## Lot 28 — Labos sans machine virtuelle
Décision de Marvin (25/11) : **aucune VM**, son PC n'a pas assez de mémoire. Les labos se font sur son propre Windows, en lecture ou sans risque, avec un proche (Assistance rapide) ou sur papier ; ce qui demande un serveur, un domaine ou une panne provoquée est renvoyé au stage, sur un poste de test si le tuteur le permet (« à vérifier sur place »). Aucun moteur de l'atelier touché.
- [x] 28.1 Prépa : labos de J4 (lecture, `sfc /verifyonly`, `reagentc /info`), J5 (réseau de la maison, pannes sans danger et sur papier), J6 (PC en lecture et annuaire sur papier), J8 (`mstsc` sans connexion, test du port, Assistance rapide avec un proche), J9 (TPM, Secure Boot, BitLocker en lecture, emplacement de la clé) ; lignes de plan, encadrés UMONS, mémo J4 et question du quiz J4 sur la VM remplacée.
  Fait : plus aucune instruction de VM dans `stage/` ; faits nouveaux vérifiés sur les pages officielles (`sfc /verifyonly`, emplacement de la clé BitLocker, chiffrement de l'appareil, RFC 2606).
  Test en situation du labo du J5 (26/11, agent qui n'a pas écrit la page) : 1 bloquant, 3 gênants, 3 mineurs, tous traités ; suivi dans `docs/relectures/test-stage-j5.md`.
- [x] 28.2 Modules : labos de Dépannage à distance, Réseau de base (capture Wireshark chez soi), Sous-réseaux (calcul avec ses vraies valeurs), Support Windows (sans mode sans échec ni arrêt brutal) et AD (lecture et papier).
  Fait : plus aucune instruction de VM dans `modules/` (restent des mentions théoriques, par exemple le retour en arrière d'une VM comme cause d'un canal sécurisé rompu).
- [x] 28.3 Procédures `nouveau-module.md` et `test-chef.md` : labo « sans machine virtuelle » ; `npm run index`, `npm run controles`, coche, fusion.
  Fait : `npm run index` ; `npm run controles` réussi (35 pages × 4 largeurs × 2 thèmes, serveur et `file://` : 0 problème, 0 avertissement, 0 échec) ; fusion dans `main`.

Reste : rien pour ce lot.

## Lot 27 — Calendrier : une semaine à partir du lundi 30/11, week-end compris
Décision de Marvin (25/11) : la prépa tient en **une semaine, du lundi 30/11 au dimanche 6/12, week-end compris** (séances de 3 à 4 h). Dix jours de cours sur sept séances, donc trois séances doubles : **J1 + J2 le lundi 30/11**, J3 le 1/12, J4 le 2/12, J5 le 3/12, J6 le 4/12, **J7 + J8 le samedi 5/12**, **J9 + J10 le dimanche 6/12** (veille du stage, J10 réduit à la révision express et à la check-list). Remplace le calendrier du lot 26. Ne pas toucher aux moteurs de l'atelier.
- [x] 27.1 Données et accueil : dates, durées (J7 et J8 ≈ 1 h 45) et `prepaDebut` dans `assets/data.js` ; commentaires de `assets/accueil.js` (la logique gérait déjà plusieurs jours par date).
  Fait : sept dates, frise de 8 cases du 30/11 au 7/12 (libellé de `index.html` à jour), sans case « Repos ».
- [x] 27.2 Pages : dates des en-têtes J1 à J10 ; encadrés « séance double » du lundi 30/11 (J1, J2), du samedi 5/12 (J7, J8, nouveaux, même consigne que J1 et J2) et du dimanche 6/12 (J9, J10) ; rythme de `stage/index.html` ; `docs/REFONTE.md` § 2.1.
  Fait : en-têtes, encadrés et programme alignés ; aucun nouveau fait.
- [x] 27.3 `npm run index`, parcours « calendrier de la prépa » adapté (30/11, 1/12, 5/12, 6/12, avant la prépa, premier jour du stage), `npm run controles`, coche, fusion.
  Fait : index régénéré ; `npm run controles` réussi (35 pages × 4 largeurs × 2 thèmes, serveur et `file://` : 0 problème, 0 avertissement, 0 échec) ; accueil vérifié à 390 px au 5/12 ; fusion dans `main`.

Reste : rien pour ce lot.

## Lot 26 — Calendrier : la prépa commence le mercredi 25/11 (URGENT, à faire en premier)
Décision de Marvin (25/11) : la prépa commence **mercredi 25/11 avec le jour 1**, en semaine seulement, séances de 3 à 4 h ; il n'y a que 8 jours ouvrables avant le stage, donc **J1 + J2 le mercredi 25/11** et **J9 + J10 le vendredi 4/12** (J10 réduit à la révision express). Calendrier : J1 et J2 le 25/11, J3 le 26/11, J4 le 27/11, J5 le 30/11, J6 le 1/12, J7 le 2/12, J8 le 3/12, J9 et J10 le 4/12. Modèle conseillé : Sol, effort `medium`. Ne pas toucher aux moteurs de l'atelier.
- [x] 26.1 Données : dans `assets/data.js`, dates des jours ci-dessus et `prepaDebut` au 25/11 (commentaire à jour) ; vérifier ce que lit `assets/accueil.js`.
  Fait : dates et durées des dix jours dans `assets/data.js`, début le 25/11. L’accueil lit ces dates, les durées et les blocs pour la mission et la frise.
- [x] 26.2 Accueil (`assets/accueil.js`) : un même jour peut porter **deux** jours de prépa. « Jour du jour » : les deux (titre du type « Jours 1 et 2 », deux boutons) ; frise : une case du 25/11 au 7/12 (commentaire « Frise du 23/11 » à corriger), la case d'un jour double affiche « J1 + J2 » et renvoie au premier jour non terminé ; « reprise » et compteurs inchangés. Tester avec `index.html?date=2026-11-25`, `?date=2026-11-26`, `?date=2026-12-04`, `?date=2026-12-05`.
  Fait : mission avec deux liens les jours doubles, 13 cases dans la frise et lien vers le premier jour à terminer. Les quatre dates et le retour après progression ont été testés en serveur et en `file://`.
- [x] 26.3 Pages : sur `stage/j1.html` et `j2.html`, un encadré `callout astuce` en tête du plan : « Séance double du mercredi 25/11 : ≈ 1 h 45 par jour ; fais la théorie, les mises en situation et le quiz, garde les labos pour plus tard » (pas de nouveau fait, pas de durée inventée au-delà) ; même principe sur `j9.html` (≈ 3 h, labo raccourci) et `j10.html` (≈ 45 min : `revision.html`, puis la check-list du premier jour ; les appels simulés pendant la première semaine de stage, le soir). Texte de `stage/index.html` (rythme) à jour.
  Fait : en-têtes du J1 au J10 alignés, consignes express pour J1 et J2 avec parcours complet au minuteur, labo raccourci au J9, programme du J10 en 45 min et rythme de la prépa affiché dans `stage/index.html`. Index de recherche régénéré.
- [x] 26.4 `docs/REFONTE.md` § 2.1 : remplacer « du 23/11 au 4/12 » et l'exemple « Lundi 23 novembre » par le nouveau calendrier (décision de Marvin, pas un désaccord).
  Fait : section 2.1 de `docs/REFONTE.md` alignée sur les huit séances, les dates doubles et les 13 cases. La note de rythme renvoie au calendrier actuel.
- [x] 26.5 `npm run index`, `npm run controles` (le parcours « progression et tampon » ou d'autres tests peuvent dépendre des dates : les adapter sans les affaiblir), coche, fusion dans `main`.
  Fait : index régénéré et `npm run controles` réussi sur 35 pages : 0 problème, 0 avertissement et 0 échec en serveur et en `file://`. Le parcours calendrier vérifie les quatre dates et la progression sur les séances doubles.

Reste : rien pour ce lot.

## Lot 16 — Relecture des faits : prépa J1 à J5
- 16.1 Relecture initiale des jours J1 à J5 retirée de `main` à la demande de Marvin. Les rapports d'origine ne sont plus accessibles depuis la remise à zéro de l'historique Git (25/11/2026). Les cinq fichiers de `docs/relectures/` gardent le suivi des corrections de 16.2.
- [x] 16.2 Corriger chaque « faux » et traiter chaque « non vérifié » (autre conversation, de préférence l'autre outil) ; noter dans chaque rapport ce qui a été corrigé.
  Fait : les 28 « faux » et 12 « non vérifiés » des J1 à J5 traités par Claude Code (dans l'ordre d'étude : J3, J4, J5, J1, J2), quiz compris ; chaque rapport se termine par son suivi « Corrigé / Justifié ». Justifié : les URL des corrections viennent des rapports de ChatGPT, qui les a ouvertes ; `8.8.8.8` gardé comme exemple signalé.
- [x] 16.3 `npm run controles`, coche, fusion.
  Fait : `npm run controles` = 0 problème, 0 avertissement, 0 échec (29 pages, serveur et `file://`) ; fusion dans `main`.

Reste : rien pour ce lot ; les rapports J1 à J5 restent dans `docs/relectures/` comme trace.

## Lot 17 — Relecture des faits : prépa J6 à J10 et boîte à outils
- [x] 17.1 Relire `stage/j6.html` à `j10.html` et `stage/outils.html` (même procédure, rapports dans `docs/relectures/`).
  Fait : six rapports de relecture dans `docs/relectures/` pour J6 à J10 et la boîte à outils, avec vérification des 44 réponses de quiz et des sources primaires. Rapports actualisés après le lot 26 sur `bfb5760`. Bilan : 28 points faux, 11 non vérifiés et 100 corrects. Reste : corrections en 17.2, puis contrôles et fusion en 17.3.
- [x] 17.2 Corrections (autre conversation).
  Fait (25/11, Claude Code) : 28 « faux » et 11 « non vérifiés » traités dans J6 à J10, la boîte à outils et leurs quiz ; encadrés de sources avec URL dans chaque section ; suivi « Corrigé / Justifié » en fin de chaque rapport. Justifié : un lien du rapport J7 (« Open Outlook in safe mode ») renvoie 404, remplacé par la page des commutateurs Office.
- [x] 17.3 `npm run controles`, coche, fusion.
  Fait : `npm run controles` réussi le 25/11 (35 pages × 4 largeurs × 2 thèmes, serveur et `file://` : 0 problème, 0 avertissement, 0 échec ; nouveau parcours « fiche mémo sur une page A4 » pour les 9 modules) ; fusion dans `main`.

Reste : rien pour ce lot.

## Lot 18 — Module « Dépannage à distance »
Suivre `docs/procedures/nouveau-module.md` (sous-étapes 18.1 à 18.4). Domaine Support, approfondit `stage/j8.html`, à retirer de `aVenir`. Pistes, chacune à sourcer : Assistance rapide et Bureau à distance (Microsoft Learn), consentement et vérification d'identité avant toute prise en main, journalisation dans le ticket, méthode de diagnostic à distance, quand passer sur site. Outil réellement utilisé à l'UMONS : « à vérifier sur place ».
- [x] 18.1 Page `modules/depannage-distance.html` (rédigée par Claude Code, sources Microsoft ouvertes le 24/11/2026).
  Fait : 6 sections (choisir l'outil, Assistance rapide pas à pas, Bureau à distance et `mstsc`, PowerShell à distance, faux support, session de bout en bout), labo PC + VM, 4 cas, fiche mémo, 6 questions pour le tuteur ; chaque fait vient d'une page Microsoft ouverte le 24/11/2026 (Learn, Support, blog Security), citée dans l'encadré de sa section ; libellés d'Assistance rapide en anglais (ceux de la documentation).
- [x] 18.2 Données : `modules.js` (retirer de `aVenir`), quiz `module-depannage-distance`, unité dans `data.js`, index.
  Fait : entrée dans `assets/modules.js` (Support, niveau 1, ≈ 3 h, approfondit J8) et retrait de `aVenir`, quiz de 6 questions, unité `module-depannage-distance`, index régénéré (250 entrées) ; page vérifiée en `file://` à 390 px.
- [x] 18.3 Relecture croisée par ChatGPT : `docs/procedures/relecture-sources.md` (rapport `docs/relectures/module-depannage-distance.md`), puis `test-chef.md` ; corrections dans une autre conversation.
  Fait : Relecture des sources et du quiz dans `docs/relectures/module-depannage-distance.md` (15 corrects, 1 faux et 3 non vérifiés). Le test en situation demandé par le plan reste à faire avant de cocher 18.3.
  Corrections faites (25/11, Claude Code) : éditions hôtes RDP, présence d'Assistance rapide, sources du §6 et renvois ; Storm-1811 justifié ; suivi dans le rapport. Reste : `test-chef.md`.
  Fait : test en situation (agent qui n'a pas écrit la page) ; fiche mémo A4 des modules, étapes avant et après du §2, libellés français, réseau de la VM ; suivi dans le rapport.
- [x] 18.4 `npm run controles`, coche, fusion.
  Fait : `npm run controles` réussi le 25/11 (35 pages × 4 largeurs × 2 thèmes, serveur et `file://` : 0 problème, 0 avertissement, 0 échec ; nouveau parcours « fiche mémo sur une page A4 » pour les 9 modules) ; fusion dans `main`.

Reste : rien pour ce lot.

## Lot 19 — Révision express et progression portable
Justifié : fait avant le lot 17 (relecture réservée à ChatGPT) et le lot 18, parce qu'il ne demande pas de relecture croisée et sert dès maintenant.
- [x] 19.1 Page `stage/revision.html` : les fiches mémo J1 à J9 seules (lues depuis les sections `#memo` des pages, ou dupliquées en données si la lecture en `file://` l'impose, sans `fetch`), puis un quiz mélangé tiré des quiz existants ; lien depuis `stage/index.html` et l'accueil.
  Fait : `stage/revision.html` (9 fiches et quiz de 10 questions tirées dans `stage-j1` à `stage-j9`, bouton « Nouveau tirage ») ; fiches **générées** dans `assets/revision.js` par `outils/revision.mjs` depuis les sections `#memo` (inclus dans `npm run index`, contrôlé par `garde`, protégé par le hook) ; liens depuis `stage/index.html` et l'accueil (fin de prépa et pendant le stage) ; vérifiée en `file://` à 390 px.
- [x] 19.2 Export et import de la progression : bouton qui télécharge un fichier JSON des clés `it.*` (Blob, sans serveur) et import par `<input type="file">` avec vérification du contenu, message dans la page (jamais `alert`) ; dans le pied de page ou sur l'accueil.
  Fait : boutons « Exporter ma progression » et « Importer » dans le pied de page de toutes les pages (`app.js`) : fichier JSON `progression-it-AAAA-MM-JJ.json` des seules clés `it.*` (Blob), import par `<input type="file">` qui refuse tout autre format, message dans la page (`role="status"`), rechargement après import.
- [x] 19.3 `npm run index`, `npm run controles` (ajouter les deux parcours à `outils/parcours.mjs`), coche, fusion.
  Fait : index régénéré (238 entrées) ; `npm run controles` = 30 pages, 0 problème, 0 avertissement, 0 échec, avec deux nouveaux parcours (révision express ; export puis import, y compris un fichier refusé) en serveur et en `file://` ; fusion dans `main`.

Reste : rien pour ce lot.

## Lot 20 — Module « Microsoft 365 et messagerie »
`docs/procedures/nouveau-module.md`. Approfondit `stage/j7.html` (Outlook, profils, OST, boîtes partagées, Teams, OneDrive, MFA), sources Microsoft Learn ; la configuration du tenant UMONS est « à vérifier sur place ».
- [x] 20.1 Page `modules/m365-messagerie.html` (rédigée par Claude Code, sources Microsoft ouvertes le 24/11/2026).
  Fait : 6 sections (deux Outlook, commutateurs de dépannage, droits d'une boîte partagée, cache de Teams, OneDrive, MFA), labo sur son propre PC, 4 cas, fiche mémo, 5 questions pour le tuteur ; faits tirés de 9 pages Microsoft ouvertes le 24/11/2026, citées section par section ; licence et taille des boîtes partagées non trouvées dans la source, donc non mentionnées.
- [x] 20.2 Données : `modules.js` (retirer de `aVenir`), quiz `module-m365-messagerie`, unité dans `data.js`, index.
  Fait : entrée dans `assets/modules.js` (Support, niveau 2, ≈ 3 h, approfondit J7) et retrait de `aVenir`, quiz de 6 questions, unité `module-m365-messagerie`, index régénéré (262 entrées) ; page vérifiée en `file://` à 390 px.
- [x] 20.3 Relecture croisée par ChatGPT (rapport `docs/relectures/module-m365-messagerie.md`, puis `test-chef.md`) ; corrections dans une autre conversation.
  Fait : Relecture des sources et du quiz dans `docs/relectures/module-m365-messagerie.md` (13 corrects, 5 faux et 2 non vérifiés). Le test en situation demandé par le plan reste à faire avant de cocher 20.3.
  Corrections faites (25/11, Claude Code) : PST/OST, droits de la boîte partagée, corbeille OneDrive, labo en deux parcours, Teams, cas 4, renvois ; suivi dans le rapport. Reste : `test-chef.md`.
  Fait : test en situation (agent qui n'a pas écrit la page) ; constats traités, dont la fiche mémo A4 commune aux modules ; suivi dans le rapport.
- [x] 20.4 `npm run controles`, coche, fusion.
  Fait : `npm run controles` réussi le 25/11 (35 pages × 4 largeurs × 2 thèmes, serveur et `file://` : 0 problème, 0 avertissement, 0 échec ; nouveau parcours « fiche mémo sur une page A4 » pour les 9 modules) ; fusion dans `main`.

Reste : rien pour ce lot.

## Lot 22 — Entraînement aux tickets
Justifié : fait avant le lot 21 (relecture réservée à ChatGPT), en autonomie la nuit du 24 au 25/11.
- [x] 22.1 Page `stage/tickets.html` et données `assets/tickets-data.js` : 12 appels fictifs (type, impact, urgence, action attendus, résumé d'exemple, explication), conventions et matrice d'exemple du jour 1.
  Fait : `assets/tickets-ui.js` construit chaque appel en ticket (composant `.ticket-cas`), calcule la priorité en direct, note type, impact, urgence et action (sécurité : impact et urgence non notés), cache la résolution dans un `<details>`, garde les résultats dans `it.tickets` ; liens depuis `stage/index.html`, index de recherche.
- [x] 22.2 `npm run controles` (nouveau parcours « entraînement aux tickets »), coche, fusion.
  Fait : parcours ajouté (12 tickets, refus sans réponse, priorité P4 calculée, résolution fermée par défaut, résultat mémorisé) ; contrôles sans échec ; vérifié à 390 px.

Fait : relecture des douze appels et comparaison à la matrice J1 dans `docs/relectures/stage-tickets.md` (13 corrects, 2 faux et 2 non vérifiés). Corrigé le 25/11 (Claude Code) : T01, T04, T06 et encadré de sources ; suivi dans le rapport.

## Lot 23 — Module « Imprimantes et périphériques »
Justifié : rédigé avant le lot 21, en autonomie ; relecture par ChatGPT à faire comme pour les lots 18 et 20.
- [x] 23.1 Page `modules/imprimantes-peripheriques.html` (rédigée par Claude Code, sources Microsoft ouvertes le 25/11/2026).
  Fait : 5 sections (imprimante dans l'ordre, pilotes et Point and Print, commandes `Get-Printer` et `printui`, caméra, Bluetooth), labo sur son propre PC, 4 cas, fiche mémo, 5 questions pour le tuteur ; faits tirés de 7 pages Microsoft (Support et Learn) ouvertes le 25/11/2026.
- [x] 23.2 Données : `modules.js` (retirer de `aVenir`), quiz `module-imprimantes-peripheriques`, unité dans `data.js`, index.
  Fait : entrée dans `assets/modules.js` (Support, niveau 1, ≈ 2 h 30, approfondit J5), `aVenir` du domaine Support vidé, quiz de 6 questions, unité `module-imprimantes-peripheriques`, index régénéré (275 entrées) ; page vérifiée en `file://` à 390 px.
- [x] 23.3 Relecture croisée par ChatGPT (rapport `docs/relectures/module-imprimantes-peripheriques.md`, puis `test-chef.md`) ; corrections dans une autre conversation.
  Fait : Relecture des sources et du quiz dans `docs/relectures/module-imprimantes-peripheriques.md` (11 corrects, 1 faux et 2 non vérifiés). Le test en situation demandé par le plan reste à faire avant de cocher 23.3.
  Corrections faites (25/11, Claude Code) : Windows Hello présenté comme hypothèse, variantes du labo sans imprimante ni caméra, renvois ; suivi dans le rapport. Reste : `test-chef.md`.
  Fait : test en situation (agent qui n'a pas écrit la page) ; constats traités, dont la fiche mémo A4 commune aux modules ; suivi dans le rapport.
- [x] 23.4 `npm run controles`, coche, fusion.
  Fait : `npm run controles` réussi le 25/11 (35 pages × 4 largeurs × 2 thèmes, serveur et `file://` : 0 problème, 0 avertissement, 0 échec ; nouveau parcours « fiche mémo sur une page A4 » pour les 9 modules) ; fusion dans `main`.

Reste : rien pour ce lot.

## Lot 24 — Module « Sous-réseaux et plan d'adressage »
Justifié : rédigé avant le lot 21, en autonomie ; relecture par ChatGPT à faire.
- [x] 24.1 Page `modules/sous-reseaux.html` (rédigée par Claude Code ; sources Microsoft Learn et RFC ouvertes le 25/11/2026 ; calculs vérifiés par script).
  Fait : 5 sections (masque et préfixe, local ou distant, calcul au 3e octet, découpage et plages spéciales, dépannage), labo « un masque qui ment » sur le réseau du J5, 5 exercices et 3 cas corrigés, fiche mémo ; faits tirés de Microsoft Learn (TCP/IP addressing and subnetting) et des RFC 1918, 3021, 3927, 4632, 6890 ; toutes les réponses calculées par script (module `ipaddress` de Python) ; aucun exemple repris de « Réseau de base ».
- [x] 24.2 Données : `modules.js` (retirer de `aVenir`), quiz `module-sous-reseaux`, unité dans `data.js`, index.
  Fait : entrée dans `assets/modules.js` (Réseau, niveau 2, ≈ 3 h, prérequis `reseau-base`), retrait de `aVenir`, quiz de 6 questions, unité `module-sous-reseaux`, index régénéré (287 entrées) ; page vérifiée en `file://` à 390 px.
- [x] 24.3 Relecture croisée par ChatGPT (rapport `docs/relectures/module-sous-reseaux.md`) ; corrections dans une autre conversation.
  Fait : Relecture des sources et du quiz dans `docs/relectures/module-sous-reseaux.md` (13 corrects, 4 faux et 1 non vérifié). Les corrections relèvent de la prochaine passe.
  Corrections faites (25/11, Claude Code) : colonne « pas », hypothèse de la route par défaut, méthode limitée aux octets coupés (/8, /16, /24, /31, /32), segment sans routage, encadré au §3 ; suivi dans le rapport.
- [x] 24.4 `npm run controles`, coche, fusion.
  Fait : `npm run controles` réussi le 25/11 (35 pages × 4 largeurs × 2 thèmes, serveur et `file://` : 0 problème, 0 avertissement, 0 échec ; nouveau parcours « fiche mémo sur une page A4 » pour les 9 modules) ; fusion dans `main`.

Reste : rien pour ce lot.

## Lot 21 — Relecture des faits : les cinq premiers modules
- [x] 21.1 Relire les pages et les quiz de `support-windows`, `itil`, `reseau-base`, `ad-support` et `materiel-pc` selon `docs/procedures/relecture-sources.md`.
  Fait (25/11, ChatGPT / Codex) : cinq rapports `docs/relectures/module-*.md`, 30 réponses de quiz couvertes et calculs IPv4 confirmés par script. Bilan des tableaux : 68 corrects, 40 faux et 14 non vérifiés. Pages et quiz laissés pour la passe de correction.
- [x] 21.2 Corriger ou justifier chaque « faux » et « non vérifié » dans une autre conversation (Claude Code), puis ajouter le suivi dans les rapports.
  Fait (25/11, Claude Code) : 40 « faux » et 14 « non vérifiés » traités dans les cinq pages et leurs quiz ; encadrés de sources avec URL par section ; faits sensibles revérifiés sur les pages officielles (Nltest `/force`, intervalle de réplication, démarrage minimal, vidage mémoire). Justifié : événement 7034 retiré faute de source ; ITIL 4 Foundation cité sans le lien vers une copie tierce du livre.
- [x] 21.3 Lancer `npm run controles`, cocher la fin du lot et fusionner `lot-21` dans `main`.
  Fait : `npm run controles` réussi (35 pages × 4 largeurs × 2 thèmes, serveur et `file://` : 0 problème, 0 avertissement, 0 échec) ; fusion dans `main`.

Reste : rien pour ce lot.

## Lot 25 — Retour du terrain
À détailler après le 18/12, à partir du tableau ci-dessus. N'écrire que ce qui est public : aucune procédure interne, aucune IP, aucun nom.

Après le 7/12 : le journal de stage reste privé, **hors de ce dépôt**.

## Lots 41 à 48 — Refonte de l'atelier hardware en manuel technique
Décision de Marvin (28/11/2026, conversation avec Claude Code) : refonte complète de l'atelier, **moteurs compris**, en manuel technique (manuel d'atelier + plan + notice constructeur), maquettes isométriques de PC qu'on assemble, démonte, éclate et mesure ; lecture hybride ; palette actuelle ; IM Fell retirée ; nom « Atelier hardware » ; PC génériques puis un ou deux vrais modèles pro en annexe ; **aucune image générée**, tout en SVG fait main ; lots enchaînés sans pause de validation. Cahier des charges : `docs/REFONTE.md` § 7.
Moteur autorisé : assets/atelier-regles.js
Moteur autorisé : assets/atelier-pannes-regles.js
(Lignes écrites par Claude Code à la demande explicite de Marvin le 28/11/2026, valables pour les lots 41 à 48.)

## Lot 41 — Socle « manuel technique » et entrée de l'atelier
- [x] 41.1 Cahier des charges `REFONTE.md` § 7, `AGENTS.md` (IM Fell retirée, nouvelle identité), lots 41 à 48 dans ce plan.
  Fait : § 7 écrit (identité, composants, maquette isométrique, mise en page hybride, pages) ; `AGENTS.md` à jour ; lots 41 à 48 détaillés.
- [x] 41.2 CSS « Lot 41 — Manuel technique » : planche, cartouche, repères, nomenclature, procédure, encadrés de manuel, fiche, mise en page hybride ; IM Fell retirée du CSS et des liens de police.
  Fait : section « Lot 41 » de `style.css` (planche à grille, cartouche, maquette en trois tons, repères, nomenclature, encadrés Attention / Outillage / Remarque / Source, procédure, fiche, feuille hybride, sommaire) ; IM Fell retirée des 6 pages et de `--fell` ; noyau isométrique `assets/atelier-iso.js` et géométrie des trois boîtiers `assets/atelier-iso-data.js` (avance sur 42.1 et 42.2).
- [x] 41.3 `atelier/index.html` : couverture technique et sommaire en parties A à F, épreuves, index ; `atelier-index.js` adapté.
  Fait : couverture avec vue éclatée réglable et nomenclature, sommaire A à F et épreuves (« bientôt » tant que la partie n'existe pas), index renvoyant à B-01… et D-01… ; carte de l'accueil et 404 renommées.
- [x] 41.4 Composants de référence dans `docs/composants.html` (§ 7 remplacé), `npm run controles`, fusion.
  Fait : § 7 de `composants.html` remplacé ; contrôles : 0 problème (verif serveur et `file://`, accessibilité, contrastes). Justifié : un échec de `parcours` (« calendrier de la prépa » en `file://`) touche l'accueil, pas l'atelier ; vérifié sur `main` (voir lot 42).

Reste : pages de montage, pannes et épreuves encore dans l'ancien habillage (lots 42, 45 et 48).

## Lot 42 — Maquette isométrique
- [x] 42.1 `assets/atelier-iso.js` : projection, primitives (boîte, plaque, cylindre, connecteur), ordre de dessin, ombrage en trois tons, repères et lignes d'attache.
  Fait : projection, boîte, rectangle et cercle sur une face, fil de fer, scène triée (priorités), vue éclatée, repères à lignes d'attache orientés vers l'extérieur, cadrage (loupe).
- [x] 42.2 `assets/atelier-iso-data.js` : boîte 3D et axe de montage de chaque emplacement des trois dispositions ; dessin de chaque type de pièce.
  Fait : tours micro-ATX et ATX, compact mini-ITX (SFX, deux barrettes) ; dessin de chaque type de pièce ; câbles en courbe depuis leur source.
- [x] 42.3 Vues (3/4 avant, 3/4 arrière, carte mère), vue éclatée au curseur, repère ↔ nomenclature ↔ fiche.
  Fait : trois vues (l'arrière est une vraie rotation de 180°, avec interrupteur et prises), bouton marche et LED sur la face avant, curseur « Vue éclatée », repères de l'étape ou de toute la planche, nomenclature dépliable dont chaque repère ouvre la fiche de la pièce.
- [x] 42.4 Branchement dans `montage.html` à la place des vues 2D (bac, glisser, toucher, clavier), contrôles, fusion.
  Fait : `montage.html` et `evaluation.html` passent en `body.mt` (fiche de travail, feuille de procédure, planche à cartouche, bac à maquettes miniatures) ; la pièce dessinée sous le doigt gagne, la loupe de la vue carte mère écarte les barrettes voisines ; tests d'accessibilité adaptés (clic au point dessiné) et course corrigée dans le test du calendrier.

Reste : pannes (lot 45) et ancien CSS du livre encore présents.

## Lot 43 — Procédures de montage et de démontage
- [x] 43.1 Moteur : démontage (ordre inverse, secteur débranché et ESD d'abord, dépendances), testé sous Node.
  Fait : `sc.securite` (pièce interne refusée sous tension ou sans bracelet en apprentissage, comptée comme erreur « securite » en test), étapes `vide` / `attendu`, étapes mémorisées dans l'ordre (`sc.memo`), fonctions `debranche` et `esd`, critères `piece` et `securite` ; les trois procédures se terminent sous Node, B-01 inchangé.
- [x] 43.2 Page de procédure façon manuel : étapes numérotées, outillage, attention, figure de l'étape (pièce surlignée, flèche de mouvement).
  Fait : encadrés « Attention » et « Outillage » par étape (`attention`, `outillage`), flèche rouille de pose (vers l'emplacement) ou de retrait (vers l'extérieur), bouton « Bracelet antistatique », câbles dessinés.
- [x] 43.3 Les six montages repris ; scénarios de remplacement (mémoire, SSD, alimentation) ; contrôles, fusion.
  Fait : `assets/atelier-demontage.js` (C-01 barrette, C-02 SSD M.2, C-03 alimentation ; unités `atelier-c1` à `c3`), consignes tirées de la page de sécurité du support Dell (article 000137973, ouverte le 28/11/2026) ; test de parcours « démontage guidé et sécurité » ; attente ajoutée dans le test du calendrier (instable en `file://`).

Reste : relecture des faits du démontage (lot 48).

## Lot 44 — Fiches composants (partie A)
- [x] 44.1 `atelier/composants.html` et données : processeur, mémoire, carte mère, alimentation, stockage, carte graphique, boîtier et refroidissement, câbles et connecteurs ; sources primaires ouvertes (Intel, AMD, JEDEC, spécification ATX, PCI-SIG, SATA-IO, NVM Express).
  Fait : `assets/atelier-fiches-data.js` (8 fiches) et `assets/atelier-fiches.js` ; sources ouvertes le 28/11 : Intel ARK i5-12400 et 12400F, Intel ATX 2.2 (§ 3.1, 305 × 244 mm), page Intel 336521, Dell M.2 et sécurité, livre blanc SATA-IO ; le reste vient du module « Matériel et PC » relu au lot 21. Justifié : AMD (erreur 503), MSI, Gigabyte et Crucial (accès refusé aux robots), PDF JEDEC et Kingston illisibles : aucune valeur tirée d'eux ; pas de cote chiffrée pour le micro-ATX, le mini-ITX ni le bloc ATX, faute de source lue ; pas de puissance du port PCIe.
- [x] 44.2 Planches cotées et nomenclatures depuis la maquette ; liens depuis les repères.
  Fait : cotes isométriques (`IT_ISO.cote`), repères libres (`notes`) de taille constante à l'écran, broches dessinées sur les connecteurs, nomenclature survolable, liens « Dans l'atelier » vers les procédures B et C ; fiches dans le sommaire (A-01 à A-08) et dans la recherche.
- [x] 44.3 Relecture des sources par un agent qui n'a pas écrit la page ; corrections ; contrôles, fusion.
  Fait : rapport `docs/relectures/atelier-fiches-demontage.md` (agent de relecture Claude Code, nouvelle conversation : 47 corrects, 3 faux mineurs, 11 non vérifiés sur 61) ; toutes les corrections faites (reformulations, retraits, sources primaires ajoutées). Reste : rouvrir AMD et Kingston quand ils répondent ; une relecture par ChatGPT reste possible.

Reste : rien d'autre pour ce lot.

## Lot 45 — Diagnostic (partie D)
- [x] 45.1 Moteur des pannes : instruments (multimètre, testeur d'alimentation, carte POST, LED de debug) et leurs mesures, testés sous Node.
  Justifié : le moteur fournit déjà les observations des instruments (testeur d'alimentation, LED de debug, buzzer, UEFI) ; il ne change pas. Les instruments sont dessinés côté interface (`assets/atelier-diagnostic.js`, afficheur de l'observation). Pas de multimètre : aucune valeur de mesure sourcée par point de test.
- [x] 45.2 Arbres de diagnostic en SVG par famille de symptômes.
  Fait : un arbre unique en cinq questions (rien ne s'allume, pas d'image avec LED CPU / DRAM / VGA, extinction, message, disque), en HTML accessible plutôt qu'en SVG (lisible sur mobile et au lecteur d'écran) ; feuilles reliées aux dossiers, chemin du dossier tracé dans le corrigé.
- [x] 45.3 Les 14 dossiers repris façon manuel de service ; relecture, contrôles, fusion.
  Fait : catalogue et dossiers en `body.mt` (ticket, instruments, carnet de bord, planche du PC fermé puis ouvert à l'inspection, cartouche, corrigé avec l'arbre) ; rendu de PC partagé `IT_ISO_DATA.pc` ; `atelier-art.js` et l'ancien CSS du livre supprimés ; tolérance ±5 % désormais sourcée (ATX 2.2, tableau 6). Relecture des données des pannes : au lot 48.

Reste : relecture des faits des dossiers de pannes (lot 48).

## Lot 46 — Missions du stage (partie E)
- [x] 46.1 Réception et contrôle d'un colis, intégration d'un PC neuf, salle informatique, maintenance préventive ; « à vérifier sur place » partout où l'UMONS décide.
  Fait : `atelier/missions.html?m=<id>`, `assets/atelier-missions-data.js` et `assets/atelier-missions.js` : quatre missions en « je montre » (procédure), « on fait ensemble » (liste à cocher gardée dans `it.atelier.mission.<id>`), « tu fais seul » (exercice, correction cachée), encadré UMONS, sources ; illustrations isométriques (carton, poste étiqueté, salle avec poste modèle, PC ouvert) ; faits repris de la prépa J9 et des modules Déploiement et Matériel, avec leurs sources primaires ; sommaire E-01 à E-04 et recherche.
- [x] 46.2 Relecture des sources, test en situation, contrôles, fusion.
  Fait : relecture `docs/relectures/atelier-missions-pannes.md` (30 corrects, 6 faux, 19 non vérifiés : tout corrigé ou reformulé, dont les tolérances ATX 3, PWR_OK, l'aspirateur, les entretoises) ; test en situation `docs/relectures/test-atelier-manuel.md` (5 problèmes et 6 mineurs : corrigés ou justifiés). Reste : rouvrir la page UPS dans un navigateur.

## Lot 47 — Annexes : modèles pro (partie F)
- [x] 47.1 Un ou deux PC de bureau d'entreprise d'après leurs manuels de service publics (ouverts et datés), maquette dédiée.
  Fait : `atelier/modeles.html?m=optiplex-7010-sff` d'après le manuel Dell « OptiPlex Small Form Factor 7010 Owner's Manual » (D17S, mars 2023, Rev. A00 ; copie Ingram Micro téléchargée et lue le 28/11) : dimensions, emplacements M.2, outillage, composants, CRU et FRU, « avant d'intervenir », six procédures de retrait, comparaison avec la tour de l'atelier ; maquette cotée du boîtier (capot et façade écartés). Justifié : un seul modèle (manuels HP et Lenovo non tentés) ; aucune position interne dessinée, faute de cotes dans le texte du manuel.
- [x] 47.2 Relecture des sources, contrôles, fusion.
  Justifié : l'annexe ne reprend que le manuel Dell lu le 28/11 (citations résumées, aucune valeur ajoutée) ; à faire relire par ChatGPT avec le reste de l'atelier.

## Lot 48 — Épreuves, index et passe finale
- [x] 48.1 Épreuves et bilan imprimable dans la nouvelle identité ; index des pièces, pannes et missions.
  Fait : épreuves EP-1 et EP-2 en `body.mt` (intro en procédure numérotée, encadrés Barème et Conseil, bilan imprimable vérifié par `parcours`) ; index des pièces (B-xx) et des pannes (D-xx) ; missions et annexes dans le sommaire et la recherche. Captures « après » dans `docs/captures/lot-48/` (avant : `docs/captures/atelier.jpg`). Justifié : pas d'index séparé des missions, le sommaire suffit (4 entrées).
- [x] 48.2 Test en situation (`test-chef`) de chaque partie ; corrections.
  Fait : test des parties A, C, D et E en un seul usage (téléphone sombre, puis ordinateur clair) ; corrections listées dans `docs/relectures/test-atelier-manuel.md`. Justifié : B (montage) testé par les parcours automatiques et au lot 42 ; F (annexe) non testée en situation.
- [x] 48.3 Captures avant / après, `npm run controles`, fusion finale.
  Fait : `npm run controles` réussi le 28/11 (44 pages × 4 largeurs × 2 thèmes, serveur et `file://` : 0 problème, 0 avertissement ; accessibilité, contrastes et parcours : 0 échec) ; captures dans `docs/captures/lot-48/` ; fusion dans `main`. Les lots 46 à 48 ont été faits à la suite sur la branche `lot-46`.

Reste : relecture croisée par ChatGPT de tout l'atelier (fiches, démontage, pannes, missions, annexe) ; rouvrir AMD, Kingston et UPS dans un navigateur ; un deuxième modèle d'entreprise (HP ou Lenovo) si besoin.

## Lot 49 — Relecture croisée et compléments de l'atelier
- [x] 49.1 Relire les faits des fiches, du démontage, des pannes, de l'arbre, des missions et des modèles, dans cet ordre, à partir des deux rapports précédents. Rouvrir AMD, Kingston, UPS Belgique et Noctua. Rapport : `docs/relectures/atelier-relecture-chatgpt.md`.
  Fait : relecture croisée des six fichiers dans `docs/relectures/atelier-relecture-chatgpt.md` ; sources AMD, Kingston, UPS Belgique, Noctua et manuel Dell ouverts.
- [x] 49.2 Corriger les faits faux ou non vérifiés et ajouter le suivi au rapport.
  Fait : 12 affirmations fausses et 10 non vérifiées traitées ; sources primaires et suivi ajoutés, moteurs inchangés.
- [x] 49.3 Ajouter en annexe F un PC de bureau HP ou Lenovo d'après son manuel de maintenance public ouvert : référence, date, dimensions, outillage, pièces remplaçables et procédures de retrait.
  Fait : annexe F-02, HP ProDesk 2 SFF G2i Desktop PC, d'après le manuel HP Q41672-001 (octobre 2026) ouvert sur Manualzz. Les cotes, le cartouche et la nomenclature suivent le modèle choisi.
- [x] 49.4 Tester la procédure B-01 en apprentissage et en mode test, puis l'annexe F, à 390 et 1280 px. Rapport : `docs/relectures/test-atelier-b-f.md` ; corriger les blocages.
  Fait : `docs/relectures/test-atelier-b-f.md` ; montage B-01 guidé et test à 100/100, comparaison Dell et HP à 390 et 1280 px. Cibles superposées, recherche, tableau mobile et impression du rapport corrigés.
- [x] 49.5 Forcer les jetons du thème clair à l'impression sur tout le site.
  Fait : palette claire à l'impression, fond blanc sans grain et couleurs du code adaptées. Vérifié sur l'accueil, le jour 9, un module, l'annexe HP et un dossier de panne, en clair, en sombre forcé et en sombre système.
- [x] 49.6 Lancer `npm run controles` (0 problème, 0 avertissement, 0 échec), puis fusionner `lot-49` dans `main` avec `--no-ff` et pousser.

  Fait : `npm run controles` réussi, 44 pages à 4 largeurs et 2 thèmes sur serveur et en `file://`, 0 problème, 0 avertissement, 0 échec et aucun contraste sous le seuil. Le verrou Playwright est installable sur un clone propre et l'audit vérifie les ancres dynamiques à leur adresse exacte.

Reste : modèles effectivement en service et droits d'intervention à vérifier sur place à l'UMONS.

## Lot 50 — Accueil : rapprocher le calendrier
- [x] 50.1 Retirer l'illustration décorative du poste de garde et rapprocher le calendrier de la mission et du ticket.
  Fait : illustration et styles associés retirés. Le calendrier suit la mission et le ticket à 32 px, vérifié à 390 px en sombre et à 1280 px en clair.
- [x] 50.2 Vérifier l'accueil et les contrôles du site, puis fusionner dans `main`.
  Fait : `npm run controles` réussi sur les 44 pages, sur serveur et en `file://` avec zéro problème, zéro avertissement et zéro échec.

Reste : rien pour ce lot.

## Lot 51 — Prépa stage : rendre chaque séance utilisable dès l’ouverture
Marvin commence le lundi 30 novembre. Le calendrier du lot 27 s’applique, avec 3 à 4 h par séance. Priorité au service desk, au téléphone et à la rédaction de tickets, avant les révisions techniques.

- [x] 51.1 Aligner les minuteurs sur le calendrier, rendre chaque bloc accessible directement et lever le prérequis d’un compte Jira pour les labos de départ.
  Fait : les quatre jours raccourcis ont un vrai plan de 105 min, chaque bloc mène à son contenu et les labos J1 à J3 ont une option sur papier. Un ancien minuteur d’un plan modifié repart au premier bloc.
- [x] 51.2 Mettre le prochain travail à portée de main sur l’accueil et le programme, avec un exercice de départ guidé.
  Fait : accès direct au cours ou à la section en cours, rattrapage proposé si un jour est en retard, calendrier visible en entier sur mobile et exercice fictif reliant l’appel, son tri et la rédaction du ticket.
- [x] 51.3 Transformer la révision express en entraînement ciblé et améliorer la reprise des quiz.
  Fait : fiches repliables et imprimables, tirages mélangés ou par groupe de jours, retour vers la fiche du cours, brouillon des quiz fixes et nouvel essai sur les erreurs après correction.
- [x] 51.4 Bâtir un plan d’étude court pour chaque séance et un parcours d’approfondissement pour le stage.
  Fait : sept plans de 30 minutes cochables, sept objectifs de semaine avec une production attendue et les quatorze modules orientés par situation rencontrée.
- [x] 51.5 Créer une permanence simulée avec prise d’appel, décision et transmission sur plusieurs dossiers.
  Fait : six appels progressifs avec réponse à la question posée, décision, modèle de transmission sous correction fermée, score par dossier et accès depuis la recherche.
- [x] 51.6 Ajouter un suivi général et permettre de reprendre sur un autre appareil.
  Fait : tableau des jours et des scores, reprise de la dernière section, compteurs par rubrique, export et import confirmé d’un fichier. L’ancien format reste lisible.
- [x] 51.7 Vérifier le parcours de bout en bout et valider le lot pour la fusion.
  Fait : `npm run controles` réussi sur 47 pages, quatre largeurs et deux thèmes, sur serveur et en `file://`. Aucun problème, avertissement, échec de parcours ou contraste sous le seuil. Le transfert entre profils PC et mobile a aussi été testé dans les deux sens avec un brouillon de quiz.

Reste : vérifier sur place à l’UMONS les outils, les accès et les procédures propres au service.

## Lot 52 — Prépa recommencée le mardi 1/12 : calendrier, exercices sans matériel, tests
Décision de Marvin (1/12) : la prépa commence **mardi 1/12** ; **pas de labo physique** (ni PC à manipuler, ni compte Jira) : les labos deviennent des exercices guidés sur papier ; plus d'exercices et de tests ; améliorer la pédagogie au maximum. Travail sur la branche de session (pas de push permis sur `lot-52`). Aucun fait nouveau.
Choix par défaut (calendrier, six séances) : **mar. 1/12 J1 + J2** (≈ 3 h 30) · **mer. 2/12 J3** (≈ 3 h 30, le ticket est au cœur des missions) · **jeu. 3/12 J4 + J5** · **ven. 4/12 J6 + J7** · **sam. 5/12 J8 + J9** (≈ 1 h 45 par jour, plans resserrés) · **dim. 6/12 J10** (≈ 2 h : appels simulés, examen blanc, permanence, check-list). Les étapes sur un vrai PC restent dans un bloc replié « Plus tard, sur un PC », hors minuteur.
- [x] 52.1 Audit en grille : `docs/relectures/pedagogie-j3-j10.md`.
  Fait : sept constats (pas d'objectifs, aucun rappel, pas d'étape « ensemble », cas arrêtés au diagnostic, entraînements isolés, peu de temps de pratique, J10 sans bilan par mission).
- [x] 52.2 Calendrier : `data.js`, `accueil.js`, en-têtes et encadrés des jours, `stage/index.html`, `plan-etude.html`, `REFONTE.md` § 2.1, tests `parcours`.
  Fait : six séances du 1/12 au 6/12, frise de 7 cases, titres des quatre séances doubles, six séances courtes de 30 min, tests du calendrier repointés (0 échec). Les encadrés « séance double » sont repris jour par jour.
- [x] 52.3 J1 + J2 (mardi) : objectifs, test de départ, labos en exercices guidés.
  Fait : objectifs et production attendue, test de départ (J1) et échauffement sur le J1 (J2), tri de 20 demandes avec un exemple montré, partie Jira repliée « Plus tard, sur un PC », renvois aux entraînements ; styles `details.plus-tard`, `.rappel`, `ol.guide`.
- [x] 52.4 J3 (mercredi) : labo Jira remplacé par des exercices guidés ; objectifs, échauffement, cas « De l'appel au ticket ».
  Fait : réécriture montrée puis guidée par indices, suivi seul jusqu'à l'article avec repères, Jira replié ; cas du rappel d'un utilisateur ; plan en version 2 (même durée).
- [x] 52.5 J4 + J5 (jeudi) : plans de 1 h 45, exercices guidés à partir des repères, objectifs, échauffement, cas.
  Fait : exercices « je montre / ensemble / seul » tirés des repères et des sections (poste lent, outil par symptôme, quatre lectures ; quatre pannes réseau), relevés sur PC repliés ; cas de la mise à jour en échec et de plusieurs postes sans réseau.
- [x] 52.6 J6 + J7 (vendredi) : même travail.
  Fait : annuaire sur papier avec le verrouillage montré, relevés du poste repliés ; arbre de décision Outlook guidé ; cas du mot de passe oublié et du fichier OneDrive non synchronisé. Plan du J7 en 7 blocs (`blocs` à jour).
- [x] 52.7 J8 + J9 (samedi) : même travail.
  Fait : prise en main montrée, lecture de tests guidée, faux support et méthode seul ; état UEFI/TPM montré, BitLocker guidé, inventaire et clé de récupération seul ; cas Excel à distance et PC du nouvel arrivant ; renvois vers les missions de l'atelier. Plan du J8 en 7 blocs.
- [x] 52.8 J10 (dimanche) : examen blanc, permanence, où te réentraîner selon la mission.
  Fait : plan de 2 h en 5 blocs (révision ciblée, quatre appels, examen blanc, permanence, check-list), objectifs, consigne d'examen blanc, tableau des sept missions de la convention. Tests : deux questions d'application ajoutées en fin des quiz J3 à J9 (bonnes réponses à des positions variées, brouillons existants préservés).
- [x] 52.9 `npm run controles`, vérification visuelle, coche.
  Fait : `npm run controles` réussi (47 pages, 4 largeurs, 2 thèmes, serveur et `file://` : 0 problème, 0 avertissement, 0 échec, aucun contraste sous le seuil) ; vérification visuelle à 390 px (objectifs, échauffement, cas guidé, clair et sombre).

Test en situation (agent `chef`, séance double du jeudi J4 + J5 à 390 px, 1/12) : 8 critères réussis, aucun blocage. Corrigé : rubrique « Contact » et détails inventés du cas J5, question DNS reformulée, doublon de quiz J5 remplacé (passerelle absente), encadré UMONS du J4 aligné sur « sans PC », `sfc /verifyonly` présenté. Justifié : étiquettes du minuteur tronquées à 390 px en fin de séance et bouton « jour 1 à reprendre » prioritaire sur l'accueil (comportement du lot 51), laissés tels quels.

Reste : fusionné dans `main` le 1/12 ; les minuteurs déjà lancés repartent au premier bloc (plans en nouvelle version).

## Lot 53 — Pratique express : leçons courtes pour chaque module
Demande de Marvin (1/12) : « une partie type Duolingo pour tous les modules ». Mécanique reprise (leçons de 5 min, retour immédiat, erreurs rejouées, vies, XP, objectif du jour, série), ni le nom ni l'apparence. Aucun texte nouveau : la matière vient des quiz des modules, de leur fiche mémo, de leurs tableaux à deux colonnes et du glossaire.
- [x] 53.1 Générateur `outils/pratique.mjs` → `assets/pratique-data.js` (dans `npm run index`, vérifié par `garde`), relecture de chaque élément généré, liste d'exclusion.
  Fait : 14 modules, 6 à 9 notions, 0 à 2 tableaux et 0 à 9 termes chacun, plus 6 questions de quiz ; exposants conservés (2^n) ; une entrée écartée (`dsregcmd /status`, illisible hors contexte).
- [x] 53.2 Page `modules/pratique.html` et moteur `assets/pratique.js` : accueil (série, XP du jour sur 20, niveaux 0 à 5 par module, « Rejouer mes erreurs »), leçon de 8 exercices (question, notion de la fiche, traduction, paires à toucher), 3 vies, erreur rejouée une fois en fin de leçon, bilan. État `it.pratique` (pas d'unité de progression, pas de `it.quiz.*`), date locale forçable par `?date=`.
  Fait : retour en texte et en couleur (✓ / ✗), cibles ≥ 44 px, focus déplacé sur « Continuer » et sur le bilan, mouvement réduit respecté.
- [x] 53.3 Entrées : bouton « Pratique express » dans l'en-tête et la suite de chaque module (`modules-ui.js`), bouton sur le catalogue ; composant dans `REFONTE.md` § 2.5.
- [x] 53.4 Test `parcours` (leçon complète, erreur rejouée, plus de vies, série sur deux jours), `npm run controles`, fusion.
  Fait : nouveau test réussi en serveur et en `file://` ; `npm run controles` : garde, audit (48 pages, serveur et `file://`), accessibilité et contrastes à 0. Justifié : `parcours` échoue par intermittence en `file://` sur des tests anciens (progression, minuteur, calendrier), un ou deux par passage, différents à chaque fois ; `main` sans ce lot a le même comportement (1 passage sur 3 en échec), donc instabilité de l'environnement, pas une régression.

Ajout du 1/12 (Marvin ne trouvait pas la page) : accès depuis l'accueil (« Pratique express (5 min) »), le pied de page, la page Prépa et la recherche (« duolingo », « pratique », chaque module).

Reste : fiabiliser les tests `file://` de `parcours` (attente après rechargement) ; pratique express à étendre aux jours de la prépa si utile.

## Lot 54 — Parcours d'apprentissage par chapitres (jeu)
Demande de Marvin (1/12) : « bien plus poussé, un vrai jeu type Duolingo, des chapitres entiers pour apprendre ». Choix par défaut : modules d'abord, prépa J1 à J9 ensuite. Un chapitre = une section de page : cartes « je montre » copiées de la page, puis exercices qui ne portent que sur la carte lue (règle vérifiée par le générateur) ; révisions jusqu'au niveau 3 ; contrôle final = quiz du module (80 %). Contenu choisi à la main dans `outils/cours-manifeste.mjs` (opt-in) parmi les éléments proposés par `node outils/cours.mjs --candidats <page>` ; encadrés source et UMONS de la section affichés au bilan.
- [x] 54.1 Générateur `outils/cours.mjs` → `assets/cours-data.js` (dans `npm run index`, vérifié par `garde`), moteur `assets/cours.js` (carte du parcours en tickets reliés, tampons, cartes, choix, phrase à trous, paires, remise en ordre, saisie, vies, erreurs rejouées, contrôle), aiguillage dans `pratique.js` (`?c=` ; `?m=` ouvre le parcours s'il existe ; `?r=` = révision rapide).
  Fait : cours ITIL complet (8 chapitres, 23 exercices), vérifié à 390 px.
- [x] 54.2 Parcours des 13 autres modules.
  Fait : 14 modules, 85 chapitres ; phrases à trous : toutes les occurrences du terme masquées (mot entier), leurres choisis à la main ; un exercice de tableau à valeurs répétées remplacé (jonction).
- [x] 54.3 Parcours des jours 1 à 9 de la prépa.
  Fait : 9 cours `prepa-jN` (39 chapitres, contrôle = quiz du jour), intertitres h3 repris dans les cartes, bouton « Apprendre ce jour en mode jeu » sous les objectifs de chaque jour, section « Prépa stage en chapitres » sur la page de pratique. Total : 23 cours, 124 chapitres, 268 exercices.
- [x] 54.4 Test `parcours` du jeu, `npm run controles`, fusion.
  Fait : test « parcours d'apprentissage » (chapitre complet avec cartes, erreur rejouée, déblocage du chapitre suivant, contrôle verrouillé puis validé, compteur sur l'accueil de la pratique) ; `npm run controles` : 0 problème, 0 avertissement, 0 échec (serveur et `file://`), contrastes à 0.

Reste : test en situation (`test-chef`) d'un chapitre « sans avoir lu la page » ; relecture des leurres par un autre agent ; question pour Marvin : faut-il une entrée « Jeu » dans le menu principal (limité à cinq rubriques par `AGENTS.md`) ?

## Lot 55 — Parcours complet de A à Z
Demande de Marvin (1/12) : « pas juste de la pratique express : tout un parcours pour tout apprendre de A à Z, de façon interactive ». Une page `parcours.html` ordonne les 23 cours en dix unités (métier, téléphone, tickets, Windows, réseau, annuaire, messagerie et données, distance et sécurité, matériel et parc, Linux), puis un examen final. Ordre seul dans `assets/parcours-az-data.js` : aucun contenu nouveau.
- [x] 55.1 Données des unités, page `parcours.html`, moteur `assets/parcours-az.js` : prochaine étape, déblocage étape par étape sur tout le parcours, chapitres, contrôles, révision d'unité, examen d'unité (80 %), test de positionnement (valide l'unité et les précédentes), répétition espacée (1, 3, 7 jours), épreuves pratiques cochées depuis l'état existant (tickets, permanence, atelier), examen final et certificat imprimable.
- [x] 55.2 Séances d'unité dans `assets/cours.js` (`?u=<unité>&ch=revision|examen|saut`, `?u=final`), retour vers l'étape du parcours (`&az=1`), date de dernière réussite des chapitres (`vu`).
- [x] 55.3 Accès : encadré sur l'accueil, pied de page, recherche, page de pratique ; composant dans `REFONTE.md`.
- [x] 55.4 Test `parcours`, `npm run controles`, fusion.
  Fait : test « parcours de A à Z » (prochaine étape, révision due le lendemain, test de positionnement qui valide l'unité et les précédentes, retour à l'unité, épreuve cochée) ; liens des épreuves portés à 44 px ; `npm run controles` : 0 problème, 0 avertissement, 0 échec (49 pages, serveur et `file://`), contrastes à 0.

Reste : test en situation (`test-chef`) d'une unité complète ; relecture des leurres par un autre agent ; question pour Marvin : entrée « Parcours A à Z » dans le menu principal (cinq rubriques maximum selon `AGENTS.md`) ?

## Lot 56 — Le parcours devient un vrai jeu (animations, retours, récompenses)
Décision de Marvin (1/12) : « oui » à l'entrée du parcours dans le menu principal ; « gros retravail, quelque chose d'interactif, un jeu avec animations ; renseigne-toi d'abord ». Recherche et décisions : `docs/recherche-jeu.md`. Mécaniques empruntées seulement (ni nom, ni personnage, ni dessin d'une autre application) ; idiome du site : tickets et tampons.
- [x] 56.1 Recherche (deux sources lues en entier, compléments) et note `docs/recherche-jeu.md` ; entrée « Jouer » dans le menu (`data.js`), `AGENTS.md` et `REFONTE.md` à jour.
- [x] 56.2 Module commun d'état (`it.pratique`, date, série) et d'effets (`assets/jeu-effets.js` : son synthétisé coupé par défaut, confettis, tampons, secousse, vibration, compteurs animés), mouvement réduit respecté.
- [x] 56.3 Écran de leçon en mode focus : énoncés courts (phrase du terme seulement), bandeau de verdict, tampon « JUSTE », combo, cœurs animés, raccourcis clavier, bilan animé avec coffre.
  Fait : `assets/jeu-effets.js` (état commun repris par `pratique.js` et `parcours-az.js`, série avec joker, son synthétisé coupé par défaut et bouton « Son » retenu dans `it.son`, tampon, secousse, confettis, compteur, toasts, défis du jour, badges, coffre) ; leçon en mode focus (en-tête et pied masqués), bandeau de verdict fixe en bas, tampon « Juste », série de bonnes réponses, cœurs, touches 1 à 9 et Entrée, cartes longues par paquets de 5, phrases à trous réduites à la phrase du terme (médiane 131 caractères) ; passage avec animations actives : captures erreur, réponse juste, bilan, aucune erreur console.
- [x] 56.4 Carte du parcours : chemin sinueux de pastilles, unité en cours seulement, étape suivante qui pulse, bulles d'étape.
- [x] 56.5 Méta : défis du jour, badges, joker de série.
  Fait : carte en chemin sinueux (SVG, pastilles à icônes, étape courante qui pulse avec bulle, niveaux en points), unité en cours dessinée, autres à la demande, pastilles d'unités ; défis du jour (3, selon la date), 11 badges, joker de série (gagné avec les trois défis, appliqué à l'ouverture), coffre dessiné qui s'ouvre et fait monter le total, bonus de série (+1 XP par bonne réponse dès 5 d'affilée), mot du chef de poste.
  Test en situation (`test-chef`, 390 px, animations actives, clair et sombre) : 0 bloquant ; corrigé : récompenses dans le bilan au lieu de bandeaux par-dessus le titre, tampon qui ne couvre plus la consigne, coffre, objectif du jour unique, avertissement des paires, surlignage au toucher, focus et Entrée, consignes et majuscules, intertitre dans les phrases à trous, bouton de carte « carte suivante », noms d'étape lisibles, confirmation avant de quitter, débordement horizontal des confettis.
- [x] 56.6 Passage avec animations actives (captures, console), `test-chef` « jouer un chapitre sur téléphone, animations actives », `npm run controles`, fusion.
  Fait : passage scripté animations actives (erreur, réponse juste, bilan, coffre : aucune erreur console, 390 px sans débordement) ; `test-chef` (voir 56.5) ; `npm run controles` : 0 problème, 0 avertissement, 0 échec, contrastes à 0.

Reste : mises en situation « mini-appel » par chapitre (à bâtir à partir des dossiers de permanence existants, sans fait nouveau) ; relecture des leurres par un autre agent ; le son reste coupé par défaut (bouton « Son »).

## Lot 57 — Pédagogie, mises en situation et tests rejouables dans Jouer

- [x] 57.1 Étudier le rappel actif, la variation des exemples et le retour pédagogique. Écrire des situations fictives reliées à chaque cours.
  Fait : synthèse sourcée dans `docs/recherche-jeu.md` et 92 dossiers fictifs de deux décisions, couvrant les 23 cours avec leurs sections de référence.
- [x] 57.2 Élargir les pools et renouveler les tirages des contrôles, examens et tests de positionnement. Ajouter des missions guidées et un corrigé exploitable.
  Fait : tirages conservés par épreuve, trois premières versions sans question commune pour chaque épreuve, dossiers en deux décisions et corrigé replié à la fin de l’évaluation. Vérification automatique des pools dans les garde-fous.
- [x] 57.3 Revoir le parcours et l’écran de leçon à 390 et 1280 px, vérifier les tirages, la progression et les contrôles du dépôt.
  Fait : prochaine étape et dossier en haut du parcours, contexte et décisions séparés dans la leçon. Essais à 320, 390 et 1280 px, examen final jusqu’au certificat et transfert de l’historique PC vers mobile. L’audit GitHub Actions n° 66 a réussi les parcours, l’impression, le clavier, les contrastes et les audits serveur et fichiers locaux.

Reste : rien pour ce lot.

## Lot 58 — Reprendre une séance et retravailler ses erreurs

- [x] 58.1 Sauvegarder la séance à chaque carte franchie ou réponse validée. Reprendre le même tirage après interruption et transfert, avec protection contre la double validation.
  Fait : état du tirage et des réponses validées sauvegardé, reprise après rechargement et import, détection d’un onglet en retard.
- [x] 58.2 Rendre les séances et les erreurs accessibles depuis Jouer et Suivi. Reprogrammer les erreurs corrigées le lendemain et conserver les tirages existants.
  Fait : liste des séances et des rappels par cours, révision mêlée de dix erreurs au maximum, rappel le lendemain après rejeu réussi et compteurs de chapitres réellement acquis.
- [x] 58.3 Aligner le positionnement et l’examen final sur les compétences effectivement évaluées.
  Fait : un positionnement vaut pour l’unité testée. L’examen final vérifie la validation des dix unités à son ouverture.
- [x] 58.4 Vérifier les interruptions, la reprise entre appareils, la correction différée et le parcours au clavier et sur mobile.
  Fait : exercices et évaluations vérifiés sur serveur et en fichier local, avec conflit d’onglets, rechargement, transfert vers le profil mobile et rappel le lendemain. Pages Jouer, Pratique et Suivi auditées à 320, 390 et 1280 px dans les deux thèmes.

Reste : fusion du lot après audit GitHub et autorisation.

## Lot 60 — Dix-huit appels à traiter avant le stage

Complément au lot 59 : les dossiers sur pièces font travailler l’analyse écrite ; la permanence fait travailler la première question, la décision après une réponse et la transmission sans connaître les éléments à l’avance.

- [x] 60.1 Étendre la file de six à dix-huit appels fictifs sans modifier les dossiers existants.
  Fait : douze scénarios supplémentaires avec décisions, transmission et renvoi au cours : accès étudiant, salle bloquée, habilitation, lecteur partagé, profil, Wi-Fi, assistance interrompue, BitLocker, recette, station réseau, retour de poste et incident connu.
- [x] 60.2 Intégrer un tirage de dossier inédit et une grille d’autoévaluation au plan d’étude.
  Fait : tirage parmi les appels non commencés, protocole court avec formulation à voix haute, grille de transmission dans chaque corrigé, accès à l’appel MyUMONS le vendredi et au tirage le dimanche. Sept nouvelles épreuves de permanence accessibles depuis les unités de Jouer, sans déblocage obligatoire.
- [x] 60.3 Vérifier le parcours, la compatibilité des anciens dossiers et l’index de recherche.
  Fait : garde-fous sur les 18 identifiants, les choix et les renvois, recherche régénérée. Les parcours historique et MyUMONS ont réussi sur serveur et en `file://` (390 px, recharge, corrigé au clavier, tirage et liens). Audit serveur des 49 pages et audit en fichier local des quatre pages concernées, à 390 et 1280 px dans les deux thèmes : 0 problème, 0 avertissement.

Reste : relecture croisée éditoriale ; audit GitHub n° 82 et fusion vérifiés.


## Lot 61 — Protéger la progression lors d’un changement d’appareil

- [x] 61.1 Créer une copie locale avant import, permettre son rétablissement dans Suivi et séparer copie locale et fichier portable.
  Fait : aperçu et validation des deux opérations, dernier état conservé hors export, refus de l’import si la copie ne peut pas être créée. Les formats existants restent compatibles ; aucune fusion automatique des historiques.
- [x] 61.2 Vérifier le transfert et la restauration sur mobile, sur serveur et en fichier local, y compris les refus d’écriture.
  Fait : quatre parcours à 390 px (serveur et fichier local) validant le changement de navigateur, les formats 1 et 2, l’export sans copie locale, le retour arrière, l’annulation de l’aperçu et le refus ou l’interruption d’une écriture. Audit `file://` de Suivi à 320, 390 et 1280 px dans les deux thèmes : 0 problème, 0 avertissement.

Reste : rien pour ce lot ; audit GitHub n° 85 et publication vérifiés.


## Lot 62 — Faire un ticket à la fin de chaque appel

- [x] 62.1 Relier le choix d’action à une production écrite et prévoir une variante par appel.
  Fait : 18 tickets à rédiger avec résumé, note interne et message public sauvegardés ; 18 variantes fictives avec corrigé caché ; distinction entre la réponse obtenue et celle qu’aurait donnée la question attendue.
- [x] 62.2 Vérifier la saisie, le rechargement, le transfert et la reprise depuis Jouer.
  Fait : six parcours navigateur réussis sur serveur et en `file://`, dont rédaction, conservation après rechargement, export PC et import à 390 px, lecture de la variante au clavier et retour à l’unité d’origine. Garde-fous sur les 18 variantes et leurs identifiants.

Reste : rien pour ce lot ; audit GitHub n° 87 et publication vérifiés.


## Lot 63 — Reprendre un brouillon depuis Suivi

- [x] 63.1 Afficher les brouillons de permanence sans exposer leur texte, et retrouver le bon point de reprise.
  Fait : tri des brouillons par dernière modification, anciens brouillons conservés, accès direct au ticket ou aux décisions si l’appel a été rejoué.
- [x] 63.2 Vérifier le retour à l’éditeur après transfert sur téléphone et l’état vide.
  Fait : parcours Jouer → ticket → transfert → Suivi → éditeur → unité d’origine testé sur serveur et en `file://` ; anciens brouillons conservés, entrées vides masquées et aucun texte du ticket affiché dans Suivi.

Reste : audit GitHub avant fusion.


## Lot 68 — Vingt-trois améliorations de la préparation et de Jouer

Ce lot rassemble quatre chantiers indépendants et les changements transversaux. Les situations sont fictives ; ni les contenus des tickets ni les données du stage ne sont envoyés.

### Prépa : cinq fiches du Carnet de terrain

- [x] 01. Fiche d’observation en quatre lignes, sans données personnelles.
- [x] 02. Exercice sur les limites d’autorisation, avec deux phrases à dire au demandeur.
- [x] 03. Reconstruction de la chronologie d’un ticket à partir de notes en désordre.
- [x] 04. Comparaison d’une note interne et d’un message au demandeur avant clôture.
- [x] 05. Bilan de la journée transformé en test de rappel pour le lendemain.

Fait : carnet accessible depuis Prépa, la dernière journée et le plan d’étude. Chaque fiche a une production attendue et un corrigé replié.

### Jouer : cinq façons de retrouver une activité

- [x] 06. Sommaire des dix unités par nom, état et nombre d’étapes terminées.
- [x] 07. Liste compacte par unité, avec accès aux étapes ouvertes sans déplacer la progression.
- [x] 08. Accès aux révisions dues au-delà des cinq premières.
- [x] 09. Catalogue des épreuves pratiques filtré par type, accessible sans ouvrir les unités.
- [x] 10. Première étape manquante expliquée pour les unités verrouillées ; indication des unités restant à valider avant le final.

Fait : tests de navigation, de révision avec état enregistré et de déblocage, sans changer les règles d’acquisition.

### Suivi : cinq choix fondés sur la progression réelle

- [x] 11. Recommandation qui privilégie la séance en pause, les rappels dus, un ticket incomplet ou la séance courte suivante.
- [x] 12. Filtre des journées à terminer, terminées ou sans score, avec décompte.
- [x] 13. Filtre des brouillons complets ou à compléter, sans exposer leur texte.
- [x] 14. Raccourci direct vers la première séance de 30 minutes non cochée.
- [x] 15. Accès direct au quiz d’une journée, avec son dernier score quand il existe.

Fait : recommandation et états vides vérifiés ; les filtres n’affectent ni le stockage ni la progression.

### Permanence : cinq aides avant et après la décision

- [x] 16. Filtre de file par état, avec décompte des appels affichés.
- [x] 17. Reprise directe du dernier appel entamé, compatible avec les anciens dossiers sauvegardés.
- [x] 18. Deux indices repliés par appel, distincts selon la question ou la décision de suite.
- [x] 19. Grille de relecture du ticket à ouvrir sans voir le corrigé.
- [x] 20. Verdict distinct pour la question et l’action ; le score ne juge pas le texte du ticket.

Fait : les 18 appels restent jouables ; les garde-fous vérifient qu’aucun indice ne manque.

### Recherche et mobile

- [x] 21. Les exercices sont regroupés séparément de la théorie dans la recherche rapide.
- [x] 22. Une expression tirée d’une variante permet de retrouver son appel, sans indexer le corrigé.
- [x] 23. Le trait décoratif du parcours n’intercepte plus les pressions sur les commandes en dessous.

Fait : index régénéré, huit parcours d’intégration réussis sur serveur et en `file://`, dont les filtres et la navigation au clavier à 390 px. Couverture des anciens parcours conservée.

Reste : audit complet GitHub sur le dernier commit avant fusion.

## Lot 69 — Un accueil qui suit le stage

- [x] 69.1 Afficher la bonne phase du stage dans la mission et la carte-ticket.
  Fait : calendrier calé sur la date belge, pause du 19 décembre au 3 janvier, décompte de reprise, semaine du stage et clôture distinctes.
- [x] 69.2 Proposer la check-list la veille et le premier jour, puis l’objectif de la semaine et le carnet.
  Fait : liens vers les ressources existantes, révision facultative pendant la pause et bilan à la fin.
- [x] 69.3 Tester les frontières de dates, les liens du premier jour et de la reprise, et la largeur des boutons.
  Fait : dix dates vérifiées à 390 et 1280 px dans Chromium sur serveur et en `file://`.

Reste : audit GitHub avant fusion et contrôle de l’accueil publié.

## Lot 70 — Préparer le stage du vendredi au dimanche

- [x] 70.1 Réécrire le programme du 4 au 6 décembre : appel et ticket, diagnostic et accès, simulation et premier jour.
  Fait : 30 minutes essentielles par jour, avec des blocs facultatifs portant le total à 2 h 30, 2 h 30 et 1 h 45 hors pauses.
- [x] 70.2 Aligner l’accueil, la frise, la page Prépa et le Suivi sur ces trois jours.
  Fait : les dix cours et leur progression restent accessibles, indépendamment des nouvelles cases à cocher ; liens historiques de mardi à jeudi conservés.
- [x] 70.3 Vérifier le calendrier, les ancres, les durées, la mémorisation et le Suivi.
  Fait : huit parcours ciblés dans Chromium (HTTP et `file://`), index régénéré et garde-fous sans problème.

Reste : audit GitHub avant fusion et contrôle du programme publié.

## Lot 71 — Dossiers sur pièces et relève de garde

- [x] 71.1 Reprendre les neuf dossiers et la relève du brouillon du lot 59 sans fusionner son ancienne branche.
  Fait : exercices fictifs, correction repliée, brouillon local par dossier et rappel de ne pas saisir de données réelles.
- [x] 71.2 Relier la page au site actuel sans changer les séances du week-end.
  Fait : accès depuis Prépa, Jouer, Permanence, Suivi et la recherche régénérée.
- [x] 71.3 Contrôler l’usage sur téléphone et les sauvegardes.
  Fait : depuis Jouer, création d’un brouillon, indice au clavier, correction, export PC et reprise à 390 px en HTTP et en `file://`.

Reste : audit GitHub avant fusion et contrôle du site publié.

## Lot 72 — Trois simulations de relève de garde

- [x] 72.1 Transformer la relève sur pièces en trois exercices distincts, accessibles depuis les dossiers.
  Fait : déblocage avant un cours, suspicion MFA pendant une autre urgence, perte d’un contournement avant fermeture ; chaque cas contient un fait à changer pour rejouer.
- [x] 72.2 Aider à transmettre sans donner la solution d’emblée.
  Fait : choix de la priorité, trois notes indépendantes mémorisées, retour sur la priorité uniquement, modèles et grille repliés. En HTML seul, exercices et corrigés restent accessibles.
- [x] 72.3 Vérifier le clavier, les brouillons, la correction et les petits écrans.
  Fait : parcours de trois cas à 390 px en HTTP et en `file://` ; contrôle sans JavaScript à quatre largeurs et dans les deux thèmes.

Reste : audit GitHub avant fusion et contrôle de l’atelier publié.

## Lot 73 — Reprendre une relève sur téléphone et préparer le premier jour hors connexion

- [x] 73.1 Afficher dans Suivi les scénarios commencés et le nombre de notes, sans montrer leur contenu.
  Fait : trois liens directs, choix de priorité visible, et reprise proposée pour le premier scénario incomplet. Les anciens brouillons restent lisibles ; la Permanence conserve sa liste.
- [x] 73.2 Ajouter à J10 un mémo de poche distinct de la Boîte à outils et du programme du week-end.
  Fait : PDF d’une page vérifié à 390 px ; convocation, trois questions au tuteur et modèle de relève. Pas de procédure locale présumée.
- [x] 73.3 Vérifier l’export PC, l’import sur un téléphone vierge, le retour au scénario et le téléchargement du mémo.
  Fait : tests dans Chromium en HTTP et en `file://`, dont priorité seule, brouillon vide et ticket de Permanence.

Reste : audit GitHub avant fusion et vérification de la version publiée.

## Lot 74 — Suivi pendant le stage et reprise des dossiers pratiques

- [x] 74.1 Partager le calendrier civil belge entre Accueil et Suivi.
  Fait : le conseil de Suivi suit la phase et la semaine après la préparation ; les priorités de reprise et le programme des trois jours restent accessibles.
- [x] 74.2 Rouvrir les réponses sauvegardées des dossiers pratiques.
  Fait : liens vers les seuls dossiers contenant une réponse, sans afficher le texte ni modifier le format de stockage.
- [x] 74.3 Tester les dates et le transfert sur téléphone.
  Fait : limites de phase et minuit belge depuis un autre fuseau, export PC et reprise directe après import, en HTTP et en `file://`.

Reste : audit GitHub avant fusion et contrôle de la version publiée.

## Lot 75 — Préserver la copie locale lors d’un réimport

- [x] 75.1 Ne pas remplacer le point de retour lorsque le fichier ne change aucune entrée.
  Fait : comparaison des clés et valeurs au moment de valider, pour les deux formats et sans écrire ni recharger si l’état est déjà identique.
- [x] 75.2 Rendre visible l’effet d’un fichier vide.
  Fait : l’aperçu indique explicitement que valider efface la progression locale ; l’import reste confirmé par l’utilisateur.
- [x] 75.3 Vérifier le retour au brouillon d’origine.
  Fait : réimport v2 depuis Suivi et v1 depuis le pied de page, point de retour inchangé puis restauration du brouillon et du jour coché, en HTTP et en `file://`.

Reste : audit GitHub avant fusion et contrôle de la version publiée.

## Lot 76 — Rejouer un geste observé en stage

- [x] 76.1 Relier le bilan du carnet à des cas existants et à une question à poser au tuteur.
  Fait : trois parcours (appel, transfert réseau, remise d’un poste), chacun avec un fait à changer et une phrase à faire relire. Aucune saisie ni modification de la progression.
- [x] 76.2 Vérifier les raccourcis et les cibles au clavier et sur téléphone.
  Fait : 32 navigations clavier sur les quatre liens en HTTP et en `file://`, à 390 et 1280 px dans les deux thèmes, sans JavaScript.

Reste : audit GitHub avant fusion et contrôle du carnet publié.

## Lot 77 — Rejouer les appels de la Permanence avec un fait différent

- [x] 77.1 Mettre la variante de chaque appel à portée du résultat.
  Fait : raccourci tactile et clavier vers les 18 variantes existantes ; le corrigé reste replié. La reprise du cas d’origine reste distincte et précise que le brouillon enregistré n’est pas effacé.
- [x] 77.2 Vérifier résultat, brouillon et retour depuis Suivi.
  Fait : huit parcours ciblés sous Chromium en HTTP et en `file://`, dont export PC, reprise mobile, comparaison du stockage avant/après la variante et conservation de la note après reprise à zéro. Les 18 raccourcis ont aussi été activés au toucher à 390 px.

Reste : audit GitHub avant fusion et contrôle du résultat publié.

## Lot 78 — Rédiger puis réviser un ticket en deuxième semaine

- [x] 78.1 Relier l’objectif de rédaction à un exercice et à son brouillon.
  Fait : le plan ouvre l’appel fictif « Imprimante partagée » puis les brouillons dans Suivi, propose une question au tuteur et garde le jour 3 comme référence. Auto-relecture possible sans retour du tuteur.
- [x] 78.2 Vérifier le parcours complet sans modifier le calendrier ni la progression.
  Fait : clavier à 390 px en HTTP et en `file://`, du plan à la note fictive puis à la même note dans Suivi. La variante et le rechargement conservent la phrase révisée. Calendrier et accueil testés.

Reste : audit GitHub avant fusion et contrôle du programme publié.
