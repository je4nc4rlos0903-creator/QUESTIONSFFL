/* PMPE training exam: official discipline counts, optional qualitative historic profile.
   Difficulty labels are not AOCP psychometric measurements. */
const EXAM_HISTORIC=[
 [['Leitura e gêneros',3,['pt01','pt02']],['Língua e reescrita',7,PMPE_TOPICS.filter(t=>t.id.startsWith('pt')&&!['pt01','pt02'].includes(t.id)).map(t=>t.id)]],
 [['Colonização e cidades',1,['hi01','hi03']],['Açúcar e domínio neerlandês',1,['hi02','hi04']],['Resistência e história afro-brasileira',6,['hi05','hi08']],['República',1,['hi06']],['Cultura',1,['hi07']]],
 [['Lógica e diagramas',8,['rl01','rl02','rl03']],['Contagem e probabilidade',2,['rl04']]],
 [['Internet e serviços',2,['in01','in02']],['Segurança',1,['in03']],['Armazenamento e arquivos',2,['in04','in05']],['Windows',1,['in06']],['Office e LibreOffice',4,['in07']]],
 [['Princípios',1,['dc01']],['Direitos e garantias',2,['dc02']],['Estado e administração',1,['dc03']],['Poderes e jurisprudência',3,['dc04','dc06']],['Defesa e segurança',3,['dc05']]],
 [['Direitos humanos',2,['dh01','dh02','dh03','dh04','dh05']],['Estatuto militar',2,['dh14']],['Legislação especial',5,['dh06','dh07','dh08','dh09','dh10','dh11','dh12','dh13','dh15','dh16']],['Jurisprudência',1,['dh18']]]
];
function examAllocate(total,weights){
 const sum=weights.reduce((a,b)=>a+b,0);if(!sum)return weights.map(()=>0);
 const raw=weights.map(w=>total*w/sum),out=raw.map(Math.floor);
 const order=raw.map((v,i)=>[v-out[i],i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);
 for(let left=total-out.reduce((a,b)=>a+b,0),i=0;i<left;i++)out[order[i][1]]++;
 return out;
}
function examDifficulty(value){return value==='Médio'?'Média':EXAM_LEVELS.includes(value)?value:null}
function examEligible(q,historical=false){
 if(!historical&&typeof aocpRetired==='function'&&aocpRetired(q))return null;
 const t=pmpeTopic(q),level=examDifficulty(q.difficulty);
 if(!t||!level||q.type!=='MC'||!keys.includes(q.answer)||!String(q.statement||'').trim()||q.alternatives?.length!==5)return null;
 if(q.alternatives.some(a=>!keys.includes(a.label)||!String(a.content||'').trim())||new Set(q.alternatives.map(a=>a.label)).size!==5||new Set(q.alternatives.map(a=>String(a.content).trim())).size!==5)return null;
 // Do not export missing visual stimuli. Original text included in the stem is allowed.
 if(!q.image&&/\b(?:figura|imagem|gr[áa]fico|tirinha|mapa|charge|ilustra[çc][ãa]o)\s+(?:abaixo|acima|a seguir|ao lado|anexa)\b/i.test(q.statement))return null;
 if(q.image&&!/^data:image\/(?:jpeg|png);base64,/i.test(q.image))return null;
 if(q.classification?.needsReview||q.needsReview||q.keyIssue||q.requiresStatement||q.ocrIssue)return null;
 return {t,level};
}
function examPool(state,source='all',random=Math.random){
 const original=state.questions||[];
 const owned=typeof refreshSelection==='function'&&!state.session&&original.length?refreshSelection(state,original.map(q=>q.id)):original;
 const byId=new Map(owned.map(q=>[q.id,q])),byRef=new Map(owned.filter(q=>q.catalogId).map(q=>[q.catalogId,q])),exact=new Map(),conflict=new Set();
 for(const q of owned){const f=questionFingerprint(q);if(!f)continue;const prior=exact.get(f);if(prior&&questionAnswerIdentity(prior)!==questionAnswerIdentity(q))conflict.add(f);else if(!prior)exact.set(f,q)}
 const candidates=[],seen=new Set(),seenIds=new Set(),attempts=new Set((state.attempts||[]).map(a=>a.qid));
 function add(q,kind){
  const info=examEligible(q);if(!info||seenIds.has(q.id)||state.flags?.[q.id]?.qualityReport?.open)return;
  const f=questionFingerprint(q);if(f&&(seen.has(f)||conflict.has(f)))return;
  seenIds.add(q.id);if(f)seen.add(f);
  candidates.push({q,kind,...info,attempted:attempts.has(q.id),rank:random()});
 }
 if(source!=='catalog'&&source!=='aocp')for(const q of owned)add(q,'personal');
 const templates=typeof AOCP_BANK==='undefined'?PMPE_CLASSIFIED_CATALOG:source==='aocp'?AOCP_BANK:AOCP_BANK.concat(PMPE_CLASSIFIED_CATALOG);
 if(source!=='personal')for(const item of templates){
  const owner=byId.get(item.id)||byRef.get(item.catalogId)||exact.get(questionFingerprint(item));
  if(owner){
   if(source==='aocp'&&(owner.id!==item.id||owner.statement!==item.statement||owner.answer!==item.answer||JSON.stringify(owner.alternatives)!==JSON.stringify(item.alternatives)))continue;
   const prior=typeof previousCatalog!=='undefined'&&previousCatalog.get(item);
   if(questionAnswerIdentity(owner)===questionAnswerIdentity(item)||prior&&owner.id===prior.id&&owner.statement===prior.statement&&owner.answer===prior.answer&&JSON.stringify(owner.alternatives)===JSON.stringify(prior.alternatives))add(owner,'personal');
  }
  else add(item,'catalog');
 }
 return candidates;
}
// Max-flow assigns level/topic quotas exactly whenever the available items permit it.
// Three level nodes and at most 18 topic buckets; no external dependency.
function examTopicFlow(goals,target,capacity){
 const levels=goals.length,buckets=target.length,sink=levels+buckets+1,n=sink+1;
 const r=Array.from({length:n},()=>Array(n).fill(0));
 for(let l=0;l<levels;l++){r[0][1+l]=goals[l];for(let b=0;b<buckets;b++)r[l+1][1+levels+b]=capacity[l][b]}
 for(let b=0;b<buckets;b++)r[1+levels+b][sink]=target[b];
 while(true){
  const prev=Array(n).fill(-1),queue=[0];prev[0]=0;
  for(let at=0;at<queue.length&&prev[sink]===-1;at++)for(let v=1;v<n;v++)if(prev[v]===-1&&r[queue[at]][v]>0){prev[v]=queue[at];queue.push(v)}
  if(prev[sink]===-1)break;
  let amount=Infinity;for(let v=sink;v!==0;v=prev[v])amount=Math.min(amount,r[prev[v]][v]);
  for(let v=sink;v!==0;v=prev[v]){r[prev[v]][v]-=amount;r[v][prev[v]]+=amount}
 }
 return capacity.map((row,l)=>row.map((cap,b)=>cap-r[1+l][1+levels+b]));
}
function planPmpeExam(state,config={},random=Math.random){
 const counts=config.counts||PMPE_GROUPS.map(()=>10),difficulty=config.difficulty||'mixed',profile=config.profile||'edital',weights=config.mix||[3,5,2];
 if(counts.length!==6||counts.some(n=>!Number.isInteger(n)||n<0||n>100)||!counts.some(Boolean)||counts.reduce((a,b)=>a+b,0)>180)return {ok:false,error:'Informe de 1 a 180 questões no total, até 100 por grupo.'};
 if(!['mixed',...EXAM_LEVELS].includes(difficulty)||!['edital','historic'].includes(profile)||!['all','personal','catalog','aocp'].includes(config.source||'all')||(difficulty==='mixed'&&(weights.length!==3||weights.some(n=>!Number.isFinite(n)||n<0)||!weights.some(Boolean))))return {ok:false,error:'Configuração inválida.'};
 const pool=examPool(state,config.source||'all',random),rows=[],selected=[],shortages=[],deviations=[];
 const avoid=new Set(config.avoidIds||[]),weak=new Map();
 if(config.adaptWeak){
  const byId=new Map(state.questions.map(q=>[q.id,q])),history=attemptHistoryIndex(state.attempts);
  for(const [qid,h] of history){const t=byId.has(qid)?pmpeTopic(byId.get(qid)):null;if(!t||!h.graded)continue;const a=weak.get(t.id)||{c:0,w:0};if(h.graded.correct)a.c++;else a.w++;weak.set(t.id,a)}
 }
 PMPE_GROUPS.forEach(([group],g)=>{
  const total=counts[g],goals=examAllocate(total,difficulty==='mixed'?weights:EXAM_LEVELS.map(x=>+(x===difficulty)));
  const list=pool.filter(c=>c.t.group===group),capacity=EXAM_LEVELS.map(l=>list.filter(c=>c.level===l).length);
  const row={group,count:total,levels:goals,capacity,topics:{}};rows.push(row);
  goals.forEach((n,i)=>{if(n>capacity[i])shortages.push(group+' / '+EXAM_LEVELS[i]+': precisa de '+n+', há '+capacity[i]+'.')});
  if(!total||goals.some((n,i)=>n>capacity[i]))return;
  const buckets=profile==='historic'?EXAM_HISTORIC[g]:PMPE_TOPICS.filter(t=>t.group===group).map(t=>[t.title,1,[t.id]]);
  const target=profile==='historic'?examAllocate(total,buckets.map(b=>b[1])):buckets.map(()=>Math.ceil(total/buckets.length)),used=buckets.map(()=>0),chosen=[],chosenIds=new Set(),subtopics=new Set(),factsUsed=new Set(),topicUses=new Map(),left=goals.slice();
  const bucketOf=c=>buckets.findIndex(b=>b[2].includes(c.t.id));
  const caps=EXAM_LEVELS.map(l=>buckets.map((_,b)=>list.filter(c=>c.level===l&&bucketOf(c)===b).length));
  const quotas=profile==='historic'?examTopicFlow(goals,target,caps):null;
  // Preserve a maximum feasible historical topic allocation before filling residual level quotas.
  for(let k=0;k<total;k++){
   const remaining=list.filter(c=>!chosenIds.has(c.q.id)),available=EXAM_LEVELS.map(l=>remaining.filter(c=>c.level===l).length);
   const slots=quotas?quotas.flatMap((row,l)=>row.map((n,b)=>({l,b,n,slack:caps[l][b]-n}))).filter(s=>s.n>0).sort((a,b)=>a.slack-b.slack||b.n-a.n):[];
   const slot=slots[0],li=slot?slot.l:left.map((n,i)=>({i,n,slack:available[i]-n})).filter(x=>x.n>0).sort((a,b)=>a.slack-b.slack||b.n-a.n)[0].i;

   const score=c=>{
    const b=bucketOf(c),deficit=b<0?0:target[b]-used[b];
    const concept=c.q.subtopic?c.t.id+'|'+c.q.subtopic:null;
    const repeated=(c.q.practiceFactIds||[]).filter(f=>factsUsed.has(f)).length;
    const history=weak.get(c.t.id),need=config.adaptWeak?(1-(history?((history.c+2)/(history.c+history.w+4)):.5))*100:0;
    return (c.q.aocpRef&&!c.attempted?230:0)+(deficit>0?1000+deficit*15:0)+need-(avoid.has(c.q.id)?600:0)-repeated*110+(concept&&!subtopics.has(concept)?80:0)-(topicUses.get(c.t.id)||0)*25+(config.preferNew!==false&&!c.attempted?15:0)+(c.kind==='personal'&&/\bAOCP\b/i.test(c.q.board||'')?4:0)+c.rank;
   };
   let best=null,bestScore=-Infinity;
   for(const c of remaining){if(c.level!==EXAM_LEVELS[li]||(slot&&bucketOf(c)!==slot.b))continue;const value=score(c);if(value>bestScore){best=c;bestScore=value}}

   if(!best)throw Error('Cota de dificuldade inconsistente');
   left[li]--;chosenIds.add(best.q.id);chosen.push(best);
   const b=bucketOf(best);if(b>=0){used[b]++;caps[li][b]--;if(slot)quotas[li][b]--;}
   for(const f of best.q.practiceFactIds||[])factsUsed.add(f);
   if(best.q.subtopic)subtopics.add(best.t.id+'|'+best.q.subtopic);
   topicUses.set(best.t.id,(topicUses.get(best.t.id)||0)+1);
  }
  row.topics=Object.fromEntries(topicUses);
  row.buckets=buckets.map((b,i)=>({label:b[0],target:target[i],actual:used[i]}));
  if(profile==='historic'&&row.buckets.some(b=>b.target!==b.actual))deviations.push(group+': perfil de temas ajustado à disponibilidade, mantendo a dificuldade.');
  // Keep disciplines together; randomize question order inside each discipline.
  selected.push(...chosen.sort((a,b)=>a.rank-b.rank));
 });
 return {ok:!shortages.length,rows,shortages,deviations,questions:shortages.length?[]:selected.map(c=>c.q),catalogIds:shortages.length?[]:selected.filter(c=>c.kind==='catalog').map(c=>c.q.id),profile,difficulty,minutes:Math.min(600,Math.max(0,Math.floor(Number(config.minutes)||0))),counts};
}
