// L'application s'ouvre même sans internet.
const V='app-3',SHELL=['/stock/','/stock/app.js','/stock/lib.js','/stock/rapport.js','/stock/base.css','/stock/app.css','/stock/icons.svg','/stock/rubik.woff2','/stock/manifest.json','/stock/icon-192.png'];
// Pendant une mise à jour, Cloudflare peut renvoyer la page de la boutique à la place d'un fichier : on la refuse.
const bon=(u,r)=>r.status===200&&!r.redirected&&(u==='/stock/'||!(r.headers.get('content-type')||'').includes('text/html'));
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(async u=>{const r=await fetch(u,{cache:'no-cache'});if(!bon(u,r))throw Error(u);await c.put(u,r)}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='media').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.startsWith('/stock/api/media/')||u.pathname.startsWith('/img/')){e.respondWith(caches.open('media').then(async c=>await c.match(u.pathname)||fetch(e.request).then(r=>{if(bon(u.pathname,r))c.put(u.pathname,r.clone());return r})));return}
  if(!SHELL.includes(u.pathname))return;
  e.respondWith((async()=>{const c=await caches.open(V),old=await c.match(u.pathname),net=fetch(e.request).then(r=>{if(bon(u.pathname,r))c.put(u.pathname,r.clone());else if(old)return old;return r});
    if(!old)return net;net.catch(()=>{});return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),2500))])})())});
