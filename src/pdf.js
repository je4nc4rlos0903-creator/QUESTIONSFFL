let pdfLibPromise, workerUrl, draft=null, selectedPdfFile=null, selectedKeyFile=null;
async function pdfLib(){if(!pdfLibPromise){pdfLibPromise=(async()=>{const moduleUrl=URL.createObjectURL(new Blob([b64toBytes(PDF_MODULE)],{type:'text/javascript'}));workerUrl=URL.createObjectURL(new Blob([b64toBytes(PDF_WORKER)],{type:'text/javascript'}));const lib=await import(moduleUrl);lib.GlobalWorkerOptions.workerSrc=workerUrl;return lib})();}return pdfLibPromise}
async function loadPDF(blob){const lib=await pdfLib();return lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),useSystemFonts:true,useWasm:false,isEvalSupported:false,enableXfa:false,useWorkerFetch:false}).promise}
function rowLines(items){let rows=[];const ts=items.filter(o=>!(Math.abs(o.transform[1])>Math.abs(o.transform[0])&&/\bCPF\s+\d{3}\./i.test(o.str))&&o.str?.trim()&&!(/^licenciado para\b/i.test(o.str.trim())|| (Math.abs(o.transform[1])>Math.abs(o.transform[0])*.25&&/protegido por|licenciado para/i.test(o.str)))).map(o=>({text:o.str,bold:o.bold,italic:o.italic,x:o.transform[4],y:o.transform[5],w:o.width||0,h:Math.abs(o.transform[3])||10})).sort((a,b)=>b.y-a.y||a.x-b.x);
for(const t of ts){let row=rows.at(-1);if(!row||Math.abs(row.y-t.y)>Math.max(2,Math.min(4,t.h*.25))){row={y:t.y,items:[],h:t.h};rows.push(row)}row.items.push(t)}
for(const r of rows)r.items.sort((a,b)=>a.x-b.x);return rows}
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
function joinItems(items){let out='',right=-Infinity;for(let item of items){if(out&&item.x-right>Math.max(1,item.h*.11)&&!out.endsWith(' ')&&!item.text.startsWith(' '))out+=' ';out+=item.text;right=Math.max(right,item.x+item.w)}return out.replace(/\s+/g,' ').trim()}
// Off-centre gutter detection: require strong evidence from both columns,
// and keep the old centre split unless a genuinely better gutter exists.
function pdfColumnGutter(rows,width,anchors,split){
 const mid=width*.5;
 if(split||anchors.length<4)return {split,gutter:mid};
 const evidence=at=>{
  let both=0,cross=0,left=0,right=0;
  for(const row of rows){
   const usable=row.items.filter(t=>t.text.trim().length>=3&&t.w>1);
   const l=usable.some(t=>t.x<at-5&&t.x+t.w<=at+4),r=usable.some(t=>t.x>=at-3&&t.x<width*.83);
   if(l)left++;if(r)right++;if(l&&r)both++;
   if(usable.some(t=>t.x<at-8&&t.x+t.w>at+8))cross++;
  }
  const al=anchors.filter(x=>x<at-width*.08).length,ar=anchors.filter(x=>x>=at-3&&x<width*.8).length;
  return {both,cross,left,right,al,ar,score:both*2+Math.min(left,right)*.4-cross*4};
 };
 const center=evidence(mid);let best={...center,at:mid};
 for(let f=.40;f<=.60;f+=.01){
  const at=width*f,e=evidence(at);
  if(e.left<6||e.right<6||e.both<4||e.cross>Math.max(2,rows.length*.06)||e.al<2||e.ar<2)continue;
  if(e.score>best.score+1)best={...e,at};
 }
 const improved=Math.abs(best.at-mid)>width*.015&&best.score>=center.score+6;
 return {split:split||improved,gutter:improved?best.at:mid};
}
// Recompute the gutter for each region. Only recurse when independent
// question markers occur on both sides of an actual whitespace interval.
function pdfRegion(rows,left,right,fallback,depth=0){
 const items=rows.flatMap(r=>r.items).sort((a,b)=>a.x-b.x);
 let edge=left,gap=5,at=null;
 for(const t of items){
  const center=(edge+t.x)/2;
  if(t.x-edge>gap&&center>left+(right-left)*.25&&center<right-(right-left)*.25){
   at=center;gap=t.x-edge;
  }
  edge=Math.max(edge,t.x+t.w);
 }
 if(at!==null){
  const starts=items.filter(t=>recognizeStart(t.text.trim()));
  if(!starts.some(t=>t.x<at)||!starts.some(t=>t.x>=at))at=null;
 }
 at??=fallback;
 if(at==null||depth>=2)return [rows];
 const half=rightSide=>rows.map(r=>({...r,items:r.items.filter(t=>(t.x>=at)===rightSide)})).filter(r=>r.items.length);
 const a=half(false),b=half(true);
 if(!a.length||!b.length)return [rows];
 return [...pdfRegion(a,left,at,null,depth+1),...pdfRegion(b,at,right,null,depth+1)];
}
// Split horizontal bands before reading their columns. A spanning title
// belongs between bands, never at the end of the left column.
function pdfBands(rows,gutter,width){
 const groups=[];let band=[],key=false;
 function flush(){
  if(!band.length)return;
  groups.push(...pdfRegion(band,0,width,gutter));
  band=[];
 }
 for(const r of rows){
  const text=joinItems(r.items);
  if(keyHeader.test(text)||quickHeading.test(text))key=true;
  else if(/^quest[ãa]o\s+\d+/i.test(text)&&!numberedAnswer(text))key=false;
  const spans=r.items.some(t=>t.x<gutter-8&&t.x+t.w>gutter+8);
  const shared=/^(?:texto|leia|quest[õo]es).{0,80}\d+\s*(?:a|até|–|-)\s*\d+/i.test(text);
  if(key||spans||shared||r.ruleBefore){
   flush();
   if(key||spans||shared){groups.push([r]);continue}
  }
  band.push(r);
 }
 flush();return groups;
}
async function pdfSignals(page,items,view){
 const fonts=new Map(),rules=[];
 let image=false,grid=0;
 // Only request operator data for sparse pages, graphic references or
 // multi-column candidates. Retain no references to decoded image data.
 if(page.getOperatorList&&(items.length<40||items.some(o=>/figura|gráfico|tabela|imagem/i.test(o.str)||o.transform?.[4]>view.width*.46&&recognizeStart(o.str||'')))){
  try{
   const {OPS}=await pdfLib(),ops=await page.getOperatorList();
   for(let i=0;i<ops.fnArray.length;i++){
    const op=ops.fnArray[i],a=ops.argsArray[i];
    if(op===OPS.paintImageXObject||op===OPS.paintInlineImageXObject){
     const w=Number(a[1]??a[0]?.width),h=Number(a[2]??a[0]?.height);
     if(w*h>160000)image=true;
    }
    if(op===OPS.constructPath){
     const box=a.at(-1);
     if(box?.length!==4||!Number.isFinite(box[3]))continue;
     const w=box[2]-box[0],h=box[3]-box[1];
     if(w>view.width*.72&&h<=2)rules.push(box[1]);
     if(w>8&&h>6&&h<60)grid++;
    }
   }
  }catch{/* Text extraction remains usable without drawing operators. */}
 }
 const clean=[];
 for(const o of items){
  if(!o.str?.trim())continue;
  const [a,b,c,,x]=o.transform,angle=Math.abs(Math.atan2(b,a)*180/Math.PI);
  if(!view.rotation&&((angle>24&&angle<66&&(/marca d.água|amostra|proibida|cópia|confidencial|rascunho/i.test(o.str)||Math.hypot(a,b)>28&&o.str.length>8))||
    (angle>85&&angle<95&&(x<view.width*.035||x>view.width*.965))))continue;
  if(!fonts.has(o.fontName)){
   let f;try{f=page.commonObjs?.get(o.fontName)}catch{}
   const name=String(f?.name||o.fontName||'').replace(/^[A-Z]{6}\+/,'');
   fonts.set(o.fontName,{bold:!!f?.bold||/bold|heavy|black/i.test(name),italic:!!f?.italic||/italic|oblique|slanted/i.test(name)});
  }
  const font=fonts.get(o.fontName);
  clean.push({...o,bold:font.bold,italic:font.italic||Math.abs(c)>.01});
 }
 return {clean,image,rules,grid};
}
function pageLines(items,width,page,height=842,signals={}){const rows=rowLines(items.filter(o=>!(o.str&&/^\d{1,4}$/.test(o.str.trim())&&Math.abs(Number(o.str.trim())-page)<=5&&o.transform[5]<height*.15&&(o.transform[4]<width*.085||o.transform[4]>width*.90)&&!items.some(a=>/^[A-E]$/i.test(a.str?.trim())&&Math.abs(a.transform[5]-o.transform[5])<=3&&a.transform[4]>o.transform[4]&&a.transform[4]-o.transform[4]<width*.15))));let anchors=[];const judgmentPage=rows.some(r=>r.items.some(t=>/\bjulgue\b/i.test(t.text))&&/\bjulgue\b.{0,160}\bitens?\b/i.test(joinItems(r.items)));for(let r of rows){let seq=r.items;for(let i=0;i<seq.length;i++){if(recognizeStart(seq[i].text.trim())||judgmentPage&&/^\d{1,5}\s+[A-ZÀ-Ö]/.test(seq[i].text.trim())||(bareNum.test(seq[i].text.trim())&&seq[i].y>height*.10&&seq[i].y<height*.94&&seq[i].x>width*.07&&seq[i].x<width*.8&&(seq.length===1||seq.some(t=>t.x>width*.47&&bareNum.test(t.text.trim()))))||(/^quest[ãa]o$/i.test(seq[i].text.trim())&&seq[i+1]&&bareNum.test(seq[i+1].text)))anchors.push(seq[i].x)}}
let left=anchors.filter(x=>x<width*.35),right=anchors.filter(x=>x>width*.47&&x<width*.8),split=left.length>=1&&right.length>=1;
 // Text-heavy continuation pages can have no numbered anchors on one side.
 // Detect two aligned text columns, unless many text runs cross the gutter.
 if(!split&&rows.length>=12){
  let mid=width*.5,lc=0,rc=0,cross=0;
  for(let r of rows){let a=r.items.filter(t=>t.text.trim().length>=4);if(a.some(t=>t.x<width*.35))lc++;if(a.some(t=>t.x>=mid&&t.x<width*.65))rc++;if(a.some(t=>t.x<mid-12&&t.x+t.w>mid+12))cross++}
  split=lc>=6&&rc>=6&&cross<=Math.max(2,rows.length*.075);
 }
const layout=pdfColumnGutter(rows,width,anchors,split);split=layout.split;
const gutter=layout.gutter;
// Keep every pair on the same baseline in compact multi-column keys.
if(split&&signals.rules?.length){
 for(let i=1;i<rows.length;i++)rows[i].ruleBefore=signals.rules.some(y=>rows[i-1].y>y&&y>rows[i].y);
}
const compact=rows.filter(r=>/^(?:\d{1,4}\s*[-.)–:]?\s*[A-E]\s*){2,}$/i.test(joinItems(r.items))).length;
if((compact>=2||signals.grid>=6&&compact>=1)&&!rows.some(r=>/^quest[ãa]o\s+\d/i.test(joinItems(r.items))))split=false;
const groups=split?pdfBands(rows,gutter,width):[rows];
let result=[];for(let group of groups){for(let r of group){if(!r.items.length)continue;let text=joinItems(r.items);if(text){
 let x=Math.min(...r.items.map(t=>t.x)),prev=result.at(-1);
 // A superscript/shifted marker near a footer can be emitted on its own
 // baseline while its text is 3–5 points higher. Restore reading order.
 if(prev&&prev.page===page&&prev.y>r.y&&prev.y-r.y<=5.7&&prev.x>x+5&&/^(?:\d{1,4}[.)]|[A-E][.)])$/i.test(text)){
   prev.text=text+' '+prev.text;prev.x=x;
 }else result.push({text,page,y:r.y,x,width,height,split,bold:r.items[0].bold,italic:r.items[0].italic,h:r.items[0].h,image:signals.image,grid:signals.grid})
}}}
return result}
async function extractPDF(pdf,progress=()=>{},options={}){
 let lines=[],pages=[],withText=0,engine=null,initFailed=false,ocrFailures=0;
 const ocrPages=[],ocrFailed=[],mode=options.ocrMode||'auto',signal=options.signal;
 const enabled=mode!=='off'&&typeof ocrAvailable==='function'&&ocrAvailable();
 try{
 for(let p=1;p<=pdf.numPages;p++){
  if(signal?.aborted)throw new DOMException('Extração cancelada.','AbortError');
  const page=await pdf.getPage(p);
  try{
   const view=page.getViewport({scale:1});let content;
   try{content=await page.getTextContent()}catch(e){if(!enabled)throw e;content={items:[]}}
   const signals=await pdfSignals(page,content.items,view);
   content={items:signals.clean};
   let l=options.keyMode?rowLines(content.items).map(r=>({text:joinItems(r.items),page:p,y:r.y,x:Math.min(...r.items.map(t=>t.x)),width:view.width,height:view.height})):pageLines(content.items,view.width,p,view.height,signals);
   if(enabled&&shouldOcrPage(l,mode,!!options.keyMode,signals.image)){
    if(initFailed)ocrFailed.push(p);
    else try{
     const notify=message=>progress(p-1,pdf.numPages,'OCR página '+p+' de '+pdf.numPages+' · '+message);
     if(!engine){notify('Carregando motor em português…');engine=await createLocalOcr(signal,notify)}
     const result=await recognizeOcrPage(page,p,view,engine,signal,notify,!!options.keyMode);
     const original=ocrTextProfile(l,!!options.keyMode),suspect=shouldOcrPage(l,'auto',!!options.keyMode);
     ocrFailures=0;
     if(result.lines.length&&result.confidence>=45&&result.profile.pairs>=original.pairs&&(suspect||result.profile.quality>original.quality*1.12)){
      l=result.lines;ocrPages.push({page:p,confidence:result.confidence});
     }else if(suspect||signals.image&&original.marks<2)ocrFailed.push(p);
    }catch(e){
     if(signal?.aborted||e.name==='AbortError')throw e;
     ocrFailed.push(p);ocrFailures++;initFailed=!engine||ocrFailures>=3;
     if(engine){await engine.stop();engine=null}
    }
   }
   pages.push(l);lines.push(...l);if(l.some(x=>x.text.length>5)||l.length>=2)withText++;
   progress(p,pdf.numPages);
  }finally{page.cleanup()}
 }
 return {lines,pages,withText,ocrPages,ocrFailed,ocrUnavailable:!enabled&&mode!=='off'};
 }finally{if(engine)await engine.stop()}
}
function ocrDraftWarnings(extracted,label='PDF'){
 const warnings=[];
 if(extracted.ocrPages?.length){const weak=extracted.ocrPages.filter(x=>x.confidence<85).length;
  warnings.push(label+': OCR local em '+extracted.ocrPages.length+' página(s)'+(weak?' ('+weak+' com confiança reduzida)':'')+'. Revise texto e gabaritos com o original.')}
 if(extracted.ocrFailed?.length)warnings.push(label+': '+extracted.ocrFailed.length+' página(s) sem leitura OCR segura ('+extracted.ocrFailed.slice(0,12).join(', ')+'). Confira o original. Se necessário, conecte-se para baixar o motor OCR ou tente o modo reforçado.');
 return warnings;
}
function flagOcrDraft(questions,extracted,keyMode=false){
 if(!extracted.ocrPages?.length)return;
 const pages=new Set(extracted.ocrPages.map(x=>x.page));
 const weak=new Set(extracted.ocrPages.filter(x=>x.confidence<85).map(x=>x.page));
 const ocrLines=extracted.lines.filter(l=>pages.has(l.page)),ocrKeyCandidates=analyzePdfKey(ocrLines,questions);
 const weakLines=extracted.lines.filter(l=>weak.has(l.page)),weakKeys=analyzePdfKey(weakLines,questions);
 for(const q of questions){
  const body=[...pages].some(p=>p>=q.page&&p<=(q.endPage||q.page)),keyCandidate=(!keyMode&&pages.has(q._keyPage))||!!ocrKeyCandidates.key[q.number]||ocrKeyCandidates.conflicts.includes(q.number)||ocrKeyCandidates.complex.includes(q.number);
  if(body||keyCandidate){q.confidence='low';q.reviewed=false;q.ocrIssue='Texto ou gabarito reconhecido por OCR. Confira com a fonte original.'}
  if(((!keyMode&&weak.has(q._keyPage))||weakKeys.key[q.number]||keyMode&&weak.size&&keyCandidate)&&q.answer){
   q.answer=null;q.keyIssue='Gabarito OCR de baixa confiança. Confirme manualmente.'
  }
 }
}

