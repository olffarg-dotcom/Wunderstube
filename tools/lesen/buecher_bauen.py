#!/usr/bin/env python3
"""Baut aus der Lesefassung (buecher/<paket>/lesen/, siehe tools/erzeugen/lesetext.py) je Werk ein Buch als PDF und ePub.

Aufruf: python3 tools/lesen/buecher_bauen.py AUSGABEORDNER [werk …]
Braucht: pip install typst pillow. Bilder werden als JPEG so verkleinert, dass jede Datei unter GRENZE bleibt
(Cloudflare Pages liefert höchstens 25 MiB je Datei aus)."""
import html, io, json, os, re, sys, tempfile, uuid, zipfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

HIER = os.path.dirname(os.path.abspath(__file__)); APP = os.path.abspath(os.path.join(HIER, '..', '..'))
AN, AUS = '\ue000', '\ue001'
BUDGET, GRENZE = 17_000_000, 24_000_000  # Bilder je Buch, Höchstgröße je Datei (Bytes)
STUFEN = [(756, 78), (756, 70), (680, 70), (640, 66), (600, 64), (560, 62), (540, 58), (520, 54), (480, 50)]  # Breite, JPEG-Güte
KI_NEU = 'Vollständige neue Übersetzung aus dem Englischen, 2026 mit künstlicher Intelligenz (Claude) erstellt.'
QUELLE = {  # Angaben zum Buchtext, wo der Satz aus buch.json nur für das Spiel gilt
    'dracula': f'„Dracula“ (1897) von Bram Stoker. {KI_NEU}',
    'frankenstein': f'„Frankenstein oder Der moderne Prometheus“ (1818, Fassung von 1831) von Mary Shelley. {KI_NEU}',
    'hund-der-baskervilles': f'„The Hound of the Baskervilles“ (1902) von Arthur Conan Doyle. {KI_NEU}',
    'sinn-und-sinnlichkeit': f'„Sense and Sensibility“ (1811) von Jane Austen. {KI_NEU}',
    'lovecraft': 'Vollständige eigene Übersetzung der englischen Erstdrucke, 2026 mit künstlicher Intelligenz erstellt (Claude) und geprüft (Google Gemini).',
    'blindsicht': '„Blindsight“ © 2006 Peter Watts, veröffentlicht unter der Lizenz Creative Commons Namensnennung – Nicht kommerziell – Weitergabe unter gleichen Bedingungen 3.0 (CC BY-NC-SA 3.0). Vollständige deutsche Übersetzung, 2026 mit künstlicher Intelligenz erstellt (Claude) und geprüft (Google Gemini). Peter Watts hat sie weder geprüft noch gebilligt.',
}
NC4 = 'CC BY-NC-SA 4.0, https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de'
BEDINGUNGEN = 'Du darfst dieses Buch weitergeben und bearbeiten, wenn du die Wunderstube als Quelle nennst, kein Geld damit verdienst und Bearbeitungen unter dieselbe Lizenz stellst.'
UEBERSETZT = {'lovecraft', 'stolz-und-vorurteil', 'hund-der-baskervilles', 'dracula', 'frankenstein', 'sinn-und-sinnlichkeit'}  # Übersetzung der Wunderstube
def lizenz(paket):  # Florian 24.12.2026: wie bei Blindsicht, jeder darf es nutzen, aber kein Geld damit verdienen
    if paket in LIZENZ: return LIZENZ[paket]
    frei = 'Das Original ist gemeinfrei, seine Nutzung bleibt frei.' if paket in UEBERSETZT else 'Der alte Buchtext selbst ist gemeinfrei, seine Nutzung bleibt frei.'
    was = 'Übersetzung, Bilder, Ergänzungen und Gestaltung' if paket in UEBERSETZT else 'Bilder, Ergänzungen und Gestaltung'
    return [f'Lizenz für {was}, soweit daran Rechte bestehen: {NC4}. {BEDINGUNGEN} {frei}']


