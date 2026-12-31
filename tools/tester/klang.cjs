// Tonausgang: Geräusche und Musik müssen nach Störungen (Hörbuch, Unterbrechung durch das System, stehende Uhr, Gerätefehler, langer Hintergrund) wiederkommen.
// Aufruf: node tools/tester/klang.cjs   Prüft auch, dass nichts doppelt spielt. Echtes Android-Verhalten lässt sich hier nur nachbilden.
const { chromium, server, seite, GRUND } = require('./lib.cjs');
(async () => {
  const s = await server(), b = await chromium.launch(); let schlecht = 0;
  const auf = async () => {
    const r = await seite(b, s.url, { ohneBilder: true, stand: GRUND, einst: { regal3d: false, musik: 'spieluhr' } }), { p } = r;
    await p.evaluate(() => {
      const AC = window.AudioContext; window.__alle = [];
      window.AudioContext = class extends AC { constructor(...a) { super(...a); __alle.push(this); } };
    });
    await p.mouse.click(200, 5); await p.waitForTimeout(1200); return r;
  };
  const stoerung = {
    nichts: () => {},
    unterbrochen: () => { const c = __alle.at(-1); c.suspend(); Object.defineProperty(c, 'state', { get: () => 'interrupted' }); c.resume = () => Promise.reject(new DOMException('x', 'InvalidStateError')); },
    'Uhr steht': () => { const c = __alle.at(-1), t = c.currentTime; c.suspend(); Object.defineProperty(c, 'state', { get: () => 'running' }); Object.defineProperty(c, 'currentTime', { get: () => t }); },
    Gerätefehler: () => { const c = __alle.at(-1); c.suspend(); Object.defineProperty(c, 'state', { get: () => 'running' }); c.dispatchEvent(new Event('error')); },
    'lange weg': () => { const c = __alle.at(-1); let weg = true; Object.defineProperty(document, 'hidden', { configurable: true, get: () => weg }); document.dispatchEvent(new Event('visibilitychange')); c.resume = () => Promise.resolve(); const n = Date.now; Date.now = () => n() + 60000; weg = false; document.dispatchEvent(new Event('visibilitychange')); },
    Hörbuch: () => { const c = __alle.at(-1); Hoerbuch.spielen([{ art: 'szene', text: 'Probe.', audio: 'x.m4a', kopf: 'Probe' }], {}); c.suspend(); Object.defineProperty(c, 'state', { get: () => 'running' }); Hoerbuch._lauf.beenden(); }
  };
  await Promise.all(Object.entries(stoerung).map(async ([name, f]) => {
    const r = await auf(), { p } = r;
    await p.waitForTimeout(4200); // Mindestabstand zwischen zwei Neuaufbauten
    await p.evaluate(f); await p.mouse.click(200, 5); await p.waitForTimeout(1500);
    const m = await p.evaluate(async () => { Klang.einstellen({ musik: 'aus' }); await new Promise(o => setTimeout(o, 4000)); const h = Klang._messen(500); Klang.spiel('treffer', 3); const e = await h; return { spitze: e.spitze, offen: __alle.filter(c => c.state !== 'closed').length, gebaut: __alle.length }; });
    const fehler = r.fehler.filter(x => !/x\.m4a/.test(x)), gut = m.spitze > 0.02 && !fehler.length && (name !== 'nichts' || m.gebaut === 1);
    if (!gut) schlecht++;
    console.log(gut ? 'ok     ' : 'PROBLEM', name, JSON.stringify(m), fehler.join(' | ')); await r.kx.close();
  }));
  await b.close(); s.zu(); process.exit(schlecht ? 1 : 0);
})();
