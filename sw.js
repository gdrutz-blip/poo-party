/* Poo Party: this file lets phones add the game to the home screen.
   It saves nothing, and asks the site for fresh files every time, so a new
   version shows up the next time the game is opened. */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==self.location.origin)return;
  e.respondWith(fetch(r.url,{cache:"no-cache",credentials:"same-origin"}).catch(function(){return fetch(r)}));
});
