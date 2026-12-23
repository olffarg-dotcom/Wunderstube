# Erzeugt das Buchpaket „auf-zwei-planeten“: buecher/auf-zwei-planeten/levels/*.json aus den Drehbüchern drehbuch-kapitel-01.md … -14.md
# (/mnt/project-files/buecher/auf-zwei-planeten/texte/) + Spieldaten zp_daten.py, dazu SVG-Platzhalter unter buecher/auf-zwei-planeten/bilder/ für fehlende Bilder.
# Fragen, Karten, Tafeln und Überzeugen-Runden werden aus den Drehbüchern gelesen, damit Spiel und Drehbuch nicht auseinanderlaufen.
# Danach: python3 tools/erzeugen/original_weitere.py 4500 auf-zwei-planeten (Bilder im Original-Hörbuch) && node tools/bundle.mjs.  † = ohne Buchgrundlage (im Spiel ausgeblendet).
# Quelle: Kurd Laßwitz, „Auf zwei Planeten“, Erstausgabe Felber, Weimar 1897 (Deutsches Textarchiv).
import glob, json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from zp_daten import T
from ts_daten import fragen, reihe, tafeln
from zm_mech import ue
from drehbuch import lies
from platzhalter_k02 import allgemein, marke, KOPF, W, H, X, Y
APP = os.path.join(HIER, '..', '..'); ID = 'auf-zwei-planeten'; BUCH = 'Auf zwei Planeten (Kurd Laßwitz)'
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

def karte(t):
    """Kartentext: ganze Sätze behalten ihren Punkt, Stichworte nicht."""
    t = t.strip(); satz = t[0].isupper() and t.count(' ') >= 3 or t.startswith('„')
    return t if satz else gross(t)

def uebersetzen(eintrag, text):
    """Kurzform aus zp_daten.py + Minispiel-Text des Drehbuchs → Schritte"""
    zeile = re.search(r'^- (.+)$', text, re.M)
    zeile = re.sub(r' Anzeige „.*', '', zeile[1]) if zeile else None
    if isinstance(eintrag, dict):
        if eintrag['mechanik'] in ('abfolge', 'kurs'): eintrag['aufgabe'] = zeile.replace('†', '')
        if eintrag['mechanik'] == 'kurs':
            namen = [n.strip().lower() for n in re.search(r'der Reihe nach: (.+?)\. Sperr', text)[1].split('→')]
            assert namen == [w['name'].lower() for w in eintrag['wegpunkte']], (namen, eintrag['wegpunkte'])
            assert eintrag['zuglimitPuffer'] == int(re.search(r'Puffer \+(\d)', text)[1]), text
        return [eintrag]
    art, *rest = eintrag
    aufgabe = rest.pop(0) if art == 'fragen' else zeile
    puffer = int((re.search(r'(?:Zuglimit|Puffer) \+(\d+)', text) or [0, 3])[1])
    if art == 'fragen':
        gefunden = re.findall(r'^\d\. (.+?) → \*\*(.+?)\*\* · falsch: (.+?) · (.+)$', text, re.M)
        assert len(gefunden) == len(rest[0]) == 3, text
        return fragen(aufgabe, *[(f, r, [a, b.strip() if re.search(r'[!?]$', b) or r.endswith('.') else b.strip().rstrip('.')], t) for (f, r, a, b), t in zip(gefunden, rest[0])])
    if art == 'leiste':
        karten = re.search(r'^- Reihenfolge: (.+)$', text, re.M)[1].split(' → ')
        assert len(karten) == 6, karten
        return [reihe(aufgabe, [gross(k) for k in karten], rest[0], puffer)]
    if art == 'brett':
        gruppen = re.findall(r'^- Tafel \*\*(.+?):\*\* (.+)$', text, re.M)
        inhalt = [(gross(n), [karte(t) for t in g.split(' · ')]) for n, g in gruppen]
        assert len(inhalt) in (2, 3) and sum(len(g) for _, g in inhalt) == 6, inhalt
        return [tafeln(aufgabe, inhalt, rest[0], puffer)]
    assert art == 'ue', art
    wer, antworten, tipp, reaktion = rest
    anzeige, stufen = re.search(r'Anzeige „(.+?)“†: (.+?)\.', text).groups(); stufen = tuple(x.strip() + '†' for x in stufen.split('→'))
    runden = re.findall(r'^- Runde \d: „(.+?)“†? Richtig: (.+?) Falsch†: (.+?) · (.+)$', text, re.M)
    assert len(runden) == len(antworten) == 3, text
    return [ue(aufgabe, wer, [(e, r, [a, b], aw) for (e, r, a, b), aw in zip(runden, antworten)], tipp, anzeige=anzeige + '†', stufen=stufen, reaktion=reaktion)]

os.makedirs(ZIEL, exist_ok=True); os.makedirs(BILDER, exist_ok=True)
for f in glob.glob(os.path.join(ZIEL, '*.json')) + glob.glob(os.path.join(BILDER, '*.svg')): os.remove(f)
anzahl = 0
for kap in range(1, 15):
    weg = f'{TEXTE}/drehbuch-kapitel-{kap:02d}.md'
    D, roh = lies(weg), open(weg, encoding='utf-8').read()
    ktitel = re.search(r'^# .*Drehbuch Kapitel \d+ „([^“]+)“', roh, re.M).group(1)
    assert sorted(D) == sorted(l for k, l in T if k == kap), kap
    bloecke = re.split(r'\n## Level \d+ – ', roh)
    for nr, d in D.items():
        blk, lid = bloecke[nr], f'zp{kap:02d}_l{nr:02d}'
        spiele = re.findall(r'\*\*Minispiel(?: \d)?\*\*(.*?)(?=\n\*\*)', blk, re.S)
        assert len(spiele) == len(T[kap, nr]), lid
        schritte = [s for e, text in zip(T[kap, nr], spiele) for s in uebersetzen(e, text)]
        titel = re.sub(r'^Boss:\s*', '', d['titel'].strip())
        bn, lb = re.findall(r'`(zp\d\d_\d\db?_[a-z0-9-]+)\.png`', blk)
        assert bn.startswith(f'zp{kap:02d}_{nr:02d}_') and lb.startswith(f'zp{kap:02d}_{nr:02d}b_'), lid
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
