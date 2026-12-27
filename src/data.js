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
