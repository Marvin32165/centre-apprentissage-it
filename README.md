# Centre d'apprentissage IT

Plateforme pour apprendre le support et l'administration informatique, en français : des cours courts et sourcés, des mises en situation, et un atelier où l'on monte et dépanne un PC pièce par pièce.

![Page d'accueil](docs/captures/readme/accueil.jpg)

## Ce qu'on y trouve

| Rubrique | Contenu |
|---|---|
| **Jouer** | un parcours de A à Z, en petites leçons |
| **Prépa stage** | dix cours pour préparer un stage au service desk |
| **Modules** | 18 cours : support Windows, réseau, Active Directory, ITIL, Linux, PowerShell, Windows Server, Hyper-V, Docker… |
| **Atelier hardware** | monter, démonter et dépanner des maquettes de PC |
| **Suivi** | la progression et les révisions |

Chaque module suit la même marche : *je montre, on fait ensemble, tu fais seul*, puis un quiz et une fiche mémo. La théorie cite sa source officielle (Microsoft Learn, Debian, RFC, Docker Docs…) et les corrections restent cachées jusqu'au clic.

| Catalogue des modules | Une leçon | L'atelier |
|---|---|---|
| ![Modules](docs/captures/readme/modules.jpg) | ![Leçon Docker](docs/captures/readme/module.jpg) | ![Atelier](docs/captures/readme/atelier.jpg) |

## L'ouvrir

En ligne : <https://marvin32165.github.io/centre-apprentissage-it/>.

En local : télécharger le dépôt et ouvrir `index.html` : rien à installer. La progression reste dans le navigateur, sans compte ni serveur.

## Comment c'est fait

HTML, CSS et JavaScript sans framework ni étape de construction. Des contrôles automatiques vérifient chaque lot : liens, affichage de 390 à 1440 px en clair et en sombre, accessibilité, contrastes et parcours complets.

```
npm install && npx playwright install chromium
npm run controles
```

Les règles de travail sont dans [AGENTS.md](AGENTS.md) et le plan dans [docs/PLAN.md](docs/PLAN.md).
