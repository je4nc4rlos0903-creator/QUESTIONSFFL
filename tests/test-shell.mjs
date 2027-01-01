import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const html=fs.readFileSync(new URL('index.html',root),'utf8');
const sw=fs.readFileSync(new URL('sw.js',root),'utf8');
const manifest=JSON.parse(fs.readFileSync(new URL('manifest.webmanifest',root),'utf8'));
for(const m of html.matchAll(/(?:src|href)="\.\/([^"]+)"/g))assert.ok(fs.existsSync(new URL(m[1],root)),m[1]);
for(const icon of manifest.icons)assert.ok(fs.existsSync(new URL(icon.src,root)));
const base='https://example.test/QUESTIONSFFL/';
const stored=new Map(),handlers={};
let offline=false,badStatus=false,skipped=false,claimed=false,networkCalls=0,deleted=[];
const absolute=x=>typeof x==='string'?x:x.url;
const fakeResponse=(url,ok=true)=>({url,ok,clone(){return fakeResponse(url,ok)}});
function createCache(){
 const data=new Map();
 return {data,async addAll(requests){
   for(const req of requests){
    assert.equal(req.cache,'reload');
    const url=absolute(req),path=new URL(url).pathname.replace('/QUESTIONSFFL/','');
    assert.ok(fs.existsSync(new URL(path||'index.html',root)),path);
    data.set(url,fakeResponse(url));
   }
 },async match(url){return data.get(absolute(url))},async put(req,r){data.set(absolute(req),r)}};
}
const caches={async open(name){if(!stored.has(name))stored.set(name,createCache());return stored.get(name)},async keys(){return [...stored.keys()]},async delete(name){deleted.push(name);stored.delete(name);return true}};
const self={registration:{scope:base},skipWaiting:async()=>{skipped=true},clients:{claim:async()=>{claimed=true}},addEventListener(name,fn){handlers[name]=fn}};
const ctx=vm.createContext({self,clients:self.clients,caches,URL,Request,Response,console,fetch:async req=>{networkCalls++;if(offline)throw Error('offline');return fakeResponse(req.url,!badStatus)}});
vm.runInContext(sw,ctx);
async function event(name,props={}){let work;handlers[name]({...props,waitUntil(p){work=p},respondWith(p){work=p}});return work}
const prefix='studyquest-shell-'+encodeURIComponent('/QUESTIONSFFL/')+'-';
await caches.open(prefix+'v0.6.0');await caches.open('unrelated-app');
await event('install');assert.ok(skipped);
await event('activate');assert.ok(claimed);assert.deepEqual(deleted,[prefix+'v0.6.0']);assert.ok(stored.has('unrelated-app'));
function request(path,mode='cors',method='GET'){return {url:new URL(path,base).href,mode,method}}
offline=true;
assert.equal((await event('fetch',{request:request('./','navigate')})).url,base+'index.html');
assert.equal((await event('fetch',{request:request('assets/sq-app-v1-4-17.js')})).url,base+'assets/sq-app-v1-4-17.js');
assert.equal((await event('fetch',{request:request('assets/cf-text-v1.js')})).url,base+'assets/cf-text-v1.js');
assert.equal((await event('fetch',{request:request('assets/exam-v1/regular.ttf')})).url,base+'assets/exam-v1/regular.ttf');
assert.equal(await event('fetch',{request:request('private.pdf')}),undefined);
assert.equal(await event('fetch',{request:request('private.pdf','navigate')}),undefined);
assert.equal(await event('fetch',{request:request('https://external.test/auth/v1/user')}),undefined);
assert.equal(await event('fetch',{request:request('./','cors','POST')}),undefined);
offline=false;badStatus=true;
assert.equal((await event('fetch',{request:request('./','navigate')})).url,base+'index.html');
badStatus=false;
assert.equal((await event('fetch',{request:request('./','navigate')})).url,base);
assert.ok(networkCalls>=2);
const asset='assets/ocr-v1/por.traineddata.gz';
assert.equal((await event('fetch',{request:request(asset)})).url,base+asset);
offline=true;assert.equal((await event('fetch',{request:request(asset)})).url,base+asset);
assert.equal(await event('fetch',{request:request('assets/ocr-v1/private.pdf')}),undefined);
console.log('PASS: recursos HTML/manifest e shell, instalação em subpasta, cache isolado, fallback offline/HTTP, sem interceptar dados privados ou serviços externos (SW simulado).');
