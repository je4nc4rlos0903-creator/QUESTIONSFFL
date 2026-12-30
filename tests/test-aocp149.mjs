import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const files=['data','classify','edital','classification-review','pdf','smart-import','catalog-data','catalog-expansion','catalog-difficulty-data','catalog-difficulty','catalog-legal-data','catalog-legal','catalog','exam-plan','study-plan','study','learning-model','quality','cloud-model','cf-rules','cf','cf-rights','series','mastery','powers','variation','aocp-data','aocp-reviewed','language','cases','fresh','aocp'];
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
vm.runInContext(files.map(n=>fs.readFileSync(new URL('../src/'+n+'.js',import.meta.url),'utf8')).join('\n')+'\n;('+verify.toString()+')()',ctx);
function verify(){
 const active=new Set(AOCP_BANK.map(q=>q.id));
 assert.equal(AOCP_ARCHIVE.length,250);
 assert.equal(AOCP_BANK.length,193);
 assert.equal(active.size,193);
 assert.equal(aocpActiveBooks().length,9);
 assert.equal(Object.keys(AOCP_BOOKS).length,24);
 assert.equal(AOCP_ARCHIVE.filter(aocpRetired).length,57);
 assert.equal(AOCP_ARCHIVE.slice(123).length,127);
 // Reproduce every historic answer slot without appending any new questions.
 const legacy=positionsFor('aocp147',123);
 AOCP_ARCHIVE.slice(0,123).forEach((q,i)=>{
  const correct=AOCP_CASES[i].split('|')[2];
  assert.equal(q.answer,keys[legacy[i]],q.id);
  assert.equal(q.alternatives[legacy[i]].content,correct,q.id);
 });
 for(const q of AOCP_BANK){
  assert(learningValid(q));assert(examEligible(q));assert(!aocpRetired(q));
  const status=aocpReviewFor(q.aocpRef);
  assert(['verified','annulments-checked'].includes(status.status));
  assert.equal(q.sourceUrl,aocpLink(q.aocpRef.slice(0,2),'prova'));
 }
 for(const [code,key] of Object.entries(AOCP_REVIEW.definitive)){
  for(const [n,letter] of Object.entries(key)){
   const ref=code+n;
   if(letter==='X'||AOCP_REVIEW.outdated.includes(ref))assert(aocpRetired({aocpRef:ref}),ref);
  }
 }
 for(const ref of [...AOCP_REVIEW.rejected,'un31','un63','tr1','df5','e873','gd70'])
  assert(aocpRetired({id:'sq-aocp147-'+ref}),ref);
 assert.equal(aocpReviewFor('e873').status,'outdated');
 assert.equal(aocpReviewFor('go3').status,'annulled');
 assert.equal(aocpReviewFor('un44').status,'verified');
 assert.equal(aocpReviewFor('pe48').status,'annulments-checked');
 const archived=AOCP_ARCHIVE.find(aocpRetired);
 const state=initState();
 state.questions=[{...archived,sourceKind:'catalog'}];
 state.attempts=[{qid:archived.id,correct:true,at:'2026-12-28'}];
 state.flags[archived.id]={note:'Minha anotação'};
 state.notebooks=[{id:'old',qids:[archived.id],exam:{code:'printed'}}];
 const snapshot=JSON.stringify(state);
 assert(learningExcluded(archived,state));
 assert(!examEligible(archived));
 assert(examEligible(archived,true));
 assert(!learningPool(state).some(q=>q.id===archived.id));
 assert(!examPool(state,'all').some(q=>q.q.id===archived.id));
 assert.equal(JSON.stringify(state),snapshot);
 console.log('PASS: 127 new, 193 active; 57 archived; source keys, annulment, old answer slots and untouched history.');
}
