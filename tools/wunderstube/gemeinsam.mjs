// Gemeinsame Hilfen für die Level-Erzeuger der Wunderstube.
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export function zufall(seed) {
  let a = seed >>> 0;
  return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export function mischen(arr, rnd) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }
// Binärer Heap (kleinster Wert zuerst)
export class Heap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  push(p, v) { const a = this.a; a.push([p, v]); let i = a.length - 1; while (i > 0) { const j = (i - 1) >> 1; if (a[j][0] <= a[i][0]) break; [a[i], a[j]] = [a[j], a[i]]; i = j; } }
  pop() { const a = this.a, top = a[0], last = a.pop(); if (a.length) { a[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && a[l][0] < a[m][0]) m = l; if (r < a.length && a[r][0] < a[m][0]) m = r; if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; i = m; } } return top[1]; }
}
export function speichern(id, levels, bericht) {
  const datei = join(ROOT, 'js', 'zeitvertreib', 'daten', id + '.js');
  writeFileSync(datei, `// AUTOMATISCH ERZEUGT von tools/wunderstube/${id}.mjs – nicht von Hand ändern\n` +
    `window.WUNDERSTUBE_LEVEL = window.WUNDERSTUBE_LEVEL || {};\nwindow.WUNDERSTUBE_LEVEL[${JSON.stringify(id)}] = ` +
    JSON.stringify(levels) + ';\n');
  if (bericht) writeFileSync(join(ROOT, 'tools', 'wunderstube', 'bericht-' + id + '.txt'), bericht);
  console.log(`${id}: ${levels.length} Level → ${datei}`);
}
