/* 3D-Bücher vor dem Regalbild (Florian 21.12.2026, Vorlage: sein Gemini-Versuch mit three.js).
   Lage, Ziehen, Tippen und Beschriftung bleiben im DOM (js/regal.js): die Buchknöpfe liegen unsichtbar über den
   3D-Büchern. Dieses Modul zeichnet zu jedem Buchknopf einen Quader, dessen Vorderseite genau auf dem Knopf liegt.
   Kamera = Perspektive des Regalfotos (am Bild gemessen 21.12.): Auge mittig auf Höhe des zweiten Bodens, die
   Rückwand erscheint um den Faktor 0,956 kleiner als die Vorderkanten. Die Vorderkanten der Böden liegen in der Ebene
   z = 0, die Bücher stehen bündig vorn darauf. So sieht man – wie beim Regal selbst – die oberen Bücher leicht von
   unten, die unteren von oben, links die rechte und rechts die linke Buchseite. Jedes Fach wird für sich gezeichnet
   (Schere), damit der Boden darüber und die Seitenwände die Bücher verdecken. Kein Dauerlauf: gezeichnet wird nur
   nach Änderungen, im Ordnen-Modus wackeln die Bücher. */
import * as THREE from '../vendor/three/three.module.min.js';

const AUGE_HOEHE = 0.375;   // Augenhöhe im Bild (Anteil der Bildhöhe): dort sieht man den Boden genau von vorn
const AUGE_ABSTAND = 2.72;  // Kameraabstand in Bildhöhen: Regaltiefe ≈ 0,125 Bildhöhen ergibt den Faktor 0,956
const TIEFE = 0.66;         // Buchtiefe im Verhältnis zur Buchhöhe

let renderer = null, szene = null, kamera = null, buehne = null, leinwand = null;
let mass = { w: 1, h: 1 }, buecher = [], schleife = 0, faecher = null;
const texturen = new Map();
const lader = new THREE.TextureLoader();

function einrichten() {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.autoClear = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  leinwand = renderer.domElement; leinwand.className = 'regal3d-leinwand'; leinwand.setAttribute('aria-hidden', 'true');
  szene = new THREE.Scene();
  szene.add(new THREE.HemisphereLight(0xfff3df, 0x4a3220, 1.6));
  const licht = new THREE.DirectionalLight(0xfff0d8, 1.5); licht.position.set(-0.4, 1, 0.9); szene.add(licht);
  kamera = new THREE.PerspectiveCamera();
  buehne = new THREE.Group(); szene.add(buehne);
}

// Kamera so, dass die Ebene z = 0 (Buchvorderseiten) genau die Bildfläche in px trifft (Welt-y = −DOM-y)
function kameraStellen() {
  // Abstand nach der unverzerrten Bildhöhe (Regal kann auf hohen Handys gestreckt sein), Augenhöhe nach der echten
  const { w, h } = mass, h0 = faecher && faecher.seiten ? Math.min(h, w / faecher.seiten) : h;
  const Z = AUGE_ABSTAND * h0, cx = w / 2, cy = -AUGE_HOEHE * h;
  kamera.position.set(cx, cy, Z); kamera.rotation.set(0, 0, 0);
  const near = Z * 0.5, far = Z * 2, f = near / Z;
  kamera.projectionMatrix.makePerspective((0 - cx) * f, (w - cx) * f, (0 - cy) * f, (-h - cy) * f, near, far);
  kamera.projectionMatrixInverse.copy(kamera.projectionMatrix).invert();
  kamera.updateMatrixWorld(true);
}

// ---------- Texturen ----------
function textur(url, gedreht) {
  const k = url + (gedreht ? '|q' : '');
  if (texturen.has(k)) return texturen.get(k);
  const t = lader.load(url, () => zeichnen());  // nachzeichnen, sobald das Bild da ist
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (gedreht) { t.center.set(0.5, 0.5); t.rotation = Math.PI / 2; }
  texturen.set(k, t); return t;
}
// Deckel je Autor (Gemini 21.12.2026, passend zum Rücken): bilder/regal/deckel_<autor>.webp
const deckel = new Map();
function deckelMat(url, liegend) {
  const k = url + liegend;
  if (!deckel.has(k)) deckel.set(k, new THREE.MeshLambertMaterial({ map: textur(url.replace('ruecken_', 'deckel_'), liegend) }));
  return deckel.get(k);
}
let seitenTex = null;
function seiten(quer) {
  if (!seitenTex) {
    const c = document.createElement('canvas'); c.width = 64; c.height = 64;
    const x = c.getContext('2d'); x.fillStyle = '#d9cba9'; x.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 64; i += 2) { x.fillStyle = `rgba(120,95,60,${0.08 + Math.random() * 0.12})`; x.fillRect(0, i, 64, 1); }
    seitenTex = new THREE.CanvasTexture(c); seitenTex.colorSpace = THREE.SRGBColorSpace;
  }
  const k = 'seiten' + (quer ? 'q' : '');
  if (!texturen.has(k)) {
    const t = seitenTex.clone(); if (quer) { t.center.set(0.5, 0.5); t.rotation = Math.PI / 2; }
    texturen.set(k, new THREE.MeshLambertMaterial({ map: t }));
  }
  return texturen.get(k);
}
const ruecken = new Map();
function rueckenMat(url, liegend) {
  const k = url + liegend;
  // Rücken ungeschattet, damit er wie das Rückenbild aussieht; Deckel und Schnitt bekommen Licht
  if (!ruecken.has(k)) ruecken.set(k, new THREE.MeshBasicMaterial({ map: textur(url, liegend), transparent: true, color: 0xf2f2f2 }));
  return ruecken.get(k);
}

