import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,File,URL,Map,Set,JSON,TextEncoder,setTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]},confirm:()=>true});
vm.runInContext(['data.js','classify.js','edital.js','classification-review.js','pdf.js','smart-import.js','batch-import.js'].map(n=>fs.readFileSync(root+'src/'+n,'utf8')).join('\n')+`
const equal=(actual,expected)=>assert.equal(JSON.stringify(actual),JSON.stringify(expected));
const keyCases=[
 ['pares separados','01 - A 02. (B) 03: C 04=D 05) E',{1:'A',2:'B',3:'C',4:'D',5:'E'}],
 ['compacto','01A 02B;03C|04D',{1:'A',2:'B',3:'C',4:'D'}],
 ['colunas C/E','Item | Gabarito | Item | Gabarito\\n51 C 52 E 53 X\\n54 E 55 C',{51:'C',52:'E',53:'X',54:'E',55:'C'}],
 ['matriz com títulos','QUESTÃO 1 2 3 4\\nGABARITO B D A C',{1:'B',2:'D',3:'A',4:'C'}],
 ['matriz simples','1 2 3\\nA B E',{1:'A',2:'B',3:'E'}],
 ['vertical','1\\nA\\n2\\nC\\n3\\nB',{1:'A',2:'C',3:'B'}],
 ['faixa','21–25: A B C D E',{21:'A',22:'B',23:'C',24:'D',25:'E'}],
 ['faixa com pares explícitos','21–23 | 21 A; 22 D; 23 E',{21:'A',22:'D',23:'E'}],
 ['faixa duas linhas','21 a 23\\nA D E',{21:'A',22:'D',23:'E'}],
 ['anulada','1 ANULADA 2 NULA 3 * 4 X 5 CANCELADA',{1:'X',2:'X',3:'X',4:'X',5:'X'}],
 ['verdadeiro/falso','1 VERDADEIRO; 2 FALSO; 3 CERTO; 4 ERRADO; 5 V; 6 F',{1:'CERTO',2:'ERRADO',3:'CERTO',4:'ERRADO',5:'CERTO',6:'ERRADO'}],
 ['por versão','TIPO 1\\n1 A 2 B\\nTIPO 2\\n1 C 2 D',{},[1,2]],
 ['versão escolhida','TIPO 1\\n1 A 2 B\\nTIPO 2\\n1 C 2 D',{1:'C',2:'D'},[],{variant:'2'}],
 ['duas línguas','1 A C\\n2 B B\\n3 D E',{2:'B'},[1,3]],
 ['repetição conflitante','1 A 1 B 2 E 2 E',{2:'E'},[1]],
 ['múltiplos subitens','19. B 20. 1.A/2.E 21. C 22. C/D 23. E',{19:'B',21:'C',23:'E'},[],{},[20,22]],
 ['comentários e fundamentos','Gabarito com fundamentos\\n1 A justificativa fictícia\\n2 B outra justificativa',{1:'A',2:'B'}],
 ['prosa rejeitada','Artigo 5 A Constituição prevê direitos.\\n2024 A data do exame.\\n1 2 3\\nA B',{}],
 ['lacuna','1 2 3 4\\nB D A',{}],
 ['CSV e pipes','Questão;Gabarito\\n1;A\\n2 | B\\n3,C',{1:'A',2:'B',3:'C'}],
 ['definitivo prevalece','GABARITO PRELIMINAR\\n1 B 2 A\\nGABARITO DEFINITIVO\\n1 C 2 X',{1:'C',2:'X'}],
 ['fundamento romano','Gabarito com fundamentos\\n036 A X\\n063 D V',{36:'A',63:'D'}],
 ['versão PROVA','CARGO - PROVA 1\\n1 A 2 B\\nCARGO - PROVA 2\\n1 D 2 E',{1:'D',2:'E'},[],{variant:'2'}],
 ['versão GABARITO','GABARITO 1\\n1 A 2 B\\nGABARITO 2\\n1 D 2 E',{1:'A',2:'B'},[],{variant:'1'}],
 ['linha com título e pares','Gabarito 1-A 2-B',{1:'A',2:'B'}],
 ['sem variante compatível','TIPO 1\\n1 A 2 B\\nTIPO 2\\n1 C 2 D',{},[],{variant:'3'}]
];
for(const [name,text,expected,conflicts=[],opts={},complex=[]] of keyCases){const r=analyzeKeyText(text,opts);assert.equal(JSON.stringify(r.key),JSON.stringify(expected),name+' key '+JSON.stringify(r));equal(r.conflicts,conflicts);equal(r.complex,complex)}
const lines=text=>smartTextLines(text);
assert.equal(proofVariant(lines('PROVA 6\\nGABARITO 1')),'1');
assert.equal(proofVariant(lines('CARGO - PROVA 2')),'2');
const opts='A) opção um\\nB) opção dois\\nC) opção três\\nD) opção quatro\\nE) opção cinco';
const tf='CEBRASPE — Caderno de prova\\nJulgue os itens a seguir sobre informática.\\n51 O primeiro item é uma afirmação de teste.\\n52 O segundo item é uma afirmação de teste.\\n53 O terceiro item é uma afirmação de teste.\\nGABARITOS OFICIAIS DEFINITIVOS\\nItem 51 52 53\\nGabarito C E X';
let r=parseQuestions(lines(tf));equal(r.questions.map(q=>[q.number,q.type,q.answer]),[[51,'TF','A'],[52,'TF','B'],[53,'TF','X']]);assert.ok(r.questions.every(q=>q.statement.includes('Julgue os itens')));
const mc='Prova de teste\\nQUESTÃO 91\\nPergunta fictícia sobre uma tabela.\\nA opção um\\nB opção dois\\nC opção três\\nD opção quatro\\nE opção cinco\\nQUESTÃO 92\\nOutra pergunta fictícia.\\nA opção seis\\nB opção sete\\nC opção oito\\nD opção nove\\nE opção dez\\nGABARITO\\n91 B 92 D';
r=parseQuestions(lines(mc));equal(r.questions.map(q=>[q.number,q.answer,q.alternatives.filter(a=>a.content).length]),[[91,'B',5],[92,'D',5]]);
const circled='QUESTÃO 1\\nTexto de teste\\nⒶ um\\nⒷ dois\\nⒸ três\\nⒹ quatro\\nⒺ cinco\\nQUESTÃO 2\\nMais um teste\\nⒶ um\\nⒷ dois\\nⒸ três\\nⒹ quatro\\nⒺ cinco\\nGABARITO\\n1 A 2 C';
r=parseQuestions(lines(circled));equal(r.questions.map(q=>[q.number,q.answer,q.alternatives.filter(a=>a.content).length]),[[1,'A',5],[2,'C',5]]);
const standalone='TIPO 1\\n1\\nPergunta fictícia número um\\n'+opts+'\\n2\\nPergunta fictícia número dois\\n'+opts+'\\nGabarito\\n1 E 2 A';
r=parseQuestions(lines(standalone));equal(r.questions.map(q=>[q.number,q.answer,q.alternatives.filter(a=>a.content).length]),[[1,'E',5],[2,'A',5]]);
let questions=[qBase({number:1,statement:'Teste fictício',alternatives:[{label:'A',content:'um'},{label:'B',content:'dois'}],answer:'A'}),qBase({number:2,statement:'Outro teste',alternatives:[{label:'A',content:'um'},{label:'B',content:'dois'}]})],testKeys={1:'A'};
let report=analyzeKeyText('1 B 2 A');let stats=applyKeyReport(questions,testKeys,report);assert.equal(stats.applied,1);assert.equal(stats.issues,1);assert.equal(questions[0].answer,null);assert.ok(questions[0].keyIssue);assert.equal(questions[1].answer,'A');
applyKeyReport(questions,testKeys,analyzeKeyText('1 B'),{manual:true});assert.equal(questions[0].answer,'B');assert.equal(questions[0].keyIssue,undefined);
console.log('PASS: '+keyCases.length+' formatos/casos de gabarito, C/E numerado sem alternativas impressas, letras simples/circuladas, números isolados, conflitos e correção manual.');
`,ctx);

