/* PMPE Soldado — Edital 001/2026, Anexo de conteúdos. Tópicos resumidos.
 * Maria da Penha consta duas vezes; uma única meta evita contagem duplicada.
 * As questões de treino são autorais, não provas oficiais. */
const PMPE_EDITAL='https://www.agrobase.com.br/concursos/wp-content/uploads/sites/4/2026/12/PMPE-Edital.pdf';
const PMPE_GROUPS=[
 ['Língua Portuguesa','Língua Portuguesa',[
 ['pt01','Interpretação de textos',/interpretacao|compreensao|inferencia|ideia central/],
 ['pt02','Tipos e gêneros textuais',/generos? (?:e tipos? )?textua|tipologia|tipo textual/],
 ['pt03','Figuras de linguagem',/figuras? de linguagem|metafora|metonimia|hiperbole|eufemismo/],
 ['pt04','Relações semânticas entre orações',/relacoes semanticas|concessao|causalidade|oposicao|conclusao|alternancia|conectivos textuais/],
 ['pt05','Ortografia oficial',/ortografia|grafia e hifen|acordo ortografico/],
 ['pt06','Acentuação gráfica',/acentuacao|oxitona|paroxitona|proparoxitona/],
 ['pt07','Classes de palavras',/classes? (?:de palavras|gramatica)|morfologia|verbos?$/],
 ['pt08','Crase',/crase|acento grave/],
 ['pt09','Sintaxe da oração e do período',/termos da oracao|periodos?|sintaxe da oracao|analise sintatica/],
 ['pt10','Funções de que e se',/funcoes? (?:de|do) (?:que|se)|particula se/],
 ['pt11','Coesão textual',/coesao|retomada|referente/],
 ['pt12','Pontuação',/pontuacao|virgula/],
 ['pt13','Concordância',/concordancia/],
 ['pt14','Regência',/regencia/],
 ['pt15','Colocação pronominal',/colocacao pronominal|proclise|enclise|mesoclise/],
 ['pt16','Formação de palavras',/formacao de palavras|derivacao|composicao de palavras/],
 ['pt17','Significação das palavras',/significacao|sinonim|antonim|polissemia|sentidos?|semantica/],
 ['pt18','Variação linguística',/variacao linguistica|registro linguistico|sociolinguistica/]
 ]],
 ['História de Pernambuco','História',[
 ['hi01','Colonização e capitanias',/colonizacao|capitanias|duarte coelho/],
 ['hi02','Economia açucareira',/acucareir|engenhos?|economia do acucar/],
 ['hi03','Formação de Olinda e Recife',/formacao de olinda|formacao urbana|olinda e recife/],
 ['hi04','Domínio neerlandês e Nassau',/holandes|neerland|nassau/],
 ['hi05','Resistência e emancipação',/resistencia|emancipa|quilomb|insurreicao|mascates|revolucao pernambucana|confederacao do equador|cabanos|praieira/],
 ['hi06','Pernambuco republicano',/republican|republica/],
 ['hi07','Cultura popular pernambucana',/cultura popular|frevo|maracatu|festas populares|culinaria/],
 ['hi08','Aspectos afro-brasileiros',/afro.brasileir|afro.pernambucan/]
 ]],
 ['Raciocínio Lógico','Raciocínio Lógico',[
 ['rl01','Estruturas lógicas',/estruturas logicas|logica proposicional|negacao|conectivo|quantificador|falacia|tabela verdade/],
 ['rl02','Argumentação e inferência',/argumentacao|inferencia|deducao|silogismo|validade|implicacao logica|equivalencia logica/],
 ['rl03','Diagramas lógicos',/diagramas?|logica de conjuntos|intersecao|uniao de conjuntos/],
 ['rl04','Contagem e probabilidade',/contagem|combinatoria|probabilidade|permutacao|arranjo|combinacao/]
 ]],
 ['Informática','Informática',[
 ['in01','Internet e intranet',/^internet e intranet$|conceitos? de internet|intranet/],
 ['in02','Navegação, serviços e nuvem',/navegacao|navegadores?|servicos de internet|computacao em nuvem|redes e internet/],
 ['in03','Segurança da informação',/seguranca da informacao|malware|ataques e protecao|phishing|criptografia|autenticacao/],
 ['in04','Armazenamento e backup',/backup|armazenamento|restauracao de dados|\braid\b/],
 ['in05','Arquivos, hardware e periféricos',/hardware|perifericos?|fundamentos de informatica|gerenciamento de arquivos|organizacao de arquivos/],
 ['in06','Windows 11',/windows|sistemas operacionais/],
 ['in07','Office 2019 e LibreOffice 7',/office|word|writer|editor de textos|excel|calc|planilhas|powerpoint|impress|apresentacoes/]
 ]],
 ['Direito Constitucional','Direito Constitucional',[
 ['dc01','Princípios fundamentais',/principios fundamentais|fundamentos da republica|objetivos fundamentais/],
 ['dc02','Direitos e garantias fundamentais',/direitos (?:e garantias )?fundamentais|artigo 5|direitos sociais|direitos politicos|nacionalidade|remedios constitucionais/],
 ['dc03','Organização do Estado e administração pública',/organizacao do estado|administracao publica|federacao|competencias e entes|artigo 37|servidores publicos/],
 ['dc04','Organização dos Poderes',/organizacao dos poderes|legislativo|executivo|judiciario|funcoes essenciais/],
 ['dc05','Defesa do Estado e instituições democráticas',/defesa do estado|instituicoes democraticas|estado de defesa|estado de sitio|seguranca publica/],
 ['dc06','Jurisprudência constitucional',/jurisprudencia constitucional|sumulas constitucionais/]
 ]],
 ['Direitos Humanos e Legislação Extravagante','Direitos Humanos',[
 ['dh01','Teoria geral dos direitos humanos',/teoria geral|fundamentos dos direitos humanos|caracteristicas dos direitos humanos/],
 ['dh02','Evolução e gerações de direitos humanos',/geracoes|dimensoes|evolucao historica/],
 ['dh03','Tratados de direitos humanos no Brasil',/tratados internacionais|hierarquia dos tratados|incorporacao dos tratados/],
 ['dh04','Declaração Universal dos Direitos Humanos',/declaracao universal|\bdudh\b/],
 ['dh05','Convenção Americana de Direitos Humanos',/convencao americana|pacto de san jose|sistema interamericano|corte idh/],
 ['dh06','Estatuto da Criança e do Adolescente',/estatuto da crianca|\beca\b|8[. ]?069/,'Legislação Específica'],
 ['dh07','Abuso de autoridade',/abuso de autoridade|13[. ]?869/,'Legislação Específica'],
 ['dh08','Lei de Tortura',/lei de tortura|9[. ]?455/,'Legislação Específica'],
 ['dh09','Lei Maria da Penha',/maria da penha|11[. ]?340/,'Legislação Específica'],
 ['dh10','Crimes de preconceito racial',/preconceito racial|racismo|7[. ]?716/,'Legislação Específica'],
 ['dh11','Crimes ambientais',/crimes ambientais|9[. ]?605/,'Legislação Específica'],
 ['dh12','Crimes hediondos',/hediondos|8[. ]?072/,'Legislação Específica'],
 ['dh13','Lei de Drogas',/lei de drogas|11[. ]?343/,'Legislação Específica'],
 ['dh14','Estatuto dos Policiais Militares de PE',/estatuto dos policiais militares|estatuto dos militares|6[. ]?783/,'Legislação Específica'],
 ['dh15','Estatuto da Pessoa Idosa',/estatuto (?:da pessoa idosa|do idoso)|10[. ]?741/,'Legislação Específica'],
 ['dh16','Estatuto da Juventude',/estatuto da juventude|12[. ]?852/,'Legislação Específica'],
 ['dh18','Jurisprudência de direitos humanos e legislação',/jurisprudencia de direitos humanos|sumulas de direitos humanos/]
 ]]
];
const PMPE_TOPICS=PMPE_GROUPS.flatMap(([group,subject,rows])=>rows.map(([id,title,pattern,override])=>({id,title,group,subject:override||subject,pattern})));
function pmpeTopic(q){
 const subject=subjectCanonical(q.subject)||q.subject;
 const matching=PMPE_TOPICS.filter(t=>t.subject===subject||(t.id==='rl04'&&subject==='Matemática')||(t.id.startsWith('dh')&&['Direitos Humanos','Legislação Específica'].includes(subject)));
 // Prefer an exact parent label; a drill's theme may mention a second law or subject.
 const exactParent=matching.filter(t=>cleanClass(t.title)===cleanClass(q.topic));if(exactParent.length===1)return exactParent[0];
 for(const v of [q.subtopic,q.topic]){
  const label=cleanClass(v);if(!label)continue;
  const exact=matching.filter(t=>cleanClass(t.title)===label);if(exact.length===1)return exact[0];
  const found=matching.filter(t=>t.pattern.test(label));if(found.length===1)return found[0];
 }
 return null;
}

// Exact standalone titles, never approximate matches with prose or options.
function pmpeHeading(raw){
 const label=cleanClass(raw).replace(/^\s*\d{1,2}\s*[.):-]?\s+/,'').replace(/\s+\d+\s+questoes?(?:\s+comentadas?)?$/,'').trim();
 const found=PMPE_TOPICS.filter(t=>cleanClass(t.title)===label);
 return found.length===1?{subject:found[0].subject,topic:found[0].title,label:raw,syllabusTitle:true}:null;
}
