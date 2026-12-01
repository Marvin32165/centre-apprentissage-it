// Parcours d'apprentissage (modules/pratique.html?c=<cours>) : chapitres = sections des pages.
// Le générateur PROPOSE des éléments (paragraphes, listes, tableaux, encadrés) ; le manifeste
// outils/cours-manifeste.mjs CHOISIT, chapitre par chapitre, les cartes et les exercices.
// Seuls les cours présents dans le manifeste entrent dans le jeu. Aucun texte n'est écrit ici :
// tout est copié des pages (déjà sourcées), y compris les encadrés « source » et « UMONS ».
//   node outils/cours.mjs                      génère assets/cours-data.js (inclus dans npm run index)
//   node outils/cours.mjs --verifier           utilisé par outils/garde.mjs
//   node outils/cours.mjs --candidats <page>   liste les éléments proposés d'une page (pour écrire le manifeste)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lire = (f) => fs.readFileSync(path.join(R, f), "utf8");
const ENT = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#x27;": "'", "&#39;": "'", "&nbsp;": " " };

// Texte avec une mini-syntaxe : `code` et **gras**. Rien d'autre n'est conservé.
export function texte(h) {
  return h.replace(/<sup>([\s\S]*?)<\/sup>/g, "^$1")
    .replace(/<code>([\s\S]*?)<\/code>/g, (_, c) => "`" + c.replace(/<[^>]+>/g, "") + "`")
    .replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, (_, t, c) => "**" + c.replace(/<[^>]+>/g, "") + "**")
    .replace(/<[^>]+>/g, "").replace(/&[#\w]+;/g, (e) => ENT[e] ?? e).replace(/``/g, "").replace(/\*\*\*\*/g, "")
    .replace(/\s+/g, " ").trim();
}
const brut = (s) => s.replace(/\*\*/g, "").replace(/`/g, "");

// Découpe une page en sections h2[id] et propose leurs éléments, avec des identifiants stables dans la section.
export function candidats(fichier) {
  const h = lire(fichier);
  const corps = h.slice(h.indexOf("<main"), h.indexOf("</main>"));
  const out = {};
  for (const part of corps.split(/(?=<h2 id=)/).slice(1)) {
    const id = /<h2 id="([^"]+)"/.exec(part)[1];
    const titre = texte(/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(part)[1].replace(/<span class="duree">[\s\S]*?<\/span>/, "")).replace(/^\d+\.\s*/, "");
    let s = part.replace(/<h2[\s\S]*?<\/h2>/, "").replace(/<details[\s\S]*?<\/details>/g, "");
    const el = { titre, p: [], l: [], o: [], t: [], c: [], h: [], source: [], umons: [] };
    s = s.replace(/<aside class="callout ([a-z]+)"[^>]*>([\s\S]*?)<\/aside>/g, (_, k, c) => {
      const t = texte(c);
      if (k === "source") el.source.push(t); else if (k === "umons") el.umons.push(t); else el.c.push({ k, t });
      return "";
    });
    s = s.replace(/<div class="table-wrap">\s*<table>([\s\S]*?)<\/table>\s*<\/div>|<table>([\s\S]*?)<\/table>/g, (_, a, b) => {
      const t = a || b;
      const th = [...((/<thead>([\s\S]*?)<\/thead>/.exec(t) || ["", ""])[1]).matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((x) => texte(x[1]));
      const lignes = [...((/<tbody>([\s\S]*?)<\/tbody>/.exec(t) || ["", t])[1]).matchAll(/<tr>([\s\S]*?)<\/tr>/g)]
        .map((tr) => [...tr[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g)].map((x) => texte(x[1])));
      el.t.push({ entetes: th, lignes });
      return "";
    });
    s = s.replace(/<ol(?: [^>]*)?>([\s\S]*?)<\/ol>/g, (_, c) => { el.o.push([...c.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => texte(x[1]))); return ""; });
    s = s.replace(/<ul(?: [^>]*)?>([\s\S]*?)<\/ul>/g, (_, c) => {
      el.l.push([...c.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => {
        const m = /^\s*<strong>([\s\S]*?)<\/strong>\s*([\s\S]*)$/.exec(x[1]);
        return m ? { terme: texte(m[1]), def: texte(m[2]).replace(/^[:=→]\s*/, ""), t: texte(x[1]) } : { t: texte(x[1]) };
      }));
      return "";
    });
    for (const m of s.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)) el.h.push(texte(m[1]));
    for (const m of s.matchAll(/<p>([\s\S]*?)<\/p>/g)) el.p.push(texte(m[1]));
    out[id] = el;
  }
  return out;
}

// Résolution d'une référence du manifeste : "p1", "l1", "l1.3", "t1", "t1.2", "o1", "c1".
function resoudre(sec, ref, ou) {
  const m = /^([plotch])(\d+)(?:\.(\d+))?$/.exec(ref);
  if (!m) throw Error(`${ou} : référence invalide « ${ref} »`);
  const liste = sec[m[1]], x = liste[+m[2] - 1];
  if (x === undefined) throw Error(`${ou} : « ${ref} » n'existe pas (la page a changé ?)`);
  if (m[3] === undefined) return { type: m[1], v: x };
  const y = (m[1] === "t" ? x.lignes : x)[+m[3] - 1];
  if (y === undefined) throw Error(`${ou} : « ${ref} » n'existe pas`);
  return { type: m[1] + "-item", v: y };
}

async function construire() {
  const { default: MANIFESTE } = await import(pathToFileURL(path.join(R, "outils/cours-manifeste.mjs")).href + "?t=" + Date.now());
  const cours = [];
  for (const c of MANIFESTE) {
    const cand = candidats(c.page);
    const chapitres = c.chapitres.map((ch, ic) => {
      const sec = cand[ch.section];
      const ou = `${c.id} › ${ch.section}`;
      if (!sec) throw Error(`${ou} : section absente de ${c.page}`);
      // Une carte peut réunir plusieurs éléments qui se suivent sur la page : "p2+l1" (phrase d'introduction puis liste).
      const montres = ch.cartes.flatMap((g) => g.split("+"));
      const groupe = (ref) => ch.cartes.findIndex((g) => g.split("+").includes(ref));
      const cartes = ch.cartes.map((g) => ({ k: g, parts: g.split("+").map((ref) => {
        const r = resoudre(sec, ref, ou);
        if (r.type === "p") return { k: ref, genre: "texte", t: r.v };
        if (r.type === "h") return { k: ref, genre: "titre", t: r.v };
        if (r.type === "c") return { k: ref, genre: "encadre", nature: r.v.k, t: r.v.t };
        if (r.type === "l") return { k: ref, genre: "liste", items: r.v.map((i) => i.t) };
        if (r.type === "o") return { k: ref, genre: "etapes", items: r.v };
        if (r.type === "t") return { k: ref, genre: "tableau", entetes: r.v.entetes, lignes: r.v.lignes };
        throw Error(`${ou} : « ${ref} » ne peut pas être une carte`);
      }) }));
      const exercices = ch.exercices.map((e, ie) => {
        const k = `${c.id}#${ch.cle || ch.section}:${ie + 1}`;
        // e.ref : l'élément précis (ex. "l1.2") ; il doit appartenir à un élément montré dans une carte du chapitre.
        const ref = e.ref || e.carte, base = ref.split(".")[0];
        if (!montres.includes(base)) throw Error(`${ou} : l'exercice ${ie + 1} porte sur « ${ref} », qui n'est montré dans aucune carte du chapitre`);
        e = { ...e, carte: groupe(base) };
        const src = resoudre(sec, ref, ou).v;
        if (e.type === "notion") {
          // Liste de notions (li qui commencent par un gras) : la description, choisir la notion parmi la même liste.
          const items = src.filter((i) => i.terme && (!e.items || e.items.includes(src.indexOf(i) + 1)));
          if (items.length < 3) throw Error(`${ou} : exercice ${ie + 1}, moins de trois notions`);
          return { k, type: "notion", carte: e.carte, items: items.map((i) => [i.terme, i.def]) };
        }
        if (e.type === "paires" || e.type === "ligne" || e.type === "saisie") {
          const [a, b] = e.colonnes || [0, 1];
          const lignes = src.lignes.filter((l, i) => !e.lignes || e.lignes.includes(i + 1)).map((l) => [l[a], l[b]]);
          if (lignes.some((l) => !l[0] || !l[1])) throw Error(`${ou} : exercice ${ie + 1}, colonne vide`);
          return { k, type: e.type, carte: e.carte, entetes: [src.entetes[a], src.entetes[b]], lignes, ...(e.consigne ? { consigne: e.consigne } : {}) };
        }
        if (e.type === "ordre") {
          if (!Array.isArray(src) || src.length < 3) throw Error(`${ou} : exercice ${ie + 1}, pas une suite`);
          return { k, type: "ordre", carte: e.carte, items: src };
        }
        if (e.type === "trou") {
          // Phrase copiée de la carte : un terme est masqué ; les leurres sont choisis à la main parmi des termes de même nature.
          const t = typeof src === "string" ? src : src.t;
          const motif = new RegExp("(^|[^\\p{L}\\d])" + e.terme.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}\\d])", "u");
          if (!motif.test(brut(t))) throw Error(`${ou} : exercice ${ie + 1}, « ${e.terme} » absent de la phrase (mot entier)`);
          if (!e.leurres || e.leurres.length < 2) throw Error(`${ou} : exercice ${ie + 1}, leurres manquants`);
          // Énoncé court (10 à 20 s, docs/recherche-jeu.md) : seulement la phrase qui contient le terme, copiée telle quelle.
          const phrases = brut(t).split(/(?<=[.!?…])\s+(?=[A-ZÀ-ÝÉÈ«“0-9])/);
          const phrase = phrases.find((p) => motif.test(p)) || brut(t);
          return { k, type: "trou", carte: e.carte, t: phrase, terme: e.terme, leurres: e.leurres };
        }
        throw Error(`${ou} : type d'exercice inconnu « ${e.type} »`);
      });
      return { id: ch.cle || ch.section, section: ch.section, titre: ch.titre || sec.titre, cartes, exercices, source: sec.source, umons: sec.umons, n: ic + 1 };
    });
    cours.push({ id: c.id, page: c.page, titre: c.titre, quiz: c.quiz, chapitres });
  }
  return cours;
}

