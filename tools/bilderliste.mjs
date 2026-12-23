// Erzeugt js/bilderliste.js für bilder.html: alle Bild-Prompts aus den Prompt-Dokumenten
// und welche Bilder schon im Spiel liegen.
// Aufruf: node tools/bilderliste.mjs [Ordner …] [--lokal namen.txt]
//   Ordner: wo die Prompt-Dokumente liegen. Ohne Angabe: ../../entwuerfe und ../../knowledge/claude
//           (Projektordner, falls das Spiel unter spiel/app liegt). Gelesen werden bildprompts-*.md und bildstil-v*.md.
//   --lokal: Textdatei mit Dateinamen (eine je Zeile), die schon als Original vorliegen (z. B. C:\Claude\spiel\Bilder).
// Läuft auch automatisch am Ende von tools/bundle.mjs.
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const NAME = /\b((?:k\d\d_\d\d[a-z]?|(?:gk|br|ms|ct|fa|du|in)_\d\d[a-z]?|s\d_\d\d[a-z]?|ss\d\d_\d\d[a-z]?|zm\d\d_\d\d[a-z]?|ts\d\d_\d\d[a-z]?|rc\d\d_\d\d[a-z]?|sv\d\d_\d\d[a-z]?|je\d\d_\d\d[a-z]?|zp\d\d_\d\d[a-z]?|(?:sh|sn|fr|dr|hb|wh|aw|sw)\d\d_\d\d[a-z]?|ref)_[a-z0-9-]+|ref_[a-z0-9_-]+)\.(?:png|jpe?g|webp)\b/i;
// Poe-Band: Kapitelnummern 100 (Referenzen), 101 Goldkäfer, 102 Brief, 103 Maelström; Bilder unter buecher/poe/bilder/.
const POE = { gk: 101, br: 102, ms: 103 };
// Lovecraft-Band: 500 (Referenzen), 501 Cthulhu, 502 Farbe, 503 Dunwich, 504 Innsmouth (Namen ct_/fa_/du_/in_NN_…); Bilder unter buecher/lovecraft/bilder/.
const LOVECRAFT = { ct: 501, fa: 502, du: 503, in: 504 };
// Jane Eyre: 800 (Referenzen), 801–814 Kapitel 1–14 (Namen jeNN_MM_…); Bilder unter buecher/jane-eyre/bilder/.
// Auf zwei Planeten: 1000 (Referenzen), 1001–1014 Kapitel 1–14 (Namen zpNN_MM_…); Bilder unter buecher/auf-zwei-planeten/bilder/.
// Ab Sherlock Holmes je Buch eine Zeile: Vorsilbe der Bildnamen (shNN_MM_…), Hunderter (1100 Referenzen, 1101 Kapitel 1 …), Ordner, Kennwort in der Quelle.
const WEITERE = [
  { vor: 'sh', ab: 1100, id: 'sherlock-holmes', wort: /sherlock/i },
  { vor: 'sw', ab: 1200, id: 'seewolf', wort: /seewolf/i },
  { vor: 'aw', ab: 1300, id: 'alice', wort: /alice/i },
  { vor: 'wh', ab: 1400, id: 'sturmhoehe', wort: /sturmh(ö|oe)he/i },
  { vor: 'hb', ab: 1500, id: 'hund-der-baskervilles', wort: /baskerville/i },
  { vor: 'dr', ab: 1600, id: 'dracula', wort: /dracula/i },
  { vor: 'fr', ab: 1700, id: 'frankenstein', wort: /frankenstein/i },
  { vor: 'sn', ab: 1800, id: 'sinn-und-sinnlichkeit', wort: /sinn/i }
];
const weiteres = b => WEITERE.find(w => b.name.startsWith('ref_') ? w.wort.test(b.quelle) : new RegExp('^' + w.vor + '\\d\\d_').test(b.name));
// Stolz und Vorurteil: 900 (Referenzen), 901–912 Kapitel 1–12 (Namen svNN_MM_…); Bilder unter buecher/stolz-und-vorurteil/bilder/.
// Robinson Crusoe: 700 (Referenzen), 701–712 Kapitel 1–12 (Namen rcNN_MM_…); Bilder unter buecher/robinson/bilder/.
// Tom Sawyer: 600 (Referenzen), 601–610 Kapitel 1–10 (Namen tsNN_MM_…); Bilder unter buecher/tom-sawyer/bilder/.
// Zeitmaschine: 400 (Referenzen), 401–407 Kapitel 1–7 (Namen zmNN_MM_…); Bilder unter buecher/zeitmaschine/bilder/.
// Silbersee: 300 (Referenzen), 301–316 Kapitel 1–16 (Namen ssNN_MM_…); Bilder unter buecher/silbersee/bilder/.
// Schatzinsel: 200 (Referenzen), 201–206 Teil I–VI (Namen sN_MM_…); Bilder unter buecher/schatzinsel/bilder/.
const kapitelVon = b => weiteres(b) ? weiteres(b).ab + (b.name.startsWith('ref_') ? 0 : +b.name.slice(2, 4)) : b.name.startsWith('ref_') ? (/poe/i.test(b.quelle) ? 100 : /schatzinsel/i.test(b.quelle) ? 200 : /silbersee/i.test(b.quelle) ? 300 : /zeitmaschine/i.test(b.quelle) ? 400 : /lovecraft/i.test(b.quelle) ? 500 : /tom sawyer/i.test(b.quelle) ? 600 : /robinson/i.test(b.quelle) ? 700 : /jane eyre/i.test(b.quelle) ? 800 : /stolz/i.test(b.quelle) ? 900 : /zwei planeten/i.test(b.quelle) ? 1000 : 0)
  : POE[b.name.slice(0, 2)] || LOVECRAFT[b.name.slice(0, 2)] || (/^zp\d\d_/.test(b.name) ? 1000 + +b.name.slice(2, 4) : /^je\d\d_/.test(b.name) ? 800 + +b.name.slice(2, 4) : /^sv\d\d_/.test(b.name) ? 900 + +b.name.slice(2, 4) : /^rc\d\d_/.test(b.name) ? 700 + +b.name.slice(2, 4) : /^ts\d\d_/.test(b.name) ? 600 + +b.name.slice(2, 4) : /^ss\d\d_/.test(b.name) ? 300 + +b.name.slice(2, 4) : /^zm\d\d_/.test(b.name) ? 400 + +b.name.slice(2, 4) : /^s\d_/.test(b.name) ? 200 + +b.name[1] : +b.name.slice(1, 3));
