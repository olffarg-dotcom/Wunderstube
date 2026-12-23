# Erzeugt das Buchpaket „blindsicht“: buecher/blindsicht/levels/*.json aus den Drehbüchern drehbuch-kapitel-01.md … -12.md
# (/mnt/project-files/buecher/blindsight/texte/) + Spieldaten bs_daten.py, dazu SVG-Platzhalter unter buecher/blindsicht/bilder/ für fehlende Bilder.
# Danach: python3 tools/erzeugen/original_weitere.py 4500 blindsicht && node tools/bundle.mjs.  † = ohne Buchgrundlage (im Spiel ausgeblendet).
# Quelle: Peter Watts, „Blindsight“ (2006), CC BY-NC-SA 3.0; eigene Übersetzung und Spielfassung (Bearbeitung) unter derselben Lizenz.
import glob, json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from bs_daten import T, FLAECHEN
from ts_daten import fragen, reihe, tafeln
from zm_mech import ue, suchbild, tippflaechen
from drehbuch import lies
from platzhalter_k02 import allgemein, marke, KOPF, W, H, X, Y
APP = os.path.join(HIER, '..', '..'); ID = 'blindsicht'; BUCH = 'Blindsicht (Peter Watts)'
ZIEL = os.path.join(APP, 'buecher', ID, 'levels'); BILDER = os.path.join(APP, 'buecher', ID, 'bilder')
TEXTE = '/mnt/project-files/buecher/blindsight/texte'
ENDUNGEN = ('webp', 'jpg', 'png')

def abschnitt(blk, name):
    m = re.search(r'\*\*' + name + r'\*\*[^\n]*\n(.*?)(?=\n\*\*|\n---|\Z)', blk, re.S)
    return m.group(1).strip() if m else None
def echt(name): return next((e for e in ENDUNGEN if os.path.exists(os.path.join(BILDER, f'{name}.{e}'))), None)
def pfad(name): return f'buecher/{ID}/bilder/{name}.{echt(name) or "svg"}'

def such_platzhalter(name, titel, sd):
    s = KOPF + f'<rect width="{W}" height="{H}" fill="#161c24"/>'
    for z in sd['stoerer'] + sd['ziele']:
        s += (f'<ellipse cx="{X(z["x"])}" cy="{Y(z["y"])}" rx="{X(z["r"])}" ry="{X(z["r"])}" fill="#2f3f4d" stroke="#8fa6b5" stroke-width="5"/>'
              f'<text x="{X(z["x"])}" y="{Y(z["y"])+10}" font-family="Georgia,serif" font-size="26" fill="#e6eef2" text-anchor="middle">{z["name"].replace("†", "")}</text>')
    return s + marke(name, titel) + '</svg>'

def gross(t): t = t.strip().rstrip('.').replace('*', ''); return t[0].upper() + t[1:]
def karte(t):
    """Kartentext: ganze Sätze behalten ihren Punkt, Stichworte nicht."""
    t = t.strip().replace('*', '')
    return t if re.search(r'[.!?]$', t) and t[0].isupper() and t.count(' ') >= 2 else gross(t)
PLATZ = [(25, 25), (72, 30), (30, 52), (70, 58), (45, 80)]

