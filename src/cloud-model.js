/* Pure model: independently sync each question, attempt, notebook, document,
   note, review, flag, result, profile and active session. */
const SQ_ARRAYS=['questions','notebooks','documents','attempts','results'];
const SQ_MAPS=['notes','flags','reviews'];
const SQ_KIND=new Set([...SQ_ARRAYS,...SQ_MAPS,'profile','session']);
const SQ_VALID_ID=/^[a-zA-Z0-9_-]{1,200}$/;
const sqKey=(kind,id)=>kind+'|'+id;
const sqCanonical=x=>JSON.stringify(x,(_k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
// Fast structural path for JSON records; fallback for uncommon non-JSON values.
function sqJsonEqual(a,b,depth=0){
 if(a===b)return true;
 if(depth>40)return sqCanonical(a)===sqCanonical(b);
 if(a===undefined||b===undefined)return false;
 if(a===null||b===null||typeof a!=='object'||typeof b!=='object')return sqCanonical(a)===sqCanonical(b);
 if(Array.isArray(a)||Array.isArray(b)){
  if(!Array.isArray(a)||!Array.isArray(b)||a.length!==b.length)return false;
  for(let i=0;i<a.length;i++)if(!sqJsonEqual(a[i]===undefined?null:a[i],b[i]===undefined?null:b[i],depth+1))return false;
  return true;
 }
 if(Object.prototype.toString.call(a)!=='[object Object]'||Object.prototype.toString.call(b)!=='[object Object]')return sqCanonical(a)===sqCanonical(b);
 const ka=Object.keys(a).filter(k=>a[k]!==undefined),kb=Object.keys(b).filter(k=>b[k]!==undefined);
 if(ka.length!==kb.length)return false;
 for(const k of ka)if(!Object.hasOwn(b,k)||!sqJsonEqual(a[k],b[k],depth+1))return false;
 return true;
}
const sqSame=(a,b)=>sqJsonEqual(a,b);
function sqEncode(state,positionBase=null){
 const out=new Map();
 const add=(kind,id,value,position=0)=>{
  if(typeof id!=='string'||!SQ_VALID_ID.test(id)||id==='__proto__'||id==='constructor'||id==='prototype')throw Error('Identificador de registro incompatível. Exporte um backup.');
  const key=sqKey(kind,id),prior=positionBase?.get(key);
  if(prior&&prior.record.position===position&&sqSame(prior.record.value,value)){out.set(key,prior);return}
  out.set(key,{kind,id,record:{position,value:structuredClone(value)}});
 };
 for(const kind of SQ_ARRAYS){
  let max=-1;
  if(positionBase)for(const r of positionBase.values())if(r.kind===kind)max=Math.max(max,Number(r.record.position)||0);
  for(const [position,v] of (state[kind]||[]).entries()){
   const prior=positionBase?.get(sqKey(kind,v.id));
   add(kind,v.id,v,positionBase?(prior?Number(prior.record.position)||0:++max):position);
  }
 }
 for(const kind of SQ_MAPS)for(const [id,v] of Object.entries(state[kind]||{}))add(kind,id,v);
 if(!sqSame(state.profile,initState().profile))add('profile','one',state.profile);
 if(state.session){const session={...state.session};delete session.lastTick;add('session','one',session)}
 return out;
}
function sqValidRecord(row){
 return !!row&&SQ_KIND.has(row.kind)&&typeof row.id==='string'&&SQ_VALID_ID.test(row.id)&&!['__proto__','constructor','prototype'].includes(row.id)&&
 (row.deleted===true||row.record&&typeof row.record==='object'&&Object.hasOwn(row.record,'value')&&
 (!SQ_ARRAYS.includes(row.kind)||row.record.value?.id===row.id));
}
function sqApplyDelta(map,changes){
 const out=new Map(map);
 for(const row of changes){if(!sqValidRecord(row))throw Error('Registro inválido recebido da nuvem.');
  const key=sqKey(row.kind,row.id);
  if(row.deleted===true)out.delete(key);
  else out.set(key,{kind:row.kind,id:row.id,record:row.record});
 }
 return out;
}
function sqDecode(map){
 const s=initState(),arrays=Object.fromEntries(SQ_ARRAYS.map(k=>[k,[]]));
 for(const row of map.values()){
  if(!sqValidRecord(row))throw Error('Estado inválido recebido da nuvem.');
  const v=structuredClone(row.record.value);
  if(SQ_ARRAYS.includes(row.kind))arrays[row.kind].push({v,p:Number(row.record.position)||0,id:row.id});
  else if(SQ_MAPS.includes(row.kind))s[row.kind][row.id]=v;
  else if(row.kind==='profile'&&row.id==='one')s.profile=v;
  else if(row.kind==='session'&&row.id==='one')s.session={...v,lastTick:Date.now()};
 }
 for(const k of SQ_ARRAYS)s[k]=arrays[k].sort((a,b)=>a.p-b.p||String(a.v.at||a.v.createdAt||'').localeCompare(String(b.v.at||b.v.createdAt||''))||a.id.localeCompare(b.id)).map(x=>x.v);
 // An attempt's order must follow chronology, even when two devices create
 // attempts at the same original array position.
 s.attempts.sort((a,b)=>String(a.at||'').localeCompare(String(b.at||''))||a.id.localeCompare(b.id));
 s.results.sort((a,b)=>String(a.at||'').localeCompare(String(b.at||''))||a.id.localeCompare(b.id));
 if(!validBackup({format:'studyquest-backup',version:1,state:s}))throw Error('Os dados recebidos são incompatíveis. Seus dados locais foram preservados.');
 // Deleted question IDs may appear in a session/notebook on another device;
 // the existing app ignores missing IDs. Do not remove histories implicitly.
 return s;
}
function sqDiff(base,next){
 const changes=[];
 for(const [k,v] of next)if(!sqSame(base.get(k),v))changes.push({...v,deleted:false});
 for(const [k,v] of base)if(!next.has(k))changes.push({kind:v.kind,id:v.id,deleted:true,record:null});
 return changes;
}
function sqMerge(base,local,remote,choice=null){
 const all=new Set([...base.keys(),...local.keys(),...remote.keys()]),merged=new Map(),conflicts=[];
 for(const key of all){
  const b=base.get(key),l=local.get(key),r=remote.get(key);
  const lc=!sqSame(b,l),rc=!sqSame(b,r);
  let value;
  if(lc&&rc&&!sqSame(l,r)){
   conflicts.push({key,kind:(l||r||b).kind,id:(l||r||b).id});
   value=choice==='cloud'?r:l;
  }else value=lc?l:r;
  if(value!==undefined)merged.set(key,value);
 }
 return {merged,conflicts};
}
function sqBatches(changes,max=200,bytes=1500000){
 const result=[];let part=[],size=2;
 for(const change of changes){const n=new TextEncoder().encode(JSON.stringify(change)).length+1;
  if(part.length&&(part.length>=max||size+n>bytes)){result.push(part);part=[];size=2}
  part.push(change);size+=n;
 }
 if(part.length)result.push(part);
 return result;
}
