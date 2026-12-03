/* Contrôle de la banque et de la rotation des épreuves, sans navigateur. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const ctx = { window: {} };
const fichiers = ["prepa", "modules-quiz", "cours-data", "parcours-az-data", "jeu-cas", "jeu-questions", "permanence-data"];
for (const fichier of fichiers) {
  runInNewContext(readFileSync(new URL("../assets/" + fichier + ".js", import.meta.url), "utf8"), ctx, { filename: fichier + ".js" });
}

const { IT_CAS_JEU: cas, IT_COURS: cours, IT_AZ: az, IT_QUESTIONS_JEU: banque, IT_PERMANENCE: permanence, IT_PERMANENCE_VARIANTES: variantes, IT_PERMANENCE_INDICES: indices } = ctx.window;
const parId = new Map(cours.map(c => [c.id, c]));
const ids = new Set();
const texte = new Set();
let decisions = 0;
for (const c of cours) {
  assert.ok(cas[c.id]?.length >= 3, "Banque de dossiers insuffisante : " + c.id);
  const html = readFileSync(new URL("../" + c.page, import.meta.url), "utf8");
  for (const d of cas[c.id]) {
    assert.ok(html.includes('id="' + d.section + '"'), "Référence de cours absente : " + c.id + "#" + d.section);
    assert.ok(d.titre && d.situation && d.decisions.length === 2, "Dossier incomplet : " + d.id);
    for (const q of banque.situation(c, d)) {
      assert.ok(!ids.has(q.k), "Identifiant en double : " + q.k);
      assert.ok(!texte.has(q.enonce + q.consigne), "Question en double : " + q.k);
      assert.equal(new Set(q.options.map(o => o.toLowerCase().trim())).size, 4, "Réponses à distinguer : " + q.k);
      assert.ok(q.options.every(o => o.trim()) && q.expl && q.indice, "Décision incomplète : " + q.k);
      ids.add(q.k);
      texte.add(q.enonce + q.consigne);
      decisions++;
    }
  }
}
assert.equal(Object.keys(cas).length, cours.length);

const inverse = liste => [...liste].reverse();
function verifier(groupes, taille, titre) {
  const premiere = banque.tirage(groupes, taille, [], inverse);
  const historique = banque.clefsVues([], premiere);
  const suivante = banque.tirage(groupes, taille, historique, inverse);
  assert.equal(premiere.length, taille, "Première épreuve incomplète : " + titre);
  assert.equal(suivante.length, taille, "Épreuve suivante incomplète : " + titre);
  assert.equal(new Set(premiere.map(q => q.k)).size, taille, "Question répétée dans l’épreuve : " + titre);
  assert.equal(suivante.filter(q => historique.includes(q.k)).length, 0, "Même question au premier rejeu : " + titre);
  for (const groupe of groupes) {
    for (const version of [premiere, suivante]) {
      assert.ok(version.some(q => groupe.some(c => q.k.startsWith(c.id + "#"))), "Thème absent : " + titre + " / " + groupe[0].id);
    }
  }
  let vus = banque.clefsVues(historique, suivante);
  for (let passage = 0; passage < 4; passage++) {
    const questions = banque.tirage(groupes, taille, vus, inverse);
    assert.equal(new Set(questions.map(q => q.k)).size, taille, "Répétition après rotation : " + titre);
    if (passage === 0) assert.equal(questions.filter(q => vus.includes(q.k)).length, 0, "Même question au deuxième rejeu : " + titre);
    vus = banque.clefsVues(vus, questions);
  }
}

for (const c of cours) verifier([[c]], 6, c.id);
for (const u of az.unites) verifier(u.cours.map(id => [parId.get(id)]), u.cours.length === 1 ? 6 : 12, u.id);
const final = az.unites.map(u => u.cours.map(id => parId.get(id)));
final.push([{ id: "final", quiz: az.final.quiz, page: "stage/j10.html" }]);
verifier(final, 22, "final");
console.log(decisions + " décisions fictives dans " + cours.length + " cours ; trois premiers tirages distincts pour chaque épreuve.");

const idsAppel = new Set();
const nonVide = v => typeof v === "string" && v.trim().length > 0;
for (const d of permanence) {
  assert.match(d.id, /^[a-z0-9-]+$/);
  assert.ok(!idsAppel.has(d.id), "Identifiant de permanence en double : " + d.id);
  idsAppel.add(d.id);
  assert.ok(variantes[d.id]?.length === 2 && variantes[d.id].every(nonVide), "Variante incomplète : " + d.id);
  assert.ok(indices[d.id]?.length === 2 && indices[d.id].every(nonVide), "Indice incomplet : " + d.id);
  assert.ok([d.titre, d.appel, d.redaction, d.attendu, d.retour, d.lecture].every(nonVide), "Dossier incomplet : " + d.id);
  assert.equal(new Set(d.questions.map(q => q[0])).size, 3, "Questions non distinctes : " + d.id);
  assert.ok(d.questions.every(q => q.length === 2 && q.every(nonVide)), "Réponse d’appelant manquante : " + d.id);
  assert.equal(new Set(d.actions).size, 3, "Actions non distinctes : " + d.id);
  assert.ok(d.actions.every(nonVide), "Action vide : " + d.id);
  assert.ok(Number.isInteger(d.choixQuestion) && d.questions[d.choixQuestion], "Question hors limite : " + d.id);
  assert.ok(Number.isInteger(d.choixAction) && d.actions[d.choixAction], "Action hors limite : " + d.id);
  assert.match(d.cours, /^j[1-9]\d?\.html#[a-z0-9-]+$/);
  const [page, ancre] = d.cours.split("#");
  const html = readFileSync(new URL("../stage/" + page, import.meta.url), "utf8");
  assert.ok(html.includes('id="' + ancre + '"'), "Renvoi de permanence absent : " + d.id + " → " + d.cours);
}
assert.deepEqual(Object.keys(variantes).sort(), [...idsAppel].sort(), "Variante manquante ou sans dossier");
assert.deepEqual(Object.keys(indices).sort(), [...idsAppel].sort(), "Indice manquant ou sans dossier");
for (const e of az.unites.flatMap(u => u.epreuves)) {
  if (e.type === "permanence") assert.ok(idsAppel.has(e.cas), "Épreuve sans dossier de permanence : " + e.cas);
}
console.log(permanence.length + " appels de permanence vérifiés (identifiants, choix et renvois).");
