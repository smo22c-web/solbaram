const C='solbaram-45';const B='solbaram-bgm1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('solbaram-')&&x!==C&&x!==B).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* 연결되면 새 버전, 끊기면 저장해 둔 것 */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;if(u.pathname.includes('/bgm/')){e.respondWith(caches.open(B).then(c=>c.match(u.pathname).then(r=>r||fetch(u.pathname).then(r=>{if(r.status===200)c.put(u.pathname,r.clone());return r}))));return}e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
