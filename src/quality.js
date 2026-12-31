/* Non-destructive quality triage. Similarity is a hint, never a merge or proof
   of a wrong answer. No network or automatic legal/semantic claims. */
const SQ1_QUALITY_LABELS={law:'Mudança legislativa a conferir',invalid:'Estrutura inválida',key:'Gabarito ausente ou inconsistente',ambiguous:'Alternativas repetidas',conflict:'Gabaritos divergentes',duplicate:'Repetição exata',similar:'Texto semelhante',source:'Fonte / extração para conferir',classification:'Classificação incompleta',difficulty:'Dificuldade para reavaliar',report:'Sinalização pessoal'};
function qualityOptionIdentity(s){return String(s||'').normalize('NFC').replace(/\s+/g,' ').trim().toLocaleLowerCase('pt-BR')}
function qualityShingles(q){
 // Deliberately skip media-dependent stems and known templated rule drills:
 // those have explicit practiceFactIds, not accidental duplicate questions.
 if(!q.statement||q.image||q.practiceFactIds?.length||/\b(?:imagem|figura|tabela|gr[áa]fico|charge|mapa|tirinha)\b/i.test(q.statement))return [];
 const words=normalize(q.statement).match(/[a-z0-9]+/g)||[];
 if(words.length<10||words.length>240)return [];
 const s=new Set();for(let i=0;i<words.length-2;i++)s.add(words.slice(i,i+3).join(' '));
 return [...s];
}
function qualityHash(x){let n=2166136261;for(const c of x)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0}
function qualitySimilarity(a,b){if(!a.length||!b.length)return 0;const lookup=new Set(a),same=b.filter(x=>lookup.has(x)).length;return same/(a.length+b.length-same)}
function qualityAudit(state=S,includeCatalog=false){
 const known=new Set(state.questions.flatMap(q=>[q.id,q.catalogId]).filter(Boolean));
 const list=[...state.questions.map(q=>({q,owned:true})),...(includeCatalog?PMPE_CATALOG.filter(q=>!known.has(q.id)).map(q=>({q,owned:false})):[])];
 const history=attemptHistoryIndex(state.attempts),issues=new Map(),exact=new Map(),buckets=new Map(),related=new Map();let compared=0;
 const record=(q,type,reason,peer=null)=>{
  let row=issues.get(q.id);if(!row){row={id:q.id,issues:[],peers:[]};issues.set(q.id,row)}
  if(!row.issues.some(i=>i.type===type&&i.reason===reason))row.issues.push({type,reason});
  if(peer&&row.peers.length<4&&!row.peers.includes(peer))row.peers.push(peer);
 };
 for(const {q,owned} of list){
  const opts=q.alternatives?.filter(a=>String(a.content||'').trim())||[],h=history.get(q.id),flag=state.flags?.[q.id];
  if(!String(q.statement||'').trim()||opts.length<2||new Set(opts.map(a=>a.label)).size!==opts.length||opts.some(a=>!keys.includes(a.label)))record(q,'invalid','Enunciado, quantidade ou rótulo de alternativa inválido.');
  if(!q.answer)record(q,'key','Sem resposta confirmada.');
  else if(q.answer!=='X'&&!opts.some(a=>a.label===q.answer))record(q,'key','O gabarito não corresponde a uma alternativa preenchida.');
  if(opts.length>1&&new Set(opts.map(a=>qualityOptionIdentity(a.content))).size<opts.length)record(q,'ambiguous','Há alternativas textualmente idênticas; confira se uma imagem ou fórmula está faltando.');
  if(state.profile?.learning?.watch&&(state.profile.learning.watch[learningLegalPack(q)]?.changed||state.profile.learning.watch['texto-'+learningLegalPack(q)]?.changed))record(q,'law','Mudança na fonte. Confira esta questão e seus flashcards antes de memorizar.');
  if(typeof contentRecentLaw==='function'&&contentRecentLaw(q))record(q,'law','A fonte constitucional consultada registra emenda de 2026 neste artigo. Confira o recorte e a resposta.');
  const stated=String(q.explanation||'').match(/^\s*gabarito\s*[:–-]?\s*([A-E])\b/i);
  if(stated&&q.answer&&stated[1].toUpperCase()!==q.answer)record(q,'key','A letra do comentário diverge do gabarito.');
  if(q.keyIssue)record(q,'key',String(q.keyIssue));
  if(q.ocrIssue||q.requiresStatement||q.confidence==='low'&&!q.reviewed)record(q,'source','A extração tem sinalização de incerteza. Confira o PDF original.');
  if(q.sourceUrl&&!safeSourceUrl(q.sourceUrl))record(q,'source','Link de origem inválido.');
  if(q.legalPack&&(!q.sourceUrl||!q.legalProvision))record(q,'source','Referência jurídica incompleta.');
  if(!q.subject||!q.topic||q.classification?.needsReview||q.needsReview)record(q,'classification','Matéria, assunto ou classificação precisa de conferência.');
  if(owned&&flag?.qualityReport?.open)record(q,'report',String(flag.qualityReport.reason||'Questão sinalizada pelo estudante.'));
  // Personal history is not a population difficulty calibration.
  if(h&&h.correct+h.wrong>=6){
   const rate=h.correct/(h.correct+h.wrong);
   if(q.difficulty==='Fácil'&&rate<=.33||q.difficulty==='Difícil'&&rate>=.9)record(q,'difficulty','Seu histórico de pelo menos seis tentativas diverge do nível estimado. Não alteramos a dificuldade.');
  }
  const fp=questionFingerprint(q);
  if(fp){
   const prior=exact.get(fp);
   if(prior){const type=questionAnswerIdentity(prior)===questionAnswerIdentity(q)?'duplicate':'conflict',why=type==='duplicate'?'Enunciado e alternativas idênticos; confirme a origem.':'Mesmo conteúdo, mas gabaritos diferentes. Nenhuma resposta foi alterada.';record(q,type,why,prior.id);record(prior,type,why,q.id)}
   else exact.set(fp,q);
  }
  if(q.practiceFactIds?.length)for(const f of q.practiceFactIds){related.set(f,(related.get(f)||0)+1)}
  const tokens=qualityShingles(q);
  if(tokens.length){
   const sig=tokens.map(t=>[qualityHash(t),t]).sort((a,b)=>a[0]-b[0]).slice(0,6).map(t=>t[0]),candidates=new Map();
   for(const band of sig){const key=String(band),bucket=buckets.get(key)||[];for(const prior of bucket)candidates.set(prior.q.id,prior);if(bucket.length<16){bucket.push({q,tokens});buckets.set(key,bucket)}}
   let hits=0;for(const {q:prior,tokens:pt} of candidates.values()){if(hits>=3)break;compared++;if(Math.min(tokens.length,pt.length)/Math.max(tokens.length,pt.length)<.72)continue;const sim=qualitySimilarity(tokens,pt);if(sim>=.82&&questionFingerprint(prior)!==fp){const why='Enunciado semelhante (≥82% de trigramas em comum). Compare alternativas e contexto.';record(q,'similar',why,prior.id);record(prior,'similar',why,q.id);hits++}}
  }
 }
 const source=new Map(list.map(x=>[x.q.id,x])),rows=[...issues.values()].map(r=>({...r,...source.get(r.id)}));
 const stats=Object.fromEntries(Object.keys(SQ1_QUALITY_LABELS).map(k=>[k,rows.filter(r=>r.issues.some(i=>i.type===k)).length]));
 const severity=r=>r.issues.some(i=>['invalid','key','ambiguous','conflict','report'].includes(i.type))?0:r.issues.some(i=>['source','classification'].includes(i.type))?1:2;
 rows.sort((a,b)=>severity(a)-severity(b)||Number(b.owned)-Number(a.owned)||String(a.id).localeCompare(String(b.id)));
 return {total:list.length,rows,stats,related:[...related.values()].filter(n=>n>1).length,compared,at:now(),includeCatalog};
}

