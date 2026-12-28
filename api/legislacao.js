// Somente fontes fixas. A função não recebe dados de estudo nem segue redirecionamentos.
const sources={
 cf:'579494', cadh:'DEC/678/1992', eca:'LEI/8069/1990', abuso:'LEI/13869/2019',
 tortura:'LEI/9455/1997', maria:'LEI/11340/2006', racismo:'LEI/7716/1989',
 ambiental:'LEI/9605/1998', hediondos:'LEI/8072/1990', drogas:'LEI/11343/2006',
 idosa:'LEI/10741/2003', juventude:'LEI/12852/2013',
 dudh:'https://www.unicef.org/brazil/declaracao-universal-dos-direitos-humanos',
 pmpe:'https://legislacao-sad.pe.gov.br/Legislacao/html/lei_6_783___16_10_1974.htm'
};
const {createHash}=require('node:crypto');
module.exports=async function(req,res){
 const key=req.query.lei;
 if(req.method!=='GET'||typeof key!=='string'||!Object.hasOwn(sources,key))return res.status(400).json({error:'Fonte inválida'});
 const path=sources[key],senate=!path.startsWith('https://');
 const url=senate?'https://legis.senado.leg.br/dadosabertos/legislacao/'+path:path;
 try{
  const r=await fetch(url,{headers:{Accept:senate?'application/json':'text/html'},redirect:'error',signal:AbortSignal.timeout(9500)});
  if(!r.ok)throw Error();
  let text;
  if(senate){
   const docs=(await r.json()).DetalheDocumento?.documentos?.documento;
   const norm=key==='cf'?'CON-1988-10-05':path.replaceAll('/','-')+'-';
   const doc=docs?.find(d=>d.identificacao?.norma?.startsWith(norm));
   if(!doc?.id||!doc.publicacoes)throw Error();
   // Excluir a hora de emissão da API, que muda mesmo sem alteração normativa.
   const events=doc.vides?.vide||[],publications=doc.publicacoes.publicacao||[];
   text=JSON.stringify([doc.id,doc.ementa,doc.dataAtualizacao,events.map(e=>JSON.stringify(e)).sort(),publications.map(e=>JSON.stringify(e)).sort(),doc.disps]);
  }else{
   if(!r.headers.get('content-type')?.includes('text/html'))throw Error();
   const bytes=await r.arrayBuffer();
   const utf=new TextDecoder().decode(bytes);
   const html=utf.includes('\ufffd')?new TextDecoder('windows-1252').decode(bytes):utf;
   text=html.replace(/<(script|style|strike|del)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/\s+/g,' ').trim();
   if(text.length<1500||!/(?:artigo|art\.)\s*1\b/i.test(text)||!/(?:artigo|art\.)\s*2\b/i.test(text))throw Error();
  }
  res.setHeader('Cache-Control','public, max-age=600, s-maxage=3600');
  return res.status(200).json({url,digest:createHash('sha256').update(text).digest('hex'),at:new Date().toISOString()});
 }catch{ /* Erro de consulta não cria uma nova referência. */ }
 res.status(502).json({error:'Fonte indisponível ou texto não reconhecido'});
};
