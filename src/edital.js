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
// Anexo II, Soldado QPMG (29/09/2026): recorte temático, não um intervalo oficial.
// Partidos, intervenção e regiões não são explicitados; manter como consulta.
// 144-A e 144-B foram acrescentados em 03/12/2026, após a abertura.
function pmpeCfArticle(article){
 const a=String(article||'').trim().toUpperCase(),n=parseInt(a,10);
 return /^\d+(?:-[A-Z]+)?$/.test(a)&&n>=1&&n<=144&&!([17,34,35,36,43].includes(n))&&a!=='144-A'&&a!=='144-B';
}
function pmpeCfArticleTopic(article){
 if(!pmpeCfArticle(article))return '';
 const n=parseInt(article,10);return n<=4?'dc01':n<=16?'dc02':n<=42?'dc03':n<=135?'dc04':'dc05';
}
function cfReferenceArticles(value){
 const refs=new Set(),number=String.raw`(\d{1,3})(?!\d)[º°]?(?:\s*[-–]\s*([a-z]{1,3})(?![\p{L}]))?`;
 const prefix=String.raw`\b(?:arts?\.?|artigos?)\s*`;
 // Capture explicit references, ranges and plural lists, not paragraph/ordinal numbers.
 const re=new RegExp(prefix+number,'giu'),text=String(value||'');
 function add(n,suffix){if(+n>0)refs.add(String(+n)+(suffix?'-'+suffix.toUpperCase():''))}
 for(const m of text.matchAll(re)){
  add(m[1],m[2]);
  let rest=text.slice(m.index+m[0].length);
  const range=rest.match(new RegExp(String.raw`^\s*(?:a(?:té|te|o)?|[-–—])\s*`+number,'iu'));
  if(range){const lo=+m[1],hi=+range[1];if(hi>=lo&&hi-lo<=300)for(let n=lo+1;n<hi;n++)add(n);add(range[1],range[2]);rest=rest.slice(range[0].length)}
  if(/^arts\.?|^artigos/i.test(m[0])){
   let next;while((next=rest.match(new RegExp(String.raw`^\s*(?:,|;|e)\s*`+number,'iu')))){add(next[1],next[2]);rest=rest.slice(next[0].length)}
  }
 }
 return [...refs];
}
function isConstitutionQuestion(q){
 return !!q&&(subjectCanonical(q.subject)==='Direito Constitucional'||q.subject==='Direito Constitucional'||q.legalPack==='cf'||!!q.cfTitle||/^cf88-/.test(q.catalogId||q.id||''));
}
function pmpeCfQuestionAllowed(q){
 if(!isConstitutionQuestion(q))return true;
 const title=Number(q.cfTitle||String(q.catalogId||q.id||'').match(/^cf88-(\d+)-/)?.[1]||0);
 if(title>5)return false;
 // Respect explicit topic labels even when a question has no article metadata.
 const labels=[q.topic,q.subtopic].map(cleanClass);
 const extra=/^(?:cf\s*\/\s*88\s*[·:—-]?\s*)?(?:titulo\s+(?:vi|vii|viii|ix)\b|tributacao\b|sistema tributario\b|orcamento\b|ordem (?:economica|social)\b|disposicoes constitucionais gerais\b|adct\b|partidos politicos\b|intervencao (?:federal|estadual)\b|regioes(?: administrativas)?\b)/;
 if(labels.some(v=>extra.test(v)))return false;
 const stem=cleanClass(q.statement).replace(/^(?:sobre|quanto a|quanto aos|quanto as|em relacao (?:a|ao|aos|as)|acerca (?:de|da|do|dos|das))\s+/, '');
 if(extra.test(stem))return false;
 // All cited devices must fit; mixed questions are kept in the general bank.
 const ref=[q.legalProvision,q.sourceRef,q.topic,q.subtopic,q.statement].filter(Boolean).join(' • ');
 return cfReferenceArticles(ref).every(pmpeCfArticle);
}
function pmpeRecommended(q,state=S){return state.profile?.learning?.scope==='personal'||(!isConstitutionQuestion(q)||!!pmpeTopic(q))}
function pmpeTopic(q){
 if(!pmpeCfQuestionAllowed(q))return null;
 const subject=isConstitutionQuestion(q)?'Direito Constitucional':subjectCanonical(q.subject)||q.subject;
 const matching=PMPE_TOPICS.filter(t=>t.subject===subject||(t.id==='rl04'&&subject==='Matemática')||(t.id.startsWith('dh')&&['Direitos Humanos','Legislação Específica'].includes(subject)));
 // Prefer an exact parent label; a drill's theme may mention a second law or subject.
 const exactParent=matching.filter(t=>cleanClass(t.title)===cleanClass(q.topic));if(exactParent.length===1)return exactParent[0];
 for(const v of [q.subtopic,q.topic]){
  const label=cleanClass(v);if(!label)continue;
  const exact=matching.filter(t=>cleanClass(t.title)===label);if(exact.length===1)return exact[0];
  const found=matching.filter(t=>t.pattern.test(label));if(found.length===1)return found[0];
 }
 if(subject==='Direito Constitucional'){
  const refs=cfReferenceArticles([q.legalProvision,q.sourceRef,q.subtopic,q.topic,q.statement].filter(Boolean).join(' • ')),ids=[...new Set(refs.map(pmpeCfArticleTopic).filter(Boolean))];
  if(ids.length===1)return matching.find(t=>t.id===ids[0])||null;
 }
 return null;
}

// Exact standalone titles, never approximate matches with prose or options.
function pmpeHeading(raw){
 const label=cleanClass(raw).replace(/^\s*\d{1,2}\s*[.):-]?\s+/,'').replace(/\s+\d+\s+questoes?(?:\s+comentadas?)?$/,'').trim();
 const found=PMPE_TOPICS.filter(t=>cleanClass(t.title)===label);
 return found.length===1?{subject:found[0].subject,topic:found[0].title,label:raw,syllabusTitle:true}:null;
}
