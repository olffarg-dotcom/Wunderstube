// Texte zum Korrekturlesen. Ohne Browser.
// 1. Lesefassung je Kapitel, in der Reihenfolge, in der der Spieler sie sieht (Szene → Aufgabe mit richtiger Lösung → Tipps → Auflösung → Logbuch).
//    Trennlinie „— ab hier gelöst —“: Alles zum Lösen Nötige muss darüber stehen.
// 2. Liste aller Wörter, die das deutsche Wörterbuch nicht kennt (hunspell, Paket hunspell-de-de), und formale Auffälligkeiten.
// Aufruf: node tools/tester/texte.cjs [--buch=Paket,…] [--aus=Ordner] [--ohne-worte]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..', '..'), arg = (n, s) => { const a = process.argv.find(x => x.startsWith(`--${n}=`)); return a ? a.slice(n.length + 3) : process.argv.includes('--' + n) ? true : s; };
const aus = arg('aus', '/tmp/spieltest/texte'), nur = arg('buch') ? arg('buch').split(',') : null; fs.mkdirSync(aus, { recursive: true });
const NICHT = new Set(['mechanik', 'bild', 'bildLoesung', 'id', 'ort', 'x', 'y', 'typ', 'sym', 'symbol', 'icon', 'bilder', 'datei', 'art', 'sprung']);
const kurz = v => typeof v === 'string' ? v : Array.isArray(v) ? (v.every(x => typeof x !== 'object' || x === null) ? v.join(' | ') : v.map(kurz).join('\n    · ')) : v && typeof v === 'object' ? Object.entries(v).filter(([k, w]) => !NICHT.has(k) && w != null && w !== '').map(([k, w]) => `${k}: ${kurz(w)}`).join('; ') : String(v);
// Level so lesen, wie das Spiel sie lädt (fertige Kapiteldateien)
function levels(paket) {
  const vm = require('vm'), l = [], d = path.join(ROOT, 'buecher', paket, 'kapitel'), c = vm.createContext({}); c.window = c; c.Buecher = { kapitel: (id, nr, ls) => l.push(...ls) };
  for (const f of fs.readdirSync(d).filter(f => f.endsWith('.js')).sort()) vm.runInContext(fs.readFileSync(path.join(d, f), 'utf8'), c);
  return JSON.parse(JSON.stringify(l)).sort((a, b) => a.id.localeCompare(b.id)).map(({ hoer, ...r }) => r);
}
const worte = new Map(), form = [];
const FORM = [[/(?<!\p{L})(\p{L}{2,}) \1(?!\p{L})/iu, 'Wort doppelt', /\b(die die|der der|das das|sie sie|ihr ihr|ihnen ihnen|den den|dem dem|was was|bis bis)\b/i], [/(?<![\d)?;]|Fuß|min| m| t) [,.;:!?](?!\.)/, 'Leerzeichen vor Satzzeichen'], [/[,;:][\p{L}]/u, 'Leerzeichen fehlt', /\d[,:]\d/], [/[a-zäöüß][.!?][A-ZÄÖÜ]/, 'Leerzeichen nach Satzende fehlt'], [/ {2,}/, 'Leerzeichen doppelt'], [/"|''/, 'gerade Anführungszeichen'], [/\.\.(?!\.)(?<!\.\.\.)/, 'zwei Punkte'], [/ - /, 'Bindestrich statt Gedankenstrich']];
function pruefe(t, wo) {
  for (const [r, name, ausser] of FORM) { const m = r.exec(t); if (m && !(ausser && ausser.test(m[0]))) form.push(`${wo}: ${name}: …${t.slice(Math.max(0, m.index - 25), m.index + 25).replace(/\n/g, ' ')}…`); }
  const z = c => t.split(c).length - 1; if (z('„') !== z('“')) form.push(`${wo}: Anführungszeichen nicht paarig (${z('„')}/${z('“')}): ${t.slice(0, 60)}`); if (z('(') !== z(')')) form.push(`${wo}: Klammern nicht paarig: ${t.slice(0, 60)}`); if (z('»') !== z('«')) form.push(`${wo}: » « nicht paarig: ${t.slice(0, 60)}`);
  for (const w of t.replace(/\u00ad/g, '').match(/\p{L}[\p{L}’'-]*\p{L}/gu) || []) { if (!worte.has(w)) worte.set(w, new Set()); worte.get(w).add(wo); }
}
const alleTexte = (v, wo, k) => { if (typeof v === 'string') { if (!NICHT.has(k) && !/^[\w./-]+$/.test(v)) pruefe(v, wo); else if (!NICHT.has(k) && /^\p{L}+$/u.test(v)) pruefe(v, wo); } else if (v && typeof v === 'object') for (const [q, w] of Object.entries(v)) alleTexte(w, wo, Array.isArray(v) ? k : q); };
for (const b of fs.readdirSync(path.join(ROOT, 'buecher'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)) {
  if (nur && !nur.includes(b)) continue; const kap = {};
  for (const l of levels(b)) {
    const z = [`## ${l.id} „${l.titel}“`, `SZENE: ${l.szene}`];
    for (const s of l.schritte) z.push(`[${s.mechanik}] ${Object.entries(s).filter(([k, v]) => !NICHT.has(k) && !['notiz', 'tipps', 'erklaerung'].includes(k) && v != null).map(([k, v]) => `${k}: ${kurz(v)}`).join('\n  ')}`, s.notiz ? `  NOTIZ: ${s.notiz}` : '', s.tipps ? `  TIPPS: ${s.tipps.join(' || ')}` : '');
    z.push('— ab hier gelöst —', `AUFLÖSUNG: ${l.aufloesung}`, l.logbuch ? `LOGBUCH ${l.logbuch.titel}: ${l.logbuch.text}` : '', l.belohnung ? `BELOHNUNG: ${['gegenstand', 'titel'].map(k => l.belohnung[k]).filter(Boolean).join(' / ')}` : '');
    (kap[l.kapitel] = kap[l.kapitel] || []).push(z.filter(Boolean).join('\n')); alleTexte(l, l.id);
  }
  for (const [k, z] of Object.entries(kap)) fs.writeFileSync(path.join(aus, `${b}-k${String(k).padStart(2, '0')}.md`), z.join('\n\n') + '\n');
}
if (!nur) { // Texte außerhalb der Bücher: Programmtexte, Begriffe, Autoren, Personen & Orte, Klappentexte
  const liste = [...fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js') && !/version|bilderliste|spieltexte-audio/.test(f)).map(f => 'js/' + f), ...['mech', 'zeitvertreib'].flatMap(o => fs.readdirSync(path.join(ROOT, 'js', o)).filter(f => f.endsWith('.js')).map(f => `js/${o}/${f}`)), 'buecher/autoren.js'];
  const z = []; for (const f of liste) { const q = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\s*\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, ''); z.push('=== ' + f); for (const m of q.matchAll(/'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g)) { const t = (m[1] ?? m[2]).replace(/\$\{[^}]*\}/g, '…'); if (/[a-zäöüß]{3,}[ ,.–][\s\S]*[a-zäöüß]/i.test(t) && !/[<>{};]|=>|\bpx\b|^[a-z -]+$|\.(js|webp|css)/.test(t)) { z.push(t); pruefe(t, f); } } }
  for (const b of fs.readdirSync(path.join(ROOT, 'buecher'))) for (const n of ['buch.json', 'register.json']) { const p = path.join(ROOT, 'buecher', b, n); if (!fs.existsSync(p)) continue; const j = JSON.parse(fs.readFileSync(p, 'utf8')); const t = n === 'buch.json' ? { titel: j.titel, werke: (j.werke || []).map(w => ({ titel: w.titel, klappentext: w.klappentext, gattung: w.gattung })), quelleText: j.quelleText, raenge: j.raenge } : j; z.push(`=== ${b}/${n}`, JSON.stringify(t, null, 1)); alleTexte(t, `${b}/${n}`); }
  fs.writeFileSync(path.join(aus, '_ausserhalb.md'), z.join('\n'));
}
let unbekannt = []; if (!arg('ohne-worte')) { try { const w = [...worte.keys()]; const r = execFileSync('hunspell', ['-d', 'de_DE', '-l', '-i', 'utf-8'], { input: w.join('\n'), maxBuffer: 1e8 }).toString().split('\n').filter(Boolean); const roh = new Set(r); unbekannt = w.filter(x => roh.has(x)).map(x => [x, [...worte.get(x)]]).sort((a, b) => a[1].length - b[1].length || a[0].localeCompare(b[0], 'de')); } catch (e) { console.log('hunspell fehlt:', e.message.slice(0, 80)); } }
fs.writeFileSync(path.join(aus, '_worte.txt'), unbekannt.map(([w, o]) => `${w}\t${o.length}\t${o.slice(0, 3).join(' ')}`).join('\n')); fs.writeFileSync(path.join(aus, '_form.txt'), form.join('\n'));
console.log(`${worte.size} verschiedene Wörter, ${unbekannt.length} unbekannt, ${form.length} formale Auffälligkeiten → ${aus}`);
