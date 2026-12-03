# Refonte graphique — cahier des charges

Maquette de référence (canevas, 13 écrans cliquables) : https://claude.ai/artifact/LVdrRmRBrFoEMMCEw12mhZ
Elle montre l'intention. En cas de doute, ce document fait foi. Le contenu des pages ne change pas : seule la présentation change (rien d'inventé, sources, « à vérifier sur place » et corrections cachées restent).

Deux identités dans une même famille :
- **« Poste de garde »** pour toute la plateforme : un outil de service desk professionnel, éditorial et précis.
- **« Le Livre du montage »** pour l'atelier hardware : un manuel illustré ancien (planches gravées, folios, notes en marge).

Mêmes couleurs, même logo, mêmes règles (HTML/CSS/JS natifs, sans build, local + GitHub Pages, `localStorage` `it.*` dans un try/catch, AA, cibles ≥ 44 px, `prefers-reduced-motion` respecté).

## 1. Socle commun

### Feuille de style
- Réécrire `assets/style.css` en **une seule couche**. Supprimer les couches « Asimov » et « Version chaleureuse » (grille, hachures, repères de coin, `!important`, numérotation `N° 01` des cartes, `01 02` du menu).
- Jetons en variables : couleurs de `CLAUDE.md` (clair et sombre, inchangées) + `--bar: #2C1F16` (sombre : `#0E0B08`), `--bar-ink #EDE6DA`, `--bar-soft #BBAF9F`, `--bar-accent #E3916A`.
- Espacements sur une échelle de 4 px (4, 8, 12, 16, 24, 32, 48, 64). Rayons : 4 (petits éléments), 6 (boutons), 10 (cartes, panneaux).
- Ombres : aucune sur les cartes au repos ; une ombre douce seulement pour ce qui flotte (dialogue, minuteur mobile).

### Typographie
- Titres en Newsreader léger (400) et grand : h1 56–64 px sur ordinateur, 32–38 px sur mobile, interlignage 1.04, `letter-spacing -0.025em`. Un mot clé du h1 en `<em>` rouille (italique conservé).
- Texte courant : Newsreader 18,5 px, interligne 1.7, colonne de 46rem maximum.
- Interface (boutons, menus, tableaux, légendes) : Instrument Sans. Étiquettes (kicker, compteurs, dates) : IBM Plex Mono 11–12 px en capitales espacées (0.14em).
- Numéros de section en italique rouille dans le titre : `§1`, `§2`…

### En-tête et pied de page (`app.js`)
- Barre sombre `--bar`, filet de 3 px `--bar-accent` dessous.
- Logo : un tampon carré de 34 px, bordure 1,5 px rouille clair, « IT » en mono, **incliné de −4°**, suivi de « Apprentissage IT » (corriger l'espace qui disparaît aujourd'hui : texte dans un `<span>`, pas un nœud texte dans un conteneur flex).
- Menu : Aujourd'hui · Prépa stage · Modules · Thèmes · Atelier. Instrument Sans 14 px, sans numéros. Lien actif : fond `rgba(237,230,218,.1)` + couleur claire.
- Bouton « Rechercher une notion… » avec `kbd` `/` (ouvre la recherche, § 2.3).
- Bouton de thème : une icône (soleil/lune), `aria-label` explicite, cycle auto → clair → sombre.
- Sur les pages de jour : une barre de lecture de 3 px sous l'en-tête (progression du défilement).
- Pied de page : barre sombre, mono 12 px, deux phrases actuelles.

### Composants
- **Boutons** : principal plein rouille, secondaire contour, hauteur 48 px (44 minimum), Instrument Sans 15 px gras, **pas de capitales**, pas d'ombre décalée.
- **Encadrés** : trois niveaux seulement.
  - *Retenir* (fond surface, filet gauche rouille).
  - *Attention* (filet rouge).
  - *Étiquette en ligne* pour « À l'UMONS — à vérifier sur place » (pastille ambre en contour) et « Source officielle » (pastille neutre). Ce sont des notes discrètes, pas des blocs lourds.
  - L'astuce rejoint *Retenir*.
- **Tableaux** : en-tête en Instrument Sans gras 13 px (plus de capitales mono), lignes séparées par un filet, pas de zèbre.
- **Code** : fond sombre conservé, bouton copier en icône + texte court.
- **Cartes** : fond surface, bordure, rayon 10, survol = bordure rouille.
- **Progression** : barres de 4–6 px vertes ; anneau SVG pour les rubriques (voir accueil).

## 2. Plateforme « Poste de garde »

### 2.1 Accueil = tableau de mission (`index.html`)
- Calculer le **jour du jour** d'après la date. Six séances (lot 52, décision de Marvin du 1/12), week-end compris : J1 et J2 le 1/12, J3 le 2/12, J4 et J5 le 3/12, J6 et J7 le 4/12, J8 et J9 le 5/12, J10 le 6/12. Avant : « Commencer la prépa » ; entre la fin de la prépa et le stage (s'il reste un jour) : « Réviser » ; à la veille du stage, ajouter la check-list du premier jour. Pendant le stage, proposer l’outil du moment : check-list et observation le premier jour, objectif de la semaine et bilan court ensuite, révision facultative pendant la pause.
- Colonne gauche : titre du travail du jour, boutons nommés par cours, accès au plan ou à la dernière section lue (`it.reprise`). Avant le stage, un jour en retard passe en premier et la séance prévue reste accessible. Une séance terminée propose de réviser.
- Colonne droite : **carte-ticket sombre** « Ticket STAGE-0712 · ● Ouvert » :
  - le décompte en mono 96 px rouille clair avant le premier appel et avant la reprise ; le numéro de la semaine pendant le stage ;
  - une grille 2×2 : Où / Poste / Début / Horaires ;
  - la progression de la prépa.
