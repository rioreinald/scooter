/* Kitchen app service worker: remove stale cached app versions. */
const CACHE_NAME = 'kitchen-no-stale-cache-v4';
self.addEventListener('install', (event) => {
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});
// Do not cache HTML or app assets: always use the latest GitHub Pages version.
self.addEventListener('fetch', () => {});
