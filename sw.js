// Minimal no-op service worker — present for installability, no caching.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // pass-through; do not intercept (stream URLs are signed/expiring)
});
