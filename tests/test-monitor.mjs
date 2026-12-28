import assert from 'node:assert/strict';
import handler from '../api/legislacao.js';
const real=globalThis.fetch;
let count=0,html='<html>Art. 1º Texto de teste Art. 2º '+('regra '.repeat(400))+'</html>';
globalThis.fetch=async(url,args)=>{
 count++;
 assert.equal(args.redirect,'error');
 assert.ok(url.startsWith('https://www.planalto.gov.br/'));
 return new Response(html,{headers:{'Content-Type':'text/html'}});
};
async function check(lei){
 const out={status(x){this.code=x;return this},setHeader(){},json(data){this.data=data}};
 await handler({method:'GET',query:{lei}},out);return out;
}
try{
 for(const key of ['__proto__','https://example.org','constructor',['cf']])assert.equal((await check(key)).code,400);
 assert.equal(count,0);
 const first=await check('cf');assert.equal(first.code,200);
 assert.equal(first.data.digest.length,64);
 html=html.replace('teste','teste novo');
 assert.notEqual(first.data.digest,(await check('cf')).data.digest);
 html='indisponível';assert.equal((await check('cf')).code,502);
 console.log('PASS fontes fixas, diferença, texto incompleto');
}finally{globalThis.fetch=real}
