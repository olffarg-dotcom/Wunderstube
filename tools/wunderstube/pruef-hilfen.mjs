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

// Kleinste Zahl Antippen (genau, Verzweigen und Begrenzen): Die Lichtstrahlen werden nacheinander verfolgt; trifft ein Strahl
// auf einen drehbaren Spiegel, dessen Stellung noch offen ist, wird beides versucht (zuerst die Startstellung).
// Spiegel, die kein Strahl berührt, bleiben wie sie sind. bis = obere Grenze; Ergebnis null, wenn mehr nötig wäre.
export function spiegelMin(L, bis) {
  const B = L.b, H = L.h, mauern = new Set(L.mauern.map(([x, y]) => y * B + x));
  const lichter = new Set(L.lichter.map(([x, y]) => y * B + x)), ziele = new Map(L.ziele.map(([x, y, f]) => [y * B + x, f]));
  const start = spiegelStart(L), fest = new Set(L.spiegel.filter(s => s[3]).map(([x, y]) => y * B + x));
  const wahl = new Map(); let best = Infinity;
  const getroffen = new Set();
  function strahl(li, kosten) {
    if (kosten >= best) return;
    if (li === L.lichter.length) { if (getroffen.size === ziele.size) best = kosten; return; }
    const [lx, ly, ld, lf] = L.lichter[li];
    lauf(li, lx, ly, RICHT[ld], lf, kosten, 0);
  }
  function lauf(li, x, y, d, lf, kosten, schritt) {
    for (; schritt < 200; schritt++) {
      x += d[0]; y += d[1];
      if (x < 0 || y < 0 || x >= B || y >= H) return strahl(li + 1, kosten);
      const q = y * B + x;
      if (mauern.has(q) || lichter.has(q)) return strahl(li + 1, kosten);
      if (ziele.has(q)) {
        if (ziele.get(q) === lf && !getroffen.has(q)) { getroffen.add(q); strahl(li + 1, kosten); getroffen.delete(q); }
        else strahl(li + 1, kosten);
        return;
      }
      if (start.has(q)) {
        let st = fest.has(q) ? start.get(q) : wahl.get(q);
        if (st === undefined) {
          for (const v of [start.get(q), 1 - start.get(q)]) {
            wahl.set(q, v);
            const nd = v === 0 ? [-d[1], -d[0]] : [d[1], d[0]];
            lauf(li, x, y, nd, lf, kosten + (v !== start.get(q) ? 1 : 0), schritt + 1);
            wahl.delete(q);
          }
          return;
        }
        d = st === 0 ? [-d[1], -d[0]] : [d[1], d[0]];
      }
    }
    return strahl(li + 1, kosten);
  }
  strahl(0, 0);
  return best <= bis ? best : null;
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
