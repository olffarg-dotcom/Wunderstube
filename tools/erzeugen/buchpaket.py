# Gemeinsamer Erzeuger für Buchpakete ab „Sherlock Holmes“: baut buecher/<id>/levels/*.json aus den Drehbüchern
# /mnt/project-files/buecher/<id>/texte/drehbuch-kapitel-NN.md und kurzen Spieldaten (T), dazu SVG-Platzhalter für fehlende Bilder.
# Fragen, Karten, Tafeln, Überzeugen-Runden und Wegpunkte werden aus den Drehbüchern gelesen, damit Spiel und Drehbuch nicht auseinanderlaufen.
# Aufruf aus einer Datei je Buch (Muster: sherlock_holmes.py), danach hoertexte.py und node tools/bundle.mjs. † = ohne Buchgrundlage (im Spiel ausgeblendet).
#
# Spieldaten je Level: T[Kapitel, Level] = [Eintrag je Minispiel]
#   ('fragen', Aufgabe, [Tipp je Frage]) · ('leiste', Tipp) · ('brett', Tipp)
#   ('ue', Aufgabe, Gegenüber, Anzeige, Stufen, [Antwort je Runde], Tipp, Reaktion)
#   ('folge', Aufgabe, Wort, Glieder, Tipp) · ('such', Aufgabe, [fünf Namen], Tipp) · ('kurs', Aufgabe, [Feld (x, y) je Wegpunkt], Sperrzonen, Tipp)
import glob, json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from ts_daten import fragen, reihe, tafeln, sperren, zeichen, FREI
from zm_mech import ue, abfolge, kurs, suchbild, tippflaechen
from drehbuch import lies
from platzhalter_k02 import allgemein, marke, KOPF, W, H, X, Y
APP = os.path.join(HIER, '..', '..')
ENDUNGEN = ('webp', 'jpg', 'png')
# vorläufige Tippflächen auf den Platzhaltern (x, y, r in %), bis FLAECHEN nach den fertigen Bildern gefüllt wird
PLATZ = [(26, 24, 11), (72, 30, 11), (47, 50, 11), (25, 74, 11), (74, 76, 11)]

def abschnitt(blk, name):
    m = re.search(r'\*\*' + name + r'\*\*[^\n]*\n(.*?)(?=\n\*\*|\n---|\Z)', blk, re.S)
    return m.group(1).strip() if m else None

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
    """Kurzform aus T + Minispiel-Text des Drehbuchs → Schritte"""
    art, *rest = eintrag
    puffer = int((re.search(r'(?:Zuglimit|Puffer) \+(\d+)', text) or [0, 3])[1])
    zeile = (re.search(r'^- (.+)$', text, re.M) or [0, ''])[1].replace('†', '')
    if art == 'fragen':
        aufgabe, tipps = rest
        gefunden = re.findall(r'^\d\. (.+?) → \*\*(.+?)\*\* · falsch: (.+?) · (.+)$', text, re.M)
        assert 1 <= len(gefunden) == len(tipps) <= 3, text
        # Der Punkt am Zeilenende gehört nur dann zur Antwort, wenn auch die anderen Antworten Sätze sind
        ende = lambda a, b, r: b.strip() if b.strip()[-1] in '!?“' or r[-1] in '.!?' or a[-1] in '.!?' else b.strip().rstrip('.')
        return fragen(aufgabe, *[(f, r, [a, ende(a, b, r)], t) for (f, r, a, b), t in zip(gefunden, tipps)])
    if art == 'leiste':
        karten = re.search(r'^- Reihenfolge: (.+)$', text, re.M)[1].split(' → ')
        assert len(karten) == 6, karten
        return [reihe(zeile, [gross(k) for k in karten], rest[0], puffer)]
    if art == 'brett':
        gruppen = re.findall(r'^- Tafel \*\*(.+?):\*\* (.+)$', text, re.M)
        inhalt = [(gross(n), [karte(t) for t in g.split(' · ')]) for n, g in gruppen]
        assert len(inhalt) in (2, 3) and sum(len(g) for _, g in inhalt) == 6, inhalt
        return [tafeln(zeile, inhalt, rest[0], puffer)]
    if art == 'folge':
        aufgabe, wort, glieder, tipp = rest
        return [zeichen(abfolge(aufgabe, glieder, [3, 4, 5], tipp), wort)]
    if art == 'such':
        aufgabe, namen, tipp = rest
        zahl = len(re.split(r' · ', re.search(r'^- .*?: (.+)$', text, re.M)[1]))
        assert len(namen) == zahl == 5, (namen, text)
        return [suchbild(aufgabe, [(n, *p) for n, p in zip(namen, PLATZ)], [], tipp, fehl='Hier ist nichts Gesuchtes.')]
    if art == 'kurs':
        aufgabe, felder, zonen, tipp = rest
        punkte = re.search(r'^- Wegpunkte†?: (.+?)\.?$', text, re.M)[1].split(' · ')
        namen = [gross(re.sub(r'^\d ', '', p)) for p in punkte]
        assert len(namen) == len(felder) == 6, namen
        return [kurs(aufgabe, 7, 10, [(x, y, n) for (x, y), n in zip(felder, namen)], sperren(*zonen), puffer, tipp, FREI)]
    assert art == 'ue', art
    aufgabe, wer, anzeige, stufen, antworten, tipp, reaktion = rest
    runden = re.findall(r'^- Runde \d: „(.+?)“†? Richtig: (.+?) Falsch†: (.+?) · (.+)$', text, re.M)
    assert len(runden) == len(antworten) == 3, text
    return [ue(aufgabe, wer, [(e, r, [a, b], aw) for (e, r, a, b), aw in zip(runden, antworten)], tipp, anzeige=anzeige, stufen=stufen, reaktion=reaktion)]

