// Setzt js/version.js auf Datum, Uhrzeit (deutsche Zeit) und Kurz-Hash. Läuft nur beim Veröffentlichen auf main.
import { writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
const t = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
  .formatToParts(new Date()).reduce((o, x) => (o[x.type] = x.value, o), {});
let h = ''; try { h = '-' + execSync('git rev-parse --short HEAD').toString().trim(); } catch (e) { /* ohne git */ }
const v = `${t.year}.${t.month}.${t.day}-${t.hour}${t.minute}${h}`;
writeFileSync(new URL('../js/version.js', import.meta.url), `// beim Veröffentlichen von tools/version-stempeln.mjs gesetzt (im PR bleibt 'Entwurf')\nwindow.SPIEL_VERSION = '${v}';\n`);
console.log('Version:', v);
