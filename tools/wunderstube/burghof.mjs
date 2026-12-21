// Schlossknacken (id burghof, bis Dez. 2026 „Burghof“; Ausparken-Rätsel): erzeugt 200 Level (1–100 bleiben aus der vorhandenen Datei erhalten). Für jede Zufallsaufstellung wird der ganze Zustandsraum durchsucht;
// Abstand zum Ziel per Breitensuche ab allen gelösten Zuständen. Gewählt wird ein Zustand mit gewünschter Mindestzugzahl.
// Ein Zug = ein Wagen um beliebig viele Felder. Aufruf: node tools/wunderstube/burghof.mjs
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { zufall, speichern, ROOT } from './gemeinsam.mjs';
const N = 6, AUSGANG = 2; // Tor rechts in Reihe 2

// Wagen: { x, y, l (Länge), h (waagerecht) } – Wagen 0 = Kutsche (waagerecht in Reihe AUSGANG)
function zelle(w, k) { return w.h ? [w.x + k, w.y] : [w.x, w.y + k]; }
function belegung(wagen, pos, mauern) {
  const g = new Int8Array(N * N).fill(-1);
  for (const [x, y] of mauern) g[y * N + x] = 99;
  wagen.forEach((w, i) => { const p = pos[i]; for (let k = 0; k < w.l; k++) { const [x, y] = w.h ? [p + k, w.y] : [w.x, p + k]; g[y * N + x] = i; } });
  return g;
}
function nachbarn(wagen, pos, mauern) {
  const g = belegung(wagen, pos, mauern), out = [];
  wagen.forEach((w, i) => {
    const p = pos[i];
    for (const d of [-1, 1]) for (let s = 1; s < N; s++) {
      const np = p + d * s; if (np < 0 || np + w.l > N) break;
      const neu = d < 0 ? np : np + w.l - 1; // neu belegte Zelle
      const [x, y] = w.h ? [neu, w.y] : [w.x, neu];
      if (g[y * N + x] !== -1) break;
      const q = pos.slice(); q[i] = np; out.push(q);
    }
  });
  return out;
}
function zufallsAufstellung(anzahl, nMauern, rnd) {
  const g = new Int8Array(N * N).fill(-1), wagen = [], pos = [], mauern = [];
  const frei = (cells) => cells.every(([x, y]) => x >= 0 && y >= 0 && x < N && y < N && g[y * N + x] === -1);
  const setze = (cells, v) => cells.forEach(([x, y]) => g[y * N + x] = v);
  // Kutsche links in der Torreihe
  const kx = Math.floor(rnd() * 3); wagen.push({ x: 0, y: AUSGANG, l: 2, h: true }); pos.push(kx); setze([[kx, AUSGANG], [kx + 1, AUSGANG]], 0);
  for (let m = 0, v = 0; m < nMauern && v < 200; v++) { const x = Math.floor(rnd() * N), y = Math.floor(rnd() * N); if (y === AUSGANG) continue; if (frei([[x, y]])) { setze([[x, y]], 99); mauern.push([x, y]); m++; } }
  for (let v = 0; v < 400 && wagen.length < anzahl; v++) {
    const h = rnd() < 0.5, l = rnd() < 0.3 ? 3 : 2;
    const x = Math.floor(rnd() * (h ? N - l + 1 : N)), y = Math.floor(rnd() * (h ? N : N - l + 1));
    if (h && y === AUSGANG) continue; // keine waagerechten Wagen vor dem Tor
    const cells = Array.from({ length: l }, (_, k) => h ? [x + k, y] : [x, y + k]);
    if (!frei(cells)) continue;
    setze(cells, wagen.length); wagen.push(h ? { x: 0, y, l, h } : { x, y: 0, l, h }); pos.push(h ? x : y);
  }
  return { wagen, pos, mauern };
}
function analysiere(a, grenze = 50000) {
  const key = p => p.join(',');
  const idx = new Map(), zustaende = [], kanten = [];
  const q = [a.pos]; idx.set(key(a.pos), 0); zustaende.push(a.pos);
  for (let h = 0; h < q.length; h++) {
    if (zustaende.length > grenze) return null;
    const nb = nachbarn(a.wagen, q[h], a.mauern), liste = [];
    for (const n of nb) { const k = key(n); let i = idx.get(k); if (i == null) { i = zustaende.length; idx.set(k, i); zustaende.push(n); q.push(n); } liste.push(i); }
    kanten[h] = liste;
  }
  // gelöst: Kutsche am rechten Rand (x = N-2)
  const dist = new Int32Array(zustaende.length).fill(-1), bfs = [];
  zustaende.forEach((p, i) => { if (p[0] === N - 2) { dist[i] = 0; bfs.push(i); } });
  if (!bfs.length) return null;
  for (let h = 0; h < bfs.length; h++) for (const j of kanten[bfs[h]]) if (dist[j] < 0) { dist[j] = dist[bfs[h]] + 1; bfs.push(j); }
  return { zustaende, dist };
}

