/* Wunderstube: Runenrätsel (Sudoku mit Runen) †. Level aus daten/runen.js (tools/wunderstube/runen.mjs:
   jedes Rätsel ist ohne Raten lösbar). Runenformen angelehnt an das ältere Futhark, Farben eigene Wahl †. */
(function () {
  'use strict';
  const RUNEN = [ // [Pfad im 10er-Raster, Farbe, Name]
    ['M3.5 1v8M3.5 4l4-2.2M3.5 6.5l4-2.2', '#b8443a', 'Fehu'],
    ['M3 9V1l4.5 3V9', '#2f5d8a', 'Uruz'],
    ['M3.5 1v8M3.5 3l3.5 2-3.5 2', '#4f8a3c', 'Thurisaz'],
    ['M3.5 1v8M3.5 1.5l4 2.3M3.5 4.5l4 2.3', '#b58a1e', 'Ansuz'],
    ['M3 9V1l4 2.2-4 2.2 4 4.6', '#7a3f7d', 'Raido'],
    ['M7 1.5 3 5l4 3.5', '#3fa3a0', 'Kaunan'],
    ['M2.2 1.5l5.6 7M7.8 1.5l-5.6 7', '#e07a2f', 'Gebo'],
    ['M5 1 8 4 5 7 2 4ZM2.5 9 4.2 6.2M7.5 9 5.8 6.2', '#8a6a4a', 'Othala'],
    ['M5 9V1M5 5 2.2 1.8M5 5l2.8-3.2', '#d06a8a', 'Algiz']
  ];
  const rune = (v, klein) => `<svg viewBox="0 0 10 10" aria-hidden="true"><path d="${RUNEN[v][0]}" fill="none" stroke="${RUNEN[v][1]}" stroke-width="${klein ? 1.6 : 1.25}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const FORM = { 4: [2, 2], 6: [2, 3], 9: [3, 3] };

  Zeitvertreib.registrieren({
    id: 'runen', titel: 'Runenrätsel', sym: 'ᚱ', art: 'level',
    kurz: 'Jede Rune genau einmal in Reihe, Spalte und Kasten',
    bloecke: ['Vier Runen', 'Sechs Runen', 'Sechs Runen, weniger Hilfen', 'Neun Runen', 'Neun Runen, weniger Hilfen', 'Kästen und Linien',
      'Dünne Spuren', 'Zwillinge', 'Alte Runen', 'Die letzte Prüfung',
      'Zweite Runde', 'Verwitterte Runen', 'Stille Kammern', 'Tiefe Gänge', 'Verborgene Zwillinge', 'Uralte Tafeln', 'Letzte Zeichen', 'Runenmeister', 'Das Runentor', 'Die große Prüfung'],
    dreiSterne: 'ohne einen Fehler.',
    regeln: 'Fülle die Tafel: In jeder Reihe, jeder Spalte und jedem umrandeten Kasten steht jede Rune genau einmal.\n' +
      'Wähle unten eine Rune und tippe dann auf freie Felder (oder erst das Feld, dann die Rune).\n' +
      'Eine falsche Rune wird nicht gesetzt und zählt als Fehler. Mit „Notiz“ schreibst du kleine Merkzeichen.\n' +
      'Jedes Rätsel lässt sich ohne Raten lösen.\n' +
      '3 Sterne: ohne Fehler. 2 Sterne: höchstens 2 Fehler.',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv, n = L.n, [kh, kb] = FORM[n];
      const g = [...L.g].map(c => (c === '.' ? -1 : +c)), loes = [...L.l].map(Number), fest = g.map(v => v >= 0);
      const notizen = g.map(() => new Set());
      let aktiv = -1, gewaehlt = -1, notiz = false, fehler = 0, vorbei = false;
      ctx.aufgabe('Jede Rune einmal in Reihe, Spalte und Kasten.');
      const tafel = $('div', { class: 'rn-tafel', style: `grid-template-columns:repeat(${n},1fr);grid-template-rows:repeat(${n},1fr);--n:${n}` });
      const palette = $('div', { class: 'rn-palette' });
      const knNotiz = $('button', { class: 'rn-notiz', 'aria-pressed': 'false', text: '✎ Notiz', onclick: () => { notiz = !notiz; knNotiz.setAttribute('aria-pressed', String(notiz)); if (window.Klang) Klang.tipp(); } });
      feld.append(tafel, palette, knNotiz);
      const zellen = g.map((_, p) => {
        const r = Math.floor(p / n), c = p % n;
        const z = $('button', { class: 'rn-zelle' + (fest[p] ? ' fest' : '') + (c % kb === kb - 1 && c < n - 1 ? ' rechts' : '') + (r % kh === kh - 1 && r < n - 1 ? ' unten' : ''), onclick: () => tippen(p) });
        tafel.append(z); return z;
      });
      const knoepfe = RUNEN.slice(0, n).map((_, v) => { const b = $('button', { class: 'rn-rune', 'aria-label': 'Rune ' + RUNEN[v][2], onclick: () => waehlen(v) }); b.innerHTML = rune(v, true) + '<small></small>'; palette.append(b); return b; });
      const einheitenVon = p => { const r = Math.floor(p / n), c = p % n, br = r - r % kh, bc = c - c % kb, k = [];
        for (let i = 0; i < kh; i++) for (let j = 0; j < kb; j++) k.push((br + i) * n + bc + j);
        return [[...Array(n).keys()].map(j => r * n + j), [...Array(n).keys()].map(i => i * n + c), k]; };
      function zeichnen() {
        ctx.anzeige(`Fehler ${fehler}`);
        zellen.forEach((z, p) => {
          z.classList.toggle('gleich', aktiv >= 0 && g[p] === aktiv);
          z.classList.toggle('gewaehlt', p === gewaehlt);
          if (g[p] >= 0) { z.innerHTML = rune(g[p]); z.setAttribute('aria-label', RUNEN[g[p]][2]); }
          else if (notizen[p].size) { z.innerHTML = `<span class="rn-notizen" style="--n:${n}">` + [...Array(n).keys()].map(v => `<i>${notizen[p].has(v) ? rune(v, true) : ''}</i>`).join('') + '</span>'; z.setAttribute('aria-label', 'Notizen'); }
          else { z.innerHTML = ''; z.setAttribute('aria-label', 'frei'); }
        });
        knoepfe.forEach((b, v) => { const rest = n - g.filter(x => x === v).length; b.classList.toggle('aktiv', v === aktiv); b.classList.toggle('fertig', rest === 0); b.lastChild.textContent = rest || ''; });
      }
      function waehlen(v) {
        if (vorbei) return;
        if (window.Klang) Klang.tipp();
        if (gewaehlt >= 0 && g[gewaehlt] < 0) { aktiv = v; setzen(gewaehlt, v); return; }
        aktiv = aktiv === v ? -1 : v; zeichnen();
      }
      function tippen(p) {
        if (vorbei) return;
        if (g[p] >= 0) { aktiv = g[p]; gewaehlt = -1; if (window.Klang) Klang.tipp(); zeichnen(); return; }
        if (aktiv >= 0) setzen(p, aktiv); else { gewaehlt = gewaehlt === p ? -1 : p; if (window.Klang) Klang.tipp(); zeichnen(); }
      }
      function setzen(p, v) {
        if (notiz) { if (notizen[p].has(v)) notizen[p].delete(v); else notizen[p].add(v); WsFx.ton('drehen'); gewaehlt = -1; zeichnen(); return; }
        if (loes[p] !== v) {
          fehler++; WsFx.ton('nein'); zeichnen(); WsFx.wackeln(zellen[p]);
          ctx.meldung(`Hier passt ${RUNEN[v][2]} nicht`, 900); return;
        }
        g[p] = v; gewaehlt = -1; notizen[p].clear();
        for (const e of einheitenVon(p)) for (const q of e) notizen[q].delete(v); // passende Notizen verschwinden
        zeichnen(); WsFx.ton('plopp'); WsFx.auftauchen(zellen[p].firstChild, 280);
        const voll = einheitenVon(p).filter(e => e.every(q => g[q] >= 0));
        if (voll.length) { WsFx.ton('reihe', voll.length); voll.forEach(e => e.forEach((q, i) => { const z = zellen[q]; if (z.animate) z.animate([{ filter: 'brightness(1.5)' }, { filter: 'none' }], { duration: WsFx.ruhig ? 100 : 420, delay: WsFx.ruhig ? 0 : i * 35, fill: 'backwards' }); })); }
        if (g.filter(x => x === v).length === n) { WsFx.funkenAn(knoepfe[v], RUNEN[v][1], 10, 34); if (!voll.length) WsFx.ton('funkeln'); }
        if (g.every(x => x >= 0)) {
          vorbei = true; WsFx.ton('fertig');
          zellen.forEach((z, i) => setTimeout(() => WsFx.funkenAn(z, RUNEN[g[i]][1], 2, 18), WsFx.ruhig ? 0 : i * 8));
          const s = fehler === 0 ? 3 : fehler <= 2 ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, fehler ? `${fehler} Fehler.` : 'Ohne einen Fehler!'), 700);
        }
      }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { loesen() { for (let p = 0; p < g.length; p++) if (g[p] < 0) setzen(p, loes[p]); }, setzen, loes } };
    }
  });
})();
