// Bildschirmfoto eines Levels beim ersten (oder n-ten) Schritt. Aufruf: node tools/pruefen/bild.cjs k05_l05 [schritt] [datei.png]
const { chromium } = require('playwright'); const path = require('path');
const [ID, N = '0', DATEI = '/tmp/level.png'] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: 760 } });
  await p.goto('file://' + path.join(__dirname, '..', '..', 'index.html')); await p.waitForTimeout(400);
  await p.evaluate(id => { const s = Spiel._stand(); s.perlen = 99999; s.ruhig = true; s.bezahlt = s.bezahlt || {}; for (const l of Spiel.levels()) { s.sterne[l.id] = 3; s.bezahlt[l.id] = true; }
    Spiel.reise(Spiel.levels().find(l => l.id === id)); }, ID);
  await p.waitForTimeout(200); await p.click('[aria-label="Zur Aufgabe"]'); await p.waitForTimeout(300);
  for (let i = 0; i < Number(N); i++) { await p.evaluate(() => { const l = Spiel._lauf(); l.mech.tipp2 && l.mech.tipp2(); });
    for (let j = 0; j < 40; j++) { const w = await p.evaluate(() => { const l = Spiel._lauf(); if (l.mech.tipp2 && l.mech.kannTipp2 !== false) { l.mech.tipp2(); return 1; } return 0; }); await p.waitForTimeout(500); if (!w) break; } }
  await p.waitForTimeout(800); await p.screenshot({ path: DATEI }); await b.close();
})();
