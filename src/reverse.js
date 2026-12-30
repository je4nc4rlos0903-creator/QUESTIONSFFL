// All progress lives in the existing per-account session, attempts, results and reviews.
const reverseDays=[1,7,14,30];
function reverseSchedule(qid,reset=false){
 const prior=S.reviews[qid],index=reset||!prior?.reverse?0:Math.min(prior.index+1,3);
 const days=reverseDays[index];
 return S.reviews[qid]={qid,reverse:true,index,days,due:learningDateAdd(day(),days),updated:now()};
}
function reverseSubject(q){return q.subject||'Sem disciplina'}
function reverseTopic(q){return q.topic||q.subtopic||'Sem assunto'}
function reverseTopics(q){
 const labels=new Set([reverseTopic(q)]);
 if(q.subtopic)labels.add(q.subtopic);
 const m=String(q.legalProvision||q.sourceRef||'').match(/\bart(?:igo|\.)?\s*(\d+)(?:[º°])?(?:-([a-z]))?/i);
 if(m)labels.add('Art. '+m[1]+(m[2]?'-'+m[2].toUpperCase():''));
 return [...labels];
}
function reversePool(){
 const personal=learningPool(S,'personal').filter(c=>pmpeRecommended(c.q)),owned=new Set(S.questions.map(q=>q.id));
 return [...personal,...learningPool(S,'pmpe').filter(c=>!c.owned&&!owned.has(c.q.id))].map(c=>c.q);
}
function reversePending(state=S,today=day()){
 return state.questions.filter(q=>state.reviews[q.id]?.reverse&&state.reviews[q.id].due<=today&&pmpeRecommended(q,state)&&!learningExcluded(q,state));
}
function reverseHome(){
 const due=reversePending(),subjects=new Set();
 for(const q of reversePool()){
  subjects.add(reverseSubject(q));
 }
 const names=[...subjects].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 const last=S.results.slice().reverse().find(x=>x.reverse);
 return pageHead('Estudo Reverso','Resolva primeiro. Consulte a explicação nos erros e acertos sem certeza.',btn('Lei Seca Verticalizada','content-vertical','file')+btn('Método de estudo','content-guide','calendar')+btn('Outras matérias · 16.200','series-jump','book','primary')+btn('CF/88 · 2.100 do edital','cf-jump','book','primary')+btn('Caderno de erros','nav-errors','error'))+
 aocpShelf()+'<div class="grid two mobile-stack"><section class="panel stack"><h2>Novo bloco</h2>'+
 (S.session?'<p>Você tem uma sessão em andamento. Conclua antes de abrir outro bloco.</p>'+btn('Retomar sessão','resume','arrow','primary'):
 '<form id="rev-block" class="stack">'+select('Matéria','subject','',[['','Escolha a matéria'],...names],'required')+
 '<div id="rev-topics">'+select('Tópico','topic','',[['','Escolha a matéria primeiro']],'required disabled')+'</div>'+
 select('Questões por bloco','count','10',['10','15','20'])+
 '<label class="check-label"><input type="checkbox" name="clock"> Mostrar cronômetro</label><small>Inclui seu banco e o catálogo. No foco PMPE, a CF fica limitada ao recorte do edital; conteúdo complementar permanece no banco e na biblioteca. Se houver menos itens válidos, o bloco será menor.</small><button class="btn primary" disabled type="submit">Iniciar Estudo Reverso</button></form>')+
 '</section><section class="panel stack"><h2>Revisões pendentes hoje</h2><strong style="font-size:30px">'+due.length+'</strong><small>Inclui atrasadas do Estudo Reverso. Erros e chutes voltam em 1 dia. A cada acerto seguro na revisão, o intervalo passa para 7, 14 e 30 dias.</small>'+
 btn('Revisar até 20 pendentes','rev-due','calendar','',due.length&&!S.session?'':'disabled')+
 (last?'<hr class="divider"><h3>Último bloco</h3><span>'+esc(last.name)+'</span>'+btn('Ver diagnóstico','rev-last','chart'):'')+'</section></div>'+seriesShelf()+cfShelf()+recallSuggestion();
}
function reverseChange(t){
 const form=t.form;
 if(form?.id!=='rev-block')return;
 if(t.name==='subject'){
  const m=new Map();
  for(const q of reversePool())if(reverseSubject(q)===t.value)for(const k of reverseTopics(q))m.set(k,(m.get(k)||0)+1);
  const options=[...m].sort(([a],[b])=>a.localeCompare(b,'pt-BR')).map(([k,n])=>[k,k+' ('+n+')']);
  $('#rev-topics').innerHTML=select('Tópico','topic','',[['','Escolha o tópico'],...options],'required');
 }
 form.querySelector('button').disabled=!form.elements.topic.value;
}
function reverseSelect(data){
 const history=attemptHistoryIndex(S.attempts);
 const list=reversePool().filter(q=>reverseSubject(q)===data.subject&&reverseTopics(q).includes(data.topic));
 const items=list.map(q=>({q,rank:(q.aocpRef&&!history.get(q.id)?.graded?-3:0)+(isErrorPending(q.id,history,S.flags)?0:history.get(q.id)?.graded?2:1)+Math.random()})).sort((a,b)=>a.rank-b.rank);
 const facts=new Set(),first=[],other=[];
 for(const {q} of items){
  const ids=q.practiceFactIds||[];
  (ids.some(k=>facts.has(k))?other:first).push(q);ids.forEach(k=>facts.add(k));
 }
 return reverseStart(first.concat(other).slice(0,[10,15,20].includes(+data.count)?+data.count:10),data.subject+' · '+data.topic,!!data.clock);
}
async function reverseStart(items,name,clock=false,review=false,cfBlock=null){
 if(!learningCanWrite()||S.session||cloudBusy)return toast('Conclua a sessão ou sincronização em andamento.');
 const state=S,old=S.questions,plan=catalogPlan(S,items.filter(q=>q&&!learningExcluded(q,S)));
 if(!plan.ids.length)return toast('Sem questões válidas para esse bloco.');
 const session={...(cfBlock?.startsWith("serie-")?{seriesBlock:cfBlock}:cfBlock?{cfBlock}:{}),id:id(),name,mode:'study',reverse:true,review,clock,qids:plan.ids,entries:{},startedAt:Date.now(),lastTick:Date.now(),index:0,limit:0};
 const revisions=new Map(items.filter(q=>q&&typeof oldWordings!=='undefined'&&oldWordings.has(q)).map(q=>[q.id,q]));
 if(revisions.size)for(const book of S.notebooks||[])if(book.exam)for(const k of book.qids||[])revisions.delete(k);
 const next=typeof refreshSelection==='function'?refreshSelection(S,plan.ids):revisions.size?old.map(q=>revisions.has(q.id)?exerciseForOwner(q,revisions.get(q.id)):q):old;
 learningBusy=true;S.questions=next.concat(plan.created);S.session=session;
 let ok=false;try{ok=await save()}finally{learningBusy=false}
 if(S!==state||S.session!==session)return;
 if(!ok){S.questions=old;S.session=null;return toast('Falha ao salvar o bloco.')}
 go('study');
}
function reverseStatus(e){return e.correct===true?(e.guessed?'Acerto no Chute':'Acerto Seguro'):e.correct===false?'Erro':'Sem correção'}
function reverseHighlight(value){
 return String(value).split(/(\b(?:exceto|incorreta|incorreto|sempre|nunca|apenas|somente|salvo|vedado|obrigatoriamente|exclusivamente)\b|\bnão\b)/gi).map((s,i)=>i%2?'<mark>'+esc(s)+'</mark>':esc(s)).join('');
}
function reverseFeedback(q,e){
 const secure=e.correct===true&&!e.guessed,style=secure?'good':e.correct?'warn':'bad';
 const answer=q.alternatives.find(a=>a.label===q.answer)?.content;
 const ref=q.sourceRef||q.legalProvision||'';
 const rev=S.reviews[q.id];
 return '<section class="feedback '+style+' stack"><h3>'+esc(reverseStatus(e))+'</h3><div>Gabarito <strong>'+esc(q.answer||'—')+'</strong> · '+reverseHighlight(answer||'')+'</div>'+
 (secure?'<details><summary>Ver gabarito comentado</summary>'+cfComments(q,e.selected)+'</details>':rev&&e.correct!==null?'<h3>Fundamentação</h3>'+(ref?'<strong>'+esc(ref)+'</strong>':'')+
 cfComments(q,e.selected)+
 (q.documentId?btn('Abrir PDF original','source','file','sm','data-id="'+esc(q.id)+'"'):'')+
 '<label class="field"><span>Anotar Pegadinha / Resumo</span><textarea id="rev-note" maxlength="600" rows="3">'+esc(e.reverseNote||'')+'</textarea></label>'+
 btn('Salvar no Caderno de Erros','rev-save','book','sm')+'<small>Item registrado automaticamente. Próxima revisão em '+dateLabel(rev.due)+'.</small>':'')+'</section>';
}
function reverseRecord(s,q,e,a){
 a.reverse=true;a.guessed=!!e.guessed;a.subject=reverseSubject(q);a.topic=reverseTopic(q);e.attemptId=a.id;
 if(e.correct===null)return;
 if(!e.correct||e.guessed)reverseSchedule(q.id,true);
 else if(S.reviews[q.id]?.reverse&&reviewDue(q.id))reverseSchedule(q.id);
}
function reverseNote(t){
 const s=S.session,e=s?.entries[activeQ()?.id];
 if(!s?.reverse||!e?.attemptId)return;
 const attempt=S.attempts.find(a=>a.id===e.attemptId);
 if(attempt){attempt.reverseNote=e.reverseNote=t.value.slice(0,600);return save()}
}
function reverseQuestion(s,q){
 const e=entry(s,q.id),i=s.index;
 const options=q.alternatives.filter(a=>a.content.trim()).map(a=>{
  const state=e.confirmed?(q.answer===a.label?'correct':e.selected===a.label?'incorrect':''):e.selected===a.label?'selected':'';
  return '<div class="option"><button class="option-main '+state+'" data-action="select-alt" data-label="'+esc(a.label)+'" '+(e.confirmed?'disabled':'')+'><span class="option-letter">'+esc(a.label)+'</span><span class="option-content">'+esc(a.content)+'</span></button></div>';
 }).join('');
 return pageHead('Estudo Reverso',s.name,btn('Sair e salvar','leave-session','back')+btn('Concluir bloco','finish','check'))+
 '<article class="panel question-card stack"><div class="row between">'+tag('Questão '+(i+1)+' de '+s.qids.length)+(s.clock?'<span class="timer" id="timer">00:00:00</span>':'')+'</div>'+
 (q.aocpRef?tag('Adaptação · Instituto AOCP'):q.sourceKind==='catalog'?tag('Treino autoral'):'')+(typeof lawWarning==='function'?lawWarning(q):'')+'<div class="question-statement">'+(e.confirmed&&(!e.correct||e.guessed)?reverseHighlight(q.statement):esc(q.statement))+'</div>'+
 (safeImg(q.image)?'<img class="question-image" src="'+q.image+'" alt="Imagem da questão">':'')+options+
 (e.confirmed?reverseFeedback(q,e):'<label class="check-label"><input id="rev-guess" type="checkbox" '+(e.guessed?'checked':'')+'> Acertei no chute / Sem certeza</label>'+btn('Confirmar resposta','confirm-answer','check','primary',e.selected?'':'disabled'))+
 '<div class="row between wrap-row">'+btn('Anterior','q-prev','back','',i?'':'disabled')+(i===s.qids.length-1?btn('Ver resultado','finish','check','primary'):btn('Próxima','q-next','arrow','primary'))+'</div></article>';
}
function reverseSummary(r){
 const graded=r.answers.filter(a=>typeof a.correct==='boolean'),safe=graded.filter(a=>a.correct&&!a.guessed).length,chutes=graded.filter(a=>a.correct&&a.guessed).length;
 const retry=graded.filter(a=>!a.correct||a.guessed),low=safe*2<graded.length;
 return pageHead('Resultado do Estudo Reverso',r.name,btn('Escolher outro tópico','nav-reverse','arrow','primary'))+
 '<section class="panel stack"><h2>Acerto real · '+(graded.length?pct(safe,graded.length)+'%':'—')+'</h2><p>'+safe+' seguros em '+graded.length+' corrigidas · '+chutes+' acertos no chute · '+(retry.length-chutes)+' erros · '+(r.answers.length-graded.length)+' sem correção ou em branco</p>'+
 (graded.length?'<p class="callout">'+(low?'Você errou mais da metade deste tópico. Recomendamos uma revisão rápida de 15 minutos na teoria antes de fazer outro bloco.':'Avance para o próximo tópico ou repita apenas os erros e chutes.')+'</p>':'')+
 (retry.length?btn('Refazer erros e chutes ('+retry.length+')','rev-retry','arrow','primary'):'')+'</section>'+
 (r.seriesBlock?.startsWith('serie-auto-')?seriesButton('Próximo treino adaptativo','adaptive',r.seriesBlock.slice(11),'primary'):'')+((r.cfBlock||r.seriesBlock)?cfReview(r):retry.map(a=>'<article class="panel stack" style="margin-top:12px">'+tag(reverseStatus(a),a.correct?'warn':'bad')+'<strong>'+esc(a.statement)+'</strong><div>Marcada '+esc(a.selected)+' · Gabarito '+esc(a.answer)+'</div><div class="pre">'+reverseHighlight(a.explanation)+'</div>'+guideMarkup(a)+(a.reverseNote?'<p>'+esc(a.reverseNote)+'</p>':'')+'</article>').join(''));
}
// Recall after a successful attempt. Calendar days, independent of DST.
function recallDays(a,b){return Math.round((Date.parse(b)-Date.parse(a))/86400000)}
function recallList(state=S,today=day()){
 const hist=attemptHistoryIndex(state.attempts),out=[];
 for(const q of state.questions){
  const last=hist.get(q.id)?.graded;
  if(!pmpeRecommended(q,state)||!last?.correct||isErrorPending(q.id,hist,state.flags)||learningExcluded(q,state))continue;
  const at=attemptDay(last.at);if(!at||at>today)continue;
  const gap=({'Fácil':14,'Média':7,'Médio':7,'Difícil':3})[q.difficulty]||7;
  const r=state.reviews[q.id],due=r?.due||learningDateAdd(at,gap);
  out.push({q,at,due,age:recallDays(at,today),late:recallDays(due,today)});
 }
 return out.sort((a,b)=>b.late-a.late||b.age-a.age);
}
function stateUpcomingReverse(){
 return S.questions.filter(q=>S.reviews[q.id]?.reverse&&S.reviews[q.id].due>day()&&pmpeRecommended(q)&&!learningExcluded(q,S)).sort((a,b)=>S.reviews[a.id].due.localeCompare(S.reviews[b.id].due))[0];
}
function recallSuggestion(){
 const pending=reversePending(),list=recallList(),errors=pending.sort((a,b)=>S.reviews[a.id].due.localeCompare(S.reviews[b.id].due));
 const upcoming=errors.length||list.length?null:stateUpcomingReverse();
 const q=errors[0]||list[0]?.q||upcoming;
 if(!q)return '';
 const due=errors.length||!list.length?S.reviews[q.id].due:list[0].due;
 return '<div class="panel stack" style="margin:14px 0"><div class="row between wrap-row"><div><small>'+(due<=day()?'Assunto para revisar hoje':'Próxima revisão · '+dateLabel(due))+'</small><h3>'+esc(reverseSubject(q)+' · '+reverseTopic(q))+'</h3><small>'+(errors.length?errors.length+' pendências do Estudo Reverso':!list.length?'Revisão do Estudo Reverso':list[0].age+' dia(s) desde o último acerto · '+list.filter(x=>x.late>=0).length+' cartões vencidos')+'</small></div>'+btn(errors.length||!list.length?'Estudo Reverso':'Flashcards de acertos',errors.length||!list.length?'nav-reverse':'nav-recall','calendar')+'</div></div>';
}
let recallView={};
function recallPage(){
 if(S.session)return pageHead('Flashcards de acertos','Conclua a sessão em andamento antes de consultar respostas.',btn('Retomar','resume','arrow'));
 if(recallView.state!==S)recallView={state:S,level:'',age:'due',topic:''};
 const v=recallView,all=recallList(),topic=q=>reverseSubject(q)+' · '+reverseTopic(q);
 const list=all.filter(x=>(!v.level||x.q.difficulty===v.level)&&(!v.topic||topic(x.q)===v.topic)&&(v.age==='due'?x.late>=0:x.age>=Number(v.age)));
 v.ids=list.map(x=>x.q.id);
 const item=list.find(x=>x.q.id===v.qid)||list[0],q=item?.q;
 if(v.qid!==q?.id){v.qid=q?.id;v.shown=false}
 const levels=[...new Set(all.map(x=>x.q.difficulty).filter(Boolean))],topics=[...new Set(all.map(x=>topic(x.q)))].sort();
 return pageHead('Flashcards de acertos','Ordenados pelo vencimento. A autoavaliação não altera sua nota.',btn('Erros e dúvidas','nav-flashcards','book')+btn('Flashcards de conteúdo','content-home','book'))+
 '<section class="panel stack"><div class="filters">'+select('Dificuldade','level',v.level,[['','Todos os níveis'],...levels],'data-recall="level"')+
 select('Tempo desde o acerto','age',v.age,[['due','Para revisar hoje'],['0','Todos'],...([1,3,7,14,30].map(d=>[String(d),d+' dias ou mais']))],'data-recall="age"')+
 select('Matéria e assunto','topic',v.topic,[['','Todos os assuntos'],...topics],'data-recall="topic"')+'</div><small>Primeira revisão sugerida após 3 dias para difíceis, 7 para médias ou sem nível e 14 para fáceis. Agendamentos existentes têm prioridade.</small></section>'+
 (q?lawWarning(q)+'<section class="panel stack flash-card" style="margin-top:14px"><div class="row between wrap-row">'+tag(q.difficulty||'Sem nível')+'<small>'+(list.indexOf(item)+1)+' de '+list.length+' · Acertou há '+item.age+' dia(s) · Revisão em '+dateLabel(item.due)+'</small></div><h3>'+esc(topic(q))+'</h3><div class="pre">'+esc(q.statement)+'</div>'+
 (safeImg(q.image)?'<img class="question-image" src="'+q.image+'" alt="Imagem da questão">':'')+
 q.alternatives.filter(a=>a.content.trim()).map(a=>'<div>'+esc(a.label+') '+a.content)+'</div>').join('')+
 (v.shown?'<div class="feedback good"><strong>Gabarito '+esc(q.answer)+'</strong><p>'+esc(q.explanation||q.alternatives.find(a=>a.label===q.answer)?.content)+'</p>'+guideMarkup(q)+'</div><div class="row wrap-row">'+btn('Não lembrei','rev-forgot','back')+btn('Lembrei','rev-remember','check','primary')+'</div>':btn('Mostrar resposta','rev-show','check','primary'))+
 '<div class="row between">'+btn('Anterior','rev-prev','back','sm',list.indexOf(item)?'':'disabled')+btn('Próximo','rev-next','arrow','sm',list.at(-1)===item?'disabled':'')+'</div></section>':'<div class="panel" style="margin-top:14px">Nenhum acerto nesta seleção. Escolha “Todos” para incluir cartões futuros.</div>');
}
async function recallAction(action){
 const v=recallView;if(v.state!==S||S.session)return;
 const q=qBy(v.qid);if(!q)return;
 const next=v.ids?.[v.ids.indexOf(q.id)+(action==='rev-prev'?-1:1)];
 if(action==='rev-show')v.shown=true;
 else{
  if(action==='rev-forgot'||action==='rev-remember'){
   if(!v.shown||!learningCanWrite())return;
   const old=S.reviews[q.id],reset=action==='rev-forgot';
   const written=old?.reverse?reverseSchedule(q.id,reset):schedule(q.id,reset);
   v.shown=false;
   const ok=await save();if(v.state!==S)return;
   if(!ok){if(S.reviews[q.id]===written){if(old)S.reviews[q.id]=old;else delete S.reviews[q.id]}return toast('Não foi possível salvar a revisão.')}
   toast('Próxima revisão em '+dateLabel(written.due));
  }
  v.qid=next;v.shown=false;
 }
 render();
}
function reviewWeek(qs){
 const days=Array.from({length:7},(_,i)=>learningDateAdd(day(),i));
 return '<div class="panel stack" style="margin-bottom:16px"><strong>Próximos 7 dias</strong><div class="row wrap-row">'+days.map(d=>{
  const n=qs.filter(q=>S.reviews[q.id].due===d).length;
  return btn((d===day()?'Hoje':dateLabel(d))+' · '+n,'review-filter','calendar',scheduledReviewFilter===d?'primary sm':'sm','data-mode="'+d+'" '+(n?'':'disabled'));
 }).join('')+'</div><small>Datas exatas dos agendamentos. As atrasadas estão em Pendentes.</small></div>';
}
function checkSheet(s){
 const blanks=[],doubts=[];
 s.qids.forEach((qid,i)=>{if(!s.entries[qid]?.selected)blanks.push(i);if(S.flags[qid]?.doubt)doubts.push(i)});
 const group=(label,ids)=>'<h3>'+label+' ('+ids.length+')</h3><div class="row wrap-row">'+ids.map(i=>btn(String(i+1),'rev-jump','','sm','data-index="'+i+'"')).join('')+'</div>';
 modal('Conferir antes de entregar','<div class="stack"><p>Selecione o número para voltar à questão. O cronômetro continua ativo.</p>'+group('Em branco',blanks)+group('Com dúvida',doubts)+btn('Voltar ao simulado','close-modal','back')+'</div>');
}
