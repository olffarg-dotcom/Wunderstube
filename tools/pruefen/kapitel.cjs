// Spielt alle Level eines Kapitels automatisch durch (Tipp 2 / Zahlenrad-Lösung) und meldet Sterne und Fehler.
// Aufruf: node tools/pruefen/kapitel.cjs 5 [buch]   (Playwright muss installiert sein; buch z. B. poe, Standard nautilus)
const { chromium } = require('playwright');
const path = require('path');
const KAP = Number(process.argv[2] || 1), BUCH = process.argv[3] || 'nautilus';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: 760 } });
  const fehler = []; p.on('pageerror', e => fehler.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|google|gsi/i.test(m.text())) fehler.push(m.text()); });
  await p.goto('file://' + path.join(__dirname, '..', '..', 'index.html'));
  await p.waitForTimeout(500);
  await p.evaluate(b => Buecher.waehlen(b), BUCH);
  const ids = await p.evaluate(K => { const s = Spiel._stand(); s.perlen = 99999; s.ruhig = true; s.eingefuehrt = true; s.leisteErklaert = true; document.querySelectorAll(".overlay").forEach(o => o.remove()); s.bezahlt = s.bezahlt || {};
    for (const l of Spiel.levels()) { if (l.kapitel < K) s.sterne[l.id] = 3; s.bezahlt[l.id] = true; }
    return Spiel.levels().filter(l => l.kapitel === K).map(l => l.id); }, KAP);
  for (const id of ids) {
    await p.evaluate(id => Spiel.reise(Spiel.levels().find(l => l.id === id)), id);
    await p.waitForSelector('[aria-label="Zur Aufgabe"]', { timeout: 5000 });
    await p.waitForTimeout(200);
    await p.click('[aria-label="Zur Aufgabe"]');
    await p.waitForTimeout(300);
    for (let i = 0; i < 120; i++) {
      const st = await p.evaluate(async () => {
        const l = Spiel._lauf(); if (!l || l.vorbei) return 'fertig';
        const m = l.mech, sd = l.aktSchritt;
        const dw = document.querySelector('.duell-weiter'); if (dw) { dw.click(); await new Promise(r => setTimeout(r, 300)); return 'weiter'; }
        const aw = document.querySelector('.abfolge-weiter'); if (aw) { aw.click(); await new Promise(r => setTimeout(r, 300)); return 'weiter'; } // Ruhige Fahrt: Abfolge per Weiter
        if (sd.mechanik === 'zahlenrad') { m.ziffern = String(sd.loesung).padStart(m.stellen, '0').split('').map(Number); m.pruefen(); }
        else if (sd.mechanik === 'blitzbild' && m.phase === 'blitz') m.fragen();
        else if (sd.mechanik === 'wahl') { const k = document.querySelector('.wahl button'); k && k.click(); const w = [...document.querySelectorAll('.wahl button')].find(x => x.textContent === 'Weiter'); w && w.click(); }
        else if (sd.mechanik === 'auswahl') { if (!m.fertigGefragt) m.fragen(); else m.waehlen(m.optionen.find(o => o.richtig)); }
        else if (sd.mechanik === 'entziffern') { if (m.warte || m.nr >= sd.schritte.length) { const w = [...document.querySelectorAll('.entziffern-frage button')].find(x => x.textContent === 'Weiter'); w && w.click(); } else m.waehlen(sd.schritte[m.nr].richtig); }
        else if (m.tipp2 && m.kannTipp2 !== false) m.tipp2();
        await new Promise(r => setTimeout(r, 700));
        return 'weiter';
      });
      if (st === 'fertig') break;
    }
    const r = await p.evaluate(id => ({ sterne: Spiel._stand().sterne[id] || 0, fehler: Spiel._lauf() && Spiel._lauf().fehler }), id);
    console.log(id, JSON.stringify(r));
    await p.click('text=Weiter').catch(() => {});
  }
  console.log('Konsolenfehler:', fehler.length ? fehler : 'keine');
  await b.close();
})();
