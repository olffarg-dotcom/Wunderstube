// Prüft das Lesefeld in Szene und Auflösung: ziehen (Touch), antippen, gemerkte Höhe, Mitlaufen des gesprochenen Satzes, Symbolknöpfe;
// dazu die Leiste über der Aufgabe und den Platz des Fabelbuchs. Aufruf: node tools/pruefen/lesefeld.cjs [Ordner für Bilder]
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), AUS = process.argv[2];
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
const srv = http.createServer((q, r) => { // mit Teilabruf (Range), sonst lässt sich im Ton nicht springen
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!p.startsWith(ROOT) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); }
  const n = fs.statSync(p).size, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''), a = m ? +m[1] : 0, e = m && m[2] ? +m[2] : n - 1;
  r.writeHead(m ? 206 : 200, Object.assign({ 'Content-Type': TYP[path.extname(p)] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Content-Length': e - a + 1 }, m ? { 'Content-Range': `bytes ${a}-${e}/${n}` } : {}));
  fs.createReadStream(p, { start: a, end: e }).pipe(r);
});
let schlecht = 0;
const ok = (n, w) => { if (!w) schlecht++; console.log((w ? '✓ ' : '✗ ') + n); };
(async () => {
  await new Promise(f => srv.listen(0, f));
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 400, height: 800 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  const p = await ctx.newPage(), cdp = await ctx.newCDPSession(p);
  const fehler = []; p.on('pageerror', e => fehler.push(e.message));
  await p.goto(`http://localhost:${srv.address().port}/`); await p.waitForFunction(() => window.Spiel && document.querySelector('#spiel > *'));
  await p.evaluate(() => { const s = Spiel._stand(); s.eingefuehrt = s.leisteErklaert = true; document.querySelectorAll('.overlay').forEach(o => o.remove()); for (const l of Spiel.levels().slice(0, 3)) s.sterne[l.id] = 3; });
  const foto = async n => { if (AUS) await p.screenshot({ path: path.join(AUS, n + '.png') }); };
  const szene = n => p.evaluate(n => Spiel.reise(Spiel.levels()[n]), n).then(() => p.waitForTimeout(400));
  const mass = () => p.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(), t = r('.textfeld .text'); return { hoch: t.height, feldOben: r('.textfeld').top, unten: r('.knopfreihe').bottom, zeile: parseFloat(getComputedStyle(document.querySelector('.textfeld .text')).lineHeight) }; });
  const ziehen = async nachY => {
    const g = await p.locator('.griff').boundingBox(), x = g.x + g.width / 2, y = g.y + g.height / 2;
    const t = (type, yy) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: yy == null ? [] : [{ x, y: yy }] });
    await t('touchStart', y); for (let i = 1; i <= 8; i++) await t('touchMove', y + (nachY - y) * i / 8); await t('touchEnd'); await p.waitForTimeout(350);
  };
  // Liegt die Stelle, die gerade gesprochen wird, im sichtbaren Ausschnitt?
  const satzSichtbar = wo => p.evaluate(wo => { const s = document.querySelector(wo + ' .vl-satz.jetzt'); if (!s) return false; const r = s.getBoundingClientRect(), k = s.closest('.vl-rollen').getBoundingClientRect();
    return r.height <= k.height + 2 ? r.top >= k.top - 3 && r.bottom <= k.bottom + 3 : r.top <= k.top + 3 && r.bottom >= k.bottom - 3; }, wo);
  const springe = a => p.evaluate(async a => { const t = window.__ton; t.currentTime = t.duration * a; }, a).then(() => p.waitForTimeout(1300));

  await p.evaluate(() => { const P = HTMLMediaElement.prototype, alt = P.play; P.play = function () { window.__ton = this; return alt.call(this); }; });
  await szene(0); await foto('1-anfang');
  let m = await mass(); ok('Anfang: Text und Bild sichtbar', m.hoch > 100 && m.feldOben > 200);
  ok('unten nur Symbole, alle beschriftet', await p.evaluate(() => [...document.querySelectorAll('.knopfreihe button, .griff')].every(k => !k.textContent.trim() && k.getAttribute('aria-label') && k.querySelector('svg'))));
  ok('kein „Aa“, kein „Bild ansehen“', !/Aa|Bild ansehen|Text zeigen/.test(await p.evaluate(() => [...document.querySelectorAll('.textfeld button')].map(k => k.textContent).join())));
  await ziehen(5); m = await mass(); ok(`ganz nach oben (${m.feldOben | 0})`, m.feldOben < m.zeile && m.unten <= 801); await foto('2-ganz-oben');
  await ziehen(795); m = await mass(); ok('ganz nach unten: nur Bild', m.hoch === 0 && m.unten <= 801); await foto('3-nur-bild');
  await szene(1); m = await mass(); ok('nächste Szene zeigt wieder Text', m.hoch > 0);
  await p.tap('.griff'); await p.waitForTimeout(350); ok('Antippen: weg', (await mass()).hoch === 0);
  await p.tap('.griff'); await p.waitForTimeout(350); ok('Antippen: wieder da', (await mass()).hoch > 0);
  const g = await p.locator('.griff').boundingBox(), t = await p.locator('.textfeld .text').boundingBox();
  await ziehen(g.y + g.height / 2 + t.height - 50); m = await mass(); ok(`klein: 2 Zeilen (${(m.hoch / m.zeile).toFixed(2)})`, Math.abs(m.hoch - 2 * m.zeile) < 1.5);
  await szene(2); ok('Höhe bleibt im nächsten Level', Math.abs((await mass()).hoch - m.hoch) < 1.5);
  await p.tap('.knopfreihe [aria-label="Vorlesen"]'); await p.waitForTimeout(900);
  ok('Knopf wird Pause', await p.locator('.knopfreihe [aria-label="Vorlesen anhalten"]').count() === 1);
  const oben = (await mass()).feldOben; let alle = true, still = true;
  for (const a of [.05, .2, .35, .5, .65, .8, .93]) { await springe(a); alle = await satzSichtbar('.textfeld') && alle; still = Math.abs((await mass()).feldOben - oben) < 1 && still; if (a === .5) await foto('4-zwei-zeilen'); }
  ok('2 Zeilen: gesprochene Stelle immer sichtbar', alle); ok('Feld springt nicht', still);
  await ziehen(420); await springe(.4); ok('halbe Höhe: Satz sichtbar', await satzSichtbar('.textfeld')); await foto('5-halb');
  await p.tap('.knopfreihe [aria-label="Vorlesen anhalten"]'); await p.waitForTimeout(200);
  ok('Knopf wird Weiter', await p.locator('.knopfreihe [aria-label="Weiter vorlesen"]').count() === 1);
  await p.tap('.knopfreihe [aria-label="Weiter vorlesen"]'); await p.tap('[aria-label="Zur Aufgabe"]'); await springe(.6);
  ok('Leiste über der Aufgabe: Satz sichtbar', await satzSichtbar('.vl-leiste')); await foto('6-aufgabe');
  // Erklärung: Lautsprecher oben im Fenster, läuft beim Wechsel zur Aufgabe weiter, egal von wo gestartet
  const laeuft = () => p.evaluate(() => { const l = [...document.querySelectorAll('.vl-leiste')].filter(x => x.offsetParent); return { key: Spiel.vorlesen.aktiv(), an: Spiel.vorlesen.laeuft() && !window.__ton.paused, zeit: window.__ton.currentTime, leiste: l.map(x => x.dataset.vl).join() }; });
  const nid = await p.evaluate(async () => { Spiel.vorlesen.stopp(); Einst.setzen('textHoehe', .6); const l = (await Buecher.alleVoll(Spiel.levels())).find(x => x.schritte.some(s => s.notiz)); await Spiel.reise(l); return l.id + ':notiz'; });
  await p.waitForTimeout(400); await p.locator('.notiz').scrollIntoViewIfNeeded();
  ok('Erklärung: Lautsprecher ohne Text oben rechts', await p.evaluate(() => { const n = document.querySelector('.notiz'), k = n.querySelector('.notiz-vorlesen'), a = n.getBoundingClientRect(), b = k.getBoundingClientRect(); return !k.textContent.trim() && b.top - a.top < 15 && a.right - b.right < 15 && b.height >= 44; }));
  await p.tap('.notiz-vorlesen'); await p.waitForTimeout(1200); ok('… Satz markiert und sichtbar', await satzSichtbar('.notiz')); await foto('8-erklaerung');
  const vorher = await laeuft(); await p.tap('[aria-label="Zur Aufgabe"]'); await p.waitForTimeout(700); let e = await laeuft();
  ok('… liest beim Rätsel weiter', e.an && e.key === nid && e.leiste === nid && e.zeit > vorher.zeit); await foto('9-erklaerung-aufgabe');
  await p.tap('.vl-leiste.vl-an [aria-label="Vorlesen beenden"]'); await p.tap('[aria-label="Szene nachlesen"]'); await p.locator('.overlay .notiz').scrollIntoViewIfNeeded(); await p.waitForTimeout(300); await foto('10-nachlesen');
  await p.tap('.overlay .notiz-vorlesen'); await p.waitForTimeout(700); await p.getByText('Zurück zum Rätsel').tap(); await p.waitForTimeout(400); e = await laeuft();
  ok('… vom Zettel gestartet: läuft in derselben Leiste', e.an && e.leiste === nid);
  await p.evaluate(() => { document.querySelector('.vl-leiste.vl-an [aria-label="Vorlesen beenden"]').click(); Zeitvertreib.sammlung(); }); await p.waitForTimeout(300);
  ok('Fabelbuch steht über den Spielen', await p.evaluate(() => document.querySelector('.ws-fabelknopf').getBoundingClientRect().bottom <= document.querySelector('.zv-kacheln').getBoundingClientRect().top)); await foto('7-wunderstube');
  // Hörbuch-Spieler: dasselbe Feld (erst Spiel-Hörbuch, dann Original)
  const kopfUnten = () => p.evaluate(() => document.querySelector('.hb-oben').getBoundingClientRect().bottom);
  for (const art of ['spiel', 'original']) {
    await p.evaluate(a => { Einst.setzen('textHoehe', .4); const l = Spiel.levels()[0]; return a === 'spiel' ? Hoerbuch.abspielen(l) : Hoerbuch.original(Buecher.aktiv(), Buecher.aktiv().original[0].id); }, art);
    await p.waitForTimeout(500); if (art === 'spiel') await p.tap('[aria-label="Nächster Abschnitt"]'); await p.waitForTimeout(1200); await foto('11-hoerbuch-' + art);
    ok(`Hörbuch (${art}): nur Symbole, kein „Aa“`, await p.evaluate(() => [...document.querySelectorAll('.hoerbuch .knopfreihe button')].every(k => k.querySelector('svg') && !/Aa/.test(k.textContent) && k.getAttribute('aria-label') && k.getBoundingClientRect().right <= innerWidth)));
    await ziehen(5); m = await mass(); ok(`… ganz oben, Kopfleiste bleibt frei (${m.feldOben | 0})`, m.feldOben >= await kopfUnten() - 1 && m.feldOben < await kopfUnten() + m.zeile);
    await ziehen(795); ok('… ganz unten: nur Bild', (await mass()).hoch === 0); await p.tap('.griff'); await p.waitForTimeout(350);
    const f = await p.locator('.griff').boundingBox(), h = (await mass()).hoch; await ziehen(f.y + f.height / 2 + h - 50); m = await mass(); ok('… zwei Zeilen', Math.abs(m.hoch - 2 * m.zeile) < 1.5);
    alle = true; still = true; for (const a of [.1, .3, .55, .8]) { await springe(a); alle = await satzSichtbar('.textfeld') && alle; still = Math.abs((await mass()).feldOben - m.feldOben) < 1 && still; }
    ok('… gesprochene Stelle sichtbar, Feld springt nicht', alle && still); await foto('12-hoerbuch-zwei-' + art);
    await p.tap('.hb-tempo-knopf'); await p.waitForTimeout(350); const q = await mass(); ok('… Tempo-Leiste passt', q.unten <= 801 && Math.abs(q.hoch - m.hoch) < 1.5); await p.tap('.hb-tempo-knopf');
    await p.tap('.hb-mini-knopf'); await p.waitForTimeout(300); if (art === 'spiel') await foto('13-mini'); await p.tap('.hb-mini-auf'); await p.waitForTimeout(400); ok('… nach Mini-Player gleiche Höhe', Math.abs((await mass()).hoch - m.hoch) < 1.5);
    await p.tap('[aria-label="Hörbuch schließen"]'); await p.waitForTimeout(200);
  }
  ok('keine Skriptfehler ' + fehler, !fehler.length);
  await b.close(); srv.close(); process.exit(schlecht ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
