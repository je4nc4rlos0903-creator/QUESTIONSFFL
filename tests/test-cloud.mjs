import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const files=['data.js','cloud-config.js','cloud-model.js','cloud.js'];
const code=files.map(f=>fs.readFileSync(root+'src/'+f,'utf8')).join('\n');
const users={a:'00000000-0000-4000-8000-000000000001',b:'00000000-0000-4000-8000-000000000002'};
const backend=new Map(),filesOnServer=new Map();
let posts=0,reads=0,loseNext=false;
function server(id){if(!backend.has(id))backend.set(id,{revision:0,items:new Map()});return backend.get(id)}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}})}
async function fetchMock(url,opts){
 const u=new URL(url),token=opts.headers.Authorization?.split(' ')[1],uid=token?.split('token:')[1];
 assert.equal(opts.headers.apikey.startsWith('sb_publishable_'),true);
 if(u.pathname==='/auth/v1/token'&&u.searchParams.get('grant_type')==='refresh_token'){
  const r=JSON.parse(opts.body).refresh_token.split('refresh:')[1];return json({access_token:'token:'+r,refresh_token:'refresh:'+r,expires_in:3600,user:{id:r,email:'test@example.com'}});
 }
 if(!Object.values(users).includes(uid))return json({message:'unauthorized'},401);
 const owner=server(uid);
 if(u.pathname.endsWith('/studyquest_v1_pull')){
  reads++;const b=JSON.parse(opts.body);assert.equal('user_id' in b,false);
  if(b.p_until!==null&&owner.revision!==b.p_until)return json({retry:true,revision:owner.revision});
  const rows=[...owner.items.values()].filter(r=>r.revision>b.p_since&&(r.kind>b.p_after_kind||r.kind===b.p_after_kind&&r.id>b.p_after_id)).sort((a,b)=>a.kind.localeCompare(b.kind)||a.id.localeCompare(b.id)).slice(0,b.p_limit);
  return json({retry:false,revision:owner.revision,items:rows.map(({revision,...r})=>r),more:rows.length===b.p_limit});
 }
 if(u.pathname.endsWith('/studyquest_v1_push')){
  const b=JSON.parse(opts.body);assert.equal('user_id' in b,false);assert.ok(b.p_changes.length<=200);
  if(b.p_expected!==owner.revision)return json({ok:false,revision:owner.revision});
  posts++;owner.revision++;for(const r of b.p_changes)owner.items.set(r.kind+'|'+r.id,{...r,revision:owner.revision});
  if(loseNext){loseNext=false;throw new TypeError('network lost after commit')}
  return json({ok:true,revision:owner.revision});
 }
 if(u.pathname.startsWith('/storage/v1/object/')){
  const path=u.pathname.replace(/^\/storage\/v1\/object\/(?:authenticated\/)?studyquest-pdfs\//,'');
  if(!path.startsWith(uid+'/'))return json({message:'forbidden'},403);
  if(opts.method==='POST'){filesOnServer.set(path,opts.body);return json({Key:path})}
  return new Response(filesOnServer.get(path)||null,{status:filesOnServer.has(path)?200:404,headers:{'Content-Type':'application/pdf'}});
 }
 throw Error('Unexpected path '+url);
}
function client(uid){
 const local=new Map(),localStorage=new Map();
 const context=vm.createContext({console,crypto:globalThis.crypto,Date,Math,structuredClone,Uint8Array,atob,Blob,URL,URLSearchParams,Map,Set,JSON,TextEncoder,AbortController,fetch:fetchMock,assert,
  location:{protocol:'https:',origin:'https://example.github.io',pathname:'/studyquest/'},navigator:{onLine:true},
  document:{querySelector:()=>null,querySelectorAll:()=>[],activeElement:null},localStorage:{getItem:k=>localStorage.get(k),setItem:(k,v)=>localStorage.set(k,v),removeItem:k=>localStorage.delete(k)},
  setTimeout:()=>0,clearTimeout:()=>{},confirm:()=>true,uid,local});
 vm.runInContext(code+`
 let draft=null,route='dashboard';
 render=()=>{};
 toast=()=>{};
 dbOK=true;
 sqStoreBoth=async()=>{local.set('state',structuredClone(S));local.set('meta',sqMetaPayload());return true};
 dbOp=async(store,mode,fn)=>fn({get:key=>local.get(store+'|'+key),put:(val,key)=>local.set(store+'|'+key,val)});
 save=async()=>{local.set('state',structuredClone(S));sqQueue();return true};
 cloudSession={user:{id:uid,email:'test@example.com'},access_token:'token:'+uid,refresh_token:'refresh:'+uid,expires_at:Math.floor(Date.now()/1000)+3600};
 globalThis.api={
  run:(opts)=>sqSync(opts),
  evalState:()=>structuredClone(S),
  status:()=>({cloudStatus,cloudDetail,conflicts:cloudConflict.length,revision:cloudMeta.revision}),
  add:(n)=>{for(let i=1;i<=n;i++)S.questions.push(qBase({id:'q'+i,number:i,statement:'Questão de teste '+i,alternatives:[{label:'A',content:'sim'},{label:'B',content:'não'}],answer:'A'}));},
  addOne:(qid)=>S.questions.push(qBase({id:qid,statement:'offline',answer:'A'})),
  edit:(qid,value)=>qBy(qid).statement=value,
  note:(qid,value)=>S.notes[qid]=value,
  remove:qid=>{S.questions=S.questions.filter(q=>q.id!==qid);delete S.notes[qid]},
  online:v=>navigator.onLine=v,
  addDocument:()=>{S.documents.push({id:'doc1',name:'teste.pdf',title:'Teste',pages:1,size:4});local.set('pdfs|doc1',new Blob(['%PDF'],{type:'application/pdf'}))},
  readPdf:()=>sqCloudReadPdf('doc1'),
  expire:()=>{cloudSession.expires_at=0},
  key:()=>sqAccountDbName(sqAccountId()),
  mergeTest:()=>{const sample=initState();sample.session={id:'s1',qids:[],lastTick:10};let a=sqEncode(sample);sample.session.lastTick=100;assert.equal(sqDiff(a,sqEncode(sample)).length,0);}
 };
 `,context);
 return context.api;
}
const a=client(users.a),phone=client(users.a),other=client(users.b);
a.add(2500);assert.equal(await a.run(),true);
assert.equal(server(users.a).items.size,2500);assert.equal(posts,13);
assert.equal(await phone.run(),true);assert.equal(phone.evalState().questions.length,2500);
assert.equal(phone.evalState().questions.at(-1).number,2500);
assert.equal(await other.run(),true);assert.equal(other.evalState().questions.length,0);
assert.notEqual(a.key(),other.key());assert.equal(a.key(),phone.key());
const before=posts;await a.run();assert.equal(posts,before);
a.note('q1','Nota do notebook');await a.run();
phone.edit('q2','Editada no celular');await phone.run();
assert.equal(phone.evalState().notes.q1,'Nota do notebook');
await a.run();assert.equal(a.evalState().questions[1].statement,'Editada no celular');
a.edit('q3','A');phone.edit('q3','B');await a.run();await phone.run();
assert.equal(phone.status().conflicts,1);assert.equal(phone.evalState().questions[2].statement,'B');
await phone.run({choice:'cloud'});assert.equal(phone.evalState().questions[2].statement,'A');
a.remove('q4');await a.run();await phone.run();assert.equal(phone.evalState().questions.some(q=>q.id==='q4'),false);
phone.online(false);phone.addOne('offline1');assert.equal(await phone.run(),false);assert.equal(phone.evalState().questions.some(q=>q.id==='offline1'),true);
phone.online(true);loseNext=true;assert.equal(await phone.run(),false);assert.equal(await phone.run(),true);await a.run();assert.equal(a.evalState().questions.filter(q=>q.id==='offline1').length,1);
a.addDocument();await a.run();assert.equal(filesOnServer.size,1);await a.run();
await phone.run();assert.ok(phone.evalState().documents[0].cloudPdf.startsWith(users.a+'/'));
assert.equal(await (await phone.readPdf()).text(),'%PDF');
a.expire();assert.equal(await a.run(),true);
a.mergeTest();
console.log('PASS: 2.500 registros, lotes incrementais, paginação, usuários simulados separados, edição em dois dispositivos, conflitos, exclusões, offline, retorno após perda da resposta, PDF privado e refresh de sessão.');
console.log('Chamadas simuladas: push',posts,'pull',reads);
