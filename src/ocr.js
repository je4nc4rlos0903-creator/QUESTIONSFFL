// Tesseract.js runs in a single local Web Worker. No document content is sent
// to a server. The model and runtime are same-origin, versioned static files.
const OCR_ROOT='assets/ocr-v1/';
const OCR_ASSETS=['tesseract.min.js','worker.min.js','tesseract-core-lstm.js','tesseract-core-lstm.wasm','por.traineddata.gz'];
let ocrScriptPromise=null,ocrImportController=null,ocrPreparing=false;
function ocrAsset(name=''){return new URL(OCR_ROOT+name,document.baseURI).href}
function beginOcrImport(){ocrImportController=new AbortController();return ocrImportController}
function endOcrImport(controller){if(ocrImportController===controller)ocrImportController=null}
function cancelOcrImport(){if(!ocrImportController)return;ocrImportController.abort();const t=document.querySelector('#import-progress-text');if(t)t.textContent='Cancelando processamento…'}
function abortOCR(signal){if(signal?.aborted)throw new DOMException('Extração cancelada.','AbortError')}
function ocrRace(promise,signal,ms=180000){
 abortOCR(signal);
 return new Promise((resolve,reject)=>{
  const stop=()=>finish(reject,new DOMException('Extração cancelada.','AbortError'));
  const timer=setTimeout(()=>finish(reject,Error('O OCR excedeu o tempo limite.')),ms);
  let ended=false;
  function finish(fn,value){if(ended)return;ended=true;clearTimeout(timer);signal?.removeEventListener('abort',stop);fn(value)}
  signal?.addEventListener('abort',stop,{once:true});
  Promise.resolve(promise).then(v=>finish(resolve,v),e=>finish(reject,e));
 });
}
function ocrAvailable(){return typeof document!=='undefined'&&typeof document.createElement==='function'&&typeof Worker!=='undefined'&&typeof WebAssembly!=='undefined'}
async function fetchOcrAssets(signal,progress=()=>{}){
 // Cache only versioned runtime files. Avoid fetching multiple large assets at once.
 for(let i=0;i<OCR_ASSETS.length;i++){
  abortOCR(signal);progress('Preparando OCR em português ('+(i+1)+'/'+OCR_ASSETS.length+')…');
  const response=await fetch(ocrAsset(OCR_ASSETS[i]),{signal,credentials:'same-origin'});
  if(!response.ok)throw Error('Motor OCR indisponível. Conecte-se à internet e tente novamente.');
  // Drain response so the server/cache completes the download.
  await response.arrayBuffer();
 }
}
async function prepareOcrOffline(){
 if(ocrPreparing||ocrImportController)return;
 ocrPreparing=true;let button=document.querySelector('[data-action="ocr-prepare"]');if(button)button.disabled=true;
 try{
  if(!('serviceWorker' in navigator)||!('caches' in window))throw Error('O navegador não oferece cache offline. O OCR pode ser usado quando conectado.');
  if(!navigator.serviceWorker.controller)throw Error('Atualize a página uma vez para ativar o modo offline.');
  await fetchOcrAssets(null,m=>toast(m));
  const saved=await Promise.all(OCR_ASSETS.map(n=>caches.match(ocrAsset(n))));if(saved.some(x=>!x))throw Error('O navegador não conseguiu armazenar todos os arquivos OCR. Verifique o espaço disponível.');
  toast('Motor e modelo de português baixados para uso offline neste navegador.');
 }catch(e){toast(e.message||'Não foi possível preparar o OCR.')}
 finally{ocrPreparing=false;if(button?.isConnected)button.disabled=false}
}
function loadOcrScript(){
 if(globalThis.Tesseract?.createWorker)return Promise.resolve(globalThis.Tesseract);
 if(!ocrScriptPromise)ocrScriptPromise=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src=ocrAsset('tesseract.min.js');
  script.onload=()=>globalThis.Tesseract?.createWorker?resolve(globalThis.Tesseract):reject(Error('Motor OCR não carregado'));
  script.onerror=()=>reject(Error('OCR indisponível. Conecte-se à internet para baixar o motor local.'));
  document.head.append(script);
 }).catch(e=>{ocrScriptPromise=null;throw e});
 return ocrScriptPromise;
}
async function createLocalOcr(signal,onStatus){
 await fetchOcrAssets(signal,onStatus);
 const lib=await ocrRace(loadOcrScript(),signal,60000);
 let active=true;
 const workerPromise=lib.createWorker('por',1,{
  workerPath:ocrAsset('worker.min.js'),corePath:ocrAsset('tesseract-core-lstm.js'),
  langPath:ocrAsset(),workerBlobURL:false,cacheMethod:'none',
  logger:m=>{if(active&&m.status==='recognizing text')onStatus('Reconhecendo imagem · '+Math.round(m.progress*100)+'%')},
  errorHandler:()=>{}
 });
 let worker;
 try{worker=await ocrRace(workerPromise,signal,120000)}
 catch(e){active=false;workerPromise.then(w=>w.terminate()).catch(()=>{});throw e}
 return {worker,stop:async()=>{active=false;await worker.terminate().catch(()=>{})}};
}
// Reliable text is retained. Short cover pages and sparse gabaritos are not
// re-read unless no usable words/pairs are present or text encoding is damaged.
function ocrTextProfile(lines,keyMode=false){
 const text=lines.map(l=>l.text).join('\n'),chars=text.replace(/\s/g,'').length;
 const letters=(text.match(/[\p{L}\p{N}]/gu)||[]).length,bad=(text.match(/[\uFFFD\u0000-\u0008\u000E-\u001F\uE000-\uF8FF]/g)||[]).length;
 const words=(text.match(/[\p{L}]{2,}/gu)||[]).length;
 const marks=(text.match(/(?:^|\n)\s*(?:\d{1,4}[.)]|[A-E][.)]|QUEST[ÃA]O)/gi)||[]).length;
 const pairs=keyMode?Object.keys(keyFromText(text)).length:0;
 return {chars,letters,bad,words,marks,pairs,quality:Math.max(0,letters-bad*10)+marks*12+pairs*15};
}
function shouldOcrPage(lines,mode,keyMode=false,image=false){
 if(mode==='off')return false;if(mode==='force')return true;
 const p=ocrTextProfile(lines,keyMode);
 const corrupt=p.chars>90&&p.words>8&&!p.marks&&!p.pairs&&
  !lines.some(l=>/\b(?:de|para|com|em|que|por|uma|dos|das|ao|não)\b/i.test(l.text))&&
  lines.some(l=>/[bcdfghjklmnpqrstvwxyz]{8,}|[\u0370-\u052f]{10,}/i.test(l.text));
 return corrupt||image&&p.chars<450&&!p.pairs&&p.marks<2||p.chars===0||p.bad>Math.max(2,p.chars*.025)||
   (keyMode?p.pairs===0&&p.words<5:p.chars<45&&p.words<6&&p.marks===0)||
   (p.chars>40&&p.letters/p.chars<.45);
}
function ocrPageScale(view){const cap=typeof navigator!=='undefined'&&navigator.deviceMemory&&navigator.deviceMemory<=4?3200000:4500000;return Math.min(300/72,Math.sqrt(cap/(view.width*view.height)),3000/Math.max(view.width,view.height))}
// Local mean via summed-area table. Allocated only for the bounded retry.
function ocrAdaptive(p,w,h){
 const stride=w+1,sums=new Uint32Array(stride*(h+1)),radius=Math.max(12,Math.round(w/60));
 for(let y=0;y<h;y++){
  let row=0;
  for(let x=0;x<w;x++){
   row+=p[(y*w+x)*4];sums[(y+1)*stride+x+1]=row+sums[y*stride+x+1];
  }
 }
 for(let y=0;y<h;y++){
  const top=Math.max(0,y-radius),bottom=Math.min(h,y+radius+1);
  for(let x=0;x<w;x++){
   const left=Math.max(0,x-radius),right=Math.min(w,x+radius+1),i=(y*w+x)*4;
   const mean=(sums[bottom*stride+right]-sums[top*stride+right]-sums[bottom*stride+left]+sums[top*stride+left])/((right-left)*(bottom-top));
   p[i]=p[i+1]=p[i+2]=p[i]<mean*.89?0:255;
  }
 }
}
// Only crop when both sides contain ink on many rows and the gutter is empty.
function ocrGutter(canvas){
 const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d'),ink=new Uint32Array(w);
 let both=0;
 for(let y=10;y<h-10;y+=4){
  const p=ctx.getImageData(0,y,w,1).data;
  let left=0,right=0;
  for(let x=10;x<w-10;x++)if(p[x*4]<110){
   ink[x]++;if(x<w*.42)left++;if(x>w*.57)right++;
  }
  if(left>5&&right>5)both++;
 }
 if(both<h*.014)return 0;
 let start=0,best=w*.025,mid=0;
 for(let x=Math.floor(.4*w);x<w*.61;x++){
  if(ink[x]){start=0;continue}
  if(!start)start=x;
  if(x-start>best){best=x-start;mid=Math.round((start+x)/2)}
 }
 return mid;
}
// Estimate the baseline slope from a sparse projection. Reject ambiguous
// peaks, nearly blank pages, and dense photographs.
function ocrSlope(p,w,h){
 const points=[],step=Math.max(2,Math.ceil(Math.sqrt(w*h/160000)));
 let total=0;
 for(let y=10;y<h-10;y+=step)for(let x=10;x<w-10;x+=step){
  total++;if(p[(y*w+x)*4]<110)points.push(x,y);
 }
 if(points.length<400||points.length>total*.5)return 0;
 const bins=new Uint32Array(h+Math.ceil(w*.2)+4);
 function score(degrees){
  const k=Math.tan(degrees*Math.PI/180);let sum=0;
  bins.fill(0);
  for(let i=0;i<points.length;i+=2){
   const row=Math.floor((points[i+1]+w*.1-points[i]*k)/step);
   sum+=2*bins[row]+1;bins[row]++;
  }
  return sum;
 }
 const initial=score(0);let best=initial,angle=0;
 for(let n=-20;n<=20;n++){
  const value=score(n/4);
  if(value>best){best=value;angle=n/4}
 }
 return best>initial*1.12&&Math.abs(angle)>=.5?angle:0;
}
function ocrPrepareRetry(canvas){
 const w=canvas.width,h=canvas.height;
 if(Math.min(w,h)<100)return false;
 const ctx=canvas.getContext('2d',{willReadFrequently:true}),im=ctx.getImageData(0,0,w,h),p=im.data;
 // Mask only edge-connected, nearly solid scanner bands.
 for(const [start,dx,dy,len,depth] of [[0,1,w,w,h],[w*(h-1),1,-w,w,h],[0,w,1,h,w],[w-1,w,-1,h,w]]){
  for(let i=0;i<depth*.04;i++){
   const offset=start+i*dy;let dark=0;
   for(let j=0;j<len;j+=4)if(p[(offset+j*dx)*4]<60)dark++;
   if(dark*4<len*.85)break;
   for(let j=0;j<len;j++){const k=(offset+j*dx)*4;p[k]=p[k+1]=p[k+2]=255}
  }
 }
 const angle=ocrSlope(p,w,h);
 ctx.putImageData(im,0,0);
 const copy=document.createElement('canvas');copy.width=w;copy.height=h;
 try{
  copy.getContext('2d').drawImage(canvas,0,0);
  ctx.save();ctx.fillStyle='white';ctx.fillRect(0,0,w,h);
  const rad=-angle*Math.PI/180,c=Math.cos(rad),s=Math.abs(Math.sin(rad));
  const scale=Math.min((w-20)/(w*c+h*s),(h-20)/(h*c+w*s));
  ctx.translate(w/2,h/2);ctx.rotate(rad);ctx.scale(scale,scale);
  ctx.filter='blur(0.55px)';ctx.drawImage(copy,-w/2,-h/2);
 }finally{ctx.restore();copy.width=copy.height=0}
 return !!angle;
}
function ocrEnhance(canvas,threshold=false){
 const ctx=canvas.getContext('2d',{willReadFrequently:true}),im=ctx.getImageData(0,0,canvas.width,canvas.height),p=im.data;
 const histogram=new Uint32Array(256);
 for(let i=0;i<p.length;i+=4){const g=Math.round(.299*p[i]+.587*p[i+1]+.114*p[i+2]);p[i]=p[i+1]=p[i+2]=g;histogram[g]++}
 const total=p.length/4;let lo=0,hi=255,sum=0;
 while(lo<245&&(sum+=histogram[lo])<total*.01)lo++;
 sum=0;while(hi>lo+12&&(sum+=histogram[hi])<total*.01)hi--;
 if(hi-lo<20){lo=0;hi=255}
 const invert=histogram.slice(0,100).reduce((a,b)=>a+b,0)>total*.65;
 for(let i=0;i<p.length;i+=4){let g=Math.max(0,Math.min(255,Math.round((p[i]-lo)*255/(hi-lo))));if(invert)g=255-g;p[i]=p[i+1]=p[i+2]=g}
 if(threshold)ocrAdaptive(p,canvas.width,canvas.height);
 ctx.putImageData(im,0,0);
}
// A leading OCR O in an explicitly numbered answer row is a zero.
// Never rewrite the answer itself, free text, or an unnumbered row.
function ocrKeyNumber(text){
 return text.replace(/^(quest[ãa]o\s+)O(?=\d{1,3}\s*[:.)-]\s*alternativa\s+[A-E]\s*[.]?$)/i,(_,prefix)=>prefix+'0');
}
function ocrDataLines(data,page,base,canvas,keyMode){
 // Convert OCR word coordinates into the same row/column geometry used by
 // PDF.js. Tesseract supplies positions after automatic deskew.
 const items=[],sx=base.width/canvas.width,sy=base.height/canvas.height;
 for(const block of data.blocks||[])for(const para of block.paragraphs||[])for(const line of para.lines||[])for(const word of line.words||[]){
  if(!word.text?.trim()||!word.bbox)continue;const b=word.bbox;
  items.push({str:word.text.trim(),width:(b.x1-b.x0)*sx,transform:[1,0,0,Math.max(4,(b.y1-b.y0)*sy),b.x0*sx,base.height-((line.bbox?.y1??b.y1)*sy)]})
 }
 if(!items.length)return String(data.text||'').split(/\r?\n/).map(text=>text.trim()).filter(Boolean).map(text=>({text,page,x:0,y:0,width:base.width,height:base.height,ocr:true}));
 const lines=keyMode?rowLines(items).map(r=>({text:joinItems(r.items),page,y:r.y,x:r.items[0].x,width:base.width,height:base.height})):pageLines(items,base.width,page,base.height);
 return lines.map(l=>({...l,text:keyMode?ocrKeyNumber(l.text):l.text,ocr:true}));
}
async function recognizeOcrPage(page,p,base,engine,signal,notify,keyMode=false){
 const viewport=page.getViewport({scale:ocrPageScale(base)}),canvas=document.createElement('canvas');
 canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 let task;const cancelRender=()=>task?.cancel();
 try{
  abortOCR(signal);task=page.render({canvas,canvasContext:ctx,viewport,background:'rgb(255,255,255)'});
  signal?.addEventListener('abort',cancelRender,{once:true});
  await ocrRace(task.promise,signal);signal?.removeEventListener('abort',cancelRender);
  ocrEnhance(canvas);
  await ocrRace(engine.worker.setParameters({tessedit_pageseg_mode:keyMode?'6':'3',preserve_interword_spaces:'1',user_defined_dpi:String(Math.max(70,Math.round(72*viewport.scale)))}),signal);
  let deskewed=false;
  const run=async()=>{
   const {data}=await ocrRace(engine.worker.recognize(canvas,{rotateAuto:!deskewed},{text:true,blocks:true}),signal);
   const keyLayout=keyMode||/^\s*(?:GABARITOS?|RESPOSTAS CORRETAS)\b/i.test(String(data.text||'').trim());
   const lines=ocrDataLines(data,p,base,canvas,keyLayout);
   return {lines,confidence:Number(data.confidence)||0,profile:ocrTextProfile(lines,keyLayout),keyLayout,data};
  };
  let best=await run();
  // One bounded retry on poor scans, with contrast thresholding and a
  // different segmentation strategy. No endless retries.
  const keyRows=best.keyLayout?best.lines.filter(l=>/^(?:quest[ãa]o\s*)?\d{1,4}\s*[:.)-]/i.test(l.text)).length:0;
  if(best.profile.pairs<keyRows||best.confidence<76||best.profile.chars<12||(best.keyLayout&&!best.profile.pairs)){
   abortOCR(signal);notify('Melhorando contraste e tentando novamente…');
   // Cell crops must use the same coordinate system as the selected pass.
   const originalMatrix=best.keyLayout&&!best.profile.pairs?ctx.getImageData(0,0,canvas.width,canvas.height):null;
   deskewed=ocrPrepareRetry(canvas);
   ocrEnhance(canvas,true);
   await ocrRace(engine.worker.setParameters({tessedit_pageseg_mode:best.keyLayout?(keyMode?'11':'6'):'11'}),signal);
   const gutter=best.keyLayout?0:ocrGutter(canvas);
   let retry;
   if(!gutter)retry=await run();
   else{
    await ocrRace(engine.worker.setParameters({tessedit_pageseg_mode:'4'}),signal);
    const lines=[];let confidence=0;
    for(const [x,w] of [[0,gutter],[gutter,canvas.width-gutter]]){
     const col=document.createElement('canvas');
     try{
      col.width=w+20;col.height=canvas.height+20;
      const c=col.getContext('2d');c.fillStyle='white';c.fillRect(0,0,col.width,col.height);
      c.drawImage(canvas,x,0,w,canvas.height,10,10,w,canvas.height);
      const {data}=await ocrRace(engine.worker.recognize(col,{rotateAuto:!deskewed},{text:true,blocks:true}),signal);
      confidence+=Number(data.confidence||0)/2;
      const sx=base.width/canvas.width,sy=base.height/canvas.height;
      for(const l of ocrDataLines(data,p,{width:col.width*sx,height:col.height*sy},col,false))
       lines.push({...l,x:l.x+(x-10)*sx,y:l.y-10*sy,width:base.width,height:base.height,split:true});
     }finally{col.width=col.height=0}
    }
    retry={lines,confidence,profile:ocrTextProfile(lines),keyLayout:false};
   }
   const stronger=retry.profile.quality*Math.max(20,retry.confidence)>best.profile.quality*Math.max(20,best.confidence);
   if(best.keyLayout){
    const read=r=>keyFromText(r.lines.map(l=>l.text).join('\n'));
    const before=read(best),after=read(retry);
    if(Object.entries(before).every(([n,v])=>after[n]===v)&&
       (retry.profile.pairs>best.profile.pairs||stronger))best=retry;
    if(originalMatrix&&best!==retry)ctx.putImageData(originalMatrix,0,0);
   }else if(stronger)best=retry;
  }
  // A sparse answer matrix can confuse linguistic OCR for isolated letters.
  // Retry only its answer row with a single-line character whitelist, where
  // an actual explicit number row supplies the expected number of cells.
  if(best.keyLayout&&!best.profile.pairs){
   for(let i=0;i+1<best.lines.length;i++){
    const n=best.lines[i],a=best.lines[i+1],nums=n.text.trim().split(/\s+/);
    if(nums.length<2||nums.length>20||!nums.every(x=>/^\d{1,5}$/.test(x))||a.text.length>nums.length*5||n.y<=a.y)continue;
    const bottom=Math.round((base.height-a.y)*canvas.height/base.height);
    const gap=Math.round((n.y-a.y)*canvas.height/base.height);
    const pad=Math.max(18,Math.min(85,Math.floor(gap*.72)));
    const top=Math.max(0,bottom-pad),height=Math.min(canvas.height-top,pad+18);
    if(height<15)continue;
    const words=(best.data.blocks||[]).flatMap(b=>(b.paragraphs||[]).flatMap(q=>(q.lines||[]).flatMap(l=>l.words||[])));
    const numericWords=nums.map(n=>words.find(w=>w.text?.trim()===n&&w.bbox&&Math.abs(w.bbox.y1-(base.height-best.lines[i].y)*canvas.height/base.height)<Math.max(10,gap*.3)));
    if(new Set(nums).size!==nums.length||numericWords.some(w=>!w||w.confidence<80))continue;
    const centers=numericWords.map(w=>(w.bbox.x0+w.bbox.x1)/2);
    if(centers.some((x,j)=>j>0&&x<=centers[j-1]))continue;
    notify('Conferindo letras isoladas do gabarito…');
    // Crop each cell from the explicit numeric alignment. Avoid assigning
    // a shifted answer when a cell is blank or ambiguous.
    const cells=[];
    await ocrRace(engine.worker.setParameters({tessedit_pageseg_mode:'10',tessedit_char_whitelist:'ABCDEXVF* '}),signal);
    try{
     for(let j=0;j<centers.length;j++){
      abortOCR(signal);
      const x=centers[j],half=Math.max(12,Math.min(gap*.9,j?(x-centers[j-1])/2:Infinity,j+1<centers.length?(centers[j+1]-x)/2:Infinity));
      const left=Math.max(0,Math.floor(x-half)),width=Math.min(canvas.width-left,Math.ceil(half*2));
      const crop=document.createElement('canvas');crop.width=width*2+32;crop.height=height*2+32;
      try{
       const c=crop.getContext('2d');c.fillStyle='white';c.fillRect(0,0,crop.width,crop.height);c.drawImage(canvas,left,top,width,height,16,16,width*2,height*2);
       const {data}=await ocrRace(engine.worker.recognize(crop,{rotateAuto:false},{text:true,blocks:true}),signal);
       const letter=String(data.text||'').trim(),confidence=Number(data.confidence)||0;
       if(!/^[ABCDEXVF*]$/.test(letter)||confidence<85)break;
       cells.push({letter,confidence});
      }finally{crop.width=crop.height=0}
     }
    }finally{if(!signal?.aborted)await ocrRace(engine.worker.setParameters({tessedit_char_whitelist:''}),signal)}
    if(cells.length!==nums.length)continue;
    const candidate=best.lines.map((l,j)=>j===i+1?{...l,text:cells.map(c=>c.letter).join(' ')}:l);
    const profile=ocrTextProfile(candidate,true);
    if(profile.pairs>best.profile.pairs){
     best={...best,lines:candidate,profile,confidence:Math.min(...cells.map(c=>c.confidence),...numericWords.map(w=>w.confidence))};
     break;
    }
   }
  }
  return best;
 }finally{signal?.removeEventListener('abort',cancelRender);canvas.width=canvas.height=0;await new Promise(r=>setTimeout(r,0))}
}
// Photographs are wrapped in an ordinary one-page PDF. The existing review
// panel and document storage then preserve the page and its source reference.
async function photoAsPdf(file){
 if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size>20*1024*1024)throw Error('Use uma foto JPEG, PNG ou WebP de até 20 MB.');
 const img=await createImageBitmap(file),canvas=document.createElement('canvas');
 try{
  const scale=Math.min(1,2800/Math.max(img.width,img.height));
  canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
  const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
  const jpg=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.94));if(!jpg)throw Error('Não foi possível converter a foto.');
  const image=new Uint8Array(await jpg.arrayBuffer()),width=canvas.width,height=canvas.height,w=600,h=Math.round(w*height/width);
  const enc=new TextEncoder(),parts=[],offsets=[0];let len=0;
  const add=v=>{const bytes=typeof v==='string'?enc.encode(v):v;parts.push(bytes);len+=bytes.length};
  const obj=(n,body)=>{offsets[n]=len;add(n+' 0 obj\n'+body+'\nendobj\n')};
  add('%PDF-1.4\n');
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+w+' '+h+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  offsets[4]=len;add('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+image.length+' >>\nstream\n');add(image);add('\nendstream\nendobj\n');
  const command='q '+w+' 0 0 '+h+' 0 0 cm /Im0 Do Q';
  obj(5,'<< /Length '+enc.encode(command).length+' >>\nstream\n'+command+'\nendstream');
  const xref=len;add('xref\n0 6\n0000000000 65535 f \n'+offsets.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
  return new File(parts,file.name.replace(/\.[^.]+$/,'')+' (foto).pdf',{type:'application/pdf',lastModified:file.lastModified});
 }finally{img.close();canvas.width=canvas.height=0}
}
async function chooseOcrPhotos(files,key=false){
 if(draft?.busy||batchImport?.busy)return;
 const selected=Array.from(files||[]);if(!selected.length)return;
 try{
  if(selected.length>40)throw Error('Selecione até 40 fotos por lote.');
  const converted=[];for(const file of selected)converted.push(await photoAsPdf(file));
  if(key){selectedKeyFile=converted[0];const label=$('#key-file-label');if(label)label.textContent=selectedKeyFile.name}
  else choosePdfFiles(converted);
  toast(converted.length+' foto(s) pronta(s) para extração OCR.');
 }catch(e){toast(e.message)}
}
