// Referência temática: Soldado PMPE, Instituto AOCP, 2024, tipo 1, itens 48–50.
// Os fatos vêm da CF, as hipóteses e os contrastes são autorais.
const POWER_STEPS=['Licença para viagem e atribuições','Órgãos do Judiciário e jurisdição','STF e STJ · composição e investidura','Emenda constitucional · iniciativa e votação','Casos integrados dos três Poderes'];
function powerCases(n,l,r){
 const more=16+Math.floor(r()*16),less=8+Math.floor(r()*8),age=practicePick([32,34,35,36,38,62,68,69,70,71],r);
 const votes=35+Math.floor(r()*13),present=53+Math.floor(r()*29);
 const change=1+Math.floor(r()*5),original=11+Math.floor(r()*5),final=original+change;
 const choose=(test,a,b)=>test?'['+a+'|'+b+']':'['+b+'|'+a+']';
 const who=practicePick(['Presidente','Vice-Presidente'],r);
 const travelRole=practicePick(['Vice-Presidente','Presidente'],r);
 const route=practicePick(['reunião bilateral','conferência internacional','visita de Estado','missão diplomática'],r);
 const office=practicePick(['Conselho Nacional de Justiça','Conselho Nacional do Ministério Público','Tribunal de Contas da União','Tribunal Superior do Trabalho','Superior Tribunal Militar'],r);
 const judicial=['Conselho Nacional de Justiça','Tribunal Superior do Trabalho','Superior Tribunal Militar'].includes(office);
 const votesNeeded=41;
 const initialVotes=32+Math.floor(r()*9),added=1+Math.floor(r()*10),total=initialVotes+added;
 if(l===2){
  // Apply two conditions to the same nomination.
  const valid=age>35&&age<70&&total>=votesNeeded;
  if(n===40)return [
   {...cfRule('101|Um nome de '+age+' anos recebeu '+initialVotes+' votos favoráveis e mais '+added+' na conclusão da votação do Senado. Quanto apenas à idade e ao quórum, a indicação '+choose(valid,'satisfaz ambos os requisitos','falha em pelo menos um requisito')+'.|São '+total+' votos, para um mínimo de 41. A idade deve ser superior a 35 e inferior a 70 anos.'),fact:'poderes-2-combinado'},
   ...powerCases(n,1,r)
  ];
 }
 const trips=[
  ['83','O '+who+' programou uma visita de '+original+' dias e, antes da partida, somou mais '+change+(change===1?' dia':' dias')+' no exterior, sem retorno intermediário. O período total '+choose(final>15,'exige licença do Congresso','dispensa licença do Congresso')+'.','A ausência contínua soma '+final+' dias. A exigência começa no 16º dia.'],
  ['83','Uma '+route+' no exterior durará '+more+' dias. A saída do Presidente [depende de licença do Congresso Nacional|dispensa licença em virtude do caráter oficial da missão].','O art. 83 alcança as ausências superiores a quinze dias, inclusive a serviço.'],
  ['83','Uma viagem do Vice-Presidente foi reduzida de '+more+' para quinze dias. Considerado só o prazo final, a licença prevista na Constituição [é dispensável|continua obrigatória].','Quinze dias exatos não ultrapassam o limite.'],
  ['49, III','A autorização para o Presidente permanecer '+more+' dias fora do Brasil foi concedida apenas pelo Senado. Essa deliberação isolada [não satisfaz|satisfaz] a exigência constitucional.','É competência exclusiva do Congresso Nacional.'],
  ['83','Em viagem de '+less+' dias ao exterior, a ausência do Presidente, por sua duração, [não ultrapassa|ultrapassa] o limite que torna obrigatória a licença parlamentar.','Compare o período informado com quinze dias.'],
  ['83','A saída do Vice-Presidente por '+more+' dias sem a licença exigida o sujeita [à perda do cargo|apenas à suspensão dos subsídios].','A sanção do art. 83 alcança ambos os titulares.'],
  ['49, III','A autorização parlamentar para uma ausência de '+more+' dias do Vice-Presidente [integra a competência exclusiva do Congresso|é ato privativo da Câmara dos Deputados].','Não confunda o Congresso com uma das Casas.'],
  ['83','O roteiro de uma viagem do '+travelRole+' passou de quinze para dezesseis dias antes do embarque. A mudança [torna necessária a licença|mantém a dispensa da licença].','Um único dia muda a incidência do art. 83.'],
  ['49, III','Se a ausência presidencial exceder quinze dias, um despacho do presidente do STF [não substitui|substitui] a autorização do órgão legislativo competente.','A licença pertence ao Congresso Nacional.']
 ];
 const courts=[
  ['92','Ao classificar instituições federais, uma comissão separou o '+office+' dos órgãos do Poder Judiciário. A separação '+choose(!judicial,'é compatível com o art. 92','contraria a lista constitucional')+'.',judicial?'O órgão integra a lista do art. 92.':'O órgão mencionado não integra a enumeração do art. 92.'],
  ['92, I-A','O Conselho Nacional de Justiça [integra|não integra] a estrutura constitucional do Poder Judiciário.','A função de controle administrativo não exclui o CNJ do art. 92.'],
  ['92, VI','Ao organizar a lista de órgãos judiciários, uma comissão incluiu os tribunais e juízes militares. A inclusão [tem|não tem] amparo constitucional.','A Justiça Militar consta do inciso VI.'],
  ['92, § 2º','A jurisdição do Superior Tribunal de Justiça [alcança todo o território brasileiro|limita-se ao Distrito Federal por causa da sede].','Sede e extensão territorial da jurisdição são critérios distintos.'],
  ['92, § 1º','A Constituição situa a sede do STF, do CNJ e dos Tribunais Superiores [na Capital Federal|em capitais escolhidas separadamente pelos respectivos colegiados].','A sede dessas instituições está expressamente definida.'],
  ['92, § 2º','Em razão de sua sede, o Supremo Tribunal Federal estaria limitado a julgar questões do Distrito Federal. Essa restrição [contraria|reproduz] o alcance territorial da sua jurisdição.','O STF exerce jurisdição em todo o território nacional.'],
  ['92','Uma apostila colocou o Tribunal de Contas da União entre os órgãos do Judiciário. A classificação [deve ser corrigida|decorre da denominação de tribunal].','O nome tribunal não basta para integrar o rol do art. 92.'],
  ['92, II-A','Em uma relação de órgãos do Poder Judiciário, o Tribunal Superior do Trabalho [deve ser incluído|deve ser excluído por pertencer à Administração do Trabalho].','O TST tem previsão expressa no inciso II-A.'],
  ['98, § 2º','Uma proposta destina parte das custas judiciais a serviços alheios às atividades específicas da Justiça. Tal destinação [é vedada|é permitida se prevista na lei orçamentária].','As custas e os emolumentos têm destinação exclusiva.']
 ];
 const seats=[
  ['101','A composição constitucional do STF corresponde a [onze ministros|um mínimo de onze ministros, ampliável por lei ordinária].','O texto fixa o número de integrantes do Supremo.'],
  ['104','O número de trinta e três ministros do STJ é [um limite mínimo|um quantitativo fixo e máximo].','O STJ se distingue do STF pela expressão “no mínimo”.'],
  ['101, parágrafo único','A indicação de ministro do STF foi aprovada apenas pela Câmara dos Deputados. Para a nomeação presidencial, essa aprovação [é insuficiente|satisfaz a etapa parlamentar].','A aprovação cabe ao Senado Federal.'],
  ['101, parágrafo único','Em votação com '+present+' dos 81 senadores presentes, um indicado ao STF obteve '+votes+' votos favoráveis. O resultado '+choose(votes>=votesNeeded,'atinge','não atinge')+' o quórum constitucional.','A maioria absoluta é calculada sobre os 81 integrantes. São necessários 41 votos.'],
  ['101','Uma pessoa de '+age+' anos foi cogitada para o STF. Considerado exclusivamente o requisito etário, a indicação '+choose(age>35&&age<70,'é admissível','é vedada')+'.','Exige-se idade superior a 35 e inferior a 70 anos.'],
  ['101','Quem completou exatamente 35 anos [ainda não atende|já atende] à condição etária para ser ministro do Supremo.','A Constituição exige mais de 35 anos.'],
  ['104, parágrafo único','Após a aprovação do escolhido pelo Senado, a nomeação de ministro do STJ compete [ao Presidente da República|ao presidente do próprio STJ].','A aprovação e a nomeação são atos de autoridades diferentes.'],
  ['101','Para integrar o STF, notável saber jurídico e reputação ilibada são requisitos [cumulativos|alternativos].','O preenchimento de um não supre a ausência do outro.'],
  ['101, parágrafo único','Um indicado ao Supremo recebeu 41 votos favoráveis dos 81 senadores. Quanto ao quórum, a indicação [foi aprovada|necessita de pelo menos 54 votos].','A maioria absoluta é suficiente. Dois terços seriam 54.']
 ];
 const dep=162+Math.floor(r()*19),sen=21+Math.floor(r()*14),assemblies=11+Math.floor(r()*7);
 const house=r()<.5,quorum=house?308:49,first=quorum+Math.floor(r()*7),second=quorum-4+Math.floor(r()*9);
 const votesText=house?'na Câmara dos Deputados, com 513 membros':'no Senado Federal, com 81 membros';
 const review=[
  ['60, I','Em uma Câmara com 513 integrantes, '+dep+' deputados subscreveram uma proposta de emenda. Sem outras adesões, o grupo '+choose(dep>=171,'pode apresentar a PEC','não alcança o mínimo para a iniciativa')+'.','Na iniciativa, a fração é de um terço. A divisão de 513 por 3 dá 171.'],
  ['60, I','De um total de 81 senadores, '+sen+' assinaram uma PEC. Para fins de apresentação, as assinaturas '+choose(sen>=27,'bastam','são insuficientes')+'.','Divida 81 por três. A partir de 27 senadores, o requisito numérico de iniciativa está satisfeito.'],
  ['60, I','Uma PEC reúne '+Math.min(170,dep)+' assinaturas de deputados e '+Math.min(26,sen)+' de senadores. Com 513 deputados e 81 senadores, somar os dois grupos [não supre a insuficiência em cada Casa|permite completar o apoio mínimo em qualquer Casa].','Exigem-se 171 deputados ou 27 senadores. As assinaturas de Casas distintas não se somam para esse fim.'],
  ['60, II','O Presidente da República enviou uma PEC sem colher assinaturas parlamentares. Considerada só a iniciativa, a medida [tem amparo constitucional|depende da adesão de um terço do Senado].','O Presidente é legitimado autônomo, conforme o inciso II.'],
  ['60, III','Entre 27 unidades da Federação, '+assemblies+' casas legislativas estaduais manifestaram apoio por maioria relativa em cada uma. Esse número '+choose(assemblies>=14,'é suficiente para propor a emenda','fica abaixo do mínimo para apresentar a emenda')+'.','Mais da metade de 27 exige ao menos 14 manifestações, cada uma por maioria relativa.'],
  ['60, caput','Um movimento reuniu assinaturas em '+(5+change)+' Estados para apresentar diretamente uma PEC federal, sem participação dos legitimados do art. 60. Segundo a enumeração expressa, o movimento [não figura no rol de proponentes|satisfaz a exigência de iniciativa popular de emendas].','A iniciativa popular de projeto de lei não consta como via expressa de proposta de emenda no art. 60.'],
  ['60, caput','O Procurador-Geral da República pretende propor pessoalmente uma emenda constitucional por força do cargo. Essa atribuição [não consta do art. 60|decorre da chefia do Ministério Público da União].','A iniciativa de emendas tem rol próprio. A chefia do MPU não confere essa competência.'],
  ['60, I','A Mesa da Câmara, em nome próprio e sem assinaturas adicionais, encaminhou uma PEC. Pelo simples fato de ser a Mesa, [não possui essa iniciativa|está dispensada do número mínimo de deputados].','A legitimidade cabe à fração de membros da Casa. O órgão diretor não a substitui.'],
  ['60, § 2º','Em votação '+votesText+', uma PEC obteve '+first+' votos no primeiro turno e '+second+' no segundo. Quanto à aprovação nessa Casa, a proposta '+choose(second>=quorum,'alcançou o mínimo nos dois turnos','não alcançou o mínimo no segundo turno')+'.','Exigem-se três quintos em cada turno, ou seja, pelo menos '+quorum+' votos nessa Casa. Não se usa a média.'],
  ['60, I e § 2º','Uma proposta com 27 assinaturas de um total de 81 senadores recebeu '+second+' votos favoráveis '+votesText+' em primeiro turno. A iniciativa é suficiente e o resultado '+choose(second>=quorum,'permite superar essa votação','impede superar essa votação')+'.','Na iniciativa bastam 27 de 81 senadores. Na votação dessa Casa são necessários '+quorum+' votos.']
 ];
 const blocks=[trips,courts,seats,review];
 const step=Math.floor(n/20);
 const pool=step===4?blocks.flat():blocks[step];
 return pool.map(([ref,phrase,why],i)=>({...cfRule(ref+'|'+phrase+'|'+why),fact:'poderes-'+step+'-'+i}));
}

