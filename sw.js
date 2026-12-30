/* Eerst het netwerk, zodat een update meteen werkt; zonder internet de bewaarde versie. Voortgang staat hier los van. */
const C='trek-v5',F=['./','three.min.js','manifest.webmanifest','icon-192.png','icon-180.png','lilita.woff2','nunito-700.woff2','nunito-900.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.pathname.endsWith('version.json'))return;
 /* andere sites (de ranglijst) nooit bewaren */if(u.origin!==location.origin)return;
 const own=true,big=/three\.min\.js|\.png$/.test(u.pathname)||!own;
 const put=r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
 const net=()=>fetch(own&&!big?new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'}):e.request).then(put);
 e.respondWith(big?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
