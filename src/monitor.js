// A página usa métricas locais ou informadas pelo titular. Nunca pede chaves da conta.
function monitorPanel(){
 const quota=learningPrefs().usage||{};
 return '<section class="panel stack"><h2>Armazenamento e sincronização</h2><strong data-cloud-status>'+esc(cloudStatus)+'</strong><small data-cloud-detail>'+esc(cloudDetail)+'</small>'+
 (sqAccountId()?btn('Sincronizar agora','cloud-sync','wifi'):'')+
 '<p id="storage-info">A medição local inclui os dados disponíveis no navegador.</p>'+btn('Medir armazenamento local','measure-local','chart','sm')+
 '<details><summary>Supabase · acompanhar cotas</summary><p>Copie os valores de Usage do painel da sua organização. A leitura é manual. Há um aviso a partir de 80%.</p><a class="btn sm" target="_blank" rel="noopener noreferrer" href="https://supabase.com/dashboard">Abrir Supabase ↗</a>'+
 ['Banco','Arquivos','Tráfego mensal'].map((name,i)=>{
  const [used,limit]=Array.isArray(quota[i])?quota[i]:[];
  const pc=limit>0?Math.round(100*used/limit):null;
  return '<article class="master-row"><strong>'+name+'</strong> '+(pc!==null?tag(pc+'%',pc>=80?'warn':'good'):'')+
  '<div class="row wrap-row">'+['Uso em MB','Cota em MB'].map((label,j)=>'<label class="field">'+label+'<input type="number" min="0" step="any" id="usage-'+i+j+'" value="'+esc([used,limit][j]??'')+'"></label>').join('')+'</div></article>';
 }).join('')+btn('Salvar leitura','usage-save','check','primary')+' <small>'+esc(quota.day?'Leitura de '+dateLabel(String(quota.day)):'Sem leitura')+'</small></details></section>';
}
async function usageSave(){
 const usage={day:day()};
 for(let i=0;i<3;i++){
  const [a,b]=[0,1].map(j=>$('#usage-'+i+j));
  if(!a.value&&!b.value&&a.validity.valid&&b.validity.valid)continue;
  if(!a.value||!b.value||!a.validity.valid||!b.validity.valid||+b.value<=0)return toast('Confira o consumo e a cota positiva em MB.');
  usage[i]=[+a.value,+b.value];
 }
 if(await learningSavePrefs({usage})){render();toast(Object.values(usage).some(x=>Array.isArray(x)&&x[0]/x[1]>=.8)?'Atenção, consumo acima ou igual a 80%.':'Leitura salva.')}
}
async function measureLocal(){
 const el=$('#storage-info'),mb=n=>(n/1e6).toLocaleString('pt-BR',{maximumFractionDigits:2})+' MB';
 const size=new Blob([JSON.stringify(S)]).size;
 el.textContent='Dados de estudo desta conta em JSON, sem arquivos PDF · '+mb(size);
 try{
  const {usage,quota}=await navigator.storage.estimate();
  if(quota>0)el.textContent+=' · Site neste navegador, incluindo cache e outras contas locais · '+mb(usage)+' de '+mb(quota)+(usage>=.8*quota?' · Pouco espaço disponível':'');
 }catch{}
}
function lawPanel(pack){
 const key=pack[0],check=learningPrefs().watch?.[key],manual=learningPrefs().watch?.['texto-'+key];
 return '<section class="panel stack"><h3>Monitor legislativo · '+esc(pack[1])+'</h3><p>Compare a fonte com a primeira consulta. Para as normas federais, o site verifica registros de alterações e publicações no Senado. Para a DUDH e o estatuto estadual, compara o texto da página. Mudanças podem ser editoriais. Confira os itens vinculados antes de atualizar a referência.</p>'+
 (check?'<small>Última consulta · '+esc(dateLabel(String(check.at)))+' · '+(check.changed?'Mudança detectada. Veja Qualidade.':check.baseAt===check.at?'Referência inicial salva.':'Sem diferença detectada desde a referência.')+'</small>':'')+
 '<div class="row wrap-row">'+seriesButton('Verificar fonte agora','watch-law',key)+
 (check?.changed?btn('Ver itens sinalizados','master-quality','flag')+seriesButton('Conferi a alteração','watch-ack',key) :'')+'</div>'+
 '<details><summary>Comparar texto colado neste aparelho</summary><p>Cole o mesmo trecho da fonte oficial em duas datas. Na primeira vez, o site cria uma referência separada da consulta online. Só a assinatura do texto e as datas são salvas.</p>'+
 '<label class="field">Trecho ou diploma completo<textarea id="watch-text" maxlength="2500000" rows="4"></textarea></label>'+
 seriesButton('Comparar texto','watch-text',key)+(manual?'<p>'+esc(dateLabel(String(manual.at)))+' · '+(manual.changed?'Texto diferente. Confira os itens vinculados.':'Referência do trecho salva.')+'</p>':'')+
 (manual?.changed?seriesButton('Conferi o trecho','watch-ack','texto-'+key):'')+'</details></section>';
}
function lawWarning(q){
 const recent=typeof contentRecentLaw==='function'&&contentRecentLaw(q)?'<p class="callout">Dispositivo com alteração constitucional de 2026 na fonte consultada. Confira a vigência e o gabarito antes de memorizar.</p>':'';
 const watch=S.profile?.learning?.watch;
 if(!watch)return recent;
 const key=learningLegalPack(q);
 return recent+(watch[key]?.changed||watch['texto-'+key]?.changed?'<p class="callout">A fonte mudou. Confira o gabarito em Legislação antes de memorizar.</p>':'');
}
async function watchLaw(key,ack,manual=false){
 const source=key.replace(/^texto-/,'');
 if(manual)key='texto-'+key;
 if(!PMPE_LEGAL_RULES.some(p=>p[0]===source)||!learningCanWrite())return;
 const state=S,prior=learningPrefs().watch?.[key];
 let next;
 if(ack){
  if(!prior?.changed||!confirm('Conferiu a fonte e os itens relacionados? Usar a última consulta como nova referência?'))return;
  next={...prior,base:prior.digest,baseAt:prior.at,changed:false};
 }else if(manual){
  const text=$('#watch-text').value.replace(/\s+/g,' ').trim();
  if(text.length<40)return toast('Cole pelo menos 40 caracteres da fonte.');
  if(!globalThis.crypto?.subtle)return toast('Use o site em HTTPS para comparar.');
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text)))).join('-');
  const at=now();
  next={base:prior?.base||digest,baseAt:prior?.baseAt||at,digest,at,changed:!!prior&&prior.base!==digest};
 }else{
  toast('Consultando a fonte oficial…');
  try{
   const r=await fetch('./api/legislacao?lei='+key,{credentials:'omit',signal:AbortSignal.timeout(13000)});
   if(!r.ok)throw Error();
   const {digest,at}=await r.json();
   if(!/^[a-f0-9]{64}$/.test(digest)||!Number.isFinite(Date.parse(at)))throw Error();
   next={base:prior?.base||digest,baseAt:prior?.baseAt||at,digest,at,changed:!!prior&&prior.base!==digest};
  }catch{return toast('Fonte indisponível. Confira o link oficial. A referência anterior foi mantida.')}
 }
 if(S!==state||JSON.stringify(prior)!==JSON.stringify(learningPrefs().watch?.[key]))return;
 if(await learningSavePrefs({watch:{...learningPrefs().watch,[key]:next}})){learningQuality=null;render();toast(next.changed?'Mudança na fonte. Confira as questões e os cartões em Qualidade.':'Referência registrada.')}
}
