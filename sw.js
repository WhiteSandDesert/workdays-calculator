// ?쒕퉬???뚯빱 - PWA ?ㅽ봽?쇱씤 吏??const CACHE_NAME = 'workdays-calculator-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/styles.css',
  '/script.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

// ?ㅼ튂 ?대깽??self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('罹먯떆 ?닿린');
        return cache.addAll(urlsToCache);
      })
  );
});

// ?섏튂 ?대깽??(?ㅽ봽?쇱씤 吏??
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // 罹먯떆?먯꽌 李얠쑝硫?諛섑솚
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// ?쒖꽦???대깽??self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('?댁쟾 罹먯떆 ??젣:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
