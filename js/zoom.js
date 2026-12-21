/* Bilder mit zwei Fingern vergrößern; beim Loslassen springt das Bild zurück (Florian 18.12.2026).
   Das Zoomen der ganzen Seite durch den Browser ist dafür abgeschaltet (viewport user-scalable=no). */
(function () {
  'use strict';
  const ZOOMBAR = '.bild, .hb-bild, .bs-bild, .zoombar, img';
  const AUSNAHME = '.bibliothek, .regal3d, button';
  let el = null, anfang = null;

  const abstand = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  const mitte = (a, b) => ({ x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 });

  function ziel(t) {
    const z = t && t.closest && t.closest(ZOOMBAR);
    return z && !z.closest(AUSNAHME) ? z : null;
  }
  document.addEventListener('touchstart', ev => {
    if (ev.touches.length !== 2) return;
    const z = ziel(ev.touches[0].target) || ziel(ev.touches[1].target);
    if (!z) return;
    el = z;
    const r = el.getBoundingClientRect(), m = mitte(ev.touches[0], ev.touches[1]);
    anfang = { d: abstand(ev.touches[0], ev.touches[1]) || 1, m };
    el.style.transition = 'none';
    el.style.transformOrigin = `${m.x - r.left}px ${m.y - r.top}px`;
    el.style.willChange = 'transform';
    el.style.zIndex = 50;
    ev.preventDefault();
  }, { passive: false });
  document.addEventListener('touchmove', ev => {
    if (!el || ev.touches.length < 2) return;
    const s = Math.max(1, Math.min(4, abstand(ev.touches[0], ev.touches[1]) / anfang.d));
    const m = mitte(ev.touches[0], ev.touches[1]);
    el.style.transform = `translate(${m.x - anfang.m.x}px, ${m.y - anfang.m.y}px) scale(${s})`;
    ev.preventDefault();
  }, { passive: false });
  const ende = ev => {
    if (!el || ev.touches.length >= 2) return;
    const z = el; el = null;
    z.style.transition = 'transform .25s ease-out';
    z.style.transform = '';
    setTimeout(() => { z.style.transition = ''; z.style.willChange = ''; z.style.zIndex = ''; z.style.transformOrigin = ''; }, 300);
  };
  document.addEventListener('touchend', ende);
  document.addEventListener('touchcancel', ende);
})();
