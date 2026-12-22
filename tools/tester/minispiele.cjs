// Spielt alle Level der Wunderstube über die sichtbare Bedienung und prüft Lösbarkeit, Sterne, Perlen, Darstellung.
// Aufruf: node tools/tester/minispiele.cjs [--spiel=id] [--von=1 --bis=200] [--geraet=klein|handy|tablet] [--seiten=4] [--aus=Ordner]
const path = require('path'), { chromium, server, seite, verteilen, arg, bericht, GRUND } = require('./lib.cjs');
(async () => {
  const s = await server(), b = await chromium.launch(), geraet = arg('geraet', 'klein'), von = +arg('von', 1), bis = +arg('bis', 200), teil = 10;
  const a = await seite(b, s.url), ids = arg('spiel') ? arg('spiel').split(',') : await a.p.evaluate(() => Zeitvertreib.spiele.filter(x => x.art === 'level').map(x => x.id)); await a.kx.close();
  const auf = []; for (const id of ids) { const t = id === 'edelsteine' ? 5 : teil; for (let v = von; v <= bis; v += t) auf.push([id, v, Math.min(bis, v + t - 1)]); }
  const zahl = {};
  const erg = await verteilen(auf, +arg('seiten', 6), async ([id, v, e]) => {
    const { p, kx, fehler } = await seite(b, s.url, { geraet, raffer: 20, stand: { ...GRUND, zv: { [id]: { level: v, rekord: 0, sterne: {}, v: id === 'schatzkammer' ? 2 : 1 } } } });
    await p.addScriptTag({ path: path.join(__dirname, 'spieler-mini.js') });
    let r; try {
      const grenze = new Promise(ok => setTimeout(async () => ok(await p.evaluate(() => ({ x: [], verl: T.verloren || [], b: T.befunde.concat({ art: 'Abbruch', text: 'Zeitgrenze erreicht', wo: T.wo }) })).catch(() => ({ x: [], verl: [], b: [] }))), 40000));
      r = await Promise.race([p.evaluate(([id, v, e]) => T.minis(id, v, e).then(x => ({ x, b: T.befunde, verl: T.verloren || [] })), [id, v, e]), grenze]);
    } catch (x) { r = { x: [], verl: [], b: [{ art: 'Abbruch', text: x.message.slice(0, 300), wo: `${id} ${v}` }] }; }
    await kx.close(); const z = zahl[id] = zahl[id] || { gespielt: 0, drei: 0, geloest: 0, verloren: [] }; z.gespielt += r.x.length; z.drei += r.x.filter(s => s === 3).length; z.geloest += r.x.filter(s => s > 0).length; z.verloren.push(...r.verl);
    return r.b.concat([...new Set(fehler)].map(f => ({ art: 'Browser', text: f, wo: id })));
  });
  const n = bericht('Minispiele ' + geraet, erg.flat(), Object.entries(zahl).map(([id, z]) => `- ${id}: ${z.gespielt} gespielt, ${z.geloest} gelöst, ${z.drei}× 3 Sterne${z.verloren.length ? `, vom Bot verloren: ${z.verloren.sort((a, b) => a - b).join(' ')}` : ''}`).join('\n'));
  await b.close(); s.zu(); process.exit(n ? 1 : 0);
})();
