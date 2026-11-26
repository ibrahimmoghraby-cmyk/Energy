// Minimal service worker so Android offers "Install app". It caches nothing:
// the page keeps the last data itself, and every request goes straight to the network.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