const ordnerVon = k => k >= 1100 ? 'buecher/' + WEITERE.find(w => w.ab === Math.floor(k / 100) * 100).id + '/bilder/' : k >= 1000 ? 'buecher/auf-zwei-planeten/bilder/' : k >= 900 ? 'buecher/stolz-und-vorurteil/bilder/' : k >= 800 ? 'buecher/jane-eyre/bilder/' : k >= 700 ? 'buecher/robinson/bilder/' : k >= 600 ? 'buecher/tom-sawyer/bilder/' : k >= 500 ? 'buecher/lovecraft/bilder/' : k >= 400 ? 'buecher/zeitmaschine/bilder/' : k >= 300 ? 'buecher/silbersee/bilder/' : k >= 200 ? 'buecher/schatzinsel/bilder/' : k >= 100 ? 'buecher/poe/bilder/' : 'bilder/kap' + String(k).padStart(2, '0') + '/';

function dokumente(ordner) {
  const liste = [];
  for (const o of ordner) {
    if (!existsSync(o)) continue;
    const dateien = readdirSync(o).filter(f => /^bildprompts-.*\.md$/i.test(f)).sort();
    // vom Bildstil nur die neueste Fassung (dort steht z. B. der Prompt für ref_lieutenant)
    const stil = readdirSync(o).filter(f => /^bildstil-v[\d.]+\.md$/i.test(f))
      .sort((a, b) => a.localeCompare(b, 'de', { numeric: true })).pop();
    if (stil) dateien.push(stil);
    for (const f of dateien) liste.push(join(o, f));
  }
  return liste;
}

