// Only the hand-written adaptations have a record linking to a specific exam.
function aocpLink(code,kind){
 const path=AOCP_BOOKS[code][2];
 return 'https://arquivos.qconcursos.com/prova/arquivo_'+kind+'/'+path+'-'+kind+'.pdf';
}
function aocpBuild(){
 // The original 123 slots must never be reshuffled; printed exams and attempts use those letters.
 const oldCount=123;
 const positions=positionsFor('aocp147',Math.min(oldCount,AOCP_CASES.length)).concat(positionsFor('aocp149/new',Math.max(0,AOCP_CASES.length-oldCount)));
 return AOCP_CASES.map((line,i)=>{
  const [spec,statement,correct,...rest]=line.split('|'),[ref,topicId,grade,art]=spec.split(' ');
  const code=ref.slice(0,2),number=Number(ref.slice(2)),[book,type]=AOCP_BOOKS[code];
  const topic=PMPE_TOPICS.find(t=>t.id===topicId),id='sq-aocp147-'+ref;
  const label=book+(type?' · Tipo '+type:'')+' · Questão '+number;
  const reason=rest.pop(),pos=positions[i];
  cfShuffle(rest,learningSeed(id));rest.splice(pos,0,correct);
  return {id,catalogId:id,aocpRef:ref,number,topicId,topic:topic.title,subject:topic.subject,group:topic.group,
   difficulty:EXAM_LEVELS[+grade],difficultySource:'Estimativa pedagógica',board:'Adaptação autoral · Instituto AOCP',
   sourceRef:'Adaptada de '+label+(art?' • Art. '+art.slice(3):''),sourceUrl:aocpLink(code,'prova'),
   type:'MC',statement,alternatives:rest.map((content,j)=>({label:keys[j],content})),answer:keys[pos],
   explanation:'Gabarito '+keys[pos]+' · '+correct+'\n\n'+reason+'\n\nInspiração · '+label+'. O gabarito acima corresponde à adaptação.',
   classificationLocks:['subject','topic'],practiceFactIds:[id]};
 });
}
const AOCP_ARCHIVE=aocpBuild();
const AOCP_BANK=AOCP_ARCHIVE.filter(q=>typeof aocpRetired!=='function'||!aocpRetired(q));
const aocpActiveBooks=()=>Object.entries(AOCP_BOOKS).filter(([k])=>AOCP_BANK.some(q=>q.aocpRef.startsWith(k)));
function aocpShortcut(topic,grade,section=''){
 const items=AOCP_BANK.filter(q=>q.topicId===topic&&q.difficulty===EXAM_LEVELS[grade]&&aocpSection(q,section));
 return items.length?btn('AOCP · '+items.length+' com fonte','aocp-topic','book','sm','data-id="'+topic+'-'+grade+'-'+section+'"'):'';
}
function aocpSection(q,section){
 if(section==='5')return q.sourceRef.endsWith('Art. 5');
 if(section==='6')return /Art\. (?:[6-9]|1[0-6])$/.test(q.sourceRef);
 return true;
}
const aocpById=new Map(AOCP_ARCHIVE.map(q=>[q.id,q]));
function aocpSource(q){
 const original=aocpById.get(q.id||q.qid);
 if(!original||original.statement!==q.statement||q.answer!==original.answer)return '';
 const code=original.aocpRef.slice(0,2),review=typeof aocpReviewFor==='function'?aocpReviewFor(original.aocpRef):null;
 return '<div class="stack"><small>'+esc(original.sourceRef)+'</small>'+(review?'<small>'+esc(review.reason)+(review.key?' · Resposta original: '+review.key:'')+(aocpRetired(original)?' · Fora dos novos treinos. Histórico preservado.':'')+'</small>':'')+'<div class="row wrap-row">'+
 [['prova','Caderno original ↗'],['gabarito','Gabarito da prova ↗']].map(([k,label])=>'<a target="_blank" rel="noopener noreferrer" class="btn sm" href="'+aocpLink(code,k)+'">'+label+'</a>').join('')+'</div><small>Confira o tipo e o cargo no PDF. As letras da prova original não corrigem a adaptação.</small></div>';
}
function aocpShelf(){
 const done=new Set(S.attempts.filter(a=>typeof a.correct==='boolean').map(a=>a.qid));
 const total=AOCP_BANK.filter(q=>done.has(q.id)).length;
 return '<section class="panel stack" id="aocp-bank"><div class="row between wrap-row"><h2>AOCP · Questões adaptadas</h2>'+tag(total+' / '+AOCP_BANK.length+' resolvidas')+'</div>'+
 '<p>'+AOCP_BANK.length+' adaptações ativas de '+aocpActiveBooks().length+' provas. Cada questão tem referência própria, gabarito independente e comentário. Comece pelas inéditas e consulte o caderno após responder.</p>'+
 (typeof AOCP_REVIEW==='undefined'?'':'<p><small>Acervo consultado: '+Object.keys(AOCP_BOOKS).length+' cadernos. Anuladas e fontes sem conferência suficiente ficam fora dos novos treinos. Histórico e provas já salvas são preservados. No caderno PMPE 2024, a lista publicada de anulações foi conferida separadamente.</small></p>')+
 '<form id="aocp-form" class="stack"><div class="grid two">'+select('Matéria','group','',[['','Todas as matérias'],...PMPE_GROUPS.map(([g])=>[g,g])])+
 select('Dificuldade','level','',[['','Todas'],...SERIES_LEVELS.map((s,i)=>[String(i),s])])+
 select('Prova','book','',[['','Todas as provas'],...aocpActiveBooks().map(([k,v])=>[k,v[0]])])+
 select('Assunto','topic','',[['','Todos os assuntos'],...PMPE_TOPICS.map(t=>[t.id,t.title])])+select('Quantidade','count','10',['5','10','15','20','30','50','100','Todas'])+'</div><div class="row wrap-row"><button type="submit" class="btn primary" '+(S.session?'disabled':'')+'>Resolver adaptações</button><small>Até o limite disponível. Sem preenchimento com itens autorais.</small></div></form>'+
  '<details><summary>Provas usadas e cobertura</summary><div class="stack">'+aocpActiveBooks().map(([k,v])=>'<div class="row between wrap-row"><span>'+esc(v[0])+' · '+AOCP_BANK.filter(q=>q.aocpRef.startsWith(k)).length+'</span><div class="row wrap-row"><a target="_blank" rel="noopener noreferrer" class="btn sm" href="'+aocpLink(k,'prova')+'">Prova ↗</a><a target="_blank" rel="noopener noreferrer" class="btn sm" href="'+aocpLink(k,'gabarito')+'">Gabarito ↗</a></div></div>').join('')+'</div><p>Os demais treinos são autorais e podem retomar os mesmos conceitos. A dificuldade é estimada. Os PDFs externos exigem internet.</p></details>'+
 (typeof AOCP_REVIEW==='undefined'?'':'<details><summary>Acervo pendente de validação · '+(Object.keys(AOCP_BOOKS).length-aocpActiveBooks().length)+' cadernos</summary><div class="stack">'+Object.entries(AOCP_BOOKS).filter(([k])=>!aocpActiveBooks().some(([a])=>a===k)).map(([k,v])=>'<div class="row between wrap-row"><span>'+esc(v[0])+'<br><small>'+esc(AOCP_REVIEW.pendingReasons[k]||'Sem adaptações selecionadas')+'</small></span><div class="row wrap-row"><a target="_blank" rel="noopener noreferrer" class="btn sm" href="'+aocpLink(k,'prova')+'">Prova ↗</a><a target="_blank" rel="noopener noreferrer" class="btn sm" href="'+aocpLink(k,'gabarito')+'">Documento de gabarito ↗</a></div></div>').join('')+'</div><p>Esses itens não são sorteados enquanto a fonte definitiva não for validada. <a target="_blank" rel="noopener noreferrer" href="https://www.institutoaocp.org.br/">Consultar Instituto AOCP ↗</a> · <a target="_blank" rel="noopener noreferrer" href="'+AOCP_REVIEW.pmpeAnnulmentsSource+'">Anulações PMPE 2024 ↗</a></p></details>')+'</section>';
}
function aocpStart(data){
 const owned=new Map(S.questions.map(q=>[q.id,q])),history=attemptHistoryIndex(S.attempts);
 const pool=AOCP_BANK.filter(q=>aocpSection(q,data.section)&&(!data.topic||q.topicId===data.topic)&&(!data.group||q.group===data.group)&&(!data.book||q.aocpRef.startsWith(data.book))&&(data.level===''||q.difficulty===EXAM_LEVELS[+data.level]))
 .filter(q=>{const old=owned.get(q.id);return !old||old.statement===q.statement&&old.answer===q.answer&&JSON.stringify(old.alternatives)===JSON.stringify(q.alternatives)})
 .map(q=>owned.get(q.id)||q).filter(q=>!learningExcluded(q,S));
 if(!pool.length)return toast('Sem adaptações para esses filtros. Tente outra prova ou selecione todas as dificuldades.');
 const count=data.count==='Todas'?pool.length:[5,10,15,20,30,50,100].includes(+data.count)?+data.count:10;
 const list=cfShuffle(pool,Math.random).sort((a,b)=>Number(!!history.get(a.id)?.graded)-Number(!!history.get(b.id)?.graded));
 if(data.shortcut)closeModal();
 return reverseStart(list.slice(0,count),'AOCP · '+(data.group||'Todas as matérias'),false,false,'serie-aocp');
}

