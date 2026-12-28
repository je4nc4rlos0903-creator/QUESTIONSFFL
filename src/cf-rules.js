// Cada linha traz dispositivo, contraste e motivo. As duas leituras são montadas separadamente.
const CF_RULES=[
`1º, caput|O Brasil adota a forma de Estado [federativa|unitária].|A Federação distribui autonomia entre entes políticos.
1º, caput|Um Estado que pretenda separar-se do Brasil encontra uma união [indissolúvel|dissolúvel mediante plebiscito estadual].|O voto local não cria direito de secessão.
1º, caput|Na formação da Federação brasileira, os Municípios [estão incluídos|foram excluídos].|A enumeração alcança também o plano municipal.
1º, caput|O Distrito Federal [integra|não integra] a união indissolúvel descrita no primeiro artigo.|Sua organização especial não o exclui do pacto.
1º, caput|A forma de governo indicada no nome constitucional do Brasil é a [república|monarquia].|Governo e forma de Estado são classificações distintas.
1º, caput|O Estado brasileiro é qualificado como [democrático de direito|exclusivamente de direito, sem qualificação democrática].|A democracia é expressa no texto inaugural.
1º, I|A soberania está entre os [fundamentos da República|objetivos fundamentais do art. 3º].|Não confunda soberania com independência nacional no plano externo.
1º, II|A cidadania é [fundamento da República|princípio listado no art. 4º].|A classificação pedida é a do primeiro artigo.
1º, III|A dignidade da pessoa humana é [fundamento constitucional|objetivo enumerado no art. 3º].|Os objetivos são tarefas do Estado. A dignidade está na base da República.
1º, IV|O fundamento ligado aos valores sociais do trabalho [inclui a livre iniciativa|exclui a livre iniciativa].|A Constituição reuniu trabalho e iniciativa privada no mesmo inciso.
1º, V|O rol de fundamentos acolhe o [pluralismo político|monopólio político de um partido].|O texto protege a diversidade de posições políticas.
1º, parágrafo único|A titularidade originária de todo o poder pertence [ao povo|ao Congresso Nacional].|O representante exerce poder que emana do povo.
1º, parágrafo único|A participação política do povo [pode ser direta|depende sempre de intermediários eleitos].|A representação convive com instrumentos diretos.
1º, parágrafo único|Quando o povo exerce o poder por representação, o dispositivo menciona representantes [eleitos|escolhidos livremente pelo Executivo].|A eleição dá fundamento a essa representação.
2º|A relação constitucional entre os Poderes combina independência e [harmonia|subordinação ao Executivo].|A separação não cria uma hierarquia geral.
2º|Na enumeração dos Poderes da União, o Ministério Público [não constitui um quarto Poder|é o quarto Poder].|A lista contém Legislativo, Executivo e Judiciário.
3º, I|Construir uma sociedade livre, justa e solidária é [objetivo fundamental|fundamento listado no art. 1º].|O verbo construir indica uma tarefa constitucional.
3º, II|Garantir o desenvolvimento nacional é [objetivo da República|princípio exclusivo das relações internacionais].|O desenvolvimento aparece como finalidade interna.
3º, III|Quanto à pobreza e à marginalização, a Constituição determina [erradicar ambas|apenas reduzir ambas].|Erradicar se refere à pobreza e à marginalização.
3º, III|A meta relativa às desigualdades sociais e regionais emprega o verbo [reduzir|erradicar].|A banca pode inverter os dois verbos do mesmo inciso.
3º, IV|A promoção do bem de todos combate [também formas de discriminação não enumeradas|somente preconceitos expressamente enumerados].|O dispositivo encerra a lista com uma cláusula aberta.
4º, II|Na política externa, o princípio expresso é a [prevalência dos direitos humanos|subordinação dos direitos humanos ao interesse comercial].|É uma diretriz internacional específica.
4º, III e IV|Autodeterminação dos povos e não intervenção são [princípios internacionais|objetivos expressos do art. 3º].|Ambos orientam as relações do Brasil com outros povos.
4º, VI a VIII|A defesa da paz é compatível com o repúdio constitucional [ao terrorismo e ao racismo|somente ao terrorismo, sem menção ao racismo].|O inciso VIII reúne as duas formas de repúdio.
4º, parágrafo único|A integração latino-americana pretendida pelo Brasil [abrange também cultura e política|limita-se às trocas comerciais].|O projeto de comunidade envolve ainda as dimensões econômica e social.`,
`5º, II|Uma obrigação imposta ao cidadão exige fundamento [em lei|apenas na preferência pessoal do agente].|A legalidade impede imposições arbitrárias.
5º, III|Um suspeito preso em flagrante [continua protegido contra tratamento degradante|perde a proteção contra tratamento degradante].|A vedação não depende da situação processual.
5º, IV|Na manifestação do pensamento, o anonimato é [vedado|garantido irrestritamente].|Liberdade de expressão não impede responsabilização.
5º, V|A resposta proporcional ao agravo [pode coexistir com indenização|exclui toda indenização].|O texto admite reparação além da resposta.
5º, VI|A proteção da liberdade religiosa [alcança os locais de culto|restringe-se à crença íntima].|A expressão coletiva da fé também recebe proteção.
5º, XI|Sem consentimento ou emergência, o cumprimento de ordem judicial de ingresso domiciliar ocorre [durante o dia|a qualquer hora].|A ordem judicial isolada não afasta a limitação temporal.
5º, XI|Se há pedido de socorro dentro de uma casa à noite, a entrada para auxiliar [é admitida sem mandado|depende de ordem judicial prévia].|Prestar socorro é uma exceção autônoma.
5º, XII|A interceptação de comunicações telefônicas para investigação criminal, nos termos legais, requer ordem [judicial|apenas do delegado].|O pedido da autoridade policial não substitui a decisão do juiz.
5º, XVI|Para reunião pacífica e sem armas em praça pública, sem frustrar reunião anterior, exige-se [prévio aviso|autorização discricionária da polícia].|Avisar a autoridade não significa pedir permissão.
5º, XVII|A liberdade de associação para fins lícitos [exclui associações paramilitares|inclui associações paramilitares].|O caráter paramilitar é vedado expressamente.
5º, XIX|A dissolução compulsória de associação exige decisão judicial [transitada em julgado|ainda sujeita a recurso].|A suspensão de atividades também exige decisão judicial, mas não o trânsito em julgado.
5º, XX|O associado que pretende sair [pode desligar-se|precisa permanecer até autorização estatal].|A liberdade associativa inclui o direito de não permanecer.
5º, XXV|No uso de bem particular por iminente perigo público, a indenização posterior depende [de dano|apenas do uso, ainda sem prejuízo].|A requisição não gera pagamento automático.
5º, XXXV|A tutela judicial alcança [lesão ou ameaça a direito|somente lesão consumada].|A garantia permite proteção preventiva.
5º, XXXIX|A definição de crime exige [lei anterior ao fato|regulamento policial posterior ao fato].|A reserva legal penal se combina com a anterioridade.
5º, XL|Uma lei penal posterior mais favorável ao réu [retroage|jamais retroage].|O benefício é a exceção à irretroatividade penal.
5º, XLIX|A integridade assegurada aos presos é [física e moral|exclusivamente física].|A custódia não elimina a proteção moral.
5º, LVI|Em processo, provas obtidas por meios ilícitos são [inadmissíveis|automaticamente válidas se a acusação for grave].|A gravidade da imputação não cria essa autorização.
5º, LXIII|O preso informado de seus direitos [pode permanecer calado|é obrigado a responder sobre os fatos].|O silêncio é assegurado expressamente.
5º, LXV|Diante de prisão ilegal, a autoridade judicial deve [relaxá-la imediatamente|aguardar a sentença final para relaxá-la].|A ilegalidade exige resposta imediata.
5º, LXVIII|Contra ameaça ilegal à locomoção, o remédio específico é [habeas corpus|habeas data].|O primeiro protege a liberdade de ir e vir.
5º, LXXII|Para conhecer dados próprios em banco de caráter público, o instrumento específico é [habeas data|mandado de injunção].|A questão trata de informação pessoal, não de omissão normativa.
6º|A segurança [integra|não integra] o rol constitucional de direitos sociais.|A segurança também aparece entre os direitos individuais.
12, § 3º, VI|O cargo de oficial das Forças Armadas é reservado a [brasileiro nato|qualquer brasileiro, inclusive naturalizado].|A reserva expressa não se estende automaticamente a toda carreira estadual.
14, § 2º|Durante o serviço militar obrigatório, os conscritos [não podem alistar-se como eleitores|são obrigados a se alistar como eleitores].|A restrição específica não alcança indistintamente todos os militares.`,
`18|Os entes políticos da Federação são [autônomos|individualmente soberanos].|A soberania pertence à República Federativa.
18, § 1º|A capital federal é [Brasília|a cidade do Rio de Janeiro].|O dispositivo nomeia a cidade, não a unidade federativa.
18, § 2º|Os Territórios Federais integram [a União|o Estado mais próximo].|Território não é ente federativo autônomo.
18, § 3º|Para desmembrar um Estado, a consulta à população diretamente interessada ocorre por [plebiscito|referendo posterior à criação].|A consulta antecede a deliberação por lei complementar federal.
19, I|A colaboração estatal de interesse público com entidades religiosas [é ressalvada na forma da lei|é sempre proibida].|A laicidade não impede toda colaboração.
19, II|Um Município [não pode|pode livremente] recusar fé a documento público válido de outro ente.|A proibição vale para todos os entes.
20, III|Um rio que banha dois Estados pertence [à União|exclusivamente ao Estado da nascente].|O alcance interestadual determina o domínio federal.
20, IX|Recursos minerais do subsolo pertencem [à União|automaticamente ao proprietário do solo].|O domínio mineral é separado do imobiliário.
21, I|Manter relações com Estados estrangeiros é competência [da União|privativa de cada Município].|Trata-se de atuação externa federal.
22, I|A competência legislativa privativa sobre direito penal pertence [à União|aos Municípios].|Distingue-se legislar sobre crimes de executar o policiamento.
22, XI|Legislar sobre trânsito e transporte é competência privativa [da União|dos Estados].|Fiscalizar o trânsito não transfere a competência legislativa geral.
22, XXI|As normas gerais sobre organização das polícias militares são matéria legislativa [da União|exclusivamente municipal].|A atuação estadual da PM não muda a competência sobre normas gerais.
22, parágrafo único|Para autorizar Estados a legislar sobre questões específicas do art. 22, exige-se [lei complementar|portaria ministerial].|A autorização é específica e tem veículo normativo próprio.
23, II|Cuidar da saúde é competência administrativa [comum aos entes federativos|exclusiva do Distrito Federal].|O dispositivo distribui tarefas materiais.
24, § 1º|Na legislação concorrente, cabe à União estabelecer [normas gerais|somente regras municipais individuais].|O Estado pode suplementar as normas nacionais.
24, § 4º|A norma geral federal superveniente [suspende a eficácia da lei estadual no que contrariar|revoga integralmente toda lei estadual sobre o tema].|O efeito é limitado à incompatibilidade.
25, § 1º|As competências que a Constituição não veda aos Estados são a eles [reservadas|sempre negadas].|É a competência residual estadual.
30, I|Legislar sobre assunto de interesse local compete [ao Município|exclusivamente ao Senado].|A predominância local orienta essa atribuição.
32|A divisão do Distrito Federal em Municípios é [vedada|obrigatória].|O DF reúne competências estaduais e municipais.
37, caput|O princípio da eficiência alcança [também a administração indireta|somente a administração direta].|O alcance inclui todos os Poderes e esferas.
37, II|A nomeação para cargo em comissão declarado em lei de livre nomeação e exoneração [é ressalvada da exigência de concurso|sempre exige concurso específico].|A exceção não se aplica indistintamente a cargos efetivos.
37, III|O concurso público pode ter validade inicial de [até dois anos|até quatro anos].|A prorrogação única por igual período não aumenta o limite inicial.
37, § 6º|O regresso contra o agente causador do dano pressupõe [dolo ou culpa|responsabilidade automática sem dolo ou culpa].|Separe a responsabilidade da pessoa jurídica da responsabilidade regressiva.
41|O servidor concursado nomeado para cargo efetivo preenche o requisito temporal de estabilidade após [três anos de efetivo exercício|um ano contado da inscrição].|O tempo de exercício não dispensa a avaliação especial.
42|As polícias militares organizam-se com base em [hierarquia e disciplina|autonomia individual sem hierarquia].|O fundamento da organização militar estadual é expresso.`,
`44|O Congresso Nacional é composto pela Câmara dos Deputados e [pelo Senado Federal|pelo Tribunal de Contas da União].|O TCU auxilia o controle externo, mas não é casa legislativa.
44, parágrafo único|Uma legislatura dura [quatro anos|oito anos].|Não confunda legislatura com mandato de senador.
45|Os deputados federais representam [o povo|exclusivamente os governos estaduais].|A representação das unidades federadas cabe ao Senado.
45|A eleição para a Câmara dos Deputados adota o sistema [proporcional|majoritário].|O sistema majoritário é usado para o Senado.
46|O Senado representa [Estados e Distrito Federal|apenas Municípios].|Cada unidade representada tem o mesmo número de senadores.
46, § 1º|Pernambuco elege [três|cinco] senadores.|A população interfere na Câmara, não nessa quantidade.
46, § 1º|Um mandato de senador dura [oito|quatro] anos.|A duração corresponde a duas legislaturas.
46, § 2º|A renovação do Senado ocorre alternadamente por [um e dois terços|metades iguais].|A renovação parcial ocorre de quatro em quatro anos.
47|Salvo regra diversa, a deliberação das Casas exige presença da [maioria absoluta|quarta parte] dos membros.|A presença mínima é diferente da maioria de votos necessária.
49, II|Autorizar o Presidente a declarar guerra é atribuição [do Congresso Nacional|do STF].|A decisão política envolve o Legislativo federal.
51, I|Para autorizar a instauração de processo contra o Presidente, a Câmara exige [dois terços|um terço] de seus membros.|Autorizar a instauração é diferente de julgar o mérito.
52, I|Nos crimes de responsabilidade, o julgamento do Presidente cabe [ao Senado|à Câmara dos Deputados].|A Câmara exerce o juízo de autorização.
53|A inviolabilidade parlamentar por opiniões, palavras e votos abrange as esferas [civil e penal|apenas penal].|O texto nomeia as duas esferas de proteção.
58, § 3º|O requerimento de CPI na Câmara exige apoio de [um terço|dois terços] de seus membros.|Também se exige fato determinado e prazo certo.
60, § 1º|Durante intervenção federal, emendar a Constituição é [vedado|permitido sem restrições].|Há limitação circunstancial ao poder de reforma.
60, § 2º|Uma PEC exige em cada Casa [dois turnos|turno único] de votação.|O rito se repete nas duas Casas.
60, § 2º|Em cada turno de uma PEC, exige-se aprovação de [três quintos dos membros|maioria simples dos presentes].|A base de cálculo é a composição da Casa.
60, § 4º, III|Uma proposta tendente a abolir a separação dos Poderes [não pode sequer ser deliberada|pode ser aprovada pelo rito comum de emenda].|Trata-se de limite material à reforma.
62|A edição de medida provisória exige relevância [e urgência|ou mera conveniência política].|Os dois pressupostos constitucionais são cumulativos.
62, § 1º, I, b|Uma medida provisória que crie crime trata de matéria [vedada|permitida em caso de urgência].|O direito penal está entre as limitações materiais.
69|Lei complementar exige [maioria absoluta|maioria simples dos presentes].|Considere o total de membros e não só os presentes.
76|O Executivo federal é exercido pelo Presidente com auxílio [dos Ministros de Estado|dos presidentes dos tribunais].|Auxílio ministerial não significa exercício colegiado da Presidência.
101|O STF é composto por [onze|quinze] ministros.|O número é fixado diretamente pela Constituição.
129, I|Promover privativamente a ação penal pública, na forma da lei, é função [do Ministério Público|da Polícia Militar].|A atuação policial não transfere titularidade da ação.
129, VII|O controle externo da atividade policial é função institucional [do Ministério Público|da Defensoria Pública].|Controle externo e corregedoria interna são funções distintas.`,
`136|A decretação do estado de defesa compete [ao Presidente da República|a cada governador].|Mesmo uma crise localizada exige a competência presidencial.
136|Antes de decretar estado de defesa, o Presidente deve [ouvir os dois conselhos constitucionais previstos|obter autorização de cada governador].|São ouvidos o Conselho da República e o Conselho de Defesa Nacional.
136|O estado de defesa recai em locais [restritos e determinados|necessariamente coincidentes com todo o território nacional].|A delimitação geográfica integra o próprio instituto.
136, § 2º|A duração inicial do estado de defesa é de [até trinta dias|até noventa dias].|A prorrogação não se soma ao limite inicial para definir o primeiro decreto.
136, § 2º|Persistindo as causas, o estado de defesa admite [uma prorrogação por igual período|prorrogações ilimitadas].|Não aplique a disciplina do estado de sítio.
136, § 3º, III|No estado de defesa, a prisão ou detenção acima de dez dias exige autorização [judicial|do comandante local apenas].|O regime excepcional preserva o controle judicial.
136, § 3º, IV|Mesmo durante o estado de defesa, a incomunicabilidade do preso é [vedada|automaticamente autorizada].|A crise não autoriza isolar juridicamente o preso.
136, § 4º|Após decretar estado de defesa, o Presidente submete o ato ao Congresso em [24 horas|dez dias].|Dez dias é o prazo de apreciação congressual.
136, § 7º|Se o Congresso rejeita o decreto, o estado de defesa cessa [imediatamente|somente ao vencer o prazo inicial].|A rejeição retira o suporte para sua continuidade.
137|A decretação de estado de sítio exige [autorização prévia do Congresso|mera comunicação posterior ao Congresso].|A posição do controle parlamentar distingue os dois regimes.
137, I|A comprovada ineficácia de medida tomada no estado de defesa [pode fundamentar|jamais pode fundamentar] pedido de estado de sítio.|O agravamento não dispensa autorização parlamentar.
138, § 1º|Por comoção grave de repercussão nacional, o sítio admite prorrogações de [até trinta dias cada|até noventa dias cada].|A hipótese de guerra tem disciplina temporal diferente.
138, § 3º|Durante as medidas coercitivas do estado de sítio, o Congresso [permanece em funcionamento|fica obrigatoriamente dissolvido].|A fiscalização parlamentar não é suspensa.
141|O término do estado de sítio [preserva|elimina] a responsabilidade pelos ilícitos praticados na sua execução.|Cessação de efeitos não equivale a anistia.
142|As Forças Armadas compreendem [Marinha, Exército e Aeronáutica|Exército, PM e Polícia Federal].|As polícias militares são forças auxiliares e não integrantes dessa tríade.
142|A autoridade suprema das Forças Armadas é [o Presidente da República|o governador do Estado onde atuam].|Não confunda comando federal com subordinação das PMs.
142, § 3º, IV|Ao militar das Forças Armadas, sindicalização e greve são [proibidas|liberadas após aviso].|O aviso prévio não supera a vedação militar.
143, § 1º|Em tempo de paz, a objeção de consciência após alistamento pode levar a [serviço alternativo|dispensa automática de qualquer prestação].|O serviço alternativo segue a forma legal.
144, caput|A segurança pública é dever do Estado e responsabilidade [de todos|apenas de agentes uniformizados].|O dever estatal convive com a responsabilidade coletiva.
144, § 1º, IV|A polícia judiciária da União é exercida com exclusividade pela [Polícia Federal|Polícia Rodoviária Federal].|O adjetivo federal não torna os órgãos intercambiáveis.
144, § 4º|As polícias civis são dirigidas por [delegados de polícia de carreira|oficiais da Polícia Militar].|O texto define quem dirige o órgão civil.
144, § 4º|Na atribuição geral das polícias civis de apurar infrações penais, a Constituição [excetua as militares|inclui expressamente as militares].|Há também ressalva da competência da União.
144, § 5º|A missão constitucional da PMPE inclui polícia ostensiva e [preservação da ordem pública|polícia judiciária exclusiva da União].|A polícia judiciária da União cabe à PF, conforme o § 1º, IV.
144, § 5º|A execução das atividades de defesa civil é atribuída expressamente [aos corpos de bombeiros militares|à Polícia Federal no lugar dos bombeiros].|A lei pode prever outras tarefas dos bombeiros.
144, § 6º|Na estrutura estadual, a PMPE subordina-se [ao governador de Pernambuco|diretamente ao comandante do Exército].|Ser força auxiliar e reserva do Exército não muda a subordinação estadual.`,
`145, I|A Constituição admite que os Municípios instituam [impostos de sua competência|apenas taxas, nunca impostos].|A competência municipal inclui tributos como o IPTU.
145, II|O exercício do poder de polícia pode justificar a cobrança de [taxa|contribuição de melhoria].|Poder de polícia é atividade administrativa e não se restringe à PM.
145, II|A taxa de serviço pressupõe serviço [específico e divisível|geral e indivisível].|A individualização distingue essa cobrança.
145, II|O uso de serviço específico e divisível colocado à disposição do contribuinte pode ser [efetivo ou potencial|necessariamente efetivo].|A utilização potencial está expressa no texto.
145, III|A contribuição de melhoria está vinculada a [obra pública|qualquer contratação de servidor].|O fato relevante não é o mero gasto com pessoal.
145, § 2º|Taxas [não podem|devem sempre] ter base de cálculo própria de impostos.|A restrição trata da base própria de imposto.
148|Empréstimos compulsórios são instituídos pela [União|prefeitura].|A competência é federal mesmo em calamidade local.
148|A espécie normativa exigida para empréstimo compulsório é [lei complementar|decreto autônomo].|A urgência da despesa não elimina a exigência formal.
148, parágrafo único|A aplicação dos recursos de empréstimo compulsório [é vinculada à despesa que o fundamentou|é inteiramente livre].|A causa da instituição condiciona o uso do dinheiro.
150, I|Como regra, exigir tributo depende de [lei que o estabeleça|simples comunicado da repartição].|A legalidade tributária protege o contribuinte.
150, III, a|Cobrar tributo novo sobre fato gerador anterior à vigência da lei é [vedado|obrigatório].|A questão testa a irretroatividade.
150, IV|A utilização de tributo com efeito de confisco é [proibida|autorizada por mera conveniência fiscal].|O poder de tributar encontra limite constitucional.
150, VI, d|A imunidade de livros, jornais e periódicos alcança [o papel destinado à impressão deles|todo e qualquer papel usado no comércio].|A finalidade do papel delimita a regra.
151, III|À União é [vedado|livremente permitido] instituir isenções de tributos da competência municipal.|A proibição protege a autonomia tributária.
153, I|O imposto de importação de produtos estrangeiros cabe [à União|aos Estados].|A entrada de produto estrangeiro remete à competência federal.
153, III|O imposto sobre renda e proventos pertence à competência [federal|municipal].|Repartição da receita não muda competência para instituir.
155, I|O imposto sobre doação de bens e direitos é de competência [estadual e distrital|exclusivamente municipal].|Doação é transmissão gratuita.
155, III|A competência para instituir IPVA pertence [aos Estados e ao DF|somente à União].|A partilha de receitas não altera essa atribuição.
156, I|A propriedade predial e territorial urbana é objeto de imposto de competência [municipal|federal exclusiva].|A classificação urbana diferencia o IPTU do ITR.
164|A emissão de moeda pela União é exercida exclusivamente [pelo Banco Central|pela Caixa Econômica Federal].|Banco público comercial não recebe a função emissora.
164, § 1º|O Banco Central [não pode|pode livremente] conceder empréstimo direto ao Tesouro Nacional.|A vedação também alcança empréstimo indireto.
165|As leis do ciclo orçamentário são de iniciativa [do Executivo|exclusiva do Judiciário].|Iniciativa do projeto é distinta de sua aprovação.
165, § 1º|O plano plurianual organiza diretrizes, objetivos e metas de forma [regionalizada|necessariamente uniforme e sem regionalização].|O PPA trata também de programas de duração continuada.
165, § 2º|A lei que orienta a elaboração do orçamento anual é [a LDO|a lei orgânica municipal em substituição à LDO].|A LDO faz a ligação entre planejamento e orçamento.
167, I|Iniciar programa ou projeto ausente da lei orçamentária anual é [vedado|obrigatório se houver anúncio político].|O anúncio de uma ação não equivale à previsão orçamentária.`,
`170|A ordem econômica se funda na valorização do trabalho humano e na [livre iniciativa|estatização obrigatória dos meios de produção].|Os dois fundamentos convivem.
170|A finalidade constitucional da ordem econômica é assegurar existência digna [a todos|somente aos empresários].|A justiça social orienta essa finalidade.
170, I|A soberania nacional [integra|não integra] os princípios da ordem econômica.|O conceito aparece também em outros títulos.
170, II e III|Na ordem econômica, a propriedade privada [convive com a função social|afasta a função social].|Os incisos consecutivos protegem valores complementares.
170, IV|A livre concorrência é [princípio econômico expresso|prática constitucionalmente vedada].|Concorrência e iniciativa aparecem em posições distintas do artigo.
170, V|A defesa do consumidor [faz parte|não faz parte] do rol de princípios econômicos.|Não se limita ao campo dos direitos individuais.
170, VI|Na defesa ambiental, o tratamento de produtos pode variar conforme [seu impacto ambiental|somente a nacionalidade do consumidor].|O impacto pode envolver processos de elaboração e prestação.
170, VII|A ordem econômica busca reduzir desigualdades [regionais e sociais|apenas regionais].|O inciso abrange dois aspectos.
170, VIII|A busca do pleno emprego é [princípio econômico|garantia de cargo público a cada cidadão].|A diretriz não equivale à investidura individual.
170, parágrafo único|Como regra, exercer atividade econômica independe de autorização pública, ressalvados [os casos previstos em lei|os casos definidos por vontade pessoal do fiscal].|A exceção precisa de fundamento legal.
172|Ao disciplinar capital estrangeiro, a lei deve considerar [o interesse nacional|apenas a vontade do investidor].|O dispositivo trata também de reinvestimentos e lucros.
173|Ressalvadas hipóteses constitucionais, a exploração econômica direta pelo Estado exige necessidade ligada à segurança nacional ou [a relevante interesse coletivo definido em lei|à mera preferência do gestor].|A Constituição condiciona a atuação empresarial direta.
173, § 2º|Empresas públicas [não podem|podem livremente] receber privilégios fiscais não extensivos ao setor privado.|A restrição também alcança sociedades de economia mista.
174|O planejamento estatal é [determinante para o setor público|apenas facultativo para o setor público].|O caráter indicativo diz respeito ao setor privado.
174|Para o setor privado, o planejamento estatal é [indicativo|sempre vinculante].|Não confunda planejamento com normas obrigatórias de fiscalização.
175|A delegação de serviço público por concessão ou permissão exige [licitação|mera indicação política].|A prestação direta permanece possível.
176|Para exploração, a propriedade das jazidas é [distinta da propriedade do solo|automaticamente incorporada à propriedade do solo].|O domínio dos recursos minerais cabe à União.
179|O tratamento jurídico diferenciado das pequenas empresas envolve [todos os entes federativos|apenas a União].|A simplificação é uma forma de incentivo.
180|Incentivar o turismo como fator de desenvolvimento cabe [também aos Municípios|exclusivamente ao governo federal].|O artigo distribui a tarefa entre as esferas federativas.
182|A execução da política de desenvolvimento urbano cabe ao poder público [municipal|exclusivamente federal].|As diretrizes gerais legais não transferem a execução.
182, § 1º|O plano diretor é aprovado pela [Câmara Municipal|Assembleia Legislativa estadual].|A política urbana tem instrumento básico municipal.
182, § 2º|O cumprimento da função social urbana toma por referência as exigências fundamentais [do plano diretor|do contrato de financiamento bancário].|O parâmetro é a ordenação da cidade.
183|Na usucapião urbana do art. 183, a área máxima é [250 m²|500 m²].|Também há requisitos de tempo, moradia e ausência de outro imóvel.
183, § 3º|Um imóvel público urbano [não pode|pode] ser adquirido por usucapião.|O prazo não altera a proteção do bem público.
184|A desapropriação por interesse social para reforma agrária do imóvel rural que descumpre a função social compete [à União|ao Município].|Separe a reforma agrária federal da política urbana municipal.`,
`193|A base da ordem social é o primado [do trabalho|da arrecadação tributária].|Bem-estar e justiça sociais são objetivos.
194|A seguridade reúne saúde, previdência e [assistência social|segurança pública].|A segurança pública tem regime constitucional próprio.
194|As ações integradas da seguridade partem [dos Poderes Públicos e da sociedade|exclusivamente de entidades privadas].|A iniciativa é compartilhada.
194, parágrafo único, IV|O valor dos benefícios da seguridade é protegido pela [irredutibilidade|livre redução administrativa].|A diretriz impede redução arbitrária do valor.
195|O financiamento da seguridade envolve [toda a sociedade|apenas os trabalhadores empregados].|Há financiamento direto e indireto.
196|O acesso à saúde é direito [de todos|somente de quem contribui para o INSS].|A universalidade distingue saúde de previdência contributiva.
196|As políticas de saúde devem promover acesso [universal e igualitário|restrito aos segurados empregados].|Prevenção e recuperação fazem parte das ações.
197|As ações e serviços de saúde são de [relevância pública|interesse apenas comercial].|A execução privada não elimina a fiscalização pública.
198, I|A organização do SUS prevê [descentralização com direção única em cada esfera|centralização exclusiva na União].|Direção única em cada esfera não significa comando federal exclusivo.
198, II|A prioridade preventiva no SUS [preserva|elimina] os serviços assistenciais.|A integralidade impede excluir a assistência.
198, III|A comunidade [participa|é excluída] da organização do SUS como diretriz constitucional.|A participação popular integra o modelo.
199|A assistência à saúde é [livre à iniciativa privada|monopólio estatal absoluto].|O serviço privado convive com o sistema público.
201|O regime geral de previdência tem caráter [contributivo|independente de qualquer contribuição por definição].|A filiação obrigatória também caracteriza o regime.
203|A assistência social é prestada a quem dela necessitar [independentemente de contribuição|só após contribuição previdenciária].|Necessidade e contribuição são critérios diferentes.
205|A educação é dever [do Estado e da família|apenas da escola pública].|A sociedade também colabora.
206, I|A igualdade educacional alcança [acesso e permanência|apenas matrícula inicial].|O dever continua depois do ingresso.
208, I|A educação básica obrigatória e gratuita compreende a faixa [dos 4 aos 17 anos|dos 7 aos 14 anos apenas].|Há oferta gratuita também a quem não a cursou na idade própria.
215|Garantir o exercício dos direitos culturais é dever [do Estado|exclusivo de associações privadas].|O poder público deve apoiar a difusão cultural.
216|O patrimônio cultural brasileiro pode incluir bens [materiais e imateriais|apenas materiais].|Formas de expressão também podem integrar o patrimônio.
217|O fomento estatal ao esporte abrange práticas [formais e não formais|somente profissionais].|O esporte é direito de cada pessoa.
225|A defesa ambiental cabe [ao poder público e à coletividade|apenas aos órgãos públicos].|A responsabilidade compartilhada protege também gerações futuras.
226, § 8º|Para coibir violência familiar, o Estado deve [criar mecanismos de proteção|abster-se de qualquer atuação].|A proteção alcança cada integrante da família.
227|Assegurar direitos de crianças e adolescentes com absoluta prioridade incumbe [à família, à sociedade e ao Estado|somente aos pais].|A responsabilidade constitucional é compartilhada.
228|Quem tem 17 anos é penalmente [inimputável, sujeito à legislação especial|imputável como adulto por decisão policial].|Inimputabilidade não significa ausência de responsabilização especial.
230, § 2º|Para maiores de 65 anos, a gratuidade expressa alcança [transportes coletivos urbanos|todo transporte aéreo internacional].|A modalidade do transporte delimita a garantia.`,
`234|Na criação de Estado, a União [não pode|deve] assumir encargos de pessoal inativo em decorrência dessa criação.|A vedação alcança assunção direta e indireta.
234|A proibição de assumir encargos de dívida na criação de Estado alcança [também a administração indireta|somente a administração direta].|A norma inclui dívidas internas e externas.
235|As regras básicas especiais para um novo Estado abrangem seus primeiros [dez anos|dois anos].|O marco temporal é a criação do Estado.
235, I|No regime inicial do art. 235, um Estado com 500 mil habitantes terá [17|30] deputados estaduais.|A população é inferior ao limite de 600 mil.
235, II|Nos primeiros dez anos de um Estado novo, o limite de secretarias do governo é [dez|vinte].|Trata-se de teto e não de quantidade mínima.
235, III|No regime inicial do novo Estado, o Tribunal de Contas terá [três|sete] membros.|Sete é o número previsto para o Tribunal de Justiça.
235, IV|Na organização inicial do novo Estado, o Tribunal de Justiça terá [sete|três] desembargadores.|Não troque a composição do TJ com a do Tribunal de Contas.
235, V|Os primeiros desembargadores do Estado recém-criado são nomeados [pelo governador eleito|pelo prefeito da capital].|A escolha deve seguir os critérios do próprio inciso.
235, XI|No regime especial de criação de Estado, a despesa orçamentária de pessoal fica limitada a [50%|80%] da receita estadual.|O limite é específico para o período inicial.
236|Os serviços notariais e de registro são exercidos [em caráter privado por delegação pública|exclusivamente por órgão público sem delegação].|A natureza da delegação difere da forma de exercício.
236, § 1º|A fiscalização dos atos dos notários cabe ao [Poder Judiciário|Poder Legislativo municipal].|A lei disciplina essa fiscalização.
236, § 2º|As normas gerais sobre fixação de emolumentos cartorários exigem [lei federal|decreto municipal].|Normas gerais não se confundem com cada tabela local.
236, § 3º|Para ingressar na atividade notarial e registral, exige-se [concurso de provas e títulos|apenas indicação pessoal].|O exercício privado não afasta a seleção pública.
236, § 3º|Uma serventia não pode ficar vaga sem abertura de concurso por mais de [seis meses|dois anos].|O limite se refere à abertura do concurso, não ao seu encerramento.
237|O controle e a fiscalização do comércio exterior são atribuídos no texto constitucional [ao Ministério da Fazenda|ao Ministério da Educação].|O critério é a defesa dos interesses fazendários nacionais.
238|A disciplina legal da venda de combustíveis [inclui álcool carburante|exclui expressamente álcool carburante].|O artigo não se restringe ao petróleo.
240|O art. 240 ressalva contribuições compulsórias [dos empregadores|exclusivamente dos empregados] destinadas às entidades privadas ali descritas.|A base mencionada é a folha de salários.
241|Os consórcios públicos e convênios de cooperação entre entes são disciplinados [por lei|apenas por ajuste verbal].|O dispositivo permite gestão associada de serviços.
242, § 1º|O ensino de História do Brasil deve considerar [diferentes culturas e etnias|somente a contribuição europeia].|O critério é a diversidade na formação do povo.
242, § 2º|O Colégio Pedro II, no Rio de Janeiro, será mantido na esfera [federal|municipal].|A localização não define o ente mantenedor.
243|A expropriação constitucional por culturas ilegais de plantas psicotrópicas pode atingir propriedades [rurais e urbanas|somente rurais].|A localização urbana não exclui a medida, observadas as garantias aplicáveis.
244|A adaptação para acessibilidade prevista no art. 244 [inclui veículos de transporte coletivo já existentes|abrange apenas veículos futuros].|A regra cuida da adaptação do que já existe.
245|A assistência pública aos dependentes carentes de vítima de crime doloso [preserva|extingue] a responsabilidade civil do autor.|O apoio público não substitui a reparação devida pelo causador.
249|Para custear aposentadorias dos próprios servidores, os entes federativos [podem constituir fundos por lei|são proibidos de constituir fundos].|Os recursos podem complementar os do tesouro do ente.
250|O fundo constitucional destinado a complementar recursos para benefícios do regime geral pode ser constituído [pela União|exclusivamente pelos Municípios].|O regime geral se diferencia dos regimes dos servidores.`
];
// Hipóteses para aplicação. Índices vinculam cada caso à regra e ao comentário.
const CF_CASES=[
[[1,'Uma assembleia estadual aprovou por unanimidade a saída do Estado da Federação. A votação [não torna a separação válida|basta para validar a separação].'],[9,'Um aluno excluiu a livre iniciativa ao resumir o fundamento constitucional relativo ao trabalho. Seu resumo está [incompleto|correto].'],[12,'Ao explicar uma consulta popular, uma aluna sustenta que os eleitores podem exercer o poder diretamente. A tese é [compatível|incompatível] com a CF.'],[15,'Um instrutor classificou o Ministério Público como quarto Poder da União. Essa classificação está [errada|correta].'],[20,'Uma campanha pública combate uma discriminação não citada nominalmente no inciso IV do art. 3º. Essa finalidade [encontra|não encontra] apoio na cláusula final do inciso.']],
[[5,'À noite, a equipe dispõe apenas de mandado judicial, sem consentimento ou qualquer emergência. A entrada forçada para cumprir a busca domiciliar [deve aguardar o dia|está desde já autorizada].'],[6,'Uma equipe ouve pedido inequívoco de socorro dentro de residência à noite. Para prestar auxílio imediato, os agentes [podem entrar|devem aguardar o amanhecer].'],[8,'O organizador comunicou previamente uma reunião pacífica e sem armas em praça livre, sem conflito de horário. A falta de licença policial [não impede|impede por si só] o encontro.'],[10,'Por decisão administrativa, o Executivo ordenou fechar definitivamente uma associação. O ato [não satisfaz|satisfaz] a exigência constitucional para dissolução compulsória.'],[14,'A conduta de João só foi definida como crime após sua prática. Condená-lo com base nessa lei nova [violaria|respeitaria] a anterioridade penal.']],
[[6,'Um rio banha Pernambuco e outro Estado. Pelo critério da abrangência territorial, seu domínio é [federal|municipal].'],[9,'Uma câmara municipal criou um tipo penal para infrações locais. Sob o ângulo da competência legislativa, a inovação é [inválida|válida por interesse local].'],[15,'Lei estadual válida sobre matéria concorrente entra em conflito parcial com norma geral federal posterior. A parte incompatível [tem a eficácia suspensa|revoga a regra federal].'],[21,'O edital estipulou três anos de validade inicial para o concurso, sem prorrogação. Esse prazo é [incompatível|compatível] com o limite constitucional.'],[23,'Uma servidora concursada para cargo efetivo completou dois anos de efetivo exercício. O requisito temporal de estabilidade [ainda não foi atingido|já foi cumprido].']],
[[5,'Um projeto pretende dar a um Estado mais populoso quatro senadores. Pela regra vigente, essa mudança [contraria|respeita] a representação estadual.'],[13,'Um quarto dos deputados subscreve requerimento de CPI. Quanto ao apoio numérico, o grupo [ainda não atingiu|já atingiu] o mínimo constitucional.'],[14,'Durante intervenção federal em curso, propõe-se promulgar emenda constitucional. A medida [encontra impedimento|é admitida sem ressalva] nesse período.'],[16,'Uma PEC recebeu exatamente metade dos votos dos membros em um turno. O resultado [não atende|atende] ao quórum de aprovação.'],[19,'Por medida provisória, o Executivo federal tipificou uma conduta criminosa. O instrumento escolhido é [inadequado|adequado] para essa finalidade.']],
[[0,'Diante de crise grave, um governador decide decretar pessoalmente estado de defesa em sua capital. A autoridade indicada [não tem|tem] competência para esse ato.'],[4,'Após uma prorrogação do estado de defesa, propõe-se outra pelo mesmo prazo. Essa segunda prorrogação é [vedada|permitida].'],[8,'O Congresso rejeitou o decreto de defesa, que ainda teria dez dias de duração. A medida [cessa desde a rejeição|continua pelos dez dias restantes].'],[21,'Um relatório atribuiu à Polícia Civil a competência geral do § 4º para apurar também crimes militares. A conclusão é [equivocada|correta].'],[24,'Um recruta concluiu que a condição de reserva do Exército retira a PMPE da subordinação ao governador. A conclusão é [falsa|verdadeira].']],
[[6,'Por causa de enchente, um Município instituiu empréstimo compulsório. O ente que tomou a medida [carece de competência|tem competência] para esse tributo.'],[8,'O gestor pretende destinar a outro fim o valor do empréstimo compulsório. A desvinculação proposta [contraria|respeita] a regra constitucional.'],[10,'A lei criou tributo para alcançar fato consumado antes de sua vigência. A cobrança [ofende|observa] a garantia temporal do contribuinte.'],[17,'Uma prefeitura afirma que receber parte da receita do IPVA lhe permite instituir esse imposto. A conclusão é [falsa|verdadeira].'],[19,'Uma proposta atribui a emissão de moeda à Caixa Econômica Federal. A escolha é [incompatível|compatível] com a distribuição constitucional da função.']],
[[12,'Uma estatal reivindica privilégio fiscal sem possibilidade de extensão ao setor privado. O pedido [contraria|observa] a Constituição.'],[14,'Um plano econômico é apresentado a uma empresa privada como orientação. Esse caráter indicativo [é compatível|é incompatível] com a regra de planejamento.'],[20,'O prefeito encaminha o plano diretor à Assembleia Legislativa para aprovação em lugar da Câmara. A escolha do órgão está [incorreta|correta].'],[22,'Uma pessoa ocupa 300 m² e pretende usar a modalidade do art. 183 sobre toda a área. O requisito de dimensão [não foi atendido|foi atendido].'],[23,'Um ocupante pretende adquirir praça pública por usucapião, invocando décadas de posse. A natureza pública do bem [impede|autoriza] a aquisição.']],
[[5,'Uma unidade do SUS exige recolhimento ao INSS para atender um paciente. Sob o critério de universalidade, a exigência é [indevida|devida].'],[9,'O plano local de saúde eliminou todo atendimento assistencial em nome da prevenção. Essa decisão [contraria|cumpre] a integralidade.'],[13,'Apenas a falta de contribuições previdenciárias foi usada para rejeitar pedido de assistência social. O fundamento é [insuficiente|suficiente].'],[17,'Uma escola pública considera um estudante de 16 anos fora da faixa de educação básica obrigatória. A conclusão é [incorreta|correta].'],[23,'Um adolescente praticou o fato aos 17 anos. Aplicar-lhe o regime penal dos adultos pela simples gravidade do ato [contraria|respeita] a Constituição.']],
[[4,'No segundo ano de um Estado recém-criado, foram abertas onze secretarias de governo. O teto constitucional foi [ultrapassado|respeitado].'],[6,'Um novo Estado planeja instalar o Tribunal de Justiça com três desembargadores no primeiro ano. Esse número é [inferior|igual] ao previsto.'],[12,'O filho de um titular pretende ingressar na atividade notarial apenas pela sucessão familiar. Essa forma de ingresso é [incompatível|compatível] com a Constituição.'],[18,'A proposta pedagógica atribui a formação do povo brasileiro a uma única cultura e exclui as demais do ensino de História. O recorte [contraria|observa] o comando constitucional.'],[22,'Os dependentes carentes da vítima de crime doloso receberam assistência estatal. Isso [não afasta|extingue automaticamente] a responsabilidade civil do autor.']]
];

