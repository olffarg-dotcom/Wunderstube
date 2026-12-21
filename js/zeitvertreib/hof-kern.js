/* Wunderstube: Burghof – Spielregeln und Löser (für Spiel und Erzeuger tools/wunderstube/hof.mjs).
   Hof W×H Felder, Mauern fest. Karren = Rechtecke (w×h) einer Farbe. Tore am Rand: Seite n/o/s/w, Anfang a, Länge l, Farbe f.
   Ein Zug: einen Karren auf einem freien Weg beliebig weit schieben (nur verschieben, nicht drehen).
   Steht er danach mit ganzer Breite an einem Tor seiner Farbe, fährt er hinaus.
   Angekettete Karren (k) bewegen sich erst, wenn k andere hinaus sind; Fallgitter-Tore (k) öffnen sich ebenso erst nach k Karren.
   Löser: Hinausfahren lohnt sich immer sofort (macht nur Platz, öffnet Ketten und Gitter früher), daher werden mögliche
   Ausfahrten gierig ausgeführt; gesucht (Breitensuche) wird nur über die Umstell-Züge. */
(function (wurzel) {
  'use strict';
  const Kern = {};

  Kern.raus = (pos) => pos.reduce((n, p) => n + (p < 0 ? 1 : 0), 0);

  Kern.raster = (lv, pos, ohne = -1) => {
    const W = lv.b, g = new Int16Array(W * lv.h).fill(-1);
    for (const [x, y] of lv.mauern) g[y * W + x] = 999;
    lv.karren.forEach((k, i) => {
      if (i === ohne || pos[i] < 0) return;
      const x0 = pos[i] % W, y0 = (pos[i] / W) | 0;
      for (let dy = 0; dy < k.h; dy++) for (let dx = 0; dx < k.w; dx++) g[(y0 + dy) * W + x0 + dx] = i;
    });
    return g;
  };

  const passt = (lv, g, k, x, y) => {
    if (x < 0 || y < 0 || x + k.w > lv.b || y + k.h > lv.h) return false;
    for (let dy = 0; dy < k.h; dy++) for (let dx = 0; dx < k.w; dx++) if (g[(y + dy) * lv.b + x + dx] !== -1) return false;
    return true;
  };

  Kern.beweglich = (lv, pos, i) => pos[i] >= 0 && (lv.karren[i].k || 0) <= Kern.raus(pos);

  // alle Stellen (Index der linken oberen Zelle), die Karren i über freie Felder erreicht (inkl. der eigenen)
  Kern.erreichbar = (lv, pos, i, g) => {
    g = g || Kern.raster(lv, pos, i);
    const W = lv.b, k = lv.karren[i], start = pos[i], seen = new Set([start]), q = [start];
    for (let j = 0; j < q.length; j++) {
      const p = q[j], x = p % W, y = (p / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, np = ny * W + nx;
        if (!seen.has(np) && passt(lv, g, k, nx, ny)) { seen.add(np); q.push(np); }
      }
    }
    return q;
  };

  // Tor, durch das Karren i an Stelle p hinausfahren kann (sonst -1)
  Kern.torFuer = (lv, i, p, raus) => {
    const W = lv.b, k = lv.karren[i], x = p % W, y = (p / W) | 0;
    for (let t = 0; t < lv.tore.length; t++) {
      const T = lv.tore[t];
      if (T.f !== k.f || (T.k || 0) > raus) continue;
      if (T.s === 'o' && x + k.w === W && y >= T.a && y + k.h <= T.a + T.l) return t;
      if (T.s === 'w' && x === 0 && y >= T.a && y + k.h <= T.a + T.l) return t;
      if (T.s === 'n' && y === 0 && x >= T.a && x + k.w <= T.a + T.l) return t;
      if (T.s === 's' && y + k.h === lv.h && x >= T.a && x + k.w <= T.a + T.l) return t;
    }
    return -1;
  };

  // alle sofort möglichen Ausfahrten ausführen; gibt [neue pos, Anzahl] zurück
  Kern.ausfahren = (lv, pos) => {
    pos = pos.slice(); let n = 0, weiter = true;
    while (weiter) {
      weiter = false;
      for (let i = 0; i < pos.length; i++) {
        if (!Kern.beweglich(lv, pos, i)) continue;
        const r = Kern.raus(pos);
        if (Kern.erreichbar(lv, pos, i).some(p => Kern.torFuer(lv, i, p, r) >= 0)) { pos[i] = -1; n++; weiter = true; }
      }
    }
    return [pos, n];
  };

  Kern.start = lv => lv.karren.map(k => k.y * lv.b + k.x);

  // kleinste Zugzahl (Ausfahrten + Umstellungen) und eine Lösung als Liste [i, p] (p = -1: hinaus); null, wenn unlösbar/zu groß
  Kern.loesen = (lv, pos0, grenze = 300000) => {
    pos0 = pos0 || Kern.start(lv);
    const schluessel = pos => pos.join(',');
    const [s0] = Kern.ausfahren(lv, pos0);
    if (s0.every(p => p < 0)) return { min: lv.karren.filter((_, i) => pos0[i] >= 0).length, umstellen: 0, weg: [] };
    const vor = new Map([[schluessel(s0), null]]);
    let ebene = [s0], tiefe = 0;
    while (ebene.length) {
      tiefe++; const naechste = [];
      for (const pos of ebene) {
        for (let i = 0; i < pos.length; i++) {
          if (!Kern.beweglich(lv, pos, i)) continue;
          for (const p of Kern.erreichbar(lv, pos, i)) {
            if (p === pos[i]) continue;
            const neu = pos.slice(); neu[i] = p;
            const [nach] = Kern.ausfahren(lv, neu), key = schluessel(nach);
            if (vor.has(key)) continue;
            vor.set(key, [schluessel(pos), i, p]);
            if (nach.every(q => q < 0)) {
              const weg = []; let k = key;
              while (vor.get(k)) { const [v, j, q] = vor.get(k); weg.unshift([j, q]); k = v; }
              return { min: lv.karren.filter((_, j) => pos0[j] >= 0).length + tiefe, umstellen: tiefe, weg };
            }
            naechste.push(nach);
            if (vor.size > grenze) return null;
          }
        }
      }
      ebene = naechste;
    }
    return null;
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Kern;
  else wurzel.HofKern = Kern;
})(typeof window !== 'undefined' ? window : globalThis);
