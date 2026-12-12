const C="biblioteca-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","portada.jpg","icono-192.png"])).catch(()=>{}))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||/\/libros\//.test(e.request.url))return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(new URL(e.request.url).origin===location.origin)caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
