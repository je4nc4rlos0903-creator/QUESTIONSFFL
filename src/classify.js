/* Classificação local: cabeçalhos são priorizados; termos do conteúdo só
 * sugerem uma matéria quando há evidência suficiente. Campos preenchidos
 * pelo usuário nunca são sobrescritos. Não envia dados pela internet. */
const CLASS_FIELDS=['subject','topic','subtopic','board','year','institution','position'];
const cleanClass=v=>normalize(v).replace(/[_–—]/g,' ').replace(/\s+/g,' ').trim();
const SUBJECTS=[
 {name:'Língua Portuguesa',head:/^(?:lingua portuguesa|portugues|gramatica|interpretacao (?:de|do) textos?)\b/,signals:[/\b(?:crase|regencia|concordancia|ortografia|acentuacao|morfologia|sintaxe|pronome|adverbio|conjuncao|verbo|substantivo|adjetivo|periodo composto|figura de linguagem|coesao|coerencia)\b/,/\b(?:texto|trecho|frase|vocábulo|vocabulo|palavra|expressao)\b.*\b(?:sentido|significado|reescrita|inferencia|gramatical|autor|interpreta|funcao|classe|sujeito|predicado)\b/,/\b(?:interpretacao de texto|norma culta|norma-padrao|voz passiva|colocacao pronominal|pontuacao|tipo textual|genero textual|acento grave)\b/]},
 {name:'Matemática',head:/^(?:matematica(?: financeira)?|aritmetica|algebra|geometria|calculo)\b/,signals:[/\b(?:equacao|inequacao|porcentagem|percentual|desconto|juros|fracao|proporcao|regra de tres|probabilidade|permutacao|combinacao|progressao aritmetica|progressao geometrica|polinomio|matriz|determinante|logaritmo|funcao quadratica|raiz quadrada|triangulo|retangulo|circunferencia|perimetro|hipotenusa|volume|media aritmetica)\b/,/\b(?:calcule|determinar|determine|valor de|quantos|resultado|medida)\b.{0,85}(?:\d|\bx\b|area|volume|raio|angulo)/,/\b(?:vendeu|custava|comprou|preco|reais|lucro|recebeu|capital|taxa de juros)\b.{0,100}(?:\d|%|r\$)/,/(?:\d+\s*[%×÷]|\b\d+\s*[+−=]\s*\d+|\b\d+\s*x\s*[+=−-]|\d+\s*\/\s*\d+)/]},
 {name:'Raciocínio Lógico',head:/^(?:raciocinio logico(?: matematico)?|logica proposicional|logica)\b/,signals:[/\b(?:proposicao|proposicoes|tautologia|contradicao|contingencia|valor logico|tabela verdade|conectivo logico|equivalencia logica|negacao logica|silogismo|argumento logico|diagrama logico|sequencia logica)\b/,/\b(?:negacao|equivalente|condicional|bicondicional)\b.{0,80}\b(?:proposicao|sentenca|afirmacao|premissa)\b/,/\b(?:sequencia|padrao)\b.{0,100}\b(?:proximo termo|qual numero|numeros|figuras)\b/]},
 {name:'Direito Constitucional',head:/^(?:direito constitucional|nocoes de direito constitucional|constituicao federal|direitos e garantias fundamentais|organizacao do estado)\b/,signals:[/\b(?:constituicao federal|constitucional|constituicao de 1988|art(?:igo)?\.?\s*5[º°o]?|art(?:igo)?\.?\s*6[º°o]?|art(?:igo)?\.?\s*37|habeas data|mandado de injuncao|direitos e garantias fundamentais|poder constituinte|controle de constitucionalidade|clausulas petreas|direitos politicos|nacionalidade brasileira)\b/,/\b(?:liberdade de expressao|acao popular|mandado de seguranca|inviolabilidade domiciliar|direito de reuniao|direito de associacao|soberania dos veredictos|presuncao de inocencia|direitos fundamentais|emenda constitucional)\b/]},
 {name:'Direito Administrativo',head:/^(?:direito administrativo|nocoes de direito administrativo|administracao publica|regime juridico administrativo)\b/,signals:[/\b(?:ato administrativo|atos administrativos|poder de policia|poder hierarquico|poder disciplinar|poder regulamentar|licitacao|licitacoes|contratos administrativos|agente publico|servidor publico|improbidade administrativa|responsabilidade civil do estado|autarquia|empresa publica|sociedade de economia mista|concurso publico|servico publico|administracao direta|administracao indireta|lei 14[. ]?133)\b/,/\b(?:revogacao|anulacao|convalidacao|discricionariedade|vinculacao)\b.{0,90}\b(?:ato|administracao|administrativo)\b/]},
 {name:'Direito Penal',head:/^(?:direito penal(?! militar)|nocoes de direito penal(?! militar)|codigo penal(?! militar))\b/,signals:[/\b(?:codigo penal|tipicidade|ilicitude|culpabilidade|dolo eventual|culpa consciente|crime consumado|tentativa|concurso de pessoas|concurso de crimes|dosimetria|legitima defesa|estado de necessidade|arrependimento posterior|prescricao penal|furto|roubo|estelionato|peculato|concussao|corrupcao passiva|homicidio)\b/,/\b(?:crime|pena|delito)\b.{0,90}\b(?:tipificado|elemento subjetivo|codigo penal|tentativa|consumacao|qualificadora)\b/]},
 {name:'Direito Processual Penal',head:/^(?:direito processual penal(?! militar)|processo penal(?! militar)|nocoes de direito processual penal|codigo de processo penal(?! militar))\b/,signals:[/\b(?:codigo de processo penal|inquerito policial|acao penal|prisao preventiva|prisao temporaria|audiencia de custodia|prova pericial|cadeia de custodia|busca e apreensao|competencia criminal|procedimento penal|recurso em sentido estrito|denuncia do ministerio publico)\b/,/\b(?:investigacao|delegado|autoridade policial)\b.{0,80}\b(?:inquerito|procedimento|indiciamento|depoimento)\b/]},
 {name:'Direito Penal Militar',head:/^(?:direito penal militar|codigo penal militar|nocoes de direito penal militar)\b/,signals:[/\b(?:codigo penal militar|crime militar|crimes militares|desercao|insubordinacao|motim|revolta|justica militar)\b/]},
 {name:'Direito Processual Penal Militar',head:/^(?:direito processual penal militar|processo penal militar|codigo de processo penal militar)\b/,signals:[/\b(?:codigo de processo penal militar|inquerito policial militar|auto de prisao em flagrante delito militar|conselho de justica militar|ipm)\b/]},
 {name:'Direitos Humanos',head:/^(?:direitos humanos|nocoes de direitos humanos|direito internacional dos direitos humanos)\b/,signals:[/\b(?:declaracao universal dos direitos humanos|pacto de san jose|convencao americana sobre direitos humanos|corte interamericana|comissao interamericana|sistema interamericano|pacto internacional sobre direitos|onu|direito internacional humanitario)\b/,/\b(?:direitos humanos|tratados internacionais)\b.{0,80}\b(?:convencao|declaracao|sistema internacional|protecao internacional)\b/]},
 {name:'Informática',head:/^(?:informatica|nocoes de informatica|tecnologia da informacao|conhecimentos de informatica)\b/,signals:[/\b(?:windows|linux|word|excel|powerpoint|libreoffice|planilha eletronica|hardware|software|raid|striping|mirroring|malware|phishing|ransomware|firewall|antivirus|backup|navegador|protocolo tcp|dns|ip(?:v[46])?|sistema operacional|arquivo digital|computacao em nuvem|tecla de atalho|http|https|internet|intranet|criptografia)\b/,/\b(?:celula|formula|funcao|atalho|arquivo|pasta|rede)\b.{0,65}\b(?:excel|windows|navegador|computador|planilha|software)\b/]},
 {name:'Legislação Específica',head:/^(?:legislacao especifica|legislacao especial|legislacao institucional|legislacao militar|estatuto dos militares|legislacao de transito)\b/,signals:[/\b(?:estatuto dos policiais militares|estatuto dos militares|lei maria da penha|estatuto da crianca e do adolescente|estatuto do desarmamento|lei de drogas|lei de abuso de autoridade|codigo de transito brasileiro|lei de execucao penal|lei de tortura|lei de crimes hediondos|lei de organizacao criminosa|estatuto do idoso|lei geral de protecao de dados)\b/]},
 {name:'História',head:/^(?:historia(?: do brasil| de pernambuco| geral)?|conhecimentos historicos)\b/,signals:[/\b(?:brasil colonia|revolucao francesa|revolucao industrial|imperio brasileiro|republica velha|era vargas|ditadura militar|renascimento|iluminismo|feudalismo|reforma protestante|revolucao pernambucana|confederacao do equador|ocupacao holandesa|invasoes holandesas|revolucao do porto|independencia do brasil)\b/,/\b(?:periodo colonial|processo historico|movimento historico|revolta|coroa portuguesa)\b.{0,80}\b(?:brasil|pernambuco|portugal|seculo)\b/]},
 {name:'Geografia',head:/^(?:geografia(?: do brasil| de pernambuco| geral)?|conhecimentos geograficos)\b/,signals:[/\b(?:bioma|clima|relevo|cartografia|latitude|longitude|fuso horario|bacia hidrografica|urbanizacao|migracao|demografia|globalizacao|caatinga|mata atlantica|cerrado|industrializacao|geopolitica|coordenadas geograficas)\b/,/\b(?:territorio|regiao|populacao)\b.{0,70}\b(?:densidade demografica|vegetacao|clima|relevo|hidrografia|economia regional)\b/]},
 {name:'Atualidades',head:/^(?:atualidades|conhecimentos gerais e atualidades)\b/,signals:[/\b(?:atualidades|conflito geopolitico contemporaneo|agenda 2030|objetivos de desenvolvimento sustentavel|copa do mundo|mudancas climaticas)\b/]},
 {name:'Ética no Serviço Público',head:/^(?:etica(?: no servico publico| profissional)?|etica e cidadania)\b/,signals:[/\b(?:etica profissional|codigo de etica|conflito de interesses|conduta etica|deveres eticos|etica no servico publico)\b/]},
 {name:'Administração',head:/^(?:administracao geral|administracao de recursos humanos|gestao publica|gestao de pessoas|administracao)\b/,signals:[/\b(?:planejamento estrategico|gestao de pessoas|lideranca|organograma|departamentalizacao|teoria administrativa|gestao por competencias|gestao de projetos|processos organizacionais|controle gerencial|administracao cientifica)\b/]},
 {name:'Contabilidade',head:/^(?:contabilidade(?: geral| publica)?|nocoes de contabilidade)\b/,signals:[/\b(?:balanco patrimonial|ativo circulante|passivo circulante|patrimonio liquido|demonstracao do resultado|lancamento contabil|debito e credito|regime de competencia|depreciacao|escrituracao contabil)\b/]},
 {name:'Física',head:/^(?:fisica|ciencias fisicas)\b/,signals:[/\b(?:velocidade media|aceleracao|forca resultante|lei de newton|energia cinetica|trabalho mecanico|calor especifico|lei de ohm|corrente eletrica|campo magnetico|reflexao|refracao|comprimento de onda|frequencia|movimento uniforme)\b/]},
 {name:'Química',head:/^(?:quimica|ciencias quimicas)\b/,signals:[/\b(?:ligacao covalente|ligacao ionica|tabela periodica|estequiometria|mol|massa molar|reacao quimica|equilibrio quimico|eletroquimica|acido|base|pH|hidrocarboneto|solucao aquosa)\b/]},
 {name:'Biologia',head:/^(?:biologia|ciencias biologicas)\b/,signals:[/\b(?:fotossintese|mitose|meiose|organelas|dna|rna|genetica|hereditariedade|ecossistema|selecao natural|evolucao biologica|membrana plasmatica|celula|sistema circulatorio|sistema digestorio)\b/]}
];
// Entries [topic, subtopic, distinctive patterns]. A taxonomy is shared by
// all PDFs, so equivalent subjects receive identical filter labels.
const TOPICS={
 'Língua Portuguesa':[
 ['Interpretação de textos','Compreensão e inferência',/interpretacao|compreensao|inferencia|ideia (?:central|principal)|de acordo com o texto|segundo o texto|intencao (?:do|da) autor/],
 ['Interpretação de textos','Coesão e coerência',/coesao|coerencia|referente|retomada|progressao textual/],
 ['Interpretação de textos','Gêneros e tipos textuais',/genero textual|tipo textual|narrativo|dissertativo|argumentativo|tipologia/],
 ['Morfologia','Classes de palavras',/classe (?:gramatical|de palavras)|substantivo|adjetivo|adverbio|artigo definido|pronome|conjuncao|preposicao|interjeicao/],
 ['Morfologia','Verbos',/tempo verbal|modo verbal|conjugacao|verbo|participio|gerundio|infinitivo/],
 ['Sintaxe','Concordância verbal e nominal',/concordancia/],
 ['Sintaxe','Regência verbal e nominal',/regencia/],
 ['Sintaxe','Crase',/crase|acento grave/],
 ['Sintaxe','Pontuação',/pontuacao|virgula|ponto e virgula|dois pontos/],
 ['Sintaxe','Termos da oração e períodos',/sujeito|predicado|objeto direto|objeto indireto|oracao subordinada|oracao coordenada|periodo (?:simples|composto)|analise sintatica/],
 ['Sintaxe','Colocação pronominal',/colocacao pronominal|proclise|enclise|mesoclise/],
 ['Ortografia','Acentuação gráfica',/acentuacao|acento grafico|oxitona|paroxitona|proparoxitona/],
 ['Ortografia','Grafia e hífen',/ortografia|grafia|hifen|acordo ortografico/],
 ['Semântica','Sinônimos, antônimos e sentidos',/sinonim|antonim|polissemia|ambiguidade|sentido (?:literal|figurado|da palavra)|significado da/],
 ['Estilística','Figuras de linguagem',/figura de linguagem|metafora|metonimia|hiperbole|ironia|eufemismo|antitese|personificacao/]],
 'Matemática':[
 ['Aritmética','Porcentagem',/porcentagem|percentual|desconto|aumento percentual|\d+\s*%/],
 ['Aritmética','Razão, proporção e regra de três',/razao|proporcao|regra de tres|proporcional/],
 ['Aritmética','Frações e números racionais',/fracao|fracoes|numero racional|\d+\s*\/\s*\d+/],
 ['Aritmética','Divisibilidade, MMC e MDC',/divisibilidade|multiplos|divisores|\bmmc\b|\bmdc\b/],
 ['Álgebra','Equações e sistemas',/equacao|inequacao|sistema de equacoes|\d+\s*x\s*[+=−-]/],
 ['Álgebra','Funções',/funcao (?:afim|quadratica|exponencial|logaritmica|linear)|f\(x\)|logaritmo/],
 ['Matemática financeira','Juros e capitalização',/juros|capitalizacao|montante|taxa de juros/],
 ['Geometria','Geometria plana',/triangulo|retangulo|circunferencia|perimetro|hipotenusa|pitagoras|area de um/],
 ['Geometria','Geometria espacial',/volume|prisma|cilindro|cone|esfera|paralelepipedo/],
 ['Estatística','Média, mediana e moda',/media aritmetica|mediana|\bmoda\b|desvio padrao|variancia/],
 ['Estatística','Gráficos e tabelas',/grafico|tabela|frequencia absoluta|frequencia relativa/],
 ['Probabilidade e combinatória','Probabilidade',/probabilidade|chance de|evento aleatorio|espaco amostral/],
 ['Probabilidade e combinatória','Análise combinatória',/permutacao|arranjo|combinacao|principio fundamental da contagem|quantas maneiras|quantas formas/],
 ['Sequências','PA e PG',/progressao aritmetica|progressao geometrica|\bpa\b|\bpg\b/],
 ['Aritmética','Operações básicas',/\d+\s*[+−×÷=]\s*\d+|quanto e|resultado (?:da|de) soma/]],
 'Raciocínio Lógico':[
 ['Lógica proposicional','Negação de proposições',/negacao|negue|negar/],['Lógica proposicional','Equivalências e conectivos',/equivalencia|conectivo|condicional|bicondicional|tabela verdade|tautologia|contradicao|proposicao/],
 ['Lógica de argumentação','Inferência e validade',/argumento|premissa|silogismo|conclusao/],['Lógica de conjuntos','Diagramas e conjuntos',/conjunto|diagrama de venn|intersecao|uniao de/],['Sequências lógicas','Padrões e sequências',/sequencia|padrao|proximo termo/]],
 'Direito Administrativo':[
 ['Princípios administrativos','Princípios e regime jurídico',/legalidade|impessoalidade|moralidade|publicidade|eficiencia|supremacia do interesse publico|indisponibilidade/],
 ['Atos administrativos','Elementos, atributos e extinção',/ato administrativo|revogacao|anulacao|convalidacao|atributo/],
 ['Poderes administrativos','Poderes e abuso de poder',/poder de policia|poder hierarquico|poder disciplinar|poder regulamentar|abuso de poder/],
 ['Organização administrativa','Administração direta e indireta',/autarquia|fundacao publica|empresa publica|sociedade de economia mista|administracao direta|administracao indireta/],
 ['Licitações e contratos','Lei de licitações e contratos',/licitacao|contrato administrativo|pregao|concorrencia|14[. ]?133/],
 ['Agentes públicos','Regime e responsabilidade',/agente publico|servidor|cargo publico|provimento|responsabilidade disciplinar/],
 ['Responsabilidade estatal','Responsabilidade civil do Estado',/responsabilidade civil do estado|risco administrativo|dano causado/],
 ['Improbidade administrativa','Atos de improbidade',/improbidade/]],
 'Direito Constitucional':[
 ['Direitos e garantias fundamentais','Remédios constitucionais',/remedio constitucional|habeas (?:corpus|data)|mandado de (?:injuncao|seguranca)|acao popular/],
 ['Direitos e garantias fundamentais','Liberdades individuais e coletivas',/liberdade de|direito de reuniao|direito de associacao|manifestacao do pensamento|sigilo da fonte|liberdade religiosa/],
 ['Direitos e garantias fundamentais','Igualdade, legalidade e dignidade',/igualdade|isonomia|legalidade|tratamento degradante|tortura/],
 ['Direitos e garantias fundamentais','Propriedade e direitos patrimoniais',/propriedade|desapropriacao|heranca|sucessao|direitos autorais|penhora/],
 ['Direitos e garantias fundamentais','Garantias processuais e penais',/devido processo|ampla defesa|contraditorio|juri|presuncao de inocencia|prisao|pena|inafiancavel|imprescritivel|crime|prova ilicita|extradicao/],
 ['Direitos e garantias fundamentais','Intimidade, domicílio e sigilo',/intimidade|vida privada|inviolabilidade|domicilio|sigilo|dados pessoais|honra|imagem/],
 ['Direitos e garantias fundamentais','Acesso à justiça e informação',/acesso a justica|direito de peticao|certidao|informacao|assistencia juridica|duracao razoavel/],
 ['Direitos e garantias fundamentais','Tratados e aplicabilidade',/tratad|convencao internacional|aplicacao imediata|equivalencia a emenda/],
 ['Direitos sociais','Direitos sociais e trabalhistas',/art(?:igo)?\.?\s*[67][º°o]?\b|direitos sociais|salario minimo|trabalhador urbano|licenca maternidade/],
 ['Organização do Estado','Federação, competências e entes',/federacao|municipios|competencia da uniao|competencia legislativa|intervencao federal/],
 ['Organização dos Poderes','Legislativo, Executivo e Judiciário',/poder legislativo|poder executivo|poder judiciario|processo legislativo|congresso nacional/],
 ['Controle de constitucionalidade','Controle difuso e concentrado',/controle de constitucionalidade|acao direta de inconstitucionalidade|\badi\b|\badpf\b/],
 ['Direitos políticos e nacionalidade','Cidadania, eleições e nacionalidade',/direitos politicos|nacionalidade|sufragio|inelegibilidade|alistamento eleitoral/],
 ['Administração Pública na Constituição','Artigo 37 e princípios',/art(?:igo)?\.?\s*37\b|principios da administracao publica/]],
 'Direito Penal':[
 ['Teoria do crime','Tipicidade, ilicitude e culpabilidade',/tipicidade|ilicitude|culpabilidade|dolo|culpa|legitima defesa|estado de necessidade|tentativa|consumacao/],
 ['Crimes contra a pessoa','Homicídio e lesão corporal',/homicidio|lesao corporal|infanticidio|aborto/],
 ['Crimes contra o patrimônio','Furto, roubo e estelionato',/furto|roubo|estelionato|receptacao|extorsao/],
 ['Crimes contra a Administração Pública','Crimes funcionais',/peculato|concussao|corrupcao passiva|prevaricacao|corrupcao ativa/],
 ['Teoria da pena','Penas, concurso e prescrição',/dosimetria|pena|concurso de crimes|prescricao/]],
 'Direito Processual Penal':[
 ['Investigação criminal','Inquérito policial',/inquerito|indiciamento|investigacao/],['Ação penal','Ação pública e privada',/acao penal|denuncia|queixa/],['Provas','Provas e cadeia de custódia',/prova|pericia|cadeia de custodia|busca e apreensao/],['Prisões e cautelares','Flagrante, preventiva e temporária',/prisao|cautelar|audiencia de custodia/],['Procedimentos e recursos','Competência e recursos',/competencia|procedimento|recurso/]],
 'Direitos Humanos':[
 ['Sistema internacional','Declaração Universal e ONU',/declaracao universal|onu/],['Sistema interamericano','Convenção Americana e Corte IDH',/pacto de san jose|convencao americana|corte interamericana|comissao interamericana|sistema interamericano/],['Tratados internacionais','Pactos e convenções',/tratado|convencao|pacto internacional/]],
 'Informática':[
 ['RAID','Arranjos de discos',/\braid\b|\bstriping\b|\bmirroring\b|paridade (?:dedicada|distribuida|dupla)/],
 ['Sistemas operacionais','Windows e Linux',/windows|linux|sistema operacional|explorador de arquivos/],
 ['Editor de textos','Word e Writer',/\bword\b|writer|editor de texto/],
 ['Planilhas eletrônicas','Excel e Calc',/excel|libreoffice calc|planilha|celula|\bproc[vx]\b/],
 ['Apresentações','PowerPoint e Impress',/powerpoint|impress|slide/],
 ['Redes e internet','Protocolos e navegação',/internet|intranet|navegador|http|dns|tcp|\bip\b|rede/],
 ['Segurança da informação','Ataques e proteção',/malware|phishing|ransomware|firewall|antivirus|criptografia|senha|ataque cibernetico/],
 ['Armazenamento e nuvem','Backup e arquivos',/backup|nuvem|armazenamento|arquivo/],
 ['Fundamentos de informática','Hardware e software',/hardware|software|memoria ram|processador|periferico/]],
 'Legislação Específica':[
 ['Legislação penal especial','Lei Maria da Penha',/maria da penha/],['Legislação penal especial','Lei de Drogas',/lei de drogas/],['Legislação penal especial','Abuso de autoridade',/abuso de autoridade/],['Legislação penal especial','Estatuto do Desarmamento',/desarmamento/],['Estatutos','ECA',/crianca e do adolescente|\beca\b/],['Estatutos','Estatuto dos militares',/estatuto dos militares|estatuto dos policiais militares/],['Legislação de trânsito','Código de Trânsito Brasileiro',/codigo de transito|\bctb\b/],['Proteção de dados','LGPD',/protecao de dados|\blgpd\b/]],
 'História':[
 ['História do Brasil','Brasil Colônia',/brasil colonia|periodo colonial|coroa portuguesa|invasoes holandesas|capitanias|escravidao|engenho|mercantilismo/],
 ['História do Brasil','Brasil Império',/imperio brasileiro|independencia do brasil|primeiro reinado|segundo reinado|regencia/],
 ['História do Brasil','República',/republica velha|era vargas|ditadura militar|republica brasileira/],
 ['História de Pernambuco','Movimentos e revoluções',/revolucao pernambucana|confederacao do equador|revolucao praieira|ocupacao holandesa|guerra dos mascates/],
 ['História Geral','Idade Moderna',/renascimento|reforma protestante|iluminismo|absolutismo/],
 ['História Geral','Revoluções e Idade Contemporânea',/revolucao francesa|revolucao industrial|guerra mundial/]],
 'Geografia':[
 ['Geografia Física','Clima, relevo e vegetação',/bioma|clima|relevo|vegetacao|caatinga|cerrado|mata atlantica/],
 ['Geografia Física','Hidrografia',/hidrografia|bacia hidrografica|rio/],
 ['Cartografia','Coordenadas e escalas',/cartografia|latitude|longitude|fuso horario|escala cartografica/],
 ['Geografia Humana','População e urbanização',/urbanizacao|migracao|demografia|densidade demografica|populacao/],
 ['Geografia Econômica','Industrialização e globalização',/industrializacao|globalizacao|economia regional/]],
 'Física':[['Mecânica','Cinemática e dinâmica',/velocidade|aceleracao|newton|forca|movimento/],['Mecânica','Energia e trabalho',/energia cinetica|energia potencial|trabalho mecanico/],['Ondulatória e óptica','Ondas e óptica',/reflexao|refracao|comprimento de onda|frequencia/],['Eletricidade','Circuitos elétricos',/corrente eletrica|lei de ohm|resistencia eletrica|tensao eletrica/],['Termologia','Calor e temperatura',/calor|temperatura/]],
 'Química':[['Química geral','Estrutura atômica e ligações',/tabela periodica|ligacao|atomo/],['Química geral','Estequiometria',/estequiometria|massa molar|\bmol\b/],['Físico-química','Equilíbrio e soluções',/equilibrio|solucao|ph|acido|base/],['Química orgânica','Funções orgânicas',/hidrocarboneto|alcool|cetona|aldeido/]],
 'Biologia':[['Citologia','Células e divisão celular',/celula|organelas|mitose|meiose|membrana/],['Genética','DNA e hereditariedade',/dna|rna|genetica|hereditariedade/],['Ecologia','Ecossistemas e relações',/ecossistema|cadeia alimentar|ecologia/],['Evolução','Seleção natural',/selecao natural|evolucao/],['Fisiologia','Sistemas do corpo',/sistema circulatorio|sistema digestorio|respiratorio/],['Botânica','Fotossíntese',/fotossintese/]]
};
// Artigo 5º: agrupamentos didáticos por referência identificada no gabarito.
const ARTICLE5_GROUPS=[
 ['Remédios constitucionais','LXVIII LXIX LXX LXXI LXXII LXXIII'],
 ['Liberdades individuais e coletivas','IV VI VII VIII IX XIII XIV XV XVI XVII XVIII XIX XX XXI'],
 ['Igualdade, legalidade e dignidade','I II III XLI XLII XLIII XLIV'],
 ['Propriedade e direitos patrimoniais','XXII XXIII XXIV XXV XXVI XXVII XXVIII XXIX XXX XXXI'],
 ['Intimidade, domicílio e sigilo','V X XI XII LXXIX'],
 ['Acesso à justiça e informação','XXXII XXXIII XXXIV XXXV LXXIV LXXVI LXXVII LXXVIII'],
 ['Garantias processuais e penais','XXXVI XXXVII XXXVIII XXXIX XL XLV XLVI XLVII XLVIII XLIX L LI LII LIII LIV LV LVI LVII LVIII LIX LX LXI LXII LXIII LXIV LXV LXVI LXVII LXXV']
];
const ARTICLE5_SUB=new Map(ARTICLE5_GROUPS.flatMap(([name,refs])=>refs.split(' ').map(r=>[r,name])));
function isArticle5(text){return /\b(?:art(?:igo)?\s*\.?\s*5(?:[º°o])?|direitos e deveres individuais e coletivos)\b/.test(cleanClass(text)+' ')||/\bart(?:igo)?\.?\s*5[º°]/.test(cleanClass(text))}
function subjectCanonical(s){let t=cleanClass(s);return SUBJECTS.slice().sort((a,b)=>b.name.length-a.name.length).find(x=>x.head.test(t))?.name||''}
function detectSection(s){
 let t=cleanClass(s).replace(/^\s*\d{1,2}\s*[.):-]\s*/,'');
 if(t.length>125||/[?!]/.test(t)||/^\d{3,}/.test(t))return null;
 const syllabus=typeof pmpeHeading==='function'?pmpeHeading(t):null;if(syllabus)return {...syllabus,label:s};
 if(/^(?:matematica\s*(?:e|\/)\s*raciocinio logico|raciocinio logico\s*(?:e|\/)\s*matematica)\b/.test(t))return {allowed:['Matemática','Raciocínio Lógico'],label:s};
 if(/^direitos humanos e legislacao (?:extravagante|especial|especifica)$/.test(t))return {allowed:['Direitos Humanos','Legislação Específica'],label:s};
 let subject=subjectCanonical(t);
 if(!subject&&/^(?:art(?:igo)?\.?\s*5[º°o]?|direitos e deveres individuais e coletivos)\s*(?:[-:]\s*(?:direitos (?:e garantias fundamentais|e deveres individuais e coletivos)|questoes|exercicios))?\s*$/.test(t))subject='Direito Constitucional';
 if(!subject)return null;
 // A heading has a short name and an optional divider/range or known qualifier;
 // full prose beginning with a discipline is not considered a section.
 let suffix=t.replace(SUBJECTS.find(x=>x.name===subject).head,'').trim();
 if(suffix&& !/^(?:[/():-]|bloco\b|questoes?\b|itens?\b|art(?:igo)?\.?\s*\d|\d{1,3}\s*(?:a|[-–])\s*\d|do brasil\b|de pernambuco\b|geral\b|basica\b|aplicada\b|e\s+interpretacao\b)/.test(suffix) && !(subject==='Direito Constitucional'&&isArticle5(t)&&suffix.length<85))return null;
 let section={subject,label:s};
 if(subject==='Direito Constitucional'&&isArticle5(t)){section.topic='Direitos e garantias fundamentais';section.article5=true;}
 if(subject==='História'&&/pernambuco/.test(t))section.topic='História de Pernambuco';
 return section;
}
function annotateSections(lines){
 let context=null;
 return lines.map((l,i)=>{
   let section=detectSection(l.text);
   // Do not remove content only because it resembles a discipline name.
   // A section title should be near the top or precede the next question.
   let next=lines.slice(i+1,i+5).filter(x=>x.page===l.page),beforeOptions=next.find(x=>recognizeStart(x.text)||bareNum.test(x.text)||altStart.test(x.text));
   let top=Number.isFinite(l.y)&&Number.isFinite(l.height)&&l.y>=l.height*.89;
   let headingSlot=top||!!(beforeOptions&&(recognizeStart(beforeOptions.text)||bareNum.test(beforeOptions.text)))||i===0;
   if(section&&headingSlot){context=section;return {...l,sectionHeading:true,sectionContext:context}}
   if(/^(?:conhecimentos especificos|conhecimentos gerais|conhecimentos basicos|conhecimentos complementares)\s*(?:[-:/].*)?$/i.test(cleanClass(l.text)))context=null;
   return {...l,sectionContext:context}
 })
}
// Explicit, narrow study-book titles. A real cover/section title outranks
// individual distractors, even in numerical computing questions.
const COMPUTING_WORKBOOK_TOPICS=[
 ['Internet e intranet',/^internet(?: e)? intranet$/],
 ['Navegação, serviços e nuvem',/^navegacao(?:,? servicos)?(?: e)? nuvem$/],
 ['Segurança da informação',/^seguranca da informacao$/],
 ['Armazenamento e backup',/^armazenamento(?: e)? backup$/],
 ['Arquivos, hardware e periféricos',/^arquivos(?:,)? hardware(?: e)? perifericos$/],
 ['Windows 11 e Prompt de Comando',/^windows 11(?: e)? prompt de comando$/],
 ['Office 2019 e LibreOffice 7',/^office(?: 2019)?(?: e)? libreoffice(?: 7)?$/],
 ['RAID',/^raid$/]
];
function computingWorkbookTopic(text){
 const label=cleanClass(text).replace(/^\d{1,2}\s*[.):]?\s*/,'').replace(/\s+\d+\s+questoes?$/,'');
 return COMPUTING_WORKBOOK_TOPICS.find(([,re])=>re.test(label))?.[0]||'';
}
// Titles are exact and independently matched; the cover is preferred to
// filenames, distractors or a law mentioned only in a single question.
const LEGAL_WORKBOOK_TOPICS=[
 ['Lei de Drogas',/^(?:lei de drogas|lei (?:n[ºo.]? )?11\.?343(?:\/2006)?)$/],
 ['Estatuto do Desarmamento',/^(?:estatuto do desarmamento|lei (?:n[ºo.]? )?10\.?826(?:\/2003)?)$/],
 ['Lei Maria da Penha',/^(?:lei (?:da )?maria da penha|lei (?:n[ºo.]? )?11\.?340(?:\/2006)?)$/],
 ['Lei de Tortura',/^(?:lei (?:de|da) tortura|lei (?:n[ºo.]? )?9\.?455(?:\/1997)?)$/],
 ['Estatuto da Criança e do Adolescente',/^(?:estatuto da crianca e do adolescente(?: \(eca\))?|eca|lei (?:n[ºo.]? )?8\.?069(?:\/1990)?)$/],
 ['Crimes hediondos',/^(?:(?:lei de )?crimes hediondos|lei (?:n[ºo.]? )?8\.?072(?:\/1990)?)$/],
 ['Abuso de autoridade',/^(?:(?:lei de )?abuso de autoridade|lei (?:n[ºo.]? )?13\.?869(?:\/2019)?)$/]
];
function legalWorkbookTopic(text){
 const label=cleanClass(text).replace(/^\d{1,2}\s*[.):]?\s+/,'').replace(/\s+\d+\s+questoes?(?:\s+comentadas?)?$/,'').trim();
 return LEGAL_WORKBOOK_TOPICS.find(([,re])=>re.test(label))?.[0]||'';
}
function workbookSubjectHint(lines,filename=''){
 const title=text=>{const dh=rightsWorkbookTitle(text);if(dh)return dh;const c=computingWorkbookTopic(text);if(c)return {subject:'Informática',topic:c};const l=legalWorkbookTopic(text);return l?{subject:'Legislação Específica',topic:l}:null};
 const cover=lines.filter(l=>l.page===1&&l.text.length<=100);
 const matches=cover.map(l=>({l,match:title(l.text)})).filter(x=>x.match);
 const distinct=new Set(matches.map(x=>x.match.subject+'|'+x.match.topic));
 if(distinct.size>1)return null; // A multi-topic index is not a single-subject cover.
 const explicit=matches[0],fromFile=title(String(filename).split(/[\\/]/).at(-1).replace(/\.pdf$/i,''));
 const hint=explicit?.match||fromFile;
 if(!hint)return null;
 return {...hint,label:explicit?.l.text||filename,fromFile:!explicit,workbookTitle:true};
}
function fileSection(filename){
 const computing=workbookSubjectHint([],filename);if(computing)return computing;
 let t=cleanClass(String(filename||'').replace(/\.pdf$/i,'').replace(/[.-]/g,' '));
 const syllabus=typeof pmpeHeading==='function'?pmpeHeading(t):null;if(syllabus)return {...syllabus,label:filename,fromFile:true};
 if(isArticle5(t)&&(/\bcf\b|constituic|constitucional|direitos/.test(t)||/^artigo 5\b/.test(t)))return {subject:'Direito Constitucional',topic:'Direitos e garantias fundamentais',article5:true,label:filename,fromFile:true};
 // Recognize a discipline anywhere in a filename only when there is a label
 // or a standalone discipline name (not arbitrary text inside a question).
 let candidates=SUBJECTS.filter(x=>new RegExp(x.head.source.replace(/^\^/,'(?:^|\\b)'),x.head.flags).test(t));if(candidates.length===1)return {subject:candidates[0].name,label:filename,fromFile:true};
 return null;
}
const BOARD_NAMES=[['Instituto AOCP',/\b(?:instituto\s+)?aocp\b/i],['Cebraspe',/\b(?:cebraspe|cespe)\b/i],['FGV',/\b(?:fgv|fundacao getulio vargas)\b/i],['FCC',/\b(?:fcc|fundacao carlos chagas)\b/i],['Vunesp',/\bvunesp\b/i],['IBFC',/\bibfc\b/i],['Instituto Consulplan',/\bconsulplan\b/i],['IDECAN',/\bidecan\b/i],['Quadrix',/\bquadrix\b/i],['IADES',/\biades\b/i],['Fundatec',/\bfundatec\b/i]];
function boardFrom(text){let t=cleanClass(text);let b=BOARD_NAMES.filter(([,re])=>re.test(t));return b.length===1?b[0][0]:''}
function inferDocumentInfo(lines,filename=''){
 const out={};let t=cleanClass(filename.replace(/\.pdf$/i,'').replace(/[.-]/g,' '));
 let p1=lines.filter(l=>l.page===1).slice(0,18).map(l=>l.text.trim());
 for(let s of p1){
   if(s.length>175||/^(?:questao|\d{3})\b/i.test(cleanClass(s)))continue;
   let m=s.match(/^\s*(Banca(?:\s+organizadora)?|Ano(?:\s+da\s+prova)?|[ÓO]rg[ãa]o|Cargo(?:\s+pretendido)?)\s*[:–-]\s*(.+?)\s*$/i);
   if(m){let label=cleanClass(m[1]),v=m[2].trim();
     if(label.startsWith('banca'))out.board=boardFrom(v)||v;
     if(label.startsWith('ano')&&/^(?:19|20)\d{2}$/.test(v))out.year=v;
     if(label==='orgao')out.institution=v;
     if(label.startsWith('cargo'))out.position=v;
   }
   if(!out.board&&s.length<48&&boardFrom(s)&&/^(?:instituto\s+)?(?:aocp|cebraspe|cespe|fgv|fcc|vunesp|ibfc|consulplan|idecan|quadrix|iades|fundatec)\s*$/i.test(cleanClass(s)))out.board=boardFrom(s);
 }
 if(!out.board&&boardFrom(t))out.board=boardFrom(t);
 const yearMatches=[...new Set((t.match(/\b(?:19|20)\d{2}\b/g)||[]))];
 if(!out.year&&yearMatches.length===1&&/\b(?:prova|concurso|edital|simulado|pmpe|pm pe)\b/.test(t)&&!isArticle5(t))out.year=yearMatches[0];
 if(!out.institution&&/\bpm\s*pe\b/.test(t))out.institution='PM PE';
 if(!out.position&&/\b(?:cargo\s+)?soldado\b/.test(t)&&/\b(?:prova|concurso|pm\s*pe)\b/.test(t))out.position='Soldado';
 return out;
}
function rankSubjects(q,allowed){
 const stem=cleanClass(q.statement),explain=cleanClass(q.explanation),other=cleanClass(q.answer&&q.answer!=='X'?(q.alternatives||[]).find(a=>a.label===q.answer)?.content:'');
 return SUBJECTS.filter(x=>!allowed||allowed.includes(x.name)).map(x=>{
   let strong=x.signals.filter(re=>re.test(stem)).length,secondary=x.signals.filter(re=>re.test(other)).length,comments=x.signals.filter(re=>re.test(explain)).length;
   return {name:x.name,score:strong*5+secondary*2+comments*4,strong};
 }).sort((a,b)=>b.score-a.score||b.strong-a.strong);
}
function topicGuess(subject,q,context){
 let stem=cleanClass(q.statement),alt=cleanClass(q.answer&&q.answer!=='X'?(q.alternatives||[]).find(a=>a.label===q.answer)?.content:''),exp=cleanClass(q.explanation);
 const article5=subject==='Direito Constitucional'&&(context?.article5||isArticle5(stem)||isArticle5(q.topic));
 if(article5){
   let ref=String(q.explanation||'').match(/fundamento indicado no gabarito do PDF:\s*(.*)/i)?.[1]||'';
   let refUpper=ref.toUpperCase().split(/\s*•\s*/)[0];let groups=new Map();
   for(let m of refUpper.matchAll(/\b[IVXLCDM]{1,7}\b/g)){let g=ARTICLE5_SUB.get(m[0]);if(g)groups.set(g,(groups.get(g)||0)+1)}
   let best=[...groups].sort((a,b)=>b[1]-a[1]);
   if(best.length)return {topic:'Direitos e garantias fundamentais',subtopic:best[0][0],source:'Fundamento do gabarito'};
   if(/§|caput/i.test(ref))return {topic:'Direitos e garantias fundamentais',subtopic:'Tratados e aplicabilidade',source:'Fundamento do gabarito'};
 }
 let rows=(TOPICS[subject]||[]).map(([topic,subtopic,re])=>({topic,subtopic,score:(re.test(stem)?6:0)+(re.test(exp)?3:0)+(re.test(alt)?2:0)})).filter(r=>r.score>=5).sort((a,b)=>b.score-a.score);
 // Respect a clear PDF topic. A term in a distractor shouldn't drag the
 // classification into an unrelated branch.
 if(context?.topic)rows=rows.filter(x=>x.topic===context.topic);
 if(article5)rows=rows.filter(x=>x.topic==='Direitos e garantias fundamentais');
 if(rows.length)return {...rows[0],source:'Conteúdo da questão'};
 if(context?.topic)return {topic:context.topic,subtopic:'',source:'Cabeçalho do PDF'};
 if(article5)return {topic:'Direitos e garantias fundamentais',subtopic:'',source:'Referência ao artigo 5º'};
 return {};
}
function classifyQuestion(q,section=null,docInfo={},fileHint=null){
 const out={};const sources={};let confidence='review';
 // Preserve user-entered tags and per-question source metadata.
 for(let k of ['board','year','institution','position'])if(!String(q[k]||'').trim()&&docInfo[k])out[k]=docInfo[k];
 let existing=String(q.subject||'').trim(),subject=subjectCanonical(existing)||existing;
 let ctx=section||fileHint;
 const enhanced=typeof analysisCandidate==='function'?analysisCandidate({...q,sourceSection:section||q.sourceSection}):null;
 if(existing&&ctx?.subject&&subject!==ctx.subject)ctx=null;
 if(!subject){
   if(section?.subject){subject=section.subject;sources.subject='Cabeçalho do PDF';confidence='heading';}
   else if(enhanced?.confidence==='alta'&&!fileHint?.workbookTitle&&(!section?.allowed||section.allowed.includes(enhanced.subject))&&!(fileHint?.article5)){subject=enhanced.subject;sources.subject=enhanced.reason;confidence='review';}
   else if(fileHint?.subject&&!section?.allowed){subject=fileHint.subject;sources.subject='Nome do PDF';confidence='review';}
   else {let ranked=rankSubjects(q,section?.allowed),a=ranked[0],b=ranked[1];
    if(a&&(a.score>=5&&a.strong>=1||a.score>=6)&&a.score-(b?.score||0)>=2){subject=a.name;sources.subject='Conteúdo da questão';confidence='review';}
   }
   if(subject&&!(Array.isArray(q.classificationLocks)?q.classificationLocks:[]).includes('subject'))out.subject=subject;
 }
 if(subject){
   if(ctx?.subject&&ctx.subject!==subject)ctx=null;
   let guess=topicGuess(subject,q,ctx);
   if(enhanced?.subject===subject&&enhanced.confidence==='alta'&&!ctx?.article5&&!isArticle5(q.statement)&&(!ctx?.topic||ctx.topic===enhanced.topic||subject==='História'&&cleanClass(ctx.topic)==='historia de pernambuco')&&enhanced.topic){guess={topic:enhanced.topic,subtopic:enhanced.confidentSub?enhanced.subtopic:guess.topic===enhanced.topic?guess.subtopic:'',source:enhanced.reason};}
   if(ctx?.rights&&subject===ctx.subject)guess=rightsWorkbookTags(q,ctx);
   if(!(Array.isArray(q.classificationLocks)?q.classificationLocks:[]).includes('topic')&&!String(q.topic||'').trim()&&guess.topic){out.topic=guess.topic;sources.topic=guess.source;}
   let effectiveTopic=String(q.topic||out.topic||'').trim();
   let compatible=!effectiveTopic||cleanClass(effectiveTopic)===cleanClass(guess.topic)||subject==='Direito Constitucional'&&(isArticle5(effectiveTopic)||/direitos (?:e garantias )?fundamentais/.test(cleanClass(effectiveTopic)))&&guess.topic==='Direitos e garantias fundamentais';
   if(!(Array.isArray(q.classificationLocks)?q.classificationLocks:[]).includes('subtopic')&&!String(q.subtopic||'').trim()&&guess.subtopic&&compatible){out.subtopic=guess.subtopic;sources.subtopic=guess.source;}
 }
 if(Object.keys(sources).length)out.classification={sources,confidence,needsReview:confidence!=='heading'||sources.topic==='Conteúdo da questão'||!out.subtopic&&!q.subtopic};
 return out;
}
function assignClassification(q,section,docInfo,fileHint){Object.assign(q,classifyQuestion(q,section,docInfo,fileHint));return q}
function classificationCounts(qs){
 let map=new Map();for(let q of qs){let name=q.subject||'Sem disciplina';let o=map.get(name)||{name,count:0,topics:new Set(),subs:new Set()};o.count++;if(q.topic)o.topics.add(q.topic);if(q.subtopic)o.subs.add(q.subtopic);map.set(name,o)}
 return [...map.values()].sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name,'pt-BR'))
}
// Existing imported questions: prepare a preview, then fill only blank fields.
// Re-read the saved local PDF when available for its section headings and
// original metadata; never change question text, alternatives or answers.
let pendingClassification=null,classificationRun=0;
function missingClass(q){return CLASS_FIELDS.some(k=>!String(q[k]||'').trim())}
function mergeClassificationSuggestion(q,patch){
 let changed=false;
 for(let k of CLASS_FIELDS){if(!(Array.isArray(q.classificationLocks)?q.classificationLocks:[]).includes(k)&&!String(q[k]||'').trim()&&String(patch[k]||'').trim()){q[k]=patch[k];changed=true}}
 if(changed&&patch.classification)q.classification={...(q.classification||{}),...patch.classification,sources:{...(q.classification?.sources||{}),...(patch.classification.sources||{})}};
 return changed;
}
function findSourceQuestion(q,parsed){
 let possible=(parsed?.questions||[]).filter(x=>x.number===q.number&&x.page===q.page);
 if(possible.length===1)return possible[0];
 let exact=possible.filter(x=>cleanClass(x.statement)===cleanClass(q.statement));return exact.length===1?exact[0]:null;
}
async function prepareExistingClassification(){
 let run=++classificationRun;pendingClassification=null;
 let targets=S.questions.filter(missingClass).map(q=>structuredClone(q));
 if(!targets.length)return toast('Todos os campos de classificação deste banco já estão preenchidos.');
 modal('Classificar questões existentes','<div class="stack" id="classify-progress"><div class="row"><div class="spinner"></div><strong>Lendo questões e PDFs locais…</strong></div><p class="muted">A análise apenas sugere valores para campos vazios. O texto e o histórico serão preservados.</p><div class="progress"><span id="classify-bar" style="width:0%"></span></div><small id="classify-status">Preparando '+targets.length+' questões.</small></div>');
 let docs=new Map(),proposals=[],done=0;
 for(let q of targets){
   if(run!==classificationRun||!$('#classify-progress'))return;
   let documentInfo={},hint=null,section=q.sourceSection||null,source=null;
   if(q.documentId){
     let d=docBy(q.documentId);
     if(!docs.has(q.documentId)){
       let result=null,pdf=null;
       try{let blob=await getPdf(q.documentId);if(blob){pdf=await loadPDF(blob);let extract=await extractPDF(pdf);result=parseQuestions(extract.lines,{},d?.name||'')}}
       catch(e){console.warn('Classificação: PDF não disponível para análise.',e)}
       finally{if(pdf)await pdf.destroy().catch(()=>{})}
       docs.set(q.documentId,result);
     }
     let parsed=docs.get(q.documentId);source=findSourceQuestion(q,parsed);
     section=source?.sourceSection||section;
     documentInfo={...(d?.metadata||{}),...(parsed?.docInfo||{})};
     hint=parsed?.fileHint||d?.metadata?.fileHint||fileSection(d?.name||'');
     if(source)for(let k of ['board','year','institution','position'])if(source[k])documentInfo[k]=source[k];
   }
   let patch=classifyQuestion({...q,explanation:q.explanation||source?.explanation||''},section,documentInfo,hint);
   // Only report suggestions that can actually be applied.
   if(CLASS_FIELDS.some(k=>patch[k]&&!String(q[k]||'').trim()))proposals.push({id:q.id,patch});
   done++;if(done%5===0||done===targets.length){let bar=$('#classify-bar'),st=$('#classify-status');if(bar)bar.style.width=pct(done,targets.length)+'%';if(st)st.textContent=done+' de '+targets.length+' questões analisadas';await new Promise(r=>setTimeout(r,0))}
 }
 if(run!==classificationRun||!$('#classify-progress'))return;
 pendingClassification=proposals;
 let mapped=proposals.map(x=>({...qBy(x.id),...x.patch}));
 modal('Sugestões de classificação','<div class="stack"><p><strong>'+proposals.length+'</strong> de '+targets.length+' questões com novos dados sugeridos.</p><p class="muted">Apenas campos vazios serão preenchidos. Revise as sugestões; a classificação por conteúdo não é infalível.</p>'+classificationSummary(mapped,true)+(proposals.length?'<div class="row wrap-row">'+btn('Aplicar sugestões','apply-classification','check','primary')+btn('Cancelar','close-modal','','ghost')+'</div>':btn('Fechar','close-modal','','primary'))+'</div>',true);
}
async function applyExistingClassification(){
 let proposals=pendingClassification;if(!proposals?.length)return;
 pendingClassification=null;let before=[],count=0;
 for(let x of proposals){let q=qBy(x.id);if(q){let old={...q};if(mergeClassificationSuggestion(q,x.patch)){before.push({id:q.id,old});count++}}}
 let ok=await save();
 if(!ok){for(let x of before){let i=S.questions.findIndex(q=>q.id===x.id);if(i>=0)S.questions[i]=x.old}closeModal();render();return toast('Não foi possível preservar a classificação no banco local.')}
 closeModal();render();toast(count+' questões receberam novos dados. Os campos existentes foram mantidos.');
}