// Situações autorais adicionais para o art. 5º. A posição identifica a regra-base.
const CF_FIFTH_CASES=[
 [0,'Sem indicar fundamento legal, uma circular administrativa pretende impor nova obrigação aos moradores de um bairro. A mera publicação da circular [não supre|supre] a exigência constitucional de legalidade.'],
 [1,'Sob o argumento de que o crime provocou intensa comoção social, um agente defende expor o preso a tratamento degradante. A repercussão do delito [não afasta|afasta excepcionalmente] a proteção do detido.'],
 [3,'Uma emissora divulgou informação ofensiva e, posteriormente, assegurou à vítima resposta proporcional ao agravo. O exercício desse direito [não exclui|exclui, por si só,] eventual indenização por dano moral.'],
 [4,'A administração reconheceu a liberdade de crença de uma comunidade, mas negou que a Constituição assegure proteção aos seus locais de culto. Essa distinção [contraria|reproduz] a garantia constitucional.'],
 [7,'Durante investigação criminal, a autoridade policial pretende interceptar comunicações telefônicas mediante autorização exclusiva do Ministério Público. Ainda que preenchidos os demais requisitos legais, tal autorização [não dispensa|substitui] a ordem judicial.'],
 [9,'Um grupo de natureza paramilitar apresentou estatuto que declara finalidade assistencial. A simples declaração de finalidade lícita [não afasta|afasta] a vedação constitucional decorrente da natureza da entidade.'],
 [11,'O estatuto de determinada associação condiciona a saída de seus integrantes à aprovação da diretoria. Ainda que a cláusula tenha sido aprovada por unanimidade, a permanência compulsória [é incompatível|é compatível] com a liberdade de associação.'],
 [12,'Diante de iminente perigo público, a autoridade competente requisitou um veículo particular e o devolveu sem qualquer dano ao proprietário. A mera utilização do bem [não basta|basta] para assegurar a indenização prevista no art. 5º, XXV.'],
 [13,'Uma lei exclui da apreciação judicial a ameaça a direito e admite o acesso ao Judiciário apenas depois de consumada a lesão. Essa restrição [afronta|observa] a garantia de acesso à Justiça.'],
 [15,'Após a prática de um delito, entrou em vigor lei que reduziu a pena aplicável à conduta. O fato de a infração anteceder a alteração legislativa [não impede|impede] a incidência da lei penal mais benéfica.'],
 [16,'Ao regulamentar visitas a uma unidade prisional, a direção afirmou que a proteção constitucional do preso se esgota na prevenção de agressões físicas. A omissão da integridade moral torna a afirmação [incorreta|correta].'],
 [18,'Após ser informado dos seus direitos, o preso recusou-se a responder a perguntas sobre a autoria do delito. Mesmo diante da insistência da autoridade, ele [pode permanecer calado|deve responder por ter sido preso em flagrante].'],
 [19,'Ao constatar a ilegalidade da prisão, o juiz cogitou aguardar o encerramento do inquérito para decidir sobre o relaxamento. A providência constitucionalmente exigida é [o relaxamento imediato|a manutenção da custódia até o relatório final].'],
 [20,'Uma pessoa sofre ameaça concreta e ilegal de restrição à liberdade de locomoção. Como a coação ainda não se consumou, a tutela preventiva específica é obtida por meio de [habeas corpus|habeas data].'],
 [21,'Após recusa administrativa, uma cidadã deseja conhecer informações relativas à sua própria pessoa mantidas em banco de dados governamental. Para essa finalidade específica, o instrumento cabível é [habeas data|mandado de injunção].']
];
