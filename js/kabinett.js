/* Kabinett – der Leser (Avatar) und seine Sammlung: Rang, Eigenschaften, Titel, Gegenstände, Logbuch, Statistik.
   Grundlage: konzept-v0.1 Abschn. 7 (Avatar und Fortschritt). Rang-Schwellen, Trainingspreise und Bonuswerte sind Startwerte †.
   Der Leser lebt außerhalb der Geschichte (Rahmenwelt) und kommt in der Handlung nicht vor. */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;
  const K = Spiel.konto;

  const RAENGE = [[0, 'Schiffsjunge'], [2000, 'Maat'], [6000, 'Steuermann'], [12000, 'Kapitän']]; // † EP-Schwellen (alle Level zusammen ≈ 15 000 EP)
  const EIGENSCHAFTEN = [
    ['scharfsinn', 'Scharfsinn', 'In Logikrätseln (Indizienbrett, Kurs, Zahlenrad …) zählt der erste Fehler eines Levels nicht.'],
    ['beobachtung', 'Beobachtung', 'Bilder und Abfolgen bleiben länger sichtbar, beim Kurs wird der nächste Wegpunkt markiert.'],
    ['geschick', 'Geschick', 'Treibende Karten kommen langsamer; +10 % Sternzeit je Stufe.'],
    ['ueberzeugung', 'Überzeugungskraft', 'Im Wortduell zählt das erste falsche Argument eines Levels nicht.'],
    ['wissen', 'Wissen', 'Der Hinweis-Tipp kostet je Stufe 1 Perle weniger.'],
    ['ausdauer', 'Ausdauer', '+1 Reisepunkt Maximum je Stufe.']
  ];
  const PREIS = [30, 80, 150]; // † Perlen für Stufe 1, 2, 3

  function avatar() {
    const st = K.stand();
    st.avatar = st.avatar || {};
    st.avatar.eig = st.avatar.eig || {};
    return st.avatar;
  }
  function rang(ep) {
    let i = 0; for (let k = 0; k < RAENGE.length; k++) if (ep >= RAENGE[k][0]) i = k;
    const naechster = RAENGE[i + 1] || null;
    return { name: RAENGE[i][1], stufe: i, naechster, anteil: naechster ? (ep - RAENGE[i][0]) / (naechster[0] - RAENGE[i][0]) : 1 };
  }

  function kabinett(zurueck, reiter) {
    zurueck = zurueck || (() => Menue.start());
    reiter = reiter || 'leser';
    const st = K.stand(), a = avatar(), r = rang(st.ep || 0);
    const knopf = (id, t) => $('button', { class: 'reiter' + (reiter === id ? ' aktiv' : ''), text: t, onclick: () => kabinett(zurueck, id) });
    const neu = () => kabinett(zurueck, reiter);
    let inhalt;
    if (reiter === 'leser') {
      const name = $('input', { type: 'text', class: 'name-feld', maxlength: 24, value: a.name || '', placeholder: 'Dein Name', 'aria-label': 'Name des Lesers',
        onchange: e => { a.name = e.target.value.trim(); K.speichern(); } });
      inhalt = [
        $('div', { class: 'leser-karte' },
          $('div', { class: 'leser-bild', 'aria-hidden': 'true', text: ['⚓', '🧭', '☸', '♛'][r.stufe] }),
          $('div', { class: 'leser-text' }, name,
            $('div', { class: 'rang', text: r.name + (a.titel ? ` · „${a.titel}“` : '') }),
            $('div', { class: 'balken' }, $('div', { style: `width:${Math.round(r.anteil * 100)}%` })),
            $('div', { class: 'hinweis-klein', text: r.naechster ? `${st.ep || 0} EP · ${r.naechster[1]} ab ${r.naechster[0]} EP` : `${st.ep || 0} EP · höchster Rang` }))),
        $('p', { class: 'hinweis-klein', text: `Eigenschaften trainierst du mit Perlen (du hast ◉ ${st.perlen}). Sie erleichtern Rätsel, lösen sie aber nie.` }),
        EIGENSCHAFTEN.map(([id, titel, text]) => {
          const stufe = a.eig[id] || 0, preis = PREIS[stufe];
          return $('div', { class: 'eig' },
            $('div', { class: 'eig-kopf' }, $('b', { text: titel }), $('span', { class: 'eig-stufe', 'aria-label': `Stufe ${stufe} von 3`, text: '◆'.repeat(stufe) + '◇'.repeat(3 - stufe) })),
            $('div', { class: 'hinweis-klein', text }),
            preis != null ? $('button', { text: `Trainieren – ◉ ${preis}`, disabled: st.perlen < preis, onclick: () => {
              if (st.perlen < preis) return;
              st.perlen -= preis; a.eig[id] = stufe + 1; K.speichern(); if (window.Klang) Klang.ereignis('erfolg');
              Spiel.meldung(`${titel} jetzt Stufe ${stufe + 1}`); neu();
            } }) : $('div', { class: 'hinweis-klein', text: 'Höchste Stufe erreicht.' }));
        })];
    } else if (reiter === 'sammlung') {
      const lvs = Spiel.levels();
      const gg = lvs.filter(l => l.belohnung && l.belohnung.gegenstand), ti = lvs.filter(l => l.belohnung && l.belohnung.titel);
      const hatG = new Set(st.gegenstaende || []), hatT = new Set(st.titel || []);
      inhalt = [
        $('h2', { text: `Gegenstände (${gg.filter(l => hatG.has(l.belohnung.gegenstand)).length}/${gg.length})` }),
        $('div', { class: 'sammel-liste' }, gg.map(l => {
          const da = hatG.has(l.belohnung.gegenstand);
          return $('div', { class: 'sammel' + (da ? '' : ' zu') },
            $('b', { text: da ? l.belohnung.gegenstand : '???' }),
            $('span', { class: 'hinweis-klein', text: da ? `Kapitel ${l.kapitel}, Level ${l.level}: ${l.titel}` : `aus Kapitel ${l.kapitel}` }));
        })),
        $('h2', { text: `Titel (${ti.filter(l => hatT.has(l.belohnung.titel)).length}/${ti.length})` }),
        $('p', { class: 'hinweis-klein', text: 'Tippe einen Titel an, um ihn neben deinem Rang zu tragen.' }),
        $('div', { class: 'sammel-liste' }, ti.map(l => {
          const da = hatT.has(l.belohnung.titel), an = a.titel === l.belohnung.titel;
          return $('button', { class: 'sammel' + (da ? '' : ' zu') + (an ? ' an' : ''), disabled: !da,
            onclick: () => { a.titel = an ? '' : l.belohnung.titel; K.speichern(); neu(); } },
            $('b', { text: da ? l.belohnung.titel : '???' }),
            $('span', { class: 'hinweis-klein', text: da ? (an ? 'wird getragen' : `Kapitel ${l.kapitel}`) : `aus Kapitel ${l.kapitel}` }));
        }))];
    } else if (reiter === 'logbuch') {
      const offen = Spiel.levels().filter(l => l.logbuch && (st.sterne[l.id] || 0) > 0);
      inhalt = [
        $('p', { class: 'hinweis-klein', text: `${offen.length} von ${Spiel.levels().filter(l => l.logbuch).length} Einträgen. Jedes gelöste Level schreibt einen Eintrag.` }),
        offen.length ? offen.map(l => $('details', { class: 'logbuch-eintrag' },
          $('summary', {}, $('b', { text: l.logbuch.titel }), $('span', { class: 'hinweis-klein', text: ` · Kap. ${l.kapitel}` })),
          $('p', { text: l.logbuch.text }))) : $('p', { text: 'Noch leer – löse das erste Level.' })];
    } else {
      const lvs = Spiel.levels(), sterne = lvs.reduce((s, l) => s + (st.sterne[l.id] || 0), 0);
      const zv = Object.values(st.zv || {}), zvSterne = zv.reduce((s, d) => s + Object.values(d.sterne || {}).reduce((x, y) => x + y, 0), 0);
      const zvLevel = zv.reduce((s, d) => s + Object.keys(d.sterne || {}).length, 0);
      const zeile = (t, w) => $('div', { class: 'stat' }, $('span', { text: t }), $('b', { text: String(w) }));
      inhalt = [
        zeile('Gelöste Level (Geschichte)', `${lvs.filter(l => st.sterne[l.id] > 0).length} / ${lvs.length}`),
        zeile('Sterne (Geschichte)', `${sterne} / ${lvs.length * 3}`),
        zeile('Davon mit 3 Sternen', lvs.filter(l => st.sterne[l.id] === 3).length),
        zeile('Wunderstube: gelöste Level', zvLevel),
        zeile('Wunderstube: Sterne', zvSterne),
        zeile('Erfahrung', `${st.ep || 0} EP`),
        zeile('Perlen', st.perlen),
        zeile('Tagesrätsel gelöst', (st.tages && st.tages.anzahl) || 0)];
    }
    Spiel.zeige($('div', { class: 'schirm uebersicht kabinett' },
      $('div', { class: 'kopfzeile' }, $('button', { 'aria-label': 'Zurück', text: '←', onclick: zurueck }), $('span', { class: 'kopf-titel', text: 'Kabinett' }), $('span')),
      $('div', { class: 'reiterleiste' }, knopf('leser', 'Leser'), knopf('sammlung', 'Sammlung'), knopf('logbuch', 'Logbuch'), knopf('statistik', 'Zahlen')),
      inhalt.flat(3)));
  }

  window.Kabinett = { zeigen: kabinett, rang, EIGENSCHAFTEN, RAENGE };
})();