// Single-topic human rights workbooks. Keep the printed heading separate
// from alternatives, and never infer a theme from distractors.
function rightsWorkbookTitle(value){
 const s=cleanClass(value).replace(/\.pdf$/,'').replace(/[-.]+/g,' ').replace(/\s+/g,' ').replace(/^caderno (?:de questoes )?/,'').trim();
 const pact=/^(?:pacto (?:de )?sa[no] jose(?: da costa rica)?|convencao americana (?:de|sobre) direitos humanos|cadh)$/.test(s);
 if(!pact&&!/^(?:(?:dh|direitos humanos) (?:introducao|teoria geral)|introducao (?:aos? )?direitos humanos)$/.test(s))return null;
 return {subject:'Direitos Humanos',topic:pact?'Convenção Americana de Direitos Humanos':'Teoria geral dos direitos humanos',rights:pact?'pact':'intro'};
}
function rightsWorkbookTags(q,ctx){
 const stem=cleanClass(q.statement),correct=cleanClass(q.alternatives?.find(a=>a.label===q.answer)?.content);
 const exp=cleanClass(String(q.explanation||'').split(/\n\s*[A-E][.)]/i)[0]).slice(0,400);
 const pact='Convenção Americana de Direitos Humanos',general='Teoria geral dos direitos humanos';
 const rules=[
  [pact,'Corte e Comissão Interamericanas',/corte interamericana|comissao interamericana|competencia consultiva|competencia contenciosa/],
  [pact,'Garantias judiciais e proteção judicial',/garantias judiciais|protecao judicial|devido processo|presuncao de inocencia/],
  [pact,'Suspensão de garantias',/suspensao de garantias|estado de emergencia/],
  [pact,'Liberdade pessoal',/liberdade pessoal|prisao por divida|detencao arbitraria/],
  [pact,'Direito à vida e integridade pessoal',/pena de morte|direito a vida|integridade pessoal/],
  [pact,'Liberdade de pensamento e expressão',/liberdade de (?:pensamento|expressao)|censura previa/],
  [pact,'Sistema interamericano',/convencao americana|pacto de sa[no] jose|sistema interamericano|\bcadh\b/],
  ['Evolução e gerações de direitos humanos','Dimensões e evolução histórica',/gerac(?:ao|oes)|dimens(?:ao|oes)|evolucao historica/],
  ['Tratados de direitos humanos no Brasil','Hierarquia e incorporação',/status supralegal|hierarquia dos tratados|controle de convencionalidade|incorporacao dos tratados/],
  ['Declaração Universal dos Direitos Humanos','Declaração Universal',/declaracao universal|\bdudh\b/],
  [general,'Uso da força e proteção da pessoa',/13\.?060|uso da forca|emprego da forca/],
  [general,'Dignidade da pessoa humana',/dignidade|imperativo categorico|\bkant\b/],
  [general,'Características dos direitos humanos',/historicidade|universalidade|inalienabilidade|imprescritibilidade|indivisibilidade|irrenunciabilidade|interdependencia|relatividade|caracteristicas/],
  [general,'Fundamentos dos direitos humanos',/fundamento|jusnatural|positivis|direito natural/]
 ];
 const candidates=rules.filter(([topic])=>ctx.rights!=='pact'||topic===pact);
 const hit=[stem,correct,exp].map(text=>candidates.find(r=>r[2].test(text))).find(Boolean);
 return {topic:hit?.[0]||ctx.topic,subtopic:hit?.[1]||(ctx.rights==='pact'?'Sistema interamericano':'Introdução aos direitos humanos'),source:hit?'Cabeçalho e conteúdo da questão':'Título do caderno'};
}
