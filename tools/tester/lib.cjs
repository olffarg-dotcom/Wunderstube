// Spieltester – gemeinsame Hilfen: kleiner Webserver, Browser, Zeitraffer, Fehlerfang, Bildschirmprüfung.
// Benutzt von buecher.cjs, minispiele.cjs, rahmen.cjs, affe.cjs, texte.cjs (Ablauf: tools/tester/LIESMICH.md).
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..', '..');
const TYP = { html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', mp3: 'audio/mpeg', m4a: 'audio/mp4' };

function server() {
  return new Promise(ok => {
    const s = http.createServer((q, a) => {
      let u = decodeURIComponent(q.url.split(/[?#]/)[0]); if (u.endsWith('/')) u += 'index.html';
      const f = path.join(ROOT, u);
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { a.writeHead(404); return a.end(); }
      const gr = fs.statSync(f).size, kopf = { 'Content-Type': TYP[path.extname(f).slice(1)] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' };
      const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
      if (m) { const von = +m[1], bis = m[2] ? +m[2] : gr - 1; a.writeHead(206, { ...kopf, 'Content-Range': `bytes ${von}-${bis}/${gr}`, 'Content-Length': bis - von + 1 }); return fs.createReadStream(f, { start: von, end: bis }).pipe(a); }
      a.writeHead(200, { ...kopf, 'Content-Length': gr }); fs.createReadStream(f).pipe(a);
    });
    s.listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${s.address().port}/`, zu: () => s.close() }));
  });
}

const GERAETE = { klein: [360, 640], handy: [412, 915], tablet: [800, 1280] };
/* opt: geraet, raffer (Zeitraffer für setTimeout/setInterval), sw (Service Worker zulassen), stand (Spielstand vorab), einst */
async function seite(browser, url, opt = {}) {
  const [width, height] = GERAETE[opt.geraet || 'handy'];
  const kx = await browser.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, reducedMotion: opt.bewegung ? 'no-preference' : 'reduce', serviceWorkers: opt.sw ? 'allow' : 'block', colorScheme: opt.dunkel ? 'dark' : 'light', locale: opt.sprache || 'de-DE', timezoneId: 'Europe/Berlin' });
  const p = await kx.newPage(), fehler = [];
  p.on('pageerror', e => fehler.push('Programmfehler: ' + e.message + ' ' + String(e.stack || '').split('\n').slice(1, 3).join(' ').replace(/http:\/\/[^/]+\//g, '')));
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|google|gsi|ERR_/i.test(m.text())) fehler.push('Konsole: ' + m.text().slice(0, 300)); });
  p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(url)) fehler.push(`Datei fehlt (${r.status()}): ${r.url().slice(url.length)}`); });
  if (opt.ohneBilder) await kx.route(/\.(webp|png)(\?|$)/, r => r.abort()); // spart Rechenzeit; ob alle Bilddateien da sind, prüft dateien.cjs
  await kx.route(/accounts\.google|googleapis/, r => r.abort());
  await kx.addInitScript(({ raffer, stand, einst }) => {
    if (raffer > 1) {
      const st = window.setTimeout, si = window.setInterval;
      window.setTimeout = (f, ms, ...a) => st(f, (ms || 0) / raffer, ...a);
      window.setInterval = (f, ms, ...a) => si(f, Math.max(4, (ms || 0) / raffer), ...a);
      window.__echt = st;
      const an = Element.prototype.animate; // auch die Bewegungen im Zeitraffer
      Element.prototype.animate = function (bilder, o) {
        const k = x => typeof x === 'number' ? x / raffer : x;
        return an.call(this, bilder, typeof o === 'number' ? k(o) : { ...o, duration: k(o && o.duration), delay: k((o && o.delay) || 0) });
      };
    } else window.__echt = window.setTimeout;
    if (stand && !localStorage.getItem('geschichten-spiel.stand.v1')) localStorage.setItem('geschichten-spiel.stand.v1', JSON.stringify(stand));
    if (einst && !localStorage.getItem('geschichten-spiel.einst.v1')) localStorage.setItem('geschichten-spiel.einst.v1', JSON.stringify(einst));
    HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; // Aufnahmen werden nicht angehört
  }, { raffer: opt.raffer || 1, stand: opt.stand, einst: opt.einst });
  await kx.addInitScript({ path: path.join(__dirname, 'imspiel.js') });
  await p.goto(url); await p.waitForFunction(() => window.Spiel && document.querySelector('#spiel > *'));
  return { p, kx, fehler };
}
const GRUND = { version: 1, perlen: 10, sterne: {}, ruhig: true, ruhigStandard: true, buecher: {}, werke: 1, eingefuehrt: true, hinweisGelesen: true, leisteErklaert: true };

// Aufgaben auf mehrere Seiten verteilen
async function verteilen(aufgaben, n, arbeiter) {
  let i = 0; const aus = [];
  await Promise.all(Array.from({ length: Math.min(n, aufgaben.length) }, async (_, w) => { while (i < aufgaben.length) { const k = i++; aus[k] = await arbeiter(aufgaben[k], w); } }));
  return aus;
}
const arg = (name, std) => { const a = process.argv.find(x => x.startsWith(`--${name}=`)); return a ? a.slice(name.length + 3) : process.argv.includes('--' + name) ? true : std; };
// Befunde zusammenfassen: gleiche Meldung nur einmal, mit Zahl und Beispielen
function bericht(name, befunde, extra = '') {
  const g = new Map(); for (const b of befunde) { const k = `${b.art}: ${b.text}`; if (!g.has(k)) g.set(k, []); g.get(k).push(b.wo); }
  const zeilen = [...g].sort((a, b) => b[1].length - a[1].length).map(([k, wo]) => `- ${k} — ${wo.length}× (${[...new Set(wo)].slice(0, 6).join(', ')}${new Set(wo).size > 6 ? ' …' : ''})`);
  const text = `# ${name}\n${extra}\n${zeilen.length ? zeilen.join('\n') : 'Keine Befunde.'}\n`;
  const ordner = arg('aus', path.join(require('os').tmpdir(), 'spieltest')); fs.mkdirSync(ordner, { recursive: true });
  fs.writeFileSync(path.join(ordner, name.replace(/[^\wäöüß-]+/gi, '-').toLowerCase() + '.md'), text);
  console.log(text); return zeilen.length;
}
module.exports = { ROOT, chromium, server, seite, verteilen, arg, bericht, GRUND, GERAETE };
