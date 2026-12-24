/* Bücher als Pakete. Jedes Buch liegt in buecher/<id>/:
     buch.js          – Übersicht (Titel, Kapitel, Level ohne Rätseldaten), klein, wird beim Start geladen
     kapitel/kNN.js   – vollständige Level eines Kapitels (Schritte, Texte, Hörfassung), wird erst bei Bedarf geladen
   Skript-Dateien statt JSON, damit das Spiel auch ohne Server (Doppelklick) läuft.
   Ein neues Buch = neuer Ordner + Eintrag in buecher/verzeichnis.js; am Programm ändert sich nichts.
   Level-IDs sind über alle Bücher eindeutig (20.000 Meilen: kNN_lMM, weitere Bücher mit eigenem Präfix). */
(function () {
  'use strict';
  const buecher = {}, pakete = {}, verzeichnis = [], kapitelDaten = {}, ladend = {}, originalDaten = {}, leseDaten = {};
  let aktivId = null;

  // Bildgröße: „klein“ (540×960, Handy, ca. ein Drittel des Platzes) oder „gross“ (756×1344, Tablet).
  // Wahl in Einstellungen → Speicherplatz; ohne Wahl: Handy klein, Tablet groß. Gilt nur, wenn das Buch Handy-Bilder hat (bilderKlein).
  const BILD_KEY = 'wunderstube.bildgroesse';
  const bildGroesse = () => localStorage.getItem(BILD_KEY) || (Math.min(screen.width, screen.height) < 700 ? 'klein' : 'gross');
  const klein = url => (typeof url === 'string' ? url.replace(/^(bilder\/kap\d+\/|buecher\/[a-z0-9-]+\/bilder\/)(?!klein\/)([^/]+\.webp)$/, '$1klein/$2') : url);
  function bilderAnpassen(l, buch) {
    if (!buch || !buch.bilderKlein || bildGroesse() !== 'klein') return l;
    for (const k of ['bild', 'bildLoesung']) if (l[k]) l[k] = klein(l[k]);
    if (l.schritte) for (const s of l.schritte) if (s.bild) s.bild = klein(s.bild);
    return l;
  }

  function skript(src) {
    return new Promise((ok, nein) => {
      const s = document.createElement('script');
      s.src = src; s.onload = ok; s.onerror = () => { s.remove(); nein(new Error('Nicht geladen: ' + src)); };
      document.head.append(s);
    });
  }
  const zwei = n => String(n).padStart(2, '0');
  // Werk-ID und Kapitel (je Werk ab 1) → Paket und Kapitelnummer der Datei
  const datei = (id, n) => { const w = buecher[id]; return w ? [w.paket, n + w.versatz] : [id, n]; };
  const pfad = (id, n) => { const [p, d] = datei(id, n); return `buecher/${p}/kapitel/k${zwei(d)}.js`; };

  window.Buecher = {
    // aus buecher/verzeichnis.js: alle Bücher (auch „in Vorbereitung“)
    verzeichnis(liste) { verzeichnis.splice(0, verzeichnis.length, ...liste); },
    // aus buecher/<id>/buch.js
    buch(b) {
      b.levels.sort((a, c) => a.kapitel - c.kapitel || a.level - c.level);
      for (const l of b.levels) bilderAnpassen(l, b);
      // Ein Paket kann mehrere Werke enthalten (buch.json „werke“): jedes Werk ist ein eigenes Buch im Regal
      // mit eigenem Fortschritt, Hörbuch und Original; Kapitel zählen je Werk ab 1. Dateien bleiben im Paket.
      const werke = b.werke && b.werke.length ? b.werke : [{ id: b.id, kapitel: null }];
      for (const w of werke) {
        const [von, bis] = w.kapitel || [1, 999], versatz = von - 1;
        const werk = Object.assign({}, b, { id: w.id, paket: b.id, versatz, kurztitel: w.kurztitel || b.kurztitel || b.titel }, w.titel ? { titel: w.titel } : {}, w.jahr ? { jahr: w.jahr } : {}, w.klappentext ? { klappentext: w.klappentext } : {}, w.genre ? { genre: w.genre } : {});
        delete werk.werke;
        werk.levels = b.levels.filter(l => l.kapitel >= von && l.kapitel <= bis)
          .map(l => Object.assign({}, l, { buchId: w.id, paket: b.id, kapDatei: l.kapitel, kapitel: l.kapitel - versatz }));
        const nur = (o, ok) => Object.fromEntries(Object.entries(o).filter(([k]) => ok(k)));
        if (b.audio) { const ids = new Set(werk.levels.map(l => l.id)); werk.audio = nur(b.audio, k => ids.has(k)); }
        if (b.original && w.original) {
          werk.original = b.original.filter(k => k.id.startsWith(w.original));
          const teile = new Set(werk.original.flatMap(k => k.teile)); werk.originalAudio = nur(b.originalAudio || {}, k => teile.has(k));
        }
        if (b.lesen) { // Buch zum Lesen: Kapitel dieses Werks und seine Dateien (PDF, ePub)
          const kap = w.original ? b.lesen.kapitel.filter(k => k.id.startsWith(w.original)) : b.lesen.kapitel;
          werk.lesen = Object.assign({ kapitel: kap }, (b.lesen.dateien || {})[w.id]);
        }
        if (b.register) { // Einträge dieses Werks und der Werke davor (Teil II kennt die Figuren aus Teil I)
          const bisher = new Set(b.levels.filter(l => l.kapitel <= bis && (w.fortsetzung || l.kapitel >= von)).map(l => l.id));
          const teile = (b.original || []).map(k => k.id), letztes = teile.findLastIndex(k => k.startsWith(w.original || ''));
          const gehoert = e => { const k = e.hoer[0].split('_')[0]; return w.fortsetzung ? teile.indexOf(k) <= letztes : k.startsWith(w.original || ''); };
          werk.register = b.register.filter(e => (e.ab ? bisher.has(e.ab) : gehoert(e)));
        }
        if (w.quellen && b.quellen) werk.quellen = w.quellen.map(i => b.quellen[i]);
        buecher[w.id] = werk; if (!aktivId) aktivId = w.id;
      }
      pakete[b.id] = b;
    },
    // aus buecher/<id>/kapitel/kNN.js
    // aus buecher/<id>/original/bXkNN.js (Original-Hörbuch, Text wörtlich)
    original(id, kap) { 
      const passend = b => bilderAnpassen({ bild: b }, pakete[id]).bild;
      for (const t of kap.teile) { if (t.bild) t.bild = passend(t.bild); if (t.bilder) t.bilder = t.bilder.map(([ab, b]) => [ab, passend(b)]); }
      originalDaten[id + ':' + kap.id] = kap; },
    async ladeOriginal(id, kapId) {
      const p = (buecher[id] && buecher[id].paket) || id, k = p + ':' + kapId;
      if (!originalDaten[k]) await skript(`buecher/${p}/original/${kapId}.js`);
      return originalDaten[k];
    },
    // aus buecher/<id>/lesen/bXkNN.js (ganzer Buchtext zum Lesen, js/lesen.js)
    lesetext(id, kap) {
      for (const a of kap.abs) if (a[0] === 'b' && Array.isArray(a)) a[1] = bilderAnpassen({ bild: a[1] }, pakete[id]).bild;
      leseDaten[id + ':' + kap.id] = kap; },
    async ladeLesetext(id, kapId) {
      const p = (buecher[id] && buecher[id].paket) || id, k = p + ':' + kapId;
      if (!leseDaten[k]) await skript(`buecher/${p}/lesen/${kapId}.js`);
      return leseDaten[k];
    },
    kapitel(id, n, levels) { for (const l of levels) kapitelDaten[l.id] = bilderAnpassen(l, pakete[id]); ladend[id + ':' + n] = Promise.resolve(); },

    liste: () => verzeichnis.map(e => Object.assign({}, e, buecher[e.id] ? { aktiv: true, titel: buecher[e.id].titel } : {})),
    alle: () => Object.values(buecher),
    paket: id => (buecher[id] && buecher[id].paket) || id,
    get: id => buecher[id] || null,
    aktiv: () => buecher[aktivId] || null,
    waehlen(id) { if (buecher[id]) aktivId = id; },
    levels: () => (buecher[aktivId] ? buecher[aktivId].levels : []),
    pfad,
    bildGroesse,
    setzeBildGroesse(g) { localStorage.setItem(BILD_KEY, g); location.reload(); },

    // Kapitel nachladen (einmal je Sitzung); liefert ein Promise
    ladeKapitel(id, n) {
      const k = datei(id, n).join(':');
      if (!ladend[k]) ladend[k] = skript(pfad(id, n)).catch(e => { delete ladend[k]; throw e; });
      return ladend[k];
    },
    // vollständiges Level (Übersichtseintrag + Kapiteldaten)
    async voll(lv) {
      if (!kapitelDaten[lv.id]) await this.ladeKapitel(lv.buchId, lv.kapitel);
      const { kapitel, buchId, paket, kapDatei } = lv; // Zählung je Werk behalten
      return Object.assign({}, lv, kapitelDaten[lv.id], { kapitel, buchId, paket, kapDatei });
    },
    async alleVoll(liste) {
      const kap = new Set(liste.map(l => l.buchId + ':' + l.kapitel));
      await Promise.all([...kap].map(k => { const [id, n] = k.split(':'); return this.ladeKapitel(id, +n); }));
      return Promise.all(liste.map(l => this.voll(l)));
    }
  };
})();
