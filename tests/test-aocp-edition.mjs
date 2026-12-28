import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url);
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const files=['data','classify','edital','classification-review','pdf','smart-import','catalog-data','catalog-expansion','catalog-difficulty-data','catalog-difficulty','catalog-legal-data','catalog-legal','catalog','exam-plan','study-plan','study','learning-model','quality','cloud-model','cf-rules','cf','cf-rights','series','mastery'];
import {createHash} from 'node:crypto';
const {archive,all}=vm.runInContext(files.map(n=>fs.readFileSync(new URL('src/'+n+'.js',root),'utf8')).join('\n')+`
 const all=[...PMPE_CLASSIFIED_CATALOG,...SERIES_TOPICS.flatMap(t=>[0,1,2].flatMap(l=>seriesBuild(t.id,l))),...[0,9,10,2,3,4,5,6,7,8].flatMap(t=>[0,1,2].flatMap(l=>cfTrack(t,l)))];
 for(let l=0;l<3;l++)assert.deepEqual(cfTrackIds(1,l),cfTrack(1,l).map(q=>q.id));
 ({all,archive:[0,1,2].map(l=>cfTrack(1,l))})`,ctx);
// Snapshot of easy exercises and the archived Title II from release 1.4.4.
const easy=all.filter(q=>q.difficulty==='Fácil');
assert.equal(createHash('sha256').update(JSON.stringify([archive,easy])).digest('hex'),'00389d8448407bf2183d5f055e87589c87b5eb4a7023f8653e01b638deedb027');
assert.equal(new Set(all.map(q=>q.id)).size,23940);
for(const level of ['Fácil','Média','Difícil'])assert.equal(all.filter(q=>q.difficulty===level).length,7980);
for(const q of all){
 assert.equal(q.id.includes('aocp2-'),q.difficulty!=='Fácil',q.id);
 assert.ok(!q.statement.includes('undefined')&&!q.explanation.includes('undefined'),q.id);
 const values=q.alternatives.map(a=>a.content);
 assert.equal(new Set(values).size,5,q.id);
 if(values.every(v=>/^\d+\/\d+$/.test(v)))assert.equal(new Set(values.map(v=>{const [a,b]=v.split('/');return a/b})).size,5,q.id);
}
console.log('PASS 23.940 itens, IDs da edição, alternativas, frações e integridade da edição fácil e do arquivo.');
