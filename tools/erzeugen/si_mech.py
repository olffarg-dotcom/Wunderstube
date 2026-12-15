# Kurzformen der Minispiel-Schritte für die Schatzinsel (wie in poe.py). † = ohne Buchgrundlage.
import os, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from gemeinsam import leiste, brett, stroemung, zahl
from kurshilfe import min_zuege
St = 'stuetzt'

def auswahl(aufgabe, frage, richtig, falsch, tipp, merktext=None, merkMs=8000):
    s = dict(mechanik='auswahl', aufgabe=aufgabe, frage=frage, optionen=[dict(text=richtig, richtig=True)] + [dict(text=t) for t in falsch], tipps=[tipp])
    if merktext: s.update(merktext=merktext, merkMs=merkMs)
    return s

def abfolge(aufgabe, schritte, runden, tipp, ms=1600):
    return dict(mechanik='abfolge', aufgabe=aufgabe, bewegungen=schritte, runden=runden, anzeigeMs=ms, tipps=[tipp])

def ueberzeugen(aufgabe, gegenueber, anzeige, stufen, reaktion, runden, tipp, feste=None):
    s = dict(mechanik='ueberzeugen', aufgabe=aufgabe, gegenueber=gegenueber, anzeige=anzeige, stufen=stufen, reaktion=reaktion,
             runden=[dict(einwand=e, karten=[dict(text=r, richtig=True)] + [dict(text='† ' + f) for f in fa], antwort=a) for e, r, fa, a in runden], tipps=[tipp])
    if feste: s['festeHaltung'] = feste
    return s

def kurs(aufgabe, breite, hoehe, wegpunkte, sperren, puffer, tipp, hinweis):
    k = dict(mechanik='kurs', aufgabe=aufgabe, breite=breite, hoehe=hoehe, wegpunkte=[dict(x=x, y=y, name=n) for x, y, n in wegpunkte],
             sperren=[dict(x=x, y=y, kurz=kz, name=n) for x, y, kz, n in sperren], zuglimitPuffer=puffer, rasterHinweis=hinweis, tipps=[tipp])
    k['minZuege'] = min_zuege(k)
    return k

def suchbild(aufgabe, ziele, stoerer, tipp, fehl='Hier ist nichts zu finden.', frei=None):
    return dict(mechanik='suchbild', aufgabe=aufgabe, ziele=[dict(id=f'z{i}', name=n, x=x, y=y, r=r) for i, (n, x, y, r) in enumerate(ziele, 1)],
                stoerer=[dict(name=n, x=x, y=y, r=r) for n, x, y, r in stoerer], freiflaechen=frei or [], freiText='Hier ist nichts Besonderes.', fehlText=fehl, tipps=[tipp])

def nirgends(schritt, *texte):
    """Brett: zusätzliche Karten, die auf keine Tafel passen (Fach „Passt nirgends“)."""
    schritt['karten'] += [dict(text=t, passt=[]) for t in texte]
    return schritt

def bonus(schritt, perlen=1):
    schritt.update(bonus=True, perlen=perlen)
    return schritt

def flaeche(eintrag):
    """Ein Suchbild-Eintrag: (name, x, y, r) als Kreis oder (name, (x0, y0, x1, y1)[, …]) als Rechteck(e) in Bild-%.
    Rechtecke umranden den ganzen Gegenstand; x, y ist dann die Mitte des ersten Rechtecks (für Marke und Test)."""
    n, *rest = eintrag
    if len(rest) == 3 and all(isinstance(v, (int, float)) for v in rest):
        x, y, r = rest
        return dict(name=n, x=x, y=y, r=r)
    boxen = [b for b in rest]
    if len(boxen) == 1 and isinstance(boxen[0], list):
        boxen = boxen[0]
    fl = [dict(x=x0, y=y0, w=round(x1 - x0, 1), h=round(y1 - y0, 1)) for x0, y0, x1, y1 in boxen]
    f = fl[0]
    # r: Ersatzkreis für ältere Spielfassungen, die flaechen noch nicht kennen (App lief noch, Daten schon neu)
    r = round(max(3, min(f['w'] / 2, f['h'] / 2 * 16 / 9)), 1)
    return dict(name=n, x=round(f['x'] + f['w'] / 2, 1), y=round(f['y'] + f['h'] / 2, 1), r=r, flaechen=fl)

def tippflaechen(lvl, ziele, stoerer):
    """Setzt die Suchbild-Tippflächen eines Levels nach dem echten Bild (Kreis oder Rechtecke in Prozent)."""
    s = next(s for s in lvl['schritte'] if s['mechanik'] == 'suchbild')
    s['ziele'] = [dict(id=f'z{i}', **flaeche(e)) for i, e in enumerate(ziele, 1)]
    s['stoerer'] = [flaeche(e) for e in stoerer]