- **Calendrier** du 1/12 au 7/12 (7 cases, grille de 2, 4 ou 7 colonnes selon la largeur) :
  - jour courant plein rouille ;
  - jours faits avec ✓ ;
  - séance double dans une seule case, avec un lien vers le premier jour à terminer et un ✓ quand les deux sont faits ;
  - jours sans séance hachurés « Repos » (aucun dans le calendrier actuel) ;
  - 7/12 en case sombre « Stage ».
- « Toute la plateforme » : 4 cartes (Prépa, Modules, Thèmes, Atelier) avec leur compteur réel. La carte Atelier a le fond « papier ligné » et le titre en italique *Le Livre du montage*.
- « Comment on apprend ici » : trois colonnes numérotées en chiffres romains italiques rouille.

### 2.2 Pages de jour (`stage/j1.html` à `j10.html`)
- **Trois colonnes** à partir de 1100 px :
  - à gauche, les 10 jours (état : courant, fait ✓) et un lien vers la boîte à outils ;
  - au centre, le texte (46rem max) ;
  - à droite, « Sur cette page » avec la section active surlignée (IntersectionObserver) et la carte « Fiche mémo · Aperçu et impression ».
- En dessous de 1100 px : une seule colonne. Les deux panneaux deviennent des tiroirs ouverts depuis l'en-tête (sommaire) et depuis le fil d'Ariane (jours).
- **Minuteur de séance** : le plan horaire devient un panneau sombre.
  - Contenu : bloc courant, temps restant en mono 40 px, boutons Démarrer / Pause / Bloc suivant, et 6 segments (faits en vert, courant en rouille).
  - Les durées sont lues dans le plan horaire (`.plan-horaire .h`). Elles suivent la durée de la séance au calendrier. Le bloc actif et le détail du plan donnent accès à la section correspondante.
  - État dans `it.seance.jN`.
  - Sur mobile, le minuteur devient une pastille flottante en bas de l'écran.
- **Matrice impact × urgence (J1)** : 3×3 boutons, priorité colorée par intensité (P1 rouge, P2 rouille, P3 rouille clair, P4 neutre), explication sous la grille au clic.
- **Mises en situation en tickets** :
  - en-tête de ticket : `CAS-01`, canal, demandeur, statut « À trier » ;
  - énoncé ;
  - bouton « J'ai répondu : voir la résolution », un `<details>` restylé, avec « Résolution » en vert.
- **Clôture du jour** : en bas de page, encadré pointillé et bouton vert « Clôturer le jour N ». Quand le jour est fait, un **tampon RÉSOLU** apparaît : double bordure rouille, incliné de −12°, avec la date, sans animation si mouvement réduit. Il remplace les cases « fait » actuelles pour l'unité du jour.
- Numéros de section `§N` dans les h2.
- **Fil pédagogique (lot 52)** : sous le chapeau, encadré `.callout[data-titre="Objectifs du jour"]` (savoir-faire et production attendue) ; avant le § 1, `div.bloc.rappel#rappel` (échauffement de trois questions, correction cachée) ; dans les exercices et le cas « De l'appel au ticket », `ol.guide` (étapes avec `details.correction` « Indice ») ; gestes sur un vrai PC dans `details.plus-tard`, hors minuteur. Le cas « De l'appel au ticket » est le dernier `h3` de `#cas`.

### 2.3 Recherche rapide (`/` ou Ctrl+K, et bouton de l'en-tête)
- Dialogue centré de 680 px sur un voile sombre. Champ en 19 px. Résultats groupés : **Commandes** (mono), **Notions**, **Modules**, **Atelier**.
- Pour chaque résultat : une étiquette (cmd, jour, module, panne), un titre et une provenance. Navigation ↑↓ et Entrée, Échap pour fermer.
- Index écrit à la main dans `assets/recherche.js` (pas de `fetch`) : titres et `id` des h2 de chaque page, commandes de la boîte à outils, modules (`modules.js`), dossiers de pannes. Prévoir un **contrôle dans `docs/`** qui liste les ancres mortes.
- Raccourci global seulement si le focus n'est pas dans un champ.

### 2.4 Fiche mémo imprimable
- `@media print` sur les pages de jour : on n'imprime que la section « Fiche mémo », mise en page A4 en noir et blanc.
- Contenu de la page imprimée :
  - en-tête « Fiche mémo · Prépa stage · Jour N », h1 et logo tampon ;
  - lignes à deux colonnes (étiquette mono rouille / texte) ;
  - matrice en niveaux de gris ;
  - encadré ambre « À demander au tuteur » ;
  - pied de page avec la source.
- Le bouton « Aperçu et impression » appelle `window.print()`.

