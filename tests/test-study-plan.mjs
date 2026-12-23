import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,structuredClone,Date,Math,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const sources=['data.js','study-plan.js','study.js'].map(n=>fs.readFileSync(new URL('../src/'+n,import.meta.url),'utf8')).join('\n');
vm.runInContext(sources+`
 const qs=[
  ...Array.from({length:8},(_,i)=>qBase({id:'m'+i,subject:'Matemática'})),
  ...Array.from({length:3},(_,i)=>qBase({id:'p'+i,subject:'Português'})),
  qBase({id:'d0',subject:'Direito',difficulty:'Difícil'}),qBase({id:'s0',subject:''})
 ];
 const all=qs.map(q=>q.id),before=JSON.stringify(qs);
 const plan=(opts,ids=all)=>planStudyIds(ids,qs,opts);
 assert.deepEqual(plan({count:3}),['m0','m1','m2']);
 assert.deepEqual(plan({count:6,distribution:'balanced'}),['m0','p0','d0','s0','m1','p1']);
 assert.equal(new Set(plan({count:50,distribution:'balanced'})).size,qs.length);
 assert.deepEqual(plan({count:99},['x','p1','p1','m1']),['p1','m1']);
 assert.deepEqual(plan({count:2,distribution:'balanced'},['m0','m1']),['m0','m1']);
 assert.deepEqual(plan({count:2,priority:'new',attempts:[{qid:'m0',correct:true},{qid:'m1',correct:false}]}),['m2','m3']);
 assert.deepEqual(plan({count:4,priority:'reinforce',today:'2026-12-23',reviews:{p0:{due:'2026-12-22'}},flags:{m1:{doubt:true}},attempts:[{qid:'m2',correct:false}]}),['p0','m1','m2','d0']);
 assert.deepEqual(plan({count:3,distribution:'balanced',priority:'reinforce',today:'2026-12-23',reviews:{m4:{due:'2026-12-22'}}}),['m4','p0','d0']);
 assert.equal(JSON.stringify(qs),before);
 assert.equal(new Set(plan({count:6,shuffle:true,rng:()=>0})).size,6);
 assert.notDeepEqual(plan({count:6,shuffle:true,rng:()=>0}),plan({count:6}));
 S.questions=qs;
 S.attempts=[{qid:'m0',correct:false},{qid:'m0',correct:true},{qid:'m1',correct:false},{qid:'m2',correct:null}];
 S.flags={p0:{doubt:true}};
 for(const st of ['new','correct','wrong','ungraded'])assert.deepEqual(filterQuestions({status:st}).map(q=>q.id),qs.filter(q=>status(q.id)===st).map(q=>q.id));
 assert.deepEqual(filterQuestions({status:'doubt'}).map(q=>q.id),['p0']);
 assert.deepEqual(notebookIds({type:'manual',qids:['m1','old','p0']}),['m1','p0']);
 const answers=[
  {qid:'m0',subject:'Matemática',selected:'A',correct:true},
  {qid:'m1',subject:'Matemática',selected:'B',correct:false},
  {qid:'m2',subject:'Matemática',selected:'C',correct:null},
  {qid:'m3',subject:'Matemática',selected:null,correct:null},
  {qid:'p0',selected:'A',correct:null},
  {qid:'gone',subject:'Antiga',selected:'B',correct:false},
  {qid:'s0',subject:'',selected:null,correct:null}
 ];
 const report=sessionSubjectResults(answers,qs);
 assert.deepEqual(report.find(g=>g.name==='Matemática'),{name:'Matemática',total:4,c:1,w:1,u:1,skipped:1,rate:50});
 assert.equal(report.find(g=>g.name==='Português').rate,null);
 assert.equal(report.find(g=>g.name==='Sem disciplina').skipped,1);
 assert.deepEqual(sessionWrongIds({answers},qs),['m1']);
 assert.equal(sessionSubjectReport({answers}).includes('Resultado por disciplina'),true);
 assert.equal(sessionSubjectReport({answers:[{subject:'<script>',selected:'A',correct:false}]}).includes('&lt;script&gt;'),true);
 // Large bank: selection must be unique, fit the exact count, and honor all available subjects.
 const large=Array.from({length:10000},(_,i)=>({id:'q'+i,subject:'Matéria '+i%10}));
 const balanced=planStudyIds(large.map(q=>q.id),large,{count:100,distribution:'balanced'});
 assert.equal(balanced.length,100);
 assert.equal(new Set(balanced).size,100);
 const counts=new Map();
 for(const qid of balanced){const subject=large[Number(qid.slice(1))].subject;counts.set(subject,(counts.get(subject)||0)+1)}
 assert.equal(counts.size,10);assert.ok([...counts.values()].every(c=>c===10));
 console.log('PASS: seleção original, equilíbrio, cotas insuficientes, prioridades, sem duplicação, banco de 10 mil, boletim, compatibilidade e refazer erros.');
`,ctx);
