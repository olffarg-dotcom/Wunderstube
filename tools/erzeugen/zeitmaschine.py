# Erzeugt das Buchpaket „zeitmaschine“: buecher/zeitmaschine/levels/*.json aus den Drehbüchern drehbuch-zeitmaschine-kapitel-N.md
# (knowledge/claude/ geht vor entwuerfe/zeitmaschine/) + Spieldaten zm_k1…zm_k7.py, SVG-Platzhalter unter buecher/zeitmaschine/bilder/
# und die Hörtexte entwuerfe/zeitmaschine/hoertexte-zeitmaschine-kapitel-N.md (ein Text zum Lesen und Hören: Szene + Auflösung wörtlich aus dem Drehbuch).
# Danach: python3 tools/erzeugen/hoertexte.py && node tools/bundle.mjs.  † = ohne Buchgrundlage (im Spiel ausgeblendet).
# Quelle: H. G. Wells, „Die Zeitmaschine“, deutsch von Felix Paul Greve (J. C. C. Bruns, Minden 1904; Scan-OCR entwuerfe/zeitmaschine/scan-1904-ocr.md).
import importlib, json, os, re, sys, glob
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from drehbuch import lies
from platzhalter_k02 import allgemein, marke, KOPF, W, H, X, Y
APP = os.path.join(HIER, '..', '..'); ID = 'zeitmaschine'
ZIEL = os.path.join(APP, 'buecher', ID, 'levels'); BILDER = os.path.join(APP, 'buecher', ID, 'bilder')
ENTWURF = '/mnt/project-files/buecher/zeitmaschine/texte'
TEILE = {n: None for n in range(1, 8)}  # Titel aus der Drehbuch-Überschrift
BUCH = 'Die Zeitmaschine (H. G. Wells)'
VERKUERZT = re.compile(r'(†)\s*\(verkürzt\)')

def drehbuch(n):
    for pfad in (f'/mnt/project-files/buecher/zeitmaschine/texte/drehbuch-zeitmaschine-kapitel-{n}.md', f'{ENTWURF}/drehbuch-kapitel-{n}.md'):
        if os.path.exists(pfad): return lies(pfad), open(pfad, encoding='utf-8').read()
    raise SystemExit(f'Drehbuch Kapitel {n} fehlt')

def block(roh, nr):
    return re.split(r'\n## Level \d+ – ', roh)[nr]

def abschnitt(blk, name):
    m = re.search(r'\*\*' + name + r'\*\*[^\n]*\n(.*?)(?=\n\*\*|\n---|\Z)', blk, re.S)
    return m.group(1).strip() if m else None

def pfad(name):
    for e in ('webp', 'jpg', 'png'):
        if os.path.exists(os.path.join(BILDER, f'{name}.{e}')): return f'buecher/{ID}/bilder/{name}.{e}'
    return f'buecher/{ID}/bilder/{name}.svg'

def such_platzhalter(name, titel, sd):
    s = KOPF + f'<rect width="{W}" height="{H}" fill="#2a2420"/>'
    for z in sd['stoerer']: s += f'<ellipse cx="{X(z["x"])}" cy="{Y(z["y"])}" rx="{X(z["r"])}" ry="{X(z["r"])}" fill="#4a3c30"/><text x="{X(z["x"])}" y="{Y(z["y"])+10}" font-family="Georgia,serif" font-size="26" fill="#d8c8a8" text-anchor="middle">{z["name"].replace("†","")}</text>'
    for z in sd['ziele']: s += f'<ellipse cx="{X(z["x"])}" cy="{Y(z["y"])}" rx="{X(z["r"])}" ry="{X(z["r"])}" fill="#5b4a33" stroke="#b08a2e" stroke-width="6"/><text x="{X(z["x"])}" y="{Y(z["y"])+10}" font-family="Georgia,serif" font-size="26" fill="#f0e0b8" text-anchor="middle">{z["name"].replace("†","")}</text>'
    return s + marke(name, titel) + '</svg>'

