const CACHE='cuanku-v1',SHELL=["./", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-192.png", "icon-maskable-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cuanku-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(caches.match('./').then(c=>c||fetch(r)));return}
 const font=/fonts\.(googleapis|gstatic)\.com$/.test(new URL(r.url).hostname);
 e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>{if(font){const copy=res.clone();caches.open(CACHE).then(x=>x.put(r,copy))}return res})))});
