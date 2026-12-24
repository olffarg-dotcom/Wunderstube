/* Welcher Zwischenspeicher (Cache) gehört zu welcher Adresse? Gemeinsam für Seite (Speicherplatz) und Service Worker (sw.js).
   buecher/<id>/bilder|hoerbuch|original|lesen/…  → buch-<id>-<teil>
   buecher/<id>/…  (Übersicht, Kapitel)    → buch-<id>-daten
   bilder/kapNN/… (ältere Ablage, 20.000 Meilen) → buch-nautilus-bilder
   alles andere (Programm, Minispiele)     → KERN */
(function (g) {
  const KERN = 'wunderstube-kern-v2';
  const TEILE = ['daten', 'bilder', 'hoerbuch', 'original', 'lesen'];
  function speicherTeil(url) {
    const p = new URL(url, g.location.href).pathname;
    let m = p.match(/\/buecher\/([a-z0-9-]+)\/(bilder|hoerbuch|original|lesen)\//);
    if (m) return { buch: m[1], teil: m[2], cache: `buch-${m[1]}-${m[2]}` };
    m = p.match(/\/buecher\/([a-z0-9-]+)\/(?:buch\.js|kapitel\/)/);
    if (m) return { buch: m[1], teil: 'daten', cache: `buch-${m[1]}-daten` };
    if (/\/bilder\/kap\d+\//.test(p)) return { buch: 'nautilus', teil: 'bilder', cache: 'buch-nautilus-bilder' };
    return { buch: null, teil: 'kern', cache: KERN };
  }
  g.SpeicherTeil = { KERN, TEILE, von: speicherTeil, cacheName: (buch, teil) => `buch-${buch}-${teil}` };
})(self);
