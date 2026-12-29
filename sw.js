/* Al-Waha mushaf page cache */
var C='waha-pages-v1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var u;
  try{u=new URL(e.request.url)}catch(x){return}
  if(e.request.method!=='GET')return;
  if(!/\/pages\/p\d{3}\.webp$/.test(u.pathname))return;
  e.respondWith(caches.open(C).then(function(c){
    return c.match(e.request).then(function(hit){
      if(hit)return hit;
      return fetch(e.request).then(function(res){
        if(res&&res.ok)c.put(e.request,res.clone());
        return res;
      });
    });
  }));
});
