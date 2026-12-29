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
 modal(t.title+' · '+SERIES_LEVELS[l],S.session?btn('Retomar bloco atual','resume','arrow'):'<div class="stack">'+aocpShortcut(topic,+l)+'<p>Escolha uma faixa ou faça a série inteira. As etapas repetem todas as questões da faixa.</p><label><input type="checkbox" id="series-clock"> Mostrar cronômetro</label>'+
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
