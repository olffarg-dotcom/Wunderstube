/* Wunderstube, Spiele ohne Punkte: Katersprung †, nach dem Hüpfen aus Florians App Wohlzeit. Der gestiefelte Kater läuft zum Schloss und springt über Hindernisse.
   Gemessen wird die Strecke; der Lauf wird schneller. Drei Herzen, jedes Stolpern kostet eins. Rechenmaß: 40 Einheiten = 1 Meter, der Kater ist rund 46 Einheiten hoch.
   Der Weg besteht aus Etappen: Landschaft, dann ein sichtbarer Eingang (Turm, Steg, Wirbel …), dann die Zwischenstrecke. Drei Diamanten rufen den Drachen.
   Dateien: -welt (Landschaften, Etappen, Kapitel, Kleider), -bilder (Figuren), -strecken und -strecken2 (Zwischenstrecken), -gegner (Endgegner, Eingänge), -geschichte (Kapitelseiten, Kleiderkammer).
   Ablauf: G.modus (lauf oder Strecke), G.rein (Kater geht in den Eingang), G.bl (Kreisblende), G.tafel (kurze Beschreibung, beim ersten Mal wartet sie), G.seiten (Kapitelseiten). */
(function () {
  'use strict';
  const TEMPO = [['Gemütlich', 150, 200, 0.5], ['Wird schneller', 165, 430, 2], ['Wild', 240, 560, 4], ['Geschichte', 170, 345, 0.6]]; // Name, Start, Höchsttempo, Zuwachs je Sekunde
  const KX = 82, R = 15, TINTE = '#2a2118', GESCH = 3, W = KaterWelt; // Platz des Katers, Trefferradius, Nummer der Geschichte in TEMPO
  const ZIEL = { oben: 'Hohlweg', turm: 'Turm', wirbel: 'Wirbel', fluss: 'Floßsteg', eis: 'Eissee', baum: 'Hohler Baum', aufzug: 'Mühle', mond: 'Riesenpilz', tunnel: 'Kaninchenbau', dachs: 'Dachs', kroete: 'Kröte', fuchs: 'Fuchs', riese: 'Steinriese', eule: 'Eule', zauberer: 'Zauberer', gewitter: 'Gewitter', korax: 'Korax' };
  const GRUND = { oben: 'Der Weg führt in einen Hohlweg.', turm: 'Der Weg führt mitten durch den Turm.', wirbel: 'Der Kater ist in einen Zauberwirbel gesprungen.', eis: 'Der See ist zugefroren.', baum: 'Im Baum geht es nach oben weiter.', aufzug: 'In der Mühle fährt ein Brett nach oben.', zauberer: 'Hier wohnt der Zauberer.' }; // warum es hier anders weitergeht
  /* Hindernisse: w Breite, h Höhe, f Eigentempo (1 = steht auf dem Weg), typ boden | luft | oben (ducken) | spalte; hohl: klein passt der Kater darunter durch */
  const ART = {
    stein: { w: 24, h: 26 }, stumpf: { w: 24, h: 26 }, tonne: { w: 24, h: 29 }, zaun: { w: 34, h: 40, hohl: 1 }, heuwagen: { w: 72, h: 42, hohl: 1 }, holzstoss: { w: 40, h: 39 }, fels: { w: 32, h: 43 }, ruestung: { w: 26, h: 45 },
    stamm: { w: 24, h: 27, f: 1.35 }, geroell: { w: 26, h: 29, f: 1.4 }, fass: { w: 24, h: 27, f: 1.35 }, steinschlag: { w: 26, h: 29 }, ballen: { w: 26, h: 29, f: 1.35 }, schneekugel: { w: 27, h: 29, f: 1.35 }, eisblock: { w: 26, h: 27 }, schneemann: { w: 27, h: 43 }, dornen: { w: 30, h: 25 },
    welle: { w: 24, h: 22 }, sturm: { w: 48, h: 38 }, brocken: { w: 26, h: 29 }, geschoss: { w: 24, h: 12, typ: 'luft' }, sturz: { w: 40, h: 12, typ: 'luft' }, teich: { w: 300, h: 0, typ: 'teich' },
    kraehe: { w: 30, h: 16, f: 1.25, typ: 'luft' }, fledermaus: { w: 30, h: 14, f: 1.2, typ: 'luft' }, ast: { w: 44, h: 0, typ: 'oben' }, tor: { w: 44, h: 0, typ: 'oben' }, leuchter: { w: 48, h: 0, typ: 'oben' }, spalte: { w: 80, h: 0, typ: 'spalte' }, pilz: { w: 36, h: 18, typ: 'pilz' } };
  // Was in welcher Landschaft vorkommt
  const ORTE = {
    wiese: { klein: ['stein', 'stumpf'], gross: ['zaun'], breit: ['heuwagen'], flug: ['kraehe'], teich: ['teich'] },
    korn: { klein: ['stein', 'tonne'], gross: ['zaun', 'holzstoss'], breit: ['heuwagen'], roll: ['ballen'], flug: ['kraehe'] },
    see: { klein: ['stein', 'stumpf'], gross: ['holzstoss'], roll: ['stamm'], flug: ['kraehe'], teich: ['teich'], see: ['teich'] },
    wald: { klein: ['stumpf', 'stein'], gross: ['holzstoss'], roll: ['stamm'], flug: ['kraehe'], oben: ['ast'], teich: ['teich'] },
    berge: { klein: ['stein'], gross: ['fels'], roll: ['geroell'], flug: ['kraehe'], spalte: ['spalte'], fall: ['steinschlag'] },
    schnee: { klein: ['eisblock', 'stein'], gross: ['schneemann'], roll: ['schneekugel'], flug: ['kraehe'], spalte: ['spalte'], fall: ['steinschlag'] },
    nacht: { klein: ['stumpf', 'stein'], gross: ['fels'], roll: ['stamm'], flug: ['fledermaus'], oben: ['ast'], teich: ['teich'] },
    schloss: { klein: ['tonne'], gross: ['ruestung'], roll: ['fass'], flug: ['fledermaus'], oben: ['tor'], spalte: ['spalte'] },
    raben: { klein: ['dornen'], gross: ['fels'], roll: ['geroell'], flug: ['fledermaus', 'kraehe'], oben: ['ast'], spalte: ['spalte'], fall: ['steinschlag'] } };
  const FLACH = { spalte: 1, teich: 1, see: 1, breit: 1 }; // nur auf ebenem Weg
  /* Abfolgen: [ab Meter, Gewicht, [[Sekunde, was], …]]. Zeiten statt Abstände, damit sie bei jedem Tempo gleich gut zu schaffen sind. */
  const ABFOLGEN = [
    [0, 3, [[0, 'klein']]], [0, 2, [[0, 'gross']]], [0, 2, [[0, 'klein'], [1.2, 'klein']]], [30, 2, [[0, 'klein'], [0.2, 'klein']]], [40, 2, [[0, 'breit']]],
    [0, 5, [[0, 'pilz']]], [0, 3, [[0, 'pilz'], [2, 'pilz']]], [30, 3, [[0, 'pilz'], [2.1, 'klein']]], [60, 2, [[0, 'klein'], [1.3, 'pilz']]], [0, 6, [[0, 'teich']]], [0, 9, [[0, 'see']]],
    [60, 2, [[0, 'flug']]], [60, 2, [[0, 'flug'], [1.2, 'klein']]], [60, 2, [[0, 'klein'], [1.25, 'gross']]], [90, 2, [[0, 'klein'], [1.15, 'klein'], [2.3, 'klein']]], [110, 2, [[0, 'gross'], [1.3, 'breit']]],
    [0, 3, [[0, 'oben']]], [0, 2, [[0, 'oben'], [1.25, 'klein']]], [0, 2, [[0, 'klein'], [1.3, 'oben']]], [200, 1, [[0, 'oben'], [0.5, 'oben']]],
    [0, 3, [[0, 'roll']]], [0, 2, [[0, 'roll'], [1.2, 'roll']]], [200, 2, [[0, 'klein'], [1.4, 'roll'], [2.8, 'gross']]],
    [0, 3, [[0, 'spalte']]], [0, 2, [[0, 'spalte'], [1.3, 'klein']]], [330, 2, [[0, 'spalte'], [1.25, 'spalte']]], [0, 3, [[0, 'fall']]], [330, 2, [[0, 'fall'], [1.25, 'fall']]], [400, 2, [[0, 'flug'], [1.25, 'gross'], [2.5, 'klein']]], [450, 2, [[0, 'roll'], [1.25, 'oben'], [2.5, 'klein']]]];
  const TAFELN = { // Die Sprüche des Zauberers stehen so bei Grimm 1812
    teich: { titel: 'Ein Teich!', text: 'Spring von Seerose zu Seerose. Wer ins Wasser platscht, verliert ein Herz.', geste: 'tippen' },
    ducken: { titel: 'Kopf einziehen!', text: 'Halte unten links auf „Ducken“ oder wische nach unten.', geste: 'ducken' },
    sack: { titel: 'Ein Sack am Pfahl', text: 'Spring dagegen! Darin steckt etwas, das den Kater groß, klein oder schnell macht.', geste: 'tippen' },
    elefant: { titel: '„Das ist mir eine Kleinigkeit.“', text: 'Der Elefant stampft. Spring über die Wellen im Boden.', geste: 'tippen' },
    loewe: { titel: '„Das ist auch nichts.“', text: 'Lauf vor dem Löwen davon! Jetzt geht es nach links.', geste: 'tippen' },
    maus: { titel: '„Liebes Kätzchen, das kann ich auch.“', text: 'Jetzt jagst du! Hol die Maus ein und fang sie mit einem Sprung.', geste: 'tippen' },
    sieg: { titel: 'Der Zauberer ist besiegt!', text: 'Er war eine Maus, und der Kater war schneller.', geste: '' } };

  Zeitvertreib.registrieren({
    id: 'katersprung', titel: 'Katersprung', sym: '🐈', art: 'frei',
    kurz: 'Mit dem gestiefelten Kater über Stock und Stein, als Lauf ohne Ende oder als Geschichte',
    regeln: 'Der gestiefelte Kater läuft von selbst. Tippen springt, länger halten springt höher, in der Luft geht ein zweiter Sprung.\n' +
      'Unter Ästen und Toren duckst du dich: unten links „Ducken“ halten oder nach unten wischen.\n' +
      'Spring gegen die Säcke am Pfahl: Der rote Stein macht groß und stark, der blaue klein, die Stiefel schnell.\n' +
      'Drei Diamanten rufen den Drachen. Halten steigt, loslassen sinkt.\n' +
      'Über Teiche springst du von Seerose zu Seerose. Rote Pilze werfen den Kater hoch in die Luft. Bergauf läuft er langsamer, bergab schneller.\n' +
      'Oben rechts steht, wohin der Weg führt und wie weit es noch ist. Dort geht der Kater hinein: in den Turm, aufs Floß, in den hohlen Baum … Eine Tafel sagt jedes Mal, was zu tun ist.\n' +
      'Oben rechts „Ⅱ“ macht Pause. Danach zählt das Spiel kurz herunter.\n' +
      'An jeder vierten Station wartet ein Endgegner. Weich seinen Angriffen aus und spring dann gegen den Glückskeks am Ballon, der trifft ihn.\n' +
      '„Geschichte“ erzählt in acht Kapiteln, wie der Kater die kleine Maus Krümel rettet. Nach jeder Station wird gespeichert, auch wenn die Herzen ausgehen.\n' +
      'Nach je drei besiegten Endgegnern liegt etwas Neues in der Kleiderkammer. Es gehört dir für immer.\n' +
      'Stolpern kostet ein Herz. Zehn Taler bringen ein Herz zurück; sind alle da, schwebt der Kater sechs Sekunden lang sanft.\n' +
      'Ohne Geschichte wird die Strecke gezählt. Für jede der drei Geschwindigkeiten wird dein Bestwert gespeichert, und du kannst jederzeit aufhören.',
    stand(d) { return [d.spiel ? 'angefangen' : '', d.rekord ? `Rekord ${d.rekord} m` : '', d.gesch && d.gesch.fertig ? 'Krümel gerettet' : d.gesch && d.gesch.n > 0 ? `Geschichte: Kapitel ${Math.min(8, Math.floor(d.gesch.n / 4) + 1)}` : ''].filter(Boolean).join(' · ') || 'noch kein Rekord'; },
    starten(feld, ctx) {
      const { $ } = ctx, d = ctx.daten; if (!d.kennt || typeof d.kennt !== 'object') d.kennt = {}; if (!(d.siege >= 0)) d.siege = 0;
      const gesch = () => { const g = d.gesch && typeof d.gesch === 'object' ? d.gesch : {}, z = v => Math.max(0, Math.min(31, Math.floor(+v) || 0)); return (d.gesch = { n: z(g.n), max: Math.min(7, Math.max(z(g.max), Math.floor(z(g.n) / 4))), fertig: Math.max(0, Math.floor(+g.fertig) || 0) }); };
      let G = null, an = true, laeuft = false, ende = false, halten = false, richtung = 0, pause = false, zaehl = 0, neuKleid = '', letzte = 0, breite = 0, H = 0, k = 1, dichte = 1, B = 380, hoch = 400, GY = 300, tempo = TEMPO[d.tempo] ? d.tempo : 1, uhr = 0, kopfText = '', probe = false, teile = [], rufe = [], ruck = 0, duckFinger = null, finger = null;
      const wahl = $('div', { class: 'fr-wahl', role: 'group', 'aria-label': 'Geschwindigkeit' }, TEMPO.map(([t], i) => $('button', { text: t, class: i === GESCH ? 'ks-gesch' : '', onclick: () => { if (i !== tempo || i === GESCH) neu(false, i); } })));
      const cv = $('canvas', { class: 'sl-bild', role: 'img', 'aria-label': 'Der gestiefelte Kater läuft durch die Landschaft' }), x = cv.getContext('2d'), halt = $('button', { class: 'ks-pause', 'aria-label': 'Pause', text: 'Ⅱ', onclick: () => pausieren() }), schrank = $('button', { class: 'ks-schrank', text: '👢 Kleiderkammer', onclick: () => K.kammer(ctx, d, () => { ctx.merken(d.spiel); malen(); }) }), kasten = $('div', { class: 'sl-kasten ks-kasten' }, [cv, schrank, halt]);
      halt.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); pausieren(); });
      schrank.addEventListener('pointerdown', e => e.stopPropagation());
      feld.append(wahl, kasten);
      const M = KaterBilder(x), { form, vieleck } = M;
      const ton = (a, n) => { if (!probe) WsFx.ton(a, n); };

      const frisch = () => ({ m: 0, extra: 0, v: TEMPO[tempo][1], gesch: tempo === GESCH, von: 0, versatz: 0, tor: null, schild: null, rein: null, fertig: false, seiten: [], herzen: 3, taler: 0, edel: 0, etappe: 0, runde: 0, modus: 'lauf', s: null, bl: null, tafel: null, y: 0, vy: 0, spruenge: 0, schub: 0, duck: 0, ob: [], ta: [], naechst: 1.2, zuletzt: -1, ohneEdel: 0, ohneSack: 1, hit: 0, schweben: 0, gross: 0, klein: 0, schnell: 0, stauch: 0, abflug: null });
      // Wo sind wir? Etappe mit Landschaft und Ziel, Bodenhöhe an einer Bildschirmstelle
      let etNr = -1, et = null; const etp = () => { const nr = G.etappe + (G.gesch ? 1e6 : 0); if (nr !== etNr) { etNr = nr; et = W.etappe(G.gesch, G.etappe); } return et; };
      const hh = X => G.modus === 'lauf' ? W.hoehe((G.m - G.von) * 40 + X - KX, etp().land, etp().lang * 40) : 0, yb = X => { if (G.modus !== 'lauf') return GY; const h = hh(KX); return GY - hh(X) + (h ? h * 0.6 : 0); }, hang = X => G.modus === 'lauf' ? (hh(X + 12) - hh(X - 12)) / 24 : 0;
      const grenzen = () => G.gesch ? [170 + etp().kap * 16, 215 + etp().kap * 18, 0.6] : TEMPO[tempo].slice(1), rundeVon = () => G.gesch ? Math.floor(etp().kap / 2) : Math.floor(G.etappe / 4), schwere = () => G.gesch ? 30 + etp().kap * 75 + (G.m - G.von) * 0.3 : meter();
      const meter = () => Math.floor(G.m + G.extra);
      // Gespeichert: { t Tempo, m Meter im Lauf, x Meter in Zwischenstrecken, v Tempo jetzt, h Herzen, a Taler, e Diamanten, n geschaffte Etappen, b Beginn der Etappe }. Hindernisse entstehen neu, eine angefangene Zwischenstrecke beginnt von vorn.
      // Dauerhaft daneben: d.gesch { n Etappe der Geschichte, max höchstes Kapitel, fertig }, d.siege besiegte Endgegner, d.kleider angezogene Stücke.
      const sichern = () => { d.tempo = tempo; const f = G.fertig ? 1 : 0, m = Math.floor(G.m); if (G.gesch && !(ende && G.etappe > 31)) { const g = gesch(); g.n = Math.min(31, G.etappe + f); g.max = Math.max(g.max, Math.floor(g.n / 4)); } ctx.merken(!ende && (meter() >= 5 || G.etappe) ? { t: tempo, m, x: Math.floor(G.extra), v: Math.round(G.v), h: G.herzen, a: G.taler, e: G.edel, n: G.etappe + f, b: f ? m : Math.floor(G.von) } : null); };
      function laden(s) {
        if (!s || !TEMPO[s.t] || !(s.m >= 0 && s.m < 1e6) || !(s.m + (+s.x || 0) >= 5 || s.n > 0) || ![1, 2, 3].includes(s.h)) return false;
        const zahl = (v, max) => Math.max(0, Math.min(max, Math.floor(+v) || 0));
        tempo = s.t; G = frisch(); G.m = Math.floor(s.m); G.extra = zahl(s.x, 1e6); G.herzen = s.h; G.taler = zahl(s.a, 1e6); G.edel = zahl(s.e, 3);
        const e = Math.floor(G.m / 150); if (s.b === undefined) { G.etappe = s.n === undefined ? e : Math.min(e, Math.max(e - 1, zahl(s.n, 1e5))); G.von = G.etappe * 150; } else { G.etappe = zahl(s.n, G.gesch ? 31 : 1e5); G.von = zahl(s.b, G.m); } // ältere Stände kennen n oder b nicht
        const [lo, hi] = grenzen(); G.v = Math.min(hi, Math.max(lo, +s.v || 0)); G.runde = rundeVon(); if (G.gesch && G.etappe % 4 === 0 && G.m - G.von < 5) G.seiten.push({ was: 'start', kap: etp().kap, t: 0 }); return true;
      }
      function pausieren() { if (!laeuft || ende) return; laeuft = halten = false; richtung = 0; duckFinger = finger = null; pause = true; zaehl = 0; sichern(); kopf(); malen(); }
      function anlaufen() { laeuft = true; letzte = 0; requestAnimationFrame(takt); }
      const leeren = () => { pause = false; zaehl = 0; ende = laeuft = halten = false; richtung = 0; duckFinger = finger = null; teile = []; rufe = []; };
      const erster = () => { G = frisch(); if (G.gesch) { G.etappe = gesch().n; G.v = grenzen()[0]; G.runde = rundeVon(); if (G.etappe % 4 === 0) G.seiten.push({ was: 'start', kap: etp().kap, t: 0 }); } };
      function geschichteAb(n) { // Station der Geschichte mit drei Herzen beginnen
        tempo = GESCH; leeren(); G = frisch(); G.etappe = n; G.v = grenzen()[0]; G.runde = rundeVon(); if (n % 4 === 0) G.seiten.push({ was: 'start', kap: n / 4, t: 0 }); sichern(); kopf(); malen(); if (G.seiten.length) anlaufen();
      }
      function geschichteWahl() {
        const g = gesch(); if (!g.n && !g.max && !g.fertig) { geschichteAb(0); return; }
        let o = null; const liste = $('div', { class: 'ks-kapitel' }, W.KAPITEL.map((q, i) => $('button', { text: i <= g.max ? `${i + 1}. ${q.titel}` : `${i + 1}. 🔒`, disabled: i <= g.max ? null : '', onclick: () => { o.remove(); geschichteAb(i * 4); } })));
        o = ctx.overlay('Die Rettung der kleinen Maus', [g.fertig ? $('p', { text: 'Krümel ist gerettet. Du kannst jedes Kapitel noch einmal spielen.' }) : null, liste], [[`Weiter: Kapitel ${Math.floor(g.n / 4) + 1}, Station ${g.n % 4 + 1}`, () => geschichteAb(g.n), true], ['Abbrechen', null]]);
      }
      function neu(sofort, t = tempo) {
        if (t === GESCH) { if (sofort) geschichteAb(0); else geschichteWahl(); return; }
        const los = () => { tempo = t; leeren(); G = frisch(); sichern(); kopf(); malen(); };
        if (sofort || ende || meter() < 5 || G.gesch) los(); else ctx.overlay('Neuer Lauf?', [$('p', { text: 'Der angefangene Lauf ist dann weg.' })], [['Neuer Lauf', los, true], ['Abbrechen', null]]);
      }
      function kopf() {
        const E0 = etp(), wo = (G.gesch ? `Kapitel ${E0.kap + 1}: ` : '') + W.LAND[E0.land].name, b = !G.gesch && d.best && d.best['v' + tempo], t = `${'♥'.repeat(G.herzen)}${'♡'.repeat(3 - G.herzen)} · ${G.gesch ? `Station ${E0.teil + 1}/4` : `${meter()} m`}`;
        if (t !== kopfText) { kopfText = t; ctx.anzeige(t); }
        const a = (pause ? 'Pause. Tippen, dann geht es weiter.' : G.tafel && laeuft ? `${G.tafel.titel} ${G.tafel.text}` : (laeuft ? (G.modus === 'lauf' ? wo : STRECKEN[G.modus].titel) : ende ? 'Der Lauf ist vorbei.' : (G.gesch ? wo + '. ' : '') + 'Tippen, dann läuft der Kater los.') + (b ? ` · Bestwert ${b} m` : ''));
        if (a !== kopf.a) { kopf.a = a; ctx.aufgabe(a); }
        [...wahl.children].forEach((e, i) => e.setAttribute('aria-pressed', String(i === tempo))); schrank.hidden = laeuft; halt.hidden = !laeuft;
      }

      // ---------- Werkbank für die Strecken ----------
      const E = {
        x, M, KX, ton, get G() { return G; }, get B() { return B; }, get hoch() { return hoch; }, get GY() { return GY; }, get uhr() { return uhr; }, get halten() { return halten; }, get richtung() { return richtung; }, get probe() { return probe; }, masz: () => masz(), ruhig: WsFx.ruhig,
        funken(X, Y, farbe, n = 8) { if (probe || WsFx.ruhig) return; for (let i = 0; i < n; i++) { const w = Math.random() * 7, v = 50 + Math.random() * 130; teile.push({ x: X, y: Y, vx: Math.cos(w) * v, vy: Math.sin(w) * v - 50, g: 260, t: 0, d: 0.45 + Math.random() * 0.35, r: 2 + Math.random() * 3, farbe }); } },
        ruck() { if (!probe && !WsFx.ruhig) ruck = 0.25; },
        ruf(text, X = KX + 20, Y = GY - 110) { if (!probe) rufe.push({ text, x: X, y: Y, t: 0 }); },
        lauf() { G.modus = 'lauf'; G.s = null; G.ob = []; G.ta = []; G.naechst = 1.1; }, // ohne Blende
        weiter() { G.fertig = true; wechsel('lauf'); }, // die nächste Etappe beginnt, sobald die Blende zu ist
        sieg() { if (probe) return; const vor = W.frei(d.siege); d.siege++; if (W.frei(d.siege) > vor) { const k = W.KLEIDER[vor]; neuKleid = k.id; d.kleider = { ...(d.kleider || {}), [k.teil]: k.id }; } },
        tafel(id) { const t = TAFELN[id] || STRECKEN[id]; if (probe) return; const mal = +d.kennt[id] || 0; if (mal >= 2) { if (STRECKEN[id]) E.ruf(t.titel, B / 2, GY - 150); return; } G.tafel = { // jede Erklärung nur zweimal: erst wartet sie, dann ist sie kurz zu sehen
          titel: t.titel, text: (GRUND[id] ? GRUND[id] + ' ' : '') + t.text, geste: t.geste, t: 0, warte: !mal }; d.kennt[id] = mal + 1; ton('licht'); },
        taler(X, Y) { G.taler++; ton('treffer', G.taler % 10); E.fliegen('taler', X, Y); if (G.taler % 10) return; if (G.herzen < 3) { G.herzen++; ton('funkeln'); E.ruf('Ein Herz zurück!'); } else if (G.modus === 'lauf') { G.schweben = 6; ton('funkeln'); E.ruf('Der Kater schwebt!'); } },
        diamant(X, Y) { if (G.edel >= 3) return; G.edel++; ton('reihe', G.edel); E.fliegen('diamant', X, Y); E.funken(X, Y, '#a0e8f0', 10); E.ruf(G.edel < 3 ? `${G.edel} von 3 Diamanten` : 'Der Drache kommt!'); },
        fliegen(art, X, Y) { if (probe || WsFx.ruhig) return; if (G.modus === 'zauberer' && STRECKEN.zauberer.spiegel(G.s)) X = B - X; teile.push({ art, x: X, y: Y, x0: X, y0: Y, zu: art === 'taler' ? [20, 21] : [88 + (G.edel - 1) * 22, 20], t: 0, d: 0.5 }); },
        stolpern, physik, bewegen, setzen, springen, landschaft, saal, dinge, figur, balken, zuruf,
        pfeile() { if (G.tafel || G.s.t > 6) return; x.globalAlpha = 0.5; for (const r of [-1, 1]) M.an(B / 2 + r * (B / 2 - 34), hoch - 44, () => { form('#fdf8ea', () => M.kreis(0, 0, 21)); M.strich(TINTE, 4, () => { x.moveTo(-r * 4, -8); x.lineTo(r * 6, 0); x.lineTo(-r * 4, 8); }); }); x.globalAlpha = 1; }
      };
      const GE = KaterGegner(E), STRECKEN = { ...KaterStrecken(E), ...KaterStrecken2(E), ...GE.STRECKEN };
      const K = KaterGeschichte(E, GE.FIGUR, { schrift: (a, b) => schrift(a, b), umbruch: (a, b) => umbruch(a, b), z: (a, b, c) => zuruf(a, b, c) }); K.tragen(d);

      // ---------- Eingabe ----------
      function springen() {
        if (G.duck && !G.y) { G.duck = 0; duckFinger = null; }
        if (G.spruenge < 2) { G.vy = G.spruenge ? 330 : 390; G.spruenge++; G.schub = 0.22; ton('schieben'); if (!G.y) staub(5); }
      }
      function ducken() { G.duck = 0.45; if (G.y > 0) { G.vy = Math.min(G.vy, -620); G.schub = 0; } }
      const duckt = () => G.modus === 'lauf' ? !G.rein : STRECKEN[G.modus].ducken || (G.modus === 'zauberer' && G.s.ph === 1);
      const duckFeld = (px, py) => duckt() && px < 112 && py > GY + 20;
      function druck(px, py, r) {
        if (ende || !an || document.querySelector('.overlay')) return;
        if (pause) { pause = false; zaehl = G.tafel || G.seiten.length ? 0 : 1.5; anlaufen(); kopf(); return; } // nach der Pause kurz herunterzählen
        if (zaehl > 0) return;
        if (!laeuft) { anlaufen(); kopf(); if (G.seiten.length || (G.modus === 'lauf' && !G.tafel && !G.bl)) return; }
        if (G.seiten.length) { if (G.seiten[0].t > 0.5 && !G.bl) { const S = G.seiten.shift(); ton('schieben'); if (S.was === 'danach' && W.KAPITEL[S.kap].ende) gerettet(); else if (G.seiten.length) G.seiten[0].t = 0; kopf(); } return; }
        if (G.tafel) { if (G.tafel.t > 0.35) { G.tafel = null; kopf(); } return; }
        if (G.bl || G.rein) return; halten = true; if (px !== undefined && STRECKEN[G.modus] && STRECKEN[G.modus].geste === 'seiten') richtung = r || (px < B / 2 ? -1 : 1);
        if (G.modus === 'lauf') springen(); else STRECKEN[G.modus].druck(px, py, r);
      }

      // ---------- Lauf ----------
      const masz = () => (G.gross > 0 ? 1.65 : G.klein > 0 ? 0.56 : 1);
      // Hindernis so setzen, dass es nach `spaeter` Sekunden (zusätzlich zum Anlauf) beim Kater ist, auch wenn es selbst rollt oder fliegt
      function setzen(art, spaeter, v = G.v, kx = KX) {
        const a = ART[art], f = a.f || 1, o = { art, x: kx + v * f * ((B + 50 - kx) / v + spaeter), w: a.w, h: a.h };
        if (a.typ === 'luft') { o.y = 60 + Math.random() * 22; o.ph = Math.random() * 6; } if (a.typ === 'spalte') o.w = Math.max(56, Math.min(128, v * 0.3)); if (art === 'steinschlag') o.hoch = 380;
        if (art === 'teich') { // Seerosen: von Blatt zu Blatt bleibt bei jedem Tempo gleich viel Zeit
          const g = Math.max(58, v * 0.4), b = Math.max(70, v * 0.42), u = (G.m - G.von) * 40 + o.x - KX; let n = 1; const max = schwere() > 60 ? 4 : 3; while (n < max && W.eben(u, u + (n + 1) * b + (n + 2) * g + 20, etp().land, etp().lang * 40)) n++;
          if (n > 2 && Math.random() < 0.35) n--; o.w = n * b + (n + 1) * g; o.b = b; o.blatt = Array.from({ length: n }, (_, i) => g + b / 2 + i * (g + b) - o.w / 2); o.x += o.w / 2; }
        G.ob.push(o); return o;
      }
      const bogen = (X, h, n, br, b = 34) => { for (let i = 0; i < n; i++) G.ta.push({ x: X + (i - (n - 1) / 2) * b, y: h + Math.sin((i + 0.5) / n * Math.PI) * br }); };
      function abfolge(nr) { // setzt eine Abfolge, liefert ihre Dauer
        const Z = ORTE[etp().land], v = G.v, such = l => l[Math.floor(Math.random() * l.length)]; let dauer = 0;
        for (const [t, was] of ABFOLGEN[nr][2]) {
          dauer = t; if (was === 'pilz') { const o = setzen('pilz', t); bogen(o.x + v * 0.55, 150, 5, 44, 36); continue; }
          const o = setzen(such(Z[was]), t); if (o.blatt) { dauer = t + o.w / v; for (let i = 0; i <= o.blatt.length; i++) bogen(o.x - o.w / 2 + Math.max(58, v * 0.4) / 2 + i * (Math.max(58, v * 0.4) + o.b), 62, 2, 8, 28); continue; } const typ = ART[o.art].typ, f = ART[o.art].f || 1; if (Math.random() < 0.55) { const X = KX + (o.x - KX) / f; if (typ === 'oben') bogen(X, 16, 3, 0, 30); else if (typ === 'luft') bogen(X + 6, 20, 3, 0, 30); else bogen(X, 72, 3, 24, 32); }
        }
        return dauer;
      }
      function hindernis() {
        const Z = ORTE[etp().land], eng = Math.min(1, (G.v - 150) / 300), m = schwere(), u = (G.m - G.von) * 40 + B + 50 - KX, flach = a => a.every(([t, w]) => !(FLACH[w] || (w === 'oben' && Z.oben[0] === 'tor')) || W.eben(u + G.v * t - 70, u + G.v * t + (w === 'teich' || w === 'see' ? G.v * 1.3 + 90 : 90), etp().land, etp().lang * 40));
        if (G.ohneSack > 3 && Math.random() < 0.55 && !G.gross && !G.klein && !G.schnell) { G.ohneSack = 0; G.ta.push({ x: B + 60, y: 92, sack: 1 }); G.naechst = 1.3; return; }
        G.ohneSack++;
        if (G.edel < 3 && ++G.ohneEdel > 2 && Math.random() < 0.6) { G.ohneEdel = 0; G.ta.push({ x: B + 50, y: Math.random() < 0.5 ? 104 : 142, edel: 1 }); G.naechst = 1.1; return; }
        const gut = ABFOLGEN.map((a, i) => i).filter(i => i !== G.zuletzt && ABFOLGEN[i][0] <= m && ABFOLGEN[i][2].every(([, w]) => w === 'pilz' || Z[w]) && flach(ABFOLGEN[i][2]));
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
          if (o.hoch !== undefined) { const t = (o.x - kx) / (o.vx || v); if (t < 1.25 && o.hoch > 0) { o.hoch = Math.max(0, o.hoch - dt * 640); if (!o.hoch) { ton('einrasten'); if (!probe) staub(6, o.x); } } }
          if (o.blatt) { if (G.y <= 0 && !stark && dx < o.w / 2 - 8 && !o.blatt.some(q => Math.abs(o.x + q - kx) < o.b / 2 + 7)) { G.vy = 440; G.y = 1; G.spruenge = 1; G.schub = 0; ton('plopp', 1); E.funken(kx, yb(kx), '#d6f0f4', 16); if (!G.hit && stolpern()) return true; G.vy = Math.max(G.vy, 440); } continue; }
          if (o.art === 'fledermaus') { o.ph += dt * 4; o.y += Math.cos(o.ph) * 26 * dt; }
          if (a.typ === 'pilz') { if (!o.benutzt && nah && G.y < o.h + 6 && G.vy <= 0) { o.benutzt = true; G.vy = 640; G.spruenge = 1; G.y = o.h; G.schub = 0; ton('plopp', 3); } continue; }
          if (o.vorbei || G.hit) { if (o.x < kx - 70) o.vorbei = true; continue; }
          const klein = g < 1, trifft = a.typ === 'luft' ? nah && G.y + kopfh > o.y - 8 && G.y < o.y + 8 : a.typ === 'oben' ? dx < o.w / 2 + 4 && G.y + kopfh > 31 && G.y < 120 : a.typ === 'spalte' ? dx < o.w / 2 - 9 && G.y <= 0 : nah && G.y < o.h - 5 && !(a.hohl && klein);
          if (!trifft) { if (dx0 < -o.w) o.vorbei = o.vorbei || o.x < kx - 70; continue; }
          o.vorbei = true;
          if (stark) { if (a.typ !== 'spalte' && a.typ !== 'oben') { o.weg = true; E.funken(o.x, yb(o.x) - 20, '#a9733f', 14); ton('plopp', 2); E.ruck(); } continue; }
          if (a.typ === 'spalte') { G.vy = 470; G.y = 1; G.spruenge = 1; } if (stolpern()) return true;
        }
        for (const s of G.ta) {
          s.x -= v * dt; if (s.weg || s.auf) continue;
          if (G.schnell > 0 && !s.sack && s.x - kx < 170 && s.x > kx - 30) { s.x += (kx - s.x) * Math.min(1, dt * 9); s.y += (G.y + 20 - s.y) * Math.min(1, dt * 9); }
          if (s.sack) { if (Math.abs(s.x - kx) < 24 + 8 * g && G.y + kopfh > s.y - 14 && G.y < s.y + 16) { s.auf = true; fund(s); } }
          else if (Math.abs(s.x - kx) < 22 + (g > 1 ? 10 : 0) && Math.abs(G.y + 20 * g - s.y) < 26 * Math.max(1, g)) { s.weg = true; s.edel ? E.diamant(s.x, yb(s.x) - s.y) : E.taler(s.x, yb(s.x) - s.y); }
        }
        G.ob = G.ob.filter(o => o.x + o.w / 2 > -90 && !o.weg); G.ta = G.ta.filter(s => s.x > -40 && !s.weg); return false;
      }
      function fund(s) { // Der Sack platzt auf
        const was = G.herzen < 3 && Math.random() < 0.3 ? 'herz' : ['gross', 'klein', 'schnell'][Math.floor(Math.random() * 3)]; ton('verschmelzen', 2); E.funken(s.x, yb(s.x) - s.y, '#c9ab74', 16);
        if (was === 'herz') { G.herzen++; E.ruf('Ein Herz zurück!'); return; }
        G.gross = G.klein = G.schnell = 0; G[was] = { gross: 7, klein: 8, schnell: 5 }[was]; E.ruf({ gross: 'Riesenkater!', klein: 'Winzig klein!', schnell: 'Siebenmeilenstiefel!' }[was]);
      }
      function staub(n, X = KX - 6) { if (probe || WsFx.ruhig || !(G.modus === 'lauf' || STRECKEN[G.modus].lauf)) return; if (G.modus === 'zauberer' && STRECKEN.zauberer.spiegel(G.s)) X = B - X - G.s.kx; for (let i = 0; i < n; i++) teile.push({ x: X + Math.random() * 14, y: yb(X) + 2, vx: -30 - Math.random() * 60, vy: -15 - Math.random() * 35, g: 60, t: 0, d: 0.4 + Math.random() * 0.2, r: 2 + Math.random() * 3.5, farbe: 'rgba(214,190,146,.9)' }); }
      function stolpern() {
        if (G.schon) { G.hit = 1.2; ton('nein'); E.ruck(); return false; } // Mausjagd: kostet kein Herz
        G.herzen--; G.hit = 1.5; if (G.modus === 'lauf') { G.vy = Math.min(G.vy, 470); G.v = Math.max(grenzen()[0], G.v * 0.88); } if (probe) return G.herzen <= 0;
        ton('nein'); E.ruck(); if (G.herzen <= 0) { vorbei(); return true; } return false;
      }
      function lauf(dt) {
        const [, hoechst, mehr] = grenzen(), T = etp(), ab = G.m - G.von, steil = hang(KX); if (G.v < hoechst) G.v = Math.min(hoechst, G.v + dt * mehr);
        if (G.rein) { const vor = G.rein.t; G.rein.t += dt; if (vor < 0.4 && G.rein.t >= 0.4) ton({ mond: 'plopp', wirbel: 'drehen' }[G.rein.art] || 'einrasten', 3); if (G.rein.t > (G.rein.art === 'mond' ? 1.15 : 0.85)) wechsel(T.ziel); return; }
        const da = G.tor && G.tor.x - KX <= 92, v = da ? 0 : G.v * Math.max(0.8, Math.min(1.17, 1 - steil * 0.38)) * (G.hit > 0.9 ? 0.6 : 1) * (G.schnell > 0 ? 1.6 : 1); G.m += v * dt / 40;
        for (const a of ['gross', 'klein', 'schnell']) if (G[a] > 0) { G[a] = Math.max(0, G[a] - dt); if (!G[a]) { ton('zurueck'); G.hit = Math.max(G.hit, 0.6); } }
        for (const o of [G.tor, G.schild]) if (o) o.x -= v * dt; if (G.schild && G.schild.x < -80) G.schild = null;
        if (da) { physik(dt); if (G.y <= 0) { G.rein = { t: 0, art: T.gegner ? (T.ziel === 'gewitter' ? 'gewitter' : 'gegner') : T.ziel }; G.duck = 0; halten = false; } return; }
        // Die Etappe ist gelaufen: nichts Neues mehr, und sobald der Weg frei ist, erscheint der Eingang. Der Drache kommt nur auf ebenem Weg.
        const frei = () => !G.ob.some(o => o.x + o.w / 2 > KX - 40) && !G.ta.some(s => s.edel && s.x > KX); if (!G.tor && !G.schild && !G.wies && ab >= T.lang - 32) { G.wies = 1; G.schild = { x: B + 60 }; }
        if (G.tor) { /* läuft auf den Eingang zu */ }
        else if (ab >= T.lang) { if (frei()) G.tor = { x: B + 110 }; }
        else if (G.edel >= 3 && ab < T.lang - 25) { if (frei() && G.y <= 0 && W.eben(ab * 40 - 100, ab * 40 + B, T.land, T.lang * 40)) { start('drache'); return; } }
        else { G.naechst -= dt * (G.schnell > 0 ? 1.6 : 1); if (G.naechst <= 0) hindernis(); }
        if (bewegen(dt, v) || probe) return;
        if (!d.kennt.ducken && G.ob.some(o => ART[o.art].typ === 'oben' && o.x < KX + 210 && o.x > KX)) { E.tafel('ducken'); kopf(); }
        else if (!d.kennt.teich && G.ob.some(o => o.blatt && o.x - o.w / 2 < KX + 190 && o.x > KX)) { E.tafel('teich'); kopf(); }
        else if (!d.kennt.sack && G.ta.some(s => s.sack && s.x < KX + 190 && s.x > KX)) { E.tafel('sack'); kopf(); }
      }

      // ---------- Ablauf ----------
      function start(modus) { G.modus = modus; G.rein = G.tor = G.schild = null; richtung = 0; if (modus === 'lauf') {
          E.lauf(); G.y = G.vy = G.spruenge = 0; G.wies = 0; if (!G.fertig) return;
          const alt = etp(); G.fertig = false; G.etappe++; G.von = G.m; G.versatz = 0; G.runde = rundeVon(); if (probe) return;
          if (G.gesch && alt.gegner) { G.seiten.push({ was: 'danach', kap: alt.kap, t: 0 }); if (neuKleid) G.seiten.push({ was: 'kleid', id: neuKleid, t: 0 }); if (alt.kap < 7) { G.seiten.push({ was: 'start', kap: alt.kap + 1, t: 0 }); G.herzen = 3; } } else if (neuKleid) G.seiten.push({ was: 'kleid', id: neuKleid, t: 0 });
          if (neuKleid) { neuKleid = ''; K.tragen(d); } if (G.gesch) G.v = Math.max(G.v, grenzen()[0]); sichern(); kopf(); return;
        } if (modus === 'drache') G.edel = 0; G.gross = G.klein = G.schnell = G.duck = 0; G.ob = []; G.ta = []; G.s = STRECKEN[modus].start(); halten = false; if (modus !== 'drache') { G.y = G.vy = G.spruenge = 0; E.tafel(modus); } if (!probe) { sichern(); kopf(); } }
      function wechsel(nach) { G.bl = { t: 0, nach }; ton('schieben'); }
      const ZU = 0.42, AUF = 0.45;
      function schritt(dt) {
        if (!probe) { uhr += dt; ruck = Math.max(0, ruck - dt); for (const p of teile) { p.t += dt; if (!p.art) { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; } } teile = teile.filter(p => p.t < p.d); for (const r of rufe) r.t += dt; rufe = rufe.filter(r => r.t < 1.3); if (G.abflug) { G.abflug.t += dt; if (G.abflug.t > 1.6) G.abflug = null; } }
        G.stauch = Math.max(0, G.stauch - dt * 5);
        if (G.bl) { const vor = G.bl.t; G.bl.t += dt; if (G.modus === 'lauf' && !G.rein && G.bl.t < ZU) { physik(dt); G.m += G.v * dt / 40; } if (vor < ZU && G.bl.t >= ZU) { start(G.bl.nach); if (G.modus === 'lauf' && !G.seiten.length) E.ruf(W.LAND[etp().land].name, KX + 60, GY - 150); } if (G.bl.t >= ZU + AUF) G.bl = null; return; }
        if (G.seiten.length) { G.seiten[0].t += dt; return; }
        if (G.tafel) { G.tafel.t += dt; if (!G.tafel.warte && G.tafel.t > 1.9) { G.tafel = null; kopf(); } return; }
        G.hit = Math.max(0, G.hit - dt); G.schweben = Math.max(0, G.schweben - dt);
        if (G.modus === 'lauf') lauf(dt); else STRECKEN[G.modus].schritt(G.s, dt);
      }
      function gerettet() { // Ende der Geschichte
        const g = gesch(); g.n = 0; g.max = 7; g.fertig++; laeuft = halten = false; ende = true; d.tempo = tempo; ctx.merken(null); kopf(); malen();
        ctx.schluss('Krümel ist gerettet!', ['Der Kater, die kleine Maus und der Rabe sind jetzt Freunde.', `${G.taler} Taler gesammelt · ${d.siege} Endgegner insgesamt besiegt`, 'Alle Kapitel bleiben offen. Im Lauf ohne Ende warten alle Gegner wieder auf dich.'], [['Kapitel wählen', geschichteWahl, true], ['Zur Wunderstube', () => Zeitvertreib.sammlung('frei')]]);
      }
      function vorbei() {
        laeuft = halten = false; ende = true; G.herzen = 0; const m = meter(), g = G, E0 = etp(), neuBest = !G.gesch && m > 0 && ctx.bestwert('v' + tempo, m, 'max'); if (!G.gesch && m > (d.rekord || 0)) d.rekord = m; sichern(); kopf(); malen();
        setTimeout(() => { if (!an || g !== G) return; const heim = ['Zur Wunderstube', () => Zeitvertreib.sammlung('frei')];
          if (g.gesch) ctx.schluss('Der Kater verschnauft kurz', [`Kapitel ${E0.kap + 1}, Station ${E0.teil + 1} von 4. Krümel wartet auf dich!`, 'Du machst an dieser Station weiter, wieder mit drei Herzen.'], [['Weiter geht es', () => geschichteAb(g.etappe), true], heim]);
          else ctx.schluss('Der Kater ruht sich aus', [`${m} Meter gelaufen${neuBest ? ' – neuer Bestwert!' : ` (Bestwert ${d.best['v' + tempo]} m)`}`, `${G.taler} Taler gesammelt · ${TEMPO[tempo][0]}${G.etappe > 3 ? ` · Endgegner besiegt: ${Math.floor(G.etappe / 4)}` : ''}`], [['Neuer Lauf', () => neu(true), true], heim]); }, WsFx.ruhig ? 250 : 800);
      }
      function takt(t) {
        if (!an || !laeuft) return;
        const dt = letzte ? Math.min(0.05, (t - letzte) / 1000) : 0; letzte = t;
        if (!document.querySelector('.overlay')) { if (zaehl > 0) zaehl = Math.max(0, zaehl - dt); else for (let i = 0; i < 2 && laeuft; i++) schritt(dt / 2); if (laeuft) kopf(); malen(); }
        if (laeuft) requestAnimationFrame(takt);
      }

      // ---------- Zeichnen ----------
      function messen() {
        const b = kasten.clientWidth, h = kasten.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1); if (!b || !h) return; const altB = B, altH = hoch;
        breite = b; H = h; k = Math.max(0.55, Math.min(1.5, b / 380, h / 330)); dichte = k * dpr; B = b / k; hoch = H / k; GY = Math.round(hoch * 0.76);
        cv.width = Math.round(b * dpr); cv.height = Math.round(H * dpr); x.setTransform(dpr * k, 0, 0, dpr * k, 0, 0); x.lineJoin = x.lineCap = 'round';
        if (!G && !laden(d.spiel)) erster(); if (G.s && (Math.abs(altB - B) > 40 || Math.abs(altH - hoch) > 80)) start(G.modus); // gedreht: Die Strecke passt nicht mehr und beginnt neu
        kopf(); malen();
      }
      // Hintergrund: gemalte Ebenen (katersprung-welt.js) ziehen verschieden schnell vorbei; davor der Weg mit seinen Hügeln
      function landschaft(weg = 0, flach = G.modus !== 'lauf', land = etp().land) {
        const L = W.LAND[land], X0 = G.m * 40 + G.versatz + weg, h0 = flach ? 0 : hh(KX), steig = h0 * 0.16, sky = x.createLinearGradient(0, 0, 0, GY); L.himmel.forEach((f, i) => sky.addColorStop([0, 0.55, 1][i], f)); x.fillStyle = sky; x.fillRect(-12, -12, B + 24, GY + 60);
        if (L.dunkel) { x.fillStyle = '#fff6da'; for (let i = 0; i < 34; i++) { x.globalAlpha = 0.35 + 0.5 * Math.abs(Math.sin(uhr * 0.9 + i)); x.beginPath(); x.arc(W.streu(i) * B, W.streu(i + 60) * GY * 0.6, 0.7 + W.streu(i + 20) * 1.1, 0, 7); x.fill(); } x.globalAlpha = 1; }
        const [gf, gx, gy] = L.gestirn, sx = B * gx, sy = GY * gy + 14, glut = x.createRadialGradient(sx, sy, 8, sx, sy, 92); glut.addColorStop(0, gf); glut.addColorStop(0.24, gf); glut.addColorStop(0.27, 'rgba(255,246,210,.4)'); glut.addColorStop(1, 'rgba(255,246,210,0)'); x.fillStyle = glut; x.beginPath(); x.arc(sx, sy, 92, 0, 7); x.fill();
        x.fillStyle = L.dunkel ? 'rgba(190,190,220,.16)' : 'rgba(255,255,255,.72)'; for (let i = 0; i < 4; i++) { const X = ((i * 170 - X0 * 0.03 * (1 + i % 2) - uhr * 3) % (B + 160) + B + 160) % (B + 160) - 80, Y = GY * (0.1 + 0.1 * i) + 8, g = 1 + (i * 7 % 3) * 0.25; x.beginPath(); x.ellipse(X, Y, 34 * g, 7 * g, 0, 0, 7); x.ellipse(X - 9 * g, Y - 7 * g, 14 * g, 9 * g, 0, 0, 7); x.ellipse(X + 9 * g, Y - 10 * g, 17 * g, 12 * g, 0, 0, 7); x.fill(); }
        for (const { bild, h, f } of W.ebenen(land, Math.min(2, dichte))) { const Y = GY + 4 + steig * (1 - f) - h; for (let X = -((X0 * f) % W.T); X < B + 12; X += W.T) x.drawImage(bild, X, Y, W.T + 0.5, h); }
        const wx = flach ? 0 : (G.m - G.von) * 40; x.fillStyle = L.mitte[1]; x.fillRect(-12, GY + 2 + steig * 0.6, B + 24, hoch - GY + 20);
        // Weg: Streifen entlang der Bodenlinie
        const P = []; for (let X = -16; X <= B + 30; X += 14) P.push([X, flach ? GY : yb(X)]); const streifen = (a, b, farbe) => { x.beginPath(); for (const [X, Y] of P) x.lineTo(X, Y + a); if (b === null) { x.lineTo(B + 30, hoch + 20); x.lineTo(-16, hoch + 20); } else for (let i = P.length - 1; i >= 0; i--) x.lineTo(P[i][0], P[i][1] + b); x.closePath(); x.fillStyle = farbe; x.fill(); };
        const bo = x.createLinearGradient(0, GY - 30, 0, hoch); bo.addColorStop(0, L.boden[0]); bo.addColorStop(1, L.boden[1]); streifen(0, null, bo); streifen(3, 19, L.weg); M.strich(TINTE, 2.4, () => P.forEach(([X, Y], i) => (i ? x.lineTo(X, Y) : x.moveTo(X, Y))));
        const w0 = wx || X0, y = X => (flach ? GY : yb(X)); x.lineWidth = 1.5; x.strokeStyle = L.dunkel ? 'rgba(10,8,20,.5)' : 'rgba(42,33,24,.38)'; x.beginPath(); for (let i = Math.floor(w0 / 46) - 1; i * 46 - w0 < B + 20; i++) { const X = i * 46 - w0, Y0 = y(X), g = X + 20, Y = y(g) + 32 + (i * 29 % 5) * 9; x.moveTo(X, Y0 + 11); x.lineTo(X + 12 + i % 3 * 4, y(X + 14) + 11); x.moveTo(g - 4, Y - 6); x.lineTo(g, Y); x.lineTo(g + 1, Y - 8); x.moveTo(g, Y); x.lineTo(g + 6, Y - 5); } x.stroke(); x.strokeStyle = TINTE;
        if (!WsFx.ruhig) W.wetter(x, L.wetter, B, GY, uhr, X0);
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
      function teich(o) { // Wasser mit Seerosen, Mitte auf (0, 0)
        const w = o.w / 2; x.fillStyle = '#3f86a3'; x.fillRect(-w, -2, o.w, hoch); x.fillStyle = '#6fb3cb'; x.fillRect(-w, 2, o.w, 22); for (const d of [-1, 1]) form('#6f6257', () => vieleck([[d * (w + 5), -1], [d * (w - 7), 9], [d * (w - 2), 34], [d * (w - 9), hoch], [d * (w + 8), hoch]]), 1.8);
        M.strich('rgba(255,255,255,.6)', 2, () => { for (let i = 0; i * 44 < o.w - 30; i++) { const X = -w + 16 + i * 44 + Math.sin(uhr * 1.6 + i) * 5, Y = 16 + i % 3 * 13; x.moveTo(X, Y); x.quadraticCurveTo(X + 9, Y - 4, X + 18, Y); } });
        o.blatt.forEach((q, i) => { const drauf = G.y <= 0 && Math.abs(o.x + q - KX) < o.b / 2 + 7 ? 3 : Math.sin(uhr * 2 + i) * 1.2; M.an(q, 4 + drauf, () => { form('#5f9a4a', () => x.ellipse(0, 0, o.b / 2, 7.5, 0, 0, 7)); form('#7fb85f', () => x.ellipse(-2, -1.4, o.b / 2 - 7, 4.6, 0, 0, 7), 0); if (i % 2 === 0) M.an(o.b * 0.33, -3, () => { for (const a of [-0.9, 0.9, -0.45, 0.45, 0]) M.an(0, 0, () => form('#f4b9cf', () => M.oval(0, -7, 3.2, 7.5), 1.2), 1, a); }); }); });
      }
      function dinge() {
        for (const o of G.ob) if (o.art === 'spalte') M.an(o.x, yb(o.x), () => M.spalte(o.w, hoch - GY + 40)); else if (o.blatt) M.an(o.x, yb(o.x), () => teich(o));
        for (const s of G.ta) if (s.sack) M.an(s.x, yb(s.x), () => M.sack(uhr, s.auf, s.y));
        for (const o of G.ob) {
          const typ = ART[o.art].typ; if (typ === 'spalte' || typ === 'teich' || o.art === 'sturm' || o.art === 'sturz') continue; if (o.x > B + 90) continue;
          if (o.art === 'geschoss') { M.an(o.x, GY - o.y, () => GE.DINGS[o.ding](uhr)); continue; }
          if (o.art === 'welle') { M.an(o.x, GY, () => { const saal = G.modus === 'zauberer'; form(saal ? '#a8392c' : W.LAND[etp().land].boden[0], () => { x.moveTo(-26, 4); x.quadraticCurveTo(-14, 2, -7, -18); x.quadraticCurveTo(3, -28, 10, -16); x.quadraticCurveTo(15, 1, 27, 4); x.closePath(); }); M.strich(saal ? '#e3b740' : W.LAND[etp().land].weg, 1.8, () => { x.moveTo(-17, 1); x.quadraticCurveTo(-5, -16, 3, -19); }); }); continue; }
          M.an(o.x, yb(o.x) - (typ === 'luft' ? o.y : 0), () => M.DING[o.art === 'brocken' ? 'steinschlag' : o.art](o, uhr), 1, typ ? 0 : -Math.atan(hang(o.x)));
        }
        for (const s of G.ta) if (!s.sack && s.x < B + 20) M.an(s.x, yb(s.x) - s.y + (WsFx.ruhig ? 0 : Math.sin(uhr * 3 + s.x * 0.05) * 3), () => (s.edel ? M.TAND.diamant : M.TAND.taler)(uhr, s.x * 0.01, WsFx.ruhig));
      }
      const eingang = () => etp().gegner ? (etp().ziel === 'gewitter' ? 'gewitter' : 'gegner') : etp().ziel;
      function torMalen() { const a = eingang(); M.an(G.tor.x, yb(G.tor.x), () => a === 'gewitter' ? M.an(0, -22, () => M.drache(uhr, 0)) : GE.EINGANG[a](uhr, { drauf: G.rein && G.rein.t > 0.38 && G.rein.t < 0.55 }), a === 'gewitter' ? 0.95 : 1.25); }
      function reinMalen() { // Der Kater geht, springt oder schlittert hinein: So sieht man, warum es anders weitergeht
        const { t, art } = G.rein, T = G.tor.x, Y = yb(T), q = Math.min(1, t / 0.4), nach = Math.max(0, t - 0.4), ka = (X, Yk, o, g = 1, w = 0, a = 1) => { x.save(); x.globalAlpha = Math.max(0, Math.min(1, a)); M.an(X, Yk, () => M.kater({ uhr, ...o }), g, w); x.restore(); }, hupf = (ziel, hoch) => [KX + (ziel - KX) * q, Y - Math.sin(q * Math.PI) * 62 - hoch * q];
        if (art === 'wirbel') { const [X, Yk] = hupf(T, 0); ka(X, Yk + nach * 30, { luft: true, vy: 150 }, Math.max(0.05, 1 - nach * 2.4), nach * 14, 1); }
        else if (art === 'mond') { if (t < 0.55) { const [X, Yk] = hupf(T, t < 0.4 ? 92 : 62); ka(X, t < 0.4 ? Yk : Y - 64, { luft: t < 0.4, vy: 100, ducken: t >= 0.4 }); } else ka(T, Y - 64 - (t - 0.55) * 1500, { luft: true, vy: 400 }); }
        else if (art === 'fluss') { const [X, Yk] = hupf(T + 24, 13); ka(X + nach * 60, Yk, { luft: q < 1, vy: 100, ruht: q >= 1 }); }
        else if (art === 'eis') ka(KX + (T - KX) * q + nach * 190, Y - 12 * q, { ducken: q >= 1, lauf: q < 1 ? uhr * 13 : 0 });
        else if (art === 'gewitter') { const [X, Yk] = hupf(T, 18); ka(X, Yk, { luft: q < 1, vy: 100, reitet: q >= 1 }); }
        else ka(KX + (T - KX) * q, Y, { lauf: uhr * 13 }, 1 - nach * 0.5, 0, 1 - nach * 3.2);
      }
      function wegweiser() { // oben rechts: wohin der Weg führt und wie weit es noch ist
        const T = etp(), rest = Math.max(0, Math.ceil(T.lang - (G.m - G.von))), t = G.tor || G.rein ? ZIEL[T.ziel] + '!' : `${ZIEL[T.ziel]} in ${rest} m`; schrift(13.5); const b = x.measureText(t).width + 40, X = B - b - 6; x.strokeStyle = TINTE; form(T.gegner ? 'rgba(246,214,200,.92)' : 'rgba(253,248,234,.86)', () => M.rund(X, 6, b, 30, 15), 2); x.fillStyle = TINTE; x.textAlign = 'left'; x.fillText(t, X + 28, 22); x.textAlign = 'center';
        M.an(X + 16, 21, () => { if (T.gegner) { form('#c9473b', () => vieleck([[-7, -6], [7, -6], [7, 1], [0, 8], [-7, 1]]), 1.6); } else { M.strich('#6b4a2a', 3, () => { x.moveTo(-3, 9); x.lineTo(-3, -8); }); form('#d9b27a', () => vieleck([[-6, -8], [5, -8], [9, -4], [5, 0], [-6, 0]]), 1.5); } });
      }
      let schau = 1; // weicher Übergang beim Wachsen und Schrumpfen
      function figur(X, steht) {
        const luft = G.y > 0, ziel = masz(); schau += (ziel - schau) * 0.18; if (Math.abs(ziel - schau) < 0.01) schau = ziel; x.save();
        if (!luft || G.y < 160) { x.fillStyle = 'rgba(30,24,16,.2)'; x.beginPath(); x.ellipse(X, yb(X) + 4, 17 * schau * (1 - G.y / 260), 3.6, 0, 0, 7); x.fill(); }
        x.translate(X, yb(X) - G.y); x.scale(schau, schau); const schief = Math.atan(hang(X)) * (luft ? 0.3 : 0.75); if (schief) x.rotate(-schief);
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
      function pauseMalen() {
        if (!pause && !(zaehl > 0)) return; x.fillStyle = pause ? 'rgba(24,18,12,.5)' : 'rgba(24,18,12,.2)'; x.fillRect(0, 0, B, hoch);
        if (pause) { schrift(38); umriss('Pause', B / 2, hoch * 0.4, '#fff3c4'); schrift(17); umriss('Tippen, dann geht es weiter', B / 2, hoch * 0.4 + 38, '#fff3c4'); } else { schrift(64); umriss(String(Math.ceil(zaehl * 2)), B / 2, hoch * 0.4, '#ffd95e'); }
      }
      function blende() {
        const t = G.bl.t, r = t < ZU ? 1 - t / ZU : (t - ZU) / AUF, [X, Y] = G.modus === 'lauf' ? (G.rein ? [G.tor.x, yb(G.tor.x) - (G.rein.art === 'mond' ? 160 : 24)] : [KX, yb(KX) - G.y - 24]) : STRECKEN[G.modus].ort(G.s), gr = Math.hypot(Math.max(X, B - X), Math.max(Y, hoch - Y)); x.fillStyle = '#1d1610'; if (WsFx.ruhig) { x.globalAlpha = 1 - r; x.fillRect(0, 0, B, hoch); x.globalAlpha = 1; return; }
        x.beginPath(); x.rect(-20, -20, B + 40, hoch + 40); x.arc(X, Y, Math.max(0, gr * r * r), 0, Math.PI * 2, true); x.fill('evenodd');
      }
      function malen() {
        if (!G || !breite) return; if (G.seiten.length && (!G.bl || G.modus === 'lauf')) { K.malen(G.seiten[0]); if (G.bl) blende(); pauseMalen(); x.textBaseline = 'alphabetic'; return; } x.save(); if (ruck > 0) x.translate(Math.sin(uhr * 90) * ruck * 14, Math.cos(uhr * 70) * ruck * 10);
        if (G.modus === 'lauf') {
          landschaft(); if (G.schild) M.an(G.schild.x, yb(G.schild.x), () => GE.EINGANG.schild(ZIEL[etp().ziel])); if (G.tor) torMalen(); dinge(); if (G.rein) reinMalen(); else figur(KX);
          if (G.abflug) { const t = G.abflug.t / 1.6; M.an(KX + t * t * B * 1.2, GY - G.abflug.y - t * 190, () => M.drache(uhr, -0.3)); }
        } else STRECKEN[G.modus].malen(G.s);
        for (const p of teile) { const t = p.t / p.d; if (p.art) { const q = t * t * (3 - 2 * t); M.an(p.x0 + (p.zu[0] - p.x0) * q, p.y0 + (p.zu[1] - p.y0) * q - Math.sin(q * Math.PI) * 24, () => M.TAND[p.art](uhr, 0, true), 1 - 0.25 * q); } else { x.globalAlpha = 1 - t; x.fillStyle = p.farbe; x.beginPath(); x.arc(p.x, p.y, p.r * (1 - t * 0.5), 0, 7); x.fill(); } } x.globalAlpha = 1;
        x.restore();
        rufe.forEach((r, i) => { schrift(18); x.globalAlpha = Math.min(1, (1.3 - r.t) * 3); const b = x.measureText(r.text).width / 2 + 8; umriss(r.text, Math.max(b, Math.min(B - b, r.x)), r.y - r.t * 26 + i * 24, '#fff3c4'); x.globalAlpha = 1; });
        sammelAnzeige(); if (G.modus === 'lauf') wegweiser(); if (duckt() && laeuft && !G.bl) duckKnopf(); if (G.bl) blende(); if (G.tafel && !G.bl) tafelMalen(); pauseMalen(); x.textBaseline = 'alphabetic';
      }

      const stelle = e => { const q = kasten.getBoundingClientRect(); return [(e.clientX - q.left - kasten.clientLeft) / k, (e.clientY - q.top - kasten.clientTop) / k]; };
      kasten.addEventListener('pointerdown', e => {
        e.preventDefault(); try { kasten.setPointerCapture(e.pointerId); } catch (_) { /* schon weg */ }
        const [px, py] = stelle(e); if (laeuft && !G.tafel && !G.bl && duckFeld(px, py)) { duckFinger = e.pointerId; ducken(); return; }
        finger = { id: e.pointerId, y: py }; druck(px, py);
      });
      kasten.addEventListener('pointermove', e => { if (richtung && finger && finger.id === e.pointerId && G.modus !== 'lauf') { richtung = stelle(e)[0] < B / 2 ? -1 : 1; return; } if (!finger || finger.id !== e.pointerId || !laeuft || !duckt()) return; if (stelle(e)[1] - finger.y > 24) { duckFinger = finger.id; finger = null; halten = false; ducken(); } });
      const los = e => { if (e && e.pointerId !== undefined && e.pointerId === duckFinger) { duckFinger = null; return; } if (e && e.pointerId !== undefined && finger && finger.id !== e.pointerId) return; finger = null; halten = false; richtung = 0; };
      kasten.addEventListener('pointerup', los); kasten.addEventListener('pointercancel', los);
      const taste = e => {
        if ((e.key === 'p' || e.key === 'P' || e.key === 'Pause') && e.type === 'keydown' && laeuft) { pausieren(); return; }
        const r = { ArrowLeft: -1, ArrowRight: 1 }[e.key], runter = e.key === 'ArrowDown'; if (!r && !runter && e.key !== ' ' && e.key !== 'ArrowUp') return; if (e.key === ' ' && e.target.closest && e.target.closest('button')) return; e.preventDefault();
        if (e.type === 'keyup') { if (runter) duckFinger = null; else if (!r) los(); else if (richtung === r) { richtung = 0; halten = false; } return; } if (e.repeat) return;
        if (runter) { if (laeuft && duckt() && !G.tafel && !G.bl) { duckFinger = 'taste'; ducken(); } } else if (!r || G.tafel || G.seiten.length || (G.modus !== 'lauf' && STRECKEN[G.modus].geste === 'seiten')) { druck(B / 2, 0, r); if (r) halten = false; }
      };
      const versteckt = () => { if (document.hidden && laeuft) pausieren(); };
      document.addEventListener('keydown', taste); document.addEventListener('keyup', taste); document.addEventListener('visibilitychange', versteckt);
      const waechter = window.ResizeObserver ? new ResizeObserver(messen) : null; if (waechter) waechter.observe(kasten); else window.addEventListener('resize', messen);
      if (!G && !laden(d.spiel)) erster(); messen(); if (G.seiten.length && !laeuft) anlaufen();
      return {
        neu,
        stopp() { if (!an) return; laeuft = false; if (G) sichern(); an = false; document.removeEventListener('keydown', taste); document.removeEventListener('keyup', taste); document.removeEventListener('visibilitychange', versteckt); if (waechter) waechter.disconnect(); else window.removeEventListener('resize', messen); },
        // probieren(f): rechnet auf einer Kopie voraus, ohne Töne, Tafeln und Ende (Mitspieler im Test)
        _test: { get G() { return G; }, get laeuft() { return laeuft; }, set laeuft(v) { laeuft = v; }, set halten(v) { halten = v; }, get richtung() { return richtung; }, set richtung(v) { richtung = v; }, geschichteAb, etp, STRECKEN, d, pausieren, get pause() { return pause; }, get zaehl() { return zaehl; }, druck, ducken, los, schritt, malen, stolpern, start, wechsel, abfolge, ABFOLGEN, ORTE, FLACH, KX, TEMPO, get B() { return B; }, get hoch() { return hoch; }, probieren(f) { const g = G, h = halten, q = richtung, df = duckFinger; G = structuredClone(g); probe = true; try { return f(G); } finally { G = g; halten = h; richtung = q; duckFinger = df; probe = false; } } }
      };
    }
  });
})();
