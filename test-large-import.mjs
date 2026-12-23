// Run: PDFJS_DIR=/path/to/pdfjs-dist node test-large-import.mjs <PMPE.pdf> <Português.pdf>
// The original exercise booklets are intentionally not distributed in the source archive.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
const pdfjs=await import((process.env.PDFJS_DIR||'pdfjs-dist')+'/legacy/build/pdf.mjs');
const context=vm.createContext({console,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,URL,Map,Set,JSON,assert,pdfjs,fs});
vm.runInContext(['data.js','classify.js','edital.js','classification-review.js','pdf.js','smart-import.js'].map(n=>fs.readFileSync(root+'src/'+n,'utf8')).join('\n')+`
globalThis.test=async(path,expected,answered)=>{
 const start=Date.now();
 const pdf=await pdfjs.getDocument({data:new Uint8Array(fs.readFileSync(path)),useWasm:false,useSystemFonts:true,isEvalSupported:false}).promise;
 const extracted=await extractPDF(pdf),r=parseQuestions(extracted.lines,{},path),qs=r.questions;
 assert.equal(qs.length,expected);
 assert.equal(new Set(qs.map(q=>q.number)).size,expected);
 assert.equal(qs.filter(q=>q.answer).length,answered);
 qs.forEach((q,i)=>{assert.equal(q.number,i+1);if(expected===2500&&q.number===2500){assert.equal(q.statement.trim(),'');assert.ok(q.requiresStatement);assert.equal(q.alternatives.filter(a=>a.content).length,5);}else assert.ok(q.statement.trim(),'Empty statement '+q.number);assert.ok(q.alternatives.filter(a=>a.content.trim()).length>=2,'Incomplete options '+q.number);assert.ok(q.page>=1&&q.endPage>=q.page&&q.endPage<=pdf.numPages)});
 if(expected===2500){assert.equal(Object.keys(r.key).length,2500);assert.ok(qs.every(q=>q.explanation&&q.alternatives.filter(a=>a.content).length===5));assert.ok(qs[0].statement.length>100);assert.ok(new Set(qs.map(q=>q.subject)).size>=6);assert.equal(qs.filter(smartAssessment).length,2499)}
 if(expected===1009){assert.deepEqual(qs.filter(q=>!q.answer).map(q=>q.number),[402,468,620,731,754]);assert.ok(qs.filter(q=>!q.answer).every(q=>q.keyIssue))}
 console.log('PASS:',pdf.numPages+' páginas;',qs.length+' questões únicas;',answered+' gabaritos;',((Date.now()-start)/1000).toFixed(2)+' s.');
 await pdf.destroy();
};
`,context);
if(process.argv.length!==4)throw Error('Informe os caminhos dos dois PDFs de teste, PMPE e Português.');
await context.test(process.argv[2],2500,2500);
await context.test(process.argv[3],1009,1004);
