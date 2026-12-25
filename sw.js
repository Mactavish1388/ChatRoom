const C='chat-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||(u.origin!==location.origin&&u.hostname!=='cdn.jsdelivr.net'))return;
 // the library URL has a fixed version, so the saved copy is used first
 if(u.hostname==='cdn.jsdelivr.net'){e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const x=r.clone();caches.open(C).then(k=>k.put(e.request,x))}return r})));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
