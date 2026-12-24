// Prüft „Das ganze Buch lesen“: jedes Werk hat Kapitel und alle Textdateien samt Bildern, gesperrt vor dem Durchspielen, frei danach,
// Blättern, Inhalt, Schriftgröße, gemerkte Lesestelle, Android-Zurück, Herunterladen. Aufruf: node tools/pruefen/lesen.cjs [Ordner für Bilder]
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'); const AUS = process.argv[2], WURZEL = path.join(__dirname, '..', '..');
let schlecht = 0; const ok = (n, w) => { if (!w) schlecht++; console.log((w ? '✓ ' : '✗ ') + n); };
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2 }), p = await ctx.newPage();
  const fehler = []; p.on('pageerror', e => fehler.push(e.message));
  const start = async () => { await p.goto('file://' + path.join(WURZEL, 'index.html')); await p.waitForFunction(() => window.Spiel && document.querySelector('#spiel > *'));
    await p.evaluate(() => { const s = Spiel._stand(); s.eingefuehrt = s.leisteErklaert = true; document.querySelectorAll('.overlay').forEach(o => o.remove()); }); };
  const foto = async n => { if (AUS) { await p.waitForTimeout(300); await p.screenshot({ path: path.join(AUS, n + '.png') }); } };
  const klick = t => p.locator('#spiel button', { hasText: t }).first().click();
  const titel = () => p.locator('.ls-seite h2').textContent();
  const stelle = () => p.evaluate(() => { const s = document.querySelector('.ls-seite'), o = s.getBoundingClientRect().top + 1; return [...s.children].find(k => k.getBoundingClientRect().bottom > o).textContent.slice(0, 40); });
  const gemerkt = id => p.evaluate(i => (Spiel.konto.stand().lesePos || {})[i], id);
  await start();

  // Alle Werke: jede Textdatei lädt, jedes Bild ist da
  const werke = await p.evaluate(async () => { const aus = [];
    for (const w of Buecher.alle()) { const l = (w.lesen || {}).kapitel || [], bilder = new Set(); let zeichen = 0;
      for (const k of l) { const t = await Buecher.ladeLesetext(w.id, k.id); for (const a of t.abs) { if (Array.isArray(a) && a[0] === 'b') bilder.add(a[1]); else zeichen += JSON.stringify(a).length; } }
      aus.push({ id: w.id, n: l.length, zeichen, original: (w.original || []).length, bilder: [...bilder] }); } return aus; });
  for (const w of werke) { const fehlt = w.bilder.filter(x => !fs.existsSync(path.join(WURZEL, x)));
    ok(`${w.id}: ${w.n} Kapitel, ${w.zeichen} Zeichen, ${w.bilder.length} Bilder${fehlt.length ? ', FEHLT: ' + fehlt.slice(0, 3) : ''}`, w.n > 0 && w.n >= w.original && w.zeichen > 30000 && w.bilder.length && !fehlt.length); }

  // Gesperrt, dann frei
  const seite = id => p.evaluate(i => Regal.buchseite(i), id);
  await seite('schatzinsel'); await p.locator('.bs-mehr summary').click(); await foto('1-gesperrt');
  ok('Vor dem Durchspielen gesperrt', await p.locator('button.gesperrt', { hasText: 'Das ganze Buch lesen' }).isVisible());
  await klick('Das ganze Buch lesen'); ok('Gesperrt: Codefenster', await p.locator('.overlay h2', { hasText: 'Originale freischalten' }).count() === 1); await klick('Abbrechen');
  await p.evaluate(() => { const s = Spiel._stand(); for (const w of Buecher.alle()) (s.originalFrei = s.originalFrei || {})[w.id] = true; });
  await seite('schatzinsel'); await foto('2-buchseite');
  await klick('Das ganze Buch lesen'); await p.waitForSelector('.leser'); await foto('3-anfang');
  ok('Beginnt mit Kapitel 1', (await titel()).startsWith('1. ')); ok('Teilüberschrift', await p.locator('.ls-teil').count() === 1);
  ok('Nichts breiter als der Schirm', await p.evaluate(() => { const s = document.querySelector('.ls-seite'); return s.scrollWidth <= s.clientWidth && [...document.querySelectorAll('.ls-leiste button')].every(k => { const r = k.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.width >= 44 && r.height >= 44; }); }));

  // Rollen, Schriftgröße, wieder öffnen (auch nach Neustart)
  await p.evaluate(() => { const s = document.querySelector('.ls-seite'); s.scrollTop = s.scrollHeight * 0.4; }); await p.waitForTimeout(1300); await foto('4-mitte');
  const vor = await stelle(); await p.locator('[aria-label="Schrift größer"]').click(); await p.locator('[aria-label="Schrift größer"]').click();
  ok('Schriftgröße ändern hält die Stelle', await stelle() === vor); await p.locator('[aria-label="Zur Buchseite"]').click();
  ok('Buchseite nennt die Lesestelle', await p.locator('button', { hasText: 'zuletzt: 1. ' }).count() === 1);
  await start(); await seite('schatzinsel'); await klick('Das ganze Buch lesen'); await p.waitForSelector('.leser');
  ok('Nach Neustart an derselben Stelle', await stelle() === vor); ok('Schriftgröße bleibt', await p.evaluate(() => getComputedStyle(document.querySelector('.ls-seite')).fontSize) === '24px');
  await p.locator('[aria-label="Schrift kleiner"]').click();

  // Personen & Orte: ganze Liste auch ohne gespielte Level, Lesestelle bleibt
  const hier = await stelle(); await p.locator('.ls-leiste [aria-label="Personen und Orte"]').click(); await foto('5-personen');
  ok('Personen & Orte vollständig', await p.locator('.register .reg-eintrag').count() === await p.evaluate(() => Buecher.get('schatzinsel').register.length));
  await p.locator('.register button.haupt').click(); ok('Danach dieselbe Stelle', await stelle() === hier);

  // Blättern und Inhalt
  await klick('Weiter'); await p.waitForFunction(() => document.querySelector('.ls-seite h2').textContent.startsWith('2. '));
  ok('Weiter: Kapitel 2 von oben', await p.evaluate(() => document.querySelector('.ls-seite').scrollTop) === 0);
  await p.locator('.ls-leiste [aria-label="Inhalt"]').click(); await foto('5-inhalt'); ok('Inhalt: 34 Kapitel', await p.locator('.hb-liste button').count() === 34);
  await p.locator('.hb-liste button').last().click(); await p.waitForFunction(() => document.querySelector('.ls-seite h2').textContent.startsWith('34. '));
  await p.evaluate(() => { const s = document.querySelector('.ls-seite'); s.scrollTop = s.scrollHeight; }); await p.waitForTimeout(200); await foto('6-ende');
  ok('Letztes Kapitel: Ende und 100 %', await p.locator('.ls-ende .ls-trenner').count() === 1 && await p.locator('.ls-stand').textContent() === '100 %');
  await p.evaluate(() => { document.querySelector('.ls-seite').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); history.back(); }); await p.waitForSelector('.buchseite');
  ok('Android-Zurück führt zur Buchseite', (await gemerkt('schatzinsel')).kap === 'b1k34');

  // Besondere Bücher
  await p.evaluate(() => Lesen.oeffnen(Buecher.get('goldkaefer'), () => {})); await p.waitForSelector('.leser'); ok('Einzelne Erzählung: ohne Nummer und Inhalt', await titel() === 'Der Goldkäfer' && await p.locator('.ls-leiste [aria-label="Inhalt"]').count() === 0);
  await p.evaluate(() => Lesen.oeffnen(Buecher.get('nautilus2'), () => {})); await p.waitForTimeout(300); ok('Zweiter Band beginnt mit seinem Kapitel 1', /^1\. /.test(await titel()));
  await p.evaluate(() => Lesen.oeffnen(Buecher.get('alice'), () => {})); await p.waitForTimeout(500); await foto('7-alice'); ok('Alice: Gedichte mit Verszeilen', await p.locator('.ls-vers br').count() > 3);
  await p.evaluate(() => { document.documentElement.dataset.thema = 'dunkel'; }); await foto('8-dunkel');

  // Herunterladen, falls die fertigen Bücher schon im Repo liegen
  const mitDatei = await p.evaluate(() => Buecher.alle().filter(w => w.lesen.pdf && w.lesen.epub).map(w => w.id)); console.log(`  ${mitDatei.length} Werke mit PDF und ePub`);
  if (mitDatei.length) { await seite(mitDatei[0]); await p.evaluate(() => { document.querySelector('.bs-mehr').open = true; }); await klick('Buch herunterladen'); await foto('9-laden');
    ok('PDF und ePub angeboten, Dateien da', await p.locator('.ls-datei').count() === 2 && (await p.locator('.ls-datei').evaluateAll(l => l.map(a => a.getAttribute('href')))).every(h => fs.existsSync(path.join(WURZEL, h)))); }
  ok('Keine Skriptfehler' + (fehler.length ? ': ' + fehler[0] : ''), !fehler.length);
  await b.close(); console.log(schlecht ? `${schlecht} Fehler` : 'Alles in Ordnung'); process.exit(schlecht ? 1 : 0);
})();
