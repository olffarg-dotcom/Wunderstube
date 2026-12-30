// Baut die Buchpakete aus den Quellen (damit das Spiel auch per Doppelklick ohne Server läuft):
//   buecher/<id>/buch.json (Hand) + levels/*.json + buecher/<id>/hoertexte.json + erklaerung.json (Hand)  →
//   buecher/<id>/buch.js (Übersicht, klein) und buecher/<id>/kapitel/kNN.js (volle Level je Kapitel)
// Aufruf: node tools/bundle.mjs [--schnell]   (--schnell: nur bündeln, ohne Hörtexte, Original-Hörbuch und Handy-Bilder)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const schnell = process.argv.includes('--schnell');
const vorarbeit = (...a) => schnell ? '' : execFileSync(...a);

// Hörtexte zuerst auffrischen (schreibt buecher/nautilus/hoertexte.json; ohne Projektordner bleibt die Datei unverändert).
try { process.stdout.write(vorarbeit('python3', [join(root, 'tools', 'erzeugen', 'hoertexte.py')], { encoding: 'utf-8' })); }
catch (e) { console.log('Hörtexte übersprungen: ' + (e.stdout || e.message).trim()); }

// Original-Hörbuch-Texte (braucht die Buchtexte im Projektordner; sonst bleiben die Dateien unverändert)
try { process.stdout.write(vorarbeit('python3', [join(root, 'tools', 'erzeugen', 'original.py')], { encoding: 'utf-8' })); }
catch (e) { console.log('Original übersprungen: ' + (e.stdout || e.message).trim().split('\n').pop()); }
try { process.stdout.write(vorarbeit('python3', [join(root, 'tools', 'erzeugen', 'original_weitere.py')], { encoding: 'utf-8' })); }
catch (e) { console.log('Original (weitere Bücher) übersprungen: ' + (e.stdout || e.message).trim().split('\n').pop()); }

// Handy-Fassungen der Bilder (bilder/kapNN/klein/), falls Pillow da ist
try { process.stdout.write(vorarbeit('python3', [join(root, 'tools', 'bilder', 'klein.py')], { encoding: 'utf-8' })); }
catch (e) { console.log('Handy-Bilder übersprungen: ' + (e.stdout || e.message).trim()); }

// Felder für die Übersicht (alles andere nur in den Kapiteldateien)
const UEBERSICHT = ['id', 'kapitel', 'level', 'titel', 'kapitelTitel', 'bild', 'bildLoesung', 'logbuch', 'belohnung', 'sternzeit', 'buch'];
const kopf = '// AUTOMATISCH ERZEUGT von tools/bundle.mjs – nicht von Hand ändern\n';

