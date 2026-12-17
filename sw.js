// Nathsiv · service worker · versión 4.6.0 (1d78c9c33e) — generado automáticamente
const V='nathsiv-b1d78c9c33e';
const IMG='nathsiv-fotos-1'; // las fotos no se vuelven a descargar al cambiar de versión
const CORE=['./', 'index.html', 'products.json', 'jspdf.umd.min.js', 'xlsx.js', 'zxing.js', 'brand.svg', 'brand_om.svg', 'home-vintage.webp', 'home-sport.webp', 'home-fem.webp', 'home-classic.webp', 'home-desp.webp', 'home-pared.webp', 'home-calc.webp', 'home-meteo.webp', 'tri.webp', 'cover-vintage.webp', 'cover-sport.webp', 'cover-fem.webp', 'cover-classic.webp', 'cinzel-latin-600-normal.woff2', 'cormorant-garamond-latin-600-normal.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'inter-latin-400-normal.woff2', 'inter-latin-500-normal.woff2', 'inter-latin-600-normal.woff2', 'inter-latin-700-normal.woff2', 'inter-latin-800-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))).then(()=>{if(!self.registration.active)return self.skipWaiting()}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^nathsiv-(v|b)/.test(k)&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
let warming=false;
self.addEventListener('message',e=>{const d=e.data||{};if(d.type==='SKIP_WAITING'){self.skipWaiting();return}const a=d.warm;if(!a||warming)return;warming=true;
  e.waitUntil((async()=>{const c=await caches.open(IMG);for(const u of a){if(await c.match(u))continue;try{const r=await fetch(u);if(r.ok)await c.put(u,r)}catch(x){break}await new Promise(z=>setTimeout(z,60))}warming=false})())});
const timeout=(p,ms)=>Promise.race([p,new Promise((_,ko)=>setTimeout(()=>ko(new Error('t')),ms))]);
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(/version\.json$/.test(u.pathname))return; // siempre de la red
  if(/\/(p\/)?\d+\.webp$/.test(u.pathname)){e.respondWith(caches.open(IMG).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
  const nav=r.mode==='navigate'||/\.html$/.test(u.pathname)||u.pathname.endsWith('/');
  if(nav){e.respondWith(timeout(fetch(r,{cache:'no-cache'}),5000).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp))}return res}).catch(()=>caches.open(V).then(c=>c.match('index.html')).then(m=>m||caches.match(r,{ignoreSearch:true}))));return}
  if(/\.(json|webmanifest)$/.test(u.pathname)){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})));return}
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||caches.match(r,{ignoreSearch:true})).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
