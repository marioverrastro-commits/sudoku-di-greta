// il gioco si e' spostato: questo service worker si disattiva da solo
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.registration.unregister()));
