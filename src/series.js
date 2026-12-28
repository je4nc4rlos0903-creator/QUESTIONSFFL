// IDs permanentes. Os catálogos de origem continuam independentes do banco pessoal.
const SERIES_TOPICS=PMPE_TOPICS.filter(t=>!t.id.startsWith('dc'));
const SERIES_PAIRS=new Map(practiceBlocks());
const SERIES_LEVELS=['Fácil','Médio','Difícil'];
function seriesId(topic,l,n){return 'serie13-'+topic+'-'+l+'-'+n}
function seriesMatch(rows,l,n,rng){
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
 return {statement:'Relacione cada item em algarismos romanos ao número correspondente. Use cada número uma vez e assinale a sequência correta.\n\n'+lead+'\n\n'+body,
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
 const facts=rows.map((r,i)=>CF_ROMAN[i]+'. '+r[bit(mask,i)?2:3]);
 const notes=rows.map((r,i)=>CF_ROMAN[i]+' · '+(bit(mask,i)?'Verdadeira. ':'Falsa. Correção — ')+r[0]+' · '+r[1]+'. '+r[2]);
 const changes=cfShuffle(rows.map((_,i)=>1<<i),rng).concat([3]).slice(0,4);
 return {statement:'Considere o texto do diploma indicado e analise as afirmativas.\n\n'+facts.join('\n\n')+'\n\n'+(negative?'Assinale a opção que identifica as INCORRETAS.':'Assinale a sequência de verdadeiro (V) e falso (F).'),
 choices:[mask,...changes.map(x=>mask^x)].map(describe),notes,legalProvision:rows.map(r=>r[0]).join(' • ')};
}
function seriesMath(topic,l,n){
 const a=12+n%10,b=13+Math.floor(n/10),c=2+(n%7),d=3+(n%6);
 let statement,x,reason;
 if(topic==='rl03'){
  const u=a+b-c;
  statement='Na turma de formação, '+a+' alunos praticam corrida, '+b+' praticam natação e '+c+' praticam ambas as modalidades. ';
  if(!l){x=u;statement+='Quantos praticam pelo menos uma delas?';reason=a+' + '+b+' − '+c+' = '+x+'. A soma das duas turmas conta a interseção duas vezes.'}
  if(l===1){x=u-c;statement+='Quantos praticam exatamente uma das duas modalidades?';reason='Some os grupos exclusivos. ('+a+' − '+c+') + ('+b+' − '+c+') = '+x+'. Cada grupo perde a interseção.'}
  if(l===2){x=c;statement='Em uma turma de '+(u+d)+' alunos, '+a+' praticam corrida, '+b+' praticam natação e '+d+' não praticam nenhuma das duas. Quantos praticam as duas modalidades?';reason='A união tem '+(u+d)+' − '+d+' = '+u+' alunos. Na soma '+a+' + '+b+', o excedente sobre '+u+' é a interseção de '+x+' alunos.'}
 }else{
  statement='Um grupo tem '+a+' agentes do turno diurno e '+b+' do noturno, todos distintos e sem sobreposição. ';
  if(!l){x=a*b;statement+='Quantas duplas com uma pessoa de cada turno podem ser formadas?';reason='Para cada escolha do diurno há '+b+' opções no noturno. Pelo princípio multiplicativo, '+a+' × '+b+' = '+x+'.'}
  if(l===1){x=a*(a-1)*b/2;statement+='Quantas comissões de dois agentes diurnos e um noturno, sem cargos distintos, podem ser formadas?';reason='A dupla diurna não tem ordem. Divida por 2 antes de combinar com o noturno. '+a+' × '+(a-1)+' ÷ 2 × '+b+' = '+x+'.'}
  if(l===2){
   x=a*b;const den=(a+b)*(a+b-1)/2;
   statement+='Dois são sorteados uniformemente, sem reposição. Qual é a probabilidade de obter um de cada turno?';
   reason='Há '+den+' pares sem ordem, pois C('+(a+b)+', 2) = '+den+'. Os pares favoráveis são '+a+' × '+b+' = '+x+'. Divida casos favoráveis pelo total.';
   return {statement,choices:[x,x+a,x-b,x+1,x-1].map(v=>v+'/'+den),notes:[reason]};
  }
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
  const r=math?seriesMath(topic,l,n):pack?seriesLaw(rows,l,n,rng):seriesMatch(rows,l,n,rng);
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
 return '<section id="series" class="panel stack"><small>Estudo Reverso · PMPE</small><h2>Treinos por assunto</h2><p>54 assuntos · 16.200 variações autorais. Combine conceitos, resolva problemas e julgue afirmações. Os níveis são estimados e os conceitos do banco reaparecem em novas combinações.</p>'+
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
 const [topic,l,i]=key.split('-'),items=seriesBuild(topic,+l),all=i==='5'?items:items.slice(i*20,i*20+20);
 const owned=new Map(S.questions.map(q=>[q.id,q]));
 const qs=all.map(q=>owned.get(q.id)||q).filter(q=>!learningExcluded(q,S));
 if(!qs.length)return toast('Não há itens válidos nesta faixa.');
 if(qs.length!==all.length&&!confirm('Há itens sinalizados. Resolver os '+qs.length+' disponíveis?'))return;
 return reverseStart(qs,qs[0].topic+' · '+SERIES_LEVELS[l]+' · '+(i==='5'?'1–100':(i*20+1)+'–'+(i*20+20)),!!$('#series-clock')?.checked,false,'serie-'+key);
}
