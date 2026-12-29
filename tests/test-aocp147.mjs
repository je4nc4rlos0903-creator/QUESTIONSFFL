import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const files=['data','classify','edital','classification-review','pdf','smart-import','catalog-data','catalog-expansion','catalog-difficulty-data','catalog-difficulty','catalog-legal-data','catalog-legal','catalog','exam-plan','study-plan','study','learning-model','quality','cloud-model','cf-rules','cf','cf-rights','series','mastery','powers','variation','aocp-data','aocp'];
vm.runInContext(files.map(n=>fs.readFileSync(new URL('src/'+n+'.js',root),'utf8')).join('\n')+'\n;('+verify.toString()+')()',ctx);
function verify(){
 let dup=0;
 const stems=new Set(),ids=new Set();
 const check=q=>{
  assert(learningValid(q),q.id);assert(!ids.has(q.id),q.id);ids.add(q.id);
  if(stems.has(q.statement)){if(dup<5)console.log('duplicate',q.id);dup++}
  stems.add(q.statement);
  assert(!/undefined|NaN|\[object Object\]/.test(q.statement),q.id);
  assert.equal(q.alternatives.length,5,q.id);
  assert(q.alternatives.some(a=>a.label===q.answer));
 };
 console.log(AOCP_BANK.length,new Set(AOCP_BANK.map(q=>q.topicId)).size,Object.keys(AOCP_BOOKS).length);
 assert.equal(AOCP_BANK.length,123);
 assert.equal(new Set(AOCP_BANK.map(q=>q.topicId)).size,60);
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
 assert.equal(dup,0);
 assert.equal(ids.size,24663);
 console.log('items',ids.size,'duplicates',dup);
 const state=initState(),plan=planPmpeExam(state,{profile:'edital',difficulty:'mixed',minutes:240},learningSeed('147'));
 for(const profile of ['edital','historic']){
  const only=planPmpeExam(state,{source:'aocp',profile,difficulty:'mixed',minutes:240},learningSeed('prova'));
  assert(only.ok,JSON.stringify(only.shortages));
  assert.equal(new Set(only.questions.map(q=>q.aocpRef)).size,60);
  assert(only.questions.every(q=>q.aocpRef));
  assert(!planPmpeExam(state,{source:'aocp',profile,difficulty:'Difícil'}).ok);
 }
 assert(plan.ok);console.log('adapted in exam',plan.questions.filter(q=>q.aocpRef).length);
}
