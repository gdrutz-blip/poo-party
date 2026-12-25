/* Poo Party: this file only lets phones add the game to the home screen.
   It saves nothing, so the game always loads fresh from the site. */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(){});
