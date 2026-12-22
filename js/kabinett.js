/* Kabinett – der Leser (Avatar) und seine Sammlung: Rang, Eigenschaften, Titel, Gegenstände, Logbuch, Statistik.
   Je Autor eigen (Spiel.konto.autor()): alle Werke eines Autors teilen Leser, Eigenschaften und Rang. Perlen und Wunderstube gelten für alle.
   Rang-Namen aus buch.json (raenge: [[EP, Name, Zeichen], …]); die Schwellen sind Anteile der beim Autor erreichbaren EP
   (0 / 15 / 45 / 80 %), damit auch kurze Werke (Poe) den höchsten Rang erreichen. Der Name gilt für alle (Einstellungen).
   Grundlage: konzept-v0.1 Abschn. 7 (Avatar und Fortschritt). Rang-Schwellen, Trainingspreise und Bonuswerte sind Startwerte †.
   Der Leser lebt außerhalb der Geschichte (Rahmenwelt) und kommt in der Handlung nicht vor. */
(function () {
  'use strict';
  const { $ } = Spiel.hilfen;
  const K = Spiel.konto;

  const RAENGE = [[0, 'Leser', '✦'], [2000, 'Kenner', '✧'], [6000, 'Gelehrter', '❖'], [12000, 'Meister', '♛']]; // † allgemeine EP-Schwellen (20.000 Meilen: alle Level ≈ 15 000 EP)
  const ANTEILE = [0, 0.15, 0.45, 0.8]; // † Rang-Schwellen als Anteil der erreichbaren EP des Autors
  // Ränge des Autors: Namen aus dem Buch, Schwellen aus den erreichbaren EP (auf 10 gerundet)
  const raenge = au => {
    const A = au || K.autor(), b = A.werke[0] || (window.Buecher && Buecher.aktiv()), namen = (b && b.raenge) || RAENGE;
    return namen.map((r, i) => [i === 0 ? 0 : Math.round((ANTEILE[i] != null ? ANTEILE[i] : i / namen.length) * A.maxEp / 10) * 10, r[1], r[2]]);
  };
  const EIGENSCHAFTEN = [
    ['scharfsinn', 'Scharfsinn', 'In Logikrätseln (Indizienbrett, Kurs, Zahlenrad …) zählt der erste Fehler eines Levels nicht.'],
    ['beobachtung', 'Beobachtung', 'Bilder und Abfolgen bleiben länger sichtbar, beim Kurs wird der nächste Wegpunkt markiert.'],
    ['geschick', 'Geschick', 'Treibende Karten kommen langsamer; +10 % Sternzeit je Stufe.'],
    ['ueberzeugung', 'Überzeugungskraft', 'Im Wortduell zählt das erste falsche Argument eines Levels nicht.'],
    ['wissen', 'Wissen', 'Der Hinweis-Tipp kostet je Stufe 1 Perle weniger.']
  ];
  const PREIS = [30, 80, 150]; // † Perlen für Stufe 1, 2, 3

  const avatar = () => K.autor().avatar;
  const leserName = () => K.stand().leserName || '';
  function rang(ep, au) {
    const R = raenge(au);
    let i = 0; for (let k = 0; k < R.length; k++) if (ep >= R[k][0]) i = k;
    const naechster = R[i + 1] || null;
    return { name: R[i][1], zeichen: R[i][2] || '✦', stufe: i, naechster, anteil: naechster ? (ep - R[i][0]) / (naechster[0] - R[i][0]) : 1 };
  }
  // Knopf für die Buchübersicht: Zeichen, Rang und EP des Lesers bei diesem Autor
  function knopf(zurueck) {
    const A = K.autor(), ep = A.ep, r = rang(ep, A);
    return $('button', { class: 'kabinett-knopf', onclick: () => kabinett(zurueck) },
      $('span', { class: 'k-sym', 'aria-hidden': 'true', text: r.zeichen }),
      $('span', { class: 'kk-text' },
        $('b', { text: 'Kabinett' + (leserName() ? ` · ${leserName()}` : '') }),
        $('span', { class: 'hinweis-klein', text: `${r.name} · ${ep} EP · Eigenschaften, Sammlung, Logbuch` })));
  }

  function kabinett(zurueck, reiter) {
    zurueck = zurueck || (() => Spiel.uebersicht());
    reiter = reiter || 'leser';
    const st = K.stand(), A = K.autor(), a = A.avatar, ep = A.ep, r = rang(ep, A);
    const knopf = (id, t) => $('button', { class: 'reiter' + (reiter === id ? ' aktiv' : ''), text: t, onclick: () => kabinett(zurueck, id) });
    const neu = () => kabinett(zurueck, reiter);
    const wo = l => (A.werke.length > 1 ? Buecher.get(l.buchId).kurztitel + ', ' : '') + 'Kapitel ' + l.kapitel;
    let inhalt;
    if (reiter === 'leser') {
      const name = $('div', { class: 'name-feld' }, leserName() || 'Leser',
        $('span', { class: 'hinweis-klein', text: leserName() ? '' : ' · Namen unter ⚙ Einstellungen eintragen' }));
      inhalt = [
        $('div', { class: 'leser-karte' },
          $('div', { class: 'leser-bild', 'aria-hidden': 'true', text: r.zeichen }),
          $('div', { class: 'leser-text' }, name,
            $('div', { class: 'rang', text: r.name + (a.titel ? ` · „${a.titel}“` : '') }),
            $('div', { class: 'balken' }, $('div', { style: `width:${Math.round(r.anteil * 100)}%` })),
            $('div', { class: 'hinweis-klein', text: r.naechster ? `${ep} EP · ${r.naechster[1]} ab ${r.naechster[0]} EP` : `${ep} EP · höchster Rang` }))),
        $('p', { class: 'hinweis-klein', text: `Eigenschaften trainierst du mit Perlen (du hast ◉ ${st.perlen}). Sie gelten für alle Werke von ${A.werke[0] ? A.werke[0].autor : 'diesem Autor'}. Sie erleichtern Rätsel, lösen sie aber nie.` }),
        EIGENSCHAFTEN.map(([id, titel, text]) => {
          const stufe = a.eig[id] || 0, preis = PREIS[stufe];
          return $('div', { class: 'eig' },
            $('div', { class: 'eig-kopf' }, $('b', { text: titel }), $('span', { class: 'eig-stufe', 'aria-label': `Stufe ${stufe} von 3`, text: '◆'.repeat(stufe) + '◇'.repeat(3 - stufe) })),
            $('div', { class: 'hinweis-klein', text }),
            preis != null ? $('button', { text: `Trainieren – ◉ ${preis}`, disabled: st.perlen < preis, onclick: () => {
              if (st.perlen < preis || (a.eig[id] || 0) !== stufe) return; // Doppeltipp kauft nicht zweimal
              st.perlen -= preis; a.eig[id] = stufe + 1; K.speichern(); if (window.Klang) Klang.ereignis('erfolg');
              Spiel.meldung(`${titel} jetzt Stufe ${stufe + 1}`); neu();
            } }) : $('div', { class: 'hinweis-klein', text: 'Höchste Stufe erreicht.' }));
        })];
    } else if (reiter === 'sammlung') {
      const lvs = A.werke.flatMap(w => w.levels);
      const gg = lvs.filter(l => l.belohnung && l.belohnung.gegenstand), ti = lvs.filter(l => l.belohnung && l.belohnung.titel);
      const hatG = new Set(st.gegenstaende || []), hatT = new Set(st.titel || []);
      inhalt = [
        $('h2', { text: 'Meilensteine' }),
        $('p', { class: 'hinweis-klein', text: 'Für 25, 50, 75 und 100 % eines Buchs gibt es Perlen und einen Stempel.' }),
        $('div', { class: 'meilensteine' }, A.werke.map(w => {
          const hat = K.buch(w.id).meilensteine || [];
          return $('div', { class: 'ms-zeile' }, $('span', { class: 'ms-titel', text: w.kurztitel }),
            $('span', { class: 'ms-stempel' }, K.MEILENSTEINE.map(([an, pe]) => $('span', { class: 'stempel' + (hat.includes(an) ? ' da' : ''),
              title: `${an} % · ${pe} Perlen`, 'aria-label': `${an} Prozent ${hat.includes(an) ? 'erreicht' : 'offen'}`, text: an === 100 ? '✓' : String(an) }))));
        })),
        $('h2', { text: `Gegenstände (${gg.filter(l => hatG.has(l.belohnung.gegenstand)).length}/${gg.length})` }),
        $('div', { class: 'sammel-liste' }, gg.map(l => {
          const da = hatG.has(l.belohnung.gegenstand);
          return $('div', { class: 'sammel' + (da ? '' : ' zu') },
            $('b', { text: da ? l.belohnung.gegenstand : '???' }),
            $('span', { class: 'hinweis-klein', text: da ? `${wo(l)}, Level ${l.level}: ${l.titel}` : `aus ${wo(l)}` }));
        })),
        $('h2', { text: `Titel (${ti.filter(l => hatT.has(l.belohnung.titel)).length}/${ti.length})` }),
        $('p', { class: 'hinweis-klein', text: 'Tippe einen Titel an, um ihn neben deinem Rang zu tragen.' }),
        $('div', { class: 'sammel-liste' }, ti.map(l => {
          const da = hatT.has(l.belohnung.titel), an = a.titel === l.belohnung.titel;
          return $('button', { class: 'sammel' + (da ? '' : ' zu') + (an ? ' an' : ''), disabled: !da,
            onclick: () => { a.titel = an ? '' : l.belohnung.titel; K.speichern(); neu(); } },
            $('b', { text: da ? l.belohnung.titel : '???' }),
            $('span', { class: 'hinweis-klein', text: da ? (an ? 'wird getragen' : wo(l)) : `aus ${wo(l)}` }));
        }))];
    } else if (reiter === 'logbuch') {
      const alleLv = A.werke.flatMap(w => w.levels), offen = alleLv.filter(l => l.logbuch && (st.sterne[l.id] || 0) > 0);
      inhalt = [
        $('p', { class: 'hinweis-klein', text: `${offen.length} von ${alleLv.filter(l => l.logbuch).length} Einträgen. Jedes gelöste Level schreibt einen Eintrag.` }),
        offen.length ? offen.map(l => $('details', { class: 'logbuch-eintrag' },
          $('summary', {}, $('b', { text: l.logbuch.titel }), $('span', { class: 'hinweis-klein', text: ` · ${wo(l)}` })),
          $('p', { text: l.logbuch.text }))) : $('p', { text: 'Noch leer – löse das erste Level.' })];
    } else {
      const lvs = A.werke.flatMap(w => w.levels), sterne = lvs.reduce((s, l) => s + (st.sterne[l.id] || 0), 0);
      const zv = Object.values(st.zv || {}), zvSterne = zv.reduce((s, d) => s + Object.values(d.sterne || {}).reduce((x, y) => x + y, 0), 0);
      const zvLevel = zv.reduce((s, d) => s + Object.keys(d.sterne || {}).length, 0);
      const zeile = (t, w) => $('div', { class: 'stat' }, $('span', { text: t }), $('b', { text: String(w) }));
      inhalt = [
        $('h2', { text: A.werke[0] ? A.werke[0].autor : 'Dieser Autor' }),
        window.Regal && (window.AUTOREN || {})[A.id] ? $('button', { class: 'link', text: '✒ Über den Autor', onclick: () => Regal.autor(A.id) }) : null,
        zeile('Gelöste Level', `${lvs.filter(l => st.sterne[l.id] > 0).length} / ${lvs.length}`),
        zeile('Sterne', `${sterne} / ${lvs.length * 3}`),
        zeile('Davon mit 3 Sternen', lvs.filter(l => st.sterne[l.id] === 3).length),
        zeile('Erfahrung', `${ep} von ${A.maxEp} EP`),
        $('h2', { text: 'Für alle Bücher' }),
        zeile('Perlen', st.perlen),
        zeile('Wunderstube: gelöste Level', zvLevel),
        zeile('Wunderstube: Sterne', zvSterne),
        zeile('Tagesrätsel gelöst', (st.tages && st.tages.anzahl) || 0)];
    }
    Spiel.zeige($('div', { class: 'schirm uebersicht kabinett' },
      $('div', { class: 'kopfzeile' }, $('button', { 'aria-label': 'Zurück', text: '←', onclick: zurueck }), $('span', { class: 'kopf-titel', text: 'Kabinett' }), $('span')),
      $('p', { class: 'unter kab-buch', text: A.werke[0] ? A.werke[0].autor : '' }),
      $('div', { class: 'reiterleiste' }, knopf('leser', 'Leser'), knopf('sammlung', 'Sammlung'), knopf('logbuch', 'Logbuch'), knopf('statistik', 'Zahlen')),
      inhalt.flat(3)));
  }

  window.Kabinett = { zeigen: kabinett, knopf, rang, EIGENSCHAFTEN, RAENGE };
})();
