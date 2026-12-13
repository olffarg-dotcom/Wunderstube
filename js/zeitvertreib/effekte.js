/* Wunderstube: gemeinsame Bewegungs- und Lichteffekte für alle Spiele †.
   Muster aus bekannten Legespielen: Treffer leuchten kurz auf, bevor sie verschwinden; Steine fallen mit leichtem Nachfedern;
   Funken und aufsteigende Zahlen zeigen den Gewinn; falsche Züge wackeln. Alles mit der Web Animations API, ohne Bibliothek.
   Bei „Bewegung reduzieren“ (Systemeinstellung) laufen die Effekte stark verkürzt und ohne Funken. */
(function () {
  'use strict';
  const ruhig = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const T = ms => (ruhig ? Math.round(ms * 0.35) : ms);
  const warte = ms => new Promise(ok => setTimeout(ok, T(ms)));
  const rect = el => el.getBoundingClientRect();
  const mitte = el => { const r = rect(el); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const kann = el => el && typeof el.animate === 'function';
  const ton = (art, n) => { if (window.Klang && Klang.spiel) Klang.spiel(art, n); };

  let schicht = null;
  function ebene() {
    if (!schicht || !schicht.isConnected) { schicht = document.createElement('div'); schicht.className = 'fx-ebene'; document.body.append(schicht); }
    return schicht;
  }
  // Funken an einer Bildschirmstelle
  function funken(x, y, farbe = '#f3e2a9', n = 8, weite = 38) {
    if (ruhig) return;
    const e = ebene();
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span'); p.className = 'fx-funke';
      p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.background = farbe; p.style.color = farbe;
      const w = Math.random() * Math.PI * 2, d = weite * (0.45 + Math.random() * 0.75), gr = 0.6 + Math.random() * 0.8;
      e.append(p);
      const a = p.animate([
        { transform: `translate(-50%,-50%) scale(${gr})`, opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(w) * d}px), calc(-50% + ${Math.sin(w) * d + 10}px)) scale(.15)`, opacity: 0 }
      ], { duration: 420 + Math.random() * 280, easing: 'cubic-bezier(.15,.7,.35,1)' });
      a.onfinish = () => p.remove();
    }
  }
  const funkenAn = (el, farbe, n, weite) => { if (el && el.isConnected) { const [x, y] = mitte(el); funken(x, y, farbe, n, weite); } };
  // aufsteigender Text („+30“, „Kette ×2“)
  function text(el, inhalt, farbe = '#f3e2a9') {
    if (!el || !el.isConnected) return;
    const [x, y] = mitte(el), t = document.createElement('span');
    t.className = 'fx-text'; t.textContent = inhalt; t.style.left = x + 'px'; t.style.top = y + 'px'; t.style.color = farbe;
    ebene().append(t);
    t.animate([
      { transform: 'translate(-50%,-50%) scale(.6)', opacity: 0 },
      { transform: 'translate(-50%,-90%) scale(1.1)', opacity: 1, offset: 0.2 },
      { transform: 'translate(-50%,-230%) scale(1)', opacity: 0 }
    ], { duration: T(1000), easing: 'ease-out' }).onfinish = () => t.remove();
  }
  // Treffer kurz aufleuchten lassen (bleibt hell bis zum Verschwinden)
  function leuchten(els, ms = 200) {
    els.filter(kann).forEach((el, i) => el.animate([
      { transform: 'scale(1)', filter: 'brightness(1)' },
      { transform: 'scale(1.16)', filter: 'brightness(1.55) drop-shadow(0 0 7px rgba(255,246,200,.95))' }
    ], { duration: T(ms), delay: T(i * 18), easing: 'cubic-bezier(.3,1.6,.5,1)', fill: 'forwards' }));
    return warte(ms + els.length * 18);
  }
  // Verschwinden: kurz größer, dann klein und durchsichtig
  function platzen(els, ms = 190) {
    els.filter(kann).forEach(el => el.animate([
      { transform: 'scale(1.16)', opacity: 1 },
      { transform: 'scale(1.3)', opacity: 0.9, offset: 0.3 },
      { transform: 'scale(0)', opacity: 0 }
    ], { duration: T(ms), easing: 'ease-in', fill: 'forwards' }));
    return warte(ms);
  }
  // Teile zu einem Ziel hinziehen (Verschmelzen)
  function hinzu(els, ziel, ms = 230) {
    const [zx, zy] = mitte(ziel);
    els.filter(kann).forEach(el => {
      const [x, y] = mitte(el);
      el.animate([
        { transform: 'translate(0,0) scale(1.1)', opacity: 1 },
        { transform: `translate(${zx - x}px,${zy - y}px) scale(.55)`, opacity: 0.2 }
      ], { duration: T(ms), easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    });
    return warte(ms);
  }
  // neues Teil erscheint mit Nachfedern
  function auftauchen(el, ms = 320, verz = 0) {
    if (!kann(el)) return;
    el.animate([
      { transform: 'scale(.2)', opacity: 0 },
      { transform: 'scale(1.18)', opacity: 1, offset: 0.55 },
      { transform: 'scale(.95)', offset: 0.8 },
      { transform: 'scale(1)', opacity: 1 }
    ], { duration: T(ms), delay: T(verz), easing: 'ease-out', fill: 'backwards' });
  }
  // kurzes Federn beim Ablegen
  function federn(el, ms = 220) {
    if (!kann(el)) return;
    el.animate([{ transform: 'scale(1)' }, { transform: 'scale(.9)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: T(ms), easing: 'ease-out' });
  }
  function wackeln(el) {
    if (!kann(el)) return;
    el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' }],
      { duration: T(260), easing: 'ease-in-out' });
  }
  // FLIP: Positionen merken (Element trägt el._obj), nach dem Neuzeichnen von alt nach neu gleiten
  function merken(els) { const m = new Map(); for (const el of els) if (el._obj) m.set(el._obj, rect(el)); return m; }
  function gleiten(els, alt, { ms = 300, neu = 'fallen', feder = true } = {}) {
    let max = 0;
    for (const el of els) {
      if (!el._obj || !kann(el)) continue;
      const r = rect(el), a = alt.get(el._obj);
      if (a) {
        const dx = a.left - r.left, dy = a.top - r.top; if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
        const dauer = ms + Math.min(240, Math.hypot(dx, dy) * 0.6); max = Math.max(max, dauer);
        el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'translate(0,0)' }],
          { duration: T(dauer), easing: feder ? 'cubic-bezier(.33,1.35,.55,1)' : 'cubic-bezier(.25,.8,.35,1)' });
      } else if (neu === 'fallen') {
        const dauer = ms + 120; max = Math.max(max, dauer);
        el.animate([{ transform: `translate(0,${-r.height * 2.2}px)`, opacity: 0 }, { transform: 'translate(0,0)', opacity: 1 }],
          { duration: T(dauer), easing: 'cubic-bezier(.33,1.3,.55,1)', fill: 'backwards' });
      } else if (neu === 'auftauchen') { auftauchen(el); max = Math.max(max, 320); }
    }
    return warte(max);
  }

  window.WsFx = { ruhig, warte, funken, funkenAn, text, leuchten, platzen, hinzu, auftauchen, federn, wackeln, merken, gleiten, ton, mitte };
})();
