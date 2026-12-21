// Zauberwörter (Wortsuche) – 200 Level. Wortlisten: eigene Zusammenstellung zu Märchen, Fabeln und Abenteuern †.
// Aufruf: node tools/wunderstube/woerter.mjs
import { zufall, mischen, speichern } from './gemeinsam.mjs';

const THEMEN = [
  ['Im Märchenwald', 'HEXE WOLF FEE ZWERG ELFE PILZ HÜTTE EICHE BEERE MOOS KOBOLD EULE LICHTUNG PFAD QUELLE FUCHS'],
  ['Auf dem Schloss', 'KÖNIG KRONE THRON TURM SAAL PRINZ ZEPTER RITTER WAPPEN FAHNE GRABEN BRÜCKE MAGD KÜCHE FEST BALL'],
  ['Auf hoher See', 'SCHIFF SEGEL MAST ANKER WELLE STURM INSEL KOMPASS HAFEN KAPITÄN KARTE MÖWE RUDER DECK LEUCHTTURM KÜSTE'],
  ['Schatzsuche', 'GOLD TRUHE KARTE SPATEN PERLE RUBIN MÜNZE HÖHLE KREUZ SCHLÜSSEL KISTE FACKEL SILBER KRONE RING SCHATZ'],
  ['Drachen und Ritter', 'DRACHE RITTER SCHWERT SCHILD LANZE HELM FEUER FLÜGEL HORT PFERD BURG MUT KAMPF SCHUPPE KRALLE TURNIER'],
  ['Zauberei', 'ZAUBER STAB TRANK BESEN KESSEL SPRUCH RUNE KRISTALL FLUCH KRÄUTER MAGIER KUGEL STERN NEBEL BUCH MOND'],
  ['Fabeltiere', 'FUCHS RABE WOLF LAMM ESEL LÖWE HASE IGEL MAUS STORCH AMEISE GRILLE KRÄHE HAHN GANS FROSCH'],
  ['Im Stall', 'KUH PFERD ZIEGE SCHAF HUHN HAHN HEU STROH EIMER MILCH FERKEL KÜKEN ESEL STALL TRÖG GABEL'],
  ['Vögel', 'AMSEL DROSSEL MEISE SPATZ EULE ADLER FALKE KRÄHE STORCH TAUBE SCHWAN LERCHE RABE ELSTER FINK SPECHT'],
  ['Wind und Wetter', 'REGEN WIND STURM BLITZ DONNER NEBEL SCHNEE HAGEL WOLKE SONNE FROST TAU REGENBOGEN GEWITTER EIS BÖE'],
  ['Sterne und Himmel', 'MOND SONNE STERN KOMET PLANET NACHT HIMMEL ORION SATURN VENUS MARS GALAXIE ERDE NORDSTERN BÄR WAGEN'],
  ['In der Werkstatt', 'HAMMER ZANGE SÄGE HOBEL NAGEL FEILE AMBOSS ESSE BOHRER LEIM BRETT MEISSEL SCHRAUBE AXT WERKBANK LEITER'],
  ['Hexenküche', 'KESSEL KRÖTE KRÄUTER SALBEI WURZEL PILZ TRANK LÖFFEL FEUER RAUCH KATZE BESEN SPINNE ASCHE MÖRSER ELIXIER'],
  ['Edelsteine', 'RUBIN SAPHIR SMARAGD OPAL TOPAS PERLE BERNSTEIN AMETHYST JASPIS ACHAT ONYX DIAMANT JADE GRANAT KORALLE MONDSTEIN'],
  ['Musik am Hof', 'HARFE LAUTE FLÖTE TROMMEL GEIGE HORN GLOCKE LIED TANZ SÄNGER CHOR ORGEL HARMONIE TAKT BARDE MELODIE'],
  ['Auf Reisen', 'KUTSCHE WAGEN STRASSE KOFFER KARTE GASTHOF BRÜCKE PASS GRENZE WANDERER STAB MANTEL HUT RAST WEG FÄHRE'],
  ['Im Gebirge', 'BERG GIPFEL FELS SCHLUCHT GLETSCHER ALM HÜTTE ADLER GEMSE STEIN LAWINE GRAT TAL PASS SEIL QUELLE'],
  ['Am Fluss', 'FLUSS UFER BOOT FISCH ENTE BRÜCKE MÜHLE SCHILF FROSCH WEIDE STRUDEL BIBER OTTER KIESEL INSEL FÄHRE'],
  ['Im Garten', 'ROSE TULPE LILIE BEET HARKE ZAUN APFEL BIRNE KIRSCHE KÜRBIS BIENE RAUPE GIESSKANNE LAUBE HECKE SAMEN'],
  ['Jahreszeiten', 'FRÜHLING SOMMER HERBST WINTER BLÜTE ERNTE LAUB SCHNEE SONNE REGEN NEBEL FROST KNOSPE HITZE TAU STURM'],
  ['Auf der Burg', 'ZINNE TOR MAUER GRABEN KERKER TURM WACHE FAHNE BRÜCKE HOF KAPELLE SAAL VERLIES WALL ERKER RÜSTUNG'],
  ['Bücher und Schrift', 'BUCH FEDER TINTE SEITE ROLLE SIEGEL BRIEF FABEL MÄRCHEN SAGE REIM VERS TITEL WORT LESEN SCHRIFT'],
  ['Die Nacht', 'NACHT MOND STERN EULE TRAUM SCHLAF KERZE LATERNE SCHATTEN STILLE DUNKEL MITTERNACHT FLEDERMAUS UHU TAU DÄMMERUNG'],
  ['Die Insel', 'INSEL STRAND PALME MUSCHEL KORALLE LAGUNE RIFF KRABBE SAND HÜTTE FLOSS WRACK PAPAGEI KOKOSNUSS BUCHT MÖWE'],
  ['Wüste und Oase', 'WÜSTE OASE KAMEL DÜNE SAND PALME QUELLE ZELT SONNE KARAWANE SKORPION DATTEL BRUNNEN HITZE STERN TEPPICH'],
  ['Eis und Schnee', 'EIS SCHNEE FROST SCHLITTEN EISBÄR ROBBE IGLU GLETSCHER KÄLTE FLOCKE ZAPFEN SCHAL MÜTZE PINGUIN POLARSTERN KUFE'],
  ['Auf dem Markt', 'MARKT STAND HÄNDLER WAAGE KORB BROT KÄSE APFEL TUCH GAUKLER MÜNZE GEWÜRZ HONIG KRUG BRUNNEN GLOCKE'],
  ['Das Fest', 'FEST TANZ MUSIK KUCHEN LATERNE FAHNE GAST KRANZ GLOCKE LIED FEUER KRONE GESCHENK SPIEL REIGEN FACKEL'],
  ['Handwerk', 'SCHMIED MÜLLER BÄCKER WEBER TÖPFER SCHUSTER SCHNEIDER ZIMMERER FISCHER JÄGER HIRTE KÖHLER FÄRBER GERBER BÖTTCHER SEILER'],
  ['Abenteuer', 'MUT REISE KARTE RÄTSEL GEFAHR HELD FREUND SCHATZ HÖHLE BRÜCKE NEBEL ZIEL SPUR KOMPASS FACKEL GEHEIMNIS']
];
// Blöcke: [Gittergröße, Wortanzahl erstes, letztes, Richtungen, Text]
// Richtungen: 'rs' = rechts, runter · 'd' = schräg abwärts · 'r' = rückwärts · 'a' = alle 8
const BLOECKE = [
  [7, 4, 5, 'rs', 'Erste Wörter'], [8, 5, 6, 'rs', 'Mehr Wörter'], [8, 6, 7, 'rsd', 'Schräg'], [9, 6, 8, 'rsd', 'Größere Tafel'],
  [9, 7, 8, 'rsdr', 'Rückwärts'], [10, 7, 9, 'rsdr', 'Große Tafel'], [10, 8, 10, 'a', 'Alle Richtungen'], [10, 9, 11, 'a', 'Viele Wörter'],
  [11, 10, 12, 'a', 'Riesentafel'], [11, 12, 14, 'a', 'Die letzte Prüfung'],
  [11, 12, 14, 'a', 'Zweite Runde'], [11, 13, 14, 'a', 'Volle Tafel'], [11, 13, 15, 'a', 'Dichte Tafel'], [11, 14, 15, 'a', 'Wortgewirr'],
  [11, 14, 15, 'a', 'Buchstabenmeer'], [11, 14, 16, 'a', 'Wortmeister'], [11, 15, 16, 'a', 'Alte Schriften'], [11, 15, 16, 'a', 'Große Bibliothek'],
  [11, 15, 16, 'a', 'Wörterburg'], [11, 16, 16, 'a', 'Die große Prüfung']
];
const RICHT = { rs: [[1, 0], [0, 1]], d: [[1, 1]], r: [[-1, 0], [0, -1]], a: [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1], [-1, -1], [1, -1], [-1, 1]] };
// Füllbuchstaben nach ungefährer deutscher Häufigkeit
const FUELL = 'EEEEEEEENNNNNIIIIIISSSSSRRRRRAAAAATTTTTDDDDHHHHUUUULLLCCCGGGMMMOOBBWWFFKKZZPVÜÄÖJY';

