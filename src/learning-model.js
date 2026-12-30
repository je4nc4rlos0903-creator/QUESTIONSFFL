/* StudyQuest 1.0: deterministic, local learning recommendations.
   The profile additions are optional; no storage schema changes. */
const SQ1_REASONS=[['','Não classificado'],['knowledge','Desconhecimento do conteúdo'],['attention','Desatenção'],['interpretation','Interpretação do enunciado'],['time','Falta de tempo'],['calculation','Erro de cálculo'],['doubt','Dúvida entre alternativas']];
const SQ1_DEFAULTS={scope:'pmpe',minutes:120,days:[1,2,3,4,5,6],examDate:'',autoReview:true,studied:{},laws:{},backupAt:'',weeklyUsed:{}};
function learningPrefs(state=S){
 const p=state.profile?.learning&&typeof state.profile.learning==='object'?state.profile.learning:{};
 const safeObj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
 return {...SQ1_DEFAULTS,...p,scope:p.scope==='personal'?'personal':'pmpe',minutes:Math.min(720,Math.max(15,Math.round(Number(p.minutes)||120))),days:Array.isArray(p.days)?[...new Set(p.days.filter(x=>Number.isInteger(x)&&x>=0&&x<=6))]:SQ1_DEFAULTS.days.slice(),examDate:/^\d{4}-\d{2}-\d{2}$/.test(p.examDate||'')?p.examDate:'',autoReview:p.autoReview!==false,studied:safeObj(p.studied),laws:safeObj(p.laws),weeklyUsed:safeObj(p.weeklyUsed)};
}
function learningDateAdd(value,n){const d=new Date(value+'T12:00:00');d.setDate(d.getDate()+n);return day(d)}
function learningWeek(value=day()){const d=new Date(value+'T12:00:00');return learningDateAdd(value,-((d.getDay()+6)%7))}
function learningTopic(q,scope){
 if(scope==='pmpe')return pmpeTopic(q)?.id||'';
 return 'personal:'+JSON.stringify([studySubject(q),q.topic||'Sem assunto']);
}
function learningValid(q){
 const opts=q?.alternatives?.filter(a=>String(a.content||'').trim())||[];
 return !!q?.statement?.trim()&&q.answer&&q.answer!=='X'&&opts.length>=2&&opts.some(a=>a.label===q.answer)&&new Set(opts.map(a=>a.label)).size===opts.length&&new Set(opts.map(a=>String(a.content).normalize('NFC').toLocaleLowerCase('pt-BR').replace(/\s+/g,' ').trim())).size===opts.length&&!q.keyIssue&&!q.requiresStatement&&!q.ocrIssue&&!q.needsReview&&!q.classification?.needsReview;
}
function learningExcluded(q,state){return (typeof aocpRetired==='function'&&aocpRetired(q))||!!state.flags?.[q.id]?.qualityReport?.open||!learningValid(q)}
function learningPool(state=S,scope=learningPrefs(state).scope){
 const result=[],ids=new Set(),refs=new Set(),fingerprints=new Map(),conflict=new Set();
 const owned=state.questions||[];
 for(const q of owned){const f=questionFingerprint(q);if(!f)continue;const answer=questionAnswerIdentity(q);if(fingerprints.has(f)&&fingerprints.get(f)!==answer)conflict.add(f);else fingerprints.set(f,answer)}
 const seen=new Set();
 for(const q of owned){
  ids.add(q.id);if(q.catalogId)refs.add(q.catalogId);
  const topic=learningTopic(q,scope),fp=questionFingerprint(q);
  if(!topic||learningExcluded(q,state)||(fp&&(conflict.has(fp)||seen.has(fp))))continue;
  if(fp)seen.add(fp);result.push({q,topic,owned:true});
 }
 if(scope==='pmpe')for(const q of PMPE_CATALOG){
  const topic=learningTopic(q,scope);if(!topic||ids.has(q.id)||refs.has(q.catalogId)||learningExcluded(q,state))continue;
  const fp=questionFingerprint(q);if(fp&&(fingerprints.has(fp)||seen.has(fp)))continue;
  if(fp)seen.add(fp);result.push({q,topic,owned:false});
 }
 return result;
}
function learningProgress(state=S,scope=learningPrefs(state).scope,pool=learningPool(state,scope)){
 const hist=attemptHistoryIndex(state.attempts),rows=new Map();
 function add(key,name,subject,group){if(!rows.has(key))rows.set(key,{key,name,subject,group,available:0,owned:0,solved:0,correct:0,wrong:0,due:0,pending:0,attempted:0,rawCorrect:0,rawWrong:0});return rows.get(key)}
 if(scope==='pmpe')for(const t of PMPE_TOPICS)add(t.id,t.title,t.subject,t.group);
 for(const item of pool){const {q,topic,owned}=item,r=scope==='pmpe'?rows.get(topic):add(topic,q.topic||'Sem assunto',studySubject(q),studySubject(q));if(!r)continue;r.available++;if(owned)r.owned++}
 // Counts of distinct graded questions, not number of repetitive attempts.
 // Include excluded/ungraded items in the bank counts, but not the learning quota.
 for(const q of state.questions||[]){const topic=learningTopic(q,scope);if(!topic)continue;
  const r=scope==='pmpe'?rows.get(topic):add(topic,q.topic||'Sem assunto',studySubject(q),studySubject(q));if(!r)continue;
  const h=hist.get(q.id);if(h?.latest)r.attempted++;
  if(h?.graded){r.solved++;if(h.graded.correct===true)r.correct++;else r.wrong++}
  r.rawCorrect+=h?.correct||0;r.rawWrong+=h?.wrong||0;
  if(state.reviews?.[q.id]?.due&&state.reviews[q.id].due<=day())r.due++;
  if(isErrorPending(q.id,hist,state.flags))r.pending++;
 }
 return [...rows.values()].map(r=>({...r,rate:r.solved?Math.round(r.correct/r.solved*100):null,estimated:(r.correct+2)/(r.solved+4),studied:!!learningPrefs(state).studied[r.key]}));
}
function learningSeed(s){let n=2166136261;for(const c of String(s))n=Math.imul(n^c.charCodeAt(0),16777619);return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
function learningRecommendation(state=S,options={}){
 const prefs=learningPrefs(state),scope=options.scope||prefs.scope,today=options.date||day(),pool=options.pool||learningPool(state,scope);
 const progress=learningProgress(state,scope,pool),rows=new Map(progress.map(r=>[r.key,r])),hist=attemptHistoryIndex(state.attempts);
 const candidates=pool.filter(c=>!options.topic||c.topic===options.topic);
 const max=Math.min(candidates.length,Math.max(0,Math.floor(Number(options.count??30))));
 const rng=learningSeed(options.seed||today+'|'+scope),seenFacts=new Set(),topicUse=new Map(),chosen=[],used=new Set(),seenWeekly=new Set(options.exclude||[]);
 const reason=c=>{
  const h=hist.get(c.q.id),due=state.reviews?.[c.q.id]?.due;
  if(due&&due<=today)return 'review';
  if(isErrorPending(c.q.id,hist,state.flags))return 'error';
  if(!h?.graded)return 'new';
  return 'practice';
 };
 const measures=candidates.map(c=>({...c,reason:reason(c),rand:rng()}));
 // Review and error work comes first, but topic diversity and prior facts
 // reduce repeatedly answering the same rule with a slightly different stem.
 const quotas={review:Math.ceil(max*.28),error:Math.ceil(max*.27)};
 function pick(forced=null){
  let best=null,bestScore=-Infinity;
  for(const c of measures){if(used.has(c.q.id)||(forced&&c.reason!==forced))continue;
   const r=rows.get(c.topic),facts=c.q.practiceFactIds||[],repeated=facts.filter(f=>seenFacts.has(f)).length;
   const priority=options.weekly?({new:75,practice:28,error:12,review:12}[c.reason]):({review:90,error:72,new:44,practice:8}[c.reason]);
   const score=priority+(1-(r?.estimated??.5))*65-(topicUse.get(c.topic)||0)*18-repeated*95+(seenWeekly.has(c.q.id)?-160:0)+c.rand*8;
   if(score>bestScore){best=c;bestScore=score}
  }
  if(!best)return false;
  chosen.push(best);used.add(best.q.id);topicUse.set(best.topic,(topicUse.get(best.topic)||0)+1);for(const f of best.q.practiceFactIds||[])seenFacts.add(f);return true;
 }
 if(!options.weekly){for(const key of ['review','error'])for(let i=0;i<quotas[key]&&chosen.length<max;i++)if(!pick(key))break}
 while(chosen.length<max&&pick()){}
 const counts={review:0,error:0,new:0,practice:0};for(const c of chosen)counts[c.reason]++;
 return {chosen,counts,progress,scope,requested:Number(options.count??30)};
}
function learningDaily(state=S,asOf=day()){
 const prefs=learningPrefs(state),byId=new Map(state.questions.map(q=>[q.id,q])),scopedAttempts=state.attempts.filter(a=>byId.has(a.qid)&&learningTopic(byId.get(a.qid),prefs.scope)),recent=scopedAttempts.filter(a=>Number.isFinite(a.time)&&a.time>=15&&a.time<=600).slice(-60).map(a=>a.time).sort((a,b)=>a-b);
 const median=recent.length>=10?recent[Math.floor(recent.length/2)]:120,unit=Math.max(1,Math.ceil(median*1.3/60));
 const already=scopedAttempts.filter(a=>attemptDay(a.at)===asOf).length;
 const target=Math.min(180,Math.max(1,Math.floor(prefs.minutes/unit))),todayActive=prefs.days.includes(new Date(asOf+'T12:00:00').getDay())&&(!prefs.examDate||asOf<=prefs.examDate);
 const pool=learningPool(state,prefs.scope),count=todayActive?Math.max(0,target-already):0;
 const plan=learningRecommendation(state,{scope:prefs.scope,date:asOf,count,pool});
 const days=Array.from({length:7},(_,i)=>{const date=learningDateAdd(asOf,i),active=prefs.days.includes(new Date(date+'T12:00:00').getDay()),after=!!prefs.examDate&&date>prefs.examDate;return {date,active:active&&!after,count:active&&!after?target:0}});
 return {...plan,days,target,already,unit,minutes:prefs.minutes,todayActive,remaining:count};
}
function learningCompareWeeks(state=S,today=day()){
 const start=learningWeek(today),prev=learningDateAdd(start,-7),end=learningDateAdd(start,6);
 const week=(a,b)=>{const arr=state.attempts.filter(x=>{const d=attemptDay(x.at);return d>=a&&d<=b});return {...score(arr),days:new Set(arr.map(x=>attemptDay(x.at))).size,seconds:arr.reduce((s,x)=>s+Math.max(0,Number(x.time)||0),0)}};
 return {current:week(start,end),previous:week(prev,learningDateAdd(start,-1)),start,prev};
}
function learningErrorCards(state=S){
 const hist=attemptHistoryIndex(state.attempts);
 return state.questions.filter(q=>isErrorPending(q.id,hist,state.flags)&&learningValid(q)).sort((a,b)=>Number(!!state.reviews[b.id]?.due&&state.reviews[b.id].due<=day())-Number(!!state.reviews[a.id]?.due&&state.reviews[a.id].due<=day())||(hist.get(b.id)?.wrong||0)-(hist.get(a.id)?.wrong||0)||a.id.localeCompare(b.id));
}
function learningLegalPack(q){if(isConstitutionQuestion(q))return 'cf';if(q.legalPack&&PMPE_LEGAL_RULES.some(p=>p[0]===q.legalPack))return q.legalPack;const t=pmpeTopic(q);return t?.id.startsWith('dc')?'cf':PMPE_LEGAL_RULES.find(p=>p[2]===t?.id)?.[0]||''}
function learningLegalMatches(q,pack,provision=''){
 if(learningLegalPack(q)!==pack)return false;if(!provision)return true;
 if(q.legalProvision===provision)return true;
 const match=String(provision).match(/^Art\.\s*(\d+)/i),ref=String(q.legalProvision||q.sourceRef||q.statement||'');
 if(!match)return false;
 return new RegExp('(?:Art\\.?|Artigo)\\s*'+match[1]+'(?!\\d)','i').test(ref);
}
