/* Importação de questões de formatos variados, sem transmitir texto a serviços de IA.
   PDF.js continua extraindo PDF digital; esta camada acrescenta padrões de sites,
   texto copiado, respostas intercaladas e arquivos estruturados. */
let importMode='pdf', selectedQuestionFile=null;
const SMART_FIELDS=['subject','topic','subtopic','board','year','institution','position','difficulty','type','sourceUrl','sourceRef'];
const smartText=v=>String(v??'').normalize('NFC').replace(/\r\n?/g,'\n').replace(/[\u00ad\u200b\ufeff]/g,'').replace(/[\u00a0\u202f]/g,' ').trim();
function safeSourceUrl(v,httpsOnly=false){
 if(!String(v||'').trim())return '';
 try{const u=new URL(String(v).trim());if((httpsOnly?u.protocol==='https:':['https:','http:'].includes(u.protocol))&&!u.username&&!u.password&&u.hostname)return u.href}catch{}
 return '';
}
function smartMetadata(meta={}){const out={};for(const k of SMART_FIELDS){if(meta[k]!==undefined&&meta[k]!==null&&String(meta[k]).trim())out[k]=smartText(meta[k]);}
 if(out.sourceUrl)out.sourceUrl=safeSourceUrl(out.sourceUrl);return out;}
