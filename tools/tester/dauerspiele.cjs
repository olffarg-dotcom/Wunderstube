// Spiele ohne Punkte (Solitär, Maulwürfe, Zauberwürfel, Seeschlange): spielen, weglegen, neu laden, weiterspielen, gewinnen, Bestwert; nie Perlen.
// Aufruf: node tools/tester/dauerspiele.cjs [--spiel=solitaer,maulwurf,wuerfel,schlange,kaputt]
const { chromium, server, seite, arg, bericht, GRUND } = require('./lib.cjs');
(async () => {
  const { loesen } = await import('../wunderstube/solitaer.mjs');
  const s = await server(), b = await chromium.launch(), befunde = [];
  const melde = (text, wo) => befunde.push({ art: 'Dauerspiel', text, wo });
  const gleich = (ist, soll, was, wo) => { if (JSON.stringify(ist) !== JSON.stringify(soll)) melde(`${was}: ${JSON.stringify(ist)}, erwartet ${JSON.stringify(soll)}`.slice(0, 260), wo); };
  const zv = o => Object.fromEntries(['solitaer', 'maulwurf', 'wuerfel', 'schlange'].map(id => [id, { level: 1, rekord: 0, sterne: {}, v: 1, gesehen: true, ...(o && o[id]) }]));
  const auf = async (opt = {}) => { const r = await seite(b, s.url, { stand: { ...GRUND, zv: zv(opt.zv) }, einst: { regal3d: false }, ...opt }); r.p.setDefaultTimeout(9000); r.stand = id => r.p.evaluate(id => JSON.parse(localStorage.getItem('geschichten-spiel.stand.v1')).zv[id], id); r.neu = async id => { await r.p.reload(); await r.p.waitForFunction(() => window.Zeitvertreib); await r.p.evaluate(id => Zeitvertreib.starten(id), id); await r.p.waitForTimeout(150); }; r.dialog = () => r.p.evaluate(() => { const o = document.querySelector('.overlay'); return o ? o.textContent : ''; }); return r; };
  const ende = async (r, id) => { gleich(await r.p.evaluate(() => Spiel._stand().perlen), 10, 'Perlen', id); for (const f of new Set(r.fehler)) melde(f, id); await r.kx.close(); };
  const ziehen = async (p, von, nach) => { await p.mouse.move(...von); await p.mouse.down(); for (let i = 1; i <= 6; i++) await p.mouse.move(von[0] + (nach[0] - von[0]) * i / 6, von[1] + (nach[1] - von[1]) * i / 6); await p.mouse.up(); };
  const TEILE = {
    async solitaer() {
      const nr = 17, z = loesen(nr, 60000), r = await auf(), { p } = r;
      await p.evaluate(() => Zeitvertreib.starten('solitaer')); await p.waitForTimeout(150);
      // Zufällig tippen und ziehen: Karten bleiben vollständig, gespeicherter Stand entspricht dem sichtbaren
      for (let i = 0; i < 50; i++) { const k = await p.evaluate(() => { const l = [...document.querySelectorAll('.so-karte')].filter(e => e.tabIndex === 0 || Zeitvertreib._laufend()._test.S.stapel.slice(-1)[0] === +e.dataset.k); const q = l[Math.floor(Math.random() * l.length)].getBoundingClientRect(); return [q.left + q.width / 2, q.top + 8]; }); if (i % 3) await p.mouse.click(...k); else await ziehen(p, k, [20 + Math.random() * 370, 120 + Math.random() * 300]); }
      const lage = () => p.evaluate(() => { const S = Zeitvertreib._laufend()._test.S; return { nr: S.nr, t: S.t, zu: S.zu, f: S.f, stapel: S.stapel, ablage: S.ablage, n: S.zuege.length }; });
      const vor = await lage(); gleich([...vor.t, ...vor.f, vor.stapel, vor.ablage].flat().sort((a, b) => a - b), Array.from({ length: 52 }, (_, i) => i), 'Karten', 'Solitär'); if (!vor.n) melde('Tippen und Ziehen bewirkt nichts', 'Solitär');
      await r.neu('solitaer'); gleich(await lage(), vor, 'Stand nach Neuladen', 'Solitär');
      for (let i = 0; i < vor.n; i++) await p.click('[aria-label="Zug zurücknehmen"]'); gleich((await lage()).n, 0, 'alle Züge zurück', 'Solitär');
      // Bekannte Lösung bis kurz vor Schluss, Rest über den Knopf
      await p.evaluate(([nr, z]) => { let n = 0; const T = SOLITAER_SPIELE; while (!SOLITAER.allesOffen(SOLITAER.nachspielen(T, nr, z.slice(0, n)))) n += 3; Zeitvertreib._laufend()._test.setze(nr, z.slice(0, n)); }, [nr, z]);
      await p.click('button:has-text("Den Rest ablegen")'); await p.waitForSelector('.overlay', { timeout: 20000 }); if (!/neuer Bestwert/.test(await r.dialog())) melde('Gewinnfenster ohne Bestwert: ' + await r.dialog(), 'Solitär');
      const d = await r.stand('solitaer'); gleich([d.gewonnen, !!d.spiel, d.best.zuege > 50], [1, false, true], 'nach dem Gewinn', 'Solitär');
      await p.click('button:has-text("Neues Spiel")'); await p.waitForTimeout(100); gleich((await lage()).n, 0, 'neues Spiel', 'Solitär'); await ende(r, 'Solitär');
    },
    async maulwurf() {
      const r = await auf(), { p } = r; await p.evaluate(() => Zeitvertreib.starten('maulwurf'));
      const art = await p.evaluate(() => { const T = Zeitvertreib._laufend()._test, aus = []; for (const [w, h, n, z] of [[8, 10, 10, 30], [10, 15, 24, 15], [13, 20, 45, 6]]) { let gut = 0, max = 0; for (let i = 0; i < z; i++) { const t = performance.now(), start = Math.floor(Math.random() * w * h), a = T.anlegen(w, h, n, start); max = Math.max(max, performance.now() - t); if (a.m[start]) aus.push('Start nicht frei'); if (a.m.reduce((x, y) => x + y, 0) !== n) aus.push('falsche Zahl'); if (a.sicher) gut++; } aus.push([w, gut / z, Math.round(max)]); } return aus; });
      console.log('Gärten (Breite, Anteil ohne Raten, längste Erzeugung in ms):', JSON.stringify(art)); if (art.some(a => typeof a === 'string' || a[1] < 1)) melde('Erzeuger: ' + JSON.stringify(art), 'Maulwürfe');
      const feld = async i => { const q = await p.evaluate(i => { const e = Zeitvertreib._laufend()._test.zellen()[i]; e.scrollIntoView({ block: 'nearest' }); const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }, i); return q; };
      const G = () => p.evaluate(() => { const g = Zeitvertreib._laufend()._test.G; return { g: g.g, m: g.m, o: g.o, w: g.w }; });
      for (const g of [0, 1, 2]) {
        if (g) await p.click(`.fr-wahl button:nth-child(${g + 1})`); await p.mouse.click(...await feld(30)); let st = await G(); gleich(st.g, g, 'Größe', 'Maulwürfe');
        const mw = st.m.findIndex((v, i) => v && !st.o[i]), q = await feld(mw); await p.mouse.move(...q); await p.mouse.down(); await p.waitForTimeout(480); await p.mouse.up(); st = await G(); gleich(st.o[mw], 2, 'Fähnchen durch langes Drücken', 'Maulwürfe');
        await r.neu('maulwurf'); gleich(await G(), st, 'Stand nach Neuladen', 'Maulwürfe');
        if (g === 1) { const w = st.m.findIndex((v, i) => v && !st.o[i]); await p.mouse.click(...await feld(w)); await p.waitForSelector('.overlay'); await p.click('.overlay .haupt'); gleich((await G()).w, 1, 'geweckt', 'Maulwürfe'); }
        for (let i = 0; i < st.m.length; i++) if (!st.m[i]) await p.evaluate(i => { const T = Zeitvertreib._laufend()._test; if (!T.G.o[i]) T.tippen(i); }, i);
        await p.waitForSelector('.overlay'); const t = await r.dialog(); if (/neue Bestzeit/.test(t) !== (g !== 1)) melde('Bestzeit: ' + t, 'Maulwürfe ' + g); await p.click('.overlay .haupt'); await p.waitForTimeout(60);
      }
      gleich(Object.keys((await r.stand('maulwurf')).best).sort(), ['g0', 'g2'], 'Bestzeiten', 'Maulwürfe'); await ende(r, 'Maulwürfe');
    },
    async wuerfel() {
      const r = await auf(), { p } = r; await p.evaluate(() => Zeitvertreib.starten('wuerfel')); await p.waitForTimeout(200);
      const st = () => p.evaluate(() => { const s = Zeitvertreib._laufend()._test.st; return { c: Array.from(s.c).join(''), z: s.zuege, h: s.hist.length, g: s.gemischt }; }), ruhe = () => p.waitForFunction(() => !Zeitvertreib._laufend()._test.beschaeftigt());
      await p.click('button:has-text("Mischen")'); await ruhe(); const start = await st(); gleich([start.z, start.g], [0, true], 'gemischt', 'Würfel');
      const m = await p.evaluate(() => { const q = document.querySelector('.zw-bild').getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, q.top]; });
      for (const [dx, dy, x, y] of [[60, 5, -60, 20], [5, 60, -60, 20], [-50, 20, 60, 40], [0, -60, 60, 40], [50, 20, 0, -80]]) { await ziehen(p, [m[0] + x, m[1] + y], [m[0] + x + dx, m[1] + y + dy]); await ruhe(); }
      const nach = await st(); gleich(nach.z, 5, 'fünf Wischzüge', 'Würfel'); await ziehen(p, [m[0], m[2] + 12], [m[0] + 90, m[2] + 30]); gleich((await st()).z, 5, 'Ansicht drehen ist kein Zug', 'Würfel');
      await r.neu('wuerfel'); gleich(await st(), nach, 'Stand nach Neuladen', 'Würfel');
      for (let i = 0; i < 5; i++) { await p.click('[aria-label="Zug zurücknehmen"]'); await ruhe(); } const zur = await st(); // nach Mittelscheiben ist der Würfel nur anders gehalten, nicht anders gemischt
      gleich([zur.c, zur.z], [start.c, 0], 'alles zurück', 'Würfel');
      await p.click('button:has-text("Hilfe")'); let n = 0; while (n++ < 260 && await p.evaluate(() => { const k = document.querySelector('.zw-hilfe:not([hidden]) button'); if (k) k.click(); return !!k; })) await ruhe();
      await p.waitForSelector('.overlay'); const t = await r.dialog(); if (!/geordnet/.test(t) || !/nur ohne Hilfe/.test(t)) melde('Gewinn mit Hilfe: ' + t, 'Würfel'); await p.click('button:has-text("Würfel ansehen")');
      await p.evaluate(() => { const T = Zeitvertreib._laufend()._test; T.setze(WUERFEL.CB.mv(WUERFEL.CB.solved(), 'R')); T.st.hilfe = false; T.st.zuege = 41; T.drehen("R'"); }); await p.waitForSelector('.overlay'); if (!/42 Züge – neuer Bestwert/.test(await r.dialog())) melde('Bestwert: ' + await r.dialog(), 'Würfel');
      const d = await r.stand('wuerfel'); gleich([d.best, d.geloest], [{ zuege: 42 }, 2], 'gespeichert', 'Würfel'); await ende(r, 'Würfel');
    },
    async schlange() {
      const r = await auf(), { p } = r; await p.evaluate(() => Zeitvertreib.starten('schlange')); await p.click('.fr-wahl button:nth-child(4)');
      // einfacher Mitspieler: geht zum Fisch, weicht sich selbst aus
      const spiele = (ziel) => p.evaluate(async ziel => { const T = Zeitvertreib._laufend()._test; let k = 0; while (T.G.n < ziel && k++ < 4000 && !document.querySelector('.overlay')) { const G = T.G, frei = ([x, y]) => !G.s.slice(0, -1).some(c => c[0] === x && c[1] === y), r = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(d => !(d[0] === -G.r[0] && d[1] === -G.r[1])).map(d => [(G.s[0][0] + d[0] + G.w) % G.w, (G.s[0][1] + d[1] + G.h) % G.h, d]).filter(frei).sort((a, b) => Math.abs(a[0] - G.f[0]) + Math.abs(a[1] - G.f[1]) - Math.abs(b[0] - G.f[0]) - Math.abs(b[1] - G.f[1])); if (r[0]) { G.r = r[0][2]; G.q = []; } T.schritt(); } T.malen(); return T.G.n; }, ziel);
      const box = await p.evaluate(() => { const q = document.querySelector('.sl-kasten').getBoundingClientRect(); return [q.left + 180, q.top + 200]; }); await ziehen(p, box, [box[0], box[1] - 60]); await p.waitForTimeout(500);
      const g = await p.evaluate(() => Zeitvertreib._laufend()._test.G.s.map(c => c.join())); if (!(+g[0].split(',')[1] < +g[2].split(',')[1])) melde('Wischen nach oben lenkt nicht: ' + g, 'Schlange');
      const n = await spiele(8); if (n < 8) melde('Mitspieler kam nur bis ' + n, 'Schlange'); await p.evaluate(() => Zeitvertreib.sammlung('frei')); if (!/angefangen/.test(await p.evaluate(() => document.querySelector('.zv-frei').textContent))) melde('Kachel zeigt „angefangen“ nicht', 'Schlange');
      const d = await r.stand('schlange'); await r.neu('schlange'); const G = await p.evaluate(() => { const G = Zeitvertreib._laufend()._test.G; return { s: G.s.map(c => c.join()).join(';'), n: G.n, f: G.f }; }); gleich(G, { s: d.spiel.s, n: d.spiel.n, f: d.spiel.f }, 'Stand nach Neuladen', 'Schlange');
      await p.evaluate(() => { const T = Zeitvertreib._laufend()._test; T.vorbei(); }); await p.waitForSelector('.overlay'); if (!/neuer Bestwert/.test(await r.dialog())) melde('Bestwert fehlt', 'Schlange');
      const e = await r.stand('schlange'); gleich([e.rekord, e.best, !!e.spiel], [n, { v3: n }, false], 'gespeichert', 'Schlange'); await p.click('button:has-text("Neue Runde")'); await ende(r, 'Schlange');
    },
    async kaputt() { // beschädigte Spielstände dürfen kein Spiel verhindern
      const F = { solitaer: [{ nr: 5, zuege: '0f1' }, { nr: 0, zuege: '' }, { nr: 5000, zuege: 'zzz' }, 7, { nr: 3, zuege: null }], maulwurf: [{ g: 9 }, { g: 0, m: '1', o: '0', t: 1 }, { g: 0, m: '', o: '1'.repeat(80), t: 0 }, 'x', { g: 0, m: '0'.repeat(80), o: '0'.repeat(80), t: 0 }], wuerfel: [{ c: '0'.repeat(54) }, { c: 5 }, [], { c: null, vm: [1] }, { hist: 3 }], schlange: [{ w: 15, h: 20, s: '1,1;9,9;3,3', r: [1, 0], f: [2, 2], n: 3 }, { w: 15 }, 'x', { w: 15, h: 20, s: '1,1;1,2;1,3', r: [5, 0], f: [2, 2] }, { w: 15, h: 20, s: '', r: [1, 0], f: [] }] };
      const r = await auf(), { p } = r;
      for (const [id, l] of Object.entries(F)) for (const [i, sp] of l.entries()) { const f = await p.evaluate(([id, sp]) => { document.querySelectorAll('.overlay').forEach(o => o.remove()); Object.assign(Spiel._stand().zv[id], { spiel: sp, best: 'x', gespielt: 5 }); try { Zeitvertreib.sammlung(); Zeitvertreib.starten(id); return document.querySelector('.zv-feld').children.length ? '' : 'leer'; } catch (e) { return e.message; } }, [id, sp]); if (f) melde(f, `${id} kaputt ${i}`); await p.waitForTimeout(40); }
      await ende(r, 'kaputt');
    }
  };
  await Promise.all((arg('spiel') ? arg('spiel').split(',') : Object.keys(TEILE)).map(async t => { const t0 = Date.now(); try { await TEILE[t](); } catch (e) { melde('Abbruch: ' + e.message.slice(0, 300), t); } console.log(t, ((Date.now() - t0) / 1000).toFixed(0) + ' s'); }));
  const n = bericht('Dauerspiele', befunde); await b.close(); s.zu(); process.exit(n ? 1 : 0);
})();
