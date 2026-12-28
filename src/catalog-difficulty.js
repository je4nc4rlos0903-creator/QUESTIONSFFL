/* Pedagogical difficulty, not an empirical examination statistic. */
// Use single and double changes so that the majority of the options does not always reveal the key.
function examDistractors(mask,count,level,random){
 const bits=Array.from({length:count},(_,i)=>1<<i);
 for(let i=count-1;i;i--){const j=Math.floor(random()*(i+1));[bits[i],bits[j]]=[bits[j],bits[i]]}
 const [a,b,c,d]=bits;
 const changes=level===2?[a,b,a|c,a|(d||b)]:[a,b,b|c,d?c|d:a|b];
 return changes.map(x=>mask^x);
}
const EXAM_LEVELS=['Fácil','Média','Difícil'];
function difficultyQuestion(t,level,index,statement,correct,wrong,explanation,subtopic){
 const at=(index*3+Math.floor(index/5)+EXAM_LEVELS.indexOf(level))%5;
 const options=wrong.slice();options.splice(at,0,correct);
 if(options.length!==5||new Set(options).size!==5)throw Error('Alternativas repetidas em '+t.id+' '+index+' '+level);
 const ref='sq-pmpe26-level-'+(level==='Fácil'?'':'aocp2-')+t.id.slice(0,2)+'-'+EXAM_LEVELS.indexOf(level)+'-'+String(index+1).padStart(2,'0');
 const source=CATALOG_SOURCES[EXPANSION_SOURCES[t.id]||t.id]||'';
 return {id:ref,catalogId:ref,topicId:t.id,group:t.group,number:1501+index,statement,alternatives:options.map((content,i)=>({label:keys[i],content:String(content)})),answer:keys[at],explanation,subject:t.subject,topic:t.title,subtopic,board:'Autoral — treino PMPE',year:'2026',institution:'PM PE',position:'Soldado',sourceRef:'StudyQuest • treinamento por nível • '+ref,sourceUrl:source,type:'MC',difficulty:level,difficultySource:'Estimativa pedagógica autoral',classificationLocks:['subject','topic','subtopic'],classification:{confidence:'curated',sources:{subject:'Catálogo do edital',topic:'Catálogo do edital',subtopic:'Objetivo de aprendizagem'},needsReview:false}};
}
function levelRows(raw){
 const rows=catalogRows(raw);
 if(rows.length!==30||rows.some(r=>r.length!==5||r.some(x=>!x)))throw Error('Banco por nível incompleto');
 return rows;
}
function curatedLevelQuestions(raw){
 const rows=levelRows(raw),out=[];
 rows.forEach(([topic,concept,truth,misconception,scenario],i)=>{
  const t=PMPE_TOPICS.find(t=>t.id===topic);
  const start=Math.floor(i/5)*5,near=rows.slice(start,start+5),others=near.filter(r=>r[1]!==concept);
  const factId=n=>topic.slice(0,2)+'-f'+n;
  out.push({...difficultyQuestion(t,'Fácil',i,'Em relação a '+concept.toLocaleLowerCase('pt-BR')+', assinale a alternativa correta.',truth,others.map(r=>r[3]),truth,concept),practiceFactIds:[factId(i)]});
  const second=start+(i-start+1+i%3)%5,partner=rows[second],rest=others.filter(r=>r!==partner);
  const pair=(a,b)=>a[1]+' e '+b[1];
  const medium='Considere, separadamente, os dois enunciados a seguir.\n\nI. '+scenario+'\n\nII. '+partner[4]+'\n\nAssinale a alternativa que responde, respectivamente, às questões I e II.';
  out.push({...difficultyQuestion(t,'Média',i,medium,pair(rows[i],partner),[pair(partner,rows[i]),pair(rows[i],rest[0]),pair(rest[1],partner),pair(rest[0],rest[2])],'I. '+concept+' — '+truth+'\nII. '+partner[1]+' — '+partner[2],concept),practiceFactIds:[factId(i),factId(second)]});
  // Combine the target concept with its neighborhood plus another theme of the same group.
  // Three- and four-assertion formats, varied logical patterns and distinct distractors.
  const useFour=i%3===0,indices=[i,start+(i-start+2)%5,(i+10+(i%5))%30,...(useFour?[(i+19)%30]:[])];
  const uniqueIndices=[...new Set(indices)];
  for(let step=1;uniqueIndices.length<(useFour?4:3);step++)if(!uniqueIndices.includes((i+step)%30))uniqueIndices.push((i+step)%30);
  const facts=uniqueIndices.map(n=>rows[n]),roman=['I','II','III','IV'].slice(0,facts.length);
  const full=(1<<facts.length)-1,mask=(i*5+3)&full;
  const label=m=>m===0?'Nenhuma.':m===full?'Todas.':'Apenas '+roman.filter((_,j)=>m&(1<<j)).join(', ')+'.';
  const falseMasks=examDistractors(mask,facts.length,2,()=>((i+3)*7%31)/31).map(label);
  const stem='Em uma avaliação, foram apresentadas as proposições abaixo. Julgue cada uma em sua integralidade, considerando o alcance dos termos empregados e os exemplos citados.\n'+facts.map((r,j)=>roman[j]+'. '+r[(mask&(1<<j))?2:3]).join('\n')+'\nAssinale a alternativa que reúne todas as assertivas corretas.';
  const explanation=facts.map((r,j)=>roman[j]+' — '+((mask&(1<<j))?'correta. ':'incorreta. ')+r[2]).join('\n');
  out.push({...difficultyQuestion(t,'Difícil',i,stem,label(mask),falseMasks,explanation,concept),practiceFactIds:uniqueIndices.map(factId)});

 });
 return out;
}
function logicLevelQuestions(){
 const out=[],topic=code=>PMPE_TOPICS.find(t=>t.id===code);
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 const frac=(a,b)=>{const d=gcd(a,b);return (a/d)+'/'+(b/d)};
 const choose=(n,k)=>{let a=1;for(let j=1;j<=k;j++)a=a*(n-j+1)/j;return Math.round(a)};
 function add(level,i,code,stem,correct,wrong,exp,sub){
  // Numeric distractors use nearby results; all options must be distinct.
  const good=String(correct),alts=[...new Set(wrong.map(String))].filter(x=>x!==good);
  if(typeof correct==='number')for(let d=1;alts.length<4;d++)if(!alts.includes(String(correct+d)))alts.push(String(correct+d));
  out.push(difficultyQuestion(topic(code),level,i,stem,good,alts.slice(0,4),exp,sub));
 }
 const nouns=['relatórios','pastas','fichas','registros','formulários'];
 for(let j=0;j<5;j++){
  const n=nouns[j],a=7+j,b=5+j,c=2+j,N=20+j*3,red=3+j,blue=5+j,k=6+j;
  const p=['A sala está aberta','O relatório chegou','A equipe está pronta','A inscrição foi aceita','O arquivo foi salvo'][j];
  const q=['o cadastro foi validado','a senha está correta','o prazo terminou','o acesso foi liberado','a cópia foi feita'][j];
  // 30 each level = 6 families × 5 contexts.
  add('Fácil',j,'rl01','Qual é a negação da proposição “'+p+'”?','Não é verdade que '+p.toLowerCase()+'.',['É necessariamente verdadeiro que '+p.toLowerCase()+'.','Talvez '+p.toLowerCase()+'.','A proposição não tem valor lógico.','A proposição e sua negação são sempre verdadeiras.'],'Negar uma proposição simples inverte seu valor lógico.','Negação');
  const pval=[true,true,false,false,true][j],qval=[true,false,true,false,true][j],trueCount=Number(pval)+Number(qval);
  add('Fácil',5+j,'rl01','No registro de '+n+', P é '+(pval?'verdadeira':'falsa')+' e Q é '+(qval?'verdadeira':'falsa')+'. Quantas proposições entre P, Q e (P ∧ Q) são verdadeiras?',trueCount+Number(pval&&qval),[0,1,2,3,4],'A conjunção é verdadeira somente quando ambas são verdadeiras. Contagem: '+(trueCount+Number(pval&&qval))+'.','Valores lógicos');
  add('Fácil',10+j,'rl03','Em uma caixa há '+a+' '+n+' do conjunto A e '+b+' do conjunto B, sem itens comuns. Quantos itens pertencem a A ou B?',a+b,[a,b,a*b,a-b],'Como os conjuntos são disjuntos, somam-se '+a+' e '+b+'.','União disjunta');
  add('Fácil',15+j,'rl04','Há '+a+' modelos de crachá e '+b+' cores de cordão. Escolhendo um de cada, quantos pares distintos são possíveis?',a*b,[a+b,a,b,a*b-1],'Pelo princípio multiplicativo: '+a+' × '+b+' = '+a*b+'.','Princípio multiplicativo');
  add('Fácil',20+j,'rl04','Uma caixa contém '+red+' fichas verdes e '+blue+' azuis, equiprováveis. Qual é a probabilidade de retirar uma verde?',frac(red,red+blue),[frac(blue,red+blue),frac(red,blue),frac(1,red+blue),'1/1'],'Casos favoráveis sobre total: '+red+'/'+(red+blue)+'.','Probabilidade simples');
  add('Fácil',25+j,'rl02','Todos os '+n+' do lote A foram revisados. O item '+(j+1)+' pertence ao lote A. O que necessariamente se conclui?','O item '+(j+1)+' foi revisado.',['Nenhum item do lote foi revisado.','O item não pertence ao lote A.','Todos os itens de qualquer lote foram revisados.','Somente o item indicado foi revisado.'],'A propriedade de todos os elementos de A vale para cada elemento específico de A.','Dedução');
  add('Média',j,'rl01','Um relatório consignou, simultaneamente, duas condições. Sem acrescentar informações à análise, assinale a alternativa que contradiz exatamente a declaração “'+p+' e '+q+'”.','Não é verdade que '+p.toLowerCase()+' ou não é verdade que '+q+'.',['Não é verdade que '+p.toLowerCase()+' e não é verdade que '+q+'.',p+' ou '+q+'.',p+' e '+q+'.','Se '+p.toLowerCase()+', então '+q+'.'],'Pela lei de De Morgan, ¬(P ∧ Q) equivale a ¬P ∨ ¬Q.','De Morgan');
  add('Média',5+j,'rl02','No procedimento em análise, admite-se como verdadeira a seguinte regra: se '+p.toLowerCase()+', então '+q+'. Verificou-se que não é verdade que '+q+'. Qual conclusão é válida?','Não é verdade que '+p.toLowerCase()+'.',[p+'.','É verdade que '+q+'.','Nada pode ser concluído sobre a primeira proposição.','As duas proposições são necessariamente verdadeiras.'],'De P → Q e ¬Q segue ¬P, por modus tollens.','Modus tollens');
  add('Média',10+j,'rl03','Um sistema mantém '+N+' registros. A consulta pelo filtro A retorna '+a+' ocorrências e a consulta pelo filtro B retorna '+b+'. Se '+c+' registros satisfazem simultaneamente os dois filtros, quantos registros deixam de aparecer em ambas as consultas, ou seja, não atendem a nenhum dos critérios?',N-a-b+c,[N-a-b,a+b-c,N-c,N-a+b],'A união tem '+a+' + '+b+' − '+c+' = '+(a+b-c)+' elementos; subtraia do total.','Inclusão-exclusão');
  add('Média',15+j,'rl04','Uma escala dispõe de '+(k+2)+' integrantes, dos quais dois estão impedidos de participar da diligência. Entre os demais, quantas duplas distintas podem ser constituídas, sem atribuição de funções específicas?',choose(k,2),[k*(k-1),k*2,k+2,choose(k,2)+1],'Excluídos os dois impedidos, restam '+k+' integrantes. Cada dupla ordenada é contada duas vezes: C('+k+',2) = '+k+' × '+(k-1)+' / 2.','Combinações');
  add('Média',20+j,'rl04','Para definir a escala, cada um dos '+(red+blue)+' servidores depositou uma ficha idêntica em uma urna, exceto pela cor. Há '+blue+' fichas azuis e as demais são verdes. Se duas fichas forem sorteadas ao acaso, sem reposição, qual a probabilidade de ambas serem verdes?',frac(red*(red-1),(red+blue)*(red+blue-1)),[frac(red,red+blue),frac(red*red,(red+blue)**2),frac(blue*(blue-1),(red+blue)*(red+blue-1)),frac(1,red+blue)],'Multiplique '+red+'/'+(red+blue)+' por '+(red-1)+'/'+(red+blue-1)+'.','Probabilidade sem reposição');
  add('Média',25+j,'rl02','No processamento de '+n+', o envio pressupõe conferência prévia. A preparação antecede a conferência, e o arquivamento somente é autorizado depois do envio. Considerando uma etapa por vez, qual sequência atende às exigências?','Preparar '+n+' → conferência → envio → arquivamento',['Envio → preparar '+n+' → conferência → arquivamento','Conferência → preparar '+n+' → envio → arquivamento','Arquivamento → envio → conferência → preparar '+n,'Preparar '+n+' → arquivamento → conferência → envio'],'A relação de precedência é transitiva; a única sequência listada que respeita todas as restrições começa pela preparação e termina no arquivamento.','Ordenação lógica');
  const tables=[
   ['(P → Q) ∧ (Q → P)',2,'Verdadeira quando P e Q têm o mesmo valor.'],
   ['(P ∧ Q) ∨ (¬P ∧ ¬Q)',2,'Verdadeira nas linhas VV e FF.'],
   ['(P → Q) ∧ (P ∨ Q)',2,'Verdadeira nas linhas VV e FV.'],
   ['(P ∨ Q) ∧ ¬(P ∧ Q)',2,'A disjunção exclusiva é verdadeira nas linhas VF e FV.'],
   ['(P → Q) ∨ (Q → P)',4,'Pelo menos uma das duas implicações é verdadeira em cada valoração.']
  ];
  const [formula,valid,proof]=tables[j];
  add('Difícil',j,'rl01','Um sistema admite qualquer combinação de valores lógicos para duas proposições independentes, a saber, P: “'+p+'” e Q: “'+q+'”. A fórmula '+formula+' é verdadeira para quantas das quatro valorações possíveis?',valid,[0,1,2,3,4],proof,'Tabela-verdade composta');
  add('Difícil',5+j,'rl02','Em uma auditoria, constatou-se que todo item revisado recebeu numeração e que nenhum dos itens numerados deixou de ser registrado. Não há outras informações disponíveis. O lote '+n+' contém um item revisado. Avalie as conclusões: I. Esse item foi numerado. II. Esse item tem registro. III. Todo item com registro foi revisado. Quais são necessárias?','Apenas I e II.',['Apenas II e III.','Apenas I e III.','Apenas III.','I, II e III.'],'A inclusão revisados ⊆ numerados ⊆ registrados garante I e II, mas não a recíproca III.','Encadeamento de premissas');
  const X=12+j,Y=11+j,Z=10+j,AB=4+j,AC=3+j,BC=2+j,ABC=1+j,un=X+Y+Z-AB-AC-BC+ABC;
  add('Difícil',10+j,'rl03','Na consolidação de três cadastros de '+n+', pretende-se eliminar as duplicidades sem excluir nenhum item distinto. Os cadastros têm '+X+', '+Y+' e '+Z+' elementos. As interseções dois a dois têm '+AB+', '+AC+' e '+BC+' elementos, incluindo os '+ABC+' comuns aos três. Quantos pertencem a pelo menos um conjunto?',un,[X+Y+Z,X+Y+Z-AB-AC-BC,un+ABC,un-1],'Inclusão-exclusão: '+X+' + '+Y+' + '+Z+' − '+AB+' − '+AC+' − '+BC+' + '+ABC+' = '+un+'.','Três conjuntos');
  add('Difícil',15+j,'rl04','Para constituir uma comissão, estão disponíveis '+(k+1)+' pessoas. Uma delas declarou-se impedida. Entre as demais, serão designados um coordenador e dois auxiliares com atribuições idênticas, vedada a acumulação. Quantas composições distintas são possíveis?',k*choose(k-1,2),[choose(k,3),k*(k-1)*(k-2),choose(k,2),k*choose(k,2)],'Exclua quem declarou impedimento. Escolha o coordenador em '+k+' modos; os auxiliares em C('+ (k-1)+',2) = '+choose(k-1,2)+' modos.','Combinação com função distinta');
  add('Difícil',20+j,'rl04','Uma urna contém '+red+' fichas verdes e '+blue+' azuis. Após o sorteio aleatório de duas fichas sem reposição, o fiscal informa apenas que a dupla sorteada não é composta exclusivamente de fichas azuis. Diante dessa informação, qual a probabilidade de ambas serem verdes?',frac(choose(red,2),choose(red+blue,2)-choose(blue,2)),[frac(choose(red,2),choose(red+blue,2)),frac(red,red+blue),frac(1,red+blue),frac(red-1,red+blue-1)],'No universo condicionado, exclua as duplas exclusivamente azuis. Há '+choose(red,2)+' duplas verdes entre '+(choose(red+blue,2)-choose(blue,2))+' duplas com ao menos uma verde.','Probabilidade condicional');
  const v=3+j;
  add('Difícil',25+j,'rl03','Para distribuir as vagas de capacitação complementar, foram consultadas '+(5*v+5)+' pessoas. '+(3*v+3)+' fizeram A e '+(2*v+2)+' fizeram B; '+v+' não fizeram nenhum. Se a inscrição complementar for restrita a quem concluiu um único curso, quantas pessoas poderão inscrever-se?',3*v+5,[v,4*v+5,5*v+5,2*v+3],'A união é '+(4*v+5)+'. A interseção é '+v+'; a diferença simétrica tem '+(4*v+5)+' − '+v+' = '+(3*v+5)+'.','Diferença simétrica');
 }
 return out;
}
function difficultyCatalogBuild(){
 const all=[...curatedLevelQuestions(LEVEL_PT),...curatedLevelQuestions(LEVEL_HI),...logicLevelQuestions(),...curatedLevelQuestions(LEVEL_IN),...curatedLevelQuestions(LEVEL_DC),...curatedLevelQuestions(LEVEL_DH)];
 if(all.length!==540||new Set(all.map(q=>q.id)).size!==540)throw Error('Banco por nível inválido: '+all.length);
 return all.map((q,i)=>({...q,number:1501+i}));
}
