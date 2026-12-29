
const cacheName='hiketsu-'+self.registration.scope+'-'+1798531784639
const files=["./","icon.png","index.html","manifest.webmanifest","mark.svg","small.png","assets/index-BK7e70iH.css","assets/index-kygDpgjo.js"]
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files.map(path=>new Request(path,{cache:'reload'})))))
self.onactivate=e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('hiketsu-'+self.registration.scope+'-')&&key!==cacheName)await caches.delete(key)
 await clients.claim()
})())
self.onfetch=e=>{
 if(e.request.method==='GET') e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request,{ignoreSearch:true,ignoreVary:true})||fetch(e.request)))
}
