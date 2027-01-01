// Zieht die vorgelesenen Texte ÜBER das Spiel aus dem laufenden Spiel („Über das Spiel“: jeder Abschnitt mit 🔊, dazu die Probe
// in den Einstellungen) und schreibt sie nach tools/hoerfassung/spieltexte.json: { Überschrift: Sprechtext }.
// Sprechtext = angezeigter Text; nur Bildzeichen werden durch ihren Namen ersetzt. Zeilen mit data-stumm (Version) fallen weg.
// Aufruf: node tools/hoerfassung/spieltexte.cjs (auch aus tools/bundle.mjs)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const WORTE = [['Mit 📜', 'Mit dem Schriftrollen-Symbol'], ['Über 🎧', 'Über das Kopfhörer-Symbol'], ['⚙ Einstellungen → Vorlesen', 'Einstellungen, Vorlesen,'], ['⚙ Einstellungen → Speicherplatz', 'Einstellungen, Speicherplatz,']];
const PROBE = 'So klingt die Stimme in dem Tempo, das du eingestellt hast.';
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    await p.goto('file://' + path.join(__dirname, '..', '..', 'index.html'));
    await p.waitForFunction(() => window.Menue && document.querySelector('#spiel > *'));
    const roh = await p.evaluate(() => {
      Menue.ueber();
      const aus = {};
      for (const d of document.querySelectorAll('.ueber details')) {
        d.open = true; // zugeklappt liefert innerText keine Zeilen
        const titel = d.querySelector('h2').textContent, zeilen = [];
        for (const n of d.querySelector('.ueber-inhalt').children) {
          if ('stumm' in n.dataset) continue;
          zeilen.push(...n.innerText.split('\n').map(z => z.trim()).filter(Boolean));
        }
        aus[titel] = [titel, ...zeilen].map(z => /[.!?:]$/.test(z) ? z : z + '.').join('\n');
      }
      return aus;
    });
    for (const k in roh) for (const [a, w] of WORTE) roh[k] = roh[k].split(a).join(w);
    roh.Probe = PROBE;
    for (const [k, t] of Object.entries(roh)) { const z = t.match(/\p{Extended_Pictographic}|[→⚙]/u); if (z) throw new Error(`„${k}“: Bildzeichen ${z[0]} hat noch kein Sprechwort (WORTE in spieltexte.cjs)`); }
    fs.writeFileSync(path.join(__dirname, 'spieltexte.json'), JSON.stringify(roh, null, 1) + '\n');
    console.log(`Spieltexte: ${Object.keys(roh).length} Abschnitte`);
  } finally { await b.close(); }
})().catch(e => { console.error(e.message); process.exit(1); });
