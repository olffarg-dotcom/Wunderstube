/* Wunderstube – Spielesammlung neben dem Story-Modus (minispiele-v0.1, konzept-v0.1 Abschn. 6).
   Frei spielbar, verdient Perlen. Alle Spiele sind Eigenentwürfe ohne Buchgrundlage †.
   Level-Spiele haben feste, vorab erzeugte und per Löser geprüfte Level (window.WUNDERSTUBE_LEVEL[id], tools/wunderstube/).
   Je 10 Level ein Block: Level 1 führt eine Regel ein, Level 10 ist das Meisterstück (doppelte Belohnung, Siegel).
   Anmeldung: Zeitvertreib.registrieren({ id, titel, sym, kurz, regeln, art: 'level'|'endlos'|'frei', bloecke?: [Text je Block],
   dreiSterne?: Text, sternPunkte? (endlos), starten(feld, ctx) → { stopp() } }).
   art 'frei' = Rubrik „Spiele ohne Punkte“ (Florian 30.12.2026, Vorbilder aus seiner App Wohlzeit): keine Perlen, keine Sterne.
   Dafür: stand(daten) → Text auf der Kachel, ctx.merken(obj) speichert das laufende Spiel (daten.spiel; null = keins),
   ctx.bestwert(schluessel, wert, 'min'|'max') → true bei neuem Bestwert (daten.best), ctx.schluss(titel, zeilen, knoepfe);
   starten liefert zusätzlich neu() für ↺. Gespeichertes immer prüfen, bevor es weiterverwendet wird. */
