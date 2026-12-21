# Erzeugt das Buchpaket „lovecraft“ (vier Werke): buecher/lovecraft/levels/*.json aus den Drehbüchern drehbuch-cthulhu/-farbe/-dunwich/-innsmouth.md
# (/mnt/project-files/buecher/lovecraft/texte/) + Spieldaten lc_daten.py, dazu SVG-Platzhalter unter buecher/lovecraft/bilder/.
# Danach: python3 tools/erzeugen/hoertexte.py && node tools/bundle.mjs.  † = ohne Buchgrundlage (im Spiel ausgeblendet).
# Kapitel zählen im Paket durch (1–13), im Spiel je Werk ab 1 (buch.json „werke“). Level zählen je Kapitel ab 1, die IDs je Geschichte (ct_l04).
# Quelle: H. P. Lovecraft, eigene Übersetzung nach den Erstdrucken (1928, 1927, 1929, 1936).
import glob, json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
import lc_daten
from drehbuch import lies
from platzhalter_k02 import allgemein, marke, KOPF, W, H, X, Y
APP = os.path.join(HIER, '..', '..'); ID = 'lovecraft'
ZIEL = os.path.join(APP, 'buecher', ID, 'levels'); BILDER = os.path.join(APP, 'buecher', ID, 'bilder')
TEXTE = f'/mnt/project-files/buecher/{ID}/texte'
WERKE = [('ct', 'cthulhu', 'Der Ruf des Cthulhu'), ('fa', 'farbe', 'Die Farbe aus dem All'),
         ('du', 'dunwich', 'Das Grauen von Dunwich'), ('in', 'innsmouth', 'Schatten über Innsmouth')]
ENDUNGEN = ('webp', 'jpg', 'png')

def abschnitt(blk, name):
    m = re.search(r'\*\*' + name + r'\*\*[^\n]*\n(.*?)(?=\n\*\*|\n---|\Z)', blk, re.S)
    return m.group(1).strip() if m else None

def ohne_sterne(w):
    """Schiffs- und Buchnamen stehen im Drehbuch kursiv (*Alert*); das Spiel zeigt schlichten Text."""
    if isinstance(w, str): return w.replace('*', '')
    if isinstance(w, list): return [ohne_sterne(x) for x in w]
    return {k: ohne_sterne(x) for k, x in w.items()} if isinstance(w, dict) else w

def echt(name): return next((e for e in ENDUNGEN if os.path.exists(os.path.join(BILDER, f'{name}.{e}'))), None)
def pfad(name): return f'buecher/{ID}/bilder/{name}.{echt(name) or "svg"}'

def such_platzhalter(name, titel, sd):
    s = KOPF + f'<rect width="{W}" height="{H}" fill="#1f2628"/>'
    for z in sd['stoerer'] + sd['ziele']:
        s += (f'<ellipse cx="{X(z["x"])}" cy="{Y(z["y"])}" rx="{X(z["r"])}" ry="{X(z["r"])}" fill="#3f4a45" stroke="#8fa08a" stroke-width="5"/>'
              f'<text x="{X(z["x"])}" y="{Y(z["y"])+10}" font-family="Georgia,serif" font-size="26" fill="#e6dfc4" text-anchor="middle">{z["name"].replace("†", "")}</text>')
    return s + marke(name, titel) + '</svg>'

os.makedirs(ZIEL, exist_ok=True); os.makedirs(BILDER, exist_ok=True)
for f in glob.glob(os.path.join(ZIEL, '*.json')) + glob.glob(os.path.join(BILDER, '*.svg')): os.remove(f)
anzahl = 0
for kz, datei, werk in WERKE:
    weg = f'{TEXTE}/drehbuch-{datei}.md'
    D, roh, S = lies(weg), open(weg, encoding='utf-8').read(), getattr(lc_daten, kz.upper())
    assert set(D) == set(S), (datei, sorted(D), sorted(S))
    kapitel, je_kapitel, zuordnung = None, 0, {}
    for m in re.finditer(r'^# Kapitel (\d+) – (.+)$|^## Level (\d+) – ', roh, re.M):
        if m.group(1): kapitel, je_kapitel = (int(m.group(1)), m.group(2).strip()), 0
        else: je_kapitel += 1; zuordnung[int(m.group(3))] = (*kapitel, je_kapitel)
    bloecke = re.split(r'\n## Level \d+ – ', roh)
    for nr, extra in S.items():
        d, blk = D[nr], bloecke[nr]; kap, ktitel, level = zuordnung[nr]; lid = f'{kz}_l{nr:02d}'
        titel = re.sub(r'\s*\(Boss\)\s*$', '', re.sub(r'^Boss:\s*', '', d['titel'].strip()))
        bn, lb = re.findall(r'`(' + kz + r'_\d\db?_[a-z0-9-]+)\.png`', blk)
        assert bn.startswith(f'{kz}_{nr:02d}_') and lb.startswith(f'{kz}_{nr:02d}b_'), lid
        such = next((s for s in extra['schritte'] if s['mechanik'] == 'suchbild'), None)
        for n in (bn, lb):
            if not echt(n): open(os.path.join(BILDER, n + '.svg'), 'w', encoding='utf-8').write(such_platzhalter(n, titel, such) if such and n == bn else allgemein(n, titel))
        lv = dict(id=lid, kapitel=kap, kapitelTitel=ktitel, level=level, titel=titel, buch=f'{werk} (H. P. Lovecraft)', bild=pfad(bn),
                  szene=d['szene'], sternzeit=None, **extra, aufloesung=d['aufloesung'], belohnung=d['belohnung'], logbuch=d['logbuch'], bildLoesung=pfad(lb))
        assert lv['szene'] and lv['aufloesung'] and lv['belohnung'] and lv['logbuch'], lid
        del lv['belohnung']['gegenstand']
        lv['logbuch']['text'] = re.sub(r'\s*Sachinfo†\.\s*$', '', lv['logbuch']['text'])
        tb = re.search(r'\*\*Belohnung:\*\*[^\n]*Titel „([^“]+)“', blk)
        if tb: lv['belohnung']['titel'] = tb.group(1)
        lv['schritte'][0]['notiz'] = abschnitt(blk, 'Nachlesen')
        assert lv['schritte'][0]['notiz'], lid
        lv = ohne_sterne(lv)
        json.dump(lv, open(os.path.join(ZIEL, lid + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        anzahl += 1
print(f'{anzahl} Level geschrieben nach buecher/{ID}/levels')
