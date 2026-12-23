/* Local content analysis. Strong evidence in the question, its marked correct
 * alternative or supplied commentary; distractors never decide a classification.
 * No network, no AI claims, no changes to answer keys or study history. */
const REVIEW_INTERVAL=48*60*60*1000, REVIEW_ENGINE=3;
const REVIEW_TAGS=['subject','topic','subtopic'];
// Additional distinctive exam cues not covered by the general taxonomy.
const EXAM_HINTS={
 pt02:/\b(?:tipologia textual|genero textual|texto (?:narrativo|dissertativo|injuntivo|argumentativo|descritivo))\b/,
 pt03:/\b(?:figura de linguagem|personificacao|sinestesia|metonimia|hiperbole|eufemismo|metafora)\b/,
 pt04:/\b(?:relacao (?:de sentido|semantica)|valor semantico|conectivo textual|conjuncao (?:causal|concessiva|adversativa)|sentido de concessao)\b/,
 pt10:/\b(?:funcao (?:do|de) [“"']?(?:que|se)|particula apassivadora|indice de indeterminacao)\b/,
 pt16:/\b(?:formacao de palavras|derivacao (?:prefixal|sufixal|regressiva|parassintetica)|composicao por (?:justaposicao|aglutinacao))\b/,
 pt18:/\b(?:variacao linguistica|registro linguistico|variante regional|norma culta e linguagem)\b/,
 hi01:/\b(?:duarte coelho|capitania de pernambuco|donatario|capitanias hereditarias)\b/,
 hi02:/\b(?:engenho de acucar|economia acucareira|senhores de engenho|zona da mata canavieira)\b/,
 hi03:/\b(?:porto do recife|formacao de olinda|formacao (?:urbana|historica) do recife)\b/,
 hi04:/\b(?:mauricio de nassau|dominio holandes|ocupacao holandesa|companhia das indias ocidentais|brasil holandes|brasil neerlandes)\b/,
 hi05:/\b(?:revolucao pernambucana|confederacao do equador|guerra dos mascates|revolucao praieira|guerra dos cabanos|insurreicao pernambucana|quilombo dos palmares|cabanada|frei caneca)\b/,
 hi06:/\b(?:agamenon magalhaes|ligas camponesas|francisco juliao|pernambuco republicano)\b/,
 hi07:/\b(?:frevo|maracatu rural|baque solto|caboclo de lanca|carnaval pernambucano)\b/,
 hi08:/\b(?:maracatu.nacao|baque virado|cultura afro.brasileira em pernambuco)\b/,
 rl01:/\b(?:quantificador|tabela verdade|proposicao logica|conectivo logico|negacao da proposicao|tautologia|falacia logica)\b/,
 rl02:/\b(?:modus ponens|modus tollens|silogismo|contrapositiva|implicacao logica|equivalencia logica|validade do argumento)\b/,
 rl03:/\b(?:diagrama de venn|diagrama logico|intersecao de conjuntos|uniao de conjuntos|ambos os conjuntos)\b/,
 rl04:/\b(?:principio multiplicativo|principio fundamental da contagem|analise combinatoria|permutacao|arranjos? simples|combinacao simples|espaco amostral|probabilidade)\b/,
 in01:/\b(?:intranet|rede interna|endereco ip|protocolo tcp\/ip)\b/,
 in02:/\b(?:navegador|firefox|google chrome|computacao em nuvem|servico de nuvem|\bhttps\b|\bdns\b)\b/,
 in03:/\b(?:phishing|malware|ransomware|firewall|criptografia|autenticacao em dois fatores|seguranca da informacao)\b/,
 in04:/\b(?:backup|copia de seguranca|restauracao de dados|copia incremental|copia diferencial)\b/,
 in05:/\b(?:hardware|periferico|processador|memoria ram|dispositivo de entrada|dispositivo de saida|gerenciamento de arquivos)\b/,
 in06:/\b(?:windows 11|prompt de comando|gerenciador de tarefas|explorador de arquivos)\b/,
 in07:/\b(?:excel|powerpoint|libreoffice|writer|planilha eletronica|microsoft word|office 2019)\b/,
 dc01:/\b(?:fundamentos da republica|objetivos fundamentais|principios fundamentais|art(?:igo)?\.?\s*[134]º? da constituicao)\b/,
 dc02:/\b(?:direitos e garantias fundamentais|habeas corpus|habeas data|mandado de injuncao|mandado de seguranca|direitos sociais|direitos politicos|nacionalidade brasileira)\b/,
 dc03:/\b(?:administracao publica na constituicao|art(?:igo)?\.?\s*37\b|organizacao politico.administrativa|competencia legislativa dos municipios|militares dos estados)\b/,
 dc04:/\b(?:poder legislativo|poder executivo|poder judiciario|funcoes essenciais a justica|congresso nacional)\b/,
 dc05:/\b(?:estado de defesa|estado de sitio|defesa do estado|instituicoes democraticas|art(?:igo)?\.?\s*144\b)\b/,
 dc06:/\b(?:sumula vinculante|jurisprudencia constitucional)\b/,
 dh01:/\b(?:universalidade dos direitos humanos|indivisibilidade dos direitos humanos|interdependencia dos direitos humanos|teoria geral dos direitos humanos)\b/,
 dh02:/\b(?:geracoes de direitos humanos|dimensoes de direitos humanos|primeira dimensao|segunda dimensao|terceira dimensao)\b/,
 dh03:/\b(?:tratados (?:internacionais )?de direitos humanos|hierarquia dos tratados|status supralegal)\b/,
 dh04:/\b(?:declaracao universal dos direitos humanos|\bdudh\b)\b/,
 dh05:/\b(?:convencao americana|pacto de san jose|corte interamericana|comissao interamericana|decreto (?:n[ºo.]?\s*)?678)\b/,
 dh06:/\b(?:estatuto da crianca e do adolescente|\beca\b|lei (?:n[ºo.]?\s*)?8[. ]?069)\b/,
 dh07:/\b(?:lei (?:de |do )?abuso de autoridade|lei (?:n[ºo.]?\s*)?13[. ]?869)\b/,
 dh08:/\b(?:lei (?:de |da )?tortura|lei (?:n[ºo.]?\s*)?9[. ]?455)\b/,
 dh09:/\b(?:maria da penha|lei (?:n[ºo.]?\s*)?11[. ]?340)\b/,
 dh10:/\b(?:lei (?:n[ºo.]?\s*)?7[. ]?716|crime de racismo|injuria racial)\b/,
 dh11:/\b(?:lei (?:de )?crimes ambientais|lei (?:n[ºo.]?\s*)?9[. ]?605)\b/,
 dh12:/\b(?:lei (?:dos )?crimes hediondos|lei (?:n[ºo.]?\s*)?8[. ]?072)\b/,
 dh13:/\b(?:lei de drogas|sisnad|lei (?:n[ºo.]?\s*)?11[. ]?343)\b/,
 dh14:/\b(?:estatuto dos policiais militares (?:de|do estado de) pernambuco|lei (?:estadual )?(?:n[ºo.]?\s*)?6[. ]?783)\b/,
 dh15:/\b(?:estatuto (?:da pessoa idosa|do idoso)|lei (?:n[ºo.]?\s*)?10[. ]?741)\b/,
 dh16:/\b(?:estatuto da juventude|lei (?:n[ºo.]?\s*)?12[. ]?852)\b/,
 dh18:/\b(?:jurisprudencia de direitos humanos|sumulas de direitos humanos)\b/
};
/* Signals for specific themes. Scoped to a single syllabus topic; generic
 * words (e.g. direito, rede, artigo, texto) do not count. Some themes use
 * contextual phrases to avoid collisions with unrelated disciplines. */
const THEME_HINTS=[
 ['pt01','Compreensão e inferência',/\b(?:ideia (?:principal|central)|informacao (?:explicita|implicita)|infere.se do texto|pressuposto (?:do|no) texto|de acordo com o texto)\b/],
 ['pt02','Gêneros textuais',/\b(?:genero (?:textual|discursivo)|resenha critica|editorial (?:do|de um) jornal|verbete de dicionario)\b/],
 ['pt02','Tipologia textual',/\b(?:tipologia textual|sequencia (?:narrativa|descritiva|injuntiva|argumentativa)|tipo textual)\b/],
 ['pt03','Metáfora',/\bmetafora\b/],['pt03','Metonímia',/\bmetonimia\b/],
 ['pt03','Personificação',/\b(?:personificacao|prosopopeia)\b/],['pt03','Hipérbole',/\bhiperbole\b/],
 ['pt03','Figuras de sentido',/\b(?:eufemismo|sinestesia|antitese|paradoxo|alitera[cç]ao)\b/],
 ['pt04','Conectivos e valor semântico',/\b(?:valor semantico|relacao semantica|conjuncao (?:concessiva|adversativa|causal|condicional|conclusiva)|locucao conjuntiva)\b/],
 ['pt05','Grafia e hífen',/\b(?:acordo ortografico|grafia correta|grafia incorreta|emprego do hifen|ortografia oficial)\b/],
 ['pt06','Regras de acentuação',/\b(?:oxitona|paroxitona|proparoxitona|acento diferencial|acentuacao grafica|hiato tonico|ditongo aberto)\b/],
 ['pt07','Classes gramaticais',/\b(?:classe gramatical|classe de palavras|substantivo|adjetivo|adverbio|pronome possessivo|numeral ordinal)\b/],
 ['pt08','Emprego do acento grave',/\b(?:crase|acento grave)\b/],
 ['pt09','Termos da oração',/\b(?:sujeito (?:simples|composto|indeterminado)|objeto (?:direto|indireto)|adjunto (?:adnominal|adverbial)|predicativo do sujeito|complemento nominal|aposto|vocativo)\b/],
 ['pt09','Coordenação e subordinação',/\b(?:oracao subordinada|oracao coordenada|periodo composto|periodo simples)\b/],
 ['pt10','Funções do se',/\b(?:particula apassivadora|indice de indeterminacao|funcao do [“"']?se\b|pronome reflexivo)\b/],
 ['pt10','Funções do que',/\b(?:funcao do [“"']?que\b|que (?:e|funciona como) (?:pronome relativo|conjuncao integrante))\b/],
 ['pt11','Referenciação e retomada',/\b(?:coesao textual|coesao referencial|referente do pronome|retoma o termo|catafora|elipse textual)\b/],
 ['pt12','Vírgula e outros sinais',/\b(?:emprego da virgula|sinal de pontuacao|uso da virgula|pontuacao|ponto e virgula)\b/],
 ['pt13','Concordância verbal',/\b(?:concordancia verbal|verbo impessoal|haver (?:com sentido|no sentido) de existir)\b/],
 ['pt13','Concordância nominal',/\b(?:concordancia nominal|flexao do adjetivo)\b/],
 ['pt14','Regência verbal',/\b(?:regencia verbal|transitividade verbal|verbo (?:assistir|aspirar|obedecer).{0,60}(?:regencia|preposicao))\b/],
 ['pt14','Regência nominal',/\b(?:regencia nominal|regencia do nome)\b/],
 ['pt15','Posição dos pronomes átonos',/\b(?:proclise|enclise|mesoclise|colocacao pronominal|pronome obliquo atono)\b/],
 ['pt16','Derivação e composição',/\b(?:parassintese|derivacao (?:prefixal|sufixal|regressiva|impropria|parassintetica)|composicao por (?:aglutinacao|justaposicao))\b/],
 ['pt17','Sentidos das palavras',/\b(?:polissemia|homonimia|paronimia|antonimia|sinonimia|denotacao|conotacao|hiponimia)\b/],
 ['pt18','Variedades e registros',/\b(?:variacao (?:linguistica|diatopica|diacronica|diastratica|diafasica)|preconceito linguistico|registro (?:formal|informal))\b/],
 ['hi01','Capitanias e colonização',/\b(?:duarte coelho|capitanias hereditarias|donatario|carta de doacao|sesmarias)\b/],
 ['hi02','Sistema açucareiro',/\b(?:engenho de acucar|senhores de engenho|moenda de cana|economia acucareira|zona da mata canavieira)\b/],
 ['hi03','Formação urbana e portuária',/\b(?:porto do recife|formacao urbana de (?:olinda|recife)|arrecifes do recife|elevacao do recife a vila)\b/],
 ['hi04','Brasil neerlandês',/\b(?:mauricio de nassau|companhia das indias ocidentais|frans post|albert eckhout|cidade mauricia|willem piso)\b/],
 ['hi05','Insurreição Pernambucana',/\b(?:insurreicao pernambucana|batalhas? dos guararapes)\b/],
 ['hi05','Guerra dos Mascates',/\bguerra dos mascates\b/],
 ['hi05','Revolução de 1817',/\b(?:revolucao pernambucana|revolucao de 1817|pernambuco em 1817)\b/],
 ['hi05','Confederação do Equador',/\b(?:confederacao do equador|frei caneca)\b/],
 ['hi05','Cabanada e Praieira',/\b(?:cabanada|guerra dos cabanos|revolucao praieira)\b/],
 ['hi05','Quilombo dos Palmares',/\b(?:quilombo dos palmares|zumbi dos palmares)\b/],
 ['hi06','Pernambuco na República',/\b(?:ligas camponesas|francisco juliao|miguel arraes|agamenon magalhaes|movimento de cultura popular)\b/],
 ['hi07','Frevo e maracatu rural',/\b(?:frevo|maracatu rural|baque solto|caboclo de lanca|cavalo.marinho)\b/],
 ['hi08','Tradições afro-brasileiras',/\b(?:maracatu.nacao|baque virado|xango pernambucano|afoxe|ancestralidade afro.brasileira)\b/],
 ['rl01','Proposições e tabelas-verdade',/\b(?:proposicao logica|tabela.verdade|conectivo logico|tautologia|contingencia|bicondicional)\b/],
 ['rl02','Validade e inferência',/\b(?:modus ponens|modus tollens|silogismo|contrapositiva|afirmacao do consequente|leis? de de morgan)\b/],
 ['rl03','Operações de conjuntos',/\b(?:diagrama de venn|intersecao de conjuntos|uniao de conjuntos|inclusao.exclusao|conjuntos disjuntos)\b/],
 ['rl04','Análise combinatória',/\b(?:permutacao|principio multiplicativo|arranjo simples|combinacao simples|analise combinatoria|anagramas? distintos)\b/],
 ['rl04','Probabilidade',/\b(?:espaco amostral|probabilidade|eventos independentes|evento complementar|eventos mutuamente exclusivos)\b/],
 ['in01','Redes e protocolos',/\b(?:intranet|extranet|ipv[46]|protocolo tcp|protocolo udp|roteador|rede local|enderecamento ip)\b/],
 ['in02','Navegadores e Web',/\b(?:navegador|cache do navegador|navegacao privada|dns|https|cookies? de navegacao)\b/],
 ['in02','Computação em nuvem',/\b(?:computacao em nuvem|saas|paas|iaas|servicos? de nuvem)\b/],
 ['in03','Ameaças e prevenção',/\b(?:ransomware|phishing|malware|engenharia social|firewall|antivirus)\b/],
 ['in03','Autenticação e proteção de dados',/\b(?:autenticacao multifator|autenticacao em dois fatores|criptografia|hash criptografico)\b/],
 ['in03','Princípios de segurança',/\b(?:confidencialidade.{0,60}integridade|integridade.{0,60}disponibilidade|triade de seguranca)\b/],
 ['in04','Tipos de backup',/\b(?:backup (?:completo|incremental|diferencial)|copia de seguranca|regra 3.2.1|restauracao de backup)\b/],
 ['in05','Hardware e periféricos',/\b(?:memoria ram|processador|perifericos?|ssd|hdd|dispositivo de entrada|dispositivo de saida)\b/],
 ['in05','Arquivos e diretórios',/\b(?:extensao de arquivo|sistema de arquivos|gerenciamento de arquivos|compactacao de arquivos)\b/],
 ['in06','Windows e atalhos',/\b(?:windows 11|gerenciador de tarefas|explorador de arquivos|ctrl\s*\+\s*shift\s*\+\s*esc)\b/],
 ['in06','Prompt de Comando',/\b(?:prompt de comando|comando (?:dir|mkdir|cd)\b)\b/],
 ['in07','Word e Writer',/\b(?:microsoft word|libreoffice writer|mala direta|editor de textos?)\b/],
 ['in07','Excel e Calc',/\b(?:excel|libreoffice calc|planilha eletronica|referencia absoluta|referencia relativa|funcao soma|proc[vx])\b/],
 ['in07','PowerPoint e Impress',/\b(?:powerpoint|libreoffice impress|transicao de slides|apresentacao de slides)\b/],
 ['dc01','Fundamentos e objetivos',/\b(?:fundamentos da republica|objetivos fundamentais|pluralismo politico|valores sociais do trabalho)\b/],
 ['dc02','Remédios constitucionais',/\b(?:habeas corpus|habeas data|mandado de injuncao|mandado de seguranca|acao popular)\b/],
 ['dc02','Direitos individuais',/\b(?:inviolabilidade domiciliar|liberdade de crenca|direito de reuniao|direito de peticao|presuncao de inocencia)\b/],
 ['dc02','Direitos sociais e políticos',/\b(?:direitos sociais|direitos politicos|nacionalidade brasileira)\b/],
 ['dc03','Federação e competências',/\b(?:organizacao politico.administrativa|competencia legislativa (?:privativa|concorrente)|entes federativos)\b/],
 ['dc03','Administração pública',/\b(?:art(?:igo)?\.?\s*37\b|principios da administracao publica|impessoalidade administrativa|moralidade administrativa)\b/],
 ['dc04','Poderes e funções essenciais',/\b(?:camara dos deputados|senado federal|congresso nacional|funcoes essenciais a justica|comissao parlamentar de inquerito)\b/],
 ['dc05','Defesa e segurança pública',/\b(?:estado de defesa|estado de sitio|conselho de defesa nacional|art(?:igo)?\.?\s*144\b|policia ostensiva)\b/],
 ['dc06','Súmulas vinculantes',/\b(?:sumula vinculante|reserva de plenario)\b/],
 ['dh01','Características dos direitos humanos',/\b(?:universalidade|indivisibilidade|interdependencia|historicidade|inalienabilidade) dos direitos humanos\b/],
 ['dh02','Dimensões e evolução histórica',/\b(?:geracoes de direitos humanos|dimensoes de direitos humanos|conferencia de viena|primeira dimensao|segunda dimensao|terceira dimensao)\b/],
 ['dh03','Hierarquia e incorporação',/\b(?:status supralegal|controle de convencionalidade|tratados de direitos humanos|pacta sunt servanda)\b/],
 ['dh04','Declaração Universal',/\b(?:dudh|declaracao universal dos direitos humanos)\b/],
 ['dh05','Sistema interamericano',/\b(?:pacto de san jose|convencao americana|corte interamericana|comissao interamericana)\b/],
 ['dh06','Medidas socioeducativas',/\b(?:ato infracional|medida socioeducativa|liberdade assistida|internacao de adolescente)\b/],
 ['dh06','Proteção integral',/\b(?:conselho tutelar|estatuto da crianca e do adolescente|lei\s*(?:n[ºo.]?\s*)?8[. ]?069)\b/],
 ['dh07','Elementos e efeitos do abuso',/\b(?:lei (?:de |do )?abuso de autoridade|lei\s*(?:n[ºo.]?\s*)?13[. ]?869|finalidade especifica.{0,90}abuso)\b/],
 ['dh08','Crimes de tortura',/\b(?:tortura.prova|tortura.castigo|lei (?:de |da )?tortura|lei\s*(?:n[ºo.]?\s*)?9[. ]?455)\b/],
 ['dh09','Formas de violência doméstica',/\b(?:violencia (?:patrimonial|psicologica|moral|domestica e familiar))\b/],
 ['dh09','Medidas protetivas',/\b(?:medida[s]? protetiva[s]? de urgencia|afastamento do lar|proibicao de aproximacao)\b/],
 ['dh10','Discriminação racial',/\b(?:injuria racial|crime de racismo|lei\s*(?:n[ºo.]?\s*)?7[. ]?716)\b/],
 ['dh11','Sanções e crimes ambientais',/\b(?:crimes ambientais|crime contra a fauna|crime contra a flora|lei\s*(?:n[ºo.]?\s*)?9[. ]?605)\b/],
 ['dh12','Rol e equiparação',/\b(?:crimes hediondos|rol de hediondos|equiparado a hediondo|lei\s*(?:n[ºo.]?\s*)?8[. ]?072)\b/],
 ['dh13','Política de drogas',/\b(?:sisnad|prevencao do uso indevido de drogas|reinsercao social de usuarios de drogas)\b/],
 ['dh13','Tráfico e disposições penais',/\b(?:trafico privilegiado|associacao para o trafico|financiamento do trafico|lei\s*(?:n[ºo.]?\s*)?11[. ]?343)\b/],
 ['dh14','Hierarquia e disciplina militar',/\b(?:hierarquia policial.militar|disciplina policial.militar|circulo hierarquico|estatuto dos policiais.militares|lei\s*(?:n[ºo.]?\s*)?6[. ]?783)\b/],
 ['dh15','Proteção à pessoa idosa',/\b(?:estatuto (?:da pessoa idosa|do idoso)|lei\s*(?:n[ºo.]?\s*)?10[. ]?741|prioridade especial.{0,60}idos)\b/],
 ['dh16','Direitos da juventude',/\b(?:estatuto da juventude|lei\s*(?:n[ºo.]?\s*)?12[. ]?852)\b/],
 ['dh18','Precedentes de direitos humanos',/\b(?:adpf\s*(?:132|186|347)|adi\s*4277|ado\s*26|hc\s*118533|re\s*466343)\b/]
];
function themeEvidence(q){
 const {stem,correct,exp}=analysisText(q);
 const allowed=q.sourceSection?.allowed;
 const heading=q.sourceSection?.subject;
 const rows=[];
 for(const [id,theme,re] of THEME_HINTS){
  const st=re.test(stem),co=re.test(correct),ex=re.test(exp);
  if(!st&&!co&&!ex)continue;
  const t=PMPE_TOPICS.find(x=>x.id===id);
  if(!t||allowed&&!allowed.includes(t.subject)||heading&&heading!==t.subject)continue;
  const score=(st?8:0)+(co?3:0)+(ex?5:0);
  // One correct option by itself is insufficient. Prefer the stem and
  // corroborated explanation; an isolated commentary is only a suggestion.
  rows.push({...t,theme,score,strong:st||co&&ex});
 }
 return rows.sort((a,b)=>b.score-a.score);
}
function analysisText(q){
 return {stem:cleanClass(q.statement),correct:cleanClass(q.answer&&q.answer!=='X'?q.alternatives?.find(a=>a.label===q.answer)?.content:''),exp:cleanClass(q.explanation)};
}
function examEvidence(q,themes=themeEvidence(q)){
 const {stem,correct,exp}=analysisText(q);
 const rows=PMPE_TOPICS.flatMap(t=>{
  const re=EXAM_HINTS[t.id],best=themes.find(x=>x.id===t.id);if(!re&&!best)return [];
  const inStem=!!re?.test(stem),inCorrect=!!re?.test(correct),inExp=!!re?.test(exp);
  let score=(inStem?8:0)+(inCorrect?3:0)+(inExp?5:0);
  if(best)score=Math.max(score,best.score);
  if(t.id==='dc02'&&isArticle5(stem)&&!PMPE_TOPICS.some(x=>x.id.startsWith('dh')&&EXAM_HINTS[x.id]?.test(stem))){score+=8;}
  return score?[{...t,score,strong:inStem||!!best?.strong||t.id==='dc02'&&isArticle5(stem)}]:[];
 }).sort((a,b)=>b.score-a.score);
 return rows;
}
function analysisCandidate(q){
 // Curated entries retain their assigned labels, including deliberately blank subtopics.
 if(q.sourceKind==='catalog'||q.catalogId)return null;
 const text=analysisText(q),raid=/\braid\b|\bstriping\b|\bmirroring\b|paridade (?:dedicada|distribuida|dupla)/;
 // A distinctive storage-array term must occur in the statement, or in
 // both the correct option and the explanation. Never infer from distractors.
 if((!q.sourceSection?.subject||q.sourceSection.subject==='Informática')&&(!q.sourceSection?.topic||q.sourceSection.topic==='RAID')&&(raid.test(text.stem)||raid.test(text.correct)&&raid.test(text.exp))){
  const levels=[...new Set(text.stem.match(/\braid\s*(?:10|[01356])\b/g)||[])].map(x=>x.toUpperCase().replace(/RAID\s*/,'RAID '));
  const single=[...new Set(levels)];
  return {subject:'Informática',topic:'RAID',subtopic:single.length===1?single[0]:'',confidence:'alta',confidentTopic:true,confidentSub:single.length===1,reason:'Termos específicos de arranjos de discos'};
 }
 const themeRows=themeEvidence(q),rank=rankSubjects(q),first=rank[0],second=rank[1],evidence=examEvidence(q,themeRows),a=evidence[0],b=evidence[1];
 const section=q.sourceSection,heading=section?.subject,broadHistory=heading==='História'&&cleanClass(section?.topic)==='historia de pernambuco';
 const explicit=a&&a.strong&&a.score>=8&&a.score-(b?.score||0)>=4;
 // Explicit subject-specific cues outrank a filename or distractors; a real
 // section heading still needs manual review if incompatible.
 let subject=explicit?a.subject:heading||((first?.score>=5&&first.score-(second?.score||0)>=3)?first.name:'');
 if(!subject)return null;
 let confidence=heading===subject||explicit||first?.name===subject&&first.score>=9&&first.score-(second?.score||0)>=4?'alta':'sugestão';
 if(heading&&heading!==subject)confidence='sugestão';
 const guessed=topicGuess(subject,{...q,subject:'',topic:'',subtopic:''},heading===subject?(broadHistory?{...section,topic:''}:section):null);
 let topic=guessed.topic||'',subtopic=guessed.subtopic||'';
 if(explicit&&a.subject===subject){
   // Keep the established taxonomy when it maps to the same syllabus topic.
   const mapped=pmpeTopic({subject,topic,subtopic});
   if(mapped?.id!==a.id){topic=a.title;subtopic='';}
 }
 const texts=analysisText(q), topicScores=(TOPICS[subject]||[]).filter(([t])=>!heading||!section?.topic||t===section.topic).map(([t,sub,re])=>({t,sub,score:(re.test(texts.stem)?6:0)+(re.test(texts.exp)?3:0)+(re.test(texts.correct)?2:0)})).sort((a,b)=>b.score-a.score);
 const bestTopic=topicScores[0], runnerTopic=topicScores.find(x=>x.t!==bestTopic?.t),runnerSub=topicScores[1];
 const confidentTopic=!!(explicit&&a.subject===subject||section?.topic===topic&&heading===subject||bestTopic?.score>=6&&bestTopic.score-(runnerTopic?.score||0)>=2);
 const themes=themeRows.filter(x=>x.subject===subject&&x.id===(explicit?a.id:pmpeTopic({subject,topic,subtopic})?.id));
 const theme=themes[0],secondTheme=themes[1];
 const precise=theme?.strong&&theme.score>=8&&theme.score-(secondTheme?.score||0)>=4;
 const themeApplied=precise&&(!section?.topic||broadHistory||pmpeTopic({subject,topic:section.topic})?.id===theme.id)&&!section?.article5&&!isArticle5(q.statement);
 if(themeApplied){topic=theme.title;subtopic=theme.theme;}
 const confidentSub=!!(themeApplied||subtopic&&(bestTopic?.sub===subtopic&&bestTopic.score>=6&&bestTopic.score-(runnerSub?.score||0)>=2||section?.article5&&guessed.source==='Fundamento do gabarito'));
 return {subject,topic,subtopic,confidence,confidentTopic,confidentSub,reason:explicit?'Termos específicos do edital no enunciado':heading===subject?'Cabeçalho do PDF':'Enunciado, alternativa correta e comentário'};
}
function sameTag(k,a,b){return k==='subject'?(subjectCanonical(a)||cleanClass(a))===(subjectCanonical(b)||cleanClass(b)):cleanClass(a)===cleanClass(b)}
function classificationLocked(q,k){return Array.isArray(q.classificationLocks)&&q.classificationLocks.includes(k)}
function lockClassificationField(q,k,v){
 if(REVIEW_TAGS.includes(k)&&String(q[k]||'')!==String(v||'')){
  q.classificationLocks=[...new Set([...(Array.isArray(q.classificationLocks)?q.classificationLocks:[]),k])];
  if(q.classification?.sources)delete q.classification.sources[k];
 }
}
function reviewProposal(q){
 const candidate=analysisCandidate(q);if(!candidate)return null;
 const changes={};const safe={};let parentConflict=false;
 for(const k of REVIEW_TAGS){
  let old=String(q[k]||'').trim(),next=String(candidate[k]||'').trim();
  if(!next){if(old&&k!=='subtopic')parentConflict=true;continue}
  if(old&&sameTag(k,old,next))continue;
  if(old){changes[k]=next;parentConflict=true;continue}
  if(!classificationLocked(q,k)){changes[k]=next;if(!parentConflict&&candidate.confidence==='alta'&&(k==='subject'||k==='topic'&&candidate.confidentTopic||k==='subtopic'&&candidate.confidentSub&&(!changes.topic||safe.topic)))safe[k]=next}
  else parentConflict=true;
 }
 // Avoid filling parent fields underneath incompatible existing child labels.
 if(parentConflict)for(let k of Object.keys(safe))delete safe[k];
 if(!Object.keys(changes).length)return null;
 return {id:q.id,old:Object.fromEntries(REVIEW_TAGS.map(k=>[k,q[k]||''])),changes,safe,confidence:candidate.confidence,reason:candidate.reason,identity:reviewIdentity(q)};
}
function reviewIdentity(q){
 return JSON.stringify([q.statement,q.answer,q.explanation,q.alternatives,q.sourceSection,REVIEW_TAGS.map(k=>q[k]||''),q.classificationLocks||[]]);
}
function applySafeReview(q,proposal){
 if(reviewIdentity(q)!==proposal.identity)return false;
 const fields=Object.keys(proposal.safe).filter(k=>!String(q[k]||'').trim()&&!classificationLocked(q,k));
 if(!fields.length)return false;
 q.classification={...(q.classification||{}),sources:{...(q.classification?.sources||{})},confidence:'review',needsReview:true};
 for(const k of fields){q[k]=proposal.safe[k];q.classification.sources[k]='Reanálise local: '+proposal.reason}
 return true;
}
function reviewPrefs(state=S){
 const r=state.profile.classificationReview||{};
 return {enabled:r.enabled!==false,autoApply:r.autoApply===true,lastAt:Number(r.lastAt)||0,scanned:Number(r.scanned)||0,pending:Number(r.pending)||0,applied:Number(r.applied)||0,engine:Number(r.engine)||0};
}
function reviewDueAt(p,time=Date.now()){return p.enabled&&(p.engine!==REVIEW_ENGINE||!p.lastAt||time-p.lastAt>=REVIEW_INTERVAL||p.lastAt>time)}
let reviewRunning=false,reviewResult=null,reviewPage=0;
function reviewCanRun(manual=false){
 return dbOK&&(!cloudSwitching&&!cloudBusy&&!cloudConflict.length&&!(cloudSession&&sqOnline()&&cloudPending))&&!draft&&route!=='study'&&(manual||!document.hidden&&sqSafeToApply());
}
function reviewStatusPanel(){
 const p=reviewPrefs();
 return '<section class="panel stack" style="margin-bottom:16px"><div class="row between wrap-row"><div><h3>Reanálise das questões</h3><small>'+(p.lastAt?'Última análise: '+esc(new Date(p.lastAt).toLocaleString('pt-BR'))+' · '+p.scanned+' verificadas · '+p.pending+' sugestões restantes':'Nenhuma análise executada ainda.')+'</small></div>'+btn('Analisar agora','review-classification','search','sm')+'</div><p class="muted">A cada 48 horas, com o aplicativo aberto, o classificador revisa os campos do banco. '+(p.autoApply?'Campos vazios de alta confiança serão preenchidos.':'As alterações dependem da sua revisão.')+'</p>'+btn('Configurar reanálise','nav-settings','settings','sm')+'</section>';
}
function reviewSettings(){
 const p=reviewPrefs();
 return '<section class="panel stack" style="margin-top:16px"><h2>Classificação automática</h2><p class="muted">Revisão local a cada 48 horas, executada quando o aplicativo estiver aberto e ocioso. Se estiver fechado, ocorre na próxima abertura. Não usa IA nem altera enunciados, gabaritos, históricos ou campos já preenchidos.</p><form id="classification-prefs" class="stack"><label class="check-label"><input type="checkbox" name="enabled" '+(p.enabled?'checked':'')+'> Reanalisar automaticamente a cada 2 dias</label><label class="check-label"><input type="checkbox" name="autoApply" '+(p.autoApply?'checked':'')+'> Preencher automaticamente campos vazios com alta confiança</label><button type="submit" class="btn primary">Salvar configuração</button></form>'+btn('Analisar agora','review-classification','search','sm')+'</section>';
}
function showReviewResult(){
 if(reviewResult?.state!==S)return toast('Execute uma nova análise.');
 const proposals=reviewResult.proposals.filter(p=>{let q=qBy(p.id);return q&&reviewIdentity(q)===p.identity});
 const max=Math.max(1,Math.ceil(proposals.length/15));reviewPage=Math.max(0,Math.min(max-1,reviewPage));
 const rows=proposals.slice(reviewPage*15,reviewPage*15+15).map(p=>{
  const q=qBy(p.id);return '<section class="panel stack"><strong>'+esc(qTitle(q))+' · '+esc(q.statement.slice(0,160))+'</strong><small>'+esc(p.reason)+' · confiança '+esc(p.confidence)+'</small>'+Object.entries(p.changes).map(([k,v])=>'<div class="muted">'+esc(({subject:'Disciplina',topic:'Assunto',subtopic:'Subassunto'})[k])+': '+esc(p.old[k]||'vazio')+' → <strong>'+esc(v)+'</strong>'+ (classificationLocked(q,k)?' (edição manual preservada)':'')+'</div>').join('')+btn('Editar questão','edit-q','edit','sm','data-id="'+esc(q.id)+'"')+'</section>';
 }).join('');
 const safeN=proposals.filter(p=>Object.keys(p.safe).length).length;
 modal('Resultado da reanálise','<div class="stack"><p><strong>'+reviewResult.scanned+'</strong> questões analisadas · '+proposals.length+' sugestões · '+reviewResult.applied+' preenchidas automaticamente.</p><small>Somente campos vazios, não bloqueados e de alta confiança podem ser aplicados em lote. As divergências de classificações preenchidas aparecem para consulta e edição individual.</small>'+ (safeN?btn('Preencher campos vazios ('+safeN+' questões)','review-apply','check','primary'):'')+(rows||'<p class="muted">Não há sugestões pendentes nesta análise.</p>')+(max>1?'<div class="pagination">'+btn('Anterior','review-prev','back','sm',reviewPage?'':'disabled')+'<small>'+ (reviewPage+1)+' de '+max+'</small>'+btn('Próxima','review-next','arrow','sm',reviewPage<max-1?'':'disabled')+'</div>':'')+'</div>',true);
}
async function runClassificationReview(manual=false){
 if(reviewRunning||!reviewCanRun(manual)){if(manual)toast('Aguarde o fim da edição, importação ou sincronização.');return}
 const state=S,epoch=cloudEpoch,prefs=reviewPrefs(state);if(!manual&&!reviewDueAt(prefs))return;
 if(!state.questions.length){if(manual)toast('Adicione questões antes de analisar.');return}
 reviewRunning=true;const targets=state.questions.slice(),proposals=[];
 if(manual)modal('Reanalisar banco','<div class="stack" id="review-progress"><p>Verificando conteúdo e sugestões de classificação…</p><div class="progress"><span id="review-bar" style="width:0%"></span></div><small id="review-count">0 de '+targets.length+'</small></div>');
 try{
  for(let i=0;i<targets.length;i++){
   if(S!==state||cloudEpoch!==epoch||!reviewCanRun(manual)||manual&&!$('#review-progress'))return;
   const p=reviewProposal(targets[i]);if(p)proposals.push(p);
   if((i+1)%40===0||i===targets.length-1){if(manual){let x=$('#review-count'),b=$('#review-bar');if(x)x.textContent=(i+1)+' de '+targets.length;if(b)b.style.width=pct(i+1,targets.length)+'%'}await new Promise(r=>setTimeout(r,0))}
  }
  if(S!==state||cloudEpoch!==epoch||!reviewCanRun(manual)||manual&&!$('#review-progress'))return;
  const current=new Map(state.questions.map(q=>[q.id,q])),valid=proposals.filter(p=>current.has(p.id)&&reviewIdentity(current.get(p.id))===p.identity);
  const apply=!manual&&prefs.autoApply&&reviewPrefs(state).autoApply;const before=[],oldPrefs=state.profile.classificationReview;
  if(apply)for(const p of valid){let q=current.get(p.id),old=structuredClone(q);if(applySafeReview(q,p))before.push({q,old,identity:reviewIdentity(q)})}
  const pending=valid.filter(p=>reviewIdentity(current.get(p.id))===p.identity);
  const updated={...reviewPrefs(state),lastAt:Date.now(),engine:REVIEW_ENGINE,scanned:targets.length,pending:pending.length,applied:before.length};
  state.profile.classificationReview=updated;let ok=await save();
  if(!ok){if(S===state){for(const item of before)if(reviewIdentity(item.q)===item.identity){for(const k of REVIEW_TAGS)item.q[k]=item.old[k];item.q.classification=item.old.classification;}if(state.profile.classificationReview===updated)state.profile.classificationReview=oldPrefs;}if(manual){closeModal();toast('Não foi possível salvar a análise.')}return}
  if(S!==state||cloudEpoch!==epoch)return;
  reviewResult={state,proposals:pending,scanned:targets.length,applied:before.length};reviewPage=0;
  if(manual&&$('#review-progress'))showReviewResult();
  else if(!manual&&reviewCanRun()&&(route==='bank'||route==='settings'))render();
 }catch(e){console.warn('Reanálise local:',e);if(manual&&$('#review-progress')){closeModal();toast('Não foi possível concluir a análise. Tente novamente.')}}finally{reviewRunning=false}
}
async function applyReviewBatch(){
 if(reviewRunning||reviewResult?.state!==S||!reviewCanRun(true))return toast('Execute novamente a análise quando a sincronização terminar.');
 const state=S,before=[],oldPrefs=S.profile.classificationReview,byId=new Map(S.questions.map(q=>[q.id,q]));reviewRunning=true;
 for(const p of reviewResult.proposals){let q=byId.get(p.id);if(!q)continue;let old=structuredClone(q);if(applySafeReview(q,p))before.push({q,old,identity:reviewIdentity(q)})}
 const updated={...reviewPrefs(),pending:reviewResult.proposals.filter(p=>{let q=byId.get(p.id);return q&&reviewIdentity(q)===p.identity}).length,applied:(oldPrefs?.applied||0)+before.length};S.profile.classificationReview=updated;
 const ok=await save();reviewRunning=false;
 if(!ok){if(S===state){for(const item of before)if(reviewIdentity(item.q)===item.identity){for(const k of REVIEW_TAGS)item.q[k]=item.old[k];item.q.classification=item.old.classification;}if(state.profile.classificationReview===updated)state.profile.classificationReview=oldPrefs;}return toast('Não foi possível salvar as sugestões.')}
 if(S!==state)return;reviewResult.applied+=before.length;render();showReviewResult();toast(before.length+' questões atualizadas. Classificações existentes preservadas.');
}
async function saveReviewPrefs(data){
 const state=S,old=state.profile.classificationReview,p=reviewPrefs(state),next={...p,enabled:!!data.enabled,autoApply:!!data.autoApply};
 if(next.autoApply!==p.autoApply||next.enabled!==p.enabled)next.lastAt=0;
 state.profile.classificationReview=next;
 if(!await save()){if(S===state&&state.profile.classificationReview===next)state.profile.classificationReview=old;return toast('Não foi possível salvar as preferências.')}
 if(S===state){render();toast('Preferências de reanálise salvas.');setTimeout(()=>runClassificationReview(),1000)}
}
