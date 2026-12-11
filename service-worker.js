const CACHE = 'bishnu-smart-expense-tracker-20261211-r2-' + self.registration.scope;
const assets = ['./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
const entry = new URL('./index.html', self.registration.scope).href;
self.addEventListener('install', event => event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(assets.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate', event => event.waitUntil((async()=>{for(const k of await caches.keys()){if(k!==CACHE&&k.startsWith('bishnu-smart-expense-')&&k.endsWith(self.registration.scope))await caches.delete(k)}await self.clients.claim()})()));
self.addEventListener('fetch', event => {
 const req=event.request; if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req);if(response.ok){if(new URL(req.url).pathname===new URL(entry).pathname||req.url===self.registration.scope)await cache.put(entry,response.clone());return response;}if(response.status!==404)return response;}catch(e){}return (await cache.match(entry))||Response.error();})());return;}
 event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());
});
