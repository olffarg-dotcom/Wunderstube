/* Katersprung †: Kapitelseiten der Geschichte „Die Rettung der kleinen Maus“ und die Kleiderkammer. Texte und Kleider stehen in katersprung-welt.js. */
window.KaterGeschichte = function (E, FIGUR, h) {
  'use strict';
  const { x, M } = E, W = KaterWelt, { form, vieleck, kreis, oval, strich, an, TINTE } = M;
  const feder = () => { form('#2c2740', () => { x.moveTo(-16, 3); x.quadraticCurveTo(0, -11, 16, -5); x.quadraticCurveTo(4, 8, -16, 3); x.closePath(); }, 1.6); strich('#8f88a8', 1.2, () => { x.moveTo(-20, 5); x.lineTo(12, -3); }); };
  const zettel = () => { form('#fdf8ea', () => vieleck([[-15, -12], [13, -14], [16, 11], [-12, 13]]), 1.8); strich('rgba(42,33,24,.6)', 1.3, () => { for (const Y of [-6, 0, 6]) { x.moveTo(-9, Y); x.lineTo(10, Y - 1); } }); };
  const stein = u => { x.fillStyle = `rgba(127,211,224,${0.25 + 0.15 * Math.sin(u * 4)})`; x.beginPath(); x.arc(0, 0, 24, 0, 7); x.fill(); form('#7fd3e0', () => vieleck([[-9, 2], [-3, -12], [8, -6], [9, 6], [-1, 13]]), 2); };
  // Bild je Kapitel: Kater links, Gegenüber rechts
  const BILD = {
    raub(X, Y, u, B) { const f = Math.sin(u * 1.4) * 9; an(X, Y - 78 + f, () => { FIGUR.korax(u, { flug: 1, stein: false }); an(2, 34, () => FIGUR.maus(u, { winkt: 1 }), 0.85); }, 1.15); an(B * 0.5, Y - 3, feder); },
    teich(X, Y, u, B) { x.fillStyle = '#6fb3cb'; x.fillRect(B * 0.5, Y + 2, B, 400); strich('rgba(255,255,255,.6)', 2, () => { for (let i = 0; i < 5; i++) { const a = B * 0.54 + i * B * 0.1; x.moveTo(a, Y + 20 + i % 2 * 12); x.lineTo(a + 20, Y + 20 + i % 2 * 12); } }); form('#5f9a4a', () => oval(X, Y + 3, 62, 9)); an(X, Y, () => FIGUR.kroete(u, {})); an(B * 0.5, Y - 4, feder); },
    wald(X, Y, u, B) { an(X, Y, () => FIGUR.fuchs(u, {})); for (let i = 0; i < 6; i++) form('#e0b06a', () => oval(B * 0.36 + i * 17, Y + 8 + i % 2 * 5, 4, 2.6), 1.2); },
    berge(X, Y, u) { an(X, Y, () => { x.rotate(0.05); FIGUR.riese(u, { schlaf: 1 }); }, 1.25); h.z('Chrrr …', X + 20, Y - 190 - Math.sin(u) * 6); },
    nacht(X, Y, u) { strich('#1d1424', 9, () => { x.moveTo(X + 90, Y - 60); x.quadraticCurveTo(X + 20, Y - 66, X - 44, Y - 54); }); an(X, Y - 58, () => FIGUR.eule(u * 0.12, {})); },
    schloss(X, Y, u) { an(X, Y, () => M.ZAUBER.mensch(u), 1.15); },
    sturm(X, Y, u) { an(X + 10, Y - 180, () => FIGUR.gewitter(u, { zorn: 1 }), 0.8); an(X, Y, () => FIGUR.korax(u, { stein: false }), 1.1); an(X - 52, Y - 96 + Math.sin(u * 3) * 4, () => stein(u)); },
    burg(X, Y, u) { an(X + 20, Y - 150, () => { strich('#6b5a3a', 2.4, () => { x.moveTo(0, -60); x.lineTo(0, -900); }); FIGUR.kaefig(u); }); an(X - 6, Y, () => FIGUR.korax(u, {}), 1.15); }
  };
  const NACH = ['dachs', 'kroete', 'fuchs', 'riese', 'eule', '', '', 'korax'], DABEI = { 2: zettel };
  /* S: { was: 'start' | 'danach' | 'kleid', kap, id, t } */
  function malen(S) {
    const B = E.B, H = E.hoch, Y = Math.round(H * 0.84), K = W.KAPITEL[S.kap], u = E.uhr, L = S.was === 'start' ? (S.kap === 7 ? 'raben' : S.kap === 6 ? 'raben' : K.route[0][0]) : S.was === 'danach' ? (K.ende ? 'wiese' : K.route[3][0]) : 'wiese', bx = Math.min(B * 0.76, B / 2 + 310), kx = Math.max(B * 0.22, B / 2 - 300);
    x.fillStyle = W.LAND[L].himmel[0]; x.fillRect(0, 0, B, H); x.save(); x.translate(0, Y - E.GY); E.landschaft(u * 5, true, L); x.restore();
    let titel, text;
    if (S.was === 'start') { titel = K.titel; text = K.text; BILD[K.bild](bx, Y, u, B); an(kx, Y, () => M.kater({ uhr: u, ruht: true }), 1.5); }
    else if (S.was === 'danach') { titel = K.ende ? 'Gute Freunde' : 'Geschafft!'; text = K.danach; if (K.ende) { const s = Math.abs(Math.sin(u * 5)) * 4; an(B / 2 + 74, Y, () => { x.scale(-1, 1); FIGUR.korax(u, { stein: false }); }, 1.05); an(B / 2 + 4, Y - s, () => { x.scale(-1, 1); FIGUR.maus(u, {}); }, 1.25); an(B / 2 - 74, Y, () => M.kater({ uhr: u, lauf: u * 7 }), 1.45); } else { if (NACH[S.kap]) an(bx, Y, () => FIGUR[NACH[S.kap]](NACH[S.kap] === 'eule' ? u * 0.12 : u, {}), 1.05); else if (S.kap === 5) an(bx, Y, () => M.ZAUBER.maus(u), 1.5); else an(bx, Y - 70, () => M.drache(u, 0), 0.9); if (S.kap === 4) an(B / 2, Y - 6, () => form('#c9473b', () => vieleck([[-18, -5], [18, -7], [4, 9]]))); if (DABEI[S.kap]) an(B / 2, Y - 6, DABEI[S.kap]); an(kx, Y, () => M.kater({ uhr: u, ruht: true }), 1.5); } }
    else { const k = W.KLEIDER.find(q => q.id === S.id); titel = 'Neu in der Kleiderkammer'; text = `${k.name}! Der Kater zieht das neue Stück gleich an. Es gehört dir für immer, und umziehen geht jederzeit.`; an(B / 2, Y, () => M.kater({ uhr: u, ruht: true }), 2.6); for (let i = 0; i < 9; i++) { const w = i / 9 * 6.28 + u * 0.7; an(B / 2 + Math.cos(w) * 84, Y - 66 + Math.sin(w) * 66, () => form('#ffe58a', () => { for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28, r = q % 2 ? 2.6 : 6.5; (q ? x.lineTo : x.moveTo).call(x, Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); }, 1.2)); } }
    const b = Math.min(440, B - 20), t = Math.min(1, S.t / 0.3); h.schrift(16); const z = h.umbruch(text, b - 34), kopf = S.was === 'start' ? `Kapitel ${S.kap + 1}` : '', hh = 54 + (kopf ? 18 : 0) + z.length * 21.5 + 20;
    x.save(); x.globalAlpha = t; x.translate(B / 2, 12); form('rgba(250,241,218,.95)', () => M.rund(-b / 2, 0, b, hh, 12), 2.6); strich('#b08d4c', 1.5, () => M.rund(-b / 2 + 5, 5, b - 10, hh - 10, 9)); let y = 24; if (kopf) { h.schrift(13.5); x.fillStyle = '#6b5138'; x.fillText(kopf, 0, y); y += 20; } h.schrift(21); x.fillStyle = '#8c3b2f'; x.fillText(titel, 0, y + 2, b - 24); y += 28; h.schrift(16, ''); x.fillStyle = TINTE; for (const l of z) { x.fillText(l, 0, y); y += 21.5; } h.schrift(13, 'italic '); x.fillStyle = '#6b5138'; x.fillText('Tippen, dann geht es weiter', 0, y + 1); x.restore();
  }

  // ---------- Kleiderkammer ----------
  const LEER = { stulpe: null, sporn: 0, muster: null, art: '' }, TEILE = { hut: 'Hut', umhang: 'Umhang', stiefel: 'Stiefel' };
  function tragen(d, ziel = M.KLEID) { const a = d.kleider && typeof d.kleider === 'object' ? d.kleider : {}, n = W.frei(d.siege); Object.assign(ziel, LEER); for (const teil in TEILE) { const i = W.KLEIDER.findIndex(k => k.teil === teil && k.id === a[teil]); Object.assign(ziel, W.KLEIDER[i >= 0 && i < n ? i : W.KLEIDER.findIndex(k => k.teil === teil)].an); } }
  function kammer(ctx, d, fertig) {
    const { $ } = ctx, n = W.frei(d.siege), cv = $('canvas', { width: 400, height: 300, class: 'ks-spiegel', role: 'img', 'aria-label': 'Der Kater vor dem Spiegel' }), c = cv.getContext('2d'), P = KaterBilder(c), wahl = $('div', { class: 'ks-kleider' }); c.scale(2, 2); c.lineJoin = c.lineCap = 'round';
    const zeigen = () => { tragen(d, P.KLEID); c.clearRect(0, 0, 200, 150); c.fillStyle = '#efe2c2'; c.fillRect(0, 0, 200, 150); c.fillStyle = '#c9a77a'; c.fillRect(0, 128, 200, 22); P.an(72, 132, () => P.kater({ uhr: 1, ruht: true }), 1.85); P.an(152, 88, () => P.katerOben(0, 1), 1.5);
      const a = d.kleider || {}; wahl.replaceChildren(...Object.keys(TEILE).map(teil => $('div', { role: 'group', 'aria-label': TEILE[teil] }, [$('b', { text: TEILE[teil] }), ...W.KLEIDER.map((k, i) => [k, i]).filter(([k]) => k.teil === teil).map(([k, i], j) => $('button', { text: i < n ? k.name : `🔒 noch ${(i - 2) * 3 - (d.siege || 0)} Siege`, disabled: i >= n ? '' : null, 'aria-label': i < n ? k.name : `${k.name}, noch gesperrt`, 'aria-pressed': String(a[teil] ? a[teil] === k.id : j === 0), onclick: () => { d.kleider = { ...a, [teil]: k.id }; tragen(d); fertig(); zeigen(); } }))]))); };
    zeigen(); const s = d.siege || 0; ctx.overlay('Kleiderkammer', [cv, $('p', { class: 'klein', text: n < W.KLEIDER.length ? `Nach je drei besiegten Endgegnern kommt ein neues Stück dazu. Bisher besiegt: ${s}. Was du hast, bleibt auch nach einem Neustart.` : `Alle Stücke gehören dir. Besiegte Endgegner: ${s}.` }), wahl], [['Fertig', null, true]]);
  }
  return { malen, tragen, kammer };
};
