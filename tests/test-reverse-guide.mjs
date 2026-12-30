import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const files=['data','classify','edital','classification-review','pdf','smart-import','catalog-data','catalog-expansion','catalog-difficulty-data','catalog-difficulty','catalog-legal-data','catalog-legal','catalog','exam-plan','study-plan','study','learning-model','quality','cloud-model','cf-rules','cf','cf-rights','series','mastery','powers','variation','aocp-data','aocp-reviewed','language','cases','fresh','aocp','commentary','reverse-guide','reverse'];
vm.runInContext(files.map(n=>fs.readFileSync(new URL('src/'+n+'.js',root),'utf8')).join('\n')+'\n;('+verify.toString()+')()',ctx);
function verify(){
 let count=0,breakdowns=0,math=0;
 const check=q=>{
  const wrong=q.alternatives.find(a=>a.label!==q.answer).label;
  const h=reverseWalkthrough(q,wrong);
  assert(h.includes('<p><b>'),q.id);
  assert(!/undefined|NaN|\[object Object\]/.test(h),q.id);
  if(q.aocpRef)assert(h.includes(esc(reverseHints.get(q.aocpRef))),q.id);
  if(h.includes('Onde sua resposta mudou')){
   breakdowns++;
   assert(h.includes('Sua resposta'));
   assert(!reverseWalkthrough(q,q.answer).includes('Onde sua resposta mudou'));
  }
  if(['rl03','rl04'].includes(q.seriesTopic)){assert(h.includes('Passo a passo'),q.id);math++}
  count++;
 };
 for(const q of PMPE_CATALOG)check(q);
 for(const t of SERIES_TOPICS)for(let l=0;l<3;l++)variedSeries(t.id,l).forEach(check);
 for(const t of [0,9,10,2,3,11,4,5,6,7,8])for(let l=0;l<3;l++)variedCfTrack(t,l).forEach(check);
 assert.equal(count,25933);assert.equal(math,600);assert(breakdowns>20000);
 assert.equal(reverseHints.size,AOCP_BANK.length);
 const q=AOCP_BANK[0],before=JSON.stringify(q);
 for(const change of [{statement:'alterado'},{explanation:'edição'},{alternatives:q.alternatives.slice(1)}])
  assert(!reverseWalkthrough({...q,...change}).includes('Como resolver'));
 assert.equal(JSON.stringify(q),before);
 const imported={id:'private',statement:'Pergunta',answer:'B',alternatives:[{label:'A',content:'Um'},{label:'B',content:'Dois'}],explanation:'A) <img> Texto\ncontinua\nB) Outro'};
 const h=reverseWalkthrough(imported,'A');
 assert(h.includes('Sua alternativa no comentário original')&&h.includes('&lt;img&gt; Texto continua')&&!h.includes('<img>'));
 assert.equal(reverseWalkthrough({...imported,keyIssue:'conflito'}),'');
 console.log({count,breakdowns,math,adaptations:reverseHints.size});
}