for (const id of readdirSync(join(root, 'buecher'))) {
  const metaPfad = join(root, 'buecher', id, 'buch.json');
  if (!existsSync(metaPfad)) continue;
  const meta = JSON.parse(readFileSync(metaPfad, 'utf8'));
  const dir = join(root, meta.levelQuelle || join('buecher', id, 'levels'));
  const hPfad = join(root, 'buecher', id, 'hoertexte.json');
  const hoer = existsSync(hPfad) ? JSON.parse(readFileSync(hPfad, 'utf8')) : {};
  // Einordnung der Erklärungen (Feld „notiz“), von Hand: „noetig“ = zum Lösen nötig, „mehr“ = Zugabe
  const ePfad = join(root, 'buecher', id, 'erklaerung.json');
  const erkl = existsSync(ePfad) ? JSON.parse(readFileSync(ePfad, 'utf8')) : {};
  const levels = readdirSync(dir).filter(f => f.endsWith('.json')).sort()
    .map(f => { const l = JSON.parse(readFileSync(join(dir, f), 'utf8')); l.datei = f; if (hoer[l.id]) { const { szene, aufloesung } = hoer[l.id]; l.hoer = { szene, aufloesung }; } if (erkl[l.id]) l.erklaerung = erkl[l.id]; return l; });
  const offen = levels.filter(l => (l.schritte || []).some(s => s.notiz) && !['noetig', 'mehr'].includes(l.erklaerung)).map(l => l.id);
  if (offen.length) console.log(`⚠ ${id}: Erklärung nicht eingeordnet (buecher/${id}/erklaerung.json, „noetig“ oder „mehr“): ${offen.join(', ')}`);
  const kapitel = {};
  for (const l of levels) (kapitel[l.kapitel] = kapitel[l.kapitel] || []).push(l);
  const kdir = join(root, 'buecher', id, 'kapitel');
  rmSync(kdir, { recursive: true, force: true }); mkdirSync(kdir, { recursive: true });
  for (const [n, liste] of Object.entries(kapitel)) {
    const inhalt = kopf + `Buecher.kapitel(${JSON.stringify(id)}, ${n}, ` + JSON.stringify(liste) + ');\n';
    writeFileSync(join(kdir, `k${String(n).padStart(2, '0')}.js`), inhalt);
  }
  // Vertonte Spieltexte: buecher/<id>/hoerbuch/<levelId>_szene|aufloesung|notiz.(m4a|mp3|ogg) → buch.audio[id][teil] = Pfad
  const audio = {}, adir = join(root, 'buecher', id, 'hoerbuch');
  if (existsSync(adir)) for (const f of readdirSync(adir).sort()) {
    const m = f.match(/^(.+)_(szene|aufloesung|notiz\d*)\.(m4a|mp3|ogg|opus)$/); if (!m) continue;
    (audio[m[1]] = audio[m[1]] || {})[m[2]] = `buecher/${id}/hoerbuch/${f}`;
  }
  // Handy-Bilder nur einschalten, wenn es zu jedem WebP-Bild eine kleine Fassung gibt
  const webp = new Set(levels.flatMap(l => [l.bild, l.bildLoesung, ...(l.schritte || []).map(s => s.bild)]).filter(b => typeof b === 'string' && /^(bilder\/kap\d+|buecher\/[a-z0-9-]+\/bilder)\/[^/]+\.webp$/.test(b)));
  const bilderKlein = webp.size > 0 && [...webp].every(b => existsSync(join(root, b.replace(/\/([^/]+)$/, '/klein/$1'))));
  // Original-Hörbuch: Kapitelliste aus original/index.json (tools/erzeugen/original.py), vertonte Teile original/<teilId>.(m4a|mp3|…)
  const odir = join(root, 'buecher', id, 'original'), oPfad = join(odir, 'index.json');
  const original = existsSync(oPfad) ? JSON.parse(readFileSync(oPfad, 'utf8')) : null;
  const originalAudio = {};
  if (original) for (const f of readdirSync(odir)) { const m = f.match(/^(b\d+k\d+_\d+)\.(m4a|mp3|ogg|opus)$/); if (m) originalAudio[m[1]] = `buecher/${id}/original/${f}`; }
  // Personen- und Ortsregister (buecher/<id>/register.json, von Hand): erstes Level, in dem ein Suchwort vorkommt → „ab“;
  // erste Stelle im Original-Hörbuch („sucheOriginal“, sonst „suche“) → „hoer“: [Teil, Zeichen]
  const rPfad = join(root, 'buecher', id, 'register.json');
  const originalTeile = (original || []).flatMap(k => {
    const s = readFileSync(join(odir, k.id + '.js'), 'utf8'); return JSON.parse(s.slice(s.indexOf(', {') + 2, s.lastIndexOf(')'))).teile;
  });
  const register = existsSync(rPfad) ? JSON.parse(readFileSync(rPfad, 'utf8')).map(e => {
    const w = e.werk && (meta.werke || []).find(x => x.id === e.werk); // nur in den Kapiteln dieses Werks suchen
    const finde = suche => levels.find(x => { if (w && (x.kapitel < w.kapitel[0] || x.kapitel > w.kapitel[1])) return false; const t = JSON.stringify(x); return suche.some(s => t.includes(s)); });
    const l = finde(e.suche);
    if (!l) console.log(`Register ${id}: „${e.name}“ kommt in keinem Level vor`);
    let hoer = null;
    for (const t of originalTeile) {
      if (w && w.original && !t.id.startsWith(w.original)) continue;
      const st = (e.sucheOriginal || e.suche).map(s => t.text.indexOf(s)).filter(n => n >= 0);
      if (st.length) { hoer = [t.id, Math.min(...st)]; break; }
    }
    if (originalTeile.length && !hoer) console.log(`Register ${id}: „${e.name}“ kommt im Original-Hörbuch nicht vor (sucheOriginal ergänzen)`);
    // „zuerst“: kürzere Beschreibung (evtl. ohne Namen) für die Level vor der eigentlichen Vorstellung → „frueh“
    const f = e.zuerst && finde(e.zuerst.suche);
    if (e.zuerst && (!f || !l || levels.indexOf(f) >= levels.indexOf(l))) console.log(`Register ${id}: „zuerst“ von „${e.name}“ liegt nicht vor der Vorstellung`);
    const frueh = f ? Object.assign({ ab: f.id, text: e.zuerst.text }, e.zuerst.name ? { name: e.zuerst.name } : {}) : null;
    return l || hoer ? Object.assign({ name: e.name, art: e.art, text: e.text }, l ? { ab: l.id } : {}, frueh ? { frueh } : {}, hoer ? { hoer } : {}) : null;
  }).filter(Boolean) : null;
  // Buch zum Lesen: Kapitelliste aus lesen/index.json (tools/erzeugen/lesetext.py), fertige Bücher lesen/<werk>.pdf|.epub
  // (tools/lesen/buecher_bauen.py) mit ihrer Größe in Bytes; ohne Dateien bleibt nur das Lesen in der App
  const ldir = join(root, 'buecher', id, 'lesen'), lPfad = join(ldir, 'index.json'), dateien = {};
  if (existsSync(lPfad)) for (const f of readdirSync(ldir).sort()) { const m = f.match(/^([a-z0-9-]+)\.(pdf|epub)$/); if (m) (dateien[m[1]] = dateien[m[1]] || {})[m[2]] = statSync(join(ldir, f)).size; }
  const lesen = existsSync(lPfad) ? { kapitel: JSON.parse(readFileSync(lPfad, 'utf8')), dateien } : null;
  const buch = Object.assign({}, meta, register ? { register } : {}, {
    audio, bilderKlein, original, originalAudio, ...(lesen ? { lesen } : {}),
    levels: levels.map(l => Object.fromEntries(UEBERSICHT.filter(k => l[k] != null).map(k => [k, l[k]])))
  });
  delete buch.levelQuelle;
  writeFileSync(join(root, 'buecher', id, 'buch.js'), kopf + 'Buecher.buch(' + JSON.stringify(buch) + ');\n');
  // Größe jeder ladbaren Datei in Bytes (für Einstellungen → Speicherplatz, js/speicher.js): buecher/<id>/groessen.json
  const originalTexte = (original || []).map(k => `buecher/${id}/original/${k.id}.js`);
  const ladbar = [...Object.keys(kapitel).map(n => `buecher/${id}/kapitel/k${String(n).padStart(2, '0')}.js`),
    ...[...webp].flatMap(b => [b, b.replace(/\/([^/]+)$/, '/klein/$1')]),
    ...Object.values(audio).flatMap(a => Object.values(a)), ...Object.values(originalAudio), ...originalTexte,
    ...(lesen ? lesen.kapitel.map(k => `buecher/${id}/lesen/${k.id}.js`) : [])].filter(f => existsSync(join(root, f))).sort();
  writeFileSync(join(root, 'buecher', id, 'groessen.json'), JSON.stringify(Object.fromEntries(ladbar.map(f => [f, statSync(join(root, f)).size]))) + '\n');
  console.log(`${id}: ${levels.length} Level in ${Object.keys(kapitel).length} Kapiteln gebündelt`);
}

