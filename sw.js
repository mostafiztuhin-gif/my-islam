const CACHE_NAME = 'my-islam-v-auto-update-v13';
const APP_SHELL = [
  '/',
  'index.html',
  'style.css',
  'script.js',
  'manifest.json',
  'favicon.jpeg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(APP_SHELL.map((url) => cache.add(url)))
    )
  );
  // Wait for user confirmation via SKIP_WAITING message so the update banner can appear
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (event.data.type === 'SHOW_PRAYER_NOTIFICATION' && event.data.title) {
    const isSilent = Boolean(event.data.silent);
    const notifOptions = {
      body: event.data.body || '',
      icon: 'favicon.jpeg',
      badge: 'favicon.jpeg',
      tag: event.data.tag || 'prayer-alarm',
      renotify: true,
      requireInteraction: true,
      silent: isSilent,
    };
    if (!isSilent) {
      notifOptions.vibrate = Array.isArray(event.data.vibrate)
        ? event.data.vibrate
        : [800, 300, 800, 300, 1000];
    }
    event.waitUntil(
      self.registration.showNotification(event.data.title, notifOptions)
    );
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow('/');
      }
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname === '/OneSignalSDKWorker.js' ||
    url.pathname === '/OneSignalSDKUpdaterWorker.js' ||
    url.searchParams.has('t')
  ) return;

  const isHtmlRequest =
    request.mode === 'navigate' ||
    (request.headers.get('accept') || '').includes('text/html') ||
    url.pathname === '/' ||
    url.pathname.endsWith('.html');

  if (isHtmlRequest) {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('index.html')))
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseClone);
          });
        }
        return response;
      })
      .catch(() => caches.match(request))
  );
});
