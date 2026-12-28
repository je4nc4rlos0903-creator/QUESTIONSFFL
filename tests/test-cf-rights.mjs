import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const files=['data','classify','edital','classification-review','pdf','smart-import','catalog-data','catalog-expansion','catalog-difficulty-data','catalog-difficulty','catalog-legal-data','catalog-legal','catalog','exam-plan','study-plan','study','learning-model','quality','cloud-model','cf-rules','cf','cf-rights'];
vm.runInContext(files.map(n=>fs.readFileSync(new URL('src/'+n+'.js',root),'utf8')).join('\n')+`
const distinct=new Set(),ids=new Set(),stems=new Set();
for(let t=9;t<=10;t++){
 const rows=FIFTH_ONLY;
 assert.equal(rows.length,25);
 const facts=new Map(),gaps=new Map();
 function register(row,scenario){
  assert.equal(row.split('|').length,4);
  const [ref,a,b,why]=row.split('|');
  const s=scenario||a+'|'+b;
  const [prefix,inside,tail]=s.split(/[\\[\\]]/);
  const [right,wrong]=inside.split('|');
  assert.ok(right&&wrong&&why&&right!==wrong);
  facts.set(prefix+right+tail,true);facts.set(prefix+wrong+tail,false);
  gaps.set(prefix+'_____'+tail,right);
 }
 rows.forEach(r=>register(r));for(const [idx,s] of [...CF_CASES[1],...CF_FIFTH_CASES])register(rows[idx],s);
 if(t===10)for(const row of RIGHTS_RULES){
  const [ref,a,b,why,c,d]=row.split('|'),base=[ref,a,b,why].join('|');
  register(base);register(base,c+'|'+d);
 }
 if(t===10)for(const [i,s] of RIGHTS_ADVANCED)register(RIGHTS_RULES[i].split('|').slice(0,4).join('|'),s);
 for(let level=0;level<3;level++){
  const pack=cfTrack(t,level);
  assert.deepEqual(cfTrackIds(t,level),pack.map(q=>q.id));
  const arts=new Set(pack.flatMap(q=>cfReferenceArticles(q.sourceRef)));
  assert.deepEqual([...arts].map(Number).sort((a,b)=>a-b),t===9?[5]:Array.from({length:11},(_,i)=>i+6));
  if(t===9){
   const old=cfBuild(1,level);
   for(const [i,q] of old.entries()){
    if(cfReferenceArticles(q.sourceRef).every(a=>a==='5'))assert.deepEqual(pack[i],q);
    else assert.notEqual(pack[i].id,q.id);
   }
  }
  assert.equal(pack.length,100);
  const state=initState();state.questions=catalogPlan(state,pack).created;
  assert.equal(state.questions.length,100);assert.equal(catalogPlan(state,pack).created.length,0);
  for(const k of keys)assert.equal(pack.filter(q=>q.answer===k).length,20);
  for(const q of pack){
   assert.ok(learningValid(q)&&q.explanation.startsWith('Gabarito '+q.answer));
   assert.ok(!q.explanation.includes('undefined'));
   assert.equal(q.alternatives.length,5);
   ids.add(q.id);distinct.add(questionFingerprint(q));stems.add(q.statement);
   assert.equal(new Set(q.alternatives.map(a=>a.content)).size,5);
   assert.ok(pmpeCfQuestionAllowed(q),q.sourceRef);
   assert.equal(pmpeTopic(q)?.id,"dc02");
   let expected;
   if(q.cfMode==='Correta'||q.cfMode==='Incorreta'){
    const matches=q.alternatives.filter(a=>facts.get(a.content)===(q.cfMode==='Correta'));assert.equal(matches.length,1);
    expected=matches[0].content;
   }else{
    const pieces=q.statement.split('\\n\\n').slice(1,-1).map(s=>s.slice(s.indexOf('. ')+2));
    if(q.cfMode==='Lacunas'){
     assert.ok(pieces.every(x=>gaps.has(x)));
     expected=pieces.map(x=>gaps.get(x)).join(' / ');
    }else{
     assert.ok(pieces.every(x=>facts.has(x)));
     const truth=pieces.map(x=>facts.get(x));
     if(q.cfMode==='V ou F')expected=truth.map(x=>x?'V':'F').join(' – ');
     else expected='Apenas '+CF_ROMAN.slice(0,truth.length).filter((_,j)=>truth[j]===(q.cfMode==='Corretas')).join(', ')+'.';
    }
   }
   assert.equal(q.alternatives.find(a=>a.label===q.answer).content,expected,q.id);
  }
 }
}
console.log('Contagem:',ids.size,distinct.size,stems.size);
assert.equal(ids.size,600);assert.equal(distinct.size,600);assert.equal(stems.size,600);
console.log('PASS CF/88: 6 séries exclusivas, 600 gabaritos reconstruídos, alternativas, unicidade, distribuição e reimportação.');
`,ctx);
