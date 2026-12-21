// Zauberspiegel (Licht lenken): erzeugt 200 Level. Lichtwege werden als Zufallspfade mit Spiegeln gebaut (also lösbar),
// danach Täuschspiegel und Mauern ergänzt und Spiegel verdreht. Mindestzahl Antippen = falsch stehende Wegspiegel;
// geprüft per Brute Force (kein Level ist schon gelöst oder per Abkürzung schneller lösbar).
// Aufruf: node tools/wunderstube/spiegel.mjs
import { zufall, speichern } from './gemeinsam.mjs';
import { spiegelGeloest, spiegelStart, spiegelMin } from './pruef-hilfen.mjs';
const RICHT = [[0, -1], [1, 0], [0, 1], [-1, 0]];
// Spiegel 0 = '/', 1 = '\'
const spiegeln = (d, s) => s === 0 ? [-d[1], -d[0]] : [d[1], d[0]];
// [Breite, Höhe, Lichter, Spiegel je Weg von, bis, Täuschspiegel, Mauern, feste Spiegel, farbig, neu]
const BLOECKE = [
  [5, 6, 1, 1, 3, 0, 0, 0, false, null],
  [5, 7, 1, 3, 5, 1, 0, 0, false, 'Längere Lichtwege.'],
  [6, 7, 1, 3, 5, 2, 3, 0, false, 'Mauern halten das Licht auf.'],
  [6, 8, 1, 4, 6, 4, 2, 0, false, 'Täuschspiegel: Nicht jeder Spiegel gehört zum Weg.'],
  [6, 8, 2, 2, 4, 2, 2, 0, false, 'Zwei Laternen, zwei Kristalle.'],
  [6, 8, 2, 3, 4, 3, 3, 2, false, 'Feste Spiegel (mit Nagel) lassen sich nicht drehen.'],
  [6, 8, 2, 3, 5, 3, 2, 1, true, 'Farbiges Licht: Jeder Kristall leuchtet nur in seiner Farbe.'],
  [7, 9, 3, 2, 4, 3, 3, 1, true, 'Drei Laternen.'],
  [7, 9, 2, 4, 6, 5, 4, 2, true, null],
  [7, 9, 3, 3, 5, 5, 4, 2, true, 'Die letzte Prüfung.'],
  [7, 9, 2, 4, 6, 6, 4, 1, true, 'Zweite Runde: längere Wege, mehr Täuschspiegel.'],
  [7, 9, 3, 3, 5, 6, 4, 1, true, null],
  [7, 9, 2, 5, 7, 6, 5, 2, true, null],
  [7, 9, 3, 4, 5, 7, 4, 2, true, null],
  [7, 9, 3, 4, 6, 7, 5, 1, true, null],
  [7, 9, 2, 5, 7, 8, 5, 2, true, null],
  [7, 9, 3, 4, 6, 8, 5, 2, true, null],
  [7, 9, 3, 5, 6, 8, 5, 2, true, null],
  [7, 9, 3, 5, 6, 9, 5, 2, true, null],
  [7, 9, 3, 5, 7, 9, 5, 2, true, 'Die große Prüfung.']
];
function erzeuge(B, H, nL, smin, smax, nT, nM, nFest, farbig, rnd) {
  const id = (x, y) => y * B + x, belegt = new Map(); // Zelle → Art
  const spiegel = new Map(); // Zelle → Lösung (0/1)
  const weg = new Set(), lichter = [], ziele = [];
  for (let li = 0; li < nL; li++) {
    let ok = false;
    for (let v = 0; v < 200 && !ok; v++) {
      // Start am Rand, Blick nach innen
      const seite = Math.floor(rnd() * 4); let x, y, d;
      if (seite === 0) { x = Math.floor(rnd() * B); y = 0; d = [0, 1]; } else if (seite === 1) { x = B - 1; y = Math.floor(rnd() * H); d = [-1, 0]; }
      else if (seite === 2) { x = Math.floor(rnd() * B); y = H - 1; d = [0, -1]; } else { x = 0; y = Math.floor(rnd() * H); d = [1, 0]; }
      if (belegt.has(id(x, y)) || weg.has(id(x, y))) continue;
      const nSp = smin + Math.floor(rnd() * (smax - smin + 1));
      const pfad = [], neueSp = []; let cx = x, cy = y, gut = true;
      for (let s = 0; s <= nSp && gut; s++) {
        const len = 1 + Math.floor(rnd() * 3);
        for (let k = 0; k < len; k++) {
          cx += d[0]; cy += d[1];
          const p = id(cx, cy);
          if (cx < 0 || cy < 0 || cx >= B || cy >= H || belegt.has(p) || neueSp.some(q => q[0] === p) || p === id(x, y)) { gut = false; break; }
          pfad.push(p);
        }
        if (!gut) break;
        if (s < nSp) { // Spiegel an der aktuellen Zelle, abbiegen
          const p = id(cx, cy); if (weg.has(p) || pfad.slice(0, -1).includes(p)) { gut = false; break; }
          const sp = rnd() < 0.5 ? 0 : 1; neueSp.push([p, sp]); d = spiegeln(d, sp);
        }
      }
      if (!gut) continue;
      const zielZ = pfad[pfad.length - 1];
      if (weg.has(zielZ) || neueSp.some(q => q[0] === zielZ)) continue;
      // Spiegelzellen dürfen nicht auf alten Wegen liegen, das Ziel auch nicht
      if (neueSp.some(([p]) => weg.has(p))) continue;
      // übernehmen
      belegt.set(id(x, y), 'licht'); lichter.push([x, y, RICHT.findIndex(r => r[0] === Math.sign(pfad.length ? (pfad[0] % B) - x : 0) && r[1] === Math.sign(pfad.length ? Math.floor(pfad[0] / B) - y : 0)), farbig ? li : 0]);
      for (const [p, sp] of neueSp) { belegt.set(p, 'spiegel'); spiegel.set(p, sp); }
      for (const p of pfad) weg.add(p);
      belegt.set(zielZ, 'ziel'); ziele.push([zielZ % B, Math.floor(zielZ / B), farbig ? li : 0]);
      ok = true;
    }
    if (!ok) return null;
  }
  // Täuschspiegel und Mauern abseits der Wege
  const frei = []; for (let p = 0; p < B * H; p++) if (!belegt.has(p) && !weg.has(p)) frei.push(p);
  for (let i = frei.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [frei[i], frei[j]] = [frei[j], frei[i]]; }
  const taeusch = frei.splice(0, nT).map(p => [p % B, Math.floor(p / B), rnd() < 0.5 ? 0 : 1]);
  const mauern = frei.splice(0, nM).map(p => [p % B, Math.floor(p / B)]);
  // Wegspiegel verdrehen (mindestens die Hälfte), feste Spiegel bleiben richtig
  const wegSp = [...spiegel.entries()];
  const fest = new Set(wegSp.slice(0, nFest).map(e => e[0]));
  let min = 0;
  const sp = wegSp.map(([p, s], i) => { const fixiert = fest.has(p); let start = s; if (!fixiert && (rnd() < 0.7 || i === wegSp.length - 1)) { start = 1 - s; min++; } return [p % B, Math.floor(p / B), start, fixiert ? 1 : 0, s]; });
  if (min === 0) return null;
  return { b: B, h: H, lichter, ziele, spiegel: [...sp, ...taeusch.map(([x, y, s]) => [x, y, s, 0, -1])], mauern, min };
}
const levels = [], zeilen = ['Level | Feld | Lichter | Spiegel | Täusch | Mauern | min'];
for (let b = 0; b < BLOECKE.length; b++) {
  const [B, H, nL, smin, smax, nT, nM, nF, farbig, neu] = BLOECKE[b];
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, meister = i === 9, rnd = zufall(nr * 5023 + 6);
    let e = null;
    // Verworfen wird, was schon zu Beginn leuchtet oder über eine Abkürzung mit weniger Handgriffen lösbar ist.
    for (let v = 0; v < 2000 && !e; v++) {
      e = erzeuge(B, H, nL, smin + (i > 4 ? 1 : 0), smax + (meister ? 1 : 0), nT + Math.floor(i / 4), nM, nF, farbig, rnd);
      if (e && (spiegelGeloest(e, spiegelStart(e)) || spiegelMin(e, e.min) !== e.min)) e = null;
    }
    if (!e) throw new Error('Kein Level ' + nr);
    levels.push({ nr, ...e, ...(i === 0 && neu ? { neu } : {}) });
    zeilen.push([nr, `${B}×${H}`, nL, e.spiegel.length - (nT + Math.floor(i / 4)), nT + Math.floor(i / 4), nM, e.min].join(' | '));
  }
}
speichern('spiegel', levels, zeilen.join('\n') + '\n');
