/* Itung Gajiku - service worker minimal.
   Aplikasi tetap online-only: tidak ada cache, semua permintaan langsung ke jaringan.
   Fungsinya hanya agar Chrome menawarkan "Instal aplikasi". */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r));
});
