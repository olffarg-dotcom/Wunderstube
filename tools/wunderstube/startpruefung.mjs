// Prüft alle Level der Wunderstube auf schon gelöste oder falsch bewertete Startzustände.
// Aufruf: node tools/wunderstube/startpruefung.mjs  (Exitcode 1 bei Fehlern)
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
import { ROOT } from './gemeinsam.mjs';
import { spiegelGeloest, spiegelStart, spiegelMin, brunnenGeloest, traenkeGeloest } from './pruef-hilfen.mjs';

const ctx = { window: {} }; vm.createContext(ctx);
const laden = id => { const f = join(ROOT, 'js', 'zeitvertreib', 'daten', id + '.js'); if (!existsSync(f)) return null; vm.runInContext(readFileSync(f, 'utf8'), ctx); return ctx.window.WUNDERSTUBE_LEVEL[id]; };
const fehler = [];
const pruefe = (id, fn) => { const L = laden(id); if (!L) return; let n = 0; for (const lv of L) { const f = fn(lv); if (f) fehler.push(`${id} ${lv.nr}: ${f}`); n++; } console.log(`${id}: ${n} Level geprüft`); };

pruefe('spiegel', L => {
  if (spiegelGeloest(L, spiegelStart(L))) return 'schon zu Beginn gelöst';
  const m = spiegelMin(L, L.min); if (m === null) return 'mit Richtwert nicht lösbar'; if (m < L.min) return `min ${L.min} gespeichert, möglich ${m}`;
});
pruefe('brunnen', L => { if (brunnenGeloest(L, L.start)) return 'schon zu Beginn gelöst'; if (!brunnenGeloest(L, L.loesung)) return 'Lösung ungültig'; });
pruefe('traenke', L => traenkeGeloest(L) ? 'schon zu Beginn gelöst' : null);
pruefe('burghof', L => !(L.min > 0) ? 'Mindestzüge 0 (schon gelöst)' : null);
pruefe('hof', L => {
  const Kern = require('../../js/zeitvertreib/hof-kern.js');
  if (!L.karren.length) return 'keine Karren';
  const r = Kern.loesen(L, null, 400000);
  if (!r) return 'nicht lösbar (oder Suche zu groß)'; if (r.min !== L.min) return `min ${L.min} gespeichert, Löser ${r.min}`;
});
pruefe('runen', L => !L.g.includes('.') ? 'kein leeres Feld' : null);
pruefe('schatzkammer', L => { // jeder Stein hat ein Bild, jedes Bild kommt in gerader Zahl vor
  const n = {}; for (const [, , , s] of L.kacheln) { if (!(s >= 0 && s <= 23)) return 'Stein ohne Bild'; n[s] = (n[s] || 0) + 1; }
  if (Object.values(n).some(x => x % 2)) return 'Bild in ungerader Zahl';
  if (L.frist && n[8] !== 2) return 'Frist ohne Sterntaler';
});
pruefe('truhe', L => !L.teile.length ? 'keine Teile' : null);

if (fehler.length) { console.log(fehler.join('\n')); process.exit(1); }
console.log('Keine schon gelösten Startzustände.');
