// Caches ONLY the app shell, never authenticated API responses or PDF data.
// IndexedDB is the private local copy; cloud authentication still needs internet.
const BASE=new URL('./',self.registration.scope);
const PREFIX='studyquest-shell-'+encodeURIComponent(BASE.pathname)+'-';
const CACHE=PREFIX+'v__VERSION__';
const OCR_CACHE='studyquest-ocr-'+encodeURIComponent(BASE.pathname)+'-v1';
const OCR_FILES=['tesseract.min.js','worker.min.js','tesseract-core-lstm.js','tesseract-core-lstm.wasm','por.traineddata.gz'].map(x=>new URL('./assets/ocr-v1/'+x,BASE).href);
const SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg','./assets/icon-192.png','./assets/icon-512.png','./assets/sq-__RELEASE__.css','./assets/sq-app-__RELEASE__.js','./assets/sq-pdf-v05.js','./assets/cloud-config.js','./assets/cf-text-v1.js',...['pdf-lib.min.js','fontkit.min.js','regular.ttf','bold.ttf'].map(x=>'./assets/exam-v1/'+x)].map(x=>new URL(x,BASE).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(SHELL.map(url=>new Request(url,{cache:"reload"})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==BASE.origin)return;
 if(req.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL('./index.html',BASE).pathname)){
  event.respondWith((async()=>{try{const response=await fetch(req);if(response.ok)return response}catch{}const cache=await caches.open(CACHE);const cached=await cache.match(new URL('./index.html',BASE).href);return cached||Response.error()})());return;
 }
 if(OCR_FILES.includes(u.href)){
  event.respondWith((async()=>{const cache=await caches.open(OCR_CACHE);const hit=await cache.match(req);if(hit)return hit;const r=await fetch(req);if(r.ok)try{await cache.put(req,r.clone())}catch{}return r})());return;
 }
 if(!SHELL.includes(u.href))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(req);if(cached)return cached;return fetch(req)})());
});
