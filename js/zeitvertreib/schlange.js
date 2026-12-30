/* Wunderstube, Spiele ohne Punkte: Seeschlange †, nach der Schlange aus Florians App Wohlzeit. Die Seeschlange schwimmt über eine alte Seekarte und frisst Fische.
   Am Kartenrand kommt sie auf der anderen Seite wieder heraus; vorbei ist es nur, wenn sie sich selbst beißt. */
(function () {
  'use strict';
  const TEMPO = [['Gemütlich', 0.5], ['Ruhig', 0.37], ['Mittel', 0.25], ['Schnell', 0.155]], BREIT = 15, TINTE = '#2a2118';
  const fische = n => `${n} ${n === 1 ? 'Fisch' : 'Fische'}`;
  const RICHT = { links: [-1, 0], hoch: [0, -1], runter: [0, 1], rechts: [1, 0] };

  Zeitvertreib.registrieren({
    id: 'schlange', titel: 'Seeschlange', sym: '🐍', art: 'frei',
    kurz: 'Über die alte Seekarte schwimmen und Fische fangen',
    regeln: 'Wisch in die Richtung, in die die Seeschlange schwimmen soll, oder nimm die Pfeile.\n' +
      'Jeder Fisch macht sie ein Stück länger. Beißt sie sich selbst, ist die Runde vorbei.\n' +
      'Der Kartenrand ist harmlos: Sie taucht auf der anderen Seite wieder auf.\n' +
      'Es gibt vier Geschwindigkeiten. Für jede wird dein Bestwert gespeichert.\n' +
      'Du kannst jederzeit aufhören: Die Schlange wartet auf dich.',
    stand(d) { return [d.spiel && d.spiel.n ? 'angefangen' : '', d.rekord ? `Rekord ${fische(d.rekord)}` : ''].filter(Boolean).join(' · ') || 'noch kein Rekord'; },
    starten(feld, ctx) {
      const { $ } = ctx, d = ctx.daten;
      let G = null, laeuft = false, ende = false, an = true, tempo = TEMPO[d.tempo] ? d.tempo : 1, W = 0, H = 0, Z = 20, OX = 0, OY = 0, karte = null, zeit = 0, letzte = 0, schwanz = null, uhr = 0;
      const wahl = $('div', { class: 'fr-wahl', role: 'group', 'aria-label': 'Geschwindigkeit' }, TEMPO.map(([t], i) => $('button', { text: t, onclick: () => { if (i !== tempo) tempoWechseln(i); } })));
      const cv = $('canvas', { class: 'sl-bild', role: 'img', 'aria-label': 'Seekarte mit Seeschlange' }), x = cv.getContext('2d'), kasten = $('div', { class: 'sl-kasten' }, cv);
      const pfeil = { links: '◀', hoch: '▲', runter: '▼', rechts: '▶' };
      feld.append(wahl, kasten, $('div', { class: 'sl-pfeile' }, Object.keys(pfeil).map(k => { const b = $('button', { 'aria-label': k, text: pfeil[k] }); b.addEventListener('pointerdown', e => { e.preventDefault(); lenken(...RICHT[k]); }); b.addEventListener('click', e => { if (!e.detail) lenken(...RICHT[k]); }); return b; })));

      const frei = () => { const voll = new Set(G.s.map(c => c[1] * G.w + c[0])), f = []; for (let i = 0; i < G.w * G.h; i++) if (!voll.has(i)) f.push(i); return f; };
      const fischSetzen = () => { const f = frei(), i = f[Math.floor(Math.random() * f.length)]; G.f = i == null ? null : [i % G.w, Math.floor(i / G.w)]; };
      function frisch() { const h = Math.max(12, Math.min(26, Math.floor(H / (W / BREIT)))), y = Math.floor(h / 2); G = { w: BREIT, h, s: [[5, y], [4, y], [3, y]], r: [1, 0], q: [], n: 0 }; schwanz = null; fischSetzen(); }
      // Gespeichert: { w, h, s 'x,y;x,y…', r [dx,dy], f [x,y], n }
      function laden(sp) {
        if (!sp || sp.w !== BREIT || !(sp.h >= 12 && sp.h <= 26) || typeof sp.s !== 'string' || !Array.isArray(sp.r) || !Array.isArray(sp.f)) return false;
        const s = sp.s.split(';').map(c => c.split(',').map(Number)), ok = c => c.length === 2 && Number.isInteger(c[0]) && Number.isInteger(c[1]) && c[0] >= 0 && c[1] >= 0 && c[0] < sp.w && c[1] < sp.h;
        if (s.length < 3 || !s.every(ok) || !ok(sp.f) || !Object.values(RICHT).some(r => r.join() === sp.r.join()) || !s.every((c, i) => !i || Math.abs(wrap(c[0] - s[i - 1][0], sp.w)) + Math.abs(wrap(c[1] - s[i - 1][1], sp.h)) === 1)) return false;
        G = { w: sp.w, h: sp.h, s, r: sp.r.slice(), q: [], f: sp.f.slice(), n: Math.max(0, sp.n | 0) }; schwanz = null; return true;
      }
      const wrap = (v, n) => (v > n / 2 ? v - n : v < -n / 2 ? v + n : v);
      function sichern() { d.tempo = tempo; ctx.merken(!ende && G && G.n && G.f ? { w: G.w, h: G.h, s: G.s.map(c => c.join()).join(';'), r: G.r, f: G.f, n: G.n } : null); }
      function kopf() {
        ctx.anzeige(fische(G.n)); const b = d.best && d.best['v' + tempo];
        ctx.aufgabe((laeuft ? 'Fang die Fische.' : ende ? 'Die Runde ist vorbei.' : 'Wisch über die Karte, dann schwimmt sie los.') + (b ? ` Bestwert ${b}` : ''));
        [...wahl.children].forEach((k, i) => k.setAttribute('aria-pressed', String(i === tempo)));
      }
      function tempoWechseln(i) { // andere Geschwindigkeit = neue Runde, damit die Bestwerte vergleichbar bleiben
        const los = () => { tempo = i; ende = laeuft = false; frisch(); sichern(); kopf(); malen(); };
        if (!G.n || ende) los(); else ctx.overlay('Geschwindigkeit wechseln?', [$('p', { text: 'Dafür beginnt eine neue Runde.' })], [['Neue Runde', los, true], ['Abbrechen', null]]);
      }
      function neu(sofort) {
        const los = () => { ende = laeuft = false; frisch(); sichern(); kopf(); malen(); };
        if (sofort || ende || !G.n) los(); else ctx.overlay('Neue Runde?', [$('p', { text: 'Die angefangene Runde ist dann weg.' })], [['Neue Runde', los, true], ['Abbrechen', null]]);
      }
      function lenken(dx, dy) {
        if (ende || !G || document.querySelector('.overlay')) return;
        const l = G.q.length ? G.q[G.q.length - 1] : G.r, gegen = l[0] === -dx && l[1] === -dy;
        if (!gegen && !(l[0] === dx && l[1] === dy) && G.q.length < 3) G.q.push([dx, dy]);
        if (!laeuft && !gegen) { laeuft = true; zeit = 0; letzte = 0; kopf(); requestAnimationFrame(takt); }
      }
      function schritt() {
        if (G.q.length) G.r = G.q.shift();
        const k = [(G.s[0][0] + G.r[0] + G.w) % G.w, (G.s[0][1] + G.r[1] + G.h) % G.h], frisst = G.f && k[0] === G.f[0] && k[1] === G.f[1];
        const koerper = frisst ? G.s : G.s.slice(0, -1);
        if (koerper.some(c => c[0] === k[0] && c[1] === k[1])) return vorbei();
        schwanz = frisst ? null : G.s[G.s.length - 1]; G.s.unshift(k); if (!frisst) G.s.pop();
        if (frisst) {
          G.n++; fischSetzen(); WsFx.ton('treffer', Math.min(12, G.n % 13)); const r = cv.getBoundingClientRect(); WsFx.funken(r.left + OX + (k[0] + 0.5) * Z, r.top + OY + (k[1] + 0.5) * Z, '#f3e2a9', 7, 30);
          kopf(); if (!G.f) vorbei();
        }
      }
      function vorbei() {
        laeuft = false; ende = true; WsFx.ton('nein'); WsFx.wackeln(kasten);
        const n = G.n, neuBest = n > 0 && ctx.bestwert('v' + tempo, n, 'max'); if (n > (d.rekord || 0)) d.rekord = n; sichern(); kopf();
        setTimeout(() => { if (an && ende) ctx.schluss('Die Seeschlange hat sich gebissen', [`${fische(n)} gefangen${neuBest ? ' – neuer Bestwert!' : d.best && d.best['v' + tempo] ? ` (Bestwert ${d.best['v' + tempo]})` : ''}`, `Tempo: ${TEMPO[tempo][0]}`], [['Neue Runde', () => neu(true), true], ['Zur Wunderstube', () => Zeitvertreib.sammlung('frei')]]); }, WsFx.ruhig ? 250 : 800);
      }
      function takt(t) {
        if (!an || !laeuft) return;
        const dt = letzte ? Math.min(0.1, (t - letzte) / 1000) : 0; letzte = t;
        if (!document.querySelector('.overlay')) { uhr += dt; zeit += dt; const T = TEMPO[tempo][1]; if (zeit >= T) { zeit -= T; schritt(); } malen(); }
        if (laeuft) requestAnimationFrame(takt);
      }

      // ---------- Zeichnen ----------
      function messen() {
        const b = kasten.clientWidth, h = kasten.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1); if (!b || !h) return;
        W = b; H = h; if (!G && !laden(d.spiel)) frisch(); if (!G.n && !laeuft && !ende) frisch();
        Z = Math.floor(Math.min((W - 8) / G.w, (H - 8) / G.h)); OX = Math.round((W - Z * G.w) / 2); OY = Math.round((H - Z * G.h) / 2);
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.lineCap = x.lineJoin = 'round';
        karteMalen(dpr); kopf(); malen();
      }
      function karteMalen(dpr) { // alte Seekarte: Pergament, Wellen, Netzlinien, Kompassrose
        karte = document.createElement('canvas'); karte.width = cv.width; karte.height = cv.height; const k = karte.getContext('2d'); k.setTransform(dpr, 0, 0, dpr, 0, 0);
        const B = Z * G.w, T = Z * G.h; k.fillStyle = '#6b4a2a'; k.fillRect(OX - 4, OY - 4, B + 8, T + 8);
        const v = k.createRadialGradient(OX + B / 2, OY + T / 2, B * 0.2, OX + B / 2, OY + T / 2, Math.max(B, T) * 0.75); v.addColorStop(0, '#efe0bb'); v.addColorStop(1, '#cfb37f'); k.fillStyle = v; k.fillRect(OX, OY, B, T);
        k.save(); k.beginPath(); k.rect(OX, OY, B, T); k.clip(); k.lineCap = 'round';
        const cx = OX + B * 0.5, cy = OY + T * 0.5, R = Z * 3.1; k.strokeStyle = 'rgba(120,80,40,.2)'; k.lineWidth = 1;
        for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; k.beginPath(); k.moveTo(cx, cy); k.lineTo(cx + Math.cos(a) * (B + T), cy + Math.sin(a) * (B + T)); k.stroke(); }
        k.strokeStyle = 'rgba(60,110,130,.3)'; k.lineWidth = 1.4;
        for (let r = 0; r < G.h; r++) for (let c = r % 2; c < G.w; c += 2) { const X = OX + c * Z + Z * 0.2, Y = OY + r * Z + Z * 0.62; k.beginPath(); k.moveTo(X, Y); k.quadraticCurveTo(X + Z * 0.15, Y - Z * 0.2, X + Z * 0.3, Y); k.quadraticCurveTo(X + Z * 0.45, Y - Z * 0.2, X + Z * 0.6, Y); k.stroke(); }
        k.globalAlpha = 0.34; k.strokeStyle = TINTE; k.lineWidth = 1.2; k.beginPath(); k.arc(cx, cy, R * 0.72, 0, 7); k.stroke();
        for (let i = 0; i < 8; i++) { const l = i % 2 ? R * 0.62 : R; k.save(); k.translate(cx, cy); k.rotate(i * Math.PI / 4); [['#8c2f24', 1], ['#e3c98a', -1]].forEach(([f, s]) => { k.beginPath(); k.moveTo(0, 0); k.lineTo(s * R * 0.14, -R * 0.2); k.lineTo(0, -l); k.closePath(); k.fillStyle = f; k.fill(); k.stroke(); }); k.restore(); }
        k.restore(); k.globalAlpha = 1; k.strokeStyle = 'rgba(42,33,24,.55)'; k.lineWidth = 2; k.strokeRect(OX + 1, OY + 1, B - 2, T - 2);
      }
      function malen() {
        if (!karte || !G) return;
        x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(karte, 0, 0); x.restore();
        x.save(); x.beginPath(); x.rect(OX, OY, Z * G.w, Z * G.h); x.clip(); x.translate(OX, OY); x.scale(Z, Z);
        if (G.f) { // Fisch
          x.save(); x.translate(G.f[0] + 0.5, G.f[1] + 0.5 + (WsFx.ruhig ? 0 : Math.sin(uhr * 3) * 0.05)); x.rotate(-0.12 + (WsFx.ruhig ? 0 : Math.sin(uhr * 4) * 0.08)); x.lineWidth = 0.075; x.strokeStyle = TINTE; x.fillStyle = '#d9772f';
          x.beginPath(); x.moveTo(0.12, 0); x.lineTo(0.42, -0.24); x.quadraticCurveTo(0.34, 0, 0.42, 0.24); x.closePath(); x.fill(); x.stroke();
          x.beginPath(); x.ellipse(-0.08, 0, 0.33, 0.22, 0, 0, 7); x.fillStyle = '#ea9a3e'; x.fill(); x.stroke(); x.fillStyle = TINTE; x.beginPath(); x.arc(-0.25, -0.05, 0.045, 0, 7); x.fill(); x.lineWidth = 0.05; x.beginPath(); x.arc(-0.16, 0, 0.14, -0.9, 0.9); x.stroke(); x.restore();
        }
        // Körper als durchgehende Linie über den Rand hinaus; danach je Randversatz einmal zeichnen. Kopf und Schwanzspitze gleiten.
        const t = laeuft ? Math.min(1, zeit / TEMPO[tempo][1]) : 1, weg = [G.s[0].slice()];
        for (let i = 1; i < G.s.length; i++) { const v = weg[i - 1]; weg.push([v[0] + wrap(G.s[i][0] - G.s[i - 1][0], G.w), v[1] + wrap(G.s[i][1] - G.s[i - 1][1], G.h)]); }
        const n = weg.length - 1, letzt = weg[n]; if (schwanz && t < 1) weg.push([letzt[0] + wrap(schwanz[0] - G.s[n][0], G.w) * (1 - t), letzt[1] + wrap(schwanz[1] - G.s[n][1], G.h) * (1 - t)]);
        weg[0] = [weg[1][0] + (weg[0][0] - weg[1][0]) * t, weg[1][1] + (weg[0][1] - weg[1][1]) * t];
        const xs = weg.map(p => p[0]), ys = weg.map(p => p[1]), von = (a, m) => Math.floor(Math.min(...a) / m), bis = (a, m) => Math.floor((Math.max(...a) + 1) / m);
        const linie = () => { x.beginPath(); weg.forEach((p, i) => (i ? x.lineTo(p[0] + 0.5, p[1] + 0.5) : x.moveTo(p[0] + 0.5, p[1] + 0.5))); x.stroke(); };
        for (let ax = von(xs, G.w); ax <= bis(xs, G.w); ax++) for (let ay = von(ys, G.h); ay <= bis(ys, G.h); ay++) {
          x.save(); x.translate(-ax * G.w, -ay * G.h);
          x.strokeStyle = TINTE; x.lineWidth = 0.8; linie(); x.strokeStyle = '#3f7f73'; x.lineWidth = 0.64; linie(); x.strokeStyle = '#7fb8a0'; x.lineWidth = 0.3; linie();
          x.strokeStyle = '#e3b740'; x.lineWidth = 0.18; x.setLineDash([0.02, 0.48]); linie(); x.setLineDash([]);
          x.translate(weg[0][0] + 0.5, weg[0][1] + 0.5); x.rotate(Math.atan2(G.s[0][1] === G.s[1][1] ? 0 : wrap(G.s[0][1] - G.s[1][1], G.h), G.s[0][1] === G.s[1][1] ? wrap(G.s[0][0] - G.s[1][0], G.w) : 0));
          x.lineWidth = 0.08; x.strokeStyle = TINTE; x.fillStyle = '#c8583f'; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(-0.3, s * 0.3); x.lineTo(-0.52, s * 0.62); x.lineTo(0, s * 0.42); x.closePath(); x.fill(); x.stroke(); }
          x.fillStyle = '#4c9384'; x.beginPath(); x.ellipse(0.06, 0, 0.56, 0.46, 0, 0, 7); x.fill(); x.stroke();
          for (const s of [-1, 1]) { x.fillStyle = '#fff6d8'; x.beginPath(); x.arc(0.12, s * 0.24, 0.14, 0, 7); x.fill(); x.stroke(); x.fillStyle = TINTE; x.beginPath(); if (ende) { x.lineWidth = 0.06; x.moveTo(0.05, s * 0.24 - 0.07); x.lineTo(0.19, s * 0.24 + 0.07); x.stroke(); x.lineWidth = 0.08; } else { x.arc(0.17, s * 0.24, 0.065, 0, 7); x.fill(); } x.beginPath(); x.arc(0.48, s * 0.09, 0.03, 0, 7); x.fill(); }
          x.restore();
        }
        x.restore();
      }

      // Wischen: schon während der Bewegung lenken, damit es schnell reagiert
      let w = null;
      kasten.addEventListener('pointerdown', e => { w = [e.clientX, e.clientY]; try { kasten.setPointerCapture(e.pointerId); } catch (_) { /* schon weg */ } });
      kasten.addEventListener('pointermove', e => { if (!w) return; const dx = e.clientX - w[0], dy = e.clientY - w[1]; if (Math.hypot(dx, dy) < 22) return; if (Math.abs(dx) > Math.abs(dy)) lenken(Math.sign(dx), 0); else lenken(0, Math.sign(dy)); w = [e.clientX, e.clientY]; });
      kasten.addEventListener('pointerup', () => { w = null; }); kasten.addEventListener('pointercancel', () => { w = null; });
      const taste = e => { const r = { ArrowLeft: 'links', ArrowUp: 'hoch', ArrowDown: 'runter', ArrowRight: 'rechts' }[e.key]; if (r) { e.preventDefault(); lenken(...RICHT[r]); } };
      const versteckt = () => { if (document.hidden && laeuft) { laeuft = false; sichern(); kopf(); } };
      document.addEventListener('keydown', taste); document.addEventListener('visibilitychange', versteckt);
      const waechter = window.ResizeObserver ? new ResizeObserver(messen) : null; if (waechter) waechter.observe(kasten); else window.addEventListener('resize', messen);
      messen();
      return {
        neu,
        stopp() { if (!an) return; laeuft = false; if (G) sichern(); an = false; document.removeEventListener('keydown', taste); document.removeEventListener('visibilitychange', versteckt); if (waechter) waechter.disconnect(); else window.removeEventListener('resize', messen); },
        _test: { get G() { return G; }, lenken, schritt, malen, vorbei, laden: s => { const r = laden(s); messen(); return r; } }
      };
    }
  });
})();
