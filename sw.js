const version="04673372c1426f6a",files=["index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
const prefix='dice-'+self.registration.scope+'-',name=prefix+version
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.addAll(files.map(n=>new Request(new URL(n,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith(prefix)&&old!==name)await caches.delete(old)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return
 const file=event.request.url.slice(self.registration.scope.length).split('?')[0]||'index.html'
 if(files.includes(file))event.respondWith(caches.open(name).then(c=>c.match(file)).then(hit=>hit||fetch(event.request)))
})
