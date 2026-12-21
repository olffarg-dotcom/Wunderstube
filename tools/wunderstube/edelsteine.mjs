// Edelsteinwand (Verbinden): erzeugt 200 Level. Ein Bot spielt jedes Level mehrfach (mit leichter Zufallsstreuung);
// das Zuglimit = Median der benötigten Züge × Faktor (sinkt im Block = Sägezahn, Meisterstück knapp).
// Aufruf: node tools/wunderstube/edelsteine.mjs
import { createRequire } from 'node:module';
import { zufall, speichern } from './gemeinsam.mjs';
const require = createRequire(import.meta.url);
const K = require('../../js/zeitvertreib/edelsteine-kern.js');

// [Farben, Ziele (Anzahl Farben), Zielmenge von, bis, Truhen, Kruste, dick, Goldfelder, neu]
const BLOECKE = [
  [4, 1, 10, 22, 0, 0, 0, 0, null],
  [4, 2, 10, 18, 0, 0, 0, 0, 'Zwei Ziele: Sammle beide Steinsorten.'],
  [4, 1, 12, 18, 2, 0, 0, 0, 'Schatztruhen: Bring sie nach unten, dann sind sie eingesammelt.'],
  [4, 2, 12, 18, 0, 5, 0, 0, 'Kruste: Verkrustete Steine brechen auf, wenn daneben eine Kette gelöst wird.'],
  [4, 1, 10, 16, 0, 0, 0, 10, 'Goldgrund: Löse die Steine über allen goldenen Feldern.'],
  [5, 2, 10, 16, 2, 0, 0, 0, 'Jetzt mit fünf Steinsorten.'],
  [5, 1, 12, 18, 0, 8, 4, 0, 'Dicke Kruste: braucht zwei Ketten daneben.'],
  [5, 1, 10, 16, 0, 6, 0, 12, 'Gold unter der Kruste.'],
  [6, 2, 10, 16, 3, 0, 0, 0, 'Sechs Steinsorten.'],
  [5, 2, 12, 18, 2, 6, 3, 10, 'Die letzte Prüfung: alles zusammen.'],
  [5, 2, 14, 20, 2, 6, 2, 8, 'Zweite Runde: Truhen, Kruste und Gold zusammen.'],
  [6, 1, 14, 20, 0, 8, 4, 0, 'Sechs Steinsorten und dicke Kruste.'],
  [6, 2, 12, 18, 2, 0, 0, 12, 'Sechs Steinsorten auf Goldgrund.'],
  [5, 2, 14, 20, 3, 8, 4, 0, null],
  [6, 2, 12, 18, 0, 6, 2, 10, null],
  [6, 2, 14, 20, 3, 4, 2, 0, null],
  [5, 2, 16, 22, 2, 8, 4, 12, null],
  [6, 2, 14, 20, 2, 6, 3, 10, null],
  [6, 2, 16, 22, 3, 8, 4, 8, null],
  [6, 2, 16, 22, 3, 8, 4, 12, 'Die große Prüfung: alles zusammen mit sechs Steinsorten.']
];

function spiele(spec, streu, seedBot) {
  const z = K.neu({ ...spec, zuege: 999 }), r = zufall(seedBot);
  for (let i = 0; i < 160; i++) {
    if (K.geschafft(z)) return z.gemacht;
    // „menschlich“: sieht nur Ketten bis zu einer zufälligen Länge 3–6
    const k = K.besteKette(z, streu ? 3 + Math.floor(r() * 4) : 9); if (!k) return null;
    K.loesen(z, k);
  }
  return null;
}

const levels = [], zeilen = ['Level | Farben | Ziele | Truhen | Kruste | Gold | Bot-Median | Limit'];
for (let b = 0; b < BLOECKE.length; b++) {
  const [farben, nz, mv, mb, funde, kruste, dick, goldN, neu] = BLOECKE[b];
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, meister = i === 9, t = meister ? 1 : i / 8;
    const rnd = zufall(nr * 9173 + 5);
    let gewaehlt = null, reserve = null;
    for (let versuch = 0; versuch < 30 && !gewaehlt; versuch++) {
      const seed = nr * 1000 + versuch;
      const erste = Math.floor(rnd() * farben);
      const menge = Math.round(mv + (mb - mv) * t) + (meister ? 2 : 0);
      const ziele = [{ farbe: erste, n: menge }];
      if (nz > 1) ziele.push({ farbe: (erste + 2) % farben, n: Math.round(menge * 0.8) });
      const gold = [];
      if (goldN) { const n = Math.round(goldN * (0.7 + 0.5 * t)); while (gold.length < n) { const c = [Math.floor(rnd() * 7), 4 + Math.floor(rnd() * 4)]; if (!gold.some(g => g[0] === c[0] && g[1] === c[1])) gold.push(c); } }
      const spec = { farben, ziele, funde: funde ? Math.min(3, funde + (t > 0.5 ? 1 : 0)) : 0, kruste: Math.round(kruste * (0.6 + 0.6 * t)), dick: Math.round(dick * (0.5 + 0.7 * t)), gold, seed };
      const laeufe = [1, 2, 3, 4, 5].map(k => spiele(spec, 1, seed + k));
      if (laeufe.some(x => x == null)) continue;
      laeufe.sort((a, c) => a - c);
      const median = laeufe[2];
      const f = b === 0 && !meister ? 2.0 - 0.09 * i : meister ? 1.08 : Math.max(1.12, 1.45 - 0.015 * b - 0.03 * i);
      const kand = { ...spec, zuege: Math.ceil(median * f), median };
      if (!reserve || median < reserve.median) reserve = kand;
      if (median <= 40) gewaehlt = kand; // Runde soll kurz bleiben
    }
    if (!gewaehlt) gewaehlt = reserve;
    if (!gewaehlt) throw new Error('Kein spielbares Level ' + nr);
    const { median, ...spec } = gewaehlt;
    levels.push({ nr, ...spec, ...(i === 0 && neu ? { neu } : {}) });
    zeilen.push([nr, farben, spec.ziele.map(o => o.n).join('+'), spec.funde, spec.kruste + (spec.dick ? `(${spec.dick} dick)` : ''), spec.gold.length, median, spec.zuege].join(' | '));
  }
  console.log('Block', b + 1, 'fertig');
}
speichern('edelsteine', levels, zeilen.join('\n') + '\n');
