/* Wunderstube: Edelsteinwand (Verbinden) †. Logik in edelsteine-kern.js, feste Level aus daten/edelsteine.js
   (tools/wunderstube/edelsteine.mjs: Zuglimit aus Bot-Läufen). Linie über 3+ gleiche Steine (auch schräg). */
(function () {
  'use strict';
  const EK = window.EdelsteinKern, SP = EK.SP, ZE = EK.ZE;
  const STEINE = [ // † Edelsteine: Farbe + Zeichen
    ['#b8443a', '♥', 'Rubin'], ['#2f5d8a', '◆', 'Saphir'], ['#4f8a3c', '♣', 'Smaragd'],
    ['#d9b44a', '☀', 'Bernstein'], ['#7a3f7d', '✦', 'Amethyst'], ['#ece6d6', '☾', 'Mondstein']
  ];

  Zeitvertreib.registrieren({
    id: 'edelsteine', titel: 'Edelsteinwand', sym: '💎', art: 'level',
    kurz: 'Gleiche Edelsteine verbinden – ab drei lösen sie sich aus der Wand',
    bloecke: ['Erste Steine', 'Zwei Ziele', 'Schatztruhen', 'Kruste', 'Goldgrund', 'Fünf Steinsorten', 'Dicke Kruste',
      'Gold unter Kruste', 'Sechs Steinsorten', 'Die letzte Prüfung',
      'Zweite Runde', 'Dicke Kruste, sechs Sorten', 'Sechs Sorten auf Gold', 'Truhen unter Kruste', 'Gold und Kruste', 'Viele Truhen', 'Tiefe Wand', 'Bunte Wand', 'Schatzwand', 'Die große Prüfung'],
    dreiSterne: 'mindestens ein Fünftel der Züge übrig.',
    regeln: 'Zieh mit dem Finger eine Linie über mindestens 3 gleiche Steine, die nebeneinander liegen (auch schräg). Loslassen löst die Kette; zurückziehen nimmt Steine wieder heraus.\n' +
      'Erfülle die Ziele oben, bevor die Züge ausgehen.\n' +
      'Eine Kette aus 6 oder mehr Steinen hinterlässt einen Funkenstein ✧: Er passt in jede Kette und löst beim Lösen seine ganze Reihe.\n' +
      'Später: Schatztruhen nach unten bringen, Kruste aufbrechen (Kette daneben), Goldgrund freilegen.\n' +
      '3 Sterne: mindestens ein Fünftel der Züge übrig.',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv;
      const z = EK.neu(L);
      let kette = [], vorbei = false, laeuft = false;
      const kopf = $('div', { class: 'wd-ziele' });
      const brett = $('div', { class: 'wd-brett', style: `grid-template-columns:repeat(${SP},1fr)` });
      const linie = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      linie.setAttribute('class', 'wd-linie'); linie.setAttribute('viewBox', `0 0 ${SP} ${ZE}`); linie.setAttribute('preserveAspectRatio', 'none');
      const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); linie.append(poly);
      feld.append(kopf, $('div', { class: 'wd-rahmen' }, brett, linie));
      ctx.aufgabe(`Linie über 3 oder mehr gleiche Steine ziehen. 3 Sterne: noch mindestens ${Math.ceil(L.zuege / 5)} Züge übrig.`);

      function zeichnen() {
        ctx.anzeige(`Züge ${z.zuege}`);
        const gr = EK.goldRest(z);
        kopf.replaceChildren(...z.ziele.map(o => $('span', { class: 'wd-ziel' + (o.n <= 0 ? ' fertig' : ''), style: `--f:${STEINE[o.farbe][0]}` },
          $('b', { text: STEINE[o.farbe][1] }), ` ${Math.max(0, o.n)}`)),
          ...(L.funde ? [$('span', { class: 'wd-ziel' + (z.fundeRest <= 0 ? ' fertig' : '') }, (() => { const e = $('span', { class: 'wd-mini' }); e.innerHTML = WS_SYMBOL.svg('truhe'); return e; })(), ' ' + Math.max(0, z.fundeRest))] : []),
          ...(L.gold && L.gold.length ? [$('span', { class: 'wd-ziel' + (gr <= 0 ? ' fertig' : '') }, '▦ ', String(gr))] : []));
        brett.replaceChildren();
        for (let y = 0; y < ZE; y++) for (let x = 0; x < SP; x++) {
          const s = z.g[x][y], inK = kette.some(([a, b]) => a === x && b === y);
          const zelle = $('div', { class: 'wd-zelle' + (z.gold[x][y] ? ' gold' : '') });
          if (s) {
            const el = $('span', { class: 'wd-stein' + (inK ? ' aktiv' : '') + (s.kruste ? ' kruste k' + s.kruste : '') + (s.f === EK.FUND ? ' fund' : '') + (s.f === EK.JOKER ? ' joker' : '') });
            if (s.f >= 0) { el.style.background = STEINE[s.f][0]; el.textContent = STEINE[s.f][1]; }
            else el.innerHTML = WS_SYMBOL.svg(s.f === EK.JOKER ? 'funke' : 'truhe');
            el._obj = s; el._k = s.kruste || 0;
            zelle.append(el);
          }
          brett.append(zelle);
        }
        poly.setAttribute('points', kette.map(([x, y]) => `${x + 0.5},${y + 0.5}`).join(' '));
        const f = EK.ketteFarbe(z, kette); poly.style.stroke = f >= 0 ? STEINE[f][0] : '#f3e2a9';
      }
      function zelleAus(e) {
        const r = brett.getBoundingClientRect();
        const fx = (e.clientX - r.left) / r.width * SP, fy = (e.clientY - r.top) / r.height * ZE;
        const x = Math.floor(fx), y = Math.floor(fy);
        if (x < 0 || y < 0 || x >= SP || y >= ZE) return null;
        if (Math.hypot(fx - x - 0.5, fy - y - 0.5) > 0.42) return null; // nur Zellmitte, damit Schrägzüge sauber gehen
        return [x, y];
      }
      function erweitern(c) {
        if (!c) return;
        const i = kette.findIndex(([a, b]) => a === c[0] && b === c[1]);
        if (i >= 0) { if (i === kette.length - 2) { kette.pop(); zeichnen(); } return; }
        if (EK.anhaengbar(z, kette, c)) {
          kette.push(c); zeichnen();
          WsFx.ton('treffer', kette.length - 1);
          const el = brett.children[c[1] * SP + c[0]].firstChild; if (el) WsFx.federn(el, 180);
        }
      }
      let zieht = false;
      brett.style.touchAction = 'none';
      brett.addEventListener('pointerdown', e => { if (vorbei || laeuft) return; zieht = true; kette = []; try { brett.setPointerCapture(e.pointerId); } catch (_) {} erweitern(zelleAus(e)); });
      brett.addEventListener('pointermove', e => { if (zieht) erweitern(zelleAus(e)); });
      brett.addEventListener('pointerup', () => { if (!zieht) return; zieht = false; if (kette.length >= 3) loesen(kette); else { if (kette.length) WsFx.ton('nein'); kette = []; zeichnen(); } });
      brett.addEventListener('pointercancel', () => { zieht = false; kette = []; zeichnen(); });

      async function loesen(k) {
        if (vorbei || laeuft) return;
        laeuft = true;
        const farbe = EK.ketteFarbe(z, k), hell = farbe >= 0 ? STEINE[farbe][0] : '#f3e2a9';
        const r = EK.loesen(z, k); kette = []; poly.setAttribute('points', '');
        // Was ist weg? Alle Steine im alten Bild, deren Objekt nicht mehr auf dem Brett liegt
        const jetzt = new Set(z.g.flat().filter(Boolean));
        const alle = [...brett.querySelectorAll('.wd-stein')];
        const weg = alle.filter(el => !jetzt.has(el._obj)), bleibt = alle.filter(el => jetzt.has(el._obj));
        bleibt.filter(el => (el._obj.kruste || 0) < el._k).forEach(el => { WsFx.wackeln(el); WsFx.funkenAn(el, '#cfc4ad', 5, 22); });
        WsFx.ton('kette', k.length);
        await WsFx.leuchten(weg, 190);
        weg.forEach((el, i) => WsFx.funkenAn(el, el._obj.f >= 0 ? STEINE[el._obj.f][0] : hell, 6, 32));
        await WsFx.platzen(weg, 170);
        if (r.funke) WsFx.ton('funkeln');
        const mitteEl = weg[Math.floor(weg.length / 2)];
        if (mitteEl && k.length >= 4) WsFx.text(mitteEl, k.length >= 6 ? '✧ Funkenstein!' : `${k.length} Steine`, hell);
        const alt = WsFx.merken(bleibt);
        zeichnen();
        await WsFx.gleiten([...brett.querySelectorAll('.wd-stein')], alt, { ms: 260 });
        if (r.eingesammelt) { WsFx.ton('fertig'); ctx.meldung('Truhe eingesammelt', 900); }
        laeuft = false;
        if (EK.geschafft(z)) {
          vorbei = true;
          const s = z.zuege >= Math.ceil(L.zuege / 5) ? 3 : z.zuege >= Math.ceil(L.zuege / 12) ? 2 : 1;
          setTimeout(() => ctx.gewonnen(s, `${z.zuege} von ${L.zuege} Zügen übrig.`), 300);
        } else if (z.zuege <= 0) {
          vorbei = true;
          setTimeout(() => ctx.verloren('Die Züge sind aufgebraucht.', 'Es fehlten nur noch ' + EK.rest(z).join(', ') + '.'), 300);
        }
      }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { z, kette: k => loesen(k) } };
    }
  });
})();
