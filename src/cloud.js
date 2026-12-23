/* Cloud adapter for StudyQuest. No external scripts, passwords, service keys
   or database credentials are persisted. Auth is through the Supabase REST API. */
const SQ_SESSION_STORAGE='studyquest.cloud.session.v1';
const SQ_WEB=typeof location!=='undefined'&&/^https?:$/.test(location.protocol);
let cloudSession=null, cloudMeta={revision:0,records:new Map()}, cloudBusy=false,
 cloudSwitching=false, cloudTimer=null, cloudRefreshPromise=null, cloudExpired=false,
 cloudStatus='Modo local', cloudDetail='Dados neste dispositivo', cloudConflict=[], cloudAuthMode='login',
 cloudRecovery=false, cloudLastSync=0, cloudPending=false, cloudEpoch=0;

function sqSessionValid(s){return !!(s&&typeof s.access_token==='string'&&typeof s.refresh_token==='string'&&s.user&&/^[a-f0-9-]{36}$/i.test(s.user.id)&&Number.isFinite(s.expires_at))}
function sqReadSession(){try{const s=JSON.parse(localStorage.getItem(SQ_SESSION_STORAGE)||'null');return sqSessionValid(s)?s:null}catch{return null}}
function sqPersistSession(s){try{if(s)localStorage.setItem(SQ_SESSION_STORAGE,JSON.stringify(s));else localStorage.removeItem(SQ_SESSION_STORAGE)}catch{}}
function sqSessionFrom(data,user=data?.user){
 const s={access_token:data?.access_token,refresh_token:data?.refresh_token,expires_at:Number(data?.expires_at)||Math.floor(Date.now()/1000)+(Number(data?.expires_in)||3600),user:{id:user?.id,email:user?.email||''}};
 if(!sqSessionValid(s))throw Error('Sessão inválida recebida do serviço de autenticação.');
 return s;
}
function sqAccountId(){return cloudSession?.user?.id||null}
function sqAccountDbName(uid){return uid?'studyquest-portable-v1-user-'+uid:'studyquest-portable-v1'}
function sqOnline(){return SQ_WEB&&(typeof navigator==='undefined'||navigator.onLine!==false)}
function sqSetStatus(title,detail=''){
 cloudStatus=title;cloudDetail=detail;
 if(typeof document!=='undefined')for(const node of document.querySelectorAll('[data-cloud-status]'))node.textContent=title;
 if(typeof document!=='undefined')for(const node of document.querySelectorAll('[data-cloud-detail]'))node.textContent=detail;
 if(typeof document!=='undefined')for(const node of document.querySelectorAll('[data-cloud-conflicts]'))node.hidden=!cloudConflict.length;
 if(typeof document!=='undefined')for(const node of document.querySelectorAll('[data-cloud-expired]'))node.hidden=!cloudExpired;
}
function sqErrorText(e){
 if(e?.name==='AbortError')return 'A conexão demorou demais. Tente novamente.';
 if(e?.status===404||e?.code==='PGRST202'||e?.code==='42P01')return 'Banco ainda não configurado. Execute o SQL enviado no painel do Supabase.';
 if(e?.status===401||e?.code==='refresh_token_not_found')return 'Sessão expirada. Entre novamente.';
 if(e instanceof TypeError)return 'Sem conexão com o Supabase. As mudanças continuam no dispositivo.';
 return String(e?.message||'Não foi possível sincronizar.').slice(0,220);
}
async function sqFetch(path,{method='GET',body,token=null,timeout=20000,raw=false,headers={}}={}){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
 const opts={method,headers:{apikey:SQ_CLOUD_CONFIG.publicKey,...(token?{Authorization:'Bearer '+token}:{}),...headers},signal:controller.signal,cache:'no-store'};
 if(body!==undefined){if(body instanceof Blob||body instanceof ArrayBuffer)opts.body=body;else{opts.headers['Content-Type']='application/json';opts.body=JSON.stringify(body)}}
 try{
  const r=await fetch(SQ_CLOUD_CONFIG.url.replace(/\/$/,'')+path,opts);
  if(raw&&r.ok)return await r.blob();
  const text=await r.text();let data;try{data=text?JSON.parse(text):null}catch{data=null}
  if(!r.ok){let e=Error(data?.msg||data?.message||data?.error_description||data?.error||'HTTP '+r.status);e.status=r.status;e.code=data?.code||data?.error_code;throw e}
  return data;
 }finally{clearTimeout(timer)}
}
async function sqRefresh(force=false){
 if(!cloudSession)throw Error('Entre na sua conta.');
 if(!force&&cloudSession.expires_at>Date.now()/1000+75&&!cloudExpired)return cloudSession.access_token;
 if(cloudExpired&&!force)throw Error('Sessão expirada. Entre novamente.');
 if(cloudRefreshPromise)return cloudRefreshPromise;
 const uid=cloudSession.user.id,refresh=cloudSession.refresh_token;
 cloudRefreshPromise=(async()=>{
  try{
   let result=await sqFetch('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:refresh}});
   const next=sqSessionFrom(result,result.user||cloudSession.user);
   if(next.user.id!==uid||sqAccountId()!==uid)throw Error('Conta alterada durante a atualização da sessão.');
   cloudSession=next;cloudExpired=false;sqPersistSession(next);return next.access_token;
  }catch(e){if(e.status===400||e.status===401||e.status===403){cloudExpired=true;sqSetStatus('Sessão expirada','Entre novamente. Seus dados locais estão preservados.')}throw e}
 })().finally(()=>{cloudRefreshPromise=null});
 return cloudRefreshPromise;
}
async function sqAuthed(path,opts={}){
 const uid=sqAccountId();if(!uid)throw Error('Entre na sua conta.');
 let token=await sqRefresh();
 try{return await sqFetch(path,{...opts,token})}
 catch(e){
  if(e.status!==401||sqAccountId()!==uid)throw e;
  token=await sqRefresh(true);return sqFetch(path,{...opts,token});
 }
}
const sqRpc=(name,body)=>sqAuthed('/rest/v1/rpc/'+name,{method:'POST',body,timeout:60000});
function sqStoredMeta(value){
 let revision=Number(value?.revision);
 if(!Number.isSafeInteger(revision)||revision<0||!Array.isArray(value.records))return {revision:0,records:new Map()};
 try{return {revision,records:sqApplyDelta(new Map(),value.records)}}catch{return {revision:0,records:new Map()}}
}
function sqMetaPayload(){return {revision:cloudMeta.revision,records:[...cloudMeta.records.values()]}}
async function sqStoreBoth(){
 const snapshot=structuredClone(S),meta=sqMetaPayload();
 persist=persist.catch(()=>{}).then(()=>new Promise((resolve,reject)=>{
  const tx=db.transaction('app','readwrite'),os=tx.objectStore('app');os.put(snapshot,'state');os.put(meta,'cloud-meta');
  tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('Banco cancelado'));
 }));
 return persist;
}
function sqLoadState(stored){
 S=stored?.version===1?stored:initState();
 if(S.session){
  S.session.qids=S.session.qids.filter(qid=>qBy(qid));
  S.session.index=Math.max(0,Math.min(S.session.index,S.session.qids.length-1));
  S.session.lastTick=Date.now();if(!S.session.qids.length)S.session=null;
 }
}
function sqHasStudyData(s){return !!(s?.questions?.length||s?.documents?.length||s?.notebooks?.length||s?.attempts?.length||s?.results?.length||Object.keys(s?.notes||{}).length||Object.keys(s?.flags||{}).length||Object.keys(s?.reviews||{}).length||s?.session)}
function sqSafeToApply(){
 // Never replace a draft, open edit form, or active study session underneath
 // the user. On those screens, uploads can still proceed when remote is unchanged.
 if(draft||route==='study'||$('#modal-root')?.childElementCount)return false;
 const active=document.activeElement;
 return !active||!['INPUT','TEXTAREA','SELECT'].includes(active.tagName);
}
function sqQueue(delay=2800){
 if(!cloudSession||cloudSwitching)return;
 cloudPending=true;
 if(!cloudBusy&&!cloudConflict.length)sqSetStatus(sqOnline()?'Alterações pendentes':'Offline — salvo localmente','Sincronização automática quando houver conexão.');
 clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>sqSync(),delay);
}
async function sqPull(){
 for(let attempt=0;attempt<4;attempt++){
  const since=cloudMeta.revision,remote=new Map(cloudMeta.records);let until=null,k='',i='',restart=false;
  for(let page=0;page<10000;page++){
   const result=await sqRpc('studyquest_v1_pull',{p_since:since,p_until:until,p_after_kind:k,p_after_id:i,p_limit:200});
   if(result?.retry){restart=true;break}
   if(!result||!Number.isSafeInteger(result.revision)||result.revision<since||!Array.isArray(result.items))throw Error('Resposta de sincronização inválida.');
   until=result.revision;
   for(const row of result.items){
    if(!sqValidRecord(row))throw Error('Registro inválido recebido. Nenhum dado local foi apagado.');
    const key=sqKey(row.kind,row.id);
    if(row.deleted)remote.delete(key);else remote.set(key,{kind:row.kind,id:row.id,record:row.record});
   }
   if(!result.more)return {revision:until,records:remote};
   const last=result.items.at(-1);if(!last||last.kind===k&&last.id===i)throw Error('Paginação da nuvem inválida.');
   k=last.kind;i=last.id;
  }
  if(!restart)throw Error('Número de páginas de sincronização excessivo.');
  await new Promise(r=>setTimeout(r,300*(attempt+1)));
 }
 throw Error('Outro dispositivo está atualizando muitos dados. Tente novamente em instantes.');
}
function sqPathForUser(path,uid=sqAccountId()){
 return typeof path==='string'&&uid&&path.startsWith(uid+'/')&&/^[a-f0-9-]{36}\/[a-zA-Z0-9_-]{1,200}\/[a-f0-9]{64}\.pdf$/i.test(path);
}
function sqStoragePath(path){return '/storage/v1/object/'+encodeURIComponent(SQ_CLOUD_CONFIG.bucket)+'/'+path.split('/').map(encodeURIComponent).join('/')}
async function sqCloudReadPdf(docId){
 if(!sqOnline()||!cloudSession||cloudExpired)return null;
 const d=docBy(docId),path=d?.cloudPdf;
 if(!sqPathForUser(path))return null;
 const uid=sqAccountId();
 const blob=await sqAuthed(sqStoragePath(path).replace('/object/','/object/authenticated/'),{raw:true,timeout:120000});
 if(uid!==sqAccountId())throw Error('Conta alterada.');
 await dbOp('pdfs','readwrite',os=>os.put(blob,docId));
 return blob;
}
async function sqUploadPdfs(){
 const uid=sqAccountId();let pending=0,updated=0,error='';
 // Originals are immutable. A hash-specific path prevents stale content from
 // overwriting a PDF with the same document ID restored on another device.
 for(const doc of [...S.documents]){
  if(uid!==sqAccountId())break;
  if(sqPathForUser(doc.cloudPdf,uid))continue;
  try{
   const blob=await dbOp('pdfs','readonly',os=>os.get(doc.id));
   if(!blob)continue; // imported on another device; metadata may arrive first
   if(!SQ_VALID_ID.test(doc.id)||blob.size>52428800)throw Error('PDF acima do limite de 50 MiB ou identificador incompatível.');
   const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join('');
   const path=uid+'/'+doc.id+'/'+hash+'.pdf';
   sqSetStatus('Enviando PDFs','Os estudos continuam salvos localmente.');
   await sqAuthed(sqStoragePath(path),{method:'POST',body:blob,headers:{'Content-Type':'application/pdf','x-upsert':'true'},timeout:120000});
   if(uid!==sqAccountId())break;
   const actual=docBy(doc.id);if(actual){actual.cloudPdf=path;updated++}
  }catch(e){pending++;error=sqErrorText(e)}
 }
 if(updated){await save();cloudPending=true}
 return {pending,updated,error};
}
async function sqSync({manual=false,choice=null}={}){
 if(!cloudSession||cloudSwitching||!dbOK)return false;
 if(cloudBusy){if(manual)toast('A sincronização já está em andamento.');return false}
 if(!sqOnline()){sqSetStatus('Offline — salvo localmente','Sincronização automática ao voltar a ter internet.');return false}
 if(cloudExpired){sqSetStatus('Sessão expirada','Entre novamente. Seus dados permanecem neste aparelho.');return false}
 if(cloudConflict.length&&!choice){sqSetStatus('Conflito de sincronização','Abra Conta para resolver sem perder alterações.');return false}
 cloudBusy=true;cloudPending=false;clearTimeout(cloudTimer);cloudConflict=[];
 const uid=sqAccountId(),epoch=cloudEpoch;
 try{
  sqSetStatus('Sincronizando…','Verificando alterações da conta.');
  // Ensure the last local save really reached disk before using it.
  await persist;
  const incoming=await sqPull();
  if(uid!==sqAccountId()||epoch!==cloudEpoch)throw Error('Conta alterada.');
  const local=sqEncode(S,cloudMeta.records), remoteChanged=sqDiff(cloudMeta.records,incoming.records).length>0;
  if(remoteChanged&&!sqSafeToApply()){
   sqSetStatus('Atualização disponível','Feche a edição ou saia da sessão para receber as alterações.');
   return false;
  }
  const outcome=sqMerge(cloudMeta.records,local,incoming.records,choice);
  if(outcome.conflicts.length&&!choice){
   cloudConflict=outcome.conflicts;sqSetStatus('Conflito de sincronização',outcome.conflicts.length+' registro(s) editados em mais de um dispositivo.');return false;
  }
  const stateChanged=sqDiff(local,outcome.merged).length>0;
  // Compute/decode before changing the local base. Persist state + revision in
  // one transaction, then send only local changes. New edits during requests
  // are retained in S and picked up by the next pass.
  const nextState=stateChanged?sqDecode(outcome.merged):S;
  const prevMeta=cloudMeta,prevState=S;
  cloudMeta=incoming;S=nextState;
  try{if(stateChanged||incoming.revision!==prevMeta.revision)await sqStoreBoth()}catch(e){cloudMeta=prevMeta;S=prevState;throw e}
  if(stateChanged&&sqSafeToApply())render();
  const changes=sqDiff(cloudMeta.records,outcome.merged);
  const batches=sqBatches(changes);
  for(let n=0;n<batches.length;n++){
   sqSetStatus('Sincronizando…','Enviando lote '+(n+1)+' de '+batches.length+'.');
   const result=await sqRpc('studyquest_v1_push',{p_expected:cloudMeta.revision,p_changes:batches[n]});
   if(!result?.ok){const e=Error('Outro dispositivo salvou antes deste. Atualizando a revisão…');e.retry=true;throw e}
   if(!Number.isSafeInteger(result.revision)||result.revision!==cloudMeta.revision+1)throw Error('Revisão da nuvem inválida.');
   cloudMeta={revision:result.revision,records:sqApplyDelta(cloudMeta.records,batches[n])};
   await sqStoreBoth();
  }
  const uploads=await sqUploadPdfs();
  cloudLastSync=Date.now();
  // Enqueue PDF metadata for the next push; no false claim of full sync.
  const dirty=sqDiff(cloudMeta.records,sqEncode(S,cloudMeta.records)).length>0;
  if(uploads.pending)sqSetStatus('Questões sincronizadas · PDFs pendentes',uploads.error);
  else if(dirty||cloudPending)sqSetStatus('Alterações pendentes','Os dados restantes serão enviados automaticamente.');
  else sqSetStatus('Sincronizado','Última atualização às '+new Date(cloudLastSync).toLocaleTimeString('pt-BR')+'.');
  if(dirty||cloudPending||uploads.updated){cloudPending=true;clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>sqSync(),1200)}
  if(manual&&!uploads.pending&&!dirty)toast('Conta sincronizada.');
  return !uploads.pending&&!dirty;
 }catch(e){
  cloudPending=true;
  if(e.retry){sqSetStatus('Atualizando revisão','Outro dispositivo salvou alterações.');clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>sqSync(),1200)}
  else {sqSetStatus(cloudExpired?'Sessão expirada':'Sincronização pendente',sqErrorText(e));if(manual)toast(sqErrorText(e))}
  return false;
 }finally{cloudBusy=false}
}
function sqCloudIndicator(){
 return '<div class="local-status"><div class="dot"></div><div><strong data-cloud-status style="font-size:12px">'+esc(dbOK?cloudStatus:'Armazenamento indisponível')+'</strong><small data-cloud-detail style="display:block">'+esc(dbOK?cloudDetail:'O navegador bloqueou a persistência.')+'</small></div></div>';
}
function sqAccountButton(){return btn(cloudSession?'Conta':'Entrar','cloud-account','wifi','sm cloud-account-button','title="Conta e sincronização"')}
function sqAccountPanel(){
 if(!cloudSession)return '<section class="panel stack" style="margin:0 0 16px"><h2>Conta e nuvem</h2><p class="muted">Use o modo local sem conta ou entre para manter questões, cadernos, histórico e PDFs sincronizados neste e em outros dispositivos.</p><div class="row wrap-row">'+btn('Entrar / criar conta','cloud-account','wifi','primary')+'</div></section>';
 return '<section class="panel stack" style="margin:0 0 16px"><div class="row between wrap-row"><div><h2>Conta e nuvem</h2><p class="muted wrap">'+esc(cloudSession.user.email||'Conta conectada')+'</p></div>'+tag('Banco privado','good')+'</div>'+sqCloudIndicator()+'<div class="row wrap-row">'+btn('Sincronizar agora','cloud-sync','wifi','primary')+btn('Copiar dados do modo local','cloud-migrate','download')+btn('Sair da conta','cloud-signout','close')+'</div><div data-cloud-conflicts '+(!cloudConflict.length?'hidden':'')+' class="callout">'+ico('info')+'<span>Houve mudanças simultâneas. '+btn('Resolver conflito','cloud-resolve','','sm')+'</span></div><div data-cloud-expired '+(!cloudExpired?'hidden':'')+'>'+btn('Entrar novamente','cloud-reauth','wifi','primary')+'</div><small>A conta salva uma cópia privada na nuvem; dados offline deste perfil ficam neste navegador. Antes de sair, confira a sincronização.</small></section>';
}
function sqAuthModal(mode='login'){
 cloudAuthMode=mode;
 if(!SQ_WEB)return modal('Conta na nuvem','<p class="muted">Abra o StudyQuest hospedado no GitHub Pages (HTTPS) para entrar ou criar uma conta. O arquivo local continua funcionando offline.</p>');
 if(cloudSession&&!cloudExpired&&mode==='login'){closeModal();go('settings');return}
 let title=mode==='signup'?'Criar conta':mode==='recover'?'Recuperar senha':mode==='password'?'Definir nova senha':'Entrar no StudyQuest';
 const email=mode==='password'?'':input('E-mail','email',cloudSession?.user.email||'','voce@exemplo.com','email','required autocomplete="email"');
 let password=mode==='recover'?'':input(mode==='password'?'Nova senha':'Senha','password','','Mínimo de 8 caracteres','password','required minlength="'+(mode==='login'?1:8)+'" autocomplete="'+(mode==='login'?'current-password':'new-password')+'"');
 modal(title,'<form id="sq-auth-form" class="stack">'+email+password+
 '<p class="muted">'+esc(mode==='signup'?'Crie sua conta. Talvez seja necessário confirmar seu e-mail antes de entrar.':mode==='recover'?'Enviaremos um link para redefinir a senha, se a conta existir.':mode==='password'?'Escolha uma senha forte e exclusiva.':'Seus dados são separados dos de outras contas.')+'</p><button class="btn primary" type="submit">'+esc(mode==='login'?'Entrar':mode==='signup'?'Criar conta':mode==='recover'?'Enviar link':'Salvar senha')+'</button><p id="sq-auth-feedback" role="status" class="muted wrap"></p></form>'+(mode==='password'?'':'<div class="row wrap-row" style="margin-top:12px">'+btn('Já tenho conta','cloud-login','','ghost sm')+btn('Criar conta','cloud-signup','','ghost sm')+btn('Esqueci a senha','cloud-recover','','ghost sm')+'</div>'));
}
function sqRedirectUrl(){return location.origin+location.pathname}
async function sqHandleAuth(data,form){
 if(!sqOnline()){toast('Conecte-se à internet para entrar.');return}
 if(cloudSwitching||cloudBusy){toast('Aguarde concluir a sincronização.');return}
 const button=form.querySelector('button[type=submit]'),feedback=$('#sq-auth-feedback');
 button.disabled=true;feedback.textContent='Aguarde…';
 try{
  const email=String(data.email||'').trim(),password=String(data.password||'');
  let result;
  if(cloudAuthMode==='recover'){
   await sqFetch('/auth/v1/recover?redirect_to='+encodeURIComponent(sqRedirectUrl()),{method:'POST',body:{email}});
   feedback.textContent='Se a conta existir, um link será enviado para seu e-mail. Confira também o spam.';return;
  }
  if(cloudAuthMode==='password'){
   await sqAuthed('/auth/v1/user',{method:'PUT',body:{password}});cloudRecovery=false;closeModal();toast('Senha atualizada.');sqQueue(0);return;
  }
  if(draft)throw Error('Conclua ou cancele a importação antes de trocar de conta.');
  if(cloudAuthMode==='signup'){
   result=await sqFetch('/auth/v1/signup?redirect_to='+encodeURIComponent(sqRedirectUrl()),{method:'POST',body:{email,password}});
   if(!result?.access_token){feedback.textContent='Confira seu e-mail e confirme o cadastro. Depois, volte aqui para entrar.';return}
  }else result=await sqFetch('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});
  const session=sqSessionFrom(result,result.user);
  await sqSwitchAccount(session);
  closeModal();toast('Conta conectada.');await sqSync();
  if(!cloudConflict.length&&!sqHasStudyData(S))toast('Para trazer suas questões antigas, abra Conta e selecione “Copiar dados do modo local”.');
 }catch(e){if(feedback.isConnected)feedback.textContent=sqErrorText(e);else toast(sqErrorText(e))}
 finally{button.disabled=false}
}
async function sqSwitchAccount(session){
 if(cloudBusy||cloudSwitching)throw Error('Aguarde a sincronização terminar.');
 if(draft)throw Error('Conclua ou cancele a importação antes de trocar de conta.');
 cloudSwitching=true;clearTimeout(cloudTimer);
 try{
  await persist;closeModal();db?.close();db=null;dbOK=false;
  cloudEpoch++;cloudSession=session;cloudExpired=false;cloudConflict=[];cloudPending=false;sqPersistSession(session);
  S=initState();route='dashboard';filters={};bankPage=0;lastResults=null;mobileOpen=false;selectedPdfFile=selectedKeyFile=null;selectedPdfFiles=[];batchImport=null;if(typeof selectedQuestionFile!=='undefined')selectedQuestionFile=null;if(typeof importMode!=='undefined')importMode='pdf';
  db=await openDb(sqAccountDbName(sqAccountId()));dbOK=true;
  sqLoadState(await getState());
  cloudMeta=session?sqStoredMeta(await dbOp('app','readonly',os=>os.get('cloud-meta'))):{revision:0,records:new Map()};
  if(session)sqSetStatus('Conta conectada','Preparando sincronização…');else sqSetStatus('Modo local','Dados neste dispositivo.');
  render();
 }catch(e){dbOK=false;S=initState();render();throw e}
 finally{cloudSwitching=false}
}
async function sqSignOut(){
 if(cloudBusy||cloudSwitching){toast('Aguarde concluir a sincronização.');return}
 if(draft){toast('Conclua ou cancele a importação primeiro.');return}
 try{
  if(sqDiff(cloudMeta.records,sqEncode(S,cloudMeta.records)).length||cloudConflict.length||cloudPending||S.documents.some(d=>!sqPathForUser(d.cloudPdf))){
   if(!confirm('Há alterações que podem não ter sido enviadas. Elas ficarão salvas no cache desta conta neste navegador. Sair mesmo assim?'))return;
  }
  const old=cloudSession;cloudSwitching=true;clearTimeout(cloudTimer);try{if(old&&sqOnline())await sqFetch('/auth/v1/logout?scope=local',{method:'POST',token:old.access_token,timeout:5000})}catch{}finally{cloudSwitching=false}
  await sqSwitchAccount(null);toast('Conta desconectada. Você está no modo local.');
 }catch(e){toast(sqErrorText(e))}
}
async function sqMigrateGuest(){
 if(!cloudSession||cloudBusy||cloudSwitching||draft){toast('Aguarde ou conclua a importação primeiro.');return}
 if(!sqOnline()){toast('Conecte à internet para verificar se a conta está vazia.');return}
 await sqSync();
 if(cloudBusy||sqHasStudyData(S)||cloudConflict.length||cloudExpired||!['Sincronizado','Alterações pendentes'].includes(cloudStatus)){toast('A cópia automática só é permitida para uma conta vazia e sincronizável. Seus dados permanecem no modo local.');return}
 let guest;cloudSwitching=true;
 try{
  guest=await openDb(sqAccountDbName(null));
  const read=(store,key)=>new Promise((resolve,reject)=>{const tx=guest.transaction(store,'readonly'),req=tx.objectStore(store).get(key);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});
  const old=await read('app','state');
  if(!sqHasStudyData(old)){toast('Não encontrei questões no modo local deste navegador. Exporte um backup no dispositivo original.');return}
  if(!confirm('Copiar '+old.questions.length+' questões e '+old.documents.length+' PDF(s) do modo local para '+(cloudSession.user.email||'esta conta')+'? A cópia local original será preservada.'))return;
  cloudSwitching=true;
  const copied=structuredClone(old);for(const d of copied.documents)delete d.cloudPdf;
  const blobs=[];for(const d of copied.documents){const b=await read('pdfs',d.id);if(b)blobs.push([d.id,b])}
  await persist;await new Promise((resolve,reject)=>{const tx=db.transaction(['app','pdfs'],'readwrite'),pdfs=tx.objectStore('pdfs');for(const [key,b] of blobs)pdfs.put(b,key);tx.objectStore('app').put(copied,'state');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)});
  S=copied;go('dashboard');toast('Dados locais copiados. O envio à nuvem começará agora.');
 }catch(e){toast('Não foi possível copiar: '+sqErrorText(e))}
 finally{guest?.close();cloudSwitching=false;if(cloudSession)sqQueue(0)}
}
function sqResolve(){
 if(!cloudConflict.length){toast('Não há conflitos pendentes.');return}
 modal('Resolver alterações simultâneas','<div class="stack"><p>Foram encontrados <strong>'+cloudConflict.length+'</strong> registro(s) alterado(s) em mais de um dispositivo. As mudanças sem conflito serão combinadas. Escolha qual versão preservar somente nos registros em conflito.</p><p class="muted">Recomendação: exporte um backup antes de resolver, para manter a versão local.</p><div class="row wrap-row">'+btn('Exportar backup','export','download')+btn('Manter meus dados locais','cloud-keep-local','','primary')+btn('Manter versão da nuvem','cloud-keep-remote')+'</div></div>');
}
async function sqHandleAction(action){
 switch(action){
 case'cloud-account':sqAuthModal('login');break;
 case'cloud-login':case'cloud-reauth':sqAuthModal('login');break;
 case'cloud-signup':sqAuthModal('signup');break;
 case'cloud-recover':sqAuthModal('recover');break;
 case'cloud-sync':await sqSync({manual:true});break;
 case'cloud-signout':await sqSignOut();break;
 case'cloud-migrate':await sqMigrateGuest();break;
 case'cloud-resolve':sqResolve();break;
 case'cloud-keep-local':case'cloud-keep-remote':
  if(confirm('Aplicar esta escolha aos registros em conflito? As demais alterações serão preservadas.')){closeModal();await sqSync({manual:true,choice:action==='cloud-keep-local'?'local':'cloud'})}break;
 }
}
async function sqBoot(){
 // A single tab per browser profile prevents simultaneous local writes to a
 // shared IndexedDB cache when Web Locks is supported. Other devices are
 // independently protected by server revisions.
 if(SQ_WEB&&navigator.locks?.request){
  const acquired=await new Promise(resolve=>{
   navigator.locks.request('studyquest-v05-app',{ifAvailable:true},lock=>{
    resolve(!!lock);return lock?new Promise(()=>{}):undefined;
   }).catch(()=>resolve(true))
  });
  if(!acquired){$('#app').innerHTML='<div class="loading"><div><div class="brand-mark">SQ</div><h2>StudyQuest já está aberto</h2><p>Use a outra aba deste navegador ou feche-a e recarregue esta página.</p></div></div>';return}
 }
 cloudSession=SQ_WEB?sqReadSession():null;
 const fragment=new URLSearchParams(location.hash.slice(1));
 if(SQ_WEB&&(fragment.has('access_token')||fragment.has('error'))){
  history.replaceState(null,'',location.pathname+location.search);
  if(fragment.has('access_token')){
   try{
    const user=await sqFetch('/auth/v1/user',{token:fragment.get('access_token')});
    cloudSession=sqSessionFrom({access_token:fragment.get('access_token'),refresh_token:fragment.get('refresh_token'),expires_in:fragment.get('expires_in')},user);
    sqPersistSession(cloudSession);cloudRecovery=fragment.get('type')==='recovery';
   }catch(e){toast('Não foi possível validar o link: '+sqErrorText(e))}
  }else toast('O link de autenticação expirou ou não é válido. Solicite outro.');
 }
 db=await openDb(sqAccountDbName(sqAccountId()));dbOK=true;sqLoadState(await getState());
 cloudMeta=cloudSession?sqStoredMeta(await dbOp('app','readonly',os=>os.get('cloud-meta'))):{revision:0,records:new Map()};
 if(cloudSession)sqSetStatus(sqOnline()?'Conta conectada':'Offline — salvo localmente',sqOnline()?'Verificando dados na nuvem.':'Cópia deste dispositivo.');
 else sqSetStatus('Modo local','Dados neste dispositivo.');
 render();if(cloudRecovery)sqAuthModal('password');else if(cloudSession)sqQueue(0);
 if(SQ_WEB&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
 window.addEventListener('online',()=>{if(cloudSession)sqQueue(0)});
 window.addEventListener('offline',()=>{if(cloudSession)sqSetStatus('Offline — salvo localmente','Sincroniza quando houver conexão.')});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&cloudSession)sqQueue(1000)});
 setInterval(()=>{if(cloudSession&&!document.hidden&&!cloudBusy&&!cloudSwitching)sqSync()},30000);
}
