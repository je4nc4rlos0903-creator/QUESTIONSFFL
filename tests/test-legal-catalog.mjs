import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const load=names=>names.map(n=>fs.readFileSync(new URL('src/'+n+'.js',root),'utf8')).join('\n');
const names=['data','classify','edital','classification-review','pdf','smart-import','catalog-data','catalog-expansion','catalog-difficulty-data','catalog-difficulty','catalog-legal-data','catalog-legal','catalog','exam-plan','ui'];
vm.runInContext(load(names)+`
assert.equal(PMPE_LEGAL_RULES.length,14);
assert.equal(PMPE_LEGAL_CATALOG.length,4200);
assert.equal(PMPE_CLASSIFIED_CATALOG.length,4740);
assert.equal(PMPE_CATALOG.length,6240);
const allIds=new Set(PMPE_CATALOG.map(q=>q.catalogId));
assert.equal(allIds.size,6240);
assert.equal(new Set(PMPE_CATALOG.map(q=>q.statement)).size,6240);
for(const [pack,title,topic,source,raw] of PMPE_LEGAL_RULES){
 const rows=catalogRows(raw),items=PMPE_LEGAL_CATALOG.filter(q=>q.legalPack===pack);
 assert.equal(rows.length,25,pack);assert.equal(items.length,300,pack);
 assert.equal(catalogSelection('legal:'+pack).items.length,300);
 for(const [l,level] of EXAM_LEVELS.entries()){
  const qs=items.filter(q=>q.difficulty===level);
  assert.equal(qs.length,100,pack+' '+level);
  assert.equal(catalogSelection('legal:'+pack+':'+l).items.length,100);
  assert.equal(new Set(qs.map(q=>q.legalFormat)).size,4);
  for(const k of keys)assert.equal(qs.filter(q=>q.answer===k).length,20,pack+' '+level+' '+k);
  for(const q of qs){
   assert.ok(examEligible(q),q.id);
   assert.ok(q.sourceUrl.startsWith('https://'),q.id);
   assert.ok(q.sourceRef.includes(q.legalProvision),q.id);
   assert.equal(pmpeTopic(q)?.id,q.topicId,q.id);
   assert.equal(reviewProposal(q),null,q.id);
   const index=Number(q.id.split('-').at(-1))-1,variant=Number(q.id.split('-').at(-2));
   const r=rows[index],answer=q.alternatives.find(a=>a.label===q.answer).content;
   if(l===0){assert.equal(answer,[r[2],r[3],r[1],r[1]+' — '+r[2]][variant]);}
   if(l===1){assert.equal(answer,[r[2],r[1],r[2],'Caso I: '+r[2]+' Caso II: '+rows[(index+2)%25][2]][variant]);}
   if(l===2){
    const actual=q.statement.split('\\n').slice(1,-1),indices=q.practiceFactIds.map(f=>Number(f.split('-').at(-1))-1),roman=['I','II','III','IV','V'].slice(0,actual.length);
    const truth=actual.map((line,k)=>{const row=rows[indices[k]],body=line.slice(roman[k].length+2);
     if(k<2)assert.ok(body.startsWith(row[4]),q.id);
     const content=k<2?body.slice(body.indexOf('interpretação: “')+'interpretação: “'.length,-1):body;assert.ok([row[2],row[3]].includes(content),q.id);return content===row[2]});
    const selected=roman.filter((_,k)=>variant===2?!truth[k]:truth[k]);
    const expected=variant===1||variant===3?truth.map(x=>x?'V':'F').join(' – '):selected.length===0?'Nenhuma.':selected.length===roman.length?'Todas.':'Apenas '+selected.join(', ')+'.';
    assert.equal(answer,expected,q.id);
   }
   assert.ok(q.explanation.includes(r[0]),q.id);
  }
 }
}
assert.equal(catalogSelection('legal').items.length,4200);
for(const key of ['legal:nope','legal:cf:3','legal:cf:','legal:cf:0:x'])assert.equal(catalogSelection(key).items.length,0);
assert.equal(catalogSelection('levels').items.length,540);
assert.equal(catalogSelection('expansion').items.length,1200);
const state=initState(),one=catalogSelection('legal:eca:0').items;
const first=catalogPlan(state,one);assert.equal(first.created.length,100);state.questions.push(...first.created);
state.questions[0].statement='Edição pessoal';state.notes[state.questions[0].id]='Nota pessoal';
assert.equal(catalogPlan(state,one).created.length,0);
const next=catalogPlan(state,catalogSelection('legal:eca').items);assert.equal(next.created.length,200);
assert.equal(state.questions[0].statement,'Edição pessoal');
state.questions.push(...next.created);
assert.equal(catalogPlan(state,PMPE_LEGAL_CATALOG).created.length,3900);
const config={source:'catalog',profile:'edital',difficulty:'Difícil',counts:[0,0,0,0,40,40]};
const plan=planPmpeExam(initState(),config,()=>.5);
assert.ok(plan.ok,JSON.stringify(plan.shortages));assert.equal(plan.questions.length,80);
assert.ok(plan.questions.every(q=>q.difficulty==='Difícil'));
assert.ok(plan.questions.some(q=>q.legalPack));
assert.equal(new Set(plan.questions.map(q=>q.id)).size,80);
console.log('PASS: 14 diplomas, 350 regras, 4.200 exercícios, 100 por nível/lei, 20 respostas A–E por nível, gabaritos verificados por formato, classificação bloqueada, seleção e importação sem sobrescrita, simulado de 80 questões jurídicas.');
`,ctx);
