/* Katersprung †: die Zwischenstrecken (Drachenflug, Hohlweg von oben, Turm, Zauberwirbel, Zauberer).
   Jede Strecke: { titel, text, geste, start() → Zustand, schritt(s, dt), malen(s), druck(px, py), ort(s) }. E ist die Werkbank aus katersprung.js.
   Der Zauberer folgt dem Märchen (Grimm 1812): Elefant, Löwe, Maus, die der Kater fängt; seine Sprüche stehen so im Buch. Spielregeln † */
window.KaterStrecken = function (E) {
  'use strict';
  const { x, M } = E, TAU = Math.PI * 2, zuf = (a, b) => a + Math.random() * (b - a), wahl = l => l[Math.floor(Math.random() * l.length)];
  const nah = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t)), sanft = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  const blinkt = G => G.hit > 0 && Math.sin(G.hit * 28) < -0.2 ? 0.45 : 1;

  // ---------- Drachenflug ----------
  const drache = {
    titel: 'Drachenflug', text: 'Halten steigt, loslassen sinkt. Ein Treffer kostet kein Herz, dann fliegt der Drache heim.', geste: 'halten', dauer: 14,
    start: () => ({ ph: 'ruf', t: 0, weg: 0, y: 70, vy: 0, ob: [], ta: [], n: 0.3 }),
    ort: s => [E.KX, E.GY - (s.ph === 'flug' ? s.y : 24)],
    schritt(s, dt) {
      const G = E.G, v = s.ph === 'flug' ? Math.min(400, G.v * 1.15 + 50) : 140; s.t += dt; s.weg += v * dt; G.extra += v * dt / 40;
      if (s.ph === 'ruf') { if (s.t > 1.15 && !s.da) { s.da = 1; E.ton('fertig'); E.funken(E.KX, E.GY - 105, '#a0e8f0', 16); } if (s.t > 2.1) { s.ph = 'flug'; s.t = 0; s.y = 70; s.vy = 150; G.y = 0; E.tafel('drache'); } return; }
      const oben = Math.min(360, E.GY - 50); s.vy += (E.halten ? 820 : -640) * dt; s.vy = Math.max(-250, Math.min(250, s.vy)); s.y += s.vy * dt; if (s.y < 38) { s.y = 38; s.vy = Math.max(0, s.vy); } if (s.y > oben) { s.y = oben; s.vy = Math.min(0, s.vy); }
      s.n -= dt; if (s.n <= 0 && s.t < drache.dauer - 2.6) {
        const X = E.B + 60, art = Math.random(), luft = oben - 20; let mitte;
        if (art < 0.4) { const h = zuf(0.25, 0.52) * luft; s.ob.push({ art: 'zinne', x: X, h }); mitte = h + 75; if (luft - h > 190 && Math.random() < 0.5) s.ob.push({ art: 'wolke', x: X + 10, y: h + 175 }); }
        else if (art < 0.75) { const y = zuf(0.3, 0.85) * luft; s.ob.push({ art: 'wolke', x: X, y }); mitte = y > luft * 0.55 ? y - 80 : y + 85; }
        else { const y = zuf(0.25, 0.8) * luft; for (let i = 0; i < 3; i++) s.ob.push({ art: 'kraehe', x: X + i * 34, y: y + (i % 2) * 20 }); mitte = y > luft * 0.5 ? y - 75 : y + 90; }
        for (let i = 0; i < 4; i++) s.ta.push({ x: X + i * 34 - 50, y: Math.max(40, Math.min(oben, mitte + Math.sin(i / 3 * Math.PI) * 12)) }); s.n = 1.9 - 0.1 * Math.min(3, G.runde);
      }
      for (const o of s.ob) { o.x -= v * dt * (o.art === 'kraehe' ? 1.12 : 1); const dx = Math.abs(o.x - E.KX - 10), my = s.y - 12; if (!o.vorbei && (o.art === 'zinne' ? dx < 46 && my - 14 < o.h + 6 : o.art === 'wolke' ? dx < 48 && Math.abs(my - o.y - 4) < 27 : dx < 42 && Math.abs(my - o.y) < 20)) { E.ton('nein'); E.ruck(); return drache.absitzen(s, true); } }
      for (const c of s.ta) { c.x -= v * dt; if (!c.weg && Math.abs(c.x - E.KX - 8) < 46 && Math.abs(c.y - s.y) < 34) { c.weg = true; E.taler(c.x, E.GY - c.y); } }
      s.ob = s.ob.filter(o => o.x > -60); s.ta = s.ta.filter(c => c.x > -20 && !c.weg);
      if (s.t > drache.dauer) drache.absitzen(s, false);
    },
    absitzen(s, treffer) { const G = E.G; G.versatz += s.weg; G.abflug = { x: E.KX, y: s.y, t: 0 }; G.y = s.y; G.vy = 230; G.spruenge = 1; G.schweben = Math.max(G.schweben, 2.5); G.hit = 1; E.ruf(treffer ? 'Der Drache fliegt heim' : 'Danke, Drache!'); E.lauf(); },
    malen(s) {
      const G = E.G; E.landschaft(s.weg);
      for (const o of s.ob) M.an(o.x, E.GY - (o.art === 'zinne' ? 0 : o.y), () => o.art === 'zinne' ? M.zinne(o.h) : o.art === 'wolke' ? M.wolke(E.uhr) : M.DING.kraehe(o, E.uhr));
      for (const c of s.ta) M.an(c.x, E.GY - c.y, () => M.TAND.taler(E.uhr, c.x * 0.01, E.ruhig));
      if (s.ph === 'ruf') {
        const t = s.t, rein = sanft((t - 1.2) / 0.7), hops = sanft((t - 1.55) / 0.5);
        if (t > 1.2) M.an(nah(-110, E.KX, rein), E.GY - nah(190, 70, rein), () => M.drache(E.uhr, 0.15 * (1 - rein)));
        M.an(E.KX, E.GY - nah(0, 66, hops) - Math.sin(hops * Math.PI) * 40, () => M.kater({ uhr: E.uhr, lauf: E.uhr * 11, luft: hops > 0 && hops < 1, reitet: hops >= 1, vy: 200 * (0.5 - hops) }));
        if (t < 1.25) for (let i = 0; i < 3; i++) { const w = i / 3 * TAU + t * t * 7, r = 44 * (1 - sanft((t - 0.5) / 0.65)); M.an(E.KX + Math.cos(w) * r, E.GY - 30 - 75 * sanft(t / 0.5) + Math.sin(w) * r * 0.6, () => M.TAND.diamant(E.uhr, 0, E.ruhig), 1.1); }
        if (t > 1.05 && t < 1.4) { x.fillStyle = `rgba(255,252,235,${0.85 * (1 - Math.abs(t - 1.15) / 0.25)})`; if (t < 1.4 && Math.abs(t - 1.15) < 0.25) x.fillRect(0, 0, E.B, E.hoch); }
      } else { const n = Math.max(-0.25, Math.min(0.25, -s.vy / 900)); M.an(E.KX, E.GY - s.y, () => { M.drache(E.uhr, n); M.an(0, 6, () => M.kater({ uhr: E.uhr, reitet: true })); }); E.balken(1 - s.t / drache.dauer, '#7fd3e0'); }
    },
    druck() { }
  };

  // ---------- Hohlweg von oben ----------
  const spur = () => Math.min(78, (E.B - 50) / 3), spurX = b => E.B / 2 + (b - 1) * spur(), oy = () => E.hoch * 0.74;
  const kronen = new Map(), krone = (art, r, X, Y) => { // einmal zeichnen, dann nur noch kopieren: hält den Lauf flüssig
    const nr = art * 100 + r, g = r * 1.2 + 4; let c = kronen.get(nr);
    if (!c) { c = document.createElement('canvas'); c.width = c.height = Math.ceil(g * 6); const y = c.getContext('2d'); y.scale(3, 3); y.translate(g, g); y.strokeStyle = M.TINTE; y.lineWidth = 2; y.fillStyle = art ? '#4f7350' : '#5d8258'; y.beginPath(); for (let j = 0; j < 7; j++) { const a = Math.cos(j / 7 * TAU) * r * 0.55, b = Math.sin(j / 7 * TAU) * r * 0.55; y.moveTo(a + r * 0.55, b); y.arc(a, b, r * 0.55, 0, TAU); } y.fill(); y.stroke(); y.fillStyle = '#6f9a63'; y.beginPath(); y.arc(-r * 0.1, -r * 0.1, r * 0.68, 0, TAU); y.fill(); kronen.set(nr, c); }
    x.drawImage(c, X - g, Y - g, g * 2, g * 2);
  };
  const oben = {
    titel: 'Der Hohlweg', text: 'Jetzt schaust du von oben. Tippe links oder rechts, dann wechselt der Kater die Spur.', geste: 'seiten', dauer: 17,
    start: () => ({ t: 0, bahn: 1, bx: 1, weg: 0, ob: [], ta: [], n: 40, frei: 1, edel: 0 }),
    ort: s => [spurX(s.bx), oy()],
    tempo: () => Math.min(360, 165 + E.G.v * 0.32 + E.G.runde * 18),
    reihe(s) { // Mindestens eine Spur bleibt frei, und sie liegt höchstens eine Spur neben der letzten
      const f = Math.max(0, Math.min(2, s.frei + wahl([-1, 0, 1, s.frei === 0 ? 1 : -1]))), zu = [0, 1, 2].filter(b => b !== f), r = Math.random(), weit = oy() + 70, neu = (art, b, w, h, f = 1) => s.ob.push({ art, b, w, h, f, y: oy() - weit * f });
      if (r < 0.28 && f !== 1) neu('stamm', f === 0 ? 1.5 : 0.5, 2 * spur() - 14, 20);
      else if (r < 0.5 && s.t > 4) neu('kutsche', wahl(zu), 34, 92, 1.45);
      else for (const b of Math.random() < 0.3 + 0.15 * E.G.runde + s.t / 40 ? zu : [wahl(zu)]) { const art = wahl(['fels', 'busch', 'pfuetze', 'igel']); neu(art, b, art === 'igel' ? 32 : 42, 30); }
      if (!s.edel && s.t > 7 && E.G.edel < 3) { s.edel = 1; s.ta.push({ b: f, y: -70, edel: 1 }); } else if (Math.random() < 0.7) for (let i = 0; i < 3; i++) s.ta.push({ b: f, y: -70 - (i - 1) * 32 });
      s.frei = f; s.n = oben.tempo() * zuf(0.78, 1);
    },
    schritt(s, dt) {
      const G = E.G, v = oben.tempo(); s.t += dt; s.weg += v * dt; G.extra += v * dt / 40; s.bx += Math.sign(s.bahn - s.bx) * Math.min(Math.abs(s.bahn - s.bx), dt * 8); s.n -= v * dt;
      if (s.n <= 0 && s.t < oben.dauer) oben.reihe(s);
      const X = spurX(s.bx), Y = oy();
      for (const o of s.ob) { o.y += v * o.f * dt; if (!o.vorbei && !G.hit && Math.abs(spurX(o.b) - X) < o.w / 2 + 9 && Math.abs(o.y - Y) < o.h / 2 + 11) { o.vorbei = true; if (E.stolpern()) return; } }
      for (const c of s.ta) { c.y += v * dt; if (!c.weg && Math.abs(spurX(c.b) - X) < 26 && Math.abs(c.y - Y) < 24) { c.weg = true; c.edel ? E.diamant(X, c.y) : E.taler(X, c.y); } }
      s.ob = s.ob.filter(o => o.y < E.hoch + 80); s.ta = s.ta.filter(c => c.y < E.hoch + 20 && !c.weg);
      if (s.t >= oben.dauer && !s.ob.some(o => o.y < Y + 30)) E.weiter();
    },
    malen(s) {
      const B = E.B, H = E.hoch, br = spur() * 1.5 + 12, m = B / 2;
      x.fillStyle = '#7d9a5c'; x.fillRect(0, 0, B, H); x.fillStyle = '#8c6f48'; x.fillRect(m - br - 10, 0, br * 2 + 20, H); x.fillStyle = '#d2b278'; x.fillRect(m - br, 0, br * 2, H); x.strokeStyle = M.TINTE; x.lineWidth = 2; x.beginPath(); for (const d of [-1, 1]) { x.moveTo(m + d * (br + 10), 0); x.lineTo(m + d * (br + 10), H); } x.stroke();
      x.strokeStyle = 'rgba(90,62,30,.35)'; x.lineWidth = 2; x.setLineDash([16, 26]); x.lineDashOffset = -s.weg % 42; x.beginPath(); for (const d of [-0.5, 0.5]) { x.moveTo(m + d * spur(), 0); x.lineTo(m + d * spur(), H); } x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(90,62,30,.28)'; for (let i = Math.floor((s.weg - H) / 57); i * 57 < s.weg + 20; i++) { const Y = s.weg - i * 57, X = m + (((i * 71) % 100 + 100) % 100 - 50) / 50 * br * 0.9; x.beginPath(); x.ellipse(X, Y, 4, 2.4, 0, 0, TAU); x.fill(); }
      for (const o of s.ob) M.an(spurX(o.b), o.y, () => { if (o.art === 'stamm') x.scale(o.w / 92, 1); M.OBEN[o.art](E.uhr); });
      for (const c of s.ta) M.an(spurX(c.b), c.y, () => c.edel ? M.TAND.diamant(E.uhr, 0, E.ruhig) : M.TAND.taler(E.uhr, c.b, E.ruhig));
      M.an(spurX(s.bx), oy(), () => { x.globalAlpha = blinkt(E.G); M.katerOben(E.uhr * (E.G.bl || E.G.tafel ? 9 : 14), E.uhr); }, 1.15, (s.bahn - s.bx) * 0.35);
      for (let i = Math.floor((s.weg - H) / 62) - 1; i * 62 < s.weg + 60; i++) for (const d of [-1, 1]) { const Y = s.weg - i * 62 + (d > 0 ? 28 : 0), r = 24 + ((i * 13 + d) % 5 + 5) % 5 * 3, X = m + d * (br + 20 + r + ((i * 29) % 11 + 11) % 11); krone(i & 1, r, X, Y); } // Baumkronen am Rand
      E.balken(s.t / oben.dauer); E.pfeile();
    },
    druck(px, py, r) { const s = E.G.s, alt = s.bahn; s.bahn = Math.max(0, Math.min(2, s.bahn + (r || (px < E.B / 2 ? -1 : 1)))); if (alt !== s.bahn) E.ton('schieben'); }
  };

  // ---------- Turm ----------
  const FH = 106, tb = () => Math.min(E.B - 36, 350), tl = () => (E.B - tb()) / 2, KLETTERN = 0.55;
  const turm = {
    titel: 'Der Turm', text: 'Der Kater läuft von Wand zu Wand und klettert jede Leiter hinauf. Tippe, um über Ratten und Geister zu springen.', geste: 'tippen', hoehe: 7,
    start() {
      const W = tb(), et = [], n = turm.hoehe;
      for (let i = 0; i < n; i++) { // Leitern abwechselnd rechts und links, dazwischen die Bewohner
        const re = i % 2 === 0, L = re ? W - zuf(30, 55) : zuf(30, 55), von = i ? et[i - 1].leiter : 24, a = Math.min(von, L) + (re ? 84 : 34), b = Math.max(von, L) - (re ? 34 : 84), e = { leiter: L, geg: [], ta: [], deko: i * 7 + 3 };
        if (i) { const art = wahl(['ratte', 'geist']); if (i > 2 && Math.random() < 0.6 && b - a > 130) { const T = re ? b - 8 : a + 8; e.geg.push({ art: 'topf', x: T, r: 1, v: 0, w: 9, h: 20 }); e.geg.push({ art, x: (a + b) / 2, r: re ? -1 : 1, v: 24, von: re ? a : T + 70, bis: re ? T - 70 : b, w: 11, h: art === 'geist' ? 26 : 17 }); } else e.geg.push({ art, x: re ? b : a, r: 1, v: 30 + Math.min(20, i * 3), von: a, bis: b, w: 11, h: art === 'geist' ? 26 : 17 }); }
        if (i === 4 && E.G.edel < 3) e.ta.push({ x: (a + b) / 2, y: 46, edel: 1 }); else for (let j = 0; j < 3; j++) e.ta.push({ x: (a + b) / 2 + (j - 1) * 30, y: i % 2 ? 24 : 24 + (j === 1 ? 30 : 16) }); et.push(e);
      }
      return { et, e: 0, x: 24, r: 1, y: 0, vy: 0, kl: 0, kam: 0, t: 0, ende: 0 };
    },
    ort: s => [tl() + s.x, E.hoch * 0.7 - (s.e * FH + s.y - s.kam) - 22],
    schritt(s, dt) {
      const G = E.G, v = Math.min(165, 105 + G.v * 0.1 + G.runde * 5); s.t += dt; const ziel = s.e * FH + (s.kl ? s.y : 0); s.kam += (ziel - s.kam) * Math.min(1, dt * 6);
      if (s.ende) { s.ende += dt; if (s.ende > 0.9) E.weiter(); return; }
      const e = s.et[s.e];
      if (s.kl) { s.kl += dt; s.y = FH * sanft(s.kl / KLETTERN); G.extra += dt * 3; if (s.kl >= KLETTERN) { s.kl = 0; s.y = 0; s.e++; s.r = s.x > tb() / 2 ? -1 : 1; if (s.e >= s.et.length) { s.e = s.et.length; s.ende = 0.01; E.ton('fertig'); } } return; }
      G.extra += v * dt / 40; s.x += s.r * v * dt; if (s.x < 12) { s.x = 12; s.r = 1; } if (s.x > tb() - 12) { s.x = tb() - 12; s.r = -1; }
      if (s.y > 0 || s.vy > 0) { s.vy -= 1150 * dt; s.y += s.vy * dt; if (s.y <= 0) { s.y = 0; s.vy = 0; } }
      if (s.y < 14 && Math.abs(s.x - e.leiter) < 6) { s.x = e.leiter; s.kl = 0.001; s.y = 0; s.vy = 0; E.ton('einrasten'); return; }
      for (const g of e.geg) { if (g.v) { g.x += g.r * g.v * dt; if (g.x < g.von) { g.x = g.von; g.r = 1; } if (g.x > g.bis) { g.x = g.bis; g.r = -1; } } if (!G.hit && Math.abs(g.x - s.x) < g.w + 8 && s.y < g.h) { if (E.stolpern()) return; } }
      for (const c of e.ta) if (!c.weg && Math.abs(c.x - s.x) < 20 && Math.abs(s.y + 20 - c.y) < 24) { c.weg = true; const [X, Y] = turm.ort(s); c.edel ? E.diamant(X, Y) : E.taler(X, Y); }
    },
    malen(s) {
      const B = E.B, H = E.hoch, W = tb(), L = tl(), fuss = i => H * 0.7 - (i * FH - s.kam); const h = x.createLinearGradient(0, 0, 0, H); h.addColorStop(0, '#5b5478'); h.addColorStop(1, '#c69a86'); x.fillStyle = h; x.fillRect(0, 0, B, H);
      for (let i = -2; i <= s.et.length; i++) {
        const Y = fuss(i), e = s.et[i]; if (Y < -10 || Y - FH > H + 10) continue;
        if (i === s.et.length) { M.form('#a8937a', () => x.rect(L - 8, Y, W + 16, 12)); for (let q = 0; q < 7; q++) M.form('#a8937a', () => x.rect(L - 8 + q * (W + 16 - 24) / 6, Y - 16, 24, 17), 1.8); M.an(L + W / 2, Y, () => { M.strich('#6b4a2a', 3, () => { x.moveTo(0, 0); x.lineTo(0, -84); }); const w = Math.sin(E.uhr * 4) * 4; M.form('#a8392c', () => { x.moveTo(1, -84); x.quadraticCurveTo(20, -90 + w, 38, -76 + w); x.quadraticCurveTo(20, -66 + w, 1, -60); x.closePath(); }); }); continue; }
        x.fillStyle = i < 0 ? '#4e463f' : ['#8a7a68', '#7d7280', '#86785f'][(i + 3) % 3]; x.fillRect(L, Y - FH, W, FH); x.strokeStyle = 'rgba(42,33,24,.22)'; x.lineWidth = 1.2; x.beginPath(); for (let q = 0; q < 4; q++) for (let z = 0; z < W; z += 46) { const X = L + z + (q % 2) * 23; x.moveTo(X, Y - FH + q * 26); x.lineTo(X, Y - FH + q * 26 + 26); } for (let q = 1; q < 4; q++) { x.moveTo(L, Y - FH + q * 26); x.lineTo(L + W, Y - FH + q * 26); } x.stroke(); x.strokeStyle = M.TINTE;
        if (e) {
          M.an(L + W * (i % 2 ? 0.38 : 0.62), Y - 66, () => { M.form('#3a4468', () => { x.moveTo(-11, 20); x.lineTo(-11, -6); x.arc(0, -6, 11, Math.PI, 0); x.lineTo(11, 20); x.closePath(); }, 2); x.fillStyle = '#f3e9cf'; x.beginPath(); x.arc(3, -2, 4, 0, TAU); x.fill(); });
          M.an(L + W * (i % 2 ? 0.66 : 0.3), Y - 56, () => { M.form('#4a4654', () => x.rect(-7, 0, 14, 4), 1.4); M.form('#f7efdc', () => x.rect(-2.5, -11, 5, 11), 1.3); M.form('#f6a53b', () => M.oval(0, -16 - Math.sin(E.uhr * 11 + i) * 0.8, 2.6, 4.6), 1); x.fillStyle = 'rgba(246,200,110,.16)'; x.beginPath(); x.arc(0, -14, 30, 0, TAU); x.fill(); });
        }
      }
      for (let i = 0; i < s.et.length; i++) { const e = s.et[i], Y = fuss(i); if (Y < -FH || Y - FH > H + 20) continue; M.an(L + e.leiter, Y, () => M.TURM.leiter(FH + 4)); }
      for (let i = -1; i < s.et.length; i++) { const Y = fuss(i); if (Y < -20 || Y > H + 20) continue; M.form('#6b5138', () => x.rect(L, Y, W, 9), 1.8); if (i < 0) continue; const u = s.et[i - 1]; if (u) M.an(L + u.leiter, Y + 9, () => M.TURM.leiter(18)); }
      M.form('#a8937a', () => { x.rect(L - 12, Math.max(-20, fuss(s.et.length)), 12, H + 60); x.rect(L + W, Math.max(-20, fuss(s.et.length)), 12, H + 60); });
      for (let i = 0; i < s.et.length; i++) { const e = s.et[i], Y = fuss(i); if (Y < -FH || Y > H + 60) continue; for (const c of e.ta) if (!c.weg) M.an(L + c.x, Y - c.y, () => c.edel ? M.TAND.diamant(E.uhr, 0, E.ruhig) : M.TAND.taler(E.uhr, c.x, E.ruhig), 0.9); for (const g of e.geg) M.an(L + g.x, Y, () => M.TURM[g.art](E.uhr, g.r)); }
      const X = L + s.x, Y = fuss(s.e) - s.y; M.an(X, Y, () => { x.globalAlpha = blinkt(E.G); x.scale((s.ende ? 1 : s.r) * 0.92, 0.92); M.kater({ uhr: E.uhr, lauf: s.kl ? E.uhr * 16 : E.uhr * 11, luft: s.y > 0 && !s.kl, vy: s.vy, ruht: !!s.ende }); });
      E.balken((s.e + s.y / FH) / s.et.length);
    },
    druck() { const s = E.G.s; if (!s.kl && !s.ende && s.y <= 0) { s.vy = 345; E.ton('schieben'); } }
  };

  // ---------- Zauberwirbel ----------
  const MITTE = 30, R0 = () => Math.min(E.B / 2 - 24, E.hoch / 2 - 62), umd = () => Math.max(2, (R0() - MITTE) / 42) * TAU, rad = w => R0() - (R0() - MITTE) * w / umd(), zeit = () => Math.min(165, 100 + E.G.v * 0.1 + E.G.runde * 8);
  const punkt = (w, b) => { const r = rad(w) + b * 10.5; return [E.B / 2 + Math.cos(w - 1.2) * r, E.hoch / 2 + 12 + Math.sin(w - 1.2) * r]; };
  let spirale = null;
  const lupe = () => Math.max(1, Math.min(1.5, E.hoch / 470)); // näher heran, die Kamera folgt dem Kater halb
  const sicht = (s, X, Y) => { const z = lupe(), cx = E.B / 2, cy = E.hoch / 2 + 12, [KXx, KY] = punkt(Math.min(s.w, umd()), s.bp), f = s.fall ? 0.45 * (1 - sanft(s.fall / 0.75)) : 0.45; return [cx + (X - cx - (KXx - cx) * f) * z, cy + (Y - cy - (KY - cy) * f) * z]; };
  const wirbel = {
    titel: 'Der Zauberwirbel', text: 'Ein Wirbel zieht den Kater in die Mitte. Tippe, dann wechselt er zwischen der inneren und der äußeren Bahn.', geste: 'tippen',
    start() {
      const v = zeit(), ob = [], ta = []; let w = 0, weg = 0, n = v * 1.7, b = 1, edel = E.G.edel < 3; const ende = umd() - 1.2;
      while (w < ende) { const d = 3; w += d / rad(w); weg += d; if (weg < n) continue; b = Math.random() < 0.72 ? -b : b; ob.push({ w, b, art: wahl(['stern', 'stein', 'flamme']) }); if (edel && w > ende * 0.55) { edel = false; ta.push({ w, b: -b, edel: 1 }); } else if (Math.random() < 0.75) for (const q of [-16, 0, 16]) ta.push({ w: w + q / rad(w), b: -b }); n = weg + v * zuf(0.78, 1.15); }
      return { w: 0, b: 1, bp: 1, t: 0, ob, ta, fall: 0 };
    },
    ort: s => sicht(s, ...punkt(s.w, s.bp)),
    schritt(s, dt) {
      const G = E.G, v = zeit(); s.t += dt; if (s.fall) { s.fall += dt; if (s.fall > 0.9) E.weiter(); return; }
      s.w += v * dt / rad(s.w); G.extra += v * dt / 40; s.bp += Math.sign(s.b - s.bp) * Math.min(Math.abs(s.b - s.bp), dt * 14);
      for (const o of s.ob) if (!o.vorbei && !G.hit && Math.abs(o.w - s.w) * rad(s.w) < 12 && Math.abs(o.b - s.bp) < 1.3) { o.vorbei = true; if (E.stolpern()) return; }
      for (const c of s.ta) if (!c.weg && Math.abs(c.w - s.w) * rad(s.w) < 13 && Math.abs(c.b - s.bp) < 1.2) { c.weg = true; const [X, Y] = sicht(s, ...punkt(c.w, c.b)); c.edel ? E.diamant(X, Y) : E.taler(X, Y); }
      if (s.w >= umd()) { s.fall = 0.01; E.ton('licht'); }
    },
    malen(s) {
      const B = E.B, H = E.hoch, cx = B / 2, cy = H / 2 + 12, dreh = E.ruhig ? 0 : E.uhr * 0.5, g = x.createRadialGradient(cx, cy, 10, cx, cy, Math.max(B, H) * 0.7); g.addColorStop(0, '#120b24'); g.addColorStop(0.45, '#3b2a63'); g.addColorStop(1, '#6a5590'); x.fillStyle = g; x.fillRect(0, 0, B, H);
      const z = lupe(), [nx, ny] = sicht(s, 0, 0); x.save(); x.translate(nx, ny); x.scale(z, z);
      x.strokeStyle = 'rgba(205,188,232,.16)'; x.lineWidth = 9; for (let a = 0; a < 5; a++) { x.beginPath(); for (let i = 0; i <= 40; i++) { const r = 14 + i * Math.max(B, H) / 30, w = a / 5 * TAU + dreh + i * 0.24; x.lineTo(cx + Math.cos(w) * r, cy + Math.sin(w) * r); } x.stroke(); }
      x.fillStyle = 'rgba(255,248,220,.8)'; for (let i = 0; i < 40; i++) { const r = R0() + 24 + (i * 47) % 190, w = i * 2.4 + dreh * 0.3; x.beginPath(); x.arc(cx + Math.cos(w) * r, cy + Math.sin(w) * r, 1 + i % 3 * 0.5, 0, TAU); x.fill(); }
      if (!spirale || spirale.B !== B || spirale.H !== H) { const p = new Path2D(), n = Math.ceil(umd() * 12); for (let i = 0; i <= n; i++) p.lineTo(...punkt(umd() * i / n, 0)); spirale = { B, H, p }; }
      const bahn = (br, farbe) => { x.strokeStyle = farbe; x.lineWidth = br; x.stroke(spirale.p); };
      bahn(41, M.TINTE); bahn(37, '#b7a4d6'); bahn(1.4, 'rgba(42,33,24,.4)');
      M.an(cx, cy, () => { const r = MITTE - 8; M.form('#0c0718', () => M.kreis(0, 0, r + 2), 2); x.strokeStyle = '#cdbce8'; x.lineWidth = 2; for (let a = 0; a < 3; a++) { x.beginPath(); x.arc(0, 0, 5 + a * 6, dreh * 4 + a * 2, dreh * 4 + a * 2 + 3.6); x.stroke(); } });
      for (const c of s.ta) if (!c.weg && c.w > s.w - 0.4) { const [X, Y] = punkt(c.w, c.b); M.an(X, Y, () => c.edel ? M.TAND.diamant(E.uhr, 0, E.ruhig) : M.TAND.taler(E.uhr, c.w, E.ruhig), c.edel ? 0.75 : 0.62); }
      for (const o of s.ob) { const [X, Y] = punkt(o.w, o.b); M.an(X, Y, () => { if (o.art === 'stein') { x.scale(0.62, 0.62); x.translate(0, 12); M.DING.stein(); } else if (o.art === 'flamme') { const f = Math.sin(E.uhr * 13 + o.w) * 1.5; M.form('#d8632f', () => { x.moveTo(0, -12 - f); x.quadraticCurveTo(11, 1, 6, 8); x.quadraticCurveTo(0, 11, -6, 8); x.quadraticCurveTo(-11, 1, 0, -12 - f); }, 1.7); M.form('#ffd95e', () => M.oval(0, 4, 3, 5), 0); } else { x.rotate(E.ruhig ? 0 : E.uhr * 3); M.form('#8fe0ec', () => { for (let i = 0; i < 10; i++) { const w = i / 10 * TAU, r = i % 2 ? 5 : 11; (i ? x.lineTo : x.moveTo).call(x, Math.cos(w) * r, Math.sin(w) * r); } x.closePath(); }, 1.7); } }); }
      if (s.fall) { const t = sanft(s.fall / 0.75), [X, Y] = punkt(umd(), s.bp); M.an(nah(X, cx, t), nah(Y, cy, t), () => M.katerOben(0, E.uhr), 0.64 * (1 - t) + 0.02, s.w + t * 9); } else { const [X, Y] = punkt(s.w, s.bp); M.an(X, Y, () => { x.globalAlpha = blinkt(E.G); M.katerOben(E.uhr * 15, E.uhr); }, 0.64, s.w - 1.2 + Math.PI); }
      x.restore(); E.balken(s.w / umd(), '#b7a4d6');
    },
    druck() { const s = E.G.s; if (!s.fall) { s.b = -s.b; E.ton('drehen'); } }
  };

  // ---------- Der Zauberer ----------
  const TIERE = ['elefant', 'loewe', 'maus'], LOEWE = 13;
  const zauberer = {
    titel: 'Der Zauberer', text: 'Er kann sich in jedes Tier verwandeln. Halte durch, bis er sich klein genug macht.', geste: '', lauf: true,
    start: () => ({ ph: -1, gestalt: 'mensch', puff: 0, t: 0, weg: 0, n: 0, stampf: 0, dist: 0, heb: 0, kx: 0 }),
    ort: s => [s.ph === 1 ? E.B - E.KX - s.kx : E.KX, E.GY - 24],
    spiegel: s => s.ph === 1,
    phase(s) { const G = E.G; s.t = 0; s.n = 0.9; s.stampf = 0; s.heb = 0; G.ob = []; G.ta = []; if (s.ph === 2) s.dist = Math.min(215, E.B - E.KX - 50); E.tafel(TIERE[s.ph]); },
    schritt(s, dt) {
      const G = E.G; s.t += dt; s.kx += ((s.ph === 1 ? 52 : 0) - s.kx) * Math.min(1, dt * 4);
      if (s.puff) { const v = s.puff; s.puff += dt; if (v < 0.45 && s.puff >= 0.45) { s.ph++; s.gestalt = s.ph > 2 ? '' : TIERE[s.ph]; } E.physik(dt); if (s.puff >= 1) { s.puff = 0; if (s.ph > 2) zauberer.sieg(s); else zauberer.phase(s); } return; }
      if (s.ph < 0) { E.physik(dt); if (s.t > 0.5) zauberer.wandeln(s); return; }
      if (s.ph > 2) { E.physik(dt); if (s.t > 2) { E.sieg(); E.weiter(); } return; }
      const r = Math.min(3, G.runde);
      if (s.ph === 0) { // Elefant: stampft, Wellen laufen über den Boden
        const zahl = 6 + r; s.n -= dt; s.heb = s.stampf < zahl ? Math.max(0, Math.min(1, 1 - Math.abs(s.n - 0.22) / 0.34)) : 0;
        if (s.n <= 0 && s.stampf < zahl) { s.stampf++; E.ton('einrasten'); E.ruck(); const X = E.B - 96, v = 225 + 18 * r + s.stampf * 6; G.ob.push({ art: 'welle', x: X, w: 24, h: 22, vx: v }); if (s.stampf > 2 && Math.random() < 0.45) G.ob.push({ art: 'welle', x: X + v * 0.2, w: 24, h: 22, vx: v }); s.n = zuf(1.15, 1.7) - 0.08 * r; }
        if (E.bewegen(dt, 0)) return; if (s.stampf >= zahl && !G.ob.length) zauberer.wandeln(s);
      } else if (s.ph === 1) { // Löwe: jagt den Kater in die andere Richtung
        const v = Math.min(245, 175 + G.v * 0.14 + r * 8); s.weg -= v * dt; G.extra += v * dt / 40; s.n -= dt;
        if (s.n <= 0 && s.t < LOEWE - 1.4) { const art = wahl(['tonne', 'tonne', 'fass', 'ruestung', 'leuchter']); E.setzen(art, 0, v, E.KX + s.kx); if (Math.random() < 0.6 && art !== 'leuchter') for (let i = 0; i < 3; i++) G.ta.push({ x: E.B + 70 + i * 30 + 40, y: 74 + (i === 1 ? 14 : 0) }); s.n = zuf(1.25, 1.75) - 0.06 * r; }
        if (E.bewegen(dt, v, E.KX + s.kx)) return; if (s.t > LOEWE && !G.ob.length) zauberer.wandeln(s);
      } else { // Maus: jetzt jagt der Kater
        const v = Math.min(265, 190 + G.v * 0.14); s.weg += v * dt; G.extra += v * dt / 40; s.n -= dt; s.mh = Math.max(0, (s.mh || 0) - dt * 2.6);
        if (s.fang) { s.fang += dt; if (s.fang > 0.34) { s.puff = 0.3; s.ph = 2; s.gestalt = 'maus'; E.ton('verschmelzen', 3); E.funken(E.KX + s.dist, E.GY - 20, '#cdbce8', 18); s.fang = 0; s.hat = 1; } return; }
        if (s.dist > 64) s.dist -= (19 + s.t * 0.6) * dt;
        if (s.n <= 0 && s.dist > 100) { E.setzen(wahl(['tonne', 'tonne', 'fass', 'ruestung']), 0, v, E.KX); s.n = zuf(1.25, 1.8); }
        const mx = E.KX + s.dist; if (!s.mh && G.ob.some(o => o.x > mx && o.x < mx + 34)) s.mh = 1;
        const vor = G.hit; G.schon = true; E.bewegen(dt, v, E.KX); G.schon = false; if (G.hit > vor) s.dist = Math.min(s.dist + 35, E.B - E.KX - 40);
      }
    },
    wandeln(s) { s.puff = 0.001; E.G.ob = []; E.ton('verschmelzen', 1); },
    sieg(s) { const G = E.G; s.t = 0; E.ton('fertig'); if (G.herzen < 3) G.herzen++; for (let i = 0; i < 10; i++) E.taler(E.B * 0.3 + i * 16, E.GY - 70 - (i % 3) * 18); E.tafel('sieg'); },
    faengt: s => s.ph === 2 && !s.fang && !s.puff && s.dist < 78 && !E.G.ob.some(o => o.x > E.KX - 10 && o.x < E.KX + 78),
    malen(s) {
      const G = E.G, B = E.B; E.saal(s.weg); const gx = s.ph === 1 ? E.KX + s.kx - 92 + Math.sin(E.uhr * 3) * 6 : s.ph >= 2 ? E.KX + s.dist : B - 92;
      x.save(); if (s.ph === 1) { x.translate(B, 0); x.scale(-1, 1); }
      E.dinge();
      const mensch = s.gestalt === 'mensch', hup = s.ph === 2 ? Math.sin((s.mh || 0) * Math.PI) * 52 : 0;
      if (s.gestalt && !s.hat) M.an(gx, E.GY - hup, () => M.ZAUBER[s.gestalt](E.uhr, { hoch: s.heb, maul: s.ph === 1 }), mensch ? 1.15 : s.ph === 0 ? 1.05 : 1);
      if (s.fang) { const t = s.fang / 0.34; M.an(E.KX + (s.dist - 8) * t, E.GY - Math.sin(t * Math.PI) * 50, () => M.kater({ uhr: E.uhr, luft: true, vy: 300 * (0.5 - t) })); } else E.figur(E.KX + s.kx, s.ph === 0 || s.ph < 0 || s.ph > 2);
      if (s.puff) M.an(gx, E.GY, () => M.puff(s.puff), s.hat ? 0.5 : 1.1);
      x.restore();
      if (zauberer.faengt(s) && !G.tafel) E.zuruf('Jetzt springen!', E.KX + 40, E.GY - 120);
      if (s.ph >= 0 && s.ph < 3) E.balken(s.ph === 0 ? s.stampf / (6 + Math.min(3, G.runde)) : s.ph === 1 ? s.t / LOEWE : 1 - (s.dist - 64) / 151, '#cdbce8');
    },
    druck() { const s = E.G.s; if (zauberer.faengt(s)) { s.fang = 0.001; E.ton('schieben'); } else if (!s.puff) E.springen(); }
  };
  E.krone = krone; return { drache, oben, turm, wirbel, zauberer };
};
