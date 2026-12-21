// Runenrätsel (Sudoku mit Symbolen) – 200 Level. Jedes Rätsel ist mit menschlichen Schlussregeln lösbar
// (damit auch eindeutig): Stufe 1 nur „einziger Platz“/„einzige Rune“, Stufe 2 zusätzlich Block-Linie-Ausschluss,
// Stufe 3 zusätzlich Zwillinge (nackte Paare). Aufruf: node tools/wunderstube/runen.mjs
import { zufall, mischen, speichern } from './gemeinsam.mjs';

const FORM = { 4: [2, 2], 6: [2, 3], 9: [3, 3] }; // Kastenhöhe × Kastenbreite
// Blöcke: [Größe, Vorgaben erstes Level, Vorgaben letztes Level, Regelstufe, Text]
const BLOECKE = [
  [4, 8, 5, 1, 'Vier Runen'],
  [6, 20, 15, 1, 'Sechs Runen'],
  [6, 15, 12, 2, 'Sechs Runen, weniger Hilfen'],
  [9, 40, 36, 1, 'Neun Runen'],
  [9, 35, 32, 1, 'Neun Runen, weniger Hilfen'],
  [9, 32, 29, 2, 'Kästen und Linien'],
  [9, 30, 27, 2, 'Dünne Spuren'],
  [9, 28, 26, 3, 'Zwillinge'],
  [9, 26, 25, 3, 'Alte Runen'],
  [9, 25, 23, 3, 'Die letzte Prüfung'],
  [9, 25, 23, 3, 'Zweite Runde'],
  [9, 24, 23, 3, 'Verwitterte Runen'],
  [9, 24, 22, 3, 'Stille Kammern'],
  [9, 23, 22, 3, 'Tiefe Gänge'],
  [9, 23, 22, 3, 'Verborgene Zwillinge'],
  [9, 23, 21, 3, 'Uralte Tafeln'],
  [9, 22, 21, 3, 'Letzte Zeichen'],
  [9, 22, 21, 3, 'Runenmeister'],
  [9, 22, 21, 3, 'Das Runentor'],
  [9, 21, 20, 3, 'Die große Prüfung']
];

function einheiten(n) {
  const [kh, kb] = FORM[n], u = [];
  for (let r = 0; r < n; r++) u.push([...Array(n).keys()].map(c => r * n + c));
  for (let c = 0; c < n; c++) u.push([...Array(n).keys()].map(r => r * n + c));
  for (let br = 0; br < n; br += kh) for (let bc = 0; bc < n; bc += kb) { const k = []; for (let r = 0; r < kh; r++) for (let c = 0; c < kb; c++) k.push((br + r) * n + bc + c); u.push(k); }
  return u;
}
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };

function voll(n, rnd) {
  const U = einheiten(n), g = Array(n * n).fill(-1), nb = Array.from({ length: n * n }, () => new Set());
  for (const e of U) for (const a of e) for (const b of e) if (a !== b) nb[a].add(b);
  const bt = p => {
    if (p === n * n) return true;
    for (const v of mischen([...Array(n).keys()], rnd)) {
      if ([...nb[p]].some(q => g[q] === v)) continue;
      g[p] = v; if (bt(p + 1)) return true; g[p] = -1;
    }
    return false;
  };
  bt(0); return g;
}

