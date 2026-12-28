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
