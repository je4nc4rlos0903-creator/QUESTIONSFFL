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
const qBy=id=>S.questions.find(q=>q.id===id); const nbBy=id=>S.notebooks.find(n=>n.id===id); const docBy=id=>S.documents.find(d=>d.id===id);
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
function filterQuestions(f={},list=S.questions){
const latest=new Map();if(f.status&&f.status!=='all'&&f.status!=='doubt')for(const a of S.attempts)latest.set(a.qid,a);
const filteredStatus=qid=>{const a=latest.get(qid);return !a?'new':a.correct===true?'correct':a.correct===false?'wrong':'ungraded'};
return list.filter(q=>{for(let k of ['subject','topic','subtopic','board','year','difficulty','documentId'])if(f[k]){if(f[k]==='__missing__'){if(String(q[k]??'').trim())return false;}else if(String(q[k]??'')!==String(f[k]))return false;}
if(f.status&&f.status!=='all'){if(f.status==='doubt'){if(!mark(q.id).doubt)return false}else if(filteredStatus(q.id)!==f.status)return false;}
if(f.search&&!normalize([q.statement,q.number,q.board,q.subject,q.topic,q.subtopic,...q.alternatives.map(a=>a.content)].join(' ')).includes(normalize(f.search)))return false;return true})}
function schedule(qid,reset=false){let old=S.reviews[qid],index=reset||!old?0:Math.min((old.index||0)+1,S.profile.intervals.length-1),days=S.profile.intervals[index];let d=new Date();d.setDate(d.getDate()+days);S.reviews[qid]={qid,due:day(d),index,days,updated:now()};return S.reviews[qid]}
function makeNotebook(name,qids,extra={}){const n={id:id(),name,qids:[...new Set(qids)],createdAt:now(),type:'manual',...extra};S.notebooks.push(n);return n}
function notebookIds(n){if(n.type==='filter')return filterQuestions(n.filters).map(q=>q.id);const available=new Set(S.questions.map(q=>q.id));return n.qids.filter(x=>available.has(x))}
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
async function exportBackup(){try{await persist;let snapshot=structuredClone(S),pdfs={},missing=[];for(let d of snapshot.documents){try{let b=await getPdf(d.id);if(b)pdfs[d.id]=await blobToBase64(b);else missing.push(d.name)}catch{missing.push(d.name)}}if(missing.length&&!confirm(missing.length+' PDF(s) originais não estão disponíveis. Exportar o restante dos dados e questões mesmo assim?'))return;fileDownload(new Blob([JSON.stringify({format:'studyquest-backup',version:1,state:snapshot,pdfs,missingPdfs:missing})],{type:'application/json'}),'StudyQuest-backup-'+day()+'.json');toast('Backup exportado. Guarde este arquivo em local seguro.')}catch(e){toast('Falha ao exportar: '+e.message)}}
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
 {name:'Informática',head:/^(?:informatica|nocoes de informatica|tecnologia da informacao|conhecimentos de informatica)\b/,signals:[/\b(?:windows|linux|word|excel|powerpoint|libreoffice|planilha eletronica|hardware|software|malware|phishing|ransomware|firewall|antivirus|backup|navegador|protocolo tcp|dns|ip(?:v[46])?|sistema operacional|arquivo digital|computacao em nuvem|tecla de atalho|http|https|internet|intranet|criptografia)\b/,/\b(?:celula|formula|funcao|atalho|arquivo|pasta|rede)\b.{0,65}\b(?:excel|windows|navegador|computador|planilha|software)\b/]},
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
 if(/^(?:matematica\s*(?:e|\/)\s*raciocinio logico|raciocinio logico\s*(?:e|\/)\s*matematica)\b/.test(t))return {allowed:['Matemática','Raciocínio Lógico'],label:s};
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
function fileSection(filename){
 let t=cleanClass(String(filename||'').replace(/\.pdf$/i,'').replace(/[.-]/g,' '));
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
 const stem=cleanClass(q.statement),explain=cleanClass(q.explanation),other=cleanClass((q.alternatives||[]).map(a=>a.content).join(' '));
 return SUBJECTS.filter(x=>!allowed||allowed.includes(x.name)).map(x=>{
   let strong=x.signals.filter(re=>re.test(stem)).length,secondary=x.signals.filter(re=>re.test(other)).length,comments=x.signals.filter(re=>re.test(explain)).length;
   return {name:x.name,score:strong*5+secondary*2+comments*2,strong};
 }).sort((a,b)=>b.score-a.score||b.strong-a.strong);
}
function topicGuess(subject,q,context){
 let stem=cleanClass(q.statement),alt=cleanClass((q.alternatives||[]).map(a=>a.content).join(' ')),exp=cleanClass(q.explanation);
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
 if(existing&&ctx?.subject&&subject!==ctx.subject)ctx=null;
 if(!subject){
   if(section?.subject){subject=section.subject;sources.subject='Cabeçalho do PDF';confidence='heading';}
   else if(fileHint?.subject&&!section?.allowed){subject=fileHint.subject;sources.subject='Nome do PDF';confidence='review';}
   else {let ranked=rankSubjects(q,section?.allowed),a=ranked[0],b=ranked[1];
    if(a&&(a.score>=5&&a.strong>=1||a.score>=6)&&a.score-(b?.score||0)>=2){subject=a.name;sources.subject='Conteúdo da questão';confidence='review';}
   }
   if(subject)out.subject=subject;
 }
 if(subject){
   if(ctx?.subject&&ctx.subject!==subject)ctx=null;
   let guess=topicGuess(subject,q,ctx);
   if(!String(q.topic||'').trim()&&guess.topic){out.topic=guess.topic;sources.topic=guess.source;}
   let effectiveTopic=String(q.topic||out.topic||'').trim();
   let compatible=!effectiveTopic||cleanClass(effectiveTopic)===cleanClass(guess.topic)||subject==='Direito Constitucional'&&(isArticle5(effectiveTopic)||/direitos (?:e garantias )?fundamentais/.test(cleanClass(effectiveTopic)))&&guess.topic==='Direitos e garantias fundamentais';
   if(!String(q.subtopic||'').trim()&&guess.subtopic&&compatible){out.subtopic=guess.subtopic;sources.subtopic=guess.source;}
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
 for(let k of CLASS_FIELDS){if(!String(q[k]||'').trim()&&String(patch[k]||'').trim()){q[k]=patch[k];changed=true}}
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

let pdfLibPromise, workerUrl, draft=null, selectedPdfFile=null, selectedKeyFile=null;
async function pdfLib(){if(!pdfLibPromise){pdfLibPromise=(async()=>{const moduleUrl=URL.createObjectURL(new Blob([b64toBytes(PDF_MODULE)],{type:'text/javascript'}));workerUrl=URL.createObjectURL(new Blob([b64toBytes(PDF_WORKER)],{type:'text/javascript'}));const lib=await import(moduleUrl);lib.GlobalWorkerOptions.workerSrc=workerUrl;return lib})();}return pdfLibPromise}
async function loadPDF(blob){const lib=await pdfLib();return lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),useSystemFonts:true,useWasm:false,isEvalSupported:false,enableXfa:false,useWorkerFetch:false}).promise}
function rowLines(items){let rows=[];const ts=items.filter(o=>o.str?.trim()&&!(/^licenciado para\b/i.test(o.str.trim())|| (Math.abs(o.transform[1])>Math.abs(o.transform[0])*.25&&/protegido por|licenciado para/i.test(o.str)))).map(o=>({text:o.str,x:o.transform[4],y:o.transform[5],w:o.width||0,h:Math.abs(o.transform[3])||10})).sort((a,b)=>b.y-a.y||a.x-b.x);
for(const t of ts){let row=rows.at(-1);if(!row||Math.abs(row.y-t.y)>Math.max(2,Math.min(4,t.h*.25))){row={y:t.y,items:[],h:t.h};rows.push(row)}row.items.push(t)}
return rows}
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
function joinItems(items){let out='',right=-Infinity;for(let item of [...items].sort((a,b)=>a.x-b.x)){if(out&&item.x-right>Math.max(1,item.h*.11)&&!out.endsWith(' ')&&!item.text.startsWith(' '))out+=' ';out+=item.text;right=Math.max(right,item.x+item.w)}return out.replace(/\s+/g,' ').trim()}
function pageLines(items,width,page,height=842){const rows=rowLines(items.filter(o=>!(o.str&&/^\d{1,4}$/.test(o.str.trim())&&Math.abs(Number(o.str.trim())-page)<=5&&o.transform[5]<height*.15&&(o.transform[4]<width*.085||o.transform[4]>width*.90))));let anchors=[];for(let r of rows){let seq=[...r.items].sort((a,b)=>a.x-b.x);for(let i=0;i<seq.length;i++){if(recognizeStart(seq[i].text.trim())||(/^quest[ãa]o$/i.test(seq[i].text.trim())&&seq[i+1]&&bareNum.test(seq[i+1].text)))anchors.push(seq[i].x)}}
let left=anchors.filter(x=>x<width*.35),right=anchors.filter(x=>x>width*.47&&x<width*.8),split=left.length>=1&&right.length>=1;
 // Text-heavy continuation pages can have no numbered anchors on one side.
 // Detect two aligned text columns, unless many text runs cross the gutter.
 if(!split&&rows.length>=12){
  let mid=width*.5,lc=0,rc=0,cross=0;
  for(let r of rows){let a=r.items.filter(t=>t.text.trim().length>=4);if(a.some(t=>t.x<width*.35))lc++;if(a.some(t=>t.x>=mid&&t.x<width*.65))rc++;if(a.some(t=>t.x<mid-12&&t.x+t.w>mid+12))cross++}
  split=lc>=6&&rc>=6&&cross<=Math.max(2,rows.length*.075);
 }
let groups=split?[rows.map(r=>({...r,items:r.items.filter(t=>t.x<width*.5)})),rows.map(r=>({...r,items:r.items.filter(t=>t.x>=width*.5)}))]:[rows];
let result=[];for(let group of groups){for(let r of group){if(!r.items.length)continue;let text=joinItems(r.items);if(text){
 let x=Math.min(...r.items.map(t=>t.x)),prev=result.at(-1);
 // A superscript/shifted marker near a footer can be emitted on its own
 // baseline while its text is 3–5 points higher. Restore reading order.
 if(prev&&prev.page===page&&prev.y>r.y&&prev.y-r.y<=5.7&&prev.x>x+5&&/^(?:\d{1,4}[.)]|[A-E][.)])$/i.test(text)){
   prev.text=text+' '+prev.text;prev.x=x;
 }else result.push({text,page,y:r.y,x,width,height,split})
}}}
return result}
async function extractPDF(pdf,progress=()=>{}){let lines=[],pages=[],withText=0;for(let p=1;p<=pdf.numPages;p++){let page=await pdf.getPage(p),view=page.getViewport({scale:1}),content=await page.getTextContent();let l=pageLines(content.items,view.width,p,view.height);pages.push(l);lines.push(...l);if(l.some(x=>x.text.length>5))withText++;progress(p,pdf.numPages);page.cleanup()}return {lines,pages,withText}}
const keyHeader=/^(?:gabarito(?:\s+(?:(?:oficial|preliminar|definitivo|comentado|final|provis[óo]rio)(?:\s+(?:oficial|preliminar|definitivo|comentado|final))?|de\s+respostas|(?:e|com)\s+fundamentos?(?:\s+constitucional)?))?|respostas(?:\s+(?:corretas|oficiais))?)\s*[:\-–]?\s*$/i;
const keyHeaderLoose=/^\s*(?:gabarito|respostas corretas)(?:\s|[:\-–]|$)/i;
const answerSheet=/^(?:folha|cart[ãa]o|grade)\s+(?:de\s+)?respostas\s*$/i;
const sectionTitle=/^quest[õo]es\s+(?:adaptadas|in[ée]ditas|autorais|objetivas|comentadas)\s*$/i;
const navFooter=/^in[íi]cio\s+quest[õo]es\s+(?:folha|cart[ãa]o)\s+de\s+respostas\s+gabarito(?:\s+\d+)?$/i;
function edgeSignature(l){
 if(!Number.isFinite(l.y)||!Number.isFinite(l.height)||!(l.y<l.height*.095||l.y>l.height*.91)||recognizeStart(l.text)||altStart.test(l.text)||keyHeader.test(l.text)||answerSheet.test(l.text))return '';
 return normalize(l.text).replace(/\d+/g,'#').replace(/\s+/g,' ').trim();
}
function cleanPdfLines(lines){
 const edges=new Map();
 for(const l of lines){let sig=edgeSignature(l);if(sig){if(!edges.has(sig))edges.set(sig,new Set());edges.get(sig).add(l.page)}}
 return lines.filter(l=>{let s=l.text.trim();if(!s||navFooter.test(s)||sectionTitle.test(s)||/^(p[áa]gina|folha)\s*\d+(?:\s*de\s*\d+)?$/i.test(s)||/^\d+\s*\/\s*\d+$/.test(s))return false;let sig=edgeSignature(l);return !sig||(edges.get(sig)?.size||0)<2});
}
function keyFromText(text){let out={};let lines=String(text||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
for(let i=0;i<lines.length;i++){let line=lines[i].replace(keyHeaderLoose,'').trim();let m;let re=/(?:^|[\s,;|])(?:quest(?:[ãa]o)?\s*)?(\d{1,4})\s*(?:[.\-–—:=)]\s*)?(ANULAD[AO]|ANUL\.?|NUL[AO]|CERTO|ERRADO|[ABCDEX])(?=$|[\s,;|.)])/gi;while((m=re.exec(line))!==null){let v=m[2].trim().toUpperCase();if(v)out[Number(m[1])]=/^(?:ANUL|NUL)/.test(v)?'X':v}
let cols=line.split(/[\s|;,]+/).filter(Boolean),next=lines[i+1]?.split(/[\s|;,]+/).filter(Boolean);if(cols.length===1&&/^\d{1,4}$/.test(cols[0])&&next?.length===1&&/^(?:[ABCDEX]|CERTO|ERRADO|ANULAD[AO])$/i.test(next[0])){out[Number(cols[0])]=/^anul/i.test(next[0])?'X':next[0].toUpperCase();i++;continue}if(cols.length>1&&cols.every(x=>/^\d{1,4}$/.test(x))&&next?.length===cols.length&&next.every(x=>/^(?:[ABCDEX]|CERTO|ERRADO|ANULAD[AO])$/i.test(x))){cols.forEach((n,j)=>out[Number(n)]=/^anul/i.test(next[j])?'X':next[j].toUpperCase());i++}}
return out}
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
function useKey(q,v){if(!v)return null;v=String(v).toUpperCase().trim();if(v==='X'||/^(?:ANUL|NUL)/.test(v))return 'X';if(q.type==='TF'){if(v==='CERTO'||v==='C')return 'A';if(v==='ERRADO'||v==='E')return 'B';if(v==='A'||v==='B')return v;return null}return keys.includes(v)&&q.alternatives.some(a=>a.label===v&&a.content.trim())?v:null}
function parseQuestionsStandard(lines,metadata={},filename=''){
 let questions=[],current=null,active=null,keyLines=[],inKey=false,bodyLines=[];
 const sectioned=annotateSections(lines);
 const docInfo=inferDocumentInfo(lines,filename);
 const fileHint=fileSection(filename);
 let clean=cleanPdfLines(sectioned);
 // A blank answer sheet is not a list of questions or a gabarito.
 const blankPages=new Set(clean.filter(l=>answerSheet.test(l.text)).map(l=>l.page));
 const maxPage=clean.reduce((m,l)=>Math.max(m,l.page),1);
 for(let line of clean){
   if(keyHeader.test(line.text)||(/^gabarito\s*[:\-]/i.test(line.text)&&line.page>=maxPage-1)){inKey=true;keyLines.push(line.text);continue}
   if(inKey){keyLines.push(line.text);continue}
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
 let key=keyFromText(keyLines.join('\n')),references=keyReferences(keyLines);
 for(let q of questions){q.answer=useKey(q,key[q.number]);if(references[q.number]&&q.answer&&!q.explanation)q.explanation='Fundamento indicado no gabarito do PDF: '+references[q.number];assignClassification(q,q.sourceSection,docInfo,fileHint);}
 return {questions,key,bodyLines,docInfo,fileHint}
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
 const key={},comments={},questions=[],keyLines=[];
 let firstTable=-1,section=null,passage=null,shared=null,current=null,active=null,last=0,comment=null,inAnswers=false;
 const hasInterleaved=cleaned.some(l=>numberedAnswer(l.text));
 // A final table is recognized independently of numbered answer paragraphs.
 for(let i=0;i<cleaned.length;i++){
  let s=cleaned[i].text;if(!keyHeader.test(s)||/^respostas/i.test(s))continue;
  let scan=cleaned.slice(i+1,i+25).map(l=>l.text).join('\n');
  if(Object.keys(keyFromText(scan)).length>=5&&!cleaned.slice(i+1,i+12).some(l=>numberedAnswer(l.text))){firstTable=i;break}
 }
 if(firstTable>=0){keyLines.push(...cleaned.slice(firstTable+1).map(l=>l.text));Object.assign(key,keyFromText(keyLines.join('\n')))}
 for(let l of cleaned){let a=numberedAnswer(l.text);if(a)key[a.n]=a.v}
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
   if(hasInterleaved&&pieces[0].label==='A'&&current.alternatives.every(x=>x.content.trim())&&active==='E'&&l.page>current.page){finish();continue}
   current.endPage=l.page;for(let p of pieces){if(!p.label){append(p.text,l);continue}active=p.label;let alt=current.alternatives.find(x=>x.label===active);if(alt)alt.content+=(alt.content?'\n':'')+p.text}continue}
  append(s,l);
 }
 finish();flushComment();
 let refs=keyReferences(keyLines);
 for(let q of questions){
  q.answer=useKey(q,key[q.number]);if(!q.answer)q.confidence='low';if(comments[q.number])q.explanation=comments[q.number];
  else if(refs[q.number]&&q.answer)q.explanation='Fundamento indicado no gabarito do PDF: '+refs[q.number];
  assignClassification(q,q.sourceSection,docInfo,fileHint);
 }
 return {questions,key,bodyLines:cleaned.slice(0,lastIndex),docInfo,fileHint,large:true}
}
function parseQuestions(lines,metadata={},filename=''){
 const legacy=isLongWorkbook(lines)?parseLongQuestions(lines,metadata,filename):parseQuestionsStandard(lines,metadata,filename);
 return typeof smartPreferAdaptive==='function'?smartPreferAdaptive(lines,legacy,metadata,filename):legacy;
}

