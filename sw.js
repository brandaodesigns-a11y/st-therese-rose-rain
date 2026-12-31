const CACHE_NAME = 'st-therese-rose-rain-v6';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './audio.js',
  './story-data.js',
  './game.js',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/chibi_front.png',
  './assets/chibi_side.png',
  './assets/chibi_back.png',
  './assets/emo_joy.png',
  './assets/emo_anger.png',
  './assets/emo_sad.png',
  './assets/emo_happy.png',
  './assets/act_pray.png',
  './assets/act_flower.png',
  './assets/act_write.png',
  './assets/act_think.png',
  './assets/act_comfort.png',
  './assets/act_cross.png',
  './assets/ssr_card_front.jpg',
  './assets/ssr_card_back.jpg',
  './assets/therese_photo.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
