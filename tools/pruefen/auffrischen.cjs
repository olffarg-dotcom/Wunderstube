// Prüft, ob gespeicherte Aufnahmen und Bilder ersetzt werden, wenn sich die Datei auf dem Server geändert hat (js/speicher.js, auffrischen).
// Aufruf: node tools/pruefen/auffrischen.cjs  (echter Service Worker, eigener kleiner Server ohne Content-Length wie bei Cloudflare; „vorher“ liefert er eine künstliche alte Fassung)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const WURZEL = path.join(__dirname, '..', '..'), BUCH = 'buecher/alice/';
const ART = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.m4a': 'audio/mp4', '.webmanifest': 'application/manifest+json' };
const NEU = JSON.parse(fs.readFileSync(path.join(WURZEL, BUCH, 'groessen.json'), 'utf8'));
const TON = Object.keys(NEU).filter(u => /\/hoerbuch\/.*_szene\.m4a$/.test(u)).slice(0, 4), BILD = Object.keys(NEU).find(u => /\/bilder\/[^/]+\.webp$/.test(u));
const GEAENDERT = [TON[0], TON[1], BILD], GLEICH = [TON[2], TON[3]];
let alt = true, weg = false, tonWeg = false, geholt = [];
const inhalt = u => {
  const d = path.join(WURZEL, u);
  if (alt && u === BUCH + 'groessen.json') return Buffer.from(JSON.stringify(Object.assign({}, NEU, Object.fromEntries(GEAENDERT.map(g => [g, NEU[g] - 1000])))));
  const b = fs.readFileSync(d); return alt && GEAENDERT.includes(u) ? b.subarray(0, b.length - 1000) : b;
};
const server = http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html';
  if (weg || (tonWeg && /\.(m4a|webp)$/.test(u))) return q.socket.destroy();
  if (!fs.existsSync(path.join(WURZEL, u)) || fs.statSync(path.join(WURZEL, u)).isDirectory()) { s.writeHead(404); return s.end(); }
  if (GEAENDERT.concat(GLEICH).includes(u)) geholt.push(u);
  const b = inhalt(u), m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''), a = m ? +m[1] : 0, e = m && m[2] ? +m[2] : b.length - 1;
  s.writeHead(m ? 206 : 200, Object.assign({ 'content-type': ART[path.extname(u)] || 'application/octet-stream', 'accept-ranges': 'bytes' }, m ? { 'content-range': `bytes ${a}-${e}/${b.length}` } : {}));
  s.end(b.subarray(a, e + 1));
});
let schlecht = 0; const pruefe = (t, ok, x) => { if (!ok) schlecht++; console.log((ok ? '✓ ' : '✗ ') + t + (ok || x === undefined ? '' : ' – ' + x)); };
(async () => {
  await new Promise(r => server.listen(0, r)); const url = `http://localhost:${server.address().port}/`;
  const b = await chromium.launch(), p = await (await b.newContext()).newPage(), fehler = []; p.on('pageerror', e => fehler.push(e.message));
  const start = async () => { await p.goto(url); await p.waitForFunction(() => window.Speicher && navigator.serviceWorker.controller); };
  // Was hört der Spieler? Teilabruf wie vom <audio>-Element, durch den Service Worker
  const laenge = u => p.evaluate(async u => +(await fetch(u, { headers: { range: 'bytes=0-1' } })).headers.get('content-range').split('/')[1], u);
  const gespeichert = u => p.evaluate(async u => { const r = await caches.match(u); return r ? (await r.blob()).size : 0; }, u);
  const fertig = async () => { await p.waitForFunction(() => !window.Speicher.auffrischen || window.Speicher.aufgefrischt, null, { timeout: 20000 }); };
  await start(); await p.evaluate(async l => { for (const u of l) await (await fetch(u)).blob(); }, GEAENDERT.concat(GLEICH));
  await p.waitForFunction(async l => { for (const u of l) if (!await caches.match(u)) return false; return true; }, GEAENDERT.concat(GLEICH));
  pruefe('alte Fassung gespeichert', await laenge(TON[0]) === NEU[TON[0]] - 1000);

  // Neue Fassung auf dem Server, Dateien aber nicht erreichbar: nichts darf verschwinden
  alt = false; tonWeg = true; await start(); await fertig();
  pruefe('Laden scheitert: alte Aufnahme bleibt', await gespeichert(TON[0]) === NEU[TON[0]] - 1000);
  weg = true; await p.reload(); await p.waitForFunction(() => window.Speicher); await p.waitForTimeout(6000);
  pruefe('ganz ohne Netz: alte Aufnahme bleibt', await laenge(TON[0]) === NEU[TON[0]] - 1000);

  weg = tonWeg = false; geholt = []; await start(); await fertig();
  for (const u of GEAENDERT) pruefe('neu: ' + u.split('/').pop(), await gespeichert(u) === NEU[u], await gespeichert(u) + ' statt ' + NEU[u]);
  pruefe('der Spieler hört die neue Aufnahme', await laenge(TON[0]) === NEU[TON[0]]);
  pruefe('Unverändertes nicht noch einmal geladen', !geholt.some(u => GLEICH.includes(u)), geholt.join(' '));
  pruefe('nichts zusätzlich gespeichert', await p.evaluate(async () => { const n = (await (await caches.open('buch-alice-hoerbuch')).keys()).length; return n; }) === TON.length);
  geholt = []; await start(); await fertig(); pruefe('nächster Start: nichts mehr zu laden', !geholt.length, geholt.join(' '));
  pruefe('keine Seitenfehler', !fehler.length, fehler.join(' | '));
  await b.close(); server.close(); process.exit(schlecht ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
