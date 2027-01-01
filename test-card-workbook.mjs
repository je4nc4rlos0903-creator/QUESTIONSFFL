// Unit test: synthetic exercise cards, then optional private regression PDFs.
// Run: node test-card-workbook.mjs
// PDFJS_DIR=/path/to/pdfjs-dist node test-card-workbook.mjs /private/*.pdf
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,URL,Map,Set,JSON,fs});
vm.runInContext(['data.js','classify.js','edital.js','classification-review.js','pdf.js','smart-import.js'].map(n=>fs.readFileSync(root+'src/'+n,'utf8')).join('\n')+`
globalThis.unit=()=>{
 const line=(text,page,y,x=35)=>({text,page,y,x,width:600,height:840});
 const card=(n,header,p,y)=>[line(n+' '+header,p,y),line('Enunciado fictício '+n+' para validar a leitura.',p,y-20),...['A','B','C','D','E'].map((a,i)=>line(a+') Opção '+a,p,y-40-i*18))];
 const input=[line('INFORMÁTICA',1,760),line('RAID',1,650),
 ...card('001','AOCP / Prefeitura Exemplo / 2022 / Q00001 › ADAPTADA',2,730),...card('002','Treino autoral INÉDITA',2,400),
 line('Folha de respostas',3,778),line('001 002',3,600),
 line('Gabarito e revisão',4,778),line('Opção B',4,733,111),line('001 B',4,728,45),line('Comentário fictício B.',4,719,111),
 line('Opção D',4,663,111),line('002 D',4,658,45),line('Comentário fictício D.',4,649,111),
 line('Resumo para revisão',5,778),line('001 A',5,700,45)];
 const p=parseQuestions(input,{},'renomeado.pdf');
 assert.equal(p.cardWorkbook,true);assert.equal(p.questions.length,2);
 assert.equal(p.questions[0].answer,'B');assert.equal(p.questions[0].explanation,'Comentário fictício B.');
 assert.equal(p.questions[1].answer,'D');assert.equal(p.questions[1].explanation,'Comentário fictício D.');
 // Spaced history titles precede each card, including cards with a supporting text.
 const banner='H I S T Ó R I A D E P E R N A M B U C O';
 const history=[line(banner,1,760,81),line('01 Qual é a primeira resposta?',1,740,58),
 ...keys.map((v,i)=>line(v+' Escolha '+v,1,700-i*20,86)),
 line('TEXTO PARA A QUESTÃO 02',1,570),line('Trecho fictício de apoio.',1,550),
 line(banner,1,520,81),line('02 Qual é a segunda resposta?',1,500,58),
 ...keys.map((v,i)=>line(v+' Item '+v,1,470-i*20,86)),
 line('Folha de respostas',2,750),line('Gabarito',3,750),line('01 C 02 D',3,720),
 line('Gabarito comentado',3,600),line('01 Alternativa C '+banner,3,565,58),
 line('Comentário um.',3,530),line(banner,3,510),line('02 Alternativa D',3,460,58),line('Comentário dois.',3,425)];
 const h=parseQuestions(history,{},'treino.pdf').questions;
 assert.equal(h.length,2);
 assert.equal(h[0].alternatives.at(-1).content,'Escolha E');
 assert.equal(h[0].explanation,'Comentário um.');
 assert.equal(h[1].statement,'Trecho fictício de apoio.\\nQual é a segunda resposta?');
 assert.equal(h.map(q=>q.answer).join(''),'CD');
 assert(h.every(q=>q.subject==='História'&&q.topic==='História de Pernambuco'));
 assert.equal(parseQuestions(history,{topic:'Tema pessoal'},'treino.pdf').questions[1].topic,'Tema pessoal');
 assert.equal(p.questions[0].board,'Instituto AOCP');assert.equal(p.questions[0].year,'2022');
 assert.equal(p.questions[0].sourceRef,'Adaptada — Q00001');assert.equal(p.questions[1].board,'Autoral');
 assert.ok(p.questions.every(q=>q.topic==='RAID'&&q.subject==='Informática'));
 assert.equal(parseQuestions(input,{subject:'Outro',topic:'Meu assunto'},'x.pdf').questions[0].topic,'Meu assunto');
 // Missing or conflicting keys are never guessed, nor do summary tables override them.
 assert.equal(parseQuestions(input.filter(l=>l.text!=='001 B'),{},'x.pdf').questions[0].answer,null);
 const conf=input.concat(line('Gabarito comentado',6,778),line('001 E',6,728,45));
 assert.equal(parseQuestions(conf,{},'x.pdf').questions[0].answer,null);
 const page=pageLines([{str:'040',transform:[10,0,0,10,45,98],width:20},{str:'D',transform:[10,0,0,10,82,97],width:8}],600,40,840);
 assert.equal(page[0].text,'040 D');
 assert.equal(analysisCandidate(qBase({statement:'Qual o número de discos de RAID 10?'})).topic,'RAID');
 const mixed=qBase({statement:'Escolha o conceito correto.',alternatives:[{label:'A',content:'RAID 5'},{label:'B',content:'Concordância'}],answer:'B'});
 assert.notEqual(analysisCandidate(mixed)?.topic,'RAID');
};
globalThis.read=async(path)=>{
 const pdf=await pdfjs.getDocument({data:new Uint8Array(fs.readFileSync(path)),useWasm:false,useSystemFonts:true,isEvalSupported:false}).promise;
 try {return parseQuestions((await extractPDF(pdf)).lines,{},path)}finally{await pdf.destroy()}
};
`,ctx);
ctx.unit();console.log('PASS: cartões, fonte, gabarito por geometria, última linha e conflitos; classificação RAID.');
const files=process.argv.slice(2);
if(files.length){
 ctx.pdfjs=await import((process.env.PDFJS_DIR||'pdfjs-dist')+'/legacy/build/pdf.mjs');
 const expected=['Internet e intranet','Navegação, serviços e nuvem','Segurança da informação','Armazenamento e backup','Arquivos, hardware e periféricos','Windows 11 e Prompt de Comando','Office 2019 e LibreOffice 7','RAID'];
 for(const f of files){
  const name=f.split(/[\\/]/).at(-1),index=Number(name[0])-1;
  const reference=execFileSync('pdftotext',['-layout',f,'-'],{encoding:'utf8'});
  const key=new Map();
  for(const page of reference.split('\f')){
   if(!/^\s*Gabarito (?:e revisão|comentado)\s*$/im.test(page))continue;
   for(const m of page.matchAll(/^[ \t]*(\d{3})[ \t]+([A-E])(?:[ \t]{2,}[^\r\n]*)?[ \t]*$/gm))key.set(Number(m[1]),m[2]);
  }
  assert.equal(key.size,100,'Gabarito de referência');
  const p=await ctx.read(f);
  assert.ok(p.cardWorkbook);assert.equal(p.questions.length,100);
  for(let i=0;i<100;i++){
   const q=p.questions[i];assert.equal(q.number,i+1);assert.ok(q.statement.trim());
   assert.equal(q.alternatives.filter(a=>a.content.trim()).length,5,i+1);
   assert.equal(q.answer,key.get(q.number),'Gabarito do item '+q.number);assert.ok(q.explanation.trim(),'Comentário '+q.number);
   assert.equal(q.subject,'Informática');assert.equal(q.topic,expected[index]);
   assert.ok(q.page>=2&&q.endPage<=35);
   assert.ok(!/Início Questões Folha de respostas|PMPE \/ INFORMÁTICA \/ CADERNO/.test(q.alternatives.map(a=>a.content).join(' ')));
  }
  console.log('PASS: '+expected[index]+' — 100 questões, 500 alternativas, 100 gabaritos conferidos por segunda extração, 100 comentários.');
 }
}
