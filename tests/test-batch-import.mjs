// Run with optional private PDFs: PDFJS_DIR=/path/to/pdfjs-dist node tests/test-batch-import.mjs /private/*.pdf
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const files=process.argv.slice(2);
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,File,URL,Map,Set,JSON,TextEncoder,setTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]},confirm:()=>true});
vm.runInContext(['data.js','classify.js','edital.js','classification-review.js','pdf.js','smart-import.js','batch-import.js','ui.js'].map(n=>fs.readFileSync(root+'src/'+n,'utf8')).join('\n')+`
 const stored=new Map();let saves=0,failAt=-1,opened=0,maxOpened=0;
 dbOK=true;putPdf=async(id,file)=>stored.set(id,file);delPdf=async id=>stored.delete(id);
 save=async()=>{saves++;return saves!==failAt};toast=()=>{};render=()=>{};go=()=>{};route='import';
 const example=(n,answer='A')=>qBase({number:n,statement:'Questão de teste '+n,alternatives:[{label:'A',content:'Opção um'},{label:'B',content:'Opção dois'}],answer,subject:'Informática',topic:'RAID'});
 const fd=(file,qs)=>({sourceKind:'pdf',file,name:file.name,questions:qs,idx:0,originalPage:1,pageCount:1,metadata:{},key:{}});
 globalThis.synthetic=async()=>{
  const a=new File(['x'],'a.pdf'),b=new File(['y'],'b.pdf'),c=new File(['z'],'falha.pdf');
  choosePdfFiles([a,b,a]);assert.equal(selectedPdfFiles.length,2);assert.match(importPage(),/id="pdf-file" multiple/);
  choosePdfFiles([c]);assert.equal(selectedPdfFiles.length,3);
  const original=parsePdfDraft;
  parsePdfDraft=async(file)=>{if(file===c)throw Error('Inválido');return fd(file,[example(file===a?1:2)])};
  await parseSelectedPdfs({});assert.equal(batchImport.entries.length,3);assert.equal(batchImport.entries[2].status,'error');assert.equal(S.questions.length,0);
  assert.match(importPage(),/Somente pendentes/);assert.match(importPage(),/Retirar/);
  await publishBatch();assert.equal(S.questions.length,0);removeFailedBatchEntry(2);
  const q=draft.questions[0];q.answer=null;assert.deepEqual(draftPendingIndices(),[0]);assert.match(draftReviewReasons(q).join(' '),/Sem gabarito/);
  q.answer='A';q.topic='';assert.equal(draftPendingIndices().length,1);q.topic='RAID';q.confidence='low';assert.equal(draftPendingIndices().length,1);q.reviewed=true;assert.equal(draftPendingIndices().length,0);
  setDraftFilter(true);assert.match(importPage(),/Tudo em dia/);setDraftFilter(false);
  failAt=saves+2;await publishBatch();assert.equal(S.notebooks.length,1);assert.equal(stored.size,1);assert.equal(batchImport.entries[0].status,'published');assert.equal(batchImport.entries[1].status,'ready');
  failAt=-1;await publishBatch();assert.equal(S.notebooks.length,2);assert.equal(S.questions.length,2);assert.equal(stored.size,2);assert.equal(batchImport,null);
  S=initState();stored.clear();parsePdfDraft=original;
 };
 globalThis.real=async(files)=>{
  loadPDF=async file=>{let pdf=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),useWasm:false,useSystemFonts:true,isEvalSupported:false}).promise;opened++;maxOpened=Math.max(maxOpened,opened);const destroy=pdf.destroy.bind(pdf);pdf.destroy=async()=>{opened--;await destroy()};return pdf};
  choosePdfFiles(files);assert.equal(selectedPdfFiles.length,files.length);await parseSelectedPdfs({});
  assert.equal(batchImport.entries.length,files.length);assert.equal(opened,0);assert.equal(maxOpened,1);
  const counts=[];
  for(let i=0;i<files.length;i++){const e=batchImport.entries[i];assert.equal(e.status,'ready');assert.equal(e.draft.questions.length,100);assert.equal(e.draft.pdf,null);
   assert.ok(e.draft.questions.every((q,j)=>q.number===j+1&&q.alternatives.length===5&&q.answer&&q.explanation&&q.subject==='Informática'&&q.topic));
   counts.push({count:e.draft.questions.length,pending:draftPendingIndices(e.draft).length,keys:e.draft.questions.map(q=>q.answer),topic:e.draft.questions[0].topic});}
  assert.equal(S.questions.length,0);await publishBatch();assert.equal(S.notebooks.length,files.length);assert.equal(S.documents.length,files.length);assert.equal(stored.size,files.length);
  assert.equal(S.questions.length,files.length*100);assert.ok(S.notebooks.every(n=>n.qids.length===100));assert.ok(S.questions.every(q=>q.documentId&&stored.has(q.documentId)));assert.equal(batchImport,null);return counts;
 };
`,ctx);
await ctx.synthetic();console.log('PASS: seleção múltipla sem repetição, fila, falha explícita, filtro de pendências, publicação parcial segura e nova tentativa.');
if(files.length){
 ctx.pdfjs=await import((process.env.PDFJS_DIR||'pdfjs-dist')+'/legacy/build/pdf.mjs');
 const results=await ctx.real(files.map(f=>new File([fs.readFileSync(f)],f.split('/').at(-1),{type:'application/pdf'})));
 for(let i=0;i<files.length;i++){
  const reference=execFileSync('pdftotext',['-layout',files[i],'-'],{encoding:'utf8'}),key=new Map();
  for(const page of reference.split('\f'))if(/^\s*Gabarito (?:e revisão|comentado)\s*$/im.test(page))for(const m of page.matchAll(/^[ \t]*(\d{3})[ \t]+([A-E])(?:[ \t]{2,}[^\r\n]*)?[ \t]*$/gm))key.set(Number(m[1]),m[2]);
  assert.equal(key.size,100);assert.ok(results[i].keys.every((a,j)=>a===key.get(j+1)));
  console.log('PASS: PDF '+(i+1)+' — '+results[i].count+' questões, gabaritos 100/100, comentários, '+results[i].topic+', '+results[i].pending+' pendências.');
 }
 console.log('PASS: '+files.length+' cadernos e '+files.length*100+' questões publicadas em armazenamento de teste, um PDF aberto por vez.');
}
