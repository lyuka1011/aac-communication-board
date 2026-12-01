// Bump this version whenever a precached file changes in a release.
const CACHE_VERSION = 'public-v1';
const CACHE_PREFIX = `aac-board::${encodeURIComponent(self.registration.scope)}::`;
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;
const PRECACHED_URLS = new Set([
  './',
  './index.html',
  './styles.css',
  './app.js',
  './modes.js',
  './cards.zh-TW.json',
  './CAREGIVER_GUIDE.md',
  './manifest.webmanifest',
  './assets/cards/angry.webp',
  './assets/cards/bath.webp',
  './assets/cards/board.webp',
  './assets/cards/break.webp',
  './assets/cards/bright.webp',
  './assets/cards/brush-teeth.webp',
  './assets/cards/change-clothes.webp',
  './assets/cards/crowded.webp',
  './assets/cards/decline.webp',
  './assets/cards/dislike.webp',
  './assets/cards/eat.webp',
  './assets/cards/explore.webp',
  './assets/cards/fast.webp',
  './assets/cards/fruit.webp',
  './assets/cards/happy.webp',
  './assets/cards/hard.webp',
  './assets/cards/help.webp',
  './assets/cards/hungry.webp',
  './assets/cards/later.webp',
  './assets/cards/leave.webp',
  './assets/cards/like.webp',
  './assets/cards/loud.webp',
  './assets/cards/mix.webp',
  './assets/cards/no.webp',
  './assets/cards/none.webp',
  './assets/cards/practice.webp',
  './assets/cards/quiet.webp',
  './assets/cards/sad.webp',
  './assets/cards/sleep.webp',
  './assets/cards/slower.webp',
  './assets/cards/stop.webp',
  './assets/cards/thirsty.webp',
  './assets/cards/tired.webp',
  './assets/cards/toilet.webp',
  './assets/cards/unknown.webp',
  './assets/cards/wash-hands.webp',
  './assets/cards/yes.webp',
  './assets/cards/yogurt.webp',
  './assets/hero.webp',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/kitchen/1.webp',
  './assets/kitchen/2.webp',
  './assets/kitchen/3.webp',
  './assets/kitchen/4.webp',
  './assets/symbols.js',
].map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const requests = [...PRECACHED_URLS].map(url => new Request(url, {
      cache: 'reload',
      mode: 'same-origin',
      redirect: 'error',
    }));
    await cache.addAll(requests);
  })());
});

// An open board keeps its current release until its controlled tabs close.
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const oldCaches = (await caches.keys()).filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME);
    await Promise.all(oldCaches.map(name => caches.delete(name)));
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  if (!PRECACHED_URLS.has(url.href)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const response = await cache.match(url.href);
    return response || Response.error();
  })());
});
