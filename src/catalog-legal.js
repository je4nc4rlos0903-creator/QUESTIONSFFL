/* Each diploma has 25 independently authored rule cards, 4 exercise formats
   per card and level. Stable IDs keep existing imports/edits intact. */
function legalTopic(pack,defaultTopic,ref){
 if(pack!=='cf')return defaultTopic;
 const article=Number(ref.match(/^Art\. (\d+)/)?.[1]);
 return [1,2,3,4].includes(article)?'dc01':[18,37].includes(article)?'dc03':article===44?'dc04':[136,144].includes(article)?'dc05':'dc02';
}
function legalCatalogBuild(){
 const out=[],roman=['I','II','III','IV','V'];
 for(const [pack,title,topicId,source,raw] of PMPE_LEGAL_RULES){
  const rows=catalogRows(raw);
  if(rows.length!==25||new Set(rows.map(r=>r[1])).size!==25||rows.some(r=>r.length!==5||r.some(x=>!x)))throw Error('Banco jurídico inválido: '+pack+' ('+rows.length+')');
  const url=pack==='hediondos'?'https://www.planalto.gov.br/ccivil_03/leis/l8072compilada.htm':CATALOG_SOURCES[source];
  if(!url)throw Error('Fonte jurídica ausente: '+pack);
  const factId=i=>'law-'+pack+'-'+String(i+1).padStart(2,'0');
  const proof=(row)=>row[0]+' — '+row[2];
  const disclaimer=pack==='drogas'?' Acompanhe também a jurisprudência do STF, especialmente o Tema 506 quanto à cannabis; os exercícios identificados como texto legal não substituem a interpretação judicial.':'';
  function add(level,variant,i,question,correct,wrong,explanation,indices=[i]){
   const [provision,concept]=rows[i],t=PMPE_TOPICS.find(x=>x.id===legalTopic(pack,topicId,provision));
   const position=(i*3+variant+level*2)%5,choices=wrong.slice();
   choices.splice(position,0,correct);
   if(!t||choices.length!==5||new Set(choices).size!==5)throw Error('Alternativas inválidas: '+pack+' '+i+' '+level+' '+variant);
   const id='sq-pmpe26-law-'+(level?'aocp2-':'')+pack+'-'+level+'-'+variant+'-'+String(i+1).padStart(2,'0');
   out.push({id,catalogId:id,topicId:t.id,group:t.group,number:2041+out.length,
    statement:title+' — '+question,alternatives:choices.map((content,j)=>({label:keys[j],content})),answer:keys[position],
    explanation:explanation+disclaimer,subject:t.subject,topic:t.title,subtopic:concept,board:'Autoral — treino PMPE',
    year:'2026',institution:'PM PE',position:'Soldado',sourceRef:title+' • '+[...new Set(indices.map(n=>rows[n][0]))].join('; '),
    sourceUrl:url,type:'MC',difficulty:EXAM_LEVELS[level],difficultySource:'Estimativa pedagógica autoral',
    legalPack:pack,legalProvision:provision,legalFormat:['direta','aplicação','assertivas'][level]+'-'+(variant+1),
    practiceFactIds:indices.map(factId),classificationLocks:['subject','topic','subtopic'],
    classification:{confidence:'curated',sources:{subject:'Catálogo do edital',topic:'Catálogo do edital',subtopic:'Dispositivo jurídico'},needsReview:false}});
  }
  rows.forEach((r,i)=>{
   const [ref,concept,truth,error,scenario]=r;
   // Nearby concepts are used as alternatives; the source rule card remains identical
   // across the twelve recall, application and assertion formats.
   const offsets=(a)=>a.map(n=>(i+n)%rows.length);
   const others=offsets([1,2,3,4]).map(n=>rows[n]),remote=offsets([5,10,15,20]).map(n=>rows[n]);
   add(0,0,i,'Sobre '+concept.toLocaleLowerCase('pt-BR')+', assinale a alternativa correta.',truth,[error,...others.slice(0,3).map(x=>x[3])],proof(r));
   add(0,1,i,'Revisão de '+concept.toLocaleLowerCase('pt-BR')+' e temas correlatos. Assinale a única afirmativa INCORRETA.',error,others.map(x=>x[2]),'A alternativa indicada está incorreta. '+proof(r),[i,...offsets([1,2,3,4])]);
   add(0,2,i,'A qual conceito corresponde a regra a seguir? '+truth,concept,others.map(x=>x[1]),proof(r));
   add(0,3,i,'Identifique a única associação correta entre tema e regra legal (revisão: '+concept+').',concept+' — '+truth,remote.map(x=>x[1]+' — '+x[3]),proof(r));
   add(1,0,i,scenario+' Considerados exclusivamente os fatos narrados, assinale a alternativa que enuncia o fundamento jurídico aplicável ao caso.',truth,[error,...remote.slice(0,3).map(x=>x[3])],proof(r));
   add(1,1,i,scenario+' Para fundamentar a solução do caso, é preciso delimitar o objeto da controvérsia. Qual dos temas a seguir incide diretamente na hipótese narrada?',concept,others.map(x=>x[1]),proof(r));
   add(1,2,i,scenario+' Ao examinar o caso, um servidor emitiu o seguinte parecer: “'+error+'” Assinale a alternativa que retifica o equívoco à luz do diploma indicado.',truth,others.map(x=>x[3]),'A premissa está incorreta. '+proof(r));
   const j=(i+2)%25,s=rows[j],pair=(a,b)=>'Caso I: '+a+' Caso II: '+b;
   add(1,3,i,'Duas consultas independentes foram submetidas à análise da autoridade competente.\nI. '+scenario+'\nII. '+s[4]+'\nAssinale a alternativa que, na ordem apresentada, indica a orientação jurídica pertinente a cada consulta, sem transpor a regra de uma situação para a outra.',
    pair(truth,s[2]),[pair(error,s[2]),pair(truth,s[3]),pair(error,s[3]),pair(s[2],truth)], 'I. '+proof(r)+'\nII. '+proof(s),[i,j]);
   // Larger sets, varied truth patterns and different formats; no fixed correct-letter bias.
   for(let v=0;v<4;v++){
    const size=[3,4,4,5][v],indices=offsets([[0,3,9],[0,2,11,17],[0,5,13,21],[0,4,8,12,19]][v]),full=(1<<size)-1;
    const mask=(i*7+v*11+3)%full+1; // at least one true; some all true
    const facts=indices.map(n=>rows[n]),labels=roman.slice(0,size);
    const invert=v===2,sequence=v===1||v===3,answerMask=invert?full^mask:mask;
    const label=m=>sequence?labels.map((_,k)=>m&(1<<k)?'V':'F').join(' – '):m===0?'Nenhuma.':m===full?'Todas.':'Apenas '+labels.filter((_,k)=>m&(1<<k)).join(', ')+'.';
    const wrong=examDistractors(answerMask,size,2,()=>((i+v*3)%25)/25).map(label);
    const stem='Considere as hipóteses independentes e as proposições jurídicas a seguir. Julgue a orientação apresentada para cada situação com fundamento no texto legal indicado.\n'+facts.map((x,k)=>labels[k]+'. '+(k<2?x[4]+' A respeito do tema, propôs-se a seguinte interpretação: “'+x[mask&(1<<k)?2:3]+'”':x[mask&(1<<k)?2:3])).join('\n')+'\n'+(sequence?'Assinale a sequência de verdadeiro (V) e falso (F).':invert?'Quais assertivas estão INCORRETAS?':'Quais assertivas estão corretas?');
    const explanation=facts.map((x,k)=>labels[k]+' — '+(mask&(1<<k)?'Verdadeira. ':'Falsa. ')+proof(x)).join('\n');
    add(2,v,i,stem,label(answerMask),wrong,explanation,indices);
   }
  });
 }
 if(out.length!==4200||new Set(out.map(q=>q.id)).size!==4200||new Set(out.map(q=>q.statement)).size!==4200)throw Error('Banco jurídico incompleto ou repetido');
 return out;
}
