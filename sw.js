const CACHE_NAME = 'takaflow-pwa-v1';
const APP_SHELL = [
  '/Expense-tracker/',
  '/Expense-tracker/index.html',
  '/Expense-tracker/manifest.json',
  '/Expense-tracker/icons/icon-192.png',
  '/Expense-tracker/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames
          .filter((cacheName) => cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const requestUrl = new URL(event.request.url);
  if (
    event.request.method !== 'GET' ||
    requestUrl.origin !== self.location.origin ||
    !APP_SHELL.some((path) => path === requestUrl.pathname)
  ) {
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true })
      .then((cachedResponse) => cachedResponse || fetch(event.request))
  );
});
