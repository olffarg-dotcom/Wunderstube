// Drachenhort (Suchen ohne Raten) – 200 Level. Unter Nebelfeldern schlafen Drachen; Zahlen zeigen, wie viele nebenan liegen.
// Jedes Level ist vom markierten Startfeld aus ohne Raten lösbar (Löser mit Einzel- und Teilmengenregel).
// Aufruf: node tools/wunderstube/drachen.mjs
import { zufall, speichern } from './gemeinsam.mjs';

// Blöcke: [Breite, Höhe, Drachen erstes Level, Drachen letztes Level, Text]
const BLOECKE = [
  [6, 7, 4, 6, 'Erste Drachen'],
  [7, 8, 7, 9, 'Mehr Nebel'],
  [7, 9, 9, 11, 'Dichter Nebel'],
  [8, 9, 11, 13, 'Weites Tal'],
  [8, 10, 13, 15, 'Drachenberge'],
  [8, 11, 15, 17, 'Höhlen'],
  [9, 11, 17, 19, 'Großer Hort'],
  [9, 12, 19, 21, 'Dunkle Schluchten'],
  [9, 12, 21, 23, 'Drachennest'],
  [9, 13, 23, 26, 'Die letzte Prüfung'],
  [9, 13, 25, 27, 'Zweite Runde'],
  [9, 13, 26, 28, 'Drachenfeuer'],
  [9, 13, 27, 29, 'Rauchige Täler'],
  [9, 13, 27, 30, 'Viele Horte'],
  [9, 13, 28, 30, 'Drachenzug'],
  [9, 13, 28, 31, 'Alte Drachen'],
  [9, 13, 29, 31, 'Schuppenberge'],
  [9, 13, 29, 32, 'Glutnester'],
  [9, 13, 30, 32, 'Drachenkönig'],
  [9, 13, 30, 33, 'Die große Prüfung']
];

function nachbarn(W, H, p) { const x = p % W, y = Math.floor(p / W), o = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < W && b < H) o.push(b * W + a); } return o; }

// Löser: gibt Anzahl der Schlussschritte zurück oder -1 (Raten nötig)
function loesbar(W, H, drache, start) {
  const N = W * H, NB = Array.from({ length: N }, (_, p) => nachbarn(W, H, p));
  const zahl = p => NB[p].filter(q => drache[q]).length;
  const offen = new Array(N).fill(false), mark = new Array(N).fill(false);
  const oeffnen = p => { const q = [p]; while (q.length) { const a = q.pop(); if (offen[a]) continue; offen[a] = true; if (zahl(a) === 0) for (const b of NB[a]) if (!offen[b] && !drache[b]) q.push(b); } };
  oeffnen(start);
  let schritte = 0, gesamt = drache.filter(Boolean).length;
  for (;;) {
    let fort = false;
    const bed = [];
    for (let p = 0; p < N; p++) if (offen[p]) {
      const u = NB[p].filter(q => !offen[q] && !mark[q]); if (!u.length) continue;
      const k = zahl(p) - NB[p].filter(q => mark[q]).length;
      if (k === 0) { u.forEach(q => { if (!offen[q]) { oeffnen(q); fort = true; } }); }
      else if (k === u.length) { u.forEach(q => { mark[q] = true; }); fort = true; }
      else bed.push([u, k]);
    }
    if (fort) { schritte++; continue; }
    // Teilmengenregel
    for (let i = 0; i < bed.length && !fort; i++) for (let j = 0; j < bed.length && !fort; j++) {
      if (i === j) continue; const [A, a] = bed[i], [B, b] = bed[j];
      if (A.length >= B.length || !A.every(q => B.includes(q))) continue;
      const rest = B.filter(q => !A.includes(q));
      if (b - a === 0) { rest.forEach(q => oeffnen(q)); fort = true; }
      else if (b - a === rest.length) { rest.forEach(q => { mark[q] = true; }); fort = true; }
    }
    if (fort) { schritte += 2; continue; }
    // Gesamtzahl: alle übrigen Drachen gefunden?
    const unbekannt = [...Array(N).keys()].filter(q => !offen[q] && !mark[q]);
    const restD = gesamt - mark.filter(Boolean).length;
    if (unbekannt.length && restD === 0) { unbekannt.forEach(q => oeffnen(q)); schritte++; continue; }
    if (unbekannt.length && restD === unbekannt.length) { unbekannt.forEach(q => { mark[q] = true; }); schritte++; continue; }
    break;
  }
  for (let p = 0; p < N; p++) if (!drache[p] && !offen[p]) return -1;
  return schritte;
}

const levels = [], zeilen = ['Nr | Feld | Drachen | Schritte | Versuche'];
BLOECKE.forEach(([W, H, von, bis, text], b) => {
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, rnd = zufall(nr * 4421 + 3), N = W * H;
    const d = i === 9 ? bis : Math.round(von + (bis - von) * i / 8);
    let best = null, versuche = 0;
    // mehrere lösbare Kandidaten, gewählt wird der mit den meisten Schlussschritten (Sägezahn: Meisterstück am schwersten)
    const brauche = i === 9 ? 12 : 4;
    for (let k = 0; k < 4000 && (!best || best.n < brauche); k++) {
      versuche++;
      const start = Math.floor(H / 2) * W + Math.floor(W / 2) + (Math.floor(rnd() * 3) - 1);
      const sperr = new Set([start, ...nachbarn(W, H, start)]);
      const drache = new Array(N).fill(false); let gesetzt = 0;
      while (gesetzt < d) { const p = Math.floor(rnd() * N); if (!drache[p] && !sperr.has(p)) { drache[p] = true; gesetzt++; } }
      const s = loesbar(W, H, drache, start); if (s < 0) continue;
      if (!best || s > best.s) best = { s, start, drache: drache.slice(), n: (best ? best.n : 0) + 1 }; else best.n++;
    }
    if (!best) throw new Error('Kein lösbares Level ' + nr);
    levels.push({ nr, w: W, h: H, start: best.start, d: best.drache.map((x, p) => (x ? p : -1)).filter(p => p >= 0), ...(i === 0 ? { neu: text } : {}) });
    zeilen.push([nr, `${W}×${H}`, d, best.s, versuche].join(' | '));
  }
  console.log('Block', b + 1, 'fertig');
});
speichern('drachen', levels, zeilen.join('\n') + '\n');
