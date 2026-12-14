// Prüft „Nebenbei spielen“: Hörbuch verkleinern, Wunderstube + Minispiel öffnen, Ton läuft weiter;
// Vorlesen im Level hält das Hörbuch an; Mini-Player vergrößern und beenden.
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: 760 } });
  const fehler = []; p.on('pageerror', e => fehler.push(e.message));
  await p.goto('file://' + path.join(__dirname, '..', '..', 'index.html')); await p.waitForTimeout(500);
  await p.evaluate(() => { const s = Spiel._stand(); for (const l of Spiel.levels()) if (l.kapitel <= 1) s.sterne[l.id] = 3; Spiel.uebersicht(); });
  await p.click('.hb-kopf'); await p.waitForTimeout(300);
  await p.locator('.hb-liste button').first().click(); await p.waitForTimeout(1200);
  const st = () => p.evaluate(() => { const l = Hoerbuch._lauf; return l ? { laeuft: l.laeuft(), mini: l.mini(), tonPausiert: l.ton.paused, src: (l.ton.src || '').split('/').pop() } : null; });
  console.log('Start:', await st());
  await p.click('.hb-mini-knopf'); await p.waitForTimeout(500);
  console.log('verkleinert, Mini-Leiste:', await p.locator('.hb-mini').count(), await st());
  await p.evaluate(() => Menue.start()); await p.waitForTimeout(300);
  await p.evaluate(() => Zeitvertreib.sammlung()); await p.waitForTimeout(500);
  await p.screenshot({ path: '/tmp/nebenbei-wunderstube.png' });
  const kachel = p.locator('.schirm button').filter({ hasText: /Zauber|Tränke|Edelstein/ }).first();
  if (await kachel.count()) { await kachel.click(); await p.waitForTimeout(800); }
  await p.screenshot({ path: '/tmp/nebenbei-spiel.png' });
  console.log('in der Wunderstube:', await st(), 'Leiste:', await p.locator('.hb-mini').count());
  await p.evaluate(() => Hoerbuch.stillHalten()); await p.waitForTimeout(200);
  console.log('nach Vorlesen-Start (stillHalten):', await st());
  await p.click('.hb-mini [aria-label="Abspielen"]'); await p.waitForTimeout(300);
  console.log('weiter per Mini:', await st());
  await p.click('.hb-mini-auf'); await p.waitForTimeout(400);
  console.log('vergrößert:', await p.locator('.schirm.hoerbuch').count(), await st());
  await p.click('.hb-mini-knopf'); await p.waitForTimeout(300);
  await p.click('.hb-mini [aria-label="Hörbuch beenden"]'); await p.waitForTimeout(300);
  console.log('beendet:', await st(), 'Leiste:', await p.locator('.hb-mini').count());
  console.log('Fehler:', fehler.length ? fehler : 'keine');
  await b.close();
})();
