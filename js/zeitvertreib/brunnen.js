/* Wunderstube: Brunnenleitung (Rohre drehen) †. Level aus daten/brunnen.js (tools/wunderstube/brunnen.mjs).
   Antippen dreht ein Teil im Uhrzeigersinn. Geschafft, wenn Wasser jedes Feld erreicht und kein Rohr offen endet. */
(function () {
  'use strict';
  const DIR = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]];
  const dreh = m => ((m << 1) | (m >> 3)) & 15;
  const ROHR = { 1: 'M24 24V0', 2: 'M24 24H48', 4: 'M24 24V48', 8: 'M24 24H0' };

  Zeitvertreib.registrieren({
    id: 'brunnen', titel: 'Brunnenleitung', sym: '⛲', art: 'level',
    kurz: 'Rinnen drehen, bis das Quellwasser überall ankommt',
    bloecke: ['Erste Rinnen', 'Größere Leitungen', 'Viele Abzweige', 'Felsen', 'Weite Wiesen', 'Zwei Quellen', 'Felsige Hänge', 'Zwei Quellen, groß', 'Das Tal', 'Die letzte Prüfung',
      'Zweite Runde', 'Zwei Quellen, mehr Felsen', 'Drei Quellen', 'Felsige Wiesen', 'Drei Netze', 'Viele Felsen', 'Quellgebirge', 'Verzweigte Täler', 'Brunnenmeister', 'Die große Prüfung'],
    dreiSterne: 'mit wenigen Drehungen (Richtwert oben).',
    regeln: 'Tippe eine Rinne an, um sie im Uhrzeigersinn zu drehen.\n' +
      'Das Wasser fließt von der Quelle (◉) durch alle verbundenen Rinnen. Geschafft, wenn jedes Feld Wasser hat und keine Rinne ins Leere führt.\n' +
      'Später gibt es Felsen und zwei Quellen mit getrennten Netzen.\n' +
      '3 Sterne: mit wenigen Drehungen (Richtwert oben).',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv, B = L.b, H = L.h;
      const m = L.start.slice(), fels = new Set(L.felsen), quellen = new Set(L.quellen), winkel = m.map(() => 0);
      const grenze3 = Math.ceil(L.min * 1.15) + 2, grenze2 = Math.ceil(L.min * 1.5) + 4;
      let drehungen = 0, vorbei = false;
      ctx.aufgabe(`Wasser auf jedes Feld. Richtwert: ${grenze3} Drehungen.`);
      const netz = $('div', { class: 'br-netz', style: `grid-template-columns:repeat(${B},1fr);aspect-ratio:${B}/${H}` });
      feld.append(netz);
      const zellen = m.map((_, p) => {
        const z = $('button', { class: 'br-feld' + (fels.has(p) ? ' fels' : '') + (quellen.has(p) ? ' quelle' : ''), disabled: fels.has(p), 'aria-label': fels.has(p) ? 'Felsen' : 'Rinne', onclick: () => drehen(p) });
        netz.append(z); return z;
      });
      let warNass = null;
      function nass() { // Breitensuche: Reihenfolge = Fließweg des Wassers
        const w = new Set(), q = [...quellen]; q.forEach(p => w.add(p));
        while (q.length) {
          const p = q.shift(), x = p % B, y = Math.floor(p / B);
          DIR.forEach(([dx, dy, bit, gegen]) => {
            if (!(m[p] & bit)) return; const a = x + dx, b = y + dy; if (a < 0 || b < 0 || a >= B || b >= H) return;
            const n = b * B + a; if (fels.has(n) || w.has(n) || !(m[n] & gegen)) return; w.add(n); q.push(n);
          });
        }
        return w;
      }
      function offen() { // offene Enden irgendwo?
        for (let p = 0; p < m.length; p++) { if (fels.has(p)) continue; const x = p % B, y = Math.floor(p / B);
          for (const [dx, dy, bit, gegen] of DIR) { if (!(m[p] & bit)) continue; const a = x + dx, b = y + dy;
            if (a < 0 || b < 0 || a >= B || b >= H) return true; const n = b * B + a; if (fels.has(n) || !(m[n] & gegen)) return true; } }
        return false;
      }
      function zeichnen() {
        ctx.anzeige(`Drehungen ${drehungen} / ${grenze3}`);
        const w = nass(), neu = warNass ? [...w].filter(p => !warNass.has(p)) : [];
        warNass = w;
        zellen.forEach((z, p) => {
          if (fels.has(p)) { z.innerHTML = '<svg viewBox="0 0 48 48"><path d="M8 38 12 16 24 9 37 14 42 32 34 40Z" fill="#6f665a" stroke="#2a2118" stroke-width="2"/></svg>'; return; }
          // Grundform in Ausgangslage zeichnen, Drehung per CSS (animiert)
          const basis = L.start[p], pfade = [1, 2, 4, 8].filter(b => basis & b).map(b => ROHR[b]).join(' ');
          const nassJa = w.has(p);
          z.classList.toggle('nass', nassJa);
          z.innerHTML = `<svg viewBox="0 0 48 48" style="transform:rotate(${winkel[p] * 90}deg)"><path d="${pfade}" stroke="#2a2118" stroke-width="15" stroke-linecap="round"/>` +
            `<path d="${pfade}" stroke="${nassJa ? '#4a8fc0' : '#c9b48a'}" stroke-width="9" stroke-linecap="round"/>` +
            (quellen.has(p) ? '<circle cx="24" cy="24" r="10" fill="#2f5d8a" stroke="#2a2118" stroke-width="2.5"/><circle cx="24" cy="24" r="4" fill="#e8f2f8"/>' :
              [1, 2, 4, 8].filter(b => basis & b).length === 1 ? `<circle cx="24" cy="24" r="8" fill="${nassJa ? '#4a8fc0' : '#a39a8a'}" stroke="#2a2118" stroke-width="2.5"/>` : '') + '</svg>';
        });
        // neu benetzte Rinnen leuchten nacheinander auf – das Wasser fließt sichtbar weiter
        if (neu.length) {
          WsFx.ton('wasser');
          neu.forEach((p, i) => { const el = zellen[p]; if (el.animate) el.animate([{ filter: 'brightness(1.7) drop-shadow(0 0 6px #9fd0f0)' }, { filter: 'none' }], { duration: WsFx.ruhig ? 120 : 420, delay: WsFx.ruhig ? 0 : i * 55, easing: 'ease-out', fill: 'backwards' }); });
        }
      }
      function drehen(p) {
        if (vorbei || fels.has(p)) return;
        m[p] = dreh(m[p]); winkel[p]++; drehungen++; WsFx.ton('drehen');
        const svg = zellen[p].querySelector('svg'); if (svg) svg.style.transform = `rotate(${winkel[p] * 90}deg)`;
        setTimeout(() => { if (!vorbei) { zeichnen(); pruefen(); } }, WsFx.ruhig ? 60 : 190);
      }
      function pruefen() {
        if (nass().size + fels.size === B * H && !offen()) {
          vorbei = true; WsFx.ton('fertig');
          zellen.forEach((z, i) => setTimeout(() => WsFx.funkenAn(z, '#9fd0f0', 3, 20), WsFx.ruhig ? 0 : i * 12));
          const s = drehungen <= grenze3 ? 3 : drehungen <= grenze2 ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, `${drehungen} Drehungen (Richtwert ${grenze3}).`), 450);
        }
      }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { loesen() { L.loesung.forEach((z, p) => { let k = 0; while (m[p] !== z && k < 4) { m[p] = dreh(m[p]); winkel[p]++; k++; drehungen++; } }); zeichnen(); pruefen(); } } };
    }
  });
})();
