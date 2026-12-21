// Schatzkammer (Märchen-Mahjong): erzeugt 200 Level in 20 Blöcken.
// Aufbau: spiegelgleiche Form aus mehreren Ebenen (halbe Versätze erlaubt). Die Symbole werden rückwärts entlang einer
// zufälligen gültigen Abräum-Reihenfolge vergeben (js/zeitvertreib/schatzkammer-kern.js) – jedes Level ist damit lösbar;
// die Reihenfolge wird hier zusätzlich Zug für Zug nach den Spielregeln nachgeprüft.
// Schwierigkeit: Ein Zufallsspieler spielt jedes Kandidaten-Level 60-mal; „Fallen“ = Anteil der Partien, die steckenbleiben.
// Gewählt wird der Kandidat, der der Zielkurve am nächsten liegt (steigt über alle 200 Level, Sägezahn im Block).
// Aufruf: node tools/wunderstube/schatzkammer.mjs
import { createRequire } from 'node:module';
import { zufall, speichern } from './gemeinsam.mjs';
const require = createRequire(import.meta.url);
const K = require('../../js/zeitvertreib/schatzkammer-kern.js');

// Normale Symbole (Schlüssel 3 und Sterntaler 8 sind Sondersteine)
const NORMAL = [0, 1, 2, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
// [Spalten, Reihen, Ebenen, Kacheln von, bis, Ablage, Schlüssel, Sterntaler, Nebel, Bau-Parkneigung, neu]
const BLOECKE = [
  [4, 5, 2, 16, 24, 2, 0, 0, 0, 0, null],
  [5, 5, 2, 24, 32, 2, 0, 0, 0, 0, 'Mehr Steine – plane, welche Paare du zuerst nimmst.'],
  [5, 6, 3, 30, 38, 2, 0, 0, 0, 0.05, 'Drei Ebenen.'],
  [5, 6, 3, 34, 42, 2, 0, 1, 0, 0.05, 'Sterntaler: Räumst du das goldene Paar ab, bevor die Zahl darauf 0 erreicht, gibt es eine Perle extra.'],
  [6, 6, 3, 38, 46, 1, 1, 0, 0, 0.08, 'Nur ein Ablageplatz – aber ein Schlüsselpaar öffnet einen zweiten.'],
  [6, 7, 3, 42, 50, 1, 1, 1, 0, 0.08, 'Schlüssel und Sterntaler zusammen.'],
  [6, 7, 4, 46, 54, 1, 1, 1, 0, 0.1, 'Vier Ebenen.'],
  [6, 7, 4, 50, 58, 1, 0, 1, 0, 0.1, 'Ohne Schlüssel: Ein Ablageplatz muss reichen.'],
  [7, 7, 4, 54, 62, 1, 1, 1, 0, 0.12, 'Breitere Kammern.'],
  [7, 8, 4, 58, 66, 1, 1, 1, 0, 0.12, 'Volle Kammer.'],
  [6, 7, 4, 56, 64, 1, 1, 1, 1, 0.12, 'Nebelsteine: Verdeckte Steine zeigen ihr Bild erst, wenn sie frei liegen.'],
  [7, 7, 4, 60, 68, 1, 1, 1, 1, 0.12, null],
  [7, 8, 4, 64, 72, 1, 0, 1, 1, 0.14, 'Nebel ohne Schlüssel.'],
  [7, 8, 5, 68, 76, 0, 1, 1, 0, 0.14, 'Leere Ablage: Erst das Schlüsselpaar öffnet einen Platz.'],
  [7, 8, 5, 72, 80, 1, 1, 1, 1, 0.15, 'Fünf Ebenen im Nebel.'],
  [7, 8, 5, 76, 84, 1, 0, 1, 1, 0.15, null],
  [7, 8, 5, 80, 88, 0, 1, 1, 1, 0.16, 'Leere Ablage im Nebel.'],
  [7, 8, 5, 84, 92, 1, 1, 1, 1, 0.16, 'Tiefe Kammer.'],
  [7, 8, 5, 88, 96, 0, 1, 1, 1, 0.18, null],
  [7, 8, 5, 92, 104, 0, 1, 1, 1, 0.18, 'Die letzte Prüfung.']
];

// Halbzellen, die eine Kachel belegt
const zellen = (x, y) => [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]];
// Spiegelgleiche Form: Ebene 0 Reihe für Reihe (Breite je Reihe nach Umriss), jede höhere Ebene schmaler,
// mittig auf der unteren (Reihen bündig oder um eine halbe Reihe versetzt); jede Kachel muss ganz aufliegen.
function form(c, r, ebenen, rnd) {
  const pos = [], belegt = [];
  const umriss = ['rechteck', 'oval', 'raute', 'sanduhr', 'zinnen', 'oval'][Math.floor(rnd() * 6)];
  const mitte = (r - 1) / 2;
  const breite = j => {
    const d = Math.abs(j - mitte) / Math.max(1, mitte); // 0 Mitte … 1 Rand
    if (umriss === 'rechteck') return c;
    if (umriss === 'oval') return d > 0.8 ? c - 2 : d > 0.5 ? c - 1 : c;
    if (umriss === 'raute') return Math.max(2, Math.round(c - d * (c - 2)));
    if (umriss === 'sanduhr') return Math.max(3, Math.round(3 + d * (c - 3)));
    return j % 2 ? c - 1 : c; // zinnen: abwechselnd versetzt
  };
  const setze = (x, y, l) => { pos.push([x, y, l]); belegt[l] = belegt[l] || new Set(); for (const [a, b] of zellen(x, y)) belegt[l].add(a + ',' + b); };
  const traegt = (x, y, l) => l === 0 || zellen(x, y).every(([a, b]) => belegt[l - 1].has(a + ',' + b));
  let reihen = []; // [y, Breite]
  for (let j = 0; j < r; j++) reihen.push([2 * j, breite(j)]);
  for (let l = 0; l < ebenen; l++) {
    if (l > 0) {
      const vy = rnd() < 0.45 ? 1 : 0, neu = [];
      for (let k = 0; k + vy < reihen.length; k++) {
        const s0 = vy ? Math.min(reihen[k][1], reihen[k + 1][1]) : reihen[k][1];
        const s = s0 - 1 - (rnd() < 0.35 ? 1 : 0);
        if (s >= 1) neu.push([reihen[k][0] + vy, s]);
      }
      // oben und unten eine Reihe weniger (spiegelgleich zur Mitte)
      if (neu.length > 2 && rnd() < 0.7) { neu.shift(); neu.pop(); }
      reihen = neu;
    }
    let gesetzt = 0;
    for (const [y, s] of reihen) for (let k = 0; k < s; k++) { const x = c - s + 2 * k; if (traegt(x, y, l)) { setze(x, y, l); gesetzt++; } }
    if (!gesetzt) break;
  }
  return pos;
}
// Anzahl anpassen: frei liegende Kacheln der untersten Ebene außen spiegelgleich wegnehmen, bis gerade und im Rahmen
function zuschneiden(pos, bis, c) {
  pos = pos.slice();
  const obenauf = i => !pos.some((q, j) => j !== i && q[2] > pos[i][2] && Math.abs(q[0] - pos[i][0]) < 2 && Math.abs(q[1] - pos[i][1]) < 2);
  const abstand = p => Math.abs(p[0] + 1 - c) + Math.abs(p[1] - 8) * 0.5;
  while (pos.length > bis || pos.length % 2) {
    const kand = pos.map((p, i) => i).filter(obenauf).sort((a, b) => pos[a][2] - pos[b][2] || abstand(pos[b]) - abstand(pos[a]));
    if (!kand.length) return null;
    const i = kand[0], [x, y, l] = pos[i], sp = pos.findIndex((q, j) => j !== i && q[0] === 2 * c - 2 - x && q[1] === y && q[2] === l);
    const weg = pos.length % 2 || sp < 0 || pos.length - 2 < bis - 2 ? [i] : [i, sp];
    pos = pos.filter((_, j) => !weg.includes(j));
  }
  return pos;
}

