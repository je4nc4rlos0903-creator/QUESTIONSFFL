import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
process.env.TZ='America/Sao_Paulo';
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,structuredClone,Date,Math,Map,Set,JSON,confirm:()=>true,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
const sources=['data.js','study-plan.js','cloud-model.js','ui.js','study.js'].map(n=>fs.readFileSync(new URL('../src/'+n,import.meta.url),'utf8')).join('\n');
vm.runInContext(sources+`
 const mk=(id,subject,topic,difficulty='Média')=>qBase({id,subject,topic,difficulty,statement:'Enunciado '+id,answer:'A',alternatives:[{label:'A',content:'Correta'},{label:'B',content:'Errada'}]});
 S.questions=[mk('a','Informática','RAID','Difícil'),mk('b','Informática','Backup'),mk('c','Português','Crase'),mk('d','Português','Crase'),mk('e','',''),mk('f','Informática','RAID'),mk('g','História','Brasil')];
 const att=(qid,correct,at)=>({id:id(),qid,correct,at});
 S.attempts=[
  att('a',false,'2026-12-21T12:00:00Z'),att('b',false,'2026-12-22T12:00:00Z'),
  att('a',false,'2026-12-23T02:00:00Z'), // still 22/12 in Recife
  att('b',true,'2026-12-23T12:00:00Z'),att('a',null,'2026-12-23T12:00:00Z'),
  att('c',false,'2026-12-23T12:00:00Z'),att('c',true,'2026-12-23T14:00:00Z'),
  att('d',null,'2026-12-23T15:00:00Z'),att('gone',false,'2026-12-23T16:00:00Z')
 ];
 S.flags={c:{doubt:true,doubtAt:'2026-12-23T15:00:00Z'},e:{doubt:true},f:{doubt:true,doubtAt:'2026-12-23T16:00:00Z'}};
 const today='2026-12-23',rows=f=>errorRows(f,S,undefined,today),ids=f=>rows(f).map(r=>r.q.id).sort(),equal=(f,expect)=>assert.deepEqual(ids(f),expect.slice().sort());
 equal({},['a','c','e','f']);equal({mode:'recovered'},['b']);equal({mode:'history'},['a','b','c']);equal({mode:'doubt'},['c','e','f']);
 assert.deepEqual(errorCounts(),{pending:4,recovered:1,repeated:1,history:3});
 equal({period:'today'},['c','f']);equal({period:'yesterday'},['a']);
 equal({period:'custom',from:'2026-12-21',to:'2026-12-21'},['a']);
 equal({period:'custom',from:'2026-12-24',to:'2026-12-21'},[]);
 equal({period:'7'},['a','c','f']);equal({mode:'history',period:'yesterday'},['a','b']);
 equal({subject:'Informática',topic:'RAID',difficulty:'Difícil',minErrors:'2'},['a']);
 equal({subject:'__missing__'},['e']);
 assert.equal(rows({period:'custom',from:'2026-12-21',to:'2026-12-21'})[0].matchWrong,1);
 assert.equal(rows({})[0].q.id,'a');
 assert.equal(rows({group:'day'}).at(-1).group,'Sem data registrada');assert.equal(new Set(rows({group:'day'}).map(r=>r.q.id)).size,4);
 assert.equal(attemptDay('2026-12-23T02:00:00Z'),'2026-12-22');
 const source=makeNotebook('Origem',['a','b','g']);equal({notebook:source.id},['a']);
 const dynamic=makeNotebook('Só erros de RAID',['a','f'],{type:'errors',errorFilters:{subject:'Informática',topic:'RAID'}});
 assert.deepEqual(notebookIds(dynamic).slice().sort(),['a','f']);equal({notebook:dynamic.id},[]);
 const fixed=makeNotebook('Lista fixa',['a','c']);
 const before=JSON.stringify(S.attempts);S.attempts.push(att('a',true,'2026-12-23T17:00:00Z'));assert.deepEqual(notebookIds(dynamic),['f']);assert.deepEqual(notebookIds(fixed),['a','c']);assert.ok(JSON.stringify(S.attempts).startsWith(before.slice(0,-1)));
 equal({mode:'recovered'},['a','b']);
 S.notebooks=S.notebooks.filter(n=>n!==source);equal({notebook:source.id},[]);
 delete S.flags.c;equal({mode:'recovered'},['a','b','c']);
 const back=JSON.stringify(S);assert.equal(validBackup({format:'studyquest-backup',version:1,state:S,pdfs:{}}),true);
 // Round-trip through existing record-level cloud model; no new schema.
 const records=sqEncode(S),remote=new Map([...records].map(([k,v])=>[k,{...v,deleted:false}]));
 const decoded=sqDecode(remote);assert.equal(JSON.stringify(decoded.notebooks.find(n=>n.id===dynamic.id).errorFilters),JSON.stringify(dynamic.errorFilters));
 assert.equal(JSON.stringify(S),back);assert.equal(decoded.flags.f.doubtAt,S.flags.f.doubtAt);
 errorFilterEpoch=0;errorFilters={mode:'history',group:'subject'};errorPage=0;
 const ui=errorsPage();assert.ok(ui.includes('Salvar caderno de erros'));assert.ok(ui.includes('Refazer filtradas'));assert.ok(ui.includes('data-error-filter="period"'));assert.ok(ui.includes('Recuperadas'));assert.ok(ui.includes('Erro(s)'.toLowerCase())||ui.includes('erro(s) no histórico'));assert.ok(notebookCard(dynamic).includes('Erros · dinâmico'));
 assert.ok(!qPreview(S.questions[0],2).includes('</div>2<div')); // Array.map index must not leak into cards.
 // Real study actions, no remote calls: a simulado only enters the ledger on delivery.
 save=()=>Promise.resolve(true);render=()=>{};go=()=>{};toast=()=>{};
 S=initState();S.questions=[mk('x','Informática','RAID')];
 startSession(['x'],'Estudo','study',0);selectAlt('B');confirmAnswer();assert.equal(errorCounts().pending,1);
 refazer();selectAlt('A');confirmAnswer();assert.equal(errorCounts().pending,0);assert.equal(errorCounts().recovered,1);
 assert.equal(S.attempts.length,2);
 startSession(['x'],'Simulado','sim',0);selectAlt('B');confirmAnswer();assert.equal(errorCounts().pending,0);assert.equal(S.attempts.length,2);
 finishSession(true);assert.equal(errorCounts().pending,1);assert.equal(S.attempts.length,3);assert.equal(errorRows({minErrors:'2'})[0].q.id,'x');
 // Large bank and ledger: one pass builds the index, no per-question history scans.
 S=initState();S.questions=Array.from({length:10000},(_,i)=>mk('q'+i,'Matéria '+i%10,'Assunto '+i%5));
 S.attempts=Array.from({length:30000},(_,i)=>att('q'+i%10000,false,'2026-12-23T17:00:00Z'));
 const st=Date.now(),many=errorRows({minErrors:'3',group:'subject'});assert.equal(many.length,10000);assert.equal(new Set(many.map(r=>r.q.id)).size,10000);assert.equal(errorCounts().pending,10000);console.log('PASS: 10 mil questões / 30 mil tentativas, '+(Date.now()-st)+' ms no ambiente de teste.');
 console.log('PASS: entrada automática em estudo/simulado, recuperação, dúvidas, fuso local, filtros combinados, dias, agrupamento, cadernos dinâmicos e fixos, histórico e nuvem simulada.');
`,ctx);
