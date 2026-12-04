// Génère assets/recherche.js (index statique de la recherche rapide, sans fetch).
// À relancer après l'ajout d'une page, d'une section (h2 avec id), d'une commande, d'un module ou d'une panne :
//   node outils/index-recherche.mjs
// Le contrôle des ancres se fait dans docs/recherche.html (et dans outils/verif.mjs).
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lire = (f) => fs.readFileSync(path.join(R, f), "utf8");
const texte = (h) => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["assets/data.js", "assets/modules.js", "assets/atelier-data.js", "assets/atelier-scenarios.js", "assets/atelier-demontage.js", "assets/atelier-fiches-data.js", "assets/atelier-missions-data.js", "assets/atelier-modeles-data.js", "assets/atelier-pannes-data.js", "assets/glossaire.js", "assets/permanence-data.js"]) vm.runInContext(lire(f), ctx, { filename: f });
const W = ctx.window, D = W.IT_DATA, M = W.IT_MODULES, A = W.IT_ATELIER;

const entrees = [];
const ajoute = (g, tag, titre, origine, url, mots = "", limite = 220) => entrees.push({ g, tag, t: titre, o: origine, u: url, m: mots.slice(0, limite) });

// Sections (h2 avec id) des pages de contenu, avec les h3 et le début du texte comme mots-clés
function sections(fichier, origine, tag, groupe = "Notions") {
  const h = lire(fichier);
  const corps = h.slice(h.indexOf("<main"));
  const parts = corps.split(/(?=<h2\b)/);
  for (const p of parts) {
    const m = /^<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/.exec(p);
    if (!m) continue;
    const titre = texte(m[2].replace(/<span class="duree">[\s\S]*?<\/span>/, "")).replace(/^\d+\.\s+/, "");
    const h3 = [...p.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((x) => texte(x[1]));
    const p1 = /<p>([\s\S]*?)<\/p>/.exec(p);
    ajoute(groupe, tag, titre, origine, fichier + "#" + m[1], h3.join(" · ") + " " + (p1 ? texte(p1[1]) : ""));
  }
}
sections("index.html", "Accueil", "page");
sections("suivi.html", "Suivi général", "page");
sections("atelier/index.html", "Atelier · table et index", "page", "Atelier");
sections("docs/composants.html", "Guide · composants", "page");
D.stage.jours.forEach((j) => sections(j.href, `Prépa · jour ${j.n} · ${j.court}`, "jour"));
sections("stage/index.html", "Prépa · programme et entraînement", "page");
sections("stage/plan-etude.html", "Prépa · plan d’étude", "page");
sections("stage/fiche-terrain.html", "Prépa · Carnet de terrain", "page");
sections("stage/outils.html", "Prépa · boîte à outils", "outils");
sections("stage/revision.html", "Prépa · révision express", "page");
sections("stage/permanence.html", "Prépa · permanence simulée", "page");
sections("stage/dossiers.html", "Prépa · dossiers pratiques de support IT", "exercice");
sections("stage/releve.html", "Prépa · atelier de relève", "exercice");
for (const cas of W.IT_PERMANENCE) {
  const variante = W.IT_PERMANENCE_VARIANTES?.[cas.id]?.[0] || "";
  ajoute("Exercices", "exercice", cas.titre, "Prépa · dossier de permanence", `stage/permanence.html?cas=${cas.id}#dossier`,
    `appel simulé ${cas.appel} ${variante}`, 440);
}
sections("stage/tickets.html", "Prépa · entraînement aux tickets", "page");
sections("stage/glossaire.html", "Prépa · glossaire", "page");
sections("modules/pratique.html", "Modules · pratique express", "page");
sections("parcours.html", "Parcours complet de A à Z", "page");
ajoute("Exercices", "exercice", "Parcours IT de A à Z : tout apprendre en jouant", "Parcours complet", "parcours.html", "parcours complet a à z de a à z apprendre tout jeu duolingo unités chapitres examen certificat");
ajoute("Exercices", "exercice", "Pratique express : leçons de 5 minutes (style Duolingo)", "Modules · pratique express", "modules/pratique.html", "duolingo leçon entraînement série XP vies exercices quotidien");
for (const m of W.IT_MODULES.modules) ajoute("Exercices", "exercice", `Pratique express : ${m.titre.split(" : ")[0]}`, "Modules · pratique express", `modules/pratique.html?m=${m.id}`, "duolingo leçon entraînement exercices " + m.titre);
M.modules.forEach((mo) => sections(`modules/${mo.id}.html`, `Module · ${mo.titre.split(" : ")[0]}`, "module"));

// Commandes de la boîte à outils (chaque ligne des blocs de code de la section « Commandes »)
{
  const h = lire("stage/outils.html");
  const sec = h.slice(h.indexOf('<h2 id="commandes"'), h.indexOf("<h2", h.indexOf('<h2 id="commandes"') + 5));
  let groupe = "";
  for (const m of sec.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>|<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/g)) {
    if (m[1]) { groupe = texte(m[1]); continue; }
    texte(m[2].replace(/\n/g, "¶")).split("¶").map((l) => l.trim()).filter(Boolean).forEach((cmd) => {
      ajoute("Commandes", "cmd", cmd, "Boîte à outils · " + groupe, "stage/outils.html#commandes", groupe);
    });
  }
}

