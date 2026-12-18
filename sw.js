const base=self.registration.scope;
const prefix='zptk-energokontur-'+base;
const key=prefix+'743d02c7a871';
const assets=["icon-192.png","icon-512.png","apple-touch-icon.png","ref.webp","landscape.webp","radio.webp","warehouse.webp","hero.webp","game.js","manifest.webmanifest","index.html"].map(name=>new URL(name,base).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(key);
  await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys()) if(name.startsWith(prefix)&&name!==key) await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const url=event.request.url;
  if(event.request.method!=='GET'||!url.startsWith(base))return;
  const target=event.request.mode==='navigate'?new URL('index.html',base).href:url;
  if(!assets.includes(target))return;
  event.respondWith(caches.open(key).then(async cache=>(await cache.match(target))||fetch(event.request)));
});