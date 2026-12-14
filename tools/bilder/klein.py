#!/usr/bin/env python3
"""Erzeugt Handy-Fassungen der Szenen- und Lösungsbilder: bilder/kapNN/<name>.webp → bilder/kapNN/klein/<name>.webp,
ebenso buecher/<id>/bilder/<name>.webp → buecher/<id>/bilder/klein/<name>.webp
(540×960, WebP q72). Nur fehlende oder veraltete werden neu gerechnet. Aufruf: python3 tools/bilder/klein.py"""
import glob, os, sys
try:
    from PIL import Image
except ImportError:
    sys.exit('klein.py: Pillow fehlt, Handy-Bilder übersprungen')
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
BREITE, HOEHE, Q = 540, 960, 72
neu = alt = 0
for gross in sorted(glob.glob(os.path.join(APP, 'bilder', 'kap*', '*.webp')) + glob.glob(os.path.join(APP, 'buecher', '*', 'bilder', '*.webp'))):
    ziel = os.path.join(os.path.dirname(gross), 'klein', os.path.basename(gross))
    if os.path.exists(ziel) and os.path.getmtime(ziel) >= os.path.getmtime(gross): alt += 1; continue
    os.makedirs(os.path.dirname(ziel), exist_ok=True)
    with Image.open(gross) as im:
        w, h = im.size; f = min(BREITE / w, HOEHE / h, 1)
        im.convert('RGB').resize((round(w * f), round(h * f)), Image.LANCZOS).save(ziel, 'WEBP', quality=Q, method=6)
    neu += 1
print(f'Handy-Bilder: {neu} neu, {alt} aktuell')
