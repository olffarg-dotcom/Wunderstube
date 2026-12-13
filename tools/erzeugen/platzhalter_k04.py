# Platzhalterbilder Kapitel 4 (SVG, 9:16), bis die echten Bilder vorliegen.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from k04_daten import BILD, TITEL
from platzhalter_k02 import allgemein
ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'bilder', 'kap04')
os.makedirs(ZIEL, exist_ok=True)
for nr, name in BILD.items():
    open(os.path.join(ZIEL, name + '.svg'), 'w', encoding='utf-8').write(allgemein(name, TITEL[nr].replace('„', '').replace('“', '')))
    print(name)
