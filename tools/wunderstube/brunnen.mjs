// Brunnenleitung (Rohre drehen): erzeugt 200 Level. Netz = zufälliger Spannbaum (bzw. Wald bei 2 Quellen) über alle
// freien Felder; jedes Teil wird zufällig verdreht. Mindestdrehungen = Summe der nötigen Rechtsdrehungen je Teil.
// Aufruf: node tools/wunderstube/brunnen.mjs
import { zufall, mischen, speichern } from './gemeinsam.mjs';
const DIR = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]]; // dx, dy, Bit hier, Bit beim Nachbarn
const dreh = (m, k) => { for (let i = 0; i < k; i++) m = ((m << 1) | (m >> 3)) & 15; return m; };
function minDreh(start, ziel) { for (let k = 0; k < 4; k++) if (dreh(start, k) === ziel) return k; return -1; }

// [Breite, Höhe, Felsen, Quellen, Anteil Abzweig (Prim statt Tiefensuche), neu]
const BLOECKE = [
  [4, 4, 0, 1, 0.3, null],
  [5, 5, 0, 1, 0.4, 'Größere Leitungen.'],
  [5, 6, 0, 1, 0.6, 'Mehr Abzweigungen.'],
  [5, 6, 3, 1, 0.5, 'Felsen: Hier liegt keine Leitung.'],
  [6, 6, 0, 1, 0.6, null],
  [6, 6, 2, 2, 0.5, 'Zwei Quellen: Jede versorgt ihr eigenes Netz – die Netze dürfen sich nicht berühren.'],
  [6, 7, 4, 1, 0.6, null],
  [6, 8, 3, 2, 0.6, null],
  [7, 8, 4, 1, 0.65, null],
  [7, 9, 5, 2, 0.65, 'Die letzte Prüfung.'],
  [6, 7, 3, 2, 0.7, 'Zweite Runde: zwei Quellen und viele Abzweige.'],
  [6, 8, 4, 2, 0.75, null],
  [7, 8, 3, 3, 0.65, 'Drei Quellen: drei getrennte Netze.'],
  [7, 8, 5, 2, 0.75, null],
  [7, 9, 4, 3, 0.7, null],
  [7, 9, 6, 2, 0.8, 'Viele Felsen.'],
  [7, 9, 5, 3, 0.8, null],
  [7, 9, 6, 3, 0.85, null],
  [7, 9, 7, 3, 0.85, null],
  [7, 9, 7, 3, 0.9, 'Die große Prüfung.']
];
function erzeuge(B, H, nFels, nQ, prim, rnd) {
  const id = (x, y) => y * B + x, fels = new Set();
  while (fels.size < nFels) { const x = Math.floor(rnd() * B), y = Math.floor(rnd() * H); fels.add(id(x, y)); }
  const maske = Array(B * H).fill(0), besucht = new Set(), wer = Array(B * H).fill(-1);
  const quellen = [];
  while (quellen.length < nQ) { const p = Math.floor(rnd() * B * H); if (!fels.has(p) && !quellen.includes(p)) quellen.push(p); }
  // Gleichzeitiges Wachsen aller Quellen (Mischung aus Prim und Tiefensuche)
  const front = quellen.map((q, i) => { besucht.add(q); wer[q] = i; return [q]; });
  let aktiv = true;
  while (aktiv) {
    aktiv = false;
    for (let i = 0; i < nQ; i++) {
      const f = front[i]; if (!f.length) continue; aktiv = true;
      const k = rnd() < prim ? Math.floor(rnd() * f.length) : f.length - 1;
      const p = f[k], x = p % B, y = Math.floor(p / B);
      const opt = DIR.map((d, j) => [x + d[0], y + d[1], j]).filter(([a, b]) => a >= 0 && b >= 0 && a < B && b < H && !besucht.has(id(a, b)) && !fels.has(id(a, b)));
      if (!opt.length) { f.splice(k, 1); continue; }
      const [a, b, j] = opt[Math.floor(rnd() * opt.length)], q = id(a, b);
      maske[p] |= DIR[j][2]; maske[q] |= DIR[j][3]; besucht.add(q); wer[q] = i; f.push(q);
    }
  }
  if (besucht.size + fels.size !== B * H) return null; // abgeschnittene Felder
  if (maske.some((m, p) => !fels.has(p) && m === 0)) return null;
  // Verdrehen
  let min = 0; const start = maske.map((m, p) => {
    if (fels.has(p)) return 0;
    const k = Math.floor(rnd() * 4), s = dreh(m, k);
    const md = minDreh(s, m); min += md; return s;
  });
  if (min < B * H * 0.6) return null; // genug zu tun
  return { b: B, h: H, start, loesung: maske, felsen: [...fels], quellen, min };
}
const levels = [], zeilen = ['Level | Feld | Felsen | Quellen | Mindestdrehungen'];
for (let bl = 0; bl < BLOECKE.length; bl++) {
  const [B, H, nF, nQ, prim, neu] = BLOECKE[bl];
  for (let i = 0; i < 10; i++) {
    const nr = bl * 10 + i + 1, meister = i === 9, rnd = zufall(nr * 6151 + 9);
    let e = null;
    for (let v = 0; v < 500 && !e; v++) e = erzeuge(B + (meister ? 1 : 0), H + (meister ? 1 : 0), nF + (i > 5 ? 1 : 0), nQ, Math.min(0.9, prim + i * 0.02), rnd);
    if (!e) throw new Error('Kein Level ' + nr);
    levels.push({ nr, ...e, ...(i === 0 && neu ? { neu } : {}) });
    zeilen.push([nr, `${e.b}×${e.h}`, e.felsen.length, e.quellen.length, e.min].join(' | '));
  }
}
speichern('brunnen', levels, zeilen.join('\n') + '\n');