const smartNavigation=/^(?:alternativas|responder|resolver|ver gabarito|ocultar gabarito|comentários?|gabarito comentado|estatísticas|favoritar|reportar erro|compartilhar|anunciar|questões relacionadas|próxima questão|questão anterior|ver comentários|resolução da questão)\s*[:.]?$/i;
function smartAnswer(s){
 const m=s.match(/^\s*(?:gabarito(?:\s+(?:oficial|definitivo|preliminar|correto))?|resposta(?:\s+correta)?|alternativa\s+correta)\s*[:\-–=]?\s*(?:letra\s+)?[\[(]?\s*(ANULAD[AO]|NUL[AO]|CANCELAD[AO]|CERTO|ERRADO|VERDADEIRO|FALSO|[ABCDEXVF]|\*)\s*[\])]?\s*(?:[.。;]|[-–—:]\s*.*)?\s*$/i);
 if(!m)return null;let v=m[1].toUpperCase();return normalizeKeyToken(v);
}
function smartAlt(s){
 let m=s.match(/^\s*(?:\(([A-E])\)|\[([A-E])\]|([A-E])\s*[.)\-–—:]|([A-E])(?=\s*$))\s*(.*)$/i);
 if(m)return {label:(m[1]||m[2]||m[3]||m[4]).toUpperCase(),content:m[5]||''};
 const tf=s.match(/^\s*(?:\(\s*\)\s*)?(certo|errado|verdadeiro|falso)\s*$/i);
 return tf?{label:/^(certo|verdadeiro)$/i.test(tf[1])?'A':'B',content:/^(certo|verdadeiro)$/i.test(tf[1])?'Certo':'Errado',tf:true}:null;
}
function smartStart(s){
 if(smartAnswer(s)||numberedAnswer(s))return null;
 let id=s.match(/^\s*Q\s*(\d{5,12})(?:\s*[-–:.)]?\s*(.*))?$/i);
 if(id)return {sourceRef:'Q'+id[1],rest:id[2]||'',explicit:true};
 let exp=s.match(/^\s*(?:quest[ãa]o|item|q\.)\s*(?:n(?:\.?[º°o.]|úmero)\s*)?(\d{1,6})(?:\s+de\s+\d{1,6})?\s*(?:[.)º°:\-–—]\s*)?(.*)$/i);
 if(exp)return {n:Number(exp[1]),rest:exp[2]||'',explicit:true};
 const mh=metadataHeader(s);if(mh)return {...mh,explicit:true};
 if(/^\d{1,6}\s*[-–—]\s*\d{1,6}(?:\b|$)/.test(s))return null;
 let m=s.match(/^\s*(\d{1,5})\s*[.)º°:\-–—]\s*(.*)$/);
 return m?{n:+m[1],rest:m[2]||'',explicit:false}:null;
}
function smartSplitLine(line){
 let s=smartText(line.text);
 if(!s)return [];
 if(/^(?:\(\s*\)\s*)?(?:certo|verdadeiro)\s*(?:[\/|]\s*)?(?:\(\s*\)\s*)?(?:errado|falso)$/i.test(s))return [{...line,text:'Certo'},{...line,text:'Errado'}];
 // Preserve normal citations; split inline options only on a coherent run
 // starting at A, or on a line beginning with an option and at least 2 labels.
 let hits=[...s.matchAll(/(?:^|\s)(?:\(([A-E])\)|\[([A-E])\]|([A-E])\s*[.)\-–—:])\s*/gi)];
 let labels=hits.map(m=>(m[1]||m[2]||m[3]).toUpperCase());
 const sequential=labels.length>=2&&labels.every((x,i)=>!i||x.charCodeAt(0)===labels[i-1].charCodeAt(0)+1);
 if(sequential&&(hits[0].index===0||labels[0]==='A'&&labels.length>=3)){
  let pieces=[],prefix=s.slice(0,hits[0].index).trim();
  if(prefix)pieces.push({...line,text:prefix});
  for(let i=0;i<hits.length;i++){const m=hits[i],content=s.slice(m.index+m[0].length,hits[i+1]?.index??s.length).trim();pieces.push({...line,text:labels[i]+') '+content})}
  return pieces;
 }
 return [{...line,text:s}];
}
const smartMetaLabels={ano:'year',banca:'board','orgao':'institution',cargo:'position',disciplina:'subject',materia:'subject',assunto:'topic',subassunto:'subtopic'};
function smartMetaLine(s){
 let matches=[...s.matchAll(/(?:^|\s)(Ano|Banca|[ÓO]rg[ãa]o|Cargo|Disciplina|Mat[ée]ria|Assunto|Subassunto)\s*:\s*/gi)];
 if(!matches.length||matches[0].index!==0)return null;
 let out={};for(let i=0;i<matches.length;i++){let m=matches[i],v=s.slice(m.index+m[0].length,matches[i+1]?.index??s.length).trim().replace(/[|;]+$/,'').trim(),k=smartMetaLabels[normalize(m[1])];if(k&&v&&v.length<=240)out[k]=k==='year'?(v.match(/\b(?:19|20)\d{2}\b/)?.[0]||''):v}
 return Object.keys(out).length?out:null;
}
function smartAssessment(q){
 let opts=q.alternatives?.filter(a=>String(a.content||'').trim())||[];
 return !!(String(q.statement||'').trim()&&opts.length>=2&&(!q.answer||q.answer==='X'||opts.some(a=>a.label===q.answer)));
}
function smartQuality(r){return {complete:r.questions.filter(smartAssessment).length,keys:r.questions.filter(q=>q.answer).length,low:r.questions.filter(q=>q.confidence==='low').length,options:r.questions.reduce((n,q)=>n+q.alternatives.filter(a=>a.content.trim()).length,0)}}
function parseAdaptiveQuestions(rawLines,metadata={},filename=''){
 const meta=smartMetadata(metadata),docInfo=inferDocumentInfo(rawLines,filename),fileHint=fileSection(filename);
 const lines=rawLines.flatMap(smartSplitLine),questions=[],key={},globalKeyLines=[];
 let current=null,active=null,comment=false,section=null,preamble={},raw=[],inTable=false,hadHeader=false;
 const starts=lines.map(l=>smartStart(l.text));
 function evidence(i){
  let labels=new Set(),tf=false;
  for(let j=i+1;j<Math.min(lines.length,i+100);j++){
   let text=lines[j].text,st=starts[j],a=smartAlt(text),ans=smartAnswer(text);
   if(st?.explicit||st&&!labels.size)break;
   if(st&&labels.size)break;
   if(a){labels.add(a.label);if(a.tf)tf=true}
   if(ans==='CERTO'||ans==='ERRADO')tf=true;
   if(labels.size>=2||tf&&meta.type==='TF')return true;
  }
  return labels.size>=2||tf;
 }
 function start(st,l){
  finish();const info={...preamble,...st?.info,...meta};
  current=qBase({...info,sourceRef:st?.sourceRef||info.sourceRef||'',number:st?.n||questions.length+1,statement:st?.rest||'',type:meta.type==='TF'?'TF':'MC',page:l?.page||1,endPage:l?.page||1,confidence:'low',sourceSection:section});
  active=null;comment=false;raw=[];preamble={};
 }
 function finish(){
  if(!current)return;
  current.statement=current.statement.trim();
  current.alternatives=current.alternatives.map(a=>({...a,content:a.content.trim()}));
  let present=current.alternatives.filter(a=>a.content);
  if(current._answer==='CERTO'||current._answer==='ERRADO'||present.length===2&&present.every(a=>/^(certo|errado)$/i.test(a.content)))current.type='TF';
  if(current.type==='TF'&&!present.length)current.alternatives=[{label:'A',content:'Certo'},{label:'B',content:'Errado'}];
  if(current.type==='TF'&&present.length>2)current.type='MC';
  current.answer=useKey(current,current._answer);
  delete current._answer;
  const n=current.alternatives.filter(a=>a.content).length;
  current.confidence=smartAssessment(current)&&(n>=4||current.type==='TF')?'high':'low';
  current._sourceText=raw.join('\n');
  if(current.statement||n||current.sourceRef)questions.push(current);
  current=null;active=null;comment=false;raw=[];
 }
 for(let i=0;i<lines.length;i++){
  const l=lines[i],s=l.text,st=starts[i];
  if(!s||smartNavigation.test(s)&&!keyHeader.test(s))continue;
  if(inTable){globalKeyLines.push(s);continue}
  const header=keyHeader.test(s);
  if(header){
   const next=lines[i+1]?.text||'',ans=smartAnswer('Gabarito: '+next);
   if(current&&ans&&/^(?:[ABCDEX]|CERTO|ERRADO|ANULAD[AO]|NUL[AO])$/i.test(next)){current._answer=ans;raw.push(s,next);i++;continue}
   const look=lines.slice(i+1,i+18).map(x=>x.text);
   if(Object.keys(keyFromText(look.join('\n'))).length>=2&&!(current&&smartAnswer('Gabarito: '+next))){
    finish();inTable=true;continue;
   }
  }
  // Global key can also be printed in the same line as the heading.
  if(/^gabarito\s*[:\-–]/i.test(s)&&Object.keys(keyFromText(s)).length>=1){finish();globalKeyLines.push(s);inTable=true;continue}
  if(smartNavigation.test(s))continue;
  let ans=smartAnswer(s);
  if(ans&&current){current._answer=ans;active=null;comment=false;raw.push(s);continue}
  const sec=detectSection(s);
  if(sec&&s.length<=85&&!st){
   if(current&&!current.statement.trim()&&!current.alternatives.some(a=>a.content)){section=sec;current.sourceSection=sec;if(!meta.subject&&sec.subject)current.subject=sec.subject;raw.push(s);continue}
   if(!current||current.alternatives.filter(a=>a.content).length>=2||s===s.toUpperCase()&&!current){finish();section=sec;continue}
  }
  let mi=smartMetaLine(s);
  if(mi){if(current&&!active&&!comment&&!current._answer){for(const [k,v] of Object.entries(mi))if(!meta[k]&&v)current[k]=v;raw.push(s)}else Object.assign(preamble,mi);continue}
  if(st&&(st.explicit||evidence(i)||meta.type==='TF'&&!current)){
   hadHeader=true;start(st,l);raw.push(s);continue;
  }
  if(!current){if(smartAlt(s)||!s)continue;start({rest:s},l);raw.push(s);continue}
  raw.push(s);current.endPage=l.page||current.page;
  const comm=s.match(/^(?:coment[áa]rio(?:s)?|explica[çc][ãa]o|justificativa|resolu[çc][ãa]o)\s*[:\-–]\s*(.*)$/i);
  if(comm){comment=true;active=null;current.explanation+=(current.explanation?'\n':'')+comm[1];continue}
  if(comment){current.explanation+=(current.explanation?'\n':'')+s;continue}
  const a=smartAlt(s);
  if(a){active=a.label;if(a.tf)current.type='TF';const target=current.alternatives.find(x=>x.label===active);if(target)target.content+=(target.content?'\n':'')+a.content;continue}
  if(active){const target=current.alternatives.find(x=>x.label===active);if(target)target.content+=(target.content?'\n':'')+s}
  else if(current._answer){current.explanation+=(current.explanation?'\n':'')+s}
  else current.statement+=(current.statement?'\n':'')+s;
 }
 finish();const keyReport=analyzeKeyText(globalKeyLines.join('\n'));Object.assign(key,keyReport.key);
 for(const q of questions){
  q.answer=useKey(q,key[q.number])||q.answer;
  if(q.confidence==='high'&&!q.answer)q.confidence='low';
  assignClassification(q,q.sourceSection,docInfo,fileHint);
 }
 // In pasted excerpts, avoid a false "question" consisting exclusively of a
 // preamble before the first numbered item. Keep explicit incomplete items.
 const filtered=hadHeader?questions.filter((q,i)=>i!==0||q.alternatives.some(a=>a.content)||q.sourceRef||/^\s*(?:quest[ãa]o|item|\d+\s*[.)])/i.test(q._sourceText)):questions;
 initialKeyIssues(filtered,keyReport);return {questions:filtered,key,keyReport,bodyLines:lines,docInfo,fileHint,adaptive:true};
}
function smartPreferAdaptive(lines,legacy,meta,filename){
 // Only run the alternative parser when there is positive evidence of a format
 // the old parser misses; never sacrifice an already well-formed large import.
 const count=legacy.questions.length;
 if(count>=130&&legacy.questions.filter(smartAssessment).length/count>.96)return legacy;
 const signals=lines.reduce((a,l)=>{const s=l.text.trim();if(/^Q\s*\d{5,12}\b/i.test(s))a.site++;if(/^[A-E]$/i.test(s))a.bare++;if(smartAnswer(s))a.answer++;if(/\([A-E]\)|[a-e]\)/.test(s)&&smartSplitLine(l).length>=3)a.inline++;return a},{site:0,bare:0,answer:0,inline:0});
 if(!count||signals.site||signals.bare>=2||signals.answer||signals.inline>=1){
  const candidate=parseAdaptiveQuestions(lines,meta,filename),a=smartQuality(candidate),b=smartQuality(legacy);
  if(a.complete>b.complete&&a.complete>=b.complete&&a.keys>=Math.min(b.keys,a.complete)||a.complete===b.complete&&a.keys>=b.keys&&(a.keys>b.keys||a.options>b.options)&&a.low<=b.low+2)return candidate;
 }
 return legacy;
}
function smartTextLines(text){return smartText(text).split('\n').map(text=>({text:text.trim(),page:1})).filter(x=>x.text)}
function smartParseText(text,meta={},filename='Texto colado'){
 const lines=smartTextLines(text);
 if(!lines.length)throw Error('Cole o texto de uma questão ou envie um arquivo.');
 const adaptive=parseAdaptiveQuestions(lines,meta,filename),legacy=parseQuestions(lines,smartMetadata(meta),filename);
 const a=smartQuality(adaptive),b=smartQuality(legacy);
 // Prefer the adaptive parser when it detects the same number of complete
 // questions and at least as many keys; its source references are richer.
 return a.complete>b.complete||a.complete===b.complete&&a.keys>=b.keys?adaptive:legacy;
}
const smartColKey=k=>normalize(k).replace(/[^a-z0-9]/g,'');
function smartColumns(o){return Object.fromEntries(Object.entries(o).map(([k,v])=>[smartColKey(k),v]))}
function smartGet(o,...names){for(const name of names){const k=smartColKey(name);if(Object.hasOwn(o,k)&&o[k]!==undefined&&o[k]!==null&&String(o[k]).trim()!=='')return o[k]}return ''}
function parseQuestionCsv(text){
 text=smartText(text);
 if(!text)return [];
 let header='',quoted=false;
 for(let c of text){if(c==='"')quoted=!quoted;if(c==='\n'&&!quoted)break;header+=c}
 const counts={';':0,',':0,'\t':0};quoted=false;
 for(const c of header){if(c==='"')quoted=!quoted;if(!quoted&&Object.hasOwn(counts,c))counts[c]++}
 const delimiter=Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0];if(!counts[delimiter])throw Error('CSV precisa de cabeçalho e separador (vírgula, ponto e vírgula ou tabulação).');
 let rows=[],row=[],cell='',inQuotes=false;
 for(let i=0;i<text.length;i++){
  const c=text[i];if(c==='"'){if(inQuotes&&text[i+1]==='"'){cell+='"';i++}else if(inQuotes||cell==='')inQuotes=!inQuotes;else cell+=c}
  else if(c===delimiter&&!inQuotes){row.push(cell);cell=''}
  else if(c==='\n'&&!inQuotes){row.push(cell);if(row.some(x=>x.trim()))rows.push(row);row=[];cell=''}
  else cell+=c;
 }
 if(inQuotes)throw Error('CSV com aspas não fechadas.');
 row.push(cell);if(row.some(x=>x.trim()))rows.push(row);
 const names=rows.shift();if(!names?.length)throw Error('CSV vazio.');
 if(new Set(names.map(smartColKey)).size!==names.length)throw Error('O CSV contém colunas duplicadas.');
 if(!names.some(n=>['enunciado','statement','questao','pergunta','question','texto'].includes(smartColKey(n))))throw Error('Cabeçalho CSV não possui coluna enunciado (ou statement).');
 return rows.map((values,i)=>{if(values.length!==names.length)throw Error('Linha '+(i+2)+' do CSV tem '+values.length+' colunas; esperadas '+names.length+'.');return Object.fromEntries(names.map((n,j)=>[n,values[j]]))});
}
function parseQuestionRecords(records,meta={},filename='Arquivo de questões'){
 const common=smartMetadata(meta);
 if(!Array.isArray(records)||!records.length||records.length>10000)throw Error('O arquivo precisa conter entre 1 e 10.000 questões.');
 const questions=records.map((raw,i)=>{
  if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Questão '+(i+1)+': registro deve ser um objeto.');
  const o=smartColumns(raw),g=(...keys)=>smartGet(o,...keys);
  let options=g('alternativas','alternatives','options','opcoes'),alt={};
  if(Array.isArray(options))options.slice(0,5).forEach((v,j)=>{if(v&&typeof v==='object'){const x=smartColumns(v),label=String(smartGet(x,'label','letra')||keys[j]).toUpperCase();if(keys.includes(label))alt[label]=smartText(smartGet(x,'content','texto','text','valor'))}else alt[keys[j]]=smartText(v)});
  else if(options&&typeof options==='object')for(const [k,v] of Object.entries(options)){const label=k.toUpperCase();if(keys.includes(label))alt[label]=smartText(v)}
  for(const k of keys){const v=g(k,'alternativa'+k,'opcao'+k);if(v!=='')alt[k]=smartText(v)}
  let rawAnswer=smartText(g('gabarito','answer','resposta','respostacorreta','correctanswer'));
  let type=/^(?:TF|CE|Certo\s*\/\s*Errado|verdadeiro\s*\/\s*falso)$/i.test(String(g('tipo','type')))||/^(?:CERTO|ERRADO|VERDADEIRO|FALSO)$/i.test(rawAnswer)||common.type==='TF'&&Object.keys(alt).length<=2?'TF':'MC';
  if(type==='TF'&&!Object.keys(alt).length)alt={A:'Certo',B:'Errado'};
  let info={subject:g('disciplina','materia','subject'),topic:g('assunto','topic'),subtopic:g('subassunto','subtopic'),board:g('banca','board'),year:g('ano','year'),institution:g('orgao','institution'),position:g('cargo','position'),difficulty:g('dificuldade','difficulty')};
  info=Object.fromEntries(Object.entries(info).filter(([,v])=>v!=='').map(([k,v])=>[k,smartText(v)]));
  const q=qBase({...info,...common,type,number:Number(g('numero','number'))||i+1,statement:smartText(g('enunciado','statement','questao','pergunta','question','texto')),alternatives:keys.map(label=>({label,content:alt[label]||''})),explanation:smartText(g('comentario','explicacao','justificativa','explanation')),sourceRef:smartText(g('sourceRef','referencia','idexterno','id')||common.sourceRef),sourceUrl:safeSourceUrl(g('sourceUrl','url','link','fonte')||common.sourceUrl),image:safeImg(g('image','imagem'))||null,page:1,endPage:1});
  if(type==='TF'&&q.alternatives.filter(x=>x.content).length>2)q.type='MC';
  const normalized=rawAnswer.replace(/^letra\s+/i,'').replace(/^\(([A-E])\)$/i,'$1');q.answer=useKey(q,/^VERDADEIRO$/i.test(normalized)?'CERTO':/^FALSO$/i.test(normalized)?'ERRADO':normalized);
  if(!q.answer&&rawAnswer){const matches=q.alternatives.filter(a=>a.content&&smartText(a.content)===rawAnswer);if(matches.length===1)q.answer=matches[0].label}
  q.confidence=smartAssessment(q)&&q.answer?'high':'low';q._sourceText=JSON.stringify(raw,null,2);
  assignClassification(q,null,{},fileSection(filename));return q;
 });
 return {questions,key:{},docInfo:{},fileHint:fileSection(filename)};
}
function smartParseFile(text,filename,meta={}){
 if(/\.json$/i.test(filename)||/^\s*[\[{]/.test(text)){
  let data;try{data=JSON.parse(text)}catch(e){if(/\.json$/i.test(filename))throw Error('JSON inválido: '+e.message)}
  if(data!==undefined){const records=Array.isArray(data)?data:data?.questions||data?.questoes||data?.['questões'];if(!Array.isArray(records))throw Error('JSON deve ser uma lista de questões ou um objeto com questions/questoes. Use o modelo do StudyQuest.');return parseQuestionRecords(records,meta,filename)}
 }
 if(/\.(?:csv|tsv)$/i.test(filename)||/^\s*(?:enunciado|statement|pergunta|numero|number)\s*[,;\t]/i.test(text))return parseQuestionRecords(parseQuestionCsv(text),meta,filename);
 return smartParseText(text,meta,filename);
}
// Deduplication deliberately preserves accents, punctuation, case and math;
// option order alone does not make an exact duplicate a new question.
const sqNormalizeExact=s=>smartText(s).replace(/\s+/g,' ');
function questionFingerprint(q){
 if(!q?.statement||!Array.isArray(q.alternatives))return '';
 const stem=sqNormalizeExact(q.statement),options=q.alternatives.map(a=>sqNormalizeExact(a.content)).filter(Boolean).sort();
 if(!stem||options.length<2)return '';
 // If the PDF might contain an unseen illustration, avoid automatic reuse.
 if(!q.image&&/\b(?:figura|imagem|gr[áa]fico|diagrama|mapa|tirinha|ilustra[çc][ãa]o|tabela|charge)\b/i.test(stem))return '';
 return JSON.stringify([q.type||'MC',stem,options,q.image||'']);
}
function questionAnswerIdentity(q){
 if(!q.answer)return '';
 if(q.answer==='X')return 'ANULADA';
 const contents=q.alternatives.filter(a=>a.label===q.answer);
 if(contents.length!==1)return '?'+q.answer;
 const value=sqNormalizeExact(contents[0].content);
 if(q.alternatives.filter(a=>sqNormalizeExact(a.content)===value).length!==1)return '?'+q.answer;
 return 'TEXT:'+value;
}
function planQuestionDuplicates(incoming,existing){
 let index=new Map(),items=[];
 const register=(q,where)=>{const f=questionFingerprint(q);if(f){if(!index.has(f))index.set(f,[]);index.get(f).push({q,...where})}};
 existing.forEach(q=>register(q,{existingId:q.id}));
 let exact=0,conflict=0;
 incoming.forEach((q,i)=>{
  let f=questionFingerprint(q),candidates=f?index.get(f)||[]:[],answer=questionAnswerIdentity(q);
  // Reuse only a question with an identical answer (mapping by option text).
  // An unanswered incoming question may reuse an already corrected version,
  // but a known incoming answer never replaces an unanswered existing item.
  let same=candidates.find(c=>questionAnswerIdentity(c.q)===answer||(!answer&&!!questionAnswerIdentity(c.q)));
  if(same){items.push({kind:same.existingId?'existing':'draft',id:same.existingId,index:same.draftIndex});exact++}
  else {items.push({kind:candidates.length?'conflict':'new'});if(candidates.length)conflict++;register(q,{draftIndex:i})}
 });
 if(typeof qualityNearImports==='function')qualityNearImports(incoming,existing,items);
 return {items,exact,conflict};
}
function updateDraftDiagnostics(){
 if(!draft||draft.busy)return;
 draft.duplicates=planQuestionDuplicates(draft.questions,S.questions);
 if(draft.reuseDuplicates===undefined)draft.reuseDuplicates=true;
}
function draftReviewReasons(q,d=draft,i=d?.questions.indexOf(q),numbers=null){
 const reasons=[];
 if(!smartAssessment(q))reasons.push('Enunciado, alternativas ou gabarito inválido');
 if(!q.answer)reasons.push('Sem gabarito');
 const opts=q.alternatives.filter(a=>a.content.trim()).map(a=>a.content.normalize('NFC').replace(/\s+/g,' ').trim().toLocaleLowerCase('pt-BR'));if(opts.length>1&&new Set(opts).size!==opts.length)reasons.push('Alternativas repetidas: confira texto, fórmulas ou imagem original.');
 if(q.keyIssue)reasons.push(q.keyIssue);
 if(!q.reviewed){
  if(d?.duplicates?.items[i]?.kind==='similar'||d?.batchSimilar?.[i])reasons.push('Texto muito semelhante a outra questão. Confira as diferenças. Os registros serão mantidos separados.');
  if(d?.sourceKind==='pdf'){
   const previous=d.questions[i-1];
   if(previous&&+q.number>+previous.number+1)reasons.push('Salto de numeração após a questão '+previous.number+'. Confira a página anterior.');
   if(q.type!=='TF'&&q.alternatives.some((a,j,all)=>!a.content.trim()&&all.slice(j+1).some(b=>b.content.trim())))reasons.push('Alternativa ausente entre as opções. Confira o PDF.');
   if(!q.image&&/\b(?:figura|gráfico|diagrama|tirinha|imagem|charge)\b/i.test(q.statement.replace(/\b(?:n[aã]o figura|figura como|imagem e semelhan[çc]a)\b/gi,'')))reasons.push('Possível figura não extraída. Confira o PDF original.');
  }
 }
 if(q.ocrIssue&&!q.reviewed)reasons.push(q.ocrIssue);
 if(q.requiresStatement&&!q.statement.trim())reasons.push('Enunciado ausente no documento original');
 if(!q.subject||!q.topic)reasons.push('Classificação incompleta');
 if(q.confidence==='low'&&!q.reviewed)reasons.push('Baixa confiança na extração');
 if(!q.reviewed&&(d?.duplicates?.items[i]?.kind==='conflict'||d?.batchConflicts?.[i]))reasons.push('Gabarito divergente ou questão repetida');
 if((numbers?numbers.get(q.number):d?.questions.filter(x=>x.number===q.number).length)>1)reasons.push('Numeração repetida');
 return reasons;
}
function draftNeedsReview(q){return draftReviewReasons(q).length>0}
function draftPendingIndices(d=draft){
 // Precompute repeated numbers once for large workbooks.
 if(!d?.questions)return [];
 const numbers=new Map();for(const q of d.questions)numbers.set(q.number,(numbers.get(q.number)||0)+1);
 return d.questions.flatMap((q,i)=>draftReviewReasons(q,d,i,numbers).length?[i]:[]);
}
function draftVisibleIndices(d=draft){return d.pendingOnly?draftPendingIndices(d):d.questions.map((_,i)=>i)}
function setDraftFilter(pending){applyDraftFields();draft.pendingOnly=pending;render()}
function nextDraftPending(){applyDraftFields();if(!draft)return;draft.pendingOnly=true;let indices=draftPendingIndices();if(!indices.length){render();return toast('Nenhuma questão pendente.')}jumpDraft(indices.find(i=>i>draft.idx)??indices[0])}
function moveDraft(step,review=false){
 applyDraftFields();if(!draft)return;const old=draft.idx;
 if(review){draft.questions[old].reviewed=true;updateDraftDiagnostics()}
 const indices=draftVisibleIndices();
 const next=step>0?indices.find(i=>i>old):indices.slice().reverse().find(i=>i<old);
 if(next!==undefined){draft.idx=next;draft.originalPage=draft.questions[next].page;render()}
 else render();
}
function dropIncompleteDraft(){
 applyDraftFields();if(!draft)return;let valid=draft.questions.filter(smartAssessment),count=draft.questions.length-valid.length;
 if(!count)return toast('Nenhuma questão estruturalmente incompleta.');
 if(!valid.length)return toast('Todas estão incompletas. Corrija pelo menos uma antes de remover.');
 if(!confirm('Excluir da importação '+count+' questão(ões) sem enunciado, alternativas ou gabarito válido? Elas não entrarão no caderno.'))return;
 draft.questions=valid;draft.idx=Math.min(draft.idx,valid.length-1);draft.originalPage=valid[draft.idx].page;updateDraftDiagnostics();render();
}
const IMPORT_TEXT_MAX=12*1024*1024, IMPORT_PDF_MAX=50*1024*1024;
function beginTextDraft(raw,name,meta={}){
 let result=smartParseFile(raw,name,meta);
 if(!result.questions.length)throw Error('Nenhuma questão detectada. Numere as questões e use A), B), C) … ou importe o modelo JSON/CSV.');
 if(result.questions.length>10000)throw Error('Divida em lotes de até 10.000 questões.');
 let key={...result.key};initialKeyIssues(result.questions,result.keyReport||result.key?._report);if(meta.manualKey)applyKeyReport(result.questions,key,analyzeKeyText(meta.manualKey),{manual:true});
 const ref=safeSourceUrl(meta.sourceUrl);
 for(let q of result.questions){if(!q.keyIssue)q.answer=useKey(q,key[q.number])||q.answer;if(ref&&!q.sourceUrl)q.sourceUrl=ref}
 draft={busy:false,questions:result.questions,key,idx:0,originalPage:1,pageCount:1,metadata:smartMetadata(meta),autoDocInfo:result.docInfo||{},fileHint:result.fileHint||null,name:meta.name||name.replace(/\.(?:txt|json|csv|tsv)$/i,''),file:{name,size:0},sourceKind:'text',sourceText:raw.slice(0,60000),sourceUrl:ref,warning:'Confira a origem, a classificação e o gabarito. O StudyQuest não inventa respostas.'};
 updateDraftDiagnostics();render();toast(result.questions.length+' questões encontradas. Revise antes de publicar.');
}
async function importTextOrFile(meta){
 if(draft?.busy||!dbOK)return toast('Aguarde ou verifique o armazenamento local.');
 const f=selectedQuestionFile;
 try{
  if(f&&f.size>IMPORT_TEXT_MAX)throw Error('Arquivo de texto acima de 12 MiB. Divida o material em lotes menores.');
  const raw=f?await f.text():String(meta.importText||'');
  if(new Blob([raw]).size>IMPORT_TEXT_MAX)throw Error('Texto acima de 12 MiB.');
  if(!raw.trim())throw Error('Cole questões ou escolha um arquivo TXT, JSON ou CSV.');
  beginTextDraft(raw,f?.name||'Questões importadas',meta);
 }catch(e){toast('Não foi possível importar: '+e.message)}
}
async function importDirectUrl(meta){
 if(draft?.busy||!dbOK)return toast('Aguarde ou verifique o armazenamento local.');
 const url=safeSourceUrl(meta.directUrl,true);
 if(!url)return toast('Informe um link direto HTTPS de um PDF, TXT, JSON ou CSV acessível.');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),90000);
 draft={busy:true,progress:0,status:'Baixando arquivo público…',questions:[],file:{name:url},name:meta.name||'Importação por link'};render();
 try{
  const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,cache:'no-store'});
  if(!response.ok)throw Error('O servidor retornou HTTP '+response.status+'.');
  if(response.url&&!safeSourceUrl(response.url,true))throw Error('Redirecionamento inseguro.');
  const contentType=(response.headers.get('content-type')||'').toLowerCase();
  const pathname=new URL(response.url||url).pathname;let name=decodeURIComponent(pathname.split('/').at(-1)||'questoes');
  if(contentType.includes('text/html')||/\.html?$/i.test(name))throw Error('Este link abre uma página web, não um arquivo direto. Copie as questões para Texto e arquivos, ou baixe o PDF e envie como arquivo.');
  const length=Number(response.headers.get('content-length'))||0;
  if(length>IMPORT_PDF_MAX)throw Error('Arquivo acima do limite de 50 MiB.');
  let chunks=[],received=0;
  if(response.body?.getReader){const reader=response.body.getReader();try{for(;;){const x=await reader.read();if(x.done)break;received+=x.value.byteLength;if(received>IMPORT_PDF_MAX){await reader.cancel();throw Error('Arquivo acima de 50 MiB.')}chunks.push(x.value);const bar=$('#import-progress');if(bar&&length)bar.style.width=pct(received,length)+'%';const p=$('#import-progress-text');if(p)p.textContent=(received/1048576).toFixed(1)+' MiB recebidos';}}finally{reader.releaseLock()}}
  else{const b=await response.arrayBuffer();received=b.byteLength;if(received>IMPORT_PDF_MAX)throw Error('Arquivo acima de 50 MiB.');chunks=[b]}
  const blob=new Blob(chunks,{type:contentType||'application/octet-stream'}),head=await blob.slice(0,1024).text();
  if(head.includes('%PDF-')){
   if(!/\.pdf$/i.test(name))name+='.pdf';
   selectedPdfFile=new File([blob],name,{type:'application/pdf'});selectedKeyFile=null;draft=null;
   await parseImport({...meta,sourceUrl:url});return;
  }
  if(blob.size>IMPORT_TEXT_MAX)throw Error('Arquivo de texto acima de 12 MiB.');
  if(/^\s*<(?:!doctype|html|head|body)/i.test(head))throw Error('O link abre uma página HTML. Copie as questões manualmente.');
  if(!/\.(?:json|csv|tsv|txt)$/i.test(name)){if(contentType.includes('json'))name+='.json';else if(contentType.includes('csv'))name+='.csv';else if(contentType.includes('text/plain'))name+='.txt';else throw Error('Formato não reconhecido. Utilize um link direto PDF, TXT, JSON ou CSV.')}
  draft=null;beginTextDraft(await blob.text(),name,{...meta,sourceUrl:url});
 }catch(e){draft=null;render();toast(e instanceof TypeError?'O site bloqueou o acesso direto (CORS) ou está sem conexão. Baixe o arquivo e importe localmente.':e.name==='AbortError'?'O download demorou demais. Tente baixar o arquivo manualmente.':e.message)}
 finally{clearTimeout(timer)}
}
function searchOnlineQuestions(){
 const query=String($('#internet-query')?.value||'').trim();if(!query)return toast('Digite o concurso, banca ou assunto que quer pesquisar.');
 window.open('https://www.google.com/search?q='+encodeURIComponent(query+' questões prova concurso filetype:pdf'),'_blank','noopener,noreferrer');
}
function exportQuestionPack(){
 const list=filterQuestions(filters);if(!list.length)return toast('Nenhuma questão nos filtros atuais.');
 if(!confirm('Exportar '+list.length+' questão(ões) filtradas com gabaritos e comentários, sem seu histórico e anotações? Respeite os direitos de uso do conteúdo.'))return;
 const fields=['number','statement','alternatives','answer','type','subject','topic','subtopic','board','year','institution','position','difficulty','explanation','sourceRef','sourceUrl','image'];
 const questions=list.map(q=>Object.fromEntries(fields.filter(k=>q[k]!==undefined&&q[k]!==null).map(k=>[k,q[k]])));
 fileDownload(new Blob([JSON.stringify({format:'studyquest-questions',version:1,questions},null,2)],{type:'application/json'}),'StudyQuest-questoes-'+day()+'.json');toast('Pacote de questões exportado.');
}
function downloadQuestionTemplate(format){
 const sample={number:1,statement:'Qual é o resultado de 2 + 2?',alternatives:[{label:'A',content:'3'},{label:'B',content:'4'},{label:'C',content:'5'},{label:'D',content:'6'},{label:'E',content:'7'}],answer:'B',subject:'Matemática',topic:'Operações básicas',board:'Autoral',explanation:'2 + 2 = 4.'};
 if(format==='json')fileDownload(new Blob([JSON.stringify({format:'studyquest-questions',version:1,questions:[sample]},null,2)],{type:'application/json'}),'StudyQuest-modelo.json');
 else fileDownload(new Blob(['\ufeffnumero;enunciado;A;B;C;D;E;gabarito;disciplina;assunto;banca;ano;orgao;cargo;comentario;fonte\n1;"Qual é o resultado de 2 + 2?";3;4;5;6;7;B;Matemática;Operações básicas;Autoral;;;;"2 + 2 = 4.";\n'],{type:'text/csv;charset=utf-8'}),'StudyQuest-modelo.csv');
}
