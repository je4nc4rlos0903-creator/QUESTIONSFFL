// Os elementos entre colchetes são o objeto da análise, nunca a classificação.
const readingObjects='a rota de fuga|a obra do cais|a vistoria das pontes|a entrega de alimentos|a feira de ciências|a coleta seletiva|a sinalização do parque|a campanha de vacinação|a busca por sobreviventes|a reforma do mercado|a operação de resgate|a limpeza do rio|a fiscalização das praias|a instalação dos sensores|a mostra de cinema|a coleta de amostras|a partida da balsa|a construção da escola|a avaliação dos danos|a travessia dos ciclistas|a audiência pública|a oficina de robótica|a proteção das nascentes|a demarcação da trilha|a distribuição de livros|a retirada dos veículos|a ampliação do porto|a mudança no trânsito|a recuperação do acervo|a manutenção dos túneis|a restauração dos azulejos|a transferência dos pacientes|a identificação das vítimas|a inspeção dos hidrantes|a reabertura do teatro|a liberação da pista|a corrida de rua|a inauguração da praça|a defesa do manguezal|a reunião do conselho|a avaliação dos projetos|a seleção dos bolsistas|a busca de voluntários'.split('|');
const readingPeople='a diretora|a jornalista|a geógrafa|a promotora|a fotógrafa|a pesquisadora|a historiadora|a repórter|a estudante|a perita|a coordenadora|a técnica|a secretária|a escritora|a vereadora|a professora|a inspetora|a produtora|a engenheira|a advogada|a supervisora|a médica|a socorrista|a editora|a bolsista|a responsável pelo projeto|a arquiteta|a assessora|a delegada|a bióloga|a revisora|a auditora|a palestrante|a voluntária|a documentarista|a conselheira|a especialista|a analista|a fiscal|a tradutora|a pesquisadora de campo|a relatora|a estudante de direito'.split('|');
const readingAction='acompanhou|documentou|fotografou|analisou|anunciou|questionou|descreveu|filmou|elogiou|criticou|propôs|avaliou|defendeu|debateu|investigou|justificou|comentou|confirmou|mencionou|observou|recomendou|detalhou|noticiou'.split('|');
const upperReading=s=>s[0].toUpperCase()+s.slice(1);
function particleCase(i,j){
 const obj=readingObjects[j%43],p=readingPeople[(j*7+i+Math.floor(j/43))%43],a=readingAction[(j*3+i)%23],s=upperReading(p);
 const v=(j+Math.floor(j/10)*3)%8;
 const pick=list=>list[v];
 const adjunct=pick(['no jornal','na audiência','em plenário','durante o debate','na reunião','no rádio','na entrevista','no relatório']);
 const other=pick(['o conselho','a redação','a equipe','o sindicato','a associação','a comissão','a agência','o grupo']);
 const noun=pick(['dados','relatórios','mapas','documentos','registros','pareceres','estudos','depoimentos']);
 const verb=pick(['Divulgaram','Revisaram','Encontraram','Arquivaram','Catalogaram','Publicaram','Solicitaram','Analisaram']);
 const query=pick(['perguntou','quis saber','investigou','tentou descobrir','indagou','procurou saber','questionou','verificou']);
 const report=pick(['disse','confirmou','revelou','noticiou','informou','afirmou','admitiu','ressaltou']);
 const conditional=pick(['houver tempo','o tempo melhorar','a verba sair','a equipe concordar','o acesso for liberado','a direção permitir','a proposta passar','o prazo mudar']);
 const action=pick(['acompanhará','poderá filmar','irá documentar','deverá anunciar','vai investigar','poderá explicar','pretende avaliar','vai discutir']);
 const degree=pick(['falou tanto','deu tantas entrevistas','ouviu tantas críticas','recebeu tantas perguntas','discutiu por tanto tempo','leu tanto','escreveu tanto','trabalhou tanto']);
 const consequence=pick(['perdeu a voz','ficou sem tempo para almoçar','reviu o próprio parecer','pediu uma pausa','perdeu o último trem','esqueceu a hora','encheu um caderno','precisou descansar']);
 const indirect=pick(['precisa','necessita','discorda','duvida','gosta','desconfia','cogita','trata']);
 const relative=pick(['ganhou destaque','dividiu opiniões','virou pauta','voltou ao debate','atraiu curiosos','preocupou os moradores','rendeu um prêmio','mobilizou o bairro']);
 const source=pick(['no espelho do estúdio','na gravação','na tela do celular','no telão','no vídeo','na fotografia','no reflexo da janela','na imagem ampliada']);
 const reflexive=pick(['viu','reconheceu','observou','viu','identificou','reconheceu','observou','viu']);
 return [
  [upperReading(obj)+' [que] '+p+' '+a+' '+relative,'pronome relativo','Retoma “'+obj+'” e é objeto de “'+a+'”.'],
  [s+' '+report+' '+adjunct+' [que] '+other+' '+a+' '+obj,'conjunção integrante','Todo o complemento de “'+report+'” pode ser trocado por “isso”.'],
  [v%2?'[Se] '+conditional+', '+p+' '+action+' '+obj:s+' '+action+' '+obj+' [se] '+conditional,'conjunção condicional','O trecho “'+conditional+'” apresenta uma hipótese para a ação futura.'],
  [s+' '+query+' [se] '+other+' '+a+' '+obj,'conjunção integrante','A oração completa “'+query+'”. Há uma pergunta indireta, sem condição.'],
  [verb+'-[se] '+noun+' sobre '+obj+' a pedido d'+p,'partícula apassivadora','O sujeito paciente “'+noun+'” está no plural. É possível construir uma passiva com ser.'],
  ['Na equipe d'+p+', '+indirect+'-[se] de '+noun+' sobre '+obj,'índice de indeterminação do sujeito','O verbo rege “de”. O grupo introduzido pela preposição não é sujeito de “'+indirect+'”.'],
  [s+' '+reflexive+'-[se] '+source+' enquanto explicava '+obj,'pronome reflexivo','A pessoa percebe a si mesma. O pronome é objeto direto de “'+reflexive+'”.'],
  [s+' '+degree+' sobre '+obj+' [que] '+consequence,'conjunção consecutiva','O segmento “'+consequence+'” apresenta o efeito da intensidade expressa por “'+degree+'”.'],
  ['[Que] '+noun+' sobre '+obj+' '+p+' solicitou '+adjunct+'?','pronome interrogativo','A pergunta pede que se identifiquem os itens indicados por “'+noun+'”.'],
  ['Foi '+p+' [que] '+a+' '+obj+' '+adjunct,'partícula de realce','A estrutura de realce “foi ... que” focaliza quem praticou a ação. Retirando-a, resta “'+s+' '+a+' '+obj+' '+adjunct+'”.']
 ][i];
}
function particleTask(n,l,r){
 const j=Math.floor(n/10),i=(n%10+j*3)%10;
 // Separate index ranges for the extra examples of each difficulty.
 const at=(role,k)=>particleCase(role,k);
 const rows=[at(i,j)];
 if(l){
  const alt=(i+1+j%9)%10;
  rows.push(at(alt,j+45));
  if(l===2)rows.push(at((i+1+(j+4)%9)%10,j+90));
 }
 cfShuffle(rows,r);
 const labels=[...new Set(Array.from({length:10},(_,k)=>at(k,0)[1]))];
 const choices=rows.map(([s,v])=>[v,...cfShuffle(labels.filter(x=>x!==v),r).slice(0,4)]);
 return {text:rows.map(x=>'“'+x[0]+(/[?]$/.test(x[0])?'':'.')+'”').join('\n'),ask:rows.length===1?'Qual é a função do termo entre colchetes?':'Como se classificam, na ordem, os termos entre colchetes?',choices,why:rows.map(x=>x[2])};
}
function readingTask(topic,n,l,r){
 if(topic==='pt10')return particleTask(n,l,r);
 if(['pt05','pt06','pt16','pt17'].includes(topic))return wordChallenge(topic,n,l,r);
 const parts=[singleReading(topic,n,l,r)];
 for(let h=1;h<=l;h++)parts.push(singleReading(topic,n+401*h,l,r));
 cfShuffle(parts,r);
 const choices=parts.map(item=>{
  const [answer,...wrong]=item.choices[0];
  return [answer,...cfShuffle(wrong,r)];
 });
 return {text:parts.map(x=>x.text).join('\n'),ask:parts[0].ask+(l?' Considere os exemplos na ordem apresentada.':''),choices,why:parts.map(x=>x.why[0])};
}
function singleReading(topic,n,l,r){
 const t=+topic.slice(2),k=n%6,j=Math.floor(n/6),b=(j*13+k*3+t)%43;
 const o=readingObjects[b],p=readingPeople[(3*b+j+k+t+Math.floor(j/43))%43],s=upperReading(p),a=readingAction[(b+j+t)%23],u=upperReading(o);
 const place=['durante a assembleia','depois da entrevista','antes da votação','na abertura do encontro','no fim do plantão','no intervalo da sessão','ao receber o relatório','na visita ao bairro','no debate de ontem','no rádio','em uma nota pública','na primeira reunião','diante do conselho','na volta da viagem','durante o almoço','no podcast','na reunião de emergência','perante os moradores','em uma coletiva','na sede da associação','no encontro regional','após a inspeção','no início da tarde'][j%23];
 let text,ask='Como se classifica o trecho entre colchetes?',opts,why;
 const pick=(list,question,answers)=>{
  const row=list[k];text=row[0];why=row[2];ask=question||ask;opts=[row[1],...answers.filter(v=>v!==row[1])];
 };
 const choose=(list,question)=>pick(list,question,[...new Set(list.map(row=>row[1]))]);
 switch(t){
 case 1:choose([
  [s+' voltou a discutir '+o+' '+place,'retomada de uma ação','Voltar a fazer algo implica que isso já ocorreu.'],
  [s+' ainda investigava denúncias sobre '+o+' '+place,'continuidade','O advérbio ainda situa a investigação antes do momento de referência e a prolonga até ele.'],
  [s+' deixou de comentar '+o+' '+place,'interrupção','Deixar de comentar pressupõe uma prática anterior e marca seu fim.'],
  [s+' talvez apresente dados sobre '+o+' '+place,'possibilidade','Talvez expressa dúvida e impede ler o fato como consumado.'],
  [s+' só recebeu informações sobre '+o+' '+place,'restrição','Só limita o alcance do que se afirma.'],
  [s+' pediu a ata '+place+' para entender '+o,'finalidade','Entender é o objetivo do pedido, sem garantia de que tenha sido atingido.']
 ],'Que sentido está marcado pela escolha das palavras do autor?');break;
 case 2:choose([
  ['Prezada diretora, solicito o envio do parecer sobre '+o+' assinado pel'+p,'carta de solicitação','O vocativo e o pedido formal são pistas do gênero.'],
  ['Nossa posição é clara. Este jornal apoia '+o+', que '+p+' defendeu '+place,'editorial','O jornal assume uma opinião institucional.'],
  ['Abra a aba de consultas, selecione '+o+' e baixe o parecer d'+p,'instrução de uso','Uma sequência de imperativos orienta a execução de uma tarefa.'],
  ['Lembro da emoção que senti quando '+p+' '+a+' '+o+' '+place,'relato pessoal','A lembrança é narrada em primeira pessoa por quem a viveu.'],
  ['O documentário sobre '+o+' tem belas imagens, mas o depoimento d'+p+' é mal explorado','resenha crítica','Avaliam-se qualidades e limitações de uma obra.'],
  ['Segundo '+p+', a comissão aprovou ontem, por unanimidade, o plano para '+o,'notícia','A informação recente é atribuída a uma fonte e situa o fato no tempo.']
 ],'Qual gênero ou modalidade melhor caracteriza o fragmento?');break;
 case 3:choose([
  ['Para '+p+', o relatório sobre '+o+' era um [labirinto]','metáfora','O documento é identificado com um espaço difícil de percorrer.'],
  [s+' esperou [mil séculos] pela resposta sobre '+o,'hipérbole','O tempo de espera foi deliberadamente exagerado.'],
  ['Quando '+p+' '+a+' '+o+', [as paredes cochicharam]','personificação','Atribui-se uma ação humana às paredes.'],
  [s+' ouviu uma [voz aveludada] no debate sobre '+o,'sinestesia','A textura tátil qualifica um estímulo auditivo.'],
  ['[Uns pediam pressa, outros pediam calma] quando '+p+' '+a+' '+o,'antítese','Pressa e calma criam oposição de ideias.'],
  ['[Quero provas, quero datas, quero respostas] sobre '+o+', insistiu '+p,'anáfora','Uma mesma palavra inicia segmentos sucessivos.']
 ],'Qual é o recurso expressivo em destaque?');break;
 case 4:choose([
  [s+' '+a+' '+o+' [porque] recebeu novos dados','causa','A chegada dos dados explica o ato.'],
  ['[Embora] houvesse críticas, '+p+' '+a+' '+o,'concessão','As críticas não impediram a ação principal.'],
  [s+' '+a+' '+o+' [para que] a comissão se manifestasse','finalidade','A manifestação é o resultado pretendido.'],
  ['[Caso] haja tempo, '+p+' discutirá '+o,'condição','O tempo disponível condiciona a discussão.'],
  ['[À medida que] o debate avançava, '+p+' entendia melhor '+o,'proporção','A compreensão muda em paralelo ao avanço do debate.'],
  [s+' falou tanto sobre '+o+' [que] a sessão se prolongou','consequência','A segunda oração expressa efeito da intensidade da primeira.']
 ],'Que relação a expressão destacada estabelece?');break;
 case 7:choose([
  [s+' [também] '+a+' '+o+' '+place,'advérbio','Acrescenta a ação a outra já considerada.'],
  [s+' '+a+' '+o+' em [seu] depoimento '+place,'pronome possessivo','A palavra liga o depoimento a quem o prestou.'],
  [s+' '+a+' '+o+' pela [segunda] vez '+place,'numeral ordinal','Indica posição em uma sequência.'],
  [s+' [conseguiu] explicar '+o+' '+place,'verbo','O termo varia em pessoa e tempo, como em conseguimos.'],
  [s+' fez uma exposição [breve] sobre '+o+' '+place,'adjetivo','Caracteriza a exposição e varia com ela em número.'],
  [s+' descreveu '+o+' [com] precisão '+place,'preposição','Liga precisão ao verbo e introduz a circunstância de modo.']
 ],'A que classe pertence a palavra destacada neste uso?');break;
 case 8:choose([
  [s+' começou ___ discutir '+o+' '+place,'a · infinitivo','Antes de discutir não há artigo feminino.'],
  [s+' fez referência ___ proposta do conselho sobre '+o+' '+place,'à · regência e artigo definido','Referência pede a e a proposta determinada admite artigo.'],
  [s+' aludiu ___quele debate sobre '+o+' '+place,'à · fusão com demonstrativo','Aludir a mais aquele resulta em àquele.'],
  [s+' apresentou dados sobre '+o+' ___ uma comissão '+place,'a · artigo indefinido','O indefinido uma impede o artigo definido a.'],
  [s+' discutiu '+o+' ___ portas fechadas '+place,'a · plural sem artigo','Portas está no plural e não há artigo em a portas fechadas.'],
  [s+' ficou ___ espera de notícias sobre '+o+' '+place,'à · locução feminina','Escreve-se à espera de com acento grave.']
 ],'Qual preenchimento vem acompanhado do fundamento adequado?');break;
 case 9:choose([
  [s+' '+a+' ['+o+'] '+place,'objeto direto','O termo completa o verbo diretamente.'],
  ['['+s+'] comentou '+o+' '+place,'sujeito simples','Há um único núcleo do sujeito de comentou.'],
  [s+' precisava [de informações] sobre '+o+' '+place,'objeto indireto','O verbo precisar exige a preposição de.'],
  [s+' parecia [preocupada] com '+o+' '+place,'predicativo do sujeito','Parecia liga a característica à pessoa.'],
  [s+', [porta-voz do grupo], '+a+' '+o+' '+place,'aposto explicativo','A expressão renomeia a pessoa já indicada.'],
  [s+' '+a+' '+o+' [com cautela] '+place,'adjunto adverbial','O termo indica o modo da ação.']
 ]);break;
 case 11:choose([
  [s+' '+a+' '+o+' '+place+'. [Ela] apresentou os dados da equipe','retomada pronominal','O pronome pessoal recupera a pessoa que realizou a primeira ação.'],
  [s+' prometeu [isto] '+place+': discutir '+o,'catáfora','O referente do demonstrativo vem depois dos dois-pontos.'],
  [s+' '+a+' '+o+' '+place+' e [∅] pediu a ata','elipse do sujeito','O sujeito de pediu é recuperado do primeiro verbo.'],
  [s+' leu o processo sobre '+o+' '+place+'. [Contudo], ainda tinha dúvidas','oposição','A dúvida contraria a expectativa criada pela leitura.'],
  [s+' recebeu dados sobre '+o+' '+place+'. [Depois], pediu a ata','sucessão temporal','Depois ordena os eventos no tempo.'],
  [s+' é a única relatora do processo sobre '+o+' '+place+'. [Logo], cabe a ela apresentar o parecer','conclusão','A segunda oração apresenta uma inferência.']
 ],'Qual mecanismo de coesão foi assinalado?');break;
 case 12:choose([
  ['Colegas, '+p+' '+a+' '+o+' '+place,'separar um vocativo','Colegas é o chamamento ao interlocutor.'],
  [s+', representante do bairro, '+a+' '+o+' '+place,'isolar um aposto','A expressão intercalada identifica a função da pessoa.'],
  [s+' apresentou mapas, tabelas e fotos sobre '+o+' '+place,'separar elementos de uma enumeração','Mapas e tabelas são termos coordenados da lista.'],
  [s+' '+a+' '+o+', mas não deu detalhes '+place,'introduzir oração adversativa','Mas introduz uma ressalva.'],
  ['Quando recebeu a notícia, '+p+' '+a+' '+o+' '+place,'delimitar oração temporal anteposta','A oração iniciada por quando antecede a principal.'],
  ['Para explicar '+o+', '+p+' recorreu a um mapa '+place,'delimitar oração final anteposta','O infinitivo introduzido por para exprime finalidade.']
 ],'Qual é a função da primeira vírgula?');break;
 case 13:choose([
  ['Segundo '+p+', ___ (haver) duas propostas para '+o+' '+place,'havia · uso impessoal','Haver com sentido de existir fica no singular.'],
  ['Segundo '+p+', ___ (existir) vários planos para '+o+' '+place,'existiam · sujeito plural','Existir concorda com vários planos.'],
  ['Quando '+p+' '+a+' '+o+', ___ dois anos desde a primeira reunião','fazia · tempo decorrido','Fazer é impessoal na indicação de tempo.'],
  ['Por sugestão d'+p+', ___ duas atas sobre '+o+' '+place,'publicaram-se · sujeito paciente plural','Duas atas foram publicadas. A passiva exige o plural.'],
  ['Na equipe d'+p+', ___ de mais técnicos para '+o+' '+place,'precisava-se · sujeito indeterminado','De mais técnicos é complemento preposicionado.'],
  [s+' e a equipe ___ '+o+' '+place,'discutiram · sujeito composto','O sujeito composto anteposto pede o verbo no plural.']
 ],'Adote o verbo sugerido pelo contexto. Qual forma e análise são compatíveis com a norma-padrão?');break;
 case 14:choose([
  [s+' assistiu ___ debate sobre '+o+' '+place,'ao · no sentido de presenciar','Na regência tradicional, quem presencia assiste a algo.'],
  [s+' preferiu discutir '+o+' ___ adiar a reunião '+place,'a · na comparação entre duas ações','Prefere-se uma ação a outra.'],
  [s+' simpatizou ___ proposta para '+o+' '+place,'com a · por afinidade','Simpatizar rege com e não é pronominal.'],
  [s+' precisou ___ parecer sobre '+o+' '+place,'do · por necessidade','Precisar de mais o resulta em do.'],
  [s+' confiou ___ equipe que acompanhou '+o+' '+place,'na · por confiança depositada','Confiar em mais a resulta em na.'],
  [s+' obedeceu ___ regulamento sobre '+o+' '+place,'ao · no sentido de cumprir','Obedecer rege a, que se une ao artigo o.']
 ],'Que combinação de complemento e sentido atende à regência tradicional?');break;
 case 15:choose([
  [s+' nunca [me] perguntou sobre '+o+' '+place,'próclise por palavra negativa','Nunca atrai o pronome átono.'],
  ['O documento que '+p+' [me] enviou descreve '+o+' '+place,'próclise por pronome relativo','Que retoma documento e atrai o pronome.'],
  [s+' disse que [se] preparava para discutir '+o+' '+place,'próclise por conjunção integrante','Que introduz o complemento de disse.'],
  ['Enviaram-[me] o parecer d'+p+' sobre '+o+' '+place,'ênclise em início de período','A norma tradicional evita pronome átono no começo do período.'],
  ['Enviar-[lhe]-ei o relatório d'+p+' sobre '+o+' '+place,'mesóclise no futuro','O pronome aparece no interior de enviarei, sem atrativo.'],
  ['Quem [te] contou que '+p+' '+a+' '+o+' '+place+'?','próclise por interrogativo','Quem introduz a pergunta e atrai o pronome.']
 ],'O que justifica a posição do pronome em destaque?');break;
 case 18:choose([
  ['Entre amigos, '+p+' disse ‘tô por dentro’, mas na ata escreveu ‘estou informada’ sobre '+o+' '+place,'variação de situação','A mesma pessoa altera o registro em função do contexto.'],
  ['Ao discutir '+o+' '+place+', '+p+' comparou os nomes regionais macaxeira e aipim','variação geográfica','A comparação é entre regiões de fala.'],
  ['No arquivo sobre '+o+', '+p+' comparou a grafia pharmacia de um anúncio antigo com farmácia em uma edição atual','variação histórica','A diferença é observada entre épocas.'],
  ['Ao explicar '+o+' '+place+', '+p+' usou siglas que apenas colegas da profissão conheciam','jargão profissional','O vocabulário é próprio de um grupo profissional.'],
  ['Durante o debate sobre '+o+' '+place+', um ouvinte julgou '+p+' incapaz só pelo sotaque','preconceito linguístico','Um traço de fala foi usado para desqualificar a pessoa.'],
  [s+' começou assim '+place+': A gente, é... bom, a gente precisa entender '+o,'hesitação na oralidade','A pausa preenchida e o reinício revelam o planejamento em tempo real.']
 ],'Que fenômeno está em primeiro plano?');break;
 }
 // A profissão não conta como variação do exemplo. Muda o fato
 // avaliado dentro da construção, preservando a justificativa gramatical.
 const rotate=list=>list[j%5];
 if(t===2)text=text.replace('o envio do parecer',rotate(['o envio do parecer','o acesso ao relatório','o desarquivamento do processo','o exame do pedido','o cancelamento do ato']))
  .replace('Abra a aba de consultas',rotate(['Abra a aba de consultas','Acesse o portal de dados','Entre na área de projetos','Use o menu de pesquisa','Clique no histórico']))
  .replace('belas imagens',rotate(['belas imagens','bom ritmo','trilha envolvente','rigor histórico','narrativa clara']))
  .replace('aprovou ontem, por unanimidade, o plano',rotate(['aprovou ontem, por unanimidade, o plano','rejeitou hoje o orçamento','reabriu na sexta a consulta','arquivou ontem o pedido','suspendeu hoje a licitação']));
 if(t===3){
  const groups=[
   ['labirinto','quebra-cabeça','enigma','campo minado','muralha'],
   ['mil séculos','uma eternidade','um milhão de anos','dez vidas','mais de mil invernos'],
   ['as paredes cochicharam','as janelas sorriram','as cadeiras reclamaram','os microfones protestaram','as portas suspiraram'],
   ['voz aveludada','voz áspera','melodia doce','nota amarga','voz gelada'],
   ['Uns pediam pressa, outros pediam calma','Uns falavam, outros calavam','Uns riam, outros choravam','Uns chegavam, outros partiam','Uns celebravam, outros lamentavam'],
   ['Quero provas, quero datas, quero respostas','Peço tempo, peço calma, peço informações','Tragam dados, tragam laudos, tragam notícias','Faltam mapas, faltam atas, faltam fotos','Busco razões, busco fontes, busco detalhes']
  ];
  text=text.replace(groups[k][0],rotate(groups[k]));
  why=['O substantivo projeta no relatório uma imagem de dificuldade ou risco, sem comparação explícita.','O tempo de espera foi exagerado de propósito.','Algo inanimado recebe uma ação humana.','Uma sensação de outro sentido qualifica um estímulo sonoro.','O paralelismo ressalta ideias opostas.','O mesmo termo abre segmentos consecutivos.'][k];
 }
 if(t===4){
  const details=[
   ['recebeu novos dados','leu a ata','ouviu testemunhas','recebeu um convite','encontrou um erro'],
   ['houvesse críticas','faltassem documentos','chovesse muito','o prazo fosse curto','houvesse resistência'],
   ['a comissão se manifestasse','o público opinasse','os moradores participassem','a escola se preparasse','a imprensa divulgasse o caso'],
   ['haja tempo','ocorra um atraso','o público insista','a proposta avance','a direção concorde'],
   ['o debate avançava','os dados chegavam','as dúvidas surgiam','as etapas terminavam','as provas apareciam'],
   ['a sessão se prolongou','o público perdeu a paciência','a pauta ficou atrasada','a plateia se dispersou','o mediador pediu uma pausa']
  ];
  text=text.replace(details[k][0],rotate(details[k]));
  why=['A segunda oração apresenta a razão da ação anterior.','O obstáculo inicial não impediu a ação principal.','A oração introduzida por para que aponta o objetivo.','A realização da segunda ação depende da hipótese inicial.','A compreensão se altera em paralelo com outro processo.','O segundo fato decorre da intensidade do primeiro.'][k];
 }
 if(t===18&&k===2)text=text.replace('pharmacia',rotate(['pharmacia','theatro','orthographia','photographia','escripta'])).replace('com farmácia','com '+rotate(['farmácia','teatro','ortografia','fotografia','escrita']));
 if(t===18&&k===1)text=text.replace('macaxeira e aipim',rotate(['macaxeira e aipim','jerimum e abóbora','mandioca e macaxeira','tangerina e mexerica','bergamota e tangerina']));
 if(t===18&&k===0)text=text.replace('tô por dentro',rotate(['tô por dentro','já sei disso','tô sabendo','já me contaram','já fiquei sabendo']));
 return {text:'“'+text+(/[?]$/.test(text)?'':'.')+'”',ask,choices:[opts],why:[why]};
}
// Ortografia, acentuação e formação exigem comparar palavras distintas,
// não apenas reconhecer a mesma palavra em outro cenário.
const readingLexicon={
 pt05:'exceção/excessão|análise/análize|pesquisa/pesquiza|discussão/discução|reivindicação/reinvindicação|assessoria/asessoria|descrição/descripção|paralisação/paralização|previsão/previzão|divulgação/divugação|organização/organisação|fiscalização/fiscalisação|revisão/revizão|explicação/esplicação|conclusão/concluzão|exigência/exijência|repercussão/repercursão|consenso/concenço|solicitação/solissitação|decisão/decizão|expansão/expanção|checagem/chekagem|privilégio/previlégio|ansioso/ancioso|empecilho/impecilho|licença/lissença|enxergar/enchergar|beneficente/beneficiente|ascensão/ascenção|através/atravéz|excesso/exesso|concessão/consessão|imprevisto/emprevisto|necessário/nescessário|hesitar/exitar|compreensão/compreenção|jeito/geito|infraestrutura/infra-estrutura|antissocial/anti-social|micro-ondas/microondas|autoescola/auto-escola|super-homem/superhomem',
 pt06:[
 ['proparoxítona','médico gráfico lâmpada público sábado trânsito último ônibus máquina código número música','A tonicidade recai na antepenúltima sílaba.'],
 ['hiato tônico','saída país juíza saúde baú raízes faísca baía saúva ruína caído egoísmo','O i ou u forma sílaba tônica sozinho ou seguido de s.'],
 ['oxítona em a, e ou o, com ou sem s','café avó sofá cipó bebê cajá jacaré vovô chaminé pajé dominó atrás','O acento recai na última sílaba após essas terminações.'],
 ['monossílabo tônico','pé pá nó pó mês gás dó só fé três pós nós','Há uma sílaba tônica terminada em a, e ou o, com ou sem s.'],
 ['ditongo aberto em oxítona','herói papéis anéis pastéis chapéu troféu fiéis hotéis faróis lençóis carretéis aluguéis','A sílaba final contém ditongo aberto éi, éu ou ói.'],
 ['paroxítona terminada em l','fácil útil tátil móvel amável túnel nível hábil dócil fóssil frágil têxtil','A penúltima sílaba é tônica e a palavra termina em l.']
 ],
 pt16:[
 ['prefixação','reler refazer desleal infeliz reabrir incapaz prever desatar rever desfazer reorganizar desligar','Um prefixo é acrescentado antes da base.'],
 ['sufixação','livraria pedreiro bondade beleza lealdade felizmente dentista jogador folhagem casinha chuvoso jardinagem','Um sufixo é acrescentado depois da base.'],
 ['parassíntese','anoitecer amanhecer envelhecer empobrecer entristecer enriquecer emagrecer engordar entardecer ensurdecer enfraquecer amolecer','Na análise escolar usual, os afixos que formam o verbo entram simultaneamente.'],
 ['justaposição','guarda-chuva beija-flor passatempo girassol segunda-feira guarda-roupa couve-flor arco-íris porta-voz paraquedas pontapé peixe-espada','A composição conserva a integridade sonora dos componentes.'],
 ['aglutinação','planalto aguardente pernalta vinagre fidalgo embora hidrelétrica cabisbaixo boquiaberto pontiagudo pernilongo lobisomem','A união dos elementos produz alteração sonora, na análise tradicional.'],
 ['redução vocabular','foto moto pneu quilo auto cine micro apê otorrino vestiba refri biju','Usa-se uma forma encurtada de outra palavra.']
 ],
 pt17:'sucinto/breve|iminente/prestes a ocorrer|eminente/ilustre|ratificar/confirmar|retificar/corrigir|inócuo/sem efeito|prudente/cauteloso|provisório/temporário|perene/duradouro|escasso/insuficiente|nítido/claro|íntegro/honesto|árduo/trabalhoso|imprescindível/indispensável|negligente/descuidado|atenuar/amenizar|extinguir/eliminar|adiar/postergar|reivindicar/reclamar como direito|dissuadir/fazer desistir|deferir/atender a um pedido|diferir/divergir|restringir/limitar|omitir/deixar de mencionar|zelar/cuidar|reiterar/repetir|insólito/incomum|tácito/implícito|hostil/ameaçador|efêmero/passageiro|análogo/semelhante|equívoco/engano|oneroso/dispendioso|moroso/lento|diligente/aplicado|isento/imparcial|fidedigno/confiável|abster-se/privar-se voluntariamente|infligir/aplicar uma pena|infringir/violar uma regra|conservar/preservar|exaurir/esgotar'
};
function wordChallenge(t,n,l,r){
 const raw=readingLexicon[t],spelling=t==='pt05',meaning=t==='pt17';
 const all=typeof raw==='string'?raw.split('|').map(x=>{
  const [word,key]=x.split('/');
  return {cue:word,key,why:spelling?'Grafia correta — '+word+'.':word+' pode significar '+key+'.'};
 }):raw.flatMap(([key,words,why])=>words.split(' ').map(cue=>({cue,key,why:cue+' — '+key+'. '+why})));
 const rows=fixedRows(t,all,l,n,400);
 const choices=rows.map(x=>spelling?[x.cue,x.key]:[x.key,practicePick([...new Set(all.map(y=>y.key))].filter(v=>v!==x.key),r)]);
 return {text:(spelling?'Na revisão de uma lista, restaram estas dúvidas de grafia':'Examine o conjunto')+' — '+rows.map((x,i)=>spelling?cfShuffle(choices[i].slice(),r).join(' ou '):x.cue).join(' / ')+'.',
  ask:spelling?'Em qual sequência todas as palavras estão corretamente escritas?':meaning?'Qual alternativa apresenta, em ordem, sentidos possíveis para esses termos?':t==='pt06'?'Qual é a justificativa de acentuação de cada palavra, na ordem?':'Como se classificam os processos de formação, na ordem, segundo a gramática escolar?',
  choices,why:rows.map(x=>x.why),meta:{practiceFactIds:rows.map(x=>t+'-'+x.cue)}};
}
