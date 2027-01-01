// Prüft den erklärten Lösungsweg des Zauberwürfels: führt er immer zum Ziel, sind die Teile vollständig, stimmen die Aussagen der Erklärtexte?
// Aufruf: node tools/wunderstube/wuerfel.mjs [Würfel=150]
import { createRequire } from 'node:module';
const { CB, CBS } = createRequire(import.meta.url)('../../js/zeitvertreib/wuerfel-kern.js').WUERFEL || globalThis.WUERFEL;
const N = +process.argv[2] || 150, fehler = {}, melde = t => { fehler[t] = (fehler[t] || 0) + 1; }, arten = {}; let max = 0, zuege = 0, laengster = 0;
const ERLAUBT = { eckeRaus: ["R O R’ O’"], eckeRein: ["R O R’ O’"], kanteRaus: ["O R O’ R’ O’ V’ O V"], kanteRechts: ["O R O’ R’ O’ V’ O V"], kanteLinks: ["O’ L’ O L O V O’ V’"], kreuzOben: ["V R O R’ O’ V’"], sonneKante: ["R O R’ O R O2 R’"], eckenTausch: ["O R O’ L’ O R’ O’ L"], eckeDrehen: ["R’ U’ R U"] };
for (let i = 0; i < N; i++) {
  let c = CB.solved(); for (let j = 0; j < 30; j++) c = CB.mv(c, 'URFDLB'[Math.floor(Math.random() * 6)] + ['', "'", '2'][Math.floor(Math.random() * 3)]);
  const t0 = performance.now(), weg = CBS.weg(c); max = Math.max(max, performance.now() - t0); let q = c, st = 0, n = 0, letzte = false;
  for (const t of weg) {
    arten[t.art] = (arten[t.art] || 0) + 1; n += t.m.length; if (t.st < st) melde('Schritte nicht in Reihenfolge'); st = t.st; if (!(t.k >= 0 && t.k < 4)) melde('Blickrichtung fehlt bei ' + t.art);
    if (!(t.st === 6 && letzte)) for (let g = 0; g < t.st; g++) if (!CBS.G[g](q)) melde(`Schritt ${t.st + 1} beginnt, bevor Schritt ${g + 1} fertig ist`);
    if (t.st === 6) letzte = true; // Schritt 7 zerstört unterwegs absichtlich etwas, am Ende ist alles heil
    const text = t.muster.map(m => CBS.buchstabe(m, t.k)).join(' '); if (ERLAUBT[t.art] && !ERLAUBT[t.art].includes(text)) melde(`${t.art}: ${text}`);
    if (t.mal > 1 && t.m.join() !== Array(t.mal).fill(t.muster).flat().join()) melde('Wiederholung falsch'); if (t.art === 'eckeRein' && t.mal > 6) melde('mehr als sechs Runden');
    if (t.art === 'eckeDrehen' && t.mal !== 2 && t.mal !== 4) melde('Ecke drehen mit ' + t.mal + ' Runden'); if (t.art === 'eckeDrehen' && !t.f.includes(0)) melde('Ecke ohne Sonne');
    if (t.art === 'eckeRein') { // Aussage: Kreuz und die schon richtigen Ecken unten bleiben nach jeder Runde heil
      const heil = CB.COR.filter(x => x.p[1] === -1 && CB.isSol(q, x)).length; let z = q; for (let r = 0; r < t.mal; r++) { z = CB.run(z, t.muster); if (!CBS.G[0](z) || CB.COR.filter(x => x.p[1] === -1 && CB.isSol(z, x)).length < heil) melde('eckeRein stört Fertiges'); } }
    if (t.art === 'eckenTausch') { const vr = CB.COR.find(x => x.p[1] === 1 && x.p[0] === [1, 1, -1, -1][t.k] && x.p[2] === [1, -1, -1, 1][t.k]), vor = vr.s.map(k => q[k]).sort().join(); if (CB.run(q, t.m) && vr.s.map(k => CB.run(q, t.m)[k]).sort().join() !== vor) melde('eckenTausch: Ecke vorne rechts bleibt nicht stehen'); }
    q = CB.run(q, t.m);
    if (['kanteRechts', 'kanteLinks'].includes(t.art) && !CBS.G[1](q)) melde('mittlere Kante stört unten'); if (['kreuzOben', 'sonneKante', 'eckenTausch'].includes(t.art) && !CBS.G[2](q)) melde(t.art + ' stört unten');
  }
  if (!CBS.G[6](q)) melde('nicht gelöst'); zuege += n; laengster = Math.max(laengster, n);
}
console.log(`${N} Würfel, im Schnitt ${Math.round(zuege / N)} Züge (längster ${laengster}), längste Rechenzeit ${Math.round(max)} ms`, arten); console.log(Object.keys(fehler).length ? fehler : 'Keine Befunde.'); process.exit(Object.keys(fehler).length ? 1 : 0);