// Bottom-k MinHash on character shingles. Limit buckets for repeated templates.
// Only incoming items are indexed. A match never changes the reuse decision.
function qualityNearImports(incoming,existing,items){
 const buckets=new Map(),matches=new Set();
 function scan(q,i){
  if(i>=0&&items[i].kind!=='new')return;
  if(!q.statement||q.image||q.practiceFactIds?.length||!questionFingerprint(q))return;
  const stem=normalize(q.statement).replace(/(\p{L})-\s+(\p{L})/gu,'$1$2').replace(/\s+/g,' ').trim();
  if(stem.length<100||stem.length>2400||stem.split(' ').length<15)return;
  const opts=q.alternatives.map(a=>qualityOptionIdentity(a.content)).filter(Boolean).sort();
  const text=[stem,...opts].join('|');
  if(text.length>4000)return;
  const tokens=new Set();
  for(let j=0;j<=text.length-5;j++)tokens.add(text.slice(j,j+5));
  if(tokens.size<85)return;
  const sig=Array.from(tokens,qualityHash).sort((a,b)=>a-b).slice(0,6);
  const seen=new Set();
  for(const hash of sig){
   const bucket=buckets.get(hash)||[];
   for(const prior of bucket){
    if(seen.has(prior.i))continue;
    seen.add(prior.i);
    if(Math.min(tokens.size,prior.size)<.9*Math.max(tokens.size,prior.size))continue;
    let common=0;
    for(const token of tokens)if(prior.tokens.has(token))common++;
    if(common/(tokens.size+prior.size-common)>=.90)matches.add(i<0?prior.i:i);
   }
   if(i>=0&&bucket.length<12){
    bucket.push({i,tokens,size:tokens.size});buckets.set(hash,bucket);
   }
  }
 }
 incoming.forEach(scan);
 if(buckets.size)for(const q of existing)scan(q,-1);
 for(const i of matches)items[i].kind='similar';
}
