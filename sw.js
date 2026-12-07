const V='msde-v4',A=['./','index.html','styles.css','app.js','manifest.json','fonts/manrope.woff2','fonts/jbmono.woff2','icons/icon-192.png','icons/icon-512.png','icons/icon.svg','icons/splash-750x1334.png','icons/splash-1125x2436.png','icons/splash-1170x2532.png','icons/splash-1179x2556.png','icons/splash-1290x2796.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Cache first for instant/offline loads; refresh the cached copy in the background so updates arrive on the next open.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});const net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}const x=await net;return x||(r.mode=='navigate'?c.match('index.html'):Response.error())}))});
