/* Katersprung †: alle Figuren und Gegenstände, im Spiel gezeichnet (keine Bilddateien).
   KaterBilder(x) bekommt den 2D-Zeichner und liefert Malfunktionen. Jede Figur steht mit dem Fuß auf (0, 0), y zeigt nach oben ins Negative. */
window.KaterBilder = function (x) {
  'use strict';
  const KLEID = { stiefel: ['#6e2f26', '#8c3b2f'], umhang: '#3d5f86', hut: ['#6b3f7a', '#7d4b8e'], feder: '#e3b740' }; // wird von der Kleiderkammer überschrieben
  const TINTE = '#2a2118', TAU = Math.PI * 2;
  const form = (farbe, f, dick = 2.2) => { x.beginPath(); f(); x.fillStyle = farbe; x.fill(); if (dick) { x.lineWidth = dick; x.stroke(); } };
  const vieleck = p => { p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); };
  const kreis = (a, b, r) => { x.moveTo(a + r, b); x.arc(a, b, r, 0, TAU); };
  const oval = (a, b, r, q, w = 0) => x.ellipse(a, b, r, q, w, 0, TAU);
  const rund = (a, b, w, h, r) => { x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
  const strich = (farbe, dick, f) => { x.strokeStyle = farbe; x.lineWidth = dick; x.beginPath(); f(); x.stroke(); x.strokeStyle = TINTE; };
  const auge = (a, b, r = 1.7) => { form('#fff6d8', () => kreis(a, b, r + 1.1), 1); x.fillStyle = TINTE; x.beginPath(); x.arc(a + 0.5, b, r * 0.7, 0, TAU); x.fill(); };
  const an = (X, Y, f, g = 1, w = 0) => { x.save(); x.translate(X, Y); if (w) x.rotate(w); if (g !== 1) x.scale(g, g); x.strokeStyle = TINTE; f(); x.restore(); };

  // Der Zauberhut verrät den Zauberer in jeder Gestalt
  const zauberhut = (a, b, g = 1, w = 0) => an(a, b, () => { form('#4b3a86', () => vieleck([[-9, 0], [3, -25], [10, 0]]), 1.8); form('#5d49a3', () => oval(0, 0, 14, 3.4), 1.8); x.fillStyle = '#f3d36b'; for (const [X, Y] of [[-2, -6], [4, -12], [5, -4]]) { x.beginPath(); x.arc(X, Y, 1.5, 0, TAU); x.fill(); } }, g, w);

  /* o: uhr, lauf (Schrittzähler), luft, vy, ruht, ende, ducken, stauch, reitet */
  function kater(o) {
    const { uhr, luft, vy = 0, ruht, ende, reitet } = o, s = Math.sin(o.lauf || 0), sitz = luft || reitet;
    x.strokeStyle = TINTE;
    if (o.ducken) { x.translate(3, 0); x.scale(1.16, 0.55); } else if (o.stauch) x.scale(1 + 0.16 * o.stauch, 1 - 0.16 * o.stauch);
    if (luft) x.rotate(Math.max(-0.22, Math.min(0.22, -vy / 1900)));
    const wedel = Math.sin(uhr * 7) * 4; for (const [f, b] of [[TINTE, 8], ['#d98a3d', 4.4]]) strich(f, b, () => { x.moveTo(-9, -17); x.quadraticCurveTo(-24, -16, -23, -30 + wedel); });
    const bein = (X, w, farbe) => { x.save(); x.translate(X, -13); x.rotate(w); form('#d98a3d', () => x.rect(-3, -2, 6, 7), 1.8); form(farbe, () => { x.moveTo(-5, 3); x.lineTo(5, 3); x.lineTo(5, 9); x.quadraticCurveTo(11, 9, 11, 13); x.lineTo(-5, 13); x.closePath(); }, 1.8); if (KLEID.stulpe) form(KLEID.stulpe, () => x.rect(-6, 1.5, 12, 3.6), 1.3); if (KLEID.sporn) form('#ffd95e', () => kreis(-6.5, 10, 2.4), 1); x.restore(); };
    bein(-4, reitet ? -0.5 : sitz ? 0.7 : ruht ? 0 : s * 0.75, KLEID.stiefel[0]);
    const wind = luft ? -vy / 60 : Math.sin(uhr * 9) * 2; form(KLEID.umhang, () => { x.moveTo(2, -30); x.quadraticCurveTo(-14, -26, -21, -12 + wind); x.lineTo(-9, -9 + wind * 0.4); x.lineTo(1, -14); x.closePath(); }, 1.8); if (KLEID.muster) { x.fillStyle = KLEID.muster; for (const [a, b] of [[-5, -23], [-12, -17 + wind * 0.5], [-5, -15]]) { x.beginPath(); x.arc(a, b, 1.5, 0, TAU); x.fill(); } } // Umhang
    form('#e29a4a', () => oval(0, -21, 9.5, 11, 0.12), 2); form('#f3e2c0', () => oval(3.6, -19, 4.6, 7.4, 0.12), 0); strich('#6e2f26', 3, () => { x.moveTo(-8, -15); x.lineTo(8.6, -14); });
    bein(4, reitet ? -0.9 : sitz ? -0.7 : ruht ? 0 : -s * 0.75, KLEID.stiefel[1]);
    x.save(); x.translate(5, -23); x.rotate(reitet ? -1.1 : luft ? -0.7 : ruht ? 0.5 : s * 0.6); form('#d98a3d', () => oval(0, 5, 3, 7), 1.8); x.restore();
    form('#e29a4a', () => oval(5, -38, 11.5, 9.6), 2); form('#f3e2c0', () => oval(10.5, -34.6, 5.6, 4.2), 0);
    form('#e29a4a', () => vieleck([[-5, -43], [-7, -53], [2, -47]]), 1.8);
    if (ende) strich(TINTE, 1.6, () => { for (const X of [5, 12]) { x.moveTo(X - 2, -39); x.lineTo(X + 2, -39); } }); else { form('#fff6d8', () => oval(5.6, -39.5, 2.7, 3.2), 1.3); form('#fff6d8', () => oval(12.4, -39.5, 2.3, 3), 1.3); x.fillStyle = TINTE; x.beginPath(); x.arc(6.6, -39, 1.4, 0, 7); x.arc(13, -39, 1.3, 0, 7); x.fill(); }
    form('#b8443a', () => vieleck([[13.6, -36], [17, -36], [15.3, -33.8]]), 1); strich(TINTE, 1, () => { x.moveTo(11, -33.5); x.lineTo(1, -32); x.moveTo(11, -32.4); x.lineTo(2, -29); });
    if (KLEID.art === 'krone') { form(KLEID.hut[0], () => vieleck([[-5, -45], [-7, -58], [-1, -52], [4, -61], [9, -52], [15, -58], [13, -45]]), 2); for (const [a, b] of [[-7, -58], [4, -61], [15, -58]]) form(KLEID.feder, () => kreis(a, b, 2), 1); return; }
    if (KLEID.art === 'dreispitz') { form(KLEID.hut[1], () => { x.moveTo(-4, -47); x.quadraticCurveTo(4, -60, 13, -47); x.closePath(); }, 2); form(KLEID.hut[0], () => { x.moveTo(-14, -50); x.quadraticCurveTo(3, -41, 23, -51); x.quadraticCurveTo(12, -57, 5, -50); x.quadraticCurveTo(-4, -57, -14, -50); x.closePath(); }, 2); }
    else if (KLEID.art === 'muetze') { form(KLEID.hut[1], () => { x.moveTo(-5, -45); x.quadraticCurveTo(-4, -60, 7, -57); x.quadraticCurveTo(-12, -72, -22, -50 + wedel * 0.4); x.quadraticCurveTo(-12, -57, -3, -45); x.lineTo(13, -45); x.quadraticCurveTo(13, -57, 5, -57); x.lineTo(-3, -50); x.closePath(); }, 2); form('#fdf8ea', () => x.rect(-6, -48, 20, 5), 1.8); form('#fdf8ea', () => kreis(-22, -48 + wedel * 0.4, 4), 1.6); return; }
    else { form(KLEID.hut[0], () => oval(4.5, -46, 15, 3.6, 0.06), 2); form(KLEID.hut[1], () => { x.moveTo(-3.5, -47); x.quadraticCurveTo(-4, -57, 5, -56); x.quadraticCurveTo(13, -56, 12.5, -46); x.quadraticCurveTo(4, -44.4, -3.5, -47); }, 2); } // Hut mit Feder
    form(KLEID.feder, () => { x.moveTo(-1, -49); x.quadraticCurveTo(-15, -62, -21, -53 + wedel * 0.4); x.quadraticCurveTo(-13, -50, -1, -47); x.closePath(); }, 1.5);
  }
  // Von oben gesehen, läuft nach oben (−y); Mitte auf (0, 0)
  function katerOben(lauf, uhr) {
    const s = Math.sin(lauf); x.strokeStyle = TINTE;
    x.fillStyle = 'rgba(30,24,16,.22)'; x.beginPath(); oval(2, 4, 17, 21); x.fill();
    for (const [X, v, f] of [[-6, s, KLEID.stiefel[0]], [6, -s, KLEID.stiefel[1]]]) form(f, () => oval(X, -4 + v * 11, 4.4, 7.5), 1.6);
    const w = Math.sin(uhr * 7) * 6; for (const [f, b] of [[TINTE, 7.4], ['#d98a3d', 4]]) strich(f, b, () => { x.moveTo(0, 12); x.quadraticCurveTo(w, 22, w * 1.6, 32); });
    form(KLEID.umhang, () => { x.moveTo(-8, -4); x.quadraticCurveTo(-15, 12, -11 + w * 0.3, 20); x.quadraticCurveTo(0, 16, 11 + w * 0.3, 20); x.quadraticCurveTo(15, 12, 8, -4); x.closePath(); }, 1.8);
    for (const X of [-10, 10]) form('#e29a4a', () => oval(X, -6 + (X > 0 ? s : -s) * 5, 3.4, 6), 1.6);
    form('#e29a4a', () => oval(0, -13, 10, 8), 1.8); form('#e29a4a', () => vieleck([[-9, -15], [-10, -24], [-3, -19]]), 1.6); form('#e29a4a', () => vieleck([[9, -15], [10, -24], [3, -19]]), 1.6);
    form(KLEID.hut[0], () => oval(0, -8, 14, 11.5), 2); form(KLEID.hut[1], () => oval(0, -8, 7.6, 7), 1.8); form(KLEID.feder, () => { x.moveTo(5, -8); x.quadraticCurveTo(16, -4, 15, 9); x.quadraticCurveTo(8, 4, 4, -5); x.closePath(); }, 1.4);
  }

  // ---------- Hindernisse im Lauf ----------
  const rad = (X, r, w) => { form('#8a5a32', () => kreis(X, -r, r), 2); form('#dcb87e', () => kreis(X, -r, r * 0.62), 1.2); strich(TINTE, 1.4, () => { for (let a = 0; a < 4; a++) { const c = Math.cos(w + a * Math.PI / 4) * r * 0.9, d = Math.sin(w + a * Math.PI / 4) * r * 0.9; x.moveTo(X - c, -r - d); x.lineTo(X + c, -r + d); } }); };
  const DING = {
    stein() { form('#9a958a', () => vieleck([[-14, 1], [-12, -14], [-3, -25], [8, -22], [14, -8], [13, 1]])); strich(TINTE, 1.2, () => { x.moveTo(-3, -25); x.lineTo(1, -13); x.lineTo(-5, -5); x.moveTo(1, -13); x.lineTo(9, -10); }); },
    stumpf() { form('#8a5a32', () => { x.moveTo(-15, 1); x.quadraticCurveTo(-10, -4, -10, -22); x.lineTo(10, -22); x.quadraticCurveTo(10, -4, 15, 1); x.closePath(); }); form('#dcb87e', () => oval(0, -22, 10, 4.2)); x.lineWidth = 1; x.beginPath(); oval(0, -22, 5, 2); x.stroke(); },
    zaun() { form('#8a5a32', () => x.rect(-19, -31, 38, 6)); form('#8a5a32', () => x.rect(-19, -16, 38, 6)); for (const X of [-12, 0, 12]) form('#a9733f', () => vieleck([[X - 4, 1], [X - 4, -35], [X, -41], [X + 4, -35], [X + 4, 1]])); },
    heuwagen(o, uhr) { form('#d9b455', () => { x.moveTo(-35, -16); x.quadraticCurveTo(-36, -40, -14, -41); x.quadraticCurveTo(0, -47, 16, -41); x.quadraticCurveTo(37, -39, 35, -16); x.closePath(); }); strich('rgba(122,84,24,.7)', 1.4, () => { for (let i = 0; i < 7; i++) { x.moveTo(-26 + i * 9, -20 - i % 3 * 6); x.lineTo(-31 + i * 9, -28 - i % 2 * 7); } }); form('#8a5a32', () => x.rect(-37, -18, 74, 6)); rad(-21, 9, 0.3); rad(21, 9, 0.9); },
    holzstoss() { for (const [X, Y] of [[-15, -7], [0, -7], [15, -7], [-8, -20], [7, -20], [0, -33]]) { form('#8a5a32', () => kreis(X, Y, 7.6)); form('#dcb87e', () => kreis(X, Y, 4.6), 1.2); } },
    stamm(o, uhr) { an(0, -14, () => { form('#7a4d2a', () => kreis(0, 0, 14)); form('#dcb87e', () => kreis(0, 0, 10), 1.4); x.lineWidth = 1.2; x.beginPath(); kreis(0, 0, 6); kreis(1, 0, 2.6); x.stroke(); x.beginPath(); x.moveTo(0, 0); x.lineTo(9, 3); x.stroke(); }, 1, -uhr * 9); },
    geroell(o, uhr) { an(0, -15, () => { form('#8d877d', () => vieleck([[-15, -3], [-8, -13], [4, -15], [14, -6], [13, 7], [3, 15], [-10, 12]])); strich(TINTE, 1.2, () => { x.moveTo(-6, -5); x.lineTo(2, 1); x.lineTo(-1, 8); }); }, 1, -uhr * 8); },
    fels() { form('#837c72', () => vieleck([[-18, 1], [-15, -22], [-5, -44], [6, -40], [15, -20], [18, 1]])); form('#a39c90', () => vieleck([[-5, -44], [6, -40], [3, -20], [-7, -14]]), 1.3); },
    ballen(o, uhr) { an(0, -14, () => { form('#e2b94c', () => kreis(0, 0, 15)); strich('#a97c2c', 1.8, () => { for (let w = 0; w < 13; w += 0.3) x.lineTo(Math.cos(w) * (1 + w), Math.sin(w) * (1 + w)); }); }, 1, -uhr * 9); },
    schneekugel(o, uhr) { an(0, -14, () => { form('#fbfdff', () => kreis(0, 0, 15)); strich('#b9cbdc', 2, () => { x.arc(0, 0, 9, 0.3, 1.8); x.moveTo(-6, -5); x.arc(0, 0, 8, 3.8, 4.8); }); }, 1, -uhr * 8); },
    eisblock() { form('#9fcfe4', () => vieleck([[-14, 1], [-12, -22], [-2, -27], [13, -23], [14, 1]])); form('#dff3fa', () => vieleck([[-12, -22], [-2, -27], [13, -23], [3, -17]]), 1.3); strich('rgba(255,255,255,.9)', 2, () => { x.moveTo(-7, -13); x.lineTo(-3, -5); }); },
    schneemann() { form('#fbfdff', () => kreis(0, -11, 13)); form('#fbfdff', () => kreis(0, -29, 9.5)); form('#3a3040', () => x.rect(-7, -46, 14, 9), 1.8); form('#3a3040', () => x.rect(-11, -38, 22, 3.4), 1.4); auge(-4, -30, 1.1); auge(2, -30, 1.1); form('#e8863a', () => vieleck([[-1, -27], [-13, -25], [-1, -24]]), 1.2); form('#c9473b', () => x.rect(-9, -23, 18, 4), 1.4); },
    dornen() { strich(TINTE, 6, () => { x.moveTo(-15, 0); x.quadraticCurveTo(-10, -26, 2, -18); x.quadraticCurveTo(12, -10, 15, 0); x.moveTo(-5, 0); x.quadraticCurveTo(3, -30, 13, -15); }); strich('#6f4a66', 3, () => { x.moveTo(-15, 0); x.quadraticCurveTo(-10, -26, 2, -18); x.quadraticCurveTo(12, -10, 15, 0); x.moveTo(-5, 0); x.quadraticCurveTo(3, -30, 13, -15); }); for (const [a, b, w] of [[-13, -12, -1], [-6, -20, -0.4], [4, -22, 0.2], [11, -17, 0.8], [13, -7, 1.2]]) an(a, b, () => form('#d8c3d4', () => vieleck([[-3, 1], [0, -8], [3, 1]]), 1.2), 1, w); },
    tonne() { form('#9a6434', () => { x.moveTo(-11, 1); x.quadraticCurveTo(-16, -14, -11, -29); x.lineTo(11, -29); x.quadraticCurveTo(16, -14, 11, 1); x.closePath(); }); strich('#4a4654', 2.6, () => { x.moveTo(-13, -8); x.lineTo(13, -8); x.moveTo(-13, -21); x.lineTo(13, -21); }); },
    fass(o, uhr) { an(0, -14, () => { form('#9a6434', () => kreis(0, 0, 14)); form('#b98552', () => kreis(0, 0, 10.5), 1.4); strich(TINTE, 1.2, () => { x.moveTo(-9, -4); x.lineTo(9, -4); x.moveTo(-9, 4); x.lineTo(9, 4); }); }, 1, -uhr * 9); },
    ruestung() { form('#8b93a0', () => x.rect(-9, -12, 7, 13)); form('#8b93a0', () => x.rect(2, -12, 7, 13)); form('#a9b1bd', () => vieleck([[-12, -12], [-13, -32], [13, -32], [12, -12]])); form('#b9c1cc', () => x.arc(0, -36, 9, Math.PI, 0), 2); form('#b9c1cc', () => x.rect(-9, -37, 18, 7)); strich(TINTE, 2.2, () => { x.moveTo(-5, -36); x.lineTo(8, -36); }); form('#b8443a', () => { x.moveTo(0, -45); x.quadraticCurveTo(-12, -50, -14, -38); x.quadraticCurveTo(-7, -41, 0, -44); x.closePath(); }, 1.5); strich('#6b4a2a', 3, () => { x.moveTo(-16, 1); x.lineTo(-16, -44); }); },
    pilz(o) { const q = o.benutzt ? 0.62 : 1; form('#f3e2c0', () => { x.moveTo(-7, 1); x.quadraticCurveTo(-4, -8, -6, -15 * q); x.lineTo(6, -15 * q); x.quadraticCurveTo(4, -8, 7, 1); x.closePath(); }); form('#d63a2e', () => { x.ellipse(0, -12 * q, 23, 15 * q, 0, Math.PI, 0); x.quadraticCurveTo(0, -7 * q, -23, -12 * q); x.closePath(); }); x.fillStyle = '#fff6e4'; for (const [a, b, r] of [[-12, -17, 3], [1, -21, 3.6], [13, -16, 2.6]]) { x.beginPath(); x.arc(a, b * q, r, 0, 7); x.fill(); } },
    kraehe(o, uhr) { const f = Math.sin(uhr * 11) * 9; form('#4a4654', () => vieleck([[9, -2], [20, -6], [20, 3]])); form('#5a5566', () => oval(0, 0, 13, 7.6)); form('#5a5566', () => kreis(-11, -4, 6)); form('#e3a93f', () => vieleck([[-16, -5], [-24, -2], [-16, -1]]), 1.6); form('#3f3b48', () => vieleck([[-4, -3], [3, -13 - f], [9, -2]])); x.fillStyle = '#fff6d8'; x.beginPath(); x.arc(-12.5, -5, 1.7, 0, 7); x.fill(); },
    fledermaus(o, uhr) { const f = Math.sin(uhr * 15) * 8; for (const d of [-1, 1]) form('#4a3d5c', () => { x.moveTo(d * 4, -2); x.quadraticCurveTo(d * 13, -13 - f, d * 23, -5 - f); x.lineTo(d * 17, 1 - f * 0.4); x.lineTo(d * 12, -1); x.lineTo(d * 8, 5); x.closePath(); }, 1.8); form('#5d4d72', () => oval(0, 0, 6.5, 8)); form('#5d4d72', () => vieleck([[-5, -6], [-6, -14], [-1, -8]]), 1.4); form('#5d4d72', () => vieleck([[5, -6], [6, -14], [1, -8]]), 1.4); x.fillStyle = '#f3d36b'; x.beginPath(); x.arc(-2.6, -2, 1.5, 0, 7); x.arc(2.6, -2, 1.5, 0, 7); x.fill(); },
    ast() { // Ast eines großen Baums, der Stamm steht hinter dem Weg
      form('#7d6a52', () => { x.moveTo(40, 0); x.quadraticCurveTo(50, -60, 46, -900); x.lineTo(74, -900); x.quadraticCurveTo(72, -60, 84, 0); x.closePath(); }, 1.6); form('#6b4a2a', () => { x.moveTo(56, -128); x.quadraticCurveTo(20, -112, -14, -66); x.lineTo(-8, -60); x.quadraticCurveTo(22, -92, 56, -98); x.closePath(); }, 1.8);
      for (const [X, Y, r] of [[30, -104, 20], [6, -92, 21], [-20, -74, 19], [20, -70, 18], [-2, -58, 18]]) form('#4f7350', () => kreis(X, Y, r), 1.8); for (const [X, Y, r] of [[-20, -43, 12], [-4, -42, 12], [12, -43, 12], [24, -48, 10]]) form('#5d8258', () => kreis(X, Y, r), 1.8);
    },
    tor() { // Torhaus mit halb hochgezogenem Gitter
      for (const X of [-24, 24]) form('#8f8270', () => x.rect(X - 7, -70, 14, 71), 1.6); form('#b9a987', () => x.rect(-36, -122, 72, 78)); for (let i = 0; i < 4; i++) form('#b9a987', () => x.rect(-36 + i * 19.3, -133, 14, 12), 1.8); strich('rgba(42,33,24,.4)', 1.2, () => { for (const [X, Y] of [[-30, -106], [-4, -92], [16, -110], [-24, -74], [8, -66]]) { x.moveTo(X, Y); x.lineTo(X + 13, Y); } });
      form('#c9473b', () => vieleck([[-9, -112], [9, -112], [9, -80], [0, -72], [-9, -80]]), 1.5); for (const X of [-18, -6, 6, 18]) form('#4a4654', () => vieleck([[X - 2.4, -46], [X + 2.4, -46], [X + 2.4, -37], [X, -30], [X - 2.4, -37]]), 1.2); strich('#4a4654', 2.6, () => { x.moveTo(-20, -41); x.lineTo(20, -41); });
    },
    leuchter(o, uhr) { strich('#4a4654', 2.4, () => { x.moveTo(0, -900); x.lineTo(0, -62); }); form('#e3b740', () => vieleck([[-26, -44], [26, -44], [14, -33], [-14, -33]])); form('#e3b740', () => vieleck([[-3, -44], [0, -64], [3, -44]]), 1.6); for (const X of [-22, 0, 22]) { form('#f7efdc', () => x.rect(X - 2.6, -55, 5.2, 11), 1.5); form('#f6a53b', () => oval(X, -60 - Math.sin(uhr * 12 + X) * 0.8, 2.6, 4.6), 1.1); } },
    steinschlag(o, uhr) { // Der Schatten warnt, dann liegt der Brocken da
      x.fillStyle = `rgba(42,33,24,${0.15 + 0.25 * (1 - o.hoch / 400)})`; x.beginPath(); oval(0, 2, 20 - o.hoch / 40, 4); x.fill(); an(0, -o.hoch, DING.stein, 1.15); }
  };
  function spalte(w, tief, GY, farbe) { // Loch im Weg, GY = Bodenlinie
    x.fillStyle = '#2f2a33'; x.fillRect(-w / 2, -1, w, tief); form('#6f6257', () => vieleck([[-w / 2 - 3, -1], [-w / 2 + 5, 14], [-w / 2, 34], [-w / 2 + 7, tief], [-w / 2 - 6, tief]]), 1.8); form('#6f6257', () => vieleck([[w / 2 + 3, -1], [w / 2 - 6, 12], [w / 2 - 1, 30], [w / 2 - 7, tief], [w / 2 + 6, tief]]), 1.8);
  }

  // ---------- Sammeln ----------
  const TAND = {
    taler(uhr, ph, ruhig) { x.scale(ruhig ? 1 : Math.max(0.35, Math.abs(Math.cos(uhr * 2.4 + ph))), 1); form('#e3b740', () => kreis(0, 0, 8.5)); x.lineWidth = 1.2; x.beginPath(); kreis(0, 0, 5); x.stroke(); },
    diamant(uhr, ph, ruhig) { const g = ruhig ? 1 : 1 + Math.sin(uhr * 5) * 0.06; x.scale(g, g); x.fillStyle = 'rgba(160,232,240,.35)'; x.beginPath(); kreis(0, 0, 17); x.fill(); form('#7fd3e0', () => vieleck([[-11, -4], [-6, -11], [6, -11], [11, -4], [0, 12]])); form('#d8f6f8', () => vieleck([[-5, -4], [-3, -10], [3, -10], [5, -4]]), 1); strich(TINTE, 1, () => { x.moveTo(-11, -4); x.lineTo(11, -4); x.moveTo(-5, -4); x.lineTo(0, 12); x.lineTo(5, -4); }); },
    gross() { form('#c9473b', () => vieleck([[-9, 5], [-10, -4], [-2, -11], [8, -7], [10, 3], [2, 10]])); strich('#fff3d6', 2.6, () => { x.moveTo(0, 6); x.lineTo(0, -5); x.moveTo(-4, -1); x.lineTo(0, -6); x.lineTo(4, -1); }); },
    klein() { form('#4a7fb5', () => vieleck([[-9, 5], [-10, -4], [-2, -11], [8, -7], [10, 3], [2, 10]])); strich('#fff3d6', 2.6, () => { x.moveTo(0, -6); x.lineTo(0, 5); x.moveTo(-4, 1); x.lineTo(0, 6); x.lineTo(4, 1); }); },
    stiefel() { form('#a8392c', () => { x.moveTo(-6, -11); x.lineTo(3, -11); x.lineTo(3, 2); x.quadraticCurveTo(12, 2, 12, 9); x.lineTo(-6, 9); x.closePath(); }); form('#e3b740', () => x.rect(-7.5, -12.5, 12, 4.5), 1.6); strich('#fff3d6', 1.8, () => { x.moveTo(-16, -3); x.lineTo(-10, -3); x.moveTo(-18, 3); x.lineTo(-10, 3); }); },
    herz() { form('#c9473b', () => { x.moveTo(0, 9); x.bezierCurveTo(-16, -2, -8, -14, 0, -5); x.bezierCurveTo(8, -14, 16, -2, 0, 9); x.closePath(); }); },
    schweben() { form('#f3e9cf', () => { x.moveTo(-10, 9); x.quadraticCurveTo(-8, -10, 10, -11); x.quadraticCurveTo(9, 6, -10, 9); x.closePath(); }); strich(TINTE, 1.3, () => { x.moveTo(-10, 9); x.lineTo(6, -7); }); }
  };
  // Sack am Pfahl: springt man dagegen, platzt er auf
  function sack(uhr, auf, hoehe) {
    strich('#7a5a38', 5, () => { x.moveTo(24, 1); x.lineTo(24, -hoehe - 40); x.lineTo(-4, -hoehe - 40); }); x.translate(0, -hoehe); if (auf) { strich('#8d7a55', 2, () => { x.moveTo(0, -40); x.lineTo(0, -26); }); return; }
    x.rotate(Math.sin(uhr * 2.4) * 0.08); strich('#8d7a55', 2, () => { x.moveTo(0, -40); x.lineTo(0, -14); }); form('#c9ab74', () => { x.moveTo(-5, -14); x.quadraticCurveTo(-18, 0, -12, 13); x.quadraticCurveTo(0, 18, 12, 13); x.quadraticCurveTo(18, 0, 5, -14); x.closePath(); }); strich('#8c3b2f', 2.6, () => { x.moveTo(-6, -13); x.lineTo(6, -13); }); x.fillStyle = TINTE; x.font = 'bold 15px Georgia, serif'; x.textAlign = 'center'; x.fillText('?', 0, 8);
  }

  // ---------- Drache ----------
  function drache(uhr, neig = 0) { // Sattel auf (0, 0), fliegt nach rechts
    const f = Math.sin(uhr * 7), fluegel = (farbe, d) => form(farbe, () => { const Y = -34 * f; x.moveTo(-4 + d, 6); x.quadraticCurveTo(-18 + d, Y - 8, -40 + d, Y); x.quadraticCurveTo(-34 + d, Y * 0.5 + 6, -28 + d, Y * 0.4 + 10); x.quadraticCurveTo(-22 + d, 6 + Y * 0.3, -14 + d, 12); x.closePath(); });
    x.rotate(neig); fluegel('#3f7350', 12);
    for (const [farbe, b] of [[TINTE, 13], ['#5f9a4a', 9]]) strich(farbe, b, () => { x.moveTo(-26, 13); x.quadraticCurveTo(-48, 18, -60, 6 + f * 5); });
    form('#4f8a3c', () => vieleck([[-58, 8 + f * 5], [-74, -4 + f * 7], [-66, 14 + f * 6]]), 1.8);
    form('#5f9a4a', () => oval(0, 14, 33, 14)); form('#e8dca4', () => { x.ellipse(2, 18, 26, 9, 0, 0, Math.PI); x.closePath(); }, 1.4);
    for (const X of [-16, 12]) form('#4f8a3c', () => oval(X, 27, 5, 7, 0.5), 1.8);
    for (const [farbe, b] of [[TINTE, 17], ['#5f9a4a', 13]]) strich(farbe, b, () => { x.moveTo(25, 10); x.quadraticCurveTo(42, 4, 44, -10); });
    form('#5f9a4a', () => { x.moveTo(34, -12); x.quadraticCurveTo(36, -27, 52, -24); x.quadraticCurveTo(70, -20, 71, -12); x.quadraticCurveTo(66, -5, 46, -5); x.closePath(); });
    form('#f3e2c0', () => vieleck([[40, -24], [31, -38], [47, -26]]), 1.6); auge(52, -17, 2.2); x.fillStyle = TINTE; x.beginPath(); x.arc(67, -14, 1.2, 0, 7); x.fill(); strich(TINTE, 1.4, () => { x.moveTo(54, -9); x.lineTo(69, -11); });
    for (let i = 0; i < 3; i++) form('#e3b740', () => vieleck([[-27 + i * 7, 4 - i], [-25 + i * 7, -5 - i], [-20 + i * 7, 3 - i]]), 1.3);
    fluegel('#78b35f', 0);
  }
  function wolke(uhr, blitz) { form('#6d6a80', () => { x.arc(-22, 0, 13, Math.PI * 0.5, Math.PI * 1.5); x.arc(-8, -13, 15, Math.PI, -0.4); x.arc(13, -9, 14, Math.PI * 1.3, 0); x.arc(25, 2, 11, -Math.PI / 2, Math.PI / 2); x.closePath(); }); if (blitz) form('#ffd95e', () => vieleck([[-4, 12], [-10, 30], [-2, 28], [-6, 46], [9, 23], [1, 24], [7, 12]]), 1.6); }
  function zinne(h) { form('#b9a987', () => x.rect(-17, -h, 34, h + 4)); for (const X of [-17, -5, 7]) form('#b9a987', () => x.rect(X, -h - 9, 10, 10), 1.8); form('#4a3222', () => { x.moveTo(-4, -h + 30); x.lineTo(-4, -h + 18); x.arc(0, -h + 18, 4, Math.PI, 0); x.lineTo(4, -h + 30); x.closePath(); }, 1.4); strich('rgba(42,33,24,.4)', 1.2, () => { for (let y = 44; y < h; y += 26) { x.moveTo(-15, -h + y); x.lineTo(-5, -h + y); x.moveTo(4, -h + y + 12); x.lineTo(15, -h + y + 12); } }); }

  // ---------- Zauberer und seine Gestalten ----------
  const ZAUBER = {
    mensch(uhr) { const a = Math.sin(uhr * 3) * 2; form('#5d49a3', () => { x.moveTo(-26, 1); x.quadraticCurveTo(-16, -40, -11, -66); x.lineTo(11, -66); x.quadraticCurveTo(16, -40, 26, 1); x.closePath(); }); x.fillStyle = '#f3d36b'; for (const [X, Y] of [[-10, -12], [9, -22], [-5, -40], [14, -6]]) { x.beginPath(); x.arc(X, Y, 2, 0, 7); x.fill(); } form('#4b3a86', () => vieleck([[-8, -58], [-34, -46 + a], [-30, -36 + a], [-6, -44]])); form('#e8c49a', () => kreis(-33, -41 + a, 4.6), 1.8); strich('#6b4a2a', 3.4, () => { x.moveTo(-34, -18 + a); x.lineTo(-38, -74 + a); }); form('#8fe0ec', () => kreis(-38, -78 + a, 6), 1.8); form('#e8c49a', () => kreis(0, -72, 11)); form('#f2efe6', () => { x.moveTo(-11, -72); x.quadraticCurveTo(-13, -50, -3, -40); x.quadraticCurveTo(8, -52, 10, -70); x.quadraticCurveTo(0, -64, -11, -72); x.closePath(); }, 1.8); auge(-5, -74, 1.5); zauberhut(0, -80, 1.25); },
    elefant(uhr, o = {}) { const hoch = o.hoch || 0; // schaut nach links; hoch 0–1: Vorderbein gehoben
      for (const X of [30, 8]) form('#7c808c', () => x.rect(X - 8, -28, 16, 29)); strich(TINTE, 3, () => { x.moveTo(50, -56); x.quadraticCurveTo(60, -44, 57, -30); });
      form('#969aa6', () => oval(14, -54, 42, 31)); an(-14, -28, () => form('#8a8e9a', () => x.rect(-9, -2, 18, 31)), 1, hoch * 0.9); form('#969aa6', () => x.rect(32, -30, 16, 31));
      const r = Math.sin(uhr * 2.5) * 4 - hoch * 26; for (const [f, b] of [[TINTE, 15], ['#969aa6', 11]]) strich(f, b, () => { x.moveTo(-42, -62); x.quadraticCurveTo(-62, -50, -58 - hoch * 12, -22 + r); });
      form('#969aa6', () => kreis(-30, -68, 21)); form('#f7efdc', () => { x.moveTo(-44, -54); x.quadraticCurveTo(-54, -44, -60, -50); x.quadraticCurveTo(-52, -52, -40, -60); x.closePath(); }, 1.6); form('#a9adb8', () => oval(-16, -66, 13, 19, 0.15 + Math.sin(uhr * 2) * 0.08)); auge(-38, -72, 2); zauberhut(-32, -87, 1.15, -0.12); },
    loewe(uhr, o = {}) { const s = Math.sin(uhr * 13); // schaut nach rechts
      for (const [f, b] of [[TINTE, 7], ['#cf9a4b', 3.6]]) strich(f, b, () => { x.moveTo(-28, -30); x.quadraticCurveTo(-46, -34, -48, -50 + s * 4); }); form('#7a4522', () => kreis(-48, -52 + s * 4, 5.5), 1.8);
      for (const [X, v] of [[-22, s], [-12, -s], [14, -s], [23, s]]) an(X, -18, () => form('#c08a3c', () => x.rect(-4.5, -3, 9, 22)), 1, v * 0.7);
      form('#d9a552', () => oval(-2, -30, 32, 15)); form('#7a4522', () => { for (let i = 0; i <= 12; i++) { const w = i / 12 * TAU, r = i % 2 ? 24 : 19; (i ? x.lineTo : x.moveTo).call(x, 28 + Math.cos(w) * r, -42 + Math.sin(w) * r); } x.closePath(); }); form('#d9a552', () => kreis(32, -41, 13)); form('#f0d9a8', () => oval(40, -36, 8, 6), 1.5); form('#4a2c1a', () => oval(45, -39, 3, 2.2), 0); auge(34, -45, 2); strich(TINTE, 2, () => { x.moveTo(29, -51); x.lineTo(38, -48); });
      if (o.maul) form('#8c2f2a', () => oval(42, -30, 5, 4), 1.4); zauberhut(26, -58, 1.05, -0.15); },
    maus(uhr) { const s = Math.sin(uhr * 20) * 3; for (const [f, b] of [[TINTE, 4.4], ['#c98d84', 2.2]]) strich(f, b, () => { x.moveTo(-9, -6); x.quadraticCurveTo(-20, -2, -25, -11 + s); }); form('#8c7f74', () => oval(-4, -2, 3, 2.6), 1.3); form('#8c7f74', () => oval(6 + s * 0.5, -2, 3, 2.6), 1.3); form('#a69a8e', () => { x.ellipse(0, -8, 12, 8, 0.05, 0, TAU); }, 1.8); form('#c98d84', () => kreis(3, -16, 4.6), 1.6); auge(7, -9, 1.1); x.fillStyle = '#8c3b2f'; x.beginPath(); x.arc(12.6, -7, 1.9, 0, 7); x.fill(); zauberhut(3, -17, 0.5, 0.1); }
  };
  function puff(t) { // Verwandlungswolke, t 0–1
    x.globalAlpha = Math.max(0, 1 - Math.max(0, t - 0.5) * 2); for (let i = 0; i < 9; i++) { const w = i / 9 * TAU, r = 14 + 46 * Math.min(1, t * 1.6); form(i % 2 ? '#cdbce8' : '#efe6fa', () => kreis(Math.cos(w) * r, -44 + Math.sin(w) * r * 0.8, 15 + 12 * Math.sin(Math.min(1, t * 1.4) * Math.PI)), 1.4); } x.globalAlpha = 1;
  }

  // ---------- Von oben ----------
  const OBEN = {
    fels() { x.fillStyle = 'rgba(30,24,16,.2)'; x.beginPath(); oval(3, 5, 25, 20); x.fill(); form('#8f8b85', () => vieleck([[-24, 2], [-16, -17], [4, -20], [22, -9], [23, 9], [6, 19], [-15, 16]])); form('#b3aea4', () => vieleck([[-12, -2], [-7, -12], [5, -13], [12, -5], [3, 4]]), 1.3); },
    busch() { x.fillStyle = 'rgba(30,24,16,.2)'; x.beginPath(); oval(3, 5, 25, 22); x.fill(); for (const [a, b, r] of [[-11, 6, 13], [11, 6, 13], [0, -10, 14]]) form('#5d8258', () => kreis(a, b, r), 1.8); form('#76a06c', () => kreis(0, 0, 12), 1.5); x.fillStyle = '#b8443a'; for (const [a, b] of [[-9, 7], [6, -9], [11, 8], [-3, 2]]) { x.beginPath(); x.arc(a, b, 2.4, 0, 7); x.fill(); } },
    pfuetze(uhr) { form('#7a6244', () => { x.ellipse(0, 0, 26, 17, 0.2, 0, TAU); }, 2); form('#8fb0b8', () => oval(0, 0, 21, 12.5, 0.2), 1.2); strich('rgba(255,255,255,.6)', 1.6, () => { x.arc(-3, -2, 8, 3.6, 5); }); },
    igel(uhr) { const s = Math.sin(uhr * 9) * 2; for (const d of [-1, 1]) form('#8c7f74', () => oval(d * 10, 11 + d * s, 3, 4), 1.3); form('#6b4a2a', () => { for (let i = 0; i < 20; i++) { const w = i / 20 * TAU, r = i % 2 ? 19 : 14; (i ? x.lineTo : x.moveTo).call(x, Math.cos(w) * r, Math.sin(w) * r); } x.closePath(); }, 1.6); form('#dcb87e', () => vieleck([[-7, 11], [0, 25], [7, 11]]), 1.6); x.fillStyle = TINTE; x.beginPath(); x.arc(0, 24, 2.2, 0, 7); x.arc(-3.4, 15, 1.3, 0, 7); x.arc(3.4, 15, 1.3, 0, 7); x.fill(); },
    kutsche(uhr) { const s = Math.sin(uhr * 13) * 4; x.fillStyle = 'rgba(30,24,16,.22)'; x.beginPath(); rund(-19, -40, 44, 56, 8); oval(3, 46, 20, 24); x.fill(); for (const [X, v] of [[-10, s], [10, -s]]) { for (const Y of [24, 48]) for (const d of [-5, 5]) form('#4a2f1d', () => x.rect(X + d - 2, Y + v * (d > 0 ? 1 : -1) - 4, 4, 9), 1); form('#8a5a32', () => oval(X, 38, 7.5, 18), 1.8); form('#8a5a32', () => oval(X, 60, 4.6, 8), 1.6); strich('#3a2415', 3, () => { x.moveTo(X, 24); x.lineTo(X, 50); }); } strich(TINTE, 2, () => { x.moveTo(0, 16); x.lineTo(0, 48); }); for (const [X, Y] of [[-23, -34], [17, -34], [-23, -2], [17, -2]]) form('#4a3222', () => x.rect(X, Y, 6, 17), 1.5); form('#a8392c', () => rund(-18, -42, 36, 52, 7)); form('#c9584a', () => rund(-12, -35, 24, 34, 5), 1.4); form('#e3b740', () => vieleck([[-8, -12], [-9, -25], [-4, -19], [0, -28], [4, -19], [9, -25], [8, -12]]), 1.4); },
    stamm() { x.fillStyle = 'rgba(30,24,16,.2)'; x.fillRect(-46, -7, 96, 21); form('#8a5a32', () => x.rect(-46, -11, 92, 21)); strich('rgba(42,33,24,.5)', 1.3, () => { x.moveTo(-38, -4); x.lineTo(-8, -5); x.moveTo(0, 3); x.lineTo(36, 2); x.moveTo(-26, 5); x.lineTo(-12, 5); }); form('#dcb87e', () => oval(-46, -0.5, 5, 10.5), 1.8); form('#dcb87e', () => oval(46, -0.5, 5, 10.5), 1.8); }
  };

  // ---------- Turm ----------
  const TURM = {
    ratte(uhr, r) { x.scale(r, 1); const s = Math.sin(uhr * 14) * 2; for (const [f, b] of [[TINTE, 5], ['#b98a80', 2.6]]) strich(f, b, () => { x.moveTo(-12, -7); x.quadraticCurveTo(-24, -4, -28, -14 + s); }); for (const X of [-7, 7]) form('#5f5650', () => oval(X + s, -2, 4, 3), 1.3); form('#756b63', () => oval(0, -10, 15, 9.5), 2); form('#756b63', () => vieleck([[8, -17], [25, -8], [9, -3]]), 2); form('#b98a80', () => kreis(7, -19, 4.4), 1.5); auge(14, -11, 1.4); },
    geist(uhr, r) { x.scale(r, 1); x.translate(0, Math.sin(uhr * 4) * 2); form('rgba(226,236,240,.92)', () => { x.moveTo(-11, -2); x.quadraticCurveTo(-15, -34, 0, -35); x.quadraticCurveTo(15, -34, 11, -2); x.lineTo(6, -7); x.lineTo(0, -1); x.lineTo(-6, -7); x.closePath(); }, 1.9); x.fillStyle = TINTE; x.beginPath(); oval(2, -24, 2, 3); x.fill(); x.beginPath(); oval(8, -24, 2, 3); x.fill(); x.beginPath(); oval(5, -15, 2.6, 3.4); x.fill(); },
    topf() { form('#a8603c', () => { x.moveTo(-7, 1); x.quadraticCurveTo(-15, -10, -7, -20); x.lineTo(-8, -25); x.lineTo(8, -25); x.lineTo(7, -20); x.quadraticCurveTo(15, -10, 7, 1); x.closePath(); }); strich('#f3e2c0', 2, () => { x.moveTo(-10, -11); x.lineTo(10, -11); }); },
    leiter(h) { strich('#5b3a22', 4, () => { x.moveTo(-9, 0); x.lineTo(-9, -h); x.moveTo(9, 0); x.lineTo(9, -h); }); strich('#a9733f', 3.4, () => { for (let y = 9; y < h; y += 13) { x.moveTo(-9, -y); x.lineTo(9, -y); } }); }
  };
  return { KLEID, auge, TINTE, form, vieleck, rund, kreis, oval, strich, an, kater, katerOben, DING, TAND, sack, spalte, drache, wolke, zinne, ZAUBER, puff, OBEN, TURM, zauberhut };
};
