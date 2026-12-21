/* 3D-Bücher vor dem Regalbild (Florian 21.12.2026, Vorlage: sein Gemini-Versuch mit three.js).
   Lage, Ziehen, Tippen und Beschriftung bleiben im DOM (js/regal.js): die Buchknöpfe liegen unsichtbar über den
   3D-Büchern. Dieses Modul zeichnet zu jedem Buchknopf einen Quader, dessen Vorderseite genau auf dem Knopf liegt.
   Kamera: gerade nach vorn, über dem Regal (Linsenverschiebung statt Neigung) – so bleibt die Vorderseite unverzerrt,
   und man sieht die Bücher auf allen Böden leicht von oben, wie das Regalbild. Kein Dauerlauf: gezeichnet wird nur
   nach Änderungen, im Ordnen-Modus wackeln die Bücher. */
import * as THREE from '../vendor/three/three.module.min.js';

const AUGE_HOEHE = -0.18;   // Augenhöhe über dem Bild (Anteil der Bildhöhe, negativ = oberhalb)
const AUGE_ABSTAND = 6;     // Abstand der Kamera in Bildhöhen (größer = flacher)
const TIEFE = 0.66;         // Buchtiefe im Verhältnis zur Buchhöhe

let renderer = null, szene = null, kamera = null, buehne = null, leinwand = null;
let mass = { w: 1, h: 1 }, buecher = [], schleife = 0;
const texturen = new Map(), farben = new Map();
const lader = new THREE.TextureLoader();

function einrichten() {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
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
  const { w, h } = mass, Z = AUGE_ABSTAND * h, cx = w / 2, cy = -AUGE_HOEHE * h;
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
// Einbandfarbe: Mittel des Buchrückens (dunkler Rand der Deckel)
function einband(url) {
  if (farben.has(url)) return farben.get(url);
  const m = new THREE.MeshLambertMaterial({ color: 0x4a3020 });
  farben.set(url, m);
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = 8; c.height = 24;
    const x = c.getContext('2d'); x.drawImage(img, 0, 0, 8, 24);
    const d = x.getImageData(0, 0, 8, 24).data; let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
    if (n) m.color.setRGB(r / n / 255 * 0.85, g / n / 255 * 0.85, b / n / 255 * 0.85, THREE.SRGBColorSpace);
    zeichnen();
  };
  img.src = url; return m;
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
    return { el, url, liegend: el.classList.contains('liegend'), x, y, w: el.offsetWidth, h: el.offsetHeight,
      weg: !!el.closest('.wird-gezogen') };
  });
}
function bauen(b) {
  const { w, h, liegend } = b, D = TIEFE * (liegend ? w : h);
  const geo = new THREE.BoxGeometry(w, h, D);
  const deckel = einband(b.url);
  const sei = seiten(false), seiQ = seiten(true);
  // Reihenfolge: +x, −x, +y, −y, +z (vorn = Rücken), −z (hinten = Schnitt)
  const mats = liegend
    ? [seiQ, seiQ, deckel, deckel, rueckenMat(b.url, true), seiQ]
    : [deckel, deckel, sei, sei, rueckenMat(b.url, false), sei];
  // gerade gezogen: blass (eigene Materialkopien, die anderen Bücher bleiben unberührt)
  const m = new THREE.Mesh(geo, b.weg ? mats.map(x => Object.assign(x.clone(), { transparent: true, opacity: 0.3 })) : mats);
  // Drehpunkt unten mittig (zum Wackeln), Vorderseite auf z = 0
  const g = new THREE.Group(); m.position.set(0, h / 2, -D / 2); g.add(m);
  g.position.set(b.x + w / 2, -(b.y + h), 0);
  g.userData = b;
  return g;
}

export function zeichnen(bild) {
  if (!renderer) einrichten();
  if (!leinwand.isConnected && !bild) return;
  if (bild) {
    const w = bild.clientWidth, h = bild.clientHeight;
    if (!w || !h) return;
    mass = { w, h };
    if (leinwand.parentNode !== bild) bild.prepend(leinwand);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(w, h, true);
    kameraStellen();
    for (const g of buecher) { g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); buehne.remove(g); }
    buecher = lesen(bild).map(bauen);
    buecher.forEach(g => buehne.add(g));
  }
  renderer.render(szene, kamera);
}

// Ordnen-Modus: Bücher wackeln leicht (wie die Knöpfe darüber in der flachen Ansicht)
export function wackeln(an) {
  cancelAnimationFrame(schleife); schleife = 0;
  if (!an) { buecher.forEach(g => { g.rotation.z = 0; }); if (renderer) renderer.render(szene, kamera); return; }
  const lauf = t => {
    if (!leinwand.isConnected) { schleife = 0; return; }
    buecher.forEach((g, i) => { g.rotation.z = Math.sin(t / 1100 * Math.PI * 2 + (i % 2) * 2.8) * 0.02; });
    renderer.render(szene, kamera);
    schleife = requestAnimationFrame(lauf);
  };
  schleife = requestAnimationFrame(lauf);
}

export function moeglich() {
  try { const c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch (_) { return false; }
}
