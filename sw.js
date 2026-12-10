const CACHE_NAME = 'lernwerk-bw-v5';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './favicon.svg',
  './manifest.webmanifest',
  './css/styles.css?v=5',
  './js/app.js?v=5',
  './js/state.js',
  './js/data/registry.js',
  './js/data/geschichte.js',
  './js/data/sport.js',
  './js/utils/shuffle.js',
  './js/utils/focus.js',
  './js/components/radarEngine.js',
  './js/components/arenaEngine.js',
  './js/components/sprintEngine.js',
  './js/components/guideEngine.js',
  './js/modules/geschichte.js',
  './js/modules/home.js',
  './js/modules/quellen.js',
  './js/modules/eroerterung.js',
  './js/modules/radar.js',
  './js/modules/sprint.js',
  './js/modules/tipps.js',
  './js/modules/sport.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          if (request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return Response.error();
        })
    );
    return;
  }

  if (
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com'
  ) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request)
            .then((response) => {
              if (response && (response.ok || response.type === 'opaque')) {
                const copy = response.clone();
                caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
              }
              return response;
            })
            .catch(() => new Response('', { status: 504, statusText: 'Offline' }))
      )
    );
  }
});
