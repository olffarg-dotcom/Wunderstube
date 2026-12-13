/* Goldschmied – Spiellogik (Merge aus 3 gleichen), auch für den Erzeuger tools/wunderstube/goldschmied.mjs.
   Feld n×n, Zellen: null | { t: Stufe } | { rabe: true } | { fels: true }. Jeder Zug: aktuellen Fund setzen.
   3+ gleiche zusammenhängend (waagerecht/senkrecht) → an der gesetzten Stelle Stufe+1, auch als Kette.
   Verschmelzung vertreibt benachbarte Raben. Ziel: Zielstufe so oft herstellen, bevor die Funde ausgehen. */
(function (wurzel) {
  'use strict';
  const STUFEN = ['Kiesel', 'Kupfermünze', 'Silbermünze', 'Goldmünze', 'Goldkelch', 'Krone', 'Zepter'];
  function zufall(seed) {
    let a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  // spec: { n, felsen:[[x,y]], start:[[x,y,t]], ziel:{t, anzahl}, funde (Anzahl), verteilung:[p0,p1,p2], raben (Anteil), seed }
  function neu(spec) {
    const n = spec.n, g = Array(n * n).fill(null);
    for (const [x, y] of spec.felsen || []) g[y * n + x] = { fels: true };
    for (const [x, y, t] of spec.start || []) g[y * n + x] = { t };
    const z = { spec, n, g, rnd: zufall(spec.seed), rest: spec.funde, erreicht: 0, vorrat: null, punkte: 0 };
    z.fund = ziehen(z);
    return z;
  }
  function ziehen(z) {
    const s = z.spec, r = z.rnd();
    if (s.raben && r < s.raben) return { rabe: true };
    const v = s.verteilung, r2 = z.rnd(); let acc = 0;
    for (let t = 0; t < v.length; t++) { acc += v[t]; if (r2 < acc) return { t }; }
    return { t: 0 };
  }
  const nb = (z, p) => { const n = z.n, x = p % n, y = Math.floor(p / n), o = []; if (x > 0) o.push(p - 1); if (x < n - 1) o.push(p + 1); if (y > 0) o.push(p - n); if (y < n - 1) o.push(p + n); return o; };
  function gruppe(z, p) {
    const s = z.g[p]; if (!s || s.t == null) return [];
    const seen = new Set([p]), q = [p];
    while (q.length) { const a = q.pop(); for (const b of nb(z, a)) { const o = z.g[b]; if (!seen.has(b) && o && o.t === s.t) { seen.add(b); q.push(b); } } }
    return [...seen];
  }
  // Probesetzen: wie viele Verschmelzungen / welche Stufe entstünde?
  function probe(z, p, fund = z.fund) {
    if (z.g[p]) return null;
    if (fund.rabe) return { stufen: [] };
    const g = z.g.slice(), zz = { n: z.n, g }; g[p] = { t: fund.t };
    const stufen = [];
    while (g[p].t < STUFEN.length - 1) {
      const gr = gruppe(zz, p); if (gr.length < 3) break;
      const nt = g[p].t + 1; for (const q of gr) g[q] = null; g[p] = { t: nt }; stufen.push(nt);
    }
    return { stufen };
  }
  function setzen(z, p) {
    if (z.g[p] || z.rest <= 0) return null;
    const fund = z.fund, erg = { stufen: [], raben: 0, schritte: [] };
    z.g[p] = fund.rabe ? { rabe: true } : { t: fund.t };
    if (!fund.rabe) {
      while (z.g[p].t < STUFEN.length - 1) {
        const gr = gruppe(z, p); if (gr.length < 3) break;
        const neuT = z.g[p].t + 1;
        for (const q of gr) z.g[q] = null;
        const raben = [];
        for (const q of gr) for (const b of nb(z, q)) if (z.g[b] && z.g[b].rabe) { z.g[b] = null; erg.raben++; raben.push(b); }
        erg.schritte.push({ gruppe: gr, t: neuT, raben });
        z.g[p] = { t: neuT, neu: true };
        erg.stufen.push(neuT);
        z.punkte += 10 * Math.pow(3, neuT - 1) * erg.stufen.length;
        if (neuT === z.spec.ziel.t) z.erreicht++;
      }
    }
    z.rest--;
    z.fund = ziehen(z);
    return erg;
  }
  function tauschen(z) { if (!z.vorrat) { z.vorrat = z.fund; z.fund = ziehen(z); } else { [z.vorrat, z.fund] = [z.fund, z.vorrat]; } }
  const geschafft = z => z.erreicht >= z.spec.ziel.anzahl;
  const voll = z => z.g.every(Boolean);

  // Bot: setzt dorthin, wo die höchste Kette entsteht; sonst neben gleiche Stufe; sonst an den Rand.
  function botZug(z) {
    let best = -1, bw = -1e9; const n = z.n;
    for (let p = 0; p < z.g.length; p++) {
      if (z.g[p]) continue;
      const x = p % n, y = Math.floor(p / n);
      let w = 0;
      if (z.fund.rabe) { w = (x === 0 || y === 0 || x === n - 1 || y === n - 1 ? 5 : 0) - nb(z, p).filter(b => z.g[b] && !z.g[b].fels).length; }
      else {
        const pr = probe(z, p);
        w = pr.stufen.length ? 100 * pr.stufen.length + 10 * pr.stufen[pr.stufen.length - 1] : 0;
        w += nb(z, p).filter(b => z.g[b] && z.g[b].t === z.fund.t).length * 3;
        w += nb(z, p).filter(b => z.g[b] && z.g[b].rabe).length * (pr.stufen.length ? 4 : -1);
      }
      if (w > bw) { bw = w; best = p; }
    }
    return best;
  }
  const api = { STUFEN, neu, setzen, tauschen, probe, geschafft, voll, botZug, gruppe };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else wurzel.GoldschmiedKern = api;
})(typeof window !== 'undefined' ? window : globalThis);
