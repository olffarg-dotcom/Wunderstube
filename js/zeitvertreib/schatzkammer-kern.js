/* Schatzkammer (Märchen-Mahjong) – Spiellogik ohne Anzeige, auch für den Level-Erzeuger in Node
   (tools/wunderstube/schatzkammer.mjs). Eigenentwurf nach dem Muster klassischer Mahjong-Legespiele †.
   Kachel [x, y, l, s]: x, y in halben Kachelbreiten/-höhen (belegt x..x+2, y..y+2), l = Ebene, s = Symbol.
   Frei ist eine Kachel, wenn keine höhere Kachel sie überlappt und links oder rechts kein Nachbar derselben Ebene liegt.
   Zwei freie gleiche Kacheln werden abgeräumt. Ablage: eine freie Kachel kann auf einen Ablageplatz gelegt werden;
   von dort verschwindet sie mit einer freien gleichen Kachel; kommt die gleiche Kachel ebenfalls in die Ablage, lösen sich beide auf. Sondersteine: SCHLUESSEL-Paar öffnet einen weiteren
   Ablageplatz, TALER-Paar (Sterntaler) bringt eine Perle extra, wenn es abgeräumt ist, bevor die Frist (Zahl der Paare) abläuft. */
(function (wurzel) {
  'use strict';
  const SCHLUESSEL = 3, TALER = 8, MAX_ABLAGE = 4;

  function zufall(seed) {
    let a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const wahl = (arr, rnd) => arr[Math.floor(rnd() * arr.length)];
  function mischen(arr, rnd) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }

  // Nachbarschaften einmal berechnen: auf[i] = Kacheln, die i überdecken; links/rechts = seitliche Nachbarn
  function geometrie(pos) {
    const n = pos.length, auf = [], links = [], rechts = [];
    for (let i = 0; i < n; i++) { auf.push([]); links.push([]); rechts.push([]); }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const [xi, yi, li] = pos[i], [xj, yj, lj] = pos[j];
      if (Math.abs(yi - yj) >= 2) continue;
      if (lj > li && Math.abs(xi - xj) < 2) auf[i].push(j);
      if (lj === li) { if (xj === xi - 2) links[i].push(j); else if (xj === xi + 2) rechts[i].push(j); }
    }
    return { auf, links, rechts };
  }
  const alleWeg = (liste, weg) => { for (const j of liste) if (!weg[j]) return false; return true; };
  const istFrei = (geo, weg, i) => !weg[i] && alleWeg(geo.auf[i], weg) && (alleWeg(geo.links[i], weg) || alleWeg(geo.rechts[i], weg));
  const bedeckt = (geo, weg, i) => !alleWeg(geo.auf[i], weg);
  function freie(geo, weg) { const f = []; for (let i = 0; i < weg.length; i++) if (istFrei(geo, weg, i)) f.push(i); return f; }

  // Spielzustand aus einem Level { kacheln, ablage, frist }
  function neu(lv) {
    const pos = lv.kacheln.map(k => [k[0], k[1], k[2]]);
    return {
      pos, s: lv.kacheln.map(k => k[3]), geo: geometrie(pos), weg: new Uint8Array(pos.length),
      ablage: [], plaetze: lv.ablage, paare: 0, frist: lv.frist || 0, taler: !!lv.frist, talerGeholt: false
    };
  }
  // mögliche Abräum-Züge: ['p', a, b] (zwei freie Kacheln) und ['a', a, b] (a liegt in der Ablage, b frei)
  function zuege(z) {
    const f = freie(z.geo, z.weg), nach = new Map(), out = [];
    for (const i of f) { const s = z.s[i]; if (!nach.has(s)) nach.set(s, []); nach.get(s).push(i); }
    for (const a of z.ablage) for (const b of nach.get(z.s[a]) || []) out.push(['a', a, b]);
    for (const g of nach.values()) for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) out.push(['p', g[i], g[j]]);
    return out;
  }
  const geloest = z => z.ablage.length === 0 && z.weg.every(w => w);
  const kannParken = z => z.ablage.length < z.plaetze;
  // Zug ausführen: ['p'|'a', a, b] oder ['z', a] (a auf die Ablage)
  function ziehen(z, zug) {
    const [art, a, b] = zug;
    if (art === 'z') {
      z.weg[a] = 1;
      // liegt das Gegenstück schon in der Ablage, lösen sich beide sofort auf (Florian 22.12.2026)
      const j = z.ablage.findIndex(x => z.s[x] === z.s[a]);
      if (j < 0) { z.ablage.push(a); return; }
      z.ablage.splice(j, 1);
    } else {
      if (art === 'a') z.ablage.splice(z.ablage.indexOf(a), 1);
      z.weg[a] = 1;
    }
    z.weg[b == null ? a : b] = 1; z.paare++;
    const s = z.s[a];
    if (s === SCHLUESSEL) z.plaetze = Math.min(MAX_ABLAGE, z.plaetze + 1);
    if (s === TALER && z.taler && z.paare <= z.frist) z.talerGeholt = true;
  }
  const kopie = z => ({ ...z, weg: z.weg.slice(), ablage: z.ablage.slice() });

  // Prüft eine Lösung (Zugfolge) Zug für Zug nach den Spielregeln
  function pruefen(lv, loesung) {
    const z = neu(lv);
    for (const zug of loesung) {
      if (zug[0] === 'z') { if (!kannParken(z) || !istFrei(z.geo, z.weg, zug[1])) return false; }
      else {
        const [art, a, b] = zug;
        if (z.s[a] !== z.s[b] || !istFrei(z.geo, z.weg, b)) return false;
        if (art === 'p' && !istFrei(z.geo, z.weg, a)) return false;
        if (art === 'a' && !z.ablage.includes(a)) return false;
      }
      ziehen(z, zug);
    }
    return geloest(z) ? z : false;
  }

  /* Symbole rückwärts vergeben: Kacheln werden in einer zufälligen, gültigen Abräum-Reihenfolge paarweise genommen
     (gelegentlich über die Ablage), danach bekommt jedes Paar ein Symbol. So ist jedes Level per Bauweise lösbar –
     die Reihenfolge ist die Lösung. opt: { ablage, schluessel, taler, symbole: [Symbolnummern], parken (Neigung 0..1),
     vorAblage: [[Kachel, Symbol]] (schon abgelegt, nur beim Mischen), vorrat: [Symbole] (beim Mischen: vorhandene Symbole) } */
  function verteilen(pos, opt, rnd, geo = geometrie(pos), weg0 = null) {
    const n = pos.length, weg = weg0 ? weg0.slice() : new Uint8Array(n);
    let rest = 0; for (let i = 0; i < n; i++) if (!weg[i]) rest++;
    const fest = new Map(opt.vorAblage || []); // Kachel → Symbol (schon abgelegt)
    const ablage = [...fest.keys()];
    let plaetze = opt.ablage;
    const gruppen = [], loesung = [];
    const paareGesamt = (rest + ablage.length) / 2;
    const schlBei = opt.schluessel ? Math.floor(paareGesamt * (0.08 + 0.3 * rnd())) : -1;
    while (rest > 0 || ablage.length) {
      const f = freie(geo, weg);
      if (rest > 0 && !f.length) return null;
      const g = gruppen.length;
      if (ablage.length && (rest <= ablage.length + 1 || rnd() < 0.45)) {
        if (!f.length) return null;
        const a = ablage.splice(Math.floor(rnd() * ablage.length), 1)[0], b = wahl(f, rnd);
        weg[b] = 1; rest--; gruppen.push([a, b]); loesung.push(['a', a, b]);
      } else if (f.length >= 2 && !(ablage.length < plaetze && rest > ablage.length + 4 && rnd() < (opt.parken || 0))) {
        const a = wahl(f, rnd); let b = a; while (b === a) b = wahl(f, rnd);
        weg[a] = weg[b] = 1; rest -= 2; gruppen.push([a, b]); loesung.push(['p', a, b]);
      } else if (ablage.length < plaetze && rest > ablage.length + 1) {
        const a = wahl(f, rnd); weg[a] = 1; rest--; ablage.push(a); loesung.push(['z', a]); continue;
      } else return null;
      if (g === schlBei) plaetze = Math.min(MAX_ABLAGE, plaetze + 1);
    }
    // Symbole vergeben
    const s = new Array(n).fill(-1);
    let talerBei = opt.taler ? Math.floor(gruppen.length * (0.35 + 0.4 * rnd())) : -1;
    if (talerBei >= 0 && talerBei === schlBei) talerBei++; // sonst fehlt ein Paar (Level 132 hatte zwei Steine ohne Bild)
    let paarSym;
    if (opt.vorrat) { // Mischen: genau die vorhandenen Symbole verwenden
      const zaehl = new Map(); for (const x of opt.vorrat) zaehl.set(x, (zaehl.get(x) || 0) + 1);
      for (const x of fest.values()) zaehl.set(x, zaehl.get(x) - 1);
      paarSym = []; for (const [x, c] of zaehl) { if (c < 0 || c % 2) return null; for (let k = 0; k < c / 2; k++) paarSym.push(x); }
      mischen(paarSym, rnd);
    } else {
      const frei = gruppen.length - (schlBei >= 0 ? 1 : 0) - (talerBei >= 0 ? 1 : 0);
      paarSym = []; for (let k = 0; k < frei; k++) paarSym.push(opt.symbole[k % opt.symbole.length]);
      mischen(paarSym, rnd);
    }
    let frist = 0;
    gruppen.forEach(([a, b], g) => {
      let x;
      if (fest.has(a)) x = fest.get(a);
      else if (!opt.vorrat && g === schlBei) x = SCHLUESSEL;
      else if (!opt.vorrat && g === talerBei) { x = TALER; frist = g + 1; }
      else x = paarSym.pop();
      if (!fest.has(a)) s[a] = x;
      s[b] = x;
    });
    if (opt.vorrat && paarSym.length) return null;
    return { s, loesung, frist };
  }

  // Mischen im Spiel: die übrigen Kacheln bekommen neue, wieder lösbare Symbol-Lage (Sondersteine wandern mit)
  function neuMischen(z, rnd) {
    const vorrat = []; for (let i = 0; i < z.s.length; i++) if (!z.weg[i]) vorrat.push(z.s[i]);
    for (let v = 0; v < 300; v++) {
      const r = verteilen(z.pos, { ablage: z.plaetze, parken: v > 100 ? 0.2 : 0, vorAblage: z.ablage.map(a => [a, z.s[a]]), vorrat }, rnd, z.geo, z.weg);
      if (r) { for (let i = 0; i < z.s.length; i++) if (!z.weg[i]) z.s[i] = r.s[i]; return true; }
    }
    return false;
  }

  // Zufallsspieler (für die Schwierigkeit): nimmt irgendein mögliches Paar; parkt nur, wenn nichts mehr geht
  function zufallsSpiel(lv, rnd, geo) {
    const z = neu(lv); if (geo) z.geo = geo;
    for (;;) {
      if (geloest(z)) return true;
      const m = zuege(z);
      if (m.length) { ziehen(z, wahl(m, rnd)); continue; }
      if (!kannParken(z)) return false;
      const f = freie(z.geo, z.weg); if (!f.length) return false;
      ziehen(z, ['z', wahl(f, rnd)]);
    }
  }

  const api = { SCHLUESSEL, TALER, MAX_ABLAGE, zufall, geometrie, istFrei, bedeckt, freie, neu, zuege, ziehen, kopie, geloest, kannParken, pruefen, verteilen, neuMischen, zufallsSpiel };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else wurzel.SchatzKern = api;
})(typeof window !== 'undefined' ? window : globalThis);
