import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';import {mkdtempSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';
const root=new URL('../',import.meta.url),dir=mkdtempSync(join(tmpdir(),'sq-exam-'));
const ctx=vm.createContext({console,assert,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout,document:{querySelector:()=>null,querySelectorAll:()=>[]}});
ctx.deps={regular:new Uint8Array(fs.readFileSync(new URL('assets/exam-v1/regular.ttf',root))),bold:new Uint8Array(fs.readFileSync(new URL('assets/exam-v1/bold.ttf',root)))};
vm.runInContext(fs.readFileSync(new URL('assets/exam-v1/pdf-lib.min.js',root),'utf8'),ctx);
vm.runInContext(fs.readFileSync(new URL('assets/exam-v1/fontkit.min.js',root),'utf8'),ctx);
vm.runInContext('deps.lib=PDFLib; deps.kit=fontkit',ctx);
const names=['data','classify','edital','classification-review','pdf','smart-import','catalog-data','catalog-expansion','catalog-difficulty-data','catalog-difficulty','catalog-legal-data','catalog-legal','catalog','exam-plan','commentary','exam-pdf'];
vm.runInContext(names.map(n=>fs.readFileSync(new URL('src/'+n+'.js',root),'utf8')).join('\n')+`
assert.equal(PMPE_LEVEL_CATALOG.length,540);
const unique=new Set(PMPE_LEVEL_CATALOG.map(q=>q.statement));assert.equal(unique.size,540);
for(const [group] of PMPE_GROUPS)for(const level of EXAM_LEVELS){
 const items=PMPE_LEVEL_CATALOG.filter(q=>q.group===group&&q.difficulty===level);assert.equal(items.length,30,group+' '+level);
 for(const q of items){assert.ok(examEligible(q),q.id);assert.equal(q.answer,q.alternatives.find(a=>a.label===q.answer).label);assert.equal(new Set(q.alternatives.map(a=>a.content)).size,5);assert.ok(q.explanation.length>10);}
 for(const k of keys)assert.equal(items.filter(q=>q.answer===k).length,6,group+' '+level+' '+k);
}
assert.deepEqual(examTopicFlow([1,1],[1,1],[[1,1],[1,0]]),[[0,1],[1,0]]);
assert.deepEqual(examTopicFlow([2,1],[1,2],[[1,0],[0,1]]),[[1,0],[0,1]]);
const baseline=initState();let seed=29;const random=()=>((seed=1664525*seed+1013904223>>>0)/2**32);
for(const profile of ['edital','historic'])for(const difficulty of ['mixed',...EXAM_LEVELS])for(let j=0;j<12;j++){
 const plan=planPmpeExam(baseline,{profile,difficulty,minutes:240},random);assert.ok(plan.ok,JSON.stringify(plan.shortages));assert.equal(plan.questions.length,60);assert.equal(new Set(plan.questions.map(q=>q.id)).size,60);
 for(const [group] of PMPE_GROUPS){const qs=plan.questions.filter(q=>q.group===group);assert.equal(qs.length,10);assert.deepEqual(EXAM_LEVELS.map(l=>qs.filter(q=>q.difficulty===l).length),difficulty==='mixed'?[3,5,2]:EXAM_LEVELS.map(l=>l===difficulty?10:0))}
 if(profile==='historic')assert.equal(plan.deviations.length,0,JSON.stringify(plan.deviations));
 assert.equal(baseline.questions.length,0);
}
const strict=planPmpeExam(baseline,{source:'personal'});assert.equal(strict.ok,false);assert.equal(strict.questions.length,0);
const custom=planPmpeExam(baseline,{source:'catalog',profile:'historic',counts:[3,0,7,9,0,12],difficulty:'mixed',mix:[2,1,1]},random);assert.ok(custom.ok);assert.equal(custom.questions.length,31);
const tooMany=planPmpeExam(baseline,{counts:[31,0,0,0,0,0],difficulty:'Fácil'},random);assert.equal(tooMany.ok,false);
const owned=structuredClone(PMPE_LEVEL_CATALOG[0]);owned.id='personal-unique';owned.catalogId=PMPE_LEVEL_CATALOG[0].catalogId;baseline.questions.push(owned);
const pool=examPool(baseline,'all',random);assert.equal(pool.length,4740);assert.ok(pool.some(c=>c.q.id==='personal-unique'));assert.ok(!pool.some(c=>c.q.id===PMPE_LEVEL_CATALOG[0].id));
baseline.questions.push({...structuredClone(owned),id:'divergent',answer:keys[(keys.indexOf(owned.answer)+1)%5]});
assert.ok(!examPool(baseline,'all',random).some(c=>c.q.id==='personal-unique'));
const plan=planPmpeExam(initState(),{profile:'historic',difficulty:'Difícil',minutes:240},random);
globalThis.plan=plan;
plan.questions[0]={...plan.questions[0],statement:'Quando ocorre a diplomação dos eleitos?'};
globalThis.render=async kind=>renderExamPdf(plan.questions,{name:'Simulado PMPE',code:'SQ-TESTE',difficulty:'Difícil',profile:'historic',minutes:240,includeSheet:true},kind,deps);
console.log('PASS: 540 questões únicas, 90 por grupo, 30 por nível e distribuição A-E; 96 simulações, cotas, customização, insuficiência, deduplicação e ausência de mutação.');
`,ctx);
for(const kind of ['exam','sheet','key']){
 const path=join(dir,kind+'.pdf');fs.writeFileSync(path,await ctx.render(kind));
 const txt=execFileSync('pdftotext',['-layout',path,'-'],{encoding:'utf8'});
 assert.ok(txt.includes('StudyQuest'),kind);
 assert.equal(txt.includes('Diplomação'),kind==='key');
 if(kind==='exam'){assert.ok(txt.includes('CADERNO DE QUESTÕES'));assert.ok(txt.includes('CARTÃO-RESPOSTA'));assert.ok(!txt.includes('GABARITO COMENTADO'));assert.equal([...txt.matchAll(/QUESTÃO\s+\d+/g)].length,60);assert.ok(txt.includes('PORTUGU')||txt.includes('Língua Portuguesa'));}
 if(kind==='key'){assert.ok(txt.includes('GABARITO COMENTADO'));assert.equal([...txt.matchAll(/QUESTÃO\s+\d+/g)].length,60);for(let i=0;i<60;i++)assert.match(txt,new RegExp('QUESTÃO\\s+'+String(i+1).padStart(2,'0')+'\\s+•\\s+'+ctx.plan.questions[i].answer));}
 if(kind==='sheet'){assert.ok(txt.includes('CARTÃO-RESPOSTA'));assert.ok(!txt.includes('QUESTÃO 01'));}
 console.log('PASS PDF',kind,fs.statSync(path).size,'bytes',path);
}
