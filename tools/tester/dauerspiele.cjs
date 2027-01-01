// Spiele ohne Punkte (Solitär, Drachenhort ohne Ende, Zauberwürfel, Seeschlange, Laderaum, Katersprung, Turmbau, Flipper; dazu das Weglegen im Drachenhort): spielen, weglegen, neu laden, weiterspielen, gewinnen, Bestwert; nie Perlen.
// Aufruf: node tools/tester/dauerspiele.cjs [--spiel=solitaer,drachenfrei,drachen,wuerfel,schlange,laderaum,katersprung,turmbau,flipper,kaputt]
const { chromium, server, seite, arg, bericht, GRUND } = require('./lib.cjs');
(async () => {
  const { loesen } = await import('../wunderstube/solitaer.mjs');
  const s = await server(), b = await chromium.launch(), befunde = [];
  const melde = (text, wo) => befunde.push({ art: 'Dauerspiel', text, wo });
  const gleich = (ist, soll, was, wo) => { if (JSON.stringify(ist) !== JSON.stringify(soll)) melde(`${was}: ${JSON.stringify(ist)}, erwartet ${JSON.stringify(soll)}`.slice(0, 260), wo); };
  const zv = o => Object.fromEntries(['solitaer', 'drachenfrei', 'drachen', 'wuerfel', 'schlange', 'laderaum', 'katersprung', 'turmbau', 'flipper'].map(id => [id, { level: 1, rekord: 0, sterne: {}, v: 1, gesehen: true, ...(o && o[id]) }]));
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
    async drachenfrei() {
      const r = await auf(), { p } = r; await p.evaluate(() => Zeitvertreib.starten('drachenfrei'));
      const art = await p.evaluate(() => { const T = Zeitvertreib._laufend()._test, aus = []; for (const [w, h, n, z] of [[8, 10, 10, 30], [10, 15, 24, 15], [13, 20, 45, 6]]) { let gut = 0, max = 0; for (let i = 0; i < z; i++) { const t = performance.now(), start = Math.floor(Math.random() * w * h), a = T.anlegen(w, h, n, start); max = Math.max(max, performance.now() - t); if (a.m[start]) aus.push('Start nicht frei'); if (a.m.reduce((x, y) => x + y, 0) !== n) aus.push('falsche Zahl'); if (a.sicher) gut++; } aus.push([w, gut / z, Math.round(max)]); } return aus; });
      console.log('Horte (Breite, Anteil ohne Raten, längste Erzeugung in ms):', JSON.stringify(art)); if (art.some(a => typeof a === 'string' || a[1] < 1)) melde('Erzeuger: ' + JSON.stringify(art), 'Drachen ohne Ende');
      const feld = async i => { const q = await p.evaluate(i => { const e = Zeitvertreib._laufend()._test.zellen()[i]; e.scrollIntoView({ block: 'nearest' }); const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }, i); return q; };
      const G = () => p.evaluate(() => { const g = Zeitvertreib._laufend()._test.G; return { g: g.g, m: g.m, o: g.o, w: g.w }; });
      for (const g of [0, 1, 2]) {
        if (g) await p.click(`.fr-wahl button:nth-child(${g + 1})`); await p.mouse.click(...await feld(30)); let st = await G(); gleich(st.g, g, 'Größe', 'Drachen ohne Ende');
        const mw = st.m.findIndex((v, i) => v && !st.o[i]), q = await feld(mw); await p.mouse.move(...q); await p.mouse.down(); await p.waitForTimeout(480); await p.mouse.up(); st = await G(); gleich(st.o[mw], 2, 'Schild durch langes Drücken', 'Drachen ohne Ende');
        await r.neu('drachenfrei'); gleich(await G(), st, 'Stand nach Neuladen', 'Drachen ohne Ende');
        if (g === 1) { const w = st.m.findIndex((v, i) => v && !st.o[i]); await p.mouse.click(...await feld(w)); await p.waitForSelector('.overlay'); await p.click('.overlay .haupt'); gleich((await G()).w, 1, 'geweckt', 'Drachen ohne Ende'); }
        for (let i = 0; i < st.m.length; i++) if (!st.m[i]) await p.evaluate(i => { const T = Zeitvertreib._laufend()._test; if (!T.G.o[i]) T.tippen(i); }, i);
        await p.waitForSelector('.overlay'); const t = await r.dialog(); if (/neue Bestzeit/.test(t) !== (g !== 1)) melde('Bestzeit: ' + t, 'Drachen ohne Ende ' + g); await p.click('.overlay .haupt'); await p.waitForTimeout(60);
      }
      gleich(Object.keys((await r.stand('drachenfrei')).best).sort(), ['g0', 'g2'], 'Bestzeiten', 'Drachen ohne Ende'); await ende(r, 'Drachen ohne Ende');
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
      // Hilfe: Muster mitwischen, halbe Drehung, ↺ und Ausrichten behalten denselben Weg; die Buchstaben passen zur Ansicht
      await p.click('button:has-text("Ausrichten")'); await ruhe(); if (!/Schritt 1 von 7.*Ziel:.*Teil 1 von/.test(await p.textContent('.zw-hilfe'))) melde('Ausrichten zeigt den Schritt nicht', 'Würfel'); if (/Buchstaben passen/.test(await p.textContent('.zw-hilfe'))) melde('nach Ausrichten passt die Ansicht nicht', 'Würfel');
      const wo = () => p.evaluate(() => { const o = Zeitvertreib._laufend()._test.stelle(); return o && { i: o.i, art: o.t.art, mal: o.t.mal, n: o.n, L: o.t.muster.length }; }), klick = async t => { await p.click(`.zw-machen button:has-text("${t}")`); await ruhe(); };
      let w = await wo(); for (let j = 0; j < 60 && w.art !== 'eckeRein'; j++) { await klick('Diesen Zug'); const v = await wo(); if (v.i !== w.i + 1) melde(`Weg springt von ${w.i} auf ${v.i}`, 'Würfel'); w = v; }
      await p.evaluate(() => { const T = Zeitvertreib._laufend()._test; T.drehen(T.stelle().m); }); await ruhe(); gleich((await wo()).i, w.i + 1, 'selbst gedreht', 'Würfel'); gleich(await p.locator('.zw-zuege .war').count(), 1, 'erledigte Züge', 'Würfel');
      await p.click('[aria-label="Zug zurücknehmen"]'); await ruhe(); gleich((await wo()).i, w.i, 'nach ↺', 'Würfel'); await klick('Ganze'); await klick('Diesen Zug');
      await p.click('.fr-knoepfe button:has-text("Hilfe")'); // zu und wieder auf
      await p.click('.fr-knoepfe button:has-text("Hilfe")'); let n = 0; while (n++ < 260 && await p.evaluate(() => { const k = document.querySelector('.zw-hilfe:not([hidden]) button'); if (k) k.click(); return !!k; })) await ruhe();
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
    async drachen() { // Level weglegen und fortsetzen, ↺ beginnt neu, Tagesrätsel berührt den Stand nicht; alte Bestzeiten der „Maulwürfe“ ziehen um
      const r = await auf({ zv: { drachen: { level: 60 } } }), { p } = r, nr = 45, lage = () => p.evaluate(() => { const l = Zeitvertreib._laufend()._test.lage(); return JSON.stringify([l.offen, l.schild, l.wach, l.herzen]); });
      const los = opt => p.evaluate(([nr, opt]) => Zeitvertreib.starten('drachen', nr, opt), [nr, opt]); await los(); const leer = await lage();
      await p.evaluate(nr => { const L = WUNDERSTUBE_LEVEL.drachen[nr - 1], T = Zeitvertreib._laufend()._test; T.tippen(L.start); T.tippen(L.d[0]); }, nr); const mitte = await lage(); if (mitte === leer) melde('Tippen bewirkt nichts', 'Drachenhort');
      await p.evaluate(() => Zeitvertreib.pfad('drachen')); await los(); gleich(await lage(), mitte, 'fortgesetzt', 'Drachenhort');
      await p.evaluate(() => Zeitvertreib.starten('drachen', 46)); if (JSON.parse(await lage())[0].some(Boolean)) melde('Stand gilt für ein anderes Level', 'Drachenhort');
      await los({ tages: true }); gleich(await lage(), leer, 'Tagesrätsel beginnt leer', 'Drachenhort'); await los(); gleich(await lage(), mitte, 'nach Tagesrätsel', 'Drachenhort');
      await p.click('[aria-label="Neu beginnen"]'); gleich(await lage(), leer, 'neu begonnen', 'Drachenhort');
      await p.evaluate(() => { Zeitvertreib.pfad('drachen'); const zv = Spiel._stand().zv; delete zv.drachenfrei; zv.maulwurf = { level: 1, rekord: 0, sterne: {}, v: 1, gesehen: true, best: { g1: 99 } }; Zeitvertreib.pfad('drachen'); }); await p.click('button:has-text("Drachenhort ohne Ende")');
      if (!/Bestzeit 1:39/.test(await p.evaluate(() => { document.querySelector('.fr-wahl button:nth-child(2)').click(); return document.querySelector('.zv-aufgabe').textContent; }))) melde('alte Bestzeit nicht übernommen', 'Drachenhort'); gleich(await p.evaluate(() => 'maulwurf' in Spiel._stand().zv), false, 'alter Eintrag weg', 'Drachenhort');
      await ende(r, 'Drachenhort');
    },
    async laderaum() {
      const r = await auf({ zv: { laderaum: { rekord: 7 } } }), { p } = r; await p.evaluate(() => Zeitvertreib.starten('laderaum')); if (!/Rekord 7/.test(await p.textContent('.zv-aufgabe'))) melde('alter Rekord fehlt', 'Laderaum');
      const zug = () => p.evaluate(async () => { const I = Zeitvertreib._laufend(), T = I._test; for (const [i, h] of I._hand().entries()) if (h) for (let y = 7; y >= 0; y--) for (let x = 0; x < 8; x++) if (T.passt(h.form, x, y)) { const ok = I._setzen(i, x, y); return ok ? 1 : 2; } return 0; });
      const lage = () => p.evaluate(() => { const I = Zeitvertreib._laufend(); return [I._test.g, I._hand(), I._test.punkte]; });
      for (let i = 0; i < 4; i++) await zug(); await p.waitForTimeout(1200); const vor = await lage(); await r.neu('laderaum'); gleich(await lage(), vor, 'Stand nach Neuladen', 'Laderaum');
      for (let i = 0; i < 400 && !(await p.$('.overlay')); i++) if (await zug() !== 1) await p.waitForTimeout(150);
      await p.waitForSelector('.overlay'); const t = await r.dialog(), d = await r.stand('laderaum'); if (!/neuer Rekord/.test(t) || d.rekord <= 7 || d.spiel) melde('Rundenende: ' + t + JSON.stringify(d), 'Laderaum');
      await p.click('button:has-text("Neue Runde")'); gleich((await lage())[2], 0, 'neue Runde', 'Laderaum'); await ende(r, 'Laderaum');
    },
    async katersprung() {
      const r = await auf(), { p } = r; await p.evaluate(() => Zeitvertreib.starten('katersprung')); const m = await p.evaluate(() => { const q = document.querySelector('.sl-kasten').getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; });
      await p.mouse.click(...m); await p.waitForTimeout(150); await p.mouse.move(...m); await p.mouse.down(); await p.waitForTimeout(120); const y = await p.evaluate(() => Zeitvertreib._laufend()._test.G.y); await p.mouse.up(); if (!(y > 10)) melde('Tippen springt nicht: ' + y, 'Katersprung');
      // Mitspieler rechnet voraus: springt nur bei Gefahr. Zeigt, wie weit man kommen kann (faire Abstände) und dass der Lauf schneller wird.
      const lauf = (tempo, ziel) => p.evaluate(async ([tempo, ziel]) => {
        const I = Zeitvertreib._laufend(), T = I._test; document.querySelectorAll('.fr-wahl button')[tempo].click(); const w = document.querySelector('.overlay .haupt'); if (w) w.click(); I.neu(true); T.laeuft = true; const v0 = T.G.v, dt = 1 / 60, K = T.KX;
        const gefahr = (halten, springt) => { const G = T.G; let { y, vy, spruenge } = G, schub = 0.22; if (springt) { vy = spruenge ? 330 : 390; } const ob = G.ob.filter(o => !o.vorbei && !(o.art === 'pilz')).map(o => ({ ...o }));
          for (let t = 0; t < 1.3; t += dt) { if (springt && t < halten && schub > 0 && vy > 0) { vy += 900 * dt; schub -= dt; } if (y > 0 || vy > 0) { vy -= 1150 * dt; y = Math.max(0, y + vy * dt); if (!y) vy = 0; } for (const o of ob) { o.x -= G.v * dt * (o.kraehe ? 1.25 : 1); if (Math.abs(o.x - K) < o.w / 2 + 11 && (o.kraehe ? Math.abs(y + 15 - o.y) < 24 : y < o.h - 2)) return t; } } return 9; };
        let n = 0, h = 0; while (T.G.m < ziel && T.G.herzen > 0 && n++ < 60 * 900) { const G = T.G; if (h > 0) { h -= dt; if (h <= 0) T.los(); } if (G.spruenge < 2 && gefahr(0, false) < 0.32) { const a = gefahr(0, true), b = gefahr(0.22, true); if (Math.max(a, b) > gefahr(0, false)) { T.springen(); h = b > a ? 0.22 : 0.02; } } T.schritt(dt); }
        T.laeuft = false; T.malen(); return { m: Math.floor(T.G.m), herzen: T.G.herzen, schneller: Math.round(T.G.v / v0 * 100) / 100, taler: T.G.taler, v: Math.round(T.G.v) }; }, [tempo, ziel]);
      const erg = []; for (const [t, z] of [[0, 500], [1, 900], [2, 700]]) erg.push(await lauf(t, z)); console.log('Katersprung, Mitspieler (gemütlich, wird schneller, wild):', JSON.stringify(erg)); if (erg[0].m < 500 || erg[1].m < 400 || erg[1].schneller < 1.5) melde('Mitspieler: ' + JSON.stringify(erg), 'Katersprung');
      await p.evaluate(() => { const I = Zeitvertreib._laufend(); document.querySelectorAll('.fr-wahl button')[1].click(); const w = document.querySelector('.overlay .haupt'); if (w) w.click(); I.neu(true); Object.assign(I._test.G, { m: 321.4, v: 260, herzen: 2, taler: 14 }); }); await r.neu('katersprung').catch(() => {}); // ohne Verlassen neu geladen: alter Stand
      await p.evaluate(() => { Object.assign(Zeitvertreib._laufend()._test.G, { m: 321.4, v: 260, herzen: 2, taler: 14 }); Zeitvertreib.sammlung('frei'); }); await r.neu('katersprung'); gleich(await p.evaluate(() => { const G = Zeitvertreib._laufend()._test.G; return [G.m, G.v, G.herzen, G.taler]; }), [321, 260, 2, 14], 'Stand nach Neuladen', 'Katersprung');
      await p.evaluate(() => { const T = Zeitvertreib._laufend()._test; T.stolpern(); T.G.hit = 0; T.stolpern(); }); await p.waitForSelector('.overlay'); if (!/321 Meter.*neuer Bestwert/.test(await r.dialog())) melde('Ende: ' + await r.dialog(), 'Katersprung');
      const d = await r.stand('katersprung'); gleich([d.rekord >= 321, d.best.v1, !!d.spiel], [true, 321, false], 'gespeichert', 'Katersprung'); await p.click('button:has-text("Neuer Lauf")'); await ende(r, 'Katersprung');
    },
    async turmbau() {
      const r = await auf(), { p } = r; await p.evaluate(() => Zeitvertreib.starten('turmbau')); const m = await p.evaluate(() => { const q = document.querySelector('.sl-kasten').getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; });
      const st = () => p.evaluate(() => { const G = Zeitvertreib._laufend()._test.G; return { x: G.p.x, y: G.p.y, f: JSON.stringify(G.p.f), n: G.nr }; }); const a = await st(); await ziehen(p, m, [m[0] - 70, m[1]]); const b1 = await st(); if (!(b1.x < a.x)) melde('Wischen verschiebt nicht', 'Turmbau');
      await p.mouse.click(...m); if ((await st()).f === b1.f) melde('Tippen dreht nicht', 'Turmbau'); await p.evaluate(([X, Y]) => { const k = document.querySelector('.sl-kasten'), e = (t, y) => k.dispatchEvent(new PointerEvent(t, { clientX: X, clientY: y, pointerId: 1, bubbles: true, cancelable: true })); e('pointerdown', Y); e('pointermove', Y + 40); e('pointermove', Y + 80); e('pointerup', Y + 80); }, m); /* in einem Zug, damit die Wischdauer nicht von der Rechnerlast abhängt */ if ((await st()).n === a.n) melde('Wisch nach unten lässt nicht fallen', 'Turmbau');
      // Mitspieler: bester Platz nach Höhe, Lücken und Unebenheit; prüft, dass die Bausteine spielbar sind
      const bauen = ziel => p.evaluate(ziel => { const I = Zeitvertreib._laufend(), T = I._test, { B, H } = T; let k = 0;
        const wert = g => { let h = [], l = 0, voll = 0; for (let y = 0; y < H; y++) if (g.slice(y * B, y * B + B).every(Boolean)) voll++; for (let x = 0; x < B; x++) { let y = 0; while (y < H && !g[y * B + x]) y++; h.push(H - y); for (; y < H; y++) if (!g[y * B + x]) l++; } return 0.76 * voll - 0.51 * h.reduce((s, v) => s + v, 0) - 0.6 * l - 0.18 * h.slice(1).reduce((s, v, i) => s + Math.abs(v - h[i]), 0); };
        while (T.G.p && T.G.n < ziel && k++ < 3000) { let best = null, f = T.G.p.f; for (let d = 0; d < 4; d++) { for (let x = 0; x < B; x++) { if (!T.passt(f, x, 0)) continue; let y = 0; while (T.passt(f, x, y + 1)) y++; const g = T.G.g.slice(); f.forEach(([a, b]) => { g[(y + b) * B + x + a] = 1; }); const w = wert(g); if (!best || w > best.w) best = { w, x, f }; } f = T.drehe(f); } if (!best) { T.fallen(); T.raeumen(); continue; } T.G.p.f = best.f; T.G.p.x = best.x; T.fallen(); T.raeumen(); } return { n: T.G.n, steine: k, vorbei: !T.G.p }; }, ziel);
      const e1 = await bauen(40); console.log('Turmbau, Mitspieler:', JSON.stringify(e1)); if (e1.n < 25) melde('Mitspieler kam nur bis ' + e1.n, 'Turmbau');
      if (e1.vorbei) { await p.waitForSelector('.overlay'); await p.click('button:has-text("Neuer Turm")'); await bauen(3); }
      const lage = () => p.evaluate(() => { const G = Zeitvertreib._laufend()._test.G; return { g: G.g, n: G.n, p: G.p.f }; }); const vor = await lage(); await p.evaluate(() => Zeitvertreib.sammlung('frei')); await r.neu('turmbau'); gleich(await lage(), vor, 'Stand nach Neuladen', 'Turmbau');
      for (let i = 0; i < 80 && !(await p.$('.overlay')); i++) { await p.evaluate(() => { const T = Zeitvertreib._laufend()._test; if (T.G.p) { T.fallen(); T.raeumen(); } }); if (i > 20) await p.waitForTimeout(60); } await p.waitForSelector('.overlay'); if (!/Lagen? hoch/.test(await r.dialog())) melde('Ende: ' + await r.dialog(), 'Turmbau');
      const d = await r.stand('turmbau'); if (!d.rekord || d.spiel || d.best.v0 == null) melde('gespeichert: ' + JSON.stringify(d), 'Turmbau'); await p.click('button:has-text("Neuer Turm")'); await ende(r, 'Turmbau');
    },
    async flipper() { // die Physik selbst prüft tools/wunderstube/flipper.mjs
      const r = await auf(), { p } = r; await p.evaluate(() => Zeitvertreib.starten('flipper')); const q = await p.evaluate(() => { const q = document.querySelector('.fl-kasten').getBoundingClientRect(); return [q.left, q.top, q.width, q.height]; }), links = [q[0] + q[2] * 0.25, q[1] + q[3] * 0.7], rechts = [q[0] + q[2] * 0.75, q[1] + q[3] * 0.7];
      const st = () => p.evaluate(() => { const g = Zeitvertreib._laufend()._test.g; return { lage: g.lage, y: g.kugel && g.kugel.y, a: g.T.flipper.map(f => f.a), feder: g.feder }; });
      await p.mouse.move(...links); await p.mouse.down(); await p.waitForFunction(() => Zeitvertreib._laufend()._test.g.feder > 0.7); await p.mouse.up(); await p.waitForFunction(() => Zeitvertreib._laufend()._test.g.lage === 'spiel', null, { timeout: 3000 });
      for (const [i, punkt] of [[0, links], [1, rechts]]) { await p.mouse.move(...punkt); await p.mouse.down(); await p.waitForTimeout(220); const a = (await st()).a; await p.mouse.up(); if (!(a[i] < -0.3 && a[1 - i] > 0.4)) melde(`Flipper ${i}: ${a}`, 'Flipper'); await p.waitForTimeout(200); }
      const soll = { r: 1, p: 4321, k: 3, s: 2, z: 1, f: 2, x: 3, n: [1, 0, 0, 1], m: [0, 1, 0, 0], t: 2, a: 5, d: [0, 1], fu: 0, st: 11 }; gleich(await p.evaluate(s => { delete s.fu; return Zeitvertreib._laufend()._test.setze(s); }, { ...soll }), true, 'Stand setzen', 'Flipper'); await p.evaluate(() => Zeitvertreib.sammlung('frei')); gleich((await r.stand('flipper')).spiel, soll, 'gespeichert', 'Flipper');
      await r.neu('flipper'); gleich(await p.evaluate(() => Zeitvertreib._laufend()._test.g.sichern()), soll, 'Stand nach Neuladen', 'Flipper');
      await p.evaluate(() => { const g = Zeitvertreib._laufend()._test.g; g.kugeln = 1; g.lage = 'spiel'; g.schutz = 0; g.kugel = { x: 185, y: 735, vx: 0, vy: 400 }; }); await p.waitForSelector('.overlay'); if (!/4\.321 Punkte.*neuer Bestwert/.test(await r.dialog())) melde('Ende: ' + await r.dialog(), 'Flipper');
      const d = await r.stand('flipper'); gleich([d.rekord, d.best, !!d.spiel], [4321, { v0: 4321 }, false], 'nach dem Ende', 'Flipper'); await p.click('button:has-text("Neues Spiel")'); gleich((await st()).lage, 'start', 'neues Spiel', 'Flipper'); await ende(r, 'Flipper');
    },
    async kaputt() { // beschädigte Spielstände dürfen kein Spiel verhindern
      const F = { solitaer: [{ nr: 5, zuege: '0f1' }, { nr: 0, zuege: '' }, { nr: 5000, zuege: 'zzz' }, 7, { nr: 3, zuege: null }], drachenfrei: [{ g: 9 }, { g: 0, m: '1', o: '0', t: 1 }, { g: 0, m: '', o: '1'.repeat(80), t: 0 }, 'x', { g: 0, m: '0'.repeat(80), o: '0'.repeat(80), t: 0 }], wuerfel: [{ c: '0'.repeat(54) }, { c: 5 }, [], { c: null, vm: [1] }, { hist: 3 }], schlange: [{ w: 15, h: 20, s: '1,1;9,9;3,3', r: [1, 0], f: [2, 2], n: 3 }, { w: 15 }, 'x', { w: 15, h: 20, s: '1,1;1,2;1,3', r: [5, 0], f: [2, 2] }, { w: 15, h: 20, s: '', r: [1, 0], f: [] }],
        laderaum: [{ g: 'x' }, { g: '0'.repeat(64), h: [0, 0, 0], p: 1 }, { g: '9'.repeat(64), h: [[0, 0], 0, 0] }, { g: '0'.repeat(64), h: [[99, 0], 0, 0] }, 5], katersprung: [{ t: 9, m: 50, h: 2 }, { t: 1, m: 'x', h: 2 }, { t: 1, m: 50, h: 9 }, 'x', []], turmbau: [{ t: 0, g: [1] }, { t: 0, g: new Array(135).fill(0), p: [0, 0, 0, [[5, 5]]] }, { t: 0, g: new Array(135).fill(1), p: [0, 0, 0, [[0, 0], [1, 0]]] }, 'x', { t: 0, g: new Array(135).fill('a'), p: [0, 0, 0, [[0, 0], [1, 0]]] }], flipper: [{ r: 0, p: -1 }, { r: 1, p: 5, k: 2, s: 9, z: 0 }, 'x', { r: 0, p: 5, k: 2, s: 0, z: 0, f: 1, x: 1, n: [1], m: [], t: 0, a: 1, d: [] }], drachen: [{ nr: 1, o: '1'.repeat(42) }, { nr: 1, o: 'x' }, 3] };
      const r = await auf(), { p } = r;
      for (const [id, l] of Object.entries(F)) for (const [i, sp] of l.entries()) { const f = await p.evaluate(([id, sp]) => { document.querySelectorAll('.overlay').forEach(o => o.remove()); Object.assign(Spiel._stand().zv[id], { spiel: sp, best: 'x', gespielt: 5 }); try { Zeitvertreib.sammlung(); Zeitvertreib.starten(id); return document.querySelector('.zv-feld').children.length ? '' : 'leer'; } catch (e) { return e.message; } }, [id, sp]); if (f) melde(f, `${id} kaputt ${i}`); await p.waitForTimeout(40); }
      await ende(r, 'kaputt');
    }
  };
  await Promise.all((arg('spiel') ? arg('spiel').split(',') : Object.keys(TEILE)).map(async t => { const t0 = Date.now(); try { await TEILE[t](); } catch (e) { melde('Abbruch: ' + e.message.slice(0, 300), t); } console.log(t, ((Date.now() - t0) / 1000).toFixed(0) + ' s'); }));
  const n = bericht('Dauerspiele', befunde); await b.close(); s.zu(); process.exit(n ? 1 : 0);
})();
