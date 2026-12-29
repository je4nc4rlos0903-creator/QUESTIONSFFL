// O último resultado de cada questão pesa uma vez. O indicador não estima aprovação.
function masteryScore(list,today=Date.now()){
 const first=new Map(),latest=new Map(),repeats=[];
 for(const a of list){
  if(first.has(a.qid))repeats.push(a);else first.set(a.qid,a);
  latest.set(a.qid,a);
 }
 const safe=a=>a.correct&&!a.guessed,ratio=xs=>xs.filter(safe).length/Math.max(1,xs.length);
 const unique=[...latest.values()],initial=ratio([...first.values()]),repeat=ratio(repeats);
 const risk=unique.length>=3&&repeats.length>=3&&repeat>=.75&&repeat-initial>=.3;
 let score=0;
 for(const a of unique){
  const days=Math.max(0,(today-Date.parse(a.at))/86400000)||0;
  const speed=a.time>0&&a.time<4?.85:a.time>180?.95:1;
  if(safe(a))score+=100*[.84,.94,1][a.level]*speed*Math.max(.55,1-days/100);
 }
 const value=unique.length?Math.round(score/unique.length*(risk?.8:1)):null;
 const recent=list.slice(-10),hit=ratio(recent);
 const level=recent.length<3||risk||hit<.5?0:hit<.8||unique.length<6?1:2;
 return {value,level,risk,total:list.length,distinct:unique.length,first:Math.round(initial*100),repeat:Math.round(repeat*100),safe:unique.filter(safe).length};
}
function masteryMap(state=S){
 const topics=new Map(PMPE_TOPICS.map(t=>[t.id,[]])),refs=new Map(),byId=new Map(state.questions.map(q=>[q.id,q]));
 const groups=new Map(PMPE_GROUPS.map(g=>[g[0],[]]));
 const attempts=state.attempts.filter(a=>typeof a.correct==='boolean').slice().sort((a,b)=>Date.parse(a.at)-Date.parse(b.at));
 for(const a of attempts){
  const q=byId.get(a.qid);if(!q||learningExcluded(q,state)||!pmpeCfQuestionAllowed(q))continue;
  const record={...a,level:EXAM_LEVELS.includes(q.difficulty)?EXAM_LEVELS.indexOf(q.difficulty):1};
  const t=pmpeTopic(q);
  if(t){topics.get(t.id).push(record);groups.get(t.group).push(record)}
  const law=q.cfTitle?'cf':learningLegalPack(q);if(!law)continue;
  const parts=String(q.legalProvision||q.sourceRef||'').match(/\bart(?:igo|\.)?\s*\d+[º°]?(?:-[a-z])?(?:,\s*(?:§\s*\d+[º°]?|[IVXLCDM]+\b|caput|parágrafo único))*/gi)||[];
  for(const part of new Set(parts)){
   const name=law.toUpperCase()+' · '+part;
   if(!refs.has(name))refs.set(name,[]);
   refs.get(name).push(record);
  }
 }
 const rows=PMPE_TOPICS.map(t=>({...t,...masteryScore(topics.get(t.id))}));
 return {rows,groups,refs};
}
function masteryLine(label,m){
 return '<div class="master-line"><strong>'+esc(label)+'</strong><small>'+(m.distinct?m.value+'% · '+m.safe+'/'+m.distinct+' seguras':'Sem tentativas')+'</small><progress max="100" value="'+(m.value||0)+'"></progress></div>';
}
function masteryPage(){
 const {rows,groups,refs}=masteryMap();
 const focus=rows.slice().sort((a,b)=>(b.risk-a.risk)||((a.value??65)-(b.value??65))||a.distinct-b.distinct)[0];
 return pageHead('Mapa de domínio','Estimativa por assunto do edital PMPE. O nível é recalculado a cada novo bloco.',btn('Controle de qualidade','master-quality','flag'))+
 '<section class="panel stack"><small>PRIORIDADE DE HOJE</small><h2>'+esc(focus.title)+'</h2><p>'+esc(focus.group)+' · '+(focus.risk?'Teste de retenção':focus.distinct?'Reforço':'Diagnóstico inicial')+'</p>'+
 (S.session?btn('Retomar sessão','resume','arrow'):seriesButton('Treinar 10 · '+SERIES_LEVELS[focus.level],'adaptive',focus.id,'primary'))+
 '<details><summary>Como interpretar o mapa</summary><p>Conta a última tentativa de cada questão válida. Erros e chutes valem zero. O acerto seguro vale até 84, 94 ou 100 pontos conforme a dificuldade. O indicador diminui com os dias sem revisão, tempos abaixo de 4 s ou acima de 3 min e possível memorização. Amostras pequenas são provisórias.</p><p>O nível usa até dez respostas recentes. Abaixo de 50% ou com menos de três tentativas, começa no fácil. Com 80% e seis questões diferentes, chega ao difícil. O treino prioriza inéditas e pode completar com outras faixas.</p></details></section>'+
 [...groups].map(([g,xs])=>'<details class="panel stack">'+
 '<summary>'+esc(g)+' · '+(xs.length?masteryScore(xs).value+'%':'Sem dados')+'</summary>'+
 rows.filter(r=>r.group===g).map(r=>'<article class="master-row">'+masteryLine(r.title,r)+
 (r.risk?'<p class="callout">Possível memorização · '+r.first+'% na primeira tentativa e '+r.repeat+'% nas repetições. Confirme em outras questões.</p>':'')+
 seriesButton((r.risk?'Testar retenção':'Treinar')+' · '+SERIES_LEVELS[r.level],'adaptive',r.id)+'</article>').join('')+'</details>').join('')+
 '<details class="panel stack"><summary>Artigos e incisos · '+refs.size+' referências</summary><p>Resultado das questões que citam cada dispositivo. Uma questão com vários artigos conta em todos. O resultado não identifica qual afirmação causou o erro.</p>'+
 [...refs].sort((a,b)=>a[0].localeCompare(b[0],'pt-BR',{numeric:true})).map(([k,v])=>masteryLine(k,masteryScore(v))).join('')+'</details>'+(typeof contentMastery==='function'?contentMastery():'')+monitorPanel();
}
function adaptiveStart(topic){
 const row=masteryMap().rows.find(r=>r.id===topic);if(!row)return;
 const hist=attemptHistoryIndex(S.attempts),owned=new Map(S.questions.map(q=>[q.id,q]));
 const pool=learningPool(S,'pmpe').filter(x=>x.topic===topic).map(x=>x.q);
 const rights=topic==='dc02'?variedCfTrack(10,row.level):[];
 const extras=topic==='dc04'?variedCfTrack(11,row.level):[];
 const build=l=>topic.startsWith('dc')?(topic==='dc06'?[]:topic==='dc02'?variedCfTrack(9,l).flatMap((q,i)=>[q,rights[i]]):topic==='dc04'?variedCfTrack(3,l).flatMap((q,i)=>[q,extras[i]]):variedCfTrack(+topic.slice(2)-1,l)):variedSeries(topic,l);
 const ranked=new Map();
 for(const item of [...build(row.level),...pool]){
  const q=exerciseForOwner(owned.get(item.id),item);
  if(!pmpeCfQuestionAllowed(q)||learningExcluded(q,S)||(typeof lawWarning==='function'&&(S.profile?.learning?.watch?.[learningLegalPack(q)]?.changed||S.profile?.learning?.watch?.['texto-'+learningLegalPack(q)]?.changed)))continue;
  if(!ranked.has(q.id))ranked.set(q.id,q);
 }
 const rank=q=>(q.aocpRef&&!hist.get(q.id)?.graded?-.5:0)+Math.abs((EXAM_LEVELS.indexOf(q.difficulty)<0?1:EXAM_LEVELS.indexOf(q.difficulty))-row.level)+(hist.get(q.id)?.graded?5:0);
 const qs=[...ranked.values()].sort((a,b)=>rank(a)-rank(b)).slice(0,10);
 if(!qs.length)return toast('Nenhum exercício válido disponível.');
 return reverseStart(qs,'Adaptativo · '+row.title+' · '+SERIES_LEVELS[row.level],true,false,'serie-auto-'+topic);
}
