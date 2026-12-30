/* Wunderstube, Spiele ohne Punkte: Maulwürfe im Schlossgarten †. Suchen nach dem Prinzip von Minesweeper, nach der Igel-Suche aus Florians App Wohlzeit.
   Anders als der Drachenhort (200 feste Level, bringt Perlen): immer neue Gärten in drei Größen, Bestzeiten.
   Jeder Garten entsteht beim ersten Tippen und wird per Löser geprüft (ohne Raten lösbar). */
(function () {
  'use strict';
  const GROESSEN = [['Beet', 8, 10, 10], ['Garten', 10, 15, 24], ['Park', 13, 20, 45]]; // Name, Breite, Höhe, Maulwürfe
  const T = 'stroke="#2a2118" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  const MAULWURF = wach => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 21c1-4 5-5 10-5s9 1 10 5Z" fill="#7a5634" ${T}/><path d="M6 18c-1-7 1-13 6-13s7 6 6 13Z" fill="#4c443f" ${T}/><ellipse cx="12" cy="12.5" rx="3" ry="2.3" fill="#e8a0a0" ${T}/>` +
    (wach ? '<circle cx="9" cy="8.8" r="1.5" fill="#f3e2a9"/><circle cx="15" cy="8.8" r="1.5" fill="#f3e2a9"/><circle cx="9" cy="8.8" r=".6" fill="#2a2118"/><circle cx="15" cy="8.8" r=".6" fill="#2a2118"/>' : '<path d="M7.8 9q1.2 1 2.4 0M13.8 9q1.2 1 2.4 0" fill="none" stroke="#f3e2a9" stroke-width="1.2" stroke-linecap="round"/>') +
    `<path d="M5 18.5q2-2.5 4 0M15 18.5q2-2.5 4 0" fill="#e8a0a0" ${T}/></svg>`;
  const FAHNE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21V4" fill="none" stroke="#2a2118" stroke-width="2.4" stroke-linecap="round"/><path d="M8 4l11 4-11 5Z" fill="#b8443a" ${T}/><path d="M4 21h8" ${T}/></svg>`;
  const LUPE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  const FARBEN = ['', '#2f5d8a', '#3f7a2e', '#b8443a', '#7a3f7d', '#8a5a32', '#2a7f7c', '#2a2118', '#6f665a'];
  const uhr = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  function nachbarn(w, h) {
    return Array.from({ length: w * h }, (_, i) => { const x = i % w, y = Math.floor(i / w), o = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if ((dx || dy) && X >= 0 && Y >= 0 && X < w && Y < h) o.push(Y * w + X); } return o; });
  }
  // Reine Logik: Zahl erfüllt, Teilmengen, Überschneidungen, Gesamtzahl. true = ohne Raten lösbar
  function loesbar(NB, m, n, start) {
    const G = m.length, zahl = m.map((v, i) => NB[i].reduce((s, j) => s + m[j], 0)), st = new Int8Array(G); let offen = 0, fahnen = 0;
    const auf = i => { const q = [i]; while (q.length) { const k = q.pop(); if (st[k]) continue; st[k] = 1; offen++; if (!zahl[k]) for (const j of NB[k]) if (!st[j]) q.push(j); } };
    const zu = i => { if (!st[i]) { st[i] = 2; fahnen++; } };
    auf(start);
    for (;;) {
      if (offen === G - n) return true;
      let weiter = false; const info = [];
      for (let i = 0; i < G; i++) {
        if (st[i] !== 1 || !zahl[i]) continue;
        const u = NB[i].filter(j => !st[j]); if (!u.length) continue;
        const r = zahl[i] - NB[i].filter(j => st[j] === 2).length;
        if (!r) { u.forEach(auf); weiter = true; } else if (r === u.length) { u.forEach(zu); weiter = true; } else info.push({ u, r, s: new Set(u) });
      }
      for (let a = 0; a < info.length && !weiter; a++) for (let b = 0; b < info.length && !weiter; b++) {
        if (a === b) continue;
        const A = info[a], B = info[b], schnitt = A.u.filter(x => B.s.has(x)); if (!schnitt.length) continue;
        const nurA = A.u.filter(x => !B.s.has(x)), nurB = B.u.filter(x => !A.s.has(x)), max = Math.min(schnitt.length, B.r, A.r);
        if (!nurA.length) { if (B.r === A.r && nurB.length) { nurB.forEach(auf); weiter = true; } else if (nurB.length && B.r - A.r === nurB.length) { nurB.forEach(zu); weiter = true; } }
        else if (A.r - max === nurA.length) { nurA.forEach(zu); if (max === B.r) nurB.forEach(auf); weiter = true; }
      }
      if (weiter) continue;
      const rest = []; for (let i = 0; i < G; i++) if (!st[i]) rest.push(i);
      if (n === fahnen) { rest.forEach(auf); continue; }
      return false;
    }
  }
  // Garten mit freiem Startfeld; sucht bis zu ms Millisekunden nach einem, der ohne Raten geht
  function anlegen(w, h, n, start, ms = 1500) {
    const NB = nachbarn(w, h), frei = new Set([start, ...NB[start]]), t0 = Date.now(); let m, sicher = false;
    do {
      const p = []; for (let i = 0; i < w * h; i++) if (!frei.has(i)) p.push(i);
      m = new Array(w * h).fill(0);
      for (let k = 0; k < n; k++) { const j = k + Math.floor(Math.random() * (p.length - k)); [p[k], p[j]] = [p[j], p[k]]; m[p[k]] = 1; }
      sicher = loesbar(NB, m, n, start);
    } while (!sicher && Date.now() - t0 < ms);
    return { m, sicher };
  }

  Zeitvertreib.registrieren({
    id: 'maulwurf', titel: 'Maulwürfe', sym: '⛏', art: 'frei',
    kurz: 'Den Schlossgarten umgraben, ohne einen Maulwurf zu wecken',
    regeln: 'Unter dem Rasen schlafen Maulwürfe. Grab alle anderen Felder um.\n' +
      'Eine Zahl sagt, wie viele Maulwürfe auf den 8 Feldern rundherum schlafen. Felder ohne Zahl öffnen ihre Nachbarn von selbst.\n' +
      'Mit „Fähnchen“ (oder langem Drücken) markierst du ein Feld, unter dem sicher ein Maulwurf schläft. Tippst du auf eine Zahl, um die genug Fähnchen stehen, werden die übrigen Nachbarn umgegraben.\n' +
      'Der erste Tipp ist immer sicher. Es gibt drei Größen, und jeder Garten ist neu.\n' +
      'Du kannst jederzeit aufhören: Der Garten bleibt so liegen, die Uhr hält an.',
    stand(d) {
      const b = d.best || {}, i = [2, 1, 0].find(i => b['g' + i] != null);
      return [d.spiel && d.spiel.m ? 'angefangen' : '', i != null ? `${GROESSEN[i][0]} ${uhr(b['g' + i])}` : ''].filter(Boolean).join(' · ') || 'neuer Garten';
    },
    starten(feld, ctx) {
      const { $ } = ctx, d = ctx.daten;
      let G, NB, zahl, W, H, zellen = [], fahneModus = false, sperre = false;
      // Gespeichert: { g Größe, m '0101…' Maulwürfe ('' = noch keiner Tipp), o '012…' (0 Rasen, 1 offen, 2 Fähnchen), t Sekunden, s ohne Raten, w geweckte }
      const leer = g => ({ g, m: '', o: '0'.repeat(GROESSEN[g][1] * GROESSEN[g][2]), t: 0, s: true, w: 0 });
      const gueltig = s => { if (!s || !GROESSEN[s.g]) return false; const [, w, h, n] = GROESSEN[s.g], L = w * h; return typeof s.o === 'string' && s.o.length === L && /^[012]+$/.test(s.o) && typeof s.m === 'string' && (s.m === '' ? !/1/.test(s.o) : s.m.length === L && /^[01]+$/.test(s.m) && s.m.split('1').length - 1 === n && ![...s.m].some((v, i) => v === '1' && s.o[i] === '1')) && Number.isFinite(s.t) && s.t >= 0; };
      const laden = s => { G = { g: s.g, m: [...s.m].map(Number), o: [...s.o].map(Number), t: Math.floor(s.t), s: s.s !== false, w: s.w || 0, ende: false }; [, W, H] = GROESSEN[G.g]; NB = nachbarn(W, H); zahlen(); };
      const zahlen = () => { zahl = G.m.length ? NB.map(n => n.reduce((a, j) => a + G.m[j], 0)) : null; };
      const sichern = () => ctx.merken({ g: G.g, m: G.m.join(''), o: G.o.join(''), t: G.t, s: G.s, w: G.w });
      const n = () => GROESSEN[G.g][3];

      const wahl = $('div', { class: 'fr-wahl', role: 'group', 'aria-label': 'Größe' }, GROESSEN.map(([name], i) => $('button', { text: name, onclick: () => { if (i !== G.g) neu(false, i); } })));
      const beet = $('div', { class: 'mw-beet' }), rahmen = $('div', { class: 'mw-rahmen' }, beet);
      const knFahne = $('button', { class: 'mw-modus', 'aria-pressed': 'false', onclick: () => { fahneModus = !fahneModus; knFahne.setAttribute('aria-pressed', String(fahneModus)); if (window.Klang) Klang.tipp(); } });
      knFahne.innerHTML = FAHNE + ' Fähnchen';
      const knLupe = $('button', { class: 'mw-modus', 'aria-pressed': String(!!d.lupe), onclick: () => { d.lupe = !d.lupe; knLupe.setAttribute('aria-pressed', String(d.lupe)); groesse(); sichern(); if (window.Klang) Klang.tipp(); } });
      knLupe.innerHTML = LUPE + ' Lupe';
      feld.append(wahl, rahmen, $('div', { class: 'fr-knoepfe' }, knFahne, knLupe));

      function neu(sofort, g = G.g) {
        const los = () => { d.g = g; sperre = false; laden(leer(g)); sichern(); aufbauen(); };
        if (sofort || G.ende || !G.m.length) los(); else ctx.overlay('Neuer Garten?', [$('p', { text: 'Der angefangene Garten ist dann weg.' })], [['Neuer Garten', los, true], ['Abbrechen', null]]);
      }
      function groesse() {
        const b = rahmen.clientWidth - 8, h = rahmen.clientHeight - 8, passt = Math.floor(Math.min(b / W, h / H)), z = d.lupe ? Math.max(38, Math.round(passt * 1.5)) : Math.max(21, Math.min(46, passt));
        beet.style.setProperty('--z', z + 'px'); beet.style.gridTemplateColumns = `repeat(${W},${z}px)`;
      }
      function aufbauen() {
        [...wahl.children].forEach((k, i) => k.setAttribute('aria-pressed', String(i === G.g)));
        zellen = Array.from({ length: W * H }, (_, p) => {
          const z = $('button', { class: 'mw-feld' }); let halte = null, lang = false, x0, y0;
          const weg = () => { clearTimeout(halte); };
          z.addEventListener('pointerdown', e => { lang = false; x0 = e.clientX; y0 = e.clientY; weg(); halte = setTimeout(() => { lang = true; markieren(p); if (navigator.vibrate) try { navigator.vibrate(12); } catch (_) { /* nicht erlaubt */ } }, 400); });
          z.addEventListener('pointermove', e => { if (Math.hypot(e.clientX - x0, e.clientY - y0) > 10) weg(); });
          z.addEventListener('pointerup', weg); z.addEventListener('pointerleave', weg); z.addEventListener('pointercancel', weg);
          z.addEventListener('click', () => { if (!lang) tippen(p); lang = false; });
          z.addEventListener('contextmenu', e => { e.preventDefault(); if (e.pointerType === 'mouse' || !e.pointerType) if (!lang) markieren(p); });
          return z;
        });
        beet.replaceChildren(...zellen); groesse(); zeichnen();
      }
      function kopf() {
        ctx.anzeige(`⏱ ${uhr(G.t)}`);
        const b = d.best && d.best['g' + G.g];
        ctx.aufgabe(`Noch ${n() - G.o.filter(v => v === 2).length} Maulwürfe${b != null ? ` · Bestzeit ${uhr(b)}` : ''}`);
      }
      function zeichnen() {
        kopf();
        zellen.forEach((z, p) => {
          const o = G.o[p], hell = (p % W + Math.floor(p / W)) % 2 ? ' hell' : '';
          const art = o + (o === 1 ? ':' + zahl[p] : '') + hell; if (z._art === art) return; z._art = art;
          z.className = 'mw-feld' + (o === 1 ? ' offen' : '') + hell;
          if (o === 1) { z.textContent = zahl[p] || ''; z.style.color = FARBEN[zahl[p]]; z.setAttribute('aria-label', zahl[p] ? `${zahl[p]} Maulwürfe nebenan` : 'leer'); }
          else { z.innerHTML = o === 2 ? FAHNE : ''; z.setAttribute('aria-label', o === 2 ? 'Fähnchen' : 'Rasen'); }
        });
      }
      function graben(start) { // deckt auf und lässt es in Wellen erscheinen
        const neue = [], q = [[start, 0]];
        while (q.length) { const [a, w] = q.shift(); if (G.o[a]) continue; G.o[a] = 1; neue.push([a, w]); if (!zahl[a]) for (const b of NB[a]) if (!G.o[b]) q.push([b, w + 1]); }
        return neue;
      }
      function zeigen(neue) {
        zeichnen(); if (!neue.length) return;
        WsFx.ton(neue.length > 4 ? 'reihe' : 'plopp', 1);
        neue.forEach(([p, w]) => { const z = zellen[p]; if (z.animate) z.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: WsFx.ruhig ? 60 : 220, delay: WsFx.ruhig ? 0 : Math.min(w, 14) * 30, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'backwards' }); });
      }
      function markieren(p) {
        if (G.ende || sperre || G.o[p] === 1) return;
        G.o[p] = G.o[p] === 2 ? 0 : 2; WsFx.ton(G.o[p] ? 'einrasten' : 'zurueck'); zeichnen(); WsFx.federn(zellen[p], 200); sichern();
      }
      function tippen(p) {
        if (G.ende || sperre) return;
        if (G.o[p] === 1) { // Zahl antippen: übrige Nachbarn umgraben, wenn genug Fähnchen stehen
          const ns = NB[p]; if (!zahl[p] || ns.filter(q => G.o[q] === 2).length !== zahl[p]) return;
          const rest = ns.filter(q => !G.o[q]), falsch = rest.find(q => G.m[q]); if (falsch != null) return wecken(falsch);
          zeigen(rest.flatMap(graben)); return pruefen();
        }
        if (fahneModus) return markieren(p);
        if (G.o[p] === 2) return;
        if (!G.m.length) { const r = anlegen(W, H, n(), p); G.m = r.m; G.s = r.sicher; zahlen(); if (!r.sicher) ctx.meldung('In diesem Garten musst du vielleicht einmal raten.', 2600); }
        if (G.m[p]) return wecken(p);
        zeigen(graben(p)); pruefen();
      }
      function wecken(p) {
        sperre = true; WsFx.ton('nein'); const z = zellen[p]; z._art = 'wach'; z.className = 'mw-feld offen wach'; z.innerHTML = MAULWURF(true); WsFx.auftauchen(z.firstChild, 320); WsFx.wackeln(beet);
        const g = G;
        setTimeout(() => {
          if (!feld.isConnected || g !== G) return;
          const weiter = () => { sperre = false; G.o[p] = 2; G.w++; zeichnen(); sichern(); };
          ctx.overlay('Ein Maulwurf ist aufgewacht', [$('p', { text: 'Er gähnt und dreht sich gleich wieder um. Du kannst weitergraben (dann zählt die Bestzeit nicht) oder einen neuen Garten beginnen.' })],
            [['Weitergraben', weiter, true], ['Neuer Garten', () => { sperre = false; neu(true); }]]);
        }, WsFx.ruhig ? 200 : 700);
      }
      function pruefen() {
        if (G.o.filter(v => v === 1).length !== W * H - n()) { sichern(); return; }
        G.ende = true; WsFx.ton('fertig');
        G.m.forEach((v, p) => { if (v) { const z = zellen[p]; z._art = 'schlaf'; z.className = 'mw-feld offen'; z.innerHTML = MAULWURF(false); WsFx.auftauchen(z.firstChild, 300, 100 + (p % W) * 30); } });
        const ohne = !G.w, neuBest = ohne && ctx.bestwert('g' + G.g, G.t, 'min'); ctx.merken(null); kopf();
        const b = d.best && d.best['g' + G.g], g = G;
        setTimeout(() => { if (feld.isConnected && g === G) ctx.schluss('Der Garten ist umgegraben!', [`${GROESSEN[G.g][0]} in ${uhr(G.t)}${neuBest ? ' – neue Bestzeit!' : b != null ? ` (Bestzeit ${uhr(b)})` : ''}`, ohne ? 'Alle Maulwürfe schlafen weiter.' : 'Bestzeiten zählen nur, wenn kein Maulwurf aufwacht.']); }, WsFx.ruhig ? 300 : 1300);
      }
      const takt = setInterval(() => { // Uhr steht bei offenem Fenster und wenn die App im Hintergrund ist
        if (!G.m.length || G.ende || sperre || document.hidden || document.querySelector('.overlay')) return;
        G.t = Math.min(5999, G.t + 1); ctx.anzeige(`⏱ ${uhr(G.t)}`);
      }, 1000);
      const weg = () => { if (document.hidden && G.m.length && !G.ende) sichern(); };
      document.addEventListener('visibilitychange', weg); window.addEventListener('resize', groesse);
      laden(gueltig(d.spiel) ? d.spiel : leer(d.spiel && GROESSEN[d.spiel.g] ? d.spiel.g : d.g || 0));
      aufbauen(); if (!G.ende) sichern();
      return {
        neu(sofort) { neu(sofort); },
        stopp() { clearInterval(takt); document.removeEventListener('visibilitychange', weg); window.removeEventListener('resize', groesse); d.g = G.g; if (!G.ende && G.m.length) sichern(); G.ende = true; },
        _test: { get G() { return G; }, tippen, markieren, anlegen, loesbar, zellen: () => zellen, laden(s) { laden(s); aufbauen(); } }
      };
    }
  });
})();
