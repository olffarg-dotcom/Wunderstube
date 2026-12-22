// Goldschmied und Edelsteinwand haben feste Zufallsfolgen: Ist jedes Level mit genau seiner Folge zu gewinnen?
// Viele Spiele eines Bots mit Streuung; nur Rechenkern, kein Browser. Aufruf: node tools/tester/gewinnbar.cjs goldschmied|edelsteine [Teil] [Teile]
const path = require('path'), R = path.join(__dirname, '..', '..', 'js', 'zeitvertreib');
global.window = global; const [id = 'goldschmied', teil = '0', teile = '1'] = process.argv.slice(2);
require(path.join(R, 'daten', id + '.js')); const K = require(path.join(R, id + '-kern.js')), LV = window.WUNDERSTUBE_LEVEL[id];
function rnd(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function gold(L, r, streu) {
  const z = K.neu(L); while (z.rest > 0 && !K.geschafft(z) && !K.voll(z)) {
    if (r() < streu) K.tauschen(z); let p = K.botZug(z);
    if (r() < streu) { const f = z.g.map((c, i) => c ? -1 : i).filter(i => i >= 0); p = f[Math.floor(r() * f.length)]; } K.setzen(z, p);
  } return K.geschafft(z) ? z.rest / L.funde : -1;
}
function stein(L, r, streu) {
  const z = K.neu(L); while (z.zuege > 0 && !K.geschafft(z)) { const k = K.besteKette(z, 4 + Math.floor(r() * (streu ? 4 : 1)) + (streu ? 0 : 3)); if (!k) return -1; K.loesen(z, k); } return K.geschafft(z) ? z.zuege / L.zuege : -1;
}
const ende = Date.now() + 50000, offen = [], ohne3 = [];
LV.forEach((L, i) => { if (i % teile != teil) return; let best = -1, n = 0; const r = rnd(L.nr * 99 + 5), frist = Date.now() + (ende - Date.now()) / Math.max(1, (LV.length - i) / teile) * 3;
  while (best < 0.2 && n < 6000 && Date.now() < Math.min(frist, ende)) { best = Math.max(best, (id === 'goldschmied' ? gold : stein)(L, r, n ? 0.02 + 0.2 * r() : 0)); n++; }
  if (best < 0) offen.push(`${L.nr}(${n})`); else if (best < 0.2) ohne3.push(`${L.nr}(${n})`); });
console.log(`${id} Teil ${teil}: nie gewonnen (Spiele): ${offen.join(' ') || 'keins'} | gewonnen, aber nie 3 Sterne: ${ohne3.join(' ') || 'keins'}`);
