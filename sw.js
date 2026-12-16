const V='nathsiv-v4.4.0-gh';
const IMG='nathsiv-fotos-1'; // las fotos no se vuelven a descargar al cambiar de versión
const CORE=['./', 'index.html', 'products.json', 'jspdf.umd.min.js', 'xlsx.js', 'zxing.js', 'brand.svg', 'brand_om.svg', 'home-vintage.webp', 'home-sport.webp', 'home-fem.webp', 'home-classic.webp', 'home-desp.webp', 'home-pared.webp', 'home-calc.webp', 'home-meteo.webp', 'f/cinzel-latin-600-normal.woff2', 'f/cormorant-garamond-latin-600-normal.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'f/inter-latin-400-normal.woff2', 'f/inter-latin-500-normal.woff2', 'f/inter-latin-600-normal.woff2', 'f/inter-latin-700-normal.woff2', 'f/inter-latin-800-normal.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==IMG&&!/^transformers/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
let warming=false;
self.addEventListener('message',e=>{const a=e.data&&e.data.warm;if(!a||warming)return;warming=true;
  e.waitUntil((async()=>{const c=await caches.open(IMG);for(const u of a){if(await c.match(u))continue;try{const r=await fetch(u);if(r.ok)await c.put(u,r)}catch(x){break}await new Promise(z=>setTimeout(z,60))}warming=false})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(/\/\d+\.webp$/.test(u.pathname)){e.respondWith(caches.open(IMG).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
  const net=r.mode==='navigate'||/\.(html|json|webmanifest)$/.test(u.pathname)||u.pathname.endsWith('/');
  if(net){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));
});
