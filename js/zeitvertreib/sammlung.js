/* Zeitvertreib an Bord – Spielesammlung neben dem Story-Modus (konzept-v0.1 Abschn. 6).
   Frei spielbar, verdient Reisepunkte (Tagesgrenze) und Perlen. Alle Spiele sind thematische Eigenentwürfe ohne Buchgrundlage †.
   Ein Spiel meldet sich mit Zeitvertreib.registrieren({ id, titel, sym, kurz, regeln, art: 'level'|'endlos', sternPunkte?, starten(feld, ctx) }) an.
   starten() gibt ein Objekt zurück, das stopp() haben darf. */
(function () {
  'use strict';
  const { $, sterneText } = Spiel.hilfen;
  const K = Spiel.konto;
  const spiele = [];

  // Belohnung je Ergebnis († Startwerte): 1–2 Sterne = 1 Reisepunkt, 3 Sterne = 2; Perlen = Sterne.
  const belohnung = s => ({ rp: s >= 3 ? 2 : s >= 1 ? 1 : 0, perlen: s });

  // Zufallszahlen mit Startwert: Level n ist für alle Spieler gleich.
  function zufall(seed) {
    let a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const daten = id => { const st = K.stand(); st.zv = st.zv || {}; return (st.zv[id] = st.zv[id] || { level: 1, rekord: 0, sterne: {} }); };

  function sammlung() {
    if (laufend) { laufend.stopp && laufend.stopp(); laufend = null; }
    const st = K.stand();
    const tag = st.rpTag && st.rpTag.datum === new Date().toLocaleDateString('sv') ? st.rpTag.n : 0;
    Spiel.zeige($('div', { class: 'schirm uebersicht zv-sammlung' },
      $('h1', { text: 'Zeitvertreib an Bord' }),
      $('p', { class: 'unter', text: 'Spiele für zwischendurch – sie bringen Reisepunkte und Perlen' }),
      $('div', { class: 'konto' },
        $('span', { class: 'werte', text: `◉ ${st.perlen} Perlen` }),
        $('span', { class: 'werte rp', text: K.rpText() })),
      $('p', { class: 'hinweis-klein', text: `Heute verdient: ${tag}/${K.regeln.rpTagZeitvertreib} Reisepunkte. Perlen gibt es ohne Grenze.` }),
      $('div', { class: 'zv-kacheln' }, spiele.map(sp => {
        const d = daten(sp.id);
        return $('button', { class: 'zv-kachel', onclick: () => starten(sp) },
          $('span', { class: 'zv-sym', text: sp.sym }),
          $('span', { class: 'zv-titel', text: sp.titel }),
          $('span', { class: 'zv-kurz', text: sp.kurz }),
          $('span', { class: 'zv-stand', text: sp.art === 'level' ? `Level ${d.level}` : (d.rekord ? `Rekord ${d.rekord}` : 'noch kein Rekord') }));
      })),
      $('button', { text: '← Zur Geschichte', onclick: () => Spiel.uebersicht() }),
      $('p', { class: 'hinweis-klein', text: 'Die Spiele sind eigene Entwürfe im Meeres-Thema, nicht aus dem Buch. Werte (Punkte, Belohnungen) sind Startwerte.' })
    ));
  }

  let laufend = null;
  function starten(sp, levelNr) {
    if (laufend) { laufend.stopp && laufend.stopp(); laufend = null; }
    const d = daten(sp.id);
    const level = sp.art === 'level' ? (levelNr || d.level) : null;
    let vorbei = false;
    const elAnzeige = $('div', { class: 'anzeige', 'aria-live': 'polite' });
    const elRueck = $('button', { 'aria-label': 'Zug zurücknehmen', text: '↶', disabled: true, hidden: true });
    const elAufgabe = $('div', { class: 'aufgabe zv-aufgabe' });
    const feld = $('div', { class: 'feld zv-feld' });
    const el = $('div', { class: `schirm zv zv-${sp.id}` },
      $('div', { class: 'leiste' },
        $('button', { 'aria-label': 'Zur Sammlung', text: '☰', onclick: () => sammlung() }),
        $('span', { class: 'zv-name', text: sp.sym + ' ' + sp.titel + (level ? ` · ${level}` : '') }),
        elAnzeige, elRueck,
        $('button', { 'aria-label': 'Neu beginnen', text: '↺', onclick: () => starten(sp, level) }),
        $('button', { 'aria-label': 'Spielregeln', text: '?', onclick: () => regeln() })),
      elAufgabe, feld);
    Spiel.zeige(el);
    let rueckFn = null;
    elRueck.addEventListener('click', () => { if (rueckFn && !vorbei) rueckFn(); });

    function overlay(titel, inhalt, knoepfe) {
      const o = $('div', { class: 'overlay', role: 'dialog', 'aria-label': titel },
        $('div', { class: 'karton' }, $('h2', { text: titel }), inhalt,
          knoepfe.map(([t, f, haupt]) => $('button', { class: haupt ? 'haupt' : '', text: t, onclick: () => { o.remove(); f && f(); } }))));
      el.append(o); return o;
    }
    function regeln() { overlay(sp.titel, sp.regeln.split('\n').map(z => $('p', { text: z })), [['Verstanden', null, true]]); }
    function abschluss(s, zeilen, knoepfe) {
      vorbei = true; inst && inst.stopp && inst.stopp();
      const b = s > 0 ? K.gutschrift(belohnung(s)) : null;
      const lohn = b ? [`+${b.perlen} Perlen`, b.rp ? `+${b.rp} Reisepunkte` : (belohnung(s).rp ? 'Tagesgrenze für Reisepunkte erreicht' : null)].filter(Boolean).join(' · ') : null;
      overlay(s > 0 ? 'Geschafft' : 'Vorbei', [
        s > 0 ? $('div', { class: 'grosse-sterne', 'aria-label': `${s} von 3 Sternen`, text: sterneText(s) }) : null,
        ...zeilen.map(z => $('p', { text: z })),
        lohn ? $('p', { text: lohn }) : null
      ], knoepfe);
    }
    const ctx = {
      $, level, zufall: zufall((level || Date.now()) * 7919 + sp.id.length),
      daten: d,
      get vorbei() { return vorbei; },
      anzeige(t) { elAnzeige.textContent = t; },
      aufgabe(t) { elAufgabe.textContent = t; },
      rueck(fn, an) { rueckFn = fn; elRueck.hidden = !fn; elRueck.disabled = !fn || !an; },
      meldung: (t, ms) => Spiel.meldung(t, ms),
      // Level-Spiele: gewonnen mit Sternen, verloren ohne Belohnung (neu versuchen ist frei)
      gewonnen(s, text) {
        if (vorbei) return;
        d.sterne[level] = Math.max(d.sterne[level] || 0, s);
        if (level === d.level) d.level++;
        K.speichern();
        abschluss(s, [text || ''], [['Nächstes Level', () => starten(sp, level + 1), true], ['Zur Sammlung', sammlung]]);
      },
      verloren(text) {
        if (vorbei) return;
        abschluss(0, [text || 'Nicht geschafft.', 'Neu versuchen kostet nichts.'], [['Nochmal', () => starten(sp, level), true], ['Zur Sammlung', sammlung]]);
      },
      // Endlos-Spiele: Runde vorbei mit Punktzahl; Sterne nach sp.sternPunkte
      runde(punkte, text) {
        if (vorbei) return;
        const g = sp.sternPunkte, s = punkte >= g[2] ? 3 : punkte >= g[1] ? 2 : punkte >= g[0] ? 1 : 0;
        const neu = punkte > (d.rekord || 0); if (neu) d.rekord = punkte; K.speichern();
        abschluss(s, [text || '', `${punkte} Punkte${neu ? ' – neuer Rekord!' : ` (Rekord ${d.rekord})`}`,
          s < 3 ? `Nächster Stern ab ${g[s]} Punkten.` : ''], [['Neue Runde', () => starten(sp), true], ['Zur Sammlung', sammlung]]);
      },
      overlay
    };
    const inst = sp.starten(feld, ctx);
    laufend = inst;
    if (!d.gesehen) { d.gesehen = true; K.speichern(); regeln(); }
  }

  window.Zeitvertreib = {
    registrieren(sp) { spiele.push(sp); },
    sammlung, starten: (id, n) => starten(spiele.find(s => s.id === id), n), _zufall: zufall, spiele, _laufend: () => laufend
  };
})();