const keyHeader=/^(?:gabarito\s+r[áa]pido|gabaritos?(?:\s+(?:(?:oficia(?:l|is)|prelimina(?:r|res)|definitivos?|comentados?|fin(?:al|ais)|provis[óo]rios?)(?:\s+(?:oficia(?:l|is)|prelimina(?:r|res)|definitivos?|comentados?|fin(?:al|ais)))?|de\s+respostas|(?:e|com)\s+fundamentos?(?:\s+constitucional)?))?|respostas(?:\s+(?:corretas|oficiais))?)\s*[:\-–]?\s*$/i;
const keyHeaderLoose=/^\s*(?:gabaritos?|respostas corretas)(?:\s|[:\-–]|$)/i;
const answerSheet=/^(?:folha|cart[ãa]o|grade)\s+(?:de\s+)?respostas\s*$/i;
const sectionTitle=/^quest[õo]es\s+(?:adaptadas|in[ée]ditas|autorais|objetivas|comentadas)\s*$/i;
const navFooter=/^in[íi]cio\s*(?:[•·|]\s*)?quest[õo]es\s*(?:[•·|]\s*)?(?:folha|cart[ãa]o)\s+de\s+respostas\s*(?:[•·|]\s*)?gabarito(?:\s*(?:[•·|]\s*)?resumo e fontes)?(?:\s+\d+)?$/i;
function edgeSignature(l){
 if(!Number.isFinite(l.y)||!Number.isFinite(l.height)||!(l.y<l.height*.095||l.y>l.height*.91)||recognizeStart(l.text)||altStart.test(l.text)||keyHeader.test(l.text)||cardReviewTitle.test(l.text)||answerSheet.test(l.text))return '';
 return normalize(l.text).replace(/\d+/g,'#').replace(/\s+/g,' ').trim();
}
function cleanPdfLines(lines){
 const edges=new Map();
 for(const l of lines){let sig=edgeSignature(l);if(sig){if(!edges.has(sig))edges.set(sig,new Set());edges.get(sig).add(l.page)}}
 return lines.filter(l=>{let s=l.text.trim();if(!s||navFooter.test(s)||sectionTitle.test(s)||/^(p[áa]gina|folha)\s*\d+(?:\s*de\s*\d+)?$/i.test(s)||/^\d+\s*\/\s*\d+$/.test(s))return false;let sig=edgeSignature(l);return !sig||(edges.get(sig)?.size||0)<2});
}
// Answer tokens are normalized only when explicitly printed. Multi-answer
// language/version tables are never collapsed to a guessed answer.
const KEY_TOKEN='(?:ANULAD[AO]|ANUL\\.?|NUL[AO]|CANCELAD[AO]|INVALIDAD[AO]|CERTO|ERRADO|VERDADEIRO|FALSO|[ABCDEXVF]|\\*)';
function normalizeKeyToken(raw){
 let v=String(raw||'').trim().toUpperCase().replace(/^(?:LETRA|ALTERNATIVA)\s+/,'').replace(/^[\[(]\s*|\s*[\])]$/g,'').replace(/[.;]$/,'').trim();
 if(/^(?:ANULAD[AO]|ANUL|NUL[AO]|CANCELAD[AO]|INVALIDAD[AO]|X|\*)$/.test(v))return 'X';
 if(v==='VERDADEIRO'||v==='V')return 'CERTO';
 if(v==='FALSO'||v==='F')return 'ERRADO';
 return /^(?:[A-E]|CERTO|ERRADO)$/.test(v)?v:null;
}
function keyVariantInfo(line){
 const s=String(line||'').trim();
 // Explicit identifiers only. "Gabarito 1-A 2-B" is a response row,
 // not an exam identifier. In CNU, GABARITO 1 may coexist with PROVA 6.
 let m=s.match(/^GABARITO\s*(?:N[º°o.]?\s*)?[:–-]?\s*([0-9]{1,3}|[A-E])\s*$/i);
 if(m)return {value:m[1].toUpperCase(),priority:3,rest:''};
 m=s.match(/(?:^|\b)(?:TIPO|CADERNO|VERS[ÃA]O|MODELO)\s*[:–-]?\s*([0-9]{1,3}|[A-E])\b/i);
 if(m)return {value:m[1].toUpperCase(),priority:2,rest:s.slice(m.index+m[0].length).replace(/^\s*[:|–-]?\s*/,'')};
 m=s.match(/(?:^|[-–—:]\s*)PROVA\s*[:–-]?\s*([0-9]{1,3}|[A-E])\s*$/i);
 return m?{value:m[1].toUpperCase(),priority:1,rest:''}:null;
}
function analyzeKeyText(text,options={}){
 const lines=String(text||'').normalize('NFC').replace(/[\u00a0\u202f]/g,' ').replace(/[\u200b\u00ad]/g,'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 const expected=options.expected?new Set(options.expected.map(Number)):null,requestedVariant=options.variant?String(options.variant).toUpperCase():null;
 const observations=new Map(),versions=new Set(),complex=new Map();let variant=null,numberRow=null,numberRange=null,allowComments=!!options.allowComments,rank=1;
 const add=(n,raw)=>{
  n=Number(n);const v=normalizeKeyToken(raw);if(!Number.isInteger(n)||n<1||n>99999||!v)return;
  if(requestedVariant&&variant&&variant!==requestedVariant)return;
  const prev=observations.get(n);if(!prev||rank>prev.rank)observations.set(n,{rank,values:new Set([v])});else if(rank===prev.rank)prev.values.add(v);
 };
 const stripNumLabel=s=>s.replace(/^\s*(?:QUEST[ÃÕA]O(?:ES)?|QUEST[ÕO]ES|ITEM|ITENS|N[º°o.]|N[ÚU]MERO(?:S)?)(?:\s+(?:DA|DO|DAS|DOS)\s+(?:QUEST[ÃA]O|QUEST[ÕO]ES|ITEM|ITENS))?\s*[:|;]?\s*/i,'');
 const stripAnsLabel=s=>s.replace(/^\s*(?:GABARITOS?(?:\s+(?:OFICIAIS?|DEFINITIVOS?|PRELIMINARES?|FINAIS?))?|RESPOSTAS?(?:\s+CORRETAS?)?|LETRAS?|ALTERNATIVAS?)\s*[:|;]?\s*/i,'');
 const tokens=s=>s.replace(/^\|+|\|+$/g,'').split(/[\s|;,]+/).filter(Boolean);
 const numberTokens=s=>{let a=tokens(stripNumLabel(s));return a.length&&a.every(x=>/^\d{1,5}[.)]?$/.test(x))?a.map(x=>parseInt(x,10)):null};
 const answerTokens=s=>{let a=tokens(stripAnsLabel(s)),v=a.map(normalizeKeyToken);return a.length&&v.every(Boolean)?v:null};
 const pairPattern=new RegExp('(?:^|[\\s,;|])(?:(?:quest[ãa]o|item)\\s*(?:n[º°o.]?\\s*)?)?(\\d{1,5})\\s*(?:[.\\-–—:=)|;,]\\s*)?(?:(?:letra|alternativa|resposta|gabarito)\\s*[:=]?\\s+)?[\\[(]?\\s*('+KEY_TOKEN+')\\s*[\\])]?(?=$|[\\s,;|.])','gi');
 for(let i=0;i<lines.length;i++){
  let raw=lines[i],s=raw;
  if(/^\s*(?:gabaritos?|respostas?)\b/i.test(raw)){if(/\b(?:definitivos?|fin(?:al|ais))\b/i.test(raw))rank=2;else if(/\b(?:prelimina(?:r|res)|provis[óo]rios?)\b/i.test(raw))rank=0;}
  if(/fundamentos?|gabarito\s+(?:comentado|com\s+justifica)/i.test(raw)&&!/^\d/.test(raw))allowComments=true;
  const version=keyVariantInfo(raw);
  if(version&&!/^\d/.test(raw)){
   variant=version.value;versions.add(variant);numberRow=numberRange=null;
   s=version.rest;
   if(!s||!/^\d/.test(s))continue;
  }
  if(/^\s*(?:obs(?:erva[çc][ãa]o)?\.?|legenda|edital|aplica[çc][ãa]o|cargo|c[oó]digo|data|instru[çc][ãa]o)\s*[:.–-]?/i.test(s))continue;
  s=stripAnsLabel(s);
  // Multipart keys such as 468. 1.A/2.E cannot grade a single-choice
  // question. Mask the entire cell, including nested item numbers.
  s=s.replace(/(?:^|[\s|;,])(\d{1,5})\s*[.):–-]\s*1\s*[.)-]\s*[A-E](?:\s*\/\s*\d{1,2}\s*[.)-]\s*[A-E])+/gi,(full,n)=>{if(!requestedVariant||!variant||requestedVariant===variant)complex.set(+n,Math.max(complex.get(+n)??-1,rank));return ' ';}).trim();
  s=s.replace(/(?:^|[\s|;,])(\d{1,5})\s*[.):–-]?\s*[A-E](?:\s*\/\s*[A-E])+/gi,(full,n)=>{if(!requestedVariant||!variant||requestedVariant===variant)complex.set(+n,Math.max(complex.get(+n)??-1,rank));return ' ';}).trim();
  // Ranges printed with a matching count of answers, e.g. 21–25: A B ... .
  const range=s.match(/^(?:quest[õo]es\s+|itens\s+)?(\d{1,5})\s*(?:a|até|[-–—])\s*(\d{1,5})\s*[:|]?\s*(.*)$/i);
  if(range&&+range[2]>=+range[1]&&+range[2]-+range[1]<500){
   const n=+range[2]-+range[1]+1,v=answerTokens(range[3]);
   if(v&&v.length===n){v.forEach((a,j)=>add(+range[1]+j,a));numberRange=null;continue}
   if(!range[3]){numberRange={from:+range[1],count:n};numberRow=null;continue}
   // Some exported tables repeat the numbers after the range label.
   const explicit=[...range[3].matchAll(pairPattern)];
   if(explicit.length&&explicit.every(m=>+m[1]>=+range[1]&&+m[1]<=+range[2]))s=range[3];
  }
  let ns=numberTokens(s),as=answerTokens(s);
  if(ns){numberRow=ns;numberRange=null;continue}
  if(as&&(numberRow||numberRange)){
   const nums=numberRow||Array.from({length:numberRange.count},(_,j)=>numberRange.from+j);
   if(as.length===nums.length)as.forEach((a,j)=>add(nums[j],a));
   numberRow=numberRange=null;continue;
  }
  numberRow=numberRange=null;
  // Two answers in one row (English/Spanish or two exam versions). Keep
  // common answers, mark divergent ones; never select the first arbitrarily.
  const cells=tokens(stripNumLabel(s));
  if(!allowComments&&cells.length>=3&&/^\d{1,5}$/.test(cells[0])&&cells.slice(1).every(x=>normalizeKeyToken(x))){
   cells.slice(1).forEach(v=>add(cells[0],v));continue;
  }
  const hits=[...s.matchAll(pairPattern)];
  if(!hits.length)continue;
  // Require the entire row to be explicit number/answer pairs, except on a
  // known commented key or foundation table. Reject arbitrary prose hits.
  const rest=s.replace(pairPattern,' ').replace(/[\s|;,.:–—-]+/g,'');
  if(rest&&!allowComments)continue;
  if(rest&&allowComments&&!/^\s*(?:(?:quest[ãa]o|item)\s*)?\d{1,5}\s*[.\-–—:=)]?\s*(?:[\[(]?\s*[ABCDEX]|CERTO|ERRADO|ANUL)/i.test(s))continue;
  for(const [j,m] of hits.entries()){if(rest&&allowComments&&j>0&&!(m[1].length===hits[0][1].length&&m[1].length>=3))continue;add(m[1],m[2]);}
 }
 const key={},conflicts=[],unmatched=[];
 for(const [n,entry] of observations){const {rank:level,values}=entry;
  if(complex.has(n)&&complex.get(n)<level)complex.delete(n);
  if(values.size>1||complex.has(n)){conflicts.push(n);continue}
  key[n]=[...values][0];if(expected&&!expected.has(n))unmatched.push(n);
 }
 if(requestedVariant&&versions.size&&!versions.has(requestedVariant)){for(const n of Object.keys(key))delete key[n];}
 return {key,complex:[...complex.keys()].sort((a,b)=>a-b),conflicts:conflicts.sort((a,b)=>a-b),unmatched:unmatched.sort((a,b)=>a-b),versions:[...versions],variant:requestedVariant&&versions.has(requestedVariant)?requestedVariant:null};
}
function keyFromText(text,options={}){
 const report=analyzeKeyText(text,options);
 // Keep legacy plain-object API and allow import diagnostics to read conflicts.
 Object.defineProperty(report.key,'_report',{value:report,enumerable:false});
 return report.key;
}
function keyFromPdfLines(lines,options={}){
 // Full-width row ordering on a key PDF preserves horizontal matrices and
 // columns of pairs; page-local headings remain available for variant detection.
 return keyFromText(lines.map(l=>l.text).join('\n'),options);
}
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
function useKey(q,v){if(!v)return null;v=String(v).toUpperCase().trim();v=normalizeKeyToken(v)||v;if(v==='X'||/^(?:ANUL|NUL)/.test(v))return 'X';if(q.type==='TF'){if(v==='CERTO'||v==='C')return 'A';if(v==='ERRADO'||v==='E')return 'B';if(v==='A'||v==='B')return v;return null}return keys.includes(v)&&q.alternatives.some(a=>a.label===v&&a.content.trim())?v:null}
function parseQuestionsStandard(lines,metadata={},filename=''){
 let questions=[],current=null,active=null,keyLines=[],keyGeometry=[],inKey=false,bodyLines=[];
 const sectioned=annotateSections(lines);
 const docInfo=inferDocumentInfo(lines,filename);
 const fileHint=fileSection(filename);
 let clean=cleanPdfLines(sectioned);
 // A blank answer sheet is not a list of questions or a gabarito.
 const blankPages=new Set(clean.filter(l=>answerSheet.test(l.text)).map(l=>l.page));
 const maxPage=clean.reduce((m,l)=>Math.max(m,l.page),1);
 for(let line of clean){
   if((keyHeader.test(line.text)||reviewHeading(line))||(/^gabarito\s*[:\-]/i.test(line.text)&&line.page>=maxPage-1)){inKey=true;keyLines.push(line.text);keyGeometry.push(line);continue}
   if(inKey){keyLines.push(line.text);keyGeometry.push(line);continue}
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
 let report=keyGeometry.some(reviewHeading)?analyzePdfKey(keyGeometry,questions,proofVariant(lines)):analyzeKeyText(keyLines.join('\n'),{variant:proofVariant(lines),allowComments:keyLines.some(l=>/fundamento|comentado/i.test(l))}),key=report.key,references=keyReferences(keyLines);
 for(let q of questions){q.answer=useKey(q,key[q.number]);if(q.answer&&report.pages?.[q.number])q._keyPage=report.pages[q.number];if(q.answer&&!q.explanation){if(report.comments?.[q.number])q.explanation=report.comments[q.number];else if(references[q.number])q.explanation='Fundamento indicado no gabarito do PDF: '+references[q.number];}assignClassification(q,q.sourceSection,docInfo,fileHint);}
 initialKeyIssues(questions,report);return {questions,key,bodyLines,docInfo,fileHint,keyReport:report}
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
 const key={},comments={},questions=[],keyLines=[],keyConflicts=new Set(),complexKeys=new Set();
 let firstTable=-1,section=null,passage=null,shared=null,current=null,active=null,last=0,comment=null,inAnswers=false;
 const hasInterleaved=cleaned.some(l=>numberedAnswer(l.text));
 // A final table is recognized independently of numbered answer paragraphs.
 for(let i=0;i<cleaned.length;i++){
  let s=cleaned[i].text;if(!keyHeader.test(s)||/^respostas/i.test(s))continue;
  let scan=cleaned.slice(i+1,i+25).map(l=>l.text).join('\n');
  if(Object.keys(keyFromText(scan)).length>=5&&!cleaned.slice(i+1,i+12).some(l=>numberedAnswer(l.text))){firstTable=i;break}
 }
 if(firstTable>=0){keyLines.push(...cleaned.slice(firstTable+1).map(l=>l.text));const report=analyzeKeyText(keyLines.join('\n'),{variant:proofVariant(lines),allowComments:/fundamento|comentado/i.test(cleaned[firstTable].text)});Object.assign(key,report.key);report.conflicts.forEach(n=>keyConflicts.add(n));report.complex.forEach(n=>complexKeys.add(n));}
 for(let l of cleaned){let a=numberedAnswer(l.text);if(a){if(key[a.n]&&key[a.n]!==a.v)keyConflicts.add(a.n);else key[a.n]=a.v}}
 for(const n of [...keyConflicts,...complexKeys])delete key[n];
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
   if(hasInterleaved&&pieces[0].label==='A'&&current.alternatives.every(x=>x.content.trim())&&active==='E'&&l.page>current.page){
    const missing=last+1;let order=[],j=i;
    for(;j<Math.min(lastIndex,i+45);j++){const t=cleaned[j].text;if(j>i&&(numberedAnswer(t)||keyHeader.test(t)||starts[j]))break;for(const p of longOptionPieces(t))if(p.label)order.push(p.label);if(order.join('')==='ABCDE')break;if(order.length>5)break;}
    finish();
    if(key[missing]&&order.join('')==='ABCDE'){
     current=qBase({...metadata,sourceSection:section,number:missing,statement:'',page:l.page,endPage:l.page,confidence:'low',requiresStatement:true});last=missing;
    }else continue;
   }
   current.endPage=l.page;for(let p of pieces){if(!p.label){append(p.text,l);continue}active=p.label;let alt=current.alternatives.find(x=>x.label===active);if(alt)alt.content+=(alt.content?'\n':'')+p.text}continue}
  append(s,l);
 }
 finish();flushComment();
 let refs=keyReferences(keyLines);
 for(let q of questions){
  q.answer=useKey(q,key[q.number]);if(keyConflicts.has(q.number))q.keyIssue='Gabaritos divergentes no documento.';if(complexKeys.has(q.number))q.keyIssue='Gabarito com vários subitens; requer revisão manual.';if(!q.answer)q.confidence='low';if(comments[q.number])q.explanation=comments[q.number];
  else if(refs[q.number]&&q.answer)q.explanation='Fundamento indicado no gabarito do PDF: '+refs[q.number];
  assignClassification(q,q.sourceSection,docInfo,fileHint);
 }
 return {questions,key,bodyLines:cleaned.slice(0,lastIndex),docInfo,fileHint,large:true,keyReport:{key,conflicts:[...keyConflicts],complex:[...complexKeys]}}
}
// Exercise cards with explicit adapted/original labels and a separate review
// table: the answer letter is vertically centred, while the printed answer
// and comment are aligned in the text column. Use geometry, not reading order.
function cardWorkbookHeader(text){
 const printed=text.match(/^(\d{1,4})\s+(?:quest[ãa]o\s+)?adaptad[ao]\s*[•·|–—-]\s*(.+)$/i);
 if(printed){
  const [origin,...tags]=printed[2].split(/\s*[•·|]\s*/),[exam,institution]=origin.split(/\s*\/\s*/);
  return {n:+printed[1],info:{board:boardFrom(exam)||exam,institution:institution||'',year:tags.find(t=>/^(19|20)\d{2}$/.test(t))||'',sourceRef:'Adaptada — '+printed[2]}};
 }
 if(/^\d{1,4}\s+(?:quest[ãa]o\s+)?in[ée]dita$/i.test(text))return metadataHeader(text);
 const author=text.match(/^(\d{1,4})\s+(?:treino|quest[ãa]o)\s+autoral\s+in[ée]dit[ao]$/i);
 if(author)return {n:+author[1],info:{board:'Autoral'}};
 const header=text.match(/^(\d{1,4})\s+(.+?)\s*›?\s+adaptada$/i);
 if(!header)return null;
 const m=header[2].trim().match(/^(.+?)\s*\/\s*(.+?)\s*(?:\/\s*|\s+)((?:19|20)\d{2})(?:\s*\/\s*(.+?))?\s*›?$/);
 if(!m)return null;
 const board=boardFrom(m[1]);if(!board)return null;
 return {n:+header[1],info:{board,institution:m[2].trim(),year:m[3],sourceRef:'Adaptada'+(m[4]?' — '+m[4].trim():'')}};
}
// A running header can combine the course name and the key label on one line.
function reviewHeading(l){
 return cardReviewTitle.test(l.text)||(l.y>l.height*.9&&/\sGABARITO COMENTADO(?:S)?\s*$/u.test(l.text)&&!navFooter.test(l.text));
}
const quickHeading=/^gabarito\s+r[áa]pido\s*[:.–-]?$/i;
const cardReviewTitle=/^gabarito\s+(?:e revis[ãa]o(?: r[áa]pida)?|com revis[ãa]o(?: r[áa]pida)?(?: e fundamentos?(?: legal| legais)?)?|comentado(?:s)?(?: e fundamentos?(?: legal| legais)?)?)\s*[:.]?$/i;
// A table may have only number + letter on the baseline, or number + letter
// + a printed answer in the *same* row. The latter is not a compact key.
// Constrain to the explicit review heading, aligned left column and expected
// question numbering before allowing text after a letter.
function cardWorkbookKey(pages,questions){
 const found=new Map(),ambiguous=new Set(),complex=new Set();
 for(const ls of pages){
  const title=ls.find(reviewHeading);
  if(!title)continue;
  const anchors=ls.flatMap(l=>{
   if(!Number.isFinite(l.y)||!Number.isFinite(l.x)||l.y>=title.y||navFooter.test(l.text))return [];
   const m=l.text.match(/^\s*(\d{1,5})\s*[.)]?\s+([A-E]|X|ANULAD[AO]|NUL[AO])(?=\s|$)(?:\s+(.*))?$/i);
   if(!m||!questions.has(+m[1]))return [];
   const tail=(m[3]||'').trim();
   // Explicit multi-answer rows remain unresolved. A full row of independent
   // pairs belongs to the existing matrix parser, not this table reader.
   if(/^(?:[\/;,|]\s*[A-E]\b|[A-E](?:\s*[\/;,|]\s*[A-E]|\s+[A-E])*\s*$|(?:\d+\s*[-.)]?\s+[A-E]\s*)+$)/i.test(tail)){
    if(!/^\d/.test(tail))complex.add(+m[1]);
    return [];
   }
   return [{...l,n:+m[1],answer:normalizeKeyToken(m[2]),tail}];
  }).sort((a,b)=>b.y-a.y);
  if(!anchors.length)continue;
  // Pick the most populated left alignment rather than an isolated numeric
  // artifact at the page margin. Require a plausible text column for tails.
  const groups=anchors.map(a=>anchors.filter(b=>Math.abs(b.x-a.x)<8));
  const rows=groups.sort((a,b)=>b.length-a.length||a[0].x-b[0].x)[0];
  for(let i=0;i<rows.length;i++){
   const a=rows[i],next=rows[i+1],q=questions.get(a.n);
   const top=a.y+(a.tail?0:8),bottom=next?next.y+(next.tail?0:8):0;
   const cell=ls.filter(l=>l.x>a.x+20&&l.y>l.height*.045&&l.y<=top&&l.y>bottom&&!navFooter.test(l.text)&&!cardReviewTitle.test(l.text)).sort((x,y)=>y.y-x.y);
   // A numbered line with trailing prose is accepted in an actual table:
   // another aligned numbered row, or an indented comment below it.
   if(a.tail&&rows.length<2&&!cell.length)continue;
   let full=cell.map(l=>l.text).join(' ').replace(/\s+/g,' ').trim();
   const answer=q?.alternatives?.find(x=>x.label===a.answer)?.content?.replace(/\s+/g,' ').trim()||'';
   let explanation=full||a.tail;
   // For inline rows the trailing title may be truncated; the full comment
   // is in the right column below it. Never invent the missing ending.
   const combined=[a.tail,full].filter(Boolean).join(' ');
   if(answer&&combined.startsWith(answer+' '))explanation=combined.slice(answer.length).trim();
   if(found.has(a.n)&&found.get(a.n).answer!==a.answer)ambiguous.add(a.n);
   else if(!found.has(a.n))found.set(a.n,{answer:a.answer,explanation,page:a.page});
  }
 }
 for(const n of [...ambiguous,...complex])found.delete(n);
 return {entries:found,conflicts:[...ambiguous],complex:[...complex]};
}
function pdfReviewTableReport(lines,questions){
 const pages=new Map();
 for(const l of lines){if(!pages.has(l.page))pages.set(l.page,[]);pages.get(l.page).push(l)}
 const byNumber=new Map(questions.map(q=>[q.number,q]));
 const table=cardWorkbookKey([...pages.values()],byNumber);
 return {...table,key:Object.fromEntries([...table.entries].map(([n,r])=>[n,r.answer]))};
}
// Use the same structured review reader for a separate answer-key PDF.
// Other key formats and version selection continue through the text parser.
function includeQuickPages(lines,keyPages){
 if(lines.some(l=>quickHeading.test(l.text))){
  const continuations=new Map(),sheets=new Set(lines.filter(l=>answerSheet.test(l.text)).map(l=>l.page));
  for(const l of lines)if(/^(?:\d{1,5}\s+[A-EX]\s*)+$/i.test(l.text))continuations.set(l.page,(continuations.get(l.page)||0)+1);
  for(const [page,count] of continuations)if(!sheets.has(page)&&count>=2&&keyPages.has(page-1))keyPages.add(page);
 }
}
function analyzePdfKey(lines,questions,variant=null){
 const text=lines.map(l=>l.text).join('\n'),expected=questions.map(q=>q.number);
 const base=analyzeKeyText(text,{variant,expected});
 // A separate multi-version exam must retain the established variant logic.
 if(base.versions.length>1||variant&&base.versions.length&&!base.versions.includes(String(variant).toUpperCase()))return base;
 const table=pdfReviewTableReport(lines,questions);
 if(!table.entries.size&&!table.conflicts.length&&!table.complex.length)return base;
 // Once an explicit review table is detected, do not read incidental pairs
 // from its summary, cover or blank answer sheet as contradictory keys.
 const keyPages=new Set(lines.filter(l=>reviewHeading(l)||keyHeader.test(l.text)).map(l=>l.page));
 includeQuickPages(lines,keyPages);
 const inside=analyzeKeyText(lines.filter(l=>keyPages.has(l.page)).map(l=>l.text).join('\n'),{variant,expected});
 const key={...inside.key},conflicts=new Set([...inside.conflicts,...table.conflicts]),complex=new Set([...inside.complex,...table.complex]);
 for(const [n,v] of Object.entries(table.key)){if(key[n]&&key[n]!==v)conflicts.add(+n);else key[n]=v}
 for(const n of [...conflicts,...complex])delete key[n];
 return {...inside,key,conflicts:[...conflicts],complex:[...complex],comments:Object.fromEntries([...table.entries].map(([n,r])=>[n,r.explanation])),pages:Object.fromEntries([...table.entries].map(([n,r])=>[n,r.page]))};
}
function parseCardWorkbook(lines,metadata={},filename=''){
 // Require actual card headers and a real review/answer-sheet section, not
 // simply a filename or a number mentioned in a table of contents.
 const pages=new Map();
 for(const l of lines){if(!pages.has(l.page))pages.set(l.page,[]);pages.get(l.page).push(l)}
 if(!lines.some(l=>reviewHeading(l)||quickHeading.test(l.text)))return null;
 const headings=lines.filter(l=>reviewHeading(l)||quickHeading.test(l.text)||answerSheet.test(l.text));
 const stop=Math.min(...headings.map(l=>l.page));
 if(!Number.isFinite(stop)||stop<=1)return null;
 const candidates=lines.filter(l=>l.page<stop&&cardWorkbookHeader(l.text));
 if(candidates.length<2||new Set(candidates.map(l=>cardWorkbookHeader(l.text).n)).size!==candidates.length)return null;
 const hint=workbookSubjectHint(lines,filename);
 const docInfo=inferDocumentInfo(lines,filename),fileHint=hint||fileSection(filename);
 // The cover describes a collection, not the original institution of every
 // adapted exercise. Do not assign PMPE/AOCP as provenance of authorial items.
 const clean=cleanPdfLines(lines),questions=[];
 const sections=new Map(),skip=new Set();
 for(const [page,ls] of pages){
  const first=ls.findIndex(l=>cardWorkbookHeader(l.text));if(first<0)continue;
  const top=ls.slice(0,first).filter(l=>l.y>l.height*.86);
  const label=top.find(l=>/^(Direitos sociais|Nacionalidade|Direitos pol[íi]ticos)$/i.test(l.text));
  if(label&&top.some(l=>/direito constitucional/i.test(l.text))){
   sections.set(page,{subject:'Direito Constitucional',topic:'Direitos e garantias fundamentais',subtopic:label.text,label:label.text});
   for(const l of top)if(l===label||/^Arts?\.\s*\d.*quest[õo]es$/i.test(l.text)||/direito constitucional/i.test(l.text))skip.add(l);
  }
 }
 let current=null,active=null;
 for(const l of clean){
  if(l.page>=stop)break;
  if(skip.has(l))continue;
  const head=cardWorkbookHeader(l.text);
  if(head){
   const section=sections.get(l.page)||hint;
   current=qBase({...head.info,...metadata,number:head.n,statement:'',type:'MC',page:l.page,endPage:l.page,sourceSection:section,confidence:'low'});
   questions.push(current);active=null;continue;
  }
  if(!current)continue;
  if(navFooter.test(l.text)||sectionTitle.test(l.text)||hint&&((l.y>l.height*.86&&cleanClass(l.text)===cleanClass(hint.topic))||cleanClass(l.text)===cleanClass(hint.label))||l.y>l.height*.91&&/\b(?:questoes|caderno|complemento)\b/.test(cleanClass(l.text)))continue;
  current.endPage=l.page;
  const m=l.text.match(altStart);
  if(m){active=(m[1]||m[2]||m[3]).toUpperCase();const a=current.alternatives.find(a=>a.label===active);a.content+=(a.content?'\n':'')+m[4];}
  else if(active){const a=current.alternatives.find(a=>a.label===active);a.content+=(a.content?'\n':'')+l.text;}
  else current.statement+=(current.statement?'\n':'')+l.text;
 }
 // Strong positive evidence only; other PDF formats retain the previous parser.
 if(questions.length!==candidates.length||questions.filter(q=>q.statement.trim()&&q.alternatives.filter(a=>a.content.trim()).length>=4).length<questions.length*.75)return null;
 // Read the entire quick-key page even when a column split moved its title.
 const keyPages=new Set(headings.filter(l=>!answerSheet.test(l.text)).map(l=>l.page));
 // Some exports continue the compact table without repeating its title.
 includeQuickPages(lines,keyPages);
 const report=analyzePdfKey(lines.filter(l=>keyPages.has(l.page)),questions,proofVariant(lines));
 const {key,conflicts,complex}=report;
 for(const q of questions){
  q.answer=useKey(q,key[q.number]);
  if(q.answer){q.explanation=report.comments?.[q.number]||'';q._keyPage=report.pages?.[q.number];}
  const section=sections.get(q.page);
  if(section&&(!q.subject||q.subject===section.subject)&&(!q.topic||q.topic===section.topic)){
   q.topic=section.topic;q.subtopic ||= section.subtopic;
  }
  q.confidence=q.statement.trim()&&q.alternatives.filter(a=>a.content.trim()).length===5&&q.answer?'high':'low';
  assignClassification(q,q.sourceSection,{},fileHint);
 }
 initialKeyIssues(questions,{key,conflicts,complex});return {questions,key,keyReport:{key,conflicts,complex},bodyLines:clean.filter(l=>l.page<stop),docInfo,fileHint,cardWorkbook:true};
}
// Structured exam parser for official layouts: standalone question numbers,
// ENEM-style headers, circled/plain letters and numbered judgment items.
// Keep the mature workbook parsers; accept this candidate only with strong
// structural evidence and no loss of well-formed legacy questions.
function examLineText(s){
 return String(s||'').replace(/[Ⓐ-Ⓔⓐ-ⓔ]/g,c=>String.fromCharCode((c.charCodeAt(0)>=0x24d0?c.charCodeAt(0)-0x24d0:c.charCodeAt(0)-0x24b6)+65)+')').replace(/[\u00a0\u202f]/g,' ').trim();
}
function examNumber(s,mode){
 if(smartAnswer(s)||numberedAnswer(s)||/^(?:\d{1,5}\s*[-–—]\s*\d{1,5}|\d{1,5}\s+de\s+\d{1,5})$/i.test(s))return null;
 let m;
 if(mode==='explicit'){m=s.match(/^(?:QUEST[ÃA]O|ITEM|QUESTION|Q\.)\s*(?:N[º°o.]\s*)?(\d{1,5})(?:\s+DE\s+\d{1,5})?\s*[.)º°:\-–—]?\s*(.*)$/i)}
 else if(mode==='bare'){m=s.match(/^\s*\[?(\d{1,5})\]?\s*$/);if(m)m[2]=''}
 else if(mode==='plain'){m=s.match(/^(\d{1,5})\s*[.)º°:\-–—]?\s+([^\d\s].*)$/)}
 else m=s.match(/^(\d{1,5})\s*[.)º°:\-–—]\s*(.*)$/);
 return m&&+m[1]>0?{n:+m[1],rest:m[2]||''}:null;
}
function examOption(s,loose=false){
 const strict=smartAlt(s);if(strict)return {...strict,strict:true};
 if(!loose)return null;
 const m=s.match(/^([A-E])\s+(.+)$/);
 return m?{label:m[1],content:m[2],strict:false}:null;
}
function examOptionRun(lines){
 // Prefer explicit markers; enable plain A text only with a coherent run of
 // at least four letters. Choose the most local A before B to avoid an
 // enunciado beginning with the Portuguese article “A”.
 const find=loose=>{
  let runs=[],current=null;
  for(let i=0;i<lines.length;i++){
   const a=examOption(lines[i].text,loose);if(!a||a.tf)continue;
   if(a.label==='A'){if(current)runs.push(current);current=[{...a,i}];continue}
   if(current&&a.label.charCodeAt(0)===65+current.length){current.push({...a,i});if(current.length===5){runs.push(current);current=null}}
  }
  if(current)runs.push(current);
  return runs.sort((a,b)=>b.length-a.length||b.filter(x=>x.strict).length-a.filter(x=>x.strict).length||b[0].i-a[0].i)[0]||[];
 };
 const strict=find(false);if(strict.length>=4)return strict;
 const loose=find(true);return loose.length>=4&&loose.length>strict.length?loose:strict;
}
function examContext(s){
 const range=s.match(/^(?:TEXTO(?:-BASE)?(?:\s+\w{1,12})?\s+(?:PARA|REFERENTE A|DAS?)|LEIA (?:O|A) (?:TEXTO|PASSAGEM)(?: A SEGUIR| ABAIXO)? PARA(?: RESPONDER (?:ÀS|AS))?|QUEST[ÕO]ES)\s*(?:AS?\s+QUEST[ÕO]ES\s*)?(\d{1,4})\s*(?:A|ATÉ|[-–—])\s*(\d{1,4})\b/i);
 if(range&&+range[2]>=+range[1]&&+range[2]-+range[1]<200)return {from:+range[1],to:+range[2],text:s};
 const r=rangeInstruction(s);if(r)return {...r,text:s};
 if(/^(?:com base|considerando|acerca|a respeito|no que se refere|em rela[çc][ãa]o|quanto|julgue|avalie|de acordo).{0,600}\b(?:julgue|itens? (?:a seguir|seguintes|subsequentes)|julgar)\b/i.test(s)||/^julgue (?:os|as) (?:itens|afirma[çc][õo]es)/i.test(s))return {from:null,to:null,text:s,tf:true};
 return null;
}
function parseStructuredExam(raw,metadata={},filename=''){
 const probe=raw.slice(0,Math.min(raw.length,1800)).map(l=>examLineText(l.text));
 const tf=metadata.type==='TF'||probe.some(s=>/\bjulgue\b.{0,180}\bitens?\b|\bitens?\b.{0,120}\b(?:certo|errado)\b|\bc[oó]digo C\b.{0,160}\bCERTO\b/i.test(s));
 const explicit=probe.filter(s=>examNumber(s,'explicit')).length,bare=probe.filter(s=>examNumber(s,'bare')).length;
 const circled=raw.slice(0,1800).some(l=>/[Ⓐ-Ⓔⓐ-ⓔ]/.test(l.text));
 const loose=probe.filter(s=>/^[A-E]\s+\S/.test(s)).length;
 if(!tf&&explicit<2&&bare<2&&!circled&&loose<8)return null;
 const docInfo=inferDocumentInfo(raw,filename),fileHint=fileSection(filename),metadataClean=smartMetadata(metadata);
 let clean=cleanPdfLines(raw).map(l=>({...l,text:examLineText(l.text)})).flatMap(smartSplitLine);
 const finalIndex=clean.findIndex((l,i)=>keyHeader.test(l.text)&&Object.keys(keyFromText(clean.slice(i+1,i+26).map(x=>x.text).join('\n'))).length>=2);
 const keyReport=finalIndex>=0?analyzeKeyText(clean.slice(finalIndex+1).map(x=>x.text).join('\n'),{variant:proofVariant(raw),allowComments:/comentado|fundamento/i.test(clean[finalIndex].text)}):{key:{},conflicts:[],complex:[]};
 if(finalIndex>=0)clean=clean.slice(0,finalIndex);
 const end=clean.findIndex(l=>/^(?:PROVA|QUEST[ÃA]O)\s+DISCURSIVA\s*$/i.test(l.text));if(end>0)clean=clean.slice(0,end);
 const modes=tf?['plain','explicit','bare','punct']:['explicit','bare','punct'];
 const results=[];
 for(const mode of modes){
  let starts=[];
  for(let i=0;i<clean.length;i++){
   const l=clean[i],st=examNumber(l.text,mode);
   if(!st||mode==='bare'&&Number.isFinite(l.y)&&l.height&&(l.y<l.height*.09||l.y>l.height*.94))continue;
   starts.push({...st,i});
  }
  if(starts.length<2)continue;
  const contexts=[];
  for(let i=0;i<clean.length;i++){let c=examContext(clean[i].text);if(c)contexts.push({...c,i})}
  const questions=[];
  let last=0;
  for(let ai=0;ai<starts.length;ai++){
   const st=starts[ai],next=starts[ai+1],l=clean[st.i];
   if(st.n<=last||last&&st.n-last>25)continue;
   const ctxAfter=contexts.find(c=>c.i>st.i&&c.i<(next?.i??clean.length));
   const stop=Math.min(ctxAfter?.i??clean.length,next?.i??clean.length);
   const body=clean.slice(st.i+1,stop);
   const firstSection=body.findIndex(x=>/^(?:ESPA[ÇC]O LIVRE|RASCUNHO|FOLHA DE RESPOSTAS)\s*$/i.test(x.text));
   if(firstSection>=0)body.splice(firstSection);
   let q=qBase({...metadataClean,number:st.n,statement:st.rest,page:l.page,endPage:l.page,type:tf?'TF':'MC',sourceSection:l.sectionContext||null,confidence:'low'});
   const run=examOptionRun(body);
   let answer=null,comment=[],statement=[];
   if(run.length>=4){
    q.type='MC';
    statement=body.slice(0,run[0].i).map(x=>x.text);
    let finishAt=body.length;
    for(let j=run.at(-1).i+1;j<body.length;j++){const a=smartAnswer(body[j].text);if(a){answer=a;finishAt=j;comment=body.slice(j+1).map(x=>x.text);break}}
    for(let j=0;j<run.length;j++){
     const a=run[j],to=run[j+1]?.i??finishAt;
     q.alternatives.find(x=>x.label===a.label).content=[a.content,...body.slice(a.i+1,to).map(x=>x.text)].filter(Boolean).join('\n');
    }
   }else if(tf){
    const nextExpected=next&&next.n===st.n+1;
    // A single stray figure number or instruction is not a judgment item.
    if(!nextExpected&&(!last||st.n!==last+1))continue;
    const ansI=body.findIndex(x=>smartAnswer(x.text));
    statement=(ansI>=0?body.slice(0,ansI):body).map(x=>x.text);
    if(ansI>=0){answer=smartAnswer(body[ansI].text);comment=body.slice(ansI+1).map(x=>x.text)}
    q.alternatives=[{label:'A',content:'Certo'},{label:'B',content:'Errado'}];
   }else continue;
   q.statement=[st.rest,...statement].filter(Boolean).join('\n').trim();if(!q.statement||q.statement.length<4)continue;
   // Attach explicitly ranged text or the most recent judgment command.
   const shared=contexts.filter(c=>c.i<st.i&&(c.from===null?tf&&c.tf:st.n>=c.from&&st.n<=c.to)).at(-1);
   if(shared){
    const first=starts.find(a=>a.i>shared.i);
    const text=clean.slice(shared.i,first?.i??shared.i+1).map(x=>x.text).join('\n').trim();
    if(text&&text!==q.statement)q.statement=text+'\n\n'+q.statement;
   }
   q.endPage=body.at(-1)?.page||l.page;q.explanation=comment.join('\n');
   const keyValue=keyReport.key[st.n];
   if(keyReport.conflicts.includes(st.n)||keyReport.complex.includes(st.n)||answer&&keyValue&&useKey(q,answer)!==useKey(q,keyValue)){q.keyIssue='Gabarito ambíguo ou divergente.';q.answer=null}
   else q.answer=useKey(q,keyValue||answer);
   q.confidence=q.type==='TF'||run.length>=4?'high':'low';
   assignClassification(q,q.sourceSection,docInfo,fileHint);
   questions.push(q);last=st.n;
  }
  if(questions.length>=2){const complete=questions.filter(smartAssessment).length,gaps=questions.slice(1).reduce((n,q,i)=>n+Math.max(0,q.number-questions[i].number-1),0);results.push({questions,key:keyReport.key,keyReport,bodyLines:clean,docInfo,fileHint,structured:true,mode,rank:complete*10-gaps})}
 }
 return results.sort((a,b)=>b.rank-a.rank)[0]||null;
}
// Numbered cards with a separate answer sheet and a numbered review.
// PDF.js may read the right half of the key after the first explanations.
function parseAlignedWorkbook(raw,metadata,filename){
 const sheet=raw.find(l=>/^folha de respostas$/i.test(l.text.trim()));
 const review=raw.find(l=>/^gabarito comentado$/i.test(l.text.trim())&&l.page>=sheet?.page);
 if(!review||metadata.type==='TF')return null;
 const heading=/^(\d{1,4})\s+Alternativa\s+([A-E])\b/i;
 const ordered=raw.filter(l=>l.y>l.height*.055&&l.y<l.height*.945)
  .sort((a,b)=>a.page-b.page||b.y-a.y||a.x-b.x);
 const refs=ordered.filter(l=>l.page>=review.page&&heading.test(l.text));
 if(!refs.length)return null;
 const numberX=refs[0].x/refs[0].width;
 // Use the repeated option column, distinct from leading articles in prose.
 const marks=new Map();
 for(const l of ordered){
  if(l.page>=sheet.page)break;
  const m=l.text.match(/^([A-E])\s+/);
  if(m){const x=Math.round(l.x/l.width*200);if(!marks.has(x))marks.set(x,new Set());marks.get(x).add(m[1])}
 }
 const optionX=[...marks].find(([x,set])=>x>numberX*200&&set.size>=4)?.[0];
 if(!optionX)return null;
 const words=['assinale','alternativa','quanto','conceito','correta','incorreta','questão','informática'];
 function repair(text){
  for(const word of words){
   const pattern=new RegExp('(?<!\\p{L})'+[...word].join(' *')+'(?!\\p{L})','giu');
   text=text.replace(pattern,m=>m.replace(/ /g,''));
  }
  return text;
 }
 const key={},conflicts=new Set(),comments=new Map(),pages={};
 function add(n,v,page){
  if(key[n]&&key[n]!==v)conflicts.add(n);
  else {key[n]=v;pages[n]=page}
 }
 let table=false,inReview=false,current=null;
 const compact=t=>t.replace(/\s/g,'').toUpperCase();
 // Letter-spaced subject banners belong to the following card, never option E.
 const historyTitle='História de Pernambuco';
 const historyLabel=compact(historyTitle);
 for(const l of ordered){
  if(l.page<sheet.page)continue;
  const t=l.text.trim();
  if(/^gabarito$/i.test(t)){table=true;continue}
  if(l===review){inReview=true;continue}
  if(!inReview){
   if(table&&/^(?:\d{1,4}\s+[A-EX]\s*)+$/.test(t))
    for(const m of t.matchAll(/(\d{1,4})\s+([A-EX])/g))add(+m[1],m[2],l.page);
   continue;
  }
  const m=t.match(heading);
  if(m){
   current=+m[1];add(current,m[2].toUpperCase(),l.page);
   if(comments.has(current))conflicts.add(current);
   comments.set(current,[]);continue;
  }
  if(current&&!['INFORMÁTICA','DIREITOSHUMANOS',historyLabel].includes(compact(t)))comments.get(current).push(t);
 }
 const questions=[],hint=workbookSubjectHint(raw,filename)||fileSection(filename);
 let q=null,option=null,context=[],contextFor=null,section=null;
 for(const l of ordered){
  if(l.page>=sheet.page)break;
  const t=l.text.trim(),label=compact(t);
  const intro=label.match(/^TEXTOPARAAQUESTÃO(\d+)$/);
  if(intro){contextFor=+intro[1];context=[];continue}
  if(label===historyLabel){
   section={subject:'História',topic:historyTitle,label:historyTitle};
   continue;
  }
  if(label==='DIREITOSHUMANOS'){
   section=hint?.rights?hint:{subject:'Direitos Humanos',label:'Direitos Humanos'};
   continue;
  }
  if(label==='INFORMÁTICA'){
   section={subject:'Informática',label:'Informática'};
   if(hint?.subject===section.subject)Object.assign(section,hint);
   if(/^windows\.pdf$/i.test(filename))section.topic='Sistemas operacionais';
   continue;
  }
  const start=t.match(/^(\d{1,4})\s+(.+)$/);
  if(start&&Math.abs(l.x/l.width-numberX)<.005){
   const n=+start[1];
   q=qBase({...metadata,number:n,type:'MC',statement:[...(contextFor===n?context:[]),repair(start[2])].join('\n'),
    page:l.page,endPage:l.page,sourceSection:section,confidence:'low'});
   questions.push(q);option=null;contextFor=null;continue;
  }
  if(contextFor){context.push(t);continue}
  if(!q)continue;
  q.endPage=l.page;
  const m=t.match(/^([A-E])\s+(.+)$/);
  if(m&&Math.abs(l.x/l.width*200-optionX)<.65){
   option=q.alternatives.find(a=>a.label===m[1]);
   if(option.content)return null;
   option.content=m[2];
  }else if(option)option.content+='\n'+t;
  else q.statement+='\n'+t;
 }
 if(!questions.length||questions.filter(q=>comments.has(q.number)&&q.alternatives.filter(a=>a.content).length>=4).length<questions.length*.75)return null;
 for(const q of questions){
  q.answer=useKey(q,key[q.number]);q._keyPage=pages[q.number];
  if(!conflicts.has(q.number))q.explanation=(comments.get(q.number)||[]).join('\n');
  if(q.answer&&q.alternatives.every(a=>a.content))q.confidence='high';
  assignClassification(q,q.sourceSection,{},hint);
 }
 for(const n of conflicts)delete key[n];
 const keyReport={key,conflicts:[...conflicts],complex:[]};
 initialKeyIssues(questions,keyReport);
 return {questions,key,keyReport,fileHint:hint,docInfo:{},bodyLines:ordered.filter(l=>l.page<sheet.page)};
}
function parsePdfCandidates(lines,metadata={},filename=''){
 const aligned=parseAlignedWorkbook(lines,metadata,filename);if(aligned)return aligned;
 const cards=parseCardWorkbook(lines,metadata,filename);if(cards)return cards;
 const legacy=isLongWorkbook(lines)?parseLongQuestions(lines,metadata,filename):parseQuestionsStandard(lines,metadata,filename);
 const best=typeof smartPreferAdaptive==='function'?smartPreferAdaptive(lines,legacy,metadata,filename):legacy;
 if(typeof smartAssessment!=='function')return best;
 if(best.large&&best.questions.length>=130&&metadata.type!=='TF'&&best.questions.filter(smartAssessment).length/best.questions.length>.96)return best;
 const candidate=parseStructuredExam(lines,metadata,filename);
 if(candidate){const a=smartQuality(candidate),b=smartQuality(best);if(a.complete>b.complete&&a.keys>=Math.min(b.keys,a.complete)||a.complete===b.complete&&a.keys>=b.keys&&a.options>=b.options&&candidate.questions.length===best.questions.length&&(a.options>b.options||lines.some(l=>/^(?:texto|leia).{0,80}quest[õo]es\s+\d+\s*(?:a|até|–|-)\s*\d+/i.test(l.text))&&candidate.questions.some(q=>/^(?:texto|leia).{0,80}quest[õo]es/i.test(q.statement))||candidate.questions.some(q=>q.type==='TF')&&!best.questions.some(q=>q.type==='TF')))return candidate;}
 return best;
}

