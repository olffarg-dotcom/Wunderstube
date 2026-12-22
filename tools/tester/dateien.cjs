/* Prüft, ob jede in Leveln und index.html genannte Bild-, Ton- und Programmdatei vorhanden ist (ohne Browser, etwa 2 s).
   node tools/tester/dateien.cjs */
const fs = require('fs'), path = require('path');
const wurzel = path.join(__dirname, '..', '..'); process.chdir(wurzel);
const fehlt = [], da = p => fs.existsSync(p) && fs.statSync(p).size > 0;
let gezaehlt = 0;
const pruefe = (datei, wo) => { gezaehlt++; if (!da(datei)) fehlt.push(`${datei} (${wo})`); };
const lies = p => JSON.parse(fs.readFileSync(p, 'utf8'));

const ordner = [['levels', 'nautilus']];
for (const b of fs.readdirSync('buecher')) if (b !== 'nautilus' && fs.existsSync(`buecher/${b}/levels`)) ordner.push([`buecher/${b}/levels`, b]);
for (const [o] of ordner) for (const f of fs.readdirSync(o).filter(f => f.endsWith('.json'))) {
  const bilder = new Set(JSON.stringify(lies(`${o}/${f}`)).match(/(?:bilder|buecher)\/[^"\\]+?\.(?:webp|png|svg|jpg)/g) || []);
  for (const b of bilder) { pruefe(b, f); if (b.endsWith('.webp')) pruefe(b.replace(/([^/]+)$/, 'klein/$1'), f + ', kleine Fassung'); }
}
for (const b of fs.readdirSync('buecher')) {
  const i = `buecher/${b}/hoerbuch/index.json`;
  if (fs.existsSync(i)) for (const n of Object.keys(lies(i))) if (/\.(m4a|mp3|ogg|opus)$/.test(n)) pruefe(`buecher/${b}/hoerbuch/${n}`, 'Hörbuch-Verzeichnis');
}
for (const m of fs.readFileSync('index.html', 'utf8').matchAll(/(?:src|href)="((?!https?:|#|data:|mailto:)[^"?]+)/g)) pruefe(m[1], 'index.html');
console.log(`${gezaehlt} Dateien geprüft, ${fehlt.length} fehlen`);
for (const f of fehlt.slice(0, 50)) console.log('- ' + f);
process.exitCode = fehlt.length ? 1 : 0;
