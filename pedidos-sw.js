/* Nathsiv · Pedidos — service worker: abre al instante y funciona sin conexión */
const V='nathsiv-pedidos-v5.6.1';
const IMG='nathsiv-pedidos-fotos-5'; // las fotos se guardan una vez y no se vuelven a descargar
const FILES=['pedidos.html','pedidos.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nathsiv-pedidos')&&x!==V&&x!==IMG).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{const a=e.data&&e.data.warm;if(!a)return;
  e.waitUntil(caches.open(IMG).then(async c=>{for(const u of a){if(await c.match(u))continue;try{const r=await fetch(u);if(r.ok)await c.put(u,r)}catch(x){break}}}))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  // fotos: primero la copia guardada
  if(/\/(ps|f)\/[\w-]+\.webp$/.test(u.pathname)){e.respondWith(caches.open(IMG).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
  // la app: se abre al instante con la copia guardada y se actualiza en segundo plano
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{
    const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>m||c.match('pedidos.html'));
    if(m){try{e.waitUntil(net.catch(()=>{}))}catch(x){}return m}return net})));
});
