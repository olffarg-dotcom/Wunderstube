// Zufallstester: tippt, zieht und geht wild zurück und achtet auf das, was einem Menschen nebenbei auffällt
// (Perlensprünge, negative Werte, leere Schirme, Sackgassen, Programmfehler). Gleiche Zahl = gleicher Ablauf.
// Aufruf: node tools/tester/affe.cjs [--laeufe=12] [--sekunden=35] [--ab=1] [--geraet=…] [--aus=Ordner]
const { chromium, server, seite, verteilen, arg, bericht, GRUND } = require('./lib.cjs');
(async () => {
  const s = await server(), b = await chromium.launch(), n = +arg('laeufe', 12), ab = +arg('ab', 1), sek = +arg('sekunden', 35); let schritte = 0; const besucht = {};
  const erg = await verteilen(Array.from({ length: n }, (_, i) => ab + i), 4, async nr => {
    const { p, kx, fehler } = await seite(b, s.url, { geraet: arg('geraet', ['klein', 'handy', 'tablet'][nr % 3]), raffer: 8, stand: nr % 4 ? { ...GRUND, perlen: 200 } : undefined, einst: { testmodus: nr % 2 === 0, regal3d: false } });
    const wo = 'Lauf ' + nr; p.on('dialog', d => d.dismiss().catch(() => {})); p.on('filechooser', () => {});
    await p.route('mailto:*', r => r.abort()).catch(() => {});
    const spiel = async ([nr, sek, wo]) => {
      let a = nr * 7919; const z = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      const wahl = x => x[Math.floor(z() * x.length)], spur = [], sp = document.getElementById('spiel'), orte = {}; T.wo = wo; navigator.share = async () => {}; window.open = () => null;
      const ende = Date.now() + sek * 1000; let k = 0, tot = 0, alt = Spiel._stand().perlen, letzt = '', gleich = 0, erw = null;
      const text = e => (e.getAttribute('aria-label') || e.textContent || e.tagName || '').trim().replace(/\s+/g, ' ').slice(0, 30);
      while (Date.now() < ende) {
        const d = T.dialog(), ber = d || sp; const ks = [...ber.querySelectorAll('button,[role=button],summary,input,.karte,.zelle,canvas,svg')].filter(e => !e.disabled && e.getClientRects().length && !/löschen|Datei|Google|Rückmeldung|teilen|Abbrechen und/i.test(text(e)) && e.type !== 'file' && e.type !== 'text');
        k++; const schirm = (sp.querySelector('.schirm') || sp.firstElementChild || {}).className || '?'; orte[schirm] = 1;
        if (!ks.length) { if (++tot === 60) T.melde('Sackgasse', 'nichts mehr antippbar: ' + schirm + ' nach ' + spur.slice(-4).join(' → ')); if (tot > 60) { history.back(); await T.warte(60); tot = 0; } await T.warte(15); continue; } tot = 0;
        const e = wahl(ks), w = z(); spur.push(text(e)); if (spur.length > 6) spur.shift();
        let [x, y] = T.mitte(e); if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) { e.scrollIntoView({ block: 'center', behavior: 'instant' }); [x, y] = T.mitte(e); if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue; }
        try {
          if (w < 0.04) { document.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); if (!/bibliothek|\?/.test(schirm)) history.back(); spur.push('(zurück)'); }
          else if (w < 0.25) { const [x2, y2] = T.mitte(wahl(ks)); T.ziehen(e, [[x, y], [(x + x2) / 2, (y + y2) / 2], [x2, y2]]); }
          else { for (let i = 0, m = w > 0.9 ? 3 : 1; i < m; i++) { const ziel = document.elementFromPoint(x, y) || e; for (const art of ['pointerdown', 'pointerup']) ziel.dispatchEvent(new PointerEvent(art, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'touch', isPrimary: true })); ziel.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: x, clientY: y })); } }
        } catch (x) { T.melde('Programmfehler', x.message); }
        await T.warte(z() < 0.1 ? 120 : 8); const v = T.konto().perlen;
        if (v - alt > 60) T.melde('Konto', `Perlen springen um ${v - alt} nach „${spur.slice(-3).join('“, „')}“`); alt = v;
        if (!sp.textContent.trim() && !sp.querySelector('canvas,svg,img')) { await T.warte(200); if (!sp.textContent.trim()) T.melde('Sackgasse', 'leerer Schirm nach ' + spur.slice(-3).join(' → ')); }
        if (document.querySelectorAll('#spiel .overlay').length > 2) T.melde('Bedienung', 'mehr als zwei Fenster übereinander: ' + [...document.querySelectorAll('#spiel .overlay')].map(o => (o.querySelector('h1,h2,h3') || o).textContent.slice(0, 25)).join(' + ') + ' nach ' + spur.slice(-4).join(' → '));
        if (k % 25 === 0) T.schirm();
      }
      return { b: T.befunde, k, orte: Object.keys(orte), perlen: Spiel._stand().perlen, sterne: Object.keys(Spiel._stand().sterne).length };
    };
    const alle = async () => { // „Bildgröße“ in den Einstellungen lädt die Seite neu: dann mit der restlichen Zeit weiter
      const ende = Date.now() + sek * 1000; let k = 0, orte = [];
      for (let i = 0; i < 20; i++) {
        try { const r = await p.evaluate(spiel, [nr + i * 1000, Math.max(1, (ende - Date.now()) / 1000), wo]); return { b: r.b, k: k + r.k, orte: orte.concat(r.orte) }; }
        catch (e) { if (!/context was destroyed/.test(e.message)) return { b: [{ art: 'Abbruch', text: e.message.slice(0, 200), wo }], k, orte }; await p.waitForFunction(() => window.Spiel && window.T && document.querySelector('#spiel > *')); }
      }
      return { b: [{ art: 'Abbruch', text: 'lädt ständig neu', wo }], k, orte };
    };
    const r = await Promise.race([alle(), new Promise(ok => setTimeout(() => ok({ b: [{ art: 'Hänger', text: 'Seite antwortet nicht mehr', wo }], k: 0, orte: [] }), (sek + 20) * 1000))]);
    schritte += r.k; for (const o of r.orte) besucht[o] = 1; await kx.close(); return r.b.concat([...new Set(fehler)].map(f => ({ art: 'Browser', text: f, wo })));
  });
  const m = bericht('Zufallstester', erg.flat(), `${n} Läufe, ${schritte} Aktionen. Besucht: ${Object.keys(besucht).join(', ')}`);
  await b.close(); s.zu(); process.exit(m ? 1 : 0);
})();
