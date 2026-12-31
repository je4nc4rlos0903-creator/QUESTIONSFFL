import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const files=['data','classify','edital','classification-review','pdf','smart-import','catalog-data','catalog-expansion','catalog-difficulty-data','catalog-difficulty','catalog-legal-data','catalog-legal','catalog','exam-plan','study-plan','study','learning-model','quality','cloud-model','cf-rules','cf','cf-rights','series','mastery','powers','variation','aocp-data','aocp-reviewed','language','cases','fresh','aocp'];
vm.runInContext(files.map(n=>fs.readFileSync(new URL('src/'+n+'.js',root),'utf8')).join('\n')+'\n;('+verify.toString()+')()',ctx);
function verify(){
 let dup=0;
 const stems=new Set(),ids=new Set();

 const phrases=new Map(),sets=new Map(),normalized=new Map();
 const occupations=new RegExp(readingPeople.slice().sort((a,b)=>b.length-a.length).join('|'),'g');
 const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\b(nao|nunca|jamais|sem|sempre|apenas|somente|verdadeiro|falso|correto|incorreto)\b/g,'').replace(/[^a-z0-9∧∨→¬↔]/g,'');
 const seen=(map,k,q)=>{assert(!map.has(k),[map.get(k),q.id,k.slice(0,70)].join(' / '));map.set(k,q.id)};
 let rights=0,revised=0,direct=0;
 const check=q=>{
  assert(q.aocpRef||!/Identifique as correspondências|Relacione os elementos|Associe as referências|Examine os itens em conjunto|Qual sequência resolve as associações|Que situações ou referências se associam|Considere, em conjunto,|Examine o conjunto/.test(q.statement),q.id);
  const notes=q.explanation.split('\n\n').slice(1);
  if(!q.aocpRef&&notes.length>=3&&notes.every(v=>/ — (?:Verdadeira|Falsa)\. /.test(v))){
   revised++;
   const truth=notes.map(v=>v.includes('— Verdadeira.'));
   const answer=q.alternatives.find(a=>a.label===q.answer).content;
   if(answer.startsWith('V – ')||answer.startsWith('F – '))assert.equal(answer,truth.map(x=>x?'V':'F').join(' – ')+'.',q.id);
   else{
    const neg=q.statement.endsWith('assertivas INCORRETAS.');
    assert.equal((answer.match(/\b[IV]+\b/g)||[]).join(','),labels146.slice(0,notes.length).filter((_,i)=>truth[i]!==neg).join(','),q.id);
   }
   assert.equal(new Set(q.alternatives.map(a=>a.content)).size,5,q.id);
   assert(!/\bundefined\b|\[[^\]]*\|/.test(q.statement),q.id);
  }
  if(q.practiceFactIds?.[0]?.startsWith('application-'))direct++;
  if(/^dh0[1-5]$/.test(q.topicId)&&!q.aocpRef){
   rights++;
   const prior=oldWordings.get(q);
   assert(!/correspondências|associações na ordem|Associe as referências| · /.test(q.statement),q.id);
   const opts=q.alternatives.map(x=>x.content);
   assert.equal(new Set(opts).size,5,q.id);
   assert(opts.every(x=>x&&!x.includes(' · ')),q.id);
   const correct=opts[keys.indexOf(q.answer)];
   assert(q.explanation.startsWith('Gabarito '+q.answer+' · '+correct),q.id);
   if(q.seriesTopic||q.catalogId===q.id){
    assert.equal(q.answer,prior.answer);
    const saved={...prior,sourceKind:'catalog'};
    assert.equal(exerciseForOwner(saved,q).statement,q.statement);
    const edited={...saved,statement:'Alterada'};
    assert.equal(exerciseForOwner(edited,q),edited);
   }
   const analysis=q.explanation.split('\n\n').slice(1);
   if(analysis.length>1){
    const truth=analysis.map(x=>x.includes('— Verdadeira.'));
    if(q.statement.startsWith('Considerando ')){
     assert.equal(correct,truth.map(x=>x?'V':'F').join(' – ')+'.');
    }else{
     const roman=correct.match(/\b[IV]+\b/g)||[];
     assert.equal(roman.join(','),labels146.filter((x,i)=>truth[i]).join(','),q.id);
    }
   }
  }
  const stem=q.statement.split('\n\n')[0];
  seen(normalized,clean(stem),q);
  if(q.topicId?.startsWith('pt')&&!q.aocpRef){
   for(const [,s] of stem.matchAll(/“([^”]+)”/g))seen(phrases,clean(s.toLowerCase().replace(occupations,"")),q);
   if(q.topicId==='pt10'){
    assert(!/precisa-se de atendentes|o filme que vimos/i.test(q.statement));
    const marked=stem.match(/\[(que|se)\]/ig);
    assert.equal(marked.length,EXAM_LEVELS.indexOf(q.difficulty)<0?1:EXAM_LEVELS.indexOf(q.difficulty)+1);
    assert.equal(q.alternatives.find(x=>x.label===q.answer).content.split(' · ').length,marked.length);
   }
  }
  if(q.practiceFactIds?.length>=3&&(!q.topicId?.startsWith('pt')||['pt05','pt06','pt16','pt17'].includes(q.topicId))&&!q.id.startsWith('cf88-4-extra-')&&!q.topicId?.startsWith('rl')&&!q.aocpRef){
   seen(sets,q.practiceFactIds.slice().sort().join(':'),q);
  }
  assert(learningValid(q),q.id);assert(!ids.has(q.id),q.id);ids.add(q.id);
  if(stems.has(q.statement)){console.log('duplicate',q.id,q.statement.split('\n')[0]);dup++}
  stems.add(q.statement);
  assert(!/undefined|NaN|\[object Object\]/.test(q.statement),q.id);
  assert.equal(q.alternatives.length,5,q.id);
  assert(q.alternatives.some(a=>a.label===q.answer));
 };
 console.log(AOCP_BANK.length,new Set(AOCP_BANK.map(q=>q.topicId)).size,Object.keys(AOCP_BOOKS).length);
 assert.equal(AOCP_BANK.length,193);
 assert.equal(new Set(AOCP_BANK.map(q=>q.topicId)).size,50);
 for(const q of AOCP_BANK){
  assert(!['pe11','pe16','pe19','pe37','pe40','pe53','go3','mg58'].includes(q.aocpRef));
  const orig=AOCP_CASES.find(x=>x.startsWith(q.aocpRef+' ')).split('|');
  assert.equal(orig.length,8);
  assert.equal(q.alternatives.find(x=>x.label===q.answer).content,orig[2]);
  assert(examEligible(q),q.id);
 }
 for(const q of PMPE_CATALOG)check(q);
 for(const topic of SERIES_TOPICS)for(let l=0;l<3;l++)variedSeries(topic.id,l).forEach(check);
 for(const t of [0,9,10,2,3,11,4])for(let l=0;l<3;l++){
  const bank=variedCfTrack(t,l);bank.forEach(check);
  for(const q of bank){
   assert(pmpeCfQuestionAllowed(q),q.id);
   const old=oldWordings.get(q);
   assert.equal(exerciseForOwner({...old,sourceKind:'catalog'},q).statement,q.statement);
   assert.equal(exerciseForOwner({...old,sourceKind:'catalog',statement:'privada'},q).statement,'privada');
  }
 }
 console.log('phrases',phrases.size,'unique sets',sets.size);assert.equal(dup,0);
 assert.equal(ids.size,24733);
 console.log('items',ids.size,'duplicates',dup);
 for(const t of [5,6,7,8])for(let l=0;l<3;l++)variedCfTrack(t,l).forEach(check);
 console.log({rights,revised,direct});assert.equal(direct,33);assert(revised>=19000);assert(rights>=1500);assert.equal(ids.size,25933);
 console.log('including optional CF tracks',ids.size);
 const old=priorSeries('pt10',1);
 const user=initState();
 const formerly=oldWordings.get(PMPE_CATALOG[AOCP_BANK.length+7]);
 user.questions=[...old.slice(0,4),formerly].map(q=>({...q,sourceKind:'catalog'}));
 user.questions[1].statement='Minha versão';
 user.questions[2].documentId='pdf';
 user.notebooks=[{exam:{code:'test'},qids:[old[3].id]}];
 user.attempts=[{qid:old[0].id,correct:true}];
 const before=JSON.stringify(user);
 const updated=refreshSelection(user,user.questions.map(q=>q.id));
 assert.equal(JSON.stringify(user),before);
 assert.equal(updated[0].statement,variedSeries('pt10',1)[0].statement);
 assert.equal(updated[4].statement,PMPE_CATALOG[AOCP_BANK.length+7].statement);
 for(const i of [1,2,3])assert.equal(updated[i],user.questions[i]);
 const state=initState(),plan=planPmpeExam(state,{profile:'edital',difficulty:'mixed',minutes:240},learningSeed('147'));
 for(const profile of ['edital','historic']){
  const only=planPmpeExam(state,{source:'aocp',profile,difficulty:'mixed',minutes:240},learningSeed('prova'));
  assert(only.ok,JSON.stringify(only.shortages));
  assert.equal(new Set(only.questions.map(q=>q.aocpRef)).size,60);
  assert(only.questions.every(q=>q.aocpRef&&!aocpRetired(q)));
  assert(!planPmpeExam(state,{source:'aocp',profile,difficulty:'Difícil'}).ok);
 }
 assert(plan.ok);console.log('adapted in exam',plan.questions.filter(q=>q.aocpRef).length);
}
