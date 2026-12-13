/* Klang – Tippgeräusche und ruhige Hintergrundmusik, vollständig im Browser erzeugt (Web Audio, keine Audiodateien).
   Alle Klänge und Stücke sind Eigenentwürfe ohne Buchgrundlage †. Bezug „Salon“: Kapitän Nemo spielt im Salon die Orgel
   (Bd. 1, Kap. 11 „Orgel-Piano“; Bd. 2: „melancholische Töne seiner Orgel … nur bei Nacht“) – das Stück selbst ist erfunden.
   Öffentlich: Klang.tipp(), Klang.ereignis('erfolg'|'fehler'|'stern'), Klang.spiel(art, n) für Spielgeräusche, Klang.ort('start'|'geschichte'|'wunderstube'),
   Klang.einstellen({ ton, tonLaut, musik, musikLaut }), Klang.ducken(an), Klang.probe(ton), Klang.TOENE, Klang.STUECKE. */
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
    ['ort', 'Passend zum Ort', 'Geschichte: Tiefsee · Wunderstube: Spieluhr · Start: Salon'],
    ['tiefsee', 'Tiefsee', 'Wellen, weite Klangflächen, ferne Glocken'],
    ['salon', 'Salon der Nautilus', 'leise Orgelakkorde, wie Nemo sie nachts spielt'],
    ['spieluhr', 'Spieluhr', 'neutral, sanft, verspielt'],
    ['aus', 'Aus', 'keine Musik']
  ];
  const ORT_STUECK = { start: 'salon', geschichte: 'tiefsee', wunderstube: 'spieluhr' };

  let ctx = null, master, tonBus, musikBus, hall, duckGain;
  const e = { ton: 'holz', tonLaut: 0.6, musik: 'ort', musikLaut: 0.35 };
  let ort = 'start', aktiv = null; // aktiv: { id, stopp() }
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
    hall = ctx.createConvolver(); hall.buffer = hallImpuls(3.2); hall.connect(musikBus);
    lautAnwenden();
    document.addEventListener('visibilitychange', () => {
      if (!ctx) return;
      if (document.hidden) ctx.suspend(); else ctx.resume();
    });
    return true;
  }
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
    if (ctx.state === 'suspended') ctx.resume();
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
    let naechste = ctx.currentTime + 0.1, an = true;
    const id = setInterval(() => { if (!an) return; while (naechste < ctx.currentTime + vorlauf) naechste = schritt(naechste); }, intervall * 1000);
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

  function salon(aus, h) {
    // Leiser Orgelchoral in F-Dur, vierstimmig gesetzt, langsam; zwei Folgen im Wechsel
    const orgel = ctx.createPeriodicWave(new Float32Array([0, 1, 0.45, 0.22, 0.12, 0.05, 0.03]), new Float32Array(7));
    const FOLGEN = [
      [[41, 60, 65, 69], [38, 57, 62, 65], [46, 58, 62, 65], [48, 55, 60, 64], [45, 57, 60, 64], [46, 53, 62, 65], [43, 55, 58, 62], [48, 55, 58, 64], [41, 57, 60, 65]],
      [[41, 57, 60, 65], [45, 57, 60, 64], [46, 58, 62, 65], [43, 58, 62, 67], [48, 55, 60, 64], [50, 57, 62, 65], [46, 58, 62, 65], [48, 55, 58, 64], [41, 53, 60, 69]]
    ];
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500;
    const trem = ctx.createGain(); trem.gain.value = 1; const tl = ctx.createOscillator(); tl.frequency.value = 4.6; const tlg = ctx.createGain(); tlg.gain.value = 0.05;
    tl.connect(tlg); tlg.connect(trem.gain); tl.start();
    lp.connect(trem); const tr = ctx.createGain(); tr.gain.value = 0.5; trem.connect(tr); tr.connect(aus); const na = ctx.createGain(); na.gain.value = 0.7; trem.connect(na); na.connect(h);
    let f = 0, s = 0, folge = FOLGEN[0];
    const stopp = planer(t => {
      if (s >= folge.length) { s = 0; f++; folge = FOLGEN[f % 2]; return t + 6; } // Atempause zwischen den Folgen
      const akk = folge[s++], d = s === folge.length ? 9 : 5.5;
      akk.forEach((m, k) => note({ f: mtof(m), t, a: 0.6, halten: d - 1.2, d: 1.8, g: k === 0 ? 0.05 : 0.04, welle: orgel, ziel: lp }));
      return t + d;
    }, 0.5, 2);
    return { stopp() { stopp(); try { tl.stop(ctx.currentTime + 3); } catch (_) {} } };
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
  const STUECK = { tiefsee, salon, spieluhr };

  function sollStueck() { return e.musik === 'ort' ? ORT_STUECK[ort] || 'salon' : e.musik; }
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
    const PEGEL = { tiefsee: 0.45, salon: 1, spieluhr: 1.1 }; // gemessen angeglichen (RMS ≈ 0,03–0,04 bei Standardlautstärke)
    const blende = () => { const x = ctx.createGain(); x.gain.setValueAtTime(0.0001, ctx.currentTime); x.gain.setTargetAtTime(PEGEL[soll] || 1, ctx.currentTime + 0.2, 1.2); return x; };
    const g = blende(), gh = blende(); g.connect(musikBus); gh.connect(hall);
    const s = STUECK[soll](g, gh);
    aktiv = { id: soll, gains: [g, gh], stopp: s.stopp };
  }

  window.Klang = {
    TOENE, STUECKE,
    tipp, ereignis, spiel,
    probe(art) { tipp(art); },
    ort(o) { ort = o; musikPruefen(); },
    einstellen(neu) { Object.assign(e, neu); lautAnwenden(); musikPruefen(); },
    ducken(an) { geduckt = !!an; lautAnwenden(); },
    wecken,
    // Testhilfe: Pegel am Ausgang messen (Spitze und RMS über ms Millisekunden)
    _messen(ms = 3000) {
      if (!aufbauen()) return Promise.resolve(null);
      const an = ctx.createAnalyser(); an.fftSize = 2048; master.connect(an);
      const buf = new Float32Array(an.fftSize); let spitze = 0, summe = 0, n = 0;
      return new Promise(ok => {
        const id = setInterval(() => { an.getFloatTimeDomainData(buf); for (const x of buf) { spitze = Math.max(spitze, Math.abs(x)); summe += x * x; n++; } }, 40);
        setTimeout(() => { clearInterval(id); master.disconnect(an); ok({ spitze, rms: Math.sqrt(summe / Math.max(1, n)) }); }, ms);
      });
    },
    _zustand: () => ({ ctx: ctx && ctx.state, stueck: aktiv && aktiv.id, ...e, ort })
  };
})();
