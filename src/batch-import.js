// Local multi-PDF queue. PDF workers are released after extraction; only the active
// document is reopened for preview. File contents never leave the import pipeline.
let selectedPdfFiles=[], batchImport=null;
const MAX_BATCH_PDFS=40;
function pdfFileIdentity(f){return [f.name,f.size,f.lastModified].join('\u0000')}
function choosePdfFiles(files){
 const next=Array.from(files||[]).filter(f=>/\.pdf$/i.test(f.name)||f.type==='application/pdf');
 if(!next.length)return toast('Selecione arquivos PDF.');
 const unique=new Map([...selectedPdfFiles,...next].map(f=>[pdfFileIdentity(f),f]));
 if(unique.size>MAX_BATCH_PDFS)return toast('Selecione até '+MAX_BATCH_PDFS+' PDFs por lote.');
 selectedPdfFiles=[...unique.values()];selectedPdfFile=selectedPdfFiles[0]||null;
 refreshPdfSelection();
}
function removeSelectedPdf(index){selectedPdfFiles.splice(index,1);selectedPdfFile=selectedPdfFiles[0]||null;refreshPdfSelection()}
function refreshPdfSelection(){
 const el=$('#pdf-selection');if(el)el.innerHTML=pdfSelectionMarkup();
 const label=$('#pdf-file-label');if(label)label.textContent=selectedPdfFiles.length>1?selectedPdfFiles.length+' PDFs selecionados':selectedPdfFile?.name||'Clique ou arraste os PDFs aqui';
}
function pdfSelectionMarkup(){
 return selectedPdfFiles.length?'<div class="stack batch-files">'+selectedPdfFiles.map((f,i)=>'<div class="row between"><small class="wrap">'+esc(f.name)+'</small>'+btn('Remover','pdf-selection-remove','close','ghost sm','type="button" data-index="'+i+'"')+'</div>').join('')+'</div>':'';
}
function setBatchProgress(status,progress){
 if(!batchImport)return;batchImport.status=status;batchImport.progress=progress;
 const label=$('#import-progress-text'),bar=$('#import-progress');if(label)label.textContent=status;if(bar)bar.style.width=progress+'%';
}
function batchFileMeta(meta,file){return {...meta,name:(meta.name?meta.name+' — ':'')+file.name.replace(/\.pdf$/i,''),manualKey:''}}
async function parseSelectedPdfs(meta){
 if(selectedPdfFiles.length<=1)return parseImport(meta);
 if(draft?.busy||!dbOK)return toast('Aguarde ou verifique o armazenamento local.');
 if(selectedKeyFile||String(meta.manualKey||'').trim())return toast('Cada PDF precisa do próprio gabarito. Remova o gabarito separado/digitado e associe-o ao arquivo durante a revisão.');
 const files=selectedPdfFiles.slice();
 batchImport={entries:files.map(file=>({file,status:'waiting',draft:null,error:''})),active:-1,busy:true,status:'Preparando PDFs…',progress:0};
 const batch=batchImport,controller=typeof beginOcrImport==='function'?beginOcrImport():null;draft={busy:true,questions:[],status:batch.status};render();
 for(let i=0;i<batch.entries.length;i++){
  const e=batch.entries[i];if(controller?.signal.aborted){e.status='error';e.error='Processamento cancelado antes deste PDF.';continue}e.status='reading';render();
  try{
   if(e.file.size>IMPORT_PDF_MAX)throw Error('PDF acima de 50 MiB. Divida o arquivo em partes menores.');
   e.draft=await parsePdfDraft(e.file,null,batchFileMeta({...meta,ocrSignal:controller?.signal},e.file),(status,p)=>setBatchProgress('PDF '+(i+1)+' de '+files.length+' · '+status,(i+p/100)/files.length*100),false);
   e.status='ready';
  }catch(error){e.status='error';e.error=String(error.message||error)}
 }
 if(controller)endOcrImport(controller);batch.busy=false;batch.active=batch.entries.findIndex(e=>e.status==='ready');
 draft=batch.active>=0?batch.entries[batch.active].draft:{busy:false,questions:[]};
 if(batch.active>=0)updateDraftDiagnostics();
 render();toast(batch.entries.filter(e=>e.status==='ready').length+' de '+files.length+' PDFs lidos. Confira as pendências antes de publicar.');
}
function releaseDraftPreview(d){if(d?.pdf){const pdf=d.pdf;d.pdf=null;pdf.destroy().catch(()=>{})}}
function openDraftPreview(){
 const d=draft;if(!d||d.busy||d.sourceKind!=='pdf'||!$('#pdf-preview'))return;
 if(d.pdf){showPdfPage(d.pdf,d.originalPage,$('#pdf-preview'));return}
 if(!d.previewPromise){
  d.previewPromise=loadPDF(d.file).then(pdf=>{
   if(draft!==d||d.busy||route!=='import'){pdf.destroy().catch(()=>{});return}
   d.pdf=pdf;const holder=$('#pdf-preview');if(holder)showPdfPage(pdf,d.originalPage,holder);
  }).catch(e=>{const h=$('#pdf-preview');if(draft===d&&h)h.textContent='Não foi possível abrir a prévia: '+e.message}).finally(()=>{d.previewPromise=null});
 }
}
function chooseBatchEntry(i){
 if(!batchImport||batchImport.busy||draft?.busy||batchImport.entries[i]?.status!=='ready')return;
 applyDraftFields();releaseDraftPreview(draft);batchImport.active=i;draft=batchImport.entries[i].draft;updateDraftDiagnostics();render();
}
function removeFailedBatchEntry(i){
 const e=batchImport?.entries[i];if(!e||e.status!=='error'||batchImport.busy||draft?.busy)return;
 if(!confirm('Retirar este PDF que não pôde ser lido? As outras importações serão mantidas.'))return;
 e.status='excluded';render();
}
function cancelImport(){
 if(draft?.busy||batchImport?.busy)return;
 if(!confirm('Cancelar a importação? Apenas alterações ainda não publicadas serão descartadas.'))return;
 releaseDraftPreview(draft);draft=null;batchImport=null;selectedPdfFiles=[];selectedPdfFile=selectedKeyFile=selectedQuestionFile=null;render();
}
function batchReviewPlan(){
 const entries=batchImport?.entries.filter(e=>e.status==='ready')||[];
 const all=entries.flatMap(e=>e.draft.questions);
 // Compute across the whole queue, not only the currently visible file.
 const combined=planQuestionDuplicates(all,S.questions);
 let offset=0;
 for(const e of entries){
  const d=e.draft,count=d.questions.length;
  d.batchSimilar=combined.items.slice(offset,offset+count).map(x=>x.kind==='similar');
  d.batchConflicts=combined.items.slice(offset,offset+count).map(x=>x.kind==='conflict');
  offset+=count;
 }
 return {entries,all,combined};
}
function batchSummaryMarkup(){
 const b=batchImport;if(!b)return '';
 if(!b.busy)batchReviewPlan();
 const rows=b.entries.map((e,i)=>{
  const q=e.draft?.questions||[],pending=e.status==='ready'?draftPendingIndices(e.draft).length:0;
  const label=e.status==='ready'?q.length+' questões · '+q.filter(x=>x.answer).length+' com gabarito · '+pending+' pendentes'+(e.draft.warning?' · confira avisos do PDF':''):e.status==='published'?'Publicado':e.status==='error'?'Falha na leitura: '+e.error:e.status==='excluded'?'Retirado':e.status==='reading'?'Lendo…':'Na fila';
  return '<div class="batch-row '+(i===b.active?'active':'')+'"><div class="stack" style="gap:4px"><strong class="wrap">'+esc(e.file.name)+'</strong><small class="wrap">'+esc(label)+'</small></div>'+(e.status==='ready'&&!b.busy?btn(i===b.active?'Selecionado':'Revisar','batch-select','book',i===b.active?'primary sm':'sm','data-index="'+i+'" '+(i===b.active?'disabled':'')):e.status==='error'&&!b.busy?btn('Retirar','batch-exclude','close','ghost sm','data-index="'+i+'"'):'')+'</div>';
 }).join('');
 const ready=b.entries.filter(e=>e.status==='ready'),failed=b.entries.filter(e=>e.status==='error').length,total=ready.reduce((n,e)=>n+e.draft.questions.length,0),pending=ready.reduce((n,e)=>n+draftPendingIndices(e.draft).length,0),withKey=ready.reduce((n,e)=>n+e.draft.questions.filter(q=>q.answer).length,0);
 return '<section class="panel stack batch-panel"><div class="row between wrap-row"><div><h2>Importação múltipla</h2><small>'+b.entries.length+' PDFs · '+total+' questões prontas para revisão · '+withKey+' com gabarito · '+pending+' pendências</small></div>'+(!b.busy?btn('Cancelar lote','cancel-draft','close','ghost sm')+btn('Publicar todos os cadernos','batch-publish','check','primary',ready.length&&!failed?'':'disabled'):'')+'</div>'+(failed&&!b.busy?'<div class="callout">Retire explicitamente os PDFs com falha antes de publicar os demais. Nenhum arquivo com falha é publicado.</div>':'')+'<div class="batch-files">'+rows+'</div>'+(b.busy?'<div class="progress"><span id="import-progress" style="width:'+b.progress+'%"></span></div><small id="import-progress-text">'+esc(b.status)+'</small>'+(typeof ocrImportController!=='undefined'&&ocrImportController?btn('Cancelar processamento','ocr-cancel','close','sm'):''):'')+'</section>';
}
async function publishBatch(){
 const b=batchImport;if(!b||b.busy||draft?.busy||b.entries.some(e=>e.status==='error'))return;
 applyDraftFields();const {entries,all,combined}=batchReviewPlan();if(!entries.length)return;
 const bad=entries.find(e=>e.draft.questions.some(q=>!smartAssessment(q)));
 if(bad){chooseBatchEntry(b.entries.indexOf(bad));draft.pendingOnly=true;draft.idx=draft.questions.findIndex(q=>!smartAssessment(q));draft.originalPage=draft.questions[draft.idx].page;render();return toast('Corrija as questões estruturalmente incompletas antes de publicar todos.')}
 const missing=all.filter(q=>!q.answer).length,pending=entries.reduce((n,e)=>n+draftPendingIndices(e.draft).length,0);
 const warnings=entries.filter(e=>e.draft.warning).length;
 if(!confirm('Publicar '+entries.length+' cadernos com '+all.length+' questões?'+(pending?' Há '+pending+' pendências de revisão.':'')+(warnings?' '+warnings+' PDFs têm avisos de extração.':'')+(missing?' '+missing+' sem gabarito.':'')+(combined.conflict?' '+combined.conflict+' possíveis conflitos de gabarito serão mantidos separados.':'')))return;
 releaseDraftPreview(draft);b.busy=true;let added=0,reused=0,done=0;
 for(const e of entries){
  b.active=b.entries.indexOf(e);draft=e.draft;setBatchProgress('Publicando '+(done+1)+' de '+entries.length+' · '+e.file.name,done/entries.length*100);render();
  const result=await publishDraft({batch:true});
  if(!result)break;
  e.status='published';e.draft=null;done++;added+=result.newCount;reused+=result.reused;
 }
 b.busy=false;
 if(done===entries.length){batchImport=null;draft=null;selectedPdfFiles=[];selectedPdfFile=selectedKeyFile=selectedQuestionFile=null;go('notebooks');toast(done+' cadernos publicados · '+added+' novas · '+reused+' reutilizadas.');return}
 b.active=b.entries.findIndex(e=>e.status==='ready');draft=b.entries[b.active].draft;updateDraftDiagnostics();render();toast(done+' cadernos publicados. Os restantes continuam no lote para tentar novamente.');
}
async function attachDraftKey(file){
 if(!draft||draft.busy||!file)return;
 applyDraftFields();const d=draft,controller=typeof beginOcrImport==='function'?beginOcrImport():null;d.busy=true;d.status='Lendo gabarito do PDF selecionado…';d.progress=0;render();let pdf;
 try{
  if(file.size>IMPORT_PDF_MAX)throw Error('Gabarito acima de 50 MiB.');
  pdf=await loadPDF(file);const extracted=await extractPDF(pdf,(n,total,message)=>{const label=$('#import-progress-text'),bar=$('#import-progress');if(label)label.textContent=message||'Gabarito: '+n+' de '+total;if(bar)bar.style.width=pct(n,total)+'%'},{keyMode:true,ocrMode:d.metadata.ocrMode,signal:controller?.signal}),report=analyzePdfKey(extracted.lines,d.questions,d.proofVariant);
  if(!Object.keys(report.key).length&&!report.conflicts.length&&!report.complex.length)throw Error('Nenhum par seguro de número e resposta reconhecido. Confira o caderno/tipo do gabarito.');
  const stats=applyKeyReport(d.questions,d.key,report);flagOcrDraft(d.questions,extracted,true);for(const q of d.questions)if(!q.answer&&q.keyIssue)delete d.key[q.number];d.warning=[d.warning,...ocrDraftWarnings(extracted,'Gabarito separado')].filter(Boolean).join(' ');
  toast(stats.applied+' gabaritos associados · '+stats.issues+' pendências · '+stats.unmatched+' números sem questão.');

 }catch(e){toast('Não foi possível vincular o gabarito: '+e.message)}
 finally{if(pdf)await pdf.destroy().catch(()=>{});if(controller)endOcrImport(controller);d.busy=false;updateDraftDiagnostics();render()}
}
