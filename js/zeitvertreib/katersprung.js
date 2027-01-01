/* Wunderstube, Spiele ohne Punkte: Katersprung †, nach dem Hüpfen aus Florians App Wohlzeit. Der gestiefelte Kater läuft zum Schloss und springt über Hindernisse.
   Gemessen wird die Strecke; der Lauf wird schneller. Drei Herzen, jedes Stolpern kostet eins. Rechenmaß: 40 Einheiten = 1 Meter, der Kater ist rund 46 Einheiten hoch.
   Alle 150 m kommt eine Zwischenstrecke (katersprung-strecken.js), drei Diamanten rufen den Drachen. Figuren: katersprung-bilder.js.
   Ablauf: G.modus (lauf oder Strecke), G.bl (Kreisblende beim Wechsel), G.tafel (kurze Beschreibung, beim ersten Mal wartet sie auf einen Tipp). */
(function () {
  'use strict';
  const TEMPO = [['Gemütlich', 150, 200, 0.5], ['Wird schneller', 165, 430, 2], ['Wild', 240, 560, 4]]; // Name, Start, Höchsttempo, Zuwachs je Sekunde
  const KX = 82, R = 15, TINTE = '#2a2118', ZONE = 150; // Platz des Katers, Trefferradius, Meter je Landschaft
  const LAND = [
    { name: 'Wiese', himmel: ['#cfe0dc', '#efe4cc'], huegel: '#a9bf86', boden: '#8fa765' },
    { name: 'Wald', himmel: ['#b9cbb8', '#e6dfc0'], huegel: '#7f9f78', boden: '#6f8a55' },
    { name: 'Berge', himmel: ['#c5cfdb', '#ece2cf'], huegel: '#a7a294', boden: '#a08c66' },
    { name: 'Schloss', himmel: ['#8e84a6', '#eec39a'], huegel: '#8a7a92', boden: '#7d7a58' }];
  const zone = m => Math.floor(m / ZONE) % LAND.length, FOLGE = ['oben', 'turm', 'wirbel', 'zauberer'];
  /* Hindernisse: w Breite, h Höhe, f Eigentempo (1 = steht auf dem Weg), typ boden | luft | oben (ducken) | spalte; hohl: klein passt der Kater darunter durch */
  const ART = {
    stein: { w: 24, h: 26 }, stumpf: { w: 24, h: 26 }, tonne: { w: 24, h: 29 }, zaun: { w: 34, h: 40, hohl: 1 }, heuwagen: { w: 72, h: 42, hohl: 1 }, holzstoss: { w: 40, h: 39 }, fels: { w: 32, h: 43 }, ruestung: { w: 26, h: 45 },
    stamm: { w: 24, h: 27, f: 1.35 }, geroell: { w: 26, h: 29, f: 1.4 }, fass: { w: 24, h: 27, f: 1.35 }, steinschlag: { w: 26, h: 29 }, welle: { w: 24, h: 22 },
    kraehe: { w: 30, h: 16, f: 1.25, typ: 'luft' }, fledermaus: { w: 30, h: 14, f: 1.2, typ: 'luft' }, ast: { w: 44, h: 0, typ: 'oben' }, tor: { w: 44, h: 0, typ: 'oben' }, leuchter: { w: 48, h: 0, typ: 'oben' }, spalte: { w: 80, h: 0, typ: 'spalte' }, pilz: { w: 36, h: 18, typ: 'pilz' } };
  // Was in welcher Landschaft vorkommt
  const ORTE = [
    { klein: ['stein', 'stumpf'], gross: ['zaun'], breit: ['heuwagen'], flug: ['kraehe'] },
    { klein: ['stumpf', 'stein'], gross: ['holzstoss'], roll: ['stamm'], flug: ['kraehe'], oben: ['ast'] },
    { klein: ['stein'], gross: ['fels'], roll: ['geroell'], flug: ['kraehe'], spalte: ['spalte'], fall: ['steinschlag'] },
    { klein: ['tonne'], gross: ['ruestung'], roll: ['fass'], flug: ['fledermaus'], oben: ['tor'], spalte: ['spalte'] }];
  /* Abfolgen: [ab Meter, Gewicht, [[Sekunde, was], …]]. Zeiten statt Abstände, damit sie bei jedem Tempo gleich gut zu schaffen sind. */
  const ABFOLGEN = [
    [0, 3, [[0, 'klein']]], [0, 2, [[0, 'gross']]], [0, 2, [[0, 'klein'], [1.2, 'klein']]], [30, 2, [[0, 'klein'], [0.2, 'klein']]], [30, 2, [[0, 'pilz']]], [40, 2, [[0, 'breit']]],
    [60, 2, [[0, 'flug']]], [60, 2, [[0, 'flug'], [1.2, 'klein']]], [60, 2, [[0, 'klein'], [1.25, 'gross']]], [90, 2, [[0, 'klein'], [1.15, 'klein'], [2.3, 'klein']]], [110, 2, [[0, 'gross'], [1.3, 'breit']]],
    [0, 3, [[0, 'oben']]], [0, 2, [[0, 'oben'], [1.25, 'klein']]], [0, 2, [[0, 'klein'], [1.3, 'oben']]], [200, 1, [[0, 'oben'], [0.5, 'oben']]],
    [0, 3, [[0, 'roll']]], [0, 2, [[0, 'roll'], [1.2, 'roll']]], [200, 2, [[0, 'klein'], [1.25, 'roll'], [2.45, 'gross']]],
    [0, 3, [[0, 'spalte']]], [0, 2, [[0, 'spalte'], [1.3, 'klein']]], [330, 2, [[0, 'spalte'], [1.25, 'spalte']]], [0, 3, [[0, 'fall']]], [330, 2, [[0, 'fall'], [1.25, 'fall']]], [400, 2, [[0, 'flug'], [1.25, 'gross'], [2.5, 'klein']]], [450, 2, [[0, 'roll'], [1.25, 'oben'], [2.5, 'klein']]]];
  const TAFELN = { // Die Sprüche des Zauberers stehen so bei Grimm 1812
    oben: 0, turm: 0, wirbel: 0, zauberer: 0, drache: 0,
    ducken: { titel: 'Kopf einziehen!', text: 'Halte unten links auf „Ducken“ oder wische nach unten.', geste: 'ducken' },
    sack: { titel: 'Ein Sack am Pfahl', text: 'Spring dagegen! Darin steckt etwas, das den Kater groß, klein oder schnell macht.', geste: 'tippen' },
    elefant: { titel: '„Das ist mir eine Kleinigkeit.“', text: 'Der Elefant stampft. Spring über die Wellen im Boden.', geste: 'tippen' },
    loewe: { titel: '„Das ist auch nichts.“', text: 'Lauf vor dem Löwen davon! Jetzt geht es nach links.', geste: 'tippen' },
    maus: { titel: '„Liebes Kätzchen, das kann ich auch.“', text: 'Jetzt jagst du! Hol die Maus ein und fang sie mit einem Sprung.', geste: 'tippen' },
    sieg: { titel: 'Der Zauberer ist besiegt!', text: 'Das Schloss gehört jetzt dem Grafen. Der Weg geht weiter und wird schwerer.', geste: '' } };

  Zeitvertreib.registrieren({
    id: 'katersprung', titel: 'Katersprung', sym: '🐈', art: 'frei',
    kurz: 'Mit dem gestiefelten Kater über Stock und Stein bis zum Zauberer',
    regeln: 'Der gestiefelte Kater läuft von selbst. Tippen springt, länger halten springt höher, in der Luft geht ein zweiter Sprung.\n' +
      'Unter Ästen und Toren duckst du dich: unten links „Ducken“ halten oder nach unten wischen.\n' +
      'Spring gegen die Säcke am Pfahl: Der rote Stein macht groß und stark, der blaue klein, die Stiefel schnell.\n' +
      'Drei Diamanten rufen den Drachen. Halten steigt, loslassen sinkt.\n' +
      'Alle 150 Meter wechselt die Ansicht: Hohlweg von oben, Turm, Zauberwirbel und am Schloss der Zauberer. Eine Tafel sagt jedes Mal, was zu tun ist.\n' +
      'Stolpern kostet ein Herz. Zehn Taler bringen ein Herz zurück; sind alle da, schwebt der Kater sechs Sekunden lang sanft.\n' +
      'Gezählt wird die Strecke. Für jede der drei Geschwindigkeiten wird dein Bestwert gespeichert, und du kannst jederzeit aufhören.',
    stand(d) { return [d.spiel ? 'angefangen' : '', d.rekord ? `Rekord ${d.rekord} m` : ''].filter(Boolean).join(' · ') || 'noch kein Rekord'; },
    starten(feld, ctx) {
      const { $ } = ctx, d = ctx.daten; if (!d.kennt || typeof d.kennt !== 'object') d.kennt = {};
      let G = null, an = true, laeuft = false, ende = false, halten = false, letzte = 0, W = 0, H = 0, k = 1, B = 380, hoch = 400, GY = 300, tempo = TEMPO[d.tempo] ? d.tempo : 1, uhr = 0, kopfText = '', probe = false, teile = [], rufe = [], ruck = 0, duckFinger = null, finger = null;
      const wahl = $('div', { class: 'fr-wahl', role: 'group', 'aria-label': 'Geschwindigkeit' }, TEMPO.map(([t], i) => $('button', { text: t, onclick: () => { if (i !== tempo) neu(false, i); } })));
      const cv = $('canvas', { class: 'sl-bild', role: 'img', 'aria-label': 'Der gestiefelte Kater läuft durch die Landschaft' }), x = cv.getContext('2d'), kasten = $('div', { class: 'sl-kasten ks-kasten' }, cv);
      feld.append(wahl, kasten);
      const M = KaterBilder(x), { form, vieleck } = M;
      const ton = (a, n) => { if (!probe) WsFx.ton(a, n); };

      const frisch = () => ({ m: 0, extra: 0, v: TEMPO[tempo][1], herzen: 3, taler: 0, edel: 0, etappe: 0, runde: 0, modus: 'lauf', s: null, bl: null, tafel: null, y: 0, vy: 0, spruenge: 0, schub: 0, duck: 0, ob: [], ta: [], naechst: 1.2, zuletzt: -1, ohneEdel: 0, ohneSack: 1, hit: 0, schweben: 0, gross: 0, klein: 0, schnell: 0, stauch: 0, abflug: null });
      const meter = () => Math.floor(G.m + G.extra);
      // Gespeichert: { t Tempo, m Meter im Lauf, x Meter in Zwischenstrecken, v Tempo jetzt, h Herzen, a Taler, e Diamanten, n geschaffte Etappen }. Hindernisse entstehen neu, eine angefangene Zwischenstrecke beginnt von vorn.
      const sichern = () => { d.tempo = tempo; ctx.merken(!ende && meter() >= 5 ? { t: tempo, m: Math.floor(G.m), x: Math.floor(G.extra), v: Math.round(G.v), h: G.herzen, a: G.taler, e: G.edel, n: G.etappe } : null); };
      function laden(s) {
        if (!s || !TEMPO[s.t] || !(s.m >= 0 && s.m < 1e6) || !(s.m + (+s.x || 0) >= 5) || ![1, 2, 3].includes(s.h)) return false;
        const zahl = (v, max) => Math.max(0, Math.min(max, Math.floor(+v) || 0));
        tempo = s.t; G = frisch(); G.m = Math.floor(s.m); G.extra = zahl(s.x, 1e6); G.v = Math.min(TEMPO[tempo][2], Math.max(TEMPO[tempo][1], +s.v || 0)); G.herzen = s.h; G.taler = zahl(s.a, 1e6); G.edel = zahl(s.e, 3);
        const e = Math.floor(G.m / ZONE); G.etappe = s.n === undefined ? e : Math.min(e, Math.max(e - 1, zahl(s.n, 1e5))); G.runde = Math.floor(G.etappe / FOLGE.length); return true; // ältere Stände kennen n nicht
      }
      function neu(sofort, t = tempo) {
        const los = () => { tempo = t; ende = laeuft = halten = false; duckFinger = finger = null; teile = []; rufe = []; G = frisch(); sichern(); kopf(); malen(); };
        if (sofort || ende || meter() < 5) los(); else ctx.overlay('Neuer Lauf?', [$('p', { text: 'Der angefangene Lauf ist dann weg.' })], [['Neuer Lauf', los, true], ['Abbrechen', null]]);
      }
      function kopf() {
        const b = d.best && d.best['v' + tempo], t = `${'♥'.repeat(G.herzen)}${'♡'.repeat(3 - G.herzen)} · ${meter()} m`;
        if (t !== kopfText) { kopfText = t; ctx.anzeige(t); }
        const a = (G.tafel && laeuft ? `${G.tafel.titel} ${G.tafel.text}` : (laeuft ? (G.modus === 'lauf' ? LAND[zone(G.m)].name : STRECKEN[G.modus].titel) : ende ? 'Der Lauf ist vorbei.' : 'Tippen, dann läuft der Kater los.') + (b ? ` · Bestwert ${b} m` : ''));
        if (a !== kopf.a) { kopf.a = a; ctx.aufgabe(a); }
        [...wahl.children].forEach((e, i) => e.setAttribute('aria-pressed', String(i === tempo)));
      }

      // ---------- Werkbank für die Strecken ----------
      const E = {
        x, M, KX, ton, get G() { return G; }, get B() { return B; }, get hoch() { return hoch; }, get GY() { return GY; }, get uhr() { return uhr; }, get halten() { return halten; }, ruhig: WsFx.ruhig,
        funken(X, Y, farbe, n = 8) { if (probe || WsFx.ruhig) return; for (let i = 0; i < n; i++) { const w = Math.random() * 7, v = 50 + Math.random() * 130; teile.push({ x: X, y: Y, vx: Math.cos(w) * v, vy: Math.sin(w) * v - 50, g: 260, t: 0, d: 0.45 + Math.random() * 0.35, r: 2 + Math.random() * 3, farbe }); } },
        ruck() { if (!probe && !WsFx.ruhig) ruck = 0.25; },
        ruf(text, X = KX + 20, Y = GY - 110) { if (!probe) rufe.push({ text, x: X, y: Y, t: 0 }); },
        lauf() { G.modus = 'lauf'; G.s = null; G.ob = []; G.ta = []; G.naechst = 1.1; }, // ohne Blende
        weiter() { G.etappe++; G.runde = Math.floor(G.etappe / FOLGE.length); wechsel('lauf'); },
        tafel(id) { const t = TAFELN[id] || STRECKEN[id]; if (probe) return; G.tafel = { titel: t.titel, text: t.text, geste: t.geste, t: 0, warte: !d.kennt[id] }; d.kennt[id] = 1; ton('licht'); },
        taler(X, Y) { G.taler++; ton('treffer', G.taler % 10); E.fliegen('taler', X, Y); if (G.taler % 10) return; if (G.herzen < 3) { G.herzen++; ton('funkeln'); E.ruf('Ein Herz zurück!'); } else if (G.modus === 'lauf') { G.schweben = 6; ton('funkeln'); E.ruf('Der Kater schwebt!'); } },
        diamant(X, Y) { if (G.edel >= 3) return; G.edel++; ton('reihe', G.edel); E.fliegen('diamant', X, Y); E.funken(X, Y, '#a0e8f0', 10); E.ruf(G.edel < 3 ? `${G.edel} von 3 Diamanten` : 'Der Drache kommt!'); },
        fliegen(art, X, Y) { if (probe || WsFx.ruhig) return; if (G.modus === 'zauberer' && STRECKEN.zauberer.spiegel(G.s)) X = B - X; teile.push({ art, x: X, y: Y, x0: X, y0: Y, zu: art === 'taler' ? [20, 21] : [88 + (G.edel - 1) * 22, 20], t: 0, d: 0.5 }); },
        stolpern, physik, bewegen, setzen, springen, landschaft, saal, dinge, figur, balken, zuruf,
        pfeile() { if (G.tafel || G.s.t > 6) return; x.globalAlpha = 0.5; for (const r of [-1, 1]) M.an(B / 2 + r * (B / 2 - 34), hoch - 44, () => { form('#fdf8ea', () => M.kreis(0, 0, 21)); M.strich(TINTE, 4, () => { x.moveTo(-r * 4, -8); x.lineTo(r * 6, 0); x.lineTo(-r * 4, 8); }); }); x.globalAlpha = 1; }
      };
      const STRECKEN = KaterStrecken(E);

      // ---------- Eingabe ----------
      function springen() {
        if (G.duck && !G.y) { G.duck = 0; duckFinger = null; }
        if (G.spruenge < 2) { G.vy = G.spruenge ? 330 : 390; G.spruenge++; G.schub = 0.22; ton('schieben'); if (!G.y) staub(5); }
      }
      function ducken() { G.duck = 0.45; if (G.y > 0) { G.vy = Math.min(G.vy, -620); G.schub = 0; } }
      const duckt = () => G.modus === 'lauf' || (G.modus === 'zauberer' && G.s.ph === 1);
      const duckFeld = (px, py) => duckt() && px < 112 && py > GY + 20;
      function druck(px, py, r) {
        if (ende || !an || document.querySelector('.overlay')) return;
        if (!laeuft) { laeuft = true; letzte = 0; kopf(); requestAnimationFrame(takt); if (G.modus === 'lauf' && !G.tafel && !G.bl) return; }
        if (G.tafel) { if (G.tafel.t > 0.35) { G.tafel = null; kopf(); } return; }
        if (G.bl) return; halten = true;
        if (G.modus === 'lauf') springen(); else STRECKEN[G.modus].druck(px, py, r);
      }

      // ---------- Lauf ----------
      const masz = () => (G.gross > 0 ? 1.65 : G.klein > 0 ? 0.56 : 1);
      // Hindernis so setzen, dass es nach `spaeter` Sekunden (zusätzlich zum Anlauf) beim Kater ist, auch wenn es selbst rollt oder fliegt
      function setzen(art, spaeter, v = G.v, kx = KX) {
        const a = ART[art], f = a.f || 1, o = { art, x: kx + v * f * ((B + 50 - kx) / v + spaeter), w: a.w, h: a.h };
        if (a.typ === 'luft') { o.y = 60 + Math.random() * 22; o.ph = Math.random() * 6; } if (a.typ === 'spalte') o.w = Math.max(56, Math.min(128, v * 0.3)); if (art === 'steinschlag') o.hoch = 380;
        G.ob.push(o); return o;
      }
      const bogen = (X, h, n, br, b = 34) => { for (let i = 0; i < n; i++) G.ta.push({ x: X + (i - (n - 1) / 2) * b, y: h + Math.sin((i + 0.5) / n * Math.PI) * br }); };
      function abfolge(nr) { // setzt eine Abfolge, liefert ihre Dauer
        const Z = ORTE[zone(G.m)], v = G.v, such = l => l[Math.floor(Math.random() * l.length)]; let dauer = 0;
        for (const [t, was] of ABFOLGEN[nr][2]) {
          dauer = t; if (was === 'pilz') { const o = setzen('pilz', t); bogen(o.x + v * 0.55, 150, 4, 40, 36); continue; }
          const o = setzen(such(Z[was]), t), typ = ART[o.art].typ, f = ART[o.art].f || 1; if (Math.random() < 0.55) { const X = KX + (o.x - KX) / f; if (typ === 'oben') bogen(X, 16, 3, 0, 30); else if (typ === 'luft') bogen(X + 6, 20, 3, 0, 30); else bogen(X, 72, 3, 24, 32); }
        }
        return dauer;
      }
      function hindernis() {
        const Z = ORTE[zone(G.m)], eng = Math.min(1, (G.v - 150) / 300), m = meter();
        if (G.ohneSack > 3 && Math.random() < 0.55 && !G.gross && !G.klein && !G.schnell) { G.ohneSack = 0; G.ta.push({ x: B + 60, y: 92, sack: 1 }); G.naechst = 1.3; return; }
        G.ohneSack++;
        if (G.edel < 3 && ++G.ohneEdel > 2 && Math.random() < 0.6) { G.ohneEdel = 0; G.ta.push({ x: B + 50, y: Math.random() < 0.5 ? 104 : 142, edel: 1 }); G.naechst = 1.1; return; }
        const gut = ABFOLGEN.map((a, i) => i).filter(i => i !== G.zuletzt && ABFOLGEN[i][0] <= m && ABFOLGEN[i][2].every(([, w]) => w === 'pilz' || Z[w]));
        let r = Math.random() * gut.reduce((s, i) => s + ABFOLGEN[i][1], 0), nr = gut[0]; for (const i of gut) { r -= ABFOLGEN[i][1]; if (r <= 0) { nr = i; break; } }
        G.zuletzt = nr; G.naechst = abfolge(nr) + 1.45 - 0.3 * eng - 0.05 * Math.min(3, G.runde) + Math.random() * (1.1 - 0.5 * eng);
      }
      function physik(dt) {
        if (halten && G.schub > 0 && G.vy > 0) { G.vy += 900 * dt; G.schub -= dt; }
        if (G.y > 0 || G.vy > 0) { G.vy -= (G.schweben > 0 && G.vy < 0 && !G.duck ? 380 : 1150) * dt; G.y += G.vy * dt; if (G.y <= 0) { G.y = 0; G.vy = 0; G.spruenge = 0; G.stauch = 1; staub(G.gross ? 9 : 5); if (G.gross) E.ruck(); } }
        if (G.duck > 0) G.duck = Math.max(duckFinger !== null ? 0.1 : 0, G.duck - dt);
      }
      // Alles auf dem Weg bewegen und Zusammenstöße prüfen; liefert true, wenn der Lauf zu Ende ist
      function bewegen(dt, v, kx = KX) {
        physik(dt); const g = masz(), kopfh = (G.duck > 0 ? 22 : 42) * (g > 1 ? 1.5 : g), stark = G.gross > 0 || G.schnell > 0;
        for (const o of G.ob) {
          const a = ART[o.art], dx0 = o.x - kx; o.x -= (o.vx || v * (a.f || 1)) * dt; const dx = Math.abs(o.x - kx), nah = dx < o.w / 2 + R * 0.6;
          if (o.art === 'steinschlag') { const t = (o.x - kx) / v; if (t < 1.25 && o.hoch > 0) { o.hoch = Math.max(0, o.hoch - dt * 640); if (!o.hoch) { ton('einrasten'); if (!probe) staub(6, o.x); } } }
          if (o.art === 'fledermaus') { o.ph += dt * 4; o.y += Math.cos(o.ph) * 26 * dt; }
          if (a.typ === 'pilz') { if (!o.benutzt && nah && G.y < o.h + 6 && G.vy <= 0) { o.benutzt = true; G.vy = 640; G.spruenge = 1; G.y = o.h; G.schub = 0; ton('plopp', 3); } continue; }
          if (o.vorbei || G.hit) { if (o.x < kx - 70) o.vorbei = true; continue; }
          const klein = g < 1, trifft = a.typ === 'luft' ? nah && G.y + kopfh > o.y - 8 && G.y < o.y + 8 : a.typ === 'oben' ? dx < o.w / 2 + 4 && G.y + kopfh > 31 && G.y < 120 : a.typ === 'spalte' ? dx < o.w / 2 - 9 && G.y <= 0 : nah && G.y < o.h - 5 && !(a.hohl && klein);
          if (!trifft) { if (dx0 < -o.w) o.vorbei = o.vorbei || o.x < kx - 70; continue; }
          o.vorbei = true;
          if (stark) { if (a.typ !== 'spalte' && a.typ !== 'oben') { o.weg = true; E.funken(o.x, GY - 20, '#a9733f', 14); ton('plopp', 2); E.ruck(); } continue; }
          if (a.typ === 'spalte') { G.vy = 470; G.y = 1; G.spruenge = 1; } if (stolpern()) return true;
        }
        for (const s of G.ta) {
          s.x -= v * dt; if (s.weg || s.auf) continue;
          if (G.schnell > 0 && !s.sack && s.x - kx < 170 && s.x > kx - 30) { s.x += (kx - s.x) * Math.min(1, dt * 9); s.y += (G.y + 20 - s.y) * Math.min(1, dt * 9); }
          if (s.sack) { if (Math.abs(s.x - kx) < 24 + 8 * g && G.y + kopfh > s.y - 14 && G.y < s.y + 16) { s.auf = true; fund(s); } }
          else if (Math.abs(s.x - kx) < 22 + (g > 1 ? 10 : 0) && Math.abs(G.y + 20 * g - s.y) < 26 * Math.max(1, g)) { s.weg = true; s.edel ? E.diamant(s.x, GY - s.y) : E.taler(s.x, GY - s.y); }
        }
        G.ob = G.ob.filter(o => o.x > -120 && !o.weg); G.ta = G.ta.filter(s => s.x > -40 && !s.weg); return false;
      }
      function fund(s) { // Der Sack platzt auf
        const was = G.herzen < 3 && Math.random() < 0.3 ? 'herz' : ['gross', 'klein', 'schnell'][Math.floor(Math.random() * 3)]; ton('verschmelzen', 2); E.funken(s.x, GY - s.y, '#c9ab74', 16);
        if (was === 'herz') { G.herzen++; E.ruf('Ein Herz zurück!'); return; }
        G.gross = G.klein = G.schnell = 0; G[was] = { gross: 7, klein: 8, schnell: 5 }[was]; E.ruf({ gross: 'Riesenkater!', klein: 'Winzig klein!', schnell: 'Siebenmeilenstiefel!' }[was]);
      }
      function staub(n, X = KX - 6) { if (probe || WsFx.ruhig || G.modus === 'turm') return; if (G.modus === 'zauberer' && STRECKEN.zauberer.spiegel(G.s)) X = B - X - G.s.kx; for (let i = 0; i < n; i++) teile.push({ x: X + Math.random() * 14, y: GY + 2, vx: -30 - Math.random() * 60, vy: -15 - Math.random() * 35, g: 60, t: 0, d: 0.4 + Math.random() * 0.2, r: 2 + Math.random() * 3.5, farbe: 'rgba(214,190,146,.9)' }); }
      function stolpern() {
        if (G.schon) { G.hit = 1.2; ton('nein'); E.ruck(); return false; } // Mausjagd: kostet kein Herz
        G.herzen--; G.hit = 1.5; if (G.modus === 'lauf') { G.vy = Math.min(G.vy, 470); G.v = Math.max(TEMPO[tempo][1], G.v * 0.88); } if (probe) return G.herzen <= 0;
        ton('nein'); E.ruck(); if (G.herzen <= 0) { vorbei(); return true; } return false;
      }
      const KX0 = KX;
      function lauf(dt) {
        G.v = Math.min(TEMPO[tempo][2], G.v + dt * TEMPO[tempo][3]);
        const v = G.v * (G.hit > 0.9 ? 0.6 : 1) * (G.schnell > 0 ? 1.6 : 1), vor = zone(G.m); G.m += v * dt / 40; if (zone(G.m) !== vor) ton('licht');
        for (const a of ['gross', 'klein', 'schnell']) if (G[a] > 0) { G[a] = Math.max(0, G[a] - dt); if (!G[a]) { ton('zurueck'); G.hit = Math.max(G.hit, 0.6); } }
        // Wechsel steht an: nichts Neues mehr, und der Weg muss frei sein
        const grenze = G.m >= (G.etappe + 1) * ZONE, drei = G.edel >= 3;
        if (grenze || drei) { if (!G.ob.some(o => o.x > KX0 - 40) && !G.ta.some(s => s.edel && s.x > KX0) && G.y <= 0) { if (drei) { start('drache'); return; } wechsel(FOLGE[G.etappe % FOLGE.length]); return; } }
        else { G.naechst -= dt * (G.schnell > 0 ? 1.6 : 1); if (G.naechst <= 0) hindernis(); }
        if (bewegen(dt, v) || probe) return;
        if (!d.kennt.ducken && G.ob.some(o => ART[o.art].typ === 'oben' && o.x < KX + 210 && o.x > KX)) { E.tafel('ducken'); kopf(); }
        else if (!d.kennt.sack && G.ta.some(s => s.sack && s.x < KX + 190 && s.x > KX)) { E.tafel('sack'); kopf(); }
      }

      // ---------- Ablauf ----------
      function start(modus) { G.modus = modus; if (modus === 'lauf') { E.lauf(); G.y = G.vy = G.spruenge = 0; return; } if (modus === 'drache') G.edel = 0; G.gross = G.klein = G.schnell = G.duck = 0; G.ob = []; G.ta = []; G.s = STRECKEN[modus].start(); halten = false; if (modus !== 'drache') { G.y = G.vy = G.spruenge = 0; E.tafel(modus); } if (!probe) { sichern(); kopf(); } }
      function wechsel(nach) { G.bl = { t: 0, nach }; ton('schieben'); }
      const ZU = 0.42, AUF = 0.45;
      function schritt(dt) {
        if (!probe) { uhr += dt; ruck = Math.max(0, ruck - dt); for (const p of teile) { p.t += dt; if (!p.art) { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; } } teile = teile.filter(p => p.t < p.d); for (const r of rufe) r.t += dt; rufe = rufe.filter(r => r.t < 1.3); if (G.abflug) { G.abflug.t += dt; if (G.abflug.t > 1.6) G.abflug = null; } }
        G.stauch = Math.max(0, G.stauch - dt * 5);
        if (G.bl) { const vor = G.bl.t; G.bl.t += dt; if (G.modus === 'lauf' && G.bl.t < ZU) { physik(dt); G.m += G.v * dt / 40; } if (vor < ZU && G.bl.t >= ZU) { start(G.bl.nach); if (G.modus === 'lauf') { E.ruf(LAND[zone(G.m)].name, KX + 60, GY - 150); } } if (G.bl.t >= ZU + AUF) G.bl = null; return; }
        if (G.tafel) { G.tafel.t += dt; if (!G.tafel.warte && G.tafel.t > 1.9) { G.tafel = null; kopf(); } return; }
        G.hit = Math.max(0, G.hit - dt); G.schweben = Math.max(0, G.schweben - dt);
        if (G.modus === 'lauf') lauf(dt); else STRECKEN[G.modus].schritt(G.s, dt);
      }
      function vorbei() {
        laeuft = halten = false; ende = true; G.herzen = 0; const m = meter(), g = G, neuBest = m > 0 && ctx.bestwert('v' + tempo, m, 'max'); if (m > (d.rekord || 0)) d.rekord = m; sichern(); kopf(); malen();
        setTimeout(() => { if (an && g === G) ctx.schluss('Der Kater ruht sich aus', [`${m} Meter gelaufen${neuBest ? ' – neuer Bestwert!' : ` (Bestwert ${d.best['v' + tempo]} m)`}`, `${G.taler} Taler gesammelt · ${TEMPO[tempo][0]}${G.runde ? ` · Zauberer ${G.runde}× besiegt` : ''}`], [['Neuer Lauf', () => neu(true), true], ['Zur Wunderstube', () => Zeitvertreib.sammlung('frei')]]); }, WsFx.ruhig ? 250 : 800);
      }
      function takt(t) {
        if (!an || !laeuft) return;
        const dt = letzte ? Math.min(0.05, (t - letzte) / 1000) : 0; letzte = t;
        if (!document.querySelector('.overlay')) { for (let i = 0; i < 2 && laeuft; i++) schritt(dt / 2); if (laeuft) kopf(); malen(); }
        if (laeuft) requestAnimationFrame(takt);
      }

      // ---------- Zeichnen ----------
      function messen() {
        const b = kasten.clientWidth, h = kasten.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1); if (!b || !h) return; const altB = B, altH = hoch;
        W = b; H = h; k = Math.max(0.55, Math.min(1.5, W / 380, H / 330)); B = W / k; hoch = H / k; GY = Math.round(hoch * 0.76);
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); x.setTransform(dpr * k, 0, 0, dpr * k, 0, 0); x.lineJoin = x.lineCap = 'round';
        if (!G && !laden(d.spiel)) G = frisch(); if (G.s && (Math.abs(altB - B) > 40 || Math.abs(altH - hoch) > 80)) start(G.modus); // gedreht: Die Strecke passt nicht mehr und beginnt neu
        kopf(); malen();
      }
      const misch = (a, b, t) => { const z = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), p = z(a), q = z(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * t)).join()})`; };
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
      function landschaft() {
        const z = zone(G.m), rest = ZONE - G.m % ZONE, t = rest < 12 ? 1 - rest / 12 : 0, a = LAND[z], b = LAND[(z + 1) % LAND.length], weg = G.m * 40;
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
      }
      function saal(weg, gespiegelt) { // Halle des Zauberers
        const g = x.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#3d3358'); g.addColorStop(1, '#8d7396'); x.fillStyle = g; x.fillRect(0, 0, B, GY + 2);
        const abst = 150; for (let i = Math.floor(weg * 0.5 / abst) - 1; i * abst - weg * 0.5 < B + 80; i++) { const X = i * abst - weg * 0.5; x.strokeStyle = TINTE;
          form('#a78cb0', () => x.rect(X - 11, -4, 22, GY + 4), 1.6); form('#bda2c4', () => x.rect(X - 16, GY - 12, 32, 12), 1.6); form('#bda2c4', () => x.rect(X - 16, GY * 0.3, 32, 9), 1.6);
          form('#f0c98f', () => { const u = GY - 88; x.moveTo(X + 53, u); x.lineTo(X + 53, u - 62); x.arc(X + 75, u - 62, 22, Math.PI, 0); x.lineTo(X + 97, u); x.closePath(); }, 2); M.strich(TINTE, 1.8, () => { x.moveTo(X + 75, GY - 172); x.lineTo(X + 75, GY - 88); x.moveTo(X + 53, GY - 132); x.lineTo(X + 97, GY - 132); }); }
        x.strokeStyle = TINTE; for (let i = Math.floor(weg * 0.5 / 75) - 1; i * 75 - weg * 0.5 < B + 20; i++) { const X = i * 75 - weg * 0.5; form('#7a2f3a', () => { x.moveTo(X, -4); x.lineTo(X, 46); x.quadraticCurveTo(X + 37, 96, X + 75, 46); x.lineTo(X + 75, -4); x.closePath(); }, 1.8); M.strich('#e3b740', 1.8, () => { x.moveTo(X, 40); x.quadraticCurveTo(X + 37, 90, X + 75, 40); }); }
        x.fillStyle = '#6b5570'; x.fillRect(0, GY, B, hoch - GY + 2); for (let i = Math.floor(weg / 60) - 1; i * 60 - weg < B + 60; i++) { x.fillStyle = i & 1 ? '#7d6681' : '#5d4a63'; const X = i * 60 - weg; x.beginPath(); x.moveTo(X, GY + 20); x.lineTo(X + 60, GY + 20); x.lineTo(X + 60 + (X + 30 - B / 2) * 0.35, hoch); x.lineTo(X + (X - 30 - B / 2) * 0.35, hoch); x.fill(); }
        x.fillStyle = '#a8392c'; x.fillRect(0, GY + 2, B, 18); M.strich(TINTE, 2.4, () => { x.moveTo(0, GY); x.lineTo(B, GY); }); M.strich('#e3b740', 1.6, () => { x.moveTo(0, GY + 17); x.lineTo(B, GY + 17); });
      }
      function dinge() {
        for (const o of G.ob) if (o.art === 'spalte') M.an(o.x, GY, () => M.spalte(o.w, hoch - GY + 4));
        for (const s of G.ta) if (s.sack) M.an(s.x, GY, () => M.sack(uhr, s.auf, s.y));
        for (const o of G.ob) { const typ = ART[o.art].typ; if (o.art === 'spalte') continue; if (o.art === 'welle') { M.an(o.x, GY, () => { form('#a8392c', () => { x.moveTo(-26, 4); x.quadraticCurveTo(-14, 2, -7, -18); x.quadraticCurveTo(3, -28, 10, -16); x.quadraticCurveTo(15, 1, 27, 4); x.closePath(); }); M.strich('#e3b740', 1.8, () => { x.moveTo(-17, 1); x.quadraticCurveTo(-5, -16, 3, -19); }); }); continue; } M.an(o.x, GY - (typ === 'luft' ? o.y : 0), () => M.DING[o.art](o, uhr)); }
        for (const s of G.ta) if (!s.sack) M.an(s.x, GY - s.y + (WsFx.ruhig ? 0 : Math.sin(uhr * 3 + s.x * 0.05) * 3), () => (s.edel ? M.TAND.diamant : M.TAND.taler)(uhr, s.x * 0.01, WsFx.ruhig));
      }
      let schau = 1; // weicher Übergang beim Wachsen und Schrumpfen
      function figur(X, steht) {
        const luft = G.y > 0, ziel = masz(); schau += (ziel - schau) * 0.18; if (Math.abs(ziel - schau) < 0.01) schau = ziel; x.save();
        if (!luft || G.y < 160) { x.fillStyle = 'rgba(30,24,16,.2)'; x.beginPath(); x.ellipse(X, GY + 4, 17 * schau * (1 - G.y / 260), 3.6, 0, 0, 7); x.fill(); }
        x.translate(X, GY - G.y); x.scale(schau, schau);
        if (G.schnell > 0 && !WsFx.ruhig) { x.strokeStyle = 'rgba(253,248,234,.8)'; x.lineWidth = 2.4; x.beginPath(); for (let i = 0; i < 4; i++) { const Y = -8 - i * 11, z = (uhr * 260 + i * 37) % 60; x.moveTo(-26 - z, Y); x.lineTo(-44 - z, Y); } x.stroke(); }
        if (G.hit > 0 && !ende) x.globalAlpha = 0.6 + 0.4 * Math.sin(G.hit * 28);
        const ring = G.schweben > 0 ? ['#f3d36b', G.schweben] : G.gross > 0 ? ['#e0705f', G.gross] : G.schnell > 0 ? ['#fdf8ea', G.schnell] : null;
        if (ring) { x.save(); x.strokeStyle = ring[0]; x.lineWidth = 3; x.globalAlpha = Math.min(1, ring[1]) * 0.9; x.beginPath(); x.arc(0, -24, 34 + Math.sin(uhr * 8) * 2, 0, 7); x.stroke(); x.restore(); }
        M.kater({ uhr, lauf: laeuft && !luft && !steht ? uhr * (6 + G.v / 28) * (schau < 0.9 ? 1.4 : 1) : 0, luft, vy: G.vy, ruht: (!laeuft || steht) && !luft, ende, ducken: G.duck > 0 && !luft, stauch: G.stauch }); x.restore();
      }
      const schrift = (gr, fett = 'bold ') => { x.font = `${fett}${gr}px Georgia, serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; };
      const umriss = (t, X, Y, farbe) => { x.strokeStyle = TINTE; x.lineWidth = 4.5; x.strokeText(t, X, Y); x.fillStyle = farbe; x.fillText(t, X, Y); };
      function zuruf(t, X, Y) { schrift(19); umriss(t, X, Y + Math.sin(uhr * 9) * 3, '#ffd95e'); }
      function balken(t, farbe = '#e3b740') { const b = Math.min(170, B - 220), X = B - b - 14; x.strokeStyle = TINTE; form('rgba(42,33,24,.45)', () => M.rund(X, 14, b, 12, 6), 2); const f = Math.max(0, Math.min(1, t)) * (b - 4); if (f > 8) form(farbe, () => M.rund(X + 2, 16, f, 8, 4), 0); }
      function sammelAnzeige() {
        x.strokeStyle = TINTE; form('rgba(253,248,234,.86)', () => M.rund(6, 6, 142, 30, 15), 2); M.an(21, 21, () => M.TAND.taler(0, 0, true), 0.95); schrift(14); x.fillStyle = TINTE; x.textAlign = 'left'; x.fillText(`${G.taler % 10}/10`, 34, 22);
        for (let i = 0; i < 3; i++) M.an(88 + i * 22, 20, () => { if (i >= G.edel) x.globalAlpha = 0.22; M.TAND.diamant(uhr, 0, true); }, 0.72);
        const fund = [['gross', 7], ['klein', 8], ['schnell', 5], ['schweben', 6]].find(([a]) => G[a] > 0); // läuft gerade: mit Ring für die Restzeit
        if (fund) M.an(24, 60, () => { form('rgba(253,248,234,.86)', () => M.kreis(0, 0, 17), 2); M.strich('#c9473b', 3.4, () => x.arc(0, 0, 17, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, G[fund[0]] / fund[1]))); M.an(0, 0, M.TAND[fund[0] === 'schnell' ? 'stiefel' : fund[0]], 0.95); });
      }
      function duckKnopf() { M.an(58, Math.min(hoch - 22, GY + 52), () => { x.globalAlpha = G.duck > 0 ? 0.95 : 0.68; form('#fdf8ea', () => M.rund(-46, -17, 92, 34, 17), 2); schrift(15); x.fillStyle = TINTE; x.fillText('⤓ Ducken', 0, 1); }); }
      const umbruch = (t, b) => { const aus = ['']; for (const w of t.split(' ')) { const z = aus[aus.length - 1], n = z ? z + ' ' + w : w; if (x.measureText(n).width > b && z) aus.push(w); else aus[aus.length - 1] = n; } return aus; };
      function tafelMalen() {
        const T = G.tafel, t = Math.min(1, T.t / 0.25), g = WsFx.ruhig ? 1 : 1 + 0.12 * Math.sin(t * Math.PI), b = Math.min(330, B - 28); x.fillStyle = `rgba(24,18,12,${0.42 * t})`; x.fillRect(0, 0, B, hoch);
        schrift(21); const kopfz = umbruch(T.titel, b - 36); schrift(16.5, ''); const z = umbruch(T.text, b - 40), h = 42 + kopfz.length * 25 + z.length * 22 + (T.geste ? 58 : 0) + (T.warte ? 24 : 0);
        x.save(); x.translate(B / 2, hoch * 0.43); x.scale(g * (0.8 + 0.2 * t), g * (0.8 + 0.2 * t)); x.globalAlpha = t; x.strokeStyle = TINTE; form('#f6ecd2', () => M.rund(-b / 2, -h / 2, b, h, 14), 3); M.strich('#b08d4c', 1.6, () => M.rund(-b / 2 + 6, -h / 2 + 6, b - 12, h - 12, 10));
        let Y = -h / 2 + 32; schrift(21); x.fillStyle = '#8c3b2f'; for (const l of kopfz) { x.fillText(l, 0, Y); Y += 25; } Y += 3; schrift(16.5, ''); x.fillStyle = TINTE; for (const l of z) { x.fillText(l, 0, Y); Y += 22; }
        if (T.geste) M.an(0, Y + 18, () => { // kleine Hand zeigt, was zu tun ist
          const p = (Math.sin(uhr * 5) + 1) / 2, s = Math.sin(uhr * 2.6) > 0 ? 1 : -1, X = T.geste === 'seiten' ? s * 44 : 0, D = T.geste === 'ducken' ? p * 14 - 6 : p * 5; if (T.geste === 'seiten') for (const r of [-1, 1]) M.strich(r === s ? '#8c3b2f' : 'rgba(42,33,24,.3)', 4, () => { x.moveTo(r * 70, -8); x.lineTo(r * 80, 0); x.lineTo(r * 70, 8); });
          if (T.geste === 'ducken') M.strich('#8c3b2f', 3.5, () => { x.moveTo(28, -14); x.lineTo(28, 12); x.moveTo(21, 5); x.lineTo(28, 13); x.lineTo(35, 5); }); else if (p < 0.5) M.strich('#8c3b2f', 2.4, () => x.arc(X, -11, 9 + (T.geste === 'halten' ? 3 : 0), 0, 7));
          M.an(X, D - 6, () => form('#e8c49a', () => { x.moveTo(-4, -6); x.arc(0, -6, 4, Math.PI, 0); x.lineTo(4, 6); x.quadraticCurveTo(14, 6, 13, 15); x.lineTo(10, 25); x.lineTo(-7, 25); x.quadraticCurveTo(-13, 15, -9, 10); x.lineTo(-4, 13); x.closePath(); }, 2)); });
        if (T.warte) { schrift(13.5, 'italic '); x.fillStyle = '#6b5138'; x.fillText('Tippen, dann geht es weiter', 0, h / 2 - 20); } x.restore();
      }
      function blende() {
        const t = G.bl.t, r = t < ZU ? 1 - t / ZU : (t - ZU) / AUF, [X, Y] = G.modus === 'lauf' ? [KX, GY - G.y - 24] : STRECKEN[G.modus].ort(G.s), gr = Math.hypot(Math.max(X, B - X), Math.max(Y, hoch - Y)); x.fillStyle = '#1d1610'; if (WsFx.ruhig) { x.globalAlpha = 1 - r; x.fillRect(0, 0, B, hoch); x.globalAlpha = 1; return; }
        x.beginPath(); x.rect(-20, -20, B + 40, hoch + 40); x.arc(X, Y, Math.max(0, gr * r * r), 0, Math.PI * 2, true); x.fill('evenodd');
      }
      function malen() {
        if (!G || !W) return; x.save(); if (ruck > 0) x.translate(Math.sin(uhr * 90) * ruck * 14, Math.cos(uhr * 70) * ruck * 10);
        if (G.modus === 'lauf') {
          landschaft(); dinge(); figur(KX);
          if (G.abflug) { const t = G.abflug.t / 1.6; M.an(KX + t * t * B * 1.2, GY - G.abflug.y - t * 190, () => M.drache(uhr, -0.3)); }
        } else STRECKEN[G.modus].malen(G.s);
        for (const p of teile) { const t = p.t / p.d; if (p.art) { const q = t * t * (3 - 2 * t); M.an(p.x0 + (p.zu[0] - p.x0) * q, p.y0 + (p.zu[1] - p.y0) * q - Math.sin(q * Math.PI) * 24, () => M.TAND[p.art](uhr, 0, true), 1 - 0.25 * q); } else { x.globalAlpha = 1 - t; x.fillStyle = p.farbe; x.beginPath(); x.arc(p.x, p.y, p.r * (1 - t * 0.5), 0, 7); x.fill(); } } x.globalAlpha = 1;
        x.restore();
        rufe.forEach((r, i) => { schrift(18); x.globalAlpha = Math.min(1, (1.3 - r.t) * 3); const b = x.measureText(r.text).width / 2 + 8; umriss(r.text, Math.max(b, Math.min(B - b, r.x)), r.y - r.t * 26 + i * 24, '#fff3c4'); x.globalAlpha = 1; });
        sammelAnzeige(); if (duckt() && laeuft && !G.bl) duckKnopf(); if (G.bl) blende(); if (G.tafel && !G.bl) tafelMalen(); x.textBaseline = 'alphabetic';
      }

      const stelle = e => { const q = kasten.getBoundingClientRect(); return [(e.clientX - q.left - kasten.clientLeft) / k, (e.clientY - q.top - kasten.clientTop) / k]; };
      kasten.addEventListener('pointerdown', e => {
        e.preventDefault(); try { kasten.setPointerCapture(e.pointerId); } catch (_) { /* schon weg */ }
        const [px, py] = stelle(e); if (laeuft && !G.tafel && !G.bl && duckFeld(px, py)) { duckFinger = e.pointerId; ducken(); return; }
        finger = { id: e.pointerId, y: py }; druck(px, py);
      });
      kasten.addEventListener('pointermove', e => { if (!finger || finger.id !== e.pointerId || !laeuft || !duckt()) return; if (stelle(e)[1] - finger.y > 24) { duckFinger = finger.id; finger = null; halten = false; ducken(); } });
      const los = e => { if (e && e.pointerId !== undefined && e.pointerId === duckFinger) { duckFinger = null; return; } if (e && e.pointerId !== undefined && finger && finger.id !== e.pointerId) return; finger = null; halten = false; };
      kasten.addEventListener('pointerup', los); kasten.addEventListener('pointercancel', los);
      const taste = e => {
        const r = { ArrowLeft: -1, ArrowRight: 1 }[e.key], runter = e.key === 'ArrowDown'; if (!r && !runter && e.key !== ' ' && e.key !== 'ArrowUp') return; if (e.key === ' ' && e.target.closest && e.target.closest('button')) return; e.preventDefault();
        if (e.type === 'keyup') { if (runter) duckFinger = null; else if (!r) los(); return; } if (e.repeat) return;
        if (runter) { if (laeuft && duckt() && !G.tafel && !G.bl) { duckFinger = 'taste'; ducken(); } } else if (!r || G.modus === 'oben' || G.tafel) { druck(B / 2, 0, r); if (r) halten = false; }
      };
      const versteckt = () => { if (document.hidden && laeuft) { laeuft = halten = false; duckFinger = finger = null; sichern(); kopf(); } };
      document.addEventListener('keydown', taste); document.addEventListener('keyup', taste); document.addEventListener('visibilitychange', versteckt);
      const waechter = window.ResizeObserver ? new ResizeObserver(messen) : null; if (waechter) waechter.observe(kasten); else window.addEventListener('resize', messen);
      messen(); if (!G) G = laden(d.spiel) ? G : frisch();
      return {
        neu,
        stopp() { if (!an) return; laeuft = false; if (G) sichern(); an = false; document.removeEventListener('keydown', taste); document.removeEventListener('keyup', taste); document.removeEventListener('visibilitychange', versteckt); if (waechter) waechter.disconnect(); else window.removeEventListener('resize', messen); },
        // probieren(f): rechnet auf einer Kopie voraus, ohne Töne, Tafeln und Ende (Mitspieler im Test)
        _test: { get G() { return G; }, get laeuft() { return laeuft; }, set laeuft(v) { laeuft = v; }, set halten(v) { halten = v; }, druck, ducken, los, schritt, malen, stolpern, start, wechsel, abfolge, ABFOLGEN, ORTE, zone, KX, TEMPO, FOLGE, get B() { return B; }, get hoch() { return hoch; }, probieren(f) { const g = G, h = halten; G = structuredClone(g); probe = true; try { return f(G); } finally { G = g; halten = h; probe = false; } } }
      };
    }
  });
})();
