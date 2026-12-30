/* Wunderstube, Spiele ohne Punkte: Solitär (Klondike) †, nach Florians App Wohlzeit.
   Kartenfarben sind Krone, Kelch (rot), Schlüssel, Anker (dunkel); auf König, Dame und Bube stehen Figuren aus den Büchern (bilder/karten/).
   Regeln in solitaer-kern.js; gespeichert werden Spielnummer und Züge. */
(function () {
  'use strict';
  const K = window.SOLITAER, T = window.SOLITAER_SPIELE, N = T.length / 52;
  const RANG = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'B', 'D', 'K'], NAME = ['Ass', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Bube', 'Dame', 'König'];
  const FARBE = ['Anker', 'Krone', 'Kelch', 'Schlüssel'], DATEI = ['anker', 'krone', 'kelch', 'schluessel'], BILD = { 10: 'b', 11: 'd', 12: 'k' };
  const ZEICHEN = [ // viewBox 24, in der Kartenfarbe (currentColor)
    '<circle cx="12" cy="4.4" r="2.4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v14M7.5 10.5h9M3.5 13.5c.6 4.8 4 7.5 8.5 7.5s7.9-2.7 8.5-7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    '<path d="M4 19.5 2.5 7.5l5.2 4.3L12 4l4.3 7.8 5.2-4.3L20 19.5Z" fill="currentColor"/>',
    '<path d="M5 3h14c0 6-2.3 9.7-5.5 10.6V18H17v3H7v-3h3.5v-4.4C7.3 12.7 5 9 5 3Z" fill="currentColor"/>',
    '<circle cx="12" cy="7" r="4" fill="none" stroke="currentColor" stroke-width="2.8"/><path d="M12 11v10.5M12 20.5h4.5M12 16h3.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>'];
  const zeichen = f => `<svg viewBox="0 0 24 24" aria-hidden="true">${ZEICHEN[f]}</svg>`;
  const name = k => `${FARBE[K.farbe(k)]} ${NAME[K.rang(k)]}`;

  Zeitvertreib.registrieren({
    id: 'solitaer', titel: 'Solitär', sym: '🂡', art: 'frei',
    kurz: 'Karten ordnen, mit Figuren aus den Büchern',
    regeln: 'Leg alle Karten nach Zeichen geordnet auf die vier Felder oben: Ass, 2, 3 … 10, Bube, Dame, König.\n' +
      'In den Spalten legst du abwärts und abwechselnd rot und dunkel: zum Beispiel eine dunkle 6 auf eine rote 7. Auf eine leere Spalte darf nur ein König.\n' +
      'Antippen: Die Karte sucht sich selbst einen Platz. Ziehen: Du legst sie ab, wo du willst, auch mehrere auf einmal. Der Stapel oben rechts deckt eine Karte auf.\n' +
      'Jedes Spiel lässt sich lösen, aber nicht jeder Weg führt ans Ziel. ↶ nimmt beliebig viele Züge zurück.\n' +
      'Du kannst jederzeit aufhören: Das Spiel liegt beim nächsten Mal genauso da.',
    stand(d) {
      const g = d.gewonnen || 0, s = d.spiel && d.spiel.zuege ? 'angefangen' : '';
      return [s, g ? `${g}-mal gelöst` : ''].filter(Boolean).join(' · ') || 'neues Spiel';
    },
    starten(feld, ctx) {
      const { $ } = ctx, d = ctx.daten;
      let S = d.spiel && K.nachspielen(T, d.spiel.nr, d.spiel.zuege), ende = false, auto = false, ziehend = null;
      const neuesSpiel = () => { // die letzten 300 Spiele kommen nicht noch einmal
        const alt = Array.isArray(d.gespielt) ? d.gespielt.slice(-299) : [];
        let nr; do nr = 1 + Math.floor(Math.random() * N); while (alt.includes(nr));
        d.gespielt = alt.concat(nr); return K.geben(T, nr);
      };
      if (!S || K.fertig(S)) { S = neuesSpiel(); sichern(); }
      function sichern() { ctx.merken({ nr: S.nr, zuege: S.zuege.join('') }); }

      const tisch = $('div', { class: 'so-tisch' });
      const knRest = $('button', { class: 'haupt', text: 'Den Rest ablegen', hidden: true, onclick: restAblegen });
      const knVorn = $('button', { text: 'Von vorn', onclick: () => { if (!auto && S.zuege.length) frage('Dieses Spiel von vorn?', 'Dieselben Karten werden noch einmal ausgelegt.', 'Von vorn', () => { S = K.geben(T, S.nr); sichern(); zeichnen(true); }); } });
      const knSeite = $('button', { onclick: () => { d.links = !d.links; sichern(); zeichnen(true); } });
      feld.append(tisch, $('div', { class: 'fr-knoepfe' }, knRest, knVorn, knSeite));

      function frage(titel, text, ja, f) { ctx.overlay(titel, [$('p', { text })], [[ja, f, true], ['Abbrechen', null]]); }
      function neu(sofort) {
        const los = () => { ende = auto = false; S = neuesSpiel(); sichern(); zeichnen(true); WsFx.ton('schieben'); };
        if (sofort || ende || !S.zuege.length) los(); else frage('Neue Karten geben?', 'Das angefangene Spiel ist dann weg.', 'Neue Karten', los);
      }

      // Karten sind feste Elemente mit berechneter Lage; so gleiten sie von selbst an ihren neuen Platz.
      const karten = Array.from({ length: 52 }, (_, k) => {
        const f = K.farbe(k), r = K.rang(k), b = BILD[r];
        const e = $('button', { class: 'so-karte' + (K.rot(k) ? ' rot' : '') });
        e.innerHTML = `<span class="so-vorn"><span class="so-ecke"><b>${RANG[r]}</b>${zeichen(f)}</span>` +
          (b ? `<img src="bilder/karten/${DATEI[f]}_${b}.webp" alt="" draggable="false">` : `<span class="so-gross">${zeichen(f)}</span>`) + '</span><span class="so-rueck"></span>';
        e.dataset.k = k; return e;
      });
      const platz = (klasse, inhalt, label) => { const e = $('button', { class: 'so-platz ' + klasse, 'aria-label': label }); e.innerHTML = inhalt || ''; return e; };
      const plStapel = platz('so-stapel', '<span>↻</span>', 'Stapel'), plAblage = platz('', '', 'Ablage');
      const plZiel = [0, 1, 2, 3].map(i => platz('so-ziel', zeichen(i), 'Ziel ' + FARBE[i])), plSpalte = [0, 1, 2, 3, 4, 5, 6].map(i => platz('', '', `Spalte ${i + 1}`));
      tisch.append(plStapel, plAblage, ...plZiel, ...plSpalte, ...karten);

      let mass = null;
      function messen() {
        const W = tisch.clientWidth, H = tisch.clientHeight, lk = Math.max(3, Math.round(W * 0.012)), b = Math.min((W - 6 * lk) / 7, H * 0.17), rand = (W - 7 * b - 6 * lk) / 2;
        mass = { b, h: b * 1.42, lk, H, x: i => rand + i * (b + lk), oben: b * 1.42 + 12 };
        tisch.style.setProperty('--b', b + 'px');
      }
      const lage = (e, x, y, z) => { e.style.transform = `translate(${x}px,${y}px)`; e.style.zIndex = z; };
      const ort = new Map(); // Karte → { q, n } für Tippen und Ziehen
      function zeichnen(sofort) {
        if (!mass) messen();
        const links = !!d.links, x = i => mass.x(links ? 6 - i : i); // Ziele 0–3, Ablage 5, Stapel 6
        tisch.classList.toggle('sofort', !!sofort); ort.clear();
        const setze = (k, X, Y, z, offen, q, n) => { const e = karten[k]; lage(e, X, Y, z); e.classList.toggle('zu', !offen); e.setAttribute('aria-label', offen ? name(k) : 'verdeckte Karte'); e.tabIndex = q ? 0 : -1; if (q) ort.set(k, { q, n }); };
        lage(plStapel, x(6), 0, 0); lage(plAblage, x(5), 0, 0);
        S.stapel.forEach((k, i) => setze(k, x(6), 0, 1 + i, false, null));
        S.ablage.forEach((k, i) => setze(k, x(5), 0, 1 + i, true, i === S.ablage.length - 1 ? 'w' : null, 1));
        [0, 1, 2, 3].forEach(i => { const X = mass.x(links ? 3 + i : i); lage(plZiel[i], X, 0, 0); S.f[i].forEach((k, j) => setze(k, X, 0, 1 + j, true, j === S.f[i].length - 1 ? 'abcd'[i] : null, 1)); });
        for (let i = 0; i < 7; i++) {
          const p = S.t[i], zu = S.zu[i], platzH = mass.H - mass.oben - mass.h, auf = Math.max(0, p.length - zu - 1);
          let dz = mass.h * 0.13, da = Math.max(19, mass.h * 0.38); const brauch = zu * dz + auf * da; if (brauch > platzH) { const f = platzH / brauch; dz *= f; da *= f; }
          lage(plSpalte[i], mass.x(i), mass.oben, 0);
          p.forEach((k, j) => setze(k, mass.x(i), mass.oben + (j < zu ? j * dz : zu * dz + (j - zu) * da), 1 + j, j >= zu, j >= zu ? String(i) : null, p.length - j));
        }
        ctx.anzeige(`${S.f.reduce((a, f) => a + f.length, 0)}/52`);
        ctx.rueck(rueck, S.zuege.length > 0 && !auto);
        ctx.aufgabe(`Spiel ${S.nr} · ${S.zuege.length} ${S.zuege.length === 1 ? 'Zug' : 'Züge'}${d.best && d.best.zuege ? ` · Bestwert ${d.best.zuege} Züge` : ''}`);
        knRest.hidden = auto || !K.allesOffen(S) || K.fertig(S); knVorn.disabled = auto || !S.zuege.length;
        knSeite.textContent = links ? 'Stapel rechts' : 'Stapel links';
      }
      function zug(z, still) {
        const oben = S.zu.join(), n = S.stapel.length;
        if (!z || !K.ziehen(S, z)) return false;
        if (z === 'zzz' && !n) z = 'um';
        if (still !== true) sichern(); // beim Ablegen des Rests nur einmal am Schluss
        zeichnen();
        WsFx.ton(z[1] === 'f' ? 'treffer' : z === 'um' ? 'schieben' : S.zu.join() !== oben ? 'drehen' : 'plopp', z[1] === 'f' ? Math.min(12, Math.floor(S.f.reduce((a, f) => a + f.length, 0) / 4)) : 0);
        if (z[1] === 'f') { const k = S.f.find((f, i) => f.length && ort.get(f[f.length - 1]) && 'abcd'[i] && f.length === 13); if (k) WsFx.funkenAn(karten[k[12]], '#e3b740', 8, 40); }
        if (K.fertig(S)) gewonnen();
        return true;
      }
      function rueck() {
        if (!S.zuege.length || auto || ende) return;
        const z = S.zuege.slice(0, -1); S = K.nachspielen(T, S.nr, z.join('')); sichern(); zeichnen(); WsFx.ton('zurueck');
      }
      async function restAblegen() {
        if (auto || ende) return; auto = true; zeichnen();
        while (!K.fertig(S) && auto) { const z = K.restZug(S); if (z === 'zzz') { K.ziehen(S, z); continue; } zug(z, true); await WsFx.warte(90); }
      }
      function gewonnen() {
        ende = true; const zuege = S.zuege.length; d.gewonnen = (d.gewonnen || 0) + 1;
        const neuBest = ctx.bestwert('zuege', zuege, 'min'); ctx.merken(null);
        WsFx.ton('fertig'); [0, 1, 2, 3].forEach(i => setTimeout(() => WsFx.funkenAn(karten[S.f[i][12]], '#e3b740', 14, 60), i * 130));
        setTimeout(() => { if (ende && feld.isConnected) ctx.schluss('Alle Karten geordnet!', [`${zuege} Züge${neuBest ? ' – neuer Bestwert!' : ` (Bestwert ${d.best.zuege})`}`, `Insgesamt ${d.gewonnen}-mal gelöst.`]); }, WsFx.ruhig ? 300 : 1100);
      }
      const nein = k => { WsFx.ton('nein'); const v = karten[k].firstChild; WsFx.wackeln(v); };

      // Tippen und Ziehen
      tisch.addEventListener('pointerdown', e => {
        if (auto || ende || ziehend || (e.button || 0) !== 0) return;
        const el = e.target.closest('.so-karte'), o = el && ort.get(+el.dataset.k); if (!o) return;
        const p = /\d/.test(o.q) ? S.t[+o.q] : null, lauf = p ? p.slice(p.length - o.n) : [+el.dataset.k];
        ziehend = { id: e.pointerId, x: e.clientX, y: e.clientY, k: +el.dataset.k, o, lauf, an: false, start: lauf.map(k => karten[k].style.transform) };
      });
      const bewegen = e => {
        const g = ziehend; if (!g || e.pointerId !== g.id) return;
        const dx = e.clientX - g.x, dy = e.clientY - g.y;
        if (!g.an) { if (Math.hypot(dx, dy) < 8) return; g.an = true; g.lauf.forEach((k, i) => { karten[k].classList.add('zieht'); karten[k].style.zIndex = 200 + i; }); }
        g.lauf.forEach((k, i) => { karten[k].style.transform = `translate(${dx}px,${dy}px) ${g.start[i]}`; });
      };
      let tippWeg = 0; // der click nach pointerup gehört schon zum Zug
      const loslassen = e => {
        const g = ziehend; if (!g || e.pointerId !== g.id) return; ziehend = null;
        if (!g.an) { if (e.type === 'pointerup') { tippWeg = Date.now(); if (!zug(K.vonSelbst(S, g.o.q, g.o.n))) nein(g.k); } return; }
        tippWeg = Date.now();
        g.lauf.forEach(k => karten[k].classList.remove('zieht'));
        // Ziel: Spalte oder Zielstapel, über dem die Mitte der obersten gezogenen Karte liegt (größte Überdeckung)
        const r = karten[g.k].getBoundingClientRect(), t = tisch.getBoundingClientRect(), mx = r.left + r.width / 2 - t.left, my = r.top + mass.h * 0.4 - t.top;
        let z = null;
        if (e.type === 'pointerup') {
          if (my < mass.oben && mx > mass.x(d.links ? 3 : 0) - mass.lk && mx < mass.x(d.links ? 6 : 3) + mass.b + mass.lk) z = g.o.q + 'f' + g.o.n.toString(14);
          else { let i = 0; for (let j = 1; j < 7; j++) if (Math.abs(mass.x(j) + mass.b / 2 - mx) < Math.abs(mass.x(i) + mass.b / 2 - mx)) i = j; z = g.o.q + i + g.o.n.toString(14); }
        }
        if (!z || !zug(z)) { zeichnen(); if (z && z[0] !== z[1]) WsFx.ton('nein'); }
      };
      document.addEventListener('pointermove', bewegen); document.addEventListener('pointerup', loslassen); document.addEventListener('pointercancel', loslassen);
      tisch.addEventListener('click', e => {
        if (auto || ende) return;
        const el = e.target.closest('.so-karte, .so-platz'); if (!el) return;
        if (el === plStapel || (el.dataset.k && S.stapel.includes(+el.dataset.k))) { zug('zzz'); return; }
        if (Date.now() - tippWeg < 500) return;
        const o = el.dataset.k && ort.get(+el.dataset.k); if (o && !zug(K.vonSelbst(S, o.q, o.n))) nein(+el.dataset.k); // Tastatur
      });
      const groesse = () => { mass = null; zeichnen(true); };
      window.addEventListener('resize', groesse);
      zeichnen(true);
      return {
        neu,
        stopp() { if (auto && !K.fertig(S)) sichern(); auto = false; ende = true; window.removeEventListener('resize', groesse); document.removeEventListener('pointermove', bewegen); document.removeEventListener('pointerup', loslassen); document.removeEventListener('pointercancel', loslassen); },
        _test: { get S() { return S; }, zug, setze(nr, z) { S = K.nachspielen(T, nr, z); ende = false; sichern(); zeichnen(true); }, karten }
      };
    }
  });
})();
