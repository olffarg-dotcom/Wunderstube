# Übernimmt fertige Bilder (aus serie.py) ins Spiel: ausgefranste Papierränder abschneiden, auf 756×1344 verkleinern, als WebP speichern.
# Aufruf: python3 tools/bilder/einbauen.py QUELLORDNER ZIELORDNER [Rand in %, Standard 4.5]   (Referenzbilder ref_… bleiben draußen)
# Danach den Erzeuger des Buches laufen lassen (nimmt WebP statt Platzhalter) und node tools/bundle.mjs.
import glob, os, sys
from PIL import Image
QUELLE, ZIEL = sys.argv[1:3]; RAND = float(sys.argv[3] if len(sys.argv) > 3 else 4.5) / 100
os.makedirs(ZIEL, exist_ok=True); anzahl = 0
for weg in sorted(glob.glob(os.path.join(QUELLE, '*.jpg')) + glob.glob(os.path.join(QUELLE, '*.png'))):
    name = os.path.splitext(os.path.basename(weg))[0]
    if name.startswith('ref_'): continue
    ziel = os.path.join(ZIEL, name + '.webp')
    if os.path.exists(ziel) and os.path.getmtime(ziel) > os.path.getmtime(weg): continue
    b = Image.open(weg).convert('RGB'); w, h = b.size
    b = b.crop((round(w * RAND), round(h * RAND), round(w * (1 - RAND)), round(h * (1 - RAND))))
    w, h = b.size  # genau 9:16
    if w * 16 > h * 9: x = (w - h * 9 / 16) / 2; b = b.crop((round(x), 0, round(w - x), h))
    else: y = (h - w * 16 / 9) / 2; b = b.crop((0, round(y), w, round(h - y)))
    b.resize((756, 1344), Image.LANCZOS).save(ziel, quality=84, method=6); anzahl += 1
print(f'{anzahl} Bilder übernommen')
