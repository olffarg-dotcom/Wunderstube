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
      begonnen && akt ? $('button', { class: 'haupt weiter-knopf', onclick: () => Spiel.reise(akt) },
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
          $('span', { class: 'k-stand', text: `${BUECHER.filter(b => b.aktiv).length} Geschichte · ★ ${sterneIn(lvs)}` }))),
      $('div', { class: 'start-fuss' },
        $('button', { text: '⚙ Einstellungen', onclick: () => einstellungen(start) }),
        $('button', { text: 'ⓘ Über das Spiel', onclick: () => ueber(start) }))
    ));
  }
  function symbol(name) {
    const e = $('span', { class: 'k-sym' });
    const s = window.WS_SYMBOL && WS_SYMBOL.svg(name);
    if (s) e.innerHTML = s; else e.textContent = name === 'buch' ? '📖' : '✦';
    return e;
  }

  // ---------- Geschichten ----------
  function geschichten() {
    const lvs = Spiel.levels(), st = K.stand();
    const kapitel = new Set(lvs.map(l => l.kapitel)).size, fertig = lvs.filter(l => st.sterne[l.id] > 0).length;
    Spiel.zeige($('div', { class: 'schirm uebersicht regal' },
      kopf(start, 'Geschichten', zahnrad(geschichten)),
      BUECHER.map(b => $('button', { class: 'buch' + (b.aktiv ? '' : ' bald'), disabled: !b.aktiv, onclick: () => b.aktiv && Spiel.uebersicht() },
        $('span', { class: 'buch-ruecken', 'aria-hidden': 'true' }),
        $('span', { class: 'buch-text' },
          $('span', { class: 'b-titel', text: b.titel }),
          $('span', { class: 'b-autor', text: b.autor }),
          $('span', { class: 'b-stand', text: b.aktiv ? `${kapitel} Kapitel spielbar · ${fertig}/${lvs.length} Level · ★ ${sterneIn(lvs)}` : 'in Vorbereitung' })))),
      $('p', { class: 'hinweis-klein', text: 'Alle Geschichten sind gemeinfrei und folgen dem Originaltext.' })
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
      sek('Spielstand', window.Sync ? Sync.bereich(() => einstellungen(zurueck)) : null),
      sek('Über das Spiel', $('button', { text: 'ⓘ Quellen, Datenschutz, Version', onclick: () => ueber(() => einstellungen(zurueck)) }))
    ));
  }

  // ---------- Über das Spiel ----------
  function ueber(zurueck) {
    const p = t => $('p', { text: t });
    Spiel.zeige($('div', { class: 'schirm uebersicht ueber' },
      kopf(zurueck || start, 'Über das Spiel'),
      $('h2', { text: 'Geschichten' }),
      p('Jules Verne: Zwanzigtausend Meilen unter dem Meer. Deutsche Übersetzung aus dem Verlag A. Hartleben, Wien (gemeinfrei). Die Spieltexte folgen dem Buch; Ergänzungen ohne Buchgrundlage sind in den Projektunterlagen gekennzeichnet.'),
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

  window.Menue = { start, geschichten, einstellungen, ueber, BUECHER };
})();
