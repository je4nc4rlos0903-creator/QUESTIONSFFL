// Pure selection and report helpers. Do not alter the bank, history or question IDs.
function studySubject(q){return String(q?.subject||'').trim()||'Sem disciplina'}
function planStudyIds(ids,questions,opts={}){
 const byId=new Map(questions.map(q=>[q.id,q]));
 const candidates=[...new Set(ids)].filter(qid=>byId.has(qid));
 const count=Math.min(candidates.length,Math.max(1,Math.floor(Number(opts.count)||candidates.length)));
 const latest=new Map();
 for(const a of opts.attempts||[])latest.set(a.qid,a);
 const rank=qid=>{
  const attempt=latest.get(qid);
  if(opts.priority==='new')return attempt?1:0;
  if(opts.priority==='reinforce'){
   const due=opts.reviews?.[qid]?.due;
   if(due&&opts.today&&due<=opts.today)return 0;
   if(opts.flags?.[qid]?.doubt||attempt?.correct===false)return 1;
   if(byId.get(qid).difficulty==='Difícil')return 2;
   if(!attempt)return 3;
   return 4;
  }
  return 0;
 };
 const rng=opts.rng||Math.random;
 function shuffled(items){
  const result=items.slice();
  if(opts.shuffle)for(let i=result.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[result[i],result[j]]=[result[j],result[i]]}
  return result;
 }
 const ordered=items=>shuffled(items).sort((a,b)=>rank(a)-rank(b));
 if(opts.distribution!=='balanced')return ordered(candidates).slice(0,count);
 const groups=new Map();
 for(const qid of candidates){const key=studySubject(byId.get(qid));if(!groups.has(key))groups.set(key,[]);groups.get(key).push(qid)}
 // One per available subject per round; subjects with few items simply exhaust.
 // Priority is applied WITHIN each subject, so balancing is never silently lost.
 let queues=shuffled([...groups.values()]).map(ids=>({items:ordered(ids),index:0}));
 const result=[];
 while(queues.length&&result.length<count){
  for(const queue of queues){if(result.length===count)break;result.push(queue.items[queue.index++])}
  queues=queues.filter(q=>q.index<q.items.length);
 }
 return result;
}
function sessionSubjectResults(answers,questions=[]){
 const byId=new Map(questions.map(q=>[q.id,q]));
 const groups=new Map();
 for(const a of answers||[]){
  // Older results do not contain a subject snapshot; use the current tag when available.
  const name=typeof a.subject==='string'?studySubject(a):studySubject(byId.get(a.qid));
  if(!groups.has(name))groups.set(name,{name,total:0,c:0,w:0,u:0,skipped:0});
  const g=groups.get(name);g.total++;
  if(!a.selected)g.skipped++;
  else if(a.correct===true)g.c++;
  else if(a.correct===false)g.w++;
  else g.u++;
 }
 return [...groups.values()].map(g=>({...g,rate:g.c+g.w?Math.round(g.c/(g.c+g.w)*100):null})).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
}
function sessionWrongIds(result,questions){
 const available=new Set(questions.map(q=>q.id));
 return [...new Set((result?.answers||[]).filter(a=>a.selected&&a.correct===false&&available.has(a.qid)).map(a=>a.qid))];
}
