// Spielt alle Buchlevel über die sichtbare Bedienung: fehlerfrei, mit einem Fehler, bis zum Neubeginn, mit Tipps, übersprungen.
// Aufruf: node tools/tester/buecher.cjs [--buch=id] [--geraet=klein|handy|tablet] [--arten=perfekt,fehler,…] [--seiten=20] [--aus=Ordner]
const path = require('path'), { chromium, server, seite, verteilen, arg, bericht, GRUND } = require('./lib.cjs');
(async () => {
  const s = await server(), b = await chromium.launch(), geraet = arg('geraet', 'klein'), arten = arg('arten', 'fehler,verloren,tipp,sprung,perfekt').split(',');
  const a = await seite(b, s.url), werke = arg('buch') ? arg('buch').split(',') : await a.p.evaluate(() => Buecher.alle().map(w => w.id)), zahl = await a.p.evaluate(() => Object.fromEntries(Buecher.alle().map(w => [w.id, w.levels.length]))); await a.kx.close();
  const TEIL = 8, auf = werke.flatMap(id => Array.from({ length: Math.ceil(zahl[id] / TEIL) }, (_, i) => [id, i * TEIL, Math.min(zahl[id], (i + 1) * TEIL)]));
  const erg = await verteilen(auf, +arg('seiten', 20), async ([id, von, bis]) => {
    const { p, kx, fehler } = await seite(b, s.url, { geraet, raffer: 25, stand: GRUND, ohneBilder: !arg('bilder') });
    await p.addScriptTag({ path: path.join(__dirname, 'spieler-buch.js') });
    const t0 = Date.now(); let r; try {
      const grenze = new Promise(ok => setTimeout(async () => ok(await p.evaluate(() => ({ x: null, b: T.befunde.concat({ art: 'Abbruch', text: 'Zeitgrenze erreicht', wo: T.wo }) })).catch(() => ({ x: null, b: [] }))), 45000));
      r = await Promise.race([p.evaluate(([id, arten, von, bis]) => T.buch(id, arten, von, bis).then(x => ({ x, b: T.befunde })), [id, arten, von, bis]), grenze]);
    } catch (e) { r = { x: null, b: [{ art: 'Abbruch', text: e.message.slice(0, 300), wo: `${id} ab Level ${von + 1}` }] }; }
    await kx.close(); if (arg('laut')) console.error(((Date.now() - t0) / 1000).toFixed(0) + ' s', id, von, JSON.stringify(r.x), r.b.length, 'Befunde,', fehler.length, 'Fehler');
    return r.b.concat([...new Set(fehler)].map(f => ({ art: 'Browser', text: f, wo: id }))).concat([{ zahl: r.x ? r.x.level : 0 }]);
  });
  const alle = erg.flat(); const n = bericht('Buchlevel ' + geraet, alle.filter(x => x.art), `${alle.reduce((a, x) => a + (x.zahl || 0), 0)} Level in ${werke.length} Werken, Spielweisen: ${arten.join(', ')}`);
  await b.close(); s.zu(); process.exit(n ? 1 : 0);
})();
