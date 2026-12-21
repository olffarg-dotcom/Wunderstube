# Gemeinsame Bausteine der Kapitel-Erzeuger ab Kapitel 5: Drehbuch lesen, Level-JSON schreiben, Leiste/Brett/Strömung kurz notieren.
import json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from drehbuch import lies
from bildpfade import loesungsbild
APP = os.path.join(HIER, '..', '..'); ZIEL = os.path.join(APP, 'levels')

def drehbuch(kap):
    for pfad in (f'/mnt/project-files/buecher/nautilus/texte/drehbuch-kapitel-{kap}.md', f'/mnt/project-files/buecher/nautilus/texte/drehbuch-kapitel-{kap}.md'):
        if os.path.exists(pfad): return lies(pfad)
    raise SystemExit(f'Drehbuch Kapitel {kap} fehlt')

def leiste(aufgabe, glieder, stoer, tipp, schluss='Schluss', labels=None):
    """Form C: glieder in richtiger Reihenfolge; labels ersetzt die Platznamen (z. B. Jahreszahlen)."""
    plaetze = [dict(id=f'g{i}', label=(labels[i - 1] if labels else f'{i}.')) for i in range(1, len(glieder) + 1)]
    if schluss and not labels: plaetze[-1]['label'] = schluss
    karten = [dict(id=f'k{i}', platz=f'g{i}', text=t) for i, t in enumerate(glieder, 1)] + [dict(id=f's{i}', platz=None, text=t) for i, t in enumerate(stoer, 1)]
    return dict(mechanik='sortieren-c', aufgabe=aufgabe, plaetze=plaetze, karten=karten, minZuege=len(glieder), zuglimitPuffer=2, tipps=[tipp])

def brett(aufgabe, tafeln, karten, tipp, art='widerlegt'):
    """Form B: tafeln [(id, name)], karten [(text, tafel-id)]."""
    return dict(mechanik='sortieren-b', aufgabe=aufgabe, tafeln=[dict(id=i, name=n) for i, n in tafeln],
                karten=[dict(text=t, passt=[dict(tafel=f, art=art)]) for t, f in karten], minZuege=len(karten), zuglimitPuffer=2, tipps=[tipp])

RICHT = ['links', 'rechts', 'oben', 'unten']
def stroemung(aufgabe, faecher, karten, tipp, tempo=2):
    """Form A: faecher [(id, name, symbol)], karten [(text, fach-id)]."""
    return dict(mechanik='sortieren-a', aufgabe=aufgabe, tempo=tempo,
                faecher=[dict(id=i, name=n, symbol=s, richtung=RICHT[j]) for j, (i, n, s) in enumerate(faecher)],
                karten=[dict(text=t, fach=f) for t, f in karten], tipps=[tipp])

def zahl(aufgabe, frage, vor, nach, loesung, tipp, stellen=None):
    return dict(mechanik='zahlenrad', ohneZeit=True, aufgabe=aufgabe, frage=frage, vorText=vor, nachText=nach,
                loesung=loesung, stellen=stellen or len(str(loesung)), tipps=[tipp])

def schreibe(kap, kaptitel, BUCH, S, WISSEN, BILD, titel_belohnung=None):
    D = drehbuch(kap)
    for nr, extra in S.items():
        d = D[nr]
        webp = os.path.join(APP, 'bilder', f'kap{kap:02d}', BILD[nr] + '.webp')
        bild = f'bilder/kap{kap:02d}/{BILD[nr]}.' + ('webp' if os.path.exists(webp) else 'svg')
        lv = dict(id=f'k{kap:02d}_l{nr:02d}', kapitel=kap, kapitelTitel=kaptitel, level=nr,
                  titel=re.sub(r'\s*\(Kap\..*\)$', '', d['titel']), buch=BUCH[nr], bild=bild,
                  szene=d['szene'], **{'sternzeit': None, **extra}, aufloesung=d['aufloesung'], belohnung=d['belohnung'], logbuch=d['logbuch'])
        if not lv['belohnung']['gegenstand']: del lv['belohnung']['gegenstand']
        if titel_belohnung and nr in titel_belohnung: lv['belohnung']['titel'] = titel_belohnung[nr]
        lb = loesungsbild(kap, nr)
        if lb: lv['bildLoesung'] = lb
        lv['schritte'][0]['notiz'] = WISSEN[nr]
        for s in lv['schritte']:
            if s['mechanik'] == 'sortieren-c': assert s['minZuege'] == sum(1 for k in s['karten'] if k['platz']), lv['id']
        json.dump(lv, open(os.path.join(ZIEL, lv['id'] + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(lv['id'], lv['titel'], bild)

def platzhalter(kap, BILD, TITEL):
    from platzhalter_k02 import allgemein
    ziel = os.path.join(APP, 'bilder', f'kap{kap:02d}'); os.makedirs(ziel, exist_ok=True)
    for nr, name in BILD.items():
        if os.path.exists(os.path.join(ziel, name + '.webp')): continue
        open(os.path.join(ziel, name + '.svg'), 'w', encoding='utf-8').write(allgemein(name, TITEL[nr].replace('„', '').replace('“', '')))
