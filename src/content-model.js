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