function proofVariant(lines){
 let versions=new Set(),priority=0;
 for(const l of lines){if(l.page>2)break;const s=l.text;if(s.length<=100&&(!Number.isFinite(l.y)||!l.height||l.y>l.height*.62)){const v=keyVariantInfo(s);if(v&&v.priority>=priority){if(v.priority>priority){versions=new Set();priority=v.priority}versions.add(v.value)}}}
 return versions.size===1?[...versions][0]:null;
}
function applyKeyReport(questions,key,report,{manual=false}={}){
 let applied=0,issues=0,matched=new Set(),counts=new Map();
 for(const q of questions)counts.set(q.number,(counts.get(q.number)||0)+1);
 const conflicts=new Set(report.conflicts||[]),complex=new Set(report.complex||[]);
 for(const q of questions){
  const n=q.number,raw=report.key?.[n],answer=useKey(q,raw);
  if(raw||conflicts.has(n)||complex.has(n))matched.add(n);
  let issue=complex.has(n)?'Gabarito com múltiplas respostas ou subitens; requer conferência.':conflicts.has(n)?'Gabaritos divergentes no arquivo; selecione a resposta correta.':raw&&counts.get(n)>1?'Numeração repetida; gabarito não associado automaticamente.':raw&&!answer?'Gabarito incompatível com as alternativas.':answer&&q.answer&&q.answer!==answer&&!manual?'Gabarito externo diverge do já extraído. Confira ambos.':'';
  if(issue){q.answer=null;q.keyIssue=issue;q.reviewed=false;delete key[n];issues++;continue}
  if(answer){q.answer=answer;delete q.keyIssue;key[n]=raw;if(!q.explanation&&report.comments?.[n])q.explanation=report.comments[n];applied++}
 }
 const total=Object.keys(report.key||{}).length;
 return {applied,issues,unmatched:Math.max(0,total-[...matched].filter(n=>report.key?.[n]).length)};
}
function initialKeyIssues(questions,report){
 if(!report)return;
 const c=new Set(report.conflicts||[]),m=new Set(report.complex||[]),counts=new Map();
 for(const q of questions)counts.set(q.number,(counts.get(q.number)||0)+1);
 for(const q of questions){if(report.key?.[q.number]&&counts.get(q.number)>1)c.add(q.number);if(c.has(q.number)||m.has(q.number)){q.answer=null;q.keyIssue=m.has(q.number)?'Gabarito com múltiplas respostas ou subitens; requer conferência.':'Gabarito divergente ou ambíguo na fonte.';q.confidence='low'}}
}
async function parsePdfDraft(file,keyFile,meta,progress=()=>{},keepPreview=true){
 const d={busy:true,progress:0,status:'Abrindo PDF…',questions:[],idx:0,metadata:Object.fromEntries(Object.entries(meta).filter(([k])=>k!=='ocrSignal')),file,keyFile,name:meta.name||file.name.replace(/\.pdf$/i,'')};
 let pdf;
 try{
 progress('Abrindo PDF…',0);
 pdf=await loadPDF(file);d.pdf=pdf;d.pageCount=pdf.numPages;
 progress('Extraindo texto localmente…',0);
 const extracted=await extractPDF(pdf,(n,total,message)=>progress(message||'Página '+n+' de '+total,pct(n,total)),{ocrMode:meta.ocrMode,signal:meta.ocrSignal});
 progress('Organizando questões e gabaritos…',100);await new Promise(r=>setTimeout(r,0));
let {questions,key,docInfo,fileHint,keyReport}=parseQuestions(extracted.lines,typeof smartMetadata==='function'?smartMetadata(meta):meta,file.name);
d.autoDocInfo=docInfo;d.fileHint=fileHint;d.proofVariant=proofVariant(extracted.lines);
let hadNone=!questions.length;if(hadNone){questions=[qBase({...meta,number:1,page:1,endPage:1,confidence:'low',statement:'',alternatives:meta.type==='TF'?[{label:'A',content:'Certo'},{label:'B',content:'Errado'}]:keys.map(label=>({label,content:''}))})]}
initialKeyIssues(questions,keyReport||key._report);
const keyWarnings=ocrDraftWarnings(extracted);flagOcrDraft(questions,extracted);
if(keyFile){
 progress('Lendo gabarito separado…',100);let kp=await loadPDF(keyFile);
 try{const kl=await extractPDF(kp,(n,total,message)=>progress(message||'Gabarito: página '+n+' de '+total,pct(n,total)),{keyMode:true,ocrMode:meta.ocrMode,signal:meta.ocrSignal}),report=analyzePdfKey(kl.lines,questions,d.proofVariant);
 const stats=applyKeyReport(questions,key,report);flagOcrDraft(questions,kl,true);keyWarnings.push(...ocrDraftWarnings(kl,'Gabarito separado'));if(!stats.applied||stats.issues||stats.unmatched)keyWarnings.push('Gabarito separado: '+stats.applied+' associados, '+stats.issues+' pendências, '+stats.unmatched+' números sem questão. Confira o caderno/tipo da prova.');
 }finally{await kp.destroy()}
}
if(meta.manualKey){const stats=applyKeyReport(questions,key,analyzeKeyText(meta.manualKey),{manual:true});if(stats.issues)keyWarnings.push(stats.issues+' respostas digitadas têm conflito ou formato não compatível.');}
for(let q of questions){if(!q.answer&&q.keyIssue)delete key[q.number];if(typeof safeSourceUrl==='function'&&meta.sourceUrl)q.sourceUrl=safeSourceUrl(meta.sourceUrl)}
let warnings=[...keyWarnings];
if(questions.some(q=>q.requiresStatement&&!q.statement.trim()))warnings.push('Há questão(ões) com alternativas recuperadas, mas sem enunciado na fonte. Preencha somente com conteúdo confirmado.');
if(questions.some(q=>q.keyIssue))warnings.push('Há gabaritos ambíguos, múltiplos ou incompatíveis; consulte as questões pendentes.');
if(hadNone)warnings.push('Nenhuma questão reconhecida automaticamente. Confira o PDF original; tente OCR reforçado se o arquivo estiver escaneado ou cadastre manualmente.');
else{
 const questionNumbers=new Set(questions.map(q=>Number(q.number)));
 const absent=questions.filter(q=>!q.answer).length;if(absent)warnings.push(absent+' de '+questions.length+' questões ainda sem gabarito confirmado. Use Somente pendentes para conferir.');
 const missingFromKey=Object.keys(key).map(Number).filter(n=>!questionNumbers.has(n));
 if(missingFromKey.length)warnings.push('O gabarito contém '+missingFromKey.length+' número(s) não detectado(s) como questões: '+missingFromKey.slice(0,16).join(', ')+(missingFromKey.length>16?'…':'')+'. Confira se faltam questões.');
 const seenNumbers=new Set(),duplicates=questions.filter(q=>seenNumbers.has(q.number)||!seenNumbers.add(q.number));
 if(duplicates.length)warnings.push('Há '+duplicates.length+' numeração(ões) repetida(s). Confira a separação.');
 if(extracted.withText<pdf.numPages)warnings.push('Algumas páginas não forneceram texto suficiente. Confira se faltam questões.');
}
Object.assign(d,{busy:false,questions,key,idx:0,originalPage:questions[0].page,sourceKind:'pdf',warning:warnings.join(' '),extractionQuality:{pages:pdf.numPages,textPages:extracted.withText,ocr:extracted.ocrPages?.length||0,weakOcr:extracted.ocrPages?.filter(x=>x.confidence<85).length||0,failedOcr:extracted.ocrFailed?.length||0,columns:extracted.pages.filter(p=>p.some(l=>l.split)).length,keyPages:keyFile?'Gabarito separado consultado':'Gabarito no próprio PDF ou manual'}});
 return d;
 }catch(e){if(pdf)await pdf.destroy().catch(()=>{});d.pdf=null;throw e}
 finally{if(!keepPreview&&d.pdf){await d.pdf.destroy().catch(()=>{});d.pdf=null;}}
}
async function parseImport(meta){
 if(!selectedPdfFile)return toast('Selecione um PDF da prova.');
 if(draft?.busy)return;
 if(!dbOK)return toast('O banco local não está disponível neste navegador.');
 const file=selectedPdfFile,keyFile=selectedKeyFile,controller=typeof beginOcrImport==='function'?beginOcrImport():null;
 draft={busy:true,progress:0,status:'Abrindo PDF…',file,questions:[]};render();
 try{
 const parsed=await parsePdfDraft(file,keyFile,{...meta,ocrSignal:controller?.signal},(status,progress)=>{draft.status=status;draft.progress=progress;const x=$('#import-progress');if(x)x.style.width=progress+'%';const t=$('#import-progress-text');if(t)t.textContent=status;});
 draft=parsed;updateDraftDiagnostics();render();toast(draft.questions.length+' questão(ões) para revisão.');
 }catch(e){console.error(e);draft=null;render();toast(e.name==='AbortError'?'Extração cancelada. Nenhum caderno publicado.':'Não foi possível ler o PDF: '+(e.message||e))}
 finally{if(controller)endOcrImport(controller)}
}
async function showPdfPage(pdf,p,holder){if(!pdf||!holder)return;holder.innerHTML='<div class="empty"><div class="spinner"></div>Renderizando página…</div>';try{let page=await pdf.getPage(Math.max(1,Math.min(pdf.numPages,p))),base=page.getViewport({scale:1}),scale=Math.min(1.65,Math.max(.7,(holder.clientWidth||450)/base.width*1.3)),viewport=page.getViewport({scale});if(!holder.isConnected)return;let canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);holder.replaceChildren(canvas);await page.render({canvas,canvasContext:canvas.getContext('2d'),viewport}).promise;if(!canvas.isConnected)return;}catch(e){if(holder.isConnected)holder.textContent='Não foi possível renderizar esta página: '+e.message}}
function captureCurrentPage(){const canvas=$('#pdf-preview canvas');if(!canvas)return toast('Aguarde a página carregar.');const img=canvas.toDataURL('image/jpeg',.78);draft.questions[draft.idx].image=img;render();toast('Página original anexada à questão.')}
function applyDraftFields(){if(!draft||draft.busy)return;let form=$('#draft-form');if(!form)return;let q=draft.questions[draft.idx];const before=typeof questionFingerprint==='function'?questionFingerprint(q)+'|'+questionAnswerIdentity(q):'';let fd=new FormData(form);for(let key of ['statement','subject','topic','subtopic','board','year','institution','position','difficulty','explanation','sourceUrl','sourceRef']){let v=fd.get(key)||'';if(key==='sourceUrl'&&typeof safeSourceUrl==='function')v=safeSourceUrl(v);if(typeof lockClassificationField==='function')lockClassificationField(q,key,v);if(q.classification?.sources?.[key]&&String(q[key]||'')!==v){delete q.classification.sources[key];if(!Object.keys(q.classification.sources).length)delete q.classification;}q[key]=v;}q.number=Number(fd.get('number'))||q.number;q.page=Math.max(1,Math.min(draft.pageCount,Number(fd.get('page'))||q.page));q.endPage=Math.max(q.page,Math.min(draft.pageCount,Number(fd.get('endPage'))||q.endPage||q.page));const previousAnswer=q.answer;q.answer=fd.get('answer')||null;if(q.answer&&q.answer!==previousAnswer)delete q.keyIssue;if(q.statement.trim())delete q.requiresStatement;q.type=fd.get('type')||'MC';q.alternatives=(q.type==='TF'?['A','B']:keys).map(label=>({label,content:String(fd.get('alt_'+label)||'')}));if(typeof questionFingerprint==='function'&&before!==questionFingerprint(q)+'|'+questionAnswerIdentity(q)){q.reviewed=true;}updateDraftDiagnostics();}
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
   const {_sourceText,_keyPage,sourceSection,keyIssue,requiresStatement,ocrIssue,...clean}=q;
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

