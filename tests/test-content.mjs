import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const files=['data','classify','edital','classification-review','pdf','smart-import','catalog-data','catalog-expansion','catalog-difficulty-data','catalog-difficulty','catalog-legal-data','catalog-legal','catalog','exam-plan','study-plan','study','learning-model','quality','cloud-model','cf-rules','cf','series','mastery','content-model','content-ui'];
vm.runInContext(fs.readFileSync(new URL('assets/cf-text-v1.js',root),'utf8')+'\n'+files.map(n=>fs.readFileSync(new URL('src/'+n+'.js',root),'utf8')).join('\n')+`
const s={profile:{learning:{}},questions:[],attempts:[]},today='2026-12-27';
assert.equal(CF_TEXT.articles.length,283);
assert.deepEqual([...new Set(CF_TEXT.articles.map(a=>a[1].split(' — ')[0]))],CF_ROMAN.map(r=>'TÍTULO '+r));
assert.equal(CF_ARTS.get('5')[5].length,118);
assert.ok(CF_ARTS.get('5')[5].some(u=>u[0]==='LXXXI'));
assert.ok(CF_ARTS.has('144-A')&&CF_ARTS.has('144-B'));
assert.ok(CF_ARTS.get('165-B')[5][0][1].includes('precípuo de zelar'));
assert.equal(new Set(CONTENT_CARDS.map(c=>c.id)).size,CONTENT_CARDS.length);
assert.equal(new Set(CONTENT_CARDS.map(c=>c.group)).size,6);
for(const t of PMPE_TOPICS)assert.ok(CONTENT_CARDS.some(c=>c.topicId===t.id),t.id);
for(const c of CONTENT_CARDS){
 assert.ok(c.prompt&&c.answer,c.id);assert.ok(c.topic);
 if(c.article){assert.ok(c.detail.includes(c.answer)||cfBody(c.detail).includes(c.answer),c.id);assert.ok(!cfRevoked(c.detail));}
}
const card=CONTENT_CARDS[0],second=CONTENT_CARDS[1];
let r=contentGrade(undefined,'good',today);
assert.equal(r.due,'2026-12-28');
r=contentGrade(r,'good',r.due);assert.equal(r.due,'2027-01-04');
r=contentGrade(r,'again',today);assert.equal(r.due,'2026-12-28');assert.equal(contentGrade(r,'good',today).due,'2026-12-28');
s.profile.learning.contentCards={[card.id]:r};
assert.equal(contentStatus([card,second],s,today).newCount,1);
assert.equal(contentQueue([card,second],'today',2,s,today)[0].id,second.id);
assert.equal(contentQueue([card,second],'today',2,s,today).length,1);
assert.equal(contentQueue([card,second],'due',20,s,'2026-12-28')[0].id,card.id);
s.profile.learning.contentRead={[card.id]:today};
assert.equal(verticalProgress(s).read,1);
assert.equal(s.questions.length,0);assert.equal(s.attempts.length,0);
const cfq=cfBuild(4,1).find(q=>q.sourceRef.includes('Art. 144'));
assert.ok(contentRecentLaw(cfq));assert.ok(contentQuestionRefs(cfq).includes('144'));
console.log('TOTAL',CONTENT_CARDS.length,JSON.stringify(Object.fromEntries(PMPE_GROUPS.map(([g])=>[g,CONTENT_CARDS.filter(c=>c.group===g).length]))));
console.log('PASS texto dos 9 títulos, cobertura, ID único, revisão e leitura sem alterar questões.');
`,ctx);
