/* Wunderstube: Zauberwörter (Wortsuche) †. Level aus daten/woerter.js (tools/wunderstube/woerter.mjs):
   Wörter zu einem Thema in einer Buchstabentafel, jedes Wort genau einmal. Themen und Wortlisten eigene Wahl †. */
(function () {
  'use strict';
  const FARBEN = ['#b8443a', '#2f5d8a', '#4f8a3c', '#b58a1e', '#7a3f7d', '#3fa3a0', '#e07a2f', '#8a6a4a', '#d06a8a', '#5a7a2a', '#3a5ab8', '#a0522d', '#2a8a6a', '#8a2a5a'];

  Zeitvertreib.registrieren({
    id: 'woerter', titel: 'Zauberwörter', sym: 'A', art: 'level',
    kurz: 'Versteckte Wörter in der Buchstabentafel finden',
    bloecke: ['Erste Wörter', 'Mehr Wörter', 'Schräg', 'Größere Tafel', 'Rückwärts', 'Große Tafel', 'Alle Richtungen', 'Viele Wörter', 'Riesentafel', 'Die letzte Prüfung',
      'Zweite Runde', 'Volle Tafel', 'Dichte Tafel', 'Wortgewirr', 'Buchstabenmeer', 'Wortmeister', 'Alte Schriften', 'Große Bibliothek', 'Wörterburg', 'Die große Prüfung'],
    dreiSterne: 'ohne die Lupe.',
    regeln: 'In der Tafel sind die Wörter der Liste versteckt – waagerecht, senkrecht, später auch schräg und rückwärts.\n' +
      'Zieh mit dem Finger vom ersten bis zum letzten Buchstaben eines Wortes (oder tippe erst den ersten, dann den letzten Buchstaben).\n' +
      'Die Lupe zeigt den Anfangsbuchstaben eines noch fehlenden Wortes.\n' +
      '3 Sterne: ohne Lupe. 2 Sterne: einmal Lupe.',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv, n = L.n, g = [...L.g];
      const woerter = L.w.map(([wort, x0, y0, dx, dy], i) => ({ wort, zellen: [...wort].map((_, k) => (y0 + dy * k) * n + x0 + dx * k), farbe: FARBEN[i % FARBEN.length], gefunden: false }));
      let lupe = 0, vorbei = false, start = -1, wahl = [], zieht = false, bewegt = false, tippStart = -1, tippZeit = 0;
      ctx.aufgabe(`Thema: ${L.thema}`);
      const liste = $('div', { class: 'wz-liste' });
      const tafel = $('div', { class: 'wz-tafel', style: `grid-template-columns:repeat(${n},1fr);grid-template-rows:repeat(${n},1fr);--n:${n}` });
      const linien = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      linien.setAttribute('class', 'wz-linien'); linien.setAttribute('viewBox', `0 0 ${n} ${n}`);
      const knLupe = $('button', { class: 'wz-lupe', text: '🔍 Lupe', onclick: hinweis });
      feld.append(liste, $('div', { class: 'wz-rahmen' }, tafel, linien), knLupe);
      const zellen = g.map((b, p) => { const z = $('div', { class: 'wz-zelle', text: b }); tafel.append(z); return z; });
      const eintraege = woerter.map(w => { const e = $('span', { class: 'wz-wort', style: `--f:${w.farbe}`, text: w.wort }); liste.append(e); return e; });
      const aktiv = document.createElementNS('http://www.w3.org/2000/svg', 'line'); aktiv.setAttribute('class', 'wz-aktiv'); linien.append(aktiv);

      function strich(el, a, b) {
        el.setAttribute('x1', a % n + 0.5); el.setAttribute('y1', Math.floor(a / n) + 0.5);
        el.setAttribute('x2', b % n + 0.5); el.setAttribute('y2', Math.floor(b / n) + 0.5);
      }
      function anzeigen() {
        const rest = woerter.filter(w => !w.gefunden).length;
        ctx.anzeige(`Noch ${rest}`);
        zellen.forEach((z, p) => z.classList.toggle('wahl', wahl.includes(p)));
        if (wahl.length) { aktiv.style.display = ''; strich(aktiv, wahl[0], wahl[wahl.length - 1]); } else aktiv.style.display = 'none';
      }
      function zelleAus(e) {
        const r = tafel.getBoundingClientRect();
        const x = Math.floor((e.clientX - r.left) / r.width * n), y = Math.floor((e.clientY - r.top) / r.height * n);
        return x < 0 || y < 0 || x >= n || y >= n ? -1 : y * n + x;
      }
      function strecke(a, b) { // gerade Linie von a nach b, auf 8 Richtungen eingerastet
        const ax = a % n, ay = Math.floor(a / n);
        let dx = b % n - ax, dy = Math.floor(b / n) - ay;
        if (!dx && !dy) return [a];
        const adx = Math.abs(dx), ady = Math.abs(dy);
        if (adx > 2 * ady) dy = 0; else if (ady > 2 * adx) dx = 0;
        const len = Math.max(Math.abs(dx), Math.abs(dy)), sx = Math.sign(dx), sy = Math.sign(dy), out = [];
        for (let k = 0; k <= len; k++) { const x = ax + sx * k, y = ay + sy * k; if (x < 0 || y < 0 || x >= n || y >= n) break; out.push(y * n + x); }
        return out;
      }
      function pruefen(sel) {
        if (sel.length < 2) return false;
        const key = sel.join(','), rueck = [...sel].reverse().join(',');
        const w = woerter.find(w => !w.gefunden && (w.zellen.join(',') === key || w.zellen.join(',') === rueck));
        if (!w) return false;
        w.gefunden = true;
        const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        l.setAttribute('class', 'wz-fund'); l.style.stroke = w.farbe; strich(l, w.zellen[0], w.zellen[w.zellen.length - 1]);
        linien.insertBefore(l, aktiv);
        const els = w.zellen.map(p => zellen[p]);
        els.forEach(z => z.classList.add('gefunden'));
        WsFx.ton('kette', w.zellen.length);
        WsFx.leuchten(els, 420);
        WsFx.funkenAn(eintraege[woerter.indexOf(w)], w.farbe, 8, 26);
        eintraege[woerter.indexOf(w)].classList.add('fertig');
        if (woerter.every(w => w.gefunden)) {
          vorbei = true; WsFx.ton('fertig');
          const s = lupe === 0 ? 3 : lupe === 1 ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, lupe ? `${lupe}× Lupe.` : 'Ohne Lupe!'), 800);
        }
        return true;
      }
      function hinweis() {
        if (vorbei) return;
        const w = woerter.find(w => !w.gefunden && !w.gezeigt) || woerter.find(w => !w.gefunden);
        if (!w) return;
        if (!w.gezeigt) { lupe++; w.gezeigt = true; }
        WsFx.ton('licht');
        const z = zellen[w.zellen[0]]; z.classList.add('tipp');
        WsFx.funkenAn(z, w.farbe, 8, 22);
        ctx.meldung(`„${w.wort}“ beginnt hier`, 1200);
      }
      function fertigWahl() {
        const sel = wahl; wahl = [];
        if (sel.length >= 2) { if (!pruefen(sel)) { WsFx.ton('nein'); sel.forEach(p => WsFx.wackeln(zellen[p])); } }
        anzeigen();
      }
      tafel.addEventListener('pointerdown', e => {
        if (vorbei) return; const p = zelleAus(e); if (p < 0) return;
        try { tafel.setPointerCapture(e.pointerId); } catch (_) {}
        zieht = true; bewegt = false; start = p; wahl = [p]; WsFx.ton('plopp'); anzeigen();
      });
      tafel.addEventListener('pointermove', e => {
        if (!zieht) return; const p = zelleAus(e); if (p < 0) return;
        const neu = strecke(start, p);
        if (neu.length !== wahl.length || neu[neu.length - 1] !== wahl[wahl.length - 1]) { wahl = neu; bewegt = bewegt || neu.length > 1; if (neu.length > 1) WsFx.ton('schieben'); anzeigen(); }
      });
      tafel.addEventListener('pointerup', () => {
        if (!zieht) return; zieht = false;
        if (bewegt) { tippStart = -1; fertigWahl(); return; }
        // Tippen: erster Buchstabe merken, zweiter Tipp schließt die Linie
        if (tippStart >= 0 && tippStart !== start && Date.now() - tippZeit < 15000) { wahl = strecke(tippStart, start); tippStart = -1; fertigWahl(); }
        else { tippStart = start; tippZeit = Date.now(); wahl = [start]; anzeigen(); }
      });
      tafel.addEventListener('pointercancel', () => { zieht = false; wahl = []; anzeigen(); });
      anzeigen();
      return {
        stopp() { vorbei = true; },
        _test: { loesen() { woerter.filter(w => !w.gefunden).forEach(w => pruefen(w.zellen)); }, hinweis, woerter }
      };
    }
  });
})();
