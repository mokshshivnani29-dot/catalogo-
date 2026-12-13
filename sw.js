const V='nathsiv-v3.3.0';
const CORE=['./', 'index.html', 'products.json', 'jspdf.umd.min.js', 'xlsx.js', 'zxing.js', 'emblem.png', 'logo.jpg', 'logo_m.jpg', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'f/inter-latin-400-normal.woff2', 'f/inter-latin-500-normal.woff2', 'f/inter-latin-600-normal.woff2', 'f/inter-latin-700-normal.woff2', 'f/inter-latin-800-normal.woff2'];
const IMGS=['s/00.jpg', 's/01.jpg', 's/02.jpg', 's/03.jpg', 's/04.jpg', 's/05.jpg', 's/06.jpg', 's/07.jpg', 's/08.jpg', 's/09.jpg', 's/10.jpg', 's/11.jpg', 's/12.jpg', 's/13.jpg', 's/14.jpg', 's/15.jpg', 's/16.jpg', 's/17.jpg', 's/18.jpg', 's/19.jpg', 's/20.jpg', 's/21.jpg', 's/22.jpg', 's/23.jpg', 's/24.jpg', 's/25.jpg', 's/26.jpg', 's/27.jpg', 's/28.jpg', 's/29.jpg', 's/30.jpg', 's/31.jpg', 's/32.jpg', 's/33.jpg', 's/34.jpg', 's/35.jpg', 's/36.jpg', 's/37.jpg', 's/38.jpg', 's/39.jpg', 's/40.jpg', 's/41.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>caches.open(V).then(c=>Promise.all(IMGS.map(u=>c.add(u).catch(()=>{}))))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  const net=r.mode==='navigate'||/\.(html|json|webmanifest)$/.test(u.pathname)||u.pathname.endsWith('/');
  if(net){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})));
});
