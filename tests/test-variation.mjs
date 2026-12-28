import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const files=['data','classify','edital','classification-review','pdf','smart-import','catalog-data','catalog-expansion','catalog-difficulty-data','catalog-difficulty','catalog-legal-data','catalog-legal','catalog','exam-plan','study-plan','study','learning-model','quality','cloud-model','cf-rules','cf','cf-rights','series','mastery','powers','variation'];
vm.runInContext(files.map(n=>fs.readFileSync(new URL('src/'+n+'.js',root),'utf8')).join('\n')+'\n;('+verify.toString()+')()',ctx);
function verify(){
 const ids=new Set(),stems=new Set(),clean=new Set(),nameRx=new RegExp('(?<![a-zA-ZÀ-ú])('+practiceNames.join('|')+')(?![a-zA-ZÀ-ú])','g');
 function check(pack,original,cf){
  const counts=[0,0,0,0,0];
  for(const [i,q] of pack.entries()){
   if(original)assert.equal(original[i].id,q.id);
   assert(!ids.has(q.id),q.id);ids.add(q.id);
   assert(!stems.has(q.statement),q.id);stems.add(q.statement);
   const normal=q.statement.replace(nameRx,'_').replace(/\d+/g,'#').toLowerCase();
   if(cf)assert(!clean.has(normal),q.id);
   clean.add(normal);
   assert(learningValid(q),q.id);
   assert.equal(q.alternatives.length,5);
   assert.equal(new Set(q.alternatives.map(x=>x.content)).size,5,q.id);
   assert(q.explanation.startsWith('Gabarito '+q.answer),q.id);
   assert(!/undefined|\[object Object\]|NaN/.test(JSON.stringify(q)),q.id);
   if(cf)assert(pmpeCfQuestionAllowed(q),q.id+' '+q.sourceRef);
   counts[keys.indexOf(q.answer)]++;
  }
  assert(counts.every(n=>n===20));
 }
 for(const t of [0,9,10,2,3,11,4])for(let l=0;l<3;l++){
  const traces=[],bank=variedCfTrack(t,l,x=>traces.push(x));
  assert.equal(traces.length,100);
  for(const [k,q] of bank.entries()){
   const tr=traces[k],answer=q.alternatives.find(a=>a.label===q.answer).content;
   assert.equal(new Set(q.practiceFactIds).size,q.practiceFactIds.length);
   assert(pmpeTopic(q),q.id);
   if(t===11){
    assert.equal(q.number,101+k);
    assert(cfReferenceArticles(q.sourceRef).every(a=>[49,60,83,92,98,101,104].includes(+a)));
   }
   if(tr.completion){
    assert.equal(answer,tr.rows.map(x=>x.pair[1]).join(' / '));
   }else if(tr.contrast){
    const lines=q.statement.split('\n\n').slice(1,-1);
    const authors=lines.map((line,j)=>{
     const terms=tr.rows[j].pair;
     const key=tr.repair?terms[0]:terms[1];
     const prefix=line.slice(0,line.indexOf('“'+key+'”'));
     assert(line.includes('“'+key+'”'),q.id);
     return tr.names[Number(prefix.lastIndexOf(tr.names[1])>prefix.lastIndexOf(tr.names[0]))];
    });
    assert.equal(answer,authors.join(' – '),q.id);
   }else{
    const good=tr.items.map(item=>item.truth!==item.reject);
    const names=tr.names||q.alternatives.map(a=>a.content.slice(0,-1));
    const selected=names.filter((_,j)=>good[j]!==tr.inverse);
    const expected=tr.sequence?good.map(v=>v?'V':'F').join(' – '):tr.direct?selected[0]:!selected.length?'Ninguém.':selected.length===names.length?'Todos os participantes.':selected.join(', ')+'.';
    assert.equal(answer,expected,q.id);
   }
  }
  check(bank,t===11?null:cfTrack(t,l),true);
  assert.deepEqual(bank.map(q=>q.id),cfTrackIds(t,l));
  if(t!==11){
   const own=qBase({...cfTrack(t,l)[0],sourceKind:'catalog'});
   assert.equal(exerciseForOwner(own,bank[0]).statement,bank[0].statement);
   own.statement+=' edição pessoal';
   assert.equal(exerciseForOwner(own,bank[0]),own);
  }
 }
 console.log('CF',ids.size,clean.size);
 for(const t of SERIES_TOPICS)for(let l=0;l<3;l++)check(variedSeries(t.id,l),seriesBuild(t.id,l),false);
 for(const q of PMPE_CLASSIFIED_CATALOG){
  assert(!stems.has(q.statement),q.id);stems.add(q.statement);
  assert(examEligible(q),q.id);assert(learningValid(q),q.id);
  if(previousCatalog.has(q)){
   assert(q.explanation.startsWith('Gabarito '+q.answer),q.id);
   assert.equal(q.id,previousCatalog.get(q).id);
   assert(!/undefined|NaN/.test(JSON.stringify(q)),q.id);
  }
 }
 console.log('Com catálogo',stems.size);
 console.log('Total',ids.size,clean.size);
}