async function parseImport(meta){if(!selectedPdfFile)return toast('Selecione um PDF da prova.');if(draft?.busy)return;const file=selectedPdfFile,keyFile=selectedKeyFile;if(!dbOK)return toast('O banco local não está disponível neste navegador.');draft={busy:true,progress:0,status:'Abrindo PDF…',questions:[],idx:0,metadata:meta,file,keyFile,name:meta.name||file.name.replace(/\.pdf$/i,'')};render();
try{let pdf=await loadPDF(file);draft.pdf=pdf;draft.pageCount=pdf.numPages;draft.status='Extraindo texto localmente…';render();
const extracted=await extractPDF(pdf,(n,total)=>{draft.progress=pct(n,total);let x=$('#import-progress');if(x){x.style.width=draft.progress+'%';$('#import-progress-text').textContent='Página '+n+' de '+total}});draft.extracted=extracted;draft.status='Organizando questões e gabaritos…';render();await new Promise(r=>setTimeout(r,0));
let {questions,key,docInfo,fileHint}=parseQuestions(extracted.lines,typeof smartMetadata==='function'?smartMetadata(meta):meta,file.name);
draft.autoDocInfo=docInfo;draft.fileHint=fileHint;
if(keyFile){draft.status='Lendo gabarito separado…';render();let kp=await loadPDF(keyFile);try{let kl=await extractPDF(kp);key={...key,...keyFromText(kl.lines.map(l=>l.text).join('\n'))}}finally{await kp.destroy()}}
if(meta.manualKey)key={...key,...keyFromText(meta.manualKey)};
let hadNone=!questions.length;if(hadNone){questions=[qBase({...meta,number:1,page:1,endPage:1,confidence:'low',statement:'',alternatives:meta.type==='TF'?[{label:'A',content:'Certo'},{label:'B',content:'Errado'}]:keys.map(label=>({label,content:''}))})]}
for(let q of questions){q.answer=useKey(q,key[q.number])||q.answer;if(typeof safeSourceUrl==='function'&&meta.sourceUrl)q.sourceUrl=safeSourceUrl(meta.sourceUrl)}
let warnings=[];
if(hadNone)warnings.push('Nenhuma questão reconhecida automaticamente. Cadastre manualmente na tela de revisão; PDFs escaneados ainda precisam de OCR.');
else{
 const questionNumbers=new Set(questions.map(q=>Number(q.number)));
 const missingFromKey=Object.keys(key).map(Number).filter(n=>!questionNumbers.has(n));
 if(missingFromKey.length)warnings.push('O gabarito contém '+missingFromKey.length+' número(s) não detectado(s) como questões: '+missingFromKey.slice(0,16).join(', ')+(missingFromKey.length>16?'…':'')+'. Confira se faltam questões.');
 const seenNumbers=new Set(),duplicates=questions.filter(q=>seenNumbers.has(q.number)||!seenNumbers.add(q.number));
 if(duplicates.length)warnings.push('Há '+duplicates.length+' numeração(ões) repetida(s). Confira a separação.');
 if(extracted.withText<pdf.numPages)warnings.push('Algumas páginas podem ser escaneadas. Confira se não faltam questões.');
}
Object.assign(draft,{busy:false,questions,key,idx:0,originalPage:questions[0].page,sourceKind:'pdf',warning:warnings.join(' ')});if(typeof updateDraftDiagnostics==='function')updateDraftDiagnostics();render();toast(hadNone?'PDF aberto para cadastro manual.':questions.length+' questões encontradas. Revise antes de publicar.');
}catch(e){console.error(e);draft=null;render();toast('Não foi possível ler o PDF: '+(e.message||e))}}
async function showPdfPage(pdf,p,holder){if(!pdf||!holder)return;holder.innerHTML='<div class="empty"><div class="spinner"></div>Renderizando página…</div>';try{let page=await pdf.getPage(Math.max(1,Math.min(pdf.numPages,p))),base=page.getViewport({scale:1}),scale=Math.min(1.65,Math.max(.7,(holder.clientWidth||450)/base.width*1.3)),viewport=page.getViewport({scale});if(!holder.isConnected)return;let canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);holder.replaceChildren(canvas);await page.render({canvas,canvasContext:canvas.getContext('2d'),viewport}).promise;if(!canvas.isConnected)return;}catch(e){if(holder.isConnected)holder.textContent='Não foi possível renderizar esta página: '+e.message}}
function captureCurrentPage(){const canvas=$('#pdf-preview canvas');if(!canvas)return toast('Aguarde a página carregar.');const img=canvas.toDataURL('image/jpeg',.78);draft.questions[draft.idx].image=img;render();toast('Página original anexada à questão.')}
function applyDraftFields(){if(!draft||draft.busy)return;let form=$('#draft-form');if(!form)return;let q=draft.questions[draft.idx];const before=typeof questionFingerprint==='function'?questionFingerprint(q)+'|'+questionAnswerIdentity(q):'';let fd=new FormData(form);for(let key of ['statement','subject','topic','subtopic','board','year','institution','position','difficulty','explanation','sourceUrl','sourceRef']){let v=fd.get(key)||'';if(key==='sourceUrl'&&typeof safeSourceUrl==='function')v=safeSourceUrl(v);if(q.classification?.sources?.[key]&&String(q[key]||'')!==v){delete q.classification.sources[key];if(!Object.keys(q.classification.sources).length)delete q.classification;}q[key]=v;}q.number=Number(fd.get('number'))||q.number;q.page=Math.max(1,Math.min(draft.pageCount,Number(fd.get('page'))||q.page));q.endPage=Math.max(q.page,Math.min(draft.pageCount,Number(fd.get('endPage'))||q.endPage||q.page));q.answer=fd.get('answer')||null;q.type=fd.get('type')||'MC';q.alternatives=(q.type==='TF'?['A','B']:keys).map(label=>({label,content:String(fd.get('alt_'+label)||'')}));if(typeof questionFingerprint==='function'&&before!==questionFingerprint(q)+'|'+questionAnswerIdentity(q)){q.reviewed=true;updateDraftDiagnostics()}}
function jumpDraft(i){applyDraftFields();draft.idx=Math.max(0,Math.min(draft.questions.length-1,i));draft.originalPage=draft.questions[draft.idx].page;render()}
function addDraft(){applyDraftFields();let q=draft.questions[draft.idx];let next=qBase({...draft.metadata,number:Math.max(...draft.questions.map(x=>Number(x.number)||0))+1,page:q.page,endPage:q.page,confidence:'low'});draft.questions.splice(draft.idx+1,0,next);draft.idx++;if(typeof updateDraftDiagnostics==='function')updateDraftDiagnostics();render()}
function deleteDraft(){if(draft.questions.length===1)return toast('Mantenha ao menos uma questão.');if(!confirm('Remover esta questão da importação?'))return;draft.questions.splice(draft.idx,1);draft.idx=Math.min(draft.idx,draft.questions.length-1);draft.originalPage=draft.questions[draft.idx].page;if(typeof updateDraftDiagnostics==='function')updateDraftDiagnostics();render()}
async function publishDraft(){
 applyDraftFields();if(!draft||draft.busy)return;
 const importing=draft,invalid=importing.questions.findIndex(q=>!smartAssessment(q));
 if(invalid!==-1){jumpDraft(invalid);return toast('Questão '+importing.questions[invalid].number+': preencha o enunciado e pelo menos duas alternativas válidas.')}
 updateDraftDiagnostics();const plan=importing.duplicates,reuse=importing.reuseDuplicates!==false;
 if(plan.conflict&&!confirm(plan.conflict+' questão(ões) com conteúdo igual mas gabarito diferente ou dados insuficientes serão mantidas separadamente. Continuar?'))return;
 const noKey=importing.questions.filter((q,i)=>!q.answer&&!(reuse&&['existing','draft'].includes(plan.items[i]?.kind))).length;
 if(noKey&&!confirm(noKey+' questão(ões) novas sem gabarito. Você poderá respondê-las, mas não serão corrigidas automaticamente. Publicar?'))return;
 const publishButton=$('[data-action=publish]');if(publishButton)publishButton.disabled=true;
 importing.busy=true;importing.status='Publicando caderno…';importing.progress=100;render();let docId=null,n=null,qs=[],allIds=[],newIds=new Set(),savedPdf=false;
 try{
  const hasNew=importing.questions.some((q,i)=>!reuse||!['existing','draft'].includes(plan.items[i].kind));
  if(hasNew&&importing.pdf&&importing.sourceKind!=='text'){
   docId=id();const file=importing.file;await putPdf(docId,file);savedPdf=true;
   S.documents.push({id:docId,name:file.name,title:importing.name,pages:importing.pageCount,createdAt:now(),size:file.size,metadata:{...(importing.autoDocInfo||{}),...Object.fromEntries(['board','year','institution','position'].filter(k=>importing.metadata[k]).map(k=>[k,importing.metadata[k]])),fileHint:importing.fileHint||null}});
  }
  let resolved=[];
  importing.questions.forEach((q,i)=>{
   const match=plan.items[i];if(reuse&&match.kind==='existing'&&qBy(match.id)){resolved[i]=match.id;allIds.push(match.id);return}
   if(reuse&&match.kind==='draft'&&resolved[match.index]){resolved[i]=resolved[match.index];allIds.push(resolved[i]);return}
   const {_sourceText,sourceSection,...clean}=q;
   const next={...clean,id:id(),documentId:docId,sourceUrl:safeSourceUrl(clean.sourceUrl),alternatives:q.alternatives.filter(a=>a.content.trim()),createdAt:now()};
   qs.push(next);newIds.add(next.id);resolved[i]=next.id;allIds.push(next.id);
  });
  S.questions.push(...qs);n=makeNotebook(importing.name,allIds,{type:docId?'pdf':'manual',documentId:docId});
  let ok=await save();if(!ok)throw Error('Banco não conseguiu salvar os dados.');
  importing.pdf?.destroy().catch(()=>{});draft=null;selectedPdfFile=selectedKeyFile=selectedQuestionFile=null;go('notebooks');
  toast('Importação concluída: '+qs.length+' novas · '+(importing.questions.length-qs.length)+' reutilizadas · '+n.qids.length+' questões no caderno.');
 }catch(e){
  if(newIds.size)S.questions=S.questions.filter(q=>!newIds.has(q.id));
  if(n)S.notebooks=S.notebooks.filter(x=>x.id!==n.id);
  if(docId)S.documents=S.documents.filter(x=>x.id!==docId);
  if(savedPdf)try{await delPdf(docId)}catch{}
  importing.busy=false;if(publishButton?.isConnected)publishButton.disabled=false;render();toast('Não foi possível publicar: '+e.message);
 }
}
let sourcePDF=null;
async function sourceModal(q){let d=docBy(q.documentId);if(!d)return toast('Esta questão não tem PDF original.');modal('PDF original — '+d.name,'<div class="row between"><button class="btn sm" data-action="src-prev">'+ico('back')+' Página anterior</button><span class="muted" id="src-label"></span><button class="btn sm" data-action="src-next">Próxima '+ico('arrow')+'</button></div><div class="pdf-view source-holder" id="src-pdf"><div class="spinner"></div></div><p class="muted" style="margin-top:10px">Página de origem indicada pelo importador; confira também as páginas vizinhas.</p>',true);try{if(sourcePDF?.pdf)await sourcePDF.pdf.destroy();let blob=await getPdf(d.id);if(!blob)throw new Error('Arquivo original não encontrado no armazenamento local.');let pdf=await loadPDF(blob);sourcePDF={pdf,page:q.page||1};renderSource()}catch(e){let x=$('#src-pdf');if(x)x.textContent=e.message}}
function renderSource(){if(!sourcePDF||!$('#src-pdf'))return;$('#src-label').textContent='Página '+sourcePDF.page+' de '+sourcePDF.pdf.numPages;showPdfPage(sourcePDF.pdf,sourcePDF.page,$('#src-pdf'))}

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
 const m=s.match(/^\s*(?:gabarito(?:\s+(?:oficial|definitivo|preliminar|correto))?|resposta(?:\s+correta)?|alternativa\s+correta)\s*[:\-–=]?\s*(?:letra\s+)?[\[(]?\s*(ANULAD[AO]|NUL[AO]|CERTO|ERRADO|VERDADEIRO|FALSO|[ABCDEX])\s*[\])]?\s*(?:[.。;]|[-–—:]\s*.*)?\s*$/i);
 if(!m)return null;let v=m[1].toUpperCase();return /^(ANUL|NUL)/.test(v)?'X':v==='VERDADEIRO'?'CERTO':v==='FALSO'?'ERRADO':v;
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
 let exp=s.match(/^\s*(?:quest[ãa]o|item)\s*(?:n(?:[º°o.]|úmero)\s*)?(\d{1,6})(?:\s+de\s+\d{1,6})?\s*(?:[.)º°:\-–—]\s*)?(.*)$/i);
 if(exp)return {n:Number(exp[1]),rest:exp[2]||'',explicit:true};
 const mh=metadataHeader(s);if(mh)return {...mh,explicit:true};
 if(/^\d{1,6}\s*[-–—]\s*\d{1,6}(?:\b|$)/.test(s))return null;
 let m=s.match(/^\s*(\d{1,5})\s*[.)º°:\-–—]\s*(.*)$/);
 return m?{n:+m[1],rest:m[2]||'',explicit:false}:null;
}
function smartSplitLine(line){
 let s=smartText(line.text);
 if(!s)return [];
 // Preserve normal citations; split inline options only on a coherent run
 // starting at A, or on a line beginning with an option and at least 2 labels.
 let hits=[...s.matchAll(/(?:^|\s)(?:\(([A-E])\)|\[([A-E])\]|([A-E])[.)])\s*/gi)];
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
  if(!s||smartNavigation.test(s))continue;
  if(inTable){globalKeyLines.push(s);continue}
  const header=keyHeader.test(s);
  if(header){
   const next=lines[i+1]?.text||'',ans=smartAnswer('Gabarito: '+next);
   if(current&&ans&&/^(?:[ABCDEX]|CERTO|ERRADO|ANULAD[AO]|NUL[AO])$/i.test(next)){current._answer=ans;raw.push(s,next);i++;continue}
   const look=lines.slice(i+1,i+18).map(x=>x.text);
   if(Object.keys(keyFromText(look.join('\n'))).length>=1&&look.some(x=>/^\s*\d{1,5}\s*(?:[.\-–:=)]\s*)?(?:[ABCDEX]|CERTO|ERRADO)\s*(?:$|\d|[.;,|])/i.test(x))){
    finish();inTable=true;continue;
   }
  }
  // Global key can also be printed in the same line as the heading.
  if(/^gabarito\s*[:\-–]/i.test(s)&&Object.keys(keyFromText(s)).length>=1){finish();globalKeyLines.push(s);inTable=true;continue}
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
 finish();Object.assign(key,keyFromText(globalKeyLines.join('\n')));
 for(const q of questions){
  q.answer=useKey(q,key[q.number])||q.answer;
  if(q.confidence==='high'&&!q.answer)q.confidence='low';
  assignClassification(q,q.sourceSection,docInfo,fileHint);
 }
 // In pasted excerpts, avoid a false "question" consisting exclusively of a
 // preamble before the first numbered item. Keep explicit incomplete items.
 const filtered=hadHeader?questions.filter((q,i)=>i!==0||q.alternatives.some(a=>a.content)||q.sourceRef||/^\s*(?:quest[ãa]o|item|\d+\s*[.)])/i.test(q._sourceText)):questions;
 return {questions:filtered,key,bodyLines:lines,docInfo,fileHint,adaptive:true};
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
function draftNeedsReview(q){return !smartAssessment(q)||!q.answer||(q.confidence==='low'&&!q.reviewed)}
function nextDraftPending(){
 applyDraftFields();if(!draft)return;
 let n=draft.questions.length;for(let step=1;step<=n;step++){let i=(draft.idx+step)%n;if(draftNeedsReview(draft.questions[i])){jumpDraft(i);return}}
 toast('Nenhuma questão pendente.');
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
 let key={...result.key,...keyFromText(meta.manualKey||'')};
 const ref=safeSourceUrl(meta.sourceUrl);
 for(let q of result.questions){q.answer=useKey(q,key[q.number])||q.answer;if(ref&&!q.sourceUrl)q.sourceUrl=ref}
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

/* Pure model: independently sync each question, attempt, notebook, document,
   note, review, flag, result, profile and active session. */
const SQ_ARRAYS=['questions','notebooks','documents','attempts','results'];
const SQ_MAPS=['notes','flags','reviews'];
const SQ_KIND=new Set([...SQ_ARRAYS,...SQ_MAPS,'profile','session']);
const SQ_VALID_ID=/^[a-zA-Z0-9_-]{1,200}$/;
const sqKey=(kind,id)=>kind+'|'+id;
const sqCanonical=x=>JSON.stringify(x,(_k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
const sqSame=(a,b)=>a===b||(a!==undefined&&b!==undefined&&sqCanonical(a)===sqCanonical(b));
function sqEncode(state,positionBase=null){
 const out=new Map();
 const add=(kind,id,value,position=0)=>{
  if(typeof id!=='string'||!SQ_VALID_ID.test(id)||id==='__proto__'||id==='constructor'||id==='prototype')throw Error('Identificador de registro incompatível. Exporte um backup.');
  out.set(sqKey(kind,id),{kind,id,record:{position,value:structuredClone(value)}});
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
  S=initState();route='dashboard';filters={};bankPage=0;lastResults=null;mobileOpen=false;selectedPdfFile=selectedKeyFile=null;if(typeof selectedQuestionFile!=='undefined')selectedQuestionFile=null;if(typeof importMode!=='undefined')importMode='pdf';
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

const ROUTES={dashboard:'Visão geral',bank:'Banco de questões',notebooks:'Meus cadernos',import:'Importar questões',errors:'Caderno de erros',reviews:'Revisões',stats:'Desempenho',settings:'Configurações',study:'Resolução',results:'Resultado'};
let route='dashboard', filters={}, bankPage=0, lastResults=null, mobileOpen=false, modalType='', modalQ=null;
const navGroups=[['Estudo',[['dashboard','dashboard'],['bank','bank'],['notebooks','book'],['import','upload']]],['Acompanhamento',[['errors','error'],['reviews','calendar'],['stats','chart']]],['Sistema',[['settings','settings']]]];
function go(r){if(draft?.busy&&r!=='import'){return toast('Aguarde a extração do PDF.')}if(route==='import'&&draft&&!draft.busy){applyDraftFields()}route=r;mobileOpen=false;closeModal();render();window.scrollTo(0,0)}
function pageHead(title,description,actions=''){return '<div class="page-head"><div><h1>'+esc(title)+'</h1><p>'+esc(description)+'</p></div><div class="row wrap-row">'+actions+'</div></div>'}
function sidebar(){const e=S.questions.filter(q=>status(q.id)==='wrong'||mark(q.id).doubt).length,r=S.questions.filter(q=>reviewDue(q.id)).length;return '<aside class="sidebar '+(mobileOpen?'open':'')+'"><div class="brand"><div class="brand-mark">S<span style="font-size:12px;margin-left:-1px">Q</span></div><div><div class="brand-title">StudyQuest</div><small>Seu espaço de estudo</small></div></div>'+btn('','toggle-menu','close','ghost icon mobile-close','aria-label="Fechar menu"')+navGroups.map(([label,items])=>'<div class="nav-group"><div class="nav-label">'+label+'</div>'+items.map(([r,icon])=>'<button class="nav '+(route===r?'active':'')+'" data-action="nav" data-route="'+r+'" title="'+ROUTES[r]+'">'+ico(icon)+'<span>'+ROUTES[r]+'</span>'+(r==='errors'&&e?'<span class="count">'+e+'</span>':'')+(r==='reviews'&&S.questions.filter(q=>reviewDue(q.id)).length?'<span class="count">'+S.questions.filter(q=>reviewDue(q.id)).length+'</span>':'')+'</button>').join('')+'</div>').join('')+'<div class="sidebar-bottom">'+(typeof sqCloudIndicator==='function'?sqCloudIndicator():'<div class="local-status"><div class="dot"></div><div><strong style="font-size:12px">Modo local</strong><small style="display:block">'+(dbOK?'Dados no dispositivo':'Sem persistência')+'</small></div></div>')+'<div class="profile"><div class="avatar">'+esc((S.profile.name||'E').slice(0,1).toUpperCase())+'</div><div><strong>'+esc(S.profile.name||'Estudante')+'</strong><small>'+(typeof cloudSession!=='undefined'&&cloudSession?'Conta conectada':'Perfil local')+'</small></div></div></div></aside>'}
function render(){document.documentElement.dataset.theme=S.profile.theme==='light'?'light':'dark';let html=({dashboard:dashboardPage,bank:bankView,notebooks:notebooksPage,import:importPage,errors:errorsPage,reviews:reviewsPage,stats:statsPage,settings:settingsPage,study:studyPage,results:resultsPage}[route]||dashboardPage)();$('#app').innerHTML='<div class="shell">'+sidebar()+'<main class="main"><header class="topbar"><div class="row">'+btn('','toggle-menu','menu','ghost icon mobile-menu','aria-label="Abrir menu"')+'<span class="crumb">Seu painel <span class="dim"> / </span> '+esc(ROUTES[route])+'</span></div><div class="top-right">'+(typeof sqAccountButton==='function'?sqAccountButton():'')+btn('','theme',S.profile.theme==='light'?'moon':'sun','ghost icon','title="Alternar tema" aria-label="Alternar tema"')+btn('Importar questões','nav-import','upload','primary')+'</div></header><section class="page">'+html+'</section></main></div>';if(route==='import'&&draft&&!draft.busy)showPdfPage(draft.pdf,draft.originalPage,$('#pdf-preview'));if(route==='study')updateClock()}
function stat(label,value,icon,caption){return '<div class="panel stat"><div class="row between"><span class="stat-label">'+esc(label)+'</span>'+ico(icon)+'</div><div class="stat-val">'+esc(value)+'</div><small>'+esc(caption)+'</small></div>'}
function performanceGroups(field){const g={};for(const a of S.attempts){const q=qBy(a.qid);if(!q||a.correct===null)continue;const name=field==='topic'?(q.subject?q.subject+' / ':'')+(q.topic||'Sem assunto'):(q[field]||'Sem disciplina');(g[name]??=[]).push(a)}return Object.entries(g).map(([name,arr])=>({name,...score(arr)})).sort((a,b)=>b.total-a.total)}
function groupBars(groups){return groups.length?groups.map(o=>'<div class="chart-row"><div class="row between"><strong class="wrap">'+esc(o.name)+'</strong><span class="muted bar-label">'+o.rate+'% · '+o.c+'/'+(o.c+o.w)+'</span></div><div class="progress"><span style="width:'+o.rate+'%;'+(o.rate<60?'background:var(--warn)':'')+'"></span></div></div>').join(''):empty('Ainda sem dados','As estatísticas por disciplina aparecem após suas primeiras respostas com gabarito.')}
function dashboardPage(){let total=S.questions.length,solved=S.questions.filter(q=>status(q.id)!=='new').length,sc=score(),due=S.questions.filter(q=>reviewDue(q.id)).length,err=S.questions.filter(q=>status(q.id)==='wrong'||mark(q.id).doubt).length,first=(S.profile.name||'Estudante').trim().split(' ')[0];let recent=S.notebooks.slice(-3).reverse();return pageHead('Olá, '+first+'!','Acompanhe seus estudos e escolha o próximo passo.')+'<div class="hero"><div class="hero-copy">'+tag('ESTUDO OFFLINE','good')+'<h2>'+(S.session?'Continue de onde parou':total?'Pratique com o seu próprio banco':'Seu banco de questões começa aqui')+'</h2><p>'+(S.session?'Sua sessão continua salva para você retomar.':total?'Resolva questões importadas, acompanhe seus erros e evolua no seu ritmo.':'Importe provas em PDF ou experimente um caderno com questões de demonstração.')+'</p><div class="row wrap-row">'+(S.session?btn('Retomar sessão','resume','arrow','primary'):total?btn('Resolver questões','start-bank','arrow','primary'):btn('Importar minha primeira prova','nav-import','upload','primary'))+(!total?btn('Experimentar demonstração','demo','book'):'')+'</div></div><div class="hero-art" aria-hidden="true"><svg viewBox="0 0 180 110" fill="none"><path d="M21 25h58c13 0 17 9 17 20v52c-4-8-12-13-23-13H21z" fill="currentColor" opacity=".12" stroke="currentColor" stroke-width="1.5"/><path d="M159 25h-45c-12 0-18 8-18 20v52c4-8 12-13 23-13h40z" fill="currentColor" opacity=".1" stroke="currentColor" stroke-width="1.5"/><path d="M36 41h38m-38 13h31m-31 13h38m42-26h28m-28 13h28m-28 13h18" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".65"/><circle cx="149" cy="17" r="16" fill="var(--accent)"/><path d="m142 17 5 5 9-10" stroke="var(--accent-ink)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div><div class="grid four">'+stat('Questões no banco',total,'bank',S.documents.length+' PDFs importados')+stat('Resolvidas',solved,'clipboard',total?pct(solved,total)+'% do banco':'Comece um caderno')+stat('Taxa de acertos',sc.c+sc.w?sc.rate+'%':'—','target',sc.c+' acertos · '+sc.w+' erros')+stat('Revisões para hoje',due,'calendar',due?'Revisões pendentes':'Tudo em dia')+'</div><div class="grid dashboard-main"><section class="panel"><div class="section-title"><div><h2>Desempenho por disciplina</h2><p>Respostas corrigidas em todas as sessões</p></div>'+btn('Ver detalhes','nav-stats','arrow','ghost sm')+'</div>'+groupBars(performanceGroups('subject').slice(0,5))+'</section><section class="panel"><div class="section-title"><h2>Seu próximo passo</h2></div><div class="quick-card"><div class="icon-sq">'+ico('error')+'</div><div><strong>Caderno de erros</strong><small>'+err+' questões para reforçar</small></div>'+btn('','nav-errors','arrow','ghost icon','aria-label="Abrir caderno de erros"')+'</div><div class="quick-card"><div class="icon-sq">'+ico('calendar')+'</div><div><strong>Fila de revisões</strong><small>'+due+' questões vencidas ou para hoje</small></div>'+btn('','nav-reviews','arrow','ghost icon','aria-label="Abrir revisões"')+'</div><div class="quick-card"><div class="icon-sq">'+ico('upload')+'</div><div><strong>Importar questões</strong><small>Provas e gabaritos em PDF</small></div>'+btn('','nav-import','arrow','ghost icon','aria-label="Importar"')+'</div></section></div><div class="panel" style="margin-top:16px"><div class="section-title"><h2>Cadernos recentes</h2>'+btn('Ver todos','nav-notebooks','arrow','ghost sm')+'</div>'+(recent.length?'<div class="grid three mobile-stack">'+recent.map(n=>notebookCard(n,true)).join('')+'</div>':empty('Nenhum caderno ainda','Cadernos são criados automaticamente ao publicar um PDF ou a partir dos filtros do banco.','nav-import','Importar PDF'))+'</div>'}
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
function filterPanel(){let choices=k=>{let set=S.questions;if(k==='topic'||k==='subtopic')set=filterQuestions({subject:filters.subject||''},set);if(k==='subtopic')set=filterQuestions({topic:filters.topic||''},set);let names=[...new Set(set.map(q=>String(q[k]||'')).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt-BR',{numeric:true}));if(['subject','topic','subtopic'].includes(k)&&set.some(q=>!String(q[k]||'').trim()))names.push(['__missing__','Sem classificação']);return names;};return '<div class="panel stack" style="margin-bottom:16px"><div class="row between"><h2>'+ico('filter')+' Filtros</h2>'+btn('Limpar filtros','clear-filters','','ghost sm')+'</div><div class="filters"><label class="field wide"><span>Pesquisar questão</span><div class="search-field">'+ico('search')+'<input id="bank-search" placeholder="Buscar por palavras, assunto ou número…" value="'+esc(filters.search||'')+'"></div></label>'+filterSelect('Disciplina','subject',choices('subject'))+filterSelect('Assunto','topic',choices('topic'))+filterSelect('Subassunto','subtopic',choices('subtopic'))+filterSelect('Banca','board',choices('board'))+filterSelect('Ano','year',choices('year'))+filterSelect('Dificuldade','difficulty',difficulties)+select('Status','status',filters.status||'',statuses,'data-filter="status"')+select('PDF de origem','documentId',filters.documentId||'',[['','Todos'],...S.documents.map(d=>[d.id,d.title||d.name])],'data-filter="documentId"')+'</div></div>'}
function qPreview(q){return '<article class="panel q-preview"><div class="row between wrap-row"><div class="row wrap-row"><strong>'+esc(qTitle(q))+'</strong>'+qStatus(q)+(mark(q.id).doubt?tag('Dúvida','warn'):'')+'</div>'+btn('Editar','edit-q','edit','ghost sm','data-id="'+esc(q.id)+'"')+'</div><div class="row wrap-row">'+labels(q)+'</div><div class="statement-preview">'+esc(q.statement)+'</div><div class="q-footer"><small>'+(q.answer==='X'?'Anulada':q.answer?'Gabarito cadastrado':'Sem gabarito')+(q.documentId?' · PDF p. '+q.page:'')+'</small>'+btn('Resolver','single','arrow','sm','data-id="'+esc(q.id)+'"')+'</div></article>'}
function bankView(){let qs=filterQuestions(filters),count=qs.length,max=Math.max(1,Math.ceil(count/12));bankPage=Math.min(bankPage,max-1);return pageHead('Banco de questões','Organize, filtre e resolva questões de todas as suas importações.',btn('Classificar existentes','classify-existing','filter','',S.questions.some(missingClass)?'':'disabled')+btn('Nova questão','new-q','plus')+btn('Criar caderno','make-filter','book','primary',''+(!count?'disabled':'')))+filterPanel()+(S.questions.length?'<div style="margin-bottom:13px">'+classificationSummary(qs)+'</div>':'')+'<div class="row between wrap-row" style="margin-bottom:13px"><span class="muted"><strong class="accent">'+count+'</strong> questão(ões) encontrada(s)</span>'+'<div class="row wrap-row">'+btn('Exportar filtradas','export-question-pack','download','sm',count?'':'disabled')+btn('Simulado misto','start-mixed','timer','sm',count?'':'disabled')+btn('Resolver filtradas','start-filter','arrow','primary sm',count?'':'disabled')+'</div>'+'</div><div class="q-list">'+(count?qs.slice(bankPage*12,bankPage*12+12).map(qPreview).join(''):empty('Nenhuma questão encontrada','Importe um PDF, adicione uma questão manualmente ou altere os filtros.','nav-import','Importar PDF'))+'</div>'+(max>1?'<div class="pagination">'+btn('Anterior','bank-prev','back','sm',bankPage===0?'disabled':'')+'<small>Página '+(bankPage+1)+' de '+max+'</small>'+btn('Próxima','bank-next','arrow','sm',bankPage>=max-1?'disabled':'')+'</div>':'')}
function notebookCard(n,compact=false){let qs=notebookIds(n).map(qBy).filter(Boolean),done=qs.filter(q=>status(q.id)!=='new').length;return '<article class="panel small notebook-card" style="'+(compact?'background:var(--bg)':'')+'"><div class="row between"><div class="nb-icon">'+ico(n.type==='pdf'?'file':n.type==='filter'?'filter':'book')+'</div>'+tag(n.type==='pdf'?'PDF':n.type==='filter'?'Dinâmico':n.type==='demo'?'Exemplo':'Personalizado')+'</div><div><h3 class="wrap">'+esc(n.name)+'</h3><small>'+qs.length+' questões · '+done+' resolvidas</small></div><div><div class="row between"><small>Progresso</small><small>'+pct(done,qs.length)+'%</small></div><div class="progress" style="margin-top:6px"><span style="width:'+pct(done,qs.length)+'%"></span></div></div><div class="nb-btns">'+btn('Estudar','start-nb','arrow','primary sm','data-id="'+esc(n.id)+'" '+(qs.length?'':'disabled'))+btn('Simular','sim-nb','timer','sm','data-id="'+esc(n.id)+'" '+(qs.length?'':'disabled'))+(!compact?btn('','delete-nb','trash','ghost icon sm','data-id="'+esc(n.id)+'" aria-label="Excluir caderno"'):'')+'</div></article>'}
function notebooksPage(){return pageHead('Meus cadernos','Suas provas importadas e listas personalizadas.',btn('Criar por filtros','nav-bank','filter')+btn('Importar questões','nav-import','upload','primary'))+(S.notebooks.length?'<div class="grid three mobile-stack">'+S.notebooks.slice().reverse().map(n=>notebookCard(n)).join('')+'</div>':'<div class="panel">'+empty('Você ainda não tem cadernos','Importe sua primeira prova ou use o caderno de demonstração para experimentar.','nav-import','Importar PDF')+'<div style="text-align:center">'+btn('Carregar demonstração','demo','book','ghost')+'</div></div>')}
function errorsPage(){let qs=S.questions.filter(q=>status(q.id)==='wrong'||mark(q.id).doubt);return pageHead('Caderno de erros','Revise questões erradas e marcadas com dúvida. O histórico de tentativas é preservado.',btn('Refazer todas','start-errors','arrow','primary',qs.length?'':'disabled'))+'<div class="callout" style="margin-bottom:16px">'+ico('info')+'<span>Uma questão sai daqui quando você acerta e remove a marca de dúvida. Seus erros anteriores permanecem registrados.</span></div><div class="q-list">'+(qs.length?qs.map(qPreview).join(''):'<div class="panel">'+empty('Tudo em ordem','As questões que você errar ou marcar com dúvida aparecerão aqui.')+'</div>')+'</div>'}
function reviewsPage(){let qs=S.questions.filter(q=>S.reviews[q.id]).sort((a,b)=>S.reviews[a.id].due.localeCompare(S.reviews[b.id].due)),due=qs.filter(q=>reviewDue(q.id));return pageHead('Revisões espaçadas','Retome questões nos intervalos que você configurar.',btn('Revisar pendentes','start-reviews','calendar','primary',due.length?'':'disabled'))+'<div class="grid two" style="margin-bottom:16px">'+stat('Pendentes para hoje',due.length,'calendar','Inclui revisões atrasadas')+stat('Agendadas',qs.length-due.length,'clock','Próximas revisões')+'</div><div class="q-list">'+(qs.length?qs.map(q=>'<div class="panel q-preview"><div class="row between wrap-row"><div class="row wrap-row">'+tag(reviewDue(q.id)?'Pendente':'Agendada',reviewDue(q.id)?'warn':'')+'<strong>'+dateLabel(S.reviews[q.id].due)+'</strong></div>'+btn('Remover','remove-review','trash','ghost sm','data-id="'+esc(q.id)+'"')+'</div><div class="statement-preview">'+esc(q.statement)+'</div><div class="row between"><small>'+esc(q.subject||'Sem disciplina')+' · intervalo de '+S.reviews[q.id].days+' dia(s)</small>'+btn('Revisar','review-one','arrow','sm','data-id="'+esc(q.id)+'"')+'</div></div>').join(''):'<div class="panel">'+empty('Nenhuma revisão agendada','Durante a resolução, clique em Agendar revisão para adicionar uma questão à fila.')+'</div>')+'</div>'}
function statsPage(){let sc=score(),solved=S.questions.filter(q=>status(q.id)!=='new').length,subjects=performanceGroups('subject'),topics=performanceGroups('topic'),sorted=subjects.slice().sort((a,b)=>b.rate-a.rate),recent=S.attempts.slice(-8).reverse();return pageHead('Desempenho','Acompanhe seus acertos, identifique pontos fracos e planeje revisões.')+'<div class="grid four" style="margin-bottom:16px">'+stat('Taxa de acertos',sc.c+sc.w?sc.rate+'%':'—','target',(sc.c+sc.w)+' respostas corrigidas')+stat('Acertos',sc.c,'check','Todas as tentativas')+stat('Erros',sc.w,'error','Todas as tentativas')+stat('Questões únicas',solved,'bank',S.attempts.length+' tentativas · '+sc.u+' sem correção')+'</div><div class="grid two mobile-stack"><div class="panel"><h2>Por disciplina</h2>'+groupBars(subjects)+'</div><div class="panel"><h2>Por assunto</h2>'+groupBars(topics)+'</div></div>'+(sorted.length?'<div class="grid two mobile-stack" style="margin-top:16px"><div class="panel"><small>Melhor desempenho registrado</small><h2 class="good wrap">'+esc(sorted[0].name)+'</h2><p>'+sorted[0].rate+'% · '+sorted[0].total+' respostas corrigidas</p></div><div class="panel"><small>Prioridade de reforço</small><h2 class="wrap" style="color:var(--warn)">'+esc(sorted.at(-1).name)+'</h2><p>'+sorted.at(-1).rate+'% · '+sorted.at(-1).total+' respostas corrigidas</p></div></div>':'')+'<div class="panel" style="margin-top:16px"><h2>Últimas tentativas</h2>'+(recent.length?'<div class="table-wrap"><table><thead><tr><th>Questão</th><th>Disciplina</th><th>Data</th><th>Resultado</th></tr></thead><tbody>'+recent.map(a=>{let q=qBy(a.qid);return '<tr><td>'+esc(q?qTitle(q):'Questão')+'</td><td>'+esc(q?.subject||'—')+'</td><td>'+dateLabel(a.at)+'</td><td>'+tag(a.correct===true?'Acerto':a.correct===false?'Erro':'Sem correção',a.correct===true?'good':a.correct===false?'bad':'')+'</td></tr>'}).join('')+'</tbody></table></div>':empty('Sem tentativas','Resolva um caderno para começar a acompanhar seu progresso.'))+'</div>'}
function settingsPage(){return pageHead('Configurações','Personalize sua experiência e proteja seus dados locais.')+(typeof sqAccountPanel==='function'?sqAccountPanel():'')+'<div class="grid two mobile-stack"><section class="panel stack"><h2>Perfil e aparência</h2><form id="prefs-form" class="stack">'+input('Nome do perfil','name',S.profile.name,'Seu nome')+select('Tema','theme',S.profile.theme,[['dark','Escuro'],['light','Claro']])+input('Intervalos de revisão em dias','intervals',S.profile.intervals.join(', '),'1, 7, 14, 30')+'<small>Separe intervalos por vírgulas. A cada acerto na revisão, o próximo intervalo aumenta.</small><button class="btn primary" type="submit">'+ico('check')+' Salvar preferências</button></form></section><section class="panel stack"><h2>Backup e restauração</h2><p class="muted">O backup inclui questões, cadernos, histórico, anotações e PDFs originais armazenados. Guarde o arquivo em uma pasta segura.</p>'+btn('Exportar backup completo','export','download','primary full')+'<label class="btn full" style="cursor:pointer;position:relative">'+ico('upload')+' Restaurar backup<input type="file" id="restore-file" accept=".json,application/json" style="position:absolute;inset:0;opacity:0;cursor:pointer"></label><div class="callout">'+ico('info')+'<span>Use o mesmo endereço do site e perfil do navegador. Limpar os dados do navegador pode apagar alterações ainda não sincronizadas. Exporte um backup regularmente.</span></div></section></div><div class="panel stack" style="margin-top:16px"><h2>Sobre a versão 0.7</h2><p class="muted">Aplicativo com IndexedDB e PDF.js integrados. O modo local não envia PDFs; ao entrar em uma conta, questões, histórico e arquivos são sincronizados com o Supabase. Sem OCR ou IA nesta versão. PDFs digitalizados podem ser abertos para cadastro manual. Fórmulas e gráficos podem ser consultados no original ou anexados como imagem.</p><div class="row wrap-row">'+tag('Offline','good')+tag('Alpha 0.7')+tag('Banco local')+'</div></div>'}
function importPage(){
 if(draft?.busy)return pageHead('Importar questões','A extração acontece no dispositivo. Ao publicar em uma conta, os dados podem ser sincronizados.')+'<div class="panel stack"><div class="row"><div class="spinner"></div><h2>'+esc(draft.status||'Salvando caderno…')+'</h2></div><div class="progress"><span id="import-progress" style="width:'+(draft.progress||0)+'%"></span></div><small id="import-progress-text">Aguarde o processamento.</small><p class="muted wrap">'+esc(draft.file?.name||draft.name)+'</p></div>';
 if(draft){
  let q=draft.questions[draft.idx],answered=draft.questions.filter(x=>x.answer).length,invalid=draft.questions.filter(x=>!smartAssessment(x)).length,pending=draft.questions.filter(draftNeedsReview).length,dup=draft.duplicates||{exact:0,conflict:0,items:[]},match=dup.items[draft.idx],isPDF=!!draft.pdf;
  const diagnostics='<div class="grid four import-diagnostics"><div class="panel small"><small>Detectadas</small><h2>'+draft.questions.length+'</h2></div><div class="panel small"><small>Com gabarito</small><h2 class="good">'+answered+'</h2></div><div class="panel small"><small>Para conferir</small><h2 style="color:var(--warn)">'+pending+'</h2></div><div class="panel small"><small>Repetidas idênticas</small><h2>'+dup.exact+'</h2></div></div>';
  const tools='<div class="panel small stack" style="margin:12px 0"><div class="row between wrap-row"><div class="row wrap-row">'+btn('Gabarito em lote','batch-key','clipboard','sm')+btn('Aplicar tags','batch-tags','filter','sm')+btn('Próxima pendente','draft-pending','arrow','sm',pending?'':'disabled')+btn('Verificar repetidas','draft-scan','search','sm')+'</div>'+(invalid?btn('Remover '+invalid+' incompletas','draft-drop-invalid','trash','ghost sm'):'')+'</div><label class="row" style="align-items:flex-start"><input id="draft-reuse" type="checkbox" '+(draft.reuseDuplicates!==false?'checked':'')+' style="margin-top:5px"><span><strong>Reaproveitar questões idênticas</strong><small style="display:block">Mantém o histórico original e usa a mesma questão no novo caderno. Gabaritos divergentes não são mesclados.'+(dup.conflict?' '+dup.conflict+' divergência(s) precisam de conferência.':'')+'</small></span></label></div>';
  const source=isPDF?'<section class="panel pdf-panel"><div class="row between" style="margin-bottom:10px"><strong>PDF original</strong><span class="muted">'+draft.originalPage+' / '+draft.pageCount+'</span></div><div class="row between" style="margin-bottom:10px">'+btn('','pdf-prev','back','icon sm',draft.originalPage<=1?'disabled':'')+input('Página','preview-page',draft.originalPage,'','number','id="preview-page" min="1" max="'+draft.pageCount+'"')+btn('','pdf-next','arrow','icon sm',draft.originalPage>=draft.pageCount?'disabled':'')+'</div><div id="pdf-preview" class="pdf-view"></div><div class="row wrap-row" style="margin-top:10px">'+btn('Anexar página como imagem','capture-page','image','sm')+'</div><small>Use o anexo para gráficos e fórmulas não extraídos como texto.</small></section>':'<section class="panel stack"><div class="row between"><h2>Texto de origem</h2>'+tag('Texto / arquivo','good')+'</div>'+(safeSourceUrl(q.sourceUrl||draft.sourceUrl)?'<a class="wrap" href="'+esc(safeSourceUrl(q.sourceUrl||draft.sourceUrl))+'" target="_blank" rel="noopener noreferrer">Abrir fonte original ↗</a>':'')+'<pre class="import-text-preview">'+esc((q._sourceText||draft.sourceText||'').slice(0,60000))+'</pre><small>Confira o texto extraído com a fonte. A prévia é limitada a 60.000 caracteres; a questão é salva integralmente.</small></section>';
  return pageHead('Revisar importação',draft.questions.length+' questões encontradas · '+answered+' gabaritos associados',btn('Cancelar','cancel-draft','close')+btn('Publicar caderno','publish','check','primary'))+diagnostics+'<div class="callout" style="margin-top:12px">'+ico('info')+'<span>Compare com a fonte original e confira a numeração, alternativas, gabaritos e mídias. '+esc(draft.warning||'')+'</span></div>'+tools+'<div style="margin-bottom:12px">'+classificationSummary(draft.questions)+'</div><div class="row wrap-row" style="margin-bottom:8px"><small>Questão '+(draft.idx+1)+' de '+draft.questions.length+'</small>'+(draft.questions.length>40?'<label class="row"><small>Ir para posição</small><input id="draft-go" type="number" min="1" max="'+draft.questions.length+'" value="'+(draft.idx+1)+'" style="width:86px"></label>':'')+'</div><div class="draft-list">'+draft.questions.slice(Math.max(0,draft.idx-12),Math.min(draft.questions.length,draft.idx+13)).map((x,j)=>{let i=j+Math.max(0,draft.idx-12);return '<button class="btn sm '+(i===draft.idx?'on':'')+' '+(draftNeedsReview(x)?'low':'')+'" data-action="draft-jump" data-index="'+i+'" title="'+(draftNeedsReview(x)?'Conferir estrutura ou gabarito':'Questão detectada')+'">'+esc(x.number||i+1)+'</button>'}).join('')+'</div><div class="review-layout">'+source+'<section class="panel review-form"><div class="row between wrap-row"><h2>Questão '+esc(q.number)+'</h2>'+tag(draftNeedsReview(q)?'Requer conferência':'Estrutura detectada',draftNeedsReview(q)?'warn':'good')+'</div>'+(match?.kind==='existing'||match?.kind==='draft'?'<div class="callout">'+ico('info')+'<span>Questão idêntica detectada. '+(draft.reuseDuplicates!==false?'Será reaproveitada no caderno.':'Será salva como nova.')+'</span></div>':match?.kind==='conflict'?'<div class="callout">'+ico('info')+'<span>Conteúdo repetido com gabarito diferente ou insuficiente. Mantido separadamente para revisão.</span></div>':'')+(q.classification?'<div class="callout" style="margin-bottom:2px">'+ico('info')+'<span>Classificação sugerida: '+esc([q.subject,q.topic,q.subtopic].filter(Boolean).join(' › '))+' · '+esc(q.classification.sources.subject||q.classification.sources.topic||'Conteúdo')+'.</span></div>':!q.subject?'<small>Disciplina ainda não identificada; classifique manualmente.</small>':'')+'<form id="draft-form" class="stack">'+questionFields(q,true)+'</form><div class="review-controls">'+btn('Anterior','draft-prev','back','sm',draft.idx===0?'disabled':'')+btn('Excluir','draft-delete','trash','ghost sm')+btn('Adicionar','draft-add','plus','sm')+btn(draft.idx===draft.questions.length-1?'Salvar alterações':'Salvar e avançar','draft-next','arrow','primary sm')+'</div></section></div>';
 }
 const modes=[['pdf','PDF da prova','file'],['text','Texto e arquivos','clipboard'],['url','Link da internet','wifi']].map(([mode,label,icon])=>btn(label,'import-mode',icon,importMode===mode?'primary':'','type="button" data-mode="'+mode+'"')).join('');
 const pdfPanel='<div class="grid two mobile-stack"><section class="panel stack"><div class="row"><div class="icon-sq">'+ico('file')+'</div><div><h2>PDF da prova</h2><small>Obrigatório</small></div></div><label class="dropzone" id="pdf-drop">'+ico('upload')+'<h3 id="pdf-file-label">'+esc(selectedPdfFile?selectedPdfFile.name:'Clique ou arraste o PDF aqui')+'</h3><p>PDF digital ou escaneado para cadastro manual</p><input type="file" accept=".pdf,application/pdf" id="pdf-file"></label></section><section class="panel stack"><div class="row"><div class="icon-sq">'+ico('clipboard')+'</div><div><h2>PDF do gabarito</h2><small>Opcional</small></div></div><label class="dropzone">'+ico('upload')+'<h3 id="key-file-label">'+esc(selectedKeyFile?selectedKeyFile.name:'Selecione o gabarito separado')+'</h3><p>Se estiver no final da prova, o parser tentará identificá-lo</p><input type="file" accept=".pdf,application/pdf" id="key-file"></label></section></div>';
 const textPanel='<section class="panel stack"><h2>Texto copiado ou arquivo de questões</h2><p class="muted">Cole enunciados e alternativas numerados de uma fonte que permita seu uso, ou envie um arquivo TXT, JSON ou CSV. Identificadores e gabaritos são preservados quando reconhecidos.</p>'+textArea('Texto das questões','importText','','1. Quanto é 2 + 2?\nA) 3\nB) 4\nC) 5\nGabarito: B',9)+'<div class="grid two mobile-stack"><label class="field"><span>Arquivo de questões (opcional)</span><input id="question-file" type="file" accept=".txt,.json,.csv,.tsv,text/plain,application/json,text/csv"><small id="question-file-label">'+esc(selectedQuestionFile?selectedQuestionFile.name:'Se selecionado, o arquivo tem prioridade sobre o texto.')+'</small></label>'+input('Link da fonte (opcional)','sourceUrl','','https://...','url')+'</div><div class="row wrap-row">'+btn('Modelo JSON','download-template-json','download','sm','type="button"')+btn('Modelo CSV','download-template-csv','download','sm','type="button"')+'</div></section>';
 const urlPanel='<section class="panel stack"><h2>Encontrar provas na internet</h2><p class="muted">Pesquise provas oficiais ou materiais autorizados e use um link direto do arquivo.</p><div class="row wrap-row">'+input('Buscar provas e questões','webSearch','','Ex.: PMPE AOCP português','text','id="internet-query"')+btn('Pesquisar na web','web-question-search','search','primary','type="button"')+'</div><hr class="divider"><h2>Importar arquivo público por URL</h2>'+input('Link direto HTTPS','directUrl','','https://.../prova.pdf','url','required')+'<small>PDF, TXT, JSON e CSV. Sites que exigem login ou bloqueiam downloads por CORS não podem ser importados diretamente. Nesses casos, baixe o arquivo ou copie o texto. Não são feitos raspagem de páginas nem contorno de bloqueios.</small></section>';
 const common='<section class="panel stack"><h2>Dados da importação</h2><p class="muted">Preencha apenas os metadados que quer aplicar em lote. Campos vazios serão sugeridos pelo conteúdo e pela origem quando houver evidências.</p><div class="grid three mobile-stack">'+input('Nome do caderno','name','','Ex.: PMPE — prova de 2024')+input('Banca','board','','Ex.: Instituto AOCP')+input('Ano','year','','Ex.: 2024','number','min="1900" max="2100"')+input('Órgão','institution','','Ex.: PMPE')+input('Cargo','position','','Ex.: Soldado')+select('Formato predominante','type','MC',[['MC','Múltipla escolha (A–E)'],['TF','Certo ou Errado']])+input('Disciplina inicial','subject','','Ex.: Direito Constitucional')+input('Assunto inicial','topic','','Ex.: Direitos fundamentais')+input('Subassunto inicial','subtopic','','Opcional')+'</div>'+textArea('Gabarito digitado (opcional)','manualKey','','Ex.: 1-A 2-C 3-E ou 1-CERTO 2-ERRADO',2)+'<div class="callout">'+ico('info')+'<span>Questões e gabaritos são revisados antes de salvar. PDFs escaneados ainda exigem OCR externo ou cadastro manual. A extração é local; ao usar o modo conta, os dados podem ser sincronizados com o Supabase.</span></div><div class="row" style="justify-content:flex-end"><button class="btn primary" type="submit">'+ico('arrow')+' '+(importMode==='url'?'Baixar e extrair':'Extrair questões')+'</button></div></section>';
 return pageHead('Importar questões','Adicione provas, textos copiados ou arquivos de questões ao seu banco.')+'<div class="row wrap-row import-modes" style="margin-bottom:16px">'+modes+'</div><form id="import-form" class="stack">'+(importMode==='pdf'?pdfPanel:importMode==='text'?textPanel:urlPanel)+common+'</form>';
}
function questionFields(q,isDraft=false){let opts=q.type==='TF'?['A','B']:keys,answers=[['','Sem gabarito'],...opts.map(k=>[k,q.type==='TF'?(k==='A'?'Certo (A)':'Errado (B)'):k]),['X','Anulada']];return '<div class="grid two">'+input('Número','number',q.number||'','1','number','min="1"')+select('Tipo','type',q.type,[['MC','A–E'],['TF','Certo / Errado']],'data-change-type')+'</div>'+textArea('Enunciado','statement',q.statement,'Digite o texto da questão',5,'required')+'<div class="stack" style="gap:7px"><span class="muted" style="font-size:12px;font-weight:650">Alternativas</span>'+opts.map(k=>'<label class="alt-edit"><span class="option-letter">'+k+'</span><textarea rows="1" name="alt_'+k+'" placeholder="'+(q.type==='TF'?(k==='A'?'Certo':'Errado'):'Alternativa '+k)+'">'+esc(q.alternatives.find(a=>a.label===k)?.content||(q.type==='TF'?(k==='A'?'Certo':'Errado'):''))+'</textarea></label>').join('')+'</div>'+select('Gabarito','answer',q.answer||'',answers)+'<div class="grid two">'+input('Disciplina','subject',q.subject,'Ex.: Direito')+input('Assunto','topic',q.topic,'Ex.: Artigo 5º')+input('Subassunto','subtopic',q.subtopic,'Opcional')+select('Dificuldade','difficulty',q.difficulty||difficulties[0],difficulties)+input('Banca','board',q.board,'Ex.: AOCP')+input('Ano','year',q.year,'2026','number')+input('Órgão','institution',q.institution,'')+input('Cargo','position',q.position,'')+'</div>'+textArea('Gabarito comentado','explanation',q.explanation,'Cole ou escreva a explicação (opcional).',3)+'<div class="grid two">'+input('Link de origem','sourceUrl',q.sourceUrl||'','https://...','url')+input('Referência externa','sourceRef',q.sourceRef||'','Ex.: Q123456')+'</div>'+(isDraft&&(!draft||draft.sourceKind!=='text')?'<div class="grid two">'+input('Página de origem','page',q.page,'1','number','min="1"')+input('Última página','endPage',q.endPage||q.page,'1','number','min="1"')+'</div>':'')+(safeImg(q.image)?'<img class="question-image" src="'+q.image+'" alt="Imagem anexada">'+btn('Remover imagem',isDraft?'draft-remove-image':'modal-remove-image','trash','ghost sm'):'')+'<label class="field"><span>Anexar imagem (PNG, JPEG, WebP)</span><input type="file" accept="image/png,image/jpeg,image/webp" id="'+(isDraft?'draft-image':'modal-image')+'"></label>'}
function modal(title,body,wide=false){$('#modal-root').innerHTML='<div class="modal-overlay" data-action="close-overlay"><section class="modal '+(wide?'wide':'')+'" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><div class="modal-head"><h2 class="wrap">'+esc(title)+'</h2>'+btn('','close-modal','close','ghost icon','aria-label="Fechar"')+'</div>'+body+'</section></div>';}
function closeModal(){if(sourcePDF?.pdf){sourcePDF.pdf.destroy().catch(()=>{});sourcePDF=null;}$('#modal-root').innerHTML='';modalType='';modalQ=null;}
function questionModal(q=null){modalQ=q?structuredClone(q):qBase();modalType=q?'edit':'new';drawQuestionModal()}
function drawQuestionModal(){modal(modalType==='edit'?'Editar questão':'Nova questão','<form id="question-form" class="stack">'+questionFields(modalQ)+'<div class="form-actions">'+(modalType==='edit'?btn('Excluir questão','delete-q','trash','danger','data-id="'+esc(modalQ.id)+'"'):'')+'<button class="btn primary" type="submit">'+ico('check')+' Salvar questão</button></div></form>',true)}
function updateModalQ(){let f=$('#question-form');if(!f||!modalQ)return;let fd=new FormData(f);for(let k of ['statement','subject','topic','subtopic','board','year','institution','position','difficulty','explanation','type','sourceUrl','sourceRef'])modalQ[k]=fd.get(k)||'';if(typeof safeSourceUrl==='function')modalQ.sourceUrl=safeSourceUrl(modalQ.sourceUrl);modalQ.number=Number(fd.get('number'))||null;modalQ.answer=fd.get('answer')||null;modalQ.alternatives=(modalQ.type==='TF'?['A','B']:keys).map(label=>({label,content:String(fd.get('alt_'+label)||'')}));}
function validateQ(q){return q.statement.trim()&&q.alternatives.filter(a=>a.content.trim()).length>=2&&(!q.answer||q.answer==='X'||q.alternatives.some(a=>a.label===q.answer&&a.content.trim()))}
function startDialog(ids,name,mode='study',review=false,distribution='original'){const available=new Set(S.questions.map(q=>q.id));ids=[...new Set(ids)].filter(x=>available.has(x));if(!ids.length)return toast('Não há questões para resolver.');modalType='start';modal('Iniciar '+(mode==='sim'?'simulado':'estudo'),'<form id="start-form" class="stack"><p class="muted">'+esc(name)+' · '+ids.length+' questões disponíveis</p>'+select('Modo de resolução','mode',mode,[['study','Estudo — correção imediata'],['sim','Simulado — correção somente no final']])+input('Quantidade de questões','count',ids.length,'','number','min="1" max="'+ids.length+'" required')+input('Limite de tempo (minutos, 0 = sem limite)','minutes','0','','number','min="0" max="1440"')+select('Distribuição das questões','distribution',distribution,[['original','Manter a seleção original'],['balanced','Equilibrar por disciplina']])+select('Prioridade','priority','none',[['none','Sem preferência'],['new','Não resolvidas primeiro'],['reinforce','Revisões vencidas, erros, dúvidas e difíceis primeiro']])+'<small>Na distribuição equilibrada, as matérias são alternadas conforme a disponibilidade. A prioridade é aplicada dentro de cada matéria. Questões sem classificação formam um grupo separado.</small><label class="check-label"><input type="checkbox" name="shuffle" '+(distribution==='balanced'?'checked':'')+'> Embaralhar questões</label>'+(S.session?'<div class="callout">'+ico('info')+'<span>Já existe uma sessão em andamento. Iniciar outra substituirá a sessão ativa; respostas já registradas no modo estudo serão mantidas.</span></div>':'')+'<button class="btn primary" type="submit">'+ico('arrow')+' Começar</button></form>');$('#start-form')._ids=ids;$('#start-form')._name=name;$('#start-form')._review=review;}
function makeFilterModal(){let qs=filterQuestions(filters);if(!qs.length)return;modal('Criar caderno','<form id="nb-form" class="stack">'+input('Nome','name','Caderno personalizado','','text','required')+'<p class="muted">'+qs.length+' questões correspondem aos filtros atuais.</p><label class="check-label"><input type="checkbox" name="dynamic"> Atualizar automaticamente conforme os filtros</label><button type="submit" class="btn primary">'+ico('check')+' Criar caderno</button></form>');}

function activeQ(){return S.session?qBy(S.session.qids[S.session.index]):null}
function entry(s,qid){return s.entries[qid]??(s.entries[qid]={selected:null,eliminated:[],confirmed:false,time:0})}
function elapsed(s){return Math.max(0,Math.floor((Date.now()-s.startedAt)/1000))}
function timeText(sec){sec=Math.max(0,Math.floor(sec));let h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return [h,m,s].map(x=>String(x).padStart(2,'0')).join(':')}
function startSession(ids,name,mode,minutes,review=false){S.session={id:id(),qids:ids,index:0,mode,name,limit:Math.round(minutes*60),startedAt:Date.now(),lastTick:Date.now(),entries:{},review};save();go('study')}
function selectAlt(label){let s=S.session,q=activeQ();if(!s||!q)return;let e=entry(s,q.id);if(s.mode==='study'&&e.confirmed)return;if(!q.alternatives.some(a=>a.label===label)||e.eliminated.includes(label))return;e.selected=label;if(s.mode==='sim')e.confirmed=false;save();render()}
function eliminate(label){let s=S.session,q=activeQ();if(!s||!q)return;let e=entry(s,q.id);if(s.mode==='study'&&e.confirmed)return;e.eliminated=e.eliminated.includes(label)?e.eliminated.filter(x=>x!==label):[...e.eliminated,label];if(e.selected===label){e.selected=null;e.confirmed=false}save();render()}
function accountTime(s){const q=activeQ();if(q){let e=entry(s,q.id);e.time+=Math.max(0,Math.floor((Date.now()-(s.lastTick||Date.now()))/1000))}s.lastTick=Date.now()}
function confirmAnswer(){let s=S.session,q=activeQ();if(!s||!q)return;let e=entry(s,q.id);if(!e.selected)return toast('Selecione uma alternativa primeiro.');if(e.confirmed)return;if(s.mode==='sim'){e.confirmed=true;save();render();toast('Resposta registrada. A correção será exibida ao entregar.');return}accountTime(s);e.confirmed=true;e.correct=grade(q,e.selected);let a={id:id(),qid:q.id,sessionId:s.id,answer:e.selected,correct:e.correct,at:now(),time:e.time};S.attempts.push(a);if(s.review&&S.reviews[q.id]&&e.correct!==null){schedule(q.id,e.correct!==true)}save();render()}
function navigateQuestion(i){let s=S.session;if(!s)return;accountTime(s);s.index=Math.min(s.qids.length-1,Math.max(0,i));save();render();window.scrollTo(0,0)}
function refazer(){let s=S.session,q=activeQ();if(s?.mode!=='study'||!q)return;let e=entry(s,q.id);s.entries[q.id]={selected:null,eliminated:[],confirmed:false,time:0};s.lastTick=Date.now();save();render()}
function finishSession(force=false){let s=S.session;if(!s)return;let selected=s.qids.filter(qid=>{let e=s.entries[qid];return s.mode==='sim'?e?.selected:e?.confirmed}).length;if(!force&&!confirm('Concluir '+(s.mode==='sim'?'o simulado':'a sessão')+'? '+selected+' de '+s.qids.length+' respondidas.'))return;accountTime(s);if(s.mode==='sim'){for(let qid of s.qids){let q=qBy(qid),e=s.entries[qid];if(!q||!e?.selected)continue;let correct=grade(q,e.selected);e.correct=correct;e.confirmed=true;S.attempts.push({id:id(),qid,sessionId:s.id,answer:e.selected,correct,at:now(),time:e.time});if(s.review&&S.reviews[qid]&&correct!==null)schedule(qid,correct!==true)}}
let answers=s.qids.map(qid=>{let q=qBy(qid),e=s.entries[qid];return {qid,subject:studySubject(q),selected:e?.confirmed?e.selected:null,correct:e?.confirmed?e.correct:null,answer:q?.answer||null,statement:q?.statement||'',explanation:q?.explanation||''}});let a=answers.filter(x=>x.selected);let result={id:s.id,name:s.name,mode:s.mode,total:s.qids.length,answers,time:elapsed(s),at:now(),...score(a)};result.total=s.qids.length;S.results.push(result);lastResults=result;S.session=null;save();go('results');}
function studyPage(){let s=S.session,q=activeQ();if(!s||!q)return pageHead('Sessão de estudo','Selecione um caderno para começar.')+'<div class="panel">'+empty('Nenhuma sessão ativa','Escolha questões no banco ou abra um caderno.','nav-notebooks','Meus cadernos')+'</div>';let e=entry(s,q.id),count=s.qids.filter(qid=>s.mode==='sim'?s.entries[qid]?.selected:s.entries[qid]?.confirmed).length,history=score(attemptsFor(q.id)),show=s.mode==='study'&&e.confirmed,scheduled=S.reviews[q.id],qflag=mark(q.id);return pageHead(s.mode==='sim'?'Modo simulado':'Modo estudo',s.name,btn('Sair e salvar','leave-session','back')+btn(s.mode==='sim'?'Entregar simulado':'Concluir sessão','finish','check','primary'))+'<div class="exam-layout"><article class="panel question-card"><div class="row between wrap-row"><div class="row wrap-row">'+tag('Questão '+(s.index+1)+' de '+s.qids.length,'good')+(q.number?tag('Original nº '+q.number):'')+'</div>'+btn(qflag.doubt?'Dúvida marcada':'Marcar dúvida','toggle-doubt','flag','ghost sm')+'</div><div class="progress" style="margin:13px 0"><span style="width:'+pct(count,s.qids.length)+'%"></span></div><div class="row wrap-row">'+labels(q)+'</div><small style="display:block;margin-top:8px">Histórico: '+history.total+' tentativa(s) · '+history.c+' acerto(s) · '+history.w+' erro(s)</small><div class="question-statement">'+esc(q.statement)+'</div>'+(safeImg(q.image)?'<img class="question-image" src="'+q.image+'" alt="Imagem ou página original da questão">':'')+(q.documentId?'<div style="margin-bottom:14px">'+btn('Consultar PDF original','source','file','sm','data-id="'+esc(q.id)+'"')+'</div>':'')+(typeof safeSourceUrl==='function'&&safeSourceUrl(q.sourceUrl)?'<div class="row wrap-row" style="margin-bottom:12px"><a class="btn sm" href="'+esc(safeSourceUrl(q.sourceUrl))+'" target="_blank" rel="noopener noreferrer">Fonte original'+(q.sourceRef?' · '+esc(q.sourceRef):'')+' ↗</a></div>':'')+q.alternatives.map(a=>{let classes=[e.selected===a.label?'selected':'',e.eliminated.includes(a.label)?'eliminated':'',show&&q.answer===a.label?'correct':'',show&&e.selected===a.label&&e.correct===false?'incorrect':''].join(' ');return '<div class="option"><button class="option-main '+classes+'" data-action="select-alt" data-label="'+a.label+'" '+(show||e.eliminated.includes(a.label)?'disabled':'')+'><span class="option-letter">'+a.label+'</span><span class="option-content">'+esc(a.content)+'</span>'+(show&&q.answer===a.label?ico('check'):'')+'</button>'+btn('','eliminate','strike','ghost option-mark '+(e.eliminated.includes(a.label)?'active':''),'data-label="'+a.label+'" title="Eliminar alternativa '+a.label+'" aria-label="Eliminar alternativa '+a.label+'" '+(show?'disabled':''))+'</div>'}).join('')+(show?'<div class="feedback '+(e.correct===true?'good':e.correct===false?'bad':'')+'"><h3 class="'+(e.correct===true?'good':e.correct===false?'bad':'muted')+'">'+ico(e.correct===true?'check':e.correct===false?'error':'info')+' '+(e.correct===true?'Resposta correta!':e.correct===false?'Resposta incorreta':q.answer==='X'?'Questão anulada':'Sem gabarito cadastrado')+'</h3>'+(q.answer&&q.answer!=='X'?'<p><strong>Gabarito: '+esc(q.type==='TF'?(q.answer==='A'?'Certo':'Errado'):q.answer)+'</strong></p>':'')+'<p class="pre" style="margin-top:7px">'+esc(q.explanation||'Nenhum comentário cadastrado para esta questão.')+'</p></div>':'')+'<div class="row wrap-row" style="margin:14px 0">'+(show?btn('Refazer','redo','', 'sm'):btn(e.confirmed?'Resposta registrada':'Confirmar resposta','confirm-answer','check','primary',(!e.selected||e.confirmed?'disabled':'')))+btn(scheduled?'Revisão: '+dateLabel(scheduled.due):'Agendar revisão','schedule','calendar','sm')+'</div><hr class="divider"><label class="field"><span>Anotações pessoais</span><textarea id="question-note" rows="3" placeholder="Anote o motivo do erro, um macete ou uma ideia…">'+esc(S.notes[q.id]||'')+'</textarea><small id="note-status">Salva automaticamente no seu dispositivo.</small></label><div class="row between" style="margin-top:17px">'+btn('Anterior','q-prev','back','',s.index===0?'disabled':'')+(s.index===s.qids.length-1?btn('Concluir','finish','check','primary'):btn('Próxima','q-next','arrow','primary'))+'</div></article><aside class="exam-aside stack"><div class="panel small stack"><div class="row between"><strong>'+ico('timer')+' Tempo '+(s.limit?'restante':'decorrido')+'</strong></div><div class="timer" id="timer">00:00:00</div><small>'+count+' / '+s.qids.length+' respondidas</small><div class="progress"><span style="width:'+pct(count,s.qids.length)+'%"></span></div></div><div class="panel small stack"><h3>Navegação</h3><div class="q-map">'+s.qids.map((qid,i)=>{let t=s.entries[qid],cl=(i===s.index?'current ':'')+(s.mode==='sim'?(t?.selected?'answered':''):t?.confirmed?(t.correct===true?'good':t.correct===false?'bad':'answered'):'');return '<button class="q-num '+cl+'" data-action="q-jump" data-index="'+i+'" title="Questão '+(i+1)+'">'+(i+1)+'</button>'}).join('')+'</div><div class="hotkeys"><span><kbd>A–E</kbd> Selecionar</span><span><kbd>Enter</kbd> Confirmar</span><span><kbd>← →</kbd> Navegar</span></div></div></aside></div>'}
function updateClock(){let s=S.session;if(!s||route!=='study')return;let t=$('#timer');if(t)t.textContent=timeText(s.limit?Math.max(0,s.limit-elapsed(s)):elapsed(s));if(s.limit&&elapsed(s)>=s.limit){finishSession(true);toast('Tempo encerrado. Sessão entregue automaticamente.');}}
function sessionSubjectReport(r){
 const rows=sessionSubjectResults(r.answers,S.questions);
 if(!rows.length)return '';
 return '<div class="panel stack" style="margin-top:16px"><h2>Resultado por disciplina</h2><small>Taxa calculada apenas sobre respostas corrigidas; sem gabarito, anuladas e não respondidas ficam separadas.</small><div class="table-wrap"><table><thead><tr><th>Disciplina</th><th>Total</th><th>Acertos</th><th>Erros</th><th>Sem correção</th><th>Em branco</th><th>Taxa</th></tr></thead><tbody>'+rows.map(g=>'<tr><td>'+esc(g.name)+'</td><td>'+g.total+'</td><td class="good">'+g.c+'</td><td class="bad">'+g.w+'</td><td>'+g.u+'</td><td>'+g.skipped+'</td><td>'+(g.rate===null?'—':g.rate+'%')+'</td></tr>').join('')+'</tbody></table></div></div>';
}
function resultsPage(){let r=lastResults||S.results.at(-1);if(!r)return pageHead('Resultados','Conclua uma sessão para ver seu boletim.')+'<div class="panel">'+empty('Nenhum resultado','Experimente um caderno.','nav-notebooks','Meus cadernos')+'</div>';let responded=r.answers.filter(x=>x.selected).length;return pageHead('Sessão concluída!',r.name,btn('Voltar ao painel','nav-dashboard','dashboard')+btn('Meus cadernos','nav-notebooks','book','primary'))+'<div class="grid two mobile-stack"><div class="panel"><h2>Seu resultado</h2><div class="ring" style="--p:'+r.rate*3.6+'deg"><div><strong>'+(r.c+r.w?r.rate+'%':'—')+'</strong><small>de acertos</small></div></div><div class="grid three"><div class="mini-stat"><strong class="good">'+r.c+'</strong><small>Acertos</small></div><div class="mini-stat"><strong class="bad">'+r.w+'</strong><small>Erros</small></div><div class="mini-stat"><strong>'+r.u+'</strong><small>Sem correção</small></div></div></div><div class="panel stack"><h2>Resumo da sessão</h2><div class="row between"><span class="muted">Modo</span><strong>'+(r.mode==='sim'?'Simulado':'Estudo')+'</strong></div><div class="row between"><span class="muted">Respondidas</span><strong>'+responded+' / '+r.total+'</strong></div><div class="row between"><span class="muted">Não respondidas</span><strong>'+(r.total-responded)+'</strong></div><div class="row between"><span class="muted">Tempo total</span><strong>'+timeText(r.time)+'</strong></div><hr class="divider">'+(sessionWrongIds(r,S.questions).length?btn('Refazer erros desta sessão','retry-session-errors','error','primary full'):'')+btn('Revisar erros','nav-errors','error','full')+btn('Ver desempenho','nav-stats','chart','full')+'</div></div>'+sessionSubjectReport(r)+'<div class="panel stack" style="margin-top:16px"><h2>Correção da sessão</h2>'+r.answers.map((a,i)=>{let q=qBy(a.qid);return '<details class="panel small" style="background:var(--bg)"><summary style="cursor:pointer"><strong>Questão '+(i+1)+'</strong> '+(a.selected?tag(a.correct===true?'Acerto':a.correct===false?'Erro':'Sem correção',a.correct===true?'good':a.correct===false?'bad':''):tag('Não respondida'))+'</summary><p class="pre" style="margin-top:12px">'+esc(a.statement)+'</p><div class="row wrap-row" style="margin-top:8px">'+tag('Sua resposta: '+(a.selected||'—'))+tag('Gabarito: '+(a.answer==='X'?'Anulada':a.answer||'—'),'good')+'</div>'+(a.explanation?'<p class="pre" style="margin-top:10px">'+esc(a.explanation)+'</p>':'')+'</details>'}).join('')+'</div>'}

document.addEventListener('click',async event=>{const b=event.target.closest('[data-action]');if(!b||b.disabled)return;let a=b.dataset.action,i=b.dataset.id,index=Number(b.dataset.index);if(a.startsWith('cloud-')){await sqHandleAction(a);return;}if(a==='close-overlay'){if(event.target===b)closeModal();return}if(a.startsWith('nav-')){go(a.slice(4));return}
switch(a){
case'nav':go(b.dataset.route);break;
case'toggle-menu':mobileOpen=!mobileOpen;$('.sidebar').classList.toggle('open',mobileOpen);break;
case'theme':S.profile.theme=S.profile.theme==='dark'?'light':'dark';save();render();break;
case'demo':demo();break;
case'clear-filters':filters={};bankPage=0;render();break;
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
case'start-errors':startDialog(S.questions.filter(q=>status(q.id)==='wrong'||mark(q.id).doubt).map(q=>q.id),'Caderno de erros');break;
case'start-reviews':startDialog(S.questions.filter(q=>reviewDue(q.id)).map(q=>q.id),'Revisões pendentes','study',true);break;
case'review-one':startDialog([i],'Revisão','study',true);break;
case'remove-review':delete S.reviews[i];save();render();break;
case'resume':go('study');break;
case'leave-session':if(S.session){accountTime(S.session);save()}go('dashboard');break;
case'finish':finishSession();break;
case'q-prev':navigateQuestion(S.session.index-1);break;
case'q-next':navigateQuestion(S.session.index+1);break;
case'q-jump':navigateQuestion(index);break;
case'select-alt':selectAlt(b.dataset.label);break;
case'eliminate':eliminate(b.dataset.label);break;
case'confirm-answer':confirmAnswer();break;
case'redo':refazer();break;
case'toggle-doubt':{let q=activeQ();if(q){S.flags[q.id]={...mark(q.id),doubt:!mark(q.id).doubt};save();render()}break;}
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
case'draft-drop-invalid':dropIncompleteDraft();break;
case'export-question-pack':exportQuestionPack();break;
case'cancel-draft':if(confirm('Cancelar esta importação? As alterações ainda não publicadas serão descartadas.')){draft.pdf?.destroy().catch(()=>{});draft=null;selectedPdfFile=selectedKeyFile=selectedQuestionFile=null;render()}break;
case'draft-jump':jumpDraft(index);break;
case'draft-prev':jumpDraft(draft.idx-1);break;
case'draft-next':applyDraftFields();draft.questions[draft.idx].reviewed=true;jumpDraft(draft.idx+1);break;
case'draft-add':addDraft();break;
case'draft-delete':deleteDraft();break;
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
switch(f.id){
case'sq-auth-form':await sqHandleAuth(data,f);break;
case'import-form':if(importMode==='text')await importTextOrFile(data);else if(importMode==='url')await importDirectUrl(data);else await parseImport(data);break;
case'question-form':{if(!modalQ)return;updateModalQ();let q=modalQ;if(!validateQ(q))return toast('Preencha o enunciado, pelo menos duas alternativas e um gabarito válido, se informado.');q.alternatives=q.alternatives.filter(a=>a.content.trim());if(modalType==='edit'){let idx=S.questions.findIndex(x=>x.id===q.id);if(idx!==-1)S.questions[idx]=q;}else S.questions.push(q);save();closeModal();render();toast('Questão salva.');break;}
case'nb-form':{let name=String(data.name||'').trim();if(!name)return toast('Informe um nome.');let ids=filterQuestions(filters).map(q=>q.id);makeNotebook(name,ids,data.dynamic?{type:'filter',filters:{...filters}}:{});save();go('notebooks');toast('Caderno criado.');break;}
case'start-form':{let ids=planStudyIds(f._ids,S.questions,{count:data.count,shuffle:!!data.shuffle,distribution:data.distribution,priority:data.priority,attempts:S.attempts,flags:S.flags,reviews:S.reviews,today:day()});if(!ids.length)return toast('Não há questões disponíveis para esta sessão.');let name=f._name,review=f._review;closeModal();startSession(ids,name,data.mode,Math.max(0,Number(data.minutes)||0),review);break;}
case'prefs-form':{let ints=String(data.intervals).split(',').map(s=>Number(s.trim()));if(!ints.length||ints.some(n=>!Number.isInteger(n)||n<=0||n>3650))return toast('Informe intervalos inteiros positivos, separados por vírgulas.');S.profile.name=String(data.name).trim()||'Estudante';S.profile.theme=data.theme;S.profile.intervals=[...new Set(ints)].sort((a,b)=>a-b);save();render();toast('Preferências salvas.');break;}
case'key-form':{let k=keyFromText(data.key);if(!Object.keys(k).length)return toast('Não foi possível identificar pares como 1-A.');let applied=0;for(let q of draft.questions){if(k[q.number]){let x=useKey(q,k[q.number]);if(x){q.answer=x;applied++}}}draft.key={...draft.key,...k};closeModal();render();toast(applied+' gabaritos associados.');break;}
case'batch-form':{for(let q of draft.questions){for(let k of ['board','year','institution','position','subject','topic','subtopic','difficulty'])if(data[k]?.trim())q[k]=data[k].trim()}closeModal();render();toast('Metadados aplicados.');break;}
}
});
document.addEventListener('change',async e=>{let t=e.target;
if(t.matches('[data-filter]')){let k=t.dataset.filter;filters[k]=t.value;if(k==='subject'){filters.topic='';filters.subtopic=''}else if(k==='topic')filters.subtopic='';bankPage=0;render()}
if(t.id==='question-file'){selectedQuestionFile=t.files[0]||null;$('#question-file-label').textContent=selectedQuestionFile?.name||'Se selecionado, o arquivo tem prioridade sobre o texto.';}
if(t.id==='draft-reuse'&&draft){applyDraftFields();draft.reuseDuplicates=t.checked;updateDraftDiagnostics();render();return;}
if(t.id==='pdf-file'){selectedPdfFile=t.files[0]||null;$('#pdf-file-label').textContent=selectedPdfFile?.name||'Clique ou arraste o PDF aqui';}
if(t.id==='key-file'){selectedKeyFile=t.files[0]||null;$('#key-file-label').textContent=selectedKeyFile?.name||'Selecione o gabarito separado';}
if(t.id==='preview-page'&&draft){applyDraftFields();draft.originalPage=Math.min(draft.pageCount,Math.max(1,Number(t.value)||1));render()}
if(t.id==='restore-file'&&t.files[0])await restoreBackup(t.files[0]);
if(t.id==='draft-go'&&draft&&!draft.busy){jumpDraft((Number(t.value)||1)-1);return;}
if(t.matches('[data-change-type]')){if($('#draft-form')){applyDraftFields();let q=draft.questions[draft.idx];q.answer=null;if(t.value==='TF'){q.alternatives=[{label:'A',content:'Certo'},{label:'B',content:'Errado'}]}render()}else if(modalQ){updateModalQ();modalQ.answer=null;if(t.value==='TF'){modalQ.alternatives=[{label:'A',content:'Certo'},{label:'B',content:'Errado'}]}drawQuestionModal()}}
if((t.id==='draft-image'||t.id==='modal-image')&&t.files[0]){let f=t.files[0];if(!/^image\/(png|jpeg|webp)$/.test(f.type)||f.size>8*1024*1024)return toast('Use imagem PNG, JPEG ou WebP de até 8 MB.');let reader=new FileReader();reader.onload=()=>{if(t.id==='draft-image'&&draft){applyDraftFields();draft.questions[draft.idx].image=reader.result;render()}else if(modalQ){updateModalQ();modalQ.image=reader.result;drawQuestionModal()}};reader.readAsDataURL(f)}
});
let searchTimer;
document.addEventListener('input',e=>{let t=e.target;if(t.id==='bank-search'){filters.search=t.value;bankPage=0;clearTimeout(searchTimer);searchTimer=setTimeout(()=>{if(route!=='bank')return;let pos=t.selectionStart;render();let n=$('#bank-search');n?.focus();n?.setSelectionRange(pos,pos)},300)}else if(t.id==='question-note'&&activeQ()){S.notes[activeQ().id]=t.value;save();$('#note-status').textContent='Anotação atualizada no dispositivo.'}});
document.addEventListener('dragover',e=>{if(e.target.closest('#pdf-drop')){e.preventDefault();$('#pdf-drop')?.classList.add('drag')}});
document.addEventListener('dragleave',e=>{if(e.target.closest('#pdf-drop'))$('#pdf-drop')?.classList.remove('drag')});
document.addEventListener('drop',e=>{if(e.target.closest('#pdf-drop')){e.preventDefault();$('#pdf-drop')?.classList.remove('drag');let f=e.dataTransfer.files[0];if(f&&/\.pdf$/i.test(f.name)){selectedPdfFile=f;$('#pdf-file-label').textContent=f.name}else toast('Selecione um arquivo PDF.')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#modal-root').children.length){closeModal();return}if(route!=='study'||$('#modal-root').children.length||!S.session||e.ctrlKey||e.metaKey||e.altKey||['INPUT','TEXTAREA','SELECT','SUMMARY'].includes(document.activeElement?.tagName))return;if(/^[a-e]$/i.test(e.key)){e.preventDefault();selectAlt(e.key.toUpperCase())}else if(e.key==='Enter'){e.preventDefault();confirmAnswer()}else if(e.key==='ArrowRight'){e.preventDefault();navigateQuestion(S.session.index+1)}else if(e.key==='ArrowLeft'){e.preventDefault();navigateQuestion(S.session.index-1)}});
window.addEventListener('beforeunload',e=>{if(draft&&!draft.busy){e.preventDefault();e.returnValue=''}});
setInterval(updateClock,500);
(async function boot(){ $('#app').innerHTML='<div class="loading"><div><div class="brand-mark">SQ</div>Carregando seu espaço de estudo…</div></div>';try{await sqBoot()}catch(e){console.warn(e);dbOK=false;toast('O navegador bloqueou o armazenamento local. Use Chrome ou Edge em uma janela normal.');render();}})();
