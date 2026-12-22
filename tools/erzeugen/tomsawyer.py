# Erzeugt das Buchpaket „tom-sawyer“: buecher/tom-sawyer/levels/*.json aus den Drehbüchern drehbuch-kapitel-01.md … -10.md
# (/mnt/project-files/buecher/tom-sawyer/texte/) + Spieldaten ts_daten.py, dazu SVG-Platzhalter unter buecher/tom-sawyer/bilder/ für fehlende Bilder.
# Danach: python3 tools/erzeugen/original_weitere.py 4500 tom-sawyer (Bilder im Original-Hörbuch) && node tools/bundle.mjs.  † = ohne Buchgrundlage (im Spiel ausgeblendet).
# Quelle: Mark Twain, „Tom Sawyers Abenteuer und Streiche“ (Robert Lutz, Stuttgart 1908), Buchkapitel 5 und 22 in eigener Übersetzung.
import glob, json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from ts_daten import T
from drehbuch import lies
from platzhalter_k02 import allgemein, marke, KOPF, W, H, X, Y
APP = os.path.join(HIER, '..', '..'); ID = 'tom-sawyer'; BUCH = 'Tom Sawyers Abenteuer (Mark Twain)'
ZIEL = os.path.join(APP, 'buecher', ID, 'levels'); BILDER = os.path.join(APP, 'buecher', ID, 'bilder')
TEXTE = f'/mnt/project-files/buecher/{ID}/texte'
ENDUNGEN = ('webp', 'jpg', 'png')

def abschnitt(blk, name):
    m = re.search(r'\*\*' + name + r'\*\*[^\n]*\n(.*?)(?=\n\*\*|\n---|\Z)', blk, re.S)
    return m.group(1).strip() if m else None

def echt(name): return next((e for e in ENDUNGEN if os.path.exists(os.path.join(BILDER, f'{name}.{e}'))), None)
def pfad(name): return f'buecher/{ID}/bilder/{name}.{echt(name) or "svg"}'

def such_platzhalter(name, titel, sd):
    s = KOPF + f'<rect width="{W}" height="{H}" fill="#2c2a20"/>'
    for z in sd['stoerer'] + sd['ziele']:
        s += (f'<ellipse cx="{X(z["x"])}" cy="{Y(z["y"])}" rx="{X(z["r"])}" ry="{X(z["r"])}" fill="#4d4a35" stroke="#b39a5e" stroke-width="5"/>'
              f'<text x="{X(z["x"])}" y="{Y(z["y"])+10}" font-family="Georgia,serif" font-size="26" fill="#f0e6c8" text-anchor="middle">{z["name"].replace("†", "")}</text>')
    return s + marke(name, titel) + '</svg>'

os.makedirs(ZIEL, exist_ok=True); os.makedirs(BILDER, exist_ok=True)
for f in glob.glob(os.path.join(ZIEL, '*.json')) + glob.glob(os.path.join(BILDER, '*.svg')): os.remove(f)
anzahl = 0
for kap in range(1, 11):
    weg = f'{TEXTE}/drehbuch-kapitel-{kap:02d}.md'
    D, roh = lies(weg), open(weg, encoding='utf-8').read()
    ktitel = re.search(r'^# .*Drehbuch Kapitel \d+ „([^“]+)“', roh, re.M).group(1)
    assert sorted(D) == sorted(l for k, l in T if k == kap), kap
    bloecke = re.split(r'\n## Level \d+ – ', roh)
    for nr, d in D.items():
        blk, schritte, lid = bloecke[nr], T[kap, nr], f'ts{kap:02d}_l{nr:02d}'
        titel = re.sub(r'^Boss:\s*', '', d['titel'].strip())
        bn, lb = re.findall(r'`(ts\d\d_\d\db?_[a-z0-9-]+)\.png`', blk)
        assert bn.startswith(f'ts{kap:02d}_{nr:02d}_') and lb.startswith(f'ts{kap:02d}_{nr:02d}b_'), lid
        such = next((s for s in schritte if s['mechanik'] == 'suchbild'), None)
        for n in (bn, lb):
            if not echt(n): open(os.path.join(BILDER, n + '.svg'), 'w', encoding='utf-8').write(such_platzhalter(n, titel, such) if such and n == bn else allgemein(n, titel))
        lv = dict(id=lid, kapitel=kap, kapitelTitel=ktitel, level=nr, titel=titel, buch=BUCH, bild=pfad(bn), szene=d['szene'], sternzeit=None,
                  schritte=schritte, aufloesung=d['aufloesung'], belohnung=d['belohnung'], logbuch=d['logbuch'], bildLoesung=pfad(lb))
        assert lv['szene'] and lv['aufloesung'] and lv['belohnung'] and lv['logbuch'], lid
        if not lv['belohnung']['gegenstand']: del lv['belohnung']['gegenstand']
        tb = re.search(r'\*\*Belohnung:\*\*[^\n]*Titel „([^“]+)“', blk)
        if tb: lv['belohnung']['titel'] = tb.group(1)
        lv['logbuch']['text'] = re.sub(r'\s*(Sachinfo†|Quelle: Buch)\.\s*$', '', lv['logbuch']['text'])
        lv['schritte'][0]['notiz'] = abschnitt(blk, 'Nachlesen')
        assert lv['schritte'][0]['notiz'], lid
        json.dump(lv, open(os.path.join(ZIEL, lid + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        anzahl += 1
print(f'{anzahl} Level geschrieben nach buecher/{ID}/levels')
