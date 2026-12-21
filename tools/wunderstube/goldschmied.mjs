// Goldschmied (Merge): erzeugt 200 Level; ein Bot spielt jedes Level mit Funden ohne Ende und misst,
// nach wie vielen Funden das Ziel erreicht ist. Fundzahl = Median × Faktor (Sägezahn).
// Aufruf: node tools/wunderstube/goldschmied.mjs
import { createRequire } from 'node:module';
import { zufall, speichern } from './gemeinsam.mjs';
const require = createRequire(import.meta.url);
const G = require('../../js/zeitvertreib/goldschmied-kern.js');

// [Feldgröße, Zielstufe, Anzahl, Raben-Anteil, Felsen, Startstücke, Verteilung, neu]
const BLOECKE = [
  [6, 2, 1, 0, 0, 2, [0.75, 0.25], null],
  [6, 3, 1, 0, 0, 3, [0.6, 0.32, 0.08], 'Ziel Goldmünze: eine Stufe höher.'],
  [6, 3, 1, 0.07, 0, 3, [0.6, 0.32, 0.08], 'Raben: Sie lassen sich nicht verschmelzen. Eine Verschmelzung direkt daneben verscheucht sie.'],
  [6, 3, 2, 0, 4, 3, [0.5, 0.38, 0.12], 'Felsen: Auf diesen Feldern kann nichts liegen.'],
  [6, 4, 1, 0.03, 2, 4, [0.3, 0.4, 0.25, 0.05], 'Ziel Goldkelch – die höchste Kunst.'],
  [5, 3, 2, 0.04, 0, 3, [0.5, 0.38, 0.12], 'Kleine Werkbank: nur 5 × 5 Felder.'],
  [6, 4, 1, 0.08, 4, 4, [0.3, 0.4, 0.25, 0.05], 'Viele Raben und Felsen.'],
  [6, 3, 2, 0.08, 4, 3, [0.5, 0.38, 0.12], 'Raben und Felsen, zwei Goldmünzen.'],
  [5, 4, 1, 0.05, 2, 5, [0.3, 0.4, 0.25, 0.05], 'Goldkelch auf kleiner Werkbank.'],
  [6, 4, 1, 0.08, 5, 5, [0.3, 0.4, 0.25, 0.05], 'Die letzte Prüfung: Goldkelch mit Raben und Felsen.'],
  [6, 4, 1, 0.1, 6, 5, [0.3, 0.4, 0.25, 0.05], 'Zweite Runde: mehr Raben, mehr Felsen.'],
  [6, 4, 2, 0.05, 3, 5, [0.3, 0.4, 0.25, 0.05], 'Zwei Goldkelche.'],
  [5, 4, 1, 0.1, 3, 5, [0.3, 0.4, 0.25, 0.05], null],
  [6, 5, 1, 0.04, 2, 5, [0.25, 0.4, 0.28, 0.07], 'Ziel Krone: noch eine Stufe höher.'],
  [6, 4, 2, 0.1, 5, 5, [0.3, 0.4, 0.25, 0.05], null],
  [6, 5, 1, 0.04, 2, 5, [0.25, 0.4, 0.28, 0.07], null],
  [5, 4, 2, 0.06, 2, 5, [0.3, 0.4, 0.25, 0.05], 'Zwei Goldkelche auf kleiner Werkbank.'],
  [6, 5, 1, 0.05, 3, 5, [0.25, 0.4, 0.28, 0.07], null],
  [6, 4, 2, 0.12, 6, 6, [0.3, 0.4, 0.25, 0.05], null],
  [6, 5, 1, 0.06, 3, 5, [0.25, 0.4, 0.28, 0.07], 'Die große Prüfung: die Krone mit Raben und Felsen.']
];

function spiele(spec, seedBot) {
  const z = G.neu({ ...spec, funde: 999, seed: spec.seed + seedBot * 7777 });
  // Bot mit Streuung: manchmal zweitbeste Wahl (menschlicher)
  const r = zufall(seedBot);
  for (let i = 0; i < 400; i++) {
    if (G.geschafft(z)) return 999 - z.rest;
    if (G.voll(z)) return null;
    let p = G.botZug(z);
    if (r() < 0.25) { const frei = z.g.map((c, k) => c ? -1 : k).filter(k => k >= 0); p = frei[Math.floor(r() * frei.length)]; }
    G.setzen(z, p);
  }
  return null;
}

const levels = [], zeilen = ['Level | Feld | Ziel | Raben | Felsen | Bot-Median | Funde'];
for (let b = 0; b < BLOECKE.length; b++) {
  const [n, zt, anz0, raben, fels0, start0, vert, neu] = BLOECKE[b];
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, meister = i === 9, t = meister ? 1 : i / 8;
    const rnd = zufall(nr * 4421 + 3);
    let wahl = null;
    for (let v = 0; v < (b < 10 ? 40 : 160) && !wahl; v++) {
      const felsen = []; const nf = fels0 + (t > 0.5 && fels0 ? 1 : 0);
      while (felsen.length < nf) { const c = [Math.floor(rnd() * n), Math.floor(rnd() * n)]; if (!felsen.some(f => f[0] === c[0] && f[1] === c[1])) felsen.push(c); }
      const start = [];
      while (start.length < start0) { const c = [Math.floor(rnd() * n), Math.floor(rnd() * n), zt >= 4 ? (rnd() < 0.5 ? 1 : 2) : (rnd() < 0.7 ? 0 : 1)]; if (!felsen.some(f => f[0] === c[0] && f[1] === c[1]) && !start.some(s => s[0] === c[0] && s[1] === c[1])) start.push(c); }
      const anzahl = anz0 + (meister && anz0 > 1 && zt < 4 ? 1 : 0);
      const spec = { n, felsen, start, ziel: { t: zt, anzahl }, verteilung: vert, raben: raben * (0.7 + 0.6 * t), seed: nr * 1000 + v };
      // keine Startgruppe aus 3
      const z0 = G.neu({ ...spec, funde: 1 }); if (start.some(([x, y]) => G.gruppe(z0, y * n + x).length >= 3)) continue;
      const l = [1, 2, 3, 4, 5].map(k => spiele(spec, k));
      if (l.filter(x => x != null).length < 4) continue; // Bot muss meist schaffen
      const ok = l.filter(x => x != null).sort((a, c) => a - c), median = ok[Math.floor(ok.length / 2)];
      const f = b === 0 && !meister ? 1.9 - 0.08 * i : meister ? 1.1 : Math.max(1.15, 1.5 - 0.015 * b - 0.03 * i);
      wahl = { ...spec, funde: Math.ceil(median * f), median };
    }
    if (!wahl) throw new Error('Kein spielbares Level ' + nr);
    const { median, ...spec } = wahl;
    levels.push({ nr, ...spec, ...(i === 0 && neu ? { neu } : {}) });
    zeilen.push([nr, n, `${spec.ziel.anzahl}× ${G.STUFEN[zt]}`, spec.raben.toFixed(2), spec.felsen.length, median, spec.funde].join(' | '));
  }
  console.log('Block', b + 1);
}
speichern('goldschmied', levels, zeilen.join('\n') + '\n');