// Logischer Löser: liefert gelöstes Gitter oder null; stufe begrenzt die erlaubten Regeln
function logisch(n, start, stufe) {
  const U = einheiten(n), ALL = (1 << n) - 1, N = n * n;
  const zU = Array.from({ length: N }, () => []); U.forEach((e, i) => e.forEach(p => zU[p].push(i)));
  const g = start.slice(), kand = g.map(v => (v >= 0 ? 1 << v : ALL));
  const setze = (p, v) => { g[p] = v; kand[p] = 1 << v; for (const ui of zU[p]) for (const q of U[ui]) if (q !== p) kand[q] &= ~(1 << v); };
  for (let p = 0; p < N; p++) if (g[p] >= 0) setze(p, g[p]);
  for (;;) {
    if (kand.some(k => k === 0)) return null;
    let fort = false;
    for (let p = 0; p < N; p++) if (g[p] < 0 && pc(kand[p]) === 1) { setze(p, Math.log2(kand[p])); fort = true; }
    if (fort) continue;
    for (const e of U) for (let v = 0; v < n; v++) {
      const orte = e.filter(p => kand[p] & (1 << v));
      if (orte.length === 1 && g[orte[0]] < 0) { setze(orte[0], v); fort = true; }
    }
    if (fort) continue;
    if (g.every(v => v >= 0)) return g;
    if (stufe >= 2) { // Kasten ∩ Linie
      const kaesten = U.slice(2 * n), linien = U.slice(0, 2 * n);
      for (const k of kaesten) for (const l of linien) for (let v = 0; v < n; v++) {
        const b = 1 << v, inK = k.filter(p => g[p] < 0 && kand[p] & b);
        if (!inK.length) continue;
        const ls = new Set(l);
        if (inK.every(p => ls.has(p))) for (const q of l) if (!k.includes(q) && g[q] < 0 && kand[q] & b) { kand[q] &= ~b; fort = true; }
        const inL = l.filter(p => g[p] < 0 && kand[p] & b), ks = new Set(k);
        if (inL.length && inL.every(p => ks.has(p))) for (const q of k) if (!ls.has(q) && g[q] < 0 && kand[q] & b) { kand[q] &= ~b; fort = true; }
      }
    }
    if (!fort && stufe >= 3) { // nackte Paare
      for (const e of U) {
        const paare = e.filter(p => g[p] < 0 && pc(kand[p]) === 2);
        for (let i = 0; i < paare.length; i++) for (let j = i + 1; j < paare.length; j++) {
          const m = kand[paare[i]]; if (m !== kand[paare[j]]) continue;
          for (const q of e) if (q !== paare[i] && q !== paare[j] && g[q] < 0 && kand[q] & m) { kand[q] &= ~m; fort = true; }
        }
      }
    }
    if (!fort) return null;
  }
}

function raetsel(n, ziel, stufe, rnd) {
  for (let versuch = 0; versuch < 60; versuch++) {
    const loes = voll(n, rnd), g = loes.slice();
    let vorgaben = n * n;
    for (const p of mischen([...Array(n * n).keys()], rnd)) {
      if (vorgaben <= ziel) break;
      const v = g[p]; g[p] = -1;
      if (logisch(n, g, stufe)) vorgaben--; else g[p] = v;
    }
    if (vorgaben > ziel) continue;
    // Stufe soll auch gebraucht werden (sonst wäre der Block zu leicht)
    if (stufe >= 2 && logisch(n, g, stufe - 1) && versuch < 40) continue;
    return { g: g.map(v => (v < 0 ? '.' : String(v))).join(''), l: loes.join('') };
  }
  return null;
}

const levels = [], zeilen = ['Nr | Größe | Vorgaben | Regelstufe'];
BLOECKE.forEach(([n, von, bis, stufe, text], b) => {
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, rnd = zufall(nr * 9173 + 5);
    let ziel = Math.round(von + (bis - von) * i / 9); if (i === 9) ziel = bis;
    let r = null; for (let z = ziel; !r && z <= ziel + 6; z++) r = raetsel(n, z, stufe, rnd);
    if (!r) throw new Error('Kein Rätsel für Level ' + nr);
    const vg = [...r.g].filter(c => c !== '.').length;
    levels.push({ nr, n, g: r.g, l: r.l, stufe, ...(i === 0 ? { neu: text } : {}) });
    zeilen.push([nr, n, vg, stufe].join(' | '));
  }
  console.log('Block', b + 1, 'fertig');
});
speichern('runen', levels, zeilen.join('\n') + '\n');
