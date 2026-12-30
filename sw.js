// Speichert die App fuer die Nutzung ohne Internet.
const CACHE = 'schlagzeug-v5';
const FILES = ['./', 'index.html', 'drums.js', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('schlagzeug-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Netz zuerst, damit Updates ankommen; nach 3 Sekunden oder offline die gespeicherte Fassung.
async function answer(request, event) {
  const cache = await caches.open(CACHE);
  const url = new URL(request.url);
  const saved = cache.match(request, { ignoreSearch: true });
  const net = fetch(request).then(async r => {
    // Adressen mit Parametern (Spotify-Anmeldecode) nie speichern
    if (!url.search && r.ok) await cache.put(request, r.clone());
    return r;
  });
  try { event.waitUntil(net.catch(() => {})); } catch {} // aeltere Safari-Versionen erlauben das hier nicht
  const late = new Promise(done => setTimeout(done, 3000));
  try {
    return (await Promise.race([net, late.then(() => saved)])) || await net;
  } catch {
    return (await saved) || Response.error();
  }
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.origin === location.origin) e.respondWith(answer(e.request, e));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(async c => (await c.match(e.request)) || fetch(e.request).then(r => {
      if (r.ok || r.type === 'opaque') c.put(e.request, r.clone());
      return r;
    })));
  }
});
