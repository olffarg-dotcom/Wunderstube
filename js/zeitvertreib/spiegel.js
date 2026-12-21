/* Wunderstube: Zauberspiegel (Licht lenken) †. Level aus daten/spiegel.js (Lichtwege mit Spiegeln gebaut, also lösbar).
   Antippen kippt einen Spiegel (/ ↔ \). Alle Kristalle müssen in ihrer Farbe leuchten. */
(function () {
  'use strict';
  const RICHT = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const FARBE = ['#f3d36b', '#e0705a', '#6fa8d8'];
  const NAME = ['golden', 'rot', 'blau'];

  Zeitvertreib.registrieren({
    id: 'spiegel', titel: 'Zauberspiegel', sym: '🪞', art: 'level',
    kurz: '„Spieglein, Spieglein …“ – lenke das Licht zu den Kristallen',
    bloecke: ['Erstes Licht', 'Lange Wege', 'Mauern', 'Täuschspiegel', 'Zwei Laternen', 'Feste Spiegel', 'Farbiges Licht', 'Drei Laternen', 'Das Spiegelkabinett', 'Die letzte Prüfung',
      'Zweite Runde', 'Drei farbige Laternen', 'Lange Lichtwege', 'Viele Täuschungen', 'Spiegelsaal', 'Weite Wege', 'Spiegellabyrinth', 'Lichtmeister', 'Tausend Spiegel', 'Die große Prüfung'],
    dreiSterne: 'mit wenigen Handgriffen (Richtwert oben).',
    regeln: 'Jede Laterne schickt einen Lichtstrahl los. Tippe einen Spiegel an, um ihn zu kippen (/ oder \\).\n' +
      'Lenke das Licht so, dass jeder Kristall leuchtet. Mauern halten das Licht auf.\n' +
      'Später: Täuschspiegel, feste Spiegel mit Nagel, farbiges Licht (jeder Kristall braucht seine Farbe).\n' +
      '3 Sterne: mit wenigen Handgriffen (Richtwert oben).',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv, B = L.b, H = L.h;
      const sp = new Map(L.spiegel.map(([x, y, s, fest]) => [y * B + x, { s, fest: !!fest }]));
      const mauern = new Set(L.mauern.map(([x, y]) => y * B + x));
      const lichter = new Map(L.lichter.map(([x, y, d, f]) => [y * B + x, { d, f }]));
      const ziele = new Map(L.ziele.map(([x, y, f]) => [y * B + x, { f }]));
      const grenze3 = L.min + 2, grenze2 = L.min * 2 + 3;
      let griffe = 0, vorbei = false;
      ctx.aufgabe(`Alle Kristalle zum Leuchten bringen. Richtwert: ${grenze3} Handgriffe.`);
      const kabinett = $('div', { class: 'sp-kab', style: `aspect-ratio:${B}/${H}` });
      const gitter = $('div', { class: 'sp-gitter', style: `grid-template-columns:repeat(${B},1fr);grid-template-rows:repeat(${H},1fr)` });
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'sp-strahlen'); svg.setAttribute('viewBox', `0 0 ${B} ${H}`); svg.setAttribute('preserveAspectRatio', 'none');
      kabinett.append(gitter, svg); feld.append(kabinett);
      function strahlen() { // gibt Liste von Linienzügen und leuchtende Ziele zurück
        const zuege = [], an = new Set();
        for (const [p, l] of lichter) {
          let x = p % B, y = Math.floor(p / B), d = RICHT[l.d].slice(); const punkte = [[x + .5, y + .5]];
          for (let i = 0; i < 200; i++) {
            x += d[0]; y += d[1];
            if (x < 0 || y < 0 || x >= B || y >= H) { punkte.push([x + .5 - d[0] * .5, y + .5 - d[1] * .5]); break; }
            const q = y * B + x;
            if (mauern.has(q) || lichter.has(q)) { punkte.push([x + .5 - d[0] * .5, y + .5 - d[1] * .5]); break; }
            if (ziele.has(q)) { punkte.push([x + .5, y + .5]); if (ziele.get(q).f === l.f) an.add(q); break; }
            if (sp.has(q)) { punkte.push([x + .5, y + .5]); const s = sp.get(q).s; d = s === 0 ? [-d[1], -d[0]] : [d[1], d[0]]; }
          }
          zuege.push({ punkte, f: l.f });
        }
        return { zuege, an };
      }
      let vorherZuege = null, vorherAn = null;
      const NS = 'http://www.w3.org/2000/svg';
      const linie = (pkte, f) => { const pl = document.createElementNS(NS, 'polyline'); pl.setAttribute('points', pkte.map(p => p.join(',')).join(' ')); pl.style.stroke = FARBE[f]; return pl; };
      function zeichnen(gekippt = -1) {
        ctx.anzeige(`Handgriffe ${griffe} / ${grenze3}`);
        const { zuege, an } = strahlen();
        gitter.replaceChildren(...Array.from({ length: B * H }, (_, p) => {
          const z = $('button', { class: 'sp-zelle', 'aria-label': 'Feld' });
          if (mauern.has(p)) { z.classList.add('mauer'); z.disabled = true; }
          else if (lichter.has(p)) { const l = lichter.get(p); z.classList.add('licht'); z.disabled = true; z.innerHTML = `<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="3.2" fill="${FARBE[l.f]}" stroke="#2a2118" stroke-width=".6"/></svg>`; z.setAttribute('aria-label', 'Laterne'); }
          else if (ziele.has(p)) { const zl = ziele.get(p); z.classList.add('kristall'); if (an.has(p)) z.classList.add('an'); z.disabled = true;
            z.innerHTML = `<svg viewBox="0 0 10 10"><path d="M5 1 8.5 4 5 9 1.5 4Z" fill="${an.has(p) ? FARBE[zl.f] : '#7d725c'}" stroke="${FARBE[zl.f]}" stroke-width=".7"/></svg>`;
            z.setAttribute('aria-label', `Kristall ${NAME[zl.f]}${an.has(p) ? ', leuchtet' : ''}`); }
          else if (sp.has(p)) { const s = sp.get(p); z.classList.add('spiegel'); if (s.fest) z.classList.add('fest');
            z.innerHTML = `<svg viewBox="0 0 10 10"><path d="${s.s === 0 ? 'M1.5 8.5 8.5 1.5' : 'M1.5 1.5 8.5 8.5'}" stroke="#2a2118" stroke-width="2.4" stroke-linecap="round"/><path d="${s.s === 0 ? 'M1.5 8.5 8.5 1.5' : 'M1.5 1.5 8.5 8.5'}" stroke="#dfe8ee" stroke-width="1.1" stroke-linecap="round"/>${s.fest ? '<circle cx="5" cy="5" r=".9" fill="#2a2118"/>' : ''}</svg>`;
            z.setAttribute('aria-label', s.fest ? 'fester Spiegel' : 'Spiegel'); z.onclick = () => kippen(p); }
          return z;
        }));
        // Strahlen: gleicher Anfang bleibt stehen, der neue Teil läuft vom Knick aus los
        const teile = [];
        zuege.forEach((zg, i) => {
          const alt = vorherZuege && vorherZuege[i] ? vorherZuege[i].punkte : null;
          let k = 0; if (alt) while (k < zg.punkte.length && k < alt.length && zg.punkte[k][0] === alt[k][0] && zg.punkte[k][1] === alt[k][1]) k++;
          if (!alt || k >= zg.punkte.length) { teile.push(linie(zg.punkte, zg.f)); return; }
          if (k >= 2) teile.push(linie(zg.punkte.slice(0, k), zg.f));
          const neu = linie(zg.punkte.slice(Math.max(0, k - 1)), zg.f); teile.push(neu);
          if (!WsFx.ruhig && neu.animate) { neu.setAttribute('pathLength', '1'); neu.style.strokeDasharray = '1'; neu.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 260, easing: 'ease-out', fill: 'backwards' }); }
        });
        svg.replaceChildren(...teile);
        vorherZuege = zuege;
        if (gekippt >= 0) { const el = gitter.children[gekippt].firstChild; if (el && el.animate && !WsFx.ruhig) el.animate([{ transform: `rotate(${sp.get(gekippt).s === 0 ? 90 : -90}deg) scale(.85)` }, { transform: 'rotate(0) scale(1)' }], { duration: 220, easing: 'cubic-bezier(.3,1.5,.5,1)' }); }
        if (vorherAn) { const neuAn = [...an].filter(q => !vorherAn.has(q)); if (neuAn.length) { WsFx.ton('licht'); neuAn.forEach(q => { const el = gitter.children[q]; WsFx.auftauchen(el.firstChild, 340, 160); setTimeout(() => WsFx.funkenAn(el, FARBE[ziele.get(q).f], 8, 30), 200); }); } }
        vorherAn = an;
        return an;
      }
      function kippen(p) {
        const s = sp.get(p); if (vorbei || !s || s.fest) return;
        s.s = 1 - s.s; griffe++; WsFx.ton('drehen');
        const an = zeichnen(p);
        if (an.size === ziele.size) {
          vorbei = true; WsFx.ton('fertig'); const st = griffe <= grenze3 ? 3 : griffe <= grenze2 ? 2 : 1;
          setTimeout(() => ctx.gewonnen(st, `${griffe} Handgriffe (Richtwert ${grenze3}).`), 500);
        }
      }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { loesen() { for (const [x, y, , , l] of L.spiegel) { if (l >= 0 && sp.get(y * B + x).s !== l) kippen(y * B + x); } } } };
    }
  });
})();
