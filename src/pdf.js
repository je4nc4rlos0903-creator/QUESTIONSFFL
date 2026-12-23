let pdfLibPromise, workerUrl, draft=null, selectedPdfFile=null, selectedKeyFile=null;
async function pdfLib(){if(!pdfLibPromise){pdfLibPromise=(async()=>{const moduleUrl=URL.createObjectURL(new Blob([b64toBytes(PDF_MODULE)],{type:'text/javascript'}));workerUrl=URL.createObjectURL(new Blob([b64toBytes(PDF_WORKER)],{type:'text/javascript'}));const lib=await import(moduleUrl);lib.GlobalWorkerOptions.workerSrc=workerUrl;return lib})();}return pdfLibPromise}
async function loadPDF(blob){const lib=await pdfLib();return lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),useSystemFonts:true,useWasm:false,isEvalSupported:false,enableXfa:false,useWorkerFetch:false}).promise}
function rowLines(items){let rows=[];const ts=items.filter(o=>o.str?.trim()&&!(/^licenciado para\b/i.test(o.str.trim())|| (Math.abs(o.transform[1])>Math.abs(o.transform[0])*.25&&/protegido por|licenciado para/i.test(o.str)))).map(o=>({text:o.str,x:o.transform[4],y:o.transform[5],w:o.width||0,h:Math.abs(o.transform[3])||10})).sort((a,b)=>b.y-a.y||a.x-b.x);
for(const t of ts){let row=rows.at(-1);if(!row||Math.abs(row.y-t.y)>Math.max(2,Math.min(4,t.h*.25))){row={y:t.y,items:[],h:t.h};rows.push(row)}row.items.push(t)}
return rows}
// Recognize common exam labels, including "001 Instituto AOCP / ... / 2024"
// and numbered authorial blocks without a punctuation mark.
const qStart=/^(?:quest(?:[ãa]o|ão|ao)\s*(?:n[º°o.]?\s*)?(\d{1,4})\s*(?:[.)º°:\-–—]\s*)?(.*)|(?:q(?:uest)?\.?\s*)?(\d{1,4})\s*[.)º°:\-–—]\s*(.*))$/i;
const altStart=/^\s*(?:\(([ABCDE])\)|\[([ABCDE])\]|([ABCDE])\s*[.)\-–—:])\s*(.*)$/i;
const bareNum=/^\s*(\d{1,4})\s*$/;
function metadataHeader(text){
  // This is source metadata, not part of the question's statement.
  const m=text.match(/^(\d{1,4})\s+(?:(?:[\[(])\s*)?((?:Instituto\s+AOCP|AOCP|Cebraspe|CESPE|FGV|FCC|Vunesp|IBFC|Consulplan|Quadrix|IADES|IDECAN|Fundatec|Instituto\s+[^/]{1,45})(?:\s*[\])])?)\s*\/\s*(.+?)\s*\/\s*((?:19|20)\d{2})(?:\b.*)?$/i);
  if(m)return {n:Number(m[1]),rest:'',info:{board:m[2].replace(/[\])]/g,'').trim(),institution:m[3].trim(),year:m[4]}};
  const author=text.match(/^(\d{1,4})\s+(?:quest[ãa]o\s+autoral|quest[ãa]o\s+in[ée]dita|autoral|in[ée]dita)(?:\s+in[ée]dita)?\s*$/i);
  if(author)return {n:Number(author[1]),rest:'',info:{board:'Autoral'}};
  // Some exercise booklets place arbitrary board/year tags in a number header.
  const other=text.match(/^(\d{1,4})\s+(.+?)\s*\/\s*(.+?)\s*\/\s*((?:19|20)\d{2})\b(?:.*)$/);
  if(other&&other[2].length<50&&other[3].length<100&&/^(?:banca\s+|instituto\s+|[A-ZÁÉÍÓÚÇ]{2,12}$)/i.test(other[2]))return {n:Number(other[1]),rest:'',info:{board:other[2],institution:other[3],year:other[4]}};
  return null;
}
function recognizeStart(line){
  const header=metadataHeader(line);if(header)return header;
  // "01–60 Questões ..." is a range in the index, not a question.
  if(/^\d{1,4}\s*[-–—]\s*\d{1,4}(?:\s|$)/.test(line))return null;
  let m=line.match(qStart);return m?{n:Number(m[1]||m[3]),rest:(m[2]||m[4]||'').trim()}:null;
}
function joinItems(items){let out='',right=-Infinity;for(let item of [...items].sort((a,b)=>a.x-b.x)){if(out&&item.x-right>Math.max(1,item.h*.11)&&!out.endsWith(' ')&&!item.text.startsWith(' '))out+=' ';out+=item.text;right=Math.max(right,item.x+item.w)}return out.replace(/\s+/g,' ').trim()}
function pageLines(items,width,page,height=842){const rows=rowLines(items.filter(o=>!(o.str&&/^\d{1,4}$/.test(o.str.trim())&&Math.abs(Number(o.str.trim())-page)<=5&&o.transform[5]<height*.15&&(o.transform[4]<width*.085||o.transform[4]>width*.90)&&!items.some(a=>/^[A-E]$/i.test(a.str?.trim())&&Math.abs(a.transform[5]-o.transform[5])<=3&&a.transform[4]>o.transform[4]&&a.transform[4]-o.transform[4]<width*.15))));let anchors=[];for(let r of rows){let seq=[...r.items].sort((a,b)=>a.x-b.x);for(let i=0;i<seq.length;i++){if(recognizeStart(seq[i].text.trim())||(/^quest[ãa]o$/i.test(seq[i].text.trim())&&seq[i+1]&&bareNum.test(seq[i+1].text)))anchors.push(seq[i].x)}}
let left=anchors.filter(x=>x<width*.35),right=anchors.filter(x=>x>width*.47&&x<width*.8),split=left.length>=1&&right.length>=1;
 // Text-heavy continuation pages can have no numbered anchors on one side.
 // Detect two aligned text columns, unless many text runs cross the gutter.
 if(!split&&rows.length>=12){
  let mid=width*.5,lc=0,rc=0,cross=0;
  for(let r of rows){let a=r.items.filter(t=>t.text.trim().length>=4);if(a.some(t=>t.x<width*.35))lc++;if(a.some(t=>t.x>=mid&&t.x<width*.65))rc++;if(a.some(t=>t.x<mid-12&&t.x+t.w>mid+12))cross++}
  split=lc>=6&&rc>=6&&cross<=Math.max(2,rows.length*.075);
 }
let groups=split?[rows.map(r=>({...r,items:r.items.filter(t=>t.x<width*.5)})),rows.map(r=>({...r,items:r.items.filter(t=>t.x>=width*.5)}))]:[rows];
let result=[];for(let group of groups){for(let r of group){if(!r.items.length)continue;let text=joinItems(r.items);if(text){
 let x=Math.min(...r.items.map(t=>t.x)),prev=result.at(-1);
 // A superscript/shifted marker near a footer can be emitted on its own
 // baseline while its text is 3–5 points higher. Restore reading order.
 if(prev&&prev.page===page&&prev.y>r.y&&prev.y-r.y<=5.7&&prev.x>x+5&&/^(?:\d{1,4}[.)]|[A-E][.)])$/i.test(text)){
   prev.text=text+' '+prev.text;prev.x=x;
 }else result.push({text,page,y:r.y,x,width,height,split})
}}}
return result}
async function extractPDF(pdf,progress=()=>{}){let lines=[],pages=[],withText=0;for(let p=1;p<=pdf.numPages;p++){let page=await pdf.getPage(p),view=page.getViewport({scale:1}),content=await page.getTextContent();let l=pageLines(content.items,view.width,p,view.height);pages.push(l);lines.push(...l);if(l.some(x=>x.text.length>5))withText++;progress(p,pdf.numPages);page.cleanup()}return {lines,pages,withText}}
const keyHeader=/^(?:gabarito(?:\s+(?:(?:oficial|preliminar|definitivo|comentado|final|provis[óo]rio)(?:\s+(?:oficial|preliminar|definitivo|comentado|final))?|de\s+respostas|(?:e|com)\s+fundamentos?(?:\s+constitucional)?))?|respostas(?:\s+(?:corretas|oficiais))?)\s*[:\-–]?\s*$/i;
const keyHeaderLoose=/^\s*(?:gabarito|respostas corretas)(?:\s|[:\-–]|$)/i;
const answerSheet=/^(?:folha|cart[ãa]o|grade)\s+(?:de\s+)?respostas\s*$/i;
const sectionTitle=/^quest[õo]es\s+(?:adaptadas|in[ée]ditas|autorais|objetivas|comentadas)\s*$/i;
const navFooter=/^in[íi]cio\s+quest[õo]es\s+(?:folha|cart[ãa]o)\s+de\s+respostas\s+gabarito(?:\s+resumo e fontes)?(?:\s+\d+)?$/i;
function edgeSignature(l){
 if(!Number.isFinite(l.y)||!Number.isFinite(l.height)||!(l.y<l.height*.095||l.y>l.height*.91)||recognizeStart(l.text)||altStart.test(l.text)||keyHeader.test(l.text)||answerSheet.test(l.text))return '';
 return normalize(l.text).replace(/\d+/g,'#').replace(/\s+/g,' ').trim();
}
function cleanPdfLines(lines){
 const edges=new Map();
 for(const l of lines){let sig=edgeSignature(l);if(sig){if(!edges.has(sig))edges.set(sig,new Set());edges.get(sig).add(l.page)}}
 return lines.filter(l=>{let s=l.text.trim();if(!s||navFooter.test(s)||sectionTitle.test(s)||/^(p[áa]gina|folha)\s*\d+(?:\s*de\s*\d+)?$/i.test(s)||/^\d+\s*\/\s*\d+$/.test(s))return false;let sig=edgeSignature(l);return !sig||(edges.get(sig)?.size||0)<2});
}
function keyFromText(text){let out={};let lines=String(text||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
for(let i=0;i<lines.length;i++){let line=lines[i].replace(keyHeaderLoose,'').trim();let m;let re=/(?:^|[\s,;|])(?:quest(?:[ãa]o)?\s*)?(\d{1,4})\s*(?:[.\-–—:=)]\s*)?(ANULAD[AO]|ANUL\.?|NUL[AO]|CERTO|ERRADO|[ABCDEX])(?=$|[\s,;|.)])/gi;while((m=re.exec(line))!==null){let v=m[2].trim().toUpperCase();if(v)out[Number(m[1])]=/^(?:ANUL|NUL)/.test(v)?'X':v}
let cols=line.split(/[\s|;,]+/).filter(Boolean),next=lines[i+1]?.split(/[\s|;,]+/).filter(Boolean);if(cols.length===1&&/^\d{1,4}$/.test(cols[0])&&next?.length===1&&/^(?:[ABCDEX]|CERTO|ERRADO|ANULAD[AO])$/i.test(next[0])){out[Number(cols[0])]=/^anul/i.test(next[0])?'X':next[0].toUpperCase();i++;continue}if(cols.length>1&&cols.every(x=>/^\d{1,4}$/.test(x))&&next?.length===cols.length&&next.every(x=>/^(?:[ABCDEX]|CERTO|ERRADO|ANULAD[AO])$/i.test(x))){cols.forEach((n,j)=>out[Number(n)]=/^anul/i.test(next[j])?'X':next[j].toUpperCase());i++}}
return out}
// Tables with "Nº Letra Fundamento" can have multiple question columns.
// Capture source references from each cell without inventing explanations.
function keyReferences(lines){
 let refs={};if(!lines.some(s=>/fundamentos?/i.test(s)))return refs;
 for(let s of lines){
   if(!/^\s*\d{1,4}\s+[ABCDE]\b/i.test(s))continue;
   let matches=[...s.matchAll(/(?:^|\s)(\d{1,4})\s+([ABCDE])(?=\s|$)/g)];
   for(let i=0;i<matches.length;i++){let m=matches[i],start=m.index+m[0].length,end=matches[i+1]?.index??s.length,ref=s.slice(start,end).trim();if(ref&&!/^(?:\d+|[ABCDE])$/.test(ref))refs[Number(m[1])]=ref;}
 }
 return refs;
}
function useKey(q,v){if(!v)return null;v=String(v).toUpperCase().trim();if(v==='X'||/^(?:ANUL|NUL)/.test(v))return 'X';if(q.type==='TF'){if(v==='CERTO'||v==='C')return 'A';if(v==='ERRADO'||v==='E')return 'B';if(v==='A'||v==='B')return v;return null}return keys.includes(v)&&q.alternatives.some(a=>a.label===v&&a.content.trim())?v:null}
function parseQuestionsStandard(lines,metadata={},filename=''){
 let questions=[],current=null,active=null,keyLines=[],inKey=false,bodyLines=[];
 const sectioned=annotateSections(lines);
 const docInfo=inferDocumentInfo(lines,filename);
 const fileHint=fileSection(filename);
 let clean=cleanPdfLines(sectioned);
 // A blank answer sheet is not a list of questions or a gabarito.
 const blankPages=new Set(clean.filter(l=>answerSheet.test(l.text)).map(l=>l.page));
 const maxPage=clean.reduce((m,l)=>Math.max(m,l.page),1);
 for(let line of clean){
   if(keyHeader.test(line.text)||(/^gabarito\s*[:\-]/i.test(line.text)&&line.page>=maxPage-1)){inKey=true;keyLines.push(line.text);continue}
   if(inKey){keyLines.push(line.text);continue}
   if(blankPages.has(line.page)||line.sectionHeading)continue;
   bodyLines.push(line);
 }
 function finish(){if(!current)return;current.statement=current.statement.trim();current.alternatives=current.alternatives.map(a=>({...a,content:a.content.trim()}));const present=current.alternatives.filter(a=>a.content);if(present.length===2&&present.every(a=>/^(certo|errado)$/i.test(a.content))){current.type='TF'}else if(current.type==='TF'&&!present.length){current.alternatives=[{label:'A',content:'Certo'},{label:'B',content:'Errado'}]}else if(current.type==='TF'&&present.length>2){current.type='MC'}
 current.confidence=current.statement.length>=8&&(current.type==='TF'||current.alternatives.filter(a=>a.content).length>=4)?'high':'low';questions.push(current);current=null;active=null}
 const linesToProcess=[];
 for(let ln of bodyLines){
   const text=ln.text.trim();if(!text)continue;
   // Split inline alternatives only when there are several markers or a marker
   // at the beginning. A legal citation like "art. 5º, alínea A)" is not an option.
   let found=[...text.matchAll(/(?:^|\s)(?:\([ABCDE]\)|\[[ABCDE]\]|[ABCDE][.)])(?=\s|$)/g)];
   let pieces=found.length>=2?text.split(/\s+(?=\([ABCDE]\)\s*|\[[ABCDE]\]\s*|[ABCDE][.)]\s+)/g):[text];
   for(let piece of pieces)linesToProcess.push({...ln,text:piece});
 }
 for(let i=0;i<linesToProcess.length;i++){
   let l=linesToProcess[i],s=l.text;
   let start=recognizeStart(s);
   // Number on its own line, or padded number followed by an enunciado.
   if(!start&&bareNum.test(s)&&(!current||active||current.statement.length>15)){
     const n=Number(s),next=linesToProcess[i+1];if(next&&next.page===l.page&&next.text.length>=8&&n>0&&(!current||n===Number(current.number)+1))start={n,rest:''}
   }
   if(!start){let m=s.match(/^(0\d{1,3})\s+([^\d\s].{7,})$/);if(m&&(!current||Number(m[1])===Number(current.number)+1)&&!(/^(?:quest[õo]es|gabarito|folha de respostas)\b/i.test(m[2]))&&linesToProcess.slice(i+1,i+12).some(x=>altStart.test(x.text)))start={n:Number(m[1]),rest:m[2]};}
   if(start&&start.n>0&&start.n<10000){
     let plausible=!current||active||!current.statement||start.n===Number(current.number)+1||/^quest/i.test(s)||start.info;
     if(plausible){
       finish();
       let info={...(start.info||{})};for(let k of Object.keys(info))if(metadata[k])delete info[k];
       current=qBase({...metadata,...info,sourceSection:l.sectionContext||null,number:start.n,statement:start.rest,page:l.page,endPage:l.page,confidence:'low',type:metadata.type==='TF'?'TF':'MC'});active=null;continue
     }
   }
   if(!current)continue;current.endPage=l.page;let a=s.match(altStart);if(a){let label=(a[1]||a[2]||a[3]).toUpperCase(),content=a[4]||'';active=label;let alt=current.alternatives.find(x=>x.label===label);if(alt)alt.content+=(alt.content?'\n':'')+content;continue}
   if(/^(?:\(\s*\)\s*)?(certo|errado)\s*$/i.test(s)){current.type='TF';let label=/certo/i.test(s)?'A':'B';current.alternatives.find(a=>a.label===label).content=label==='A'?'Certo':'Errado';active=label;continue}
   if(active){const alt=current.alternatives.find(a=>a.label===active);if(alt)alt.content+=(alt.content?'\n':'')+s}else current.statement+=(current.statement?'\n':'')+s;
 }
 finish();
 let key=keyFromText(keyLines.join('\n')),references=keyReferences(keyLines);
 for(let q of questions){q.answer=useKey(q,key[q.number]);if(references[q.number]&&q.answer&&!q.explanation)q.explanation='Fundamento indicado no gabarito do PDF: '+references[q.number];assignClassification(q,q.sourceSection,docInfo,fileHint);}
 return {questions,key,bodyLines,docInfo,fileHint}
}
// Long workbooks: verify numbered question starts against option evidence,
// preserve interleaved comments, and distinguish answer-only tables from questions.
function numberedAnswer(s){
 const m=s.match(/^\s*(\d{1,4})\s*[.)\-–:]?\s*(?:resposta|gabarito)\s*[:.\-–]?\s*(ANULAD[AO]|NUL[AO]|CERTO|ERRADO|[ABCDEX])\b\s*(.*)$/i);
 return m?{n:+m[1],v:/^(?:anul|nul)/i.test(m[2])?'X':m[2].toUpperCase(),tail:m[3]}:null;
}
function longStart(s){
 if(numberedAnswer(s)||/^\d[.,]\d{3}\s+exerc[ií]cios/i.test(s))return null;
 // Some PDFs place the printed page number immediately before a question.
 let m=s.match(/^\s*\d{1,3}\s+(\d{2,4})\s*[.)]\s*(.*)$/);
 if(m)return {n:+m[1],rest:m[2],noisy:true};
 m=s.match(/^\s*(\d{1,4})\s*[.)]\s*(.*)$/);
 return m?{n:+m[1],rest:m[2]}:metadataHeader(s)||(/^quest[ãa]o\s/i.test(s)?recognizeStart(s):null);
}
function longOptionPieces(s){
 const first=s.match(altStart);if(!first)return [{text:s}];
 const marker=first[1]?'paren':first[2]?'bracket':s.match(/^\s*[A-E]\s*([.)\-–—:])/i)?.[1];
 let re=marker==='paren'?/(?:^|\s)\(([A-E])\)\s*/gi:marker==='bracket'?/(?:^|\s)\[([A-E])\]\s*/gi:marker===')'?/(?:^|\s)([A-E])\)\s*/gi:marker==='.'?/(?:^|\s)([A-E])\.\s*/gi:null;
 if(!re)return [{label:(first[1]||first[2]||first[3]).toUpperCase(),text:first[4]||''}];
 let hits=[...s.matchAll(re)],seen=new Set(),chosen=[];
 for(let m of hits){let label=m[1].toUpperCase();if(seen.has(label))continue;seen.add(label);chosen.push(m)}
 return chosen.map((m,i)=>({label:m[1].toUpperCase(),text:s.slice(m.index+m[0].length,chosen[i+1]?.index??s.length).trim()}));
}
function rangeInstruction(s){
 let m=s.match(/^(?:\(?BASE\s+PARA\s+QUEST[ÕO]ES|QUEST[ÕO]ES|(?:nas|para\s+as|responda\s+às|responda\s+as)\s+quest[õo]es(?:\s+de)?(?:\s+n(?:[º°o.]|[úu]meros?)?)?)\s*(\d{1,4})\s*(?:a|até|[-–—])\s*(\d{1,4})\b/i);
 return m?{from:+m[1],to:+m[2]}:null;
}
function isLongWorkbook(lines){
 let n=0,a=0;
 for(let l of lines){if(numberedAnswer(l.text))a++;else if(longStart(l.text))n++;if(a>=3||n>=130)return true}
 return false;
}
function parseLongQuestions(lines,metadata={},filename=''){
 const docInfo=inferDocumentInfo(lines,filename),fileHint=fileSection(filename);
 const cleaned=cleanPdfLines(lines).filter(l=>!/^\d[.,]\d{3}\s+exerc[ií]cios/i.test(l.text)&&!/^licenciado para\b/i.test(l.text)&&!(/^\d{1,4}$/.test(l.text)&&l.y<l.height*.10));
 const key={},comments={},questions=[],keyLines=[];
 let firstTable=-1,section=null,passage=null,shared=null,current=null,active=null,last=0,comment=null,inAnswers=false;
 const hasInterleaved=cleaned.some(l=>numberedAnswer(l.text));
 // A final table is recognized independently of numbered answer paragraphs.
 for(let i=0;i<cleaned.length;i++){
  let s=cleaned[i].text;if(!keyHeader.test(s)||/^respostas/i.test(s))continue;
  let scan=cleaned.slice(i+1,i+25).map(l=>l.text).join('\n');
  if(Object.keys(keyFromText(scan)).length>=5&&!cleaned.slice(i+1,i+12).some(l=>numberedAnswer(l.text))){firstTable=i;break}
 }
 if(firstTable>=0){keyLines.push(...cleaned.slice(firstTable+1).map(l=>l.text));Object.assign(key,keyFromText(keyLines.join('\n')))}
 for(let l of cleaned){let a=numberedAnswer(l.text);if(a)key[a.n]=a.v}
 const lastIndex=firstTable>=0?firstTable:cleaned.length;
 const starts=cleaned.map(l=>longStart(l.text));
 function evidence(i,n){
  const labels=new Set();let first=-1;
  for(let j=i+1;j<Math.min(lastIndex,i+100);j++){
   let s=cleaned[j].text,a=starts[j];
   if(numberedAnswer(s)||keyHeader.test(s)||(/^TEXTO\s+\d+/i.test(s)&&j>i+1))break;
   if(a&&a.n!==n&&a.n>=last+1&&a.n<=n+4&&!labels.size)break;
   for(let p of longOptionPieces(s))if(p.label){if(first<0)first=j;labels.add(p.label)}
   if(labels.size>=2)return true;
   if(a&&a.n===n+1&&first>=0)break;
  }
  return false;
 }
 function finish(){
  if(!current)return;
  current.statement=current.statement.trim();current.alternatives=current.alternatives.map(a=>({...a,content:a.content.trim()}));
  if(shared&&current.number>=shared.from&&current.number<=shared.to&&shared.text.trim())current.statement=shared.text.trim()+(current.statement?'\n\n'+current.statement:'');
  if(!current.statement)current.requiresStatement=true;
  const present=current.alternatives.filter(a=>a.content);
  if(present.length===2&&present.every(a=>/^(certo|errado)$/i.test(a.content)))current.type='TF';
  current.confidence=current.statement.length>=8&&present.length>=4?'high':'low';
  questions.push(current);current=null;active=null;
 }
 function flushComment(){if(comment){comments[comment.n]=(comments[comment.n]||'')+(comments[comment.n]?'\n':'')+comment.text.trim();comment=null}}
 function append(s,l){
  if(!current)return;
  current.endPage=l.page;
  if(active){let a=current.alternatives.find(x=>x.label===active);if(a)a.content+=(a.content?'\n':'')+s}
  else current.statement+=(current.statement?'\n':'')+s;
 }
 for(let i=0;i<lastIndex;i++){
  let l=cleaned[i],s=l.text.trim(),a=numberedAnswer(s),st=starts[i],ri=rangeInstruction(s);
  if(a){finish();flushComment();passage=null;inAnswers=true;comment={n:a.n,text:a.tail.replace(/^coment[áa]rio\s*:\s*/i,'')};continue}
  if(keyHeader.test(s)){finish();flushComment();inAnswers=true;continue}
  // Short, source-labelled, all-uppercase discipline headings.
  let following=cleaned[i+1]?.text||'';
  if(/^DIREITOS HUMANOS E$/i.test(s)&&/^LEGISLA[CÇ][ÃA]O EXTRAVAGANTE$/i.test(following)){
   finish();flushComment();section={subject:'Direitos Humanos',label:s+' '+following};inAnswers=false;passage=null;i++;continue;
  }
  if(s===s.toUpperCase()&&/^(?:DOS CRIMES NO ESTATUTO|LEI(?: ESTADUAL)? (?:N[.º°O]?\s*)?\d|S[ÚU]MULAS, JURISPRUD[ÊE]NCIA)/i.test(s)&&!st){
   finish();flushComment();section={subject:'Legislação Extravagante',label:s,topic:s};inAnswers=false;passage=null;continue;
  }
  let sec=detectSection(s);
  if(sec&&s===s.toUpperCase()&&!altStart.test(s)&&!st){finish();flushComment();section=sec;inAnswers=false;passage=null;continue}
  if(/^TEXTO\s+\d{1,4}\s*[:.]?$/i.test(s)){
   finish();flushComment();inAnswers=false;passage={text:s,from:null,to:null};continue;
  }
  if(ri){
   if(ri.to>=ri.from&&ri.to-ri.from<=200&&ri.to>=last+1){
    finish();flushComment();inAnswers=false;
    if(passage&&/^\(?BASE/i.test(s)){passage.from=ri.from;passage.to=ri.to;continue}
    if(passage&&/^QUEST[ÕO]ES/i.test(s)){shared={from:ri.from,to:ri.to,text:passage.text};passage=null;continue}
    if(!/^QUEST[ÕO]ES\s+\d/i.test(s)){passage={...ri,text:s};continue}
    if(passage){shared={...ri,text:passage.text};passage=null}
    continue;
   }
  }
  let expected=last+1,valid=st&&st.n>last&&st.n<=expected+(last?12:4)&&(!st.noisy||st.n===expected)&&!(/^(?:resposta|coment[áa]rio)\b/i.test(st.rest))&&evidence(i,st.n);
  if(valid){
   finish();flushComment();inAnswers=false;
   if(passage){if(passage.from!==null&&passage.from!==undefined)shared={from:passage.from,to:passage.to,text:passage.text};passage=null}
   let info={...(st.info||{})};for(let k of Object.keys(info))if(metadata[k])delete info[k];
   current=qBase({...metadata,...info,sourceSection:section,number:st.n,statement:st.rest,page:l.page,endPage:l.page,confidence:'low',type:metadata.type==='TF'?'TF':'MC'});
   last=st.n;continue;
  }
  if(passage){passage.text+=(passage.text?'\n':'')+s;continue}
  if(inAnswers){if(comment)comment.text+=(comment.text?'\n':'')+s.replace(/^coment[áa]rio\s*:\s*/i,'');continue}
  if(!current)continue;
  let pieces=longOptionPieces(s);
  if(pieces.some(p=>p.label)){
   if(hasInterleaved&&pieces[0].label==='A'&&current.alternatives.every(x=>x.content.trim())&&active==='E'&&l.page>current.page){finish();continue}
   current.endPage=l.page;for(let p of pieces){if(!p.label){append(p.text,l);continue}active=p.label;let alt=current.alternatives.find(x=>x.label===active);if(alt)alt.content+=(alt.content?'\n':'')+p.text}continue}
  append(s,l);
 }
 finish();flushComment();
 let refs=keyReferences(keyLines);
 for(let q of questions){
  q.answer=useKey(q,key[q.number]);if(!q.answer)q.confidence='low';if(comments[q.number])q.explanation=comments[q.number];
  else if(refs[q.number]&&q.answer)q.explanation='Fundamento indicado no gabarito do PDF: '+refs[q.number];
  assignClassification(q,q.sourceSection,docInfo,fileHint);
 }
 return {questions,key,bodyLines:cleaned.slice(0,lastIndex),docInfo,fileHint,large:true}
}
// Exercise cards with explicit adapted/original labels and a separate review
// table: the answer letter is vertically centred, while the printed answer
// and comment are aligned in the text column. Use geometry, not reading order.
function cardWorkbookHeader(text){
 const author=text.match(/^(\d{1,4})\s+(?:treino|quest[ãa]o)\s+autoral\s+in[ée]dit[ao]$/i);
 if(author)return {n:+author[1],info:{board:'Autoral'}};
 const header=text.match(/^(\d{1,4})\s+(.+?)\s*›?\s+adaptada$/i);
 if(!header)return null;
 const m=header[2].trim().match(/^(.+?)\s*\/\s*(.+?)\s*(?:\/\s*|\s+)((?:19|20)\d{2})(?:\s*\/\s*(.+?))?\s*›?$/);
 if(!m)return null;
 const board=boardFrom(m[1]);if(!board)return null;
 return {n:+header[1],info:{board,institution:m[2].trim(),year:m[3],sourceRef:'Adaptada'+(m[4]?' — '+m[4].trim():'')}};
}
const cardReviewTitle=/^gabarito\s+(?:e revis[ãa]o|com revis[ãa]o(?: r[áa]pida)?|comentado)\s*$/i;
function cardWorkbookKey(pages,questions){
 const found=new Map(),ambiguous=new Set();
 for(const ls of pages){
  if(!ls.some(l=>cardReviewTitle.test(l.text)))continue;
  const anchors=ls.flatMap(l=>{
   const m=l.text.match(/^\s*(\d{1,4})\s+([A-E])\s*$/i);
   return m&&Number.isFinite(l.y)&&Number.isFinite(l.x)?[{...l,n:+m[1],answer:m[2].toUpperCase()}]:[];
  }).sort((a,b)=>b.y-a.y);
  if(!anchors.length)continue;
  // A numeric footer or number in commentary is not a key: entries must
  // share the left column. Reject conflicting repeated answers.
  const minX=Math.min(...anchors.map(a=>a.x)),rows=anchors.filter(a=>Math.abs(a.x-minX)<8);
  const spacings=rows.slice(1).map((a,i)=>rows[i].y-a.y).filter(d=>d>12).sort((a,b)=>a-b);
  const spacing=spacings.length?spacings[Math.floor(spacings.length/2)]:0;
  for(let i=0;i<rows.length;i++){
   const a=rows[i],next=rows[i+1],q=questions.get(a.n);
   const top=a.y+8, bottom=Math.max(next?next.y+8:0,spacing?a.y-spacing+8:0);
   const cell=ls.filter(l=>l.x>a.x+20&&l.y<=top&&l.y>bottom&&!navFooter.test(l.text)).sort((x,y)=>y.y-x.y);
   // The answer and the commentary are both printed in the right column.
   // Preserve their text, stripping the repeated answer only when it matches
   // the beginning of the cell exactly (ignoring line breaks/spacing).
   let full=cell.map(l=>l.text).join(' ').replace(/\s+/g,' ').trim();
   const answer=q?.alternatives.find(x=>x.label===a.answer)?.content?.replace(/\s+/g,' ').trim()||'';
   let explanation=full;
   if(answer&&full.startsWith(answer+' '))explanation=full.slice(answer.length).trim();
   if(found.has(a.n)&&found.get(a.n).answer!==a.answer)ambiguous.add(a.n);
   else if(!found.has(a.n))found.set(a.n,{answer:a.answer,explanation});
  }
 }
 for(const n of ambiguous)found.delete(n);
 return found;
}
function parseCardWorkbook(lines,metadata={},filename=''){
 // Require actual card headers and a real review/answer-sheet section, not
 // simply a filename or a number mentioned in a table of contents.
 const pages=new Map();
 for(const l of lines){if(!pages.has(l.page))pages.set(l.page,[]);pages.get(l.page).push(l)}
 if(!lines.some(l=>cardReviewTitle.test(l.text)))return null;
 const headings=lines.filter(l=>cardReviewTitle.test(l.text)||answerSheet.test(l.text));
 const stop=Math.min(...headings.map(l=>l.page));
 if(!Number.isFinite(stop)||stop<=1)return null;
 const candidates=lines.filter(l=>l.page<stop&&cardWorkbookHeader(l.text));
 if(candidates.length<2||new Set(candidates.map(l=>cardWorkbookHeader(l.text).n)).size!==candidates.length)return null;
 const hint=workbookSubjectHint(lines,filename);
 const docInfo=inferDocumentInfo(lines,filename),fileHint=hint||fileSection(filename);
 // The cover describes a collection, not the original institution of every
 // adapted exercise. Do not assign PMPE/AOCP as provenance of authorial items.
 const clean=cleanPdfLines(lines),questions=[];
 let current=null,active=null;
 for(const l of clean){
  if(l.page>=stop)break;
  const head=cardWorkbookHeader(l.text);
  if(head){
   current=qBase({...head.info,...metadata,number:head.n,statement:'',type:'MC',page:l.page,endPage:l.page,sourceSection:hint,confidence:'low'});
   questions.push(current);active=null;continue;
  }
  if(!current)continue;
  if(navFooter.test(l.text)||sectionTitle.test(l.text)||hint&&cleanClass(l.text)===cleanClass(hint.label)||l.y>l.height*.91&&/\b(?:questoes|caderno|complemento)\b/.test(cleanClass(l.text)))continue;
  current.endPage=l.page;
  const m=l.text.match(altStart);
  if(m){active=(m[1]||m[2]||m[3]).toUpperCase();const a=current.alternatives.find(a=>a.label===active);a.content+=(a.content?'\n':'')+m[4];}
  else if(active){const a=current.alternatives.find(a=>a.label===active);a.content+=(a.content?'\n':'')+l.text;}
  else current.statement+=(current.statement?'\n':'')+l.text;
 }
 // Strong positive evidence only; other PDF formats retain the previous parser.
 if(questions.length!==candidates.length||questions.filter(q=>q.statement.trim()&&q.alternatives.filter(a=>a.content.trim()).length>=4).length<questions.length*.75)return null;
 const entries=cardWorkbookKey([...pages.values()],new Map(questions.map(q=>[q.number,q]))),key=Object.fromEntries([...entries].map(([n,row])=>[n,row.answer]));
 // Do not select a partial card parser for a format with many unrecognized
 // headers. Minor gaps remain visible in the ordinary import diagnostics.
 if(entries.size>questions.length*1.1)return null;
 for(const q of questions){
  const row=entries.get(q.number);
  if(row){q.answer=useKey(q,row.answer);if(q.answer)q.explanation=row.explanation;}
  q.confidence=q.statement.trim()&&q.alternatives.filter(a=>a.content.trim()).length===5&&q.answer?'high':'low';
  assignClassification(q,hint,{},fileHint);
 }
 return {questions,key,bodyLines:clean.filter(l=>l.page<stop),docInfo,fileHint,cardWorkbook:true};
}
function parseQuestions(lines,metadata={},filename=''){
 const cards=parseCardWorkbook(lines,metadata,filename);if(cards)return cards;
 const legacy=isLongWorkbook(lines)?parseLongQuestions(lines,metadata,filename):parseQuestionsStandard(lines,metadata,filename);
 return typeof smartPreferAdaptive==='function'?smartPreferAdaptive(lines,legacy,metadata,filename):legacy;
}

async function parsePdfDraft(file,keyFile,meta,progress=()=>{},keepPreview=true){
 const d={busy:true,progress:0,status:'Abrindo PDF…',questions:[],idx:0,metadata:meta,file,keyFile,name:meta.name||file.name.replace(/\.pdf$/i,'')};
 let pdf;
 try{
 progress('Abrindo PDF…',0);
 pdf=await loadPDF(file);d.pdf=pdf;d.pageCount=pdf.numPages;
 progress('Extraindo texto localmente…',0);
 const extracted=await extractPDF(pdf,(n,total)=>progress('Página '+n+' de '+total,pct(n,total)));
 progress('Organizando questões e gabaritos…',100);await new Promise(r=>setTimeout(r,0));
let {questions,key,docInfo,fileHint}=parseQuestions(extracted.lines,typeof smartMetadata==='function'?smartMetadata(meta):meta,file.name);
d.autoDocInfo=docInfo;d.fileHint=fileHint;
if(keyFile){progress('Lendo gabarito separado…',100);let kp=await loadPDF(keyFile);try{let kl=await extractPDF(kp);key={...key,...keyFromText(kl.lines.map(l=>l.text).join('\n'))}}finally{await kp.destroy()}}
if(meta.manualKey)key={...key,...keyFromText(meta.manualKey)};
let hadNone=!questions.length;if(hadNone){questions=[qBase({...meta,number:1,page:1,endPage:1,confidence:'low',statement:'',alternatives:meta.type==='TF'?[{label:'A',content:'Certo'},{label:'B',content:'Errado'}]:keys.map(label=>({label,content:''}))})]}
for(let q of questions){q.answer=useKey(q,key[q.number])||q.answer;if(typeof safeSourceUrl==='function'&&meta.sourceUrl)q.sourceUrl=safeSourceUrl(meta.sourceUrl)}
let warnings=[];
if(hadNone)warnings.push('Nenhuma questão reconhecida automaticamente. Cadastre manualmente na tela de revisão; PDFs escaneados ainda precisam de OCR.');
else{
 const questionNumbers=new Set(questions.map(q=>Number(q.number)));
 const missingFromKey=Object.keys(key).map(Number).filter(n=>!questionNumbers.has(n));
 if(missingFromKey.length)warnings.push('O gabarito contém '+missingFromKey.length+' número(s) não detectado(s) como questões: '+missingFromKey.slice(0,16).join(', ')+(missingFromKey.length>16?'…':'')+'. Confira se faltam questões.');
 const seenNumbers=new Set(),duplicates=questions.filter(q=>seenNumbers.has(q.number)||!seenNumbers.add(q.number));
 if(duplicates.length)warnings.push('Há '+duplicates.length+' numeração(ões) repetida(s). Confira a separação.');
 if(extracted.withText<pdf.numPages)warnings.push('Algumas páginas podem ser escaneadas. Confira se não faltam questões.');
}
Object.assign(d,{busy:false,questions,key,idx:0,originalPage:questions[0].page,sourceKind:'pdf',warning:warnings.join(' ')});
 return d;
 }catch(e){if(pdf)await pdf.destroy().catch(()=>{});d.pdf=null;throw e}
 finally{if(!keepPreview&&d.pdf){await d.pdf.destroy().catch(()=>{});d.pdf=null;}}
}
async function parseImport(meta){
 if(!selectedPdfFile)return toast('Selecione um PDF da prova.');
 if(draft?.busy)return;
 if(!dbOK)return toast('O banco local não está disponível neste navegador.');
 const file=selectedPdfFile,keyFile=selectedKeyFile;
 draft={busy:true,progress:0,status:'Abrindo PDF…',file,questions:[]};render();
 try{
 const parsed=await parsePdfDraft(file,keyFile,meta,(status,progress)=>{draft.status=status;draft.progress=progress;const x=$('#import-progress');if(x)x.style.width=progress+'%';const t=$('#import-progress-text');if(t)t.textContent=status;});
 draft=parsed;updateDraftDiagnostics();render();toast(draft.questions.length+' questão(ões) para revisão.');
 }catch(e){console.error(e);draft=null;render();toast('Não foi possível ler o PDF: '+(e.message||e))}
}
async function showPdfPage(pdf,p,holder){if(!pdf||!holder)return;holder.innerHTML='<div class="empty"><div class="spinner"></div>Renderizando página…</div>';try{let page=await pdf.getPage(Math.max(1,Math.min(pdf.numPages,p))),base=page.getViewport({scale:1}),scale=Math.min(1.65,Math.max(.7,(holder.clientWidth||450)/base.width*1.3)),viewport=page.getViewport({scale});if(!holder.isConnected)return;let canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);holder.replaceChildren(canvas);await page.render({canvas,canvasContext:canvas.getContext('2d'),viewport}).promise;if(!canvas.isConnected)return;}catch(e){if(holder.isConnected)holder.textContent='Não foi possível renderizar esta página: '+e.message}}
function captureCurrentPage(){const canvas=$('#pdf-preview canvas');if(!canvas)return toast('Aguarde a página carregar.');const img=canvas.toDataURL('image/jpeg',.78);draft.questions[draft.idx].image=img;render();toast('Página original anexada à questão.')}
function applyDraftFields(){if(!draft||draft.busy)return;let form=$('#draft-form');if(!form)return;let q=draft.questions[draft.idx];const before=typeof questionFingerprint==='function'?questionFingerprint(q)+'|'+questionAnswerIdentity(q):'';let fd=new FormData(form);for(let key of ['statement','subject','topic','subtopic','board','year','institution','position','difficulty','explanation','sourceUrl','sourceRef']){let v=fd.get(key)||'';if(key==='sourceUrl'&&typeof safeSourceUrl==='function')v=safeSourceUrl(v);if(typeof lockClassificationField==='function')lockClassificationField(q,key,v);if(q.classification?.sources?.[key]&&String(q[key]||'')!==v){delete q.classification.sources[key];if(!Object.keys(q.classification.sources).length)delete q.classification;}q[key]=v;}q.number=Number(fd.get('number'))||q.number;q.page=Math.max(1,Math.min(draft.pageCount,Number(fd.get('page'))||q.page));q.endPage=Math.max(q.page,Math.min(draft.pageCount,Number(fd.get('endPage'))||q.endPage||q.page));q.answer=fd.get('answer')||null;q.type=fd.get('type')||'MC';q.alternatives=(q.type==='TF'?['A','B']:keys).map(label=>({label,content:String(fd.get('alt_'+label)||'')}));if(typeof questionFingerprint==='function'&&before!==questionFingerprint(q)+'|'+questionAnswerIdentity(q)){q.reviewed=true;}updateDraftDiagnostics();}
function jumpDraft(i){applyDraftFields();draft.idx=Math.max(0,Math.min(draft.questions.length-1,i));draft.originalPage=draft.questions[draft.idx].page;render()}
function addDraft(){applyDraftFields();let q=draft.questions[draft.idx];let next=qBase({...draft.metadata,number:Math.max(...draft.questions.map(x=>Number(x.number)||0))+1,page:q.page,endPage:q.page,confidence:'low'});draft.questions.splice(draft.idx+1,0,next);draft.idx++;if(typeof updateDraftDiagnostics==='function')updateDraftDiagnostics();render()}
function deleteDraft(){if(draft.questions.length===1)return toast('Mantenha ao menos uma questão.');if(!confirm('Remover esta questão da importação?'))return;draft.questions.splice(draft.idx,1);draft.idx=Math.min(draft.idx,draft.questions.length-1);draft.originalPage=draft.questions[draft.idx].page;if(typeof updateDraftDiagnostics==='function')updateDraftDiagnostics();render()}
async function publishDraft(options={}){
 if(!options.batch)applyDraftFields();if(!draft||draft.busy)return false;
 const importing=draft,invalid=importing.questions.findIndex(q=>!smartAssessment(q));
 if(invalid!==-1){if(options.batch)return false;jumpDraft(invalid);return toast('Questão '+importing.questions[invalid].number+': preencha o enunciado e pelo menos duas alternativas válidas.')}
 updateDraftDiagnostics();const plan=importing.duplicates,reuse=importing.reuseDuplicates!==false;
 if(plan.conflict&&!options.batch&&!confirm(plan.conflict+' questão(ões) com conteúdo igual mas gabarito diferente ou dados insuficientes serão mantidas separadamente. Continuar?'))return;
 const noKey=importing.questions.filter((q,i)=>!q.answer&&!(reuse&&['existing','draft'].includes(plan.items[i]?.kind))).length;
 if(noKey&&!options.batch&&!confirm(noKey+' questão(ões) novas sem gabarito. Você poderá respondê-las, mas não serão corrigidas automaticamente. Publicar?'))return;
 const publishButton=$('[data-action=publish]');if(publishButton)publishButton.disabled=true;
 importing.busy=true;importing.status='Publicando caderno…';importing.progress=100;if(!options.batch)render();let docId=null,n=null,qs=[],allIds=[],newIds=new Set(),savedPdf=false;
 try{
  const hasNew=importing.questions.some((q,i)=>!reuse||!['existing','draft'].includes(plan.items[i].kind));
  if(hasNew&&importing.file&&importing.sourceKind==='pdf'){
   docId=id();const file=importing.file;await putPdf(docId,file);savedPdf=true;
   S.documents.push({id:docId,name:file.name,title:importing.name,pages:importing.pageCount,createdAt:now(),size:file.size,metadata:{...(importing.autoDocInfo||{}),...Object.fromEntries(['board','year','institution','position'].filter(k=>importing.metadata[k]).map(k=>[k,importing.metadata[k]])),fileHint:importing.fileHint||null}});
  }
  let resolved=[];
  importing.questions.forEach((q,i)=>{
   const match=plan.items[i];if(reuse&&match.kind==='existing'&&qBy(match.id)){resolved[i]=match.id;allIds.push(match.id);return}
   if(reuse&&match.kind==='draft'&&resolved[match.index]){resolved[i]=resolved[match.index];allIds.push(resolved[i]);return}
   const {_sourceText,sourceSection,...clean}=q;
   const next={...clean,id:id(),documentId:docId,sourceUrl:safeSourceUrl(clean.sourceUrl),alternatives:q.alternatives.filter(a=>a.content.trim()),createdAt:now()};
   qs.push(next);newIds.add(next.id);resolved[i]=next.id;allIds.push(next.id);
  });
  S.questions.push(...qs);n=makeNotebook(importing.name,allIds,{type:docId?'pdf':'manual',documentId:docId});
  let ok=await save();if(!ok)throw Error('Banco não conseguiu salvar os dados.');
  importing.pdf?.destroy().catch(()=>{});importing.pdf=null;importing.busy=false;
  if(options.batch)return {newCount:qs.length,reused:importing.questions.length-qs.length,total:n.qids.length};
  draft=null;selectedPdfFile=selectedKeyFile=selectedQuestionFile=null;selectedPdfFiles=[];go('notebooks');
  toast('Importação concluída: '+qs.length+' novas · '+(importing.questions.length-qs.length)+' reutilizadas · '+n.qids.length+' questões no caderno.');
 }catch(e){
  if(newIds.size)S.questions=S.questions.filter(q=>!newIds.has(q.id));
  if(n)S.notebooks=S.notebooks.filter(x=>x.id!==n.id);
  if(docId)S.documents=S.documents.filter(x=>x.id!==docId);
  if(savedPdf)try{await delPdf(docId)}catch{}
  importing.busy=false;if(publishButton?.isConnected)publishButton.disabled=false;if(!options.batch)render();toast('Não foi possível publicar: '+e.message);return false;
 }
}
let sourcePDF=null;
async function sourceModal(q){let d=docBy(q.documentId);if(!d)return toast('Esta questão não tem PDF original.');modal('PDF original — '+d.name,'<div class="row between"><button class="btn sm" data-action="src-prev">'+ico('back')+' Página anterior</button><span class="muted" id="src-label"></span><button class="btn sm" data-action="src-next">Próxima '+ico('arrow')+'</button></div><div class="pdf-view source-holder" id="src-pdf"><div class="spinner"></div></div><p class="muted" style="margin-top:10px">Página de origem indicada pelo importador; confira também as páginas vizinhas.</p>',true);try{if(sourcePDF?.pdf)await sourcePDF.pdf.destroy();let blob=await getPdf(d.id);if(!blob)throw new Error('Arquivo original não encontrado no armazenamento local.');let pdf=await loadPDF(blob);sourcePDF={pdf,page:q.page||1};renderSource()}catch(e){let x=$('#src-pdf');if(x)x.textContent=e.message}}
function renderSource(){if(!sourcePDF||!$('#src-pdf'))return;$('#src-label').textContent='Página '+sourcePDF.page+' de '+sourcePDF.pdf.numPages;showPdfPage(sourcePDF.pdf,sourcePDF.page,$('#src-pdf'))}
