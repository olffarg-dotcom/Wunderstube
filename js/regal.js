/* Startseite „Meine Bibliothek“: ein altes Regal mit 5 Böden, auf denen der Leser seine Bücher und die Truhe
   (Wunderstube) frei aufstellt – stehend, liegend oder bis zu 3 liegend gestapelt (Florian 16.–18.12.2026).
   Gespeichert werden je Boden die Einträge und ihre Lage (stand.regal.x, Anteil der Bodenbreite, Florian 18.12.: frei
   hinstellen). Rücken die Bücher zu nah, schiebt das Spiel die Nachbarn beiseite: so berühren sich die Bücher nie. Langer Druck startet das Ordnen; dann ziehen = verschieben,
   antippen = drehen (stehend ↔ liegend). Daneben die Buchseite je Werk (Kurzfassung, Weiterlesen, Hörbücher, Kabinett).
   Regal- und Truhenbild: Gemini (bilder/regal/), Buchrücken als Vorlage je Autor. Lage der Böden in Anteilen des Bildes. */
(function () {
  'use strict';
  const { $, vibrieren } = Spiel.hilfen;
  const K = Spiel.konto;

  // Böden im Regalbild (Anteile der Bildhöhe): oben = Unterkante des Bretts darüber, boden = Standfläche
  // Standlinien am Bild gemessen (18.12.): oben sieht man nur die Vorderkante, unten mehr Bodenfläche → Bücher stehen jeweils mittig darauf
  // flach = Gemini-Regal (9:16) für Geräte ohne 3D; d3 = Florians Regal (ChatGPT, 2:3, 21.12.) mit 3D-Büchern davor
  const BILDER = {
    flach: { bild: 'bilder/regal/regal.webp', seiten: 9 / 16, innen: [0.065, 0.935],
      boeden: [[0.100, 0.238], [0.268, 0.408], [0.435, 0.579], [0.598, 0.746], [0.765, 0.918]] },
    // Standlinie = Oberkante der Bodenvorderkante (Bücher stehen bündig vorn), oben = Unterkante des Bodens darüber
    d3: { bild: 'bilder/regal/regal3d.webp', seiten: 2 / 3, innen: [0.118, 0.882], buchFaktor: 0.86,
      boeden: [[0.0646, 0.2107], [0.2276, 0.3707], [0.3876, 0.547], [0.563, 0.717], [0.733, 0.895]] }
  };
  let B = BILDER.flach;
  const LUECKE = 6, STAPEL_MAX = 3, TRUHE = 'truhe';
  // Buchart je Autor (Gemini-Rücken bilder/regal/ruecken_<name>.webp, 18.12.2026): Bild und Höhe (Anteil des Fachs)
  const BUCHART = {
    verne: { bild: 'verne', hoehe: 0.88 }, poe: { bild: 'poe', hoehe: 0.93 }, stevenson: { bild: 'stevenson', hoehe: 0.84 },
    may: { bild: 'may', hoehe: 0.9 }, wells: { bild: 'wells', hoehe: 0.86 }, lovecraft: { bild: 'lovecraft', hoehe: 0.78 },
    twain: { bild: 'twain', hoehe: 0.86 }, defoe: { bild: 'defoe', hoehe: 0.9 }, lasswitz: { bild: 'lasswitz', hoehe: 0.9 },
    austen: { bild: 'austen', hoehe: 0.84 }, bronte: { bild: 'bronte', hoehe: 0.88 },
    doyle: { bild: 'doyle', hoehe: 0.9 }, london: { bild: 'london', hoehe: 0.84 }, carroll: { bild: 'carroll', hoehe: 0.82 },
    ebronte: { bild: 'ebronte', hoehe: 0.86 }, stoker: { bild: 'stoker', hoehe: 0.88 }, mshelley: { bild: 'mshelley', hoehe: 0.87 },
    _: { bild: 'allgemein1', hoehe: 0.86 } // allgemein1–3: Vorlagen für eigene Bücher
  };
  const art = w => BUCHART[w.autorId] || BUCHART._;

  // ---------- Daten ----------
  const werke = () => (window.Buecher ? Buecher.alle() : []);
  // Zwei Regale (Florian 23.12.2026): 0 = Hauptregal (stand.regal), 1 = Archiv (stand.regalArchiv, gleicher Aufbau,
  // ohne Truhe). Neue Bücher kommen immer ins Hauptregal. Alle Funktionen unten arbeiten auf dem Regal `seite`.
  let seite = 0;
  const leer = () => ({ boeden: [[], [], [], [], []], liegend: {}, x: {} });
  const daten = k => (k ? K.stand().regalArchiv : K.stand().regal) || { boeden: [], liegend: {}, x: {} };
  function mitSeite(k, f) { const alt = seite; seite = k; try { return f(); } finally { seite = alt; } }
  function archivPruefen(ids) {
    const st = K.stand();
    let a = st.regalArchiv;
    if (!a || !Array.isArray(a.boeden) || a.boeden.length !== 5) a = st.regalArchiv = leer();
    a.liegend = a.liegend && typeof a.liegend === 'object' ? a.liegend : {};
    a.x = a.x && typeof a.x === 'object' ? a.x : {};
    const da = new Set();
    a.boeden = a.boeden.map(b => (Array.isArray(b) ? b : []).map(e => (Array.isArray(e) ? e : [e]).filter(id => id !== TRUHE && ids.has(id) && !da.has(id) && da.add(id))).filter(e => e.length));
    for (const k of Object.keys(a.x)) if (!da.has(k) || !(a.x[k] >= 0 && a.x[k] <= 1)) delete a.x[k];
    return da;
  }
  function regal() {
    const ids = new Set([...werke().map(w => w.id), TRUHE]), imArchiv = archivPruefen(ids);
    const r = mitSeite(0, () => hauptregal(ids, imArchiv));
    return seite ? K.stand().regalArchiv : r;
  }
  function hauptregal(ids, imArchiv) {
    const st = K.stand();
    let r = st.regal;
    if (!r || !Array.isArray(r.boeden) || r.boeden.length !== 5) r = st.regal = { boeden: [[], [], [], [], []], liegend: {}, x: {}, sortiert: false };
    if (r.sortiert === undefined) r.sortiert = true; // ältere Stände: ob der Leser geordnet hat, ist unbekannt → nichts umwerfen
    r.liegend = r.liegend || {};
    r.x = r.x && typeof r.x === 'object' ? r.x : {};
    // aufräumen: Unbekanntes raus, Doppeltes raus
    const da = new Set(imArchiv);
    r.boeden = r.boeden.map(b => (Array.isArray(b) ? b : []).map(e => (Array.isArray(e) ? e : [e]).filter(id => ids.has(id) && !da.has(id) && da.add(id))).filter(e => e.length));
    for (const k of Object.keys(r.x)) if (!da.has(k) || imArchiv.has(k) || !(r.x[k] >= 0 && r.x[k] <= 1)) delete r.x[k];
    const fehlt = [...ids].filter(id => !da.has(id));
    // Hat der Leser noch nie selbst geordnet, folgt das Regal immer der Grundordnung (auch neuen Fassungen davon;
    // Florian 22.12.2026: neue Bücher sahen oben „reingequetscht“ aus); sonst kommt jedes neue Buch in die größte Lücke.
    if (!r.sortiert && (fehlt.length || r.grund !== GRUND)) grundordnung(r);
    else if (fehlt.length) {
      const gruppen = new Map();
      for (const id of fehlt) { const w = Buecher.get(id), k = w ? w.autorId : id; gruppen.set(k, [...(gruppen.get(k) || []), id]); }
      for (const ids of gruppen.values()) einstellen(r, ids);
    }
    return r;
  }
  // Neue Bücher eines Autors zusammen in die größte Lücke (zwischen den Einträgen oder am Rand) eines Bodens,
  // links angelehnt an das Buch davor; passt die Gruppe nirgends am Stück, Buch für Buch
  // Bücher ins andere Regal stellen (Buchseite oder im Ordnen-Modus an den Bildschirmrand ziehen)
  function umstellen(ids, nach) {
    if (ids.includes(TRUHE)) { Spiel.meldung('Die Truhe bleibt im Hauptregal'); return false; }
    regal();
    for (const k of [0, 1]) {
      const r = daten(k);
      r.boeden = r.boeden.map(b => b.map(e => e.filter(id => !ids.includes(id))).filter(e => e.length));
      ids.forEach(id => { delete r.x[id]; delete r.liegend[id]; });
    }
    mitSeite(nach, () => einstellen(daten(nach), ids));
    K.speichern(); return true;
  }
  const imArchiv = id => archivIds().has(id);
  function wechseln(k, richtung) {
    if (k === seite) return;
    seite = k; start();
    const rh = document.querySelector('.bibliothek .regal-rahmen');
    if (rh && document.documentElement.dataset.bewegung !== 'wenig') rh.classList.add(richtung || (k ? 'von-rechts' : 'von-links'));
  }

  let voll = false;
  function einstellen(r, ids) {
    const W = nutzBreite(), g = LUECKE * skala();
    let best = null;
    r.boeden.forEach((b, n) => {
      if (!ids.every((id, i) => passt(b.concat(ids.slice(0, i).map(x => [x])), [id], n))) return;
      const gw = ids.reduce((a, id) => a + breiteVon([id], n), 0) + g * (ids.length - 1), it = lage(b, n);
      for (let i = 0; i <= it.length; i++) {
        const von = i ? it[i - 1].x + it[i - 1].w + g : 0, bis = i < it.length ? it[i].x - g : W;
        if (bis - von >= gw && (!best || bis - von > best.platz)) best = { n, platz: bis - von, x: von };
      }
    });
    if (!best) {
      if (ids.length > 1) return ids.forEach(id => einstellen(r, [id]));
      const n = r.boeden.reduce((m, b, k) => (b.length < r.boeden[m].length ? k : m), 0);
      r.boeden[n].push([ids[0]]); lage(r.boeden[n], n);
      if (!seite) voll = true; // Hinweis beim nächsten Zeichnen: Platz schaffen mit dem Archiv
      return;
    }
    let x = best.x;
    for (const id of ids) { r.boeden[best.n].push([id]); r.x[id] = Math.round(x / W * 10000) / 10000; x += breiteVon([id], best.n) + g; }
    lage(r.boeden[best.n], best.n);
  }
  // Grundordnung (Florian 23.12.2026): nach Genre, darin nach Autor; die ersten drei Lovecraft-Bücher liegen als
  // Stapel (damit man sieht, dass das geht); die Truhe steht unten rechts. Die Genres verteilen sich so auf die 5 Böden,
  // dass der vollste Boden möglichst wenig voll ist; ein Autor bleibt zusammen, solange er auf einen Boden passt.
  const GENRES = ['sf', 'abenteuer', 'krimi', 'grusel', 'klassiker'];
  const GENRE_FEST = { frankenstein: 'grusel' };
  function genreVon(w) {
    if (GENRE_FEST[w.id]) return GENRE_FEST[w.id];
    const g = w.genre || '';
    return /science|weltraum/i.test(g) ? 'sf' : /krimi|detektiv|rätsel/i.test(g) ? 'krimi' : /grusel|schauer/i.test(g) ? 'grusel'
      : /abenteuer|märchen/i.test(g) ? 'abenteuer' : 'klassiker';
  }
  const STAPEL_BEISPIEL = 'lovecraft';
  const archivIds = () => new Set(daten(1).boeden.flat(2));
  function anfang() {
    const imArchiv = archivIds(), ws = werke().filter(w => !imArchiv.has(w.id)), g = LUECKE * skala(), N = 5;
    const liegend = {};
    // Reihenfolge: Genre, dann Autor in der Reihenfolge des Verzeichnisses, dann Werk
    const autorRang = new Map(); ws.forEach(w => { if (!autorRang.has(w.autorId)) autorRang.set(w.autorId, autorRang.size); });
    const sortiert = ws.map((w, i) => ({ w, i, g: GENRES.indexOf(genreVon(w)) }))
      .sort((a, b) => a.g - b.g || autorRang.get(a.w.autorId) - autorRang.get(b.w.autorId) || a.i - b.i);
    const gruppen = [];
    for (const { w, g: gi } of sortiert) {
      const l = gruppen[gruppen.length - 1];
      if (l && l.autor === w.autorId && l.genre === gi) l.eintraege.push([w.id]); else gruppen.push({ autor: w.autorId, genre: gi, eintraege: [[w.id]] });
    }
    const st = gruppen.find(gr => gr.autor === STAPEL_BEISPIEL && gr.eintraege.length >= 3);
    if (st) {
      const stapel = st.eintraege.splice(0, STAPEL_MAX).map(e => e[0]);
      if (stapel.reduce((a, id) => a + dicke(id), 0) <= Math.min(...[0, 1, 2, 3, 4].map(fachHoehe)) - 2) st.eintraege.unshift(stapel);
      else st.eintraege.unshift(...stapel.map(id => [id]));
    }
    const breite = e => breiteVon(e, 2) + g;
    const W = innenBreite() - 4, truheW = breiteVon([TRUHE], 4) + g;
    const teile = gruppen.flatMap(gr => (gr.eintraege.reduce((a, e) => a + breite(e), 0) <= W ? [gr.eintraege] : gr.eintraege.map(e => [e])));
    const bw = teile.map(t => t.reduce((a, e) => a + breite(e), 0));
    // dp[k][i]: kleinste größte Belegung, wenn die ersten i Teile auf k Böden stehen (Teile bleiben in Reihenfolge);
    // auf dem untersten Boden steht zusätzlich die Truhe
    const M = teile.length, dp = [], wahl = [];
    const summe = (i, j) => bw.slice(i, j).reduce((a, x) => a + x, 0);
    for (let k = 0; k <= N; k++) { dp.push(Array(M + 1).fill(Infinity)); wahl.push(Array(M + 1).fill(0)); }
    dp[0][0] = 0;
    for (let k = 1; k <= N; k++) for (let i = 0; i <= M; i++) for (let j = 0; j <= i; j++) {
      const v = Math.max(dp[k - 1][j], summe(j, i) + (k === N ? truheW : 0));
      if (v < dp[k][i]) { dp[k][i] = v; wahl[k][i] = j; }
    }
    let b = [[], [], [], [], []];
    for (let k = N, i = M; k > 0; k--) { const j = wahl[k][i]; for (let t = j; t < i; t++) b[k - 1].push(...teile[t]); i = j; }
    // Am schönsten: jedes Genre auf seinem eigenen Boden – wenn es höchstens 5 Genres gibt und jedes auf seinen Boden passt
    const jeGenre = GENRES.map((_, gi) => gruppen.filter(gr => gr.genre === gi).flatMap(gr => gr.eintraege)).filter(l => l.length);
    if (jeGenre.length <= N) {
      const versuch = [[], [], [], [], []]; jeGenre.forEach((l, k) => { versuch[k] = l; });
      if (versuch.every((l, k) => l.reduce((a, e) => a + breite(e), 0) + (k === N - 1 ? truheW : 0) <= W + g)) b = versuch;
    }
    b[4].push([TRUHE]);
    return { boeden: b, liegend };
  }
  // Regal in die Grundordnung bringen (Neuinstallation, „Alle Bücher neu verteilen“, nie selbst geordnet)
  const GRUND = 2; // Fassung der Grundordnung: steigt sie, folgen nie selbst geordnete Regale von selbst
  function grundordnung(r) { const a = anfang(); r.boeden = a.boeden; r.liegend = a.liegend; r.x = { [TRUHE]: 1 }; r.grund = GRUND; }


  // ---------- Maße (in px des aktuellen Regals) ----------
  let mass = { breite: 390, hoehe: 693 };
  const fachHoehe = n => (B.boeden[n][1] - B.boeden[n][0]) * mass.hoehe;
  const innenBreite = () => (B.innen[1] - B.innen[0]) * mass.breite;
  // Buchmaße wachsen mit dem Regal; gemessen an der ungestreckten Höhe, damit ein in die Länge gezogenes Regal
  // (hohe Handys) nicht dickere Bücher bekommt, als in die Breite passen
  const skala = () => (B.boeden[2][1] - B.boeden[2][0]) * Math.min(mass.hoehe, mass.breite / B.seiten) / 100;
  // Dicke nach Umfang; schmal genug, dass die Bücher wie Bücher aussehen (Florian 21.12.: Autor nicht mehr auf dem Rücken)
  function dicke(id) { const w = Buecher.get(id); return Math.round((27 + Math.min(9, (w ? w.levels.length : 20) / 6)) * skala()); }
  const TRUHE_B = 120, TRUHE_SEITEN = 251 / 184; // Truhenbild auf die Truhe zugeschnitten (steht so auf dem Boden)
  function hoehe(id, n) { const w = Buecher.get(id); return Math.round(fachHoehe(n) * (w ? art(w).hoehe : 0.86) * (B.buchFaktor || 1)); }
  // Breite eines Eintrags auf dem Boden: stehend = Dicke, liegend/Stapel = Höhe des längsten Buchs, Truhe fest
  function breiteVon(e, n) {
    const r = daten(seite);
    if (e[0] === TRUHE) return Math.round(TRUHE_B * skala());
    if (e.length > 1 || r.liegend[e[0]]) return Math.max(...e.map(id => hoehe(id, n)));
    return dicke(e[0]);
  }
  function hoeheVon(e, n) {
    const r = daten(seite);
    if (e[0] === TRUHE) return Math.round(TRUHE_B * skala() / TRUHE_SEITEN);
    if (e.length > 1 || r.liegend[e[0]]) return e.reduce((a, id) => a + dicke(id), 0);
    return hoehe(e[0], n);
  }
  function passt(boden, neu, n, ohne) {
    const liste = boden.filter(e => e !== ohne).concat(neu ? [neu] : []);
    const b = liste.reduce((a, e) => a + breiteVon(e, n), 0) + LUECKE * skala() * Math.max(0, liste.length - 1);
    const h = liste.every(e => hoeheVon(e, n) <= fachHoehe(n) - 2);
    return b <= innenBreite() - 4 && h;
  }

  // Lage der Einträge auf einem Boden (px ab linker Innenkante). Gewünschte Lage aus stand.regal.x (sonst dicht nach
  // dem Vorgänger); dann so wenig wie möglich schieben, dass nichts überlappt und alles im Fach bleibt. `fest` (gerade
  // abgelegt) behält seinen Platz, die Nachbarn weichen aus. Ordnet den Boden nach der Lage und speichert sie zurück.
  const nutzBreite = () => innenBreite() - 6;
  function lage(boden, n, fest) {
    const r = daten(seite), W = nutzBreite(), g = LUECKE * skala();
    let weiter = 0;
    const it = boden.map(e => {
      const w = breiteVon(e, n), x = r.x[e[0]] != null ? r.x[e[0]] * W : weiter;
      weiter = x + w + g; return { e, w, x };
    });
    it.sort((a, b) => a.x - b.x || (a.e === fest ? -1 : b.e === fest ? 1 : 0));
    const f = it.findIndex(t => t.e === fest);
    if (f >= 0) {
      it[f].x = Math.max(0, Math.min(W - it[f].w, it[f].x));
      for (let i = f - 1; i >= 0; i--) it[i].x = Math.min(it[i].x, it[i + 1].x - it[i].w - g);
      for (let i = f + 1; i < it.length; i++) it[i].x = Math.max(it[i].x, it[i - 1].x + it[i - 1].w + g);
    }
    it.forEach((t, i) => { t.x = Math.max(t.x, i ? it[i - 1].x + it[i - 1].w + g : 0); });
    for (let i = it.length - 1; i >= 0; i--) t2(i);
    function t2(i) { it[i].x = Math.min(it[i].x, i < it.length - 1 ? it[i + 1].x - it[i].w - g : W - it[i].w); }
    boden.splice(0, boden.length, ...it.map(t => t.e));
    it.forEach(t => { r.x[t.e[0]] = Math.round(Math.max(0, t.x) / W * 10000) / 10000; });
    return it;
  }

  // ---------- Fortschritt ----------
  const fortschritt = id => K.fortschritt(id);
  const begonnen = id => (Buecher.get(id) || { levels: [] }).levels.some(l => (K.stand().sterne[l.id] || 0) > 0);

  // ---------- 3D (js/regal3d.mjs, three.js) ----------
  let R3 = null, r3Zustand = '';   // '' = noch nicht versucht, 'laedt', 'da', 'fehler'
  const will3d = () => !(window.Einst && Einst.wert('regal3d') === false) && r3Zustand !== 'fehler' && !!window.WebGL2RenderingContext;
  function laden3d() {
    if (r3Zustand) return;
    r3Zustand = 'laedt';
    import('./regal3d.mjs').then(m => {
      if (!m.moeglich()) throw new Error('kein WebGL2');
      R3 = m; r3Zustand = 'da';
    }).catch(() => { r3Zustand = 'fehler'; }).then(() => { if (document.querySelector('.schirm.bibliothek')) start(); });
  }
  function zeichnen3d() { const b = document.querySelector('.bibliothek .regal-bild.regal3d'); if (b && R3) R3.zeichnen(b); }

  // ---------- Darstellung ----------
  let ordnen = false;
  function start() {
    if (window.Klang) Klang.ort('start');
    if (window.Zeitvertreib && Zeitvertreib._anhalten) Zeitvertreib._anhalten();
    const st = K.stand();
    const schirm = $('div', { class: 'schirm bibliothek' + (ordnen ? ' ordnen' : '') });
    const kopf = $('div', { class: 'bib-kopf' },
      $('div', { class: 'bib-zeile' },
        $('h1', { text: 'Meine Bibliothek' }),
        ordnen ? $('button', { class: 'haupt bib-fertig', text: 'Fertig', onclick: () => { ordnen = false; start(); } })
          : $('button', { 'aria-label': 'Einstellungen', class: 'zahnrad', text: '⚙', onclick: () => Menue.einstellungen(start) })),
      ordnen ? $('div', { class: 'bib-hilfe' },
        $('p', { text: `Ziehen zum Verschieben · Antippen zum Hinlegen oder Aufstellen · Liegende Bücher lassen sich stapeln · An den Bildschirmrand ziehen: ${seite ? 'zurück ins Regal' : 'ins Archiv'}` }),
        seite ? null : $('button', { class: 'link bib-neu', text: '↺ Grundordnung (nach Genre und Autor)', onclick: () => {
          const r = regal(); grundordnung(r); r.sortiert = false; K.speichern(); start();
        } }))
        : neuling(st) ? fangHierAn() : $('div', { class: 'bib-knoepfe' }, weiterlesenKnopf(st), weiterhoerenKnopf(st)));
    const d3 = will3d();
    if (d3) laden3d();
    B = d3 ? BILDER.d3 : BILDER.flach;
    const bild = $('div', { class: 'regal-bild' + (d3 && R3 ? ' regal3d' : '') + (seite ? ' archiv' : ''), role: 'list', 'aria-label': seite ? 'Archiv' : 'Bücherregal',
      style: `background-image:url(${B.bild})` });
    const rahmen = $('div', { class: 'regal-rahmen' }, bild);
    schirm.append(kopf, rahmen, $('div', { class: 'bib-fuss' },
      $('span', { class: 'bib-punkte' }, [0, 1].map(k => $('button', { class: 'bib-punkt' + (k === seite ? ' an' : ''),
        'aria-label': k ? 'Archiv' : 'Hauptregal', 'aria-current': k === seite ? 'true' : null, onclick: () => wechseln(k) }))),
      $('button', { class: 'link', text: 'ⓘ Über das Spiel', onclick: () => Menue.ueber(start) }),
      $('button', { class: 'link', text: '✉ Rückmeldung', onclick: () => Menue.rueckmeldung('Bibliothek') })));
    Spiel.zeige(schirm);
    // Größe: so groß wie möglich, ohne zu scrollen (Bild 9:16)
    const verfuegbar = schirm.clientHeight - kopf.offsetHeight - schirm.querySelector('.bib-fuss').offsetHeight - 6;
    const breite = Math.min(schirm.clientWidth, Math.round(verfuegbar * B.seiten));
    // Hohe Handys: freien Platz unten nutzen und das Regal bis 15 % in die Höhe ziehen (Florian 21.12.2026)
    mass = { breite, hoehe: Math.max(Math.round(breite / B.seiten), Math.min(Math.floor(verfuegbar), Math.round(breite / B.seiten * 1.15))) };
    bild.style.width = rahmen.style.width = breite + 'px'; bild.style.height = rahmen.style.height = mass.hoehe + 'px';
    const r = regal(); // erst jetzt: Einsortieren neuer Bücher rechnet mit den Maßen dieses Regals
    if (seite) {
      bild.append($('div', { class: 'archiv-schild', text: 'Archiv' }));
      if (!r.boeden.some(b => b.length)) bild.append($('p', { class: 'archiv-leer', text: 'Hier stehen die Bücher, die du ins Archiv stellst. Auf der Buchseite: „Ins Archiv stellen“.' }));
    }
    if (voll && !seite) { voll = false; setTimeout(() => Spiel.meldung('Das Regal ist voll. Stell Bücher ins Archiv, dann ist wieder Platz.'), 300); }
    bild.style.setProperty('--rs', skala().toFixed(3)); // Schrift auf den Rücken wächst mit dem Regal
    r.boeden.forEach((b, n) => bild.append(bodenEl(b, n)));
    einpassen(bild);
    if (d3 && R3) { R3.zeichnen(bild, B); R3.wackeln(ordnen && !(document.documentElement.dataset.bewegung === 'wenig')); }
    if (!ordnen) zoombar(rahmen, bild, dx => wechseln(dx < 0 ? 1 : 0, dx < 0 ? 'von-rechts' : 'von-links'));
    if (window.Menue && Menue.fremdsprachig()) Menue.englischerHinweis();
    else if (!st.eingefuehrt && window.Menue) Menue.einfuehrung();
  }
  // ---------- Regal mit zwei Fingern vergrößern (Florian 21.12.2026: Titel auf dem Handy lesen) ----------
  // Bleibt vergrößert; mit einem Finger verschieben; „Ganzes Regal“ oder Zusammenziehen setzt zurück.
  // Nicht im Ordnen-Modus (Ziehen rechnet mit Bildschirmpunkten). Die Seite selbst zoomt nicht (viewport user-scalable=no).
  let zoomGeste = false; // während einer Zwei-Finger-Geste: Bücher nicht öffnen, kein langer Druck
  function zoombar(rahmen, bild, wischen) {
    const W = rahmen.clientWidth, H = rahmen.clientHeight;
    let z = { s: 1, x: 0, y: 0 }, an = null;
    const zurueck = $('button', { class: 'regal-zoom-zurueck', hidden: true, text: '⤢ Ganzes Regal', onclick: () => setzen({ s: 1, x: 0, y: 0 }, true) });
    rahmen.append(zurueck);
    const klemmen = q => ({ s: q.s, x: Math.min(0, Math.max(W - W * q.s, q.x)), y: Math.min(0, Math.max(H - H * q.s, q.y)) });
    function setzen(q, fertig) {
      z = klemmen(q);
      bild.style.transform = z.s > 1 ? `translate(${z.x}px, ${z.y}px) scale(${z.s})` : '';
      zurueck.hidden = z.s <= 1;
      rahmen.classList.toggle('gezoomt', z.s > 1);
      if (fertig && R3 && bild.classList.contains('regal3d') && R3.schaerfe) R3.schaerfe(z.s);
    }
    const punkt = t => { const r = rahmen.getBoundingClientRect(); return { x: t.clientX - r.left, y: t.clientY - r.top }; };
    const lage2 = ts => { const a = punkt(ts[0]), b = punkt(ts[1]); return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, m: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } }; };
    rahmen.addEventListener('touchstart', ev => {
      if (ev.target === zurueck) return;
      if (ev.touches.length >= 2) { zoomGeste = true; const l = lage2(ev.touches); an = { art: 2, z: { ...z }, ...l }; ev.preventDefault(); }
      else if (z.s > 1) an = { art: 1, z: { ...z }, p: punkt(ev.touches[0]) };
      else an = { art: 'w', p: punkt(ev.touches[0]) }; // ungezoomt: seitlich wischen wechselt das Regal
    }, { passive: false });
    rahmen.addEventListener('touchmove', ev => {
      if (!an) return;
      if (an.art === 'w') { an.q = punkt(ev.touches[0]); return; }
      if (an.art === 2 && ev.touches.length >= 2) {
        const l = lage2(ev.touches), s = Math.max(1, Math.min(4, an.z.s * l.d / an.d));
        const px = (an.m.x - an.z.x) / an.z.s, py = (an.m.y - an.z.y) / an.z.s; // Bildpunkt unter der Anfangsmitte
        setzen({ s, x: l.m.x - px * s, y: l.m.y - py * s });
      } else if (an.art === 1 && ev.touches.length === 1) {
        const p = punkt(ev.touches[0]);
        setzen({ s: z.s, x: an.z.x + p.x - an.p.x, y: an.z.y + p.y - an.p.y });
      } else return;
      ev.preventDefault();
    }, { passive: false });
    const ende = ev => {
      if (ev.touches.length) { if (an && an.art === 2 && ev.touches.length === 1) an = { art: 1, z: { ...z }, p: punkt(ev.touches[0]), pinch: true }; return; }
      if (an && (an.art === 2 || an.pinch)) setzen(z.s < 1.08 ? { s: 1, x: 0, y: 0 } : z, true);
      if (an && an.art === 'w' && an.q && wischen) {
        const dx = an.q.x - an.p.x, dy = an.q.y - an.p.y;
        if (Math.abs(dx) > 60 && Math.abs(dx) > 1.6 * Math.abs(dy)) { an = null; setTimeout(() => wischen(dx), 0); return; }
      }
      an = null; setTimeout(() => { zoomGeste = false; }, 0);
    };
    rahmen.addEventListener('touchend', ende);
    rahmen.addEventListener('touchcancel', ende);
  }

  // Titel, die nicht aufs Schild passen, in kleinen Schritten verkleinern, notfalls trennen (kleine Handys, 360 px)
  function einpassen(bild) {
    for (const t of bild.querySelectorAll('.r-titel')) {
      const sch = t.parentNode, voll = () => sch.scrollHeight > sch.clientHeight + 1 || sch.scrollWidth > sch.clientWidth + 1;
      const anfangs = parseFloat(getComputedStyle(t).fontSize);
      const kleiner = grenze => { let fs = anfangs; t.style.fontSize = ''; while (fs > grenze && voll()) { fs -= 0.5; t.style.fontSize = fs + 'px'; } };
      kleiner(7.5);
      if (voll()) { t.classList.add('trennen'); kleiner(6); } // erst wenn es sonst zu klein würde: Silbentrennung
    }
  }

  function bodenEl(boden, n) {
    const el = $('div', { class: 'boden', 'data-boden': n, style: `left:${B.innen[0] * 100}%;width:${(B.innen[1] - B.innen[0]) * 100}%;top:${B.boeden[n][0] * 100}%;height:${(B.boeden[n][1] - B.boeden[n][0]) * 100}%` });
    lage(boden, n).forEach((t, i) => { const x = eintragEl(t.e, n, i); x.style.left = (3 + t.x) + 'px'; el.append(x); });
    return el;
  }
  function eintragEl(e, n, i) {
    const r = daten(seite);
    let el;
    if (e[0] === TRUHE) {
      el = $('button', { class: 'regal-truhe', 'aria-label': 'Die Wunderstube öffnen', style: `width:${breiteVon(e, n)}px` },
        $('img', { src: 'bilder/regal/truhe.webp', alt: '', draggable: 'false' }));
    } else if (e.length > 1 || r.liegend[e[0]]) {
      el = $('div', { class: 'stapel', style: `width:${breiteVon(e, n)}px` }, e.map(id => buchEl(id, n, true)));
    } else el = buchEl(e[0], n, false);
    el.classList.add('eintrag'); el.dataset.boden = n; el.dataset.pos = i;
    bedienung(el, e, n, i);
    return el;
  }
  function buchEl(id, n, liegend) {
    const w = Buecher.get(id), a = art(w), d = dicke(id), h = hoehe(id, n), p = fortschritt(id);
    const etikett = p >= 100 ? '✓' : begonnen(id) ? `${Math.max(1, p)} %` : '';
    const el = $('button', { class: 'regal-buch' + (liegend ? ' liegend' : '') + (etikett ? ' mit-etikett' : ''), role: 'listitem', 'data-id': id,
      'aria-label': `${w.titel} von ${w.autor}${etikett ? ', ' + (p >= 100 ? 'durchgespielt' : etikett + ' gelesen') : ''}`,
      style: liegend ? `width:${h}px;height:${d}px` : `width:${d}px;height:${h}px` },
      $('span', { class: 'ruecken', style: `background-image:url(bilder/regal/ruecken_${a.bild}.webp);${liegend ? `width:${d}px;height:${h}px` : ''}` }),
      $('span', { class: 'r-schild' }, $('span', { class: 'r-titel', text: w.kurztitel || w.titel })),
      etikett ? $('span', { class: 'r-etikett' + (p >= 100 ? ' fertig' : ''), text: etikett }) : null);
    return el;
  }

  function klickSchlucken() {
    const weg = e => { e.preventDefault(); e.stopPropagation(); };
    document.addEventListener('click', weg, true);
    setTimeout(() => document.removeEventListener('click', weg, true), 450);
  }
  // ---------- Bedienung: Tippen öffnet, langer Druck ordnet, Ziehen verschiebt ----------
  function randZeigen(an) {
    let m = document.querySelector('.regal-randziel');
    if (!an) { if (m) m.remove(); return; }
    if (!m) document.body.append($('div', { class: 'regal-randziel', text: seite ? '↩ Zurück ins Regal' : '🗄 Ins Archiv' }));
  }
  function bedienung(el, e, n, i) {
    let start = null, timer = null, geist = null, ziel = null, lang = false, griff = 0, rand = false;
    const oeffnen = ev => {
      // Geöffnet wird schon beim Loslassen (pointerup). Der Klick, den der Browser danach an derselben Stelle auslöst,
      // träfe sonst den neuen Schirm, z. B. eine Spielkachel der Wunderstube (Florian 22.12.2026: „springt ins letzte Spiel“).
      if (ev && ev.type === 'pointerup') klickSchlucken();
      const b = ev && ev.target.closest && ev.target.closest('.regal-buch');
      if (e[0] === TRUHE) { if (window.Zeitvertreib) Zeitvertreib.sammlung(); return; }
      buchseite(b ? b.dataset.id : e[0]);
    };
    el.addEventListener('contextmenu', ev => ev.preventDefault());
    el.addEventListener('pointerdown', ev => {
      start = { x: ev.clientX, y: ev.clientY, ziel: ev.target }; lang = false;
      try { el.setPointerCapture(ev.pointerId); } catch (_) {}
      if (!ordnen) timer = setTimeout(() => { if (zoomGeste) return; lang = true; ordnen = true; vibrieren(40); start = null; Spiel.konto.speichern(); startNeu(); }, 520);
    });
    el.addEventListener('pointermove', ev => {
      if (!start) return;
      const weit = Math.hypot(ev.clientX - start.x, ev.clientY - start.y);
      if (!ordnen) { if (weit > 10) { clearTimeout(timer); start = null; } return; }
      if (!geist && weit > 8) {
        const r = el.getBoundingClientRect();
        geist = el.cloneNode(true); geist.classList.add('regal-geist'); griff = start.x - r.left;
        Object.assign(geist.style, { width: r.width + 'px', height: r.height + 'px' }); document.body.append(geist);
        el.classList.add('wird-gezogen'); zeichnen3d();
      }
      if (geist) {
        geist.style.left = (ev.clientX - griff) + 'px'; geist.style.top = (ev.clientY - geist.offsetHeight / 2) + 'px';
        // ganz an den Bildschirmrand gezogen: ins andere Regal (Archiv ↔ Hauptregal)
        rand = e[0] !== TRUHE && (ev.clientX < 28 || ev.clientX > window.innerWidth - 28);
        randZeigen(rand);
        ziel = rand ? null : zielBestimmen(ev.clientX - griff, ev.clientX, ev.clientY, e); zielZeigen(ziel, e);
      }
    });
    const ende = (ev, abbruch) => {
      clearTimeout(timer);
      if (lang) { lang = false; return; }
      if (!start) return;
      const s = start; start = null;
      if (geist) {
        geist.remove(); geist = null; el.classList.remove('wird-gezogen'); zielZeigen(null); randZeigen(false);
        if (!abbruch && rand) { const nach = seite ? 0 : 1; if (umstellen(e.slice(), nach)) Spiel.meldung(nach ? 'Ins Archiv gestellt' : 'Zurück im Regal'); rand = false; return startNeu(); }
        if (!abbruch && ziel) ablegen(e, n, ziel); else zeichnen3d(); ziel = null; return;
      }
      if (abbruch || zoomGeste) return;
      if (ordnen) drehen(e, n, s.ziel); else oeffnen({ type: ev.type, target: s.ziel }); // Ziel vom Antippen: pointerup trifft wegen setPointerCapture den Stapel
    };
    el.addEventListener('pointerup', ev => ende(ev, false));
    el.addEventListener('pointercancel', ev => ende(ev, true));
    // Tastatur (auch ohne Ziehen): Enter öffnet bzw. dreht; im Ordnen-Modus Pfeile ← → verschieben, ↑ ↓ wechseln den Boden
    el.addEventListener('keydown', ev => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); if (ordnen) drehen(e, n, ev.target); else oeffnen(ev); return; }
      if (!ordnen) return;
      const schritt = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[ev.key];
      if (schritt) { ev.preventDefault(); verschieben(e, n, schritt); }
    });
  }
  const startNeu = () => start();

  // Ziel: Boden unter dem Finger und die Stelle, an der der linke Rand des gezogenen Eintrags liegt –
  // oder ein liegender Stapel zum Draufstapeln
  function zielBestimmen(links, x, y, e) {
    const boeden = [...document.querySelectorAll('.bibliothek .boden')];
    const bo = boeden.find(b => { const r = b.getBoundingClientRect(); return y >= r.top - 6 && y <= r.bottom + 10; });
    if (!bo) return null;
    const n = +bo.dataset.boden, r = daten(seite);
    const items = [...bo.querySelectorAll(':scope > .eintrag')].filter(x2 => !x2.classList.contains('wird-gezogen'));
    const liegt = e[0] !== TRUHE && e.every(id => e.length > 1 || r.liegend[id]);
    for (const it of items) if (it.classList.contains('stapel')) {
      const rr = it.getBoundingClientRect();
      if (liegt && x > rr.left + 6 && x < rr.right - 6 && y < rr.bottom && y > rr.top - 40) return { n, stapel: +it.dataset.pos, el: it };
    }
    const w = breiteVon(e, n), px = Math.max(0, Math.min(nutzBreite() - w, links - bo.getBoundingClientRect().left - 3));
    return { n, x: px, bo };
  }
  let markiert = [];
  function zielZeigen(z, e) {
    markiert.forEach(m => m.classList.contains('regal-platz') ? m.remove() : m.classList.remove('ziel')); markiert = [];
    if (!z) return;
    if (z.el) { z.el.classList.add('ziel'); markiert.push(z.el); return; }
    const p = $('div', { class: 'regal-platz', style: `left:${3 + z.x}px;width:${breiteVon(e, z.n)}px;height:${hoeheVon(e, z.n)}px` });
    z.bo.append(p); markiert.push(p);
  }
  function ablegen(e, von, z) {
    const r = regal(), quelle = r.boeden[von], alt = quelle.find(x => x.join() === e.join());
    if (!alt) return start();
    if (z.stapel != null) {
      const st = r.boeden[z.n][z.stapel];
      if (st === alt) return start();
      if (st.length + e.length > STAPEL_MAX) { Spiel.meldung(`Höchstens ${STAPEL_MAX} Bücher übereinander`); return start(); }
      const neu = st.concat(e);
      if (neu.reduce((a, id) => a + dicke(id), 0) > fachHoehe(z.n) - 2 || !passt(r.boeden[z.n], null, z.n)) { Spiel.meldung('Der Stapel wird zu hoch'); return start(); }
      quelle.splice(quelle.indexOf(alt), 1); st.push(...e);
      e.forEach(id => { r.liegend[id] = true; });
    } else {
      const ziel = r.boeden[z.n];
      if (!passt(ziel, alt, z.n, alt)) { Spiel.meldung('Kein Platz mehr auf diesem Boden'); return start(); }
      quelle.splice(quelle.indexOf(alt), 1);
      ziel.push(alt); r.x[alt[0]] = z.x / nutzBreite();
      lage(ziel, z.n, alt);
    }
    regal().sortiert = true; K.speichern(); start();
  }
  function verschieben(e, n, [db, dp]) {
    const r = regal(), boden = r.boeden[n], alt = boden.find(x => x.join() === e.join()); if (!alt) return;
    const i = boden.indexOf(alt);
    if (dp) { r.x[alt[0]] = Math.max(0, Math.min(1, (r.x[alt[0]] || 0) + dp * 0.08)); lage(boden, n, alt); }
    else {
      const z = n + db; if (z < 0 || z > 4) return;
      if (!passt(r.boeden[z], alt, z)) { Spiel.meldung('Kein Platz mehr auf diesem Boden'); return; }
      boden.splice(i, 1); r.boeden[z].push(alt); n = z; lage(r.boeden[z], z, alt);
    }
    regal().sortiert = true; K.speichern(); start();
    const neu = document.querySelector(`.bibliothek .boden[data-boden="${n}"] .eintrag[data-pos="${r.boeden[n].indexOf(alt)}"]`);
    if (neu) (neu.matches('button') ? neu : neu.querySelector('button')).focus();
  }
  // Antippen im Ordnen-Modus: stehend ↔ liegend; ein Buch aus einem Stapel wird herausgenommen und aufgestellt
  function drehen(e, n, getippt) {
    if (e[0] === TRUHE) return;
    const r = regal(), boden = r.boeden[n], alt = boden.find(x => x.join() === e.join());
    if (!alt) return start();
    if (alt.length > 1) {
      const b = getippt && getippt.closest && getippt.closest('.regal-buch'), id = b ? b.dataset.id : alt[alt.length - 1];
      const neu = [id], unten = alt[0], xAlt = r.x[unten] || 0, bAlt = breiteVon(alt, n);
      delete r.liegend[id]; alt.splice(alt.indexOf(id), 1);
      if (!passt(boden, neu, n)) { alt.splice(unten === id ? 0 : alt.length, 0, id); r.liegend[id] = true; Spiel.meldung('Kein Platz zum Aufstellen auf diesem Boden'); return start(); }
      if (unten === id) { delete r.x[id]; r.x[alt[0]] = xAlt; }
      r.x[id] = xAlt + (bAlt + LUECKE * skala()) / nutzBreite();
      boden.splice(boden.indexOf(alt) + 1, 0, neu); lage(boden, n, neu);
    } else {
      const id = alt[0], war = !!r.liegend[id];
      if (war) delete r.liegend[id]; else r.liegend[id] = true;
      if (!passt(boden, null, n)) { if (war) r.liegend[id] = true; else delete r.liegend[id]; Spiel.meldung(war ? 'Kein Platz zum Aufstellen' : 'Kein Platz zum Hinlegen auf diesem Boden'); return start(); }
      lage(boden, n, alt);
    }
    regal().sortiert = true; K.speichern(); start();
  }

  // ---------- „Fang hier an“ (Florian 23.12.2026) ----------
  // Drei leichte Einstiege, solange noch kein Buch begonnen ist; alle anderen Bücher sind genauso offen.
  const EINSTIEG = [['schatzinsel', 'Abenteuer'], ['sherlock-holmes', 'Krimi'], ['alice', 'Märchen', 'Alice']];
  const neuling = st => !st.letztesBuch && !Object.keys(st.hoerPos || {}).length && !Object.values(st.sterne || {}).some(n => n > 0);
  function fangHierAn() {
    return $('div', { class: 'bib-anfang', role: 'group', 'aria-label': 'Fang hier an' },
      $('p', { text: 'Fang hier an oder tippe ein anderes Buch an:' }),
      $('div', { class: 'bib-knoepfe drei' }, EINSTIEG.filter(([id]) => Buecher.get(id)).map(([id, art, name]) => {
        const w = Buecher.get(id);
        return $('button', { class: 'bib-weiter', onclick: () => buchseite(id) }, $('b', { text: name || w.kurztitel || w.titel }), $('span', { class: 'klein', text: art }));
      })));
  }

  // ---------- Weiterlesen / Weiterhören ----------
  function aktuellesVon(id) { const vor = Buecher.aktiv(); Buecher.waehlen(id); const l = Spiel.aktuellesLevel(); if (vor) Buecher.waehlen(vor.id); return l; }
  function weiterlesenKnopf(st) {
    const id = st.letztesBuch && Buecher.get(st.letztesBuch) ? st.letztesBuch : null;
    const w = id && Buecher.get(id), l = w && aktuellesVon(id);
    return $('button', { class: 'bib-weiter', disabled: !l, onclick: () => { if (l) lesen(id, l); } },
      $('span', { class: 'klein', text: '📖 Weiterlesen' }),
      $('b', { text: w ? w.kurztitel || w.titel : 'Noch kein Buch' }),
      $('span', { class: 'klein', text: l ? `Kapitel ${l.kapitel} · ${l.titel}` : 'Tippe ein Buch an' }));
  }
  function letzteHoerstelle(st, nurWerk) {
    let best = null;
    for (const [k, p] of Object.entries(st.hoerPos || {})) {
      const [hart, id] = k.split(':'), w = Buecher.get(id);
      if (!w || !p || (nurWerk && id !== nurWerk)) continue;
      if (!best || (p.wann || 0) > (best.p.wann || 0)) best = { art: hart, id, w, p };
    }
    return best;
  }
  function weiterhoerenKnopf(st) {
    const h = letzteHoerstelle(st);
    return $('button', { class: 'bib-weiter', disabled: !h, onclick: () => { if (h) hoeren(h); } },
      $('span', { class: 'klein', text: '🎧 Weiterhören' }),
      $('b', { text: h ? h.w.kurztitel || h.w.titel : 'Noch nichts gehört' }),
      $('span', { class: 'klein', text: h ? `${h.art === 'original' ? 'Original' : 'Hörbuch'} · ${h.p.label || ''}` : 'Hörbücher auf der Buchseite' }));
  }
  function lesen(id, l) {
    Menue.mitHinweis(() => { Buecher.waehlen(id); const st = K.stand(); st.letztesBuch = id; K.speichern(); Spiel.reise(l || Spiel.aktuellesLevel()); });
  }
  function hoeren(h) {
    Buecher.waehlen(h.id);
    if (h.art === 'original') {
      const kap = (h.w.original || []).find(k => k.teile.includes(h.p.pos));
      if (kap) return Hoerbuch.original(h.w, kap.id, h.p);
    } else {
      const lv = h.w.levels.find(l => l.id === String(h.p.pos).split(':')[0]);
      if (lv) return Hoerbuch.abspielen(lv, h.p);
    }
    Hoerbuch.auswahl(h.art);
  }

  // ---------- Buchseite ----------
  // Ausschnitt des Titelbilds (0 = oben, 100 = unten), damit niemandem der Kopf fehlt; ohne Eintrag 30.
  // Neues Buch: Buchseite auf klein, handy und tablet ansehen (tools/tester).
  const BILD_HOEHE = { nautilus1: 67, goldkaefer: 36, brief: 42, schatzinsel: 2, cthulhu: 10, farbe: 57, 'tom-sawyer': 20, 'stolz-und-vorurteil': 26,
    'auf-zwei-planeten': 38, blindsicht: 45, 'sherlock-holmes': 50, seewolf: 38, alice: 22, sturmhoehe: 45, 'hund-der-baskervilles': 25, frankenstein: 60, 'sinn-und-sinnlichkeit': 20 };
  let mehrOffen = false; // „Mehr“ bleibt offen, bis man es zuklappt
  function buchseite(id) {
    const w = Buecher.get(id); if (!w) return start();
    Buecher.waehlen(id);
    if (window.Klang) Klang.ort('geschichte', w.paket);
    const st = K.stand(), l = Spiel.aktuellesLevel(), p = fortschritt(id), fertig = p >= 100;
    const anzahl = w.levels.length, geloest = w.levels.filter(x => (st.sterne[x.id] || 0) > 0).length;
    const hSpiel = (st.hoerPos || {})['spiel:' + id], hOrig = (st.hoerPos || {})['original:' + id];
    const origFrei = !!((st.originalFrei || {})[id] || (anzahl && geloest === anzahl));
    const bild = (w.levels[0] || {}).bild;
    const zurueck = () => start();
    const original = w.original ? $('button', { class: origFrei ? '' : 'gesperrt bs-breit', onclick: () => (!origFrei ? Hoerbuch.codeFenster(w, () => buchseite(id)) : hOrig ? hoeren({ art: 'original', id, w, p: hOrig }) : Hoerbuch.auswahl('original')) },
      $('span', { text: (origFrei ? '' : '🔒 ') + 'Originalhörbuch' }), $('span', { class: 'klein', text: !origFrei ? 'nach dem Durchspielen · oder Code eingeben' : hOrig ? `zuletzt: ${hOrig.label || ''}` : 'der ganze Buchtext' })) : null;
    const lp = w.lesen && Lesen.gemerkt(id);
    const ganzesBuch = w.lesen ? $('button', { class: 'bs-breit' + (origFrei ? '' : ' gesperrt'), onclick: () => (origFrei ? Lesen.oeffnen(w, () => buchseite(id)) : Hoerbuch.codeFenster(w, () => buchseite(id))) },
      $('span', { text: (origFrei ? '📖 ' : '🔒 ') + 'Das ganze Buch lesen' }), $('span', { class: 'klein', text: !origFrei ? 'nach dem Durchspielen · oder Code eingeben' : lp ? `zuletzt: ${lp.label || ''}` : 'der vollständige Text mit Bildern' })) : null;
    Spiel.zeige($('div', { class: 'schirm uebersicht buchseite' },
      $('div', { class: 'kopfzeile' },
        $('button', { 'aria-label': 'Zur Bibliothek', text: '←', onclick: zurueck }),
        $('span', { class: 'kopf-titel', text: 'Bibliothek' }),
        $('button', { 'aria-label': 'Einstellungen', class: 'zahnrad', text: '⚙', onclick: () => Menue.einstellungen(() => buchseite(id)) })),
      bild ? $('div', { class: 'bs-bild', role: 'img', 'aria-label': '', style: `background-image:url('${bild}');background-position-y:${BILD_HOEHE[id] ?? 30}%` }) : null,
      $('h1', { class: 'bs-titel', text: w.titel }),
      $('p', { class: 'bs-autor', text: [w.autor, w.jahr].filter(Boolean).join(' · ') }),
      w.genre ? $('p', { class: 'bs-genre', text: w.genre }) : null,
      w.klappentext ? $('p', { class: 'bs-klappe', text: w.klappentext }) : $('p', { class: 'bs-klappe leer', text: w.untertitel || '' }),
      w.altersHinweis ? $('p', { class: 'hinweis-klein', text: w.altersHinweis }) : null,
      $('div', { class: 'bs-knoepfe' },
        $('button', { class: 'haupt bs-breit', onclick: () => lesen(id, l) },
          $('span', { text: fertig ? 'Nochmal lesen' : geloest ? 'Weiterlesen' : 'Lesen beginnen' }),
          l ? $('span', { class: 'klein', text: `Kapitel ${l.kapitel} · ${l.titel}` }) : null),
        $('button', { class: 'bs-breit', onclick: () => { st.letztesBuch = id; K.speichern(); Spiel.uebersicht(); } },
          $('span', { text: '📜 Kapitel' }), $('span', { class: 'klein', text: fertig ? 'durchgespielt ✓' : `${p} % · ${geloest} von ${anzahl} Abschnitten` })),
        $('button', { class: origFrei && w.original ? '' : 'bs-breit', disabled: !geloest, onclick: () => (hSpiel ? hoeren({ art: 'spiel', id, w, p: hSpiel }) : Hoerbuch.auswahl('spiel')) },
          $('span', { text: '🎧 Hörbuch' }), $('span', { class: 'klein', text: !geloest ? 'erst einen Abschnitt lesen' : hSpiel ? `zuletzt: ${hSpiel.label || ''}` : 'so weit gespielt' })),
        origFrei ? original : null, origFrei ? ganzesBuch : null),
      // Alles andere eingeklappt, damit Lesen, Kapitel und Hörbuch auffallen (Florian 23.12.2026)
      $('details', { class: 'bs-mehr', open: mehrOffen ? '' : null, ontoggle: e => { mehrOffen = e.target.open; } },
        $('summary', { text: 'Mehr' }),
        $('div', { class: 'bs-knoepfe' },
          origFrei ? null : original, origFrei ? null : ganzesBuch,
          origFrei && w.lesen && (w.lesen.pdf || w.lesen.epub) ? $('button', { class: 'bs-breit', onclick: () => Lesen.herunterladen(w) },
            $('span', { text: '⤓ Buch herunterladen' }), $('span', { class: 'klein', text: 'als PDF oder ePub' })) : null,
          (w.register || []).length ? $('button', { class: 'bs-breit', onclick: () => register(id) },
            $('span', { text: '👥 Personen & Orte' }), $('span', { class: 'klein', text: 'wer war das noch?' })) : null,
          (window.AUTOREN || {})[w.autorId] ? $('button', { class: 'bs-breit', onclick: () => autor(w.autorId) },
            $('span', { text: '✒ Über den Autor' }), $('span', { class: 'klein', text: AUTOREN[w.autorId].leben })) : null,
          window.Kabinett ? $('button', { class: 'bs-breit', onclick: () => Kabinett.zeigen(() => buchseite(id)) },
            $('span', { text: '🏛 Kabinett' }), $('span', { class: 'klein', text: w.autor })) : null,
          imArchiv(id)
            ? $('button', { class: 'bs-breit', onclick: () => { if (umstellen([id], 0)) { Spiel.meldung('Zurück im Regal'); buchseite(id); } } },
              $('span', { text: '↩ Zurück ins Regal' }), $('span', { class: 'klein', text: 'steht jetzt im Archiv' }))
            : $('button', { class: 'bs-breit', onclick: () => { if (umstellen([id], 1)) { Spiel.meldung('Ins Archiv gestellt'); buchseite(id); } } },
              $('span', { text: '🗄 Ins Archiv stellen' }), $('span', { class: 'klein', text: 'zweites Regal, seitlich wischen' }))))));
  }

  // Personen- und Ortsregister: ein Eintrag erscheint erst, wenn man das Level erreicht hat, in dem er vorkommt, oder wenn das
  // Original-Hörbuch an der Stelle vorbei ist (kein Vorgriff). Auch aus Szene, Kapitelübersicht und Hörbuch-Spieler;
  // zu(): läuft nach dem Schließen.
  // alles: ganze Liste ohne Rücksicht auf den Spielstand (js/lesen.js: Wer das ganze Buch liest, hat es freigeschaltet)
  function register(buchId, zu, alles) {
    const w = Buecher.get(buchId), pos = (K.stand().hoerPos || {})['original:' + buchId];
    const teile = (w.original || []).flatMap(k => k.teile), hier = pos ? teile.indexOf(pos.pos) : -1;
    const gehoert = h => { if (!h || hier < 0) return false; const n = teile.indexOf(h[0]);
      return n < 0 ? !!w.fortsetzung : n < hier || (n === hier && h[1] < (pos.zeichen || 0)); }; // nicht in diesem Band = Band davor
    const schliessen = () => { o.remove(); if (zu) zu(); };
    const st = K.stand(), lv = Buecher.alle().flatMap(x => x.levels);
    const erreicht = ab => { const i = lv.findIndex(l => l.id === ab); return i >= 0 && ((st.sterne[ab] || 0) > 0 || i === 0 || lv[i].level === 1 && lv[i].kapitel === 1 || (st.sterne[lv[i - 1].id] || 0) > 0); };
    // frueh: schon erwähnt, aber noch nicht vorgestellt → nur, was bis dahin bekannt ist (evtl. noch ohne Namen)
    const da = w.register.map(e => alles || erreicht(e.ab) || gehoert(e.hoer) ? e : e.frueh && erreicht(e.frueh.ab) ? Object.assign({}, e, { name: e.frueh.name || e.name, text: e.frueh.text }) : null).filter(Boolean), fehlt = alles ? 0 : w.register.filter(e => e.ab || pos).length - da.length;
    const gruppe = (art, titel) => { const l = da.filter(e => e.art === art); return l.length ? [$('h3', { text: titel }), ...l.map(e => $('div', { class: 'reg-eintrag' }, $('b', { text: e.name }), $('p', { text: e.text })))] : null; };
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Personen und Orte' },
      $('div', { class: 'karton register' }, $('h2', { text: 'Personen & Orte' }), $('p', { class: 'hinweis-klein', text: w.titel }),
        ...(gruppe('person', 'Personen') || []), ...(gruppe('ort', 'Orte und Schiffe') || []),
        da.length ? null : $('p', { text: 'Noch niemand – beginne zu lesen.' }),
        fehlt ? $('p', { class: 'hinweis-klein', text: `${fehlt} weitere Einträge erscheinen, sobald sie in der Geschichte vorkommen.` }) : null,
        $('button', { class: 'haupt', text: 'Schließen', onclick: schliessen })));
    o.addEventListener('click', e => { if (e.target === o) schliessen(); });
    document.getElementById('spiel').append(o);
  }

  // Kurzporträt des Autors (buecher/autoren.js)
  function autor(autorId) {
    const a = (window.AUTOREN || {})[autorId]; if (!a) return;
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Über ' + a.name },
      $('div', { class: 'karton register autor-portrait' }, $('h2', { text: a.name }), $('p', { class: 'hinweis-klein', text: a.leben }),
        ...a.punkte.map(t => $('p', { text: t })),
        $('button', { class: 'haupt', text: 'Schließen', onclick: () => o.remove() })));
    document.getElementById('spiel').append(o);
  }

  // Symbolknopf „Personen & Orte“ für andere Seiten (ohne Liste kein Knopf)
  const hatRegister = buchId => ((Buecher.get(buchId) || {}).register || []).length > 0;
  const registerKnopf = (buchId, los) => hatRegister(buchId) ? Spiel.hilfen.symbolKnopf('personen', 'Personen und Orte', los || (() => register(buchId))) : null;

  window.Regal = { start, buchseite, autor, register, registerKnopf, _regal: regal };
})();