// Wörter legen: bevorzugt so, dass sie sich wie im Kreuzworträtsel kreuzen (gemeinsamer Buchstabe, verschiedene Richtung).
// kreuz = Anteil der Wörter, die – wenn möglich – ein schon liegendes Wort kreuzen sollen.
function legen(n, woerter, richt, rnd, kreuz = 0.8) {
  const g = Array(n * n).fill(''), lagen = [], dirs = Array.from({ length: n * n }, () => []);
  for (const w of [...woerter].sort((a, b) => b.length - a.length)) {
    const z = [...w], kreuzend = [], allein = [];
    for (const [dx, dy] of richt) for (let y0 = 0; y0 < n; y0++) for (let x0 = 0; x0 < n; x0++) {
      const x1 = x0 + dx * (z.length - 1), y1 = y0 + dy * (z.length - 1);
      if (x1 < 0 || y1 < 0 || x1 >= n || y1 >= n) continue;
      let pass = true, ueber = 0;
      for (let i = 0; i < z.length && pass; i++) {
        const p = (y0 + dy * i) * n + x0 + dx * i;
        if (!g[p]) continue;
        if (g[p] !== z[i] || dirs[p].some(([ex, ey]) => (ex === dx && ey === dy) || (ex === -dx && ey === -dy))) pass = false; else ueber++;
      }
      if (!pass || ueber > 2) continue;
      (ueber ? kreuzend : allein).push([x0, y0, dx, dy]);
    }
    const wahl = kreuzend.length && (rnd() < kreuz || !allein.length) ? kreuzend : allein;
    if (!wahl.length) return null;
    const [x0, y0, dx, dy] = wahl[Math.floor(rnd() * wahl.length)];
    for (let i = 0; i < z.length; i++) { const p = (y0 + dy * i) * n + x0 + dx * i; g[p] = z[i]; dirs[p].push([dx, dy]); }
    lagen.push([w, x0, y0, dx, dy]);
  }
  for (let p = 0; p < g.length; p++) if (!g[p]) g[p] = FUELL[Math.floor(rnd() * FUELL.length)];
  // kein Wort darf zweimal vorkommen
  const text = (x, y, dx, dy, l) => { let s = ''; for (let i = 0; i < l; i++) { const a = x + dx * i, b = y + dy * i; if (a < 0 || b < 0 || a >= n || b >= n) return null; s += g[b * n + a]; } return s; };
  for (const w of woerter) { const l = [...w].length; let k = 0; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (const [dx, dy] of RICHT.a) if (text(x, y, dx, dy, l) === w) k++; if (k !== 1) return null; }
  return { g: g.join(''), lagen };
}

