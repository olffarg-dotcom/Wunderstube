# Vorlesetexte = angezeigter Spieltext (Regel Florian 18.12.2026: Gelesenes und Gehörtes müssen wortgleich sein).
# Liest Szene und Auflösung jedes Levels (Nautilus: levels/*.json, sonst buecher/<buch>/levels/*.json) und schreibt
# buecher/<buch>/hoertexte.json, aus der die Vertonung (tools/hoerfassung) und das Hörbuch im Spiel lesen.
# Nur was man nicht vorlesen kann, fällt weg: † (wird auch im Spiel nicht gezeigt), Sternchen der Hervorhebung und
# die Zeichenkette der Geheimschrift im Goldkäfer (gk_l12), die im Spiel als Bildtext steht.
# Aufruf: python3 tools/erzeugen/hoertexte.py (auch aus tools/bundle.mjs).
import glob, json, os, re
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
BUECHER = {'nautilus': 'levels', 'poe': 'buecher/poe/levels', 'schatzinsel': 'buecher/schatzinsel/levels',
           'silbersee': 'buecher/silbersee/levels', 'zeitmaschine': 'buecher/zeitmaschine/levels'}
GEHEIMSCHRIFT = re.compile(r':\s*„[0-9†‡*;:()?.+\-–¶\]\[I]{20,}“')


def vorlese(t):
    t = GEHEIMSCHRIFT.sub('', t or '')
    t = re.sub(r'^† ?', '', t); t = re.sub(r' ?†', '', t)
    t = t.replace('**', '').replace('*', '')
    return re.sub(r'\s+', ' ', t).strip()


for buch, ordner in BUECHER.items():
    dateien = sorted(glob.glob(os.path.join(APP, ordner, '*.json')))
    if not dateien: continue
    texte = {}
    for pfad in dateien:
        lv = json.load(open(pfad, encoding='utf-8'))
        texte[lv['id']] = {f: vorlese(lv.get(f)) for f in ('szene', 'aufloesung') if lv.get(f)}
    open(os.path.join(APP, 'buecher', buch, 'hoertexte.json'), 'w', encoding='utf-8').write(
        json.dumps(texte, ensure_ascii=False, indent=0) + '\n')  # bundle.mjs fügt sie als lv.hoer in die Kapiteldateien ein
    print(f'Hörtexte {buch}: {len(texte)} Level aus dem Spieltext')
