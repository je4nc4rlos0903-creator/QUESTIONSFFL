import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const source=['data.js','classify.js','edital.js','classification-review.js','pdf.js','smart-import.js','catalog-data.js','catalog-expansion.js','catalog-difficulty-data.js','catalog-difficulty.js','catalog-legal-data.js','catalog-legal.js','catalog.js','ui.js'].map(x=>fs.readFileSync(root+'src/'+x,'utf8')).join('\n');
vm.runInContext(source+`
assert.equal(PMPE_TOPICS.length,60);assert.equal(PMPE_INITIAL_CATALOG.length,300);
assert.equal(PMPE_EXPANSION.length,1200);assert.equal(PMPE_CATALOG.length,6240);
assert.equal(practiceBlocks().length,60);
for(const [topicId,pairs] of practiceBlocks()){
 assert.equal(pairs.length,10,topicId);assert.equal(new Set(pairs.map(p=>p[0])).size,10,topicId);assert.equal(new Set(pairs.map(p=>p[1])).size,10,topicId);
 assert.ok(pairs.every(p=>p.length===2&&p.every(Boolean)),topicId);
 const qs=PMPE_EXPANSION.filter(q=>q.topicId===topicId);assert.equal(qs.length,20,topicId);
 for(const k of keys)assert.equal(qs.filter(q=>q.answer===k).length,4,topicId+' / '+k);
 for(const [i,[concept,description]] of pairs.entries()){
  const items=qs.filter(q=>q.subtopic===concept);assert.equal(items.length,2,topicId+' / '+concept);
  assert.equal(items[0].alternatives.find(a=>a.label===items[0].answer).content,concept);
  assert.equal(items[1].alternatives.find(a=>a.label===items[1].answer).content,description);
  assert.ok(items.every(q=>q.classificationLocks.includes('subtopic')));
 }
}
assert.equal(PMPE_TOPICS.filter(t=>PMPE_EXPANSION.some(q=>q.topicId===t.id)).length,60);
assert.equal(new Set(PMPE_CATALOG.map(q=>q.id)).size,6240);
assert.equal(new Set(PMPE_CATALOG.map(q=>q.statement)).size,6240);
for(const [group] of PMPE_GROUPS){
 const qs=PMPE_INITIAL_CATALOG.filter(q=>q.group===group);assert.equal(qs.length,50,group);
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
let plan=catalogPlan(S,PMPE_INITIAL_CATALOG);assert.equal(plan.created.length,300);
S.questions.push(...plan.created);let q=S.questions[0];q.statement='Edição pessoal';S.notes[q.id]='Anotação';plan=catalogPlan(S,PMPE_CATALOG);
assert.equal(plan.created.length,5940);assert.equal(plan.ids.length,6240);assert.equal(q.statement,'Edição pessoal');assert.equal(S.notes[q.id],'Anotação');
S.questions.push(...plan.created);assert.equal(catalogPlan(S,PMPE_CATALOG).created.length,0);
assert.equal(catalogCoverage(S.questions).reduce((n,t)=>n+t.owned,0),6240);
assert.equal(catalogCoverage().reduce((n,t)=>n+t.available,0),6240);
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
const examples=[
 ['A frase emprega uma metáfora para relacionar dois elementos.', 'Língua Portuguesa','Figuras de linguagem','Metáfora'],
 ['Que alteração do verbo haver no sentido de existir respeita a concordância verbal?', 'Língua Portuguesa','Concordância','Concordância verbal'],
 ['O que caracterizou as Ligas Camponesas na década de 1960?', 'História','Pernambuco republicano','Pernambuco na República'],
 ['Qual inferência segue do modus tollens?', 'Raciocínio Lógico','Argumentação e inferência','Validade e inferência'],
 ['O backup diferencial registra quais alterações?', 'Informática','Armazenamento e backup','Tipos de backup'],
 ['É possível copiar uma referência absoluta no Excel?', 'Informática','Office 2019 e LibreOffice 7','Excel e Calc'],
 ['O que dispõe o art. 144 sobre polícia ostensiva?', 'Direito Constitucional','Defesa do Estado e instituições democráticas','Defesa e segurança pública'],
 ['Qual o papel da Comissão Interamericana perante a Convenção Americana?', 'Direitos Humanos','Convenção Americana de Direitos Humanos','Sistema interamericano'],
 ['Quando o Conselho Tutelar deve atuar?', 'Legislação Específica','Estatuto da Criança e do Adolescente','Proteção integral'],
 ['Qual característica técnica distingue o RAID 6?', 'Informática','RAID','RAID 6']
];
for(const [statement,subject,topic,subtopic] of examples){
 const item=qBase({statement,alternatives:[]}), c=analysisCandidate(item), result=classifyQuestion(item);
 assert.equal(c?.subject,subject,statement);assert.equal(c?.topic,topic,statement);assert.equal(c?.subtopic,subtopic,statement);
 assert.equal(result.subject,subject,statement);assert.equal(result.topic,topic,statement);assert.equal(result.subtopic,subtopic,statement);
}
assert.equal(pmpeTopic({subject:'Informática',topic:'RAID'})?.id,'in04');
assert.equal(detectSection('Crase')?.topic,'Crase');
assert.equal(detectSection('História de Pernambuco')?.subject,'História');
const historySection=classifyQuestion(qBase({statement:'Qual a importância de Maurício de Nassau?',alternatives:[]}),detectSection('História de Pernambuco'));assert.equal(historySection.topic,'Domínio neerlandês e Nassau');assert.equal(historySection.subtopic,'Brasil neerlandês');
assert.equal(fileSection('07_Armazenamento e backup_100_questoes.pdf')?.topic,'Armazenamento e backup');
const historic=qBase({statement:'Qual a relevância de Maurício de Nassau no Recife?',alternatives:[]});assert.equal(analysisCandidate(historic).subject,'História');
const mixed=detectSection('DIREITOS HUMANOS E LEGISLAÇÃO EXTRAVAGANTE');assert.deepEqual(mixed.allowed,['Direitos Humanos','Legislação Específica']);
assert.equal(reviewDueAt({enabled:true,engine:REVIEW_ENGINE,lastAt:1000},1000+REVIEW_INTERVAL-1),false);
assert.equal(reviewDueAt({enabled:true,engine:REVIEW_ENGINE,lastAt:1000},1000+REVIEW_INTERVAL),true);
assert.equal(reviewDueAt({enabled:false,engine:0,lastAt:0},1000),false);
assert.ok(bankView().includes('Banco pronto'));assert.ok(bankView().includes('Analisar agora'));assert.ok(settingsPage().includes('Reanalisar automaticamente a cada 2 dias'));
console.log('PASS: 300 iniciais intactas, 1200 por assunto, 540 por nível, 20 por cada um dos 60 tópicos no banco complementar, alternativas e gabaritos estruturados, fórmulas, importação idempotente, cobertura, proteção de campos e análise de 48h.');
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
 S=initState();await catalogAdd('all');assert.equal(S.questions.length,6240);assert.equal(S.notebooks.length,1);
 await catalogAdd('all');assert.equal(S.questions.length,6240);assert.equal(S.notebooks.length,1);
 const old=S.questions;save=async()=>false;S=initState();await catalogAdd('all');assert.equal(S.questions.length,0);assert.equal(S.notebooks.length,0);
 console.log('PASS: reanálise periódica, opção automática, persistência, idempotência e falha de gravação simuladas.');
})()
`,ctx);