// Actual PDF.js integration using original, tiny PDF fixtures generated in memory
// (not copyrighted source exams). The coordinates mirror official table layouts.
if(process.env.PDFJS_DIR){
 ctx.pdfjs=await import(process.env.PDFJS_DIR+'/legacy/build/pdf.mjs');
 function makePDF(pages){
  const objs=[null,'<< /Type /Catalog /Pages 2 0 R >>',null,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'],pageIDs=[];
  for(const rows of pages){
   const contents=rows.map(([x,y,s])=>'BT /F1 10 Tf 1 0 0 1 '+x+' '+y+' Tm ('+s.replace(/[\\()]/g,'\\$&')+') Tj ET').join('\n'),p=objs.length,c=p+1;
   pageIDs.push(p);objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 600 840] /Resources << /Font << /F1 3 0 R >> >> /Contents '+c+' 0 R >>','<< /Length '+Buffer.byteLength(contents,'latin1')+' >>\nstream\n'+contents+'\nendstream');
  }
  objs[2]='<< /Type /Pages /Kids ['+pageIDs.map(n=>n+' 0 R').join(' ')+'] /Count '+pages.length+' >>';
  let pdf='%PDF-1.4\n',offsets=[0];for(let i=1;i<objs.length;i++){offsets[i]=Buffer.byteLength(pdf,'latin1');pdf+=i+' 0 obj\n'+objs[i]+'\nendobj\n'}
  const start=Buffer.byteLength(pdf,'latin1');pdf+='xref\n0 '+objs.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+objs.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n';return Buffer.from(pdf,'latin1');
 }
 const q=(n,x,y,style='number')=>[[x,y,style==='number'?String(n):'QUESTÃO '+n],[x,y-20,'Enunciado fictício da questão '+n+'.'],...['A','B','C','D','E'].map((a,i)=>[x,y-40-i*16,style==='plain'?a+' alternativa '+a:'('+a+') alternativa '+a])];
 const proof=makePDF([[[35,800,'PROVA - TIPO 2']], [...q(1,35,760),...q(2,35,530),...q(3,320,760),...q(4,320,530)]]);
 const key=makePDF([[[35,800,'GABARITOS OFICIAIS DEFINITIVOS'],[35,755,'TIPO 1'],[35,725,'Questão'],[130,725,'1'],[220,725,'2'],[310,725,'3'],[430,725,'4'],[35,705,'Gabarito'],[130,705,'A'],[220,705,'B'],[310,705,'C'],[430,705,'D'],[35,660,'TIPO 2'],[35,630,'Questão'],[130,630,'1'],[220,630,'2'],[310,630,'3'],[430,630,'4'],[35,610,'Gabarito'],[130,610,'D'],[220,610,'C'],[310,610,'B'],[430,610,'A']]]);
 const tfProof=makePDF([[[35,800,'Julgue os itens a seguir.'],[35,755,'51 O primeiro item fictício.'],[35,710,'52 O segundo item fictício.'],[35,665,'53 O terceiro item fictício.']]]);
 const tfKey=makePDF([[[35,800,'GABARITOS OFICIAIS DEFINITIVOS'],[35,755,'Item'],[100,755,'Gabarito'],[35,725,'51'],[100,725,'C'],[35,695,'52'],[100,695,'E'],[35,665,'53'],[100,665,'X']]]);
 const blank=makePDF([[]]);
 ctx.fixtures=[proof,key,tfProof,tfKey,blank].map((b,i)=>new File([b],'fixture-'+i+'.pdf',{type:'application/pdf'}));
 await vm.runInContext(`(async()=>{
  loadPDF=async file=>pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),useWasm:false,useSystemFonts:true,isEvalSupported:false}).promise;
  const a=await parsePdfDraft(fixtures[0],fixtures[1],{},()=>{},false);
  equal(a.questions.map(q=>[q.number,q.answer,q.alternatives.filter(a=>a.content).length]),[[1,'D',5],[2,'C',5],[3,'B',5],[4,'A',5]]);
  const b=await parsePdfDraft(fixtures[2],fixtures[3],{},()=>{},false);
  equal(b.questions.map(q=>[q.number,q.type,q.answer]),[[51,'TF','A'],[52,'TF','B'],[53,'TF','X']]);
  const c=await parsePdfDraft(fixtures[4],null,{},()=>{},false);
  assert.equal(c.questions.length,1);assert.equal(c.questions[0].statement,'');assert.match(c.warning,/OCR/);
  console.log('PASS: PDF.js real em PDFs sintéticos: duas colunas, numeração isolada, matriz de versões, julgamento C/E, anulação e PDF sem texto.');
 })()`,ctx);
}

