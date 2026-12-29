// Prüft „Personen & Orte“: Liste in jedem Werk, Knöpfe in Szene, Kapitelübersicht und Hörbuch-Spieler, kein Vorgriff
// auf Personen nach der Hörstelle, Anhalten/Weiterlaufen. Aufruf: node tools/pruefen/register.cjs [Ordner für Bilder]
const { chromium } = require('playwright'); const path = require('path'); const AUS = process.argv[2];
let schlecht = 0; const ok = (n, w) => { if (!w) schlecht++; console.log((w ? '✓ ' : '✗ ') + n); };
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2 }), p = await ctx.newPage();
  const fehler = []; p.on('pageerror', e => fehler.push(e.message));
  await p.goto('file://' + path.join(__dirname, '..', '..', 'index.html')); await p.waitForFunction(() => window.Spiel && document.querySelector('#spiel > *'));
  await p.evaluate(() => { const s = Spiel._stand(); s.eingefuehrt = s.leisteErklaert = true; document.querySelectorAll('.overlay').forEach(o => o.remove()); });
  const foto = async n => { if (AUS) await p.screenshot({ path: path.join(AUS, n + '.png') }); };
  const namen = () => p.evaluate(() => [...document.querySelectorAll('.register .reg-eintrag b')].map(x => x.textContent));
  const zu = () => p.locator('.register button.haupt').click();
  const werke = await p.evaluate(() => Buecher.alle().map(w => [w.id, (w.register || []).length, (w.register || []).filter(e => !e.hoer && w.original).map(e => e.name)]));
  for (const [id, n, ohne] of werke) ok(`${id}: ${n} Einträge${ohne.length ? ', ohne Hörstelle: ' + ohne : ''}`, n > 0 && !ohne.length);

  await p.evaluate(() => { Buecher.waehlen('cthulhu'); Spiel.uebersicht(); });
  ok('Knopf in der Kapitelübersicht', await p.locator('.kopfzeile [aria-label="Personen und Orte"]').count() === 1); await foto('1-uebersicht');
  await p.evaluate(() => Spiel.reise(Spiel.levels()[0])); await p.waitForTimeout(400); await foto('2-szene');
  await p.locator('.knopfreihe [aria-label="Personen und Orte"]').click();
  let n = await namen(); ok('Szene, erstes Level: Angell ja, Johansen nein', n.includes('Professor Angell') && !n.includes('Gustaf Johansen')); await zu();

  // Original-Hörbuch ab Teil t, Satz s
  const hoeren = async (t, satz) => { await p.evaluate(([t, satz]) => Hoerbuch.original(Buecher.get('cthulhu'), 'b1k01', { pos: t, satz }), [t, satz]); await p.waitForTimeout(700); };
  const liste = async () => { await p.locator('.hb-oben [aria-label="Personen und Orte"]').click(); return namen(); };
  await hoeren('b1k01_12', 0); n = await liste(); ok('Hörstelle Sumpf: Legrasse ja, Johansen nein', n.includes('Inspektor Legrasse') && !n.includes('Gustaf Johansen')); await zu();
  await hoeren('b1k01_16', 0); n = await liste(); ok('Zeitung beginnt: Johansen noch nicht', !n.includes('Gustaf Johansen')); await zu();
  await hoeren('b1k01_17', 0); await foto('3-spieler');
  ok('Kopfleiste passt (360 px)', await p.evaluate(() => [...document.querySelectorAll('.hb-oben > *')].every(k => { const r = k.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.width >= 40; })));
  const lief = await p.evaluate(() => Hoerbuch._lauf.laeuft()); n = await liste();
  ok('nach der Zeitung: Johansen da', n.includes('Gustaf Johansen')); await foto('4-liste');
  ok('Hörbuch hält an', lief && !await p.evaluate(() => Hoerbuch._lauf.laeuft())); await zu();
  ok('… und läuft nach dem Schließen weiter', await p.evaluate(() => Hoerbuch._lauf.laeuft()));
  await p.evaluate(() => { Hoerbuch._lauf.beenden(false); Regal.buchseite('cthulhu'); });
  await p.getByText('Mehr', { exact: true }).click(); await p.getByText('Personen & Orte').click(); ok('Buchseite kennt die Hörstelle', (await namen()).includes('Gustaf Johansen')); await zu();
  ok('andere Erzählung unberührt', await p.evaluate(() => { Regal.register('innsmouth'); const x = [...document.querySelectorAll('.register .reg-eintrag b')].map(y => y.textContent); document.querySelector('.register').parentNode.remove(); return !x.includes('Zadok Allen'); }));
  // Stufenweise Beschreibung (register.json „zuerst“): Sturmhöhe, Hareton steht anfangs nur als Name über der Tür
  const sturm = async sterne => { await p.evaluate(sterne => { const s = Spiel._stand(); for (const l of Buecher.get('sturmhoehe').levels) delete s.sterne[l.id]; sterne.forEach(i => { s.sterne[i] = 1; }); Regal.register('sturmhoehe'); }, sterne);
    await p.waitForTimeout(300); return p.evaluate(() => Object.fromEntries([...document.querySelectorAll('.register .reg-eintrag')].map(x => [x.querySelector('b').textContent, x.querySelector('p').textContent]))); };
  let s = await sturm([]); await foto('5-sturmhoehe-anfang'); ok('Hareton im ersten Level: nur der Name über der Tür', /Haustür/.test(s['Hareton Earnshaw'] || '') && !!s['Die Magd mit der Bratpfanne'] && !s['Frau Earnshaw']); await zu();
  s = await sturm(await p.evaluate(() => Buecher.get('sturmhoehe').levels.map(l => l.id))); ok('… am Ende die volle Beschreibung', !!s['Hareton Earnshaw'] && !/Haustür/.test(s['Hareton Earnshaw'])); await zu();
  ok('keine Skriptfehler ' + fehler, !fehler.length);
  await b.close(); process.exit(schlecht ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
