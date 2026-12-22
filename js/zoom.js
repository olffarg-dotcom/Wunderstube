/* Bilder mit zwei Fingern vergrößern, überall gleich: vergrößert wird die Stelle zwischen den Fingern. Mitschieben geht nur bis
   zum Bildrand, das Bild füllt seinen Platz also immer aus; beim Loslassen springt es zurück (Florian 18. und 22.12.2026).
   Das Zoomen der ganzen Seite durch den Browser ist abgeschaltet (viewport user-scalable=no). Manche Handys übergehen das
   (Bedienungshilfe „Zoom zulassen“), deshalb wird die Geste hier zusätzlich abgefangen: Sonst liegen Knöpfe außerhalb des Bildschirms. */
(function () {
  'use strict';
  const ZOOMBAR = '.bild, .hb-bild, .bs-bild, .zoombar, img';
  const AUSNAHME = '.bibliothek, .regal3d, button';
  let el = null, anfang = null;

  const abstand = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  const mitte = (a, b) => ({ x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 });
  const grenze = (v, max) => Math.max(-max, Math.min(max, v));

  function ziel(t) {
    const z = t && t.closest && t.closest(ZOOMBAR);
    if (!z || z.closest(AUSNAHME)) return null;
    // Hörbuch: zwei Bilder liegen übereinander, gemeint ist das sichtbare
    return z.matches('.hb-bild') ? z.parentElement.querySelector('.hb-bild.sichtbar') || z : z;
  }
  document.addEventListener('touchstart', ev => {
    if (ev.touches.length !== 2) return;
    const z = ziel(ev.touches[0].target) || ziel(ev.touches[1].target);
    if (!z) return;
    el = z;
    el.style.animationPlayState = 'paused'; // Kamerafahrt im Hörbuch
    // Mitte des Bildes ohne die laufende Kamerafahrt (transform); vergrößert wird mit scale/translate, das geht zusätzlich dazu
    const r = el.getBoundingClientRect(), t = getComputedStyle(el).transform, fahrt = new DOMMatrixReadOnly(t === 'none' ? '' : t);
    const m = mitte(ev.touches[0], ev.touches[1]);
    anfang = { d: abstand(ev.touches[0], ev.touches[1]) || 1, b: el.offsetWidth, h: el.offsetHeight,
      x: r.left + r.width / 2 - fahrt.e, y: r.top + r.height / 2 - fahrt.f, m };
    el.style.transition = 'none';
    el.style.willChange = 'scale, translate';
    el.style.zIndex = 50;
    ev.preventDefault();
  }, { passive: false });
  document.addEventListener('touchmove', ev => {
    if (ev.touches.length < 2) return;
    // Seite schon vergrößert: Geste durchlassen, damit man wieder herauskommt
    if (!el) { if (ev.cancelable && !(window.visualViewport && visualViewport.scale > 1.01)) ev.preventDefault(); return; }
    const a = anfang, s = Math.max(1, Math.min(4, abstand(ev.touches[0], ev.touches[1]) / a.d));
    const m = mitte(ev.touches[0], ev.touches[1]);
    const x = grenze(m.x - a.x - s * (a.m.x - a.x), (s - 1) * a.b / 2), y = grenze(m.y - a.y - s * (a.m.y - a.y), (s - 1) * a.h / 2);
    el.style.scale = s; el.style.translate = `${x}px ${y}px`;
    ev.preventDefault();
  }, { passive: false });
  const ende = ev => {
    if (!el || ev.touches.length >= 2) return;
    const z = el; el = null;
    z.style.transition = 'scale .25s ease-out, translate .25s ease-out';
    z.style.scale = ''; z.style.translate = '';
    setTimeout(() => { if (z === el) return; for (const e of ['transition', 'willChange', 'zIndex', 'animationPlayState']) z.style[e] = ''; }, 300);
  };
  document.addEventListener('touchend', ende);
  document.addEventListener('touchcancel', ende);
})();
