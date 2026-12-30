// One stable slot per exercise. The old generator remains the reference for
// checking whether a saved exercise was edited before offering a new wording.
const practiceNames='Ana|Bruno|Camila|Diego|Elisa|Felipe|Gabriela|Hugo|Isabela|João|Karina|Lucas|Mariana|Natan|Olívia|Paulo|Rafaela|Sérgio|Talita|Vinícius|Yasmin|Adriana|Bento|Cecília|Davi|Estela|Flávio|Gisele|Heitor|Iara|Júlio|Larissa|Miguel|Nara|Otávio|Priscila|Raul|Sofia|Tiago|Valéria|André|Bianca|Carlos|Diana|Elias|Fernanda|Gustavo|Helena|Igor|Janaína|Leandro|Milena|Nicolas|Patrícia|Renato|Samuel|Tereza|Vítor|Aline|Caio|Denise|Eduardo|Fábio|Lúcia|Márcio|Nicole|Pedro|Rebeca|Saulo|Vitória|Arthur|Beatriz|Cristina|Daniel|Ester|Flávia|Guilherme|Henrique|Inácio|Jéssica|Letícia|Marcelo|Natália|Rita|Solange|Tomás|Vanessa|Alice|Cláudio|Débora|Emília|Fátima|José|Lara|Mateus|Nelson|Paula|Roberta|Silvio|Viviane'.split('|');
const practicePick=(arr,r)=>arr[Math.floor(r()*arr.length)];
const positionsFor=(key,len)=>cfShuffle(Array.from({length:len},(_,i)=>i%5),learningSeed('pos146/'+key));
const oldWordings=new WeakMap();
function rememberWording(old,q){oldWordings.set(q,old);return q}
function exerciseForOwner(owned,item){
 if(!owned)return item;
 let base=oldWordings.get(item);
 while(base&&base.statement!==owned.statement&&oldWordings.has(base))base=oldWordings.get(base);
 if(!base||owned.sourceKind!=='catalog'||owned.id!==base.id||owned.catalogId!==base.catalogId||owned.documentId||owned.image||owned.keyIssue||owned.qualityReport)return owned;
 if(['statement','answer','explanation','type','sourceRef','topic','subject','difficulty','subtopic'].some(k=>(owned[k]||'')!==(base[k]||'')))return owned;
 if(JSON.stringify(owned.alternatives)!==JSON.stringify(base.alternatives))return owned;
 const updated={...owned};
 for(const k of ['statement','alternatives','answer','explanation','sourceRef','subtopic','legalProvision','practiceFactIds','cfMode'])if(k in item)updated[k]=item[k];
 return rememberWording(base,updated);
}
// Draw the option set first. With the same five options any one may be
// right. This avoids central/majority and single-bit-neighbour shortcuts.
function practiceMasks(count,r){
 const masks=Array.from({length:2**count},(_,i)=>i);
 for(let i=0;i<20;i++){
  const set=cfShuffle(masks,r).slice(0,5);
  if(Array.from({length:count},(_,j)=>set.some(m=>m&(1<<j))&&set.some(m=>!(m&(1<<j)))).every(Boolean))return set;
 }
 return masks.slice(0,5);
}
const opinions=[
 ['considerou correta','considerou equivocada'],['aceitou','rejeitou'],['defendeu','contestou'],['endossou','refutou'],['validou','impugnou'],['concordou com','discordou de'],['julgou procedente','julgou improcedente'],['confirmou','negou'],['classificou como verdadeira','classificou como falsa'],['apontou como válida','apontou como inválida']
];
const labels146=['I','II','III','IV','V'];
function varyRule(s,r){
 // Only equivalent expressions. Never substitute inside a cited example.
 if(/[“"«]/.test(s))return s;
 const changes=[[/\bdeve ser\b/,'tem de ser'],[/\bapenas\b/,'somente'],[/\bé vedad([oa])\b/,'é proibid$1'],[/\bcompete ao\b/,'cabe ao'],[/\bpor meio de\b/,'mediante'],[/\bdurante o\b/,'no decorrer do'],[/\bsem consentimento\b/,'sem anuência'],[/\bpor si só\b/,'isoladamente'],[/\bexclusivamente\b/,'unicamente'],[/\bna data da\b/,'no dia da']];
 for(const [pattern,v] of changes)if(pattern.test(s)&&r()<.6)return s.replace(pattern,v);
 return s;
}
function judgment(row,valid,level,name,r,idx){
 // A false assertion can be correctly rejected. Sample stance independently
 // of the answer, and explain both the proposition and the speaker's judgment.
 const reject=r()<[.22,.38,.49][level],truth=valid!==reject;
 const line=truth?row.yes:row.no;
 const pair=practicePick(opinions,r);
 const noun=practicePick(['afirmação','interpretação','proposição','conclusão','assertiva'],r);
 const quote='“'+(row.association?line:varyRule(line,r))+'”';

 const act=pair[reject?1:0];
 const action=act.endsWith(' de')?act.slice(0,-3)+' da':act+' a';
 const head=practicePick(['Ao revisar o material','No debate','Ao conferir o parecer','Na discussão','Durante a correção','Em sua análise','Na revisão','Ao examinar o item'],r);
 const text=(row.context?row.context+' ':'')+practicePick([
  name+' '+action+' seguinte '+noun+': '+quote,
  head+', '+name+' '+action+' '+noun+': '+quote,
  'Diante da '+noun+' '+quote+', '+name+' '+(reject?'manifestou discordância':'manifestou concordância')+'.',
  'Para '+name+', a '+noun+' '+quote+' está '+(reject?'incorreta':'correta')+'.',
  'A '+noun+' '+quote+' foi '+(reject?'rejeitada':'aceita')+' por '+name+'.',
  name+' avaliou como '+(reject?'falsa':'verdadeira')+' a '+noun+' '+quote+'.',
  head+', '+name+' '+(reject?'pediu a correção da':'defendeu a validade da')+' '+noun+' '+quote+'.'
 ],r);
 const why=labels146[idx]+' · '+name+' '+(valid?'acertou':'errou')+' ao avaliar o item. '+(truth?'A afirmação é verdadeira. ':'A afirmação é falsa. ')+(row.ref?row.ref+' · ':'')+row.yes+' '+row.why;
 return {text,why,truth,reject};
}
function practiceExercise(base,rows,level,slot,r,theme,index,trace){
 const count=rows.length,labels=labels146.slice(0,count);
 const direct=count===5&&index%4===0,sequence=!direct&&index%3!==0;
 const inverse=!sequence&&level>0&&r()<.48;
 const masks=practiceMasks(count,r);
 const mask=direct?(inverse?31^(1<<slot):1<<slot):masks[slot];
 const names=cfShuffle(practiceNames.slice(),r).slice(0,count);
 const items=rows.map((row,i)=>judgment(row,!!(mask&(1<<i)),level,names[i],r,i));
 const target=inverse?'incorretamente':'corretamente';
 const prompts=[
  'Em um grupo de estudos sobre '+theme+', cada participante avaliou uma afirmação.',
  'A turma recebeu um exercício sobre '+theme+'. As avaliações individuais estão transcritas abaixo.',
  'Durante uma revisão sobre '+theme+', os participantes tiveram de aceitar ou rejeitar proposições.',
  'Em uma atividade sobre '+theme+', cada participante apresentou seu parecer sobre uma das proposições.',
  'Considere as análises independentes a seguir, feitas em uma aula sobre '+theme+'.'
 ];
 const intro=practicePick(prompts,r);
 const instruction=sequence?practicePick([
  'Marque V se a pessoa avaliou corretamente a afirmação e F se errou. Assinale a sequência de cima para baixo.',
  'Julgue a avaliação de cada participante. Atribua V a quem acertou e F a quem errou. Qual é a sequência correta?',
  'Na ordem dos itens, indique os acertos (V) e os erros (F) dos participantes. Rejeitar uma afirmação falsa é um acerto.'
 ],r):'Assinale a alternativa que identifica '+(direct?'a única pessoa que avaliou':'todas as pessoas que avaliaram')+' '+target+' as afirmações.';
 const render=m=>{
  if(sequence)return labels.map((_,i)=>m&(1<<i)?'V':'F').join(' – ');
  const hits=names.filter((_,i)=>!!(m&(1<<i))!==inverse);
  return !hits.length?'Ninguém.':hits.length===count?'Todos os participantes.':hits.join(', ')+'.';
 };
 const statement=intro+'\n\n'+items.map((item,j)=>labels[j]+'. '+item.text).join('\n\n')+'\n\n'+instruction;
 const options=direct?names:masks.map(render);
 const explanation='Gabarito '+keys[slot]+' · '+options[slot]+'\n\n'+(inverse?'O comando solicita quem ERROU a avaliação.\n\n':'')+items.map(x=>x.why).join('\n\n');
 if(trace)trace({rows,items,sequence,inverse,direct,names,masks});
 return rememberWording(base,{...base,statement,alternatives:options.map((content,i)=>({label:keys[i],content})),answer:keys[slot],explanation,cfMode:sequence?'V ou F':inverse?'Incorretas':'Corretas'});
}

// Comparison questions ask for a repair, a choice of wording, or the
// correct sequence. A term can appear on either side of the comparison.
function contrastExercise(base,rows,level,slot,r,theme,index,trace){
 const labels=labels146.slice(0,rows.length),masks=practiceMasks(rows.length,r);
 const mask=masks[slot],repair=level>0&&index%2===1;
 const candidates=cfShuffle(practiceNames.slice(),r);
 const first=candidates[0],second=candidates[1];
 const title=practicePick([
  first+' e '+second+' prepararam duas versões de uma ficha sobre '+theme+'.',
  'Na revisão de um resumo sobre '+theme+', '+first+' comparou suas anotações com as de '+second+'.',
  'Para resolver uma divergência sobre '+theme+', a turma confrontou as respostas de '+first+' e '+second+'.'
 ],r);
 const names=[first,second];
 const body=rows.map((row,j)=>{
  const accepted=!!(mask&(1<<j))!==repair?0:1;
  const options=accepted?[row.no,row.yes]:[row.yes,row.no];
  if(row.gap&&row.pair&&row.gap.includes('_____')){
   const terms=accepted?row.pair:row.pair.slice().reverse();
   const line=row.association?row.gap:varyRule(row.gap,r);
   const a=first+' propôs “'+terms[0]+'”',b=second+' sugeriu “'+terms[1]+'”';
   return labels[j]+'. '+practicePick([
    line+'\n'+a+' e '+b+'.',
    'Para a lacuna em «'+line+'», '+b+' e '+a+'.',
    first+' optou por “'+terms[0]+'” e '+second+' por “'+terms[1]+'” para completar o trecho «'+line+'».',
    'No trecho «'+line+'», '+a+', enquanto '+b+'.'
   ],r);
  }
  return labels[j]+'. '+(row.context?row.context+'\n':'')+first+' — '+options[0]+'\n'+second+' — '+options[1];
 });
 const command=repair?'Em cada item, identifique quem apresentou a versão INCORRETA. Assinale a sequência dos autores que precisam corrigir suas respostas.':'Escolha, para cada item, a versão correta. De cima para baixo, qual é a sequência dos autores que acertaram?';
 const options=masks.map(m=>labels.map((_,i)=>names[m&(1<<i)?0:1]).join(' – '));
 const notes=rows.map((row,i)=>labels[i]+' · '+names[!!(mask&(1<<i))!==repair?0:1]+' acertou. '+(row.ref?row.ref+' · ':'')+row.yes+' '+row.why);
 if(trace)trace({rows,contrast:true,repair,masks,names});
 return rememberWording(base,{...base,statement:[title,...body,command].join('\n\n'),answer:keys[slot],alternatives:options.map((content,j)=>({label:keys[j],content})),explanation:'Gabarito '+keys[slot]+' · '+options[slot]+'\n\n'+(repair?'O comando pede os autores das versões erradas.\n\n':'')+notes.join('\n\n'),cfMode:'Contraste'});
}
function applyPractice(base,rows,l,pos,r,theme,i,trace){
 const previous=previousPractice(base,rows,l,pos,r,theme,i,trace);
 return typeof boardExercise==='function'?boardExercise(previous,rows,l,pos,theme,i):previous;
}
function previousPractice(base,rows,l,pos,r,theme,i,trace){
 if(i%5===2&&rows.every(x=>x.pair&&x.ref))return completionExercise(base,rows,l,pos,r,theme,trace);
 if(i%5===0&&rows.length===5)return caseSelection(base,rows,l,pos,r,theme,i,trace);
 return i%5===1||i%5===3?contrastExercise(base,rows,l,pos,r,theme,i,trace):practiceExercise(base,rows,l,pos,r,theme,i,trace);
}
function priorCfTrack(t,l,trace){
 if(t===1||t>=5&&t<=8)return cfTrack(t,l);
 const plus=t===11,chapter=t>=9?1:t,slots=positionsFor('cf/'+t+'/'+l,100);
 const origin=plus?Array.from({length:100},(_,i)=>{
  const id=cfTrackId(11,l,i);
  return {id,catalogId:id,cfTitle:4,cfLevel:l,topic:CF_NAMES[3],subject:'Direito Constitucional',subtopic:POWER_STEPS[Math.floor(i/20)],sourceUrl:CF_URL,number:i+101,board:'Autoral · estilo Instituto AOCP',type:'MC',difficulty:EXAM_LEVELS[l],difficultySource:'Estimativa pedagógica',classificationLocks:['subject','topic','subtopic']};
 }):cfTrack(t,l);
 const rules=plus?[]:t===9?FIFTH_ONLY:CF_RULES[chapter].trim().split('\n');
 const cases=new Map(plus?[]:t===9?[...CF_CASES[1],...CF_FIFTH_CASES]:CF_CASES[chapter]);
 return origin.map((q,n)=>{
  const r=learningSeed('casos146/'+q.id),step=Math.floor(n/20),size=n%5===0?5:3+l;
  let rows;
  if(plus){
   const groups=[0,1,2,3].map(k=>cfShuffle(powerCases(k*20,l,r),r));
   const order=cfShuffle([0,1,2,3].filter(x=>x!==step),r);
   if(step<4)order.unshift(step,step);
   if(step===4&&size===5)order.push(order[0]);
   rows=order.slice(0,size).map(k=>groups[k].pop());
   cfShuffle(rows,r);
  }else{
   const rights=t===10;
   const pool=rights?Array.from({length:12},(_,i)=>step*12+i):Array.from({length:25},(_,i)=>i);
   // Prioritize core PMPE topics. Exclude isolated trivia from automatic drills.
   const omit={2:[1],4:[13,17],10:[43,44,45]}[t]||[];
   const eligible=pool.filter(i=>!omit.includes(i));
   const original=q.practiceFactIds.map(s=>Number(s.match(/\d+$/)[0])).filter(i=>eligible.includes(i));
   const ids=[...new Set([...cfShuffle(original,r),...cfShuffle(eligible,r)])].slice(0,size);
   rows=ids.map((i,j)=>{
    const custom=r()<[.33,.74,.95][l]?constitutionalCase(t,i,r):null;
    const item=custom?cfRule(rights?RIGHTS_RULES[i].split('|').slice(0,4).join('|'):rules[i],custom):rights?rightsEntry(i,l===2||r()<.45,l):cfRule(rules[i],l&&cases.has(i)&&r()<.82?cases.get(i):null);
    return {...item,fact:rights?'cf88-art6a16-f'+i:t===9&&i>=22?'cf88-art5-f'+i:'cf88-'+chapter+'-'+i};
   });
  }
  const theme=plus?'organização dos Poderes':t===9?'o art. 5º da Constituição':t===10?RIGHTS_STEPS[step].split(' · ')[0].toLowerCase():CF_NAMES[chapter].toLowerCase();
  const out=applyPractice(q,rows,l,slots[n],r,theme,n,trace);
  out.practiceFactIds=rows.map(x=>x.fact);out.sourceRef='CF/88 · '+rows.map(x=>x.ref).join(' • ');
  return out;
 });
}

// Each alternative is a decision in a separate situation. Reading the
// quoted premise alone does not reveal whether the decision is justified.
function caseSelection(base,rows,l,pos,r,theme,i,trace){
 const names=cfShuffle(practiceNames.slice(),r),inverse=l>0&&r()<.5;
 const items=rows.map((row,j)=>judgment(row,(j===pos)!==inverse,l,names[j],r,j));
 const command=inverse?'INCORRETA':'CORRETA';
 const lead=practicePick([
  names[5]+' recebeu cinco análises sobre '+theme+' para revisar.',
  'Ao preparar uma aula sobre '+theme+', '+names[6]+' pediu que a equipe conferisse cinco conclusões.',
  'Em uma avaliação sobre '+theme+', '+names[7]+' reuniu as respostas de cinco participantes.'
 ],r);
 const statement=lead+"\n\n"+items.map((x,j)=>labels146[j]+". "+x.text).join("\n\n")+"\n\nIdentifique a única avaliação "+command+".";
 const alternatives=items.map((x,j)=>({label:keys[j],content:names[j]+"."}));
 const explanation='Gabarito '+keys[pos]+' · A questão pede a avaliação '+command+'.\n\n'+items.map((x,j)=>keys[j]+' · '+x.why.split(' · ').slice(1).join(' · ')).join('\n\n');
 if(trace)trace({items,rows,inverse,selection:true});
 return rememberWording(base,{...base,statement,alternatives,answer:keys[pos],explanation,cfMode:'Pareceres'});
}

function legalPracticeRow(data,l,r){
 const [ref,why,yes,no,context]=data;
 return {ref,why:why+'.',yes,no,context:l&&r()<.35*l?context:''};
}
function priorSeries(topic,l,trace){
 const source=seriesBuild(topic,l),pack=PMPE_LEGAL_RULES.find(p=>p[2]===topic);
 const data=pack?catalogRows(pack[4]):SERIES_PAIRS.get(topic);
 const slots=positionsFor(topic+'/'+l,source.length);
 return source.map((q,n)=>{
  const r=learningSeed('serie146/'+q.id);
  if(topic==='rl03'||topic==='rl04')return contextualMath(q,topic,l,n,slots[n],r);
  const picked=q.practiceFactIds.map(id=>data[+id.split('-').at(-1)]);
  const rows=picked.map((row,j)=>{
   if(pack)return legalPracticeRow(row,l,r);
   const other=practicePick(picked.filter(x=>x[0]!==row[0]&&x[1]!==row[1]),r);
   const [term,desc]=row,reverse=r()<.5;
   const gap=reverse?'Para «'+term+'», a descrição correspondente é _____.':'O conceito relacionado a «'+desc+'» é _____.';
   const pair=reverse?[other[1],desc]:[other[0],term];
   return {association:true,gap,pair,yes:term+' — '+desc,no:reverse?term+' — '+other[1]:other[0]+' — '+desc,why:''};
  });
  return applyPractice(q,rows,l,slots[n],r,q.topic,n,trace);
 });
}
function contextualMath(q,topic,l,n,pos,r){
 const pairs=['corrida/natação','redes/planilhas','legislação/informática','história/geografia','defesa civil/resgate','português/lógica','rádio/cartografia','ética/cidadania','saúde/prevenção','estatística/álgebra'];
 const [a,b]=pairs[n%10].split('/'),name=practicePick(practiceNames,r);
 const place=['em Olinda','no Recife','em Caruaru','em Paulista','em Gravatá','em Petrolina','em Garanhuns','em Igarassu','em Limoeiro','em Goiana'][Math.floor(n/10)];
 const x=12+n%11,y=15+Math.floor(r()*16),z=2+Math.floor(r()*8),w=3+n%6;
 let text,why,result,den=1;
 const two=v=>v*(v-1)/2;
 if(topic==='rl03'){
  const union=x+y-z,total=union+w;
  text=name+' conferiu as inscrições '+place+'. Há '+x+' inscritos em '+a+' e '+y+' em '+b+'. ';
  if(!l){
   text+=z+' estão nas duas listas. ';
   if(n%2){text+='Quantos estão só na lista de '+a+'?';result=x-z;why='Subtraia os '+z+' nomes comuns dos '+x+' da primeira lista.'}
   else{text+='Quantas pessoas distintas se inscreveram?';result=union;why='Some as listas e desconte uma cópia de cada nome comum. '+x+' + '+y+' − '+z+'.'}
  }else if(l===1){
   text+='Dos '+total+' participantes, '+w+' ficaram fora de ambas as listas. ';
   if(n%2){text+='Quantos se inscreveram nos dois cursos?';result=z}
   else{text+='Quantos escolheram somente '+b+'?';result=y-z}
   why='A união contém '+union+' pessoas. Os '+(x+y)+' registros excedem a união em '+z+', o número de inscritos nas duas atividades.'+(n%2?'':' Subtraia a interseção da segunda lista.');
  }else{
   text+='No grupo de '+total+' pessoas, '+(x+y-2*z)+' escolheram exatamente um curso. ';
   why='Cada inscrição dupla acrescenta dois registros à soma das listas. Logo, ('+(x+y)+' − '+(x+y-2*z)+') ÷ 2 = '+z+' pessoas fizeram os dois cursos. A união tem '+union+' pessoas.';
   if(n%2){text+='Quantas ficaram sem curso?';result=w;why+=' Retire a união do total.'}
   else{text+='Sorteando uma pessoa uniformemente entre as inscritas, qual a probabilidade de ela estar nas duas listas?';result=z;den=union;why+=' Divida a interseção pela união.'}
  }
 }else{
  text=name+' coordena duas equipes '+place+', uma com '+x+' monitores de '+a+' e outra com '+y+' de '+b+'. Ninguém integra ambas. ';
  if(!l){
   if(n%2){text+='Quantas duplas diferentes podem ser formadas apenas na primeira equipe?';result=two(x);why='Há '+x+' escolhas iniciais e '+(x-1)+' para o outro integrante. Divida por dois para eliminar a ordem.'}
   else{text+='Quantas duplas diferentes podem reunir um integrante de cada equipe?';result=x*y;why='Cada um dos '+x+' monitores admite '+y+' parceiros.'}
  }else if(l===1){
   text+='Uma comissão precisa de dois integrantes da primeira equipe e um da segunda. ';
   result=two(x)*y;why='As duplas do primeiro grupo somam '+two(x)+'. Multiplique por '+y+' possibilidades no outro grupo.';
   if(n%2){text+='Um dos dois primeiros será chefe. Quantas formações, incluindo essa função, são possíveis?';result*=2;why+=' Há duas escolhas de chefe.'}
   else text+='Quantas comissões distintas há, sem distinção de funções?';
  }else{
   text+='Uma dupla foi sorteada uniformemente entre todas as duplas possíveis. Sabe-se que ao menos uma pessoa é da primeira equipe. ';
   den=two(x+y)-two(y);
   result=n%2?two(x):x*y;
   text+=n%2?'Qual a probabilidade de ambas serem da primeira equipe?':'Qual a probabilidade de serem de equipes diferentes?';
   why='Descarte as '+two(y)+' duplas exclusivas do segundo grupo. Das '+den+' restantes, '+two(x)+' são do primeiro grupo e '+x*y+' são mistas.';
  }
 }
 const fmt=v=>den===1?String(v):v+'/'+den;
 const wrong=cfShuffle([...new Set([result-1,result+1,result-2,result+2,result+3,result-3,result+z,result-z,den-result,x,y,x*y,two(x)])].filter(v=>v>0&&v!==result&&(den===1||v<den)),r).slice(0,4);
 wrong.splice(pos,0,result);
 return rememberWording(q,{...q,statement:text,alternatives:wrong.map((v,i)=>({label:keys[i],content:fmt(v)})),answer:keys[pos],explanation:'Gabarito '+keys[pos]+' · '+fmt(result)+'\n\n'+why});
}

// The choices are complete proposals, not anonymous letters referring to
// previous alternatives. Each column can contain either member of a pair.
function completionExercise(base,rows,level,slot,r,theme,trace){
 const masks=practiceMasks(rows.length,r),mask=masks[slot];
 const person=practicePick(practiceNames,r);
 const lead=practicePick([
  person+' deve completar um resumo sobre '+theme+'.',
  'Examine os trechos que '+person+' reuniu sobre '+theme+'.',
  'Na conferência de um material sobre '+theme+', '+person+' identificou lacunas em passagens independentes.'
 ],r);
 const body=rows.map((row,i)=>labels146[i]+'. '+varyRule(row.gap,r));
 const options=masks.map(m=>rows.map((row,i)=>row.pair[(m^mask)&(1<<i)?0:1]).join(' / '));
 const statement=[lead,...body,'Assinale a alternativa que preenche corretamente as lacunas, na ordem apresentada.'].join('\n\n');
 const notes=rows.map((row,i)=>labels146[i]+' · '+row.ref+' · '+row.yes+' '+row.why);
 if(trace)trace({completion:true,rows,masks});
 return rememberWording(base,{...base,statement,alternatives:options.map((content,i)=>({label:keys[i],content})),answer:keys[slot],explanation:'Gabarito '+keys[slot]+' · '+options[slot]+'\n\n'+notes.join('\n\n'),cfMode:'Lacunas'});
}

// New exam/catalog selections share references in four arrays. Change
// only in-memory templates. Saved mock exams retain their printed keys.
const previousCatalog=new WeakMap();
function prepareClassified(){
 const dc=levelRows(LEVEL_DC),laws=new Map(PMPE_LEGAL_RULES.map(([code,title,,,raw])=>[code,{title,data:catalogRows(raw)}]));
 const slots=new Map(),stems=new Set();
 for(const q of PMPE_CLASSIFIED_CATALOG){
  if(!q.legalPack&&!q.topicId.startsWith('dc'))continue;
  const pack=laws.get(q.legalPack),data=pack?pack.data:dc;
  const [variant,num]=q.id.split('-').slice(-2).map(Number),index=num-1;
  const l=EXAM_LEVELS.indexOf(q.difficulty),n=pack?index*4+variant:index;
  const key=(q.legalPack||'dc')+'/'+l;
  if(!slots.has(key))slots.set(key,positionsFor('catalog/'+key,pack?100:30));
  const r=learningSeed('catalog/'+q.id);
  const candidates=cfShuffle(data.map((_,i)=>i).filter(i=>i!==index),r);
  const own=i=>pack?legalTopic(q.legalPack,q.topicId,data[i][0])===q.topicId:data[i][0]===q.topicId;
  const indices=cfShuffle([index,...candidates.filter(own),...candidates.filter(i=>!own(i))].slice(0,3+l),r);
  const rows=indices.map(i=>pack?legalPracticeRow(data[i],l,r):{yes:data[i][2],no:data[i][3],why:data[i][1]+'.'});
  const base={...q},theme=pack?pack.title:'Direito Constitucional';
  let revised=applyPractice(base,rows,l,slots.get(key)[n],r,theme,n);
  if(stems.has(revised.statement)&&typeof boardExercise==='function'){
   revised=boardExercise(oldWordings.get(revised),rows.slice().reverse(),l,slots.get(key)[n],theme,n);
  }
  stems.add(revised.statement);
  revised.practiceFactIds=indices.map(i=>pack?'law-'+q.legalPack+'-'+String(i+1).padStart(2,'0'):'dc-f'+i);
  if(pack)revised.sourceRef=pack.title+' • '+[...new Set(rows.map(row=>row.ref))].join(' • ');
  if(q.legalPack==='drogas')revised.explanation+='\n\nAcompanhe também a jurisprudência do STF, especialmente o Tema 506 quanto à cannabis. Este treino aborda o texto legal.';
  previousCatalog.set(q,base);
  Object.assign(q,revised);
 }
}
if(typeof boardExercise==='undefined')prepareClassified();
function variedSeries(t,l,trace){
 const prior=priorSeries(t,l,trace);
 return typeof freshDrill==='function'?prior.map((q,n)=>freshDrill(q,t,l,n)):prior;
}
function variedCfTrack(t,l,trace){
 const prior=priorCfTrack(t,l,trace);
 return typeof freshDrill==='function'?prior.map((q,n)=>freshDrill(q,t,l,n)):prior;
}
