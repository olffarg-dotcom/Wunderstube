/* Katersprung †: weitere Zwischenstrecken (Wunsch Florian 01.01.2027: je zwei Varianten zu Hohlweg, Turm und Wirbel).
   Zum Hohlweg: Floßfahrt (lenken), Eissee (rutschen). Zum Turm: hohler Baum (Wandsprung), Lastenaufzug (frei laufen). Zum Wirbel: Mond (rundherum), Kaninchenbau (im Kreis ausweichen). */
window.KaterStrecken2 = function (E) {
  'use strict';
  const { x, M } = E, TAU = Math.PI * 2, { form, vieleck, kreis, oval, strich, an, TINTE } = M, zuf = (a, b) => a + Math.random() * (b - a), wahl = l => l[Math.floor(Math.random() * l.length)];
  const sanft = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }, blinkt = () => E.G.hit > 0 && Math.sin(E.G.hit * 28) < -0.2 ? 0.45 : 1, hart = () => Math.min(4, E.G.runde), oy = () => E.hoch * 0.74, streu = KaterWelt.streu;
  const holen = (c, X, Y) => { c.weg = true; c.edel ? E.diamant(X, Y) : E.taler(X, Y); }, tand = c => c.edel ? M.TAND.diamant(E.uhr, 0, E.ruhig) : M.TAND.taler(E.uhr, c.x * 0.01 || 0, E.ruhig);

  // ---------- Floßfahrt ----------
  const ufer = Y => Math.sin(Y / 260) * 34 + Math.sin(Y / 117) * 12, FB = () => Math.min(118, E.B / 2 - 62);
  const fluss = {
    titel: 'Die Floßfahrt', text: 'Hier geht es nur übers Wasser. Halte links oder rechts, dann lenkst du das Floß um die Felsen.', geste: 'seiten', dauer: 19,
    start: () => ({ t: 0, x: 0, vx: 0, weg: 0, ob: [], ta: [], n: 120, edel: 0 }), ort: s => [E.B / 2 + ufer(s.weg) + s.x, oy()],
    schritt(s, dt) {
      const G = E.G, v = 165 + hart() * 16 + s.t * 2.5; s.t += dt; s.weg += v * dt; G.extra += v * dt / 40; s.vx += E.richtung * 620 * dt; s.vx *= Math.pow(0.06, dt); s.x += s.vx * dt; const r = FB() - 24; if (Math.abs(s.x) > r) { s.x = Math.sign(s.x) * r; s.vx *= -0.45; }
      s.n -= v * dt; if (s.n <= 0 && s.t < fluss.dauer) { const Y = s.weg + oy() + 60, b = FB() - 26, art = Math.random(); let frei;
        if (art < 0.45) { const X = zuf(-b, b); s.ob.push({ art: 'fels', x: X, y: Y, r: 21 }); frei = X > 0 ? X - 62 : X + 62; }
        else if (art < 0.8) { frei = zuf(-b * 0.7, b * 0.7); for (let X = -b - 10; X <= b + 10; X += 38) if (Math.abs(X - frei) > 50) s.ob.push({ art: X & 1 ? 'fels' : 'stamm', x: X, y: Y + (streu(X) - 0.5) * 16, r: 17 }); }
        else { const X = zuf(-b * 0.6, b * 0.6); s.ob.push({ art: 'strudel', x: X, y: Y, r: 24 }); frei = X > 0 ? X - 70 : X + 70; }
        if (!s.edel && s.t > 8 && G.edel < 3) { s.edel = 1; s.ta.push({ x: frei, y: Y, edel: 1 }); } else for (let i = 0; i < 3; i++) s.ta.push({ x: frei, y: Y + (i - 1) * 30 }); s.n = v * (1.25 - 0.05 * hart()); }
      for (const o of s.ob) { const d = o.y - s.weg; if (o.art === 'strudel' && Math.abs(d) < 90) s.vx += Math.sign(o.x - s.x) * 130 * dt; if (!G.hit && Math.abs(d) < o.r + 15 && Math.abs(o.x - s.x) < o.r + 13) { if (E.stolpern()) return; } }
      for (const c of s.ta) if (!c.weg && Math.abs(c.y - s.weg) < 28 && Math.abs(c.x - s.x) < 28) holen(c, E.B / 2 + ufer(c.y) + c.x, oy());
      s.ob = s.ob.filter(o => o.y > s.weg - E.hoch * 0.4); s.ta = s.ta.filter(c => !c.weg && c.y > s.weg - 200); if (s.t > fluss.dauer && !s.ob.some(o => o.y > s.weg - 40)) E.weiter();
    },
    malen(s) {
      const B = E.B, H = E.hoch, Y0 = oy(), b = FB(), X = Y => B / 2 + ufer(s.weg + Y0 - Y); x.fillStyle = '#86ad5a'; x.fillRect(0, 0, B, H);
      const band = (w, farbe, rand) => { x.beginPath(); for (let Y = -10; Y <= H + 10; Y += 14) x.lineTo(X(Y) - w, Y); for (let Y = H + 10; Y >= -10; Y -= 14) x.lineTo(X(Y) + w, Y); x.closePath(); x.fillStyle = farbe; x.fill(); if (rand) { x.lineWidth = 2; x.stroke(); } };
      band(b + 13, '#d8c08c', 1); band(b, '#6fb3cb', 1); band(b * 0.62, '#82c2d6');
      x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 2; x.beginPath(); for (let i = Math.floor((s.weg - H * 0.3) / 34); i * 34 < s.weg + Y0 + 20; i++) { const Y = Y0 - (i * 34 - s.weg), a = B / 2 + ufer(i * 34) + (streu(i) - 0.5) * b * 1.5; x.moveTo(a - 9, Y); x.quadraticCurveTo(a, Y + 5, a + 9, Y); } x.stroke(); x.strokeStyle = TINTE;
      const pos = o => [B / 2 + ufer(o.y) + o.x, Y0 - (o.y - s.weg)];
      for (const c of s.ta) an(...pos(c), () => tand(c));
      for (const o of s.ob) an(...pos(o), () => { if (o.art === 'strudel') { form('#4f93ad', () => oval(0, 0, 30, 26), 1.6); strich('#dff2f6', 2.4, () => { for (let a = 0; a < 3; a++) { const w = -E.uhr * 4 + a * 2.1; x.moveTo(Math.cos(w) * 24, Math.sin(w) * 20); x.quadraticCurveTo(Math.cos(w + 0.9) * 18, Math.sin(w + 0.9) * 15, 0, 0); } }); } else { x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 3; x.beginPath(); x.arc(0, 2, o.r + 5, 0, 7); x.stroke(); x.strokeStyle = TINTE; x.scale(o.r / 22, o.r / 22); if (o.art === 'fels') M.OBEN.fels(); else { form('#8a5a32', () => oval(0, 0, 21, 21)); form('#dcb87e', () => oval(0, 0, 14, 14), 1.4); } } });
      for (let i = Math.floor((s.weg - H * 0.3) / 58); i * 58 < s.weg + Y0 + 60; i++) for (const d of [-1, 1]) { const Y = Y0 - (i * 58 + d * 14 - s.weg), r = 20 + Math.floor(streu(i * d + 7) * 5) * 3; E.krone(i & 1, r, B / 2 + ufer(i * 58 + d * 14) + d * (b + 22 + r), Y); }
      an(B / 2 + ufer(s.weg) + s.x, Y0, () => { x.globalAlpha = blinkt(); for (let i = 0; i < 5; i++) form(i % 2 ? '#a9733f' : '#b98552', () => x.rect(-22 + i * 9, -25, 9, 50), 1.7); strich('#e9dcc0', 2.4, () => { x.moveTo(-23, -15); x.lineTo(23, -15); x.moveTo(-23, 15); x.lineTo(23, 15); }); x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 3; x.beginPath(); x.moveTo(-20, 32); x.lineTo(-27, 50); x.moveTo(20, 32); x.lineTo(27, 50); x.stroke(); x.strokeStyle = TINTE; M.katerOben(E.richtung ? E.uhr * 7 : 0, E.uhr); }, 1, Math.max(-0.4, Math.min(0.4, s.vx / 320)));
      E.balken(s.t / fluss.dauer, '#82c2d6'); E.pfeile();
    }, druck() { }
  };

  // ---------- Eissee ----------
  const EB = () => Math.min(150, E.B / 2 - 34);
  const eis = {
    titel: 'Der Eissee', text: 'Auf dem Eis kann niemand anhalten. Jeder Tipp lässt den Kater in die andere Richtung rutschen.', geste: 'tippen', dauer: 18,
    start: () => ({ t: 0, x: 0, r: 1, weg: 0, ob: [], ta: [], n: 190, px: 0, edel: 0, spur: [], dreh: 0 }), ort: s => [E.B / 2 + s.x, oy()],
    schritt(s, dt) {
      const G = E.G, v = 170 + hart() * 15 + s.t * 2, q = 125 + hart() * 6; s.t += dt; s.weg += v * dt; G.extra += v * dt / 40; s.x += s.r * q * dt; s.dreh += (s.r * 0.6 - s.dreh) * Math.min(1, dt * 9); if (Math.abs(s.x) > EB() - 14) { s.r = -Math.sign(s.x); s.x = Math.sign(s.x) * (EB() - 14); }
      if (!E.probe) { s.spur.push([s.x, s.weg]); if (s.spur.length > 90) s.spur.shift(); }
      s.n -= v * dt; if (s.n <= 0 && s.t < eis.dauer) { const Y = s.weg + oy() + 50, b = EB() - 30, X = zuf(-b, b), art = wahl(['loch', 'loch', 'mann', 'block']); s.ob.push({ art, x: X, y: Y, r: art === 'loch' ? 27 : 18 }); if (Math.random() < 0.35 + 0.08 * hart()) { const X2 = X > 0 ? X - zuf(115, 150) : X + zuf(115, 150); if (Math.abs(X2) < b) s.ob.push({ art: 'block', x: X2, y: Y + 14, r: 18 }); }
        const tx = X > 0 ? X - 62 : X + 62, edel = !s.edel && s.t > 7 && G.edel < 3; if (edel) { s.edel = 1; s.ta.push({ x: tx, y: Y, edel: 1 }); } else for (let i = 0; i < 3; i++) s.ta.push({ x: tx + (i - 1) * 20 * (X > 0 ? -1 : 1), y: Y + (i - 1) * 28 }); s.n = v * (1.15 - 0.05 * hart()); }
      for (const o of s.ob) if (!G.hit && !o.vorbei && Math.hypot(o.x - s.x, o.y - s.weg) < o.r + 10) { o.vorbei = 1; if (E.stolpern()) return; }
      for (const c of s.ta) if (!c.weg && Math.hypot(c.x - s.x, c.y - s.weg) < 27) holen(c, E.B / 2 + c.x, oy());
      s.ob = s.ob.filter(o => o.y > s.weg - 230); s.ta = s.ta.filter(c => !c.weg && c.y > s.weg - 230); if (s.t > eis.dauer && !s.ob.some(o => o.y > s.weg - 30)) E.weiter();
    },
    malen(s) {
      const B = E.B, H = E.hoch, Y0 = oy(), b = EB(), m = B / 2; x.fillStyle = '#f2f6fa'; x.fillRect(0, 0, B, H); const g = x.createLinearGradient(m - b, 0, m + b, 0); g.addColorStop(0, '#a5d3e6'); g.addColorStop(0.5, '#d2ecf5'); g.addColorStop(1, '#a5d3e6'); x.fillStyle = g; x.fillRect(m - b, 0, b * 2, H); strich(TINTE, 2, () => { for (const d of [-1, 1]) { x.moveTo(m + d * b, 0); for (let Y = 0; Y <= H; Y += 20) x.lineTo(m + d * (b + 5 * streu(Math.floor((s.weg + Y0 - Y) / 20))), Y); } });
      strich('rgba(255,255,255,.75)', 2, () => { for (let i = Math.floor((s.weg - H * 0.3) / 70); i * 70 < s.weg + Y0 + 30; i++) { const Y = Y0 - (i * 70 - s.weg), X = m + (streu(i) - 0.5) * b * 1.6; x.moveTo(X, Y); x.lineTo(X + 26, Y - 16); x.lineTo(X + 34, Y - 34); x.moveTo(X + 26, Y - 16); x.lineTo(X + 46, Y - 12); } });
      strich('rgba(110,160,185,.6)', 2.4, () => { for (const d of [-5, 5]) s.spur.forEach(([X, Y], i) => (i ? x.lineTo : x.moveTo).call(x, m + X + d, Y0 - (Y - s.weg) + 8)); });
      for (const c of s.ta) an(m + c.x, Y0 - (c.y - s.weg), () => tand(c));
      for (const o of s.ob) an(m + o.x, Y0 - (o.y - s.weg), () => { if (o.art === 'loch') { form('#f2f9fc', () => oval(0, 0, 32, 28), 1.6); form('#2f6f8c', () => oval(0, 1, 26, 22), 2); strich('rgba(255,255,255,.6)', 2, () => x.arc(-4, -2, 12, 3.6, 5)); } else if (o.art === 'mann') { x.fillStyle = 'rgba(30,50,70,.18)'; x.beginPath(); oval(4, 7, 22, 17); x.fill(); form('#fdfeff', () => kreis(0, 4, 18)); form('#fdfeff', () => kreis(0, -9, 12), 1.8); form('#3a3040', () => kreis(0, -13, 8), 1.6); form('#e8863a', () => vieleck([[-2, -3], [2, -3], [0, 9]]), 1.2); } else { form('#9fcfe4', () => vieleck([[-18, -6], [-4, -18], [16, -12], [18, 8], [2, 18], [-16, 12]])); form('#dff3fa', () => vieleck([[-10, -5], [-3, -12], [10, -8], [2, 3]]), 1.2); } });
      for (let i = Math.floor((s.weg - H * 0.3) / 84); i * 84 < s.weg + Y0 + 60; i++) for (const d of [-1, 1]) an(m + d * (b + 30), Y0 - (i * 84 + d * 20 - s.weg), () => { for (const [r, f] of [[26, '#5d8078'], [18, '#7d9f96'], [10, '#f6fafc']]) form(f, () => { for (let q = 0; q < 16; q++) { const w = q / 16 * TAU, a = q % 2 ? r * 0.72 : r; (q ? x.lineTo : x.moveTo).call(x, Math.cos(w) * a, Math.sin(w) * a); } x.closePath(); }, 1.5); });
      an(m + s.x, Y0, () => { x.globalAlpha = blinkt(); M.katerOben(0.9, E.uhr); }, 1.1, s.dreh); KaterWelt.wetter(x, 'schnee', B, H, E.uhr, 0); E.balken(s.t / eis.dauer, '#a5d3e6');
    }, druck() { const s = E.G.s; s.r = -s.r; E.ton('schieben'); }
  };

  // ---------- Hohler Baum ----------
  const BW = () => Math.min(92, E.B / 2 - 60);
  const baum = {
    titel: 'Der hohle Baum', text: 'Der Kater läuft die Wand hinauf. Tippe, dann springt er auf die andere Seite.', geste: 'tippen', dauer: 17,
    start: () => ({ t: 0, r: -1, p: -1, weg: 0, ob: [], ta: [], n: 170, letzt: 1, edel: 0, ende: 0 }), ort: s => [E.B / 2 + s.p * (BW() - 16), E.hoch * 0.68],
    schritt(s, dt) {
      const G = E.G, v = 165 + hart() * 14 + s.t * 2.5; s.t += dt; if (s.ende) { s.ende += dt; s.weg += 260 * dt; if (s.ende > 0.8) E.weiter(); return; } s.weg += v * dt; G.extra += v * dt / 40; s.p += Math.sign(s.r - s.p) * Math.min(Math.abs(s.r - s.p), dt * 7.5);
      s.n -= v * dt; if (s.n <= 0 && s.t < baum.dauer) { const Y = s.weg + E.hoch * 0.68 + 50; s.letzt = Math.random() < 0.7 ? -s.letzt : s.letzt; s.ob.push({ art: wahl(['dorn', 'pilz', 'spinne']), s: s.letzt, y: Y }); const edel = !s.edel && s.t > 7 && G.edel < 3; if (edel) { s.edel = 1; s.ta.push({ s: -s.letzt, y: Y, edel: 1 }); } else if (Math.random() < 0.75) for (let i = 0; i < 3; i++) s.ta.push({ s: -s.letzt, y: Y + (i - 1) * 28 }); s.n = v * zuf(0.8, 1.15); }
      for (const o of s.ob) if (!G.hit && !o.vorbei && Math.abs(o.y - s.weg) < 24 && s.p * o.s > 0.35) { o.vorbei = 1; if (E.stolpern()) return; }
      for (const c of s.ta) if (!c.weg && Math.abs(c.y - s.weg) < 24 && s.p * c.s > 0.2) { const [X, Y] = baum.ort(s); holen(c, X, Y); }
      s.ob = s.ob.filter(o => o.y > s.weg - E.hoch * 0.4); s.ta = s.ta.filter(c => !c.weg && c.y > s.weg - 260); if (s.t > baum.dauer && !s.ob.some(o => o.y > s.weg - 30)) { s.ende = 0.01; s.r = 0; E.ton('fertig'); }
    },
    malen(s) {
      const B = E.B, H = E.hoch, m = B / 2, b = BW(), Y0 = H * 0.68, yy = y => Y0 - (y - s.weg); x.fillStyle = '#4a3222'; x.fillRect(0, 0, B, H); const g = x.createLinearGradient(m - b, 0, m + b, 0); g.addColorStop(0, '#8a6238'); g.addColorStop(0.5, '#c99f62'); g.addColorStop(1, '#8a6238'); x.fillStyle = g; x.fillRect(m - b, 0, b * 2, H);
      x.strokeStyle = 'rgba(74,50,34,.5)'; x.lineWidth = 2; x.beginPath(); for (let i = -4; i <= 4; i++) { for (let Y = -10; Y <= H + 20; Y += 24) { const X = m + i * b / 4.6 + Math.sin((s.weg - Y) / 70 + i * 2) * 5; (Y < 0 ? x.moveTo : x.lineTo).call(x, X, Y); } } x.stroke();
      for (let i = Math.floor((s.weg - H * 0.4) / 210); i * 210 < s.weg + Y0 + 60; i++) an(m + (i % 2 ? 0.3 : -0.34) * b, yy(i * 210), () => { form('#5b3c22', () => oval(0, 0, 24, 30), 2); form('#bfe0c8', () => oval(0, 0, 16, 22), 1.6); x.fillStyle = 'rgba(255,255,220,.13)'; x.beginPath(); vieleck([[-14, -18], [14, -18], [70, 90], [-10, 90]]); x.fill(); });
      for (const d of [-1, 1]) form('#3a2618', () => { x.moveTo(m + d * b, -10); for (let Y = -10; Y <= H + 20; Y += 18) x.lineTo(m + d * (b - 5 * streu(Math.floor((s.weg - Y) / 18) + d)), Y); x.lineTo(m + d * (B), H + 20); x.lineTo(m + d * B, -10); x.closePath(); });
      for (const c of s.ta) an(m + c.s * (b - 30), yy(c.y), () => tand(c));
      for (const o of s.ob) an(m + o.s * (b - 2), yy(o.y), () => { x.scale(-o.s, 1); if (o.art === 'dorn') for (const Y of [-13, 0, 13]) form('#5f8a3f', () => vieleck([[-2, Y - 8], [25, Y], [-2, Y + 8]]), 1.8); else if (o.art === 'pilz') { form('#f3e2c0', () => x.rect(-2, -2, 16, 7), 1.6); form('#d8863a', () => { x.ellipse(13, 0, 17, 14, 0, Math.PI, 0); x.closePath(); }); } else { const s = Math.sin(E.uhr * 6) * 3; strich(TINTE, 2.4, () => { for (const d of [-1, 1]) for (let q = 0; q < 3; q++) { x.moveTo(14, d * 5); x.quadraticCurveTo(6 + q * 9, d * (20 + s), q * 14 - 4, d * (13 + q * 3)); } }); form('#3c3556', () => kreis(14, 0, 11)); M.auge(18, -4, 1.6); M.auge(18, 4, 1.6); } });
      const X = m + s.p * (b - 16), quer = Math.abs(s.p) < 0.96 && !s.ende; an(X, Y0, () => { x.globalAlpha = blinkt(); if (s.ende) { M.kater({ uhr: E.uhr, luft: true, vy: 200 }); return; } const d = s.p < 0 ? 1 : -1; x.scale(d, 1); if (quer) { x.scale(s.r > s.p === d > 0 ? 1 : -1, 1); M.kater({ uhr: E.uhr, luft: true, vy: 120 }); } else { x.translate(-12, 14); x.rotate(-Math.PI / 2); x.scale(1, -1); M.kater({ uhr: E.uhr, lauf: E.uhr * 14 }); } }, 0.95);
      E.balken(s.t / baum.dauer);
    }, druck() { const s = E.G.s; if (!s.ende) { s.r = -s.r; E.ton('schieben'); } }
  };

  // ---------- Lastenaufzug ----------
  const AB = () => Math.min(140, E.B / 2 - 40);
  const aufzug = {
    titel: 'Der Lastenaufzug', text: 'Halte links oder rechts, dann läuft der Kater. Die Schatten auf dem Brett zeigen, wo gleich ein Sack herunterkommt.', geste: 'seiten', dauer: 19,
    start: () => ({ t: 0, x: 0, r: 1, weg: 0, ob: [], ta: [], n: 1, zahl: 0, edel: 0 }), ort: s => [E.B / 2 + s.x, E.hoch * 0.74 - 24],
    schritt(s, dt) {
      const G = E.G, b = AB(), fall = 1.25 - 0.06 * hart(), boden = E.hoch * 0.74; s.t += dt; s.weg += 95 * dt; G.extra += 95 * dt / 40; if (E.richtung) { s.r = E.richtung; s.x = Math.max(-b + 14, Math.min(b - 14, s.x + E.richtung * 200 * dt)); }
      s.n -= dt; if (s.n <= 0 && s.t < aufzug.dauer) { s.zahl++; const neu = X => s.ob.push({ art: wahl(['sack', 'sack', 'rad']), x: Math.max(-b + 18, Math.min(b - 18, X)), t: 0, d: fall }); neu(s.x + zuf(-14, 14)); if (s.zahl % 3 === 0) { neu(s.x + 62); neu(s.x - 62 < -b ? s.x + 124 : s.x - 124); } else if (Math.random() < 0.5) neu(s.x > 0 ? s.x - zuf(95, 150) : s.x + zuf(95, 150));
        const edel = !s.edel && s.t > 8 && G.edel < 3; if (edel) s.edel = 1; if (edel || Math.random() < 0.8) s.ta.push({ x: zuf(-b + 20, b - 20), t: 0, edel }); s.n = zuf(1, 1.3) - 0.05 * hart(); }
      for (const o of s.ob) { const vor = o.t; o.t += dt; if (vor < o.d && o.t >= o.d) { E.ton('plopp', 1); E.funken(E.B / 2 + o.x, boden, '#f3e9cf', 9); } if (!G.hit && o.t > o.d - 0.1 && o.t < o.d + 0.04 && Math.abs(o.x - s.x) < 29) { if (E.stolpern()) return; } }
      for (const c of s.ta) { c.t += dt; if (!c.weg && Math.abs(c.x - s.x) < 26 && c.t > 1.15) holen(c, E.B / 2 + c.x, boden - 20); }
      s.ob = s.ob.filter(o => o.t < o.d + 0.45); s.ta = s.ta.filter(c => !c.weg && c.t < 3.4); if (s.t > aufzug.dauer && !s.ob.length) E.weiter();
    },
    malen(s) {
      const B = E.B, H = E.hoch, m = B / 2, b = AB(), F = H * 0.74; x.fillStyle = '#b98f5c'; x.fillRect(0, 0, B, H); for (let i = Math.floor(s.weg / 46) - 1; i * 46 < s.weg + H + 50; i++) { const Y = H - (i * 46 - s.weg); x.fillStyle = i & 1 ? '#c49a66' : '#b08653'; x.fillRect(0, Y - 46, B, 44); } strich('rgba(74,50,34,.4)', 1.6, () => { for (let i = Math.floor(s.weg / 46) - 1; i * 46 < s.weg + H + 50; i++) { const Y = H - (i * 46 - s.weg); x.moveTo(0, Y); x.lineTo(B, Y); x.moveTo(streu(i) * B, Y); x.lineTo(streu(i) * B, Y - 46); } });
      for (let i = Math.floor(s.weg / 250) - 1; i * 250 < s.weg + H + 100; i++) { const Y = H - (i * 250 - s.weg); an(i % 2 ? B * 0.16 : B * 0.84, Y, () => { form('#8a5a32', () => { for (let q = 0; q < 24; q++) { const w = q / 24 * TAU, r = q % 4 < 2 ? 54 : 44; (q ? x.lineTo : x.moveTo).call(x, Math.cos(w) * r, Math.sin(w) * r); } x.closePath(); }); form('#b98552', () => kreis(0, 0, 32), 2); form('#5b3a22', () => kreis(0, 0, 8), 2); }, 1, E.uhr * (i % 2 ? 0.8 : -0.8)); form('#6b4a2a', () => x.rect(-4, Y + 90, B + 8, 15), 2); }
      strich('#e2cfa4', 4, () => { for (const d of [-1, 1]) { x.moveTo(m + d * (b + 4), -10); x.lineTo(m + d * (b + 4), F + 6); } }); form('#8a5a32', () => x.rect(m - b - 12, F, b * 2 + 24, 15)); form('#6b4a2a', () => x.rect(m - b - 2, F + 15, b * 2 + 4, 8), 1.8);
      for (const o of s.ob) if (o.t < o.d) { const t = o.t / o.d; x.fillStyle = `rgba(30,20,12,${0.15 + 0.4 * t})`; x.beginPath(); x.ellipse(m + o.x, F + 4, 10 + 16 * t, 3.5 + 2 * t, 0, 0, 7); x.fill(); }
      for (const c of s.ta) if (!c.weg && (c.t < 2.8 || Math.sin(c.t * 24) > 0)) an(m + c.x, c.t < 1.3 ? -20 + (F - 0) * Math.pow(c.t / 1.3, 2) : F - 20, () => tand(c));
      for (const o of s.ob) { const t = Math.min(1, o.t / o.d); an(m + o.x, o.t < o.d ? -40 + (F + 22) * t * t : F - 2, () => { if (o.t > o.d) x.globalAlpha = 1 - (o.t - o.d) / 0.45; if (o.art === 'rad') form('#8a5a32', () => { for (let q = 0; q < 20; q++) { const w = q / 20 * TAU + E.uhr * 3, r = q % 4 < 2 ? 21 : 16; (q ? x.lineTo : x.moveTo).call(x, Math.cos(w) * r, -16 + Math.sin(w) * r); } x.closePath(); }); else { const q = o.t > o.d ? 0.5 : 1; form('#f0e3c4', () => { x.moveTo(-6, -38 * q); x.quadraticCurveTo(-25, -18 * q, -19, 0); x.lineTo(19, 0); x.quadraticCurveTo(25, -18 * q, 6, -38 * q); x.closePath(); }); strich('#a8553c', 2.8, () => { x.moveTo(-8, -33 * q); x.lineTo(8, -33 * q); }); } }); }
      an(m + s.x, F, () => { x.globalAlpha = blinkt(); x.scale(s.r, 1); M.kater({ uhr: E.uhr, lauf: E.richtung ? E.uhr * 14 : 0, ruht: !E.richtung }); }); E.balken(s.t / aufzug.dauer); E.pfeile();
    }, druck() { }
  };

  // ---------- Auf dem Mond ----------
  const MR = () => Math.min(175, E.B / 2 - 8), MY = () => E.hoch * 0.48 + MR();
  const mond = {
    titel: 'Auf dem Mond', text: 'Der Riesenpilz hat den Kater auf den Mond geschleudert! Hier fliegt jeder Sprung viel weiter. Einmal rundherum und noch ein Stück, dann geht es zurück.', geste: 'tippen', lang: 2150,
    start() { const ob = [], ta = []; let n = 330, edel = E.G.edel < 3; while (n < mond.lang - 200) { const art = wahl(['krater', 'stein', 'kaefer']); ob.push({ art, p: n, w: art === 'krater' ? 30 : 13, h: art === 'krater' ? 1 : art === 'kaefer' ? 19 : 24, v: art === 'kaefer' ? -14 : 0 }); if (edel && n > 1000) { edel = false; ta.push({ p: n, h: 72, edel: 1 }); } else for (let i = -1; i < 2; i++) ta.push({ p: n + i * 32, h: 66 - Math.abs(i) * 12 }); n += zuf(185, 265) + hart() * 4; } return { t: 0, p: 0, y: 0, vy: 0, ob, ta, ende: 0, sp: 0 }; },
    ort: s => [E.B / 2, MY() - MR() - s.y - 22],
    schritt(s, dt) {
      const G = E.G, v = 125 + hart() * 8; s.t += dt; if (s.ende) { s.ende += dt; s.y += 300 * s.ende * dt; if (s.ende > 1) E.weiter(); return; } s.p += v * dt; G.extra += v * dt / 40; if (s.y > 0 || s.vy > 0) { s.vy -= 520 * dt; s.y += s.vy * dt; if (s.y <= 0) { s.y = 0; s.vy = 0; s.sp = 0; } }
      for (const o of s.ob) { o.p += o.v * dt; if (!G.hit && Math.abs(o.p - s.p) < o.w + (o.art === 'krater' ? -5 : 8) && s.y < o.h) { if (E.stolpern()) return; if (o.art === 'krater') { s.vy = 200; s.y = 1; s.sp = 1; } } }
      for (const c of s.ta) if (!c.weg && Math.abs(c.p - s.p) < 22 && Math.abs(c.h - s.y - 22) < 30) { const [X, Y] = mond.ort(s); holen(c, X, Y); }
      if (s.p > mond.lang) { s.ende = 0.01; E.ton('fertig'); }
    },
    malen(s) {
      const B = E.B, H = E.hoch, R = MR(), cx = B / 2, cy = MY(), g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d1230'); g.addColorStop(1, '#33356a'); x.fillStyle = g; x.fillRect(0, 0, B, H); const w0 = s.p / R; x.fillStyle = '#fff8dc'; for (let i = 0; i < 60; i++) { const r = R + 20 + streu(i) * H * 0.8, w = streu(i + 70) * TAU - w0 * 0.25; x.globalAlpha = 0.5 + 0.5 * Math.abs(Math.sin(E.uhr + i)); x.beginPath(); x.arc(cx + Math.cos(w) * r, cy + Math.sin(w) * r, 0.8 + streu(i + 9) * 1.3, 0, TAU); x.fill(); } x.globalAlpha = 1;
      an(B * 0.8, H * 0.17, () => { form('#5f9fc4', () => kreis(0, 0, 27), 2); x.save(); x.beginPath(); x.arc(0, 0, 26, 0, 7); x.clip(); x.fillStyle = '#8db563'; for (const [a, b, r] of [[-12, -8, 12], [10, 6, 13], [-8, 18, 8], [14, -16, 7]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } x.restore(); }); // die Erde
      x.fillStyle = 'rgba(250,240,200,.14)'; x.beginPath(); x.arc(cx, cy, R + 24, 0, 7); x.fill(); form('#e9dfb8', () => kreis(cx, cy, R), 2.6); x.save(); x.beginPath(); x.arc(cx, cy, R - 1.5, 0, 7); x.clip(); x.translate(cx, cy); x.rotate(-w0); for (let i = 0; i < 16; i++) { const r = R * (0.15 + 0.75 * streu(i + 3)), w = i * 2.4; x.fillStyle = '#d3c797'; x.beginPath(); x.arc(Math.cos(w) * r, Math.sin(w) * r, 7 + streu(i) * 15, 0, TAU); x.fill(); x.fillStyle = '#c2b584'; x.beginPath(); x.arc(Math.cos(w) * r - 2, Math.sin(w) * r - 2, 4 + streu(i) * 10, 0, TAU); x.fill(); } x.restore(); x.strokeStyle = TINTE;
      const auf = (p, h, f) => { const w = (p - s.p) / R; if (Math.abs(w) > 2) return; an(cx + Math.sin(w) * (R + h), cy - Math.cos(w) * (R + h), f, 1, w); };
      for (const c of s.ta) if (!c.weg) auf(c.p, c.h, () => tand(c));
      for (const o of s.ob) auf(o.p, 0, () => { if (o.art === 'krater') { form('#6f6650', () => { x.moveTo(-30, -3); x.quadraticCurveTo(-18, 20, 0, 20); x.quadraticCurveTo(18, 20, 30, -3); x.closePath(); }); form('#d3c797', () => { x.moveTo(-38, 3); x.quadraticCurveTo(-33, -9, -25, 1); x.closePath(); x.moveTo(38, 3); x.quadraticCurveTo(33, -9, 25, 1); x.closePath(); }, 1.8); } else if (o.art === 'stein') M.DING.stein(); else { const q = Math.sin(E.uhr * 9) * 2; strich(TINTE, 2.4, () => { for (const X of [-8, 0, 8]) { x.moveTo(X, -6); x.lineTo(X + q - 2, 1); } x.moveTo(-9, -15); x.quadraticCurveTo(-13, -25, -18 + q, -25); }); form('#8fd1a8', () => oval(0, -11, 14, 9.5)); M.auge(-9, -13, 1.8); x.fillStyle = '#4f9a78'; for (const X of [-1, 5]) { x.beginPath(); x.arc(X, -14, 2.3, 0, 7); x.fill(); } } });
      an(cx, cy - R - s.y, () => { x.globalAlpha = blinkt(); M.kater({ uhr: E.uhr, lauf: s.y > 0 ? 0 : E.uhr * 10, luft: s.y > 0 || !!s.ende, vy: s.vy * 1.4 }); }); E.balken(s.p / mond.lang, '#e9dfb8');
    }, druck() { const s = E.G.s; if (!s.ende && s.sp < 1) { s.vy = 262; s.sp = 1; E.ton('schieben'); } }
  };

  // ---------- Kaninchenbau ----------
  const TR = () => Math.min(E.B / 2 - 26, E.hoch * 0.36), TY = () => E.hoch * 0.52; // z 1 = beim Kater, 0 = weit weg
  const winkel = a => Math.atan2(Math.sin(a), Math.cos(a));
  const tunnel = {
    titel: 'Der Kaninchenbau', text: 'Kopfüber hinein! Halte links oder rechts, dann läuft der Kater an der Wand entlang. Schlüpfe durch die Lücken in den Wurzeln.', geste: 'seiten', dauer: 19,
    start: () => ({ t: 0, a: 0, ob: [], ta: [], n: 0.8, frei: 0, edel: 0, zug: 0 }), ort: s => [E.B / 2 + Math.sin(s.a) * (TR() - 20), TY() + Math.cos(s.a) * (TR() - 20)],
    schritt(s, dt) {
      const G = E.G, v = 0.5 + 0.03 * hart(); s.t += dt; s.zug += dt * v; G.extra += 4.2 * dt; s.a = winkel(s.a + E.richtung * 2.9 * dt);
      s.n -= dt; if (s.n <= 0 && s.t < tunnel.dauer) { s.frei = winkel(s.frei + zuf(0.7, 1.9) * wahl([-1, 1])); const breit = 1.15 - 0.05 * hart(); s.ob.push({ z: 0, a: s.frei, b: breit }); const edel = !s.edel && s.t > 8 && G.edel < 3; if (edel) s.edel = 1; s.ta.push({ z: 0, a: s.frei, edel }); if (!edel) s.ta.push({ z: -0.05, a: s.frei }); s.n = 1.5 - 0.06 * hart(); }
      for (const o of s.ob) { const vor = o.z; o.z += v * dt; if (vor < 1 && o.z >= 1 && !G.hit && Math.abs(winkel(s.a - o.a)) > o.b / 2 - 0.04) { if (E.stolpern()) return; } }
      for (const c of s.ta) { const vor = c.z; c.z += v * dt; if (vor < 1 && c.z >= 1 && Math.abs(winkel(s.a - c.a)) < 0.35) { const [X, Y] = tunnel.ort(s); holen(c, X, Y); } }
      s.ob = s.ob.filter(o => o.z < 1.12); s.ta = s.ta.filter(c => !c.weg && c.z < 1.1); if (s.t > tunnel.dauer && !s.ob.length) E.weiter();
    },
    malen(s) {
      const B = E.B, H = E.hoch, cx = B / 2, cy = TY(), R = TR(), rr = z => { const q = Math.max(0, z); return R * (0.1 + 0.9 * q * q * (0.35 + 0.65 * q)); }; x.fillStyle = '#5b3f28'; x.fillRect(0, 0, B, H);
      const ringe = []; for (let i = 0; i < 8; i++) ringe.push(((i + s.zug * 8) % 8) / 8 * 1.5); ringe.sort((a, b) => b - a).forEach(z => { const r = rr(z), q = Math.min(1, z); x.fillStyle = `rgb(${Math.round(36 + 92 * q)},${Math.round(22 + 64 * q)},${Math.round(16 + 38 * q)})`; x.beginPath(); for (let w = 0; w <= 28; w++) { const a = w / 28 * TAU, d = r * (1 + 0.035 * Math.sin(a * 5 + Math.round(z * 50))); x.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); } x.fill(); x.strokeStyle = 'rgba(30,18,10,.45)'; x.lineWidth = 1 + q * 2; x.stroke(); });
      const g = x.createRadialGradient(cx, cy, 2, cx, cy, R * 0.34); g.addColorStop(0, '#fff3c4'); g.addColorStop(0.25, 'rgba(255,225,150,.75)'); g.addColorStop(1, 'rgba(255,225,150,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R * 0.34, 0, 7); x.fill(); x.strokeStyle = TINTE;
      for (const o of [...s.ob].sort((a, b) => a.z - b.z)) { const r = rr(o.z), d = 5 + r * 0.24, w = Math.PI / 2 - o.a; x.globalAlpha = o.z > 1 ? Math.max(0, 1 - (o.z - 1) * 8) : 1; x.lineCap = 'butt'; for (const [f, br] of [[TINTE, d + 4], ['#9a6434', d]]) { x.strokeStyle = f; x.lineWidth = br; x.beginPath(); x.arc(cx, cy, r - d * 0.4, w + o.b / 2 - (f === TINTE ? 0.02 : 0), w - o.b / 2 + TAU + (f === TINTE ? 0.02 : 0)); x.stroke(); } x.strokeStyle = '#c08a52'; x.lineWidth = Math.max(1, d * 0.16); x.beginPath(); x.arc(cx, cy, r - d * 0.55, w + o.b / 2 + 0.06, w - o.b / 2 + TAU - 0.06); x.stroke(); x.lineCap = 'round'; x.strokeStyle = TINTE; x.globalAlpha = 1; }
      for (const c of s.ta) if (c.z > 0.05) { const r = rr(c.z) - 14 * c.z; an(cx + Math.sin(c.a) * r, cy + Math.cos(c.a) * r, () => tand(c), 0.3 + 0.75 * c.z); }
      an(cx + Math.sin(s.a) * R, cy + Math.cos(s.a) * R, () => { x.globalAlpha = blinkt(); if (E.richtung) x.scale(E.richtung, 1); M.kater({ uhr: E.uhr, lauf: E.uhr * 13 }); }, 1.05, -s.a); E.balken(s.t / tunnel.dauer, '#c08a52'); E.pfeile();
    }, druck() { }
  };
  return { fluss, eis, baum, aufzug, mond, tunnel };
};