LIZENZ = {
    'blindsicht': ['Diese Ausgabe ist eine Bearbeitung und steht mit Text und Bildern unter derselben Lizenz: CC BY-NC-SA 3.0, https://creativecommons.org/licenses/by-nc-sa/3.0/deed.de. Du darfst sie weitergeben und bearbeiten, wenn du Peter Watts und die Wunderstube nennst, kein Geld damit verdienst und dieselbe Lizenz verwendest.', 'Original: https://www.rifters.com/real/Blindsight.htm'],
    'auf-zwei-planeten': ['Abschrift: Deutsches Textarchiv, https://www.deutschestextarchiv.de, Lizenz CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.de). Der hier angeglichene Text steht unter derselben Lizenz.',
                          f'Lizenz für Bilder, Personenverzeichnis und Gestaltung, soweit daran Rechte bestehen: {NC4}. Du darfst sie weitergeben und bearbeiten, wenn du die Wunderstube als Quelle nennst, kein Geld damit verdienst und Bearbeitungen unter dieselbe Lizenz stellst.'],
}
FARBEN = {'nautilus': '#1f5c66', 'poe': '#6b4a1e', 'silbersee': '#8a4a22', 'lovecraft': '#2f5a4a', 'blindsicht': '#2c4a78', 'dracula': '#7d1f24', 'jane-eyre': '#5d3a5e', 'alice': '#2f6b8a'}


UMSCHLAG = {'schatzinsel': 's2_06b_land.webp'}  # sonst das erste Bild des Buches


def lies(*teile): return json.load(open(os.path.join(APP, *teile), encoding='utf-8'))


def werke():
    for paket in sorted(os.listdir(os.path.join(APP, 'buecher'))):
        if not os.path.exists(os.path.join(APP, 'buecher', paket, 'lesen', 'index.json')): continue
        b = lies('buecher', paket, 'buch.json')
        for w in b.get('werke') or [{'id': paket, 'original': ''}]:
            yield paket, b, w


def kapitel_laden(paket, praefix):
    ordner = os.path.join(APP, 'buecher', paket, 'lesen')
    for k in lies('buecher', paket, 'lesen', 'index.json'):
        if k['id'].startswith(praefix):
            s = open(os.path.join(ordner, k['id'] + '.js'), encoding='utf-8').read(); k = json.loads(s[s.index('{'):s.rindex(')')])
            k['abs'] = [['p', a] if isinstance(a, str) else a for a in k['abs']]; yield k


def bildtitel(b, paket):
    aus, ordner = {}, os.path.join(APP, b.get('levelQuelle') or f'buecher/{paket}/levels')
    for f in sorted(os.listdir(ordner)):
        if not f.endswith('.json'): continue
        l = json.load(open(os.path.join(ordner, f), encoding='utf-8'))
        for x in ('bild', 'bildLoesung'):
            if l.get(x): aus.setdefault(l[x], re.sub('†', '', l.get('titel', '')).strip())
    return aus


def titel_ergaenzt(paket, praefix):
    """Stehen die Kapiteltitel nicht im Buch, beginnt der Vorlesetext nur mit „Kapitel N.“."""
    if paket == 'alice': return False  # Titel der Übersetzung, siehe lesetext-verse.json
    n = ohne = 0
    for k in lies('buecher', paket, 'original', 'index.json'):
        if not k['id'].startswith(praefix): continue
        s = open(os.path.join(APP, 'buecher', paket, 'original', k['id'] + '.js'), encoding='utf-8').read()
        n += 1; ohne += bool(re.search(r'(^|"|\\n| )Kapitel \d+\.(\\n| Dieses)', s[:3000]))
    return n > 3 and ohne > n / 2


