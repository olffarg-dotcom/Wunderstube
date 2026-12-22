# Erzeugt das Buchpaket „stolz-und-vorurteil“: buecher/stolz-und-vorurteil/levels/*.json aus den Drehbüchern drehbuch-kapitel-01.md … -12.md
# (/mnt/project-files/buecher/stolz-und-vorurteil/texte/) + Spieldaten sv_daten.py, dazu SVG-Platzhalter unter buecher/stolz-und-vorurteil/bilder/ für fehlende Bilder.
# Fragen, Karten, Tafeln und Überzeugen-Runden werden aus den Drehbüchern gelesen, damit Spiel und Drehbuch nicht auseinanderlaufen.
# Danach: python3 tools/erzeugen/original_weitere.py 4500 stolz-und-vorurteil (Bilder im Original-Hörbuch) && node tools/bundle.mjs.  † = ohne Buchgrundlage (im Spiel ausgeblendet).
# Quelle: Jane Austen, „Pride and Prejudice“ (1813), eigene Übersetzung (texte/entwurf/).
import glob, json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from sv_daten import T
from ts_daten import fragen, reihe, tafeln
from zm_mech import ue
from drehbuch import lies
from platzhalter_k02 import allgemein, marke, KOPF, W, H, X, Y
APP = os.path.join(HIER, '..', '..'); ID = 'stolz-und-vorurteil'; BUCH = 'Stolz und Vorurteil (Jane Austen)'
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

def gross(t): t = t.strip().rstrip('.'); return t[0].upper() + t[1:]

def uebersetzen(eintrag, text):
    """Kurzform aus sv_daten.py + Minispiel-Text des Drehbuchs → Schritte"""
    if isinstance(eintrag, dict): return [eintrag]
    art, *rest = eintrag
    puffer = int((re.search(r'(?:Zuglimit|Puffer) \+(\d+)', text) or [0, 3])[1])
    if art == 'fragen':
        aufgabe, tipps = rest
        gefunden = re.findall(r'^\d\. (.+?) → \*\*(.+?)\*\* · falsch: (.+?) · (.+)$', text, re.M)
        assert len(gefunden) == len(tipps) == 3, text
        return fragen(aufgabe, *[(f, r, [a, b.strip() if re.search(r'[!?]$', b) or r.endswith('.') else b.strip().rstrip('.')], t) for (f, r, a, b), t in zip(gefunden, tipps)])
    if art == 'leiste':
        karten = next(z for z in text.split('\n') if z.startswith('- ') and z.count(' · ') >= 3)
        aufgabe, karten = karten[2:].split(': ', 1)
        return [reihe(aufgabe + '.', [gross(k) for k in karten.split(' · ')], rest[0], puffer)]
    if art == 'brett':
        aufgabe, tipp = rest
        namen = [gross(n) for n in re.search(r'Tafeln: (.+)', text)[1].split(' · ')]
        inhalt = ' '.join(z[2:] for z in text.split('\n') if z.startswith('- ') and 'Tafeln:' not in z and not z.startswith('- Stellgr'))
        gruppen = re.findall(r'[^:.]+: ([^:]+?)\.(?= |$)', inhalt)
        assert len(gruppen) == len(namen) and len(namen) in (2, 3), (namen, gruppen)
        return [tafeln(aufgabe, [(n, [gross(k) for k in g.split(' · ')]) for n, g in zip(namen, gruppen)], tipp, puffer)]
    assert art == 'ue', art
    antworten, tipp, reaktion = rest
    aufgabe, anzeige, kette = re.search(r'^- (.+?) Anzeige „(.+?)“†: (\w[^.]+)\.', text, re.M).groups()
    stufen = tuple(s + '†' for s in kette.split(' → '))
    assert len(stufen) == 3, text
    runden = re.findall(r'^- Runde \d: „(.+?)“†? Richtig: (.+?) Falsch†: (.+?) · (.+)$', text, re.M)
    assert len(runden) == len(antworten) == 3, text
    return [ue(aufgabe, anzeige, [(e, r, [a, b], aw) for (e, r, a, b), aw in zip(runden, antworten)], tipp, anzeige=anzeige + '†', stufen=stufen, reaktion=reaktion)]

os.makedirs(ZIEL, exist_ok=True); os.makedirs(BILDER, exist_ok=True)
for f in glob.glob(os.path.join(ZIEL, '*.json')) + glob.glob(os.path.join(BILDER, '*.svg')): os.remove(f)
anzahl = 0
for kap in range(1, 13):
    weg = f'{TEXTE}/drehbuch-kapitel-{kap:02d}.md'
    D, roh = lies(weg), open(weg, encoding='utf-8').read()
    ktitel = re.search(r'^# .*Drehbuch Kapitel \d+ „([^“]+)“', roh, re.M).group(1)
    assert sorted(D) == sorted(l for k, l in T if k == kap), kap
    bloecke = re.split(r'\n## Level \d+ – ', roh)
    for nr, d in D.items():
        blk, lid = bloecke[nr], f'sv{kap:02d}_l{nr:02d}'
        spiele = re.findall(r'\*\*Minispiel(?: \d)?\*\*(.*?)(?=\n\*\*)', blk, re.S)
        assert len(spiele) == len(T[kap, nr]), lid
        schritte = [s for e, text in zip(T[kap, nr], spiele) for s in uebersetzen(e, text)]
        titel = re.sub(r'^Boss:\s*', '', d['titel'].strip())
        bn, lb = re.findall(r'`(sv\d\d_\d\db?_[a-z0-9-]+)\.png`', blk)
        assert bn.startswith(f'sv{kap:02d}_{nr:02d}_') and lb.startswith(f'sv{kap:02d}_{nr:02d}b_'), lid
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
