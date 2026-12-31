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
  const [cue,key]=item.split('='),[ref,,yes,no]=rules[i];
  return {cue,key,yes,no,why:ref+' — '+yes,ref,fact:'law-'+code+'-'+String(i+1).padStart(2,'0')};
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
  return {cue,key,yes:c.yes,no:c.no,ref:c.ref,why:c.ref+' — '+c.yes+' '+c.why,fact:t===10?'cf88-art6a16-f'+i:t===9&&i>=22?'cf88-art5-f'+i:'cf88-'+(t===9?1:t)+'-'+i};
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
  return {forms,out,text:'P = '+a+' ('+fmt(ps)+'), Q = '+b+' ('+fmt(qs)+')'+(l?', R = '+c+' ('+fmt(rs)+')':'')+'.\n'+forms.join(' / '),ask:'Quais são os valores lógicos na ordem apresentada?',choices:out.map(x=>[fmt(x),fmt(!x)]),why:forms.map((s,i)=>s+' resulta em '+fmt(out[i])+'. '+['A conjunção exige ambas verdadeiras.','Basta uma verdadeira na disjunção.','Só V → F é falso.','A equivalência exige valores iguais.','Inverta P antes de aplicar a conjunção.','Inverta Q antes de aplicar a conjunção.','Nenhuma pode ser verdadeira.','Exclui-se o caso de duas verdadeiras.','O antecedente é Q.','É a forma equivalente a P → Q.'][index[i]]+(l&&i%2?' O bloco interno vale '+fmt(v[index[i]])+' e R vale '+fmt(rs)+'.':''))};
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
 return {argument:row,text:'Premissas — '+row[0]+' / '+row[1]+'.\nConclusão proposta — '+row[2]+'.',ask:'Qual esquema caracteriza esse raciocínio?',choices:[[row[3],...args.filter(x=>x!==row).map(x=>x[3])]],why:[row[4]]};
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
 const claims=[
  'Em viagem contínua ao exterior de '+a+' dias, prorrogada por mais '+b+', o Presidente precisa de licença do Congresso para esse período total.',
  'O Vice-Presidente precisa de licença do Congresso para ausentar-se do País por '+(12+m%8)+' dias.',
  'A autorização para que o Presidente se ausente do Brasil por vinte dias compete ao Congresso Nacional.',
  'Um brasileiro nato com '+age+' anos atende ao requisito etário para ser nomeado ministro do STF.',
  'Na sabatina de um indicado ao STF, '+votes+' votos favoráveis entre os 81 senadores bastam para a aprovação quanto ao quórum.',
  'Com '+stj+' ministros, o STJ atende ao número mínimo previsto na Constituição.',
  'Uma proposta de emenda subscrita por '+sen+' dos 81 senadores atende ao mínimo de assinaturas para iniciativa parlamentar no Senado.',
  'Quanto ao quórum em cada turno, uma PEC que receba '+v+' votos favoráveis no primeiro turno e '+w+' no segundo cumpre a exigência constitucional no Senado.',
  'A assinatura de '+(160+m%21)+' dos 513 deputados basta para apresentar uma PEC por iniciativa da Câmara.',
  'O órgão denominado '+office+' integra o Poder Judiciário.',
  'A jurisdição do '+venue+' abrange todo o território nacional.'
 ];
 const judgments=rows.map(x=>({text:claims[data.indexOf(x)],valid:x[1],why:x[4]+' — '+x[5]}));
 return {judgments,text:'Considere, em conjunto, '+rows.map(x=>x[0]).join(' / ')+'.',ask:'Considerando apenas os requisitos indicados, assinale a sequência correta.',choices:rows.map(x=>x[1]?x.slice(2,4):[x[3],x[2]]),why:rows.map(x=>x[4]+' — '+x[5]),meta:{sourceRef:'CF/88 · '+rows.map(x=>x[4]).join(' • '),practiceFactIds:ids.slice(0,3+l).map(x=>'poderes148-'+x)}};
}
function freshDrill(q,t,l,n){
 const r=learningSeed('148/'+q.id);
 if(typeof t==='number'){
  if(t===11){
   const task=powerTask(n,l,r);
   return fixedJudgments(freshAnswer(q,task,r),'À luz da Constituição Federal,',task.judgments);
  }
  if(!charterCards[t])return q;
  const step=t===10?Math.floor(n/20):0,all=charterDeck(t,step);
  const group='charter/'+t+'/'+step;
  const rows=fixedRows(group,all,l,n,t===10?20:100);
  const prior=freshAnswer(q,linkTask(rows,all,'CF/88',r,true),r);
  return examSet(prior,'À luz da Constituição Federal de 1988,',rows,n);
 }
 const base=n<100?l*100+n:n;
 if(t.startsWith('pt')){
  const task=readingTask(t,base,l,r),prior=freshAnswer(q,task,r);
  return task.meta?.practiceFactIds?wordExam(prior,t,base,task):prior;
 }
 if(t==='rl01'||t==='rl02'){
  const task=reasoningCase(t,base,l,r),prior=freshAnswer(q,task,r);
  if(t==='rl01'){
   const intro='Considere as proposições e seus respectivos valores lógicos.\n'+task.text.split('\n')[0].replaceAll(', Q =','\nQ =').replaceAll(', R =','\nR =')+'\n';
   return fixedJudgments(prior,intro,task.forms.map((text,i)=>({text,valid:task.out[i],why:task.why[i]})));
  }
  const [a,b,c]=task.argument;
  const sentence=x=>x[0].toUpperCase()+x.slice(1)+'.';
  const text='Considere as duas premissas a seguir.\nI. '+sentence(a)+'\nII. '+sentence(b)+'\nA partir delas, concluiu-se que '+c+'.\n\nAssinale a alternativa que identifica a estrutura do argumento.';
  return rememberWording(prior,{...prior,statement:text});
 }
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
 const previous=freshAnswer(q,task,r);
 return Object.hasOwn(dhScope,t)?dhExam(previous,t,l,n,rows,all):subjectExam(previous,t,n,rows,pack);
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
  const prior=oldWordings.get(next)||old;
  if(prior!==old&&!q.legalPack){
   prior.subtopic=q.topic;
   if(prior.sourceRef===old.sourceRef)prior.sourceRef='';
  }
  Object.assign(q,next);
  rememberWording(prior,q);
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

// Treino autoral. A primeira faixa trabalha a distinção que decide cada caso.
// Formato: enunciado | solução | quatro distratores | comentário.
const dhIntroCases=catalogRows(`
Um posto de atendimento recusa auxílio a uma vítima de violência porque ela é estrangeira e está em trânsito pelo Brasil. Ao sustentar que a proteção decorre da condição humana, independentemente da nacionalidade, a defensoria invoca qual característica dos direitos humanos?|Universalidade.|Historicidade.|Irrenunciabilidade.|Indivisibilidade.|Imprescritibilidade.|A pergunta é quem tem direitos. Basta ser pessoa. A historicidade trata da formação dos direitos no tempo, e a indivisibilidade, da proteção conjunta das diferentes categorias.
Em um contrato, uma empresa oferece pagamento adicional ao empregado em troca da transferência definitiva da titularidade de seus direitos humanos à contratante. A impossibilidade de realizar essa transferência decorre, especificamente, da|inalienabilidade.|indivisibilidade.|interdependência.|historicidade.|universalidade.|O detalhe decisivo é a transferência para outra pessoa em troca de dinheiro. Alienar significa transferir a titularidade. Se o trabalhador simplesmente declarasse abrir mão dela, a questão seria de irrenunciabilidade.
Um governo sustenta que, por assegurar eleições periódicas e liberdade de opinião, pode deixar de reconhecer os direitos sociais como parte da proteção dos direitos humanos. Qual característica se opõe diretamente a essa divisão?|Indivisibilidade.|Imprescritibilidade.|Inalienabilidade.|Historicidade.|Irrenunciabilidade.|O governo separou duas categorias para descartar uma delas. A indivisibilidade impede esse recorte. Já a interdependência explica como o exercício de um direito influencia o de outro.
Uma campanha de alfabetização ampliou a capacidade dos moradores de compreender propostas eleitorais e participar das decisões da comunidade. O efeito do exercício de um direito sobre o exercício de outro exemplifica a|interdependência.|inalienabilidade.|irrenunciabilidade.|imprescritibilidade.|historicidade.|A educação favoreceu a participação política. O enunciado mostra uma relação de apoio entre os direitos. Se discutisse a impossibilidade de separar categorias, o foco seria a indivisibilidade.
Ao estudar a ampliação da proteção à privacidade diante do surgimento de novas tecnologias, uma aluna percebe que as demandas sociais de cada época influenciam o reconhecimento dos direitos. A característica destacada é a|historicidade.|universalidade.|indivisibilidade.|inalienabilidade.|irrenunciabilidade.|Compare os momentos históricos. Uma nova realidade trouxe desafios que modificaram a forma de proteger a privacidade. A universalidade responde a quem se destina a proteção.
Antes de ingressar em um abrigo, um homem é convidado a assinar uma declaração pela qual abre mão, de forma permanente, de sua condição de titular de direitos humanos. Qual atributo impede que a declaração produza esse efeito?|Irrenunciabilidade.|Interdependência.|Historicidade.|Imprescritibilidade.|Indivisibilidade.|A declaração tenta extinguir a titularidade pela vontade do próprio titular. Deixar de exercer uma faculdade em determinada ocasião é diferente de abdicar para sempre de um direito humano.
Uma pessoa deixou de manifestar sua opinião em público por muitos anos. Ao tentar fazê-lo, ouviu que havia perdido a titularidade dessa liberdade pelo prolongado desuso. Qual característica afasta esse argumento?|Imprescritibilidade.|Interdependência.|Indivisibilidade.|Historicidade.|Inalienabilidade.|O fator apontado foi a passagem do tempo. O desuso não extingue a titularidade da liberdade. Isso não torna automaticamente imprescritível toda pretensão de indenização por uma violação.
Ao organizar o atendimento de uma ocorrência, um policial preserva a integridade do suspeito mesmo depois de saber que ele já cumpriu pena por crime grave. O fundamento que reconhece valor próprio a cada pessoa, independentemente de sua conduta, é a|dignidade da pessoa humana.|soberania popular.|autonomia da vontade.|reserva legal.|segurança jurídica.|O passado do suspeito não reduz seu valor como pessoa. Uma condenação pode restringir direitos nos limites legais, mas não elimina a dignidade.
Uma repartição exige que todos os requerimentos sejam apresentados em papel impresso, inclusive por pessoas cegas. Para garantir acesso em condições equivalentes, passa a oferecer formatos acessíveis. Essa providência concretiza a|igualdade material.|igualdade restrita à aplicação uniforme da regra.|neutralidade estatal diante de barreiras de acesso.|prevalência dos direitos políticos.|autonomia das partes.|A exigência era igual na forma, mas criava uma barreira concreta. A adaptação permite que as pessoas usufruam do serviço em condições equivalentes.
Um município criou, por lei, um serviço de proteção às vítimas. Dois anos depois, o serviço continua sem equipe, telefone ou local de atendimento. Qual aspecto da proteção dos direitos humanos é diretamente comprometido pela distância entre a previsão normativa e sua realização prática?|Efetividade.|Historicidade.|Inalienabilidade.|Universalidade.|Indivisibilidade.|A norma existe. Falta o mecanismo que permite à vítima obter a proteção prevista. A efetividade diz respeito ao resultado concreto da garantia.
A respeito da distinção terminológica usual entre direitos humanos e direitos fundamentais, assinale a alternativa correta.|Uma mesma garantia pode receber proteção internacional e também estar positivada na Constituição de um Estado.|A inclusão de um direito em tratado elimina sua condição de direito fundamental interno.|A expressão direitos humanos designa exclusivamente os direitos previstos em constituições nacionais.|O reconhecimento constitucional depende de prévia previsão em tratado internacional.|Direitos fundamentais dizem respeito às liberdades civis, e direitos humanos, às prestações sociais.|A distinção usual considera o plano de reconhecimento. A liberdade de expressão, por exemplo, pode constar simultaneamente de uma constituição e de um instrumento internacional.
Durante uma aula, afirmou-se que a universalidade dos direitos humanos obriga todos os países a adotar instituições idênticas. Sobre essa afirmação, assinale a alternativa correta.|A universalidade diz respeito à titularidade dos direitos e admite diferentes formas de implementação que respeitem a proteção devida.|A afirmação procede porque a universalidade exige uma única organização judiciária.|A universalidade alcança apenas quem possui cidadania reconhecida por um Estado.|A proteção universal depende de reciprocidade entre os países de origem e de residência.|A diversidade cultural permite excluir grupos locais da condição de titulares de direitos humanos.|Proteção de todas as pessoas não significa uniformidade das instituições. As particularidades locais não justificam retirar a proteção de um grupo.
Em relação ao exercício dos direitos humanos, assinale a alternativa INCORRETA.|A decisão de não participar de uma reunião extingue a titularidade do direito de reunião.|A ausência em uma manifestação pode decorrer de escolha pessoal.|O exercício de uma liberdade pode exigir medidas de proteção por parte do Estado.|A liberdade de reunião pode coexistir com o direito de quem prefere não participar.|A decisão de participar de uma reunião futura não depende de comparecimento a reuniões anteriores.|O comando pede o erro. A pessoa pode escolher quando exercer a liberdade. A escolha feita em um episódio não elimina o direito nos episódios seguintes.
Uma autoridade afirma que toda restrição à liberdade de locomoção constitui, por si só, violação de direitos humanos. Considerando a prisão regularmente determinada por autoridade judicial competente, assinale a alternativa correta.|O exercício da liberdade pode sofrer restrições juridicamente admitidas, observadas as garantias aplicáveis.|A prisão regular suspende a personalidade jurídica do preso.|A restrição da liberdade de locomoção depende da renúncia do preso à sua titularidade.|A custódia transfere ao Estado a titularidade dos direitos da pessoa presa.|O reconhecimento da liberdade como direito humano impede a execução de pena privativa de liberdade.|A custódia válida limita a locomoção, sem retirar a condição de pessoa. Essa possibilidade de restrição não se estende à proibição de tortura.
Uma vítima comunica ameaças concretas de um particular. Embora disponha de meios legais para agir, o órgão competente ignora o risco conhecido. Qual dever estatal está diretamente em discussão?|Proteger a pessoa contra violações praticadas por terceiros.|Abster-se de censurar manifestações políticas.|Deixar ao particular a escolha das medidas coercitivas.|Transferir à vítima a investigação do fato.|Condicionar a proteção à condenação definitiva do autor.|O agressor é um terceiro. A discussão recai sobre as medidas razoáveis de prevenção que cabiam ao Estado. O dever de respeito, por sua vez, exige que seus próprios agentes não violem direitos.
Um agente público impede, sem fundamento jurídico, a divulgação de uma crítica à administração. Para fazer cessar a violação, basta que o próprio agente interrompa a interferência indevida. Qual obrigação estatal foi descumprida de forma imediata?|Respeitar os direitos humanos.|Promover a educação em direitos humanos.|Regulamentar a atuação de empresas privadas.|Ampliar a rede de serviços públicos.|Proteger a população contra atos de terceiros.|A interferência partiu do próprio Estado. Respeitar a liberdade exige abster-se de censura indevida. A proteção contra terceiros pressupõe outra origem para a ameaça.
Em um processo seletivo público, candidatos com a mesma qualificação recebem pontuações diferentes exclusivamente em razão de sua origem étnica, sem finalidade reparatória ou fundamento legítimo. A proibição dessa conduta decorre diretamente do princípio da|não discriminação.|anterioridade penal.|livre iniciativa.|autodeterminação dos povos.|presunção de inocência.|O critério usado para prejudicar o candidato é a origem étnica. A distinção injustificada compromete a igualdade de acesso. A questão não trata de medidas de inclusão destinadas a superar uma desvantagem.
Afirmar que os direitos humanos possuem caráter histórico significa reconhecer que|sua formulação acompanha transformações sociais e reivindicações surgidas em diferentes períodos.|a passagem do tempo retira a titularidade de direitos pouco exercidos.|cada nova garantia torna dispensáveis as anteriores.|a proteção jurídica se restringe às pessoas que participaram das lutas pelo seu reconhecimento.|a existência de um costume antigo basta para legitimar restrições a direitos humanos.|A formação histórica diz respeito ao processo de reconhecimento dos direitos. Ela não implica perda pelo tempo, substituição de gerações ou validação automática de costumes.
Em uma unidade de custódia, a direção alega que a superlotação permite submeter presos a tratamento degradante. De acordo com a proteção da dignidade humana, assinale a alternativa correta.|As dificuldades da unidade não afastam a proibição de tratamento degradante.|A proibição alcança somente presos que ainda aguardam julgamento.|O tratamento é admitido quando aplicado igualmente a todos os custodiados.|A gravidade da infração pode dispensar a autoridade de respeitar a integridade moral do condenado.|A direção pode autorizar o tratamento mediante ato administrativo fundamentado.|A restrição de liberdade não autoriza tratamento degradante. Nem a falta de estrutura nem uma ordem interna afastam a obrigação de respeitar a integridade da pessoa custodiada.
Uma comunidade sem transporte acessível enfrenta dificuldades para chegar à escola, aos postos de saúde e aos locais de votação. À luz da teoria geral dos direitos humanos, qual conclusão melhor explica os efeitos de uma política de mobilidade nessa comunidade?|A garantia de acesso ao transporte pode favorecer a realização simultânea de direitos sociais e políticos.|A política de transporte substitui a obrigação de oferecer serviços de saúde.|A classificação dos direitos por dimensões impede que uma medida alcance mais de uma categoria.|A participação eleitoral perde sua natureza política quando depende de uma prestação estatal.|A ampliação do acesso à escola torna dispensável a proteção da liberdade de locomoção.|O caso mostra interdependência. Uma medida de mobilidade remove barreiras que atingem várias garantias sem substituir nenhuma delas.
`);
// Pares independentes por conceito. A coluna falsa explora um erro de conteúdo.
const dhClaims={
 dh01:catalogRows(`
A ausência de nacionalidade não afasta a condição de titular de direitos humanos.|O reconhecimento dos direitos humanos de um estrangeiro depende de reciprocidade entre os Estados.
O reconhecimento das liberdades políticas não dispensa a proteção dos direitos sociais.|A indivisibilidade permite privilegiar as liberdades civis em prejuízo do reconhecimento dos direitos sociais.
O acesso à informação pode ser decisivo para o exercício do direito de participar da vida política.|A interdependência exige que o exercício de cada direito seja analisado sem considerar os demais.
A ampliação das garantias diante de novas formas de violação ilustra a historicidade.|A historicidade impede o reconhecimento de direitos que não constavam dos primeiros documentos de proteção.
A cessão de um crédito indenizatório não se confunde com a venda da titularidade de um direito humano.|O pagamento de preço justo permite que a pessoa transfira sua dignidade ao adquirente.
A escolha de não exercer uma liberdade em certa ocasião é compatível com a irrenunciabilidade.|A renúncia definitiva à condição de titular de direitos humanos é válida quando feita por instrumento público.
A adoção de medidas de acessibilidade pode concretizar a igualdade material.|A igualdade material exige a manutenção de procedimentos idênticos mesmo diante de barreiras de acessibilidade.
A origem nacional não justifica a exclusão de uma pessoa da proteção contra tortura.|A proibição de discriminação impede medidas destinadas a corrigir desigualdades de fato.
A pessoa condenada conserva sua dignidade durante o cumprimento da pena.|A dignidade da pessoa presa passa a depender de sua classificação disciplinar.
A instalação de um serviço que torna acessível uma proteção prevista em lei contribui para sua efetividade.|A mera publicação de uma norma comprova a efetividade da proteção, ainda que seus destinatários não consigam acessá-la.
`),
 dh02:catalogRows(`
A proteção contra prisões arbitrárias é exemplo de direito de primeira dimensão.|A liberdade de expressão integra a segunda dimensão por exigir proteção estatal.
A garantia de condições dignas de trabalho é tradicionalmente vinculada à segunda dimensão.|A proteção social do trabalhador pertence à terceira dimensão porque alcança uma coletividade profissional.
O direito ao meio ambiente ecologicamente equilibrado ilustra os direitos de solidariedade.|O direito à paz é classificado na primeira dimensão por envolver a liberdade dos povos.
A Magna Carta inglesa limitou o exercício do poder real em contexto medieval.|A Magna Carta de 1215 instituiu o sufrágio universal na Inglaterra.
A Declaração de Direitos inglesa de 1689 fortaleceu o Parlamento perante a Coroa.|A Declaração de Direitos inglesa de 1689 autorizou a Coroa a suspender leis sem anuência parlamentar.
A declaração francesa de 1789 consagrou a liberdade e a igualdade em direitos.|A declaração francesa de 1789 teve como núcleo a regulamentação da jornada industrial e da previdência social.
A Constituição mexicana de 1917 é um marco da incorporação constitucional de direitos trabalhistas.|A Constituição mexicana de 1917 seguiu o modelo liberal de exclusão das relações de trabalho do texto constitucional.
A Assembleia Geral das Nações Unidas aprovou a Declaração Universal no contexto posterior à Segunda Guerra Mundial.|A Declaração Universal foi adotada como tratado pela Sociedade das Nações após a Primeira Guerra Mundial.
A Conferência de Viena de 1993 reafirmou a necessidade de tratar os direitos humanos de forma integrada.|A Conferência de Viena de 1993 estabeleceu a primazia permanente dos direitos políticos sobre os sociais.
A expressão dimensões evidencia a convivência entre liberdades clássicas e novas demandas de proteção.|O reconhecimento dos direitos de solidariedade substituiu as garantias próprias da segunda dimensão.
`),
 dh03:catalogRows(`
Um tratado de direitos humanos aprovado em dois turnos em cada Casa do Congresso, por três quintos dos respectivos membros, equivale a emenda constitucional.|A votação em dois turnos por três quintos dos membros do Congresso em sessão conjunta satisfaz o rito do art. 5º, § 3º, da Constituição.
Segundo o STF, um tratado de direitos humanos incorporado pelo rito comum prevalece sobre lei ordinária conflitante.|Segundo o STF, uma lei ordinária posterior afasta, pelo critério cronológico, tratado de direitos humanos de natureza supralegal.
Em tratado sujeito a ratificação, a assinatura não se confunde com a manifestação definitiva do consentimento estatal.|A assinatura de tratado sujeito a ratificação dispensa o ato internacional de ratificação.
Compete ao Congresso deliberar sobre tratados que acarretem encargos ou compromissos gravosos ao patrimônio nacional.|O Senado, isoladamente, exerce a competência prevista no art. 49, I, da Constituição para resolver sobre tratados gravosos.
A ratificação é uma forma de manifestação do consentimento do Estado em obrigar-se internacionalmente.|A ratificação de um tratado pelo Brasil é praticada pelo Congresso mediante decreto legislativo.
Na prática brasileira, o decreto presidencial de promulgação dá publicidade ao tratado e determina seu cumprimento interno.|O decreto de promulgação interna constitui a votação parlamentar exigida para aprovar o texto do tratado.
A Convenção sobre os Direitos das Pessoas com Deficiência foi aprovada no Brasil pelo rito de equivalência a emenda constitucional.|A Convenção sobre os Direitos das Pessoas com Deficiência foi incorporada no Brasil com a mesma hierarquia de uma lei ordinária.
O controle de convencionalidade permite confrontar normas internas com tratados de direitos humanos aplicáveis.|O controle de convencionalidade tem como parâmetro exclusivo o texto da Constituição Federal.
O catálogo de direitos expressos na Constituição brasileira admite a inclusão de direitos decorrentes de tratados dos quais o Brasil seja parte.|O art. 5º, § 2º, da Constituição confere automaticamente a todo tratado a equivalência formal a emenda constitucional.
O princípio pacta sunt servanda exige o cumprimento de boa-fé dos tratados em vigor.|A alteração da legislação interna libera o Estado, por si só, das obrigações internacionais anteriormente assumidas.
`)};
const dhScope={
 dh01:'a teoria geral dos direitos humanos',
 dh02:'a evolução histórica e as dimensões dos direitos humanos',
 dh03:'os tratados internacionais de direitos humanos no Brasil',
 dh04:'a Declaração Universal dos Direitos Humanos',
 dh05:'a Convenção Americana sobre Direitos Humanos (Pacto de São José da Costa Rica)'
};
const dhLaws=new Map(PMPE_LEGAL_RULES.filter(x=>['dh04','dh05'].includes(x[2])).map(x=>[x[2],catalogRows(x[4])]));
function dhExam(old,t,l,n,rows,all){
 const r=learningSeed('dh15/'+old.id),pos=keys.indexOf(old.answer);
 function make(statement,correct,others,reason){
  const options=cfShuffle(others,r);
  options.splice(pos,0,correct);
  return rememberWording(old,{...old,statement,alternatives:options.map((content,i)=>({label:keys[i],content})),
   explanation:'Gabarito '+old.answer+' · '+correct+'\n\n'+reason});
 }
 const direct=t==='dh01'?dhIntroCases:dhCases[t];
 if(!l&&n<direct.length){
  const [stem,answer,...rest]=direct[n],why=rest.pop();
  const item=make(stem,answer,rest,why);
  item.practiceFactIds=['case-'+t+'-'+n];
  if(dhLaws.has(t)){
   item.legalProvision=why.match(/^Art[.] [0-9.]+/)[0].replace(/[.]$/,'');
   item.sourceRef=old.topic+' · '+item.legalProvision;
  }
  return item;
 }
 const law=dhLaws.get(t),theme=dhScope[t];
 const facts=rows.map(row=>{
  const i=all.findIndex(x=>x.fact===row.fact);
  if(law){
   const [ref,,yes,no]=law[i];
   return {yes,no:l?dhLimits[t][i]:no,why:ref+' — '+yes};
  }
  const [yes,no]=dhClaims[t][i];
  return {yes,no,why:row.key+' — '+row.why};
 });
 // Alternate Roman-numeral judgements and true/false sequences.
 const sequence=n%3===1;
 const values=practiceMasks(rows.length,r);
 if(!sequence&&values.includes(0))values[values.indexOf(0)]=cfShuffle(Array.from({length:(1<<rows.length)-1},(_,i)=>i+1).filter(i=>!values.includes(i)),r)[0];
 const bits=m=>facts.map((_,i)=>!!(m&(1<<i)));
 const format=m=>{
  const marks=bits(m);
  if(sequence)return marks.map(v=>v?'V':'F').join(' – ')+'.';
  const ids=labels146.slice(0,marks.length).filter((_,i)=>marks[i]);
  if(ids.length===marks.length)return ids.slice(0,-1).join(', ')+' e '+ids.at(-1)+'.';
  return 'Apenas '+(ids.length===1?ids[0]:ids.slice(0,-1).join(', ')+' e '+ids.at(-1))+'.';
 };
 const truth=bits(values[0]);
 const head=sequence?'Considerando '+theme+', informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir.':'Sobre '+theme+', analise as assertivas a seguir.';
 const body=facts.map((f,i)=>(sequence?'(   ) ':labels146[i]+'. ')+(truth[i]?f.yes:f.no)).join('\n');
 const ask=sequence?'Assinale a alternativa que apresenta a sequência correta, de cima para baixo.':'Assinale a alternativa que aponta as assertivas corretas.';
 const why=facts.map((f,i)=>(sequence?(i+1)+'ª afirmação':labels146[i])+' — '+(truth[i]?'Verdadeira. ':'Falsa. ')+f.why).join('\n\n');
 return make(head+'\n'+body+'\n\n'+ask,format(values[0]),values.slice(1).map(format),why);
}
// Situações de aplicação distribuídas ao longo das faixas de vinte questões.
const dhCases={
dh02:catalogRows(`
Um jornalista pede proteção contra a censura prévia de um editorial. Na classificação histórica das dimensões dos direitos humanos, qual outro direito pertence à mesma dimensão da liberdade invocada?|Direito de votar.|Direito à saúde.|Direito ao desenvolvimento.|Direito ao meio ambiente equilibrado.|Direito à previdência social.|Voto e expressão integram a primeira dimensão. Saúde e previdência são direitos sociais. Desenvolvimento e proteção ambiental exemplificam a solidariedade.
Após anos de jornadas excessivas, trabalhadores reivindicam descanso remunerado e limites ao tempo de trabalho. A qual valor se associa a dimensão histórica dessas reivindicações?|Igualdade material.|Soberania territorial.|Livre circulação de capitais.|Autonomia política dos povos.|Liberdade negativa de manifestação.|Direitos trabalhistas integram a segunda dimensão. A proteção busca reduzir desigualdades concretas na relação de trabalho.
A poluição de uma bacia hidrográfica atinge moradores de vários municípios e ameaça as gerações futuras. Na divisão clássica em três dimensões, o direito ao equilíbrio ambiental é classificado como|direito de terceira dimensão, ligado à solidariedade.|direito de segunda dimensão, por depender de fiscalização.|liberdade individual de primeira dimensão, por proteger cada morador.|direito político de primeira dimensão, por envolver municípios.|direito trabalhista de segunda dimensão, pela existência de atividade industrial.|A titularidade difusa e a proteção de gerações futuras revelam o interesse coletivo. O fato de a tutela exigir atuação estatal não basta para classificá-la como direito de segunda dimensão.
Em uma exposição, um documento inglês de 1215 é apresentado como antecedente das garantias contra o exercício arbitrário do poder real. A qual documento a descrição se refere?|Magna Carta.|Petição de Direitos.|Habeas Corpus Act.|Bill of Rights inglês.|Declaração de Direitos da Virgínia.|O contexto é a Inglaterra medieval do rei João. Os três outros diplomas ingleses citados são do século XVII, e a declaração da Virgínia é de 1776.
Após a Revolução Gloriosa, um diploma inglês reforçou as prerrogativas do Parlamento e restringiu a possibilidade de a Coroa suspender leis. Assinale a alternativa que identifica esse diploma.|Bill of Rights de 1689.|Magna Carta de 1215.|Declaração de Direitos da Virgínia.|Constituição de Weimar.|Declaração dos Direitos do Homem e do Cidadão.|A referência ao Parlamento e à Revolução Gloriosa situa o episódio na Inglaterra do fim do século XVII. A Magna Carta também limitou a Coroa, mas em outro contexto.
Um professor descreveu um documento aprovado na França revolucionária que afirmou a liberdade e a igualdade em direitos em oposição aos privilégios de nascimento. Assinale o documento correspondente.|Declaração dos Direitos do Homem e do Cidadão.|Declaração Universal dos Direitos Humanos.|Declaração de Viena e Programa de Ação.|Convenção Europeia dos Direitos Humanos.|Declaração Americana dos Direitos e Deveres do Homem.|O marco francês é de 1789. A Declaração Universal e a Americana são de 1948, em contexto de proteção internacional.
Na América Latina, qual texto constitucional de 1917 se destacou pela inclusão de garantias trabalhistas e pela disciplina da questão agrária?|Constituição mexicana.|Constituição brasileira.|Constituição argentina.|Constituição chilena.|Constituição uruguaia.|O marco do constitucionalismo social é mexicano. A Constituição alemã de Weimar, também lembrada nesse tema, veio em 1919.
Qual órgão adotou, em 1948, a Declaração Universal dos Direitos Humanos?|Assembleia Geral das Nações Unidas.|Conselho de Segurança das Nações Unidas.|Corte Internacional de Justiça.|Assembleia Geral da Organização dos Estados Americanos.|Comissão Interamericana de Direitos Humanos.|A Assembleia Geral da ONU aprovou a Declaração no pós-guerra. O Conselho de Segurança é outro órgão da ONU. Os órgãos interamericanos pertencem ao âmbito regional.
Em que conferência mundial de 1993 foi reafirmada a necessidade de considerar os direitos humanos universais, indivisíveis e interdependentes?|Conferência de Viena.|Conferência de São Francisco.|Conferência de Teerã.|Conferência de Bandung.|Conferência de Durban.|A Declaração e o Programa de Ação de Viena são de 1993. Teerã também sediou uma conferência de direitos humanos, mas em 1968.
Um aluno afirma que, com a constitucionalização de direitos sociais, as liberdades civis perderam sua função jurídica. Qual argumento corrige a afirmação?|As dimensões se acumulam, ampliando o conjunto de garantias protegidas.|A dimensão mais recente prevalece em qualquer conflito entre direitos.|Os direitos sociais revogam os direitos civis incompatíveis com o custo das prestações.|As liberdades civis foram convertidas em direitos de solidariedade.|A classificação em dimensões define a ordem de aplicação das normas.|A sucessão é histórica. A proteção ao trabalho, por exemplo, não elimina a liberdade de expressão. As dimensões não estabelecem hierarquia entre direitos.
`),
dh03:catalogRows(`
Um tratado de direitos humanos obteve três quintos dos votos dos membros da Câmara em dois turnos. No Senado, alcançou o mesmo quórum em um único turno. Para completar o rito do art. 5º, § 3º, da Constituição, falta|um segundo turno no Senado, com três quintos dos votos de seus membros.|uma sessão conjunta do Congresso, por maioria absoluta.|uma terceira votação na Câmara, por maioria simples.|a aprovação do texto por maioria das assembleias legislativas.|uma segunda votação no Senado, por maioria absoluta.|O requisito vale separadamente para as duas Casas. A votação da Câmara está completa. No Senado, ainda se exige o segundo turno com o mesmo quórum qualificado.
Segundo a orientação do STF, um tratado de direitos humanos incorporado ao direito brasileiro sem o procedimento qualificado do art. 5º, § 3º, situa-se|acima da legislação ordinária e abaixo da Constituição.|no mesmo nível das emendas constitucionais.|acima das normas constitucionais originárias.|no mesmo nível de um decreto regulamentar.|abaixo da lei ordinária e acima dos atos administrativos.|A posição é supralegal. Uma lei ordinária incompatível tem sua eficácia paralisada no ponto de conflito. A equivalência a emenda exige o rito qualificado.
O representante de um Estado subscreveu o texto de um tratado que expressamente exige ratificação posterior. Qual ato já foi praticado nessa situação?|Assinatura.|Ratificação.|Promulgação interna.|Denúncia.|Adesão posterior à entrada em vigor.|A subscrição é a assinatura. Como o instrumento exige ratificação, o consentimento definitivo não se esgota nessa etapa.
Nos termos do art. 49, I, da Constituição Federal, compete a qual órgão resolver definitivamente sobre tratados que acarretem encargos ou compromissos gravosos ao patrimônio nacional?|Congresso Nacional.|Senado Federal, privativamente.|Câmara dos Deputados, privativamente.|Supremo Tribunal Federal.|Conselho da República.|O dispositivo atribui a competência ao Congresso. Não confunda a aprovação parlamentar com a atuação do chefe do Executivo no plano internacional.
Após autorização parlamentar, o Brasil manifesta em definitivo seu consentimento em se obrigar a um tratado por meio do ato internacional previsto para confirmar a assinatura. Que ato é esse?|Ratificação.|Promulgação.|Sanção legislativa.|Reserva.|Denúncia.|A ratificação confirma internacionalmente o consentimento. A promulgação cuida da execução interna. A denúncia é uma forma de retirar-se do tratado.
Após a conclusão das etapas internacionais, o Presidente da República expede decreto para dar publicidade e determinar o cumprimento do tratado no país. Trata-se da|promulgação.|adesão.|aprovação legislativa.|negociação diplomática.|formulação de reserva.|O enunciado destaca o decreto presidencial de execução interna. A aprovação parlamentar ocorre por decreto legislativo e tem função distinta.
Assinale o instrumento que o Brasil aprovou pelo procedimento previsto no art. 5º, § 3º, da Constituição Federal.|Convenção sobre os Direitos das Pessoas com Deficiência.|Convenção Americana sobre Direitos Humanos.|Pacto Internacional sobre Direitos Civis e Políticos.|Convenção contra a Tortura da ONU.|Pacto Internacional sobre Direitos Econômicos, Sociais e Culturais.|A Convenção sobre os Direitos das Pessoas com Deficiência foi aprovada pelo Decreto Legislativo 186/2008, em rito qualificado. Os outros instrumentos indicados foram incorporados antes da criação desse rito.
Ao decidir um caso, um magistrado compara a lei brasileira aplicável com a Convenção Americana sobre Direitos Humanos. Qual controle corresponde especificamente a esse confronto?|Controle de convencionalidade.|Controle de legalidade de um regulamento.|Controle de mérito administrativo.|Controle de constitucionalidade estadual.|Controle financeiro externo.|O parâmetro indicado é uma convenção internacional. É o parâmetro de comparação que diferencia esse exame do controle voltado diretamente ao texto constitucional.
Uma candidata sustenta que a Constituição não admite direitos fundamentais além daqueles que enumera expressamente. Qual dispositivo do art. 5º afasta diretamente essa conclusão ao admitir outros direitos provenientes de tratados internacionais?|§ 2º.|§ 1º.|§ 3º.|§ 4º.|Inciso XXXV.|O § 2º estabelece a abertura do catálogo. O § 3º disciplina um rito de aprovação. O § 1º trata da aplicação imediata e o § 4º, do Tribunal Penal Internacional.
Um Estado pretende deixar de cumprir tratado em vigor alegando que mudou de orientação política. Qual princípio expressa a obrigação de cumprir de boa-fé os compromissos convencionais vigentes?|Pacta sunt servanda.|Lex posterior derogat priori.|Nullum crimen sine lege.|Ne bis in idem.|In dubio pro reo.|O art. 26 da Convenção de Viena sobre o Direito dos Tratados trata da força obrigatória dos tratados em vigor. Uma mudança de governo, por si só, não extingue o compromisso.
`)};
dhCases.dh04=catalogRows(`
Uma associação profissional exige que todo morador do bairro se filie a ela. Segundo a Declaração Universal dos Direitos Humanos, a liberdade de associação|abrange o direito de não ser obrigado a integrar uma associação.|permite filiação compulsória se a maioria dos associados concordar.|admite filiação obrigatória quando não houver cobrança de mensalidade.|protege apenas o direito de fundar uma nova entidade.|condiciona a saída à aprovação dos dirigentes.|Art. 20. A liberdade tem uma dimensão negativa. Ninguém pode ser obrigado a pertencer a uma associação. A gratuidade ou uma decisão da maioria não elimina essa liberdade.
Uma pessoa deseja deixar o país em que nasceu e, meses depois, retornar a ele. Conforme a Declaração Universal dos Direitos Humanos, qual garantia está expressamente prevista?|Sair de qualquer país, inclusive do próprio, e regressar ao seu país.|Ingressar em qualquer país estrangeiro sem atender às regras de admissão.|Regressar somente mediante prova de vínculo empregatício.|Sair do próprio país apenas para buscar asilo.|Adquirir automaticamente a nacionalidade do país de destino.|Art. 13. A liberdade de saída abrange o próprio país. O direito de regressar ao seu país não corresponde a um direito irrestrito de entrar em qualquer outro.
Após ser acusada de um delito, uma pessoa é tratada como culpada antes de qualquer julgamento. Nos termos da Declaração Universal, qual é o marco exigido para afastar a presunção de inocência?|A comprovação legal da culpa em julgamento público com garantias de defesa.|A comunicação da suspeita à autoridade competente.|O oferecimento da acusação pelo órgão responsável.|A identificação do suspeito por uma testemunha na delegacia.|O recebimento da acusação por tribunal competente.|Art. 11. A abertura do processo não comprova a culpa. A Declaração associa a prova da culpabilidade a um julgamento com as garantias necessárias à defesa.
Uma rede de ensino pretende cobrar mensalidade de todas as crianças matriculadas na etapa elementar. De acordo com a Declaração Universal, o ensino elementar deve ser|gratuito e obrigatório.|gratuito e facultativo.|obrigatório e custeado pelas famílias.|gratuito apenas para quem obtiver bolsa por mérito.|facultativo, com gratuidade condicionada à renda.|Art. 26. A etapa elementar reúne duas exigências, a gratuidade e a obrigatoriedade. O critério de mérito diz respeito ao acesso aos estudos superiores.
Uma mulher adulta deseja se casar, mas a família pretende escolher seu cônjuge. Segundo a Declaração Universal dos Direitos Humanos, o casamento exige|consentimento livre e pleno dos futuros cônjuges.|consentimento familiar em substituição ao dos interessados.|autorização de uma entidade religiosa escolhida pelos pais.|identidade de nacionalidade dos interessados.|concordância de um dos cônjuges e de um representante do outro, ainda que este se oponha.|Art. 16. A vontade dos próprios nubentes é indispensável. Origem, nacionalidade e religião não autorizam substituir a decisão pessoal pela vontade da família.
`);
dhCases.dh05=catalogRows(`
Uma pessoa foi detida e a autoridade informou que só explicaria a razão da medida ao final do inquérito. De acordo com a Convenção Americana sobre Direitos Humanos, a pessoa detida deve|ser informada das razões da detenção e notificada sem demora das acusações formuladas.|aguardar o oferecimento da denúncia para conhecer os motivos da prisão.|receber as informações apenas se indicar defensor particular.|solicitar autorização judicial para conhecer os motivos da detenção.|ser informada da acusação exclusivamente na sentença.|Art. 7.4. O dever de informar decorre da detenção. O encerramento da investigação não é requisito para que a pessoa conheça as razões da medida.
Nos termos da Convenção Americana, a vedação à detenção por dívidas não impede mandado de autoridade judiciária competente expedido em razão de|inadimplemento de obrigação alimentar.|descumprimento de contrato de depósito.|dívida tributária regularmente inscrita.|atraso de parcelas de financiamento imobiliário.|inadimplemento de obrigação trabalhista pelo empregador.|Art. 7.7. A ressalva convencional diz respeito ao dever alimentar e exige ordem judicial competente. A existência de dívida contratual não se enquadra nessa hipótese.
Uma lei posterior à prática de um delito passou a cominar pena mais leve. À luz da Convenção Americana sobre Direitos Humanos, assinale a alternativa correta.|A pessoa que praticou o delito beneficia-se da pena mais leve.|A pena mais leve alcança apenas fatos posteriores à publicação da nova lei.|A aplicação da pena menor exige consentimento da vítima.|A pena mais leve depende de previsão expressa de retroatividade na nova lei.|A lei do tempo do fato prevalece ainda que mais severa.|Art. 9. A Convenção distingue o agravamento posterior, que não pode retroagir em prejuízo do acusado, da redução posterior da pena, que o beneficia.
Determinada unidade prisional adota como única finalidade da pena privativa de liberdade o isolamento do condenado. Qual finalidade essencial está expressamente prevista na Convenção Americana?|Reforma e readaptação social dos condenados.|Neutralização permanente da pessoa condenada.|Reparação patrimonial integral da vítima.|Intimidação coletiva mediante exposição do condenado.|Retribuição do dano como objetivo exclusivo.|Art. 5.6. A norma orienta a execução da pena para a reforma e a readaptação social. O simples isolamento não esgota essa finalidade.
A defesa pretende impugnar a legalidade de uma prisão para obter a soltura caso a medida seja ilegal. Segundo a Convenção Americana, quem deve apreciar esse recurso sem demora?|Um juiz ou tribunal competente.|A autoridade policial responsável pela captura, em caráter exclusivo.|A direção administrativa da unidade de custódia.|A chefia da força de segurança que efetuou a prisão.|Uma comissão parlamentar de investigação.|Art. 7.6. A garantia é de controle judicial da legalidade. A revisão interna pela própria corporação não substitui o acesso ao juiz ou tribunal competente.
`);
// Distratores de nível médio e difícil. Cada frase modifica uma condição
// da garantia na mesma ordem das fichas dos dois instrumentos.
const dhLimits={
 dh04:`A igualdade em dignidade é adquirida com o reconhecimento da cidadania pelo Estado.
A situação política do território de origem é critério admitido para distinguir os titulares das garantias da Declaração.
A segurança pessoal prevista no art. 3º é reconhecida somente a quem estiver em seu país de nacionalidade.
A servidão voluntária por prazo determinado é admitida se houver remuneração.
A proibição da tortura pode ser afastada para obter informação urgente destinada a salvar vidas.
O reconhecimento como pessoa perante a lei pode ficar suspenso durante o cumprimento de pena.
A proteção igual da lei alcança a discriminação consumada, mas exclui o incitamento a essa prática.
O recurso efetivo contra violação de direito fundamental deve ser dirigido em primeiro lugar a um tribunal internacional.
A proibição do exílio arbitrário alcança os estrangeiros, mas não os nacionais do Estado que o determina.
A exigência de tribunal imparcial limita-se aos litígios civis e não alcança as acusações penais.
A apresentação de acusação formal transfere ao acusado o dever de provar sua inocência.
A Declaração permite aplicar pena posterior mais grave se ainda não houve sentença definitiva.
A proteção da vida privada abrange o domicílio, mas exclui a correspondência.
O direito de deixar um país é assegurado ao estrangeiro, mas não ao nacional que se encontre no próprio país.
O direito de buscar asilo abrange, sem ressalvas, a persecução genuinamente motivada por crime comum.
É assegurado o direito a uma nacionalidade, mas o Estado pode impedir arbitrariamente sua mudança.
A identidade de religião entre os futuros cônjuges é requisito de casamento previsto na Declaração.
O direito à propriedade é reconhecido apenas na modalidade individual.
A liberdade de crença protege a religião de origem, mas não a mudança de religião.
A liberdade de informação se limita à circulação de ideias dentro das fronteiras nacionais.
O caráter pacífico de uma associação autoriza a filiação compulsória de moradores da região.
A participação no governo do próprio país deve ocorrer exclusivamente por representantes eleitos.
A livre escolha do emprego está condicionada à prévia filiação sindical.
O ensino elementar é gratuito, mas a obrigatoriedade recai apenas sobre o ensino profissional.
A participação nos benefícios do progresso científico é reservada aos autores das descobertas.`.split('\n'),
 dh05:`A garantia dos direitos convencionais depende da nacionalidade da pessoa sujeita à jurisdição do Estado.
Uma vez ratificada a Convenção, a falta de medidas internas necessárias não exige atuação do Estado.
A condenação penal definitiva permite suspender o reconhecimento da personalidade jurídica.
A proteção convencional da vida admite privação arbitrária se a decisão partir de autoridade administrativa.
A garantia de integridade pessoal protege a dimensão física e a psíquica, mas não a moral.
A pena pode ser estendida aos familiares que dependam economicamente do condenado.
A finalidade essencial da pena privativa de liberdade é a reparação econômica da vítima.
O consentimento por escrito do trabalhador afasta a proibição convencional da servidão.
A autoridade pode definir as causas da detenção depois de executá-la, desde que o faça por escrito.
A informação sobre o motivo da prisão pode ser adiada até a conclusão das diligências policiais.
O controle previsto no art. 7.5 é satisfeito pela apresentação do detido a um superior policial sem atribuição judicial.
A Convenção reserva ao próprio preso a legitimidade para interpor o recurso contra a ilegalidade da prisão.
A ordem judicial permite prender por dívida decorrente de contrato de depósito.
O direito de ser ouvido em prazo razoável por juiz imparcial restringe-se a acusações criminais.
O recebimento da denúncia afasta a presunção de inocência prevista na Convenção.
O direito de recorrer da sentença pode ser substituído pela revisão exclusiva da mesma decisão pelo próprio julgador, sem acesso à instância superior.
O benefício da pena posterior mais leve exige que a nova lei tenha sido publicada antes da denúncia.
A indenização prevista no art. 10 exige que a condenação por erro judiciário ainda esteja sujeita a recurso ordinário.
A proteção convencional da honra não se estende às pessoas sob custódia estatal.
A liberdade de crença protege a escolha inicial da religião, mas veda sua substituição.
O exercício da liberdade de expressão admite como regra geral a censura prévia em lugar da responsabilização posterior.
O caráter pacífico de uma reunião torna irrelevante o porte de armas para a proteção expressa do art. 15.
O consentimento livre de um dos noivos permite suprir a oposição expressa do outro.
A igualdade perante a lei convencional exige reciprocidade diplomática em favor de estrangeiros.
Os atos praticados por agentes no exercício de funções oficiais ficam excluídos do direito ao recurso efetivo.`.split('\n')};

// Keep the previous version in oldWordings so that saved edits, printed exams
// and sessions already in progress retain their own content.
const examFields=new Map(Object.entries(subjectStatements).map(([t,raw])=>[t,raw.trim().split('\n').map(line=>{
 const m=line.match(/\[([^|]+)\|([^\]]+)\]/);
 if(!m)throw Error('Afirmação inválida em '+t);
 return {yes:line.replace(m[0],()=>m[1]),no:line.replace(m[0],()=>m[2])};
})]));
function examVersion(old,statement,correct,others,reason){
 const options=cfShuffle(others.slice(),learningSeed('options16/'+old.id));
 options.splice(keys.indexOf(old.answer),0,correct);
 return rememberWording(old,{...old,statement,alternatives:options.map((content,i)=>({label:keys[i],content})),
  explanation:'Gabarito '+old.answer+' · '+correct+'\n\n'+reason});
}
function examSet(old,title,facts,n){
 const r=learningSeed('exam16/'+old.id);
 const sequence=n%3===1,negative=n%6===5;
 const options=practiceMasks(facts.length,r);
 if(!sequence&&options.includes(0)){
  const pool=Array.from({length:(1<<facts.length)-1},(_,i)=>i+1).filter(v=>!options.includes(v));
  options[options.indexOf(0)]=practicePick(pool,r);
 }
 const bit=(m,i)=>!!(m&(1<<i));
 function label(m){
  if(sequence)return facts.map((_,i)=>bit(m,i)?'V':'F').join(' – ')+'.';
  const ids=labels146.slice(0,facts.length).filter((_,i)=>bit(m,i));
  return (ids.length===facts.length?'':'Apenas ')+(ids.length===1?ids[0]:ids.slice(0,-1).join(', ')+' e '+ids.at(-1))+'.';
 }
 const truth=facts.map((_,i)=>bit(options[0],i)!==negative);
 const head=sequence?'Informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir.':'Analise as assertivas a seguir.';
 const lines=facts.map((f,i)=>(sequence?'(   ) ':labels146[i]+'. ')+(truth[i]?f.yes:f.no));
 const command=sequence?'Assinale a alternativa que apresenta a sequência correta, de cima para baixo.':
  'Assinale a alternativa que indica as assertivas '+(negative?'INCORRETAS':'corretas')+'.';
 const why=facts.map((f,i)=>(sequence?(i+1)+'ª afirmação':labels146[i])+' — '+(truth[i]?'Verdadeira. ':'Falsa. ')+f.why).join('\n\n');
 const item=examVersion(old,(title+' '+head).trim().replace(', Analise',', analise').replace(', Informe',', informe')+'\n'+lines.join('\n')+'\n\n'+command,label(options[0]),options.slice(1).map(label),why);
 if(old.cfMode)item.cfMode=sequence?'V ou F':negative?'Incorretas':'Corretas';
 return item;
}
function fixedJudgments(old,intro,rows){
 const r=learningSeed('judgment16/'+old.id);
 const format=m=>rows.map((x,i)=>x.valid!==!!(m&(1<<i))?'V':'F').join(' – ')+'.';
 const masks=cfShuffle(Array.from({length:(1<<rows.length)-1},(_,i)=>i+1),r).slice(0,4);
 const stem=intro.trimEnd()+(intro.endsWith(',')?' informe':'\nInforme')+' se é verdadeiro (V) ou falso (F) o que segue.\n'+rows.map(x=>'(   ) '+x.text).join('\n');
 const why=rows.map((x,i)=>(i+1)+'ª afirmação — '+(x.valid?'Verdadeira. ':'Falsa. ')+x.why).join('\n\n');
 return examVersion(old,stem+'\n\nAssinale a sequência correta, de cima para baixo.',format(0),masks.map(format),why);
}
function subjectExam(old,t,n,rows,pack){
 const direct=(n===0&&old.difficulty===EXAM_LEVELS[0]||n===300&&t.startsWith('dc')&&!pack)&&appliedSubjects.find(a=>a[0]===t);
 if(direct){
  const [,stem,right,...other]=direct,why=other.pop();
  const item=examVersion(old,stem,right,other,why);
  item.practiceFactIds=['application-'+t];
  if(pack){
   item.legalProvision=why.match(/^Art\. \d+º?/)?.[0]||'';
   item.sourceRef=pack.title+' · '+item.legalProvision;
  }
  return item;
 }
 const facts=rows.map(row=>{
  if(pack)return {yes:row.yes,no:row.no,why:row.why};
  const pair=examFields.get(t)[Number(row.fact.split('-').at(-1))];
  return {...pair,why:pair.yes+' '+row.why};
 });
 const title=pack?'Com base na legislação indicada ('+pack.title+'),':
  t==='dh18'||t==='dc06'?'Considere a jurisprudência do Supremo Tribunal Federal.':
  t.startsWith('dc')?'À luz da Constituição Federal de 1988,':
  t.startsWith('hi')?'Considere o contexto histórico e cultural de Pernambuco.':
  t==='in06'?'Considere o Windows 11 em sua configuração padrão.':
  t==='in07'?'Considere os aplicativos de escritório em português, em sua configuração padrão.':'';
 const item=examSet(old,title,facts,n);
 if(pack?.code==='drogas')item.explanation+=' Na análise de casos envolvendo cannabis, observe também o Tema 506 do STF.';
 return item;
}
function wordExam(old,t,n,task){
 const facts=task.meta.practiceFactIds.map((id,i)=>{
  const word=id.slice(t.length+1),[right,wrong]=task.choices[i];
  const say=v=>t==='pt05'?'A grafia ‘'+v+'’ está de acordo com a ortografia oficial.':
   t==='pt06'?'O acento de ‘'+word+'’ se justifica pela regra de '+v+'.':
   t==='pt16'?'A palavra ‘'+word+'’ exemplifica o processo de '+v+'.':
   'O termo ‘'+word+'’ pode ser empregado com o sentido de ‘'+v+'’.';
  return {yes:say(right),no:say(wrong),why:task.why[i]};
 });
 return examSet(old,'De acordo com a norma-padrão da língua portuguesa,',facts,n);
}