REGISTER_TITEL = 'Personen und Orte'
REGISTER_HINWEIS = 'Zum Nachschlagen. Hier steht nur, was man beim ersten Auftreten erfährt.'
def register(paket, w):
    """[[Überschrift, [[Name, Text]]]] aus buch.js; bei mehreren Werken dieselbe Auswahl wie in js/buecher.js."""
    s = open(os.path.join(APP, 'buecher', paket, 'buch.js'), encoding='utf-8').read(); b = json.loads(s[s.index('buch(') + 5:s.rindex(')')])
    von, bis = w.get('kapitel') or [1, 999]; r = b['register']
    if b.get('werke'):
        kap = {l['id']: l['kapitel'] for l in b['levels']}
        r = [e for e in r if ((w.get('fortsetzung') or kap[e['ab']] >= von) and kap[e['ab']] <= bis if e.get('ab') else e['hoer'][0].startswith(w['original']))]
    gruppen = [(t, [[e['name'], e['text']] for e in r if e['art'] == a]) for a, t in (('person', 'Personen'), ('ort', 'Orte und Schiffe' if any(e['art'] == 'ort' and re.search(r'[Ss]chiff|Schoner|Fregatte|boot\b|Jacht|Dampfer', e['text']) for e in r) else 'Orte'))]
    return [[t, l] for t, l in gruppen if l]


def lauf(t):
    """Text → [[Stück, kursiv]]; Punkte mit Leerzeichen („. . .“) bleiben zusammen."""
    t = re.sub(r'(?<=\.) (?=\.)', '\u00a0', t)
    return [[s, i % 2 == 1] for i, s in enumerate(re.split(f'[{AN}{AUS}]', t)) if s]


