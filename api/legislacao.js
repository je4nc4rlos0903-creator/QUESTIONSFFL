// Somente fontes fixas. A função não recebe dados de estudo nem segue redirecionamentos.
const sources={
  "cf": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm",
  "dudh": "https://www.unicef.org/brazil/declaracao-universal-dos-direitos-humanos",
  "cadh": "https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm",
  "eca": "https://www.planalto.gov.br/ccivil_03/leis/l8069.htm",
  "abuso": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869compilado.htm",
  "tortura": "https://www.planalto.gov.br/ccivil_03/leis/l9455.htm",
  "maria": "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm",
  "racismo": "https://www.planalto.gov.br/ccivil_03/leis/l7716compilado.htm",
  "ambiental": "https://www.planalto.gov.br/ccivil_03/leis/l9605.htm",
  "hediondos": "https://www.planalto.gov.br/ccivil_03/leis/l8072compilada.htm",
  "drogas": "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm",
  "pmpe": "https://legislacao-sad.pe.gov.br/Legislacao/html/lei_6_783___16_10_1974.htm",
  "idosa": "https://www.planalto.gov.br/ccivil_03/leis/2003/l10.741compilado.htm",
  "juventude": "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12852.htm"
};
const {createHash}=require('node:crypto');
module.exports=async function(req,res){
 const key=req.query.lei;
 if(req.method!=='GET'||typeof key!=='string'||!Object.hasOwn(sources,key))return res.status(400).json({error:'Fonte inválida'});
 try{
  const r=await fetch(sources[key],{redirect:'error',signal:AbortSignal.timeout(8000)});
  if(!r.ok||!r.headers.get('content-type')?.includes('text/html'))throw Error();
  const bytes=await r.arrayBuffer();
  const utf=new TextDecoder().decode(bytes);
  const html=utf.includes('\ufffd')?new TextDecoder('windows-1252').decode(bytes):utf;
  const text=html.replace(/<(script|style|strike|del)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/\s+/g,' ').trim();
  if(text.length<1500||!/(?:artigo|art\.)\s*1\b/i.test(text)||!/(?:artigo|art\.)\s*2\b/i.test(text))throw Error();
  res.setHeader('Cache-Control','public, max-age=600, s-maxage=3600');
  res.status(200).json({url:sources[key],digest:createHash('sha256').update(text).digest('hex'),at:new Date().toISOString()});
 }catch{res.status(502).json({error:'Fonte indisponível ou texto não reconhecido'})}
};