// Concrete variations change the consequence, not just the person in the case.
function constitutionalCase(t,i,r){
 const pick=a=>practicePick(a,r),person=pick(practiceNames),city=pick(['Olinda','Caruaru','Petrolina','Garanhuns','Recife','Serra Talhada','Paulista','Arcoverde','Igarassu','Gravatá']);
 const state=pick(['Pernambuco','Alagoas','Sergipe','Roraima','Goiás','Minas Gerais','Santa Catarina']);
 const n=(a,b)=>a+Math.floor(r()*(b-a+1));
 const yes=(ok,a,b)=>ok?'['+a+'|'+b+']':'['+b+'|'+a+']';
 const days=n(12,20),years=n(1,4),age=n(14,17),rate=n(7,29)*2,salary=n(8,23)*300;
 const votes=n(302,314),senators=n(45,52),count=n(193,209),hour=n(20,23);
 const cases={
  0:{
   1:'Em '+state+', '+n(51,98)+'% dos votantes apoiaram a saída do Estado da Federação. O resultado [não autoriza a secessão|permite o desligamento após proclamação do resultado].',
   2:'Ao mapear a Federação, '+person+' excluiu '+city+' por se tratar de Município. Essa exclusão [contraria o pacto federativo|decorre da ausência de soberania municipal].',
   6:person+' classificou a soberania como objetivo a ser alcançado pelo Estado. Para adequar o quadro à CF, deve [transferi-la para os fundamentos|mantê-la entre os objetivos].',
   8:'Uma política de atendimento em '+city+' invoca a dignidade da pessoa humana. O valor citado figura expressamente entre [os fundamentos da República|os princípios das relações internacionais do art. 4º].',
   12:'Segundo '+person+', a eleição de representantes afasta o exercício direto da soberania popular. Essa leitura [omite uma via constitucional|esgota as formas de participação previstas].',
   15:'Ao enumerar os Poderes federais, '+person+' adicionou o MP por sua autonomia. O acréscimo [confunde autonomia com a condição de Poder|corresponde ao texto do art. 2º].',
   18:'Um programa de '+city+' adotou como meta apenas atenuar a pobreza. Quanto ao verbo utilizado pela Constituição, a meta [é menos ambiciosa que a erradicação|reproduz literalmente o objetivo constitucional].',
   22:'Em reunião diplomática, '+person+' invocou a autodeterminação dos povos. O argumento remete [às relações internacionais|ao elenco de fundamentos internos do art. 1º].'
  },
  9:{
   3:'Depois de uma ofensa veiculada em '+city+', '+person+' obteve resposta proporcional ao agravo. Por si só, a resposta [não impede pleito indenizatório|extingue o direito de pleitear indenização].',
   5:'Às '+hour+'h, uma equipe chegou à residência de '+person+' com ordem judicial de busca. Sem consentimento, flagrante, desastre ou necessidade de socorro, [deve aguardar o período diurno|pode ingressar imediatamente por ordem judicial].',
   6:'Em '+city+', às '+hour+'h, ouviu-se um pedido inequívoco de socorro dentro da casa de '+person+'. Sem mandado, o ingresso para prestar auxílio [é admitido|deve aguardar autorização judicial].',
   8:person+' comunicou previamente uma passeata pacífica e sem armas, sem conflito com outra convocação para o mesmo local público em '+city+'. A prefeitura [não pode exigir autorização prévia|pode condicionar a reunião à expedição de licença].',
   10:'Uma associação de '+city+' recebeu sentença de dissolução compulsória ainda sujeita a recurso. Quanto à dissolução, [é preciso o trânsito em julgado|a mera sentença recorrível basta].',
   11:'Após '+years+' anos em uma associação, '+person+' decidiu sair. A maioria votou pela permanência obrigatória. A decisão [viola a liberdade de associação|vincula a minoria por ser colegiada].',
   12:'Para enfrentar perigo público iminente, a autoridade competente utilizou um imóvel de '+person+' sem causar dano. Pelo art. 5º, XXV, [não há indenização automática|o uso basta para gerar indenização ulterior].',
   18:'Em interrogatório, '+person+', sob prisão, recusou-se a responder a perguntas sobre os fatos. A recusa [tem amparo constitucional|depende de autorização do delegado].',
   20:person+' sofre ameaça concreta e ilegal de prisão em '+city+'. Antes da efetiva restrição, a via adequada é [habeas corpus preventivo|habeas data preventivo].'
  },
  2:{
   6:'Um rio atravessa '+state+' e outro Estado brasileiro. Seu domínio, à luz da CF, cabe [à União|conjuntamente aos dois Estados].',
   7:person+' descobriu uma jazida mineral em terreno próprio em '+city+'. A propriedade do solo [não lhe atribui o domínio do recurso mineral|inclui automaticamente a titularidade da jazida].',
   9:'A Câmara Municipal de '+city+' criou novo tipo penal para coibir dano a praças. A lei [invade competência privativa da União|é válida por proteger patrimônio local].',
   15:'Após '+years+' anos de vigência de lei estadual em matéria concorrente, surge norma geral federal incompatível em parte. No ponto conflitante, a norma estadual [tem sua eficácia suspensa|é definitivamente revogada].',
   21:'O edital de '+city+' fixou a validade inicial do concurso em '+years+(years===1?' ano':' anos')+'. Em relação ao limite constitucional, o prazo '+yes(years<=2,'é admissível','excede o máximo')+'.',
   23:person+' ingressou por concurso em cargo efetivo há '+years+(years===1?' ano':' anos')+' de efetivo exercício. Considerado apenas o requisito temporal para estabilidade, o período '+yes(years>=3,'é suficiente','é insuficiente')+'.'
  },
  3:{
   5:'Após o último censo, propôs-se que '+state+' elegesse '+years+(years===1?' senador':' senadores')+' no total. Essa bancada '+yes(years===3,'coincide com a regra constitucional','contraria a composição do Senado')+'.',
   13:'Na Câmara com 513 membros, '+(votes-137)+' deputados requereram CPI por prazo certo sobre fato determinado. O apoio '+yes(votes-137>=171,'alcança o mínimo','não atinge o mínimo')+'.',
   16:r()<.5?'Em um dos turnos, uma PEC obteve '+votes+' votos favoráveis de 513 deputados. O quórum de aprovação nessa votação '+yes(votes>=308,'foi atingido','não foi atingido')+'.':'Na votação de uma PEC, '+senators+' dos 81 senadores foram favoráveis. Nesse turno, o resultado '+yes(senators>=49,'alcança três quintos','fica aquém de três quintos')+'.',
   20:'Na Câmara de 513 membros, 400 compareceram e '+(votes-50)+' aprovaram projeto de lei complementar. A votação '+yes(votes-50>=257,'satisfaz o quórum','não alcança o quórum')+'.'
  },
  4:{
   2:'Um decreto de estado de defesa abrange indiscriminadamente todo o Brasil, embora a crise esteja restrita a '+city+'. A delimitação [contraria|respeita] o requisito territorial.',
   3:'Fixou-se em '+(days+15)+' dias a duração inicial do estado de defesa. Esse prazo '+yes(days<=15,'respeita','excede')+' o máximo constitucional.',
   5:'Durante o estado de defesa, a prisão de '+person+' durou '+days+' dias, sem autorização judicial para superar dez dias. Essa duração [é irregular|é admitida até o término do decreto].',
   22:'O planejamento de segurança de '+city+' exige policiamento ostensivo e preservação da ordem pública. A missão constitucional indicada é [da Polícia Militar|da Polícia Civil].',
   24:'Na cadeia de subordinação da Polícia Militar de '+state+', a autoridade indicada no art. 144, § 6º, é [o governador|o comandante do Exército].'
  },
  10:{
   12:person+' recebe R$ '+rate+' pela hora normal. Pelo mínimo constitucional, cada hora extra vale [R$ '+rate*1.5+'|R$ '+rate*2+'].',
   13:'Com salário mensal fixo de R$ '+salary+', '+person+' gozará trinta dias de férias. Incluído o terço mínimo, a remuneração das férias é de [R$ '+salary*4/3+'|R$ '+salary*1.5+'].',
   18:'Aos '+age+' anos, '+person+' recebeu proposta de aprendizagem diurna em atividade segura. O requisito constitucional de idade [está atendido|exige dezoito anos completos].',
   19:'Um estabelecimento em '+city+' ofereceu turno noturno a '+person+', de '+age+' anos. Pela idade, a contratação nesse turno [é proibida|é autorizada mediante anuência dos pais].',
   30:'Uma empresa com '+count+' empregados discute a eleição de representante prevista no art. 11. A empresa '+yes(count>200,'ultrapassa','não ultrapassa')+' o limite de duzentos empregados.',
   48:person+' terá '+(years+32)+' anos completos na posse pretendida no Senado. Apenas quanto à idade, '+yes(years>=3,'preenche','não preenche')+' o requisito de elegibilidade.',
   53:'Com '+(years+4)+' anos de serviço, militar alistável pretende disputar eleição em '+city+'. Nesse caso, [deverá afastar-se da atividade|será agregado sem se afastar pela regra dos mais antigos].',
   59:'A alteração do processo eleitoral entrou em vigor '+(days-4)+' meses antes do pleito. Pela anualidade, '+yes(days-4>12,'o prazo não impede sua aplicação','a mudança não se aplica à eleição')+'.'
  }
 };
 return cases[t]?.[i];
}
