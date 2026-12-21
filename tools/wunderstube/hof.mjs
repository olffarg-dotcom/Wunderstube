// Burghof (Karren durch Tore gleicher Farbe schieben): erzeugt 200 Level. Zufällige Höfe werden vollständig gelöst
// (js/zeitvertreib/hof-kern.js, Breitensuche über Umstell-Züge); gewählt wird je Level der Hof, dessen Schwierigkeit
// (nötige Umstellungen, Karrenzahl) am besten zur Zielkurve passt. Aufruf: node tools/wunderstube/hof.mjs
import { createRequire } from 'node:module';
import { zufall, mischen, speichern } from './gemeinsam.mjs';
const require = createRequire(import.meta.url);
const Kern = require('../../js/zeitvertreib/hof-kern.js');

// [Breite, Höhe, Karren von, bis, Farben, Mauern, Größen, Ketten, Gitter, Umstellen Ziel von, bis, neu]
// Größen: 1 = 1×1, 2 = 1×2/2×1, 3 = 2×2, 4 = 1×3/3×1
const BLOECKE = [
  [4, 5, 3, 4, 2, 0, [1, 2], 0, 0, 0, 1, null],
  [5, 5, 4, 5, 3, 0, [1, 2], 0, 0, 1, 1, 'Drei Farben.'],
  [5, 5, 5, 6, 3, 1, [1, 2], 0, 0, 1, 2, 'Brunnen: Er steht fest, Karren müssen außen herum.'],
  [5, 6, 5, 6, 3, 1, [1, 2, 3], 0, 0, 1, 2, 'Große Karren brauchen ein breites Tor.'],
  [5, 6, 6, 7, 4, 2, [1, 2, 3], 0, 0, 2, 3, 'Vier Farben.'],
  [6, 6, 6, 8, 4, 2, [1, 2, 3], 0, 0, 2, 3, null],
  [6, 6, 7, 8, 4, 2, [1, 2, 3], 1, 0, 2, 3, 'Angekettete Karren: Die Zahl sagt, wie viele Karren vorher hinaus müssen.'],
  [6, 7, 7, 9, 5, 2, [1, 2, 3], 1, 0, 2, 4, 'Fünf Farben.'],
  [6, 7, 8, 9, 5, 3, [1, 2, 3, 4], 2, 0, 3, 4, 'Lange Karren.'],
  [6, 7, 8, 10, 5, 3, [1, 2, 3, 4], 2, 0, 3, 5, 'Die letzte Prüfung.'],
  [6, 7, 8, 10, 5, 2, [1, 2, 3, 4], 1, 1, 3, 4, 'Zweite Runde. Fallgitter: Das Tor öffnet sich erst, wenn so viele Karren hinaus sind.'],
  [6, 7, 9, 10, 5, 3, [1, 2, 3, 4], 2, 1, 3, 5, null],
  [7, 7, 9, 11, 6, 3, [1, 2, 3, 4], 2, 1, 3, 5, 'Sechs Farben.'],
  [7, 7, 10, 11, 6, 3, [1, 2, 3, 4], 2, 1, 4, 5, null],
  [7, 7, 10, 12, 6, 4, [1, 2, 3, 4], 2, 2, 4, 6, null],
  [7, 8, 10, 12, 6, 4, [1, 2, 3, 4], 3, 1, 4, 6, null],
  [7, 8, 11, 12, 6, 4, [1, 2, 3, 4], 2, 2, 4, 6, null],
  [7, 8, 11, 13, 6, 5, [1, 2, 3, 4], 3, 2, 5, 7, null],
  [7, 8, 12, 13, 6, 5, [1, 2, 3, 4], 3, 2, 5, 7, null],
  [7, 8, 12, 14, 6, 5, [1, 2, 3, 4], 3, 2, 5, 8, 'Die große Prüfung.']
];

function form(gr, rnd) {
  if (gr === 1) return [1, 1];
  if (gr === 2) return rnd() < 0.5 ? [1, 2] : [2, 1];
  if (gr === 3) return [2, 2];
  return rnd() < 0.5 ? [1, 3] : [3, 1];
}

