// Zaubertränke (Umfüllen): erzeugt 200 Level, prüft jedes mit einem Löser (A*), misst Richtwert (Züge) und Schwierigkeit.
// Aufruf: node tools/wunderstube/traenke.mjs
import { zufall, mischen, Heap, speichern } from './gemeinsam.mjs';

// Block-Tabelle: [Farben von, Farben bis, Höhe, leere Flaschen, trüb, Siegel, Text „neu“]
const BLOECKE = [
  [3, 5, 4, 2, false, false, null],
  [5, 7, 4, 2, false, false, 'Mehr Farben: Plane die leeren Flaschen sorgfältig ein.'],
  [5, 7, 4, 2, true, false, 'Trübe Tränke: Die unteren Schichten zeigen ihre Farbe erst, wenn sie oben liegen.'],
  [6, 8, 4, 2, false, true, 'Versiegelte Flasche: Sie öffnet sich erst, wenn ein Trank fertig ist.'],
  [6, 8, 4, 1, false, false, 'Nur eine leere Flasche – dafür ist eine andere nicht ganz voll.'],
  [5, 7, 5, 2, false, false, 'Große Flaschen: Jetzt passen 5 Schichten hinein.'],
  [5, 7, 5, 2, true, false, 'Große Flaschen und trübe Tränke zusammen.'],
  [8, 10, 4, 2, true, false, 'Viele Farben, trübe Schichten.'],
  [7, 9, 4, 1, true, true, 'Siegel, trübe Schichten und nur eine leere Flasche.'],
  [9, 11, 4, 2, true, true, 'Die letzte Prüfung: alles zusammen.'],
  [8, 10, 4, 2, true, true, 'Zweite Runde: viele Farben, Siegel und trübe Schichten.'],
  [6, 8, 5, 2, true, false, 'Große Flaschen mit vielen Farben.'],
  [8, 10, 4, 1, true, false, null],
  [7, 8, 5, 2, true, true, null],
  [9, 11, 4, 2, true, true, null],
  [7, 9, 5, 2, true, true, null],
  [9, 11, 4, 1, true, true, null],
  [8, 9, 5, 2, true, true, null],
  [10, 11, 4, 1, true, true, null],
  [8, 9, 5, 2, true, true, 'Die große Prüfung.']
];

const einfarbig = f => f.every(x => x === f[0]);
function fertigAnzahl(fl, H) { let n = 0; for (const f of fl) if (f.length === H && einfarbig(f)) n++; return n; }
function geloest(fl, H) { return fl.every(f => f.length === 0 || (f.length === H && einfarbig(f))); }
function laeufe(f) { let n = 0; for (let i = 0; i < f.length; i++) if (i === 0 || f[i] !== f[i - 1]) n++; return n; }

// A*: Zustand = Flaschen (Siegel-Flasche an fester Stelle). h = Summe (Läufe−1) + Läufe am Boden falsch …
function loesen(start, H, siegel, grenze = 250000, gewicht = 1) {
  const key = fl => fl.map((f, i) => (i === siegel ? 'S' : '') + f.join(',')).filter((_, i) => i !== siegel).sort().join('|') + '#' + (siegel >= 0 ? fl[siegel].join(',') : '');
  const h = fl => { let s = 0; const unten = {}; for (const f of fl) { if (!f.length) continue; s += laeufe(f) - 1; unten[f[0]] = (unten[f[0]] || 0) + 1; } for (const c in unten) s += unten[c] - 1; return s; };
  const heap = new Heap(), gesehen = new Map();
  heap.push(gewicht * h(start), { fl: start, g: 0, weg: [] });
  gesehen.set(key(start), 0);
  let knoten = 0;
  while (heap.size) {
    const { fl, g, weg } = heap.pop();
    if (++knoten > grenze) return null;
    if (geloest(fl, H)) return { zuege: g, weg, knoten };
    const offen = siegel < 0 || fertigAnzahl(fl, H) > 0;
    for (let i = 0; i < fl.length; i++) {
      let leerGenommen = false;
      if (!fl[i].length || (!offen && i === siegel)) continue;
      const c = fl[i][fl[i].length - 1];
      if (fl[i].length === H && einfarbig(fl[i])) continue;
      for (let j = 0; j < fl.length; j++) {
        if (i === j || fl[j].length >= H || (!offen && j === siegel)) continue;
        if (fl[j].length && fl[j][fl[j].length - 1] !== c) continue;
        if (!fl[j].length) { if (einfarbig(fl[i])) continue; if (leerGenommen) continue; leerGenommen = true; }
        const neu = fl.map(f => f.slice());
        while (neu[i].length && neu[i][neu[i].length - 1] === c && neu[j].length < H) neu[j].push(neu[i].pop());
        const k = key(neu);
        if (gesehen.has(k) && gesehen.get(k) <= g + 1) continue;
        gesehen.set(k, g + 1);
        heap.push(g + 1 + gewicht * h(neu), { fl: neu, g: g + 1, weg: [...weg, [i, j]] });
      }
    }
  }
  return null;
}

