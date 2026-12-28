/* Local-only PDF rendering. Version-pinned vendor files are cached with the PWA.
   Uses original StudyQuest visuals; no official logos, answers never enter the exam PDF. */
const EXAM_PDF_DIR='./assets/exam-v1/';
let examPdfDeps=null;
function examLoadScript(url){
 return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=url;s.onload=resolve;s.onerror=()=>{s.remove();reject(Error('Não foi possível carregar o exportador PDF.'))};document.head.append(s)});
}
function examGetPdfDeps(){
 if(!examPdfDeps)examPdfDeps=(async()=>{
  if(!globalThis.PDFLib)await examLoadScript(EXAM_PDF_DIR+'pdf-lib.min.js');
  if(!globalThis.fontkit)await examLoadScript(EXAM_PDF_DIR+'fontkit.min.js');
  const buf=async file=>{const r=await fetch(EXAM_PDF_DIR+file);if(!r.ok)throw Error('Fonte do PDF indisponível');return new Uint8Array(await r.arrayBuffer())};
  const [regular,bold]=await Promise.all([buf('regular.ttf'),buf('bold.ttf')]);
  return {lib:globalThis.PDFLib,kit:globalThis.fontkit,regular,bold};
 })().catch(e=>{examPdfDeps=null;throw e});
 return examPdfDeps;
}
async function renderExamPdf(questions,meta,kind,deps){
 if(!questions.length||!['exam','key','sheet'].includes(kind))throw Error('Simulado vazio ou exportação inválida.');
 const {lib,kit,regular,bold}=deps,{PDFDocument,rgb}=lib,doc=await PDFDocument.create();
 doc.registerFontkit(kit);const normal=await doc.embedFont(regular,{subset:true}),strong=await doc.embedFont(bold,{subset:true});
 const chars=new Set(normal.getCharacterSet()),boldChars=new Set(strong.getCharacterSet());
 const W=595.28,H=841.89,M=42,G=20,CW=(W-2*M-G)/2;
 const navy=rgb(.09,.16,.22),green=rgb(.12,.40,.34),muted=rgb(.34,.39,.43),light=rgb(.88,.91,.90),paper=rgb(.97,.98,.97),black=rgb(.12,.16,.19),white=rgb(1,1,1);
 const title=meta.name||'Simulado PMPE',code=String(meta.code||'TREINO').slice(0,24);
 doc.setTitle(title+' — '+({exam:'Caderno de prova',key:'Gabarito comentado',sheet:'Cartão-resposta'}[kind]));
 doc.setAuthor('StudyQuest');doc.setSubject('Material de treino não oficial');
 function clean(s,font=normal){
  let str=String(s??'').normalize('NFC').replace(/\r\n?/g,'\n').replace(/\t/g,' ').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,'').replace(/\u00AD/g,'').replace(/[\u200B\u200C\u200D\uFEFF]/g,'');
  const set=font===strong?boldChars:chars;
  // Do not silently replace content or mathematical notation.
  for(const c of str)if(c!=='\n'&&!set.has(c.codePointAt(0)))throw Error('Caractere sem suporte na fonte PDF: '+c+'. Revise a questão antes de exportar.');
  return str;
 }
 function lines(s,font,size,width){
  const out=[];
  for(const part of clean(s,font).split('\n')){
   let line='';
   for(const word of part.trim().split(/\s+/).filter(Boolean)){
    const combined=line?line+' '+word:word;
    if(font.widthOfTextAtSize(combined,size)<=width){line=combined;continue}
    if(line){out.push(line);line=''}
    if(font.widthOfTextAtSize(word,size)<=width){line=word;continue}
    for(const ch of word){if(line&&font.widthOfTextAtSize(line+ch,size)>width){out.push(line);line=''}line+=ch}
   }
   out.push(line);
  }
  return out;
 }
 const newPage=()=>doc.addPage([W,H]);
 const txt=(p,s,x,y,font=normal,size=10,color=black)=>p.drawText(clean(s,font).replace(/\n/g,' '),{x,y,font,size,color});
 const rect=(p,x,y,width,height,fill=paper,border)=>p.drawRectangle({x,y,width,height,color:fill,...(border?{borderColor:border,borderWidth:.7}:{})});
 const rule=(p,x,y,w,color=light)=>p.drawLine({start:{x,y},end:{x:x+w,y},thickness:.7,color});
 function textLines(p,str,x,y,width,font=normal,size=10,leading=14,color=black){
  for(const line of lines(str,font,size,width)){txt(p,line,x,y,font,size,color);y-=leading}return y;
 }
 function header(p,label){
  rect(p,0,H-12,W,12,green);txt(p,'StudyQuest',M,H-38,strong,13,navy);
  txt(p,label,M,H-57,normal,9,muted);txt(p,code,W-M-normal.widthOfTextAtSize(code,9),H-38,normal,9,muted);rule(p,M,H-68,W-2*M);
 }
 const generic=!!meta.generic,groupFor=q=>generic?(q.subject||'Sem disciplina'):(pmpeTopic(q)?.group||q.group||q.subject||'Questões');
 const counts=new Map();for(const q of questions){const g=groupFor(q);counts.set(g,(counts.get(g)||0)+1)}
 const groups=generic?[...counts].map(([group,count])=>({group,count})):PMPE_GROUPS.map(([group])=>({group,count:counts.get(group)||0})).filter(r=>r.count);
 const keyLabel=q=>q.answer==='X'?'Anulada':q.answer&&q.alternatives.some(a=>a.label===q.answer&&a.content.trim())?q.answer:'Sem gabarito';
 function cover(){
  const p=newPage();
  rect(p,0,H-242,W,242,navy);rect(p,0,H-12,W,12,green);
  txt(p,'STUDYQUEST  /  PREPARAÇÃO PARA CONCURSOS',M,H-54,strong,10,white);
  txt(p,generic?'CADERNO PERSONALIZADO':'PMPE • SOLDADO',M,H-106,strong,generic?24:26,white);
  txt(p,generic?'Questões para estudo':'Simulado de treinamento',M,H-145,strong,22,white);
  if(generic){const t=lines(title,normal,11,W-2*M);t.slice(0,2).forEach((l,i)=>txt(p,l,M,H-175-i*13,normal,11,white))}else txt(p,'Inspirado no formato AOCP · Material não oficial',M,H-177,normal,11,white);
  txt(p,code,M,H-208,normal,11,white);
  let y=H-272;
  txt(p,'CANDIDATO(A)',M,y,strong,9,muted);rule(p,M,y-23,W-2*M,muted);
  y-=53;txt(p,'DATA',M,y,strong,9,muted);rule(p,M,y-22,180,muted);
  txt(p,'TEMPO SUGERIDO',M+230,y,strong,9,muted);txt(p,meta.minutes?meta.minutes+' minutos':'Livre',M+230,y-21,strong,14,navy);
  y-=59;txt(p,'COMPOSIÇÃO DA PROVA',M,y,strong,11,green);y-=23;
  for(const r of (generic?groups.slice(0,6):groups)){rect(p,M,y-8,W-2*M,25,paper);txt(p,generic?r.group.slice(0,65):r.group,M+10,y,strong,10,navy);txt(p,String(r.count),W-M-35,y,strong,10,navy);y-=28}
  if(generic&&groups.length>6){txt(p,'Mais '+(groups.length-6)+' disciplina(s)',M+10,y,strong,9,muted);y-=22}
  y-=2;txt(p,'TOTAL: '+questions.length+' QUESTÕES OBJETIVAS',M,y,strong,12,navy);y-=26;
  y=textLines(p,generic?'Treino personalizado • questões na ordem selecionada':'Nível: '+(meta.difficulty==='mixed'?'Misto (estimativa pedagógica)':meta.difficulty||'Variado')+' · '+(meta.profile==='historic'?'Perfil temático inspirado na prova anterior':'Distribuição de treino por edital'),M,y,W-2*M,normal,10,14,muted);
  y-=9;txt(p,'INSTRUÇÕES',M,y,strong,11,green);y-=18;
  for(const note of (generic?['Marque apenas uma opção por questão. Certo/Errado: A = Certo, B = Errado.','Gabarito separado; questões anuladas ou sem resposta não contam como erro.','Consulte o PDF original para mídias não anexadas.']:['Cada questão apresenta cinco alternativas, com uma resposta correta.','Marque apenas uma alternativa no cartão-resposta.','O gabarito é fornecido em arquivo separado.','Este caderno não é uma prova oficial e não inclui redação.']))y=textLines(p,'• '+note,M,y,W-2*M,normal,10,14)-4;
  return p;
 }
 function sheet(){
  let p,y;
  const per=60; // 3 blocks ×20; multiple pages for custom larger simulations.
  for(let base=0;base<questions.length;base+=per){
   p=newPage();header(p,'CARTÃO-RESPOSTA');txt(p,generic?'Marque uma alternativa por questão. C/E: A = Certo, B = Errado.':'Marque uma alternativa por questão.',M,H-94,normal,11);
   const blockW=(W-2*M-16)/3;
   for(let block=0;block<3;block++){
    const x=M+block*(blockW+8);y=H-136;
    rect(p,x,y-5,blockW,24,navy);txt(p,'Nº',x+6,y+3,strong,9,white);
    keys.forEach((k,j)=>txt(p,k,x+37+j*20,y+3,strong,9,white));
    for(let j=0;j<20;j++){
     const idx=base+block*20+j;if(idx>=questions.length)break;
     const yy=y-24-j*28;
     if(j%2===0)rect(p,x,yy-10,blockW,24,paper);
     txt(p,String(idx+1).padStart(2,'0'),x+7,yy,strong,10,navy);
     keys.forEach((label,k)=>{if(!generic||questions[idx].alternatives.some(a=>a.label===label&&a.content.trim()))p.drawCircle({x:x+40+k*20,y:yy+3,size:6,borderWidth:.8,borderColor:muted})});
    }
   }
   txt(p,'Identificação: ___________________________________________',M,75,normal,10,muted);
  }
 }
 let page=null,col=0,y=0;
 function nextColumn(label,first=false){
  if(!page||col===1||first){page=newPage();header(page,label);col=0;page.drawLine({start:{x:W/2,y:H-80},end:{x:W/2,y:55},thickness:.5,color:light})}else col=1;
  y=H-90;
 }
 const xCol=()=>M+col*(CW+G),bottom=59,lead=13,size=9.5;
 function groupLabel(s,label){
  let ls=lines(s,strong,10.1,CW-13);
  if(y-ls.length*13-38<bottom)nextColumn(label);
  rect(page,xCol(),y-ls.length*13-5,CW,ls.length*13+17,light);
  ls.forEach((l,i)=>txt(page,l,xCol()+6,y-i*13,strong,10.1,navy));y-=ls.length*13+19;
 }
 function drawRows(rows,label,num,im=null){
  let height=rows.reduce((n,r)=>n+(r.h||lead),0)+12;
  if((height<=H-90-bottom&&y-height<bottom)||y<bottom+55)nextColumn(label);
  let pos=0;
  for(const row of rows){
   if(y-(row.h||lead)<bottom){nextColumn(label);if(pos) {txt(page,'Questão '+num+' (continuação)',xCol(),y,strong,9,green);y-=17}}
   if(row.image&&im){if(y-im.height<bottom){nextColumn(label);txt(page,'Questão '+num+' (continuação)',xCol(),y,strong,9,green);y-=17}page.drawImage(im.img,{x:xCol(),y:y-im.height,width:im.width,height:im.height});y-=im.height+11;}
   else if(row.text!==undefined){txt(page,row.text,xCol()+(row.indent||0),y,row.font||normal,row.size||size,row.color||black);y-=row.h||lead}
   else y-=row.h||lead;
   pos++;
  }
  y-=3;if(y>bottom)rule(page,xCol(),y,CW);y-=11;
 }
 async function image(q){
  if(!q.image)return null;
  const data=q.image.slice(q.image.indexOf(',')+1);
  const img=await (/^data:image\/png/i.test(q.image)?doc.embedPng(data):doc.embedJpg(data));
  const scale=Math.min(1,CW/img.width,180/img.height);return {img,width:img.width*scale,height:img.height*scale};
 }
 function wrapRows(str,font=normal,s=size,indent=0,color=black){
  return lines(str,font,s,CW-indent).map(text=>({text,font,size:s,indent,color,h:lead}));
 }
 async function content(isKey){
  const label=isKey?'GABARITO COMENTADO':'CADERNO DE QUESTÕES';
  nextColumn(label,true);let group='';
  for(let i=0;i<questions.length;i++){
   const q=questions[i],g=groupFor(q);
   const isNewGroup=g!==group;
   const num=i+1,rows=[{text:'QUESTÃO '+String(num).padStart(2,'0')+(isKey?'  •  '+keyLabel(q):''),font:strong,size:10,color:green,h:17}];
   let im=null;
   if(isKey){
    const answer=q.alternatives.find(a=>a.label===q.answer);
    rows.push(...wrapRows('Resposta: '+(answer?.content||'—'),strong,9.3),{h:5},...wrapRows(q.explanation||'Comentário não disponível nesta questão.'));
    for(const [term,description] of answerGuide(q,null))rows.push({h:4},...wrapRows(term,strong,9.3),...wrapRows(description));
   }else{
    rows.push(...wrapRows(q.statement),{h:4});
    im=await image(q);if(im)rows.push({image:true,h:im.height+11});
    for(const opt of q.alternatives.filter(a=>a.content.trim()))rows.push(...wrapRows(opt.label+') '+opt.content,normal,size,4),{h:3});
   }
   if(isNewGroup){
    const headH=lines(g,strong,10.1,CW-13).length*13+19,questionH=rows.reduce((n,r)=>n+(r.h||lead),0)+12;
    if(y-headH-Math.min(questionH,140)<bottom||(questionH+headH<=H-90-bottom&&y-headH-questionH<bottom))nextColumn(label);
    group=g;groupLabel(g,label);
   }
   drawRows(rows,label,num,im);
  }
 }
 if(kind==='exam'){cover();await content(false);if(meta.includeSheet!==false)sheet()}
 if(kind==='sheet')sheet();
 if(kind==='key'){
  for(let base=0;base<questions.length;base+=100){
   const p=newPage();header(p,'GABARITO • USO APÓS A PROVA');
   let yy=H-102;txt(p,'Respostas corretas',M,yy,strong,17,navy);yy-=30;
   const cell=(W-2*M)/5;
   for(let i=base;i<Math.min(base+100,questions.length);i++){
    const j=i-base,x=M+(j%5)*cell,y0=yy-Math.floor(j/5)*29;rect(p,x+1,y0-9,cell-3,25,paper);txt(p,String(i+1).padStart(2,'0')+'  '+keyLabel(questions[i]),x+10,y0,strong,11,navy);
   }
  }
  await content(true);
 }
 doc.getPages().forEach((p,i)=>{rule(p,M,42,W-2*M);txt(p,'StudyQuest · Treino não oficial',M,25,normal,8,muted);const pg=(i+1)+' / '+doc.getPageCount();txt(p,pg,W-M-normal.widthOfTextAtSize(pg,8),25,normal,8,muted)});
 return doc.save();
}
function examDownload(bytes,file){
 const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})),a=document.createElement('a');
 a.href=url;a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
