// Cadernos autorais. Os comandos e a correção usam a mesma matriz de proposições.
// A ordem e os IDs fazem parte da persistência. Acrescente novas séries sem reordenar.
const CF_NAMES=['Princípios fundamentais','Direitos e garantias fundamentais','Organização do Estado','Organização dos Poderes','Defesa do Estado e das instituições democráticas','Tributação e orçamento','Ordem econômica e financeira','Ordem social','Disposições constitucionais gerais'];
const CF_ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX'];
const CF_RANGES=['1º–4º','5º–17','18–43','44–135','136–144','145–169','170–192','193–232','233–250'];
const CF_URL='https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
function cfRule(row,scenario){
 const [ref,a,b,why]=row.split('|'),sentence=scenario||a+'|'+b;
 const match=sentence.match(/\[([^|]+)\|([^\]]+)\]/);
 if(!match)throw Error('Contraste inválido: '+ref);
 return {ref:'Art. '+ref,why,yes:sentence.replace(match[0],match[1]),no:sentence.replace(match[0],match[2]),gap:sentence.replace(match[0],'_____'),pair:[match[2],match[1]]};
}
function cfShuffle(items,rng){
 for(let i=items.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[items[i],items[j]]=[items[j],items[i]]}
 return items;
}
// Changed content gets an independent ID. Previous attempts remain attached to the original questions.
function cfId(t,l,n,legacy=false){return 'cf88-'+(t+1)+'-'+(l&&!legacy?'aocp2-':'')+l+'-'+String(n+1).padStart(3,'0')}
function cfBuild(t,l,track=t,legacy=false){
 const rights=track===10;
 const rows=track===9?FIFTH_ONLY:CF_RULES[t].trim().split('\n'),cases=CF_CASES[t],rng=learningSeed('CF88-v1:'+(rights?10:t)+':'+l);
 const slots=cfShuffle(Array.from({length:100},(_,i)=>i%5),rng);
 const bank=[],seen=new Set(),applied=new Map(t===1&&!legacy?[...cases,...CF_FIFTH_CASES]:cases);
 for(let n=0;n<100;n++){
  const variant=n%4,base=Math.floor(n/4),pos=slots[n],id=track===t?cfId(t,l,n,legacy):cfTrackId(track,l,n);
  const direct=(l===0||rights&&l===1)&&variant<2,gaps=l===0&&!direct,negative=variant%2===1;
  const step=Math.floor(n/20),offset=step*12;
  const size=direct?5:l===2?5:gaps||variant<2?3:4;

  // The archived mixed series must reproduce the exact pre-1.4.5 items.
  const oldCase=legacy&&(l===2&&variant<2||l===1&&variant===3)&&base%5===variant?cases[(Math.floor(base/5)+variant)%cases.length]:null;
  const focus=rights?offset+(n%20)%12:oldCase?oldCase[0]:base;
  let indices;
  do{
   const rest=cfShuffle((rights?Array.from({length:12},(_,i)=>offset+i):rows.map((_,i)=>i)).filter(i=>i!==focus),rng);
   indices=[focus,...rest.slice(0,size-1)];
   if(l&&!rights&&!legacy){
    // Include a case without displacing the rotation through all 25 provisions.
    const caseId=cases[n%cases.length][0];
    if(!indices.some(i=>applied.has(i)))indices[1]=caseId;
    cfShuffle(indices,rng);
   }
  }while(seen.has([...indices].sort().join(',')));
  seen.add([...indices].sort().join(','));
  const rules=indices.map((i,j)=>rights?rightsEntry(i,l===2||l===1&&j<2||l===0&&n%20>=12&&j===0,l):cfRule(rows[i],legacy?(j===0&&oldCase?oldCase[1]:null):l?applied.get(i):null));
  const labels=CF_ROMAN.slice(0,size);
  let statement,choices,notes,mode;
  const limit=(1<<size)-1,mask=gaps?limit:1+Math.floor(rng()*(limit-1));
  const bit=(m,j)=>Number(Boolean(m&(1<<j)));
  const comment=(r,right)=>r.ref+' · '+(right?'Correta. ':'Incorreta. Veja a correção. ')+r.yes+' '+r.why;
  if(direct){
   mode=negative?'Incorreta':'Correta';
   statement=rights?'Considerando a Constituição Federal e o tema “'+RIGHTS_STEPS[step].split(' · ')[0]+'”, assinale a alternativa '+mode.toUpperCase()+'.':'À luz da CF/88, quanto ao Título '+CF_ROMAN[t]+' ('+CF_NAMES[t]+'), assinale a alternativa '+mode.toUpperCase()+'.';
   if(l)statement='Em uma atividade de formação sobre '+RIGHTS_STEPS[step].split(' · ')[0].toLowerCase()+', foram apresentadas as conclusões abaixo. À luz da Constituição Federal, assinale a única alternativa '+mode.toUpperCase()+'.';
   cfShuffle(rules,rng);
   statement+=' Considere os dispositivos '+[...new Set(rules.map(r=>r.ref))].join(' • ')+'.';
   choices=rules.map((r,j)=>((j===pos)!==negative)?r.yes:r.no);
   notes=rules.map((r,j)=>keys[j]+') '+comment(r,(j===pos)!==negative));
  }else{
   const vf=!gaps&&variant>=2;
   mode=gaps?'Lacunas':vf?'V ou F':negative?'Incorretas':'Corretas';
   const describe=m=>{
    if(gaps)return rules.map((r,j)=>r.pair[bit(m,j)]).join(' / ');
    if(vf)return rules.map((_,j)=>bit(m,j)?'V':'F').join(' – ');
    const hits=labels.filter((_,j)=>Boolean(bit(m,j))!==negative);
    return hits.length===0?'Nenhuma assertiva.':hits.length===size?'Todas as assertivas.':'Apenas '+hits.join(', ')+'.';
   };
   const alternatives=cfShuffle(Array.from({length:limit+1},(_,i)=>i).filter(i=>i!==mask),rng);
   const near=alternatives.filter(m=>((m^mask)&((m^mask)-1))===0).slice(0,l===2?3:2);
   const distractors=l&&!legacy?examDistractors(mask,size,l,rng):near.concat(alternatives.filter(m=>!near.includes(m)).slice(0,4-near.length));
   cfShuffle(distractors,rng);distractors.splice(pos,0,mask);
   choices=distractors.map(describe);
   const command=gaps?'Assinale a alternativa que preenche corretamente as lacunas, na ordem apresentada.':vf?'Julgue os itens e assinale a sequência correta de verdadeiro (V) ou falso (F).':'Assinale a alternativa que identifica as assertivas '+mode.toUpperCase()+'.';
   const intro=!l||legacy?'À luz da Constituição Federal de 1988, analise os itens a seguir.':rights?
    ['','Considere as situações e as proposições relativas a '+RIGHTS_STEPS[step].split(' · ')[0].toLowerCase()+'. Julgue cada conclusão conforme a Constituição Federal.','À luz da Constituição Federal, examine os casos independentes a seguir. Para cada um, verifique se a consequência jurídica indicada decorre dos fatos narrados.'][l]:
    (l===1?'Considerando as disposições constitucionais sobre ':'No que concerne a ')+CF_NAMES[t].toLowerCase()+(l===1?', analise as afirmativas e a solução proposta para cada caso hipotético.':', examine a conformidade das assertivas com a Constituição Federal, inclusive quanto às ressalvas aplicáveis às situações descritas.');
   statement=intro+'\n\n'+rules.map((r,j)=>labels[j]+'. '+(gaps?r.gap:bit(mask,j)?r.yes:r.no)).join('\n\n')+'\n\n'+command;
   notes=rules.map((r,j)=>labels[j]+' · '+(gaps?'Preencha com “'+r.pair[1]+'”. '+r.ref+' · '+r.yes+' '+r.why:comment(r,bit(mask,j))));
   notes.push('Por que as outras opções falham? '+distractors.map((m,i)=>i===pos?'':keys[i]+' diverge '+(gaps?'na lacuna ':'no item ')+labels.find((_,j)=>bit(mask,j)!==bit(m,j))).filter(Boolean).join(' • ')+'.');
  }
  const ref=rules.map(r=>r.ref).join(' • '),difficulty=EXAM_LEVELS[l];
  const explanation='Gabarito '+keys[pos]+' · '+(direct?(negative?'A questão pede a única afirmação incorreta.':'A questão pede a única afirmação correta.'):choices[pos])+'\n\n'+notes.join('\n\n');
  bank.push({id,catalogId:id,number:n+1,subject:'Direito Constitucional',topic:CF_NAMES[t],subtopic:rights?RIGHTS_STEPS[step]:track===9?'Art. 5º':'CF/88 · Título '+CF_ROMAN[t],cfTitle:t+1,cfLevel:l,cfMode:mode,sourceRef:'CF/88 · '+ref,sourceUrl:CF_URL,board:'Autoral · estilo Instituto AOCP',type:'MC',difficulty,difficultySource:'Estimativa pedagógica',statement,alternatives:choices.map((content,j)=>({label:keys[j],content})),answer:keys[pos],explanation,practiceFactIds:indices.map(i=>rights?'cf88-art6a16-f'+i:track===9&&i>=22?'cf88-art5-f'+i:'cf88-'+t+'-'+i),classificationLocks:['subject','topic','subtopic']});
 }
 return bank;
}
function cfShelf(){
 const hist=attemptHistoryIndex(S.attempts),owned=new Set(S.questions.map(q=>q.id)),latest=S.results.slice().reverse().find(r=>r.cfBlock);
 const card=t=>'<article class="cf-card"><small>TÍTULO '+CF_ROMAN[t===11?3:t>=9?1:t]+' · '+(t===3?'Bloco 1 · 1 a 100':t>=9?cfTrackName(t):'Arts. '+(t===1?'5º–16':t===2?'18–33 e 37–42':CF_RANGES[t]))+'</small><h3>'+esc(cfTrackTopic(t))+'</h3>'+
 '<div class="cf-levels">'+EXAM_LEVELS.map((level,l)=>{
  let done=0;for(const k of cfTrackIds(t,l)){if(owned.has(k)&&hist.get(k)?.graded)done++}
  return '<button class="btn cf-level" data-action="cf-open" data-id="'+t+'-'+l+'"><span>'+['Fácil','Médio','Difícil'][l]+'</span><small>'+done+'/100</small><progress value="'+done+'" max="100"></progress></button>';
 }).join('')+'</div></article>';
 return '<section class="panel stack cf-shelf"><div class="row between wrap-row"><div><small>Direito Constitucional · PMPE</small><h2>Constituição Federal de 1988</h2></div><a class="btn sm" href="'+CF_URL+'" target="_blank" rel="noopener noreferrer">Consultar Planalto ↗</a></div>'+
 '<p>Escolha um título e um nível. Cada série tem 100 exercícios em cinco etapas de 20. O progresso conta questões corrigidas, inclusive erros.</p>'+
 '<p><strong>Foco PMPE · edital 001/2026:</strong> títulos I a V, com exercícios já existentes nos temas do programa. Os arts. 127–135 (Funções Essenciais à Justiça) também fazem parte do programa. As séries complementares ficam separadas.</p>'+
 '<div class="cf-grid">'+[0,9,10,2,3,11,4].map(card).join('')+'</div>'+
 '<details class="panel stack"><summary>Biblioteca complementar · títulos VI a IX (1.200 questões)</summary><p>Estudo opcional, não entra na rotina nem no mapa PMPE.</p><div class="cf-grid">'+[5,6,7,8].map(card).join('')+'</div></details>'+
 '<details><summary>Título II · série anterior e progresso</summary><p>Estes blocos antigos misturam artigos. O progresso desta edição foi preservado. O nível fácil compartilha as questões exclusivas do art. 5º com a série atual.</p>'+card(1)+'</details>'+
 (latest?btn('Rever último gabarito da CF/88','cf-last','book'):'')+
 '<details><summary>Origem e critérios de dificuldade</summary><p>Treinos autorais inspirados nas provas de Soldado da PMPE (2024) e da PMGO (2022), organizadas pelo Instituto AOCP. Nos arts. 6º a 16, cada nível combina 60 regras com situações de aplicação. Os conceitos são revisitados com alternativas diferentes. Não são questões oficiais. Os níveis são estimativas.</p><p>Fácil · reconhecimento e lacunas. Médio · casos e aplicação de regras no estilo AOCP. Difícil · cinco itens, exceções e alternativas próximas, com exigência um pouco maior. As novas versões mantêm o histórico de cada posição. O segundo bloco de Poderes tem contador próprio. Os títulos VI a IX ampliam o programa cadastrado. O ADCT não faz parte destes nove títulos.</p></details></section>';
}
function cfOpen(key){
 if(!/^(?:[0-9]|1[01])-[012]$/.test(key))return;
 const [t,l]=key.split('-').map(Number),trackIds=cfTrackIds(t,l),hist=attemptHistoryIndex(S.attempts);
 const steps=Array.from({length:5},(_,i)=>{
  const ids=trackIds.slice(i*20,i*20+20),graded=ids.map(k=>hist.get(k)?.graded).filter(Boolean);
  return '<div class="row between wrap-row"><div style="flex:1;min-width:0">'+(t===10||t===11?'<small style="display:block">'+esc((t===11?POWER_STEPS:RIGHTS_STEPS)[i])+'</small>':'')+'<strong>Questões '+((t===11?100:0)+20*i+1)+' a '+((t===11?100:0)+20*i+20)+'</strong><small style="display:block">'+graded.length+' corrigidas · '+graded.filter(a=>a.correct&&!a.guessed).length+' acertos seguros</small></div>'+btn(graded.length===20?'Refazer':'Iniciar','cf-start','arrow','sm','data-id="'+key+'-'+i+'"')+'</div>';
 });
 modal(cfTrackName(t)+' · '+EXAM_LEVELS[l],'<div class="stack"><h3>'+esc(cfTrackTopic(t))+'</h3>'+(S.session?'<p>Conclua a sessão ativa antes de iniciar outra.</p>'+btn('Retomar','resume','arrow','primary'):aocpShortcut(({0:'dc01',9:'dc02',10:'dc02',2:'dc03',3:'dc04',11:'dc04',4:'dc05'})[t],l,t===9?'5':t===10?'6':'')+'<label class="check-label"><input type="checkbox" id="cf-clock"> Mostrar cronômetro</label>'+steps.join('')+btn('Resolver as 100 questões','cf-start','book','primary','data-id="'+key+'-5"')+'<small>Iniciar repete a faixa inteira. Só as questões escolhidas entram no banco pessoal. Sinalizações e edições pessoais são preservadas.</small>')+'</div>');
}
async function cfStart(key){
 if(!/^(?:[0-9]|1[01])-[012]-[0-5]$/.test(key)||S.session)return;
 const [t,l,b]=key.split('-').map(Number),all=variedCfTrack(t,l),slice=b===5?all:all.slice(b*20,b*20+20);
 const personal=new Map(S.questions.map(q=>[q.id,q]));
 const items=slice.map(q=>exerciseForOwner(personal.get(q.id),q)).filter(q=>!learningExcluded(q,S)&&(t>=5&&t<=8||pmpeCfQuestionAllowed(q)));
 if(items.length<slice.length&&!confirm('Há itens sinalizados ou incompletos. Iniciar com '+items.length+' disponíveis?'))return;
 const name='CF/88 · '+cfTrackName(t)+' · '+EXAM_LEVELS[l]+' · '+(b===5?(t===11?'101–200':'1–100'):((t===11?100:0)+b*20+1)+'–'+((t===11?100:0)+b*20+20));
 return reverseStart(items,name,!!$('#cf-clock')?.checked,false,key);
}
function cfComments(q,selected){
 const source=aocpSource(q),url=source?'':q.cfTitle?CF_URL:safeSourceUrl(q.sourceUrl,true);
 return guideMarkup(q,selected)+'<div class="cf-comments">'+String(q.explanation||'Sem comentário cadastrado.').split('\n\n').map(x=>'<p>'+reverseHighlight(x)+'</p>').join('')+'</div>'+source+(url?'<a class="btn sm" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">Consultar fonte ↗</a>':'');
}
function cfReview(r){
 return '<section class="panel stack cf-shelf"><h2>Gabarito comentado</h2>'+r.answers.map((a,i)=>'<details><summary>'+(i+1)+' · '+esc(a.selected?reverseStatus(a):'Em branco')+' · Marcada '+esc(a.selected||'—')+' · Gabarito '+esc(a.answer||'—')+'</summary><p class="pre">'+esc(a.statement)+'</p>'+(a.cfChoices||[]).map(x=>'<p>'+esc(x.label+') '+x.content)+'</p>').join('')+cfComments(a)+'</details>').join('')+'</section>';
}
