// Reisetruhe (Packen): erzeugt 200 Level. Die Truhe (Form) wird zufällig in Teile zerlegt – damit ist jedes Level lösbar.
// Ab Block 3 liegen die Teile verdreht bereit (Antippen dreht). Aufruf: node tools/wunderstube/truhe.mjs
import { zufall, mischen, speichern } from './gemeinsam.mjs';

// [Breite, Höhe, Sperrfelder, Teilgröße min, max, drehen, Ecken abschneiden, neu]
const BLOECKE = [
  [4, 3, 0, 2, 4, false, false, null],
  [4, 4, 0, 3, 4, false, false, 'Größere Truhe.'],
  [4, 4, 0, 3, 5, true, false, 'Drehen: Tippe ein Teil an, um es zu drehen.'],
  [5, 4, 2, 3, 5, true, false, 'Sperrfelder: Dort ist schon etwas verstaut.'],
  [5, 5, 0, 3, 5, true, false, null],
  [5, 5, 2, 3, 5, true, true, 'Gewölbte Truhen: Die Ecken fehlen.'],
  [6, 5, 2, 3, 5, true, false, null],
  [6, 6, 3, 3, 5, true, true, null],
  [7, 6, 3, 3, 6, true, false, null],
  [7, 7, 4, 3, 6, true, true, 'Die letzte Prüfung.'],
  [6, 6, 2, 4, 6, true, false, 'Zweite Runde: größere Teile.'],
  [7, 6, 3, 4, 6, true, false, null],
  [7, 6, 2, 4, 6, true, true, null],
  [7, 7, 3, 4, 6, true, false, null],
  [7, 7, 2, 4, 7, true, true, 'Sehr große Teile.'],
  [7, 7, 4, 4, 7, true, false, null],
  [7, 7, 3, 4, 7, true, true, null],
  [7, 7, 5, 4, 7, true, false, null],
  [7, 7, 4, 4, 7, true, true, null],
  [7, 7, 5, 4, 7, true, true, 'Die große Prüfung.']
];
const norm = cells => { const mx = Math.min(...cells.map(c => c[0])), my = Math.min(...cells.map(c => c[1])); return cells.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]); };
const rot = cells => norm(cells.map(([x, y]) => [-y, x]));
function erzeuge(B, H, nSperr, smin, smax, ecken, rnd) {
  const frei = new Set(); for (let y = 0; y < H; y++) for (let x = 0; x < B; x++) frei.add(y * B + x);
  const sperr = [];
  if (ecken) for (const p of [0, B - 1]) { frei.delete(p); sperr.push(p); } // obere Ecken abgerundet
  while (sperr.length < nSperr + (ecken ? 2 : 0)) { const p = Math.floor(rnd() * B * H); if (frei.has(p)) { frei.delete(p); sperr.push(p); } }
  const teilVon = new Map(); const teile = [];
  const nb = p => { const x = p % B, y = Math.floor(p / B), o = []; if (x > 0) o.push(p - 1); if (x < B - 1) o.push(p + 1); if (y > 0) o.push(p - B); if (y < H - 1) o.push(p + B); return o; };
  const reihen = mischen([...frei], rnd);
  for (const s of reihen) {
    if (teilVon.has(s)) continue;
    const ziel = smin + Math.floor(rnd() * (smax - smin + 1)), t = [s]; teilVon.set(s, teile.length);
    while (t.length < ziel) {
      const rand = t.flatMap(nb).filter(q => frei.has(q) && !teilVon.has(q)); if (!rand.length) break;
      const q = rand[Math.floor(rnd() * rand.length)]; teilVon.set(q, teile.length); t.push(q);
    }
    teile.push(t);
  }
  // zu kleine Teile an Nachbarn hängen
  for (let i = 0; i < teile.length; i++) {
    if (teile[i].length >= smin) continue;
    const nach = teile[i].flatMap(nb).filter(q => teilVon.has(q) && teilVon.get(q) !== i).map(q => teilVon.get(q));
    if (!nach.length) return null;
    const j = nach.sort((a, b) => teile[a].length - teile[b].length)[0];
    if (teile[j].length + teile[i].length > smax + 1) return null;
    for (const q of teile[i]) teilVon.set(q, j); teile[j].push(...teile[i]); teile[i] = [];
  }
  const echte = teile.filter(t => t.length);
  if (echte.some(t => t.length === 1)) return null;
  return { b: B, h: H, sperr, teile: echte.map(t => norm(t.map(p => [p % B, Math.floor(p / B)]))) };
}
const levels = [], zeilen = ['Level | Truhe | Sperr | Teile | drehen'];
for (let b = 0; b < BLOECKE.length; b++) {
  const [B, H, nS, smin, smax, drehen, ecken, neu] = BLOECKE[b];
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, meister = i === 9, rnd = zufall(nr * 2711 + 1);
    let e = null;
    for (let v = 0; v < 300 && !e; v++) {
      e = erzeuge(B + (meister ? 1 : 0), H, nS + (i > 4 && nS ? 1 : 0), smin, Math.max(smin, smax - (i > 6 ? 1 : 0)), ecken, rnd);
      // keine zwei gleichen Formen (auch gedreht), damit es knifflig bleibt
      if (e) { const ks = e.teile.map(t => { let c = t, alle = []; for (let r = 0; r < 4; r++) { alle.push(JSON.stringify(c)); c = rot(c); } return alle.sort()[0]; });
        if (new Set(ks).size < ks.length - (b < 2 ? 2 : 0)) e = null; }
    }
    if (!e) throw new Error('Kein Level ' + nr);
    // Darbietung: gemischt, ab Block 3 verdreht
    const teile = mischen(e.teile.map(t => { let c = t; if (drehen) { const k = 1 + Math.floor(rnd() * 3); for (let r = 0; r < k; r++) c = rot(c); } return c; }), rnd);
    levels.push({ nr, b: e.b, h: e.h, sperr: e.sperr, teile, drehen, ...(i === 0 && neu ? { neu } : {}) });
    zeilen.push([nr, `${e.b}×${e.h}`, e.sperr.length, teile.length, drehen ? 'ja' : ''].join(' | '));
  }
}
speichern('truhe', levels, zeilen.join('\n') + '\n');