### 2.5 Modules (`modules/index.html`)
- Grand h1, puis à droite le **parcours conseillé** : Réseau de base → AD pour le support (prérequis, trait plein) et Support poste Windows ⇢ AD (suite, pointillé). Le parcours est généré depuis `prerequis` et `suite`.
- Filtres en **puces** (Tous + domaines ayant des modules) plus un champ de recherche. Le compteur est en `aria-live`.
- Cartes de module :
  - colonne gauche : **jauge de niveau** à 3 barres croissantes, « Niv. N », durée en mono ;
  - colonne droite : domaine (kicker), titre en 23 px, résumé, pastille « Après : … » si prérequis, 5 mots-clés.

- **Pratique express (lot 53)** : `modules/pratique.html` (accueil) et `?m=<id>` (leçon). Tuiles de statistiques, jauge d'objectif, cartes de module avec cinq pastilles de niveau ; en leçon : barre d'avancement, vies (♥), options en boutons à bordure épaisse (sélection rouille, juste vert ✓, faux rouge ✗), panneau de retour à liseré, bilan avec le gain en XP. Jetons existants uniquement.

- **Parcours d'apprentissage (lot 54)** : `pratique.html?c=<cours>`. Chemin vertical de tickets `CH-01`… reliés par un trait pointillé, pastille (ouvert rouille, acquis vert, verrouillé grisé), tampon « Acquis » / « Validé » incliné ; carte « Je montre » à liseré rouille ; remise en ordre (zone pointillée) ; saisie en police de code. Encadrés source et UMONS de la section au bilan.

