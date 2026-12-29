// Prüft die Tippflächen aller Suchbilder: Mitte und Ecken jeder Fläche müssen ihr Ziel finden, Störer dürfen kein Ziel finden, Flächen verschiedener Ziele dürfen sich nicht überlappen.
// Aufruf: node tools/pruefen/suchbild.cjs [buch …]   (Standard: alle Bücher)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const BUECHER = process.argv.slice(2).length ? process.argv.slice(2) : ['nautilus', 'poe', 'schatzinsel', 'silbersee', 'zeitmaschine', 'lovecraft', 'tom-sawyer', 'robinson', 'jane-eyre', 'stolz-und-vorurteil', 'blindsicht', 'auf-zwei-planeten', 'sherlock-holmes', 'seewolf', 'alice', 'sturmhoehe', 'hund-der-baskervilles', 'dracula', 'frankenstein', 'sinn-und-sinnlichkeit'];
// Suchbild-Level aus den Level-Dateien suchen (die Kapitel werden im Spiel erst beim Öffnen geladen)
const wurzel = path.join(__dirname, '..', '..');
const suchLevel = buch => { const dir = buch === 'nautilus' ? path.join(wurzel, 'levels') : path.join(wurzel, 'buecher', buch, 'levels');
  return fs.readdirSync(dir).filter(f => f.endsWith('.json')).filter(f => (JSON.parse(fs.readFileSync(path.join(dir, f))).schritte || []).some(x => x.mechanik === 'suchbild')).map(f => f.replace('.json', '')).sort(); };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: 760 } });
  const fehler = []; p.on('pageerror', e => fehler.push(e.message));
  await p.goto('file://' + path.join(__dirname, '..', '..', 'index.html'));
  await p.waitForTimeout(500);
  let probleme = 0;
  for (const buch of BUECHER) {
    await p.evaluate(b => Buecher.waehlen(b), buch);
    await p.evaluate(() => { const s = Spiel._stand(); s.perlen = 99999; s.ruhig = true; s.eingefuehrt = true; s.leisteErklaert = true; s.bezahlt = s.bezahlt || {};
      document.querySelectorAll('.overlay').forEach(o => o.remove());
      for (const l of Spiel.levels()) { s.bezahlt[l.id] = true; s.sterne[l.id] = s.sterne[l.id] || 3; } });
    const ids = suchLevel(buch);
    for (const id of ids) {
      await p.evaluate(id => Buecher.waehlen(Buecher.alle().find(w => w.levels.some(l => l.id === id)).id), id); // Paket mit mehreren Werken: das passende wählen
      await p.evaluate(id => Spiel.reise(Spiel.levels().find(l => l.id === id)), id);
      await p.waitForSelector('[aria-label="Zur Aufgabe"]', { timeout: 5000 }); await p.waitForTimeout(200);
      await p.click('[aria-label="Zur Aufgabe"]'); await p.waitForTimeout(400);
      // Suchbild als späterer Schritt (z. B. zm01_l03): die Rätsel davor per Tipp 2 lösen, die Abfolge (ohne Tipp 2) direkt beenden
      for (let i = 0; i < 40 && await p.evaluate(() => Spiel._lauf().aktSchritt.mechanik !== 'suchbild'); i++) {
        await p.evaluate(() => { const m = Spiel._lauf().mech; if (m.tipp2 && m.kannTipp2 !== false) m.tipp2(); else if (m.ctx && !m.fertig) { m.fertig = true; m.ctx.fertig(); } }); await p.waitForTimeout(400); }
      const erg = await p.evaluate(() => {
        const m = Spiel._lauf().mech, sd = m.sd, a = m.a, r = m.elBild.getBoundingClientRect(), aus = [];
        const bild = (x, y) => ({ clientX: r.left + (x - a.x) / a.w * r.width, clientY: r.top + (y - a.y) / a.h * r.height });
        const probe = (x, y) => { m.gefunden.clear(); m.fertig = false; m.sperreBis = 0; m.ctx.fehler = () => {}; m.ctx.fertig = () => {};
          let gef = null; const alt = m.finden; m.finden = z => { gef = z; }; m.tippen(bild(x, y)); m.finden = alt; return gef; };
        for (const z of sd.ziele) {
          const punkte = z.flaechen && z.flaechen.length ? z.flaechen.flatMap(f => [[f.x + f.w / 2, f.y + f.h / 2], [f.x + f.w * .1, f.y + f.h * .1], [f.x + f.w * .9, f.y + f.h * .9], [f.x + f.w * .1, f.y + f.h * .9], [f.x + f.w * .9, f.y + f.h * .1]]) : [[z.x, z.y]];
          for (const [x, y] of punkte) { const g = probe(x, y); if (!g) aus.push(`Ziel „${z.name}“ bei ${x.toFixed(1)}/${y.toFixed(1)} nicht gefunden`); else if (g.name !== z.name && !(g.gruppe && g.gruppe === z.gruppe)) aus.push(`Ziel „${z.name}“ bei ${x.toFixed(1)}/${y.toFixed(1)} findet „${g.name}“ (Überlappung)`); }
        }
        for (const s of sd.stoerer || []) { const g = probe(s.x, s.y); if (g) aus.push(`Störer „${s.name}“ findet Ziel „${g.name}“`); }
        return aus;
      });
      const ernst = erg; // auch Überlappungen zählen (seit 29.12.2026 gibt es keine mehr)
      console.log(id, ernst.length ? 'PROBLEM' : 'ok', erg.length ? '\n  ' + erg.join('\n  ') : '');
      probleme += ernst.length;
    }
  }
  console.log(fehler.length ? 'Konsolenfehler: ' + fehler.join(' | ') : 'Konsolenfehler: keine', '· Probleme:', probleme);
  await b.close(); process.exit(probleme ? 1 : 0);
})();
