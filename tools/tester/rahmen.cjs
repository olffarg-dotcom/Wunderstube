// Prüft alles rund um die Rätsel: Neuinstallation, alle Schirme in allen Darstellungen, Zurück-Taste, Kabinett, Spielstand, Neustart, offline.
// Aufruf: node tools/tester/rahmen.cjs [--teil=neu,schirme,zurueck,konto,stand,doppelt,offline] [--geraet=…] [--bilder] [--aus=Ordner]
const fs = require('fs'), path = require('path'), { chromium, server, seite, verteilen, arg, bericht, GRUND, GERAETE } = require('./lib.cjs');
const S = 'geschichten-spiel.stand.v1';
const VOLL = { ...GRUND, perlen: 1234, leserName: 'Testleser', letztesBuch: 'schatzinsel' };
(async () => {
  const s = await server(), b = await chromium.launch(), befunde = [], ordner = arg('aus', '/tmp/spieltest'); fs.mkdirSync(ordner, { recursive: true });
  const melde = (art, text, wo) => befunde.push({ art, text, wo });
  const foto = async (p, name) => { if (arg('bilder')) await p.screenshot({ path: path.join(ordner, name + '.png') }); };
  const holen = async (p, fehler, wo) => { befunde.push(...await p.evaluate(() => T.befunde).catch(() => [])); for (const f of new Set(fehler)) melde('Browser', f, wo); };
  const neueSeite = opt => seite(b, s.url, { raffer: 10, ...opt });
  // Alles gelöst: füllt Sammlung, Logbuch, Fabelbuch, Register
  const allesGeloest = p => p.evaluate(() => { const st = Spiel._stand(); for (const w of Buecher.alle()) { for (const l of w.levels) { st.sterne[l.id] = 3; const g = l.belohnung || {}; if (g.gegenstand) (st.gegenstaende = st.gegenstaende || []).push(g.gegenstand); if (g.titel) (st.titel = st.titel || []).push(g.titel); } Spiel.konto.buch(w.id).ep = w.levels.reduce((a, l) => a + l.belohnung.ep, 0); Spiel.konto.meilensteine(w.id); }
    st.zv = {}; for (const sp of Zeitvertreib.spiele) st.zv[sp.id] = { level: 200, rekord: 5, gesehen: true, sterne: Object.fromEntries(Array.from({ length: 200 }, (_, i) => [i + 1, 3])), v: sp.id === 'schatzkammer' ? 2 : 1 }; Spiel.konto.speichern(); });
  const SCHIRME = { // Name → Funktion in der Seite
    Bibliothek: () => Regal.start(), Buchseite: () => Regal.buchseite('schatzinsel'), 'Buchseite lang': () => Regal.buchseite('nautilus1'), Uebersicht: () => { Buecher.waehlen('schatzinsel'); Spiel.uebersicht(); }, Register: () => { Regal.buchseite('silbersee'); Regal.register('silbersee'); }, Autor: () => { Regal.buchseite('silbersee'); Regal.autor('may'); },
    Szene: () => { Buecher.waehlen('schatzinsel'); Spiel.reise(Spiel.levels()[0]); }, 'Kabinett Leser': () => { Buecher.waehlen('schatzinsel'); Kabinett.zeigen(() => Regal.buchseite('schatzinsel'), 'leser'); }, 'Kabinett Sammlung': () => Kabinett.zeigen(null, 'sammlung'), 'Kabinett Logbuch': () => Kabinett.zeigen(null, 'logbuch'), 'Kabinett Zahlen': () => Kabinett.zeigen(null, 'statistik'),
    Wunderstube: () => Zeitvertreib.sammlung(), Fabelbuch: () => Zeitvertreib.fabelbuch(), Levelpfad: () => Zeitvertreib.pfad('runen'), Minispiel: () => Zeitvertreib.starten('runen', 5), Laderaum: () => Zeitvertreib.starten('laderaum'), 'Spiele ohne Punkte': () => Zeitvertreib.sammlung('frei'), Solitaer: () => Zeitvertreib.starten('solitaer'), 'Drachen ohne Ende': () => Zeitvertreib.starten('drachenfrei'), Katersprung: () => Zeitvertreib.starten('katersprung'), Turmbau: () => Zeitvertreib.starten('turmbau'), Flipper: () => Zeitvertreib.starten('flipper'), Wuerfel: () => Zeitvertreib.starten('wuerfel'), Schlange: () => Zeitvertreib.starten('schlange'),
    Einstellungen: () => { Menue.einstellungen(); document.querySelectorAll('details').forEach(d => { d.open = true; }); }, 'Ueber das Spiel': () => { Menue.ueber(); document.querySelectorAll('details').forEach(d => { d.open = true; }); }, 'Hoerbuch Auswahl': () => { Buecher.waehlen('schatzinsel'); Hoerbuch.auswahl('spiel'); }, 'Original Auswahl': () => { Buecher.waehlen('schatzinsel'); Hoerbuch.auswahl('original'); }, 'Code eingeben': () => { Menue.einstellungen(); Hoerbuch.codeFenster(null, () => {}); }, Hoerbuch: () => { Buecher.waehlen('schatzinsel'); Hoerbuch.abspielen(Spiel.levels()[0]); }
  };
  const TEILE = {
    async neu() { // leeres Gerät: Einführung, erstes Buch, Hinweis, erste Szene, erstes Rätsel, Wunderstube
      await Promise.all(Object.keys(GERAETE).map(async geraet => {
        const { p, kx, fehler } = await neueSeite({ geraet }); const wo = 'neu ' + geraet; await p.evaluate(w => { T.wo = w; }, wo); await p.waitForTimeout(800); await foto(p, wo + ' 0');
        const kn = t => p.evaluate(t => { T.schirm(); const k = T.knopf(t); if (!k) { T.melde('Ablauf', 'Knopf fehlt: ' + t); return false; } return T.tipp(k); }, t);
        if (await p.evaluate(() => Spiel._stand().perlen) !== 10) melde('Konto', 'Startperlen sind nicht 10', wo);
        for (const t of ['Weiter', 'Weiter', 'Weiter', 'Los geht’s']) { await kn(t); await p.waitForTimeout(60); } await foto(p, wo + ' 1 Bibliothek');
        await p.evaluate(() => { T.schirm(); Regal.buchseite(Buecher.alle()[0].id); T.schirm(); }); await foto(p, wo + ' 2 Buchseite'); await p.evaluate(() => T.tipp(document.querySelector('.bs-knoepfe .haupt'))); await p.waitForTimeout(100); await foto(p, wo + ' 3 Hinweis');
        await kn('Verstanden – weiter'); await p.waitForTimeout(900); await foto(p, wo + ' 4 Szene'); await kn('Zur Aufgabe'); await p.waitForTimeout(200); await foto(p, wo + ' 5 Erklaerung'); await kn('Los geht’s'); await p.waitForTimeout(100); await p.evaluate(() => { T.schirm(); T.konto(); }); await foto(p, wo + ' 6 Raetsel');
        await p.evaluate(() => { Zeitvertreib.sammlung(); T.schirm(); }); await foto(p, wo + ' 7 Wunderstube');
        const offen = await p.evaluate(() => Buecher.alle().map(w => { Buecher.waehlen(w.id); return [w.id, Spiel.levels().filter(l => Spiel.freigeschaltet(l)).length]; })); for (const [id, n] of offen) if (n !== 1) melde('Ablauf', `neu: ${id} hat ${n} offene Level`, wo);
        for (const sp of await p.evaluate(() => Zeitvertreib.spiele.map(x => x.id))) { await p.evaluate(id => { T.wo = 'neu ' + id; Zeitvertreib.starten(id); if (!T.dialog()) T.melde('Ablauf', 'Regeln erscheinen beim ersten Mal nicht'); T.schirm(); }, sp); }
        await holen(p, fehler, wo); await kx.close();
      }));
    },
    async schirme() { // jeder Schirm × Gerät × Darstellung × Schriftgröße, leer und mit vollem Stand
      const auf = []; for (const geraet of arg('geraet') ? [arg('geraet')] : Object.keys(GERAETE)) for (const [thema, schrift] of [['hell', 'normal'], ['dunkel', 'gross'], ['blau', 'normal'], ['hell', 'gross']]) auf.push([geraet, thema, schrift]);
      await verteilen(auf, 4, async ([geraet, thema, schrift]) => {
        const { p, kx, fehler } = await neueSeite({ geraet, stand: VOLL, einst: { thema, schrift, regal3d: false } });
        for (const voll of [false, true]) { if (voll) await allesGeloest(p);
          for (const [name, f] of Object.entries(SCHIRME)) { const wo = `${name}${voll ? ' voll' : ''} ${geraet} ${thema} ${schrift}`; await p.evaluate(w => { document.querySelectorAll('.overlay').forEach(o => o.remove()); T.wo = w; }, wo); try { await p.evaluate(f); } catch (e) { melde('Programmfehler', e.message.slice(0, 200), wo); continue; } await p.waitForTimeout(60); await p.evaluate(() => { T.schirm(); T.kontrast(); }); await foto(p, wo); } }
        await holen(p, fehler, `${geraet} ${thema}`); await kx.close();
      });
    },
    async zurueck() { // Android-Zurück: jeder Schirm muss eine Ebene zurückgehen, erst die Startseite verlässt das Spiel
      const { p, kx, fehler } = await neueSeite({ stand: VOLL, einst: { regal3d: false } }); await allesGeloest(p);
      for (const [name, f] of Object.entries(SCHIRME)) { await p.evaluate(() => { document.querySelectorAll('.overlay').forEach(o => o.remove()); Regal.start(); }); await p.evaluate(f); await p.waitForTimeout(120);
        await p.evaluate(() => document.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))); const bild = () => p.evaluate(() => document.getElementById('spiel').innerHTML.length + '|' + (document.querySelector('#spiel .schirm') || {}).className + '|' + document.querySelectorAll('.overlay').length); const vor = await bild();
        await p.evaluate(() => history.back()); await p.waitForTimeout(150); const nach = await bild(), beenden = await p.evaluate(() => /Beenden/.test(document.getElementById('spiel').textContent));
        if (name === 'Bibliothek') { if (!beenden) melde('Zurück', 'Startseite: kein Hinweis „noch einmal zurück“', name); } else if (beenden) melde('Zurück', 'verlässt das Spiel statt eine Ebene zurückzugehen', name); else if (vor === nach) melde('Zurück', 'Zurück bewirkt nichts', name); }
      await holen(p, fehler, 'zurück'); await kx.close();
    },
    async konto() { // Kabinett kaufen, Preise, nie unter 0, Meilenstein nur einmal, Tagesrätsel doppelt nur einmal
      const { p, kx, fehler } = await neueSeite({ stand: { ...GRUND, perlen: 1301 } });
      const r = await p.evaluate(async () => { T.wo = 'Kabinett'; Buecher.waehlen('schatzinsel'); Kabinett.zeigen(null, 'leser'); let n = 0, k; while ((k = [...document.querySelectorAll('.eig button')].find(b => !b.disabled)) && n < 40) { const alt = k; T.tipp(k); if (!alt.disabled) alt.click(); n++; await T.warte(3); T.schirm(); T.konto(); } return { n, perlen: Spiel._stand().perlen, eig: Spiel.konto.autor().avatar.eig }; });
      if (r.perlen !== 1301 - 5 * 260) melde('Konto', `Kabinett: ${r.perlen} Perlen übrig, erwartet 1 (${JSON.stringify(r.eig)}, ${r.n} Käufe)`, 'Kabinett');
      if (Object.values(r.eig).some(x => x > 3)) melde('Konto', 'Eigenschaft über Stufe 3', 'Kabinett');
      const t = await p.evaluate(async () => { const st = Spiel._stand(), tr = Zeitvertreib.tagesRaetsel(); const aus = []; for (let i = 0; i < 2; i++) { const p0 = st.perlen; const sp = Zeitvertreib.spiele.find(x => x.id === tr.sp.id), alt = sp.starten; let c; sp.starten = (f, ctx) => { c = ctx; return alt(f, ctx); }; Zeitvertreib.starten(tr.sp.id, tr.nr, { tages: true }); c.gewonnen(3, ''); c.gewonnen(3, ''); sp.starten = alt; aus.push(st.perlen - p0); } return aus; });
      if (t.join() !== '6,0') melde('Konto', `Tagesrätsel gibt ${t.join(' und ')} Perlen, erwartet 6 und 0`, 'Tagesrätsel');
      await holen(p, fehler, 'konto'); await kx.close();
    },
    async perlen() { // Perlen je Level nur einmal, Verbesserung zahlt nur neue Sterne, Bonusperlen einmal, Zurücksetzen nach lauter 3 Sternen
      const alt = { ...GRUND, zv: { schatzkammer: { level: 6, rekord: 0, sterne: { 5: 2 }, v: 2 } }, sterne: { k01_l02: 3 } };
      const { p, kx, fehler } = await neueSeite({ stand: alt });
      const r = await p.evaluate(async () => {
        const st = Spiel._stand(), aus = {};
        const mini = (id, nr, s, mehr) => { const p0 = st.perlen, sp = Zeitvertreib.spiele.find(x => x.id === id), vorher = sp.starten; let c; sp.starten = (f, ctx) => { c = ctx; return vorher(f, ctx); }; Zeitvertreib.starten(id, nr); sp.starten = vorher; c.gewonnen(s, '', mehr); T.wo = `${id} ${nr}`; T.schirm(); return st.perlen - p0; };
        aus.mini = [mini('traenke', 1, 2), mini('traenke', 1, 2), mini('traenke', 1, 3), mini('traenke', 1, 3)];
        for (let i = 2; i < 10; i++) st.zv.traenke.sterne[i] = 3; st.zv.traenke.level = 10;
        aus.meister = [mini('traenke', 10, 1), mini('traenke', 10, 3), mini('traenke', 10, 3)];
        aus.taler = [mini('schatzkammer', 6, 3, { perlen: 0 }), mini('schatzkammer', 6, 3, { perlen: 1 }), mini('schatzkammer', 6, 3, { perlen: 1 }), mini('schatzkammer', 5, 2, { perlen: 1 }), mini('schatzkammer', 5, 3, { perlen: 1 })];
        const buch = async (id, fehl, bonus) => { Spiel.reise(Spiel.levels().find(l => l.id === id)); const k = await T.bis(() => T.knopf('Zur Aufgabe')); T.tipp(k); await T.warte(2); const l = Spiel._lauf(), p0 = st.perlen; l.fehler = fehl; l.bonusPerlen = bonus; l.schrittNr = l.lv.schritte.length - 1; l.geschafft(); T.wo = id; T.schirm(); return st.perlen - p0; };
        Buecher.waehlen(Buecher.alle().find(w => w.levels.some(l => l.id === 'k01_l01')).id); const lohn = Spiel.levels().find(l => l.id === 'k01_l01').belohnung.perlen;
        aus.buch = [await buch('k01_l01', 1, 1) - lohn, await buch('k01_l01', 1, 1), await buch('k01_l01', 0, 3), await buch('k01_l01', 0, 3), await buch('k01_l02', 0, 2)];
        // Zurücksetzen: erst mit lauter 3 Sternen, Siegel und Perlen bleiben
        const d = st.zv.traenke; for (let i = 1; i <= 200; i++) d.sterne[i] = 3; d.sterne[77] = 2; d.level = 201;
        Zeitvertreib.pfad('traenke'); aus.zuFrueh = !!T.knopf(/Zurücksetzen/);
        aus.letzter = mini('traenke', 77, 3); aus.hinweis = /zurücksetzen/.test(T.dialog().textContent);
        Zeitvertreib.pfad('traenke'); T.wo = 'Pfad gemeistert'; T.schirm(); T.tipp(T.knopf(/Zurücksetzen/)); T.schirm(); const p1 = st.perlen, ja = T.knopf('Ja, zurücksetzen'); T.tipp(ja); ja.click(); await T.warte(5); T.schirm();
        aus.nach = [d.level, Object.keys(d.sterne).length, d.runden, st.perlen - p1, !!T.knopf(/Zurücksetzen/)]; Zeitvertreib.fabelbuch(); aus.seiten = [...document.querySelectorAll('.ws-seite:not(.zu)')].length;
        aus.wieder = [mini('traenke', 1, 3), mini('traenke', 1, 3)]; aus.gespeichert = JSON.parse(localStorage.getItem('geschichten-spiel.stand.v1') || '{}').perlen === st.perlen;
        return aus;
      });
      const soll = { mini: [2, 0, 1, 0], meister: [2, 4, 0], taler: [3, 1, 0, 0, 1], buch: [3, 0, 4, 0, 0], zuFrueh: false, letzter: 1, hinweis: true, nach: [1, 0, 1, 0, false], seiten: 20, wieder: [3, 0], gespeichert: true };
      for (const [k, v] of Object.entries(soll)) if (JSON.stringify(r[k]) !== JSON.stringify(v)) melde('Konto', `${k}: ${JSON.stringify(r[k])}, erwartet ${JSON.stringify(v)}`, 'Perlen einmal');
      await holen(p, fehler, 'perlen'); await kx.close();
    },
    async stand() { // beschädigte, alte und fremde Stände; sichern und laden; von vorn beginnen; Neuladen mitten im Level
      const FAELLE = { leer: '', Unsinn: '{kaputt', 'falsche Art': '[1,2]', null: 'null', 'ohne Felder': '{"version":1}', 'Perlen NaN': '{"version":1,"perlen":null,"sterne":{}}', 'Perlen Text': '{"version":1,"perlen":"viele","sterne":{"si01_l01":"x"},"buecher":{"schatzinsel":{"ep":"?"}},"werke":1}', negativ: '{"version":1,"perlen":-50,"sterne":{"a":9,"b":-1},"werke":1,"buecher":null,"zv":{"runen":{"level":-3}}}', alt: '{"version":1,"perlen":77,"ep":300,"sterne":{"k01_l01":2,"k01_l02":3},"avatar":{"name":"Alt","eig":{"ausdauer":2}},"kapitelOffen":{"1":true}}', 'neuere Fassung': '{"version":1,"perlen":5,"sterne":{},"unbekannt":{"x":1},"buecher":{"gibtsnicht":{"ep":4}},"werke":1,"letztesBuch":"gibtsnicht"}' };
      for (const [name, roh] of Object.entries(FAELLE)) {
        const kx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block', reducedMotion: 'reduce' }), p = await kx.newPage(), fe = []; p.on('pageerror', e => fe.push(e.message)); await kx.addInitScript({ path: path.join(__dirname, 'imspiel.js') });
        await kx.addInitScript(([k, v]) => { window.__echt = setTimeout; if (!sessionStorage.da) { sessionStorage.da = 1; localStorage.setItem(k, v); } }, [S, roh]); await p.goto(s.url); await p.waitForTimeout(500);
        const r = await p.evaluate(async () => { const f = []; const v = async (n, g) => { try { await g(); } catch (e) { f.push(n + ': ' + e.message); } }; if (!document.querySelector('#spiel > *')) return ['Startseite bleibt leer']; await v('Buchseite', () => Regal.buchseite('schatzinsel')); await v('Übersicht', () => { Buecher.waehlen('nautilus1'); Spiel.uebersicht(); }); for (const x of ['leser', 'sammlung', 'logbuch', 'statistik']) await v('Kabinett', () => Kabinett.zeigen(null, x)); await v('Wunderstube', () => Zeitvertreib.sammlung()); await v('Pfad', () => Zeitvertreib.pfad('runen')); await v('Fabelbuch', () => Zeitvertreib.fabelbuch()); await v('Einstellungen', () => Menue.einstellungen()); T.konto(); Regal.start(); return f.concat(T.befunde.map(b => b.text)); });
        for (const x of [...r, ...fe].filter(x => x !== 'gespeicherter Stand unlesbar')) melde('Spielstand', x, 'Stand ' + name); if (name === 'alt') { const pr = await p.evaluate(() => [Spiel._stand().perlen, Spiel._stand().leserName]); if (pr[0] !== 77 + 110 || pr[1] !== 'Alt') melde('Spielstand', `Umzug alter Stand: ${pr}`, 'alt'); } await kx.close();
      }
      const { p, kx, fehler } = await neueSeite({ stand: { ...VOLL, sterne: { s1_l01: 3 } } });
      await p.evaluate(() => Menue.einstellungen()); const [dl] = await Promise.all([p.waitForEvent('download'), p.evaluate(() => Sync.alsDatei())]); const datei = path.join(ordner, 'stand.json'); await dl.saveAs(datei); const kopie = JSON.parse(fs.readFileSync(datei, 'utf8')); if (kopie.perlen !== 1234) melde('Spielstand', 'Sicherungsdatei unvollständig', 'sichern');
      const laden = async (inhalt, knopf) => { fs.writeFileSync(datei, inhalt); const [fc] = await Promise.all([p.waitForEvent('filechooser'), p.evaluate(() => Sync.ausDatei(() => {}))]); await fc.setFiles(datei); await p.waitForTimeout(150); const t = await p.evaluate(k => { const d = T.dialog(); if (d) { T.schirm('Stand laden'); T.tipp(T.knopf(k, d)); } return (d ? d.textContent : '') + document.getElementById('spiel').textContent.slice(-80); }, knopf); return t; };
      await p.evaluate(() => { Spiel._stand().perlen = 3; Spiel.konto.speichern(); }); await laden(JSON.stringify(kopie), 'Abbrechen'); if (await p.evaluate(() => Spiel._stand().perlen) !== 3) melde('Spielstand', 'Abbrechen lädt trotzdem', 'laden'); await laden(JSON.stringify(kopie), 'Laden'); if (await p.evaluate(() => Spiel._stand().perlen) !== 1234) melde('Spielstand', 'Laden stellt Perlen nicht her', 'laden');
      for (const x of ['kein json', '{"version":2}', '{"version":1}']) if (!/kein Spielstand/.test(await laden(x, 'Laden'))) melde('Spielstand', `fremde Datei wird nicht abgewiesen: ${x}`, 'laden');
      await p.evaluate(async () => { Buecher.waehlen('schatzinsel'); Spiel.reise(Spiel.levels()[1]); await T.warte(300); T.tipp(T.knopf('Zur Aufgabe')); }); await p.waitForTimeout(100); await p.reload(); await p.waitForFunction(() => window.Spiel && document.querySelector('#spiel > *')); if (await p.evaluate(() => Spiel._stand().perlen) !== 1234) melde('Spielstand', 'Neuladen mitten im Level verändert den Stand', 'neu laden');
      await p.evaluate(() => { Menue.einstellungen(); document.querySelectorAll('details').forEach(d => { d.open = true; }); T.tipp(T.knopf(/^Spiel von vorn/)); T.schirm('von vorn'); T.tipp(T.knopf('Ja, alles löschen')); }); await p.waitForTimeout(200); const nach = await p.evaluate(() => ({ p: Spiel._stand().perlen, s: Object.keys(Spiel._stand().sterne).length, e: !!T.dialog() })); if (nach.p !== 10 || nach.s || !nach.e) melde('Spielstand', `Von vorn beginnen: ${JSON.stringify(nach)}`, 'von vorn');
      await holen(p, fehler, 'stand'); await kx.close();
    },
    async doppelt() { // schnelle Doppeltipps und Zurück im falschen Moment dürfen nichts doppelt gutschreiben oder überspringen
      const { p, kx, fehler } = await seite(b, s.url, { stand: { ...GRUND, perlen: 500 }, raffer: 5 }); await p.addScriptTag({ path: path.join(__dirname, 'spieler-buch.js') });
      const r = await p.evaluate(async () => { const aus = [];
        for (const wid of ['nautilus1', 'schatzinsel']) { Buecher.waehlen(wid);
          for (const lv of Spiel.levels().slice(0, 8)) for (const wie of ['fertig doppelt', 'fertig nach Überspringen', 'fertig nach Neubeginn', 'fertig nach Verlassen']) {
            Spiel._stand().sterne = {}; Spiel._stand().buecher = {}; Spiel._stand().perlen = 500; Spiel.reise(lv); const k = await T.bis(() => T.knopf('Zur Aufgabe')); T.tipp(k); await T.warte(2); const l = Spiel._lauf(); while (l.schrittNr + 1 < l.lv.schritte.length) l.schrittFertig(); const m = l.mech, c = m.ctx || l.kontext(); const p0 = Spiel._stand().perlen;
            if (wie === 'fertig doppelt') { c.fertig(); c.fertig(); } else if (wie === 'fertig nach Überspringen') { l.uebersprungen = true; l.geschafft(); c.fertig(); } else if (wie === 'fertig nach Neubeginn') { l.beenden(); c.fertig(); } else { Spiel.uebersicht(); c.fertig(); }
            const o = document.querySelectorAll('.overlay').length, d = Spiel._stand().perlen - p0; if (o > 1 || (/Neubeginn|Verlassen/.test(wie) && d)) aus.push(`${wie}: ${o} Fenster, ${d} Perlen (${lv.id})`); } }
        return aus; });
      for (const x of r) melde('Doppelt', x, 'Level'); await holen(p, fehler, 'doppelt'); await kx.close();
    },
    async offline() { // einmal online laden, dann ohne Netz neu starten: Bibliothek, erstes Kapitel, alle Minispiele; nicht geladenes Buch meldet sich verständlich
      const { p, kx, fehler } = await seite(b, s.url, { sw: true, stand: GRUND, raffer: 1 }); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(6000); await kx.setOffline(true); await p.reload({ timeout: 20000 }).catch(e => melde('Offline', 'Neustart ohne Netz scheitert: ' + e.message.slice(0, 80), 'offline')); await p.waitForTimeout(1500);
      const r = await p.evaluate(async () => { const f = []; if (!window.Spiel || !document.querySelector('#spiel > *')) return ['Startseite erscheint nicht']; const spiele = Zeitvertreib.spiele.length; if (spiele !== 21) f.push(`nur ${spiele} Spiele offline da`); for (const sp of Zeitvertreib.spiele) { try { Zeitvertreib.starten(sp.id, 1); } catch (e) { f.push(sp.id + ': ' + e.message); } } Buecher.waehlen('nautilus1'); Spiel.reise(Spiel.levels()[0]); if (!await T.bis(() => T.knopf('Zur Aufgabe'), 6000)) f.push('Nautilus Kapitel 1 öffnet offline nicht'); Buecher.waehlen('silbersee'); Spiel.reise(Spiel.levels()[0]); await T.warte(6500); const t = document.getElementById('spiel').textContent; if (!T.knopf('Zur Aufgabe') && !/Internet|Netz|offline|geladen/i.test(t)) f.push('nicht geladenes Buch: keine verständliche Meldung: ' + t.slice(0, 120)); return f; }).catch(e => [e.message.slice(0, 200)]);
      for (const x of r) melde('Offline', x, 'offline'); await holen(p, [], 'offline'); await kx.close();
    }
  };
  const teile = arg('teil') ? arg('teil').split(',') : Object.keys(TEILE);
  await Promise.all(teile.map(async t => { const t0 = Date.now(); try { await TEILE[t](); } catch (e) { melde('Abbruch', e.message.slice(0, 300), t); } console.error(t, ((Date.now() - t0) / 1000).toFixed(0) + ' s'); }));
  const n = bericht('Rahmen ' + teile.join('-'), befunde); await b.close(); s.zu(); process.exit(n ? 1 : 0);
})();
