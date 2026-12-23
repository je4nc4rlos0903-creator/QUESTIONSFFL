// Caches ONLY the app shell, never authenticated API responses or PDF data.
// IndexedDB is the private local copy; cloud authentication still needs internet.
const BASE=new URL('./',self.registration.scope);
const PREFIX='studyquest-shell-'+encodeURIComponent(BASE.pathname)+'-';
const CACHE=PREFIX+'v0.6.0';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg','./assets/sq-v06.css','./assets/sq-app-v06.js','./assets/sq-pdf-v05.js','./assets/cloud-config.js'].map(x=>new URL(x,BASE).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(SHELL);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==BASE.origin)return;
 if(req.mode==='navigate'&&u.pathname.startsWith(BASE.pathname)){
  event.respondWith((async()=>{try{return await fetch(req)}catch{const cached=await caches.match(new URL('./index.html',BASE).href);return cached||Response.error()}})());return;
 }
 if(!SHELL.includes(u.href))return;
 event.respondWith((async()=>{const cached=await caches.match(req);if(cached)return cached;return fetch(req)})());
});
