# Étude pédagogique de la prépa, jours 3 à 10 (lot 52, 1/12/2026)

Demande de Marvin : étudier la pédagogie du site à partir du mardi 1/12 (jour 3) et l'améliorer pour l'usage réel, la semaine avant le stage puis pendant le stage. Méthode : lecture des pages `stage/j3.html` à `j10.html`, de leurs quiz (`assets/prepa.js`) et des entraînements transverses (`tickets.html`, `permanence.html`, `revision.html`, `plan-etude.html`).

## Grille

« Montre / ensemble / seul » = « je montre, on fait ensemble, tu fais seul » (AGENTS.md). « Pratique » = part du plan horaire passée à faire (labo, cas, quiz) plutôt qu'à lire.

| Jour | Montre / ensemble / seul | Pratique | Missions de la convention | Réemploi de l'appel (J2) et du ticket (J3) | Quiz | Liens vers les entraînements |
|---|---|---|---|---|---|---|
| J3 Jira | Montre : oui (tableaux, modèle). Ensemble : non. Seul : labo, réécriture, 3 cas | 85 / 210 min (40 %) | Tickets Jira | — (c'est le jour du ticket) ; l'appel n'est pas relié | QCM, explication par question | Boîte à outils seulement |
| J4 Windows | Montre : oui. Ensemble : non. Seul : labo, 3 cas | 80 / 210 (38 %) ; cas + quiz + mémo en 15 min | Dépannage à distance et sur site | Aucun : les cas demandent « que fais-tu », jamais le ticket ni la phrase à l'utilisateur | QCM | Aucun (T07, T12 existent) |
| J5 Réseau | Montre : oui. Ensemble : en partie (repères du labo). Seul : labo, 4 cas | 115 / 210 (55 %) | Dépannage, imprimantes | Aucun | QCM | Aucun (T02, T04, dossier « reseau » existent) |
| J6 AD | Montre : oui. Ensemble : en partie (annuaire sur papier). Seul : 4 cas | 115 / 210 (55 %) | Comptes, droits | Partiel (note de ticket demandée dans le labo) | QCM | Aucun (T06, T10, dossier « compte ») |
| J7 M365 | Montre : oui. Ensemble : non. Seul : 4 cas | 45 / 105 (43 %) | Messagerie | Aucun | QCM | Aucun (T01, dossier « messagerie ») |
| J8 À distance | Montre : méthode en 7 étapes. Ensemble : non. Seul : 4 cas | 35 / 105 (33 %) | Dépannage à distance, sécurité | Aucun | QCM | Aucun (T05, dossier « securite ») |
| J9 Matériel | Montre : oui. Ensemble : non. Seul : labo, 4 cas | 70 / 180 (39 %) | Salles, colis, installation de PC | Aucun | QCM | Atelier non relié depuis les cas (T08, T11, dossier « materiel ») |
| J10 Révision | Seul : 10 appels, quiz final, check-list | 45 / 45 | Toutes | Les appels demandent ticket et clôture | QCM | Révision express ; aucun bilan par mission |

## Constats

1. **Pas d'objectif annoncé** en tête de jour : on ne sait pas ce qu'on doit savoir faire en fermant la page, ni quelle production est attendue.
2. **Aucun rappel des jours précédents** : chaque jour repart de zéro. Le téléphone (J2) et le ticket (J3), cœur des missions, ne sont plus pratiqués après le 1/12, alors que ce sont les gestes du lundi 7/12.
3. **L'étape « on fait ensemble » manque** : on passe de la théorie à l'exercice seul. Aucun cas n'est guidé pas à pas.
4. **Les cas s'arrêtent au diagnostic** : jamais « rédige le ticket », « que dis-tu à l'utilisateur », « quelle priorité ».
5. **Les entraînements existants sont isolés** : les 12 tickets à qualifier et les 6 dossiers de permanence correspondent aux jours 4 à 9, mais aucune page de jour n'y renvoie.
6. **J4 : 15 min pour trois cas, le quiz et la fiche** : la pratique finale est sacrifiée.
7. **J10 : pas de bilan par mission** : rien ne dit, la veille du stage, quoi revoir selon la mission qui inquiète.

## Changements (lot 52)

- En tête de chaque jour 3 à 9 : un encadré **« Objectifs du jour »** (ce que tu sais faire en fin de séance, production attendue), tiré du contenu déjà présent.
- **Échauffement** de 3 questions sur les jours précédents (rappel espacé : J1, J2, J3 puis le jour d'avant), correction cachée, compté dans le premier bloc du plan.
- Dans les mises en situation, un cas **« De l'appel au ticket »** en deux temps : *on fait ensemble* (questions guidées, indices cachés) puis *tu fais seul* (priorité, résumé, description, phrase de clôture), correction complète cachée. Il réemploie la matrice du J1, les six temps du J2 et le modèle du J3 sur le sujet du jour.
- Un renvoi **« Pour t'entraîner encore »** vers les tickets à qualifier et le dossier de permanence du sujet.
- J4 : plan rééquilibré (35 min de pratique finale, même durée totale). Les plans modifiés changent de `data-version` (le minuteur repart au premier bloc).
- J10 : tableau **« Où te réentraîner selon la mission »** dans la check-list.
- J3 (jour en cours le 1/12) : plan et ordre du quiz inchangés ; objectifs, échauffement et cas ajoutés seulement.

Aucun fait nouveau : les corrections reprennent les faits et sources déjà présents sur les pages (Justifié : pas de relecture des sources nécessaire). Les données (noms, salles) sont fictives.
