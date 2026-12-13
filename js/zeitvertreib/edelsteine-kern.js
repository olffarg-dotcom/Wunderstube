/* Edelsteinwand – Spiellogik ohne Anzeige (auch für den Level-Erzeuger in Node, tools/wunderstube/edelsteine.mjs).
   Raster g[x][y] (y=0 oben). Stein: { f: Farbe 0..5 | JOKER | FUND, kruste: 0..2 }. gold[x][y] = Goldgrund unter dem Feld. */
(function (wurzel) {
  'use strict';
  const SP = 7, ZE = 8, JOKER = -1, FUND = -2;

  function zufall(seed) {
    let a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }

  // spec: { farben, ziele:[{farbe,n}], funde, kruste, dick, gold:[[x,y]...], zuege, seed }
  function neu(spec) {
    const rnd = zufall(spec.seed);
    const stein = () => ({ f: Math.floor(rnd() * spec.farben), kruste: 0 });
    const g = Array.from({ length: SP }, () => Array.from({ length: ZE }, stein));
    const gold = Array.from({ length: SP }, () => Array(ZE).fill(false));
    for (const [x, y] of spec.gold || []) gold[x][y] = true;
    const plaetze = []; for (let x = 0; x < SP; x++) for (let y = 0; y < ZE; y++) plaetze.push([x, y]);
    for (let i = plaetze.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [plaetze[i], plaetze[j]] = [plaetze[j], plaetze[i]]; }
    let m = Math.min(spec.funde || 0, 3);
    for (const [x, y] of plaetze) { if (!m) break; if (y >= 2 && y <= 4) { g[x][y] = { f: FUND, kruste: 0 }; m--; } }
    let k = spec.kruste || 0, d = spec.dick || 0;
    for (const [x, y] of plaetze) { if (!k) break; if (y >= 2 && g[x][y].f >= 0) { g[x][y].kruste = d > 0 ? 2 : 1; if (d > 0) d--; k--; } }
    const z = {
      spec, rnd, g, gold, ziele: (spec.ziele || []).map(o => ({ ...o })), fundeRest: spec.funde || 0,
      zuege: spec.zuege, gemacht: 0, eingesammelt: 0
    };
    if (!gibtKette(z)) mischen(z);
    return z;
  }
  const verbindbar = s => s && s.f !== FUND && !s.kruste;
  const passt = (a, b) => a.f === JOKER || b.f === JOKER || a.f === b.f;
  function ketteFarbe(z, kette) { for (const [x, y] of kette) if (z.g[x][y].f >= 0) return z.g[x][y].f; return JOKER; }
  // darf c an die Kette angehängt werden?
  function anhaengbar(z, kette, [x, y]) {
    const s = z.g[x] && z.g[x][y]; if (!verbindbar(s)) return false;
    if (kette.some(([a, b]) => a === x && b === y)) return false;
    if (!kette.length) return true;
    const [lx, ly] = kette[kette.length - 1];
    if (Math.max(Math.abs(lx - x), Math.abs(ly - y)) !== 1) return false;
    const f = ketteFarbe(z, kette);
    return f === JOKER || s.f === JOKER || s.f === f;
  }
  const goldRest = z => z.gold.flat().filter(Boolean).length;

  // Kette lösen. Gibt { neueFunken, eingesammelt, gold } zurück.
  function loesen(z, kette) {
    const g = z.g, weg = new Set(kette.map(([x, y]) => x + ',' + y));
    for (const [x, y] of kette) if (g[x][y].f === JOKER) for (let xx = 0; xx < SP; xx++) if (g[xx][y] && g[xx][y].f !== FUND) weg.add(xx + ',' + y);
    // Kruste neben der Kette wird dünner
    const angrenzend = new Set();
    for (const [x, y] of kette) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = x + dx, b = y + dy, s = g[a] && g[a][b];
      if (s && s.kruste && !weg.has(a + ',' + b)) angrenzend.add(a + ',' + b);
    }
    for (const p of angrenzend) { const [a, b] = p.split(',').map(Number); g[a][b].kruste--; }
    let gold = 0;
    for (const p of weg) {
      const [x, y] = p.split(',').map(Number), s = g[x][y]; if (!s) continue;
      if (s.kruste) { s.kruste--; continue; } // Funkenreihe trifft Kruste: nur abtragen
      if (s.f >= 0) { const zl = z.ziele.find(o => o.farbe === s.f); if (zl) zl.n--; }
      if (z.gold[x][y]) { z.gold[x][y] = false; gold++; }
      g[x][y] = null;
    }
    const lang = kette.length >= 6, [ex, ey] = kette[kette.length - 1];
    if (lang) g[ex][ey] = { f: JOKER, kruste: 0 };
    z.zuege--; z.gemacht++;
    const vor = z.fundeRest;
    fallen(z);
    return { funke: lang, eingesammelt: vor - z.fundeRest, gold };
  }
  function fallen(z) {
    const g = z.g; let wieder = true;
    while (wieder) {
      wieder = false;
      for (let x = 0; x < SP; x++) {
        const spalte = g[x].filter(Boolean);
        while (spalte.length < ZE) {
          const aufBrett = g.flat().filter(s => s && s.f === FUND).length;
          spalte.unshift((z.fundeRest - aufBrett > 0 && z.rnd() < 0.2) ? { f: FUND, kruste: 0 } : { f: Math.floor(z.rnd() * z.spec.farben), kruste: 0 });
        }
        g[x] = spalte;
        if (g[x][ZE - 1].f === FUND) { g[x][ZE - 1] = null; z.fundeRest--; z.eingesammelt++; wieder = true; }
      }
    }
    if (!gibtKette(z)) mischen(z);
  }
  function gibtKette(z) {
    const g = z.g;
    for (let x = 0; x < SP; x++) for (let y = 0; y < ZE; y++) {
      const s = g[x][y]; if (!verbindbar(s)) continue;
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
        if (!dx && !dy) continue; const ax = x + dx, ay = y + dy, a = g[ax] && g[ax][ay];
        if (!verbindbar(a) || !passt(s, a)) continue;
        for (let ex = -1; ex <= 1; ex++) for (let ey = -1; ey <= 1; ey++) {
          const bx = ax + ex, by = ay + ey; if ((!ex && !ey) || (bx === x && by === y)) continue;
          const b = g[bx] && g[bx][by];
          if (verbindbar(b) && passt(s, b) && passt(a, b) && (s.f === JOKER || a.f === JOKER || b.f === JOKER || (s.f === a.f && a.f === b.f))) return true;
        }
      }
    }
    return false;
  }
  function mischen(z) {
    const g = z.g;
    for (let i = 0; i < 20 && !gibtKette(z); i++) {
      const s = g.flat().filter(s => s.f >= 0 && !s.kruste).map(s => s.f);
      for (let k = s.length - 1; k > 0; k--) { const j = Math.floor(z.rnd() * (k + 1)); [s[k], s[j]] = [s[j], s[k]]; }
      let p = 0; for (let x = 0; x < SP; x++) for (let y = 0; y < ZE; y++) if (g[x][y].f >= 0 && !g[x][y].kruste) g[x][y].f = s[p++];
    }
    for (let i = 0; i < 300 && !gibtKette(z); i++) {
      const x = Math.floor(z.rnd() * (SP - 2)), y = Math.floor(z.rnd() * ZE), r = [g[x][y], g[x + 1][y], g[x + 2][y]];
      if (r.every(s => s.f >= 0 && !s.kruste)) { r[1].f = r[0].f; r[2].f = r[0].f; }
    }
  }
  const geschafft = z => z.ziele.every(o => o.n <= 0) && z.fundeRest <= 0 && goldRest(z) === 0;
  // Restbedarf (für „Nur noch …“)
  function rest(z) {
    const t = [];
    for (const o of z.ziele) if (o.n > 0) t.push(o.n + ' Steine');
    if (z.fundeRest > 0) t.push(z.fundeRest + (z.fundeRest === 1 ? ' Truhe' : ' Truhen'));
    const gr = goldRest(z); if (gr) t.push(gr + ' Goldfelder');
    return t;
  }

  // Test-/Erzeuger-Bot: wählt die nach Zielen beste Kette (Tiefensuche, Länge ≤ 9)
  function besteKette(z, maxLen = 9) {
    const g = z.g, zielF = z.ziele.filter(o => o.n > 0).map(o => o.farbe);
    let best = null, bestW = -1;
    const wert = p => {
      let w = p.length; const f = ketteFarbe(z, p);
      if (zielF.includes(f) || f === JOKER) w += 10 + 2 * p.length;
      for (const [u, v] of p) { if (z.gold[u][v]) w += 3; if (g[u].slice(0, v).some(s => s && s.f === FUND)) w += 2;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const s = g[u + dx] && g[u + dx][v + dy]; if (s && s.kruste) w += 1.5; } }
      if (p.length >= 6) w += 4;
      return w;
    };
    function dfs(p) {
      if (p.length >= 3) { const w = wert(p); if (w > bestW) { bestW = w; best = p.slice(); } }
      if (p.length >= maxLen) return;
      const [x, y] = p[p.length - 1];
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
        if (!dx && !dy) continue; const c = [x + dx, y + dy];
        if (anhaengbar(z, p, c)) { p.push(c); dfs(p); p.pop(); }
      }
    }
    for (let x = 0; x < SP; x++) for (let y = 0; y < ZE; y++) if (verbindbar(g[x][y])) dfs([[x, y]]);
    return best;
  }

  const api = { SP, ZE, JOKER, FUND, neu, anhaengbar, ketteFarbe, loesen, geschafft, rest, goldRest, besteKette, verbindbar };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else wurzel.EdelsteinKern = api;
})(typeof window !== 'undefined' ? window : globalThis);
