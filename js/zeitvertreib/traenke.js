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
      'Große Flaschen, trüb', 'Viele Farben, trüb', 'Siegel, trüb, eng', 'Die letzte Prüfung',
      'Zweite Runde', 'Große Flaschen, viele Farben', 'Eine leere Flasche', 'Große versiegelte Flaschen', 'Elf Farben', 'Großes Siegel', 'Knappe Flaschen', 'Trübe Großflaschen', 'Meistertrank', 'Die große Prüfung'],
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
      async function tippen(i) {
        if (ctx.vorbei) return;
        if (gesperrt(i)) { WsFx.ton('nein'); WsFx.wackeln(regal.children[i]); ctx.meldung('Versiegelt – erst einen Trank fertig mischen', 1400); return; }
        if (gewaehlt === null) { if (fl[i].length) { gewaehlt = i; WsFx.ton('plopp'); } zeichnen(); return; }
        if (gewaehlt === i) { gewaehlt = null; zeichnen(); return; }
        const a = gewaehlt; gewaehlt = null;
        if (!kann(a, i)) {
          const falsch = fl[i].length >= H || (fl[i].length && oben(fl[i]) !== oben(fl[a]));
          if (fl[i].length) gewaehlt = i; zeichnen();
          if (falsch) { WsFx.ton('nein'); WsFx.wackeln(regal.children[i]); ctx.meldung('Passt nicht', 900); }
          return;
        }
        verlauf.push({ fl: fl.map(f => f.slice()), sichtbar: sichtbar.map(s => s.slice()) });
        const c = oben(fl[a]), vonLaenge = fl[a].length, zuLaenge = fl[i].length;
        let k = 0; while (fl[a].length - k > 0 && fl[a][fl[a].length - 1 - k] === c && zuLaenge + k < H) k++;
        // Zustand sofort ändern (Zählung und weitere Antipper bleiben exakt), die Bewegung läuft nur als Bild hinterher
        const quelle = regal.children[a], ziel = regal.children[i];
        const qs = quelle.querySelector('.tr-koerper').children;
        const raus = Array.from({ length: k }, (_, j) => qs[vonLaenge - 1 - j]).filter(Boolean);
        for (let j = 0; j < k; j++) { fl[i].push(fl[a].pop()); sichtbar[a].pop(); sichtbar[i].push(true); }
        fl.forEach((f, j) => { if (f.length) sichtbar[j][f.length - 1] = true; });
        zuege++;
        const stand = zuege;
        // Gießen: Quellflasche neigt sich zur Zielflasche, oberste Schichten laufen aus
        const [qx] = WsFx.mitte(quelle), [zx] = WsFx.mitte(ziel), rechts = zx > qx;
        if (quelle.animate && !WsFx.ruhig) quelle.animate([{ transform: 'translateY(-14px) rotate(0)' }, { transform: `translateY(-22px) rotate(${rechts ? 28 : -28}deg)` }, { transform: 'translateY(0) rotate(0)' }], { duration: 160 + k * 90, easing: 'ease-in-out' });
        WsFx.ton('giessen', k);
        raus.forEach((el, j) => { if (!el.animate) return; el.style.transformOrigin = 'top'; el.animate([{ transform: 'scaleY(1)', opacity: 1 }, { transform: 'scaleY(0)', opacity: 0 }], { duration: WsFx.ruhig ? 50 : 110, delay: WsFx.ruhig ? 0 : j * 70, easing: 'ease-in', fill: 'forwards' }); });
        await WsFx.warte(90 + k * 70);
        if (stand !== zuege) return; // schon weitergespielt: das nächste Bild übernimmt
        zeichnen();
        const zs = regal.children[i].querySelector('.tr-koerper').children;
        for (let j = 0; j < k; j++) { const el = zs[zuLaenge + j]; if (el && el.animate) { el.style.transformOrigin = 'bottom'; el.animate([{ transform: 'scaleY(0)', filter: 'brightness(1.6)' }, { transform: 'scaleY(1)', filter: 'brightness(1)' }], { duration: WsFx.ruhig ? 60 : 150, delay: WsFx.ruhig ? 0 : j * 70, easing: 'ease-out', fill: 'backwards' }); } }
        // aufgedeckte trübe Schicht kurz zeigen
        const neuSicht = regal.children[a].querySelector('.tr-koerper').children[fl[a].length - 1];
        if (L.trueb && neuSicht && fl[a].length) WsFx.auftauchen(neuSicht, 300);
        if (fl[i].length === H && einfarbig(fl[i])) {
          WsFx.ton('fertig'); WsFx.funkenAn(regal.children[i], FARBEN[fl[i][0]][0], 14, 46); WsFx.federn(regal.children[i], 300);
          if (fertig() === 1 && L.siegel != null && L.siegel >= 0) ctx.meldung('Das Siegel ist gebrochen', 1200);
        }
        if (fl.every(f => !f.length || (f.length === H && einfarbig(f)))) {
          const s = zuege <= grenze3 ? 3 : zuege <= grenze2 ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, `${zuege} Züge (Richtwert ${grenze3}).`), 450);
        } else if (!hatZug()) ctx.meldung('Kein Zug mehr möglich – ↶ oder ↺', 2500);
      }
      function hatZug() { for (let a = 0; a < fl.length; a++) for (let b = 0; b < fl.length; b++) if (kann(a, b)) return true; return false; }
      function zurueck() {
        const v = verlauf.pop(); if (!v) return;
        fl.splice(0, fl.length, ...v.fl); sichtbar.splice(0, sichtbar.length, ...v.sichtbar);
        zuege++; gewaehlt = null; WsFx.ton('zurueck'); zeichnen();
      }
      zeichnen();
      return { stopp() {}, _test: { fl: () => fl, tippen } };
    }
  });
})();
