const CACHE_NAME = 'cordas-v4';
const AUDIO_CACHE = 'cordasdeouro-violino-audios-v1'; // audios baixados: nao apagar ao atualizar
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  'https://cdn.jsdelivr.net/npm/soundfont-player@0.12.0/dist/soundfont-player.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME && k !== AUDIO_CACHE).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Audios externos (soundfonts + player): cache primeiro, guarda ao baixar
  if (/gleitz\.github\.io\/midi-js-soundfonts\//.test(url.href) || /soundfont-player/.test(url.href)) {
    e.respondWith(caches.open(AUDIO_CACHE).then(cache => cache.match(e.request).then(cached => cached || fetch(e.request).then(res => {
      if (res && (res.status === 200 || res.type === 'opaque')) cache.put(e.request, res.clone());
      return res;
    }))));
    return;
  }
  e.respondWith(
    caches.match(e.request)
      .then(res => res || fetch(e.request))
      .catch(() => caches.match('./index.html'))
  );
});