// ---------- Bücher aus den Knöpfen ----------
function lesen(bild) {
  return [...bild.querySelectorAll('.regal-buch')].map(el => {
    const sp = el.querySelector('.ruecken');
    const url = sp && (sp.style.backgroundImage.match(/url\("?([^")]+)"?\)/) || [])[1];
    // Wackeln im Ordnen-Modus nicht mitmessen: Lage aus offsetLeft/Top (ohne CSS-Drehung)
    let x = 0, y = 0, e = el;
    while (e && e !== bild) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    const bo = el.closest('.boden');
    return { el, url, liegend: el.classList.contains('liegend'), x, y, w: el.offsetWidth, h: el.offsetHeight, fach: bo ? +bo.dataset.boden : 0,
      weg: !!el.closest('.wird-gezogen') };
  });
}
function bauen(b) {
  const { w, h, liegend } = b, D = TIEFE * (liegend ? w : h);
  const geo = new THREE.BoxGeometry(w, h, D);
  const dk = deckelMat(b.url, liegend);
  const sei = seiten(false), seiQ = seiten(true);
  // Reihenfolge: +x, −x, +y, −y, +z (vorn = Rücken), −z (hinten = Schnitt)
  const mats = liegend
    ? [seiQ, seiQ, dk, dk, rueckenMat(b.url, true), seiQ]
    : [dk, dk, sei, sei, rueckenMat(b.url, false), sei];
  // gerade gezogen: blass (eigene Materialkopien, die anderen Bücher bleiben unberührt)
  const m = new THREE.Mesh(geo, b.weg ? mats.map(x => Object.assign(x.clone(), { transparent: true, opacity: 0.3 })) : mats);
  // Drehpunkt unten mittig (zum Wackeln), Vorderseite auf z = 0
  const g = new THREE.Group(); m.position.set(0, h / 2, -D / 2); g.add(m);
  g.position.set(b.x + w / 2, -(b.y + h), 0);
  g.userData = b;
  return g;
}

// Jedes Fach einzeln, beschnitten auf seine sichtbare Öffnung (Boden darüber, Seitenwände, eigene Vorderkante)
function malen() {
  renderer.setScissorTest(false); renderer.clear();
  if (!faecher) { renderer.render(szene, kamera); return; }
  const { w, h } = mass;
  renderer.setScissorTest(true);
  faecher.boeden.forEach(([oben, unten], n) => {
    buecher.forEach(g => { g.visible = g.userData.fach === n; });
    const x0 = faecher.innen[0] * w, x1 = faecher.innen[1] * w;
    renderer.setScissor(x0, h - unten * h, x1 - x0, (unten - oben) * h);
    renderer.render(szene, kamera);
  });
  buecher.forEach(g => { g.visible = true; });
}

// Schärfe beim Vergrößern: mehr Pixel je CSS-Pixel, Leinwand höchstens 4096 px lang
let faktor = 1;
function groesse() {
  const pr = Math.min(Math.min(2, window.devicePixelRatio || 1) * faktor, 4096 / Math.max(mass.w, mass.h));
  renderer.setPixelRatio(pr);
  renderer.setSize(mass.w, mass.h, true);
}
export function schaerfe(f) {
  faktor = Math.max(1, f || 1);
  if (!renderer || !leinwand.isConnected || !mass) return;
  groesse(); malen();
}

export function zeichnen(bild, fach) {
  if (fach) faecher = fach;
  if (!renderer) einrichten();
  if (!leinwand.isConnected && !bild) return;
  if (bild) {
    const w = bild.clientWidth, h = bild.clientHeight;
    if (!w || !h) return;
    mass = { w, h };
    if (leinwand.parentNode !== bild) { bild.prepend(leinwand); faktor = 1; }
    groesse();
    kameraStellen();
    for (const g of buecher) { g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); buehne.remove(g); }
    buecher = lesen(bild).map(bauen);
    buecher.forEach(g => buehne.add(g));
  }
  malen();
}

// Ordnen-Modus: Bücher wackeln leicht (wie die Knöpfe darüber in der flachen Ansicht)
export function wackeln(an) {
  cancelAnimationFrame(schleife); schleife = 0;
  if (!an) { buecher.forEach(g => { g.rotation.z = 0; }); if (renderer) malen(); return; }
  const lauf = t => {
    if (!leinwand.isConnected) { schleife = 0; return; }
    buecher.forEach((g, i) => { g.rotation.z = Math.sin(t / 1100 * Math.PI * 2 + (i % 2) * 2.8) * 0.02; });
    malen();
    schleife = requestAnimationFrame(lauf);
  };
  schleife = requestAnimationFrame(lauf);
}

export function moeglich() {
  try { const c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch (_) { return false; }
}
