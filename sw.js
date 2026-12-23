/* Hisaab trail offline support: always try the network first, fall back to saved files without internet. */
const CACHE = 'hisaab-v1';
const FILES = ['./', './index.html', './style.css', './data.js', './core.js', './stops.js', './tools.js', './extra.js', './app.js', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const mine = url.origin === location.origin, fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!mine && !fonts) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    try { const r = await fetch(e.request); if (r && (r.ok || r.type === 'opaque')) c.put(e.request, r.clone()); return r; }
    catch (err) { const hit = await c.match(e.request, {ignoreSearch: true}); if (hit) return hit; if (e.request.mode === 'navigate') return c.match('./index.html'); throw err; }
  }));
});
