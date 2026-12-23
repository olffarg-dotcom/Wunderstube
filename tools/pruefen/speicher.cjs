// Prüft Einstellungen → Speicherplatz mit echtem Service Worker: Anzeige, Laden, Anhalten, Offline-Hören, Löschen je Buch.
// Aufruf: node tools/pruefen/speicher.cjs  (startet selbst einen kleinen Server mit Teilabruf)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const WURZEL = path.join(__dirname, '..', '..');
const ART = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.m4a': 'audio/mp4', '.webmanifest': 'application/manifest+json' };
let bremse = 0, abgelehnt = false;
const server = http.createServer(async (q, s) => {
  if (abgelehnt) return q.socket.destroy();
  if (bremse && /\.m4a/.test(q.url)) await new Promise(r => setTimeout(r, bremse));
  let d = path.join(WURZEL, decodeURIComponent(q.url.split('?')[0])); if (d.endsWith(path.sep)) d += 'index.html';
  if (!fs.existsSync(d)) { s.writeHead(404); return s.end(); }
  const n = fs.statSync(d).size, h = { 'content-type': ART[path.extname(d)] || 'application/octet-stream', 'accept-ranges': 'bytes' }, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
  const a = m ? +m[1] : 0, b = m && m[2] ? +m[2] : n - 1;
  s.writeHead(m ? 206 : 200, Object.assign(h, { 'content-length': b - a + 1 }, m ? { 'content-range': `bytes ${a}-${b}/${n}` } : {}));
  fs.createReadStream(d, { start: a, end: b }).pipe(s);
});
let schlecht = 0; const pruefe = (name, ok, info = '') => { if (!ok) schlecht++; console.log(ok ? '✓' : '✗', name, info); };
(async () => {
  await new Promise(r => server.listen(0, r)); const url = `http://localhost:${server.address().port}/`;
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), p = await (await b.newContext({ viewport: { width: 400, height: 800 } })).newPage();
  const fehler = []; p.on('pageerror', e => fehler.push(e.message));
  await p.goto(url); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller); await p.reload();
  const auf = async () => { await p.evaluate(() => { Menue.einstellungen(); [...document.querySelectorAll('details.einst-sek')].find(d => /Speicherplatz/.test(d.querySelector('summary').textContent)).open = true; }); await p.waitForSelector('.speicher-buch'); };
  const karte = titel => p.locator('.speicher-buch', { has: p.locator('h3', { hasText: titel }) });
  const kopf = titel => karte(titel).locator('summary .speicher-belegt').textContent();
  const teil = (titel, name) => karte(titel).locator('.speicher-teil', { has: p.locator('b', { hasText: name }) });
  const zaehle = re => p.evaluate(async q => { let n = 0; for (const k of await caches.keys()) for (const r of await (await caches.open(k)).keys()) if (new RegExp(q).test(r.url)) n++; return n; }, re);
  await p.evaluate(() => { const s = Spiel.konto.stand(); s.originalFrei = { goldkaefer: true, brief: true, nautilus1: true }; Spiel.konto.speichern(); });

  await auf(); pruefe('frisch: überall nichts geladen', (await p.locator('.speicher-buch summary .speicher-belegt').allTextContents()).every(t => t === 'Nichts auf diesem Gerät'));
  // Freischaltcode (Florian 22.12.): offen angeboten, ein Tipp auf „Noch nicht freigeschaltet“ öffnet das Fenster
  await karte('Schatzinsel').locator('summary').click(); const zu = teil('Schatzinsel', 'Original').getByText('Noch nicht freigeschaltet');
  pruefe('Code wird angeboten', /code/i.test(await p.textContent('.einstellungen')) && /code/i.test(await p.evaluate(() => { Buecher.waehlen('schatzinsel'); Hoerbuch.auswahl('original'); const o = document.querySelector('.overlay'), t = o.textContent; o.remove(); return t; })));
  await zu.click(); pruefe('einmal tippen: Fenster', await p.locator('.hb-code').count() === 1); await p.screenshot({ path: '/tmp/speicher-code.png' });
  await p.fill('.hb-code', 'falsch'); await p.click('text=Einlösen'); await p.getByText('Code passt nicht').waitFor(); pruefe('falscher Code: bleibt gesperrt', !(await p.evaluate(() => (Spiel.konto.stand().originalFrei || {}).schatzinsel)));
  await p.evaluate(async () => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('schatzinsel:PROBE')); Buecher.get('schatzinsel').originalCodeHash = [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); });
  await p.fill('.hb-code', 'probe'); await p.click('text=Einlösen'); await teil('Schatzinsel', 'Original').getByText('⤓').waitFor(); pruefe('richtiger Code: freigeschaltet', await p.locator('.hb-code').count() === 0);
  // Kapitel 1 spielen (Texte und Bilder landen im Zwischenspeicher), Original hören (die nächsten Abschnitte werden vorgeladen)
  await p.evaluate(async () => { for (const l of Buecher.get('nautilus1').levels.filter(l => l.kapitel === 1)) { await Buecher.voll(l); for (const u of [l.bild, l.bildLoesung]) await (await fetch(u)).blob(); }
    await Hoerbuch.original(Buecher.get('nautilus1'), 'b1k03'); });
  await p.waitForFunction(() => Hoerbuch._lauf && Hoerbuch._lauf.ton.currentTime > 0.3); await p.evaluate(() => Hoerbuch._lauf.beenden(false)); await p.waitForFunction(async () => { const c = await caches.open('buch-nautilus-original'); return (await c.keys()).some(k => /m4a$/.test(k.url)); });
  await auf(); await karte('Meer · Teil I').first().locator('summary').click();
  const g = await teil('Meer · Teil I', 'Geschichte').first().textContent();
  pruefe('gespieltes Kapitel wird gezählt', /1 von 6 Kapiteln auf dem Gerät/.test(g), g);
  pruefe('Teil II bleibt leer', (await karte('Teil II').locator('summary .speicher-belegt').textContent()) === 'Nichts auf diesem Gerät');
  pruefe('beim Hören vorgeladene Abschnitte werden gezählt', /Ein Teil auf dem Gerät/.test(await teil('Meer · Teil I', 'Original').first().textContent()));
  pruefe('Summe steht zugeklappt am Buch', /^\d+(,\d)? MB auf diesem Gerät$/.test(await karte('Meer · Teil I').first().locator('summary .speicher-belegt').textContent()));
  await p.screenshot({ path: '/tmp/speicher-1.png' });

  // Anhalten: Laden beginnt an der Hörstelle
  bremse = 60; await teil('Meer · Teil I', 'Original').first().getByText('⤓').click();
  await p.waitForFunction(() => /^[1-9]\d* MB von|^[1-9],\d MB von/.test([...document.querySelectorAll('.speicher-teil p')].map(e => e.textContent).find(t => /MB von/.test(t)) || '')); await p.screenshot({ path: '/tmp/speicher-2.png' });
  await p.getByRole('button', { name: 'Anhalten' }).click(); await teil('Meer · Teil I', 'Original').first().getByText('Rest laden').waitFor(); bremse = 0;
  pruefe('angehalten, beginnt bei Kapitel 3', await zaehle('original/b1k03_01\\.m4a') === 1 && await zaehle('original/b1k01_01\\.m4a') === 0, await teil('Meer · Teil I', 'Original').first().textContent());

  // Vollständig laden: zwei Bücher aus einem Paket
  await karte('Goldkäfer').locator('summary').click(); await karte('entwendete Brief').locator('summary').click();
  for (const [t, n] of [['Goldkäfer', 'Geschichte'], ['Goldkäfer', 'Hörbuch zum'], ['Goldkäfer', 'Original'], ['entwendete Brief', 'Original']]) {
    await teil(t, n).getByText('⤓').click(); await teil(t, n).getByText('✓ Vollständig').waitFor({ timeout: 30000 });
  }
  const soll = await p.evaluate(() => Object.values(Buecher.get('goldkaefer').audio).flatMap(a => Object.keys(a)).filter(k => /notiz/.test(k)).length);
  pruefe('Erklärungen mitgeladen', soll > 0 && await zaehle('poe/hoerbuch/.*notiz') === soll, String(soll));
  await p.screenshot({ path: '/tmp/speicher-3.png', fullPage: true });
  // Offline: neu starten, Original hören
  abgelehnt = true; await p.reload(); await p.waitForFunction(() => window.Hoerbuch && window.Buecher);
  await p.evaluate(() => Hoerbuch.original(Buecher.get('goldkaefer'), Buecher.get('goldkaefer').original[0].id));
  pruefe('Original spielt offline', await p.waitForFunction(() => Hoerbuch._lauf && Hoerbuch._lauf.ton.currentTime > 0.3, null, { timeout: 15000 }).then(() => true, () => false));
  await p.evaluate(() => Hoerbuch._lauf && Hoerbuch._lauf.beenden(false)); await auf();
  pruefe('Anzeige offline', /MB auf diesem Gerät/.test(await kopf('Goldkäfer')), await kopf('Goldkäfer'));
  await karte('Maelström').locator('summary').click(); await teil('Maelström', 'Geschichte').getByText('⤓').click();
  await p.getByText('Es fehlt noch etwas').waitFor({ timeout: 30000 }); pruefe('Laden ohne Netz: Meldung', true); abgelehnt = false;

  // Löschen betrifft nur das eine Buch
  if (!(await karte('Goldkäfer').getAttribute('open') !== null)) await karte('Goldkäfer').locator('summary').click();
  const vorher = await zaehle('poe/original/.*m4a');
  await teil('Goldkäfer', 'Original').getByText('Löschen').click(); await p.getByText('Ja, löschen').click(); await teil('Goldkäfer', 'Original').getByText('Nicht auf diesem Gerät').waitFor();
  const nachher = await zaehle('poe/original/.*m4a'), brief = await p.evaluate(() => Object.keys(Buecher.get('brief').originalAudio).length);
  pruefe('Löschen lässt das Nachbarbuch stehen', vorher > nachher && nachher === brief, `${vorher} → ${nachher}`);
  pruefe('keine Seitenfehler', !fehler.length, fehler.join(' | '));
  await b.close(); server.close(); process.exit(schlecht ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