def bauen(ID, BUCH, vor, T, kapitel, flaechen=None):
    """vor: Präfix der Level-IDs (zwei Buchstaben) · flaechen: {(Kapitel, Level): (ziele, stoerer)} nach den fertigen Bildern"""
    ziel, bilder = os.path.join(APP, 'buecher', ID, 'levels'), os.path.join(APP, 'buecher', ID, 'bilder')
    texte = f'/mnt/project-files/buecher/{ID}/texte'
    def echt(name): return next((e for e in ENDUNGEN if os.path.exists(os.path.join(bilder, f'{name}.{e}'))), None)
    def pfad(name): return f'buecher/{ID}/bilder/{name}.{echt(name) or "svg"}'
    os.makedirs(ziel, exist_ok=True); os.makedirs(bilder, exist_ok=True)
    for f in glob.glob(os.path.join(ziel, '*.json')) + glob.glob(os.path.join(bilder, '*.svg')): os.remove(f)
    anzahl = 0
    for kap in range(1, kapitel + 1):
        weg = f'{texte}/drehbuch-kapitel-{kap:02d}.md'
        D, roh = lies(weg), open(weg, encoding='utf-8').read()
        ktitel = re.search(r'^# .*Drehbuch Kapitel \d+ „(.+)“', roh, re.M).group(1)
        assert sorted(D) == sorted(l for k, l in T if k == kap), kap
        bloecke = re.split(r'\n## Level \d+ – ', roh)
        for nr, d in D.items():
            blk, lid = bloecke[nr], f'{vor}{kap:02d}_l{nr:02d}'
            spiele = re.findall(r'\*\*Minispiel(?: \d)?\*\*(.*?)(?=\n\*\*)', blk, re.S)
            assert len(spiele) == len(T[kap, nr]), lid
            schritte = [s for e, text in zip(T[kap, nr], spiele) for s in uebersetzen(e, text)]
            if flaechen and (kap, nr) in flaechen: tippflaechen(dict(schritte=schritte), *flaechen[kap, nr])
            titel = re.sub(r'^Boss:\s*', '', d['titel'].strip())
            bn, lb = re.findall(r'`(' + vor + r'\d\d_\d\db?_[a-z0-9-]+)\.png`', blk)
            assert bn.startswith(f'{vor}{kap:02d}_{nr:02d}_') and lb.startswith(f'{vor}{kap:02d}_{nr:02d}b_'), lid
            such = next((s for s in schritte if s['mechanik'] == 'suchbild'), None)
            for n in (bn, lb):
                if not echt(n): open(os.path.join(bilder, n + '.svg'), 'w', encoding='utf-8').write(such_platzhalter(n, titel, such) if such and n == bn else allgemein(n, titel))
            lv = dict(id=lid, kapitel=kap, kapitelTitel=ktitel, level=nr, titel=titel, buch=BUCH, bild=pfad(bn), szene=d['szene'], sternzeit=None,
                      schritte=schritte, aufloesung=d['aufloesung'], belohnung=d['belohnung'], logbuch=d['logbuch'], bildLoesung=pfad(lb))
            assert lv['szene'] and lv['aufloesung'] and lv['belohnung'] and lv['logbuch'], lid
            if not lv['belohnung']['gegenstand']: del lv['belohnung']['gegenstand']
            tb = re.search(r'\*\*Belohnung:\*\*[^\n]*Titel „([^“]+)“', blk)
            if tb: lv['belohnung']['titel'] = tb.group(1)
            lv['logbuch']['text'] = re.sub(r'\s*(Sachinfo†|Quelle: Buch)\.\s*$', '', lv['logbuch']['text'])
            lv['schritte'][0]['notiz'] = abschnitt(blk, 'Nachlesen')
            assert lv['schritte'][0]['notiz'], lid
            json.dump(lv, open(os.path.join(ziel, lid + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
            anzahl += 1
    print(f'{anzahl} Level geschrieben nach buecher/{ID}/levels')
