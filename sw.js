/* Service Worker: Spiel auch ohne Internet. Strategie „Netz zuerst“: online immer die neueste Fassung,
   offline die zuletzt geladene. Jedes Buch hat eigene Zwischenspeicher (js/speicherteil.js), damit man es in
   Einstellungen → Speicherplatz einzeln sehen und löschen kann. Programm und Kapitel 1 werden beim Installieren geladen. */
importScripts('js/speicherteil.js');
const KERN = SpeicherTeil.KERN;
const START = ['./', 'index.html', 'manifest.webmanifest', 'css/spiel.css', 'css/zeitvertreib.css', 'js/version.js', 'js/speicherteil.js', 'js/speicher.js', 'js/buecher.js', 'buecher/verzeichnis.js', 'buecher/autoren.js', 'js/begriffe.js', 'js/klang.js', 'js/kern.js', 'js/hoerbuch.js', 'js/lesen.js', 'js/menue.js', 'js/regal.js', 'js/zoom.js', 'js/regal3d.mjs', 'vendor/three/three.module.min.js', 'bilder/regal/regal3d.webp', 'bilder/regal/deckel_verne.webp', 'bilder/regal/deckel_poe.webp', 'bilder/regal/deckel_stevenson.webp', 'bilder/regal/deckel_may.webp', 'bilder/regal/regal.webp', 'bilder/regal/truhe.webp', 'bilder/karten/anker_b.webp', 'bilder/karten/anker_d.webp', 'bilder/karten/anker_k.webp', 'bilder/karten/kelch_b.webp', 'bilder/karten/kelch_d.webp', 'bilder/karten/kelch_k.webp', 'bilder/karten/krone_b.webp', 'bilder/karten/krone_d.webp', 'bilder/karten/krone_k.webp', 'bilder/karten/schluessel_b.webp', 'bilder/karten/schluessel_d.webp', 'bilder/karten/schluessel_k.webp', 'bilder/regal/ruecken_verne.webp', 'bilder/regal/ruecken_poe.webp', 'bilder/regal/ruecken_stevenson.webp', 'bilder/regal/ruecken_may.webp', 'js/sync.js', 'js/kabinett.js'];
const BUCH_START = ['buecher/nautilus/buch.js', 'buecher/nautilus/kapitel/k01.js'];
// Beim Installieren alles laden, was index.html einbindet (auch Mechaniken, Minispiele, Buchübersichten):
// sonst fehlen sie offline, wenn man nach dem ersten Besuch ohne Netz startet. Einzeln, damit eine fehlende Datei nicht alles verhindert.
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    let urls = START.concat(BUCH_START);
    try {
      const html = await (await fetch('index.html', { cache: 'no-cache' })).text();
      urls = urls.concat([...html.matchAll(/(?:src|href)="([^"#:?]+\.(?:js|css|png|webmanifest))"/g)].map(m => m[1]));
    } catch (x) { /* offline installiert: nur die feste Liste */ }
    await Promise.all([...new Set(urls)].map(u => caches.open(SpeicherTeil.von(u).cache)
      .then(c => fetch(new Request(u, { cache: 'no-cache' })).then(r => r.ok ? c.put(u, r) : null)).catch(() => {})));
  })());
  self.skipWaiting();
});
// Alte Gesamt-Caches (wunderstube-v1) entfernen; Buch-Caches bleiben.
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== KERN && !n.startsWith('buch-')).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== 'GET' || url.origin !== location.origin) return; // Google-Anmeldung und Drive nie zwischenspeichern
  if (url.pathname.startsWith('/api/')) return; // Serverfunktion (Google-Verbindung)
  if (/\/lesen\/[^/]+\.(pdf|epub)$/.test(url.pathname)) return; // Bücher zum Herunterladen landen bei den Downloads, nicht zusätzlich hier
  if (r.cache === 'reload' && /\/buecher\/[^/]+\/(bilder|hoerbuch|original)\//.test(url.pathname)) return; // js/speicher.js, auffrischen: speichert selbst
  if (r.headers.has('range')) { e.respondWith(teilabruf(r)); return; } // Audio: Spulen, auch offline aus dem Zwischenspeicher
  e.respondWith((async () => {
    const cache = await caches.open(SpeicherTeil.von(r.url).cache);
    try {
      // Programm und Buchdaten immer beim Server nachfragen (sonst hält der Browser-Cache alte Fassungen bis zu 10 Min.);
      // Bilder und Audio dürfen aus dem Browser-Cache kommen.
      const t = SpeicherTeil.von(r.url).teil, frisch = t === 'kern' || t === 'daten' || t === 'lesen';
      const netz = await Promise.race([fetch(frisch ? new Request(r, { cache: 'no-cache' }) : r), new Promise((_, nein) => setTimeout(() => nein(new Error('langsam')), 5000))]);
      if (netz && netz.ok && netz.status === 200) cache.put(r, netz.clone());
      return netz;
    } catch (err) {
      const alt = await caches.match(r, { ignoreSearch: true });
      if (alt) return alt;
      throw err;
    }
  })());
});

// Audio-Teilabruf (Range): liegt die Datei im Zwischenspeicher, den gewünschten Ausschnitt daraus liefern, sonst Netz.
async function teilabruf(r) {
  const alt = await caches.match(r.url, { ignoreSearch: true });
  if (!alt) return fetch(r);
  const blob = await alt.blob(), m = /bytes=(\d*)-(\d*)/.exec(r.headers.get('range') || '');
  const von = m && m[1] ? +m[1] : 0, bis = m && m[2] ? Math.min(+m[2], blob.size - 1) : blob.size - 1;
  return new Response(blob.slice(von, bis + 1), { status: 206, headers: {
    'Content-Type': alt.headers.get('content-type') || 'audio/mpeg', 'Content-Range': `bytes ${von}-${bis}/${blob.size}`,
    'Content-Length': String(bis - von + 1), 'Accept-Ranges': 'bytes' } });
}