// Bilderliste für bilder.html auffrischen (liest bildprompts-*.md aus dem Projektordner, falls vorhanden).
const { bilderliste } = await import('./bilderliste.mjs');
bilderliste();

// Ist alles Gesprochene aktuell vertont? (Das Spiel hat keine Gerätestimme mehr.) Lücken: tools/hoerfassung/vertonen.py vertonen
try { process.stdout.write(execFileSync('node', [join(root, 'tools', 'hoerfassung', 'spieltexte.cjs')], { encoding: 'utf-8', stdio: 'pipe' })); }
catch (e) { console.log('Texte über das Spiel nicht aufgefrischt: ' + (e.stderr || e.message).trim().split('\n')[0]); }
try { process.stdout.write('Aufnahmen:\n' + execFileSync('python3', [join(root, 'tools', 'hoerfassung', 'vertonen.py'), 'pruefen'], { encoding: 'utf-8' })); }
catch (e) { console.log((e.stdout || e.message).trim() + '\n⚠ Es fehlen Aufnahmen oder sie sind veraltet, siehe oben.'); }

// Versionsnummer (js/version.js) wird NICHT hier erzeugt: sonst steht sie in jedem PR und erzeugt Merge-Konflikte.
// Sie wird beim Veröffentlichen auf main gesetzt (.github/workflows/version.yml, tools/version-stempeln.mjs).
