/* Hörbuch-Modus: freigespielte Level als Bildfolge mit vorgelesenem Text, läuft von selbst weiter.
   Je Level zwei Abschnitte: Szene (Szenenbild) und Auflösung (Lösungsbild). Text aus lv.hoer (literarische
   Hörfassung, in den Kapiteldateien buecher/<id>/kapitel/kNN.js), sonst Szene/Auflösung des Levels. Vorlesen satzweise über die Sprachausgabe des Geräts;
   ohne Sprachausgabe läuft die Folge nach Lesezeit weiter. Öffentlich: Hoerbuch.kopfknopf() (Knopf neben ⚙), Hoerbuch.auswahl(), Hoerbuch.abspielen(lv). */
(function () {
  'use strict';
  const $ = (...a) => Spiel.hilfen.$(...a);
  const geloest = lv => (Spiel.konto.stand().sterne[lv.id] || 0) > 0;
  const PAUSE_ABSCHNITT = 1200, PAUSE_SATZ = 250;
  const MODI = ['untertitel', 'ganz', 'aus'], MODI_NAME = ['Untertitel', 'Ganzer Text', 'Ohne Text'];

  function abschnitte(alle, abLevel) {
    const liste = [];
    const start = Math.max(0, alle.findIndex(l => l.id === abLevel.id));
    let kap = null;
    for (const lv of alle.slice(start)) {
      const h = lv.hoer || {};
      if (lv.kapitel !== kap) {
        kap = lv.kapitel;
        liste.push({ lv, art: 'kapitel', bild: lv.bild, titel: `Kapitel ${lv.kapitel}`, text: `Kapitel ${lv.kapitel}. ${lv.kapitelTitel}.` });
      }
      const au = ((Buecher.get(lv.buchId) || {}).audio || {})[lv.id] || {}; // vertonte Fassung, falls vorhanden
      liste.push({ lv, art: 'szene', bild: lv.bild, titel: lv.titel, text: h.szene || lv.szene, audio: au.szene });
      liste.push({ lv, art: 'aufloesung', bild: lv.bildLoesung || lv.bild, titel: lv.titel, text: h.aufloesung || lv.aufloesung, audio: au.aufloesung });
    }
    return liste;
  }

  // Text in Sätze teilen (Satzzeichen, auch vor schließenden Anführungszeichen).
  function saetze(text) {
    const roh = (String(text).replace(/\s+/g, ' ').match(/[^.!?…]+(?:[.!?…]+[“”"‘’»«)]*|$)/g) || []).map(s => s.trim()).filter(Boolean);
    // Abkürzungen und Initialen („J. B. Hobson“, „St. Malo“, „z. B.“, „17. Mai“) nicht als Satzende werten.
    const abk = /(?:^|\s)(?:[A-ZÄÖÜa-zäöü]|Dr|St|Kap|Bd|Nr|ca|usw|bzw|vgl|Mr|Mrs|Hr|\d{1,2})\.$/;
    const aus = [];
    for (const t of roh) {
      if (aus.length && (abk.test(aus[aus.length - 1]) || /^[a-zäöüß0-9]/.test(t))) aus[aus.length - 1] += ' ' + t; else aus.push(t);
    }
    return aus;
  }

  // Lädt die nötigen Kapitel nach (Buecher.alleVoll) und startet dann.
  function abspielen(abLevel) {
    const geloeste = Spiel.levels().filter(geloest);
    const ab = Math.max(0, geloeste.findIndex(l => l.id === abLevel.id));
    return Buecher.alleVoll(geloeste.slice(ab)).then(alle => starten(alle, abLevel),
      () => Spiel.meldung('Kapitel konnten nicht geladen werden. Bitte mit dem Internet verbinden.', 3500));
  }
  function starten(alle, abLevel) {
    const liste = abschnitte(alle, abLevel);
    if (!liste.length) { Spiel.meldung('Noch kein Level gelöst'); return; }
    const tts = 'speechSynthesis' in window;
    // Vertonte Abschnitte laufen über ein Audio-Element: spielt auch bei ausgeschaltetem Bildschirm weiter und
    // erscheint mit Knöpfen auf dem Sperrbildschirm (Media Session). Ohne Datei: Gerätestimme (nur bei Bildschirm an).
    const mitAudio = liste.some(a => a.audio);
    const ton = new Audio(); ton.preload = 'auto';
    const ms = navigator.mediaSession;
    let modus = 0, i = 0, satz = 0, laeuft = true, marke = 0, uhr = null, sperre = null, wechsel = 0;

    const bildA = $('div', { class: 'hb-bild sichtbar' }), bildB = $('div', { class: 'hb-bild' });
    const titel = $('div', { class: 'hb-titel' }), text = $('div', { class: 'hb-text' }), stand = $('div', { class: 'hb-stand' });
    const knopfPause = $('button', { class: 'hb-gross', 'aria-label': 'Pause', text: '❚❚', onclick: () => laeuft ? pause() : weiter() });
    const schirm = $('div', { class: 'schirm hoerbuch', role: 'region', 'aria-label': 'Hörbuch' },
      bildA, bildB,
      $('div', { class: 'hb-oben' },
        $('button', { 'aria-label': 'Hörbuch schließen', text: '✕', onclick: schliessen }), stand),
      $('div', { class: 'hb-unten' }, titel, text,
        $('div', { class: 'hb-knoepfe' },
          $('button', { 'aria-label': 'Zurück', text: '⏮', onclick: () => springe(i - 1) }),
          knopfPause,
          $('button', { 'aria-label': 'Weiter', text: '⏭', onclick: () => springe(i + 1) }),
          $('button', { 'aria-label': 'Text ein- oder ausblenden', class: 'hb-klein', text: 'Aa',
            onclick: () => { modus = (modus + 1) % MODI.length; schirm.dataset.text = MODI[modus]; Spiel.meldung(MODI_NAME[modus], 1000); markiere(); } }))));
    schirm.dataset.text = MODI[modus];

    function zeigeBild(url) {
      const alt = wechsel % 2 ? bildB : bildA, neu = wechsel % 2 ? bildA : bildB;
      if (alt.dataset.url === url) return;
      wechsel++;
      neu.dataset.url = url; neu.style.backgroundImage = `url('${url}')`;
      neu.classList.toggle('links', wechsel % 2 === 0);
      neu.classList.remove('zoom'); void neu.offsetWidth; neu.classList.add('zoom'); // Kamerafahrt neu starten
      neu.classList.add('sichtbar'); alt.classList.remove('sichtbar');
    }

    function zeigeAbschnitt() {
      const a = liste[i];
      zeigeBild(a.bild);
      schirm.classList.toggle('kapitelkarte', a.art === 'kapitel');
      titel.textContent = a.art === 'kapitel' ? a.lv.kapitelTitel : a.titel;
      const teile = saetze(a.text);
      text.replaceChildren(...teile.map(s => $('span', { class: 'hb-satz', text: s + ' ' })));
      stand.textContent = `Kapitel ${a.lv.kapitel} · ${a.art === 'kapitel' ? 'Beginn' : a.lv.level + '. ' + a.lv.titel}`;
      return teile;
    }

    let teile = [], tonGeladen = null;
    function starte(n) {
      halt();
      i = n; satz = 0; teile = zeigeAbschnitt(); markiere(); sperrbild();
      if (laeuft) sprich();
    }
    // Sperrbildschirm / Benachrichtigung: Titel, Bild, Knöpfe
    function sperrbild() {
      if (!ms || typeof MediaMetadata === 'undefined') return;
      const a = liste[i], buch = Buecher.get(a.lv.buchId) || {};
      try {
        ms.metadata = new MediaMetadata({ title: a.art === 'kapitel' ? `Kapitel ${a.lv.kapitel}: ${a.lv.kapitelTitel}` : `${a.lv.level}. ${a.titel}`,
          artist: buch.titel || '', album: `Kapitel ${a.lv.kapitel}`,
          artwork: a.bild && !/\.svg$/.test(a.bild) ? [{ src: new URL(a.bild, location.href).href, sizes: '756x1344', type: 'image/webp' }] : [] });
      } catch (e) { /* ältere Browser */ }
    }
    if (ms) {
      const setze = (art, f) => { try { ms.setActionHandler(art, f); } catch (e) { /* nicht unterstützt */ } };
      setze('play', () => weiter()); setze('pause', () => pause());
      setze('previoustrack', () => springe(i - 1)); setze('nexttrack', () => springe(i + 1));
    }
    ton.addEventListener('ended', () => { if (laeuft && liste[i] && liste[i].audio === tonGeladen) springe(i + 1); });
    ton.addEventListener('error', () => { if (liste[i] && liste[i].audio === tonGeladen && tonGeladen) { tonGeladen = null; liste[i].audio = null; if (laeuft) sprich(); } });
    // Satzmarkierung beim Audio: grob nach Zeichenanteil
    ton.addEventListener('timeupdate', () => {
      if (!ton.duration || !teile.length) return;
      const ziel = ton.currentTime / ton.duration * teile.reduce((s, t) => s + t.length, 0);
      let n = 0, s = 0; while (n < teile.length - 1 && s + teile[n].length < ziel) s += teile[n++].length;
      if (n !== satz) { satz = n; markiere(); }
    });
    function springe(n) { if (n < 0) n = 0; if (n >= liste.length) return ende(); starte(n); }

    function halt() {
      marke++; clearTimeout(uhr);
      if (tts) speechSynthesis.cancel();
      ton.pause();
    }
    function markiere() {
      text.querySelectorAll('.hb-satz').forEach((s, k) => s.classList.toggle('jetzt', k === satz));
      const s = text.children[satz]; if (s && s.scrollIntoView) s.scrollIntoView({ block: 'nearest' });
    }
    function sprich() {
      const a = liste[i];
      if (a.audio) {
        if (tonGeladen !== a.audio) { tonGeladen = a.audio; ton.src = a.audio; }
        if (ms) ms.playbackState = 'playing';
        ton.play().catch(() => { tonGeladen = null; a.audio = null; sprich(); });
        return;
      }
      // Kapitelkarte ohne Ton: bei dunklem Bildschirm gleich weiter, sonst kurz zeigen
      if (a.art === 'kapitel' && mitAudio) { uhr = setTimeout(() => springe(i + 1), document.hidden ? 0 : 2500); return; }
      if (satz >= teile.length) { uhr = setTimeout(() => springe(i + 1), PAUSE_ABSCHNITT); return; }
      markiere();
      const m = ++marke, t = teile[satz];
      const fertig = () => { if (m !== marke) return; clearTimeout(uhr); satz++; uhr = setTimeout(sprich, PAUSE_SATZ); };
      const lesezeit = 1500 + t.length * 75;
      if (!tts) { uhr = setTimeout(fertig, lesezeit); return; }
      const u = new SpeechSynthesisUtterance(t);
      u.lang = 'de-DE'; u.rate = (window.Einst && Einst.wert('vorleseTempo')) || 0.95;
      const stimme = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith('de'));
      if (stimme) u.voice = stimme;
      let begonnen = false;
      u.onstart = () => { begonnen = true; clearTimeout(uhr); uhr = setTimeout(fertig, 4000 + t.length * 250); };
      u.onend = u.onerror = fertig;
      speechSynthesis.speak(u);
      // Spricht das Gerät nicht (keine Stimme), läuft die Folge nach Lesezeit weiter.
      uhr = setTimeout(() => { if (!begonnen) { speechSynthesis.cancel(); fertig(); } }, lesezeit);
    }

    function pause() { laeuft = false; halt(); if (ms) ms.playbackState = 'paused'; knopfPause.textContent = '▶'; knopfPause.setAttribute('aria-label', 'Abspielen'); schirm.classList.add('pausiert'); }
    function weiter() { laeuft = true; knopfPause.textContent = '❚❚'; knopfPause.setAttribute('aria-label', 'Pause'); schirm.classList.remove('pausiert'); sprich(); }
    function ende() {
      halt(); laeuft = false;
      text.replaceChildren($('p', { text: 'Ende der freigespielten Geschichte.' }),
        $('button', { class: 'haupt', text: 'Zur Kapitelübersicht', onclick: schliessen }));
      titel.textContent = ''; knopfPause.textContent = '▶';
    }
    function schliessen() {
      halt(); laeuft = false; ton.removeAttribute('src'); ton.load();
      if (ms) { ms.metadata = null; ['play', 'pause', 'previoustrack', 'nexttrack'].forEach(a => { try { ms.setActionHandler(a, null); } catch (e) { /* egal */ } }); }
      if (sperre) { sperre.release().catch(() => {}); sperre = null; }
      if (window.Klang) Klang.ducken(false);
      document.removeEventListener('visibilitychange', sichtbar);
      Spiel.uebersicht();
    }
    // Bildschirm anlassen, solange das Hörbuch läuft (wo der Browser das kann).
    function wachHalten() { if (navigator.wakeLock && document.visibilityState === 'visible') navigator.wakeLock.request('screen').then(s => { sperre = s; }).catch(() => {}); }
    function sichtbar() { if (document.visibilityState === 'visible' && !sperre) wachHalten(); }

    Spiel.zeige(schirm);
    if (window.Klang) Klang.ducken(true);
    // Mit Gerätestimme Bildschirm anlassen (die Stimme verstummt sonst); mit Audio darf er ausgehen.
    if (!mitAudio) { wachHalten(); document.addEventListener('visibilitychange', sichtbar); Spiel.meldung('Tipp: Bei ausgeschaltetem Bildschirm liest nur das vertonte Hörbuch weiter.', 3500); }
    if (tts) speechSynthesis.getVoices();
    starte(0);
    Hoerbuch._lauf = { schirm, abschnitte: liste, index: () => i, pause, weiter, springe, ton };
  }

  // Knopf neben den Einstellungen: wählt das Kapitel, ab dem gehört wird (nur Kapitel mit gelösten Leveln).
  function kopfknopf() {
    return $('button', { class: 'hb-kopf', 'aria-label': 'Als Hörbuch anhören', text: '🎧', onclick: auswahl });
  }
  function auswahl() {
    const kapitel = {};
    for (const l of Spiel.levels()) (kapitel[l.kapitel] = kapitel[l.kapitel] || { titel: l.kapitelTitel, liste: [] }).liste.push(l);
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Hörbuch' });
    const zu = () => o.remove();
    const eintraege = Object.entries(kapitel).map(([nr, k]) => {
      const n = k.liste.filter(geloest).length;
      return $('button', { class: 'levelknopf' + (n ? '' : ' gesperrt'), disabled: !n,
        'aria-label': `Ab Kapitel ${nr} hören${n ? '' : ', noch nicht freigespielt'}`,
        onclick: () => { zu(); abspielen(k.liste.find(geloest)); } },
        $('span', { text: `${nr}. ${k.titel}` }), $('span', { class: 'sterne', text: n ? `${n}/${k.liste.length}` : '🔒' }));
    });
    o.append($('div', { class: 'karton hb-auswahl' },
      $('h2', { text: '🎧 Hörbuch' }),
      $('p', { text: 'Ab welchem Kapitel? Es läuft danach von selbst weiter, so weit du gespielt hast.' }),
      $('div', { class: 'hb-liste' }, eintraege),
      $('button', { text: 'Abbrechen', onclick: zu })));
    o.addEventListener('click', e => { if (e.target === o) zu(); });
    document.getElementById('spiel').append(o);
  }

  window.Hoerbuch = { kopfknopf, auswahl, abspielen, saetze, _lauf: null };
})();
