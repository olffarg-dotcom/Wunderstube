/* Zeitvertreib: Laderaum (Block-Puzzle) †. Drei Frachtstücke auf ein 8×8-Feld ziehen; volle Reihen und Spalten werden geräumt.
   Runde endet, wenn keines der Stücke mehr passt. */
(function () {
  'use strict';
  const N = 8;
  const FORMEN = [ // Zellen [x,y]
    [[0, 0]], [[0, 0], [1, 0]], [[0, 0], [0, 1]], [[0, 0], [1, 0], [2, 0]], [[0, 0], [0, 1], [0, 2]],
    [[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [0, 1], [0, 2], [0, 3]], [[0, 0], [1, 0], [0, 1], [1, 1]],
    [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]],
    [[0, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1]],
    [[0, 0], [0, 1], [0, 2], [1, 2]], [[1, 0], [1, 1], [1, 2], [0, 2]], [[0, 0], [1, 0], [2, 0], [1, 1]],
    [[0, 0], [1, 0], [1, 1], [2, 1]], [[1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2]],
    [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]]
  ];
  const HOLZ = ['#8a5a32', '#6f7d4a', '#7a3f3a', '#4d6a80', '#a07b3a', '#5b4a6e']; // † Kistenfarben

  Zeitvertreib.registrieren({
    id: 'laderaum', titel: 'Laderaum', sym: '📦', art: 'endlos', sternPunkte: [300, 900, 2000],
    kurz: 'Frachtstücke stauen – volle Reihen werden geräumt',
    regeln: 'Zieh die Frachtstücke unten in den Laderaum. Drehen geht nicht.\n' +
      'Ist eine Reihe oder Spalte ganz voll, wird sie geräumt. Mehrere auf einmal und Räumungen hintereinander geben Zusatzpunkte.\n' +
      'Sind alle drei Stücke gesetzt, kommen drei neue. Die Runde endet, wenn keines mehr passt.\n' +
      'Sterne ab 300 / 900 / 2000 Punkten.',
    starten(feld, ctx) {
      const { $ } = ctx, rnd = ctx.zufall;
      const g = Array.from({ length: N * N }, () => null);
      let punkte = 0, serie = 0, vorbei = false, hand = [];
      const raum = $('div', { class: 'lr-raum', style: `grid-template-columns:repeat(${N},1fr)` });
      const ablage = $('div', { class: 'lr-hand' });
      feld.append(raum, ablage);
      ctx.aufgabe('Frachtstücke in den Laderaum ziehen.');

      function neueHand() {
        hand = [0, 1, 2].map(() => ({ form: FORMEN[Math.floor(rnd() * FORMEN.length)], farbe: HOLZ[Math.floor(rnd() * HOLZ.length)] }));
      }
      const passt = (form, ox, oy) => form.every(([x, y]) => { const a = ox + x, b = oy + y; return a >= 0 && b >= 0 && a < N && b < N && !g[b * N + a]; });
      const irgendwo = form => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (passt(form, x, y)) return true; return false; };

      function setzen(i, ox, oy) {
        const st = hand[i]; if (!st || !passt(st.form, ox, oy)) return false;
        for (const [x, y] of st.form) g[(oy + y) * N + ox + x] = st.farbe;
        punkte += st.form.length; hand[i] = null;
        // volle Reihen/Spalten
        const reihen = [], spalten = [];
        for (let y = 0; y < N; y++) if ([...Array(N).keys()].every(x => g[y * N + x])) reihen.push(y);
        for (let x = 0; x < N; x++) if ([...Array(N).keys()].every(y => g[y * N + x])) spalten.push(x);
        const n = reihen.length + spalten.length;
        if (n) {
          serie++;
          for (const y of reihen) for (let x = 0; x < N; x++) g[y * N + x] = null;
          for (const x of spalten) for (let y = 0; y < N; y++) g[y * N + x] = null;
          const plus = 10 * n * n + (serie > 1 ? 10 * (serie - 1) : 0);
          punkte += plus;
          ctx.meldung(`${n > 1 ? n + ' Reihen' : 'Reihe'} geräumt +${plus}${serie > 1 ? ` · Serie ${serie}` : ''}`, 1100);
        } else serie = 0;
        if (hand.every(h => !h)) neueHand();
        zeichnen();
        if (!hand.some(h => h && irgendwo(h.form))) { vorbei = true; setTimeout(() => ctx.runde(punkte, 'Kein Frachtstück passt mehr.'), 500); }
        return true;
      }

      function stueckEl(st, gr) {
        const w = Math.max(...st.form.map(c => c[0])) + 1, h = Math.max(...st.form.map(c => c[1])) + 1;
        const el = $('div', { class: 'lr-stueck', style: `grid-template-columns:repeat(${w},${gr}px);grid-template-rows:repeat(${h},${gr}px)` });
        for (const [x, y] of st.form) el.append($('span', { style: `grid-column:${x + 1};grid-row:${y + 1};background:${st.farbe}` }));
        return el;
      }
      function zeichnen() {
        ctx.anzeige(`${punkte} Punkte`);
        raum.replaceChildren(...g.map(c => $('div', { class: 'lr-zelle' + (c ? ' voll' : ''), style: c ? `background:${c}` : '' })));
        ablage.replaceChildren(...hand.map((st, i) => {
          const fach = $('div', { class: 'lr-fach' });
          if (st) { const el = stueckEl(st, 18); if (!irgendwo(st.form)) el.classList.add('passt-nicht'); fach.append(el); ziehbar(el, i); }
          return fach;
        }));
      }
      // Ziehen: das Stück schwebt über dem Finger (damit man sieht, wohin es kommt); Vorschau im Raum
      function ziehbar(el, i) {
        el.style.touchAction = 'none';
        el.addEventListener('pointerdown', e => {
          if (vorbei) return;
          const st = hand[i]; const zelle = raum.getBoundingClientRect().width / N;
          const geist = stueckEl(st, zelle - 2); geist.classList.add('lr-geist'); document.body.append(geist);
          const h = Math.max(...st.form.map(c => c[1])) + 1, w = Math.max(...st.form.map(c => c[0])) + 1;
          let ziel = null;
          const bewegen = ev => {
            const gx = ev.clientX - w * zelle / 2, gy = ev.clientY - h * zelle - 40;
            geist.style.left = gx + 'px'; geist.style.top = gy + 'px';
            const r = raum.getBoundingClientRect();
            const ox = Math.round((gx - r.left) / zelle), oy = Math.round((gy - r.top) / zelle);
            ziel = passt(st.form, ox, oy) ? [ox, oy] : null;
            raum.querySelectorAll('.vorschau').forEach(z => z.classList.remove('vorschau'));
            if (ziel) {
              for (const [x, y] of st.form) raum.children[(oy + y) * N + ox + x].classList.add('vorschau');
              const z0 = raum.children[oy * N + ox].getBoundingClientRect(); // Geist einrasten
              geist.style.left = z0.left + 'px'; geist.style.top = z0.top + 'px';
            }
          };
          const ende = () => {
            document.removeEventListener('pointermove', bewegen); document.removeEventListener('pointerup', ende); document.removeEventListener('pointercancel', ende);
            geist.remove();
            if (ziel) setzen(i, ziel[0], ziel[1]); else zeichnen();
          };
          document.addEventListener('pointermove', bewegen); document.addEventListener('pointerup', ende); document.addEventListener('pointercancel', ende);
          el.style.opacity = '.3'; bewegen(e);
        });
      }
      neueHand(); zeichnen();
      return { stopp() { vorbei = true; }, _setzen: setzen, _hand: () => hand };
    }
  });
})();
