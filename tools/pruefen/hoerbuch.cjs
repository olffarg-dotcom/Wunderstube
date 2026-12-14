// Prüft den Hörbuch-Modus: K1 gelöst, Knopf in der Kapitelliste, Abschnitte laufen weiter, Bildschirmfotos.
// Aufruf: node tools/pruefen/hoerbuch.cjs [kapitelGeloest=1]
const { chromium } = require('playwright'); const path = require('path');
const KAP = Number(process.argv[2] || 1);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: 760 } });
  const fehler = []; p.on('pageerror', e => fehler.push(e.message)); p.on('console', m => m.type() === 'error' && fehler.push(m.text()));
  await p.goto('file://' + path.join(__dirname, '..', '..', 'index.html')); await p.waitForTimeout(400);
  await p.evaluate(k => { const s = Spiel._stand(); for (const l of Spiel.levels()) if (l.kapitel <= k) s.sterne[l.id] = 3; Spiel.uebersicht(); }, KAP);
  await p.waitForTimeout(300);
  console.log('Hörbuch-Knopf:', await p.locator('.hb-kopf').count());
  await p.screenshot({ path: '/tmp/hb0.png' });
  await p.click('.hb-kopf'); await p.waitForTimeout(300); await p.screenshot({ path: '/tmp/hb0.png' });
  console.log('wählbare Kapitel:', await p.locator('.hb-liste button:not([disabled])').count());
  await p.locator('.hb-liste button').first().click(); await p.waitForTimeout(500);
  const n = await p.evaluate(() => Hoerbuch._lauf.abschnitte.length); console.log('Abschnitte:', n);
  await p.screenshot({ path: '/tmp/hb1.png' });
  await p.waitForTimeout(9000);
  console.log('nach 9 s bei Abschnitt', await p.evaluate(() => Hoerbuch._lauf.index()), await p.locator('.hb-stand').textContent());
  await p.click('[aria-label="Nächster Abschnitt"]'); await p.waitForTimeout(2000); await p.screenshot({ path: '/tmp/hb2.png' });
  console.log('nach Weiter:', await p.evaluate(() => Hoerbuch._lauf.index()));
  await p.click('[aria-label="Pause"]'); const i = await p.evaluate(() => Hoerbuch._lauf.index()); await p.waitForTimeout(6000);
  console.log('Pause hält:', i === await p.evaluate(() => Hoerbuch._lauf.index()));
  await p.click('[aria-label="Hörbuch schließen"]'); await p.waitForTimeout(300);
  console.log('zurück in Übersicht:', await p.locator('.uebersicht').count() === 1);
  console.log('Fehler:', fehler.length ? fehler : 'keine'); await b.close();
})();
