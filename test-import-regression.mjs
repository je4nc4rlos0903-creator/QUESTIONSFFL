import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
const base=process.env.PDFJS_DIR||'pdfjs-dist';
const pdfjs=await import(base+'/legacy/build/pdf.mjs');
const ctx=vm.createContext({console,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,URL,Map,Set,JSON,assert,pdfjs,fs,pdfPath:process.argv[2]});
vm.runInContext(fs.readFileSync(root+'src/data.js','utf8')+'\n'+fs.readFileSync(root+'src/classify.js','utf8')+'\n'+fs.readFileSync(root+'src/edital.js','utf8')+'\n'+fs.readFileSync(root+'src/classification-review.js','utf8')+'\n'+fs.readFileSync(root+'src/pdf.js','utf8')+'\n'+fs.readFileSync(root+'src/smart-import.js','utf8')+`
(async()=>{
 const sample=[
 [1,810,'CADERNO DE QUESTÕES'],[1,650,'01–02 Questões adaptadas'],
 [2,810,'CADERNO DE QUESTÕES'],[2,780,'Questões adaptadas'],[2,730,'001 Instituto AOCP / Órgão fictício / 2024 · Q123 › ADAPTADA'],[2,700,'Quanto é dois mais dois?'],
 [2,680,'A) Um'],[2,660,'B) Dois'],[2,640,'C) Três'],[2,620,'D) Quatro'],[2,600,'E) Cinco'],[2,21,'Início Questões Folha de respostas Gabarito 02'],
 [3,810,'CADERNO DE QUESTÕES'],[3,780,'Questões inéditas'],[3,730,'002 Questão autoral INÉDITA'],[3,700,'Qual alternativa contém o número cinco?'],
 [3,680,'A) 5'],[3,660,'B) 4'],[3,640,'C) 3'],[3,620,'D) 2'],[3,600,'E) 1'],[3,21,'Início Questões Folha de respostas Gabarito 03'],
 [4,780,'Folha de respostas'],[4,700,'001 002'],[4,21,'Início Questões Folha de respostas Gabarito 04'],
 [5,780,'Gabarito e fundamento'],[5,730,'Nº Letra Fundamento Nº Letra Fundamento'],[5,700,'001 D Soma 002 A Número']
 ].map(([page,y,text])=>({page,y,text,height:842}));
 let r=parseQuestions(sample);
 assert.equal(r.questions.length,2);
 assert.equal(r.questions[0].number,1);assert.equal(r.questions[0].board,'Instituto AOCP');assert.equal(r.questions[0].year,'2024');assert.equal(r.questions[0].answer,'D');assert.equal(r.questions[0].alternatives[4].content,'Cinco');
 assert.equal(r.questions[1].board,'Autoral');assert.equal(r.questions[1].answer,'A');assert.equal(r.questions[1].alternatives[4].content,'1');assert.equal(r.questions[1].explanation,'Fundamento indicado no gabarito do PDF: Número');
 assert.equal(Object.keys(r.key).length,2);
 console.log('PASS: cabeçalhos sem pontuação, metadados por questão, rodapés, folha de respostas, gabarito e fundamento em colunas.');
 if(pdfPath){
  const pdf=await pdfjs.getDocument({data:new Uint8Array(fs.readFileSync(pdfPath)),useWasm:false,useSystemFonts:true,isEvalSupported:false}).promise;
  const e=await extractPDF(pdf),p=parseQuestions(e.lines);
  assert.equal(p.questions.length,100);
  assert.equal(Object.keys(p.key).length,100);
  for(let i=0;i<100;i++){let q=p.questions[i];assert.equal(q.number,i+1);assert.equal(q.alternatives.filter(a=>a.content).length,5);assert.ok(q.answer);assert.ok(q.explanation);assert.equal(q.board,i<60?'Instituto AOCP':'Autoral');assert.ok(!q.alternatives.some(a=>a.content.includes('Folha de respostas Gabarito')))}
  console.log('PASS: PDF real — 100 questões, 500 alternativas, 100 gabaritos e 100 fundamentos.');
  await pdf.destroy();
 }
})()
`,ctx).then(()=>{});
