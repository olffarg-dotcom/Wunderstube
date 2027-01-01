// Mitspieler für Katersprung (läuft im Spiel): probiert auf einer Kopie, welche Eingabe in den nächsten gut 1,3 Sekunden am längsten ohne Stolpern bleibt.
window.KATERBOT = function (T, { bis = () => false, sekunden = 600, unsterblich = false } = {}) {
  const dt = 1 / 60, WEIT = 78, treffer = [], modi = {}; let halt = 0, zeit = 0;
  const WEGE = { lauf: [['nichts'], ['tipp', 1], ['tipp', 13], ['duck']], drache: [['nichts'], ['tipp', 8], ['tipp', 20], ['tipp', 45]], oben: [['nichts'], ['links'], ['rechts'], ['links2'], ['rechts2']], turm: [['nichts'], ['tipp', 1]], wirbel: [['nichts'], ['tipp', 1]], zauberer: [['nichts'], ['tipp', 1], ['tipp', 13], ['duck']] };
  const tu = w => { if (w[0] === 'tipp') T.druck(T.B / 2, 0); else if (w[0] === 'duck') T.ducken(); else if (w[0] !== 'nichts') for (let i = 0; i < (w[0].endsWith('2') ? 2 : 1); i++) T.druck(w[0][0] === 'l' ? 0 : T.B, 0); };
  const vorhersage = (w, spaeter) => T.probieren(G => { const m = G.modus; let h = G.hit; G.herzen = 9; if (!halt) T.halten = false; let n = halt; for (let i = 0; i < WEIT; i++) { if (i === spaeter) { tu(w); n = w[1] || 0; } if (n > 0 && --n === 0) T.los(); T.schritt(dt); if (G.hit > h) return i; h = G.hit; if (G.modus !== m || G.bl) return WEIT; } return WEIT + (G.taler % 1000) * 1e-4; });
  T.laeuft = true; let n = 0;
  while (zeit < sekunden && !bis(T.G) && T.G.herzen > 0) {
    const G = T.G; modi[G.modus] = (modi[G.modus] || 0) + dt; if (G.tafel) { G.tafel = null; }
    if (!G.bl && n % 3 === 0 && (!halt || G.modus === 'drache')) { const ohne = vorhersage(['nichts'], 0); if (G.modus === 'zauberer' && G.s.ph === 2 && G.s.dist < 78) tu(['tipp', 1]), T.los(); else if (ohne < WEIT && (ohne < 48 || G.modus === 'drache')) { let best = ohne, w = null; for (const o of WEGE[G.modus].slice(1)) { const a = vorhersage(o, 0), sp = a >= WEIT ? 0 : vorhersage(o, 6); if (a > best && a >= sp) { best = a; w = o; } } if (w) { T.los(); tu(w); halt = w[0] === 'tipp' ? w[1] : 0; } } }
    if (halt > 0 && --halt === 0) T.los(); const h = G.hit, mo = G.modus, t0 = G.s && G.s.t; T.schritt(dt); n++; zeit += dt;
    if (T.G.hit > h && !(mo === 'drache' && t0 > 13.9) && !(mo === 'lauf' && T.G.herzen === G.herzen && T.G.hit <= 0.6)) { treffer.push([mo, mo === 'drache' ? Math.round(t0) : T.G.s && T.G.s.ph, Math.round(T.G.m), T.G.ob.filter(o => o.x > 20 && o.x < 200).map(o => o.art).join('+')]); if (unsterblich) T.G.herzen = 3; }
  }
  T.laeuft = false; T.los(); const G = T.G; for (const a in modi) modi[a] = Math.round(modi[a]); return { m: Math.floor(G.m), gesamt: Math.floor(G.m + G.extra), etappe: G.etappe, herzen: G.herzen, taler: G.taler, v: Math.round(G.v), zeit: Math.round(zeit), treffer, modi };
};
