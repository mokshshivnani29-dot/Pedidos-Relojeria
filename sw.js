const V='nathsiv-v3.6.0-gh';
const CORE=['./', 'index.html', 'products.json', 'jspdf.umd.min.js', 'xlsx.js', 'zxing.js', 'brand.svg', 'brand_om.svg', 'cinzel-latin-600-normal.woff2', 'cormorant-garamond-latin-600-normal.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'inter-latin-400-normal.woff2', 'inter-latin-500-normal.woff2', 'inter-latin-600-normal.woff2', 'inter-latin-700-normal.woff2', 'inter-latin-800-normal.woff2'];
const IMGS=['00.jpg?v=350', '01.jpg?v=350', '02.jpg?v=350', '03.jpg?v=350', '04.jpg?v=350', '05.jpg?v=350', '06.jpg?v=350', '07.jpg?v=350', '08.jpg?v=350', '09.jpg?v=350', '10.jpg?v=350', '11.jpg?v=350', '12.jpg?v=350', '13.jpg?v=350', '14.jpg?v=350', '15.jpg?v=350', '16.jpg?v=350', '17.jpg?v=350', '18.jpg?v=350', '19.jpg?v=350', '20.jpg?v=350', '21.jpg?v=350', '22.jpg?v=350', '23.jpg?v=350', '24.jpg?v=350', '25.jpg?v=350', '26.jpg?v=350', '27.jpg?v=350', '28.jpg?v=350', '29.jpg?v=350', '30.jpg?v=350', '31.jpg?v=350', '32.jpg?v=350', '33.jpg?v=350', '34.jpg?v=350', '35.jpg?v=350', '36.jpg?v=350', '37.jpg?v=350', '38.jpg?v=350', '39.jpg?v=350', '40.jpg?v=350', '41.jpg?v=350', '42.jpg?v=350', '43.jpg?v=350', '44.jpg?v=350', '45.jpg?v=350'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>caches.open(V).then(c=>Promise.all(IMGS.map(u=>c.add(u).catch(()=>{}))))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  const net=r.mode==='navigate'||/\.(html|json|webmanifest)$/.test(u.pathname)||u.pathname.endsWith('/');
  if(net){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));
});