def uebersetzen(eintrag, text, nr):
    """Kurzform aus bs_daten.py + Minispiel-Text des Drehbuchs → Schritte"""
    if isinstance(eintrag, dict): return [eintrag]
    art, aufgabe, *rest = eintrag
    puffer = 3
    if art == 'fragen':
        gefunden = re.findall(r'^\d\. (.+?) → \*\*(.+?)\*\* · falsch: (.+?) · (.+)$', text, re.M)
        assert len(gefunden) == len(rest[0]) == 3, text
        aus = []
        for (f, r, a, b), t in zip(gefunden, rest[0]):
            satz = [bool(re.search(r'[.!?]$', x)) for x in (r, a)]
            assert satz[0] == satz[1], (nr, f, r, a, b)
            if not satz[0]: b = b.rstrip('.')
            aus.append((f, r, [a, b], t))
        return fragen(aufgabe, *aus)
    if art == 'leiste':
        zeile = re.search(r'1 .+ → .+$', text, re.M)[0]
        karten = [gross(re.sub(r'^\d ', '', k)) for k in zeile.split(' → ')]
        assert len(karten) in (5, 6), karten
        return [reihe(aufgabe, karten, rest[0], puffer)]
    if art == 'brett':
        inhalt = [(gross(n.replace('†', '')), [karte(k) for k in g.split(' · ')]) for n, g in re.findall(r'^- ([^:\n]+): (.+)$', text, re.M) if not n.startswith('Stellgr')]
        assert len(inhalt) in (2, 3) and 5 <= sum(len(g) for _, g in inhalt) <= 6, inhalt
        return [tafeln(aufgabe, inhalt, rest[0], puffer)]
    if art == 'such':
        ziele, tipp = rest
        assert len(ziele) == 5, ziele
        s = suchbild(aufgabe, [(z, x, y, 9) for z, (x, y) in zip(ziele, PLATZ)], [], tipp, fehl='Da ist nichts.†' if nr == (7, 2) else 'Hier ist nichts Gesuchtes.')
        if nr in FLAECHEN: tippflaechen(dict(schritte=[s]), *FLAECHEN[nr])
        return [s]
    assert art == 'ue', art
    wer, antworten, tipp, reaktion = rest
    anzeige, stufen = re.search(r'Anzeige „(.+?)“†: (.+?)\.', text).groups()
    runden = re.findall(r'^- Runde \d[^:]*: „(.+?)“ Richtig: (.+?) Falsch: (.+?) · (.+)$', text, re.M)
    assert len(runden) == len(antworten) == 3, text
    return [ue(aufgabe, wer, [(e, r, [a, b], aw) for (e, r, a, b), aw in zip(runden, antworten)], tipp, anzeige=anzeige + '†', stufen=tuple(s + '†' for s in stufen.split(' → ')), reaktion=reaktion)]

if __name__ == '__main__':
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
            blk, lid = bloecke[nr], f'bs{kap:02d}_l{nr:02d}'
            text = re.search(r'\*\*Minispiel\*\*(.*?)(?=\n\*\*Auflösung)', blk, re.S)[1]
            teile = re.findall(r'^- \*\*Rätsel \d.*$', text, re.M) or [text]
            assert len(teile) == len(T[kap, nr]), lid
            schritte = [s for e, t in zip(T[kap, nr], teile) for s in uebersetzen(e, t, (kap, nr))]
            titel = re.sub(r'^Boss:\s*', '', d['titel'].strip()).replace('*', '')
            bn, lb = re.findall(r'`(bs\d\d_\d\db?_[a-z0-9-]+)\.png`', blk)
            assert bn.startswith(f'bs{kap:02d}_{nr:02d}_') and lb.startswith(f'bs{kap:02d}_{nr:02d}b_'), lid
            such = next((s for s in schritte if s['mechanik'] == 'suchbild'), None)
            for n in (bn, lb):
                if not echt(n): open(os.path.join(BILDER, n + '.svg'), 'w', encoding='utf-8').write(such_platzhalter(n, titel, such) if such and n == bn else allgemein(n, titel))
            lv = dict(id=lid, kapitel=kap, kapitelTitel=ktitel, level=nr, titel=titel, buch=BUCH, bild=pfad(bn), szene=d['szene'], sternzeit=None,
                      schritte=schritte, aufloesung=d['aufloesung'], belohnung=d['belohnung'], logbuch=d['logbuch'], bildLoesung=pfad(lb))
            assert lv['szene'] and lv['aufloesung'] and lv['belohnung'] and lv['logbuch'], lid
            if not lv['belohnung']['gegenstand']: del lv['belohnung']['gegenstand']
            lv['logbuch']['text'] = re.sub(r'\s*Sachinfo†[^.]*\.\s*$', '', lv['logbuch']['text'])
            lv['schritte'][0]['notiz'] = abschnitt(blk, 'Nachlesen')
            assert lv['schritte'][0]['notiz'], lid
            json.dump(lv, open(os.path.join(ZIEL, lid + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
            anzahl += 1
    print(f'{anzahl} Level geschrieben nach buecher/{ID}/levels')
