/* Wunderstube, Spiele ohne Punkte: Flipper „Reise der Nautilus“ †. Bedienung und Zeichnen; Tisch, Physik und Regeln in flipper-kern.js. */
(function () {
  'use strict';
  const F = window.FLIPPER, TEMPO = ['Gemütlich', 'Klassisch'], TINTE = '#2a2118', MESSING = '#d9ab45', zahl = n => Math.round(n).toLocaleString('de-DE');

  Zeitvertreib.registrieren({
    id: 'flipper', titel: 'Flipper', sym: '◉', art: 'frei',
    kurz: 'Mit der Kugel auf die Reise der Nautilus, von Ort zu Ort',
    regeln: 'Halte die Kugel mit den Flippern im Spiel: Die linke Bildschirmhälfte bewegt den linken, die rechte den rechten.\n' +
      'Liegt die Kugel rechts in der Abschussbahn, halte den Finger irgendwo auf den Tisch und lass los. Im grünen Bereich gelingt der Start am besten.\n' +
      'Oben steht, was für den nächsten Ort der Reise zu tun ist. Nach neun Orten beginnt eine neue Reise, und du bekommst eine Extrakugel.\n' +
      'Leuchten oben alle Buchstaben N E M O, zählt alles mehr, und in der Mitte öffnet sich der Strudel. Jeder Druck auf die Flipper verschiebt die leuchtenden Buchstaben.\n' +
      'In den Seitenschlitzen ganz außen wartet je ein Delfin und wirft die Kugel einmal zurück. Danach ist er blass. Triff zwei der rosa Muscheln am linken Rand, dann kommt er wieder.\n' +
      'Hängt die Kugel, hilft „Rütteln“. Zu viel davon, und die Flipper ruhen.\n' +
      '„Gemütlich“ ist langsamer und hat fünf Kugeln, „Klassisch“ hat drei. Hörst du auf, geht es später mit derselben Kugelzahl weiter.',
    stand(d) { return [d.spiel ? 'angefangen' : '', d.rekord ? `Rekord ${zahl(d.rekord)}` : ''].filter(Boolean).join(' · ') || 'noch kein Rekord'; },
    starten(feld, ctx) {
      const { $ } = ctx, d = ctx.daten;
      let g = null, art = d.tempo === 1 ? 1 : 0, an = true, laeuft = false, W = 0, H = 0, k = 1, OX = 0, OY = 0, letzte = 0, uhr = 0, tafel = null, meldung = '', meldT = 0, ruetteln = false, stoss = 0, oben = '', unten = '';
      const finger = new Map(), tasten = {};
      const wahl = $('div', { class: 'fr-wahl', role: 'group', 'aria-label': 'Spielart' }, TEMPO.map((t, i) => $('button', { text: t, onclick: () => { if (i !== art) neu(false, i); } })));
      const cv = $('canvas', { class: 'sl-bild', role: 'img', 'aria-label': 'Flippertisch' }), x = cv.getContext('2d'), knR = $('button', { class: 'fl-ruetteln', text: 'Rütteln', onclick: () => { ruetteln = true; } }), kasten = $('div', { class: 'sl-kasten fl-kasten' }, cv, knR);
      feld.append(wahl, kasten);

      const ereignis = (n, w) => {
        if (n === 'text') { meldung = w; meldT = 2.8; return; }
        const T = { qualle: ['plopp', 2], krake: ['treffer', 3], ziel: ['treffer', 5 + (w || 0)], bahn: ['licht', w || 0], schleuder: ['schieben'], flipper: ['drehen'], schuss: ['giessen'], tunnel: ['wasser'], strudel: ['wasser'], auswurf: ['plopp', 1], delfin: ['wasser'], zurueck: ['funkeln'], gross: ['reihe', 2], schatz: ['funkeln'], station: ['reihe', 3], reise: ['fertig'], verloren: ['nein'], kipp: ['nein'], ruetteln: ['schieben'] }[n]; if (T) WsFx.ton(...T);
        if (n === 'ruetteln') stoss = 0.25;
        if (n === 'kugel' || n === 'station') sichern(); // nur an ruhigen Stellen speichern
        if (n === 'ende') ende(w);
      };
      const frisch = stand => F.neu({ gemuetlich: art === 0, ev: ereignis, stand });
      const angefangen = () => g && !g.vorbei && (g.punkte > 0 || g.lage === 'spiel');
      const sichern = () => { d.tempo = art; ctx.merken(angefangen() && g.punkte ? g.sichern() : null); };
      function neu(sofort, a = art) {
        const los = () => { art = a; g = frisch(); meldung = ''; finger.clear(); sichern(); kopf(); malen(); };
        if (sofort || !angefangen()) los(); else ctx.overlay('Neues Spiel?', [$('p', { text: 'Das angefangene Spiel ist dann weg.' })], [['Neues Spiel', los, true], ['Abbrechen', null]]);
      }
      function kopf() {
        const s = g.STATION(), a = `${zahl(g.punkte)} · ${'●'.repeat(Math.min(6, g.kugeln))}`; if (a !== oben) { oben = a; ctx.anzeige(a); }
        const b = d.best && d.best['v' + art], t = g.vorbei ? 'Die Reise ist zu Ende.' : meldT > 0 ? meldung : `${s.name}: ${s.text}${s.n > 1 ? ` (${g.zahl}/${s.n})` : ''}${g.lage === 'start' && !g.punkte && b ? ` · Bestwert ${zahl(b)}` : ''}`; if (t !== unten) { unten = t; ctx.aufgabe(t); }
        [...wahl.children].forEach((e, i) => e.setAttribute('aria-pressed', String(i === art)));
      }
      function ende(p) {
        const mein = g, neuBest = p > 0 && ctx.bestwert('v' + art, p, 'max'); if (p > (d.rekord || 0)) d.rekord = p; sichern();
        setTimeout(() => { if (an && mein === g) ctx.schluss('Die Reise ist zu Ende', [`${zahl(p)} Punkte${neuBest ? ' – neuer Bestwert!' : ` (Bestwert ${zahl(d.best['v' + art])})`}`, `${g.stationen === 1 ? 'Ein Ort' : `${g.stationen} Orte`} erreicht · ${TEMPO[art]}`], [['Neues Spiel', () => neu(true), true], ['Zur Wunderstube', () => Zeitvertreib.sammlung('frei')]]); }, 700);
      }
      const ruhe = () => { finger.clear(); for (const t of Object.keys(tasten)) tasten[t] = false; };
      function eingabe() {
        const l = [...finger.values()], start = g.lage === 'start', e = { L: !start && (l.includes('L') || tasten.L), R: !start && (l.includes('R') || tasten.R), feder: start && (l.some(v => v === 'F') || tasten.F), ruetteln }; ruetteln = false; return e;
      }
      function takt(t) {
        if (!an) return; laeuft = true; const dt = letzte ? Math.min(0.05, (t - letzte) / 1000) : 0; letzte = t;
        if (document.querySelector('.overlay')) ruhe(); else if (W) { uhr += dt; meldT = Math.max(0, meldT - dt); stoss = Math.max(0, stoss - dt); const n = Math.max(1, Math.ceil(dt * 60 - 0.01)); for (let i = 0; i < n && dt; i++) g.schritt(dt / n, eingabe()); kopf(); malen(); }
        requestAnimationFrame(takt);
      }

      // ---------- Zeichnen ----------
      function messen() {
        const b = kasten.clientWidth, h = kasten.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1); if (!b || !h) return; W = b; H = h;
        k = Math.min(W / 384, H / 724); OX = (W - 400 * k) / 2; OY = (H - 720 * k) / 2; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        tafel = document.createElement('canvas'); tafel.width = cv.width; tafel.height = cv.height; const y = tafel.getContext('2d'); y.setTransform(dpr * k, 0, 0, dpr * k, dpr * OX, dpr * OY); y.lineJoin = y.lineCap = 'round'; tafelMalen(y); malen();
      }
      const umriss = y => { y.beginPath(); y.moveTo(18, 716); y.lineTo(18, 190); y.arc(200, 190, 182, Math.PI, 0); y.lineTo(382, 716); y.closePath(); };
      function tafelMalen(y) { // alles, was sich nicht bewegt: Holzrahmen, Meeresgrund, Wände
        const T = g ? g.T : F.tisch(), fl = (c, f, l = 1.6) => { y.beginPath(); f(); y.fillStyle = c; y.fill(); if (l) { y.lineWidth = l; y.strokeStyle = TINTE; y.stroke(); } };
        umriss(y); y.lineWidth = 15; y.strokeStyle = TINTE; y.stroke(); y.lineWidth = 11; y.strokeStyle = '#7a4f2c'; y.stroke(); y.lineWidth = 2; y.strokeStyle = 'rgba(230,190,130,.35)'; y.stroke();
        const v = y.createLinearGradient(0, 8, 0, 716); v.addColorStop(0, '#8fbfb6'); v.addColorStop(0.35, '#4f8f92'); v.addColorStop(0.75, '#2a5a6b'); v.addColorStop(1, '#1b3a4b'); umriss(y); y.fillStyle = v; y.fill(); y.save(); y.clip();
        y.strokeStyle = 'rgba(253,248,234,.16)'; y.lineWidth = 1.2; for (let i = 0; i < 21; i++) { const Y = 30 + i * 34; y.beginPath(); for (let X = 14 + (i % 2) * 24; X < 390; X += 48) { y.moveTo(X, Y); y.quadraticCurveTo(X + 7, Y - 6, X + 14, Y); y.quadraticCurveTo(X + 21, Y - 6, X + 28, Y); } y.stroke(); }
        y.fillStyle = 'rgba(253,248,234,.09)'; for (const [a, b] of [[70, 130], [170, 215], [255, 330]]) { y.beginPath(); y.moveTo(a, 0); y.lineTo(b, 0); y.lineTo(b - 90, 420); y.lineTo(a - 120, 420); y.fill(); } // Lichtstrahlen
        // Meeresgrund: Tang, Korallen, Säulen von Atlantis
        y.globalAlpha = 0.5; for (const [X, h] of [[92, 90], [104, 66], [270, 80], [282, 104], [292, 60]]) { y.beginPath(); y.moveTo(X, 700); for (let i = 1; i <= 5; i++) y.quadraticCurveTo(X + (i % 2 ? 9 : -9), 700 - h * (i - 0.5) / 5, X, 700 - h * i / 5); y.lineWidth = 6; y.strokeStyle = TINTE; y.stroke(); y.lineWidth = 3.4; y.strokeStyle = '#6f9a5c'; y.stroke(); }
        for (const X of [150, 178, 206]) { fl('#b7ab93', () => y.rect(X, 500, 14, 62)); fl('#c9bda3', () => y.rect(X - 4, 493, 22, 8)); } fl('#c9bda3', () => { y.moveTo(138, 493); y.lineTo(185, 468); y.lineTo(232, 493); y.closePath(); }); fl('#a99c80', () => y.rect(140, 562, 90, 9)); y.globalAlpha = 1; y.restore();
        // Schatztruhe (Ziel an der Unterseite), Schleudern
        fl('#6b4a2a', () => { y.moveTo(268, 207); y.lineTo(318, 198); y.lineTo(318, 228); y.lineTo(268, 228); y.closePath(); }); y.strokeStyle = MESSING; y.lineWidth = 2.4; y.beginPath(); y.moveTo(280, 206); y.lineTo(280, 227); y.moveTo(306, 201); y.lineTo(306, 227); y.stroke(); fl(MESSING, () => y.rect(289, 210, 8, 9), 1.2);
        for (const p of [[[72, 505], [72, 566], [106, 588]], [[298, 505], [298, 566], [264, 588]]]) fl('#c8583f', () => { p.forEach(([a, b], i) => (i ? y.lineTo(a, b) : y.moveTo(a, b))); y.closePath(); }, 2);
        // Wände aus Messing
        const linie = (s, dick) => { y.beginPath(); y.moveTo(s.a.x, s.a.y); y.lineTo(s.b.x, s.b.y); y.lineWidth = dick; y.stroke(); }, W0 = T.segs.filter(s => !s.ziel && !s.klappe); y.strokeStyle = TINTE; W0.forEach(s => linie(s, 6.4)); y.strokeStyle = MESSING; W0.forEach(s => linie(s, 3.4)); y.strokeStyle = 'rgba(255,240,190,.7)'; W0.forEach(s => linie(s, 1));
        for (const s of T.segs.filter(s => s.klappe)) { y.strokeStyle = TINTE; linie(s, 4.4); y.strokeStyle = '#e07a4a'; linie(s, 2.2); }
        T.pfosten.forEach(p => fl('#f0cf7c', () => y.arc(p.x, p.y, Math.max(3.6, p.r), 0, 7)));
      }
      const licht = (X, Y, an, farbe, r = 5) => { if (an) { x.globalAlpha = 0.3; x.fillStyle = farbe; x.beginPath(); x.arc(X, Y, r * 2, 0, 7); x.fill(); x.globalAlpha = 1; } x.beginPath(); x.arc(X, Y, r, 0, 7); x.fillStyle = an ? farbe : 'rgba(20,40,52,.55)'; x.fill(); x.lineWidth = 1.2; x.strokeStyle = TINTE; x.stroke(); };
      const form = (c, f, l = 1.8) => { x.beginPath(); f(); x.fillStyle = c; x.fill(); if (l) { x.lineWidth = l; x.strokeStyle = TINTE; x.stroke(); } };
      function delfin(X, Y, s, da) { x.save(); x.translate(X, Y); x.scale(s, 1); x.globalAlpha = da ? 1 : 0.22; form('#8fb4c9', () => { x.moveTo(-9, 11); x.quadraticCurveTo(-9, -8, 5, -11); x.quadraticCurveTo(11, -11, 11, -7); x.quadraticCurveTo(4, -5, 2, 2); x.quadraticCurveTo(0, 8, -9, 11); }, 1.5); form('#6f97b0', () => { x.moveTo(-7, -1); x.lineTo(-12, -6); x.lineTo(-4, -6); x.closePath(); }, 1.2); form('#6f97b0', () => { x.moveTo(-9, 10); x.lineTo(-13, 14); x.lineTo(-4, 14); x.closePath(); }, 1.2); x.fillStyle = TINTE; x.beginPath(); x.arc(5, -7.6, 1.1, 0, 7); x.fill(); x.restore(); }
      function malen() {
        if (!tafel || !g) return; const T = g.T, dpr = cv.width / W, st = g.STATION(), blink = Math.sin(uhr * 7) > 0;
        x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); const sx = stoss && !WsFx.ruhig ? Math.sin(stoss * 60) * 3 : 0; x.drawImage(tafel, sx * dpr, 0); x.setTransform(dpr * k, 0, 0, dpr * k, dpr * (OX + sx), dpr * OY); x.lineJoin = x.lineCap = 'round'; x.textAlign = 'center'; x.textBaseline = 'middle';
        // N E M O
        T.buchstaben.forEach(([X, Y], i) => { licht(X, Y, g.nemo[i], '#ffd95e', 9.5); x.font = 'bold 12px Georgia, serif'; x.fillStyle = g.nemo[i] ? TINTE : '#efe4cc'; x.fillText('NEMO'[i], X, Y + 0.5); });
        // Reiseweg: neun Orte im Bogen, davor die kleine Nautilus
        const ort = i => { const a = Math.PI * (0.94 - i * 0.11); return [185 + Math.cos(a) * 92, 398 + Math.sin(a) * 62]; };
        x.strokeStyle = 'rgba(239,228,204,.55)'; x.lineWidth = 1.6; x.setLineDash([2, 5]); x.beginPath(); for (let i = 0; i < 9; i++) x.lineTo(...ort(i)); x.stroke(); x.setLineDash([]); for (let i = 0; i < 9; i++) licht(...ort(i), i < g.station || (i === g.station && blink), i < g.station ? '#e3b740' : '#fff3c4', 5);
        { const [X, Y] = ort(g.station); x.save(); x.translate(X, Y + 17); form('#5f7f8c', () => { x.moveTo(-15, 0); x.quadraticCurveTo(-7, -6, 6, -5); x.lineTo(15, 0); x.lineTo(6, 5); x.quadraticCurveTo(-7, 6, -15, 0); }, 1.5); form('#5f7f8c', () => x.rect(-4, -9, 7, 4), 1.3); form('#5f7f8c', () => { x.moveTo(-13, 0); x.lineTo(-18, -5); x.lineTo(-18, 5); x.closePath(); }, 1.3); form('#ffd95e', () => x.arc(4, 0, 1.8, 0, 7), 1); x.restore(); }
        // Strudel
        x.save(); x.translate(...T.strudel); x.rotate(uhr * (g.strudel ? 3.2 : 0.4)); x.globalAlpha = g.strudel ? 1 : 0.3; if (g.strudel) form('#123140', () => x.arc(0, 0, 14, 0, 7), 0); x.strokeStyle = g.strudel ? '#d6f3ee' : '#efe4cc'; x.lineWidth = 2; for (let a = 0; a < 3; a++) { x.rotate(Math.PI * 2 / 3); x.beginPath(); for (let i = 0; i <= 12; i++) x.lineTo(Math.cos(i * 0.3) * (2 + i * 1.15), Math.sin(i * 0.3) * (2 + i * 1.15)); x.stroke(); } x.restore();
        // Pfeile zeigen, wohin es für den nächsten Ort geht
        const pfeil = (X, Y, a = 0) => { if (!blink) return; x.save(); x.translate(X, Y); x.rotate(a); form('#ffd95e', () => { x.moveTo(0, -9); x.lineTo(8, 5); x.lineTo(-8, 5); x.closePath(); }, 1.6); x.restore(); };
        if (st.art === 'stroemung') pfeil(35, 350); if (st.art === 'tunnel') pfeil(335, 350); if (st.art === 'truhe') pfeil(292, 246); if (st.art === 'muschel') pfeil(g.delfin[0] && g.delfin[1] ? 82 : 80, g.delfin[0] && g.delfin[1] ? 275 : 232, -Math.PI / 2); if (st.art === 'nemo') pfeil(180, 108); if (st.art === 'krake') pfeil(185, 338); if (st.art === 'qualle') pfeil(248, 178, -0.7); if (st.art === 'strudel') pfeil(185, 420);
        x.fillStyle = 'rgba(18,40,52,.6)'; x.beginPath(); x.rect(320, 193, 30, 40); x.fill(); // dunkler Tunnel
        // Muscheln
        T.segs.forEach(s => { if (s.ziel !== 'muschel') return; const Y = (s.a.y + s.b.y) / 2, auf = g.muschel[s.i]; x.save(); x.translate(56, Y); if (!auf && blink && (!g.delfin[0] || !g.delfin[1])) { x.globalAlpha = 0.5; x.fillStyle = '#fff3c4'; x.beginPath(); x.arc(2, 0, 16, 0, 7); x.fill(); x.globalAlpha = 1; } if (auf) { x.globalAlpha = 0.55; form('#fdf8ea', () => x.arc(2, 0, 3.6, 0, 7), 1.2); } else { form('#e7b7a6', () => { x.moveTo(-4, -11); x.quadraticCurveTo(11, -9, 9, 0); x.quadraticCurveTo(11, 9, -4, 11); x.closePath(); }, 1.6); x.lineWidth = 1; x.beginPath(); for (const q of [-6, 0, 6]) { x.moveTo(-3, q * 0.6); x.lineTo(8, q); } x.stroke(); } x.restore(); });
        for (let i = 0; i < 3; i++) licht(279 + i * 13, 237, g.truhe > i, '#ffd95e', 3);
        // Quallen
        T.quallen.forEach((q, i) => { const p = WsFx.ruhig ? 0 : Math.sin(uhr * 2.4 + i * 2) * 1.6, r = q.r + (q.blitz ? 3 : 0); x.save(); x.translate(q.x, q.y); x.strokeStyle = 'rgba(253,240,250,.75)'; x.lineWidth = 2; for (const a of [-9, -3, 3, 9]) { x.beginPath(); x.moveTo(a, r * 0.4); x.quadraticCurveTo(a + p * 3, r + 4, a - p * 2, r + 11); x.stroke(); } form(q.blitz ? '#fff3f8' : ['#d98fb0', '#b79ad0', '#e0a08a'][i], () => { x.arc(0, 0, r, Math.PI * 0.92, Math.PI * 0.08); for (let a = 3; a >= -3; a--) x.quadraticCurveTo((a * 2 + 1) * r / 7, r * 0.55 + p, a * 2 * r / 7, r * 0.3); x.closePath(); }, 2.2); form('rgba(255,255,255,.55)', () => x.ellipse(-r * 0.35, -r * 0.45, r * 0.24, r * 0.14, -0.6, 0, 7), 0); x.fillStyle = TINTE; x.beginPath(); x.arc(-4.5, -1, 1.7, 0, 7); x.arc(4.5, -1, 1.7, 0, 7); x.fill(); x.restore(); });
        // Krake: so viele Arme, wie noch zu vertreiben sind
        { const q = T.krake; x.save(); x.translate(q.x, q.y); for (let i = 0; i < g.arme; i++) { const a = Math.PI * (0.02 + i * 0.137), w = WsFx.ruhig ? 0 : Math.sin(uhr * 2 + i) * 5; for (const [c, l] of [[TINTE, 9], ['#a5563f', 5.4]]) { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); x.moveTo(Math.cos(a) * 18, Math.sin(a) * 16); x.quadraticCurveTo(Math.cos(a) * 32 + w, Math.sin(a) * 28, Math.cos(a) * 38 - w, Math.sin(a) * 35 + 3); x.stroke(); } } form(q.blitz ? '#f0a184' : '#b8624a', () => x.ellipse(0, -3, q.r, q.r + 1, 0, 0, 7), 2.4); for (const s of [-1, 1]) { form('#fff6d8', () => x.ellipse(s * 9, -3, 5.6, 6.4, 0, 0, 7), 1.6); x.fillStyle = TINTE; x.beginPath(); if (q.blitz) x.rect(s * 9 - 4, -3.8, 8, 1.8); else x.arc(s * 9 + (g.kugel ? Math.sign(g.kugel.x - q.x) * 1.6 : 0), -2, 2.4, 0, 7); x.fill(); } form('#8c4634', () => x.arc(-8, -17, 2.2, 0, 7), 0); form('#8c4634', () => x.arc(5, -19, 2.8, 0, 7), 0); x.restore(); }
        T.delfin.forEach(([X, Y], i) => { if (g.delfinT[i] > 0) { x.globalAlpha = Math.min(1, g.delfinT[i]) * 0.6; x.fillStyle = '#d6f3ee'; x.beginPath(); x.arc(X, Y, 22 - g.delfinT[i] * 4, 0, 7); x.fill(); x.globalAlpha = 1; } delfin(X, Y, i ? -1 : 1, g.delfin[i]); });
        if (!g.delfin[0] || !g.delfin[1]) { // Schild neben den Muscheln: so viele fehlen noch, bis ein Delfin zurückkommt
          x.save(); x.translate(99, 274); form('#efe4cc', () => { x.moveTo(-16, -20); x.lineTo(16, -20); x.lineTo(16, 20); x.lineTo(-16, 20); x.lineTo(-16, 6); x.lineTo(-25, 0); x.lineTo(-16, -6); x.closePath(); }, 1.8); x.restore();
          delfin(99, 267, 1, true); for (let i = 0; i < 2; i++) licht(92 + i * 14, 286, g.futter > i, '#e88f74', 4);
        }
        for (let i = 0; i < 4; i++) licht(161 + i * 16, 590, g.faktor > i + 1, '#f0a184', 5); if (g.faktor > 1) { x.font = 'bold 15px Georgia, serif'; x.fillStyle = '#fff3c4'; x.fillText('× ' + g.faktor, 185, 608); } if (g.schutz > 0 && blink) licht(185, 700, true, '#8fd1a8', 4);
        // Flipper aus Messing
        T.flipper.forEach(f => { const dx = f.s * Math.cos(f.a), dy = Math.sin(f.a), tx = f.px + dx * f.L, ty = f.py + dy * f.L, a = Math.atan2(dy, dx); form(g.kipp ? '#8f8a7c' : MESSING, () => { x.arc(f.px, f.py, f.r0, a + Math.PI / 2, a - Math.PI / 2); x.arc(tx, ty, f.r1, a - Math.PI / 2, a + Math.PI / 2); x.closePath(); }, 2.2); form('#8c3b2f', () => x.arc(f.px, f.py, 4, 0, 7), 1.4); });
        // Feder mit Kraftanzeige
        const p = g.lage === 'start' ? g.feder : 0; x.strokeStyle = TINTE; x.lineWidth = 4.6; const feder = () => { x.beginPath(); for (let i = 0; i <= 6; i++) x.lineTo(i % 2 ? 360 : 374, 703 + p * 7 + i * (13 - p * 7) / 6); x.stroke(); }; feder(); x.strokeStyle = '#d8d2c2'; x.lineWidth = 2.2; feder();
        if (g.lage === 'start') { form('rgba(20,40,52,.75)', () => x.rect(361, 520, 12, 130), 1.5); form('#7fae74', () => x.rect(361, 650 - 130 * 0.84, 12, 130 * 0.16), 0); form(p >= 0.68 && p <= 0.84 ? '#d9f0c8' : '#ffd95e', () => x.rect(363.5, 650 - 130 * p, 7, 130 * p), 0); if (!p) { x.font = 'bold 15px Georgia, serif'; x.fillStyle = '#fff3c4'; x.fillText('Halten und loslassen', 185, 545); } }
        const b = g.kugel; if (b && !(g.halt && (g.halt.art === 'strudel' ? g.halt.t > 0.35 : g.halt.t > 0.12 && g.halt.t < 1))) { const v = x.createRadialGradient(b.x - 3, b.y - 3.4, 0.6, b.x, b.y, 9); v.addColorStop(0, '#fffdf4'); v.addColorStop(0.55, '#ddd6c8'); v.addColorStop(1, '#8f8a86'); x.beginPath(); x.arc(b.x, b.y, 9, 0, 7); x.fillStyle = v; x.fill(); x.lineWidth = 1.8; x.strokeStyle = TINTE; x.stroke(); }
      }

      kasten.addEventListener('pointerdown', e => { if (e.target === knR) return; e.preventDefault(); if (document.querySelector('.overlay')) return; const r = kasten.getBoundingClientRect(); finger.set(e.pointerId, g.lage === 'start' ? 'F' : e.clientX - r.left < r.width / 2 ? 'L' : 'R'); try { kasten.setPointerCapture(e.pointerId); } catch (_) { /* schon weg */ } });
      const los = e => finger.delete(e.pointerId); kasten.addEventListener('pointerup', los); kasten.addEventListener('pointercancel', los);
      const taste = e => { const t = { ArrowLeft: 'L', y: 'L', Y: 'L', ArrowRight: 'R', '-': 'R', ' ': 'F', ArrowDown: 'F' }[e.key]; if (e.key === 'ArrowUp' && e.type === 'keydown' && !e.repeat) { ruetteln = true; e.preventDefault(); } if (!t || (e.key === ' ' && e.target.closest && e.target.closest('button'))) return; e.preventDefault(); tasten[t] = e.type === 'keydown'; };
      const versteckt = () => { ruhe(); letzte = 0; if (document.hidden && g) sichern(); };
      document.addEventListener('keydown', taste); document.addEventListener('keyup', taste); document.addEventListener('visibilitychange', versteckt);
      const waechter = window.ResizeObserver ? new ResizeObserver(messen) : null; if (waechter) waechter.observe(kasten); else window.addEventListener('resize', messen);
      if (d.spiel && (d.spiel.r === 0 || d.spiel.r === 1)) art = d.spiel.r ? 0 : 1;
      g = frisch(d.spiel); messen(); kopf(); requestAnimationFrame(takt);
      return {
        neu,
        stopp() { if (!an) return; sichern(); an = false; document.removeEventListener('keydown', taste); document.removeEventListener('keyup', taste); document.removeEventListener('visibilitychange', versteckt); if (waechter) waechter.disconnect(); else window.removeEventListener('resize', messen); },
        _test: { get g() { return g; }, malen, kopf, setze(s) { g = frisch(s); return g.geladen; } }
      };
    }
  });
})();
