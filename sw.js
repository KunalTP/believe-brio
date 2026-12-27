const scope=self.registration.scope
const cacheName="believe-brio-pages-e1"
const entry=new URL('index.html',scope).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(['./index.html','./brio.png','./icon192.png','./manifest.webmanifest'])
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.delete('believe-brio-pages-d1')])))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(scope))return
 if(e.request.mode==='navigate'&&(u.pathname===new URL(scope).pathname||u.pathname===new URL(entry).pathname)){
 e.respondWith((async()=>{
 const c=await caches.open(cacheName)
 try{const a=await fetch(e.request,{cache:'no-cache'});if(a.ok)await c.put(entry,a.clone());return a.ok?a:(await c.match(entry))||a}
 catch{return await c.match(entry)||Response.error()}
 })())
 }else if([scope+'brio.png',scope+'icon192.png',scope+'manifest.webmanifest'].includes(u.href)){
 e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request)||fetch(e.request)))
 }
})