(function () {
  'use strict';
  const { $, sterneText } = Spiel.hilfen;
  const K = Spiel.konto;
  const spiele = [];
  const LEVEL = () => window.WUNDERSTUBE_LEVEL || {};

  // Belohnung († Startwerte): 1–2 Sterne = 1 Reisepunkt, 3 Sterne = 2; Perlen = Sterne. Meisterstück doppelt.
  // Perlen gibt es je Level nur einmal (Florian 23.12.2026): Wer sich verbessert, bekommt nur die neuen Sterne bezahlt.
  // Sind alle Level eines Spiels mit 3 Sternen gelöst, lässt es sich zurücksetzen und bringt noch einmal alle Perlen.
  const belohnung = (s, meister) => { const f = meister ? 2 : 1; return { rp: (s >= 3 ? 2 : s >= 1 ? 1 : 0) * f, perlen: s * f }; };

  function zufall(seed) {
    let a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  // Spielstand-Fassung je Spiel: Wird ein Spiel grundlegend neu (Schatzkammer 21.12.2026: Kacheln → Mahjong),
  // beginnt sein Levelpfad einmalig neu. Verdiente Perlen bleiben.
  const STAND_FASSUNG = { schatzkammer: 2 };
  const daten = id => {
    const st = K.stand(); st.zv = st.zv || {};
    const f = STAND_FASSUNG[id] || 1, d = st.zv[id];
    if (!d || (d.v || 1) < f) { st.zv[id] = { level: 1, rekord: 0, sterne: {}, v: f }; if (d) K.speichern(); }
    return st.zv[id];
  };
  const anzahl = sp => (LEVEL()[sp.id] || []).length;
  const gemeistert = sp => { const d = daten(sp.id), n = anzahl(sp); if (!n) return false; for (let i = 1; i <= n; i++) if ((d.sterne[i] || 0) < 3) return false; return true; };
  const sterneSumme = d => Object.values(d.sterne || {}).reduce((a, b) => a + b, 0);
  const heute = () => new Date().toLocaleDateString('sv');
  // Symbol als eigene Zeichnung (js/zeitvertreib/symbole.js), sonst Zeichen
  function symbol(sp, klasse = 'zv-sym') { const e = $('span', { class: klasse }); const s = window.WS_SYMBOL && WS_SYMBOL.svg(sp.id); if (s) e.innerHTML = s; else e.textContent = sp.sym; return e; }

  let laufend = null;
  const anhalten = () => { vorlesenStopp(); if (laufend) { laufend.stopp && laufend.stopp(); laufend = null; } };

  const kacheln = art => $('div', { class: 'zv-kacheln' }, spiele.filter(sp => (sp.art === 'frei') === (art === 'frei')).map(sp => {
    const d = daten(sp.id), n = anzahl(sp);
    const stand = sp.art === 'frei' ? sp.stand(d) : sp.art === 'level' ? `Level ${Math.min(d.level, n)} von ${n} · ${sterneSumme(d)} ★` : (d.rekord ? `Rekord ${d.rekord}` : 'Bonusspiel ohne Ende');
    return $('button', { class: 'zv-kachel' + (sp.art === 'endlos' ? ' bonus' : sp.art === 'frei' ? ' frei' : ''), onclick: () => sp.art === 'level' ? pfad(sp) : starten(sp) },
      symbol(sp),
      $('span', { class: 'zv-titel', text: sp.titel }),
      $('span', { class: 'zv-kurz', lang: en(sp) ? 'en' : null, text: (en(sp) || sp).kurz }),
      $('span', { class: 'zv-stand', text: stand }));
  }));
  function sammlung(zu) { // zu === 'frei': gleich bei „Spiele ohne Punkte“ öffnen
    anhalten();
    if (window.Klang) Klang.ort('wunderstube');
    const st = K.stand(), freie = spiele.filter(sp => sp.art === 'frei');
    const abschnitt = freie.length ? $('section', { class: 'zv-frei' },
      $('h2', { text: 'Spiele ohne Punkte' }),
      $('p', { class: 'unter', text: 'Einfach so zum Spielen: ohne Perlen, ohne Sterne, ohne Ende. Dein Bestwert und ein angefangenes Spiel bleiben gespeichert.' }),
      kacheln('frei')) : null;
    Spiel.zeige($('div', { class: 'schirm uebersicht ws-sammlung' },
      $('div', { class: 'kopfzeile' },
        $('button', { 'aria-label': 'Zur Startseite', text: '←', onclick: () => window.Menue ? Menue.start() : Spiel.uebersicht() }),
        $('span'),
        window.Menue ? $('button', { 'aria-label': 'Einstellungen', class: 'zahnrad', text: '⚙', onclick: () => Menue.einstellungen(() => sammlung()) }) : $('span')),
      $('h1', { text: 'Die Wunderstube' }),
      $('p', { class: 'unter', text: 'Kleine Spiele aus Märchen und Abenteuern – sie bringen Perlen' }),
      $('div', { class: 'konto' },
        $('span', { class: 'werte', text: `◉ ${st.perlen} Perlen` }),
        null),
      tagesKachel(),
      $('button', { class: 'ws-fabelknopf', text: `Fabelbuch – ${Math.min(siegelGesamt(), fabelSeiten())} von ${fabelSeiten()} Seiten`, onclick: fabelbuch }),
      freie.length ? $('button', { class: 'ws-fabelknopf', text: 'Spiele ohne Punkte ↓', onclick: () => abschnitt.scrollIntoView({ block: 'start' }) }) : null,
      kacheln(),
      abschnitt,
      $('p', { class: 'hinweis-klein', text: 'Die Spiele sind eigene Entwürfe, nicht aus den Büchern.' })
    ));
    if (zu === 'frei' && abschnitt) abschnitt.scrollIntoView({ block: 'start' });
  }

  // Fabelbuch: jede Seite wird durch ein Siegel (Meisterstück) freigeschaltet
  function siegelGesamt() {
    let n = 0; for (const sp of spiele) { if (sp.art !== 'level') continue; const d = daten(sp.id); for (let b = 10; b <= anzahl(sp); b += 10) if (d.sterne[b] || d.runden) n++; } // nach dem Zurücksetzen bleiben alle Siegel
    return n;
  }
  // Seitenzahl = vorhandene Fabeln (Siegel aus allen Blöcken zählen; mehr Siegel als Seiten bleiben gutgeschrieben)
  const fabelSeiten = () => (window.WUNDERSTUBE_FABELN || []).length || spiele.filter(sp => sp.art === 'level').length * 10;
  function fabelbuch() {
    anhalten();
    const fab = window.WUNDERSTUBE_FABELN || [], gesamt = fabelSeiten(), offen = Math.min(siegelGesamt(), gesamt);
    const seite = $('div', { class: 'schirm uebersicht ws-fabelbuch' });
    $(seite, {},
      $('div', { class: 'ws-kopf' }, $('button', { 'aria-label': 'Zur Wunderstube', text: '←', onclick: () => sammlung() }), $('h1', {}, (() => { const e = $('span', { class: 'ws-h-sym' }); e.innerHTML = WS_SYMBOL.svg('buch'); return e; })(), ' Fabelbuch'), $('span')),
      $('p', { class: 'unter', text: `Jedes Siegel aus einem Meisterstück öffnet eine Seite. ${offen} von ${gesamt} Seiten offen.` }),
      $('div', { class: 'ws-seiten' }, Array.from({ length: gesamt }, (_, i) => {
        const f = fab[i], frei = i < offen;
        return $('button', { class: 'ws-seite' + (frei ? '' : ' zu'), disabled: !frei, onclick: () => lesen(seite, f, i) },
          $('span', { class: 'nr', text: String(i + 1) }),
          $('span', { text: frei ? (f ? f.titel : 'Text folgt') : '🔒' }));
      })));
    Spiel.zeige(seite);
  }
  // Vorlesen: vertonte Hörfassung (audio/fabeln/*.mp3, siehe tools/hoerfassung/fabeln.py); ohne Aufnahme kein Knopf
  let liest = false;
  function vorlesenStopp() { if (liest) { liest = false; Spiel.vorlesen.stopp(); } }
  function vorleseKnopf(f) {
    const a = (window.WUNDERSTUBE_FABEL_AUDIO || {})[f.titel];
    if (!a) return null;
    const knopf = $('button', { text: '🔊 Vorlesen' });
    const fertig = () => { liest = false; knopf.textContent = '🔊 Vorlesen'; };
    knopf.onclick = () => {
      if (liest) { vorlesenStopp(); fertig(); return; }
      liest = true; knopf.textContent = '⏹ Anhalten';
      Spiel.vorlesen.sprechen(a.datei, fertig);
    };
    return knopf;
  }
  function lesen(el, f, i) {
    const text = f ? f.text : 'Diese Seite ist freigeschaltet. Der Text (eine gemeinfreie Fabel oder ein Märchen im Originalwortlaut) wird noch eingetragen.';
    const o = $('div', { class: 'overlay lesen', role: 'dialog', 'aria-label': f ? f.titel : `Seite ${i + 1}` },
      $('div', { class: 'karton' }, $('h2', { text: f ? f.titel : `Seite ${i + 1}` }),
        f ? $('div', { class: 'quelle', text: `${f.autor} · ${f.quelle}` }) : null,
        $('div', { class: 'nachlesen' }, text.split(/\n\n+/).map(p => $('p', { text: p }))),
        f ? vorleseKnopf(f) : null,
        $('button', { class: 'haupt', text: 'Schließen', onclick: () => { vorlesenStopp(); o.remove(); } })));
    el.append(o);
  }

  // Levelpfad: Blöcke à 10 Level, Meisterstück am Blockende
  function pfad(sp) {
    anhalten();
    const d = daten(sp.id), n = anzahl(sp), bloecke = Math.ceil(n / 10);
    const aktBlock = Math.floor((Math.min(d.level, n) - 1) / 10);
    const seite = $('div', { class: 'schirm uebersicht ws-pfad' });
    $(seite, {},
      $('div', { class: 'ws-kopf' },
        $('button', { 'aria-label': 'Zur Wunderstube', text: '←', onclick: () => sammlung() }),
        $('h1', {}, symbol(sp, 'ws-h-sym'), ' ' + sp.titel),
        $('button', { 'aria-label': 'Spielregeln', text: '?', onclick: () => regelnZeigen(sp, seite) })),
      $('p', { class: 'unter', text: `${sterneSumme(d)} von ${n * 3} Sternen${d.runden ? ` · schon ${d.runden}-mal gemeistert` : ''}` }),
      gemeistert(sp)
        ? $('div', { class: 'ws-block ws-neustart' }, $('p', { text: `Alle ${n} Level mit 3 Sternen! Du kannst das Spiel zurücksetzen und die Perlen noch einmal verdienen.` }),
          $('button', { class: 'haupt', text: '↺ Zurücksetzen', onclick: () => zuruecksetzen(sp, seite) }))
        : $('p', { class: 'hinweis-klein', text: `Perlen gibt es für jeden Stern einmal. Hast du alle ${n} Level mit 3 Sternen gelöst, kannst du das Spiel zurücksetzen und sie noch einmal verdienen.` }),
      Array.from({ length: bloecke }, (_, b) => {
        const von = b * 10 + 1, offen = von <= d.level, siegel = (d.sterne[von + 9] || 0) > 0;
        return $('section', { class: 'ws-block' + (offen ? '' : ' zu') + (b === aktBlock ? ' aktuell' : '') },
          $('h2', {}, `Block ${b + 1}`, siegel ? $('span', { class: 'ws-siegel', 'aria-label': 'Siegel', text: ' ❦' }) : null),
          sp.bloecke && sp.bloecke[b] ? $('p', { class: 'ws-regel', text: sp.bloecke[b] }) : null,
          $('div', { class: 'ws-level' }, Array.from({ length: Math.min(10, n - b * 10) }, (_, i) => {
            const nr = von + i, frei = nr <= d.level, s = d.sterne[nr] || 0, meister = nr % 10 === 0;
            return $('button', { class: 'ws-lv' + (meister ? ' meister' : '') + (nr === d.level ? ' jetzt' : ''), disabled: !frei,
              'aria-label': `Level ${nr}${meister ? ', Meisterstück' : ''}${frei ? `, ${s} Sterne` : ', gesperrt'}`,
              onclick: () => starten(sp, nr) },
              $('span', { class: 'nr', text: meister ? '♛' : String(nr) }),
              $('span', { class: 'st', text: frei ? (s ? '★'.repeat(s) : '·') : '🔒' }));
          })));
      }));
    Spiel.zeige(seite);
    const akt = seite.querySelector('.ws-block.aktuell'); if (akt && akt.scrollIntoView) akt.scrollIntoView({ block: 'center' });
  }

  function zuruecksetzen(sp, el) {
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': `${sp.titel} zurücksetzen` },
      $('div', { class: 'karton' }, $('h2', { text: `${sp.titel} zurücksetzen?` }),
        $('p', { text: 'Du beginnst wieder bei Level 1, die Sterne dieses Spiels sind weg. Dafür bringt jedes Level noch einmal Perlen.' }),
        $('p', { text: 'Deine Perlen, die Siegel und das Fabelbuch bleiben.' }),
        $('button', { class: 'haupt', text: 'Ja, zurücksetzen', onclick: () => {
          if (!gemeistert(sp)) return; // Doppeltipp
          const d = daten(sp.id); d.runden = (d.runden || 0) + 1; d.level = 1; d.sterne = {}; d.taler = {};
          K.speichern(); o.remove(); pfad(sp); Spiel.meldung(`${sp.titel} beginnt von vorn`, 2200);
        } }),
        $('button', { text: 'Abbrechen', onclick: () => o.remove() })));
    el.append(o);
  }

  const en = sp => Zeitvertreib.englisch ? Zeitvertreib.englisch(sp.id) : null; // englische Kurzregeln, nur bei nicht-deutscher Gerätesprache
  function regelnZeigen(sp, el, weiter) {
    const e = en(sp);
    const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': sp.titel, lang: e ? 'en' : null },
      $('div', { class: 'karton' }, $('h2', { lang: 'de', text: sp.titel }), e ? $('p', { class: 'hinweis-klein', text: e.titel }) : null,
        (e ? e.regeln : sp.regeln.split('\n')).map(z => $('p', { text: z })),
        $('button', { class: 'haupt', text: e ? 'Got it' : 'Verstanden', onclick: () => { o.remove(); weiter && weiter(); } })));
    el.append(o);
  }

  // Tagesrätsel †: jeden Tag ein festes Level aus einem der Spiele (für alle gleich), doppelte Belohnung beim ersten Lösen am Tag.
  // Es zählt nicht für den Levelpfad, kann also auch ein noch gesperrtes Level sein.
  function tagesRaetsel() {
    const lv = spiele.filter(sp => sp.art === 'level' && anzahl(sp) > 0);
    if (!lv.length) return null;
    const t = heute(); let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    const sp = lv[h % lv.length], nr = Math.min(anzahl(sp), 4 + ((h >>> 8) % 36)); // Level 4–39: mittlere Schwierigkeit
    const st = K.stand(), geloest = !!(st.tages && st.tages.datum === t);
    return { sp, nr, geloest };
  }
  function tagesKachel() {
    const tr = tagesRaetsel(); if (!tr) return null;
    return $('button', { class: 'zv-tages' + (tr.geloest ? ' geloest' : ''), onclick: () => starten(tr.sp, tr.nr, { tages: true }) },
      symbol(tr.sp, 'ws-l-sym'),
      $('span', { class: 'zv-tages-text' },
        $('b', { text: 'Tagesrätsel' }),
        $('span', { text: `${tr.sp.titel}, Level ${tr.nr}` })),
      $('span', { class: 'zv-tages-lohn', text: tr.geloest ? '✓ heute gelöst' : 'doppelte Belohnung' }));
  }

  function starten(sp, levelNr, opt = {}) {
    anhalten();
    const d = daten(sp.id), alle = LEVEL()[sp.id] || [];
    const level = sp.art === 'level' ? Math.min(levelNr || d.level, alle.length) : null;
    const lv = level ? alle[level - 1] : null;
    const meister = !!level && level % 10 === 0 && !opt.tages;
    const tagesNeu = !!opt.tages && !(K.stand().tages && K.stand().tages.datum === heute());
    let vorbei = false;
    const elAnzeige = $('div', { class: 'anzeige', 'aria-live': 'polite' });
    const elRueck = $('button', { 'aria-label': 'Zug zurücknehmen', text: '↶', disabled: true, hidden: true });
    const elAufgabe = $('div', { class: 'aufgabe zv-aufgabe' });
    const feld = $('div', { class: 'feld zv-feld', 'data-still': true }); // Spiele spielen ihre eigenen Geräusche (Klang.spiel)
    const frei = sp.art === 'frei';
    const zurueck = () => level && !opt.tages ? pfad(sp) : sammlung(sp.art);
    const el = $('div', { class: `schirm zv ws zv-${sp.id}` },
      $('div', { class: 'leiste' },
        $('button', { 'aria-label': level ? 'Zum Levelpfad' : 'Zur Wunderstube', text: '☰', onclick: zurueck }),
        $('span', { class: 'zv-name' }, symbol(sp, 'ws-l-sym'), level ? ` ${level}${meister ? ' ♛' : ''}` : ' ' + sp.titel),
        elAnzeige, elRueck,
        $('button', { 'aria-label': 'Neu beginnen', text: '↺', onclick: () => frei ? inst.neu() : starten(sp, level, opt) }),
        $('button', { 'aria-label': 'Spielregeln', text: '?', onclick: () => regelnZeigen(sp, el) })),
      elAufgabe, feld);
    Spiel.zeige(el);
    let rueckFn = null;
    elRueck.addEventListener('click', () => { if (rueckFn && !vorbei) rueckFn(); });

    let inst = null;
    if (frei && window.Klang) Klang.ort('spiel', sp.id);
    function overlay(titel, inhalt, knoepfe) {
      const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': titel },
        $('div', { class: 'karton' }, $('h2', { text: titel }), inhalt,
          knoepfe.map(([t, f, haupt]) => $('button', { class: haupt ? 'haupt' : '', text: t, onclick: () => { o.remove(); f && f(); } }))));
      el.append(o); if (window.WsFx) WsFx.auftauchen(o.firstChild, 340); return o;
    }
    // bezahlt: Sterne, für die es die Perlen schon gab; bonus: Perlen zusätzlich (z. B. Sterntaler in der Schatzkammer)
    function abschluss(s, zeilen, knoepfe, extra, bonus = 0, bezahlt = 0) {
      vorbei = true; inst && inst.stopp && inst.stopp();
      const soll = belohnung(Math.max(0, s - bezahlt), meister || tagesNeu);
      if (s > 0) soll.perlen += bonus;
      if (window.Klang) Klang.ereignis(s > 0 ? 'erfolg' : 'fehler');
      const b = s > 0 ? K.gutschrift(soll) : null;
      const lohn = !b ? null : b.perlen ? `+${b.perlen} Perlen` : opt.tages ? 'Die Perlen für heute hast du schon.' : 'Die Perlen für dieses Level hast du schon.';
      overlay(s > 0 ? (meister ? 'Meisterstück!' : 'Geschafft') : 'Knapp daneben', [
        s > 0 ? sterneZeigen(s) : null,
        ...zeilen.filter(Boolean).map(z => $('p', { text: z })),
        lohn ? $('p', { class: 'ws-lohn', text: lohn }) : null,
        extra || null
      ], knoepfe);
    }
    // Sterne nacheinander aufleuchten lassen, mit Funken und Glockenton
    function sterneZeigen(s) {
      const box = $('div', { class: 'grosse-sterne', 'aria-label': `${s} von 3 Sternen` });
      for (let i = 0; i < 3; i++) box.append($('span', { class: 'ws-stern' + (i < s ? ' an' : ''), text: i < s ? '★' : '☆' }));
      if (window.WsFx) setTimeout(() => [...box.children].forEach((st, i) => {
        if (i >= s) return;
        WsFx.auftauchen(st, 420, 150 + i * 260);
        setTimeout(() => { if (window.Klang) Klang.ereignis('stern'); WsFx.funkenAn(st, '#e3b740', 10, 46); }, (WsFx.ruhig ? 60 : 330) + i * (WsFx.ruhig ? 90 : 260));
      }), 0);
      return box;
    }
    const ctx = {
      $, level, lv, meister, zufall: zufall((level || Date.now()) * 7919 + sp.id.length),
      daten: d,
      get vorbei() { return vorbei; },
      anzeige(t) { elAnzeige.textContent = t; },
      aufgabe(t) { elAufgabe.textContent = t; },
      rueck(fn, an) { rueckFn = fn; elRueck.hidden = !fn; elRueck.disabled = !fn || !an; },
      meldung: (t, ms) => Spiel.meldung(t, ms),
      // mehr: { perlen } = Perlen zusätzlich zur Sternbelohnung
      gewonnen(s, text, mehr = {}) {
        if (vorbei) return;
        if (opt.tages) { // Tagesrätsel: Levelpfad bleibt unverändert
          if (tagesNeu) { const st = K.stand(); st.tages = { datum: heute(), anzahl: ((st.tages && st.tages.anzahl) || 0) + 1 }; K.speichern(); }
          return abschluss(s, [tagesNeu ? 'Tagesrätsel gelöst – doppelte Belohnung!' : 'Tagesrätsel noch einmal gelöst.', text], [['Zur Wunderstube', sammlung, true]], null, tagesNeu ? mehr.perlen : 0, tagesNeu ? 0 : 3);
        }
        const bezahlt = d.sterne[level] || 0, erstesMal = !bezahlt;
        // Zusatzperle (Sterntaler) einmal je Level; vor dem 23.12.2026 gelöste Level haben keinen Eintrag und gelten als bezahlt
        d.taler = d.taler || {};
        const zusatz = erstesMal || d.taler[level] === 0 ? mehr.perlen || 0 : 0;
        if ('perlen' in mehr && (erstesMal || zusatz)) d.taler[level] = zusatz;
        d.sterne[level] = Math.max(d.sterne[level] || 0, s);
        if (level === d.level) d.level++;
        K.speichern();
        const siegel = meister && erstesMal && !d.runden ? $('p', { class: 'ws-siegel-text' }, $('span', { class: 'ws-siegel', text: '❦' }), ` Siegel für Block ${level / 10}!${siegelGesamt() <= fabelSeiten() ? ' Neue Seite im Fabelbuch.' : ''}`) : null;
        const weiter = level < alle.length ? [['Nächstes Level', () => starten(sp, level + 1), true]] : [];
        abschluss(s, [text, s < 3 && sp.dreiSterne ? `3 Sterne: ${sp.dreiSterne}` : '', bezahlt < 3 && gemeistert(sp) ? `Alle ${alle.length} Level mit 3 Sternen! Auf dem Levelpfad kannst du das Spiel zurücksetzen und die Perlen noch einmal verdienen.` : ''], [...weiter, ['Levelpfad', () => pfad(sp), !weiter.length]], siegel, zusatz, bezahlt);
      },
      // knapp: wie wenig gefehlt hat (z. B. „Nur noch 2 Steine!“)
      verloren(text, knapp) {
        if (vorbei) return;
        abschluss(0, [knapp, text || 'Nicht geschafft.', 'Neu versuchen kostet nichts.'], [['Nochmal', () => starten(sp, level, opt), true], opt.tages ? ['Zur Wunderstube', sammlung] : ['Levelpfad', () => pfad(sp)]]);
      },
      runde(punkte, text) {
        if (vorbei) return;
        const g = sp.sternPunkte, s = punkte >= g[2] ? 3 : punkte >= g[1] ? 2 : punkte >= g[0] ? 1 : 0;
        const neu = punkte > (d.rekord || 0); if (neu) d.rekord = punkte; K.speichern();
        abschluss(s, [text || '', `${punkte} Punkte${neu ? ' – neuer Rekord!' : ` (Rekord ${d.rekord})`}`,
          s < 3 ? `Nächster Stern ab ${g[s]} Punkten.` : ''], [['Neue Runde', () => starten(sp), true], ['Zur Wunderstube', sammlung]]);
      },
      overlay,
      // Spiele ohne Punkte
      merken(spiel) { if (spiel) d.spiel = spiel; else delete d.spiel; K.speichern(); },
      bestwert(k, wert, art) {
        const b = d.best = d.best && typeof d.best === 'object' ? d.best : {}, alt = b[k], neu = !Number.isFinite(alt) || (art === 'min' ? wert < alt : wert > alt);
        if (neu) b[k] = wert; K.speichern(); return neu;
      },
      schluss(titel, zeilen, knoepfe) {
        if (window.Klang) Klang.ereignis('erfolg');
        return overlay(titel, zeilen.filter(Boolean).map(z => $('p', { text: z })), knoepfe || [['Neues Spiel', () => inst.neu(true), true], ['Zur Wunderstube', () => sammlung('frei')]]);
      }
    };
    inst = sp.starten(feld, ctx);
    laufend = inst;
    if (!d.gesehen) { d.gesehen = true; K.speichern(); regelnZeigen(sp, el); }
    else if (lv && lv.neu) overlay('Neu in diesem Block', [$('p', { text: lv.neu })], [['Los', null, true]]);
  }

  window.Zeitvertreib = {
    registrieren(sp) { spiele.push(sp); },
    sammlung, fabelbuch, pfad: id => pfad(spiele.find(s => s.id === id)),
    starten: (id, n, opt) => starten(spiele.find(s => s.id === id), n, opt), tagesRaetsel, _zufall: zufall, spiele, _laufend: () => laufend, _anhalten: anhalten
  };
})();