// Aligned cards, out-of-order columns, review across pages and conflicting keys.
vm.runInContext(`{
 const row=(page,y,x,text)=>({page,y,x,text,width:600,height:800});
 const body=[row(1,720,64,'2 vagas')];
 for(const n of [1,2]){
  body.push(row(n+1,710,82,'I N F O R M Á T I C A'),row(n+1,690,58,'0'+n+' A ss in ale a opção '+n),row(n+1,665,81,'A frase continua.'));
  keys.forEach((a,i)=>body.push(row(n+1,630-i*25,86,a+' opção '+i)));
 }
 const raw=[...body,row(4,700,50,'Folha de respostas'),row(5,730,50,'Gabarito'),
 row(5,680,50,'01 B'),row(5,500,50,'Gabarito comentado'),
 row(5,460,58,'01 Alternativa B'),row(5,430,50,'Primeira explicação.'),
 row(5,680,310,'02 D'),row(6,720,58,'02 Alternativa D'),row(6,680,50,'Segunda explicação.')];
 const parsed=parseQuestions(raw,{},'prova.pdf');
 equal(parsed.questions.map(q=>[q.number,q.answer,q.explanation,q._keyPage]),[[1,'B','Primeira explicação.',5],[2,'D','Segunda explicação.',6]]);
 assert(parsed.questions[0].statement.startsWith('Assinale'));
 assert(parsed.questions[0].statement.endsWith('A frase continua.'));
 assert(parsed.questions.every(q=>q.alternatives.every(a=>a.content)&&q.subject==='Informática'));
 raw.find(l=>l.text==='02 D').text='02 C';
 const conflict=parseQuestions(raw,{},'prova.pdf').questions[1];
 assert(!conflict.answer&&conflict.keyIssue&&!conflict.explanation);
 assert.equal(parseAlignedWorkbook(body,{},''),null);
 console.log('PASS aligned cards and conflicts');
}`,ctx);
