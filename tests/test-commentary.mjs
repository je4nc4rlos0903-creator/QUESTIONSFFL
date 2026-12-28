import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const ctx=vm.createContext({assert,console,document:{querySelector:()=>null,querySelectorAll:()=>[]},crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,ArrayBuffer,atob,Blob,URL,Map,Set,JSON,TextEncoder,setTimeout,clearTimeout});
vm.runInContext(['data','commentary'].map(f=>fs.readFileSync(new URL('../src/'+f+'.js',import.meta.url),'utf8')).join('\n'),ctx);
vm.runInContext('('+verify.toString()+')()',ctx);
function verify(){
 const q={statement:'Quando ocorre a diplomação?',answer:'B',alternatives:[{label:'A',content:'<img src=x>'},{label:'B',content:'Após o pleito'}],explanation:'Texto original'};
 const before=JSON.stringify(q);
 assert.equal(new Set(conceptRows.map(r=>r.name)).size,conceptRows.length);
 assert.ok(conceptRows.every(r=>r.text.length>45&&r.name&&r.match));
 const html=guideMarkup(q,'A');
 assert.ok(html.includes('Diplomação')&&html.includes('&lt;img')&&!html.includes('<img'));
 for(const answer of [null,'','X'])assert.equal(guideMarkup({...q,answer}),'');
 assert.equal(guideMarkup({...q,keyIssue:'conflito'}),'');
 assert.equal(JSON.stringify(q),before);
 assert.ok(!guideMarkup({...q,statement:'Renunciar à nacionalidade brasileira.'}).includes('Desincompatibilização'));
 assert.ok(guideMarkup({...q,statement:'Assinale a INCORRETA.'}).includes('exceção'));
 const seq={...q,alternatives:[{label:'A',content:'V – V – F'},{label:'B',content:'V – F – F'}]};
 assert.ok(guideMarkup(seq,'A').includes('II (V → F)'));
 assert.ok(!guideMarkup(seq,'B').includes('divergiu'));
 assert.ok(!guideMarkup(seq,null).includes('divergiu'));
 console.log('PASS',conceptRows.length,'conceitos, comandos, contraste, escape, conflitos e preservação da fonte');
}
