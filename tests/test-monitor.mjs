import assert from 'node:assert/strict';
import handler from '../api/legislacao.js';
const real=globalThis.fetch;
let count=0,norma='CON-1988-10-05',vides={vide:[]};
globalThis.fetch=async(url,args)=>{
 count++;
 assert.equal(args.redirect,'error');
 if(url.includes('unicef.org'))return new Response('indisponível',{headers:{'Content-Type':'text/html'}});
 assert.equal(url,'https://legis.senado.leg.br/dadosabertos/legislacao/579494');
 const doc={id:'579494',identificacao:{norma},publicacoes:{publicacao:[]},vides};
 return Response.json({DetalheDocumento:{Metadados:{Versao:count},documentos:{documento:[doc]}}});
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
 assert.equal(first.data.digest,(await check('cf')).data.digest);
 vides.vide.push({codnormaposterior:'123'});
 assert.notEqual(first.data.digest,(await check('cf')).data.digest);
 norma='Outra';assert.equal((await check('cf')).code,502);
 assert.equal((await check('dudh')).code,502);
 console.log('PASS fontes fixas, diferença, estabilidade, texto incompleto');
}finally{globalThis.fetch=real}