// Vorrat: viele Zufallsaufstellungen (ohne / mit Brunnen), je Aufstellung schwerster und mittlerer Zustand.
// Danach je Level ein Kandidat nahe der Zielkurve (Sägezahn: steigt im Block, Meisterstück am schwersten).
const NEU = [null, 'Mehr Riegel im Schloss.', null, 'Stift: Er steckt fest und lässt sich nicht bewegen.', null, 'Zwei feste Stifte.', null, null, null, 'Die letzte Prüfung.'];
const rnd = zufall(424242);
const vorrat = { 0: [], 1: [], 2: [] };
const t0 = Date.now();
// Bergsteigen: Aufstellung schrittweise verändern und behalten, wenn die Höchstzugzahl nicht sinkt
function veraendern(a, nm) {
  const w = a.wagen.map(x => ({ ...x })), pos = a.pos.slice();
  const r = rnd();
  if (r < 0.35 && w.length > 4) { const i = 1 + Math.floor(rnd() * (w.length - 1)); w.splice(i, 1); pos.splice(i, 1); }
  else {
    const g = belegung(w, pos, a.mauern);
    for (let v = 0; v < 50; v++) {
      const h = rnd() < 0.5, l = rnd() < 0.3 ? 3 : 2;
      const x = Math.floor(rnd() * (h ? N - l + 1 : N)), y = Math.floor(rnd() * (h ? N : N - l + 1));
      if (h && y === AUSGANG) continue;
      const cells = Array.from({ length: l }, (_, k) => h ? [x + k, y] : [x, y + k]);
      if (cells.some(([cx, cy]) => g[cy * N + cx] !== -1)) continue;
      if (r > 0.7 && w.length > 4) { const i = 1 + Math.floor(rnd() * (w.length - 1)); w.splice(i, 1); pos.splice(i, 1); }
      w.push(h ? { x: 0, y, l, h } : { x, y: 0, l, h }); pos.push(h ? x : y); break;
    }
  }
  return { wagen: w, pos, mauern: a.mauern };
}
for (let lauf = 0; Date.now() - t0 < 300000; lauf++) {
  const nm = lauf % 3;
  let a = zufallsAufstellung(6 + Math.floor(rnd() * 4), nm, rnd), r = analysiere(a); if (!r) continue;
  let best = Math.max(...r.dist);
  for (let schritt = 0; schritt < 120; schritt++) {
    const b2 = veraendern(a, nm), r2 = analysiere(b2); if (!r2) continue;
    const m2 = Math.max(...r2.dist);
    if (m2 >= best) {
      a = b2; r = r2;
      if (m2 > best || schritt % 10 === 0) {
        const i = r.dist.findIndex(d => d === m2);
        vorrat[nm].push({ wagen: a.wagen, mauern: a.mauern, pos: r.zustaende[i], min: m2 });
      }
      best = m2;
    }
  }
  // auch leichtere Zustände derselben Aufstellung
  // schwere Aufstellungen: mehrere verschiedene Startstellungen je Zugzahl (für Level 101–200)
  if (best >= 14) for (let d = best; d >= Math.max(12, best - 6); d--) {
    const alle = []; r.dist.forEach((x, i) => { if (x === d) alle.push(i); });
    for (let k = 0; k < Math.min(2, alle.length); k++) { const i = alle[Math.floor(rnd() * alle.length)]; vorrat[nm].push({ wagen: a.wagen, mauern: a.mauern, pos: r.zustaende[i], min: d }); }
  }
  for (const ziel of [Math.max(2, best - 4), Math.round(best / 2)]) { const i = r.dist.findIndex(d => d === ziel); if (i >= 0) vorrat[nm].push({ wagen: a.wagen, mauern: a.mauern, pos: r.zustaende[i], min: ziel }); }
}
for (const k in vorrat) vorrat[k].sort((x, y) => x.min - y.min);
const hoechst = Math.max(...Object.values(vorrat).flat().map(k => k.min));
// Level 1–100 bleiben wie bisher (Spielstände), neu erzeugt werden nur 101–200.
const vorhanden = (() => { try { const c = { window: {} }; vm.createContext(c); vm.runInContext(readFileSync(join(ROOT, 'js', 'zeitvertreib', 'daten', 'burghof.js'), 'utf8'), c); return c.window.WUNDERSTUBE_LEVEL.burghof || []; } catch { return []; } })();
const kennung = (wagen, mauern) => JSON.stringify([wagen, mauern]);
const schonDa = new Set(vorhanden.slice(0, 100).map(l => kennung(l.wagen, l.mauern)));
const levels = [], zeilen = ['Level | Wagen | Mauern | Mindestzüge | Ziel'];
const NEU2 = ['Zweite Runde: lange Wege.', null, null, 'Stifte im Gedränge.', null, null, null, null, null, 'Die große Prüfung.'];
for (let b = 0; b < 20; b++) {
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, meister = i === 9;
    if (b < 10 && vorhanden[nr - 1]) { levels.push(vorhanden[nr - 1]); continue; }
    const basis = b < 10 ? 2 + (Math.min(hoechst, 40) - 7) * b / 10 : 18 + (Math.min(hoechst, 46) - 24) * (b - 10) / 9;
    const ziel = Math.round(meister ? basis + 6 : basis + i * 0.5);
    const pool = b < 3 ? vorrat[0] : b < 5 ? vorrat[1] : b < 7 ? [...vorrat[1], ...vorrat[2]] : [...vorrat[0], ...vorrat[1], ...vorrat[2]];
    let bi = -1, bd = 1e9;
    pool.forEach((k, j) => {
      if (k.benutzt) return;
      const wagen = k.wagen.map((w, q) => w.h ? { h: 1, l: w.l, y: w.y, x: k.pos[q] } : { h: 0, l: w.l, x: w.x, y: k.pos[q] });
      if (schonDa.has(kennung(wagen, k.mauern))) return;
      const d = Math.abs(k.min - ziel) + (b >= 5 && !k.mauern.length ? 0.5 : 0) - (b >= 10 ? k.wagen.length * 0.05 : 0);
      if (d < bd) { bd = d; bi = j; }
    });
    if (bi < 0) throw new Error('Kein Kandidat für ' + nr);
    const k = pool[bi]; k.benutzt = true;
    const wagen = k.wagen.map((w, j) => w.h ? { h: 1, l: w.l, y: w.y, x: k.pos[j] } : { h: 0, l: w.l, x: w.x, y: k.pos[j] });
    schonDa.add(kennung(wagen, k.mauern));
    const neu = b < 10 ? NEU[b] : NEU2[b - 10];
    levels.push({ nr, wagen, mauern: k.mauern, min: k.min, ...(i === 0 && neu ? { neu } : {}) });
  }
}
// Meisterstück = schwerstes Level seines Blocks (nur neu erzeugte Blöcke)
for (let b = 0; b < 20; b++) {
  if (b < 10 && vorhanden.length >= 100) continue;
  const blk = levels.slice(b * 10, b * 10 + 10), m = blk.reduce((a, c) => c.min > a.min ? c : a);
  if (m !== blk[9]) { const tausch = ['wagen', 'mauern', 'min']; for (const t of tausch) [m[t], blk[9][t]] = [blk[9][t], m[t]]; }
}
console.log('Vorrat', Object.values(vorrat).map(v => v.length), 'höchste Mindestzugzahl', hoechst);
speichern('burghof', levels, ['Level | Wagen | Mauern | Mindestzüge', ...levels.map(l => [l.nr, l.wagen.length, l.mauern.length, l.min].join(' | '))].join('\n') + '\n');
