/* New pages use the existing UI primitives, account-scoped state and save(). */
let filteredCards=null;
function currentCards(){return filteredCards?.state===S?errorRows(filteredCards.filters).map(r=>r.q).filter(q=>!learningExcluded(q,S)):learningErrorCards().filter(q=>pmpeRecommended(q))}
let learningUiState=null,learningDailyView=null,learningQuality=null,learningQualityFilter='all',learningIncludeCatalog=false,learningQualityPage=0,learningLaw='cf',learningLawQuery='',learningFlash=null,learningSyllabusFilter='all',learningSyllabusQuery='',learningSyllabusIndex=0,learningBusy=false,learningInstallPrompt=null;
function learningResetUi(){
 if(learningUiState!==S){filteredCards=null;if(typeof recallView!=='undefined')recallView={};learningUiState=S;learningDailyView=null;learningQuality=null;learningQualityPage=0;learningQualityFilter='all';learningIncludeCatalog=false;learningLaw='cf';learningLawQuery='';learningFlash=null;learningSyllabusFilter='all';learningSyllabusQuery='';learningSyllabusIndex=0}
}
function learningCanWrite(){if(!dbOK||cloudSwitching||cloudConflict.length||learningBusy){toast('Aguarde a gravação ou resolva o conflito de sincronização.');return false}return true}
async function learningSavePrefs(change){
 if(!learningCanWrite())return false;const state=S,old=state.profile.learning,p=learningPrefs(state);state.profile.learning={...p,...change};
 const written=state.profile.learning;
 if(!await save()){if(S===state&&state.profile.learning===written){if(old===undefined)delete state.profile.learning;else state.profile.learning=old}toast('Não foi possível salvar a configuração.');return false}
 if(S!==state)return false;
 learningDailyView=null;return true;
}
async function learningSaveFlag(qid,change){
 if(!learningCanWrite()||!qBy(qid))return false;
 const state=S,old=state.flags[qid],written={...(old||{}),...change};state.flags[qid]=written;
 if(!await save()){if(S===state&&state.flags[qid]===written){if(old===undefined)delete state.flags[qid];else state.flags[qid]=old}toast('Não foi possível salvar.');return false}
 if(S!==state)return false;learningQuality=null;return true;
}
function learningDashboardCard(){
 return '<div class="panel stack" style="margin-bottom:16px"><div class="row between wrap-row"><div><h2>Seu plano de estudo</h2><small>Questões escolhidas por desempenho, erros e revisões; cronograma e edital reunidos.</small></div><div class="row wrap-row">'+btn('Plano diário','nav-plan','target','primary')+btn('Edital / assuntos','nav-syllabus','clipboard')+'</div></div></div>';
}
function learningWeekPanel(){
 const w=learningCompareWeeks(),current=w.current,previous=w.previous,rate=a=>a.c+a.w?a.rate+'%':'—';
 const delta=current.c+current.w&&previous.c+previous.w?current.rate-previous.rate:null;
 return '<section class="panel stack"><div class="row between wrap-row"><h2>Comparação semanal</h2>'+tag(delta===null?'Sem base de comparação':(delta>0?'+':'')+delta+' p.p.',delta===null?'':delta>=0?'good':'warn')+'</div><div class="grid two mobile-stack">'+[[previous,'Semana anterior'],[current,'Semana atual']].map(([v,l])=>'<div class="panel small"><small>'+l+'</small><h2>'+rate(v)+'</h2><div class="progress"><span style="width:'+v.rate+'%"></span></div><small>'+v.total+' tentativas · '+v.days+' dia(s) ativo(s) · '+Math.round(v.seconds/60)+' min registrados</small></div>').join('')+'</div><small>Semana atual de '+dateLabel(w.start)+'. Taxa usa somente respostas corrigidas; não é previsão de aprovação.</small></section>';
}
function learningPlanPage(){
 learningResetUi();const p=learningPrefs(),d=learningDaily(S),reasonLabels={review:'Revisões vencidas',error:'Erros e dúvidas',new:'Questões novas',practice:'Reforço'};
 learningDailyView={state:S,plan:d};
 const weak=d.progress.filter(r=>r.available).sort((a,b)=>a.estimated-b.estimated||b.pending-a.pending).slice(0,4);
 const week=learningWeek(),weeklyId='sq-week-'+p.scope+'-'+week,weekly=nbBy(weeklyId);
 const countdown=p.examDate?Math.round((new Date(p.examDate+'T12:00:00')-new Date(day()+'T12:00:00'))/86400000):null;
 return pageHead('Plano de estudo','Ajuste sua rotina e receba um caderno direcionado ao seu desempenho.',btn('Edital e assuntos','nav-syllabus','clipboard')+btn('Flashcards','nav-flashcards','book'))+
 '<div class="grid two mobile-stack"><section class="panel stack"><h2>Hoje · '+dateLabel(day())+'</h2><div class="grid three">'+stat('Meta',d.target,'target','questões')+stat('Registradas',d.already,'check','tentativas hoje')+stat('Plano',d.chosen.length,'book','questões elegíveis')+'</div><div class="progress"><span style="width:'+Math.min(100,pct(d.already,d.target))+'%"></span></div><small>'+(!d.todayActive?'Dia de descanso configurado. ':d.remaining===0?'Meta diária concluída. ':'')+'Estimativa de '+d.unit+' min por questão, incluindo revisão; '+(countdown===null?'data da prova não informada':countdown>=0?countdown+' dia(s) para a prova':'data da prova já passou')+'.</small><div class="stack">'+Object.entries(d.counts).map(([k,v])=>'<div class="row between"><span>'+reasonLabels[k]+'</span><strong>'+v+'</strong></div>').join('')+'</div><div class="row wrap-row">'+btn('Iniciar plano de hoje','learn-start','arrow','primary',d.chosen.length?'':'disabled')+btn('Salvar caderno','learn-save','book','',d.chosen.length?'':'disabled')+'</div><small>A seleção não substitui seu histórico nem importa o catálogo inteiro. Apenas as questões escolhidas serão adicionadas.</small></section>'+
 '<section class="panel stack"><h2>Configurar rotina</h2><form id="learning-prefs" class="stack">'+select('Banco alvo','scope',p.scope,[['pmpe','PMPE: edital e banco pronto + minhas questões'],['personal','Qualquer concurso: meu banco pessoal']])+input('Tempo disponível por dia (minutos)','minutes',p.minutes,'','number','min="15" max="720" required')+input('Data da prova (opcional)','examDate',p.examDate,'','date')+'<div class="field"><span>Dias de estudo</span><div class="row wrap-row">'+['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map((l,i)=>'<label class="check-label"><input type="checkbox" name="d'+i+'" '+(p.days.includes(i)?'checked':'')+'> '+l+'</label>').join('')+'</div></div><label class="check-label"><input type="checkbox" name="autoReview" '+(p.autoReview?'checked':'')+'> Agendar automaticamente as questões erradas novas e reprogramar as já agendadas</label><button class="btn primary" type="submit">Salvar rotina</button></form><small>Os intervalos de revisão continuam configuráveis em Configurações.</small></section></div>'+
 '<div class="grid two mobile-stack" style="margin-top:16px"><section class="panel stack"><h2>Próximos 7 dias</h2>'+d.days.map(x=>'<div class="row between"><span>'+dateLabel(x.date)+' · '+new Date(x.date+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'short'})+'</span><strong>'+(x.active?x.count+' questões':'Descanso / após prova')+'</strong></div>').join('')+'<small>Metas indicativas; o conteúdo é recalculado a cada dia conforme as respostas.</small></section><section class="panel stack"><h2>Assuntos prioritários</h2>'+(weak.length?weak.map(r=>'<div class="row between wrap-row"><div class="wrap"><strong>'+esc(r.name)+'</strong><small style="display:block">'+(r.rate===null?'Ainda sem amostra':r.rate+'% em '+r.solved+' questões únicas')+' · '+r.pending+' pendente(s)</small></div>'+btn('Praticar','learn-topic','arrow','sm','data-id="'+esc(r.key)+'"')+'</div>').join(''):empty('Ainda sem questões','Importe um banco ou selecione o escopo PMPE.'))+'</section></div>'+
 '<section class="panel stack" style="margin-top:16px"><div class="row between wrap-row"><div><h2>Simulado da semana</h2><small>Semana de '+dateLabel(week)+' · '+(p.scope==='pmpe'?'60 questões no perfil PMPE / AOCP':'até 60 questões do banco pessoal')+'</small></div>'+tag(weekly?'Caderno disponível':'Nova seleção',weekly?'good':'')+'</div><p class="muted">Seleção semanal, com preferência por questões não resolvidas e por temas fracos. Evita questões de semanas anteriores quando há alternativas suficientes. Não cria conteúdo novo nem envia notificações com o aplicativo fechado.</p><div class="row wrap-row">'+btn(weekly?'Abrir simulado':'Gerar simulado da semana','learn-week','timer','primary')+(weekly?btn('Exportar PDF','learn-pdf-open','download','','data-id="'+esc(weekly.id)+'"'):'')+'</div></section><div style="margin-top:16px">'+learningWeekPanel()+'</div>';
}
function learningSyllabusPage(){
 learningResetUi();const p=learningPrefs(),pool=learningPool(S,p.scope),rows=learningProgress(S,p.scope,pool),query=normalize(learningSyllabusQuery),visible=rows.filter(r=>(!query||normalize(r.subject+' '+r.name).includes(query))&& (learningSyllabusFilter==='all'||learningSyllabusFilter==='pending'&&(r.pending||r.due)||learningSyllabusFilter==='unstudied'&&!r.studied||learningSyllabusFilter==='unanswered'&&!r.solved||learningSyllabusFilter==='weak'&&r.solved&&r.rate<70));
 const size=18,pages=Math.max(1,Math.ceil(visible.length/size));learningSyllabusIndex=Math.min(pages-1,Math.max(0,learningSyllabusIndex));
 const studied=rows.filter(r=>r.studied).length,answered=rows.filter(r=>r.solved).length;
 return pageHead(p.scope==='pmpe'?'Edital verticalizado — PMPE':'Assuntos do meu banco','Cobertura e desempenho por assunto, sem confundir acertos com domínio completo.',btn('Plano diário','nav-plan','target','primary')+(p.scope==='pmpe'?'<a class="btn" href="'+esc(PMPE_EDITAL)+'" target="_blank" rel="noopener noreferrer">Consultar edital</a>':''))+'<div class="grid three mobile-stack">'+stat('Assuntos',rows.length,'book',p.scope==='pmpe'?'Conteúdo do edital':'Classificados no seu banco')+stat('Estudados',studied+' / '+rows.length,'check','Marcados por você')+stat('Com questões corrigidas',answered+' / '+rows.length,'target','Cobertura real')+'</div><section class="panel stack" style="margin-top:16px"><form id="learning-syllabus-filter" class="row wrap-row">'+input('Pesquisar matéria ou assunto','query',learningSyllabusQuery,'Ex.: informática, redes')+select('Filtro','filter',learningSyllabusFilter,[['all','Todos'],['pending','Erros ou revisões'],['unstudied','Não marcados como estudados'],['unanswered','Sem questões corrigidas'],['weak','Abaixo de 70% de acertos']])+'<button class="btn primary" type="submit">Filtrar</button></form><small>'+(p.scope==='pmpe'?'Constitucional: recorte do edital de Soldado 001/2026 até o art. 144, incluindo Funções Essenciais à Justiça e jurisprudência relacionada. ':'')+'Acertos consideram a última tentativa corrigida de cada questão. Menos de cinco itens corrigidos: amostra pequena. Disponíveis inclui banco pronto, quando selecionado, sem importar automaticamente.</small><div class="table-wrap"><table><thead><tr><th>Assunto</th><th>Disponíveis</th><th>Corrigidas</th><th>Taxa</th><th>Pendentes</th><th></th></tr></thead><tbody>'+visible.slice(learningSyllabusIndex*size,(learningSyllabusIndex+1)*size).map(r=>'<tr><td><strong>'+esc(r.name)+'</strong><br><small>'+esc(r.subject)+'</small><br>'+btn(r.studied?'Estudado ✓':'Marcar estudado','learn-studied','check',r.studied?'sm primary':'sm','data-id="'+esc(r.key)+'"')+'</td><td>'+r.available+'</td><td>'+r.solved+'</td><td>'+(r.rate===null?'—':r.rate+'%'+(r.solved<5?' <small>(amostra pequena)</small>':''))+'</td><td>'+r.pending+' / '+r.due+' rev.</td><td>'+btn('Praticar','learn-topic','arrow','sm','data-id="'+esc(r.key)+'" '+(r.available?'':'disabled'))+'</td></tr>').join('')+'</tbody></table></div>'+(visible.length?'':empty('Nenhum assunto','Mude o filtro ou importe questões.'))+'<div class="row between">'+btn('Anterior','learn-syllabus-prev','back','sm',learningSyllabusIndex?'':'disabled')+'<small>Página '+(learningSyllabusIndex+1)+' de '+pages+'</small>'+btn('Próxima','learn-syllabus-next','arrow','sm',learningSyllabusIndex+1<pages?'':'disabled')+'</div></section>';
}
async function learningSaveSelection(chosen,{name,mode='study',start=true,weeklyId=null,exam=null}={}){
 if(!learningCanWrite()||cloudBusy)return toast('Aguarde a sincronização antes de criar um caderno.');
 if(start&&S.session)return toast('Há uma sessão em andamento. Retome ou conclua antes de começar outra.');
 if(!chosen.length)return toast('Não há questões elegíveis.');
 const state=S,items=chosen.map(c=>c.q||c),p=catalogPlan(state,items),oldQ=state.questions,oldN=state.notebooks,existing=weeklyId&&nbBy(weeklyId);
 if(existing){if(start)startDialog(notebookIds(existing),existing.name,exam?'sim':mode);else go('notebooks');return}
 const notebook={id:weeklyId||id(),name,qids:p.ids,createdAt:now(),type:'manual',...(exam?{exam}:{}),adaptive:true};
 learningBusy=true;state.questions=[...oldQ,...p.created];state.notebooks=[...oldN,notebook];const newQ=state.questions,newN=state.notebooks;
 let ok=false;try{ok=await save()}finally{learningBusy=false}
 if(!ok){if(S===state){if(state.questions===newQ)state.questions=oldQ;if(state.notebooks===newN)state.notebooks=oldN}return toast('Não foi possível criar o caderno.')}
 if(S!==state)return;learningDailyView=null;learningQuality=null;
 if(start&&!state.session)startSession(p.ids,name,mode,exam?.minutes||0,true);else go('notebooks');
 toast(p.created.length+' novas questões adicionadas; caderno de '+p.ids.length+' questões salvo.');
}
async function learningStartToday(start){learningResetUi();const d=learningDaily(S);await learningSaveSelection(d.chosen,{name:'Plano inteligente · '+dateLabel(day()),start})}
async function learningStartTopic(key){
 const p=learningPrefs(),pool=learningPool(S,p.scope),plan=learningRecommendation(S,{scope:p.scope,topic:key,count:30,pool});
 const name=plan.progress.find(r=>r.key===key)?.name||'Assunto';await learningSaveSelection(plan.chosen,{name:'Treino direcionado · '+name});
}
async function learningWeekly(){
 const p=learningPrefs(),week=learningWeek(),weeklyId='sq-week-'+p.scope+'-'+week,n=nbBy(weeklyId);
 if(n){if(S.session)return toast('Conclua a sessão ativa antes de iniciar.');if(n.exam)return examNotebookStart(n.id,'sim');return startDialog(notebookIds(n),n.name,'sim');}
 const old=new Set(S.notebooks.filter(n=>n.id.startsWith('sq-week-'+p.scope+'-')).flatMap(n=>n.qids)),code='SQ-SEM-'+week,config={...examConfigDefault(),profile:'historic',adaptWeak:true,avoidIds:[...old]};
 if(p.scope==='pmpe'){
  const plan=planPmpeExam(S,config,learningSeed(week+'|PMPE'));if(!plan.ok)return toast(plan.shortages?.join(' ')||plan.error||'Cotas indisponíveis.');
  return learningSaveSelection(plan.questions,{name:'Simulado semanal PMPE · '+dateLabel(week),start:false,weeklyId,exam:{name:'Simulado semanal PMPE · '+dateLabel(week),code,minutes:config.minutes,profile:config.profile,difficulty:config.difficulty,includeSheet:true,createdAt:now()}});
 }
 const plan=learningRecommendation(S,{count:60,scope:'personal',weekly:true,exclude:[...old],seed:week});
 return learningSaveSelection(plan.chosen,{name:'Simulado semanal · '+dateLabel(week),start:false,weeklyId});
}
function learningQualityPageView(){
 learningResetUi();if(!learningQuality||learningQuality.state!==S||learningQuality.audit.includeCatalog!==learningIncludeCatalog)learningQuality={state:S,audit:qualityAudit(S,learningIncludeCatalog)};
 const a=learningQuality.audit,rows=a.rows.filter(r=>learningQualityFilter==='all'||r.issues.some(i=>i.type===learningQualityFilter)),size=12,pages=Math.max(1,Math.ceil(rows.length/size));learningQualityPage=Math.min(pages-1,Math.max(0,learningQualityPage));
 const labels=Object.entries(SQ1_QUALITY_LABELS);
 return pageHead('Controle de qualidade','Triagem local de problemas e suspeitas. Nenhum conteúdo ou gabarito é alterado automaticamente.',btn('Analisar agora','learn-quality-scan','search','primary'))+'<div class="grid three mobile-stack">'+stat('Analisadas',a.total,'bank','Questões únicas por ID')+stat('Para conferir',a.rows.length,'flag','Sinalizações não são prova de erro')+stat('Regras com variações',a.related,'book','Variações intencionais de treino')+'</div><section class="panel stack" style="margin-top:16px"><form id="learning-quality-filter" class="row wrap-row">'+select('Tipo de pendência','filter',learningQualityFilter,[['all','Todas ('+a.rows.length+')'],...labels.map(([k,l])=>[k,l+' ('+a.stats[k]+')'])])+'<label class="check-label"><input type="checkbox" name="catalog" '+(learningIncludeCatalog?'checked':'')+'> Incluir catálogo pronto ainda não importado</label><button class="btn" type="submit">Aplicar</button></form><small>Última análise: '+dateLabel(a.at)+' · Similaridade textual aproximada e limitada (sem fusão automática). A conferência jurídica depende da fonte oficial; a dificuldade depende da amostra individual.</small>'+btn('Conferir fontes jurídicas','nav-laws','file','sm')+'</section><div class="q-list" style="margin-top:14px">'+(rows.length?rows.slice(learningQualityPage*size,(learningQualityPage+1)*size).map(r=>'<article class="panel stack"><div class="row between wrap-row"><div class="row wrap-row">'+tag(r.owned?'Meu banco':'Banco pronto')+r.issues.map(i=>tag(SQ1_QUALITY_LABELS[i.type],['key','conflict','invalid','report'].includes(i.type)?'warn':'')).join('')+'</div>'+(r.owned?btn('Editar','edit-q','edit','sm','data-id="'+esc(r.id)+'"'):btn('Adicionar para conferir','learn-import-review','plus','sm','data-id="'+esc(r.id)+'"'))+'</div><div class="statement-preview">'+esc(r.q.statement)+'</div><ul>'+r.issues.map(i=>'<li>'+esc(i.reason)+'</li>').join('')+'</ul>'+(r.peers.length?'<details><summary>Questões relacionadas para comparar</summary>'+r.peers.map(id=>{const q=qBy(id)||PMPE_CATALOG.find(x=>x.id===id);return q?'<div class="panel small stack"><p class="pre">'+esc(q.statement)+'</p><small>Gabaritos: '+esc(r.q.answer||'—')+' / '+esc(q.answer||'—')+' · '+esc(q.sourceRef||'Origem não indicada')+'</small>'+(qBy(id)?btn('Editar relacionada','edit-q','edit','sm','data-id="'+esc(id)+'"'):'')+'</div>':''}).join('')+'</details>':'')+(r.owned?'<div class="row wrap-row">'+btn('Sinalizar questão','learn-report','flag','sm','data-id="'+esc(r.id)+'"')+(S.flags[r.id]?.qualityReport?.open?btn('Encerrar sinalização','learn-report-close','check','sm','data-id="'+esc(r.id)+'"'):'')+(r.q.documentId?btn('PDF original','source','file','sm','data-id="'+esc(r.id)+'"'):'')+'</div>':'')+'</article>').join(''):empty('Nenhuma pendência neste filtro','Isso não garante correção jurídica ou semântica; confira as fontes originais.'))+'</div><div class="row between" style="margin-top:12px">'+btn('Anterior','learn-quality-prev','back','sm',learningQualityPage?'':'disabled')+'<small>Página '+(learningQualityPage+1)+' de '+pages+'</small>'+btn('Próxima','learn-quality-next','arrow','sm',learningQualityPage+1<pages?'':'disabled')+'</div>';
}
function learningReportModal(qid){
 const q=qBy(qid);if(!q)return;const flag=S.flags[qid]?.qualityReport;
 modal('Sinalizar questão','<form id="learning-report" class="stack"><p class="muted">Registre o motivo para conferência pessoal. A questão continua no seu banco, mas não será selecionada pelo plano inteligente ou pelo gerador PMPE enquanto estiver sinalizada.</p>'+textArea('Problema encontrado','reason',flag?.reason||'','Ex.: gabarito divergente, artigo alterado, fórmula incompleta…',4,'required maxlength="500"')+'<input type="hidden" name="qid" value="'+esc(qid)+'"><button type="submit" class="btn primary">Salvar sinalização</button></form>');
}
function learningReasonModal(qid){
 const q=qBy(qid),h=attemptHistoryIndex(S.attempts).get(qid);if(!q||!h?.wrong)return toast('Não há erro registrado nesta questão.');
 const prior=S.flags[qid]?.errorReason;
 modal('Por que errei esta questão?','<form id="learning-reason" class="stack">'+select('Motivo informado por você','reason',prior?.type||'',SQ1_REASONS)+textArea('Observação opcional','note',prior?.note||'','O que você vai fazer diferente?',3,'maxlength="500"')+'<input type="hidden" name="qid" value="'+esc(qid)+'"><button type="submit" class="btn primary">Salvar motivo</button></form>');
}
function learningErrorReasonPanel(){
 const counts=Object.fromEntries(SQ1_REASONS.slice(1).map(([k])=>[k,0]));for(const q of S.questions){const k=S.flags[q.id]?.errorReason?.type;if(Object.hasOwn(counts,k))counts[k]++}
 const total=Object.values(counts).reduce((a,b)=>a+b,0);
 return '<section class="panel stack" style="margin-top:16px"><h2>Motivos dos erros</h2><small>Classificação informada por você, por questão, não inferida pelo sistema.</small>'+(total?SQ1_REASONS.slice(1).map(([k,l])=>'<div class="row between"><span>'+esc(l)+'</span><strong>'+counts[k]+'</strong></div>').join(''):'<p class="muted">Registre um motivo na correção ou no caderno de erros.</p>')+'</section>';
}
function learningFlashcardsPage(){
 learningResetUi();if(S.session&&(S.session.reverse||deferredSession(S.session)))return pageHead('Flashcards de erros','Conclua a sessão antes de consultar as respostas.',btn('Retomar sessão','resume','arrow','primary'));
 const list=currentCards(),available=new Set(list.map(q=>q.id));
 if(!learningFlash||!available.has(learningFlash.qid))learningFlash={qid:list[0]?.id,shown:false};
 const q=qBy(learningFlash.qid),n=list.findIndex(x=>x.id===q?.id);
 return pageHead('Flashcards de erros','Recupere o conceito de memória e confirme com o gabarito registrado.',btn('Flashcards de conteúdo','content-home','book','primary')+btn('Questões acertadas','nav-recall','check')+btn('Caderno de erros','nav-errors','error')+(filteredCards?.state===S?btn('Limpar seleção','rev-clear','filter'):''))+(q?lawWarning(q)+'<section class="panel stack flash-card"><div class="row between wrap-row"><strong>Flashcard '+(n+1)+' de '+list.length+'</strong>'+tag(q.subject||'Sem disciplina')+'</div><div class="progress"><span style="width:'+pct(n+1,list.length)+'%"></span></div><h2>'+esc(q.subtopic||q.topic||'Recuperação ativa')+'</h2><p class="pre">'+esc(q.statement)+'</p>'+(safeImg(q.image)?'<img class="question-image" alt="Imagem da questão" src="'+safeImg(q.image)+'">':'')+q.alternatives.map(a=>'<p>'+esc(a.label+') '+a.content)+'</p>').join('')+(learningFlash.shown?'<div class="feedback good"><strong>Resposta: '+esc(q.answer)+'</strong><p class="pre">'+esc(q.explanation||q.alternatives.find(a=>a.label===q.answer)?.content||'Sem comentário.')+'</p>'+guideMarkup(q)+'</div><div class="row wrap-row">'+btn('Ainda não lembro','learn-flash-grade','error','','data-id="again"')+btn('Lembrei','learn-flash-grade','check','primary','data-id="good"')+btn('Motivo do erro','learn-error-reason','flag','sm','data-id="'+esc(q.id)+'"')+'</div>':btn('Mostrar resposta','learn-flash-reveal','check','primary'))+'<div class="row between">'+btn('Anterior','learn-flash-prev','back','sm',n>0?'':'disabled')+btn('Próximo','learn-flash-next','arrow','sm',n+1<list.length?'':'disabled')+'</div><small>A autoavaliação apenas programa a revisão; não cria acerto artificial nas estatísticas nem elimina o erro do histórico.</small></section>': '<div class="panel">'+empty('Nenhum flashcard pendente','Erros e dúvidas com gabarito válido aparecerão aqui.')+'</div>');
}
function learningLawsPage(){
 learningResetUi();const pack=PMPE_LEGAL_RULES.find(p=>p[0]===learningLaw)||PMPE_LEGAL_RULES[0],prefs=learningPrefs(),data=prefs.laws[pack[0]]||{},notes=data.notes&&typeof data.notes==='object'?data.notes:{},marks=Array.isArray(data.marks)?data.marks:[],rows=catalogRows(pack[4]),pool=S.questions.filter(q=>learningLegalPack(q)===pack[0]),query=normalize(learningLawQuery),shown=rows.map((r,i)=>({r,i})).filter(({r})=>!query||normalize(r[0]+' '+r[1]+' '+r[2]).includes(query));
 const url=PMPE_LEGAL_CATALOG.find(q=>q.legalPack===pack[0])?.sourceUrl||CATALOG_SOURCES[pack[3]];
 const verified=data.verifiedAt?dateLabel(data.verifiedAt):'Não conferida por você',stale=!!data.verifiedAt&&Date.now()-new Date(data.verifiedAt).getTime()>90*86400000;
 return pageHead('Biblioteca de legislação','Artigos de referência, seus destaques e prática vinculada à lei.',btn('Lei Seca Verticalizada','content-vertical','file')+btn('Banco pronto','catalog','book','primary'))+lawPanel(pack)+'<div class="grid two mobile-stack"><section class="panel stack"><form id="learning-law-filter" class="stack">'+select('Lei / diploma','pack',pack[0],PMPE_LEGAL_RULES.map(p=>[p[0],p[1]]))+input('Buscar artigo ou conteúdo','query',learningLawQuery,'Art. 5º, direitos…')+'<button class="btn primary" type="submit">Consultar</button></form><h2>'+esc(pack[1])+'</h2><div class="row wrap-row"><a class="btn primary" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Lei seca — fonte original ↗</a>'+btn('Marcar fonte conferida','learn-law-verified','check','sm')+'</div><small>Última conferência manual: '+esc(verified)+(stale?' · reveja a versão vigente.':'')+'; o sistema não consulta mudanças legislativas automaticamente. Os resumos abaixo são paráfrases de estudo, não a redação integral.</small><div class="row wrap-row">'+tag(pool.length+' já importadas')+tag(marks.length+' artigos marcados')+btn('Praticar esta lei','learn-law-practice','arrow','primary')+'</div></section><section class="panel stack"><h2>Texto legal e notas offline</h2><p class="muted">Abra a fonte oficial, copie os trechos da lei seca que você deseja estudar e salve-os aqui. O texto fica privado no perfil, disponível offline e no backup/sincronização da sua conta. Não é atualizado automaticamente.</p><form id="learning-law-text" class="stack">'+textArea('Seu texto legal (opcional)','text',String(data.text||''),'Cole trechos oficiais ou suas próprias notas…',7,'maxlength="45000"')+'<small>Até 45.000 caracteres por diploma, 120.000 no total para manter a sincronização leve.</small><button class="btn" type="submit">Salvar texto offline</button></form></section></div><section class="panel stack" style="margin-top:16px"><div class="row between wrap-row"><h2>Artigos e objetivos de estudo</h2><small>'+shown.length+' de '+rows.length+'</small></div>'+shown.map(({r,i})=>{
 const [ref,concept,rule]=r,key=String(i),note=String(notes[key]||'');
 return '<article class="panel small stack law-card '+(marks.includes(key)?'law-marked':'')+'"><div class="row between wrap-row"><div>'+tag(ref,marks.includes(key)?'good':'')+' <strong>'+esc(concept)+'</strong></div><div class="row wrap-row">'+btn(marks.includes(key)?'Marcado ✓':'Marcar artigo','learn-law-mark','flag','sm','data-id="'+i+'"')+btn('Praticar artigo','learn-law-practice','arrow','sm','data-id="'+i+'"')+btn(note?'Editar anotação':'Anotar','learn-law-note','edit','sm','data-id="'+i+'"')+'</div></div><p class="pre">'+esc(rule)+'</p>'+(note?'<div class="callout">'+ico('book')+'<span class="pre">'+esc(note)+'</span></div>':'')+'</article>';
 }).join('')+(shown.length?'':empty('Nenhum artigo encontrado','Tente outro termo ou selecione outro diploma.'))+'</section>';
}
async function learningLawUpdate(change){
 const pack=PMPE_LEGAL_RULES.find(p=>p[0]===learningLaw);if(!pack)return false;
 const p=learningPrefs(),laws={...p.laws,[pack[0]]:{...(p.laws[pack[0]]||{}),...change}};
 return learningSavePrefs({laws});
}
function learningLawNote(index){
 const pack=PMPE_LEGAL_RULES.find(p=>p[0]===learningLaw),r=catalogRows(pack[4])[index];if(!r)return;
 modal('Anotação — '+r[0],'<form id="learning-law-note" class="stack"><p>'+esc(r[1])+'</p>'+textArea('Anotação pessoal','note',learningPrefs().laws[pack[0]]?.notes?.[String(index)]||'','Anote exceções, jurisprudência ou macetes…',5,'maxlength="1500"')+'<input name="pack" type="hidden" value="'+esc(pack[0])+'"><input name="index" type="hidden" value="'+index+'"><button class="btn primary" type="submit">Salvar anotação</button></form>');
}
async function learningLawPractice(index){
 const pack=PMPE_LEGAL_RULES.find(p=>p[0]===learningLaw),r=index!==undefined?catalogRows(pack[4])[index]:null,provision=r?.[0]||'';
 const pool=learningPool(S,'pmpe').filter(c=>learningLegalMatches(c.q,pack[0],provision));
 const plan=learningRecommendation(S,{scope:'pmpe',pool,count:Math.min(30,pool.length),seed:day()+'|'+pack[0]+'|'+provision});
 await learningSaveSelection(plan.chosen,{name:pack[1]+(provision?' · '+provision:'')});
}
function learningInstallPanel(){
 const standalone=typeof matchMedia==='function'&&matchMedia('(display-mode: standalone)').matches;
 return '<section class="panel stack" style="margin-top:16px"><h2>Instalar e proteger seus dados</h2><div class="row wrap-row">'+tag(standalone?'Modo aplicativo':'Modo navegador',standalone?'good':'')+btn('Instalar StudyQuest','learn-install','download','primary')+btn('Verificar backup','learn-backup-check','archive')+'</div><small>Android: Chrome → menu → Instalar app ou Adicionar à tela inicial. Windows: Edge ou Chrome → menu de aplicativos / instalar. O navegador precisa suportar instalação PWA. Último backup solicitado: '+esc(learningPrefs().backupAt?dateLabel(learningPrefs().backupAt):'não registrado')+'.</small></section>';
}
async function learningInstall(){
 if(learningInstallPrompt){const p=learningInstallPrompt;learningInstallPrompt=null;try{await p.prompt();const c=await p.userChoice;toast(c.outcome==='accepted'?'Instalação solicitada.':'Instalação não confirmada.')}catch{toast('Use o menu do navegador para instalar.')}return}
 modal('Instalar o StudyQuest','<div class="stack"><p>Android (Chrome): toque nos três pontos e escolha Instalar aplicativo ou Adicionar à tela inicial.</p><p>Windows (Chrome/Edge): use o ícone de instalação na barra de endereço ou o menu Aplicativos.</p><small>Se a opção não aparecer, verifique a conexão, visite a página novamente e use um navegador compatível. A instalação não é necessária para resolver questões offline.</small></div>');
}
function learningPdfModal(notebookId=null){
 const n=notebookId?nbBy(notebookId):null,ids=n?notebookIds(n):filterQuestions(filters).map(q=>q.id);
 if(!ids.length)return toast('Não há questões para exportar.');
 const name=n?.name||'Questões filtradas';
 modal('Exportar caderno em PDF','<form id="learning-pdf" class="stack"><p>'+esc(name)+' · '+ids.length+' questões disponíveis</p>'+input('Quantidade (ordem atual)','count',Math.min(180,ids.length),'','number','min="1" max="'+Math.min(300,ids.length)+'" required')+select('Arquivo','kind','exam',[['exam','Caderno de prova (sem respostas)'],['sheet','Cartão-resposta'],['key','Gabarito comentado']])+'<label class="check-label"><input name="sheet" type="checkbox" checked> Incluir cartão-resposta no caderno</label><small>Exportação local, até 300 por arquivo. C/E usa A=Certo e B=Errado. Anuladas e sem gabarito aparecem identificadas. Imagens não anexadas ao registro continuam somente no PDF original; confira as questões que dependem delas. Não inclui suas notas, flags ou histórico.</small><button class="btn primary" type="submit">Gerar PDF</button></form>');
 const f=$('#learning-pdf');f._ids=ids;f._name=name;f._state=S;
}
async function learningPdfExport(form,data){
 if(examPdfBusy||form._state!==S)return toast('Gere novamente a seleção.');
 const number=Math.floor(Number(data.count)),kind=data.kind;if(!Number.isInteger(number)||number<1||number>300||!['exam','sheet','key'].includes(kind))return toast('Seleção de exportação inválida.');
 const state=S,byId=new Map(S.questions.map(q=>[q.id,q])),items=form._ids.slice(0,number).map(i=>byId.get(i));
 if(!items.length||items.some(q=>!q||!q.statement.trim()||q.alternatives.filter(a=>a.content.trim()).length<2))return toast('Há questões ausentes ou incompletas. Revise antes de exportar.');
 const questions=structuredClone(items);examPdfBusy=true;toast('Gerando PDF no dispositivo…');
 try{
  for(const q of questions){
   if(q.image&&!safeImg(q.image))throw Error('Imagem em formato não reconhecido.');
   if(q.image?.startsWith('data:image/webp')){const img=new Image();img.src=q.image;await img.decode();const canvas=document.createElement('canvas');canvas.width=img.width;canvas.height=img.height;canvas.getContext('2d').drawImage(img,0,0);q.image=canvas.toDataURL('image/png')}
  }
  const meta={name:form._name,code:'SQ-'+day(),generic:true,includeSheet:!!data.sheet,minutes:0};
  const bytes=await renderExamPdf(questions,meta,kind,await examGetPdfDeps());
  if(S!==state||cloudSwitching)return toast('Conta alterada; exportação cancelada.');
  examDownload(bytes,'StudyQuest-'+day()+'-'+kind+'.pdf');closeModal();toast('PDF gerado no dispositivo.');
 }catch(e){toast('Não foi possível gerar PDF: '+e.message)}finally{examPdfBusy=false}
}
async function learningBackupCheck(file){
 try{const data=JSON.parse(await file.text());if(!validBackup(data))throw Error('Formato incompatível ou corrompido.');
  const s=data.state,duplicates=s.questions.length-new Set(s.questions.map(q=>q.id)).size;
  modal('Verificação do backup','<div class="stack"><p>'+esc(file.name)+'</p>'+tag(duplicates?'IDs duplicados: '+duplicates:'Estrutura reconhecida',duplicates?'warn':'good')+'<div class="row between"><span>Questões</span><strong>'+s.questions.length+'</strong></div><div class="row between"><span>Cadernos</span><strong>'+s.notebooks.length+'</strong></div><div class="row between"><span>Tentativas</span><strong>'+s.attempts.length+'</strong></div><div class="row between"><span>PDFs incluídos</span><strong>'+Object.keys(data.pdfs||{}).length+'</strong></div><small>Nenhum registro foi restaurado ou alterado. A verificação não garante integridade de todo PDF interno; use Restaurar backup somente quando desejar substituir os dados da conta atual.</small></div>');
 }catch(e){toast('Backup inválido: '+e.message)}
}
function learningBackupModal(){modal('Verificar backup sem restaurar','<div class="stack"><p class="muted">Selecione um backup StudyQuest para conferir sua estrutura. Nenhum dado será substituído.</p><input type="file" id="learning-backup-file" accept=".json,application/json"></div>')}
async function learningAction(a,b){
 learningResetUi();const key=b.dataset.id;
 switch(a){
 case'learn-start':await learningStartToday(true);break;
 case'learn-save':await learningStartToday(false);break;
 case'learn-topic':await learningStartTopic(key);break;
 case'learn-week':await learningWeekly();break;
 case'learn-studied':{
  const p=learningPrefs(),rows=learningProgress(S,p.scope);if(!rows.some(r=>r.key===key))return;
  const studied={...p.studied};if(studied[key])delete studied[key];else studied[key]=true;if(await learningSavePrefs({studied}))render();break;
 }
 case'learn-syllabus-prev':learningSyllabusIndex--;render();break;
 case'learn-syllabus-next':learningSyllabusIndex++;render();break;
 case'learn-quality-scan':learningQuality=null;render();toast('Análise local concluída. Nenhuma questão alterada.');break;
 case'learn-quality-prev':learningQualityPage--;render();break;
 case'learn-quality-next':learningQualityPage++;render();break;
 case'learn-import-review':{const state=S,q=PMPE_CATALOG.find(x=>x.id===key);if(!q)return;await learningSaveSelection([{q}],{name:'Revisão de qualidade',start:false});if(S!==state)return;const current=S.questions.find(x=>x.id===q.id||x.catalogId===q.catalogId);if(current){go('quality');questionModal(current)}break;}
 case'learn-report':learningReportModal(key);break;
 case'learn-report-close':{if(!confirm('Encerrar a sinalização pessoal? As demais pendências automáticas continuarão visíveis.'))return;const report=S.flags[key]?.qualityReport;if(report&&await learningSaveFlag(key,{qualityReport:{...report,open:false,closedAt:now()}}))render();break;}
 case'learn-error-reason':learningReasonModal(key);break;
 case'learn-flash-reveal':if(learningFlash){learningFlash.shown=true;render()}break;
 case'learn-flash-prev':case'learn-flash-next':{const list=currentCards(),i=list.findIndex(q=>q.id===learningFlash?.qid),q=list[i+(a==='learn-flash-next'?1:-1)];if(q){learningFlash={qid:q.id,shown:false};render()}break;}
 case'learn-flash-grade':{
  const qid=learningFlash?.qid;if(!qid||!learningFlash?.shown||!learningCanWrite()||S.session&&deferredSession(S.session))return;
  const state=S,old=state.reviews[qid],r=old?.reverse?reverseSchedule(qid,key!=='good'):schedule(qid,key!=='good');
  if(!await save()){if(S===state){if(old)state.reviews[qid]=old;else delete state.reviews[qid]}return toast('Não foi possível salvar revisão.')}
  if(S!==state)return;const list=currentCards(),i=list.findIndex(q=>q.id===qid),next=list[i+1]||list[0];learningFlash={qid:next?.id,shown:false};render();toast('Revisão marcada para '+dateLabel(r.due)+'.');break;
 }
 case'learn-law-verified':if(confirm('Você conferiu o texto vigente na fonte oficial? Este registro é apenas sua conferência pessoal.')){if(await learningLawUpdate({verifiedAt:now()}))render()}break;
 case'learn-law-mark':{const pack=PMPE_LEGAL_RULES.find(p=>p[0]===learningLaw),valid=catalogRows(pack[4]);if(!valid[Number(key)])return;const saved=learningPrefs().laws[learningLaw]?.marks,old=Array.isArray(saved)?saved:[],marks=old.includes(key)?old.filter(k=>k!==key):[...old,key];if(await learningLawUpdate({marks}))render();break}
 case'learn-law-note':learningLawNote(Number(key));break;
 case'learn-law-practice':await learningLawPractice(key===undefined?undefined:Number(key));break;
 case'learn-pdf-open':learningPdfModal(key||null);break;
 case'learn-install':await learningInstall();break;
 case'learn-backup-check':learningBackupModal();break;
 }
}
async function learningSubmit(id,form,data){
 const p=learningPrefs();
 switch(id){
 case'learning-prefs':{
  const days=Array.from({length:7},(_,i)=>i).filter(i=>data['d'+i]);
  if(!days.length)return toast('Selecione pelo menos um dia de estudo.');
  if(await learningSavePrefs({scope:data.scope==='personal'?'personal':'pmpe',minutes:Math.min(720,Math.max(15,Math.round(Number(data.minutes)||120))),days,examDate:/^\d{4}-\d{2}-\d{2}$/.test(data.examDate)?data.examDate:'',autoReview:!!data.autoReview})){render();toast('Plano recalculado.')}break;
 }
 case'learning-syllabus-filter':learningSyllabusQuery=String(data.query||'').slice(0,200);learningSyllabusFilter=data.filter;learningSyllabusIndex=0;render();break;
 case'learning-quality-filter':learningQualityFilter=data.filter;learningIncludeCatalog=!!data.catalog;learningQualityPage=0;render();break;
 case'learning-report':if(!String(data.reason||'').trim())return toast('Informe o motivo.');if(await learningSaveFlag(data.qid,{qualityReport:{open:true,reason:String(data.reason).trim().slice(0,500),at:now()}})){closeModal();render();toast('Sinalização salva.')}break;
 case'learning-reason':if(!SQ1_REASONS.some(([key])=>key===data.reason))return;if(await learningSaveFlag(data.qid,{errorReason:{type:data.reason,note:String(data.note||'').slice(0,500),at:now()}})){closeModal();render();toast('Motivo salvo.')}break;
 case'learning-law-filter':if(!PMPE_LEGAL_RULES.some(x=>x[0]===data.pack))return;learningLaw=data.pack;learningLawQuery=String(data.query||'').slice(0,200);render();break;
 case'learning-law-text':{const text=String(data.text||'').slice(0,45000),total=Object.entries(p.laws).filter(([key])=>key!==learningLaw).reduce((n,[,law])=>n+String(law?.text||'').length,0)+text.length;if(total>120000)return toast('Limite total de texto offline atingido. Reduza os trechos salvos.');if(await learningLawUpdate({text})){render();toast('Texto salvo.')}break;}
 case'learning-law-note':if(data.pack!==learningLaw)return;{const pack=PMPE_LEGAL_RULES.find(p=>p[0]===learningLaw),index=Number(data.index);if(!Number.isInteger(index)||!catalogRows(pack[4])[index])return;const notes={...(p.laws[learningLaw]?.notes||{})};const note=String(data.note||'').trim().slice(0,1500);if(note)notes[String(index)]=note;else delete notes[String(index)];const total=Object.values({...p.laws,[learningLaw]:{notes}}).reduce((n,law)=>n+Object.values(law?.notes||{}).reduce((m,t)=>m+String(t).length,0),0);if(total>60000)return toast('Limite de anotações de legislação atingido.');if(await learningLawUpdate({notes})){closeModal();render();toast('Anotação salva.')}break;}
 case'learning-pdf':await learningPdfExport(form,data);break;
 }
}
