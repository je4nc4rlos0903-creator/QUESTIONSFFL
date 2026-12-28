import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const files=['data','classify','edital','classification-review','pdf','smart-import','catalog-data','catalog-expansion','catalog-difficulty-data','catalog-difficulty','catalog-legal-data','catalog-legal','catalog','exam-plan','study-plan','study','learning-model','quality','cloud-model','cf-rules','cf','series','mastery'];
vm.runInContext(files.map(n=>fs.readFileSync(new URL('src/'+n+'.js',root),'utf8')).join('\n')+`
const stems=new Set(),ids=new Set();
assert.equal(SERIES_TOPICS.length,54);
for(const t of SERIES_TOPICS)for(let l=0;l<3;l++){
 const bank=seriesBuild(t.id,l);
 assert.equal(bank.length,100);
 assert.equal(catalogPlan({questions:bank},bank).created.length,0);
 for(const k of keys)assert.equal(bank.filter(q=>q.answer===k).length,20);
 for(const q of bank){
  assert.ok(learningValid(q),q.id);
  assert.equal(new Set(q.alternatives.map(a=>a.content)).size,5,q.id);
  assert.equal(q.id.includes('aocp2-'),l>0);
  assert.equal(pmpeTopic(q)?.id,t.id);
  ids.add(q.id);stems.add(q.statement);
  const answer=q.alternatives.find(a=>a.label===q.answer).content;
  assert.ok(q.explanation.startsWith('Gabarito '+q.answer+' · '+answer));
  const parts=q.statement.split('\\n\\n');
  if(q.legalPack){
   const rows=catalogRows(PMPE_LEGAL_RULES.find(p=>p[0]===q.legalPack)[4]);
   const bits=parts.slice(2,-1).map(x=>{
    const body=x.slice(x.indexOf('. ')+2);
    const entry=rows.find(r=>body.startsWith(r[4]));
    const text=entry?body.slice(body.indexOf(': “',entry[4].length)+3,-1):body;
    const row=rows.find(r=>r[2]===text||r[3]===text);
    return row[2]===text;
   });
   const wanted=parts.at(-1).includes('INCORRETAS')?'Apenas '+CF_ROMAN.slice(0,bits.length).filter((_,i)=>!bits[i]).join(', ')+'.':bits.map(v=>v?'V':'F').join(' – ');
   assert.equal(answer,wanted,q.id);
  }else if(parts.length>4){
   const bits=parts.slice(2,-1).map(x=>{
    const body=x.slice(x.indexOf('. ')+2);
    const row=SERIES_PAIRS.get(t.id).find(r=>body.endsWith(' — '+r[1]));
    assert.ok(row,q.id);
    return body===row[0]+' — '+row[1];
   });
   const expected=parts.at(-1).includes('INCORRETAS')?'Apenas '+CF_ROMAN.slice(0,bits.length).filter((_,i)=>!bits[i]).join(', ')+'.':bits.map(v=>v?'V':'F').join(' – ');
   assert.equal(answer,expected,q.id);
  }else if(parts.length===4){
   const read=s=>s.split('\\n').map(x=>x.slice(x.indexOf('. ')+2));
   const a=read(parts[2]),b=read(parts[3]);
   const seq=b.map(x=>a.findIndex(y=>SERIES_PAIRS.get(t.id).some(p=>p.includes(x)&&p.includes(y)))+1);
   assert.equal(answer,seq.join(' – '),q.id);
  }else{
   const [a,b,c,d]=parts[1].match(/\\d+/g).map(Number);
   const value=t.id==='rl03'?[a+b-c,a+b-2*c,2*(a-d)-b-c][l]:[a*b,a*b*(a-1)/2,a*b+'/'+(a*b+a*(a-1)/2)][l];
   assert.equal(answer,String(value),q.id);
  }
 }
}
assert.equal(ids.size,16200);assert.equal(stems.size,16200);
const trials=Array.from({length:6},(_,i)=>({qid:i%3,level:1,correct:i>=3,at:new Date().toISOString()}));
assert.ok(masteryScore(trials).risk);
assert.equal(masteryScore(trials.map((x,i)=>({...x,qid:i,correct:true}))).level,2);
assert.equal(masteryScore(trials.map(x=>({...x,guessed:true}))).value,0);
console.log('PASS 16200 questões, 54 assuntos, gabaritos, níveis, risco e chutes.');
`,ctx);
