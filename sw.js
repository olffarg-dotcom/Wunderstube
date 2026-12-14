/* Service Worker: Spiel auch ohne Internet. Strategie „Netz zuerst“: online immer die neueste Fassung,
   offline die zuletzt geladene. Bilder werden beim ersten Ansehen gespeichert, Kernteile schon beim Installieren. */
const CACHE = 'wunderstube-v1';
const KERN = ['./', 'index.html', 'manifest.webmanifest', 'css/spiel.css', 'css/zeitvertreib.css', 'js/buecher.js', 'buecher/verzeichnis.js', 'buecher/nautilus/buch.js', 'buecher/nautilus/kapitel/k01.js', 'js/begriffe.js', 'js/klang.js', 'js/kern.js', 'js/hoerbuch.js', 'js/menue.js', 'js/sync.js', 'js/kabinett.js', 'js/weltkarte.js', 'js/weltkarte-daten.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(KERN)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== 'GET' || url.origin !== location.origin) return; // Google-Anmeldung und Drive nie zwischenspeichern
  if (url.pathname.includes('/audio/')) return; // Hörfassungen direkt laden (Teil-Anfragen, große Dateien)
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const netz = await Promise.race([fetch(r), new Promise((_, nein) => setTimeout(() => nein(new Error('langsam')), 5000))]);
      if (netz && netz.ok) cache.put(r, netz.clone());
      return netz;
    } catch (err) {
      const alt = await cache.match(r, { ignoreSearch: true });
      if (alt) return alt;
      throw err;
    }
  })());
});
