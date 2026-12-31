/* Klang – Tippgeräusche und ruhige Hintergrundmusik, vollständig im Browser erzeugt (Web Audio, keine Audiodateien).
   Alle Klänge und Stücke sind Eigenentwürfe ohne Buchgrundlage †, keine Zitate bekannter Lieder. Je Buch ein Stück (BUCH_STUECK):
   Klavier, Abendruhe, Gemütlicher Takt, Blues und Klangschalen stammen aus Florians App Wohlzeit (30.12.2026), an diese Klangwege angepasst.
   Nautilus Tiefsee, Silbersee Prärie (Western), Schatzinsel Seemannslied (Piraten), Poe Nebel (gruselig).
   Öffentlich: Klang.tipp(), Klang.ereignis('erfolg'|'fehler'|'stern'), Klang.spiel(art, n) für Spielgeräusche, Klang.ort('start'|'geschichte'|'wunderstube'|'spiel', buchId|spielId?),
   Klang.einstellen({ ton, tonLaut, musik, musikLaut }), Klang.ducken(an), Klang.erneuern() (Tonausgang neu aufbauen), Klang.probe(ton), Klang.TOENE, Klang.STUECKE. */
(function () {
  'use strict';
  const TOENE = [
    ['holz', 'Holz', 'kurzes, warmes Klopfen'],
    ['tropfen', 'Tropfen', 'Wassertropfen, passt zum Meer'],
    ['glas', 'Glas', 'helles, leises Klingen'],
    ['feder', 'Feder', 'ganz leises Kratzen, kaum hörbar'],
    ['aus', 'Aus', 'keine Tippgeräusche']
  ];
  const STUECKE = [
    ['ort', 'Passend zum Ort', 'Start: Tiefsee · Wunderstube: Spieluhr · Geschichte: Lied des Buchs · Spiele ohne Punkte: je ein Stück'],
    ['tiefsee', 'Tiefsee', 'Wellen, weite Klangflächen, ferne Glocken'],
    ['praerie', 'Prärie', 'Gitarre und Mundharmonika, wie am Lagerfeuer'],
    ['seemann', 'Seemannslied', 'Ziehharmonika und Fiedel im Wiegeschritt, Wellen'],
    ['nebel', 'Nebel', 'gruselig, aber ruhig: Wind, tiefe Töne, verstimmte Spieluhr'],
    ['spieluhr', 'Spieluhr', 'neutral, sanft, verspielt'],
    ['klavier', 'Klavier', 'sanft und ruhig, leise perlende Akkorde'],
    ['abend', 'Abendruhe', 'warme Klangflächen, einzelne helle Töne'],
    ['takt', 'Gemütlicher Takt', 'entspannter Rhythmus mit weichem E-Piano'],
    ['blues', 'Blues', 'langsamer Blues mit Bass, Orgel und Besen'],
    ['schalen', 'Klangschalen', 'sehr still, lange nachklingend'],
    ['aus', 'Aus', 'keine Musik']
  ];
  const ORT_STUECK = { start: 'tiefsee', geschichte: 'tiefsee', wunderstube: 'spieluhr' };
  const BUCH_STUECK = { nautilus: 'tiefsee', silbersee: 'praerie', schatzinsel: 'seemann', poe: 'nebel', zeitmaschine: 'spieluhr', lovecraft: 'nebel', 'tom-sawyer': 'praerie', robinson: 'seemann', 'jane-eyre': 'spieluhr', 'stolz-und-vorurteil': 'spieluhr', blindsicht: 'nebel', 'auf-zwei-planeten': 'spieluhr', 'sherlock-holmes': 'nebel', seewolf: 'seemann', 'alice': 'spieluhr', 'sturmhoehe': 'nebel', 'hund-der-baskervilles': 'nebel', 'dracula': 'nebel', 'frankenstein': 'nebel', 'sinn-und-sinnlichkeit': 'spieluhr' };

  const SPIEL_STUECK = { solitaer: 'klavier', drachenfrei: 'abend', wuerfel: 'abend', schlange: 'tiefsee', laderaum: 'schalen', katersprung: 'takt', turmbau: 'blues', flipper: 'seemann' }; // Spiele ohne Punkte

  let ctx = null, master, tonBus, musikBus, hall, duckGain;
  const e = { ton: 'holz', tonLaut: 0.6, musik: 'ort', musikLaut: 0.35 };
  let ort = 'start', ortBuch = null, aktiv = null; // aktiv: { id, stopp() }
  let geduckt = false;

  // ---------- Grundgerüst ----------
  function aufbauen() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createDynamicsCompressor();
    master.threshold.value = -18; master.ratio.value = 3; master.connect(ctx.destination);
    tonBus = ctx.createGain(); tonBus.connect(master);
    duckGain = ctx.createGain(); duckGain.connect(master);
    musikBus = ctx.createGain(); musikBus.connect(duckGain);
    const hz = ctx.sampleRate; if (hz !== pufferHz) { pufferHz = hz; rauschPuffer = hallPuffer = null; } // Klangvorräte überstehen einen Neuaufbau
    hall = ctx.createConvolver(); hall.buffer = hallPuffer || (hallPuffer = hallImpuls(3.2)); hall.connect(musikBus);
    lautAnwenden();
    const c = ctx; if (c.addEventListener) c.addEventListener('error', () => { if (c === ctx) defekt = true; }); // Gerätefehler: bei der nächsten Berührung neu
    return true;
  }
  // Tonausgang neu aufbauen. Android kann ihn dauerhaft verstummen lassen (z. B. nach dem Hörbuch, Florian 31.12.2026);
  // früher half dann nur ein Neustart der App.
  let pufferHz = 0, hallPuffer = null, defekt = false, wegSeit = 0, pruefUhr = 0, letzterBau = -1e9;
  function erneuern(grund) {
    if (!ctx) return;
    if (document.hidden) { defekt = true; return; } // nicht im Hintergrund losspielen
    const alt = ctx, stueck = aktiv;
    ctx = null; aktiv = null; defekt = false; letzterBau = performance.now(); letzterTipp = 0;
    if (stueck) stueck.stopp();
    try { alt.close().catch(() => {}); } catch (_) { /* schon zu */ }
    try { const l = JSON.parse(localStorage.getItem('hbProtokoll') || '[]'); l.push([new Date().toISOString().slice(11, 19), 'klang-neu', grund || '', alt.state]); localStorage.setItem('hbProtokoll', JSON.stringify(l.slice(-60))); } catch (_) { /* egal */ }
    if (aufbauen()) { anwerfen(); musikPruefen(); }
  }
  // „suspended“ und (Chrome ab 136) „interrupted“: beides wieder anwerfen
  function anwerfen() { if (ctx.state !== 'running') { try { ctx.resume().catch(() => {}); } catch (_) { /* egal */ } } }
  // Kurz nach einer Berührung nachsehen, ob der Ausgang wirklich läuft: Zustand „running“ und die Uhr geht voran
  function nachsehen() {
    if (pruefUhr) return;
    const c = ctx, t = c.currentTime;
    pruefUhr = setTimeout(() => {
      pruefUhr = 0;
      if (c !== ctx || document.hidden || performance.now() - letzterBau < 5000) return;
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; // Browser erlaubt noch keinen Ton
      if (c.state !== 'running') erneuern('steht'); else if (c.currentTime === t) erneuern('uhr');
    }, 700);
  }
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) { wegSeit = Date.now(); ctx.suspend().catch(() => {}); }
    else if (defekt || Date.now() - wegSeit > 10000) erneuern('zurück'); else anwerfen();
  });
  // Hall: Rauschen mit abklingender Hüllkurve, je Kanal eigenes Rauschen
  function hallImpuls(sek) {
    const n = Math.floor(ctx.sampleRate * sek), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
    return b;
  }
  let rauschPuffer = null;
  function rauschen() {
    if (rauschPuffer) return rauschPuffer;
    const n = ctx.sampleRate * 4, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0; // „rosa“ Rauschen (weicher als weißes)
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b0 = .997 * b0 + w * .029; b1 = .985 * b1 + w * .032; b2 = .95 * b2 + w * .048; d[i] = (b0 + b1 + b2 + w * .02) * .9; }
    return (rauschPuffer = b);
  }
  function lautAnwenden() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tonBus.gain.setTargetAtTime(e.tonLaut * 0.9, t, 0.05);
    musikBus.gain.setTargetAtTime(e.musikLaut * 5, t, 0.3);
    duckGain.gain.setTargetAtTime(geduckt ? 0.3 : 1, t, 0.4);
  }
  // Erst nach einer Berührung darf Ton erklingen (Browser-Regel)
  function wecken() {
    if (!aufbauen()) return false;
    if (defekt) erneuern('fehler');
    anwerfen(); nachsehen();
    musikPruefen();
    return true;
  }

  // ---------- Bausteine ----------
  // Ein Ton mit Hüllkurve: art (sine/triangle/…), Frequenz, Start, Anschlag, Abklingen, Lautstärke, Ziel
  function note({ f, t, a = 0.005, d = 0.3, g = 0.3, typ = 'sine', ziel, welle, gleit, halten = 0 }) {
    const o = ctx.createOscillator(), v = ctx.createGain();
    if (welle) o.setPeriodicWave(welle); else o.type = typ;
    o.frequency.setValueAtTime(f, t);
    if (gleit) o.frequency.exponentialRampToValueAtTime(gleit, t + a + d * 0.6);
    v.gain.setValueAtTime(0.0001, t);
    v.gain.exponentialRampToValueAtTime(g, t + a);
    if (halten) v.gain.setValueAtTime(g, t + a + halten);
    v.gain.exponentialRampToValueAtTime(0.0001, t + a + halten + d);
    o.connect(v); v.connect(ziel);
    o.start(t); o.stop(t + a + halten + d + 0.05);
    return v;
  }
  function rauschStoss({ t, d = 0.03, g = 0.3, filter = 'bandpass', f = 2000, q = 1, ziel }) {
    const s = ctx.createBufferSource(); s.buffer = rauschen(); s.playbackRate.value = 1 + Math.random() * 0.5;
    const fl = ctx.createBiquadFilter(); fl.type = filter; fl.frequency.value = f; fl.Q.value = q;
    const v = ctx.createGain(); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(fl); fl.connect(v); v.connect(ziel);
    s.start(t, Math.random() * 3); s.stop(t + d + 0.05);
  }
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const streu = (x, p = 0.03) => x * (1 + (Math.random() * 2 - 1) * p); // kleine Abweichung, damit es nicht ermüdet

  // ---------- Tippgeräusche ----------
  const TIPP = {
    holz(t, z) { note({ f: streu(190), t, a: 0.002, d: 0.06, g: 0.35, typ: 'sine', ziel: z, gleit: 120 }); rauschStoss({ t, d: 0.025, g: 0.25, f: streu(1700, .08), q: 3, ziel: z }); },
    tropfen(t, z) { const f = streu(700, .08); note({ f, t, a: 0.002, d: 0.09, g: 0.3, ziel: z, gleit: f * 2.1 }); },
    glas(t, z) { const f = streu(1568, .02); note({ f, t, a: 0.002, d: 0.35, g: 0.12, ziel: z }); note({ f: f * 2.41, t, a: 0.002, d: 0.18, g: 0.04, ziel: z }); },
    feder(t, z) { rauschStoss({ t, d: 0.022, g: 0.9, filter: 'bandpass', f: streu(3800, .1), q: 0.8, ziel: z }); }
  };
  let letzterTipp = 0;
  function tipp(art) {
    const a = art || e.ton; if (a === 'aus' || !TIPP[a]) return;
    if (!wecken()) return;
    const t = ctx.currentTime; if (t - letzterTipp < 0.04) return; letzterTipp = t;
    TIPP[a](t + 0.001, tonBus);
  }
  // Ereignisse: sanft, in der Klangfarbe des gewählten Tippgeräuschs (bei „aus“ still)
  function ereignis(was) {
    if (e.ton === 'aus' || !wecken()) return;
    const t = ctx.currentTime + 0.02, z = tonBus;
    const glocke = (m, dt, g = 0.12, d = 0.9) => { note({ f: mtof(m), t: t + dt, a: 0.004, d, g, ziel: z }); note({ f: mtof(m) * 2, t: t + dt, a: 0.004, d: d * 0.5, g: g * 0.25, ziel: z }); };
    if (was === 'erfolg') { [72, 76, 79, 84].forEach((m, i) => glocke(m, i * 0.11, 0.1)); }
    else if (was === 'stern') { glocke(88, 0, 0.07, 0.6); }
    else if (was === 'fehler') { note({ f: mtof(57), t, a: 0.01, d: 0.25, g: 0.14, typ: 'triangle', ziel: z }); note({ f: mtof(53), t: t + 0.12, a: 0.01, d: 0.35, g: 0.12, typ: 'triangle', ziel: z }); }
  }


  // ---------- Spielgeräusche (Wunderstube) † ----------
  // Leise, kurze Klänge; Tonhöhe steigt bei Ketten und Serien (wie in bekannten Legespielen üblich).
  const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28];
  const SPIEL = {
    treffer(t, z, n) { const m = 72 + PENTA[Math.min(n, PENTA.length - 1)]; note({ f: mtof(m), t, a: 0.003, d: 0.32, g: 0.11, ziel: z }); note({ f: mtof(m + 12), t: t + 0.02, a: 0.003, d: 0.16, g: 0.035, ziel: z }); },
    kette(t, z, n) { for (let i = 0; i < Math.min(n, 7); i++) SPIEL.treffer(t + i * 0.045, z, i); },
    verschmelzen(t, z, n) {
      const m = 64 + PENTA[Math.min(n * 2, PENTA.length - 1)];
      note({ f: mtof(m - 12), t, a: 0.01, d: 0.18, g: 0.12, typ: 'triangle', ziel: z, gleit: mtof(m) });
      [0, 4, 7, 12].forEach((k, i) => note({ f: mtof(m + k), t: t + 0.12 + i * 0.05, a: 0.003, d: 0.45, g: 0.07, ziel: z }));
    },
    plopp(t, z) { note({ f: streu(330), t, a: 0.002, d: 0.08, g: 0.22, ziel: z, gleit: 180 }); rauschStoss({ t, d: 0.02, g: 0.08, f: 1200, q: 2, ziel: z }); },
    einrasten(t, z) { note({ f: streu(220), t, a: 0.002, d: 0.05, g: 0.28, ziel: z, gleit: 140 }); rauschStoss({ t, d: 0.03, g: 0.22, f: streu(1500, .1), q: 4, ziel: z }); },
    schieben(t, z) { rauschStoss({ t, d: 0.16, g: 0.18, filter: 'lowpass', f: 700, q: 0.7, ziel: z }); note({ f: 160, t: t + 0.12, a: 0.002, d: 0.05, g: 0.18, ziel: z, gleit: 110 }); },
    drehen(t, z) { rauschStoss({ t, d: 0.03, g: 0.3, f: streu(2600, .1), q: 5, ziel: z }); note({ f: streu(520), t, a: 0.002, d: 0.05, g: 0.06, ziel: z }); },
    giessen(t, z, n) { const k = Math.max(1, Math.min(n, 4)); for (let i = 0; i < k * 3; i++) { const f = streu(380 + i * 35, .1); note({ f, t: t + i * 0.055, a: 0.004, d: 0.07, g: 0.09, ziel: z, gleit: f * 1.6 }); } },
    wasser(t, z) { for (let i = 0; i < 3; i++) { const f = streu(600 + i * 140, .08); note({ f, t: t + i * 0.07, a: 0.002, d: 0.09, g: 0.12, ziel: z, gleit: f * 2 }); } },
    licht(t, z) { [84, 91].forEach((m, i) => note({ f: mtof(m), t: t + i * 0.06, a: 0.004, d: 0.5, g: 0.05, ziel: z })); },
    funkeln(t, z) { for (let i = 0; i < 6; i++) note({ f: mtof(84 + PENTA[Math.floor(Math.random() * 6)]), t: t + i * 0.04, a: 0.002, d: 0.25, g: 0.04, ziel: z }); },
    reihe(t, z, n) { const k = 3 + Math.min(n, 4); for (let i = 0; i < k; i++) note({ f: mtof(67 + PENTA[i]), t: t + i * 0.05, a: 0.003, d: 0.35, g: 0.08, ziel: z }); },
    fertig(t, z) { [79, 84, 88].forEach((m, i) => note({ f: mtof(m), t: t + i * 0.07, a: 0.003, d: 0.6, g: 0.07, ziel: z })); },
    nein(t, z) { note({ f: 196, t, a: 0.005, d: 0.12, g: 0.1, typ: 'triangle', ziel: z }); note({ f: 175, t: t + 0.08, a: 0.005, d: 0.16, g: 0.09, typ: 'triangle', ziel: z }); },
    zurueck(t, z) { note({ f: 440, t, a: 0.004, d: 0.12, g: 0.07, ziel: z, gleit: 300 }); }
  };
  function spiel(art, n = 0) {
    if (e.ton === 'aus' || !SPIEL[art] || !wecken()) return;
    SPIEL[art](ctx.currentTime + 0.005, tonBus, n);
  }

  // ---------- Musik ----------
  // Jedes Stück: starten(ausgang) → { stopp() }; plant mit Vorlauf über einen Takt-Zeitgeber.
  function planer(schritt, intervall = 0.25, vorlauf = 1.2) {
    const c = ctx; let naechste = ctx.currentTime + 0.1, an = true;
    const id = setInterval(() => { if (c !== ctx) clearInterval(id); if (!an || c !== ctx) return; while (naechste < ctx.currentTime + vorlauf) naechste = schritt(naechste); }, intervall * 1000);
    return () => { an = false; clearInterval(id); };
  }
  const wahl = arr => arr[Math.floor(Math.random() * arr.length)];

  function tiefsee(aus, h) {
    // Akkordflächen (D-dorisch), dazu Wellenrauschen und ferne Glocken
    const AKK = [[50, 57, 64, 65], [46, 53, 57, 62], [41, 60, 64, 67], [45, 52, 55, 60], [43, 50, 57, 62], [46, 53, 60, 64]];
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 850; lp.Q.value = 0.4;
    const trocken = ctx.createGain(); trocken.gain.value = 0.55; lp.connect(trocken); trocken.connect(aus);
    const nass = ctx.createGain(); nass.gain.value = 0.6; lp.connect(nass); nass.connect(h);
    // Wellen: Rauschen, langsam an- und abschwellend
    const w = ctx.createBufferSource(); w.buffer = rauschen(); w.loop = true;
    const wf = ctx.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 420;
    const wg = ctx.createGain(); wg.gain.value = 0.05;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.085; const lfoG = ctx.createGain(); lfoG.gain.value = 0.04;
    const lfo2 = ctx.createOscillator(); lfo2.frequency.value = 0.05; const lfo2G = ctx.createGain(); lfo2G.gain.value = 180;
    lfo.connect(lfoG); lfoG.connect(wg.gain); lfo2.connect(lfo2G); lfo2G.connect(wf.frequency);
    w.connect(wf); wf.connect(wg); wg.connect(aus); wg.connect(h);
    w.start(); lfo.start(); lfo2.start();
    let i = 0, glockeBei = 0;
    const stopp = planer(t => {
      const akk = AKK[i++ % AKK.length], dauer = 11;
      for (const m of akk) for (const verst of [-6, 6]) {
        const o = ctx.createOscillator(), v = ctx.createGain(); o.type = 'triangle';
        o.frequency.value = mtof(m); o.detune.value = verst + Math.random() * 3;
        v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.045, t + 4); v.gain.setValueAtTime(0.045, t + dauer - 1);
        v.gain.exponentialRampToValueAtTime(0.0001, t + dauer + 4);
        o.connect(v); v.connect(lp); o.start(t); o.stop(t + dauer + 4.1);
      }
      // 1–3 ferne Glocken je Akkord, aus der Tonleiter D F G A C
      const n = 1 + Math.floor(Math.random() * 3);
      for (let k = 0; k < n; k++) {
        const tg = t + 1 + Math.random() * (dauer - 2); if (tg < glockeBei) continue; glockeBei = tg + 2;
        const m = wahl([74, 77, 79, 81, 84, 86]);
        note({ f: mtof(m), t: tg, a: 0.01, d: 4, g: 0.05, ziel: h }); note({ f: mtof(m) * 2.76, t: tg, a: 0.01, d: 1.5, g: 0.012, ziel: h });
        note({ f: mtof(m), t: tg, a: 0.01, d: 2, g: 0.018, ziel: aus });
      }
      // selten Luftblasen
      if (Math.random() < 0.35) { const tb = t + Math.random() * dauer; for (let k = 0; k < 3; k++) { const f = 500 + Math.random() * 500; note({ f, t: tb + k * 0.09, a: 0.003, d: 0.07, g: 0.02, ziel: aus, gleit: f * 1.8 }); } }
      return t + dauer;
    }, 0.5, 2);
    return { stopp() { stopp(); try { w.stop(ctx.currentTime + 4); lfo.stop(ctx.currentTime + 4); lfo2.stop(ctx.currentTime + 4); } catch (_) {} } };
  }

  // Gezupfte Saite: Sägezahn durch sich schließenden Tiefpass
  function zupf(f, t, g, ziel, d = 1.4) {
    const o = ctx.createOscillator(), fl = ctx.createBiquadFilter(), v = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = (Math.random() - 0.5) * 6;
    fl.type = 'lowpass'; fl.Q.value = 0.8;
    fl.frequency.setValueAtTime(Math.min(4000, f * 8), t); fl.frequency.exponentialRampToValueAtTime(Math.max(200, f * 1.2), t + 0.35);
    v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g, t + 0.004); v.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(fl); fl.connect(v); v.connect(ziel); o.start(t); o.stop(t + d + 0.05);
  }
  // Gehaltener Blaston mit leichtem Vibrato (Mundharmonika, Fiedel, Ziehharmonika)
  function blasen(f, t, dauer, g, ziel, welle) {
    const o = ctx.createOscillator(), v = ctx.createGain(), vib = ctx.createOscillator(), vg = ctx.createGain();
    o.setPeriodicWave(welle); o.frequency.value = f;
    vib.frequency.value = 4.5 + Math.random(); vg.gain.value = f * 0.005; vib.connect(vg); vg.connect(o.frequency);
    v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g, t + 0.08);
    v.gain.setValueAtTime(g * 0.85, t + Math.max(0.1, dauer - 0.1)); v.gain.exponentialRampToValueAtTime(0.0001, t + dauer + 0.25);
    o.connect(v); v.connect(ziel); o.start(t); vib.start(t); o.stop(t + dauer + 0.3); vib.stop(t + dauer + 0.3);
  }
  const welle = (...obert) => ctx.createPeriodicWave(new Float32Array([0, ...obert]), new Float32Array(obert.length + 1));
  function ausgaenge(aus, h, grenze, trocken, nass) {
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = grenze; lp.Q.value = 0.5;
    const tr = ctx.createGain(); tr.gain.value = trocken; lp.connect(tr); tr.connect(aus);
    const na = ctx.createGain(); na.gain.value = nass; lp.connect(na); na.connect(h);
    return lp;
  }
  // Rauschen, langsam an- und abschwellend (Wellen oder Wind); gibt die Quellen zum Anhalten zurück
  function rauschFlaeche(ziele, { typ = 'lowpass', f = 420, q = 0.7, g = 0.05, tiefe = 0.04, tempo = 0.085, fTiefe = 180, fTempo = 0.05 }) {
    const w = ctx.createBufferSource(); w.buffer = rauschen(); w.loop = true;
    const wf = ctx.createBiquadFilter(); wf.type = typ; wf.frequency.value = f; wf.Q.value = q;
    const wg = ctx.createGain(); wg.gain.value = g;
    const l1 = ctx.createOscillator(); l1.frequency.value = tempo; const l1g = ctx.createGain(); l1g.gain.value = tiefe;
    const l2 = ctx.createOscillator(); l2.frequency.value = fTempo; const l2g = ctx.createGain(); l2g.gain.value = fTiefe;
    l1.connect(l1g); l1g.connect(wg.gain); l2.connect(l2g); l2g.connect(wf.frequency);
    w.connect(wf); wf.connect(wg); ziele.forEach(z => wg.connect(z));
    w.start(); l1.start(); l2.start();
    return [w, l1, l2];
  }
  const anhalten = quellen => { try { quellen.forEach(q => q.stop(ctx.currentTime + 4)); } catch (_) {} };

  function praerie(aus, h) {
    // Western-Walzer in G-Dur: Gitarre (Bass im Wechsel Grundton/Quinte, zwei Anschläge), jeder zweite Durchgang mit Mundharmonika
    const mund = welle(1, 0.7, 0.5, 0.35, 0.2, 0.12, 0.06);
    const AKK = { G: [[43, 38], [55, 59, 62, 67]], C: [[48, 43], [55, 60, 64, 67]], D: [[38, 45], [54, 57, 62, 66]] };
    const FOLGE = 'G G C G G G D D G G C C G D G G'.split(' ');
    const MEL = [[[67, 2], [71, 1]], [[74, 3]], [[72, 1], [71, 1], [69, 1]], [[67, 3]], [[71, 2], [74, 1]], [[76, 2], [74, 1]], [[74, 1], [72, 1], [69, 1]], [[69, 3]],
      [[67, 2], [71, 1]], [[74, 3]], [[76, 2], [79, 1]], [[76, 3]], [[74, 2], [71, 1]], [[69, 2], [72, 1]], [[71, 1], [69, 1], [67, 1]], [[67, 3]]];
    const lp = ausgaenge(aus, h, 2400, 0.8, 0.35);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 0.6; bp.connect(lp);
    const viertel = 60 / 84;
    let takt = 0, schlag = 0, durchgang = 0;
    const stopp = planer(t => {
      const akk = AKK[FOLGE[takt]];
      if (schlag === 0) {
        zupf(mtof(akk[0][takt % 2]), t, 0.12, lp, 2);
        if (durchgang % 2 === 1) { let tm = t; for (const [m, d] of MEL[takt]) { blasen(mtof(m), tm + Math.random() * 0.02, d * viertel * 0.92, 0.05, bp, mund); tm += d * viertel; } }
      } else akk[1].forEach((m, k) => zupf(mtof(m), t + k * 0.018, 0.035, lp, 1.1));
      if (++schlag === 3) { schlag = 0; if (++takt === FOLGE.length) { takt = 0; durchgang++; } }
      return t + viertel;
    }, 0.25, 1.2);
    return { stopp };
  }

  function seemann(aus, h) {
    // Seemannslied im Wiegeschritt (6/8, d-Moll): Bass, Ziehharmonika, leises Stampfen, Wellen; jeder zweite Durchgang mit Fiedel
    const fiedel = welle(1, 0.5, 0.33, 0.25, 0.2, 0.16, 0.12, 0.09), zieh = welle(1, 0.6, 0.4, 0.3, 0.15, 0.1);
    const AKK = { Dm: [38, [62, 65, 69]], C: [36, [60, 64, 67]], Am: [45, [60, 64, 69]] };
    const FOLGE = 'Dm Dm C C Dm Dm Am Dm'.split(' ');
    const MEL = [[[69, 2], [74, 1], [74, 2], [76, 1]], [[77, 2], [76, 1], [74, 2], [69, 1]], [[67, 2], [72, 1], [72, 2], [74, 1]], [[76, 3], [72, 3]],
      [[69, 2], [74, 1], [74, 2], [76, 1]], [[77, 2], [79, 1], [81, 2], [77, 1]], [[76, 2], [74, 1], [72, 2], [69, 1]], [[74, 6]]];
    const lp = ausgaenge(aus, h, 1800, 0.7, 0.45);
    const wellen = rauschFlaeche([aus, h], { f: 380, g: 0.035, tiefe: 0.025, tempo: 0.12 });
    const achtel = 0.24;
    let takt = 0, pos = 0, durchgang = 0;
    const stopp = planer(t => {
      const [bass, akk] = AKK[FOLGE[takt]];
      if (pos === 0 || pos === 3) {
        note({ f: 90, t, a: 0.003, d: 0.18, g: pos ? 0.05 : 0.08, ziel: aus, gleit: 50 }); // Stampfen auf den Planken
        note({ f: mtof(pos ? bass + 7 : bass), t, a: 0.01, d: 1.2, g: 0.07, typ: 'triangle', ziel: lp });
      }
      if (pos === 1 || pos === 4) akk.forEach(m => blasen(mtof(m), t, achtel * 1.6, 0.016, lp, zieh));
      if (pos === 0 && durchgang % 2 === 1) { let tm = t; for (const [m, d] of MEL[takt]) { blasen(mtof(m), tm, d * achtel * 0.9, 0.03, lp, fiedel); tm += d * achtel; } }
      if (++pos === 6) { pos = 0; if (++takt === FOLGE.length) { takt = 0; durchgang++; } }
      return t + achtel;
    }, 0.2, 1);
    return { stopp() { stopp(); anhalten(wellen); } };
  }

  function nebel(aus, h) {
    // Gruselig, aber ruhig: Wind, schwebender tiefer Ton, dunkle Flächen (a-Moll mit E-Dur), verstimmte Spieluhr, selten eine tiefe Glocke
    const AKK = [[45, [57, 60, 64]], [41, [57, 60, 65]], [38, [57, 62, 65]], [40, [56, 59, 64]]];
    const TON = [69, 71, 72, 74, 76, 77, 80, 81];
    const lp = ausgaenge(aus, h, 700, 0.5, 0.8);
    const wind = rauschFlaeche([aus, h], { typ: 'bandpass', f: 520, q: 5, g: 0.06, tiefe: 0.05, tempo: 0.07, fTiefe: 300, fTempo: 0.031 });
    const d1 = ctx.createOscillator(), d2 = ctx.createOscillator(), dg = ctx.createGain();
    d1.frequency.value = 55; d2.frequency.value = 55.35; dg.gain.value = 0.035; d1.connect(dg); d2.connect(dg); dg.connect(lp); d1.start(); d2.start();
    let i = 0;
    const stopp = planer(t => {
      const [b, akk] = AKK[i++ % AKK.length], dauer = 12;
      note({ f: mtof(b), t, a: 3, halten: dauer - 4, d: 4, g: 0.04, ziel: lp });
      for (const m of akk) for (const verst of [-8, 8]) {
        const o = ctx.createOscillator(), v = ctx.createGain(); o.type = 'triangle'; o.frequency.value = mtof(m); o.detune.value = verst;
        v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.03, t + 4); v.gain.setValueAtTime(0.03, t + dauer - 1);
        v.gain.exponentialRampToValueAtTime(0.0001, t + dauer + 4); o.connect(v); v.connect(lp); o.start(t); o.stop(t + dauer + 4.1);
      }
      if (Math.random() < 0.7) { // Spieluhr, leicht zu tief und absinkend
        let p = Math.floor(Math.random() * 5);
        const n = 3 + Math.floor(Math.random() * 3);
        for (let k = 0; k < n; k++) {
          p = Math.max(0, Math.min(TON.length - 1, p + wahl([-2, -1, -1, 1, 2])));
          const f = mtof(TON[p]) * (1 - 0.004 * k - Math.random() * 0.004), tk = t + 2 + k * (0.8 + Math.random() * 0.5);
          note({ f, t: tk, a: 0.003, d: 2.2, g: 0.04, ziel: h, gleit: f * 0.993 }); note({ f: f * 2.01, t: tk, a: 0.002, d: 0.5, g: 0.01, ziel: h });
          note({ f, t: tk, a: 0.003, d: 1, g: 0.02, ziel: aus });
        }
      }
      if (i % 3 === 0) { const tg = t + 6; [[1, 6, 0.04], [2.76, 3, 0.012], [5.4, 1.5, 0.005]].forEach(([x, d, g]) => note({ f: 98 * x, t: tg, a: 0.01, d, g, ziel: h })); }
      return t + dauer;
    }, 0.5, 2);
    return { stopp() { stopp(); anhalten([...wind, d1, d2]); } };
  }

  function spieluhr(aus, h) {
    // Spieluhr: pentatonische Melodie in Phrasen, leiser Bass, viel Raum
    const TON = [60, 62, 64, 67, 69, 72, 74, 76, 79];
    const BASS = [[48, 55], [45, 52], [41, 48], [43, 50]];
    const tr = ctx.createGain(); tr.gain.value = 1; tr.connect(aus); const na = ctx.createGain(); na.gain.value = 0.5; na.connect(h);
    const z = ctx.createGain(); z.connect(tr); z.connect(na);
    const achtel = 60 / 66 / 2;
    let pos = 4, takt = 0, schritt = 0, pause = 0;
    const stopp = planer(t => {
      if (schritt % 8 === 0) { // neuer Takt: Bass
        const b = BASS[takt++ % BASS.length];
        b.forEach(m => note({ f: mtof(m), t, a: 0.01, d: 2.4, g: 0.05, typ: 'sine', ziel: z }));
      }
      if (pause > 0) pause--;
      else if (Math.random() < 0.7) {
        pos = Math.max(0, Math.min(TON.length - 1, pos + wahl([-2, -1, -1, 1, 1, 2, 0])));
        const f = mtof(TON[pos]);
        note({ f, t, a: 0.003, d: 1.6, g: 0.07, ziel: z }); note({ f: f * 4, t, a: 0.002, d: 0.25, g: 0.012, ziel: z }); note({ f: f * 2.01, t, a: 0.002, d: 0.6, g: 0.02, ziel: z });
        if (Math.random() < 0.08) pause = 6 + Math.floor(Math.random() * 6); // Phrasenende
      }
      schritt++;
      return t + achtel * (Math.random() < 0.15 ? 2 : 1);
    }, 0.2, 1);
    return { stopp };
  }
  // ---------- Stücke aus der App Wohlzeit ----------
  // Gemeinsam: Grundton 60, vier Akkorde zu je 16 Achteln, dazu eine wandernde Melodie aus der Fünftonleiter; starke Zeiten treffen einen Akkordton.
  const WZ = { grund: 60, akk: [[0, 4, 7, 11], [-3, 0, 4, 7], [-7, -3, 0, 4], [-5, -1, 2, 5]], leiter: [0, 2, 4, 7, 9, 12, 14, 16, 19, 21] };
  function wohlzeit(bpm, spielen) {
    let b = 0, mi = 5; const achtel = 30 / bpm;
    const melodie = (akk, stark) => {
      mi = Math.max(0, Math.min(WZ.leiter.length - 1, mi + wahl([-2, -1, -1, 1, 1, 2]))); const n = WZ.leiter[mi];
      return WZ.grund + (stark ? akk.flatMap(k => [k, k + 12]).reduce((a, k) => (Math.abs(k - n) < Math.abs(a - n) ? k : a)) : n);
    };
    return { stopp: planer(t => { spielen(b, t, achtel * 2, WZ.akk[Math.floor(b / 16) % 4], melodie); b++; return t + achtel; }, 0.2, 1.2) };
  }
  // Ton aus Teiltönen [Vielfaches, Anteil, Dauer]
  const klangTon = (m, t, g, teile, ziel, a = 0.005) => teile.forEach(([x, k, d]) => note({ f: mtof(m) * x, t, a, d, g: g * k, ziel }));
  function flaeche(m, t, dauer, g, ziel, an = 1.8) {
    for (const [typ, verst] of [['sine', -3], ['triangle', 6]]) {
      const o = ctx.createOscillator(), v = ctx.createGain(); o.type = typ; o.frequency.value = mtof(m); o.detune.value = verst;
      v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + an); v.gain.setValueAtTime(g, Math.max(t + an + 0.05, t + dauer - 2.6)); v.gain.linearRampToValueAtTime(0, t + dauer);
      o.connect(v); v.connect(ziel); o.start(t); o.stop(t + dauer + 0.1);
    }
  }
  const E_PIANO = d => [[1, 1, d], [2, 0.35, d * 0.35], [3.01, 0.12, d * 0.12]];
  const bass = (m, t, d, g, ziel) => note({ f: mtof(m), t, a: 0.015, d, g, typ: 'triangle', ziel });
  const trommel = (t, g, ziel) => note({ f: 115, t, a: 0.003, d: 0.28, g, ziel, gleit: 45 });
  const besen = (t, g, ziel) => rauschStoss({ t, d: 0.16, g, f: 1800, q: 0.8, ziel });
  const becken = (t, g, ziel) => rauschStoss({ t, d: 0.05, g, filter: 'highpass', f: 6500, ziel });

  function klavier(aus, h) {
    const z = ausgaenge(aus, h, 2600, 1, 0.35), T = [[1, 1, 2.8], [2, 0.45, 1.6], [3, 0.18, 0.9], [4.01, 0.08, 0.6]], MUSTER = [0, 2, 1, 3, 4, 3, 2, 1];
    return wohlzeit(56, (b, t, viertel, akk, melodie) => {
      const s = b % 16, g = WZ.grund, lagen = [g + akk[0] - 12, g + akk[1] - 12, g + akk[2] - 12, g + akk[3] - 12, g + akk[1]], ts = t + Math.random() * 0.012;
      if (s === 0) { klangTon(g - 24 + akk[0], t, 0.07, T, z); klangTon(g - 12 + akk[0], t + 0.02, 0.04, T, z); }
      if (s === 8) klangTon(g - 17 + akk[0], t, 0.045, T, z);
      klangTon(lagen[MUSTER[b % 8]], ts, 0.034, T, z);
      if (b % 4 === 0 && Math.random() < 0.57) klangTon(melodie(akk, true), t + 0.01, 0.05, T, z);
    });
  }
  function abend(aus, h) {
    const z = ausgaenge(aus, h, 2200, 0.8, 0.5);
    return wohlzeit(60, (b, t, viertel, akk, melodie) => {
      if (b % 16 === 0) { const d = viertel * 8 + 2.6; akk.forEach((n, k) => flaeche(WZ.grund - 12 + n, t, d, k ? 0.017 : 0.025, z)); flaeche(WZ.grund - 24 + akk[0], t, viertel * 7, 0.03, z, 0.6); }
      const stark = b % 4 === 0;
      if (Math.random() < (stark ? 0.6 : 0.18)) klangTon(melodie(akk, stark), t, stark ? 0.06 : 0.042, [[1, 1, 1.5], [2, 0.25, 0.6]], z, 0.01);
    });
  }
  function takt(aus, h) {
    const z = ausgaenge(aus, h, 2400, 1, 0.25), tr = ctx.createGain(); tr.gain.value = 0.55; tr.connect(aus);
    return wohlzeit(66, (b, t0, viertel, akk, melodie) => {
      const s = b % 8, t = t0 + (b % 2 ? viertel * 0.09 : 0), g = WZ.grund;
      if (s === 0) { akk.forEach(n => klangTon(g - 12 + n, t, b % 16 ? 0.035 : 0.045, E_PIANO(viertel * 3.6), z)); bass(g - 24 + akk[0], t, viertel * 1.6, 0.09, z); }
      if (s === 5 && Math.random() < 0.5) akk.slice(1).forEach(n => klangTon(g - 12 + n, t, 0.022, E_PIANO(viertel * 0.9), z));
      if (s === 6) bass(g - 24 + akk[0] + wahl([7, 12]), t, viertel * 0.8, 0.06, z);
      if (s === 0 || (s === 5 && Math.random() < 0.6)) trommel(t, 0.2, tr);
      if (s === 2 || s === 6) besen(t, 0.12, tr);
      becken(t, s === 7 ? 0.05 : 0.03, tr);
      if (b % 4 === 2 && Math.random() < 0.35) klangTon(melodie(akk, false), t, 0.035, E_PIANO(viertel * 1.2), z);
    });
  }
  function blues(aus, h) {
    // Zwölf Takte in A: wandernder Bass, Orgel auf 2 und 4, sparsame Einwürfe aus der Bluestonleiter
    const z = ausgaenge(aus, h, 2200, 1, 0.3), tr = ctx.createGain(); tr.gain.value = 0.5; tr.connect(aus);
    const mund = welle(1, 0.6, 0.4, 0.25, 0.12), STUFE = [0, 0, 0, 0, 5, 5, 0, 0, 7, 5, 0, 7], LAUF = [0, 4, 7, 9, 10, 9, 7, 4], TON = [0, 3, 5, 6, 7, 10, 12, 15]; let i = 3, still = 0;
    return wohlzeit(70, (b, t0, viertel) => {
      const s = b % 8, m = 57 + STUFE[Math.floor(b / 8) % 12], t = t0 + (b % 2 ? viertel / 6 : 0);
      bass(m - 24 + LAUF[s], t, viertel * 0.5, 0.11, z);
      if (s === 0 || s === 4) trommel(t, 0.14, tr); if (s === 2 || s === 6) { besen(t, 0.08, tr); [4, 10, 14].forEach(n => klangTon(m - 12 + n, t, 0.022, [[1, 1, viertel * 0.8], [2, 0.5, viertel * 0.7], [3, 0.25, viertel * 0.5]], z, 0.03)); }
      becken(t, b % 2 ? 0.02 : 0.035, tr);
      if (still > 0) still--; else if (b % 2 === 0 && Math.random() < 0.35) { i = Math.max(0, Math.min(TON.length - 1, i + wahl([-2, -1, 1, 2]))); blasen(mtof(57 + TON[i]), t, viertel * wahl([0.8, 1.6]), 0.022, z, mund); if (Math.random() < 0.25) still = 8; }
    });
  }
  function schalen(aus, h) {
    const z = ausgaenge(aus, h, 3000, 0.7, 0.5), T = [[1, 1, 9], [2.76, 0.42, 6], [5.4, 0.18, 3.8], [8.93, 0.07, 2.2]];
    return wohlzeit(40, (b, t, viertel) => {
      if (b % 32 === 0) { flaeche(38, t, viertel * 16 + 4, 0.02, z, 4); flaeche(45, t, viertel * 16 + 4, 0.013, z, 4); }
      if (b % 10 === 0 || (b % 10 === 5 && Math.random() < 0.25)) { const m = wahl([50, 57, 62, 45]); klangTon(m, t, 0.045, T, z, 0.03); klangTon(m + 0.07, t, 0.027, T, z, 0.03); }
    });
  }
  const STUECK = { tiefsee, praerie, seemann, nebel, spieluhr, klavier, abend, takt, blues, schalen };

  function sollStueck() {
    if (e.musik !== 'ort') return STUECK[e.musik] || e.musik === 'aus' ? e.musik : 'tiefsee'; // alte Wahl „salon“ → Tiefsee
    if (ort === 'geschichte' && BUCH_STUECK[ortBuch]) return BUCH_STUECK[ortBuch];
    if (ort === 'spiel') return SPIEL_STUECK[ortBuch] || ORT_STUECK.wunderstube;
    return ORT_STUECK[ort] || 'tiefsee';
  }
  function musikPruefen() {
    if (!ctx) return;
    const soll = sollStueck();
    if (aktiv && aktiv.id === soll) return;
    if (aktiv) { // ausblenden
      const alt = aktiv; aktiv = null; const t = ctx.currentTime;
      alt.gains.forEach(x => x.gain.setTargetAtTime(0.0001, t, 0.8));
      setTimeout(() => { alt.stopp(); setTimeout(() => alt.gains.forEach(x => x.disconnect()), 7000); }, 3000);
    }
    if (soll === 'aus' || !STUECK[soll]) return;
    // Blende für das Stück: direkter Anteil (g) und Hallanteil (gh) werden gemeinsam ein- und ausgeblendet
    const PEGEL = { tiefsee: 0.45, praerie: 1.2, seemann: 1, nebel: 0.5, spieluhr: 1.1, klavier: 0.8, abend: 0.5, takt: 0.9, blues: 0.8 }; // gemessen angeglichen (RMS ≈ 0,03–0,04 bei Standardlautstärke)
    const blende = () => { const x = ctx.createGain(); x.gain.setValueAtTime(0.0001, ctx.currentTime); x.gain.setTargetAtTime(PEGEL[soll] || 1, ctx.currentTime + 0.2, 1.2); return x; };
    const g = blende(), gh = blende(); g.connect(musikBus); gh.connect(hall);
    const s = STUECK[soll](g, gh);
    aktiv = { id: soll, gains: [g, gh], stopp: s.stopp };
  }

  window.Klang = {
    TOENE, STUECKE,
    tipp, ereignis, spiel,
    probe(art) { tipp(art); },
    ort(o, buch) { ort = o; ortBuch = buch || null; musikPruefen(); },
    einstellen(neu) { Object.assign(e, neu); lautAnwenden(); musikPruefen(); },
    ducken(an) { geduckt = !!an; lautAnwenden(); },
    wecken, erneuern,
    // Testhilfe: Pegel am Ausgang messen (Spitze und RMS über ms Millisekunden)
    _messen(ms = 3000) {
      if (!aufbauen()) return Promise.resolve(null);
      const an = ctx.createAnalyser(), m = master; an.fftSize = 2048; m.connect(an);
      const buf = new Float32Array(an.fftSize); let spitze = 0, summe = 0, n = 0;
      return new Promise(ok => {
        const id = setInterval(() => { an.getFloatTimeDomainData(buf); for (const x of buf) { spitze = Math.max(spitze, Math.abs(x)); summe += x * x; n++; } }, 40);
        setTimeout(() => { clearInterval(id); m.disconnect(an); ok({ spitze, rms: Math.sqrt(summe / Math.max(1, n)) }); }, ms);
      });
    },
    _zustand: () => ({ ctx: ctx && ctx.state, stueck: aktiv && aktiv.id, ...e, ort })
  };
})();
