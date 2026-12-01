# Rendre le parcours vraiment amusant : ce que dit la recherche (lot 56, 1/12/2026)

Demande de Marvin : « gros retravail, quelque chose d'interactif, un jeu avec animations ; renseigne-toi d'abord ». Sources lues en entier : la revue « Designing Game Feel. A Survey » (Pichlmair et Johansen, arXiv 2011.09201) et l'analyse de Duolingo de Deconstructor of Fun (14/04/2025) ; compléments par recherche (études sur la pratique de récupération gamifiée, analyses UX de Duolingo). Les chiffres d'audience de Duolingo sont ceux d'un tiers, non vérifiés.

| Constat | Décision pour le site |
|---|---|
| Une leçon courte (3 à 5 min), découpée en 8 à 10 étapes de 10 à 20 s chacune (Duolingo). | Énoncés courts : une phrase à trous ne garde que la phrase qui contient le terme (copiée telle quelle) ; cartes longues découpées ; chapitre ≈ 8 étapes. |
| Varier le format des étapes (Duolingo). | Alterner choix, phrase à trous, paires, remise en ordre, saisie ; jamais deux fois de suite le même format quand c'est possible. |
| Le retour doit être immédiat et sans ambiguïté ; c'est le cœur du « juice » (revue, § II). | Verdict instantané dans un bandeau qui monte du bas, texte + couleur + icône, « Continuer » présent tout de suite. |
| Le signal important doit rester plus lisible que la décoration (revue, § II.B). | Les effets entourent le verdict, ne le couvrent pas ; la bonne réponse et l'explication restent en clair. |
| Juice moyen > juice extrême ou absent (étude de Kao citée par la revue). | Effets brefs (≤ 600 ms), dosés selon l'importance : petit pour une réponse, plus grand pour un chapitre, maximal pour une unité. |
| Superposer les effets selon l'importance de l'événement (revue, § III.B). | Réponse juste : tampon « JUSTE » + son court ; série de bonnes réponses : compteur de combo ; chapitre : tampon « ACQUIS », confettis, coffre ; unité : grand tampon et certificat. |
| Secousse dirigée et brève, flash de couleur pour un changement d'état (revue, § III.B.1 et III.B.6). | Erreur : secousse horizontale courte de la carte et flash rouge ; vie perdue : cœur qui se brise. |
| Laisser des traces de progression (revue, résumé). | Carte du parcours en chemin sinueux : les étapes faites restent marquées, la suivante pulse. |
| Haptique et son en appui, jamais seuls (revue, résumé). | Son synthétisé (Web Audio, aucun fichier) et vibration légère, désactivables ; **son coupé par défaut** (usage au bureau dès le 7/12), un bouton l'active et le choix est retenu. |
| Récompenses petites et variées, quêtes du jour, chemin visible (Duolingo). | Coffre au bilan (bonus d'XP variable, petit), trois défis du jour, badges ; carte du parcours centrée sur l'unité en cours. |
| Une série ne tient que si le « pourquoi » est fort ; la peur de la perdre peut nuire (Duolingo ; analyses critiques). | Série liée au stage (« 6 jours avant le premier appel ») ; un joker de série gagné en jouant protège un jour manqué. |
| Points et barres de progression augmentent la motivation, pas l'apprentissage (Computers in Human Behavior, 2025). | Aucune récompense ne remplace la pratique : la règle « carte montrée avant la question » reste, pas de saut d'exercice contre des points. |
| Chrono, coffres à durée limitée et ligues poussent à répondre vite (Duolingo, mise en garde de l'auteur). | Pas de chrono, pas de ligue, pas de récompense qui expire. |
| Les effets doivent respecter les préférences (accessibilité). | `prefers-reduced-motion` : aucune animation ; état jamais modifié à la fin d'une animation ; cibles ≥ 44 px ; raccourcis clavier coupés pendant une saisie. |

## Sources
- Pichlmair, M. et Johansen, M., « Designing Game Feel. A Survey » : https://ar5iv.labs.arxiv.org/html/2011.09201
- Deconstructor of Fun, « Duolingo: How the $15B App uses Gaming Principles to Supercharge DAU Growth » : https://www.deconstructoroffun.com/blog/2025/4/14/duolingo-how-the-15b-app-uses-gaming-principles-to-supercharge-dau-growth
- Étude 2025, « Points and progress bars enhance motivation but not learning » (Computers in Human Behavior) : https://research-portal.uu.nl/ws/portalfiles/portal/277804433/1-s2.0-S0747563225003097-main.pdf
- GameAnalytics, « Squeezing more juice out of your game design » : https://www.gameanalytics.com/blog/squeezing-more-juice-out-of-your-game-design
- UX Planet, « Analyzing Duolingo from Product Design Perspective » : https://uxplanet.org/analyzing-duolingo-from-product-design-perspective-after-400-days-of-non-stop-practice-c4d4809bdb37
- ATD, « What 1,000 Days of Duolingo Taught Me About Microlearning and Gamification » : https://www.td.org/content/atd-blog/what-1-000-days-of-duolingo-taught-me-about-microlearning-and-gamification

## Lot 57 — Faire travailler la même compétence dans des situations différentes

- Les expériences de Butler et ses collègues (2017) comparent la récupération répétée sur un même exemple et sur plusieurs applications d’un concept. Les nouveaux cas sollicitent la même compétence dans des contextes différents. Déplacer les options à l’écran complète le tirage sans compter comme une nouvelle question. [Article](https://doi.org/10.1037/xap0000142)
- La revue de Roediger et Butler (2011) montre l’importance du rappel suivi d’une correction explicite. L’entraînement donne le résultat et l’indice décisif après réponse. Les contrôles et les examens gardent le corrigé pour la fin, afin qu’une réponse ne souffle pas une autre décision. [Revue](https://doi.org/10.1016/j.tics.2010.09.003)
- Shute (2008) synthétise les formes de retour formatif, dont l’indice, l’explication et l’exemple guidé. Les dossiers ont deux décisions, un indice à la demande en entraînement et un lien vers la section source. Une erreur peut être reprise au bilan et lors d’une nouvelle séance. [Revue](https://eric.ed.gov/?id=EJ787077)
- Duolingo décrit des séances courtes centrées sur l’action, une progression visible et des retours immédiats. Le jeu IT applique ces principes à des tickets fictifs, avec la palette et les repères visuels du Poste de garde. [Méthode](https://blog.duolingo.com/duolingo-teaching-method/)
- Le retour sur la refonte du parcours de Duolingo décrit une étape suivante visible et des révisions intégrées au chemin. Dans Jouer, la prochaine action précède les compteurs sur petit écran. Le dossier et le chemin restent accessibles au même endroit. [Refonte du parcours](https://blog.duolingo.com/new-duolingo-home-screen-design/)
