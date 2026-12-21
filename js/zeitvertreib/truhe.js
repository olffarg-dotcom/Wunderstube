/* Wunderstube: Reisetruhe (Packen) †. Level aus daten/truhe.js (tools/wunderstube/truhe.mjs: Truhe in Teile zerlegt, also lösbar).
   Teile in die Truhe ziehen; ab Block 3 durch Antippen drehen; Antippen eines gepackten Teils legt es zurück. */
(function () {
  'use strict';
  const FARBEN = ['#8a5a32', '#6f7d4a', '#7a3f3a', '#4d6a80', '#a07b3a', '#5b4a6e', '#3f7a6e', '#9a5a6a', '#6a6a3a', '#4a5a8a'];
  const norm = c => { const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - mx, y - my]); };
  const rot = c => norm(c.map(([x, y]) => [-y, x]));

  Zeitvertreib.registrieren({
    id: 'truhe', titel: 'Reisetruhe', sym: '🧳', art: 'level',
    kurz: 'Alles muss hinein – jedes Teil hat genau einen Platz',
    bloecke: ['Kleine Truhe', 'Größere Truhe', 'Drehen', 'Sperrfelder', 'Volle Truhe', 'Gewölbte Truhe', 'Lange Reise', 'Große Gewölbetruhe', 'Expeditionskiste', 'Die letzte Prüfung',
      'Zweite Runde', 'Breite Truhe', 'Gewölbe, große Teile', 'Große Truhe', 'Sehr große Teile', 'Viele Sperrfelder', 'Gewölbte Reisetruhe', 'Volle Ladung', 'Schatztruhe', 'Die große Prüfung'],
    dreiSterne: 'ohne ein Teil wieder herauszunehmen.',
    regeln: 'Zieh alle Teile in die Truhe, bis jedes Feld gefüllt ist. Teile dürfen sich nicht überlappen.\n' +
      'Ab Block 3: Tippe ein Teil unten an, um es zu drehen.\n' +
      'Tippe ein gepacktes Teil an, um es wieder herauszunehmen.\n' +
      'Dunkle Felder sind schon belegt.\n' +
      '3 Sterne: ohne ein Teil wieder herauszunehmen. 2 Sterne: höchstens 3-mal herausnehmen.',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv, B = L.b, H = L.h;
      const sperr = new Set(L.sperr), teile = L.teile.map((c, i) => ({ i, c: c.map(p => p.slice()), ort: null }));
      let raus = 0, vorbei = false;
      ctx.aufgabe('Alle Teile in die Truhe packen.');
      const truhe = $('div', { class: 'tt-truhe', style: `grid-template-columns:repeat(${B},1fr);--q:${B / H}` });
      const ablage = $('div', { class: 'tt-ablage' });
      feld.append(truhe, ablage);
      const belegt = () => { const g = Array(B * H).fill(-1); for (const t of teile) if (t.ort) for (const [x, y] of t.c) g[(t.ort[1] + y) * B + t.ort[0] + x] = t.i; return g; };
      const passt = (t, ox, oy, g = belegt()) => t.c.every(([x, y]) => { const a = ox + x, b = oy + y; return a >= 0 && b >= 0 && a < B && b < H && !sperr.has(b * B + a) && g[b * B + a] === -1; });
      function teilEl(t, gr) {
        const w = Math.max(...t.c.map(p => p[0])) + 1, h = Math.max(...t.c.map(p => p[1])) + 1;
        const el = $('div', { class: 'tt-teil', style: `grid-template-columns:repeat(${w},${gr}px);grid-template-rows:repeat(${h},${gr}px)` });
        for (const [x, y] of t.c) el.append($('span', { style: `grid-column:${x + 1};grid-row:${y + 1};background:${FARBEN[t.i % FARBEN.length]}` }));
        return el;
      }
      function zeichnen() {
        ctx.anzeige(raus ? `Herausgenommen ${raus}` : 'Packen');
        const g = belegt();
        truhe.replaceChildren(...g.map((v, p) => $('div', {
          class: 'tt-zelle' + (sperr.has(p) ? ' sperr' : '') + (v >= 0 ? ' voll' : ''),
          style: v >= 0 ? `background:${FARBEN[v % FARBEN.length]}` : '',
          onclick: () => { if (v >= 0 && !vorbei) { teile[v].ort = null; raus++; WsFx.ton('plopp'); zeichnen(); const f = ablage.lastChild; if (f) WsFx.auftauchen(f.firstChild, 260); } } })));
        const gr = Math.min(22, Math.floor(truhe.getBoundingClientRect().width / Math.max(B, 6) * 0.55)) || 18;
        ablage.replaceChildren(...teile.filter(t => !t.ort).map(t => { const el = teilEl(t, gr); ziehbar(el, t); return $('div', { class: 'tt-fach' }, el); }));
      }
      function ziehbar(el, t) {
        el.style.touchAction = 'none';
        el.addEventListener('pointerdown', e => {
          if (vorbei) return;
          const zelle = truhe.getBoundingClientRect().width / B, sx = e.clientX, sy = e.clientY;
          let geist = null, ziel = null;
          const w = Math.max(...t.c.map(p => p[0])) + 1, h = Math.max(...t.c.map(p => p[1])) + 1;
          const bewegen = ev => {
            if (!geist && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
            if (!geist) { if (window.Klang) Klang.tipp(); geist = teilEl(t, zelle - 2); geist.classList.add('tt-geist'); document.body.append(geist); el.style.opacity = '.3'; }
            const gx = ev.clientX - w * zelle / 2, gy = ev.clientY - h * zelle - 30;
            const r = truhe.getBoundingClientRect(), ox = Math.round((gx - r.left) / zelle), oy = Math.round((gy - r.top) / zelle);
            ziel = passt(t, ox, oy) ? [ox, oy] : null;
            if (ziel) { geist.style.left = (r.left + ox * zelle) + 'px'; geist.style.top = (r.top + oy * zelle) + 'px'; geist.classList.add('passt'); }
            else { geist.style.left = gx + 'px'; geist.style.top = gy + 'px'; geist.classList.remove('passt'); }
          };
          const ende = () => {
            document.removeEventListener('pointermove', bewegen); document.removeEventListener('pointerup', ende); document.removeEventListener('pointercancel', ende);
            if (!geist) { if (L.drehen) { t.c = rot(t.c); WsFx.ton('drehen'); zeichnen(); } return; } // Antippen = drehen
            geist.remove();
            if (ziel) {
              t.ort = ziel; WsFx.ton('einrasten'); zeichnen();
              t.c.forEach(([x, y], j) => { const c = truhe.children[(ziel[1] + y) * B + ziel[0] + x]; if (c && c.animate) c.animate([{ filter: 'brightness(1.5)', transform: 'scale(.85)' }, { filter: 'none', transform: 'scale(1)' }], { duration: WsFx.ruhig ? 80 : 260, delay: WsFx.ruhig ? 0 : j * 25, easing: 'cubic-bezier(.3,1.6,.5,1)', fill: 'backwards' }); });
              pruefen();
            } else { WsFx.ton('nein'); zeichnen(); }
          };
          document.addEventListener('pointermove', bewegen); document.addEventListener('pointerup', ende); document.addEventListener('pointercancel', ende);
        });
      }
      function pruefen() {
        if (teile.every(t => t.ort)) {
          vorbei = true; const s = raus === 0 ? 3 : raus <= 3 ? 2 : 1;
          WsFx.ton('fertig'); [...truhe.children].forEach((c, i) => setTimeout(() => WsFx.funkenAn(c, '#e3b740', 2, 18), WsFx.ruhig ? 0 : 200 + i * 10));
          setTimeout(() => ctx.gewonnen(s, raus ? `${raus}-mal herausgenommen.` : 'Ohne ein Teil herauszunehmen!'), 400);
        }
      }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { teile, passt, setze(i, ox, oy) { teile[i].ort = [ox, oy]; zeichnen(); pruefen(); }, dreh(i) { teile[i].c = rot(teile[i].c); } } };
    }
  });
})();