const cible = path.join(R, "assets/cours-data.js");
const i = process.argv.indexOf("--candidats");
if (i > 0) {
  const c = candidats(process.argv[i + 1]);
  for (const [id, s] of Object.entries(c)) {
    console.log(`\n## ${id} — ${s.titre}`);
    s.p.forEach((x, n) => console.log(`  p${n + 1} ${x}`));
    s.c.forEach((x, n) => console.log(`  c${n + 1} [${x.k}] ${x.t}`));
    s.h.forEach((x, n) => console.log(`  h${n + 1} ${x}`));
    s.l.forEach((x, n) => { console.log(`  l${n + 1}`); x.forEach((y, m) => console.log(`     ${m + 1}. ${y.terme ? "[" + y.terme + "] " + y.def : y.t}`)); });
    s.o.forEach((x, n) => { console.log(`  o${n + 1}`); x.forEach((y, m) => console.log(`     ${m + 1}. ${y}`)); });
    s.t.forEach((x, n) => { console.log(`  t${n + 1} ${x.entetes.join(" | ")}`); x.lignes.forEach((y, m) => console.log(`     ${m + 1}. ${y.join(" | ")}`)); });
    if (s.source.length) console.log(`  source : ${s.source.join(" / ").slice(0, 160)}`);
    if (s.umons.length) console.log(`  umons : ${s.umons.join(" / ").slice(0, 160)}`);
  }
} else {
  const cours = await construire();
  const sortie = `/* Parcours d'apprentissage — fichier GÉNÉRÉ par outils/cours.mjs depuis les pages et outils/cours-manifeste.mjs (ne pas modifier à la main). */
window.IT_COURS = ${JSON.stringify(cours, null, 1)};
`;
  if (process.argv.includes("--verifier")) {
    const actuel = fs.existsSync(cible) ? fs.readFileSync(cible, "utf8") : "";
    if (actuel !== sortie) { console.error("assets/cours-data.js n'est pas à jour : lancer npm run index"); process.exit(1); }
    console.log(`assets/cours-data.js à jour (${cours.length} cours)`);
  } else {
    fs.writeFileSync(cible, sortie);
    console.log(`assets/cours-data.js : ${cours.length} cours, ${cours.reduce((a, c) => a + c.chapitres.length, 0)} chapitres, ${cours.reduce((a, c) => a + c.chapitres.reduce((b, ch) => b + ch.exercices.length, 0), 0)} exercices`);
  }
}
