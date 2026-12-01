// Génère assets/pratique-data.js : la matière des leçons de « Pratique express » (modules/pratique.html),
// tirée des pages des modules (fiche mémo, tableaux à deux colonnes) et du glossaire. Aucun texte écrit ici :
// tout vient des pages, déjà sourcées. Les quiz sont lus à l'exécution dans assets/modules-quiz.js.
//   node outils/pratique.mjs            (inclus dans npm run index)
//   node outils/pratique.mjs --verifier (utilisé par outils/garde.mjs)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lire = (f) => fs.readFileSync(path.join(R, f), "utf8");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(lire("assets/modules.js"), ctx);
vm.runInContext(lire("assets/glossaire.js"), ctx);

// Éléments écartés après relecture (module:clé) : formulation ambiguë une fois sortie de son contexte.
const EXCLUS = new Set(["deploiement-postes:dsregcmd-status"]);

const ENT = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#x27;": "'", "&#39;": "'", "&nbsp;": " " };
// Texte brut ; le contenu des <code> est entouré d'accents graves (affiché en police de code par la page).
function texte(h) {
  return h.replace(/<sup>([\s\S]*?)<\/sup>/g, "^$1").replace(/<code>([\s\S]*?)<\/code>/g, (_, c) => "`" + c.replace(/<[^>]+>/g, "") + "`")
    .replace(/<[^>]+>/g, "").replace(/&[#\w]+;/g, (e) => ENT[e] ?? e).replace(/``/g, "").replace(/\s+/g, " ").trim();
}
const cle = (s) => texte(s).replace(/`/g, "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);

const modules = [];
for (const m of ctx.window.IT_MODULES.modules) {
  const h = lire(`modules/${m.id}.html`);
  // Fiche mémo : chaque <strong> et le texte qui le suit, jusqu'au <strong> suivant ou la fin de la ligne.
  const memo = [];
  const bloc = /<h2 id="memo"[^>]*>[\s\S]*?<div class="bloc">([\s\S]*?)<\/div>/.exec(h);
  if (bloc) for (const li of bloc[1].matchAll(/<li>([\s\S]*?)<\/li>/g)) {
    const parts = li[1].split(/(?=<strong>)/).filter((p) => p.startsWith("<strong>"));
    for (const p of parts) {
      const mm = /^<strong>([\s\S]*?)<\/strong>\s*([\s\S]*)$/.exec(p.trim());
      if (!mm) continue;
      const terme = texte(mm[1]);
      const def = texte(mm[2]).replace(/^[:=→]\s*/, "").replace(/\s*[·;]\s*$/, "").trim();
      const k = cle(mm[1]);
      if (def.length < 12 || terme.length > 40 || EXCLUS.has(`${m.id}:${k}`)) continue;
      memo.push({ k, terme, def });
    }
  }
  // Tableaux à deux colonnes hors fiche mémo : chaque ligne est une paire.
  const tables = [];
  const corps = h.slice(0, h.indexOf('<h2 id="quiz"') > 0 ? h.indexOf('<h2 id="quiz"') : h.length);
  for (const t of corps.matchAll(/<table>([\s\S]*?)<\/table>/g)) {
    const debut = corps.slice(0, t.index);
    const ancres = [...debut.matchAll(/<h2 id="([^"]+)"/g)];
    const ancre = ancres.length ? ancres[ancres.length - 1][1] : "";
    const th = [...(/<thead>([\s\S]*?)<\/thead>/.exec(t[1]) || ["", ""])[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((x) => texte(x[1]));
    if (th.length !== 2) continue;
    const lignes = [];
    for (const tr of t[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
      const td = [...tr[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((x) => texte(x[1]));
      if (td.length !== 2 || /<th/.test(tr[1]) && !/<td/.test(tr[1])) continue;
      if (td[0].length < 2 || td[0].length > 70 || td[1].length < 4 || td[1].length > 140) continue;
      lignes.push(td);
    }
    const k = cle(th.join(" ")) + "-" + ancre;
    if (lignes.length >= 3 && !EXCLUS.has(`${m.id}:${k}`)) tables.push({ k, entetes: th, ancre, lignes });
  }
  const glossaire = ctx.window.IT_GLOSSAIRE.termes.filter((g) => (g.lien || "").startsWith(`modules/${m.id}.html`))
    .map((g) => ({ k: g.id, en: g.en, fr: g.fr, def: g.def }));
  modules.push({ id: m.id, titre: m.titre, memo, tables, glossaire });
}

const sortie = `/* Matière de « Pratique express » — fichier GÉNÉRÉ par outils/pratique.mjs depuis les pages des modules et le glossaire (ne pas modifier à la main). */
window.IT_PRATIQUE = ${JSON.stringify(modules, null, 1)};
`;
const cible = path.join(R, "assets/pratique-data.js");
if (process.argv.includes("--verifier")) {
  const actuel = fs.existsSync(cible) ? fs.readFileSync(cible, "utf8") : "";
  if (actuel !== sortie) { console.error("assets/pratique-data.js n'est pas à jour : lancer npm run index"); process.exit(1); }
  console.log(`assets/pratique-data.js à jour (${modules.length} modules)`);
  process.exit(0);
}
fs.writeFileSync(cible, sortie);
console.log(`assets/pratique-data.js : ${modules.length} modules`);
for (const m of modules) console.log(`  ${m.id} : ${m.memo.length} notions, ${m.tables.length} tableaux (${m.tables.map((t) => t.lignes.length).join("+")} lignes), ${m.glossaire.length} termes`);
