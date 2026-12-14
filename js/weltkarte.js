/* Weltkarte – Fahrt der Nautilus als Fortschrittsanzeige (konzept-v0.1 Abschn. 3: „Weltkarte mit Stationen“).
   Je Spielkapitel eine Station. Positionen nach den Orts- und Positionsangaben im Buch, auf der Karte gerundet (ungefähr).
   Länder: Natural Earth 110m (gemeinfrei), erzeugt mit tools/weltkarte/bau.py. Karte beginnt bei 150° W (x = Länge + 150). */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;
  const K = Spiel.konto;
  // Weg je Kapitel: Punkte [Breite, Länge (Greenwich)]; der letzte Punkt ist die Station. Ort = Beschriftung.
  const ROUTE = {
    1: { ort: 'Von New York um Kap Hoorn', weg: [[40.7, -74], [10, -50], [-35, -52], [-56, -67.3]] },
    2: { ort: 'Vor Japan: an Bord gefangen', weg: [[-40, -95], [-20, -110], [10, -130], [25, -160], [30.1, 139]] },
    3: { ort: 'Der schwarze Strom (Kuro-Schio)', weg: [[33, 147]] },
    4: { ort: 'Insel Crespo', weg: [[32.7, -165.5]] },
    5: { ort: 'Vanikoro und die Torres-Straße', weg: [[8.9, -137], [-16, -150], [-17, 178], [-11.7, 166.9], [-10, 142.5]] },
    6: { ort: 'Timor und das Korallenreich', weg: [[-10, 124], [-15, 107]] },
    7: { ort: 'Ceylon: die Perlenbänke', weg: [[-12, 96.8], [8.8, 79.5]] },
    8: { ort: 'Rotes Meer und Arabischer Tunnel', weg: [[12.5, 45], [21.5, 38.5], [29.5, 32.8]] },
    9: { ort: 'Griechenland, Mittelmeer, Vigo', weg: [[35.5, 25], [37.5, 11], [36, -6], [42.2, -8.7]] },
    10: { ort: 'Atlantis', weg: [[33.4, -18.6]] },
    11: { ort: 'Tangmeer und Südpol', weg: [[28, -45], [-45.6, -40], [-67.6, -34], [-79, -30]] },
    12: { ort: 'Gefangen im Eis', weg: [[-67, -45]] },
    13: { ort: 'Kraken bei den Lucayischen Inseln, Golfstrom', weg: [[-55, -66], [-5, -32], [0, -48], [12, -60], [25, -77], [35, -70]] },
    14: { ort: 'Vengeur und Maelstrom', weg: [[47.4, -19.8], [60, -5], [67.8, 12.8]] }
  };
  const xy = ([b, l]) => [((l + 150) % 360 + 360) % 360, 84 - Math.max(b, -80)];
  const NS = 'http://www.w3.org/2000/svg';
  const svg = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };

  // Linie ohne Sprung über den Kartenrand: zerlegt bei Sprüngen > 180° in Teilstücke
  function teilstuecke(punkte) {
    const stuecke = []; let akt = [];
    punkte.forEach((p, i) => {
      if (i && Math.abs(p[0] - punkte[i - 1][0]) > 180) {
        const [a, b] = [punkte[i - 1], p], rechts = a[0] > b[0];
        const xa = rechts ? 360 : 0, xb = rechts ? 0 : 360;
        const t = (xa - a[0]) / ((b[0] + (rechts ? 360 : -360)) - a[0]), y = a[1] + t * (b[1] - a[1]);
        akt.push([xa, y]); stuecke.push(akt); akt = [[xb, y]];
      }
      akt.push(p);
    });
    stuecke.push(akt); return stuecke;
  }

  function karte(zurueck) {
    zurueck = zurueck || (() => Spiel.uebersicht());
    const st = K.stand(), lvs = Spiel.levels();
    const kap = {}; for (const l of lvs) (kap[l.kapitel] = kap[l.kapitel] || []).push(l);
    const nummern = Object.keys(kap).map(Number).sort((a, b) => a - b);
    const fertig = n => kap[n].every(l => st.sterne[l.id] > 0), begonnen = n => kap[n].some(l => st.sterne[l.id] > 0 || (st.bezahlt || {})[l.id]);
    const akt = (Spiel.aktuellesLevel() || {}).kapitel;
    const s = svg('svg', { viewBox: '0 0 360 164', class: 'weltkarte', role: 'img', 'aria-label': 'Weltkarte mit der Fahrt der Nautilus' });
    s.append(svg('rect', { x: 0, y: 0, width: 360, height: 164, class: 'wk-meer' }));
    const netz = svg('g', { class: 'wk-netz' });
    for (let l = 0; l <= 360; l += 30) netz.append(svg('line', { x1: l, y1: 0, x2: l, y2: 164 }));
    for (let b = 84 - 60; b <= 164; b += 30) netz.append(svg('line', { x1: 0, y1: b, x2: 360, y2: b }));
    s.append(netz);
    s.append(svg('path', { d: window.WELTKARTE_LAND || '', class: 'wk-land' }));
    // Fahrt: gefahrene Strecke durchgezogen, Rest gestrichelt
    let vorher = null;
    for (const n of nummern) {
      const r = ROUTE[n]; if (!r) continue;
      const pkt = (vorher ? [vorher] : []).concat(r.weg.map(xy));
      for (const t of teilstuecke(pkt)) s.append(svg('polyline', { points: t.map(p => p.join(',')).join(' '), class: 'wk-weg' + (begonnen(n) ? ' gefahren' : '') }));
      vorher = xy(r.weg[r.weg.length - 1]);
    }
    for (const n of nummern) {
      const r = ROUTE[n]; if (!r) continue;
      const [x, y] = xy(r.weg[r.weg.length - 1]);
      const g = svg('g', { class: 'wk-station' + (fertig(n) ? ' fertig' : begonnen(n) ? ' begonnen' : '') + (String(n) === String(akt) ? ' aktuell' : ''), tabindex: 0, role: 'button', 'aria-label': `Kapitel ${n}: ${r.ort}` });
      g.append(svg('circle', { cx: x, cy: y, r: 4.2 }));
      const t = svg('text', { x, y: y + 1.6 }); t.textContent = n; g.append(t);
      g.addEventListener('click', () => waehlen(n));
      s.append(g);
    }
    const info = $('div', { class: 'wk-info' });
    function waehlen(n) {
      const r = ROUTE[n], l = kap[n], frei = Spiel.freigeschaltet(l[0]);
      const sterne = l.reduce((a, v) => a + (st.sterne[v.id] || 0), 0);
      info.replaceChildren(
        $('b', { text: `Kapitel ${n}: ${l[0].kapitelTitel}` }),
        $('div', { class: 'hinweis-klein', text: `${r.ort} · ${l.filter(v => st.sterne[v.id] > 0).length}/${l.length} Level · ★ ${sterne}` }),
        $('button', { class: 'haupt', text: frei ? 'Zum Kapitel' : '🔒 noch nicht erreicht', disabled: !frei,
          onclick: () => { st.kapitelOffen = st.kapitelOffen || {}; st.kapitelOffen[n] = true; K.speichern(); Spiel.uebersicht(); } }));
    }
    const rolle = $('div', { class: 'wk-rolle' }); rolle.append(s);
    Spiel.zeige($('div', { class: 'schirm uebersicht wk-schirm' },
      $('div', { class: 'kopfzeile' }, $('button', { 'aria-label': 'Zurück', text: '←', onclick: zurueck }), $('span', { class: 'kopf-titel', text: 'Die Fahrt der Nautilus' }), $('span')),
      rolle, info,
      $('p', { class: 'hinweis-klein', text: 'Stationen nach den Ortsangaben im Buch, auf der Karte ungefähr eingezeichnet. Zum Verschieben wischen.' })));
    if (akt) waehlen(Number(akt)); else waehlen(nummern[0]);
    // aktuelle Station in die Mitte rollen
    const r = ROUTE[akt] || ROUTE[nummern[0]];
    if (r) { const [x] = xy(r.weg[r.weg.length - 1]); requestAnimationFrame(() => { rolle.scrollLeft = x / 360 * rolle.scrollWidth - rolle.clientWidth / 2; }); }
  }

  window.Weltkarte = { zeigen: karte, ROUTE };
})();
