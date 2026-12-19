/* Chosen service worker. Bump VERSION on every release (matches app.js). */
const VERSION = '1.0.1';
const KILL = false; /* set true and deploy to clear all caches on every installed copy (takedown) */
const CACHE = 'chosen-' + VERSION;
const ASSETS = [
  "./",
  "index.html",
  "app.css",
  "app.js",
  "manifest.webmanifest",
  "404.html",
  "fonts/barlow-condensed-latin-500-normal.woff2",
  "fonts/barlow-condensed-latin-600-normal.woff2",
  "fonts/cormorant-garamond-latin-400-italic.woff2",
  "fonts/cormorant-garamond-latin-400-normal.woff2",
  "fonts/cormorant-garamond-latin-500-normal.woff2",
  "fonts/jost-latin-400-normal.woff2",
  "fonts/jost-latin-500-normal.woff2",
  "img/amber.jpg",
  "img/blue.jpg",
  "img/coral.jpg",
  "img/teal.jpg",
  "img/violet.jpg",
  "audio/00-intro.mp3",
  "audio/01-coral-a.mp3",
  "audio/02-coral-b.mp3",
  "audio/03-amber-a.mp3",
  "audio/04-amber-b.mp3",
  "audio/05-teal-a.mp3",
  "audio/06-teal-b.mp3",
  "audio/07-violet-a.mp3",
  "audio/08-violet-b.mp3",
  "audio/09-blue-a.mp3",
  "audio/10-blue-b.mp3",
  "audio/11-closing.mp3",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png"
];
self.addEventListener('install', e => {
  if (KILL) { self.skipWaiting(); return; }
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => KILL || k !== CACHE).map(k => caches.delete(k))))
    .then(() => KILL ? self.registration.unregister() : self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (KILL || e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); } return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