- **Parcours de A à Z (lot 55)** : `parcours.html`. Tuiles de statistiques, encadré « Ta prochaine étape » à bordure rouille (avec « À réviser aujourd'hui »), une section par unité (rouille en cours, verte validée, pointillée verrouillée, tampon « Validée »), étapes en tickets repliables, épreuves pratiques cochées, certificat à double bordure imprimable. Encadré d'entrée sur l'accueil sous la mission.

### 2.6 Thèmes (`themes.html`) = l'atlas
- Une grille de 9 tuiles (3 colonnes, 2 sur tablette, 1 sur mobile). Chaque tuile montre :
  - le numéro ;
  - la pastille sombre « STAGE » pour Support, Réseau, Windows et annuaire, Gestion ;
  - le titre ;
  - des **pastilles** : un carré plein rouille par contenu disponible (modules + liens), un carré pointillé par sujet à venir ;
  - le résumé « N disponibles · N à venir ».
- Les tuiles sans contenu ont une bordure pointillée et un fond transparent.
- Panneau latéral (sous la grille sur mobile) : le domaine sélectionné, avec description, modules disponibles, « ailleurs sur le site » et « à venir » (puces pointillées). Sélection gardée dans l'URL (`?domaine=`).

## 3. Atelier « Le Livre du montage »

Ajout de police (atelier seulement) : **IM Fell English** et **IM Fell English SC** (Google Fonts, repli Georgia), pour les titres, lettrines, petites capitales, folios et légendes. Le texte courant reste en Newsreader.

### 3.1 Habillage commun
- **Fond « bureau »** : dégradé radial `#3B2A1E` → `#1E150F`.
- **Le livre ouvert** : deux pages `#F7F1E6`, une ombre portée, une ombre douce de reliure au centre et un filet de pli.
- Sur mobile : une seule page plein écran, la planche au-dessus du texte.
- **Page de gauche (texte)** :
  - titre courant en petites capitales (« Chap. I — PC bureautique Intel » / « Étape 6 sur 15 ») au-dessus d'un filet ;
  - titre de l'étape en IM Fell 38 px ;
  - **lettrine** rouille sur 3 lignes ;
  - texte justifié, césure ;
  - ornement ✣ entre deux filets ;
  - « Pour aller plus loin » en italique.
- **Notes en marge** (colonne de 112 px à droite du texte) : indices et verdicts. Elles ont un filet supérieur rouille (vert si juste, rouge si erreur) et une étiquette en petites capitales (Indice, Juste, Erreur, LED de debug…). Elles **remplacent les encadrés** dans l'atelier.
- **Page de droite (planche)** :
  - « Planche VI » ;
  - la scène SVG retravaillée en gravure : traits 1–1,6 px encre, **hachures** en `<pattern>` (45°, encre, opacité 0,25–0,35), aplats de surlignage `#E3B49A` ;
  - **lettres A, B, C…** dans des cercles rouille ;
  - légende « Fig. N. — … » en italique ;
  - **légende cliquable** : toucher une lettre surligne la pièce, et l'inverse.
- **Le bac** : les pièces en cartes gravées (contour encre, petite gravure, nom, caractéristique en italique). Pièce choisie : bordure verte ou rouge, et la note en marge explique.
- **Folios** en bas de page (numéros de page calculés : 2 par étape) et liens « ‹ étape précédente » / « étape suivante › » en italique.
- **Tourner la page** : rotation 3D CSS de la page droite (0,7 s), puis le contenu change. Désactivé si mouvement réduit.

### 3.2 Pages
- `atelier/index.html` = **frontispice + table des matières** :
  - gauche : « Le Livre du montage », sous-titre, gravure de ventilateur, « — i — » ;
  - droite : table en trois parties (I–VI montages, VII pannes, VIII–IX épreuves) plus l'index, avec points de conduite et numéros de page, et une coche pour ce qui est fait.
- `atelier/montage.html` : le moteur existant (`atelier.js`, `atelier-art.js`, règles) est **gardé** ; seuls l'habillage et le dessin des pièces changent. Le cahier des charges devient la première double page du chapitre. Le mode test garde le même habillage, sans notes en marge.
- `atelier/pannes.html` = **« Observations »** :
  - gauche : citation du ticket en italique (filet rouille), contexte, puis « Examen · choisis tes outils », une liste de lignes à cocher (○ → ✓) dont chaque observation s'écrit en marge ;
  - droite : planche du symptôme (LED de debug, écran, etc.), « Diagnostic · quelle est la cause ? » (✓ vert ou ✗ rouge barré), et un **rabat de papier** coin plié « Soulever le rabat : pourquoi ? » qui révèle l'explication.
- Évaluations : même livre. Le rapport final est une page « Bilan » imprimable.
- Index des pièces et des pannes en fin de livre (généré depuis les données).

## 4. Ordre et vérification
Lots 8 à 12 de `docs/PLAN.md`. Chaque lot :
- se vérifie en 390 et 1280 px, en clair et en sombre (le livre garde ses pages claires en sombre, seul le bureau fonce) ;
- doit s'ouvrir sans erreur console ;
- garde la navigation au clavier.

## 5. Lots 29 à 33 : rendre le site plus beau
DA inchangée (couleurs, polices, AA, cibles ≥ 44 px, mouvement réduit). Chaque lot range son CSS dans une section délimitée de `assets/style.css`.

### 5.1 Lot 29 — Typographie et mise en page éditoriale
- Titres fluides (`clamp()`) jusqu'à h4 ; `text-wrap: pretty` sur les paragraphes ; césure automatique dans le texte des cours (jamais dans le code, les tableaux, les cartes ni le minuteur) ; chiffres tabulaires dans les tableaux, durées et minuteur.
- Listes : puces rouille, numéros en mono rouille.
- Pages de jour : sous le chapeau, une ligne de repères en mono (`dl.meta-page` : durée, blocs, nombre d'encadrés de sources, questions pour le tuteur), construite par `jour.js` depuis `data.js`. Les modules gardent leur fiche (`dl.mod-fiche`).
- « À retenir » (`callout retenir`) devient une citation mise en avant : sans fond, grand guillemet rouille, texte en italique plus grand. « Attention » : fond légèrement teinté de rouge, filet de 4 px.
- Blocs de code : barre de titre sombre (trois points, langage en mono, bouton « Copier » intégré) ; langage déduit (cmdlet `Verbe-Nom` ou variable `$` = PowerShell, sinon « Invite de commandes ou PowerShell »), forçable par `data-langage`.
- Tableaux : sous 600 px, chaque ligne devient une carte (étiquette de colonne en mono au-dessus de la valeur), sauf les tableaux à en-têtes de ligne (matrices).
- Modules : sommaire repliable « Sur cette page » sous la fiche (ouvert à partir de 1200 px) ; à partir de 1200 px, les encadrés « Source officielle » et « À l'UMONS » (pas les questions pour le tuteur) passent dans la marge droite, au début de leur section, puis reviennent dans le texte sur écran plus étroit. Les pages de jour gardent leur colonne « Sur cette page » et leurs encadrés dans le texte.

### 5.2 Lot 30 — Schémas SVG maison
- Chaque schéma est un `<figure class="schema">` avec un `<svg viewBox="0 0 400 H" role="img" aria-labelledby="…">`, un `<title>` et un `<desc>` qui disent tout le contenu en une phrase, puis une `<figcaption>` (« *Fig.* » en italique rouille + une phrase).
- Largeur de dessin fixe de 400 unités, en **colonne verticale** : lisible à 1:1 sur téléphone, `max-width: 32rem` sur ordinateur.
- Charte (classes de `style.css`, couleurs par variables, donc justes en clair, en sombre et à l'impression) : `s-boite` (fond surface, trait encre 1,25), `.accent` (fond rouille doux, trait rouille), `.sombre` (barre sombre, texte clair), `.vert` (état réussi), `.hache` (trait pointillé : élément à part, ressource) ; `s-trait` (flèches gris-encre 1,4, pointe en marqueur), `.s-retour` (pointillé : retour en arrière), `.s-msg` (message, rouille) ; textes `s-titre` (Instrument Sans 15 gras), `s-sous` (12,5), `s-code` (mono rouille), `s-etiq` (mono capitales espacées) ; pastilles numérotées `s-num`.
- Texte réel dans le SVG (jamais d'image de texte), coupé à la main : 24 caractères au plus par ligne dans une boîte de 180.
- Un schéma ne dit rien de plus que sa section et sa source : il est relu par l'autre outil (rapport `docs/relectures/schemas.md`).
- Les schémas sont générés par `outils/schemas.py` (outil de travail) puis collés dans les pages : pas d'étape de build pour le site. Pour modifier un schéma, modifier le script, le relancer et recoller la `<figure>`.

### 5.3 Lot 31 — Pages d'entrée « couverture »
- Pictogrammes (grille 24, trait 1,5, `IT.picto(nom)` dans `app.js`) : rubriques (`stage`, `modules`, `themes`, `atelier`) et domaines (`support`, `reseau`, `windows`, `gestion`, `materiel`, `securite`, `linux`, `virtualisation`, `cloud`). Sur les cartes de rubrique, dans un carré de 44 px bordé.
- Accueil : ticket avec perforations latérales, état « Ouvert » en tampon incliné, pied pointillé avec code-barres décoratif ; frise posée sur une ligne de temps (pastille verte si fait, rouille cerclée pour aujourd'hui, sombre pour le stage).
- `stage/index.html` : le programme devient un sommaire de revue (grand numéro italique rouille, titre en Newsreader, sujets en dessous, date et durée en mono à droite, ligne du jour surlignée), construit par `app.js` depuis `data.js`.
- `modules/index.html` : carte « Pour commencer / À suivre » en tête (premier module non terminé dont les prérequis sont faits), pictogramme du domaine sur chaque carte. Le parcours conseillé garde sa grille actuelle.
- `themes.html` : pictogramme du domaine dans chaque tuile.
- `404.html` : un ticket « WEB-404 » dessiné en SVG, tampon « INTROUVABLE » qui apparaît (sans mouvement si réduit).
- Barre du navigateur : `meta theme-color` réglée par `app.js` sur la couleur de la barre du thème courant.

### 5.4 Lot 32 — Mouvement et micro-interactions
- Tout se coupe avec `prefers-reduced-motion: reduce` (contrôlé par le parcours « mouvement réduit »).
- Transitions entre pages : View Transitions entre documents (`@view-transition`), activées seulement sans préférence de mouvement réduit ; l'en-tête reste en place (`view-transition-name: entete`), le reste se fond en 0,22 s. Sans prise en charge, rien ne change.
- Apparition au défilement des schémas, cartes, citations « À retenir », quiz et minuteur situés sous la ligne de flottaison : opacité et décalage de 14 px, une seule fois (`IntersectionObserver`). Rien n'est masqué sans `IntersectionObserver`, en mouvement réduit, ni pour les outils de contrôle automatisés (`navigator.webdriver`), qui lisent la page sans défiler.
- Corrections `<details class="correction">` qui s'ouvrent en hauteur (`::details-content`, `interpolate-size`), là où le navigateur le permet.
- Quiz : la bonne réponse choisie fait un léger rebond, la mauvaise tremble ; le score s'affiche en grand (Newsreader, chiffre rouille qui compte de 0 au score en 0,7 s ; le texte annoncé aux lecteurs d'écran reste « Score : n / N »).
- Survol et appui : boutons et puces qui s'enfoncent d'un pixel, cartes qui se soulèvent de 2 px avec une ombre très douce, anneau de focus qui se décale.

### 5.5 Lot 33 — Icônes, mode sombre et finitions
- Un seul jeu d'icônes (`ICONS` de `app.js`, grille 24, trait 1,5 à 2 selon la taille) : pictogrammes du lot 31, plus `print`, `download`, `upload` ; boutons d'impression des fiches et d'export / import du pied de page.
- Mode sombre : jeton `--surface-2` (#221C17, surface surélevée) pour le ticket, le minuteur, la case « Stage », la carte à la une, le sommaire, le quiz et les boîtes sombres des schémas, qui ne se confondent plus avec le fond ; blocs de code bordés.
- Typographie française appliquée au texte affiché par `app.js` (`initTypo`, jamais dans `code`, `pre`, `kbd`, les SVG ni la classe `no-typo`) : espace insécable avant « : » et « » », fine insécable avant « ; ? ! », insécable après « « », apostrophe typographique. Le contenu source reste en apostrophes droites, ce qui garde la recherche et les données simples.
- Touches `kbd` dessinées (bord inférieur épais, léger dégradé), soulignés des liens plus fins et décalés.
- Favicon : le tampon IT incliné sur fond de barre, lisible sur onglet clair comme sombre (inchangé) ; impression déjà propre (en-tête et pied masqués, fiches A4).


## 6. Lot 40 : refonte graphique poussée (« Poste de garde », édition illustrée)
Couleurs, polices, contrastes AA et mouvement réduit inchangés ; chaque étape a sa section « Lot 40.N » dans `assets/style.css`. Rien ne s'imprime de ces ornements (bandeau, séparateurs, grain).

### 6.1 Lot 40.1 — Matière
- Grain de papier très léger sur tout le site : filtre SVG `feTurbulence` en `data:` (opacité 9 % en clair, 5 % en sombre), fixé à l'écran ; l'atelier garde son propre papier.
- Bandes de phase « Je montre / On fait ensemble / Tu fais seul » : pleine largeur de colonne, filet double au-dessus, chiffre romain I, II, III en grand italique rouille (`data-romain`, posé par `initCours`).
- Ornement « ✣ ✣ ✣ » en rouille avant le quiz et la fiche mémo (`.ornement-sep`, décoratif, `aria-hidden`).

### 6.2 Lot 40.2 — Bandeau gravé des pages de cours
- Pages de jour et modules : `initCours` (`app.js`) insère avant le surtitre un bandeau SVG décoratif (`aria-hidden`) tiré des données : légende « JOUR » ou « MODULE », grand numéro en Newsreader italique léger, contour rouille et remplissage rouille doux (« 05 », « M04 » d'après l'ordre de `IT_MODULES`), filet double avec fleuron, médaillon hachuré à 45° portant le pictogramme du jour ou du domaine agrandi au trait.
- Les filets partent 30 unités après la largeur réelle du numéro (`getComputedTextLength`, recalculée quand les polices sont chargées) : « M04 » ne les chevauche plus.
- Filet double sous le bandeau ; hauteur 150 px sur ordinateur, 96 px au téléphone.

### 6.3 Lot 40.3 — Numéros de section et lettrine
- Titres de section des pages de cours : numéro « §N » en grand italique rouille (2,5 à 3,5 rem) au-dessus du titre ; il reste à sa taille dans le sommaire.
- Lettrine rouille sur trois lignes au chapeau (`.lead`) des pages de cours, seulement s'il commence par une lettre (classe `lettrine` sur `body`, posée en JS) : pas de lettrine sur un guillemet « « » ni un chiffre.

### 6.4 Lot 40.4 — Coloration syntaxique
- `colorerCode` (`app.js`, sans dépendance) découpe chaque ligne des blocs « PowerShell » ou « Invite de commandes » : commande (premier mot, après `|`, `(`, `{`, `;`, ou tout `Verbe-Nom`), paramètre (`-Nom`, `/x`, `/x:` dont la valeur reste neutre), texte entre guillemets, variable (`$x`, `$env:X`, `%x%`), commentaire (`#`, `REM`, `::`), opérateurs. Les tables `@{ clé=valeur; … }` ne créent pas de fausse commande.
- Teintes de la palette sombre (le fond de code est sombre dans les deux thèmes) : commande rouille `#E3916A` en graisse 500, paramètre ambre `#D9AE66`, texte vert `#94B98C`, variable rouge `#E88D79`, commentaire encre douce en italique.
- Chaque ligne commence par une invite « › » dessinée en CSS (`::before`, non copiée), filet rouille dégradé à gauche du bloc ; légende des couleurs sous le premier bloc coloré de la page.
- Les modèles de ticket (`data-langage="Modèle de texte"`) ne sont pas colorés ; le bouton Copier copie toujours le texte brut.

### 6.5 Lot 40.5 — Quiz redessiné
- En-tête du quiz : filet double, surtitre « Quiz · N questions » en Plex Mono rouille, titre, compteur « n / N répondues » et jauge rouille qui avance à chaque réponse (décorative, `aria-hidden` ; le compteur reste lisible).
- Une carte par question (`fieldset.q-carte`, surface, surface surélevée en sombre) : grand numéro en Newsreader italique rouille, question en Newsreader demi-gras.
- Choix : pastilles A, B, C, D (`span.lettre`, `aria-hidden`) ; le bouton radio reste le vrai contrôle, posé invisible sur la pastille (cible de 44 px par l'étiquette entière) ; choix coché en rouille plein, anneau de focus autour de la pastille.
- Correction : filet gauche vert ou rouge sur la carte, tampon incliné « Juste » ou « À revoir » posé sur le bord, verdict avec icône ; la bonne réponse reste cachée dans la correction repliée. Bloc d'action en pointillés, plein quand toutes les questions sont répondues ; score en grand italique.

### 6.6 Lot 40.6 — Encadrés avec icône, tableaux éditoriaux
- Chaque encadré porte son icône au trait (masque SVG en `data:` teinté par `--c`, donc juste en clair comme en sombre) : marque-page (à retenir), ampoule (astuce), triangle (attention), repère de lieu (UMONS, questions au tuteur), livre ouvert (source). Grands encadrés : icône de 24 px à gauche, filet de 4 px ; étiquettes en ligne (source, UMONS) et notes en marge : icône de 18 px devant la pastille. La citation « À retenir » garde son grand guillemet. L'atelier n'est pas touché.
- Tableaux : en-têtes en étiquettes Plex Mono capitales sur filet épais d'encre, première colonne en Newsreader demi-gras (code réduit à 0,78 em), filet de fin de tableau ; sur ordinateur, survol de ligne rouille doux et en-tête collant sous la barre (`.colle`, posé par `initTableaux` seulement si le tableau tient dans la colonne et compte plus de trois lignes).

### 6.7 Lots 40.7 et 50 — Accueil et pied de page en colophon
- Le calendrier suit directement la mission et le ticket. L'espace entre les deux sections utilise `--s6`.
- Rubriques en grandes cartes : médaillon de 84 px hachuré à 45° et double anneau, pictogramme agrandi au trait fin, titre plus grand, chiffre romain I à IV en filigrane (`counter`, couleur de bordure, décoratif).
- Pied de page en colophon sur toutes les pages : tampon « IT » agrandi à double filet, nom en Newsreader, mentions ; plan du site en colonnes (Prépa stage, Apprendre ; deux colonnes au téléphone) avec liens de 44 px ; colophon typographique en italique ; export / import de la progression sous un filet pointillé.

### 6.8 Lot 40.8 — Passe finale
- Le bandeau gravé couvre aussi les pages de la prépa : programme, boîte à outils, révision express, entraînement aux tickets (mot en grand italique de 92 unités au lieu du numéro, pictogramme de la page) ; lettrine et ornements y suivent les mêmes règles que les pages de cours.
- Index des modules et atlas des thèmes gardent leur en-tête propre (parcours, atlas) et reçoivent le grain, les encadrés illustrés, les tableaux et le colophon communs.
- Captures avant / après (accueil, jour 5, module Active Directory, quiz, code et encadrés) : `docs/captures/lot-40/`.

## 7. Atelier hardware — manuel technique (lots 41 à 48, remplace le § 3)

Décision de Marvin (28/11/2026) : l'atelier quitte le livre gravé ancien. Il devient un **manuel technique** qui mêle trois genres : le **manuel d'atelier** (procédures numérotées, vues éclatées, repères, nomenclatures, encadrés « Attention » et « Outillage »), le **plan** (grille, cotes, cartouche, planches numérotées) et la **notice constructeur** (dessin isométrique au trait, pictogrammes, peu de texte). Nom de la rubrique : **« Atelier hardware »**, sans sous-titre de livre. Le § 3 ne s'applique plus ; il reste pour l'historique. Pas d'image générée : tout est dessiné en SVG à la main.

### 7.1 Identité
- **Polices** : Instrument Sans (titres de partie et de procédure, gras, capitales espacées pour les surtitres), IBM Plex Mono (repères, cotes, cartouches, numéros de figure et d'étape, valeurs mesurées), Newsreader (texte d'explication). **IM Fell est retirée** du site (lien Google Fonts compris).
- **Couleurs** : la palette d'`AGENTS.md`, sans ajout. Planche sur `--surface`, grille en `--border` (40 %), trait en `--ink`, repères et cotes en `--accent`, états en vert (juste, posé), rouge (danger, erreur), ambre (attention). Le thème sombre s'applique aussi aux planches (fini les pages toujours claires).
- **Trait** : 1,25 px pour les contours, 0,75 px pour les détails, 0,5 px en tirets pour les axes de montage et les lignes d'attache. Ombrage isométrique en trois tons tirés de l'encre (dessus 0 %, face gauche 6 %, face droite 14 %), donc valable en clair et en sombre.

### 7.2 Composants (CSS section « Lot 41 — Manuel technique »)
- **Planche** (`.planche`) : cadre double, grille de 8 px, **cartouche** en bas à droite (`PLANCHE A-03 · TITRE · VUE · ÉCH. · FOLIO`), numéro de figure « FIG. 3-2 » en mono.
- **Repères** (`.rep`) : chiffres dans des cercles rouille, reliés à la pièce par une ligne d'attache ; toucher un repère surligne la pièce et la ligne de nomenclature, et l'inverse.
- **Nomenclature** (`.nomenclature`) : tableau Rep. · Désignation · Qté · Caractéristique ; repliable sur mobile.
- **Procédure** (`.procedure`) : étapes numérotées (grand chiffre mono dans un carré), une figure par étape, verbe à l'infinitif en tête.
- **Encadrés de manuel** : `ATTENTION` (rouge, risque matériel ou humain), `OUTILLAGE` (liste à pictogrammes), `REMARQUE` (ambre), `SOURCE` (existant). Bandeau latéral épais, étiquette en Plex Mono capitales.
- **Fiche technique** (`.fiche`) : tableau de caractéristiques à deux colonnes, pictogramme de la pièce, « pièges » et « à vérifier sur place ».
- **Arbre de diagnostic** (`.arbre`) : SVG, losanges pour les questions, rectangles pour les actions, chemin parcouru en rouille, fin en vert (cause trouvée).
- **Instruments** (`.instrument`) : multimètre, testeur d'alimentation, carte de diagnostic POST, dessinés au trait, avec afficheur en Plex Mono.

### 7.3 Maquette isométrique (`assets/atelier-iso.js`, données `assets/atelier-iso-data.js`)
- Projection isométrique (30°) en SVG natif, sans bibliothèque. Chaque emplacement des dispositions a une boîte 3D (x, y, z, largeur, profondeur, hauteur) et un **axe de montage** (le sens dans lequel la pièce se pose ou se retire).
- **Vues** : « 3/4 avant, panneau retiré » (intérieur), « 3/4 arrière » (prises), « carte mère » (agrandissement de la carte posée). Ordre de dessin calculé (le plus loin d'abord).
- **Vue éclatée** : un curseur 0–100 % écarte chaque pièce le long de son axe de montage ; des tirets relient la pièce à sa place.
- **Assembler / démonter** : toucher une pièce du bac puis un emplacement en pointillés (ou glisser à la souris) ; en démontage, toucher une pièce posée pour la retirer. L'ordre et la sécurité (secteur débranché, ESD) viennent du moteur.
- **Repère → fiche** : chaque pièce posée reçoit un repère ; la nomenclature à côté ouvre la fiche de la pièce.
- **Mesures** : en diagnostic, les instruments se posent sur la maquette (sonde sur un connecteur, testeur sur le 24 broches, carte POST dans un port).
- Mouvement réduit : pas d'animation d'écartement ni de pointillés animés, positions finales directement.

### 7.4 Mise en page hybride
- **≥ 1100 px** : feuille de manuel en deux colonnes, texte à gauche (40 %), planche à droite (60 %, collante au défilement).
- **< 1100 px** : défilement continu, planche pleine largeur au-dessus du texte, bac des pièces en tiroir bas, nomenclature repliée.
- Sommaire de la rubrique : colonne collante sur ordinateur, liste repliable sur mobile.

### 7.5 Pages
- `atelier/index.html` : couverture technique (maquette éclatée d'un PC en grand, cartouche du manuel) et sommaire en parties : **A. Composants**, **B. Montage**, **C. Démontage et remplacement**, **D. Diagnostic**, **E. Missions du stage**, **F. Annexes (modèles pro)**, **Épreuves**, **Index**.
- `atelier/composants.html?c=<id>` : une fiche technique par composant (processeur, mémoire, carte mère, alimentation, stockage, carte graphique, boîtier et refroidissement, câbles et connecteurs).
- `atelier/montage.html?s=<id>` : procédures de montage et de démontage sur la maquette (même page, `type: "demontage"` dans les données).
- `atelier/pannes.html?p=<id>` : diagnostic façon manuel de service (symptôme, arbre, mesures, réparation).
- `atelier/missions.html?m=<id>` : missions de la convention de stage (colis, intégration d'un PC, salle informatique, maintenance préventive) ; ce qui dépend de l'UMONS est marqué « à vérifier sur place ».
- `atelier/modeles.html` : annexes sur un ou deux PC de bureau d'entreprise, d'après leurs manuels de service publics (chaque détail sourcé).
- Épreuves (`evaluation.html`, `pannes-eval.html`) et bilan imprimable dans la même identité.

### 7.6 Vérification
Chaque lot : 390 px sombre et 1280 px clair, sans erreur console, clavier complet, `npm run controles` sans problème ; captures dans `docs/captures/lot-4N/`.

## 8. Plan d’étude et permanence simulée (lot 51)
- Le plan d’étude propose sept séances courtes en panneaux dépliables. Les tâches ont chacune une durée, un lien vers le cours ou l’exercice et un résultat à produire. La case de la séance courte est indépendante de la clôture du jour.
- La permanence reprend le style des tickets. Une file montre l’état de chaque dossier. Le premier choix révèle la réponse de l’appelant, le second clôt le dossier. La correction avec le modèle de transmission reste repliée et renvoie au cours.
- La révision express propose des fiches repliables, un tirage ciblé par groupe de jours et un nouvel essai sur les erreurs. Les quiz fixes restaurent le brouillon tant que les questions correspondent.
- Le suivi général affiche la dernière section lue, les scores et les compteurs des rubriques. Sur « Changer d’appareil », le fichier exporté contient la progression entière. L’import montre d’abord la sauvegarde et demande une validation. Au format 2, le fichier remplace la progression du navigateur destinataire afin de répercuter aussi les activités rouvertes ; un export au format 1 met à jour les seules entrées présentes. Une copie locale, jamais exportée, permet d’annuler le dernier import depuis Suivi après confirmation. Toute progression faite après cet import doit être exportée si on souhaite la conserver avant de restaurer.

## 9. Dossiers et évaluations de Jouer (lot 57)

- L’accès à un dossier fictif est visible à côté de la prochaine étape. L’écran de jeu affiche la progression et le titre de la séance, un ticket de contexte puis les réponses. Les deux décisions d’un dossier autonome sont numérotées. Le parcours et les leçons partagent la palette du Poste de garde.
- Un premier passage guidé présente les cartes et leurs exercices. Un dossier de la même section peut terminer le chapitre. Les erreurs sont rejouées et une erreur persistante garde le chapitre à reprendre. Une mise en situation autonome propose un indice replié à la demande et une explication après la décision.
- Les contrôles, examens et tests de positionnement mélangent rappels et cas d’application. Le contrôle fait six questions, l’examen d’unité six ou douze selon le nombre de cours et la finale en fait vingt-deux. Les tirages sont conservés par épreuve dans la sauvegarde du jeu. Les variantes inédites passent en premier, puis les plus anciennes reviennent. Le corrigé replié au bilan montre la réponse donnée, la réponse attendue et la section à revoir.

## 10. Reprise et révision des erreurs dans Jouer (lot 58)

- Un encadré rassemble les séances enregistrées et les erreurs à retravailler. Jouer propose les trois plus récentes et Suivi présente la liste complète, avec les chapitres acquis et les contrôles réussis.
- Le tirage, les cartes lues et les réponses validées sont conservés dans le fichier de progression. La reprise repart de l’étape suivante. Une sélection ou une saisie en cours reste à valider. Jusqu’à douze séances peuvent être conservées simultanément.
- Une erreur corrigée lors d’un rejeu immédiat revient le lendemain. Une réponse retrouvée du premier coup au rappel retire l’erreur de la liste. Une séance peut mélanger jusqu’à dix erreurs en alternant les cours concernés.
- Le positionnement valide l’unité testée. Les dix validations d’unité donnent accès à l’examen final.


### Permanence : de l’appel au ticket (lot 62)

Le score porte sur les deux décisions. Il ne note pas le texte. Le bloc de rédaction présente un résumé court, une note interne et un message à l’appelant. Le brouillon reste local et fait partie du fichier de progression. Après le ticket, un changement de scénario invite à revoir la décision. Les deux corrigés restent repliés et Jouer renvoie vers l’unité d’origine.
