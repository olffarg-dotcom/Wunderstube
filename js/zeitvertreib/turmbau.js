/* Wunderstube, Spiele ohne Punkte: Turmbau †. Fallspiel (Wunsch Florian 30.12.2026, Vorbild „Blöcke“ aus seiner App Wohlzeit).
   RECHTLICH bewusst eigenständig: Spielideen sind frei, aber Name, Aussehen und Aufbau eines bekannten Fallspiels sind geschützt
   (Marke; US-Urteil Tetris Holding gegen Xio 2012: Steine aus vier Quadraten, Feld 10 × 20, Schattenstein, Vorschau, Farbwechsel beim Festsetzen, volles Feld am Ende).
   Deshalb hier: Bausteine aus 2, 3 und 5 Feldern als behauene Werkstücke, Feld 9 × 15, Baukran, Senklot, ein Turm wächst neben der Baustelle. Beim Ändern dabei bleiben. */
(function () {
  'use strict';
  const TEMPO = [['Gemütlich', 1.1], ['Mittel', 0.7], ['Flott', 0.42], ['Steigend', 0.9]], B = 9, H = 15, TINTE = '#2a2118';
  const STEINE = [ // Felder, Häufigkeit, Farbe, Körnung
    { f: [[0, 0], [1, 0]], h: 2, c: '#b98a55', art: 'holz' }, { f: [[0, 0], [1, 0], [2, 0]], h: 3, c: '#a9713f', art: 'holz' },
    { f: [[0, 0], [0, 1], [1, 1]], h: 4, c: '#b7ab93', art: 'stein' }, { f: [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]], h: 2, c: '#a5563f', art: 'ziegel' },
    { f: [[0, 0], [1, 0], [0, 1], [1, 1], [1, 2]], h: 2, c: '#8c6a5a', art: 'ziegel' }, { f: [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]], h: 1.5, c: '#7f8f98', art: 'stein' },
    { f: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], h: 1.5, c: '#8f9a6d', art: 'stein' }];
  const lagen = n => `${n} ${n === 1 ? 'Lage' : 'Lagen'}`;
  const drehe = f => { const h = Math.max(...f.map(c => c[1])); return f.map(([a, b]) => [h - b, a]); };

  Zeitvertreib.registrieren({
    id: 'turmbau', titel: 'Turmbau', sym: '🏰', art: 'frei',
    kurz: 'Der Kran lässt Bausteine herab, Lage für Lage wächst der Turm',
    regeln: 'Der Kran lässt Balken und Steine herab. Wisch nach links oder rechts, um sie zu verschieben, und tippe, um sie zu drehen.\n' +
      'Zieh nach unten, um schneller abzulassen. Ein kurzer Wisch nach unten lässt den Stein fallen. Die Knöpfe tun dasselbe.\n' +
      'Ist eine Reihe lückenlos, wird sie zu einer Lage des Turms, der daneben wächst.\n' +
      'Reicht die Baustelle bis zum Kran hinauf, ist der Bau beendet. Bei „Steigend“ arbeitet der Kran alle fünf Lagen schneller.\n' +
      'Für jede Geschwindigkeit wird dein höchster Turm gespeichert. Du kannst jederzeit aufhören und später weiterbauen.',
    stand(d) { return [d.spiel ? 'angefangen' : '', d.rekord ? `Höchster Turm: ${lagen(d.rekord)}` : ''].filter(Boolean).join(' · ') || 'noch kein Turm'; },
    starten(feld, ctx) {
      const { $ } = ctx, d = ctx.daten;
      let G = null, an = true, laeuft = false, ende = false, tempo = TEMPO[d.tempo] ? d.tempo : 0, zeit = 0, letzte = 0, W = 0, HH = 0, Z = 20, OX = 0, OY = 0, blitz = null, uhr = 0;
      const wahl = $('div', { class: 'fr-wahl', role: 'group', 'aria-label': 'Geschwindigkeit' }, TEMPO.map(([t], i) => $('button', { text: t, onclick: () => { if (i !== tempo) neu(false, i); } })));
      const cv = $('canvas', { class: 'sl-bild', role: 'img', 'aria-label': 'Baustelle mit Kran, daneben der Turm' }), x = cv.getContext('2d'), kasten = $('div', { class: 'sl-kasten' }, cv);
      const KNOPF = [['◀', 'nach links', () => schieben(-1)], ['⟳', 'drehen', () => drehen()], ['▼', 'fallen lassen', () => fallen()], ['▶', 'nach rechts', () => schieben(1)]];
      feld.append(wahl, kasten, $('div', { class: 'sl-pfeile' }, KNOPF.map(([t, l, f]) => { const b = $('button', { 'aria-label': l, text: t }); b.addEventListener('pointerdown', e => { e.preventDefault(); f(); }); b.addEventListener('click', e => { if (!e.detail) f(); }); return b; })));

      // Feld: 0 leer, sonst Nummer des Bausteins × 8 + Art + 1 (Nummer nur, um die Umrisse zusammenhängend zu zeichnen)
      const frisch = () => { const g = { g: new Array(B * H).fill(0), n: 0, nr: 0, p: null }; return g; };
      const passt = (f, px, py) => f.every(([a, b]) => { const X = px + a, Y = py + b; return X >= 0 && X < B && Y < H && (Y < 0 || !G.g[Y * B + X]); });
      function naechster() {
        let r = Math.random() * STEINE.reduce((s, t) => s + t.h, 0), a = 0; while (r > STEINE[a].h && a < STEINE.length - 1) r -= STEINE[a++].h;
        let f = STEINE[a].f; for (let i = Math.floor(Math.random() * 4); i; i--) f = drehe(f);
        if (Math.max(...f.map(c => c[1])) > 1) f = drehe(f); // liegend anliefern
        G.nr = (G.nr + 1) % 1000; G.p = { a, f, x: Math.floor((B - Math.max(...f.map(c => c[0])) - 1) / 2), y: 0 }; zeit = 0;
        if (!passt(G.p.f, G.p.x, 0)) { vorbei(); return false; } return true;
      }
      // Gespeichert: { t Tempo, g [135 Zahlen], n Lagen, nr, p [Art, x, y, Felder] }
      const sichern = () => { d.tempo = tempo; ctx.merken(!ende && G.p && (G.n || G.g.some(Boolean)) ? { t: tempo, g: G.g, n: G.n, nr: G.nr, p: [G.p.a, G.p.x, G.p.y, G.p.f] } : null); };
      function laden(s) {
        const ganz = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
        if (!s || !TEMPO[s.t] || !Array.isArray(s.g) || s.g.length !== B * H || !s.g.every(v => ganz(v, 0, 8007) && (!v || (v - 1) % 8 < STEINE.length)) || !Array.isArray(s.p) || !STEINE[s.p[0]] || !ganz(s.p[1], -2, B) || !ganz(s.p[2], -3, H)) return false;
        let f = STEINE[s.p[0]].f, ok = false; const soll = JSON.stringify(s.p[3]); for (let i = 0; i < 4; i++) { if (JSON.stringify(f) === soll) { ok = true; break; } f = drehe(f); }
        if (!ok) return false;
        const alt = G; G = { g: s.g.slice(), n: Math.max(0, s.n | 0), nr: ganz(s.nr, 0, 999) ? s.nr : 0, p: { a: s.p[0], x: s.p[1], y: s.p[2], f } };
        if (!passt(f, G.p.x, G.p.y)) { G = alt; return false; } tempo = s.t; return true;
      }
      function neu(sofort, t = tempo) {
        const los = () => { tempo = t; ende = laeuft = false; blitz = null; G = frisch(); naechster(); sichern(); kopf(); malen(); };
        if (sofort || ende || !(G.n || G.g.some(Boolean))) los(); else ctx.overlay('Neuer Turm?', [$('p', { text: 'Der angefangene Turm ist dann weg.' })], [['Neuer Turm', los, true], ['Abbrechen', null]]);
      }
      function kopf() {
        ctx.anzeige(lagen(G.n)); const b = d.best && d.best['v' + tempo];
        ctx.aufgabe((ende ? 'Der Bau ist beendet.' : laeuft ? 'Reihen lückenlos füllen.' : 'Tippen oder wischen, dann arbeitet der Kran.') + (b ? ` Höchster Turm ${b}` : ''));
        [...wahl.children].forEach((e, i) => e.setAttribute('aria-pressed', String(i === tempo)));
      }
      const dauer = () => (tempo === 3 ? Math.max(0.12, 0.9 * Math.pow(0.88, Math.floor(G.n / 5))) : TEMPO[tempo][1]);
      function bereit() { // startet beim ersten Eingriff; false = gerade nicht bedienbar
        if (!an || ende || blitz || !G || !G.p || document.querySelector('.overlay')) return false;
        if (!laeuft) { laeuft = true; letzte = 0; kopf(); requestAnimationFrame(takt); } return true;
      }
      function schieben(dx) { if (bereit() && passt(G.p.f, G.p.x + dx, G.p.y)) { G.p.x += dx; WsFx.ton('schieben'); malen(); return true; } return false; }
      function drehen() {
        if (!bereit()) return; const p = G.p, f = drehe(p.f), m = l => (Math.max(...l.map(c => c[0])) + 1) / 2, vor = Math.round(m(p.f) - m(f));
        for (const dy of [0, -1]) for (const dx of [0, -1, 1, -2, 2]) if (passt(f, p.x + vor + dx, p.y + dy)) { p.f = f; p.x += vor + dx; p.y += dy; WsFx.ton('drehen'); malen(); return; }
      }
      function tiefer() { if (passt(G.p.f, G.p.x, G.p.y + 1)) { G.p.y++; return true; } setzen(); return false; }
      function fallen() { if (!bereit()) return; while (passt(G.p.f, G.p.x, G.p.y + 1)) G.p.y++; setzen(); malen(); }
      function setzen() {
        const p = G.p; if (p.f.some(([, b]) => p.y + b < 0)) return vorbei();
        p.f.forEach(([a, b]) => { G.g[(p.y + b) * B + p.x + a] = G.nr * 8 + p.a + 1; }); G.p = null; zeit = 0;
        const voll = []; for (let y = 0; y < H; y++) if (G.g.slice(y * B, y * B + B).every(Boolean)) voll.push(y);
        if (!voll.length) { WsFx.ton('einrasten'); naechster(); if (!ende) sichern(); return; }
        G.n += voll.length; WsFx.ton('reihe', voll.length); blitz = { voll, t: 0 }; kopf();
      }
      function raeumen() {
        for (const y of blitz.voll) { G.g.splice(y * B, B); G.g.unshift(...new Array(B).fill(0)); }
        const r = cv.getBoundingClientRect(); WsFx.funken(r.left + OX + B * Z + 26, r.top + OY + Math.max(20, H * Z - Math.min(G.n, 30) * 9 - 40), '#e3b740', 8, 28); blitz = null; naechster(); if (!ende) sichern();
      }
      function vorbei() {
        laeuft = false; ende = true; G.p = null; WsFx.ton('nein'); const n = G.n, g = G, neuBest = n > 0 && ctx.bestwert('v' + tempo, n, 'max'); if (n > (d.rekord || 0)) d.rekord = n; sichern(); kopf(); malen();
        setTimeout(() => { if (an && g === G) ctx.schluss('Der Turm ist fertig', [`${lagen(n)} hoch${neuBest ? ' – neuer Bestwert!' : d.best && d.best['v' + tempo] ? ` (Bestwert ${d.best['v' + tempo]})` : ''}`, `Tempo: ${TEMPO[tempo][0]}`], [['Neuer Turm', () => neu(true), true], ['Zur Wunderstube', () => Zeitvertreib.sammlung('frei')]]); }, WsFx.ruhig ? 250 : 900);
      }
      function takt(t) {
        if (!an || !laeuft) return;
        const dt = letzte ? Math.min(0.1, (t - letzte) / 1000) : 0; letzte = t;
        if (!document.querySelector('.overlay')) { uhr += dt; if (blitz) { blitz.t += dt; if (blitz.t > (WsFx.ruhig ? 0.12 : 0.34)) raeumen(); } else { zeit += dt; if (zeit >= dauer()) { zeit = 0; tiefer(); } } malen(); }
        if (laeuft) requestAnimationFrame(takt);
      }

      // ---------- Zeichnen ----------
      function messen() {
        const b = kasten.clientWidth, h = kasten.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1); if (!b || !h) return;
        W = b; HH = h; Z = Math.floor(Math.min((W - 8) / (B + 2.1), (HH - 6) / (H + 1.3))); OX = Math.round((W - Z * (B + 2.1)) / 2); OY = Math.round((HH - Z * (H + 1.3)) / 2 + Z * 1.3);
        cv.width = Math.round(W * dpr); cv.height = Math.round(HH * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.lineJoin = x.lineCap = 'round';
        if (!G && !laden(d.spiel)) { G = frisch(); naechster(); } kopf(); malen();
      }
      // Ein Werkstück als Ganzes: Fläche ohne Fugen, Umriss nur außen, dazu Maserung oder Meißelspuren
      function stueck(zellen, a, px, py) {
        const s = STEINE[a], da = new Set(zellen.map(c => c.join())), e = Z * 0.07; x.fillStyle = s.c;
        for (const [X, Y] of zellen) { const l = da.has(`${X - 1},${Y}`), r = da.has(`${X + 1},${Y}`), o = da.has(`${X},${Y - 1}`), u = da.has(`${X},${Y + 1}`); x.fillRect(px + X * Z + (l ? -0.5 : e), py + Y * Z + (o ? -0.5 : e), Z + (l ? 0.5 : -e) + (r ? 0.5 : -e), Z + (o ? 0.5 : -e) + (u ? 0.5 : -e)); }
        x.lineWidth = Math.max(1, Z * 0.045); x.strokeStyle = 'rgba(42,33,24,.35)'; x.beginPath();
        for (const [X, Y] of zellen) { const u = px + X * Z, v = py + Y * Z, r = da.has(`${X + 1},${Y}`);
          if (s.art === 'holz') { x.moveTo(u + Z * 0.2, v + Z * 0.36); x.quadraticCurveTo(u + Z * 0.5, v + Z * 0.26, u + Z * (r ? 1 : 0.8), v + Z * 0.36); x.moveTo(u + Z * 0.25, v + Z * 0.68); x.lineTo(u + Z * (r ? 1 : 0.75), v + Z * 0.66); }
          else if (s.art === 'ziegel') { x.moveTo(u + Z * (da.has(`${X - 1},${Y}`) ? 0 : 0.12), v + Z * 0.5); x.lineTo(u + Z * (r ? 1 : 0.88), v + Z * 0.5); x.moveTo(u + Z * 0.5, v + Z * 0.14); x.lineTo(u + Z * 0.5, v + Z * 0.5); }
          else { x.moveTo(u + Z * 0.28, v + Z * 0.3); x.lineTo(u + Z * 0.42, v + Z * 0.38); x.moveTo(u + Z * 0.6, v + Z * 0.62); x.lineTo(u + Z * 0.72, v + Z * 0.56); x.moveTo(u + Z * 0.3, v + Z * 0.74); x.lineTo(u + Z * 0.38, v + Z * 0.7); } }
        x.stroke(); x.strokeStyle = TINTE; x.lineWidth = Math.max(1.4, Z * 0.075); x.beginPath();
        for (const [X, Y] of zellen) { const L = da.has(`${X - 1},${Y}`), Rr = da.has(`${X + 1},${Y}`), O = da.has(`${X},${Y - 1}`), U = da.has(`${X},${Y + 1}`), l = px + X * Z + (L ? 0 : e), r = px + X * Z + Z - (Rr ? 0 : e), o = py + Y * Z + (O ? 0 : e), u = py + Y * Z + Z - (U ? 0 : e);
          if (!O) { x.moveTo(l, o); x.lineTo(r, o); } if (!U) { x.moveTo(l, u); x.lineTo(r, u); } if (!L) { x.moveTo(l, o); x.lineTo(l, u); } if (!Rr) { x.moveTo(r, o); x.lineTo(r, u); }
          // Innenecken schließen
          if (O && L && !da.has(`${X - 1},${Y - 1}`)) { x.moveTo(l, o + e); x.lineTo(l + e, o + e); x.lineTo(l + e, o); } if (O && Rr && !da.has(`${X + 1},${Y - 1}`)) { x.moveTo(r, o + e); x.lineTo(r - e, o + e); x.lineTo(r - e, o); }
          if (U && L && !da.has(`${X - 1},${Y + 1}`)) { x.moveTo(l, u - e); x.lineTo(l + e, u - e); x.lineTo(l + e, u); } if (U && Rr && !da.has(`${X + 1},${Y + 1}`)) { x.moveTo(r, u - e); x.lineTo(r - e, u - e); x.lineTo(r - e, u); } }
        x.stroke();
      }
      function turm(px, breite) { // rechts neben der Baustelle: je Lage ein Mauerstreifen, oben das Dach; ist er zu hoch, sieht man die Spitze
        const l = Math.max(5, Z * 0.36), boden = OY + H * Z, platz = Math.floor((H * Z - breite * 1.3) / l), n = Math.min(G.n, platz), mitte = px + breite / 2, b = breite * 0.72;
        x.strokeStyle = TINTE; x.lineWidth = 1.2;
        for (let i = 0; i < n; i++) { const echt = G.n - n + i, Y = boden - (i + 1) * l; x.fillStyle = echt % 10 === 9 ? '#a5563f' : echt % 2 ? '#b7ab93' : '#c9bda3'; x.fillRect(mitte - b / 2, Y, b, l); x.strokeRect(mitte - b / 2, Y, b, l); x.beginPath(); const v = echt % 2 ? 0.33 : 0.6; x.moveTo(mitte - b / 2 + b * v, Y); x.lineTo(mitte - b / 2 + b * v, Y + l); x.stroke(); if (echt % 8 === 5) { x.fillStyle = '#4a3222'; x.beginPath(); x.arc(mitte, Y + l * 0.2, l * 0.42, Math.PI, 0); x.rect(mitte - l * 0.42, Y + l * 0.2, l * 0.84, l * 0.9); x.fill(); } }
        const o = boden - n * l; x.lineWidth = 1.5; if (!G.n) { x.fillStyle = '#8f8069'; x.fillRect(mitte - b / 2, boden - 4, b, 4); return; }
        x.fillStyle = '#7a3f3a'; x.beginPath(); x.moveTo(mitte - b * 0.62, o); x.lineTo(mitte, o - breite * 0.75); x.lineTo(mitte + b * 0.62, o); x.closePath(); x.fill(); x.stroke();
        const s = o - breite * 0.75; x.beginPath(); x.moveTo(mitte, s); x.lineTo(mitte, s - breite * 0.35); x.stroke(); x.fillStyle = '#e3b740'; x.beginPath(); x.moveTo(mitte, s - breite * 0.35); x.lineTo(mitte + breite * 0.34, s - breite * 0.24); x.lineTo(mitte, s - breite * 0.13); x.closePath(); x.fill(); x.stroke();
      }
      function malen() {
        if (!G || !W) return;
        const BW = B * Z, T = H * Z; x.clearRect(0, 0, W, HH);
        const h = x.createLinearGradient(0, OY - Z, 0, OY + T); h.addColorStop(0, '#d5dfd6'); h.addColorStop(1, '#efe0bb'); x.fillStyle = h; x.fillRect(OX, OY - Z * 1.3, BW + Z * 2.1, T + Z * 1.3);
        x.strokeStyle = 'rgba(120,80,40,.16)'; x.lineWidth = 1; x.beginPath(); for (let i = 1; i < B; i++) { x.moveTo(OX + i * Z, OY); x.lineTo(OX + i * Z, OY + T); } x.stroke();
        turm(OX + BW + Z * 0.25, Z * 1.7);
        // Gerüst links und rechts, oben der Kranbalken
        x.strokeStyle = TINTE; x.lineWidth = 1.5; x.fillStyle = '#8a5a32'; for (const X of [OX - 3, OX + BW - 2]) { x.fillRect(X, OY - Z * 0.5, 5, T + Z * 0.5); x.strokeRect(X, OY - Z * 0.5, 5, T + Z * 0.5); } x.fillRect(OX - 3, OY - Z * 1.05, BW + 6, Z * 0.36); x.strokeRect(OX - 3, OY - Z * 1.05, BW + 6, Z * 0.36);
        x.strokeStyle = TINTE; x.lineWidth = 2; x.strokeRect(OX, OY - Z * 1.3, BW + Z * 2.1, T + Z * 1.3);
        const gruppen = new Map(); G.g.forEach((v, i) => { if (v) { if (!gruppen.has(v)) gruppen.set(v, []); gruppen.get(v).push([i % B, Math.floor(i / B)]); } }); gruppen.forEach((z, v) => stueck(z, (v - 1) % 8, OX, OY));
        if (blitz) { x.fillStyle = `rgba(255,240,190,${0.35 + 0.45 * Math.sin(Math.min(1, blitz.t / 0.3) * Math.PI)})`; blitz.voll.forEach(y => x.fillRect(OX + 2, OY + y * Z, BW - 4, Z)); }
        const p = G.p; if (!p) return;
        const oben = Math.min(...p.f.map(c => c[1])), l = Math.min(...p.f.map(c => c[0])), r = Math.max(...p.f.map(c => c[0])) + 1, mitte = OX + (p.x + (l + r) / 2) * Z, tauY = OY + (p.y + oben) * Z;
        x.save(); x.beginPath(); x.rect(OX, OY - Z * 1.3, BW, T + Z * 1.3); x.clip();
        x.strokeStyle = 'rgba(140,60,40,.5)'; x.lineWidth = 1.4; x.setLineDash([4, 5]); x.beginPath(); for (const X of [l, r]) { const U = OX + (p.x + X) * Z, sp = p.x + (X === l ? l : r - 1), un = p.y + Math.max(...p.f.filter(c => c[0] === (X === l ? l : r - 1)).map(c => c[1])) + 1; let y = un; while (y < H && !G.g[y * B + sp]) y++; x.moveTo(U + (X === l ? 2 : -2), OY + un * Z); x.lineTo(U + (X === l ? 2 : -2), OY + y * Z); } x.stroke(); x.setLineDash([]); // Senklote zeigen, wo die Kanten auftreffen
        x.strokeStyle = TINTE; x.lineWidth = 2; x.fillStyle = '#6b4a2a'; x.beginPath(); x.arc(mitte, OY - Z * 0.68, Z * 0.24, 0, 7); x.fill(); x.stroke(); x.lineWidth = 1.6; x.beginPath(); x.moveTo(mitte, OY - Z * 0.46); x.lineTo(mitte, tauY - Z * 0.34); if (tauY > OY - Z * 0.2) { x.moveTo(mitte, tauY - Z * 0.34); x.lineTo(mitte - Z * 0.36, tauY + 1); x.moveTo(mitte, tauY - Z * 0.34); x.lineTo(mitte + Z * 0.36, tauY + 1); } x.stroke();
        stueck(p.f.map(([a, b]) => [p.x + a, p.y + b]), p.a, OX, OY); x.restore();
      }

      // Wischen: waagrecht Feld für Feld, senkrecht ablassen; kurzer Wisch nach unten = fallen; Tippen = drehen
      let w = null;
      kasten.addEventListener('pointerdown', e => { e.preventDefault(); w = { x: e.clientX, y: e.clientY, n: 0, art: '', t: performance.now(), weit: 0, nr: G.nr }; try { kasten.setPointerCapture(e.pointerId); } catch (_) { /* schon weg */ } });
      kasten.addEventListener('pointermove', e => {
        if (!w) return; const dx = e.clientX - w.x, dy = e.clientY - w.y, s = Math.max(18, Z * 0.9); w.weit = Math.max(w.weit, Math.hypot(dx, dy));
        if (!w.art) { if (Math.abs(dx) > s * 0.6 && Math.abs(dx) >= Math.abs(dy)) w.art = 'h'; else if (dy > s * 0.6 && dy > Math.abs(dx)) w.art = 'v'; else return; }
        if (w.art === 'h') { const n = Math.trunc(dx / s); while (w.n < n) { schieben(1); w.n++; } while (w.n > n) { schieben(-1); w.n--; } }
        else if (performance.now() - w.t > 200) { const n = Math.trunc(dy / s); while (w && w.n < n && bereit() && G.nr === w.nr) { zeit = 0; w.n++; if (!tiefer()) { w = null; } } malen(); }
      });
      kasten.addEventListener('pointerup', e => { if (!w) return; const dy = e.clientY - w.y, dt = performance.now() - w.t, a = w; w = null; if (a.art === 'v' && dt <= 260 && dy > 30 && a.nr === G.nr) fallen(); else if (!a.art && a.weit < 14) drehen(); });
      kasten.addEventListener('pointercancel', () => { w = null; });
      const taste = e => { const f = { ArrowLeft: KNOPF[0][2], ArrowUp: KNOPF[1][2], ArrowDown: KNOPF[2][2], ArrowRight: KNOPF[3][2] }[e.key]; if (f) { e.preventDefault(); f(); } };
      const versteckt = () => { if (document.hidden && laeuft) { if (blitz) raeumen(); laeuft = false; if (!ende) sichern(); kopf(); malen(); } };
      document.addEventListener('keydown', taste); document.addEventListener('visibilitychange', versteckt);
      const waechter = window.ResizeObserver ? new ResizeObserver(messen) : null; if (waechter) waechter.observe(kasten); else window.addEventListener('resize', messen);
      messen(); if (!G && !laden(d.spiel)) { G = frisch(); naechster(); }
      return {
        neu,
        stopp() { if (!an) return; if (blitz) raeumen(); laeuft = false; if (!ende) sichern(); an = false; document.removeEventListener('keydown', taste); document.removeEventListener('visibilitychange', versteckt); if (waechter) waechter.disconnect(); else window.removeEventListener('resize', messen); },
        _test: { get G() { return G; }, B, H, drehe, passt, schieben, drehen, fallen, malen, raeumen: () => { if (blitz) raeumen(); }, vorbei }
      };
    }
  });
})();