function entwurf(B, rnd) {
  const [W, H, nVon, nBis, nf, nm, groessen, nKette, nGitter] = B;
  const n = nVon + Math.floor(rnd() * (nBis - nVon + 1));
  // Tore: je Farbe eines, ab 5 Farben teils zwei; keine Überlappung auf einer Seite
  const seiten = { n: Array(W).fill(0), s: Array(W).fill(0), o: Array(H).fill(0), w: Array(H).fill(0) };
  const tore = [];
  const farben = mischen([0, 1, 2, 3, 4, 5], rnd).slice(0, nf);
  const torPlan = [...farben]; if (nf >= 4 && rnd() < 0.4) torPlan.push(farben[Math.floor(rnd() * nf)]);
  for (const f of torPlan) {
    for (let v = 0; v < 40; v++) {
      const s = 'nosw'[Math.floor(rnd() * 4)], lang = seiten[s].length;
      const l = 1 + Math.floor(rnd() * 3), a = Math.floor(rnd() * (lang - l + 1));
      if (seiten[s].slice(Math.max(0, a - 1), a + l + 1).some(x => x)) continue;
      for (let j = a; j < a + l; j++) seiten[s][j] = 1;
      tore.push({ s, a, l, f }); break;
    }
  }
  if (new Set(tore.map(t => t.f)).size < nf) return null;
  // Mauern (nicht direkt vor Toren)
  const g = Array(W * H).fill(-1), mauern = [];
  const vorTor = (x, y) => tore.some(t => (t.s === 'n' && y === 0 && x >= t.a && x < t.a + t.l) || (t.s === 's' && y === H - 1 && x >= t.a && x < t.a + t.l) ||
    (t.s === 'w' && x === 0 && y >= t.a && y < t.a + t.l) || (t.s === 'o' && x === W - 1 && y >= t.a && y < t.a + t.l));
  for (let v = 0; mauern.length < nm && v < 200; v++) {
    const x = Math.floor(rnd() * W), y = Math.floor(rnd() * H);
    if (g[y * W + x] !== -1 || vorTor(x, y)) continue;
    g[y * W + x] = 999; mauern.push([x, y]);
  }
  // Karren: Farbe so, dass ein Tor der Farbe breit genug ist
  const karren = [];
  const passtTor = (f, w, h) => tore.some(t => t.f === f && ((t.s === 'n' || t.s === 's') ? w <= t.l : h <= t.l));
  for (let v = 0; karren.length < n && v < 600; v++) {
    const gr = groessen[Math.floor(rnd() * groessen.length)], [w, h] = form(gr, rnd);
    const f = karren.length < nf ? farben[karren.length] : farben[Math.floor(rnd() * nf)];
    if (!passtTor(f, w, h)) continue;
    const x = Math.floor(rnd() * (W - w + 1)), y = Math.floor(rnd() * (H - h + 1));
    let frei = true;
    for (let dy = 0; dy < h && frei; dy++) for (let dx = 0; dx < w; dx++) if (g[(y + dy) * W + x + dx] !== -1) { frei = false; break; }
    if (!frei) continue;
    for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) g[(y + dy) * W + x + dx] = karren.length;
    karren.push({ x, y, w, h, f });
  }
  if (karren.length < nVon) return null;
  // Ketten und Gitter
  for (let j = 0; j < nKette; j++) { const i = Math.floor(rnd() * karren.length); karren[i].k = 1 + Math.floor(rnd() * Math.min(3, karren.length - 2)); }
  for (let j = 0; j < nGitter; j++) { const t = tore[Math.floor(rnd() * tore.length)]; t.k = 1 + Math.floor(rnd() * Math.min(3, karren.length - 2)); }
  return { b: W, h: H, mauern, tore, karren };
}

// Schnelltest: Kann jeder Karren allein (nur Mauern im Hof) ein Tor seiner Farbe erreichen? Sonst sicher unlösbar.
function jederKannRaus(lv) {
  return lv.karren.every((k, i) => {
    const solo = { ...lv, karren: [{ ...k, k: 0 }], tore: lv.tore.map(t => ({ ...t, k: 0 })) };
    const pos = [k.y * lv.b + k.x];
    return Kern.erreichbar(solo, pos, 0).some(p => Kern.torFuer(solo, 0, p, 99) >= 0);
  });
}
const GRENZE = +(process.env.GRENZE || 20000);
const levels = [], zeilen = ['Level | Hof | Karren | Farben | Mauern | Mindestzüge | Umstellen'];
let summe = 0;
const NUR = process.env.NUR ? process.env.NUR.split("-").map(Number) : [1, BLOECKE.length];
for (let b = NUR[0] - 1; b < NUR[1]; b++) {
  const B = BLOECKE[b], [, , , , , , , , , uVon, uBis, neu] = B;
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, meister = i === 9;
    const rnd = zufall(9100 + nr * 7919);
    // Ziel: Sägezahn im Block, Meisterstück am schwersten
    const ziel = meister ? uBis + (b >= 10 ? 1 : 0) : uVon + (uBis - uVon) * i / 8;
    let best = null, bd = 1e9;
    const t0 = Date.now();
    for (let v = 0; v < 400 && (bd > 0.3 || v < 30) && Date.now() - t0 < 20000; v++) {
      const lv = entwurf(B, rnd); if (!lv) continue;
      if (!jederKannRaus(lv)) continue;
      const r = Kern.loesen(lv, null, GRENZE); if (!r) continue;
      const direkt = Kern.ausfahren(lv, Kern.start(lv))[1];
      if (b > 0 && direkt >= lv.karren.length - 1) continue; // fast alles fährt gleich hinaus: zu leicht
      const d = Math.abs(r.umstellen - ziel) + (r.umstellen > ziel ? 0.2 : 0);
      if (d < bd) { bd = d; best = { lv, r }; }
    }
    if (!best) throw new Error('Kein Level ' + nr);
    const { lv, r } = best;
    summe += Date.now() - t0; if (process.env.LAUT) console.log(nr, r.min, r.umstellen, Date.now() - t0, "ms");
    levels.push({ nr, ...lv, min: r.min, ...(i === 0 && neu ? { neu } : {}) });
    zeilen.push([nr, lv.b + '×' + lv.h, lv.karren.length, new Set(lv.karren.map(k => k.f)).size, lv.mauern.length, r.min, r.umstellen].join(' | '));
  }
  console.log('Block', b + 1, 'fertig', Math.round(summe / 1000) + ' s');
}
speichern('hof', levels, zeilen.join('\n') + '\n');
