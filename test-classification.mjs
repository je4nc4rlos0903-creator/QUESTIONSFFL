import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
const base=process.env.PDFJS_DIR||'pdfjs-dist';
const pdfjs=await import(base+'/legacy/build/pdf.mjs');
const ctx=vm.createContext({console,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,URL,Map,Set,JSON,assert,pdfjs,fs,pdfPath:process.argv[2],mixedPath:process.argv[3]});
vm.runInContext(['data.js','classify.js','edital.js','classification-review.js','pdf.js','ui.js'].map(n=>fs.readFileSync(root+'src/'+n,'utf8')).join('\n')+`
(async()=>{
 let p=classifyQuestion(qBase({statement:'Um produto de R$ 100 recebeu desconto de 20%. Calcule o preço final.'}));
 assert.equal(p.subject,'Matemática');assert.equal(p.topic,'Aritmética');assert.equal(p.subtopic,'Porcentagem');
 p=classifyQuestion(qBase({statement:'Qual a negação lógica da proposição todos os candidatos estudam?'}));
 assert.equal(p.subject,'Raciocínio Lógico');assert.equal(p.subtopic,'Negação de proposições');
 p=classifyQuestion(qBase({statement:'Assinale a alternativa correta.'}));assert.ok(!p.subject);
 const manual=qBase({subject:'Minha disciplina',topic:'Meu assunto',board:'Banca manual',statement:'Calcule a porcentagem de desconto.'});
 p=classifyQuestion(manual,{subject:'Matemática'},{board:'AOCP',year:'2024'});assert.equal(p.subject,undefined);assert.equal(p.topic,undefined);assert.equal(p.board,undefined);assert.equal(p.year,'2024');
 assert.equal(mergeClassificationSuggestion(manual,{subject:'Matemática',topic:'Aritmética',board:'Outra',year:'2024'}),true);
 assert.equal(manual.subject,'Minha disciplina');assert.equal(manual.topic,'Meu assunto');assert.equal(manual.board,'Banca manual');
 const testKeys=['A','B','C','D','E'];
 let mixedLines=[
 'Banca: Instituto AOCP','Ano: 2024','Órgão: PM PE','Cargo: Soldado',
 'LÍNGUA PORTUGUESA','QUESTÃO 01','Assinale a classe gramatical do advérbio cuidadosamente.',...testKeys.map(x=>x+') opção de teste '+x),
 'MATEMÁTICA','QUESTÃO 02','Calcule o desconto de 10% sobre R$ 200.',...testKeys.map(x=>x+') opção de teste '+x),
 'INFORMÁTICA','QUESTÃO 03','No Excel, como inserir uma fórmula em uma planilha?',...testKeys.map(x=>x+') opção de teste '+x),
 'DIREITO CONSTITUCIONAL / ART. 5º','QUESTÃO 04','Qual remédio permite proteger a liberdade de locomoção?',...testKeys.map(x=>x+') opção de teste '+x),
 'GABARITO','1-A 2-B 3-C 4-D'
 ].map((text,i)=>({text,page:1,y:800-i*15,height:842}));
 let r=parseQuestions(mixedLines,{},'prova PMPE AOCP 2024.pdf');assert.equal(r.questions.length,4);assert.deepEqual(Array.from(r.questions,q=>q.subject),['Língua Portuguesa','Matemática','Informática','Direito Constitucional']);assert.ok(r.questions.every(q=>q.board==='Instituto AOCP'&&q.year==='2024'&&q.institution==='PM PE'&&q.position==='Soldado'));assert.deepEqual(Array.from(r.questions,q=>q.answer),['A','B','C','D']);assert.ok(!r.questions.some(q=>q.alternatives.some(a=>/MATEMÁTICA|INFORMÁTICA|DIREITO CONSTITUCIONAL/.test(a.content))));
 S.questions=r.questions;assert.equal(filterQuestions({subject:'Matemática'}).length,1);assert.equal(filterQuestions({subject:'Matemática',topic:'Aritmética'}).length,1);assert.ok(bankView().includes('Classificar existentes'));assert.ok(classificationSummary(r.questions).includes('Matemática'));
 console.log('PASS: classificação por matéria/conteúdo, metadados globais, seções mistas, preservação de campos manuais e filtros.');
 if(pdfPath){
  const pdf=await pdfjs.getDocument({data:new Uint8Array(fs.readFileSync(pdfPath)),useWasm:false,useSystemFonts:true,isEvalSupported:false}).promise;
  let e=await extractPDF(pdf),r=parseQuestions(e.lines,{},'Artigo_5_CF_100_questoes.pdf');
  assert.equal(r.questions.length,100);assert.equal(r.questions.filter(q=>q.subject==='Direito Constitucional').length,100);assert.equal(r.questions.filter(q=>q.topic==='Direitos e garantias fundamentais').length,100);
  assert.equal(r.questions.filter(q=>q.subtopic).length,100);assert.equal(r.questions.filter(q=>q.answer).length,100);assert.equal(r.questions.reduce((n,q)=>n+q.alternatives.filter(a=>a.content).length,0),500);
  let groups={};for(let q of r.questions)groups[q.subtopic]=(groups[q.subtopic]||0)+1;console.log('GRUPOS DO PDF REAL',groups);
  await pdf.destroy();
 }
 if(mixedPath){
  const pdf=await pdfjs.getDocument({data:new Uint8Array(fs.readFileSync(mixedPath)),useWasm:false,useSystemFonts:true,isEvalSupported:false}).promise;
  let e=await extractPDF(pdf),r=parseQuestions(e.lines,{},'prova mista AOCP PMPE 2024.pdf');
  assert.equal(r.questions.length,4);
  console.log('PDF MISTO',r.questions.map(q=>[q.number,q.subject,q.topic,q.subtopic,q.answer,q.board,q.year]));
  assert.deepEqual(Array.from(r.questions,q=>q.subject),['Língua Portuguesa','Matemática','Informática','Direito Constitucional']);
  await pdf.destroy();
 }
})()
`,ctx).then(()=>{});
