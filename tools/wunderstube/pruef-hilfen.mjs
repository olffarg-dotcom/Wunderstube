// Gemeinsame Prüfhilfen: Gewinnbedingungen einiger Wunderstube-Spiele, genau wie im Spielcode.
// Genutzt von den Erzeugern (kein schon gelöster Start) und von startpruefung.mjs.
const RICHT = [[0, -1], [1, 0], [0, 1], [-1, 0]];

// Zauberspiegel: leuchten alle Kristalle? stellung = Map Zelle → 0 ('/') oder 1 ('\')
export function spiegelGeloest(L, stellung) {
  const B = L.b, H = L.h, mauern = new Set(L.mauern.map(([x, y]) => y * B + x));
  const lichter = new Set(L.lichter.map(([x, y]) => y * B + x)), ziele = new Map(L.ziele.map(([x, y, f]) => [y * B + x, f]));
  const an = new Set();
  for (const [lx, ly, ld, lf] of L.lichter) {
    let x = lx, y = ly, d = RICHT[ld];
    for (let i = 0; i < 200; i++) {
      x += d[0]; y += d[1];
      if (x < 0 || y < 0 || x >= B || y >= H) break;
      const q = y * B + x;
      if (mauern.has(q) || lichter.has(q)) break;
      if (ziele.has(q)) { if (ziele.get(q) === lf) an.add(q); break; }
      if (stellung.has(q)) { const s = stellung.get(q); d = s === 0 ? [-d[1], -d[0]] : [d[1], d[0]]; }
    }
  }
  return an.size === ziele.size;
}
export const spiegelStart = L => new Map(L.spiegel.map(([x, y, s]) => [y * L.b + x, s]));

// Kleinste Zahl Antippen (Brute Force über Teilmengen der drehbaren Spiegel, aufsteigend). bis = obere Grenze.
export function spiegelMin(L, bis) {
  const start = spiegelStart(L), dreh = L.spiegel.filter(s => !s[3]).map(([x, y]) => y * L.b + x);
  const n = dreh.length;
  for (let k = 0; k <= Math.min(bis, n); k++) {
    const idx = Array.from({ length: k }, (_, i) => i);
    for (;;) {
      const st = new Map(start); for (const i of idx) st.set(dreh[i], 1 - st.get(dreh[i]));
      if (spiegelGeloest(L, st)) return k;
      let j = k - 1; while (j >= 0 && idx[j] === n - k + j) j--;
      if (j < 0) break;
      idx[j]++; for (let t = j + 1; t < k; t++) idx[t] = idx[t - 1] + 1;
    }
  }
  return null;
}

// Brunnenleitung: jedes Feld nass und kein offenes Ende?
const DIR = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]];
export function brunnenGeloest(L, m) {
  const B = L.b, H = L.h, fels = new Set(L.felsen), w = new Set(L.quellen), q = [...L.quellen];
  while (q.length) {
    const p = q.shift(), x = p % B, y = Math.floor(p / B);
    for (const [dx, dy, bit, gegen] of DIR) {
      if (!(m[p] & bit)) continue; const a = x + dx, b = y + dy; if (a < 0 || b < 0 || a >= B || b >= H) continue;
      const n = b * B + a; if (fels.has(n) || w.has(n) || !(m[n] & gegen)) continue; w.add(n); q.push(n);
    }
  }
  for (let p = 0; p < m.length; p++) {
    if (fels.has(p)) continue; if (!w.has(p)) return false;
    const x = p % B, y = Math.floor(p / B);
    for (const [dx, dy, bit, gegen] of DIR) { if (!(m[p] & bit)) continue; const a = x + dx, b = y + dy;
      if (a < 0 || b < 0 || a >= B || b >= H) return false; const n = b * B + a; if (fels.has(n) || !(m[n] & gegen)) return false; }
  }
  return true;
}

// Zaubertränke: alle Flaschen leer oder voll und einfarbig?
export function traenkeGeloest(L) {
  return L.fl.every(f => f.length === 0 || (f.length === L.h && f.every(c => c === f[0])));
}
