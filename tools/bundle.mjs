// Fasst alle levels/*.json zu js/levels.js zusammen (damit das Spiel auch per Doppelklick ohne Server läuft).
// Aufruf: node tools/bundle.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'levels');
const levels = readdirSync(dir).filter(f => f.endsWith('.json')).sort()
  .map(f => { const l = JSON.parse(readFileSync(join(dir, f), 'utf8')); l.datei = f; return l; });
writeFileSync(join(root, 'js', 'levels.js'),
  '// AUTOMATISCH ERZEUGT aus levels/*.json – nicht von Hand ändern (node tools/bundle.mjs)\nwindow.LEVELS = ' +
  JSON.stringify(levels, null, 1) + ';\n');
console.log(levels.length + ' Level gebündelt: ' + levels.map(l => l.id).join(', '));
// Danach die Bilderliste für bilder.html auffrischen (liest bildprompts-*.md aus dem Projektordner, falls vorhanden).
const { bilderliste } = await import('./bilderliste.mjs');
bilderliste();
// Hörtexte für den Hörbuch-Modus (js/hoertexte.js); ohne Projektordner bleibt die Datei unverändert.
try { const { execFileSync } = await import('node:child_process');
  process.stdout.write(execFileSync('python3', [join(root, 'tools', 'erzeugen', 'hoertexte.py')], { encoding: 'utf-8' }));
} catch (e) { console.log('Hörtexte übersprungen: ' + (e.stdout || e.message).trim()); }