function pdfExtractionPanel(d){const x=d?.extractionQuality;if(!x)return '';const total=d.questions.length,answered=d.questions.filter(q=>q.answer).length;return '<details class="panel small" style="margin-top:12px"><summary>Diagnóstico da extração · '+x.textPages+'/'+x.pages+' páginas com texto · '+answered+'/'+total+' gabaritos</summary><div class="stack" style="margin-top:10px"><small>Colunas detectadas: '+x.columns+' página(s). OCR: '+x.ocr+' página(s), '+x.weakOcr+' de baixa confiança, '+x.failedOcr+' não reconhecida(s) com segurança.</small><small>'+esc(x.keyPages)+'; cobertura de gabarito: '+pct(answered,total)+'% (não é uma medida de exatidão). Compare a fonte original e anexe páginas com imagens ou fórmulas não extraídas.</small></div></details>'}

// Promote ambiguous bare numbers only with independent layout and answer evidence.
function pdfScoredLines(lines){
 let last=0,labels=new Set(),inKey=false;
 return lines.map((l,i)=>{
  if(keyHeader.test(l.text))inKey=true;
  if(/^quest[ãa]o\s+\d+/i.test(l.text))inKey=false;
  if(inKey)return l;
  const a=l.text.match(altStart);
  if(a){labels.add(a[1]||a[2]||a[3]);return l}
  const explicit=recognizeStart(l.text);
  if(explicit){last=explicit.n;labels.clear();return l}
  const m=l.text.match(/^(\d{1,4})\s+([A-ZÀ-Ú].{4,})$/);
  if(!m||!l.h||!+m[1]||last&&labels.size<3||l.italic&&!l.bold)return l;
  const n=+m[1],prev=lines[i-1];
  let score=(n===last+1?2:0)+(l.bold?2:0)+(l.h>(prev?.h||12)*1.12?1:0);
  if(!prev||prev.page!==l.page||prev.y-l.y>l.h*1.65)score++;
  if(l.x<l.width*.17||l.split&&Math.abs(l.x-l.width*.52)<l.width*.1)score++;
  if(labels.size>=3)score++;
  if(score<4)return l;
  const after=new Set();
  for(let j=i+1;j<Math.min(lines.length,i+40);j++){
   const t=lines[j].text,alt=t.match(altStart);
   if(keyHeader.test(t)||recognizeStart(t)||/^\d{1,4}\s+[A-ZÀ-Ú]/.test(t))break;
   if(alt)after.add((alt[1]||alt[2]||alt[3]).toUpperCase());
   if(after.size>=3)break;
  }
  if(!['A','B','C'].every(k=>after.has(k)))return l;
  last=n;labels.clear();return {...l,text:'QUESTÃO '+n+' '+m[2]};
 });
}
function parseQuestions(lines,metadata={},filename=''){
 const scored=lines.some(l=>l.h)?pdfScoredLines(lines):lines;
 let result=parsePdfCandidates(scored,metadata,filename);
 if(scored.some((l,i)=>l!==lines[i])&&typeof smartQuality==='function'){
  const original=parsePdfCandidates(lines,metadata,filename),a=smartQuality(original),b=smartQuality(result);
  if(a.complete>b.complete||a.keys>b.keys||a.complete===b.complete&&a.options>b.options)result=original;
 }
 return result;
}
