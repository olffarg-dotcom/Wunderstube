/* Zeitvertreib: Probenflaschen (Umfüllen) †. Schichten umfüllen, bis jede Flasche nur eine Farbe enthält.
   Level n ist fest (Startwert n), wird per Löser auf Lösbarkeit geprüft; Richtwert für 3 Sterne = Zugzahl des Lösers. */
(function () {
  'use strict';
  const HOCH = 4;
  const FARBEN = [ // † Meeresfarben
    ['#2f5d8a', 'Tiefsee'], ['#b8443a', 'Koralle'], ['#4f8a3c', 'Seegras'], ['#d9b44a', 'Sand'], ['#7a3f7d', 'Purpur'],
    ['#ece6d6', 'Perlmutt'], ['#2b2522', 'Sepia'], ['#3fa3a0', 'Lagune'], ['#e07a2f', 'Seestern'], ['#d98aa6', 'Muschelrosa']
  ];

  function stufe(n) {
    const farben = Math.min(3 + Math.floor((n - 1) / 3), 10);
    const leer = n >= 30 ? 1 : 2;                  // ab Level 30 nur eine leere Flasche, dafür eine halbvolle mehr (s. u.)
    const verdeckt = n >= 12;                      // ab Level 12 sind die unteren Schichten trüb
    return { farben, leer, verdeckt };
  }

  const oben = f => f[f.length - 1];
  const einfarbig = f => f.every(x => x === f[0]);
  const geloest = fl => fl.every(f => f.length === 0 || (f.length === HOCH && einfarbig(f)));
  function kannGiessen(fl, i, j) {
    if (i === j || !fl[i].length || fl[j].length >= HOCH) return false;
    return !fl[j].length || oben(fl[j]) === oben(fl[i]);
  }
  function giessen(fl, i, j) { // gibt Anzahl umgefüllter Schichten zurück
    const c = oben(fl[i]); let n = 0;
    while (fl[i].length && oben(fl[i]) === c && fl[j].length < HOCH) { fl[j].push(fl[i].pop()); n++; }
    return n;
  }
  const schluessel = fl => fl.map(f => f.join(',')).sort().join('|');

  // Tiefensuche mit Zugordnung (erst Züge auf gleiche Farbe, dann in leere Flaschen); Knotengrenze.
  function loesen(start, grenze = 60000) {
    const gesehen = new Set(); let knoten = 0, beste = null;
    const weg = [];
    function dfs(fl) {
      if (++knoten > grenze) return false;
      if (geloest(fl)) { beste = weg.slice(); return true; }
      const k = schluessel(fl); if (gesehen.has(k)) return false; gesehen.add(k);
      const zuege = [];
      for (let i = 0; i < fl.length; i++) for (let j = 0; j < fl.length; j++) {
        if (!kannGiessen(fl, i, j)) continue;
        if (!fl[j].length && einfarbig(fl[i])) continue;          // sinnlos: einfarbige Flasche in leere
        const zielGleich = fl[j].length > 0;
        zuege.push([i, j, zielGleich ? 0 : 1]);
      }
      zuege.sort((a, b) => a[2] - b[2]);
      let leerGenommen = false;
      for (const [i, j, art] of zuege) {
        if (art === 1) { if (leerGenommen) continue; leerGenommen = true; } // leere Flaschen sind gleichwertig
        const kopie = fl.map(f => f.slice()); giessen(kopie, i, j);
        weg.push([i, j]);
        if (dfs(kopie)) return true;
        weg.pop();
      }
      return false;
    }
    dfs(start.map(f => f.slice()));
    return beste;
  }

  function erzeugen(n) {
    const st = stufe(n), rnd = Zeitvertreib._zufall(n * 104729 + 17);
    for (let versuch = 0; versuch < 60; versuch++) {
      const teile = [];
      for (let c = 0; c < st.farben; c++) for (let k = 0; k < HOCH; k++) teile.push(c);
      for (let i = teile.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [teile[i], teile[j]] = [teile[j], teile[i]]; }
      let fl = [];
      if (st.leer === 1) { // eine Flasche weniger voll, eine leere: Farben auf farben+1 Flaschen verteilt
        const anzahl = st.farben + 1; fl = Array.from({ length: anzahl }, () => []);
        let p = 0; for (const t of teile) { while (fl[p % anzahl].length >= HOCH) p++; fl[p % anzahl].push(t); p++; }
        fl.push([]);
      } else {
        for (let c = 0; c < st.farben; c++) fl.push(teile.slice(c * HOCH, c * HOCH + HOCH));
        for (let e = 0; e < st.leer; e++) fl.push([]);
      }
      if (fl.some(f => f.length === HOCH && einfarbig(f))) continue;
      const weg = loesen(fl);
      if (weg) return { fl, par: weg.length, st };
    }
    // Rückfall (sollte nicht vorkommen): leichtere Stufe
    return erzeugen(Math.max(1, n - 3));
  }

  Zeitvertreib.registrieren({
    id: 'flaschen', titel: 'Probenflaschen', sym: '🧪', art: 'level',
    kurz: 'Schichten umfüllen, bis jede Flasche nur eine Farbe hat',
    regeln: 'Tippe eine Flasche an und dann die Flasche, in die du gießen willst.\n' +
      'Gießen darfst du nur in eine leere Flasche oder auf dieselbe Farbe. Es fließen alle gleichfarbigen Schichten von oben, solange Platz ist.\n' +
      'Geschafft, wenn jede Flasche nur noch eine Farbe enthält. ↶ nimmt einen Zug zurück, zählt aber weiter als Zug.\n' +
      'Ab Level 12 sind die unteren Schichten trüb (?) und zeigen ihre Farbe erst, wenn sie oben liegen.\n' +
      '3 Sterne: höchstens so viele Züge wie der Richtwert.',
    starten(feld, ctx) {
      const { $ } = ctx;
      const { fl: start, par, st } = erzeugen(ctx.level);
      const fl = start.map(f => f.slice());
      const sichtbar = start.map(f => f.map((_, k) => !st.verdeckt || k === f.length - 1));
      let gewaehlt = null, zuege = 0; const verlauf = [];
      const grenze2 = Math.ceil(par * 1.3) + 2;
      ctx.aufgabe(`Jede Flasche nur eine Farbe. Richtwert: ${par} Züge für 3 Sterne.`);
      const regal = $('div', { class: 'fl-regal' }); feld.append(regal);

      function anzeigen() {
        ctx.anzeige(`Züge ${zuege} / ${par}`);
        ctx.rueck(zurueck, verlauf.length > 0);
        regal.replaceChildren(...fl.map((f, i) => {
          const fertig = f.length === HOCH && einfarbig(f);
          const fl_ = $('button', { class: 'fl-flasche' + (gewaehlt === i ? ' gewaehlt' : '') + (fertig ? ' fertig' : ''),
            'aria-label': `Flasche ${i + 1}: ` + (f.length ? f.map((c, k) => sichtbar[i][k] ? FARBEN[c][1] : 'trüb').join(', ') : 'leer'),
            onclick: () => tippen(i) });
          for (let k = 0; k < HOCH; k++) {
            const c = f[k];
            const s = $('span', { class: 'fl-schicht' + (c == null ? ' leer' : '') + (c != null && !sichtbar[i][k] ? ' trueb' : '') });
            if (c != null && sichtbar[i][k]) s.style.background = FARBEN[c][0];
            if (c != null && !sichtbar[i][k]) s.textContent = '?';
            fl_.append(s);
          }
          return fl_;
        }));
      }
      function aufdecken() { fl.forEach((f, i) => { if (f.length) sichtbar[i][f.length - 1] = true; }); }
      function tippen(i) {
        if (ctx.vorbei) return;
        if (gewaehlt === null) { if (fl[i].length) gewaehlt = i; anzeigen(); return; }
        if (gewaehlt === i) { gewaehlt = null; anzeigen(); return; }
        const a = gewaehlt; gewaehlt = null;
        if (!kannGiessen(fl, a, i)) {
          if (fl[i].length) { gewaehlt = i; } // andere Flasche wählen
          anzeigen();
          if (fl[i].length >= HOCH || (fl[i].length && oben(fl[i]) !== oben(fl[a]))) ctx.meldung('Passt nicht', 900);
          return;
        }
        verlauf.push({ fl: fl.map(f => f.slice()), sichtbar: sichtbar.map(s => s.slice()) });
        // Sichtbarkeit wandert mit den Schichten
        const vorher = fl[a].length, n = giessen(fl, a, i);
        for (let k = 0; k < n; k++) sichtbar[i][fl[i].length - n + k] = true;
        sichtbar[a].length = vorher - n; sichtbar[i].length = fl[i].length;
        aufdecken(); zuege++; anzeigen();
        if (geloest(fl)) {
          const s = zuege <= par ? 3 : zuege <= grenze2 ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, `${zuege} Züge (Richtwert ${par}).`), 350);
        } else if (!hatZug()) ctx.meldung('Kein Zug mehr möglich – ↶ oder ↺', 2500);
      }
      function hatZug() { for (let i = 0; i < fl.length; i++) for (let j = 0; j < fl.length; j++) if (kannGiessen(fl, i, j)) return true; return false; }
      function zurueck() {
        const v = verlauf.pop(); if (!v) return;
        fl.splice(0, fl.length, ...v.fl); sichtbar.splice(0, sichtbar.length, ...v.sichtbar);
        zuege++; gewaehlt = null; anzeigen(); // Zurücknehmen zählt als Zug
      }
      anzeigen();
      return { stopp() {} };
    },
    _intern: { loesen, erzeugen, stufe }
  });
})();