const ZUFALLSPARTIEN = 60;
function fallen(lv, geo, seed) {
  const r = zufall(seed); let fehl = 0;
  for (let k = 0; k < ZUFALLSPARTIEN; k++) if (!K.zufallsSpiel(lv, r, geo)) fehl++;
  return fehl / ZUFALLSPARTIEN;
}

const levels = [], zeilen = ['Level | Kacheln | Ebenen | Symbole | Ablage | Schlüssel | Taler-Frist | Nebel | Fallen (Ziel) | Kandidaten'];
const t0 = Date.now();
BLOECKE.forEach(([c, r, ebenen, nv, nb, ablage, schl, taler, nebel, parken, neu], b) => {
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, meister = i === 9, rnd = zufall(nr * 7741 + 13);
    const n = meister ? nb : Math.round(nv + (nb - nv) * i / 9);
    // Zielkurve: Anteil steckenbleibender Zufallspartien (steigt über 200 Level, Sägezahn im Block, Meisterstück schwer)
    const ziel = Math.min(0.97, 0.04 + 0.78 * b / 19 + (meister ? 0.14 : 0.08 * i / 8));
    let best = null, kandidaten = 0;
    for (let v = 0; v < 400 && kandidaten < 14; v++) {
      const roh = form(c - (rnd() < 0.3 ? 1 : 0), r - (rnd() < 0.3 ? 1 : 0), ebenen, rnd);
      if (roh.length < n || roh.length > n + 12) continue;
      const pos = zuschneiden(roh, n, Math.max(...roh.map(p => p[0])) / 2 + 1);
      if (!pos || pos.length < nv - 2) continue;
      const geo = K.geometrie(pos);
      const paare = pos.length / 2 - schl - taler;
      const anzahlSym = Math.min(NORMAL.length, Math.max(4, Math.round(paare / 2)));
      const sym = NORMAL.slice().sort(() => rnd() - 0.5).slice(0, anzahlSym);
      const r1 = K.verteilen(pos, { ablage, schluessel: schl, taler, symbole: sym, parken }, rnd, geo);
      if (!r1) continue;
      const lv = { kacheln: pos.map((p, j) => [p[0], p[1], p[2], r1.s[j]]), ablage };
      if (taler) lv.frist = r1.frist + Math.max(2, 7 - Math.floor(b / 3));
      if (!K.pruefen(lv, r1.loesung)) throw new Error('Bauweise fehlerhaft bei Level ' + nr);
      kandidaten++;
      const f = fallen(lv, geo, nr * 31 + v);
      const d = Math.abs(f - ziel);
      if (!best || d < best.d) best = { lv, f, d, sym: anzahlSym };
    }
    if (!best) throw new Error('Kein Level ' + nr);
    const L = { nr, ...best.lv, ...(nebel ? { nebel: 1 } : {}), ...(i === 0 && neu ? { neu } : {}) };
    levels.push(L);
    zeilen.push([nr, L.kacheln.length, Math.max(...L.kacheln.map(k => k[2])) + 1, best.sym, ablage, schl ? 'ja' : '', L.frist || '', nebel ? 'ja' : '', `${Math.round(best.f * 100)} % (${Math.round(ziel * 100)} %)`, kandidaten].join(' | '));
  }
  console.log('Block', b + 1, 'fertig', Math.round((Date.now() - t0) / 1000) + ' s');
});
speichern('schatzkammer', levels, zeilen.join('\n') + '\n');
