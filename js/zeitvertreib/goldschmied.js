/* Wunderstube: Goldschmied (Merge aus 3 gleichen) †. Logik in goldschmied-kern.js, Level aus daten/goldschmied.js. */
(function () {
  'use strict';
  const GK = window.GoldschmiedKern;
  // Zeichnungen im Holzstich-Stil (Tintenkontur, dezente Farbe)
  const T = 'stroke="#2a2118" stroke-width="2.2" stroke-linejoin="round"';
  const muenze = (f, zeichen) => `<circle cx="24" cy="24" r="17" fill="${f}" ${T}/><circle cx="24" cy="24" r="12.5" fill="none" stroke="#2a2118" stroke-width="1.2" opacity=".6"/>${zeichen}`;
  const SVG = [
    `<path d="M10 30 C8 22 15 14 24 15 C33 13 41 20 38 29 C36 36 16 38 10 30Z" fill="#a39a8a" ${T}/><path d="M17 24 l5 -2 M27 21 l4 3" stroke="#2a2118" stroke-width="1.2"/>`,
    muenze('#c07a4a', '<path d="M19 24h10" stroke="#2a2118" stroke-width="2"/>'),
    muenze('#d7d7d2', '<path d="M24 16 26.5 22 33 22.5 28 26.5 29.5 33 24 29.5 18.5 33 20 26.5 15 22.5 21.5 22Z" fill="#2a2118" opacity=".55"/>'),
    muenze('#e3b740', '<path d="M16 28 17 19 21 23 24 17 27 23 31 19 32 28Z" fill="#2a2118" opacity=".55"/>'),
    `<path d="M13 10h22c0 10-4 16-11 17-7-1-11-7-11-17Z" fill="#e3b740" ${T}/><path d="M24 27v8M16 40h16l-3-5H19Z" fill="#e3b740" ${T}/>`,
    `<path d="M9 36 7 15 16 23 24 11 32 23 41 15 39 36Z" fill="#e3b740" ${T}/><circle cx="24" cy="29" r="3" fill="#b8443a" stroke="#2a2118"/>`,
    `<path d="M22 42 24 16 26 42Z" fill="#c07a4a" ${T}/><circle cx="24" cy="12" r="6" fill="#e3b740" ${T}/>`
  ];
  const RABE = `<path d="M8 30c6-2 10-8 18-9l6-6 7 2-5 3c3 4 1 10-5 12l4 6h-4l-4-5c-6 1-12-1-17-3Z" fill="#2b2522" ${T}/><circle cx="33" cy="18" r="1.2" fill="#e8dcc0"/>`;
  const FELS = `<path d="M6 38 10 18 22 10 36 14 42 30 36 40Z" fill="#6f665a" ${T}/><path d="M14 24l8 4 6-6M24 34l6-4" stroke="#2a2118" stroke-width="1.3"/>`;
  const svg = inhalt => `<svg viewBox="0 0 48 48" aria-hidden="true">${inhalt}</svg>`;

  Zeitvertreib.registrieren({
    id: 'goldschmied', titel: 'Goldschmied', sym: '👑', art: 'level',
    kurz: 'Drei gleiche verschmelzen – vom Kiesel bis zum Goldkelch',
    bloecke: ['Silbermünze', 'Goldmünze', 'Raben', 'Felsen', 'Goldkelch', 'Kleine Werkbank', 'Raben und Felsen', 'Zwei Münzen, viele Raben', 'Kelch auf kleiner Bank', 'Die letzte Prüfung',
      'Zweite Runde', 'Zwei Goldkelche', 'Kelch auf kleiner Bank', 'Die Krone', 'Zwei Kelche, viele Raben', 'Krone mit Felsen', 'Zwei Kelche, kleine Bank', 'Krone und Raben', 'Rabenschwarm', 'Die große Prüfung'],
    dreiSterne: 'mindestens ein Fünftel der Funde übrig.',
    regeln: 'Lege den Fund (oben links) auf ein freies Feld der Werkbank.\n' +
      'Liegen danach 3 oder mehr gleiche zusammen (waagerecht oder senkrecht), verschmelzen sie an dieser Stelle zur nächsten Stufe – das kann eine Kette auslösen.\n' +
      'Kiesel → Kupfermünze → Silbermünze → Goldmünze → Goldkelch.\n' +
      'Stelle das Ziel her, bevor die Funde ausgehen. Gestrichelte Felder zeigen, wo eine Verschmelzung entsteht.\n' +
      'Raben lassen sich nicht verschmelzen; eine Verschmelzung direkt daneben verscheucht sie. Auf Felsen kann nichts liegen.\n' +
      'Das Vorratsfach: Antippen tauscht den Fund mit dem Fach.',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv, z = GK.neu(L), n = z.n;
      let vorbei = false, laeuft = false;
      const name = s => !s ? 'frei' : s.rabe ? 'Rabe' : s.fels ? 'Felsen' : GK.STUFEN[s.t];
      const bild = s => !s ? '' : s.rabe ? svg(RABE) : s.fels ? svg(FELS) : svg(SVG[s.t]);
      const elFund = $('div', { class: 'pz-fund' }), elVorrat = $('button', { class: 'pz-vorrat', 'aria-label': 'Vorratsfach – tauschen', onclick: () => { if (!vorbei && !laeuft) { GK.tauschen(z); WsFx.ton('plopp'); zeichnen(); WsFx.federn(elFund); WsFx.federn(elVorrat); } } });
      const elZiel = $('div', { class: 'pz-box' });
      const riff = $('div', { class: 'pz-riff', style: `grid-template-columns:repeat(${n},1fr)` });
      feld.append($('div', { class: 'pz-kopf' },
        $('div', { class: 'pz-box' }, $('small', { text: 'Fund' }), elFund),
        $('div', { class: 'pz-box' }, $('small', { text: 'Vorrat' }), elVorrat), elZiel), riff);
      function zeichnen(g = z.g) {
        ctx.anzeige(`Funde ${z.rest}`);
        ctx.aufgabe(`Ziel: ${L.ziel.anzahl > 1 ? L.ziel.anzahl + '× ' : ''}${GK.STUFEN[L.ziel.t]} · jetzt: ${name(z.fund)}`);
        elFund.innerHTML = bild(z.fund); elVorrat.innerHTML = z.vorrat ? bild(z.vorrat) : '–';
        elZiel.replaceChildren($('small', { text: 'Ziel' }), $('div', { class: 'pz-fund ziel' + (GK.geschafft(z) ? ' fertig' : '') }));
        elZiel.lastChild.innerHTML = svg(SVG[L.ziel.t]) + `<b>${z.erreicht}/${L.ziel.anzahl}</b>`;
        riff.replaceChildren(...g.map((s, p) => {
          const b = $('button', { class: 'pz-feld' + (s ? (s.rabe ? ' igel' : s.fels ? ' fels' : ` t${s.t}`) : ' frei') + (s && s.neu ? ' neu' : ''),
            'aria-label': name(s), disabled: !!(s && s.fels), onclick: () => setzen(p) });
          b.innerHTML = bild(s);
          if (s) delete s.neu;
          if (g === z.g && !s && !z.fund.rabe) { const pr = GK.probe(z, p); if (pr && pr.stufen.length) b.classList.add('treffer'); }
          return b;
        }));
      }
      const FARBE = ['#a39a8a', '#c07a4a', '#e8e8e2', '#e3b740', '#e3b740', '#f0c850', '#e3b740'];
      async function setzen(p) {
        if (vorbei || laeuft || z.g[p]) return;
        const fund = z.fund, vorher = z.g.slice();
        const e = GK.setzen(z, p); if (!e) return;
        laeuft = true;
        // 1. Fund landet auf dem Feld
        const g = vorher.slice(); g[p] = fund.rabe ? { rabe: true } : { t: fund.t };
        zeichnen(g); WsFx.ton('plopp'); WsFx.auftauchen(riff.children[p], 260);
        await WsFx.warte(e.schritte.length ? 200 : 120);
        // 2. jede Verschmelzung: Gruppe leuchtet, fliegt zur Mitte, neue Stufe erscheint
        for (let i = 0; i < e.schritte.length; i++) {
          const st = e.schritte[i], els = st.gruppe.map(q => riff.children[q]);
          await WsFx.leuchten(els, 170);
          WsFx.ton('verschmelzen', i + st.t - 1);
          await WsFx.hinzu(els.filter((_, j) => st.gruppe[j] !== p), riff.children[p], 220);
          for (const q of st.gruppe) g[q] = null;
          for (const q of st.raben) g[q] = null;
          g[p] = { t: st.t };
          const rabenEls = st.raben.map(q => riff.children[q]);
          if (rabenEls.length) { WsFx.platzen(rabenEls, 200); rabenEls.forEach(el => WsFx.funkenAn(el, '#4a4038', 6, 30)); await WsFx.warte(160); }
          zeichnen(g);
          const el = riff.children[p];
          WsFx.auftauchen(el, 360); WsFx.funkenAn(el, FARBE[st.t], 8 + st.t * 2, 34 + st.t * 4);
          WsFx.text(el, GK.STUFEN[st.t] + (i ? ` · Kette ×${i + 1}` : ''), FARBE[st.t]);
          await WsFx.warte(260);
        }
        if (e.raben) ctx.meldung('Rabe verscheucht', 900);
        zeichnen();
        laeuft = false;
        if (GK.geschafft(z)) {
          vorbei = true; WsFx.ton('fertig'); const s = z.rest >= Math.ceil(L.funde / 5) ? 3 : z.rest >= Math.ceil(L.funde / 12) ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, `${z.rest} von ${L.funde} Funden übrig.`), 450);
        } else if (z.rest <= 0 || GK.voll(z)) {
          vorbei = true;
          setTimeout(() => ctx.verloren(GK.voll(z) ? 'Die Werkbank ist voll.' : 'Die Funde sind aufgebraucht.',
            `Geschafft: ${z.erreicht} von ${L.ziel.anzahl} ${GK.STUFEN[L.ziel.t]}.`), 450);
        }
      }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { z, setzen } };
    }
  });
})();
