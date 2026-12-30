/* Wunderstube, Spiele ohne Punkte: Katersprung †, nach dem Hüpfen aus Florians App Wohlzeit. Der gestiefelte Kater läuft zum Schloss und springt über Hindernisse.
   Gemessen wird die Strecke; der Lauf wird schneller. Drei Herzen, jedes Stolpern kostet eins. Rechenmaß: 40 Einheiten = 1 Meter, der Kater ist rund 46 Einheiten hoch. */
(function () {
  'use strict';
  const TEMPO = [['Gemütlich', 150, 200, 0.5], ['Wird schneller', 165, 430, 2], ['Wild', 240, 560, 4]]; // Name, Start, Höchsttempo, Zuwachs je Sekunde
  const KX = 82, R = 15, TINTE = '#2a2118', ZONE = 150; // Platz des Katers, Trefferradius, Meter je Landschaft
  const LAND = [
    { name: 'Wiese', himmel: ['#cfe0dc', '#efe4cc'], huegel: '#a9bf86', boden: '#8fa765' },
    { name: 'Wald', himmel: ['#b9cbb8', '#e6dfc0'], huegel: '#7f9f78', boden: '#6f8a55' },
    { name: 'Berge', himmel: ['#c5cfdb', '#ece2cf'], huegel: '#a7a294', boden: '#a08c66' },
    { name: 'Schloss', himmel: ['#8e84a6', '#eec39a'], huegel: '#8a7a92', boden: '#7d7a58' }];
  const zone = m => Math.floor(m / ZONE) % LAND.length;

  Zeitvertreib.registrieren({
    id: 'katersprung', titel: 'Katersprung', sym: '🐈', art: 'frei',
    kurz: 'Mit dem gestiefelten Kater über Stock und Stein, immer schneller',
    regeln: 'Der gestiefelte Kater läuft von selbst. Tippen springt, länger halten springt höher.\n' +
      'Tippst du in der Luft noch einmal, springt er ein zweites Mal.\n' +
      'Auf Pilzen federt er hoch hinauf. Krähen fliegen in Kopfhöhe: unten bleiben oder darüber springen.\n' +
      'Stolpern kostet ein Herz. Zehn Taler bringen ein Herz zurück; sind alle da, schwebt der Kater sechs Sekunden lang sanft.\n' +
      'Gezählt wird die Strecke. Für jede der drei Geschwindigkeiten wird dein Bestwert gespeichert.\n' +
      'Du kannst jederzeit aufhören: Der Kater wartet auf dich.',
    stand(d) { return [d.spiel ? 'angefangen' : '', d.rekord ? `Rekord ${d.rekord} m` : ''].filter(Boolean).join(' · ') || 'noch kein Rekord'; },
    starten(feld, ctx) {
      const { $ } = ctx, d = ctx.daten;
      let G = null, an = true, laeuft = false, ende = false, halten = false, letzte = 0, W = 0, H = 0, k = 1, B = 380, GY = 300, tempo = TEMPO[d.tempo] ? d.tempo : 1, uhr = 0, kopfText = '';
      const wahl = $('div', { class: 'fr-wahl', role: 'group', 'aria-label': 'Geschwindigkeit' }, TEMPO.map(([t], i) => $('button', { text: t, onclick: () => { if (i !== tempo) neu(false, i); } })));
      const cv = $('canvas', { class: 'sl-bild', role: 'img', 'aria-label': 'Der gestiefelte Kater läuft durch die Landschaft' }), x = cv.getContext('2d'), kasten = $('div', { class: 'sl-kasten ks-kasten' }, cv);
      feld.append(wahl, kasten);

      const frisch = () => ({ m: 0, v: TEMPO[tempo][1], herzen: 3, taler: 0, y: 0, vy: 0, spruenge: 0, schub: 0, ob: [], ta: [], naechst: 1.2, hit: 0, schweben: 0, stauch: 0 });
      // Gespeichert: { t Tempo, m Meter, v Tempo jetzt, h Herzen, a Taler }. Hindernisse entstehen beim Weiterlaufen neu.
      const sichern = () => { d.tempo = tempo; ctx.merken(!ende && G.m >= 5 ? { t: tempo, m: Math.floor(G.m), v: Math.round(G.v), h: G.herzen, a: G.taler } : null); };
      function laden(s) {
        if (!s || !TEMPO[s.t] || !(s.m >= 5 && s.m < 1e6) || ![1, 2, 3].includes(s.h)) return false;
        tempo = s.t; G = frisch(); G.m = Math.floor(s.m); G.v = Math.min(TEMPO[tempo][2], Math.max(TEMPO[tempo][1], +s.v || 0)); G.herzen = s.h; G.taler = Math.max(0, s.a | 0); return true;
      }
      function neu(sofort, t = tempo) {
        const los = () => { tempo = t; ende = laeuft = halten = false; G = frisch(); sichern(); kopf(); malen(); };
        if (sofort || ende || G.m < 5) los(); else ctx.overlay('Neuer Lauf?', [$('p', { text: 'Der angefangene Lauf ist dann weg.' })], [['Neuer Lauf', los, true], ['Abbrechen', null]]);
      }
      function kopf() {
        const b = d.best && d.best['v' + tempo], t = `${'♥'.repeat(G.herzen)}${'♡'.repeat(3 - G.herzen)} · ${Math.floor(G.m)} m`;
        if (t !== kopfText) { kopfText = t; ctx.anzeige(t); }
        const a = (laeuft ? `${LAND[zone(G.m)].name} · ${G.taler} Taler` : ende ? 'Der Lauf ist vorbei.' : 'Tippen, dann läuft der Kater los.') + (b ? ` · Bestwert ${b} m` : '');
        if (a !== kopf.a) { kopf.a = a; ctx.aufgabe(a); }
        [...wahl.children].forEach((e, i) => e.setAttribute('aria-pressed', String(i === tempo)));
      }
      function springen() {
        if (ende || !an || document.querySelector('.overlay')) return;
        if (!laeuft) { laeuft = true; letzte = 0; kopf(); requestAnimationFrame(takt); return; }
        halten = true;
        if (G.spruenge < 2) { G.vy = G.spruenge ? 330 : 390; G.spruenge++; G.schub = 0.22; WsFx.ton('schieben'); }
      }

      function hindernis() {
        const weg = B + 40 - KX, an = v => weg / v, r = Math.random(), X = B + 40;
        // Krähen fliegen schneller als der Boden rollt: nur, wenn sie nicht zugleich mit einem anderen Hindernis ankommen
        const kraeheOk = G.m > 60 && !G.ob.some(o => !o.kraehe && !o.vorbei && Math.abs((o.x - KX) / G.v - an(G.v * 1.25)) < 1.05);
        if (r < 0.15 && G.m > 30) { G.ob.push({ art: 'pilz', x: X, w: 36, h: 18 }); for (let i = 0; i < 4; i++) G.ta.push({ x: X + 50 + i * 36, y: 150 + Math.sin(i / 3 * Math.PI) * 40 }); }
        else if (r < 0.33 && kraeheOk) G.ob.push({ art: 'kraehe', kraehe: true, x: X, w: 30, h: 16, y: 58 + Math.random() * 26 });
        else { const gross = Math.random() < 0.3; G.ob.push({ art: gross ? 'zaun' : Math.random() < 0.5 ? 'stumpf' : 'stein', x: X, w: gross ? 30 : 24, h: gross ? 40 : 26 }); if (Math.random() < 0.5) for (let i = 0; i < 3; i++) G.ta.push({ x: X + 72 + i * 32, y: 66 + Math.sin((i + 0.5) / 3 * Math.PI) * 36 }); }
        const eng = Math.min(1, (G.v - 150) / 300); G.naechst = 1.5 - 0.35 * eng + Math.random() * (1.5 - 0.7 * eng);
      }
      function schritt(dt) {
        uhr += dt; G.v = Math.min(TEMPO[tempo][2], G.v + dt * TEMPO[tempo][3]);
        const v = G.v * (G.hit > 0.9 ? 0.6 : 1), vor = zone(G.m); G.m += v * dt / 40;
        if (zone(G.m) !== vor) WsFx.ton('licht');
        G.hit = Math.max(0, G.hit - dt); G.schweben = Math.max(0, G.schweben - dt); G.stauch = Math.max(0, G.stauch - dt * 5);
        if (halten && G.schub > 0 && G.vy > 0) { G.vy += 900 * dt; G.schub -= dt; }
        if (G.y > 0 || G.vy > 0) { G.vy -= (G.schweben > 0 && G.vy < 0 ? 380 : 1150) * dt; G.y += G.vy * dt; if (G.y <= 0) { G.y = 0; G.vy = 0; G.spruenge = 0; G.stauch = 1; } }
        G.naechst -= dt; if (G.naechst <= 0) hindernis();
        for (const o of G.ob) {
          o.x -= v * dt * (o.kraehe ? 1.25 : 1); const dx = Math.abs(o.x - KX);
          if (o.art === 'pilz') { if (!o.benutzt && dx < o.w / 2 + R * 0.6 && G.y < o.h + 6 && G.vy <= 0) { o.benutzt = true; G.vy = 640; G.spruenge = 1; G.y = o.h; G.schub = 0; WsFx.ton('plopp', 3); } }
          else if (!o.vorbei && !G.hit && dx < o.w / 2 + R * 0.6 && (o.kraehe ? Math.abs(G.y + R - o.y) < R + 7 : G.y < o.h - 5)) { o.vorbei = true; stolpern(); if (ende) return; }
          if (o.x < KX - 40) o.vorbei = true;
        }
        for (const s of G.ta) { s.x -= v * dt; if (!s.weg && Math.abs(s.x - KX) < 22 && Math.abs(G.y + 20 - s.y) < 26) { s.weg = true; taler(); } }
        G.ob = G.ob.filter(o => o.x > -50); G.ta = G.ta.filter(s => s.x > -20 && !s.weg);
      }
      function taler() {
        G.taler++; WsFx.ton('treffer', G.taler % 10); if (G.taler % 10) return;
        if (G.herzen < 3) { G.herzen++; WsFx.ton('funkeln'); ctx.meldung('Ein Herz zurück!', 1200); } else { G.schweben = 6; WsFx.ton('funkeln'); ctx.meldung('Der Kater schwebt!', 1200); }
      }
      function stolpern() {
        G.herzen--; G.hit = 1.5; G.vy = Math.min(G.vy, 0); G.v = Math.max(TEMPO[tempo][1], G.v * 0.88); WsFx.ton('nein'); WsFx.wackeln(kasten); if (G.herzen <= 0) vorbei();
      }
      function vorbei() {
        laeuft = halten = false; ende = true; G.herzen = 0; const m = Math.floor(G.m), g = G, neuBest = m > 0 && ctx.bestwert('v' + tempo, m, 'max'); if (m > (d.rekord || 0)) d.rekord = m; sichern(); kopf(); malen();
        setTimeout(() => { if (an && g === G) ctx.schluss('Der Kater ruht sich aus', [`${m} Meter gelaufen${neuBest ? ' – neuer Bestwert!' : ` (Bestwert ${d.best['v' + tempo]} m)`}`, `${G.taler} Taler gesammelt · ${TEMPO[tempo][0]}`], [['Neuer Lauf', () => neu(true), true], ['Zur Wunderstube', () => Zeitvertreib.sammlung('frei')]]); }, WsFx.ruhig ? 250 : 800);
      }
      function takt(t) {
        if (!an || !laeuft) return;
        const dt = letzte ? Math.min(0.05, (t - letzte) / 1000) : 0; letzte = t;
        if (!document.querySelector('.overlay')) { for (let i = 0; i < 2 && laeuft; i++) schritt(dt / 2); if (laeuft) kopf(); malen(); }
        if (laeuft) requestAnimationFrame(takt);
      }

      // ---------- Zeichnen ----------
      function messen() {
        const b = kasten.clientWidth, h = kasten.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1); if (!b || !h) return;
        W = b; H = h; k = Math.max(0.55, Math.min(1.5, W / 380, H / 330)); B = W / k; GY = Math.round(H / k * 0.76);
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); x.setTransform(dpr * k, 0, 0, dpr * k, 0, 0); x.lineJoin = x.lineCap = 'round';
        if (!G && !laden(d.spiel)) G = frisch(); kopf(); malen();
      }
      const misch = (a, b, t) => { const z = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), p = z(a), q = z(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * t)).join()})`; };
      const form = (farbe, f, dick = 2.2) => { x.beginPath(); f(); x.fillStyle = farbe; x.fill(); if (dick) { x.lineWidth = dick; x.stroke(); } };
      const vieleck = p => { p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); };
      function kulisse(z, i) { // steht mit dem Fuß auf 0, rund 60–110 hoch
        const g = 0.85 + ((i * 37) % 10) / 25; x.scale(g, g); x.lineWidth = 1.6;
        if (z === 0) {
          if (i % 4 === 1) { form('#c9a26a', () => vieleck([[-14, 0], [-9, -58], [9, -58], [14, 0]]), 1.6); form('#8c4a35', () => vieleck([[-12, -56], [0, -74], [12, -56]]), 1.6); x.save(); x.translate(0, -56); x.rotate(WsFx.ruhig ? 0.4 : uhr * 0.7); for (let a = 0; a < 4; a++) { x.rotate(Math.PI / 2); form('#efe4cc', () => x.rect(2, -4, 32, 8), 1.4); } x.restore(); form('#5b3a22', () => x.rect(-4, -14, 8, 14), 1.4); }
          else { form('#6b4a2a', () => x.rect(-3, -18, 6, 18), 1.4); form('#88a55c', () => x.ellipse(0, -36, 22, 24, 0, 0, 7), 1.6); }
        } else if (z === 1) { form('#5b3a22', () => x.rect(-4, -16, 8, 16), 1.4); [[30, -12, 34], [24, -36, 30], [17, -58, 28]].forEach(([b, y, h]) => form(i % 2 ? '#4f7350' : '#5d8258', () => vieleck([[-b, y], [0, y - h], [b, y]]), 1.6)); }
        else if (z === 2) { form(i % 2 ? '#8f8b85' : '#a39c90', () => vieleck([[-70, 0], [-28, -62], [-12, -48], [10, -98], [70, 0]]), 1.6); form('#f4efe2', () => vieleck([[-3, -70], [10, -98], [27, -70], [16, -76], [8, -68]]), 1.4); }
        else if (i % 3 === 0) {
          form('#b9a987', () => x.rect(-36, -50, 72, 50), 1.6); for (const [X, h] of [[-36, 78], [0, 100], [36, 78]]) { form('#c9b993', () => x.rect(X - 11, -h, 22, h), 1.6); form('#7a3f3a', () => vieleck([[X - 14, -h], [X, -h - 28], [X + 14, -h]]), 1.6); form('#f3d36b', () => x.rect(X - 3, -h + 14, 6, 10), 1.2); }
          form('#4a3222', () => { x.moveTo(-9, 0); x.lineTo(-9, -16); x.arc(0, -16, 9, Math.PI, 0); x.lineTo(9, 0); }, 1.4);
        } else { form('#4a3a2e', () => x.rect(-3, -22, 6, 22), 1.4); form('#5f6e58', () => x.ellipse(0, -44, 13, 32, 0, 0, 7), 1.6); }
      }
      function kater() {
        const lauf = laeuft && G.y <= 0 ? uhr * (6 + G.v / 28) : 0, luft = G.y > 0, s = Math.sin(lauf), ruht = !laeuft && !luft;
        x.save(); x.translate(KX, GY - G.y); x.scale(1 + 0.16 * G.stauch, 1 - 0.16 * G.stauch); if (luft) x.rotate(Math.max(-0.22, Math.min(0.22, -G.vy / 1900)));
        if (G.hit > 0 && !ende) x.globalAlpha = 0.6 + 0.4 * Math.sin(G.hit * 28);
        x.strokeStyle = TINTE;
        if (G.schweben > 0) { x.save(); x.strokeStyle = '#f3d36b'; x.lineWidth = 3; x.globalAlpha = Math.min(1, G.schweben); x.beginPath(); x.arc(0, -24, 34 + Math.sin(uhr * 8) * 2, 0, 7); x.stroke(); x.restore(); }
        const wedel = Math.sin(uhr * 7) * 4; for (const [f, b] of [[TINTE, 8], ['#d98a3d', 4.4]]) { x.strokeStyle = f; x.lineWidth = b; x.beginPath(); x.moveTo(-9, -17); x.quadraticCurveTo(-24, -16, -23, -30 + wedel); x.stroke(); } x.strokeStyle = TINTE;
        const bein = (X, w, farbe) => { x.save(); x.translate(X, -13); x.rotate(w); form('#d98a3d', () => x.rect(-3, -2, 6, 7), 1.8); form(farbe, () => { x.moveTo(-5, 3); x.lineTo(5, 3); x.lineTo(5, 9); x.quadraticCurveTo(11, 9, 11, 13); x.lineTo(-5, 13); x.closePath(); }, 1.8); x.restore(); };
        bein(-4, luft ? 0.7 : ruht ? 0 : s * 0.75, '#6e2f26');
        const wind = luft ? -G.vy / 60 : Math.sin(uhr * 9) * 2; form('#3d5f86', () => { x.moveTo(2, -30); x.quadraticCurveTo(-14, -26, -21, -12 + wind); x.lineTo(-9, -9 + wind * 0.4); x.lineTo(1, -14); x.closePath(); }, 1.8); // Umhang
        form('#e29a4a', () => x.ellipse(0, -21, 9.5, 11, 0.12, 0, 7), 2); form('#f3e2c0', () => x.ellipse(3.6, -19, 4.6, 7.4, 0.12, 0, 7), 0); x.lineWidth = 3; x.strokeStyle = '#6e2f26'; x.beginPath(); x.moveTo(-8, -15); x.lineTo(8.6, -14); x.stroke(); x.strokeStyle = TINTE;
        bein(4, luft ? -0.7 : ruht ? 0 : -s * 0.75, '#8c3b2f');
        x.save(); x.translate(5, -23); x.rotate(luft ? -0.7 : ruht ? 0.5 : s * 0.6); form('#d98a3d', () => x.ellipse(0, 5, 3, 7, 0, 0, 7), 1.8); x.restore();
        form('#e29a4a', () => x.ellipse(5, -38, 11.5, 9.6, 0, 0, 7), 2); form('#f3e2c0', () => x.ellipse(10.5, -34.6, 5.6, 4.2, 0, 0, 7), 0);
        form('#e29a4a', () => vieleck([[-5, -43], [-7, -53], [2, -47]]), 1.8);
        if (ende) { x.lineWidth = 1.6; for (const X of [5, 12]) { x.beginPath(); x.moveTo(X - 2, -39); x.lineTo(X + 2, -39); x.stroke(); } } else { form('#fff6d8', () => x.ellipse(5.6, -39.5, 2.7, 3.2, 0, 0, 7), 1.3); form('#fff6d8', () => x.ellipse(12.4, -39.5, 2.3, 3, 0, 0, 7), 1.3); x.fillStyle = TINTE; x.beginPath(); x.arc(6.6, -39, 1.4, 0, 7); x.arc(13, -39, 1.3, 0, 7); x.fill(); }
        form('#b8443a', () => vieleck([[13.6, -36], [17, -36], [15.3, -33.8]]), 1); x.lineWidth = 1; x.beginPath(); x.moveTo(11, -33.5); x.lineTo(1, -32); x.moveTo(11, -32.4); x.lineTo(2, -29); x.stroke();
        form('#6b3f7a', () => x.ellipse(4.5, -46, 15, 3.6, 0.06, 0, 7), 2); form('#7d4b8e', () => { x.moveTo(-3.5, -47); x.quadraticCurveTo(-4, -57, 5, -56); x.quadraticCurveTo(13, -56, 12.5, -46); x.quadraticCurveTo(4, -44.4, -3.5, -47); }, 2); // Hut mit Feder
        form('#e3b740', () => { x.moveTo(-1, -49); x.quadraticCurveTo(-15, -62, -21, -53 + wedel * 0.4); x.quadraticCurveTo(-13, -50, -1, -47); x.closePath(); }, 1.5);
        x.restore();
      }
      function hindernisMalen(o) {
        x.save(); x.translate(o.x, GY - (o.kraehe ? o.y : 0));
        if (o.art === 'pilz') { form('#f3e2c0', () => x.rect(-6, -12, 12, 13)); form('#b8443a', () => { x.ellipse(0, -10, o.w / 2, o.benutzt ? 7 : 11, 0, Math.PI, 0); x.closePath(); }); x.fillStyle = '#f7efdc'; for (const [a, b, r] of [[-9, -14, 2.4], [1, -17, 2.8], [10, -13, 2]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } }
        else if (o.kraehe) { const f = Math.sin(uhr * 11) * 9; form('#4a4654', () => vieleck([[9, -2], [20, -6], [20, 3]])); form('#5a5566', () => x.ellipse(0, 0, 13, 7.6, 0, 0, 7)); form('#5a5566', () => x.arc(-11, -4, 6, 0, 7)); form('#e3a93f', () => vieleck([[-16, -5], [-24, -2], [-16, -1]]), 1.6); form('#3f3b48', () => vieleck([[-4, -3], [3, -13 - f], [9, -2]])); x.fillStyle = '#fff6d8'; x.beginPath(); x.arc(-12.5, -5, 1.7, 0, 7); x.fill(); }
        else if (o.art === 'zaun') { form('#8a5a32', () => x.rect(-19, -31, 38, 6)); form('#8a5a32', () => x.rect(-19, -16, 38, 6)); for (const X of [-12, 0, 12]) form('#a9733f', () => vieleck([[X - 4, 1], [X - 4, -35], [X, -41], [X + 4, -35], [X + 4, 1]])); }
        else if (o.art === 'stumpf') { form('#8a5a32', () => { x.moveTo(-15, 1); x.quadraticCurveTo(-10, -4, -10, -22); x.lineTo(10, -22); x.quadraticCurveTo(10, -4, 15, 1); x.closePath(); }); form('#dcb87e', () => x.ellipse(0, -22, 10, 4.2, 0, 0, 7)); x.lineWidth = 1; x.beginPath(); x.ellipse(0, -22, 5, 2, 0, 0, 7); x.stroke(); }
        else { form('#9a958a', () => vieleck([[-14, 1], [-12, -14], [-3, -25], [8, -22], [14, -8], [13, 1]])); x.lineWidth = 1.2; x.beginPath(); x.moveTo(-3, -25); x.lineTo(1, -13); x.lineTo(-5, -5); x.moveTo(1, -13); x.lineTo(9, -10); x.stroke(); }
        x.restore();
      }
      function malen() {
        if (!G || !W) return;
        const z = zone(G.m), rest = ZONE - G.m % ZONE, t = rest < 12 ? 1 - rest / 12 : 0, a = LAND[z], b = LAND[(z + 1) % LAND.length], hoch = H / k, weg = G.m * 40;
        const h = x.createLinearGradient(0, 0, 0, GY); h.addColorStop(0, misch(a.himmel[0], b.himmel[0], t)); h.addColorStop(1, misch(a.himmel[1], b.himmel[1], t)); x.fillStyle = h; x.fillRect(0, 0, B, GY + 2);
        x.strokeStyle = 'rgba(42,33,24,.5)'; form('#f3dfa0', () => x.arc(B * 0.78, GY * 0.2, 19, 0, 7), 1.6);
        for (let i = 0; i < 4; i++) { const X = ((i * 170 - weg * 0.04 * (1 + i % 2)) % (B + 140) + B + 140) % (B + 140) - 70, Y = GY * (0.12 + 0.11 * i); x.beginPath(); x.moveTo(X - 28, Y); x.arc(X - 14, Y - 3, 10, Math.PI, -0.4); x.arc(X + 4, Y - 7, 13, Math.PI * 1.1, -0.2); x.arc(X + 20, Y - 1, 8, -1.6, 0.3); x.closePath(); x.fillStyle = 'rgba(253,248,234,.75)'; x.fill(); x.lineWidth = 1.2; x.stroke(); }
        x.fillStyle = misch(a.huegel, b.huegel, t); x.lineWidth = 1.4; for (let i = Math.floor(weg * 0.12 / 150) - 1; i * 150 - weg * 0.12 < B + 130; i++) { x.beginPath(); x.ellipse(i * 150 - weg * 0.12, GY, 120, 52 + (i & 1) * 26, 0, Math.PI, 0); x.fill(); x.stroke(); }
        // Kulissen: Jede kennt ihre Landschaft selbst, so rollt die neue von rechts herein
        const f = 0.3, abst = 100, je = ZONE * 40 * f / abst; x.globalAlpha = 0.9; x.strokeStyle = 'rgba(42,33,24,.75)';
        for (let i = Math.max(0, Math.floor((weg * f - 100) / abst)); i * abst - weg * f < B + 90; i++) { x.save(); x.translate(i * abst - weg * f + (i * 53 % 30), GY); kulisse(Math.floor(i / je) % LAND.length, i); x.restore(); }
        x.globalAlpha = 1; x.strokeStyle = TINTE;
        x.fillStyle = misch(a.boden, b.boden, t); x.fillRect(0, GY, B, hoch - GY + 2); x.fillStyle = 'rgba(210,178,120,.75)'; x.fillRect(0, GY + 3, B, 16); x.lineWidth = 2.4; x.beginPath(); x.moveTo(0, GY); x.lineTo(B, GY); x.stroke();
        x.lineWidth = 1.5; x.strokeStyle = 'rgba(42,33,24,.45)'; x.beginPath(); for (let i = Math.floor(weg / 46); i * 46 - weg < B + 20; i++) { const X = i * 46 - weg; x.moveTo(X, GY + 11); x.lineTo(X + 12 + i % 3 * 4, GY + 11); const g = X + 20, Y = GY + 32 + (i * 29 % 5) * 9; x.moveTo(g - 4, Y - 6); x.lineTo(g, Y); x.lineTo(g + 1, Y - 8); x.moveTo(g, Y); x.lineTo(g + 6, Y - 5); } x.stroke(); x.strokeStyle = TINTE;
        G.ob.forEach(hindernisMalen);
        for (const s of G.ta) { x.save(); x.translate(s.x, GY - s.y + (WsFx.ruhig ? 0 : Math.sin(uhr * 3 + s.x * 0.05) * 3)); x.scale(WsFx.ruhig ? 1 : Math.max(0.35, Math.abs(Math.cos(uhr * 2.4 + s.x * 0.01))), 1); form('#e3b740', () => x.arc(0, 0, 8.5, 0, 7)); x.lineWidth = 1.2; x.beginPath(); x.arc(0, 0, 5, 0, 7); x.stroke(); x.restore(); }
        kater();
      }

      kasten.addEventListener('pointerdown', e => { e.preventDefault(); try { kasten.setPointerCapture(e.pointerId); } catch (_) { /* schon weg */ } springen(); });
      const los = () => { halten = false; }; kasten.addEventListener('pointerup', los); kasten.addEventListener('pointercancel', los);
      const taste = e => { if (e.key !== ' ' && e.key !== 'ArrowUp') return; if (e.key === ' ' && e.target.closest && e.target.closest('button')) return; e.preventDefault(); if (e.type === 'keyup') los(); else if (!e.repeat) springen(); };
      const versteckt = () => { if (document.hidden && laeuft) { laeuft = halten = false; sichern(); kopf(); } };
      document.addEventListener('keydown', taste); document.addEventListener('keyup', taste); document.addEventListener('visibilitychange', versteckt);
      const waechter = window.ResizeObserver ? new ResizeObserver(messen) : null; if (waechter) waechter.observe(kasten); else window.addEventListener('resize', messen);
      messen(); if (!G) G = laden(d.spiel) ? G : frisch();
      return {
        neu,
        stopp() { if (!an) return; laeuft = false; if (G) sichern(); an = false; document.removeEventListener('keydown', taste); document.removeEventListener('keyup', taste); document.removeEventListener('visibilitychange', versteckt); if (waechter) waechter.disconnect(); else window.removeEventListener('resize', messen); },
        _test: { get G() { return G; }, get laeuft() { return laeuft; }, set laeuft(v) { laeuft = v; }, springen, los, schritt, malen, stolpern, KX, TEMPO }
      };
    }
  });
})();
