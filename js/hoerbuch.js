/* Hörbuch-Modus: freigespielte Level als Bildfolge mit vorgelesenem Text, läuft von selbst weiter.
   Je Level zwei Abschnitte: Szene (Szenenbild) und Auflösung (Lösungsbild). Text aus lv.hoer (literarische
   Hörfassung, in den Kapiteldateien buecher/<id>/kapitel/kNN.js), sonst Szene/Auflösung des Levels. Gesprochen wird nur aus
   vertonten Dateien; ein Abschnitt ohne Aufnahme läuft stumm nach Lesezeit weiter. Öffentlich: Hoerbuch.kopfknopf() (Knopf neben ⚙), Hoerbuch.auswahl(), Hoerbuch.abspielen(lv). */
(function () {
  'use strict';
  const $ = (...a) => Spiel.hilfen.$(...a);
  const geloest = lv => (Spiel.konto.stand().sterne[lv.id] || 0) > 0;
  const PAUSE_ABSCHNITT = 1200, PAUSE_SATZ = 250;
  const audioTempo = () => (window.Einst && Einst.wert('audioTempo')) || 1;

  function abschnitte(alle, abLevel) {
    const liste = [];
    const start = Math.max(0, alle.findIndex(l => l.id === abLevel.id));
    let kap = null;
    for (const lv of alle.slice(start)) {
      const h = lv.hoer || {};
      const buch = Buecher.get(lv.buchId) || {};
      // Felder je Abschnitt: kopf (Titelzeile), stand (oben), meta (Sperrbildschirm), album
      const gemein = { lv, buchTitel: buch.titel || '', album: `Kapitel ${lv.kapitel}` };
      if (lv.kapitel !== kap) {
        kap = lv.kapitel;
        liste.push(Object.assign({ art: 'kapitel', bild: lv.bild, kopf: lv.kapitelTitel, stand: `Kapitel ${lv.kapitel} · Beginn`,
          meta: `Kapitel ${lv.kapitel}: ${lv.kapitelTitel}`, text: `Kapitel ${lv.kapitel}. ${lv.kapitelTitel}.` }, gemein));
      }
      const au = (buch.audio || {})[lv.id] || {}; // vertonte Fassung, falls vorhanden
      const st = `Kapitel ${lv.kapitel} · ${lv.level}. ${lv.titel}`, me = `${lv.level}. ${lv.titel}`;
      liste.push(Object.assign({ art: 'szene', pos: lv.id + ':szene', bild: lv.bild, kopf: lv.titel, stand: st, meta: me, text: h.szene || lv.szene, audio: au.szene }, gemein));
      liste.push(Object.assign({ art: 'aufloesung', pos: lv.id + ':aufloesung', bild: lv.bildLoesung || lv.bild, kopf: lv.titel, stand: st, meta: me, text: h.aufloesung || lv.aufloesung, audio: au.aufloesung }, gemein));
    }
    return liste;
  }

  // Text in Sätze teilen: gemeinsam mit dem Vorlesen im Level (js/kern.js), damit die Markierung gleich arbeitet.
  const saetze = text => Spiel.hilfen.saetze(text);

  // Lädt die nötigen Kapitel nach (Buecher.alleVoll) und startet dann.
  // Gemerkte Hörposition je Buch und Art ('spiel' | 'original'): { pos, satz, zeit, label, wann }
  const posKey = (art, buchId) => art + ':' + buchId;
  function gemerkt(art, buchId) { return ((Spiel.konto.stand().hoerPos || {})[posKey(art, buchId)]) || null; }
  function merker(art, buchId) {
    return p => { const st = Spiel.konto.stand(); st.hoerPos = st.hoerPos || {}; st.hoerPos[posKey(art, buchId)] = Object.assign({ wann: Date.now() }, p); Spiel.konto.speichern(); };
  }
  function abspielen(abLevel, fortsetzen) {
    const geloeste = Spiel.levels().filter(geloest);
    if (!abLevel || !geloeste.length) { Spiel.meldung('Noch kein Level gelöst'); return Promise.resolve(); }
    const ab = Math.max(0, geloeste.findIndex(l => l.id === abLevel.id));
    return Buecher.alleVoll(geloeste.slice(ab)).then(alle => {
      const liste = abschnitte(alle, abLevel);
      const start = fortsetzen ? Math.max(0, liste.findIndex(a => a.pos === fortsetzen.pos)) : 0;
      spielen(liste, { start, satz: fortsetzen && fortsetzen.satz, zeit: fortsetzen && fortsetzen.zeit, buchId: abLevel.buchId, merke: merker('spiel', abLevel.buchId) });
    },
      () => Spiel.meldung('Kapitel konnten nicht geladen werden. Bitte mit dem Internet verbinden.', 3500));
  }
  // Spielt eine fertige Abschnittsliste ab (auch für das Original-Hörbuch, js/original.js).
  // Abschnitt: { art: 'kapitel'|…, bild, kopf, stand, meta, album, buchTitel, text, audio? }
  // opt: { buchId, start (Abschnitt), satz, zeit (Sekunden im Audio), merke(fn: Position speichern) }
  function spielen(liste, opt = {}) {
    if (!liste.length) { Spiel.meldung('Noch kein Level gelöst'); return; }
    if (Hoerbuch._lauf && Hoerbuch._lauf.beenden) Hoerbuch._lauf.beenden(false); // ein Hörbuch zur Zeit
    // Vertonte Abschnitte laufen über ein Audio-Element: spielt auch bei ausgeschaltetem Bildschirm weiter und
    // erscheint mit Knöpfen auf dem Sperrbildschirm (Media Session).
    const mitAudio = liste.some(a => a.audio);
    const ton = new Audio(); ton.preload = 'auto';
    // Halteton: ein stiller, endlos laufender Ton. Beim Wechsel zwischen zwei Aufnahmen ist das Audio kurz „aus“; Android
    // beendet dann den Mediendienst von Chrome und verweigert den Neustart aus dem Hintergrund (Ton stumm, Uhr läuft weiter).
    // Der Halteton läuft ohne Unterbrechung, solange das Hörbuch läuft, und hält den Dienst am Leben.
    const halter = new Audio(); halter.loop = true; halter.preload = 'auto';
    try {
      // 48 kHz, 16 Bit: übliche Ausgaberate. (Ein 8-kHz-Halteton machte den Klang der Hörbuchstimme dumpf – Florian 22.12.)
      const n = 96000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, t) => { for (let k = 0; k < t.length; k++) b[o + k] = t.charCodeAt(k); };
      w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, 48000, true); v.setUint32(28, 96000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n, true);
      halter.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
    } catch (e) { /* ohne Halteton weiter */ }
    const halterAn = () => { if (halter.src && halter.paused) halter.play().catch(() => {}); };
    const halterAus = () => { halter.pause(); };
    const ms = navigator.mediaSession;
    const { symbol, symbolKnopf, griffKnopf, lesefeld, satzFolgen } = Spiel.hilfen;
    let i = 0, satz = 0, imSatz = 0, laeuft = true, marke = 0, uhr = null, sperre = null, wechsel = 0, mini = null, beendet = false;

    const bildA = $('div', { class: 'hb-bild sichtbar' }), bildB = $('div', { class: 'hb-bild' });
    const titel = $('div', { class: 'hb-titel' }), text = $('div', { class: 'vl-text vl-an' }), stand = $('div', { class: 'hb-stand' });
    const balkenInnen = $('div', { class: 'hb-balken-innen' }), balken = $('div', { class: 'hb-balken', role: 'progressbar', 'aria-label': 'Fortschritt' }, balkenInnen);
    const knopfPause = symbolKnopf('pause', 'Pause', () => laeuft ? pause() : weiter(), 'haupt'); knopfPause.removeAttribute('title');
    // Tempo der KI-Stimme: Knopf in der Kopfleiste klappt darunter − / Wert / + auf (5-%-Schritte, gespeichert für alle Hörbücher)
    const tempoKnopfText = () => `${Math.round(audioTempo() * 100)} %`;
    const tempoLeiste = $('div', { class: 'hb-tempo', hidden: true },
      $('span', { class: 'hinweis-klein', text: 'Tempo' }),
      window.Menue && Menue.tempoRegler ? Menue.tempoRegler(audioTempo, v => { Einst.setzen('audioTempo', v); ton.playbackRate = v; tempoKnopf.textContent = tempoKnopfText(); }) : null,
      // Ereignisprotokoll nur im Testmodus (Fehlersuche)
      !(window.Einst && Einst.wert('testmodus')) ? null : $('button', { class: 'hb-protokoll', text: 'Protokoll', 'aria-label': 'Ereignisprotokoll anzeigen', onclick: () => {
        let l = []; try { l = JSON.parse(localStorage.getItem('hbProtokoll') || '[]'); } catch (e) { /* leer */ }
        const pre = $('pre', { text: l.length ? l.map(r => r.join(' ')).join('\n') : 'Noch nichts aufgezeichnet.' });
        pre.style.cssText = 'position:fixed;inset:0;z-index:9999;margin:0;padding:12px;background:#000d;color:#fff;font:11px/1.35 monospace;overflow:auto;white-space:pre-wrap';
        pre.onclick = () => pre.remove(); document.body.append(pre);
      } }));
    const tempoKnopf = $('button', { class: 'hb-tempo-knopf', 'aria-label': 'Tempo der Stimme', text: tempoKnopfText(), onclick: () => { tempoLeiste.hidden = !tempoLeiste.hidden; } });
    const kopf = $('div', { class: 'hb-oben' },
      $('button', { 'aria-label': 'Hörbuch schließen', text: '✕', onclick: () => schliessen() }), $('div', { class: 'hb-stand-box' }, stand, balken),
      window.Regal && opt.buchId ? Regal.registerKnopf(opt.buchId, personen) : null,
      mitAudio ? tempoKnopf : null,
      // Nebenbei spielen: nur mit vertontem Audio
      mitAudio ? $('button', { class: 'hb-mini-knopf', 'aria-label': 'Weiterhören und nebenbei spielen', text: '⌄ Spielen', onclick: verkleinern }) : null,
      tempoLeiste);
    // Textfeld wie im Level: am Pfeil ziehbar, der gesprochene Satz läuft mit (Spiel.hilfen.lesefeld; Florian 22.12.2026)
    const griff = griffKnopf(), box = $('div', { class: 'text vl-rollen' }, titel, text);
    const reihe = $('div', { class: 'hb-reihe' },
      $('div', { class: 'knopfreihe hb-knoepfe' },
        symbolKnopf('voriger', 'Voriger Abschnitt', () => springe(i - 1)),
        symbolKnopf('zurueck15', '15 Sekunden zurück', () => spulen(-15)),
        knopfPause,
        symbolKnopf('vor15', '15 Sekunden vor', () => spulen(15)),
        symbolKnopf('naechster', 'Nächster Abschnitt', () => springe(i + 1))));
    const schirm = $('div', { class: 'schirm hoerbuch', role: 'region', 'aria-label': 'Hörbuch' },
      bildA, bildB, kopf, $('div', { class: 'textfeld' }, griff, box, reihe));
    const folgen = sofort => { const s = text.children[satz]; if (s && s.classList.contains('vl-satz')) satzFolgen(s, imSatz, sofort); };
    const feld = lesefeld(schirm, { griff, box, reihe, kopf, bilder: [bildA, bildB], folgen });

    function zeigeBild(url) {
      const alt = wechsel % 2 ? bildB : bildA, neu = wechsel % 2 ? bildA : bildB;
      if (!url || alt.dataset.url === url) return;
      wechsel++;
      neu.dataset.url = url; neu.style.backgroundImage = `url('${url}')`;
      neu.classList.toggle('links', wechsel % 2 === 0);
      neu.classList.remove('zoom'); void neu.offsetWidth; neu.classList.add('zoom'); // Kamerafahrt neu starten
      neu.classList.add('sichtbar'); alt.classList.remove('sichtbar');
    }

    function zeigeAbschnitt() {
      const a = liste[i];
      if (!a.bilder) zeigeBild(a.bild); // sonst wählt markiere() das Bild zur Textstelle
      schirm.classList.toggle('kapitelkarte', a.art === 'kapitel');
      titel.textContent = a.kopf || '';
      const teile = saetze(a.text);
      text.replaceChildren(...teile.map(s => $('span', { class: 'vl-satz', text: s + ' ' })));
      box._frei = 0; box.scrollTop = 0;
      stand.textContent = a.stand || '';
      if (mini) mini.titel.textContent = a.meta || a.kopf || a.stand || '';
      return teile;
    }

    let teile = [], tonGeladen = null;
    let nachholen = null; // Fortsetzen: Satz bzw. Zeit im ersten Abschnitt
    function starte(n) {
      halt(laeuft && !!(liste[n] && liste[n].audio)); zeitNachFehler = 0;
      i = n; satz = 0; imSatz = 0; teile = zeigeAbschnitt();
      if (nachholen) {
        if (nachholen.satz) satz = Math.min(nachholen.satz, Math.max(0, teile.length - 1));
        if (nachholen.zeit && liste[i].audio) {
          const z = nachholen.zeit; tonGeladen = liste[i].audio; ton.src = tonGeladen;
          ton.addEventListener('loadedmetadata', () => { try { ton.currentTime = z; } catch (e) { /* egal */ } }, { once: true });
        }
        nachholen = null;
      }
      markiere(); sperrbild(); merken();
      if (laeuft) sprich();
    }
    // Sperrbildschirm / Benachrichtigung: Titel, Bild, Knöpfe
    function sperrbild() {
      if (!ms || typeof MediaMetadata === 'undefined') return;
      const a = liste[i];
      try {
        ms.metadata = new MediaMetadata({ title: a.meta || a.kopf || '', artist: a.buchTitel || '', album: a.album || '',
          artwork: a.bild && !/\.svg$/.test(a.bild) ? [{ src: new URL(a.bild, location.href).href, sizes: '756x1344', type: 'image/webp' }] : [] });
      } catch (e) { /* ältere Browser */ }
    }
    if (ms) {
      const setze = (art, f) => { try { ms.setActionHandler(art, f); } catch (e) { /* nicht unterstützt */ } };
      setze('play', () => weiter()); setze('pause', () => pause());
      setze('previoustrack', () => springe(i - 1)); setze('nexttrack', () => springe(i + 1));
      setze('seekbackward', () => spulen(-15)); setze('seekforward', () => spulen(15));
      setze('seekto', d => { if (d && typeof d.seekTime === 'number' && ton.duration) { ton.currentTime = Math.min(d.seekTime, ton.duration); merken(); } });
      // Fortschritt auf dem Sperrbildschirm
      ton.addEventListener('timeupdate', () => {
        if (ton.duration && isFinite(ton.duration) && ms.setPositionState) { try { ms.setPositionState({ duration: ton.duration, playbackRate: ton.playbackRate || 1, position: Math.min(ton.currentTime, ton.duration) }); } catch (e) { /* egal */ } }
      });
    }
    ton.addEventListener('ended', () => { if (laeuft && liste[i] && liste[i].audio === tonGeladen) springe(i + 1); });
    // Fehlerbehandlung: Bei Netzfehlern (z. B. Funkloch bei dunklem Bildschirm) wird derselbe Abschnitt erneut versucht.
    // Hilft das nicht, hält das Hörbuch mit einer Meldung an; ▶ lädt die Datei neu und setzt an derselben Stelle fort.
    let wiederholt = 0;
    function tonStarten(a) {
      const p = ton.play();
      if (!p || !p.catch) return;
      p.catch(e => {
        if (!e || e.name === 'AbortError') return;           // durch Quellenwechsel/Pause unterbrochen: normal
        if (a !== liste[i] || !laeuft) return;
        if (e.name === 'NotAllowedError') { pause(); return; } // System/Browser verbietet das Starten: Stand „Pause“ zeigen
        ladefehler(a);
      });
    }
    let zeitNachFehler = 0;
    function ladefehler(a) {
      if (!laeuft || a !== liste[i] || !tonGeladen) return; // Fehlerereignis und play() melden denselben Fehler: nur einmal
      zeitNachFehler = ton.currentTime || 0; pause(); tonGeladen = null;
      Spiel.meldung('Die Aufnahme lässt sich gerade nicht laden. Bitte mit dem Internet verbinden und auf ▶ tippen.', 5000);
    }
    ton.addEventListener('error', () => {
      const a = liste[i]; if (!a || !tonGeladen || a.audio !== tonGeladen) return;
      const code = ton.error && ton.error.code;
      if ((code === 2 || code === 1) && wiederholt < 3 && laeuft) { // Netz / abgebrochen: neu laden und an gleicher Stelle weiter
        wiederholt++; const z = ton.currentTime || 0, quelle = tonGeladen;
        setTimeout(() => { if (!laeuft || liste[i] !== a || tonGeladen !== quelle) return;
          ton.src = quelle; ton.addEventListener('loadedmetadata', () => { try { ton.currentTime = z; } catch (e) { /* egal */ } }, { once: true }); tonStarten(a); }, 1500 * wiederholt);
        return;
      }
      ladefehler(a);
    });
    ton.addEventListener('playing', () => { wiederholt = 0; if (ms) ms.playbackState = 'playing'; });
    // Kommt die Seite zurück (Bildschirm wieder an) und das System hat die Wiedergabe angehalten: weiterspielen
    document.addEventListener('visibilitychange', zurueck);
    function zurueck() {
      if (document.visibilityState === 'visible' && laeuft && !beendet && liste[i] && liste[i].audio && ton.paused && !ton.ended && ton.src) tonStarten(liste[i]);
    }
    // Wächter (auch bei dunklem Bildschirm): Das System kann die Wiedergabe anhalten oder das Laden hängen lassen,
    // ohne dass ein Fehler gemeldet wird. Alle 2 s prüfen; hängt sie > 4 s, Datei an gleicher Stelle neu laden / ▶ erneut senden.
    // Ereignisse landen zusätzlich in einem kleinen Protokoll (localStorage 'hbProtokoll') zur Fehlersuche.
    const prot = (was) => { try { const l = JSON.parse(localStorage.getItem('hbProtokoll') || '[]'); l.push([new Date().toISOString().slice(11, 19), was, document.visibilityState[0], Math.round(ton.currentTime || 0), ton.readyState, i, halter.paused ? 'H-' : 'H+']); localStorage.setItem('hbProtokoll', JSON.stringify(l.slice(-60))); } catch (e) { /* egal */ } };
    ['pause', 'waiting', 'stalled', 'suspend', 'error', 'ended', 'playing'].forEach(n => ton.addEventListener(n, () => prot(n)));
    halter.addEventListener('pause', () => prot('halter-pause'));
    let wZeit = -1, wStill = 0;
    const waechter = setInterval(() => {
      const a = liste[i];
      if (beendet) return clearInterval(waechter);
      if (!laeuft || !a || !a.audio || tonGeladen !== a.audio || !ton.src) { wStill = 0; wZeit = -1; return; }
      const t = ton.currentTime;
      if (t === wZeit && !ton.ended) wStill++; else wStill = 0;
      wZeit = t;
      if (wStill >= 2) {                       // 4 s ohne Fortschritt trotz „läuft“
        wStill = 0; prot('wächter');
        if (ton.paused) { tonStarten(a); return; }
        const quelle = tonGeladen;             // hängt beim Laden: neu laden, gleiche Stelle
        ton.src = quelle; ton.addEventListener('loadedmetadata', () => { try { ton.currentTime = t; } catch (e) { /* egal */ } }, { once: true }); tonStarten(a);
      }
    }, 2000);
    // Vorladen: Die nächsten Abschnitte schon während des laufenden laden (der Service Worker legt sie im Zwischenspeicher ab).
    // Sonst braucht der Wechsel bei dunklem Bildschirm eine frische Netzverbindung; Android drosselt sie dann, Text und Bild
    // springen weiter, aber der Ton fehlt, bis das Display wieder an ist.
    const vorgeladen = new Set();
    function vorladen() {
      if (!window.caches || navigator.onLine === false || !/^http/.test(location.protocol)) return;
      for (let k = 1; k <= 2; k++) {
        const u = liste[i + k] && liste[i + k].audio;
        if (!u || vorgeladen.has(u)) continue;
        vorgeladen.add(u);
        caches.match(u, { ignoreSearch: true }).then(h => { if (!h) return fetch(u).then(r => { if (!r.ok) vorgeladen.delete(u); return r.arrayBuffer(); }); })
          .catch(() => vorgeladen.delete(u)); // später noch einmal versuchen
      }
    }
    ton.addEventListener('timeupdate', () => { if (!vorladen.t || Date.now() - vorladen.t > 15000) { vorladen.t = Date.now(); vorladen(); } });
    // Satzmarkierung beim Audio: grob nach Zeichenanteil
    ton.addEventListener('timeupdate', () => {
      if (!ton.duration || !teile.length) return;
      const ziel = ton.currentTime / ton.duration * teile.reduce((s, t) => s + t.length, 0);
      let n = 0, s = 0; while (n < teile.length - 1 && s + teile[n].length < ziel) s += teile[n++].length;
      imSatz = Math.max(0, Math.min(1, (ziel - s) / teile[n].length)); // wie weit im Satz (für lange Sätze im kleinen Feld)
      if (n !== satz) { satz = n; markiere(); } else folgen();
      if (Date.now() - letztesMerken > 5000) merken();
    });
    // „Personen & Orte“ bis zur Hörstelle: hält an und läuft nach dem Schließen weiter
    function personen() {
      const lief = laeuft; if (lief) pause(); else merken();
      Regal.register(opt.buchId, () => { if (lief && !beendet && !laeuft) weiter(); });
    }
    function springe(n) { if (n < 0) n = 0; if (n >= liste.length) return ende(); starte(n); }
    // Spulen: mit Audio um Sekunden, ohne Aufnahme satzweise
    function spulen(sek) {
      const a = liste[i];
      if (a.audio && tonGeladen === a.audio && ton.duration) {
        const t = ton.currentTime + sek;
        if (t < 0 && sek < 0 && ton.currentTime < 2) return springe(i - 1);
        if (t >= ton.duration) return springe(i + 1);
        ton.currentTime = Math.max(0, t); merken(); return;
      }
      const n = satz + (sek < 0 ? -1 : 1);
      if (n < 0) return springe(i - 1);
      if (n >= teile.length) return springe(i + 1);
      halt(); satz = n; imSatz = 0; markiere(); merken(); if (laeuft) sprich();
    }
    // Position speichern (Abschnitt, Satz, Zeit) und Fortschrittsbalken
    let letztesMerken = 0;
    function merken() {
      const a = liste[i]; if (!a) return;
      const zeit = a.audio && tonGeladen === a.audio ? ton.currentTime : 0;
      const anteil = a.audio && ton.duration ? zeit / ton.duration : (teile.length ? satz / teile.length : 0);
      balkenInnen.style.width = `${Math.min(100, (i + anteil) / liste.length * 100)}%`;
      letztesMerken = Date.now();
      if (opt.merke && a.pos) opt.merke({ pos: a.pos, satz, zeichen: gelesen(), zeit, label: a.stand || a.kopf || '' });
    }

    // behalteTon: beim Abschnittswechsel mit Aufnahme das Audio-Element NICHT anhalten, nur die Quelle tauschen.
    // Ein Pause dazwischen beendet auf Android die Mediensitzung; bei dunklem Bildschirm kann das System die Seite
    // dann einfrieren, bevor der nächste Abschnitt anläuft.
    function halt(behalteTon) {
      marke++; clearTimeout(uhr);
      if (!behalteTon) ton.pause();
    }
    // Zeichen dieses Abschnitts bis zum Ende des laufenden Satzes
    const gelesen = () => teile.slice(0, satz + 1).reduce((s, t) => s + t.length + 1, 0);
    // Teile mit mehreren Bildern (bilder: [[Zeichenposition, Bild], …]): Bild zur laufenden Textstelle zeigen
    function bildZurStelle() {
      const a = liste[i]; if (!a || !a.bilder) return;
      const stelle = gelesen();
      let url = a.bild; for (const [ab, b] of a.bilder) if (ab < stelle) url = b;
      zeigeBild(url);
    }
    function markiere() {
      bildZurStelle();
      text.querySelectorAll('.vl-satz').forEach((s, k) => s.classList.toggle('jetzt', k === satz));
      folgen();
    }
    function sprich() {
      const a = liste[i];
      if (a.audio) {
        if (tonGeladen !== a.audio) {
          const z = zeitNachFehler; tonGeladen = a.audio; ton.src = a.audio;
          if (z) ton.addEventListener('loadedmetadata', () => { try { ton.currentTime = z; } catch (e) { /* egal */ } }, { once: true });
        }
        zeitNachFehler = 0;
        if (ms) ms.playbackState = 'playing';
        ton.defaultPlaybackRate = ton.playbackRate = audioTempo();
        tonStarten(a); halterAn(); // Halteton erst nach dem Hörbuchton (gleiche Ausgabe-Eigenschaften wie die Stimme)
        return;
      }
      // Kapitelkarte ohne Ton: bei dunklem Bildschirm gleich weiter, sonst kurz zeigen
      if (a.art === 'kapitel' && mitAudio) { uhr = setTimeout(() => springe(i + 1), document.hidden ? 0 : 2500); return; }
      if (satz >= teile.length) { uhr = setTimeout(() => springe(i + 1), PAUSE_ABSCHNITT); return; }
      markiere();
      const m = ++marke, t = teile[satz];
      const fertig = () => { if (m !== marke) return; clearTimeout(uhr); satz++; merken(); uhr = setTimeout(sprich, PAUSE_SATZ); };
      uhr = setTimeout(fertig, 1500 + t.length * 75); // ohne Aufnahme: nach Lesezeit weiter
    }

    function pause() { laeuft = false; merken(); halt(); halterAus(); if (ms) ms.playbackState = 'paused'; knopfPause.innerHTML = symbol('abspielen'); knopfPause.setAttribute('aria-label', 'Abspielen'); schirm.classList.add('pausiert'); miniKnopf(); }
    function weiter() { if (beendet) return; laeuft = true; box._frei = 0; knopfPause.innerHTML = symbol('pause'); knopfPause.setAttribute('aria-label', 'Pause'); schirm.classList.remove('pausiert'); miniKnopf(); sprich(); }
    // Mini-Player: Hörbuch läuft weiter, während man spielt (Leiste unten über allen Seiten)
    function miniKnopf() { if (mini) { mini.pause.innerHTML = symbol(laeuft ? 'pause' : 'abspielen'); mini.pause.setAttribute('aria-label', laeuft ? 'Pause' : 'Abspielen'); } }
    function verkleinern() {
      if (mini) return;
      const a = liste[i] || {};
      const t = $('div', { class: 'hb-mini-titel', text: a.meta || a.kopf || a.stand || '' });
      const p = $('button', { 'aria-label': 'Pause', text: '❚❚', onclick: () => laeuft ? pause() : weiter() });
      const leiste = $('div', { class: 'hb-mini', role: 'region', 'aria-label': 'Hörbuch läuft' },
        $('button', { class: 'hb-mini-auf', 'aria-label': 'Hörbuch groß anzeigen', onclick: vergroessern }, $('span', { text: '🎧' }), t),
        p, symbolKnopf('naechster', 'Nächster Abschnitt', () => springe(i + 1)),
        $('button', { 'aria-label': 'Hörbuch beenden', text: '✕', onclick: () => schliessen(false) }));
      mini = { leiste, titel: t, pause: p }; miniKnopf();
      document.body.append(leiste); document.body.classList.add('hb-mini-an');
      Spiel.uebersicht();
      if (window.Klang) { Klang.ducken(true); Klang.erneuern('hörbuch-klein'); }
    }
    function vergroessern() {
      if (!mini) return;
      mini.leiste.remove(); mini = null; document.body.classList.remove('hb-mini-an');
      Spiel.zeige(schirm); markiere();
      if (window.Klang) Klang.ducken(true);
    }
    function ende() {
      if (mini) { schliessen(false); Spiel.meldung('Hörbuch: Ende der freigespielten Geschichte', 3000); return; }
      halt(); halterAus(); laeuft = false;
      text.replaceChildren($('p', { text: 'Ende der freigespielten Geschichte.' }),
        $('button', { class: 'haupt', text: 'Zur Kapitelübersicht', onclick: schliessen }));
      titel.textContent = ''; knopfPause.innerHTML = symbol('abspielen'); knopfPause.setAttribute('aria-label', 'Abspielen'); feld.oeffnen(); box.scrollTop = 0;
    }
    function schliessen(zurUebersicht = true) {
      if (beendet) return; beendet = true;
      merken(); halt(); halterAus(); URL.revokeObjectURL(halter.src); halter.removeAttribute('src'); laeuft = false; ton.removeAttribute('src'); ton.load();
      if (mini) { mini.leiste.remove(); mini = null; document.body.classList.remove('hb-mini-an'); }
      if (Hoerbuch._lauf && Hoerbuch._lauf.schirm === schirm) Hoerbuch._lauf = null;
      if (ms) { ms.metadata = null; ['play', 'pause', 'previoustrack', 'nexttrack', 'seekbackward', 'seekforward', 'seekto'].forEach(a => { try { ms.setActionHandler(a, null); } catch (e) { /* egal */ } }); }
      if (sperre) { sperre.release().catch(() => {}); sperre = null; }
      if (window.Klang) { Klang.ducken(false); Klang.erneuern('hörbuch-zu'); } // sonst können Spielgeräusche danach stumm bleiben
      document.removeEventListener('visibilitychange', sichtbar);
      document.removeEventListener('visibilitychange', zurueck);
      if (zurUebersicht) Spiel.uebersicht();
    }
    // Bildschirm anlassen, solange das Hörbuch läuft (wo der Browser das kann).
    function wachHalten() { if (navigator.wakeLock && document.visibilityState === 'visible') navigator.wakeLock.request('screen').then(s => { sperre = s; }).catch(() => {}); }
    function sichtbar() { if (document.visibilityState === 'visible' && !sperre) wachHalten(); }

    Spiel.zeige(schirm);
    if (window.Klang) Klang.ducken(true);
    // Ohne Aufnahmen Bildschirm anlassen (Text zum Mitlesen); mit Audio darf er ausgehen.
    if (!mitAudio) { wachHalten(); document.addEventListener('visibilitychange', sichtbar); Spiel.meldung('Hierzu gibt es noch keine Aufnahme. Der Text läuft zum Mitlesen weiter.', 3500); }
    if (opt.satz || opt.zeit) nachholen = { satz: opt.satz, zeit: opt.zeit };
    starte(Math.min(opt.start || 0, liste.length - 1));
    Hoerbuch._lauf = { schirm, abschnitte: liste, index: () => i, satz: () => satz, pause, weiter, springe, spulen, ton,
      beenden: schliessen, mini: () => !!mini, laeuft: () => laeuft, verkleinern, vergroessern };
  }

  // Knopf neben den Einstellungen: wählt das Kapitel, ab dem gehört wird (nur Kapitel mit gelösten Leveln).
  function kopfknopf() {
    return $('button', { class: 'hb-kopf', 'aria-label': 'Als Hörbuch anhören', text: '🎧', onclick: auswahl });
  }
  // Auswahl mit zwei Reitern: „Aus dem Spiel“ (vertonte Spieltexte, so weit gespielt) und „Original“ (ganzer Buchtext).
  // Oben jeweils „Weiterhören“ an der gemerkten Stelle.
  function auswahl(reiter) {
    const buch = Buecher.aktiv(), st = Spiel.konto.stand();
    const kapitel = {};
    for (const l of Spiel.levels()) (kapitel[l.kapitel] = kapitel[l.kapitel] || { titel: l.kapitelTitel, liste: [] }).liste.push(l);
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Hörbuch' });
    const zu = () => o.remove();
    const perCode = !!(buch && (st.originalFrei || {})[buch.id]);
    const origFrei = perCode || (Spiel.levels().length > 0 && Spiel.levels().every(geloest));
    const mitOriginal = !!(buch && buch.original);
    reiter = reiter || ((origFrei && gemerkt('original', buch.id) && (!gemerkt('spiel', buch.id) || gemerkt('original', buch.id).wann > gemerkt('spiel', buch.id).wann)) ? 'original' : 'spiel');
    const weiterKnopf = (p, los) => p ? $('button', { class: 'haupt hb-weiter', onclick: () => { zu(); los(); } },
      $('span', { text: '▶ Weiterhören' }), $('span', { class: 'hinweis-klein', text: p.label + (p.zeit > 5 ? ` · ${Math.floor(p.zeit / 60)}:${String(Math.floor(p.zeit % 60)).padStart(2, '0')}` : '') })) : null;

    function inhaltSpiel() {
      const p = buch && gemerkt('spiel', buch.id), lv = p && Spiel.levels().find(l => l.id === p.pos.split(':')[0]);
      const eintraege = Object.entries(kapitel).map(([nr, k]) => {
        const n = k.liste.filter(geloest).length, vorab = !n && buch && (buch.titelVorab || {})[nr]; // gekürzter Titel, solange der volle zu viel verrät
        return $('button', { class: 'levelknopf' + (n ? '' : ' gesperrt'), disabled: !n,
          'aria-label': `Ab Kapitel ${nr} hören${n ? '' : ', noch nicht freigespielt'}`,
          onclick: () => { zu(); abspielen(k.liste.find(geloest)); } },
          $('span', { text: `${nr}. ${vorab ? vorab.titel : k.titel}` }), $('span', { class: 'sterne', text: n ? `${n}/${k.liste.length}` : '🔒' }));
      });
      return [lv && geloest(lv) ? weiterKnopf(p, () => abspielen(lv, p)) : null,
        $('p', { class: 'hinweis-klein', text: 'Die Geschichte, wie du sie im Spiel erlebst. Ab welchem Kapitel? Es läuft von selbst weiter, so weit du gespielt hast.' }),
        $('div', { class: 'hb-liste' }, eintraege)];
    }
    function inhaltOriginal() {
      if (!origFrei) return [$('p', { class: 'hinweis-klein', text: '🔒 Wird freigeschaltet, wenn du die ganze Geschichte durchgespielt hast: dann gibt es den vollständigen Originaltext als Hörbuch.' }),
        $('button', { text: '🔑 Freischaltcode eingeben', onclick: () => { zu(); codeFenster(buch, () => auswahl('original')); } })];
      const p = gemerkt('original', buch.id), kapVon = p && buch.original.find(k => k.teile.includes(p.pos));
      return [kapVon ? weiterKnopf(p, () => original(buch, kapVon.id, p)) : null,
        $('p', { class: 'hinweis-klein', text: `Der vollständige Text von ${buch.autor || 'dem Autor'} (${buch.ausgabe || 'Übersetzung ' + (buch.uebersetzung || 'Hartleben')}), ${buch.original.length} Kapitel, ca. ${Math.round(buch.original.reduce((a, k) => a + k.zeichen, 0) / 16.3 / 3600)} Stunden, mit den Bildern an passender Stelle.` }),
        $('div', { class: 'hb-liste' }, buch.original.map(k => $('button', { class: 'levelknopf' + (kapVon && kapVon.id === k.id ? ' aktuell' : ''), onclick: () => { zu(); original(buch, k.id); } },
          $('span', { text: buch.original.some(x => x.band > 1) ? `${k.band === 1 ? 'I' : 'II'}.${k.nr} ${k.titel}` : buch.original.length > 3 ? `${k.nr}. ${k.titel}` : k.titel }), $('span', { class: 'sterne', text: `${Math.round(k.zeichen / 16.3 / 60)} min` }))))];
    }
    const inhalt = $('div', { class: 'hb-inhalt' });
    const reiterKnopf = (id, text) => $('button', { class: 'hb-reiter' + (reiter === id ? ' aktiv' : ''), role: 'tab', 'aria-selected': String(reiter === id),
      text, onclick: () => { zu(); auswahl(id); } });
    inhalt.append(...(reiter === 'original' && mitOriginal ? inhaltOriginal() : inhaltSpiel()).filter(Boolean));
    o.append($('div', { class: 'karton hb-auswahl' },
      $('h2', { text: '🎧 Hörbuch' }),
      mitOriginal ? $('div', { class: 'hb-reiterleiste', role: 'tablist' }, reiterKnopf('spiel', 'Aus dem Spiel'), reiterKnopf('original', (origFrei ? '' : '🔒 ') + 'Original')) : null,
      inhalt,
      $('button', { text: 'Schließen', onclick: zu })));
    o.addEventListener('click', e => { if (e.target === o) zu(); });
    document.getElementById('spiel').append(o);
  }

  // Freischaltcode für die Original-Hörbücher (z. B. für Tester). Im Paket steht nur der SHA-256-Hash von „<paket>:<CODE>“.
  // Ein Code schaltet alle Bücher frei, deren Hash passt (Florian 22.12.2026: offen zugänglich, ein Tipp auf den gesperrten
  // Eintrag der Buchseite, im Hörbuch-Fenster und unter Einstellungen → Spielstand).
  // Das Repo ist öffentlich, der Code schützt also nur vor zufälligem Finden, nicht vor gezieltem Suchen.
  async function hash(t) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  function codeFeld(buch, fertig) {
    const feld = $('input', { type: 'text', class: 'hb-code', placeholder: 'Freischaltcode', autocomplete: 'off', autocapitalize: 'characters', 'aria-label': 'Freischaltcode' });
    const pruefen = async () => {
      const code = feld.value.trim().toUpperCase();
      if (!code) return;
      const st = Spiel.konto.stand(), frei = st.originalFrei = st.originalFrei || {}, ergebnis = {};
      let n = 0;
      try {
        for (const b of Buecher.alle()) {
          if (!b.originalCodeHash) continue;
          const pk = b.paket || b.id;
          if (!(pk in ergebnis)) ergebnis[pk] = (await hash(pk + ':' + code)) === b.originalCodeHash;
          if (ergebnis[pk]) { if (!frei[b.id]) n++; frei[b.id] = true; }
        }
      } catch (e) { /* ohne crypto.subtle */ }
      if (!Object.values(ergebnis).some(Boolean)) { Spiel.meldung('Code passt nicht'); return; }
      Spiel.konto.speichern();
      Spiel.meldung(n > 1 ? `📖 ${n} Original-Hörbücher freigeschaltet` : '📖 Original-Hörbuch freigeschaltet', 2500); fertig();
    };
    feld.addEventListener('keydown', e => { if (e.key === 'Enter') pruefen(); });
    return $('div', { class: 'hb-code-zeile' }, feld, $('button', { text: 'Einlösen', onclick: pruefen }));
  }

  function codeFenster(buch, fertig) {
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Originale freischalten' });
    o.append($('div', { class: 'karton' }, $('h2', { text: 'Originale freischalten' }), $('p', { class: 'hinweis-klein', text: 'Mit dem Code werden alle Original-Hörbücher und alle Bücher zum Lesen freigeschaltet.' }),
      codeFeld(buch, () => { o.remove(); fertig(); }), $('button', { text: 'Abbrechen', onclick: () => o.remove() })));
    document.getElementById('spiel').append(o); o.querySelector('input').focus();
  }

  // Original-Hörbuch ab Kapitel kapId bis zum Ende abspielen (Texte werden nachgeladen; vertonte Teile als Audio)
  async function original(buch, kapId, fortsetzen) {
    const ab = buch.original.findIndex(k => k.id === kapId), kap = buch.original.slice(Math.max(0, ab));
    let daten;
    try { daten = await Promise.all(kap.map(k => Buecher.ladeOriginal(buch.id, k.id))); }
    catch (e) { Spiel.meldung('Hörbuch konnte nicht geladen werden. Bitte mit dem Internet verbinden.', 3500); return; }
    const liste = [], baende = buch.original.some(x => x.band > 1), erzaehlungen = buch.original.length <= 3;
    for (const k of daten) k.teile.forEach((t, n) => liste.push({ art: 'original', pos: t.id, bild: t.bild, bilder: t.bilder, kopf: k.titel, text: t.text.replace(/\n/g, ' '),
      stand: `${baende ? (k.band === 1 ? 'Erster Band · ' : 'Zweiter Band · ') : ''}${erzaehlungen ? k.titel : 'Kapitel ' + k.nr} · ${n + 1}/${k.teile.length}`,
      meta: erzaehlungen ? k.titel : `${k.nr}. ${k.titel}`, album: baende ? `${k.band === 1 ? 'Erster' : 'Zweiter'} Band` : 'Original', buchTitel: buch.titel,
      audio: (buch.originalAudio || {})[t.id] }));
    // Beginnt das Buch ohne Bild (Nautilus, erster Teil), gleich das erste folgende zeigen statt eines leeren Schirms
    if (liste.length && !liste[0].bild && !liste[0].bilder) liste[0].bild = (liste.find(a => a.bild) || {}).bild;
    const start = fortsetzen ? Math.max(0, liste.findIndex(a => a.pos === fortsetzen.pos)) : 0;
    spielen(liste, { start, satz: fortsetzen && fortsetzen.satz, zeit: fortsetzen && fortsetzen.zeit, buchId: buch.id, merke: merker('original', buch.id) });
  }

  // Für andere Tonquellen (Vorlesen im Level, Fabelbuch): Hörbuch anhalten bzw. abfragen, ob es nebenbei läuft
  const stillHalten = () => { const l = Hoerbuch._lauf; if (l && l.laeuft()) l.pause(); };
  const nebenbei = () => { const l = Hoerbuch._lauf; return !!(l && l.mini() && l.laeuft()); };
  // Tempo aus den Einstellungen sofort auf ein laufendes Hörbuch anwenden
  const tempo = v => { const l = Hoerbuch._lauf; if (l && l.ton) l.ton.playbackRate = v; };
  window.Hoerbuch = { codeFenster, tempo, original, kopfknopf, auswahl, abspielen, spielen, saetze, stillHalten, nebenbei, _lauf: null };
})();
