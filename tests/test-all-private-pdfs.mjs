// Regression of an entire private batch without persisting any personal material.
// PDFJS_DIR=/path/to/pdfjs-dist node tests/test-all-private-pdfs.mjs <PMPE.pdf> <Português.pdf> <Artigo5.pdf> <8 informática PDFs>
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {performance} from 'node:perf_hooks';
const root=fileURLToPath(new URL('../',import.meta.url)),paths=process.argv.slice(2);
if(paths.length!==11)throw Error('Informe exatamente 11 PDFs nas posições descritas no comentário.');
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,File,URL,Map,Set,JSON,TextEncoder,setTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]},confirm:()=>true});
ctx.pdfjs=await import((process.env.PDFJS_DIR||'pdfjs-dist')+'/legacy/build/pdf.mjs');
ctx.files=paths.map(p=>new File([fs.readFileSync(p)],p.split('/').at(-1),{type:'application/pdf'}));
vm.runInContext(['data.js','classify.js','edital.js','classification-review.js','pdf.js','smart-import.js','batch-import.js','ui.js'].map(n=>fs.readFileSync(root+'src/'+n,'utf8')).join('\n')+`
 dbOK=true;let active=0,maxActive=0;render=()=>{};toast=()=>{};go=()=>{};save=async()=>{throw Error('Não deve salvar material com item incompleto')};
 loadPDF=async file=>{const pdf=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),useWasm:false,useSystemFonts:true,isEvalSupported:false}).promise;active++;maxActive=Math.max(active,maxActive);const destroy=pdf.destroy.bind(pdf);pdf.destroy=async()=>{active--;await destroy()};return pdf};
 globalThis.run=async()=>{
  choosePdfFiles(files);await parseSelectedPdfs({});assert.equal(batchImport.entries.length,11);assert.equal(active,0);assert.equal(maxActive,1);
  assert.ok(batchImport.entries.every(e=>e.status==='ready'),JSON.stringify(batchImport.entries.map(e=>e.status)));
  const result=batchImport.entries.map(e=>{const d=e.draft;return {questions:d.questions.map(q=>({number:q.number,answer:q.answer,complete:smartAssessment(q),optionCount:q.alternatives.filter(a=>a.content.trim()).length,comment:!!q.explanation,issue:!!q.keyIssue,subject:q.subject,topic:q.topic,page:q.page})),pending:draftPendingIndices(d).length}});
  assert.equal(S.questions.length,0);await publishBatch();assert.equal(S.questions.length,0);assert.equal(draft.questions[draft.idx].number,2500);assert.ok(draft.pendingOnly);return result;
 };
`,ctx);
const start=performance.now(),results=await ctx.run();
const elapsed=(performance.now()-start)/1000;
const expected=[2500,1009,100,...Array(8).fill(100)];
const missing=[402,468,620,731,754];
function independentKey(path,index){
 const pages=execFileSync('pdftotext',['-layout',path,'-'],{encoding:'utf8',maxBuffer:35*1024*1024}).split('\f');
 const key=new Map();
 const add=(n,v)=>{n=+n;v=v==='NULA'?'X':v;if(key.has(n))assert.equal(key.get(n),v,'Conflito na leitura de referência '+n);key.set(n,v)};
 if(index===0){for(const p of pages)for(const m of p.matchAll(/(?<!\d)(\d{1,4})\)\s*Resposta:\s*([A-E])\b/gi))add(m[1],m[2].toUpperCase())}
 else if(index===1){
  // Independently extract answer cells from the final key pages. The
  // multipart items have their own sub-numbering; do not count it as a key.
  const first=pages.findIndex((p,i)=>i>80&&/\bGABARITO\b/i.test(p));
  assert.ok(first>=0);
  for(let p of pages.slice(first)){
   p=p.replace(/\b\d{1,4}\.\s*(?:1\.[A-E](?:\s*\/\s*\d+\.[A-E])+|[A-E]\s*\/\s*[A-E])/gi,' ');
   for(const m of p.matchAll(/(?:^|\s)(\d{1,4})\.?\s*(NULA|[A-E])(?=\s|$)/g))if(!missing.includes(+m[1]))add(m[1],m[2]);
  }
 }else if(index===2){
  for(const p of pages)if(/\bFundamento\b/i.test(p))for(const m of p.matchAll(/(?<!\d)(\d{3})\s+([A-E])(?=\s|$)/g))add(m[1],m[2]);
 }else{
  for(const p of pages)if(/^\s*Gabarito (?:e revisão|comentado)\s*$/im.test(p))for(const m of p.matchAll(/^[ \t]*(\d{3})[ \t]+([A-E])(?:[ \t]{2,}[^\r\n]*)?[ \t]*$/gm))add(m[1],m[2]);
 }
 return key;
}
for(let i=0;i<results.length;i++){
 const qs=results[i].questions,ref=independentKey(paths[i],i);
 assert.equal(qs.length,expected[i]);assert.equal(ref.size,i===1?1004:expected[i]);
 for(let j=0;j<qs.length;j++){
  const q=qs[j];assert.equal(q.number,j+1);assert.equal(q.answer,ref.get(q.number)||null,'Gabarito: arquivo '+(i+1)+', item '+q.number);
  if(i===0&&q.number===2500){assert.equal(q.complete,false);assert.equal(q.optionCount,5);assert.equal(q.page,710)}
  else assert.ok(q.complete,'Estrutura: arquivo '+(i+1)+', item '+q.number);
  if(i!==1){assert.equal(q.optionCount,5);assert.ok(q.comment)}
  if(i===1&&missing.includes(q.number))assert.ok(q.issue);
  if(i>=3){assert.equal(q.subject,'Informática');assert.ok(q.topic)}
 }
 console.log('PASS PDF '+(i+1)+': '+qs.length+' registros; '+qs.filter(q=>q.complete).length+' completos; '+ref.size+' gabaritos unívocos conferidos; '+results[i].pending+' pendências.');
}
const all=results.flatMap(r=>r.questions);
console.log('PASS lote único: '+results.length+' PDFs; '+all.length+' registros, '+all.filter(q=>q.complete).length+' completos, '+all.filter(q=>q.answer).length+' gabaritos associados, '+all.filter(q=>q.optionCount===5).length+' registros de cinco alternativas. '+elapsed.toFixed(2)+' s; um PDF aberto por vez; publicação incompleta bloqueada.');
