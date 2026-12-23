// Caches ONLY the app shell, never authenticated API responses or PDF data.
// IndexedDB is the private local copy; cloud authentication still needs internet.
const BASE=new URL('./',self.registration.scope);
const PREFIX='studyquest-shell-'+encodeURIComponent(BASE.pathname)+'-';
const CACHE=PREFIX+'v__VERSION__';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg','./assets/sq-__RELEASE__.css','./assets/sq-app-__RELEASE__.js','./assets/sq-pdf-v05.js','./assets/cloud-config.js'].map(x=>new URL(x,BASE).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(SHELL.map(url=>new Request(url,{cache:"reload"})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==BASE.origin)return;
 if(req.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL('./index.html',BASE).pathname)){
  event.respondWith((async()=>{try{const response=await fetch(req);if(response.ok)return response}catch{}const cache=await caches.open(CACHE);const cached=await cache.match(new URL('./index.html',BASE).href);return cached||Response.error()})());return;
 }
 if(!SHELL.includes(u.href))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(req);if(cached)return cached;return fetch(req)})());
});
