/* Wunderstube: Burghof. Level aus daten/hof.js (tools/wunderstube/hof.mjs, Mindestzüge per Löser in hof-kern.js).
   Karren mit dem Finger über freie Felder schieben; steht ein Karren mit ganzer Breite an einem Tor seiner Farbe, fährt er hinaus.
   Ein Zug = ein Karren einmal geschoben (egal wie weit). Ohne Zeitdruck; Rückgängig zählt als Zug. */
(function () {
  'use strict';
  // Farbe + Zeichen (damit die Farben auch ohne Farbsehen unterscheidbar sind)
  const FARBEN = [['#b8443a', 'rot', 'M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16Z'], ['#3f6fa8', 'blau', 'M12 3 21 19H3Z'], ['#4f8a45', 'grün', 'M5 5h14v14H5Z'],
    ['#d9a62e', 'gelb', 'M12 2 22 12 12 22 2 12Z'], ['#7d4f9a', 'violett', 'M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6Z'], ['#d06f2a', 'orange', 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z']];
  const zeichen = f => `<svg viewBox="0 0 24 24"><path d="${FARBEN[f][2]}" fill="#fff8e6" stroke="#2a2118" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

  Zeitvertreib.registrieren({
    id: 'hof', titel: 'Burghof', sym: '🏰', art: 'level',
    kurz: 'Karren durch die Tore ihrer Farbe aus dem Hof schieben',
    bloecke: ['Erster Markttag', 'Drei Farben', 'Der Brunnen', 'Große Karren', 'Vier Farben', 'Voller Hof', 'Angekettet', 'Fünf Farben', 'Lange Karren', 'Die letzte Prüfung',
      'Fallgitter', 'Zweite Runde', 'Sechs Farben', 'Gedränge am Tor', 'Viele Ketten', 'Großer Hof', 'Erntefest', 'Burgfest', 'Königshof', 'Die große Prüfung'],
    dreiSterne: 'mit der kleinstmöglichen Zugzahl.',
    regeln: 'Alle Karren müssen aus dem Burghof.\n' +
      'Zieh einen Karren mit dem Finger über freie Felder, so weit du willst. Steht er mit seiner ganzen Breite an einem Tor seiner Farbe, fährt er hinaus.\n' +
      'Jede Farbe hat ihr Zeichen. Ein Tor muss mindestens so breit sein wie der Karren. Brunnen stehen fest.\n' +
      'Angekettete Karren (Zahl auf der Kette) und Fallgitter (Zahl am Tor) gehen erst auf, wenn so viele Karren hinaus sind.\n' +
      'Ein Zug ist ein Karren einmal geschoben. 3 Sterne: mit der kleinstmöglichen Zugzahl, 2 Sterne: höchstens 2 Züge mehr.',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv, K = window.HofKern, W = L.b, H = L.h;
      let pos = K.start(L), zuege = 0, vorbei = false, hinweis = false;
      const verlauf = [];
      ctx.aufgabe(`Alle Karren durch die Tore ihrer Farbe. Kleinstmögliche Zugzahl: ${L.min}.`);
      const hof = $('div', { class: 'hf-hof', style: `aspect-ratio:${W}/${H};--b:${W};--h:${H}` });
      const rahmen = $('div', { class: 'hf-rahmen', style: `--seite:${W / H}` }, hof);
      feld.append(rahmen);
      const pct = (v, n) => (v / n * 100) + '%';
      // Tore
      const torEls = L.tore.map(t => {
        const quer = t.s === 'n' || t.s === 's';
        const st = quer ? `left:${pct(t.a, W)};width:${pct(t.l, W)};${t.s === 'n' ? 'top' : 'bottom'}:-17px;height:17px`
          : `top:${pct(t.a, H)};height:${pct(t.l, H)};${t.s === 'w' ? 'left' : 'right'}:-17px;width:17px`;
        const e = $('div', { class: 'hf-tor ' + t.s, style: st + `;--f:${FARBEN[t.f][0]}`, 'aria-label': `Tor ${FARBEN[t.f][1]}` });
        e.innerHTML = `<span class="hf-torz">${zeichen(t.f)}</span>`;
        if (t.k) e.append($('span', { class: 'hf-gitter' }));
        rahmen.append(e); return e;
      });
      for (const [x, y] of L.mauern) {
        const m = $('div', { class: 'hf-mauer', style: `left:${pct(x, W)};top:${pct(y, H)};width:${pct(1, W)};height:${pct(1, H)}` });
        m.innerHTML = window.WS_SYMBOL ? WS_SYMBOL.svg('brunnen') : ''; hof.append(m);
      }
      const karrenEls = L.karren.map((k, i) => {
        const e = $('div', { class: 'hf-karren', style: `width:${pct(k.w, W)};height:${pct(k.h, H)};--f:${FARBEN[k.f][0]}`, 'aria-label': `Karren ${FARBEN[k.f][1]}` });
        e.innerHTML = `<span class="hf-z">${zeichen(k.f)}</span>`;
        if (k.k) e.append($('span', { class: 'hf-kette' }));
        ziehbar(e, i); hof.append(e); return e;
      });
      function zeichnen() {
        const raus = K.raus(pos);
        L.karren.forEach((k, i) => {
          const e = karrenEls[i];
          if (pos[i] < 0) { e.hidden = true; return; }
          e.hidden = false;
          e.style.left = pct(pos[i] % W, W); e.style.top = pct((pos[i] / W) | 0, H);
          const rest = (k.k || 0) - raus, kette = e.querySelector('.hf-kette');
          if (kette) { kette.hidden = rest <= 0; kette.textContent = rest > 0 ? '⛓ ' + rest : ''; }
          e.classList.toggle('fest', rest > 0);
        });
        L.tore.forEach((t, j) => { const g = torEls[j].querySelector('.hf-gitter'); if (g) { const rest = (t.k || 0) - raus; g.hidden = rest <= 0; g.textContent = rest > 0 ? rest : ''; torEls[j].classList.toggle('zu', rest > 0); } });
        ctx.anzeige(`Züge ${zuege} / ${L.min}`);
        ctx.rueck(zurueck, verlauf.length > 0 && !vorbei);
      }
      function ziehbar(el, i) {
        el.style.touchAction = 'none';
        el.addEventListener('pointerdown', e => {
          if (vorbei || pos[i] < 0) return;
          if (!K.beweglich(L, pos, i)) {
            WsFx.wackeln(el); WsFx.ton('nein');
            if (!hinweis) { hinweis = true; ctx.meldung('Dieser Karren ist angekettet: Erst müssen so viele andere Karren hinaus, wie die Kette zeigt.', 2600); }
            return;
          }
          const start = pos[i], ziele = new Set(K.erreichbar(L, pos, i));
          const r = hof.getBoundingClientRect(), zw = r.width / W, zh = r.height / H;
          const x0 = start % W, y0 = (start / W) | 0, sx = e.clientX, sy = e.clientY;
          let jetzt = start;
          try { el.setPointerCapture(e.pointerId); } catch (_) {}
          el.classList.add('greifen'); if (window.Klang) Klang.tipp();
          const bewegen = ev => {
            const fx = x0 + (ev.clientX - sx) / zw, fy = y0 + (ev.clientY - sy) / zh;
            let best = jetzt, bd = 1e9;
            for (const p of ziele) { const d = (p % W - fx) ** 2 + (((p / W) | 0) - fy) ** 2; if (d < bd) { bd = d; best = p; } }
            jetzt = best;
            el.style.left = pct(best % W, W); el.style.top = pct((best / W) | 0, H);
          };
          const ende = () => {
            el.removeEventListener('pointermove', bewegen); el.removeEventListener('pointerup', ende); el.removeEventListener('pointercancel', ende);
            el.classList.remove('greifen');
            schieben(i, jetzt);
          };
          el.addEventListener('pointermove', bewegen); el.addEventListener('pointerup', ende); el.addEventListener('pointercancel', ende);
        });
      }
      function schieben(i, p) {
        const t = K.torFuer(L, i, p, K.raus(pos));
        if (p === pos[i] && t < 0) { zeichnen(); return; }
        verlauf.push(pos.slice()); zuege++;
        pos[i] = p; zeichnen();
        if (t >= 0) hinaus(i, t); else WsFx.ton('schieben');
      }
      function hinaus(i, t) {
        const el = karrenEls[i], s = L.tore[t].s;
        pos[i] = -1;
        el.hidden = false; el.classList.add('hinaus', 'r-' + s);
        WsFx.ton('treffer'); WsFx.funkenAn(torEls[t], FARBEN[L.karren[i].f][0], 8, 30);
        setTimeout(() => { el.classList.remove('hinaus', 'r-' + s); zeichnen(); pruefen(); }, 380);
      }
      function pruefen() {
        if (pos.every(p => p < 0)) {
          vorbei = true; WsFx.ton('fertig'); zeichnen();
          const s = zuege <= L.min ? 3 : zuege <= L.min + 2 ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, `${zuege} Züge (kleinstmöglich ${L.min}).`), 450);
          return;
        }
        const geht = pos.some((p, i) => p >= 0 && K.beweglich(L, pos, i) && K.erreichbar(L, pos, i).length > 1);
        if (!geht) ctx.meldung('Kein Karren kann sich mehr bewegen – nimm einen Zug zurück ↶.', 2600);
      }
      function zurueck() {
        if (vorbei || !verlauf.length) return;
        pos = verlauf.pop(); zuege++; WsFx.ton('zurueck'); zeichnen();
      }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { L, K, get pos() { return pos; }, schieben } };
    }
  });
})();
