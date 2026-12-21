/* Wunderstube: Drachenhort (Suchen ohne Raten, nach dem Vorbild der Igel-Suche aus Wohlzeit) †.
   Level aus daten/drachen.js (tools/wunderstube/drachen.mjs: vom Startfeld aus ohne Raten lösbar). */
(function () {
  'use strict';
  const T = 'stroke="#2a2118" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';
  const DRACHE = (wach) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17c0-5 4-8 9-8 4 0 7 2 7 5 0 3-3 4-6 4H6c-1 0-2-.4-2-1Z" fill="${wach ? '#b8443a' : '#4f8a3c'}" ${T}/><path d="M16 9l1-3 2 3M12 9l1-3 2 3" fill="${wach ? '#e07a2f' : '#8ab45a'}" ${T}/><path d="M4 17c-2 0-2.5-2-1-3" fill="none" ${T}/>` +
    (wach ? '<circle cx="17" cy="13" r="1.3" fill="#f3e2a9" stroke="#2a2118"/>' : '<path d="M15.5 13.2q1.5 1 3 0" fill="none" stroke="#2a2118" stroke-width="1.2"/><text x="19" y="7" font-size="5" fill="#f3e2a9">z</text>') + '</svg>';
  const SCHILD = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6Z" fill="#2f5d8a" ${T}/><path d="M12 7v10M8 11h8" stroke="#e3b740" stroke-width="2" stroke-linecap="round"/></svg>`;
  const LATERNE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h6l1 3v8l-1 2H9l-1-2V9Z" fill="#f3e2a9" ${T}/><path d="M10 4h4M12 2v2" ${T}/><circle cx="12" cy="13" r="2.2" fill="#e3b740"/></svg>`;
  const FARBEN = ['', '#2f5d8a', '#4f8a3c', '#b8443a', '#7a3f7d', '#8a5a32', '#3fa3a0', '#2a2118', '#6f665a'];

  Zeitvertreib.registrieren({
    id: 'drachen', titel: 'Drachenhort', sym: '🐉', art: 'level',
    kurz: 'Nebelfelder aufdecken, ohne einen Drachen zu wecken',
    bloecke: ['Erste Drachen', 'Mehr Nebel', 'Dichter Nebel', 'Weites Tal', 'Drachenberge', 'Höhlen', 'Großer Hort', 'Dunkle Schluchten', 'Drachennest', 'Die letzte Prüfung',
      'Zweite Runde', 'Drachenfeuer', 'Rauchige Täler', 'Viele Horte', 'Drachenzug', 'Alte Drachen', 'Schuppenberge', 'Glutnester', 'Drachenkönig', 'Die große Prüfung'],
    dreiSterne: 'keinen Drachen geweckt.',
    regeln: 'Unter einigen Nebelfeldern schlafen Drachen. Beginne an der Laterne.\n' +
      'Eine Zahl sagt, wie viele Drachen auf den 8 Feldern rundherum schlafen. Felder ohne Zahl öffnen ihre Nachbarn von selbst.\n' +
      'Mit „Schild“ (oder langem Drücken) markierst du ein Feld, unter dem sicher ein Drache liegt. Tippst du auf eine Zahl, deren Drachen alle markiert sind, öffnen sich die übrigen Nachbarn.\n' +
      'Weckst du einen Drachen, verlierst du ein Herz. Jedes Level ist ohne Raten lösbar.\n' +
      '3 Sterne: kein Drache geweckt.',
    starten(feld, ctx) {
      const { $ } = ctx, L = ctx.lv, W = L.w, H = L.h, N = W * H;
      const drache = new Array(N).fill(false); L.d.forEach(p => { drache[p] = true; });
      const nb = p => { const x = p % W, y = Math.floor(p / W), o = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < W && b < H) o.push(b * W + a); } return o; };
      const zahl = p => nb(p).filter(q => drache[q]).length;
      const offen = new Array(N).fill(false), schild = new Array(N).fill(false), wach = new Array(N).fill(false);
      let herzen = 3, schildModus = false, vorbei = false, erster = true;
      ctx.aufgabe('An der Laterne beginnen. Zahlen zeigen schlafende Drachen nebenan.');
      const hort = $('div', { class: 'dh-hort', style: `grid-template-columns:repeat(${W},1fr);grid-template-rows:repeat(${H},1fr);aspect-ratio:${W}/${H}` });
      const knSchild = $('button', { class: 'dh-modus', 'aria-pressed': 'false', onclick: () => { schildModus = !schildModus; knSchild.setAttribute('aria-pressed', String(schildModus)); if (window.Klang) Klang.tipp(); } });
      knSchild.innerHTML = SCHILD + ' Schild';
      feld.append(hort, knSchild);
      const zellen = Array.from({ length: N }, (_, p) => {
        const z = $('button', { class: 'dh-zelle' });
        let halte = null, lang = false;
        z.addEventListener('pointerdown', () => { lang = false; halte = setTimeout(() => { lang = true; markieren(p); }, 420); });
        const weg = () => clearTimeout(halte);
        z.addEventListener('pointerup', weg); z.addEventListener('pointerleave', weg); z.addEventListener('pointercancel', weg);
        z.addEventListener('click', () => { if (!lang) tippen(p); });
        z.addEventListener('contextmenu', e => { e.preventDefault(); });
        hort.append(z); return z;
      });
      function zeichnen() {
        ctx.anzeige('♥'.repeat(herzen) + '♡'.repeat(3 - herzen) + ` · ${L.d.length - schild.filter(Boolean).length - wach.filter(Boolean).length} Drachen`);
        zellen.forEach((z, p) => {
          z.className = 'dh-zelle' + (offen[p] ? ' offen' : '') + (wach[p] ? ' wach' : '') + (p === L.start && !offen[p] ? ' start' : '');
          if (wach[p]) { z.innerHTML = DRACHE(true); z.setAttribute('aria-label', 'geweckter Drache'); }
          else if (offen[p]) { const k = zahl(p); z.textContent = k || ''; z.style.color = FARBEN[k]; z.setAttribute('aria-label', k ? `${k} Drachen nebenan` : 'leer'); }
          else if (schild[p]) { z.innerHTML = SCHILD; z.setAttribute('aria-label', 'markiert'); }
          else if (p === L.start) { z.innerHTML = LATERNE; z.setAttribute('aria-label', 'Startfeld'); }
          else { z.innerHTML = ''; z.setAttribute('aria-label', 'Nebel'); }
        });
      }
      function oeffnen(start) { // gibt Liste in Ausbreitungsreihenfolge zurück
        const neu = [], q = [[start, 0]];
        while (q.length) { const [a, d] = q.shift(); if (offen[a] || schild[a] || drache[a]) continue; offen[a] = true; neu.push([a, d]); if (zahl(a) === 0) for (const b of nb(a)) if (!offen[b]) q.push([b, d + 1]); }
        return neu;
      }
      function zeigen(neu) {
        zeichnen();
        if (!neu.length) return;
        WsFx.ton(neu.length > 4 ? 'funkeln' : 'plopp');
        neu.forEach(([p, d]) => { const z = zellen[p]; if (z.animate) z.animate([{ transform: 'scale(.6)', opacity: 0, filter: 'brightness(1.6)' }, { transform: 'scale(1)', opacity: 1, filter: 'none' }], { duration: WsFx.ruhig ? 60 : 260, delay: WsFx.ruhig ? 0 : Math.min(d, 12) * 40, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'backwards' }); });
      }
      function markieren(p) {
        if (vorbei || offen[p] || wach[p]) return;
        schild[p] = !schild[p]; WsFx.ton(schild[p] ? 'einrasten' : 'zurueck'); zeichnen(); WsFx.federn(zellen[p], 200);
      }
      function tippen(p) {
        if (vorbei) return;
        if (erster && p !== L.start && !offen[p]) { ctx.meldung('Beginne an der Laterne', 1200); WsFx.wackeln(zellen[L.start]); return; }
        if (offen[p]) { // Zahl antippen: übrige Nachbarn öffnen, wenn genug Schilde stehen
          const n = nb(p), k = zahl(p), gesetzt = n.filter(q => schild[q] || wach[q]).length;
          if (k && gesetzt === k) { let alle = []; for (const q of n) if (!offen[q] && !schild[q] && !wach[q]) { if (drache[q]) { wecken(q); return; } alle = alle.concat(oeffnen(q)); } zeigen(alle); pruefen(); }
          return;
        }
        if (schildModus) { markieren(p); return; }
        if (schild[p] || wach[p]) return;
        erster = false;
        if (drache[p]) { wecken(p); return; }
        zeigen(oeffnen(p)); pruefen();
      }
      function wecken(p) {
        wach[p] = true; herzen--; zeichnen();
        WsFx.ton('nein'); WsFx.wackeln(hort); WsFx.funkenAn(zellen[p], '#e07a2f', 12, 40); WsFx.auftauchen(zellen[p].firstChild, 320);
        if (herzen <= 0) { vorbei = true; setTimeout(() => ctx.verloren('Drei Drachen sind erwacht.', `Noch ${N - L.d.length - offen.filter(Boolean).length} Felder waren offen.`), 700); }
        else ctx.meldung('Ein Drache ist erwacht! Noch ' + herzen + (herzen === 1 ? ' Herz' : ' Herzen'), 1300);
      }
      function pruefen() {
        if (offen.filter(Boolean).length !== N - L.d.length) return;
        vorbei = true; WsFx.ton('fertig');
        L.d.forEach((p, i) => { if (!wach[p]) { schild[p] = false; setTimeout(() => { zellen[p].innerHTML = DRACHE(false); WsFx.auftauchen(zellen[p].firstChild, 300); }, WsFx.ruhig ? 0 : 200 + i * 40); } });
        setTimeout(() => ctx.gewonnen(herzen, herzen === 3 ? 'Kein Drache ist aufgewacht!' : `${3 - herzen} Drache(n) geweckt.`), 900 + L.d.length * 30);
      }
      zeichnen();
      return { stopp() { vorbei = true; }, _test: { loesen() { erster = false; for (let p = 0; p < N; p++) if (!drache[p] && !offen[p]) oeffnen(p); zeichnen(); pruefen(); }, tippen } };
    }
  });
})();
