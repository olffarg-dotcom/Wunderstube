// Prüft das Zoomen mit zwei Fingern: Szene und Original-Hörbuch vergrößern das sichtbare Bild, es verlässt seinen Platz nie,
// springt beim Loslassen zurück; die Seite selbst zoomt nicht, auch wenn das Handy user-scalable=no übergeht.
// Aufruf: node tools/pruefen/zoom.cjs
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const WURZEL = path.join(__dirname, '..', '..');
(async () => {
  const b = await chromium.launch(); let schlecht = 0;
  const pruefe = (name, ok, info = '') => { console.log(ok ? 'ok  ' : 'FEHLER', name, info); if (!ok) schlecht++; };
  const c = await b.newContext({ viewport: { width: 412, height: 800 }, hasTouch: true, isMobile: true });
  const p = await c.newPage(); const fehler = []; p.on('pageerror', e => fehler.push(e.message));
  // Handy, das Zoomen immer erlaubt: ohne Sperre im viewport
  await p.route('**/index.html', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(WURZEL, 'index.html'), 'utf8').replace(', maximum-scale=1, user-scalable=no', '') }));
  await p.goto('file://' + path.join(WURZEL, 'index.html')); await p.waitForTimeout(500);
  const cdp = await c.newCDPSession(p);
  const tippe = (type, pkt) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pkt.map(([x, y], id) => ({ x, y, id })) });
  // Finger von Abstand 80 auf 240 auseinander, danach um (dx, dy) schieben
  async function ziehen(x, y, dx, dy) {
    await tippe('touchStart', [[x - 40, y]]); await tippe('touchStart', [[x - 40, y], [x + 40, y]]);
    for (let i = 1; i <= 8; i++) await tippe('touchMove', [[x - 40 - i * 10, y], [x + 40 + i * 10, y]]);
    const mitte = await lage();
    for (let i = 1; i <= 8; i++) await tippe('touchMove', [[x - 120 + dx * i / 8, y + dy * i / 8], [x + 120 + dx * i / 8, y + dy * i / 8]]);
    const ende = await lage(); return { mitte, ende };
  }
  const los = async () => { await tippe('touchEnd', []); await p.waitForTimeout(500); };
  const lage = () => p.evaluate(() => {
    const e = document.querySelector('.hb-bild.sichtbar') || document.querySelector('#spiel .schirm .bild'); if (!e) return null;
    const r = e.getBoundingClientRect(), s = e.closest('.schirm').getBoundingClientRect();
    return { breit: r.width / s.width, deckt: r.left <= s.left + 1 && r.top <= s.top + 1 && r.right >= s.right - 1 && r.bottom >= s.bottom - 1 };
  });
  const seite = () => p.evaluate(() => visualViewport.scale);
  async function bildPruefen(name) {
    for (const [dx, dy] of [[150, 250], [-150, -150]]) {
      const { mitte, ende } = await ziehen(200, 250, dx, dy);
      pruefe(`${name}: Bild vergrößert`, mitte && mitte.breit > 2.5, mitte && mitte.breit.toFixed(2));
      pruefe(`${name}: Bild füllt den Bildschirm nach Schieben ${dx}/${dy}`, ende && ende.deckt);
      await los(); const l = await lage(); pruefe(`${name}: springt zurück`, l && l.breit < 1.2, l && l.breit.toFixed(2));
    }
    await ziehen(200, 620, 0, 0); await los();
    pruefe(`${name}: Zwei Finger auf dem Text zoomen die Seite nicht`, await seite() < 1.02, (await seite()).toFixed(2));
  }
  await p.evaluate(() => { Buecher.waehlen('goldkaefer'); const s = Spiel._stand(); s.originalFrei = { goldkaefer: true }; Spiel.uebersicht(); });
  await p.locator('.levelknopf').first().click(); await p.waitForTimeout(600);
  const weiter = p.locator('.overlay button.haupt'); if (await weiter.count()) { await weiter.first().click(); await p.waitForTimeout(600); }
  await bildPruefen('Szene');
  await p.evaluate(() => { Spiel.uebersicht(); Hoerbuch.auswahl('original'); }); await p.waitForTimeout(400);
  await p.locator('.hb-liste button').first().click(); await p.waitForTimeout(1800);
  await bildPruefen('Original-Hörbuch');
  await p.evaluate(() => { const l = Hoerbuch._lauf; l.springe(3); }); await p.waitForTimeout(1800);
  await bildPruefen('Original-Hörbuch, anderer Abschnitt');
  // Kopf mit Tempo-Leiste und Knöpfe unten liegen im Bildschirm
  await p.locator('.hb-tempo-knopf').click(); await p.waitForTimeout(300);
  const da = await p.evaluate(() => ['.hb-tempo', '.hb-protokoll', '.hb-knoepfe'].every(s => { const r = document.querySelector(s).getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight + 1; }));
  pruefe('Tempo, Protokoll und Abspielknöpfe im Bildschirm', da);
  await p.screenshot({ path: '/tmp/zoom-hoerbuch.png' });
  pruefe('keine Skriptfehler', !fehler.length, fehler.join('; '));
  await b.close(); process.exit(schlecht ? 1 : 0);
})();
