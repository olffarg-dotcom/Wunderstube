// Prüft das Vorlesen ohne Gerätestimme: Erklärung, „Über das Spiel“, Probe, Fabel, Hörbuch; Verhalten bei fehlender Datei; keine speechSynthesis-Aufrufe.
// Aufruf: node tools/pruefen/vorlesen.cjs
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const TYP = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };
let sperre = false, bereiche = false; const audio = [];
const srv = http.createServer((q, r) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  const ton = /\.(m4a|mp3)$/.test(p); if (ton) audio.push(path.basename(p));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || (ton && sperre)) { r.writeHead(404); return r.end(); }
  const typ = TYP[path.extname(p)] || 'application/octet-stream', teil = /^bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
  if (teil && bereiche) { // nötig, damit der Test in einer Aufnahme vorspringen kann (davor aus, sonst spielt der Browser trotz Sperre aus dem Speicher)
    const gross = fs.statSync(p).size, von = +teil[1], bis = teil[2] ? Math.min(+teil[2], gross - 1) : gross - 1;
    r.writeHead(206, { 'Content-Type': typ, 'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${von}-${bis}/${gross}`, 'Content-Length': bis - von + 1 });
    return fs.createReadStream(p, { start: von, end: bis }).pipe(r);
  }
  r.writeHead(200, { 'Content-Type': typ }); fs.createReadStream(p).pipe(r);
});
let schlecht = 0;
const ok = (n, w) => { if (!w) schlecht++; console.log((w ? '✓ ' : '✗ ') + n); };
(async () => {
  await new Promise(f => srv.listen(0, f)); const url = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await (await b.newContext({ viewport: { width: 400, height: 760 }, serviceWorkers: 'block' })).newPage();
  const fehler = []; p.on('pageerror', e => fehler.push(e.message));
  await p.addInitScript(() => { window.__tts = 0; if (window.speechSynthesis) speechSynthesis.speak = () => { window.__tts++; };
    const P = HTMLMediaElement.prototype, alt = P.play; window.__spielt = []; P.play = function () { window.__ton = this; window.__spielt.push(decodeURIComponent(this.src).split('/').pop()); return alt.call(this); }; });
  await p.goto(url); await p.waitForFunction(() => window.Spiel && document.querySelector('#spiel > *'));
  await p.evaluate(() => { Spiel._stand().eingefuehrt = true; document.querySelectorAll('.overlay').forEach(o => o.remove()); });
  const letzte = () => p.evaluate(() => window.__spielt.at(-1));

  // Erklärungen: jedes Level mit Notiz hat eine Aufnahme (Knopf erscheint nur dann)
  const luecken = await p.evaluate(async () => { const aus = []; for (const buch of Buecher.alle()) for (const l of await Buecher.alleVoll(buch.levels)) {
    const a = (buch.audio || {})[l.id] || {}; const n = l.schritte.filter(s => s.notiz).length;
    if (!a.szene || (l.aufloesung && !a.aufloesung)) aus.push(l.id); for (let i = 1; i <= n; i++) if (!a[i > 1 ? 'notiz' + i : 'notiz']) aus.push(l.id + ' notiz' + i); } return aus; });
  ok(`alle Level vertont${luecken.length ? ': fehlt ' + luecken.slice(0, 5) + ' … ' + luecken.length : ''}`, !luecken.length);
  const id = await p.evaluate(async () => { const l = (await Buecher.alleVoll(Spiel.levels())).find(x => x.schritte.some(s => s.notiz)); Spiel._stand().sterne[l.id] = 3; await Spiel.reise(l); return l.id; });
  await p.waitForSelector('.notiz-vorlesen');
  await p.click('.notiz-vorlesen'); await p.waitForTimeout(700);
  ok('Erklärung spielt ihre Aufnahme', await letzte() === `${id}_notiz.m4a`); ok('Knopf zeigt Pause', /anhalten/.test(await p.getAttribute('.notiz-vorlesen', 'aria-label')));
  await p.click('.notiz-vorlesen'); ok('zweites Antippen hält an', /Weiter/.test(await p.getAttribute('.notiz-vorlesen', 'aria-label')));
  // Fehlende Datei: Meldung, Knopf zurück, erneut antippen geht
  sperre = true; const kn = p.locator('.knopfreihe [data-vl-knopf]');
  await kn.click(); await p.waitForTimeout(700);
  ok('Datei fehlt: genau eine Meldung', await p.locator('.meldung', { hasText: 'lässt sich gerade nicht laden' }).count() === 1); ok('… Knopf „Weiter“', /Weiter/.test(await kn.getAttribute('aria-label')));
  await p.click('.notiz-vorlesen'); await p.waitForTimeout(700); ok('… Erklärung: Knopf „Weiter“', /Weiter/.test(await p.getAttribute('.notiz-vorlesen', 'aria-label')));
  sperre = false; await kn.click(); await p.waitForTimeout(900); ok('… danach spielt es', /anhalten/.test(await kn.getAttribute('aria-label')));
  // Einordnung der Erklärungen und Weiterlaufen nach der Szene
  const ohne = await p.evaluate(async () => { const aus = []; for (const buch of Buecher.alle()) for (const l of await Buecher.alleVoll(buch.levels)) if (l.schritte.some(s => s.notiz) && !['noetig', 'mehr'].includes(l.erklaerung)) aus.push(l.id); return aus; });
  ok(`alle Erklärungen eingeordnet${ohne.length ? ': fehlt ' + ohne.slice(0, 5) : ''}`, !ohne.length);
  bereiche = true;
  const zuLevel = art => p.evaluate(async a => { const l = (await Buecher.alleVoll(Spiel.levels())).find(x => x.erklaerung === a); Spiel.uebersicht(); await Spiel.reise(l); return l.id; }, art);
  const bisEnde = () => p.evaluate(async () => { const t = window.__ton; if (!t.duration) await new Promise(f => t.addEventListener('loadedmetadata', f, { once: true })); t.currentTime = t.duration - .3; });
  const an = () => p.evaluate(() => [...new Set([...document.querySelectorAll('[data-vl].vl-an')].map(e => e.dataset.vl))].join());
  let nid = await zuLevel('noetig');
  ok('Überschrift „Wichtig fürs Rätsel“', await p.textContent('.notiz h3') === 'Wichtig fürs Rätsel');
  await kn.click(); await p.waitForTimeout(500); await bisEnde(); await p.waitForTimeout(1500);
  ok('nötige Erklärung läuft nach der Szene von selbst', await letzte() === `${nid}_notiz.m4a` && await an() === `${nid}:notiz` && !await p.evaluate(() => window.__ton.paused));
  await p.screenshot({ path: '/tmp/noetig.png' });
  await kn.click(); ok('… Hauptknopf hält sie an', /Weiter/.test(await kn.getAttribute('aria-label')) && await an() === `${nid}:notiz`);
  await kn.click(); await p.waitForTimeout(300); ok('… und setzt sie fort', await letzte() === `${nid}_notiz.m4a`);
  await bisEnde(); await p.waitForTimeout(1200); ok('… danach ist Schluss', await an() === '' && /^Vorlesen$/.test(await kn.getAttribute('aria-label')));
  await kn.click(); await p.waitForTimeout(400); await p.click('[aria-label="Zur Aufgabe"]'); await p.waitForTimeout(300); await bisEnde(); await p.waitForTimeout(1500);
  ok('auch auf dem Aufgabenschirm', await an() === `${nid}:notiz` && await p.locator('.vl-leiste.vl-an').isVisible());
  await p.evaluate(() => document.querySelectorAll('.overlay').forEach(o => o.remove())); await p.screenshot({ path: '/tmp/noetig2.png' });
  await p.click('.vl-leiste.vl-an [aria-label="Vorlesen beenden"]'); await p.waitForTimeout(500); ok('… ✕ beendet', await an() === '');
  nid = await zuLevel('mehr'); ok('Überschrift „Mehr aus dem Buch“', await p.textContent('.notiz h3') === 'Mehr aus dem Buch');
  await kn.click(); await p.waitForTimeout(500); await bisEnde(); await p.waitForTimeout(1500); ok('Zugabe läuft nicht von selbst', await letzte() === `${nid}_szene.m4a` && await an() === '');
  await p.screenshot({ path: '/tmp/mehr.png' });
  // Über das Spiel
  await p.evaluate(() => Menue.ueber()); const n = await p.locator('.ueber details').count(), k = await p.locator('.abschnitt-vorlesen').count();
  ok(`Über das Spiel: ${k} von ${n} Abschnitten mit Aufnahme`, n > 0 && k === n);
  if (k) { await p.locator('.ueber summary').first().click(); await p.locator('.abschnitt-vorlesen').first().click(); await p.waitForTimeout(500); ok('… spielt', await letzte() === 'so-funktioniert-das-spiel.m4a' && (await p.locator('.abschnitt-vorlesen').first().textContent()) === '⏹ Stopp');
    await p.locator('.ueber summary').first().click(); await p.waitForTimeout(200); ok('… zuklappen hält an', (await p.locator('.abschnitt-vorlesen').first().textContent()) === '🔊 Vorlesen' && await p.evaluate(() => window.__ton.paused)); }
  // Einstellungen: nur noch Tempo
  await p.evaluate(() => { Einst.setzen('audioTempo', 1.25); Menue.einstellungen(); document.querySelectorAll('.einst-sek').forEach(d => d.open = /Vorlesen/.test(d.textContent.slice(0, 12))); });
  ok('Einstellungen ohne Gerätestimme', !/Gerätestimme|Langsam/.test(await p.textContent('.einstellungen')));
  await p.locator('.einst-sek[open]').scrollIntoViewIfNeeded(); await p.screenshot({ path: '/tmp/einst.png' });
  await p.click('text=🔊 Probe'); await p.waitForTimeout(400); ok('Probe spielt', await letzte() === 'probe.m4a');
  // Fabelbuch
  const kf = await p.evaluate(() => { const t = window.WUNDERSTUBE_FABELN || []; return [t.length, t.filter(f => !WUNDERSTUBE_FABEL_AUDIO[f.titel]).length]; }); ok(`Fabeln vertont (${kf})`, kf[0] > 0 && !kf[1]);
  // Hörbuch: fehlende Datei hält an, ▶ macht weiter
  await p.evaluate(() => { for (const l of Spiel.levels().slice(0, 7)) Spiel._stand().sterne[l.id] = 3; return Hoerbuch.abspielen(Spiel.levels()[0]); });
  await p.waitForTimeout(3500); ok('Hörbuch läuft', await p.evaluate(() => Hoerbuch._lauf.laeuft() && !Hoerbuch._lauf.ton.paused));
  sperre = true; await p.click('[aria-label="Nächster Abschnitt"]'); await p.waitForTimeout(1200);
  const i = await p.evaluate(() => Hoerbuch._lauf.index()); ok('Hörbuch hält bei fehlender Datei an', !(await p.evaluate(() => Hoerbuch._lauf.laeuft())));
  sperre = false; await p.click('[aria-label="Abspielen"]'); await p.waitForTimeout(1200);
  ok('… ▶ setzt fort', await p.evaluate(j => Hoerbuch._lauf.laeuft() && Hoerbuch._lauf.index() === j && !Hoerbuch._lauf.ton.paused && Hoerbuch._lauf.ton.currentTime > 0, i));
  ok('keine Gerätestimme benutzt', await p.evaluate(() => window.__tts) === 0);
  ok('keine Skriptfehler ' + fehler, !fehler.length);
  await b.close(); srv.close(); process.exit(schlecht ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