// Authorial pool. Format references: PMPE 2024 items 9, 38, 48 and 50.
// No item-level provenance is claimed for this generator.
function boardExercise(previous,rows,l,pos,theme,index){
 const r=learningSeed('147style/'+previous.id),order=cfShuffle(rows.slice(),r);
 const negative=l>0&&r()<.42,labels=labels146.slice(0,order.length);
 const masks=practiceMasks(order.length,r),truth=masks[pos];
 const facts=order.map((row,j)=>{
  const ok=!!(truth&(1<<j)),claim=ok?row.yes:row.no;
  return (row.context?row.context+' ':'')+(row.association?claim:varyRule(claim,r));
 });
 const choices=m=>labels.filter((_,j)=>!!(m&(1<<j))!==negative);
 const format=practicePick(['vf','list','list','vf','vf'],r);
 const vf=format==='vf';
 const render=m=>{
  if(vf)return labels.map((_,j)=>m&(1<<j)?'V':'F').join(' – ');
  const chosen=choices(m);
  return chosen.length===0?'Nenhuma.':chosen.length===order.length?'Todas.':'Apenas '+chosen.join(', ')+'.';
 };
 const prompt=vf?practicePick(['Indique V para verdadeiro e F para falso. Assinale a sequência de cima para baixo.','Julgue cada item e identifique a sequência correta de valores lógicos (V ou F).','Considere cada proposição separadamente e assinale a sequência correspondente (V ou F).'],r):'Assinale a alternativa que reúne todas as assertivas '+(negative?'INCORRETAS':'corretas')+'.';
 const intro=practicePick(['Sobre '+theme+', analise as proposições a seguir.','No que se refere a '+theme+', considere os itens abaixo.','Quanto a '+theme+', examine as afirmações seguintes.','Analise os itens relativos a '+theme+'.','A respeito de '+theme+', avalie cada enunciado.'],r);
 const notes=order.map((row,j)=>labels[j]+' · '+(truth&(1<<j)?'Verdadeira. ':'Falsa. ')+(row.ref?row.ref+' · ':'')+row.yes+' '+row.why);
 const statement=[intro,...facts.map((f,j)=>labels[j]+'. '+f),prompt].join('\n\n');
 const alternatives=masks.map((m,i)=>({label:keys[i],content:render(m)}));
 const explanation='Gabarito '+keys[pos]+' · '+render(truth)+'\n\n'+notes.join('\n\n');
 return rememberWording(previous,{...previous,statement,alternatives,answer:keys[pos],explanation,cfMode:vf?'V ou F':negative?'Incorretas':'Corretas'});
}
function boardCatalog(){
 // Standalone exercises keep the item and key together, including numeric answers.
 for(const q of PMPE_CATALOG){
  if(previousCatalog.has(q))continue;
  const r=learningSeed('catalog147/'+q.id);
  const old={...q},good=q.alternatives.find(x=>x.label===q.answer).content;
  const options=cfShuffle(q.alternatives.map(a=>a.content),r);
  q.answer=keys[options.indexOf(good)];
  q.alternatives=options.map((content,i)=>({label:keys[i],content}));
  previousCatalog.set(q,old);
  if(q.id.startsWith('sq-pmpe26-extra-')){
   const data=SERIES_PAIRS.get(q.topicId),idx=Number(q.id.split('-').at(-2))-1;
   const [term,description]=data[idx];
   q.statement=q.id.endsWith('-a')?'Considere esta descrição em '+q.topic+': “'+description+'”. Qual conceito a identifica?':'No estudo de '+q.topic+', a que corresponde a expressão “'+term+'”?';
  }
 }
}
prepareClassified();
boardCatalog();
PMPE_CATALOG.unshift(...AOCP_BANK);
if(typeof refreshCatalog==='function')refreshCatalog();
