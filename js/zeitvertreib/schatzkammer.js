/* Wunderstube: Schatzkammer (Kachel-Räumen) †. Level aus daten/schatzkammer.js (per Abräum-Reihenfolge lösbar gebaut).
   Freie Kacheln (nicht überdeckt) antippen → Leiste; 3 gleiche in der Leiste verschwinden. Leiste voll = verloren. */
(function () {
  'use strict';
  // † Märchensymbole als eigene Zeichnungen (Tintenkontur, dezente Farbe; viewBox 0 0 48 48)
  const T = 'stroke="#2a2118" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  const SYM = [
    ['Krone', `<path d="M9 36 7 15 16 23 24 11 32 23 41 15 39 36Z" fill="#e3b740" ${T}/><circle cx="24" cy="29" r="3" fill="#b8443a" stroke="#2a2118"/>`],
    ['Apfel', `<path d="M24 16c-6-5-16-2-15 9 1 10 8 16 15 13 7 3 14-3 15-13 1-11-9-14-15-9Z" fill="#c44a3a" ${T}/><path d="M24 16c0-4 1-7 4-9" fill="none" ${T}/><path d="M26 11c4-3 8-2 9 0-3 3-6 3-9 0Z" fill="#4f8a3c" ${T}/>`],
    ['Frosch', `<path d="M8 34c0-9 7-15 16-15s16 6 16 15c-5 3-27 3-32 0Z" fill="#5f9a4a" ${T}/><circle cx="16" cy="18" r="5" fill="#5f9a4a" ${T}/><circle cx="32" cy="18" r="5" fill="#5f9a4a" ${T}/><circle cx="16" cy="18" r="1.8" fill="#2a2118"/><circle cx="32" cy="18" r="1.8" fill="#2a2118"/><path d="M17 29q7 4 14 0" fill="none" ${T}/><path d="M17 8l3 5 4-6 4 6 3-5 1 6H16Z" fill="#e3b740" ${T}/>`],
    ['Schlüssel', `<circle cx="14" cy="24" r="7" fill="none" stroke="#2a2118" stroke-width="6"/><circle cx="14" cy="24" r="7" fill="none" stroke="#e3b740" stroke-width="3"/><path d="M21 24h20M35 24v7M40 24v5" fill="none" stroke="#2a2118" stroke-width="6" stroke-linecap="round"/><path d="M21 24h20M35 24v7M40 24v5" fill="none" stroke="#e3b740" stroke-width="3" stroke-linecap="round"/>`],
    ['Laterne', `<path d="M18 13h12l3 6v16l-3 5H18l-3-5V19Z" fill="#f3d36b" ${T}/><path d="M15 19h18M15 35h18M24 13V7M20 7h8" fill="none" ${T}/><path d="M24 22c3 3 3 7 0 9-3-2-3-6 0-9Z" fill="#e07a2f"/>`],
    ['Rose', `<path d="M24 41V24" fill="none" stroke="#4f8a3c" stroke-width="3"/><path d="M24 33c-5-1-8-4-9-8 5 0 8 3 9 8Z" fill="#4f8a3c" ${T}/><circle cx="24" cy="17" r="9" fill="#b8443a" ${T}/><path d="M20 15c2-3 7-3 8 1-1 3-5 4-7 2" fill="none" ${T}/>`],
    ['Spiegel', `<ellipse cx="24" cy="19" rx="11" ry="13" fill="#dfe8ee" stroke="#2a2118" stroke-width="5"/><ellipse cx="24" cy="19" rx="11" ry="13" fill="none" stroke="#e3b740" stroke-width="2.5"/><path d="M24 32v10M19 42h10" fill="none" ${T}/><path d="M18 14q3-4 7-4" fill="none" stroke="#fff" stroke-width="2"/>`],
    ['Feder', `<path d="M38 8C22 12 12 24 10 40c8-4 22-12 28-32Z" fill="#ece6d6" ${T}/><path d="M10 40 32 16M18 30l-5-2M23 24l-4-3M28 19l-3-3" fill="none" ${T}/>`],
    ['Sterntaler', `<circle cx="24" cy="24" r="16" fill="#e3b740" ${T}/><path d="M24 13l3 7 7 .5-5.5 4.5 2 7-6.5-4-6.5 4 2-7-5.5-4.5 7-.5Z" fill="#fff4c8" ${T}/>`],
    ['Brot', `<path d="M8 30c0-10 7-16 16-16s16 6 16 16c0 5-4 7-16 7S8 35 8 30Z" fill="#c9924a" ${T}/><path d="M16 22l3 5M23 19l2 6M30 21l-1 6" fill="none" ${T}/>`],
    ['Gans', `<path d="M30 10c4 0 6 3 5 6l-3 2c-2 4-1 8 3 11 3 3 2 9-6 10H14c-5 0-7-4-4-7 4-3 12-1 14-6 2-4 0-8 1-12 1-3 3-4 5-4Z" fill="#f3ead3" ${T}/><path d="M35 15l5 1-5 2" fill="#e07a2f" ${T}/><circle cx="31" cy="13" r="1.3" fill="#2a2118"/>`],
    ['Spindel', `<path d="M24 5v38" fill="none" stroke="#8a6a4a" stroke-width="3"/><path d="M24 12c-6 3-6 20 0 24 6-4 6-21 0-24Z" fill="#e8dcc0" ${T}/><path d="M18 18h12M17 24h14M18 30h12" fill="none" stroke="#b8443a" stroke-width="1.5"/><circle cx="24" cy="40" r="3" fill="#8a6a4a" ${T}/>`]
  ];
  window.WS_DINGE = SYM; // auch für den Erinnerungsspiegel
  const bild = i => `<svg viewBox="0 0 48 48" aria-hidden="true">${SYM[i][1]}</svg>`;
  const deckt = (a, b) => b.l > a.l && Math.abs(a.x - b.x) < 2 && Math.abs(a.y - b.y) < 2;

  Zeitvertreib.registrieren({
    id: 'schatzkammer', titel: 'Schatzkammer', sym: '🗝️', art: 'level',
    kurz: 'Märchenkacheln abtragen – drei gleiche in der Leiste verschwinden',
    bloecke: ['Erste Schätze', 'Mehr Kacheln', 'Drei Schichten', 'Volle Kammer', 'Verstreute Dreier', 'Vier Schichten', 'Verdeckte Kacheln', 'Tiefe Kammer', 'Fünf Schichten', 'Die letzte Prüfung'],
    dreiSterne: 'ohne den Rückholer.',
    regeln: 'Tippe freiliegende Kacheln an – sie wandern in die Leiste unten. Drei gleiche in der Leiste verschwinden.\n' +
      'Eine Kachel ist frei, wenn keine andere auf ihr liegt.\n' +
      'Ist die Leiste voll (7 Plätze), ist das Level verloren.\n' +
      'Der Rückholer ↶ legt die letzte Kachel zurück (2-mal je Level).\n' +
      'Später: verdeckte Kacheln, die ihr Bild erst zeigen, wenn sie frei liegen.\n' +
      '3 Sterne: ohne den Rückholer.',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv;
      const k = L.kacheln.map(([x, y, l, s], i) => ({ i, x, y, l, s, weg: false }));
      const leiste = []; let rueckholer = 2, benutzt = 0, vorbei = false, laeuft = false; const verlauf = [];
      ctx.aufgabe('Freie Kacheln antippen – drei gleiche verschwinden.');
      const minX = Math.min(...k.map(o => o.x)), maxX = Math.max(...k.map(o => o.x)) + 2, minY = Math.min(...k.map(o => o.y)), maxY = Math.max(...k.map(o => o.y)) + 2;
      const kammer = $('div', { class: 'sk-kammer', style: `aspect-ratio:${maxX - minX}/${(maxY - minY) * 1.15}` });
      const elLeiste = $('div', { class: 'sk-leiste' });
      feld.append(kammer, elLeiste);
      const frei = o => !k.some(p => !p.weg && deckt(o, p));
      const svgEl = (html, tag = 'span') => { const e = document.createElement(tag); e.innerHTML = html; return e; };
      function zeichnen(lst = leiste) {
        ctx.anzeige(`Rest ${k.filter(o => !o.weg).length}`);
        ctx.rueck(zurueck, verlauf.length > 0 && rueckholer > 0);
        kammer.replaceChildren(...k.filter(o => !o.weg).sort((a, b) => a.l - b.l).map(o => {
          const f = frei(o), zeig = f || !L.verdeckt;
          return $('button', { class: 'sk-kachel' + (f ? ' frei' : ' bedeckt'), disabled: !f,
            style: `left:${(o.x - minX) / (maxX - minX) * 100}%;top:${(o.y - minY) / (maxY - minY) * 100}%;width:${200 / (maxX - minX)}%;height:${200 / (maxY - minY)}%;z-index:${o.l + 1};--l:${o.l}`,
            'aria-label': zeig ? SYM[o.s][0] : 'verdeckt', onclick: () => nehmen(o) }, zeig ? (() => { const e = svgEl(bild(o.s)); e._obj = o; return e; })() : $('span', { class: 'sk-zu', text: '?' }));
        }));
        elLeiste.replaceChildren(...Array.from({ length: L.leiste }, (_, j) => $('div', { class: 'sk-platz' }, lst[j] != null ? (() => { const e = svgEl(bild(lst[j].s), 'span'); e._obj = lst[j]; return e; })() : null)));
      }
      async function nehmen(o) {
        if (vorbei || laeuft || o.weg || !frei(o)) return;
        laeuft = true;
        verlauf.push({ o, leiste: leiste.slice() });
        const alt = WsFx.merken([...kammer.querySelectorAll('span'), ...elLeiste.querySelectorAll('span')]);
        o.weg = true;
        // gleiche Symbole in der Leiste zusammenstellen
        const pos = leiste.map(x => x.s).lastIndexOf(o.s); leiste.splice(pos >= 0 ? pos + 1 : leiste.length, 0, o);
        WsFx.ton('plopp');
        zeichnen();
        // Kachel fliegt in die Leiste, Nachbarn rücken weich zur Seite; frei gewordene Kacheln tauchen auf
        await WsFx.gleiten([...elLeiste.querySelectorAll('span')], alt, { ms: 230, feder: true, neu: 'auftauchen' });
        const gleiche = leiste.filter(x => x.s === o.s);
        if (gleiche.length >= 3) {
          const drei = gleiche.slice(0, 3), els = [...elLeiste.querySelectorAll('span')].filter(e => drei.includes(e._obj));
          WsFx.ton('kette', 3);
          await WsFx.leuchten(els, 170);
          els.forEach(e => WsFx.funkenAn(e, '#e3b740', 7, 30));
          await WsFx.platzen(els, 170);
          const alt2 = WsFx.merken([...elLeiste.querySelectorAll('span')]);
          for (const g of drei) leiste.splice(leiste.indexOf(g), 1); verlauf.length = 0;
          zeichnen();
          await WsFx.gleiten([...elLeiste.querySelectorAll('span')], alt2, { ms: 200, feder: false });
        }
        laeuft = false;
        if (k.every(x => x.weg) && !leiste.length) {
          vorbei = true; WsFx.ton('fertig'); const s = benutzt === 0 ? 3 : benutzt === 1 ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, benutzt ? `Rückholer ${benutzt}-mal benutzt.` : 'Ohne Rückholer!'), 400);
        } else if (leiste.length >= L.leiste) {
          WsFx.ton('nein'); WsFx.wackeln(elLeiste);
          if (rueckholer > 0) ctx.meldung('Leiste voll – Rückholer ↶ benutzen?', 2200);
          else { vorbei = true; setTimeout(() => ctx.verloren('Die Leiste ist voll.', `Nur noch ${k.filter(x => !x.weg).length} Kacheln übrig.`), 400); }
        }
      }
      function zurueck() {
        if (rueckholer <= 0) return;
        const v = verlauf.pop(); if (!v) return;
        if (laeuft) { verlauf.push(v); return; }
        const alt = WsFx.merken([...kammer.querySelectorAll('span'), ...elLeiste.querySelectorAll('span')]);
        v.o.weg = false; leiste.splice(0, leiste.length, ...v.leiste); rueckholer--; benutzt++;
        WsFx.ton('zurueck'); zeichnen();
        WsFx.gleiten([...kammer.querySelectorAll('span'), ...elLeiste.querySelectorAll('span')], alt, { ms: 240, feder: false, neu: null });
      }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { k, frei, nehmen } };
    }
  });
})();
