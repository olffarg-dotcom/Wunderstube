# Kurzformen der Minispiel-Schritte für „Die Zeitmaschine“ (auf Grundlage von ss_mech.py / si_mech.py). † = ohne Buchgrundlage.
from ss_mech import *

def wahl(frage, richtig, falsch, tipp, aufgabe='Entscheide wie der Zeitreisende.', merktext=None, merkMs=8000):
    """„Wahl“ aus dem Drehbuch: eine Frage, eine richtige und zwei falsche Antworten."""
    return auswahl(aufgabe, frage, richtig, falsch, tipp, merktext=merktext, merkMs=merkMs)

def zuordnen(aufgabe, paare, tipp):
    """Zuordnen (Form C mit beschrifteten Plätzen): paare [(links, rechts)] – die rechte Seite wird auf die linke gelegt."""
    s = leiste(aufgabe, [r for _, r in paare], [], tipp, labels=[l for l, _ in paare])
    return s

def blitzbild(aufgabe, merk, faecher, karten, stoerer, durchgaenge, tipp, ms=9000, wort='Merkmal', frage='Wohin gehört es?', nein='nicht gesehen†'):
    """Blitzbild (Mechanik 9 Form B): faecher [(id, name)], karten [(text, fach)], stoerer [text] → Fach „nein“.
    Je Fach ein Steckbrief; gezeigt werden in jedem Durchgang nur die abgefragten Merkmale."""
    f = [dict(id=i, name=n) for i, n in faecher]
    k = [dict(text=t, fach=fa) for t, fa in karten] + [dict(text=t, fach='nein', distraktor=True) for t in stoerer]
    if stoerer: f.append(dict(id='nein', name=nein))
    assert sum(durchgaenge) == len(k), (durchgaenge, len(k))
    return dict(mechanik='blitzbild', aufgabe=aufgabe, merkText=merk, kartenWort=wort, frageText=frage,
                steckbriefe=[dict(titel=n, faecher=[i]) for i, n in faecher], faecher=f, karten=k,
                durchgaenge=durchgaenge, anzeigeMs=ms, tipps=[tipp])
