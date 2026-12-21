/* Wunderstube: Erinnerungsspiegel (Paare finden) †. Level aus daten/erinnerung.js (tools/wunderstube/erinnerung.mjs):
   Größe, Besonderheiten, Stern-Grenzen. Die Lage wird bei jedem Start neu gemischt. Bilder aus der Schatzkammer (WS_DINGE). */
(function () {
  'use strict';
  const mischen = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  Zeitvertreib.registrieren({
    id: 'erinnerung', titel: 'Erinnerungsspiegel', sym: '◇', art: 'level',
    kurz: 'Verdeckte Spiegel aufdecken und gleiche Bilder finden',
    bloecke: ['Erste Paare', 'Mehr Paare', 'Wandernde Spiegel', 'Großer Spiegelsaal', 'Dreier', 'Tag und Nacht', 'Unruhige Spiegel', 'Mehr Dreier', 'Spiegelnacht', 'Die letzte Prüfung',
      'Wandernde Dreier', 'Viele Dreier', 'Zweite Spiegelnacht', 'Dreier bei Tag und Nacht', 'Tiefe Nacht', 'Unruhige Dreier', 'Spiegellabyrinth', 'Dreier in der Nacht', 'Großer Saal bei Nacht', 'Die große Prüfung'],
    dreiSterne: 'mit wenigen Zügen.',
    regeln: 'Decke zwei Spiegel auf. Zeigen sie dasselbe Bild, bleiben sie offen; sonst drehen sie sich wieder um.\n' +
      'Später gehören drei gleiche Bilder zusammen, und bei „Tag und Nacht“ gibt es jedes Bild mit hellem und mit dunklem Grund – nur gleicher Grund passt.\n' +
      'Wandernde Spiegel: Nach einem Fehlgriff tauschen zwei verdeckte Spiegel sichtbar den Platz.\n' +
      'Die Zahl der Züge oben entscheidet über die Sterne.',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv, k = L.k, DINGE = window.WS_DINGE || [];
      const syms = mischen([...Array(DINGE.length).keys()]);
      const gruppeBild = g => L.aehnlich ? { s: syms[g >> 1], nacht: g % 2 === 1 } : { s: syms[g], nacht: false };
      const karten = mischen([...Array(L.gruppen * k).keys()].map(i => Math.floor(i / k))).map(g => ({ g, weg: false, auf: false }));
      const n = karten.length, spalten = n <= 8 ? 4 : n <= 12 ? 4 : n <= 20 ? 5 : 6;
      let zuege = 0, offen = [], falsch = null, vorbei = false, sperre = false;
      ctx.aufgabe(k === 3 ? 'Finde jeweils drei gleiche Bilder.' : 'Finde jeweils zwei gleiche Bilder.');
      const saal = $('div', { class: 'em-saal', style: `grid-template-columns:repeat(${spalten},1fr)` });
      feld.append(saal);
      karten.forEach(c => {
        const b = gruppeBild(c.g);
        c.el = $('button', { class: 'em-karte' + (b.nacht ? ' nacht' : ''), 'aria-label': 'verdeckter Spiegel', onclick: () => tippen(c) });
        c.el.innerHTML = `<span class="em-innen"><span class="em-rueck"></span><span class="em-bild"><svg viewBox="0 0 48 48" aria-hidden="true">${(DINGE[b.s] || ['', ''])[1]}</svg></span></span>`;
        c.el._obj = c; saal.append(c.el);
      });
      function anzeigen() { ctx.anzeige(`Züge ${zuege} · ★★★ bis ${L.drei}`); }
      function drehen(c, auf) {
        c.auf = auf; c.el.classList.toggle('auf', auf);
        const b = gruppeBild(c.g);
        c.el.setAttribute('aria-label', auf ? (DINGE[b.s] || ['Bild'])[0] + (b.nacht ? ' (Nacht)' : '') : 'verdeckter Spiegel');
      }
      function zuklappen() {
        if (!falsch) return;
        const f = falsch; falsch = null; clearTimeout(f.t);
        f.karten.forEach(c => drehen(c, false));
        if (L.tausch) tauschen();
      }
      function tauschen() {
        const rest = karten.filter(c => !c.weg && !c.auf);
        if (rest.length < 2) return;
        const a = rest[Math.floor(Math.random() * rest.length)]; let b = a;
        while (b === a) b = rest[Math.floor(Math.random() * rest.length)];
        const alt = WsFx.merken(karten.map(c => c.el));
        const ia = karten.indexOf(a), ib = karten.indexOf(b);
        [karten[ia], karten[ib]] = [karten[ib], karten[ia]];
        saal.replaceChildren(...karten.map(c => c.el));
        [a.el, b.el].forEach(e => e.classList.add('wandert'));
        WsFx.ton('schieben');
        WsFx.gleiten([a.el, b.el], alt, { ms: 520, feder: false }).then(() => [a.el, b.el].forEach(e => e.classList.remove('wandert')));
      }
      function tippen(c) {
        if (vorbei || sperre || c.weg || c.auf) return;
        zuklappen();
        drehen(c, true); offen.push(c); WsFx.ton('drehen');
        if (offen[0].g !== c.g) { // Fehlgriff
          zuege++; const ks = offen; offen = [];
          falsch = { karten: ks, t: setTimeout(zuklappen, WsFx.ruhig ? 700 : 1000) };
          setTimeout(() => { WsFx.ton('nein'); ks.forEach(x => WsFx.wackeln(x.el)); }, 260);
          anzeigen(); return;
        }
        if (offen.length < k) return;
        zuege++; const ks = offen; offen = [];
        ks.forEach(x => { x.weg = true; });
        setTimeout(() => {
          ks.forEach(x => x.el.classList.add('weg'));
          WsFx.leuchten(ks.map(x => x.el), 380); WsFx.ton('treffer', k);
          ks.forEach(x => WsFx.funkenAn(x.el, '#f3d36b', 7, 26));
        }, 240);
        anzeigen();
        if (karten.every(x => x.weg)) {
          vorbei = true;
          const s = zuege <= L.drei ? 3 : zuege <= L.zwei ? 2 : 1;
          setTimeout(() => { WsFx.ton('fertig'); karten.forEach((x, i) => setTimeout(() => WsFx.funkenAn(x.el, '#f3d36b', 2, 16), WsFx.ruhig ? 0 : i * 15)); }, 500);
          setTimeout(() => ctx.gewonnen(s, `${zuege} Züge.`), 1300);
        }
      }
      anzeigen();
      return {
        stopp() { vorbei = true; if (falsch) clearTimeout(falsch.t); },
        _test: {
          loesen() { // deckt Gruppe für Gruppe auf (bestes Ergebnis)
            const gs = [...new Set(karten.filter(x => !x.weg).map(x => x.g))];
            gs.forEach(g => karten.filter(x => x.g === g && !x.weg).forEach(tippen));
          },
          fehlgriff() { const a = karten.find(x => !x.weg), b = karten.find(x => !x.weg && x.g !== a.g); tippen(a); tippen(b); },
          karten
        }
      };
    }
  });
})();
