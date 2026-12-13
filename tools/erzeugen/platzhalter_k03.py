# Platzhalterbilder Kapitel 3 (SVG, 9:16), bis die echten Bilder vorliegen.
# L2 (Suchbild): Salon schematisch, Fundstellen und Störer an denselben Stellen wie die Tippflächen in k03_daten.py.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from k03_daten import BILD, TITEL, SUCH2
from platzhalter_k02 import allgemein, marke, KOPF, W, H, X, Y
ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'bilder', 'kap03')
def salon():
    s = KOPF + f'<rect width="{W}" height="{H}" fill="#2a2420"/><rect y="{Y(70)}" width="{W}" height="{Y(30)}" fill="#3a2e24"/>'
    z = {t['id']: t for t in SUCH2['ziele']}
    for st in SUCH2['stoerer'][:3]:  # Gemälde
        s += f'<rect x="{X(st["x"])-80}" y="{Y(st["y"])-90}" width="160" height="180" fill="#5b4a33" stroke="#b08a2e" stroke-width="10"/>'
    for st in SUCH2['stoerer'][3:5]:  # Statuen
        s += f'<ellipse cx="{X(st["x"])}" cy="{Y(st["y"])-60}" rx="26" ry="30" fill="#c9c2b4"/><rect x="{X(st["x"])-34}" y="{Y(st["y"])-30}" width="68" height="200" rx="20" fill="#c9c2b4"/>'
    o = SUCH2['stoerer'][5]  # Orgel-Piano
    s += f'<rect x="{X(o["x"])-120}" y="{Y(o["y"])-70}" width="240" height="140" fill="#1c1410" stroke="#6b5a40" stroke-width="6"/>'
    s += ''.join(f'<rect x="{X(o["x"])-110+i*22}" y="{Y(o["y"])-60}" width="12" height="60" fill="#8a7a5a"/>' for i in range(10))
    m = z['muschel']; s += f'<path d="M{X(m["x"])-130} {Y(m["y"])} Q{X(m["x"])} {Y(m["y"])+130} {X(m["x"])+130} {Y(m["y"])} Z" fill="#e8d8c0" stroke="#a08870" stroke-width="6"/>'
    s += f'<path d="M{X(m["x"])} {Y(m["y"])} q-10 -120 0 -140 q10 20 0 140" fill="#9fc3d0" opacity=".7"/>'
    for g in ('glas1', 'glas2', 'glas3'):
        t = z[g]; s += f'<rect x="{X(t["x"])-70}" y="{Y(t["y"])-45}" width="140" height="90" fill="#7fa7b0" fill-opacity=".35" stroke="#b07a3e" stroke-width="6"/>'
        s += f'<circle cx="{X(t["x"])-25}" cy="{Y(t["y"])+10}" r="16" fill="#d9a5a0"/><circle cx="{X(t["x"])+25}" cy="{Y(t["y"])+10}" r="14" fill="#e0d090"/>'
    for p in ('perlen1', 'perlen2'):
        t = z[p]; s += ''.join(f'<circle cx="{X(t["x"])-45+i*15}" cy="{Y(t["y"])+ (abs(i-3)*6)}" r="8" fill="#f0e8f0"/>' for i in range(7))
    return s + marke('k03_02', TITEL[2]) + '</svg>'
os.makedirs(ZIEL, exist_ok=True)
for nr, name in BILD.items():
    open(os.path.join(ZIEL, name + '.svg'), 'w', encoding='utf-8').write(salon() if nr == 2 else allgemein(name, TITEL[nr]))
    print(name)
