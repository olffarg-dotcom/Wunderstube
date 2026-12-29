// Prüft die Google-Synchronisation mit der echten Serverfunktion und nachgestelltem Google (Anmeldung, Erneuern, Drive).
// Aufruf: node tools/pruefen/sync.cjs [Bildordner]
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const WURZEL = path.join(__dirname, '..', '..'), BILDER = process.argv[2];
const ART = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
let schlecht = 0; const pruefe = (name, ok, info = '') => { if (!ok) schlecht++; console.log(ok ? '✓' : '✗', name, ok ? '' : info); };
const SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const google = { entzogen: false, scope: SCOPE, erneuert: 0, drive: null, schreibt: 0, anmeldung: 'ja', anmeldungen: 0 };
(async () => {
  // Serverfunktion mit nachgestelltem Token-Dienst
  const code = fs.readFileSync(path.join(WURZEL, 'functions/api/google/[aktion].js'), 'utf8');
  const { onRequest } = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
  globalThis.fetch = async (u, o) => {
    const f = new URLSearchParams(o.body), j = (s, x) => new Response(JSON.stringify(x), { status: s });
    if (u !== 'https://oauth2.googleapis.com/token' || f.get('client_secret') !== 'geheim') return j(401, { error: 'invalid_client' });
    if (f.get('grant_type') === 'authorization_code') return f.get('code') === 'gut' ? j(200, { access_token: 'kurz', refresh_token: 'DAUER-123', expires_in: 3599, scope: google.scope }) : j(400, { error: 'invalid_grant' });
    if (google.entzogen || f.get('refresh_token') !== 'DAUER-123') return j(400, { error: 'invalid_grant' });
    google.erneuert++; return j(200, { access_token: 'kurz' + google.erneuert, expires_in: 3599 });
  };
  let env = { GOOGLE_CLIENT_SECRET: ' geheim\n' }; // Leerzeichen vom Kopieren dürfen nicht stören
  const server = http.createServer(async (q, s) => {
    const u = new URL(q.url, 'http://' + q.headers.host), m = /^\/api\/google\/([a-z]+)$/.exec(u.pathname);
    if (m) {
      const r = await onRequest({ request: new Request(u, { method: q.method, headers: q.headers }), env, params: { aktion: m[1] } });
      // Anmeldung nachstellen: statt zu Google gleich mit der Antwort zurück (Playwright fängt Weiterleitungen nicht ab)
      const ort = r.headers.get('location');
      if (ort && ort.startsWith('https://accounts.google.com/')) {
        const a = new URL(ort).searchParams, z = new URL(a.get('redirect_uri')); google.anmeldungen++;
        z.searchParams.set('state', a.get('state'));
        if (google.anmeldung === 'ja' && a.get('access_type') === 'offline' && a.get('prompt') === 'consent') z.searchParams.set('code', 'gut'); else z.searchParams.set('error', 'access_denied');
        r.headers.set('location', z.href);
      }
      s.writeHead(r.status, [...r.headers].filter(([k]) => k !== 'set-cookie').concat(r.headers.getSetCookie().map(c => ['set-cookie', c])).flat());
      return s.end(await r.text());
    }
    let d = path.join(WURZEL, decodeURIComponent(u.pathname)); if (d.endsWith(path.sep)) d += 'index.html';
    if (!fs.existsSync(d)) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { 'content-type': ART[path.extname(d)] || 'application/octet-stream' }); fs.createReadStream(d).pipe(s);
  });
  await new Promise(r => server.listen(0, r)); const url = `http://localhost:${server.address().port}/`;
  const b = await chromium.launch(), fehler = [];

  async function geraet(ua) {
    const c = await b.newContext({ viewport: { width: 400, height: 800 }, userAgent: ua, serviceWorkers: 'block', deviceScaleFactor: 2 });
    let fenster = 0; c.on('page', () => fenster++);
    await c.route('https://accounts.google.com/**', r => r.abort()); // nie das echte Google
    await c.route('https://www.googleapis.com/**', async r => {
      const q = r.request(), u = new URL(q.url()), kopf = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
      if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: kopf });
      const j = x => r.fulfill({ headers: kopf, contentType: 'application/json', body: JSON.stringify(x) });
      if (q.method() === 'POST') { google.drive = JSON.parse(q.postData().split('\r\n\r\n')[2].split('\r\n--')[0]); google.schreibt++; return j({ id: 'd1' }); }
      if (q.method() === 'PATCH') { google.drive = JSON.parse(q.postData()); google.schreibt++; return j({ id: 'd1' }); }
      if (u.searchParams.get('alt') === 'media') return j(google.drive);
      return j({ files: google.drive ? [{ id: 'd1' }] : [] });
    });
    await c.addInitScript(() => { const s = setTimeout; window.setTimeout = (f, ms, ...x) => s(f, ms === 8000 ? 800 : ms, ...x); }); // Wartezeit bis zum Hochladen verkürzen
    const p = await c.newPage(); fenster = 0; p.on('pageerror', e => fehler.push(e.message)); if (process.env.LAUT) p.on('requestfailed', r => console.log('fehlt', r.url().slice(0, 90), r.failure().errorText));
    await p.goto(url); await p.waitForTimeout(400);
    const spielen = n => p.evaluate(x => { const k = Spiel.konto; k.stand().perlen = x; k.speichern(); }, n);
    const perlen = () => p.evaluate(() => Spiel.konto.stand().perlen);
    const einst = async () => { await p.evaluate(() => { document.querySelectorAll('.overlay').forEach(o => o.remove()); Menue.einstellungen(); [...document.querySelectorAll('details.einst-sek')].find(d => /Spielstand/.test(d.querySelector('summary').textContent)).open = true; }); await p.waitForTimeout(500); };
    const verbinden = async () => { await einst(); await Promise.all([p.waitForEvent('load'), p.click('text=/it Google verbinden$/')]); await p.waitForTimeout(700); };
    const neu = async () => { await p.reload(); await p.waitForTimeout(700); };
    return { c, p, spielen, perlen, einst, verbinden, neu, text: () => p.locator('.sync.google').innerText(), fenster: () => fenster };
  }
  const warteBis = async (f, ms = 5000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return true; await new Promise(r => setTimeout(r, 200)); } return false; };

  const h = await geraet('Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/143.0.0.0 Mobile Safari/537.36');
  await h.spielen(11);
  google.anmeldung = 'nein'; await h.verbinden(); await h.einst();
  pruefe('Abbruch bei Google: nicht verbunden', /Mit Google verbinden/.test(await h.text()));
  google.anmeldung = 'ja'; google.scope = ''; await h.verbinden(); await h.einst();
  pruefe('ohne Haken für den App-Ordner: nicht verbunden', /Mit Google verbinden/.test(await h.text()));
  google.scope = SCOPE; await h.verbinden();
  const t0 = Date.now(); await warteBis(() => google.drive); if (process.env.LAUT) console.log('hochgeladen nach', 700 + Date.now() - t0, 'ms');
  pruefe('verbunden, Stand hochgeladen', google.drive && google.drive.perlen === 11, JSON.stringify(google.drive && google.drive.perlen));
  pruefe('Gerät steht im Online-Stand', google.drive && google.drive.geraet === 'Android-Handy');
  pruefe('Adresse ohne Reste', h.p.url() === url, h.p.url());
  const ck = (await h.c.cookies()).find(x => x.name === 'ws_google') || (await h.c.cookies(url + 'api/google/x')).find(x => x.name === 'ws_google');
  pruefe('Cookie: nur für den Server lesbar, verschlüsselt', ck && ck.httpOnly && ck.secure && ck.sameSite === 'Strict' && !/DAUER/.test(ck.value) && !Buffer.from(ck.value, 'base64').toString().includes('DAUER'));
  pruefe('Erlaubnis nicht im Browserspeicher', !/kurz|DAUER/.test(await h.p.evaluate(() => JSON.stringify(localStorage))));
  await h.einst(); await h.p.fill('.sync.google .name-feld', 'Florians Handy'); await h.p.dispatchEvent('.sync.google .name-feld', 'change');

  const vor = google.anmeldungen; await h.neu(); await h.p.mouse.click(200, 400); await h.p.waitForTimeout(500);
  pruefe('Neustart und Antippen: keine neue Anmeldung, kein Fenster', google.anmeldungen === vor && h.fenster() === 0);
  await h.spielen(22); pruefe('Änderung wird von selbst hochgeladen', await warteBis(() => google.drive.perlen === 22) && google.drive.geraet === 'Florians Handy');
  const n0 = google.erneuert;
  await h.p.evaluate(() => { const d = Date.now; Date.now = () => d() + 2 * 3600e3; }); await h.spielen(33);
  pruefe('nach Ablauf der Stunde: still erneuert und hochgeladen', await warteBis(() => google.drive.perlen === 33) && google.erneuert > n0);
  await h.neu();

  const t = await geraet('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0.0.0');
  await t.verbinden(); pruefe('zweites Gerät übernimmt den Online-Stand', await warteBis(async () => await t.perlen() === 33), await t.perlen());
  await t.einst(); const tx = await t.text(); pruefe('Anzeige: Zeitpunkt und Gerät des Online-Stands', /Online-Stand: .*Uhr, von „Florians Handy“/.test(tx), tx);
  if (BILDER) await t.p.locator('.sync.google').screenshot({ path: path.join(BILDER, 'verbunden.png') });
  // Stand der Uhr: h hat 2 h Vorsprung gespeichert → t muss später sein
  await t.p.evaluate(() => { const d = Date.now; Date.now = () => d() + 3 * 3600e3; }); await t.spielen(44); await warteBis(() => google.drive.perlen === 44);
  await h.neu(); pruefe('erstes Gerät holt den neueren Stand beim Start', await warteBis(async () => await h.perlen() === 44), await h.perlen());

  // beide geändert → Frage, übersteht Schirmwechsel
  await t.p.evaluate(() => { const d = Date.now; Date.now = () => d() + 3600e3; }); await t.spielen(55); await warteBis(() => google.drive.perlen === 55);
  await h.p.evaluate(() => { const d = Date.now; Date.now = () => d() + 9 * 3600e3; }); await h.spielen(66);
  const da = await warteBis(async () => await h.p.locator('.overlay', { hasText: 'Welchen Spielstand' }).count() > 0); pruefe('beide geändert: Frage erscheint', da);
  if (BILDER) await h.p.screenshot({ path: path.join(BILDER, 'frage.png') });
  await h.p.evaluate(() => Menue.start()); pruefe('Frage bleibt beim Schirmwechsel stehen', await h.p.locator('.overlay', { hasText: 'Welchen Spielstand' }).count() === 1);
  pruefe('vor der Wahl nichts überschrieben', google.drive.perlen === 55 && await h.perlen() === 66);
  await h.p.click('text=Diesen Gerätestand behalten'); pruefe('Wahl wird hochgeladen', await warteBis(() => google.drive.perlen === 66));

  // mitten im Spiel: neuerer Stand → erst fragen
  await t.p.evaluate(() => Menue.einstellungen()); await t.p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  pruefe('nicht auf der Startseite: fragt vor dem Übernehmen', await warteBis(async () => await t.p.locator('.overlay', { hasText: 'Neuerer Spielstand' }).count() > 0, 3000) && await t.perlen() === 55);
  await t.p.click('text=Übernehmen >> nth=-1'); await t.p.waitForTimeout(300); pruefe('übernommen', await t.perlen() === 66, await t.perlen());

  // offline: Spiel läuft weiter, danach nachgeholt
  await h.c.setOffline(true); await h.p.evaluate(() => { const d = Date.now; Date.now = () => d() + 3600e3; }); await h.spielen(77); await h.p.waitForTimeout(500);
  await h.c.setOffline(false); pruefe('offline gespielt, danach nachgeholt', await warteBis(() => google.drive.perlen === 77));

  // Serverfunktion ohne Geheimnis / Zugriff entzogen
  env = {}; await h.neu(); await h.einst(); pruefe('Server nicht bereit: bleibt verbunden, keine Fehlerflut', /ist an/.test(await h.text())); env = { GOOGLE_CLIENT_SECRET: 'geheim' };
  google.entzogen = true; await h.neu();
  pruefe('Zugriff entzogen: ruhiger Hinweis, keine Anmeldung', await warteBis(async () => await h.p.locator('.meldung', { hasText: 'abgelaufen' }).count() === 1) && h.fenster() === 0, await h.p.locator('.meldung').allInnerTexts() + ' Fenster ' + h.fenster());
  await h.einst(); pruefe('Einstellungen bieten „Neu verbinden“', /Neu mit Google verbinden/.test(await h.text())); google.entzogen = false;
  await h.verbinden(); await h.einst(); pruefe('neu verbunden', /ist an/.test(await h.text()));
  await h.p.click('text=Synchronisation ausschalten'); await h.p.waitForTimeout(300);
  pruefe('ausgeschaltet: Cookie weg', !(await h.c.cookies(url + 'api/google/x')).some(x => x.name === 'ws_google') && /Mit Google verbinden/.test(await h.text()));
  const st = google.schreibt; await h.spielen(88); await h.p.waitForTimeout(1500); pruefe('ausgeschaltet: nichts wird mehr gesendet', google.schreibt === st);

  // Schutz der Serverfunktion
  const f = (aktion, o) => onRequest({ request: new Request('https://x.de/api/google/' + aktion, o), env, params: { aktion: aktion.split('?')[0] } });
  pruefe('fremde Seite wird abgewiesen', (await f('erneuern', { method: 'POST', headers: { 'X-Requested-With': 'Wunderstube', Origin: 'https://boese.de' } })).status === 403);
  pruefe('falscher Vorgang wird abgewiesen', /fehler/.test((await f('rueckkehr?code=gut&state=a', { headers: { Cookie: 'ws_vorgang=b' } })).headers.get('location')));
  const probe = async () => (await f('rueckkehr?code=falsch&state=a', { headers: { Cookie: 'ws_vorgang=a' } })).headers.get('location');
  pruefe('falscher Code → fehler', /google=fehler$/.test(await probe())); env = { GOOGLE_CLIENT_SECRET: '****abcd' };
  pruefe('unvollständig kopiertes Geheimnis ist erkennbar', /google=schluessel-form$/.test(await probe())); env = { GOOGLE_CLIENT_SECRET: 'GOCSPX-verkehrtverkehrtverkehrt' };
  pruefe('falsches Geheimnis ist erkennbar', /google=schluessel$/.test(await probe())); env = { GOOGLE_CLIENT_SECRET: 'geheim' };
  pruefe('verändertes Cookie → neu verbinden', (await f('erneuern', { method: 'POST', headers: { 'X-Requested-With': 'Wunderstube', Origin: 'https://x.de', Cookie: 'ws_google=AAAA.BBBB' } })).status === 401);
  pruefe('keine Skriptfehler', !fehler.length, fehler.join(' | '));
  await b.close(); server.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
