/* Spieltester – läuft in der Seite (window.T): tippt, zieht und prüft den sichtbaren Schirm.
   Getippt wird wie mit dem Finger auf die Mitte des Elements; liegt etwas darüber, ist das ein Befund. */
(function () {
  'use strict';
  const T = window.T = { befunde: [], wo: '' };
  const melde = T.melde = (art, text) => { if (!T.befunde.some(b => b.art === art && b.text === text && b.wo === T.wo)) T.befunde.push({ art, text, wo: T.wo }); };
  T.warte = ms => new Promise(r => window.__echt.call(window, r, ms));
  T.bis = async (f, ms = 4000) => { const e = Date.now() + ms; for (;;) { const x = f(); if (x) return x; if (Date.now() > e) return null; await T.warte(5); } };
  const name = el => (el.getAttribute('aria-label') || el.textContent || el.className || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 50);
  const ereignis = (el, art, x, y) => el.dispatchEvent(new PointerEvent(art, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 1, pointerType: 'touch', isPrimary: true, button: 0, buttons: art === 'pointerup' ? 0 : 1 }));
  T.mitte = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  T.tipp = (el, opt = {}) => {
    if (!el) { melde('Bedienung', 'Element zum Tippen fehlt'); return false; }
    let [x, y] = T.mitte(el);
    if (x < 0 || y < 0 || x > innerWidth || y > innerHeight || !el.contains(document.elementFromPoint(x, y))) { el.scrollIntoView({ block: 'center' }); [x, y] = T.mitte(el); }
    const ra = document.querySelector('.rahmen'); if (ra && ra.scrollTop) { melde('Bedienung', `nur durch Verschieben des ganzen Schirms erreichbar: „${name(el)}“`); ra.scrollTop = 0; el.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; }
    const oben = document.elementFromPoint(x, y);
    if (!opt.frei && !(oben && (el.contains(oben) || oben.contains(el) && oben === el.parentElement && getComputedStyle(el).pointerEvents === 'none')))
      melde('Bedienung', `nicht antippbar: „${name(el)}“ (${oben ? 'verdeckt durch ' + (oben.className || oben.tagName) : 'außerhalb des Bildschirms'})`);
    ereignis(el, 'pointerdown', x, y); ereignis(el, 'pointerup', x, y);
    if (!el.disabled) el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: x, clientY: y }));
    return true;
  };
  T.ziehen = (el, punkte) => { // punkte: [[x,y],…] Bildschirmpunkte; beginnt auf el
    ereignis(el, 'pointerdown', ...punkte[0]);
    for (const p of punkte.slice(1)) ereignis(el, 'pointermove', ...p);
    ereignis(el, 'pointerup', ...punkte[punkte.length - 1]);
  };
  T.knopf = (text, in_ = document.getElementById('spiel')) => [...in_.querySelectorAll('button')].filter(b => b.offsetParent !== null || b.getClientRects().length)
    .find(b => (b.getAttribute('aria-label') || '') === text || b.textContent.trim() === text || (text instanceof RegExp && (text.test(b.textContent) || text.test(b.getAttribute('aria-label') || ''))));
  T.dialog = () => [...document.querySelectorAll('#spiel .overlay')].pop();

  const sichtbar = el => { if (el.checkVisibility && !el.checkVisibility()) return false; const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && +s.opacity > 0.05; };
  const VERDAECHTIG = /undefined|\bNaN\b|\[object|\bnull\b|Infinity|†|TODO|FIXME|Lorem|\*\*|&[a-z]+;|<\/?[a-z]+>|\{[a-z]\}|\s[,;.!?](?:\s|$)|,,|(?<!\.)\.\.(?!\.)|\p{L} {2,}\p{L}/u;
  // Prüft den sichtbaren Schirm: verdächtiger Text, Abgeschnittenes, zu kleine oder unerreichbare Knöpfe
  T.schirm = (wo) => {
    if (wo) T.wo = wo;
    const wurzel = document.getElementById('spiel'), d = T.dialog(), bereich = d || wurzel;
    if (document.documentElement.scrollWidth > innerWidth + 1) melde('Layout', 'Seite lässt sich seitlich schieben');
    const lauf = document.createTreeWalker(bereich, NodeFilter.SHOW_TEXT); let n;
    while ((n = lauf.nextNode())) {
      const t = n.textContent, e = n.parentElement; if (!t.trim() || !e || !sichtbar(e) || e.closest('.geheimschrift,.geheim-gruppe,.schluessel,.entziffern-frage')) continue;
      const m = VERDAECHTIG.exec(t); if (m) melde('Text', `verdächtig „${m[0].trim() || m[0]}“ in „${t.slice(Math.max(0, m.index - 25), m.index + 25)}“`);
      const s = getComputedStyle(e);
      if (parseFloat(s.fontSize) < 10.5 && t.trim().length > 2 && !e.closest('svg')) melde('Lesbarkeit', `Schrift nur ${parseFloat(s.fontSize).toFixed(1)} px: .${String(e.className).split(' ')[0]}`);
      // Text breiter/höher als sein Kasten?
      const rg = document.createRange(); rg.selectNodeContents(n); const r = rg.getBoundingClientRect();
      let k = e; while (k && k !== document.body) {
        const ks = getComputedStyle(k), kr = k.getBoundingClientRect();
        const scrollY = /auto|scroll/.test(ks.overflowY), scrollX = /auto|scroll/.test(ks.overflowX);
        if (scrollY || scrollX || (ks.overflowX === 'hidden' && ks.textOverflow === 'ellipsis')) break;
        if ((ks.overflow !== 'visible' || k.matches('button,.karte')) && ks.textOverflow !== 'ellipsis' && !ks.webkitLineClamp?.match(/\d/) && (r.right > kr.right + 3 || r.left < kr.left - 3 || r.bottom > kr.bottom + 4 || r.top < kr.top - 4)) { melde('Layout', `Text ragt heraus: „${t.trim().slice(0, 40)}“ aus .${String(k.className).split(' ').slice(0, 2).join('.') || k.tagName}`); break; }
        k = k.parentElement;
      }
      if (r.right > innerWidth + 2 || r.left < -2) if (!e.closest('.vl-rollen')) { let q = e, sc = false; while (q) { if (/auto|scroll/.test(getComputedStyle(q).overflowX) && q.scrollWidth > q.clientWidth + 1) { sc = true; break; } q = q.parentElement; } if (!sc) melde('Layout', `Text seitlich außerhalb: „${t.trim().slice(0, 40)}“`); }
    }
    for (const b of bereich.querySelectorAll('button,[role=button],input,summary,a')) {
      if (!sichtbar(b)) continue; const r = b.getBoundingClientRect();
      if (!d && b.closest('.overlay')) continue;
      if (b.matches('button,[role=button]') && !b.textContent.trim() && !b.getAttribute('aria-label')) melde('Barriere', `Knopf ohne Beschriftung: .${b.className}`);
      if (Math.min(r.width, r.height) < 24 && b.matches('button:not(.begriff):not(.link),[role=button]')) melde('Bedienung', `kleine Tippfläche ${Math.round(r.width)}×${Math.round(r.height)}: .${String(b.className).split(' ')[0]}`);
      let k = b.parentElement, rollt = false; while (k && k !== document.body) { const s = getComputedStyle(k); if (/auto|scroll/.test(s.overflowY) && k.scrollHeight > k.clientHeight) { rollt = true; break; } k = k.parentElement; }
      if (!rollt && (r.bottom > innerHeight + 3 || r.top < -3 || r.right > innerWidth + 3 || r.left < -3)) melde('Layout', `Knopf außerhalb des Bildschirms: „${name(b)}“`);
    }
  };
  // Kontrast Schrift/Hintergrund (nur wo der Hintergrund eine deckende Farbe ist); Richtwert 4,5:1, große Schrift 3:1
  const farbe = f => { const m = f.match(/[\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 0]; };
  const hell = ([r, g, b]) => { const l = [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
  T.kontrast = () => {
    const lauf = document.createTreeWalker(T.dialog() || document.getElementById('spiel'), NodeFilter.SHOW_TEXT); let n;
    while ((n = lauf.nextNode())) {
      const e = n.parentElement; if (!/[\p{L}\d]{2}/u.test(n.textContent) || !sichtbar(e) || e.closest('[disabled],.zu,.bald,.gesperrt')) continue;
      let k = e, grund = null, deck = 1; while (k && k !== document.documentElement) { const s = getComputedStyle(k); deck *= +s.opacity; if (s.backgroundImage !== 'none') break; const f = farbe(s.backgroundColor); if (f.length < 4 || f[3] === undefined || f[3] >= 0.97) { grund = f; break; } if (f[3] > 0.03) break; k = k.parentElement; }
      if (!grund || deck < 0.97) continue; const s = getComputedStyle(e), v = farbe(s.color); if (v.length === 4 && v[3] < 0.97) continue;
      const a = hell(v), b = hell(grund), kt = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), gross = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.6 && +s.fontWeight >= 700);
      if (kt < (gross ? 3 : 4.5)) melde('Kontrast', `${kt.toFixed(1)}:1 bei .${String(e.className).split(' ')[0] || e.tagName + ' in .' + String(e.parentElement.className).split(' ')[0]} (${document.documentElement.dataset.ton || document.documentElement.dataset.thema})`);
    }
  };
  // Zahlen des Kontos: müssen immer ganze, nicht negative Zahlen sein
  T.konto = () => {
    const s = Spiel._stand();
    if (!Number.isInteger(s.perlen) || s.perlen < 0) melde('Konto', `Perlen = ${s.perlen}`);
    for (const [k, v] of Object.entries(s.sterne)) if (!(v >= 0 && v <= 3 && Number.isInteger(v))) melde('Konto', `Sterne ${k} = ${v}`);
    for (const [k, b] of Object.entries(s.buecher || {})) if (!Number.isInteger(b.ep) || b.ep < 0) melde('Konto', `EP ${k} = ${b.ep}`);
    let roh = null; try { roh = JSON.parse(localStorage.getItem('geschichten-spiel.stand.v1')); } catch (e) { melde('Konto', 'gespeicherter Stand unlesbar'); }
    return { perlen: s.perlen, gespeichert: roh && roh.perlen };
  };
})();