const levels = [], zeilen = ['Nr | Thema | Größe | Wörter | Richtungen'];
BLOECKE.forEach(([n, von, bis, rk, text], b) => {
  const richt = [...rk.match(/rs|d|r|a/g)].flatMap(k => RICHT[k]);
  for (let i = 0; i < 10; i++) {
    const nr = b * 10 + i + 1, rnd = zufall(nr * 6151 + 7);
    const [thema, liste] = THEMEN[(nr * 7) % THEMEN.length];
    let anzahl = i === 9 ? bis : Math.round(von + (bis - von) * i / 8);
    let r = null;
    for (let t = 0; t < 1500 && !r; t++) {
      // kein Wort, das in einem anderen steckt (NACHT in MITTERNACHT), sonst käme es doppelt vor
      const steckt = (a, b) => b.includes(a) || b.includes([...a].reverse().join(''));
      const woerter = [];
      for (const w of mischen(liste.split(' ').filter(w => [...w].length <= n), rnd)) {
        if (woerter.length >= anzahl) break;
        if (!woerter.some(v => steckt(w, v) || steckt(v, w))) woerter.push(w);
      }
      if (woerter.length < anzahl) continue;
      r = legen(n, woerter, richt, rnd, Math.min(0.95, 0.5 + 0.03 * b));
    }
    while (!r && anzahl > von - 2) { anzahl--; for (let t = 0; t < 1500 && !r; t++) { const steckt = (a, b) => b.includes(a) || b.includes([...a].reverse().join('')); const woerter = []; for (const w of mischen(liste.split(' ').filter(w => [...w].length <= n), rnd)) { if (woerter.length >= anzahl) break; if (!woerter.some(v => steckt(w, v) || steckt(v, w))) woerter.push(w); } if (woerter.length === anzahl) r = legen(n, woerter, richt, rnd, Math.min(0.95, 0.5 + 0.03 * b)); } }
    if (!r) throw new Error('Kein Gitter für Level ' + nr);
    levels.push({ nr, n, thema, g: r.g, w: r.lagen, ...(i === 0 ? { neu: text } : {}) });
    zeilen.push([nr, thema, n, anzahl, rk].join(' | '));
  }
  console.log('Block', b + 1, 'fertig');
});
speichern('woerter', levels, zeilen.join('\n') + '\n');
