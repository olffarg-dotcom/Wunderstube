// Prüft die Kartenspiele aus js/zeitvertreib/daten/solitaer.js: jedes Spiel vollständig (52 verschiedene Karten) und per Löser gewinnbar.
// Aufruf: node tools/wunderstube/solitaer.mjs [von] [bis]   (alle 1000: einige Minuten; ungelöste Spiele werden ausgegeben)
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const js = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'js', 'zeitvertreib');
const w = {}; w.window = w; vm.createContext(w);
for (const f of ['daten/solitaer.js', 'solitaer-kern.js']) vm.runInContext(fs.readFileSync(path.join(js, f), 'utf8'), w);
const K = w.SOLITAER, T = w.SOLITAER_SPIELE, von = +process.argv[2] || 1, bis = +process.argv[3] || T.length / 52;
// Alle Karten aus Stapel und Ablage sind beim Einzelziehen erreichbar: der Löser betrachtet sie als Reihe mit Zeiger.
const kopie = S => ({ nr: S.nr, t: S.t.map(p => p.slice()), zu: S.zu.slice(), f: S.f.map(p => p.slice()), stapel: S.stapel.slice(), ablage: S.ablage.slice(), zuege: S.zuege.slice() });
const schluessel = S => S.f.map(f => f.length).join() + '|' + S.t.map((p, i) => S.zu[i] + ':' + p.join('.')).sort().join('/') + '|' + S.stapel.slice().reverse().join('.') + '-' + S.ablage.length; // Reihenfolge egal
const wert = S => S.f.reduce((a, f) => a + f.length, 0) * 5 - S.zu.reduce((a, n) => a + n, 0) * 10 + (S.t.filter(p => !p.length).length) * 2;
function folgen(S) {
  const aus = [], neu = (...z) => { const N = kopie(S); for (const x of z) if (!K.ziehen(N, x)) return; aus.push(N); };
  for (let i = 0; i < 7; i++) {
    const p = S.t[i]; if (!p.length) continue; neu(i + 'f1');
    for (let n = 1; n <= p.length - S.zu[i]; n++) for (let j = 0; j < 7; j++) if (j !== i && !(n === p.length && !S.t[j].length)) neu('' + i + j + n.toString(14));
  }
  // Karten aus dem Stapel: so oft aufdecken, bis die gewünschte Karte oben liegt
  const alle = S.stapel.length + S.ablage.length, N = kopie(S), z = [];
  for (let k = 0; k <= alle; k++) { const o = N.ablage[N.ablage.length - 1]; if (o !== undefined) for (const d of ['f', 0, 1, 2, 3, 4, 5, 6]) if (K.erlaubt(N, 'w' + d + '1')) neu(...z, 'w' + d + '1'); if (!K.ziehen(N, 'zzz')) break; z.push('zzz'); }
  for (let f = 0; f < 4; f++) if (S.f[f].length > 1) for (let j = 0; j < 7; j++) neu('abcd'[f] + j + '1');
  return aus;
}
export function loesen(nr, grenze = 20000, zuf = 0) {
  const start = K.geben(T, nr), gesehen = new Set([schluessel(start)]), haufen = new Map(); let n = 0, max = 0;
  const rein = S => { const v = Math.max(0, Math.round((wert(S) + 250) + (zuf ? Math.random() * zuf : 0))); if (!haufen.has(v)) haufen.set(v, []); haufen.get(v).push(S); max = Math.max(max, v); };
  rein(start);
  while (n < grenze) {
    while (max >= 0 && !(haufen.get(max) || []).length) max--; if (max < 0) return null;
    const S = haufen.get(max).pop(); n++;
    if (K.allesOffen(S)) { while (!K.fertig(S)) K.ziehen(S, K.restZug(S)); return S.zuege.join(''); }
    for (const N of folgen(S)) { const k = schluessel(N); if (!gesehen.has(k)) { gesehen.add(k); rein(N); } }
  }
  return null;
}
if (process.argv[1] && process.argv[1].endsWith('solitaer.mjs')) {
  const offen = []; let gut = 0;
  for (let nr = von; nr <= bis; nr++) {
    if (new Set(T.slice((nr - 1) * 52, nr * 52)).size !== 52) { offen.push(nr + ' unvollständig'); continue; }
    let z = null; for (const [g, r] of [[4000, 0], [4000, 15], [4000, 40], [20000, 25], [60000, 0]]) if ((z = loesen(nr, g, r))) break;
    if (z) { const S = K.nachspielen(T, nr, z); if (!S || !K.fertig(S)) throw new Error('Löser und Regeln uneins: ' + nr); gut++; } else offen.push(nr);
  }
  console.log(`${gut} von ${bis - von + 1} Spielen gelöst.` + (offen.length ? ' Offen: ' + offen.join(', ') : ''));
}
