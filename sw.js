self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('zeroing-v1').then((cache) => cache.addAll([
      './',
      './index.html',
      './manifest.webmanifest',
      './sw.js',
      './icon-192.png',
      './icon-512.png'
    ]))
  );
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== 'zeroing-v1' ? caches.delete(k) : null)))
  );
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});