function erzeuge(farben, H, leer, siegelAn, rnd) {
  const teile = []; for (let c = 0; c < farben; c++) for (let k = 0; k < H; k++) teile.push(c);
  mischen(teile, rnd);
  let fl;
  if (leer === 1) { // Farben auf farben+1 Flaschen verteilt, dazu eine leere
    const n = farben + 1; fl = Array.from({ length: n }, () => []);
    let p = 0; for (const t of teile) { while (fl[p % n].length >= H) p++; fl[p % n].push(t); p++; }
    fl.push([]);
  } else {
    fl = []; for (let c = 0; c < farben; c++) fl.push(teile.slice(c * H, c * H + H));
    for (let e = 0; e < leer; e++) fl.push([]);
  }
  if (fl.some(f => f.length === H && einfarbig(f))) return null;
  // Siegel auf eine volle Flasche (nicht leer)
  let siegel = -1;
  if (siegelAn) { const volle = fl.map((f, i) => f.length ? i : -1).filter(i => i >= 0); siegel = volle[Math.floor(rnd() * volle.length)]; }
  return { fl, siegel };
}

const levels = [], zeilen = ['Level | Farben | Höhe | leer | trüb | Siegel | Richtwert | Knoten'];
for (let b = 0; b < BLOECKE.length; b++) {
  const [fv, fb, H, leer, trueb, siegelAn, neu] = BLOECKE[b];
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, meister = i === 9;
    const farben = meister ? fb : Math.round(fv + (fb - fv) * i / 8);
    const rnd = zufall(nr * 7349 + 11);
    // Kandidaten erzeugen und nach Schwierigkeit (Richtwert) sortieren; gewählt wird nach Position im Block (Sägezahn)
    const kand = [];
    for (let v = 0; v < 400 && kand.length < 14; v++) {
      const e = erzeuge(farben, H, leer, siegelAn, rnd); if (!e) continue;
      const r = loesen(e.fl, H, e.siegel, farben >= 9 ? 400000 : 250000);
      if (!r) continue;
      kand.push({ ...e, par: r.zuege, knoten: r.knoten });
    }
    if (!kand.length) throw new Error('Kein lösbares Level für ' + nr);
    kand.sort((a, c) => a.par - c.par || a.knoten - c.knoten);
    const pos = meister ? kand.length - 1 : Math.min(kand.length - 1, Math.round((i / 9) * (kand.length - 1) * 0.8));
    const k = kand[pos];
    levels.push({ nr, fl: k.fl, h: H, siegel: k.siegel, trueb, par: k.par, ...(i === 0 && neu ? { neu } : {}) });
    zeilen.push([nr, farben, H, leer, trueb ? 'ja' : '', k.siegel >= 0 ? 'ja' : '', k.par, k.knoten].join(' | '));
  }
  process.stdout.write(`Block ${b + 1} fertig\n`);
}
speichern('traenke', levels, zeilen.join('\n') + '\n');
