/* Wunderstube: Tisch, Kugelphysik und Regeln des Flippers „Reise der Nautilus“ (ohne Zeichnen; läuft auch in Node, Prüfung tools/wunderstube/flipper.mjs).
   Physik nach dem Flipper aus Florians App Wohlzeit. Tisch, Ziele und Regeln sind EIGENE Entwürfe: Der Wohlzeit-Tisch lehnt sich an einen bekannten
   Weltraum-Flipper an (Missionen, Ränge, Bahnen) und wurde deshalb bewusst nicht übernommen, das Spiel soll in den Play Store.
   Tischmaß 400 × 720, y nach unten. Spielfeld x 18–352, Abschussbahn x 352–382.
   Stationen: Orte aus „20 000 Meilen unter den Meeren“ in der Reihenfolge des Buchs; die Aufgaben dazu sind erfunden †. */
(function (root) {
  'use strict';
  const R = 9;
  // Aufgaben: qualle, stroemung, muschel, tunnel, truhe, nemo (Buchstaben), krake, strudel
  const STATIONEN = [
    { name: 'Wald von Crespo', art: 'qualle', n: 8, text: 'Triff die Quallen' },
    { name: 'Torresstraße', art: 'stroemung', n: 2, text: 'Links außen durch die Strömung' },
    { name: 'Perlen von Ceylon', art: 'muschel', n: 4, text: 'Triff die Muscheln' },
    { name: 'Arabischer Tunnel', art: 'tunnel', n: 2, text: 'Rechts außen in den Tunnel' },
    { name: 'Bucht von Vigo', art: 'truhe', n: 3, text: 'Triff die Schatztruhe' },
    { name: 'Atlantis', art: 'nemo', n: 4, text: 'Bring oben die Buchstaben NEMO zum Leuchten' },
    { name: 'Südpol', art: 'qualle', n: 16, text: 'Triff die Quallen' },
    { name: 'Riesenkrake', art: 'krake', n: 8, text: 'Triff den Kraken' },
    { name: 'Mahlstrom', art: 'strudel', n: 1, text: 'Triff den Strudel in der Mitte' }];

  function tisch() {
    const segs = [], S = (ax, ay, bx, by, o) => segs.push({ a: { x: ax, y: ay }, b: { x: bx, y: by }, e: 0.45, ...o });
    const zug = (p, o) => { for (let i = 0; i < p.length - 1; i++) S(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], o); };
    zug(Array.from({ length: 33 }, (_, i) => { const a = Math.PI * (1 - i / 32); return [200 + 182 * Math.cos(a), 190 - 182 * Math.sin(a)]; }), { e: 0.35 }); // Kuppel
    S(18, 190, 18, 730); S(382, 190, 382, 730); S(352, 200, 352, 730); S(382, 168, 350, 193, { klappe: 1 });
    [112, 146, 180, 214, 248].forEach(x => S(x, 66, x, 90, { e: 0.3 })); // Bahnen N E M O
    S(52, 205, 52, 335, { e: 0.35 }); S(18, 186, 52, 203, { klappe: 1 }); // Strömung links, oben eine Klappe: hinauf frei, herab nicht
    S(318, 199, 318, 335, { e: 0.35 }); // Tunnel rechts, oben geschlossen
    S(268, 207, 350, 193, { e: 0.35 }); S(268, 207, 268, 228, { e: 0.4 }); S(268, 228, 316, 228, { e: 0.45, ziel: 'truhe', i: 0 });
    for (let i = 0; i < 4; i++) S(57, 216 + i * 29, 57, 238 + i * 29, { e: 0.45, ziel: 'muschel', i });
    S(44, 462, 44, 582); S(44, 582, 118, 629); S(326, 462, 326, 582); S(326, 582, 252, 629); // Rücklauf- und Außenbahnen
    S(18, 418, 31, 440, { e: 0.5 }); S(352, 418, 339, 440, { e: 0.5 }); // Abweiser: lenken Kugeln an der Wand von den Seitenschlitzen weg (Florian 1.1.2027: fielen zu oft hinein)
    S(18, 662, 104, 700, { e: 0.2 }); S(352, 662, 266, 700, { e: 0.2 });
    zug([[72, 505], [72, 566], [106, 588]], { e: 0.4 }); S(72, 505, 106, 588, { e: 0.4, stoss: 250 });
    zug([[298, 505], [298, 566], [264, 588]], { e: 0.4 }); S(298, 505, 264, 588, { e: 0.4, stoss: 250 });
    return {
      segs,
      quallen: [{ x: 146, y: 148, r: 18 }, { x: 216, y: 138, r: 18 }, { x: 186, y: 200, r: 17 }],
      krake: { x: 185, y: 292, r: 25 },
      pfosten: [112, 146, 180, 214, 248].map(x => ({ x, y: 64, r: 4 })).concat([{ x: 52, y: 203, r: 3 }, { x: 52, y: 337, r: 3 }, { x: 318, y: 337, r: 3 }, { x: 44, y: 460, r: 3 }, { x: 326, y: 460, r: 3 }]),
      flipper: [{ px: 122, py: 640, L: 56, s: 1, key: 'L' }, { px: 248, py: 640, L: 56, s: -1, key: 'R' }].map(f => ({ ...f, ruhe: 0.52, hoch: -0.45, r0: 9, r1: 5, a: 0.52, w: 0 })),
      buchstaben: [[129, 78], [163, 78], [197, 78], [231, 78]], strudel: [185, 392],
      delfin: [[33, 640], [337, 640]],
      tunnelweg: [[335, 250], [338, 200], [318, 128], [262, 70], [196, 40], [130, 62], [88, 112]]
    };
  }

  // opt: { gemuetlich, ev(name, wert), zufall, stand }
  function neu(opt = {}) {
    const T = tisch(), ruhig = !!opt.gemuetlich, G = ruhig ? 430 : 620, VMAX = ruhig ? 860 : 1100, rnd = opt.zufall || Math.random, ev = opt.ev || (() => {});
    const g = { T, ruhig, punkte: 0, kugeln: ruhig ? 5 : 3, kugel: null, lage: 'start', feder: 0, station: 0, zahl: 0, fahrt: 1, faktor: 1, nemo: [0, 0, 0, 0], muschel: [0, 0, 0, 0], muschelT: 0, truhe: 0, arme: 8, delfin: [1, 1], delfinT: [0, 0], futter: 0, fehltZuerst: 0, strudel: 0, schutz: 0, halt: null, ruettel: 0, kipp: false, stationen: 0, zeit: 0, vorbei: false, klemm: 0, zuletzt: {}, krakeT: 0 };
    const plus = p => { g.punkte += p * g.faktor; }, sag = t => ev('text', t);
    const bereit = () => { g.kugel = { x: 367, y: 690, vx: 0, vy: 0 }; g.lage = 'start'; g.feder = 0; g.kipp = false; g.ruettel = 0; g.halt = null; g.klemm = 0; };
    // Stand zwischen zwei Kugeln (eine laufende Kugel liegt nach dem Laden wieder vor der Feder)
    g.sichern = () => ({ r: ruhig ? 1 : 0, p: g.punkte, k: g.kugeln, s: g.station, z: g.zahl, f: g.fahrt, x: g.faktor, n: g.nemo.slice(), m: g.muschel.slice(), t: g.truhe, a: g.arme, d: g.delfin.slice(), fu: g.futter, st: g.stationen });
    const laden = s => {
      const ganz = (v, a, b) => Number.isInteger(v) && v >= a && v <= b, bits = (l, n) => Array.isArray(l) && l.length === n && l.every(v => v === 0 || v === 1);
      if (!s || !ganz(s.p, 0, 1e12) || !ganz(s.k, 1, 9) || !ganz(s.s, 0, 8) || !ganz(s.z, 0, STATIONEN[s.s].n - 1) || !ganz(s.f, 1, 999) || !ganz(s.x, 1, 5) || !bits(s.n, 4) || !bits(s.m, 4) || !ganz(s.t, 0, 2) || !ganz(s.a, 1, 8) || !bits(s.d, 2)) return false;
      Object.assign(g, { punkte: s.p, kugeln: s.k, station: s.s, zahl: s.z, fahrt: s.f, faktor: s.x, nemo: s.n.slice(), muschel: s.m.slice(), truhe: s.t, arme: s.a, delfin: s.d.slice(), futter: s.fu === 1 ? 1 : 0, fehltZuerst: s.d[0] ? 1 : 0, stationen: ganz(s.st, 0, 1e5) ? s.st : 0 }); if (STATIONEN[g.station].art === 'strudel') g.strudel = 1; return true;
    };
    g.geladen = laden(opt.stand); bereit();

    function schritt(art) { // zählt für die Station, wenn es deren Aufgabe ist
      const s = STATIONEN[g.station]; if (s.art !== art) return; g.zahl++; if (g.zahl < s.n) return ev('teil');
      plus(20000 + 5000 * g.station); g.stationen++; g.zahl = 0; g.station = (g.station + 1) % STATIONEN.length;
      if (!g.station) { g.fahrt++; g.kugeln++; plus(200000); sag(`Die Reise ist geschafft! Extrakugel, jetzt beginnt Reise ${g.fahrt}`); ev('reise'); } else { sag(`${s.name} erreicht! Weiter: ${STATIONEN[g.station].name}`); ev('station'); }
      const a = STATIONEN[g.station].art; if (a === 'strudel') g.strudel = 1; if (a === 'muschel') g.muschel = [0, 0, 0, 0]; if (a === 'nemo') g.nemo = [0, 0, 0, 0]; if (a === 'krake') g.arme = 8;
    }
    // Je zwei Muscheln locken einen verbrauchten Delfin zurück, zuerst den, der schon länger fehlt
    function futter() {
      g.delfinNeu = false; const fehlt = [0, 1].filter(i => !g.delfin[i]); if (!fehlt.length) { g.futter = 0; return; }
      if (++g.futter < 2) return sag('Noch eine Muschel, dann ist ein Delfin zurück'); g.futter = 0; const i = fehlt.length === 2 ? g.fehltZuerst : fehlt[0]; g.delfin[i] = 1; g.fehltZuerst = 1 - i; g.delfinNeu = true; g.delfinT = [0, 0]; g.delfinT[i] = 2; sag(`Der Delfin ${i ? 'rechts' : 'links'} ist wieder da`); ev('zurueck', i);
    }
    function ziel(t, i) {
      if (t === 'muschel') {
        if (g.muschel[i]) return; g.muschel[i] = 1; plus(1500); ev('ziel', i); schritt('muschel'); futter();
        if (g.muschel.every(Boolean)) { g.muschelT = 1.5; plus(6000); if (!g.delfinNeu) sag('Alle Perlen gefunden: +6 000'); ev('gross'); }
      } else { g.truhe++; plus(2000); ev('ziel', 4); schritt('truhe'); if (g.truhe >= 3) { g.truhe = 0; plus(15000); sag('Die Schatztruhe springt auf: +15 000'); ev('schatz'); } }
    }
    function buchstabe(i) {
      plus(500); if (g.nemo[i]) return ev('bahn'); g.nemo[i] = 1; plus(1000); ev('bahn', i); schritt('nemo');
      if (g.nemo.every(Boolean)) { g.nemo = [0, 0, 0, 0]; g.strudel = 1; if (g.faktor < 5) g.faktor++; sag(`NEMO! Punkte jetzt × ${g.faktor}, der Strudel öffnet sich`); ev('gross'); }
    }
    function krake() {
      if (g.krakeT > 0) return; g.krakeT = 0.2; g.arme--; plus(1200); ev('krake'); schritt('krake');
      if (g.arme <= 0) { g.arme = 8; plus(20000); sag('Der Krake taucht ab: +20 000'); ev('schatz'); }
    }
    function verloren() {
      ev('verloren'); if (g.schutz > 0) { sag('Die Kugel ist gerettet'); return bereit(); }
      g.faktor = 1; g.kugeln--; if (g.kugeln <= 0) { g.kugeln = 0; g.vorbei = true; g.lage = 'ende'; g.kugel = null; return ev('ende', g.punkte); }
      if (!g.delfin[0] && !g.delfin[1]) g.delfin = [1, 1]; sag(g.kugeln === 1 ? 'Letzte Kugel' : `Noch ${g.kugeln} Kugeln`); bereit(); ev('kugel');
    }

    function anSeg(b, s) {
      if (s.ziel === 'muschel' && g.muschel[s.i]) return;
      const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y, t = Math.max(0, Math.min(1, ((b.x - s.a.x) * dx + (b.y - s.a.y) * dy) / (dx * dx + dy * dy))), qx = s.a.x + dx * t, qy = s.a.y + dy * t; let nx = b.x - qx, ny = b.y - qy; const d = Math.hypot(nx, ny);
      if (d >= R || d < 1e-6) return; nx /= d; ny /= d; if (s.klappe && !(ny < 0 && b.vy > 0)) return; // Klappe: aus der Abschussbahn heraus, nicht zurück
      b.x = qx + nx * R; b.y = qy + ny * R; const vn = b.vx * nx + b.vy * ny; if (vn >= 0) return;
      b.vx -= (1 + s.e) * vn * nx; b.vy -= (1 + s.e) * vn * ny;
      if (s.stoss && -vn > 40) { // wird schwächer, wenn die Kugel nur noch zwischen den Schleudern pendelt
        g.pendel = g.zeit - (g.zuletzt.schleuder || -9) < 1.2 ? (g.pendel || 0) + 1 : 0; g.zuletzt.schleuder = g.zeit; const k = s.stoss * Math.max(0, 1 - g.pendel * 0.3); b.vx += nx * k; b.vy += ny * k; plus(100); ev('schleuder', b.x < 185 ? 0 : 1); }
      if (s.ziel && -vn > 55) ziel(s.ziel, s.i); else if (-vn > 140 && !s.stoss) ev('wand');
    }
    function anKreis(b, c, art) {
      let nx = b.x - c.x, ny = b.y - c.y; const d = Math.hypot(nx, ny), rr = R + c.r; if (d >= rr || d < 1e-6) return; nx /= d; ny /= d; b.x = c.x + nx * rr; b.y = c.y + ny * rr;
      const vn = b.vx * nx + b.vy * ny; if (vn < 0) { b.vx -= 1.5 * vn * nx; b.vy -= 1.5 * vn * ny; }
      if (art === 'qualle') { b.vx += nx * 200; b.vy += ny * 200; plus(500); c.blitz = 0.18; ev('qualle'); schritt('qualle'); }
      else if (art === 'krake' && vn < -45) { b.vx += nx * 110; b.vy += ny * 110; c.blitz = 0.25; krake(); }
    }
    function anFlipper(b, f) {
      const dx = f.s * Math.cos(f.a), dy = Math.sin(f.a), t = Math.max(0, Math.min(1, ((b.x - f.px) * dx + (b.y - f.py) * dy) / f.L)), qx = f.px + dx * f.L * t, qy = f.py + dy * f.L * t, rr = R + f.r0 + (f.r1 - f.r0) * t; let nx = b.x - qx, ny = b.y - qy; const d = Math.hypot(nx, ny);
      if (d >= rr || d < 1e-6) return; nx /= d; ny /= d; b.x = qx + nx * rr; b.y = qy + ny * rr;
      const l = f.L * t, vn = (b.vx + f.w * l * f.s * Math.sin(f.a)) * nx + (b.vy - f.w * l * Math.cos(f.a)) * ny; if (vn < 0) { b.vx -= 1.25 * vn * nx; b.vy -= 1.25 * vn * ny; }
    }
    const auf = ruhig ? 15 : 19, dreh = h => { for (const f of T.flipper) { const z = f.an ? f.hoch : f.ruhe, alt = f.a, d = z - f.a; f.a += Math.sign(d) * Math.min(Math.abs(d), (f.an ? auf : 13) * h); f.w = (f.a - alt) / h; } };
    const einmal = (k, an, f) => { if (an) { if (!g.zuletzt[k]) { g.zuletzt[k] = 1; f(); } } else g.zuletzt[k] = 0; };

    // ein Zeitschritt (höchstens 1/60 s); ein: { L, R, feder, ruetteln }
    g.schritt = (dt, ein) => {
      if (g.vorbei) return; g.zeit += dt; for (const c of T.quallen.concat(T.krake)) if (c.blitz) c.blitz = Math.max(0, c.blitz - dt);
      g.delfinT = g.delfinT.map(t => Math.max(0, t - dt)); g.krakeT = Math.max(0, g.krakeT - dt); g.ruettel = Math.max(0, g.ruettel - dt * (ruhig ? 0.9 : 0.5)); if (g.muschelT > 0) { g.muschelT -= dt; if (g.muschelT <= 0) g.muschel = [0, 0, 0, 0]; }
      if (g.schutz > 0 && g.lage === 'spiel' && !g.halt) g.schutz = Math.max(0, g.schutz - dt);
      const b = g.kugel;
      if (ein.ruetteln && !g.kipp && g.lage === 'spiel' && !g.halt) { b.vx += (rnd() - 0.5) * 130; b.vy -= 70; g.ruettel++; ev('ruetteln'); if (g.ruettel > (ruhig ? 5 : 3.4)) { g.kipp = true; sag('Zu viel gerüttelt! Die Flipper ruhen bis zur nächsten Kugel'); ev('kipp'); } }
      T.flipper.forEach(f => { const an = !g.kipp && g.lage === 'spiel' && !!ein[f.key]; if (an && !f.an) { ev('flipper'); g.nemo = f.key === 'L' ? [...g.nemo.slice(1), g.nemo[0]] : [g.nemo[3], ...g.nemo.slice(0, 3)]; } f.an = an; }); // Flipper verschiebt die leuchtenden Buchstaben
      if (g.lage === 'start') {
        dreh(dt); if (ein.feder) { g.feder = Math.min(1, g.feder + dt / 1.2); return; } if (g.feder < 0.05) { g.feder = 0; return; }
        const p = g.feder; g.feder = 0; b.vy = -(560 + 520 * p) * (ruhig ? 0.84 : 1); g.lage = 'spiel'; g.schutz = ruhig ? 18 : 10; ev('schuss', p); if (p >= 0.68 && p <= 0.84) { plus(10000); sag('Guter Start: +10 000'); ev('gross'); } return;
      }
      if (g.halt) { // Kugel unterwegs im Tunnel oder im Strudel
        dreh(dt); const h = g.halt; h.t += dt;
        if (h.art === 'tunnel') { const P = T.tunnelweg, u = Math.min(1, h.t / 1.1) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(u)); b.x = P[i][0] + (P[i + 1][0] - P[i][0]) * (u - i); b.y = P[i][1] + (P[i + 1][1] - P[i][1]) * (u - i); if (h.t >= 1.1) { g.halt = null; b.vx = 90 + rnd() * 60; b.vy = 60; ev('auswurf'); } }
        else if (h.t > 1.1) { const a = -Math.PI / 2 + (rnd() < 0.5 ? -1 : 1) * (0.5 + rnd() * 0.5); g.halt = null; b.vx = Math.cos(a) * 430; b.vy = Math.sin(a) * 430; g.zuletzt.strudel = g.zeit; ev('auswurf'); } return;
      }
      const x0 = b.x, y0 = b.y, bewegt = T.flipper.some(f => f.a !== (f.an ? f.hoch : f.ruhe)), n = Math.max(bewegt ? 10 : 2, Math.min(30, Math.ceil(Math.hypot(b.vx, b.vy) * dt / 3) + 1)), h = dt / n;
      for (let i = 0; i < n; i++) {
        dreh(h); b.vy += G * h; b.x += b.vx * h; b.y += b.vy * h;
        for (const s of T.segs) anSeg(b, s); for (const c of T.quallen) anKreis(b, c, 'qualle'); anKreis(b, T.krake, 'krake'); for (const c of T.pfosten) anKreis(b, c); for (const f of T.flipper) anFlipper(b, f);
      }
      const v = Math.hypot(b.vx, b.vy); if (v > VMAX) { b.vx *= VMAX / v; b.vy *= VMAX / v; }
      b.x = Math.max(18 + R, Math.min(382 - R, b.x)); if (b.y < 8 + R) b.y = 8 + R;
      const nah = (p, r) => { const dx = b.x - x0, dy = b.y - y0, L = dx * dx + dy * dy, u = L ? Math.max(0, Math.min(1, ((p[0] - x0) * dx + (p[1] - y0) * dy) / L)) : 1; return Math.hypot(x0 + dx * u - p[0], y0 + dy * u - p[1]) < r; };
      const hinauf = (y, l, r) => y0 >= y && b.y < y && b.vy < -60 && b.x > l && b.x < r;
      T.buchstaben.forEach((p, i) => einmal('n' + i, nah(p, 12), () => buchstabe(i)));
      if (hinauf(262, 18, 52)) { plus(3000); ev('bahn', 5); sag('Durch die Strömung: +3 000'); schritt('stroemung'); }
      if (hinauf(250, 318, 352)) { plus(4000); g.halt = { art: 'tunnel', t: 0 }; b.vx = b.vy = 0; ev('tunnel'); schritt('tunnel'); return; }
      if (g.strudel && nah(T.strudel, 12) && g.zeit - (g.zuletzt.strudel || -9) > 1.2) { g.strudel = 0; plus(25000); g.halt = { art: 'strudel', t: 0 }; [b.x, b.y] = T.strudel; b.vx = b.vy = 0; ev('strudel'); sag('Im Strudel: +25 000'); schritt('strudel'); return; }
      T.delfin.forEach((p, i) => { if (g.delfin[i] && b.vy > 0 && nah(p, 14)) { g.delfin[i] = 0; if (g.delfin[1 - i]) g.fehltZuerst = i; b.vy = -800; b.vx = i ? -12 : 12; plus(1000); sag('Delfin verbraucht! Triff links zwei Muscheln, dann kommt er zurück'); ev('delfin', i); } });
      const amFlipper = T.flipper.some(f => f.an && Math.hypot(b.x - f.px - f.s * Math.cos(f.a) * f.L / 2, b.y - f.py - Math.sin(f.a) * f.L / 2) < f.L / 2 + 21);
      if (Math.hypot(b.vx, b.vy) < 12 && !amFlipper) { g.klemm += dt; if (g.klemm > 2) { b.vy = -260; b.vx = (rnd() - 0.5) * 220; g.klemm = 0; g.befreit = (g.befreit || 0) + 1; g.befreitBei = [Math.round(b.x), Math.round(b.y)]; } } else g.klemm = 0;
      if (b.x > 352 && b.y > 670 && b.vy >= 0) { bereit(); return; } // zu schwach abgeschossen
      if (b.y > 740) verloren();
    };
    g.STATION = () => STATIONEN[g.station];
    return g;
  }
  const api = { neu, tisch, STATIONEN, R };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FLIPPER = api;
})(typeof window !== 'undefined' ? window : globalThis);
