// Parcours de régression dans Chromium : node outils/parcours.mjs
import {chromium} from 'playwright';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=process.cwd();
const server=createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';const f=path.resolve(root,'.'+p);if(!f.startsWith(root+path.sep))throw Error();const ext=path.extname(f);res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'})[ext]||'application/octet-stream');res.end(await readFile(f))}catch{res.statusCode=404;res.end('404')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch();let failures=0;
async function test(label,fn){try{await fn();console.log('OK '+label)}catch(e){failures++;console.log('ÉCHEC '+label+': '+e.message)}}
for(const mode of ['serveur','file']){
 const ctx=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});const p=await ctx.newPage();let errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text())});
 const base=mode==='file'?pathToFileURL(root+'/').href:`http://127.0.0.1:${server.address().port}/`;
 await test(mode+' calendrier des trois jours de prépa',async()=>{
  const mission=p.locator('[data-mission]');
  const cases=p.locator('[data-frise] .case');
  const courante=p.locator('[data-frise] [aria-current="date"]');
  const plan='stage/plan-etude.html#essentiel-';
  const ouvre=date=>p.goto(base+'index.html?date='+date,{waitUntil:'domcontentloaded'});
  await ouvre('2026-12-03');
  assert.match(await mission.locator('.kicker').textContent(),/commence le vendredi 4 décembre/i);
  assert.equal(await cases.count(),4);
  assert.equal(await courante.count(),0);
  assert.deepEqual(await cases.evaluateAll(els=>els.map(a=>a.getAttribute('href'))),[
   plan+'vendredi',plan+'samedi',plan+'dimanche','stage/j10.html#checklist'
  ]);
  assert.equal(await cases.last().locator('.case-n').textContent(),'Stage');
  for(const [date,id,titre] of [
   ['2026-12-04','vendredi','Appel et ticket'],
   ['2026-12-05','samedi','Diagnostic et accès'],
   ['2026-12-06','dimanche','Simulation et premier jour']
  ]){
   await ouvre(date);
   assert.match(await mission.locator('h1').textContent(),new RegExp(titre));
   assert.equal(await mission.locator('.mission-actions a').first().getAttribute('href'),plan+id);
   assert.equal(await courante.getAttribute('href'),plan+id);
   const detail=p.locator('#essentiel-'+id);
   await courante.click();
   assert.equal(await detail.getAttribute('open'),'');
   const temps=await detail.locator('ol').evaluateAll(l=>l.map(o=>[...o.querySelectorAll('.plan-etude-temps')].reduce((n,t)=>n+parseInt(t.textContent,10),0)));
   assert.deepEqual(temps,[30,id==='dimanche'?75:120]);
  }
  await p.goto(base+'stage/plan-etude.html#essentiel-mardi',{waitUntil:'domcontentloaded'});
  assert.equal(await p.locator('[data-archives]').getAttribute('open'),'');
  assert.equal(await p.locator('#essentiel-mardi').getAttribute('open'),'');
  await p.goto(base+'stage/index.html');
  assert.equal(await p.locator('.plan-jours > li').count(),10);
  assert.equal(await p.locator('.plan-jours .prog-date').count(),0);
  const appel=p.locator('#premier-appel ~ details.correction');
  assert.equal(await appel.count(),2);
  assert.equal(await appel.locator('summary').count(),2);
  assert.equal(await p.locator('#premier-appel ~ details.correction[open]').count(),0);
  await appel.first().locator('summary').click();
  assert.match(await appel.first().innerText(),/une autre imprimante/i);
 });
 await test(mode+' accueil du stage, de la veille au bilan final',async()=>{
  for(const width of [390,1280]){
   await p.setViewportSize({width,height:900});
   const mission=p.locator('[data-mission]');
   const etat=p.locator('.ticket-etat');
   const ouvre=async(date)=>p.goto(base+'index.html?date='+date,{waitUntil:'domcontentloaded'});
   const attentes=[
    ['2026-12-07',/Premier jour/,/En cours/,'stage/j10.html#checklist','stage/fiche-terrain.html#observer'],
    ['2026-12-18',/Stage en cours/,/En cours/,'stage/plan-etude.html#semaine-2','stage/fiche-terrain.html#bilan'],
    ['2026-12-19',/Pause de stage/,/En pause/,'stage/revision.html','stage/plan-etude.html#semaines'],
    ['2026-12-25',/Pause de stage/,/En pause/,'stage/revision.html','stage/plan-etude.html#semaines'],
    ['2027-01-03',/Pause de stage/,/En pause/,'stage/revision.html','stage/plan-etude.html#semaines'],
    ['2027-01-04',/Reprise du stage/,/En cours/,'stage/plan-etude.html#semaine-3','stage/fiche-terrain.html#bilan'],
    ['2027-01-11',/Stage en cours/,/En cours/,'stage/plan-etude.html#semaine-4','stage/fiche-terrain.html#bilan'],
    ['2027-02-05',/Dernier jour/,/En cours/,'stage/plan-etude.html#semaine-7','stage/fiche-terrain.html#bilan'],
    ['2027-02-06',/Stage terminé/,/Résolu/,'stage/plan-etude.html#semaine-7','stage/outils.html']
   ];
   await ouvre('2026-12-06');
   assert.ok(await mission.locator('a[href="stage/j10.html#checklist"]').first().isVisible());
   for(const [date,kicker,statut,primaire,secondaire] of attentes){
    await ouvre(date);
    assert.match(await mission.locator('.kicker').textContent(),kicker,date);
    assert.match(await etat.textContent(),statut,date);
    assert.deepEqual(await mission.locator('.mission-actions a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),[primaire,secondaire],date);
    const hauteurs=await mission.locator('.mission-actions a').evaluateAll(as=>as.map(a=>a.getBoundingClientRect().height));
    assert.ok(hauteurs.every(h=>h>=44),date+' à '+width+' px : hauteurs '+hauteurs);
    const largeur=await p.evaluate(()=>document.documentElement.scrollWidth);
    assert.ok(largeur<=width+1,date+' à '+width+' px : débordement à '+largeur);
    if(date==='2027-01-03')assert.equal(await p.locator('.ticket-lbl').textContent(),'jour avant la reprise');
    if(date==='2026-12-07'||date==='2027-01-04'){
     await mission.locator('.mission-actions a').first().click();
     const ancre=new URL(p.url()).hash;
     assert.equal(ancre,'#'+primaire.split('#')[1]);
     assert.equal(await p.locator(ancre).count(),1);
    }
   }
  }
 });
 await test(mode+' progression et tampon',async()=>{await p.goto(base+'stage/j1.html');await p.evaluate(()=>{localStorage.setItem('it.done.stage-j1','1')});await p.reload({waitUntil:'load'});await p.waitForSelector('.cloture button[aria-pressed="true"]',{timeout:5000});assert.equal(await p.locator('.cloture button').getAttribute('aria-pressed'),'true');assert.ok(await p.locator('.tampon-mot').textContent()==='RÉSOLU');await p.locator('.cloture button').click();assert.equal(await p.evaluate(()=>localStorage.getItem('it.done.stage-j1')),null);await p.locator('.cloture button').click();await p.reload();assert.equal(await p.locator('.cloture button').getAttribute('aria-pressed'),'true')});
 await test(mode+' minuteur, pause, bloc suivant et reprise',async()=>{const go=p.locator('.seance-go');await go.click();assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('it.seance.j1')).marche),true);await go.click();assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('it.seance.j1')).marche),false);await p.locator('.seance-next').click();assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('it.seance.j1')).bloc),1);await p.reload();assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('it.seance.j1')).bloc),1)});
 await test(mode+' quiz et correction cachée',async()=>{const qs=await p.evaluate(()=>window.IT_QUIZZES['stage-j1'].questions.map(q=>q.reponse));for(let i=0;i<qs.length;i++)await p.locator(`.quiz input[name=q${i}][value="${qs[i]}"]`).check();await p.locator('.quiz button[type=submit]').click();assert.match(await p.locator('.quiz .score').innerText(),new RegExp(qs.length+' / '+qs.length));assert.ok(await p.locator('.quiz details').count()>0);assert.equal(await p.locator('.quiz details[open]').count(),0);await p.getByRole('button',{name:'Recommencer',exact:true}).click();const wrong=await p.evaluate(()=>window.IT_QUIZZES['stage-j1'].questions.map(q=>(q.reponse+1)%q.options.length));for(let i=0;i<wrong.length;i++)await p.locator(`.quiz input[name=q${i}][value="${wrong[i]}"]`).check();await p.locator('.quiz button[type=submit]').click();assert.equal(await p.locator('.quiz .opt.bon').count(),0);assert.equal(await p.locator('.quiz details[open]').count(),0);assert.equal(await p.locator('.quiz details').count(),wrong.length)});
 await test(mode+' brouillon du quiz et nouvel essai ciblé',async()=>{
  await p.goto(base+'stage/j1.html#quiz');
  await p.reload();
  const q=p.locator('[data-quiz="stage-j1"]');
  await q.locator('input[name=q0][value="0"]').check();
  await p.reload();
  assert.equal(await q.locator('input[name=q0][value="0"]').isChecked(),true);
  assert.match(await q.locator('.quiz-compte').innerText(),/^1 \/ /);
  await q.getByRole('button',{name:'Corriger',exact:true}).click();
  assert.equal(await q.locator('input[name=q1]').first().evaluate(el=>el===document.activeElement),true);
  const rep=await p.evaluate(()=>window.IT_QUIZZES['stage-j1'].questions.map(q=>q.reponse));
  for(let i=1;i<rep.length;i++)await q.locator(`input[name=q${i}][value="${rep[i]}"]`).check();
  await q.getByRole('button',{name:'Corriger',exact:true}).click();
  assert.equal(await q.locator('.q-faux').count(),1);
  assert.equal(await p.evaluate(()=>localStorage.getItem('it.quiz-brouillon.stage-j1')),null);
  await q.getByRole('button',{name:'Reprendre mes erreurs'}).click();
  assert.equal(await q.locator('fieldset').count(),1);
  assert.match(await q.locator('.quiz-tete h3').innerText(),/questions ratées/);
  await q.locator(`input[name=q0][value="${rep[0]}"]`).check();
  await q.getByRole('button',{name:'Corriger',exact:true}).click();
  assert.match(await q.locator('.score').innerText(),/1 \/ 1/);
  assert.equal(await p.evaluate(()=>localStorage.getItem('it.quiz.stage-j1')),rep.length-1+' / '+rep.length);
 });
 await test(mode+' mouvement réduit : aucune animation du quiz ni apparition',async()=>{await p.emulateMedia({reducedMotion:'reduce'});await p.goto(base+'stage/j1.html');const qs=await p.evaluate(()=>window.IT_QUIZZES['stage-j1'].questions.map(q=>q.reponse));for(let i=0;i<qs.length;i++)await p.locator(`.quiz input[name=q${i}][value="${qs[i]}"]`).check();await p.locator('.quiz button[type=submit]').click();assert.equal(await p.locator('.quiz .opt.bon').first().evaluate(e=>getComputedStyle(e).animationName),'none');assert.equal(await p.locator('.a-reveler').count(),0);assert.match(await p.locator('.score-grand').innerText(),new RegExp(qs.length+' / '+qs.length));await p.emulateMedia({reducedMotion:'reduce'})});
 await test(mode+' séance courte indépendante et lien du calendrier',async()=>{
  await p.goto(base+'index.html?date=2026-12-04');
  await p.getByRole('link',{name:'Séance de 30 minutes',exact:true}).click();
  const seance=p.locator('#essentiel-vendredi');
  assert.equal(await seance.getAttribute('open'),'');
  assert.equal(await seance.locator('.plan-etude-etapes').first().locator('li').count(),3);
  await seance.getByRole('checkbox').check();
  await p.reload();
  assert.equal(await seance.getByRole('checkbox').isChecked(),true);
  assert.match(await seance.locator('[data-fait]').innerText(),/terminé/);
  assert.equal(await p.evaluate(()=>localStorage.getItem('it.done.weekend-vendredi')),'1');
  assert.equal(await p.evaluate(()=>localStorage.getItem('it.done.stage-j2')),null);
  await seance.getByRole('checkbox').uncheck();
 });
 await test(mode+' pratique express : leçon, erreur rejouée, vies et série',async()=>{
  // Les réponses sont lues dans les données (ordre tiré au sort) ; N() neutralise la typographie appliquée par app.js.
  const N=s=>String(s).replace(/`/g,'').replace(/^✓ /,'').replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
  const donnees=await (async()=>{await p.goto(base+'modules/pratique.html');return p.evaluate(()=>{const out=[];for(const k in IT_QUIZZES)for(const q of IT_QUIZZES[k].questions)out.push([q.q,q.options[q.reponse]]);for(const m of IT_PRATIQUE){for(const x of m.memo)out.push([x.def,x.terme],[x.terme,x.def]);for(const x of m.glossaire)out.push([x.en,x.fr]);for(const tb of m.tables)for(const l of tb.lignes)out.push([l[0],l[1]])}return out})})();
  const cherche=s=>{const e=N(s);const r=donnees.find(x=>N(x[0])===e);if(!r)throw Error('réponse introuvable : '+s);return N(r[1])};
  const repondre=async(juste)=>{
   if(await p.locator('.pratique-paires').count()){
    const g=p.locator('.pratique-paires > div:first-child button'),dr=p.locator('.pratique-paires > div:last-child button');const n=await g.count();
    for(let i=0;i<n;i++){const d=cherche(await g.nth(i).textContent());await g.nth(i).click();const tx=(await dr.allTextContents()).map(N);await dr.nth(tx.indexOf(d)).click()}
   }else{
    const rep=cherche(await p.locator('.pratique-enonce').textContent());
    const tx=(await p.locator('.pratique-options button').allTextContents()).map(N);
    await p.locator('.pratique-options button').nth(tx.findIndex(x=>juste?x===rep:x!==rep)).click();
    await p.getByRole('button',{name:'Vérifier',exact:true}).click()}
   await p.getByRole('button',{name:/Continuer|Voir le bilan/}).click()};
  await p.evaluate(()=>localStorage.removeItem('it.pratique'));
  await p.goto(base+'modules/pratique.html?r=itil&date=2026-12-02');
  let faux=false,etapes=0;
  while(!(await p.locator('.pratique-bilan').count())&&etapes++<20){const choix=!(await p.locator('.pratique-paires').count());await repondre(faux||!choix);if(choix)faux=true}
  assert.equal(etapes,9);
  assert.match(await p.locator('.pratique-bilan').innerText(),/Leçon terminée[\s\S]*1 erreur/);
  let st=JSON.parse(await p.evaluate(()=>localStorage.getItem('it.pratique')));
  assert.equal(st.mods.itil.lecons,1);assert.equal(Object.keys(st.erreurs).length,0);assert.ok(st.jours['2026-12-02']>=10);
  await p.goto(base+'modules/pratique.html?r=itil&date=2026-12-03');
  await repondre(true);
  for(let i=0;i<3;i++){while(await p.locator('.pratique-paires').count())await repondre(true);await repondre(false)}
  assert.match(await p.locator('.pratique-bilan h2').innerText(),/Plus de vies/);
  st=JSON.parse(await p.evaluate(()=>localStorage.getItem('it.pratique')));
  assert.equal(st.mods.itil.lecons,1);assert.equal(Object.keys(st.erreurs).length,3);
  await p.goto(base+'modules/pratique.html?date=2026-12-03');
  assert.match(await p.locator('.pratique-stat').first().innerText(),/2 jours/);
  assert.match(await p.getByRole('link',{name:/Rejouer mes erreurs \(3\)/}).innerText(),/3/);
  assert.equal(await p.locator('#pratique-itil .pratique-niveau').getAttribute('aria-label'),'Niveau 1 sur 5');
  await p.evaluate(()=>localStorage.removeItem('it.pratique'));
 });
 await test(mode+' parcours d’apprentissage : chapitre, erreur rejouée, déblocage et contrôle',async()=>{
  const N=s=>String(s).replace(/\*\*|`/g,'').replace(/[’']/g,"'").replace(/\s+/g,' ').trim().toLowerCase();
  const resoudre=async(juste)=>{
   const k=await p.locator('[data-k]').getAttribute('data-k');
   const ex=await p.evaluate(k=>{const m=/^(.+)#quiz:(\d+)$/.exec(k);if(m||k.includes('#cas:')||k.includes(':rappel:')){const c=IT_COURS.find(x=>x.id===k.split('#')[0]);const banque=IT_QUESTIONS_JEU.banque(c);const q=banque.rappel.concat(banque.pratique).find(x=>x.k===k);return {type:'quiz',rep:q.rep}}for(const c of IT_COURS)for(const ch of c.chapitres)for(const e of ch.exercices)if(e.k===k)return e},k);
   if(ex.type==='paires'){const g=p.locator('.pratique-paires > div:first-child button');const n=await g.count();for(let i=0;i<n;i++){const di=await g.nth(i).getAttribute('data-i');await g.nth(i).click();await p.locator(`.pratique-paires > div:last-child button[data-i="${di}"]`).click()}}
   else if(ex.type==='ordre'){for(let i=0;i<ex.items.length;i++)await p.locator(`[data-k] button[data-i="${i}"]`).click();await p.getByRole('button',{name:'Vérifier',exact:true}).click()}
   else if(ex.type==='saisie'){const en=N(await p.locator('.pratique-enonce').textContent());const l=ex.lignes.find(l=>N(l[1])===en);await p.locator('.jeu-saisie input').fill(juste?N(l[0]):'faux');await p.getByRole('button',{name:'Vérifier',exact:true}).click()}
   else{const en=N(await p.locator('.pratique-enonce').textContent());let rep=ex.rep;
    if(ex.type==='trou')rep=ex.terme;else if(ex.type==='notion')rep=ex.items.find(i=>N(i[1])===en)[0];else if(ex.type==='ligne')rep=ex.lignes.find(l=>N(l[1])===en)[0];
    const vs=await p.locator('[data-k] button[data-v]').evaluateAll(b=>b.map(x=>x.getAttribute('data-v')));
    const i=vs.findIndex(v=>juste?N(v)===N(rep):N(v)!==N(rep));await p.locator('[data-k] button[data-v]').nth(i).click();await p.getByRole('button',{name:'Vérifier',exact:true}).click()}
   await p.getByRole('button',{name:/Continuer|Voir le bilan/}).click()};
  await p.goto(base+'modules/pratique.html?date=2026-12-02');await p.evaluate(()=>localStorage.removeItem('it.pratique'));
  await p.goto(base+'modules/pratique.html?c=itil&date=2026-12-02');
  assert.equal(await p.locator('.jeu-etape').count(),9);
  assert.equal(await p.locator('#chapitre-svs-chaine a').count(),0);
  await p.locator('#chapitre-svs-dimensions').getByRole('link',{name:'Apprendre'}).click();
  await p.locator('.jeu-carte').waitFor();
  let cartes=0,faux=false,etapes=0;
  while(!(await p.locator('.pratique-bilan').count())&&etapes++<40){
   if(await p.locator('.jeu-carte').count()){cartes++;await p.getByRole('button',{name:/J’ai lu/}).click();continue}
   const choix=await p.locator('[data-k] button[data-v]').count();await resoudre(faux||!choix);if(choix)faux=true}
  assert.equal(cartes,4);
  assert.match(await p.locator('.pratique-bilan').innerText(),/Chapitre acquis[\s\S]*1 erreur/);
  const st=JSON.parse(await p.evaluate(()=>localStorage.getItem('it.pratique')));
  assert.equal(st.chap['itil#svs-dimensions'],1);assert.deepEqual(Object.values(st.erreursCours),[{du:'2026-12-03'}]);
  await p.goto(base+'modules/pratique.html?c=itil&date=2026-12-02');
  assert.equal(await p.locator('#chapitre-svs-chaine').getByRole('link',{name:'Apprendre'}).count(),1);
  assert.equal(await p.locator('#chapitre-controle a').count(),0);
  await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('it.pratique'));for(const ch of IT_COURS.find(c=>c.id==='itil').chapitres)s.chap['itil#'+ch.id]=1;localStorage.setItem('it.pratique',JSON.stringify(s))});
  await p.goto(base+'modules/pratique.html?c=itil&ch=controle&date=2026-12-02');
  await p.locator('[data-k]').waitFor();
  const premierTirage = await p.evaluate(()=>JSON.parse(localStorage.getItem('it.pratique')).tirages['c:itil']);
  assert.equal(premierTirage.filter(k=>k.includes('#cas:')).length,3);
  assert.equal(await p.locator('.jeu-indice').count(),0);
  await p.locator('[data-k] button[data-v]').first().click();
  await p.getByRole('button',{name:'Vérifier',exact:true}).click();
  assert.equal(await p.locator('.jeu-verdict').innerText().then(s=>s.split('\n')[0]),'Réponse enregistrée');
  assert.equal(await p.locator('.jeu-question button.juste, .jeu-question button.faux').count(),0);
  await p.getByRole('button',{name:'Continuer',exact:true}).click();
  const questionAvantRechargement=await p.locator('[data-k]').getAttribute('data-k');
  await p.reload();
  assert.equal(await p.locator('[data-k]').getAttribute('data-k'),questionAvantRechargement);
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('it.pratique')).tirages['c:itil']),premierTirage);
  for(let i=1;i<6;i++)await resoudre(true);
  assert.match(await p.locator('.pratique-bilan h2').innerText(),/Module validé/);
  const corrige = p.locator('details.jeu-corrige');
  assert.equal(await corrige.getAttribute('open'),null);
  await corrige.locator('summary').click();
  assert.equal(await corrige.locator('ol > li').count(),6);
  await p.getByRole('link',{name:'Rejouer avec un autre tirage'}).click();
  await p.waitForFunction(()=>JSON.parse(localStorage.getItem('it.pratique')).tirages['c:itil'].length===12);
  const secondTirage = await p.evaluate(()=>JSON.parse(localStorage.getItem('it.pratique')).tirages['c:itil'].slice(-6));
  assert.equal(secondTirage.some(k=>premierTirage.includes(k)),false);
  await p.goto(base+'modules/pratique.html?date=2026-12-02');
  assert.match(await p.locator('#pratique-itil').innerText(),/8 \/ 8 chapitres acquis · module validé/);
  await p.goto(base+'modules/itil.html');
  assert.equal(await p.getByRole('link',{name:/Pratique express/}).first().getAttribute('href'),'pratique.html?m=itil');
  await p.evaluate(()=>localStorage.removeItem('it.pratique'));
 });
 await test(mode+' parcours de A à Z : prochaine étape, révision espacée, positionnement et épreuves',async()=>{
  const N=s=>String(s).replace(/\*\*|`/g,'').replace(/[’']/g,"'").replace(/\s+/g,' ').trim().toLowerCase();
  await p.goto(base+'parcours.html?date=2026-12-01');await p.evaluate(()=>{localStorage.removeItem('it.pratique');localStorage.removeItem('it.permanence.compte')});
  await p.goto(base+'parcours.html?date=2026-12-01');
  assert.equal(await p.locator('.az-unite').count(),11);
  assert.match(await p.getByRole('link',{name:'Apprendre ce chapitre'}).getAttribute('href'),/c=prepa-j1&ch=role&az=1/);
  assert.equal(await p.locator('#unite-metier.en-cours').count(),1);
  await p.evaluate(()=>localStorage.setItem('it.pratique',JSON.stringify({xp:20,jours:{'2026-12-01':20},chap:{'prepa-j1#role':1},vu:{'prepa-j1#role':'2026-12-01'}})));
  await p.goto(base+'parcours.html?date=2026-12-01');
  assert.equal(await p.locator('.az-revisions li').count(),0);
  assert.match(await p.locator('.az-prochaine').innerText(),/Incident, demande, problème, changement/);
  await p.goto(base+'parcours.html?date=2026-12-02');
  assert.equal(await p.locator('.az-revisions li').count(),1);
  await p.goto(base+'modules/pratique.html?u=telephone&ch=saut&date=2026-12-02');
  for(let i=0;i<12;i++){
   if(await p.locator('.pratique-bilan').count())break;
   const k=await p.locator('[data-k]').getAttribute('data-k');
   const rep=await p.evaluate(k=>{const c=IT_COURS.find(x=>x.id===k.split('#')[0]);const banque=IT_QUESTIONS_JEU.banque(c);return banque.rappel.concat(banque.pratique).find(q=>q.k===k).rep},k);
   const vs=await p.locator('[data-k] button[data-v]').evaluateAll(b=>b.map(x=>x.getAttribute('data-v')));
   await p.locator('[data-k] button[data-v]').nth(vs.findIndex(v=>N(v)===N(rep))).click();await p.getByRole('button',{name:'Vérifier',exact:true}).click();
   await p.getByRole('button',{name:/Continuer|Voir le bilan/}).click()}
  assert.match(await p.locator('.pratique-bilan h2').innerText(),/Unité validée d’avance/);
  assert.match(await p.getByRole('link',{name:'Retour au parcours A à Z'}).getAttribute('href'),/parcours\.html\?date=2026-12-02#unite-telephone/);
  await p.evaluate(()=>localStorage.setItem('it.permanence.compte',JSON.stringify({action:0})));
  await p.goto(base+'parcours.html?date=2026-12-02');
  assert.match(await p.locator('#unite-telephone .kicker').first().innerText(),/validée d’avance/i);
  assert.equal(await p.locator('#unite-metier.en-cours').count(),1);
  assert.equal(await p.locator('#unite-tickets.fermee').count(),1);
  assert.equal(await p.locator('#unite-final.fermee').count(),1);
  assert.equal(await p.locator('#unite-annuaire .az-epreuves li.faite').count(),1);
  await p.goto(base+'modules/pratique.html?u=final&ch=examen&date=2026-12-02');
  await p.waitForURL(new URL('parcours.html?date=2026-12-02#unite-final',base).href);
  assert.equal(await p.locator('#unite-final.fermee').count(),1);
  await p.evaluate(()=>{localStorage.removeItem('it.pratique');localStorage.removeItem('it.permanence.compte')});
 });
 await test(mode+' pause de Jouer, conflit d’onglets et reprise sur mobile',async()=>{
  const lien='modules/pratique.html?c=prepa-j1&ch=mission&date=2026-12-02';
  const actif=page=>page.locator('.jeu-question [data-k]');
  const brouillon=page=>page.evaluate(()=>IT_JEUX.etat.lire().seances['c:prepa-j1:mission']);
  const repondre=async(page, juste)=>{
   const k=await actif(page).getAttribute('data-k');
   const rep=await page.evaluate(k=>IT_QUESTIONS_JEU.banque(IT_JEU.cours('prepa-j1')).pratique.find(q=>q.k===k).rep,k);
   const options=actif(page).locator('button[data-v]');
   const valeurs=await options.evaluateAll(l=>l.map(o=>o.dataset.v));
   await options.nth(valeurs.findIndex(v=>(v===rep)===juste)).click();
   await page.getByRole('button',{name:'Vérifier',exact:true}).click();
  };
  await p.goto(base+lien);
  const premier=await brouillon(p);
  assert.equal(premier.plan.length,2);
  const onglet=await ctx.newPage();
  try {
   await onglet.goto(base+lien);
   assert.equal(await actif(onglet).getAttribute('data-k'),premier.plan[0].q.k);
   await repondre(p,false);
   await repondre(onglet,true);
   assert.match(await onglet.locator('.pratique-zone').innerText(),/autre onglet/);
  } finally { await onglet.close(); }
  await p.getByRole('button',{name:'Quitter la séance'}).click();
  await p.getByRole('link',{name:'Mettre en pause'}).click();
  await p.goto(base+'suivi.html');
  await p.locator('[data-suivi-jeu]').getByRole('link',{name:/Mise en situation · /}).waitFor();
  assert.match(await p.locator('[data-suivi-jeu] .jeu-reprise-liste').first().innerText(),/1 \/ 2 étapes/);
  const [backup]=await Promise.all([p.waitForEvent('download'),p.locator('[data-transfert]').getByRole('button',{name:'Exporter ma progression'}).click()]);
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  try {
   const m=await mobile.newPage();
   await m.goto(base+'suivi.html');
   await m.locator('[data-transfert] input[type=file]').setInputFiles(await backup.path());
   await Promise.all([m.waitForEvent('load'),m.getByRole('button',{name:'Importer ce fichier',exact:true}).click()]);
   await m.locator('[data-suivi-jeu]').getByRole('link',{name:/Mise en situation · /}).click();
   assert.equal(await actif(m).getAttribute('data-k'),premier.plan[1].q.k);
   assert.equal((await brouillon(m)).id,premier.id);
   for(let i=0;i<2;i++){
    await repondre(m,true);
    await m.getByRole('button',{name:'Continuer',exact:true}).click();
   }
   assert.match(await m.locator('.pratique-bilan h2').innerText(),/Dossier traité/);
   assert.equal(await brouillon(m),undefined);
   assert.deepEqual(await m.evaluate(k=>IT_JEUX.etat.lire().erreursCours[k],premier.plan[0].q.k),{du:'2026-12-03'});
   await m.goto(base+'parcours.html?date=2026-12-02');
   assert.equal(await m.getByRole('heading',{name:/Erreurs à reprendre/}).count(),0);
   await m.goto(base+'parcours.html?date=2026-12-03');
   assert.equal(await m.getByRole('heading',{name:/Erreurs à reprendre/}).count(),1);
   await m.getByRole('link',{name:'Réviser mes erreurs',exact:true}).click();
   assert.equal(await actif(m).getAttribute('data-k'),premier.plan[0].q.k);
   await repondre(m,true);
   await m.getByRole('button',{name:'Continuer',exact:true}).click();
   assert.match(await m.locator('.pratique-bilan h2').innerText(),/Erreurs reprises/);
   assert.equal(await m.evaluate(k=>IT_JEUX.etat.lire().erreursCours[k],premier.plan[0].q.k),undefined);
  } finally {
   await mobile.close();
   await p.evaluate(()=>localStorage.removeItem('it.pratique'));
  }
 });
 await test(mode+' semaine 2 : rédiger puis réviser un même brouillon',async()=>{
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,colorScheme:'dark',reducedMotion:'reduce'});
  try {
   const m=await mobile.newPage();
   const clavier=async lien=>{await lien.focus();await m.keyboard.press('Enter');};
   await m.goto(base+'stage/plan-etude.html#semaine-2');
   await clavier(m.locator('#semaine-2').getByRole('link'));
   await m.waitForURL(/#ticket-a-relire$/);
   const atelier=m.getByRole('region',{name:'Semaine 2 : un ticket à faire relire'});
   assert.ok(await atelier.getByRole('heading').isVisible());
   assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
   for (const nom of ['Jouer l’appel fictif','Retrouver mon brouillon']) {
    const cadre=await atelier.getByRole('link',{name:nom}).boundingBox();
    assert.ok(cadre.height>=44 && cadre.width>=44);
   }
   await clavier(atelier.getByRole('link',{name:'Jouer l’appel fictif'}));
   await m.waitForURL(/cas=impression#dossier$/);
   const dossier=m.locator('[data-permanence-cas]');
   await dossier.getByRole('heading',{name:'Imprimante partagée'}).waitFor();
   await dossier.locator('input[value="0"]').check();
   await dossier.getByRole('button',{name:'Poser la question'}).click();
   await dossier.locator('input[value="0"]').check();
   await dossier.getByRole('button',{name:'Terminer le dossier'}).click();
   const note=m.getByRole('textbox',{name:'Note interne'});
   const avant='Autre imprimante disponible. Vérifier le résultat.';
   const apres='Une page test est blanche. Vérifier si une autre imprimante est disponible.';
   await note.fill(avant);
   await dossier.getByText('Relire mon ticket avant le corrigé',{exact:true}).click();
   assert.match(await dossier.locator('details[open]').innerText(),/prochaine action/);
   await m.goBack();
   await clavier(atelier.getByRole('link',{name:'Retrouver mon brouillon'}));
   await m.waitForURL(/suivi.html#brouillons-tickets$/);
   const liste=m.locator('[data-suivi-tickets]');
   await clavier(liste.getByRole('link',{name:'Imprimante partagée'}));
   await m.waitForURL(/cas=impression.*#permanence-ticket-section$/);
   assert.equal(await note.inputValue(),avant);
   await note.fill(apres);
   await clavier(dossier.getByRole('button',{name:'Rejouer avec un fait différent'}));
   assert.ok(await dossier.locator('#permanence-variante-titre').evaluate(e=>e===document.activeElement));
   assert.equal(await note.inputValue(),apres);
   await m.reload();
   assert.equal(await note.inputValue(),apres);
  } finally { await mobile.close(); }
 });
 await test(mode+' permanence simulée : reprise, retour et dossier suivant',async()=>{
  await p.goto(base+'stage/permanence.html?cas=reseau#dossier');
  const dossier=p.locator('[data-permanence-cas]');
  assert.equal(await p.locator('.permanence-file a').count(),18);
  assert.equal(await dossier.getByRole('heading',{name:'Site inaccessible'}).count(),1);
  await dossier.locator('input[value="2"]').check();
  await dossier.getByRole('button',{name:'Poser la question'}).click();
  assert.match(await dossier.locator('.permanence-reponse').innerText(),/adresse introuvable/i);
  await p.reload();
  assert.equal(await dossier.getByRole('heading',{name:'Réponse de l’appelant'}).count(),1);
  await dossier.locator('input[value="0"]').check();
  await dossier.getByRole('button',{name:'Terminer le dossier'}).click();
  assert.match(await dossier.locator('.permanence-score').innerText(),/^1 \/ 2/);
  assert.match(await p.locator('[data-permanence-bilan]').innerText(),/1 dossier traité sur 18/);
  assert.equal(await dossier.locator('details[open]').count(),0);
  await dossier.getByText('Comparer ma réponse et ma transmission',{exact:true}).click();
  assert.equal(await dossier.getByRole('link',{name:'La méthode de diagnostic réseau'}).getAttribute('href'),'j5.html#methode');
  await p.reload();
  assert.match(await dossier.locator('.permanence-score').innerText(),/^1 \/ 2/);
  await dossier.getByRole('link',{name:'Dossier suivant'}).click();
  assert.match(await p.locator('#permanence-titre').innerText(),/Imprimante/);
  await p.locator('.permanence-file').getByRole('link',{name:/Site inaccessible/}).click();
  await dossier.getByRole('button',{name:'Reprendre le cas d’origine à zéro'}).click();
  assert.equal(await dossier.getByRole('button',{name:'Poser la question'}).count(),1);
  assert.match(await p.locator('[data-permanence-bilan]').innerText(),/0 dossiers traités sur 18/);
 });
 await test(mode+' permanence à 390 px : dossier inédit et transmission',async()=>{
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,colorScheme:'dark',reducedMotion:'reduce'});
  try {
   const m=await mobile.newPage();
   await m.goto(base+'stage/plan-etude.html#essentiel-samedi');
   await m.locator('#essentiel-samedi').getByRole('link',{name:'joue l’appel MyUMONS'}).click();
   const dossier=m.locator('[data-permanence-cas]');
   await dossier.getByRole('heading',{name:'Portail et webmail refusés'}).waitFor();
   const tirage=m.getByRole('link',{name:'Tirer un appel non commencé'});
   assert.doesNotMatch(await tirage.getAttribute('href'),/cas=portail-etudiant/);
   await dossier.locator('input[value="0"]').check();
   await dossier.getByRole('button',{name:'Poser la question'}).click();
   assert.match(await dossier.locator('.permanence-reponse').innerText(),/webmail aussi/);
   await m.reload();
   await dossier.locator('input[value="1"]').check();
   await dossier.getByRole('button',{name:'Terminer le dossier'}).click();
   assert.match(await dossier.locator('.permanence-score').innerText(),/^2 \/ 2/);
   assert.equal(await dossier.getByText('Exemple de transmission', {exact:false}).isVisible(),false);
   await dossier.getByText('Comparer ma réponse et ma transmission',{exact:true}).focus();
   await m.keyboard.press('Enter');
   assert.match(await dossier.locator('details[open]').innerText(),/hypothèse en certitude/);
   const liens=await m.evaluate(()=>IT_PERMANENCE.map(c=>c.cours));
   for (const lien of new Set(liens)) {
    await m.goto(base+'stage/'+lien);
    assert.ok(await m.evaluate(()=>!!document.getElementById(location.hash.slice(1))),lien);
   }
   await m.goto(base+'stage/permanence.html?cas=portail-etudiant#dossier');
   assert.match(await dossier.locator('.permanence-score').innerText(),/^2 \/ 2/);
   assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
   await tirage.click();
   assert.doesNotMatch(m.url(),/cas=portail-etudiant/);
   await dossier.getByRole('button',{name:'Poser la question'}).waitFor();
  } finally { await mobile.close(); }
 });
 await test(mode+' Jouer : écrire le ticket et transférer le brouillon',async()=>{
  const pc=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,colorScheme:'dark',reducedMotion:'reduce'});
  try {
   const ticket=await pc.newPage();
   await ticket.goto(base+'parcours.html#unite-telephone');
   await ticket.getByRole('link',{name:'Permanence : accès au portail étudiant'}).click();
   const cas=ticket.locator('[data-permanence-cas]');
   await cas.locator('input[value="1"]').check();
   await cas.getByRole('button',{name:'Poser la question'}).click();
   await cas.locator('input[value="1"]').check();
   await cas.getByRole('button',{name:'Terminer le dossier'}).click();
   await cas.getByRole('textbox',{name:'Résumé du ticket'}).fill('Portail étudiant inaccessible');
   await cas.getByRole('textbox',{name:'Note interne'}).fill('Périmètre à confirmer. Vérifier le message exact.');
   await cas.getByRole('textbox',{name:'Message à l’appelant'}).fill('Je vérifie le canal officiel pour retrouver ton horaire.');
   assert.match(await cas.locator('[role=status]').innerText(),/Brouillon enregistré/);
   await ticket.reload();
   assert.match(await cas.getByRole('textbox',{name:'Note interne'}).inputValue(),/Périmètre à confirmer/);
   const boutonCorrige=cas.getByText('Comparer ma réponse et ma transmission',{exact:true});
   assert.equal(await cas.getByText(/Ce que cette question aurait révélé/).isVisible(),false);
   await boutonCorrige.click();
   assert.match(await cas.getByText(/Ce que cette question aurait révélé/).innerText(),/webmail aussi/);
   const variante=cas.locator('.permanence-variante');
   assert.match(await variante.innerText(),/navigation privée/);
   assert.equal(await variante.getByText(/Réduis le périmètre/).isVisible(),false);
   await variante.getByText('Voir le raisonnement de la variante',{exact:true}).focus();
   await ticket.keyboard.press('Enter');
   assert.equal(await variante.getByText(/Réduis le périmètre/).isVisible(),true);
   await ticket.goto(base+'suivi.html');
   await ticket.evaluate(()=>{
    localStorage.setItem('it.permanence-note.impression', JSON.stringify({interne:'Note fictive ancienne'}));
    localStorage.setItem('it.permanence-note.compte', JSON.stringify({titre:'   '}));
   });
   await ticket.reload();
   assert.deepEqual(await ticket.locator('[data-suivi-tickets] a').allTextContents(),['Portail et webmail refusés','Imprimante partagée']);
   assert.match(await ticket.locator('[data-suivi-tickets] li').nth(1).innerText(),/Décisions à rejouer/);
   assert.match(await ticket.locator('[data-suivi-tickets] li').nth(1).locator('a').getAttribute('href'),/#dossier$/);
   assert.doesNotMatch(await ticket.locator('[data-suivi-tickets]').innerText(),/Note fictive ancienne/);
   const [dl]=await Promise.all([ticket.waitForEvent('download'),ticket.getByRole('button',{name:'Exporter ma progression'}).click()]);
   const m=await mobile.newPage();
   await m.goto(base+'suivi.html');
   const suiviTickets=m.locator('[data-suivi-tickets]');
   assert.match(await suiviTickets.innerText(),/Aucun brouillon enregistré/);
   await m.locator('[data-transfert] input[type=file]').setInputFiles(await dl.path());
   await Promise.all([m.waitForEvent('load'),m.getByRole('button',{name:'Importer ce fichier',exact:true}).click()]);
   assert.match(await suiviTickets.innerText(),/3 \/ 3 champs rédigés/);
   await suiviTickets.getByRole('link',{name:'Portail et webmail refusés'}).click();
   assert.ok(m.url().endsWith('&depuis=telephone#permanence-ticket-section'));
   assert.match(await m.getByRole('textbox',{name:'Message à l’appelant'}).inputValue(),/canal officiel/);
   const bilan=m.locator('[data-permanence-bilan]');
   assert.match(await bilan.innerText(),/1 dossier traité/);
   const reprise=()=>m.evaluate(()=>[
    localStorage.getItem('it.permanence.portail-etudiant'),
    localStorage.getItem('it.permanence-note.portail-etudiant')
   ]);
   const avant=await reprise();
   assert.ok(avant[0] && avant[1]);
   const score=await m.locator('.permanence-score').innerText();
   const raccourci=m.getByRole('button',{name:'Rejouer avec un fait différent'});
   const boite=await raccourci.boundingBox();
   assert.ok(boite.height >= 44 && boite.width >= 44);
   await raccourci.focus();
   await m.keyboard.press('Enter');
   const titreVariante=m.locator('#permanence-variante-titre');
   assert.ok(await titreVariante.evaluate(e=>e===document.activeElement && e.getBoundingClientRect().top>=0 && e.getBoundingClientRect().bottom<=innerHeight));
   assert.equal(await m.locator('[data-permanence-cas] details[open]').count(),0);
   assert.equal(await m.locator('.permanence-score').innerText(),score);
   assert.match(await bilan.innerText(),/1 dossier traité/);
   assert.deepEqual(await reprise(),avant);
   const reprendre=m.getByRole('button',{name:'Reprendre le cas d’origine à zéro'});
   assert.match(await reprendre.evaluate(e=>document.getElementById(e.getAttribute('aria-describedby')).textContent),/sans effacer le brouillon enregistré/);
   await reprendre.click();
   assert.match(await bilan.innerText(),/0 dossiers traités/);
   assert.deepEqual(await reprise(),[null,avant[1]]);
   const casMobile=m.locator('[data-permanence-cas]');
   await casMobile.locator('input[value="1"]').check();
   await casMobile.getByRole('button',{name:'Poser la question'}).click();
   await casMobile.locator('input[value="1"]').check();
   await casMobile.getByRole('button',{name:'Terminer le dossier'}).click();
   assert.match(await m.getByRole('textbox',{name:'Message à l’appelant'}).inputValue(),/canal officiel/);
   assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
   await m.getByRole('link',{name:'Retour à Jouer'}).click();
   assert.ok(m.url().endsWith('parcours.html#unite-telephone'));
  } finally { await mobile.close(); await pc.close(); }
 });
 await test(mode+' permanence : reprendre, filtrer, demander un indice et relire le ticket',async()=>{
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,colorScheme:'dark',reducedMotion:'reduce'});
  try {
   const m=await mobile.newPage();
   await m.goto(base+'stage/permanence.html?cas=portail-etudiant#dossier');
   const cas=m.locator('[data-permanence-cas]'), filtre=m.getByLabel('Afficher les appels');
   const premier=cas.getByText('Un indice pour choisir ma question',{exact:true});
   assert.equal(await cas.locator('details[open]').count(),0);
   await premier.focus(); await m.keyboard.press('Enter');
   assert.equal(await cas.locator('details[open]').count(),1);
   await cas.locator('input[value="1"]').check();
   await cas.getByRole('button',{name:'Poser la question'}).click();
   const aide=cas.getByText('Un indice pour décider de la suite',{exact:true});
   assert.equal(await aide.count(),1);
   await filtre.selectOption('encours');
   assert.equal(await m.locator('[data-permanence-file] a:visible').count(),1);
   assert.match(await m.locator('[data-permanence-visibles]').innerText(),/1 appel affiché/);
   await m.goto(base+'stage/permanence.html');
   await m.getByRole('link',{name:/Reprendre l’appel en cours/}).click();
   assert.equal(await aide.count(),1);
   await cas.locator('input[value="1"]').check();
   await cas.getByRole('button',{name:'Terminer le dossier'}).click();
   assert.match(await cas.innerText(),/Première question : à revoir · Suite proposée : pertinente/);
   const auto=cas.getByText('Relire mon ticket avant le corrigé',{exact:true});
   await auto.click();
   assert.match(await cas.locator('details[open]').innerText(),/responsable sont clairs/);
   await filtre.selectOption('encours');
   assert.match(await m.locator('[data-permanence-visibles]').innerText(),/Aucun appel/);
   await filtre.selectOption('termine');
   assert.equal(await m.locator('[data-permanence-file] a:visible').count(),1);
  } finally { await mobile.close(); }
 });
 await test(mode+' recherche : les exercices et les indices de situation sont trouvables',async()=>{
  await p.goto(base+'index.html');
  await p.locator('[data-recherche]').click();
  await p.locator('#rech-q').fill('navigation privée');
  const groupe=p.getByRole('group',{name:'Exercices'});
  assert.match(await groupe.innerText(),/Portail et webmail refusés/);
  await groupe.locator('a').filter({hasText:'Portail et webmail refusés'}).click();
  assert.ok(p.url().includes('cas=portail-etudiant#dossier'));
 });
 await test(mode+' prépa et Jouer : carnet, exercices filtrés et liste compacte',async()=>{
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,colorScheme:'dark',reducedMotion:'reduce'});
  try {
   const m=await mobile.newPage();
   await m.goto(base+'stage/index.html');
   await m.getByRole('link',{name:/carnet de terrain/i}).first().click();
   assert.ok(m.url().includes('fiche-terrain.html'));
   assert.equal(await m.locator('main h2').count(),5);
   assert.equal(await m.locator('main details.correction[open]').count(),0);
   await m.getByText('Voir une chronologie exploitable',{exact:true}).focus();
   await m.keyboard.press('Enter');
   assert.match(await m.locator('main details.correction[open]').innerText(),/contournement, pas une remise en service/);
   await m.goto(base+'parcours.html');
   await m.getByText('Afficher les unités par nom',{exact:true}).click();
   await m.locator('details[open]').getByRole('link',{name:/téléphone et l’utilisateur/i}).click();
   assert.ok(m.url().endsWith('#unite-telephone'));
   const telephone=m.locator('#unite-telephone');
   await telephone.getByText('Voir les étapes en liste compacte',{exact:true}).click();
   assert.match(await telephone.locator('details[open]').innerText(),/Verrouillée/);
   await m.getByText(/^Trouver une épreuve pratique/).click();
   await m.getByLabel('Type d’épreuve').selectOption('appels');
   const catalogue=m.locator('details').filter({has:m.getByLabel('Type d’épreuve')});
   assert.equal(await catalogue.getByRole('link',{name:/Permanence : accès au portail étudiant/}).count(),1);
   assert.equal(await catalogue.getByRole('link',{name:/Atelier/}).count(),0);
   assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
  } finally { await mobile.close(); }
 });
 await test(mode+' suivi : phases de stage et minuit à Bruxelles',async()=>{
  for(const width of [390,1280]){
   const contexte=await browser.newContext({viewport:{width,height:844},timezoneId:'America/New_York'});
   try {
    const m=await contexte.newPage();
    const action=m.locator('[data-suivi-action]');
    const prepa=m.locator('[data-suivi-courte-suite]');
    for(const [date,href] of [
     ['2026-12-03','stage/plan-etude.html#trente-minutes'],
     ['2026-12-06','stage/plan-etude.html#essentiel-dimanche'],
     ['2026-12-07','stage/j10.html#checklist'],
     ['2026-12-08','stage/plan-etude.html#semaine-1'],
     ['2026-12-14','stage/plan-etude.html#semaine-2'],
     ['2026-12-19','stage/revision.html'],
     ['2027-01-03','stage/revision.html'],
     ['2027-01-04','stage/plan-etude.html#semaine-3'],
     ['2027-02-05','stage/plan-etude.html#semaine-7'],
     ['2027-02-06','stage/plan-etude.html#semaine-7']
    ]){
     await m.goto(base+'suivi.html?date='+date);
     assert.equal(await action.getAttribute('href'),href,date);
     if(date>'2026-12-06')assert.equal(await prepa.getAttribute('href'),'stage/plan-etude.html#trente-minutes');
     assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),date);
    }
    assert.equal(await action.textContent(),'Faire le bilan du stage');
    await m.clock.setFixedTime(new Date('2027-01-03T22:59:59Z'));
    await m.goto(base+'suivi.html');
    assert.equal(await action.getAttribute('href'),'stage/revision.html');
    await m.clock.setFixedTime(new Date('2027-01-03T23:00:00Z'));
    await m.reload();
    assert.equal(await action.getAttribute('href'),'stage/plan-etude.html#semaine-3');
   } finally { await contexte.close(); }
  }
 });
 await test(mode+' suivi : recommandation, filtres et quiz directs',async()=>{
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,colorScheme:'dark',reducedMotion:'reduce'});
  try {
   const m=await mobile.newPage();
   await m.goto(base+'suivi.html?date=2026-12-05');
   assert.match(await m.locator('[data-suivi-action]').innerText(),/prochaine séance courte/);
   await m.evaluate(()=>{
    localStorage.setItem('it.done.weekend-vendredi','1');
    localStorage.setItem('it.done.stage-j1','1');
    localStorage.setItem('it.quiz.stage-j1','8 / 8');
    localStorage.setItem('it.permanence.reseau','{"question":2,"action":2}');
    localStorage.setItem('it.permanence-note.reseau','{"titre":"Un portail ne répond pas"}');
   });
   await m.reload();
   assert.match(await m.locator('[data-suivi-action]').innerText(),/Compléter mon ticket/);
   assert.match(await m.locator('[data-suivi-courte-suite]').getAttribute('href'),/#essentiel-samedi$/);
   await m.getByLabel('Filtrer les brouillons').selectOption('complets');
   assert.match(await m.locator('[data-suivi-tickets]').innerText(),/Aucun brouillon pour ce filtre/);
   await m.getByLabel('Filtrer les jours').selectOption('termines');
   assert.equal(await m.locator('[data-suivi-jours] li').count(),1);
   await m.getByRole('link',{name:/Rejouer le quiz de J1/}).click();
   assert.ok(m.url().endsWith('stage/j1.html#quiz'));
  } finally { await mobile.close(); }
 });
 await test(mode+' dossiers pratiques : rédiger, corriger et reprendre sur téléphone',async()=>{
  await p.goto(base+'parcours.html');
  await p.getByRole('link',{name:'Rédiger un ticket sur pièces'}).click();
  assert.equal(await p.locator('.dossiers-stage .permanence-file a').count(),10);
  await p.getByRole('link',{name:/une rangée isolée/}).click();
  const reseau=p.locator('section[aria-labelledby="reseau"]');
  const brouillon=reseau.getByRole('textbox',{name:/Ma réponse/});
  const reponse='Deux postes filaires sans passerelle. Comparer les relevés après un essai de câble.';
  assert.equal(await reseau.locator('details[open]').count(),0);
  await brouillon.fill(reponse);
  assert.equal(await reseau.getByRole('status').innerText(),'Brouillon enregistré.');
  await reseau.getByText('Indice pour démarrer',{exact:true}).focus();
  await p.keyboard.press('Enter');
  assert.equal(await reseau.locator('details.plus-tard[open]').count(),1);
  assert.equal(await reseau.locator('details.correction[open]').count(),0);
  await reseau.locator('details.correction summary').click();
  assert.match(await reseau.locator('details.correction').innerText(),/Note interne/);
  await p.reload();
  assert.equal(await brouillon.inputValue(),reponse);
  assert.equal(await reseau.locator('details[open]').count(),0);
  assert.equal(await p.locator('[data-brouillon="outlook"] textarea').inputValue(),'');

  await p.evaluate(()=>IT.store.set('dossiers.outlook','   '));
  await p.goto(base+'suivi.html');
  const telechargement=p.waitForEvent('download');
  await p.locator('[data-transfert]').getByRole('button',{name:'Exporter ma progression'}).click();
  const contenu=await readFile(await (await telechargement).path());
  const mobile=await browser.newContext({viewport:{width:390,height:844},colorScheme:'dark'});
  try {
   const m=await mobile.newPage();
   await m.goto(base+'suivi.html#changer-appareil');
   const transfert=m.locator('[data-transfert]');
   await transfert.locator('input[type=file]').setInputFiles({name:'progression-it.json',mimeType:'application/json',buffer:contenu});
   await Promise.all([m.waitForEvent('load'),transfert.getByRole('button',{name:'Importer ce fichier'}).click()]);
   const repris=m.locator('[data-suivi-dossiers]');
   assert.deepEqual(await repris.getByRole('link').allTextContents(),['Réseau · une rangée de postes est isolée']);
   assert.ok(!(await repris.innerText()).includes(reponse));
   await repris.getByRole('link').click();
   await m.waitForURL(base+'stage/dossiers.html#reseau');
   assert.equal(await m.locator('[data-brouillon="reseau"] textarea').inputValue(),reponse);
   assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth),390);
  } finally {
   await mobile.close();
   await p.evaluate(()=>{IT.store.del('dossiers.reseau');IT.store.del('dossiers.outlook');});
  }
 });
 await test(mode+' atelier de relève : trois priorités, brouillons et mobile',async()=>{
  const tel=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,colorScheme:'dark',reducedMotion:'reduce'});
  try {
   const m=await tel.newPage();
   await m.goto(base+'stage/dossiers.html#releve');
   await m.getByRole('link',{name:'Jouer les trois simulations de relève'}).click();
   assert.equal(await m.locator('[data-releve]').count(),3);
   for(const [id,bon] of [['ouverture',1],['signalement',2],['retour',0]]){
    const s=m.locator('section[aria-labelledby="'+id+'"]');
    const f=s.locator('form');
    const b=f.getByRole('button',{name:'Vérifier ma priorité'});
    const radios=f.getByRole('radio');
    const note=f.getByRole('textbox').first();
    await b.click();
    assert.match(await f.locator('[data-verdict]').textContent(),/Choisis le dossier/);
    assert.ok(await radios.first().evaluate(e=>e===document.activeElement));
    await radios.nth((bon+1)%3).check();
    await b.click();
    assert.match(await f.locator('[data-verdict]').textContent(),/Reconsidère/);
    await radios.nth(bon).check();
    await note.fill('Fait fictif, prochaine action et responsable : '+id);
    await b.click();
    assert.match(await f.locator('[data-verdict]').textContent(),/correspond à la priorité/);
    assert.equal(await s.locator('details[open]').count(),0);
    assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await s.locator('summary').focus();
    await m.keyboard.press('Enter');
    assert.equal(await s.locator('details[open]').count(),1);
   }
   await m.reload({waitUntil:'domcontentloaded'});
   for(const id of ['ouverture','signalement','retour']){
    assert.match(await m.locator('[data-releve="'+id+'"]').getByRole('textbox').first().inputValue(),new RegExp(id));
   }
   assert.equal(await m.locator('details.correction[open]').count(),0);
  } finally { await tel.close(); }
 });
 await test(mode+' chaque destination de la recherche',async()=>{
  await p.goto(base+'index.html');await p.locator('[data-recherche]').click();await p.waitForFunction(()=>Array.isArray(window.IT_RECHERCHE));const entries=await p.evaluate(()=>[...new Map(window.IT_RECHERCHE.map(e=>[e.u,e])).values()]);
  for(const e of entries){
   await p.goto(base+'index.html');await p.locator('[data-recherche]').click();await p.waitForFunction(()=>Array.isArray(window.IT_RECHERCHE));await p.locator('#rech-q').fill(e.t+' '+e.o);
   const pos=await p.locator('.rech-item').evaluateAll((els,u)=>els.findIndex(a=>a.getAttribute('href')===u),e.u);assert.notEqual(pos,-1,'Résultat inaccessible : '+e.t+' → '+e.u);
   await p.locator('.rech-item').nth(pos).click();await p.waitForURL(new URL(e.u,base).href);assert.ok(await p.evaluate(()=>!location.hash||!!document.getElementById(decodeURIComponent(location.hash.slice(1)))),e.u);
  }
 });
 await test(mode+' filtres des modules',async()=>{await p.goto(base+'modules/index.html');const cards=p.locator('.mod-card');const total=await cards.count();assert.ok(total>1);await p.locator('.puce').nth(1).click();assert.ok(await cards.count()<total);await p.locator('.filtre-q input').fill('termeintrouvable987');assert.equal(await cards.count(),0);await p.getByRole('button',{name:'Tout afficher'}).click();assert.equal(await cards.count(),total)});
 await test(mode+' atlas avec domaine',async()=>{await p.goto(base+'themes.html?domaine=reseau');assert.match(await p.locator('#domaine h2').innerText(),/réseau/i);assert.equal(await p.locator('.tuile[aria-pressed=true]').count(),1)});
 await test(mode+' montage guidé',async()=>{await p.goto(base+'atelier/montage.html?s=bureautique-intel');await p.getByRole('button',{name:/Commencer le montage/}).click();for(let i=0;i<18;i++){const b=p.getByRole('button',{name:'Montre-moi'});if(!(await b.count()))break;await b.click();if(await p.locator('#at-post').isVisible())await p.locator('#at-post .at-verdict').waitFor();}assert.match(await p.locator('.at-etape').innerText(),/Fin de la procédure/)});
 await test(mode+' démontage guidé et sécurité',async()=>{await p.goto(base+'atelier/montage.html?s=remplacer-ram');await p.evaluate(()=>localStorage.removeItem('it.atelier.remplacer-ram'));await p.reload();await p.getByRole('button',{name:/Commencer l.intervention/}).click();await p.getByRole('tab',{name:'Carte mère'}).click();await p.locator('.at-scene .pose[data-slot="dimm-b2"]').dispatchEvent('click');await p.getByRole('button',{name:'Retirer cette pièce'}).click();assert.match(await p.locator('.at-msg').innerText(),/Danger/);for(let i=0;i<9;i++){const b=p.getByRole('button',{name:'Montre-moi'});if(!(await b.count()))break;await b.click();if(await p.locator('#at-post').isVisible())await p.locator('#at-post .at-verdict').waitFor();}assert.match(await p.locator('.at-etape').innerText(),/Fin de la procédure/);assert.equal(await p.evaluate(()=>localStorage.getItem('it.done.atelier-c1')),'1')});
 await test(mode+' ancres de l\'atelier dans la recherche',async()=>{const ctxR={window:{}};(await import('node:vm')).runInNewContext(await readFile(path.join(root,'assets/recherche.js'),'utf8'),ctxR);const liens=(ctxR.window.IT_RECHERCHE||[]).map(e=>e.u).filter(u=>/^atelier\/(composants|missions)\.html.*#/.test(u));assert.ok(liens.length>=10);for(const u of liens){await p.goto(base+u);const id=u.split('#')[1];await p.waitForFunction(i=>!!document.getElementById(i),id,{timeout:5000}).catch(()=>{});assert.ok(await p.evaluate(i=>!!document.getElementById(i),id),'ancre absente : '+u)}});
 await test(mode+' dossier de panne résolu',async()=>{await p.goto(base+'atelier/pannes.html');const info=await p.evaluate(()=>{const id=Object.keys(window.IT_ATELIER.pannes)[0], x=window.IT_ATELIER.pannes[id];return {id,cause:x.cause,fix:x.fix,outil:x.utile[0]}});await p.goto(base+'atelier/pannes.html?p='+info.id);await p.locator('[data-outil="'+info.outil+'"]').click();await p.locator('#pn-cause').selectOption(info.cause);await p.getByRole('button',{name:'Poser ce diagnostic'}).click();await p.getByRole('button',{name:/Mettre hors tension/}).click();await p.locator('#pn-inter').selectOption(info.fix);await p.getByRole('button',{name:'Intervenir',exact:true}).click();await p.getByRole('button',{name:/Rebrancher/}).click();await p.getByRole('button',{name:'Appuyer sur le bouton marche'}).click();await p.waitForFunction(id=>localStorage.getItem('it.panne.'+id)==='1',info.id);assert.equal(await p.locator('.pn-corrige details[open]').count(),0)});
 await test(mode+' mode test du montage',async()=>{await p.goto(base+'atelier/montage.html?s=bureautique-intel&m=test');await p.getByRole('button',{name:/Commencer le test/}).click();await p.getByRole('button',{name:'Terminer le test'}).click();await p.getByRole('button',{name:'Confirmer : terminer ?'}).click();assert.ok(await p.locator('.at-rapport').isVisible());assert.equal(await p.locator('.at-rapport details[open]').count(),0)});
 await test(mode+' évaluation des montages et bilan A4',async()=>{await p.goto(base+'atelier/evaluation.html');await p.getByRole('button',{name:'Commencer',exact:true}).click();for(let i=0;i<4;i++){await p.getByRole('button',{name:/Commencer le test/}).click();await p.getByRole('button',{name:'Terminer le test'}).click();await p.getByRole('button',{name:'Confirmer : terminer ?'}).click();await p.getByRole('button',{name:i===3?'Voir le rapport final':/Scénario suivant/}).click()}assert.ok(await p.locator('.at-rap.bilan').isVisible());await p.emulateMedia({media:'print'});const pdf=await p.pdf({format:'A4',printBackground:true});assert.ok((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length>=1);await p.emulateMedia({media:'screen'})});
 await test(mode+' évaluation des pannes et bilan A4',async()=>{await p.goto(base+'atelier/pannes-eval.html');await p.getByRole('button',{name:'Commencer',exact:true}).click();for(let i=0;i<5;i++){await p.getByRole('button',{name:'Terminer le test'}).click();await p.getByRole('button',{name:'Confirmer : terminer ?'}).click();await p.getByRole('button',{name:i===4?'Voir le rapport final':/Dossier suivant/}).click()}assert.ok(await p.locator('.at-rap.bilan').isVisible());await p.emulateMedia({media:'print'});const pdf=await p.pdf({format:'A4',printBackground:true});assert.ok((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length>=1);await p.emulateMedia({media:'screen'})});
 await test(mode+' révision express et tirage ciblé',async()=>{
  await p.goto(base+'stage/revision.html');
  const fiches=p.locator('.revision-fiche');
  const quiz=p.locator('[data-quiz="stage-revision"]');
  const jours=()=>p.evaluate(()=>window.IT_QUIZZES['stage-revision'].questions.map(q=>q.jour));
  assert.equal(await fiches.count(),9);
  assert.equal(await p.locator('.revision-fiche[open]').count(),0);
  await fiches.first().locator('summary').click();
  assert.equal(await p.locator('.revision-fiche[open]').count(),1);
  assert.equal((await jours()).length,10);
  assert.equal(new Set(await jours()).size,9);
  await p.locator('#revision-sujet').selectOption('debut');
  await p.getByRole('button',{name:'Nouveau tirage'}).click();
  assert.deepEqual([...new Set(await jours())].sort(),[1,2,3]);
  assert.equal(await quiz.locator('fieldset').count(),10);
  await p.locator('#revision-sujet').selectOption('terrain');
  await p.getByRole('button',{name:'Nouveau tirage'}).click();
  assert.deepEqual([...new Set(await jours())].sort(),[7,8,9]);
  assert.equal(await quiz.locator('.quiz-tete h3').evaluate(el=>el===document.activeElement),true);
 });
 await test(mode+' entraînement aux tickets',async()=>{await p.goto(base+'stage/tickets.html');const t=await p.evaluate(()=>window.IT_TICKETS[0]);const a=p.locator('#ticket-t01');assert.equal(await p.locator('.ticket-cas').count(),12);await a.getByRole('button',{name:'Valider'}).click();assert.match(await a.locator('.tk-msg').innerText(),/Réponds/);for(const k of ['type','impact','urgence','action'])await a.locator(`input[name="T01-${k}"][value="${t[k]}"]`).check();assert.match(await a.locator('.tk-prio').innerText(),/P4/);await a.getByRole('button',{name:'Valider'}).click();assert.equal(await a.locator('.tk-faux').count(),0);assert.equal(await a.locator('details.correction[open]').count(),0);assert.equal(JSON.parse(await p.evaluate(()=>localStorage.getItem('it.tickets'))).T01.justes,4)});
 await test(mode+' transfert du PC vers le mobile et ancien format',async()=>{
  await p.goto(base+'suivi.html');
  await p.evaluate(()=>{
   localStorage.setItem('it.done.stage-j2','1');
   localStorage.setItem('it.quiz.stage-j2','7 / 8');
   localStorage.setItem('it.reprise',JSON.stringify({jour:3,url:'stage/j3.html#rediger',titre:'Bien rédiger un ticket'}));
   localStorage.setItem('autre.cle','x');
  });
  const [dl]=await Promise.all([p.waitForEvent('download'),p.getByRole('button',{name:'Exporter ma progression'}).click()]);
  const contenu=JSON.parse(await readFile(await dl.path(),'utf8'));
  assert.equal(contenu.format,'apprentissage-it');
  assert.equal(contenu.version,2);
  assert.equal(contenu.cles['it.done.stage-j2'],'1');
  assert.ok(!('autre.cle' in contenu.cles));

  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  try {
   const m=await mobile.newPage();
   await m.goto(base+'suivi.html');
   await m.evaluate(()=>{localStorage.setItem('it.done.stage-j4','1');localStorage.setItem('autre.cle','autre appareil')});
   const fichier=m.locator('[data-transfert] input[type=file]');
   await fichier.setInputFiles(await dl.path());
   await m.locator('.transfert-apercu').waitFor();
   assert.equal(await m.evaluate(()=>localStorage.getItem('it.done.stage-j2')),null);
   await m.getByRole('button',{name:'Annuler',exact:true}).click();
   assert.equal(await m.locator('.transfert-apercu').isVisible(),false);
   await fichier.setInputFiles(await dl.path());
   await Promise.all([m.waitForEvent('load'),m.getByRole('button',{name:'Importer ce fichier',exact:true}).click()]);
   assert.equal(await m.evaluate(()=>localStorage.getItem('it.done.stage-j2')),'1');
   assert.equal(await m.evaluate(()=>localStorage.getItem('it.done.stage-j4')),null);
   assert.equal(await m.evaluate(()=>localStorage.getItem('autre.cle')),'autre appareil');
   assert.equal(await m.locator('[data-suivi-reprise]').getAttribute('href'),'stage/j3.html#rediger');
   assert.match(await m.locator('[data-suivi-jours] li').nth(1).innerText(),/Quiz 7 \/ 8/);
   await fichier.setInputFiles({name:'historique.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'apprentissage-it',version:1,cles:{'it.done.stage-j5':'1'}}))});
   await Promise.all([m.waitForEvent('load'),m.getByRole('button',{name:'Importer ce fichier',exact:true}).click()]);
   assert.equal(await m.evaluate(()=>localStorage.getItem('it.done.stage-j5')),'1');
   assert.equal(await m.evaluate(()=>localStorage.getItem('it.done.stage-j2')),'1');
   await fichier.setInputFiles({name:'faux.json',mimeType:'application/json',buffer:Buffer.from('{"a":1}')});
   await m.waitForFunction(()=>/rien n'a été modifié/.test(document.querySelector('.pied-statut').textContent));
  } finally { await mobile.close(); }
 });
 await test(mode+' mémo du premier jour téléchargeable dans la check-list',async()=>{
  await p.goto(base+'stage/j10.html#checklist');
  const lien=p.getByRole('link',{name:'Télécharger le mémo du premier jour (PDF)'});
  const [fichier]=await Promise.all([p.waitForEvent('download'),lien.click()]);
  assert.equal(fichier.suggestedFilename(),'memo-premier-jour.pdf');
  assert.match((await readFile(await fichier.path())).subarray(0,8).toString('ascii'),/^%PDF-/);
 });
 await test(mode+' transfert : reprendre une relève depuis Suivi sans afficher les notes',async()=>{
  const pc=await browser.newContext({viewport:{width:1280,height:900}});
  const tel=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});
  try {
   const source=await pc.newPage(), cible=await tel.newPage();
   await source.goto(base+'stage/releve.html');
   const ouverture=source.locator('[data-releve="ouverture"]');
   await ouverture.getByRole('radio').nth(1).check();
   await ouverture.getByRole('textbox').first().fill('Transmission fictive à ne pas afficher.');
   await source.locator('[data-releve="signalement"]').getByRole('radio').nth(2).check();
   await source.evaluate(()=>{
    IT.store.set('releve.retour', JSON.stringify({priorite:'faux',lignes:['  ','','']}));
    IT.store.set('permanence-note.reseau', JSON.stringify({titre:'Témoin fictif de permanence'}));
   });
   await source.goto(base+'suivi.html');
   const [fichier]=await Promise.all([source.waitForEvent('download'),source.getByRole('button',{name:'Exporter ma progression'}).click()]);
   await cible.goto(base+'suivi.html');
   const releves=cible.locator('[data-suivi-releves]');
   assert.match(await releves.innerText(),/Aucun brouillon de relève/);
   await cible.locator('[data-transfert] input[type=file]').setInputFiles(await fichier.path());
   await Promise.all([cible.waitForEvent('load'),cible.getByRole('button',{name:'Importer ce fichier',exact:true}).click()]);
   assert.deepEqual(await releves.getByRole('link').allTextContents(),['Avant le premier cours','Deux urgences en même temps']);
   assert.match(await releves.locator('li').first().innerText(),/1 \/ 3 notes · priorité choisie/);
   assert.match(await releves.locator('li').nth(1).innerText(),/0 \/ 3 notes · priorité choisie/);
   assert.doesNotMatch(await releves.innerText(),/Transmission fictive/);
   assert.equal(await cible.locator('[data-suivi-tickets] a[href*="cas=reseau"]').count(),1);
   assert.equal(await cible.locator('[data-suivi-action]').getAttribute('href'),'stage/releve.html#ouverture');
   await releves.getByRole('link',{name:'Avant le premier cours'}).click();
   await cible.waitForURL(base+'stage/releve.html#ouverture');
   const repris=cible.locator('[data-releve="ouverture"]');
   assert.equal(await repris.getByRole('textbox').first().inputValue(),'Transmission fictive à ne pas afficher.');
   assert.equal(await repris.getByRole('radio').nth(1).isChecked(),true);
  } finally { await Promise.all([pc.close(),tel.close()]); }
 });
 await test(mode+' transfert : un import identique conserve le point de retour',async()=>{
  for(const [width,page,version] of [[390,'suivi.html',2],[1280,'index.html',1]]){
   const navigateur=await browser.newContext({viewport:{width,height:844}});
   try{
    const m=await navigateur.newPage();
    await m.goto(base+page);
    const zone=m.getByRole('button',{name:'Importer',exact:true}).locator('../..');
    const apercu=zone.locator('.transfert-apercu');
    const fichier=zone.locator('input[type=file]');
    const importer=zone.getByRole('button',{name:'Importer ce fichier',exact:true});
    const note='Réponse fictive réseau déjà présente';
    await m.evaluate(note=>{
     IT.store.set('dossiers.reseau',note);
     IT.store.set('done.stage-j4','1');
    },note);
    const lire=cle=>m.evaluate(k=>localStorage.getItem('it.'+k),cle);
    const charger=(cles,v)=>fichier.setInputFiles({name:'progression.json',mimeType:'application/json',
     buffer:Buffer.from(JSON.stringify({format:'apprentissage-it',version:v,cles}))});
    const cible={'it.done.stage-j1':'1','it.done.stage-j2':'1'};
    await charger(cible,2);
    await Promise.all([m.waitForEvent('load'),importer.click()]);
    const copie=await lire('transfert-avant');
    assert.equal(JSON.parse(copie).cles['it.dossiers.reseau'],note);
    assert.equal(await lire('dossiers.reseau'),null);
    if(version===2){
     await charger({},2);
     assert.match(await apercu.innerText(),/fichier est vide.*efface toute progression/);
     await apercu.getByRole('button',{name:'Annuler',exact:true}).click();
     await charger({'it.done.stage-j2':'1','it.done.stage-j1':'1','it.transfert-avant':'ignorée'},2);
    }else await charger({'it.done.stage-j1':'1'},1);
    await importer.click();
    assert.match(await zone.locator('.pied-statut').textContent(),/correspond déjà à la progression/);
    assert.equal(await lire('transfert-avant'),copie);
    assert.equal(await lire('done.stage-j2'),'1');
    assert.equal(await apercu.isVisible(),false);
    assert.ok(await zone.getByRole('button',{name:'Importer',exact:true}).evaluate(e=>e===document.activeElement));
    await m.goto(base+'suivi.html');
    await m.getByRole('button',{name:'Annuler le dernier import'}).click();
    await Promise.all([m.waitForEvent('load'),m.getByRole('button',{name:'Restaurer la copie locale'}).click()]);
    assert.equal(await lire('dossiers.reseau'),note);
    assert.equal(await lire('done.stage-j4'),'1');
    assert.equal(await lire('done.stage-j1'),null);
   }finally{await navigateur.close();}
  }
 });
 await test(mode+' transfert : annuler un import, copie locale et stockage refusé',async()=>{
  const mobile=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,colorScheme:'dark',reducedMotion:'reduce'});
  try {
   const m=await mobile.newPage();
   await m.goto(base+'suivi.html');
   const zone=m.locator('[data-transfert]'), apercu=zone.locator('.transfert-apercu');
   const fichier=zone.locator('input[type=file]');
   const retour=zone.getByRole('button',{name:'Annuler le dernier import',exact:true});
   const importer=zone.getByRole('button',{name:'Importer ce fichier',exact:true});
   const relire=cle=>m.evaluate(k=>localStorage.getItem(k),cle);
   const donnees=(cles,version=2)=>({name:'progression.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'apprentissage-it',version,cles}))});
   const charger=async (cles,version)=>{await fichier.setInputFiles(donnees(cles,version)); await apercu.waitFor();};
   const valider=async btn=>{await Promise.all([m.waitForEvent('load'),btn.click()]);};
   assert.equal(await retour.isVisible(),false);
   await m.evaluate(()=>{
    localStorage.setItem('it.done.stage-j4','1');
    localStorage.setItem('it.permanence.reseau','{"question":2}');
    localStorage.setItem('autre.cle','intacte');
   });
   await charger({'it.done.stage-j2':'1','it.transfert-avant':'copie étrangère'});
   assert.match(await apercu.innerText(),/historiques ne sont pas fusionnés/);
   await valider(importer);
   assert.equal(await relire('it.done.stage-j4'),null);
   assert.equal(await relire('it.done.stage-j2'),'1');
   await retour.focus();
   await m.keyboard.press('Enter');
   assert.match(await apercu.innerText(),/progrès faits depuis l’import/);
   await apercu.getByRole('button',{name:'Annuler',exact:true}).click();
   assert.equal(await relire('it.done.stage-j2'),'1');
   const [dl]=await Promise.all([m.waitForEvent('download'),zone.getByRole('button',{name:'Exporter ma progression'}).click()]);
   assert.equal(JSON.parse(await readFile(await dl.path(),'utf8')).cles['it.transfert-avant'],undefined);
   await retour.click();
   await valider(apercu.getByRole('button',{name:'Restaurer la copie locale'}));
   assert.equal(await relire('it.done.stage-j2'),null);
   assert.equal(await relire('it.done.stage-j4'),'1');
   assert.equal(await relire('it.permanence.reseau'),'{"question":2}');
   assert.equal(await relire('autre.cle'),'intacte');
   assert.equal(await retour.isVisible(),false);
   assert.ok(await m.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));

   await charger({'it.done.stage-j2':'1'},1);
   await valider(importer);
   assert.equal(await relire('it.done.stage-j4'),'1');
   assert.equal(await relire('it.done.stage-j2'),'1');
   const copie=await relire('it.transfert-avant');
   assert.ok(copie);
   await m.evaluate(()=>{
    const ecrire=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){if(k==='it.transfert-avant')throw new Error('stockage plein'); ecrire.call(this,k,v);};
   });
   await charger({'it.done.stage-j5':'1'});
   await importer.click();
   assert.match(await zone.locator('[role=status]').innerText(),/Rien n’a été importé/);
   assert.equal(await relire('it.done.stage-j4'),'1');
   assert.equal(await relire('it.done.stage-j5'),null);
   assert.equal(await relire('it.transfert-avant'),copie);
   await m.reload();
   await m.evaluate(()=>{
    const ecrire=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){if(k==='it.indisponible')throw new Error('écriture interrompue'); ecrire.call(this,k,v);};
   });
   await charger({'it.done.stage-j5':'1','it.indisponible':'x'});
   await importer.click();
   assert.match(await zone.locator('[role=status]').innerText(),/progression précédente a été restaurée/);
   assert.equal(await relire('it.done.stage-j2'),'1');
   assert.equal(await relire('it.done.stage-j4'),'1');
   assert.equal(await relire('it.done.stage-j5'),null);
   assert.equal(await relire('it.transfert-avant'),copie);
  } finally { await mobile.close(); }
 });
 for(const m of ['support-windows','reseau-base','ad-support','itil','materiel-pc','depannage-distance','m365-messagerie','imprimantes-peripheriques','sous-reseaux'])await test(mode+` impression module ${m} : fiche sur une page A4`,async()=>{await p.goto(base+`modules/${m}.html`);await p.emulateMedia({media:'print'});const pdf=await p.pdf({format:'A4',printBackground:true});const count=(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length;assert.equal(count,1);await p.emulateMedia({media:'screen'})});
 for(let i=1;i<=9;i++)await test(mode+` impression J${i} : une page A4`,async()=>{await p.goto(base+`stage/j${i}.html`);await p.emulateMedia({media:'print'});const pdf=await p.pdf({format:'A4',printBackground:true});const count=(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length;assert.equal(count,1);await p.emulateMedia({media:'screen'})});
 await test(mode+' console',async()=>assert.deepEqual(errors,[]));await ctx.close();
}
await browser.close();await new Promise(r=>server.close(r));console.log(failures+' échec(s)');if(failures)process.exitCode=1;
