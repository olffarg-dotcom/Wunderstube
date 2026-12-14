/* Menüs: Startseite, Geschichten (Bücherregal), Einstellungen, Über das Spiel.
   Geräte-Einstellungen (Klang, Darstellung) liegen getrennt vom Spielstand und werden nicht abgeglichen;
   „Ruhige Fahrt“ gehört zum Spielstand (stand.ruhig) und wandert beim Abgleich mit. */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;
  const K = Spiel.konto;
  const EINST = 'geschichten-spiel.einst.v1';
  const STANDARD = { thema: 'system', schrift: 'normal', ton: 'holz', tonLaut: 0.6, musik: 'ort', musikLaut: 0.35, vibration: true, vorleseTempo: 0.95 };

  // ---------- Einstellungen (Gerät) ----------
  let einst = Object.assign({}, STANDARD);
  try { Object.assign(einst, JSON.parse(localStorage.getItem(EINST)) || {}); } catch (e) { /* Standard */ }
  const merken = () => { try { localStorage.setItem(EINST, JSON.stringify(einst)); } catch (e) { /* privat */ } };
  const dunkelMq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function anwenden() {
    const dunkel = einst.thema === 'dunkel' || (einst.thema === 'system' && dunkelMq && dunkelMq.matches);
    document.documentElement.dataset.thema = dunkel ? 'dunkel' : 'hell';
    document.documentElement.dataset.schrift = einst.schrift;
    document.documentElement.dataset.bewegung = einst.bewegung === 'wenig' || (einst.bewegung == null && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'wenig' : 'normal';
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = dunkel ? '#15120e' : '#1d2a33';
    if (window.Klang) Klang.einstellen({ ton: einst.ton, tonLaut: einst.tonLaut, musik: einst.musik, musikLaut: einst.musikLaut });
  }
  if (dunkelMq && dunkelMq.addEventListener) dunkelMq.addEventListener('change', anwenden);
  window.Einst = {
    wert: k => einst[k],
    setzen(k, v) { einst[k] = v; merken(); anwenden(); }
  };
  anwenden();

  // ---------- Tippgeräusch bei jeder Berührung von Bedienelementen ----------
  const TIPPBAR = 'button, input, label, summary, select, .karte, .lr-stueck, .tt-teil, .bh-wagen, .zelle, .such-bild, .wd-brett, [data-ton]';
  document.addEventListener('pointerdown', e => {
    if (!window.Klang) return;
    Klang.wecken(); // erste Berührung schaltet den Ton frei (Browser-Regel)
    const z = e.target && e.target.closest ? e.target.closest(TIPPBAR) : null;
    if (z && !z.disabled && !z.closest('[data-still]')) Klang.tipp();
  }, { capture: true, passive: true });

  // ---------- Bausteine ----------
  const kopf = (zurueck, titel, rechts) => $('div', { class: 'kopfzeile' },
    zurueck ? $('button', { 'aria-label': 'Zurück', text: '←', onclick: zurueck }) : $('span'),
    titel ? $('span', { class: 'kopf-titel', text: titel }) : $('span'),
    rechts || $('span'));
  const zahnrad = zurueck => $('button', { 'aria-label': 'Einstellungen', class: 'zahnrad', text: '⚙', onclick: () => einstellungen(zurueck) });
  const sterneIn = lvs => lvs.reduce((a, l) => a + (K.stand().sterne[l.id] || 0), 0);

  // Bücherregal: aktive Geschichte plus angekündigte (Kandidaten aus dem Konzept, noch ohne Inhalt)
  const BUECHER = [
    { id: 'nautilus', titel: 'Zwanzigtausend Meilen unter dem Meer', autor: 'Jules Verne', aktiv: true },
    { id: 'schatzinsel', titel: 'Die Schatzinsel', autor: 'Robert Louis Stevenson' },
    { id: 'silbersee', titel: 'Der Schatz im Silbersee', autor: 'Karl May' }
  ];

  // ---------- Startseite ----------
  function start() {
    if (window.Klang) Klang.ort('start');
    if (window.Zeitvertreib && Zeitvertreib._anhalten) Zeitvertreib._anhalten();
    const st = K.stand(), lvs = Spiel.levels(), akt = Spiel.aktuellesLevel();
    const heute = new Date().toLocaleDateString('sv');
    const tag = st.rpTag && st.rpTag.datum === heute ? st.rpTag.n : 0;
    const begonnen = lvs.some(l => st.sterne[l.id] > 0 || (st.bezahlt || {})[l.id]);
    Spiel.zeige($('div', { class: 'schirm uebersicht startseite' },
      kopf(null, '', zahnrad(start)),
      $('div', { class: 'start-titel' },
        $('h1', { text: 'Wunderstube' }),
        $('p', { class: 'unter', text: 'Alte Geschichten · kleine Spiele' })),
      $('div', { class: 'konto' },
        $('span', { class: 'werte', text: `◉ ${st.perlen} Perlen` }),
        $('span', { class: 'werte rp', text: K.rpText() })),
      begonnen && akt ? $('button', { class: 'haupt weiter-knopf', onclick: () => mitHinweis(() => Spiel.reise(akt)) },
        $('span', { class: 'klein', text: 'Weiterlesen' }),
        $('span', { text: `Kapitel ${akt.kapitel} · ${akt.level}. ${akt.titel}` })) : null,
      $('div', { class: 'start-kacheln' },
        window.Zeitvertreib ? $('button', { class: 'start-kachel', onclick: () => Zeitvertreib.sammlung() },
          symbol('traenke'),
          $('span', { class: 'k-titel', text: 'Die Wunderstube' }),
          $('span', { class: 'k-text', text: 'Kleine Spiele aus Märchen und Abenteuern' }),
          $('span', { class: 'k-stand', text: `Heute ${tag}/${K.regeln.rpTagZeitvertreib} Reisepunkte verdient` })) : null,
        $('button', { class: 'start-kachel', onclick: geschichten },
          symbol('buch'),
          $('span', { class: 'k-titel', text: 'Geschichten' }),
          $('span', { class: 'k-text', text: 'Klassiker zum Mitspielen' }),
          $('span', { class: 'k-stand', text: `${BUECHER.filter(b => b.aktiv).length} Geschichte · ★ ${sterneIn(lvs)}` })),
        window.Kabinett ? $('button', { class: 'start-kachel', onclick: () => Kabinett.zeigen(start) },
          $('span', { class: 'k-sym', 'aria-hidden': 'true', text: ['⚓', '🧭', '☸', '♛'][Kabinett.rang(st.ep || 0).stufe] }),
          $('span', { class: 'k-titel', text: 'Kabinett' }),
          $('span', { class: 'k-text', text: 'Dein Leser, Eigenschaften, Sammlung, Logbuch' }),
          $('span', { class: 'k-stand', text: `${Kabinett.rang(st.ep || 0).name} · ${st.ep || 0} EP` })) : null),
      $('div', { class: 'start-fuss' },
        $('button', { text: '⚙ Einstellungen', onclick: () => einstellungen(start) }),
        $('button', { text: 'ⓘ Über das Spiel', onclick: () => ueber(start) })),
      $('button', { class: 'rueckmelde-knopf', text: '✉ Rückmeldung geben', onclick: () => rueckmeldung('Startseite') })
    ));
    if (!st.eingefuehrt) einfuehrung();
  }

  // ---------- Einführung beim ersten Start ----------
  const EINFUEHRUNG = [
    ['Willkommen in der Wunderstube', 'Hier spielst du alte Geschichten nach – Kapitel für Kapitel, so wie sie im Buch stehen. Dazu gibt es kleine Spiele für zwischendurch.'],
    ['Geschichten', 'Jedes Level beginnt mit einer Szene zum Lesen oder Vorlesen. Danach löst du ein Rätsel, und die Geschichte geht weiter. Alles, was du zum Lösen brauchst, steht in der Szene.'],
    ['Reisepunkte ⛵', 'Der erste Besuch eines Levels kostet 1 Reisepunkt. Sie laden sich von selbst auf (1 je 30 Minuten). Wiederholen ist immer kostenlos.'],
    ['Die Wunderstube', 'In den kleinen Spielen verdienst du Reisepunkte und Perlen. Mit Perlen kaufst du Tipps und trainierst im Kabinett die Eigenschaften deines Lesers.'],
    ['Einstellungen ⚙', 'Dort findest du Ruhige Fahrt (ohne Zeitdruck), Hell/Dunkel, Töne, Musik und das Sichern deines Spielstands.']
  ];
  function einfuehrung(i = 0) {
    const [titel, text] = EINFUEHRUNG[i], letzte = i === EINFUEHRUNG.length - 1;
    const fertig = () => { K.stand().eingefuehrt = true; K.speichern(); };
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': titel },
      $('div', { class: 'karton einfuehrung' },
        $('div', { class: 'punkte', 'aria-hidden': 'true', text: EINFUEHRUNG.map((_, k) => k === i ? '●' : '○').join(' ') }),
        $('h2', { text: titel }), $('p', { text }),
        $('button', { class: 'haupt', text: letzte ? 'Los geht’s' : 'Weiter', onclick: () => { o.remove(); if (letzte) fertig(); else einfuehrung(i + 1); } }),
        letzte ? null : $('button', { text: 'Überspringen', onclick: () => { o.remove(); fertig(); } })));
    document.getElementById('spiel').append(o);
  }

  // ---------- Rückmeldung (E-Mail mit Gerätedaten) ----------
  const KONTAKT = 'wohlzeit.app@gmail.com';
  const fehlerLog = [];
  window.addEventListener('error', e => { fehlerLog.push(`${e.message} (${(e.filename || '').split('/').pop()}:${e.lineno})`); if (fehlerLog.length > 5) fehlerLog.shift(); });
  window.addEventListener('unhandledrejection', e => { fehlerLog.push('Promise: ' + (e.reason && e.reason.message || e.reason)); if (fehlerLog.length > 5) fehlerLog.shift(); });
  function rueckmeldung(wo) {
    const st = K.stand(), akt = Spiel.aktuellesLevel();
    const daten = [
      '', '', '— bitte oben schreiben; die Angaben unten helfen bei der Fehlersuche —',
      `Version: ${window.SPIEL_VERSION || '?'}`, `Ort: ${wo || '?'}`,
      `Fortschritt: ${akt ? `Kapitel ${akt.kapitel}, Level ${akt.level}` : '?'} · ${st.ep || 0} EP`,
      `Gerät: ${navigator.userAgent}`, `Bildschirm: ${screen.width}×${screen.height}, Fenster ${innerWidth}×${innerHeight}`,
      `Darstellung: ${einst.thema}, Schrift ${einst.schrift}`,
      fehlerLog.length ? 'Letzte Fehler: ' + fehlerLog.join(' | ') : ''].join('\n');
    location.href = `mailto:${KONTAKT}?subject=${encodeURIComponent('Wunderstube – Rückmeldung')}&body=${encodeURIComponent(daten)}`;
  }
  function symbol(name) {
    const e = $('span', { class: 'k-sym' });
    const s = window.WS_SYMBOL && WS_SYMBOL.svg(name);
    if (s) e.innerHTML = s; else e.textContent = name === 'buch' ? '📖' : '✦';
    return e;
  }

  // ---------- Hinweis zu den alten Geschichten (freigegeben 14.12.2026) ----------
  const HINWEIS = [
    'Die Geschichten in diesem Spiel sind weit über hundert Jahre alt. Sie folgen dem Originaltext und spiegeln das Denken ihrer Zeit wider – auch dort, wo es aus heutiger Sicht falsch, verletzend oder abwertend ist, etwa im Blick auf andere Völker, auf Tiere oder auf Gewalt.',
    'Solche Stellen geben nicht die Meinung des Entwicklers wieder. Sie sind kein Vorbild und keine Anleitung für heutiges Handeln.',
    'Wir zeigen die Werke so, wie sie geschrieben wurden: zum Lesen, Staunen und Nachdenken.'
  ];
  const ALTER = 'Empfohlen ab 12 Jahren.';
  function hinweisZeigen(weiter) {
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Hinweis zu den Geschichten' },
      $('div', { class: 'karton einfuehrung hinweis-alt' },
        $('h2', { text: 'Hinweis zu den Geschichten' }),
        HINWEIS.map(t => $('p', { text: t })),
        $('p', {}, $('b', { text: ALTER })),
        $('button', { class: 'haupt', text: weiter ? 'Verstanden – weiter' : 'Schließen', onclick: () => {
          o.remove();
          if (weiter) { K.stand().hinweisGelesen = true; K.speichern(); weiter(); }
        } })));
    document.getElementById('spiel').append(o);
  }
  function mitHinweis(weiter) {
    if (K.stand().hinweisGelesen) weiter(); else hinweisZeigen(weiter);
  }

  // ---------- Geschichten ----------
  function geschichten() {
    const lvs = Spiel.levels(), st = K.stand();
    const kapitel = new Set(lvs.map(l => l.kapitel)).size, fertig = lvs.filter(l => st.sterne[l.id] > 0).length;
    Spiel.zeige($('div', { class: 'schirm uebersicht regal' },
      kopf(start, 'Geschichten', zahnrad(geschichten)),
      BUECHER.map(b => $('button', { class: 'buch' + (b.aktiv ? '' : ' bald'), disabled: !b.aktiv, onclick: () => b.aktiv && mitHinweis(() => Spiel.uebersicht()) },
        $('span', { class: 'buch-ruecken', 'aria-hidden': 'true' }),
        $('span', { class: 'buch-text' },
          $('span', { class: 'b-titel', text: b.titel }),
          $('span', { class: 'b-autor', text: b.autor }),
          $('span', { class: 'b-stand', text: b.aktiv ? `${kapitel} Kapitel spielbar · ${fertig}/${lvs.length} Level · ★ ${sterneIn(lvs)}` : 'in Vorbereitung' })))),
      $('p', { class: 'hinweis-klein', text: 'Alle Geschichten sind gemeinfrei und folgen dem Originaltext. ' + ALTER },
        $('button', { class: 'link', text: 'Hinweis lesen', onclick: () => hinweisZeigen() }))
    ));
  }

  // ---------- Einstellungen ----------
  function wahl(name, optionen, aktuell, bei, probe) {
    return $('div', { class: 'wahl', role: 'radiogroup' }, optionen.map(([wert, titel, text]) => {
      const id = `${name}-${wert}`;
      const inp = $('input', { type: 'radio', name, id, value: wert, checked: aktuell === wert,
        onchange: () => { bei(wert); if (probe) probe(wert); } });
      return $('label', { class: 'wahl-zeile', for: id }, inp,
        $('span', {}, $('b', { text: titel }), text ? $('span', { class: 'hinweis-klein', text: ' – ' + text }) : null));
    }));
  }
  const schalter = (id, text, hinweis, an, bei) => $('label', { class: 'schalter', for: id },
    $('input', { type: 'checkbox', id, checked: !!an, onchange: e => bei(e.target.checked) }),
    $('span', {}, text, hinweis ? $('span', { class: 'hinweis-klein', text: ` (${hinweis})` }) : null));
  const regler = (id, text, wert, bei) => $('label', { class: 'regler', for: id }, $('span', { text }),
    $('input', { type: 'range', id, min: 0, max: 1, step: 0.05, value: wert, 'data-still': true, oninput: e => bei(+e.target.value) }));

  function einstellungen(zurueck) {
    zurueck = zurueck || start;
    const st = K.stand();
    const sek = (titel, ...inhalt) => $('section', { class: 'einst-sek' }, $('h2', { text: titel }), inhalt);
    Spiel.zeige($('div', { class: 'schirm uebersicht einstellungen' },
      kopf(zurueck, 'Einstellungen'),
      sek('Spielen',
        schalter('e-ruhig', 'Ruhige Fahrt', 'ohne Zeitdruck in den Geschichten, 3 Sterne bleiben möglich', st.ruhig,
          v => { st.ruhig = v; K.speichern(); }),
        'vibrate' in navigator ? schalter('e-vib', 'Vibration bei Fehlern', null, einst.vibration, v => Einst.setzen('vibration', v)) : null),
      sek('Darstellung',
        schalter('e-bewegung', 'Weniger Bewegung', 'keine Animationen', einst.bewegung === 'wenig', v => Einst.setzen('bewegung', v ? 'wenig' : 'normal')),
        wahl('thema', [['hell', 'Hell'], ['dunkel', 'Dunkel'], ['system', 'Wie das Gerät']], einst.thema, v => Einst.setzen('thema', v)),
        $('h3', { text: 'Schriftgröße' }),
        wahl('schrift', [['normal', 'Normal'], ['gross', 'Groß']], einst.schrift, v => Einst.setzen('schrift', v))),
      window.Klang ? sek('Töne',
        $('p', { class: 'hinweis-klein', text: 'Geräusch beim Antippen. Antippen spielt eine Probe.' }),
        wahl('ton', Klang.TOENE, einst.ton, v => Einst.setzen('ton', v), v => setTimeout(() => Klang.probe(v), 30)),
        regler('e-tonlaut', 'Lautstärke Töne', einst.tonLaut, v => { Einst.setzen('tonLaut', v); Klang.probe(); })) : null,
      window.Klang ? sek('Musik',
        $('p', { class: 'hinweis-klein', text: 'Ruhige Musik, im Spiel erzeugt. Eigene Stücke, nicht aus dem Buch.' }),
        wahl('musik', Klang.STUECKE, einst.musik, v => {
          Einst.setzen('musik', v);
          if (v === 'ort') Klang.ort('start'); // in den Einstellungen klingt „Passend zum Ort“ wie die Startseite
        }),
        regler('e-musiklaut', 'Lautstärke Musik', einst.musikLaut, v => Einst.setzen('musikLaut', v))) : null,
      sek('Vorlesen',
        wahl('tempo', [[0.8, 'Langsam'], [0.95, 'Normal'], [1.15, 'Schnell']].map(([w, t]) => [String(w), t]), String(einst.vorleseTempo),
          v => Einst.setzen('vorleseTempo', +v)),
        $('button', { text: '🔊 Probe', onclick: () => { if (!Spiel.vorlesen.sprechen('Arronax stand am Achterdeck und blickte auf das Meer.')) Spiel.meldung('Sprachausgabe auf diesem Gerät nicht verfügbar'); } })),
      sek('Offline spielen', offlineBereich(() => einstellungen(zurueck))),
      sek('App installieren', installBereich(() => einstellungen(zurueck))),
      sek('Spielstand', window.Sync ? Sync.bereich(() => einstellungen(zurueck)) : null),
      sek('Hilfe und Rückmeldung',
        $('button', { text: '✉ Rückmeldung oder Fehler melden', onclick: () => rueckmeldung('Einstellungen') }),
        $('button', { text: '↺ Einführung noch einmal zeigen', onclick: () => einfuehrung() }),
        $('button', { text: 'ⓘ Quellen, Datenschutz, Version', onclick: () => ueber(() => einstellungen(zurueck)) }))
    ));
  }

  // ---------- Alle Bilder offline laden ----------
  // Der Service Worker speichert Bilder sonst erst beim ersten Ansehen. Hier werden alle Szenen- und Lösungsbilder vorab geladen.
  const CACHE = 'wunderstube-v1';
  function alleBilder() {
    const s = new Set();
    for (const l of Spiel.levels()) { if (l.bild) s.add(l.bild); if (l.bildLoesung) s.add(l.bildLoesung); }
    return [...s].filter(b => !/\.svg$/.test(b));
  }
  function offlineBereich(neu) {
    const p = t => $('p', { class: 'hinweis-klein', text: t });
    if (!('caches' in window) || location.protocol === 'file:') return $('div', {}, p('Offline-Speicher gibt es nur in der installierten App bzw. über die Internetadresse.'));
    const liste = alleBilder(), info = p(`Lädt alle ${liste.length} Bilder der Geschichte vorab (ca. ${Math.round(liste.length * 0.28)} MB), damit du auch ohne Internet weiterspielen kannst. Spiele und Texte sind schon offline verfügbar.`);
    const status = p('');
    const knopf = $('button', { class: 'haupt', text: '⤓ Alle Bilder laden', onclick: async () => {
      knopf.disabled = true;
      const c = await caches.open(CACHE); let n = 0, fehler = 0, bytes = 0;
      for (const b of liste) {
        try { if (!(await c.match(b))) { const r = await fetch(b); if (!r.ok) throw 0; bytes += +(r.headers.get('content-length') || 0); await c.put(b, r); } }
        catch (e) { fehler++; }
        n++; if (n % 5 === 0 || n === liste.length) status.textContent = `${n} von ${liste.length} geladen${fehler ? `, ${fehler} fehlgeschlagen` : ''}…`;
      }
      status.textContent = fehler ? `Fertig, aber ${fehler} Bilder fehlen (Internet prüfen und erneut tippen).` : `Fertig: alle ${liste.length} Bilder sind auf dem Gerät.`;
      knopf.disabled = false; if (window.Klang && !fehler) Klang.ereignis('erfolg');
    } });
    caches.open(CACHE).then(async c => { let da = 0; for (const b of liste) if (await c.match(b)) da++; if (!status.textContent) status.textContent = `Schon auf dem Gerät: ${da} von ${liste.length}.`; }).catch(() => {});
    return $('div', { class: 'sync' }, info, knopf, status);
  }

  // ---------- App installieren (Startbildschirm / Desktop) ----------
  // Chrome/Edge/Samsung liefern ein Installations-Angebot (beforeinstallprompt, in index.html aufgefangen);
  // iPhone/iPad und Safari kennen das nicht, dort zeigen wir die Handgriffe.
  const SPIEL_URL = 'https://olffarg-dotcom.github.io/Wunderstube/';
  window.addEventListener('appinstalled', () => { window.__installAngebot = null; window.__installiertJetzt = true; Spiel.meldung('Wunderstube ist installiert', 3000); });
  function installBereich(neu) {
    const ua = navigator.userAgent || '';
    const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const installiert = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    const p = t => $('p', { class: 'hinweis-klein', text: t });
    let inhalt;
    if (installiert) inhalt = [p('Das Spiel läuft bereits als installierte App.')];
    else if (window.__installiertJetzt) inhalt = [p('Installiert – du findest die Wunderstube jetzt auf dem Startbildschirm bzw. Desktop.')];
    else if (location.protocol === 'file:') inhalt = [p(`Installieren geht nur über die Internetadresse: ${SPIEL_URL}`)];
    else if (window.__installAngebot) inhalt = [
      p('Legt die Wunderstube als App auf den Startbildschirm bzw. den Desktop. Sie startet dann ohne Browserleiste und läuft auch offline.'),
      $('button', { class: 'haupt', text: '⤓ Wunderstube installieren', onclick: async () => {
        const a = window.__installAngebot; if (!a) return neu();
        a.prompt(); try { const w = await a.userChoice; if (w && w.outcome === 'accepted') window.__installiertJetzt = true; } catch (e) { /* egal */ }
        window.__installAngebot = null; neu();
      } })];
    else if (ios) inhalt = [
      p('Auf iPhone und iPad in Safari:'),
      $('ol', { class: 'anleitung' },
        $('li', { text: 'Unten (iPad: oben) auf das Teilen-Symbol tippen: das Quadrat mit dem Pfeil nach oben.' }),
        $('li', { text: '„Zum Home-Bildschirm“ wählen (eventuell erst nach unten scrollen).' }),
        $('li', { text: 'Oben rechts „Hinzufügen“ tippen.' }))];
    else inhalt = [
      p('Dein Browser bietet die Installation gerade nicht direkt an. So geht es von Hand:'),
      $('ul', { class: 'anleitung' },
        $('li', { text: 'Chrome / Edge am PC: rechts in der Adressleiste das Symbol „Installieren“ anklicken, oder Menü ⋮ → „Streamen, speichern und teilen“ → „Seite als App installieren“ (Edge: „Apps“ → „Diese Website als App installieren“).' }),
        $('li', { text: 'Chrome auf Android: Menü ⋮ → „Zum Startbildschirm hinzufügen“ → „Installieren“.' }),
        $('li', { text: 'Safari am Mac: Menü „Ablage“ → „Zum Dock hinzufügen“.' }),
        $('li', { text: 'Firefox am PC kann keine Apps installieren – bitte Chrome oder Edge nehmen.' }))];
    const teilen = $('button', { text: '🔗 Link für Tester teilen', onclick: async () => {
      const daten = { title: 'Wunderstube', text: 'Alte Geschichten und kleine Spiele – zum Ausprobieren:', url: SPIEL_URL };
      try { if (navigator.share) return await navigator.share(daten); } catch (e) { if (e && e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(SPIEL_URL); Spiel.meldung('Link kopiert', 2500); }
      catch (e) { Spiel.meldung(SPIEL_URL, 6000); }
    } });
    return $('div', { class: 'sync' }, inhalt, teilen);
  }

  // ---------- Über das Spiel ----------
  function ueber(zurueck) {
    const p = t => $('p', { text: t });
    Spiel.zeige($('div', { class: 'schirm uebersicht ueber' },
      kopf(zurueck || start, 'Über das Spiel'),
      $('h2', { text: 'Geschichten' }),
      p('Jules Verne: Zwanzigtausend Meilen unter dem Meer. Deutsche Übersetzung aus dem Verlag A. Hartleben, Wien (gemeinfrei). Die Spieltexte folgen dem Buch; Ergänzungen ohne Buchgrundlage sind in den Projektunterlagen gekennzeichnet.'),
      $('h2', { text: 'Hinweis zu den Geschichten' }),
      HINWEIS.map(p), p(ALTER),
      $('h2', { text: 'Fabelbuch' }),
      p('Gotthold Ephraim Lessing, Christian Fürchtegott Gellert, Brüder Grimm (Kinder- und Hausmärchen, Ausgabe 1857), Wilhelm Busch: Max und Moritz – alle gemeinfrei, im Originalwortlaut.'),
      $('h2', { text: 'Spiele, Klänge, Musik' }),
      p('Die Spiele der Wunderstube, die Tippgeräusche und die Musik sind eigene Entwürfe. Die Musik wird im Gerät erzeugt; es werden keine Musikdateien geladen.'),
      $('h2', { text: 'Datenschutz' }),
      p('Der Spielstand bleibt auf diesem Gerät. Nur wenn du die Google-Synchronisation einschaltest, wird er zusätzlich in einem versteckten App-Ordner deines Google Drive gespeichert, auf den nur dieses Spiel zugreift. Es gibt keine Werbung und keine Auswertung deines Spielverhaltens.'),
      $('a', { class: 'link', href: 'datenschutz.html', target: '_blank', rel: 'noopener', text: 'Datenschutzerklärung' }),
      $('p', { class: 'hinweis-klein', text: `Version ${window.SPIEL_VERSION || 'Prototyp'}` })
    ));
  }

  window.Menue = { start, geschichten, einstellungen, ueber, BUECHER, einfuehrung, rueckmeldung, hinweis: hinweisZeigen, mitHinweis };
})();
