// One immutable problem per ID. Sets are reserved before wording, across
// difficulty levels, both catalogues and the reverse-study series.
const freshSets=new Map(),freshTemplates=new Map();
function distinctSet(group,rows,count,seed,anchor=-1){
 const used=freshSets.get(group)||new Set();
 freshSets.set(group,used);
 const r=learningSeed(seed);
 for(let attempt=0;attempt<500;attempt++){
  const ids=cfShuffle(rows.map((_,i)=>i).filter(i=>i!==anchor),r).slice(0,count-(anchor>=0?1:0));
  if(anchor>=0)ids.push(anchor);
  const signature=ids.map(i=>rows[i].cue).sort().join('|');
  if(!used.has(signature)&&(!rows[0].ref||new Set(ids.map(i=>rows[i].key)).size===ids.length)){
   used.add(signature);
   return cfShuffle(ids,r).map(i=>rows[i]);
  }
 }
 throw Error('Conjunto esgotado '+group+' '+seed);
}
function freshAnswer(q,task,r){
 const {text,ask,choices,why,meta}=task;
 // Each column is an independent decision. Draw a codebook before
 // assigning its correct row, so frequency does not expose the key.
 let options;
 if(task.matching){
  const answers=choices.map(x=>x[0]);
  const unique=new Set([answers.join(' · ')]);
  // All options are bijections. A repeated label can never rule out a distractor.
  for(let i=0;i<64&&unique.size<5;i++)unique.add(cfShuffle(answers.slice(),r).join(' · '));
  if(unique.size<5)throw Error('Associações insuficientes para '+q.id);
  options=[...unique];
 }else if(choices.length===1){
  options=[choices[0][0],...cfShuffle(choices[0].slice(1),r).slice(0,4)];
 }else if(choices.length===2){
  const a=cfShuffle([1,2],r),b=cfShuffle([1,2],r);
  const pairs=cfShuffle([[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]],r).slice(0,5);
  const first=pairs[0];
  options=pairs.map(pair=>pair.map((x,i)=>choices[i][x===first[i]?0:(i?b:a)[[0,1,2].filter(y=>y!==first[i]).indexOf(x)]]).join(' · '));
 }else{
  const masks=practiceMasks(choices.length,r);
  options=masks.map(m=>choices.map((pair,i)=>pair[((m^masks[0])>>i)&1]).join(' · '));
 }
 const pos=keys.indexOf(q.answer);
 options.splice(pos,0,options.shift());
 const alternatives=options.map((content,i)=>({label:keys[i],content}));
 return rememberWording(q,{...q,...meta,statement:text+'\n\n'+ask,alternatives,
  explanation:'Gabarito '+q.answer+' · '+options[pos]+'\n\n'+why.map((s,i)=>(why.length>1&&labels146[i]?labels146[i]+'. ':'')+s).join('\n\n')});
}
function linkTask(rows,all,theme,r,law=false){
 const reverse=r()<.4&&new Set(rows.map(x=>x.key)).size===rows.length&&rows.every(x=>all.filter(y=>x.key===y.key).length===1);
 const cue=x=>reverse?x.key:x.cue,key=x=>reverse?x.cue:x.key;
 const facts=rows.map(cue);
 const choices=rows.map(x=>[key(x)]);
 const intro=practicePick(['Relacione os elementos','Identifique as correspondências','Associe as referências','Examine os itens em conjunto'],r);
 const text=theme+'\n'+intro+' — '+facts.join(' / ')+'.';
 return {text,matching:true,ask:reverse?'Que situações ou referências se associam, respectivamente, aos itens acima?':'Qual sequência resolve as associações na ordem proposta?',choices,
  why:rows.map(x=>x.cue+' → '+x.key+'. '+x.why),meta:{practiceFactIds:rows.map(x=>x.fact),
  ...(law?{sourceRef:theme+' · '+[...new Set(rows.map(x=>x.ref))].join(' • ')}:{})}};
}
const freshPacks=new Map(PMPE_LEGAL_RULES.map(([code,title,topic,,raw])=>{
 const rules=catalogRows(raw);
 const rows=decisionCards[code].split('|').map((item,i)=>{
  const [cue,key]=item.split('='),[ref,,yes]=rules[i];
  return {cue,key,why:ref+' — '+yes,ref,fact:'law-'+code+'-'+String(i+1).padStart(2,'0')};
 });
 return [code,{code,title,topic,rows}];
}));
function fieldDeck(topic){
 return fieldCues[topic].split('|').map((cue,i)=>{
  const [key,why]=SERIES_PAIRS.get(topic)[i];
  return {cue,key,why,fact:'serie13-'+topic+'-'+i};
 });
}
function charterDeck(t,step){
 const raw=t===9?FIFTH_ONLY:t===10?RIGHTS_RULES:CF_RULES[t].trim().split('\n');
 const skip={2:[1],4:[13,17],10:[43,44,45]}[t]||[];
 return charterCards[t].split('|').map((item,i)=>{
  const [cue,key]=item.split('='),c=cfRule(raw[i].split('|').slice(0,4).join('|'));
  return {cue,key,ref:c.ref,why:c.ref+' — '+c.yes+' '+c.why,fact:t===10?'cf88-art6a16-f'+i:t===9&&i>=22?'cf88-art5-f'+i:'cf88-'+(t===9?1:t)+'-'+i};
 }).filter((_,i)=>!skip.includes(i)&&(t!==10||Math.floor(i/12)===step));
}
// Generate only a short sequence of indexes for each lazy deck. Its
// identity must not depend on which level the student opens first.
const fixedDecks=new Map();
function fixedRows(group,all,l,n,len=100){
 if(!fixedDecks.has(group)){
  const deck=[];
  for(let level=0;level<3;level++)for(let i=0;i<len;i++){
   deck.push(distinctSet(group,all,3+level,group+'/'+level+'/'+i));
  }
  fixedDecks.set(group,deck);
 }
 return fixedDecks.get(group)[len*l+n%len];
}
function reasoningCase(topic,n,l,r){
 const actions='o alarme soa|a equipe retorna|a central liga|o voo atrasa|a prova começa|o portão fecha|a feira termina|a balsa parte|a chuva cessa|o fiscal chega|a sirene falha|o rio sobe|a ponte abre|o túnel fecha|a sala esvazia|o trem para|a escala muda|a ronda acaba|o rádio funciona|o posto abre|o arquivo some|a luz acende|a água baixa|a aula termina|a inscrição vence|a ordem chega|a vaga surge|o barco atraca|a fonte seca|o tráfego para|o motor aquece|o atendimento começa|a licença expira|o voto é contado|a praça lota|a fila anda|o sol nasce|a câmera grava|a sessão termina|o sinal muda|a turma sai'.split('|');
 const i=n%41,j=(i+1+Math.floor(n/41))%41,k=(j+11)%41;
 const [a,b,c]=[i,j,k].map(v=>actions[v]);
 const formulas=['P ∧ Q','P ∨ Q','P → Q','P ↔ Q','¬P ∧ Q','P ∧ ¬Q','¬(P ∨ Q)','¬(P ∧ Q)','Q → P','¬P ∨ Q'];
 const values=(p,q)=>[p&&q,p||q,!p||q,p===q,!p&&q,p&&!q,!(p||q),!(p&&q),!q||p,!p||q];
 if(topic==='rl01'){
  const ps=!!(n%2),qs=!!(n%3),rs=!!(n%5),v=values(ps,qs),index=cfShuffle([0,1,2,3,4,5,6,7,8,9],r).slice(0,3+l);
  const fmt=x=>x?'V':'F';
  const out=index.map((f,h)=>l&&h%2?(l===2?v[f]===rs:!v[f]||rs):v[f]);
  const forms=index.map((f,h)=>l&&h%2?'('+formulas[f]+') '+(l===2?'↔':'→')+' R':formulas[f]);
  return {text:'P = '+a+' ('+fmt(ps)+'), Q = '+b+' ('+fmt(qs)+')'+(l?', R = '+c+' ('+fmt(rs)+')':'')+'.\n'+forms.join(' / '),ask:'Quais são os valores lógicos na ordem apresentada?',choices:out.map(x=>[fmt(x),fmt(!x)]),why:forms.map((s,i)=>s+' resulta em '+fmt(out[i])+'. '+['A conjunção exige ambas verdadeiras.','Basta uma verdadeira na disjunção.','Só V → F é falso.','A equivalência exige valores iguais.','Inverta P antes de aplicar a conjunção.','Inverta Q antes de aplicar a conjunção.','Nenhuma pode ser verdadeira.','Exclui-se o caso de duas verdadeiras.','O antecedente é Q.','É a forma equivalente a P → Q.'][index[i]]+(l&&i%2?' O bloco interno vale '+fmt(v[index[i]])+' e R vale '+fmt(rs)+'.':''))};
 }
 const sentences=['Se '+a+', então '+b,'Se '+b+', então '+c,'Se '+c+', então '+a];
 const neg=x=>'negação de ('+x+')';
 const args=[
  [sentences[0],a,b,'modus ponens','Confirma-se o antecedente e segue o consequente.'],
  [sentences[0],neg(b),neg(a),'modus tollens','A falsidade do consequente exclui o antecedente.'],
  [sentences[0],b,a,'afirmação do consequente','O consequente pode ter outra causa.'],
  [sentences[0],neg(a),neg(b),'negação do antecedente','A implicação não determina o resultado quando a condição falha.'],
  [sentences[0],sentences[1],'se '+a+', então '+c,'silogismo hipotético','O consequente da primeira condicional aciona a segunda.'],
  [a+' ou '+b,neg(b),a,'silogismo disjuntivo','Na disjunção verdadeira, excluir um lado obriga o outro.']
 ];
 const row=practicePick(args,r);
 return {text:'Premissas — '+row[0]+' / '+row[1]+'.\nConclusão proposta — '+row[2]+'.',ask:'Qual esquema caracteriza esse raciocínio?',choices:[[row[3],...args.filter(x=>x!==row).map(x=>x[3])]],why:[row[4]]};
}
function powerTask(n,l,r){
 const step=Math.floor(n/20),m=n%20+20*l;
 const a=5+m%10,b=1+Math.floor(m/10),sen=21+m%13,v=46+(m*3)%9,w=45+Math.floor(m/9);
 const age=[34,35,36,47,69,70,71][m%7],votes=36+Math.floor(m/7),stj=29+m%9;
 const data=[
  ['viagem presidencial de '+a+' dias estendida por mais '+b+' sem retorno',a+b>15,'licença exigida','licença dispensada','Art. 83','O total é '+(a+b)+' dias. O limite sem licença é quinze.'],
  ['ausência do Vice por '+(12+m%8)+' dias',12+m%8>15,'anuência do Congresso necessária','sem necessidade de anuência','Art. 49, III','A exigência também vale para o Vice quando o prazo supera quinze dias.'],
  ['órgão competente para autorizar ausência de vinte dias',true,'Congresso Nacional','Senado isoladamente','Art. 49, III','A competência exclusiva é do Congresso.'],
  ['candidato ao STF com '+age+' anos',age>35&&age<70,'idade admitida','idade fora da faixa','Art. 101','Exigem-se mais de 35 e menos de 70 anos.'],
  ['aprovação de indicado ao STF por '+votes+' dos 81 senadores',votes>=41,'maioria alcançada','quórum insuficiente','Art. 101','A maioria absoluta é de 41.'],
  ['STJ com '+stj+' ministros',stj>=33,'mínimo respeitado','abaixo do mínimo','Art. 104','O mínimo é 33, sem número fixo nesse dispositivo.'],
  ['iniciativa de PEC por '+sen+' dos 81 senadores',sen>=27,'subscrições suficientes','faltam assinaturas','Art. 60, I','Um terço de 81 equivale a 27.'],
  ['PEC com '+v+' e '+w+' votos favoráveis nos turnos do Senado',Math.min(v,w)>=49,'aprovada no Senado','rejeitada no Senado','Art. 60, § 2º','São necessários pelo menos 49 votos em cada turno.'],
  ['iniciativa de PEC por '+(160+m%21)+' dos 513 deputados',160+m%21>=171,'iniciativa válida','adesões insuficientes','Art. 60, I','Um terço de 513 corresponde a 171.']
 ];
 const offices=['Conselho Nacional de Justiça','Conselho Nacional do Ministério Público','Tribunal de Contas da União','Tribunal Superior do Trabalho','Superior Tribunal Militar','Tribunal Regional Eleitoral','Tribunal de Justiça','Ministério Público Federal','Defensoria Pública','Justiça Federal'];
 const office=offices[m%10];
 data.push([office+' no rol do Judiciário',[0,3,4,5,6,9].includes(m%10),'integrante','externo','Art. 92','Consulte o rol de órgãos. O CNJ faz parte da estrutura, diferentemente do CNMP e do TCU.']);
 const venues=['STF','STJ','TST','TSE','STM'],venue=venues[Math.floor(m/10)%5];
 data.push(['jurisdição do '+venue,true,'nacional','só na capital','Art. 92, § 2º','A sede na Capital Federal não restringe a jurisdição.']);
 const ids=[[0,1,2,4,6],[9,10,4,0,6],[3,4,5,8,0],[6,7,8,3,1],[0,4,7,9,5]][step];
 const rows=cfShuffle(ids.slice(0,3+l).map(i=>data[i]),r);
 return {text:'Considere, em conjunto, '+rows.map(x=>x[0]).join(' / ')+'.',ask:'Considerando apenas os requisitos indicados, assinale a sequência correta.',choices:rows.map(x=>x[1]?x.slice(2,4):[x[3],x[2]]),why:rows.map(x=>x[4]+' — '+x[5]),meta:{sourceRef:'CF/88 · '+rows.map(x=>x[4]).join(' • '),practiceFactIds:ids.slice(0,3+l).map(x=>'poderes148-'+x)}};
}
function freshDrill(q,t,l,n){
 const r=learningSeed('148/'+q.id);
 if(typeof t==='number'){
  if(t===11)return freshAnswer(q,powerTask(n,l,r),r);
  if(!charterCards[t])return q;
  const step=t===10?Math.floor(n/20):0,all=charterDeck(t,step);
  const group='charter/'+t+'/'+step;
  const rows=fixedRows(group,all,l,n,t===10?20:100);
  return freshAnswer(q,linkTask(rows,all,'CF/88',r,true),r);
 }
 const base=n<100?l*100+n:n;
 if(t.startsWith('pt'))return freshAnswer(q,readingTask(t,base,l,r),r);
 if(t==='rl01'||t==='rl02')return freshAnswer(q,reasoningCase(t,base,l,r),r);
 if(t==='rl03'||t==='rl04'){
  const next=contextualMath(q,t,l,base%100,keys.indexOf(q.answer),r);
  const names='xilogravura|teatro|esgrima|astronomia|design|programação|violão|história|cartografia|dança|ginástica|xadrez|pintura|fotografia|estatística|inglês|natação|robótica|poesia|física|escrita|cinema|canto|desenho|geologia|música|corrida|literatura|tecnologia|horticultura|capoeira|artesanato|francês|basquete|futsal|geografia|engenharia|matemática|filosofia|biologia|modelagem'.split('|');
  const i=base%41,j=(i+1+Math.floor(base/41))%41;
  const [aa,bb]=['corrida/natação','redes/planilhas','legislação/informática','história/geografia','defesa civil/resgate','português/lógica','rádio/cartografia','ética/cidadania','saúde/prevenção','estatística/álgebra'][base%10].split('/');
  next.statement=next.statement.replaceAll(aa,'@a@').replaceAll(bb,'@b@').replaceAll('@a@',names[i]).replaceAll('@b@',names[j]);
  return next;
 }
 const pack=q.legalPack?freshPacks.get(q.legalPack):[...freshPacks.values()].find(p=>p.topic===t&&t.startsWith('dh'));
 const all=pack?pack.rows:fieldDeck(t),group=pack?'statute/'+pack.code:'field/'+t;
 // Reserve series slots before the first use by the permanent catalogue.
 const slot=fixedRows(group,all,l,n%100);
 const primary=q.legalPack&&!q.seriesTopic?Number(q.id.split('-').at(-1))-1:-1;
 const rows=n<100?slot:distinctSet(group,all,primary<0?4:3+l,q.id,primary);
 const task=linkTask(rows,all,pack?pack.title:q.topic,r,!!pack);
 if(pack){
  const anchor=primary>=0?all[primary]:rows[0];
  task.meta.legalProvision=anchor.ref;
  if(pack.code==='drogas')task.why.push('Considere também o Tema 506 do STF em questões sobre cannabis.');
 }
 return freshAnswer(q,task,r);
}
function refreshCatalog(){
 const counters=new Map();
 for(const q of PMPE_CATALOG){
  if(q.aocpRef)continue;
  const t=q.topicId,n=counters.get(t)||300;
  counters.set(t,n+1);
  const l=Math.max(0,EXAM_LEVELS.indexOf(q.difficulty));
  const old={...q},before=previousCatalog.get(q);
  if(before)rememberWording(before,old);
  const next=freshDrill(old,t,l,n);
  if(!q.legalPack){next.subtopic=q.topic;if(next.sourceRef===old.sourceRef)next.sourceRef=''}
  Object.assign(q,next);
  rememberWording(old,q);
  freshTemplates.set(q.id,q);
 }
}
// Resolve only the built-in IDs in a newly opened session. Do not rewrite
// PDF imports, manual edits, open sessions or a saved exam's printed key.
function refreshSelection(state,ids){
 const selected=new Set(ids),groups=new Map();
 for(const b of state.notebooks||[])if(b.exam)for(const id of b.qids||[])selected.delete(id);
 return state.questions.map(q=>{
  if(!selected.has(q.id)||q.sourceKind!=='catalog'||q.id!==q.catalogId||q.documentId||q.image||state.flags?.[q.id]?.qualityReport?.open)return q;
  let item=freshTemplates.get(q.id);
  if(!item){
   const l=EXAM_LEVELS.indexOf(q.difficulty);
   if(l<0)return q;
   const series=q.id.startsWith('serie13-')&&q.seriesTopic;
   const cf=q.id.startsWith('cf88-')&&q.cfTitle;
   if(!series&&!cf)return q;
   const t=series||(q.id.startsWith('cf88-4-extra-')?11:q.id.startsWith('cf88-art6a16-')?10:cf===2?9:cf-1);
   const key=t+'-'+l;
   if(!groups.has(key))groups.set(key,new Map((series?variedSeries(t,l):variedCfTrack(t,l)).map(x=>[x.id,x])));
   item=groups.get(key).get(q.id);
  }
  return item?exerciseForOwner(q,item):q;
 });
}
