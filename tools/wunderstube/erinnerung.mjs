// Erzeugt die 200 Level des Erinnerungsspiegels (Paare/Dreier finden) †.
// Die Kartenlage wird im Spiel bei jedem Start neu gemischt; hier stehen Größe, Besonderheiten und die
// Stern-Grenzen. Grenzen aus einem Bot mit perfektem Gedächtnis (Median über 400 Mischungen).
import { zufall, mischen, speichern } from './gemeinsam.mjs';

// [von, bis, Gruppengröße, tausch, aehnlich, Text]
const BLOECKE = [
  [4, 6, 2, false, false, 'Erste Paare'], [6, 8, 2, false, false, 'Mehr Paare'], [6, 8, 2, true, false, 'Wandernde Spiegel'],
  [8, 10, 2, false, false, 'Großer Spiegelsaal'], [4, 6, 3, false, false, 'Dreier'], [8, 10, 2, false, true, 'Tag und Nacht'],
  [10, 12, 2, true, false, 'Unruhige Spiegel'], [6, 8, 3, false, false, 'Mehr Dreier'], [12, 15, 2, true, true, 'Spiegelnacht'],
  [15, 18, 2, true, true, 'Die letzte Prüfung'],
  [8, 10, 3, true, false, 'Wandernde Dreier'], [10, 12, 3, false, false, 'Viele Dreier'], [15, 18, 2, true, true, 'Zweite Spiegelnacht'],
  [8, 10, 3, false, true, 'Dreier bei Tag und Nacht'], [16, 18, 2, true, true, 'Tiefe Nacht'], [10, 12, 3, true, false, 'Unruhige Dreier'],
  [17, 18, 2, true, true, 'Spiegellabyrinth'], [10, 12, 3, true, true, 'Dreier in der Nacht'], [18, 18, 2, true, true, 'Großer Spiegelsaal bei Nacht'],
  [11, 12, 3, true, true, 'Die große Prüfung']
];

function bot(gruppen, k, tausch, rnd) {
  const n = gruppen * k, karten = mischen([...Array(n).keys()].map(i => Math.floor(i / k)), rnd);
  const weg = Array(n).fill(false), bekannt = new Map(); // Position → Gruppe
  let zuege = 0;
  const unbekannt = () => { const u = []; for (let p = 0; p < n; p++) if (!weg[p] && !bekannt.has(p)) u.push(p); return u; };
  const bekannteVon = (g, ohne) => [...bekannt].filter(([p, x]) => x === g && !weg[p] && !ohne.includes(p)).map(([p]) => p);
  while (weg.some(w => !w)) {
    zuege++;
    // ganze bekannte Gruppe?
    const zaehl = new Map(); for (const [p, x] of bekannt) if (!weg[p]) zaehl.set(x, (zaehl.get(x) || 0) + 1);
    const voll = [...zaehl].find(([, c]) => c >= k);
    if (voll) { bekannteVon(voll[0], []).forEach(p => { weg[p] = true; }); continue; }
    const offen = [];
    let fehl = false;
    while (offen.length < k) {
      let p;
      if (offen.length) { const kand = bekannteVon(karten[offen[0]], offen); p = kand.length ? kand[0] : null; }
      if (p == null) { const u = unbekannt().filter(q => !offen.includes(q)); p = u[Math.floor(rnd() * u.length)]; }
      bekannt.set(p, karten[p]); offen.push(p);
      if (karten[p] !== karten[offen[0]]) { fehl = true; break; }
    }
    if (!fehl) offen.forEach(p => { weg[p] = true; });
    else if (tausch) { // zwei verdeckte Karten tauschen sichtbar: Wissen wandert mit
      const rest = []; for (let p = 0; p < n; p++) if (!weg[p]) rest.push(p);
      if (rest.length >= 2) {
        const a = rest[Math.floor(rnd() * rest.length)]; let b = a; while (b === a) b = rest[Math.floor(rnd() * rest.length)];
        [karten[a], karten[b]] = [karten[b], karten[a]];
        const ka = bekannt.get(a), kb = bekannt.get(b); bekannt.delete(a); bekannt.delete(b);
        if (kb !== undefined) bekannt.set(a, kb); if (ka !== undefined) bekannt.set(b, ka);
      }
    }
  }
  return zuege;
}

const levels = [], zeilen = ['nr | Gruppen | k | tausch | ähnlich | Median | 3★ | 2★'];
BLOECKE.forEach(([von, bis, k, tausch, aehnlich, text], b) => {
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, rnd = zufall(nr * 7919 + 3);
    const gruppen = Math.round(von + (bis - von) * i / 9);
    const laeufe = Array.from({ length: 400 }, () => bot(gruppen, k, tausch, rnd)).sort((x, y) => x - y);
    const med = laeufe[200], zuschlag = (tausch ? 1.1 : 1) * (aehnlich ? 1.1 : 1);
    const drei = Math.ceil(med * 1.15 * zuschlag) + 1, zwei = Math.ceil(med * 1.6 * zuschlag) + 2;
    const L = { nr, gruppen, k, drei, zwei };
    if (tausch) L.tausch = true;
    if (aehnlich) L.aehnlich = true;
    if (i === 0) L.neu = text;
    levels.push(L);
    zeilen.push([nr, gruppen, k, tausch ? 'ja' : '', aehnlich ? 'ja' : '', med, drei, zwei].join(' | '));
  }
});
speichern('erinnerung', levels, zeilen.join('\n') + '\n');
