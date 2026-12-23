import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,URL,Map,Set,JSON,TextEncoder,document:{querySelector:()=>null,querySelectorAll:()=>[]},confirm:()=>true});
const source=['data.js','classify.js','edital.js','classification-review.js','pdf.js','smart-import.js','batch-import.js'].map(x=>fs.readFileSync(root+'src/'+x,'utf8')).join('\n');
vm.runInContext(source+`
let sourceA=\`Q123456
Língua Portuguesa
Ano: 2024 Banca: Instituto AOCP Órgão: PMPE
Qual palavra é um substantivo?
Alternativas
A
correr
B
livro
C
rapidamente
D
feliz
E
ontem
Gabarito: B
Comentário: Livro é substantivo.
Q987654
Matemática
Qual é o resultado de 2 + 2?
a) 3 b) 4 c) 5 d) 6 e) 7
Resposta correta: B
\`;
const r=smartParseText(sourceA,{},'colar.txt');assert.equal(r.questions.length,2,JSON.stringify(r.questions.map(q=>({n:q.number,s:q.statement,ref:q.sourceRef}))));
assert.equal(r.questions[0].sourceRef,'Q123456');assert.equal(r.questions[0].subject,'Língua Portuguesa');assert.equal(r.questions[0].board,'Instituto AOCP');assert.equal(r.questions[0].answer,'B');assert.equal(r.questions[0].alternatives[1].content,'livro');assert.ok(r.questions[0].explanation.includes('substantivo'));
assert.equal(r.questions[1].sourceRef,'Q987654');assert.equal(r.questions[1].subject,'Matemática');assert.equal(r.questions[1].alternatives[4].content,'7');assert.equal(r.questions[1].answer,'B');
let p=parseQuestions(smartTextLines(sourceA),{},'fake.pdf');assert.equal(p.questions.length,2);assert.ok(p.questions.every(q=>q.answer==='B'));
const ce=smartParseText('Questão 1\\nTodo número par é divisível por dois.\\nCerto\\nErrado\\nGabarito: Certo\\nQuestão 2\\n1 é maior que 2.\\nCerto\\nErrado\\nResposta: Errado',{type:'TF'});assert.equal(ce.questions.length,2);assert.equal(ce.questions[0].answer,'A');assert.equal(ce.questions[1].answer,'B');
const table=smartParseText('1. Quanto é 2+2?\\nA) 3\\nB) 4\\nC) 5\\nD) 6\\n2. Quanto é 1+1?\\nA) 2\\nB) 3\\nC) 4\\nD) 5\\nGABARITO\\n1-B 2-A');assert.equal(table.questions.length,2);assert.equal(table.questions[0].answer,'B');assert.equal(table.questions[1].answer,'A');
const noGuess=smartParseText('1. Escolha a opção correta.\\nA) Um\\nB) Dois');assert.equal(noGuess.questions[0].answer,null);
const json=smartParseFile(JSON.stringify({questions:[{number:1,statement:'Pergunta?',alternatives:[{label:'A',content:'Não'},{label:'B',content:'Sim'}],answer:'B',sourceUrl:'https://exemplo.com/questao'}]}),'questions.json');
assert.equal(json.questions[0].answer,'B');assert.equal(json.questions[0].sourceUrl,'https://exemplo.com/questao');
const csv=smartParseFile('numero;enunciado;A;B;C;gabarito;disciplina;comentario\\n1;"Questão com; ponto e vírgula e\\nlinha";incorreta;correta;outra;B;Português;"Comentário ""com aspas""";'.slice(0,-1),'x.csv');
assert.equal(csv.questions[0].answer,'B');assert.ok(csv.questions[0].statement.includes('\\nlinha'));assert.ok(csv.questions[0].explanation.includes('"com aspas"'));
const existing=qBase({id:'saved',statement:'Qual é o resultado?',alternatives:[{label:'A',content:'2'},{label:'B',content:'4'}],answer:'B'});
const incoming=qBase({statement:'Qual é o resultado?',alternatives:[{label:'A',content:'4'},{label:'B',content:'2'}],answer:'A'});
const conflict={...incoming,id:'different',answer:'B'};
const extra=qBase({statement:'Qual é o resultado? (outra)',alternatives:incoming.alternatives,answer:'A'});
const plan=planQuestionDuplicates([incoming,conflict,extra,extra],[existing]);
assert.equal(plan.exact,2);assert.equal(plan.conflict,1);assert.equal(plan.items[0].kind,'existing');assert.equal(plan.items[3].kind,'draft');
assert.equal(planQuestionDuplicates([qBase({statement:'Leia a figura',alternatives:incoming.alternatives,answer:'A'})],[qBase({statement:'Leia a figura',alternatives:incoming.alternatives,answer:'A'})]).exact,0);
assert.equal(safeSourceUrl('javascript:alert(1)'),'');assert.equal(safeSourceUrl('https://u:p@example.com'),'');
assert.equal(safeSourceUrl('http://example.com',true),'');assert.equal(safeSourceUrl('https://example.com',true),'https://example.com/');
assert.throws(()=>smartParseFile('{"questions":[]}','bad.json'));
console.log('PASS: questões copiadas com referência, metadados, alternativas isoladas/inline, comentários, C/E, gabarito final, sem inventar resposta, JSON/CSV, URLs seguras e deduplicação conservadora.');
`,ctx);
await vm.runInContext(`(async()=>{
 let old=qBase({id:'original-id',statement:'Questão de teste?',alternatives:[{label:'A',content:'sim'},{label:'B',content:'não'}],answer:'A'});
 S.questions=[old];S.attempts=[{id:'history',qid:old.id,correct:false,at:now()}];S.notes[old.id]='Minha nota';
 dbOK=true;save=async()=>true;toast=()=>{};globalThis.render=()=>{};globalThis.go=()=>{};
 let putCalls=0;putPdf=async()=>{putCalls++};
 beginTextDraft(JSON.stringify({questions:[{statement:'Questão de teste?',alternatives:['sim','não'],answer:'A'},{statement:'Questão nova?',alternatives:['sim','não'],answer:'B',sourceUrl:'https://example.com/prova'}]}),'test.json',{name:'Teste'});
 assert.equal(draft.duplicates.exact,1);await publishDraft();
 assert.equal(S.questions.length,2);assert.equal(S.notebooks.length,1);assert.equal(S.notebooks[0].qids[0],old.id);assert.equal(S.notebooks[0].qids.length,2);
 assert.equal(S.notes[old.id],'Minha nota');assert.equal(S.attempts.length,1);assert.equal(putCalls,0);
 assert.equal(S.questions[1].sourceUrl,'https://example.com/prova');assert.equal(S.questions[1].documentId,null);assert.equal('_sourceText' in S.questions[1],false);
 console.log('PASS: publicação de texto, reaproveitamento de ID e histórico, arquivo não PDF não entra no Storage.');
})()`,ctx);
vm.runInContext(fs.readFileSync(root+'src/ui.js','utf8')+`
draft=null;importMode='pdf';assert.ok(importPage().includes('PDFs das provas'));
importMode='text';assert.ok(importPage().includes('name="importText"'));assert.ok(importPage().includes('question-file'));
importMode='url';assert.ok(importPage().includes('name="directUrl"'));assert.ok(importPage().includes('Pesquisar na web'));
assert.ok(questionFields(S.questions[0]).includes('name="sourceUrl"'));
console.log('PASS: HTML das três modalidades de importação e do editor de origem.');
`,ctx);
