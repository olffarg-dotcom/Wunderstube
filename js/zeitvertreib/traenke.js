/* Wunderstube: Zaubertränke (Umfüllen) †. Feste Level aus daten/traenke.js (tools/wunderstube/traenke.mjs, per Löser geprüft).
   Richtwert = Zugzahl des Lösers; 3 Sterne bis Richtwert (bei trüben Tränken +15 %), 2 Sterne bis +40 %. */
(function () {
  'use strict';
  const FARBEN = [ // † Trankfarben mit Zeichen (auch ohne Farbsehen unterscheidbar)
    ['#b8443a', '♥', 'Rosenrot'], ['#2f5d8a', '◆', 'Nachtblau'], ['#4f8a3c', '♣', 'Kräutergrün'], ['#d9b44a', '☀', 'Goldgelb'],
    ['#7a3f7d', '✦', 'Hexenviolett'], ['#ece6d6', '☾', 'Mondweiß'], ['#2b2522', '✕', 'Rabenschwarz'], ['#3fa3a0', '≈', 'Quelltürkis'],
    ['#e07a2f', '▲', 'Feuerorange'], ['#d98aa6', '❀', 'Feenrosa'], ['#8a6a4a', '■', 'Erdbraun']
  ];
  const einfarbig = f => f.every(x => x === f[0]);

  Zeitvertreib.registrieren({
    id: 'traenke', titel: 'Zaubertränke', sym: '⚗️', art: 'level',
    kurz: 'Tränke umfüllen, bis jede Flasche nur eine Sorte enthält',
    bloecke: ['Erste Tränke', 'Mehr Farben', 'Trübe Tränke', 'Versiegelte Flasche', 'Nur eine leere Flasche', 'Große Flaschen',
      'Große Flaschen, trüb', 'Viele Farben, trüb', 'Siegel, trüb, eng', 'Die letzte Prüfung'],
    dreiSterne: 'höchstens so viele Züge wie der Richtwert.',
    regeln: 'Tippe eine Flasche an und dann die Flasche, in die du gießen willst.\n' +
      'Gießen darfst du nur in eine leere Flasche oder auf dieselbe Sorte. Es fließen alle gleichen Schichten von oben, solange Platz ist.\n' +
      'Geschafft, wenn jede Flasche nur noch eine Sorte enthält. ↶ nimmt einen Zug zurück, zählt aber als Zug.\n' +
      'Später kommen trübe Tränke (?), versiegelte Flaschen und große Flaschen dazu.\n' +
      '3 Sterne: höchstens so viele Züge wie der Richtwert.',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv, H = L.h;
      const fl = L.fl.map(f => f.slice());
      const sichtbar = fl.map(f => f.map((_, k) => !L.trueb || k === f.length - 1));
      let gewaehlt = null, zuege = 0; const verlauf = [];
      const par = L.par, grenze3 = L.trueb ? Math.ceil(par * 1.15) : par, grenze2 = Math.ceil(par * 1.4) + 2;
      ctx.aufgabe(`Jede Flasche nur eine Sorte. Richtwert: ${grenze3} Züge für 3 Sterne.`);
      const regal = $('div', { class: 'tr-regal' }); feld.append(regal);
      const fertig = () => fl.filter(f => f.length === H && einfarbig(f)).length;
      const gesperrt = i => i === L.siegel && fertig() === 0;

      function zeichnen() {
        ctx.anzeige(`Züge ${zuege} / ${grenze3}`);
        ctx.rueck(zurueck, verlauf.length > 0);
        regal.style.setProperty('--h', H);
        regal.replaceChildren(...fl.map((f, i) => {
          const voll = f.length === H && einfarbig(f);
          const fl_ = $('button', { class: 'tr-flasche' + (gewaehlt === i ? ' gewaehlt' : '') + (voll ? ' fertig' : '') + (gesperrt(i) ? ' siegel' : ''),
            'aria-label': `Flasche ${i + 1}${gesperrt(i) ? ', versiegelt' : ''}: ` + (f.length ? f.map((c, k) => sichtbar[i][k] ? FARBEN[c][2] : 'trüb').join(', ') : 'leer'),
            onclick: () => tippen(i) });
          fl_.append($('span', { class: 'tr-korken' }));
          const koerper = $('span', { class: 'tr-koerper' });
          for (let k = 0; k < H; k++) {
            const c = f[k], s = $('span', { class: 'tr-schicht' + (c == null ? ' leer' : '') + (c != null && !sichtbar[i][k] ? ' trueb' : '') });
            if (c != null && sichtbar[i][k]) { s.style.background = FARBEN[c][0]; s.textContent = FARBEN[c][1]; if (c === 5 || c === 3) s.classList.add('hell'); }
            if (c != null && !sichtbar[i][k]) s.textContent = '?';
            koerper.append(s);
          }
          fl_.append(koerper);
          if (gesperrt(i)) fl_.append($('span', { class: 'tr-siegel', text: '❦' }));
          return fl_;
        }));
      }
      const oben = f => f[f.length - 1];
      const kann = (a, b) => a !== b && fl[a].length && fl[b].length < H && !gesperrt(a) && !gesperrt(b) && (!fl[b].length || oben(fl[b]) === oben(fl[a]));
      function tippen(i) {
        if (ctx.vorbei) return;
        if (gesperrt(i)) { ctx.meldung('Versiegelt – erst einen Trank fertig mischen', 1400); return; }
        if (gewaehlt === null) { if (fl[i].length) gewaehlt = i; zeichnen(); return; }
        if (gewaehlt === i) { gewaehlt = null; zeichnen(); return; }
        const a = gewaehlt; gewaehlt = null;
        if (!kann(a, i)) { if (fl[i].length) gewaehlt = i; zeichnen(); if (fl[i].length >= H || (fl[i].length && oben(fl[i]) !== oben(fl[a]))) ctx.meldung('Passt nicht', 900); return; }
        verlauf.push({ fl: fl.map(f => f.slice()), sichtbar: sichtbar.map(s => s.slice()) });
        const c = oben(fl[a]);
        while (fl[a].length && oben(fl[a]) === c && fl[i].length < H) { fl[i].push(fl[a].pop()); sichtbar[a].pop(); sichtbar[i].push(true); }
        fl.forEach((f, j) => { if (f.length) sichtbar[j][f.length - 1] = true; });
        zuege++; zeichnen();
        if (fl.every(f => !f.length || (f.length === H && einfarbig(f)))) {
          const s = zuege <= grenze3 ? 3 : zuege <= grenze2 ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, `${zuege} Züge (Richtwert ${grenze3}).`), 350);
        } else if (!hatZug()) ctx.meldung('Kein Zug mehr möglich – ↶ oder ↺', 2500);
      }
      function hatZug() { for (let a = 0; a < fl.length; a++) for (let b = 0; b < fl.length; b++) if (kann(a, b)) return true; return false; }
      function zurueck() {
        const v = verlauf.pop(); if (!v) return;
        fl.splice(0, fl.length, ...v.fl); sichtbar.splice(0, sichtbar.length, ...v.sichtbar);
        zuege++; gewaehlt = null; zeichnen();
      }
      zeichnen();
      return { stopp() {}, _test: { fl: () => fl, tippen } };
    }
  });
})();
