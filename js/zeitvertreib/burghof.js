/* Wunderstube: Schlossknacken (bis Dez. 2026 „Burghof“; id bleibt 'burghof' wegen der Spielstände).
   Level aus daten/burghof.js (tools/wunderstube/burghof.mjs, Mindestzüge per Breitensuche).
   Riegel nur in Längsrichtung schieben; der goldene Bolzen muss rechts aus dem Schloss. Ein Zug = ein Riegel beliebig weit. */
(function () {
  'use strict';
  const N = 6, TOR = 2;
  const FARBEN = ['#8d8f8a', '#7c7468', '#9a8f7c', '#6f7377', '#a08c6c', '#857a6e', '#93877a'];

  Zeitvertreib.registrieren({
    id: 'burghof', titel: 'Schlossknacken', sym: '🔐', art: 'level',
    kurz: 'Riegel schieben, bis der goldene Bolzen das Schloss öffnet',
    bloecke: ['Das erste Schloss', 'Viele Riegel', 'Knifflige Wege', 'Der Stift', 'Enge Bahnen', 'Zwei Stifte', 'Das Truhenschloss', 'Gedränge', 'Das Kirchentor', 'Die letzte Prüfung',
      'Zweite Runde', 'Lange Wege', 'Das Tresorschloss', 'Stifte im Gedränge', 'Das Stadttor', 'Verklemmte Riegel', 'Das Zauberschloss', 'Die Schatzkammertür', 'Das Königsschloss', 'Die große Prüfung'],
    dreiSterne: 'mit der kleinstmöglichen Zugzahl.',
    regeln: 'Der goldene Bolzen muss rechts aus dem Schloss gleiten, dann springt es auf.\n' +
      'Zieh die Riegel mit dem Finger – sie gleiten nur vor und zurück, nie seitwärts. Ein Zug ist eine Bewegung eines Riegels, egal wie weit.\n' +
      'Runde Stifte stecken fest.\n' +
      '3 Sterne: mit der kleinstmöglichen Zugzahl (sie steht oben).',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv;
      const wagen = L.wagen.map(w => ({ ...w }));
      let zuege = 0, vorbei = false; const verlauf = [];
      ctx.aufgabe(`Der goldene Bolzen muss hinaus. Kleinstmögliche Zugzahl: ${L.min}.`);
      const hof = $('div', { class: 'bh-hof bh-schloss' });
      const tor = $('div', { class: 'bh-tor', style: `top:${(TOR / N) * 100}%;height:${100 / N}%` });
      feld.append($('div', { class: 'bh-rahmen' }, hof, tor));
      const belegt = (ohne) => { const g = Array(N * N).fill(-1); for (const [x, y] of L.mauern) g[y * N + x] = 99; wagen.forEach((w, i) => { if (i === ohne) return; for (let k = 0; k < w.l; k++) { const x = w.h ? w.x + k : w.x, y = w.h ? w.y : w.y + k; g[y * N + x] = i; } }); return g; };
      function grenzen(i) { // erlaubter Bereich der Position
        const w = wagen[i], g = belegt(i); let lo = w.h ? w.x : w.y, hi = lo;
        const frei = p => { for (let k = 0; k < w.l; k++) { const x = w.h ? p + k : w.x, y = w.h ? w.y : p + k; if (x < 0 || y < 0 || x >= N || y >= N || g[y * N + x] !== -1) return false; } return true; };
        while (frei(lo - 1)) lo--; while (frei(hi + 1)) hi++;
        return [lo, hi];
      }
      function zeichnen() {
        ctx.anzeige(`Züge ${zuege} / ${L.min}`);
        ctx.rueck(zurueck, verlauf.length > 0);
        hof.replaceChildren(
          ...L.mauern.map(([x, y]) => $('div', { class: 'bh-mauer', style: `left:${x / N * 100}%;top:${y / N * 100}%;width:${100 / N}%;height:${100 / N}%`, }, $('span'))),
          ...wagen.map((w, i) => {
            const el = $('div', { class: 'bh-wagen' + (i === 0 ? ' kutsche' : '') + (w.h ? ' quer' : ' laengs'),
              'aria-label': i === 0 ? 'Goldener Bolzen' : `Riegel ${i}`,
              style: `left:${w.x / N * 100}%;top:${w.y / N * 100}%;width:${(w.h ? w.l : 1) / N * 100}%;height:${(w.h ? 1 : w.l) / N * 100}%;${i ? `--f:${FARBEN[i % FARBEN.length]}` : ''}` },
              (() => { const e = $('span'); if (i === 0) e.innerHTML = WS_SYMBOL.svg('schluessel'); return e; })());
            el._obj = w; ziehbar(el, i); return el;
          }));
      }
      function ziehbar(el, i) {
        el.style.touchAction = 'none';
        el.addEventListener('pointerdown', e => {
          if (vorbei) return;
          const w = wagen[i], start = w.h ? w.x : w.y, [lo, hi] = grenzen(i);
          const zelle = hof.getBoundingClientRect().width / N, s0 = w.h ? e.clientX : e.clientY;
          try { el.setPointerCapture(e.pointerId); } catch (_) {}
          el.classList.add('greifen'); if (window.Klang) Klang.tipp();
          const bewegen = ev => {
            const d = ((w.h ? ev.clientX : ev.clientY) - s0) / zelle;
            const p = Math.max(lo, Math.min(hi, start + d));
            el.style[w.h ? 'left' : 'top'] = (p / N * 100) + '%';
            el._p = Math.round(p);
          };
          const ende = () => {
            el.removeEventListener('pointermove', bewegen); el.removeEventListener('pointerup', ende); el.removeEventListener('pointercancel', ende);
            el.classList.remove('greifen');
            const p = el._p != null ? el._p : start; el._p = null;
            if (p !== start) { verlauf.push(wagen.map(v => ({ ...v }))); if (w.h) w.x = p; else w.y = p; zuege++; WsFx.ton('schieben'); }
            const alt = WsFx.merken([...hof.querySelectorAll('.bh-wagen')]);
            zeichnen(); WsFx.gleiten([...hof.querySelectorAll('.bh-wagen')], alt, { ms: 140, feder: false, neu: 'keins' }); pruefen();
          };
          el.addEventListener('pointermove', bewegen); el.addEventListener('pointerup', ende); el.addEventListener('pointercancel', ende);
        });
      }
      function pruefen() {
        if (wagen[0].x === N - 2 && !vorbei) {
          vorbei = true;
          const s = zuege <= L.min ? 3 : zuege <= Math.ceil(L.min * 1.5) + 2 ? 2 : 1;
          const k = hof.querySelector('.kutsche'); k.classList.add('hinaus');
          WsFx.ton('fertig'); WsFx.funkenAn(k, '#e3b740', 14, 50);
          setTimeout(() => ctx.gewonnen(s, `${zuege} Züge (kleinstmöglich ${L.min}).`), 700);
        }
      }
      function zurueck() { const v = verlauf.pop(); if (!v) return; const alt = WsFx.merken([...hof.querySelectorAll('.bh-wagen')]); v.forEach((w, i) => Object.assign(wagen[i], w)); zuege++; WsFx.ton('zurueck'); zeichnen(); WsFx.gleiten([...hof.querySelectorAll('.bh-wagen')], alt, { ms: 220, feder: false, neu: 'keins' }); }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { wagen, schiebe(i, p) { verlauf.push(wagen.map(v => ({ ...v }))); if (wagen[i].h) wagen[i].x = p; else wagen[i].y = p; zuege++; zeichnen(); pruefen(); }, grenzen } };
    }
  });
})();
