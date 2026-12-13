/* Wunderstube: Schatzkammer (Kachel-Räumen) †. Level aus daten/schatzkammer.js (per Abräum-Reihenfolge lösbar gebaut).
   Freie Kacheln (nicht überdeckt) antippen → Leiste; 3 gleiche in der Leiste verschwinden. Leiste voll = verloren. */
(function () {
  'use strict';
  const SYM = [ // † Märchensymbole
    ['👑', 'Krone'], ['🍎', 'Apfel'], ['🐸', 'Frosch'], ['🔑', 'Schlüssel'], ['🏮', 'Laterne'], ['🌹', 'Rose'],
    ['🪞', 'Spiegel'], ['🪶', 'Feder'], ['⭐', 'Sterntaler'], ['🍞', 'Brot'], ['🪿', 'Gans'], ['🧵', 'Spindel']
  ];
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
      const leiste = []; let rueckholer = 2, benutzt = 0, vorbei = false; const verlauf = [];
      ctx.aufgabe('Freie Kacheln antippen – drei gleiche verschwinden.');
      const minX = Math.min(...k.map(o => o.x)), maxX = Math.max(...k.map(o => o.x)) + 2, minY = Math.min(...k.map(o => o.y)), maxY = Math.max(...k.map(o => o.y)) + 2;
      const kammer = $('div', { class: 'sk-kammer', style: `aspect-ratio:${maxX - minX}/${(maxY - minY) * 1.15}` });
      const elLeiste = $('div', { class: 'sk-leiste' });
      feld.append(kammer, elLeiste);
      const frei = o => !k.some(p => !p.weg && deckt(o, p));
      function zeichnen() {
        ctx.anzeige(`Rest ${k.filter(o => !o.weg).length}`);
        ctx.rueck(zurueck, verlauf.length > 0 && rueckholer > 0);
        kammer.replaceChildren(...k.filter(o => !o.weg).sort((a, b) => a.l - b.l).map(o => {
          const f = frei(o), zeig = f || !L.verdeckt;
          return $('button', { class: 'sk-kachel' + (f ? ' frei' : ' bedeckt'), disabled: !f,
            style: `left:${(o.x - minX) / (maxX - minX) * 100}%;top:${(o.y - minY) / (maxY - minY) * 100}%;width:${200 / (maxX - minX)}%;height:${200 / (maxY - minY)}%;z-index:${o.l + 1};--l:${o.l}`,
            'aria-label': zeig ? SYM[o.s][1] : 'verdeckt', onclick: () => nehmen(o) }, $('span', { text: zeig ? SYM[o.s][0] : '?' }));
        }));
        elLeiste.replaceChildren(...Array.from({ length: L.leiste }, (_, j) => $('div', { class: 'sk-platz' }, leiste[j] != null ? $('span', { text: SYM[leiste[j].s][0] }) : null)));
      }
      function nehmen(o) {
        if (vorbei || o.weg || !frei(o)) return;
        verlauf.push({ o, leiste: leiste.slice() });
        o.weg = true;
        // gleiche Symbole in der Leiste zusammenstellen
        const pos = leiste.map(x => x.s).lastIndexOf(o.s); leiste.splice(pos >= 0 ? pos + 1 : leiste.length, 0, o);
        const gleiche = leiste.filter(x => x.s === o.s);
        if (gleiche.length >= 3) { for (const g of gleiche.slice(0, 3)) leiste.splice(leiste.indexOf(g), 1); verlauf.length = 0; }
        zeichnen();
        if (k.every(x => x.weg) && !leiste.length) {
          vorbei = true; const s = benutzt === 0 ? 3 : benutzt === 1 ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, benutzt ? `Rückholer ${benutzt}-mal benutzt.` : 'Ohne Rückholer!'), 400);
        } else if (leiste.length >= L.leiste) {
          if (rueckholer > 0) ctx.meldung('Leiste voll – Rückholer ↶ benutzen?', 2200);
          else { vorbei = true; setTimeout(() => ctx.verloren('Die Leiste ist voll.', `Nur noch ${k.filter(x => !x.weg).length} Kacheln übrig.`), 400); }
        }
      }
      function zurueck() {
        if (rueckholer <= 0) return;
        const v = verlauf.pop(); if (!v) return;
        v.o.weg = false; leiste.splice(0, leiste.length, ...v.leiste); rueckholer--; benutzt++;
        zeichnen();
      }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { k, frei, nehmen } };
    }
  });
})();