// Termes du glossaire (anglais · français), chacun avec son ancre
{
  const G = W.IT_GLOSSAIRE, dom = Object.fromEntries(G.domaines.map((d) => [d.id, d.titre]));
  G.termes.forEach((t) => ajoute("Glossaire", "terme", `${t.en} · ${t.fr}`, `Glossaire · ${dom[t.d]}`, `stage/glossaire.html#${t.id}`, t.def));
}

// Modules du catalogue
M.modules.forEach((mo) => {
  const h = Math.round(mo.duree / 60);
  ajoute("Modules", "module", mo.titre, `Module · niveau ${mo.niveau} · ≈ ${h} h`, `modules/${mo.id}.html`, (mo.tags || []).join(" ") + " " + (mo.resume || ""));
});
// Domaines (thèmes)
M.domaines.forEach((d) => ajoute("Modules", "thème", d.titre, "Thèmes · domaine", `themes.html?domaine=${d.id}`, d.desc || ""));

// Atelier : montages et dossiers de pannes
Object.values(A.scenarios || {}).forEach((s) => ajoute("Atelier", "montage", s.titre, `Atelier · ${s.type === "demontage" ? "démontage" : "montage"} · ${s.niveau || ""}`.replace(/ · $/, ""), `atelier/montage.html?s=${s.id}`, s.client || ""));
const causes = Object.fromEntries((A.pannesCauses || []).map((c) => [c.id, c.nom]));
Object.entries(A.pannes || {}).forEach(([id, p]) => ajoute("Atelier", "panne", p.titre, `Atelier · dossier de panne · ${p.niveau}`, `atelier/pannes.html?p=${id}`, (p.symp ? p.symp.titre + " " : "") + (p.ticket || "") + " " + (causes[p.cause] || "")));
// Atelier : codes du sommaire (A-01, D-01, E-01, F-01) et sections des fiches et des missions (pages construites en JavaScript)
const deux = (n) => (n < 10 ? "0" : "") + n;
Object.entries(A.missions || {}).forEach(([id, m], i) => {
  const c = "E-" + deux(i + 1), u = `atelier/missions.html?m=${id}`;
  ajoute("Atelier", "mission", m.titre, `Atelier · mission du stage · ${c}`, u, `${c} ${m.role} ${m.procedure.map((x) => x[0]).join(" ")}`);
  [["proc", "procédure, je montre"], ["liste", "liste de contrôle, on fait ensemble"], ["seul", "exercice, tu fais seul"]].forEach(([a, t]) => ajoute("Atelier", "section", `${m.titre} · ${t}`, `Atelier · ${c}`, `${u}#${id}-${a}`, `${c} ${t}`));
});
Object.entries(A.modeles || {}).forEach(([id, m], i) => {
  const c = "F-" + deux(i + 1), u = `atelier/modeles.html?m=${id}`;
  ajoute("Atelier", "annexe", m.titre, `Atelier · modèle d'entreprise · ${c}`, u, `${c} CRU FRU ${m.role}`);
  [["carac", "Caractéristiques"], ["compo", "Composants et pièces remplaçables"],
    ["avant", "Avant d'intervenir"], ["proc", "Procédures de retrait"], ["compar", "Comparer avec la tour de l'atelier"]]
    .forEach(([ancre, titre]) => ajoute("Atelier", "section", `${m.titreCourt} · ${titre}`, `Atelier · ${c}`, `${u}#f-${ancre}`, titre));
});
const bureautique = A.scenarios["bureautique-intel"];
if (bureautique) {
  [["cahier-titre", "Cahier des charges"], ["montage-etape", "Étapes du montage"]].forEach(([ancre, titre]) => {
    ajoute("Atelier", "section", `${bureautique.titre} · ${titre}`, "Atelier · B-01", `atelier/montage.html?s=bureautique-intel#${ancre}`, titre);
  });
}
Object.entries(A.fiches || {}).forEach(([id, f], i) => {
  const c = "A-" + deux(i + 1), u = `atelier/composants.html?c=${id}`;
  ajoute("Atelier", "fiche", f.titre, `Atelier · fiche technique · ${c}`, u, `${c} ${f.role} ${f.carac.map((x) => x.join(" ")).join(" ")}`);
  [["carac", "caractéristiques à lire"], ["verif", "avant de poser : vérifier"]].forEach(([a, t]) => ajoute("Atelier", "section", `${f.titre} · ${t}`, `Atelier · ${c}`, `${u}#${id}-${a}`, `${c} ${t} ${a === "carac" ? f.carac.map((x) => x[0]).join(" ") : f.verifier.map((x) => x[0]).join(" ")}`));
});
Object.entries(A.pannes || {}).forEach(([id], i) => { const e = entrees.find((x) => x.u === `atelier/pannes.html?p=${id}`); if (e) { e.o += ` · D-${deux(i + 1)}`; e.m = (`D-${deux(i + 1)} carnet de bord ` + e.m).slice(0, 220); } });
const MONT = ["bureautique-intel", "salle-info", "gamer-amd", "station", "mini-itx", "mise-a-niveau"];
Object.values(A.scenarios || {}).forEach((sc) => { const c = sc.code || (MONT.indexOf(sc.id) >= 0 ? "B-" + deux(MONT.indexOf(sc.id) + 1) : ""); const e = entrees.find((x) => x.u === `atelier/montage.html?s=${sc.id}`); if (e && c) { e.o += ` · ${c}`; e.m = (`${c} ` + e.m).slice(0, 220); } });
ajoute("Atelier", "page", "Évaluation finale des montages", "Atelier · évaluation", "atelier/evaluation.html", "test noté examen");
ajoute("Atelier", "page", "Évaluation des pannes", "Atelier · évaluation", "atelier/pannes-eval.html", "test noté examen diagnostic");

const sortie = `/* Index de la recherche rapide — fichier GÉNÉRÉ par outils/index-recherche.mjs (ne pas modifier à la main).
   g = groupe, tag = étiquette, t = titre, o = provenance, u = lien depuis la racine, m = mots-clés. */
window.IT_RECHERCHE = ${JSON.stringify(entrees, null, 0).replace(/\},\{/g, "},\n{")};
`;
// --verifier : ne rien écrire, sortir en erreur si l'index n'est pas à jour (utilisé par outils/garde.mjs).
if (process.argv.includes("--verifier")) {
  const actuel = fs.existsSync(path.join(R, "assets/recherche.js")) ? lire("assets/recherche.js") : "";
  if (actuel !== sortie) { console.error("assets/recherche.js n'est pas à jour : lancer npm run index"); process.exit(1); }
  console.log(`assets/recherche.js à jour (${entrees.length} entrées)`);
  process.exit(0);
}
fs.writeFileSync(path.join(R, "assets/recherche.js"), sortie);
const parGroupe = entrees.reduce((a, e) => ((a[e.g] = (a[e.g] || 0) + 1), a), {});
console.log(`assets/recherche.js : ${entrees.length} entrées`, parGroupe);
