// Caches chapters so repeat loads are instant and chapters already opened work offline.
var V='adg-v1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET')return;
 var u=new URL(r.url);if(u.origin!==location.origin)return;
 if(/\/CH\d+\.json$/.test(u.pathname)||/\/images\/[^/]+$/.test(u.pathname)){
  // chapters and pictures: show the saved copy at once, refresh it in the background
  e.respondWith(caches.open(V).then(function(c){
   return c.match(r).then(function(m){
    var net=fetch(new Request(r,{cache:'no-cache'})).then(function(res){if(res.ok)c.put(r,res.clone());return res});
    if(m){e.waitUntil(net.catch(function(){}));return m}
    return net;
   });
  }));
 }else{
  // app page and Index.json: always try the network first so new versions and new chapters appear immediately
  e.respondWith(fetch(r).then(function(res){
   if(res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}
   return res;
  }).catch(function(){return caches.match(r,{ignoreSearch:true})}));
 }
});