def bilder_verkleinern(pfade):
    def alle(breite, guete, pfade=pfade):
        def eins(p):
            im = Image.open(os.path.join(APP, p)).convert('RGB')
            if im.width > breite: im = im.resize((breite, round(im.height * breite / im.width)), Image.LANCZOS)
            f = io.BytesIO(); im.save(f, 'JPEG', quality=guete, optimize=True, progressive=True); return f.getvalue()
        with ThreadPoolExecutor(4) as ex: return list(ex.map(eins, pfade))
    probe = pfade[::max(1, len(pfade) // 10)]
    for stufe in STUFEN:
        if sum(map(len, alle(*stufe, probe))) / len(probe) * len(pfade) > BUDGET * 1.12: continue  # erst an einer Stichprobe schätzen
        daten = alle(*stufe)
        if sum(map(len, daten)) <= BUDGET: break
    return dict(zip(pfade, daten)), stufe


def bauen(paket, b, w, ziel):
    import typst
    wid = w['id']; praefix = w.get('original') or ''
    kapitel = list(kapitel_laden(paket, praefix)); alt = bildtitel(b, paket)
    titel, band = (re.split(r' · (?=Teil )', w.get('titel') or b['titel']) + [''])[:2]
    vorbem = []
    if paket == 'lovecraft':  # der Hinweis gilt für alle vier Erzählungen und steht in der ersten
        erstes = next(kapitel_laden(paket, 'b1k01')); vorbem = [a[1].replace('Die vier Erzählungen von Howard Phillips Lovecraft in diesem Band sind', 'Die vier Erzählungen von Howard Phillips Lovecraft in der Wunderstube, zu denen diese gehört, sind') for a in erstes['abs'] if a[0] == 'n']
    erste = kapitel[0]['abs']
    vorbem += [a[1] for a in erste if a[0] == 'n' and paket != 'lovecraft']
    kapitel[0]['abs'] = [a for a in erste if a[0] != 'n']
    pfade = list(dict.fromkeys(a[1] for k in kapitel for a in k['abs'] if a[0] == 'b'))
    haupt = [p for p in pfade if '/lesen/' not in p]
    jpg, stufe = bilder_verkleinern(pfade)
    namen = {p: f'bild-{i:03d}.jpg' for i, p in enumerate(pfade, 1)}
    uebersetzer = {'schatzinsel': 'Heinrich Conrad', 'poe': 'Gisela Etzel', 'zeitmaschine': 'Felix Paul Greve', 'alice': 'Antonie Zimmermann', 'jane-eyre': 'Marie von Borch', 'robinson': 'Karl Altmüller', 'seewolf': 'Erwin Magnus', 'sturmhoehe': 'Alfred Wolfenstein', 'sherlock-holmes': 'Margarethe Jacobi'}.get(paket)
    titelzeilen = ([f'Deutsch von {uebersetzer}'] if uebersetzer else ['Neu aus dem Englischen übersetzt'] if paket in QUELLE or paket == 'stolz-und-vorurteil' else []) + [f'Mit {len(haupt)} Bildern']
    jahr = w.get('jahr') or b.get('jahr')
    impressum = [QUELLE.get(paket) or b['quelleText']]
    if paket not in ('blindsicht',) and jahr and str(jahr) not in impressum[0]: impressum.insert(0, f'Das Original erschien {jahr}.')
    if paket == 'silbersee': impressum[0] = '„Der Schatz im Silbersee“ von Karl May erschien 1890/91 in Fortsetzungen, als Buch 1894. Text nach der Ausgabe von 1894.'; impressum = impressum[:1]
    if titel_ergaenzt(paket, praefix) and 'Kapiteltitel' not in impressum[-1]: impressum.append('Die Kapiteltitel stehen nicht im Buch, sie sind ergänzt.')
    impressum += lizenz(paket)
    impressum += ['Alle Bilder sind für das Spiel „Wunderstube“ mit künstlicher Intelligenz (Google Gemini) erzeugt.', 'Buchausgabe der Wunderstube, 2026. https://wunderstube.fabelfunk.de']
    nur_eins = len(kapitel) == 1; teile = any(k['teil'] for k in kapitel)
    stand = {'titel': titel, 'band': band, 'autor': b['autor'], 'farbe': FARBEN.get(paket, '#7a4a1c'),
             'titelgroesse': 34 if len(titel) < 16 else 28 if len(titel) < 28 else 24, 'umschlag': namen[next((p for p in haupt if p.endswith(UMSCHLAG.get(wid, '-'))), haupt[0])],
             'titelzeilen': titelzeilen, 'impressum': impressum, 'vorbemerkung': vorbem, 'teile': teile, 'kapitel': [], 'register': register(paket, w), 'registerHinweis': REGISTER_HINWEIS}
    for k in kapitel:
        nummer = re.fullmatch(r'(Erster|Zweiter|Dritter|Vierter) Brief|Prolog|Epilog|Danksagung|Charybdis|Anmerkungen und Quellen|(Theseus|Rorschach) \d+', k['titel'])
        nr = k['nr'] - (4 if paket == 'frankenstein' else 13 if paket == 'sherlock-holmes' and k['nr'] > 13 and 'Kapitel 1.' in open(os.path.join(APP, 'buecher', paket, 'original', 'b1k14.js'), encoding='utf-8').read()[:400] else 0)
        abs_ = []
        for a in k['abs']:
            if a[0] == 'p': abs_.append(['p', lauf(a[1])])
            elif a[0] == 'b': abs_.append(['b', namen[a[1]], alt.get(a[1], 'Bild'), '/lesen/' in a[1]])
            elif a[0] == 'm': abs_.append(['m', lauf(a[1]), lauf(a[2])])
            elif a[0] == 'v': abs_.append(['v', [lauf(z) for z in a[1]]])
            else: abs_.append(a)
        stand['kapitel'].append({'teil': k['teil'], 'titel': k['titel'], 'ueber': '' if nummer or nur_eins else f'Kapitel {nr}', 'nummer': '' if nummer or nur_eins else str(nr), 'abs': abs_})
    stand['inhalt'] = not nur_eins or any(a[0] == 'h' for a in stand['kapitel'][0]['abs'])
    with tempfile.TemporaryDirectory() as tmp:
        for p, n in namen.items(): open(os.path.join(tmp, n), 'wb').write(jpg[p])
        json.dump(stand, open(os.path.join(tmp, 'buch.json'), 'w', encoding='utf-8'), ensure_ascii=False)
        os.link(os.path.join(HIER, 'buch.typ'), os.path.join(tmp, 'buch.typ')) if os.stat(tmp).st_dev == os.stat(HIER).st_dev else open(os.path.join(tmp, 'buch.typ'), 'w').write(open(os.path.join(HIER, 'buch.typ')).read())
        pdf = typst.compile(os.path.join(tmp, 'buch.typ'), root=tmp, sys_inputs={'daten': 'buch.json'})
        # Umschlag allein als Bild für das ePub
        kurz = dict(stand, kapitel=[], inhalt=False, vorbemerkung=[], register=[]); json.dump(kurz, open(os.path.join(tmp, 'kurz.json'), 'w', encoding='utf-8'), ensure_ascii=False)
        png = typst.compile(os.path.join(tmp, 'buch.typ'), root=tmp, sys_inputs={'daten': 'kurz.json'}, format='png', ppi=200)
        f = io.BytesIO(); Image.open(io.BytesIO(png[0] if isinstance(png, list) else png)).convert('RGB').save(f, 'JPEG', quality=82, optimize=True); umschlag = f.getvalue()
    os.makedirs(ziel, exist_ok=True)
    open(os.path.join(ziel, f'{wid}.pdf'), 'wb').write(pdf)
    epub(os.path.join(ziel, f'{wid}.epub'), wid, stand, {namen[p]: jpg[p] for p in pfade}, umschlag)
    gr = {e: os.path.getsize(os.path.join(ziel, f'{wid}.{e}')) for e in ('pdf', 'epub')}
    assert max(gr.values()) < GRENZE, (wid, gr)
    print(f'{wid}: {len(kapitel)} Kapitel, {len(pfade)} Bilder {stufe}, PDF {gr["pdf"] / 1e6:.1f} MB, ePub {gr["epub"] / 1e6:.1f} MB', flush=True)


# ---------- ePub 3 (mit NCX für ältere Lesegeräte) ----------
STIL = '''body{margin:0 4%;line-height:1.45}p{margin:0;text-indent:1.3em;text-align:justify;hyphens:auto;-webkit-hyphens:auto}
p.o{text-indent:0}h1,h2,h3{font-weight:normal;text-align:center;text-indent:0;hyphens:none;-webkit-hyphens:none;line-height:1.25}
h1{font-size:1.6em;margin:2.2em 0 1.6em}h1 small{display:block;font-size:.55em;letter-spacing:.14em;color:FARBE;margin-bottom:.6em}
h3{font-size:1.2em;margin:1.8em 0 .9em}.t{text-align:center;text-indent:0;margin:1.2em 0;color:FARBE}
.b{margin:0;padding:0;text-align:center;text-indent:0;page-break-before:always;page-break-after:always;break-before:page;break-after:page}
.b img{max-width:100%;max-height:97vh}.k{text-align:center;margin:1em 0}.k img{width:55%}
blockquote{margin:.8em 6% 1.8em 14%;font-style:italic;font-size:.92em}blockquote p{text-indent:0;text-align:left}blockquote .q{text-align:right;font-style:normal}
.v{margin:1em 0 1em 8%}.v p{text-indent:-1.5em;padding-left:1.5em;text-align:left}.n{font-style:italic;font-size:.92em;margin:.6em 6% 1.6em}.n p{text-indent:0}
.r{text-indent:0;text-align:left;margin:0 0 .8em;break-inside:avoid}
.titel{text-align:center;margin-top:18%}.titel p{text-align:center;text-indent:0;margin:.6em 0}.imp p{text-indent:0;text-align:left;font-size:.88em;margin:0 0 .8em}
nav ol{list-style:none;padding-left:0}nav ol ol{padding-left:1.2em}nav li{margin:.4em 0}'''


def epub(datei, wid, d, bilder, umschlag):
    e = html.escape; L = lambda z: ''.join(f'<em>{e(t)}</em>' if k else e(t) for t, k in z)
    seite = lambda titel, inhalt, art='': (f'<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="de" xml:lang="de">'
        f'<head><meta charset="utf-8"/><title>{e(titel)}</title><link rel="stylesheet" type="text/css" href="stil.css"/></head><body{art}>{inhalt}</body></html>')
    voll = d['titel'] + (f', {d["band"]}' if d['band'] else '')
    dateien, toc = [], []  # (Name, Inhalt), [(Titel, Ziel, [Unterpunkte])]
    dateien.append(('umschlag.xhtml', seite(voll, '<div class="b"><img src="umschlag.jpg" alt="Umschlag"/></div>', ' epub:type="cover"')))
    dateien.append(('titel.xhtml', seite(voll, f'<div class="titel"><p>{e(d["autor"])}</p><h1>{e(d["titel"])}</h1>' + (f'<p><em>{e(d["band"])}</em></p>' if d['band'] else '') + ''.join(f'<p>{e(z)}</p>' for z in d['titelzeilen']) + '</div>')))
    dateien.append(('impressum.xhtml', seite('Impressum', '<div class="imp">' + ''.join(f'<p>{e(z)}</p>' for z in d['impressum']) + '</div>')))
    if d['vorbemerkung']: dateien.append(('vorbemerkung.xhtml', seite('Vorbemerkung', '<h1>Vorbemerkung</h1>' + ''.join(f'<p class="o">{e(z)}</p>' for z in d['vorbemerkung'])))); toc.append(('Vorbemerkung', 'vorbemerkung.xhtml', []))
    liste = toc
    for i, k in enumerate(d['kapitel'], 1):
        name, aus, anfang, unter = f'kapitel-{i:02d}.xhtml', [], True, []
        if k['teil']:
            dateien.append((f'teil-{i:02d}.xhtml', seite(k['teil'], f'<div class="titel"><h1>{e(k["teil"])}</h1></div>'))); liste = []; toc.append((k['teil'], f'teil-{i:02d}.xhtml', liste))
        aus.append('<h1>' + (f'<small>{e(k["ueber"].upper())}</small>' if k['ueber'] else '') + f'{e(k["titel"])}</h1>')
        for a in k['abs']:
            if a[0] == 'p': aus.append(f'<p{" class=\"o\"" if anfang else ""}>{L(a[1])}</p>'); anfang = False
            elif a[0] == 'b': aus.append(f'<div class="{"k" if a[3] else "b"}"><img src="{a[1]}" alt="{e(a[2])}"/></div>')
            elif a[0] == 't': aus.append('<p class="t">* * *</p>'); anfang = True
            elif a[0] == 'h': unter.append((a[1], f'{name}#h{len(unter) + 1}', [])); aus.append(f'<h3 id="h{len(unter)}">{e(a[1])}</h3>'); anfang = True
            elif a[0] == 'm': aus.append(f'<blockquote><p>{L(a[1])}</p>' + (f'<p class="q">– {L(a[2])}</p>' if a[2] else '') + '</blockquote>'); anfang = True
            elif a[0] == 'v': aus.append('<div class="v">' + ''.join(f'<p>{L(z)}</p>' for z in a[1]) + '</div>'); anfang = False
            elif a[0] == 'n': aus.append(f'<div class="n"><p>{e(a[1])}</p></div>')
        dateien.append((name, seite(k['titel'], '\n'.join(aus)))); liste.append((k['titel'], name, unter))
    dateien.append(('personen-und-orte.xhtml', seite(REGISTER_TITEL, f'<h1>{REGISTER_TITEL}</h1><div class="n"><p>{REGISTER_HINWEIS}</p></div>'
        + ''.join(f'<h3>{t}</h3>' + ''.join(f'<p class="r"><b>{e(n)}</b><br/>{e(z)}</p>' for n, z in l) for t, l in d['register'])))); toc.append((REGISTER_TITEL, 'personen-und-orte.xhtml', []))
    ol = lambda l: '<ol>' + ''.join(f'<li><a href="{z}">{e(t)}</a>{ol(u) if u else ""}</li>' for t, z, u in l) + '</ol>'
    nav = seite('Inhalt', f'<nav epub:type="toc" id="toc"><h1>Inhalt</h1>{ol(toc)}</nav>')
    kennung = 'urn:uuid:' + str(uuid.uuid5(uuid.NAMESPACE_URL, 'https://wunderstube.fabelfunk.de/' + wid)); zaehler = [0]
    def punkt(l):
        s = ''
        for t, z, u in l: zaehler[0] += 1; n = zaehler[0]; s += f'<navPoint id="n{n}" playOrder="{n}"><navLabel><text>{e(t)}</text></navLabel><content src="{z}"/>{punkt(u)}</navPoint>'
        return s
    ncx = f'<?xml version="1.0" encoding="utf-8"?>\n<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1" xml:lang="de"><head><meta name="dtb:uid" content="{kennung}"/></head><docTitle><text>{e(voll)}</text></docTitle><navMap>{punkt(toc)}</navMap></ncx>'
    ids = [(n.split('.')[0], n) for n, _ in dateien]
    opf = (f'<?xml version="1.0" encoding="utf-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="kennung" xml:lang="de"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/">'
        f'<dc:identifier id="kennung">{kennung}</dc:identifier><dc:title>{e(voll)}</dc:title><dc:language>de</dc:language><dc:creator>{e(d["autor"])}</dc:creator><dc:publisher>Wunderstube</dc:publisher>'
        + (f'<dc:rights>{e(" ".join(z for z in d["impressum"] if "Lizenz" in z))}</dc:rights>' if any('Lizenz' in z for z in d['impressum']) else '') +
        '<meta property="dcterms:modified">2026-12-24T00:00:00Z</meta><meta name="cover" content="umschlagbild"/></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>'
        '<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/><item id="stil" href="stil.css" media-type="text/css"/><item id="umschlagbild" href="umschlag.jpg" media-type="image/jpeg" properties="cover-image"/>'
        + ''.join(f'<item id="{i}" href="{n}" media-type="application/xhtml+xml"/>' for i, n in ids) + ''.join(f'<item id="{n[:-4]}" href="{n}" media-type="image/jpeg"/>' for n in bilder)
        + '</manifest><spine toc="ncx">' + ''.join(f'<itemref idref="{i}"/>' + ('<itemref idref="nav"/>' if i == 'impressum' else '') for i, _ in ids) + '</spine></package>')
    with zipfile.ZipFile(datei, 'w', zipfile.ZIP_DEFLATED) as z:
        def ablegen(name, inhalt, art=zipfile.ZIP_DEFLATED):
            i = zipfile.ZipInfo(name, (2026, 12, 24, 0, 0, 0)); i.compress_type = art; z.writestr(i, inhalt)
        ablegen('mimetype', 'application/epub+zip', zipfile.ZIP_STORED)
        ablegen('META-INF/container.xml', '<?xml version="1.0"?>\n<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="buch/inhalt.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
        for n, t in [('inhalt.opf', opf), ('nav.xhtml', nav), ('toc.ncx', ncx), ('stil.css', STIL.replace('FARBE', d['farbe']))] + dateien: ablegen('buch/' + n, t)
        for n, t in [('umschlag.jpg', umschlag), *bilder.items()]: ablegen('buch/' + n, t, zipfile.ZIP_STORED)


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    nur = set(sys.argv[2:])
    for paket, b, w in werke():
        if not nur or w['id'] in nur: bauen(paket, b, w, sys.argv[1])
