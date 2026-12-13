// Schatzkammer (Kachel-Räumen mit Leiste): erzeugt 100 Level. Aufbau in Schichten; die Symbole werden entlang einer
// zufälligen gültigen Abräum-Reihenfolge in Dreiergruppen vergeben (höchstens k Gruppen gleichzeitig offen) –
// so ist jedes Level mit einer Leiste von 7 Plätzen lösbar. Aufruf: node tools/wunderstube/schatzkammer.mjs
import { zufall, mischen, speichern } from './gemeinsam.mjs';
const BW = 14, BH = 16; // Raster in halben Kachelbreiten

// [Kacheln, Symbole, Schichten, gleichzeitig offene Gruppen, verdeckt, neu]
const BLOECKE = [
  [18, 4, 2, 1, false, null],
  [27, 5, 2, 2, false, 'Mehr Kacheln, mehr Schichten darunter.'],
  [33, 6, 3, 2, false, 'Drei Schichten.'],
  [39, 7, 3, 2, false, null],
  [45, 8, 3, 3, false, 'Jetzt liegen die Dreiergruppen weiter verstreut – plane die Leiste.'],
  [51, 9, 4, 3, false, 'Vier Schichten.'],
  [54, 10, 4, 3, true, 'Verdeckte Kacheln: Sie zeigen ihr Bild erst, wenn sie frei liegen.'],
  [60, 11, 4, 3, true, null],
  [66, 12, 5, 3, true, null],
  [72, 12, 5, 3, true, 'Die letzte Prüfung.']
];
const deckt = (a, b) => b.l > a.l && Math.abs(a.x - b.x) < 2 && Math.abs(a.y - b.y) < 2; // b liegt auf a
function aufbau(n, schichten, rnd) {
  const k = [];
  const frei = (x, y, l) => !k.some(o => o.l === l && Math.abs(o.x - x) < 2 && Math.abs(o.y - y) < 2);
  let versuche = 0;
  while (k.length < n && versuche++ < 20000) {
    const l = Math.floor(rnd() * schichten);
    const halb = l % 2 === 1; // ungerade Schichten versetzt
    const x = Math.floor(rnd() * (BW - 1) / 2) * 2 + (halb ? 1 : 0), y = Math.floor(rnd() * (BH - 1) / 2) * 2 + (halb ? 1 : 0);
    if (x > BW - 2 || y > BH - 2 || !frei(x, y, l)) continue;
    if (l > 0 && !k.some(o => o.l === l - 1 && Math.abs(o.x - x) < 2 && Math.abs(o.y - y) < 2)) continue; // muss auf etwas liegen
    k.push({ x, y, l });
  }
  return k.length === n ? k : null;
}
function vergeben(k, symbole, offenMax, rnd) {
  // gültige Abräum-Reihenfolge: immer eine freie Kachel nehmen
  const rest = new Set(k.map((_, i) => i)), reihe = [];
  while (rest.size) {
    const freie = [...rest].filter(i => ![...rest].some(j => deckt(k[i], k[j])));
    const i = freie[Math.floor(rnd() * freie.length)]; reihe.push(i); rest.delete(i);
  }
  // Dreiergruppen: offene Gruppen (höchstens offenMax), jede Kachel kommt in eine offene oder neue Gruppe
  const sym = Array(k.length); const offen = []; let naechstes = 0;
  const symPool = () => { const s = naechstes % symbole; naechstes++; return s; };
  for (const i of reihe) {
    let g;
    if (offen.length < offenMax && (offen.length === 0 || rnd() < 0.5)) { g = { s: symPool(), n: 0 }; offen.push(g); }
    else g = offen[Math.floor(rnd() * offen.length)];
    sym[i] = g.s; g.n++;
    if (g.n === 3) offen.splice(offen.indexOf(g), 1);
  }
  if (offen.length) return null;
  // Symbolnummern mischen, damit nicht immer dieselben zuerst kommen
  const perm = mischen([...Array(symbole).keys()], rnd);
  return sym.map(s => perm[s % symbole]);
}
const levels = [], zeilen = ['Level | Kacheln | Symbole | Schichten | offen | verdeckt'];
for (let b = 0; b < 10; b++) {
  const [n0, sy, sch, off, verdeckt, neu] = BLOECKE[b];
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, meister = i === 9, rnd = zufall(nr * 8237 + 4);
    const n = n0 + (meister ? 9 : Math.floor(i / 3) * 3);
    let k = null, s = null;
    for (let v = 0; v < 200 && !s; v++) { k = aufbau(n, sch, rnd); if (k) s = vergeben(k, sy, off, rnd); }
    if (!s) throw new Error('Kein Level ' + nr);
    levels.push({ nr, kacheln: k.map((o, j) => [o.x, o.y, o.l, s[j]]), leiste: 7, verdeckt, ...(i === 0 && neu ? { neu } : {}) });
    zeilen.push([nr, n, sy, sch, off, verdeckt ? 'ja' : ''].join(' | '));
  }
}
speichern('schatzkammer', levels, zeilen.join('\n') + '\n');
