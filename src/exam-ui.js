/* Generated draft is account-scoped and contains a fixed ordered snapshot.
   PDF export does not change question data. Saving adds only the chosen missing questions. */
let examDraft=null,examBusy=false,examPdfBusy=false;
function examConfigDefault(){return {counts:[10,10,10,10,10,10],difficulty:'mixed',profile:'edital',source:'all',minutes:240,mix:[3,5,2],preferNew:true,includeSheet:true,adaptWeak:false}}
function examStateValid(d){return !!d&&d.state===S&&d.epoch===(typeof cloudEpoch==='undefined'?0:cloudEpoch)&&!cloudSwitching}
function examForm(config=examConfigDefault()){
 examDraft=null;
 modal('Gerador de simulados — PMPE / AOCP','<div class="stack"><p class="muted">Modelo de treinamento do Edital 001/2026: 60 questões, 10 por grupo, cinco alternativas. No catálogo autoral, o nível médio combina aplicação e interpretação no estilo AOCP. O difícil exige um passo adicional ou distinções mais sutis. Níveis estimados, sem calibração oficial. O edital prevê cinco horas para a prova objetiva e redação em conjunto; o tempo sugerido aqui é ajustável. <a href="'+PMPE_EDITAL+'" target="_blank" rel="noopener noreferrer">Edital</a> · <a href="https://blog.projetobravo.com.br/analise-prova-pmpe-soldado-2024/" target="_blank" rel="noopener noreferrer">Análise da prova de 2024</a>.</p><form id="exam-form" class="stack"><div class="grid two mobile-stack">'+select('Dificuldade','difficulty',config.difficulty,[['mixed','Mista — fácil, média e difícil'],...EXAM_LEVELS])+select('Perfil de conteúdo','profile',config.profile,[['edital','Edital — variedade por assunto'],['historic','Inspirado na prova de 2024 — distribuição aproximada']])+select('Origem de questões','source',config.source,[['all','Banco pronto + minhas questões'],['aocp','Somente adaptações AOCP com fonte'],['catalog','Banco pronto por dificuldade'],['personal','Somente minhas questões classificadas']])+input('Tempo limite em minutos (0 = livre)','minutes',config.minutes,'','number','min="0" max="600" step="1" required')+'</div><section class="panel stack"><div class="row between wrap-row"><h3>Quantidade por disciplina</h3><span class="muted">Padrão: 60 questões</span></div><div class="grid two mobile-stack">'+PMPE_GROUPS.map(([g],i)=>input(g,'count'+i,config.counts[i],'','number','min="0" max="100" step="1" required')).join('')+'</div><small>Altere as quantidades para personalizar. Limite: 180 questões. Os blocos permanecerão na ordem das disciplinas do edital.</small></section><section class="panel stack"><h3>Proporção do modo misto</h3><div class="grid three mobile-stack">'+EXAM_LEVELS.map((l,i)=>input(l+' (peso)','mix'+i,config.mix[i],'','number','min="0" max="100" step="1" required')).join('')+'</div><small>Por padrão, 30% fáceis, 50% médias e 20% difíceis. Os pesos são convertidos em cotas inteiras por disciplina. Só são usados no modo misto.</small></section><label class="check"><input type="checkbox" name="preferNew" '+(config.preferNew?'checked':'')+'> Priorizar questões ainda não resolvidas</label><label class="check"><input type="checkbox" name="adaptWeak" '+(config.adaptWeak?'checked':'')+'> Priorizar meus assuntos fracos dentro das cotas do edital</label><label class="check"><input type="checkbox" name="includeSheet" '+(config.includeSheet?'checked':'')+'> Incluir cartão-resposta em branco no PDF da prova</label><small>Somente questões A–E com gabarito válido, matéria/assunto e dificuldade definidos. Importe ou classifique as suas questões para usá-las nesta seleção. A geração ainda não altera o seu banco.</small><button type="submit" class="btn primary">'+ico('timer')+' Gerar simulado</button></form></div>',true);
}
function examGenerate(data){
 if(examBusy||cloudSwitching)return toast('Aguarde a troca de conta ou a gravação.');
 const config={counts:PMPE_GROUPS.map((_,i)=>Number(data['count'+i])),difficulty:data.difficulty,profile:data.profile,source:data.source,minutes:Number(data.minutes),mix:EXAM_LEVELS.map((_,i)=>Number(data['mix'+i])),preferNew:!!data.preferNew,includeSheet:!!data.includeSheet,adaptWeak:!!data.adaptWeak};
 const plan=planPmpeExam(S,config);
 if(!plan.ok){
  examDraft={state:S,epoch:typeof cloudEpoch==='undefined'?0:cloudEpoch,config};
  return modal('Não há questões suficientes','<div class="stack">'+(plan.error?'<p>'+esc(plan.error)+'</p>':'<p>As cotas selecionadas não podem ser atendidas. O sistema não substituiu questões por outro nível sem autorização.</p><ul>'+plan.shortages.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>')+btn('Alterar configuração','exam-edit','back','primary')+'</div>',true);
 }
 const code='SQ-'+id().replace(/-/g,'').slice(0,8).toUpperCase();
 const meta={name:'Simulado PMPE • '+code,code,minutes:plan.minutes,difficulty:plan.difficulty,profile:plan.profile,includeSheet:config.includeSheet,counts:config.counts,mix:config.mix,createdAt:now()};
 examDraft={state:S,epoch:typeof cloudEpoch==='undefined'?0:cloudEpoch,config,meta,plan,questions:structuredClone(plan.questions)};
 examPreview();
}
function examPreview(){
 const d=examDraft;if(!examStateValid(d)||!d.plan)return toast('Gere um novo simulado.');
 const p=d.plan,n=d.questions.length,levels=EXAM_LEVELS.map((_,i)=>p.rows.reduce((a,r)=>a+r.levels[i],0));
 modal('Simulado pronto — '+n+' questões','<div class="stack"><div class="row between wrap-row"><div><h3>'+esc(d.meta.name)+'</h3><small>'+d.questions.filter(q=>q.aocpRef).length+' de '+n+' com referência AOCP · '+esc(p.profile==='historic'?'Perfil temático aproximado de 2024':'Distribuição por edital')+' · '+(d.meta.minutes?d.meta.minutes+' minutos':'Sem limite')+'</small></div>'+btn('Gerar outro','exam-regenerate','timer','sm')+'</div><div class="grid three mobile-stack">'+EXAM_LEVELS.map((l,i)=>'<div class="panel small"><small>'+l+'</small><h2>'+levels[i]+'</h2></div>').join('')+'</div><div class="table-wrap"><table><thead><tr><th>Grupo</th><th>Fácil</th><th>Média</th><th>Difícil</th><th>Total</th></tr></thead><tbody>'+p.rows.filter(r=>r.count).map(r=>'<tr><td>'+esc(r.group)+'</td>'+r.levels.map(x=>'<td>'+x+'</td>').join('')+'<td>'+r.count+'</td></tr>').join('')+'</tbody></table></div>'+(p.deviations.length?'<div class="notice"><p><strong>Ajustes nos temas:</strong></p><ul>'+p.deviations.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>':'')+(p.profile==='historic'?'<details><summary>Ver distribuição temática planejada / obtida</summary>'+p.rows.filter(r=>r.count).map(r=>'<div style="margin:10px 0"><strong>'+esc(r.group)+'</strong>'+r.buckets.map(b=>'<div class="row between"><small>'+esc(b.label)+'</small><small>'+b.actual+' / '+b.target+'</small></div>').join('')+'</div>').join('')+'</details>':'')+'<small>A ordem das questões será a mesma no PDF, no cartão-resposta, no gabarito e na sessão iniciada por aqui. '+d.plan.catalogIds.length+' questões prontas ainda não estão no seu banco; ao salvar ou iniciar, serão adicionadas somente as necessárias.</small><section class="panel stack"><h3>Exportação em PDF</h3><div class="row wrap-row">'+btn('Caderno de prova','exam-pdf','download','primary','data-id="exam"')+btn('Cartão-resposta','exam-pdf','download','','data-id="sheet"')+btn('Gabarito comentado','exam-pdf','download','','data-id="key"')+'</div><small>Os arquivos são gerados localmente, sem enviar suas questões a serviços externos. O gabarito fica em arquivo separado.</small></section><div class="row wrap-row">'+btn('Iniciar simulado','exam-start','timer','primary')+btn('Preencher gabarito direto','exam-sheet','check')+btn('Salvar caderno','exam-save','book')+btn('Alterar configuração','exam-edit','back','ghost')+'</div></div>',true);
}
function examEdit(){if(examStateValid(examDraft))examForm(examDraft.config||examConfigDefault());else examForm()}
function examRegenerate(){
 if(!examStateValid(examDraft)||!examDraft.config)return examForm();
 const c=examDraft.config,data={...c};c.counts.forEach((v,i)=>data['count'+i]=v);c.mix.forEach((v,i)=>data['mix'+i]=v);examGenerate(data);
}
function examSignature(q){return JSON.stringify([q.statement,q.alternatives,q.answer,q.image||null,q.explanation||'',q.subject,q.topic,q.difficulty])}
async function examPersist(mode){
 const d=examDraft;if(examBusy||!examStateValid(d)||!d.plan||!dbOK||cloudBusy||cloudConflict.length)return toast('Aguarde a sincronização ou gere outro simulado.');
 if(mode!=='save'&&S.session)return toast('Há uma sessão em andamento. Conclua-a antes de iniciar outra; você pode salvar este caderno agora.');
 const state=S;
 const resolved=typeof refreshSelection==='function'&&!state.session?refreshSelection(state,d.questions.map(q=>q.id)):state.questions;
 const known=new Map(resolved.map(q=>[q.id,q])),refs=new Map(resolved.filter(q=>q.catalogId).map(q=>[q.catalogId,q]));
 // Recheck the ordered snapshot against current data before saving; never overwrite a user edit.
 const ids=[],created=[],signatures=new Map();
 for(const q of state.questions){const f=questionFingerprint(q);if(f){const hits=signatures.get(f)||[];hits.push(q);signatures.set(f,hits)}}
 for(const q of d.questions){
  const fromCatalog=d.plan.catalogIds.includes(q.id),current=known.get(q.id)||(q.catalogId?refs.get(q.catalogId):null);
  if(current){if(examSignature(current)!==examSignature(q))return toast('Uma questão foi alterada. Gere outro simulado para manter o PDF e o cartão alinhados.');ids.push(current.id);continue}
  if(!fromCatalog)return toast('Uma questão foi removida. Gere outro simulado.');
  const matches=signatures.get(questionFingerprint(q))||[];
  if(matches.length)return toast('O banco mudou desde a geração. Gere outro simulado para evitar duplicação.');
  const fresh=qBase({...structuredClone(q),sourceKind:'catalog'});created.push(fresh);ids.push(fresh.id);
 }
 const previousQ=state.questions,previousN=state.notebooks;
 const prior=state.notebooks.find(n=>n.exam?.code===d.meta.code);
 if(prior&&JSON.stringify(prior.qids)!==JSON.stringify(ids))return toast('O caderno deste simulado foi alterado; gere outro para manter a ordem.');
 examBusy=true;state.questions=[...resolved,...created];
 if(!prior)state.notebooks=[...state.notebooks,{id:id(),name:d.meta.name,qids:ids,createdAt:now(),type:'manual',exam:{...d.meta}}];
 const writtenQ=state.questions,writtenN=state.notebooks;let ok;
 try{ok=await save()}finally{examBusy=false}
 if(!ok){if(S===state){if(state.questions===writtenQ)state.questions=previousQ;if(state.notebooks===writtenN)state.notebooks=previousN}return toast('Não foi possível gravar o caderno. Tente novamente.')}
 if(!examStateValid(d))return;
 examDraft=null;closeModal();
 if(mode==='save'){go('notebooks');toast('Simulado salvo com '+ids.length+' questões.')}
 else if(state.session){go('notebooks');toast('Simulado salvo; conclua a sessão atual antes de iniciar.')}
 else startSession(ids,d.meta.name,mode,d.meta.minutes);
}
async function examExport(kind,notebookId=null){
 if(examPdfBusy)return toast('Aguarde a geração do PDF.');
 const state=S,epoch=typeof cloudEpoch==='undefined'?0:cloudEpoch;
 let questions,meta;
 if(notebookId){
  const nb=nbBy(notebookId);if(!nb?.exam)return toast('Caderno de simulado não encontrado.');
  questions=nb.qids.map(qBy);meta=nb.exam;
  if(questions.some(q=>!q||!examEligible(q,true)))return toast('O caderno contém questões removidas ou sem gabarito, dificuldade ou classificação válida.');
 }else{
  const d=examDraft;if(!examStateValid(d)||!d.plan)return toast('Gere outro simulado.');
  questions=d.questions;meta=d.meta;
 }
 // snapshot for asynchronous generation, never publish to a remote renderer.
 questions=structuredClone(questions);meta=structuredClone(meta);examPdfBusy=true;
 toast('Preparando PDF…');
 try{
  const bytes=await renderExamPdf(questions,meta,kind,await examGetPdfDeps());
  if(S!==state||epoch!==(typeof cloudEpoch==='undefined'?0:cloudEpoch)||cloudSwitching)return toast('A conta mudou; exportação cancelada.');
  examDownload(bytes,'StudyQuest-'+meta.code+'-'+({exam:'prova',sheet:'cartao-resposta',key:'gabarito-comentado'}[kind])+'.pdf');toast('PDF gerado.');
 }catch(e){console.error('Falha na geração do PDF',e);toast('Não foi possível gerar o PDF: '+(e.message||e))}
 finally{examPdfBusy=false}
}
function examNotebookExport(id){
 const n=nbBy(id);if(!n?.exam)return;
 modal('Exportar simulado','<div class="stack"><p>'+esc(n.name)+'</p><small>O PDF usa a ordem salva no caderno e o conteúdo atual das questões. Se você editou uma questão após imprimir, reexporte os dois arquivos.</small><div class="row wrap-row">'+btn('Caderno de prova','exam-nb-pdf','download','primary','data-id="'+esc(id)+'" data-kind="exam"')+btn('Cartão-resposta','exam-nb-pdf','download','','data-id="'+esc(id)+'" data-kind="sheet"')+btn('Gabarito comentado','exam-nb-pdf','download','','data-id="'+esc(id)+'" data-kind="key"')+'</div></div>');
}
function examNotebookStart(id,mode){
 const n=nbBy(id);if(!n?.exam||!examStateReady())return;
 if(S.session)return toast('Conclua sua sessão em andamento antes de iniciar outra.');
 const qs=n.qids.map(qBy);if(qs.some(q=>!q||!examEligible(q,true)))return toast('Revise as questões indisponíveis ou alteradas antes de iniciar.');
 // A previously exported exam is a frozen sequence; preserve its answer card.
 if(typeof aocpRetired==='function'&&qs.some(aocpRetired)&&!confirm('Este simulado salvo contém questões que saíram dos novos treinos por conferência de fonte. Manter o caderno e o cartão-resposta originais?'))return;
 startSession(n.qids.slice(),n.name,mode,n.exam.minutes||0,false,true);
}
function examStateReady(){if(!dbOK||cloudSwitching||cloudBusy||cloudConflict.length){toast('Aguarde a sincronização.');return false}return true}
