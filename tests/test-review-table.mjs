// Synthetic review-table regressions, then optional private batch.
// PDFJS_DIR=/path/to/pdfjs-dist node tests/test-review-table.mjs /private/legislacao/*.pdf
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {performance} from 'node:perf_hooks';
const root=fileURLToPath(new URL('../',import.meta.url)),paths=process.argv.slice(2);
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,File,URL,Map,Set,JSON,TextEncoder,setTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]},confirm:()=>true});
vm.runInContext(['data.js','classify.js','edital.js','classification-review.js','pdf.js','smart-import.js','batch-import.js','ui.js'].map(n=>fs.readFileSync(root+'src/'+n,'utf8')).join('\n')+`
globalThis.unit=()=>{
 const line=(text,page,y,x=45)=>({text,page,y,x,width:600,height:840});
 const card=(n,p,y)=>[line(n+' Treino autoral INÉDITA',p,y),line('Enunciado fictício do item '+n+'.',p,y-20),...['A','B','C','D','E'].map((a,i)=>line(a+') Opção '+a,p,y-40-i*18))];
 const sheet=[line('Gabarito e revisão',3,780),
 line('001 B A explicação resumida...',3,750,60),line('Comentário integral do item um.',3,735,120),line('Segunda linha.',3,723,120),
 line('002 C Opção C',3,680,60),line('Comentário integral do item dois.',3,665,120),
 line('003 D',3,610,60),line('Opção D',3,614,120),line('Comentário do item três.',3,596,120),
 line('Início • Questões • Folha de respostas • Gabarito 03',3,20),
 line('Resumo para revisão',4,780),line('001 E',4,700,60)];
 const input=[line('Lei Maria da Penha',1,720),...card('001',2,740),...card('002',2,490),...card('003',2,240),...sheet];
 const p=parseQuestions(input,{},'nome-alterado.pdf');
 assert.ok(p.cardWorkbook);assert.deepEqual(p.questions.map(q=>q.answer),['B','C','D']);
 assert.deepEqual(p.questions.map(q=>q.explanation),['Comentário integral do item um. Segunda linha.','Comentário integral do item dois.','Comentário do item três.']);
 assert.ok(p.questions.every(q=>q.subject==='Legislação Específica'&&q.topic==='Lei Maria da Penha'));
 assert.ok(parseQuestions(input,{subject:'Minha matéria',topic:'Meu tema'},'x.pdf').questions.every(q=>q.subject==='Minha matéria'&&q.topic==='Meu tema'));
 const separate=analyzePdfKey(sheet,p.questions);
 assert.equal(separate.key[1],'B');assert.equal(separate.key[2],'C');assert.equal(separate.key[3],'D');
 assert.equal(separate.comments[1],'Comentário integral do item um. Segunda linha.');
 const conflict=parseQuestions([...input,line('Gabarito comentado',5,780),line('001 A',5,750,60)],{},'x.pdf');
 assert.equal(conflict.questions[0].answer,null);assert.ok(conflict.questions[0].keyIssue);
 const multi=sheet.map(l=>l.text.startsWith('001 B')?{...l,text:'001 B / E'}:l);
 assert.ok(analyzePdfKey(multi,p.questions).complex.includes(1));assert.equal(analyzePdfKey(multi,p.questions).key[1],undefined);
 const compact=[line('Gabarito comentado',3,780),line('001 A 002 D 003 E',3,700,60)];
 assert.deepEqual(analyzePdfKey(compact,p.questions).key,{'1':'A','2':'D','3':'E'});
 // A split answer grid, a repeated running title, wrapped answer and separate comments.
 const tagged=input.filter(l=>l.page<3).map(l=>({...l,text:l.text.replace('001 Treino autoral INÉDITA','001 ADAPTADA • AOCP / Órgão • 2022 • Q123').replace(' Treino autoral INÉDITA',' INÉDITA')}));
 const grid=[...tagged,line('Folha de respostas',3,770),line('001 A B C D E',3,700),
  line('Gabarito rápido',4,760),line('001 B 002 C',4,730),line('003 D',4,730,420)];
 const review=[line('CADERNO / DISCIPLINA GABARITO COMENTADO',5,810),line('001 B Opção',5,720),line('B',5,705,115),line('Justificativa completa.',5,689,115),line('002 C Opção C',5,660),line('Outra justificativa.',5,646,115)];
 const combined=parseQuestions([...grid,...review]);
 assert.ok(combined.cardWorkbook);
 assert.equal(combined.questions[0].year,'2022');
 assert.equal(combined.questions[0].explanation,'Justificativa completa.');
 assert.equal(combined.questions[0]._keyPage,5);
 for(const pack of [combined,parseQuestions(grid)])assert.deepEqual(pack.questions.map(q=>q.answer),['B','C','D']);
 const changed=parseQuestions([...grid,...review.map(l=>({...l,text:l.text.replace('001 B','001 E')}))]);
 assert.ok(changed.questions[0].keyIssue&&!changed.questions[0].answer);
 assert.equal(changed.questions[1].answer,'C');
 const more=parseQuestions([...grid.slice(0,-2),line('001 B',4,720),line('002 C',5,730),line('003 D',5,700),...review.map(l=>({...l,page:6}))]);
 assert.equal(more.questions[2].answer,'D');
 const ordinary=input.map(l=>/Treino autoral/.test(l.text)?{...l,text:l.text.split(' ')[0]+'.'}:l);
 const standard=parseQuestions(ordinary,{},'x.pdf');assert.equal(standard.questions.length,3);assert.deepEqual(standard.questions.map(q=>q.answer),['B','C','D']);
 assert.equal(workbookSubjectHint([line('Estatuto do Desarmamento',1,720)],'outro.pdf').topic,'Estatuto do Desarmamento');
 assert.equal(workbookSubjectHint([line('Lei de Drogas',1,720),line('Lei de Tortura',1,650)],'x.pdf'),null);
 const low=p.questions.map(q=>({...q}));flagOcrDraft(low,{lines:sheet,ocrPages:[{page:3,confidence:70}]},true);
 assert.ok(low.every(q=>!q.answer&&q.keyIssue));
 const missingHeader=p.questions.map(q=>({...q}));flagOcrDraft(missingHeader,{lines:[],ocrPages:[{page:3,confidence:70}]},false);assert.ok(missingHeader.every(q=>!q.answer&&q.keyIssue));
};
globalThis.separate=async(pdf,questions)=>{const e=await extractPDF(pdf,()=>{},{keyMode:true});return analyzePdfKey(e.lines.filter(l=>l.page>=37),questions)};
globalThis.batch=async()=>{
 dbOK=true;render=()=>{};toast=()=>{};go=()=>{};let active=0,peak=0,saves=0,pdfs=0;
 loadPDF=async f=>{const p=await pdfjs.getDocument({data:new Uint8Array(await f.arrayBuffer()),useWasm:false,useSystemFonts:true,isEvalSupported:false}).promise;active++;peak=Math.max(peak,active);const destroy=p.destroy.bind(p);p.destroy=async()=>{active--;await destroy()};return p};
 putPdf=async()=>{pdfs++};save=async()=>{saves++;return true};
 choosePdfFiles(files);await parseSelectedPdfs({});
 assert.equal(active,0);assert.equal(peak,1);
 assert.equal(batchImport.entries.length,files.length);assert.ok(batchImport.entries.every(e=>e.status==='ready'));
 const reports=batchImport.entries.map(e=>({questions:e.draft.questions,pending:draftPendingIndices(e.draft).length}));
 assert.equal(S.questions.length,0);await publishBatch();
 assert.equal(S.notebooks.length,files.length);assert.equal(saves,files.length);assert.equal(pdfs,files.length);
 assert.equal(S.questions.length,698);assert.ok(S.questions.every(q=>q.answer));return reports;
};
`,ctx);
ctx.unit();
console.log('PASS review table: inline summaries, indented comments, old vertically centered cells, separate key, ordinary numbered questions, conflicts, multiple answers, compact key, cover titles, OCR guard.');
if(paths.length){
 assert.equal(paths.length,7);
 ctx.pdfjs=await import((process.env.PDFJS_DIR||'pdfjs-dist')+'/legacy/build/pdf.mjs');
 ctx.files=paths.map(p=>new File([fs.readFileSync(p)],p.split('/').at(-1),{type:'application/pdf'}));
 const start=performance.now(),reports=await ctx.batch();
 const subjects=['Lei de Drogas','Estatuto do Desarmamento','Lei Maria da Penha','Lei de Tortura','Estatuto da Criança e do Adolescente','Crimes hediondos','Abuso de autoridade'];
 let commentsMatched=0;
 for(let i=0;i<paths.length;i++){
  const pages=execFileSync('pdftotext',['-layout',paths[i],'-'],{encoding:'utf8'}).split('\f');
  const refs=new Map();
  // Independent Poppler extraction: number and answer have column whitespace;
  // the indented lines contain the complete printed explanation, not the title.
  for(const page of pages.filter(p=>/^\s*Gabarito e revisão\s*$/im.test(p))){
   let n=null;
   for(const line of page.split('\n')){
    const m=line.match(/^\s*(\d{3})[ \t]{2,}([A-E])[ \t]{2,}(.*)$/);
    if(m){n=+m[1];assert.ok(!refs.has(n));refs.set(n,{answer:m[2],comment:[]})}
    else if(n&&/^ {12,}\S/.test(line))refs.get(n).comment.push(line.trim());
   }
  }
  const qs=reports[i].questions;assert.equal(refs.size,100);assert.equal(qs.length,100);
  const keyPdf=await ctx.pdfjs.getDocument({data:new Uint8Array(fs.readFileSync(paths[i])),useWasm:false,useSystemFonts:true,isEvalSupported:false}).promise;
  let separate;try{separate=await ctx.separate(keyPdf,qs)}finally{await keyPdf.destroy()}
  assert.equal(Object.keys(separate.key).length,100,'Gabarito de revisão separado PDF '+(i+1));
  for(let j=0;j<100;j++){
   const q=qs[j],ref=refs.get(j+1);
   assert.equal(q.number,j+1);assert.equal(separate.key[j+1],ref.answer,'Gabarito separado');assert.equal(q.answer,ref.answer,'PDF '+(i+1)+' item '+q.number);
   assert.ok(q.statement.trim());assert.equal(q.alternatives.filter(a=>a.content.trim()).length,5);
   assert.equal(q.subject,'Legislação Específica');assert.equal(q.topic,subjects[i]);
   assert.ok(q.explanation.trim());assert.ok(q.page>=2&&q.endPage<=35);
   const tidy=s=>s.replace(/\s+/g,' ').trim();
   assert.equal(tidy(q.explanation),tidy(ref.comment.join(' ')),'Comentário: PDF '+(i+1)+' item '+q.number);commentsMatched++;
   assert.ok(!/Início.*Folha de respostas|PMPE \/ LEGISLAÇÃO EXTRAVAGANTE \/ CADERNO/.test(q.alternatives.map(a=>a.content).join(' ')));
  }
  console.log('PASS PDF '+(i+1)+': 100 questões, 500 alternativas, 100 gabaritos e comentários conferidos; '+reports[i].pending+' pendências.');
 }
 console.log('PASS lote: 700 questões, 3500 alternativas, 700 gabaritos e '+commentsMatched+' comentários; 7 cadernos (698 questões únicas) salvos no armazenamento simulado em '+((performance.now()-start)/1000).toFixed(2)+' s.');
}