function lesen(pfad) {
  const zeilen = readFileSync(pfad, 'utf8').split(/\r?\n/);
  const stand = (zeilen.find(z => /^Stand:/.test(z)) || '').replace(/^Stand:\s*/, '').split('·')[0].trim();
  const bilder = [];
  let kopf = null, abschnitt = '';
  for (let i = 0; i < zeilen.length; i++) {
    const z = zeilen[i];
    if (/^##\s/.test(z)) { abschnitt = z.replace(/^##\s*/, ''); kopf = null; continue; }
    const m = z.match(NAME);
    if (m && (/^###\s/.test(z) || /^Dateiname:/i.test(z))) {
      kopf = { name: m[1].toLowerCase(), info: z.replace(/^###\s*|^Dateiname:\s*/i, '').replace(/`/g, '').replace(m[0], '').replace(/^\s*[·–-]\s*/, '').trim(), notiz: [] };
      continue;
    }
    if (/^###\s/.test(z)) { kopf = null; continue; }
    if (!kopf) continue;
    if (/^```/.test(z)) {
      const text = [];
      for (i++; i < zeilen.length && !/^```/.test(zeilen[i]); i++) text.push(zeilen[i]);
      bilder.push({ name: kopf.name, info: kopf.info, notiz: kopf.notiz.join(' ').trim(), prompt: text.join('\n').trim(),
                    quelle: basename(pfad), stand, abschnitt });
      kopf = null;
    } else if (z.trim()) kopf.notiz.push(z.trim());
  }
  return bilder;
}

function art(name) {
  if (name.startsWith('ref_')) return 'Referenz';
  return /^(k\d\d|gk|br|ms|ct|fa|du|in|s\d|ss\d\d|zm\d\d)_\d\db_/.test(name) ? 'Lösung' : 'Szene';
}

function imSpiel() {
  const da = new Set();
  const lauf = d => { for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) lauf(p);
    else if (/\.(webp|png|jpe?g)$/i.test(f)) da.add(f.replace(/\.[^.]+$/, '').toLowerCase());
  } };
  lauf(join(root, 'bilder'));
  for (const b of readdirSync(join(root, 'buecher'))) if (existsSync(join(root, 'buecher', b, 'bilder'))) lauf(join(root, 'buecher', b, 'bilder'));
  return da;
}

export function bilderliste(args = []) {
  let lokalDatei = null; const ordner = [];
  for (let i = 0; i < args.length; i++) args[i] === '--lokal' ? (lokalDatei = args[++i]) : ordner.push(args[i]);
  if (!ordner.length) ordner.push(join(root, '..', '..', 'knowledge', 'claude'), join(root, '..', '..', 'entwuerfe'));
  // Repo-Klon außerhalb des Projektordners: dann die festen Projektpfade versuchen.
  if (!args.length && !dokumente(ordner).length) ordner.splice(0, 2, '/mnt/project-files/knowledge/claude', ...(existsSync('/mnt/project-files/buecher') ? readdirSync('/mnt/project-files/buecher').map(b => join('/mnt/project-files/buecher', b, 'texte')) : []));
  const dateien = dokumente(ordner);
  if (!dateien.length) { console.log('Bilderliste: keine Prompt-Dokumente gefunden in ' + ordner.join(', ') + ' – js/bilderliste.js bleibt unverändert.'); return null; }

  // Gleicher Dateiname in mehreren Dokumenten: bildprompts-* vor bildstil, freigegebene (knowledge) vor Entwürfen.
  const rang = p => (/bildstil-/i.test(p) ? 10 : 0) + (/entwuerfe/i.test(p) ? 1 : 0);
  const alle = new Map();
  for (const p of dateien.sort((a, b) => rang(a) - rang(b))) for (const b of lesen(p)) if (!alle.has(b.name)) alle.set(b.name, b);

  const spiel = imSpiel();
  const lokal = new Set();
  if (lokalDatei && existsSync(lokalDatei)) for (const z of readFileSync(lokalDatei, 'utf8').split(/\r?\n/))
    if (z.trim()) lokal.add(basename(z.trim().replace(/\\/g, '/')).replace(/\.[^.]+$/, '').toLowerCase());

  const liste = [...alle.values()].map(b => ({
    ...b, art: art(b.name),
    kapitel: kapitelVon(b), ordner: ordnerVon(kapitelVon(b)),
    status: spiel.has(b.name) ? 'spiel' : lokal.has(b.name) ? 'lokal' : 'fehlt'
  })).sort((a, b) => a.kapitel - b.kapitel || (a.art === 'Lösung') - (b.art === 'Lösung') || a.name.localeCompare(b.name));

  writeFileSync(join(root, 'js', 'bilderliste.js'),
    '// AUTOMATISCH ERZEUGT von tools/bilderliste.mjs – nicht von Hand ändern\n' +
    'window.BILDERLISTE = ' + JSON.stringify({ erzeugt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      quellen: dateien.map(p => basename(p)), bilder: liste }, null, 1) + ';\n');
  const z = s => liste.filter(b => b.status === s).length;
  console.log(`Bilderliste: ${liste.length} Prompts aus ${dateien.length} Dokumenten – fehlen ${z('fehlt')}, Original da ${z('lokal')}, im Spiel ${z('spiel')}.`);
  return liste;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) bilderliste(process.argv.slice(2));
