document.addEventListener('click',async event=>{const b=event.target.closest('[data-action]');if(!b||b.disabled)return;if(batchImport?.busy&&b.dataset.action!=='ocr-cancel')return;let a=b.dataset.action,i=b.dataset.id,index=Number(b.dataset.index);if(a==='nav'&&b.dataset.route==='flashcards'){filteredCards=null;learningFlash=null}if(a.startsWith('learn-')){await learningAction(a,b);return;}if(a.startsWith('cloud-')){await sqHandleAction(a);return;}if(a==='close-overlay'){if(event.target===b)closeModal();return}if(a.startsWith('nav-')){go(a.slice(4));return}
switch(a){
case'content-home':contentOpen();break;
case'content-errors':go('flashcards');break;
case'content-vertical':contentVertical();break;
case'content-guide':go('guide');break;
case'content-topic':{const t=PMPE_TOPICS.find(x=>x.id===i);if(t)contentOpen(t.group,t.id);break}
case'content-start':contentStart(i,i==='due'?30:20);break;
case'content-reveal':contentView.shown=true;render();break;
case'content-grade':await contentGradeAction(i);break;
case'content-skip':contentView.queue.shift();contentView.shown=false;render();break;
case'content-end':contentView.queue=[];contentView.shown=false;render();break;
case'vertical-article':contentVertical(i);break;
case'vertical-block':verticalView.block=i;render();$('#vertical-study')?.scrollIntoView({block:'start'});break;
case'vertical-read':case'vertical-read-block':await verticalRead(i,a==='vertical-read-block');break;
case'vertical-cards':case'vertical-one':verticalCards(a==='vertical-one'?i:'');break;
case'vertical-questions':await verticalQuestions(i);break;
case'aocp-topic':{const [topic,level,section]=i.split('-');await aocpStart({topic,level,section,count:20,shortcut:true});break}
case'series-jump':$('#series')?.scrollIntoView({block:'start'});break;
case'series-open':seriesOpen(i);break;
case'series-start':await seriesStart(i);break;
case'series-last':lastResults=S.results.slice().reverse().find(r=>r.seriesBlock);if(lastResults)go('results');break;
case'adaptive':await adaptiveStart(i);break;
case'master-quality':go('quality');break;
case'measure-local':await measureLocal();break;
case'usage-save':await usageSave();break;
case'watch-text':await watchLaw(i,false,true);break;
case'watch-law':case'watch-ack':await watchLaw(i,a==='watch-ack');break;
case'cf-jump':document.querySelector('.cf-shelf')?.scrollIntoView({block:'start'});break;
case'cf-open':cfOpen(i);break;
case'cf-start':await cfStart(i);break;
case'cf-last':lastResults=S.results.slice().reverse().find(r=>r.cfBlock);if(lastResults)go('results');break;
case'rev-filtered':syncErrorFilters();filteredCards={state:S,filters:{...errorFilters}};learningFlash=null;go('flashcards');break;
case'rev-clear':filteredCards=null;learningFlash=null;render();break;
case'rev-show':case'rev-next':case'rev-prev':case'rev-remember':case'rev-forgot':await recallAction(a);break;
case'rev-due':await reverseStart(reversePending().sort((a,b)=>S.reviews[a.id].due.localeCompare(S.reviews[b.id].due)).slice(0,20),'Revisão de erros e chutes',true,true);break;
case'rev-last':lastResults=S.results.slice().reverse().find(x=>x.reverse);go('results');break;
case'rev-retry':{const r=lastResults||S.results.at(-1);if(r?.reverse)await reverseStart(r.answers.filter(x=>x.correct===false||x.guessed&&x.correct===true).map(x=>qBy(x.qid)),r.name,r.clock,true,r.cfBlock);break}
case'rev-save':if($('#rev-note')&&await reverseNote($('#rev-note')))toast('Anotação salva no Caderno de Erros.');break;
case'rev-check':if(deferredSession(S.session))checkSheet(S.session);break;
case'rev-jump':if(deferredSession(S.session)){closeModal();S.session.answerSheet=false;navigateQuestion(index)}break;
case'nav':go(b.dataset.route);break;
case'toggle-menu':mobileOpen=!mobileOpen;$('.sidebar').classList.toggle('open',mobileOpen);break;
case'theme':S.profile.theme=S.profile.theme==='dark'?'light':'dark';save();render();break;
case'demo':demo();break;
case'clear-filters':filters={};bankPage=0;render();break;
case'catalog':catalogModal();break;
case'exam-open':examForm();break;
case'exam-edit':examEdit();break;
case'exam-regenerate':examRegenerate();break;
case'exam-start':await examPersist('sim');break;
case'exam-sheet':await examPersist('sheet');break;
case'exam-save':await examPersist('save');break;
case'exam-pdf':await examExport(i);break;
case'exam-nb-export':examNotebookExport(i);break;
case'exam-nb-pdf':await examExport(b.dataset.kind,i);break;
case'exam-nb-start':examNotebookStart(i,b.dataset.mode);break;
case'catalog-add':await catalogAdd(i);break;
case'catalog-topic':await catalogAdd(i,true);break;
case'review-classification':await runClassificationReview(true);break;
case'review-next':reviewPage++;showReviewResult();break;
case'review-prev':reviewPage--;showReviewResult();break;
case'review-apply':await applyReviewBatch();break;
case'classify-existing':await prepareExistingClassification();break;
case'apply-classification':await applyExistingClassification();break;
case'bank-prev':bankPage--;render();break;
case'bank-next':bankPage++;render();break;
case'new-q':questionModal();break;
case'edit-q':questionModal(qBy(i));break;
case'delete-q':if(confirm('Excluir esta questão e seu histórico? Esta ação não pode ser desfeita.')){S.questions=S.questions.filter(q=>q.id!==i);S.attempts=S.attempts.filter(a=>a.qid!==i);S.notebooks.forEach(n=>n.qids=n.qids.filter(qid=>qid!==i));delete S.flags[i];delete S.notes[i];delete S.reviews[i];if(S.session?.qids.includes(i))S.session=null;save();closeModal();render();toast('Questão excluída.')}break;
case'make-filter':makeFilterModal();break;
case'delete-nb':if(confirm('Excluir somente este caderno? As questões e seus históricos ficam no banco.')){S.notebooks=S.notebooks.filter(n=>n.id!==i);save();render();toast('Caderno excluído.')}break;
case'start-bank':startDialog(S.questions.map(q=>q.id),'Banco de questões');break;
case'start-filter':startDialog(filterQuestions(filters).map(q=>q.id),'Questões filtradas');break;
case'start-mixed':startDialog(filterQuestions(filters).map(q=>q.id),'Simulado misto','sim',false,'balanced');break;
case'retry-session-errors':{const r=lastResults||S.results.at(-1);startDialog(sessionWrongIds(r,S.questions),'Erros da sessão: '+(r?.name||'Estudo'));break;}
case'single':startDialog([i],qTitle(qBy(i)));break;
case'start-nb':case'sim-nb':{let n=nbBy(i);if(n)startDialog(notebookIds(n),n.name,a==='sim-nb'?'sim':'study');break;}
case'start-errors':syncErrorFilters();startDialog(errorRows(errorFilters).map(r=>r.q.id),'Caderno de erros · seleção filtrada');break;
case'errors-clear':errorFilters={};errorPage=0;render();break;
case'errors-prev':errorPage--;render();break;
case'errors-next':errorPage++;render();break;
case'errors-save':saveErrorsModal();break;
case'start-reviews':startDialog(S.questions.filter(q=>pmpeRecommended(q)&&reviewDue(q.id)).map(q=>q.id),'Revisões pendentes','study',true);break;
case'review-one':startDialog([i],'Revisão','study',true);break;
case'remove-review':delete S.reviews[i];save();render();break;
case'resume':go('study');break;
case'leave-session':if(S.session){accountTime(S.session);save()}go('dashboard');break;
case'finish':finishSession();break;
case'sheet-open':openAnswerSheet();break;
case'sheet-close':closeAnswerSheet();break;
case'sheet-answer':sheetAnswer(index,b.dataset.label);break;
case'sheet-clear':sheetAnswer(index,null);break;
case'sheet-page':navigateQuestion(index);break;
case'sheet-open-question':navigateQuestion(index);closeAnswerSheet();break;
case'result-filter':resultOnlyErrors=b.dataset.mode==='errors';render();break;
case'ocr-cancel':cancelOcrImport();break;
case'ocr-prepare':await prepareOcrOffline();break;
case'q-prev':navigateQuestion(S.session.index-1);break;
case'q-next':navigateQuestion(S.session.index+1);break;
case'q-jump':navigateQuestion(index);break;
case'select-alt':selectAlt(b.dataset.label);break;
case'eliminate':eliminate(b.dataset.label);break;
case'confirm-answer':confirmAnswer();break;
case'redo':refazer();break;
case'toggle-doubt':{let q=activeQ();if(q){const doubt=!mark(q.id).doubt;S.flags[q.id]={...mark(q.id),doubt,doubtAt:doubt?now():null};save();render()}break;}
case'schedule':{let q=activeQ();if(q){let r=schedule(q.id,true);save();render();toast('Revisão marcada para '+dateLabel(r.due)+'.')}break;}
case'source':sourceModal(qBy(i));break;
case'src-prev':if(sourcePDF){sourcePDF.page=Math.max(1,sourcePDF.page-1);renderSource()}break;
case'src-next':if(sourcePDF){sourcePDF.page=Math.min(sourcePDF.pdf.numPages,sourcePDF.page+1);renderSource()}break;
case'close-modal':closeModal();break;
case'import-mode':event.preventDefault();if(!draft){importMode=b.dataset.mode||'pdf';render()}break;
case'web-question-search':event.preventDefault();searchOnlineQuestions();break;
case'download-template-json':event.preventDefault();downloadQuestionTemplate('json');break;
case'download-template-csv':event.preventDefault();downloadQuestionTemplate('csv');break;
case'draft-scan':applyDraftFields();updateDraftDiagnostics();render();toast(draft.duplicates.exact+' repetidas idênticas encontradas.');break;
case'draft-pending':nextDraftPending();break;
case'draft-filter-all':setDraftFilter(false);break;
case'draft-filter-pending':setDraftFilter(true);break;
case'pdf-selection-remove':removeSelectedPdf(index);break;
case'key-selection-clear':selectedKeyFile=null;if($('#key-file'))$('#key-file').value='';if($('#key-file-label'))$('#key-file-label').textContent='Selecione o gabarito separado';break;
case'batch-select':chooseBatchEntry(index);break;
case'batch-exclude':removeFailedBatchEntry(index);break;
case'batch-publish':await publishBatch();break;
case'review-filter':scheduledReviewFilter=b.dataset.mode;render();break;
case'draft-drop-invalid':dropIncompleteDraft();break;
case'export-question-pack':exportQuestionPack();break;
case'cancel-draft':cancelImport();break;
case'draft-jump':jumpDraft(index);break;
case'draft-prev':moveDraft(-1);break;
case'draft-next':moveDraft(1,true);break;
case'draft-add':addDraft();break;
case'draft-delete':deleteDraft();break;
case'preview-key-page':case'preview-question-page':if(draft&&!draft.busy){applyDraftFields();const q=draft.questions[draft.idx];draft.originalPage=Math.min(draft.pageCount,Math.max(1,(a==='preview-key-page'?q._keyPage:q.page)||1));render()}break;
case'pdf-prev':case'pdf-next':applyDraftFields();draft.originalPage=Math.min(draft.pageCount,Math.max(1,draft.originalPage+(a==='pdf-next'?1:-1)));render();break;
case'capture-page':applyDraftFields();captureCurrentPage();break;
case'draft-remove-image':applyDraftFields();draft.questions[draft.idx].image=null;render();break;
case'modal-remove-image':updateModalQ();modalQ.image=null;drawQuestionModal();break;
case'batch-key':applyDraftFields();modal('Vincular gabarito em lote','<form id="key-form" class="stack">'+textArea('Gabarito por número','key',Object.entries(draft.key||{}).map(([n,v])=>n+'-'+v).join(' '),'1-A 2-B 3-C 4-ANULADA',5,'required')+'<p class="muted">Para Certo/Errado, use CERTO e ERRADO ou C e E. Apenas os números informados serão atualizados.</p><button class="btn primary" type="submit">'+ico('check')+' Aplicar</button></form>');break;
case'batch-tags':applyDraftFields();modal('Aplicar metadados em lote','<form id="batch-form" class="stack"><p class="muted">Preencha somente os campos que deseja aplicar a todas as questões. Campos vazios preservam os valores atuais.</p><div class="grid two">'+input('Banca','board',draft.metadata.board)+input('Ano','year',draft.metadata.year)+input('Órgão','institution',draft.metadata.institution)+input('Cargo','position',draft.metadata.position)+input('Disciplina','subject','')+input('Assunto','topic','')+input('Subassunto','subtopic','')+select('Dificuldade','difficulty','',[['','Manter valores'],...difficulties])+'</div><button class="btn primary" type="submit">Aplicar a todas</button></form>');break;
case'publish':await publishDraft();break;
case'export':await exportBackup();break;
}
});
document.addEventListener('submit',async event=>{event.preventDefault();let f=event.target,fd=new FormData(f),data=Object.fromEntries(fd.entries());
if(f.id==='aocp-form'){await aocpStart(data);return}
if(f.id==='rev-block'){await reverseSelect(data);return}
if(f.id.startsWith('learning-')){await learningSubmit(f.id,f,data);return}
switch(f.id){
case'sq-auth-form':await sqHandleAuth(data,f);break;
case'import-form':if(importMode==='text')await importTextOrFile(data);else if(importMode==='url')await importDirectUrl(data);else await parseSelectedPdfs(data);break;
case'question-form':{if(!modalQ)return;learningQuality=null;learningDailyView=null;updateModalQ();let q=modalQ;if(!validateQ(q))return toast('Preencha o enunciado, pelo menos duas alternativas e um gabarito válido, se informado.');q.alternatives=q.alternatives.filter(a=>a.content.trim());if(modalType==='edit'){let idx=S.questions.findIndex(x=>x.id===q.id);if(idx!==-1)S.questions[idx]=q;}else S.questions.push(q);save();closeModal();render();toast('Questão salva.');break;}
case'error-nb-form':{const name=String(data.name||'').trim();if(!name||name.length>120)return toast('Informe um nome de até 120 caracteres.');const ef={...f._errorFilters};const ids=errorRows(ef).map(r=>r.q.id);if(!ids.length)return toast('Nenhuma questão corresponde aos filtros atuais.');const state=S,n=makeNotebook(name,ids,data.dynamic?{type:'errors',errorFilters:ef}:{});if(!await save()){if(S===state)state.notebooks=state.notebooks.filter(x=>x.id!==n.id);return toast('Não foi possível salvar o caderno.');}if(S===state){go('notebooks');toast('Caderno de erros criado.');}break;}
case'nb-form':{let name=String(data.name||'').trim();if(!name)return toast('Informe um nome.');let ids=filterQuestions(filters).map(q=>q.id);makeNotebook(name,ids,data.dynamic?{type:'filter',filters:{...filters}}:{});save();go('notebooks');toast('Caderno criado.');break;}
case'exam-form':examGenerate(data);break;
case'start-form':{let ids=planStudyIds(f._ids,S.questions,{count:data.count,shuffle:!!data.shuffle,distribution:data.distribution,priority:data.priority,attempts:S.attempts,flags:S.flags,reviews:S.reviews,today:day()});if(!ids.length)return toast('Não há questões disponíveis para esta sessão.');let name=f._name,review=f._review;closeModal();startSession(ids,name,data.mode,Math.max(0,Number(data.minutes)||0),review);break;}
case'classification-prefs':await saveReviewPrefs(data);break;
case'prefs-form':{let ints=String(data.intervals).split(',').map(s=>Number(s.trim()));if(!ints.length||ints.some(n=>!Number.isInteger(n)||n<=0||n>3650))return toast('Informe intervalos inteiros positivos, separados por vírgulas.');S.profile.name=String(data.name).trim()||'Estudante';S.profile.theme=data.theme;S.profile.intervals=[...new Set(ints)].sort((a,b)=>a-b);save();render();toast('Preferências salvas.');break;}
case'key-form':{const report=analyzeKeyText(data.key);if(!Object.keys(report.key).length&&!report.conflicts.length&&!report.complex.length)return toast('Não foi possível identificar pares como 1-A.');const stats=applyKeyReport(draft.questions,draft.key,report,{manual:true});updateDraftDiagnostics();closeModal();render();toast(stats.applied+' gabaritos associados · '+stats.issues+' pendências · '+stats.unmatched+' números sem questão.');break;}
case'batch-form':{for(let q of draft.questions){for(let k of ['board','year','institution','position','subject','topic','subtopic','difficulty'])if(data[k]?.trim()){lockClassificationField(q,k,data[k].trim());q[k]=data[k].trim()}}updateDraftDiagnostics();closeModal();render();toast('Metadados aplicados.');break;}
}
});
document.addEventListener('change',async e=>{let t=e.target;
if(t.dataset.contentFilter){contentFilter(t);return}
if(t.dataset.vertical){verticalChange(t);return}
if(t.id==='rev-guess'&&S.session?.reverse){const e=entry(S.session,activeQ().id);if(!e.confirmed){e.guessed=t.checked;save()}return}
if(t.form?.id==='rev-block'){reverseChange(t);return}
if(t.dataset.recall){recallView[t.dataset.recall]=t.value;recallView.qid=null;recallView.shown=false;render();return}
if(t.id==='learning-backup-file'&&t.files[0]){await learningBackupCheck(t.files[0]);return}
if(t.matches('[data-error-filter]')){syncErrorFilters();let k=t.dataset.errorFilter;errorFilters[k]=t.value;if(k==='subject'){errorFilters.topic='';errorFilters.subtopic=''}else if(k==='topic')errorFilters.subtopic='';errorPage=0;render();return}
if(t.matches('[data-filter]')){let k=t.dataset.filter;filters[k]=t.value;if(k==='subject'){filters.topic='';filters.subtopic=''}else if(k==='topic')filters.subtopic='';bankPage=0;render()}
if(t.id==='question-file'){selectedQuestionFile=t.files[0]||null;$('#question-file-label').textContent=selectedQuestionFile?.name||'Se selecionado, o arquivo tem prioridade sobre o texto.';}
if(t.id==='draft-reuse'&&draft){applyDraftFields();draft.reuseDuplicates=t.checked;updateDraftDiagnostics();render();return;}
if(t.id==='ocr-photo-file'||t.id==='ocr-key-photo'){await chooseOcrPhotos(t.files,t.id==='ocr-key-photo');t.value='';return;}
if(t.id==='pdf-file'){choosePdfFiles(t.files);t.value='';}
if(t.id==='draft-key-pdf'){await attachDraftKey(t.files[0]);return;}
if(t.id==='key-file'){selectedKeyFile=t.files[0]||null;$('#key-file-label').textContent=selectedKeyFile?.name||'Selecione o gabarito separado';}
if(t.id==='preview-page'&&draft){applyDraftFields();draft.originalPage=Math.min(draft.pageCount,Math.max(1,Number(t.value)||1));render()}
if(t.id==='restore-file'&&t.files[0])await restoreBackup(t.files[0]);
if(t.id==='sheet-go'&&S.session?.answerSheet){navigateQuestion((Number(t.value)||1)-1);return;}
if(t.id==='draft-go'&&draft&&!draft.busy){jumpDraft((Number(t.value)||1)-1);return;}
if(t.matches('[data-change-type]')){if($('#draft-form')){applyDraftFields();let q=draft.questions[draft.idx];q.answer=null;if(t.value==='TF'){q.alternatives=[{label:'A',content:'Certo'},{label:'B',content:'Errado'}]}render()}else if(modalQ){updateModalQ();modalQ.answer=null;if(t.value==='TF'){modalQ.alternatives=[{label:'A',content:'Certo'},{label:'B',content:'Errado'}]}drawQuestionModal()}}
if((t.id==='draft-image'||t.id==='modal-image')&&t.files[0]){let f=t.files[0];if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>8*1024*1024)return toast('Use imagem PNG, JPEG ou WebP de até 8 MB.');let reader=new FileReader();reader.onload=()=>{if(t.id==='draft-image'&&draft){applyDraftFields();draft.questions[draft.idx].image=reader.result;render()}else if(modalQ){updateModalQ();modalQ.image=reader.result;drawQuestionModal()}};reader.readAsDataURL(f)}
});
let searchTimer;
document.addEventListener('input',e=>{let t=e.target;if(t.id==='rev-note'){reverseNote(t);return}if(t.id==='bank-search'){filters.search=t.value;bankPage=0;clearTimeout(searchTimer);searchTimer=setTimeout(()=>{if(route!=='bank')return;let pos=t.selectionStart;render();let n=$('#bank-search');n?.focus();n?.setSelectionRange(pos,pos)},300)}else if(t.id==='question-note'&&activeQ()){S.notes[activeQ().id]=t.value;save();$('#note-status').textContent='Anotação atualizada no dispositivo.'}});
document.addEventListener('dragover',e=>{if(e.target.closest('#pdf-drop')){e.preventDefault();$('#pdf-drop')?.classList.add('drag')}});
document.addEventListener('dragleave',e=>{if(e.target.closest('#pdf-drop'))$('#pdf-drop')?.classList.remove('drag')});
document.addEventListener('drop',e=>{if(e.target.closest('#pdf-drop')){e.preventDefault();$('#pdf-drop')?.classList.remove('drag');choosePdfFiles(e.dataTransfer.files)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#modal-root').children.length){closeModal();return}if(route!=='study'||$('#modal-root').children.length||!S.session||e.ctrlKey||e.metaKey||e.altKey||['INPUT','TEXTAREA','SELECT','SUMMARY'].includes(document.activeElement?.tagName))return;if(S.session.answerSheet){
 const s=S.session,q=activeQ(),k=e.key.toUpperCase();
 if(/^[A-E]$/.test(k)){e.preventDefault();const a=q?.type==='TF'?(k==='C'?'A':k==='E'?'B':k):k;sheetAnswer(s.index,a,true)}
 else if(e.key==='ArrowRight'||e.key==='ArrowDown'||e.key==='Enter'){e.preventDefault();navigateQuestion(s.index+1)}
 else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();navigateQuestion(s.index-1)}
 return;
 }if(/^[a-e]$/i.test(e.key)){e.preventDefault();selectAlt(e.key.toUpperCase())}else if(e.key==='Enter'){e.preventDefault();confirmAnswer()}else if(e.key==='ArrowRight'){e.preventDefault();navigateQuestion(S.session.index+1)}else if(e.key==='ArrowLeft'){e.preventDefault();navigateQuestion(S.session.index-1)}});
window.addEventListener('beforeunload',e=>{if(draft&&!draft.busy){e.preventDefault();e.returnValue=''}});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();learningInstallPrompt=e});
window.addEventListener('appinstalled',()=>{learningInstallPrompt=null;toast('StudyQuest instalado.')});
setInterval(updateClock,500);
setInterval(()=>runClassificationReview(),60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)runClassificationReview()});
(async function boot(){ $('#app').innerHTML='<div class="loading"><div><div class="brand-mark">SQ</div>Carregando seu espaço de estudo…</div></div>';try{await sqBoot();setTimeout(()=>runClassificationReview(),5000)}catch(e){console.warn(e);dbOK=false;toast('O navegador bloqueou o armazenamento local. Use Chrome ou Edge em uma janela normal.');render();}})();
