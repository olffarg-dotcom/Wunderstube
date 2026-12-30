// Prüft den Flippertisch mit einem Mitspieler: Kugeldauer, erreichte Stationen, hängende Kugeln, Kugeln außerhalb des Tisches.
// Aufruf: node tools/wunderstube/flipper.mjs [Spiele je Tempo=60]
import { createRequire } from 'node:module';
const F = createRequire(import.meta.url)('../../js/zeitvertreib/flipper-kern.js'), N = +process.argv[2] || 60;
const zufall = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
let schlecht = 0;
for (const gemuetlich of [true, false]) {
  const arten = {}, orte = {}, dauer = [], punkte = [], stationen = []; let befreit = 0, raus = 0, zeit = 0;
  for (let i = 0; i < N; i++) {
    const rnd = zufall(i * 77 + 5), g = F.neu({ gemuetlich, zufall: rnd, ev: n => { arten[n] = (arten[n] || 0) + 1; } }); let ziel = 0.3 + rnd() * 0.7, halt = { L: 0, R: 0 }, letzte = 0, t = 0, warte = 0;
    while (!g.vorbei && t < 1200) {
      const b = g.kugel, ein = { L: false, R: false, feder: false };
      if (g.lage === 'start') { ein.feder = g.feder < ziel; if (!ein.feder) ziel = 0.3 + rnd() * 0.7; }
      else for (const f of g.T.flipper) { // drückt, wenn die Kugel über dem Flipper ankommt, mit etwas Unruhe
        const l = (b.x - f.px) * f.s, nah = l > 12 + rnd() * 22 && l < 62 && b.y > f.py - 26 + l * 0.3 && b.y < f.py + 50 && b.vy > -60; if (nah && rnd() < 0.5) halt[f.key] = 0.16; halt[f.key] -= 1 / 60; ein[f.key] = halt[f.key] > 0; }
      const vor = g.lage; g.schritt(1 / 60, ein); t += 1 / 60; if (vor === 'spiel' && g.lage !== 'spiel') { dauer.push(t - letzte); letzte = t; } if (g.kugel && (!Number.isFinite(g.kugel.x + g.kugel.y) || g.kugel.y < 0)) raus++;
      if (g.befreit !== warte) { warte = g.befreit; const k = String(g.befreitBei); if (warte) orte[k] = (orte[k] || 0) + 1; }
    }
    befreit += g.befreit || 0; zeit += t; punkte.push(g.punkte); stationen.push(g.stationen);
  }
  const m = l => { l.sort((a, b) => a - b); return Math.round(l[l.length >> 1] * 10) / 10; };
  console.log(gemuetlich ? 'Gemütlich' : 'Klassisch', { kugelSek: m(dauer), spielMin: Math.round(zeit / N / 6) / 10, punkte: m(punkte), stationen: m(stationen), meisteStationen: stationen.at(-1), befreitJeStunde: Math.round(befreit / zeit * 3600), raus });
  console.log('  Ereignisse je Spiel', Object.fromEntries(Object.entries(arten).map(([k, v]) => [k, Math.round(v / N * 10) / 10])), 'hängt bei', Object.entries(orte).sort((a, b) => b[1] - a[1]).slice(0, 6));
  if (raus || befreit / zeit * 3600 > 20) schlecht++;
}
console.log(schlecht ? 'BEFUNDE' : 'Keine Befunde.'); process.exit(schlecht ? 1 : 0);
