// Mitspieler für Katersprung (läuft im Spiel): probiert auf einer Kopie, welche Eingabe in den nächsten gut 1,3 Sekunden am längsten ohne Stolpern bleibt.
window.KATERBOT = function (T, { bis = () => false, sekunden = 600, unsterblich = false } = {}) {
  const dt = 1 / 60, WEIT = 78, treffer = [], modi = {}; let halt = 0, zeit = 0;
  const KAMPF = [['nichts'], ['tipp', 1], ['tipp', 13], ['duck']], FLUG = [['nichts'], ['tipp', 8], ['tipp', 20], ['tipp', 45]], SEITEN = [['nichts'], ['links', 6], ['rechts', 6], ['links', 16], ['rechts', 16], ['links', 34], ['rechts', 34], ['links', 60], ['rechts', 60]], TIPP = [['nichts'], ['tipp', 1]];
  const WEGE = { drache: FLUG, gewitter: FLUG, oben: [['nichts'], ['spur', -1, 1], ['spur', 1, 1], ['spur', -1, 2], ['spur', 1, 2]], turm: TIPP, wirbel: TIPP, eis: TIPP, baum: TIPP, mond: [['nichts'], ['tipp', 1]], fluss: SEITEN, aufzug: SEITEN, tunnel: SEITEN };
  const wege = m => WEGE[m] || KAMPF, lang = w => (w[0] === 'tipp' || w[0] === 'links' || w[0] === 'rechts' ? w[1] : 0);
  const tu = w => { if (w[0] === 'tipp') T.druck(T.B / 2, 0); else if (w[0] === 'duck') T.ducken(); else if (w[0] === 'spur') for (let i = 0; i < w[2]; i++) T.druck(w[1] < 0 ? 0 : T.B, 0); else if (w[0] !== 'nichts') T.richtung = w[0] === 'links' ? -1 : 1; };
  // Wie weit ist das nächste Ziel (Keks, Feuerperle)? Kleiner Zuschlag, damit der Mitspieler trifft und nicht nur ausweicht.
  const lohn = (G, g0) => { const s = G.s, s0 = g0.s; if (!s || !s0) return 0; if (s.flug && !s0.flug) return 5; if (s.feuer && !s0.feuer) return 5; if (G.modus === 'gewitter' && s.perle) return -Math.abs(s.perle.y - s.y) / 400; return 0; };
  const vorhersage = (w, spaeter) => T.probieren(G => { const m = G.modus, g0 = { s: G.s && { ...G.s } }; let h = G.hit, plus = 0; G.herzen = 9; if (!halt) { T.halten = false; T.richtung = 0; } let n = halt; for (let i = 0; i < WEIT; i++) { if (i === spaeter) { tu(w); n = lang(w); } if (n > 0 && --n === 0) T.los(); T.schritt(dt); if (G.hit > h) return i; h = G.hit; if (G.modus !== m || G.bl || G.rein) return WEIT + plus; plus = Math.max(plus, lohn(G, g0)); } return WEIT + plus + (G.taler % 1000) * 1e-4; });
  T.laeuft = true; let n = 0;
  while (zeit < sekunden && !bis(T.G) && T.G.herzen > 0) {
    const G = T.G; modi[G.modus] = (modi[G.modus] || 0) + dt; G.tafel = null; if (G.seiten.length) { if (G.seiten[0].was === 'danach' && G.seiten[0].kap === 7) break; G.seiten.length = 0; }
    const ziel = G.s && (G.s.keks || G.s.perle), flug = G.modus === 'drache' || G.modus === 'gewitter';
    if (!G.bl && !G.rein && n % 3 === 0 && (!halt || flug)) {
      const ohne = vorhersage(['nichts'], 0);
      if (G.modus === 'zauberer' && G.s.ph === 2 && G.s.dist < 78) tu(['tipp', 1]), T.los();
      else if ((ohne < WEIT && (ohne < 48 || flug)) || (ziel && ohne < WEIT + 4)) { let best = ohne, w = null; for (const o of wege(G.modus).slice(1)) { const a = vorhersage(o, 0), sp = a >= WEIT ? 0 : vorhersage(o, 6); if (a > best + 1e-3 && a >= sp) { best = a; w = o; } } if (w) { T.los(); tu(w); halt = lang(w); } }
    }
    if (halt > 0 && --halt === 0) T.los(); const h = G.hit, hz = G.herzen, mo = G.modus, s0 = G.s; T.schritt(dt); n++; zeit += dt;
    if (T.G.herzen < hz || (T.G.hit > h && mo === 'zauberer')) { treffer.push([mo, s0 ? Math.round(s0.t) : Math.round(T.G.m), T.G.ob.filter(o => o.x > 20 && o.x < 200).map(o => o.art).join('+')]); if (unsterblich) T.G.herzen = 3; }
    else if (T.G.hit > h && mo === 'drache' && s0.t < 13.9) treffer.push([mo, Math.round(s0.t), '']);
  }
  T.laeuft = false; T.los(); const G = T.G; for (const a in modi) modi[a] = Math.round(modi[a]); return { m: Math.floor(G.m), gesamt: Math.floor(G.m + G.extra), etappe: G.etappe, herzen: G.herzen, taler: G.taler, v: Math.round(G.v), zeit: Math.round(zeit), treffer, modi };
};
