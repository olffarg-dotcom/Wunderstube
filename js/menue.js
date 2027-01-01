/* Menüs: Startseite, Geschichten (Bücherregal), Einstellungen, Über das Spiel.
   Geräte-Einstellungen (Klang, Darstellung) liegen getrennt vom Spielstand und werden nicht abgeglichen;
   „Ruhige Fahrt“ gehört zum Spielstand (stand.ruhig) und wandert beim Abgleich mit. */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;
  const K = Spiel.konto;
  const EINST = 'geschichten-spiel.einst.v1';
  const STANDARD = { thema: 'system', schrift: 'normal', ton: 'holz', tonLaut: 0.6, musik: 'ort', musikLaut: 0.35, vibration: true, audioTempo: 1 };

  // ---------- Einstellungen (Gerät) ----------
  let einst = Object.assign({}, STANDARD);
  try { Object.assign(einst, JSON.parse(localStorage.getItem(EINST)) || {}); } catch (e) { /* Standard */ }
  if (einst.musik === 'salon') einst.musik = 'ort'; // Orgelstück entfernt (Dez. 2026)
  const merken = () => { try { localStorage.setItem(EINST, JSON.stringify(einst)); } catch (e) { /* privat */ } };
  const dunkelMq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function anwenden() {
    const dunkel = einst.thema === 'dunkel' || einst.thema === 'blau' || (einst.thema === 'system' && dunkelMq && dunkelMq.matches);
    document.documentElement.dataset.thema = dunkel ? 'dunkel' : 'hell';
    document.documentElement.dataset.ton = einst.thema === 'blau' ? 'blau' : ''; // Blau = Dunkel mit blauen Flächen (Florian 16.12.2026)
    document.documentElement.dataset.schrift = einst.schrift;
    document.documentElement.dataset.bewegung = einst.bewegung === 'wenig' || (einst.bewegung == null && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'wenig' : 'normal';
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = einst.thema === 'blau' ? '#172843' : dunkel ? '#15120e' : '#1d2a33';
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
  // Bücher aus buecher/verzeichnis.js; spielbar (aktiv) ist ein Buch, dessen buch.js geladen ist
  const buecherListe = () => (window.Buecher ? Buecher.liste() : []);

  // ---------- Startseite ----------
  function start() {
    if (window.Regal) return Regal.start(); // seit Dezember 2026: Startseite = Bücherregal (js/regal.js)
    if (window.Klang) Klang.ort('start');
    if (window.Zeitvertreib && Zeitvertreib._anhalten) Zeitvertreib._anhalten();
    const st = K.stand();
    // zuletzt gelesenes Buch wieder wählen (für „Weiterlesen“)
    if (window.Buecher && st.letztesBuch && Buecher.get(st.letztesBuch)) Buecher.waehlen(st.letztesBuch);
    const lvs = Spiel.levels(), akt = Spiel.aktuellesLevel(), alleLvs = window.Buecher ? Buecher.alle().flatMap(b => b.levels) : lvs;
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
        null),
      begonnen && akt ? $('button', { class: 'haupt weiter-knopf', onclick: () => mitHinweis(() => Spiel.reise(akt)) },
        $('span', { class: 'klein', text: 'Weiterlesen' }),
        $('span', { text: `Kapitel ${akt.kapitel} · ${akt.level}. ${akt.titel}` }),
        window.Buecher && Buecher.alle().length > 1 ? $('span', { class: 'klein', text: Buecher.aktiv().titel }) : null) : null,
      $('div', { class: 'start-kacheln' },
        window.Zeitvertreib ? $('button', { class: 'start-kachel', onclick: () => Zeitvertreib.sammlung() },
          symbol('traenke'),
          $('span', { class: 'k-titel', text: 'Die Wunderstube' }),
          $('span', { class: 'k-text', text: 'Kleine Spiele aus Märchen und Abenteuern' }),
          null) : null,
        $('button', { class: 'start-kachel', onclick: geschichten },
          symbol('buch'),
          $('span', { class: 'k-titel', text: 'Geschichten' }),
          $('span', { class: 'k-text', text: 'Klassiker zum Mitspielen' }),
          $('span', { class: 'k-stand', text: (n => `${n} ${n === 1 ? 'Geschichte' : 'Geschichten'} · ★ ${sterneIn(alleLvs)}`)(buecherListe().filter(b => b.aktiv).length) }))),
      $('div', { class: 'start-fuss' },
        $('button', { text: '⚙ Einstellungen', onclick: () => einstellungen(start) }),
        $('button', { text: 'ⓘ Über das Spiel', onclick: () => ueber(start) })),
      $('button', { class: 'rueckmelde-knopf', text: '✉ Rückmeldung geben', onclick: () => rueckmeldung('Startseite') })
    ));
    if (!st.eingefuehrt) einfuehrung();
  }

  // ---------- Einführung beim ersten Start ----------
  const EINFUEHRUNG = [
    ['Willkommen in der Wunderstube', 'Hier spielst du alte Geschichten nach, Kapitel für Kapitel und nah am Buch. Dazu gibt es kleine Spiele für zwischendurch.'],
    ['Geschichten', 'Jedes Level beginnt mit einer Szene zum Lesen oder Vorlesen. Danach löst du ein Rätsel, und die Geschichte geht weiter. Alles, was du zum Lösen brauchst, steht in der Szene.'],
    ['Die Wunderstube', 'In den kleinen Spielen verdienst du Perlen. Mit Perlen kaufst du Tipps und trainierst im Kabinett eines Autors die Eigenschaften deines Lesers.'],
    ['Einstellungen ⚙', 'Dort findest du Ruhige Fahrt (ohne Zeitdruck), Hell/Dunkel, Töne, Musik und das Sichern deines Spielstands.']
  ];
  // Englischer Hinweis für Tester aus aller Welt (Florian 24.12.2026): einmal je Gerät, wenn die Gerätesprache nicht Deutsch ist.
  // Kommt vor der Einführung; wer direkt zu den Spielen geht, überspringt sie, denn sie ist nur auf Deutsch.
  const nichtDeutsch = () => !/^de\b/i.test(navigator.language || 'de'); // auch für die englischen Spielregeln (js/zeitvertreib/englisch.js)
  const fremdsprachig = () => !einst.englischGesehen && nichtDeutsch();
  function englischerHinweis() {
    const zu = () => { o.remove(); einst.englischGesehen = true; merken(); };
    const o = $('div', { class: 'overlay', role: 'dialog', lang: 'en', 'aria-label': 'Welcome' },
      $('div', { class: 'karton einfuehrung' },
        $('h2', { text: 'Welcome!' }),
        $('p', { text: 'The books are in German only for now. The puzzle games in the treasure chest on the shelf can be played without German.' }),
        $('p', { text: 'Please send us your feedback, in English if you like: tap “✉ Rückmeldung” below the bookshelf.' }),
        $('button', { class: 'haupt', text: 'Play the puzzle games', onclick: () => { zu(); K.stand().eingefuehrt = true; K.speichern(); Zeitvertreib.sammlung(); } }),
        $('button', { text: 'Continue in German', onclick: () => { zu(); if (!K.stand().eingefuehrt) einfuehrung(); } })));
    document.getElementById('spiel').append(o);
  }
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
  const ANBIETER = ['Anbieter (§ 18 Abs. 1 MStV):', 'Florian Graf', 'Auenstrasse 76', '98529 Suhl', 'Deutschland']; // auch in datenschutz.html
  const fehlerLog = [];
  window.addEventListener('error', e => { fehlerLog.push(`${e.message} (${(e.filename || '').split('/').pop()}:${e.lineno})`); if (fehlerLog.length > 5) fehlerLog.shift(); });
  window.addEventListener('unhandledrejection', e => { fehlerLog.push('Promise: ' + (e.reason && e.reason.message || e.reason)); if (fehlerLog.length > 5) fehlerLog.shift(); });
  // art: gemeldete Fehlerart (fehlerMelden), sonst allgemeine Rückmeldung
  function rueckmeldung(wo, art) {
    const st = K.stand(), akt = Spiel.aktuellesLevel();
    const daten = [
      '', '', '— bitte oben schreiben; die Angaben unten helfen bei der Fehlersuche —',
      `Version: ${window.SPIEL_VERSION || '?'}`, `Ort: ${wo || '?'}`,
      `Fortschritt: ${akt ? `Kapitel ${akt.kapitel}, Level ${akt.level}` : '?'} · ${K.buch().ep} EP`,
      `Gerät: ${navigator.userAgent}`, `Bildschirm: ${screen.width}×${screen.height}, Fenster ${innerWidth}×${innerHeight}`,
      `Darstellung: ${einst.thema}, Schrift ${einst.schrift}`,
      fehlerLog.length ? 'Letzte Fehler: ' + fehlerLog.join(' | ') : ''].join('\n');
    location.href = `mailto:${KONTAKT}?subject=${encodeURIComponent('Wunderstube – ' + (art ? `Fehler: ${art}` : 'Rückmeldung'))}&body=${encodeURIComponent(daten)}`;
  }
  // Fehler direkt an der Szene oder am Rätsel melden: Art antippen, dann öffnet sich die E-Mail mit der genauen Stelle (Florian 23.12.2026)
  const FEHLERARTEN = ['Text oder Schreibfehler', 'Rätsel unklar oder nicht lösbar', 'Bild passt nicht', 'Vorlesen oder Ton', 'Etwas anderes'];
  function fehlerMelden(stelle, zu) {
    const schliessen = () => { o.remove(); if (zu) zu(); };
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': 'Fehler melden' },
      $('div', { class: 'karton' }, $('h2', { text: 'Was stimmt hier nicht?' }),
        FEHLERARTEN.map(a => $('button', { text: a, onclick: () => { schliessen(); rueckmeldung(stelle, a); } })),
        $('p', { class: 'hinweis-klein', text: 'Danach öffnet sich deine E-Mail-App. Die Stelle und ein paar Angaben zum Gerät stehen schon darin.' }),
        $('button', { text: 'Abbrechen', onclick: schliessen })));
    document.getElementById('spiel').append(o);
  }
  // E-Mail aus dem Aufruf „Welches Buch fehlt dir?“ (Über das Spiel), ohne Gerätedaten
  function buchwunsch() {
    location.href = `mailto:${KONTAKT}?subject=${encodeURIComponent('Wunderstube – Buchwunsch')}`;
  }
  function symbol(name) {
    const e = $('span', { class: 'k-sym' });
    const s = window.WS_SYMBOL && WS_SYMBOL.svg(name);
    if (s) e.innerHTML = s; else e.textContent = name === 'buch' ? '📖' : '✦';
    return e;
  }

  // ---------- Hinweis zu den alten Geschichten (freigegeben 14.12.2026) ----------
  const HINWEIS = [
    'Die Geschichten in diesem Spiel sind alt, die meisten weit über hundert Jahre. Sie folgen dem Originaltext und spiegeln das Denken ihrer Zeit wider – auch dort, wo es aus heutiger Sicht falsch, verletzend oder abwertend ist, etwa im Blick auf andere Völker, auf Tiere oder auf Gewalt.',
    'Solche Stellen geben nicht die Meinung des Entwicklers wieder. Sie sind kein Vorbild und keine Anleitung für heutiges Handeln.',
    'Wir zeigen die Werke so, wie sie geschrieben wurden: zum Lesen, Staunen und Nachdenken.'
  ];
  const ALTER = 'Empfohlen ab 16 Jahren.';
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
    const st = K.stand();
    // Stand eines Buches: Kapitel, gelöste Level, Sterne, Rang des Lesers (je Buch eigen)
    const buchZeile = b => {
      const lvs = Buecher.get(b.id).levels, kapitel = new Set(lvs.map(l => l.kapitel)).size, fertig = lvs.filter(l => st.sterne[l.id] > 0).length;
      const A = K.autor(K.autorVon(b.id)), ep = A.ep, r = window.Kabinett ? Kabinett.rang(ep, A) : null;
      return `${kapitel} Kapitel · ${fertig}/${lvs.length} Level · ★ ${sterneIn(lvs)}` + (r && ep ? ` · ${r.name}` : '');
    };
    const oeffnen = b => mitHinweis(() => { Buecher.waehlen(b.id); st.letztesBuch = b.id; K.speichern(); Spiel.uebersicht(); });
    Spiel.zeige($('div', { class: 'schirm uebersicht regal' },
      kopf(start, 'Geschichten', zahnrad(geschichten)),
      buecherListe().map(b => $('button', { class: 'buch' + (b.aktiv ? '' : ' bald'), disabled: !b.aktiv, onclick: () => { if (b.aktiv) oeffnen(b); } },
        $('span', { class: 'buch-ruecken', 'aria-hidden': 'true' }),
        $('span', { class: 'buch-text' },
          $('span', { class: 'b-titel', text: b.titel }),
          $('span', { class: 'b-autor', text: b.autor }),
          $('span', { class: 'b-stand', text: b.aktiv ? buchZeile(b) : 'in Vorbereitung' })))),
      $('p', { class: 'hinweis-klein', text: 'Die Geschichten folgen dem Originaltext. Fast alle sind gemeinfrei. ' + ALTER },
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

  // Tempo der KI-Stimme in 5-%-Schritten (50–200 %), als − / Wert / + (auch im Hörbuch genutzt: Menue.tempoRegler)
  const TEMPO_MIN = 0.5, TEMPO_MAX = 2;
  const tempoText = v => `${Math.round(v * 100)} %`;
  function tempoRegler(lesen, setzen) {
    const wert = $('span', { class: 'tempo-wert', 'aria-live': 'polite', text: tempoText(lesen() || 1) });
    const schritt = d => {
      const v = Math.min(TEMPO_MAX, Math.max(TEMPO_MIN, Math.round(((lesen() || 1) + d) * 20) / 20));
      setzen(v); wert.textContent = tempoText(v);
    };
    return $('div', { class: 'tempo-regler' },
      $('button', { 'aria-label': 'Langsamer (−5 %)', text: '−', onclick: () => schritt(-0.05) }), wert,
      $('button', { 'aria-label': 'Schneller (+5 %)', text: '+', onclick: () => schritt(0.05) }),
      $('button', { class: 'link', text: 'Normal', onclick: () => { setzen(1); wert.textContent = tempoText(1); } }));
  }

  // Aufklappbarer Abschnitt (Einstellungen, Über das Spiel); offene Abschnitte bleiben beim Neuzeichnen (z. B. nach Löschen) offen.
  const offeneAbschnitte = new Set();
  function klappe(seite, titel, ...inhalt) {
    const key = seite + ':' + titel;
    const d = $('details', { class: 'einst-sek', open: offeneAbschnitte.has(key) }, $('summary', {}, $('h2', { text: titel })), inhalt);
    d.addEventListener('toggle', () => { if (d.open) offeneAbschnitte.add(key); else offeneAbschnitte.delete(key); });
    return d;
  }
  function einstellungen(zurueck) {
    zurueck = zurueck || start;
    const st = K.stand();
    const sek = (titel, ...inhalt) => klappe('einst', titel, ...inhalt);
    Spiel.zeige($('div', { class: 'schirm uebersicht einstellungen' },
      kopf(zurueck, 'Einstellungen'),
      sek('Dein Name',
        $('input', { type: 'text', class: 'name-feld', maxlength: 24, value: st.leserName || '', placeholder: 'Dein Name', 'aria-label': 'Dein Name',
          onchange: e => { st.leserName = e.target.value.trim(); K.speichern(); } }),
        $('p', { class: 'hinweis-klein', text: 'Steht im Kabinett aller Autoren.' })),
      sek('Spielen',
        schalter('e-ruhig', 'Ruhige Fahrt', 'Standard: ohne Zeitdruck, Karten fallen nicht herunter, 3 Sterne bleiben möglich', st.ruhig,
          v => { st.ruhig = v; K.speichern(); }),
        einst.testmodus ? schalter('e-test', '🧪 Testmodus', 'alle Level aller Bücher offen (nur dieses Gerät)', true,
          v => { Einst.setzen('testmodus', v); if (!v) einstellungen(zurueck); }) : null,
        'vibrate' in navigator ? schalter('e-vib', 'Vibration bei Fehlern', null, einst.vibration, v => Einst.setzen('vibration', v)) : null),
      sek('Darstellung',
        schalter('e-bewegung', 'Weniger Bewegung', 'keine Animationen', einst.bewegung === 'wenig', v => Einst.setzen('bewegung', v ? 'wenig' : 'normal')),
        schalter('e-regal3d', 'Bücherregal in 3D', 'aus = flaches Regal, schont ältere Geräte', einst.regal3d !== false, v => Einst.setzen('regal3d', v)),
        wahl('thema', [['hell', 'Hell'], ['dunkel', 'Dunkel'], ['blau', 'Blau'], ['system', 'Wie das Gerät']], einst.thema, v => Einst.setzen('thema', v)),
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
        $('p', { class: 'hinweis-klein', text: 'Der gelesene Satz wird hervorgehoben und läuft mit. Wie viel Text du siehst, bestimmst du mit dem Pfeil über dem Text: hoch- oder runterziehen. Wechselst du zur Aufgabe, liest es oben in einer Leiste weiter.' }),
        $('h3', { text: 'Tempo der Stimme' }),
        $('p', { class: 'hinweis-klein', text: 'Gilt für alles, was vorgelesen wird, und für die Hörbücher. Auch im Hörbuch selbst einstellbar.' }),
        tempoRegler(() => einst.audioTempo, v => {
          Einst.setzen('audioTempo', v);
          if (window.Hoerbuch && Hoerbuch.tempo) Hoerbuch.tempo(v);
        }),
        spielAudio('Probe') ? $('button', { text: '🔊 Probe', onclick: () => Spiel.vorlesen.sprechen(spielAudio('Probe')) }) : null),
      sek('Speicherplatz', window.Speicher ? Speicher.bereich() : null),
      sek('App installieren', installBereich(() => einstellungen(zurueck))),
      sek('Spielstand', window.Sync ? Sync.bereich(() => einstellungen(zurueck)) : null,
        window.Hoerbuch ? $('button', { text: '🔑 Freischaltcode eingeben', onclick: () => Hoerbuch.codeFenster(null, () => einstellungen(zurueck)) }) : null),
      sek('Hilfe und Rückmeldung',
        $('button', { text: '✉ Rückmeldung oder Fehler melden', onclick: () => rueckmeldung('Einstellungen') }),
        $('button', { text: '↺ Einführung noch einmal zeigen', onclick: () => einfuehrung() }),
        $('button', { text: 'ⓘ Quellen, Datenschutz, Version', onclick: () => ueber(() => einstellungen(zurueck)) }))
    ));
  }

  // ---------- App installieren (Startbildschirm / Desktop) ----------
  // Chrome/Edge/Samsung liefern ein Installations-Angebot (beforeinstallprompt, in index.html aufgefangen);
  // iPhone/iPad und Safari kennen das nicht, dort zeigen wir die Handgriffe.
  // Eigene Adresse aus dem Browser (folgt automatisch einer neuen Domain); nur beim Öffnen als Datei die bekannte Adresse
  const SPIEL_URL = /^https?:$/.test(location.protocol) ? new URL('./', location.href).href : 'https://olffarg-dotcom.github.io/Wunderstube/';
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
    const teilen = $('button', { text: '🔗 Link zum Spiel teilen', onclick: async () => {
      const daten = { title: 'Wunderstube', text: 'Alte Geschichten und kleine Spiele – zum Ausprobieren:', url: SPIEL_URL };
      try { if (navigator.share) return await navigator.share(daten); } catch (e) { if (e && e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(SPIEL_URL); Spiel.meldung('Link kopiert', 2500); }
      catch (e) { Spiel.meldung(SPIEL_URL, 6000); }
    } });
    return $('div', { class: 'sync' }, inhalt, teilen);
  }

  // ---------- Über das Spiel ----------
  // Wie das Spiel funktioniert, was mit KI gemacht ist, woher die Texte stammen (je Buch mit Link: buch.json „quellen“).
  const link = (text, href) => $('a', { class: 'link', href, target: '_blank', rel: 'noopener', text });
  const FABEL_QUELLEN = [
    ['Gotthold Ephraim Lessing: Fabeln (1759)', 'https://www.gutenberg.org/ebooks/9375'],
    ['Christian Fürchtegott Gellert: Fabeln und Erzählungen (1746–48)', 'https://www.gutenberg.org/ebooks/9335'],
    ['Brüder Grimm: Kinder- und Haus-Märchen, Band 1 (1857)', 'https://de.wikisource.org/wiki/Kinder-_und_Haus-M%C3%A4rchen_Band_1_(1857)'],
    ['Brüder Grimm: Kinder- und Haus-Märchen, Band 2 (1857)', 'https://de.wikisource.org/wiki/Kinder-_und_Haus-M%C3%A4rchen_Band_2_(1857)'],
    ['Wilhelm Hey: Fünfzig Fabeln für Kinder (1833)', 'https://de.wikisource.org/wiki/F%C3%BCnfzig_Fabeln_f%C3%BCr_Kinder'],
    ['Gotthold Ephraim Lessing: Fabeln und Erzählungen (Verse)', 'https://www.gutenberg.org/ebooks/9158'],
    ['Ludwig Bechstein: Märchenbuch (Ausgabe Hesse & Becker)', 'https://www.gutenberg.org/ebooks/63465'],
    ['Wilhelm Busch: Max und Moritz (1865)', 'https://www.gutenberg.org/ebooks/17161']
  ];
  // Spielregeln für „Über das Spiel“; Zahlen aus den Regeln des Spiels (kern.js REGELN), damit der Text bei Änderungen stimmt.
  function spielregeln() {
    const R = (K.regeln) || {};
    return [
      `Sterne: Wer ein Level fehlerfrei und ohne Tipp löst, bekommt 3 Sterne. Ist die Ruhige Fahrt ausgeschaltet, zählt zusätzlich die Zeit. Mit Tipp gibt es höchstens 2 Sterne.`,
      `Fassung: Jedes Level hat ${R.fassung || 3} Kompassrosen. Jeder Fehler kostet eine. Sind alle weg, beginnt das Level neu, ohne Kosten.`,
      `Perlen: Du bekommst sie für gelöste Level (mehr Sterne, mehr Perlen) und in der Wunderstube (so viele wie Sterne, ohne Tagesgrenze). Jede Perle gibt es nur einmal; verbesserst du dich, zählen nur die neuen Sterne. Du gibst sie für Tipps aus (${(R.tippPreis || [2, 4, 12]).join(', ').replace(/, (\d+)$/, ' oder $1')} Perlen) und im Kabinett für Eigenschaften.`,
      'Erfahrung und Rang: Jedes Level bringt beim ersten Lösen Erfahrungspunkte. Mit ihnen steigt dein Rang, je Autor eigens. Für 25, 50, 75 und 100 % eines Buchs gibt es Meilensteine mit Perlen.',
      'Kabinett: Dort kaufst du mit Perlen fünf Eigenschaften in je drei Stufen, die dir in den Rätseln helfen, zum Beispiel langsamer treibende Karten. Jeder Autor hat sein eigenes Kabinett.',
      'Wunderstube: kleine Spiele mit vielen Leveln und das Fabelbuch, frei spielbar. Jedes Spiel erklärt sich beim Start selbst. Dazu kommen Spiele ohne Punkte, zum Beispiel Solitär, Zauberwürfel, Katersprung und Flipper: ohne Sterne und Perlen, einfach zum Spielen. Das Tagesrätsel gibt es einmal am Tag; beim ersten Lösen zählt die Belohnung doppelt.'
    ];
  }
  function ueber(zurueck) {
    const p = t => $('p', { text: t });
    const liste = punkte => $('ul', { class: 'anleitung' }, punkte.map(t => $('li', { text: t })));
    const buecher = window.Buecher ? Buecher.alle() : [];
    const sek = (titel, ...inhalt) => klappe('ueber', titel, $('div', { class: 'ueber-inhalt' }, inhalt));
    const schirm = $('div', { class: 'schirm uebersicht ueber' },
      kopf(zurueck || start, 'Über das Spiel'),
      sek('So funktioniert das Spiel',
        p('Du spielst eine Geschichte Kapitel für Kapitel durch. Jedes Level beginnt mit einer Szene aus dem Buch, danach löst du eine kleine Aufgabe. Alles, was du dafür brauchst, steht in der Szene oder in der Erklärung „Wichtig fürs Rätsel“. Mit 📜 kannst du die Szene jederzeit nachlesen.'),
        p('Für das Spiel haben wir die Texte der Bücher gekürzt und eng am Original nacherzählt. Die Aufgaben, die falschen Antwortmöglichkeiten, die Tipps und kurze Erklärungen sind für das Spiel hinzugefügt und stehen so nicht im Buch.'),
        p('Auf der Seite jedes Buchs findest du unter „Mehr“ auch eine Liste der Personen und Orte. Sie wächst mit, während du spielst, und verrät nichts im Voraus. Dort steht auch etwas über den Autor.')),
      sek('Spielregeln kurz erklärt',
        liste(spielregeln())),
      sek('Hörbuch und Buch',
        p('Jede Geschichte kannst du spielen, hören und lesen:'),
        liste([
          'Hörbuch zum Spiel: Über 🎧 hörst du jederzeit die Texte aus dem Spiel, so weit, wie du gespielt hast.',
          'Original-Hörbuch: Hast du eine Geschichte ganz durchgespielt, bekommst du den vollständigen Buchtext als Hörbuch, gesprochen von einer KI-Stimme.',
          'Das ganze Buch lesen: Nach dem Durchspielen kannst du den vollständigen Buchtext auch direkt im Spiel lesen, mit Bildern. Die Schriftgröße stellst du selbst ein, und das Spiel merkt sich, wo du aufgehört hast.',
          'Buch herunterladen: Das freigespielte Buch gibt es auch als PDF oder ePub, zum Beispiel für deinen E-Book-Reader. Du findest es auf der Buchseite unter „Mehr“. Du darfst es weitergeben, aber kein Geld damit verdienen.'
        ]),
        p('Der vollständige Buchtext ist nicht für das Spiel gekürzt oder nacherzählt. Er folgt der Ausgabe, die unter „Geschichten und Quellen“ steht. Bei manchen Büchern sind die alte Schreibung angeglichen, Lesefehler berichtigt oder das N-Wort ersetzt. Einige Bücher hat eine KI neu übersetzt; welche das sind, steht unter „Mit KI gemacht“.'),
        p('Das Tempo der KI-Stimme stellst du unter ⚙ Einstellungen → Vorlesen ein oder direkt im Hörbuch. Unter ⚙ Einstellungen → Speicherplatz kannst du Geschichten und Hörbücher für unterwegs laden.')),
      sek('Mit KI gemacht',
        p('Dieses Spiel ist mit künstlicher Intelligenz (KI) entstanden:'),
        liste([
          'Bilder: mit KI erzeugt (Google Gemini).',
          'Spieltexte: die Kürzungen und Nacherzählungen, die Aufgaben, Tipps, Erklärungen und die Listen der Personen und Orte sind mit KI geschrieben (Claude von Anthropic).',
          'Spiele und Programm: die Rätsel, die Spiele der Wunderstube, die Klänge und die Musik sind mit KI entworfen und programmiert (Claude). Klänge und Musik entstehen im Gerät, es werden keine Musikdateien geladen.',
          'Stimmen: Hörbücher und Vorlesen sind von einer KI-Stimme gesprochen (Google Gemini).',
          'Übersetzungen: Diese Bücher hat eine KI neu aus dem Englischen übersetzt (Claude): „Der Hund der Baskervilles“, „Dracula“, „Frankenstein“, „Sinn und Sinnlichkeit“, „Stolz und Vorurteil“, „Blindsicht“ und die Geschichten von H. P. Lovecraft. Bei „Blindsicht“ und bei Lovecraft hat eine zweite KI die Übersetzung geprüft (Google Gemini). In „Tom Sawyers Abenteuer“ sind zwei Kapitel, die in der alten deutschen Ausgabe fehlen, mit KI-Hilfe übersetzt.',
          'Nicht von KI: die Buchtexte aller anderen Bücher und die Fabeln. Sie stammen von den Autoren und ihren Übersetzern; die KI liest sie nur vor.'
        ])),
      sek('Geschichten und Quellen',
        p('Fast alle Geschichten sind gemeinfrei. „Blindsicht“ steht unter einer Creative-Commons-Lizenz. Die Buchtexte stammen von den hier genannten Seiten, viele der deutschen von Projekt Gutenberg-DE. Auch dort kannst du sie lesen. Ist nur ein englisches Original genannt, haben wir daraus übersetzt:'),
        buecher.map(b => $('div', { class: 'quelle-buch' },
          $('h3', { text: `${b.titel} – ${b.autor}` }),
          b.quelleText ? p(b.quelleText + (b.ausgabe && /ersetzt/.test(b.ausgabe) ? ' Im Original-Hörbuch und im Buch zum Lesen ist das N-Wort ersetzt.' : '')) : null,
          (b.quellen || []).length ? $('ul', { class: 'anleitung' }, b.quellen.map(q => $('li', {}, link(q.titel, q.url)))) : null)),
        $('h3', { text: 'Fabelbuch der Wunderstube' }),
        p('Im Originalwortlaut, gesprochen von einer KI-Stimme. Texte von Project Gutenberg und Wikisource:'),
        $('ul', { class: 'anleitung' }, FABEL_QUELLEN.map(([t, u]) => $('li', {}, link(t, u))))),
      // Aufruf zum Mitmachen (von Florian freigegeben 23.12.2026)
      sek('Welches Buch fehlt dir?',
        p('Mit der Wunderstube möchte ich alte Geschichten und kleine Spiele verbinden. Am schönsten fände ich es, wenn daraus ein Gemeinschaftsprojekt wird, für alle, die gern lesen.'),
        p('Dir fehlt ein Buch? Schreib mir, welches du dir wünschst. Titel und Autor genügen.'),
        p('Wenn du magst, kannst du auch selbst an einem Buch mitarbeiten. Ich bereite die Spieltexte und Rätsel vor und schicke dir eine Anleitung mit fertigen Anweisungen (Prompts). Damit lässt du Bilder und Tonaufnahmen von einer KI erstellen. Das kostet beim KI-Anbieter etwas, je nach Umfang des Buchs meist zwischen 10 und 25 Euro. Diese Kosten kann ich leider nicht übernehmen, denn die Wunderstube ist ein Hobby, an dem ich nichts verdiene. Ich prüfe deine Dateien, und wenn alles passt, kommt das Buch ins Spiel.'),
        p('Wichtig ist, dass wir das Buch verwenden dürfen. Gemeinfrei ist es in Deutschland in der Regel, wenn der Autor seit mehr als 70 Jahren tot ist, bei Übersetzungen auch der Übersetzer. Neuere Bücher gehen nur, wenn ihre Lizenz die Nutzung im Spiel erlaubt. Du bist unsicher? Schreib mir trotzdem, ich schaue nach.'),
        p('Jeden Wunsch kann ich nicht erfüllen, und manches wird dauern. Aber ich freue mich über jede Nachricht.'),
        p('Florian'),
        $('button', { class: 'haupt', 'data-stumm': '', text: '✉ Florian schreiben', onclick: buchwunsch })),
      sek('Danke',
        p('Dieses Spiel gäbe es nicht ohne die Menschen, die alte Bücher abschreiben, prüfen und frei ins Netz stellen. Herzlichen Dank an:'),
        $('ul', { class: 'anleitung' },
          $('li', {}, link('Projekt Gutenberg-DE', 'https://projekt-gutenberg.org/'), ' – viele der deutschen Buchtexte'),
          $('li', {}, link('Project Gutenberg', 'https://www.gutenberg.org/'), ' – Fabeln von Lessing und Gellert, Max und Moritz, „Tom Sawyers Abenteuer“ und die meisten englischen Originale'),
          $('li', {}, link('Wikisource', 'https://de.wikisource.org/'), ' – Märchen der Brüder Grimm, Fabeln von Wilhelm Hey und eine Geschichte von Lovecraft'),
          $('li', {}, link('Deutsches Textarchiv', 'https://www.deutschestextarchiv.de/'), ' – „Auf zwei Planeten“'),
          $('li', {}, 'Universitäts- und Landesbibliothek Münster – die eingescannte Ausgabe der „Zeitmaschine“'),
          $('li', {}, 'Peter Watts – „Blindsight“, von ihm selbst frei ins Netz gestellt'))),
      sek('Hinweis zu den Geschichten',
        HINWEIS.map(p), p(ALTER), buecher.filter(b => b.altersHinweis).map(b => p(`${b.titel}: ${b.altersHinweis}`))),
      sek('Impressum',
        $('p', { style: 'white-space:pre-line', text: ANBIETER.join('\n') }),
        p(`E-Mail: ${KONTAKT}`)),
      sek('Datenschutz',
        p('Der Spielstand bleibt auf diesem Gerät. Nur wenn du die Google-Synchronisation einschaltest, wird er zusätzlich in einem versteckten App-Ordner deines Google Drive gespeichert, auf den nur dieses Spiel zugreift. Es gibt keine Werbung und keine Auswertung deines Spielverhaltens.'),
        link('Datenschutzerklärung', 'datenschutz.html')),
      versionZeile()
    );
    vorleseKnoepfe(schirm);
    Spiel.zeige(schirm);
  }
  // Oben in jedem aufgeklappten Abschnitt „🔊 Vorlesen“: spielt die Aufnahme des Abschnitts (audio/spiel/, js/spieltexte-audio.js: Überschrift → Datei).
  // Texte hier geändert? Dann neu vertonen: tools/hoerfassung/vertonen.py (siehe LIESMICH.md).
  const spielAudio = titel => (window.WUNDERSTUBE_SPIELTEXTE || {})[titel];
  function vorleseKnoepfe(schirm) {
    let aktiv = null;
    const zuruecksetzen = () => { if (aktiv) { aktiv.textContent = '🔊 Vorlesen'; aktiv.setAttribute('aria-label', aktiv.dataset.label); aktiv = null; } };
    schirm.querySelectorAll('details').forEach(d => {
      const titel = d.querySelector('h2').textContent, audio = spielAudio(titel);
      if (!audio) return;
      const label = `Abschnitt „${titel}“ vorlesen`;
      const k = $('button', { class: 'abschnitt-vorlesen', 'aria-label': label, 'data-label': label, 'data-stumm': '', text: '🔊 Vorlesen', onclick: () => {
        if (aktiv === k) { Spiel.vorlesen.stopp(); zuruecksetzen(); return; }
        zuruecksetzen();
        aktiv = k; k.textContent = '⏹ Stopp'; k.setAttribute('aria-label', 'Vorlesen stoppen');
        Spiel.vorlesen.sprechen(audio, () => { if (aktiv === k) zuruecksetzen(); });
      } });
      d.querySelector('.ueber-inhalt').prepend(k);
      d.addEventListener('toggle', () => { if (!d.open && aktiv === k) k.click(); }); // zugeklappt: nicht unsichtbar weiterlesen
    });
  }
  // Versteckter Testmodus: 7× schnell auf die Versionszeile tippen schaltet ihn ein bzw. aus (Gerät, kein Spielstand).
  function versionZeile() {
    let n = 0, zeit = 0;
    return $('p', { class: 'hinweis-klein', 'data-stumm': '', text: `Version ${window.SPIEL_VERSION || 'Prototyp'}`, onclick: () => {
      const jetzt = Date.now(); n = jetzt - zeit < 800 ? n + 1 : 1; zeit = jetzt;
      if (n < 7) return;
      n = 0; const an = !einst.testmodus; Einst.setzen('testmodus', an);
      Spiel.meldung(an ? '🧪 Testmodus an: alle Level offen' : 'Testmodus aus', 2500);
    } });
  }

  window.Menue = { tempoRegler, start, geschichten, einstellungen, ueber, get BUECHER() { return buecherListe(); }, einfuehrung, nichtDeutsch, fremdsprachig, englischerHinweis, rueckmeldung, fehlerMelden, hinweis: hinweisZeigen, mitHinweis };
})();
