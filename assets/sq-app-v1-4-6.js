'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=(v='')=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const now=()=>new Date().toISOString(), day=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const dateLabel=s=>s?new Date(s.length===10?s+'T12:00:00':s).toLocaleDateString('pt-BR'):'—';
const pct=(a,b)=>b?Math.round(a/b*100):0;
const keys=['A','B','C','D','E']; const difficulties=['Não classificada','Fácil','Média','Difícil'];
const paths={
 dashboard:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
 bank:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>',
 book:'<path d="M12 7c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V5c-4-1-7-1-10 2v15"/>',
 upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M10 2h4m-2 11 3-3M19 5l2-2"/>',
 error:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-11 6 2 2 4-4"/>',
 chart:'<path d="M3 3v18h18M7 17v-5m5 5V8m5 9V4"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/><circle cx="12" cy="12" r="7"/>',
 moon:'<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1m0-14-1 1M6 18l-1 1"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 check:'<path d="m4 12 5 5L20 6"/>', arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>', back:'<path d="M20 12H4m6-6-6 6 6 6"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>', menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 clipboard:'<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
 file:'<path d="M6 2h8l5 5v15H6zM14 2v6h5M9 12h7m-7 4h7"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
 strike:'<path d="M5 12h14M8 8c0-2 2-3 4-3s4 1 4 3M8 16c0 2 2 3 4 3s4-1 4-3"/>',
 edit:'<path d="m14 5 5 5M4 20l5-1L21 7l-5-5L4 14z"/>',
 trash:'<path d="M4 6h16M9 6V3h6v3m3 0-1 15H7L6 6m4 4v7m4-7v7"/>',
 download:'<path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 flag:'<path d="M5 22V3m0 1c4-3 7 3 14 0v11c-7 3-10-3-14 0"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/>',
 filter:'<path d="M3 5h18M6 12h12m-8 7h4"/><circle cx="7" cy="5" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/>',
 archive:'<rect x="3" y="3" width="18" height="5" rx="1"/><path d="M5 8v13h14V8M9 12h6"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m3 17 5-5 4 4 4-6 5 5"/>',
 wifi:'<path d="M3 8a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0m-3 4h.01"/>'
};
const ico=(name)=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">'+(paths[name]||paths.book)+'</svg>';
const tag=(s,c='')=>s?'<span class="tag '+c+'">'+esc(s)+'</span>':'';
const btn=(label,action,icon='',cl='',attrs='')=>'<button class="btn '+cl+'" data-action="'+esc(action)+'" '+attrs+'>'+(icon?ico(icon):'')+(label?'<span>'+esc(label)+'</span>':'')+'</button>';
const input=(label,name,value='',placeholder='',type='text',attr='')=>'<label class="field"><span>'+esc(label)+'</span><input type="'+type+'" name="'+name+'" value="'+esc(value)+'" placeholder="'+esc(placeholder)+'" '+attr+'></label>';
const select=(label,name,value,choices,attr='')=>'<label class="field"><span>'+esc(label)+'</span><select name="'+name+'" '+attr+'>'+choices.map(x=>{let [v,t]=Array.isArray(x)?x:[x,x];return '<option value="'+esc(v)+'"'+(String(v)===String(value)?' selected':'')+'>'+esc(t)+'</option>'}).join('')+'</select></label>';
const textArea=(label,name,value='',placeholder='',rows=3,attr='')=>'<label class="field"><span>'+esc(label)+'</span><textarea name="'+name+'" rows="'+rows+'" placeholder="'+esc(placeholder)+'" '+attr+'>'+esc(value)+'</textarea></label>';
const empty=(title,desc,action='',label='')=>'<div class="empty"><div class="icon-sq">'+ico('book')+'</div><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p>'+(action?btn(label,action,'plus','primary'):'')+'</div>';
function qBase(over={}){return {id:id(),documentId:null,number:null,statement:'',alternatives:keys.map(label=>({label,content:''})),answer:null,type:'MC',subject:'',topic:'',subtopic:'',board:'',year:'',institution:'',position:'',difficulty:'Não classificada',explanation:'',page:1,endPage:1,confidence:1,image:null,createdAt:now(),...over}}
function initState(){return {version:1,profile:{name:'Estudante',theme:'dark',intervals:[1,7,14,30]},questions:[],notebooks:[],attempts:[],notes:{},flags:{},reviews:{},documents:[],session:null,results:[]}}
let S=initState(), db, persist=Promise.resolve(), dbOK=false, saveError=false;
function openDb(name='studyquest-portable-v1'){return new Promise((res,rej)=>{const req=indexedDB.open(name,1);req.onupgradeneeded=()=>{const d=req.result;d.createObjectStore('app');d.createObjectStore('pdfs')};req.onerror=()=>rej(req.error);req.onsuccess=()=>res(req.result)})}
function dbOp(store,mode,work){return new Promise((res,rej)=>{if(!db)return rej(new Error('Banco indisponível'));const tx=db.transaction(store,mode),r=work(tx.objectStore(store));tx.oncomplete=()=>res(r?.result);tx.onerror=()=>rej(tx.error||r?.error);tx.onabort=()=>rej(tx.error||new Error('Transação cancelada'))})}
function getState(){return dbOp('app','readonly',os=>os.get('state'))}
function save(){if(!dbOK)return Promise.resolve(false);const snapshot=structuredClone(S);persist=persist.catch(()=>{}).then(()=>dbOp('app','readwrite',os=>os.put(snapshot,'state'))).then(()=>{if(typeof sqQueue==='function')sqQueue();return true}).catch(e=>{if(!saveError){saveError=true;toast('Não foi possível salvar. Exporte um backup antes de fechar. '+e.message)}return false});return persist}
function putPdf(docId,blob){return dbOp('pdfs','readwrite',os=>os.put(blob,docId))}
async function getPdf(docId){const b=await dbOp('pdfs','readonly',os=>os.get(docId));return b||(typeof sqCloudReadPdf==='function'?await sqCloudReadPdf(docId):null)}
function delPdf(docId){return dbOp('pdfs','readwrite',os=>os.delete(docId))}
let sqQuestionLookup={list:null,length:0,index:new Map()};
function qBy(id){
 const list=S.questions,c=sqQuestionLookup;
 if(c.list!==list||c.length!==list.length){c.list=list;c.length=list.length;c.index=new Map(list.map((q,i)=>[q.id,i]))}
 let i=c.index.get(id);
 if(i===undefined||list[i]?.id!==id){i=list.findIndex(q=>q.id===id);if(i<0){c.index.delete(id);return undefined}c.index.set(id,i)}
 return list[i];
} const nbBy=id=>S.notebooks.find(n=>n.id===id); const docBy=id=>S.documents.find(d=>d.id===id);
function attemptsFor(qid){return S.attempts.filter(a=>a.qid===qid)}
function status(qid){const a=attemptsFor(qid).at(-1);return !a?'new':a.correct===true?'correct':a.correct===false?'wrong':'ungraded'}
function mark(qid){return S.flags[qid]||{}}
function reviewDue(qid){const r=S.reviews[qid];return r&&r.due<=day()}
function grade(q,answer){return !q.answer||q.answer==='X'||!answer?null:q.answer===answer}
function score(attempts=S.attempts){let c=0,w=0,u=0;for(let a of attempts){a.correct===true?c++:a.correct===false?w++:u++}return {c,w,u,total:c+w+u,rate:pct(c,c+w)}}
function qStatus(q){const x=status(q.id);return x==='correct'?tag('Acertada','good'):x==='wrong'?tag('Errada','bad'):x==='ungraded'?tag('Sem correção'):tag('Não resolvida')}
function labels(q){return [q.subject,q.topic,q.subtopic,q.board,q.year,q.difficulty!=='Não classificada'?q.difficulty:null].filter(Boolean).map(x=>tag(x)).join('')}
function qTitle(q){return q.number?'Questão '+q.number:'Questão'}
function renderContent(s){return esc(s).replace(/\n/g,'<br>')}
function normalize(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
const sqSearchCache=new WeakMap();
function sqQuestionSearchText(q){
 const raw=[q.statement,q.number,q.board,q.subject,q.topic,q.subtopic,q.legalProvision,q.sourceRef,...q.alternatives.map(a=>a.content)].join(' ');
 const cached=sqSearchCache.get(q);if(cached?.raw===raw)return cached.text;
 const text=normalize(raw);sqSearchCache.set(q,{raw,text});return text;
}
function filterQuestions(f={},list=S.questions,state=S){
const search=normalize(f.search||'');const latest=new Map();if(f.status&&f.status!=='all'&&f.status!=='doubt')for(const a of state.attempts)latest.set(a.qid,a);
const filteredStatus=qid=>{const a=latest.get(qid);return !a?'new':a.correct===true?'correct':a.correct===false?'wrong':'ungraded'};
return list.filter(q=>{for(let k of ['subject','topic','subtopic','board','year','difficulty','documentId'])if(f[k]){if(f[k]==='__missing__'){if(String(q[k]??'').trim())return false;}else if(String(q[k]??'')!==String(f[k]))return false;}
if(f.status&&f.status!=='all'){if(f.status==='doubt'){if(!state.flags?.[q.id]?.doubt)return false}else if(filteredStatus(q.id)!==f.status)return false;}
if(f.legalPack&&typeof learningLegalPack==='function'&&learningLegalPack(q)!==f.legalPack)return false;
if(f.article){const n=String(f.article).trim().match(/^(?:art\.?\s*)?(\d{1,5})$/i)?.[1];if(!n||!new RegExp('(?:Art\\.?|Artigo)\\s*'+n+'(?!\\d)','i').test([q.legalProvision,q.sourceRef,q.statement].join(' ')))return false;}
if(search&&!sqQuestionSearchText(q).includes(search))return false;return true})}
// Errors are derived from immutable attempts. No duplicate question records
// and no extra persistence table are needed for a daily or thematic notebook.
function attemptDay(at){let d=new Date(at||'');return Number.isFinite(d.getTime())?day(d):''}
function attemptHistoryIndex(attempts){
 const index=new Map();
 for(const a of attempts||[]){
  let h=index.get(a.qid);if(!h){h={latest:null,graded:null,wrong:0,correct:0,lastWrong:'',wrongDays:new Map()};index.set(a.qid,h)}
  h.latest=a;
  if(a.correct===true){h.graded=a;h.correct++}
  if(a.reverse&&(a.guessed||a.correct===false)&&a.reverseNote)h.reverseMiss=a;
  if(a.correct===false){h.graded=a;h.wrong++;const d=attemptDay(a.at);if(d){h.wrongDays.set(d,(h.wrongDays.get(d)||0)+1);if(d>h.lastWrong)h.lastWrong=d}}
 }
 return index;
}
function isErrorPending(qid,index,flags){return !!index.get(qid)?.graded?.guessed||index.get(qid)?.graded?.correct===false||!!flags?.[qid]?.doubt}
function errorCounts(state=S,index=attemptHistoryIndex(state.attempts)){
 const counts={pending:0,recovered:0,repeated:0,history:0};
 for(const q of state.questions){
  const h=index.get(q.id),pending=isErrorPending(q.id,index,state.flags);
  if(pending)counts.pending++;
  if(h?.wrong){counts.history++;if(!pending&&h.graded?.correct===true)counts.recovered++;if(pending&&h.wrong>=2)counts.repeated++}
 }
 return counts;
}
function errorRange(f,today){
 const period=f.period||'all';
 if(period==='today')return [today,today];
 if(period==='yesterday'||period==='7'||period==='30'){
  const n=period==='yesterday'?1:Number(period)-1;
  const d=new Date(today+'T12:00:00');d.setDate(d.getDate()-n);
  return [day(d),period==='yesterday'?day(d):today];
 }
 if(period==='custom')return [f.from||'',f.to||''];
 return ['',''];
}
function errorRows(f={},state=S,index=attemptHistoryIndex(state.attempts),today=day()){
 const mode=['pending','history','recovered','doubt'].includes(f.mode)?f.mode:'pending', [from,to]=errorRange(f,today),dated=!!(from||to);
 if(from&&to&&from>to)return [];
 const inside=d=>!!d&&(!from||d>=from)&&(!to||d<=to);
 let membership=null;
 if(f.notebook){
  const n=state.notebooks.find(n=>n.id===f.notebook&&n.type!=='errors');
  if(!n)return [];
  // Membership is the current source notebook, not an invented historical
  // session origin. Error notebooks cannot depend on one another.
  membership=new Set(n.type==='filter'?filterQuestions(n.filters||{},state.questions,state).map(q=>q.id):n.qids||[]);
 }
 const rows=[];
 for(const q of state.questions){
  if(membership&&!membership.has(q.id))continue;
  if(!['subject','topic','subtopic','difficulty'].every(k=>!f[k]||(f[k]==='__missing__'?!String(q[k]||'').trim():String(q[k]||'')===f[k])))continue;
  const h=index.get(q.id),doubt=!!state.flags?.[q.id]?.doubt,pending=isErrorPending(q.id,index,state.flags),wrong=h?.wrong||0;
  if(mode==='pending'&&!pending||mode==='history'&&!wrong||mode==='recovered'&&(!wrong||pending||h?.graded?.correct!==true)||mode==='doubt'&&!doubt)continue;
  if(f.reason&&(f.reason==='guess'?!h?.graded?.guessed:(state.flags[q.id]?.errorReason?.type||'none')!==f.reason))continue;
  if(wrong<Math.max(0,Number(f.minErrors)||0))continue;
  const wrongDates=[...(h?.wrongDays||[])].filter(([d])=>inside(d));
  const guessDate=pending&&h?.graded?.guessed?attemptDay(h.graded.at):'';
  const doubtDate=doubt?attemptDay(state.flags[q.id].doubtAt):'';
  // The day filter matches any wrong attempt in the selected range, even
  // when the same question was missed again later. Unknown dates stay unknown.
  let matchWrong=wrongDates.reduce((n,[,c])=>n+c,0);
  if(dated&&(mode==='doubt'?!inside(doubtDate):!matchWrong&&!(mode==='pending'&&(inside(doubtDate)||inside(guessDate)))))continue;
  if(!dated)matchWrong=wrong;
  const latest=wrongDates.reduce((d,[v])=>v>d?v:d,'');
  let date=mode==='doubt'?doubtDate:mode==='pending'&&inside(doubtDate)&&doubtDate>latest?doubtDate:latest||(!dated?h?.lastWrong:'')||'';
  if(mode==='pending'&&inside(guessDate)&&guessDate>date)date=guessDate;
  rows.push({q,wrong,matchWrong,correct:h?.correct||0,pending,doubt,date,lastWrong:h?.lastWrong||''});
 }
 const label=r=>f.group==='day'?(r.date||'Sem data registrada'):f.group==='subject'?(r.q.subject||'Sem disciplina'):f.group==='topic'?((r.q.subject||'Sem disciplina')+' / '+(r.q.topic||'Sem assunto')):'';
 const order=(a,b)=>f.sort==='recent'?b.date.localeCompare(a.date)||b.wrong-a.wrong:b.matchWrong-a.matchWrong||b.wrong-a.wrong||b.date.localeCompare(a.date);
 rows.sort((a,b)=>{
  let g=f.group&&f.group!=='none'?(f.group==='day'?label(b).localeCompare(label(a)):label(a).localeCompare(label(b),'pt-BR')):0;
  // Unlabelled dates go at the end, not ahead of ISO dates.
  if(f.group==='day'&&Boolean(a.date)!==Boolean(b.date))g=a.date?-1:1;
  return g||order(a,b)||String(a.q.id).localeCompare(String(b.q.id));
 });
 return rows.map(r=>({...r,group:label(r)}));
}
function schedule(qid,reset=false){let old=S.reviews[qid],index=reset||!old?0:Math.min((old.index||0)+1,S.profile.intervals.length-1),days=S.profile.intervals[index];let d=new Date();d.setDate(d.getDate()+days);S.reviews[qid]={qid,due:day(d),index,days,updated:now()};return S.reviews[qid]}
function makeNotebook(name,qids,extra={}){const n={id:id(),name,qids:[...new Set(qids)],createdAt:now(),type:'manual',...extra};S.notebooks.push(n);return n}
function notebookIds(n,available=null){if(n.type==='errors')return errorRows(n.errorFilters||{}).map(r=>r.q.id);if(n.type==='filter')return filterQuestions(n.filters).map(q=>q.id);available=available||new Set(S.questions.map(q=>q.id));return n.qids.filter(x=>available.has(x))}
function demo(){if(S.questions.some(q=>q.demo))return toast('O caderno de demonstração já está no banco.');let items=[
['Matemática','Porcentagem','Um produto custava R$ 250,00 e recebeu desconto de 20%. Qual é o novo preço?',['R$ 180,00','R$ 190,00','R$ 200,00','R$ 210,00','R$ 230,00'],'C','20% de 250 = 50. Então, 250 − 50 = 200.'],
['Matemática','Razão e proporção','Uma equipe distribui 180 livros entre três turmas na razão 2 : 3 : 4. Quantos livros recebe a turma com a maior parte?',['40','60','70','80','90'],'D','A soma das partes é 9. Cada parte vale 180 ÷ 9 = 20. A maior turma recebe 4 × 20 = 80.'],
['Raciocínio lógico','Proposições','Considere a proposição: “Todos os estudantes da turma entregaram a atividade”. Qual alternativa expressa sua negação?',['Nenhum estudante entregou a atividade.','Pelo menos um estudante da turma não entregou a atividade.','Todos os estudantes não entregaram a atividade.','Alguns estudantes entregaram a atividade.','Exatamente um estudante entregou a atividade.'],'B','A negação de “todos” é “existe pelo menos um que não”.'],
['Português','Classes de palavras','Em “O candidato respondeu cuidadosamente às questões”, a palavra “cuidadosamente” desempenha a função de:',['Substantivo','Adjetivo','Conjunção','Pronome','Advérbio'],'E','Cuidadosamente modifica o verbo “respondeu”, indicando modo; portanto, é um advérbio.'],
['Matemática','Equações','Qual é a solução da equação 3x − 7 = 14?',['7','5','6','8','9'],'A','Somando 7 nos dois membros, 3x = 21; logo x = 7.'],
['Raciocínio lógico','Sequências','A sequência 2, 6, 12, 20, 30 segue um padrão. Qual é o próximo termo?',['36','38','40','42','44'],'D','As diferenças são 4, 6, 8, 10. A próxima diferença é 12, totalizando 42.'],
['Português','Interpretação','Leia: “Apesar da chuva, os estudantes compareceram ao encontro.” A expressão “Apesar da chuva” exprime uma ideia de:',['Causa','Finalidade','Concessão','Consequência','Condição'],'C','A expressão introduz um fator contrário ao que se esperaria, sem impedir a realização da ação.'],
['Matemática','Frações','Julgue a afirmação: a soma de 1/3 e 1/6 é igual a 1/2.',['Certo','Errado'],'A','1/3 = 2/6. Somando, 2/6 + 1/6 = 3/6 = 1/2.']
];const qs=items.map(([subject,topic,statement,alternatives,answer,explanation],i)=>qBase({number:i+1,subject,topic,statement,alternatives:alternatives.map((content,j)=>({label:keys[j],content})),answer,explanation,type:alternatives.length===2?'TF':'MC',board:'Autoral — demonstração',difficulty:'Fácil',demo:true}));S.questions.push(...qs);makeNotebook('Caderno de demonstração',qs.map(q=>q.id),{type:'demo'});save();render();toast('Caderno com 8 questões autorais adicionado.');}
let toastTimer;function toast(message){const t=$('#toast');t.className='toast';t.textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.textContent=''},5200)}
function fileDownload(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function blobToBase64(blob){return await new Promise((res,rej)=>{const reader=new FileReader();reader.onload=()=>res(reader.result.split(',')[1]);reader.onerror=()=>rej(reader.error);reader.readAsDataURL(blob)})}
function b64toBytes(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
function safeImg(x){return typeof x==='string'&&/^data:image\/(png|jpeg|webp);base64,[a-zA-Z0-9+/=]+$/.test(x)?x:''}
async function exportBackup(){const state=S;try{await persist;if(S!==state)return toast('Conta alterada; exportação cancelada.');let snapshot=structuredClone(state),pdfs={},missing=[];for(let d of snapshot.documents){if(S!==state||typeof cloudSwitching!=='undefined'&&cloudSwitching)return toast('Conta alterada; exportação cancelada.');try{let b=await getPdf(d.id);if(b)pdfs[d.id]=await blobToBase64(b);else missing.push(d.name)}catch{missing.push(d.name)}}if(S!==state||typeof cloudSwitching!=='undefined'&&cloudSwitching)return toast('Conta alterada; exportação cancelada.');if(missing.length&&!confirm(missing.length+' PDF(s) originais não estão disponíveis. Exportar o restante dos dados e questões mesmo assim?'))return;fileDownload(new Blob([JSON.stringify({format:'studyquest-backup',version:1,state:snapshot,pdfs,missingPdfs:missing})],{type:'application/json'}),'StudyQuest-backup-'+day()+'.json');if(typeof learningPrefs==='function'){const p=learningPrefs();S.profile.learning={...p,backupAt:now()};save()}toast('Backup exportado. Guarde este arquivo em local seguro.')}catch(e){toast('Falha ao exportar: '+e.message)}}
function validBackup(data){const s=data?.state;if(data?.format!=='studyquest-backup'||data.version!==1||!s||s.version!==1)return false;for(let k of ['questions','documents','notebooks','attempts','results'])if(!Array.isArray(s[k]))return false; if(!s.profile||!Array.isArray(s.profile.intervals)||!s.profile.intervals.length||!s.profile.intervals.every(n=>Number.isInteger(n)&&n>0))return false;if(!s.notes||!s.flags||!s.reviews)return false;return s.questions.every(q=>typeof q.id==='string'&&typeof q.statement==='string'&&Array.isArray(q.alternatives)&&q.alternatives.every(a=>keys.includes(a.label)&&typeof a.content==='string'))&&s.documents.every(d=>typeof d.id==='string'&&typeof d.name==='string')&&s.notebooks.every(n=>typeof n.id==='string'&&Array.isArray(n.qids))&&s.attempts.every(a=>typeof a.qid==='string');}
async function restoreBackup(file){try{let data=JSON.parse(await file.text());if(!validBackup(data))throw new Error('Arquivo incompatível ou corrompido.');if(typeof cloudBusy!=='undefined'&&(cloudBusy||cloudSwitching))return toast('Aguarde a sincronização terminar antes de restaurar.');if(!confirm('Restaurar este backup substituirá seus dados atuais'+(typeof cloudSession!=='undefined'&&cloudSession?' DESTA CONTA e sincronizará as alterações na nuvem':'')+'. Deseja continuar?'))return;let decoded=[];for(let d of data.state.documents){if(data.pdfs?.[d.id]||(typeof sqPathForUser==='function'&&!sqPathForUser(d.cloudPdf)))delete d.cloudPdf;if(data.pdfs?.[d.id])decoded.push([d.id,new Blob([b64toBytes(data.pdfs[d.id])],{type:'application/pdf'})])}await persist;await new Promise((res,rej)=>{let tx=db.transaction(['app','pdfs'],'readwrite'),pdf=tx.objectStore('pdfs');pdf.clear();for(let [k,b] of decoded)pdf.put(b,k);tx.objectStore('app').put(data.state,'state');tx.oncomplete=res;tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error||Error('Restauração cancelada'))});S=data.state;closeModal();go('dashboard');toast('Backup restaurado com sucesso.')}catch(e){toast('Não foi possível restaurar: '+e.message)}}

/* Classificação local: cabeçalhos são priorizados; termos do conteúdo só
 * sugerem uma matéria quando há evidência suficiente. Campos preenchidos
 * pelo usuário nunca são sobrescritos. Não envia dados pela internet. */
const CLASS_FIELDS=['subject','topic','subtopic','board','year','institution','position'];
const cleanClass=v=>normalize(v).replace(/[_–—]/g,' ').replace(/\s+/g,' ').trim();
const SUBJECTS=[
 {name:'Língua Portuguesa',head:/^(?:lingua portuguesa|portugues|gramatica|interpretacao (?:de|do) textos?)\b/,signals:[/\b(?:crase|regencia|concordancia|ortografia|acentuacao|morfologia|sintaxe|pronome|adverbio|conjuncao|verbo|substantivo|adjetivo|periodo composto|figura de linguagem|coesao|coerencia)\b/,/\b(?:texto|trecho|frase|vocábulo|vocabulo|palavra|expressao)\b.*\b(?:sentido|significado|reescrita|inferencia|gramatical|autor|interpreta|funcao|classe|sujeito|predicado)\b/,/\b(?:interpretacao de texto|norma culta|norma-padrao|voz passiva|colocacao pronominal|pontuacao|tipo textual|genero textual|acento grave)\b/]},
 {name:'Matemática',head:/^(?:matematica(?: financeira)?|aritmetica|algebra|geometria|calculo)\b/,signals:[/\b(?:equacao|inequacao|porcentagem|percentual|desconto|juros|fracao|proporcao|regra de tres|probabilidade|permutacao|combinacao|progressao aritmetica|progressao geometrica|polinomio|matriz|determinante|logaritmo|funcao quadratica|raiz quadrada|triangulo|retangulo|circunferencia|perimetro|hipotenusa|volume|media aritmetica)\b/,/\b(?:calcule|determinar|determine|valor de|quantos|resultado|medida)\b.{0,85}(?:\d|\bx\b|area|volume|raio|angulo)/,/\b(?:vendeu|custava|comprou|preco|reais|lucro|recebeu|capital|taxa de juros)\b.{0,100}(?:\d|%|r\$)/,/(?:\d+\s*[%×÷]|\b\d+\s*[+−=]\s*\d+|\b\d+\s*x\s*[+=−-]|\d+\s*\/\s*\d+)/]},
 {name:'Raciocínio Lógico',head:/^(?:raciocinio logico(?: matematico)?|logica proposicional|logica)\b/,signals:[/\b(?:proposicao|proposicoes|tautologia|contradicao|contingencia|valor logico|tabela verdade|conectivo logico|equivalencia logica|negacao logica|silogismo|argumento logico|diagrama logico|sequencia logica)\b/,/\b(?:negacao|equivalente|condicional|bicondicional)\b.{0,80}\b(?:proposicao|sentenca|afirmacao|premissa)\b/,/\b(?:sequencia|padrao)\b.{0,100}\b(?:proximo termo|qual numero|numeros|figuras)\b/]},
 {name:'Direito Constitucional',head:/^(?:direito constitucional|nocoes de direito constitucional|constituicao federal|direitos e garantias fundamentais|organizacao do estado)\b/,signals:[/\b(?:constituicao federal|constitucional|constituicao de 1988|art(?:igo)?\.?\s*5[º°o]?|art(?:igo)?\.?\s*6[º°o]?|art(?:igo)?\.?\s*37|habeas data|mandado de injuncao|direitos e garantias fundamentais|poder constituinte|controle de constitucionalidade|clausulas petreas|direitos politicos|nacionalidade brasileira)\b/,/\b(?:liberdade de expressao|acao popular|mandado de seguranca|inviolabilidade domiciliar|direito de reuniao|direito de associacao|soberania dos veredictos|presuncao de inocencia|direitos fundamentais|emenda constitucional)\b/]},
 {name:'Direito Administrativo',head:/^(?:direito administrativo|nocoes de direito administrativo|administracao publica|regime juridico administrativo)\b/,signals:[/\b(?:ato administrativo|atos administrativos|poder de policia|poder hierarquico|poder disciplinar|poder regulamentar|licitacao|licitacoes|contratos administrativos|agente publico|servidor publico|improbidade administrativa|responsabilidade civil do estado|autarquia|empresa publica|sociedade de economia mista|concurso publico|servico publico|administracao direta|administracao indireta|lei 14[. ]?133)\b/,/\b(?:revogacao|anulacao|convalidacao|discricionariedade|vinculacao)\b.{0,90}\b(?:ato|administracao|administrativo)\b/]},
 {name:'Direito Penal',head:/^(?:direito penal(?! militar)|nocoes de direito penal(?! militar)|codigo penal(?! militar))\b/,signals:[/\b(?:codigo penal|tipicidade|ilicitude|culpabilidade|dolo eventual|culpa consciente|crime consumado|tentativa|concurso de pessoas|concurso de crimes|dosimetria|legitima defesa|estado de necessidade|arrependimento posterior|prescricao penal|furto|roubo|estelionato|peculato|concussao|corrupcao passiva|homicidio)\b/,/\b(?:crime|pena|delito)\b.{0,90}\b(?:tipificado|elemento subjetivo|codigo penal|tentativa|consumacao|qualificadora)\b/]},
 {name:'Direito Processual Penal',head:/^(?:direito processual penal(?! militar)|processo penal(?! militar)|nocoes de direito processual penal|codigo de processo penal(?! militar))\b/,signals:[/\b(?:codigo de processo penal|inquerito policial|acao penal|prisao preventiva|prisao temporaria|audiencia de custodia|prova pericial|cadeia de custodia|busca e apreensao|competencia criminal|procedimento penal|recurso em sentido estrito|denuncia do ministerio publico)\b/,/\b(?:investigacao|delegado|autoridade policial)\b.{0,80}\b(?:inquerito|procedimento|indiciamento|depoimento)\b/]},
 {name:'Direito Penal Militar',head:/^(?:direito penal militar|codigo penal militar|nocoes de direito penal militar)\b/,signals:[/\b(?:codigo penal militar|crime militar|crimes militares|desercao|insubordinacao|motim|revolta|justica militar)\b/]},
 {name:'Direito Processual Penal Militar',head:/^(?:direito processual penal militar|processo penal militar|codigo de processo penal militar)\b/,signals:[/\b(?:codigo de processo penal militar|inquerito policial militar|auto de prisao em flagrante delito militar|conselho de justica militar|ipm)\b/]},
 {name:'Direitos Humanos',head:/^(?:direitos humanos|nocoes de direitos humanos|direito internacional dos direitos humanos)\b/,signals:[/\b(?:declaracao universal dos direitos humanos|pacto de san jose|convencao americana sobre direitos humanos|corte interamericana|comissao interamericana|sistema interamericano|pacto internacional sobre direitos|onu|direito internacional humanitario)\b/,/\b(?:direitos humanos|tratados internacionais)\b.{0,80}\b(?:convencao|declaracao|sistema internacional|protecao internacional)\b/]},
 {name:'Informática',head:/^(?:informatica|nocoes de informatica|tecnologia da informacao|conhecimentos de informatica)\b/,signals:[/\b(?:windows|linux|word|excel|powerpoint|libreoffice|planilha eletronica|hardware|software|raid|striping|mirroring|malware|phishing|ransomware|firewall|antivirus|backup|navegador|protocolo tcp|dns|ip(?:v[46])?|sistema operacional|arquivo digital|computacao em nuvem|tecla de atalho|http|https|internet|intranet|criptografia)\b/,/\b(?:celula|formula|funcao|atalho|arquivo|pasta|rede)\b.{0,65}\b(?:excel|windows|navegador|computador|planilha|software)\b/]},
 {name:'Legislação Específica',head:/^(?:legislacao especifica|legislacao especial|legislacao institucional|legislacao militar|estatuto dos militares|legislacao de transito)\b/,signals:[/\b(?:estatuto dos policiais militares|estatuto dos militares|lei maria da penha|estatuto da crianca e do adolescente|estatuto do desarmamento|lei de drogas|lei de abuso de autoridade|codigo de transito brasileiro|lei de execucao penal|lei de tortura|lei de crimes hediondos|lei de organizacao criminosa|estatuto do idoso|lei geral de protecao de dados)\b/]},
 {name:'História',head:/^(?:historia(?: do brasil| de pernambuco| geral)?|conhecimentos historicos)\b/,signals:[/\b(?:brasil colonia|revolucao francesa|revolucao industrial|imperio brasileiro|republica velha|era vargas|ditadura militar|renascimento|iluminismo|feudalismo|reforma protestante|revolucao pernambucana|confederacao do equador|ocupacao holandesa|invasoes holandesas|revolucao do porto|independencia do brasil)\b/,/\b(?:periodo colonial|processo historico|movimento historico|revolta|coroa portuguesa)\b.{0,80}\b(?:brasil|pernambuco|portugal|seculo)\b/]},
 {name:'Geografia',head:/^(?:geografia(?: do brasil| de pernambuco| geral)?|conhecimentos geograficos)\b/,signals:[/\b(?:bioma|clima|relevo|cartografia|latitude|longitude|fuso horario|bacia hidrografica|urbanizacao|migracao|demografia|globalizacao|caatinga|mata atlantica|cerrado|industrializacao|geopolitica|coordenadas geograficas)\b/,/\b(?:territorio|regiao|populacao)\b.{0,70}\b(?:densidade demografica|vegetacao|clima|relevo|hidrografia|economia regional)\b/]},
 {name:'Atualidades',head:/^(?:atualidades|conhecimentos gerais e atualidades)\b/,signals:[/\b(?:atualidades|conflito geopolitico contemporaneo|agenda 2030|objetivos de desenvolvimento sustentavel|copa do mundo|mudancas climaticas)\b/]},
 {name:'Ética no Serviço Público',head:/^(?:etica(?: no servico publico| profissional)?|etica e cidadania)\b/,signals:[/\b(?:etica profissional|codigo de etica|conflito de interesses|conduta etica|deveres eticos|etica no servico publico)\b/]},
 {name:'Administração',head:/^(?:administracao geral|administracao de recursos humanos|gestao publica|gestao de pessoas|administracao)\b/,signals:[/\b(?:planejamento estrategico|gestao de pessoas|lideranca|organograma|departamentalizacao|teoria administrativa|gestao por competencias|gestao de projetos|processos organizacionais|controle gerencial|administracao cientifica)\b/]},
 {name:'Contabilidade',head:/^(?:contabilidade(?: geral| publica)?|nocoes de contabilidade)\b/,signals:[/\b(?:balanco patrimonial|ativo circulante|passivo circulante|patrimonio liquido|demonstracao do resultado|lancamento contabil|debito e credito|regime de competencia|depreciacao|escrituracao contabil)\b/]},
 {name:'Física',head:/^(?:fisica|ciencias fisicas)\b/,signals:[/\b(?:velocidade media|aceleracao|forca resultante|lei de newton|energia cinetica|trabalho mecanico|calor especifico|lei de ohm|corrente eletrica|campo magnetico|reflexao|refracao|comprimento de onda|frequencia|movimento uniforme)\b/]},
 {name:'Química',head:/^(?:quimica|ciencias quimicas)\b/,signals:[/\b(?:ligacao covalente|ligacao ionica|tabela periodica|estequiometria|mol|massa molar|reacao quimica|equilibrio quimico|eletroquimica|acido|base|pH|hidrocarboneto|solucao aquosa)\b/]},
 {name:'Biologia',head:/^(?:biologia|ciencias biologicas)\b/,signals:[/\b(?:fotossintese|mitose|meiose|organelas|dna|rna|genetica|hereditariedade|ecossistema|selecao natural|evolucao biologica|membrana plasmatica|celula|sistema circulatorio|sistema digestorio)\b/]}
];
// Entries [topic, subtopic, distinctive patterns]. A taxonomy is shared by
// all PDFs, so equivalent subjects receive identical filter labels.
const TOPICS={
 'Língua Portuguesa':[
 ['Interpretação de textos','Compreensão e inferência',/interpretacao|compreensao|inferencia|ideia (?:central|principal)|de acordo com o texto|segundo o texto|intencao (?:do|da) autor/],
 ['Interpretação de textos','Coesão e coerência',/coesao|coerencia|referente|retomada|progressao textual/],
 ['Interpretação de textos','Gêneros e tipos textuais',/genero textual|tipo textual|narrativo|dissertativo|argumentativo|tipologia/],
 ['Morfologia','Classes de palavras',/classe (?:gramatical|de palavras)|substantivo|adjetivo|adverbio|artigo definido|pronome|conjuncao|preposicao|interjeicao/],
 ['Morfologia','Verbos',/tempo verbal|modo verbal|conjugacao|verbo|participio|gerundio|infinitivo/],
 ['Sintaxe','Concordância verbal e nominal',/concordancia/],
 ['Sintaxe','Regência verbal e nominal',/regencia/],
 ['Sintaxe','Crase',/crase|acento grave/],
 ['Sintaxe','Pontuação',/pontuacao|virgula|ponto e virgula|dois pontos/],
 ['Sintaxe','Termos da oração e períodos',/sujeito|predicado|objeto direto|objeto indireto|oracao subordinada|oracao coordenada|periodo (?:simples|composto)|analise sintatica/],
 ['Sintaxe','Colocação pronominal',/colocacao pronominal|proclise|enclise|mesoclise/],
 ['Ortografia','Acentuação gráfica',/acentuacao|acento grafico|oxitona|paroxitona|proparoxitona/],
 ['Ortografia','Grafia e hífen',/ortografia|grafia|hifen|acordo ortografico/],
 ['Semântica','Sinônimos, antônimos e sentidos',/sinonim|antonim|polissemia|ambiguidade|sentido (?:literal|figurado|da palavra)|significado da/],
 ['Estilística','Figuras de linguagem',/figura de linguagem|metafora|metonimia|hiperbole|ironia|eufemismo|antitese|personificacao/]],
 'Matemática':[
 ['Aritmética','Porcentagem',/porcentagem|percentual|desconto|aumento percentual|\d+\s*%/],
 ['Aritmética','Razão, proporção e regra de três',/razao|proporcao|regra de tres|proporcional/],
 ['Aritmética','Frações e números racionais',/fracao|fracoes|numero racional|\d+\s*\/\s*\d+/],
 ['Aritmética','Divisibilidade, MMC e MDC',/divisibilidade|multiplos|divisores|\bmmc\b|\bmdc\b/],
 ['Álgebra','Equações e sistemas',/equacao|inequacao|sistema de equacoes|\d+\s*x\s*[+=−-]/],
 ['Álgebra','Funções',/funcao (?:afim|quadratica|exponencial|logaritmica|linear)|f\(x\)|logaritmo/],
 ['Matemática financeira','Juros e capitalização',/juros|capitalizacao|montante|taxa de juros/],
 ['Geometria','Geometria plana',/triangulo|retangulo|circunferencia|perimetro|hipotenusa|pitagoras|area de um/],
 ['Geometria','Geometria espacial',/volume|prisma|cilindro|cone|esfera|paralelepipedo/],
 ['Estatística','Média, mediana e moda',/media aritmetica|mediana|\bmoda\b|desvio padrao|variancia/],
 ['Estatística','Gráficos e tabelas',/grafico|tabela|frequencia absoluta|frequencia relativa/],
 ['Probabilidade e combinatória','Probabilidade',/probabilidade|chance de|evento aleatorio|espaco amostral/],
 ['Probabilidade e combinatória','Análise combinatória',/permutacao|arranjo|combinacao|principio fundamental da contagem|quantas maneiras|quantas formas/],
 ['Sequências','PA e PG',/progressao aritmetica|progressao geometrica|\bpa\b|\bpg\b/],
 ['Aritmética','Operações básicas',/\d+\s*[+−×÷=]\s*\d+|quanto e|resultado (?:da|de) soma/]],
 'Raciocínio Lógico':[
 ['Lógica proposicional','Negação de proposições',/negacao|negue|negar/],['Lógica proposicional','Equivalências e conectivos',/equivalencia|conectivo|condicional|bicondicional|tabela verdade|tautologia|contradicao|proposicao/],
 ['Lógica de argumentação','Inferência e validade',/argumento|premissa|silogismo|conclusao/],['Lógica de conjuntos','Diagramas e conjuntos',/conjunto|diagrama de venn|intersecao|uniao de/],['Sequências lógicas','Padrões e sequências',/sequencia|padrao|proximo termo/]],
 'Direito Administrativo':[
 ['Princípios administrativos','Princípios e regime jurídico',/legalidade|impessoalidade|moralidade|publicidade|eficiencia|supremacia do interesse publico|indisponibilidade/],
 ['Atos administrativos','Elementos, atributos e extinção',/ato administrativo|revogacao|anulacao|convalidacao|atributo/],
 ['Poderes administrativos','Poderes e abuso de poder',/poder de policia|poder hierarquico|poder disciplinar|poder regulamentar|abuso de poder/],
 ['Organização administrativa','Administração direta e indireta',/autarquia|fundacao publica|empresa publica|sociedade de economia mista|administracao direta|administracao indireta/],
 ['Licitações e contratos','Lei de licitações e contratos',/licitacao|contrato administrativo|pregao|concorrencia|14[. ]?133/],
 ['Agentes públicos','Regime e responsabilidade',/agente publico|servidor|cargo publico|provimento|responsabilidade disciplinar/],
 ['Responsabilidade estatal','Responsabilidade civil do Estado',/responsabilidade civil do estado|risco administrativo|dano causado/],
 ['Improbidade administrativa','Atos de improbidade',/improbidade/]],
 'Direito Constitucional':[
 ['Direitos e garantias fundamentais','Remédios constitucionais',/remedio constitucional|habeas (?:corpus|data)|mandado de (?:injuncao|seguranca)|acao popular/],
 ['Direitos e garantias fundamentais','Liberdades individuais e coletivas',/liberdade de|direito de reuniao|direito de associacao|manifestacao do pensamento|sigilo da fonte|liberdade religiosa/],
 ['Direitos e garantias fundamentais','Igualdade, legalidade e dignidade',/igualdade|isonomia|legalidade|tratamento degradante|tortura/],
 ['Direitos e garantias fundamentais','Propriedade e direitos patrimoniais',/propriedade|desapropriacao|heranca|sucessao|direitos autorais|penhora/],
 ['Direitos e garantias fundamentais','Garantias processuais e penais',/devido processo|ampla defesa|contraditorio|juri|presuncao de inocencia|prisao|pena|inafiancavel|imprescritivel|crime|prova ilicita|extradicao/],
 ['Direitos e garantias fundamentais','Intimidade, domicílio e sigilo',/intimidade|vida privada|inviolabilidade|domicilio|sigilo|dados pessoais|honra|imagem/],
 ['Direitos e garantias fundamentais','Acesso à justiça e informação',/acesso a justica|direito de peticao|certidao|informacao|assistencia juridica|duracao razoavel/],
 ['Direitos e garantias fundamentais','Tratados e aplicabilidade',/tratad|convencao internacional|aplicacao imediata|equivalencia a emenda/],
 ['Direitos sociais','Direitos sociais e trabalhistas',/art(?:igo)?\.?\s*[67][º°o]?\b|direitos sociais|salario minimo|trabalhador urbano|licenca maternidade/],
 ['Organização do Estado','Federação, competências e entes',/federacao|municipios|competencia da uniao|competencia legislativa|intervencao federal/],
 ['Organização dos Poderes','Legislativo, Executivo e Judiciário',/poder legislativo|poder executivo|poder judiciario|processo legislativo|congresso nacional/],
 ['Controle de constitucionalidade','Controle difuso e concentrado',/controle de constitucionalidade|acao direta de inconstitucionalidade|\badi\b|\badpf\b/],
 ['Direitos políticos e nacionalidade','Cidadania, eleições e nacionalidade',/direitos politicos|nacionalidade|sufragio|inelegibilidade|alistamento eleitoral/],
 ['Administração Pública na Constituição','Artigo 37 e princípios',/art(?:igo)?\.?\s*37\b|principios da administracao publica/]],
 'Direito Penal':[
 ['Teoria do crime','Tipicidade, ilicitude e culpabilidade',/tipicidade|ilicitude|culpabilidade|dolo|culpa|legitima defesa|estado de necessidade|tentativa|consumacao/],
 ['Crimes contra a pessoa','Homicídio e lesão corporal',/homicidio|lesao corporal|infanticidio|aborto/],
 ['Crimes contra o patrimônio','Furto, roubo e estelionato',/furto|roubo|estelionato|receptacao|extorsao/],
 ['Crimes contra a Administração Pública','Crimes funcionais',/peculato|concussao|corrupcao passiva|prevaricacao|corrupcao ativa/],
 ['Teoria da pena','Penas, concurso e prescrição',/dosimetria|pena|concurso de crimes|prescricao/]],
 'Direito Processual Penal':[
 ['Investigação criminal','Inquérito policial',/inquerito|indiciamento|investigacao/],['Ação penal','Ação pública e privada',/acao penal|denuncia|queixa/],['Provas','Provas e cadeia de custódia',/prova|pericia|cadeia de custodia|busca e apreensao/],['Prisões e cautelares','Flagrante, preventiva e temporária',/prisao|cautelar|audiencia de custodia/],['Procedimentos e recursos','Competência e recursos',/competencia|procedimento|recurso/]],
 'Direitos Humanos':[
 ['Sistema internacional','Declaração Universal e ONU',/declaracao universal|onu/],['Sistema interamericano','Convenção Americana e Corte IDH',/pacto de san jose|convencao americana|corte interamericana|comissao interamericana|sistema interamericano/],['Tratados internacionais','Pactos e convenções',/tratado|convencao|pacto internacional/]],
 'Informática':[
 ['RAID','Arranjos de discos',/\braid\b|\bstriping\b|\bmirroring\b|paridade (?:dedicada|distribuida|dupla)/],
 ['Sistemas operacionais','Windows e Linux',/windows|linux|sistema operacional|explorador de arquivos/],
 ['Editor de textos','Word e Writer',/\bword\b|writer|editor de texto/],
 ['Planilhas eletrônicas','Excel e Calc',/excel|libreoffice calc|planilha|celula|\bproc[vx]\b/],
 ['Apresentações','PowerPoint e Impress',/powerpoint|impress|slide/],
 ['Redes e internet','Protocolos e navegação',/internet|intranet|navegador|http|dns|tcp|\bip\b|rede/],
 ['Segurança da informação','Ataques e proteção',/malware|phishing|ransomware|firewall|antivirus|criptografia|senha|ataque cibernetico/],
 ['Armazenamento e nuvem','Backup e arquivos',/backup|nuvem|armazenamento|arquivo/],
 ['Fundamentos de informática','Hardware e software',/hardware|software|memoria ram|processador|periferico/]],
 'Legislação Específica':[
 ['Legislação penal especial','Lei Maria da Penha',/maria da penha/],['Legislação penal especial','Lei de Drogas',/lei de drogas/],['Legislação penal especial','Abuso de autoridade',/abuso de autoridade/],['Legislação penal especial','Estatuto do Desarmamento',/desarmamento/],['Estatutos','ECA',/crianca e do adolescente|\beca\b/],['Estatutos','Estatuto dos militares',/estatuto dos militares|estatuto dos policiais militares/],['Legislação de trânsito','Código de Trânsito Brasileiro',/codigo de transito|\bctb\b/],['Proteção de dados','LGPD',/protecao de dados|\blgpd\b/]],
 'História':[
 ['História do Brasil','Brasil Colônia',/brasil colonia|periodo colonial|coroa portuguesa|invasoes holandesas|capitanias|escravidao|engenho|mercantilismo/],
 ['História do Brasil','Brasil Império',/imperio brasileiro|independencia do brasil|primeiro reinado|segundo reinado|regencia/],
 ['História do Brasil','República',/republica velha|era vargas|ditadura militar|republica brasileira/],
 ['História de Pernambuco','Movimentos e revoluções',/revolucao pernambucana|confederacao do equador|revolucao praieira|ocupacao holandesa|guerra dos mascates/],
 ['História Geral','Idade Moderna',/renascimento|reforma protestante|iluminismo|absolutismo/],
 ['História Geral','Revoluções e Idade Contemporânea',/revolucao francesa|revolucao industrial|guerra mundial/]],
 'Geografia':[
 ['Geografia Física','Clima, relevo e vegetação',/bioma|clima|relevo|vegetacao|caatinga|cerrado|mata atlantica/],
 ['Geografia Física','Hidrografia',/hidrografia|bacia hidrografica|rio/],
 ['Cartografia','Coordenadas e escalas',/cartografia|latitude|longitude|fuso horario|escala cartografica/],
 ['Geografia Humana','População e urbanização',/urbanizacao|migracao|demografia|densidade demografica|populacao/],
 ['Geografia Econômica','Industrialização e globalização',/industrializacao|globalizacao|economia regional/]],
 'Física':[['Mecânica','Cinemática e dinâmica',/velocidade|aceleracao|newton|forca|movimento/],['Mecânica','Energia e trabalho',/energia cinetica|energia potencial|trabalho mecanico/],['Ondulatória e óptica','Ondas e óptica',/reflexao|refracao|comprimento de onda|frequencia/],['Eletricidade','Circuitos elétricos',/corrente eletrica|lei de ohm|resistencia eletrica|tensao eletrica/],['Termologia','Calor e temperatura',/calor|temperatura/]],
 'Química':[['Química geral','Estrutura atômica e ligações',/tabela periodica|ligacao|atomo/],['Química geral','Estequiometria',/estequiometria|massa molar|\bmol\b/],['Físico-química','Equilíbrio e soluções',/equilibrio|solucao|ph|acido|base/],['Química orgânica','Funções orgânicas',/hidrocarboneto|alcool|cetona|aldeido/]],
 'Biologia':[['Citologia','Células e divisão celular',/celula|organelas|mitose|meiose|membrana/],['Genética','DNA e hereditariedade',/dna|rna|genetica|hereditariedade/],['Ecologia','Ecossistemas e relações',/ecossistema|cadeia alimentar|ecologia/],['Evolução','Seleção natural',/selecao natural|evolucao/],['Fisiologia','Sistemas do corpo',/sistema circulatorio|sistema digestorio|respiratorio/],['Botânica','Fotossíntese',/fotossintese/]]
};
// Artigo 5º: agrupamentos didáticos por referência identificada no gabarito.
const ARTICLE5_GROUPS=[
 ['Remédios constitucionais','LXVIII LXIX LXX LXXI LXXII LXXIII'],
 ['Liberdades individuais e coletivas','IV VI VII VIII IX XIII XIV XV XVI XVII XVIII XIX XX XXI'],
 ['Igualdade, legalidade e dignidade','I II III XLI XLII XLIII XLIV'],
 ['Propriedade e direitos patrimoniais','XXII XXIII XXIV XXV XXVI XXVII XXVIII XXIX XXX XXXI'],
 ['Intimidade, domicílio e sigilo','V X XI XII LXXIX'],
 ['Acesso à justiça e informação','XXXII XXXIII XXXIV XXXV LXXIV LXXVI LXXVII LXXVIII'],
 ['Garantias processuais e penais','XXXVI XXXVII XXXVIII XXXIX XL XLV XLVI XLVII XLVIII XLIX L LI LII LIII LIV LV LVI LVII LVIII LIX LX LXI LXII LXIII LXIV LXV LXVI LXVII LXXV']
];
const ARTICLE5_SUB=new Map(ARTICLE5_GROUPS.flatMap(([name,refs])=>refs.split(' ').map(r=>[r,name])));
function isArticle5(text){return /\b(?:art(?:igo)?\s*\.?\s*5(?:[º°o])?|direitos e deveres individuais e coletivos)\b/.test(cleanClass(text)+' ')||/\bart(?:igo)?\.?\s*5[º°]/.test(cleanClass(text))}
function subjectCanonical(s){let t=cleanClass(s);return SUBJECTS.slice().sort((a,b)=>b.name.length-a.name.length).find(x=>x.head.test(t))?.name||''}
function detectSection(s){
 let t=cleanClass(s).replace(/^\s*\d{1,2}\s*[.):-]\s*/,'');
 if(t.length>125||/[?!]/.test(t)||/^\d{3,}/.test(t))return null;
 const syllabus=typeof pmpeHeading==='function'?pmpeHeading(t):null;if(syllabus)return {...syllabus,label:s};
 if(/^(?:matematica\s*(?:e|\/)\s*raciocinio logico|raciocinio logico\s*(?:e|\/)\s*matematica)\b/.test(t))return {allowed:['Matemática','Raciocínio Lógico'],label:s};
 if(/^direitos humanos e legislacao (?:extravagante|especial|especifica)$/.test(t))return {allowed:['Direitos Humanos','Legislação Específica'],label:s};
 let subject=subjectCanonical(t);
 if(!subject&&/^(?:art(?:igo)?\.?\s*5[º°o]?|direitos e deveres individuais e coletivos)\s*(?:[-:]\s*(?:direitos (?:e garantias fundamentais|e deveres individuais e coletivos)|questoes|exercicios))?\s*$/.test(t))subject='Direito Constitucional';
 if(!subject)return null;
 // A heading has a short name and an optional divider/range or known qualifier;
 // full prose beginning with a discipline is not considered a section.
 let suffix=t.replace(SUBJECTS.find(x=>x.name===subject).head,'').trim();
 if(suffix&& !/^(?:[/():-]|bloco\b|questoes?\b|itens?\b|art(?:igo)?\.?\s*\d|\d{1,3}\s*(?:a|[-–])\s*\d|do brasil\b|de pernambuco\b|geral\b|basica\b|aplicada\b|e\s+interpretacao\b)/.test(suffix) && !(subject==='Direito Constitucional'&&isArticle5(t)&&suffix.length<85))return null;
 let section={subject,label:s};
 if(subject==='Direito Constitucional'&&isArticle5(t)){section.topic='Direitos e garantias fundamentais';section.article5=true;}
 if(subject==='História'&&/pernambuco/.test(t))section.topic='História de Pernambuco';
 return section;
}
function annotateSections(lines){
 let context=null;
 return lines.map((l,i)=>{
   let section=detectSection(l.text);
   // Do not remove content only because it resembles a discipline name.
   // A section title should be near the top or precede the next question.
   let next=lines.slice(i+1,i+5).filter(x=>x.page===l.page),beforeOptions=next.find(x=>recognizeStart(x.text)||bareNum.test(x.text)||altStart.test(x.text));
   let top=Number.isFinite(l.y)&&Number.isFinite(l.height)&&l.y>=l.height*.89;
   let headingSlot=top||!!(beforeOptions&&(recognizeStart(beforeOptions.text)||bareNum.test(beforeOptions.text)))||i===0;
   if(section&&headingSlot){context=section;return {...l,sectionHeading:true,sectionContext:context}}
   if(/^(?:conhecimentos especificos|conhecimentos gerais|conhecimentos basicos|conhecimentos complementares)\s*(?:[-:/].*)?$/i.test(cleanClass(l.text)))context=null;
   return {...l,sectionContext:context}
 })
}
// Explicit, narrow study-book titles. A real cover/section title outranks
// individual distractors, even in numerical computing questions.
const COMPUTING_WORKBOOK_TOPICS=[
 ['Internet e intranet',/^internet(?: e)? intranet$/],
 ['Navegação, serviços e nuvem',/^navegacao(?:,? servicos)?(?: e)? nuvem$/],
 ['Segurança da informação',/^seguranca da informacao$/],
 ['Armazenamento e backup',/^armazenamento(?: e)? backup$/],
 ['Arquivos, hardware e periféricos',/^arquivos(?:,)? hardware(?: e)? perifericos$/],
 ['Windows 11 e Prompt de Comando',/^windows 11(?: e)? prompt de comando$/],
 ['Office 2019 e LibreOffice 7',/^office(?: 2019)?(?: e)? libreoffice(?: 7)?$/],
 ['RAID',/^raid$/]
];
function computingWorkbookTopic(text){
 const label=cleanClass(text).replace(/^\d{1,2}\s*[.):]?\s*/,'').replace(/\s+\d+\s+questoes?$/,'');
 return COMPUTING_WORKBOOK_TOPICS.find(([,re])=>re.test(label))?.[0]||'';
}
// Titles are exact and independently matched; the cover is preferred to
// filenames, distractors or a law mentioned only in a single question.
const LEGAL_WORKBOOK_TOPICS=[
 ['Lei de Drogas',/^(?:lei de drogas|lei (?:n[ºo.]? )?11\.?343(?:\/2006)?)$/],
 ['Estatuto do Desarmamento',/^(?:estatuto do desarmamento|lei (?:n[ºo.]? )?10\.?826(?:\/2003)?)$/],
 ['Lei Maria da Penha',/^(?:lei (?:da )?maria da penha|lei (?:n[ºo.]? )?11\.?340(?:\/2006)?)$/],
 ['Lei de Tortura',/^(?:lei (?:de|da) tortura|lei (?:n[ºo.]? )?9\.?455(?:\/1997)?)$/],
 ['Estatuto da Criança e do Adolescente',/^(?:estatuto da crianca e do adolescente(?: \(eca\))?|eca|lei (?:n[ºo.]? )?8\.?069(?:\/1990)?)$/],
 ['Crimes hediondos',/^(?:(?:lei de )?crimes hediondos|lei (?:n[ºo.]? )?8\.?072(?:\/1990)?)$/],
 ['Abuso de autoridade',/^(?:(?:lei de )?abuso de autoridade|lei (?:n[ºo.]? )?13\.?869(?:\/2019)?)$/]
];
function legalWorkbookTopic(text){
 const label=cleanClass(text).replace(/^\d{1,2}\s*[.):]?\s+/,'').replace(/\s+\d+\s+questoes?(?:\s+comentadas?)?$/,'').trim();
 return LEGAL_WORKBOOK_TOPICS.find(([,re])=>re.test(label))?.[0]||'';
}
function workbookSubjectHint(lines,filename=''){
 const title=text=>{const c=computingWorkbookTopic(text);if(c)return {subject:'Informática',topic:c};const l=legalWorkbookTopic(text);return l?{subject:'Legislação Específica',topic:l}:null};
 const cover=lines.filter(l=>l.page===1&&l.text.length<=100);
 const matches=cover.map(l=>({l,match:title(l.text)})).filter(x=>x.match);
 const distinct=new Set(matches.map(x=>x.match.subject+'|'+x.match.topic));
 if(distinct.size>1)return null; // A multi-topic index is not a single-subject cover.
 const explicit=matches[0],fromFile=title(String(filename).split(/[\\/]/).at(-1).replace(/\.pdf$/i,''));
 const hint=explicit?.match||fromFile;
 if(!hint)return null;
 return {...hint,label:explicit?.l.text||filename,fromFile:!explicit,workbookTitle:true};
}
function fileSection(filename){
 const computing=workbookSubjectHint([],filename);if(computing)return computing;
 let t=cleanClass(String(filename||'').replace(/\.pdf$/i,'').replace(/[.-]/g,' '));
 const syllabus=typeof pmpeHeading==='function'?pmpeHeading(t):null;if(syllabus)return {...syllabus,label:filename,fromFile:true};
 if(isArticle5(t)&&(/\bcf\b|constituic|constitucional|direitos/.test(t)||/^artigo 5\b/.test(t)))return {subject:'Direito Constitucional',topic:'Direitos e garantias fundamentais',article5:true,label:filename,fromFile:true};
 // Recognize a discipline anywhere in a filename only when there is a label
 // or a standalone discipline name (not arbitrary text inside a question).
 let candidates=SUBJECTS.filter(x=>new RegExp(x.head.source.replace(/^\^/,'(?:^|\\b)'),x.head.flags).test(t));if(candidates.length===1)return {subject:candidates[0].name,label:filename,fromFile:true};
 return null;
}
const BOARD_NAMES=[['Instituto AOCP',/\b(?:instituto\s+)?aocp\b/i],['Cebraspe',/\b(?:cebraspe|cespe)\b/i],['FGV',/\b(?:fgv|fundacao getulio vargas)\b/i],['FCC',/\b(?:fcc|fundacao carlos chagas)\b/i],['Vunesp',/\bvunesp\b/i],['IBFC',/\bibfc\b/i],['Instituto Consulplan',/\bconsulplan\b/i],['IDECAN',/\bidecan\b/i],['Quadrix',/\bquadrix\b/i],['IADES',/\biades\b/i],['Fundatec',/\bfundatec\b/i]];
function boardFrom(text){let t=cleanClass(text);let b=BOARD_NAMES.filter(([,re])=>re.test(t));return b.length===1?b[0][0]:''}
function inferDocumentInfo(lines,filename=''){
 const out={};let t=cleanClass(filename.replace(/\.pdf$/i,'').replace(/[.-]/g,' '));
 let p1=lines.filter(l=>l.page===1).slice(0,18).map(l=>l.text.trim());
 for(let s of p1){
   if(s.length>175||/^(?:questao|\d{3})\b/i.test(cleanClass(s)))continue;
   let m=s.match(/^\s*(Banca(?:\s+organizadora)?|Ano(?:\s+da\s+prova)?|[ÓO]rg[ãa]o|Cargo(?:\s+pretendido)?)\s*[:–-]\s*(.+?)\s*$/i);
   if(m){let label=cleanClass(m[1]),v=m[2].trim();
     if(label.startsWith('banca'))out.board=boardFrom(v)||v;
     if(label.startsWith('ano')&&/^(?:19|20)\d{2}$/.test(v))out.year=v;
     if(label==='orgao')out.institution=v;
     if(label.startsWith('cargo'))out.position=v;
   }
   if(!out.board&&s.length<48&&boardFrom(s)&&/^(?:instituto\s+)?(?:aocp|cebraspe|cespe|fgv|fcc|vunesp|ibfc|consulplan|idecan|quadrix|iades|fundatec)\s*$/i.test(cleanClass(s)))out.board=boardFrom(s);
 }
 if(!out.board&&boardFrom(t))out.board=boardFrom(t);
 const yearMatches=[...new Set((t.match(/\b(?:19|20)\d{2}\b/g)||[]))];
 if(!out.year&&yearMatches.length===1&&/\b(?:prova|concurso|edital|simulado|pmpe|pm pe)\b/.test(t)&&!isArticle5(t))out.year=yearMatches[0];
 if(!out.institution&&/\bpm\s*pe\b/.test(t))out.institution='PM PE';
 if(!out.position&&/\b(?:cargo\s+)?soldado\b/.test(t)&&/\b(?:prova|concurso|pm\s*pe)\b/.test(t))out.position='Soldado';
 return out;
}
function rankSubjects(q,allowed){
 const stem=cleanClass(q.statement),explain=cleanClass(q.explanation),other=cleanClass(q.answer&&q.answer!=='X'?(q.alternatives||[]).find(a=>a.label===q.answer)?.content:'');
 return SUBJECTS.filter(x=>!allowed||allowed.includes(x.name)).map(x=>{
   let strong=x.signals.filter(re=>re.test(stem)).length,secondary=x.signals.filter(re=>re.test(other)).length,comments=x.signals.filter(re=>re.test(explain)).length;
   return {name:x.name,score:strong*5+secondary*2+comments*4,strong};
 }).sort((a,b)=>b.score-a.score||b.strong-a.strong);
}
function topicGuess(subject,q,context){
 let stem=cleanClass(q.statement),alt=cleanClass(q.answer&&q.answer!=='X'?(q.alternatives||[]).find(a=>a.label===q.answer)?.content:''),exp=cleanClass(q.explanation);
 const article5=subject==='Direito Constitucional'&&(context?.article5||isArticle5(stem)||isArticle5(q.topic));
 if(article5){
   let ref=String(q.explanation||'').match(/fundamento indicado no gabarito do PDF:\s*(.*)/i)?.[1]||'';
   let refUpper=ref.toUpperCase().split(/\s*•\s*/)[0];let groups=new Map();
   for(let m of refUpper.matchAll(/\b[IVXLCDM]{1,7}\b/g)){let g=ARTICLE5_SUB.get(m[0]);if(g)groups.set(g,(groups.get(g)||0)+1)}
   let best=[...groups].sort((a,b)=>b[1]-a[1]);
   if(best.length)return {topic:'Direitos e garantias fundamentais',subtopic:best[0][0],source:'Fundamento do gabarito'};
   if(/§|caput/i.test(ref))return {topic:'Direitos e garantias fundamentais',subtopic:'Tratados e aplicabilidade',source:'Fundamento do gabarito'};
 }
 let rows=(TOPICS[subject]||[]).map(([topic,subtopic,re])=>({topic,subtopic,score:(re.test(stem)?6:0)+(re.test(exp)?3:0)+(re.test(alt)?2:0)})).filter(r=>r.score>=5).sort((a,b)=>b.score-a.score);
 // Respect a clear PDF topic. A term in a distractor shouldn't drag the
 // classification into an unrelated branch.
 if(context?.topic)rows=rows.filter(x=>x.topic===context.topic);
 if(article5)rows=rows.filter(x=>x.topic==='Direitos e garantias fundamentais');
 if(rows.length)return {...rows[0],source:'Conteúdo da questão'};
 if(context?.topic)return {topic:context.topic,subtopic:'',source:'Cabeçalho do PDF'};
 if(article5)return {topic:'Direitos e garantias fundamentais',subtopic:'',source:'Referência ao artigo 5º'};
 return {};
}
function classifyQuestion(q,section=null,docInfo={},fileHint=null){
 const out={};const sources={};let confidence='review';
 // Preserve user-entered tags and per-question source metadata.
 for(let k of ['board','year','institution','position'])if(!String(q[k]||'').trim()&&docInfo[k])out[k]=docInfo[k];
 let existing=String(q.subject||'').trim(),subject=subjectCanonical(existing)||existing;
 let ctx=section||fileHint;
 const enhanced=typeof analysisCandidate==='function'?analysisCandidate({...q,sourceSection:section||q.sourceSection}):null;
 if(existing&&ctx?.subject&&subject!==ctx.subject)ctx=null;
 if(!subject){
   if(section?.subject){subject=section.subject;sources.subject='Cabeçalho do PDF';confidence='heading';}
   else if(enhanced?.confidence==='alta'&&!fileHint?.workbookTitle&&(!section?.allowed||section.allowed.includes(enhanced.subject))&&!(fileHint?.article5)){subject=enhanced.subject;sources.subject=enhanced.reason;confidence='review';}
   else if(fileHint?.subject&&!section?.allowed){subject=fileHint.subject;sources.subject='Nome do PDF';confidence='review';}
   else {let ranked=rankSubjects(q,section?.allowed),a=ranked[0],b=ranked[1];
    if(a&&(a.score>=5&&a.strong>=1||a.score>=6)&&a.score-(b?.score||0)>=2){subject=a.name;sources.subject='Conteúdo da questão';confidence='review';}
   }
   if(subject&&!(Array.isArray(q.classificationLocks)?q.classificationLocks:[]).includes('subject'))out.subject=subject;
 }
 if(subject){
   if(ctx?.subject&&ctx.subject!==subject)ctx=null;
   let guess=topicGuess(subject,q,ctx);
   if(enhanced?.subject===subject&&enhanced.confidence==='alta'&&!ctx?.article5&&!isArticle5(q.statement)&&(!ctx?.topic||ctx.topic===enhanced.topic||subject==='História'&&cleanClass(ctx.topic)==='historia de pernambuco')&&enhanced.topic){guess={topic:enhanced.topic,subtopic:enhanced.confidentSub?enhanced.subtopic:guess.topic===enhanced.topic?guess.subtopic:'',source:enhanced.reason};}
   if(!(Array.isArray(q.classificationLocks)?q.classificationLocks:[]).includes('topic')&&!String(q.topic||'').trim()&&guess.topic){out.topic=guess.topic;sources.topic=guess.source;}
   let effectiveTopic=String(q.topic||out.topic||'').trim();
   let compatible=!effectiveTopic||cleanClass(effectiveTopic)===cleanClass(guess.topic)||subject==='Direito Constitucional'&&(isArticle5(effectiveTopic)||/direitos (?:e garantias )?fundamentais/.test(cleanClass(effectiveTopic)))&&guess.topic==='Direitos e garantias fundamentais';
   if(!(Array.isArray(q.classificationLocks)?q.classificationLocks:[]).includes('subtopic')&&!String(q.subtopic||'').trim()&&guess.subtopic&&compatible){out.subtopic=guess.subtopic;sources.subtopic=guess.source;}
 }
 if(Object.keys(sources).length)out.classification={sources,confidence,needsReview:confidence!=='heading'||sources.topic==='Conteúdo da questão'||!out.subtopic&&!q.subtopic};
 return out;
}
function assignClassification(q,section,docInfo,fileHint){Object.assign(q,classifyQuestion(q,section,docInfo,fileHint));return q}
function classificationCounts(qs){
 let map=new Map();for(let q of qs){let name=q.subject||'Sem disciplina';let o=map.get(name)||{name,count:0,topics:new Set(),subs:new Set()};o.count++;if(q.topic)o.topics.add(q.topic);if(q.subtopic)o.subs.add(q.subtopic);map.set(name,o)}
 return [...map.values()].sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name,'pt-BR'))
}
// Existing imported questions: prepare a preview, then fill only blank fields.
// Re-read the saved local PDF when available for its section headings and
// original metadata; never change question text, alternatives or answers.
let pendingClassification=null,classificationRun=0;
function missingClass(q){return CLASS_FIELDS.some(k=>!String(q[k]||'').trim())}
function mergeClassificationSuggestion(q,patch){
 let changed=false;
 for(let k of CLASS_FIELDS){if(!(Array.isArray(q.classificationLocks)?q.classificationLocks:[]).includes(k)&&!String(q[k]||'').trim()&&String(patch[k]||'').trim()){q[k]=patch[k];changed=true}}
 if(changed&&patch.classification)q.classification={...(q.classification||{}),...patch.classification,sources:{...(q.classification?.sources||{}),...(patch.classification.sources||{})}};
 return changed;
}
function findSourceQuestion(q,parsed){
 let possible=(parsed?.questions||[]).filter(x=>x.number===q.number&&x.page===q.page);
 if(possible.length===1)return possible[0];
 let exact=possible.filter(x=>cleanClass(x.statement)===cleanClass(q.statement));return exact.length===1?exact[0]:null;
}
async function prepareExistingClassification(){
 let run=++classificationRun;pendingClassification=null;
 let targets=S.questions.filter(missingClass).map(q=>structuredClone(q));
 if(!targets.length)return toast('Todos os campos de classificação deste banco já estão preenchidos.');
 modal('Classificar questões existentes','<div class="stack" id="classify-progress"><div class="row"><div class="spinner"></div><strong>Lendo questões e PDFs locais…</strong></div><p class="muted">A análise apenas sugere valores para campos vazios. O texto e o histórico serão preservados.</p><div class="progress"><span id="classify-bar" style="width:0%"></span></div><small id="classify-status">Preparando '+targets.length+' questões.</small></div>');
 let docs=new Map(),proposals=[],done=0;
 for(let q of targets){
   if(run!==classificationRun||!$('#classify-progress'))return;
   let documentInfo={},hint=null,section=q.sourceSection||null,source=null;
   if(q.documentId){
     let d=docBy(q.documentId);
     if(!docs.has(q.documentId)){
       let result=null,pdf=null;
       try{let blob=await getPdf(q.documentId);if(blob){pdf=await loadPDF(blob);let extract=await extractPDF(pdf);result=parseQuestions(extract.lines,{},d?.name||'')}}
       catch(e){console.warn('Classificação: PDF não disponível para análise.',e)}
       finally{if(pdf)await pdf.destroy().catch(()=>{})}
       docs.set(q.documentId,result);
     }
     let parsed=docs.get(q.documentId);source=findSourceQuestion(q,parsed);
     section=source?.sourceSection||section;
     documentInfo={...(d?.metadata||{}),...(parsed?.docInfo||{})};
     hint=parsed?.fileHint||d?.metadata?.fileHint||fileSection(d?.name||'');
     if(source)for(let k of ['board','year','institution','position'])if(source[k])documentInfo[k]=source[k];
   }
   let patch=classifyQuestion({...q,explanation:q.explanation||source?.explanation||''},section,documentInfo,hint);
   // Only report suggestions that can actually be applied.
   if(CLASS_FIELDS.some(k=>patch[k]&&!String(q[k]||'').trim()))proposals.push({id:q.id,patch});
   done++;if(done%5===0||done===targets.length){let bar=$('#classify-bar'),st=$('#classify-status');if(bar)bar.style.width=pct(done,targets.length)+'%';if(st)st.textContent=done+' de '+targets.length+' questões analisadas';await new Promise(r=>setTimeout(r,0))}
 }
 if(run!==classificationRun||!$('#classify-progress'))return;
 pendingClassification=proposals;
 let mapped=proposals.map(x=>({...qBy(x.id),...x.patch}));
 modal('Sugestões de classificação','<div class="stack"><p><strong>'+proposals.length+'</strong> de '+targets.length+' questões com novos dados sugeridos.</p><p class="muted">Apenas campos vazios serão preenchidos. Revise as sugestões; a classificação por conteúdo não é infalível.</p>'+classificationSummary(mapped,true)+(proposals.length?'<div class="row wrap-row">'+btn('Aplicar sugestões','apply-classification','check','primary')+btn('Cancelar','close-modal','','ghost')+'</div>':btn('Fechar','close-modal','','primary'))+'</div>',true);
}
async function applyExistingClassification(){
 let proposals=pendingClassification;if(!proposals?.length)return;
 pendingClassification=null;let before=[],count=0;
 for(let x of proposals){let q=qBy(x.id);if(q){let old={...q};if(mergeClassificationSuggestion(q,x.patch)){before.push({id:q.id,old});count++}}}
 let ok=await save();
 if(!ok){for(let x of before){let i=S.questions.findIndex(q=>q.id===x.id);if(i>=0)S.questions[i]=x.old}closeModal();render();return toast('Não foi possível preservar a classificação no banco local.')}
 closeModal();render();toast(count+' questões receberam novos dados. Os campos existentes foram mantidos.');
}

/* PMPE Soldado — Edital 001/2026, Anexo de conteúdos. Tópicos resumidos.
 * Maria da Penha consta duas vezes; uma única meta evita contagem duplicada.
 * As questões de treino são autorais, não provas oficiais. */
const PMPE_EDITAL='https://www.agrobase.com.br/concursos/wp-content/uploads/sites/4/2026/12/PMPE-Edital.pdf';
const PMPE_GROUPS=[
 ['Língua Portuguesa','Língua Portuguesa',[
 ['pt01','Interpretação de textos',/interpretacao|compreensao|inferencia|ideia central/],
 ['pt02','Tipos e gêneros textuais',/generos? (?:e tipos? )?textua|tipologia|tipo textual/],
 ['pt03','Figuras de linguagem',/figuras? de linguagem|metafora|metonimia|hiperbole|eufemismo/],
 ['pt04','Relações semânticas entre orações',/relacoes semanticas|concessao|causalidade|oposicao|conclusao|alternancia|conectivos textuais/],
 ['pt05','Ortografia oficial',/ortografia|grafia e hifen|acordo ortografico/],
 ['pt06','Acentuação gráfica',/acentuacao|oxitona|paroxitona|proparoxitona/],
 ['pt07','Classes de palavras',/classes? (?:de palavras|gramatica)|morfologia|verbos?$/],
 ['pt08','Crase',/crase|acento grave/],
 ['pt09','Sintaxe da oração e do período',/termos da oracao|periodos?|sintaxe da oracao|analise sintatica/],
 ['pt10','Funções de que e se',/funcoes? (?:de|do) (?:que|se)|particula se/],
 ['pt11','Coesão textual',/coesao|retomada|referente/],
 ['pt12','Pontuação',/pontuacao|virgula/],
 ['pt13','Concordância',/concordancia/],
 ['pt14','Regência',/regencia/],
 ['pt15','Colocação pronominal',/colocacao pronominal|proclise|enclise|mesoclise/],
 ['pt16','Formação de palavras',/formacao de palavras|derivacao|composicao de palavras/],
 ['pt17','Significação das palavras',/significacao|sinonim|antonim|polissemia|sentidos?|semantica/],
 ['pt18','Variação linguística',/variacao linguistica|registro linguistico|sociolinguistica/]
 ]],
 ['História de Pernambuco','História',[
 ['hi01','Colonização e capitanias',/colonizacao|capitanias|duarte coelho/],
 ['hi02','Economia açucareira',/acucareir|engenhos?|economia do acucar/],
 ['hi03','Formação de Olinda e Recife',/formacao de olinda|formacao urbana|olinda e recife/],
 ['hi04','Domínio neerlandês e Nassau',/holandes|neerland|nassau/],
 ['hi05','Resistência e emancipação',/resistencia|emancipa|quilomb|insurreicao|mascates|revolucao pernambucana|confederacao do equador|cabanos|praieira/],
 ['hi06','Pernambuco republicano',/republican|republica/],
 ['hi07','Cultura popular pernambucana',/cultura popular|frevo|maracatu|festas populares|culinaria/],
 ['hi08','Aspectos afro-brasileiros',/afro.brasileir|afro.pernambucan/]
 ]],
 ['Raciocínio Lógico','Raciocínio Lógico',[
 ['rl01','Estruturas lógicas',/estruturas logicas|logica proposicional|negacao|conectivo|quantificador|falacia|tabela verdade/],
 ['rl02','Argumentação e inferência',/argumentacao|inferencia|deducao|silogismo|validade|implicacao logica|equivalencia logica/],
 ['rl03','Diagramas lógicos',/diagramas?|logica de conjuntos|intersecao|uniao de conjuntos/],
 ['rl04','Contagem e probabilidade',/contagem|combinatoria|probabilidade|permutacao|arranjo|combinacao/]
 ]],
 ['Informática','Informática',[
 ['in01','Internet e intranet',/^internet e intranet$|conceitos? de internet|intranet/],
 ['in02','Navegação, serviços e nuvem',/navegacao|navegadores?|servicos de internet|computacao em nuvem|redes e internet/],
 ['in03','Segurança da informação',/seguranca da informacao|malware|ataques e protecao|phishing|criptografia|autenticacao/],
 ['in04','Armazenamento e backup',/backup|armazenamento|restauracao de dados|\braid\b/],
 ['in05','Arquivos, hardware e periféricos',/hardware|perifericos?|fundamentos de informatica|gerenciamento de arquivos|organizacao de arquivos/],
 ['in06','Windows 11',/windows|sistemas operacionais/],
 ['in07','Office 2019 e LibreOffice 7',/office|word|writer|editor de textos|excel|calc|planilhas|powerpoint|impress|apresentacoes/]
 ]],
 ['Direito Constitucional','Direito Constitucional',[
 ['dc01','Princípios fundamentais',/principios fundamentais|fundamentos da republica|objetivos fundamentais/],
 ['dc02','Direitos e garantias fundamentais',/direitos (?:e garantias )?fundamentais|artigo 5|direitos sociais|direitos politicos|nacionalidade|remedios constitucionais/],
 ['dc03','Organização do Estado e administração pública',/organizacao do estado|administracao publica|federacao|competencias e entes|artigo 37|servidores publicos/],
 ['dc04','Organização dos Poderes',/organizacao dos poderes|legislativo|executivo|judiciario|funcoes essenciais/],
 ['dc05','Defesa do Estado e instituições democráticas',/defesa do estado|instituicoes democraticas|estado de defesa|estado de sitio|seguranca publica/],
 ['dc06','Jurisprudência constitucional',/jurisprudencia constitucional|sumulas constitucionais/]
 ]],
 ['Direitos Humanos e Legislação Extravagante','Direitos Humanos',[
 ['dh01','Teoria geral dos direitos humanos',/teoria geral|fundamentos dos direitos humanos|caracteristicas dos direitos humanos/],
 ['dh02','Evolução e gerações de direitos humanos',/geracoes|dimensoes|evolucao historica/],
 ['dh03','Tratados de direitos humanos no Brasil',/tratados internacionais|hierarquia dos tratados|incorporacao dos tratados/],
 ['dh04','Declaração Universal dos Direitos Humanos',/declaracao universal|\bdudh\b/],
 ['dh05','Convenção Americana de Direitos Humanos',/convencao americana|pacto de san jose|sistema interamericano|corte idh/],
 ['dh06','Estatuto da Criança e do Adolescente',/estatuto da crianca|\beca\b|8[. ]?069/,'Legislação Específica'],
 ['dh07','Abuso de autoridade',/abuso de autoridade|13[. ]?869/,'Legislação Específica'],
 ['dh08','Lei de Tortura',/lei de tortura|9[. ]?455/,'Legislação Específica'],
 ['dh09','Lei Maria da Penha',/maria da penha|11[. ]?340/,'Legislação Específica'],
 ['dh10','Crimes de preconceito racial',/preconceito racial|racismo|7[. ]?716/,'Legislação Específica'],
 ['dh11','Crimes ambientais',/crimes ambientais|9[. ]?605/,'Legislação Específica'],
 ['dh12','Crimes hediondos',/hediondos|8[. ]?072/,'Legislação Específica'],
 ['dh13','Lei de Drogas',/lei de drogas|11[. ]?343/,'Legislação Específica'],
 ['dh14','Estatuto dos Policiais Militares de PE',/estatuto dos policiais militares|estatuto dos militares|6[. ]?783/,'Legislação Específica'],
 ['dh15','Estatuto da Pessoa Idosa',/estatuto (?:da pessoa idosa|do idoso)|10[. ]?741/,'Legislação Específica'],
 ['dh16','Estatuto da Juventude',/estatuto da juventude|12[. ]?852/,'Legislação Específica'],
 ['dh18','Jurisprudência de direitos humanos e legislação',/jurisprudencia de direitos humanos|sumulas de direitos humanos/]
 ]]
];
const PMPE_TOPICS=PMPE_GROUPS.flatMap(([group,subject,rows])=>rows.map(([id,title,pattern,override])=>({id,title,group,subject:override||subject,pattern})));
// Anexo II, Soldado QPMG (29/09/2026): recorte temático, não um intervalo oficial.
// Partidos, intervenção e regiões não são explicitados; manter como consulta.
// 144-A e 144-B foram acrescentados em 03/12/2026, após a abertura.
function pmpeCfArticle(article){
 const a=String(article||'').trim().toUpperCase(),n=parseInt(a,10);
 return /^\d+(?:-[A-Z]+)?$/.test(a)&&n>=1&&n<=144&&!([17,34,35,36,43].includes(n))&&a!=='144-A'&&a!=='144-B';
}
function pmpeCfArticleTopic(article){
 if(!pmpeCfArticle(article))return '';
 const n=parseInt(article,10);return n<=4?'dc01':n<=16?'dc02':n<=42?'dc03':n<=135?'dc04':'dc05';
}
function cfReferenceArticles(value){
 const refs=new Set(),number=String.raw`(\d{1,3})(?!\d)[º°]?(?:\s*[-–]\s*([a-z]{1,3})(?![\p{L}]))?`;
 const prefix=String.raw`\b(?:arts?\.?|artigos?)\s*`;
 // Capture explicit references, ranges and plural lists, not paragraph/ordinal numbers.
 const re=new RegExp(prefix+number,'giu'),text=String(value||'');
 function add(n,suffix){if(+n>0)refs.add(String(+n)+(suffix?'-'+suffix.toUpperCase():''))}
 for(const m of text.matchAll(re)){
  add(m[1],m[2]);
  let rest=text.slice(m.index+m[0].length);
  const range=rest.match(new RegExp(String.raw`^\s*(?:a(?:té|te|o)?|[-–—])\s*`+number,'iu'));
  if(range){const lo=+m[1],hi=+range[1];if(hi>=lo&&hi-lo<=300)for(let n=lo+1;n<hi;n++)add(n);add(range[1],range[2]);rest=rest.slice(range[0].length)}
  if(/^arts\.?|^artigos/i.test(m[0])){
   let next;while((next=rest.match(new RegExp(String.raw`^\s*(?:,|;|e)\s*`+number,'iu')))){add(next[1],next[2]);rest=rest.slice(next[0].length)}
  }
 }
 return [...refs];
}
function isConstitutionQuestion(q){
 return !!q&&(subjectCanonical(q.subject)==='Direito Constitucional'||q.subject==='Direito Constitucional'||q.legalPack==='cf'||!!q.cfTitle||/^cf88-/.test(q.catalogId||q.id||''));
}
function pmpeCfQuestionAllowed(q){
 if(!isConstitutionQuestion(q))return true;
 const title=Number(q.cfTitle||String(q.catalogId||q.id||'').match(/^cf88-(\d+)-/)?.[1]||0);
 if(title>5)return false;
 // Respect explicit topic labels even when a question has no article metadata.
 const labels=[q.topic,q.subtopic].map(cleanClass);
 const extra=/^(?:cf\s*\/\s*88\s*[·:—-]?\s*)?(?:titulo\s+(?:vi|vii|viii|ix)\b|tributacao\b|sistema tributario\b|orcamento\b|ordem (?:economica|social)\b|disposicoes constitucionais gerais\b|adct\b|partidos politicos\b|intervencao (?:federal|estadual)\b|regioes(?: administrativas)?\b)/;
 if(labels.some(v=>extra.test(v)))return false;
 const stem=cleanClass(q.statement).replace(/^(?:sobre|quanto a|quanto aos|quanto as|em relacao (?:a|ao|aos|as)|acerca (?:de|da|do|dos|das))\s+/, '');
 if(extra.test(stem))return false;
 // All cited devices must fit; mixed questions are kept in the general bank.
 const ref=[q.legalProvision,q.sourceRef,q.topic,q.subtopic,q.statement].filter(Boolean).join(' • ');
 return cfReferenceArticles(ref).every(pmpeCfArticle);
}
function pmpeRecommended(q,state=S){return state.profile?.learning?.scope==='personal'||(!isConstitutionQuestion(q)||!!pmpeTopic(q))}
function pmpeTopic(q){
 if(!pmpeCfQuestionAllowed(q))return null;
 const subject=isConstitutionQuestion(q)?'Direito Constitucional':subjectCanonical(q.subject)||q.subject;
 const matching=PMPE_TOPICS.filter(t=>t.subject===subject||(t.id==='rl04'&&subject==='Matemática')||(t.id.startsWith('dh')&&['Direitos Humanos','Legislação Específica'].includes(subject)));
 // Prefer an exact parent label; a drill's theme may mention a second law or subject.
 const exactParent=matching.filter(t=>cleanClass(t.title)===cleanClass(q.topic));if(exactParent.length===1)return exactParent[0];
 for(const v of [q.subtopic,q.topic]){
  const label=cleanClass(v);if(!label)continue;
  const exact=matching.filter(t=>cleanClass(t.title)===label);if(exact.length===1)return exact[0];
  const found=matching.filter(t=>t.pattern.test(label));if(found.length===1)return found[0];
 }
 if(subject==='Direito Constitucional'){
  const refs=cfReferenceArticles([q.legalProvision,q.sourceRef,q.subtopic,q.topic,q.statement].filter(Boolean).join(' • ')),ids=[...new Set(refs.map(pmpeCfArticleTopic).filter(Boolean))];
  if(ids.length===1)return matching.find(t=>t.id===ids[0])||null;
 }
 return null;
}

// Exact standalone titles, never approximate matches with prose or options.
function pmpeHeading(raw){
 const label=cleanClass(raw).replace(/^\s*\d{1,2}\s*[.):-]?\s+/,'').replace(/\s+\d+\s+questoes?(?:\s+comentadas?)?$/,'').trim();
 const found=PMPE_TOPICS.filter(t=>cleanClass(t.title)===label);
 return found.length===1?{subject:found[0].subject,topic:found[0].title,label:raw,syllabusTitle:true}:null;
}

/* Local content analysis. Strong evidence in the question, its marked correct
 * alternative or supplied commentary; distractors never decide a classification.
 * No network, no AI claims, no changes to answer keys or study history. */
const REVIEW_INTERVAL=48*60*60*1000, REVIEW_ENGINE=3;
const REVIEW_TAGS=['subject','topic','subtopic'];
// Additional distinctive exam cues not covered by the general taxonomy.
const EXAM_HINTS={
 pt02:/\b(?:tipologia textual|genero textual|texto (?:narrativo|dissertativo|injuntivo|argumentativo|descritivo))\b/,
 pt03:/\b(?:figura de linguagem|personificacao|sinestesia|metonimia|hiperbole|eufemismo|metafora)\b/,
 pt04:/\b(?:relacao (?:de sentido|semantica)|valor semantico|conectivo textual|conjuncao (?:causal|concessiva|adversativa)|sentido de concessao)\b/,
 pt10:/\b(?:funcao (?:do|de) [“"']?(?:que|se)|particula apassivadora|indice de indeterminacao)\b/,
 pt16:/\b(?:formacao de palavras|derivacao (?:prefixal|sufixal|regressiva|parassintetica)|composicao por (?:justaposicao|aglutinacao))\b/,
 pt18:/\b(?:variacao linguistica|registro linguistico|variante regional|norma culta e linguagem)\b/,
 hi01:/\b(?:duarte coelho|capitania de pernambuco|donatario|capitanias hereditarias)\b/,
 hi02:/\b(?:engenho de acucar|economia acucareira|senhores de engenho|zona da mata canavieira)\b/,
 hi03:/\b(?:porto do recife|formacao de olinda|formacao (?:urbana|historica) do recife)\b/,
 hi04:/\b(?:mauricio de nassau|dominio holandes|ocupacao holandesa|companhia das indias ocidentais|brasil holandes|brasil neerlandes)\b/,
 hi05:/\b(?:revolucao pernambucana|confederacao do equador|guerra dos mascates|revolucao praieira|guerra dos cabanos|insurreicao pernambucana|quilombo dos palmares|cabanada|frei caneca)\b/,
 hi06:/\b(?:agamenon magalhaes|ligas camponesas|francisco juliao|pernambuco republicano)\b/,
 hi07:/\b(?:frevo|maracatu rural|baque solto|caboclo de lanca|carnaval pernambucano)\b/,
 hi08:/\b(?:maracatu.nacao|baque virado|cultura afro.brasileira em pernambuco)\b/,
 rl01:/\b(?:quantificador|tabela verdade|proposicao logica|conectivo logico|negacao da proposicao|tautologia|falacia logica)\b/,
 rl02:/\b(?:modus ponens|modus tollens|silogismo|contrapositiva|implicacao logica|equivalencia logica|validade do argumento)\b/,
 rl03:/\b(?:diagrama de venn|diagrama logico|intersecao de conjuntos|uniao de conjuntos|ambos os conjuntos)\b/,
 rl04:/\b(?:principio multiplicativo|principio fundamental da contagem|analise combinatoria|permutacao|arranjos? simples|combinacao simples|espaco amostral|probabilidade)\b/,
 in01:/\b(?:intranet|rede interna|endereco ip|protocolo tcp\/ip)\b/,
 in02:/\b(?:navegador|firefox|google chrome|computacao em nuvem|servico de nuvem|\bhttps\b|\bdns\b)\b/,
 in03:/\b(?:phishing|malware|ransomware|firewall|criptografia|autenticacao em dois fatores|seguranca da informacao)\b/,
 in04:/\b(?:backup|copia de seguranca|restauracao de dados|copia incremental|copia diferencial)\b/,
 in05:/\b(?:hardware|periferico|processador|memoria ram|dispositivo de entrada|dispositivo de saida|gerenciamento de arquivos)\b/,
 in06:/\b(?:windows 11|prompt de comando|gerenciador de tarefas|explorador de arquivos)\b/,
 in07:/\b(?:excel|powerpoint|libreoffice|writer|planilha eletronica|microsoft word|office 2019)\b/,
 dc01:/\b(?:fundamentos da republica|objetivos fundamentais|principios fundamentais|art(?:igo)?\.?\s*[134]º? da constituicao)\b/,
 dc02:/\b(?:direitos e garantias fundamentais|habeas corpus|habeas data|mandado de injuncao|mandado de seguranca|direitos sociais|direitos politicos|nacionalidade brasileira)\b/,
 dc03:/\b(?:administracao publica na constituicao|art(?:igo)?\.?\s*37\b|organizacao politico.administrativa|competencia legislativa dos municipios|militares dos estados)\b/,
 dc04:/\b(?:poder legislativo|poder executivo|poder judiciario|funcoes essenciais a justica|congresso nacional)\b/,
 dc05:/\b(?:estado de defesa|estado de sitio|defesa do estado|instituicoes democraticas|art(?:igo)?\.?\s*144\b)\b/,
 dc06:/\b(?:sumula vinculante|jurisprudencia constitucional)\b/,
 dh01:/\b(?:universalidade dos direitos humanos|indivisibilidade dos direitos humanos|interdependencia dos direitos humanos|teoria geral dos direitos humanos)\b/,
 dh02:/\b(?:geracoes de direitos humanos|dimensoes de direitos humanos|primeira dimensao|segunda dimensao|terceira dimensao)\b/,
 dh03:/\b(?:tratados (?:internacionais )?de direitos humanos|hierarquia dos tratados|status supralegal)\b/,
 dh04:/\b(?:declaracao universal dos direitos humanos|\bdudh\b)\b/,
 dh05:/\b(?:convencao americana|pacto de san jose|corte interamericana|comissao interamericana|decreto (?:n[ºo.]?\s*)?678)\b/,
 dh06:/\b(?:estatuto da crianca e do adolescente|\beca\b|lei (?:n[ºo.]?\s*)?8[. ]?069)\b/,
 dh07:/\b(?:lei (?:de |do )?abuso de autoridade|lei (?:n[ºo.]?\s*)?13[. ]?869)\b/,
 dh08:/\b(?:lei (?:de |da )?tortura|lei (?:n[ºo.]?\s*)?9[. ]?455)\b/,
 dh09:/\b(?:maria da penha|lei (?:n[ºo.]?\s*)?11[. ]?340)\b/,
 dh10:/\b(?:lei (?:n[ºo.]?\s*)?7[. ]?716|crime de racismo|injuria racial)\b/,
 dh11:/\b(?:lei (?:de )?crimes ambientais|lei (?:n[ºo.]?\s*)?9[. ]?605)\b/,
 dh12:/\b(?:lei (?:dos )?crimes hediondos|lei (?:n[ºo.]?\s*)?8[. ]?072)\b/,
 dh13:/\b(?:lei de drogas|sisnad|lei (?:n[ºo.]?\s*)?11[. ]?343)\b/,
 dh14:/\b(?:estatuto dos policiais militares (?:de|do estado de) pernambuco|lei (?:estadual )?(?:n[ºo.]?\s*)?6[. ]?783)\b/,
 dh15:/\b(?:estatuto (?:da pessoa idosa|do idoso)|lei (?:n[ºo.]?\s*)?10[. ]?741)\b/,
 dh16:/\b(?:estatuto da juventude|lei (?:n[ºo.]?\s*)?12[. ]?852)\b/,
 dh18:/\b(?:jurisprudencia de direitos humanos|sumulas de direitos humanos)\b/
};
/* Signals for specific themes. Scoped to a single syllabus topic; generic
 * words (e.g. direito, rede, artigo, texto) do not count. Some themes use
 * contextual phrases to avoid collisions with unrelated disciplines. */
const THEME_HINTS=[
 ['pt01','Compreensão e inferência',/\b(?:ideia (?:principal|central)|informacao (?:explicita|implicita)|infere.se do texto|pressuposto (?:do|no) texto|de acordo com o texto)\b/],
 ['pt02','Gêneros textuais',/\b(?:genero (?:textual|discursivo)|resenha critica|editorial (?:do|de um) jornal|verbete de dicionario)\b/],
 ['pt02','Tipologia textual',/\b(?:tipologia textual|sequencia (?:narrativa|descritiva|injuntiva|argumentativa)|tipo textual)\b/],
 ['pt03','Metáfora',/\bmetafora\b/],['pt03','Metonímia',/\bmetonimia\b/],
 ['pt03','Personificação',/\b(?:personificacao|prosopopeia)\b/],['pt03','Hipérbole',/\bhiperbole\b/],
 ['pt03','Figuras de sentido',/\b(?:eufemismo|sinestesia|antitese|paradoxo|alitera[cç]ao)\b/],
 ['pt04','Conectivos e valor semântico',/\b(?:valor semantico|relacao semantica|conjuncao (?:concessiva|adversativa|causal|condicional|conclusiva)|locucao conjuntiva)\b/],
 ['pt05','Grafia e hífen',/\b(?:acordo ortografico|grafia correta|grafia incorreta|emprego do hifen|ortografia oficial)\b/],
 ['pt06','Regras de acentuação',/\b(?:oxitona|paroxitona|proparoxitona|acento diferencial|acentuacao grafica|hiato tonico|ditongo aberto)\b/],
 ['pt07','Classes gramaticais',/\b(?:classe gramatical|classe de palavras|substantivo|adjetivo|adverbio|pronome possessivo|numeral ordinal)\b/],
 ['pt08','Emprego do acento grave',/\b(?:crase|acento grave)\b/],
 ['pt09','Termos da oração',/\b(?:sujeito (?:simples|composto|indeterminado)|objeto (?:direto|indireto)|adjunto (?:adnominal|adverbial)|predicativo do sujeito|complemento nominal|aposto|vocativo)\b/],
 ['pt09','Coordenação e subordinação',/\b(?:oracao subordinada|oracao coordenada|periodo composto|periodo simples)\b/],
 ['pt10','Funções do se',/\b(?:particula apassivadora|indice de indeterminacao|funcao do [“"']?se\b|pronome reflexivo)\b/],
 ['pt10','Funções do que',/\b(?:funcao do [“"']?que\b|que (?:e|funciona como) (?:pronome relativo|conjuncao integrante))\b/],
 ['pt11','Referenciação e retomada',/\b(?:coesao textual|coesao referencial|referente do pronome|retoma o termo|catafora|elipse textual)\b/],
 ['pt12','Vírgula e outros sinais',/\b(?:emprego da virgula|sinal de pontuacao|uso da virgula|pontuacao|ponto e virgula)\b/],
 ['pt13','Concordância verbal',/\b(?:concordancia verbal|verbo impessoal|haver (?:com sentido|no sentido) de existir)\b/],
 ['pt13','Concordância nominal',/\b(?:concordancia nominal|flexao do adjetivo)\b/],
 ['pt14','Regência verbal',/\b(?:regencia verbal|transitividade verbal|verbo (?:assistir|aspirar|obedecer).{0,60}(?:regencia|preposicao))\b/],
 ['pt14','Regência nominal',/\b(?:regencia nominal|regencia do nome)\b/],
 ['pt15','Posição dos pronomes átonos',/\b(?:proclise|enclise|mesoclise|colocacao pronominal|pronome obliquo atono)\b/],
 ['pt16','Derivação e composição',/\b(?:parassintese|derivacao (?:prefixal|sufixal|regressiva|impropria|parassintetica)|composicao por (?:aglutinacao|justaposicao))\b/],
 ['pt17','Sentidos das palavras',/\b(?:polissemia|homonimia|paronimia|antonimia|sinonimia|denotacao|conotacao|hiponimia)\b/],
 ['pt18','Variedades e registros',/\b(?:variacao (?:linguistica|diatopica|diacronica|diastratica|diafasica)|preconceito linguistico|registro (?:formal|informal))\b/],
 ['hi01','Capitanias e colonização',/\b(?:duarte coelho|capitanias hereditarias|donatario|carta de doacao|sesmarias)\b/],
 ['hi02','Sistema açucareiro',/\b(?:engenho de acucar|senhores de engenho|moenda de cana|economia acucareira|zona da mata canavieira)\b/],
 ['hi03','Formação urbana e portuária',/\b(?:porto do recife|formacao urbana de (?:olinda|recife)|arrecifes do recife|elevacao do recife a vila)\b/],
 ['hi04','Brasil neerlandês',/\b(?:mauricio de nassau|companhia das indias ocidentais|frans post|albert eckhout|cidade mauricia|willem piso)\b/],
 ['hi05','Insurreição Pernambucana',/\b(?:insurreicao pernambucana|batalhas? dos guararapes)\b/],
 ['hi05','Guerra dos Mascates',/\bguerra dos mascates\b/],
 ['hi05','Revolução de 1817',/\b(?:revolucao pernambucana|revolucao de 1817|pernambuco em 1817)\b/],
 ['hi05','Confederação do Equador',/\b(?:confederacao do equador|frei caneca)\b/],
 ['hi05','Cabanada e Praieira',/\b(?:cabanada|guerra dos cabanos|revolucao praieira)\b/],
 ['hi05','Quilombo dos Palmares',/\b(?:quilombo dos palmares|zumbi dos palmares)\b/],
 ['hi06','Pernambuco na República',/\b(?:ligas camponesas|francisco juliao|miguel arraes|agamenon magalhaes|movimento de cultura popular)\b/],
 ['hi07','Frevo e maracatu rural',/\b(?:frevo|maracatu rural|baque solto|caboclo de lanca|cavalo.marinho)\b/],
 ['hi08','Tradições afro-brasileiras',/\b(?:maracatu.nacao|baque virado|xango pernambucano|afoxe|ancestralidade afro.brasileira)\b/],
 ['rl01','Proposições e tabelas-verdade',/\b(?:proposicao logica|tabela.verdade|conectivo logico|tautologia|contingencia|bicondicional)\b/],
 ['rl02','Validade e inferência',/\b(?:modus ponens|modus tollens|silogismo|contrapositiva|afirmacao do consequente|leis? de de morgan)\b/],
 ['rl03','Operações de conjuntos',/\b(?:diagrama de venn|intersecao de conjuntos|uniao de conjuntos|inclusao.exclusao|conjuntos disjuntos)\b/],
 ['rl04','Análise combinatória',/\b(?:permutacao|principio multiplicativo|arranjo simples|combinacao simples|analise combinatoria|anagramas? distintos)\b/],
 ['rl04','Probabilidade',/\b(?:espaco amostral|probabilidade|eventos independentes|evento complementar|eventos mutuamente exclusivos)\b/],
 ['in01','Redes e protocolos',/\b(?:intranet|extranet|ipv[46]|protocolo tcp|protocolo udp|roteador|rede local|enderecamento ip)\b/],
 ['in02','Navegadores e Web',/\b(?:navegador|cache do navegador|navegacao privada|dns|https|cookies? de navegacao)\b/],
 ['in02','Computação em nuvem',/\b(?:computacao em nuvem|saas|paas|iaas|servicos? de nuvem)\b/],
 ['in03','Ameaças e prevenção',/\b(?:ransomware|phishing|malware|engenharia social|firewall|antivirus)\b/],
 ['in03','Autenticação e proteção de dados',/\b(?:autenticacao multifator|autenticacao em dois fatores|criptografia|hash criptografico)\b/],
 ['in03','Princípios de segurança',/\b(?:confidencialidade.{0,60}integridade|integridade.{0,60}disponibilidade|triade de seguranca)\b/],
 ['in04','Tipos de backup',/\b(?:backup (?:completo|incremental|diferencial)|copia de seguranca|regra 3.2.1|restauracao de backup)\b/],
 ['in05','Hardware e periféricos',/\b(?:memoria ram|processador|perifericos?|ssd|hdd|dispositivo de entrada|dispositivo de saida)\b/],
 ['in05','Arquivos e diretórios',/\b(?:extensao de arquivo|sistema de arquivos|gerenciamento de arquivos|compactacao de arquivos)\b/],
 ['in06','Windows e atalhos',/\b(?:windows 11|gerenciador de tarefas|explorador de arquivos|ctrl\s*\+\s*shift\s*\+\s*esc)\b/],
 ['in06','Prompt de Comando',/\b(?:prompt de comando|comando (?:dir|mkdir|cd)\b)\b/],
 ['in07','Word e Writer',/\b(?:microsoft word|libreoffice writer|mala direta|editor de textos?)\b/],
 ['in07','Excel e Calc',/\b(?:excel|libreoffice calc|planilha eletronica|referencia absoluta|referencia relativa|funcao soma|proc[vx])\b/],
 ['in07','PowerPoint e Impress',/\b(?:powerpoint|libreoffice impress|transicao de slides|apresentacao de slides)\b/],
 ['dc01','Fundamentos e objetivos',/\b(?:fundamentos da republica|objetivos fundamentais|pluralismo politico|valores sociais do trabalho)\b/],
 ['dc02','Remédios constitucionais',/\b(?:habeas corpus|habeas data|mandado de injuncao|mandado de seguranca|acao popular)\b/],
 ['dc02','Direitos individuais',/\b(?:inviolabilidade domiciliar|liberdade de crenca|direito de reuniao|direito de peticao|presuncao de inocencia)\b/],
 ['dc02','Direitos sociais e políticos',/\b(?:direitos sociais|direitos politicos|nacionalidade brasileira)\b/],
 ['dc03','Federação e competências',/\b(?:organizacao politico.administrativa|competencia legislativa (?:privativa|concorrente)|entes federativos)\b/],
 ['dc03','Administração pública',/\b(?:art(?:igo)?\.?\s*37\b|principios da administracao publica|impessoalidade administrativa|moralidade administrativa)\b/],
 ['dc04','Poderes e funções essenciais',/\b(?:camara dos deputados|senado federal|congresso nacional|funcoes essenciais a justica|comissao parlamentar de inquerito)\b/],
 ['dc05','Defesa e segurança pública',/\b(?:estado de defesa|estado de sitio|conselho de defesa nacional|art(?:igo)?\.?\s*144\b|policia ostensiva)\b/],
 ['dc06','Súmulas vinculantes',/\b(?:sumula vinculante|reserva de plenario)\b/],
 ['dh01','Características dos direitos humanos',/\b(?:universalidade|indivisibilidade|interdependencia|historicidade|inalienabilidade) dos direitos humanos\b/],
 ['dh02','Dimensões e evolução histórica',/\b(?:geracoes de direitos humanos|dimensoes de direitos humanos|conferencia de viena|primeira dimensao|segunda dimensao|terceira dimensao)\b/],
 ['dh03','Hierarquia e incorporação',/\b(?:status supralegal|controle de convencionalidade|tratados de direitos humanos|pacta sunt servanda)\b/],
 ['dh04','Declaração Universal',/\b(?:dudh|declaracao universal dos direitos humanos)\b/],
 ['dh05','Sistema interamericano',/\b(?:pacto de san jose|convencao americana|corte interamericana|comissao interamericana)\b/],
 ['dh06','Medidas socioeducativas',/\b(?:ato infracional|medida socioeducativa|liberdade assistida|internacao de adolescente)\b/],
 ['dh06','Proteção integral',/\b(?:conselho tutelar|estatuto da crianca e do adolescente|lei\s*(?:n[ºo.]?\s*)?8[. ]?069)\b/],
 ['dh07','Elementos e efeitos do abuso',/\b(?:lei (?:de |do )?abuso de autoridade|lei\s*(?:n[ºo.]?\s*)?13[. ]?869|finalidade especifica.{0,90}abuso)\b/],
 ['dh08','Crimes de tortura',/\b(?:tortura.prova|tortura.castigo|lei (?:de |da )?tortura|lei\s*(?:n[ºo.]?\s*)?9[. ]?455)\b/],
 ['dh09','Formas de violência doméstica',/\b(?:violencia (?:patrimonial|psicologica|moral|domestica e familiar))\b/],
 ['dh09','Medidas protetivas',/\b(?:medida[s]? protetiva[s]? de urgencia|afastamento do lar|proibicao de aproximacao)\b/],
 ['dh10','Discriminação racial',/\b(?:injuria racial|crime de racismo|lei\s*(?:n[ºo.]?\s*)?7[. ]?716)\b/],
 ['dh11','Sanções e crimes ambientais',/\b(?:crimes ambientais|crime contra a fauna|crime contra a flora|lei\s*(?:n[ºo.]?\s*)?9[. ]?605)\b/],
 ['dh12','Rol e equiparação',/\b(?:crimes hediondos|rol de hediondos|equiparado a hediondo|lei\s*(?:n[ºo.]?\s*)?8[. ]?072)\b/],
 ['dh13','Política de drogas',/\b(?:sisnad|prevencao do uso indevido de drogas|reinsercao social de usuarios de drogas)\b/],
 ['dh13','Tráfico e disposições penais',/\b(?:trafico privilegiado|associacao para o trafico|financiamento do trafico|lei\s*(?:n[ºo.]?\s*)?11[. ]?343)\b/],
 ['dh14','Hierarquia e disciplina militar',/\b(?:hierarquia policial.militar|disciplina policial.militar|circulo hierarquico|estatuto dos policiais.militares|lei\s*(?:n[ºo.]?\s*)?6[. ]?783)\b/],
 ['dh15','Proteção à pessoa idosa',/\b(?:estatuto (?:da pessoa idosa|do idoso)|lei\s*(?:n[ºo.]?\s*)?10[. ]?741|prioridade especial.{0,60}idos)\b/],
 ['dh16','Direitos da juventude',/\b(?:estatuto da juventude|lei\s*(?:n[ºo.]?\s*)?12[. ]?852)\b/],
 ['dh18','Precedentes de direitos humanos',/\b(?:adpf\s*(?:132|186|347)|adi\s*4277|ado\s*26|hc\s*118533|re\s*466343)\b/]
];
function themeEvidence(q){
 const {stem,correct,exp}=analysisText(q);
 const allowed=q.sourceSection?.allowed;
 const heading=q.sourceSection?.subject;
 const rows=[];
 for(const [id,theme,re] of THEME_HINTS){
  const st=re.test(stem),co=re.test(correct),ex=re.test(exp);
  if(!st&&!co&&!ex)continue;
  const t=PMPE_TOPICS.find(x=>x.id===id);
  if(!t||allowed&&!allowed.includes(t.subject)||heading&&heading!==t.subject)continue;
  const score=(st?8:0)+(co?3:0)+(ex?5:0);
  // One correct option by itself is insufficient. Prefer the stem and
  // corroborated explanation; an isolated commentary is only a suggestion.
  rows.push({...t,theme,score,strong:st||co&&ex});
 }
 return rows.sort((a,b)=>b.score-a.score);
}
function analysisText(q){
 return {stem:cleanClass(q.statement),correct:cleanClass(q.answer&&q.answer!=='X'?q.alternatives?.find(a=>a.label===q.answer)?.content:''),exp:cleanClass(q.explanation)};
}
function examEvidence(q,themes=themeEvidence(q)){
 const {stem,correct,exp}=analysisText(q);
 const rows=PMPE_TOPICS.flatMap(t=>{
  const re=EXAM_HINTS[t.id],best=themes.find(x=>x.id===t.id);if(!re&&!best)return [];
  const inStem=!!re?.test(stem),inCorrect=!!re?.test(correct),inExp=!!re?.test(exp);
  let score=(inStem?8:0)+(inCorrect?3:0)+(inExp?5:0);
  if(best)score=Math.max(score,best.score);
  if(t.id==='dc02'&&isArticle5(stem)&&!PMPE_TOPICS.some(x=>x.id.startsWith('dh')&&EXAM_HINTS[x.id]?.test(stem))){score+=8;}
  return score?[{...t,score,strong:inStem||!!best?.strong||t.id==='dc02'&&isArticle5(stem)}]:[];
 }).sort((a,b)=>b.score-a.score);
 return rows;
}
function analysisCandidate(q){
 // Curated entries retain their assigned labels, including deliberately blank subtopics.
 if(q.sourceKind==='catalog'||q.catalogId)return null;
 const text=analysisText(q),raid=/\braid\b|\bstriping\b|\bmirroring\b|paridade (?:dedicada|distribuida|dupla)/;
 // A distinctive storage-array term must occur in the statement, or in
 // both the correct option and the explanation. Never infer from distractors.
 if((!q.sourceSection?.subject||q.sourceSection.subject==='Informática')&&(!q.sourceSection?.topic||q.sourceSection.topic==='RAID')&&(raid.test(text.stem)||raid.test(text.correct)&&raid.test(text.exp))){
  const levels=[...new Set(text.stem.match(/\braid\s*(?:10|[01356])\b/g)||[])].map(x=>x.toUpperCase().replace(/RAID\s*/,'RAID '));
  const single=[...new Set(levels)];
  return {subject:'Informática',topic:'RAID',subtopic:single.length===1?single[0]:'',confidence:'alta',confidentTopic:true,confidentSub:single.length===1,reason:'Termos específicos de arranjos de discos'};
 }
 const themeRows=themeEvidence(q),rank=rankSubjects(q),first=rank[0],second=rank[1],evidence=examEvidence(q,themeRows),a=evidence[0],b=evidence[1];
 const section=q.sourceSection,heading=section?.subject,broadHistory=heading==='História'&&cleanClass(section?.topic)==='historia de pernambuco';
 const explicit=a&&a.strong&&a.score>=8&&a.score-(b?.score||0)>=4;
 // Explicit subject-specific cues outrank a filename or distractors; a real
 // section heading still needs manual review if incompatible.
 let subject=explicit?a.subject:heading||((first?.score>=5&&first.score-(second?.score||0)>=3)?first.name:'');
 if(!subject)return null;
 let confidence=heading===subject||explicit||first?.name===subject&&first.score>=9&&first.score-(second?.score||0)>=4?'alta':'sugestão';
 if(heading&&heading!==subject)confidence='sugestão';
 const guessed=topicGuess(subject,{...q,subject:'',topic:'',subtopic:''},heading===subject?(broadHistory?{...section,topic:''}:section):null);
 let topic=guessed.topic||'',subtopic=guessed.subtopic||'';
 if(explicit&&a.subject===subject){
   // Keep the established taxonomy when it maps to the same syllabus topic.
   const mapped=pmpeTopic({subject,topic,subtopic});
   if(mapped?.id!==a.id){topic=a.title;subtopic='';}
 }
 const texts=analysisText(q), topicScores=(TOPICS[subject]||[]).filter(([t])=>!heading||!section?.topic||t===section.topic).map(([t,sub,re])=>({t,sub,score:(re.test(texts.stem)?6:0)+(re.test(texts.exp)?3:0)+(re.test(texts.correct)?2:0)})).sort((a,b)=>b.score-a.score);
 const bestTopic=topicScores[0], runnerTopic=topicScores.find(x=>x.t!==bestTopic?.t),runnerSub=topicScores[1];
 const confidentTopic=!!(explicit&&a.subject===subject||section?.topic===topic&&heading===subject||bestTopic?.score>=6&&bestTopic.score-(runnerTopic?.score||0)>=2);
 const themes=themeRows.filter(x=>x.subject===subject&&x.id===(explicit?a.id:pmpeTopic({subject,topic,subtopic})?.id));
 const theme=themes[0],secondTheme=themes[1];
 const precise=theme?.strong&&theme.score>=8&&theme.score-(secondTheme?.score||0)>=4;
 const themeApplied=precise&&(!section?.topic||broadHistory||pmpeTopic({subject,topic:section.topic})?.id===theme.id)&&!section?.article5&&!isArticle5(q.statement);
 if(themeApplied){topic=theme.title;subtopic=theme.theme;}
 const confidentSub=!!(themeApplied||subtopic&&(bestTopic?.sub===subtopic&&bestTopic.score>=6&&bestTopic.score-(runnerSub?.score||0)>=2||section?.article5&&guessed.source==='Fundamento do gabarito'));
 return {subject,topic,subtopic,confidence,confidentTopic,confidentSub,reason:explicit?'Termos específicos do edital no enunciado':heading===subject?'Cabeçalho do PDF':'Enunciado, alternativa correta e comentário'};
}
function sameTag(k,a,b){return k==='subject'?(subjectCanonical(a)||cleanClass(a))===(subjectCanonical(b)||cleanClass(b)):cleanClass(a)===cleanClass(b)}
function classificationLocked(q,k){return Array.isArray(q.classificationLocks)&&q.classificationLocks.includes(k)}
function lockClassificationField(q,k,v){
 if(REVIEW_TAGS.includes(k)&&String(q[k]||'')!==String(v||'')){
  q.classificationLocks=[...new Set([...(Array.isArray(q.classificationLocks)?q.classificationLocks:[]),k])];
  if(q.classification?.sources)delete q.classification.sources[k];
 }
}
function reviewProposal(q){
 const candidate=analysisCandidate(q);if(!candidate)return null;
 const changes={};const safe={};let parentConflict=false;
 for(const k of REVIEW_TAGS){
  let old=String(q[k]||'').trim(),next=String(candidate[k]||'').trim();
  if(!next){if(old&&k!=='subtopic')parentConflict=true;continue}
  if(old&&sameTag(k,old,next))continue;
  if(old){changes[k]=next;parentConflict=true;continue}
  if(!classificationLocked(q,k)){changes[k]=next;if(!parentConflict&&candidate.confidence==='alta'&&(k==='subject'||k==='topic'&&candidate.confidentTopic||k==='subtopic'&&candidate.confidentSub&&(!changes.topic||safe.topic)))safe[k]=next}
  else parentConflict=true;
 }
 // Avoid filling parent fields underneath incompatible existing child labels.
 if(parentConflict)for(let k of Object.keys(safe))delete safe[k];
 if(!Object.keys(changes).length)return null;
 return {id:q.id,old:Object.fromEntries(REVIEW_TAGS.map(k=>[k,q[k]||''])),changes,safe,confidence:candidate.confidence,reason:candidate.reason,identity:reviewIdentity(q)};
}
function reviewIdentity(q){
 return JSON.stringify([q.statement,q.answer,q.explanation,q.alternatives,q.sourceSection,REVIEW_TAGS.map(k=>q[k]||''),q.classificationLocks||[]]);
}
function applySafeReview(q,proposal){
 if(reviewIdentity(q)!==proposal.identity)return false;
 const fields=Object.keys(proposal.safe).filter(k=>!String(q[k]||'').trim()&&!classificationLocked(q,k));
 if(!fields.length)return false;
 q.classification={...(q.classification||{}),sources:{...(q.classification?.sources||{})},confidence:'review',needsReview:true};
 for(const k of fields){q[k]=proposal.safe[k];q.classification.sources[k]='Reanálise local: '+proposal.reason}
 return true;
}
function reviewPrefs(state=S){
 const r=state.profile.classificationReview||{};
 return {enabled:r.enabled!==false,autoApply:r.autoApply===true,lastAt:Number(r.lastAt)||0,scanned:Number(r.scanned)||0,pending:Number(r.pending)||0,applied:Number(r.applied)||0,engine:Number(r.engine)||0};
}
function reviewDueAt(p,time=Date.now()){return p.enabled&&(p.engine!==REVIEW_ENGINE||!p.lastAt||time-p.lastAt>=REVIEW_INTERVAL||p.lastAt>time)}
let reviewRunning=false,reviewResult=null,reviewPage=0;
function reviewCanRun(manual=false){
 return dbOK&&(!cloudSwitching&&!cloudBusy&&!cloudConflict.length&&!(cloudSession&&sqOnline()&&cloudPending))&&!draft&&route!=='study'&&(manual||!document.hidden&&sqSafeToApply());
}
function reviewStatusPanel(){
 const p=reviewPrefs();
 return '<section class="panel stack" style="margin-bottom:16px"><div class="row between wrap-row"><div><h3>Reanálise das questões</h3><small>'+(p.lastAt?'Última análise: '+esc(new Date(p.lastAt).toLocaleString('pt-BR'))+' · '+p.scanned+' verificadas · '+p.pending+' sugestões restantes':'Nenhuma análise executada ainda.')+'</small></div>'+btn('Analisar agora','review-classification','search','sm')+'</div><p class="muted">A cada 48 horas, com o aplicativo aberto, o classificador revisa os campos do banco. '+(p.autoApply?'Campos vazios de alta confiança serão preenchidos.':'As alterações dependem da sua revisão.')+'</p>'+btn('Configurar reanálise','nav-settings','settings','sm')+'</section>';
}
function reviewSettings(){
 const p=reviewPrefs();
 return '<section class="panel stack" style="margin-top:16px"><h2>Classificação automática</h2><p class="muted">Revisão local a cada 48 horas, executada quando o aplicativo estiver aberto e ocioso. Se estiver fechado, ocorre na próxima abertura. Não usa IA nem altera enunciados, gabaritos, históricos ou campos já preenchidos.</p><form id="classification-prefs" class="stack"><label class="check-label"><input type="checkbox" name="enabled" '+(p.enabled?'checked':'')+'> Reanalisar automaticamente a cada 2 dias</label><label class="check-label"><input type="checkbox" name="autoApply" '+(p.autoApply?'checked':'')+'> Preencher automaticamente campos vazios com alta confiança</label><button type="submit" class="btn primary">Salvar configuração</button></form>'+btn('Analisar agora','review-classification','search','sm')+'</section>';
}
function showReviewResult(){
 if(reviewResult?.state!==S)return toast('Execute uma nova análise.');
 const proposals=reviewResult.proposals.filter(p=>{let q=qBy(p.id);return q&&reviewIdentity(q)===p.identity});
 const max=Math.max(1,Math.ceil(proposals.length/15));reviewPage=Math.max(0,Math.min(max-1,reviewPage));
 const rows=proposals.slice(reviewPage*15,reviewPage*15+15).map(p=>{
  const q=qBy(p.id);return '<section class="panel stack"><strong>'+esc(qTitle(q))+' · '+esc(q.statement.slice(0,160))+'</strong><small>'+esc(p.reason)+' · confiança '+esc(p.confidence)+'</small>'+Object.entries(p.changes).map(([k,v])=>'<div class="muted">'+esc(({subject:'Disciplina',topic:'Assunto',subtopic:'Subassunto'})[k])+': '+esc(p.old[k]||'vazio')+' → <strong>'+esc(v)+'</strong>'+ (classificationLocked(q,k)?' (edição manual preservada)':'')+'</div>').join('')+btn('Editar questão','edit-q','edit','sm','data-id="'+esc(q.id)+'"')+'</section>';
 }).join('');
 const safeN=proposals.filter(p=>Object.keys(p.safe).length).length;
 modal('Resultado da reanálise','<div class="stack"><p><strong>'+reviewResult.scanned+'</strong> questões analisadas · '+proposals.length+' sugestões · '+reviewResult.applied+' preenchidas automaticamente.</p><small>Somente campos vazios, não bloqueados e de alta confiança podem ser aplicados em lote. As divergências de classificações preenchidas aparecem para consulta e edição individual.</small>'+ (safeN?btn('Preencher campos vazios ('+safeN+' questões)','review-apply','check','primary'):'')+(rows||'<p class="muted">Não há sugestões pendentes nesta análise.</p>')+(max>1?'<div class="pagination">'+btn('Anterior','review-prev','back','sm',reviewPage?'':'disabled')+'<small>'+ (reviewPage+1)+' de '+max+'</small>'+btn('Próxima','review-next','arrow','sm',reviewPage<max-1?'':'disabled')+'</div>':'')+'</div>',true);
}
async function runClassificationReview(manual=false){
 if(reviewRunning||!reviewCanRun(manual)){if(manual)toast('Aguarde o fim da edição, importação ou sincronização.');return}
 const state=S,epoch=cloudEpoch,prefs=reviewPrefs(state);if(!manual&&!reviewDueAt(prefs))return;
 if(!state.questions.length){if(manual)toast('Adicione questões antes de analisar.');return}
 reviewRunning=true;const targets=state.questions.slice(),proposals=[];
 if(manual)modal('Reanalisar banco','<div class="stack" id="review-progress"><p>Verificando conteúdo e sugestões de classificação…</p><div class="progress"><span id="review-bar" style="width:0%"></span></div><small id="review-count">0 de '+targets.length+'</small></div>');
 try{
  for(let i=0;i<targets.length;i++){
   if(S!==state||cloudEpoch!==epoch||!reviewCanRun(manual)||manual&&!$('#review-progress'))return;
   const p=reviewProposal(targets[i]);if(p)proposals.push(p);
   if((i+1)%40===0||i===targets.length-1){if(manual){let x=$('#review-count'),b=$('#review-bar');if(x)x.textContent=(i+1)+' de '+targets.length;if(b)b.style.width=pct(i+1,targets.length)+'%'}await new Promise(r=>setTimeout(r,0))}
  }
  if(S!==state||cloudEpoch!==epoch||!reviewCanRun(manual)||manual&&!$('#review-progress'))return;
  const current=new Map(state.questions.map(q=>[q.id,q])),valid=proposals.filter(p=>current.has(p.id)&&reviewIdentity(current.get(p.id))===p.identity);
  const apply=!manual&&prefs.autoApply&&reviewPrefs(state).autoApply;const before=[],oldPrefs=state.profile.classificationReview;
  if(apply)for(const p of valid){let q=current.get(p.id),old=structuredClone(q);if(applySafeReview(q,p))before.push({q,old,identity:reviewIdentity(q)})}
  const pending=valid.filter(p=>reviewIdentity(current.get(p.id))===p.identity);
  const updated={...reviewPrefs(state),lastAt:Date.now(),engine:REVIEW_ENGINE,scanned:targets.length,pending:pending.length,applied:before.length};
  state.profile.classificationReview=updated;let ok=await save();
  if(!ok){if(S===state){for(const item of before)if(reviewIdentity(item.q)===item.identity){for(const k of REVIEW_TAGS)item.q[k]=item.old[k];item.q.classification=item.old.classification;}if(state.profile.classificationReview===updated)state.profile.classificationReview=oldPrefs;}if(manual){closeModal();toast('Não foi possível salvar a análise.')}return}
  if(S!==state||cloudEpoch!==epoch)return;
  reviewResult={state,proposals:pending,scanned:targets.length,applied:before.length};reviewPage=0;
  if(manual&&$('#review-progress'))showReviewResult();
  else if(!manual&&reviewCanRun()&&(route==='bank'||route==='settings'))render();
 }catch(e){console.warn('Reanálise local:',e);if(manual&&$('#review-progress')){closeModal();toast('Não foi possível concluir a análise. Tente novamente.')}}finally{reviewRunning=false}
}
async function applyReviewBatch(){
 if(reviewRunning||reviewResult?.state!==S||!reviewCanRun(true))return toast('Execute novamente a análise quando a sincronização terminar.');
 const state=S,before=[],oldPrefs=S.profile.classificationReview,byId=new Map(S.questions.map(q=>[q.id,q]));reviewRunning=true;
 for(const p of reviewResult.proposals){let q=byId.get(p.id);if(!q)continue;let old=structuredClone(q);if(applySafeReview(q,p))before.push({q,old,identity:reviewIdentity(q)})}
 const updated={...reviewPrefs(),pending:reviewResult.proposals.filter(p=>{let q=byId.get(p.id);return q&&reviewIdentity(q)===p.identity}).length,applied:(oldPrefs?.applied||0)+before.length};S.profile.classificationReview=updated;
 const ok=await save();reviewRunning=false;
 if(!ok){if(S===state){for(const item of before)if(reviewIdentity(item.q)===item.identity){for(const k of REVIEW_TAGS)item.q[k]=item.old[k];item.q.classification=item.old.classification;}if(state.profile.classificationReview===updated)state.profile.classificationReview=oldPrefs;}return toast('Não foi possível salvar as sugestões.')}
 if(S!==state)return;reviewResult.applied+=before.length;render();showReviewResult();toast(before.length+' questões atualizadas. Classificações existentes preservadas.');
}
async function saveReviewPrefs(data){
 const state=S,old=state.profile.classificationReview,p=reviewPrefs(state),next={...p,enabled:!!data.enabled,autoApply:!!data.autoApply};
 if(next.autoApply!==p.autoApply||next.enabled!==p.enabled)next.lastAt=0;
 state.profile.classificationReview=next;
 if(!await save()){if(S===state&&state.profile.classificationReview===next)state.profile.classificationReview=old;return toast('Não foi possível salvar as preferências.')}
 if(S===state){render();toast('Preferências de reanálise salvas.');setTimeout(()=>runClassificationReview(),1000)}
}

// Tesseract.js runs in a single local Web Worker. No document content is sent
// to a server. The model and runtime are same-origin, versioned static files.
const OCR_ROOT='assets/ocr-v1/';
const OCR_ASSETS=['tesseract.min.js','worker.min.js','tesseract-core-lstm.js','tesseract-core-lstm.wasm','por.traineddata.gz'];
let ocrScriptPromise=null,ocrImportController=null,ocrPreparing=false;
function ocrAsset(name=''){return new URL(OCR_ROOT+name,document.baseURI).href}
function beginOcrImport(){ocrImportController=new AbortController();return ocrImportController}
function endOcrImport(controller){if(ocrImportController===controller)ocrImportController=null}
function cancelOcrImport(){if(!ocrImportController)return;ocrImportController.abort();const t=document.querySelector('#import-progress-text');if(t)t.textContent='Cancelando processamento…'}
function abortOCR(signal){if(signal?.aborted)throw new DOMException('Extração cancelada.','AbortError')}
function ocrRace(promise,signal,ms=180000){
 abortOCR(signal);
 return new Promise((resolve,reject)=>{
  const stop=()=>finish(reject,new DOMException('Extração cancelada.','AbortError'));
  const timer=setTimeout(()=>finish(reject,Error('O OCR excedeu o tempo limite.')),ms);
  let ended=false;
  function finish(fn,value){if(ended)return;ended=true;clearTimeout(timer);signal?.removeEventListener('abort',stop);fn(value)}
  signal?.addEventListener('abort',stop,{once:true});
  Promise.resolve(promise).then(v=>finish(resolve,v),e=>finish(reject,e));
 });
}
function ocrAvailable(){return typeof document!=='undefined'&&typeof document.createElement==='function'&&typeof Worker!=='undefined'&&typeof WebAssembly!=='undefined'}
async function fetchOcrAssets(signal,progress=()=>{}){
 // Cache only versioned runtime files. Avoid fetching multiple large assets at once.
 for(let i=0;i<OCR_ASSETS.length;i++){
  abortOCR(signal);progress('Preparando OCR em português ('+(i+1)+'/'+OCR_ASSETS.length+')…');
  const response=await fetch(ocrAsset(OCR_ASSETS[i]),{signal,credentials:'same-origin'});
  if(!response.ok)throw Error('Motor OCR indisponível. Conecte-se à internet e tente novamente.');
  // Drain response so the server/cache completes the download.
  await response.arrayBuffer();
 }
}
async function prepareOcrOffline(){
 if(ocrPreparing||ocrImportController)return;
 ocrPreparing=true;let button=document.querySelector('[data-action="ocr-prepare"]');if(button)button.disabled=true;
 try{
  if(!('serviceWorker' in navigator)||!('caches' in window))throw Error('O navegador não oferece cache offline. O OCR pode ser usado quando conectado.');
  if(!navigator.serviceWorker.controller)throw Error('Atualize a página uma vez para ativar o modo offline.');
  await fetchOcrAssets(null,m=>toast(m));
  const saved=await Promise.all(OCR_ASSETS.map(n=>caches.match(ocrAsset(n))));if(saved.some(x=>!x))throw Error('O navegador não conseguiu armazenar todos os arquivos OCR. Verifique o espaço disponível.');
  toast('Motor e modelo de português baixados para uso offline neste navegador.');
 }catch(e){toast(e.message||'Não foi possível preparar o OCR.')}
 finally{ocrPreparing=false;if(button?.isConnected)button.disabled=false}
}
function loadOcrScript(){
 if(globalThis.Tesseract?.createWorker)return Promise.resolve(globalThis.Tesseract);
 if(!ocrScriptPromise)ocrScriptPromise=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src=ocrAsset('tesseract.min.js');
  script.onload=()=>globalThis.Tesseract?.createWorker?resolve(globalThis.Tesseract):reject(Error('Motor OCR não carregado'));
  script.onerror=()=>reject(Error('OCR indisponível. Conecte-se à internet para baixar o motor local.'));
  document.head.append(script);
 }).catch(e=>{ocrScriptPromise=null;throw e});
 return ocrScriptPromise;
}
async function createLocalOcr(signal,onStatus){
 await fetchOcrAssets(signal,onStatus);
 const lib=await ocrRace(loadOcrScript(),signal,60000);
 let active=true;
 const workerPromise=lib.createWorker('por',1,{
  workerPath:ocrAsset('worker.min.js'),corePath:ocrAsset('tesseract-core-lstm.js'),
  langPath:ocrAsset(),workerBlobURL:false,cacheMethod:'none',
  logger:m=>{if(active&&m.status==='recognizing text')onStatus('Reconhecendo imagem · '+Math.round(m.progress*100)+'%')},
  errorHandler:()=>{}
 });
 let worker;
 try{worker=await ocrRace(workerPromise,signal,120000)}
 catch(e){active=false;workerPromise.then(w=>w.terminate()).catch(()=>{});throw e}
 return {worker,stop:async()=>{active=false;await worker.terminate().catch(()=>{})}};
}
// Reliable text is retained. Short cover pages and sparse gabaritos are not
// re-read unless no usable words/pairs are present or text encoding is damaged.
function ocrTextProfile(lines,keyMode=false){
 const text=lines.map(l=>l.text).join('\n'),chars=text.replace(/\s/g,'').length;
 const letters=(text.match(/[\p{L}\p{N}]/gu)||[]).length,bad=(text.match(/[\uFFFD\u0000-\u0008\u000E-\u001F\uE000-\uF8FF]/g)||[]).length;
 const words=(text.match(/[\p{L}]{2,}/gu)||[]).length;
 const marks=(text.match(/(?:^|\n)\s*(?:\d{1,4}[.)]|[A-E][.)]|QUEST[ÃA]O)/gi)||[]).length;
 const pairs=keyMode?Object.keys(keyFromText(text)).length:0;
 return {chars,letters,bad,words,marks,pairs,quality:Math.max(0,letters-bad*10)+marks*12+pairs*15};
}
function shouldOcrPage(lines,mode,keyMode=false){
 if(mode==='off')return false;if(mode==='force')return true;
 const p=ocrTextProfile(lines,keyMode);
 return p.chars===0||p.bad>Math.max(2,p.chars*.025)||
   (keyMode?p.pairs===0&&p.words<5:p.chars<45&&p.words<6&&p.marks===0)||
   (p.chars>40&&p.letters/p.chars<.45);
}
function ocrPageScale(view){const cap=typeof navigator!=='undefined'&&navigator.deviceMemory&&navigator.deviceMemory<=4?3200000:4500000;return Math.min(2.8,Math.sqrt(cap/(view.width*view.height)),3000/Math.max(view.width,view.height))}
function ocrEnhance(canvas,threshold=false){
 const ctx=canvas.getContext('2d',{willReadFrequently:true}),im=ctx.getImageData(0,0,canvas.width,canvas.height),p=im.data;
 const histogram=new Uint32Array(256);
 for(let i=0;i<p.length;i+=4){const g=Math.round(.299*p[i]+.587*p[i+1]+.114*p[i+2]);p[i]=p[i+1]=p[i+2]=g;histogram[g]++}
 const total=p.length/4;let lo=0,hi=255,sum=0;
 while(lo<245&&(sum+=histogram[lo])<total*.01)lo++;
 sum=0;while(hi>lo+12&&(sum+=histogram[hi])<total*.01)hi--;
 if(hi-lo<20){lo=0;hi=255}
 for(let i=0;i<p.length;i+=4){let g=Math.max(0,Math.min(255,Math.round((p[i]-lo)*255/(hi-lo))));if(threshold)g=g<168?0:255;p[i]=p[i+1]=p[i+2]=g}
 ctx.putImageData(im,0,0);
}
function ocrDataLines(data,page,base,canvas,keyMode){
 // Convert OCR word coordinates into the same row/column geometry used by
 // PDF.js. Tesseract supplies positions after automatic deskew.
 const items=[],sx=base.width/canvas.width,sy=base.height/canvas.height;
 for(const block of data.blocks||[])for(const para of block.paragraphs||[])for(const line of para.lines||[])for(const word of line.words||[]){
  if(!word.text?.trim()||!word.bbox)continue;const b=word.bbox;
  items.push({str:word.text.trim(),width:(b.x1-b.x0)*sx,transform:[1,0,0,Math.max(4,(b.y1-b.y0)*sy),b.x0*sx,base.height-((line.bbox?.y1??b.y1)*sy)]})
 }
 if(!items.length)return String(data.text||'').split(/\r?\n/).map(text=>text.trim()).filter(Boolean).map(text=>({text,page,x:0,y:0,width:base.width,height:base.height,ocr:true}));
 const lines=keyMode?rowLines(items).map(r=>({text:joinItems(r.items),page,y:r.y,x:r.items[0].x,width:base.width,height:base.height})):pageLines(items,base.width,page,base.height);
 return lines.map(l=>({...l,ocr:true}));
}
async function recognizeOcrPage(page,p,base,engine,signal,notify,keyMode=false){
 const viewport=page.getViewport({scale:ocrPageScale(base)}),canvas=document.createElement('canvas');
 canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 let task;const cancelRender=()=>task?.cancel();
 try{
  abortOCR(signal);task=page.render({canvas,canvasContext:ctx,viewport,background:'rgb(255,255,255)'});
  signal?.addEventListener('abort',cancelRender,{once:true});
  await ocrRace(task.promise,signal);signal?.removeEventListener('abort',cancelRender);
  ocrEnhance(canvas);
  await ocrRace(engine.worker.setParameters({tessedit_pageseg_mode:keyMode?'6':'3',preserve_interword_spaces:'1',user_defined_dpi:'200'}),signal);
  const run=async()=>{
   const {data}=await ocrRace(engine.worker.recognize(canvas,{rotateAuto:true},{text:true,blocks:true}),signal);
   const keyLayout=keyMode||/^\s*(?:GABARITOS?|RESPOSTAS CORRETAS)\b/i.test(String(data.text||'').trim());
   const lines=ocrDataLines(data,p,base,canvas,keyLayout);
   return {lines,confidence:Number(data.confidence)||0,profile:ocrTextProfile(lines,keyLayout),keyLayout,data};
  };
  let best=await run();
  // One bounded retry on poor scans, with contrast thresholding and a
  // different segmentation strategy. No endless retries.
  if(best.confidence<76||best.profile.chars<12||(best.keyLayout&&!best.profile.pairs)){
   abortOCR(signal);notify('Melhorando contraste e tentando novamente…');
   ocrEnhance(canvas,true);
   await ocrRace(engine.worker.setParameters({tessedit_pageseg_mode:best.keyLayout?(keyMode?'11':'6'):'11'}),signal);
   const retry=await run();
   if((best.keyLayout&&retry.profile.pairs>best.profile.pairs)||retry.profile.quality*Math.max(20,retry.confidence)>best.profile.quality*Math.max(20,best.confidence))best=retry;
  }
  // A sparse answer matrix can confuse linguistic OCR for isolated letters.
  // Retry only its answer row with a single-line character whitelist, where
  // an actual explicit number row supplies the expected number of cells.
  if(best.keyLayout&&!best.profile.pairs){
   for(let i=0;i+1<best.lines.length;i++){
    const n=best.lines[i],a=best.lines[i+1],nums=n.text.trim().split(/\s+/);
    if(nums.length<2||nums.length>20||!nums.every(x=>/^\d{1,5}$/.test(x))||a.text.length>nums.length*5||n.y<=a.y)continue;
    const bottom=Math.round((base.height-a.y)*canvas.height/base.height);
    const gap=Math.round((n.y-a.y)*canvas.height/base.height);
    const pad=Math.max(18,Math.min(85,Math.floor(gap*.72)));
    const top=Math.max(0,bottom-pad),height=Math.min(canvas.height-top,pad+18);
    if(height<15)continue;
    const words=(best.data.blocks||[]).flatMap(b=>(b.paragraphs||[]).flatMap(q=>(q.lines||[]).flatMap(l=>l.words||[])));
    const numericWords=nums.map(n=>words.find(w=>w.text?.trim()===n&&w.bbox&&Math.abs(w.bbox.y1-(base.height-best.lines[i].y)*canvas.height/base.height)<Math.max(10,gap*.3)));
    if(new Set(nums).size!==nums.length||numericWords.some(w=>!w||w.confidence<80))continue;
    const centers=numericWords.map(w=>(w.bbox.x0+w.bbox.x1)/2);
    if(centers.some((x,j)=>j>0&&x<=centers[j-1]))continue;
    notify('Conferindo letras isoladas do gabarito…');
    // Crop each cell from the explicit numeric alignment. Avoid assigning
    // a shifted answer when a cell is blank or ambiguous.
    const cells=[];
    await ocrRace(engine.worker.setParameters({tessedit_pageseg_mode:'10',tessedit_char_whitelist:'ABCDEXVF*'}),signal);
    try{
     for(let j=0;j<centers.length;j++){
      abortOCR(signal);
      const x=centers[j],half=Math.max(12,Math.min(gap*.9,j?(x-centers[j-1])/2:Infinity,j+1<centers.length?(centers[j+1]-x)/2:Infinity));
      const left=Math.max(0,Math.floor(x-half)),width=Math.min(canvas.width-left,Math.ceil(half*2));
      const crop=document.createElement('canvas');crop.width=width*2+32;crop.height=height*2+32;
      try{
       const c=crop.getContext('2d');c.fillStyle='white';c.fillRect(0,0,crop.width,crop.height);c.drawImage(canvas,left,top,width,height,16,16,width*2,height*2);
       const {data}=await ocrRace(engine.worker.recognize(crop,{rotateAuto:false},{text:true,blocks:true}),signal);
       const letter=String(data.text||'').trim(),confidence=Number(data.confidence)||0;
       if(!/^[ABCDEXVF*]$/.test(letter)||confidence<85)break;
       cells.push({letter,confidence});
      }finally{crop.width=crop.height=0}
     }
    }finally{if(!signal?.aborted)await ocrRace(engine.worker.setParameters({tessedit_char_whitelist:''}),signal)}
    if(cells.length!==nums.length)continue;
    const candidate=best.lines.map((l,j)=>j===i+1?{...l,text:cells.map(c=>c.letter).join(' ')}:l);
    const profile=ocrTextProfile(candidate,true);
    if(profile.pairs>best.profile.pairs){
     best={...best,lines:candidate,profile,confidence:Math.min(...cells.map(c=>c.confidence),...numericWords.map(w=>w.confidence))};
     break;
    }
   }
  }
  return best;
 }finally{signal?.removeEventListener('abort',cancelRender);canvas.width=canvas.height=0;await new Promise(r=>setTimeout(r,0))}
}
// Photographs are wrapped in an ordinary one-page PDF. The existing review
// panel and document storage then preserve the page and its source reference.
async function photoAsPdf(file){
 if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size>20*1024*1024)throw Error('Use uma foto JPEG, PNG ou WebP de até 20 MB.');
 const img=await createImageBitmap(file),canvas=document.createElement('canvas');
 try{
  const scale=Math.min(1,2800/Math.max(img.width,img.height));
  canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
  const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
  const jpg=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.94));if(!jpg)throw Error('Não foi possível converter a foto.');
  const image=new Uint8Array(await jpg.arrayBuffer()),width=canvas.width,height=canvas.height,w=600,h=Math.round(w*height/width);
  const enc=new TextEncoder(),parts=[],offsets=[0];let len=0;
  const add=v=>{const bytes=typeof v==='string'?enc.encode(v):v;parts.push(bytes);len+=bytes.length};
  const obj=(n,body)=>{offsets[n]=len;add(n+' 0 obj\n'+body+'\nendobj\n')};
  add('%PDF-1.4\n');
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+w+' '+h+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  offsets[4]=len;add('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+image.length+' >>\nstream\n');add(image);add('\nendstream\nendobj\n');
  const command='q '+w+' 0 0 '+h+' 0 0 cm /Im0 Do Q';
  obj(5,'<< /Length '+enc.encode(command).length+' >>\nstream\n'+command+'\nendstream');
  const xref=len;add('xref\n0 6\n0000000000 65535 f \n'+offsets.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
  return new File(parts,file.name.replace(/\.[^.]+$/,'')+' (foto).pdf',{type:'application/pdf',lastModified:file.lastModified});
 }finally{img.close();canvas.width=canvas.height=0}
}
async function chooseOcrPhotos(files,key=false){
 if(draft?.busy||batchImport?.busy)return;
 const selected=Array.from(files||[]);if(!selected.length)return;
 try{
  if(selected.length>40)throw Error('Selecione até 40 fotos por lote.');
  const converted=[];for(const file of selected)converted.push(await photoAsPdf(file));
  if(key){selectedKeyFile=converted[0];const label=$('#key-file-label');if(label)label.textContent=selectedKeyFile.name}
  else choosePdfFiles(converted);
  toast(converted.length+' foto(s) pronta(s) para extração OCR.');
 }catch(e){toast(e.message)}
}

let pdfLibPromise, workerUrl, draft=null, selectedPdfFile=null, selectedKeyFile=null;
async function pdfLib(){if(!pdfLibPromise){pdfLibPromise=(async()=>{const moduleUrl=URL.createObjectURL(new Blob([b64toBytes(PDF_MODULE)],{type:'text/javascript'}));workerUrl=URL.createObjectURL(new Blob([b64toBytes(PDF_WORKER)],{type:'text/javascript'}));const lib=await import(moduleUrl);lib.GlobalWorkerOptions.workerSrc=workerUrl;return lib})();}return pdfLibPromise}
async function loadPDF(blob){const lib=await pdfLib();return lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),useSystemFonts:true,useWasm:false,isEvalSupported:false,enableXfa:false,useWorkerFetch:false}).promise}
function rowLines(items){let rows=[];const ts=items.filter(o=>o.str?.trim()&&!(/^licenciado para\b/i.test(o.str.trim())|| (Math.abs(o.transform[1])>Math.abs(o.transform[0])*.25&&/protegido por|licenciado para/i.test(o.str)))).map(o=>({text:o.str,x:o.transform[4],y:o.transform[5],w:o.width||0,h:Math.abs(o.transform[3])||10})).sort((a,b)=>b.y-a.y||a.x-b.x);
for(const t of ts){let row=rows.at(-1);if(!row||Math.abs(row.y-t.y)>Math.max(2,Math.min(4,t.h*.25))){row={y:t.y,items:[],h:t.h};rows.push(row)}row.items.push(t)}
for(const r of rows)r.items.sort((a,b)=>a.x-b.x);return rows}
// Recognize common exam labels, including "001 Instituto AOCP / ... / 2024"
// and numbered authorial blocks without a punctuation mark.
const qStart=/^(?:quest(?:[ãa]o|ão|ao)\s*(?:n[º°o.]?\s*)?(\d{1,4})\s*(?:[.)º°:\-–—]\s*)?(.*)|(?:q(?:uest)?\.?\s*)?(\d{1,4})\s*[.)º°:\-–—]\s*(.*))$/i;
const altStart=/^\s*(?:\(([ABCDE])\)|\[([ABCDE])\]|([ABCDE])\s*[.)\-–—:])\s*(.*)$/i;
const bareNum=/^\s*(\d{1,4})\s*$/;
function metadataHeader(text){
  // This is source metadata, not part of the question's statement.
  const m=text.match(/^(\d{1,4})\s+(?:(?:[\[(])\s*)?((?:Instituto\s+AOCP|AOCP|Cebraspe|CESPE|FGV|FCC|Vunesp|IBFC|Consulplan|Quadrix|IADES|IDECAN|Fundatec|Instituto\s+[^/]{1,45})(?:\s*[\])])?)\s*\/\s*(.+?)\s*\/\s*((?:19|20)\d{2})(?:\b.*)?$/i);
  if(m)return {n:Number(m[1]),rest:'',info:{board:m[2].replace(/[\])]/g,'').trim(),institution:m[3].trim(),year:m[4]}};
  const author=text.match(/^(\d{1,4})\s+(?:quest[ãa]o\s+autoral|quest[ãa]o\s+in[ée]dita|autoral|in[ée]dita)(?:\s+in[ée]dita)?\s*$/i);
  if(author)return {n:Number(author[1]),rest:'',info:{board:'Autoral'}};
  // Some exercise booklets place arbitrary board/year tags in a number header.
  const other=text.match(/^(\d{1,4})\s+(.+?)\s*\/\s*(.+?)\s*\/\s*((?:19|20)\d{2})\b(?:.*)$/);
  if(other&&other[2].length<50&&other[3].length<100&&/^(?:banca\s+|instituto\s+|[A-ZÁÉÍÓÚÇ]{2,12}$)/i.test(other[2]))return {n:Number(other[1]),rest:'',info:{board:other[2],institution:other[3],year:other[4]}};
  return null;
}
function recognizeStart(line){
  const header=metadataHeader(line);if(header)return header;
  // "01–60 Questões ..." is a range in the index, not a question.
  if(/^\d{1,4}\s*[-–—]\s*\d{1,4}(?:\s|$)/.test(line))return null;
  let m=line.match(qStart);return m?{n:Number(m[1]||m[3]),rest:(m[2]||m[4]||'').trim()}:null;
}
function joinItems(items){let out='',right=-Infinity;for(let item of items){if(out&&item.x-right>Math.max(1,item.h*.11)&&!out.endsWith(' ')&&!item.text.startsWith(' '))out+=' ';out+=item.text;right=Math.max(right,item.x+item.w)}return out.replace(/\s+/g,' ').trim()}
// Off-centre gutter detection: require strong evidence from both columns,
// and keep the old centre split unless a genuinely better gutter exists.
function pdfColumnGutter(rows,width,anchors,split){
 const mid=width*.5;
 if(split||anchors.length<4)return {split,gutter:mid};
 const evidence=at=>{
  let both=0,cross=0,left=0,right=0;
  for(const row of rows){
   const usable=row.items.filter(t=>t.text.trim().length>=3&&t.w>1);
   const l=usable.some(t=>t.x<at-5&&t.x+t.w<=at+4),r=usable.some(t=>t.x>=at-3&&t.x<width*.83);
   if(l)left++;if(r)right++;if(l&&r)both++;
   if(usable.some(t=>t.x<at-8&&t.x+t.w>at+8))cross++;
  }
  const al=anchors.filter(x=>x<at-width*.08).length,ar=anchors.filter(x=>x>=at-3&&x<width*.8).length;
  return {both,cross,left,right,al,ar,score:both*2+Math.min(left,right)*.4-cross*4};
 };
 const center=evidence(mid);let best={...center,at:mid};
 for(let f=.40;f<=.60;f+=.01){
  const at=width*f,e=evidence(at);
  if(e.left<6||e.right<6||e.both<4||e.cross>Math.max(2,rows.length*.06)||e.al<2||e.ar<2)continue;
  if(e.score>best.score+1)best={...e,at};
 }
 const improved=Math.abs(best.at-mid)>width*.015&&best.score>=center.score+6;
 return {split:split||improved,gutter:improved?best.at:mid};
}
function pageLines(items,width,page,height=842){const rows=rowLines(items.filter(o=>!(o.str&&/^\d{1,4}$/.test(o.str.trim())&&Math.abs(Number(o.str.trim())-page)<=5&&o.transform[5]<height*.15&&(o.transform[4]<width*.085||o.transform[4]>width*.90)&&!items.some(a=>/^[A-E]$/i.test(a.str?.trim())&&Math.abs(a.transform[5]-o.transform[5])<=3&&a.transform[4]>o.transform[4]&&a.transform[4]-o.transform[4]<width*.15))));let anchors=[];const judgmentPage=rows.some(r=>r.items.some(t=>/\bjulgue\b/i.test(t.text))&&/\bjulgue\b.{0,160}\bitens?\b/i.test(joinItems(r.items)));for(let r of rows){let seq=r.items;for(let i=0;i<seq.length;i++){if(recognizeStart(seq[i].text.trim())||judgmentPage&&/^\d{1,5}\s+[A-ZÀ-Ö]/.test(seq[i].text.trim())||(bareNum.test(seq[i].text.trim())&&seq[i].y>height*.10&&seq[i].y<height*.94&&seq[i].x>width*.07&&seq[i].x<width*.8&&(seq.length===1||seq.some(t=>t.x>width*.47&&bareNum.test(t.text.trim()))))||(/^quest[ãa]o$/i.test(seq[i].text.trim())&&seq[i+1]&&bareNum.test(seq[i+1].text)))anchors.push(seq[i].x)}}
let left=anchors.filter(x=>x<width*.35),right=anchors.filter(x=>x>width*.47&&x<width*.8),split=left.length>=1&&right.length>=1;
 // Text-heavy continuation pages can have no numbered anchors on one side.
 // Detect two aligned text columns, unless many text runs cross the gutter.
 if(!split&&rows.length>=12){
  let mid=width*.5,lc=0,rc=0,cross=0;
  for(let r of rows){let a=r.items.filter(t=>t.text.trim().length>=4);if(a.some(t=>t.x<width*.35))lc++;if(a.some(t=>t.x>=mid&&t.x<width*.65))rc++;if(a.some(t=>t.x<mid-12&&t.x+t.w>mid+12))cross++}
  split=lc>=6&&rc>=6&&cross<=Math.max(2,rows.length*.075);
 }
const layout=pdfColumnGutter(rows,width,anchors,split);split=layout.split;
const gutter=layout.gutter;
// Keep every pair on the same baseline in compact multi-column keys.
if(split&&rows.some(r=>quickHeading.test(joinItems(r.items))))split=false;
let groups=split?[rows.map(r=>({...r,items:r.items.filter(t=>t.x<gutter)})),rows.map(r=>({...r,items:r.items.filter(t=>t.x>=gutter)}))]:[rows];
let result=[];for(let group of groups){for(let r of group){if(!r.items.length)continue;let text=joinItems(r.items);if(text){
 let x=Math.min(...r.items.map(t=>t.x)),prev=result.at(-1);
 // A superscript/shifted marker near a footer can be emitted on its own
 // baseline while its text is 3–5 points higher. Restore reading order.
 if(prev&&prev.page===page&&prev.y>r.y&&prev.y-r.y<=5.7&&prev.x>x+5&&/^(?:\d{1,4}[.)]|[A-E][.)])$/i.test(text)){
   prev.text=text+' '+prev.text;prev.x=x;
 }else result.push({text,page,y:r.y,x,width,height,split})
}}}
return result}
async function extractPDF(pdf,progress=()=>{},options={}){
 let lines=[],pages=[],withText=0,engine=null,initFailed=false,ocrFailures=0;
 const ocrPages=[],ocrFailed=[],mode=options.ocrMode||'auto',signal=options.signal;
 const enabled=mode!=='off'&&typeof ocrAvailable==='function'&&ocrAvailable();
 try{
 for(let p=1;p<=pdf.numPages;p++){
  if(signal?.aborted)throw new DOMException('Extração cancelada.','AbortError');
  const page=await pdf.getPage(p);
  try{
   const view=page.getViewport({scale:1});let content;
   try{content=await page.getTextContent()}catch(e){if(!enabled)throw e;content={items:[]}}
   let l=options.keyMode?rowLines(content.items).map(r=>({text:joinItems(r.items),page:p,y:r.y,x:Math.min(...r.items.map(t=>t.x)),width:view.width,height:view.height})):pageLines(content.items,view.width,p,view.height);
   if(enabled&&shouldOcrPage(l,mode,!!options.keyMode)){
    if(initFailed)ocrFailed.push(p);
    else try{
     const notify=message=>progress(p-1,pdf.numPages,'OCR página '+p+' de '+pdf.numPages+' · '+message);
     if(!engine){notify('Carregando motor em português…');engine=await createLocalOcr(signal,notify)}
     const result=await recognizeOcrPage(page,p,view,engine,signal,notify,!!options.keyMode);
     const original=ocrTextProfile(l,!!options.keyMode),suspect=shouldOcrPage(l,'auto',!!options.keyMode);
     ocrFailures=0;
     if(result.lines.length&&result.confidence>=45&&(suspect||result.profile.quality>original.quality*1.12)){
      l=result.lines;ocrPages.push({page:p,confidence:result.confidence});
     }else if(suspect)ocrFailed.push(p);
    }catch(e){
     if(signal?.aborted||e.name==='AbortError')throw e;
     ocrFailed.push(p);ocrFailures++;initFailed=!engine||ocrFailures>=3;
     if(engine){await engine.stop();engine=null}
    }
   }
   pages.push(l);lines.push(...l);if(l.some(x=>x.text.length>5)||l.length>=2)withText++;
   progress(p,pdf.numPages);
  }finally{page.cleanup()}
 }
 return {lines,pages,withText,ocrPages,ocrFailed,ocrUnavailable:!enabled&&mode!=='off'};
 }finally{if(engine)await engine.stop()}
}
function ocrDraftWarnings(extracted,label='PDF'){
 const warnings=[];
 if(extracted.ocrPages?.length){const weak=extracted.ocrPages.filter(x=>x.confidence<85).length;
  warnings.push(label+': OCR local em '+extracted.ocrPages.length+' página(s)'+(weak?' ('+weak+' com confiança reduzida)':'')+'. Revise texto e gabaritos com o original.')}
 if(extracted.ocrFailed?.length)warnings.push(label+': '+extracted.ocrFailed.length+' página(s) sem leitura OCR segura ('+extracted.ocrFailed.slice(0,12).join(', ')+'). Confira o original. Se necessário, conecte-se para baixar o motor OCR ou tente o modo reforçado.');
 return warnings;
}
function flagOcrDraft(questions,extracted,keyMode=false){
 if(!extracted.ocrPages?.length)return;
 const pages=new Set(extracted.ocrPages.map(x=>x.page));
 const weak=new Set(extracted.ocrPages.filter(x=>x.confidence<85).map(x=>x.page));
 const ocrLines=extracted.lines.filter(l=>pages.has(l.page)),ocrKeyCandidates=analyzePdfKey(ocrLines,questions);
 const weakLines=extracted.lines.filter(l=>weak.has(l.page)),weakKeys=analyzePdfKey(weakLines,questions);
 for(const q of questions){
  const body=[...pages].some(p=>p>=q.page&&p<=(q.endPage||q.page)),keyCandidate=(!keyMode&&pages.has(q._keyPage))||!!ocrKeyCandidates.key[q.number]||ocrKeyCandidates.conflicts.includes(q.number)||ocrKeyCandidates.complex.includes(q.number);
  if(body||keyCandidate){q.confidence='low';q.reviewed=false;q.ocrIssue='Texto ou gabarito reconhecido por OCR. Confira com a fonte original.'}
  if(((!keyMode&&weak.has(q._keyPage))||weakKeys.key[q.number]||keyMode&&weak.size&&keyCandidate)&&q.answer){
   q.answer=null;q.keyIssue='Gabarito OCR de baixa confiança. Confirme manualmente.'
  }
 }
}

const keyHeader=/^(?:gabarito\s+r[áa]pido|gabaritos?(?:\s+(?:(?:oficia(?:l|is)|prelimina(?:r|res)|definitivos?|comentados?|fin(?:al|ais)|provis[óo]rios?)(?:\s+(?:oficia(?:l|is)|prelimina(?:r|res)|definitivos?|comentados?|fin(?:al|ais)))?|de\s+respostas|(?:e|com)\s+fundamentos?(?:\s+constitucional)?))?|respostas(?:\s+(?:corretas|oficiais))?)\s*[:\-–]?\s*$/i;
const keyHeaderLoose=/^\s*(?:gabaritos?|respostas corretas)(?:\s|[:\-–]|$)/i;
const answerSheet=/^(?:folha|cart[ãa]o|grade)\s+(?:de\s+)?respostas\s*$/i;
const sectionTitle=/^quest[õo]es\s+(?:adaptadas|in[ée]ditas|autorais|objetivas|comentadas)\s*$/i;
const navFooter=/^in[íi]cio\s*(?:[•·|]\s*)?quest[õo]es\s*(?:[•·|]\s*)?(?:folha|cart[ãa]o)\s+de\s+respostas\s*(?:[•·|]\s*)?gabarito(?:\s*(?:[•·|]\s*)?resumo e fontes)?(?:\s+\d+)?$/i;
function edgeSignature(l){
 if(!Number.isFinite(l.y)||!Number.isFinite(l.height)||!(l.y<l.height*.095||l.y>l.height*.91)||recognizeStart(l.text)||altStart.test(l.text)||keyHeader.test(l.text)||cardReviewTitle.test(l.text)||answerSheet.test(l.text))return '';
 return normalize(l.text).replace(/\d+/g,'#').replace(/\s+/g,' ').trim();
}
function cleanPdfLines(lines){
 const edges=new Map();
 for(const l of lines){let sig=edgeSignature(l);if(sig){if(!edges.has(sig))edges.set(sig,new Set());edges.get(sig).add(l.page)}}
 return lines.filter(l=>{let s=l.text.trim();if(!s||navFooter.test(s)||sectionTitle.test(s)||/^(p[áa]gina|folha)\s*\d+(?:\s*de\s*\d+)?$/i.test(s)||/^\d+\s*\/\s*\d+$/.test(s))return false;let sig=edgeSignature(l);return !sig||(edges.get(sig)?.size||0)<2});
}
// Answer tokens are normalized only when explicitly printed. Multi-answer
// language/version tables are never collapsed to a guessed answer.
const KEY_TOKEN='(?:ANULAD[AO]|ANUL\\.?|NUL[AO]|CANCELAD[AO]|INVALIDAD[AO]|CERTO|ERRADO|VERDADEIRO|FALSO|[ABCDEXVF]|\\*)';
function normalizeKeyToken(raw){
 let v=String(raw||'').trim().toUpperCase().replace(/^(?:LETRA|ALTERNATIVA)\s+/,'').replace(/^[\[(]\s*|\s*[\])]$/g,'').replace(/[.;]$/,'').trim();
 if(/^(?:ANULAD[AO]|ANUL|NUL[AO]|CANCELAD[AO]|INVALIDAD[AO]|X|\*)$/.test(v))return 'X';
 if(v==='VERDADEIRO'||v==='V')return 'CERTO';
 if(v==='FALSO'||v==='F')return 'ERRADO';
 return /^(?:[A-E]|CERTO|ERRADO)$/.test(v)?v:null;
}
function keyVariantInfo(line){
 const s=String(line||'').trim();
 // Explicit identifiers only. "Gabarito 1-A 2-B" is a response row,
 // not an exam identifier. In CNU, GABARITO 1 may coexist with PROVA 6.
 let m=s.match(/^GABARITO\s*(?:N[º°o.]?\s*)?[:–-]?\s*([0-9]{1,3}|[A-E])\s*$/i);
 if(m)return {value:m[1].toUpperCase(),priority:3,rest:''};
 m=s.match(/(?:^|\b)(?:TIPO|CADERNO|VERS[ÃA]O|MODELO)\s*[:–-]?\s*([0-9]{1,3}|[A-E])\b/i);
 if(m)return {value:m[1].toUpperCase(),priority:2,rest:s.slice(m.index+m[0].length).replace(/^\s*[:|–-]?\s*/,'')};
 m=s.match(/(?:^|[-–—:]\s*)PROVA\s*[:–-]?\s*([0-9]{1,3}|[A-E])\s*$/i);
 return m?{value:m[1].toUpperCase(),priority:1,rest:''}:null;
}
function analyzeKeyText(text,options={}){
 const lines=String(text||'').normalize('NFC').replace(/[\u00a0\u202f]/g,' ').replace(/[\u200b\u00ad]/g,'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 const expected=options.expected?new Set(options.expected.map(Number)):null,requestedVariant=options.variant?String(options.variant).toUpperCase():null;
 const observations=new Map(),versions=new Set(),complex=new Map();let variant=null,numberRow=null,numberRange=null,allowComments=!!options.allowComments,rank=1;
 const add=(n,raw)=>{
  n=Number(n);const v=normalizeKeyToken(raw);if(!Number.isInteger(n)||n<1||n>99999||!v)return;
  if(requestedVariant&&variant&&variant!==requestedVariant)return;
  const prev=observations.get(n);if(!prev||rank>prev.rank)observations.set(n,{rank,values:new Set([v])});else if(rank===prev.rank)prev.values.add(v);
 };
 const stripNumLabel=s=>s.replace(/^\s*(?:QUEST[ÃÕA]O(?:ES)?|QUEST[ÕO]ES|ITEM|ITENS|N[º°o.]|N[ÚU]MERO(?:S)?)(?:\s+(?:DA|DO|DAS|DOS)\s+(?:QUEST[ÃA]O|QUEST[ÕO]ES|ITEM|ITENS))?\s*[:|;]?\s*/i,'');
 const stripAnsLabel=s=>s.replace(/^\s*(?:GABARITOS?(?:\s+(?:OFICIAIS?|DEFINITIVOS?|PRELIMINARES?|FINAIS?))?|RESPOSTAS?(?:\s+CORRETAS?)?|LETRAS?|ALTERNATIVAS?)\s*[:|;]?\s*/i,'');
 const tokens=s=>s.replace(/^\|+|\|+$/g,'').split(/[\s|;,]+/).filter(Boolean);
 const numberTokens=s=>{let a=tokens(stripNumLabel(s));return a.length&&a.every(x=>/^\d{1,5}[.)]?$/.test(x))?a.map(x=>parseInt(x,10)):null};
 const answerTokens=s=>{let a=tokens(stripAnsLabel(s)),v=a.map(normalizeKeyToken);return a.length&&v.every(Boolean)?v:null};
 const pairPattern=new RegExp('(?:^|[\\s,;|])(?:(?:quest[ãa]o|item)\\s*(?:n[º°o.]?\\s*)?)?(\\d{1,5})\\s*(?:[.\\-–—:=)|;,]\\s*)?(?:(?:letra|alternativa|resposta|gabarito)\\s*[:=]?\\s+)?[\\[(]?\\s*('+KEY_TOKEN+')\\s*[\\])]?(?=$|[\\s,;|.])','gi');
 for(let i=0;i<lines.length;i++){
  let raw=lines[i],s=raw;
  if(/^\s*(?:gabaritos?|respostas?)\b/i.test(raw)){if(/\b(?:definitivos?|fin(?:al|ais))\b/i.test(raw))rank=2;else if(/\b(?:prelimina(?:r|res)|provis[óo]rios?)\b/i.test(raw))rank=0;}
  if(/fundamentos?|gabarito\s+(?:comentado|com\s+justifica)/i.test(raw)&&!/^\d/.test(raw))allowComments=true;
  const version=keyVariantInfo(raw);
  if(version&&!/^\d/.test(raw)){
   variant=version.value;versions.add(variant);numberRow=numberRange=null;
   s=version.rest;
   if(!s||!/^\d/.test(s))continue;
  }
  if(/^\s*(?:obs(?:erva[çc][ãa]o)?\.?|legenda|edital|aplica[çc][ãa]o|cargo|c[oó]digo|data|instru[çc][ãa]o)\s*[:.–-]?/i.test(s))continue;
  s=stripAnsLabel(s);
  // Multipart keys such as 468. 1.A/2.E cannot grade a single-choice
  // question. Mask the entire cell, including nested item numbers.
  s=s.replace(/(?:^|[\s|;,])(\d{1,5})\s*[.):–-]\s*1\s*[.)-]\s*[A-E](?:\s*\/\s*\d{1,2}\s*[.)-]\s*[A-E])+/gi,(full,n)=>{if(!requestedVariant||!variant||requestedVariant===variant)complex.set(+n,Math.max(complex.get(+n)??-1,rank));return ' ';}).trim();
  s=s.replace(/(?:^|[\s|;,])(\d{1,5})\s*[.):–-]?\s*[A-E](?:\s*\/\s*[A-E])+/gi,(full,n)=>{if(!requestedVariant||!variant||requestedVariant===variant)complex.set(+n,Math.max(complex.get(+n)??-1,rank));return ' ';}).trim();
  // Ranges printed with a matching count of answers, e.g. 21–25: A B ... .
  const range=s.match(/^(?:quest[õo]es\s+|itens\s+)?(\d{1,5})\s*(?:a|até|[-–—])\s*(\d{1,5})\s*[:|]?\s*(.*)$/i);
  if(range&&+range[2]>=+range[1]&&+range[2]-+range[1]<500){
   const n=+range[2]-+range[1]+1,v=answerTokens(range[3]);
   if(v&&v.length===n){v.forEach((a,j)=>add(+range[1]+j,a));numberRange=null;continue}
   if(!range[3]){numberRange={from:+range[1],count:n};numberRow=null;continue}
   // Some exported tables repeat the numbers after the range label.
   const explicit=[...range[3].matchAll(pairPattern)];
   if(explicit.length&&explicit.every(m=>+m[1]>=+range[1]&&+m[1]<=+range[2]))s=range[3];
  }
  let ns=numberTokens(s),as=answerTokens(s);
  if(ns){numberRow=ns;numberRange=null;continue}
  if(as&&(numberRow||numberRange)){
   const nums=numberRow||Array.from({length:numberRange.count},(_,j)=>numberRange.from+j);
   if(as.length===nums.length)as.forEach((a,j)=>add(nums[j],a));
   numberRow=numberRange=null;continue;
  }
  numberRow=numberRange=null;
  // Two answers in one row (English/Spanish or two exam versions). Keep
  // common answers, mark divergent ones; never select the first arbitrarily.
  const cells=tokens(stripNumLabel(s));
  if(!allowComments&&cells.length>=3&&/^\d{1,5}$/.test(cells[0])&&cells.slice(1).every(x=>normalizeKeyToken(x))){
   cells.slice(1).forEach(v=>add(cells[0],v));continue;
  }
  const hits=[...s.matchAll(pairPattern)];
  if(!hits.length)continue;
  // Require the entire row to be explicit number/answer pairs, except on a
  // known commented key or foundation table. Reject arbitrary prose hits.
  const rest=s.replace(pairPattern,' ').replace(/[\s|;,.:–—-]+/g,'');
  if(rest&&!allowComments)continue;
  if(rest&&allowComments&&!/^\s*(?:(?:quest[ãa]o|item)\s*)?\d{1,5}\s*[.\-–—:=)]?\s*(?:[\[(]?\s*[ABCDEX]|CERTO|ERRADO|ANUL)/i.test(s))continue;
  for(const [j,m] of hits.entries()){if(rest&&allowComments&&j>0&&!(m[1].length===hits[0][1].length&&m[1].length>=3))continue;add(m[1],m[2]);}
 }
 const key={},conflicts=[],unmatched=[];
 for(const [n,entry] of observations){const {rank:level,values}=entry;
  if(complex.has(n)&&complex.get(n)<level)complex.delete(n);
  if(values.size>1||complex.has(n)){conflicts.push(n);continue}
  key[n]=[...values][0];if(expected&&!expected.has(n))unmatched.push(n);
 }
 if(requestedVariant&&versions.size&&!versions.has(requestedVariant)){for(const n of Object.keys(key))delete key[n];}
 return {key,complex:[...complex.keys()].sort((a,b)=>a-b),conflicts:conflicts.sort((a,b)=>a-b),unmatched:unmatched.sort((a,b)=>a-b),versions:[...versions],variant:requestedVariant&&versions.has(requestedVariant)?requestedVariant:null};
}
function keyFromText(text,options={}){
 const report=analyzeKeyText(text,options);
 // Keep legacy plain-object API and allow import diagnostics to read conflicts.
 Object.defineProperty(report.key,'_report',{value:report,enumerable:false});
 return report.key;
}
function keyFromPdfLines(lines,options={}){
 // Full-width row ordering on a key PDF preserves horizontal matrices and
 // columns of pairs; page-local headings remain available for variant detection.
 return keyFromText(lines.map(l=>l.text).join('\n'),options);
}
// Tables with "Nº Letra Fundamento" can have multiple question columns.
// Capture source references from each cell without inventing explanations.
function keyReferences(lines){
 let refs={};if(!lines.some(s=>/fundamentos?/i.test(s)))return refs;
 for(let s of lines){
   if(!/^\s*\d{1,4}\s+[ABCDE]\b/i.test(s))continue;
   let matches=[...s.matchAll(/(?:^|\s)(\d{1,4})\s+([ABCDE])(?=\s|$)/g)];
   for(let i=0;i<matches.length;i++){let m=matches[i],start=m.index+m[0].length,end=matches[i+1]?.index??s.length,ref=s.slice(start,end).trim();if(ref&&!/^(?:\d+|[ABCDE])$/.test(ref))refs[Number(m[1])]=ref;}
 }
 return refs;
}
function useKey(q,v){if(!v)return null;v=String(v).toUpperCase().trim();v=normalizeKeyToken(v)||v;if(v==='X'||/^(?:ANUL|NUL)/.test(v))return 'X';if(q.type==='TF'){if(v==='CERTO'||v==='C')return 'A';if(v==='ERRADO'||v==='E')return 'B';if(v==='A'||v==='B')return v;return null}return keys.includes(v)&&q.alternatives.some(a=>a.label===v&&a.content.trim())?v:null}
function parseQuestionsStandard(lines,metadata={},filename=''){
 let questions=[],current=null,active=null,keyLines=[],keyGeometry=[],inKey=false,bodyLines=[];
 const sectioned=annotateSections(lines);
 const docInfo=inferDocumentInfo(lines,filename);
 const fileHint=fileSection(filename);
 let clean=cleanPdfLines(sectioned);
 // A blank answer sheet is not a list of questions or a gabarito.
 const blankPages=new Set(clean.filter(l=>answerSheet.test(l.text)).map(l=>l.page));
 const maxPage=clean.reduce((m,l)=>Math.max(m,l.page),1);
 for(let line of clean){
   if((keyHeader.test(line.text)||reviewHeading(line))||(/^gabarito\s*[:\-]/i.test(line.text)&&line.page>=maxPage-1)){inKey=true;keyLines.push(line.text);keyGeometry.push(line);continue}
   if(inKey){keyLines.push(line.text);keyGeometry.push(line);continue}
   if(blankPages.has(line.page)||line.sectionHeading)continue;
   bodyLines.push(line);
 }
 function finish(){if(!current)return;current.statement=current.statement.trim();current.alternatives=current.alternatives.map(a=>({...a,content:a.content.trim()}));const present=current.alternatives.filter(a=>a.content);if(present.length===2&&present.every(a=>/^(certo|errado)$/i.test(a.content))){current.type='TF'}else if(current.type==='TF'&&!present.length){current.alternatives=[{label:'A',content:'Certo'},{label:'B',content:'Errado'}]}else if(current.type==='TF'&&present.length>2){current.type='MC'}
 current.confidence=current.statement.length>=8&&(current.type==='TF'||current.alternatives.filter(a=>a.content).length>=4)?'high':'low';questions.push(current);current=null;active=null}
 const linesToProcess=[];
 for(let ln of bodyLines){
   const text=ln.text.trim();if(!text)continue;
   // Split inline alternatives only when there are several markers or a marker
   // at the beginning. A legal citation like "art. 5º, alínea A)" is not an option.
   let found=[...text.matchAll(/(?:^|\s)(?:\([ABCDE]\)|\[[ABCDE]\]|[ABCDE][.)])(?=\s|$)/g)];
   let pieces=found.length>=2?text.split(/\s+(?=\([ABCDE]\)\s*|\[[ABCDE]\]\s*|[ABCDE][.)]\s+)/g):[text];
   for(let piece of pieces)linesToProcess.push({...ln,text:piece});
 }
 for(let i=0;i<linesToProcess.length;i++){
   let l=linesToProcess[i],s=l.text;
   let start=recognizeStart(s);
   // Number on its own line, or padded number followed by an enunciado.
   if(!start&&bareNum.test(s)&&(!current||active||current.statement.length>15)){
     const n=Number(s),next=linesToProcess[i+1];if(next&&next.page===l.page&&next.text.length>=8&&n>0&&(!current||n===Number(current.number)+1))start={n,rest:''}
   }
   if(!start){let m=s.match(/^(0\d{1,3})\s+([^\d\s].{7,})$/);if(m&&(!current||Number(m[1])===Number(current.number)+1)&&!(/^(?:quest[õo]es|gabarito|folha de respostas)\b/i.test(m[2]))&&linesToProcess.slice(i+1,i+12).some(x=>altStart.test(x.text)))start={n:Number(m[1]),rest:m[2]};}
   if(start&&start.n>0&&start.n<10000){
     let plausible=!current||active||!current.statement||start.n===Number(current.number)+1||/^quest/i.test(s)||start.info;
     if(plausible){
       finish();
       let info={...(start.info||{})};for(let k of Object.keys(info))if(metadata[k])delete info[k];
       current=qBase({...metadata,...info,sourceSection:l.sectionContext||null,number:start.n,statement:start.rest,page:l.page,endPage:l.page,confidence:'low',type:metadata.type==='TF'?'TF':'MC'});active=null;continue
     }
   }
   if(!current)continue;current.endPage=l.page;let a=s.match(altStart);if(a){let label=(a[1]||a[2]||a[3]).toUpperCase(),content=a[4]||'';active=label;let alt=current.alternatives.find(x=>x.label===label);if(alt)alt.content+=(alt.content?'\n':'')+content;continue}
   if(/^(?:\(\s*\)\s*)?(certo|errado)\s*$/i.test(s)){current.type='TF';let label=/certo/i.test(s)?'A':'B';current.alternatives.find(a=>a.label===label).content=label==='A'?'Certo':'Errado';active=label;continue}
   if(active){const alt=current.alternatives.find(a=>a.label===active);if(alt)alt.content+=(alt.content?'\n':'')+s}else current.statement+=(current.statement?'\n':'')+s;
 }
 finish();
 let report=keyGeometry.some(reviewHeading)?analyzePdfKey(keyGeometry,questions,proofVariant(lines)):analyzeKeyText(keyLines.join('\n'),{variant:proofVariant(lines),allowComments:keyLines.some(l=>/fundamento|comentado/i.test(l))}),key=report.key,references=keyReferences(keyLines);
 for(let q of questions){q.answer=useKey(q,key[q.number]);if(q.answer&&report.pages?.[q.number])q._keyPage=report.pages[q.number];if(q.answer&&!q.explanation){if(report.comments?.[q.number])q.explanation=report.comments[q.number];else if(references[q.number])q.explanation='Fundamento indicado no gabarito do PDF: '+references[q.number];}assignClassification(q,q.sourceSection,docInfo,fileHint);}
 initialKeyIssues(questions,report);return {questions,key,bodyLines,docInfo,fileHint,keyReport:report}
}
// Long workbooks: verify numbered question starts against option evidence,
// preserve interleaved comments, and distinguish answer-only tables from questions.
function numberedAnswer(s){
 const m=s.match(/^\s*(\d{1,4})\s*[.)\-–:]?\s*(?:resposta|gabarito)\s*[:.\-–]?\s*(ANULAD[AO]|NUL[AO]|CERTO|ERRADO|[ABCDEX])\b\s*(.*)$/i);
 return m?{n:+m[1],v:/^(?:anul|nul)/i.test(m[2])?'X':m[2].toUpperCase(),tail:m[3]}:null;
}
function longStart(s){
 if(numberedAnswer(s)||/^\d[.,]\d{3}\s+exerc[ií]cios/i.test(s))return null;
 // Some PDFs place the printed page number immediately before a question.
 let m=s.match(/^\s*\d{1,3}\s+(\d{2,4})\s*[.)]\s*(.*)$/);
 if(m)return {n:+m[1],rest:m[2],noisy:true};
 m=s.match(/^\s*(\d{1,4})\s*[.)]\s*(.*)$/);
 return m?{n:+m[1],rest:m[2]}:metadataHeader(s)||(/^quest[ãa]o\s/i.test(s)?recognizeStart(s):null);
}
function longOptionPieces(s){
 const first=s.match(altStart);if(!first)return [{text:s}];
 const marker=first[1]?'paren':first[2]?'bracket':s.match(/^\s*[A-E]\s*([.)\-–—:])/i)?.[1];
 let re=marker==='paren'?/(?:^|\s)\(([A-E])\)\s*/gi:marker==='bracket'?/(?:^|\s)\[([A-E])\]\s*/gi:marker===')'?/(?:^|\s)([A-E])\)\s*/gi:marker==='.'?/(?:^|\s)([A-E])\.\s*/gi:null;
 if(!re)return [{label:(first[1]||first[2]||first[3]).toUpperCase(),text:first[4]||''}];
 let hits=[...s.matchAll(re)],seen=new Set(),chosen=[];
 for(let m of hits){let label=m[1].toUpperCase();if(seen.has(label))continue;seen.add(label);chosen.push(m)}
 return chosen.map((m,i)=>({label:m[1].toUpperCase(),text:s.slice(m.index+m[0].length,chosen[i+1]?.index??s.length).trim()}));
}
function rangeInstruction(s){
 let m=s.match(/^(?:\(?BASE\s+PARA\s+QUEST[ÕO]ES|QUEST[ÕO]ES|(?:nas|para\s+as|responda\s+às|responda\s+as)\s+quest[õo]es(?:\s+de)?(?:\s+n(?:[º°o.]|[úu]meros?)?)?)\s*(\d{1,4})\s*(?:a|até|[-–—])\s*(\d{1,4})\b/i);
 return m?{from:+m[1],to:+m[2]}:null;
}
function isLongWorkbook(lines){
 let n=0,a=0;
 for(let l of lines){if(numberedAnswer(l.text))a++;else if(longStart(l.text))n++;if(a>=3||n>=130)return true}
 return false;
}
function parseLongQuestions(lines,metadata={},filename=''){
 const docInfo=inferDocumentInfo(lines,filename),fileHint=fileSection(filename);
 const cleaned=cleanPdfLines(lines).filter(l=>!/^\d[.,]\d{3}\s+exerc[ií]cios/i.test(l.text)&&!/^licenciado para\b/i.test(l.text)&&!(/^\d{1,4}$/.test(l.text)&&l.y<l.height*.10));
 const key={},comments={},questions=[],keyLines=[],keyConflicts=new Set(),complexKeys=new Set();
 let firstTable=-1,section=null,passage=null,shared=null,current=null,active=null,last=0,comment=null,inAnswers=false;
 const hasInterleaved=cleaned.some(l=>numberedAnswer(l.text));
 // A final table is recognized independently of numbered answer paragraphs.
 for(let i=0;i<cleaned.length;i++){
  let s=cleaned[i].text;if(!keyHeader.test(s)||/^respostas/i.test(s))continue;
  let scan=cleaned.slice(i+1,i+25).map(l=>l.text).join('\n');
  if(Object.keys(keyFromText(scan)).length>=5&&!cleaned.slice(i+1,i+12).some(l=>numberedAnswer(l.text))){firstTable=i;break}
 }
 if(firstTable>=0){keyLines.push(...cleaned.slice(firstTable+1).map(l=>l.text));const report=analyzeKeyText(keyLines.join('\n'),{variant:proofVariant(lines),allowComments:/fundamento|comentado/i.test(cleaned[firstTable].text)});Object.assign(key,report.key);report.conflicts.forEach(n=>keyConflicts.add(n));report.complex.forEach(n=>complexKeys.add(n));}
 for(let l of cleaned){let a=numberedAnswer(l.text);if(a){if(key[a.n]&&key[a.n]!==a.v)keyConflicts.add(a.n);else key[a.n]=a.v}}
 for(const n of [...keyConflicts,...complexKeys])delete key[n];
 const lastIndex=firstTable>=0?firstTable:cleaned.length;
 const starts=cleaned.map(l=>longStart(l.text));
 function evidence(i,n){
  const labels=new Set();let first=-1;
  for(let j=i+1;j<Math.min(lastIndex,i+100);j++){
   let s=cleaned[j].text,a=starts[j];
   if(numberedAnswer(s)||keyHeader.test(s)||(/^TEXTO\s+\d+/i.test(s)&&j>i+1))break;
   if(a&&a.n!==n&&a.n>=last+1&&a.n<=n+4&&!labels.size)break;
   for(let p of longOptionPieces(s))if(p.label){if(first<0)first=j;labels.add(p.label)}
   if(labels.size>=2)return true;
   if(a&&a.n===n+1&&first>=0)break;
  }
  return false;
 }
 function finish(){
  if(!current)return;
  current.statement=current.statement.trim();current.alternatives=current.alternatives.map(a=>({...a,content:a.content.trim()}));
  if(shared&&current.number>=shared.from&&current.number<=shared.to&&shared.text.trim())current.statement=shared.text.trim()+(current.statement?'\n\n'+current.statement:'');
  if(!current.statement)current.requiresStatement=true;
  const present=current.alternatives.filter(a=>a.content);
  if(present.length===2&&present.every(a=>/^(certo|errado)$/i.test(a.content)))current.type='TF';
  current.confidence=current.statement.length>=8&&present.length>=4?'high':'low';
  questions.push(current);current=null;active=null;
 }
 function flushComment(){if(comment){comments[comment.n]=(comments[comment.n]||'')+(comments[comment.n]?'\n':'')+comment.text.trim();comment=null}}
 function append(s,l){
  if(!current)return;
  current.endPage=l.page;
  if(active){let a=current.alternatives.find(x=>x.label===active);if(a)a.content+=(a.content?'\n':'')+s}
  else current.statement+=(current.statement?'\n':'')+s;
 }
 for(let i=0;i<lastIndex;i++){
  let l=cleaned[i],s=l.text.trim(),a=numberedAnswer(s),st=starts[i],ri=rangeInstruction(s);
  if(a){finish();flushComment();passage=null;inAnswers=true;comment={n:a.n,text:a.tail.replace(/^coment[áa]rio\s*:\s*/i,'')};continue}
  if(keyHeader.test(s)){finish();flushComment();inAnswers=true;continue}
  // Short, source-labelled, all-uppercase discipline headings.
  let following=cleaned[i+1]?.text||'';
  if(/^DIREITOS HUMANOS E$/i.test(s)&&/^LEGISLA[CÇ][ÃA]O EXTRAVAGANTE$/i.test(following)){
   finish();flushComment();section={subject:'Direitos Humanos',label:s+' '+following};inAnswers=false;passage=null;i++;continue;
  }
  if(s===s.toUpperCase()&&/^(?:DOS CRIMES NO ESTATUTO|LEI(?: ESTADUAL)? (?:N[.º°O]?\s*)?\d|S[ÚU]MULAS, JURISPRUD[ÊE]NCIA)/i.test(s)&&!st){
   finish();flushComment();section={subject:'Legislação Extravagante',label:s,topic:s};inAnswers=false;passage=null;continue;
  }
  let sec=detectSection(s);
  if(sec&&s===s.toUpperCase()&&!altStart.test(s)&&!st){finish();flushComment();section=sec;inAnswers=false;passage=null;continue}
  if(/^TEXTO\s+\d{1,4}\s*[:.]?$/i.test(s)){
   finish();flushComment();inAnswers=false;passage={text:s,from:null,to:null};continue;
  }
  if(ri){
   if(ri.to>=ri.from&&ri.to-ri.from<=200&&ri.to>=last+1){
    finish();flushComment();inAnswers=false;
    if(passage&&/^\(?BASE/i.test(s)){passage.from=ri.from;passage.to=ri.to;continue}
    if(passage&&/^QUEST[ÕO]ES/i.test(s)){shared={from:ri.from,to:ri.to,text:passage.text};passage=null;continue}
    if(!/^QUEST[ÕO]ES\s+\d/i.test(s)){passage={...ri,text:s};continue}
    if(passage){shared={...ri,text:passage.text};passage=null}
    continue;
   }
  }
  let expected=last+1,valid=st&&st.n>last&&st.n<=expected+(last?12:4)&&(!st.noisy||st.n===expected)&&!(/^(?:resposta|coment[áa]rio)\b/i.test(st.rest))&&evidence(i,st.n);
  if(valid){
   finish();flushComment();inAnswers=false;
   if(passage){if(passage.from!==null&&passage.from!==undefined)shared={from:passage.from,to:passage.to,text:passage.text};passage=null}
   let info={...(st.info||{})};for(let k of Object.keys(info))if(metadata[k])delete info[k];
   current=qBase({...metadata,...info,sourceSection:section,number:st.n,statement:st.rest,page:l.page,endPage:l.page,confidence:'low',type:metadata.type==='TF'?'TF':'MC'});
   last=st.n;continue;
  }
  if(passage){passage.text+=(passage.text?'\n':'')+s;continue}
  if(inAnswers){if(comment)comment.text+=(comment.text?'\n':'')+s.replace(/^coment[áa]rio\s*:\s*/i,'');continue}
  if(!current)continue;
  let pieces=longOptionPieces(s);
  if(pieces.some(p=>p.label)){
   if(hasInterleaved&&pieces[0].label==='A'&&current.alternatives.every(x=>x.content.trim())&&active==='E'&&l.page>current.page){
    const missing=last+1;let order=[],j=i;
    for(;j<Math.min(lastIndex,i+45);j++){const t=cleaned[j].text;if(j>i&&(numberedAnswer(t)||keyHeader.test(t)||starts[j]))break;for(const p of longOptionPieces(t))if(p.label)order.push(p.label);if(order.join('')==='ABCDE')break;if(order.length>5)break;}
    finish();
    if(key[missing]&&order.join('')==='ABCDE'){
     current=qBase({...metadata,sourceSection:section,number:missing,statement:'',page:l.page,endPage:l.page,confidence:'low',requiresStatement:true});last=missing;
    }else continue;
   }
   current.endPage=l.page;for(let p of pieces){if(!p.label){append(p.text,l);continue}active=p.label;let alt=current.alternatives.find(x=>x.label===active);if(alt)alt.content+=(alt.content?'\n':'')+p.text}continue}
  append(s,l);
 }
 finish();flushComment();
 let refs=keyReferences(keyLines);
 for(let q of questions){
  q.answer=useKey(q,key[q.number]);if(keyConflicts.has(q.number))q.keyIssue='Gabaritos divergentes no documento.';if(complexKeys.has(q.number))q.keyIssue='Gabarito com vários subitens; requer revisão manual.';if(!q.answer)q.confidence='low';if(comments[q.number])q.explanation=comments[q.number];
  else if(refs[q.number]&&q.answer)q.explanation='Fundamento indicado no gabarito do PDF: '+refs[q.number];
  assignClassification(q,q.sourceSection,docInfo,fileHint);
 }
 return {questions,key,bodyLines:cleaned.slice(0,lastIndex),docInfo,fileHint,large:true,keyReport:{key,conflicts:[...keyConflicts],complex:[...complexKeys]}}
}
// Exercise cards with explicit adapted/original labels and a separate review
// table: the answer letter is vertically centred, while the printed answer
// and comment are aligned in the text column. Use geometry, not reading order.
function cardWorkbookHeader(text){
 const printed=text.match(/^(\d{1,4})\s+(?:quest[ãa]o\s+)?adaptad[ao]\s*[•·|–—-]\s*(.+)$/i);
 if(printed){
  const [origin,...tags]=printed[2].split(/\s*[•·|]\s*/),[exam,institution]=origin.split(/\s*\/\s*/);
  return {n:+printed[1],info:{board:boardFrom(exam)||exam,institution:institution||'',year:tags.find(t=>/^(19|20)\d{2}$/.test(t))||'',sourceRef:'Adaptada — '+printed[2]}};
 }
 if(/^\d{1,4}\s+(?:quest[ãa]o\s+)?in[ée]dita$/i.test(text))return metadataHeader(text);
 const author=text.match(/^(\d{1,4})\s+(?:treino|quest[ãa]o)\s+autoral\s+in[ée]dit[ao]$/i);
 if(author)return {n:+author[1],info:{board:'Autoral'}};
 const header=text.match(/^(\d{1,4})\s+(.+?)\s*›?\s+adaptada$/i);
 if(!header)return null;
 const m=header[2].trim().match(/^(.+?)\s*\/\s*(.+?)\s*(?:\/\s*|\s+)((?:19|20)\d{2})(?:\s*\/\s*(.+?))?\s*›?$/);
 if(!m)return null;
 const board=boardFrom(m[1]);if(!board)return null;
 return {n:+header[1],info:{board,institution:m[2].trim(),year:m[3],sourceRef:'Adaptada'+(m[4]?' — '+m[4].trim():'')}};
}
// A running header can combine the course name and the key label on one line.
function reviewHeading(l){
 return cardReviewTitle.test(l.text)||(l.y>l.height*.9&&/\sGABARITO COMENTADO(?:S)?\s*$/u.test(l.text)&&!navFooter.test(l.text));
}
const quickHeading=/^gabarito\s+r[áa]pido\s*[:.–-]?$/i;
const cardReviewTitle=/^gabarito\s+(?:e revis[ãa]o(?: r[áa]pida)?|com revis[ãa]o(?: r[áa]pida)?(?: e fundamentos?(?: legal| legais)?)?|comentado(?:s)?(?: e fundamentos?(?: legal| legais)?)?)\s*[:.]?$/i;
// A table may have only number + letter on the baseline, or number + letter
// + a printed answer in the *same* row. The latter is not a compact key.
// Constrain to the explicit review heading, aligned left column and expected
// question numbering before allowing text after a letter.
function cardWorkbookKey(pages,questions){
 const found=new Map(),ambiguous=new Set(),complex=new Set();
 for(const ls of pages){
  const title=ls.find(reviewHeading);
  if(!title)continue;
  const anchors=ls.flatMap(l=>{
   if(!Number.isFinite(l.y)||!Number.isFinite(l.x)||l.y>=title.y||navFooter.test(l.text))return [];
   const m=l.text.match(/^\s*(\d{1,5})\s*[.)]?\s+([A-E]|X|ANULAD[AO]|NUL[AO])(?=\s|$)(?:\s+(.*))?$/i);
   if(!m||!questions.has(+m[1]))return [];
   const tail=(m[3]||'').trim();
   // Explicit multi-answer rows remain unresolved. A full row of independent
   // pairs belongs to the existing matrix parser, not this table reader.
   if(/^(?:[\/;,|]\s*[A-E]\b|[A-E](?:\s*[\/;,|]\s*[A-E]|\s+[A-E])*\s*$|(?:\d+\s*[-.)]?\s+[A-E]\s*)+$)/i.test(tail)){
    if(!/^\d/.test(tail))complex.add(+m[1]);
    return [];
   }
   return [{...l,n:+m[1],answer:normalizeKeyToken(m[2]),tail}];
  }).sort((a,b)=>b.y-a.y);
  if(!anchors.length)continue;
  // Pick the most populated left alignment rather than an isolated numeric
  // artifact at the page margin. Require a plausible text column for tails.
  const groups=anchors.map(a=>anchors.filter(b=>Math.abs(b.x-a.x)<8));
  const rows=groups.sort((a,b)=>b.length-a.length||a[0].x-b[0].x)[0];
  for(let i=0;i<rows.length;i++){
   const a=rows[i],next=rows[i+1],q=questions.get(a.n);
   const top=a.y+(a.tail?0:8),bottom=next?next.y+(next.tail?0:8):0;
   const cell=ls.filter(l=>l.x>a.x+20&&l.y>l.height*.045&&l.y<=top&&l.y>bottom&&!navFooter.test(l.text)&&!cardReviewTitle.test(l.text)).sort((x,y)=>y.y-x.y);
   // A numbered line with trailing prose is accepted in an actual table:
   // another aligned numbered row, or an indented comment below it.
   if(a.tail&&rows.length<2&&!cell.length)continue;
   let full=cell.map(l=>l.text).join(' ').replace(/\s+/g,' ').trim();
   const answer=q?.alternatives?.find(x=>x.label===a.answer)?.content?.replace(/\s+/g,' ').trim()||'';
   let explanation=full||a.tail;
   // For inline rows the trailing title may be truncated; the full comment
   // is in the right column below it. Never invent the missing ending.
   const combined=[a.tail,full].filter(Boolean).join(' ');
   if(answer&&combined.startsWith(answer+' '))explanation=combined.slice(answer.length).trim();
   if(found.has(a.n)&&found.get(a.n).answer!==a.answer)ambiguous.add(a.n);
   else if(!found.has(a.n))found.set(a.n,{answer:a.answer,explanation,page:a.page});
  }
 }
 for(const n of [...ambiguous,...complex])found.delete(n);
 return {entries:found,conflicts:[...ambiguous],complex:[...complex]};
}
function pdfReviewTableReport(lines,questions){
 const pages=new Map();
 for(const l of lines){if(!pages.has(l.page))pages.set(l.page,[]);pages.get(l.page).push(l)}
 const byNumber=new Map(questions.map(q=>[q.number,q]));
 const table=cardWorkbookKey([...pages.values()],byNumber);
 return {...table,key:Object.fromEntries([...table.entries].map(([n,r])=>[n,r.answer]))};
}
// Use the same structured review reader for a separate answer-key PDF.
// Other key formats and version selection continue through the text parser.
function includeQuickPages(lines,keyPages){
 if(lines.some(l=>quickHeading.test(l.text))){
  const continuations=new Map(),sheets=new Set(lines.filter(l=>answerSheet.test(l.text)).map(l=>l.page));
  for(const l of lines)if(/^(?:\d{1,5}\s+[A-EX]\s*)+$/i.test(l.text))continuations.set(l.page,(continuations.get(l.page)||0)+1);
  for(const [page,count] of continuations)if(!sheets.has(page)&&count>=2&&keyPages.has(page-1))keyPages.add(page);
 }
}
function analyzePdfKey(lines,questions,variant=null){
 const text=lines.map(l=>l.text).join('\n'),expected=questions.map(q=>q.number);
 const base=analyzeKeyText(text,{variant,expected});
 // A separate multi-version exam must retain the established variant logic.
 if(base.versions.length>1||variant&&base.versions.length&&!base.versions.includes(String(variant).toUpperCase()))return base;
 const table=pdfReviewTableReport(lines,questions);
 if(!table.entries.size&&!table.conflicts.length&&!table.complex.length)return base;
 // Once an explicit review table is detected, do not read incidental pairs
 // from its summary, cover or blank answer sheet as contradictory keys.
 const keyPages=new Set(lines.filter(l=>reviewHeading(l)||keyHeader.test(l.text)).map(l=>l.page));
 includeQuickPages(lines,keyPages);
 const inside=analyzeKeyText(lines.filter(l=>keyPages.has(l.page)).map(l=>l.text).join('\n'),{variant,expected});
 const key={...inside.key},conflicts=new Set([...inside.conflicts,...table.conflicts]),complex=new Set([...inside.complex,...table.complex]);
 for(const [n,v] of Object.entries(table.key)){if(key[n]&&key[n]!==v)conflicts.add(+n);else key[n]=v}
 for(const n of [...conflicts,...complex])delete key[n];
 return {...inside,key,conflicts:[...conflicts],complex:[...complex],comments:Object.fromEntries([...table.entries].map(([n,r])=>[n,r.explanation])),pages:Object.fromEntries([...table.entries].map(([n,r])=>[n,r.page]))};
}
function parseCardWorkbook(lines,metadata={},filename=''){
 // Require actual card headers and a real review/answer-sheet section, not
 // simply a filename or a number mentioned in a table of contents.
 const pages=new Map();
 for(const l of lines){if(!pages.has(l.page))pages.set(l.page,[]);pages.get(l.page).push(l)}
 if(!lines.some(l=>reviewHeading(l)||quickHeading.test(l.text)))return null;
 const headings=lines.filter(l=>reviewHeading(l)||quickHeading.test(l.text)||answerSheet.test(l.text));
 const stop=Math.min(...headings.map(l=>l.page));
 if(!Number.isFinite(stop)||stop<=1)return null;
 const candidates=lines.filter(l=>l.page<stop&&cardWorkbookHeader(l.text));
 if(candidates.length<2||new Set(candidates.map(l=>cardWorkbookHeader(l.text).n)).size!==candidates.length)return null;
 const hint=workbookSubjectHint(lines,filename);
 const docInfo=inferDocumentInfo(lines,filename),fileHint=hint||fileSection(filename);
 // The cover describes a collection, not the original institution of every
 // adapted exercise. Do not assign PMPE/AOCP as provenance of authorial items.
 const clean=cleanPdfLines(lines),questions=[];
 const sections=new Map(),skip=new Set();
 for(const [page,ls] of pages){
  const first=ls.findIndex(l=>cardWorkbookHeader(l.text));if(first<0)continue;
  const top=ls.slice(0,first).filter(l=>l.y>l.height*.86);
  const label=top.find(l=>/^(Direitos sociais|Nacionalidade|Direitos pol[íi]ticos)$/i.test(l.text));
  if(label&&top.some(l=>/direito constitucional/i.test(l.text))){
   sections.set(page,{subject:'Direito Constitucional',topic:'Direitos e garantias fundamentais',subtopic:label.text,label:label.text});
   for(const l of top)if(l===label||/^Arts?\.\s*\d.*quest[õo]es$/i.test(l.text)||/direito constitucional/i.test(l.text))skip.add(l);
  }
 }
 let current=null,active=null;
 for(const l of clean){
  if(l.page>=stop)break;
  if(skip.has(l))continue;
  const head=cardWorkbookHeader(l.text);
  if(head){
   const section=sections.get(l.page)||hint;
   current=qBase({...head.info,...metadata,number:head.n,statement:'',type:'MC',page:l.page,endPage:l.page,sourceSection:section,confidence:'low'});
   questions.push(current);active=null;continue;
  }
  if(!current)continue;
  if(navFooter.test(l.text)||sectionTitle.test(l.text)||hint&&((l.y>l.height*.86&&cleanClass(l.text)===cleanClass(hint.topic))||cleanClass(l.text)===cleanClass(hint.label))||l.y>l.height*.91&&/\b(?:questoes|caderno|complemento)\b/.test(cleanClass(l.text)))continue;
  current.endPage=l.page;
  const m=l.text.match(altStart);
  if(m){active=(m[1]||m[2]||m[3]).toUpperCase();const a=current.alternatives.find(a=>a.label===active);a.content+=(a.content?'\n':'')+m[4];}
  else if(active){const a=current.alternatives.find(a=>a.label===active);a.content+=(a.content?'\n':'')+l.text;}
  else current.statement+=(current.statement?'\n':'')+l.text;
 }
 // Strong positive evidence only; other PDF formats retain the previous parser.
 if(questions.length!==candidates.length||questions.filter(q=>q.statement.trim()&&q.alternatives.filter(a=>a.content.trim()).length>=4).length<questions.length*.75)return null;
 // Read the entire quick-key page even when a column split moved its title.
 const keyPages=new Set(headings.filter(l=>!answerSheet.test(l.text)).map(l=>l.page));
 // Some exports continue the compact table without repeating its title.
 includeQuickPages(lines,keyPages);
 const report=analyzePdfKey(lines.filter(l=>keyPages.has(l.page)),questions,proofVariant(lines));
 const {key,conflicts,complex}=report;
 for(const q of questions){
  q.answer=useKey(q,key[q.number]);
  if(q.answer){q.explanation=report.comments?.[q.number]||'';q._keyPage=report.pages?.[q.number];}
  const section=sections.get(q.page);
  if(section&&(!q.subject||q.subject===section.subject)&&(!q.topic||q.topic===section.topic)){
   q.topic=section.topic;q.subtopic ||= section.subtopic;
  }
  q.confidence=q.statement.trim()&&q.alternatives.filter(a=>a.content.trim()).length===5&&q.answer?'high':'low';
  assignClassification(q,q.sourceSection,{},fileHint);
 }
 initialKeyIssues(questions,{key,conflicts,complex});return {questions,key,keyReport:{key,conflicts,complex},bodyLines:clean.filter(l=>l.page<stop),docInfo,fileHint,cardWorkbook:true};
}
// Structured exam parser for official layouts: standalone question numbers,
// ENEM-style headers, circled/plain letters and numbered judgment items.
// Keep the mature workbook parsers; accept this candidate only with strong
// structural evidence and no loss of well-formed legacy questions.
function examLineText(s){
 return String(s||'').replace(/[Ⓐ-Ⓔⓐ-ⓔ]/g,c=>String.fromCharCode((c.charCodeAt(0)>=0x24d0?c.charCodeAt(0)-0x24d0:c.charCodeAt(0)-0x24b6)+65)+')').replace(/[\u00a0\u202f]/g,' ').trim();
}
function examNumber(s,mode){
 if(smartAnswer(s)||numberedAnswer(s)||/^(?:\d{1,5}\s*[-–—]\s*\d{1,5}|\d{1,5}\s+de\s+\d{1,5})$/i.test(s))return null;
 let m;
 if(mode==='explicit'){m=s.match(/^(?:QUEST[ÃA]O|ITEM|QUESTION|Q\.)\s*(?:N[º°o.]\s*)?(\d{1,5})(?:\s+DE\s+\d{1,5})?\s*[.)º°:\-–—]?\s*(.*)$/i)}
 else if(mode==='bare'){m=s.match(/^\s*\[?(\d{1,5})\]?\s*$/);if(m)m[2]=''}
 else if(mode==='plain'){m=s.match(/^(\d{1,5})\s*[.)º°:\-–—]?\s+([^\d\s].*)$/)}
 else m=s.match(/^(\d{1,5})\s*[.)º°:\-–—]\s*(.*)$/);
 return m&&+m[1]>0?{n:+m[1],rest:m[2]||''}:null;
}
function examOption(s,loose=false){
 const strict=smartAlt(s);if(strict)return {...strict,strict:true};
 if(!loose)return null;
 const m=s.match(/^([A-E])\s+(.+)$/);
 return m?{label:m[1],content:m[2],strict:false}:null;
}
function examOptionRun(lines){
 // Prefer explicit markers; enable plain A text only with a coherent run of
 // at least four letters. Choose the most local A before B to avoid an
 // enunciado beginning with the Portuguese article “A”.
 const find=loose=>{
  let runs=[],current=null;
  for(let i=0;i<lines.length;i++){
   const a=examOption(lines[i].text,loose);if(!a||a.tf)continue;
   if(a.label==='A'){if(current)runs.push(current);current=[{...a,i}];continue}
   if(current&&a.label.charCodeAt(0)===65+current.length){current.push({...a,i});if(current.length===5){runs.push(current);current=null}}
  }
  if(current)runs.push(current);
  return runs.sort((a,b)=>b.length-a.length||b.filter(x=>x.strict).length-a.filter(x=>x.strict).length||b[0].i-a[0].i)[0]||[];
 };
 const strict=find(false);if(strict.length>=4)return strict;
 const loose=find(true);return loose.length>=4&&loose.length>strict.length?loose:strict;
}
function examContext(s){
 const range=s.match(/^(?:TEXTO(?:-BASE)?(?:\s+\w{1,12})?\s+(?:PARA|REFERENTE A|DAS?)|LEIA (?:O|A) (?:TEXTO|PASSAGEM)(?: A SEGUIR)? PARA|QUEST[ÕO]ES)\s*(?:AS?\s+QUEST[ÕO]ES\s*)?(\d{1,4})\s*(?:A|ATÉ|[-–—])\s*(\d{1,4})\b/i);
 if(range&&+range[2]>=+range[1]&&+range[2]-+range[1]<200)return {from:+range[1],to:+range[2],text:s};
 const r=rangeInstruction(s);if(r)return {...r,text:s};
 if(/^(?:com base|considerando|acerca|a respeito|no que se refere|em rela[çc][ãa]o|quanto|julgue|avalie|de acordo).{0,600}\b(?:julgue|itens? (?:a seguir|seguintes|subsequentes)|julgar)\b/i.test(s)||/^julgue (?:os|as) (?:itens|afirma[çc][õo]es)/i.test(s))return {from:null,to:null,text:s,tf:true};
 return null;
}
function parseStructuredExam(raw,metadata={},filename=''){
 const probe=raw.slice(0,Math.min(raw.length,1800)).map(l=>examLineText(l.text));
 const tf=metadata.type==='TF'||probe.some(s=>/\bjulgue\b.{0,180}\bitens?\b|\bitens?\b.{0,120}\b(?:certo|errado)\b|\bc[oó]digo C\b.{0,160}\bCERTO\b/i.test(s));
 const explicit=probe.filter(s=>examNumber(s,'explicit')).length,bare=probe.filter(s=>examNumber(s,'bare')).length;
 const circled=raw.slice(0,1800).some(l=>/[Ⓐ-Ⓔⓐ-ⓔ]/.test(l.text));
 const loose=probe.filter(s=>/^[A-E]\s+\S/.test(s)).length;
 if(!tf&&explicit<2&&bare<2&&!circled&&loose<8)return null;
 const docInfo=inferDocumentInfo(raw,filename),fileHint=fileSection(filename),metadataClean=smartMetadata(metadata);
 let clean=cleanPdfLines(raw).map(l=>({...l,text:examLineText(l.text)})).flatMap(smartSplitLine);
 const finalIndex=clean.findIndex((l,i)=>keyHeader.test(l.text)&&Object.keys(keyFromText(clean.slice(i+1,i+26).map(x=>x.text).join('\n'))).length>=2);
 const keyReport=finalIndex>=0?analyzeKeyText(clean.slice(finalIndex+1).map(x=>x.text).join('\n'),{variant:proofVariant(raw),allowComments:/comentado|fundamento/i.test(clean[finalIndex].text)}):{key:{},conflicts:[],complex:[]};
 if(finalIndex>=0)clean=clean.slice(0,finalIndex);
 const end=clean.findIndex(l=>/^(?:PROVA|QUEST[ÃA]O)\s+DISCURSIVA\s*$/i.test(l.text));if(end>0)clean=clean.slice(0,end);
 const modes=tf?['plain','explicit','bare','punct']:['explicit','bare','punct'];
 const results=[];
 for(const mode of modes){
  let starts=[];
  for(let i=0;i<clean.length;i++){
   const l=clean[i],st=examNumber(l.text,mode);
   if(!st||mode==='bare'&&Number.isFinite(l.y)&&l.height&&(l.y<l.height*.09||l.y>l.height*.94))continue;
   starts.push({...st,i});
  }
  if(starts.length<2)continue;
  const contexts=[];
  for(let i=0;i<clean.length;i++){let c=examContext(clean[i].text);if(c)contexts.push({...c,i})}
  const questions=[];
  let last=0;
  for(let ai=0;ai<starts.length;ai++){
   const st=starts[ai],next=starts[ai+1],l=clean[st.i];
   if(st.n<=last||last&&st.n-last>25)continue;
   const ctxAfter=contexts.find(c=>c.i>st.i&&c.i<(next?.i??clean.length));
   const stop=Math.min(ctxAfter?.i??clean.length,next?.i??clean.length);
   const body=clean.slice(st.i+1,stop);
   const firstSection=body.findIndex(x=>/^(?:ESPA[ÇC]O LIVRE|RASCUNHO|FOLHA DE RESPOSTAS)\s*$/i.test(x.text));
   if(firstSection>=0)body.splice(firstSection);
   let q=qBase({...metadataClean,number:st.n,statement:st.rest,page:l.page,endPage:l.page,type:tf?'TF':'MC',sourceSection:l.sectionContext||null,confidence:'low'});
   const run=examOptionRun(body);
   let answer=null,comment=[],statement=[];
   if(run.length>=4){
    q.type='MC';
    statement=body.slice(0,run[0].i).map(x=>x.text);
    let finishAt=body.length;
    for(let j=run.at(-1).i+1;j<body.length;j++){const a=smartAnswer(body[j].text);if(a){answer=a;finishAt=j;comment=body.slice(j+1).map(x=>x.text);break}}
    for(let j=0;j<run.length;j++){
     const a=run[j],to=run[j+1]?.i??finishAt;
     q.alternatives.find(x=>x.label===a.label).content=[a.content,...body.slice(a.i+1,to).map(x=>x.text)].filter(Boolean).join('\n');
    }
   }else if(tf){
    const nextExpected=next&&next.n===st.n+1;
    // A single stray figure number or instruction is not a judgment item.
    if(!nextExpected&&(!last||st.n!==last+1))continue;
    const ansI=body.findIndex(x=>smartAnswer(x.text));
    statement=(ansI>=0?body.slice(0,ansI):body).map(x=>x.text);
    if(ansI>=0){answer=smartAnswer(body[ansI].text);comment=body.slice(ansI+1).map(x=>x.text)}
    q.alternatives=[{label:'A',content:'Certo'},{label:'B',content:'Errado'}];
   }else continue;
   q.statement=[st.rest,...statement].filter(Boolean).join('\n').trim();if(!q.statement||q.statement.length<4)continue;
   // Attach explicitly ranged text or the most recent judgment command.
   const shared=contexts.filter(c=>c.i<st.i&&(c.from===null?tf&&c.tf:st.n>=c.from&&st.n<=c.to)).at(-1);
   if(shared){
    const first=starts.find(a=>a.i>shared.i);
    const text=clean.slice(shared.i,first?.i??shared.i+1).map(x=>x.text).join('\n').trim();
    if(text&&text!==q.statement)q.statement=text+'\n\n'+q.statement;
   }
   q.endPage=body.at(-1)?.page||l.page;q.explanation=comment.join('\n');
   const keyValue=keyReport.key[st.n];
   if(keyReport.conflicts.includes(st.n)||keyReport.complex.includes(st.n)||answer&&keyValue&&useKey(q,answer)!==useKey(q,keyValue)){q.keyIssue='Gabarito ambíguo ou divergente.';q.answer=null}
   else q.answer=useKey(q,keyValue||answer);
   q.confidence=q.type==='TF'||run.length>=4?'high':'low';
   assignClassification(q,q.sourceSection,docInfo,fileHint);
   questions.push(q);last=st.n;
  }
  if(questions.length>=2){const complete=questions.filter(smartAssessment).length,gaps=questions.slice(1).reduce((n,q,i)=>n+Math.max(0,q.number-questions[i].number-1),0);results.push({questions,key:keyReport.key,keyReport,bodyLines:clean,docInfo,fileHint,structured:true,mode,rank:complete*10-gaps})}
 }
 return results.sort((a,b)=>b.rank-a.rank)[0]||null;
}
function parseQuestions(lines,metadata={},filename=''){
 const cards=parseCardWorkbook(lines,metadata,filename);if(cards)return cards;
 const legacy=isLongWorkbook(lines)?parseLongQuestions(lines,metadata,filename):parseQuestionsStandard(lines,metadata,filename);
 const best=typeof smartPreferAdaptive==='function'?smartPreferAdaptive(lines,legacy,metadata,filename):legacy;
 if(typeof smartAssessment!=='function')return best;
 if(best.large&&best.questions.length>=130&&metadata.type!=='TF'&&best.questions.filter(smartAssessment).length/best.questions.length>.96)return best;
 const candidate=parseStructuredExam(lines,metadata,filename);
 if(candidate){const a=smartQuality(candidate),b=smartQuality(best);if(a.complete>b.complete&&a.keys>=Math.min(b.keys,a.complete)||a.complete===b.complete&&a.keys>=b.keys&&a.options>=b.options&&candidate.questions.length===best.questions.length&&(a.options>b.options||candidate.questions.some(q=>q.type==='TF')&&!best.questions.some(q=>q.type==='TF')))return candidate;}
 return best;
}

function proofVariant(lines){
 let versions=new Set(),priority=0;
 for(const l of lines){if(l.page>2)break;const s=l.text;if(s.length<=100&&(!Number.isFinite(l.y)||!l.height||l.y>l.height*.62)){const v=keyVariantInfo(s);if(v&&v.priority>=priority){if(v.priority>priority){versions=new Set();priority=v.priority}versions.add(v.value)}}}
 return versions.size===1?[...versions][0]:null;
}
function applyKeyReport(questions,key,report,{manual=false}={}){
 let applied=0,issues=0,matched=new Set(),counts=new Map();
 for(const q of questions)counts.set(q.number,(counts.get(q.number)||0)+1);
 const conflicts=new Set(report.conflicts||[]),complex=new Set(report.complex||[]);
 for(const q of questions){
  const n=q.number,raw=report.key?.[n],answer=useKey(q,raw);
  if(raw||conflicts.has(n)||complex.has(n))matched.add(n);
  let issue=complex.has(n)?'Gabarito com múltiplas respostas ou subitens; requer conferência.':conflicts.has(n)?'Gabaritos divergentes no arquivo; selecione a resposta correta.':raw&&counts.get(n)>1?'Numeração repetida; gabarito não associado automaticamente.':raw&&!answer?'Gabarito incompatível com as alternativas.':answer&&q.answer&&q.answer!==answer&&!manual?'Gabarito externo diverge do já extraído. Confira ambos.':'';
  if(issue){q.answer=null;q.keyIssue=issue;q.reviewed=false;delete key[n];issues++;continue}
  if(answer){q.answer=answer;delete q.keyIssue;key[n]=raw;if(!q.explanation&&report.comments?.[n])q.explanation=report.comments[n];applied++}
 }
 const total=Object.keys(report.key||{}).length;
 return {applied,issues,unmatched:Math.max(0,total-[...matched].filter(n=>report.key?.[n]).length)};
}
function initialKeyIssues(questions,report){
 if(!report)return;
 const c=new Set(report.conflicts||[]),m=new Set(report.complex||[]),counts=new Map();
 for(const q of questions)counts.set(q.number,(counts.get(q.number)||0)+1);
 for(const q of questions){if(report.key?.[q.number]&&counts.get(q.number)>1)c.add(q.number);if(c.has(q.number)||m.has(q.number)){q.answer=null;q.keyIssue=m.has(q.number)?'Gabarito com múltiplas respostas ou subitens; requer conferência.':'Gabarito divergente ou ambíguo na fonte.';q.confidence='low'}}
}
async function parsePdfDraft(file,keyFile,meta,progress=()=>{},keepPreview=true){
 const d={busy:true,progress:0,status:'Abrindo PDF…',questions:[],idx:0,metadata:Object.fromEntries(Object.entries(meta).filter(([k])=>k!=='ocrSignal')),file,keyFile,name:meta.name||file.name.replace(/\.pdf$/i,'')};
 let pdf;
 try{
 progress('Abrindo PDF…',0);
 pdf=await loadPDF(file);d.pdf=pdf;d.pageCount=pdf.numPages;
 progress('Extraindo texto localmente…',0);
 const extracted=await extractPDF(pdf,(n,total,message)=>progress(message||'Página '+n+' de '+total,pct(n,total)),{ocrMode:meta.ocrMode,signal:meta.ocrSignal});
 progress('Organizando questões e gabaritos…',100);await new Promise(r=>setTimeout(r,0));
let {questions,key,docInfo,fileHint,keyReport}=parseQuestions(extracted.lines,typeof smartMetadata==='function'?smartMetadata(meta):meta,file.name);
d.autoDocInfo=docInfo;d.fileHint=fileHint;d.proofVariant=proofVariant(extracted.lines);
let hadNone=!questions.length;if(hadNone){questions=[qBase({...meta,number:1,page:1,endPage:1,confidence:'low',statement:'',alternatives:meta.type==='TF'?[{label:'A',content:'Certo'},{label:'B',content:'Errado'}]:keys.map(label=>({label,content:''}))})]}
initialKeyIssues(questions,keyReport||key._report);
const keyWarnings=ocrDraftWarnings(extracted);flagOcrDraft(questions,extracted);
if(keyFile){
 progress('Lendo gabarito separado…',100);let kp=await loadPDF(keyFile);
 try{const kl=await extractPDF(kp,(n,total,message)=>progress(message||'Gabarito: página '+n+' de '+total,pct(n,total)),{keyMode:true,ocrMode:meta.ocrMode,signal:meta.ocrSignal}),report=analyzePdfKey(kl.lines,questions,d.proofVariant);
 const stats=applyKeyReport(questions,key,report);flagOcrDraft(questions,kl,true);keyWarnings.push(...ocrDraftWarnings(kl,'Gabarito separado'));if(!stats.applied||stats.issues||stats.unmatched)keyWarnings.push('Gabarito separado: '+stats.applied+' associados, '+stats.issues+' pendências, '+stats.unmatched+' números sem questão. Confira o caderno/tipo da prova.');
 }finally{await kp.destroy()}
}
if(meta.manualKey){const stats=applyKeyReport(questions,key,analyzeKeyText(meta.manualKey),{manual:true});if(stats.issues)keyWarnings.push(stats.issues+' respostas digitadas têm conflito ou formato não compatível.');}
for(let q of questions){if(!q.answer&&q.keyIssue)delete key[q.number];if(typeof safeSourceUrl==='function'&&meta.sourceUrl)q.sourceUrl=safeSourceUrl(meta.sourceUrl)}
let warnings=[...keyWarnings];
if(questions.some(q=>q.requiresStatement&&!q.statement.trim()))warnings.push('Há questão(ões) com alternativas recuperadas, mas sem enunciado na fonte. Preencha somente com conteúdo confirmado.');
if(questions.some(q=>q.keyIssue))warnings.push('Há gabaritos ambíguos, múltiplos ou incompatíveis; consulte as questões pendentes.');
if(hadNone)warnings.push('Nenhuma questão reconhecida automaticamente. Confira o PDF original; tente OCR reforçado se o arquivo estiver escaneado ou cadastre manualmente.');
else{
 const questionNumbers=new Set(questions.map(q=>Number(q.number)));
 const absent=questions.filter(q=>!q.answer).length;if(absent)warnings.push(absent+' de '+questions.length+' questões ainda sem gabarito confirmado. Use Somente pendentes para conferir.');
 const missingFromKey=Object.keys(key).map(Number).filter(n=>!questionNumbers.has(n));
 if(missingFromKey.length)warnings.push('O gabarito contém '+missingFromKey.length+' número(s) não detectado(s) como questões: '+missingFromKey.slice(0,16).join(', ')+(missingFromKey.length>16?'…':'')+'. Confira se faltam questões.');
 const seenNumbers=new Set(),duplicates=questions.filter(q=>seenNumbers.has(q.number)||!seenNumbers.add(q.number));
 if(duplicates.length)warnings.push('Há '+duplicates.length+' numeração(ões) repetida(s). Confira a separação.');
 if(extracted.withText<pdf.numPages)warnings.push('Algumas páginas não forneceram texto suficiente. Confira se faltam questões.');
}
Object.assign(d,{busy:false,questions,key,idx:0,originalPage:questions[0].page,sourceKind:'pdf',warning:warnings.join(' '),extractionQuality:{pages:pdf.numPages,textPages:extracted.withText,ocr:extracted.ocrPages?.length||0,weakOcr:extracted.ocrPages?.filter(x=>x.confidence<85).length||0,failedOcr:extracted.ocrFailed?.length||0,columns:extracted.pages.filter(p=>p.some(l=>l.split)).length,keyPages:keyFile?'Gabarito separado consultado':'Gabarito no próprio PDF ou manual'}});
 return d;
 }catch(e){if(pdf)await pdf.destroy().catch(()=>{});d.pdf=null;throw e}
 finally{if(!keepPreview&&d.pdf){await d.pdf.destroy().catch(()=>{});d.pdf=null;}}
}
async function parseImport(meta){
 if(!selectedPdfFile)return toast('Selecione um PDF da prova.');
 if(draft?.busy)return;
 if(!dbOK)return toast('O banco local não está disponível neste navegador.');
 const file=selectedPdfFile,keyFile=selectedKeyFile,controller=typeof beginOcrImport==='function'?beginOcrImport():null;
 draft={busy:true,progress:0,status:'Abrindo PDF…',file,questions:[]};render();
 try{
 const parsed=await parsePdfDraft(file,keyFile,{...meta,ocrSignal:controller?.signal},(status,progress)=>{draft.status=status;draft.progress=progress;const x=$('#import-progress');if(x)x.style.width=progress+'%';const t=$('#import-progress-text');if(t)t.textContent=status;});
 draft=parsed;updateDraftDiagnostics();render();toast(draft.questions.length+' questão(ões) para revisão.');
 }catch(e){console.error(e);draft=null;render();toast(e.name==='AbortError'?'Extração cancelada. Nenhum caderno publicado.':'Não foi possível ler o PDF: '+(e.message||e))}
 finally{if(controller)endOcrImport(controller)}
}
async function showPdfPage(pdf,p,holder){if(!pdf||!holder)return;holder.innerHTML='<div class="empty"><div class="spinner"></div>Renderizando página…</div>';try{let page=await pdf.getPage(Math.max(1,Math.min(pdf.numPages,p))),base=page.getViewport({scale:1}),scale=Math.min(1.65,Math.max(.7,(holder.clientWidth||450)/base.width*1.3)),viewport=page.getViewport({scale});if(!holder.isConnected)return;let canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);holder.replaceChildren(canvas);await page.render({canvas,canvasContext:canvas.getContext('2d'),viewport}).promise;if(!canvas.isConnected)return;}catch(e){if(holder.isConnected)holder.textContent='Não foi possível renderizar esta página: '+e.message}}
function captureCurrentPage(){const canvas=$('#pdf-preview canvas');if(!canvas)return toast('Aguarde a página carregar.');const img=canvas.toDataURL('image/jpeg',.78);draft.questions[draft.idx].image=img;render();toast('Página original anexada à questão.')}
function applyDraftFields(){if(!draft||draft.busy)return;let form=$('#draft-form');if(!form)return;let q=draft.questions[draft.idx];const before=typeof questionFingerprint==='function'?questionFingerprint(q)+'|'+questionAnswerIdentity(q):'';let fd=new FormData(form);for(let key of ['statement','subject','topic','subtopic','board','year','institution','position','difficulty','explanation','sourceUrl','sourceRef']){let v=fd.get(key)||'';if(key==='sourceUrl'&&typeof safeSourceUrl==='function')v=safeSourceUrl(v);if(typeof lockClassificationField==='function')lockClassificationField(q,key,v);if(q.classification?.sources?.[key]&&String(q[key]||'')!==v){delete q.classification.sources[key];if(!Object.keys(q.classification.sources).length)delete q.classification;}q[key]=v;}q.number=Number(fd.get('number'))||q.number;q.page=Math.max(1,Math.min(draft.pageCount,Number(fd.get('page'))||q.page));q.endPage=Math.max(q.page,Math.min(draft.pageCount,Number(fd.get('endPage'))||q.endPage||q.page));const previousAnswer=q.answer;q.answer=fd.get('answer')||null;if(q.answer&&q.answer!==previousAnswer)delete q.keyIssue;if(q.statement.trim())delete q.requiresStatement;q.type=fd.get('type')||'MC';q.alternatives=(q.type==='TF'?['A','B']:keys).map(label=>({label,content:String(fd.get('alt_'+label)||'')}));if(typeof questionFingerprint==='function'&&before!==questionFingerprint(q)+'|'+questionAnswerIdentity(q)){q.reviewed=true;}updateDraftDiagnostics();}
function jumpDraft(i){applyDraftFields();draft.idx=Math.max(0,Math.min(draft.questions.length-1,i));draft.originalPage=draft.questions[draft.idx].page;render()}
function addDraft(){applyDraftFields();let q=draft.questions[draft.idx];let next=qBase({...draft.metadata,number:Math.max(...draft.questions.map(x=>Number(x.number)||0))+1,page:q.page,endPage:q.page,confidence:'low'});draft.questions.splice(draft.idx+1,0,next);draft.idx++;if(typeof updateDraftDiagnostics==='function')updateDraftDiagnostics();render()}
function deleteDraft(){if(draft.questions.length===1)return toast('Mantenha ao menos uma questão.');if(!confirm('Remover esta questão da importação?'))return;draft.questions.splice(draft.idx,1);draft.idx=Math.min(draft.idx,draft.questions.length-1);draft.originalPage=draft.questions[draft.idx].page;if(typeof updateDraftDiagnostics==='function')updateDraftDiagnostics();render()}
async function publishDraft(options={}){
 if(!options.batch)applyDraftFields();if(!draft||draft.busy)return false;
 const importing=draft,invalid=importing.questions.findIndex(q=>!smartAssessment(q));
 if(invalid!==-1){if(options.batch)return false;jumpDraft(invalid);return toast('Questão '+importing.questions[invalid].number+': preencha o enunciado e pelo menos duas alternativas válidas.')}
 updateDraftDiagnostics();const plan=importing.duplicates,reuse=importing.reuseDuplicates!==false;
 if(plan.conflict&&!options.batch&&!confirm(plan.conflict+' questão(ões) com conteúdo igual mas gabarito diferente ou dados insuficientes serão mantidas separadamente. Continuar?'))return;
 const noKey=importing.questions.filter((q,i)=>!q.answer&&!(reuse&&['existing','draft'].includes(plan.items[i]?.kind))).length;
 if(noKey&&!options.batch&&!confirm(noKey+' questão(ões) novas sem gabarito. Você poderá respondê-las, mas não serão corrigidas automaticamente. Publicar?'))return;
 const publishButton=$('[data-action=publish]');if(publishButton)publishButton.disabled=true;
 importing.busy=true;importing.status='Publicando caderno…';importing.progress=100;if(!options.batch)render();let docId=null,n=null,qs=[],allIds=[],newIds=new Set(),savedPdf=false;
 try{
  const hasNew=importing.questions.some((q,i)=>!reuse||!['existing','draft'].includes(plan.items[i].kind));
  if(hasNew&&importing.file&&importing.sourceKind==='pdf'){
   docId=id();const file=importing.file;await putPdf(docId,file);savedPdf=true;
   S.documents.push({id:docId,name:file.name,title:importing.name,pages:importing.pageCount,createdAt:now(),size:file.size,metadata:{...(importing.autoDocInfo||{}),...Object.fromEntries(['board','year','institution','position'].filter(k=>importing.metadata[k]).map(k=>[k,importing.metadata[k]])),fileHint:importing.fileHint||null}});
  }
  let resolved=[];
  importing.questions.forEach((q,i)=>{
   const match=plan.items[i];if(reuse&&match.kind==='existing'&&qBy(match.id)){resolved[i]=match.id;allIds.push(match.id);return}
   if(reuse&&match.kind==='draft'&&resolved[match.index]){resolved[i]=resolved[match.index];allIds.push(resolved[i]);return}
   const {_sourceText,_keyPage,sourceSection,keyIssue,requiresStatement,ocrIssue,...clean}=q;
   const next={...clean,id:id(),documentId:docId,sourceUrl:safeSourceUrl(clean.sourceUrl),alternatives:q.alternatives.filter(a=>a.content.trim()),createdAt:now()};
   qs.push(next);newIds.add(next.id);resolved[i]=next.id;allIds.push(next.id);
  });
  S.questions.push(...qs);n=makeNotebook(importing.name,allIds,{type:docId?'pdf':'manual',documentId:docId});
  let ok=await save();if(!ok)throw Error('Banco não conseguiu salvar os dados.');
  importing.pdf?.destroy().catch(()=>{});importing.pdf=null;importing.busy=false;
  if(options.batch)return {newCount:qs.length,reused:importing.questions.length-qs.length,total:n.qids.length};
  draft=null;selectedPdfFile=selectedKeyFile=selectedQuestionFile=null;selectedPdfFiles=[];go('notebooks');
  toast('Importação concluída: '+qs.length+' novas · '+(importing.questions.length-qs.length)+' reutilizadas · '+n.qids.length+' questões no caderno.');
 }catch(e){
  if(newIds.size)S.questions=S.questions.filter(q=>!newIds.has(q.id));
  if(n)S.notebooks=S.notebooks.filter(x=>x.id!==n.id);
  if(docId)S.documents=S.documents.filter(x=>x.id!==docId);
  if(savedPdf)try{await delPdf(docId)}catch{}
  importing.busy=false;if(publishButton?.isConnected)publishButton.disabled=false;if(!options.batch)render();toast('Não foi possível publicar: '+e.message);return false;
 }
}
let sourcePDF=null;
async function sourceModal(q){let d=docBy(q.documentId);if(!d)return toast('Esta questão não tem PDF original.');modal('PDF original — '+d.name,'<div class="row between"><button class="btn sm" data-action="src-prev">'+ico('back')+' Página anterior</button><span class="muted" id="src-label"></span><button class="btn sm" data-action="src-next">Próxima '+ico('arrow')+'</button></div><div class="pdf-view source-holder" id="src-pdf"><div class="spinner"></div></div><p class="muted" style="margin-top:10px">Página de origem indicada pelo importador; confira também as páginas vizinhas.</p>',true);try{if(sourcePDF?.pdf)await sourcePDF.pdf.destroy();let blob=await getPdf(d.id);if(!blob)throw new Error('Arquivo original não encontrado no armazenamento local.');let pdf=await loadPDF(blob);sourcePDF={pdf,page:q.page||1};renderSource()}catch(e){let x=$('#src-pdf');if(x)x.textContent=e.message}}
function renderSource(){if(!sourcePDF||!$('#src-pdf'))return;$('#src-label').textContent='Página '+sourcePDF.page+' de '+sourcePDF.pdf.numPages;showPdfPage(sourcePDF.pdf,sourcePDF.page,$('#src-pdf'))}

function pdfExtractionPanel(d){const x=d?.extractionQuality;if(!x)return '';const total=d.questions.length,answered=d.questions.filter(q=>q.answer).length;return '<details class="panel small" style="margin-top:12px"><summary>Diagnóstico da extração · '+x.textPages+'/'+x.pages+' páginas com texto · '+answered+'/'+total+' gabaritos</summary><div class="stack" style="margin-top:10px"><small>Colunas detectadas: '+x.columns+' página(s). OCR: '+x.ocr+' página(s), '+x.weakOcr+' de baixa confiança, '+x.failedOcr+' não reconhecida(s) com segurança.</small><small>'+esc(x.keyPages)+'; cobertura de gabarito: '+pct(answered,total)+'% (não é uma medida de exatidão). Compare a fonte original e anexe páginas com imagens ou fórmulas não extraídas.</small></div></details>'}

/* Importação de questões de formatos variados, sem transmitir texto a serviços de IA.
   PDF.js continua extraindo PDF digital; esta camada acrescenta padrões de sites,
   texto copiado, respostas intercaladas e arquivos estruturados. */
let importMode='pdf', selectedQuestionFile=null;
const SMART_FIELDS=['subject','topic','subtopic','board','year','institution','position','difficulty','type','sourceUrl','sourceRef'];
const smartText=v=>String(v??'').normalize('NFC').replace(/\r\n?/g,'\n').replace(/[\u00ad\u200b\ufeff]/g,'').replace(/[\u00a0\u202f]/g,' ').trim();
function safeSourceUrl(v,httpsOnly=false){
 if(!String(v||'').trim())return '';
 try{const u=new URL(String(v).trim());if((httpsOnly?u.protocol==='https:':['https:','http:'].includes(u.protocol))&&!u.username&&!u.password&&u.hostname)return u.href}catch{}
 return '';
}
function smartMetadata(meta={}){const out={};for(const k of SMART_FIELDS){if(meta[k]!==undefined&&meta[k]!==null&&String(meta[k]).trim())out[k]=smartText(meta[k]);}
 if(out.sourceUrl)out.sourceUrl=safeSourceUrl(out.sourceUrl);return out;}
const smartNavigation=/^(?:alternativas|responder|resolver|ver gabarito|ocultar gabarito|comentários?|gabarito comentado|estatísticas|favoritar|reportar erro|compartilhar|anunciar|questões relacionadas|próxima questão|questão anterior|ver comentários|resolução da questão)\s*[:.]?$/i;
function smartAnswer(s){
 const m=s.match(/^\s*(?:gabarito(?:\s+(?:oficial|definitivo|preliminar|correto))?|resposta(?:\s+correta)?|alternativa\s+correta)\s*[:\-–=]?\s*(?:letra\s+)?[\[(]?\s*(ANULAD[AO]|NUL[AO]|CANCELAD[AO]|CERTO|ERRADO|VERDADEIRO|FALSO|[ABCDEXVF]|\*)\s*[\])]?\s*(?:[.。;]|[-–—:]\s*.*)?\s*$/i);
 if(!m)return null;let v=m[1].toUpperCase();return normalizeKeyToken(v);
}
function smartAlt(s){
 let m=s.match(/^\s*(?:\(([A-E])\)|\[([A-E])\]|([A-E])\s*[.)\-–—:]|([A-E])(?=\s*$))\s*(.*)$/i);
 if(m)return {label:(m[1]||m[2]||m[3]||m[4]).toUpperCase(),content:m[5]||''};
 const tf=s.match(/^\s*(?:\(\s*\)\s*)?(certo|errado|verdadeiro|falso)\s*$/i);
 return tf?{label:/^(certo|verdadeiro)$/i.test(tf[1])?'A':'B',content:/^(certo|verdadeiro)$/i.test(tf[1])?'Certo':'Errado',tf:true}:null;
}
function smartStart(s){
 if(smartAnswer(s)||numberedAnswer(s))return null;
 let id=s.match(/^\s*Q\s*(\d{5,12})(?:\s*[-–:.)]?\s*(.*))?$/i);
 if(id)return {sourceRef:'Q'+id[1],rest:id[2]||'',explicit:true};
 let exp=s.match(/^\s*(?:quest[ãa]o|item|q\.)\s*(?:n(?:\.?[º°o.]|úmero)\s*)?(\d{1,6})(?:\s+de\s+\d{1,6})?\s*(?:[.)º°:\-–—]\s*)?(.*)$/i);
 if(exp)return {n:Number(exp[1]),rest:exp[2]||'',explicit:true};
 const mh=metadataHeader(s);if(mh)return {...mh,explicit:true};
 if(/^\d{1,6}\s*[-–—]\s*\d{1,6}(?:\b|$)/.test(s))return null;
 let m=s.match(/^\s*(\d{1,5})\s*[.)º°:\-–—]\s*(.*)$/);
 return m?{n:+m[1],rest:m[2]||'',explicit:false}:null;
}
function smartSplitLine(line){
 let s=smartText(line.text);
 if(!s)return [];
 if(/^(?:\(\s*\)\s*)?(?:certo|verdadeiro)\s*(?:[\/|]\s*)?(?:\(\s*\)\s*)?(?:errado|falso)$/i.test(s))return [{...line,text:'Certo'},{...line,text:'Errado'}];
 // Preserve normal citations; split inline options only on a coherent run
 // starting at A, or on a line beginning with an option and at least 2 labels.
 let hits=[...s.matchAll(/(?:^|\s)(?:\(([A-E])\)|\[([A-E])\]|([A-E])\s*[.)\-–—:])\s*/gi)];
 let labels=hits.map(m=>(m[1]||m[2]||m[3]).toUpperCase());
 const sequential=labels.length>=2&&labels.every((x,i)=>!i||x.charCodeAt(0)===labels[i-1].charCodeAt(0)+1);
 if(sequential&&(hits[0].index===0||labels[0]==='A'&&labels.length>=3)){
  let pieces=[],prefix=s.slice(0,hits[0].index).trim();
  if(prefix)pieces.push({...line,text:prefix});
  for(let i=0;i<hits.length;i++){const m=hits[i],content=s.slice(m.index+m[0].length,hits[i+1]?.index??s.length).trim();pieces.push({...line,text:labels[i]+') '+content})}
  return pieces;
 }
 return [{...line,text:s}];
}
const smartMetaLabels={ano:'year',banca:'board','orgao':'institution',cargo:'position',disciplina:'subject',materia:'subject',assunto:'topic',subassunto:'subtopic'};
function smartMetaLine(s){
 let matches=[...s.matchAll(/(?:^|\s)(Ano|Banca|[ÓO]rg[ãa]o|Cargo|Disciplina|Mat[ée]ria|Assunto|Subassunto)\s*:\s*/gi)];
 if(!matches.length||matches[0].index!==0)return null;
 let out={};for(let i=0;i<matches.length;i++){let m=matches[i],v=s.slice(m.index+m[0].length,matches[i+1]?.index??s.length).trim().replace(/[|;]+$/,'').trim(),k=smartMetaLabels[normalize(m[1])];if(k&&v&&v.length<=240)out[k]=k==='year'?(v.match(/\b(?:19|20)\d{2}\b/)?.[0]||''):v}
 return Object.keys(out).length?out:null;
}
function smartAssessment(q){
 let opts=q.alternatives?.filter(a=>String(a.content||'').trim())||[];
 return !!(String(q.statement||'').trim()&&opts.length>=2&&(!q.answer||q.answer==='X'||opts.some(a=>a.label===q.answer)));
}
function smartQuality(r){return {complete:r.questions.filter(smartAssessment).length,keys:r.questions.filter(q=>q.answer).length,low:r.questions.filter(q=>q.confidence==='low').length,options:r.questions.reduce((n,q)=>n+q.alternatives.filter(a=>a.content.trim()).length,0)}}
function parseAdaptiveQuestions(rawLines,metadata={},filename=''){
 const meta=smartMetadata(metadata),docInfo=inferDocumentInfo(rawLines,filename),fileHint=fileSection(filename);
 const lines=rawLines.flatMap(smartSplitLine),questions=[],key={},globalKeyLines=[];
 let current=null,active=null,comment=false,section=null,preamble={},raw=[],inTable=false,hadHeader=false;
 const starts=lines.map(l=>smartStart(l.text));
 function evidence(i){
  let labels=new Set(),tf=false;
  for(let j=i+1;j<Math.min(lines.length,i+100);j++){
   let text=lines[j].text,st=starts[j],a=smartAlt(text),ans=smartAnswer(text);
   if(st?.explicit||st&&!labels.size)break;
   if(st&&labels.size)break;
   if(a){labels.add(a.label);if(a.tf)tf=true}
   if(ans==='CERTO'||ans==='ERRADO')tf=true;
   if(labels.size>=2||tf&&meta.type==='TF')return true;
  }
  return labels.size>=2||tf;
 }
 function start(st,l){
  finish();const info={...preamble,...st?.info,...meta};
  current=qBase({...info,sourceRef:st?.sourceRef||info.sourceRef||'',number:st?.n||questions.length+1,statement:st?.rest||'',type:meta.type==='TF'?'TF':'MC',page:l?.page||1,endPage:l?.page||1,confidence:'low',sourceSection:section});
  active=null;comment=false;raw=[];preamble={};
 }
 function finish(){
  if(!current)return;
  current.statement=current.statement.trim();
  current.alternatives=current.alternatives.map(a=>({...a,content:a.content.trim()}));
  let present=current.alternatives.filter(a=>a.content);
  if(current._answer==='CERTO'||current._answer==='ERRADO'||present.length===2&&present.every(a=>/^(certo|errado)$/i.test(a.content)))current.type='TF';
  if(current.type==='TF'&&!present.length)current.alternatives=[{label:'A',content:'Certo'},{label:'B',content:'Errado'}];
  if(current.type==='TF'&&present.length>2)current.type='MC';
  current.answer=useKey(current,current._answer);
  delete current._answer;
  const n=current.alternatives.filter(a=>a.content).length;
  current.confidence=smartAssessment(current)&&(n>=4||current.type==='TF')?'high':'low';
  current._sourceText=raw.join('\n');
  if(current.statement||n||current.sourceRef)questions.push(current);
  current=null;active=null;comment=false;raw=[];
 }
 for(let i=0;i<lines.length;i++){
  const l=lines[i],s=l.text,st=starts[i];
  if(!s||smartNavigation.test(s)&&!keyHeader.test(s))continue;
  if(inTable){globalKeyLines.push(s);continue}
  const header=keyHeader.test(s);
  if(header){
   const next=lines[i+1]?.text||'',ans=smartAnswer('Gabarito: '+next);
   if(current&&ans&&/^(?:[ABCDEX]|CERTO|ERRADO|ANULAD[AO]|NUL[AO])$/i.test(next)){current._answer=ans;raw.push(s,next);i++;continue}
   const look=lines.slice(i+1,i+18).map(x=>x.text);
   if(Object.keys(keyFromText(look.join('\n'))).length>=2&&!(current&&smartAnswer('Gabarito: '+next))){
    finish();inTable=true;continue;
   }
  }
  // Global key can also be printed in the same line as the heading.
  if(/^gabarito\s*[:\-–]/i.test(s)&&Object.keys(keyFromText(s)).length>=1){finish();globalKeyLines.push(s);inTable=true;continue}
  if(smartNavigation.test(s))continue;
  let ans=smartAnswer(s);
  if(ans&&current){current._answer=ans;active=null;comment=false;raw.push(s);continue}
  const sec=detectSection(s);
  if(sec&&s.length<=85&&!st){
   if(current&&!current.statement.trim()&&!current.alternatives.some(a=>a.content)){section=sec;current.sourceSection=sec;if(!meta.subject&&sec.subject)current.subject=sec.subject;raw.push(s);continue}
   if(!current||current.alternatives.filter(a=>a.content).length>=2||s===s.toUpperCase()&&!current){finish();section=sec;continue}
  }
  let mi=smartMetaLine(s);
  if(mi){if(current&&!active&&!comment&&!current._answer){for(const [k,v] of Object.entries(mi))if(!meta[k]&&v)current[k]=v;raw.push(s)}else Object.assign(preamble,mi);continue}
  if(st&&(st.explicit||evidence(i)||meta.type==='TF'&&!current)){
   hadHeader=true;start(st,l);raw.push(s);continue;
  }
  if(!current){if(smartAlt(s)||!s)continue;start({rest:s},l);raw.push(s);continue}
  raw.push(s);current.endPage=l.page||current.page;
  const comm=s.match(/^(?:coment[áa]rio(?:s)?|explica[çc][ãa]o|justificativa|resolu[çc][ãa]o)\s*[:\-–]\s*(.*)$/i);
  if(comm){comment=true;active=null;current.explanation+=(current.explanation?'\n':'')+comm[1];continue}
  if(comment){current.explanation+=(current.explanation?'\n':'')+s;continue}
  const a=smartAlt(s);
  if(a){active=a.label;if(a.tf)current.type='TF';const target=current.alternatives.find(x=>x.label===active);if(target)target.content+=(target.content?'\n':'')+a.content;continue}
  if(active){const target=current.alternatives.find(x=>x.label===active);if(target)target.content+=(target.content?'\n':'')+s}
  else if(current._answer){current.explanation+=(current.explanation?'\n':'')+s}
  else current.statement+=(current.statement?'\n':'')+s;
 }
 finish();const keyReport=analyzeKeyText(globalKeyLines.join('\n'));Object.assign(key,keyReport.key);
 for(const q of questions){
  q.answer=useKey(q,key[q.number])||q.answer;
  if(q.confidence==='high'&&!q.answer)q.confidence='low';
  assignClassification(q,q.sourceSection,docInfo,fileHint);
 }
 // In pasted excerpts, avoid a false "question" consisting exclusively of a
 // preamble before the first numbered item. Keep explicit incomplete items.
 const filtered=hadHeader?questions.filter((q,i)=>i!==0||q.alternatives.some(a=>a.content)||q.sourceRef||/^\s*(?:quest[ãa]o|item|\d+\s*[.)])/i.test(q._sourceText)):questions;
 initialKeyIssues(filtered,keyReport);return {questions:filtered,key,keyReport,bodyLines:lines,docInfo,fileHint,adaptive:true};
}
function smartPreferAdaptive(lines,legacy,meta,filename){
 // Only run the alternative parser when there is positive evidence of a format
 // the old parser misses; never sacrifice an already well-formed large import.
 const count=legacy.questions.length;
 if(count>=130&&legacy.questions.filter(smartAssessment).length/count>.96)return legacy;
 const signals=lines.reduce((a,l)=>{const s=l.text.trim();if(/^Q\s*\d{5,12}\b/i.test(s))a.site++;if(/^[A-E]$/i.test(s))a.bare++;if(smartAnswer(s))a.answer++;if(/\([A-E]\)|[a-e]\)/.test(s)&&smartSplitLine(l).length>=3)a.inline++;return a},{site:0,bare:0,answer:0,inline:0});
 if(!count||signals.site||signals.bare>=2||signals.answer||signals.inline>=1){
  const candidate=parseAdaptiveQuestions(lines,meta,filename),a=smartQuality(candidate),b=smartQuality(legacy);
  if(a.complete>b.complete&&a.complete>=b.complete&&a.keys>=Math.min(b.keys,a.complete)||a.complete===b.complete&&a.keys>=b.keys&&(a.keys>b.keys||a.options>b.options)&&a.low<=b.low+2)return candidate;
 }
 return legacy;
}
function smartTextLines(text){return smartText(text).split('\n').map(text=>({text:text.trim(),page:1})).filter(x=>x.text)}
function smartParseText(text,meta={},filename='Texto colado'){
 const lines=smartTextLines(text);
 if(!lines.length)throw Error('Cole o texto de uma questão ou envie um arquivo.');
 const adaptive=parseAdaptiveQuestions(lines,meta,filename),legacy=parseQuestions(lines,smartMetadata(meta),filename);
 const a=smartQuality(adaptive),b=smartQuality(legacy);
 // Prefer the adaptive parser when it detects the same number of complete
 // questions and at least as many keys; its source references are richer.
 return a.complete>b.complete||a.complete===b.complete&&a.keys>=b.keys?adaptive:legacy;
}
const smartColKey=k=>normalize(k).replace(/[^a-z0-9]/g,'');
function smartColumns(o){return Object.fromEntries(Object.entries(o).map(([k,v])=>[smartColKey(k),v]))}
function smartGet(o,...names){for(const name of names){const k=smartColKey(name);if(Object.hasOwn(o,k)&&o[k]!==undefined&&o[k]!==null&&String(o[k]).trim()!=='')return o[k]}return ''}
function parseQuestionCsv(text){
 text=smartText(text);
 if(!text)return [];
 let header='',quoted=false;
 for(let c of text){if(c==='"')quoted=!quoted;if(c==='\n'&&!quoted)break;header+=c}
 const counts={';':0,',':0,'\t':0};quoted=false;
 for(const c of header){if(c==='"')quoted=!quoted;if(!quoted&&Object.hasOwn(counts,c))counts[c]++}
 const delimiter=Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];if(!counts[delimiter])throw Error('CSV precisa de cabeçalho e separador (vírgula, ponto e vírgula ou tabulação).');
 let rows=[],row=[],cell='',inQuotes=false;
 for(let i=0;i<text.length;i++){
  const c=text[i];if(c==='"'){if(inQuotes&&text[i+1]==='"'){cell+='"';i++}else if(inQuotes||cell==='')inQuotes=!inQuotes;else cell+=c}
  else if(c===delimiter&&!inQuotes){row.push(cell);cell=''}
  else if(c==='\n'&&!inQuotes){row.push(cell);if(row.some(x=>x.trim()))rows.push(row);row=[];cell=''}
  else cell+=c;
 }
 if(inQuotes)throw Error('CSV com aspas não fechadas.');
 row.push(cell);if(row.some(x=>x.trim()))rows.push(row);
 const names=rows.shift();if(!names?.length)throw Error('CSV vazio.');
 if(new Set(names.map(smartColKey)).size!==names.length)throw Error('O CSV contém colunas duplicadas.');
 if(!names.some(n=>['enunciado','statement','questao','pergunta','question','texto'].includes(smartColKey(n))))throw Error('Cabeçalho CSV não possui coluna enunciado (ou statement).');
 return rows.map((values,i)=>{if(values.length!==names.length)throw Error('Linha '+(i+2)+' do CSV tem '+values.length+' colunas; esperadas '+names.length+'.');return Object.fromEntries(names.map((n,j)=>[n,values[j]]))});
}
function parseQuestionRecords(records,meta={},filename='Arquivo de questões'){
 const common=smartMetadata(meta);
 if(!Array.isArray(records)||!records.length||records.length>10000)throw Error('O arquivo precisa conter entre 1 e 10.000 questões.');
 const questions=records.map((raw,i)=>{
  if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Questão '+(i+1)+': registro deve ser um objeto.');
  const o=smartColumns(raw),g=(...keys)=>smartGet(o,...keys);
  let options=g('alternativas','alternatives','options','opcoes'),alt={};
  if(Array.isArray(options))options.slice(0,5).forEach((v,j)=>{if(v&&typeof v==='object'){const x=smartColumns(v),label=String(smartGet(x,'label','letra')||keys[j]).toUpperCase();if(keys.includes(label))alt[label]=smartText(smartGet(x,'content','texto','text','valor'))}else alt[keys[j]]=smartText(v)});
  else if(options&&typeof options==='object')for(const [k,v] of Object.entries(options)){const label=k.toUpperCase();if(keys.includes(label))alt[label]=smartText(v)}
  for(const k of keys){const v=g(k,'alternativa'+k,'opcao'+k);if(v!=='')alt[k]=smartText(v)}
  let rawAnswer=smartText(g('gabarito','answer','resposta','respostacorreta','correctanswer'));
  let type=/^(?:TF|CE|Certo\s*\/\s*Errado|verdadeiro\s*\/\s*falso)$/i.test(String(g('tipo','type')))||/^(?:CERTO|ERRADO|VERDADEIRO|FALSO)$/i.test(rawAnswer)||common.type==='TF'&&Object.keys(alt).length<=2?'TF':'MC';
  if(type==='TF'&&!Object.keys(alt).length)alt={A:'Certo',B:'Errado'};
  let info={subject:g('disciplina','materia','subject'),topic:g('assunto','topic'),subtopic:g('subassunto','subtopic'),board:g('banca','board'),year:g('ano','year'),institution:g('orgao','institution'),position:g('cargo','position'),difficulty:g('dificuldade','difficulty')};
  info=Object.fromEntries(Object.entries(info).filter(([,v])=>v!=='').map(([k,v])=>[k,smartText(v)]));
  const q=qBase({...info,...common,type,number:Number(g('numero','number'))||i+1,statement:smartText(g('enunciado','statement','questao','pergunta','question','texto')),alternatives:keys.map(label=>({label,content:alt[label]||''})),explanation:smartText(g('comentario','explicacao','justificativa','explanation')),sourceRef:smartText(g('sourceRef','referencia','idexterno','id')||common.sourceRef),sourceUrl:safeSourceUrl(g('sourceUrl','url','link','fonte')||common.sourceUrl),image:safeImg(g('image','imagem'))||null,page:1,endPage:1});
  if(type==='TF'&&q.alternatives.filter(x=>x.content).length>2)q.type='MC';
  const normalized=rawAnswer.replace(/^letra\s+/i,'').replace(/^\(([A-E])\)$/i,'$1');q.answer=useKey(q,/^VERDADEIRO$/i.test(normalized)?'CERTO':/^FALSO$/i.test(normalized)?'ERRADO':normalized);
  if(!q.answer&&rawAnswer){const matches=q.alternatives.filter(a=>a.content&&smartText(a.content)===rawAnswer);if(matches.length===1)q.answer=matches[0].label}
  q.confidence=smartAssessment(q)&&q.answer?'high':'low';q._sourceText=JSON.stringify(raw,null,2);
  assignClassification(q,null,{},fileSection(filename));return q;
 });
 return {questions,key:{},docInfo:{},fileHint:fileSection(filename)};
}
function smartParseFile(text,filename,meta={}){
 if(/\.json$/i.test(filename)||/^\s*[\[{]/.test(text)){
  let data;try{data=JSON.parse(text)}catch(e){if(/\.json$/i.test(filename))throw Error('JSON inválido: '+e.message)}
  if(data!==undefined){const records=Array.isArray(data)?data:data?.questions||data?.questoes||data?.['questões'];if(!Array.isArray(records))throw Error('JSON deve ser uma lista de questões ou um objeto com questions/questoes. Use o modelo do StudyQuest.');return parseQuestionRecords(records,meta,filename)}
 }
 if(/\.(?:csv|tsv)$/i.test(filename)||/^\s*(?:enunciado|statement|pergunta|numero|number)\s*[,;\t]/i.test(text))return parseQuestionRecords(parseQuestionCsv(text),meta,filename);
 return smartParseText(text,meta,filename);
}
// Deduplication deliberately preserves accents, punctuation, case and math;
// option order alone does not make an exact duplicate a new question.
const sqNormalizeExact=s=>smartText(s).replace(/\s+/g,' ');
function questionFingerprint(q){
 if(!q?.statement||!Array.isArray(q.alternatives))return '';
 const stem=sqNormalizeExact(q.statement),options=q.alternatives.map(a=>sqNormalizeExact(a.content)).filter(Boolean).sort();
 if(!stem||options.length<2)return '';
 // If the PDF might contain an unseen illustration, avoid automatic reuse.
 if(!q.image&&/\b(?:figura|imagem|gr[áa]fico|diagrama|mapa|tirinha|ilustra[çc][ãa]o|tabela|charge)\b/i.test(stem))return '';
 return JSON.stringify([q.type||'MC',stem,options,q.image||'']);
}
function questionAnswerIdentity(q){
 if(!q.answer)return '';
 if(q.answer==='X')return 'ANULADA';
 const contents=q.alternatives.filter(a=>a.label===q.answer);
 if(contents.length!==1)return '?'+q.answer;
 const value=sqNormalizeExact(contents[0].content);
 if(q.alternatives.filter(a=>sqNormalizeExact(a.content)===value).length!==1)return '?'+q.answer;
 return 'TEXT:'+value;
}
function planQuestionDuplicates(incoming,existing){
 let index=new Map(),items=[];
 const register=(q,where)=>{const f=questionFingerprint(q);if(f){if(!index.has(f))index.set(f,[]);index.get(f).push({q,...where})}};
 existing.forEach(q=>register(q,{existingId:q.id}));
 let exact=0,conflict=0;
 incoming.forEach((q,i)=>{
  let f=questionFingerprint(q),candidates=f?index.get(f)||[]:[],answer=questionAnswerIdentity(q);
  // Reuse only a question with an identical answer (mapping by option text).
  // An unanswered incoming question may reuse an already corrected version,
  // but a known incoming answer never replaces an unanswered existing item.
  let same=candidates.find(c=>questionAnswerIdentity(c.q)===answer||(!answer&&!!questionAnswerIdentity(c.q)));
  if(same){items.push({kind:same.existingId?'existing':'draft',id:same.existingId,index:same.draftIndex});exact++}
  else {items.push({kind:candidates.length?'conflict':'new'});if(candidates.length)conflict++;register(q,{draftIndex:i})}
 });
 return {items,exact,conflict};
}
function updateDraftDiagnostics(){
 if(!draft||draft.busy)return;
 draft.duplicates=planQuestionDuplicates(draft.questions,S.questions);
 if(draft.reuseDuplicates===undefined)draft.reuseDuplicates=true;
}
function draftReviewReasons(q,d=draft,i=d?.questions.indexOf(q),numbers=null){
 const reasons=[];
 if(!smartAssessment(q))reasons.push('Enunciado, alternativas ou gabarito inválido');
 if(!q.answer)reasons.push('Sem gabarito');
 const opts=q.alternatives.filter(a=>a.content.trim()).map(a=>a.content.normalize('NFC').replace(/\s+/g,' ').trim().toLocaleLowerCase('pt-BR'));if(opts.length>1&&new Set(opts).size!==opts.length)reasons.push('Alternativas repetidas: confira texto, fórmulas ou imagem original.');
 if(q.keyIssue)reasons.push(q.keyIssue);
 if(q.ocrIssue&&!q.reviewed)reasons.push(q.ocrIssue);
 if(q.requiresStatement&&!q.statement.trim())reasons.push('Enunciado ausente no documento original');
 if(!q.subject||!q.topic)reasons.push('Classificação incompleta');
 if(q.confidence==='low'&&!q.reviewed)reasons.push('Baixa confiança na extração');
 if(!q.reviewed&&(d?.duplicates?.items[i]?.kind==='conflict'||d?.batchConflicts?.[i]))reasons.push('Gabarito divergente ou questão repetida');
 if((numbers?numbers.get(q.number):d?.questions.filter(x=>x.number===q.number).length)>1)reasons.push('Numeração repetida');
 return reasons;
}
function draftNeedsReview(q){return draftReviewReasons(q).length>0}
function draftPendingIndices(d=draft){
 // Precompute repeated numbers once for large workbooks.
 if(!d?.questions)return [];
 const numbers=new Map();for(const q of d.questions)numbers.set(q.number,(numbers.get(q.number)||0)+1);
 return d.questions.flatMap((q,i)=>draftReviewReasons(q,d,i,numbers).length?[i]:[]);
}
function draftVisibleIndices(d=draft){return d.pendingOnly?draftPendingIndices(d):d.questions.map((_,i)=>i)}
function setDraftFilter(pending){applyDraftFields();draft.pendingOnly=pending;render()}
function nextDraftPending(){applyDraftFields();if(!draft)return;draft.pendingOnly=true;let indices=draftPendingIndices();if(!indices.length){render();return toast('Nenhuma questão pendente.')}jumpDraft(indices.find(i=>i>draft.idx)??indices[0])}
function moveDraft(step,review=false){
 applyDraftFields();if(!draft)return;const old=draft.idx;
 if(review){draft.questions[old].reviewed=true;updateDraftDiagnostics()}
 const indices=draftVisibleIndices();
 const next=step>0?indices.find(i=>i>old):indices.slice().reverse().find(i=>i<old);
 if(next!==undefined){draft.idx=next;draft.originalPage=draft.questions[next].page;render()}
 else render();
}
function dropIncompleteDraft(){
 applyDraftFields();if(!draft)return;let valid=draft.questions.filter(smartAssessment),count=draft.questions.length-valid.length;
 if(!count)return toast('Nenhuma questão estruturalmente incompleta.');
 if(!valid.length)return toast('Todas estão incompletas. Corrija pelo menos uma antes de remover.');
 if(!confirm('Excluir da importação '+count+' questão(ões) sem enunciado, alternativas ou gabarito válido? Elas não entrarão no caderno.'))return;
 draft.questions=valid;draft.idx=Math.min(draft.idx,valid.length-1);draft.originalPage=valid[draft.idx].page;updateDraftDiagnostics();render();
}
const IMPORT_TEXT_MAX=12*1024*1024, IMPORT_PDF_MAX=50*1024*1024;
function beginTextDraft(raw,name,meta={}){
 let result=smartParseFile(raw,name,meta);
 if(!result.questions.length)throw Error('Nenhuma questão detectada. Numere as questões e use A), B), C) … ou importe o modelo JSON/CSV.');
 if(result.questions.length>10000)throw Error('Divida em lotes de até 10.000 questões.');
 let key={...result.key};initialKeyIssues(result.questions,result.keyReport||result.key?._report);if(meta.manualKey)applyKeyReport(result.questions,key,analyzeKeyText(meta.manualKey),{manual:true});
 const ref=safeSourceUrl(meta.sourceUrl);
 for(let q of result.questions){if(!q.keyIssue)q.answer=useKey(q,key[q.number])||q.answer;if(ref&&!q.sourceUrl)q.sourceUrl=ref}
 draft={busy:false,questions:result.questions,key,idx:0,originalPage:1,pageCount:1,metadata:smartMetadata(meta),autoDocInfo:result.docInfo||{},fileHint:result.fileHint||null,name:meta.name||name.replace(/\.(?:txt|json|csv|tsv)$/i,''),file:{name,size:0},sourceKind:'text',sourceText:raw.slice(0,60000),sourceUrl:ref,warning:'Confira a origem, a classificação e o gabarito. O StudyQuest não inventa respostas.'};
 updateDraftDiagnostics();render();toast(result.questions.length+' questões encontradas. Revise antes de publicar.');
}
async function importTextOrFile(meta){
 if(draft?.busy||!dbOK)return toast('Aguarde ou verifique o armazenamento local.');
 const f=selectedQuestionFile;
 try{
  if(f&&f.size>IMPORT_TEXT_MAX)throw Error('Arquivo de texto acima de 12 MiB. Divida o material em lotes menores.');
  const raw=f?await f.text():String(meta.importText||'');
  if(new Blob([raw]).size>IMPORT_TEXT_MAX)throw Error('Texto acima de 12 MiB.');
  if(!raw.trim())throw Error('Cole questões ou escolha um arquivo TXT, JSON ou CSV.');
  beginTextDraft(raw,f?.name||'Questões importadas',meta);
 }catch(e){toast('Não foi possível importar: '+e.message)}
}
async function importDirectUrl(meta){
 if(draft?.busy||!dbOK)return toast('Aguarde ou verifique o armazenamento local.');
 const url=safeSourceUrl(meta.directUrl,true);
 if(!url)return toast('Informe um link direto HTTPS de um PDF, TXT, JSON ou CSV acessível.');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),90000);
 draft={busy:true,progress:0,status:'Baixando arquivo público…',questions:[],file:{name:url},name:meta.name||'Importação por link'};render();
 try{
  const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,cache:'no-store'});
  if(!response.ok)throw Error('O servidor retornou HTTP '+response.status+'.');
  if(response.url&&!safeSourceUrl(response.url,true))throw Error('Redirecionamento inseguro.');
  const contentType=(response.headers.get('content-type')||'').toLowerCase();
  const pathname=new URL(response.url||url).pathname;let name=decodeURIComponent(pathname.split('/').at(-1)||'questoes');
  if(contentType.includes('text/html')||/\.html?$/i.test(name))throw Error('Este link abre uma página web, não um arquivo direto. Copie as questões para Texto e arquivos, ou baixe o PDF e envie como arquivo.');
  const length=Number(response.headers.get('content-length'))||0;
  if(length>IMPORT_PDF_MAX)throw Error('Arquivo acima do limite de 50 MiB.');
  let chunks=[],received=0;
  if(response.body?.getReader){const reader=response.body.getReader();try{for(;;){const x=await reader.read();if(x.done)break;received+=x.value.byteLength;if(received>IMPORT_PDF_MAX){await reader.cancel();throw Error('Arquivo acima de 50 MiB.')}chunks.push(x.value);const bar=$('#import-progress');if(bar&&length)bar.style.width=pct(received,length)+'%';const p=$('#import-progress-text');if(p)p.textContent=(received/1048576).toFixed(1)+' MiB recebidos';}}finally{reader.releaseLock()}}
  else{const b=await response.arrayBuffer();received=b.byteLength;if(received>IMPORT_PDF_MAX)throw Error('Arquivo acima de 50 MiB.');chunks=[b]}
  const blob=new Blob(chunks,{type:contentType||'application/octet-stream'}),head=await blob.slice(0,1024).text();
  if(head.includes('%PDF-')){
   if(!/\.pdf$/i.test(name))name+='.pdf';
   selectedPdfFile=new File([blob],name,{type:'application/pdf'});selectedKeyFile=null;draft=null;
   await parseImport({...meta,sourceUrl:url});return;
  }
  if(blob.size>IMPORT_TEXT_MAX)throw Error('Arquivo de texto acima de 12 MiB.');
  if(/^\s*<(?:!doctype|html|head|body)/i.test(head))throw Error('O link abre uma página HTML. Copie as questões manualmente.');
  if(!/\.(?:json|csv|tsv|txt)$/i.test(name)){if(contentType.includes('json'))name+='.json';else if(contentType.includes('csv'))name+='.csv';else if(contentType.includes('text/plain'))name+='.txt';else throw Error('Formato não reconhecido. Utilize um link direto PDF, TXT, JSON ou CSV.')}
  draft=null;beginTextDraft(await blob.text(),name,{...meta,sourceUrl:url});
 }catch(e){draft=null;render();toast(e instanceof TypeError?'O site bloqueou o acesso direto (CORS) ou está sem conexão. Baixe o arquivo e importe localmente.':e.name==='AbortError'?'O download demorou demais. Tente baixar o arquivo manualmente.':e.message)}
 finally{clearTimeout(timer)}
}
function searchOnlineQuestions(){
 const query=String($('#internet-query')?.value||'').trim();if(!query)return toast('Digite o concurso, banca ou assunto que quer pesquisar.');
 window.open('https://www.google.com/search?q='+encodeURIComponent(query+' questões prova concurso filetype:pdf'),'_blank','noopener,noreferrer');
}
function exportQuestionPack(){
 const list=filterQuestions(filters);if(!list.length)return toast('Nenhuma questão nos filtros atuais.');
 if(!confirm('Exportar '+list.length+' questão(ões) filtradas com gabaritos e comentários, sem seu histórico e anotações? Respeite os direitos de uso do conteúdo.'))return;
 const fields=['number','statement','alternatives','answer','type','subject','topic','subtopic','board','year','institution','position','difficulty','explanation','sourceRef','sourceUrl','image'];
 const questions=list.map(q=>Object.fromEntries(fields.filter(k=>q[k]!==undefined&&q[k]!==null).map(k=>[k,q[k]])));
 fileDownload(new Blob([JSON.stringify({format:'studyquest-questions',version:1,questions},null,2)],{type:'application/json'}),'StudyQuest-questoes-'+day()+'.json');toast('Pacote de questões exportado.');
}
function downloadQuestionTemplate(format){
 const sample={number:1,statement:'Qual é o resultado de 2 + 2?',alternatives:[{label:'A',content:'3'},{label:'B',content:'4'},{label:'C',content:'5'},{label:'D',content:'6'},{label:'E',content:'7'}],answer:'B',subject:'Matemática',topic:'Operações básicas',board:'Autoral',explanation:'2 + 2 = 4.'};
 if(format==='json')fileDownload(new Blob([JSON.stringify({format:'studyquest-questions',version:1,questions:[sample]},null,2)],{type:'application/json'}),'StudyQuest-modelo.json');
 else fileDownload(new Blob(['\ufeffnumero;enunciado;A;B;C;D;E;gabarito;disciplina;assunto;banca;ano;orgao;cargo;comentario;fonte\n1;"Qual é o resultado de 2 + 2?";3;4;5;6;7;B;Matemática;Operações básicas;Autoral;;;;"2 + 2 = 4.";\n'],{type:'text/csv;charset=utf-8'}),'StudyQuest-modelo.csv');
}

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

/* Pure model: independently sync each question, attempt, notebook, document,
   note, review, flag, result, profile and active session. */
const SQ_ARRAYS=['questions','notebooks','documents','attempts','results'];
const SQ_MAPS=['notes','flags','reviews'];
const SQ_KIND=new Set([...SQ_ARRAYS,...SQ_MAPS,'profile','session']);
const SQ_VALID_ID=/^[a-zA-Z0-9_-]{1,200}$/;
const sqKey=(kind,id)=>kind+'|'+id;
const sqCanonical=x=>JSON.stringify(x,(_k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
// Fast structural path for JSON records; fallback for uncommon non-JSON values.
function sqJsonEqual(a,b,depth=0){
 if(a===b)return true;
 if(depth>40)return sqCanonical(a)===sqCanonical(b);
 if(a===undefined||b===undefined)return false;
 if(a===null||b===null||typeof a!=='object'||typeof b!=='object')return sqCanonical(a)===sqCanonical(b);
 if(Array.isArray(a)||Array.isArray(b)){
  if(!Array.isArray(a)||!Array.isArray(b)||a.length!==b.length)return false;
  for(let i=0;i<a.length;i++)if(!sqJsonEqual(a[i]===undefined?null:a[i],b[i]===undefined?null:b[i],depth+1))return false;
  return true;
 }
 if(Object.prototype.toString.call(a)!=='[object Object]'||Object.prototype.toString.call(b)!=='[object Object]')return sqCanonical(a)===sqCanonical(b);
 const ka=Object.keys(a).filter(k=>a[k]!==undefined),kb=Object.keys(b).filter(k=>b[k]!==undefined);
 if(ka.length!==kb.length)return false;
 for(const k of ka)if(!Object.hasOwn(b,k)||!sqJsonEqual(a[k],b[k],depth+1))return false;
 return true;
}
const sqSame=(a,b)=>sqJsonEqual(a,b);
function sqEncode(state,positionBase=null){
 const out=new Map();
 const add=(kind,id,value,position=0)=>{
  if(typeof id!=='string'||!SQ_VALID_ID.test(id)||id==='__proto__'||id==='constructor'||id==='prototype')throw Error('Identificador de registro incompatível. Exporte um backup.');
  const key=sqKey(kind,id),prior=positionBase?.get(key);
  if(prior&&prior.record.position===position&&sqSame(prior.record.value,value)){out.set(key,prior);return}
  out.set(key,{kind,id,record:{position,value:structuredClone(value)}});
 };
 for(const kind of SQ_ARRAYS){
  let max=-1;
  if(positionBase)for(const r of positionBase.values())if(r.kind===kind)max=Math.max(max,Number(r.record.position)||0);
  for(const [position,v] of (state[kind]||[]).entries()){
   const prior=positionBase?.get(sqKey(kind,v.id));
   add(kind,v.id,v,positionBase?(prior?Number(prior.record.position)||0:++max):position);
  }
 }
 for(const kind of SQ_MAPS)for(const [id,v] of Object.entries(state[kind]||{}))add(kind,id,v);
 if(!sqSame(state.profile,initState().profile))add('profile','one',state.profile);
 if(state.session){const session={...state.session};delete session.lastTick;add('session','one',session)}
 return out;
}
function sqValidRecord(row){
 return !!row&&SQ_KIND.has(row.kind)&&typeof row.id==='string'&&SQ_VALID_ID.test(row.id)&&!['__proto__','constructor','prototype'].includes(row.id)&&
 (row.deleted===true||row.record&&typeof row.record==='object'&&Object.hasOwn(row.record,'value')&&
 (!SQ_ARRAYS.includes(row.kind)||row.record.value?.id===row.id));
}
function sqApplyDelta(map,changes){
 const out=new Map(map);
 for(const row of changes){if(!sqValidRecord(row))throw Error('Registro inválido recebido da nuvem.');
  const key=sqKey(row.kind,row.id);
  if(row.deleted===true)out.delete(key);
  else out.set(key,{kind:row.kind,id:row.id,record:row.record});
 }
 return out;
}
function sqDecode(map){
 const s=initState(),arrays=Object.fromEntries(SQ_ARRAYS.map(k=>[k,[]]));
 for(const row of map.values()){
  if(!sqValidRecord(row))throw Error('Estado inválido recebido da nuvem.');
  const v=structuredClone(row.record.value);
  if(SQ_ARRAYS.includes(row.kind))arrays[row.kind].push({v,p:Number(row.record.position)||0,id:row.id});
  else if(SQ_MAPS.includes(row.kind))s[row.kind][row.id]=v;
  else if(row.kind==='profile'&&row.id==='one')s.profile=v;
  else if(row.kind==='session'&&row.id==='one')s.session={...v,lastTick:Date.now()};
 }
 for(const k of SQ_ARRAYS)s[k]=arrays[k].sort((a,b)=>a.p-b.p||String(a.v.at||a.v.createdAt||'').localeCompare(String(b.v.at||b.v.createdAt||''))||a.id.localeCompare(b.id)).map(x=>x.v);
 // An attempt's order must follow chronology, even when two devices create
 // attempts at the same original array position.
 s.attempts.sort((a,b)=>String(a.at||'').localeCompare(String(b.at||''))||a.id.localeCompare(b.id));
 s.results.sort((a,b)=>String(a.at||'').localeCompare(String(b.at||''))||a.id.localeCompare(b.id));
 if(!validBackup({format:'studyquest-backup',version:1,state:s}))throw Error('Os dados recebidos são incompatíveis. Seus dados locais foram preservados.');
 // Deleted question IDs may appear in a session/notebook on another device;
 // the existing app ignores missing IDs. Do not remove histories implicitly.
 return s;
}
function sqDiff(base,next){
 const changes=[];
 for(const [k,v] of next)if(!sqSame(base.get(k),v))changes.push({...v,deleted:false});
 for(const [k,v] of base)if(!next.has(k))changes.push({kind:v.kind,id:v.id,deleted:true,record:null});
 return changes;
}
function sqMerge(base,local,remote,choice=null){
 const all=new Set([...base.keys(),...local.keys(),...remote.keys()]),merged=new Map(),conflicts=[];
 for(const key of all){
  const b=base.get(key),l=local.get(key),r=remote.get(key);
  const lc=!sqSame(b,l),rc=!sqSame(b,r);
  let value;
  if(lc&&rc&&!sqSame(l,r)){
   conflicts.push({key,kind:(l||r||b).kind,id:(l||r||b).id});
   value=choice==='cloud'?r:l;
  }else value=lc?l:r;
  if(value!==undefined)merged.set(key,value);
 }
 return {merged,conflicts};
}
function sqBatches(changes,max=200,bytes=1500000){
 const result=[];let part=[],size=2;
 for(const change of changes){const n=new TextEncoder().encode(JSON.stringify(change)).length+1;
  if(part.length&&(part.length>=max||size+n>bytes)){result.push(part);part=[];size=2}
  part.push(change);size+=n;
 }
 if(part.length)result.push(part);
 return result;
}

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

// Pure selection and report helpers. Do not alter the bank, history or question IDs.
function studySubject(q){return String(q?.subject||'').trim()||'Sem disciplina'}
function planStudyIds(ids,questions,opts={}){
 const byId=new Map(questions.map(q=>[q.id,q]));
 const candidates=[...new Set(ids)].filter(qid=>byId.has(qid));
 const count=Math.min(candidates.length,Math.max(1,Math.floor(Number(opts.count)||candidates.length)));
 const latest=new Map();
 for(const a of opts.attempts||[])latest.set(a.qid,a);
 const rank=qid=>{
  const attempt=latest.get(qid);
  if(opts.priority==='new')return attempt?1:0;
  if(opts.priority==='reinforce'){
   const due=opts.reviews?.[qid]?.due;
   if(due&&opts.today&&due<=opts.today)return 0;
   if(opts.flags?.[qid]?.doubt||attempt?.correct===false)return 1;
   if(byId.get(qid).difficulty==='Difícil')return 2;
   if(!attempt)return 3;
   return 4;
  }
  return 0;
 };
 const rng=opts.rng||Math.random;
 function shuffled(items){
  const result=items.slice();
  if(opts.shuffle)for(let i=result.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[result[i],result[j]]=[result[j],result[i]]}
  return result;
 }
 const ordered=items=>shuffled(items).sort((a,b)=>rank(a)-rank(b));
 if(opts.distribution!=='balanced')return ordered(candidates).slice(0,count);
 const groups=new Map();
 for(const qid of candidates){const key=studySubject(byId.get(qid));if(!groups.has(key))groups.set(key,[]);groups.get(key).push(qid)}
 // One per available subject per round; subjects with few items simply exhaust.
 // Priority is applied WITHIN each subject, so balancing is never silently lost.
 let queues=shuffled([...groups.values()]).map(ids=>({items:ordered(ids),index:0}));
 const result=[];
 while(queues.length&&result.length<count){
  for(const queue of queues){if(result.length===count)break;result.push(queue.items[queue.index++])}
  queues=queues.filter(q=>q.index<q.items.length);
 }
 return result;
}
function sessionSubjectResults(answers,questions=[]){
 const byId=new Map(questions.map(q=>[q.id,q]));
 const groups=new Map();
 for(const a of answers||[]){
  // Older results do not contain a subject snapshot; use the current tag when available.
  const name=typeof a.subject==='string'?studySubject(a):studySubject(byId.get(a.qid));
  if(!groups.has(name))groups.set(name,{name,total:0,c:0,w:0,u:0,skipped:0});
  const g=groups.get(name);g.total++;
  if(!a.selected)g.skipped++;
  else if(a.correct===true)g.c++;
  else if(a.correct===false)g.w++;
  else g.u++;
 }
 return [...groups.values()].map(g=>({...g,rate:g.c+g.w?Math.round(g.c/(g.c+g.w)*100):null})).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
}
function sessionWrongIds(result,questions){
 const available=new Set(questions.map(q=>q.id));
 return [...new Set((result?.answers||[]).filter(a=>a.selected&&a.correct===false&&available.has(a.qid)).map(a=>a.qid))];
}

/* Questões autorais, sem reprodução de provas comerciais. Formato:
   tópico | enunciado | correta | quatro distratores | comentário | fonte opcional.
   Identificadores de cada bloco são estáveis; acrescente novos itens ao final. */
const CATALOG_PT=`
pt01|Uma biblioteca passou a abrir também aos domingos. No primeiro mês, aumentou o número de empréstimos. Qual conclusão é sustentada pelo texto?|Houve aumento de empréstimos após a mudança.|Os livros ficaram mais baratos.|Todos os leitores passaram a frequentá-la no domingo.|A mudança foi a única causa possível do aumento.|A biblioteca deixou de abrir nos demais dias.|O texto estabelece sequência temporal, não prova causalidade exclusiva.
pt01|Leia: "A praça foi reformada, mas poucos moradores a frequentaram durante a semana." O contraste indica que:|a reforma não garantiu grande frequência.|a praça permaneceu fechada.|a semana foi chuvosa.|nenhum morador aprovou a obra.|a reforma foi cancelada.|O conectivo mas opõe a expectativa de maior uso ao resultado.
pt01|Em "O ônibus atrasou; por isso, Ana chegou depois do início da aula", qual informação é explícita?|Ana perdeu o início da aula.|Ana desistiu de estudar.|O motorista errou o trajeto.|A aula foi cancelada.|Ana saiu de casa tarde.|Chegar depois do início implica não estar presente quando ela começou.
pt02|Um texto apresenta ingredientes e etapas para preparar uma sopa. Qual gênero predomina?|Receita culinária.|Notícia.|Crônica narrativa.|Artigo de opinião.|Poema lírico.|Uma receita orienta a execução de um procedimento.
pt02|Um relatório afirma que as bibliotecas devem receber investimentos e apresenta dados para defender essa tese. Qual tipo textual predomina?|Argumentativo.|Descritivo espacial.|Narrativo ficcional.|Injuntivo.|Dialogal.|A defesa de um ponto de vista por razões caracteriza argumentação.
pt02|Em "A parede era azul, o teto baixo e as janelas amplas", predomina a tipologia:|descritiva.|argumentativa.|injuntiva.|narrativa.|expositiva causal.|Há caracterização de propriedades simultâneas, não uma sequência de ações.
pt03|Em "A notícia caiu como uma pedra sobre a família", identifica-se:|comparação.|metonímia.|eufemismo.|pleonasmo.|aliteração.|A aproximação explícita usa o conectivo como.
pt03|Em "A cidade acordou assustada", a atribuição de ação humana à cidade exemplifica:|personificação.|ironia.|hipérbole.|sinestesia.|anáfora.|A cidade é figuradamente tratada como ser capaz de acordar.
pt03|Em "Já lhe pedi isso mil vezes!", o exagero expressa:|hipérbole.|metonímia.|antítese.|eufemismo.|paradoxo.|O número é exagerado para intensificar a insistência.
pt04|Em "Embora estivesse cansada, terminou a leitura", embora introduz:|concessão.|causa.|finalidade.|adição.|proporção.|O cansaço é um obstáculo que não impede a ação.
pt04|Em "Estude agora, para que possa descansar depois", a oração iniciada por para que expressa:|finalidade.|comparação.|oposição.|consequência necessária.|alternância.|O descanso posterior é apresentado como objetivo.
pt04|Em "Como faltou energia, a reunião foi adiada", a oração inicial indica:|causa.|concessão.|condição.|conformidade.|tempo.|A falta de energia explica o adiamento.
pt05|Assinale a grafia correta.|exceção|excessão|eseção|ecessão|exceçção|A forma normativa é exceção, com xc e ç.
pt05|Qual palavra está grafada corretamente?|privilégio|previlégio|privelégio|priviléjio|prevelégio|Privilégio tem i na primeira e na segunda sílabas.
pt05|Assinale a expressão conforme a ortografia vigente.|anti-inflamatório|antiinflamatório|anti inflamatório|antinflamatório|anti-inflamatorio|Prefixo terminado em i seguido de i recebe hífen; inflamatório é acentuado.
pt06|Qual palavra é proparoxítona?|lâmpada|café|papel|janela|caderno|A sílaba tônica de lâmpada é a antepenúltima.
pt06|Qual par segue a regra de acentuação das oxítonas terminadas em e ou o?|café e avô|médico e lâmpada|fácil e útil|saída e país|órgão e sótão|Café e avô têm tonicidade na última sílaba e terminação prevista.
pt06|Por que "saída" recebe acento?|O i tônico forma hiato em sílaba separada.|É proparoxítona.|Termina em s.|É oxítona terminada em a.|O ditongo é aberto.|Em sa-í-da, o i tônico constitui sílaba própria após vogal.
pt07|Na frase "Os alunos chegaram cedo", cedo é:|advérbio de tempo.|adjetivo.|substantivo.|pronome.|preposição.|Modifica chegaram, situando temporalmente a ação.
pt07|Em "Aqueles livros pertencem à escola", aqueles é:|pronome demonstrativo.|artigo indefinido.|numeral ordinal.|advérbio.|conjunção.|O demonstrativo situa os referentes em relação aos interlocutores.
pt07|Em "Ela comprou dois cadernos", dois é:|numeral cardinal.|artigo definido.|pronome relativo.|advérbio de intensidade.|substantivo abstrato.|Dois indica quantidade exata.
pt08|Assinale a frase em que o acento grave é obrigatório.|Entregou o relatório à diretora.|Começou à estudar cedo.|Chegou à pé.|Falou à Pedro.|Visitou à uma escola.|Entregar algo a alguém exige preposição a; diretora admite artigo a.
pt08|Em qual expressão NÃO se emprega crase?|a prazo|à noite|às vezes|à direita|à medida que|Prazo é substantivo masculino nessa locução.
pt08|Complete: "A reunião começará ___ oito horas."|às|as|há|aos|à|A indicação de hora determinada emprega preposição a mais artigo as.
pt09|Em "Os jovens organizaram a feira", qual é o objeto direto?|a feira|Os jovens|organizaram|jovens|a|O termo completa diretamente o verbo organizar.
pt09|Em "Faltaram três alunos à aula", o sujeito é:|três alunos.|à aula.|indeterminado.|Faltaram.|aula.|O verbo concorda no plural com três alunos, sujeito posposto.
pt09|Em "Espero que você volte", a oração subordinada exerce a função de:|objeto direto.|sujeito.|adjunto adnominal.|vocativo.|aposto.|A oração completa o sentido de espero sem preposição.
pt10|Em "O livro que li era extenso", que funciona como:|pronome relativo.|interjeição.|preposição.|artigo.|conjunção integrante.|Retoma livro e exerce função na oração que introduz.
pt10|Em "Vendem-se bicicletas", o se é:|partícula apassivadora.|pronome reflexivo recíproco.|conjunção condicional.|índice de indeterminação do sujeito.|partícula expletiva.|Equivale a bicicletas são vendidas; há sujeito paciente plural.
pt11|Em "Marina chegou. Ela trouxe livros", o pronome ela estabelece:|retomada anafórica de Marina.|contradição do primeiro período.|mudança de referente obrigatória.|causa explícita.|tempo futuro.|Ela recupera a pessoa mencionada antes, criando coesão.
pt11|Em "Rafael comprou uma caneta. O objeto era azul", a expressão o objeto:|retoma caneta por termo mais geral.|antecipa um personagem não apresentado.|introduz conclusão matemática.|marca uma oposição.|elimina o referente anterior.|A substituição lexical pelo hiperônimo objeto conecta as frases.
pt12|Qual frase emprega corretamente a vírgula para isolar vocativo?|Colegas, prestem atenção.|Os colegas, chegaram cedo.|A professora corrigiu, as provas.|A reunião, acabou.|O livro de, Ana sumiu.|Colegas é chamamento; separa-se por vírgula.
pt12|Em "João, meu vizinho, viajou", as vírgulas isolam:|aposto explicativo.|objeto direto.|sujeito simples.|predicativo do objeto.|adjunto adverbial de lugar.|Meu vizinho explica quem é João.
pt12|Em "Trouxe lápis, borracha e régua", a primeira vírgula:|separa elementos de uma enumeração.|separa sujeito de verbo.|introduz vocativo.|indica pergunta.|isola uma oração causal.|Lápis e borracha são termos coordenados da lista.
pt13|Qual frase respeita a concordância verbal padrão?|Existem várias soluções.|Existe várias soluções.|Houveram muitas dúvidas.|Fazem dois anos que estudo.|Os livros chegou.|Existir tem sujeito plural; haver existencial e fazer temporal são impessoais.
pt13|Complete: "Seguem ___ as cópias dos documentos."|anexas|anexa|anexo|anexos|anexado|Anexas concorda com cópias, feminino plural.
pt13|Qual alternativa está correta quanto ao verbo haver com sentido de existir?|Havia muitos candidatos.|Haviam muitos candidatos.|Houveram muitos candidatos.|Haverão muitos candidatos.|Haviam candidatos suficientes ontem.|Haver existencial permanece na terceira pessoa do singular.
pt14|Na acepção de ver, a regência formal de assistir está correta em:|Assistimos ao filme.|Assistimos o filme, sem preposição.|Assistimos do filme.|Assistimos pelo filme.|Assistimos com o filme.|Na tradição normativa cobrada em concursos, assistir a algo exige a.
pt14|Complete conforme a norma-padrão: "Prefiro estudar ___ improvisar."|a|do que|mais que|de|com|A construção normativa é preferir uma coisa a outra.
pt14|Qual construção emprega corretamente a regência de obedecer?|Obedeceu às instruções.|Obedeceu as instruções.|Obedeceu pelas instruções.|Obedeceu nas instruções.|Obedeceu com as instruções.|O verbo exige a, que se funde com o artigo as.
pt15|Qual frase exemplifica próclise motivada por palavra negativa?|Não me contaram a verdade.|Contaram-me a verdade.|Dar-lhe-ei notícias.|Diga-me seu nome.|Entregou-se o documento.|Não atrai o pronome para antes do verbo.
pt15|Qual alternativa apresenta ênclise?|Informe-me o horário.|Não me informe o horário.|Quem me informou?|Eu lhe informarei depois.|Talvez me informem.|Na ênclise, o pronome vem após o verbo com hífen.
pt16|A palavra "infeliz" foi formada por:|derivação prefixal.|derivação sufixal.|composição por justaposição.|composição por aglutinação.|abreviação.|O prefixo in- modifica feliz.
pt16|A palavra "passatempo" resulta de:|composição por justaposição.|sufixação.|prefixação.|derivação regressiva.|flexão nominal.|Combina passa e tempo sem perda fonética relevante.
pt17|No contexto "Ele é uma fera em matemática", fera significa:|pessoa muito habilidosa.|animal selvagem literalmente.|pessoa sempre agressiva.|objeto frágil.|disciplina escolar.|O sentido figurado atribui grande competência.
pt17|Qual é um antônimo de ampliar?|reduzir|alargar|expandir|estender|aumentar|Reduzir exprime diminuição, o oposto de ampliar.
pt18|Num diálogo informal, alguém diz "Tô chegando". Essa forma ilustra principalmente:|variação de registro conforme a situação.|ausência de gramática na fala.|erro que impede toda comunicação.|linguagem exclusiva de textos legais.|inexistência de variação linguística.|A fala informal pode reduzir estou; registros variam com contexto.
pt18|Em regiões diferentes, mandioca, macaxeira e aipim podem nomear o mesmo alimento. Isso exemplifica:|variação regional do vocabulário.|mudança da classe gramatical.|concordância nominal.|homonímia obrigatória.|colocação pronominal.|As escolhas lexicais variam geograficamente.
pt10|Em "Se chover, ficaremos em casa", se introduz uma oração de:|condição.|causa.|concessão.|comparação.|finalidade.|A chuva é a condição hipotética para permanecer em casa.
pt16|A palavra "bondade", formada a partir de bom, ilustra:|derivação sufixal.|composição por justaposição.|prefixação.|sigla.|onomatopeia.|O sufixo -dade forma substantivo abstrato.
`;
const CATALOG_HI=`
hi01|Qual donatário se destacou na implantação da capitania de Pernambuco no século XVI?|Duarte Coelho.|Maurício de Nassau.|Tomé de Sousa.|Mem de Sá.|Martim Afonso de Sousa.|Duarte Coelho foi o primeiro donatário pernambucano.|duarte
hi01|O sistema de capitanias hereditárias buscava principalmente:|transferir a particulares encargos da colonização.|instituir repúblicas municipais independentes.|abolir a produção agrícola.|impedir toda ocupação do litoral.|separar Portugal do Atlântico.|A Coroa delegava povoamento e exploração a donatários.|duarte
hi01|O encontro entre colonizadores e povos indígenas deve ser compreendido como:|processo de alianças, conflitos e imposições.|ocupação de território sem habitantes.|convivência sempre igualitária.|migração exclusivamente africana.|processo sem resistência.|Os povos originários possuíam sociedades próprias e reagiram de modos diversos.
hi01|As capitanias eram concedidas por qual autoridade?|Coroa portuguesa.|Assembleia republicana brasileira.|Companhia das Índias Ocidentais.|Câmara de Recife.|Império francês.|O sistema integrava a política colonial portuguesa.
hi01|Por que não é correto tratar Duarte Coelho como governador holandês?|Sua atuação pertence à implantação portuguesa do século XVI.|Ele governou Recife em 1848.|Era dirigente republicano em 1817.|Era líder dos mascates.|Atuou no Estado Novo.|O donatário antecedeu em quase um século a ocupação neerlandesa.|duarte
hi02|Qual produto sustentou grande parte da economia colonial da Zona da Mata pernambucana?|Açúcar de cana.|Borracha amazônica.|Café paulista.|Ouro de Minas Gerais.|Erva-mate paranaense.|Os engenhos açucareiros estruturaram produção e exportação.
hi02|A grande propriedade açucareira colonial era marcada predominantemente por:|produção exportadora e trabalho escravizado.|minifúndios industriais assalariados.|produção exclusiva para autoconsumo.|cooperativismo sem hierarquias.|ausência de comércio marítimo.|O complexo da cana articulava latifúndio, escravização e exportação.
hi02|Qual elemento favoreceu a inserção do açúcar pernambucano no comércio atlântico?|Proximidade de portos e demanda externa.|Isolamento completo da Europa.|Proibição de exportações.|Ausência de lavouras litorâneas.|Economia exclusivamente mineral.|A navegação conectava os engenhos aos mercados externos.
hi02|Nos engenhos, a casa-grande e a senzala exprimiam sobretudo:|hierarquias de poder e escravização.|igualdade de propriedade.|separação entre países soberanos.|divisão partidária republicana.|urbanização industrial do século XX.|A organização espacial materializava relações sociais desiguais.
hi02|A economia do açúcar ajudou a formar qual elite colonial?|Senhores de engenho.|Operários ferroviários.|Burgueses industriais automobilísticos.|Garimpeiros de diamantes de Goiás.|Funcionários de Brasília.|Terra, engenhos e trabalho escravizado concentravam riqueza.
hi03|Na formação colonial, Recife se destacou especialmente por:|atividades portuárias e mercantis.|extração de ouro no sertão.|produção de borracha amazônica.|isolamento da navegação.|capital federal republicana.|O porto impulsionou o comércio.
hi03|A antiga Olinda estava associada especialmente a:|centralidade administrativa e elite senhorial.|mineração subterrânea.|colonização exclusivamente holandesa.|indústria automobilística colonial.|fundação de Brasília.|Olinda foi centro político de Pernambuco português.|olinda
hi03|O sítio histórico de Olinda conserva principalmente:|traços da urbanização colonial portuguesa.|arquitetura exclusiva do século XXI.|cidades subterrâneas indígenas.|arranha-céus do Estado Novo.|estrutura de capital planejada no cerrado.|Igrejas, sobrados e disposição urbana preservam a formação colonial.|olinda
hi03|Que relação econômica unia os espaços coloniais de Olinda e Recife?|Produção senhorial e escoamento mercantil pelo porto.|Comércio de petróleo no pré-sal.|Exportação de café de São Paulo exclusivamente.|Mineração de carvão no Sul.|Ausência de contatos comerciais.|Engenhos e circulação portuária eram atividades interdependentes.
hi04|Em qual século ocorreu a ocupação neerlandesa de Pernambuco?|XVII.|XV.|XVI.|XVIII.|XIX.|A conquista de 1630 e a restauração de 1654 situam-se no século XVII.|ponte
hi04|Qual instituição se associou à expansão neerlandesa no Nordeste?|Companhia das Índias Ocidentais.|Casa de Bragança exclusivamente.|Companhia de Jesus como empresa mercantil holandesa.|Banco do Brasil.|Organização das Nações Unidas.|A companhia atuou na conquista e na exploração comercial.
hi04|O governo de Nassau no Recife foi associado a:|reformas urbanas e obras como pontes.|fundação de Brasília.|implantação do Estado Novo brasileiro.|Guerra de Canudos.|abolição nacional da escravidão.|Nassau promoveu intervenções urbanas no Recife neerlandês.|nassau
hi04|Qual personagem governou o Brasil neerlandês entre 1637 e 1644?|Maurício de Nassau.|Duarte Coelho.|Frei Caneca.|Dom Pedro II.|Joaquim Nabuco.|Nassau administrou a colônia da companhia nesse período.|nassau
hi04|A presença de artistas e naturalistas no governo nassoviano contribuiu para:|registros visuais e científicos do território.|fim imediato do comércio açucareiro.|formação de partido republicano.|criação do voto feminino.|industrialização automobilística.|A comitiva documentou paisagens, fauna, flora e habitantes.|nassau
hi04|A restauração de Pernambuco em 1654 significou:|fim do domínio neerlandês na região.|independência do Brasil.|início da ocupação de 1630.|coroação de Pedro I.|proclamação da República.|A restauração reintegrou a região à administração portuguesa.|ponte
hi05|Os quilombos coloniais constituíram sobretudo:|formas de resistência à escravização.|engenhos administrados pela Coroa.|postos fiscais neerlandeses.|quartéis do Império.|companhias de navegação europeias.|Comunidades quilombolas buscaram autonomia e liberdade.|palmares
hi05|Qual figura é historicamente ligada à resistência de Palmares?|Zumbi.|Nassau.|Dom João VI.|Duarte Coelho.|Agamenon Magalhães.|Zumbi é uma das lideranças de Palmares.|palmares
hi05|A Serra da Barriga, associada a Palmares, fica hoje em qual estado?|Alagoas.|Pernambuco.|Bahia.|Piauí.|Ceará.|O território pertencia à antiga capitania pernambucana, mas hoje integra Alagoas.|palmares
hi05|A Guerra dos Mascates opôs sobretudo:|senhores de engenho de Olinda e comerciantes do Recife.|mineiros e cafeicultores paulistas.|operários e industriais automobilísticos.|republicanos de 1930 e militares do Estado Novo.|colonos do Pará e espanhóis.|O conflito expressou rivalidades políticas e econômicas locais.|mascates
hi05|O fortalecimento político do Recife na Guerra dos Mascates relacionou-se a:|reivindicação de autonomia municipal frente a Olinda.|transferência da capital federal para o Recife.|abolição da monarquia brasileira.|independência de Portugal.|criação do estado de Alagoas republicano.|A condição municipal do Recife ameaçava a primazia olindense.|mascates
hi05|A Revolução Pernambucana de 1817 estabeleceu temporariamente:|um governo republicano.|um governo neerlandês.|o Estado Novo.|uma ditadura militar nacional.|a República da Espada.|O movimento rompeu temporariamente com a autoridade monárquica.|revolucao
hi05|Qual fator alimentou o descontentamento de 1817?|Tributação e insatisfação com a administração da Coroa.|Crise do petróleo de 1973.|Fim do Estado Novo.|Guerra do Paraguai.|Criação de Brasília.|Os custos da Coroa e tensões econômicas favoreceram a mobilização.|revolucao
hi05|As ideias republicanas de 1817 foram influenciadas por:|correntes liberais e experiências revolucionárias atlânticas.|fascismo italiano do século XX.|regime do Estado Novo.|política do café com leite.|absolutismo como único projeto.|A circulação de ideias liberais inspirava os revolucionários.|revolucao
hi05|Em que ano ocorreu a Confederação do Equador?|1824.|1654.|1710.|1817.|1889.|O movimento ocorreu no Primeiro Reinado.|bn
hi05|A Confederação do Equador reagiu especialmente a:|centralização imperial de Pedro I.|ocupação neerlandesa de 1630.|proclamação de 1889.|governo de Getúlio Vargas.|início da colonização de Duarte Coelho.|O movimento defendeu autonomia e contestou a orientação centralizadora do Império.|bn
hi05|A Confederação do Equador se diferencia da Revolução de 1817 por ocorrer:|após a independência de 1822.|antes da ocupação holandesa.|durante a Primeira República.|no período regencial após 1831.|no Estado Novo.|1817 antecede a independência; 1824 ocorre no Primeiro Reinado.|bn
hi05|A Revolução Praieira pertence a qual período?|Segundo Reinado.|Primeiro Reinado.|União Ibérica.|República Velha.|Estado Novo.|A Praieira ocorreu em 1848, no reinado de Pedro II.|bn
hi05|A Praieira esteve ligada a tensões em torno de:|controle político provincial e concentração do poder.|reinstalação do domínio neerlandês.|fim da União Ibérica.|fundação da capitania.|crise da República de 1930.|O movimento contestava estruturas políticas e sociais do período imperial.|bn
hi05|Qual movimento ocorreu no período regencial?|Guerra dos Cabanos.|Guerra dos Mascates.|Revolução de 1817.|Confederação do Equador.|Insurreição Pernambucana.|A Cabanada estendeu-se na década de 1830, após a abdicação de Pedro I.
hi05|Qual sequência ordena os movimentos do mais antigo ao mais recente?|Mascates, 1817, Confederação do Equador, Praieira.|Praieira, Mascates, 1817, Confederação.|1817, Praieira, Mascates, Confederação.|Confederação, Mascates, Praieira, 1817.|Mascates, Praieira, Confederação, 1817.|As datas são 1710, 1817, 1824 e 1848.|bn
hi06|A mudança de regime de 1889 inaugurou em Pernambuco o período:|republicano.|regencial.|colonial neerlandês.|do Primeiro Reinado.|da União Ibérica.|A proclamação da República alterou a organização nacional.
hi06|Em que contexto se situa a interventoria de Agamenon Magalhães iniciada em 1937?|Estado Novo.|Segunda ocupação holandesa.|Primeiro Reinado.|Regência Trina.|República da Espada.|A intervenção liga-se ao regime autoritário varguista de 1937 a 1945.|governadores
hi06|As Ligas Camponesas em Pernambuco, especialmente nos anos 1950 e 1960, relacionavam-se a:|mobilizações por direitos e acesso à terra.|expansão colonial neerlandesa.|restauração da monarquia.|formação de capitanias hereditárias.|comércio da Companhia das Índias.|As ligas representavam organização política de trabalhadores rurais.|ligas
hi06|O avanço urbano-industrial pernambucano no século XX foi acompanhado por:|migração do campo para cidades.|desaparecimento imediato da desigualdade.|reinstalação das capitanias.|fim total da cultura rural.|retorno à economia feudal europeia.|A transformação econômica deslocou populações e tradições culturais.|caboclo
hi07|O frevo tem ligação histórica especialmente com:|carnavais de Recife e Olinda.|festa do boi de Parintins.|fandango do Sul.|samba-enredo carioca exclusivamente.|congada mineira exclusivamente.|A música e a dança se enraizaram nos carnavais pernambucanos.|iphan
hi07|O frevo foi reconhecido pela UNESCO como patrimônio cultural imaterial em:|2012.|1500.|1654.|1824.|1889.|O reconhecimento internacional ocorreu em 2012.|iphan
hi07|O personagem do caboclo de lança é associado especialmente a:|maracatu rural.|frevo de bloco exclusivamente.|quadrilha junina.|pastoril natalino.|samba-enredo.|O personagem marca o maracatu de baque solto.|caboclo
hi07|Outra denominação do maracatu rural é:|maracatu de baque solto.|maracatu de baque virado.|frevo-canção.|ciranda urbana.|coco de roda.|Baque solto é a designação da manifestação ligada à zona canavieira.|baquesolto
hi07|Qual alimento é especialmente associado a festas juninas pernambucanas?|Milho e suas preparações.|Caviar importado.|Bacalhau como único prato.|Sushi.|Fondue.|As comidas de milho integram as tradições de São João.|iphan
hi07|A salvaguarda do patrimônio imaterial envolve:|valorização de saberes e práticas transmitidos entre gerações.|preservação apenas de edifícios.|padronização obrigatória das festas.|proibição de manifestações populares.|substituição de culturas locais por importadas.|Patrimônio imaterial compreende práticas, conhecimentos e expressões.|iphan
hi08|O maracatu-nação é também conhecido como:|maracatu de baque virado.|maracatu de baque solto.|frevo de rua.|pastoril.|quadrilha.|Baque virado combina percussão e cortejo de caráter real.|baquevirado
hi08|Qual dimensão é importante na compreensão do maracatu-nação?|Identidade afro-brasileira e vínculos comunitários.|Exclusividade cultural europeia.|Ausência de música.|Origem em Brasília no século XXI.|Separação absoluta de práticas religiosas.|A expressão articula musicalidade, memória comunitária e espiritualidade.|baquevirado
hi08|Estudar as comunidades quilombolas na história pernambucana permite compreender:|protagonismo negro e resistência à escravidão.|somente decisões da Coroa.|inexistência de resistência.|exclusivamente a imigração portuguesa.|ausência de cultura africana.|Os quilombos evidenciam ação coletiva e busca por autonomia.|palmares
hi08|No patrimônio cultural pernambucano, religiões de matriz africana devem ser compreendidas como:|expressões de história, identidade e diversidade cultural.|práticas sem relação com a história local.|tradições exclusivamente europeias.|elementos sem valor cultural.|manifestação exclusiva da era digital.|O patrimônio imaterial inclui práticas religiosas e memórias afro-brasileiras.|iphan
hi07|A dança do frevo é tradicionalmente associada a qual expressão?|Passo.|Ballet clássico exclusivamente.|Marcha militar.|Valsa vienense exclusivamente.|Sapateado irlandês.|O passo designa a dança característica do frevo.|iphan
`;
const CATALOG_IN=`
in01|Uma empresa mantém uma rede interna acessível apenas aos funcionários autorizados. Ela caracteriza uma:|intranet.|internet pública.|rede social pública.|página sem rede.|memória RAM.|A intranet utiliza tecnologias de rede para comunicação restrita.
in01|A internet é melhor caracterizada como:|uma interconexão mundial de redes.|um único computador central.|um aplicativo de planilhas.|uma rede exclusiva de uma empresa.|um disco externo.|A internet conecta redes por protocolos comuns.
in01|Uma intranet precisa necessariamente estar aberta a todos na internet?|Não, pode restringir o acesso.|Sim, sem autenticação.|Sim, porque não admite controle.|Sim, por definição usa páginas públicas.|Não, porque jamais usa protocolos de rede.|Rede interna pode usar protocolos da internet sem acesso público.
in01|O endereço IP tem a função principal de:|identificar uma interface na rede para comunicação.|armazenar documentos.|criptografar todo o tráfego automaticamente.|criar gráficos.|substituir senhas.|O endereçamento permite encaminhamento de dados.
in01|O DNS é utilizado principalmente para:|resolver nomes de domínio em endereços de rede.|formatar discos.|editar apresentações.|compactar fotos.|trocar a senha do usuário.|A resolução de nomes permite localizar serviços.
in02|Qual aplicativo é um navegador de internet?|Firefox.|Excel.|Writer.|Impress.|Bloco de Notas.|Firefox interpreta e exibe páginas web.
in02|O protocolo HTTPS acrescenta ao HTTP:|proteção criptográfica da conexão por TLS.|garantia de que toda página é honesta.|eliminação de todo malware.|acesso sem internet.|compactação obrigatória de documentos.|TLS protege a comunicação, mas não prova que o conteúdo é confiável.
in02|Ao adicionar uma página aos favoritos, o navegador normalmente guarda:|um atalho para o endereço.|uma cópia integral obrigatória de todo o site.|a senha de todos os usuários.|um backup do sistema.|um arquivo executável.|Favoritos facilitam retornar à URL.
in02|Qual atividade exemplifica computação em nuvem?|Editar um documento em serviço remoto sincronizado.|Digitar texto sem qualquer serviço remoto.|Usar calculadora desligada da rede.|Desfragmentar exclusivamente disco local.|Alterar brilho do monitor.|Serviços de nuvem fornecem recursos acessados pela rede.
in02|Em um e-mail, o campo Cco permite:|enviar cópia sem mostrar esses destinatários aos demais.|criptografar o anexo necessariamente.|impedir encaminhamento.|apagar a mensagem após leitura.|converter automaticamente em PDF.|Cco oculta os destinatários dessa lista aos outros recipientes.
in02|Limpar o cache do navegador tende a:|remover cópias locais de recursos web.|apagar permanentemente o servidor remoto.|desinstalar o sistema operacional.|alterar a placa de rede.|excluir a conta de e-mail.|Cache guarda recursos temporários para acelerar carregamentos.
in03|Uma mensagem falsa solicita senha usando página parecida com a do banco. Trata-se de:|phishing.|backup incremental.|formatação.|compactação.|desfragmentação.|Phishing explora a engenharia social para induzir a entrega de dados.
in03|Qual medida reduz o risco de invasão por senha vazada?|Ativar autenticação em dois fatores.|Usar a mesma senha em todos os sites.|Enviar a senha por mensagem pública.|Desativar atualizações.|Compartilhar código temporário.|Uma segunda etapa dificulta acesso usando somente a senha.
in03|Um ransomware é conhecido por:|bloquear acesso ou criptografar dados e exigir resgate.|limpar arquivos temporários de forma legítima.|melhorar gráficos de planilhas.|fazer backup automático confiável.|trocar favoritos do navegador necessariamente.|É malware de extorsão; backups e prevenção reduzem impacto.
in03|A função básica de um firewall é:|controlar tráfego de rede segundo regras.|corrigir gramática.|criar senhas para todos os sites.|aumentar RAM fisicamente.|produzir cópias em papel.|Filtros de tráfego permitem ou bloqueiam comunicações.
in03|Qual prática é mais segura ao receber anexo inesperado?|Confirmar a origem por canal confiável antes de abrir.|Abrir imediatamente.|Desabilitar o antivírus.|Habilitar macros sem verificar.|Enviar o anexo a todos.|Verificar o remetente reduz riscos de engenharia social.
in03|A criptografia busca principalmente:|tornar dados ininteligíveis a quem não possui a chave adequada.|aumentar sempre o tamanho da RAM.|eliminar a necessidade de backup.|garantir conteúdo verdadeiro.|compactar qualquer foto sem perdas.|Cifrar transforma informações para proteger sua confidencialidade.
in03|Uma senha forte deve preferencialmente ser:|longa e única para cada serviço.|a data de nascimento pública.|a mesma em todos os serviços.|apenas o nome próprio.|enviada a colegas.|Senhas únicas reduzem impacto de reutilização após vazamentos.
in03|Atualizações de segurança ajudam a:|corrigir vulnerabilidades conhecidas.|garantir proteção absoluta.|apagar todo ataque anterior.|substituir autenticação.|eliminar necessidade de hábitos seguros.|Correções reduzem exposição, mas não dispensam outras medidas.
in04|Um backup completo contém:|todos os dados selecionados para a cópia.|somente alterações desde o último backup.|somente nomes de arquivos.|apenas arquivos excluídos.|apenas atalhos.|A cópia completa inclui o conjunto selecionado.
in04|Um backup incremental tradicional guarda:|mudanças desde o backup mais recente.|sempre todos os dados.|somente configurações de rede.|apenas arquivos impressos.|somente arquivos nunca alterados.|Incrementais reduzem o volume copiando mudanças desde a última cópia.
in04|A finalidade do backup é:|permitir recuperar dados após perdas.|evitar qualquer vírus automaticamente.|impedir todo erro humano.|substituir criptografia.|aumentar a frequência da CPU.|Cópias independentes possibilitam restauração.
in04|Qual é uma boa prática para validar cópias de segurança?|Testar periodicamente a restauração.|Guardar somente a cópia no mesmo arquivo.|Excluir a cópia original antes de testar.|Desativar a verificação.|Manter todas as cópias no volume sujeito à mesma falha.|Testes verificam se os dados realmente podem ser recuperados.
in04|Um SSD diferencia-se usualmente de um HD mecânico por:|não possuir partes móveis para gravação.|usar obrigatoriamente discos ópticos.|ser memória volátil como RAM.|não persistir dados desligado.|ser apenas unidade de rede.|SSD usa memória de estado sólido, sem mecanismo de pratos.
in05|O processador é responsável principalmente por:|executar instruções e operações.|imprimir imagens.|armazenar permanentemente todos os arquivos.|transmitir som por alto-falantes.|capturar imagens por câmera.|A CPU executa o processamento lógico e aritmético.
in05|A RAM é normalmente:|volátil, mantendo dados enquanto energizada.|um meio de impressão.|sempre permanente sem energia.|uma unidade óptica.|um protocolo de rede.|RAM principal perde conteúdo sem energia.
in05|Qual dispositivo é principalmente de entrada?|Teclado.|Monitor comum.|Impressora.|Alto-falante.|Projetor.|O teclado fornece dados ao computador.
in05|Qual dispositivo é principalmente de saída?|Impressora.|Mouse.|Microfone.|Scanner.|Teclado.|A impressora apresenta informações em papel.
in05|Qual ação cria outra instância de um arquivo preservando o original?|Copiar.|Mover.|Renomear.|Excluir.|Esvaziar lixeira.|Copiar mantém a origem e cria destino independente.
in05|A extensão .pdf normalmente indica:|documento no formato PDF.|arquivo executável Windows.|planilha Excel nativa.|imagem BMP obrigatória.|arquivo de áudio MP3.|A extensão informa o formato esperado, não garante conteúdo seguro.
in05|Renomear somente a extensão .jpg para .pdf:|não converte o formato dos dados.|converte integralmente em PDF.|criptografa a imagem.|cria uma cópia automaticamente.|garante que o arquivo seja válido.|Conversão exige transformação do conteúdo.
in06|No Windows 11, qual ferramenta permite navegar por pastas e arquivos?|Explorador de Arquivos.|Calculadora.|Paint.|Relógio.|Gravador de Som.|O Explorador oferece gerenciamento de arquivos.
in06|Qual atalho usual copia a seleção no Windows?|Ctrl+C.|Ctrl+X.|Ctrl+V.|Ctrl+Z.|Alt+F4.|Ctrl+C copia para a área de transferência.
in06|Qual atalho usual recorta a seleção?|Ctrl+X.|Ctrl+C.|Ctrl+P.|Ctrl+A.|Ctrl+S.|Recortar prepara o conteúdo para movimentação ou colagem.
in06|Qual atalho bloqueia a sessão do Windows sem desligar o computador?|Windows+L.|Alt+F4.|Ctrl+P.|Windows+E.|Ctrl+V.|Windows+L bloqueia a sessão.
in06|No Prompt de Comando do Windows, DIR normalmente:|lista arquivos e subpastas.|apaga todo o disco.|abre planilha.|desliga a conexão.|formata a unidade.|DIR lista conteúdo do diretório.
in06|No Prompt de Comando, CD é usado para:|alterar o diretório atual.|criar um usuário remoto.|escanear malware automaticamente.|criar gráficos.|imprimir.|CD significa change directory.
in06|Qual ação permite observar processos e consumo de memória no Windows?|Abrir o Gerenciador de Tarefas.|Abrir a Lixeira.|Abrir o teclado virtual.|Alterar o papel de parede.|Abrir o Paint.|O Gerenciador exibe processos e estatísticas de recursos.
in07|No Word 2019, qual recurso aplica aparência consistente a títulos?|Estilos.|Mala direta como único recurso.|Lixeira.|Gerenciador de tarefas.|Prompt de comando.|Estilos centralizam formatação reutilizável.
in07|Qual aplicativo da suíte LibreOffice é voltado à edição de texto?|Writer.|Calc.|Impress.|Draw exclusivamente.|Base.|Writer é o processador de texto.
in07|No Excel, se A1 contém 8 e A2 contém 5, qual o resultado de =SOMA(A1:A2)?|13.|40.|3.|85.|5.|SOMA agrega os dois valores: 8 + 5.
in07|Em uma planilha, o endereço B3 identifica:|coluna B e linha 3.|linha B e coluna 3.|terceira planilha inteira.|intervalo A1:B3.|nome obrigatório do arquivo.|Referências A1 usam letra de coluna e número de linha.
in07|O símbolo $ em $A$1 numa fórmula de planilha indica:|referência absoluta de coluna e linha.|multiplicação automática.|comentário de texto.|valor inválido.|divisão.|Os cifrões fixam linha e coluna ao copiar.
in07|No Excel em português, =MÉDIA(4;8;12) retorna:|8.|12.|24.|4.|6.|A soma 24 dividida por 3 resulta 8.
in07|Qual gráfico costuma representar a evolução de uma grandeza ao longo do tempo?|Linhas.|Pizza para cada instante necessariamente.|Organograma.|Mapa de texto.|Tabela sem dados.|O gráfico de linhas destaca tendências temporais.
in07|O LibreOffice Impress é voltado principalmente a:|apresentações de slides.|planilhas eletrônicas.|servidor web.|backup de discos.|banco de dados exclusivamente.|Impress cria e exibe apresentações.
in07|No PowerPoint, o modo apresentação serve para:|exibir os slides ao público.|compactar todo o disco.|formatar a memória RAM.|gerenciar usuários do Windows.|criar diretórios via terminal.|O modo apresenta os slides em sequência.
in07|Qual aplicativo é a alternativa do LibreOffice para planilhas?|Calc.|Writer.|Impress.|Base.|Draw.|Calc trabalha com células, fórmulas e gráficos.
in07|Ao exportar um documento para PDF, pretende-se normalmente:|preservar a apresentação para leitura e distribuição.|transformá-lo obrigatoriamente em planilha.|apagar o original.|instalar um programa.|ligar a impressora automaticamente.|Exportação gera um arquivo de distribuição sem exigir exclusão da fonte.
in04|O que caracteriza uma cópia diferencial tradicional?|Alterações desde a última cópia completa.|Somente mudanças desde o último incremental.|Todos os dados sempre.|Somente os nomes dos arquivos.|Exclusão de toda cópia antiga.|A base do diferencial é a última cópia completa.
`;
const CATALOG_RL=`
rl01|Qual sentença é uma proposição lógica?|Recife é capital de Pernambuco.|Feche a porta!|Qual é seu nome?|Que dia bonito!|Estude mais.|A primeira é declarativa e tem valor de verdade.
rl01|Se P é verdadeira e Q falsa, qual expressão é verdadeira?|P ou Q (ou inclusivo).|P e Q.|Não P.|P implica Q.|P se e somente se Q.|A disjunção inclusiva é verdadeira quando pelo menos uma parcela é verdadeira.
rl01|Para proposições P e Q, P e Q será verdadeira quando:|ambas forem verdadeiras.|somente P for verdadeira.|somente Q for verdadeira.|ambas forem falsas.|pelo menos uma for falsa.|A conjunção exige verdade simultânea.
rl01|A condicional P → Q é falsa em qual situação?|P verdadeira e Q falsa.|P falsa e Q verdadeira.|P falsa e Q falsa.|P verdadeira e Q verdadeira.|Em todas as situações.|Somente antecedente verdadeiro e consequente falso tornam a implicação falsa.
rl01|A negação de "Todos os livros são novos" é:|Existe pelo menos um livro que não é novo.|Nenhum livro é novo.|Todos os livros são antigos.|Algum livro é novo.|Todos os livros são novos e usados.|A negação do quantificador universal exige um contraexemplo.
rl01|A negação de "Existe uma pessoa que chegou cedo" é:|Nenhuma pessoa chegou cedo.|Todas chegaram cedo.|Uma pessoa chegou tarde.|Exatamente duas chegaram cedo.|Algumas não chegaram cedo.|Negar existência equivale à inexistência de casos.
rl01|Qual expressão é uma tautologia?|P ou não P.|P e não P.|P e Q.|P.|Não P.|A lei do terceiro excluído é verdadeira para ambos os valores de P.
rl01|Qual expressão é sempre falsa?|P e não P.|P ou não P.|P implica P.|P se e somente se P.|Não (P e não P).|É impossível uma proposição e sua negação serem verdadeiras simultaneamente.
rl02|De "Se estudo, aprendo" e "Estudo", qual conclusão decorre por modus ponens?|Aprendo.|Não aprendo.|Não estudo.|Aprendo somente se não estudo.|Nada pode ser concluído.|Afirma-se o antecedente e deriva-se o consequente.
rl02|De P → Q e não Q, o modus tollens permite concluir:|não P.|P.|Q.|P e Q.|P ou Q necessariamente.|Se Q seria consequência necessária de P, sua falsidade exclui P.
rl02|Se todos os A são B e todos os B são C, então:|todos os A são C.|todos os C são A.|nenhum A é C.|todos os B são A.|todos os C são B.|A inclusão é transitiva.
rl02|De "Se chove, a rua molha" e "A rua molhou", concluir que choveu é:|falácia de afirmação do consequente.|modus ponens válido.|modus tollens válido.|contraposição válida.|tautologia.|A rua pode molhar por outra razão.
rl02|Qual expressão equivale a P → Q?|não P ou Q.|P e não Q.|P ou não Q.|não P e Q.|P e Q.|A condicional é falsa somente quando P é verdadeira e Q falsa.
rl02|A contrapositiva de P → Q é:|não Q → não P.|Q → P.|não P → não Q.|P → não Q.|Q → não P.|A contraposição preserva equivalência lógica.
rl02|Qual negação equivale a não (P e Q)?|não P ou não Q.|não P e não Q.|P ou Q.|P e Q.|não P ou Q.|Pela lei de De Morgan, nega-se cada termo e troca-se a conjunção por disjunção.
`;
function logicGenerated(){
 const rows=[];
 function numeric(id,stem,value,explain,others=[]){
  let options=[...new Set([value,...others,value+1,Math.max(0,value-1),value+2,value+3])].slice(0,5);
  rows.push([id,stem,...options.map(String),explain]);
 }
 for(let i=0;i<5;i++){
  const groups=['turno de estudos','clube de leitura','curso de informática','turma de revisão','grupo de exercícios'];
  let n=30+i*7,a=16+i*3,b=13+i*2,both=5+i;
  numeric('rl03','Em um '+groups[i]+', '+n+' pessoas foram consultadas. '+a+' usam o material A, '+b+' usam B e '+both+' usam ambos. Quantas usam pelo menos um dos materiais?',a+b-both,'União = '+a+' + '+b+' − '+both+' = '+(a+b-both)+'.',[a+b,both,n-(a+b-both)]);
  numeric('rl03','Em '+groups[i]+', '+a+' participantes usam A e '+both+' deles também usam B. Quantos usam A, mas não B?',a-both,'Somente A = '+a+' − '+both+' = '+(a-both)+'.',[a,both,b]);
  numeric('rl03','Uma pesquisa de '+n+' pessoas em '+groups[i]+' encontrou '+a+' usuários de A, '+b+' de B e '+both+' de ambos. Quantas não usam nenhum?',n-a-b+both,'Nenhum = total − união = '+n+' − ('+a+' + '+b+' − '+both+') = '+(n-a-b+both)+'.',[n-a,n-b,a+b-both]);
  let x=3+i,y=4+i;
  numeric('rl04','Uma lanchonete oferece '+x+' tipos de sanduíche e '+y+' bebidas. De quantas formas escolher um de cada?',x*y,'Princípio multiplicativo: '+x+' × '+y+' = '+(x*y)+'.',[x+y,x*y-2,x+y+1]);
  let p=5+i;
  numeric('rl04','Entre '+p+' candidatos distintos, quantas duplas sem ordem podem ser formadas?',p*(p-1)/2,'Combinação C('+p+',2) = '+p+' × '+(p-1)+' ÷ 2 = '+(p*(p-1)/2)+'.',[p*(p-1),p,p+1]);
  numeric('rl04','Há '+p+' participantes. Quantas escolhas distintas de presidente e vice são possíveis, sem acumular cargos?',p*(p-1),'Os cargos são diferentes: '+p+' × '+(p-1)+' = '+(p*(p-1))+'.',[p*(p-1)/2,p,p*p]);
  let red=3+i,blue=5+i*2,total=red+blue;
  const correct=red+'/'+total;
  rows.push(['rl04','Uma urna tem '+red+' bolas vermelhas e '+blue+' azuis. Uma bola é retirada ao acaso. Qual fração representa a probabilidade de ser vermelha?',correct,blue+'/'+total,red+'/'+blue,blue+'/'+red,'1/'+total,'Há '+red+' casos favoráveis entre '+total+' resultados equiprováveis.']);
 }
 return rows;
}
const CATALOG_DC=`
dc01|Qual elemento consta entre os fundamentos da República no art. 1º?|Cidadania.|Erradicação da pobreza.|Defesa da paz.|Solução pacífica de conflitos.|Cooperação internacional.|Cidadania é fundamento do art. 1º; o art. 3º trata de objetivos e o 4º de relações internacionais.
dc01|A dignidade humana é classificada no art. 1º como:|fundamento da República.|objetivo exclusivamente econômico.|competência dos municípios.|órgão do Judiciário.|princípio tributário específico.|A dignidade da pessoa humana é fundamento constitucional.
dc01|Segundo o art. 1º, a fonte do poder político é:|o povo.|somente o Presidente.|exclusivamente o Congresso.|os tribunais.|a administração direta.|O poder popular é exercido diretamente ou por representantes eleitos, na forma constitucional.
dc01|Qual constitui objetivo fundamental do art. 3º?|Reduzir desigualdades sociais e regionais.|Separar os Estados da União.|Criar censura prévia.|Extinguir o pluralismo.|Concentrar todos os poderes.|A redução de desigualdades integra os objetivos fundamentais.
dc01|Qual está entre os princípios das relações internacionais do art. 4º?|Prevalência dos direitos humanos.|vitaliciedade de magistrados.|Concurso público.|Eficiência administrativa.|Anterioridade tributária.|A prevalência dos direitos humanos orienta a atuação internacional.
dc01|O pluralismo político é incompatível com:|imposição constitucional de partido político único.|diversidade de opiniões.|competição eleitoral lícita.|liberdade de associação partidária.|debate público democrático.|O pluralismo admite diversidade de correntes e representação.
dc01|Qual é a forma de Estado brasileira?|Federação.|Confederação revogável unilateralmente.|Estado unitário centralizado.|Monarquia absoluta.|Protetorado colonial.|O art. 1º define república federativa, com união indissolúvel.
dc02|O art. 5º adota, como regra geral de legalidade individual, a ideia de que:|obrigações de fazer ou deixar de fazer dependem de lei.|todo ato privado exige autorização estatal específica.|o costume sempre supera a Constituição.|somente decretos secretos obrigam pessoas.|apenas brasileiros são sujeitos de deveres.|O inciso II limita a imposição de obrigações sem lei.
dc02|A Constituição protege a manifestação do pensamento e veda:|anonimato.|opiniões políticas.|liberdade artística.|divergências religiosas.|crítica pública lícita.|O art. 5º, IV, veda o anonimato.
dc02|O direito de resposta previsto no art. 5º deve ser:|proporcional à ofensa.|sempre negado quando há indenização.|reservado a autoridades.|limitado à imprensa escrita.|independente de qualquer agravo.|O inciso V garante resposta proporcional e possibilidade de indenização.
dc02|Para reunião pacífica, sem armas, em lugar aberto ao público, exige-se constitucionalmente:|aviso prévio à autoridade competente, sem necessidade de autorização.|licença judicial em todos os casos.|autorização do Congresso.|filiação partidária.|pagamento prévio de imposto.|Art. 5º, XVI: há aviso prévio e respeito a reunião anteriormente convocada.
dc02|Em relação a associações de fins lícitos, a Constituição:|dispensa autorização para sua criação, vedadas as de caráter paramilitar.|exige autorização judicial prévia sempre.|determina filiação compulsória.|permite existência apenas estatal.|proíbe a criação de cooperativas.|Art. 5º, XVII e XVIII, assegura liberdade associativa nesses termos.
dc02|A dissolução compulsória de associação depende de:|decisão judicial transitada em julgado.|ordem verbal administrativa.|aviso de particular.|voto de qualquer vereador.|manifestação policial isolada.|Art. 5º, XIX, distingue dissolução compulsória de suspensão de atividades.
dc02|Qual remédio protege liberdade de locomoção ameaçada por ilegalidade ou abuso?|Habeas corpus.|Habeas data.|Mandado de injunção.|Ação popular.|Mandado de segurança coletivo necessariamente.|Art. 5º, LXVIII: o habeas corpus protege o direito de ir e vir.
dc02|Qual remédio permite conhecer dados pessoais em registros públicos ou de caráter público?|Habeas data.|Habeas corpus.|Ação civil pública exclusivamente.|Ação popular.|Mandado de injunção exclusivamente.|Art. 5º, LXXII, disciplina acesso e retificação de dados pessoais.
dc02|A falta de norma regulamentadora que inviabiliza exercício de direito constitucional pode fundamentar:|mandado de injunção.|habeas data.|pedido de extradição.|ação de despejo.|ação popular eleitoral.|Art. 5º, LXXI, prevê o mandado de injunção para essa omissão.
dc02|O mandado de segurança protege:|direito líquido e certo não amparado por habeas corpus ou habeas data.|qualquer interesse econômico sem direito demonstrável.|exclusivamente liberdade de locomoção.|somente dados pessoais de banco público.|exclusivamente direitos futuros indefinidos.|Art. 5º, LXIX, estabelece a proteção contra ilegalidade ou abuso de poder.
dc02|Quem possui legitimidade constitucional para propor ação popular?|Cidadão.|Somente juiz federal.|Somente Presidente.|Exclusivamente empresa privada.|Apenas Ministério Público.|Art. 5º, LXXIII, reconhece a legitimidade do cidadão.
dc02|A assistência jurídica integral e gratuita destina-se a quem:|comprovar insuficiência de recursos.|tiver exclusivamente diploma universitário.|ocupar cargo vitalício.|morar somente em capital.|pagar previamente honorários obrigatórios.|Art. 5º, LXXIV, estabelece assistência aos que comprovarem insuficiência.
dc02|A Constituição veda como regra prova obtida:|por meio ilícito.|por documento público.|por testemunha regularmente ouvida.|por perícia regular.|com contraditório.|O inciso LVI estabelece inadmissibilidade de provas ilícitas.
dc02|Qual direito é assegurado ao preso no art. 5º, LXIII?|Permanecer calado.|Ser condenado sem processo.|Ficar sem informação de direitos.|Ter defesa técnica proibida.|Ser obrigado a confessar.|O inciso LXIII protege o silêncio e prevê assistência.
dc02|A presunção de não culpabilidade relaciona-se ao:|trânsito em julgado da sentença penal condenatória.|mero registro de boletim de ocorrência.|início automático de investigação.|depósito de fiança.|ajuizamento de ação civil.|O art. 5º, LVII, fixa a garantia constitucional.
dc02|Qual é um direito social expressamente previsto no art. 6º?|Educação.|Censura.|Prisão arbitrária.|Tortura.|Exclusão política.|Educação integra os direitos sociais.
dc02|O art. 6º também inclui qual direito?|Transporte.|Supressão de sindicatos.|Anonimato obrigatório.|Confisco sem fundamento.|Filiação partidária compulsória.|Transporte integra a relação de direitos sociais.
dc02|A Constituição reserva qual cargo a brasileiro nato?|Presidente da República.|Prefeito.|Vereador.|Deputado estadual.|Governador de estado.|O art. 12, §3º, reserva a Presidência, entre outros cargos.
dc02|Qual mecanismo do art. 14 permite consulta direta ao povo antes de decisão política?|Plebiscito.|Habeas data.|Concurso.|Ação popular exclusivamente.|Licitação.|Plebiscito é instrumento de consulta popular, ao lado de referendo e iniciativa popular.
dc02|Para cidadão de 17 anos, o alistamento eleitoral e o voto são:|facultativos.|obrigatórios.|proibidos.|permitidos somente com diploma.|condicionados à aprovação judicial.|Art. 14, §1º: são facultativos entre 16 e 18 anos.
dc02|Para os analfabetos, a Constituição prevê:|voto facultativo e inelegibilidade.|voto obrigatório e elegibilidade irrestrita.|voto proibido.|voto obrigatório e inelegibilidade.|voto condicionado a concurso.|O art. 14 prevê voto facultativo e os torna inelegíveis.
dc03|Quais entes integram a organização político-administrativa da República?|União, Estados, Distrito Federal e Municípios.|União e Estados apenas.|União e regiões metropolitanas apenas.|Estados e territórios soberanos.|União e comarcas.|Art. 18: esses quatro entes são autônomos nos termos constitucionais.
dc03|Qual ente não pode ser dividido em municípios?|Distrito Federal.|Estado de Pernambuco.|Estado da Bahia.|Estado de São Paulo.|Estado do Ceará.|O art. 32 veda divisão municipal do DF.
dc03|Compete à União emitir moeda, conforme o art. 21. Trata-se de:|competência da União.|competência exclusiva dos municípios.|competência dos tribunais estaduais.|competência do DF apenas.|competência da polícia civil.|A emissão monetária está atribuída à União.
dc03|Legislar sobre assunto de interesse local compete principalmente a:|Municípios.|Estados estrangeiros.|Corte Internacional.|Conselho de Defesa Nacional.|Tribunal de Contas da União.|Art. 30, I, estabelece competência legislativa municipal.
dc03|No art. 37, caput, qual é princípio expresso da administração pública?|Impessoalidade.|Segredo administrativo absoluto.|Arbitrariedade.|Personalismo.|Supremacia automática da vontade do gestor.|A impessoalidade integra os cinco princípios expressos.
dc03|Divulgar atos administrativos com finalidade de promover pessoalmente o administrador viola especialmente:|impessoalidade.|federalismo fiscal.|vitaliciedade.|soberania externa.|pluralismo partidário.|O art. 37, §1º, veda promoção pessoal na publicidade oficial.
dc03|A validade inicial máxima de concurso público, nos termos do art. 37, III, é:|dois anos.|seis meses obrigatórios.|dez anos.|cinco anos.|prazo ilimitado.|A validade é de até dois anos, prorrogável uma vez por igual período.
dc03|Como regra, a investidura em cargo efetivo depende de:|aprovação prévia em concurso público.|nomeação hereditária.|sorteio.|escolha pessoal sem critérios.|filiação ideológica.|Art. 37, II, ressalva cargos em comissão previstos em lei.
dc03|Segundo o art. 42, policiais militares estaduais são organizados com base em:|hierarquia e disciplina.|autonomia individual irrestrita.|ausência de comando.|mandatos eletivos obrigatórios.|relações empresariais privadas.|A Constituição caracteriza os militares dos Estados por hierarquia e disciplina.
dc04|Quais são os Poderes da União enumerados no art. 2º?|Legislativo, Executivo e Judiciário.|Militar, Legislativo e Eleitoral.|Executivo, Municipal e Estadual.|Judiciário, Polícia e Ministério Público.|Legislativo, Tributário e Monetário.|O art. 2º estabelece três Poderes independentes e harmônicos.
dc04|O Congresso Nacional é formado por:|Câmara dos Deputados e Senado Federal.|STF e STJ.|Presidência e Vice-Presidência.|assembleias estaduais e câmaras municipais.|TCU e Ministério Público.|Art. 44: o Legislativo federal é bicameral.
dc04|O Poder Executivo federal é exercido pelo:|Presidente da República, auxiliado pelos Ministros de Estado.|Presidente da Câmara sozinho.|Presidente do STF.|Procurador-Geral da República.|Presidente do TCU.|Art. 76 atribui o Executivo federal ao Presidente.
dc04|Qual órgão integra o Poder Judiciário?|Supremo Tribunal Federal.|Senado Federal.|Ministério da Fazenda.|Câmara dos Deputados.|Polícia Militar.|O STF é órgão judicial, listado no art. 92.
dc04|A guarda precípua da Constituição compete ao:|Supremo Tribunal Federal.|Conselho Nacional de Justiça exclusivamente.|Ministério da Defesa.|Tribunal de Contas da União.|Senado Federal sozinho.|O art. 102 atribui ao STF a guarda principal da Constituição.
dc04|A instituição permanente incumbida de defender a ordem jurídica e interesses sociais indisponíveis é:|Ministério Público.|Polícia Militar.|Congresso Nacional.|Banco Central.|Receita Federal.|Art. 127 define o Ministério Público como função essencial à Justiça.
dc04|Qual instituição presta orientação jurídica e defesa dos necessitados, nos termos constitucionais?|Defensoria Pública.|Banco Central.|Senado.|Conselho de Defesa Nacional.|Câmara dos Deputados.|Art. 134 atribui essa função à Defensoria.
dc05|Qual autoridade decreta estado de defesa, após ouvir os conselhos previstos no art. 136?|Presidente da República.|Governador sozinho.|Presidente do STF.|Prefeito.|Procurador-Geral da República.|A competência é presidencial, com consulta aos conselhos constitucionais.
dc05|O estado de defesa possui duração inicial máxima de:|30 dias.|90 dias.|um ano.|cinco dias.|prazo ilimitado.|Art. 136, §2º, admite uma prorrogação por igual período se persistirem as razões.
dc05|Para decretar estado de sítio, o Presidente deve solicitar autorização de:|Congresso Nacional.|Câmara municipal.|Polícia Civil.|Banco Central.|Conselho Tutelar.|Art. 137 prevê autorização congressional.
dc05|Segundo o art. 144, §5º, às polícias militares cabem:|policiamento ostensivo e preservação da ordem pública.|emissão de moeda.|julgamento em última instância.|legislação penal federal.|organização de eleições.|A função constitucional da PM é ostensiva e de preservação da ordem.
dc05|A defesa da Pátria, nos termos do art. 142, integra a finalidade das:|Forças Armadas.|câmaras municipais.|universidades.|empresas públicas bancárias.|juntas comerciais.|Marinha, Exército e Aeronáutica integram as Forças Armadas.
dc05|A segurança pública é definida pelo art. 144 como:|dever do Estado, direito e responsabilidade de todos.|atividade de empresas privadas exclusivamente.|atribuição exclusivamente municipal.|direito reservado ao servidor público.|função exclusiva dos tribunais.|A definição constitucional combina dever estatal e responsabilidade social.
`;
const CATALOG_DH=`
dh01|A universalidade dos direitos humanos indica que:|pertencem a todas as pessoas pela condição humana.|dependem exclusivamente de cidadania.|são reservados a trabalhadores formais.|exigem filiação religiosa.|são privilégios revogáveis de elites.|A universalidade afasta exclusão por condição pessoal.
dh01|O princípio da indivisibilidade dos direitos humanos significa que:|direitos civis, políticos, sociais e demais direitos devem ser considerados conjuntamente.|somente direitos políticos são relevantes.|direitos sociais jamais têm relevância.|cada Estado deve proteger apenas um direito.|todo direito pode ser vendido.|Os grupos de direitos não são hierarquizados como se um fosse dispensável.
dh01|A interdependência dos direitos humanos é ilustrada por qual situação?|A educação favorece a participação informada na vida pública.|Direitos sociais sempre anulam liberdades.|A participação política torna saúde desnecessária.|Liberdade religiosa impede educação.|Direitos nunca se relacionam.|O acesso à educação pode ampliar o exercício de outros direitos.
dh02|Na classificação didática das dimensões, os direitos de primeira dimensão associam-se sobretudo a:|liberdades civis e políticas.|somente direitos ambientais.|apenas educação pública.|apenas direitos trabalhistas.|exclusivamente direitos de consumidores.|A primeira dimensão relaciona-se à liberdade e limites ao poder.
dh02|A segunda dimensão é tradicionalmente associada a:|direitos econômicos, sociais e culturais.|apenas sufrágio.|somente proteção diplomática.|exclusivamente propriedade individual.|direitos de guerra.|Relaciona-se à igualdade material e prestações sociais.
dh02|O direito ao meio ambiente equilibrado é usualmente associado à:|terceira dimensão.|primeira dimensão exclusivamente.|segunda dimensão exclusivamente.|ausência de direitos humanos.|capacidade eleitoral individual.|Direitos difusos e de solidariedade integram a terceira dimensão.
dh02|A expressão dimensões de direitos humanos é preferível a uma sucessão excludente porque:|novas dimensões não eliminam as anteriores.|a terceira revoga os direitos civis.|direitos sociais substituem toda liberdade.|a primeira elimina a segunda.|direitos surgem apenas em 1948.|A evolução é cumulativa e não suprime conquistas anteriores.
dh03|Segundo o art. 5º, §3º, da Constituição, tratados de direitos humanos aprovados pelo rito especial equivalem a:|emendas constitucionais.|decretos municipais.|portarias ministeriais.|contratos privados.|leis estaduais.|O rito exige dois turnos em cada Casa e três quintos dos respectivos membros.
dh03|Qual quórum exige o rito do art. 5º, §3º, em cada turno de cada Casa?|Três quintos dos membros.|Maioria simples dos presentes.|Unanimidade popular.|Um terço dos membros.|Metade dos presentes.|O dispositivo constitucional prevê três quintos em dois turnos por Casa.
dh03|O art. 5º, §2º, indica que o rol constitucional de direitos:|não exclui outros decorrentes do regime, princípios e tratados de que o Brasil seja parte.|é obrigatoriamente fechado.|exclui tratados internacionais.|depende apenas de leis municipais.|se limita aos incisos do art. 5º.|O parágrafo admite abertura a outras fontes de direitos.
dh04|Em qual ano a Assembleia Geral da ONU proclamou a DUDH?|1948.|1789.|1919.|1969.|1988.|A declaração foi proclamada após a Segunda Guerra Mundial, em dezembro de 1948.
dh04|A DUDH, em seu art. 1, sustenta:|igualdade originária em dignidade e direitos.|hierarquia natural por riqueza.|inferioridade de estrangeiros.|liberdade somente para cidadãos eleitores.|superioridade de uma religião.|A igualdade e a liberdade fundamentam a declaração.
dh04|O art. 3 da DUDH protege:|vida, liberdade e segurança pessoal.|somente participação sindical.|apenas propriedade de empresas.|exclusivamente lazer remunerado.|somente educação superior.|A tríade consta do art. 3.
dh04|Nos termos da DUDH, qual prática é proibida de forma expressa no art. 4?|Escravidão e servidão.|Participação política.|Liberdade religiosa.|Educação elementar.|Associação pacífica.|A declaração repudia escravidão e tráfico de escravos.
dh04|O art. 5 da DUDH rejeita:|tortura e tratamentos cruéis, desumanos ou degradantes.|defesa em juízo.|reunião pacífica.|liberdade de pensamento.|reconhecimento perante a lei.|A integridade da pessoa é protegida contra esses tratamentos.
dh04|O art. 7 da DUDH prevê:|igualdade perante a lei e proteção contra discriminação.|foro privilegiado para toda pessoa rica.|impossibilidade de julgamento.|restrição de direitos por cor.|proteção só para nacionais.|A igualdade jurídica independe de condição pessoal.
dh04|O art. 9 da DUDH condena:|prisão, detenção ou exílio arbitrários.|toda decisão judicial fundamentada.|direito de defesa.|registros públicos.|reuniões pacíficas.|A vedação refere-se à arbitrariedade na privação de liberdade.
dh04|A presunção de inocência na DUDH protege a pessoa acusada até:|comprovação da culpa em processo com garantias de defesa.|o instante da denúncia.|a mera investigação.|o primeiro boato público.|a publicação do nome na imprensa.|Art. 11: a culpabilidade deve ser provada legalmente com garantias.
dh04|O art. 12 protege a pessoa contra interferências arbitrárias em:|vida privada, família, domicílio e correspondência.|somente transações bancárias.|apenas locais comerciais.|somente votação.|exclusivamente viagens internacionais.|Privacidade e reputação recebem proteção nesse artigo.
dh04|O art. 18 reconhece liberdade de:|pensamento, consciência e religião.|exclusivamente manifestação de governantes.|apenas atividade econômica.|somente trânsito internacional.|formar associação compulsória.|A liberdade de convicção e crença integra a DUDH.
dh04|A DUDH trata a liberdade de reunião pacífica como:|direito de toda pessoa.|dever de participação obrigatória.|privilégio restrito a empresários.|crime em qualquer espaço.|atividade proibida a estrangeiros.|Art. 20 protege reunião e associação pacíficas e veda filiação compulsória.
dh04|Na DUDH, a instrução elementar deve ser:|gratuita e obrigatória.|exclusiva de adultos.|gratuita apenas a funcionários.|proibida a estrangeiros.|sempre paga.|O art. 26 prevê gratuidade ao menos na instrução elementar e fundamental.
dh05|A Convenção Americana sobre Direitos Humanos foi adotada em:|1969.|1948.|1789.|1889.|1988.|O Pacto de San José foi adotado em novembro de 1969.
dh05|Qual norma promulgou a Convenção Americana no Brasil?|Decreto 678/1992.|Lei 8.069/1990.|Lei 9.455/1997.|Lei 11.340/2006.|Emenda Constitucional 1/1969.|O Decreto 678 promulgou o Pacto.
dh05|Quais órgãos integram o sistema de proteção previsto na Convenção Americana?|Comissão e Corte Interamericanas de Direitos Humanos.|STF e STJ exclusivamente.|ONU e OMS exclusivamente.|Senado e Câmara brasileiros.|Unesco e Unicef exclusivamente.|Art. 33 indica Comissão e Corte como órgãos competentes.
dh05|O art. 8 da Convenção Americana versa sobre:|garantias judiciais.|expedição de passaporte exclusivamente.|organização de eleições municipais.|tributação federal.|comércio internacional.|O dispositivo assegura garantias de julgamento justo.
dh05|O art. 13 da Convenção Americana protege especialmente:|liberdade de pensamento e expressão.|direito de emitir moeda.|lotação de servidores.|imposição de censura generalizada.|patentes industriais exclusivamente.|O artigo garante buscar, receber e difundir informações, nos termos convencionais.
dh06|Segundo o ECA, pessoa com 11 anos completos é considerada:|criança.|adolescente.|jovem adulta.|pessoa idosa.|maior de idade.|Art. 2º: criança tem menos de 12 anos completos.
dh06|Em regra, o ECA considera adolescente a pessoa entre:|12 e 18 anos incompletos.|10 e 14 anos.|15 e 29 anos.|18 e 21 anos.|0 e 12 anos completos.|A faixa começa aos 12 anos e termina antes dos 18.
dh06|O ECA adota como orientação central:|proteção integral de crianças e adolescentes.|tratamento exclusivo como objetos de tutela.|redução automática dos direitos de crianças.|responsabilização penal adulta de toda criança.|prioridade exclusivamente financeira.|O art. 1º estabelece a doutrina da proteção integral.
dh06|O Conselho Tutelar é caracterizado pelo ECA como:|órgão permanente, autônomo e não jurisdicional.|tribunal criminal.|órgão temporário subordinado a juiz.|delegacia federal.|empresa privada de ensino.|Art. 131: zela pelo cumprimento de direitos sem exercer jurisdição.
dh06|Para o ECA, ato infracional é conduta descrita como:|crime ou contravenção penal.|qualquer nota baixa na escola.|infração apenas civil.|qualquer desobediência familiar.|somente infração de trânsito administrativa.|Art. 103 define o ato pela descrição legal penal.
dh07|A Lei de Abuso de Autoridade é a:|Lei 13.869/2019.|Lei 8.069/1990.|Lei 9.455/1997.|Lei 11.343/2006.|Lei 10.741/2003.|A Lei 13.869 define crimes de abuso praticados por agentes públicos.
dh07|A Lei 13.869/2019 exige para seus crimes, além dos requisitos típicos, uma finalidade específica, como:|prejudicar outra pessoa ou beneficiar a si ou terceiro.|cumprir dever legal regularmente.|corrigir equívoco involuntário.|solicitar informação pública lícita.|agir sem qualquer finalidade específica.|Art. 1º, §1º, prevê essas finalidades ou mero capricho ou satisfação pessoal.
dh07|A divergência na interpretação da lei, por si só, segundo a Lei 13.869/2019:|não configura abuso de autoridade.|é sempre crime de abuso.|gera automaticamente prisão.|é sempre tortura.|dispensa finalidade específica.|Art. 1º, §2º, afasta criminalização da mera divergência interpretativa ou avaliativa.
dh08|Entre as finalidades que podem caracterizar tortura na Lei 9.455, quando presentes os demais elementos, está:|obter informação, declaração ou confissão mediante violência ou grave ameaça que cause sofrimento.|colher depoimento voluntário regularmente.|prestar assistência jurídica.|registrar ocorrência sem coação.|cumprir norma administrativa de rotina.|Art. 1º, I, a, descreve tortura para obtenção de informação, declaração ou confissão.
dh09|Para a Lei Maria da Penha, relação íntima de afeto pode configurar âmbito de incidência da lei:|independentemente de coabitação, se presentes os demais requisitos.|somente com casamento civil.|somente se houver coabitação atual.|apenas em relações de trabalho.|apenas quando houver parentesco sanguíneo.|Art. 5º, III, não exige coabitação.
dh09|Reter deliberadamente documentos pessoais da mulher em contexto abrangido pela Lei Maria da Penha exemplifica:|violência patrimonial.|somente violência verbal sem categoria.|participação eleitoral.|medida protetiva.|ato lícito por definição.|Art. 7º, IV, inclui retenção de documentos entre formas patrimoniais.
dh09|Qual situação exemplifica violência moral na Lei Maria da Penha?|Calúnia, difamação ou injúria em contexto abrangido pela lei.|Entrega voluntária de documentos.|Acesso regular a serviços públicos.|Cumprimento de ordem judicial lícita.|Auxílio à vítima.|O art. 7º, V, prevê as três condutas como violência moral.
dh10|A Lei 7.716/1989 abrange crimes decorrentes de preconceito de:|raça, cor, etnia, religião ou procedência nacional.|somente renda financeira.|apenas idade.|somente desempenho escolar.|exclusivamente profissão.|O art. 1º enumera essas bases de discriminação.
dh10|A injúria racial fundada em raça, cor, etnia ou procedência nacional possui previsão no:|art. 2º-A da Lei 7.716/1989.|art. 1º da Lei 8.069/1990.|art. 1º da Lei 10.741/2003.|art. 1º da Lei 9.605/1998.|art. 1º do Decreto 678/1992.|A Lei 14.532/2023 inseriu o tipo na Lei 7.716.
dh11|Segundo a Lei 9.605/1998, pessoas jurídicas podem ser responsabilizadas penalmente por crimes ambientais?|Sim, nas hipóteses do art. 3º.|Não, em nenhuma hipótese.|Somente quando forem pessoas naturais.|Apenas por trânsito.|Somente no exterior.|Art. 3º prevê responsabilização em condições ligadas à decisão e ao interesse da entidade.
dh11|A responsabilização da pessoa jurídica por crime ambiental exclui automaticamente a das pessoas físicas envolvidas?|Não, o art. 3º admite ambas.|Sim, sempre.|Sim, apenas se houver empresa pública.|Sim, por falta de personalidade das pessoas físicas.|Sim, mesmo havendo participação comprovada.|O parágrafo único preserva responsabilidade de autores, coautores e partícipes.
dh12|A Constituição e a Lei 8.072/1990 conferem aos crimes hediondos qual característica?|Inafiançabilidade.|Impunidade automática.|Fiança sempre obrigatória.|Anistia automática.|Inexistência de punição.|Art. 5º, XLIII, e Lei 8.072, art. 2º, estabelecem inafiançabilidade.
dh13|A Lei 11.343/2006 institui qual sistema?|Sisnad.|SUS.|Sinesp.|Sisu.|SUSAF.|O Sisnad é o Sistema Nacional de Políticas Públicas sobre Drogas.
dh13|A Lei de Drogas contempla, além da repressão ao tráfico, medidas de:|prevenção, atenção e reinserção social.|supressão de toda assistência.|censura de meios de comunicação.|repressão a qualquer tratamento médico.|eliminação de políticas sociais.|O art. 1º articula prevenção, atenção, reinserção e repressão ilícita.
dh14|Qual é dever expressamente previsto no art. 30, IV, do Estatuto dos Policiais Militares de Pernambuco?|Disciplina e respeito à hierarquia.|Autonomia absoluta sem comando.|Recusa de toda obrigação legal.|Filiação partidária compulsória.|Promoção pessoal por publicidade oficial.|A lei inclui disciplina e respeito hierárquico entre os deveres dos militares.
dh15|O Estatuto da Pessoa Idosa protege pessoas com idade:|igual ou superior a 60 anos.|igual ou superior a 50 anos.|superior a 75 anos apenas.|entre 15 e 29 anos.|inferior a 60 anos apenas.|Art. 1º fixa a idade mínima de 60 anos.
dh15|Segundo o Estatuto da Pessoa Idosa, a garantia dos direitos dessa população é obrigação:|da família, comunidade, sociedade e poder público.|somente da pessoa idosa.|somente do município.|somente dos filhos homens.|apenas de clínicas particulares.|O art. 3º estabelece responsabilidade compartilhada e prioridade.
dh16|O Estatuto da Juventude define jovens, para seus fins, como pessoas de:|15 a 29 anos.|0 a 11 anos.|12 a 17 anos apenas.|30 a 59 anos.|60 anos ou mais.|A Lei 12.852/2013, art. 1º, §1º, estabelece a faixa de 15 a 29.
`;

/* Banco complementar original de associações conceituais, exemplos e casos.
   Cada bloco tem dez objetivos de aprendizagem e duas direções de prática.
   Não são itens oficiais da AOCP. As referências legais ficam no catálogo. */
const PMPE_PRACTICE = `
[pt01]
Informação explícita|A frase "A reunião começou às oito" informa diretamente o horário de início.
Inferência temporal|Se a loja abriu mais cedo hoje do que ontem, conclui-se que ontem ela abriu mais tarde.
Relação causal explícita|O aviso diz que a biblioteca fechou devido à falta de energia; a interrupção elétrica explica o fechamento.
Pressuposto de continuidade|Em "Lia ainda trabalha no hospital", entende-se que ela já trabalhava ali anteriormente.
Ideia central|Um parágrafo compara o desperdício de água em casas e empresas e defende ações de economia nos dois espaços.
Opinião|Em "O novo parque é maravilhoso", o adjetivo expressa avaliação subjetiva.
Fato verificável|Em "O parque possui três entradas", a informação pode ser conferida objetivamente.
Restrição de alcance|O texto informa que alguns alunos participaram; não autoriza afirmar que todos participaram.
Finalidade comunicativa|Um cartaz de vacinação informa locais e horários para incentivar a participação do público.
Informação implícita de mudança|Em "Rui deixou de dirigir à noite", pressupõe-se que antes ele dirigia nesse período.
[pt02]
Notícia|Texto informa um acontecimento recente, situando pessoas, local e circunstâncias.
Editorial|Texto institucional de um jornal defende uma posição do próprio veículo.
Receita|Lista ingredientes e apresenta etapas ordenadas para preparar um alimento.
Relato pessoal|Narrador em primeira pessoa conta uma experiência vivida em sequência temporal.
Verbete|Texto de consulta explica o significado de um termo de maneira organizada.
Manual de instruções|Apresenta comandos para instalar ou operar um aparelho.
Resenha crítica|Resume características de uma obra e apresenta avaliação fundamentada.
Texto descritivo|Retrata cores, formas e dimensões de um ambiente, sem privilegiar acontecimentos.
Texto expositivo|Explica como ocorre um fenômeno com objetivo informativo.
Carta de solicitação|Destinatário identificado recebe um pedido acompanhado de justificativa.
[pt03]
Metáfora|"A esperança era uma chama": comparação implícita sem conectivo.
Metonímia|"Li Machado de Assis": o autor representa sua obra.
Hipérbole|"Esperei uma eternidade": intensificação exagerada do tempo.
Eufemismo|"Ele nos deixou": expressão suaviza a referência à morte.
Antítese|"Entre risos e lágrimas": aproximação de ideias opostas.
Paradoxo|"Era uma doce amargura": combinação aparentemente contraditória.
Personificação|"O vento sussurrava segredos": atribuição de comportamento humano ao vento.
Sinestesia|"Uma voz aveludada": mistura impressões auditiva e tátil.
Anáfora|"Quero paz, quero justiça, quero respeito": repetição no início de segmentos.
Aliteração|"Três tristes tigres": repetição expressiva de consoantes.
[pt04]
Causa|"O jogo foi adiado porque choveu": a segunda oração apresenta o motivo.
Consequência|"Choveu tanto que a rua alagou": o alagamento resulta da intensidade da chuva.
Concessão|"Embora estivesse frio, saímos": o obstáculo não impede a ação.
Finalidade|"Estudou para que pudesse concorrer": mostra o objetivo do estudo.
Condição|"Se houver vagas, faremos a matrícula": a matrícula depende da existência de vagas.
Adição|"Leu o texto e fez anotações": soma duas ações.
Oposição|"Tentou novamente, mas não conseguiu": contrapõe expectativa e resultado.
Alternância|"Ou viajamos hoje, ou partimos amanhã": apresenta escolha entre possibilidades.
Proporção|"À medida que treinava, melhorava": processos variam de modo associado.
Comparação|"Ele fala como o professor fala": estabelece semelhança.
[pt05]
Exceção|Grafia correta do substantivo que designa o que foge à regra, com xc.
Privilégio|Grafia correta do substantivo que expressa vantagem especial, com i na primeira sílaba.
Beneficente|Grafia correta do adjetivo referente à prática de beneficência, sem i após o c.
Hesitar|Grafia correta do verbo que significa ficar indeciso, iniciado por h.
Enxergar|Grafia correta do verbo que significa ver, com x.
Ascensão|Grafia correta do substantivo que significa subida, com sc e s.
Pesquisador|Grafia correta de quem realiza pesquisa, mantendo s.
Antissocial|Prefixo anti diante de s, sem hífen e com duplicação de s.
Micro-ondas|Prefixo micro unido a ondas por hífen, pois as vogais coincidem.
Autoescola|Prefixo auto diante de e, sem hífen, por serem vogais diferentes.
[pt06]
Café|Oxítona terminada em e, por isso recebe acento agudo.
Lápis|Paroxítona terminada em is, por isso recebe acento.
Médico|Proparoxítona: toda palavra dessa classe é acentuada.
Saída|O i tônico forma hiato com a vogal anterior e fica sozinho na sílaba.
Herói|Oxítona com ditongo aberto oi na sílaba tônica.
Ideia|Paroxítona com ditongo aberto ei, sem acento pelas regras atuais.
Pôr|Infinitivo que conserva acento diferencial para não se confundir com a preposição por.
Pôde|Forma do pretérito perfeito que mantém acento diferencial em relação a pode.
Pé|Monossílabo tônico terminado em e, com acento.
Voo|O grupo oo perdeu o circunflexo na grafia vigente.
[pt07]
Substantivo|"A coragem impressiona": coragem nomeia uma qualidade.
Adjetivo|"Casa silenciosa": silenciosa caracteriza o substantivo.
Artigo definido|"Os alunos chegaram": os determina o substantivo.
Pronome possessivo|"Minha mochila rasgou": minha indica relação de posse.
Numeral ordinal|"O terceiro colocado recebeu prêmio": terceiro expressa ordem.
Verbo|"As aves migraram": migraram expressa ação no tempo.
Advérbio|"Ela chegou cedo": cedo modifica o verbo com circunstância temporal.
Preposição|"Caderno de Ana": de liga os termos estabelecendo relação.
Conjunção|"Saiu, mas voltou": mas conecta orações em oposição.
Interjeição|"Ufa! Terminamos": ufa expressa alívio.
[pt08]
Crase obrigatória por regência|"Entreguei o relatório à diretora": verbo exige a e diretora admite artigo a.
Sem crase antes de verbo|"Começou a estudar": infinitivo não admite artigo feminino.
Sem crase antes de palavra masculina|"Foi a pé": pé é masculino e não há locução feminina subentendida.
Crase em locução feminina|"Saiu às pressas": locução adverbial feminina consagrada.
Crase antes de aquele|"Referiu-se àquele documento": preposição a se funde ao a inicial do demonstrativo.
Crase em indicação de horário|"A aula começa às nove horas": a preposição se une ao artigo plural.
Sem crase com artigo indefinido|"Entregou a carta a uma vizinha": não ocorre artigo definido a.
Crase facultativa com possessivo singular|"Enviei a carta a minha irmã / à minha irmã": o artigo antes do possessivo feminino é opcional.
Sem crase diante de pronome pessoal|"O funcionário dirigiu-se a ela": pronome pessoal não exige artigo.
Teste do masculino|"Voltou à escola" pode corresponder a "voltou ao colégio", mostrando a fusão.
[pt09]
Sujeito simples|"Os atletas treinaram": há um único núcleo do sujeito, atletas.
Sujeito composto|"Ana e Bruno chegaram": dois núcleos integram o sujeito.
Oração sem sujeito|"Choveu ontem": verbo meteorológico empregado impessoalmente.
Objeto direto|"Lia comprou um livro": um livro completa o verbo sem preposição exigida.
Objeto indireto|"Confio em você": complemento verbal introduzido por preposição exigida.
Predicativo do sujeito|"A rua ficou vazia": vazia atribui estado ao sujeito.
Adjunto adverbial|"Chegamos cedo": cedo indica circunstância temporal.
Aposto explicativo|"Recife, capital de Pernambuco, é litorâneo": segmento intercalado explica o nome.
Vocativo|"João, venha aqui": João é chamamento, não sujeito da oração.
Subordinação adjetiva|"O livro que comprei sumiu": a oração introduzida por que caracteriza livro.
[pt10]
Que — pronome relativo|"O filme que vimos terminou": que retoma filme e introduz oração adjetiva.
Que — conjunção integrante|"Afirmo que chegarei": que introduz oração que completa afirmo.
Que — pronome interrogativo|"Que livro você escolheu?": que determina o substantivo em uma pergunta.
Que — conjunção consecutiva|"Estava tão cansado que dormiu": que introduz o resultado.
Que — partícula de realce|"Desde ontem é que espero": construção enfática que pode ser simplificada.
Se — conjunção condicional|"Se chover, ficarei em casa": estabelece condição.
Se — conjunção integrante|"Não sei se ela virá": introduz complemento oracional.
Se — partícula apassivadora|"Vendem-se livros": livros são vendidos e o verbo concorda com eles.
Se — índice de indeterminação|"Precisa-se de atendentes": verbo transitivo indireto permanece no singular.
Se — pronome reflexivo|"Ela se penteou": a ação retorna à própria pessoa que a pratica.
[pt11]
Anáfora textual|"Pedro chegou. Ele sorriu": pronome retoma referente mencionado antes.
Catáfora|"Só digo isto: tenha calma": pronome antecipa conteúdo ainda não apresentado.
Elipse|"Ana pediu café; Bruno, chá": omite-se pediu na segunda oração.
Coesão por sinonímia|"O automóvel parou. O carro precisava de combustível": substituição lexical mantém a referência.
Hiperônimo|"O sabiá cantou. A ave estava no galho": termo mais geral retoma o específico.
Conector conclusivo|"Estudou bastante; portanto, estava preparado": explicita uma conclusão.
Conector adversativo|"Saiu cedo, contudo chegou tarde": marca contraste.
Repetição lexical|"A água é essencial. A água deve ser preservada": repetição reforça o tópico.
Referência demonstrativa|"Comprei dois livros. Esse material será usado no curso": expressão retoma conteúdo anterior.
Sequenciação temporal|"Primeiro lavou as frutas; depois as cortou": marcadores organizam etapas.
[pt12]
Isolamento de vocativo|"Maria, leia o aviso": vírgula separa o chamamento.
Isolamento de aposto|"João, meu vizinho, viajou": duas vírgulas isolam explicação acessória.
Separação de enumeração|"Comprei pão, leite, frutas e arroz": vírgulas separam itens coordenados.
Adjunto antecipado extenso|"Depois de uma longa reunião no escritório, todos saíram": vírgula destaca circunstância deslocada.
Oração adversativa|"Correu, mas perdeu o ônibus": vírgula antecede a conjunção adversativa.
Dois-pontos para explicação|"Só havia uma saída: esperar": introduzem esclarecimento do trecho anterior.
Ponto e vírgula|"Uns estudavam; outros descansavam": marca separação intermediária entre orações.
Aspas para citação|"Ela disse: “Voltarei amanhã”": delimitam fala reproduzida.
Reticências|"Talvez eu... não sei": indicam suspensão do pensamento.
Proibição de separar sujeito e verbo|"A equipe treinou": não se coloca vírgula entre equipe e treinou.
[pt13]
Sujeito composto anteposto|"O pai e a filha viajaram": verbo no plural acompanha os dois núcleos.
Verbo haver existencial|"Havia muitos candidatos": emprego impessoal mantém o singular.
Verbo fazer temporal|"Faz cinco anos": indicação de tempo decorrido mantém o singular.
Existir com sujeito plural|"Existem muitas vagas": verbo pessoal concorda com vagas.
Passiva sintética|"Alugam-se salas": verbo concorda com o sujeito paciente.
Indeterminação do sujeito|"Necessita-se de voluntários": transitivo indireto com se permanece singular.
Adjetivo posposto|"Comprei camisas novas": adjetivo flexiona segundo o substantivo.
A palavra meio como advérbio|"Ela estava meio cansada": modificador de intensidade é invariável.
A palavra bastante como pronome indefinido|"Havia bastantes motivos": modificador de substantivo flexiona em número.
Adjetivo anexo|"Seguem anexas as fotos": anexo concorda com fotos.
[pt14]
Assistir no sentido de ver|"Assisti ao filme": na norma-padrão tradicional, o verbo rege a.
Aspirar no sentido de desejar|"Aspira ao cargo": sentido de almejar exige preposição a.
Obedecer|"Obedeceu às regras": complemento introduzido por a.
Preferir|"Prefiro chá a café": comparação regida por a sem reforço de mais.
Chegar|"Chegamos à escola": na norma-padrão, destino introduzido por a.
Precisar|"Preciso de ajuda": necessidade construída com de.
Simpatizar|"Simpatizo com a proposta": relação regida por com.
Agradecer à pessoa|"Agradeci ao colega": destinatário de agradecimento é objeto indireto.
Apto|"Está apto para o trabalho": adjetivo admite complemento com para.
Fiel|"Permaneceu fiel aos princípios": regência nominal com a.
[pt15]
Próclise por negação|"Não me avisaram": palavra negativa atrai o pronome.
Próclise por relativo|"O livro que me emprestaram": pronome relativo atrai o clítico.
Próclise por advérbio sem pausa|"Aqui se trabalha": advérbio sem pausa favorece anteposição.
Próclise por conjunção subordinativa|"Quando me chamaram, entrei": conjunção atrai o pronome.
Ênclise em início de oração|"Entregou-me o formulário": pronome átono não inicia a oração na norma-padrão formal.
Ênclise em imperativo afirmativo|"Ajude-me agora": clítico colocado após o verbo.
Próclise em imperativo negativo|"Não se atrase": a negação atrai o pronome.
Mesóclise no futuro|"Dar-lhe-ei a resposta": pronome no interior do futuro do presente sem atrativo.
Próclise no futuro com atrativo|"Jamais lhe direi isso": negação impede mesóclise.
Ênclise no infinitivo impessoal|"É necessário organizar-se": clítico após infinitivo.
[pt16]
Derivação prefixal|Infeliz: acréscimo de in antes de feliz.
Derivação sufixal|Felizmente: acréscimo de mente após feliz.
Derivação prefixal e sufixal|Deslealdade: prefixo des e sufixo dade, sem depender da adição simultânea (desleal e lealdade existem).
Derivação parassintética|Anoitecer: a- e -ecer agregados simultaneamente à base noite.
Derivação regressiva|Pesca, de pescar: redução da forma verbal para formar substantivo.
Derivação imprópria|O jantar, em "O jantar acabou": infinitivo passa a substantivo sem mudança formal.
Composição por justaposição|Guarda-chuva: elementos mantêm a forma fonética.
Composição por aglutinação|Planalto: plano e alto se unem com alteração formal.
Abreviação vocabular|Foto, de fotografia: redução de um vocábulo.
Sigla|ONU: representação criada pelas letras iniciais da denominação da organização.
[pt17]
Sinonímia contextual|Alegre e contente podem substituir-se em "A aluna estava alegre".
Antonímia|Claro e escuro indicam sentidos opostos.
Polissemia|Cabeça pode designar parte do corpo, liderança ou extremidade de um objeto.
Homografia|Gosto (substantivo) e gosto (verbo) têm a mesma escrita.
Homofonia|Sessão e seção podem soar igualmente, mas têm escritas e sentidos distintos.
Paronímia|Descrição e discrição são parecidas na forma, mas têm significados diferentes.
Denotação|"A porta é de madeira": uso literal da palavra porta.
Conotação|"A leitura abriu portas": porta representa oportunidades.
Hiponímia|Rosa é espécie dentro do conjunto mais amplo de flores.
Ambiguidade|"Vi o homem com binóculos": não fica claro quem portava os binóculos.
[pt18]
Variação diatópica|Macaxeira, aipim e mandioca ilustram diferenças associadas à região.
Variação diacrônica|Vossa mercê se transformou historicamente em você.
Variação diastrática|Grupos profissionais empregam vocabulário próprio de sua área.
Variação diafásica|A mesma pessoa muda o registro entre conversa com amigos e entrevista de emprego.
Registro formal|Comunicado institucional com construções da norma-padrão.
Registro informal|Mensagem a um amigo com expressões espontâneas do cotidiano.
Preconceito linguístico|Desqualificar uma pessoa por sua variedade regional, confundindo diferença com inferioridade.
Adequação linguística|Escolher o registro de acordo com interlocutor, gênero e situação.
Oralidade|Uso de marcadores conversacionais e retomadas típicas da fala espontânea.
Jargão|Termo técnico compartilhado por participantes de uma profissão, útil para precisão interna.
[hi01]
Capitanias hereditárias|Divisão territorial concedida pela Coroa portuguesa a donatários para promover ocupação e administração.
Duarte Coelho|Primeiro donatário da capitania de Pernambuco, associado ao início da colonização efetiva.
Foral|Documento que regulava direitos, deveres, tributos e prerrogativas na concessão colonial.
Carta de doação|Instrumento que formalizava a entrega da capitania pela Coroa ao donatário.
Sesmarias|Concessões de terras destinadas ao aproveitamento produtivo e à ocupação.
Povos indígenas|Populações originárias cuja resistência, alianças e conhecimentos influenciaram o processo de colonização.
Governo-geral|Estrutura criada pela Coroa em 1548 para coordenar a administração colonial.
Vila de Olinda|Núcleo político e administrativo estabelecido na capitania de Pernambuco no século XVI.
Catequese|Ação missionária voltada à conversão religiosa, articulada à colonização.
Capitania de Itamaracá|Capitania vizinha ao norte da de Pernambuco na divisão colonial.
[hi02]
Engenho|Unidade produtiva que reunia lavoura, instalações de processamento e diferentes formas de trabalho.
Zona da Mata|Faixa do litoral pernambucano cuja produção canavieira marcou a ocupação colonial.
Casa-grande|Residência senhorial associada ao poder social dos proprietários de engenho.
Senzala|Alojamento associado à coerção e ao trabalho das pessoas escravizadas nos engenhos.
Moenda|Equipamento empregado na extração do caldo da cana.
Latifúndio|Grande propriedade rural característica da concentração fundiária açucareira.
Monocultura exportadora|Especialização produtiva voltada ao mercado externo, com predomínio de um cultivo.
Tráfico atlântico de escravizados|Transporte coercitivo de africanos para exploração laboral nas Américas.
Comércio atlântico|Circuito de circulação de mercadorias, créditos e produtos entre continentes.
Senhores de engenho|Elite proprietária que exercia poder econômico e influência política local.
[hi03]
Olinda colonial|Núcleo administrativo situado em terreno elevado, com igrejas e casas senhoriais.
Porto do Recife|Ponto de escoamento de produtos e entrada de bens que favoreceu crescimento mercantil.
Arrecifes|Formações naturais costeiras associadas à proteção do ancoradouro e ao nome da cidade.
Comerciantes do Recife|Grupo ligado à circulação de mercadorias e ao crédito, distinto da elite rural de Olinda.
Ilha de Antônio Vaz|Área do Recife em que se desenvolveu parte importante da cidade planejada no período neerlandês.
Rio Capibaribe|Curso d'água estruturante da paisagem e da ocupação urbana recifense.
Centro histórico de Olinda|Conjunto urbano de igrejas, conventos, ruas e casario reconhecido pela UNESCO em 1982.
Pontes recifenses|Infraestruturas que ligaram ilhas e margens em cidade marcada pelas águas.
Elevação do Recife a vila|Mudança político-administrativa de 1709 que agravou tensões com Olinda.
Forte das Cinco Pontas|Fortificação cuja origem remonta à ocupação neerlandesa e que testemunha a história urbana.
[hi04]
Companhia das Índias Ocidentais|Empresa neerlandesa responsável por conduzir a conquista e administrar interesses comerciais no Nordeste.
1630|Ano da conquista neerlandesa de Olinda e Recife.
Maurício de Nassau|Governador do Brasil neerlandês entre 1637 e 1644, ligado a obras urbanas e patrocínio científico.
Cidade Maurícia|Projeto urbano na ilha de Antônio Vaz associado à administração nassoviana.
Frans Post|Artista que produziu paisagens do Brasil neerlandês.
Albert Eckhout|Artista conhecido por representações de habitantes e naturezas-mortas do período.
Willem Piso|Médico ligado aos estudos de plantas e tratamentos no Brasil neerlandês.
Sinagoga Kahal Zur Israel|Marco da presença judaica e da relativa tolerância religiosa na Recife neerlandesa.
Crédito aos engenhos|Mecanismo pelo qual proprietários rurais se vinculavam economicamente à companhia.
1654|Ano da capitulação neerlandesa que encerrou seu domínio territorial em Pernambuco.
[hi05]
Quilombo dos Palmares|Comunidade de resistência à escravização na região que pertenceu à capitania de Pernambuco.
Zumbi|Liderança de Palmares associada à resistência em sua fase final.
Insurreição Pernambucana|Movimento iniciado em 1645 contra o domínio neerlandês.
Batalhas dos Guararapes|Confrontos de 1648 e 1649 associados à luta pela expulsão dos neerlandeses.
Guerra dos Mascates|Disputa entre elites de Olinda e comerciantes do Recife no início do século XVIII.
Revolução Pernambucana de 1817|Movimento republicano contrário ao poder monárquico português.
Confederação do Equador|Movimento de 1824 que contestou a centralização política imperial.
Frei Caneca|Religioso e intelectual ligado à crítica ao centralismo e à Confederação do Equador.
Cabanada|Revolta regencial com participação de setores populares rurais em Pernambuco e Alagoas.
Revolução Praieira|Movimento liberal pernambucano iniciado em 1848 no Segundo Reinado.
[hi06]
1889|Ano da proclamação da República brasileira, marco da transição do regime também em Pernambuco.
Primeira República|Período nacional de 1889 a 1930 marcado por poder oligárquico e política estadual.
Agamenon Magalhães|Político que governou Pernambuco como interventor durante o Estado Novo.
Estado Novo|Regime autoritário nacional de 1937 a 1945, com interventorias estaduais.
Ligas Camponesas|Organizações de trabalhadores rurais que reivindicaram direitos e reforma agrária.
Francisco Julião|Advogado e político associado às Ligas Camponesas pernambucanas.
Miguel Arraes|Governador de Pernambuco deposto após o golpe de 1964 e posteriormente eleito novamente.
Movimento de Cultura Popular|Iniciativa criada no Recife em 1960 que aproximou educação popular e cultura.
Paulo Freire|Educador pernambucano ligado à alfabetização crítica e à educação popular.
Redemocratização|Retomada das instituições democráticas após o regime militar, com eleições e nova Constituição.
[hi07]
Frevo|Expressão musical e coreográfica carnavalesca desenvolvida no Recife e em Olinda.
Maracatu de baque solto|Manifestação ligada à Zona da Mata, marcada pelo caboclo de lança.
Caboclo de lança|Figura de indumentária ornamentada emblemática do maracatu rural.
Ciranda|Dança coletiva em roda, com música e canto, associada à cultura litorânea.
Cavalo-marinho|Brinquedo popular com música, personagens, dança e representação teatral.
Bumba meu boi|Manifestação dramática popular centrada na figura do boi e em personagens tradicionais.
Literatura de cordel|Poesia impressa em folhetos, frequentemente rimada e associada à oralidade.
Xilogravura|Técnica de impressão a partir de matriz de madeira presente em capas de cordel.
São João|Ciclo festivo junino com quadrilhas, música e comidas tradicionais.
Bolo de rolo|Doce pernambucano formado por camadas finas enroladas, tradicionalmente com goiabada.
[hi08]
Maracatu-nação|Cortejo afro-brasileiro de baque virado que remete a coroações e tradições negras.
Calunga|Boneca ritual que integra o cortejo de nações de maracatu.
Candomblé|Religião afro-brasileira com tradições de culto a divindades e ancestralidade.
Xangô pernambucano|Denominação regional de tradições religiosas afro-brasileiras presentes em Pernambuco.
Afoxé|Cortejo musical ligado a tradições religiosas e culturais afro-brasileiras.
Capoeira|Prática afro-brasileira que combina jogo corporal, música e história de resistência.
Berimbau|Instrumento musical de corda que orienta o ritmo de rodas de capoeira.
Comunidades quilombolas|Grupos com identidade coletiva e trajetória histórica ligada à resistência negra.
Ancestralidade|Valorização de vínculos históricos, culturais e espirituais com gerações anteriores.
Racismo estrutural|Desigualdades racializadas reproduzidas pelas instituições e práticas sociais ao longo do tempo.
[rl01]
Proposição|"Recife é uma cidade brasileira" pode receber valor verdadeiro ou falso.
Não proposição|"Feche a porta!" é uma ordem, não uma sentença avaliável como verdadeira ou falsa.
Conjunção|p ∧ q é verdadeira somente quando ambas as proposições são verdadeiras.
Disjunção inclusiva|p ∨ q é falsa somente quando ambas as proposições são falsas.
Disjunção exclusiva|É verdadeira quando exatamente uma das duas proposições é verdadeira.
Condicional|p → q é falsa somente para antecedente verdadeiro e consequente falso.
Bicondicional|p ↔ q é verdadeira quando p e q possuem o mesmo valor lógico.
Tautologia|p ∨ ¬p é verdadeira para qualquer valor de p.
Contradição|p ∧ ¬p é falsa para qualquer valor de p.
Contingência|p ∧ q admite linhas verdadeiras e falsas na tabela-verdade.
[rl02]
Modus ponens|De p → q e p, deduz-se q.
Modus tollens|De p → q e ¬q, deduz-se ¬p.
Silogismo hipotético|De p → q e q → r, deduz-se p → r.
Afirmação do consequente|De p → q e q, concluir p não é uma inferência necessariamente válida.
Negação do antecedente|De p → q e ¬p, concluir ¬q não é necessariamente válido.
Contraposição|p → q é logicamente equivalente a ¬q → ¬p.
Lei de De Morgan para conjunção|¬(p ∧ q) equivale a ¬p ∨ ¬q.
Lei de De Morgan para disjunção|¬(p ∨ q) equivale a ¬p ∧ ¬q.
Negação do universal|A negação de "todos satisfazem P" é "existe pelo menos um que não satisfaz P".
Silogismo disjuntivo|De p ∨ q e ¬p, pode-se concluir q.
[rl03]
União|A ∪ B reúne elementos pertencentes a pelo menos um dos conjuntos.
Interseção|A ∩ B reúne elementos pertencentes simultaneamente aos dois conjuntos.
Diferença|A − B contém os elementos de A que não pertencem a B.
Complementar|Em relação a U, contém os elementos de U que não pertencem a A.
Conjuntos disjuntos|Dois conjuntos sem elemento em comum.
Subconjunto|Cada elemento de A também pertence a B, isto é, A ⊆ B.
Conjunto vazio|Conjunto cuja cardinalidade é zero.
Cardinalidade|Número de elementos de um conjunto finito.
Inclusão-exclusão|Para conjuntos finitos, n(A ∪ B) = n(A) + n(B) − n(A ∩ B).
Conjunto universo|Conjunto de referência que inclui todos os elementos considerados no problema.
[rl04]
Princípio multiplicativo|Com 4 camisas e 3 calças, há 4 × 3 = 12 escolhas de um conjunto.
Princípio aditivo|Escolher um entre 6 livros ou 4 revistas distintos oferece 10 possibilidades.
Permutação simples|Ordenar 5 pessoas distintas em fila dá 5! = 120 ordenações.
Arranjo simples|Escolher presidente e vice entre 6 pessoas oferece 6 × 5 = 30 resultados.
Combinação simples|Formar uma dupla sem ordem entre 6 pessoas oferece 6 × 5 ÷ 2 = 15 grupos.
Probabilidade clássica|No dado justo, obter número par tem probabilidade 3/6 = 1/2.
Evento complementar|Se chover com probabilidade 0,3, a chance de não chover é 0,7.
Eventos mutuamente exclusivos|Em um único lançamento de moeda, cara e coroa não podem ocorrer juntos.
Eventos independentes|Dois lançamentos independentes de moeda justa dão duas caras com probabilidade 1/4.
Permutação com repetição|As letras A, A, B, B geram 4!/(2! × 2!) = 6 anagramas distintos.
[in01]
Internet|Rede mundial de redes que utiliza protocolos comuns para comunicação.
Intranet|Rede de acesso restrito a participantes de uma organização.
Extranet|Ampliação controlada da rede interna para parceiros externos autorizados.
TCP|Protocolo de transporte orientado a conexão que oferece entrega ordenada e confiável de dados.
UDP|Protocolo de transporte sem garantia própria de entrega ou ordenação.
IPv4|Endereçamento de rede com 32 bits, geralmente expresso em quatro octetos decimais.
IPv6|Endereçamento com 128 bits, ampliando o espaço de endereços.
Roteador|Equipamento que encaminha pacotes entre redes distintas.
LAN|Rede local que interliga dispositivos em uma área limitada.
WAN|Rede de longa distância que conecta redes ou localidades geograficamente separadas.
[in02]
DNS|Sistema que resolve nomes de domínio para registros, como endereços IP.
URL|Identificador que indica localização de um recurso e o esquema para acessá-lo.
HTTPS|Protocolo HTTP protegido por TLS durante o transporte.
Cache do navegador|Armazenamento local de recursos para reduzir carregamentos repetidos.
Cookie|Pequeno dado associado ao site, usado por exemplo para manter preferências ou sessão.
Navegação privada|Sessão que limita persistência local de histórico e cookies, sem garantir anonimato na rede.
SaaS|Modelo de software como serviço, com aplicação disponibilizada ao consumidor pela rede.
PaaS|Modelo que oferece plataforma gerenciada para desenvolver e implantar aplicações.
IaaS|Modelo que disponibiliza recursos como máquinas virtuais, armazenamento e redes.
Sincronização em nuvem|Propagação de alterações entre dispositivos e serviço remoto; não substitui backup versionado.
[in03]
Confidencialidade|Somente pessoas e sistemas autorizados podem acessar informações.
Integridade|A informação permanece correta e não é modificada indevidamente.
Disponibilidade|Recursos e dados ficam acessíveis aos usuários autorizados quando necessários.
Phishing|Mensagem enganosa tenta induzir a vítima a revelar dados ou acessar página fraudulenta.
Ransomware|Programa malicioso que bloqueia ou cifra dados para exigir resgate.
Firewall|Controle do tráfego de rede segundo regras de segurança.
Autenticação multifator|Uso de fatores distintos, como senha e aplicativo autenticador.
Criptografia|Transformação de mensagem para impedir leitura por quem não dispõe da chave apropriada.
Hash|Resumo de tamanho definido apropriado à verificação de integridade, não reversível como cifra.
Engenharia social|Manipulação de pessoas para obter informações ou ações que comprometam a segurança.
[in04]
Backup completo|Copia todos os dados selecionados em cada execução.
Backup incremental|Copia mudanças ocorridas desde o último backup, completo ou incremental.
Backup diferencial|Copia mudanças desde o último backup completo.
Regra 3-2-1|Manter três cópias dos dados, em dois tipos de mídia, uma fora do local principal.
Teste de restauração|Verificar periodicamente que a cópia pode efetivamente recuperar dados.
RAID 0|Distribui blocos entre discos sem redundância; falha de um disco compromete o conjunto.
RAID 1|Mantém espelhamento de dados entre discos, oferecendo redundância.
RAID 5|Usa paridade distribuída e tolera falha de um disco, com mínimo de três.
RAID 6|Usa dupla paridade distribuída, tolerando falha de dois discos, com mínimo de quatro.
RAID 10|Combina espelhamento e distribuição de blocos, com mínimo habitual de quatro discos.
[in05]
CPU|Executa instruções e coordena operações de processamento.
Memória RAM|Memória de trabalho volátil, usada por programas em execução.
SSD|Dispositivo de armazenamento persistente baseado em estado sólido.
HDD|Dispositivo de armazenamento que utiliza discos magnéticos e partes mecânicas.
Scanner|Periférico de entrada que digitaliza documentos físicos.
Impressora|Periférico de saída que produz registros físicos.
Pasta|Estrutura lógica que organiza arquivos e outros diretórios.
Extensão de arquivo|Parte final do nome que frequentemente identifica o formato associado, como .pdf.
Compactação|Processo que busca representar dados com menor espaço de armazenamento.
Sistema de arquivos|Estrutura que organiza nomes, metadados e localização de arquivos na mídia.
[in06]
Explorador de Arquivos|Interface para navegar em pastas e gerenciar arquivos no Windows.
Gerenciador de Tarefas|Ferramenta para consultar processos e uso de recursos computacionais.
Windows + E|Atalho que abre o Explorador de Arquivos.
Windows + L|Atalho que bloqueia a sessão do computador.
Ctrl + Shift + Esc|Atalho que abre diretamente o Gerenciador de Tarefas.
Lixeira|Local de recuperação de arquivos excluídos em condições usuais, antes do esvaziamento.
dir|Comando do Prompt de Comando que lista arquivos e diretórios.
cd|Comando do Prompt de Comando que altera o diretório atual.
mkdir|Comando usado para criar diretórios.
Configurações do Windows|Aplicativo central para alterar preferências de sistema, rede e dispositivos.
[in07]
Word|Editor de textos da suíte Microsoft Office.
Writer|Editor de textos da suíte LibreOffice.
Excel|Aplicativo de planilhas da suíte Microsoft Office.
Calc|Aplicativo de planilhas da suíte LibreOffice.
PowerPoint|Aplicativo da Microsoft destinado a apresentações.
Impress|Aplicativo de apresentações da suíte LibreOffice.
Referência absoluta|Em planilha, $A$1 fixa coluna e linha ao copiar fórmula.
Referência relativa|Em planilha, A1 pode mudar de linha e coluna quando a fórmula é copiada.
Função SOMA|Calcula o total de valores num intervalo, como A1:A5.
Mala direta|Recurso do editor de textos que combina modelo com lista de destinatários.
[dc01]
Soberania|Fundamento ligado à autodeterminação do Estado brasileiro no plano interno e externo (CF, art. 1º).
Cidadania|Fundamento que valoriza a participação das pessoas na vida política (CF, art. 1º).
Dignidade da pessoa humana|Fundamento que reconhece o valor intrínseco de cada pessoa (CF, art. 1º).
Pluralismo político|Fundamento que protege a diversidade de perspectivas na vida política (CF, art. 1º).
Valores sociais do trabalho e da livre iniciativa|Fundamento que reconhece a relevância social do trabalho e da atividade econômica (CF, art. 1º).
Separação dos Poderes|Independência e harmonia de Legislativo, Executivo e Judiciário (CF, art. 2º).
Erradicar a pobreza|Objetivo fundamental que inclui combater a marginalização e reduzir desigualdades (CF, art. 3º).
Desenvolvimento nacional|Objetivo fundamental expresso no art. 3º, II, da Constituição.
Prevalência dos direitos humanos|Princípio que rege as relações internacionais brasileiras, no art. 4º, II.
Solução pacífica dos conflitos|Princípio internacional que privilegia formas não violentas de resolver disputas (CF, art. 4º).
[dc02]
Habeas corpus|Proteção contra ilegalidade ou abuso de poder que ameace a liberdade de locomoção (art. 5º, LXVIII).
Habeas data|Instrumento para conhecer ou retificar dados pessoais em registros governamentais ou públicos (art. 5º, LXXII).
Mandado de segurança|Protege direito líquido e certo não amparado por habeas corpus ou habeas data contra autoridade (art. 5º, LXIX).
Mandado de injunção|Enfrenta ausência de norma regulamentadora que inviabilize exercício de direito constitucional (art. 5º, LXXI).
Ação popular|Instrumento do cidadão para impugnar atos lesivos ao patrimônio público e outros bens constitucionalmente protegidos (art. 5º, LXXIII).
Direito de reunião|Reunião pacífica, sem armas, em local aberto ao público, observadas as condições constitucionais (art. 5º, XVI).
Liberdade de crença|Protege consciência, crença religiosa, cultos e locais de liturgia (art. 5º, VI).
Direito de petição|Permite dirigir-se aos poderes públicos em defesa de direitos ou contra ilegalidade, sem taxas (art. 5º, XXXIV).
Presunção de inocência|Ninguém será considerado culpado até trânsito em julgado da sentença penal condenatória (art. 5º, LVII).
Contraditório e ampla defesa|Garantias dos litigantes e acusados em processos judiciais ou administrativos (art. 5º, LV).
[dc03]
União|Ente federativo com competências legislativas privativas enumeradas no art. 22 da CF.
Estados|Entes federativos com competências reservadas que não lhes sejam vedadas pela CF (art. 25).
Municípios|Entes responsáveis por legislar sobre assuntos de interesse local (art. 30).
Distrito Federal|Ente que reúne competências legislativas estaduais e municipais, sem divisão em municípios (art. 32).
Legalidade administrativa|A atuação da administração depende de fundamento no ordenamento jurídico (art. 37).
Impessoalidade|A atuação pública não pode privilegiar interesses pessoais nem se converter em promoção individual (art. 37).
Moralidade administrativa|Exige probidade e conduta ética compatível com a finalidade pública (art. 37).
Publicidade|Exige transparência dos atos públicos, respeitadas hipóteses legais de sigilo (art. 37).
Eficiência|Dever de prestar serviços públicos adequados com bom uso dos recursos (art. 37).
Concurso público|Regra para investidura em cargo ou emprego público, ressalvadas hipóteses constitucionais (art. 37, II).
[dc04]
Câmara dos Deputados|Casa do Congresso Nacional composta por representantes do povo (art. 45).
Senado Federal|Casa legislativa composta por representantes dos Estados e Distrito Federal (art. 46).
Presidente da República|Autoridade que exerce o Poder Executivo federal com auxílio dos ministros (art. 76).
Supremo Tribunal Federal|Órgão judicial cuja competência precípua é a guarda da Constituição (art. 102).
Superior Tribunal de Justiça|Tribunal responsável, entre outras atribuições, por julgar recursos especiais (art. 105).
Ministério Público|Instituição permanente de defesa da ordem jurídica, regime democrático e interesses indisponíveis (art. 127).
Defensoria Pública|Instituição incumbida da orientação jurídica e defesa integral e gratuita dos necessitados (art. 134).
Advocacia-Geral da União|Representa a União judicial e extrajudicialmente e presta consultoria ao Executivo federal (art. 131).
Tribunal de Contas da União|Auxilia o Congresso Nacional no controle externo das contas públicas (art. 71).
Comissão parlamentar de inquérito|Instrumento legislativo de investigação de fato determinado por prazo certo (art. 58, § 3º).
[dc05]
Estado de defesa|Medida excepcional presidencial para preservar ou restabelecer ordem pública em locais determinados (art. 136).
Estado de sítio|Medida excepcional cuja decretação exige prévia autorização do Congresso Nacional (art. 137).
Conselho da República|Órgão superior de consulta presidencial que se pronuncia sobre intervenção e medidas excepcionais (art. 89 e 90).
Conselho de Defesa Nacional|Órgão de consulta presidencial nos assuntos relacionados à soberania e defesa do Estado democrático (art. 91).
Forças Armadas|Instituições nacionais permanentes e regulares constituídas por Marinha, Exército e Aeronáutica (art. 142).
Polícia Federal|Órgão que exerce com exclusividade funções de polícia judiciária da União (art. 144).
Polícia Rodoviária Federal|Órgão destinado ao patrulhamento ostensivo das rodovias federais (art. 144).
Polícias civis|Exercem polícia judiciária e apuração de infrações penais, exceto militares, ressalvada competência da União (art. 144).
Polícias militares|Incumbidas da polícia ostensiva e da preservação da ordem pública (art. 144).
Corpos de bombeiros militares|Executam atividades de defesa civil, além das atribuições definidas em lei (art. 144).
[dc06]
Súmula Vinculante 3|Perante o TCU, a defesa é garantida quando a decisão puder anular ou revogar ato benéfico, salvo exame inicial da legalidade da concessão de aposentadoria, reforma ou pensão.
Súmula Vinculante 5|Ausência de defesa técnica por advogado em processo administrativo disciplinar não ofende, por si só, a Constituição.
Súmula Vinculante 10|Órgão fracionário de tribunal não pode afastar uma lei por inconstitucionalidade sem observar a reserva de plenário.
Súmula Vinculante 13|O nepotismo em cargos de confiança ou comissão é incompatível com os princípios constitucionais nas hipóteses descritas no enunciado.
Súmula Vinculante 14|Defensor pode acessar elementos probatórios já documentados que interessem ao exercício da defesa.
Súmula Vinculante 25|É ilícita a prisão civil do depositário infiel, independentemente da modalidade de depósito.
Súmula Vinculante 37|O Judiciário não pode aumentar vencimentos de servidores com fundamento em isonomia.
Súmula Vinculante 44|Somente lei pode exigir exame psicotécnico para habilitação de candidato a cargo público.
Súmula Vinculante 56|Falta de estabelecimento penal adequado não autoriza manter condenado em regime mais gravoso.
Súmula Vinculante 4|Salvo previsão constitucional, salário mínimo não pode ser indexador de vantagem de servidor ou empregado nem ser substituído por decisão judicial.
[dh01]
Universalidade|Direitos humanos são destinados a todas as pessoas, não apenas cidadãos de um país.
Indivisibilidade|Direitos civis, políticos, econômicos, sociais e culturais não devem ser tratados como categorias isoladas ou descartáveis.
Interdependência|O exercício de alguns direitos favorece a realização de outros, como educação e participação política.
Historicidade|O reconhecimento e a formulação dos direitos se desenvolvem em contextos históricos.
Inalienabilidade|A titularidade essencial dos direitos humanos não é uma mercadoria a ser transferida livremente.
Irrenunciabilidade|A pessoa não pode abdicar de sua condição de titular dos direitos humanos, embora o exercício de direitos possa variar.
Igualdade|A titularidade de direitos não depende de hierarquia de valor entre pessoas.
Não discriminação|Veda distinções injustificadas baseadas em características como raça, sexo ou origem.
Dignidade humana|Valor intrínseco da pessoa que fundamenta a proteção dos direitos.
Efetividade|Exige medidas reais de implementação e proteção, não só reconhecimento formal.
[dh02]
Primeira dimensão|Direitos civis e políticos associados à liberdade e à limitação de arbitrariedades.
Segunda dimensão|Direitos econômicos, sociais e culturais relacionados à igualdade material e prestações estatais.
Terceira dimensão|Direitos de solidariedade de titularidade coletiva ou difusa, como proteção ambiental.
Magna Carta de 1215|Documento medieval inglês que limitou determinados poderes do monarca.
Declaração de Direitos inglesa de 1689|Documento que fortaleceu limites ao poder real e prerrogativas parlamentares.
Declaração francesa de 1789|Marco revolucionário de afirmação de liberdade e igualdade jurídica.
Constituição mexicana de 1917|Marco histórico de constitucionalização de direitos sociais.
Declaração Universal de 1948|Marco internacional aprovado pela Assembleia Geral da ONU após a Segunda Guerra Mundial.
Conferência de Viena de 1993|Reafirmou universalidade, indivisibilidade e interdependência dos direitos humanos.
Cumulatividade das dimensões|Novas categorias ampliam a proteção sem eliminar direitos reconhecidos anteriormente.
[dh03]
Art. 5º, § 3º, da CF|Tratados de direitos humanos aprovados em cada Casa, em dois turnos, por três quintos dos membros equivalem a emendas constitucionais.
Status supralegal|Posição reconhecida pelo STF aos tratados de direitos humanos incorporados sem o rito do art. 5º, § 3º, acima da lei ordinária e abaixo da CF.
Assinatura internacional|Ato preliminar pelo qual o Estado expressa concordância inicial com o texto, sujeito a etapas posteriores quando exigidas.
Aprovação congressional|Deliberação do Congresso sobre tratados que acarretem encargos ou compromissos gravosos (art. 49, I).
Ratificação|Ato internacional pelo qual o Estado formaliza seu consentimento em se vincular ao tratado, quando previsto.
Promulgação interna|Ato que publica e torna executável no âmbito interno tratado incorporado segundo o procedimento aplicável.
Convenção sobre os Direitos das Pessoas com Deficiência|Tratado de direitos humanos aprovado pelo Brasil com rito qualificado do art. 5º, § 3º.
Controle de convencionalidade|Análise de compatibilidade de atos internos com obrigações internacionais de direitos humanos aplicáveis.
Art. 5º, § 2º, da CF|Cláusula de abertura: os direitos expressos não excluem outros decorrentes do regime, princípios e tratados de que o Brasil seja parte.
Pacta sunt servanda|Princípio segundo o qual tratados em vigor devem ser cumpridos de boa-fé.
[dh04]
Artigo 1 da DUDH|Afirma que todos nascem livres e iguais em dignidade e direitos.
Artigo 3 da DUDH|Reconhece direitos à vida, liberdade e segurança pessoal.
Artigo 4 da DUDH|Proíbe escravidão e servidão.
Artigo 5 da DUDH|Veda tortura e tratamento ou pena cruel, desumana ou degradante.
Artigo 9 da DUDH|Veda prisão, detenção ou exílio arbitrários.
Artigo 11 da DUDH|Protege presunção de inocência e legalidade penal.
Artigo 18 da DUDH|Afirma liberdade de pensamento, consciência e religião.
Artigo 19 da DUDH|Reconhece liberdade de opinião e expressão, inclusive de buscar e transmitir informações.
Artigo 23 da DUDH|Reconhece trabalho, condições justas, proteção contra desemprego e liberdade sindical.
Artigo 26 da DUDH|Reconhece direito à educação e gratuidade pelo menos na instrução elementar e fundamental.
[dh05]
Art. 1 da Convenção Americana|Dever dos Estados-partes de respeitar e garantir direitos sem discriminação.
Art. 3 da Convenção Americana|Reconhece o direito ao reconhecimento da personalidade jurídica.
Art. 4 da Convenção Americana|Protege o direito à vida.
Art. 5 da Convenção Americana|Protege integridade física, psíquica e moral.
Art. 7 da Convenção Americana|Estabelece garantias relacionadas à liberdade pessoal.
Art. 8 da Convenção Americana|Prevê garantias judiciais e julgamento com as devidas garantias.
Art. 13 da Convenção Americana|Protege a liberdade de pensamento e expressão.
Art. 25 da Convenção Americana|Garante recurso efetivo perante juízes ou tribunais competentes.
Comissão Interamericana|Recebe e examina petições individuais sobre violações de direitos nos termos do sistema interamericano.
Corte Interamericana|Tribunal internacional que julga casos submetidos por Estados-partes ou pela Comissão, quando presentes requisitos de competência.
[dh06]
Criança|Pessoa com até doze anos incompletos, segundo art. 2º do ECA.
Adolescente|Pessoa entre doze e dezoito anos, nos termos do art. 2º do ECA.
Prioridade absoluta|Art. 4º impõe à família, sociedade e poder público prioridade na efetivação dos direitos infantojuvenis.
Conselho Tutelar|Órgão permanente, autônomo e não jurisdicional que zela pelos direitos das crianças e adolescentes (art. 131).
Ato infracional|Conduta descrita como crime ou contravenção penal (art. 103).
Advertência|Medida socioeducativa de admoestação verbal reduzida a termo e assinada (art. 115).
Prestação de serviços à comunidade|Medida socioeducativa que envolve tarefas gratuitas de interesse geral, observadas as condições do art. 117.
Liberdade assistida|Medida socioeducativa voltada a acompanhar, auxiliar e orientar o adolescente (art. 118).
Internação|Medida privativa de liberdade sujeita à brevidade, excepcionalidade e respeito à condição de desenvolvimento (art. 121).
Família natural|Comunidade formada pelos pais ou qualquer deles e seus descendentes (art. 25).
[dh07]
Finalidade específica|A configuração dos crimes de abuso de autoridade exige intuito de prejudicar, beneficiar ou agir por capricho ou satisfação pessoal (art. 1º, § 1º).
Divergência interpretativa|Diferença na interpretação da lei ou avaliação de fatos e provas não configura abuso por si só (art. 1º, § 2º).
Sujeito ativo|Agente público, servidor ou não, de qualquer Poder, conforme o art. 2º.
Ação penal pública incondicionada|Regra de persecução dos crimes descritos na Lei 13.869/2019 (art. 3º).
Ação privada subsidiária|Admitida quando a ação penal pública não for proposta no prazo legal (art. 3º, § 1º).
Reparação do dano|Efeito da condenação tornar certa a obrigação de indenizar o dano causado pelo crime (art. 4º, I).
Perda do cargo|Efeito da condenação previsto no art. 4º, III, condicionado à reincidência em abuso de autoridade e dependente de declaração motivada.
Inabilitação funcional|Efeito do art. 4º, II, sujeito à reincidência e declaração motivada, por período de um a cinco anos.
Prestação de serviços|Pena restritiva de direitos substitutiva prevista no art. 5º, I.
Suspensão do exercício funcional|Pena restritiva substitutiva prevista no art. 5º, II, por 1 a 6 meses, com perda dos vencimentos e vantagens.
[dh08]
Tortura-prova|Constrangimento com violência ou grave ameaça e sofrimento para obter informação, declaração ou confissão (art. 1º, I, a).
Tortura para provocar crime|Constranger com violência ou grave ameaça, causando sofrimento, para provocar ação ou omissão criminosa (art. 1º, I, b).
Tortura discriminatória|Constrangimento com violência ou grave ameaça, causando sofrimento em razão de discriminação racial ou religiosa (art. 1º, I, c).
Tortura-castigo|Submeter pessoa sob guarda, poder ou autoridade, com violência ou grave ameaça, a intenso sofrimento para castigo ou prevenção (art. 1º, II).
Tortura de pessoa presa|Submeter preso ou sujeito a medida de segurança a sofrimento mediante ato não previsto em lei ou sem respaldo legal (§ 1º).
Omissão diante da tortura|Responsabilização de quem tinha dever de impedir ou apurar e se omitiu (§ 2º).
Resultado de lesão grave|Hipótese de forma qualificada pelo resultado, prevista no § 3º.
Agente público|Condição do autor que constitui causa de aumento de pena (§ 4º, I).
Perda de função pública|A condenação acarreta perda do cargo, função ou emprego público e interdição pelo dobro do prazo da pena (§ 5º).
Inafiançabilidade|A lei torna o crime de tortura insuscetível de fiança e também de graça ou anistia (§ 6º).
[dh09]
Violência física|Conduta que ofende integridade ou saúde corporal da mulher (art. 7º, I).
Violência psicológica|Conduta que causa dano emocional ou diminui autoestima, inclusive por humilhação ou controle (art. 7º, II).
Violência sexual|Conduta que constrange participação em relação sexual não desejada ou interfere na autodeterminação sexual (art. 7º, III).
Violência patrimonial|Retenção, subtração ou destruição de objetos, documentos, bens ou recursos econômicos (art. 7º, IV).
Violência moral|Conduta que configura calúnia, difamação ou injúria (art. 7º, V).
Unidade doméstica|Espaço de convívio permanente de pessoas, com ou sem vínculo familiar (art. 5º, I).
Relação íntima de afeto|Contexto abrangido pelo art. 5º, III, independentemente de coabitação.
Afastamento do lar|Medida protetiva que pode ser imposta ao agressor para preservar segurança da vítima (art. 22, II).
Proibição de aproximação|Medida protetiva que permite fixar distância mínima entre agressor e pessoas protegidas (art. 22, III, a).
Restituição de bens|Medida voltada à proteção patrimonial da ofendida, para recuperar bens indevidamente subtraídos (art. 24, I).
[dh10]
Art. 1º da Lei 7.716|Define o âmbito de crimes resultantes de discriminação ou preconceito de raça, cor, etnia, religião ou procedência nacional.
Injúria racial — art. 2º-A|Ofensa à dignidade ou ao decoro de alguém motivada por raça, cor, etnia ou procedência nacional.
Impedimento de acesso a cargo público|Art. 3º alcança obstáculo discriminatório ao acesso de pessoa habilitada a cargo da administração ou concessionária.
Negativa de emprego privado|Art. 4º tipifica negar ou obstar emprego em empresa privada nas condições abrangidas pela lei.
Recusa de atendimento comercial|Art. 5º tipifica impedir acesso ou recusar atendimento a cliente em estabelecimento comercial.
Discriminação em estabelecimento de ensino|Art. 6º tipifica recusar ingresso de aluno por motivo discriminatório abrangido pela lei.
Discriminação em hospedagem|Art. 7º tipifica impedir acesso ou recusar hospedagem em hotel ou estabelecimento similar.
Discriminação em restaurante|Art. 8º tipifica impedir acesso ou recusar atendimento em restaurante, bar ou local semelhante.
Incitação à discriminação|Art. 20 pune praticar, induzir ou incitar discriminação ou preconceito nas hipóteses legais.
Imprescritibilidade do racismo|A Constituição, art. 5º, XLII, estabelece que prática de racismo não prescreve e é inafiançável.
[dh11]
Responsabilidade penal da pessoa jurídica|Art. 3º admite responsabilização da entidade quando decisão de representante ou órgão colegiado se dá em seu interesse ou benefício.
Multa|Sanção pecuniária prevista na Lei 9.605/1998.
Prestação de serviços à comunidade|Pena restritiva de direitos prevista no art. 8º, I.
Interdição temporária de direitos|Pena restritiva de direitos prevista no art. 8º, II.
Suspensão parcial ou total de atividades|Sanção restritiva aplicável nas hipóteses legais de irregularidade ambiental.
Crime contra a fauna — art. 29|Matar, perseguir, caçar ou utilizar espécimes silvestres sem permissão, nas condições legais.
Maus-tratos — art. 32|Praticar abuso, maus-tratos, ferir ou mutilar animais abrangidos pelo dispositivo.
Crime contra floresta de preservação permanente — art. 38|Destruir ou danificar floresta considerada de preservação permanente, mesmo em formação.
Poluição — art. 54|Causar poluição em nível capaz de prejudicar saúde humana ou produzir os graves resultados previstos no artigo.
Mineração irregular — art. 55|Executar extração de recursos minerais sem a autorização competente ou em desacordo com ela.
[dh12]
Homicídio qualificado|Integra o rol legal de crimes hediondos, nos termos do art. 1º, I.
Estupro|Crime expressamente incluído no rol do art. 1º da Lei 8.072/1990.
Estupro de vulnerável|Delito previsto no art. 217-A do Código Penal e listado como hediondo.
Extorsão mediante sequestro|Crime previsto no art. 159 do Código Penal e listado no art. 1º da Lei 8.072.
Genocídio|O parágrafo único do art. 1º inclui o delito definido na Lei 2.889/1956.
Tortura|Crime equiparado a hediondo para o tratamento constitucional do art. 5º, XLIII.
Tráfico ilícito de drogas|Crime equiparado a hediondo para efeitos do art. 5º, XLIII, ressalvadas distinções jurisprudenciais.
Terrorismo|Conduta equiparada a hedionda para os efeitos do art. 5º, XLIII.
Tentativa|O art. 1º também abrange os crimes hediondos tentados, conforme a hipótese legal.
Rol legal|A natureza hedionda depende da previsão legislativa, não apenas da gravidade percebida do crime.
[dh13]
SISNAD|Sistema Nacional de Políticas Públicas sobre Drogas, que articula prevenção, atenção, reinserção e repressão ao tráfico.
Prevenção do uso indevido|Eixo voltado à redução de fatores de vulnerabilidade e promoção de fatores de proteção.
Atenção ao usuário|Atividades que visam à melhoria da qualidade de vida e redução de riscos e danos.
Reinserção social|Atividades orientadas à integração ou reintegração em redes sociais.
Tráfico — art. 33|Tipo penal que abrange condutas como vender ou fornecer droga sem autorização ou em desacordo com determinação legal.
Associação para o tráfico — art. 35|Associação de duas ou mais pessoas para praticar os delitos especificados no dispositivo.
Financiamento do tráfico — art. 36|Financiar ou custear práticas de tráfico nas hipóteses descritas pelo artigo.
Colaboração como informante — art. 37|Colaborar como informante com grupo, organização ou associação destinada aos crimes indicados.
Prescrição culposa — art. 38|Prescrever ou ministrar, por culpa, drogas sem necessidade ou em desacordo com normas legais.
Tráfico privilegiado — art. 33, § 4º|Causa de diminuição de pena quando preenchidos simultaneamente os requisitos legais, como primariedade e bons antecedentes.
[dh14]
Instituição permanente|O art. 2º considera a Polícia Militar de Pernambuco força auxiliar e reserva do Exército.
Policial-militar|Denominação dos integrantes da corporação, categoria especial de servidores públicos estaduais (art. 3º).
Hierarquia|Ordenação da autoridade em níveis de postos e graduações na estrutura policial-militar (art. 12, § 1º).
Disciplina|Observância das leis, regulamentos e normas, traduzida no cumprimento do dever (art. 12, § 2º).
Antiguidade|Critério de ordenação entre militares do mesmo posto ou graduação, nas condições legais.
Círculo hierárquico|Âmbito de convivência entre militares da mesma categoria, destinado à camaradagem com respeito mútuo (art. 13).
Posto|Grau hierárquico do oficial, conferido nos termos do Estatuto.
Graduação|Grau hierárquico da praça, conferido nos termos do Estatuto.
Reserva remunerada|Situação de inatividade com remuneração, podendo haver convocação nas condições previstas em lei.
Reforma|Situação em que o militar é dispensado definitivamente da prestação de serviço na ativa, mas conserva remuneração legal.
[dh15]
Pessoa idosa|Pessoa com idade igual ou superior a sessenta anos (art. 1º da Lei 10.741).
Prioridade especial|Entre pessoas idosas, a lei assegura prioridade especial aos maiores de oitenta anos nas condições previstas.
Proteção integral|Garantia de oportunidades de preservação da saúde e aperfeiçoamento em condições de liberdade e dignidade (art. 2º).
Dever da família e sociedade|O art. 3º atribui à família, comunidade, sociedade e poder público a efetivação prioritária de direitos.
Vedação à negligência|Nenhuma pessoa idosa pode ser objeto de negligência, discriminação, violência, crueldade ou opressão (art. 4º).
Direito à saúde|Atenção integral garantida pelo SUS, com acesso universal e igualitário (art. 15).
Alimentos|Obrigação alimentar solidária, podendo a pessoa idosa optar entre os prestadores (art. 12).
Transporte coletivo urbano gratuito|A lei assegura gratuidade a maiores de 65 anos no transporte coletivo urbano e semiurbano, ressalvadas hipóteses legais (art. 39).
Vagas em estacionamento|Reserva legal de 5% das vagas públicas e privadas para pessoas idosas, sinalizadas e acessíveis (art. 41).
Prioridade em processos|Tramitação prioritária de processos em que figure pessoa com idade igual ou superior a 60 anos (art. 71).
[dh16]
Faixa etária do Estatuto da Juventude|Jovens são pessoas de quinze a vinte e nove anos, segundo art. 1º da Lei 12.852.
Participação social e política|Direito à participação na formulação, execução e avaliação das políticas públicas de juventude.
Educação|Direito à educação de qualidade, com garantia de educação básica obrigatória e gratuita nos termos legais.
Profissionalização e trabalho|Direito a condições de trabalho que respeitem liberdade, equidade e segurança, com proteção social.
Diversidade e igualdade|Direito de não ser discriminado por origem, idade, raça, sexo, orientação sexual ou outras características previstas na lei.
Saúde|Direito a atenção integral, com prioridade às ações de prevenção e promoção.
Cultura|Direito de acesso a bens e serviços culturais e liberdade de criação.
Comunicação e liberdade de expressão|Direito à produção de conteúdo, acesso às tecnologias e participação na comunicação social.
Desporto e lazer|Direito à prática esportiva e ao lazer, voltados ao desenvolvimento pleno.
Sustentabilidade e meio ambiente|Direito ao meio ambiente equilibrado e à participação em ações de desenvolvimento sustentável.
[dh18]
SV 25 — prisão civil|STF reconheceu ser ilícita a prisão civil do depositário infiel.
SV 56 — execução penal|STF veda regime prisional mais gravoso por falta de estabelecimento adequado.
SV 14 — direito de defesa|STF assegura acesso do defensor a provas já documentadas que interessem à defesa.
ADPF 132 e ADI 4277|STF reconheceu a união estável entre pessoas do mesmo sexo como entidade familiar.
ADPF 186|STF julgou constitucionais as cotas raciais na seleção universitária pública examinada no caso.
ADO 26 e MI 4733|STF enquadrou condutas homotransfóbicas na legislação de racismo enquanto persistir omissão legislativa, nos termos do julgamento.
RE 466343|Precedente do STF que reconheceu status supralegal aos tratados de direitos humanos incorporados pelo rito ordinário.
ADPF 347|STF reconheceu estado de coisas inconstitucional no sistema prisional brasileiro.
HC 118533|STF afastou o caráter hediondo do tráfico privilegiado.
SV 11 — algemas|STF exige excepcionalidade fundamentada por resistência, receio de fuga ou perigo à integridade física.
`;

/* Original practice material. Each row: topic | concept | correct assertion | misconception | application prompt.
   Groups of five keep distractors in a related knowledge domain. */
const LEVEL_PT=`
pt01|Inferência|O aviso “a biblioteca volta a abrir segunda” permite inferir que houve um período sem atendimento.|O aviso prova que a biblioteca esteve fechada exatamente sete dias.|Um comunicado diz “As inscrições voltaram a ser aceitas”. A leitura de que antes estavam suspensas é um exemplo de quê?
pt01|Informação explícita|Em “A reunião será às nove”, o horário está expresso no enunciado.|O horário de uma reunião informado diretamente depende necessariamente de inferência.|“Os portões fecham às oito.” O leitor identifica o horário sem deduzir informação implícita. Que operação realizou?
pt02|Instrução|“Insira o documento e pressione confirmar” tem finalidade predominantemente instrucional.|Uma orientação com verbos no imperativo é necessariamente uma notícia narrativa.|Um manual apresenta etapas numeradas para solicitar um certificado. Qual finalidade predomina?
pt02|Argumentação|Defender a ampliação da biblioteca por meio de razões constitui argumentação.|Uma defesa fundamentada de uma tese é exclusivamente descrição física.|Uma carta pede ampliação do acervo e justifica o pedido com dados de empréstimos. Qual é sua operação discursiva central?
pt11|Coesão referencial|Em “Luana trouxe a ata. Ela a entregou ao diretor”, os pronomes retomam referentes anteriores.|Os pronomes ela e a do segundo período não mantêm vínculo com o primeiro.|Em “O relatório chegou ontem. Ele será conferido”, que mecanismo liga ele a relatório?
pt03|Metáfora|Em “a notícia foi um balde de água fria”, a expressão associa decepção a uma imagem figurada.|Na expressão balde de água fria, há obrigatoriamente despejo literal de água.|Uma pessoa chama a esperança de “farol da travessia”. Que recurso semântico usa?
pt03|Personificação|“O vento sussurrava no corredor” atribui ação humana a um elemento da natureza.|Sussurrar atribuído ao vento constitui necessariamente enumeração sem figura.|“A cidade acordou sorrindo.” Qual figura atribui ação humana à cidade?
pt03|Hipérbole|“Já esperei uma eternidade” pode intensificar expressivamente uma demora.|“Esperei uma eternidade” exige duração infinita comprovada.|Um colega diz “Tenho montanhas de relatórios!” para exagerar o volume. Qual figura aparece?
pt04|Oposição|Em “Choveu, contudo a feira ocorreu”, contudo estabelece oposição.|Contudo estabelece uma relação necessária de causa no exemplo.|“O percurso era longo; mesmo assim, todos chegaram.” Que relação o conector expressa?
pt04|Consequência|“A rua alagou; por isso, o ônibus desviou” liga o desvio ao resultado do alagamento.|Por isso introduz o fato que antecede e causa o alagamento.|“O sinal falhou; portanto, a equipe interrompeu o envio.” Qual relação apresenta portanto?
pt05|Ortografia de substantivo|A grafia adequada é “exceção”.|A forma “excessão” é a grafia normativa de exceção.|Em um ofício, a revisão substitui “excessão” por “exceção”. Qual aspecto foi corrigido?
pt06|Proparoxítona|A palavra “lâmpada” é proparoxítona e recebe acento.|Lâmpada é oxítona porque termina em a.|Qual regra explica o acento em “público”, quando empregado como substantivo?
pt06|Hiato|Em “saúde”, o u tônico integra sílaba distinta da vogal anterior.|Saúde mantém a e u na mesma sílaba como ditongo.|O acento do i em “saída” decorre especificamente de qual fenômeno?
pt16|Derivação prefixal|“Desleal” resulta de prefixo acrescido à base leal.|Desleal resulta da composição de dois substantivos independentes.|Ao acrescentar re- a escrever, que procedimento de formação se emprega?
pt16|Derivação sufixal|“Lealdade” forma-se mediante acréscimo de sufixo à base leal.|Lealdade forma-se pela simples justaposição de duas palavras autônomas.|Ao formar “livraria” a partir de livro com elemento final derivacional, qual processo ocorre?
pt07|Advérbio|Em “A equipe respondeu rapidamente”, rapidamente modifica a ação de responder.|Rapidamente é substantivo que funciona como sujeito da oração.|Em “Os dados chegaram ontem”, que classe é representada por ontem?
pt07|Pronome possessivo|Em “Nossa turma iniciou o curso”, nossa indica relação de posse ou pertencimento.|Nossa é artigo indefinido que identifica quantidade numérica.|Em “Seus documentos foram devolvidos”, qual classe expressa pertencimento?
pt09|Objeto direto|Em “A servidora conferiu a lista”, a lista complementa o verbo sem preposição exigida.|A lista é sujeito agente de conferiu nessa oração.|Em “O fiscal registrou a ocorrência”, que função sintática tem “a ocorrência”?
pt09|Adjunto adverbial|Em “A inspeção ocorreu pela manhã”, pela manhã expressa circunstância temporal.|Pela manhã é objeto direto de ocorreu.|Em “O grupo aguardou no pátio”, qual função desempenha “no pátio”?
pt10|Pronome relativo|Em “O caderno que comprei chegou”, que retoma caderno e introduz oração relativa.|Que não retoma antecedente no período apresentado.|Em “A sala que visitamos estava vazia”, qual função de classe exerce que?
pt08|Crase por regência|Em “Referi-me à ata”, a preposição exigida por referir-se encontra o artigo feminino.|O acento grave nesse exemplo indica apenas a sílaba tônica.|“A equipe obedeceu à norma.” Que fenômeno justifica a contração destacada?
pt12|Vocativo|Em “Colegas, aguardem aqui”, a vírgula separa o chamamento.|A vírgula separa obrigatoriamente sujeito simples de seu verbo em “Colegas, aguardem aqui”.|“Senhora diretora, examine o pedido.” Que termo a vírgula isola?
pt13|Concordância verbal|Em “Chegaram três envelopes”, o verbo concorda com o sujeito posposto.|O verbo chegar deve ficar singular sempre que o sujeito o sucede.|A revisão troca “faltou duas assinaturas” por “faltaram duas assinaturas”. Qual regra é aplicada?
pt14|Regência verbal|Em “O aluno assistiu à apresentação”, assistir no sentido de presenciar admite a construção com a preposição a na norma-padrão.|Assistir no sentido de presenciar exige invariavelmente objeto sem preposição na norma-padrão.|Em “O servidor necessita de autorização”, qual relação explica de?
pt15|Próclise|Em “Não se esqueça do cartão”, a palavra negativa atrai o pronome para antes do verbo.|O advérbio não obriga a colocação do pronome depois do verbo.|“Jamais me disseram isso.” Qual posição do pronome ocorre?
pt11|Coesão por substituição lexical|Em “O cão correu. O animal estava assustado”, animal retoma cão por expressão lexical mais geral.|Animal necessariamente introduz um novo referente sem relação com cão.|“O automóvel parou; o veículo ficou na garagem.” Que procedimento coesivo se observa?
pt17|Polissemia|A palavra banco pode designar assento ou instituição financeira, de acordo com o contexto.|Banco tem sempre um único significado em qualquer contexto.|“A cabeça da equipe” e “a cabeça do boneco” empregam a mesma palavra com sentidos relacionados. Qual fenômeno?
pt17|Sinonímia contextual|Em certo contexto, “iniciar a atividade” pode equivaler a “começar a atividade”.|Iniciar e começar nunca podem ser equivalentes em contexto algum.|A revisão troca “concluir o trabalho” por “terminar o trabalho” sem mudança relevante de sentido. Qual relação lexical?
pt18|Variação regional|Vocábulos como mandioca e macaxeira podem refletir usos regionais.|A diversidade regional de vocabulário prova que falantes de uma região não possuem gramática.|Um estudante registra nomes diferentes para o mesmo alimento em estados brasileiros. Que variação investiga?
pt18|Variação situacional|O grau de formalidade pode mudar conforme o interlocutor e a situação comunicativa.|Um falante competente deve usar exatamente o mesmo registro em conversa íntima e ofício.|Uma agente ajusta sua linguagem ao escrever um memorando em vez de enviar mensagem a um amigo. Qual variação?
`;
const LEVEL_HI=`
hi01|Capitania hereditária|A Coroa portuguesa recorreu a donatários para administrar capitanias no século XVI.|As capitanias hereditárias foram criadas após a República brasileira.|Uma exposição mostra uma carta de doação a um donatário que assumia responsabilidades coloniais. Qual instituição retrata?
hi01|Duarte Coelho|Duarte Coelho esteve ligado à implantação da capitania de Pernambuco no século XVI.|Duarte Coelho governou Pernambuco durante a ocupação neerlandesa do século XVII.|Uma ficha biográfica descreve o primeiro donatário de Pernambuco. A qual personagem se refere?
hi02|Economia açucareira|A produção açucareira colonial utilizou grandes propriedades e trabalho escravizado.|A economia dos engenhos coloniais dispensou a exploração de trabalhadores escravizados.|Um inventário colonial lista moendas, canaviais e casas de purgar. Qual atividade econômica domina o documento?
hi02|Engenho|O engenho articulava cultivo da cana e processamento para a produção do açúcar.|Engenhos coloniais eram instalações dedicadas exclusivamente à mineração de ouro.|Uma planta histórica reúne casa de caldeiras, moenda e áreas de cultivo. Qual unidade produtiva está em foco?
hi03|Olinda colonial|Olinda teve papel político e administrativo importante na sociedade colonial pernambucana.|Olinda foi fundada como capital republicana no fim do século XIX.|Um roteiro destaca igrejas, conventos e traçado urbano de uma antiga vila do período colonial. Que centro pernambucano é descrito?
hi03|Recife portuário|O porto contribuiu para a expansão comercial do Recife.|O crescimento mercantil do Recife colonial ocorreu sem relação com o porto.|Um mapa antigo evidencia armazéns, embarcações e trocas comerciais na região dos arrecifes. Que dinâmica explica essa expansão?
hi04|Companhia das Índias Ocidentais|A Companhia neerlandesa das Índias Ocidentais participou da ocupação do Nordeste no século XVII.|A Companhia das Índias Ocidentais foi criada pela República brasileira para gerir engenhos.|Um documento comercial liga investidores neerlandeses à conquista e exploração de áreas açucareiras. Qual organização aparece?
hi04|Maurício de Nassau|Maurício de Nassau governou o Brasil neerlandês entre 1637 e 1644.|Nassau assumiu o governo da capitania portuguesa no século XVI.|Um catálogo relaciona obras urbanas e a presença de artistas e naturalistas ao governo neerlandês no Recife. Qual governante é associado a esse período?
hi04|Restauração pernambucana|A expulsão dos neerlandeses de Pernambuco ocorreu em 1654.|A ocupação neerlandesa de Pernambuco terminou antes de 1630.|Uma linha do tempo marca a capitulação neerlandesa em 1654. A que processo pertence o episódio?
hi04|Batalhas dos Guararapes|As batalhas de 1648 e 1649 fizeram parte das lutas contra a ocupação neerlandesa.|As batalhas dos Guararapes ocorreram na Guerra dos Mascates no século XVIII.|Um memorial explica confrontos de meados do século XVII na região dos montes Guararapes. Qual episódio aborda?
hi05|Guerra dos Mascates|A Guerra dos Mascates envolveu rivalidades entre grupos de Olinda e do Recife no início do século XVIII.|A Guerra dos Mascates consistiu na disputa republicana entre Pernambuco e São Paulo em 1930.|Um texto opõe proprietários ligados a Olinda e comerciantes do Recife em torno de autonomia política. Qual conflito analisa?
hi05|Revolução de 1817|A Revolução Pernambucana de 1817 estabeleceu temporariamente um governo republicano.|A Revolução de 1817 restaurou definitivamente o domínio neerlandês.|Um arquivo registra a experiência republicana pernambucana anterior à Independência. Qual movimento está em pauta?
hi05|Convenção de Beberibe|Em 1821, o processo ligado à Convenção de Beberibe marcou a superação do governo de Luís do Rego em Pernambuco.|A Convenção de Beberibe foi um acordo para iniciar a ocupação neerlandesa em 1630.|Uma pesquisa examina o acordo de 1821 que levou ao fim do governo de Luís do Rego na província. Qual episódio estuda?
hi05|Confederação do Equador|A Confederação do Equador de 1824 contestou a centralização do poder imperial.|A Confederação do Equador apoiou a imposição de um governo absolutista português em 1817.|Um manifesto de 1824 contesta o centralismo imperial e propõe articulação entre províncias. Qual movimento corresponde?
hi05|Revolução Praieira|A Praieira eclodiu em Pernambuco no contexto das disputas políticas do Segundo Reinado.|A Praieira foi a revolta que expulsou os neerlandeses em 1654.|Uma tese examina as tensões de 1848 em Pernambuco e reivindicações divulgadas por participantes liberais. Qual revolta investiga?
hi08|Quilombo dos Palmares|Palmares reuniu comunidades de resistência à escravidão na região da Serra da Barriga.|Palmares foi uma companhia mercantil neerlandesa organizada para exportar açúcar.|Uma pesquisa descreve comunidades de pessoas que resistiam ao cativeiro, com organização própria. Qual experiência histórica é evocada?
hi08|Zumbi|Zumbi é associado à resistência de Palmares no século XVII.|Zumbi foi o líder da Revolução Praieira de 1848.|Uma exposição identifica um líder da resistência palmarina morto em 1695. Qual personagem apresenta?
hi08|Escravidão e resistência|Fugas, formação de quilombos e outras estratégias expressaram resistência de pessoas escravizadas.|Pessoas escravizadas não desenvolveram nenhuma forma de resistência.|Um estudo reúne registros de negociação, fuga e organização comunitária contra o cativeiro. Qual dimensão da história social enfatiza?
hi08|Abolição de 1888|A abolição jurídica da escravidão no Brasil ocorreu em 1888.|A proclamação da República em 1889 instituiu a escravidão africana no país.|Uma fonte de maio de 1888 registra o fim jurídico da escravidão. Qual transformação é documentada?
hi08|Pós-abolição|O fim jurídico da escravidão não eliminou automaticamente desigualdades raciais e sociais.|A abolição distribuiu automaticamente terra e renda de modo equitativo a toda população liberta.|Uma investigação observa barreiras de acesso a trabalho, terra e cidadania enfrentadas por libertos. Qual período analítico prioriza?
hi06|República|A proclamação da República brasileira ocorreu em 1889.|A República brasileira foi proclamada com a Confederação do Equador em 1824.|Uma cronologia assinala a mudança de regime nacional em novembro de 1889. Qual evento registra?
hi06|Ligas Camponesas|As Ligas Camponesas mobilizaram trabalhadores rurais por direitos e reforma agrária.|As Ligas Camponesas foram associações de investidores mercantis do século XVII.|Um arquivo reúne reivindicações de trabalhadores do campo por acesso à terra em Pernambuco no século XX. Que movimento está associado?
hi06|Francisco Julião|Francisco Julião destacou-se na defesa das Ligas Camponesas.|Francisco Julião foi o donatário de Pernambuco no século XVI.|Uma biografia destaca a atuação de um advogado e político em defesa de trabalhadores rurais nas Ligas. Quem é ele?
hi06|Modernização urbana|Transformações urbanas do Recife republicano envolveram reformas viárias e mudanças no espaço construído.|O Recife republicano preservou toda a cidade sem qualquer alteração urbana.|Fotografias de diferentes décadas exibem novos traçados e mudanças de infraestrutura. Qual processo histórico documentam?
hi06|Movimento operário|Reivindicações trabalhistas também integraram a história social de Pernambuco republicano.|A história social republicana exclui a participação de trabalhadores organizados.|Uma pesquisa examina greves e associações de trabalhadores em Recife. Qual forma de atuação coletiva é estudada?
hi07|Frevo|O frevo associa música e dança ao carnaval pernambucano.|O frevo é uma tecnologia de processamento da cana de açúcar colonial.|Uma apresentação carnavalesca combina metais, ritmo acelerado e passos com sombrinhas. Qual tradição é descrita?
hi07|Maracatu de baque virado|O maracatu de baque virado apresenta cortejo e percussão, com referências afro-brasileiras.|Baque virado é sinônimo de dança de pares chamada quadrilha junina.|Um cortejo com personagens de uma corte real e conjunto percussivo representa qual manifestação?
hi07|Maracatu de baque solto|O maracatu de baque solto relaciona-se à Zona da Mata pernambucana e ao caboclo de lança.|Baque solto surgiu como modalidade de navegação mercantil neerlandesa.|Um festejo da Zona da Mata destaca caboclos de lança com indumentárias ornamentadas. Qual manifestação cultural?
hi07|Cavalo-marinho|O cavalo-marinho é uma manifestação popular que articula música, dança e representação teatral.|Cavalo-marinho designa exclusivamente uma espécie estudada em aulas de biologia quando se trata da cultura pernambucana.|Uma brincadeira da Zona da Mata reúne personagens, toadas, dança e cenas dramatizadas. Qual expressão cultural?
hi07|Patrimônio imaterial|Saberes, celebrações e formas de expressão podem ser reconhecidos como patrimônio cultural imaterial.|O patrimônio imaterial restringe-se a prédios de pedra protegidos contra demolição.|Um inventário registra modos de fazer e práticas coletivas transmitidas entre gerações. Qual categoria patrimonial emprega?
`;
const LEVEL_IN=`
in01|Intranet|Uma intranet usa tecnologias de rede para disponibilizar recursos a um público interno autorizado.|Uma intranet precisa ser aberta a qualquer visitante da internet.|Uma organização limita seu portal de formulários aos funcionários autenticados. Qual conceito de rede descreve o portal?
in02|DNS|O DNS permite resolver nomes de domínio em registros como endereços IP.|O DNS criptografa obrigatoriamente o conteúdo de todas as páginas.|O computador precisa descobrir o endereço associado ao nome de um servidor. Qual serviço consulta?
in02|HTTPS|HTTPS usa TLS para proteger a comunicação HTTP em trânsito.|HTTPS garante que todo negócio anunciado em uma página é honesto.|O navegador estabelece um canal autenticado e cifrado com um servidor web. Qual protocolo de aplicação está usando?
in02|SaaS|SaaS fornece acesso a uma aplicação gerenciada pelo provedor como serviço.|SaaS obriga o cliente a manter fisicamente todos os servidores do provedor.|Uma equipe usa um editor de documentos pelo navegador sem administrar o servidor da aplicação. Qual modelo de serviço?
in02|Cache do navegador|O cache pode reutilizar recursos previamente obtidos para reduzir novas transferências.|Limpar o cache cria obrigatoriamente cópias permanentes de todos os arquivos pessoais.|Uma imagem já baixada é reutilizada em uma nova visita para reduzir tráfego. Qual mecanismo atua?
in03|Phishing|Phishing pode usar mensagens enganosas para induzir a entrega de credenciais.|Uma mensagem que pede senhas por link é segura apenas por exibir um logotipo conhecido.|Um e-mail falso imita o suporte e solicita que o destinatário digite sua senha. Qual técnica de fraude?
in03|Autenticação multifator|Fatores de categorias distintas podem dificultar acesso indevido mesmo após vazamento de uma senha.|Duas senhas diferentes, ambas memorizadas, são necessariamente dois fatores de categorias distintas.|Uma conta exige senha e confirmação por dispositivo autenticador. Qual prática de segurança?
in03|Privilégio mínimo|Conceder somente os acessos necessários reduz a exposição a ações indevidas.|Atribuir privilégios de administrador a todas as contas é aplicação do privilégio mínimo.|Um usuário de leitura recebe permissão para consultar, mas não alterar registros. Qual princípio é aplicado?
in03|Integridade|Integridade diz respeito à proteção contra alterações indevidas da informação.|Integridade significa apenas impedir que qualquer pessoa leia dados.|Uma equipe compara valores de hash para detectar mudança inesperada em um arquivo. Qual objetivo de segurança é investigado?
in03|Disponibilidade|Disponibilidade procura assegurar acesso a recursos quando necessário para usuários autorizados.|Disponibilidade exige que toda informação confidencial seja publicada na internet.|Uma infraestrutura redundante procura manter serviços acessíveis em caso de falha. Qual propriedade busca?
in04|RAID 1|RAID 1 mantém cópias espelhadas dos dados em discos do conjunto.|RAID 1 soma integralmente a capacidade de dois discos espelhados para dados distintos.|Dois discos de 2 TB contêm a mesma informação e oferecem aproximadamente 2 TB úteis. Qual nível de RAID?
in04|RAID 0|RAID 0 distribui dados em faixas sem redundância.|RAID 0 suporta a perda de um disco sem perda de dados graças à paridade.|Um arranjo distribui blocos pelos discos para desempenho, sem espelhamento nem paridade. Qual nível?
in04|RAID 5|RAID 5 usa paridade distribuída e tolera a falha de um disco do conjunto.|RAID 5 necessita apenas de um disco e dispensa redundância.|Quatro discos iguais oferecem capacidade equivalente a três e toleram a perda de um disco. Qual nível RAID?
in04|Backup incremental|Backup incremental copia mudanças desde o backup anterior relevante à cadeia.|Backup incremental cria sempre uma cópia integral de todos os dados a cada execução.|Após uma cópia completa, o sistema salva apenas alterações posteriores ao último backup. Qual estratégia?
in04|Backup externo|Uma cópia isolada da origem ajuda a proteger contra perdas que atingem o armazenamento principal.|Espelhar os discos no mesmo equipamento elimina toda necessidade de backup independente.|Uma equipe guarda uma cópia recuperável separada do equipamento principal. Qual medida permite recuperar dados após perda total deste equipamento?
in05|Memória RAM|A RAM convencional usada como memória principal perde conteúdo ao desligar a alimentação.|A RAM convencional preserva obrigatoriamente todos os dados após desligamento sem energia.|Um programa mantém temporariamente seus dados de trabalho em memória volátil. Qual componente utiliza?
in05|SSD|Um SSD normalmente armazena dados em memória flash sem discos magnéticos giratórios.|Um SSD depende obrigatoriamente de uma cabeça mecânica sobre prato giratório.|Um computador recebe armazenamento não volátil baseado em memória flash e sem partes mecânicas móveis. Qual componente?
in05|CPU|A CPU executa instruções e realiza operações de processamento.|A CPU é exclusivamente uma unidade de armazenamento permanente de arquivos.|Um componente interpreta e executa instruções dos programas. Qual unidade?
in05|Extensão de arquivo|A extensão ajuda a identificar o formato associado ao nome do arquivo.|Trocar .jpg por .pdf no nome converte automaticamente a codificação interna.|Um usuário altera apenas o sufixo .txt para .pdf e percebe que o conteúdo não foi convertido. Qual elemento alterou?
in06|Lixeira|No Windows, alguns arquivos excluídos localmente podem ser restaurados pela Lixeira enquanto permanecem nela.|Toda exclusão em qualquer unidade ou rede é necessariamente recuperável na Lixeira.|Um documento removido de forma comum ainda aparece no local de itens excluídos e pode voltar à pasta original. Qual recurso?
in06|Gerenciador de Tarefas|O Gerenciador de Tarefas permite observar processos e consumo de recursos.|O Gerenciador de Tarefas serve apenas para formatar documentos de texto.|Um programa congelou e a equipe verifica processos e memória antes de finalizá-lo. Qual ferramenta?
in06|Explorador de Arquivos|O Explorador de Arquivos permite navegar por pastas e organizar arquivos.|O Explorador de Arquivos é exclusivamente um navegador para páginas web públicas.|Uma pessoa procura a pasta de downloads e move um arquivo para Documentos. Qual ferramenta do Windows?
in06|Área de transferência|A área de transferência é usada nas operações de copiar e colar.|Copiar texto para a área de transferência apaga necessariamente o texto original.|Após Ctrl+C, o usuário usa Ctrl+V em outro aplicativo. Qual recurso faz a intermediação?
in07|Estilos de parágrafo|Estilos permitem aplicar formatação consistente a vários parágrafos.|Estilos exigem alterar manualmente cada propriedade de cada parágrafo sem reaproveitamento.|Uma autora define uma aparência para títulos e a aplica repetidamente no documento. Qual recurso?
in07|Quebra de página|Uma quebra de página inicia conteúdo na página seguinte sem depender de vários parágrafos vazios.|Uma quebra de página apaga o conteúdo da página anterior.|O início do próximo capítulo deve ficar em nova página mesmo após edições anteriores. Qual recurso do editor?
in07|Referência absoluta|Em uma fórmula de planilha, $A$1 mantém coluna e linha fixas ao copiar a fórmula.|A referência $A$1 desloca sempre coluna e linha ao copiar para qualquer célula.|Uma taxa armazenada em uma célula deve ser usada na mesma posição em fórmulas copiadas. Qual tipo de referência?
in07|Referência relativa|Ao copiar uma fórmula, A1 pode ajustar sua posição de acordo com o deslocamento.|A referência A1 é sempre fixa mesmo quando uma fórmula é arrastada.|Ao arrastar =B2+C2 uma linha abaixo, a fórmula passa a usar B3 e C3. Qual tipo de referência permite isso?
in07|Função SOMA|SOMA agrega valores numéricos de um intervalo de células.|SOMA conta exclusivamente células vazias.|Uma folha de despesas precisa totalizar os números de A2 até A10. Qual função é apropriada?
in07|Filtro de planilha|Um filtro pode ocultar temporariamente linhas que não atendem ao critério.|Filtrar linhas apaga permanentemente todos os registros que não atendem ao critério.|O usuário deseja visualizar somente registros de Recife sem excluir os demais da tabela. Qual recurso?
in07|Slide mestre|Um slide mestre pode controlar elementos visuais comuns de uma apresentação.|O slide mestre obriga a editar cada slide isoladamente para repetir um rodapé.|Uma equipe quer aplicar um rodapé e fonte comuns a diversos slides por um modelo central. Qual recurso?
`;
const LEVEL_DC=`
dc01|Soberania|A soberania é fundamento da República Federativa do Brasil (art. 1º).|A soberania é atribuída separadamente a cada município brasileiro.|Um estudo discute a independência do Estado brasileiro para exercer seu poder. Qual fundamento constitucional está em foco?
dc01|Dignidade da pessoa humana|A dignidade da pessoa humana fundamenta a República brasileira.|O art. 1º subordina incondicionalmente a dignidade humana à conveniência administrativa.|Um debate sobre limites do poder público toma o valor inerente da pessoa como fundamento. Qual princípio?
dc01|Pluralismo político|O pluralismo político é fundamento constitucional da República.|O pluralismo político determina a existência obrigatória de um único partido.|Uma discussão valoriza a coexistência de diferentes correntes políticas no regime democrático. Qual fundamento?
dc01|Erradicação da pobreza|Erradicar a pobreza e reduzir desigualdades são objetivos da República no art. 3º.|O art. 3º estabelece a ampliação das desigualdades regionais como objetivo.|Uma política busca combater privações materiais e reduzir desigualdades sociais. Qual objetivo fundamental corresponde?
dc02|Liberdade de reunião|Reuniões pacíficas, sem armas, em locais abertos ao público independem de autorização, respeitados os requisitos do art. 5º, XVI.|Toda reunião pacífica em local aberto ao público exige autorização discricionária da autoridade.|Um grupo pretende reunir-se pacificamente em praça, com aviso prévio e sem frustrar reunião anterior convocada. Qual liberdade?
dc02|Liberdade de associação|A criação de associações para fins lícitos independe de autorização, vedada a de caráter paramilitar.|A Constituição exige autorização estatal para criar qualquer associação lícita.|Moradores constituem uma organização civil lícita sem autorização do Executivo. Qual liberdade constitucional exercem?
dc02|Inviolabilidade domiciliar|O ingresso na casa sem consentimento pode ocorrer nas hipóteses constitucionais, inclusive por determinação judicial durante o dia.|Uma determinação judicial autoriza, por si só, ingresso domiciliar coercitivo a qualquer hora.|Um debate jurídico analisa limites constitucionais ao ingresso do Estado em residência. Qual direito protege?
dc06|Nepotismo e Súmula Vinculante 13|A Súmula Vinculante 13 trata da nomeação de parentes nas hipóteses e limites nela previstos para cargos e funções públicos.|A Súmula Vinculante 13 autoriza livremente toda nomeação de parentes para cargos administrativos em comissão.|Um controle examina nomeação administrativa de parente em cargo em comissão à luz de súmula vinculante sobre nepotismo. Qual entendimento é pertinente?
dc02|Habeas corpus|Habeas corpus protege a liberdade de locomoção contra violência ou coação ilegal ou abusiva.|Habeas corpus é destinado exclusivamente à correção de dados pessoais em bancos públicos.|Uma pessoa sofre coação ilegal à sua liberdade de ir e vir. Qual remédio constitucional protege diretamente essa liberdade?
dc02|Habeas data|Habeas data pode assegurar conhecimento ou retificação de informações relativas ao próprio impetrante em registros de caráter público.|Habeas data substitui a ação popular para anular qualquer ato lesivo ao patrimônio público.|Alguém busca retificar informação pessoal em registro governamental nas condições constitucionais. Qual remédio?
dc02|Mandado de segurança|Mandado de segurança tutela direito líquido e certo não protegido por habeas corpus ou habeas data diante da ilegalidade ou abuso descrito na Constituição.|Mandado de segurança tutela exclusivamente liberdade de locomoção ameaçada.|Um direito líquido e certo comprovável documentalmente sofre ilegalidade de autoridade e não cabe HC ou HD. Qual remédio?
dc02|Mandado de injunção|Mandado de injunção enfrenta falta de norma regulamentadora que inviabiliza o exercício dos direitos e prerrogativas constitucionais previstos no art. 5º, LXXI.|Mandado de injunção é recurso destinado exclusivamente à revisão de cálculo tributário.|A ausência de regulamentação torna inviável exercer prerrogativa constitucional de cidadania. Qual instrumento é especificamente previsto?
dc02|Ação popular|O cidadão pode propor ação popular contra ato lesivo aos bens jurídicos enumerados no art. 5º, LXXIII.|A Constituição reserva a ação popular exclusivamente a pessoas jurídicas de direito privado.|Um cidadão questiona judicialmente ato lesivo ao patrimônio público com fundamento no art. 5º. Qual ação utiliza?
dc03|Autonomia federativa|União, estados, Distrito Federal e municípios são entes autônomos nos termos da Constituição.|Os municípios brasileiros são meras repartições federais sem autonomia constitucional.|Uma análise distingue a capacidade de auto-organização dos entes da soberania da República. Qual característica estuda?
dc03|Competência comum|A Constituição enumera atribuições administrativas comuns aos entes federativos no art. 23.|Competência comum significa que somente a União pode adotar qualquer medida administrativa.|Uma iniciativa de proteção ambiental envolve deveres administrativos de União, estados e municípios. Qual modalidade de competência?
dc03|Competência concorrente|No art. 24, a União estabelece normas gerais no âmbito da legislação concorrente, cabendo suplementação aos estados.|A legislação concorrente exclui toda atuação normativa estadual.|Uma lei federal estabelece diretrizes gerais e uma lei estadual as suplementa em matéria concorrente. Qual repartição?
dc03|Legalidade administrativa|A legalidade vincula a atuação administrativa ao ordenamento jurídico.|A legalidade autoriza o agente público a ignorar a lei quando considerar sua decisão conveniente.|Uma autoridade verifica se há fundamento jurídico para sua medida antes de praticá-la. Qual princípio do art. 37?
dc03|Impessoalidade administrativa|A impessoalidade veda o uso da atuação pública para favorecimento pessoal indevido.|A impessoalidade exige dar preferência a amigos do administrador em procedimentos públicos.|Uma comissão adota critérios objetivos sem favorecer pessoas próximas aos membros. Qual princípio?
dc03|Eficiência administrativa|A eficiência integra os princípios expressos da administração pública.|A eficiência autoriza dispensar indiscriminadamente garantias devidas aos administrados.|Um projeto melhora a qualidade de serviços e reduz desperdício, respeitando a lei. Qual princípio orienta a melhoria?
dc03|Concurso público|Em regra, a investidura em cargo ou emprego público depende de concurso, ressalvadas as nomeações para cargos em comissão previstas constitucionalmente.|Todos os cargos efetivos podem ser preenchidos livremente sem concurso.|Um edital organiza seleção objetiva para ingresso em cargo efetivo. Qual exigência constitucional atende?
dc03|Responsabilidade estatal|O art. 37, §6º, prevê responsabilidade das pessoas jurídicas ali descritas pelos danos que seus agentes causem nessa qualidade, com regresso em caso de dolo ou culpa.|O Estado jamais responde por dano causado por agente público atuando nessa qualidade.|Um estudo examina a obrigação de indenizar e o direito de regresso contra o agente nos termos do art. 37. Qual instituto?
dc04|Separação dos Poderes|Legislativo, Executivo e Judiciário são independentes e harmônicos entre si, conforme o art. 2º.|A Constituição estabelece subordinação hierárquica geral do Judiciário ao Executivo.|Uma aula examina a distribuição das funções estatais e controles recíprocos. Qual princípio?
dc04|Bicameralismo federal|O Congresso Nacional é composto pela Câmara dos Deputados e pelo Senado Federal.|O Congresso Nacional é formado exclusivamente por uma Câmara municipal.|Uma tramitação legislativa federal envolve duas casas que compõem o Congresso. Qual estrutura?
dc04|Emenda constitucional|A proposta de emenda à Constituição é votada em dois turnos em cada Casa, exigindo três quintos dos votos dos respectivos membros.|Emenda à Constituição pode ser aprovada em votação única por maioria simples de uma Casa.|Um projeto pretende modificar o texto constitucional e deve seguir a votação qualificada do art. 60. Qual espécie normativa?
dc04|Cláusulas pétreas|O art. 60, §4º, protege, entre outros núcleos, a forma federativa e a separação dos Poderes contra propostas tendentes à abolição.|A forma federativa pode ser abolida por emenda aprovada por maioria simples.|Uma proposta visa abolir a separação dos Poderes. Qual espécie de limite material à reforma constitucional incide?
dc05|Polícia ostensiva|Às polícias militares cabem a polícia ostensiva e a preservação da ordem pública, conforme o art. 144.|Às polícias militares cabe exclusivamente exercer a função de polícia judiciária da União.|Uma classificação das atribuições constitucionais das PMs destaca a preservação da ordem pública. Qual função acompanha essa atribuição?
dc05|Polícia judiciária estadual|Às polícias civis incumbem, ressalvada a competência da União, funções de polícia judiciária e apuração de infrações penais, exceto as militares.|As polícias civis são constitucionalmente incumbidas apenas do patrulhamento ostensivo militar.|Um estudo compara a apuração de infrações penais comuns estaduais com a preservação ostensiva. Qual função caracteriza a polícia civil?
dc05|Corpo de Bombeiros Militar|Aos corpos de bombeiros militares incumbe, além das atribuições definidas em lei, a execução de atividades de defesa civil.|A Constituição impede corpos de bombeiros militares de atuar em defesa civil.|Uma análise do art. 144 identifica a instituição militar estadual vinculada também à execução de atividades de defesa civil. Qual?
dc05|Estado de defesa|O estado de defesa visa preservar ou prontamente restabelecer ordem pública ou paz social em locais restritos e determinados, nas hipóteses do art. 136.|O estado de defesa pode ser utilizado livremente sem requisitos ou controles constitucionais.|Em aula, compara-se o instrumento constitucional localizado do art. 136 com o regime do art. 137. Qual instrumento é o primeiro?
dc05|Estado de sítio|A decretação de estado de sítio exige a autorização do Congresso Nacional, nas hipóteses constitucionais.|O estado de sítio é decretado por qualquer prefeito sem participação do Congresso Nacional.|Uma questão sobre regime excepcional aborda o pedido de autorização ao Congresso previsto no art. 137. Qual instrumento?
`;
const LEVEL_DH=`
dh01|Universalidade|Direitos humanos são atribuídos a todas as pessoas, independentemente de critérios discriminatórios.|Universalidade restringe direitos humanos exclusivamente aos nacionais ricos de um Estado.|Uma instituição atende pessoas sem distinguir nacionalidade ao reconhecer sua dignidade. Qual característica?
dh01|Indivisibilidade|Direitos civis, políticos, econômicos, sociais e culturais integram o conjunto dos direitos humanos.|Indivisibilidade significa que direitos sociais são necessariamente inferiores aos civis.|Uma política reconhece que direitos de diferentes categorias integram uma proteção não fragmentada. Qual característica?
dh01|Interdependência|O gozo de direitos pode depender da realização de outros direitos.|Interdependência determina que o direito à educação nunca se relaciona com o direito à saúde.|Um estudo mostra que acesso a informação e educação favorece proteção da saúde. Qual característica?
dh02|Primeira dimensão|A primeira dimensão associa-se historicamente às liberdades civis e aos direitos políticos.|A primeira dimensão identifica exclusivamente direitos de tutela ambiental coletiva.|Uma classificação didática trata da liberdade de expressão e participação política. Qual dimensão tradicional?
dh02|Segunda dimensão|A segunda dimensão abrange historicamente direitos econômicos, sociais e culturais.|A segunda dimensão exclui educação e proteção social.|Uma aula agrupa educação, saúde e trabalho entre os direitos sociais. Qual dimensão tradicional?
dh03|Equivalência a emenda|Tratados de direitos humanos aprovados pelo rito do art. 5º, §3º, equivalem a emendas constitucionais.|Qualquer tratado de direitos humanos equivale automaticamente a emenda constitucional sem votação qualificada.|Um tratado é aprovado em cada Casa em dois turnos por três quintos dos membros. Qual resultado jurídico previsto no §3º?
dh03|Supralegalidade|O STF reconhece natureza supralegal aos tratados de direitos humanos incorporados sem o rito qualificado do art. 5º, §3º, conforme a orientação sobre o tema.|Tratados de direitos humanos incorporados sem o rito qualificado sempre têm hierarquia inferior a qualquer decreto administrativo.|Um tratado de direitos humanos internalizado pelo rito ordinário entra em conflito com lei comum. Qual posição hierárquica reconhecida pelo STF é estudada?
dh04|Igualdade e não discriminação|A DUDH afirma a titularidade de direitos sem distinções discriminatórias.|A DUDH condiciona todos os direitos à origem social do indivíduo.|Uma pessoa enfrenta exclusão de direitos fundada em sua origem racial. Qual garantia geral da DUDH é violada?
dh04|Proteção contra escravidão|A DUDH proíbe escravidão, servidão e tráfico de escravos.|A DUDH permite servidão involuntária quando estabelecida por contrato privado.|Uma análise trata da vedação de transformar pessoas em objeto de domínio de outras. Qual proteção da DUDH?
dh04|Julgamento imparcial|A DUDH reconhece direito a audiência justa e pública por tribunal independente e imparcial nos termos do art. 10.|A DUDH determina que o julgador tenha interesse pessoal no resultado do processo.|Uma pessoa reivindica apreciação de sua causa por órgão independente, sem parcialidade. Qual garantia?
dh05|Comissão Interamericana|A Comissão Interamericana recebe e examina petições nos termos do sistema interamericano.|No sistema interamericano, indivíduos apresentam diretamente qualquer caso contencioso à Corte, dispensando a Comissão.|Uma organização encaminha petição individual ao órgão interamericano competente para recebê-la. Qual órgão?
dh05|Corte Interamericana|A Corte Interamericana exerce funções contenciosa e consultiva nos termos da Convenção Americana.|A Corte Interamericana é órgão legislativo interno brasileiro.|Um estudo analisa a instituição jurisdicional interamericana que emite sentenças em casos submetidos no sistema convencional. Qual órgão?
dh05|Garantias judiciais|A Convenção Americana protege garantias judiciais, inclusive a tramitação perante juiz ou tribunal competente, independente e imparcial em prazo razoável.|A Convenção Americana autoriza julgamento por autoridade parcial sem qualquer garantia.|Uma pessoa exige julgamento perante autoridade competente e imparcial dentro de prazo razoável. Qual categoria de garantia?
dh05|Legalidade penal|A Convenção Americana protege a legalidade penal e a aplicação da pena mais leve quando prevista por lei posterior, nos termos do art. 9º.|A Convenção Americana permite criar punições retroativamente mais graves para fatos anteriores.|Uma lei posterior reduz a pena aplicável a determinada conduta. Qual princípio convencional permite benefício ao condenado?
dh14|Círculos hierárquicos|O art. 13 da Lei estadual 6.783/1974 define círculos hierárquicos como espaços de convivência entre militares da mesma categoria, com respeito mútuo.|Os círculos hierárquicos descritos no Estatuto existem exclusivamente para suprimir o respeito mútuo.|Um estudo do Estatuto da PMPE analisa os âmbitos de convivência entre militares de uma mesma categoria. Qual instituto?
dh06|Proteção integral|O ECA adota a proteção integral à criança e ao adolescente.|O ECA considera crianças e adolescentes meros objetos de tutela sem direitos.|Uma política assegura direitos de crianças e adolescentes como sujeitos de direitos. Qual doutrina orienta o Estatuto?
dh06|Prioridade absoluta|O ECA assegura prioridade à efetivação dos direitos da criança e do adolescente.|O ECA exclui crianças e adolescentes da preferência de proteção e socorro em circunstâncias previstas.|Uma política pública organiza atendimento prioritário de crianças e adolescentes nos termos do Estatuto. Qual princípio?
dh06|Conselho Tutelar|O Conselho Tutelar é órgão permanente, autônomo e não jurisdicional, com as atribuições legais de zelar pelos direitos da criança e do adolescente.|O Conselho Tutelar constitui tribunal penal com competência geral para impor penas de prisão.|Um município identifica o órgão não jurisdicional encarregado de zelar pelo cumprimento de direitos infantojuvenis. Qual?
dh07|Finalidade específica no abuso de autoridade|A Lei 13.869/2019 prevê finalidade específica nos crimes nela descritos, como prejudicar outrem, beneficiar alguém ou agir por capricho ou satisfação pessoal.|Qualquer divergência de interpretação da lei configura automaticamente abuso de autoridade, sem análise dos elementos legais.|Um estudo verifica, além da conduta, o propósito de prejudicar outrem exigido pela legislação. Qual elemento legal analisa?
dh08|Tortura|A Lei 9.455/1997 tipifica modalidades de tortura com elementos definidos e a Constituição veda esse tratamento.|Tortura é método legítimo de obtenção de confissão quando autorizado por superior.|Uma disciplina jurídica estuda a lei que criminaliza constrangimento com violência ou grave ameaça e sofrimento para fins legalmente definidos. Qual crime é abordado?
dh09|Violência psicológica|A Lei Maria da Penha reconhece a violência psicológica como forma de violência doméstica e familiar contra a mulher.|A Lei Maria da Penha reconhece apenas lesões corporais visíveis como violência.|Em contexto doméstico, a mulher sofre manipulação e humilhação que causam dano emocional. Qual forma legal de violência é central?
dh09|Violência patrimonial|Retenção ou destruição de bens e documentos pode configurar violência patrimonial nas condições da Lei Maria da Penha.|A destruição de documentos pessoais da mulher nunca integra violência prevista nessa lei.|Em contexto doméstico, um agressor retém documentos e destrói bens da mulher. Qual forma de violência a lei descreve?
dh10|Discriminação racial|A Lei 7.716/1989 define crimes resultantes de discriminação ou preconceito conforme suas hipóteses legais.|A recusa discriminatória de acesso a estabelecimento nas hipóteses legais é necessariamente lícita.|Uma pessoa sofre recusa de entrada em estabelecimento por motivo racial. Qual tema da Lei 7.716/1989 é diretamente pertinente?
dh11|Responsabilidade ambiental da pessoa jurídica|A Lei 9.605/1998 prevê responsabilização de pessoas jurídicas quando satisfeitos os requisitos de seu art. 3º.|Pessoas jurídicas são absolutamente imunes a qualquer responsabilidade prevista na Lei de Crimes Ambientais.|Uma infração ambiental resulta de decisão de representante legal no interesse da empresa. Qual instituto a lei permite examinar?
dh12|Crimes hediondos|O rol dos crimes considerados hediondos é definido em lei, não pela simples gravidade percebida pelo agente.|Qualquer conduta desagradável pode ser classificada como hedionda por decisão discricionária policial.|Um estudante consulta a Lei 8.072 para verificar se determinado tipo penal está no rol legal. Qual classificação pesquisa?
dh13|Política sobre drogas|A Lei 11.343/2006 dispõe sobre medidas de prevenção, atenção e reinserção social e normas relativas à repressão da produção e tráfico ilícitos.|A Lei 11.343/2006 trata exclusivamente de regras de estacionamento.|Um plano público articula prevenção, atenção e reinserção social com políticas sobre substâncias. Qual área legislativa estuda?
dh14|Hierarquia militar|A hierarquia integra as bases constitucionais das instituições militares estaduais.|A organização militar estadual é constitucionalmente incompatível com hierarquia.|Uma aula sobre estrutura das instituições militares estaduais examina a ordenação da autoridade em diferentes níveis. Qual base?
dh18|Vedação da prisão civil do depositário infiel|A Súmula Vinculante 25 do STF declara ilícita a prisão civil do depositário infiel, qualquer que seja a modalidade do depósito.|A Súmula Vinculante 25 autoriza prisão civil do depositário infiel em qualquer contrato de depósito.|Em um caso de depósito, discute-se a incompatibilidade da prisão civil do depositário infiel conforme orientação vinculante do STF. Qual entendimento se aplica?
dh15|Pessoa idosa|O Estatuto da Pessoa Idosa destina-se a pessoas com idade igual ou superior a 60 anos.|A proteção geral do Estatuto da Pessoa Idosa começa somente aos 80 anos.|Uma pessoa de 62 anos deseja identificar o diploma que assegura direitos em razão da idade. Qual categoria protegida?
dh16|Juventude|O Estatuto da Juventude considera jovens as pessoas de 15 a 29 anos, observada a proteção específica dos adolescentes.|O Estatuto da Juventude define como jovens exclusivamente pessoas com mais de 40 anos.|Uma política atende a faixa de 15 a 29 anos e respeita a proteção especial dos adolescentes. Qual população estatutária?
`;

/* Pedagogical difficulty, not an empirical examination statistic. */
// Use single and double changes so that the majority of the options does not always reveal the key.
function examDistractors(mask,count,level,random){
 const bits=Array.from({length:count},(_,i)=>1<<i);
 for(let i=count-1;i;i--){const j=Math.floor(random()*(i+1));[bits[i],bits[j]]=[bits[j],bits[i]]}
 const [a,b,c,d]=bits;
 const changes=level===2?[a,b,a|c,a|(d||b)]:[a,b,b|c,d?c|d:a|b];
 return changes.map(x=>mask^x);
}
const EXAM_LEVELS=['Fácil','Média','Difícil'];
function difficultyQuestion(t,level,index,statement,correct,wrong,explanation,subtopic){
 const at=(index*3+Math.floor(index/5)+EXAM_LEVELS.indexOf(level))%5;
 const options=wrong.slice();options.splice(at,0,correct);
 if(options.length!==5||new Set(options).size!==5)throw Error('Alternativas repetidas em '+t.id+' '+index+' '+level);
 const ref='sq-pmpe26-level-'+(level==='Fácil'?'':'aocp2-')+t.id.slice(0,2)+'-'+EXAM_LEVELS.indexOf(level)+'-'+String(index+1).padStart(2,'0');
 const source=CATALOG_SOURCES[EXPANSION_SOURCES[t.id]||t.id]||'';
 return {id:ref,catalogId:ref,topicId:t.id,group:t.group,number:1501+index,statement,alternatives:options.map((content,i)=>({label:keys[i],content:String(content)})),answer:keys[at],explanation,subject:t.subject,topic:t.title,subtopic,board:'Autoral — treino PMPE',year:'2026',institution:'PM PE',position:'Soldado',sourceRef:'StudyQuest • treinamento por nível • '+ref,sourceUrl:source,type:'MC',difficulty:level,difficultySource:'Estimativa pedagógica autoral',classificationLocks:['subject','topic','subtopic'],classification:{confidence:'curated',sources:{subject:'Catálogo do edital',topic:'Catálogo do edital',subtopic:'Objetivo de aprendizagem'},needsReview:false}};
}
function levelRows(raw){
 const rows=catalogRows(raw);
 if(rows.length!==30||rows.some(r=>r.length!==5||r.some(x=>!x)))throw Error('Banco por nível incompleto');
 return rows;
}
function curatedLevelQuestions(raw){
 const rows=levelRows(raw),out=[];
 rows.forEach(([topic,concept,truth,misconception,scenario],i)=>{
  const t=PMPE_TOPICS.find(t=>t.id===topic);
  const start=Math.floor(i/5)*5,near=rows.slice(start,start+5),others=near.filter(r=>r[1]!==concept);
  const factId=n=>topic.slice(0,2)+'-f'+n;
  out.push({...difficultyQuestion(t,'Fácil',i,'Em relação a '+concept.toLocaleLowerCase('pt-BR')+', assinale a alternativa correta.',truth,others.map(r=>r[3]),truth,concept),practiceFactIds:[factId(i)]});
  const second=start+(i-start+1+i%3)%5,partner=rows[second],rest=others.filter(r=>r!==partner);
  const pair=(a,b)=>a[1]+' e '+b[1];
  const medium='Considere, separadamente, os dois enunciados a seguir.\n\nI. '+scenario+'\n\nII. '+partner[4]+'\n\nAssinale a alternativa que responde, respectivamente, às questões I e II.';
  out.push({...difficultyQuestion(t,'Média',i,medium,pair(rows[i],partner),[pair(partner,rows[i]),pair(rows[i],rest[0]),pair(rest[1],partner),pair(rest[0],rest[2])],'I. '+concept+' — '+truth+'\nII. '+partner[1]+' — '+partner[2],concept),practiceFactIds:[factId(i),factId(second)]});
  // Combine the target concept with its neighborhood plus another theme of the same group.
  // Three- and four-assertion formats, varied logical patterns and distinct distractors.
  const useFour=i%3===0,indices=[i,start+(i-start+2)%5,(i+10+(i%5))%30,...(useFour?[(i+19)%30]:[])];
  const uniqueIndices=[...new Set(indices)];
  for(let step=1;uniqueIndices.length<(useFour?4:3);step++)if(!uniqueIndices.includes((i+step)%30))uniqueIndices.push((i+step)%30);
  const facts=uniqueIndices.map(n=>rows[n]),roman=['I','II','III','IV'].slice(0,facts.length);
  const full=(1<<facts.length)-1,mask=(i*5+3)&full;
  const label=m=>m===0?'Nenhuma.':m===full?'Todas.':'Apenas '+roman.filter((_,j)=>m&(1<<j)).join(', ')+'.';
  const falseMasks=examDistractors(mask,facts.length,2,()=>((i+3)*7%31)/31).map(label);
  const stem='Em uma avaliação, foram apresentadas as proposições abaixo. Julgue cada uma em sua integralidade, considerando o alcance dos termos empregados e os exemplos citados.\n'+facts.map((r,j)=>roman[j]+'. '+r[(mask&(1<<j))?2:3]).join('\n')+'\nAssinale a alternativa que reúne todas as assertivas corretas.';
  const explanation=facts.map((r,j)=>roman[j]+' — '+((mask&(1<<j))?'correta. ':'incorreta. ')+r[2]).join('\n');
  out.push({...difficultyQuestion(t,'Difícil',i,stem,label(mask),falseMasks,explanation,concept),practiceFactIds:uniqueIndices.map(factId)});

 });
 return out;
}
function logicLevelQuestions(){
 const out=[],topic=code=>PMPE_TOPICS.find(t=>t.id===code);
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 const frac=(a,b)=>{const d=gcd(a,b);return (a/d)+'/'+(b/d)};
 const choose=(n,k)=>{let a=1;for(let j=1;j<=k;j++)a=a*(n-j+1)/j;return Math.round(a)};
 function add(level,i,code,stem,correct,wrong,exp,sub){
  // Numeric distractors use nearby results; all options must be distinct.
  const good=String(correct),alts=[...new Set(wrong.map(String))].filter(x=>x!==good);
  if(typeof correct==='number')for(let d=1;alts.length<4;d++)if(!alts.includes(String(correct+d)))alts.push(String(correct+d));
  out.push(difficultyQuestion(topic(code),level,i,stem,good,alts.slice(0,4),exp,sub));
 }
 const nouns=['relatórios','pastas','fichas','registros','formulários'];
 for(let j=0;j<5;j++){
  const n=nouns[j],a=7+j,b=5+j,c=2+j,N=20+j*3,red=3+j,blue=5+j,k=6+j;
  const p=['A sala está aberta','O relatório chegou','A equipe está pronta','A inscrição foi aceita','O arquivo foi salvo'][j];
  const q=['o cadastro foi validado','a senha está correta','o prazo terminou','o acesso foi liberado','a cópia foi feita'][j];
  // 30 each level = 6 families × 5 contexts.
  add('Fácil',j,'rl01','Qual é a negação da proposição “'+p+'”?','Não é verdade que '+p.toLowerCase()+'.',['É necessariamente verdadeiro que '+p.toLowerCase()+'.','Talvez '+p.toLowerCase()+'.','A proposição não tem valor lógico.','A proposição e sua negação são sempre verdadeiras.'],'Negar uma proposição simples inverte seu valor lógico.','Negação');
  const pval=[true,true,false,false,true][j],qval=[true,false,true,false,true][j],trueCount=Number(pval)+Number(qval);
  add('Fácil',5+j,'rl01','No registro de '+n+', P é '+(pval?'verdadeira':'falsa')+' e Q é '+(qval?'verdadeira':'falsa')+'. Quantas proposições entre P, Q e (P ∧ Q) são verdadeiras?',trueCount+Number(pval&&qval),[0,1,2,3,4],'A conjunção é verdadeira somente quando ambas são verdadeiras. Contagem: '+(trueCount+Number(pval&&qval))+'.','Valores lógicos');
  add('Fácil',10+j,'rl03','Em uma caixa há '+a+' '+n+' do conjunto A e '+b+' do conjunto B, sem itens comuns. Quantos itens pertencem a A ou B?',a+b,[a,b,a*b,a-b],'Como os conjuntos são disjuntos, somam-se '+a+' e '+b+'.','União disjunta');
  add('Fácil',15+j,'rl04','Há '+a+' modelos de crachá e '+b+' cores de cordão. Escolhendo um de cada, quantos pares distintos são possíveis?',a*b,[a+b,a,b,a*b-1],'Pelo princípio multiplicativo: '+a+' × '+b+' = '+a*b+'.','Princípio multiplicativo');
  add('Fácil',20+j,'rl04','Uma caixa contém '+red+' fichas verdes e '+blue+' azuis, equiprováveis. Qual é a probabilidade de retirar uma verde?',frac(red,red+blue),[frac(blue,red+blue),frac(red,blue),frac(1,red+blue),'1/1'],'Casos favoráveis sobre total: '+red+'/'+(red+blue)+'.','Probabilidade simples');
  add('Fácil',25+j,'rl02','Todos os '+n+' do lote A foram revisados. O item '+(j+1)+' pertence ao lote A. O que necessariamente se conclui?','O item '+(j+1)+' foi revisado.',['Nenhum item do lote foi revisado.','O item não pertence ao lote A.','Todos os itens de qualquer lote foram revisados.','Somente o item indicado foi revisado.'],'A propriedade de todos os elementos de A vale para cada elemento específico de A.','Dedução');
  add('Média',j,'rl01','Um relatório consignou, simultaneamente, duas condições. Sem acrescentar informações à análise, assinale a alternativa que contradiz exatamente a declaração “'+p+' e '+q+'”.','Não é verdade que '+p.toLowerCase()+' ou não é verdade que '+q+'.',['Não é verdade que '+p.toLowerCase()+' e não é verdade que '+q+'.',p+' ou '+q+'.',p+' e '+q+'.','Se '+p.toLowerCase()+', então '+q+'.'],'Pela lei de De Morgan, ¬(P ∧ Q) equivale a ¬P ∨ ¬Q.','De Morgan');
  add('Média',5+j,'rl02','No procedimento em análise, admite-se como verdadeira a seguinte regra: se '+p.toLowerCase()+', então '+q+'. Verificou-se que não é verdade que '+q+'. Qual conclusão é válida?','Não é verdade que '+p.toLowerCase()+'.',[p+'.','É verdade que '+q+'.','Nada pode ser concluído sobre a primeira proposição.','As duas proposições são necessariamente verdadeiras.'],'De P → Q e ¬Q segue ¬P, por modus tollens.','Modus tollens');
  add('Média',10+j,'rl03','Um sistema mantém '+N+' registros. A consulta pelo filtro A retorna '+a+' ocorrências e a consulta pelo filtro B retorna '+b+'. Se '+c+' registros satisfazem simultaneamente os dois filtros, quantos registros deixam de aparecer em ambas as consultas, ou seja, não atendem a nenhum dos critérios?',N-a-b+c,[N-a-b,a+b-c,N-c,N-a+b],'A união tem '+a+' + '+b+' − '+c+' = '+(a+b-c)+' elementos; subtraia do total.','Inclusão-exclusão');
  add('Média',15+j,'rl04','Uma escala dispõe de '+(k+2)+' integrantes, dos quais dois estão impedidos de participar da diligência. Entre os demais, quantas duplas distintas podem ser constituídas, sem atribuição de funções específicas?',choose(k,2),[k*(k-1),k*2,k+2,choose(k,2)+1],'Excluídos os dois impedidos, restam '+k+' integrantes. Cada dupla ordenada é contada duas vezes: C('+k+',2) = '+k+' × '+(k-1)+' / 2.','Combinações');
  add('Média',20+j,'rl04','Para definir a escala, cada um dos '+(red+blue)+' servidores depositou uma ficha idêntica em uma urna, exceto pela cor. Há '+blue+' fichas azuis e as demais são verdes. Se duas fichas forem sorteadas ao acaso, sem reposição, qual a probabilidade de ambas serem verdes?',frac(red*(red-1),(red+blue)*(red+blue-1)),[frac(red,red+blue),frac(red*red,(red+blue)**2),frac(blue*(blue-1),(red+blue)*(red+blue-1)),frac(1,red+blue)],'Multiplique '+red+'/'+(red+blue)+' por '+(red-1)+'/'+(red+blue-1)+'.','Probabilidade sem reposição');
  add('Média',25+j,'rl02','No processamento de '+n+', o envio pressupõe conferência prévia. A preparação antecede a conferência, e o arquivamento somente é autorizado depois do envio. Considerando uma etapa por vez, qual sequência atende às exigências?','Preparar '+n+' → conferência → envio → arquivamento',['Envio → preparar '+n+' → conferência → arquivamento','Conferência → preparar '+n+' → envio → arquivamento','Arquivamento → envio → conferência → preparar '+n,'Preparar '+n+' → arquivamento → conferência → envio'],'A relação de precedência é transitiva; a única sequência listada que respeita todas as restrições começa pela preparação e termina no arquivamento.','Ordenação lógica');
  const tables=[
   ['(P → Q) ∧ (Q → P)',2,'Verdadeira quando P e Q têm o mesmo valor.'],
   ['(P ∧ Q) ∨ (¬P ∧ ¬Q)',2,'Verdadeira nas linhas VV e FF.'],
   ['(P → Q) ∧ (P ∨ Q)',2,'Verdadeira nas linhas VV e FV.'],
   ['(P ∨ Q) ∧ ¬(P ∧ Q)',2,'A disjunção exclusiva é verdadeira nas linhas VF e FV.'],
   ['(P → Q) ∨ (Q → P)',4,'Pelo menos uma das duas implicações é verdadeira em cada valoração.']
  ];
  const [formula,valid,proof]=tables[j];
  add('Difícil',j,'rl01','Um sistema admite qualquer combinação de valores lógicos para duas proposições independentes, a saber, P: “'+p+'” e Q: “'+q+'”. A fórmula '+formula+' é verdadeira para quantas das quatro valorações possíveis?',valid,[0,1,2,3,4],proof,'Tabela-verdade composta');
  add('Difícil',5+j,'rl02','Em uma auditoria, constatou-se que todo item revisado recebeu numeração e que nenhum dos itens numerados deixou de ser registrado. Não há outras informações disponíveis. O lote '+n+' contém um item revisado. Avalie as conclusões: I. Esse item foi numerado. II. Esse item tem registro. III. Todo item com registro foi revisado. Quais são necessárias?','Apenas I e II.',['Apenas II e III.','Apenas I e III.','Apenas III.','I, II e III.'],'A inclusão revisados ⊆ numerados ⊆ registrados garante I e II, mas não a recíproca III.','Encadeamento de premissas');
  const X=12+j,Y=11+j,Z=10+j,AB=4+j,AC=3+j,BC=2+j,ABC=1+j,un=X+Y+Z-AB-AC-BC+ABC;
  add('Difícil',10+j,'rl03','Na consolidação de três cadastros de '+n+', pretende-se eliminar as duplicidades sem excluir nenhum item distinto. Os cadastros têm '+X+', '+Y+' e '+Z+' elementos. As interseções dois a dois têm '+AB+', '+AC+' e '+BC+' elementos, incluindo os '+ABC+' comuns aos três. Quantos pertencem a pelo menos um conjunto?',un,[X+Y+Z,X+Y+Z-AB-AC-BC,un+ABC,un-1],'Inclusão-exclusão: '+X+' + '+Y+' + '+Z+' − '+AB+' − '+AC+' − '+BC+' + '+ABC+' = '+un+'.','Três conjuntos');
  add('Difícil',15+j,'rl04','Para constituir uma comissão, estão disponíveis '+(k+1)+' pessoas. Uma delas declarou-se impedida. Entre as demais, serão designados um coordenador e dois auxiliares com atribuições idênticas, vedada a acumulação. Quantas composições distintas são possíveis?',k*choose(k-1,2),[choose(k,3),k*(k-1)*(k-2),choose(k,2),k*choose(k,2)],'Exclua quem declarou impedimento. Escolha o coordenador em '+k+' modos; os auxiliares em C('+ (k-1)+',2) = '+choose(k-1,2)+' modos.','Combinação com função distinta');
  add('Difícil',20+j,'rl04','Uma urna contém '+red+' fichas verdes e '+blue+' azuis. Após o sorteio aleatório de duas fichas sem reposição, o fiscal informa apenas que a dupla sorteada não é composta exclusivamente de fichas azuis. Diante dessa informação, qual a probabilidade de ambas serem verdes?',frac(choose(red,2),choose(red+blue,2)-choose(blue,2)),[frac(choose(red,2),choose(red+blue,2)),frac(red,red+blue),frac(1,red+blue),frac(red-1,red+blue-1)],'No universo condicionado, exclua as duplas exclusivamente azuis. Há '+choose(red,2)+' duplas verdes entre '+(choose(red+blue,2)-choose(blue,2))+' duplas com ao menos uma verde.','Probabilidade condicional');
  const v=3+j;
  add('Difícil',25+j,'rl03','Para distribuir as vagas de capacitação complementar, foram consultadas '+(5*v+5)+' pessoas. '+(3*v+3)+' fizeram A e '+(2*v+2)+' fizeram B; '+v+' não fizeram nenhum. Se a inscrição complementar for restrita a quem concluiu um único curso, quantas pessoas poderão inscrever-se?',3*v+5,[v,4*v+5,5*v+5,2*v+3],'A união é '+(4*v+5)+'. A interseção é '+v+'; a diferença simétrica tem '+(4*v+5)+' − '+v+' = '+(3*v+5)+'.','Diferença simétrica');
 }
 return out;
}
function difficultyCatalogBuild(){
 const all=[...curatedLevelQuestions(LEVEL_PT),...curatedLevelQuestions(LEVEL_HI),...logicLevelQuestions(),...curatedLevelQuestions(LEVEL_IN),...curatedLevelQuestions(LEVEL_DC),...curatedLevelQuestions(LEVEL_DH)];
 if(all.length!==540||new Set(all.map(q=>q.id)).size!==540)throw Error('Banco por nível inválido: '+all.length);
 return all.map((q,i)=>({...q,number:1501+i}));
}

/* Original study rule cards. Each row: provision | concept | rule | misconception | case.
   Rules paraphrase the linked legal text; scenarios and distractors are authored.
   The syllabus is for Soldado PMPE; difficulty is pedagogical, not measured by AOCP. */
const PMPE_LEGAL_RULES=[
['cf','Constituição Federal de 1988','dc02','cf',`
Art. 1º, I|Soberania|A soberania é fundamento da República Federativa do Brasil.|A soberania pertence exclusivamente aos municípios.|Um candidato confunde a autonomia municipal com a soberania nacional.
Art. 1º, III|Dignidade humana|A dignidade da pessoa humana integra os fundamentos da República.|A dignidade humana é apenas uma diretriz facultativa.|Um gestor afirma que a dignidade não orienta o Estado.
Art. 2º|Separação dos Poderes|Legislativo, Executivo e Judiciário são independentes e harmônicos.|O Judiciário está subordinado hierarquicamente ao Executivo.|Um governador pretende dar ordens a um tribunal sobre como julgar.
Art. 3º, III|Objetivos fundamentais|Erradicar a pobreza e reduzir desigualdades sociais e regionais são objetivos da República.|A manutenção das desigualdades regionais é objetivo constitucional.|Uma política pública busca diminuir desigualdades entre regiões.
Art. 4º, II|Relações internacionais|A prevalência dos direitos humanos orienta as relações internacionais brasileiras.|A prevalência dos direitos humanos só vale em relações internas.|Uma autoridade avalia a dimensão dos direitos humanos em um tratado.
Art. 5º, II|Legalidade individual|Ninguém pode ser obrigado a agir ou deixar de agir sem fundamento legal.|Uma exigência de particular sempre gera obrigação jurídica independentemente de lei.|Um cidadão questiona uma obrigação sem base legal.
Art. 5º, IV e V|Manifestação do pensamento|A manifestação do pensamento é livre, vedado o anonimato, e há direito de resposta proporcional.|O anonimato é garantia irrestrita da manifestação do pensamento.|Uma pessoa ofendida procura o direito de resposta.
Art. 5º, VI|Liberdade de crença|A liberdade de consciência e crença inclui proteção ao exercício de cultos.|A Constituição protege apenas a religião majoritária.|Um grupo minoritário reivindica proteção de seu local de culto.
Art. 5º, XI|Inviolabilidade domiciliar|Sem consentimento, a entrada no domicílio cabe em flagrante delito, desastre, socorro ou, de dia, por determinação judicial.|Uma ordem judicial comum autoriza ingresso domiciliar a qualquer hora, sem consentimento ou outra exceção.|Uma diligência à noite dispõe apenas de mandado judicial comum e não tem outra exceção.
Art. 5º, XVI|Reunião pacífica|Reuniões pacíficas sem armas em locais abertos ao público exigem aviso prévio, não autorização, e não podem frustrar outra reunião antes convocada.|Toda reunião em local público depende de licença prévia.|Um grupo comunica uma reunião pacífica em praça livre.
Art. 5º, XVII a XIX|Liberdade associativa|Associação lícita é livre, vedada a paramilitar; dissolução compulsória exige decisão judicial transitada em julgado.|A administração pode dissolver definitivamente uma associação lícita por ordem própria.|Um órgão pretende extinguir uma associação sem decisão judicial.
Art. 5º, XXXIX|Legalidade penal|Crime e pena dependem de lei anterior que os defina e comine.|Um regulamento posterior pode criar crime retroativo.|Um agente tenta punir criminalmente fato anterior à lei incriminadora.
Art. 5º, XL|Retroatividade benéfica|A lei penal retroage quando beneficia o réu.|A lei penal mais grave deve retroagir obrigatoriamente.|Surge uma lei penal posterior mais favorável ao acusado.
Art. 5º, LIV e LV|Garantias processuais|Devido processo, contraditório e ampla defesa alcançam os litigantes em processo judicial ou administrativo e os acusados em geral.|No processo administrativo litigioso nunca há direito de defesa.|Um servidor é acusado em processo administrativo disciplinar.
Art. 5º, LVII|Presunção de inocência|A culpa não se presume antes do trânsito em julgado da condenação penal.|A simples investigação torna alguém definitivamente culpado.|Um investigado ainda não tem condenação definitiva.
Art. 5º, LXVIII|Habeas corpus|O habeas corpus protege a liberdade de locomoção contra ilegalidade ou abuso de poder.|O habeas corpus é destinado somente à retificação de dados pessoais.|Uma pessoa sofre ameaça ilegal à liberdade de ir e vir.
Art. 5º, LXXII|Habeas data|O habeas data permite conhecer ou retificar dados do impetrante em registros governamentais ou públicos.|O habeas data serve para obter qualquer informação sigilosa de terceiros.|Uma pessoa deseja corrigir seus próprios dados em cadastro público.
Art. 6º|Direitos sociais|Educação, saúde, alimentação e moradia são direitos sociais constitucionais.|A moradia não consta entre os direitos sociais.|Uma proposta de política social trata do acesso à moradia.
Art. 14, § 1º|Voto facultativo|O voto é facultativo aos analfabetos, maiores de 70 anos e jovens de 16 a menos de 18 anos.|O voto é obrigatório para todo eleitor de 16 anos.|Um jovem de 17 anos avalia se é obrigado a votar.
Art. 18|Organização federativa|União, estados, Distrito Federal e municípios são autônomos nos termos constitucionais.|Os municípios não integram a organização político-administrativa brasileira.|Um município exerce competência local.
Art. 37, caput|Princípios administrativos|A administração pública direta e indireta deve observar legalidade, impessoalidade, moralidade, publicidade e eficiência.|A administração indireta está dispensada da impessoalidade.|Uma autarquia avalia os princípios que deve respeitar.
Art. 37, II|Investidura em cargo público|Como regra, a investidura em cargo ou emprego público exige concurso, ressalvados cargos em comissão previstos em lei.|Todo cargo efetivo pode ser preenchido por livre indicação.|Um órgão pretende preencher cargo efetivo sem concurso.
Art. 44|Congresso Nacional|O Legislativo federal é exercido pelo Congresso, formado pela Câmara dos Deputados e pelo Senado Federal.|O Congresso Nacional é formado apenas pelo Senado.|Uma aula explica o bicameralismo federal.
Art. 136|Estado de defesa|O presidente pode decretar estado de defesa após ouvir os conselhos previstos constitucionalmente, nos limites e hipóteses da Constituição.|Qualquer prefeito pode decretar estado de defesa nacional.|Uma grave situação de instabilidade leva ao exame de medidas constitucionais excepcionais.
Art. 144, § 5º|Polícia Militar|Às polícias militares cabem a polícia ostensiva e a preservação da ordem pública.|A Constituição reserva às polícias militares a polícia judiciária comum como atribuição central.|Um aluno identifica a missão constitucional da PM.
`],
['dudh','Declaração Universal dos Direitos Humanos','dh04','un',`
Art. 1º|Igualdade em dignidade|Todos os seres humanos nascem livres e iguais em dignidade e direitos.|A dignidade depende da posição social.|Uma instituição diferencia a dignidade conforme renda.
Art. 2º|Não discriminação|Os direitos da Declaração pertencem a todos sem distinções discriminatórias.|A nacionalidade permite negar todos os direitos da Declaração.|Uma pessoa estrangeira reivindica igualdade.
Art. 3º|Vida e segurança|Toda pessoa tem direito à vida, à liberdade e à segurança pessoal.|A segurança pessoal é privilégio de autoridades.|Uma pessoa reivindica proteção de sua integridade.
Art. 4º|Proibição da escravidão|Escravidão, servidão e tráfico de escravos são proibidos.|A servidão pode ser autorizada por costume local.|Um empregador afirma poder submeter trabalhador à servidão.
Art. 5º|Proibição da tortura|Tortura e tratamentos cruéis, desumanos ou degradantes são proibidos.|Tratamento degradante é permitido se houver discriminação legal.|Uma vítima denuncia tratamento desumano.
Art. 6º|Personalidade jurídica|Toda pessoa tem direito ao reconhecimento como pessoa perante a lei.|A personalidade jurídica depende de patrimônio elevado.|Um indivíduo sem recursos exige reconhecimento perante a lei.
Art. 7º|Proteção igual da lei|Todos têm direito à igualdade e à proteção legal sem discriminação.|A proteção legal pode ser negada por origem étnica.|Uma pessoa busca tutela legal contra discriminação.
Art. 8º|Recurso efetivo|Cabe recurso efetivo aos tribunais nacionais competentes contra violações de direitos fundamentais reconhecidos.|A Declaração afasta recursos contra violações de direitos.|Uma vítima pretende exigir tutela judicial.
Art. 9º|Prisão arbitrária|Ninguém deve ser submetido a prisão, detenção ou exílio arbitrários.|A autoridade pode prender arbitrariamente sem restrições.|Uma detenção arbitrária é questionada.
Art. 10|Tribunal imparcial|Toda pessoa tem direito a audiência justa e pública perante tribunal independente e imparcial.|A imparcialidade judicial é dispensável em acusações penais.|Um acusado questiona a falta de imparcialidade.
Art. 11, 1|Inocência presumida|O acusado é presumido inocente até prova legal de culpa em julgamento com garantias de defesa.|Uma acusação basta para presumir culpa.|Uma pessoa é acusada antes de qualquer prova de culpa.
Art. 11, 2|Irretroatividade penal|Não se deve condenar por ato que não era delito quando praticado nem impor pena então inaplicável mais severa.|Uma pena posterior mais grave pode sempre atingir fato passado.|Uma sanção mais severa surge após o fato.
Art. 12|Vida privada|A vida privada, família, domicílio, correspondência, honra e reputação são protegidos contra ingerências ou ataques arbitrários.|A correspondência privada não é protegida pela Declaração.|Uma pessoa reclama de ingerência arbitrária em sua correspondência.
Art. 13|Circulação|Toda pessoa pode circular e residir dentro de um Estado, deixar qualquer país e regressar ao próprio.|É proibido a todos regressar ao país de origem.|Um viajante deseja retornar ao próprio país.
Art. 14|Asilo|A vítima de perseguição pode buscar asilo, observadas as exceções expressas para crimes comuns e atos contrários aos princípios da ONU.|A Declaração assegura asilo incondicional por qualquer crime comum.|Um perseguido busca proteção em outro país.
Art. 15|Nacionalidade|Toda pessoa tem direito a nacionalidade e não pode ser privada dela arbitrariamente.|Uma nacionalidade pode ser retirada arbitrariamente.|Um indivíduo sofre privação arbitrária da nacionalidade.
Art. 16|Casamento livre|O casamento exige consentimento livre e pleno dos futuros cônjuges.|A vontade dos familiares substitui o consentimento dos noivos.|Familiares tentam impor um casamento.
Art. 17|Propriedade|Toda pessoa pode possuir bens individualmente ou em associação e não sofrer privação arbitrária.|A propriedade coletiva não recebe proteção.|Um grupo possui um bem em conjunto.
Art. 18|Consciência e religião|A liberdade religiosa inclui mudar de crença e manifestá-la em público ou em privado.|A Declaração proíbe mudar de religião.|Uma pessoa decide mudar de crença.
Art. 19|Liberdade de opinião|As liberdades de opinião e expressão incluem buscar, receber e transmitir informações.|Buscar informações é excluído da liberdade de expressão.|Uma pessoa busca informações para formar opinião.
Art. 20|Associação pacífica|A reunião e associação pacíficas são livres e ninguém pode ser obrigado a integrar associação.|A filiação associativa compulsória é direito da associação.|Um empregador impõe filiação a uma associação.
Art. 21|Participação política|Toda pessoa pode participar do governo de seu país diretamente ou por representantes livremente escolhidos.|A participação política depende de linhagem familiar.|Uma comunidade discute representação política.
Art. 23|Direito ao trabalho|Há direito ao trabalho, à livre escolha de emprego, a condições justas e à proteção contra desemprego.|A livre escolha do trabalho é negada pela Declaração.|Uma trabalhadora reivindica escolha profissional.
Art. 26|Educação|A educação elementar deve ser gratuita e obrigatória.|A educação elementar deve ser exclusivamente paga.|Uma família demanda acesso à instrução elementar.
Art. 27|Vida cultural|Toda pessoa pode participar da cultura e beneficiar-se do progresso científico.|A vida cultural é reservada a artistas profissionais.|Uma associação comunitária promove acesso à cultura.
`],
['cadh','Convenção Americana sobre Direitos Humanos (Decreto 678/1992)','dh05','pact',`
Art. 1.1|Respeito e garantia|Os Estados-partes devem respeitar e garantir os direitos convencionais sem discriminação.|O Estado só deve respeitar direitos de nacionais.|Uma pessoa sob jurisdição estatal pede proteção sem distinção.
Art. 2|Medidas internas|Os Estados devem adotar medidas internas necessárias para efetivar direitos ainda não garantidos.|O tratado proíbe medidas legislativas internas de efetivação.|Uma lacuna legislativa impede a garantia de um direito.
Art. 3|Personalidade jurídica|Toda pessoa tem direito ao reconhecimento da personalidade jurídica.|A existência de renda é condição para personalidade jurídica.|Um indivíduo sem patrimônio invoca reconhecimento jurídico.
Art. 4.1|Proteção da vida|O direito à vida deve ser protegido por lei, sem privação arbitrária.|A Convenção admite livre privação arbitrária da vida.|Uma vítima reclama de ameaça arbitrária à vida.
Art. 5.1–2|Integridade pessoal|A integridade física, psíquica e moral deve ser respeitada; são proibidos tortura e tratamentos cruéis.|A integridade psíquica está fora da proteção convencional.|Uma pessoa reclama de tratamento degradante.
Art. 5.3|Pessoalidade das penas|A pena não deve ultrapassar a pessoa do condenado.|A família deve receber automaticamente a pena do condenado.|Uma autoridade pretende punir familiares pelo crime alheio.
Art. 5.6|Finalidade das penas privativas|As penas privativas de liberdade devem ter como finalidade essencial a reforma e readaptação social.|A readaptação social é incompatível com a pena privativa de liberdade.|Um programa penitenciário visa reinserção social.
Art. 6.1|Servidão|A escravidão e a servidão são proibidas.|A servidão é permitida quando prevista em contrato privado.|Um contrato pretende impor servidão.
Art. 7.2–3|Liberdade pessoal|A privação de liberdade exige condições legais preestabelecidas e não pode ser arbitrária.|A detenção arbitrária é permitida se determinada por autoridade.|Uma detenção carece de base jurídica.
Art. 7.4|Informação da prisão|A pessoa detida deve ser informada das razões da detenção e notificada sem demora da acusação.|A informação sobre os motivos da prisão é facultativa.|Uma pessoa detida pede a razão da prisão.
Art. 7.5|Controle judicial|O preso deve ser levado sem demora a juiz ou autoridade habilitada a exercer funções judiciais.|O controle judicial pode ser recusado indefinidamente ao preso.|Uma pessoa permanece detida sem controle judicial.
Art. 7.6|Impugnação da prisão|A pessoa privada de liberdade tem direito a recurso perante juiz ou tribunal competente para examinar a legalidade.|O detido não pode questionar judicialmente a legalidade da prisão.|Uma pessoa busca controle judicial de sua detenção.
Art. 7.7|Dívida e prisão|É vedada a detenção por dívida, ressalvada ordem judicial por inadimplemento de obrigação alimentar.|Qualquer dívida contratual autoriza prisão civil.|Um credor pretende prisão por dívida comercial comum.
Art. 8.1|Garantias judiciais|Cabe audiência com garantias e em prazo razoável por juiz competente, independente e imparcial.|O prazo razoável não se aplica às garantias judiciais.|Um processo se prolonga sem justificativa.
Art. 8.2|Presunção de inocência|O acusado tem direito à presunção de inocência enquanto não se comprovar legalmente sua culpa.|A denúncia equivale à prova definitiva da culpa.|Uma acusação ainda será julgada.
Art. 8.2, h|Recurso da sentença|O acusado tem direito de recorrer da sentença a juiz ou tribunal superior.|A Convenção exclui o direito de recorrer da sentença penal.|Um condenado deseja impugnar a sentença.
Art. 9|Lei penal no tempo|Se lei posterior prevê pena mais leve, o acusado dela se beneficia.|A pena posterior mais leve jamais beneficia fatos anteriores.|Uma lei reduz a pena de fato passado.
Art. 10|Indenização por erro|A Convenção prevê indenização na forma legal por condenação transitada em julgado decorrente de erro judiciário.|O erro judiciário nunca pode gerar indenização.|Uma pessoa demonstra erro em condenação definitiva.
Art. 11|Honra e dignidade|A honra, a dignidade e a vida privada são protegidas contra ingerências arbitrárias ou abusivas.|A vida privada está totalmente fora da proteção convencional.|Uma pessoa sofre ingerência abusiva na vida familiar.
Art. 12|Liberdade de consciência|A pessoa pode conservar, mudar e professar sua religião ou crença.|É proibido mudar de crença.|Um cidadão pretende escolher outra religião.
Art. 13|Expressão|A liberdade de expressão inclui buscar, receber e difundir informações, sujeita às responsabilidades e hipóteses convencionais.|O tratado protege apenas a recepção passiva de informação.|Um jornalista busca informações.
Art. 15|Reunião|O direito de reunião pacífica e sem armas é reconhecido, sujeito às restrições legais convencionais.|Toda reunião pacífica é proibida pela Convenção.|Uma manifestação pacífica reivindica proteção.
Art. 17.3|Consentimento matrimonial|O casamento exige consentimento livre e pleno das partes.|A família pode substituir livremente o consentimento dos nubentes.|Uma pessoa é pressionada a contrair matrimônio.
Art. 24|Igualdade perante a lei|Todas as pessoas têm direito a igual proteção da lei sem discriminação.|A igualdade perante a lei restringe-se aos funcionários públicos.|Um cidadão pede tratamento legal igual.
Art. 25|Proteção judicial|Cabe recurso simples e rápido ou outro recurso efetivo contra atos violadores de direitos fundamentais.|Atos de agentes públicos estão excluídos da proteção judicial.|Uma vítima reclama de violação por autoridade pública.
`],
['eca','Estatuto da Criança e do Adolescente — Lei 8.069/1990','dh06','dh06',`
Art. 2º|Conceito de criança|Criança é a pessoa com menos de 12 anos; adolescente tem 12 a menos de 18 anos.|Uma pessoa de 11 anos já é adolescente para o ECA.|Uma escola classifica um aluno de 11 anos.
Art. 3º|Proteção integral|Crianças e adolescentes gozam dos direitos fundamentais com proteção integral.|A proteção integral vale somente para crianças.|Um adolescente reivindica direitos fundamentais.
Art. 4º|Prioridade absoluta|Família, comunidade, sociedade e poder público devem assegurar direitos com absoluta prioridade.|A responsabilidade é exclusivamente da família.|Um gestor organiza atendimento prioritário.
Art. 5º|Proteção contra violência|Nenhuma criança ou adolescente será objeto de negligência, discriminação, exploração, violência, crueldade ou opressão.|A exploração é admitida dentro da família.|Um serviço identifica negligência doméstica.
Art. 7º|Vida e saúde|Políticas públicas devem permitir nascimento e desenvolvimento sadio e harmonioso em condições dignas.|O direito à saúde começa somente após os doze anos.|Uma gestante busca assistência para desenvolvimento saudável.
Art. 10, I|Registros hospitalares|Estabelecimentos de saúde que atendem gestantes devem manter prontuários individuais por 18 anos.|Prontuários de atendimento à gestante podem ser destruídos após um ano.|Um hospital define prazo de guarda de registros.
Art. 12|Acompanhante na internação|Estabelecimentos de saúde devem proporcionar permanência integral de um dos pais ou responsável na internação de criança ou adolescente.|A internação sempre exclui a permanência do responsável.|Uma criança internada precisa de seu responsável.
Art. 13|Comunicação de maus-tratos|Suspeita ou confirmação de castigo físico, tratamento cruel ou degradante e maus-tratos deve ser comunicada ao Conselho Tutelar, sem prejuízo de outras providências.|A comunicação só é cabível após condenação penal definitiva.|Uma equipe identifica suspeita de maus-tratos.
Art. 15|Liberdade e respeito|Crianças e adolescentes têm direito à liberdade, respeito e dignidade como pessoas em desenvolvimento.|A condição de desenvolvimento elimina a dignidade jurídica.|Uma criança demanda tratamento digno.
Art. 17|Direito ao respeito|O respeito envolve inviolabilidade da integridade física, psíquica e moral, incluindo imagem e identidade.|A imagem do adolescente não integra o direito ao respeito.|Uma exposição indevida afeta a imagem de adolescente.
Art. 18-A|Educação sem castigo|Crianças e adolescentes têm direito a cuidado e educação sem castigo físico ou tratamento cruel ou degradante.|O castigo físico é meio educativo livremente permitido.|Um responsável invoca castigo físico como método de disciplina.
Art. 19|Convivência familiar|É direito ser criado e educado no seio da família e excepcionalmente em família substituta.|A institucionalização é a regra para toda criança.|Um caso demanda preservação da convivência familiar.
Art. 23|Carência material|A falta de recursos materiais, por si só, não justifica perda ou suspensão do poder familiar.|A pobreza isoladamente exige perda do poder familiar.|Uma família enfrenta carência econômica sem outra causa.
Art. 28|Família substituta|A colocação em família substituta ocorre mediante guarda, tutela ou adoção.|A colocação em família substituta ocorre exclusivamente por adoção.|Uma equipe analisa as modalidades de colocação.
Art. 39, § 1º|Adoção excepcional|A adoção é medida excepcional e irrevogável, após esgotados os recursos de manutenção na família natural ou extensa.|A adoção é livremente revogável pelos adotantes.|Adotantes perguntam se podem desfazer unilateralmente a adoção.
Art. 42|Idade do adotante|Podem adotar maiores de 18 anos, independentemente do estado civil, respeitados os demais requisitos legais.|Somente pessoas casadas podem adotar.|Uma pessoa solteira adulta pretende adotar.
Art. 53|Direitos escolares|O estudante tem direito a ser respeitado por educadores e contestar critérios avaliativos em instâncias escolares superiores.|O estudante não pode contestar critérios avaliativos.|Uma aluna questiona avaliação escolar.
Art. 56|Comunicação escolar|Dirigentes de ensino fundamental devem comunicar ao Conselho Tutelar maus-tratos e reiteração de faltas injustificadas ou evasão, após esgotados recursos escolares quanto às faltas.|A escola deve ocultar casos de maus-tratos do Conselho Tutelar.|Uma escola descobre maus-tratos de aluno.
Art. 60 e CF, art. 7º, XXXIII|Trabalho protegido|A Constituição proíbe trabalho antes dos 16 anos, salvo aprendizagem a partir dos 14.|A aprendizagem regular pode começar aos 12 anos.|Um jovem de 13 anos procura vaga de aprendiz.
Art. 70|Prevenção|É dever de todos prevenir ameaças ou violações dos direitos de crianças e adolescentes.|A prevenção compete apenas à polícia.|Uma comunidade planeja prevenir violações.
Art. 103|Ato infracional|Ato infracional é conduta descrita como crime ou contravenção penal.|Qualquer indisciplina escolar é ato infracional.|Um estudante diferencia indisciplina de conduta tipificada.
Art. 104|Inimputabilidade|Menores de 18 anos são penalmente inimputáveis, sujeitos às medidas do ECA, considerando a idade na data do fato.|A maioridade posterior altera automaticamente a idade relevante na data do fato.|Uma pessoa completa 18 anos após o fato.
Art. 105|Ato praticado por criança|Ao ato infracional de criança correspondem medidas protetivas previstas no art. 101.|A criança recebe necessariamente internação socioeducativa.|Uma criança de 10 anos pratica ato infracional.
Art. 121|Internação socioeducativa|A internação deve observar brevidade, excepcionalidade e respeito à condição de pessoa em desenvolvimento.|A internação é a resposta obrigatória a todo ato infracional.|Uma autoridade avalia a excepcionalidade da internação.
Art. 131|Conselho Tutelar|O Conselho Tutelar é permanente, autônomo e não jurisdicional.|O Conselho Tutelar é órgão do Poder Judiciário que profere sentenças.|Um município define a natureza do Conselho Tutelar.
`],
['abuso','Lei de Abuso de Autoridade — Lei 13.869/2019','dh07','dh07',`
Art. 1º|Âmbito do abuso|A lei define crimes de abuso cometidos por agente público, servidor ou não, no exercício da função ou a pretexto dela.|A lei só alcança servidores efetivos.|Um agente temporário atua a pretexto de sua função pública.
Art. 1º, § 1º|Finalidade específica|Os crimes exigem finalidade de prejudicar alguém, beneficiar a si ou terceiro, ou mero capricho ou satisfação pessoal.|O simples erro funcional caracteriza automaticamente crime de abuso.|Uma apuração examina a finalidade específica da conduta.
Art. 1º, § 2º|Divergência jurídica|Divergência na interpretação da lei ou na avaliação de fatos e provas não configura abuso por si só.|Toda divergência interpretativa constitui crime de abuso.|Dois agentes divergem sobre a interpretação de dispositivo legal.
Art. 2º|Sujeito ativo|Pode ser sujeito ativo qualquer agente público dos Poderes e entes federativos, inclusive sem vínculo permanente.|A lei exclui agentes municipais.|Um agente municipal é investigado sob a lei.
Art. 2º, parágrafo único|Vínculo transitório|Quem exerce mandato, cargo, emprego ou função pública transitoriamente ou sem remuneração pode ser agente público para a lei.|Sem remuneração nunca há agente público para a lei.|Uma pessoa exerce função pública não remunerada.
Art. 3º|Ação penal|Os crimes de abuso são de ação penal pública incondicionada.|Todos exigem representação da vítima.|Uma vítima pergunta sobre a necessidade de representação.
Art. 3º, § 1º|Ação subsidiária|Admite-se ação privada subsidiária se a ação pública não for ajuizada no prazo legal.|A ação privada subsidiária é sempre vedada.|O prazo legal da ação pública transcorre sem ajuizamento.
Art. 3º, § 2º|Prazo da subsidiária|A ação privada subsidiária deve ser exercida em seis meses a contar do esgotamento do prazo da denúncia.|O prazo da ação subsidiária é de cinco anos.|Um ofendido calcula o prazo para queixa subsidiária.
Art. 4º, I|Indenização|A condenação torna certa a obrigação de indenizar o dano causado pelo crime.|A condenação exclui qualquer obrigação de indenizar.|Uma vítima busca reparação do dano após condenação.
Art. 4º, II e III|Efeitos funcionais|Inabilitação pelo período legal e perda do cargo não são automáticas e exigem reincidência em crime de abuso e declaração motivada.|A perda do cargo ocorre automaticamente na primeira condenação.|Uma sentença examina efeitos funcionais da condenação.
Art. 5º|Penas substitutivas|Entre penas restritivas substitutivas previstas estão prestação de serviços e suspensão do exercício da função, observados os requisitos.|A lei não admite nenhuma pena restritiva de direitos.|Uma sentença examina substituição da pena.
Art. 6º|Sanções independentes|Penas da lei são aplicadas independentemente das sanções civis ou administrativas cabíveis.|A sanção penal impede toda responsabilização administrativa.|Um agente responde a apurações em esferas distintas.
Art. 7º|Independência das esferas|Responsabilidades civil e administrativa são independentes da criminal, ressalvada a coisa julgada sobre existência ou autoria reconhecida no juízo criminal.|É sempre possível rediscutir autoria já decidida definitivamente na esfera criminal.|Uma decisão criminal definitiva reconhece inexistência de autoria.
Art. 9º|Privação manifestamente ilegal|Decretar privação da liberdade em manifesta desconformidade com hipóteses legais é conduta tipificada, presente o requisito subjetivo da lei.|Privação manifestamente ilegal nunca é alcançada pela lei.|Uma ordem de prisão manifestamente fora das hipóteses legais é examinada.
Art. 10|Condução coercitiva|A condução coercitiva de testemunha ou investigado manifestamente descabida ou sem prévia intimação pode configurar abuso nas condições legais.|A lei autoriza toda condução coercitiva sem intimação.|Uma autoridade determina condução coercitiva sem prévia intimação.
Art. 12|Comunicação de prisão|Deixar injustificadamente de comunicar flagrante à autoridade judiciária no prazo legal é conduta tipificada.|A comunicação judicial do flagrante é livre de prazo.|Uma prisão não foi comunicada ao juízo sem justificativa.
Art. 13|Constrangimento do preso|Constranger preso mediante violência, ameaça ou redução da resistência a exibir-se à curiosidade pública é hipótese de abuso.|Constranger preso para exposição pública é sempre permitido.|Um preso é forçado a se exibir à curiosidade pública.
Art. 15|Sigilo profissional|É tipificado constranger a depor, sob ameaça de prisão, pessoa que deva guardar segredo por função, ministério, ofício ou profissão.|O dever profissional de segredo jamais é considerado pela lei.|Uma testemunha está submetida a dever legal de segredo.
Art. 16|Identificação do agente|É tipificada a omissão ou falsa identificação ao preso na captura ou quando deva fazê-la durante detenção ou prisão.|A lei autoriza falsa identificação do agente perante preso.|Um preso solicita identificação ao responsável legalmente obrigado.
Art. 18|Interrogatório noturno|É tipificado interrogar preso durante repouso noturno, salvo flagrante ou consentimento acompanhado de assistência conforme o dispositivo.|O interrogatório noturno de preso não possui ressalvas nem limites legais.|Um interrogatório durante repouso noturno não se dá em flagrante nem com consentimento assistido.
Art. 19|Pedido do preso|Impedir ou retardar sem justificativa o envio de pleito de preso à autoridade judiciária competente é conduta tipificada.|É lícito sempre reter pedido judicial de preso.|Um pedido ao juiz é retido injustificadamente.
Art. 20|Entrevista com advogado|Impedir sem justa causa entrevista pessoal e reservada de preso com advogado está tipificado.|O preso não tem direito a entrevista reservada com advogado.|Um advogado é impedido de entrevistar cliente preso sem justa causa.
Art. 21|Separação de presos|Manter presos de ambos os sexos na mesma cela ou espaço de confinamento é hipótese tipificada.|A lei determina confinamento conjunto de presos de ambos os sexos.|Uma unidade avalia a separação de alojamentos de presos.
Art. 22|Ingresso em imóvel|Ingressar em imóvel alheio clandestina ou astuciosamente ou contra vontade do ocupante, sem ordem ou fora das condições legais, constitui hipótese típica.|O ingresso clandestino em imóvel é sempre permitido ao agente público.|Um ingresso contraria a vontade e não tem base legal.
Art. 28|Divulgação indevida|Divulgar gravação sem relação com a prova, expondo intimidade ou ferindo honra ou imagem, é hipótese tipificada.|A divulgação de material íntimo irrelevante à prova é sempre lícita.|Um agente divulga conteúdo íntimo alheio à prova.
`],
['tortura','Lei de Tortura — Lei 9.455/1997','dh08','dh08',`
Art. 1º, I, caput|Constrangimento típico|Na modalidade do inciso I, exige-se constrangimento com violência ou grave ameaça que cause sofrimento físico ou mental e uma finalidade prevista.|Qualquer discordância verbal sem sofrimento configura essa modalidade.|Uma apuração analisa os elementos do inciso I.
Art. 1º, I, a|Obtenção de informação|A obtenção de informação, declaração ou confissão pode constituir finalidade da tortura do inciso I.|Buscar confissão exclui a incidência da lei de tortura.|Um processo apura constrangimento violento para obter confissão.
Art. 1º, I, a|Terceiro como fonte|A finalidade pode ser obter informação, declaração ou confissão da vítima ou de terceira pessoa.|A informação pretendida deve necessariamente provir da própria vítima.|O acusado pretendia obter declaração de terceiro.
Art. 1º, I, b|Indução a crime|Provocar ação ou omissão de natureza criminosa é finalidade prevista no inciso I.|Induzir omissão criminosa é finalidade excluída da lei.|Uma apuração identifica finalidade de provocar omissão criminosa.
Art. 1º, I, c|Discriminação racial|A discriminação racial é motivação prevista na modalidade do inciso I, presentes seus demais elementos.|A discriminação racial não é hipótese prevista na Lei de Tortura.|Um caso examina a motivação racial da conduta.
Art. 1º, I, c|Discriminação religiosa|A discriminação religiosa também é motivação expressa no inciso I.|A lei menciona discriminação racial, mas exclui a religiosa.|Uma investigação examina a motivação religiosa.
Art. 1º, II|Tortura-castigo|O inciso II trata de pessoa sob guarda, poder ou autoridade submetida a intenso sofrimento físico ou mental mediante violência ou grave ameaça, como castigo pessoal ou medida preventiva.|O inciso II dispensa qualquer relação de guarda, poder ou autoridade.|Uma autoridade analisa a relação de guarda num caso de tortura-castigo.
Art. 1º, II|Intensidade no castigo|A modalidade do inciso II exige sofrimento intenso.|O sofrimento intenso é expressamente dispensado pelo inciso II.|Um examinador pergunta sobre a intensidade do sofrimento nessa modalidade.
Art. 1º, II|Castigo pessoal|Castigo pessoal é finalidade expressa da modalidade do inciso II.|A finalidade de castigo pessoal afasta a modalidade.|Uma apuração identifica finalidade de castigo pessoal sob autoridade.
Art. 1º, II|Medida preventiva|A finalidade de medida de caráter preventivo está expressa no inciso II quando presentes os demais elementos.|O inciso II só se aplica à obtenção de confissão.|Um caso apresenta finalidade de medida preventiva sob guarda.
Art. 1º, III|Violência doméstica|A lei prevê modalidade de submissão reiterada de mulher a sofrimento intenso no contexto de violência doméstica e familiar, nos termos do inciso III.|O inciso III exige que a vítima seja desconhecida do agente.|Uma apuração examina o contexto familiar da modalidade incluída em 2026.
Art. 1º, III|Reiteração|A reiteração é elemento expresso da modalidade específica do inciso III.|A reiteração é excluída do inciso III.|Um estudante verifica o requisito de reiteração nessa hipótese.
Art. 1º, pena|Pena básica|A pena básica do art. 1º é reclusão de dois a oito anos.|A pena básica é apenas multa.|Um candidato identifica a faixa da pena básica.
Art. 1º, § 1º|Pessoa presa|Submeter pessoa presa ou sujeita a medida de segurança a sofrimento por ato não previsto em lei ou não resultante de medida legal incorre na mesma pena.|A condição de preso exclui proteção específica do § 1º.|Uma apuração envolve pessoa sujeita a medida de segurança.
Art. 1º, § 2º|Omissão punível|A omissão de quem tinha dever de evitar ou apurar as condutas é punível nos termos da lei.|A omissão de quem devia apurar nunca é punida.|Um responsável legalmente obrigado a apurar se omite.
Art. 1º, § 2º|Pena da omissão|A pena da omissão descrita no § 2º é detenção de um a quatro anos.|A pena da omissão é exclusivamente multa.|Um candidato compara as penas de ação e omissão.
Art. 1º, § 3º|Resultado lesivo grave|O resultado de lesão corporal grave ou gravíssima eleva a pena para reclusão de quatro a dez anos.|O resultado grave não altera a faixa de pena.|Uma sentença reconhece o resultado qualificador grave.
Art. 1º, § 3º|Resultado morte|O resultado morte tem pena prevista de reclusão de oito a dezesseis anos.|O resultado morte tem pena máxima de quatro anos.|Um estudo compara resultados qualificadores previstos na lei.
Art. 1º, § 4º, I|Agente público|Ser o crime cometido por agente público é causa de aumento de pena.|A condição de agente público diminui necessariamente a pena.|Uma sentença reconhece a condição de agente público.
Art. 1º, § 4º, II|Vítimas protegidas|Crime contra criança, gestante, pessoa com deficiência, adolescente ou maior de 60 anos recebe a causa de aumento prevista.|A condição de gestante exclui a causa de aumento.|Um caso exige análise da condição legalmente protegida da vítima.
Art. 1º, § 4º, III|Sequestro|A prática mediante sequestro é causa de aumento de pena prevista.|A prática mediante sequestro é circunstância obrigatoriamente atenuante.|Uma questão pede o efeito jurídico do sequestro na lei.
Art. 1º, § 4º|Fração de aumento|As causas do § 4º aumentam a pena de um sexto até um terço.|As causas do § 4º reduzem a pena pela metade.|Um candidato compara as frações de aumento.
Art. 1º, § 5º|Perda e interdição|A condenação acarreta perda do cargo, função ou emprego público e interdição para seu exercício pelo dobro da pena aplicada.|A lei prevê apenas advertência funcional como efeito.|Uma condenação de agente público é examinada quanto aos efeitos.
Art. 1º, § 6º|Benefícios vedados|O crime de tortura é inafiançável e insuscetível de graça ou anistia.|A fiança é direito irrestrito no crime de tortura.|A defesa formula pedido de fiança em crime de tortura.
Art. 2º|Aplicação extraterritorial|A lei aplica-se mesmo a crime no exterior quando a vítima é brasileira ou o agente está em local sob jurisdição brasileira.|A lei nunca se aplica a crime cometido fora do Brasil.|Um caso no exterior envolve vítima brasileira.
`],
['maria','Lei Maria da Penha — Lei 11.340/2006','dh09','dh09',`
Art. 1º|Finalidade protetiva|A lei cria mecanismos para prevenir e coibir violência doméstica e familiar contra a mulher e prevê assistência e proteção.|A lei trata exclusivamente de indenizações contratuais.|Um município planeja política de prevenção à violência doméstica.
Art. 2º|Universalidade da proteção|Toda mulher goza dos direitos fundamentais independentemente de classe, raça, etnia, orientação sexual, renda e demais condições enumeradas.|A proteção depende da renda da vítima.|Uma mulher de renda elevada procura proteção.
Art. 5º, I|Unidade doméstica|A unidade doméstica é espaço de convívio permanente de pessoas, com ou sem vínculo familiar, inclusive agregadas esporadicamente.|A unidade doméstica exige parentesco formal de todos.|Uma convivência doméstica não envolve parentesco formal.
Art. 5º, II|Âmbito familiar|Família abrange indivíduos que são ou se consideram aparentados por laços naturais, afinidade ou vontade expressa.|A lei só reconhece parentesco consanguíneo.|Uma relação familiar é constituída por afinidade.
Art. 5º, III|Relação íntima|Relação íntima de afeto pode configurar âmbito da lei independentemente de coabitação.|A lei exige residência comum em toda relação íntima de afeto.|Uma vítima nunca residiu com a pessoa com quem manteve relação íntima.
Art. 5º, parágrafo único|Orientação sexual|As relações pessoais enunciadas independem de orientação sexual.|A orientação sexual afasta a proteção da lei.|Uma mulher busca proteção em relação homoafetiva.
Art. 6º|Violação de direitos humanos|Violência doméstica e familiar contra a mulher constitui forma de violação de direitos humanos.|A lei exclui a violência doméstica da esfera dos direitos humanos.|Uma equipe classifica juridicamente violência familiar.
Art. 7º, I|Violência física|Ofensa à integridade ou saúde corporal constitui violência física.|Violência física exige necessariamente lesão permanente.|Uma vítima sofre ofensa à saúde corporal.
Art. 7º, II|Violência psicológica|Conduta que causa dano emocional ou diminuição da autoestima, prejudicando o desenvolvimento ou visando controlar ações, pode ser violência psicológica.|A violência psicológica exige dano corporal.|Uma mulher sofre controle e humilhação que causam dano emocional.
Art. 7º, III|Violência sexual|Constranger a presenciar, manter ou participar de relação sexual não desejada constitui forma de violência sexual nas condições legais.|O vínculo afetivo elimina a possibilidade de violência sexual.|Uma mulher é constrangida a relação sexual não desejada.
Art. 7º, IV|Violência patrimonial|Retenção, subtração ou destruição de objetos, documentos, bens e recursos econômicos pode constituir violência patrimonial.|Documentos pessoais estão excluídos da violência patrimonial.|Um parceiro retém documentos pessoais da vítima.
Art. 7º, V|Violência moral|Calúnia, difamação ou injúria configuram violência moral nas condições da lei.|A difamação está fora das formas de violência moral.|Uma mulher sofre difamação em contexto doméstico.
Art. 8º|Política integrada|A política de coibição exige articulação de ações da União, estados, Distrito Federal, municípios e iniciativas não governamentais.|A prevenção é incumbência isolada de um único município.|Uma rede de atendimento reúne órgãos e entidades.
Art. 10|Atuação policial|Diante da iminência ou prática de violência doméstica, a autoridade policial deve adotar providências legais imediatamente.|A autoridade deve esperar condenação definitiva para atuar.|Uma autoridade toma conhecimento de situação iminente.
Art. 11|Atendimento policial|A autoridade policial deve, quando necessário, garantir proteção, encaminhar a atendimento e informar direitos e serviços.|A autoridade policial está proibida de orientar a vítima sobre seus direitos.|Uma vítima procura atendimento e informação.
Art. 16|Renúncia à representação|Nas ações públicas condicionadas à representação, a retratação segue o procedimento judicial específico antes do recebimento da denúncia, ouvido o Ministério Público.|A retratação em toda espécie de crime é automaticamente eficaz perante qualquer pessoa.|Uma ação condicionada à representação envolve pedido de retratação.
Art. 17|Penas pecuniárias isoladas|É vedada a aplicação de cesta básica ou outras prestações pecuniárias como pena e a substituição que implique pagamento isolado de multa nos casos da lei.|A cesta básica é solução penal obrigatória.|Uma sentença cogita prestação de cesta básica como pena.
Art. 18|Prazo judicial|Recebido expediente com pedido da ofendida, o juiz tem 48 horas para conhecer e decidir sobre as medidas protetivas.|O prazo legal para conhecer e decidir o pedido é de seis meses.|O juízo recebe pedido de medida protetiva.
Art. 19, caput e § 1º|Concessão de medidas|Medidas protetivas podem ser concedidas a pedido da ofendida ou requerimento do Ministério Público, imediatamente e sem audiência prévia das partes.|Só podem ser concedidas após audiência obrigatória do agressor.|Uma mulher solicita proteção imediata.
Art. 19, § 5º|Independência da medida|Medidas protetivas podem ser concedidas independentemente de tipificação penal, ação, inquérito ou registro de boletim de ocorrência.|Boletim de ocorrência é requisito indispensável para toda medida protetiva.|Uma vítima solicita medida sem boletim de ocorrência.
Art. 19, § 6º|Duração da proteção|Medidas protetivas vigoram enquanto persistir risco à integridade da ofendida ou dependentes nos termos legais.|Toda medida perde efeito obrigatoriamente após 24 horas.|O risco à integridade persiste após a medida inicial.
Art. 22|Medidas contra o agressor|O afastamento do lar e a proibição de aproximação ou contato são medidas protetivas que podem obrigar o agressor.|A proibição de contato não está entre as medidas previstas.|Uma vítima pede proteção contra aproximação.
Art. 24|Proteção patrimonial|O juiz pode determinar restituição de bens indevidamente subtraídos à ofendida e outras medidas patrimoniais.|A lei impede toda medida sobre bens subtraídos à vítima.|A vítima busca restituição de bens.
Art. 24-A|Descumprimento|Descumprir decisão judicial que defere medida protetiva prevista na lei constitui crime próprio previsto no art. 24-A.|O descumprimento de medida judicial não possui tipo penal específico na lei.|Um caso examina descumprimento de ordem protetiva.
Art. 41|Juizados especiais|Aos crimes de violência doméstica e familiar contra a mulher, independentemente da pena prevista, não se aplica a Lei 9.099/1995.|A Lei 9.099/1995 aplica-se obrigatoriamente a todos esses crimes.|Um candidato avalia a incidência da Lei dos Juizados Especiais.
`],
['racismo','Lei de Crimes de Preconceito — Lei 7.716/1989','dh10','dh10',`
Art. 1º|Discriminações abrangidas|A lei abrange discriminação ou preconceito de raça, cor, etnia, religião ou procedência nacional.|A lei limita a proteção exclusivamente à cor.|Uma conduta é motivada por procedência nacional.
Art. 2º-A|Injúria racial|Injuriar alguém por raça, cor, etnia ou procedência nacional, ofendendo sua dignidade ou decoro, é crime definido pela lei.|A injúria racial é excluída da Lei 7.716.|Uma ofensa discriminatória atinge a dignidade de pessoa determinada.
Art. 2º-A, pena|Sanção da injúria racial|A injúria racial do art. 2º-A tem pena de reclusão de dois a cinco anos e multa.|A pena do art. 2º-A é exclusivamente advertência.|Um aluno identifica a pena do tipo de injúria racial.
Art. 2º-A, parágrafo único|Concurso de pessoas|A pena do art. 2º-A aumenta pela metade se o crime é cometido mediante concurso de duas ou mais pessoas.|O concurso de pessoas reduz a pena pela metade.|Duas pessoas praticam conjuntamente o fato do art. 2º-A.
Art. 3º|Acesso a cargo público|Impedir ou obstar por discriminação o acesso de pessoa habilitada a cargo da administração é crime previsto.|Órgão público pode impedir acesso por etnia sem consequência penal nessa lei.|Uma pessoa habilitada tem acesso obstado por origem étnica.
Art. 3º, parágrafo único|Promoção funcional pública|Impedir a promoção funcional por motivo discriminatório é hipótese prevista no art. 3º.|A discriminação na promoção funcional pública é excluída da lei.|Um servidor é impedido de progredir por discriminação racial.
Art. 4º, caput|Emprego privado|Negar ou obstar emprego em empresa privada por discriminação é hipótese criminal prevista.|A contratação privada é livre para discriminar racialmente.|Uma empresa recusa candidato por raça.
Art. 4º, § 1º|Discriminação laboral|Tratamento discriminatório em equipamentos de trabalho, ascensão ou salário pode configurar as hipóteses do art. 4º.|A discriminação salarial racial é sempre permitida.|Uma empresa paga salários distintos por motivação racial.
Art. 4º, § 2º|Recrutamento discriminatório|Exigir aspectos de aparência próprios de raça ou etnia para emprego sem justificativa da atividade é hipótese sancionada.|Anúncios de emprego podem exigir raça sem justificativa da atividade.|Um anúncio impõe aparência étnica sem requisito funcional.
Art. 5º|Acesso ao comércio|Recusar ou impedir acesso a estabelecimento comercial negando atendimento por discriminação é hipótese prevista.|Lojas podem negar atendimento por motivação racial.|Uma loja recusa atendimento por cor.
Art. 6º|Matrícula escolar|Recusar ou impedir inscrição ou ingresso de aluno em instituição de ensino pública ou privada por discriminação é tipo previsto.|A matrícula em escola privada pode ser negada por etnia.|Uma escola privada impede matrícula por etnia.
Art. 6º, parágrafo único|Vítima menor no ensino|A pena do art. 6º aumenta de um terço se a vítima é menor de 18 anos.|Ser menor de 18 anos reduz a pena do art. 6º.|Uma recusa discriminatória de matrícula atinge adolescente.
Art. 7º|Hospedagem|Impedir acesso ou recusar hospedagem em hotel ou similar por discriminação é hipótese prevista.|Hotéis podem recusar hóspedes por cor.|Um hotel recusa hospedagem por cor.
Art. 8º|Alimentação comercial|Impedir acesso ou recusar atendimento em restaurante, bar ou similar por discriminação está previsto.|A recusa discriminatória em restaurante não é alcançada pela lei.|Um restaurante nega atendimento por religião.
Art. 9º|Esporte e diversão|A lei alcança impedimento de acesso ou atendimento discriminatório em estabelecimentos esportivos e espaços de diversão abertos ao público.|Espaços esportivos abertos ao público são isentos da lei.|Um clube aberto ao público recusa acesso por raça.
Art. 10|Serviços de estética|A recusa discriminatória de atendimento em salão de cabeleireiro, barbearia ou similar é hipótese prevista.|A lei exclui salões de beleza.|Uma barbearia recusa cliente por etnia.
Art. 11|Entradas e elevadores|Impedir acesso a entradas sociais ou elevadores e escadas de acesso por discriminação é hipótese prevista.|É permitido reservar elevador social segundo raça.|Um edifício impede acesso de pessoa ao elevador por cor.
Art. 12|Transporte público|Impedir acesso ou uso de transporte público por discriminação é hipótese prevista.|A discriminação racial no transporte público não é alcançada.|Uma pessoa tem acesso a transporte negado por etnia.
Art. 13|Forças Armadas|Obstar acesso ao serviço nas Forças Armadas por discriminação está entre os tipos da lei.|A lei exclui discriminação no acesso às Forças Armadas.|Um candidato habilitado sofre impedimento discriminatório.
Art. 14|Convivência familiar|Impedir ou obstar casamento ou convivência familiar e social por discriminação é hipótese prevista.|A lei autoriza impedir casamento por raça.|Uma pessoa é impedida de casar em razão de raça.
Art. 16 e 18|Efeitos da condenação|Perda do cargo ou função pública e suspensão do funcionamento de estabelecimento pelo prazo legal não são efeitos automáticos, devendo ser motivados.|A suspensão do estabelecimento é automática em toda condenação.|Uma sentença avalia efeitos extrapenais.
Art. 20, caput|Incitação ao preconceito|Praticar, induzir ou incitar discriminação ou preconceito nas hipóteses legais constitui tipo penal.|Induzir preconceito nunca é alcançado pela lei.|Uma publicação incita discriminação racial.
Art. 20, § 2º|Meios de comunicação|O art. 20 prevê tratamento penal específico quando praticado por meios de comunicação social, redes sociais, internet ou publicação.|A prática em rede social exclui o art. 20.|Uma mensagem discriminatória é divulgada em rede social.
Art. 20-A|Contexto recreativo|O contexto ou intuito de descontração, diversão ou recreação é causa de aumento prevista, não justificativa geral de exclusão.|A alegação de brincadeira sempre afasta o crime.|Uma pessoa alega intuito recreativo para discriminação.
Art. 20-D|Assistência à vítima|Nas ações penais pelos crimes desta lei, a vítima deve estar acompanhada por advogado ou defensor público nos atos processuais cíveis e criminais.|A vítima está impedida de ter assistência jurídica.|Uma vítima comparece a ato processual.
`],
['ambiental','Lei de Crimes Ambientais — Lei 9.605/1998','dh11','dh11',`
Art. 2º|Concurso no crime ambiental|Quem concorre para crime ambiental incide nas penas na medida de sua culpabilidade.|Todo colaborador recebe necessariamente pena idêntica.|Dois participantes possuem graus diferentes de culpabilidade.
Art. 2º|Omissão de responsável|Dirigente que conhece a conduta criminosa de outro e deixa de impedi-la quando podia agir pode responder nos termos da lei.|O dirigente que podia impedir a conduta está sempre isento.|Um administrador conhece infração criminosa que podia impedir.
Art. 3º|Responsabilidade da pessoa jurídica|A pessoa jurídica responde nas esferas previstas se infração é cometida por decisão de representante ou órgão colegiado no interesse ou benefício da entidade.|Pessoas jurídicas nunca respondem por infrações ambientais.|Uma decisão da direção beneficia a empresa com infração ambiental.
Art. 3º, parágrafo único|Coexistência de responsabilidades|A responsabilidade da pessoa jurídica não exclui a das pessoas físicas autoras, coautoras ou partícipes do mesmo fato.|A responsabilização da empresa isenta automaticamente pessoas físicas.|Empresa e representante participam da mesma infração.
Art. 4º|Desconsideração|A personalidade jurídica pode ser desconsiderada quando constituir obstáculo ao ressarcimento de danos ambientais.|A desconsideração é sempre proibida em matéria ambiental.|A personalidade jurídica impede reparação de dano ambiental.
Art. 6º|Critérios de sanção|Gravidade do fato, antecedentes e situação econômica, quanto à multa, são critérios legais de imposição e gradação da pena.|A situação econômica é proibida como critério da multa.|Uma autoridade examina critérios para graduar a sanção.
Art. 7º|Substituição da pena|Penas restritivas de direitos são autônomas e podem substituir a privativa de liberdade nas condições legais, como crime culposo ou pena inferior a quatro anos e suficiência da substituição.|A lei ambiental veda toda substituição da pena privativa.|Uma sentença examina requisitos de substituição.
Art. 8º|Espécies restritivas|Prestação de serviços à comunidade, interdição temporária de direitos, suspensão de atividades, prestação pecuniária e recolhimento domiciliar estão entre as penas restritivas.|A prestação de serviços é inexistente na lei ambiental.|Um estudante identifica espécies de penas restritivas.
Art. 9º|Serviços à comunidade|A prestação de serviços pode abranger tarefas gratuitas junto a parques, jardins públicos e unidades de conservação e restauração de bem danificado quando possível.|A prestação de serviços não pode incluir restauração de bem danificado.|Uma sanção envolve restauração de bem ambiental.
Art. 10|Interdição temporária|Entre as interdições temporárias estão proibições de contratar com o poder público, receber incentivos e participar de licitações nos prazos legais.|A interdição jamais pode atingir contratação com o poder público.|Uma sentença considera interdição de participação em licitações.
Art. 13|Recolhimento domiciliar|O recolhimento domiciliar baseia-se na autodisciplina e senso de responsabilidade do condenado, com condições fixadas na sentença.|O recolhimento domiciliar exclui condições judiciais.|Um condenado cumpre pena restritiva de recolhimento domiciliar.
Art. 14, I|Atenuante de instrução|Baixo grau de instrução ou escolaridade é circunstância atenuante prevista.|Baixo grau de instrução é agravante obrigatório na lei.|Uma sentença considera a escolaridade do agente.
Art. 14, II|Reparação espontânea|O arrependimento manifestado pela reparação espontânea do dano ou limitação significativa da degradação pode atenuar a pena.|Reparação espontânea é agravante da pena.|O agente repara espontaneamente o dano ambiental.
Art. 14, III|Comunicação prévia|A comunicação prévia pelo agente de perigo iminente de degradação ambiental é atenuante expressa.|Comunicar previamente o perigo sempre agrava a pena.|O agente informa previamente perigo iminente de degradação.
Art. 15, I|Reincidência|A reincidência em crimes de natureza ambiental é circunstância agravante quando não constitui ou qualifica o crime.|A reincidência ambiental é sempre atenuante.|Uma sentença verifica reincidência ambiental.
Art. 18|Multa insuficiente|A multa pode ser aumentada até três vezes se, mesmo no máximo, for ineficaz diante da vantagem econômica auferida.|A multa nunca pode superar o máximo inicial mesmo se ineficaz.|A vantagem econômica torna a multa máxima ineficaz.
Art. 20|Reparação na sentença|A sentença penal condenatória deve, sempre que possível, fixar valor mínimo para reparação dos danos da infração.|A sentença penal está proibida de fixar valor mínimo de reparação.|O juiz dispõe de elementos para fixar reparação mínima.
Art. 21|Sanções da pessoa jurídica|Multa, restritivas de direitos e prestação de serviços à comunidade podem ser aplicadas isolada, cumulativa ou alternativamente à pessoa jurídica.|A pessoa jurídica só pode receber pena de prisão.|Uma empresa é condenada por crime ambiental.
Art. 22|Restritivas da pessoa jurídica|Suspensão de atividades, interdição temporária e proibição de contratar com o poder público ou obter benefícios são restritivas previstas.|A suspensão parcial de atividades não é sanção prevista.|Uma empresa funciona sem obedecer às disposições ambientais.
Art. 23|Serviços da pessoa jurídica|O custeio de programas ambientais e a manutenção de espaços públicos podem integrar prestação de serviços da pessoa jurídica.|A pessoa jurídica nunca pode custear projetos ambientais como sanção.|Uma empresa deve custear projeto ambiental.
Art. 24|Liquidação forçada|A pessoa jurídica constituída ou utilizada preponderantemente para permitir, facilitar ou ocultar crime ambiental terá liquidação forçada nos termos legais.|A lei proíbe liquidação forçada mesmo se houver a finalidade predominante descrita.|Uma entidade é usada preponderantemente para ocultar crimes ambientais.
Art. 26|Ação penal ambiental|Nos crimes definidos pela lei, a ação penal é pública incondicionada.|Todo crime ambiental depende de queixa privada.|Uma apuração questiona a necessidade de queixa privada.
Art. 29|Fauna silvestre|Matar, perseguir, caçar, apanhar ou utilizar espécimes da fauna silvestre sem devida autorização ou em desacordo com ela pode configurar crime.|A proteção penal abrange apenas animais domésticos.|Uma apuração envolve espécime silvestre e ausência de autorização.
Art. 32|Maus-tratos a animais|Praticar abuso, maus-tratos, ferir ou mutilar animais silvestres, domésticos ou domesticados, nativos ou exóticos, é conduta tipificada.|Animais exóticos estão excluídos da proteção do art. 32.|Um caso envolve maus-tratos a animal exótico.
Art. 70|Infração administrativa|Infração administrativa ambiental é ação ou omissão que viola regras jurídicas de uso, proteção ou recuperação do meio ambiente.|A infração administrativa exige sempre prévia condenação criminal.|Um órgão apura violação administrativa de regra ambiental.
`],
['hediondos','Lei dos Crimes Hediondos — Lei 8.072/1990','dh12','dh12',`
Art. 1º, caput|Tentativa e consumação|Os crimes expressamente enumerados como hediondos podem sê-lo consumados ou tentados.|A tentativa exclui necessariamente a hediondez.|Uma questão analisa forma tentada de crime enumerado.
Art. 1º, I|Homicídio qualificado|O homicídio qualificado é crime hediondo nos termos do rol legal.|O homicídio qualificado é excluído do rol.|Um aluno classifica homicídio qualificado.
Art. 1º, I|Atividade típica de extermínio|Homicídio em atividade típica de grupo de extermínio é hediondo mesmo cometido por um só agente, conforme o tipo legal.|A lei exige necessariamente pluralidade de executores nesse caso.|Uma questão teórica examina o rol de hediondos.
Art. 1º, I-B|Feminicídio|O feminicídio é expressamente incluído no rol de crimes hediondos.|O feminicídio é excluído do rol da Lei 8.072.|Um candidato classifica juridicamente o feminicídio.
Art. 1º, II|Roubo com resultado morte|Roubo qualificado pelo resultado morte integra o rol de hediondos.|O roubo com resultado morte é excluído do rol.|Uma prova pede classificação legal de latrocínio.
Art. 1º, II|Roubo simples|O roubo simples sem as circunstâncias expressamente arroladas não é automaticamente hediondo.|Todo roubo simples é hediondo pela Lei 8.072.|Um estudante distingue roubo simples das hipóteses expressas.
Art. 1º, III|Extorsão qualificada|A extorsão qualificada pela restrição da liberdade da vítima, com os resultados previstos no inciso, integra o rol legal.|A lei exclui todas as formas de extorsão do rol.|Um aluno examina a modalidade qualificada de extorsão enumerada.
Art. 1º, IV|Extorsão mediante sequestro|A extorsão mediante sequestro e suas formas qualificadas estão expressamente no rol.|Somente a extorsão mediante sequestro consumada é abrangida.|Uma questão classifica o tipo penal de extorsão mediante sequestro.
Art. 1º, V|Estupro|O estupro previsto no Código Penal está expressamente enumerado como hediondo.|O estupro nunca é hediondo.|Um aluno consulta a classificação legal de estupro.
Art. 1º, VI|Estupro de vulnerável|O estupro de vulnerável é expressamente previsto no rol de crimes hediondos.|A lei exclui o estupro de vulnerável.|Uma prova pede a natureza legal desse delito.
Art. 1º, VII|Epidemia com morte|O crime de epidemia com resultado morte está expressamente listado.|A epidemia com resultado morte não figura no rol.|Uma questão aborda o crime de epidemia qualificado.
Art. 1º, VII-B|Produtos terapêuticos|A falsificação, corrupção, adulteração ou alteração de produto destinado a fim terapêutico ou medicinal nas hipóteses legais é hedionda.|A falsificação de produto medicinal é sempre excluída do rol.|Um examinador consulta o inciso relativo a produto medicinal.
Art. 1º, VIII|Exploração sexual vulnerável|O favorecimento da prostituição ou outra exploração sexual de criança, adolescente ou vulnerável nos termos do tipo indicado integra o rol.|A exploração sexual de vulnerável é excluída do rol.|Uma questão requer a classificação legal desse delito.
Art. 1º, IX|Furto qualificado específico|O furto qualificado na hipótese específica do art. 155, § 4º-A, do Código Penal está no rol, sem transformar todo furto em hediondo.|Todo furto simples é hediondo por força da Lei 8.072.|Uma atividade distingue a hipótese qualificada listada de furto simples.
Art. 1º, parágrafo único, I|Genocídio|O genocídio, tentado ou consumado, é considerado hediondo.|O genocídio tentado não é abrangido.|Uma questão examina o rol do parágrafo único.
Art. 1º, parágrafo único, V|Organização criminosa|A organização criminosa direcionada à prática de crime hediondo ou equiparado é considerada hedionda na hipótese legal.|Toda organização criminosa, sem considerar sua finalidade, é automaticamente hedionda por esse inciso.|Um aluno analisa o requisito de finalidade específica.
Art. 1º, I-C|Vicaricídio|O vicaricídio, previsto no art. 121-B do Código Penal, foi incluído expressamente no rol em 2026.|O vicaricídio está excluído do rol legal.|Uma questão de atualização legislativa identifica o inciso I-C.
Art. 2º, caput|Equiparados|Tortura, tráfico ilícito de entorpecentes e terrorismo recebem o tratamento do art. 2º, junto aos crimes hediondos.|A tortura é excluída do tratamento legal do art. 2º.|Um candidato distingue crimes do rol e equiparados.
Art. 2º, I|Anistia|Crimes hediondos e os equiparados são insuscetíveis de anistia.|A anistia é garantia irrestrita para crimes hediondos.|Uma questão examina a vedação de anistia.
Art. 2º, I|Graça|A lei veda graça aos hediondos e equiparados.|A graça é obrigatória aos condenados por crime hediondo.|Um candidato identifica a previsão relativa à graça.
Art. 2º, I|Indulto|O indulto é vedado pela redação expressa do art. 2º, I.|O art. 2º, I, determina indulto automático.|Uma prova de literalidade examina a previsão de indulto.
Art. 2º, II|Fiança|Crimes hediondos e os equiparados do art. 2º são inafiançáveis.|A lei garante fiança obrigatória em crime hediondo.|A questão trata da vedação expressa de fiança.
Art. 2º, § 3º|Apelação em liberdade|Em sentença condenatória, o juiz deve decidir fundamentadamente se o réu poderá apelar em liberdade.|A decisão sobre apelação em liberdade dispensa fundamentação.|Uma sentença deve analisar a possibilidade de recorrer em liberdade.
Art. 2º, § 4º|Prisão temporária|A prisão temporária nos crimes abrangidos tem prazo legal de trinta dias, prorrogável por igual período em extrema e comprovada necessidade.|A prorrogação da prisão temporária é automática e por prazo ilimitado.|Uma autoridade examina pedido de prorrogação da prisão temporária.
Art. 3º|Estabelecimentos de segurança|A União manterá estabelecimentos penais de segurança máxima para condenados de alta periculosidade cuja permanência em determinados presídios coloque em risco ordem ou incolumidade pública.|A lei proíbe a União de manter estabelecimentos penais de segurança máxima.|Uma questão trata da previsão legal de estabelecimentos penais federais.
`],
['drogas','Lei de Drogas — Lei 11.343/2006','dh13','dh13',`
Art. 1º|Finalidades do Sisnad|A lei institui o Sisnad e prevê prevenção do uso indevido, atenção e reinserção social, além de repressão ao tráfico ilícito.|O Sisnad tem apenas finalidade repressiva.|Uma política integra prevenção e atenção a usuários.
Art. 1º, parágrafo único|Conceito legal de drogas|São consideradas drogas as substâncias ou produtos capazes de causar dependência especificados em lei ou em listas atualizadas pelo Poder Executivo da União.|Qualquer produto capaz de alterar humor é droga para a lei independentemente de especificação.|Um aluno analisa a definição jurídica de droga.
Art. 2º|Proibição e exceções|A lei proíbe drogas e o plantio de vegetais de que possam ser extraídas, ressalvadas autorizações legais ou regulamentares e hipóteses previstas.|A proibição legal não admite nenhuma autorização para fins legítimos.|Uma pesquisa autorizada é examinada sob o art. 2º.
Art. 2º, parágrafo único|Autorização científica|A União pode autorizar plantio, cultura e colheita exclusivamente para fins medicinais ou científicos nas condições legais.|A União está proibida de autorizar cultura para fins científicos.|Uma instituição solicita autorização científica regular.
Art. 3º|Articulação do sistema|O Sisnad tem a finalidade de articular, integrar, organizar e coordenar atividades de prevenção, atenção, reinserção e repressão previstas.|A coordenação das atividades de prevenção é estranha ao Sisnad.|Gestores planejam integração de ações preventivas.
Art. 4º|Princípios do Sisnad|O respeito aos direitos fundamentais, especialmente à autonomia e à liberdade, integra os princípios do Sisnad.|O Sisnad deve ignorar direitos fundamentais.|Uma equipe elabora diretriz baseada em direitos humanos.
Art. 4º|Diversidade|O respeito à diversidade e às especificidades populacionais existentes é princípio do Sisnad.|As diferenças populacionais devem ser desconsideradas em todas as ações.|Um programa adapta atendimento às especificidades locais.
Art. 5º|Objetivos do Sisnad|Contribuir para a inclusão social do cidadão, reduzindo vulnerabilidades e riscos, é objetivo do Sisnad.|A inclusão social é objetivo excluído do Sisnad.|Uma política busca reduzir vulnerabilidades sociais.
Art. 19|Prevenção|As atividades preventivas devem considerar fundamentos científicos e estratégias diferenciadas conforme especificidades.|A prevenção deve ignorar evidências científicas.|Um programa de prevenção utiliza evidências e adaptações.
Art. 20|Atenção ao usuário|Atividades de atenção visam à melhoria da qualidade de vida e à redução dos riscos e danos associados ao uso.|A atenção tem finalidade exclusiva de punição.|Uma equipe de saúde busca reduzir riscos e melhorar qualidade de vida.
Art. 21|Reinserção social|Atividades de reinserção buscam integração ou reintegração em redes sociais.|A reinserção exige isolamento social permanente.|Um serviço promove retorno a redes comunitárias.
Art. 22|Diretrizes de atendimento|Atenção e reinserção devem respeitar usuário e dependente, independentemente de condições, observados direitos fundamentais.|A atenção deve negar direitos fundamentais ao dependente.|Um serviço avalia a dignidade no atendimento.
Art. 23-A|Tratamento|O tratamento deve ser ordenado em rede de atenção à saúde, com prioridade às modalidades ambulatoriais, observadas hipóteses legais de internação.|A internação é modalidade prioritária obrigatória em todos os casos.|Uma equipe define a modalidade de tratamento adequada.
Art. 23-A, § 2º|Internação|A internação de dependentes só pode ser realizada em unidades de saúde ou hospitais gerais com equipes multidisciplinares e autorização médica, nas condições legais.|Qualquer pessoa pode ordenar internação em qualquer local sem avaliação médica.|Uma equipe avalia requisitos legais para internação.
Art. 28, caput (texto legal)|Medidas para uso pessoal|O texto legal enumera advertência, serviços à comunidade e medida educativa, não pena privativa de liberdade; para cannabis, observar o Tema 506 do STF.|O art. 28 prevê reclusão como pena obrigatória.|Um aluno compara as medidas enumeradas no texto do art. 28, sem generalizar a decisão do STF.
Art. 28, § 2º (texto legal)|Avaliação das circunstâncias|O texto do § 2º relaciona natureza e quantidade, local, condições, circunstâncias sociais e pessoais, conduta e antecedentes, sem prejuízo dos critérios do STF para cannabis.|O § 2º manda considerar exclusivamente a quantidade em qualquer hipótese.|Um estudante lê os critérios legais de avaliação, sem ignorar a jurisprudência.
Art. 33, § 3º|Oferta eventual sem lucro|A lei prevê hipótese específica de oferecer droga eventualmente, sem lucro, a pessoa de relacionamento para consumo conjunto.|A hipótese do § 3º é idêntica em todos os requisitos ao caput.|Uma questão de tipicidade compara os requisitos expressos do § 3º.
Art. 33, § 4º|Minorante do tráfico|Na hipótese legal, a pena pode ser reduzida de um sexto a dois terços se o agente é primário, de bons antecedentes, não se dedica a atividades criminosas nem integra organização criminosa.|A redução do § 4º independe de qualquer requisito pessoal.|Uma sentença examina cumulativamente condições da minorante.
Art. 35|Associação para o tráfico|A associação prevista no art. 35 exige duas ou mais pessoas voltadas à prática dos crimes indicados, observada a interpretação jurisprudencial sobre estabilidade.|A associação do art. 35 exige pelo menos dez pessoas.|Uma questão examina o número mínimo previsto na lei.
Art. 36|Financiamento|O financiamento ou custeio da prática dos crimes indicados no art. 36 é tipo penal autônomo.|Financiar os delitos indicados é conduta expressamente atípica.|Um estudante identifica o tipo de financiamento.
Art. 37|Colaboração como informante|A lei define crime próprio de colaborar como informante com grupo, organização ou associação destinados aos crimes indicados no artigo.|O art. 37 prevê benefício automático ao informante de organização criminosa.|Uma questão teórica pede a natureza jurídica do art. 37.
Art. 40|Causas de aumento|As causas enumeradas no art. 40 aumentam as penas dos arts. 33 a 37 de um sexto a dois terços.|As circunstâncias do art. 40 sempre diminuem a pena.|Uma sentença reconhece causa de aumento expressamente prevista.
Art. 41|Colaboração voluntária|A colaboração voluntária com os resultados legais de identificação dos demais envolvidos e recuperação do produto do crime pode reduzir a pena de um terço a dois terços.|A colaboração voluntária jamais pode reduzir pena nesta lei.|Uma sentença verifica os requisitos da colaboração do art. 41.
Art. 42|Dosimetria|O juiz considera com preponderância natureza e quantidade da substância, personalidade e conduta social em relação ao art. 59 do Código Penal.|A natureza da substância deve ser ignorada na dosimetria.|Uma sentença aplica os critérios do art. 42.
Art. 48, § 2º (texto legal)|Procedimento do art. 28|O texto legal afasta prisão em flagrante para a conduta do art. 28 e prevê encaminhamento ou compromisso e termo circunstanciado, observada a decisão do STF para cannabis.|O texto do § 2º determina prisão em flagrante obrigatória pelo art. 28.|Um estudante examina a regra processual literal do art. 48.
`],
['pmpe','Estatuto dos Militares de Pernambuco — Lei Estadual 6.783/1974','dh14','peStatute',`
Art. 1º|Objeto do Estatuto|O Estatuto regula a situação, obrigações, deveres, direitos e prerrogativas dos militares estaduais abrangidos.|O Estatuto trata exclusivamente de remuneração.|Um aluno identifica o objeto do Estatuto.
Art. 2º|Natureza da PM|A Polícia Militar de Pernambuco é instituição permanente, força auxiliar e reserva do Exército, subordinada ao governo estadual.|A Polícia Militar é instituição temporária subordinada a cada município.|Um estudante examina a natureza institucional da PMPE.
Art. 4º|Serviço policial-militar|O serviço policial-militar abrange atividades inerentes à PM e encargos legais relacionados à manutenção da ordem pública estadual.|O serviço policial-militar se limita a atividades administrativas internas.|Uma unidade desempenha encargo legal de manutenção da ordem pública.
Art. 8º|Condição jurídica|A condição jurídica é definida pelas normas constitucionais aplicáveis, pelo Estatuto e pela legislação de direitos e deveres.|A condição jurídica é definida exclusivamente por acordos particulares.|Um militar busca as fontes jurídicas de seus direitos.
Art. 9º|Aplicação do Estatuto|O Estatuto aplica-se, no que couber, aos militares da reserva remunerada, reformados e capelães policiais-militares.|O Estatuto é sempre inaplicável aos reformados.|Um reformado verifica se o Estatuto pode ser aplicado.
Art. 10|Ingresso|O ingresso é facultado aos brasileiros sem distinção de raça ou crença, observadas as condições legais e regulamentares.|O ingresso pode ser negado exclusivamente por crença religiosa.|Um candidato habilitado possui crença minoritária.
Art. 12, caput|Base institucional|Hierarquia e disciplina constituem a base institucional; autoridade e responsabilidade crescem com o grau hierárquico.|A hierarquia é irrelevante para a responsabilidade institucional.|Um aluno relaciona grau hierárquico e responsabilidade.
Art. 12, § 1º|Hierarquia|A hierarquia ordena autoridade por postos ou graduações e, no mesmo grau, pela antiguidade.|No mesmo grau a hierarquia se ordena exclusivamente por sorteio.|Dois policiais possuem a mesma graduação.
Art. 12, § 2º|Disciplina|Disciplina é observância das leis, regulamentos, normas e disposições que regem o funcionamento institucional.|A disciplina consiste em descumprir normas que regem o serviço.|Uma unidade avalia o cumprimento de normas.
Art. 12, § 3º|Respeito hierárquico|Disciplina e respeito à hierarquia devem ser mantidos entre militares da ativa, reserva remunerada e reformados em todas as circunstâncias.|A disciplina é expressamente limitada ao horário de expediente.|Militares da ativa e da reserva convivem fora do expediente.
Art. 13|Círculos hierárquicos|Os círculos são âmbitos de convivência da mesma categoria para desenvolver camaradagem e confiança, com respeito mútuo.|Os círculos eliminam a obrigação de respeito mútuo.|Uma unidade organiza convivência entre militares da mesma categoria.
Art. 14, quadro|Oficiais superiores|Coronel, tenente-coronel e major integram o círculo dos oficiais superiores.|O soldado integra o círculo dos oficiais superiores.|Um aluno classifica o posto de major.
Art. 14, quadro|Oficiais intermediários|Capitão integra o círculo dos oficiais intermediários.|O capitão integra o círculo de cabos e soldados.|Um militar é classificado segundo o posto de capitão.
Art. 14, quadro|Oficiais subalternos|Primeiro-tenente e segundo-tenente integram o círculo dos oficiais subalternos.|O coronel integra o círculo dos oficiais subalternos.|Uma questão pede a classificação do segundo-tenente.
Art. 14, quadro|Cabos e soldados|Cabo e soldado pertencem ao círculo das praças de cabos e soldados.|O cabo possui posto de oficial superior.|Um aluno distingue círculos de oficiais e praças.
Art. 14, § 1º|Posto|Posto é o grau hierárquico do oficial, conferido por ato do governador.|Posto é o grau hierárquico exclusivo do soldado.|Uma promoção a posto de oficial é examinada.
Art. 14, § 2º|Graduação|Graduação é o grau hierárquico da praça, conferido por ato do comandante-geral da PM.|Graduação é o grau hierárquico exclusivo do oficial.|Uma praça recebe nova graduação.
Art. 14, § 3º|Praças especiais|Aspirantes a oficial e alunos-oficiais são denominados praças especiais.|Aspirante a oficial é necessariamente classificado como coronel.|Um aluno identifica a categoria do aspirante.
Art. 15|Precedência|No mesmo grau hierárquico entre militares da ativa, a antiguidade assegura precedência, ressalvadas hipóteses legais ou regulamentares de precedência funcional.|A precedência é sempre determinada pelo local de residência.|Dois militares da ativa possuem o mesmo grau hierárquico.
Art. 22|Função policial-militar|A função policial-militar consiste no exercício das obrigações inerentes ao cargo.|Função e exercício de obrigações do cargo são conceitos incompatíveis.|Um militar assume as obrigações inerentes ao cargo.
Art. 26, IV e VI|Valor policial-militar|Espírito de corpo e aprimoramento técnico-profissional são manifestações do valor policial-militar.|O aprimoramento técnico-profissional contraria o valor policial-militar.|Uma unidade incentiva qualificação profissional.
Art. 27, II e III|Ética e dignidade|Exercer funções com eficiência e probidade e respeitar a dignidade humana são preceitos éticos.|A ética permite desprezar a dignidade humana.|Um militar avalia a conduta profissional à luz da ética.
Art. 27, V|Imparcialidade|A ética exige justiça e imparcialidade ao julgar atos e apreciar mérito dos subordinados.|O mérito dos subordinados deve ser apreciado por favoritismo.|Um superior avalia o mérito de seus subordinados.
Art. 30, VI|Urbanidade|É dever policial-militar tratar o subordinado dignamente e com urbanidade.|O Estatuto permite tratar subordinados sem dignidade.|Um superior orienta seu relacionamento com subordinados.
Art. 34|Subordinação|A subordinação deriva da estrutura hierarquizada e não afeta a dignidade pessoal.|A subordinação elimina a dignidade pessoal do militar.|Um aluno explica a relação entre hierarquia e dignidade.
`],
['idosa','Estatuto da Pessoa Idosa — Lei 10.741/2003','dh15','dh15',`
Art. 1º|Idade estatutária|O Estatuto regula os direitos das pessoas com idade igual ou superior a 60 anos.|O Estatuto começa a proteger apenas aos 75 anos.|Uma pessoa acaba de completar 60 anos.
Art. 2º|Proteção integral|A pessoa idosa goza de direitos fundamentais e deve ter oportunidades para preservação da saúde e aperfeiçoamento em liberdade e dignidade.|A idade retira os direitos fundamentais da pessoa.|Uma pessoa idosa reivindica liberdade e dignidade.
Art. 3º|Prioridade de direitos|Família, comunidade, sociedade e poder público devem assegurar com absoluta prioridade os direitos da pessoa idosa.|A garantia dos direitos compete somente à própria pessoa idosa.|Uma comunidade organiza atendimento prioritário.
Art. 3º, § 1º|Atendimento preferencial|A garantia de prioridade inclui atendimento preferencial imediato e individualizado nos órgãos públicos e privados prestadores de serviços à população.|O atendimento prioritário vale exclusivamente em órgão federal.|Uma pessoa idosa busca atendimento em prestador privado de serviço à população.
Art. 3º, § 2º|Prioridade especial|Entre as pessoas idosas, é assegurada prioridade especial aos maiores de 80 anos em relação às demais, conforme a lei.|A pessoa maior de 80 anos perde toda prioridade especial.|Duas pessoas idosas têm 68 e 85 anos.
Art. 4º|Prevenção de violações|Nenhuma pessoa idosa deve ser objeto de negligência, discriminação, violência, crueldade ou opressão.|Negligência contra pessoa idosa é permitida em ambiente privado.|Um serviço identifica negligência contra pessoa idosa.
Art. 6º|Comunicação de violações|Todo cidadão deve comunicar à autoridade competente qualquer violação ao Estatuto que tenha testemunhado ou de que tenha conhecimento.|Só servidores públicos podem comunicar violações.|Um vizinho toma conhecimento de violação.
Art. 8º|Envelhecimento|O envelhecimento é direito personalíssimo e sua proteção é direito social.|O envelhecimento não recebe proteção jurídica.|Uma política discute envelhecimento digno.
Art. 9º|Políticas públicas|É obrigação do Estado garantir vida e saúde mediante políticas que permitam envelhecimento saudável e digno.|Políticas de envelhecimento são proibidas ao Estado.|Um gestor elabora política de envelhecimento saudável.
Art. 10|Respeito à pessoa idosa|Estado e sociedade devem assegurar liberdade, respeito e dignidade da pessoa idosa.|A idade permite negar dignidade em serviços públicos.|Uma pessoa idosa reclama de tratamento desrespeitoso.
Art. 15|Atenção integral à saúde|A atenção integral à saúde da pessoa idosa é assegurada pelo SUS, com acesso universal e igualitário.|A atenção integral é reservada apenas a quem possui renda elevada.|Uma pessoa idosa busca atendimento pelo SUS.
Art. 15, § 3º|Planos de saúde|É vedada discriminação da pessoa idosa em planos de saúde pela cobrança de valores diferenciados em razão da idade, nos termos legais e jurisprudenciais aplicáveis.|A discriminação por idade é expressamente exigida pelo Estatuto.|Uma questão examina a proibição estatutária de discriminação.
Art. 16|Acompanhante|À pessoa idosa internada ou em observação é assegurado acompanhante nas condições previstas no Estatuto.|A pessoa idosa em observação nunca tem direito a acompanhante.|Uma pessoa idosa está internada.
Art. 19|Notificação de violência|Suspeita ou confirmação de violência contra pessoa idosa deve ser objeto de notificação compulsória pelos serviços de saúde e comunicação aos órgãos previstos.|Os serviços de saúde devem ocultar casos suspeitos de violência.|Um serviço de saúde identifica suspeita de violência.
Art. 20|Educação e lazer|A pessoa idosa tem direito a educação, cultura, esporte, lazer e serviços que respeitem sua condição etária.|A pessoa idosa perde o direito à educação.|Uma pessoa idosa procura um curso.
Art. 23|Descontos culturais|A participação em atividades culturais e de lazer é proporcionada por descontos de pelo menos 50% nos ingressos para eventos artísticos, culturais, esportivos e de lazer, além de acesso preferencial.|A lei proíbe descontos para pessoas idosas nesses eventos.|Uma pessoa idosa deseja adquirir ingresso para evento cultural.
Art. 26|Trabalho|A pessoa idosa tem direito ao exercício de atividade profissional, respeitadas condições físicas, intelectuais e psíquicas.|Toda pessoa idosa é legalmente proibida de trabalhar.|Uma pessoa idosa deseja exercer profissão.
Art. 27|Discriminação laboral|É vedada discriminação e fixação de limite máximo de idade na admissão, inclusive em concursos, ressalvados casos em que a natureza do cargo exigir.|O limite máximo arbitrário de idade é obrigatório em todo emprego.|Um empregador impõe limite etário sem relação com a atividade.
Art. 39|Transporte urbano|A gratuidade nos transportes coletivos públicos urbanos e semiurbanos é assegurada aos maiores de 65 anos, salvo serviços seletivos e especiais paralelos aos regulares.|O Estatuto garante gratuidade federal irrestrita em todo transporte de qualquer espécie aos 60 anos.|Uma pessoa de 67 anos usa linha urbana regular.
Art. 39, § 2º|Assentos reservados|São reservados 10% dos assentos do transporte coletivo abrangido para pessoas idosas, devidamente identificados.|O Estatuto reserva apenas 1% dos assentos.|Uma empresa identifica assentos reservados.
Art. 40|Transporte interestadual|No sistema interestadual, são reservadas duas vagas gratuitas por veículo a pessoas idosas com renda igual ou inferior a dois salários mínimos, e desconto mínimo de 50% nas demais condições legais.|O benefício interestadual é totalmente excluído do Estatuto.|Uma pessoa idosa de baixa renda solicita passagem interestadual.
Art. 41|Estacionamento|É assegurada reserva de 5% das vagas em estacionamentos públicos e privados à pessoa idosa, nos termos da lei local.|O Estatuto proíbe reserva de vaga em estacionamento privado.|Um estacionamento organiza as vagas reservadas.
Art. 43|Medidas protetivas|As medidas de proteção aplicam-se quando direitos são ameaçados ou violados por ação ou omissão da sociedade, Estado, família ou nas hipóteses pessoais previstas.|As medidas protetivas exigem sempre condenação penal definitiva.|Uma pessoa idosa sofre ameaça aos seus direitos.
Art. 71|Prioridade processual|É assegurada prioridade na tramitação de processos e procedimentos à pessoa com idade igual ou superior a 60 anos, nas condições legais.|A prioridade processual só é concedida após os 90 anos.|Uma parte de 65 anos requer prioridade processual.
Art. 95|Ação penal|Os crimes definidos no Estatuto são de ação penal pública incondicionada.|Todos os crimes do Estatuto exigem queixa privada.|Uma autoridade analisa a natureza da ação penal.
`],
['juventude','Estatuto da Juventude — Lei 12.852/2013','dh16','dh16',`
Art. 1º, § 1º|Faixa etária|São jovens as pessoas com idade entre 15 e 29 anos.|O Estatuto define jovens exclusivamente entre 18 e 21 anos.|Um estudante de 16 anos consulta a definição legal.
Art. 1º, § 2º|Relação com o ECA|Aos adolescentes entre 15 e menos de 18 anos aplica-se o ECA e excepcionalmente o Estatuto da Juventude quando não conflitar com a proteção integral.|O Estatuto da Juventude sempre revoga a proteção do ECA aos 15 anos.|Uma pessoa de 16 anos reivindica direitos.
Art. 2º|Autonomia juvenil|A promoção da autonomia e da emancipação dos jovens é princípio do Estatuto.|O Estatuto pretende suprimir a autonomia juvenil.|Uma política promove protagonismo juvenil.
Art. 2º|Diversidade e identidade|O respeito à identidade e à diversidade individual e coletiva integra os princípios.|A lei exige eliminação da diversidade juvenil.|Um projeto inclui jovens de diferentes identidades.
Art. 3º|Intersetorialidade|Agentes públicos e privados envolvidos com políticas de juventude devem desenvolver a intersetorialidade das políticas estruturais e ações específicas.|A lei proíbe articulação entre setores de políticas públicas.|Uma política combina educação, saúde e trabalho.
Art. 4º|Participação social|O jovem tem direito à participação social e política e na formulação, execução e avaliação das políticas públicas de juventude.|A participação jovem limita-se à recepção passiva de políticas.|Um grupo deseja participar da avaliação de política juvenil.
Art. 5º|Associação juvenil|A interlocução da juventude com poder público pode realizar-se por associações, redes, movimentos e organizações juvenis.|A interlocução só pode ocorrer por partido político.|Uma rede de jovens procura interlocução com o governo.
Art. 7º|Educação básica|O jovem tem direito à educação de qualidade, com garantia de educação básica obrigatória e gratuita nos termos legais.|A educação básica não é direito previsto no Estatuto.|Um jovem busca acesso à educação básica.
Art. 7º, § 1º|Educação de jovens e adultos|A educação básica deve ser oferecida aos jovens que não tiveram acesso na idade adequada, mediante programas específicos, nos termos da lei.|Quem perdeu a idade regular fica definitivamente impedido de estudar.|Um jovem não concluiu a educação básica na idade adequada.
Art. 8º|Educação superior|O jovem tem direito à educação superior, observadas as normas de acesso e democratização previstas.|A educação superior é expressamente excluída dos direitos da juventude.|Uma política busca ampliar o acesso juvenil ao ensino superior.
Art. 9º|Educação profissional|O jovem tem direito à educação profissional e tecnológica articulada com os níveis e modalidades de educação e trabalho, conforme a lei.|A lei exclui a educação profissional dos direitos juvenis.|Uma jovem procura curso técnico.
Art. 14|Profissionalização e renda|O jovem tem direito à profissionalização, trabalho e renda em condições de liberdade, equidade e segurança, adequadamente remunerado e com proteção social.|O trabalho juvenil deve ser necessariamente desprotegido.|Um jovem reivindica condições de trabalho dignas.
Art. 15|Políticas de trabalho|O poder público deve promover medidas de profissionalização e trabalho, considerando condições e especificidades juvenis.|Políticas públicas de profissionalização juvenil são proibidas.|Uma ação promove qualificação de jovens trabalhadores.
Art. 17|Igualdade e diversidade|O jovem tem direito à diversidade e igualdade de direitos e oportunidades, sem discriminação nas condições enumeradas.|O Estatuto permite negar oportunidades por religião.|Um jovem sofre discriminação no acesso a oportunidade.
Art. 18|Política de igualdade|A ação pública deve promover igualdade e respeito à diversidade juvenil por medidas previstas no Estatuto.|A política pública deve ampliar discriminação entre jovens.|Uma equipe planeja ações de igualdade.
Art. 19|Direito à saúde|O jovem tem direito à saúde e qualidade de vida, com atenção às necessidades específicas na prevenção, promoção, proteção e recuperação.|O direito à saúde juvenil limita-se à internação hospitalar.|Uma equipe de saúde desenvolve ação preventiva para jovens.
Art. 20|Política de saúde|A política de atenção à saúde dos jovens inclui acesso universal e gratuito ao SUS e ações de prevenção e promoção.|A política juvenil de saúde deve impedir acesso ao SUS.|Uma unidade de saúde organiza ação para jovens.
Art. 21|Direito à cultura|O jovem tem direito à cultura e à participação na produção, circulação e fruição de bens culturais.|O jovem pode apenas consumir cultura, nunca produzi-la.|Um coletivo juvenil produz atividade cultural.
Art. 22|Ação cultural|O poder público deve promover participação juvenil na produção de bens culturais e no acesso aos meios de fruição cultural.|A produção cultural juvenil deve ser excluída das políticas públicas.|Um município apoia produção cultural de jovens.
Art. 26|Comunicação e expressão|O jovem tem direito à comunicação e à livre expressão, à produção de conteúdo e ao acesso a tecnologias da informação e comunicação.|A produção de conteúdo por jovens é proibida pelo Estatuto.|Um coletivo jovem utiliza meios de comunicação.
Art. 28|Esporte e lazer|O jovem tem direito à prática desportiva destinada a seu pleno desenvolvimento, com prioridade para desporto de participação.|Somente jovens atletas profissionais têm direito ao esporte.|Um jovem participa de atividade esportiva comunitária.
Art. 31|Território e mobilidade|O jovem tem direito ao território e à mobilidade, incluindo promoção de políticas públicas de moradia, circulação e equipamentos públicos nos termos legais.|A mobilidade não integra os direitos da juventude.|Uma política amplia circulação e acesso juvenil a equipamentos públicos.
Art. 32|Transporte interestadual|No transporte coletivo interestadual, a lei prevê duas vagas gratuitas por veículo para jovens de baixa renda e duas com desconto mínimo de 50% após esgotadas as gratuitas.|O Estatuto não prevê benefício interestadual para jovens de baixa renda.|Uma jovem de baixa renda procura passagem interestadual.
Art. 34|Sustentabilidade|O jovem tem direito à sustentabilidade e ao meio ambiente ecologicamente equilibrado, tendo dever de defendê-lo e preservá-lo.|A proteção ambiental não é direito nem dever da juventude.|Jovens participam de iniciativa de preservação ambiental.
Art. 37|Segurança pública|Todos os jovens têm direito a viver em ambiente seguro, sob garantia da incolumidade física e mental, com acesso à segurança pública nos termos legais.|A segurança pública é excluída dos direitos juvenis.|Um grupo juvenil reivindica ambiente seguro.
`]
];

/* Each diploma has 25 independently authored rule cards, 4 exercise formats
   per card and level. Stable IDs keep existing imports/edits intact. */
function legalTopic(pack,defaultTopic,ref){
 if(pack!=='cf')return defaultTopic;
 const article=Number(ref.match(/^Art\. (\d+)/)?.[1]);
 return [1,2,3,4].includes(article)?'dc01':[18,37].includes(article)?'dc03':article===44?'dc04':[136,144].includes(article)?'dc05':'dc02';
}
function legalCatalogBuild(){
 const out=[],roman=['I','II','III','IV','V'];
 for(const [pack,title,topicId,source,raw] of PMPE_LEGAL_RULES){
  const rows=catalogRows(raw);
  if(rows.length!==25||new Set(rows.map(r=>r[1])).size!==25||rows.some(r=>r.length!==5||r.some(x=>!x)))throw Error('Banco jurídico inválido: '+pack+' ('+rows.length+')');
  const url=pack==='hediondos'?'https://www.planalto.gov.br/ccivil_03/leis/l8072compilada.htm':CATALOG_SOURCES[source];
  if(!url)throw Error('Fonte jurídica ausente: '+pack);
  const factId=i=>'law-'+pack+'-'+String(i+1).padStart(2,'0');
  const proof=(row)=>row[0]+' — '+row[2];
  const disclaimer=pack==='drogas'?' Acompanhe também a jurisprudência do STF, especialmente o Tema 506 quanto à cannabis; os exercícios identificados como texto legal não substituem a interpretação judicial.':'';
  function add(level,variant,i,question,correct,wrong,explanation,indices=[i]){
   const [provision,concept]=rows[i],t=PMPE_TOPICS.find(x=>x.id===legalTopic(pack,topicId,provision));
   const position=(i*3+variant+level*2)%5,choices=wrong.slice();
   choices.splice(position,0,correct);
   if(!t||choices.length!==5||new Set(choices).size!==5)throw Error('Alternativas inválidas: '+pack+' '+i+' '+level+' '+variant);
   const id='sq-pmpe26-law-'+(level?'aocp2-':'')+pack+'-'+level+'-'+variant+'-'+String(i+1).padStart(2,'0');
   out.push({id,catalogId:id,topicId:t.id,group:t.group,number:2041+out.length,
    statement:title+' — '+question,alternatives:choices.map((content,j)=>({label:keys[j],content})),answer:keys[position],
    explanation:explanation+disclaimer,subject:t.subject,topic:t.title,subtopic:concept,board:'Autoral — treino PMPE',
    year:'2026',institution:'PM PE',position:'Soldado',sourceRef:title+' • '+[...new Set(indices.map(n=>rows[n][0]))].join('; '),
    sourceUrl:url,type:'MC',difficulty:EXAM_LEVELS[level],difficultySource:'Estimativa pedagógica autoral',
    legalPack:pack,legalProvision:provision,legalFormat:['direta','aplicação','assertivas'][level]+'-'+(variant+1),
    practiceFactIds:indices.map(factId),classificationLocks:['subject','topic','subtopic'],
    classification:{confidence:'curated',sources:{subject:'Catálogo do edital',topic:'Catálogo do edital',subtopic:'Dispositivo jurídico'},needsReview:false}});
  }
  rows.forEach((r,i)=>{
   const [ref,concept,truth,error,scenario]=r;
   // Nearby concepts are used as alternatives; the source rule card remains identical
   // across the twelve recall, application and assertion formats.
   const offsets=(a)=>a.map(n=>(i+n)%rows.length);
   const others=offsets([1,2,3,4]).map(n=>rows[n]),remote=offsets([5,10,15,20]).map(n=>rows[n]);
   add(0,0,i,'Sobre '+concept.toLocaleLowerCase('pt-BR')+', assinale a alternativa correta.',truth,[error,...others.slice(0,3).map(x=>x[3])],proof(r));
   add(0,1,i,'Revisão de '+concept.toLocaleLowerCase('pt-BR')+' e temas correlatos. Assinale a única afirmativa INCORRETA.',error,others.map(x=>x[2]),'A alternativa indicada está incorreta. '+proof(r),[i,...offsets([1,2,3,4])]);
   add(0,2,i,'A qual conceito corresponde a regra a seguir? '+truth,concept,others.map(x=>x[1]),proof(r));
   add(0,3,i,'Identifique a única associação correta entre tema e regra legal (revisão: '+concept+').',concept+' — '+truth,remote.map(x=>x[1]+' — '+x[3]),proof(r));
   add(1,0,i,scenario+' Considerados exclusivamente os fatos narrados, assinale a alternativa que enuncia o fundamento jurídico aplicável ao caso.',truth,[error,...remote.slice(0,3).map(x=>x[3])],proof(r));
   add(1,1,i,scenario+' Para fundamentar a solução do caso, é preciso delimitar o objeto da controvérsia. Qual dos temas a seguir incide diretamente na hipótese narrada?',concept,others.map(x=>x[1]),proof(r));
   add(1,2,i,scenario+' Ao examinar o caso, um servidor emitiu o seguinte parecer: “'+error+'” Assinale a alternativa que retifica o equívoco à luz do diploma indicado.',truth,others.map(x=>x[3]),'A premissa está incorreta. '+proof(r));
   const j=(i+2)%25,s=rows[j],pair=(a,b)=>'Caso I: '+a+' Caso II: '+b;
   add(1,3,i,'Duas consultas independentes foram submetidas à análise da autoridade competente.\nI. '+scenario+'\nII. '+s[4]+'\nAssinale a alternativa que, na ordem apresentada, indica a orientação jurídica pertinente a cada consulta, sem transpor a regra de uma situação para a outra.',
    pair(truth,s[2]),[pair(error,s[2]),pair(truth,s[3]),pair(error,s[3]),pair(s[2],truth)], 'I. '+proof(r)+'\nII. '+proof(s),[i,j]);
   // Larger sets, varied truth patterns and different formats; no fixed correct-letter bias.
   for(let v=0;v<4;v++){
    const size=[3,4,4,5][v],indices=offsets([[0,3,9],[0,2,11,17],[0,5,13,21],[0,4,8,12,19]][v]),full=(1<<size)-1;
    const mask=(i*7+v*11+3)%full+1; // at least one true; some all true
    const facts=indices.map(n=>rows[n]),labels=roman.slice(0,size);
    const invert=v===2,sequence=v===1||v===3,answerMask=invert?full^mask:mask;
    const label=m=>sequence?labels.map((_,k)=>m&(1<<k)?'V':'F').join(' – '):m===0?'Nenhuma.':m===full?'Todas.':'Apenas '+labels.filter((_,k)=>m&(1<<k)).join(', ')+'.';
    const wrong=examDistractors(answerMask,size,2,()=>((i+v*3)%25)/25).map(label);
    const stem='Considere as hipóteses independentes e as proposições jurídicas a seguir. Julgue a orientação apresentada para cada situação com fundamento no texto legal indicado.\n'+facts.map((x,k)=>labels[k]+'. '+(k<2?x[4]+' A respeito do tema, propôs-se a seguinte interpretação: “'+x[mask&(1<<k)?2:3]+'”':x[mask&(1<<k)?2:3])).join('\n')+'\n'+(sequence?'Assinale a sequência de verdadeiro (V) e falso (F).':invert?'Quais assertivas estão INCORRETAS?':'Quais assertivas estão corretas?');
    const explanation=facts.map((x,k)=>labels[k]+' — '+(mask&(1<<k)?'Verdadeira. ':'Falsa. ')+proof(x)).join('\n');
    add(2,v,i,stem,label(answerMask),wrong,explanation,indices);
   }
  });
 }
 if(out.length!==4200||new Set(out.map(q=>q.id)).size!==4200||new Set(out.map(q=>q.statement)).size!==4200)throw Error('Banco jurídico incompleto ou repetido');
 return out;
}

/* Curated, offline question bank. Stable IDs and add-only import semantics. */
const CATALOG_SOURCES={
 stf:'https://portal.stf.jus.br/jurisprudencia/',
 peStatute:'https://legislacao-sad.pe.gov.br/Legislacao/html/lei_6_783___16_10_1974.htm',
 cf:'https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html',
 un:'https://www.unicef.org/brazil/declaracao-universal-dos-direitos-humanos',
 pact:'https://www.planalto.gov.br/ccivil_03/decreto/d0678.htm',
 dh06:'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm',
 dh07:'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869compilado.htm',
 dh08:'https://www.planalto.gov.br/ccivil_03/leis/l9455.htm',
 dh09:'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm',
 dh10:'https://www.planalto.gov.br/ccivil_03/leis/l7716compilado.htm',
 dh11:'https://www.planalto.gov.br/ccivil_03/leis/l9605.htm',
 dh12:'https://www.planalto.gov.br/ccivil_03/leis/l8072.htm',
 dh13:'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm',
 dh14:'https://www.alepe.pe.gov.br/Flip/pubs/diario-oficial-2025-06-18/Flip.pdf',
 dh15:'https://www.planalto.gov.br/ccivil_03/leis/2003/l10.741compilado.htm',
 dh16:'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12852.htm',
 duarte:'https://pesquisaescolar.fundaj.gov.br/pt-br/artigo/duarte-coelho/',
 olinda:'https://www.gov.br/iphan/pt-br/superintendencias/pernambuco/patrimonio-mundial',
 nassau:'https://pesquisaescolar.fundaj.gov.br/pt-br/artigo/mauricio-de-nassau/',
 ponte:'https://pesquisaescolar.fundaj.gov.br/pt-br/artigo/ponte-da-boa-vista-recife-pe/',
 palmares:'https://pesquisaescolar.fundaj.gov.br/pt-br/artigo/quilombo-dos-palmares/',
 mascates:'https://pesquisaescolar.fundaj.gov.br/pt-br/artigo/bernardo-vieira-de-melo/',
 revolucao:'https://bndigital.bn.gov.br/exposicoes/pernambuco-1817-a-revolucao/introducao-revolucao-pernambuco/',
 bn:'https://bndigital.bn.gov.br/exposicoes/pernambuco-1817-a-revolucao/o-maligno-vapor-pernambucano/',
 governadores:'https://pesquisaescolar.fundaj.gov.br/pt-br/artigo/governadores-de-pernambuco-republica-1889-2011/',
 ligas:'https://pesquisaescolar.fundaj.gov.br/pt-br/artigo/francisco-juliao/',
 iphan:'https://www.gov.br/iphan/pt-br/superintendencias/pernambuco/patrimonio-imaterial',
 caboclo:'https://pesquisaescolar.fundaj.gov.br/pt-br/artigo/caboclo-de-lanca/',
 baquesolto:'https://sicg.iphan.gov.br/sicg/bemImaterial/rel/596/',
 baquevirado:'https://sicg.iphan.gov.br/sicg/bemImaterial/rel/605/',
 cert:'https://cartilha.cert.br/fasciculos/'
};
function catalogRows(text){return text.trim().split('\n').filter(Boolean).map(line=>line.split('|').map(x=>x.trim()))}
function catalogBuild(){
 const all=[];
 for(const [prefix,raw,extra] of [['pt',CATALOG_PT],['hi',CATALOG_HI],['rl',CATALOG_RL,logicGenerated()],['in',CATALOG_IN],['dc',CATALOG_DC],['dh',CATALOG_DH]]){
  const rows=[...catalogRows(raw),...(extra||[])];
  rows.forEach(([topicId,statement,correct,...rest],i)=>{
   const t=PMPE_TOPICS.find(x=>x.id===topicId),choices=[correct,...rest.slice(0,4)],explanation=rest[4];
   // Spread correct positions evenly, while keeping order stable across sessions.
   const at=(i*3+Math.floor(i/5))%5;
   const wrong=choices.slice(1); const shift=(Math.floor(i/3)%4);
   const shuffled=[...wrong.slice(shift),...wrong.slice(0,shift)];shuffled.splice(at,0,correct);
   const source=CATALOG_SOURCES[rest[5]||((prefix==='dc'||['dh03'].includes(topicId))?'cf':topicId==='dh04'?'un':topicId==='dh05'?'pact':topicId==='in03'||topicId==='in04'?'cert':topicId)]||'';
   const ref='sq-pmpe26-'+prefix+'-'+String(i+1).padStart(3,'0');
   all.push({catalogId:ref,topicId,group:t.group,id:ref,number:i+1,statement,alternatives:shuffled.map((content,j)=>({label:keys[j],content})),answer:keys[at],explanation,subject:t.subject,topic:t.title,board:'Autoral — treino PMPE',year:'2026',institution:'PM PE',position:'Soldado',sourceRef:'StudyQuest • '+ref,sourceUrl:source,type:'MC',difficulty:'Não classificada',classificationLocks:['subject','topic'],classification:{confidence:'curated',sources:{subject:'Catálogo do edital',topic:'Catálogo do edital'},needsReview:false}});
  });
 }
 return all;
}
// The original 300 IDs, content and answer positions are unchanged.
const PMPE_INITIAL_CATALOG=catalogBuild();
const EXPANSION_SOURCES={
 hi01:'duarte',hi02:'duarte',hi03:'olinda',hi04:'nassau',hi05:'revolucao',hi06:'governadores',hi07:'iphan',hi08:'baquevirado',
 in03:'cert',in04:'cert',dc01:'cf',dc02:'cf',dc03:'cf',dc04:'cf',dc05:'cf',dc06:'stf',
 dh02:'un',dh03:'cf',dh04:'un',dh05:'pact',dh14:'peStatute',dh18:'stf'
};
function practiceBlocks(raw=PMPE_PRACTICE){
 return raw.trim().split(/\n(?=\[[a-z]{2}\d{2}\])/).map(block=>{
  const [heading,...lines]=block.split('\n');
  return [heading.slice(1,-1),lines.filter(Boolean).map(line=>line.split('|').map(t=>t.trim()))];
 });
}
function expansionBuild(){
 const all=[];
 for(const [topicId,pairs] of practiceBlocks()){
  const t=PMPE_TOPICS.find(x=>x.id===topicId);if(!t||pairs.length!==10)throw Error('Bloco de questões inválido: '+topicId);
  pairs.forEach(([concept,description],i)=>{
   for(let direction=0;direction<2;direction++){
    // Two complementary retrieval directions: example -> concept and concept -> example.
    const col=direction,correct=pairs[i][col],choices=[1,3,5,7].map((offset,j)=>pairs[(i+offset+direction*2)%10][col]);
    // Offsets for direction 1 are 3,5,7,9; all unique and different from target.
    const at=(i*3+direction*2)%5;choices.splice(at,0,correct);
    const ref='sq-pmpe26-extra-'+topicId+'-'+String(i+1).padStart(2,'0')+'-'+(direction?'b':'a');
    const source=CATALOG_SOURCES[EXPANSION_SOURCES[topicId]||topicId]||'';
    const statement=direction?'Em '+t.title+', qual alternativa exemplifica ou descreve corretamente «'+concept+'»?':'Em '+t.title+', identifique o conceito ou item correspondente à situação: '+description;
    all.push({id:ref,catalogId:ref,topicId,group:t.group,number:301+all.length,statement,alternatives:choices.map((content,j)=>({label:keys[j],content})),answer:keys[at],explanation:concept+' — '+description,subject:t.subject,topic:t.title,subtopic:concept,board:'Autoral — treino PMPE',year:'2026',institution:'PM PE',position:'Soldado',sourceRef:'StudyQuest • prática conceitual • '+ref,sourceUrl:source,type:'MC',difficulty:'Não classificada',classificationLocks:['subject','topic','subtopic'],classification:{confidence:'curated',sources:{subject:'Catálogo do edital',topic:'Catálogo do edital',subtopic:'Objetivo de aprendizagem'},needsReview:false}});
   }
  });
 }
 return all;
}
const PMPE_EXPANSION=expansionBuild();
const PMPE_LEVEL_CATALOG=difficultyCatalogBuild();
const PMPE_LEGAL_CATALOG=legalCatalogBuild();
const PMPE_CLASSIFIED_CATALOG=[...PMPE_LEVEL_CATALOG,...PMPE_LEGAL_CATALOG];
const PMPE_CATALOG=[...PMPE_INITIAL_CATALOG,...PMPE_EXPANSION,...PMPE_CLASSIFIED_CATALOG];
function catalogCoverage(questions=S.questions){
 const counts=new Map(),available=new Map();
 for(const q of PMPE_CATALOG)available.set(q.topicId,(available.get(q.topicId)||0)+1);
 for(const q of questions){const t=pmpeTopic(q);if(t)counts.set(t.id,(counts.get(t.id)||0)+1)}
 return PMPE_TOPICS.map(t=>({...t,available:available.get(t.id)||0,owned:counts.get(t.id)||0}));
}
function catalogPlan(state,items){
 const known=new Map(state.questions.map(q=>[q.id,q])),byRef=new Map(state.questions.filter(q=>q.catalogId).map(q=>[q.catalogId,q])), exact=new Map();
 for(const q of state.questions){const stem=questionFingerprint(q);if(!stem)continue;const fp=stem+'|'+questionAnswerIdentity(q);if(!exact.has(fp))exact.set(fp,q)}
 const created=[],ids=[];
 for(const item of items){
  const fp=questionFingerprint(item);const existing=known.get(item.id)||byRef.get(item.catalogId)||(fp?exact.get(fp+'|'+questionAnswerIdentity(item)):null);
  if(existing){ids.push(existing.id);continue}
  const q=qBase({...structuredClone(item),sourceKind:'catalog'});created.push(q);ids.push(q.id);
 }
 return {created,ids:[...new Set(ids)]};
}
let catalogBusy=false;
function catalogModal(){
 const coverage=catalogCoverage(), groups=PMPE_GROUPS.map(([group])=>{
  const rows=coverage.filter(t=>t.group===group),pool=PMPE_CATALOG.filter(q=>q.group===group);
  const owned=rows.reduce((n,t)=>n+t.owned,0);
  const levels=EXAM_LEVELS.map(l=>pool.filter(q=>q.difficulty===l).length);
  return '<section class="panel stack"><div class="row between wrap-row"><h3>'+esc(group)+'</h3>'+btn('Adicionar '+pool.length,'catalog-add','plus','sm primary','data-id="'+esc(group)+'"')+'</div><small>'+pool.length+' prontas · '+levels[0]+' fáceis / '+levels[1]+' médias / '+levels[2]+' difíceis · '+owned+' no seu banco (classificação reconhecida)</small><details><summary>Ver cobertura dos assuntos do edital</summary>'+rows.map(t=>'<div class="row between wrap-row" style="padding:8px 0;border-bottom:1px solid var(--line)"><span>'+esc(t.title)+'</span><span class="muted">'+t.owned+' no banco · '+t.available+' prontas</span>'+(t.available?btn('Adicionar','catalog-topic','plus','sm','data-id="'+t.id+'"'):'')+'</div>').join('')+'</details></section>';
 });
 modal('Banco pronto — PMPE Soldado','<div class="stack"><p class="muted">6.240 questões autorais comentadas: 2.040 anteriores e 4.200 exercícios jurídicos (14 diplomas × 300). Os níveis são estimativas pedagógicas, não estatísticas da banca. Não são provas oficiais.</p><div class="row wrap-row">'+btn('Adicionar todas as 6.240 questões','catalog-add','plus','primary','data-id="all"')+btn('Adicionar 1.200 por assunto','catalog-add','plus','','data-id="expansion"')+btn('Adicionar 540 por nível','catalog-add','plus','','data-id="levels"')+btn('Simulado PMPE','exam-open','timer','primary')+'<a class="btn" href="'+PMPE_EDITAL+'" target="_blank" rel="noopener noreferrer">Consultar edital</a><a class="btn" href="https://www.institutoaocp.org.br/concursos/status/finalizados" target="_blank" rel="noopener noreferrer">Provas anteriores — AOCP</a></div><small>Localize a PMPE nos concursos anteriores da AOCP e baixe os cadernos/gabaritos quando disponíveis; use Importar PDF. O catálogo funciona sem internet após o aplicativo carregar. A edição AOCP 2 dos níveis médio e difícil tem IDs próprios. Ao adicioná-la, as questões anteriores continuam no banco. Repetir a mesma edição não duplica questões.</small>'+legalCatalogPanel()+groups.join('')+'</div>',true);
}
// Exact law and level selectors, not title substring matching.
function catalogSelection(which,topic=false){
 if(which==='legal')return {items:PMPE_LEGAL_CATALOG,name:'PMPE • Banco jurídico completo',key:'legal'};
 if(which.startsWith('legal:')){
  const parts=which.split(':'),pack=PMPE_LEGAL_RULES.find(p=>p[0]===parts[1]),level=parts.length===3?EXAM_LEVELS[Number(parts[2])]:null;
  if(!pack||parts.length>3||(parts.length===3&&(!/^[0-2]$/.test(parts[2])||!level)))return {items:[]};
  return {items:PMPE_LEGAL_CATALOG.filter(q=>q.legalPack===pack[0]&&(!level||q.difficulty===level)),name:'PMPE • '+pack[1]+(level?' • '+level:''),key:'legal-'+pack[0]+(level?'-'+parts[2]:'')};
 }
 const items=PMPE_CATALOG.filter(q=>which==='all'||(which==='levels'?q.catalogId.startsWith('sq-pmpe26-level-'):which==='expansion'?q.catalogId.startsWith('sq-pmpe26-extra-'):(topic?q.topicId===which:q.group===which)));
 if(!items.length)return {items:[]};
 const name='PMPE • '+(which==='all'?'Banco completo':which==='levels'?'Treino por dificuldade':which==='expansion'?'Banco complementar':topic?PMPE_TOPICS.find(t=>t.id===which).title:which);
 // Preserve the historical notebook keys for the six group buttons, even after additions.
 const original=PMPE_INITIAL_CATALOG.find(q=>q.group===which);
 const key=topic?which:['all','expansion','levels'].includes(which)?which:original.catalogId.split('-')[2];
 return {items,name,key};
}
function legalCatalogPanel(){
 const owned=new Set(S.questions.flatMap(q=>[q.id,q.catalogId]).filter(Boolean));
 return '<section class="panel stack"><div class="row between wrap-row"><h3>Bancos por lei e diploma jurídico</h3>'+btn('Adicionar 4.200','catalog-add','plus','sm primary','data-id="legal"')+'</div><small>100 fáceis, 100 médias e 100 difíceis por diploma. São 25 objetivos jurídicos por diploma, com quatro variações de exercício em cada nível. Gabarito comentado e artigo de referência; confira a legislação e a jurisprudência atualizadas. Lei Maria da Penha aparece uma só vez.</small><details open><summary>Selecionar lei e dificuldade</summary>'+PMPE_LEGAL_RULES.map(([pack,title])=>{
  const items=PMPE_LEGAL_CATALOG.filter(q=>q.legalPack===pack),total=items.filter(q=>owned.has(q.id)).length;
  return '<div class="stack" style="padding:12px 0;border-bottom:1px solid var(--line);gap:8px"><div class="row between wrap-row"><strong>'+esc(title)+'</strong><small>'+total+'/300 no banco · <a href="'+esc(items[0].sourceUrl)+'" target="_blank" rel="noopener noreferrer">Texto legal</a></small></div><div class="row wrap-row">'+btn('Todas (300)','catalog-add','plus','sm','data-id="legal:'+pack+'"')+EXAM_LEVELS.map((l,i)=>btn(l+' (100)','catalog-add','plus','sm','data-id="legal:'+pack+':'+i+'"')).join('')+'</div></div>';
 }).join('')+'</details></section>';
}
async function catalogAdd(which,topic=false){
 if(catalogBusy||!dbOK||cloudSwitching||cloudBusy||cloudConflict.length)return toast('Aguarde a sincronização ou resolva o conflito antes de adicionar.');
 const selection=catalogSelection(which,topic);if(!selection.items.length)return;
 const {items,name,key}=selection;
 const state=S,plan=catalogPlan(state,items);
 const notebookId='sq-pmpe26-notebook-'+key,existing=nbBy(notebookId);
 catalogBusy=true;const prevQ=state.questions,prevN=state.notebooks;
 state.questions=[...state.questions,...plan.created];
 const next=existing?{...existing,qids:[...new Set([...existing.qids,...plan.ids])]}:{id:notebookId,name,qids:plan.ids,createdAt:now(),type:'manual',catalog:true};
 state.notebooks=state.notebooks.some(n=>n.id===notebookId)?state.notebooks.map(n=>n.id===notebookId?next:n):[...state.notebooks,next];
 const wroteQ=state.questions,wroteN=state.notebooks;
 let ok=await save();catalogBusy=false;
 if(!ok){if(S===state){if(state.questions===wroteQ)state.questions=prevQ;if(state.notebooks===wroteN)state.notebooks=prevN;}return toast('Não foi possível salvar o catálogo. Tente novamente.')}
 if(S!==state)return;
 closeModal();go('notebooks');toast(plan.created.length+' novas questões adicionadas; '+plan.ids.length+' no caderno.');
}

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
function examEligible(q){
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
 const owned=state.questions||[],byId=new Map(owned.map(q=>[q.id,q])),byRef=new Map(owned.filter(q=>q.catalogId).map(q=>[q.catalogId,q])),exact=new Map(),conflict=new Set();
 for(const q of owned){const f=questionFingerprint(q);if(!f)continue;const prior=exact.get(f);if(prior&&questionAnswerIdentity(prior)!==questionAnswerIdentity(q))conflict.add(f);else if(!prior)exact.set(f,q)}
 const candidates=[],seen=new Set(),seenIds=new Set(),attempts=new Set((state.attempts||[]).map(a=>a.qid));
 function add(q,kind){
  const info=examEligible(q);if(!info||seenIds.has(q.id)||state.flags?.[q.id]?.qualityReport?.open)return;
  const f=questionFingerprint(q);if(f&&(seen.has(f)||conflict.has(f)))return;
  seenIds.add(q.id);if(f)seen.add(f);
  candidates.push({q,kind,...info,attempted:attempts.has(q.id),rank:random()});
 }
 if(source!=='catalog')for(const q of owned)add(q,'personal');
 if(source!=='personal')for(const item of PMPE_CLASSIFIED_CATALOG){
  const owner=byId.get(item.id)||byRef.get(item.catalogId)||exact.get(questionFingerprint(item));
  if(owner){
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
 if(!['mixed',...EXAM_LEVELS].includes(difficulty)||!['edital','historic'].includes(profile)||!['all','personal','catalog'].includes(config.source||'all')||(difficulty==='mixed'&&(weights.length!==3||weights.some(n=>!Number.isFinite(n)||n<0)||!weights.some(Boolean))))return {ok:false,error:'Configuração inválida.'};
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
    return (deficit>0?1000+deficit*15:0)+need-(avoid.has(c.q.id)?600:0)-repeated*110+(concept&&!subtopics.has(concept)?80:0)-(topicUses.get(c.t.id)||0)*25+(config.preferNew!==false&&!c.attempted?15:0)+(c.kind==='personal'&&/\bAOCP\b/i.test(c.q.board||'')?4:0)+c.rank;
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

// Complementos locais. A correção e a fonte permanecem no registro original.
const conceptRows=String.raw`Vigência e eficácia|vigencia|Vigência indica que a norma está em vigor. Eficácia jurídica diz respeito à sua capacidade de produzir efeitos. Verifique se a questão exige regulamentação para o exercício do direito.
Poder constituinte|poder constituinte|O originário cria uma ordem constitucional. O derivado atua dentro das competências e limites que a Constituição estabelece, como na aprovação de emendas.
Soberania e autonomia|soberania|Soberania é atributo da República Federativa do Brasil. Estados e municípios têm autonomia para se organizar dentro dos limites constitucionais.
Competência concorrente|competencia concorrente|No art. 24, a União estabelece normas gerais e os estados podem suplementá-las. Na falta de norma federal geral, os estados podem exercer competência plena para atender às suas peculiaridades.
Polícia ostensiva|policia ostensiva|O policiamento ostensivo se caracteriza pela presença identificável. O art. 144 atribui às polícias militares a polícia ostensiva e a preservação da ordem pública.
Flagrante|flagrante|A situação de flagrante envolve vínculo imediato com a infração, como presenciar alguém cometendo o fato. Distingue-se da prisão fundada em mandado judicial.
Presunção de inocência|presuncao de inocencia|Uma acusação ainda não é uma condenação definitiva. Separe a análise de culpa da possibilidade de medida cautelar.
Legalidade|principio da legalidade|Para o particular, a imposição de fazer ou deixar de fazer algo depende de lei. Para a Administração, pergunte qual norma autoriza a atuação do agente.
Maioria absoluta|maioria absoluta|Conte o total de membros, inclusive ausentes. Se a Casa tem 81 integrantes, a maioria absoluta exige 41 votos.
Imunidade parlamentar|imunidade parlamentar|A imunidade material protege opiniões, palavras e votos no exercício parlamentar. A formal envolve garantias processuais. Identifique se o caso trata da fala ou do procedimento.
Estado de defesa|estado de defesa|É medida constitucional excepcional para preservar ou restabelecer a ordem em locais restritos e determinados. A delimitação geográfica ajuda a reconhecer o instituto.
Princípio da impessoalidade|impessoalidade|A ação pública deve visar à finalidade pública. Usar a publicidade oficial como propaganda pessoal do agente contraria essa exigência.
Proporcionalidade inversa|inversamente proporcionais|Ao dobrar uma grandeza, a outra cai à metade. Exemplo com produtividade constante e tarefa divisível, duas equipes iguais fazem em três horas o que uma faz em seis.
Progressão aritmética|progressao aritmetica|A diferença entre termos consecutivos é constante. Em 4, 7, 10, a razão é 3. Para ir do primeiro ao décimo termo, some nove razões.
Progressão geométrica|progressao geometrica|Cada termo é obtido multiplicando o anterior pela razão. Em 3, 6, 12, a razão é 2 e o próximo termo é 24.
Firewall|firewall|Filtra o tráfego de rede de acordo com regras. Bloquear uma conexão é diferente de examinar um arquivo em busca de vírus.
Armazenamento em nuvem|armazenamento em nuvem|Arquivos ficam em servidores acessados pela rede. Se uma pasta é sincronizada, excluir um arquivo local pode excluir a cópia remota também.
Pronome relativo|pronome relativo|Retoma um antecedente e introduz uma oração. Em “o livro que li”, que retoma livro e funciona como objeto de li.
Voz passiva|voz passiva|O sujeito recebe a ação. Em “o edital foi publicado pela banca”, edital recebe a ação e a banca é o agente da passiva.
Participação nos resultados|participacao nos (?:lucros|resultados)|A parcela depende dos resultados da empresa. O art. 7º, XI, a desvincula da remuneração. A palavra “necessariamente” muda o sentido da assertiva.
Proteção do dirigente sindical|dirigente sindical|A proteção começa no registro da candidatura. Se eleito, mesmo como suplente, vai até um ano após o fim do mandato, ressalvada falta grave nos termos da lei.
Dupla nacionalidade|(?:adquire tambem a nacionalidade|dupla nacionalidade)|É ter vínculo de nacionalidade com dois países. Adquirir outra nacionalidade, por si só, não equivale a pedir expressamente a perda da brasileira.
Prisão provisória|prisao provisoria|É a privação da liberdade antes de uma condenação definitiva. Ao ler a questão, separe o período de recolhimento do período dos efeitos de eventual condenação.
Direito social|direitos? sociais?|São garantias ligadas às condições de vida, como moradia e alimentação. O art. 6º traz o rol geral e o art. 7º detalha garantias do trabalho.
Renda básica familiar|renda basica|É uma transferência de renda para brasileiros em vulnerabilidade social. A lei define o acesso. A palavra “permanente” qualifica o programa e não garante pagamento vitalício a cada família.
Desemprego involuntário|seguro.desemprego|O trabalhador perdeu o emprego sem escolher sair. Compare a dispensa sem justa causa com o pedido de demissão.
Trabalhador avulso|avulso|Presta serviços a diferentes tomadores por intermediação, sem vínculo permanente com eles. A CF assegura igualdade de direitos com quem possui vínculo permanente.
Trabalho noturno|noturn[ao]|A Constituição exige remuneração superior à diurna. A palavra “superior” por si só não fixa o dobro nem um percentual específico.
Dispensa arbitrária|despedida arbitraria|A proteção limita o poder de dispensar do empregador. A CF remete a disciplina à lei complementar e cita a indenização compensatória entre as medidas.
Indexador|indexador|É uma referência que reajusta outro valor automaticamente. Se uma taxa sempre sobe junto com o salário mínimo, ele funciona como indexador.
Remuneração variável|remuneracao variavel|O valor muda com a produção ou comissões. Na garantia do art. 7º, VII, um mês ruim não elimina o piso do salário mínimo.
Negociação coletiva|convencao coletiva|O acordo coletivo é negociado pelo sindicato profissional com empresa ou empresas. Na convenção, negociam os sindicatos das categorias profissional e econômica.
Irredutibilidade salarial|irredutibilidade|A regra protege contra redução salarial. Observe a ressalva constitucional para convenção ou acordo coletivo.
Jornada e transição|(?:jornada|transicao da ec 141)|Jornada indica quanto se trabalha por dia. A duração semanal soma os dias. Se houver regra de transição, localize primeiro a data pedida e só depois compare os limites.
Repouso remunerado|repouso|É descanso sem perda da remuneração. “Preferencialmente” indica prioridade para determinado dia, sem torná-lo o único permitido.
Revezamento|revezamento|A equipe alterna horários de trabalho, como manhã e noite. A continuidade da operação da empresa e a duração do turno individual são coisas diferentes.
Hora extra|(?:hora extra|servico extraordinario)|Some o adicional ao valor normal. Se a hora vale R$ 20 e o adicional é 50%, o acréscimo é R$ 10 e a hora total vale R$ 30.
Terço de férias|ferias|O terço é um acréscimo. Sobre R$ 1.500 de remuneração normal, são R$ 500 a mais, totalizando R$ 2.000.
Aviso prévio|aviso previo|É a comunicação antecipada do fim do contrato. Um prazo mínimo funciona como piso. A proporcionalidade ao tempo de serviço pode aumentar o prazo.
Assistência em creches|creches?|A garantia do trabalhador abrange filhos e dependentes desde o nascimento até cinco anos de idade. Observe se a alternativa exclui os dependentes.
Prescrição trabalhista|creditos trabalhistas|Separe dois relógios. Em regra, há até dois anos após o término para ajuizar a ação e o alcance dos créditos é de cinco anos contados para trás a partir do ajuizamento.
Aprendizagem|aprendiz|É formação profissional vinculada ao trabalho, admitida a partir dos 14 anos. A exceção de idade não libera trabalho noturno, perigoso ou insalubre a menores de 18.
Unicidade sindical|base territorial|A restrição recai sobre outra entidade da mesma categoria na mesma base territorial. Categorias diferentes podem ter sindicatos no mesmo município.
Liberdade sindical|(?:sindicatos?\b|fundacao de sindicato|liberdade sindical)|Registro é inscrição no órgão competente. Autorização prévia seria depender da permissão do Estado para fundar o sindicato. O art. 8º distingue os dois.
Greve|greve|É a paralisação coletiva para defender interesses dos trabalhadores. Separe quem decide a oportunidade da greve de quem define por lei as atividades essenciais.
Representação na empresa|entendimento direto|O representante facilita o diálogo com o empregador. “Mais de 200” começa em 201. Exatamente 200 fica fora desse requisito.
Brasileiro nato|nat[oa]s?|É quem tem nacionalidade originária. Também há hipóteses de nascimento no exterior. Confira a nacionalidade dos pais, o serviço ao Brasil, o registro e a via de residência com opção.
Naturalização|(?:naturaliza|estrangeiro reside no brasil)|É a aquisição posterior da nacionalidade. Na modalidade extraordinária, o tempo de residência sozinho não basta. Há também a exigência de requerimento e ausência de condenação penal.
Opção de nacionalidade|optar pela nacionalidade|Para filho de brasileiro nascido fora do país, distinga duas vias do art. 12, I, c. O registro em repartição brasileira competente é uma delas. A outra combina residência no Brasil e opção após a maioridade.
Idoneidade moral|idoneidade|É a aptidão avaliada pela conduta da pessoa. Na naturalização especial para originários de países de língua portuguesa, é requisito distinto do tempo de residência.
Reciprocidade|reciprocidade|É tratamento equivalente em sentido inverso. Na equiparação de portugueses, pergunte se Portugal também assegura direitos correspondentes aos brasileiros.
Cargo privativo|privativ[oa]s? de brasileir|A Constituição reserva alguns cargos a brasileiros natos. Diferencie ser senador de presidir o Senado. A reserva recai sobre a presidência da Casa.
Apatridia|apatrid|É ficar sem nacionalidade de nenhum Estado. Se alguém perder sua única nacionalidade, ficará apátrida. Isso explica a ressalva ao pedido expresso de perda.
Reaquisição|readquirir|É recuperar uma nacionalidade que se perdeu. A possibilidade de readquirir nos termos da lei não significa retorno automático.
Símbolos nacionais|simbolos|A bandeira, o hino, as armas e o selo representam a República. A existência de símbolos nacionais não impede símbolos próprios dos entes locais.
Idioma oficial|idioma oficial|É a língua que a Constituição reconhece oficialmente para a República. O reconhecimento do português não proíbe a existência de outras línguas no país.
Plebiscito e referendo|plebiscito|O plebiscito consulta antes da decisão. O referendo submete ao povo um ato já aprovado. Localize a consulta na linha do tempo.
Sufrágio|sufragio|É o direito de participar das decisões políticas. O voto é uma forma de exercê-lo e o escrutínio é o procedimento de votação e apuração.
Alistamento eleitoral|alistamento|É a inscrição como eleitor. Distingue-se do voto, que é o exercício da escolha, e da elegibilidade, que permite disputar um cargo.
Voto facultativo|facultativ[oa]s?|É permitido escolher se vai votar. Uma pessoa analfabeta pode votar, mas é inelegível. A possibilidade de escolher representantes não implica poder se candidatar.
Conscrito|conscrit|É quem foi convocado para o serviço militar obrigatório. A restrição ao alistamento eleitoral vale durante esse serviço e não alcança indistintamente todos os militares.
Elegibilidade|(?:elegibil|ineleg|inalistave)|É a aptidão para concorrer a um mandato. Verifique os requisitos positivos, como idade e domicílio eleitoral, e depois os impedimentos, chamados inelegibilidades.
Domicílio eleitoral|domicilio eleitoral|É o vínculo do eleitor com a localidade onde está inscrito. A circunscrição é o território da disputa, como o município na eleição para prefeito.
Idades eleitorais|(?:idade minima|cidadao alfabetizado de \d+ anos)|Agrupe os cargos. Presidente, vice e senador exigem 35 anos. Governador e vice, 30. Deputados, prefeito, vice e juiz de paz, 21. Vereador, 18.
Reeleição|reeleicao|É disputar de novo o mesmo cargo. Para chefes do Executivo, a regra permite um período consecutivo adicional. Concorrer a outro cargo exige examinar regras diferentes.
Desincompatibilização|(?:renunciar.{0,35}(?:cargo|mandato|eleicao|pleito)|governador pretende disputar)|É deixar uma função para poder disputar uma eleição. Para chefe do Executivo concorrer a outro cargo, o art. 14, § 6º, exige renúncia até seis meses antes do pleito.
Inelegibilidade reflexa|(?:parentesco|conjuge de prefeito)|É o impedimento ligado ao vínculo familiar com o chefe do Executivo. Confira o território, o grau de parentesco e se o parente já exerce mandato e busca reeleição.
Agregação militar|agrega(?:d|cao militar|cao pela)|O militar fica fora da escala numérica de seu quadro, conservando vínculo com a ativa. No caso eleitoral de quem tem mais de dez anos de serviço, a agregação antecede a eventual passagem à inatividade.
Diplomação|diploma[cç]|É o ato da Justiça Eleitoral que certifica o resultado para os eleitos. O voto acontece antes e a posse, quando se assume o cargo, vem depois.
Militar alistável|militar alistavel|É o militar que pode se inscrever como eleitor. Para a candidatura, compare o tempo de serviço. Com menos de dez anos deve afastar-se da atividade. Com mais de dez, aplica-se a agregação.
Impugnação de mandato|impugna|É a ação que questiona um mandato por abuso do poder econômico, corrupção ou fraude. O prazo constitucional de quinze dias começa na diplomação.
Segredo de justiça|segredo de justica|Restringe o acesso público ao processo. Na ação de impugnação de mandato, isso não elimina a responsabilidade por agir de forma temerária ou de má-fé.
Lei complementar|lei complementar|É a espécie de lei que a Constituição exige para certas matérias. Sua aprovação requer maioria absoluta, calculada sobre o total de membros da Casa.
Consulta popular local|(?:consultas? populares?|consulta concomitante)|A Câmara Municipal aprova os quesitos locais e os encaminha à Justiça Eleitoral. Diferencie o prazo de envio da consulta, realizada junto das eleições municipais.
Cassação de direitos políticos|cassacao|O art. 15 veda a cassação de direitos políticos. Perda e suspensão são categorias distintas, admitidas nas hipóteses constitucionais. A dívida civil comum não consta desse rol.
Trânsito em julgado|transitad|É quando já não cabe recurso contra a decisão. Prisão provisória e condenação definitiva são situações jurídicas diferentes.
Anterioridade eleitoral|processo eleitoral|Vigência é a entrada da lei no ordenamento. Aplicação é seu uso em uma eleição concreta. Uma mudança publicada oito meses antes do pleito pode estar vigente sem reger aquela eleição.
Habeas corpus|habeas corpus|Protege a liberdade de locomoção contra ameaça ou restrição ilegal. Pergunte se está em jogo a possibilidade de ir, vir ou permanecer.
Habeas data|habeas data|Permite conhecer ou corrigir dados da própria pessoa em registros governamentais ou públicos. Pedir informações gerais sobre uma obra pública tem outro objeto.
Mandado de injunção|injuncao|A falta de norma regulamentadora impede o exercício de um direito constitucional. O ponto decisivo é a omissão que inviabiliza o direito.
Mandado de segurança|mandado de seguranca|Protege direito líquido e certo diante de ilegalidade ou abuso de autoridade, quando não couber habeas corpus ou habeas data. Os fatos precisam ser demonstráveis de início.
Ação popular|acao popular|O cidadão pode pedir a anulação de ato lesivo, por exemplo, ao patrimônio público. Observe quem propõe a ação e qual bem está sendo protegido.
Contraditório|contraditorio|É poder conhecer e contestar o que foi apresentado no processo e influenciar a decisão. Ampla defesa trata dos meios disponíveis para se defender.
Inafiançável|inafiancavel|Impede a concessão de fiança. Imprescritível significa que a pretensão punitiva não se extingue pela passagem do tempo. São atributos distintos.
Crase|crase|É a fusão de dois sons de “a”. Em “vou à escola”, o verbo pede a preposição a e escola aceita artigo a. Compare com “vou ao colégio”.
Regência|regencia|É a relação entre um termo e seu complemento. Em “gosto de música”, o verbo gostar exige a preposição de.
Concordância|concordancia|O verbo acompanha o núcleo do sujeito. Em “a lista de nomes sumiu”, quem sumiu foi a lista, por isso o verbo fica no singular.
Coesão|coesao|São as ligações entre partes do texto. Em “Ana chegou e ela sorriu”, o pronome retoma Ana e evita repetir o nome.
Inferência|inferencia|É uma conclusão apoiada em pistas do texto. Uma rua molhada sugere chuva, mas não prova que choveu. Verifique o grau de certeza exigido.
Metáfora|metafora|Em “o tempo voa”, atribuímos ao tempo uma ação figurada. Compare com a comparação explícita “o tempo passa como um raio”.
Oração subordinada|subordinad|Depende de outra oração para exercer uma função. Em “espero que volte”, o trecho “que volte” completa o sentido de espero.
Predicativo|predicativo|É a característica atribuída ao sujeito ou ao objeto. Em “ela voltou cansada”, cansada descreve o estado dela ao voltar.
Adjunto adverbial|adjunto adverbial|Acrescenta circunstância. Em “chegou cedo”, cedo indica tempo. Pergunte quando, onde ou como ocorreu a ação.
Condicional|(?:proposicao condicional|condicional logica|tabela.verdade da condicional)|“Se P, então Q” só é falsa quando P ocorre e Q falha. Sua negação é “P e não Q”.
Equivalência lógica|equivalencia logica|Duas proposições equivalentes têm os mesmos valores em todas as linhas da tabela-verdade. Uma única linha diferente derruba a equivalência.
Negação lógica|negacao|Para negar “todos passaram”, basta “alguém não passou”. Dizer que ninguém passou é mais forte do que a negação exige.
Porcentagem|porcentagem|A base do cálculo importa. Aumentar 100 em 20% dá 120. Reduzir 120 em 20% dá 96, porque o segundo percentual usa outra base.
Razão e proporção|proporcao|Razão compara valores por divisão. Proporção iguala duas razões. Se três itens custam R$ 12, cada um custa R$ 4 e cinco custam R$ 20, mantido o preço unitário.
Probabilidade|probabilidade|Com resultados igualmente prováveis, divida os casos favoráveis pelos possíveis. Em um dado comum, sair par tem chance de 3 em 6.
RAID|raid|Combina discos para desempenho ou tolerância a falhas. RAID 0 distribui os dados e RAID 1 espelha. O espelhamento também replica exclusões, por isso ainda é preciso backup.
Backup incremental|incremental|Guarda mudanças desde o último backup da cadeia. O diferencial acumula mudanças desde o último completo. Compare quais cópias serão necessárias para restaurar os dados.
Phishing|phishing|É uma fraude por imitação. Uma mensagem pode copiar o visual de um banco para induzir a vítima a entregar dados. Confira o endereço por um canal conhecido.
Ransomware|ransomware|É um programa malicioso que bloqueia o acesso a dados ou sistemas para exigir resgate. Uma cópia isolada ajuda na recuperação.
DNS|dns|É o sistema que permite localizar registros associados a nomes de domínio, por exemplo o endereço IP de um site. O navegador usa essa informação para se conectar.
Memória RAM|ram|Mantém dados em uso e normalmente perde o conteúdo sem energia. O SSD conserva arquivos depois que o computador desliga.
Referência absoluta|referencia absoluta|Na planilha, $A$1 mantém coluna e linha ao copiar uma fórmula. Em $A1, só a coluna fica fixa.
Intranet|intranet|É uma rede de uso interno que emprega tecnologias da internet. O critério é quem tem acesso, mesmo quando se usa um navegador comum.
Capitania hereditária|capitanias? hereditarias?|A Coroa delegava a administração do território a donatários. A transmissão hereditária da função não tornava a capitania um país independente.
Guerra dos Mascates|mascates|O conflito opôs interesses da elite açucareira de Olinda e dos comerciantes do Recife. A autonomia municipal do Recife é uma pista importante.
Revolução Pernambucana|revolucao pernambucana|O movimento de 1817 instituiu um governo republicano provisório em Pernambuco. Diferencie-o da Confederação do Equador, ocorrida em 1824.
Confederação do Equador|confederacao do equador|Em 1824, o movimento contestou a centralização do poder no Primeiro Reinado e defendeu uma organização republicana e federativa.
Quilombo|quilombo|Comunidade formada em contextos de resistência à escravidão. Palmares reuniu vários núcleos chamados mocambos.
Direitos humanos|direitos humanos|Universalidade indica que os direitos pertencem a todas as pessoas. Indivisibilidade indica que os diferentes direitos devem ser protegidos em conjunto.
Medida protetiva|medida protetiva|Busca prevenir risco e proteger a vítima. A proibição de aproximação é exemplo de proteção que não equivale a uma condenação penal.
Ato infracional|ato infracional|É a conduta descrita como crime ou contravenção praticada por criança ou adolescente. A idade influencia quais medidas podem ser aplicadas.
Dolo e culpa|doloso|No dolo, a pessoa quer o resultado ou assume o risco de produzi-lo. Na culpa, o resultado decorre de imprudência, negligência ou imperícia.`.split('\n').map(row=>{
 const [name,...parts]=row.split('|'),text=parts.pop(),pattern=parts.join('|');
 return {name,text,match:new RegExp('\\b'+pattern+(pattern.endsWith('?')||pattern==='ram'||pattern==='dns'||pattern==='raid'?'\\b':''))};
});

function splitFirstDifference(answer,marked){
 if(!marked)return 0;
 const attempted=marked.split(' – ');
 return answer.split(' – ').findIndex((x,i)=>x!==attempted[i]);
}
function answerGuide(q,selected=q.selected){
 if(!q.answer||q.answer==='X'||q.keyIssue)return [];
 const opts=q.alternatives||q.cfChoices||[],option=k=>opts.find(a=>a.label===k)?.content||'';
 const answer=option(q.answer),marked=option(selected),out=[];
 const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ');
 const stem=norm(q.statement),summary=norm(q.explanation);
 const negative=/(?:assinale|marque|indique|identifi\w*)[^.!?]{0,95}\bincorret[ao]s?\b|\bexceto\b/.test(stem);
 if(!negative&&/^(?:[VF] – ){2,}[VF]$/.test(answer)){
  const items=answer.split(' – ').map((v,i)=>['I','II','III','IV','V','VI'][i]||i+1);
  const wrong=items.filter((_,i)=>answer.split(' – ')[i]==='F');
  if(wrong.length)out.push(['Itens falsos da sequência','Confira os itens '+wrong.join(', ')+'. Na correção, identifique a palavra que altera a regra em cada um.']);
 }
 if(negative)out.push(['Atenção ao comando','Procure a exceção ou o erro pedido. A alternativa do gabarito pode trazer uma afirmação falsa.']);
 if(marked&&answer&&selected!==q.answer){
  const sequence=/^(?:[VF]|\d+)(?:\s+[–-]\s+(?:[VF]|\d+)){2,}$/;
  const split=v=>v.split(/\s+[–-]\s+/);
  if(sequence.test(answer)&&sequence.test(marked)&&split(answer).length===split(marked).length){
   const chosen=split(marked);
   const diff=split(answer).map((v,i)=>chosen[i]===v?'':(['I','II','III','IV','V','VI'][i]||i+1)+' ('+chosen[i]+' → '+v+')').filter(Boolean);
   if(diff.length)out.push(['Onde você divergiu','Sua marcação → gabarito, por item. '+diff.join(', ')+'.']);
  }else if(q.type!=='TF')out.push(['Compare as alternativas','Você marcou '+selected+') '+marked+'\nGabarito '+q.answer+') '+answer]);
 }
 if(/relacione cada item em algarismos/.test(stem)){
  const links=String(q.explanation||'').split('\n').filter(x=>/^[IVX]+ → /.test(x));
  const first=splitFirstDifference(answer,marked);
  const pair=links[first]||links[0];
  if(pair)out.push(['Como conferir a associação', 'Comece pelo par '+pair+'. Elimine as sequências que colocam outro número nessa posição.']);
 }
 if(stem.includes('_____')&&answer.includes(' / ')){
  const pieces=answer.split(' / '),lines=q.statement.split('\n').filter(x=>x.includes('_____'));
  if(lines.length===pieces.length)out.push(['Leia com as lacunas preenchidas',lines.map((line,i)=>line.replace('_____',()=>pieces[i])).join('\n')]);
 }
 const seen=new Set();
 for(const text of [stem,norm(answer),summary,norm(marked)]){
  for(const row of conceptRows){
   if(!seen.has(row)&&row.match.test(text)){out.push([row.name,row.text]);seen.add(row)}
   if(seen.size===3)return out;
  }
 }
 return out;
}
function guideMarkup(q,selected){
 const rows=answerGuide(q,selected);
 return rows.length?'<section class="answer-guide"><strong>Entenda a questão</strong>'+rows.map(([name,text])=>'<p><b>'+esc(name)+'</b>'+esc(text)+'</p>').join('')+'</section>':'';
}

/* Local-only PDF rendering. Version-pinned vendor files are cached with the PWA.
   Uses original StudyQuest visuals; no official logos, answers never enter the exam PDF. */
const EXAM_PDF_DIR='./assets/exam-v1/';
let examPdfDeps=null;
function examLoadScript(url){
 return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=url;s.onload=resolve;s.onerror=()=>{s.remove();reject(Error('Não foi possível carregar o exportador PDF.'))};document.head.append(s)});
}
function examGetPdfDeps(){
 if(!examPdfDeps)examPdfDeps=(async()=>{
  if(!globalThis.PDFLib)await examLoadScript(EXAM_PDF_DIR+'pdf-lib.min.js');
  if(!globalThis.fontkit)await examLoadScript(EXAM_PDF_DIR+'fontkit.min.js');
  const buf=async file=>{const r=await fetch(EXAM_PDF_DIR+file);if(!r.ok)throw Error('Fonte do PDF indisponível');return new Uint8Array(await r.arrayBuffer())};
  const [regular,bold]=await Promise.all([buf('regular.ttf'),buf('bold.ttf')]);
  return {lib:globalThis.PDFLib,kit:globalThis.fontkit,regular,bold};
 })().catch(e=>{examPdfDeps=null;throw e});
 return examPdfDeps;
}
async function renderExamPdf(questions,meta,kind,deps){
 if(!questions.length||!['exam','key','sheet'].includes(kind))throw Error('Simulado vazio ou exportação inválida.');
 const {lib,kit,regular,bold}=deps,{PDFDocument,rgb}=lib,doc=await PDFDocument.create();
 doc.registerFontkit(kit);const normal=await doc.embedFont(regular,{subset:true}),strong=await doc.embedFont(bold,{subset:true});
 const chars=new Set(normal.getCharacterSet()),boldChars=new Set(strong.getCharacterSet());
 const W=595.28,H=841.89,M=42,G=20,CW=(W-2*M-G)/2;
 const navy=rgb(.09,.16,.22),green=rgb(.12,.40,.34),muted=rgb(.34,.39,.43),light=rgb(.88,.91,.90),paper=rgb(.97,.98,.97),black=rgb(.12,.16,.19),white=rgb(1,1,1);
 const title=meta.name||'Simulado PMPE',code=String(meta.code||'TREINO').slice(0,24);
 doc.setTitle(title+' — '+({exam:'Caderno de prova',key:'Gabarito comentado',sheet:'Cartão-resposta'}[kind]));
 doc.setAuthor('StudyQuest');doc.setSubject('Material de treino não oficial');
 function clean(s,font=normal){
  let str=String(s??'').normalize('NFC').replace(/\r\n?/g,'\n').replace(/\t/g,' ').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,'').replace(/\u00AD/g,'').replace(/[\u200B\u200C\u200D\uFEFF]/g,'');
  const set=font===strong?boldChars:chars;
  // Do not silently replace content or mathematical notation.
  for(const c of str)if(c!=='\n'&&!set.has(c.codePointAt(0)))throw Error('Caractere sem suporte na fonte PDF: '+c+'. Revise a questão antes de exportar.');
  return str;
 }
 function lines(s,font,size,width){
  const out=[];
  for(const part of clean(s,font).split('\n')){
   let line='';
   for(const word of part.trim().split(/\s+/).filter(Boolean)){
    const combined=line?line+' '+word:word;
    if(font.widthOfTextAtSize(combined,size)<=width){line=combined;continue}
    if(line){out.push(line);line=''}
    if(font.widthOfTextAtSize(word,size)<=width){line=word;continue}
    for(const ch of word){if(line&&font.widthOfTextAtSize(line+ch,size)>width){out.push(line);line=''}line+=ch}
   }
   out.push(line);
  }
  return out;
 }
 const newPage=()=>doc.addPage([W,H]);
 const txt=(p,s,x,y,font=normal,size=10,color=black)=>p.drawText(clean(s,font).replace(/\n/g,' '),{x,y,font,size,color});
 const rect=(p,x,y,width,height,fill=paper,border)=>p.drawRectangle({x,y,width,height,color:fill,...(border?{borderColor:border,borderWidth:.7}:{})});
 const rule=(p,x,y,w,color=light)=>p.drawLine({start:{x,y},end:{x:x+w,y},thickness:.7,color});
 function textLines(p,str,x,y,width,font=normal,size=10,leading=14,color=black){
  for(const line of lines(str,font,size,width)){txt(p,line,x,y,font,size,color);y-=leading}return y;
 }
 function header(p,label){
  rect(p,0,H-12,W,12,green);txt(p,'StudyQuest',M,H-38,strong,13,navy);
  txt(p,label,M,H-57,normal,9,muted);txt(p,code,W-M-normal.widthOfTextAtSize(code,9),H-38,normal,9,muted);rule(p,M,H-68,W-2*M);
 }
 const generic=!!meta.generic,groupFor=q=>generic?(q.subject||'Sem disciplina'):(pmpeTopic(q)?.group||q.group||q.subject||'Questões');
 const counts=new Map();for(const q of questions){const g=groupFor(q);counts.set(g,(counts.get(g)||0)+1)}
 const groups=generic?[...counts].map(([group,count])=>({group,count})):PMPE_GROUPS.map(([group])=>({group,count:counts.get(group)||0})).filter(r=>r.count);
 const keyLabel=q=>q.answer==='X'?'Anulada':q.answer&&q.alternatives.some(a=>a.label===q.answer&&a.content.trim())?q.answer:'Sem gabarito';
 function cover(){
  const p=newPage();
  rect(p,0,H-242,W,242,navy);rect(p,0,H-12,W,12,green);
  txt(p,'STUDYQUEST  /  PREPARAÇÃO PARA CONCURSOS',M,H-54,strong,10,white);
  txt(p,generic?'CADERNO PERSONALIZADO':'PMPE • SOLDADO',M,H-106,strong,generic?24:26,white);
  txt(p,generic?'Questões para estudo':'Simulado de treinamento',M,H-145,strong,22,white);
  if(generic){const t=lines(title,normal,11,W-2*M);t.slice(0,2).forEach((l,i)=>txt(p,l,M,H-175-i*13,normal,11,white))}else txt(p,'Inspirado no formato AOCP · Material não oficial',M,H-177,normal,11,white);
  txt(p,code,M,H-208,normal,11,white);
  let y=H-272;
  txt(p,'CANDIDATO(A)',M,y,strong,9,muted);rule(p,M,y-23,W-2*M,muted);
  y-=53;txt(p,'DATA',M,y,strong,9,muted);rule(p,M,y-22,180,muted);
  txt(p,'TEMPO SUGERIDO',M+230,y,strong,9,muted);txt(p,meta.minutes?meta.minutes+' minutos':'Livre',M+230,y-21,strong,14,navy);
  y-=59;txt(p,'COMPOSIÇÃO DA PROVA',M,y,strong,11,green);y-=23;
  for(const r of (generic?groups.slice(0,6):groups)){rect(p,M,y-8,W-2*M,25,paper);txt(p,generic?r.group.slice(0,65):r.group,M+10,y,strong,10,navy);txt(p,String(r.count),W-M-35,y,strong,10,navy);y-=28}
  if(generic&&groups.length>6){txt(p,'Mais '+(groups.length-6)+' disciplina(s)',M+10,y,strong,9,muted);y-=22}
  y-=2;txt(p,'TOTAL: '+questions.length+' QUESTÕES OBJETIVAS',M,y,strong,12,navy);y-=26;
  y=textLines(p,generic?'Treino personalizado • questões na ordem selecionada':'Nível: '+(meta.difficulty==='mixed'?'Misto (estimativa pedagógica)':meta.difficulty||'Variado')+' · '+(meta.profile==='historic'?'Perfil temático inspirado na prova anterior':'Distribuição de treino por edital'),M,y,W-2*M,normal,10,14,muted);
  y-=9;txt(p,'INSTRUÇÕES',M,y,strong,11,green);y-=18;
  for(const note of (generic?['Marque apenas uma opção por questão. Certo/Errado: A = Certo, B = Errado.','Gabarito separado; questões anuladas ou sem resposta não contam como erro.','Consulte o PDF original para mídias não anexadas.']:['Cada questão apresenta cinco alternativas, com uma resposta correta.','Marque apenas uma alternativa no cartão-resposta.','O gabarito é fornecido em arquivo separado.','Este caderno não é uma prova oficial e não inclui redação.']))y=textLines(p,'• '+note,M,y,W-2*M,normal,10,14)-4;
  return p;
 }
 function sheet(){
  let p,y;
  const per=60; // 3 blocks ×20; multiple pages for custom larger simulations.
  for(let base=0;base<questions.length;base+=per){
   p=newPage();header(p,'CARTÃO-RESPOSTA');txt(p,generic?'Marque uma alternativa por questão. C/E: A = Certo, B = Errado.':'Marque uma alternativa por questão.',M,H-94,normal,11);
   const blockW=(W-2*M-16)/3;
   for(let block=0;block<3;block++){
    const x=M+block*(blockW+8);y=H-136;
    rect(p,x,y-5,blockW,24,navy);txt(p,'Nº',x+6,y+3,strong,9,white);
    keys.forEach((k,j)=>txt(p,k,x+37+j*20,y+3,strong,9,white));
    for(let j=0;j<20;j++){
     const idx=base+block*20+j;if(idx>=questions.length)break;
     const yy=y-24-j*28;
     if(j%2===0)rect(p,x,yy-10,blockW,24,paper);
     txt(p,String(idx+1).padStart(2,'0'),x+7,yy,strong,10,navy);
     keys.forEach((label,k)=>{if(!generic||questions[idx].alternatives.some(a=>a.label===label&&a.content.trim()))p.drawCircle({x:x+40+k*20,y:yy+3,size:6,borderWidth:.8,borderColor:muted})});
    }
   }
   txt(p,'Identificação: ___________________________________________',M,75,normal,10,muted);
  }
 }
 let page=null,col=0,y=0;
 function nextColumn(label,first=false){
  if(!page||col===1||first){page=newPage();header(page,label);col=0;page.drawLine({start:{x:W/2,y:H-80},end:{x:W/2,y:55},thickness:.5,color:light})}else col=1;
  y=H-90;
 }
 const xCol=()=>M+col*(CW+G),bottom=59,lead=13,size=9.5;
 function groupLabel(s,label){
  let ls=lines(s,strong,10.1,CW-13);
  if(y-ls.length*13-38<bottom)nextColumn(label);
  rect(page,xCol(),y-ls.length*13-5,CW,ls.length*13+17,light);
  ls.forEach((l,i)=>txt(page,l,xCol()+6,y-i*13,strong,10.1,navy));y-=ls.length*13+19;
 }
 function drawRows(rows,label,num,im=null){
  let height=rows.reduce((n,r)=>n+(r.h||lead),0)+12;
  if((height<=H-90-bottom&&y-height<bottom)||y<bottom+55)nextColumn(label);
  let pos=0;
  for(const row of rows){
   if(y-(row.h||lead)<bottom){nextColumn(label);if(pos) {txt(page,'Questão '+num+' (continuação)',xCol(),y,strong,9,green);y-=17}}
   if(row.image&&im){if(y-im.height<bottom){nextColumn(label);txt(page,'Questão '+num+' (continuação)',xCol(),y,strong,9,green);y-=17}page.drawImage(im.img,{x:xCol(),y:y-im.height,width:im.width,height:im.height});y-=im.height+11;}
   else if(row.text!==undefined){txt(page,row.text,xCol()+(row.indent||0),y,row.font||normal,row.size||size,row.color||black);y-=row.h||lead}
   else y-=row.h||lead;
   pos++;
  }
  y-=3;if(y>bottom)rule(page,xCol(),y,CW);y-=11;
 }
 async function image(q){
  if(!q.image)return null;
  const data=q.image.slice(q.image.indexOf(',')+1);
  const img=await (/^data:image\/png/i.test(q.image)?doc.embedPng(data):doc.embedJpg(data));
  const scale=Math.min(1,CW/img.width,180/img.height);return {img,width:img.width*scale,height:img.height*scale};
 }
 function wrapRows(str,font=normal,s=size,indent=0,color=black){
  return lines(str,font,s,CW-indent).map(text=>({text,font,size:s,indent,color,h:lead}));
 }
 async function content(isKey){
  const label=isKey?'GABARITO COMENTADO':'CADERNO DE QUESTÕES';
  nextColumn(label,true);let group='';
  for(let i=0;i<questions.length;i++){
   const q=questions[i],g=groupFor(q);
   const isNewGroup=g!==group;
   const num=i+1,rows=[{text:'QUESTÃO '+String(num).padStart(2,'0')+(isKey?'  •  '+keyLabel(q):''),font:strong,size:10,color:green,h:17}];
   let im=null;
   if(isKey){
    const answer=q.alternatives.find(a=>a.label===q.answer);
    rows.push(...wrapRows('Resposta: '+(answer?.content||'—'),strong,9.3),{h:5},...wrapRows(q.explanation||'Comentário não disponível nesta questão.'));
    for(const [term,description] of answerGuide(q,null))rows.push({h:4},...wrapRows(term,strong,9.3),...wrapRows(description));
   }else{
    rows.push(...wrapRows(q.statement),{h:4});
    im=await image(q);if(im)rows.push({image:true,h:im.height+11});
    for(const opt of q.alternatives.filter(a=>a.content.trim()))rows.push(...wrapRows(opt.label+') '+opt.content,normal,size,4),{h:3});
   }
   if(isNewGroup){
    const headH=lines(g,strong,10.1,CW-13).length*13+19,questionH=rows.reduce((n,r)=>n+(r.h||lead),0)+12;
    if(y-headH-Math.min(questionH,140)<bottom||(questionH+headH<=H-90-bottom&&y-headH-questionH<bottom))nextColumn(label);
    group=g;groupLabel(g,label);
   }
   drawRows(rows,label,num,im);
  }
 }
 if(kind==='exam'){cover();await content(false);if(meta.includeSheet!==false)sheet()}
 if(kind==='sheet')sheet();
 if(kind==='key'){
  for(let base=0;base<questions.length;base+=100){
   const p=newPage();header(p,'GABARITO • USO APÓS A PROVA');
   let yy=H-102;txt(p,'Respostas corretas',M,yy,strong,17,navy);yy-=30;
   const cell=(W-2*M)/5;
   for(let i=base;i<Math.min(base+100,questions.length);i++){
    const j=i-base,x=M+(j%5)*cell,y0=yy-Math.floor(j/5)*29;rect(p,x+1,y0-9,cell-3,25,paper);txt(p,String(i+1).padStart(2,'0')+'  '+keyLabel(questions[i]),x+10,y0,strong,11,navy);
   }
  }
  await content(true);
 }
 doc.getPages().forEach((p,i)=>{rule(p,M,42,W-2*M);txt(p,'StudyQuest · Treino não oficial',M,25,normal,8,muted);const pg=(i+1)+' / '+doc.getPageCount();txt(p,pg,W-M-normal.widthOfTextAtSize(pg,8),25,normal,8,muted)});
 return doc.save();
}
function examDownload(bytes,file){
 const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})),a=document.createElement('a');
 a.href=url;a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}

/* Generated draft is account-scoped and contains a fixed ordered snapshot.
   PDF export does not change question data. Saving adds only the chosen missing questions. */
let examDraft=null,examBusy=false,examPdfBusy=false;
function examConfigDefault(){return {counts:[10,10,10,10,10,10],difficulty:'mixed',profile:'edital',source:'all',minutes:240,mix:[3,5,2],preferNew:true,includeSheet:true,adaptWeak:false}}
function examStateValid(d){return !!d&&d.state===S&&d.epoch===(typeof cloudEpoch==='undefined'?0:cloudEpoch)&&!cloudSwitching}
function examForm(config=examConfigDefault()){
 examDraft=null;
 modal('Gerador de simulados — PMPE / AOCP','<div class="stack"><p class="muted">Modelo de treinamento do Edital 001/2026: 60 questões, 10 por grupo, cinco alternativas. No catálogo autoral, o nível médio combina aplicação e interpretação no estilo AOCP. O difícil exige um passo adicional ou distinções mais sutis. Níveis estimados, sem calibração oficial. O edital prevê cinco horas para a prova objetiva e redação em conjunto; o tempo sugerido aqui é ajustável. <a href="'+PMPE_EDITAL+'" target="_blank" rel="noopener noreferrer">Edital</a> · <a href="https://blog.projetobravo.com.br/analise-prova-pmpe-soldado-2024/" target="_blank" rel="noopener noreferrer">Análise da prova de 2024</a>.</p><form id="exam-form" class="stack"><div class="grid two mobile-stack">'+select('Dificuldade','difficulty',config.difficulty,[['mixed','Mista — fácil, média e difícil'],...EXAM_LEVELS])+select('Perfil de conteúdo','profile',config.profile,[['edital','Edital — variedade por assunto'],['historic','Inspirado na prova de 2024 — distribuição aproximada']])+select('Origem de questões','source',config.source,[['all','Banco pronto + minhas questões'],['catalog','Banco pronto por dificuldade'],['personal','Somente minhas questões classificadas']])+input('Tempo limite em minutos (0 = livre)','minutes',config.minutes,'','number','min="0" max="600" step="1" required')+'</div><section class="panel stack"><div class="row between wrap-row"><h3>Quantidade por disciplina</h3><span class="muted">Padrão: 60 questões</span></div><div class="grid two mobile-stack">'+PMPE_GROUPS.map(([g],i)=>input(g,'count'+i,config.counts[i],'','number','min="0" max="100" step="1" required')).join('')+'</div><small>Altere as quantidades para personalizar. Limite: 180 questões. Os blocos permanecerão na ordem das disciplinas do edital.</small></section><section class="panel stack"><h3>Proporção do modo misto</h3><div class="grid three mobile-stack">'+EXAM_LEVELS.map((l,i)=>input(l+' (peso)','mix'+i,config.mix[i],'','number','min="0" max="100" step="1" required')).join('')+'</div><small>Por padrão, 30% fáceis, 50% médias e 20% difíceis. Os pesos são convertidos em cotas inteiras por disciplina. Só são usados no modo misto.</small></section><label class="check"><input type="checkbox" name="preferNew" '+(config.preferNew?'checked':'')+'> Priorizar questões ainda não resolvidas</label><label class="check"><input type="checkbox" name="adaptWeak" '+(config.adaptWeak?'checked':'')+'> Priorizar meus assuntos fracos dentro das cotas do edital</label><label class="check"><input type="checkbox" name="includeSheet" '+(config.includeSheet?'checked':'')+'> Incluir cartão-resposta em branco no PDF da prova</label><small>Somente questões A–E com gabarito válido, matéria/assunto e dificuldade definidos. Importe ou classifique as suas questões para usá-las nesta seleção. A geração ainda não altera o seu banco.</small><button type="submit" class="btn primary">'+ico('timer')+' Gerar simulado</button></form></div>',true);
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
 modal('Simulado pronto — '+n+' questões','<div class="stack"><div class="row between wrap-row"><div><h3>'+esc(d.meta.name)+'</h3><small>'+esc(p.profile==='historic'?'Perfil temático aproximado de 2024':'Distribuição por edital')+' · '+(d.meta.minutes?d.meta.minutes+' minutos':'Sem limite')+'</small></div>'+btn('Gerar outro','exam-regenerate','timer','sm')+'</div><div class="grid three mobile-stack">'+EXAM_LEVELS.map((l,i)=>'<div class="panel small"><small>'+l+'</small><h2>'+levels[i]+'</h2></div>').join('')+'</div><div class="table-wrap"><table><thead><tr><th>Grupo</th><th>Fácil</th><th>Média</th><th>Difícil</th><th>Total</th></tr></thead><tbody>'+p.rows.filter(r=>r.count).map(r=>'<tr><td>'+esc(r.group)+'</td>'+r.levels.map(x=>'<td>'+x+'</td>').join('')+'<td>'+r.count+'</td></tr>').join('')+'</tbody></table></div>'+(p.deviations.length?'<div class="notice"><p><strong>Ajustes nos temas:</strong></p><ul>'+p.deviations.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>':'')+(p.profile==='historic'?'<details><summary>Ver distribuição temática planejada / obtida</summary>'+p.rows.filter(r=>r.count).map(r=>'<div style="margin:10px 0"><strong>'+esc(r.group)+'</strong>'+r.buckets.map(b=>'<div class="row between"><small>'+esc(b.label)+'</small><small>'+b.actual+' / '+b.target+'</small></div>').join('')+'</div>').join('')+'</details>':'')+'<small>A ordem das questões será a mesma no PDF, no cartão-resposta, no gabarito e na sessão iniciada por aqui. '+d.plan.catalogIds.length+' questões prontas ainda não estão no seu banco; ao salvar ou iniciar, serão adicionadas somente as necessárias.</small><section class="panel stack"><h3>Exportação em PDF</h3><div class="row wrap-row">'+btn('Caderno de prova','exam-pdf','download','primary','data-id="exam"')+btn('Cartão-resposta','exam-pdf','download','','data-id="sheet"')+btn('Gabarito comentado','exam-pdf','download','','data-id="key"')+'</div><small>Os arquivos são gerados localmente, sem enviar suas questões a serviços externos. O gabarito fica em arquivo separado.</small></section><div class="row wrap-row">'+btn('Iniciar simulado','exam-start','timer','primary')+btn('Preencher gabarito direto','exam-sheet','check')+btn('Salvar caderno','exam-save','book')+btn('Alterar configuração','exam-edit','back','ghost')+'</div></div>',true);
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
 const state=S,known=new Map(state.questions.map(q=>[q.id,q])),refs=new Map(state.questions.filter(q=>q.catalogId).map(q=>[q.catalogId,q]));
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
 examBusy=true;state.questions=[...state.questions,...created];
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
  if(questions.some(q=>!q||!examEligible(q)))return toast('O caderno contém questões removidas ou sem gabarito, dificuldade ou classificação válida.');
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
 const qs=n.qids.map(qBy);if(qs.some(q=>!q||!examEligible(q)))return toast('Revise as questões indisponíveis ou alteradas antes de iniciar.');
 startSession(n.qids.slice(),n.name,mode,n.exam.minutes||0);
}
function examStateReady(){if(!dbOK||cloudSwitching||cloudBusy||cloudConflict.length){toast('Aguarde a sincronização.');return false}return true}

const ROUTES={content:'Flashcards de conteúdo',vertical:'Lei Seca Verticalizada',guide:'Método de estudo',mastery:'Mapa de domínio',reverse:'Estudo Reverso',recall:'Flashcards de acertos',dashboard:'Visão geral',bank:'Banco de questões',notebooks:'Meus cadernos',import:'Importar questões',errors:'Caderno de erros',reviews:'Revisões',stats:'Desempenho',settings:'Configurações',plan:'Plano de estudo',syllabus:'Edital / assuntos',quality:'Qualidade',laws:'Legislação',flashcards:'Flashcards',study:'Resolução',results:'Resultado'};
let route='dashboard', filters={}, bankPage=0, lastResults=null, mobileOpen=false, modalType='', modalQ=null;
const navGroups=[['Estudo',[['dashboard','dashboard'],['mastery','chart'],['plan','target'],['reverse','book'],['vertical','file'],['content','book'],['guide','calendar'],['bank','bank'],['notebooks','book'],['syllabus','clipboard'],['laws','file'],['import','upload']]],['Acompanhamento',[['errors','error'],['flashcards','book'],['reviews','calendar'],['stats','chart'],['quality','flag']]],['Sistema',[['settings','settings']]]];
function go(r){if((draft?.busy||batchImport?.busy)&&r!=='import'){return toast('Aguarde a extração do PDF.')}if(route==='import'&&draft&&!draft.busy){applyDraftFields()}if(r==='recall'&&route!=='recall'&&typeof recallView!=='undefined')recallView={};if(r==='quality'&&route!=='quality'&&typeof learningQuality!=='undefined')learningQuality=null;route=r;mobileOpen=false;closeModal();render();window.scrollTo(0,0)}
function pageHead(title,description,actions=''){return '<div class="page-head"><div><h1>'+esc(title)+'</h1><p>'+esc(description)+'</p></div><div class="row wrap-row">'+actions+'</div></div>'}
function sidebar(){const e=errorCounts().pending,dueCount=S.questions.filter(q=>pmpeRecommended(q)&&reviewDue(q.id)).length;return '<aside class="sidebar '+(mobileOpen?'open':'')+'"><div class="brand"><div class="brand-mark">S<span style="font-size:12px;margin-left:-1px">Q</span></div><div><div class="brand-title">StudyQuest</div><small>StudyQuest 1.4.6</small></div></div>'+btn('','toggle-menu','close','ghost icon mobile-close','aria-label="Fechar menu"')+navGroups.map(([label,items])=>'<div class="nav-group"><div class="nav-label">'+label+'</div>'+items.map(([r,icon])=>'<button class="nav '+(route===r?'active':'')+'" data-action="nav" data-route="'+r+'" title="'+ROUTES[r]+'">'+ico(icon)+'<span>'+ROUTES[r]+'</span>'+(r==='errors'&&e?'<span class="count">'+e+'</span>':'')+(r==='reviews'&&dueCount?'<span class="count">'+dueCount+'</span>':'')+'</button>').join('')+'</div>').join('')+'<div class="sidebar-bottom">'+(typeof sqCloudIndicator==='function'?sqCloudIndicator():'<div class="local-status"><div class="dot"></div><div><strong style="font-size:12px">Modo local</strong><small style="display:block">'+(dbOK?'Dados no dispositivo':'Sem persistência')+'</small></div></div>')+'<div class="profile"><div class="avatar">'+esc((S.profile.name||'E').slice(0,1).toUpperCase())+'</div><div><strong>'+esc(S.profile.name||'Estudante')+'</strong><small>'+(typeof cloudSession!=='undefined'&&cloudSession?'Conta conectada':'Perfil local')+'</small></div></div></div></aside>'}
function render(){if(typeof learningResetUi==='function')learningResetUi();document.documentElement.dataset.theme=S.profile.theme==='light'?'light':'dark';let html=({content:()=>contentPage(),vertical:()=>verticalPage(),guide:()=>contentGuide(),mastery:()=>masteryPage(),reverse:()=>reverseHome(),recall:()=>recallPage(),dashboard:dashboardPage,bank:bankView,notebooks:notebooksPage,import:importPage,errors:errorsPage,reviews:reviewsPage,stats:()=>statsPage()+(typeof learningWeekPanel==='function'?'<div style="margin-top:16px">'+learningWeekPanel()+learningErrorReasonPanel()+'</div>':''),settings:()=>settingsPage()+(typeof learningInstallPanel==='function'?learningInstallPanel():''),plan:()=>learningPlanPage(),syllabus:()=>learningSyllabusPage(),quality:()=>learningQualityPageView(),laws:()=>learningLawsPage(),flashcards:()=>learningFlashcardsPage(),study:studyPage,results:resultsPage}[route]||dashboardPage)();$('#app').innerHTML='<div class="shell">'+sidebar()+'<main class="main"><header class="topbar"><div class="row">'+btn('','toggle-menu','menu','ghost icon mobile-menu','aria-label="Abrir menu"')+'<span class="crumb">Seu painel <span class="dim"> / </span> '+esc(ROUTES[route])+'</span></div><div class="top-right">'+(typeof sqAccountButton==='function'?sqAccountButton():'')+btn('','theme',S.profile.theme==='light'?'moon':'sun','ghost icon','title="Alternar tema" aria-label="Alternar tema"')+btn('Importar questões','nav-import','upload','primary','aria-label="Importar questões"')+'</div></header><section class="page">'+html+'</section></main></div>';if(route==='import'&&draft&&!draft.busy)openDraftPreview();if(route==='study')updateClock()}
function stat(label,value,icon,caption){return '<div class="panel stat"><div class="row between"><span class="stat-label">'+esc(label)+'</span>'+ico(icon)+'</div><div class="stat-val">'+esc(value)+'</div><small>'+esc(caption)+'</small></div>'}
function performanceGroups(field){const g=Object.create(null),byId=new Map(S.questions.map(q=>[q.id,q]));for(const a of S.attempts){const q=byId.get(a.qid);if(!q||a.correct===null)continue;const name=field==='topic'?(q.subject?q.subject+' / ':'')+(q.topic||'Sem assunto'):(q[field]||'Sem disciplina');(g[name]??=[]).push(a)}return Object.entries(g).map(([name,arr])=>({name,...score(arr)})).sort((a,b)=>b.total-a.total)}
function groupBars(groups){return groups.length?groups.map(o=>'<div class="chart-row"><div class="row between"><strong class="wrap">'+esc(o.name)+'</strong><span class="muted bar-label">'+o.rate+'% · '+o.c+'/'+(o.c+o.w)+'</span></div><div class="progress"><span style="width:'+o.rate+'%;'+(o.rate<60?'background:var(--warn)':'')+'"></span></div></div>').join(''):empty('Ainda sem dados','As estatísticas por disciplina aparecem após suas primeiras respostas com gabarito.')}
function dashboardPage(){let index=attemptHistoryIndex(S.attempts),total=S.questions.length,solved=S.questions.filter(q=>index.has(q.id)).length,sc=score(),due=S.questions.filter(q=>pmpeRecommended(q)&&reviewDue(q.id)).length,err=errorCounts(S,index).pending,first=(S.profile.name||'Estudante').trim().split(' ')[0];let recent=S.notebooks.slice(-3).reverse();return pageHead('Olá, '+first+'!','Acompanhe seus estudos e escolha o próximo passo.',btn('Simulado PMPE / AOCP','exam-open','timer','primary'))+(typeof contentDashboard==='function'?contentDashboard():'')+(typeof learningDashboardCard==='function'?learningDashboardCard()+(typeof recallSuggestion==='function'?recallSuggestion():''):'')+'<div class="hero"><div class="hero-copy">'+tag('ESTUDO OFFLINE','good')+'<h2>'+(S.session?'Continue de onde parou':total?'Pratique com o seu próprio banco':'Seu banco de questões começa aqui')+'</h2><p>'+(S.session?'Sua sessão continua salva para você retomar.':total?'Resolva questões importadas, acompanhe seus erros e evolua no seu ritmo.':'Importe provas em PDF ou experimente um caderno com questões de demonstração.')+'</p><div class="row wrap-row">'+(S.session?btn('Retomar sessão','resume','arrow','primary'):total?btn('Resolver questões','start-bank','arrow','primary'):btn('Importar minha primeira prova','nav-import','upload','primary'))+(!total?btn('Experimentar demonstração','demo','book'):'')+'</div></div><div class="hero-art" aria-hidden="true"><svg viewBox="0 0 180 110" fill="none"><path d="M21 25h58c13 0 17 9 17 20v52c-4-8-12-13-23-13H21z" fill="currentColor" opacity=".12" stroke="currentColor" stroke-width="1.5"/><path d="M159 25h-45c-12 0-18 8-18 20v52c4-8 12-13 23-13h40z" fill="currentColor" opacity=".1" stroke="currentColor" stroke-width="1.5"/><path d="M36 41h38m-38 13h31m-31 13h38m42-26h28m-28 13h28m-28 13h18" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".65"/><circle cx="149" cy="17" r="16" fill="var(--accent)"/><path d="m142 17 5 5 9-10" stroke="var(--accent-ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div><div class="grid four">'+stat('Questões no banco',total,'bank',S.documents.length+' PDFs importados')+stat('Resolvidas',solved,'clipboard',total?pct(solved,total)+'% do banco':'Comece um caderno')+stat('Taxa de acertos',sc.c+sc.w?sc.rate+'%':'—','target',sc.c+' acertos · '+sc.w+' erros')+stat('Revisões para hoje',due,'calendar',due?'Revisões pendentes':'Tudo em dia')+'</div><div class="grid dashboard-main"><section class="panel"><div class="section-title"><div><h2>Desempenho por disciplina</h2><p>Respostas corrigidas em todas as sessões</p></div>'+btn('Ver detalhes','nav-stats','arrow','ghost sm')+'</div>'+groupBars(performanceGroups('subject').slice(0,5))+'</section><section class="panel"><div class="section-title"><h2>Seu próximo passo</h2></div><div class="quick-card"><div class="icon-sq">'+ico('error')+'</div><div><strong>Caderno de erros</strong><small>'+err+' questões para reforçar</small></div>'+btn('','nav-errors','arrow','ghost icon','aria-label="Abrir caderno de erros"')+'</div><div class="quick-card"><div class="icon-sq">'+ico('calendar')+'</div><div><strong>Fila de revisões</strong><small>'+due+' questões vencidas ou para hoje</small></div>'+btn('','nav-reviews','arrow','ghost icon','aria-label="Abrir revisões"')+'</div><div class="quick-card"><div class="icon-sq">'+ico('upload')+'</div><div><strong>Importar questões</strong><small>Provas e gabaritos em PDF</small></div>'+btn('','nav-import','arrow','ghost icon','aria-label="Importar"')+'</div></section></div><div class="panel" style="margin-top:16px"><div class="section-title"><h2>Cadernos recentes</h2>'+btn('Ver todos','nav-notebooks','arrow','ghost sm')+'</div>'+(recent.length?'<div class="grid three mobile-stack">'+recent.map(n=>notebookCard(n,true,index)).join('')+'</div>':empty('Nenhum caderno ainda','Cadernos são criados automaticamente ao publicar um PDF ou a partir dos filtros do banco.','nav-import','Importar PDF'))+'</div>'}
function filterSelect(label,key,values){return select(label,key,filters[key]||'',[['','Todos'],...values],'data-filter="'+key+'"')}
const statuses=[['','Todos'],['new','Não resolvidas'],['correct','Acertadas'],['wrong','Erradas'],['doubt','Com dúvida'],['ungraded','Sem correção']];
function classificationSummary(qs,expanded=false){
 if(!qs.length)return '';
 let groups=classificationCounts(qs),classified=qs.filter(q=>q.subject).length,topics=new Set(qs.filter(q=>q.topic).map(q=>q.subject+' / '+q.topic)),subs=new Set(qs.filter(q=>q.subtopic).map(q=>q.subject+' / '+q.topic+' / '+q.subtopic));
 let detail=groups.map(o=>{let questions=qs.filter(q=>(q.subject||'Sem disciplina')===o.name),topicMap=new Map();
  for(let q of questions){let topic=q.topic||'Sem assunto',sub=q.subtopic||'Sem subassunto';let bucket=topicMap.get(topic)||{count:0,sub:new Map()};bucket.count++;bucket.sub.set(sub,(bucket.sub.get(sub)||0)+1);topicMap.set(topic,bucket)}
  return '<details '+(groups.length===1?'open':'')+'><summary style="cursor:pointer"><strong>'+esc(o.name)+'</strong> <small>· '+o.count+' questões</small></summary><div style="padding:6px 0 6px 15px" class="stack">'+[...topicMap].sort((a,b)=>b[1].count-a[1].count).map(([topic,bucket])=>'<div><div class="row between"><span>'+esc(topic)+'</span><small>'+bucket.count+'</small></div><div style="padding:4px 0 4px 14px">'+[...bucket.sub].sort((a,b)=>b[1]-a[1]).map(([sub,n])=>'<div class="row between"><small>'+esc(sub)+'</small><small>'+n+'</small></div>').join('')+'</div></div>').join('')+'</div></details>'
 }).join('');
 return '<details class="panel small" '+(expanded?'open':'')+'><summary style="cursor:pointer"><strong>Organização por matéria</strong> <span class="muted">· '+classified+'/'+qs.length+' com disciplina · '+topics.size+' assuntos · '+subs.size+' subassuntos</span></summary><div class="stack" style="margin-top:12px">'+detail+'</div></details>';
}
function filterPanel(){let choices=k=>{let set=S.questions;if(k==='topic'||k==='subtopic')set=filterQuestions({subject:filters.subject||''},set);if(k==='subtopic')set=filterQuestions({topic:filters.topic||''},set);let names=[...new Set(set.map(q=>String(q[k]||'')).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR',{numeric:true}));if(['subject','topic','subtopic'].includes(k)&&set.some(q=>!String(q[k]||'').trim()))names.push(['__missing__','Sem classificação']);return names;};return '<div class="panel stack" style="margin-bottom:16px"><div class="row between"><h2>'+ico('filter')+' Filtros</h2>'+btn('Limpar filtros','clear-filters','','ghost sm')+'</div><div class="filters"><label class="field wide"><span>Pesquisar questão</span><div class="search-field">'+ico('search')+'<input id="bank-search" placeholder="Buscar por palavras, assunto, artigo ou número…" value="'+esc(filters.search||'')+'"></div></label>'+filterSelect('Disciplina','subject',choices('subject'))+filterSelect('Assunto','topic',choices('topic'))+filterSelect('Subassunto','subtopic',choices('subtopic'))+filterSelect('Banca','board',choices('board'))+filterSelect('Ano','year',choices('year'))+filterSelect('Dificuldade','difficulty',difficulties)+select('Status','status',filters.status||'',statuses,'data-filter="status"')+select('PDF de origem','documentId',filters.documentId||'',[['','Todos'],...S.documents.map(d=>[d.id,d.title||d.name])],'data-filter="documentId"')+(typeof learningLegalPack==='function'?select('Lei / diploma','legalPack',filters.legalPack||'',[['','Todos'],...PMPE_LEGAL_RULES.map(p=>[p[0],p[1]])],'data-filter="legalPack"')+input('Artigo (número)','article',filters.article||'','Ex.: 5','text','data-filter="article" inputmode="numeric" maxlength="5"'):'')+'</div></div>'}
function qPreview(q,extra=''){return '<article class="panel q-preview"><div class="row between wrap-row"><div class="row wrap-row"><strong>'+esc(qTitle(q))+'</strong>'+qStatus(q)+(mark(q.id).doubt?tag('Dúvida','warn'):'')+'</div>'+btn('Editar','edit-q','edit','ghost sm','data-id="'+esc(q.id)+'"')+(typeof learningReportModal==='function'?btn('Sinalizar','learn-report','flag','ghost sm','data-id="'+esc(q.id)+'"'):'')+'</div><div class="row wrap-row">'+labels(q)+'</div>'+(typeof extra==='string'?extra:'')+'<div class="statement-preview">'+esc(q.statement)+'</div><div class="q-footer"><small>'+(q.answer==='X'?'Anulada':q.answer?'Gabarito cadastrado':'Sem gabarito')+(q.documentId?' · PDF p. '+q.page:'')+'</small>'+btn('Resolver','single','arrow','sm','data-id="'+esc(q.id)+'"')+'</div></article>'}
function bankView(){let qs=filterQuestions(filters),count=qs.length,max=Math.max(1,Math.ceil(count/12));bankPage=Math.min(bankPage,max-1);return pageHead('Banco de questões','Organize, filtre e resolva questões de todas as suas importações.',btn('Simulado PMPE / AOCP','exam-open','timer','primary')+btn('Banco pronto','catalog','book','primary')+btn('Classificar existentes','classify-existing','filter','',S.questions.some(missingClass)?'':'disabled')+btn('Nova questão','new-q','plus')+btn('Criar caderno','make-filter','book','primary',''+(!count?'disabled':'')))+(typeof reviewStatusPanel==='function'?reviewStatusPanel():'')+filterPanel()+(S.questions.length?'<div style="margin-bottom:13px">'+classificationSummary(qs)+'</div>':'')+'<div class="row between wrap-row" style="margin-bottom:13px"><span class="muted"><strong class="accent">'+count+'</strong> questão(ões) encontrada(s)</span>'+'<div class="row wrap-row">'+btn('Exportar filtradas','export-question-pack','download','sm',count?'':'disabled')+(typeof learningPdfModal==='function'?btn('PDF filtradas','learn-pdf-open','download','sm',count?'':'disabled'):'')+btn('Simulado misto','start-mixed','timer','sm',count?'':'disabled')+btn('Resolver filtradas','start-filter','arrow','primary sm',count?'':'disabled')+'</div>'+'</div><div class="q-list">'+(count?qs.slice(bankPage*12,bankPage*12+12).map(qPreview).join(''):empty('Nenhuma questão encontrada','Importe um PDF, adicione uma questão manualmente ou altere os filtros.','nav-import','Importar PDF'))+'</div>'+(max>1?'<div class="pagination">'+btn('Anterior','bank-prev','back','sm',bankPage===0?'disabled':'')+'<small>Página '+(bankPage+1)+' de '+max+'</small>'+btn('Próxima','bank-next','arrow','sm',bankPage>=max-1?'disabled':'')+'</div>':'')}
function notebookCard(n,compact=false,index=attemptHistoryIndex(S.attempts)){
 const qs=notebookIds(n),done=qs.filter(qid=>index.has(qid)).length,isErrors=n.type==='errors',pending=isErrors?qs.filter(qid=>isErrorPending(qid,index,S.flags)).length:0;
 return '<article class="panel small notebook-card" style="'+(compact?'background:var(--bg)':'')+'"><div class="row between"><div class="nb-icon">'+ico(isErrors?'error':n.type==='pdf'?'file':n.type==='filter'?'filter':'book')+'</div>'+tag(isErrors?'Erros · dinâmico':n.type==='pdf'?'PDF':n.type==='filter'?'Dinâmico':n.type==='demo'?'Exemplo':'Personalizado')+'</div><div><h3 class="wrap">'+esc(n.name)+'</h3><small>'+qs.length+' questões · '+(isErrors?pending+' pendentes':done+' resolvidas')+'</small></div>'+
 (isErrors?'<small>Atualizado conforme os filtros e as tentativas.</small>':'<div><div class="row between"><small>Progresso</small><small>'+pct(done,qs.length)+'%</small></div><div class="progress" style="margin-top:6px"><span style="width:'+pct(done,qs.length)+'%"></span></div></div>')+
 '<div class="nb-btns">'+btn('Estudar','start-nb','arrow','primary sm','data-id="'+esc(n.id)+'" '+(qs.length?'':'disabled'))+(n.exam?btn('Simular','exam-nb-start','timer','sm','data-id="'+esc(n.id)+'" data-mode="sim"')+btn('Cartão-resposta','exam-nb-start','check','sm','data-id="'+esc(n.id)+'" data-mode="sheet"')+btn('PDF','exam-nb-export','download','sm','data-id="'+esc(n.id)+'"'):btn('Simular','sim-nb','timer','sm','data-id="'+esc(n.id)+'" '+(qs.length?'':'disabled'))+(typeof learningPdfModal==='function'?btn('PDF','learn-pdf-open','download','sm','data-id="'+esc(n.id)+'" '+(qs.length?'':'disabled')):''))+(!compact?btn('','delete-nb','trash','ghost icon sm','data-id="'+esc(n.id)+'" aria-label="Excluir caderno"'):'')+'</div></article>';
}
function notebooksPage(){const index=attemptHistoryIndex(S.attempts);return pageHead('Meus cadernos','Suas provas importadas e listas personalizadas.',btn('Simulado PMPE / AOCP','exam-open','timer','primary')+btn('Criar por filtros','nav-bank','filter')+btn('Importar questões','nav-import','upload','primary'))+(S.notebooks.length?'<div class="grid three mobile-stack">'+S.notebooks.slice().reverse().map(n=>notebookCard(n,false,index)).join('')+'</div>':'<div class="panel">'+empty('Você ainda não tem cadernos','Importe sua primeira prova ou use o caderno de demonstração para experimentar.','nav-import','Importar PDF')+'<div style="text-align:center">'+btn('Carregar demonstração','demo','book','ghost')+'</div></div>')}
let errorFilters={},errorPage=0,errorFilterEpoch=null;
function syncErrorFilters(){
 const epoch=typeof cloudEpoch==='undefined'?0:cloudEpoch;
 if(errorFilterEpoch!==epoch){errorFilters={};errorPage=0;errorFilterEpoch=epoch}
}
function errorSelect(label,key,values,initial=''){
 return select(label,key,errorFilters[key]||initial,values,'data-error-filter="'+key+'"');
}
function errorFilterChoices(k,qs){
 let vals=[...new Set(qs.map(q=>String(q[k]||'').trim()))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 return [['','Todos'],...vals.map(v=>v?[v,v]:['__missing__',k==='subject'?'Sem disciplina':k==='topic'?'Sem assunto':k==='subtopic'?'Sem subassunto':'Não classificada'])];
}
function errorRowTitle(row){
 if(!row.group)return '';
 return errorFilters.group==='day'&&/^\d{4}-\d{2}-\d{2}$/.test(row.group)?dateLabel(row.group):row.group;
}
function errorFilterPanel(){
 let qs=S.questions.filter(q=>!errorFilters.subject||(errorFilters.subject==='__missing__'?!String(q.subject||'').trim():q.subject===errorFilters.subject));
 let subs=qs.filter(q=>!errorFilters.topic||(errorFilters.topic==='__missing__'?!String(q.topic||'').trim():q.topic===errorFilters.topic));
 const source=S.notebooks.filter(n=>n.type!=='errors').map(n=>[n.id,n.name]);
 if(errorFilters.notebook&&!source.some(([v])=>v===errorFilters.notebook))source.push([errorFilters.notebook,'Caderno removido']);
 return '<section class="panel stack" style="margin-bottom:16px"><div class="row between wrap-row"><h2>Organizar seus erros</h2>'+btn('Limpar filtros','errors-clear','filter','ghost sm')+'</div><div class="filters">'+
 errorSelect('Mostrar','mode',[['pending','Pendentes (erros e dúvidas)'],['history','Todos os erros anteriores'],['recovered','Erros já recuperados'],['doubt','Somente dúvidas']],'pending')+
 errorSelect('Período','period',[['all','Todos os dias'],['today','Hoje'],['yesterday','Ontem'],['7','Últimos 7 dias'],['30','Últimos 30 dias'],['custom','Escolher datas']],'all')+
 errorSelect('Disciplina','subject',errorFilterChoices('subject',S.questions))+
 (errorFilters.period==='custom'?input('De','from',errorFilters.from||'','','date','data-error-filter="from"')+input('Até','to',errorFilters.to||'','','date','data-error-filter="to"'):'')+
 errorSelect('Assunto','topic',errorFilterChoices('topic',qs))+
 errorSelect('Subassunto','subtopic',errorFilterChoices('subtopic',subs))+
 errorSelect('Pertence ao caderno','notebook',[['','Todos os cadernos'],...source])+
 errorSelect('Dificuldade','difficulty',errorFilterChoices('difficulty',S.questions))+
 (typeof SQ1_REASONS!=='undefined'?errorSelect('Motivo do erro','reason',[['','Todos'],['guess','Acerto no chute'],['none','Sem classificação'],...SQ1_REASONS.slice(1)]):'')+
 errorSelect('Reincidência','minErrors',[['','Qualquer quantidade'],['2','2 ou mais erros'],['3','3 ou mais erros'],['5','5 ou mais erros']])+
 errorSelect('Agrupar por','group',[['none','Sem agrupamento'],['day','Dia do erro'],['subject','Disciplina'],['topic','Disciplina e assunto']],'none')+
 errorSelect('Ordenar','sort',[['repeat','Mais erros primeiro'],['recent','Mais recentes primeiro']],'repeat')+
 '</div><small>O período considera a data das tentativas erradas (ou da dúvida marcada). No agrupamento por dia, cada questão aparece uma vez, na sua ocorrência mais recente no período.</small></section>';
}
function errorsPage(){
 syncErrorFilters();const index=attemptHistoryIndex(S.attempts),counts=errorCounts(S,index),rows=errorRows(errorFilters,S,index),max=Math.max(1,Math.ceil(rows.length/12));errorPage=Math.max(0,Math.min(errorPage,max-1));
 let previous=null;const groups=new Map();for(const row of rows)if(row.group)groups.set(row.group,(groups.get(row.group)||0)+1);
 const cards=rows.slice(errorPage*12,errorPage*12+12).map(row=>{
  let heading=row.group&&row.group!==previous?'<div class="row between wrap-row" style="margin:8px 2px"><h3>'+esc(errorRowTitle(row))+'</h3><small>'+groups.get(row.group)+' questões</small></div>':'';previous=row.group;
  const detail='<div class="row wrap-row">'+tag(row.pending?'Pendente':'Recuperada',row.pending?'warn':'good')+tag(row.wrong+' erro(s) no histórico',row.wrong>=2?'bad':'')+(row.date?tag('Data: '+dateLabel(row.date)):'')+(row.matchWrong!==row.wrong?tag(row.matchWrong+' erro(s) no período'):'')+(typeof learningReasonModal==='function'&&row.wrong?btn('Motivo do erro','learn-error-reason','flag','sm','data-id="'+esc(row.q.id)+'"'):'')+'</div>';
  const h=index.get(row.q.id),miss=h?.reverseMiss;
  return heading+qPreview(row.q,detail+(h?.graded?.guessed?tag('Acerto no Chute','warn'):'')+(miss?.reverseNote?'<div class="pre"><strong>Pegadinha · </strong>'+esc(miss.reverseNote)+'</div>':''));
 }).join('');
 return pageHead('Caderno de erros','Seus erros entram automaticamente aqui. Escolha o que revisar e acompanhe sua evolução.',(typeof learningReasonModal==='function'?btn('Flashcards filtrados','rev-filtered','book'):'')+btn('Salvar caderno de erros','errors-save','book','',rows.length?'':'disabled')+btn('Refazer filtradas','start-errors','arrow','primary',rows.length?'':'disabled'))+
 '<div class="grid three mobile-stack" style="margin-bottom:16px">'+stat('Pendentes',counts.pending,'error','Erros e dúvidas atuais')+stat('Recuperadas',counts.recovered,'check','Erros anteriores superados')+stat('Reincidentes',counts.repeated,'target','Pendentes com 2 ou mais erros')+'</div>'+
 errorFilterPanel()+'<div class="row between wrap-row" style="margin-bottom:12px"><strong>'+rows.length+' questão(ões) encontrada(s)</strong><small>O acerto retira um erro da fila atual; retire a dúvida manualmente. O histórico permanece.</small></div>'+
 '<div class="q-list">'+(cards||'<div class="panel">'+empty('Nenhuma questão nesta seleção','Altere os filtros ou continue respondendo questões. Seus erros anteriores não foram apagados.')+'</div>')+'</div>'+
 (max>1?'<div class="pagination">'+btn('Anterior','errors-prev','back','sm',errorPage?'':'disabled')+'<small>Página '+(errorPage+1)+' de '+max+'</small>'+btn('Próxima','errors-next','arrow','sm',errorPage<max-1?'':'disabled')+'</div>':'');
}
function saveErrorsModal(){
 syncErrorFilters();const rows=errorRows(errorFilters);if(!rows.length)return toast('Não há questões para salvar.');
 const title=['Erros',errorFilters.subject==='__missing__'?'Sem disciplina':errorFilters.subject,errorFilters.topic==='__missing__'?'Sem assunto':errorFilters.topic,errorFilters.period==='today'?'Hoje':errorFilters.period==='yesterday'?'Ontem':errorFilters.period==='custom'?[errorFilters.from,errorFilters.to].filter(Boolean).map(dateLabel).join(' a '):errorFilters.period==='7'?'Últimos 7 dias':errorFilters.period==='30'?'Últimos 30 dias':''].filter(Boolean).join(' · ');
 const selected={...errorFilters};delete selected.group;
 // A saved notebook keeps the relative period if chosen; exact dates stay fixed.
 modal('Salvar caderno de erros','<form id="error-nb-form" class="stack">'+input('Nome','name',title,'','text','required maxlength="120"')+'<p class="muted">'+rows.length+' questões correspondem aos filtros.</p><label class="check-label"><input type="checkbox" name="dynamic" checked> Atualizar automaticamente conforme os filtros e seu histórico</label><small>Hoje e últimos dias acompanham o calendário. Para um dia fixo, escolha datas. A lista fixa mantém a seleção atual, sem copiar questões.</small><button class="btn primary" type="submit">'+ico('check')+' Criar caderno</button></form>');
 $('#error-nb-form')._errorFilters=selected;
}

let scheduledReviewFilter='due';
function reviewsPage(){let qs=S.questions.filter(q=>S.reviews[q.id]).sort((a,b)=>S.reviews[a.id].due.localeCompare(S.reviews[b.id].due)),focus=qs.filter(q=>pmpeRecommended(q)),due=focus.filter(q=>reviewDue(q.id)),wrong=qs.filter(q=>status(q.id)==='wrong'),shown=scheduledReviewFilter==='all'?qs:scheduledReviewFilter==='wrong'?wrong:scheduledReviewFilter==='due'?due:focus.filter(q=>S.reviews[q.id].due===scheduledReviewFilter);return pageHead('Revisões espaçadas','As pendências do dia seguem o foco do plano; Todas do banco mantém acesso às complementares.',btn('Revisar pendentes','start-reviews','calendar','primary',due.length?'':'disabled'))+'<div class="grid two" style="margin-bottom:16px">'+stat('Pendentes para hoje',due.length,'calendar','Inclui revisões atrasadas')+stat('Agendadas',focus.length-due.length,'clock','Próximas revisões')+'</div>'+(typeof reviewWeek==='function'?reviewWeek(focus):'')+'<div class="row wrap-row" style="margin-bottom:12px">'+[['due','Pendentes ('+due.length+')'],['wrong','Agendadas com erro ('+wrong.length+')'],['all','Todas do banco ('+qs.length+')']].map(([mode,label])=>btn(label,'review-filter','calendar',scheduledReviewFilter===mode?'primary sm':'sm','data-mode="'+mode+'"')).join('')+'</div><div class="q-list">'+(shown.length?shown.map(q=>'<div class="panel q-preview"><div class="row between wrap-row"><div class="row wrap-row">'+tag(reviewDue(q.id)?'Pendente':'Agendada',reviewDue(q.id)?'warn':'')+'<strong>'+dateLabel(S.reviews[q.id].due)+'</strong></div>'+btn('Remover','remove-review','trash','ghost sm','data-id="'+esc(q.id)+'"')+'</div><div class="statement-preview">'+esc(q.statement)+'</div><div class="row between"><small>'+esc(q.subject||'Sem disciplina')+' · intervalo de '+S.reviews[q.id].days+' dia(s)</small>'+btn('Revisar','review-one','arrow','sm','data-id="'+esc(q.id)+'"')+'</div></div>').join(''):'<div class="panel">'+empty('Nenhuma revisão neste filtro','Agende questões durante a resolução ou veja todas as revisões.')+'</div>')+'</div>'}
function statsPage(){let index=attemptHistoryIndex(S.attempts),sc=score(),solved=S.questions.filter(q=>index.has(q.id)).length,subjects=performanceGroups('subject'),topics=performanceGroups('topic'),sorted=subjects.slice().sort((a,b)=>b.rate-a.rate),recent=S.attempts.slice(-8).reverse();return pageHead('Desempenho','Acompanhe seus acertos, identifique pontos fracos e planeje revisões.')+'<div class="grid four" style="margin-bottom:16px">'+stat('Taxa de acertos',sc.c+sc.w?sc.rate+'%':'—','target',(sc.c+sc.w)+' respostas corrigidas')+stat('Acertos',sc.c,'check','Todas as tentativas')+stat('Erros',sc.w,'error','Todas as tentativas')+stat('Questões únicas',solved,'bank',S.attempts.length+' tentativas · '+sc.u+' sem correção')+'</div><div class="grid two mobile-stack"><div class="panel"><h2>Por disciplina</h2>'+groupBars(subjects)+'</div><div class="panel"><h2>Por assunto</h2>'+groupBars(topics)+'</div></div>'+(sorted.length?'<div class="grid two mobile-stack" style="margin-top:16px"><div class="panel"><small>Melhor desempenho registrado</small><h2 class="good wrap">'+esc(sorted[0].name)+'</h2><p>'+sorted[0].rate+'% · '+sorted[0].total+' respostas corrigidas</p></div><div class="panel"><small>Prioridade de reforço</small><h2 class="wrap" style="color:var(--warn)">'+esc(sorted.at(-1).name)+'</h2><p>'+sorted.at(-1).rate+'% · '+sorted.at(-1).total+' respostas corrigidas</p></div></div>':'')+'<div class="panel" style="margin-top:16px"><h2>Últimas tentativas</h2>'+(recent.length?'<div class="table-wrap"><table><thead><tr><th>Questão</th><th>Disciplina</th><th>Data</th><th>Resultado</th></tr></thead><tbody>'+recent.map(a=>{let q=qBy(a.qid);return '<tr><td>'+esc(q?qTitle(q):'Questão')+'</td><td>'+esc(q?.subject||'—')+'</td><td>'+dateLabel(a.at)+'</td><td>'+tag(a.correct===true?'Acerto':a.correct===false?'Erro':'Sem correção',a.correct===true?'good':a.correct===false?'bad':'')+'</td></tr>'}).join('')+'</tbody></table></div>':empty('Sem tentativas','Resolva um caderno para começar a acompanhar seu progresso.'))+'</div>'}
function settingsPage(){return pageHead('Configurações','Personalize sua experiência e proteja seus dados locais.')+(typeof sqAccountPanel==='function'?sqAccountPanel():'')+'<div class="grid two mobile-stack"><section class="panel stack"><h2>Perfil e aparência</h2><form id="prefs-form" class="stack">'+input('Nome do perfil','name',S.profile.name,'Seu nome')+select('Tema','theme',S.profile.theme,[['dark','Escuro'],['light','Claro']])+input('Intervalos de revisão em dias','intervals',S.profile.intervals.join(', '),'1, 7, 14, 30')+'<small>Separe intervalos por vírgulas. A cada acerto na revisão, o próximo intervalo aumenta.</small><button class="btn primary" type="submit">'+ico('check')+' Salvar preferências</button></form></section><section class="panel stack"><h2>Backup e restauração</h2><p class="muted">O backup inclui questões, cadernos, histórico, anotações e PDFs originais armazenados. Guarde o arquivo em uma pasta segura.</p>'+btn('Exportar backup completo','export','download','primary full')+'<label class="btn full" style="cursor:pointer;position:relative">'+ico('upload')+' Restaurar backup<input type="file" id="restore-file" accept=".json,application/json" style="position:absolute;inset:0;opacity:0;cursor:pointer"></label><div class="callout">'+ico('info')+'<span>Use o mesmo endereço do site e perfil do navegador. Limpar os dados do navegador pode apagar alterações ainda não sincronizadas. Exporte um backup regularmente.</span></div></section></div>'+(typeof reviewSettings==='function'?reviewSettings():'')+'<div class="panel stack" style="margin-top:16px"><h2>Sobre a versão 1.4</h2><p class="muted">Aplicativo com IndexedDB e PDF.js integrados. O modo local não envia PDFs; ao entrar em uma conta, questões, histórico e arquivos são sincronizados com o Supabase. OCR local em português com correção assistida e revisão. Prepare o motor para utilizá-lo sem internet. Sem IA externa. Fórmulas e gráficos podem ser consultados no original ou anexados como imagem.</p>'+btn('Preparar OCR offline (4,4 MB)','ocr-prepare','download','sm')+'<div class="row wrap-row">'+tag('Offline','good')+tag('Versão 1.4')+tag('Banco local')+'</div></div>'}
function importPage(){
 const batchPanel=batchSummaryMarkup();
 if(batchImport?.busy)return pageHead('Importar questões','Processando os PDFs localmente, um por vez.')+batchPanel;
 if(batchImport&&!draft?.questions.length)return pageHead('Importação múltipla','Nenhum PDF disponível para revisão.')+batchPanel;
 if(draft?.busy)return batchPanel+pageHead('Importar questões','A extração acontece no dispositivo. Ao publicar em uma conta, os dados podem ser sincronizados.')+'<div class="panel stack"><div class="row"><div class="spinner"></div><h2>'+esc(draft.status||'Salvando caderno…')+'</h2></div><div class="progress"><span id="import-progress" style="width:'+(draft.progress||0)+'%"></span></div><small id="import-progress-text">Aguarde o processamento.</small><p class="muted wrap">'+esc(draft.file?.name||draft.name)+'</p>'+(typeof ocrImportController!=='undefined'&&ocrImportController?btn('Cancelar processamento','ocr-cancel','close','sm'):'')+'</div>';
 if(draft){
  const pendingIndices=draftPendingIndices(),visible=draftVisibleIndices();
  if(draft.pendingOnly&&!visible.length)return pageHead('Revisar importação','Não há questões com pendências neste arquivo.',batchImport?'':btn('Cancelar','cancel-draft','close')+btn('Publicar caderno','publish','check','primary'))+batchPanel+'<div class="panel stack">'+empty('Tudo em dia','Nenhuma pendência detectada. Isso não substitui a conferência do material original.')+btn('Mostrar todas as questões','draft-filter-all','book','primary')+'</div>';
  if(!visible.includes(draft.idx)){draft.idx=visible.find(i=>i>draft.idx)??visible[0];draft.originalPage=draft.questions[draft.idx].page;}
  const reasons=draftReviewReasons(draft.questions[draft.idx],draft,draft.idx);
  const position=visible.indexOf(draft.idx);
  let q=draft.questions[draft.idx],answered=draft.questions.filter(x=>x.answer).length,invalid=draft.questions.filter(x=>!smartAssessment(x)).length,pending=pendingIndices.length,dup=draft.duplicates||{exact:0,conflict:0,items:[]},match=dup.items[draft.idx],isPDF=draft.sourceKind==='pdf';
  const diagnostics='<div class="grid four import-diagnostics"><div class="panel small"><small>Detectadas</small><h2>'+draft.questions.length+'</h2></div><div class="panel small"><small>Com gabarito</small><h2 class="good">'+answered+'</h2></div><div class="panel small"><small>Para conferir</small><h2 style="color:var(--warn)">'+pending+'</h2></div><div class="panel small"><small>Repetidas idênticas</small><h2>'+dup.exact+'</h2></div></div>';
  const tools='<div class="panel small stack" style="margin:12px 0"><div class="row between wrap-row"><div class="row wrap-row">'+btn('Gabarito em lote','batch-key','clipboard','sm')+(isPDF?'<label class="btn sm batch-key-upload">'+ico('upload')+' PDF de gabarito<input type="file" id="draft-key-pdf" accept=".pdf,application/pdf"></label>':'')+btn('Aplicar tags','batch-tags','filter','sm')+btn('Próxima pendente','draft-pending','arrow','sm',pending?'':'disabled')+btn('Verificar repetidas','draft-scan','search','sm')+'</div>'+(invalid?btn('Remover '+invalid+' incompletas','draft-drop-invalid','trash','ghost sm'):'')+'</div><label class="row" style="align-items:flex-start"><input id="draft-reuse" type="checkbox" '+(draft.reuseDuplicates!==false?'checked':'')+' style="margin-top:5px"><span><strong>Reaproveitar questões idênticas</strong><small style="display:block">Mantém o histórico original e usa a mesma questão no novo caderno. Gabaritos divergentes não são mesclados.'+(dup.conflict?' '+dup.conflict+' divergência(s) precisam de conferência.':'')+'</small></span></label></div>';
  const source=isPDF?'<section class="panel pdf-panel"><div class="row between" style="margin-bottom:10px"><strong>PDF original</strong><span class="muted">'+draft.originalPage+' / '+draft.pageCount+'</span></div><div class="row between" style="margin-bottom:10px">'+btn('','pdf-prev','back','icon sm',draft.originalPage<=1?'disabled':'')+input('Página','preview-page',draft.originalPage,'','number','id="preview-page" min="1" max="'+draft.pageCount+'"')+btn('','pdf-next','arrow','icon sm',draft.originalPage>=draft.pageCount?'disabled':'')+'</div><div id="pdf-preview" class="pdf-view"></div><div class="row wrap-row" style="margin-top:10px">'+(q._keyPage?btn('Ver gabarito · p. '+q._keyPage,'preview-key-page','clipboard','sm')+btn('Voltar ao enunciado','preview-question-page','file','sm'):'')+btn('Anexar página como imagem','capture-page','image','sm')+'</div><small>Use o anexo para gráficos e fórmulas não extraídos como texto.</small></section>':'<section class="panel stack"><div class="row between"><h2>Texto de origem</h2>'+tag('Texto / arquivo','good')+'</div>'+(safeSourceUrl(q.sourceUrl||draft.sourceUrl)?'<a class="wrap" href="'+esc(safeSourceUrl(q.sourceUrl||draft.sourceUrl))+'" target="_blank" rel="noopener noreferrer">Abrir fonte original ↗</a>':'')+'<pre class="import-text-preview">'+esc((q._sourceText||draft.sourceText||'').slice(0,60000))+'</pre><small>Confira o texto extraído com a fonte. A prévia é limitada a 60.000 caracteres; a questão é salva integralmente.</small></section>';
  return pageHead('Revisar importação',draft.questions.length+' questões encontradas · '+answered+' gabaritos associados',batchImport?'':btn('Cancelar','cancel-draft','close')+btn('Publicar caderno','publish','check','primary'))+batchPanel+diagnostics+(typeof pdfExtractionPanel==='function'?pdfExtractionPanel(draft):'')+'<div class="callout" style="margin-top:12px">'+ico('info')+'<span>Compare com a fonte original e confira a numeração, alternativas, gabaritos e mídias. '+esc(draft.warning||'')+'</span></div>'+tools+'<div style="margin-bottom:12px">'+classificationSummary(draft.questions)+'</div><div class="row wrap-row" style="margin-bottom:8px">'+btn('Todas ('+draft.questions.length+')','draft-filter-all','book',draft.pendingOnly?'sm':'primary sm')+btn('Somente pendentes ('+pending+')','draft-filter-pending','error',draft.pendingOnly?'primary sm':'sm')+'<small>Questão '+(position+1)+' de '+visible.length+(draft.pendingOnly?' pendentes':'')+'</small>'+(!draft.pendingOnly&&draft.questions.length>40?'<label class="row"><small>Ir para posição</small><input id="draft-go" type="number" min="1" max="'+draft.questions.length+'" value="'+(draft.idx+1)+'" style="width:86px"></label>':'')+'</div><div class="draft-list">'+(draft.pendingOnly?visible.slice(Math.max(0,position-40),Math.min(visible.length,position+41)):visible.slice(Math.max(0,position-12),Math.min(visible.length,position+13))).map(i=>{let x=draft.questions[i],issues=pendingIndices.includes(i);return '<button class="btn sm '+(i===draft.idx?'on':'')+' '+(issues?'low':'')+'" data-action="draft-jump" data-index="'+i+'" title="'+(issues?'Requer conferência':'Questão detectada')+'">'+esc(x.number||i+1)+'</button>'}).join('')+'</div><div class="review-layout">'+source+'<section class="panel review-form"><div class="row between wrap-row"><h2>Questão '+esc(q.number)+'</h2>'+tag(reasons.length?'Requer conferência':'Estrutura detectada',reasons.length?'warn':'good')+'</div>'+(reasons.length?'<div class="callout"><span><strong>Motivos para revisar</strong><br>'+reasons.map(esc).join(' · ')+'</span></div>':'')+(match?.kind==='existing'||match?.kind==='draft'?'<div class="callout">'+ico('info')+'<span>Questão idêntica detectada. '+(draft.reuseDuplicates!==false?'Será reaproveitada no caderno.':'Será salva como nova.')+'</span></div>':match?.kind==='conflict'?'<div class="callout">'+ico('info')+'<span>Conteúdo repetido com gabarito diferente ou insuficiente. Mantido separadamente para revisão.</span></div>':'')+(q.classification?'<div class="callout" style="margin-bottom:2px">'+ico('info')+'<span>Classificação sugerida: '+esc([q.subject,q.topic,q.subtopic].filter(Boolean).join(' › '))+' · '+esc(q.classification.sources.subject||q.classification.sources.topic||'Conteúdo')+'.</span></div>':!q.subject?'<small>Disciplina ainda não identificada; classifique manualmente.</small>':'')+'<form id="draft-form" class="stack">'+questionFields(q,true)+'</form><div class="review-controls">'+btn('Anterior','draft-prev','back','sm',position===0?'disabled':'')+btn('Excluir','draft-delete','trash','ghost sm')+btn('Adicionar','draft-add','plus','sm')+btn(position===visible.length-1?'Salvar alterações':'Salvar e avançar','draft-next','arrow','primary sm')+'</div></section></div>';
 }
 const modes=[['pdf','PDF da prova','file'],['text','Texto e arquivos','clipboard'],['url','Link da internet','wifi']].map(([mode,label,icon])=>btn(label,'import-mode',icon,importMode===mode?'primary':'','type="button" data-mode="'+mode+'"')).join('');
 const pdfPanel='<div class="grid two mobile-stack"><section class="panel stack"><div class="row"><div class="icon-sq">'+ico('file')+'</div><div><h2>PDFs das provas</h2><small>Selecione um ou vários arquivos</small></div></div><label class="dropzone" id="pdf-drop">'+ico('upload')+'<h3 id="pdf-file-label">'+esc(selectedPdfFiles.length>1?selectedPdfFiles.length+' PDFs selecionados':selectedPdfFile?.name||'Clique ou arraste os PDFs aqui')+'</h3><p>Até 40 PDFs por lote. Cada arquivo gera seu próprio caderno.</p><input type="file" accept=".pdf,application/pdf" id="pdf-file" multiple></label><label class="field"><span>Ou adicionar fotos de questões (OCR)</span><input id="ocr-photo-file" type="file" accept="image/jpeg,image/png,image/webp" multiple></label><div id="pdf-selection">'+pdfSelectionMarkup()+'</div></section><section class="panel stack"><div class="row"><div class="icon-sq">'+ico('clipboard')+'</div><div><h2>PDF do gabarito</h2><small>Opcional</small></div></div><label class="dropzone">'+ico('upload')+'<h3 id="key-file-label">'+esc(selectedKeyFile?selectedKeyFile.name:'Selecione o gabarito separado')+'</h3><p>Para uma prova. Em lotes, associe gabaritos separados na revisão de cada arquivo.</p><input type="file" accept=".pdf,application/pdf" id="key-file"></label>'+'<label class="field"><span>Ou adicionar foto do gabarito</span><input id="ocr-key-photo" type="file" accept="image/jpeg,image/png,image/webp"></label>'+btn('Limpar gabarito separado','key-selection-clear','close','ghost sm','type="button"')+'</section></div>';
 const textPanel='<section class="panel stack"><h2>Texto copiado ou arquivo de questões</h2><p class="muted">Cole enunciados e alternativas numerados de uma fonte que permita seu uso, ou envie um arquivo TXT, JSON ou CSV. Identificadores e gabaritos são preservados quando reconhecidos.</p>'+textArea('Texto das questões','importText','','1. Quanto é 2 + 2?\nA) 3\nB) 4\nC) 5\nGabarito: B',9)+'<div class="grid two mobile-stack"><label class="field"><span>Arquivo de questões (opcional)</span><input id="question-file" type="file" accept=".txt,.json,.csv,.tsv,text/plain,application/json,text/csv"><small id="question-file-label">'+esc(selectedQuestionFile?selectedQuestionFile.name:'Se selecionado, o arquivo tem prioridade sobre o texto.')+'</small></label>'+input('Link da fonte (opcional)','sourceUrl','','https://...','url')+'</div><div class="row wrap-row">'+btn('Modelo JSON','download-template-json','download','sm','type="button"')+btn('Modelo CSV','download-template-csv','download','sm','type="button"')+'</div></section>';
 const urlPanel='<section class="panel stack"><h2>Encontrar provas na internet</h2><p class="muted">Pesquise provas oficiais ou materiais autorizados e use um link direto do arquivo.</p><div class="row wrap-row">'+input('Buscar provas e questões','webSearch','','Ex.: PMPE AOCP português','text','id="internet-query"')+btn('Pesquisar na web','web-question-search','search','primary','type="button"')+'</div><hr class="divider"><h2>Importar arquivo público por URL</h2>'+input('Link direto HTTPS','directUrl','','https://.../prova.pdf','url','required')+'<small>PDF, TXT, JSON e CSV. Sites que exigem login ou bloqueiam downloads por CORS não podem ser importados diretamente. Nesses casos, baixe o arquivo ou copie o texto. Não são feitos raspagem de páginas nem contorno de bloqueios.</small></section>';
 const common='<section class="panel stack"><h2>Dados da importação</h2><p class="muted">Preencha apenas os metadados que quer aplicar em lote. Campos vazios serão sugeridos pelo conteúdo e pela origem quando houver evidências.</p><div class="grid three mobile-stack">'+input('Nome do caderno','name','','Opcional; no lote, prefixo dos nomes')+input('Banca','board','','Ex.: Instituto AOCP')+input('Ano','year','','Ex.: 2024','number','min="1900" max="2100"')+input('Órgão','institution','','Ex.: PMPE')+input('Cargo','position','','Ex.: Soldado')+select('Formato predominante','type','MC',[['MC','Múltipla escolha (A–E)'],['TF','Certo ou Errado']])+input('Disciplina inicial','subject','','Ex.: Direito Constitucional')+input('Assunto inicial','topic','','Ex.: Direitos fundamentais')+input('Subassunto inicial','subtopic','','Opcional')+'</div>'+(importMode!=='text'?select('Leitura de PDF / OCR','ocrMode','auto',[['auto','Automático — texto digital e OCR quando necessário'],['force','Reforçado — comparar OCR em todas as páginas'],['off','Somente texto digital (mais rápido)']])+'<small>O OCR em português é baixado sob demanda e executado no dispositivo. Use reforçado para PDFs com camada de texto defeituosa.</small>':'')+textArea('Gabarito digitado (opcional)','manualKey','','Ex.: 1-A 2-C 3-E ou 1-CERTO 2-ERRADO',2)+'<div class="callout">'+ico('info')+'<span>Questões e gabaritos são revisados antes de salvar. PDFs escaneados podem usar OCR local. Confira os caracteres e gabaritos reconhecidos. A extração é local; ao usar o modo conta, os dados podem ser sincronizados com o Supabase.</span></div><div class="row" style="justify-content:flex-end"><button class="btn primary" type="submit">'+ico('arrow')+' '+(importMode==='url'?'Baixar e extrair':'Extrair questões')+'</button></div></section>';
 return pageHead('Importar questões','Adicione provas, textos copiados ou arquivos de questões ao seu banco.')+'<div class="row wrap-row import-modes" style="margin-bottom:16px">'+modes+'</div><form id="import-form" class="stack">'+(importMode==='pdf'?pdfPanel:importMode==='text'?textPanel:urlPanel)+common+'</form>';
}
function questionFields(q,isDraft=false){let opts=q.type==='TF'?['A','B']:keys,answers=[['','Sem gabarito'],...opts.map(k=>[k,q.type==='TF'?(k==='A'?'Certo (A)':'Errado (B)'):k]),['X','Anulada']];return '<div class="grid two">'+input('Número','number',q.number||'','1','number','min="1"')+select('Tipo','type',q.type,[['MC','A–E'],['TF','Certo / Errado']],'data-change-type')+'</div>'+textArea('Enunciado','statement',q.statement,'Digite o texto da questão',5,'required')+'<div class="stack" style="gap:7px"><span class="muted" style="font-size:12px;font-weight:650">Alternativas</span>'+opts.map(k=>'<label class="alt-edit"><span class="option-letter">'+k+'</span><textarea rows="1" name="alt_'+k+'" placeholder="'+(q.type==='TF'?(k==='A'?'Certo':'Errado'):'Alternativa '+k)+'">'+esc(q.alternatives.find(a=>a.label===k)?.content||(q.type==='TF'?(k==='A'?'Certo':'Errado'):''))+'</textarea></label>').join('')+'</div>'+select('Gabarito','answer',q.answer||'',answers)+'<div class="grid two">'+input('Disciplina','subject',q.subject,'Ex.: Direito')+input('Assunto','topic',q.topic,'Ex.: Artigo 5º')+input('Subassunto','subtopic',q.subtopic,'Opcional')+select('Dificuldade','difficulty',q.difficulty||difficulties[0],difficulties)+input('Banca','board',q.board,'Ex.: AOCP')+input('Ano','year',q.year,'2026','number')+input('Órgão','institution',q.institution,'')+input('Cargo','position',q.position,'')+'</div>'+textArea('Gabarito comentado','explanation',q.explanation,'Cole ou escreva a explicação (opcional).',3)+'<div class="grid two">'+input('Link de origem','sourceUrl',q.sourceUrl||'','https://...','url')+input('Referência externa','sourceRef',q.sourceRef||'','Ex.: Q123456')+'</div>'+(isDraft&&(!draft||draft.sourceKind!=='text')?'<div class="grid two">'+input('Página de origem','page',q.page,'1','number','min="1"')+input('Última página','endPage',q.endPage||q.page,'1','number','min="1"')+'</div>':'')+(safeImg(q.image)?'<img class="question-image" src="'+q.image+'" alt="Imagem anexada">'+btn('Remover imagem',isDraft?'draft-remove-image':'modal-remove-image','trash','ghost sm'):'')+'<label class="field"><span>Anexar imagem (PNG, JPEG, WebP)</span><input type="file" accept="image/png,image/jpeg,image/webp" id="'+(isDraft?'draft-image':'modal-image')+'"></label>'}
function modal(title,body,wide=false){$('#modal-root').innerHTML='<div class="modal-overlay" data-action="close-overlay"><section class="modal '+(wide?'wide':'')+'" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="modal-head"><h2 class="wrap">'+esc(title)+'</h2>'+btn('','close-modal','close','ghost icon','aria-label="Fechar"')+'</div>'+body+'</section></div>';}
function closeModal(){if(sourcePDF?.pdf){sourcePDF.pdf.destroy().catch(()=>{});sourcePDF=null;}$('#modal-root').innerHTML='';modalType='';modalQ=null;}
function questionModal(q=null){modalQ=q?structuredClone(q):qBase();modalType=q?'edit':'new';drawQuestionModal()}
function drawQuestionModal(){modal(modalType==='edit'?'Editar questão':'Nova questão','<form id="question-form" class="stack">'+questionFields(modalQ)+'<div class="form-actions">'+(modalType==='edit'?btn('Excluir questão','delete-q','trash','danger','data-id="'+esc(modalQ.id)+'"'):'')+'<button class="btn primary" type="submit">'+ico('check')+' Salvar questão</button></div></form>',true)}
function updateModalQ(){let f=$('#question-form');if(!f||!modalQ)return;let fd=new FormData(f);for(let k of ['statement','subject','topic','subtopic','board','year','institution','position','difficulty','explanation','type','sourceUrl','sourceRef']){let v=fd.get(k)||'';if(typeof lockClassificationField==='function')lockClassificationField(modalQ,k,v);modalQ[k]=v;}if(typeof safeSourceUrl==='function')modalQ.sourceUrl=safeSourceUrl(modalQ.sourceUrl);modalQ.number=Number(fd.get('number'))||null;modalQ.answer=fd.get('answer')||null;modalQ.alternatives=(modalQ.type==='TF'?['A','B']:keys).map(label=>({label,content:String(fd.get('alt_'+label)||'')}));}
function validateQ(q){return q.statement.trim()&&q.alternatives.filter(a=>a.content.trim()).length>=2&&(!q.answer||q.answer==='X'||q.alternatives.some(a=>a.label===q.answer&&a.content.trim()))}
function startDialog(ids,name,mode='study',review=false,distribution='original'){const available=new Set(S.questions.map(q=>q.id));ids=[...new Set(ids)].filter(x=>available.has(x));if(!ids.length)return toast('Não há questões para resolver.');modalType='start';modal('Iniciar '+(mode==='sim'?'simulado':'estudo'),'<form id="start-form" class="stack"><p class="muted">'+esc(name)+' · '+ids.length+' questões disponíveis</p>'+select('Modo de resolução','mode',mode,[['study','Estudo — correção imediata'],['sim','Simulado — correção somente no final'],['sheet','Cartão-resposta — marcação direta']])+input('Quantidade de questões','count',ids.length,'','number','min="1" max="'+ids.length+'" required')+input('Limite de tempo (minutos, 0 = sem limite)','minutes','0','','number','min="0" max="1440"')+select('Distribuição das questões','distribution',distribution,[['original','Manter a seleção original'],['balanced','Equilibrar por disciplina']])+select('Prioridade','priority','none',[['none','Sem preferência'],['new','Não resolvidas primeiro'],['reinforce','Revisões vencidas, erros, dúvidas e difíceis primeiro']])+'<small>Na distribuição equilibrada, as matérias são alternadas conforme a disponibilidade. A prioridade é aplicada dentro de cada matéria. Questões sem classificação formam um grupo separado.</small><label class="check-label"><input type="checkbox" name="shuffle" '+(distribution==='balanced'?'checked':'')+'> Embaralhar questões</label>'+(S.session?'<div class="callout">'+ico('info')+'<span>Já existe uma sessão em andamento. Iniciar outra substituirá a sessão ativa; respostas já registradas no modo estudo serão mantidas.</span></div>':'')+'<button class="btn primary" type="submit">'+ico('arrow')+' Começar</button></form>');$('#start-form')._ids=ids;$('#start-form')._name=name;$('#start-form')._review=review;}
function makeFilterModal(){let qs=filterQuestions(filters);if(!qs.length)return;modal('Criar caderno','<form id="nb-form" class="stack">'+input('Nome','name','Caderno personalizado','','text','required')+'<p class="muted">'+qs.length+' questões correspondem aos filtros atuais.</p><label class="check-label"><input type="checkbox" name="dynamic"> Atualizar automaticamente conforme os filtros</label><button type="submit" class="btn primary">'+ico('check')+' Criar caderno</button></form>');}

let resultOnlyErrors=false;
function activeQ(){return S.session?qBy(S.session.qids[S.session.index]):null}
function entry(s,qid){return s.entries[qid]??(s.entries[qid]={selected:null,eliminated:[],confirmed:false,time:0})}
function elapsed(s){return Math.max(0,Math.floor((Date.now()-s.startedAt)/1000))}
function timeText(sec){sec=Math.max(0,Math.floor(sec));let h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return [h,m,s].map(x=>String(x).padStart(2,'0')).join(':')}
function startSession(ids,name,mode,minutes,review=false){S.session={id:id(),qids:ids,index:0,mode:mode==='sheet'?'sim':mode,name,...(mode==='sheet'?{deferCorrection:true,answerSheet:true,usedAnswerSheet:true}:{}),limit:Math.round(minutes*60),startedAt:Date.now(),lastTick:Date.now(),entries:{},review};save();go('study')}
function deferredSession(s){return s?.mode==='sim'||!!s?.deferCorrection}
function recordedStudyEntry(s,e){return s?.mode==='study'&&e?.confirmed&&Object.prototype.hasOwnProperty.call(e,'correct')}
function openAnswerSheet(){
 const s=S.session;if(!s)return;
 if(!deferredSession(s)&&!confirm('Abrir cartão-resposta? As próximas respostas serão corrigidas apenas na entrega. As questões já corrigidas permanecem registradas.'))return;
 accountTime(s);s.deferCorrection=true;s.answerSheet=true;s.usedAnswerSheet=true;save();render();window.scrollTo(0,0);
}
function closeAnswerSheet(){const s=S.session;if(!s)return;accountTime(s);s.answerSheet=false;save();render();window.scrollTo(0,0)}
function sheetAnswer(i,label,advance=false){
 const s=S.session;if(!s?.answerSheet||!Number.isInteger(i)||i<0||i>=s.qids.length)return;
 const q=qBy(s.qids[i]);if(!q)return;
 const e=entry(s,q.id);if(recordedStudyEntry(s,e))return toast('Resposta já corrigida antes de abrir o cartão.');
 if(label!==null&&!q.alternatives.some(a=>a.label===label&&a.content?.trim()))return;
 accountTime(s);s.index=i;e.selected=label;e.confirmed=false;delete e.correct;
 if(label)e.eliminated=e.eliminated.filter(a=>a!==label);
 if(advance){let next=i+1;while(next<s.qids.length&&recordedStudyEntry(s,s.entries[s.qids[next]]))next++;s.index=Math.min(next,s.qids.length-1)}
 save();render();
 if(advance)document.querySelector('[data-sheet-row="'+s.index+'"]')?.scrollIntoView({block:'nearest'});
}
function answerSheetPage(s){
 const count=s.qids.filter(qid=>s.entries[qid]?.selected).length, size=50, first=Math.floor(s.index/size)*size,last=Math.min(s.qids.length,first+size);
 const rows=s.qids.slice(first,last).map((qid,j)=>{
  const i=first+j,q=qBy(qid),e=s.entries[qid],locked=recordedStudyEntry(s,e);
  if(!q)return '';
  const options=q.alternatives.filter(a=>a.content?.trim()).map(a=>{
   const label=q.type==='TF'?(a.label==='A'?'C':'E'):a.label;
   return '<button type="button" class="sheet-choice '+(e?.selected===a.label?'on':'')+'" data-action="sheet-answer" data-index="'+i+'" data-label="'+a.label+'" aria-pressed="'+(e?.selected===a.label)+'" aria-label="Questão '+(i+1)+', '+(q.type==='TF'?(a.label==='A'?'Certo':'Errado'):label)+'" '+(locked?'disabled':'')+'>'+label+'</button>';
  }).join('');
  return '<div class="sheet-row '+(s.index===i?'current':'')+'" data-sheet-row="'+i+'"><div><button class="btn ghost sheet-number" data-action="sheet-open-question" data-index="'+i+'" title="Abrir questão '+(i+1)+'">'+(i+1)+'</button><small>'+(q.number?'Orig. '+esc(q.number):'')+'</small></div><div class="sheet-choices">'+options+'</div>'+(locked?'<small>Registrada</small>':btn('Limpar','sheet-clear','close','ghost sm','data-index="'+i+'" '+(!e?.selected?'disabled':'')))+'</div>';
 }).join('');
 return pageHead('Cartão-resposta',s.name,btn('Voltar às questões','sheet-close','back')+btn('Sair e salvar','leave-session','back')+btn('Conferir pendências','rev-check','clipboard')+btn('Entregar cartão','finish','check','primary'))+
 '<div class="panel stack"><div class="row between wrap-row"><strong>'+count+' / '+s.qids.length+' marcadas</strong><strong id="timer" class="timer">00:00:00</strong></div><div class="progress"><span style="width:'+pct(count,s.qids.length)+'%"></span></div><small>Marque as respostas. A correção aparece somente ao entregar. C = Certo, E = Errado nas questões de julgamento. Selecione o número para consultar a questão.</small></div>'+
 '<div class="panel stack sheet-panel"><div class="row between wrap-row"><h2>Questões '+(first+1)+'–'+last+'</h2><label class="row"><small>Ir para questão</small><input id="sheet-go" type="number" min="1" max="'+s.qids.length+'" value="'+(s.index+1)+'" style="width:90px"></label></div><div class="sheet-grid">'+rows+'</div><div class="row between">'+btn('Página anterior','sheet-page','back','sm','data-index="'+Math.max(0,first-size)+'" '+(first===0?'disabled':''))+btn('Próxima página','sheet-page','arrow','sm','data-index="'+last+'" '+(last===s.qids.length?'disabled':''))+'</div><small>Teclado: A–E marca e avança. Nas questões C/E, use C ou E. Setas mudam a questão.</small></div>';
}
function selectAlt(label){let s=S.session,q=activeQ();if(!s||!q)return;let e=entry(s,q.id);if(recordedStudyEntry(s,e))return;if(!q.alternatives.some(a=>a.label===label)||e.eliminated.includes(label))return;e.selected=label;if(deferredSession(s))e.confirmed=false;save();render()}
function eliminate(label){let s=S.session,q=activeQ();if(!s||!q)return;let e=entry(s,q.id);if(recordedStudyEntry(s,e))return;e.eliminated=e.eliminated.includes(label)?e.eliminated.filter(x=>x!==label):[...e.eliminated,label];if(e.selected===label){e.selected=null;e.confirmed=false}save();render()}
function accountTime(s){const q=activeQ();if(q){let e=entry(s,q.id);e.time+=Math.max(0,Math.floor((Date.now()-(s.lastTick||Date.now()))/1000))}s.lastTick=Date.now()}
function scheduleAfterAttempt(qid,correct,review){
 if(correct===null)return;
 const auto=typeof learningPrefs==='function'&&learningPrefs().autoReview;
 const old=S.reviews[qid];
 if(old?.reverse&&typeof reverseSchedule==='function'){if(review||correct===false||old.due<=day())reverseSchedule(qid,!correct);return}
 if(review&&old||auto&&(correct===false||old&&old.due<=day()))schedule(qid,correct!==true);
}
function confirmAnswer(){let s=S.session,q=activeQ();if(!s||!q)return;let e=entry(s,q.id);if(!e.selected)return toast('Selecione uma alternativa primeiro.');if(e.confirmed)return;if(deferredSession(s)){e.confirmed=true;save();render();toast('Resposta registrada. A correção será exibida ao entregar.');return}accountTime(s);e.confirmed=true;e.correct=grade(q,e.selected);let a={id:id(),qid:q.id,sessionId:s.id,answer:e.selected,correct:e.correct,at:now(),time:e.time};S.attempts.push(a);if(s.reverse)reverseRecord(s,q,e,a);else scheduleAfterAttempt(q.id,e.correct,s.review);save();render()}
function navigateQuestion(i){let s=S.session;if(!s)return;accountTime(s);s.index=Math.min(s.qids.length-1,Math.max(0,i));save();render();window.scrollTo(0,0)}
function refazer(){let s=S.session,q=activeQ();if(s?.mode!=='study'||deferredSession(s)||!q)return;let e=entry(s,q.id);s.entries[q.id]={selected:null,eliminated:[],confirmed:false,time:0};s.lastTick=Date.now();save();render()}
function finishSession(force=false){let s=S.session;if(!s)return;let selected=s.qids.filter(qid=>{let e=s.entries[qid];return deferredSession(s)?e?.selected:e?.confirmed}).length;if(!force&&!confirm('Concluir '+(deferredSession(s)?'o simulado':'a sessão')+'? '+selected+' de '+s.qids.length+' respondidas.'))return;accountTime(s);if(deferredSession(s)){for(let qid of s.qids){let q=qBy(qid),e=s.entries[qid];if(!q||!e?.selected||recordedStudyEntry(s,e))continue;let correct=grade(q,e.selected);e.correct=correct;e.confirmed=true;S.attempts.push({id:id(),qid,sessionId:s.id,answer:e.selected,correct,at:now(),time:e.time});scheduleAfterAttempt(qid,correct,s.review)}}
let answers=s.qids.map(qid=>{let q=qBy(qid),e=s.entries[qid];return {qid,...((s.cfBlock||s.seriesBlock)?{seriesTopic:q?.seriesTopic,cfTitle:q?.cfTitle,sourceUrl:q?.sourceUrl,cfChoices:q?.alternatives?.map(a=>({label:a.label,content:a.content}))||[]}:{}),...(s.reverse?{guessed:!!e?.guessed,reverseNote:e?.reverseNote||''}:{}),subject:studySubject(q),selected:e?.confirmed?e.selected:null,correct:e?.confirmed?e.correct:null,answer:q?.answer||null,statement:q?.statement||'',explanation:q?.explanation||''}});let a=answers.filter(x=>x.selected);let result={...(s.seriesBlock?{seriesBlock:s.seriesBlock}:{}),...(s.cfBlock?{cfBlock:s.cfBlock}:{}),...(s.reverse?{reverse:true,clock:s.clock}:{}),id:s.id,name:s.name,mode:deferredSession(s)?'sim':s.mode,answerSheet:!!s.usedAnswerSheet,total:s.qids.length,answers,time:elapsed(s),at:now(),...score(a)};result.total=s.qids.length;S.results.push(result);lastResults=result;resultOnlyErrors=!!s.usedAnswerSheet;S.session=null;save();go('results');}
function studyPage(){let s=S.session,q=activeQ();if(!s||!q)return pageHead('Sessão de estudo','Selecione um caderno para começar.')+'<div class="panel">'+empty('Nenhuma sessão ativa','Escolha questões no banco ou abra um caderno.','nav-notebooks','Meus cadernos')+'</div>';if(s.reverse)return reverseQuestion(s,q);if(s.answerSheet)return answerSheetPage(s);let e=entry(s,q.id),count=s.qids.filter(qid=>deferredSession(s)?s.entries[qid]?.selected:s.entries[qid]?.confirmed).length,history=score(attemptsFor(q.id)),show=!deferredSession(s)&&e.confirmed,locked=recordedStudyEntry(s,e),scheduled=S.reviews[q.id],qflag=mark(q.id);return pageHead(deferredSession(s)?'Modo simulado':'Modo estudo',s.name,btn('Cartão-resposta','sheet-open','clipboard')+btn('Sair e salvar','leave-session','back')+(deferredSession(s)?btn('Conferir pendências','rev-check','clipboard'):'')+btn(deferredSession(s)?'Entregar simulado':'Concluir sessão','finish','check','primary'))+'<div class="exam-layout"><article class="panel question-card"><div class="row between wrap-row"><div class="row wrap-row">'+tag('Questão '+(s.index+1)+' de '+s.qids.length,'good')+(q.number?tag('Original nº '+q.number):'')+'</div>'+btn(qflag.doubt?'Dúvida marcada':'Marcar dúvida','toggle-doubt','flag','ghost sm')+'</div><div class="progress" style="margin:13px 0"><span style="width:'+pct(count,s.qids.length)+'%"></span></div><div class="row wrap-row">'+labels(q)+'</div>'+(!deferredSession(s)&&typeof lawWarning==='function'?lawWarning(q):'')+'<small style="display:block;margin-top:8px">Histórico: '+history.total+' tentativa(s) · '+history.c+' acerto(s) · '+history.w+' erro(s)</small><div class="question-statement">'+esc(q.statement)+'</div>'+(safeImg(q.image)?'<img class="question-image" src="'+q.image+'" alt="Imagem ou página original da questão">':'')+(q.documentId?'<div style="margin-bottom:14px">'+btn('Consultar PDF original','source','file','sm','data-id="'+esc(q.id)+'"')+'</div>':'')+(typeof safeSourceUrl==='function'&&safeSourceUrl(q.sourceUrl)?'<div class="row wrap-row" style="margin-bottom:12px"><a class="btn sm" href="'+esc(safeSourceUrl(q.sourceUrl))+'" target="_blank" rel="noopener noreferrer">Fonte original'+(q.sourceRef?' · '+esc(q.sourceRef):'')+' ↗</a></div>':'')+q.alternatives.map(a=>{let classes=[e.selected===a.label?'selected':'',e.eliminated.includes(a.label)?'eliminated':'',show&&q.answer===a.label?'correct':'',show&&e.selected===a.label&&e.correct===false?'incorrect':''].join(' ');return '<div class="option"><button class="option-main '+classes+'" data-action="select-alt" data-label="'+a.label+'" '+(locked||show||e.eliminated.includes(a.label)?'disabled':'')+'><span class="option-letter">'+a.label+'</span><span class="option-content">'+esc(a.content)+'</span>'+(show&&q.answer===a.label?ico('check'):'')+'</button>'+btn('','eliminate','strike','ghost option-mark '+(e.eliminated.includes(a.label)?'active':''),'data-label="'+a.label+'" title="Eliminar alternativa '+a.label+'" aria-label="Eliminar alternativa '+a.label+'" '+(locked||show?'disabled':''))+'</div>'}).join('')+(show?'<div class="feedback '+(e.correct===true?'good':e.correct===false?'bad':'')+'"><h3 class="'+(e.correct===true?'good':e.correct===false?'bad':'muted')+'">'+ico(e.correct===true?'check':e.correct===false?'error':'info')+' '+(e.correct===true?'Resposta correta!':e.correct===false?'Resposta incorreta':q.answer==='X'?'Questão anulada':'Sem gabarito cadastrado')+'</h3>'+(q.answer&&q.answer!=='X'?'<p><strong>Gabarito: '+esc(q.type==='TF'?(q.answer==='A'?'Certo':'Errado'):q.answer)+'</strong></p>':'')+'<p class="pre" style="margin-top:7px">'+esc(q.explanation||'Nenhum comentário cadastrado para esta questão.')+'</p>'+guideMarkup(q,e.selected)+(typeof learningReasonModal==='function'?'<div class="row wrap-row" style="margin-top:10px">'+(e.correct===false?btn('Por que errei?','learn-error-reason','flag','sm','data-id="'+esc(q.id)+'"'):'')+btn('Sinalizar problema','learn-report','flag','sm','data-id="'+esc(q.id)+'"')+'</div>':'')+'</div>':'')+'<div class="row wrap-row" style="margin:14px 0">'+(show?btn('Refazer','redo','', 'sm'):btn(e.confirmed?'Resposta registrada':'Confirmar resposta','confirm-answer','check','primary',(!e.selected||e.confirmed||locked?'disabled':'')))+btn(scheduled?'Revisão: '+dateLabel(scheduled.due):'Agendar revisão','schedule','calendar','sm')+'</div><hr class="divider"><label class="field"><span>Anotações pessoais</span><textarea id="question-note" rows="3" placeholder="Anote o motivo do erro, um macete ou uma ideia…">'+esc(S.notes[q.id]||'')+'</textarea><small id="note-status">Salva automaticamente no seu dispositivo.</small></label><div class="row between" style="margin-top:17px">'+btn('Anterior','q-prev','back','',s.index===0?'disabled':'')+(s.index===s.qids.length-1?btn('Concluir','finish','check','primary'):btn('Próxima','q-next','arrow','primary'))+'</div></article><aside class="exam-aside stack"><div class="panel small stack"><div class="row between"><strong>'+ico('timer')+' Tempo '+(s.limit?'restante':'decorrido')+'</strong></div><div class="timer" id="timer">00:00:00</div><small>'+count+' / '+s.qids.length+' respondidas</small><div class="progress"><span style="width:'+pct(count,s.qids.length)+'%"></span></div></div><div class="panel small stack"><h3>Navegação</h3><div class="q-map">'+s.qids.map((qid,i)=>{let t=s.entries[qid],cl=(i===s.index?'current ':'')+(deferredSession(s)?(t?.selected?'answered':''):t?.confirmed?(t.correct===true?'good':t.correct===false?'bad':'answered'):'');return '<button class="q-num '+cl+'" data-action="q-jump" data-index="'+i+'" title="Questão '+(i+1)+'">'+(i+1)+'</button>'}).join('')+'</div><div class="hotkeys"><span><kbd>A–E</kbd> Selecionar</span><span><kbd>Enter</kbd> Confirmar</span><span><kbd>← →</kbd> Navegar</span></div></div></aside></div>'}
function updateClock(){let s=S.session;if(!s||route!=='study')return;let t=$('#timer');if(t)t.textContent=timeText(s.limit?Math.max(0,s.limit-elapsed(s)):elapsed(s));if(s.limit&&elapsed(s)>=s.limit){finishSession(true);toast('Tempo encerrado. Sessão entregue automaticamente.');}}
function sessionSubjectReport(r){
 const rows=sessionSubjectResults(r.answers,S.questions);
 if(!rows.length)return '';
 return '<div class="panel stack" style="margin-top:16px"><h2>Resultado por disciplina</h2><small>Taxa calculada apenas sobre respostas corrigidas; sem gabarito, anuladas e não respondidas ficam separadas.</small><div class="table-wrap"><table><thead><tr><th>Disciplina</th><th>Total</th><th>Acertos</th><th>Erros</th><th>Sem correção</th><th>Em branco</th><th>Taxa</th></tr></thead><tbody>'+rows.map(g=>'<tr><td>'+esc(g.name)+'</td><td>'+g.total+'</td><td class="good">'+g.c+'</td><td class="bad">'+g.w+'</td><td>'+g.u+'</td><td>'+g.skipped+'</td><td>'+(g.rate===null?'—':g.rate+'%')+'</td></tr>').join('')+'</tbody></table></div></div>';
}
function resultsPage(){let r=lastResults||S.results.at(-1);if(r?.reverse)return reverseSummary(r);if(!r)return pageHead('Resultados','Conclua uma sessão para ver seu boletim.')+'<div class="panel">'+empty('Nenhum resultado','Experimente um caderno.','nav-notebooks','Meus cadernos')+'</div>';let responded=r.answers.filter(x=>x.selected).length;return pageHead('Sessão concluída!',r.name,btn('Voltar ao painel','nav-dashboard','dashboard')+btn('Meus cadernos','nav-notebooks','book','primary'))+'<div class="grid two mobile-stack"><div class="panel"><h2>Seu resultado</h2><div class="ring" style="--p:'+r.rate*3.6+'deg"><div><strong>'+(r.c+r.w?r.rate+'%':'—')+'</strong><small>de acertos</small></div></div><div class="grid three"><div class="mini-stat"><strong class="good">'+r.c+'</strong><small>Acertos</small></div><div class="mini-stat"><strong class="bad">'+r.w+'</strong><small>Erros</small></div><div class="mini-stat"><strong>'+r.u+'</strong><small>Sem correção</small></div></div></div><div class="panel stack"><h2>Resumo da sessão</h2><div class="row between"><span class="muted">Modo</span><strong>'+(r.answerSheet?'Cartão-resposta':r.mode==='sim'?'Simulado':'Estudo')+'</strong></div><div class="row between"><span class="muted">Respondidas</span><strong>'+responded+' / '+r.total+'</strong></div><div class="row between"><span class="muted">Não respondidas</span><strong>'+(r.total-responded)+'</strong></div><div class="row between"><span class="muted">Tempo total</span><strong>'+timeText(r.time)+'</strong></div><hr class="divider">'+(sessionWrongIds(r,S.questions).length?btn('Refazer erros desta sessão','retry-session-errors','error','primary full'):'')+btn('Revisar erros','nav-errors','error','full')+btn('Ver desempenho','nav-stats','chart','full')+'</div></div>'+sessionSubjectReport(r)+'<div class="panel stack" style="margin-top:16px"><div class="row between wrap-row"><h2>Correção da sessão</h2>'+btn('Todas','result-filter','book',resultOnlyErrors?'sm':'primary sm','data-mode="all"')+btn('Somente erros ('+r.w+')','result-filter','error',resultOnlyErrors?'primary sm':'sm','data-mode="errors"')+'</div>'+(resultOnlyErrors&&!r.w?'<p class="muted">Nenhum erro registrado.</p>':'')+r.answers.map((a,i)=>{if(resultOnlyErrors&&a.correct!==false)return '';let q=qBy(a.qid);return '<details class="panel small" style="background:var(--bg)"><summary style="cursor:pointer"><strong>Questão '+(i+1)+'</strong> '+(a.selected?tag(a.correct===true?'Acerto':a.correct===false?'Erro':'Sem correção',a.correct===true?'good':a.correct===false?'bad':''):tag('Não respondida'))+'</summary><p class="pre" style="margin-top:12px">'+esc(a.statement)+'</p><div class="row wrap-row" style="margin-top:8px">'+tag('Sua resposta: '+(a.selected||'—'))+tag('Gabarito: '+(a.answer==='X'?'Anulada':a.answer||'—'),'good')+'</div>'+(a.explanation?'<p class="pre" style="margin-top:10px">'+esc(a.explanation)+'</p>':'')+guideMarkup(q&&q.statement===a.statement&&q.answer===a.answer&&q.explanation===a.explanation?{...a,alternatives:q.alternatives}:a,a.selected)+(q&&a.correct===false&&typeof learningReasonModal==='function'?btn('Por que errei?','learn-error-reason','flag','sm','data-id="'+esc(q.id)+'"'):'')+'</details>'}).join('')+'</div>'}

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
 return !!q?.statement?.trim()&&q.answer&&q.answer!=='X'&&opts.length>=2&&opts.some(a=>a.label===q.answer)&&new Set(opts.map(a=>a.label)).size===opts.length&&new Set(opts.map(a=>normalize(a.content).replace(/\s+/g,' ').trim())).size===opts.length&&!q.keyIssue&&!q.requiresStatement&&!q.ocrIssue&&!q.needsReview&&!q.classification?.needsReview;
}
function learningExcluded(q,state){return !!state.flags?.[q.id]?.qualityReport?.open||!learningValid(q)}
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

/* Non-destructive quality triage. Similarity is a hint, never a merge or proof
   of a wrong answer. No network or automatic legal/semantic claims. */
const SQ1_QUALITY_LABELS={law:'Mudança legislativa a conferir',invalid:'Estrutura inválida',key:'Gabarito ausente ou inconsistente',ambiguous:'Alternativas repetidas',conflict:'Gabaritos divergentes',duplicate:'Repetição exata',similar:'Texto semelhante',source:'Fonte / extração para conferir',classification:'Classificação incompleta',difficulty:'Dificuldade para reavaliar',report:'Sinalização pessoal'};
function qualityOptionIdentity(s){return String(s||'').normalize('NFC').replace(/\s+/g,' ').trim().toLocaleLowerCase('pt-BR')}
function qualityShingles(q){
 // Deliberately skip media-dependent stems and known templated rule drills:
 // those have explicit practiceFactIds, not accidental duplicate questions.
 if(!q.statement||q.image||q.practiceFactIds?.length||/\b(?:imagem|figura|tabela|gr[áa]fico|charge|mapa|tirinha)\b/i.test(q.statement))return [];
 const words=normalize(q.statement).match(/[a-z0-9]+/g)||[];
 if(words.length<10||words.length>240)return [];
 const s=new Set();for(let i=0;i<words.length-2;i++)s.add(words.slice(i,i+3).join(' '));
 return [...s];
}
function qualityHash(x){let n=2166136261;for(const c of x)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0}
function qualitySimilarity(a,b){if(!a.length||!b.length)return 0;const lookup=new Set(a),same=b.filter(x=>lookup.has(x)).length;return same/(a.length+b.length-same)}
function qualityAudit(state=S,includeCatalog=false){
 const known=new Set(state.questions.flatMap(q=>[q.id,q.catalogId]).filter(Boolean));
 const list=[...state.questions.map(q=>({q,owned:true})),...(includeCatalog?PMPE_CATALOG.filter(q=>!known.has(q.id)).map(q=>({q,owned:false})):[])];
 const history=attemptHistoryIndex(state.attempts),issues=new Map(),exact=new Map(),buckets=new Map(),related=new Map();let compared=0;
 const record=(q,type,reason,peer=null)=>{
  let row=issues.get(q.id);if(!row){row={id:q.id,issues:[],peers:[]};issues.set(q.id,row)}
  if(!row.issues.some(i=>i.type===type&&i.reason===reason))row.issues.push({type,reason});
  if(peer&&row.peers.length<4&&!row.peers.includes(peer))row.peers.push(peer);
 };
 for(const {q,owned} of list){
  const opts=q.alternatives?.filter(a=>String(a.content||'').trim())||[],h=history.get(q.id),flag=state.flags?.[q.id];
  if(!String(q.statement||'').trim()||opts.length<2||new Set(opts.map(a=>a.label)).size!==opts.length||opts.some(a=>!keys.includes(a.label)))record(q,'invalid','Enunciado, quantidade ou rótulo de alternativa inválido.');
  if(!q.answer)record(q,'key','Sem resposta confirmada.');
  else if(q.answer!=='X'&&!opts.some(a=>a.label===q.answer))record(q,'key','O gabarito não corresponde a uma alternativa preenchida.');
  if(opts.length>1&&new Set(opts.map(a=>qualityOptionIdentity(a.content))).size<opts.length)record(q,'ambiguous','Há alternativas textualmente idênticas; confira se uma imagem ou fórmula está faltando.');
  if(state.profile?.learning?.watch&&(state.profile.learning.watch[learningLegalPack(q)]?.changed||state.profile.learning.watch['texto-'+learningLegalPack(q)]?.changed))record(q,'law','Mudança na fonte. Confira esta questão e seus flashcards antes de memorizar.');
  if(typeof contentRecentLaw==='function'&&contentRecentLaw(q))record(q,'law','A fonte constitucional consultada registra emenda de 2026 neste artigo. Confira o recorte e a resposta.');
  const stated=String(q.explanation||'').match(/^\s*gabarito\s*[:–-]?\s*([A-E])\b/i);
  if(stated&&q.answer&&stated[1].toUpperCase()!==q.answer)record(q,'key','A letra do comentário diverge do gabarito.');
  if(q.keyIssue)record(q,'key',String(q.keyIssue));
  if(q.ocrIssue||q.requiresStatement||q.confidence==='low'&&!q.reviewed)record(q,'source','A extração tem sinalização de incerteza. Confira o PDF original.');
  if(q.sourceUrl&&!safeSourceUrl(q.sourceUrl))record(q,'source','Link de origem inválido.');
  if(q.legalPack&&(!q.sourceUrl||!q.legalProvision))record(q,'source','Referência jurídica incompleta.');
  if(!q.subject||!q.topic||q.classification?.needsReview||q.needsReview)record(q,'classification','Matéria, assunto ou classificação precisa de conferência.');
  if(owned&&flag?.qualityReport?.open)record(q,'report',String(flag.qualityReport.reason||'Questão sinalizada pelo estudante.'));
  // Personal history is not a population difficulty calibration.
  if(h&&h.correct+h.wrong>=6){
   const rate=h.correct/(h.correct+h.wrong);
   if(q.difficulty==='Fácil'&&rate<=.33||q.difficulty==='Difícil'&&rate>=.9)record(q,'difficulty','Seu histórico de pelo menos seis tentativas diverge do nível estimado. Não alteramos a dificuldade.');
  }
  const fp=questionFingerprint(q);
  if(fp){
   const prior=exact.get(fp);
   if(prior){const type=questionAnswerIdentity(prior)===questionAnswerIdentity(q)?'duplicate':'conflict',why=type==='duplicate'?'Enunciado e alternativas idênticos; confirme a origem.':'Mesmo conteúdo, mas gabaritos diferentes. Nenhuma resposta foi alterada.';record(q,type,why,prior.id);record(prior,type,why,q.id)}
   else exact.set(fp,q);
  }
  if(q.practiceFactIds?.length)for(const f of q.practiceFactIds){related.set(f,(related.get(f)||0)+1)}
  const tokens=qualityShingles(q);
  if(tokens.length){
   const sig=tokens.map(t=>[qualityHash(t),t]).sort((a,b)=>a[0]-b[0]).slice(0,6).map(t=>t[0]),candidates=new Map();
   for(const band of sig){const key=String(band),bucket=buckets.get(key)||[];for(const prior of bucket)candidates.set(prior.q.id,prior);if(bucket.length<16){bucket.push({q,tokens});buckets.set(key,bucket)}}
   let hits=0;for(const {q:prior,tokens:pt} of candidates.values()){if(hits>=3)break;compared++;if(Math.min(tokens.length,pt.length)/Math.max(tokens.length,pt.length)<.72)continue;const sim=qualitySimilarity(tokens,pt);if(sim>=.82&&questionFingerprint(prior)!==fp){const why='Enunciado semelhante (≥82% de trigramas em comum). Compare alternativas e contexto.';record(q,'similar',why,prior.id);record(prior,'similar',why,q.id);hits++}}
  }
 }
 const source=new Map(list.map(x=>[x.q.id,x])),rows=[...issues.values()].map(r=>({...r,...source.get(r.id)}));
 const stats=Object.fromEntries(Object.keys(SQ1_QUALITY_LABELS).map(k=>[k,rows.filter(r=>r.issues.some(i=>i.type===k)).length]));
 const severity=r=>r.issues.some(i=>['invalid','key','ambiguous','conflict','report'].includes(i.type))?0:r.issues.some(i=>['source','classification'].includes(i.type))?1:2;
 rows.sort((a,b)=>severity(a)-severity(b)||Number(b.owned)-Number(a.owned)||String(a.id).localeCompare(String(b.id)));
 return {total:list.length,rows,stats,related:[...related.values()].filter(n=>n>1).length,compared,at:now(),includeCatalog};
}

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
 '<div class="grid two mobile-stack"><section class="panel stack"><h2>Novo bloco</h2>'+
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
 const items=list.map(q=>({q,rank:(isErrorPending(q.id,history,S.flags)?0:history.get(q.id)?.graded?2:1)+Math.random()})).sort((a,b)=>a.rank-b.rank);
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
 const next=revisions.size?old.map(q=>revisions.has(q.id)?exerciseForOwner(q,revisions.get(q.id)):q):old;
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
 (typeof lawWarning==='function'?lawWarning(q):'')+'<div class="question-statement">'+(e.confirmed&&(!e.correct||e.guessed)?reverseHighlight(q.statement):esc(q.statement))+'</div>'+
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

// Cada linha traz dispositivo, contraste e motivo. As duas leituras são montadas separadamente.
const CF_RULES=[
`1º, caput|O Brasil adota a forma de Estado [federativa|unitária].|A Federação distribui autonomia entre entes políticos.
1º, caput|Um Estado que pretenda separar-se do Brasil encontra uma união [indissolúvel|dissolúvel mediante plebiscito estadual].|O voto local não cria direito de secessão.
1º, caput|Na formação da Federação brasileira, os Municípios [estão incluídos|foram excluídos].|A enumeração alcança também o plano municipal.
1º, caput|O Distrito Federal [integra|não integra] a união indissolúvel descrita no primeiro artigo.|Sua organização especial não o exclui do pacto.
1º, caput|A forma de governo indicada no nome constitucional do Brasil é a [república|monarquia].|Governo e forma de Estado são classificações distintas.
1º, caput|O Estado brasileiro é qualificado como [democrático de direito|exclusivamente de direito, sem qualificação democrática].|A democracia é expressa no texto inaugural.
1º, I|A soberania está entre os [fundamentos da República|objetivos fundamentais do art. 3º].|Não confunda soberania com independência nacional no plano externo.
1º, II|A cidadania é [fundamento da República|princípio listado no art. 4º].|A classificação pedida é a do primeiro artigo.
1º, III|A dignidade da pessoa humana é [fundamento constitucional|objetivo enumerado no art. 3º].|Os objetivos são tarefas do Estado. A dignidade está na base da República.
1º, IV|O fundamento ligado aos valores sociais do trabalho [inclui a livre iniciativa|exclui a livre iniciativa].|A Constituição reuniu trabalho e iniciativa privada no mesmo inciso.
1º, V|O rol de fundamentos acolhe o [pluralismo político|monopólio político de um partido].|O texto protege a diversidade de posições políticas.
1º, parágrafo único|A titularidade originária de todo o poder pertence [ao povo|ao Congresso Nacional].|O representante exerce poder que emana do povo.
1º, parágrafo único|A participação política do povo [pode ser direta|depende sempre de intermediários eleitos].|A representação convive com instrumentos diretos.
1º, parágrafo único|Quando o povo exerce o poder por representação, o dispositivo menciona representantes [eleitos|escolhidos livremente pelo Executivo].|A eleição dá fundamento a essa representação.
2º|A relação constitucional entre os Poderes combina independência e [harmonia|subordinação ao Executivo].|A separação não cria uma hierarquia geral.
2º|Na enumeração dos Poderes da União, o Ministério Público [não constitui um quarto Poder|é o quarto Poder].|A lista contém Legislativo, Executivo e Judiciário.
3º, I|Construir uma sociedade livre, justa e solidária é [objetivo fundamental|fundamento listado no art. 1º].|O verbo construir indica uma tarefa constitucional.
3º, II|Garantir o desenvolvimento nacional é [objetivo da República|princípio exclusivo das relações internacionais].|O desenvolvimento aparece como finalidade interna.
3º, III|Quanto à pobreza e à marginalização, a Constituição determina [erradicar ambas|apenas reduzir ambas].|Erradicar se refere à pobreza e à marginalização.
3º, III|A meta relativa às desigualdades sociais e regionais emprega o verbo [reduzir|erradicar].|A banca pode inverter os dois verbos do mesmo inciso.
3º, IV|A promoção do bem de todos combate [também formas de discriminação não enumeradas|somente preconceitos expressamente enumerados].|O dispositivo encerra a lista com uma cláusula aberta.
4º, II|Na política externa, o princípio expresso é a [prevalência dos direitos humanos|subordinação dos direitos humanos ao interesse comercial].|É uma diretriz internacional específica.
4º, III e IV|Autodeterminação dos povos e não intervenção são [princípios internacionais|objetivos expressos do art. 3º].|Ambos orientam as relações do Brasil com outros povos.
4º, VI a VIII|A defesa da paz é compatível com o repúdio constitucional [ao terrorismo e ao racismo|somente ao terrorismo, sem menção ao racismo].|O inciso VIII reúne as duas formas de repúdio.
4º, parágrafo único|A integração latino-americana pretendida pelo Brasil [abrange também cultura e política|limita-se às trocas comerciais].|O projeto de comunidade envolve ainda as dimensões econômica e social.`,
`5º, II|Uma obrigação imposta ao cidadão exige fundamento [em lei|apenas na preferência pessoal do agente].|A legalidade impede imposições arbitrárias.
5º, III|Um suspeito preso em flagrante [continua protegido contra tratamento degradante|perde a proteção contra tratamento degradante].|A vedação não depende da situação processual.
5º, IV|Na manifestação do pensamento, o anonimato é [vedado|garantido irrestritamente].|Liberdade de expressão não impede responsabilização.
5º, V|A resposta proporcional ao agravo [pode coexistir com indenização|exclui toda indenização].|O texto admite reparação além da resposta.
5º, VI|A proteção da liberdade religiosa [alcança os locais de culto|restringe-se à crença íntima].|A expressão coletiva da fé também recebe proteção.
5º, XI|Sem consentimento ou emergência, o cumprimento de ordem judicial de ingresso domiciliar ocorre [durante o dia|a qualquer hora].|A ordem judicial isolada não afasta a limitação temporal.
5º, XI|Se há pedido de socorro dentro de uma casa à noite, a entrada para auxiliar [é admitida sem mandado|depende de ordem judicial prévia].|Prestar socorro é uma exceção autônoma.
5º, XII|A interceptação de comunicações telefônicas para investigação criminal, nos termos legais, requer ordem [judicial|apenas do delegado].|O pedido da autoridade policial não substitui a decisão do juiz.
5º, XVI|Para reunião pacífica e sem armas em praça pública, sem frustrar reunião anterior, exige-se [prévio aviso|autorização discricionária da polícia].|Avisar a autoridade não significa pedir permissão.
5º, XVII|A liberdade de associação para fins lícitos [exclui associações paramilitares|inclui associações paramilitares].|O caráter paramilitar é vedado expressamente.
5º, XIX|A dissolução compulsória de associação exige decisão judicial [transitada em julgado|ainda sujeita a recurso].|A suspensão de atividades também exige decisão judicial, mas não o trânsito em julgado.
5º, XX|O associado que pretende sair [pode desligar-se|precisa permanecer até autorização estatal].|A liberdade associativa inclui o direito de não permanecer.
5º, XXV|No uso de bem particular por iminente perigo público, a indenização posterior depende [de dano|apenas do uso, ainda sem prejuízo].|A requisição não gera pagamento automático.
5º, XXXV|A tutela judicial alcança [lesão ou ameaça a direito|somente lesão consumada].|A garantia permite proteção preventiva.
5º, XXXIX|A definição de crime exige [lei anterior ao fato|regulamento policial posterior ao fato].|A reserva legal penal se combina com a anterioridade.
5º, XL|Uma lei penal posterior mais favorável ao réu [retroage|jamais retroage].|O benefício é a exceção à irretroatividade penal.
5º, XLIX|A integridade assegurada aos presos é [física e moral|exclusivamente física].|A custódia não elimina a proteção moral.
5º, LVI|Em processo, provas obtidas por meios ilícitos são [inadmissíveis|automaticamente válidas se a acusação for grave].|A gravidade da imputação não cria essa autorização.
5º, LXIII|O preso informado de seus direitos [pode permanecer calado|é obrigado a responder sobre os fatos].|O silêncio é assegurado expressamente.
5º, LXV|Diante de prisão ilegal, a autoridade judicial deve [relaxá-la imediatamente|aguardar a sentença final para relaxá-la].|A ilegalidade exige resposta imediata.
5º, LXVIII|Contra ameaça ilegal à locomoção, o remédio específico é [habeas corpus|habeas data].|O primeiro protege a liberdade de ir e vir.
5º, LXXII|Para conhecer dados próprios em banco de caráter público, o instrumento específico é [habeas data|mandado de injunção].|A questão trata de informação pessoal, não de omissão normativa.
6º|A segurança [integra|não integra] o rol constitucional de direitos sociais.|A segurança também aparece entre os direitos individuais.
12, § 3º, VI|O cargo de oficial das Forças Armadas é reservado a [brasileiro nato|qualquer brasileiro, inclusive naturalizado].|A reserva expressa não se estende automaticamente a toda carreira estadual.
14, § 2º|Durante o serviço militar obrigatório, os conscritos [não podem alistar-se como eleitores|são obrigados a se alistar como eleitores].|A restrição específica não alcança indistintamente todos os militares.`,
`18|Os entes políticos da Federação são [autônomos|individualmente soberanos].|A soberania pertence à República Federativa.
18, § 1º|A capital federal é [Brasília|a cidade do Rio de Janeiro].|O dispositivo nomeia a cidade, não a unidade federativa.
18, § 2º|Os Territórios Federais integram [a União|o Estado mais próximo].|Território não é ente federativo autônomo.
18, § 3º|Para desmembrar um Estado, a consulta à população diretamente interessada ocorre por [plebiscito|referendo posterior à criação].|A consulta antecede a deliberação por lei complementar federal.
19, I|A colaboração estatal de interesse público com entidades religiosas [é ressalvada na forma da lei|é sempre proibida].|A laicidade não impede toda colaboração.
19, II|Um Município [não pode|pode livremente] recusar fé a documento público válido de outro ente.|A proibição vale para todos os entes.
20, III|Um rio que banha dois Estados pertence [à União|exclusivamente ao Estado da nascente].|O alcance interestadual determina o domínio federal.
20, IX|Recursos minerais do subsolo pertencem [à União|automaticamente ao proprietário do solo].|O domínio mineral é separado do imobiliário.
21, I|Manter relações com Estados estrangeiros é competência [da União|privativa de cada Município].|Trata-se de atuação externa federal.
22, I|A competência legislativa privativa sobre direito penal pertence [à União|aos Municípios].|Distingue-se legislar sobre crimes de executar o policiamento.
22, XI|Legislar sobre trânsito e transporte é competência privativa [da União|dos Estados].|Fiscalizar o trânsito não transfere a competência legislativa geral.
22, XXI|As normas gerais sobre organização das polícias militares são matéria legislativa [da União|exclusivamente municipal].|A atuação estadual da PM não muda a competência sobre normas gerais.
22, parágrafo único|Para autorizar Estados a legislar sobre questões específicas do art. 22, exige-se [lei complementar|portaria ministerial].|A autorização é específica e tem veículo normativo próprio.
23, II|Cuidar da saúde é competência administrativa [comum aos entes federativos|exclusiva do Distrito Federal].|O dispositivo distribui tarefas materiais.
24, § 1º|Na legislação concorrente, cabe à União estabelecer [normas gerais|somente regras municipais individuais].|O Estado pode suplementar as normas nacionais.
24, § 4º|A norma geral federal superveniente [suspende a eficácia da lei estadual no que contrariar|revoga integralmente toda lei estadual sobre o tema].|O efeito é limitado à incompatibilidade.
25, § 1º|As competências que a Constituição não veda aos Estados são a eles [reservadas|sempre negadas].|É a competência residual estadual.
30, I|Legislar sobre assunto de interesse local compete [ao Município|exclusivamente ao Senado].|A predominância local orienta essa atribuição.
32|A divisão do Distrito Federal em Municípios é [vedada|obrigatória].|O DF reúne competências estaduais e municipais.
37, caput|O princípio da eficiência alcança [também a administração indireta|somente a administração direta].|O alcance inclui todos os Poderes e esferas.
37, II|A nomeação para cargo em comissão declarado em lei de livre nomeação e exoneração [é ressalvada da exigência de concurso|sempre exige concurso específico].|A exceção não se aplica indistintamente a cargos efetivos.
37, III|O concurso público pode ter validade inicial de [até dois anos|até quatro anos].|A prorrogação única por igual período não aumenta o limite inicial.
37, § 6º|O regresso contra o agente causador do dano pressupõe [dolo ou culpa|responsabilidade automática sem dolo ou culpa].|Separe a responsabilidade da pessoa jurídica da responsabilidade regressiva.
41|O servidor concursado nomeado para cargo efetivo preenche o requisito temporal de estabilidade após [três anos de efetivo exercício|um ano contado da inscrição].|O tempo de exercício não dispensa a avaliação especial.
42|As polícias militares organizam-se com base em [hierarquia e disciplina|autonomia individual sem hierarquia].|O fundamento da organização militar estadual é expresso.`,
`44|O Congresso Nacional é composto pela Câmara dos Deputados e [pelo Senado Federal|pelo Tribunal de Contas da União].|O TCU auxilia o controle externo, mas não é casa legislativa.
44, parágrafo único|Uma legislatura dura [quatro anos|oito anos].|Não confunda legislatura com mandato de senador.
45|Os deputados federais representam [o povo|exclusivamente os governos estaduais].|A representação das unidades federadas cabe ao Senado.
45|A eleição para a Câmara dos Deputados adota o sistema [proporcional|majoritário].|O sistema majoritário é usado para o Senado.
46|O Senado representa [Estados e Distrito Federal|apenas Municípios].|Cada unidade representada tem o mesmo número de senadores.
46, § 1º|Pernambuco elege [três|cinco] senadores.|A população interfere na Câmara, não nessa quantidade.
46, § 1º|Um mandato de senador dura [oito|quatro] anos.|A duração corresponde a duas legislaturas.
46, § 2º|A renovação do Senado ocorre alternadamente por [um e dois terços|metades iguais].|A renovação parcial ocorre de quatro em quatro anos.
47|Salvo regra diversa, a deliberação das Casas exige presença da [maioria absoluta|quarta parte] dos membros.|A presença mínima é diferente da maioria de votos necessária.
49, II|Autorizar o Presidente a declarar guerra é atribuição [do Congresso Nacional|do STF].|A decisão política envolve o Legislativo federal.
51, I|Para autorizar a instauração de processo contra o Presidente, a Câmara exige [dois terços|um terço] de seus membros.|Autorizar a instauração é diferente de julgar o mérito.
52, I|Nos crimes de responsabilidade, o julgamento do Presidente cabe [ao Senado|à Câmara dos Deputados].|A Câmara exerce o juízo de autorização.
53|A inviolabilidade parlamentar por opiniões, palavras e votos abrange as esferas [civil e penal|apenas penal].|O texto nomeia as duas esferas de proteção.
58, § 3º|O requerimento de CPI na Câmara exige apoio de [um terço|dois terços] de seus membros.|Também se exige fato determinado e prazo certo.
60, § 1º|Durante intervenção federal, emendar a Constituição é [vedado|permitido sem restrições].|Há limitação circunstancial ao poder de reforma.
60, § 2º|Uma PEC exige em cada Casa [dois turnos|turno único] de votação.|O rito se repete nas duas Casas.
60, § 2º|Em cada turno de uma PEC, exige-se aprovação de [três quintos dos membros|maioria simples dos presentes].|A base de cálculo é a composição da Casa.
60, § 4º, III|Uma proposta tendente a abolir a separação dos Poderes [não pode sequer ser deliberada|pode ser aprovada pelo rito comum de emenda].|Trata-se de limite material à reforma.
62|A edição de medida provisória exige relevância [e urgência|ou mera conveniência política].|Os dois pressupostos constitucionais são cumulativos.
62, § 1º, I, b|Uma medida provisória que crie crime trata de matéria [vedada|permitida em caso de urgência].|O direito penal está entre as limitações materiais.
69|Lei complementar exige [maioria absoluta|maioria simples dos presentes].|Considere o total de membros e não só os presentes.
76|O Executivo federal é exercido pelo Presidente com auxílio [dos Ministros de Estado|dos presidentes dos tribunais].|Auxílio ministerial não significa exercício colegiado da Presidência.
101|O STF é composto por [onze|quinze] ministros.|O número é fixado diretamente pela Constituição.
129, I|Promover privativamente a ação penal pública, na forma da lei, é função [do Ministério Público|da Polícia Militar].|A atuação policial não transfere titularidade da ação.
129, VII|O controle externo da atividade policial é função institucional [do Ministério Público|da Defensoria Pública].|Controle externo e corregedoria interna são funções distintas.`,
`136|A decretação do estado de defesa compete [ao Presidente da República|a cada governador].|Mesmo uma crise localizada exige a competência presidencial.
136|Antes de decretar estado de defesa, o Presidente deve [ouvir os dois conselhos constitucionais previstos|obter autorização de cada governador].|São ouvidos o Conselho da República e o Conselho de Defesa Nacional.
136|O estado de defesa recai em locais [restritos e determinados|necessariamente coincidentes com todo o território nacional].|A delimitação geográfica integra o próprio instituto.
136, § 2º|A duração inicial do estado de defesa é de [até trinta dias|até noventa dias].|A prorrogação não se soma ao limite inicial para definir o primeiro decreto.
136, § 2º|Persistindo as causas, o estado de defesa admite [uma prorrogação por igual período|prorrogações ilimitadas].|Não aplique a disciplina do estado de sítio.
136, § 3º, III|No estado de defesa, a prisão ou detenção acima de dez dias exige autorização [judicial|do comandante local apenas].|O regime excepcional preserva o controle judicial.
136, § 3º, IV|Mesmo durante o estado de defesa, a incomunicabilidade do preso é [vedada|automaticamente autorizada].|A crise não autoriza isolar juridicamente o preso.
136, § 4º|Após decretar estado de defesa, o Presidente submete o ato ao Congresso em [24 horas|dez dias].|Dez dias é o prazo de apreciação congressual.
136, § 7º|Se o Congresso rejeita o decreto, o estado de defesa cessa [imediatamente|somente ao vencer o prazo inicial].|A rejeição retira o suporte para sua continuidade.
137|A decretação de estado de sítio exige [autorização prévia do Congresso|mera comunicação posterior ao Congresso].|A posição do controle parlamentar distingue os dois regimes.
137, I|A comprovada ineficácia de medida tomada no estado de defesa [pode fundamentar|jamais pode fundamentar] pedido de estado de sítio.|O agravamento não dispensa autorização parlamentar.
138, § 1º|Por comoção grave de repercussão nacional, o sítio admite prorrogações de [até trinta dias cada|até noventa dias cada].|A hipótese de guerra tem disciplina temporal diferente.
138, § 3º|Durante as medidas coercitivas do estado de sítio, o Congresso [permanece em funcionamento|fica obrigatoriamente dissolvido].|A fiscalização parlamentar não é suspensa.
141|O término do estado de sítio [preserva|elimina] a responsabilidade pelos ilícitos praticados na sua execução.|Cessação de efeitos não equivale a anistia.
142|As Forças Armadas compreendem [Marinha, Exército e Aeronáutica|Exército, PM e Polícia Federal].|As polícias militares são forças auxiliares e não integrantes dessa tríade.
142|A autoridade suprema das Forças Armadas é [o Presidente da República|o governador do Estado onde atuam].|Não confunda comando federal com subordinação das PMs.
142, § 3º, IV|Ao militar das Forças Armadas, sindicalização e greve são [proibidas|liberadas após aviso].|O aviso prévio não supera a vedação militar.
143, § 1º|Em tempo de paz, a objeção de consciência após alistamento pode levar a [serviço alternativo|dispensa automática de qualquer prestação].|O serviço alternativo segue a forma legal.
144, caput|A segurança pública é dever do Estado e responsabilidade [de todos|apenas de agentes uniformizados].|O dever estatal convive com a responsabilidade coletiva.
144, § 1º, IV|A polícia judiciária da União é exercida com exclusividade pela [Polícia Federal|Polícia Rodoviária Federal].|O adjetivo federal não torna os órgãos intercambiáveis.
144, § 4º|As polícias civis são dirigidas por [delegados de polícia de carreira|oficiais da Polícia Militar].|O texto define quem dirige o órgão civil.
144, § 4º|Na atribuição geral das polícias civis de apurar infrações penais, a Constituição [excetua as militares|inclui expressamente as militares].|Há também ressalva da competência da União.
144, § 5º|A missão constitucional da PMPE inclui polícia ostensiva e [preservação da ordem pública|polícia judiciária exclusiva da União].|A polícia judiciária da União cabe à PF, conforme o § 1º, IV.
144, § 5º|A execução das atividades de defesa civil é atribuída expressamente [aos corpos de bombeiros militares|à Polícia Federal no lugar dos bombeiros].|A lei pode prever outras tarefas dos bombeiros.
144, § 6º|Na estrutura estadual, a PMPE subordina-se [ao governador de Pernambuco|diretamente ao comandante do Exército].|Ser força auxiliar e reserva do Exército não muda a subordinação estadual.`,
`145, I|A Constituição admite que os Municípios instituam [impostos de sua competência|apenas taxas, nunca impostos].|A competência municipal inclui tributos como o IPTU.
145, II|O exercício do poder de polícia pode justificar a cobrança de [taxa|contribuição de melhoria].|Poder de polícia é atividade administrativa e não se restringe à PM.
145, II|A taxa de serviço pressupõe serviço [específico e divisível|geral e indivisível].|A individualização distingue essa cobrança.
145, II|O uso de serviço específico e divisível colocado à disposição do contribuinte pode ser [efetivo ou potencial|necessariamente efetivo].|A utilização potencial está expressa no texto.
145, III|A contribuição de melhoria está vinculada a [obra pública|qualquer contratação de servidor].|O fato relevante não é o mero gasto com pessoal.
145, § 2º|Taxas [não podem|devem sempre] ter base de cálculo própria de impostos.|A restrição trata da base própria de imposto.
148|Empréstimos compulsórios são instituídos pela [União|prefeitura].|A competência é federal mesmo em calamidade local.
148|A espécie normativa exigida para empréstimo compulsório é [lei complementar|decreto autônomo].|A urgência da despesa não elimina a exigência formal.
148, parágrafo único|A aplicação dos recursos de empréstimo compulsório [é vinculada à despesa que o fundamentou|é inteiramente livre].|A causa da instituição condiciona o uso do dinheiro.
150, I|Como regra, exigir tributo depende de [lei que o estabeleça|simples comunicado da repartição].|A legalidade tributária protege o contribuinte.
150, III, a|Cobrar tributo novo sobre fato gerador anterior à vigência da lei é [vedado|obrigatório].|A questão testa a irretroatividade.
150, IV|A utilização de tributo com efeito de confisco é [proibida|autorizada por mera conveniência fiscal].|O poder de tributar encontra limite constitucional.
150, VI, d|A imunidade de livros, jornais e periódicos alcança [o papel destinado à impressão deles|todo e qualquer papel usado no comércio].|A finalidade do papel delimita a regra.
151, III|À União é [vedado|livremente permitido] instituir isenções de tributos da competência municipal.|A proibição protege a autonomia tributária.
153, I|O imposto de importação de produtos estrangeiros cabe [à União|aos Estados].|A entrada de produto estrangeiro remete à competência federal.
153, III|O imposto sobre renda e proventos pertence à competência [federal|municipal].|Repartição da receita não muda competência para instituir.
155, I|O imposto sobre doação de bens e direitos é de competência [estadual e distrital|exclusivamente municipal].|Doação é transmissão gratuita.
155, III|A competência para instituir IPVA pertence [aos Estados e ao DF|somente à União].|A partilha de receitas não altera essa atribuição.
156, I|A propriedade predial e territorial urbana é objeto de imposto de competência [municipal|federal exclusiva].|A classificação urbana diferencia o IPTU do ITR.
164|A emissão de moeda pela União é exercida exclusivamente [pelo Banco Central|pela Caixa Econômica Federal].|Banco público comercial não recebe a função emissora.
164, § 1º|O Banco Central [não pode|pode livremente] conceder empréstimo direto ao Tesouro Nacional.|A vedação também alcança empréstimo indireto.
165|As leis do ciclo orçamentário são de iniciativa [do Executivo|exclusiva do Judiciário].|Iniciativa do projeto é distinta de sua aprovação.
165, § 1º|O plano plurianual organiza diretrizes, objetivos e metas de forma [regionalizada|necessariamente uniforme e sem regionalização].|O PPA trata também de programas de duração continuada.
165, § 2º|A lei que orienta a elaboração do orçamento anual é [a LDO|a lei orgânica municipal em substituição à LDO].|A LDO faz a ligação entre planejamento e orçamento.
167, I|Iniciar programa ou projeto ausente da lei orçamentária anual é [vedado|obrigatório se houver anúncio político].|O anúncio de uma ação não equivale à previsão orçamentária.`,
`170|A ordem econômica se funda na valorização do trabalho humano e na [livre iniciativa|estatização obrigatória dos meios de produção].|Os dois fundamentos convivem.
170|A finalidade constitucional da ordem econômica é assegurar existência digna [a todos|somente aos empresários].|A justiça social orienta essa finalidade.
170, I|A soberania nacional [integra|não integra] os princípios da ordem econômica.|O conceito aparece também em outros títulos.
170, II e III|Na ordem econômica, a propriedade privada [convive com a função social|afasta a função social].|Os incisos consecutivos protegem valores complementares.
170, IV|A livre concorrência é [princípio econômico expresso|prática constitucionalmente vedada].|Concorrência e iniciativa aparecem em posições distintas do artigo.
170, V|A defesa do consumidor [faz parte|não faz parte] do rol de princípios econômicos.|Não se limita ao campo dos direitos individuais.
170, VI|Na defesa ambiental, o tratamento de produtos pode variar conforme [seu impacto ambiental|somente a nacionalidade do consumidor].|O impacto pode envolver processos de elaboração e prestação.
170, VII|A ordem econômica busca reduzir desigualdades [regionais e sociais|apenas regionais].|O inciso abrange dois aspectos.
170, VIII|A busca do pleno emprego é [princípio econômico|garantia de cargo público a cada cidadão].|A diretriz não equivale à investidura individual.
170, parágrafo único|Como regra, exercer atividade econômica independe de autorização pública, ressalvados [os casos previstos em lei|os casos definidos por vontade pessoal do fiscal].|A exceção precisa de fundamento legal.
172|Ao disciplinar capital estrangeiro, a lei deve considerar [o interesse nacional|apenas a vontade do investidor].|O dispositivo trata também de reinvestimentos e lucros.
173|Ressalvadas hipóteses constitucionais, a exploração econômica direta pelo Estado exige necessidade ligada à segurança nacional ou [a relevante interesse coletivo definido em lei|à mera preferência do gestor].|A Constituição condiciona a atuação empresarial direta.
173, § 2º|Empresas públicas [não podem|podem livremente] receber privilégios fiscais não extensivos ao setor privado.|A restrição também alcança sociedades de economia mista.
174|O planejamento estatal é [determinante para o setor público|apenas facultativo para o setor público].|O caráter indicativo diz respeito ao setor privado.
174|Para o setor privado, o planejamento estatal é [indicativo|sempre vinculante].|Não confunda planejamento com normas obrigatórias de fiscalização.
175|A delegação de serviço público por concessão ou permissão exige [licitação|mera indicação política].|A prestação direta permanece possível.
176|Para exploração, a propriedade das jazidas é [distinta da propriedade do solo|automaticamente incorporada à propriedade do solo].|O domínio dos recursos minerais cabe à União.
179|O tratamento jurídico diferenciado das pequenas empresas envolve [todos os entes federativos|apenas a União].|A simplificação é uma forma de incentivo.
180|Incentivar o turismo como fator de desenvolvimento cabe [também aos Municípios|exclusivamente ao governo federal].|O artigo distribui a tarefa entre as esferas federativas.
182|A execução da política de desenvolvimento urbano cabe ao poder público [municipal|exclusivamente federal].|As diretrizes gerais legais não transferem a execução.
182, § 1º|O plano diretor é aprovado pela [Câmara Municipal|Assembleia Legislativa estadual].|A política urbana tem instrumento básico municipal.
182, § 2º|O cumprimento da função social urbana toma por referência as exigências fundamentais [do plano diretor|do contrato de financiamento bancário].|O parâmetro é a ordenação da cidade.
183|Na usucapião urbana do art. 183, a área máxima é [250 m²|500 m²].|Também há requisitos de tempo, moradia e ausência de outro imóvel.
183, § 3º|Um imóvel público urbano [não pode|pode] ser adquirido por usucapião.|O prazo não altera a proteção do bem público.
184|A desapropriação por interesse social para reforma agrária do imóvel rural que descumpre a função social compete [à União|ao Município].|Separe a reforma agrária federal da política urbana municipal.`,
`193|A base da ordem social é o primado [do trabalho|da arrecadação tributária].|Bem-estar e justiça sociais são objetivos.
194|A seguridade reúne saúde, previdência e [assistência social|segurança pública].|A segurança pública tem regime constitucional próprio.
194|As ações integradas da seguridade partem [dos Poderes Públicos e da sociedade|exclusivamente de entidades privadas].|A iniciativa é compartilhada.
194, parágrafo único, IV|O valor dos benefícios da seguridade é protegido pela [irredutibilidade|livre redução administrativa].|A diretriz impede redução arbitrária do valor.
195|O financiamento da seguridade envolve [toda a sociedade|apenas os trabalhadores empregados].|Há financiamento direto e indireto.
196|O acesso à saúde é direito [de todos|somente de quem contribui para o INSS].|A universalidade distingue saúde de previdência contributiva.
196|As políticas de saúde devem promover acesso [universal e igualitário|restrito aos segurados empregados].|Prevenção e recuperação fazem parte das ações.
197|As ações e serviços de saúde são de [relevância pública|interesse apenas comercial].|A execução privada não elimina a fiscalização pública.
198, I|A organização do SUS prevê [descentralização com direção única em cada esfera|centralização exclusiva na União].|Direção única em cada esfera não significa comando federal exclusivo.
198, II|A prioridade preventiva no SUS [preserva|elimina] os serviços assistenciais.|A integralidade impede excluir a assistência.
198, III|A comunidade [participa|é excluída] da organização do SUS como diretriz constitucional.|A participação popular integra o modelo.
199|A assistência à saúde é [livre à iniciativa privada|monopólio estatal absoluto].|O serviço privado convive com o sistema público.
201|O regime geral de previdência tem caráter [contributivo|independente de qualquer contribuição por definição].|A filiação obrigatória também caracteriza o regime.
203|A assistência social é prestada a quem dela necessitar [independentemente de contribuição|só após contribuição previdenciária].|Necessidade e contribuição são critérios diferentes.
205|A educação é dever [do Estado e da família|apenas da escola pública].|A sociedade também colabora.
206, I|A igualdade educacional alcança [acesso e permanência|apenas matrícula inicial].|O dever continua depois do ingresso.
208, I|A educação básica obrigatória e gratuita compreende a faixa [dos 4 aos 17 anos|dos 7 aos 14 anos apenas].|Há oferta gratuita também a quem não a cursou na idade própria.
215|Garantir o exercício dos direitos culturais é dever [do Estado|exclusivo de associações privadas].|O poder público deve apoiar a difusão cultural.
216|O patrimônio cultural brasileiro pode incluir bens [materiais e imateriais|apenas materiais].|Formas de expressão também podem integrar o patrimônio.
217|O fomento estatal ao esporte abrange práticas [formais e não formais|somente profissionais].|O esporte é direito de cada pessoa.
225|A defesa ambiental cabe [ao poder público e à coletividade|apenas aos órgãos públicos].|A responsabilidade compartilhada protege também gerações futuras.
226, § 8º|Para coibir violência familiar, o Estado deve [criar mecanismos de proteção|abster-se de qualquer atuação].|A proteção alcança cada integrante da família.
227|Assegurar direitos de crianças e adolescentes com absoluta prioridade incumbe [à família, à sociedade e ao Estado|somente aos pais].|A responsabilidade constitucional é compartilhada.
228|Quem tem 17 anos é penalmente [inimputável, sujeito à legislação especial|imputável como adulto por decisão policial].|Inimputabilidade não significa ausência de responsabilização especial.
230, § 2º|Para maiores de 65 anos, a gratuidade expressa alcança [transportes coletivos urbanos|todo transporte aéreo internacional].|A modalidade do transporte delimita a garantia.`,
`234|Na criação de Estado, a União [não pode|deve] assumir encargos de pessoal inativo em decorrência dessa criação.|A vedação alcança assunção direta e indireta.
234|A proibição de assumir encargos de dívida na criação de Estado alcança [também a administração indireta|somente a administração direta].|A norma inclui dívidas internas e externas.
235|As regras básicas especiais para um novo Estado abrangem seus primeiros [dez anos|dois anos].|O marco temporal é a criação do Estado.
235, I|No regime inicial do art. 235, um Estado com 500 mil habitantes terá [17|30] deputados estaduais.|A população é inferior ao limite de 600 mil.
235, II|Nos primeiros dez anos de um Estado novo, o limite de secretarias do governo é [dez|vinte].|Trata-se de teto e não de quantidade mínima.
235, III|No regime inicial do novo Estado, o Tribunal de Contas terá [três|sete] membros.|Sete é o número previsto para o Tribunal de Justiça.
235, IV|Na organização inicial do novo Estado, o Tribunal de Justiça terá [sete|três] desembargadores.|Não troque a composição do TJ com a do Tribunal de Contas.
235, V|Os primeiros desembargadores do Estado recém-criado são nomeados [pelo governador eleito|pelo prefeito da capital].|A escolha deve seguir os critérios do próprio inciso.
235, XI|No regime especial de criação de Estado, a despesa orçamentária de pessoal fica limitada a [50%|80%] da receita estadual.|O limite é específico para o período inicial.
236|Os serviços notariais e de registro são exercidos [em caráter privado por delegação pública|exclusivamente por órgão público sem delegação].|A natureza da delegação difere da forma de exercício.
236, § 1º|A fiscalização dos atos dos notários cabe ao [Poder Judiciário|Poder Legislativo municipal].|A lei disciplina essa fiscalização.
236, § 2º|As normas gerais sobre fixação de emolumentos cartorários exigem [lei federal|decreto municipal].|Normas gerais não se confundem com cada tabela local.
236, § 3º|Para ingressar na atividade notarial e registral, exige-se [concurso de provas e títulos|apenas indicação pessoal].|O exercício privado não afasta a seleção pública.
236, § 3º|Uma serventia não pode ficar vaga sem abertura de concurso por mais de [seis meses|dois anos].|O limite se refere à abertura do concurso, não ao seu encerramento.
237|O controle e a fiscalização do comércio exterior são atribuídos no texto constitucional [ao Ministério da Fazenda|ao Ministério da Educação].|O critério é a defesa dos interesses fazendários nacionais.
238|A disciplina legal da venda de combustíveis [inclui álcool carburante|exclui expressamente álcool carburante].|O artigo não se restringe ao petróleo.
240|O art. 240 ressalva contribuições compulsórias [dos empregadores|exclusivamente dos empregados] destinadas às entidades privadas ali descritas.|A base mencionada é a folha de salários.
241|Os consórcios públicos e convênios de cooperação entre entes são disciplinados [por lei|apenas por ajuste verbal].|O dispositivo permite gestão associada de serviços.
242, § 1º|O ensino de História do Brasil deve considerar [diferentes culturas e etnias|somente a contribuição europeia].|O critério é a diversidade na formação do povo.
242, § 2º|O Colégio Pedro II, no Rio de Janeiro, será mantido na esfera [federal|municipal].|A localização não define o ente mantenedor.
243|A expropriação constitucional por culturas ilegais de plantas psicotrópicas pode atingir propriedades [rurais e urbanas|somente rurais].|A localização urbana não exclui a medida, observadas as garantias aplicáveis.
244|A adaptação para acessibilidade prevista no art. 244 [inclui veículos de transporte coletivo já existentes|abrange apenas veículos futuros].|A regra cuida da adaptação do que já existe.
245|A assistência pública aos dependentes carentes de vítima de crime doloso [preserva|extingue] a responsabilidade civil do autor.|O apoio público não substitui a reparação devida pelo causador.
249|Para custear aposentadorias dos próprios servidores, os entes federativos [podem constituir fundos por lei|são proibidos de constituir fundos].|Os recursos podem complementar os do tesouro do ente.
250|O fundo constitucional destinado a complementar recursos para benefícios do regime geral pode ser constituído [pela União|exclusivamente pelos Municípios].|O regime geral se diferencia dos regimes dos servidores.`
];
// Hipóteses para aplicação. Índices vinculam cada caso à regra e ao comentário.
const CF_CASES=[
[[1,'Uma assembleia estadual aprovou por unanimidade a saída do Estado da Federação. A votação [não torna a separação válida|basta para validar a separação].'],[9,'Um aluno excluiu a livre iniciativa ao resumir o fundamento constitucional relativo ao trabalho. Seu resumo está [incompleto|correto].'],[12,'Ao explicar uma consulta popular, uma aluna sustenta que os eleitores podem exercer o poder diretamente. A tese é [compatível|incompatível] com a CF.'],[15,'Um instrutor classificou o Ministério Público como quarto Poder da União. Essa classificação está [errada|correta].'],[20,'Uma campanha pública combate uma discriminação não citada nominalmente no inciso IV do art. 3º. Essa finalidade [encontra|não encontra] apoio na cláusula final do inciso.']],
[[5,'À noite, a equipe dispõe apenas de mandado judicial, sem consentimento ou qualquer emergência. A entrada forçada para cumprir a busca domiciliar [deve aguardar o dia|está desde já autorizada].'],[6,'Uma equipe ouve pedido inequívoco de socorro dentro de residência à noite. Para prestar auxílio imediato, os agentes [podem entrar|devem aguardar o amanhecer].'],[8,'O organizador comunicou previamente uma reunião pacífica e sem armas em praça livre, sem conflito de horário. A falta de licença policial [não impede|impede por si só] o encontro.'],[10,'Por decisão administrativa, o Executivo ordenou fechar definitivamente uma associação. O ato [não satisfaz|satisfaz] a exigência constitucional para dissolução compulsória.'],[14,'A conduta de João só foi definida como crime após sua prática. Condená-lo com base nessa lei nova [violaria|respeitaria] a anterioridade penal.']],
[[6,'Um rio banha Pernambuco e outro Estado. Pelo critério da abrangência territorial, seu domínio é [federal|municipal].'],[9,'Uma câmara municipal criou um tipo penal para infrações locais. Sob o ângulo da competência legislativa, a inovação é [inválida|válida por interesse local].'],[15,'Lei estadual válida sobre matéria concorrente entra em conflito parcial com norma geral federal posterior. A parte incompatível [tem a eficácia suspensa|revoga a regra federal].'],[21,'O edital estipulou três anos de validade inicial para o concurso, sem prorrogação. Esse prazo é [incompatível|compatível] com o limite constitucional.'],[23,'Uma servidora concursada para cargo efetivo completou dois anos de efetivo exercício. O requisito temporal de estabilidade [ainda não foi atingido|já foi cumprido].']],
[[5,'Um projeto pretende dar a um Estado mais populoso quatro senadores. Pela regra vigente, essa mudança [contraria|respeita] a representação estadual.'],[13,'Um quarto dos deputados subscreve requerimento de CPI. Quanto ao apoio numérico, o grupo [ainda não atingiu|já atingiu] o mínimo constitucional.'],[14,'Durante intervenção federal em curso, propõe-se promulgar emenda constitucional. A medida [encontra impedimento|é admitida sem ressalva] nesse período.'],[16,'Uma PEC recebeu exatamente metade dos votos dos membros em um turno. O resultado [não atende|atende] ao quórum de aprovação.'],[19,'Por medida provisória, o Executivo federal tipificou uma conduta criminosa. O instrumento escolhido é [inadequado|adequado] para essa finalidade.']],
[[0,'Diante de crise grave, um governador decide decretar pessoalmente estado de defesa em sua capital. A autoridade indicada [não tem|tem] competência para esse ato.'],[4,'Após uma prorrogação do estado de defesa, propõe-se outra pelo mesmo prazo. Essa segunda prorrogação é [vedada|permitida].'],[8,'O Congresso rejeitou o decreto de defesa, que ainda teria dez dias de duração. A medida [cessa desde a rejeição|continua pelos dez dias restantes].'],[21,'Um relatório atribuiu à Polícia Civil a competência geral do § 4º para apurar também crimes militares. A conclusão é [equivocada|correta].'],[24,'Um recruta concluiu que a condição de reserva do Exército retira a PMPE da subordinação ao governador. A conclusão é [falsa|verdadeira].']],
[[6,'Por causa de enchente, um Município instituiu empréstimo compulsório. O ente que tomou a medida [carece de competência|tem competência] para esse tributo.'],[8,'O gestor pretende destinar a outro fim o valor do empréstimo compulsório. A desvinculação proposta [contraria|respeita] a regra constitucional.'],[10,'A lei criou tributo para alcançar fato consumado antes de sua vigência. A cobrança [ofende|observa] a garantia temporal do contribuinte.'],[17,'Uma prefeitura afirma que receber parte da receita do IPVA lhe permite instituir esse imposto. A conclusão é [falsa|verdadeira].'],[19,'Uma proposta atribui a emissão de moeda à Caixa Econômica Federal. A escolha é [incompatível|compatível] com a distribuição constitucional da função.']],
[[12,'Uma estatal reivindica privilégio fiscal sem possibilidade de extensão ao setor privado. O pedido [contraria|observa] a Constituição.'],[14,'Um plano econômico é apresentado a uma empresa privada como orientação. Esse caráter indicativo [é compatível|é incompatível] com a regra de planejamento.'],[20,'O prefeito encaminha o plano diretor à Assembleia Legislativa para aprovação em lugar da Câmara. A escolha do órgão está [incorreta|correta].'],[22,'Uma pessoa ocupa 300 m² e pretende usar a modalidade do art. 183 sobre toda a área. O requisito de dimensão [não foi atendido|foi atendido].'],[23,'Um ocupante pretende adquirir praça pública por usucapião, invocando décadas de posse. A natureza pública do bem [impede|autoriza] a aquisição.']],
[[5,'Uma unidade do SUS exige recolhimento ao INSS para atender um paciente. Sob o critério de universalidade, a exigência é [indevida|devida].'],[9,'O plano local de saúde eliminou todo atendimento assistencial em nome da prevenção. Essa decisão [contraria|cumpre] a integralidade.'],[13,'Apenas a falta de contribuições previdenciárias foi usada para rejeitar pedido de assistência social. O fundamento é [insuficiente|suficiente].'],[17,'Uma escola pública considera um estudante de 16 anos fora da faixa de educação básica obrigatória. A conclusão é [incorreta|correta].'],[23,'Um adolescente praticou o fato aos 17 anos. Aplicar-lhe o regime penal dos adultos pela simples gravidade do ato [contraria|respeita] a Constituição.']],
[[4,'No segundo ano de um Estado recém-criado, foram abertas onze secretarias de governo. O teto constitucional foi [ultrapassado|respeitado].'],[6,'Um novo Estado planeja instalar o Tribunal de Justiça com três desembargadores no primeiro ano. Esse número é [inferior|igual] ao previsto.'],[12,'O filho de um titular pretende ingressar na atividade notarial apenas pela sucessão familiar. Essa forma de ingresso é [incompatível|compatível] com a Constituição.'],[18,'A proposta pedagógica atribui a formação do povo brasileiro a uma única cultura e exclui as demais do ensino de História. O recorte [contraria|observa] o comando constitucional.'],[22,'Os dependentes carentes da vítima de crime doloso receberam assistência estatal. Isso [não afasta|extingue automaticamente] a responsabilidade civil do autor.']]
];

// Situações autorais adicionais para o art. 5º. A posição identifica a regra-base.
const CF_FIFTH_CASES=[
 [0,'Sem indicar fundamento legal, uma circular administrativa pretende impor nova obrigação aos moradores de um bairro. A mera publicação da circular [não supre|supre] a exigência constitucional de legalidade.'],
 [1,'Sob o argumento de que o crime provocou intensa comoção social, um agente defende expor o preso a tratamento degradante. A repercussão do delito [não afasta|afasta excepcionalmente] a proteção do detido.'],
 [3,'Uma emissora divulgou informação ofensiva e, posteriormente, assegurou à vítima resposta proporcional ao agravo. O exercício desse direito [não exclui|exclui, por si só,] eventual indenização por dano moral.'],
 [4,'A administração reconheceu a liberdade de crença de uma comunidade, mas negou que a Constituição assegure proteção aos seus locais de culto. Essa distinção [contraria|reproduz] a garantia constitucional.'],
 [7,'Durante investigação criminal, a autoridade policial pretende interceptar comunicações telefônicas mediante autorização exclusiva do Ministério Público. Ainda que preenchidos os demais requisitos legais, tal autorização [não dispensa|substitui] a ordem judicial.'],
 [9,'Um grupo de natureza paramilitar apresentou estatuto que declara finalidade assistencial. A simples declaração de finalidade lícita [não afasta|afasta] a vedação constitucional decorrente da natureza da entidade.'],
 [11,'O estatuto de determinada associação condiciona a saída de seus integrantes à aprovação da diretoria. Ainda que a cláusula tenha sido aprovada por unanimidade, a permanência compulsória [é incompatível|é compatível] com a liberdade de associação.'],
 [12,'Diante de iminente perigo público, a autoridade competente requisitou um veículo particular e o devolveu sem qualquer dano ao proprietário. A mera utilização do bem [não basta|basta] para assegurar a indenização prevista no art. 5º, XXV.'],
 [13,'Uma lei exclui da apreciação judicial a ameaça a direito e admite o acesso ao Judiciário apenas depois de consumada a lesão. Essa restrição [afronta|observa] a garantia de acesso à Justiça.'],
 [15,'Após a prática de um delito, entrou em vigor lei que reduziu a pena aplicável à conduta. O fato de a infração anteceder a alteração legislativa [não impede|impede] a incidência da lei penal mais benéfica.'],
 [16,'Ao regulamentar visitas a uma unidade prisional, a direção afirmou que a proteção constitucional do preso se esgota na prevenção de agressões físicas. A omissão da integridade moral torna a afirmação [incorreta|correta].'],
 [18,'Após ser informado dos seus direitos, o preso recusou-se a responder a perguntas sobre a autoria do delito. Mesmo diante da insistência da autoridade, ele [pode permanecer calado|deve responder por ter sido preso em flagrante].'],
 [19,'Ao constatar a ilegalidade da prisão, o juiz cogitou aguardar o encerramento do inquérito para decidir sobre o relaxamento. A providência constitucionalmente exigida é [o relaxamento imediato|a manutenção da custódia até o relatório final].'],
 [20,'Uma pessoa sofre ameaça concreta e ilegal de restrição à liberdade de locomoção. Como a coação ainda não se consumou, a tutela preventiva específica é obtida por meio de [habeas corpus|habeas data].'],
 [21,'Após recusa administrativa, uma cidadã deseja conhecer informações relativas à sua própria pessoa mantidas em banco de dados governamental. Para essa finalidade específica, o instrumento cabível é [habeas data|mandado de injunção].']
];

// Cadernos autorais. Os comandos e a correção usam a mesma matriz de proposições.
// A ordem e os IDs fazem parte da persistência. Acrescente novas séries sem reordenar.
const CF_NAMES=['Princípios fundamentais','Direitos e garantias fundamentais','Organização do Estado','Organização dos Poderes','Defesa do Estado e das instituições democráticas','Tributação e orçamento','Ordem econômica e financeira','Ordem social','Disposições constitucionais gerais'];
const CF_ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX'];
const CF_RANGES=['1º–4º','5º–17','18–43','44–135','136–144','145–169','170–192','193–232','233–250'];
const CF_URL='https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
function cfRule(row,scenario){
 const [ref,a,b,why]=row.split('|'),sentence=scenario||a+'|'+b;
 const match=sentence.match(/\[([^|]+)\|([^\]]+)\]/);
 if(!match)throw Error('Contraste inválido: '+ref);
 return {ref:'Art. '+ref,why,yes:sentence.replace(match[0],match[1]),no:sentence.replace(match[0],match[2]),gap:sentence.replace(match[0],'_____'),pair:[match[2],match[1]]};
}
function cfShuffle(items,rng){
 for(let i=items.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[items[i],items[j]]=[items[j],items[i]]}
 return items;
}
// Changed content gets an independent ID. Previous attempts remain attached to the original questions.
function cfId(t,l,n,legacy=false){return 'cf88-'+(t+1)+'-'+(l&&!legacy?'aocp2-':'')+l+'-'+String(n+1).padStart(3,'0')}
function cfBuild(t,l,track=t,legacy=false){
 const rights=track===10;
 const rows=track===9?FIFTH_ONLY:CF_RULES[t].trim().split('\n'),cases=CF_CASES[t],rng=learningSeed('CF88-v1:'+(rights?10:t)+':'+l);
 const slots=cfShuffle(Array.from({length:100},(_,i)=>i%5),rng);
 const bank=[],seen=new Set(),applied=new Map(t===1&&!legacy?[...cases,...CF_FIFTH_CASES]:cases);
 for(let n=0;n<100;n++){
  const variant=n%4,base=Math.floor(n/4),pos=slots[n],id=track===t?cfId(t,l,n,legacy):cfTrackId(track,l,n);
  const direct=(l===0||rights&&l===1)&&variant<2,gaps=l===0&&!direct,negative=variant%2===1;
  const step=Math.floor(n/20),offset=step*12;
  const size=direct?5:l===2?5:gaps||variant<2?3:4;

  // The archived mixed series must reproduce the exact pre-1.4.5 items.
  const oldCase=legacy&&(l===2&&variant<2||l===1&&variant===3)&&base%5===variant?cases[(Math.floor(base/5)+variant)%cases.length]:null;
  const focus=rights?offset+(n%20)%12:oldCase?oldCase[0]:base;
  let indices;
  do{
   const rest=cfShuffle((rights?Array.from({length:12},(_,i)=>offset+i):rows.map((_,i)=>i)).filter(i=>i!==focus),rng);
   indices=[focus,...rest.slice(0,size-1)];
   if(l&&!rights&&!legacy){
    // Include a case without displacing the rotation through all 25 provisions.
    const caseId=cases[n%cases.length][0];
    if(!indices.some(i=>applied.has(i)))indices[1]=caseId;
    cfShuffle(indices,rng);
   }
  }while(seen.has([...indices].sort().join(',')));
  seen.add([...indices].sort().join(','));
  const rules=indices.map((i,j)=>rights?rightsEntry(i,l===2||l===1&&j<2||l===0&&n%20>=12&&j===0,l):cfRule(rows[i],legacy?(j===0&&oldCase?oldCase[1]:null):l?applied.get(i):null));
  const labels=CF_ROMAN.slice(0,size);
  let statement,choices,notes,mode;
  const limit=(1<<size)-1,mask=gaps?limit:1+Math.floor(rng()*(limit-1));
  const bit=(m,j)=>Number(Boolean(m&(1<<j)));
  const comment=(r,right)=>r.ref+' · '+(right?'Correta. ':'Incorreta. Veja a correção. ')+r.yes+' '+r.why;
  if(direct){
   mode=negative?'Incorreta':'Correta';
   statement=rights?'Considerando a Constituição Federal e o tema “'+RIGHTS_STEPS[step].split(' · ')[0]+'”, assinale a alternativa '+mode.toUpperCase()+'.':'À luz da CF/88, quanto ao Título '+CF_ROMAN[t]+' ('+CF_NAMES[t]+'), assinale a alternativa '+mode.toUpperCase()+'.';
   if(l)statement='Em uma atividade de formação sobre '+RIGHTS_STEPS[step].split(' · ')[0].toLowerCase()+', foram apresentadas as conclusões abaixo. À luz da Constituição Federal, assinale a única alternativa '+mode.toUpperCase()+'.';
   cfShuffle(rules,rng);
   statement+=' Considere os dispositivos '+[...new Set(rules.map(r=>r.ref))].join(' • ')+'.';
   choices=rules.map((r,j)=>((j===pos)!==negative)?r.yes:r.no);
   notes=rules.map((r,j)=>keys[j]+') '+comment(r,(j===pos)!==negative));
  }else{
   const vf=!gaps&&variant>=2;
   mode=gaps?'Lacunas':vf?'V ou F':negative?'Incorretas':'Corretas';
   const describe=m=>{
    if(gaps)return rules.map((r,j)=>r.pair[bit(m,j)]).join(' / ');
    if(vf)return rules.map((_,j)=>bit(m,j)?'V':'F').join(' – ');
    const hits=labels.filter((_,j)=>Boolean(bit(m,j))!==negative);
    return hits.length===0?'Nenhuma assertiva.':hits.length===size?'Todas as assertivas.':'Apenas '+hits.join(', ')+'.';
   };
   const alternatives=cfShuffle(Array.from({length:limit+1},(_,i)=>i).filter(i=>i!==mask),rng);
   const near=alternatives.filter(m=>((m^mask)&((m^mask)-1))===0).slice(0,l===2?3:2);
   const distractors=l&&!legacy?examDistractors(mask,size,l,rng):near.concat(alternatives.filter(m=>!near.includes(m)).slice(0,4-near.length));
   cfShuffle(distractors,rng);distractors.splice(pos,0,mask);
   choices=distractors.map(describe);
   const command=gaps?'Assinale a alternativa que preenche corretamente as lacunas, na ordem apresentada.':vf?'Julgue os itens e assinale a sequência correta de verdadeiro (V) ou falso (F).':'Assinale a alternativa que identifica as assertivas '+mode.toUpperCase()+'.';
   const intro=!l||legacy?'À luz da Constituição Federal de 1988, analise os itens a seguir.':rights?
    ['','Considere as situações e as proposições relativas a '+RIGHTS_STEPS[step].split(' · ')[0].toLowerCase()+'. Julgue cada conclusão conforme a Constituição Federal.','À luz da Constituição Federal, examine os casos independentes a seguir. Para cada um, verifique se a consequência jurídica indicada decorre dos fatos narrados.'][l]:
    (l===1?'Considerando as disposições constitucionais sobre ':'No que concerne a ')+CF_NAMES[t].toLowerCase()+(l===1?', analise as afirmativas e a solução proposta para cada caso hipotético.':', examine a conformidade das assertivas com a Constituição Federal, inclusive quanto às ressalvas aplicáveis às situações descritas.');
   statement=intro+'\n\n'+rules.map((r,j)=>labels[j]+'. '+(gaps?r.gap:bit(mask,j)?r.yes:r.no)).join('\n\n')+'\n\n'+command;
   notes=rules.map((r,j)=>labels[j]+' · '+(gaps?'Preencha com “'+r.pair[1]+'”. '+r.ref+' · '+r.yes+' '+r.why:comment(r,bit(mask,j))));
   notes.push('Por que as outras opções falham? '+distractors.map((m,i)=>i===pos?'':keys[i]+' diverge '+(gaps?'na lacuna ':'no item ')+labels.find((_,j)=>bit(mask,j)!==bit(m,j))).filter(Boolean).join(' • ')+'.');
  }
  const ref=rules.map(r=>r.ref).join(' • '),difficulty=EXAM_LEVELS[l];
  const explanation='Gabarito '+keys[pos]+' · '+(direct?(negative?'A questão pede a única afirmação incorreta.':'A questão pede a única afirmação correta.'):choices[pos])+'\n\n'+notes.join('\n\n');
  bank.push({id,catalogId:id,number:n+1,subject:'Direito Constitucional',topic:CF_NAMES[t],subtopic:rights?RIGHTS_STEPS[step]:track===9?'Art. 5º':'CF/88 · Título '+CF_ROMAN[t],cfTitle:t+1,cfLevel:l,cfMode:mode,sourceRef:'CF/88 · '+ref,sourceUrl:CF_URL,board:'Autoral · estilo Instituto AOCP',type:'MC',difficulty,difficultySource:'Estimativa pedagógica',statement,alternatives:choices.map((content,j)=>({label:keys[j],content})),answer:keys[pos],explanation,practiceFactIds:indices.map(i=>rights?'cf88-art6a16-f'+i:track===9&&i>=22?'cf88-art5-f'+i:'cf88-'+t+'-'+i),classificationLocks:['subject','topic','subtopic']});
 }
 return bank;
}
function cfShelf(){
 const hist=attemptHistoryIndex(S.attempts),owned=new Set(S.questions.map(q=>q.id)),latest=S.results.slice().reverse().find(r=>r.cfBlock);
 const card=t=>'<article class="cf-card"><small>TÍTULO '+CF_ROMAN[t===11?3:t>=9?1:t]+' · '+(t===3?'Bloco 1 · 1 a 100':t>=9?cfTrackName(t):'Arts. '+(t===1?'5º–16':t===2?'18–33 e 37–42':CF_RANGES[t]))+'</small><h3>'+esc(cfTrackTopic(t))+'</h3>'+
 '<div class="cf-levels">'+EXAM_LEVELS.map((level,l)=>{
  let done=0;for(const k of cfTrackIds(t,l)){if(owned.has(k)&&hist.get(k)?.graded)done++}
  return '<button class="btn cf-level" data-action="cf-open" data-id="'+t+'-'+l+'"><span>'+['Fácil','Médio','Difícil'][l]+'</span><small>'+done+'/100</small><progress value="'+done+'" max="100"></progress></button>';
 }).join('')+'</div></article>';
 return '<section class="panel stack cf-shelf"><div class="row between wrap-row"><div><small>Direito Constitucional · PMPE</small><h2>Constituição Federal de 1988</h2></div><a class="btn sm" href="'+CF_URL+'" target="_blank" rel="noopener noreferrer">Consultar Planalto ↗</a></div>'+
 '<p>Escolha um título e um nível. Cada série tem 100 exercícios em cinco etapas de 20. O progresso conta questões corrigidas, inclusive erros.</p>'+
 '<p><strong>Foco PMPE · edital 001/2026:</strong> títulos I a V, com exercícios já existentes nos temas do programa. Os arts. 127–135 (Funções Essenciais à Justiça) também fazem parte do programa. As séries complementares ficam separadas.</p>'+
 '<div class="cf-grid">'+[0,9,10,2,3,11,4].map(card).join('')+'</div>'+
 '<details class="panel stack"><summary>Biblioteca complementar · títulos VI a IX (1.200 questões)</summary><p>Estudo opcional, não entra na rotina nem no mapa PMPE.</p><div class="cf-grid">'+[5,6,7,8].map(card).join('')+'</div></details>'+
 '<details><summary>Título II · série anterior e progresso</summary><p>Estes blocos antigos misturam artigos. O progresso desta edição foi preservado. O nível fácil compartilha as questões exclusivas do art. 5º com a série atual.</p>'+card(1)+'</details>'+
 (latest?btn('Rever último gabarito da CF/88','cf-last','book'):'')+
 '<details><summary>Origem e critérios de dificuldade</summary><p>Treinos autorais inspirados nas provas de Soldado da PMPE (2024) e da PMGO (2022), organizadas pelo Instituto AOCP. Nos arts. 6º a 16, cada nível combina 60 regras com situações de aplicação. Os conceitos são revisitados com alternativas diferentes. Não são questões oficiais. Os níveis são estimativas.</p><p>Fácil · reconhecimento e lacunas. Médio · casos e aplicação de regras no estilo AOCP. Difícil · cinco itens, exceções e alternativas próximas, com exigência um pouco maior. As novas versões mantêm o histórico de cada posição. O segundo bloco de Poderes tem contador próprio. Os títulos VI a IX ampliam o programa cadastrado. O ADCT não faz parte destes nove títulos.</p></details></section>';
}
function cfOpen(key){
 if(!/^(?:[0-9]|1[01])-[012]$/.test(key))return;
 const [t,l]=key.split('-').map(Number),trackIds=cfTrackIds(t,l),hist=attemptHistoryIndex(S.attempts);
 const steps=Array.from({length:5},(_,i)=>{
  const ids=trackIds.slice(i*20,i*20+20),graded=ids.map(k=>hist.get(k)?.graded).filter(Boolean);
  return '<div class="row between wrap-row"><div style="flex:1;min-width:0">'+(t===10||t===11?'<small style="display:block">'+esc((t===11?POWER_STEPS:RIGHTS_STEPS)[i])+'</small>':'')+'<strong>Questões '+((t===11?100:0)+20*i+1)+' a '+((t===11?100:0)+20*i+20)+'</strong><small style="display:block">'+graded.length+' corrigidas · '+graded.filter(a=>a.correct&&!a.guessed).length+' acertos seguros</small></div>'+btn(graded.length===20?'Refazer':'Iniciar','cf-start','arrow','sm','data-id="'+key+'-'+i+'"')+'</div>';
 });
 modal(cfTrackName(t)+' · '+EXAM_LEVELS[l],'<div class="stack"><h3>'+esc(cfTrackTopic(t))+'</h3>'+(S.session?'<p>Conclua a sessão ativa antes de iniciar outra.</p>'+btn('Retomar','resume','arrow','primary'):'<label class="check-label"><input type="checkbox" id="cf-clock"> Mostrar cronômetro</label>'+steps.join('')+btn('Resolver as 100 questões','cf-start','book','primary','data-id="'+key+'-5"')+'<small>Iniciar repete a faixa inteira. Só as questões escolhidas entram no banco pessoal. Sinalizações e edições pessoais são preservadas.</small>')+'</div>');
}
async function cfStart(key){
 if(!/^(?:[0-9]|1[01])-[012]-[0-5]$/.test(key)||S.session)return;
 const [t,l,b]=key.split('-').map(Number),all=variedCfTrack(t,l),slice=b===5?all:all.slice(b*20,b*20+20);
 const personal=new Map(S.questions.map(q=>[q.id,q]));
 const items=slice.map(q=>exerciseForOwner(personal.get(q.id),q)).filter(q=>!learningExcluded(q,S)&&(t>=5&&t<=8||pmpeCfQuestionAllowed(q)));
 if(items.length<slice.length&&!confirm('Há itens sinalizados ou incompletos. Iniciar com '+items.length+' disponíveis?'))return;
 const name='CF/88 · '+cfTrackName(t)+' · '+EXAM_LEVELS[l]+' · '+(b===5?(t===11?'101–200':'1–100'):((t===11?100:0)+b*20+1)+'–'+((t===11?100:0)+b*20+20));
 return reverseStart(items,name,!!$('#cf-clock')?.checked,false,key);
}
function cfComments(q,selected){
 const url=q.cfTitle?CF_URL:safeSourceUrl(q.sourceUrl,true);
 return guideMarkup(q,selected)+'<div class="cf-comments">'+String(q.explanation||'Sem comentário cadastrado.').split('\n\n').map(x=>'<p>'+reverseHighlight(x)+'</p>').join('')+'</div>'+(url?'<a class="btn sm" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">Consultar fonte ↗</a>':'');
}
function cfReview(r){
 return '<section class="panel stack cf-shelf"><h2>Gabarito comentado</h2>'+r.answers.map((a,i)=>'<details><summary>'+(i+1)+' · '+esc(a.selected?reverseStatus(a):'Em branco')+' · Marcada '+esc(a.selected||'—')+' · Gabarito '+esc(a.answer||'—')+'</summary><p class="pre">'+esc(a.statement)+'</p>'+(a.cfChoices||[]).map(x=>'<p>'+esc(x.label+') '+x.content)+'</p>').join('')+cfComments(a)+'</details>').join('')+'</section>';
}

// Ordem permanente: cinco etapas, doze regras por etapa. Cada linha tem um
// dispositivo, uma proposição, um motivo e uma situação de aplicação.
const RIGHTS_STEPS=['Direitos sociais e remuneração · arts. 6º e 7º','Trabalho e sindicatos · arts. 7º e 8º','Greve, representação e nacionalidade · arts. 9º a 12','Nacionalidade, símbolos e voto · arts. 12 a 14','Elegibilidade e processo eleitoral · arts. 14 a 16'];
const RIGHTS_RULES=`6º, caput|O transporte [consta expressamente do rol de direitos sociais|é mencionado apenas como necessidade atendida pelo salário mínimo].|O transporte tem previsão própria no rol social, além da referência salarial.|Uma candidata deixou o transporte fora da lista de direitos sociais. Essa exclusão [contraria|reproduz] a Constituição.
6º, caput|O rol social inclui [a assistência aos desamparados|a assistência exclusiva aos segurados da previdência].|A assistência alcança desamparados e não se confunde com previdência contributiva.|Ao revisar políticas sociais, Raul condicionou toda assistência aos desamparados a contribuições anteriores. A exigência [não consta do rol constitucional|é expressa no rol constitucional].
6º, parágrafo único|A renda básica familiar é assegurada ao brasileiro [em vulnerabilidade social|somente se estiver empregado formalmente].|O critério constitucional é a vulnerabilidade social, com requisitos de acesso definidos em lei.|Rita é brasileira e está em vulnerabilidade social. A falta de emprego formal, por si só, [não é impedimento expresso no texto constitucional|afasta o direito por expressa previsão constitucional].
6º, parágrafo único|A transferência de renda básica familiar deve integrar programa [permanente|limitado ao exercício financeiro de sua criação].|A permanência do programa convive com as regras fiscais e orçamentárias.|Um gestor afirma que um auxílio emergencial isolado esgota a previsão de renda básica familiar. Sua leitura [ignora o caráter permanente do programa|atende ao requisito constitucional de temporariedade].
7º, II|O seguro-desemprego protege a situação de desemprego [involuntário|voluntário ou involuntário em qualquer hipótese].|O texto qualifica a causa do desemprego. Outros requisitos podem ser previstos em lei.|Tiago pediu demissão por vontade própria. Com base apenas nesse fato, a Constituição [não lhe garante seguro-desemprego|lhe assegura o benefício independentemente da causa].
7º, IV|O salário mínimo deve ser [nacionalmente unificado|fixado por região econômica].|Pisos de categorias e salário mínimo nacional são institutos distintos.|Uma proposta institui salários mínimos nacionais diferentes para cada região. Essa diferenciação [viola|satisfaz] a exigência de unificação.
7º, V|A extensão e a complexidade do trabalho orientam [o piso salarial|o valor nacional do salário mínimo].|A proporcionalidade à tarefa é o critério do piso.|Um edital de revisão associa a complexidade da função ao cálculo do piso. A associação [tem|não tem] fundamento constitucional.
7º, VI|A irredutibilidade salarial admite a ressalva de [convenção ou acordo coletivo|simples ajuste individual escrito].|A exceção expressa depende de instrumento coletivo.|Um gerente invoca apenas um termo individual para reduzir o salário contratual. O documento [não satisfaz|satisfaz] a ressalva constitucional.
7º, VII|Para quem recebe remuneração variável, a garantia salarial corresponde a [pelo menos o mínimo|metade do mínimo nos meses de baixa produção].|A oscilação da produção não elimina o patamar constitucional.|Um empregado em jornada integral recebe apenas por comissão. No mês de poucas vendas, a garantia constitucional [continua valendo|fica suspensa].
7º, VIII|O décimo terceiro do empregado tem como base [a remuneração integral|apenas a parcela fixa do salário em qualquer hipótese].|O dispositivo também menciona o valor da aposentadoria para o aposentado.|Um curso ensinou que o décimo terceiro de aposentado se baseia no salário mínimo em todos os casos. O parâmetro constitucional é [o valor da aposentadoria|sempre o salário mínimo].
7º, IX|A remuneração do trabalho noturno deve ser [superior à do diurno|igual à do diurno quando a função é idêntica].|A Constituição impõe uma diferença favorável ao trabalho noturno sem fixar aqui o percentual.|Uma empresa pretende pagar o mesmo valor por hora diurna e noturna em condições equivalentes. Essa equiparação [contraria|atende] a garantia constitucional.
7º, X|A Constituição qualifica como crime a retenção [dolosa do salário|meramente culposa do salário].|O elemento subjetivo expresso é o dolo.|Um erro operacional sem intenção atrasou um pagamento. A descrição constitucional da retenção criminosa [exige dolo|dispensa dolo].
7º, XVI|O adicional mínimo pelo serviço extraordinário é de [50%|25%] sobre a hora normal.|A expressão de piso permite percentuais maiores.|A hora normal de Ana vale R$ 20. Aplicado apenas o mínimo constitucional, cada hora extra vale [R$ 30|R$ 25].
7º, XVII|O acréscimo mínimo nas férias anuais remuneradas é de [um terço|um quarto] do salário normal.|O adicional é calculado sobre o salário normal e se soma a ele.|Com salário normal de R$ 3.000 e férias integrais, o adicional constitucional mínimo de Bia é [R$ 1.000|R$ 750].
7º, XVIII|A licença constitucional da gestante, sem prejuízo do emprego e do salário, é de [120 dias|90 dias].|O prazo expresso difere de ampliações previstas em regimes específicos.|Uma trabalhadora recebeu proposta de licença de cem dias, com salário preservado. Quanto à duração, a proposta [fica abaixo do mínimo|supera o mínimo] constitucional.
7º, XXI|O aviso prévio proporcional ao tempo de serviço tem mínimo de [30 dias|15 dias].|A proporcionalidade não autoriza reduzir o piso constitucional.|Uma empresa prevê aviso prévio de vinte dias para dispensar sem justa causa quem trabalha há pouco tempo. O prazo [viola|respeita] o piso constitucional.
7º, XXVIII|O seguro contra acidentes de trabalho fica a cargo [do empregador|exclusivamente do empregado].|O seguro não afasta a indenização devida pelo empregador em caso de dolo ou culpa.|Um empregador culposamente causou acidente e invocou o seguro para afastar toda indenização. Essa defesa [contraria|reproduz] a regra constitucional.
7º, XXIX|O prazo prescricional dos créditos trabalhistas é de cinco anos, observado o limite de [dois anos|cinco anos] após o fim do contrato.|O alcance quinquenal dos créditos difere do prazo para ajuizar após a extinção do vínculo.|Sem causa de suspensão ou interrupção, um adulto ajuizou ação três anos após o fim do contrato. O limite constitucional para propor a ação [já se esgotou|ainda não se esgotou].
7º, XXXIII|O trabalho como aprendiz é admitido a partir dos [14 anos|12 anos].|A aprendizagem é a exceção expressa à idade geral mínima de dezesseis anos.|Uma adolescente de quinze anos pretende atuar como aprendiz em atividade diurna e segura. Quanto à idade, a Constituição [permite a aprendizagem|veda qualquer trabalho até os dezesseis anos].
7º, XXXIII|O trabalho noturno, perigoso ou insalubre é proibido aos menores de [18 anos|16 anos].|A possibilidade de trabalho comum aos dezesseis não elimina a proteção especial.|Um jovem de dezessete anos foi escalado para trabalho noturno com autorização dos pais. A escala [permanece vedada|torna-se permitida] pela Constituição.
8º, I|A fundação de sindicato [dispensa autorização estatal, ressalvado o registro competente|exige autorização política prévia além do registro].|O registro no órgão competente não se confunde com licença discricionária.|Uma autoridade exige autorização prévia do governador para fundar sindicato de comerciários. Essa exigência [viola|concretiza] a liberdade sindical.
8º, II|A base territorial de sindicato não pode ser inferior à área de [um Município|um bairro].|Os interessados definem a base dentro do limite mínimo municipal.|Um grupo pretende criar sindicato de categoria econômica restrito a um bairro de Recife. A dimensão proposta [é inferior ao mínimo|é suficiente] segundo a Constituição.
8º, V|A liberdade sindical protege o direito de [não se filiar e de se desligar|recusar apenas a primeira filiação].|A proteção abrange também quem já é associado.|Um sindicato condiciona a saída de um filiado à aprovação da assembleia. A permanência compulsória [é vedada|é autorizada] pela Constituição.
8º, VII|O aposentado filiado pode [votar e ser votado|votar, mas não ser votado] no sindicato.|A aposentadoria não elimina a capacidade eleitoral sindical do filiado.|Um sindicato de professores excluiu todos os aposentados filiados da disputa eleitoral só por estarem aposentados. A exclusão [é incompatível|é compatível] com a Constituição.
9º, caput|No regime geral de greve, decidir a oportunidade de exercê-la compete [aos trabalhadores|ao empregador].|A decisão sobre quando exercer o direito cabe aos trabalhadores, observados os limites legais.|Em uma fábrica, o diretor reivindica para si a escolha da data de greve dos empregados. Essa escolha pertence [aos trabalhadores|à direção da fábrica].
9º, caput|Os interesses a defender por meio da greve são definidos [pelos trabalhadores|exclusivamente pelo Ministério do Trabalho].|O dispositivo atribui aos trabalhadores a escolha da oportunidade e dos interesses defendidos.|Empregados de uma indústria discutem quais reivindicações defender na greve. A decisão constitucional cabe [a eles|ao órgão fiscalizador do trabalho].
9º, § 1º|A definição das atividades essenciais para fins de greve cabe [à lei|apenas à assembleia dos empregados].|A lei também disciplina o atendimento das necessidades inadiáveis da comunidade.|Durante greve em serviço essencial, um dirigente afirma que as necessidades inadiáveis da comunidade são irrelevantes. O texto constitucional [prevê disciplina legal de seu atendimento|dispensa qualquer disciplina sobre o tema].
9º, § 2º|Os abusos cometidos no exercício da greve sujeitam [os responsáveis às penas da lei|todos os empregados a sanção automática].|A responsabilidade pressupõe abuso e recai sobre os responsáveis.|Em greve de trabalhadores civis, a empresa quer punir automaticamente todos por abuso de um participante. A Constituição aponta como sujeitos às penas [os responsáveis pelo abuso|todos os empregados, inclusive os ausentes].
10|A representação em colegiados públicos que deliberam sobre interesses profissionais abrange [trabalhadores e empregadores|somente os empregadores].|A Constituição assegura a participação dos dois grupos interessados.|Um conselho público discute interesses profissionais de empregados e empregadores. Excluir de antemão os trabalhadores [contraria|atende] a garantia de participação.
10|A participação dos interessados nos colegiados de órgãos públicos também alcança matérias [previdenciárias|exclusivamente tributárias sem relação profissional ou previdenciária].|O objeto de discussão e deliberação deve envolver interesses profissionais ou previdenciários dos grupos.|Um conselho de órgão público vai deliberar sobre interesses previdenciários dos dois grupos. A participação deles [é garantida|pode ser recusada apenas porque o assunto é previdenciário].
11|A eleição de representante para entendimento direto com o empregador é garantida em empresas com [mais de 200 empregados|200 empregados ou mais].|O limite é estrito. Duzentos empregados ainda não ultrapassam o patamar.|Uma empresa tem exatamente duzentos empregados. Pela regra numérica da Constituição, a garantia específica de eleição [ainda não se aplica|já se aplica].
11|A finalidade exclusiva do representante dos empregados é [promover o entendimento direto com o empregador|substituir o sindicato em toda negociação coletiva].|A representação interna tem finalidade específica e não elimina as atribuições sindicais.|Uma fábrica tem 201 empregados. Para o diálogo direto com a direção, a Constituição assegura a eleição de [um representante|um representante por setor].
12, I, a|Quem nasce no Brasil de pais estrangeiros que não estão a serviço de seu país é brasileiro [nato|naturalizado].|O nascimento em território nacional é suficiente nessa hipótese.|Dois turistas estrangeiros, sem missão oficial, tiveram uma filha em Olinda. Pelo nascimento, ela é [brasileira nata|brasileira apenas após naturalização].
12, I, b|O filho nascido no exterior de mãe brasileira a serviço do Brasil é [brasileiro nato|estrangeiro até optar pela nacionalidade].|O serviço à República constitui hipótese autônoma de nacionalidade originária.|Em missão oficial a serviço do Brasil, uma brasileira teve um filho no exterior. Mesmo sem opção posterior, o filho é [brasileiro nato|brasileiro naturalizado].
12, I, c|Para o nascido fora do país de pai brasileiro, o registro em repartição brasileira competente [pode bastar para a nacionalidade originária|exige ainda residência no Brasil e opção após a maioridade].|O registro e a via de residência com opção são alternativas.|Lia nasceu no exterior de pai brasileiro sem missão oficial e foi registrada em repartição brasileira competente. Para ser nata, Lia [dispensa opção posterior|deve obrigatoriamente optar após a maioridade].
12, I, c|Na via de residência e opção para filho de brasileiro nascido no exterior, a opção pode ocorrer [a qualquer tempo após a maioridade|somente até um ano depois da maioridade].|A Constituição não estabelece prazo final para essa opção.|Sem registro consular ou missão oficial dos pais, um filho de brasileira passou a morar no Brasil aos trinta anos. Quanto ao prazo, ele [ainda pode optar|perdeu a oportunidade aos dezenove anos].
12, II, a|Para o originário de país de língua portuguesa, a regra especial exige idoneidade moral e residência [por um ano ininterrupto|por dois anos alternados].|A origem em país lusófono permite o requisito temporal reduzido.|Uma angolana idônea reside no Brasil há um ano ininterrupto. Quanto ao prazo constitucional especial para naturalização, ela [já o cumpriu|precisa completar quinze anos].
12, II, b|A naturalização extraordinária exige residência ininterrupta [há mais de quinze anos|por exatamente quinze anos ou mais].|Exigem-se também ausência de condenação penal e requerimento do interessado.|Um estrangeiro sem condenação penal, residente há dezesseis anos ininterruptos, nunca pediu a nacionalidade. O decurso do tempo [não o naturaliza automaticamente|dispensa seu requerimento].
12, § 1º|A equiparação constitucional de direitos aos portugueses com residência permanente exige [reciprocidade em favor de brasileiros|apenas a identidade do idioma].|Mesmo havendo reciprocidade, subsistem as exceções constitucionais.|Um português residente permanente invoca a equiparação sem reciprocidade em favor dos brasileiros. A residência, sozinha, [não basta|basta] para essa equiparação.
12, § 2º|A distinção legal entre natos e naturalizados só se admite [nos casos previstos na Constituição|sempre que uma lei complementar a autorizar].|A reserva é constitucional e não se amplia pelo tipo de lei.|Uma lei cria distinção inédita entre natos e naturalizados sem base constitucional. Quanto à origem da distinção, a medida [é vedada|é válida se aprovada por maioria absoluta].
12, § 3º, VI|A reserva constitucional de nacionalidade originária alcança o cargo de [oficial das Forças Armadas|qualquer praça das Forças Armadas].|A lista menciona oficiais e não toda pessoa em carreira militar.|Um brasileiro naturalizado pretende ser oficial do Exército. O requisito de nacionalidade para esse cargo [não é atendido|é atendido pelo simples fato de ser brasileiro].
12, § 3º, VII|Entre os ministros de Estado, a reserva expressa de nacionalidade originária recai sobre o titular [da Defesa|da Justiça].|O texto identifica a pasta da Defesa, sem estender a reserva a todos os ministros de Estado.|Um naturalizado foi indicado para Ministro de Estado da Defesa. Considerando apenas a nacionalidade, a indicação [não atende|atende] ao requisito constitucional.
12, § 4º, II|O pedido expresso de perda da nacionalidade brasileira encontra ressalva quando resultar em [apatridia|dupla nacionalidade].|A aquisição de outra nacionalidade, por si só, não constitui a hipótese de pedido expresso.|Uma brasileira sem outra nacionalidade pede a perda da brasileira e ficaria apátrida. A Constituição [ressalva esse caso|impõe o acolhimento do pedido].
13, caput|O idioma oficial da República Federativa do Brasil é [a língua portuguesa|definido livremente por cada Estado para toda a Federação].|A própria Constituição identifica o idioma oficial federal.|Uma questão atribui a uma lei futura a escolha inicial do idioma oficial da República. A Constituição [já definiu o português|deixou essa escolha em aberto].
13, § 1º|Além da bandeira, do hino e das armas nacionais, integra a lista constitucional [o selo nacional|a moeda nacional].|O selo completa o conjunto de quatro símbolos expressos.|Uma turma incluiu a moeda no lugar do selo ao listar os símbolos constitucionais. A troca [torna a lista incorreta|mantém a lista correta].
13, § 2º|Os Municípios [podem ter símbolos próprios|dependem de emenda constitucional federal para criar bandeira própria].|A faculdade se estende aos Estados, ao Distrito Federal e aos Municípios.|Uma cidade pernambucana pretende instituir símbolos próprios. A Constituição [admite essa iniciativa|reserva essa faculdade aos Estados e ao Distrito Federal].
14, § 1º, II, a|Para os analfabetos, o alistamento e o voto são [facultativos|proibidos].|A inelegibilidade não impede o exercício facultativo do voto.|Um brasileiro analfabeto de quarenta anos deseja votar. Observadas as demais condições, seu voto é [facultativo|obrigatório pela idade].
14, § 2º|Durante o serviço militar obrigatório, o conscrito [não pode alistar-se como eleitor|deve alistar-se como qualquer maior de dezoito anos].|A restrição ao alistamento é temporária e específica do conscrito.|Um conscrito de dezenove anos tenta obter seu primeiro título durante o serviço militar obrigatório. Nesse período, o alistamento [é vedado|é obrigatório].
14, § 3º, VI, a|A idade mínima para o Senado é de [35 anos|30 anos].|O patamar coincide com o exigido para Presidente e Vice-Presidente da República.|Um candidato terá 34 anos na data de aferição da idade para senador. Ele [não alcança|alcança] o requisito etário.
14, § 3º, VI, b|Para Governador de Estado, exige-se idade mínima de [30 anos|35 anos].|A idade é a mesma para Vice-Governador e para o governo do Distrito Federal.|Uma candidata ao cargo de Vice-Governadora terá trinta anos na data de aferição. Quanto à idade, ela [satisfaz|não satisfaz] o requisito.
14, § 3º, VI, c|A idade mínima constitucional para Prefeito é de [21 anos|18 anos].|O patamar também vale para Vice-Prefeito e deputados.|Um candidato de vinte anos na data de aferição pretende ser Vice-Prefeito. A idade [é insuficiente|já é suficiente].
14, § 4º|Os analfabetos são [inelegíveis|elegíveis para o cargo de vereador].|O direito facultativo de votar não se estende à capacidade de ser votado.|Um eleitor analfabeto pretende concorrer à Câmara Municipal. O alistamento [não afasta|afasta] a inelegibilidade decorrente do analfabetismo.
14, § 6º|Para disputar outro cargo, o Prefeito deve renunciar até [seis meses|três meses] antes do pleito.|A regra diz respeito à disputa de cargo diferente.|Para concorrer a deputado, um prefeito renunciou apenas quatro meses antes da eleição. A renúncia [foi tardia|respeitou o prazo].
14, § 8º, I|O militar alistável com menos de dez anos de serviço, ao candidatar-se, deve [afastar-se da atividade|ser agregado sem afastamento definitivo pela regra dos mais antigos].|A Constituição diferencia o militar com menos de dez anos daquele com mais de dez.|Um policial militar alistável tem oito anos de serviço e deseja candidatar-se. A regra constitucional exige [afastamento da atividade|apenas agregação pela autoridade superior].
14, § 8º, II|O militar alistável com mais de dez anos de serviço, se eleito, passa à inatividade [na diplomação|na posse].|Antes disso, a autoridade superior o agrega. A eleição é condição para a passagem automática à inatividade.|Um policial militar alistável com doze anos de serviço foi agregado e se elegeu. O marco da inatividade automática é [a diplomação|a posse].
14, § 10|O prazo para impugnar mandato eletivo é de quinze dias contados [da diplomação|da votação].|A ação é dirigida à Justiça Eleitoral com provas de abuso do poder econômico, corrupção ou fraude.|Ao preparar ação de impugnação de mandato eletivo por fraude, a equipe começa a contar o prazo na posse. O marco correto é [a diplomação|a posse].
15, caput|A cassação de direitos políticos é [vedada|permitida por decisão administrativa fundamentada].|A Constituição admite perda ou suspensão nas hipóteses enumeradas e veda cassação.|Uma autoridade pretende cassar direitos políticos por ato administrativo. A medida [encontra vedação constitucional|é válida se houver motivação].
15, III|A condenação criminal transitada em julgado repercute nos direitos políticos [enquanto durarem seus efeitos|por toda a vida do condenado].|O inciso vincula a duração da restrição aos efeitos da condenação.|Encerrados os efeitos da condenação criminal definitiva, sem outra causa, a restrição decorrente apenas dessa condenação [não persiste|torna-se permanente].
16|A lei que altera o processo eleitoral entra em vigor [na data de publicação|um ano após a publicação].|O intervalo anual limita a aplicação à eleição, sem adiar a vigência.|Uma lei que altera o processo eleitoral foi publicada hoje. Quanto à vigência, o texto constitucional determina [entrada em vigor hoje|vacância obrigatória de um ano].
16|A lei que altera o processo eleitoral não se aplica à eleição realizada [até um ano de sua vigência|somente nos primeiros seis meses de vigência].|A anterioridade eleitoral resguarda a eleição situada no intervalo de um ano.|Uma lei modificou o processo eleitoral oito meses antes da eleição. Para esse pleito, a nova regra [não se aplica|já se aplica porque está em vigor].`.split('\n');

// Substituições apenas na nova trilha exclusiva. Não reatribuir IDs das questões mistas.
const FIFTH_ONLY=CF_RULES[1].split('\n').slice(0,22).concat([
 '5º, LXIX|Para proteger direito líquido e certo contra ilegalidade de autoridade pública, sem cabimento de habeas corpus ou habeas data, cabe [mandado de segurança|mandado de injunção].|O mandado de injunção pressupõe omissão normativa que inviabilize o exercício do direito.',
 '5º, LXXI|Se a falta de norma regulamentadora inviabilizar o exercício de liberdade constitucional, cabe [mandado de injunção|ação popular].|A falta da norma precisa impedir o exercício do direito.',
 '5º, LXXIII|A legitimidade para propor ação popular a fim de anular ato lesivo ao patrimônio público é atribuída a [qualquer cidadão|qualquer pessoa jurídica].|A exigência de cidadania diferencia essa ação de outras formas de tutela coletiva.'
]);
function rightsEntry(i,applied,level){
 const [ref,a,b,why,c,d]=RIGHTS_RULES[i].split('|');
 const advanced=level&&applied&&RIGHTS_ADVANCED.has(i)&&(level===2||i%2===0);
 const calculation=advanced&&i===12?' Metade de R$ 24 é R$ 12. Some esse adicional aos R$ 24 da hora normal.':advanced&&i===13?' Um terço de R$ 3.600 corresponde a R$ 1.200, que se soma à remuneração normal.':'';
 return cfRule([ref,a,b,why+calculation].join('|'),advanced?RIGHTS_ADVANCED.get(i):applied?c+'|'+d:null);
}
function cfTrackId(t,l,n){return t===11?'cf88-4-extra-'+l+'-'+String(n+1).padStart(3,'0'):t===9?'cf88-art5-'+(l?'aocp2-':'')+l+'-'+(n+1):t===10?'cf88-art6a16-'+(l?'aocp2-':'')+l+'-'+(n+1):cfId(t,l,n,t===1)}
const cfTrackName=t=>t===11?'Poderes · Bloco 2':t===3?'Poderes · Bloco 1':t===9?'Art. 5º':t===10?'Arts. 6º a 16':'Título '+CF_ROMAN[t];
const cfTrackTopic=t=>t===11?'Organização dos Poderes · 101 a 200':t===9?'Direitos e deveres individuais e coletivos':t===10?'Direitos sociais, nacionalidade e direitos políticos':CF_NAMES[t];
const fifthCache=new Map();
function cfTrack(t,l){
 if(t===10)return cfBuild(1,l,10);
 if(t!==9)return cfBuild(t,l,t,t===1);
 if(!fifthCache.has(l)){
  const original=cfBuild(1,l);
  const pack=cfBuild(1,l,9).map((q,i)=>original[i].practiceFactIds.every(k=>Number(k.split('-').at(-1))<22)?original[i]:q);
  fifthCache.set(l,pack);
 }
 return fifthCache.get(l);
}
function cfTrackIds(t,l){return t===9?cfTrack(t,l).map(q=>q.id):Array.from({length:100},(_,i)=>cfTrackId(t,l,i))}
function cfArticlePool(title,level,article){
 if(typeof variedCfTrack==='function'){
  if(title===3)return variedCfTrack(3,level).concat(variedCfTrack(11,level));
  return variedCfTrack(title===1?(article==='5'?9:10):title,level);
 }
 if(title!==1)return cfBuild(title,level);
 return cfTrack(article==='5'?9:10,level);
}

// Contrastes adicionais de aplicação. A edição fácil continua usando a matriz original.
const RIGHTS_ADVANCED=new Map([
 [2,'Uma brasileira em situação de vulnerabilidade social teve seu pedido indeferido exclusivamente porque não mantinha vínculo formal de emprego. Considerado apenas o texto do art. 6º, esse vínculo [não consta como requisito expresso|é pressuposto constitucional expresso] da renda básica familiar.'],
 [12,'Um empregado cuja hora normal vale R$ 24 prestou serviço extraordinário. Aplicado apenas o adicional mínimo constitucional, a remuneração total por hora extraordinária será de [R$ 36|R$ 12].'],
 [13,'Para calcular as férias anuais de empregada com salário normal de R$ 3.600, o setor de pessoal considerou apenas o acréscimo mínimo constitucional. Antes dos descontos, salário e acréscimo totalizam [R$ 4.800|R$ 4.500].'],
 [17,'Um trabalhador ajuizou ação de cobrança de créditos trabalhistas três anos após a extinção do contrato. Ausentes causas de suspensão ou interrupção, o fato de parte dos créditos ter menos de cinco anos [não afasta|afasta] o impedimento decorrente do prazo bienal.'],
 [20,'Ao examinar o registro de entidade sindical, um agente público exigiu, adicionalmente, autorização política prévia para sua fundação. A ressalva constitucional relativa ao registro [não legitima|legitima] essa exigência adicional.'],
 [30,'Após a contratação de um empregado, o quadro da empresa passou de 199 para 200 empregados. Considerado exclusivamente o requisito numérico do art. 11, a garantia de eleição de representante [ainda não incide|passou a incidir] com essa contratação.'],
 [34,'Filha de brasileira que não estava a serviço do Brasil nasceu no exterior e foi registrada em repartição brasileira competente. Para o reconhecimento da nacionalidade originária por essa via, exigir também residência no Brasil e opção após a maioridade [confunde vias alternativas|observa requisitos cumulativos].'],
 [37,'Um estrangeiro sem condenação penal requereu a nacionalidade no dia em que completou exatamente quinze anos de residência ininterrupta no Brasil. Nessa data, o requisito temporal da naturalização extraordinária [ainda não estava preenchido|já estava preenchido].'],
 [38,'Um português com residência permanente no Brasil solicita equiparação de direitos. Comprovada a inexistência de reciprocidade em favor de brasileiros, a residência permanente, isoladamente, [é insuficiente|é suficiente] para a equiparação prevista na Constituição.'],
 [42,'Uma brasileira dirigiu pedido expresso de perda da nacionalidade à autoridade competente. Comprovou-se, contudo, que o deferimento a deixaria sem nacionalidade alguma. Nessa circunstância, [incide a ressalva relativa à apatridia|prevalece o pedido independentemente da apatridia].'],
 [52,'Um prefeito pretende disputar uma vaga na Câmara dos Deputados. Se renunciar ao mandato cinco meses antes do pleito, ainda que não exerça outra função pública, [terá descumprido|terá observado] a antecedência constitucional exigida.'],
 [53,'Um policial militar alistável, com nove anos e oito meses de serviço, pretende candidatar-se a vereador. Pelo critério temporal do art. 14, § 8º, aplica-se a regra de [afastamento da atividade|agregação reservada aos militares com mais de dez anos de serviço].'],
 [54,'Um policial militar alistável, com doze anos de serviço, foi agregado pela autoridade superior e eleito deputado estadual. Entre a diplomação e a posse, ele [já terá passado à inatividade|permanecerá agregado até assumir o mandato].'],
 [55,'Após a proclamação do resultado, surgiu prova de fraude apta a instruir ação de impugnação de mandato eletivo. O prazo constitucional de quinze dias é contado [da diplomação|da proclamação do resultado].'],
 [59,'Uma lei que altera o processo eleitoral foi publicada oito meses antes de determinada eleição. Embora a lei já esteja em vigor, suas disposições [não regem esse pleito|regem esse pleito porque a campanha ainda não havia começado].']
]);

// IDs permanentes. Os catálogos de origem continuam independentes do banco pessoal.
const SERIES_TOPICS=PMPE_TOPICS.filter(t=>!t.id.startsWith('dc'));
const SERIES_PAIRS=new Map(practiceBlocks());
const SERIES_LEVELS=['Fácil','Médio','Difícil'];
function seriesId(topic,l,n){return 'serie13-'+(l?'aocp2-':'')+topic+'-'+l+'-'+n}
function seriesMatch(rows,l,n,rng,topic){
 const context={
  pt:'Na revisão de um material de Língua Portuguesa, discutiu-se a classificação dos exemplos abaixo.',
  hi:'Na elaboração de um roteiro sobre a história de Pernambuco, foram reunidas as seguintes referências.',
  in:'Ao preparar um manual de orientação aos usuários, uma equipe de suporte sistematizou as informações a seguir.',
  rl:'Para verificar a validade de um raciocínio, um candidato organizou as relações lógicas a seguir.',
  dh:'Durante um curso de formação, discutiu-se o alcance dos institutos e das garantias a seguir.'
 }[topic.slice(0,2)];
 // In the audit format a single concept can be proposed more than once.
 // This prevents elimination by counting how often a label appears.
 if(l&&(n%4===1||n%4===2||l===2&&n%4===3)){
  const mask=1+Math.floor(rng()*((1<<rows.length)-2)),negative=l===2&&n%4===3;
  const terms=rows.map((r,i)=>mask&(1<<i)?r[0]:rows[(i+1+Math.floor(rng()*(rows.length-1)))%rows.length][0]);
  const facts=rows.map((r,i)=>CF_ROMAN[i]+'. '+terms[i]+' — '+r[1]);
  const describe=m=>{
   if(!negative)return rows.map((_,i)=>m&(1<<i)?'V':'F').join(' – ');
   const wrong=rows.map((_,i)=>m&(1<<i)?'':CF_ROMAN[i]).filter(Boolean);
   return wrong.length?'Apenas '+wrong.join(', ')+'.':'Nenhuma.';
  };
  const ask=negative?'Assinale a alternativa que reúne exclusivamente todas as associações INCORRETAS.':'Assinale a sequência correta de cima para baixo, atribuindo V às associações corretas e F às incorretas.';
  const notes=rows.map((r,i)=>CF_ROMAN[i]+' · '+(mask&(1<<i)?'Correta. ':'Incorreta. O conceito pertinente é “'+r[0]+'”. ')+r[1]);
  return {statement:context+' Examine, de forma independente, a correspondência entre cada termo e a descrição que o acompanha.\n\n'+facts.join('\n\n')+'\n\n'+ask,choices:[mask,...examDistractors(mask,rows.length,l,rng)].map(describe),notes};
 }

 const list=cfShuffle(rows.map((_,j)=>j),rng);
 // Vizinhos trocam só dois conceitos, exigindo a leitura dos demais.
 const options=[],correct=list.slice();
 for(let a=0;a<list.length;a++)for(let b=a+1;b<list.length;b++){
  const alt=list.slice();[alt[a],alt[b]]=[alt[b],alt[a]];options.push(alt);
 }
 if(list.length===3)options.push([...list.slice(1),list[0]],[list[2],list[0],list[1]]);
 const col=n%2,format=v=>v.map(i=>i+1).join(' – ');
 const lead=rows.map((p,i)=>(i+1)+'. '+p[col]).join('\n');
 const body=list.map((j,i)=>CF_ROMAN[i]+'. '+rows[j][1-col]).join('\n');
 const notes=list.map((j,i)=>CF_ROMAN[i]+' → '+(j+1)+' · '+rows[j][0]+' — '+rows[j][1]);
 return {statement:(l?context+' Considere o sentido específico de cada expressão no contexto indicado. ':'')+'Relacione cada item em algarismos romanos ao número correspondente. Use cada número uma vez e assinale a sequência correta.\n\n'+lead+'\n\n'+body,
 choices:[correct,...cfShuffle(options,rng).slice(0,4)].map(format),notes};
}
function seriesLaw(rows,l,n,rng){
 const limit=2**rows.length,mask=1+Math.floor(rng()*(limit-2));
 const bit=(m,i)=>Boolean(m&(1<<i)),negative=l===2&&n%2;
 const label=m=>rows.map((_,i)=>bit(m,i)?'V':'F').join(' – ');
 const describe=m=>{
  if(!negative)return label(m);
  const hits=rows.map((_,i)=>!bit(m,i)?CF_ROMAN[i]:'').filter(Boolean);
  return hits.length?'Apenas '+hits.join(', ')+'.':'Nenhuma.';
 };
 const facts=rows.map((r,i)=>{
  const claim=r[bit(mask,i)?2:3];
  if(!l||i>=l)return CF_ROMAN[i]+'. '+claim;
  return CF_ROMAN[i]+'. '+r[4]+(i?' Sobre o tema, sustentou-se que a seguinte proposição seria válida: “':' À vista da situação, foi emitida a seguinte orientação: “')+claim+'”';
 });
 const notes=rows.map((r,i)=>CF_ROMAN[i]+' · '+(bit(mask,i)?'Verdadeira. ':'Falsa. Correção — ')+r[0]+' · '+r[1]+'. '+r[2]);
 const changes=l?examDistractors(mask,rows.length,l,rng).map(m=>mask^m):cfShuffle(rows.map((_,i)=>1<<i),rng).concat([3]).slice(0,4);
 return {statement:(l?'Com fundamento no diploma indicado, analise a exatidão das orientações e das demais assertivas, consideradas isoladamente.':'Considere o texto do diploma indicado e analise as afirmativas.')+'\n\n'+facts.join('\n\n')+'\n\n'+(negative?'Assinale a opção que identifica as INCORRETAS.':'Assinale a sequência de verdadeiro (V) e falso (F).'),
 choices:[mask,...changes.map(x=>mask^x)].map(describe),notes,legalProvision:rows.map(r=>r[0]).join(' • ')};
}
function seriesMath(topic,l,n){
 const a=12+n%10,b=13+Math.floor(n/10),c=2+(n%7),d=3+(n%6);
 let statement,x,reason;
 if(l&&topic==='rl03'){
  if(l===1){
   x=a+b-2*c;
   statement='Para dimensionar o efetivo de uma atividade, o instrutor consultou duas listas. A primeira contém '+a+' inscritos na corrida e a segunda, '+b+' na natação. Sabendo que '+c+' nomes figuram em ambas e que o atendimento individual será reservado a quem se inscreveu em uma única modalidade, quantos atendimentos serão necessários?';
   reason='Retire os '+c+' inscritos de cada lista. Restam '+(a-c)+' apenas na corrida e '+(b-c)+' apenas na natação. A união incluiria também os que praticam ambas.';
   return {statement,choices:[x,x+c,x+2*c,x-1,x+1].map(String),notes:[reason+' Total de '+x+'.']};
  }
  const total=a+b-c+d;
  x=a+b-2*c;
  statement='Uma turma de '+total+' alunos participou de um levantamento. Destes, '+a+' declararam praticar corrida e '+b+' declararam praticar natação. Os '+d+' que não praticam nenhuma dessas modalidades foram dispensados. Se os praticantes de ambas forem encaminhados a uma avaliação específica, quantos alunos restarão para a avaliação de modalidade única?';
  reason='A união tem '+(total-d)+' alunos. Somando as listas, obtêm-se '+(a+b)+' registros. A diferença de '+c+' corresponde à interseção. Retire-a da união para obter '+x+'.';
  return {statement,choices:[x,total-d,total,x+1,x-1].map(String),notes:[reason]};
 }
 if(l&&topic==='rl04'){
  if(l===1){
   x=a*(a-1)*b/2;
   statement='Uma unidade dispõe de '+a+' agentes no expediente diurno e '+b+' no noturno, sem sobreposição de escalas. Para uma diligência, serão designados dois agentes do primeiro grupo e um do segundo. Se a inversão dos nomes em uma mesma equipe não configura nova designação, quantas equipes distintas são possíveis?';
   reason='A dupla diurna pode ser formada de '+(a*(a-1)/2)+' maneiras, pois trocar os dois agentes não muda a equipe. Multiplique pelas '+b+' escolhas do noturno para obter '+x+'.';
   return {statement,choices:[x,2*x,a*b,x+b,x-b].map(String),notes:[reason]};
  }
  const den=(a+b)*(a+b-1)/2-b*(b-1)/2;
  x=a*b;
  statement='Em uma unidade, '+a+' agentes trabalham exclusivamente de dia e '+b+' exclusivamente à noite. Dois deles foram sorteados ao acaso, sem reposição, com a mesma probabilidade para cada dupla. Sabe-se que pelo menos um dos sorteados integra o turno diurno. Nessas condições, qual é a probabilidade de os dois pertencerem a turnos distintos?';
  reason='A condição exclui as duplas exclusivamente noturnas. Restam '+a+' × '+b+' = '+x+' duplas mistas e '+(den-x)+' duplas diurnas. Assim, a probabilidade condicional é '+x+'/'+den+'.';
  return {statement,choices:[x+'/'+den,x+'/'+((a+b)*(a+b-1)/2),(den-x)+'/'+den,(x+1)+'/'+den,(x-1)+'/'+den].map(String),notes:[reason]};
 }
 if(topic==='rl03'){
  const u=a+b-c;
  statement='Na turma de formação, '+a+' alunos praticam corrida, '+b+' praticam natação e '+c+' praticam ambas as modalidades. ';
  if(!l){x=u;statement+='Quantos praticam pelo menos uma delas?';reason=a+' + '+b+' − '+c+' = '+x+'. A soma das duas turmas conta a interseção duas vezes.'}

 }else{
  statement='Um grupo tem '+a+' agentes do turno diurno e '+b+' do noturno, todos distintos e sem sobreposição. ';
  if(!l){x=a*b;statement+='Quantas duplas com uma pessoa de cada turno podem ser formadas?';reason='Para cada escolha do diurno há '+b+' opções no noturno. Pelo princípio multiplicativo, '+a+' × '+b+' = '+x+'.'}

 }
 return {statement,choices:[x,x+1,x-1,x+2,x+(x>10?-2:3)].map(String),notes:[reason]};
}
function seriesBuild(topic,l){
 const t=SERIES_TOPICS.find(x=>x.id===topic);
 if(!t||!Number.isInteger(l)||l<0||l>2)return [];
 const pack=PMPE_LEGAL_RULES.find(p=>p[2]===topic),data=pack?catalogRows(pack[4]):SERIES_PAIRS.get(topic);
 const rng=learningSeed('pmpe13/'+topic+'/'+l),slots=cfShuffle(Array.from({length:100},(_,n)=>n%5),rng),seen=new Set();
 const sourceUrl=pack?PMPE_LEGAL_CATALOG.find(q=>q.legalPack===pack[0]).sourceUrl:CATALOG_SOURCES[EXPANSION_SOURCES[topic]||topic]||'';
 return slots.map((pos,n)=>{
  let indices,key;
  do{
   indices=cfShuffle(data.map((_,i)=>i),rng).slice(0,l+3);
   key=indices.slice().sort().join(',');
  }while(seen.has(key));
  seen.add(key);
  const rows=indices.map(i=>data[i]),math=topic==='rl03'||topic==='rl04';
  const r=math?seriesMath(topic,l,n):pack?seriesLaw(rows,l,n,rng):seriesMatch(rows,l,n,rng,topic);
  const [correct,...opts]=r.choices;
  cfShuffle(opts,rng);opts.splice(pos,0,correct);
  const id=seriesId(topic,l,n);
  const notes=r.notes.slice();
  if(!math)notes.push('Onde as outras opções divergem — '+opts.map((v,i)=>{
   if(i===pos)return '';
   if(!correct.includes(' – '))return keys[i]+' indica '+v.toLowerCase();
   const j=v.split(' – ').findIndex((x,k)=>correct.split(' – ')[k]!==x);
   return keys[i]+' no item '+CF_ROMAN[j];
  }).filter(Boolean).join(' • '));
  return {id,catalogId:id,seriesTopic:topic,topicId:topic,topic:t.title,subject:t.subject,group:t.group,number:n+1,sourceUrl,
   ...(pack?{legalPack:pack[0],legalProvision:r.legalProvision,sourceRef:pack[1]+' · '+r.legalProvision}:{}),
   statement:t.title+'\n\n'+r.statement,answer:keys[pos],alternatives:opts.map((content,j)=>({label:keys[j],content})),type:'MC',
   explanation:'Gabarito '+keys[pos]+' · '+correct+'\n\n'+notes.join('\n\n'),difficulty:EXAM_LEVELS[l],difficultySource:'Estimativa pedagógica',
   practiceFactIds:math?[topic+'-'+l+'-'+n]:indices.map(i=>'serie13-'+topic+'-'+i),board:'Autoral · treino PMPE',classificationLocks:['subject','topic']};
 });
}
function seriesButton(label,action,key,style='sm'){
 return btn(label,action,'arrow',style,'data-id="'+esc(key)+'"');
}
function seriesShelf(){
 const history=attemptHistoryIndex(S.attempts);
 const last=S.results.slice().reverse().find(x=>x.seriesBlock);
 return '<section id="series" class="panel stack"><small>Estudo Reverso · PMPE</small><h2>Treinos por assunto</h2><p>54 assuntos · 16.200 variações autorais. Combine conceitos, resolva problemas e julgue afirmações. Médio · aplicação e interpretação no estilo AOCP. Difícil · condições simultâneas e alternativas próximas, um pouco acima da referência. O progresso anterior é mantido ao iniciar os exercícios reformulados.</p>'+
 PMPE_GROUPS.filter(g=>!g[2][0][0].startsWith('dc')).map(([group])=>{
  const topics=SERIES_TOPICS.filter(t=>t.group===group);
  return '<details><summary>'+esc(group)+' · '+topics.length+' assuntos</summary><div class="cf-grid">'+topics.map(t=>
   '<article class="cf-card"><h3>'+esc(t.title)+'</h3><div class="cf-levels">'+SERIES_LEVELS.map((name,l)=>{
    let done=0;for(let i=0;i<100;i++)if(history.get(seriesId(t.id,l,i))?.graded)done++;
    return '<button class="btn cf-level" data-action="series-open" data-id="'+t.id+'-'+l+'">'+name+'<small>'+done+'/100</small><progress max="100" value="'+done+'"></progress></button>';
   }).join('')+'</div></article>').join('')+'</div></details>';
 }).join('')+(last?btn('Rever último gabarito por assunto','series-last','book'):'')+'</section>';
}
function seriesOpen(key){
 const [topic,l]=key.split('-'),t=SERIES_TOPICS.find(t=>t.id===topic);
 if(!t||!SERIES_LEVELS[l])return;
 const hist=attemptHistoryIndex(S.attempts);
 modal(t.title+' · '+SERIES_LEVELS[l],S.session?btn('Retomar bloco atual','resume','arrow'):'<div class="stack"><p>Escolha uma faixa ou faça a série inteira. As etapas repetem todas as questões da faixa.</p><label><input type="checkbox" id="series-clock"> Mostrar cronômetro</label>'+
 Array.from({length:5},(_,i)=>{
  let done=0;for(let j=0;j<20;j++)if(hist.get(seriesId(topic,l,20*i+j))?.graded)done++;
  return seriesButton('Etapa '+(i+1)+' · '+(20*i+1)+'–'+(20*i+20)+' · '+done+'/20','series-start',key+'-'+i,'');
 }).join('')+seriesButton('Resolver as 100 questões','series-start',key+'-5','primary')+seriesButton('Treino adaptativo · 10','adaptive',topic)+'</div>');
}
function seriesStart(key){
 if(!/^[a-z]{2}\d\d-[012]-[0-5]$/.test(key))return;
 const [topic,l,i]=key.split('-'),items=variedSeries(topic,+l),all=i==='5'?items:items.slice(i*20,i*20+20);
 const owned=new Map(S.questions.map(q=>[q.id,q]));
 const qs=all.map(q=>exerciseForOwner(owned.get(q.id),q)).filter(q=>!learningExcluded(q,S));
 if(!qs.length)return toast('Não há itens válidos nesta faixa.');
 if(qs.length!==all.length&&!confirm('Há itens sinalizados. Resolver os '+qs.length+' disponíveis?'))return;
 return reverseStart(qs,qs[0].topic+' · '+SERIES_LEVELS[l]+' · '+(i==='5'?'1–100':(i*20+1)+'–'+(i*20+20)),!!$('#series-clock')?.checked,false,'serie-'+key);
}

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
 const rank=q=>Math.abs((EXAM_LEVELS.indexOf(q.difficulty)<0?1:EXAM_LEVELS.indexOf(q.difficulty))-row.level)+(hist.get(q.id)?.graded?5:0);
 const qs=[...ranked.values()].sort((a,b)=>rank(a)-rank(b)).slice(0,10);
 if(!qs.length)return toast('Nenhum exercício válido disponível.');
 return reverseStart(qs,'Adaptativo · '+row.title+' · '+SERIES_LEVELS[row.level],true,false,'serie-auto-'+topic);
}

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

// Catálogo estático; apenas progresso compacto e leitura são sincronizados no perfil da conta.
const CF_ARTS=new Map(CF_TEXT.articles.map(a=>[a[0],a]));
const CONTENT_INTERVALS=[1,7,14,30,60];
const cfProvision=(article,device)=>'Art. '+article+' · '+device;
function cfTopicId(article){
 return pmpeCfArticleTopic(article)||'cf-extra';
}
function romanNumber(s){
 const vals={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
 const letters=String(s||'').split('');
 return letters.reduce((a,c,i)=>a+(vals[c]||0)*(vals[c]<vals[letters[i+1]]?-1:1),0);
}
function cfBlockName(article,device,index){
 const root=device.split(',')[0],n=romanNumber(root.split('-')[0]),p=Number(root.match(/^§\s*(\d+)/)?.[1]||0);
 if(article==='5'){
  if(root.startsWith('§'))return '10 · Aplicação, tratados e garantias adicionais';
  if(root==='caput'||n<=3)return '01 · Igualdade, legalidade e integridade';
  if(n<=9)return '02 · Expressão, consciência e religião';
  if(n<=15)return '03 · Intimidade, domicílio, sigilo e locomoção';
  if(n<=21)return '04 · Reunião e associação';
  if(n<=34)return '05 · Propriedade, informação e petição';
  if(n<=38)return '06 · Justiça, segurança jurídica e júri';
  if(n<=48)return '07 · Garantias penais e penas';
  if(n<=67)return '08 · Processo, prisão e garantias';
  if(n<=74)return '09 · Remédios constitucionais e assistência';
  return '10 · Aplicação, tratados e garantias adicionais';
 }
 if(article==='37'){
  if(!p&&(root==='caput'||n<=9))return '01 · Princípios, concurso e cargos';
  if(!p&&n<=17)return '02 · Remuneração, teto e acumulação';
  if(!p)return '03 · Administração e contratação';
  if(p<=6)return '04 · Controle, improbidade e responsabilidade';
  return '05 · Demais parágrafos e exceções';
 }
 if(article==='144'){
  if(!p)return '01 · Fundamentos e órgãos';
  if(p<=3)return '02 · Polícia Federal e Rodoviária Federal';
  if(p<=6)return '03 · Polícias civis, militares e penais';
  if(p<=10)return '04 · Organização, municípios e segurança viária';
  return '05 · Financiamento, controle e competências comuns';
 }
 return 'Parte '+(Math.floor(index/10)+1);
}
function cfBody(text){
 // Notas editoriais de emendas ficam na leitura e fora da lacuna.
 return text.replace(/\s*\((?:[^()]|\([^()]*\))*?(?:Emenda Constitucional|emenda constitucional|Vide|vide|Incluído pela|Incluída pela|Redação dada pela)[^()]*\)\s*$/u,'').trim();
}
function cfRevoked(text){return /^\(\s*revogad[oa]/i.test(text.trim())||/^revogad[oa]\.?$/i.test(text.trim())}
function cfCloze(text){
 const body=cfBody(text);
 if(body.length<14)return {prompt:'Complete o dispositivo de memória.',answer:body||text};
 const match=body.match(/\b(?:\d+(?:\s*\([^)]+\))?\s+(?:dias|meses|anos|horas)|trânsito em julgado|prévio aviso|ordem judicial|independentemente de autorização|sem armas|maioria absoluta|maioria simples|por lei complementar|pela União|pelo Congresso Nacional|vedad[oa]s?|exclusividade|obrigatoriamente|gratuit[oa]s?|imprescritível|inafiançável|privativamente|competência|ressalvad[oa]s?|somente|apenas)\b/iu);
 if(match)return {prompt:body.slice(0,match.index)+' ______ '+body.slice(match.index+match[0].length),answer:match[0]};
 const words=[...body.matchAll(/[\p{L}\d]+(?:-[\p{L}\d]+)*/gu)];
 if(words.length<3)return {prompt:'Complete o dispositivo de memória.',answer:body};
 const i=Math.max(0,Math.floor(words.length/2)-1),a=words[i].index,b=words[Math.min(i+2,words.length-1)];
 return {prompt:body.slice(0,a)+'______'+body.slice(b.index+b[0].length),answer:body.slice(a,b.index+b[0].length)};
}
function cfUnitId(art,device){return 'txt-cf-'+art+'-'+device.replace(/\s+/g,'').toLowerCase()}
function contentBuild(){
 const out=[];
 for(const a of CF_TEXT.articles){
  const [article,title,chapter,section,subsection,units]=a;
  units.forEach(([device,text],i)=>{
   if(cfRevoked(text))return;
   const id=cfUnitId(article,device),r=cfCloze(text);
   const top=cfTopicId(article),topic=PMPE_TOPICS.find(t=>t.id===top);
   const parent=device.includes(',')?units.find(u=>u[0]===device.slice(0,device.lastIndexOf(',')).trim()):null;
   const context=parent?cfBody(parent[1]):device!=='caput'&&units[0][0]==='caput'?cfBody(units[0][1]):'';
   out.push({id,group:'Direito Constitucional',topicId:top,topic:topic?.title||'Estudo complementar',article,device,block:cfBlockName(article,device,i),ref:cfProvision(article,device),
    sourceUrl:CF_TEXT.source,kind:'Lacuna',prompt:r.prompt,answer:r.answer,detail:text,context,pack:'cf'});
  });
 }
 for(const [topicId,pairs] of practiceBlocks()){
  const t=PMPE_TOPICS.find(t=>t.id===topicId);
  if(!t||topicId.startsWith('dc')&&topicId!=='dc06'||PMPE_LEGAL_RULES.some(p=>p[2]===topicId))continue;
  pairs.forEach(([concept,desc],i)=>out.push({id:'conteudo-'+topicId+'-'+i,group:t.group,topicId,topic:t.title,ref:concept,kind:'Conceito',prompt:'Explique de memória — '+concept,answer:desc,sourceUrl:CATALOG_SOURCES[EXPANSION_SOURCES[topicId]||topicId]||''}));
 }
 for(const [pack,title,topicId,source,raw] of PMPE_LEGAL_RULES){
  if(pack==='cf')continue;const t=PMPE_TOPICS.find(t=>t.id===topicId),sourceUrl=PMPE_LEGAL_CATALOG.find(q=>q.legalPack===pack)?.sourceUrl||CATALOG_SOURCES[source];
  catalogRows(raw).forEach(([ref,concept,truth,error,scenario],i)=>out.push({id:'conteudo-lei-'+pack+'-'+i,group:t.group,topicId,topic:t.title,ref:title+' · '+ref,kind:'Regra / aplicação',prompt:concept+' — formule a regra.\n\n'+scenario,answer:truth,detail:'Atenção à afirmação incorreta — '+error,pack,sourceUrl}));
 }
 return out;
}
const CONTENT_CARDS=contentBuild(),CONTENT_BY_ID=new Map(CONTENT_CARDS.map(c=>[c.id,c]));
const PMPE_CONTENT_CARDS=CONTENT_CARDS.filter(c=>c.topicId!=='cf-extra');
function scopedContentCards(scope='pmpe'){return scope==='all'?CONTENT_CARDS:PMPE_CONTENT_CARDS}
function scopedCfArticles(scope='pmpe'){return scope==='all'?CF_TEXT.articles:CF_TEXT.articles.filter(a=>pmpeCfArticle(a[0]))}
function contentRecords(state=S){return state.profile?.learning?.contentCards||{}}
function contentReads(state=S){return state.profile?.learning?.contentRead||{}}
function contentGrade(old,grade,today=day()){
 const prior=Number.isInteger(old?.level)?Math.max(-1,Math.min(4,old.level)):-1;
 const level=grade==='again'?-1:grade==='hard'?Math.max(-1,prior):Math.min(4,prior+1);
 const wait=grade==='again'?1:grade==='hard'?Math.min(3,CONTENT_INTERVALS[Math.max(0,level)]):CONTENT_INTERVALS[level];
 return {level,due:learningDateAdd(today,wait),last:today,grade,count:(Number(old?.count)||0)+1};
}
function contentStatus(cards,state=S,today=day()){
 const records=contentRecords(state);let newCount=0,due=0,good=0,studied=0;
 for(const c of cards){const r=records[c.id];if(!r){newCount++;continue}studied++;if(r.due<=today)due++;if(r.grade==='good'&&r.due>today)good++}
 return {total:cards.length,newCount,due,good,studied};
}
function contentPriority(c){
 if(c.group!=='Direito Constitucional')return 3;
 if(['5','37','144','144-A','144-B'].includes(c.article))return 0;
 return c.topicId==='cf-extra'?5:2;
}
function contentQueue(cards,mode,count,state=S,today=day()){
 const records=contentRecords(state);
 const rank=c=>records[c.id]?records[c.id].due<=today?0:2:1;
 return cards.filter(c=>mode==='due'?rank(c)===0:mode==='new'?rank(c)===1:mode==='today'?rank(c)<2:true).slice().sort((a,b)=>rank(a)-rank(b)||(rank(a)===0?String(records[a.id].due).localeCompare(String(records[b.id].due)):contentPriority(a)-contentPriority(b))).slice(0,count);
}
const CF_UPDATED_ARTS=new Set(CF_TEXT.articles.filter(a=>a[5].some(u=>/Emenda Constitucional nº 14[0-9], de 2026/i.test(u[1]))).map(a=>a[0]));
function contentQuestionRefs(q){
 if(learningLegalPack(q)!=='cf')return [];
 return cfReferenceArticles([q.legalProvision,q.sourceRef].filter(Boolean).join(' • '));
}
function contentRecentLaw(q){
 return contentQuestionRefs(q).some(a=>CF_UPDATED_ARTS.has(a));
}

let contentView={},verticalView={},contentBusy=false;
function contentViews(){
 if(contentView.state!==S)contentView={state:S,scope:'pmpe',group:'',topic:'',article:'',block:'',mode:'today',queue:[],shown:false,done:0};
 if(verticalView.state!==S){const reads=contentReads(),next=PMPE_CONTENT_CARDS.filter(c=>c.article&&!reads[c.id]).sort((a,b)=>contentPriority(a)-contentPriority(b))[0];verticalView={state:S,scope:'pmpe',article:next?.article||'5',block:next?.block||'',title:''}}
}
function contentLink(label,action,key='',style='sm'){
 return btn(label,action,'book',style,'data-id="'+esc(key)+'"');
}
function contentStatsLine(x){
 return '<div class="grid three mobile-stack">'+stat('Cartões disponíveis',x.total,'book','Material de conteúdo')+stat('Para revisar hoje',x.due,'calendar','Inclui atrasados')+stat('Lembrados e em dia',x.good,'check',x.studied+' já praticados')+'</div>';
}
function contentFiltered(){
 const v=contentView;
 return scopedContentCards(v.scope).filter(c=>(!v.group||c.group===v.group)&&(!v.topic||c.topicId===v.topic)&&(!v.article||c.article===v.article)&&(!v.block||c.block===v.block));
}
function contentStart(mode=contentView.mode,count=20){
 if(S.session)return toast('Conclua a sessão de questões antes de consultar os cartões.');
 contentViews();
 const v=contentView;v.mode=mode;v.queue=contentQueue(contentFiltered(),mode,count).map(c=>c.id);v.shown=false;v.done=0;v.startCount=v.queue.length;render();
 if(v.queue.length)$('#content-active')?.scrollIntoView({block:'start'});else toast('Não há cartões nessa seleção.');
}
function contentOpen(group='',topic='',article='',block='',scope='pmpe'){
 contentViews();contentView={state:S,scope:scope==='all'||topic==='cf-extra'||article&&!pmpeCfArticle(article)?'all':'pmpe',group,topic,article,block,mode:'today',queue:[],shown:false,done:0};go('content');
}
function contentSource(c){
 const url=safeSourceUrl(c.sourceUrl,true);
 return '<small>'+esc(c.ref)+'</small>'+(url?'<a class="btn sm" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">Consultar referência ↗</a>':'<small>Material autoral de estudo</small>');
}
function contentPackWarning(c){
 if(!c.pack)return '';
 const w=learningPrefs().watch||{};
 return w[c.pack]?.changed||w['texto-'+c.pack]?.changed?'<p class="callout">Alteração na fonte sinalizada. Confira a versão vigente antes de memorizar.</p>':'';
}
function contentPage(){
 contentViews();
 if(S.session)return pageHead('Flashcards de conteúdo','Conclua a sessão ativa antes de consultar respostas.',btn('Retomar sessão','resume','arrow','primary'));
 const v=contentView,all=contentFiltered(),stats=contentStatus(all),current=CONTENT_BY_ID.get(v.queue[0]);
 const groups=[...new Set(scopedContentCards(v.scope).map(c=>c.group))],topics=PMPE_TOPICS.filter(t=>!v.group||t.group===v.group).map(t=>[t.id,t.title]);
 if(v.scope==='all'&&(!v.group||v.group==='Direito Constitucional'))topics.push(['cf-extra','CF/88 — conteúdo complementar']);
 const selection=scopedContentCards(v.scope).filter(c=>(!v.group||c.group===v.group)&&(!v.topic||c.topicId===v.topic)&&c.article);
 const arts=[...new Set(selection.map(c=>c.article))],blocks=v.article?[...new Set(selection.filter(c=>c.article===v.article).map(c=>c.block))]:[];
 return pageHead('Flashcards de conteúdo','Recupere a regra de memória antes de ver a resposta. O histórico dos cartões é separado dos acertos das questões.',btn('Flashcards de desempenho','content-errors','back')+btn('Lei Seca Verticalizada','content-vertical','file'))+
 contentStatsLine(stats)+
 '<section class="panel stack"><div class="filters">'+select('Escopo','content-scope',v.scope,[['pmpe','PMPE · edital 001/2026'],['all','Todos os cartões · biblioteca completa']],'data-content-filter="scope"')+select('Matéria','content-group',v.group,[['','Todas'],...groups],'data-content-filter="group"')+
 select('Assunto','content-topic',v.topic,[['','Todos'],...topics],'data-content-filter="topic"')+
 (arts.length?select('Artigo da CF','content-article',v.article,[['','Todos'],...arts.map(a=>[a,'Art. '+a])],'data-content-filter="article"'):'')+
 (blocks.length?select('Bloco','content-block',v.block,[['','Todos'],...blocks],'data-content-filter="block"'):'')+'</div><div class="row wrap-row">'+
 contentLink('Revisar vencidos · até 30','content-start','due','primary')+contentLink('Praticar 20 · vencidos e novos','content-start','today')+contentLink('20 novos','content-start','new')+contentLink('Todos · bloco de 20','content-start','all')+'</div>'+
 '<small>O foco PMPE exclui cartões constitucionais complementares; seus registros são preservados. Ao lembrar sem consulta, a próxima revisão avança em 1, 7, 14, 30 e 60 dias. Esqueceu? Volta amanhã. Com dúvida, volta em até três dias. A fila não altera sua nota de questões.</small></section>'+
 (current?'<section class="panel stack content-active" id="content-active"><div class="row between wrap-row">'+tag(current.kind)+'<small>'+v.done+' de '+v.startCount+' concluídos</small></div><progress max="'+v.startCount+'" value="'+v.done+'"></progress>'+
 '<h3>'+esc(current.topic)+'</h3>'+contentSource(current)+contentPackWarning(current)+
 (current.context?'<details><summary>Contexto do dispositivo</summary><p class="pre">'+esc(current.context)+'</p></details>':'')+
 '<div class="pre content-prompt">'+esc(current.prompt)+'</div>'+
 (v.shown?'<section class="feedback good stack"><h3>Resposta</h3><strong class="pre">'+esc(current.answer)+'</strong>'+(current.detail?'<p class="pre">'+esc(current.detail)+'</p>':'')+'</section><p>Como foi sua lembrança antes de revelar?</p><div class="row wrap-row">'+[['again','Não lembrei'],['hard','Com dúvida'],['good','Lembrei sem consulta']].map(([k,label])=>contentLink(label,'content-grade',k,k==='good'?'primary':'')).join('')+'</div>':btn('Revelar resposta','content-reveal','check','primary'))+
 '<div class="row wrap-row">'+btn('Pular sem avaliar','content-skip','arrow','sm')+btn('Encerrar bloco','content-end','close','sm')+'</div></section>':
 v.startCount?'<section class="panel stack"><h2>Bloco concluído</h2><p>'+v.done+' cartões avaliados. As revisões foram agendadas.</p>'+contentLink('Próximos 20','content-start','today','primary')+'</section>':'');
}
async function contentGradeAction(grade){
 const v=contentView,c=CONTENT_BY_ID.get(v.queue[0]);
 if(contentBusy||!c||!v.shown||!['again','hard','good'].includes(grade)||S.session)return;
 contentBusy=true;
 try{
  const state=S,records=contentRecords(),next=contentGrade(records[c.id],grade);
  if(await learningSavePrefs({contentCards:{...records,[c.id]:next}})&&S===state&&contentView===v){
   v.queue.shift();v.done++;v.shown=false;render();$('#content-active')?.scrollIntoView({block:'start'});
   toast('Revisão em '+dateLabel(next.due));
  }
 }finally{contentBusy=false}
}
function contentFilter(t){
 contentViews();if(!['scope','group','topic','article','block'].includes(t.dataset.contentFilter))return;
 const v=contentView,k=t.dataset.contentFilter;v[k]=t.value;
 if(k==='scope'){v.scope=t.value==='all'?'all':'pmpe';v.topic='';v.article='';v.block=''}
 if(k==='group'){v.topic='';v.article='';v.block=''}
 if(k==='topic'){v.article='';v.block=''}
 if(k==='article')v.block='';
 v.queue=[];v.shown=false;v.done=0;v.startCount=0;render();
}
function contentVertical(article){
 contentViews();if(CF_ARTS.has(article)){if(!pmpeCfArticle(article))verticalView.scope='all';verticalView.article=article;verticalView.title=CF_ARTS.get(article)[1];verticalView.block=''}
 else if(!article&&verticalView.scope==='all'){verticalView.scope='pmpe';if(!pmpeCfArticle(verticalView.article)){verticalView.article='5';verticalView.block=''}}
 go('vertical');
}
function verticalBlocks(a){
 const groups=new Map();a[5].forEach(([device,text],i)=>{
  const name=cfBlockName(a[0],device,i);
  if(!groups.has(name))groups.set(name,[]);groups.get(name).push({device,text,id:cfUnitId(a[0],device),revoked:cfRevoked(text)});
 });return groups;
}
function verticalProgress(state=S,scope='pmpe'){
 const reads=contentReads(state),cards=scopedContentCards(scope).filter(c=>c.article),studied=cards.filter(c=>reads[c.id]).length;
 const articles=scopedCfArticles(scope),complete=articles.filter(a=>{const u=a[5].filter(x=>!cfRevoked(x[1]));return u.length&&u.every(x=>reads[cfUnitId(a[0],x[0])])}).length;
 return {units:cards.length,read:studied,articles:articles.length,complete};
}
function verticalPage(){
 contentViews();if(S.session)return pageHead('Lei Seca Verticalizada','Conclua o bloco atual antes de consultar dispositivos.',btn('Retomar sessão','resume','arrow','primary'));
 const v=verticalView,scopeArticles=scopedCfArticles(v.scope),a=scopeArticles.find(x=>x[0]===v.article)||CF_ARTS.get('5'),titles=[...new Set(scopeArticles.map(a=>a[1]))],title=a[1];
 v.article=a[0];const articles=scopeArticles.filter(x=>x[1]===title),groups=verticalBlocks(a);
 if(!groups.has(v.block))v.block=groups.keys().next().value;
 const units=groups.get(v.block),cards=CONTENT_CARDS.filter(c=>c.article===a[0]),stats=contentStatus(cards),reads=contentReads(),records=contentRecords(),total=verticalProgress(S,v.scope);
 const titleCards=scopedContentCards(v.scope).filter(c=>c.article&&CF_ARTS.get(c.article)[1]===title),readCount=cs=>cs.filter(c=>reads[c.id]).length;
 const next=cards.find(c=>!reads[c.id])||contentQueue(cards,'due',1)[0];
 const globalNext=scopedContentCards(v.scope).filter(c=>c.article&&!reads[c.id]).sort((x,y)=>contentPriority(x)-contentPriority(y))[0];
 return pageHead('Lei Seca Verticalizada','Constituição Federal · leitura, recuperação ativa e questões por dispositivo.',btn('Método para conteúdos longos','content-guide','calendar')+btn('Flashcards de conteúdo','content-home','book'))+
 '<section class="panel stack"><div class="row between wrap-row"><strong>'+total.read+' de '+total.units+' dispositivos lidos</strong><small>'+total.complete+' de '+total.articles+' artigos completos</small></div><progress max="'+total.units+'" value="'+total.read+'"></progress>'+
 '<small>'+(v.scope==='pmpe'?'Foco PMPE · Anexo II do edital 001/2026. Arts. 1º–144 nos temas listados; arts. 17, 34–36, 43 e 144-A/B ficam na consulta complementar.':'Biblioteca integral · os nove títulos, inclusive conteúdo complementar.')+' Dispositivos revogados aparecem na leitura e não entram na fila. ADCT fora deste catálogo. Texto da Câmara consultado em '+dateLabel(CF_TEXT.date)+'. Acompanhe alterações na fonte.</small>'+
 '<div class="row wrap-row"><a class="btn sm" target="_blank" rel="noopener noreferrer" href="'+esc(CF_TEXT.source)+'">Câmara · texto consolidado ↗</a><a class="btn sm" target="_blank" rel="noopener noreferrer" href="'+CF_URL+'">Planalto ↗</a><a class="btn sm" target="_blank" rel="noopener noreferrer" href="'+esc(PMPE_EDITAL)+'#page=13">Edital de Soldado ↗</a>'+
 (v.scope==='all'?['5','37','144','144-A','144-B']:['5','37','144']).map(x=>contentLink('Art. '+x,'vertical-article',x)).join('')+'</div>'+
 '<div class="filters">'+select('Escopo','vertical-scope',v.scope,[['pmpe','PMPE · edital 001/2026'],['all','CF completa · biblioteca de consulta']],'data-vertical="scope"')+select('Título','vertical-title',title,titles,'data-vertical="title"')+select('Artigo','vertical-article',a[0],articles.map(x=>[x[0],'Art. '+x[0]]),'data-vertical="article"')+'</div>'+
 '<small>'+readCount(titleCards)+' / '+titleCards.length+' dispositivos lidos neste título</small><progress max="'+Math.max(1,titleCards.length)+'" value="'+readCount(titleCards)+'"></progress></section>'+
 '<section class="panel stack"><small>'+esc([a[1],a[2],a[3],a[4]].filter(Boolean).join(' / '))+'</small><h2>Art. '+esc(a[0])+'</h2>'+(!pmpeCfArticle(a[0])?'<p class="callout">Consulta complementar. Este artigo não conta para as metas PMPE. '+(['144-A','144-B'].includes(a[0])?'Acrescentado pela EC 142/2026 após a publicação do edital; confira orientações e retificações da banca.':'')+'</p>':'')+'<div class="row wrap-row">'+tag(readCount(cards)+'/'+cards.length+' lidos')+tag(stats.good+' lembrados em dia')+tag(stats.due+' para revisar','warn')+'</div>'+
 (next?contentLink('Continuar pelo próximo dispositivo','vertical-block',next.block,'primary'):globalNext?contentLink('Próximo artigo sugerido · '+globalNext.article,'vertical-article',globalNext.article,'primary'):'')+
 (CF_UPDATED_ARTS.has(a[0])?'<p class="callout">Este artigo contém alteração constitucional de 2026 no texto consultado. Confira a vigência e o recorte do edital antes de usar questões antigas.</p>':'')+
 '<div class="cf-grid vertical-groups">'+[...groups].map(([name,items])=>{const active=items.filter(u=>!u.revoked);return '<button class="btn cf-level '+(name===v.block?'primary':'')+'" data-action="vertical-block" data-id="'+esc(name)+'"><strong>'+esc(name)+'</strong><small>'+active.filter(u=>reads[u.id]).length+'/'+active.length+' lidos</small></button>'}).join('')+'</div></section>'+
 '<section class="panel stack" id="vertical-study"><div class="row between wrap-row"><h3>'+esc(v.block)+'</h3>'+contentLink('Marcar bloco lido','vertical-read-block','','sm')+'</div>'+
 '<div class="row wrap-row">'+contentLink('Flashcards deste bloco','vertical-cards','','primary')+contentLink('Questões do artigo','vertical-questions','article')+contentLink('Questões vinculadas ao bloco','vertical-questions','block')+'</div><small>A seleção de questões usa o dispositivo citado na origem. Questões compostas podem incluir outras regras.</small>'+
 units.map(u=>'<article class="vertical-unit"><div class="row between wrap-row"><strong>'+esc(cfProvision(a[0],u.device))+'</strong>'+
 (u.revoked?tag('Revogado','warn'):tag(reads[u.id]?'Lido':'Não lido',reads[u.id]?'good':'')+(records[u.id]?tag(records[u.id].grade==='good'&&records[u.id].due>day()?'Lembrado · em dia':'Revisão '+dateLabel(records[u.id].due)):'')+
 contentLink(reads[u.id]?'Desmarcar leitura':'Marcar lido','vertical-read',u.id)+contentLink('Cartão','vertical-one',u.id)+contentLink('Questões','vertical-questions','device:'+u.id))+'</div><p class="pre">'+esc(u.text)+'</p></article>').join('')+'</section>';
}
async function verticalRead(key,whole=false){
 if(contentBusy||S.session)return;
 const a=CF_ARTS.get(verticalView.article);if(!a)return;
 const units=verticalBlocks(a).get(verticalView.block)||[],selected=units.filter(u=>!u.revoked&&(whole||u.id===key));if(!selected.length)return;
 const copy={...contentReads()};for(const u of selected){if(!whole&&copy[u.id])delete copy[u.id];else copy[u.id]=day()}
 contentBusy=true;try{if(await learningSavePrefs({contentRead:copy}))render()}finally{contentBusy=false}
}
function verticalChange(t){
 contentViews();const v=verticalView;
 if(t.dataset.vertical==='scope'){v.scope=t.value==='all'?'all':'pmpe';if(v.scope==='pmpe'&&!pmpeCfArticle(v.article)){v.article='5';v.block=''}render();return;}
 const articles=scopedCfArticles(v.scope),a=t.dataset.vertical==='title'?articles.find(x=>x[1]===t.value):articles.find(x=>x[0]===t.value);
 if(!a)return;verticalView.article=a[0];verticalView.title=a[1];verticalView.block='';render();
}
function verticalCards(one=''){
 const {article,block}=verticalView;contentOpen('Direito Constitucional','',article,block,verticalView.scope);
 if(one&&CONTENT_BY_ID.has(one)){contentView.queue=[one];contentView.startCount=1;render()}else contentStart('today',20);
}
function compactRef(x){return String(x).toUpperCase().replace(/[º°.,\s]/g,'')}
async function verticalQuestions(mode){
 if(S.session||!learningCanWrite())return toast('Conclua a sessão ativa ou aguarde a gravação.');
 const a=CF_ARTS.get(verticalView.article);if(!a)return;const article=a[0],title=CF_ROMAN.indexOf(a[1].split(' ')[1]);
 const units=(verticalBlocks(a).get(verticalView.block)||[]).filter(u=>!mode.startsWith('device:')||u.id===mode.slice(7));
 const match=q=>{
  const articles=contentQuestionRefs(q);
  if(!articles.includes(article)||title===1&&articles.some(r=>(r==='5')!==(article==='5')))return false;
  if(mode==='article')return true;
  const refs=[...String(q.legalProvision||q.sourceRef||'').matchAll(/\bArt(?:igo|\.)?\s*(\d+)[º°]?(?:\s?[-–]\s?([A-Z]+))?\s*(?:,\s*)?([^•]*?)(?=•|\bArt(?:igo|\.)?\s*\d|$)/gi)].filter(m=>m[1]+(m[2]?'-'+m[2].toUpperCase():'')===article);
  return units.some(u=>refs.some(m=>compactRef(m[3])===compactRef(u.device)));
 };
 const owned=new Map(S.questions.map(q=>[q.id,q])),hist=attemptHistoryIndex(S.attempts),pool=new Map();
 for(const q of [...S.questions,...PMPE_LEGAL_CATALOG.filter(q=>q.legalPack==='cf'),...(title>=0?[0,1,2].flatMap(l=>cfArticlePool(title,l,article)):[])]){
  const item=exerciseForOwner(owned.get(q.id),q);if(match(item)&&(verticalView.scope==='all'||pmpeCfQuestionAllowed(item))&&!learningExcluded(item,S))pool.set(q.id,item);
 }
 const qs=[...pool.values()].sort((x,y)=>Number(!!hist.get(x.id)?.graded)-Number(!!hist.get(y.id)?.graded)).slice(0,20);
 if(!qs.length)return toast('Nenhuma questão com referência a este '+(mode==='article'?'artigo':'dispositivo ou bloco')+'. Estude pelos cartões ou importe questões com a referência.');
 return reverseStart(qs,'CF/88 · Art. '+article+(mode==='article'?'':' · '+verticalView.block),true,false,'serie-vertical-'+article);
}
function contentDashboard(){
 const x=contentStatus(PMPE_CONTENT_CARDS);
 return '<section class="panel stack"><div class="row between wrap-row"><div><h3>Memória e lei seca · PMPE</h3><small>'+x.due+' cartões vencem hoje ou estão atrasados · '+x.studied+' estudados</small></div>'+contentLink('Abrir flashcards','content-home','','primary')+'</div><div class="row wrap-row">'+contentLink('Continuar leitura da CF','content-vertical')+contentLink('Método de estudo','content-guide')+'</div></section>';
}
function contentMastery(){
 return '<details class="panel stack"><summary>Retenção dos flashcards por assunto</summary><p>Autoavaliação dos cartões separada das estatísticas das questões. Lembrado em dia significa último relato seguro e próxima revisão futura.</p>'+
 PMPE_GROUPS.map(([g])=>{const cs=PMPE_CONTENT_CARDS.filter(c=>c.group===g),st=contentStatus(cs);return '<details><summary>'+esc(g)+' · '+st.good+'/'+st.total+' lembrados em dia</summary>'+PMPE_TOPICS.filter(t=>t.group===g).map(t=>{const x=contentStatus(cs.filter(c=>c.topicId===t.id));return '<div class="master-row">'+masteryLine(t.title,{distinct:x.total,safe:x.good,value:pct(x.good,x.total)})+contentLink('Revisar cartões','content-topic',t.id)+'</div>'}).join('')+'</details>'}).join('')+'</details>';
}
function contentGuide(){
 return pageHead('Método de estudo','Fechar o edital, consolidar e revisar sem depender de decorar artigos inteiros.',btn('Lei Seca Verticalizada','content-vertical','file','primary'))+
 '<section class="panel stack"><h2>Sessão de 60 minutos para conteúdo longo</h2><p>Estude um bloco de incisos ou um conjunto pequeno de regras por vez. Ao final, marque a leitura e retome o próximo dispositivo.</p>'+
 '<div class="long-method">'+[['20 min','Estudo Reverso','10 a 15 questões do bloco. Identifique as dúvidas antes da teoria.'],['15 min','Lei seca e teoria','Leia a regra, exceções, prazos e competências do bloco.'],['10 min','Recuperação ativa','Feche o material. Explique de memória, sem olhar.'],['10 min','Fixação','Resolva questões diferentes ou pratique lacunas.'],['5 min','Flashcards','Avalie o que lembrou e agende a revisão.']].map(([time,label,desc])=>'<article><strong>'+time+'</strong><div><h3>'+label+'</h3><p>'+desc+'</p></div></article>').join('')+'</div>'+
 '<div class="row wrap-row">'+btn('Começar com questões','nav-reverse','arrow','primary')+btn('Ler Constituição','content-vertical','file')+btn('Revisar flashcards','content-home','book')+'</div></section>'+
 '<section class="panel stack"><h2>Rotina de segunda a sexta</h2><p>Meta sugerida de 4 horas líquidas por dia, adaptável à sua rotina. Faça pausas, preserve seu sono e ajuste conforme o desempenho.</p>'+
 '<div class="method-table"><table><thead><tr><th>Dia</th><th>Primeiro bloco · 2h</th><th>Segundo bloco · 2h</th></tr></thead><tbody>'+[['Segunda','Português','Constitucional'],['Terça','Raciocínio Lógico','Direitos Humanos e Legislação'],['Quarta','Informática','História de Pernambuco'],['Quinta','Constitucional','Português'],['Sexta','Menor domínio','Simulado e correção']].map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><small>Reserve tempo nas quatro horas para revisões e flashcards. Quando terminar a primeira passagem do edital, aumente o tempo de questões e simulados.</small></section>'+
 '<section class="panel stack"><h2>Artigo 5º em cinco dias</h2><p>Primeira passagem sugerida de duas horas por dia, mantendo o restante da rotina.</p><div class="method-table"><table><thead><tr><th>Dia</th><th>Blocos da Lei Seca Verticalizada</th></tr></thead><tbody>'+['01–02 · Igualdade e liberdades','03–04 · Sigilo, reunião e associação','05–06 · Propriedade e justiça','07–08 · Pena, processo e prisão','09–10 · Remédios e demais garantias'].map((s,i)=>'<tr><td>'+['Segunda','Terça','Quarta','Quinta','Sexta'][i]+'</td><td>'+s+'</td></tr>').join('')+'</tbody></table></div>'+contentLink('Estudar Art. 5º','vertical-article','5','primary')+'<h3>Revisão sugerida</h3><p>Dia 1 · Dia 7 · Dia 14 · Dia 30. Use os vencimentos reais dos flashcards e do caderno de erros para orientar a revisão.</p></section>';
}

// Referência temática: Soldado PMPE, Instituto AOCP, 2024, tipo 1, itens 48–50.
// Os fatos vêm da CF, as hipóteses e os contrastes são autorais.
const POWER_STEPS=['Licença para viagem e atribuições','Órgãos do Judiciário e jurisdição','STF e STJ · composição e investidura','Emenda constitucional · iniciativa e votação','Casos integrados dos três Poderes'];
function powerCases(n,l,r){
 const more=16+Math.floor(r()*16),less=8+Math.floor(r()*8),age=practicePick([32,34,35,36,38,62,68,69,70,71],r);
 const votes=35+Math.floor(r()*13),present=53+Math.floor(r()*29);
 const change=1+Math.floor(r()*5),original=11+Math.floor(r()*5),final=original+change;
 const choose=(test,a,b)=>test?'['+a+'|'+b+']':'['+b+'|'+a+']';
 const who=practicePick(['Presidente','Vice-Presidente'],r);
 const travelRole=practicePick(['Vice-Presidente','Presidente'],r);
 const route=practicePick(['reunião bilateral','conferência internacional','visita de Estado','missão diplomática'],r);
 const office=practicePick(['Conselho Nacional de Justiça','Conselho Nacional do Ministério Público','Tribunal de Contas da União','Tribunal Superior do Trabalho','Superior Tribunal Militar'],r);
 const judicial=['Conselho Nacional de Justiça','Tribunal Superior do Trabalho','Superior Tribunal Militar'].includes(office);
 const votesNeeded=41;
 const initialVotes=32+Math.floor(r()*9),added=1+Math.floor(r()*10),total=initialVotes+added;
 if(l===2){
  // Apply two conditions to the same nomination.
  const valid=age>35&&age<70&&total>=votesNeeded;
  if(n===40)return [
   {...cfRule('101|Um nome de '+age+' anos recebeu '+initialVotes+' votos favoráveis e mais '+added+' na conclusão da votação do Senado. Quanto apenas à idade e ao quórum, a indicação '+choose(valid,'satisfaz ambos os requisitos','falha em pelo menos um requisito')+'.|São '+total+' votos, para um mínimo de 41. A idade deve ser superior a 35 e inferior a 70 anos.'),fact:'poderes-2-combinado'},
   ...powerCases(n,1,r)
  ];
 }
 const trips=[
  ['83','O '+who+' programou uma visita de '+original+' dias e, antes da partida, somou mais '+change+(change===1?' dia':' dias')+' no exterior, sem retorno intermediário. O período total '+choose(final>15,'exige licença do Congresso','dispensa licença do Congresso')+'.','A ausência contínua soma '+final+' dias. A exigência começa no 16º dia.'],
  ['83','Uma '+route+' no exterior durará '+more+' dias. A saída do Presidente [depende de licença do Congresso Nacional|dispensa licença em virtude do caráter oficial da missão].','O art. 83 alcança as ausências superiores a quinze dias, inclusive a serviço.'],
  ['83','Uma viagem do Vice-Presidente foi reduzida de '+more+' para quinze dias. Considerado só o prazo final, a licença prevista na Constituição [é dispensável|continua obrigatória].','Quinze dias exatos não ultrapassam o limite.'],
  ['49, III','A autorização para o Presidente permanecer '+more+' dias fora do Brasil foi concedida apenas pelo Senado. Essa deliberação isolada [não satisfaz|satisfaz] a exigência constitucional.','É competência exclusiva do Congresso Nacional.'],
  ['83','Em viagem de '+less+' dias ao exterior, a ausência do Presidente, por sua duração, [não ultrapassa|ultrapassa] o limite que torna obrigatória a licença parlamentar.','Compare o período informado com quinze dias.'],
  ['83','A saída do Vice-Presidente por '+more+' dias sem a licença exigida o sujeita [à perda do cargo|apenas à suspensão dos subsídios].','A sanção do art. 83 alcança ambos os titulares.'],
  ['49, III','A autorização parlamentar para uma ausência de '+more+' dias do Vice-Presidente [integra a competência exclusiva do Congresso|é ato privativo da Câmara dos Deputados].','Não confunda o Congresso com uma das Casas.'],
  ['83','O roteiro de uma viagem do '+travelRole+' passou de quinze para dezesseis dias antes do embarque. A mudança [torna necessária a licença|mantém a dispensa da licença].','Um único dia muda a incidência do art. 83.'],
  ['49, III','Se a ausência presidencial exceder quinze dias, um despacho do presidente do STF [não substitui|substitui] a autorização do órgão legislativo competente.','A licença pertence ao Congresso Nacional.']
 ];
 const courts=[
  ['92','Ao classificar instituições federais, uma comissão separou o '+office+' dos órgãos do Poder Judiciário. A separação '+choose(!judicial,'é compatível com o art. 92','contraria a lista constitucional')+'.',judicial?'O órgão integra a lista do art. 92.':'O órgão mencionado não integra a enumeração do art. 92.'],
  ['92, I-A','O Conselho Nacional de Justiça [integra|não integra] a estrutura constitucional do Poder Judiciário.','A função de controle administrativo não exclui o CNJ do art. 92.'],
  ['92, VI','Ao organizar a lista de órgãos judiciários, uma comissão incluiu os tribunais e juízes militares. A inclusão [tem|não tem] amparo constitucional.','A Justiça Militar consta do inciso VI.'],
  ['92, § 2º','A jurisdição do Superior Tribunal de Justiça [alcança todo o território brasileiro|limita-se ao Distrito Federal por causa da sede].','Sede e extensão territorial da jurisdição são critérios distintos.'],
  ['92, § 1º','A Constituição situa a sede do STF, do CNJ e dos Tribunais Superiores [na Capital Federal|em capitais escolhidas separadamente pelos respectivos colegiados].','A sede dessas instituições está expressamente definida.'],
  ['92, § 2º','Em razão de sua sede, o Supremo Tribunal Federal estaria limitado a julgar questões do Distrito Federal. Essa restrição [contraria|reproduz] o alcance territorial da sua jurisdição.','O STF exerce jurisdição em todo o território nacional.'],
  ['92','Uma apostila colocou o Tribunal de Contas da União entre os órgãos do Judiciário. A classificação [deve ser corrigida|decorre da denominação de tribunal].','O nome tribunal não basta para integrar o rol do art. 92.'],
  ['92, II-A','Em uma relação de órgãos do Poder Judiciário, o Tribunal Superior do Trabalho [deve ser incluído|deve ser excluído por pertencer à Administração do Trabalho].','O TST tem previsão expressa no inciso II-A.'],
  ['98, § 2º','Uma proposta destina parte das custas judiciais a serviços alheios às atividades específicas da Justiça. Tal destinação [é vedada|é permitida se prevista na lei orçamentária].','As custas e os emolumentos têm destinação exclusiva.']
 ];
 const seats=[
  ['101','A composição constitucional do STF corresponde a [onze ministros|um mínimo de onze ministros, ampliável por lei ordinária].','O texto fixa o número de integrantes do Supremo.'],
  ['104','O número de trinta e três ministros do STJ é [um limite mínimo|um quantitativo fixo e máximo].','O STJ se distingue do STF pela expressão “no mínimo”.'],
  ['101, parágrafo único','A indicação de ministro do STF foi aprovada apenas pela Câmara dos Deputados. Para a nomeação presidencial, essa aprovação [é insuficiente|satisfaz a etapa parlamentar].','A aprovação cabe ao Senado Federal.'],
  ['101, parágrafo único','Em votação com '+present+' dos 81 senadores presentes, um indicado ao STF obteve '+votes+' votos favoráveis. O resultado '+choose(votes>=votesNeeded,'atinge','não atinge')+' o quórum constitucional.','A maioria absoluta é calculada sobre os 81 integrantes. São necessários 41 votos.'],
  ['101','Uma pessoa de '+age+' anos foi cogitada para o STF. Considerado exclusivamente o requisito etário, a indicação '+choose(age>35&&age<70,'é admissível','é vedada')+'.','Exige-se idade superior a 35 e inferior a 70 anos.'],
  ['101','Quem completou exatamente 35 anos [ainda não atende|já atende] à condição etária para ser ministro do Supremo.','A Constituição exige mais de 35 anos.'],
  ['104, parágrafo único','Após a aprovação do escolhido pelo Senado, a nomeação de ministro do STJ compete [ao Presidente da República|ao presidente do próprio STJ].','A aprovação e a nomeação são atos de autoridades diferentes.'],
  ['101','Para integrar o STF, notável saber jurídico e reputação ilibada são requisitos [cumulativos|alternativos].','O preenchimento de um não supre a ausência do outro.'],
  ['101, parágrafo único','Um indicado ao Supremo recebeu 41 votos favoráveis dos 81 senadores. Quanto ao quórum, a indicação [foi aprovada|necessita de pelo menos 54 votos].','A maioria absoluta é suficiente. Dois terços seriam 54.']
 ];
 const dep=162+Math.floor(r()*19),sen=21+Math.floor(r()*14),assemblies=11+Math.floor(r()*7);
 const house=r()<.5,quorum=house?308:49,first=quorum+Math.floor(r()*7),second=quorum-4+Math.floor(r()*9);
 const votesText=house?'na Câmara dos Deputados, com 513 membros':'no Senado Federal, com 81 membros';
 const review=[
  ['60, I','Em uma Câmara com 513 integrantes, '+dep+' deputados subscreveram uma proposta de emenda. Sem outras adesões, o grupo '+choose(dep>=171,'pode apresentar a PEC','não alcança o mínimo para a iniciativa')+'.','Na iniciativa, a fração é de um terço. A divisão de 513 por 3 dá 171.'],
  ['60, I','De um total de 81 senadores, '+sen+' assinaram uma PEC. Para fins de apresentação, as assinaturas '+choose(sen>=27,'bastam','são insuficientes')+'.','Divida 81 por três. A partir de 27 senadores, o requisito numérico de iniciativa está satisfeito.'],
  ['60, I','Uma PEC reúne '+Math.min(170,dep)+' assinaturas de deputados e '+Math.min(26,sen)+' de senadores. Com 513 deputados e 81 senadores, somar os dois grupos [não supre a insuficiência em cada Casa|permite completar o apoio mínimo em qualquer Casa].','Exigem-se 171 deputados ou 27 senadores. As assinaturas de Casas distintas não se somam para esse fim.'],
  ['60, II','O Presidente da República enviou uma PEC sem colher assinaturas parlamentares. Considerada só a iniciativa, a medida [tem amparo constitucional|depende da adesão de um terço do Senado].','O Presidente é legitimado autônomo, conforme o inciso II.'],
  ['60, III','Entre 27 unidades da Federação, '+assemblies+' casas legislativas estaduais manifestaram apoio por maioria relativa em cada uma. Esse número '+choose(assemblies>=14,'é suficiente para propor a emenda','fica abaixo do mínimo para apresentar a emenda')+'.','Mais da metade de 27 exige ao menos 14 manifestações, cada uma por maioria relativa.'],
  ['60, caput','Um movimento reuniu assinaturas em '+(5+change)+' Estados para apresentar diretamente uma PEC federal, sem participação dos legitimados do art. 60. Segundo a enumeração expressa, o movimento [não figura no rol de proponentes|satisfaz a exigência de iniciativa popular de emendas].','A iniciativa popular de projeto de lei não consta como via expressa de proposta de emenda no art. 60.'],
  ['60, caput','O Procurador-Geral da República pretende propor pessoalmente uma emenda constitucional por força do cargo. Essa atribuição [não consta do art. 60|decorre da chefia do Ministério Público da União].','A iniciativa de emendas tem rol próprio. A chefia do MPU não confere essa competência.'],
  ['60, I','A Mesa da Câmara, em nome próprio e sem assinaturas adicionais, encaminhou uma PEC. Pelo simples fato de ser a Mesa, [não possui essa iniciativa|está dispensada do número mínimo de deputados].','A legitimidade cabe à fração de membros da Casa. O órgão diretor não a substitui.'],
  ['60, § 2º','Em votação '+votesText+', uma PEC obteve '+first+' votos no primeiro turno e '+second+' no segundo. Quanto à aprovação nessa Casa, a proposta '+choose(second>=quorum,'alcançou o mínimo nos dois turnos','não alcançou o mínimo no segundo turno')+'.','Exigem-se três quintos em cada turno, ou seja, pelo menos '+quorum+' votos nessa Casa. Não se usa a média.'],
  ['60, I e § 2º','Uma proposta com 27 assinaturas de um total de 81 senadores recebeu '+second+' votos favoráveis '+votesText+' em primeiro turno. A iniciativa é suficiente e o resultado '+choose(second>=quorum,'permite superar essa votação','impede superar essa votação')+'.','Na iniciativa bastam 27 de 81 senadores. Na votação dessa Casa são necessários '+quorum+' votos.']
 ];
 const blocks=[trips,courts,seats,review];
 const step=Math.floor(n/20);
 const pool=step===4?blocks.flat():blocks[step];
 return pool.map(([ref,phrase,why],i)=>({...cfRule(ref+'|'+phrase+'|'+why),fact:'poderes-'+step+'-'+i}));
}

// Concrete variations change the consequence, not just the person in the case.
function constitutionalCase(t,i,r){
 const pick=a=>practicePick(a,r),person=pick(practiceNames),city=pick(['Olinda','Caruaru','Petrolina','Garanhuns','Recife','Serra Talhada','Paulista','Arcoverde','Igarassu','Gravatá']);
 const state=pick(['Pernambuco','Alagoas','Sergipe','Roraima','Goiás','Minas Gerais','Santa Catarina']);
 const n=(a,b)=>a+Math.floor(r()*(b-a+1));
 const yes=(ok,a,b)=>ok?'['+a+'|'+b+']':'['+b+'|'+a+']';
 const days=n(12,20),years=n(1,4),age=n(14,17),rate=n(7,29)*2,salary=n(8,23)*300;
 const votes=n(302,314),senators=n(45,52),count=n(193,209),hour=n(20,23);
 const cases={
  0:{
   1:'Em '+state+', '+n(51,98)+'% dos votantes apoiaram a saída do Estado da Federação. O resultado [não autoriza a secessão|permite o desligamento após proclamação do resultado].',
   2:'Ao mapear a Federação, '+person+' excluiu '+city+' por se tratar de Município. Essa exclusão [contraria o pacto federativo|decorre da ausência de soberania municipal].',
   6:person+' classificou a soberania como objetivo a ser alcançado pelo Estado. Para adequar o quadro à CF, deve [transferi-la para os fundamentos|mantê-la entre os objetivos].',
   8:'Uma política de atendimento em '+city+' invoca a dignidade da pessoa humana. O valor citado figura expressamente entre [os fundamentos da República|os princípios das relações internacionais do art. 4º].',
   12:'Segundo '+person+', a eleição de representantes afasta o exercício direto da soberania popular. Essa leitura [omite uma via constitucional|esgota as formas de participação previstas].',
   15:'Ao enumerar os Poderes federais, '+person+' adicionou o MP por sua autonomia. O acréscimo [confunde autonomia com a condição de Poder|corresponde ao texto do art. 2º].',
   18:'Um programa de '+city+' adotou como meta apenas atenuar a pobreza. Quanto ao verbo utilizado pela Constituição, a meta [é menos ambiciosa que a erradicação|reproduz literalmente o objetivo constitucional].',
   22:'Em reunião diplomática, '+person+' invocou a autodeterminação dos povos. O argumento remete [às relações internacionais|ao elenco de fundamentos internos do art. 1º].'
  },
  9:{
   3:'Depois de uma ofensa veiculada em '+city+', '+person+' obteve resposta proporcional ao agravo. Por si só, a resposta [não impede pleito indenizatório|extingue o direito de pleitear indenização].',
   5:'Às '+hour+'h, uma equipe chegou à residência de '+person+' com ordem judicial de busca. Sem consentimento, flagrante, desastre ou necessidade de socorro, [deve aguardar o período diurno|pode ingressar imediatamente por ordem judicial].',
   6:'Em '+city+', às '+hour+'h, ouviu-se um pedido inequívoco de socorro dentro da casa de '+person+'. Sem mandado, o ingresso para prestar auxílio [é admitido|deve aguardar autorização judicial].',
   8:person+' comunicou previamente uma passeata pacífica e sem armas, sem conflito com outra convocação para o mesmo local público em '+city+'. A prefeitura [não pode exigir autorização prévia|pode condicionar a reunião à expedição de licença].',
   10:'Uma associação de '+city+' recebeu sentença de dissolução compulsória ainda sujeita a recurso. Quanto à dissolução, [é preciso o trânsito em julgado|a mera sentença recorrível basta].',
   11:'Após '+years+' anos em uma associação, '+person+' decidiu sair. A maioria votou pela permanência obrigatória. A decisão [viola a liberdade de associação|vincula a minoria por ser colegiada].',
   12:'Para enfrentar perigo público iminente, a autoridade competente utilizou um imóvel de '+person+' sem causar dano. Pelo art. 5º, XXV, [não há indenização automática|o uso basta para gerar indenização ulterior].',
   18:'Em interrogatório, '+person+', sob prisão, recusou-se a responder a perguntas sobre os fatos. A recusa [tem amparo constitucional|depende de autorização do delegado].',
   20:person+' sofre ameaça concreta e ilegal de prisão em '+city+'. Antes da efetiva restrição, a via adequada é [habeas corpus preventivo|habeas data preventivo].'
  },
  2:{
   6:'Um rio atravessa '+state+' e outro Estado brasileiro. Seu domínio, à luz da CF, cabe [à União|conjuntamente aos dois Estados].',
   7:person+' descobriu uma jazida mineral em terreno próprio em '+city+'. A propriedade do solo [não lhe atribui o domínio do recurso mineral|inclui automaticamente a titularidade da jazida].',
   9:'A Câmara Municipal de '+city+' criou novo tipo penal para coibir dano a praças. A lei [invade competência privativa da União|é válida por proteger patrimônio local].',
   15:'Após '+years+' anos de vigência de lei estadual em matéria concorrente, surge norma geral federal incompatível em parte. No ponto conflitante, a norma estadual [tem sua eficácia suspensa|é definitivamente revogada].',
   21:'O edital de '+city+' fixou a validade inicial do concurso em '+years+(years===1?' ano':' anos')+'. Em relação ao limite constitucional, o prazo '+yes(years<=2,'é admissível','excede o máximo')+'.',
   23:person+' ingressou por concurso em cargo efetivo há '+years+(years===1?' ano':' anos')+' de efetivo exercício. Considerado apenas o requisito temporal para estabilidade, o período '+yes(years>=3,'é suficiente','é insuficiente')+'.'
  },
  3:{
   5:'Após o último censo, propôs-se que '+state+' elegesse '+years+(years===1?' senador':' senadores')+' no total. Essa bancada '+yes(years===3,'coincide com a regra constitucional','contraria a composição do Senado')+'.',
   13:'Na Câmara com 513 membros, '+(votes-137)+' deputados requereram CPI por prazo certo sobre fato determinado. O apoio '+yes(votes-137>=171,'alcança o mínimo','não atinge o mínimo')+'.',
   16:r()<.5?'Em um dos turnos, uma PEC obteve '+votes+' votos favoráveis de 513 deputados. O quórum de aprovação nessa votação '+yes(votes>=308,'foi atingido','não foi atingido')+'.':'Na votação de uma PEC, '+senators+' dos 81 senadores foram favoráveis. Nesse turno, o resultado '+yes(senators>=49,'alcança três quintos','fica aquém de três quintos')+'.',
   20:'Na Câmara de 513 membros, 400 compareceram e '+(votes-50)+' aprovaram projeto de lei complementar. A votação '+yes(votes-50>=257,'satisfaz o quórum','não alcança o quórum')+'.'
  },
  4:{
   2:'Um decreto de estado de defesa abrange indiscriminadamente todo o Brasil, embora a crise esteja restrita a '+city+'. A delimitação [contraria|respeita] o requisito territorial.',
   3:'Fixou-se em '+(days+15)+' dias a duração inicial do estado de defesa. Esse prazo '+yes(days<=15,'respeita','excede')+' o máximo constitucional.',
   5:'Durante o estado de defesa, a prisão de '+person+' durou '+days+' dias, sem autorização judicial para superar dez dias. Essa duração [é irregular|é admitida até o término do decreto].',
   22:'O planejamento de segurança de '+city+' exige policiamento ostensivo e preservação da ordem pública. A missão constitucional indicada é [da Polícia Militar|da Polícia Civil].',
   24:'Na cadeia de subordinação da Polícia Militar de '+state+', a autoridade indicada no art. 144, § 6º, é [o governador|o comandante do Exército].'
  },
  10:{
   12:person+' recebe R$ '+rate+' pela hora normal. Pelo mínimo constitucional, cada hora extra vale [R$ '+rate*1.5+'|R$ '+rate*2+'].',
   13:'Com salário mensal fixo de R$ '+salary+', '+person+' gozará trinta dias de férias. Incluído o terço mínimo, a remuneração das férias é de [R$ '+salary*4/3+'|R$ '+salary*1.5+'].',
   18:'Aos '+age+' anos, '+person+' recebeu proposta de aprendizagem diurna em atividade segura. O requisito constitucional de idade [está atendido|exige dezoito anos completos].',
   19:'Um estabelecimento em '+city+' ofereceu turno noturno a '+person+', de '+age+' anos. Pela idade, a contratação nesse turno [é proibida|é autorizada mediante anuência dos pais].',
   30:'Uma empresa com '+count+' empregados discute a eleição de representante prevista no art. 11. A empresa '+yes(count>200,'ultrapassa','não ultrapassa')+' o limite de duzentos empregados.',
   48:person+' terá '+(years+32)+' anos completos na posse pretendida no Senado. Apenas quanto à idade, '+yes(years>=3,'preenche','não preenche')+' o requisito de elegibilidade.',
   53:'Com '+(years+4)+' anos de serviço, militar alistável pretende disputar eleição em '+city+'. Nesse caso, [deverá afastar-se da atividade|será agregado sem se afastar pela regra dos mais antigos].',
   59:'A alteração do processo eleitoral entrou em vigor '+(days-4)+' meses antes do pleito. Pela anualidade, '+yes(days-4>12,'o prazo não impede sua aplicação','a mudança não se aplica à eleição')+'.'
  }
 };
 return cases[t]?.[i];
}

// One stable slot per exercise. The old generator remains the reference for
// checking whether a saved exercise was edited before offering a new wording.
const practiceNames='Ana|Bruno|Camila|Diego|Elisa|Felipe|Gabriela|Hugo|Isabela|João|Karina|Lucas|Mariana|Natan|Olívia|Paulo|Rafaela|Sérgio|Talita|Vinícius|Yasmin|Adriana|Bento|Cecília|Davi|Estela|Flávio|Gisele|Heitor|Iara|Júlio|Larissa|Miguel|Nara|Otávio|Priscila|Raul|Sofia|Tiago|Valéria|André|Bianca|Carlos|Diana|Elias|Fernanda|Gustavo|Helena|Igor|Janaína|Leandro|Milena|Nicolas|Patrícia|Renato|Samuel|Tereza|Vítor|Aline|Caio|Denise|Eduardo|Fábio|Lúcia|Márcio|Nicole|Pedro|Rebeca|Saulo|Vitória|Arthur|Beatriz|Cristina|Daniel|Ester|Flávia|Guilherme|Henrique|Inácio|Jéssica|Letícia|Marcelo|Natália|Rita|Solange|Tomás|Vanessa|Alice|Cláudio|Débora|Emília|Fátima|José|Lara|Mateus|Nelson|Paula|Roberta|Silvio|Viviane'.split('|');
const practicePick=(arr,r)=>arr[Math.floor(r()*arr.length)];
const positionsFor=(key,len)=>cfShuffle(Array.from({length:len},(_,i)=>i%5),learningSeed('pos146/'+key));
const oldWordings=new WeakMap();
function rememberWording(old,q){oldWordings.set(q,old);return q}
function exerciseForOwner(owned,item){
 if(!owned)return item;
 const base=oldWordings.get(item);
 if(!base||owned.sourceKind!=='catalog'||owned.id!==base.id||owned.catalogId!==base.catalogId||owned.documentId||owned.image||owned.keyIssue||owned.qualityReport)return owned;
 if(['statement','answer','explanation','type','sourceRef','topic','subject','difficulty','subtopic'].some(k=>(owned[k]||'')!==(base[k]||'')))return owned;
 if(JSON.stringify(owned.alternatives)!==JSON.stringify(base.alternatives))return owned;
 const updated={...owned};
 for(const k of ['statement','alternatives','answer','explanation','sourceRef','practiceFactIds','cfMode'])if(k in item)updated[k]=item[k];
 return rememberWording(base,updated);
}
// Draw the option set first. With the same five options any one may be
// right. This avoids central/majority and single-bit-neighbour shortcuts.
function practiceMasks(count,r){
 const masks=Array.from({length:2**count},(_,i)=>i);
 for(let i=0;i<20;i++){
  const set=cfShuffle(masks,r).slice(0,5);
  if(Array.from({length:count},(_,j)=>set.some(m=>m&(1<<j))&&set.some(m=>!(m&(1<<j)))).every(Boolean))return set;
 }
 return masks.slice(0,5);
}
const opinions=[
 ['considerou correta','considerou equivocada'],['aceitou','rejeitou'],['defendeu','contestou'],['endossou','refutou'],['validou','impugnou'],['concordou com','discordou de'],['julgou procedente','julgou improcedente'],['confirmou','negou'],['classificou como verdadeira','classificou como falsa'],['apontou como válida','apontou como inválida']
];
const labels146=['I','II','III','IV','V'];
function varyRule(s,r){
 // Only equivalent expressions. Never substitute inside a cited example.
 if(/[“"«]/.test(s))return s;
 const changes=[[/\bdeve ser\b/,'tem de ser'],[/\bapenas\b/,'somente'],[/\bé vedad([oa])\b/,'é proibid$1'],[/\bcompete ao\b/,'cabe ao'],[/\bpor meio de\b/,'mediante'],[/\bdurante o\b/,'no decorrer do'],[/\bsem consentimento\b/,'sem anuência'],[/\bpor si só\b/,'isoladamente'],[/\bexclusivamente\b/,'unicamente'],[/\bna data da\b/,'no dia da']];
 for(const [pattern,v] of changes)if(pattern.test(s)&&r()<.6)return s.replace(pattern,v);
 return s;
}
function judgment(row,valid,level,name,r,idx){
 // A false assertion can be correctly rejected. Sample stance independently
 // of the answer, and explain both the proposition and the speaker's judgment.
 const reject=r()<[.22,.38,.49][level],truth=valid!==reject;
 const line=truth?row.yes:row.no;
 const pair=practicePick(opinions,r);
 const noun=practicePick(['afirmação','interpretação','proposição','conclusão','assertiva'],r);
 const quote='“'+(row.association?line:varyRule(line,r))+'”';

 const act=pair[reject?1:0];
 const action=act.endsWith(' de')?act.slice(0,-3)+' da':act+' a';
 const head=practicePick(['Ao revisar o material','No debate','Ao conferir o parecer','Na discussão','Durante a correção','Em sua análise','Na revisão','Ao examinar o item'],r);
 const text=(row.context?row.context+' ':'')+practicePick([
  name+' '+action+' seguinte '+noun+': '+quote,
  head+', '+name+' '+action+' '+noun+': '+quote,
  'Diante da '+noun+' '+quote+', '+name+' '+(reject?'manifestou discordância':'manifestou concordância')+'.',
  'Para '+name+', a '+noun+' '+quote+' está '+(reject?'incorreta':'correta')+'.',
  'A '+noun+' '+quote+' foi '+(reject?'rejeitada':'aceita')+' por '+name+'.',
  name+' avaliou como '+(reject?'falsa':'verdadeira')+' a '+noun+' '+quote+'.',
  head+', '+name+' '+(reject?'pediu a correção da':'defendeu a validade da')+' '+noun+' '+quote+'.'
 ],r);
 const why=labels146[idx]+' · '+name+' '+(valid?'acertou':'errou')+' ao avaliar o item. '+(truth?'A afirmação é verdadeira. ':'A afirmação é falsa. ')+(row.ref?row.ref+' · ':'')+row.yes+' '+row.why;
 return {text,why,truth,reject};
}
function practiceExercise(base,rows,level,slot,r,theme,index,trace){
 const count=rows.length,labels=labels146.slice(0,count);
 const direct=count===5&&index%4===0,sequence=!direct&&index%3!==0;
 const inverse=!sequence&&level>0&&r()<.48;
 const masks=practiceMasks(count,r);
 const mask=direct?(inverse?31^(1<<slot):1<<slot):masks[slot];
 const names=cfShuffle(practiceNames.slice(),r).slice(0,count);
 const items=rows.map((row,i)=>judgment(row,!!(mask&(1<<i)),level,names[i],r,i));
 const target=inverse?'incorretamente':'corretamente';
 const prompts=[
  'Em um grupo de estudos sobre '+theme+', cada participante avaliou uma afirmação.',
  'A turma recebeu um exercício sobre '+theme+'. As avaliações individuais estão transcritas abaixo.',
  'Durante uma revisão sobre '+theme+', os participantes tiveram de aceitar ou rejeitar proposições.',
  'Em uma atividade sobre '+theme+', cada participante apresentou seu parecer sobre uma das proposições.',
  'Considere as análises independentes a seguir, feitas em uma aula sobre '+theme+'.'
 ];
 const intro=practicePick(prompts,r);
 const instruction=sequence?practicePick([
  'Marque V se a pessoa avaliou corretamente a afirmação e F se errou. Assinale a sequência de cima para baixo.',
  'Julgue a avaliação de cada participante. Atribua V a quem acertou e F a quem errou. Qual é a sequência correta?',
  'Na ordem dos itens, indique os acertos (V) e os erros (F) dos participantes. Rejeitar uma afirmação falsa é um acerto.'
 ],r):'Assinale a alternativa que identifica '+(direct?'a única pessoa que avaliou':'todas as pessoas que avaliaram')+' '+target+' as afirmações.';
 const render=m=>{
  if(sequence)return labels.map((_,i)=>m&(1<<i)?'V':'F').join(' – ');
  const hits=names.filter((_,i)=>!!(m&(1<<i))!==inverse);
  return !hits.length?'Ninguém.':hits.length===count?'Todos os participantes.':hits.join(', ')+'.';
 };
 const statement=intro+'\n\n'+items.map((item,j)=>labels[j]+'. '+item.text).join('\n\n')+'\n\n'+instruction;
 const options=direct?names:masks.map(render);
 const explanation='Gabarito '+keys[slot]+' · '+options[slot]+'\n\n'+(inverse?'O comando solicita quem ERROU a avaliação.\n\n':'')+items.map(x=>x.why).join('\n\n');
 if(trace)trace({rows,items,sequence,inverse,direct,names,masks});
 return rememberWording(base,{...base,statement,alternatives:options.map((content,i)=>({label:keys[i],content})),answer:keys[slot],explanation,cfMode:sequence?'V ou F':inverse?'Incorretas':'Corretas'});
}

// Comparison questions ask for a repair, a choice of wording, or the
// correct sequence. A term can appear on either side of the comparison.
function contrastExercise(base,rows,level,slot,r,theme,index,trace){
 const labels=labels146.slice(0,rows.length),masks=practiceMasks(rows.length,r);
 const mask=masks[slot],repair=level>0&&index%2===1;
 const candidates=cfShuffle(practiceNames.slice(),r);
 const first=candidates[0],second=candidates[1];
 const title=practicePick([
  first+' e '+second+' prepararam duas versões de uma ficha sobre '+theme+'.',
  'Na revisão de um resumo sobre '+theme+', '+first+' comparou suas anotações com as de '+second+'.',
  'Para resolver uma divergência sobre '+theme+', a turma confrontou as respostas de '+first+' e '+second+'.'
 ],r);
 const names=[first,second];
 const body=rows.map((row,j)=>{
  const accepted=!!(mask&(1<<j))!==repair?0:1;
  const options=accepted?[row.no,row.yes]:[row.yes,row.no];
  if(row.gap&&row.pair&&row.gap.includes('_____')){
   const terms=accepted?row.pair:row.pair.slice().reverse();
   const line=row.association?row.gap:varyRule(row.gap,r);
   const a=first+' propôs “'+terms[0]+'”',b=second+' sugeriu “'+terms[1]+'”';
   return labels[j]+'. '+practicePick([
    line+'\n'+a+' e '+b+'.',
    'Para a lacuna em «'+line+'», '+b+' e '+a+'.',
    first+' optou por “'+terms[0]+'” e '+second+' por “'+terms[1]+'” para completar o trecho «'+line+'».',
    'No trecho «'+line+'», '+a+', enquanto '+b+'.'
   ],r);
  }
  return labels[j]+'. '+(row.context?row.context+'\n':'')+first+' — '+options[0]+'\n'+second+' — '+options[1];
 });
 const command=repair?'Em cada item, identifique quem apresentou a versão INCORRETA. Assinale a sequência dos autores que precisam corrigir suas respostas.':'Escolha, para cada item, a versão correta. De cima para baixo, qual é a sequência dos autores que acertaram?';
 const options=masks.map(m=>labels.map((_,i)=>names[m&(1<<i)?0:1]).join(' – '));
 const notes=rows.map((row,i)=>labels[i]+' · '+names[!!(mask&(1<<i))!==repair?0:1]+' acertou. '+(row.ref?row.ref+' · ':'')+row.yes+' '+row.why);
 if(trace)trace({rows,contrast:true,repair,masks,names});
 return rememberWording(base,{...base,statement:[title,...body,command].join('\n\n'),answer:keys[slot],alternatives:options.map((content,j)=>({label:keys[j],content})),explanation:'Gabarito '+keys[slot]+' · '+options[slot]+'\n\n'+(repair?'O comando pede os autores das versões erradas.\n\n':'')+notes.join('\n\n'),cfMode:'Contraste'});
}
function applyPractice(base,rows,l,pos,r,theme,i,trace){
 if(i%5===2&&rows.every(x=>x.pair&&x.ref))return completionExercise(base,rows,l,pos,r,theme,trace);
 if(i%5===0&&rows.length===5)return caseSelection(base,rows,l,pos,r,theme,i,trace);
 return i%5===1||i%5===3?contrastExercise(base,rows,l,pos,r,theme,i,trace):practiceExercise(base,rows,l,pos,r,theme,i,trace);
}
function variedCfTrack(t,l,trace){
 if(t===1||t>=5&&t<=8)return cfTrack(t,l);
 const plus=t===11,chapter=t>=9?1:t,slots=positionsFor('cf/'+t+'/'+l,100);
 const origin=plus?Array.from({length:100},(_,i)=>{
  const id=cfTrackId(11,l,i);
  return {id,catalogId:id,cfTitle:4,cfLevel:l,topic:CF_NAMES[3],subject:'Direito Constitucional',subtopic:POWER_STEPS[Math.floor(i/20)],sourceUrl:CF_URL,number:i+101,board:'Autoral · estilo Instituto AOCP',type:'MC',difficulty:EXAM_LEVELS[l],difficultySource:'Estimativa pedagógica',classificationLocks:['subject','topic','subtopic']};
 }):cfTrack(t,l);
 const rules=plus?[]:t===9?FIFTH_ONLY:CF_RULES[chapter].trim().split('\n');
 const cases=new Map(plus?[]:t===9?[...CF_CASES[1],...CF_FIFTH_CASES]:CF_CASES[chapter]);
 return origin.map((q,n)=>{
  const r=learningSeed('casos146/'+q.id),step=Math.floor(n/20),size=n%5===0?5:3+l;
  let rows;
  if(plus){
   const groups=[0,1,2,3].map(k=>cfShuffle(powerCases(k*20,l,r),r));
   const order=cfShuffle([0,1,2,3].filter(x=>x!==step),r);
   if(step<4)order.unshift(step,step);
   if(step===4&&size===5)order.push(order[0]);
   rows=order.slice(0,size).map(k=>groups[k].pop());
   cfShuffle(rows,r);
  }else{
   const rights=t===10;
   const pool=rights?Array.from({length:12},(_,i)=>step*12+i):Array.from({length:25},(_,i)=>i);
   // Prioritize core PMPE topics. Exclude isolated trivia from automatic drills.
   const omit={2:[1],4:[13,17],10:[43,44,45]}[t]||[];
   const eligible=pool.filter(i=>!omit.includes(i));
   const original=q.practiceFactIds.map(s=>Number(s.match(/\d+$/)[0])).filter(i=>eligible.includes(i));
   const ids=[...new Set([...cfShuffle(original,r),...cfShuffle(eligible,r)])].slice(0,size);
   rows=ids.map((i,j)=>{
    const custom=r()<[.33,.74,.95][l]?constitutionalCase(t,i,r):null;
    const item=custom?cfRule(rights?RIGHTS_RULES[i].split('|').slice(0,4).join('|'):rules[i],custom):rights?rightsEntry(i,l===2||r()<.45,l):cfRule(rules[i],l&&cases.has(i)&&r()<.82?cases.get(i):null);
    return {...item,fact:rights?'cf88-art6a16-f'+i:t===9&&i>=22?'cf88-art5-f'+i:'cf88-'+chapter+'-'+i};
   });
  }
  const theme=plus?'organização dos Poderes':t===9?'o art. 5º da Constituição':t===10?RIGHTS_STEPS[step].split(' · ')[0].toLowerCase():CF_NAMES[chapter].toLowerCase();
  const out=applyPractice(q,rows,l,slots[n],r,theme,n,trace);
  out.practiceFactIds=rows.map(x=>x.fact);out.sourceRef='CF/88 · '+rows.map(x=>x.ref).join(' • ');
  return out;
 });
}

// Each alternative is a decision in a separate situation. Reading the
// quoted premise alone does not reveal whether the decision is justified.
function caseSelection(base,rows,l,pos,r,theme,i,trace){
 const names=cfShuffle(practiceNames.slice(),r),inverse=l>0&&r()<.5;
 const items=rows.map((row,j)=>judgment(row,(j===pos)!==inverse,l,names[j],r,j));
 const command=inverse?'INCORRETA':'CORRETA';
 const lead=practicePick([
  names[5]+' recebeu cinco análises sobre '+theme+' para revisar.',
  'Ao preparar uma aula sobre '+theme+', '+names[6]+' pediu que a equipe conferisse cinco conclusões.',
  'Em uma avaliação sobre '+theme+', '+names[7]+' reuniu as respostas de cinco participantes.'
 ],r);
 const statement=lead+"\n\n"+items.map((x,j)=>labels146[j]+". "+x.text).join("\n\n")+"\n\nIdentifique a única avaliação "+command+".";
 const alternatives=items.map((x,j)=>({label:keys[j],content:names[j]+"."}));
 const explanation='Gabarito '+keys[pos]+' · A questão pede a avaliação '+command+'.\n\n'+items.map((x,j)=>keys[j]+' · '+x.why.split(' · ').slice(1).join(' · ')).join('\n\n');
 if(trace)trace({items,rows,inverse,selection:true});
 return rememberWording(base,{...base,statement,alternatives,answer:keys[pos],explanation,cfMode:'Pareceres'});
}

function legalPracticeRow(data,l,r){
 const [ref,why,yes,no,context]=data;
 return {ref,why:why+'.',yes,no,context:l&&r()<.35*l?context:''};
}
function variedSeries(topic,l,trace){
 const source=seriesBuild(topic,l),pack=PMPE_LEGAL_RULES.find(p=>p[2]===topic);
 const data=pack?catalogRows(pack[4]):SERIES_PAIRS.get(topic);
 const slots=positionsFor(topic+'/'+l,source.length);
 return source.map((q,n)=>{
  const r=learningSeed('serie146/'+q.id);
  if(topic==='rl03'||topic==='rl04')return contextualMath(q,topic,l,n,slots[n],r);
  const picked=q.practiceFactIds.map(id=>data[+id.split('-').at(-1)]);
  const rows=picked.map((row,j)=>{
   if(pack)return legalPracticeRow(row,l,r);
   const other=practicePick(picked.filter(x=>x[0]!==row[0]&&x[1]!==row[1]),r);
   const [term,desc]=row,reverse=r()<.5;
   const gap=reverse?'Para «'+term+'», a descrição correspondente é _____.':'O conceito relacionado a «'+desc+'» é _____.';
   const pair=reverse?[other[1],desc]:[other[0],term];
   return {association:true,gap,pair,yes:term+' — '+desc,no:reverse?term+' — '+other[1]:other[0]+' — '+desc,why:''};
  });
  return applyPractice(q,rows,l,slots[n],r,q.topic,n,trace);
 });
}
function contextualMath(q,topic,l,n,pos,r){
 const pairs=['corrida/natação','redes/planilhas','legislação/informática','história/geografia','defesa civil/resgate','português/lógica','rádio/cartografia','ética/cidadania','saúde/prevenção','estatística/álgebra'];
 const [a,b]=pairs[n%10].split('/'),name=practicePick(practiceNames,r);
 const place=['em Olinda','no Recife','em Caruaru','em Paulista','em Gravatá','em Petrolina','em Garanhuns','em Igarassu','em Limoeiro','em Goiana'][Math.floor(n/10)];
 const x=12+n%11,y=15+Math.floor(r()*16),z=2+Math.floor(r()*8),w=3+n%6;
 let text,why,result,den=1;
 const two=v=>v*(v-1)/2;
 if(topic==='rl03'){
  const union=x+y-z,total=union+w;
  text=name+' conferiu as inscrições '+place+'. Há '+x+' inscritos em '+a+' e '+y+' em '+b+'. ';
  if(!l){
   text+=z+' estão nas duas listas. ';
   if(n%2){text+='Quantos estão só na lista de '+a+'?';result=x-z;why='Subtraia os '+z+' nomes comuns dos '+x+' da primeira lista.'}
   else{text+='Quantas pessoas distintas se inscreveram?';result=union;why='Some as listas e desconte uma cópia de cada nome comum. '+x+' + '+y+' − '+z+'.'}
  }else if(l===1){
   text+='Dos '+total+' participantes, '+w+' ficaram fora de ambas as listas. ';
   if(n%2){text+='Quantos se inscreveram nos dois cursos?';result=z}
   else{text+='Quantos escolheram somente '+b+'?';result=y-z}
   why='A união contém '+union+' pessoas. Os '+(x+y)+' registros excedem a união em '+z+', o número de inscritos nas duas atividades.'+(n%2?'':' Subtraia a interseção da segunda lista.');
  }else{
   text+='No grupo de '+total+' pessoas, '+(x+y-2*z)+' escolheram exatamente um curso. ';
   why='Cada inscrição dupla acrescenta dois registros à soma das listas. Logo, ('+(x+y)+' − '+(x+y-2*z)+') ÷ 2 = '+z+' pessoas fizeram os dois cursos. A união tem '+union+' pessoas.';
   if(n%2){text+='Quantas ficaram sem curso?';result=w;why+=' Retire a união do total.'}
   else{text+='Sorteando uma pessoa uniformemente entre as inscritas, qual a probabilidade de ela estar nas duas listas?';result=z;den=union;why+=' Divida a interseção pela união.'}
  }
 }else{
  text=name+' coordena duas equipes '+place+', uma com '+x+' monitores de '+a+' e outra com '+y+' de '+b+'. Ninguém integra ambas. ';
  if(!l){
   if(n%2){text+='Quantas duplas diferentes podem ser formadas apenas na primeira equipe?';result=two(x);why='Há '+x+' escolhas iniciais e '+(x-1)+' para o outro integrante. Divida por dois para eliminar a ordem.'}
   else{text+='Quantas duplas diferentes podem reunir um integrante de cada equipe?';result=x*y;why='Cada um dos '+x+' monitores admite '+y+' parceiros.'}
  }else if(l===1){
   text+='Uma comissão precisa de dois integrantes da primeira equipe e um da segunda. ';
   result=two(x)*y;why='As duplas do primeiro grupo somam '+two(x)+'. Multiplique por '+y+' possibilidades no outro grupo.';
   if(n%2){text+='Um dos dois primeiros será chefe. Quantas formações, incluindo essa função, são possíveis?';result*=2;why+=' Há duas escolhas de chefe.'}
   else text+='Quantas comissões distintas há, sem distinção de funções?';
  }else{
   text+='Uma dupla foi sorteada uniformemente entre todas as duplas possíveis. Sabe-se que ao menos uma pessoa é da primeira equipe. ';
   den=two(x+y)-two(y);
   result=n%2?two(x):x*y;
   text+=n%2?'Qual a probabilidade de ambas serem da primeira equipe?':'Qual a probabilidade de serem de equipes diferentes?';
   why='Descarte as '+two(y)+' duplas exclusivas do segundo grupo. Das '+den+' restantes, '+two(x)+' são do primeiro grupo e '+x*y+' são mistas.';
  }
 }
 const fmt=v=>den===1?String(v):v+'/'+den;
 const wrong=cfShuffle([...new Set([result-1,result+1,result-2,result+2,result+3,result-3,result+z,result-z,den-result,x,y,x*y,two(x)])].filter(v=>v>0&&v!==result&&(den===1||v<den)),r).slice(0,4);
 wrong.splice(pos,0,result);
 return rememberWording(q,{...q,statement:text,alternatives:wrong.map((v,i)=>({label:keys[i],content:fmt(v)})),answer:keys[pos],explanation:'Gabarito '+keys[pos]+' · '+fmt(result)+'\n\n'+why});
}

// The choices are complete proposals, not anonymous letters referring to
// previous alternatives. Each column can contain either member of a pair.
function completionExercise(base,rows,level,slot,r,theme,trace){
 const masks=practiceMasks(rows.length,r),mask=masks[slot];
 const person=practicePick(practiceNames,r);
 const lead=practicePick([
  person+' deve completar um resumo sobre '+theme+'.',
  'Examine os trechos que '+person+' reuniu sobre '+theme+'.',
  'Na conferência de um material sobre '+theme+', '+person+' identificou lacunas em passagens independentes.'
 ],r);
 const body=rows.map((row,i)=>labels146[i]+'. '+varyRule(row.gap,r));
 const options=masks.map(m=>rows.map((row,i)=>row.pair[(m^mask)&(1<<i)?0:1]).join(' / '));
 const statement=[lead,...body,'Assinale a alternativa que preenche corretamente as lacunas, na ordem apresentada.'].join('\n\n');
 const notes=rows.map((row,i)=>labels146[i]+' · '+row.ref+' · '+row.yes+' '+row.why);
 if(trace)trace({completion:true,rows,masks});
 return rememberWording(base,{...base,statement,alternatives:options.map((content,i)=>({label:keys[i],content})),answer:keys[slot],explanation:'Gabarito '+keys[slot]+' · '+options[slot]+'\n\n'+notes.join('\n\n'),cfMode:'Lacunas'});
}

// New exam/catalog selections share references in four arrays. Change
// only in-memory templates. Saved mock exams retain their printed keys.
const previousCatalog=new WeakMap();
function prepareClassified(){
 const dc=levelRows(LEVEL_DC),laws=new Map(PMPE_LEGAL_RULES.map(([code,title,,,raw])=>[code,{title,data:catalogRows(raw)}]));
 const slots=new Map();
 for(const q of PMPE_CLASSIFIED_CATALOG){
  if(!q.legalPack&&!q.topicId.startsWith('dc'))continue;
  const pack=laws.get(q.legalPack),data=pack?pack.data:dc;
  const [variant,num]=q.id.split('-').slice(-2).map(Number),index=num-1;
  const l=EXAM_LEVELS.indexOf(q.difficulty),n=pack?index*4+variant:index;
  const key=(q.legalPack||'dc')+'/'+l;
  if(!slots.has(key))slots.set(key,positionsFor('catalog/'+key,pack?100:30));
  const r=learningSeed('catalog/'+q.id);
  const candidates=cfShuffle(data.map((_,i)=>i).filter(i=>i!==index),r);
  const own=i=>pack?legalTopic(q.legalPack,q.topicId,data[i][0])===q.topicId:data[i][0]===q.topicId;
  const indices=cfShuffle([index,...candidates.filter(own),...candidates.filter(i=>!own(i))].slice(0,3+l),r);
  const rows=indices.map(i=>pack?legalPracticeRow(data[i],l,r):{yes:data[i][2],no:data[i][3],why:data[i][1]+'.'});
  const base={...q},theme=pack?pack.title:'Direito Constitucional';
  const revised=applyPractice(base,rows,l,slots.get(key)[n],r,theme,n);
  revised.practiceFactIds=indices.map(i=>pack?'law-'+q.legalPack+'-'+String(i+1).padStart(2,'0'):'dc-f'+i);
  if(pack)revised.sourceRef=pack.title+' • '+[...new Set(rows.map(row=>row.ref))].join(' • ');
  if(q.legalPack==='drogas')revised.explanation+='\n\nAcompanhe também a jurisprudência do STF, especialmente o Tema 506 quanto à cannabis. Este treino aborda o texto legal.';
  previousCatalog.set(q,base);
  Object.assign(q,revised);
 }
}
prepareClassified();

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
