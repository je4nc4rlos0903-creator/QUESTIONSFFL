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
 modal('Banco pronto — PMPE Soldado','<div class="stack"><p class="muted">'+PMPE_CATALOG.length.toLocaleString('pt-BR')+' questões comentadas, incluindo '+AOCP_BANK.length+' adaptações com referência à prova. Os níveis são estimativas pedagógicas, não estatísticas da banca. Não são provas oficiais.</p><div class="row wrap-row">'+btn('Adicionar todas as questões','catalog-add','plus','primary','data-id="all"')+btn('Adicionar 1.200 por assunto','catalog-add','plus','','data-id="expansion"')+btn('Adicionar 540 por nível','catalog-add','plus','','data-id="levels"')+btn('Simulado PMPE','exam-open','timer','primary')+'<a class="btn" href="'+PMPE_EDITAL+'" target="_blank" rel="noopener noreferrer">Consultar edital</a><a class="btn" href="https://www.institutoaocp.org.br/concursos/status/finalizados" target="_blank" rel="noopener noreferrer">Provas anteriores — AOCP</a></div><small>Localize a PMPE nos concursos anteriores da AOCP e baixe os cadernos/gabaritos quando disponíveis; use Importar PDF. O catálogo funciona sem internet após o aplicativo carregar. A edição AOCP 2 dos níveis médio e difícil tem IDs próprios. Ao adicioná-la, as questões anteriores continuam no banco. Repetir a mesma edição não duplica questões.</small>'+legalCatalogPanel()+groups.join('')+'</div>',true);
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
