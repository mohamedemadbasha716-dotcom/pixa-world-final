// Pixa World service worker.
//
// No caching on purpose: the platform ships several builds a day and a stale cached
// shell is worse than a slow first paint. This worker exists so the browser treats the
// site as an installable app (a registered worker with a fetch handler), which is what
// the install prompt needs. Every request goes straight to the network.
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', () => { /* network only, by design */ });
