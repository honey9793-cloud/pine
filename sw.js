// 새 버전을 올릴 때 숫자를 바꾸면 폰에 자동으로 반영됩니다.
const V='honey-pine-1.00-4',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// 같은 주소의 장기·바둑 앱 저장분은 건드리지 않습니다.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('honey-pine-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(V).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true});if(h)return h;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}))});
