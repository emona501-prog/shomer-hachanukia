// שומר החנוכייה – שמירה לשימוש בלי אינטרנט
const CACHE='shomer-v4.5.2';
const FILES=['./','index.html','three.min.js','manifest.webmanifest',
 'img/nashpan.webp','img/tzafzafan.webp','img/noshvon.webp','img/karchon.webp','img/menorah.webp','img/hammer.webp','img/freeze.webp','img/donut.webp','img/turbo.webp',
 'img/hol-tubishvat.webp','img/hol-purim.webp','img/hol-pesach.webp','img/bomb.webp','img/treat-tubishvat.webp','img/treat-purim.webp','img/treat-pesach.webp','img/dome.webp','img/res-chanukah.webp','img/res-tubishvat.webp','img/res-purim.webp','img/res-pesach.webp','img/swarm.webp','img/rage.webp','img/trophy.webp','img/heart.webp',
 'img/item-tubishvat-1.webp','img/item-tubishvat-2.webp','img/item-tubishvat-3.webp','img/item-tubishvat-4.webp','img/item-purim-1.webp','img/item-purim-2.webp','img/item-purim-3.webp','img/item-purim-4.webp','img/mug.webp',
 'img/icon-192.png','img/icon-512.png','img/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;if((req.headers.get('accept')||'').includes('event-stream'))return;
  const url=new URL(req.url);
  if(url.origin!==location.origin){if(!/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname))return;e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp));return res;}).catch(()=>r)));return;}
  if(req.mode==='navigate'||url.pathname.endsWith('/index.html')){
    e.respondWith(fetch(req).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));return res;}).catch(()=>caches.match('index.html')));return;}
  e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp));}return res;})));
});
