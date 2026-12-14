# Kurzformen der Minispiel-Schritte für den Schatz im Silbersee (auf Grundlage von si_mech.py). † = ohne Buchgrundlage.
from si_mech import *

def wahl(frage, richtig, falsch, tipp, aufgabe='Entscheide wie die Westmänner.', merktext=None, merkMs=8000):
    """„Wahl“ aus dem Drehbuch: eine Frage, eine richtige und zwei falsche Antworten."""
    return auswahl(aufgabe, frage, richtig, falsch, tipp, merktext=merktext, merkMs=merkMs)

def blitz(aufgabe, merktext, fragen, tipp, ms=9000):
    """Blitzbild als kurz eingeblendete Beschreibung, danach Fragen (je Frage ein Auswahl-Schritt)."""
    out = []
    for i, (frage, richtig, falsch) in enumerate(fragen):
        out.append(auswahl(aufgabe if i == 0 else 'Was hast du gesehen?', frage, richtig, falsch, tipp, merktext=merktext if i == 0 else None, merkMs=ms))
    return out

def ue(aufgabe, wer, runden, tipp, feste=None, anzeige='Haltung†', stufen=('ablehnend†', 'zögernd†', 'überzeugt†'), reaktion='† Er hört zu.'):
    return ueberzeugen(aufgabe, wer, anzeige, list(stufen), reaktion, runden, tipp, feste=feste)

def mehrfach(schritt, text, *tafeln, art=St):
    """Brett: eine Karte passt auf mehrere Tafeln (jede genannte Zuordnung zählt)."""
    schritt['karten'].append(dict(text=text, passt=[dict(tafel=t, art=art) for t in tafeln]))
    schritt['minZuege'] = len(schritt['karten'])
    return schritt