os.makedirs(ZIEL, exist_ok=True); os.makedirs(BILDER, exist_ok=True)
for f in glob.glob(os.path.join(ZIEL, '*.json')): os.remove(f)
anzahl = 0
for teil, ttitel in TEILE.items():
    try: S = importlib.import_module(f'zm_k{teil}').T
    except ModuleNotFoundError: print(f'Kapitel {teil}: Spieldaten fehlen noch'); continue
    D, roh = drehbuch(teil)
    ttitel = re.search(r'Kapitel \d+ „([^“]+)“', roh.split('\n', 1)[0]).group(1)
    for d in D.values():
        for k in ('szene', 'aufloesung'): d[k] = VERKUERZT.sub(r'\1', d[k] or '') or None
    assert set(D) == set(S), (teil, sorted(D), sorted(S))
    hoer = [f'# Hörtexte Die Zeitmaschine, Kapitel {teil} „{ttitel}“ (ein Sprecher)',
            'Automatisch aus dem Drehbuch erzeugt (tools/erzeugen/zeitmaschine.py): Szene und Auflösung sind zugleich Lese- und Vorlesetext.', '']
    for nr, extra in S.items():
        d, blk = D[nr], block(roh, nr)
        titel = re.sub(r'\s*\(Boss[^)]*\)\s*$', '', d['titel'].strip())
        namen = re.findall(r'`(zm\d\d_\d\db?_[a-z0-9-]+)\.png`', blk)
        bn, lb = namen[0], (namen[1] if len(namen) > 1 else None)
        for n in (bn, lb):
            if n and not any(os.path.exists(os.path.join(BILDER, f'{n}.{e}')) for e in ('webp', 'jpg', 'png')):
                such = next((s for s in extra['schritte'] if s['mechanik'] == 'suchbild'), None) if n == bn else None
                open(os.path.join(BILDER, n + '.svg'), 'w', encoding='utf-8').write(such_platzhalter(n, titel, such) if such else allgemein(n, titel))
        lid = f'zm{teil:02d}_l{nr:02d}'
        lv = dict(id=lid, kapitel=teil, kapitelTitel=ttitel, level=nr, titel=titel, buch=BUCH, bild=pfad(bn),
                  szene=d['szene'], **{'sternzeit': None, **extra}, aufloesung=d['aufloesung'], belohnung=d['belohnung'], logbuch=d['logbuch'])
        assert lv['szene'] and lv['aufloesung'] and lv['belohnung'] and lv['logbuch'], lid
        if lb: lv['bildLoesung'] = pfad(lb)
        if not lv['belohnung']['gegenstand']: del lv['belohnung']['gegenstand']
        else: lv['belohnung']['gegenstand'] = lv['belohnung']['gegenstand'].rstrip('†')
        tb = re.search(r'\*\*Belohnung:\*\*[^\n]*Titel „([^“]+)“', blk)
        if tb: lv['belohnung']['titel'] = tb.group(1)
        lv['schritte'][0]['notiz'] = abschnitt(blk, 'Nachlesen')
        assert lv['schritte'][0]['notiz'], lid
        for s in lv['schritte']:
            if s['mechanik'] == 'sortieren-c': assert s['minZuege'] == sum(1 for k in s['karten'] if k['platz']), lid
            if s['mechanik'] == 'sortieren-b': s['minZuege'] = sum(1 for k in s['karten'] if k['passt'])
        json.dump(lv, open(os.path.join(ZIEL, lid + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        hoer += [f'## {lid} – {titel}', '', '**Szene**', d['szene'], '', '**Auflösung**', d['aufloesung'], '', '---', '']
        anzahl += 1
    if not os.path.exists(f'/mnt/project-files/buecher/zeitmaschine/texte/hoertexte-zeitmaschine-kapitel-{teil}.md'):
        open(f'{ENTWURF}/hoertexte-zeitmaschine-kapitel-{teil}.md', 'w', encoding='utf-8').write('\n'.join(hoer))
print(f'{anzahl} Level geschrieben nach buecher/{ID}/levels')
