// Prüft das Original-Hörbuch eines Buches: Reiter, Kapitelliste, Abspielen mit Audio und Bild.
// Aufruf: node tools/pruefen/original.cjs [buch=goldkaefer] (Buch-ID aus buecher/verzeichnis.js, nicht der Paketordner)
const { chromium } = require('playwright'); const path = require('path');
const BUCH = process.argv[2] || 'goldkaefer';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: 760 } });
  const fehler = []; p.on('pageerror', e => fehler.push(e.message)); p.on('console', m => m.type() === 'error' && fehler.push(m.text())); p.on('requestfailed', r => fehler.push('fehlt: ' + r.url().split('/').slice(-3).join('/')));
  await p.goto('file://' + path.join(__dirname, '..', '..', 'index.html')); await p.waitForTimeout(500);
  await p.evaluate(id => { Buecher.waehlen(id); const s = Spiel._stand(); s.originalFrei = Object.assign(s.originalFrei || {}, { [id]: true }); Spiel.uebersicht(); }, BUCH);
  await p.waitForTimeout(300);
  await p.evaluate(() => Hoerbuch.auswahl('original')); await p.waitForTimeout(300);
  console.log('Hinweis:', await p.locator('.hb-inhalt .hinweis-klein').first().textContent());
  const knoepfe = p.locator('.hb-liste button'); console.log('Kapitel:', await knoepfe.count(), '| erstes:', await knoepfe.first().textContent());
  await p.screenshot({ path: `/tmp/orig-${BUCH}-liste.png` });
  await p.evaluate(() => { const o = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__ton = this.src; return o.call(this); }; }); await knoepfe.first().click(); await p.waitForTimeout(1500);
  const info = await p.evaluate(() => { const a = { src: [...document.querySelectorAll('*')].length && (window.__ton || '') }; const l = Hoerbuch._lauf; return { abschnitte: l && l.abschnitte.length, audio: a && a.src.split('/').slice(-3).join('/'), bild: [...document.querySelectorAll('img')].map(i => i.src.split('/').pop()).filter(s => /webp|jpg|png/.test(s)).slice(-1)[0] }; });
  console.log(info);
  await p.screenshot({ path: `/tmp/orig-${BUCH}-spielt.png` });
  console.log('Fehler:', fehler.length ? fehler : 'keine');
  await b.close();
})();
