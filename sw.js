// Startet die App aus dem Gerätespeicher; eine neue Version gilt ab dem nächsten Öffnen.
const CACHE='kraftjournal';
const FILES=['./','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
 const key=e.request.mode==='navigate'?'./':e.request;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const hit=await c.match(key);
  const fresh=fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok&&!r.redirected) return c.put(key,r.clone()).then(()=>r);return r});
  if(hit){e.waitUntil(fresh.catch(()=>{}));return hit}
  return fresh;
 }));
});
