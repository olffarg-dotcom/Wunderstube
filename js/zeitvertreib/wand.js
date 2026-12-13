/* Zeitvertreib: Korallenwand (Verbinden) †. Linie über 3+ gleiche, benachbarte Steine ziehen (auch schräg) – sie verschwinden,
   der Rest rutscht nach. Level-Ziele mit Zuglimit. Kette ab 6 → Strömungsstein (passt zu jeder Farbe, räumt beim Lösen seine Reihe).
   Muscheln 🐚 nach unten bringen (am Boden eingesammelt). Kalk: verkrustete Steine lassen sich erst nach einer Kette daneben verbinden. */
(function () {
  'use strict';
  const SP = 7, ZE = 8;
  const STEINE = [ // † Farbe + Form (auch ohne Farbsehen unterscheidbar)
    ['#b8443a', '●', 'rote Koralle'], ['#2f5d8a', '◆', 'Blaustein'], ['#4f8a3c', '▲', 'Seegras'],
    ['#d9b44a', '■', 'Bernstein'], ['#7a3f7d', '✦', 'Purpur'], ['#ece6d6', '✚', 'Perlmutt']
  ];
  const JOKER = -1, MUSCHEL = -2;

  function stufe(n) {
    const farben = n <= 6 ? 4 : n <= 20 ? 5 : 6;
    const ziele = [];
    const a = Math.floor((n - 1) % farben), b = (a + 2) % farben;
    ziele.push({ farbe: a, n: Math.min(10 + n * 2, 30) });
    if (n >= 3) ziele.push({ farbe: b, n: Math.min(8 + n, 22) });
    const muscheln = n >= 4 ? Math.min(2 + Math.floor(n / 8), 4) : 0;
    const kalk = n >= 10 ? Math.min(3 + Math.floor((n - 10) / 2), 12) : 0;
    const zuege = 16 + Math.min(Math.floor(n / 3), 10) + (muscheln ? 5 : 0) + (kalk ? 3 : 0);
    return { farben, ziele, muscheln, kalk, zuege };
  }

  Zeitvertreib.registrieren({
    id: 'wand', titel: 'Korallenwand', sym: '🪸', art: 'level',
    kurz: 'Gleiche Steine verbinden – ab drei verschwinden sie',
    regeln: 'Zieh mit dem Finger eine Linie über mindestens 3 gleiche Steine, die nebeneinander liegen (auch schräg). Loslassen löst die Kette; zurückziehen nimmt Steine wieder aus der Linie.\n' +
      'Erfülle die Ziele oben, bevor die Züge ausgehen.\n' +
      'Eine Kette aus 6 oder mehr Steinen hinterlässt einen Strömungsstein 🌀: Er passt in jede Kette und räumt beim Lösen seine ganze Reihe.\n' +
      'Muscheln 🐚 werden eingesammelt, wenn sie den Boden erreichen. Verkrustete Steine (Kalk) brechen auf, wenn daneben eine Kette gelöst wird.\n' +
      '3 Sterne: mindestens ein Viertel der Züge übrig.',
    starten(feld, ctx) {
      const { $ } = ctx, rnd = ctx.zufall, st = stufe(ctx.level);
      const zufallStein = () => ({ f: Math.floor(rnd() * st.farben) });
      // Raster: g[x][y], y=0 oben
      let g = Array.from({ length: SP }, () => Array.from({ length: ZE }, zufallStein));
      const offen = st.ziele.map(z => ({ ...z }));
      let muschelRest = st.muscheln, zuege = st.zuege, kette = [], vorbei = false;
      // Muscheln oben verteilen, Kalk unten
      const plaetze = []; for (let x = 0; x < SP; x++) for (let y = 0; y < ZE; y++) plaetze.push([x, y]);
      plaetze.sort(() => rnd() - 0.5);
      let m = Math.min(st.muscheln, 3); for (const [x, y] of plaetze) { if (!m) break; if (y <= 2) { g[x][y] = { f: MUSCHEL }; m--; } }
      let k = st.kalk; for (const [x, y] of plaetze) { if (!k) break; if (y >= 2 && g[x][y].f >= 0) { g[x][y].kalk = true; k--; } }

      const kopf = $('div', { class: 'wd-ziele' });
      const brett = $('div', { class: 'wd-brett', style: `grid-template-columns:repeat(${SP},1fr)` });
      const linie = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      linie.setAttribute('class', 'wd-linie'); linie.setAttribute('viewBox', `0 0 ${SP} ${ZE}`); linie.setAttribute('preserveAspectRatio', 'none');
      const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); linie.append(poly);
      const rahmen = $('div', { class: 'wd-rahmen' }, brett, linie);
      feld.append(kopf, rahmen);
      ctx.aufgabe('Linie über 3 oder mehr gleiche Steine ziehen.');

      const passt = (a, b) => a.f === JOKER || b.f === JOKER || a.f === b.f;
      const verbindbar = s => s && s.f !== MUSCHEL && !s.kalk;
      function ketteFarbe() { const s = kette.map(([x, y]) => g[x][y]).find(s => s.f >= 0); return s ? s.f : JOKER; }

      function zeichnen() {
        ctx.anzeige(`Züge ${zuege}`);
        kopf.replaceChildren(...offen.map(z => $('span', { class: 'wd-ziel' + (z.n <= 0 ? ' fertig' : ''), style: `--f:${STEINE[z.farbe][0]}` },
          $('b', { text: STEINE[z.farbe][1] }), ` ${Math.max(0, z.n)}`)),
          ...(st.muscheln ? [$('span', { class: 'wd-ziel' + (muschelRest <= 0 ? ' fertig' : '') }, '🐚 ', String(Math.max(0, muschelRest)))] : []));
        brett.replaceChildren();
        for (let y = 0; y < ZE; y++) for (let x = 0; x < SP; x++) {
          const s = g[x][y], inK = kette.some(([a, b]) => a === x && b === y);
          const z = $('div', { class: 'wd-zelle' });
          if (s) {
            const el = $('span', { class: 'wd-stein' + (inK ? ' aktiv' : '') + (s.kalk ? ' kalk' : '') + (s.f === MUSCHEL ? ' muschel' : '') + (s.f === JOKER ? ' joker' : '') });
            if (s.f >= 0) { el.style.background = STEINE[s.f][0]; el.textContent = STEINE[s.f][1]; }
            else el.textContent = s.f === JOKER ? '🌀' : '🐚';
            z.append(el);
          }
          brett.append(z);
        }
        poly.setAttribute('points', kette.map(([x, y]) => `${x + 0.5},${y + 0.5}`).join(' '));
        const f = ketteFarbe(); poly.style.stroke = f >= 0 ? STEINE[f][0] : '#fff';
      }
      function zelleAus(e) {
        const r = brett.getBoundingClientRect();
        const fx = (e.clientX - r.left) / r.width * SP, fy = (e.clientY - r.top) / r.height * ZE;
        const x = Math.floor(fx), y = Math.floor(fy);
        if (x < 0 || y < 0 || x >= SP || y >= ZE) return null;
        // nur in der Zellmitte reagieren, damit Schrägzüge sauber gehen
        if (Math.hypot(fx - x - 0.5, fy - y - 0.5) > 0.42) return null;
        return [x, y];
      }
      function erweitern(c) {
        if (!c) return;
        const [x, y] = c, s = g[x][y];
        const i = kette.findIndex(([a, b]) => a === x && b === y);
        if (i >= 0) { if (i === kette.length - 2) { kette.pop(); zeichnen(); } return; } // zurückziehen
        if (!verbindbar(s)) return;
        if (kette.length) {
          const [lx, ly] = kette[kette.length - 1];
          if (Math.max(Math.abs(lx - x), Math.abs(ly - y)) !== 1) return;
          const f = ketteFarbe();
          if (!(f === JOKER || s.f === JOKER || s.f === f)) return;
        }
        kette.push([x, y]); zeichnen();
      }
      let zieht = false;
      brett.style.touchAction = 'none';
      brett.addEventListener('pointerdown', e => { if (vorbei) return; zieht = true; kette = []; try { brett.setPointerCapture(e.pointerId); } catch (_) {} erweitern(zelleAus(e)); });
      brett.addEventListener('pointermove', e => { if (zieht) erweitern(zelleAus(e)); });
      const loslassen = () => {
        if (!zieht) return; zieht = false;
        if (kette.length >= 3) loesen(); else { kette = []; zeichnen(); }
      };
      brett.addEventListener('pointerup', loslassen);
      brett.addEventListener('pointercancel', () => { zieht = false; kette = []; zeichnen(); });

      function zaehle(s) { const z = offen.find(z => z.farbe === s.f); if (z) z.n--; }
      function loesen() {
        const weg = new Set(kette.map(([x, y]) => x + ',' + y));
        // Strömungssteine räumen ihre Reihe
        for (const [x, y] of kette) if (g[x][y].f === JOKER) for (let xx = 0; xx < SP; xx++) if (g[xx][y] && g[xx][y].f !== MUSCHEL) weg.add(xx + ',' + y);
        // Kalk neben der Kette bricht auf
        for (const [x, y] of kette) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const s = g[x + dx] && g[x + dx][y + dy]; if (s && s.kalk && !weg.has((x + dx) + ',' + (y + dy))) s.kalk = false;
        }
        const lang = kette.length >= 6, [ex, ey] = kette[kette.length - 1];
        for (const p of weg) { const [x, y] = p.split(',').map(Number); const s = g[x][y]; if (s && s.f >= 0 && !s.kalk) zaehle(s); if (s && s.kalk) { s.kalk = false; continue; } g[x][y] = null; }
        if (lang) g[ex][ey] = { f: JOKER };
        kette = []; zuege--;
        if (lang) ctx.meldung('🌀 Strömungsstein!', 1100);
        fallen(); zeichnen();
        pruefen();
      }
      function fallen() {
        let wieder = true;
        while (wieder) {
          wieder = false;
          for (let x = 0; x < SP; x++) {
            const spalte = g[x].filter(Boolean);
            while (spalte.length < ZE) {
              const aufBrett = g.flat().filter(s => s && s.f === MUSCHEL).length;
              const neu = (muschelRest - aufBrett > 0 && rnd() < 0.2) ? { f: MUSCHEL } : zufallStein();
              spalte.unshift(neu);
            }
            g[x] = spalte;
            if (g[x][ZE - 1].f === MUSCHEL) { g[x][ZE - 1] = null; muschelRest--; wieder = true; ctx.meldung('🐚 eingesammelt', 800); }
          }
        }
        if (!gibtKette()) { mischen(); ctx.meldung('Keine Kette möglich – neu gemischt', 1500); }
      }
      function gibtKette() { // gibt es irgendeine Kette aus 3?
        for (let x = 0; x < SP; x++) for (let y = 0; y < ZE; y++) {
          const s = g[x][y]; if (!verbindbar(s)) continue;
          const nb = [];
          for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
            if (!dx && !dy) continue; const t = g[x + dx] && g[x + dx][y + dy];
            if (verbindbar(t) && passt(s, t)) nb.push([x + dx, y + dy, t]);
          }
          for (const [ax, ay, a] of nb) for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
            const bx = ax + dx, by = ay + dy; if ((bx === x && by === y) || (!dx && !dy)) continue;
            const b = g[bx] && g[bx][by];
            if (verbindbar(b) && passt(s, b) && passt(a, b) && (s.f === JOKER || a.f === JOKER || b.f === JOKER || (s.f === a.f && a.f === b.f))) return true;
          }
        }
        return false;
      }
      function mischen() {
        for (let i = 0; i < 20 && !gibtKette(); i++) {
          const s = g.flat().filter(s => s.f >= 0 && !s.kalk).map(s => s.f).sort(() => rnd() - 0.5);
          let p = 0; for (let x = 0; x < SP; x++) for (let y = 0; y < ZE; y++) if (g[x][y].f >= 0 && !g[x][y].kalk) g[x][y].f = s[p++];
        }
        // Notlösung: drei freie Steine in einer Reihe gleich färben
        for (let i = 0; i < 200 && !gibtKette(); i++) {
          const x = Math.floor(rnd() * (SP - 2)), y = Math.floor(rnd() * ZE), r = [g[x][y], g[x + 1][y], g[x + 2][y]];
          if (r.every(s => s.f >= 0 && !s.kalk)) { r[1].f = r[0].f; r[2].f = r[0].f; }
        }
      }
      function pruefen() {
        if (offen.every(z => z.n <= 0) && muschelRest <= 0) {
          vorbei = true;
          const s = zuege >= Math.ceil(st.zuege / 4) ? 3 : zuege >= Math.ceil(st.zuege / 10) ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, `${zuege} von ${st.zuege} Zügen übrig.`), 400);
        } else if (zuege <= 0) { vorbei = true; setTimeout(() => ctx.verloren('Die Züge sind aufgebraucht.'), 400); }
      }
      if (!gibtKette()) mischen();
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { g: () => g, kette(k) { if (!vorbei) { kette = k; loesen(); } }, zuege: () => zuege, vorbei: () => vorbei, gibtKette: () => gibtKette() } };
    },
    _intern: { stufe }
  });
})();
