import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const source=['data.js','classify.js','edital.js','classification-review.js','pdf.js','smart-import.js','catalog-data.js','catalog.js','ui.js'].map(x=>fs.readFileSync(root+'src/'+x,'utf8')).join('\n');
vm.runInContext(source+`
assert.equal(PMPE_TOPICS.length,60);assert.equal(PMPE_CATALOG.length,300);
assert.equal(new Set(PMPE_CATALOG.map(q=>q.id)).size,300);
assert.equal(new Set(PMPE_CATALOG.map(q=>q.statement)).size,300);
for(const [group] of PMPE_GROUPS){
 const qs=PMPE_CATALOG.filter(q=>q.group===group);assert.equal(qs.length,50,group);
 for(const k of keys)assert.equal(qs.filter(q=>q.answer===k).length,10,group+' / '+k);
}
for(const q of PMPE_CATALOG){
 assert.ok(q.statement&&q.explanation&&q.topic&&q.subject,JSON.stringify(q));
 assert.equal(q.alternatives.length,5,q.id);
 assert.equal(new Set(q.alternatives.map(a=>a.content.trim())).size,5,q.id);
 assert.ok(q.alternatives.every(a=>a.content.trim()),q.id);
 assert.ok(q.alternatives.some(a=>a.label===q.answer),q.id);
 assert.equal(pmpeTopic(q)?.id,q.topicId,q.id);
 assert.equal(reviewProposal(q),null,q.id);
}
for(const rows of [CATALOG_PT,CATALOG_HI,CATALOG_RL,CATALOG_IN,CATALOG_DC,CATALOG_DH]){
 const items=catalogRows(rows);for(const row of items){assert.ok(row.length===8||row.length===9,JSON.stringify(row))}
 for(const [topicId,statement,correct] of items){const q=PMPE_CATALOG.find(q=>q.statement===statement);assert.equal(q.alternatives.find(a=>a.label===q.answer).content,correct);}
}
assert.equal(logicGenerated().length,35);
for(const row of logicGenerated()){
 const [topic,stem,correct]=row;const q=PMPE_CATALOG.find(q=>q.statement===stem);assert.equal(q.alternatives.find(a=>a.label===q.answer).content,correct);
 // Independently verify the arithmetic for each generated question.
 const nums=stem.match(/\\d+/g).map(Number);if(stem.includes('pelo menos um'))assert.equal(Number(correct),nums[1]+nums[2]-nums[3]);else if(stem.includes('mas não B'))assert.equal(Number(correct),nums[0]-nums[1]);else if(stem.includes('não usam nenhum'))assert.equal(Number(correct),nums[0]-nums[1]-nums[2]+nums[3]);else if(stem.includes('sanduíche'))assert.equal(Number(correct),nums[0]*nums[1]);else if(stem.includes('duplas'))assert.equal(Number(correct),nums[0]*(nums[0]-1)/2);else if(stem.includes('presidente e vice'))assert.equal(Number(correct),nums[0]*(nums[0]-1));else if(stem.includes('urna'))assert.equal(correct,nums[0]+'/'+(nums[0]+nums[1]));else assert.fail(stem);
}
let plan=catalogPlan(S,PMPE_CATALOG);assert.equal(plan.created.length,300);
S.questions.push(...plan.created);let q=S.questions[0];q.statement='Edição pessoal';S.notes[q.id]='Anotação';plan=catalogPlan(S,PMPE_CATALOG);
assert.equal(plan.created.length,0);assert.equal(plan.ids.length,300);assert.equal(q.statement,'Edição pessoal');assert.equal(S.notes[q.id],'Anotação');
assert.equal(catalogCoverage(S.questions).reduce((n,t)=>n+t.owned,0),300);
assert.equal(catalogCoverage().reduce((n,t)=>n+t.available,0),300);
S=initState();
const question=qBase({statement:'Segundo a Lei nº 11.340/2006, qual medida está prevista na Lei Maria da Penha?',alternatives:[{label:'A',content:'Excel'},{label:'B',content:'Medida protetiva'}],answer:'B',explanation:'Lei Maria da Penha.',number:7});
let p=reviewProposal(question);assert.ok(p,JSON.stringify(analysisCandidate(question)));
assert.equal(p.safe.subject,'Legislação Específica');assert.equal(pmpeTopic({...question,...p.changes}).id,'dh09');
const original=structuredClone(question);assert.equal(applySafeReview(question,p),true);
for(const k of ['statement','answer','alternatives','explanation','number','id'])assert.equal(JSON.stringify(question[k]),JSON.stringify(original[k]),k);
assert.ok(question.subject);assert.equal(applySafeReview(question,p),false);
const manuallyTagged=qBase({...original,subject:'Matemática',topic:'Meu assunto',classificationLocks:['subject','topic']});
p=reviewProposal(manuallyTagged);assert.ok(Object.keys(p.changes).length);assert.equal(Object.keys(p.safe).length,0);assert.equal(applySafeReview(manuallyTagged,p),false);
const cleared=qBase({...original,classificationLocks:['subject']});p=reviewProposal(cleared);assert.ok(!p?.safe.subject);assert.ok(!p||!Object.keys(p.safe).length);
const distractor=qBase({statement:'Assinale a alternativa correta.',alternatives:[{label:'A',content:'Windows Excel Word'},{label:'B',content:'Lei Maria da Penha'}]});
assert.equal(analysisCandidate(distractor),null);
const historic=qBase({statement:'Qual a relevância de Maurício de Nassau no Recife?',alternatives:[]});assert.equal(analysisCandidate(historic).subject,'História');
const mixed=detectSection('DIREITOS HUMANOS E LEGISLAÇÃO EXTRAVAGANTE');assert.deepEqual(mixed.allowed,['Direitos Humanos','Legislação Específica']);
assert.equal(reviewDueAt({enabled:true,engine:REVIEW_ENGINE,lastAt:1000},1000+REVIEW_INTERVAL-1),false);
assert.equal(reviewDueAt({enabled:true,engine:REVIEW_ENGINE,lastAt:1000},1000+REVIEW_INTERVAL),true);
assert.equal(reviewDueAt({enabled:false,engine:0,lastAt:0},1000),false);
assert.ok(bankView().includes('Banco pronto'));assert.ok(bankView().includes('Analisar agora'));assert.ok(settingsPage().includes('Reanalisar automaticamente a cada 2 dias'));
console.log('PASS: 300 questões, 50 por disciplina, 60 tópicos, alternativas e gabaritos estruturados, fórmulas, importação idempotente, cobertura, proteção de campos e análise de 48h.');
`,ctx);
await vm.runInContext(`
(async()=>{
 let cloudSession=null,cloudSwitching=false,cloudBusy=false,cloudConflict=[],cloudEpoch=0,cloudPending=false;
 // Function declarations resolve in the VM global environment.
 globalThis.cloudSession=cloudSession;globalThis.cloudSwitching=cloudSwitching;globalThis.cloudBusy=cloudBusy;globalThis.cloudConflict=cloudConflict;globalThis.cloudEpoch=cloudEpoch;globalThis.cloudPending=cloudPending;
 globalThis.sqOnline=()=>false;globalThis.sqSafeToApply=()=>true;
 render=()=>{};closeModal=()=>{};go=r=>{route=r};toast=()=>{};
 let writes=0;save=async()=>{writes++;return true};dbOK=true;S=initState();route='bank';draft=null;
 let q=qBase({statement:'Segundo a Lei Maria da Penha, identifique a forma de violência patrimonial.',alternatives:[],answer:null});
 S.questions.push(q);S.profile.classificationReview={enabled:true,autoApply:false};
 await runClassificationReview();assert.equal(q.subject,'');assert.equal(S.profile.classificationReview.scanned,1);assert.equal(writes,1);
 await runClassificationReview();assert.equal(writes,1);
 S.profile.classificationReview={enabled:true,autoApply:true,lastAt:Date.now()-REVIEW_INTERVAL,engine:REVIEW_ENGINE};
 await runClassificationReview();assert.equal(q.subject,'Legislação Específica');assert.equal(writes,2);
 S=initState();await catalogAdd('all');assert.equal(S.questions.length,300);assert.equal(S.notebooks.length,1);
 await catalogAdd('all');assert.equal(S.questions.length,300);assert.equal(S.notebooks.length,1);
 const old=S.questions;save=async()=>false;S=initState();await catalogAdd('all');assert.equal(S.questions.length,0);assert.equal(S.notebooks.length,0);
 console.log('PASS: reanálise periódica, opção automática, persistência, idempotência e falha de gravação simuladas.');
})()
`,ctx);
