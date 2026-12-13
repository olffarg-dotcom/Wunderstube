# Platzhalterbilder für Kapitel 2 (SVG, 9:16), bis die echten Bilder vorliegen.
# Für die Suchbilder L2 und L4 werden die Fundstellen schematisch gezeichnet – an denselben Stellen wie die Tippflächen in k02.py.
# Kommen die echten Bilder, müssen die Tippflächen in k02.py neu eingetragen werden (mechaniken-v0.1, Abschn. 9).
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from k02_daten import BILD, TITEL, SUCH2, SUCH4
ZIEL = os.path.join(os.path.dirname(__file__), '..', '..', 'bilder', 'kap02')
W, H = 900, 1600
X = lambda p: round(p * W / 100); Y = lambda p: round(p * H / 100)
KOPF = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">'
def marke(nr, titel):
    return (f'<text x="450" y="70" font-family="Georgia,serif" font-size="34" fill="#efe4cc" opacity=".75" text-anchor="middle">Platzhalter – Bild {nr} folgt</text>'
            f'<text x="450" y="112" font-family="Georgia,serif" font-size="28" fill="#efe4cc" opacity=".6" text-anchor="middle">{titel}</text>')
def allgemein(nr, titel):
    return (KOPF + '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3d48"/><stop offset="1" stop-color="#121b21"/></linearGradient></defs>'
            f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
            + ''.join(f'<path d="M0 {y} Q225 {y-18} 450 {y} T900 {y}" stroke="#efe4cc" stroke-opacity=".08" stroke-width="3" fill="none"/>' for y in range(200, 1600, 60))
            + f'<text x="450" y="760" font-family="Georgia,serif" font-size="60" fill="#efe4cc" opacity=".55" text-anchor="middle">Bild folgt</text>'
            f'<text x="450" y="840" font-family="Georgia,serif" font-size="34" fill="#efe4cc" opacity=".55" text-anchor="middle">{titel}</text>'
            f'<text x="450" y="900" font-family="monospace" font-size="28" fill="#efe4cc" opacity=".45" text-anchor="middle">{nr}</text></svg>')
def figur(x, ykopf, yfuss, farbe='#0b1014', knie=False):
    k = f'<circle cx="{X(x)}" cy="{Y(ykopf)}" r="34" fill="{farbe}"/>'
    rumpf = Y(ykopf) + 34; fuss = Y(yfuss)
    k += f'<path d="M{X(x)-48} {rumpf+10} Q{X(x)} {rumpf-6} {X(x)+48} {rumpf+10} L{X(x)+40} {fuss - (60 if knie else 0)} L{X(x)-40} {fuss - (60 if knie else 0)} Z" fill="{farbe}"/>'
    if knie: k += f'<rect x="{X(x)-60}" y="{fuss-60}" width="120" height="60" rx="20" fill="{farbe}"/>'
    else: k += f'<rect x="{X(x)-36}" y="{fuss-200}" width="28" height="200" fill="{farbe}"/><rect x="{X(x)+8}" y="{fuss-200}" width="28" height="200" fill="{farbe}"/>'
    return k
def bild2():
    z = {t['id']: t for t in SUCH2['ziele']}
    s = KOPF + '<defs><linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26343d"/><stop offset="1" stop-color="#0f171c"/></linearGradient>'
    s += '<radialGradient id="glanz"><stop offset="0" stop-color="#cfd8dc" stop-opacity=".9"/><stop offset="1" stop-color="#cfd8dc" stop-opacity="0"/></radialGradient></defs>'
    s += f'<rect width="{W}" height="{H}" fill="url(#n)"/><circle cx="720" cy="250" r="60" fill="#e8e2c8" opacity=".8"/>'
    s += ''.join(f'<path d="M0 {y} Q225 {y-22} 450 {y} T900 {y}" stroke="#9fb3bd" stroke-opacity=".25" stroke-width="4" fill="none"/>' for y in range(560, 1600, 70))
    s += f'<ellipse cx="450" cy="{Y(63.5)}" rx="440" ry="{Y(9)}" fill="#151a1d" stroke="#3b464c" stroke-width="6"/>'  # Rumpf
    s += f'<ellipse cx="{X(z["glanz"]["x"])}" cy="{Y(z["glanz"]["y"])}" rx="90" ry="40" fill="url(#glanz)"/>'
    b = z['bolzen']; s += f'<line x1="{X(b["x"])-110}" y1="{Y(b["y"])}" x2="{X(b["x"])+110}" y2="{Y(b["y"])}" stroke="#56636a" stroke-width="6"/>'
    s += ''.join(f'<circle cx="{X(b["x"])+dx}" cy="{Y(b["y"])}" r="9" fill="#8a979d"/>' for dx in range(-100, 101, 40))
    s += figur(20, 38, 57) + figur(47, 45, 57, knie=True) + figur(80, 33, 57, farbe='#06090b')
    f = z['fuss']; s += f'<path d="M{X(f["x"])-20} {Y(f["y"])-20} l70 0 q20 0 20 22 l-90 0 Z" fill="#0b1014" stroke="#b08a2e" stroke-width="3"/>'  # vorgestreckter Fuß
    return s + marke('k02_02', TITEL[2]) + '</svg>'
def gabel(x, y):
    return (f'<rect x="{x-6}" y="{y-20}" width="12" height="110" rx="6" fill="#c9ccc9"/>'
            + ''.join(f'<rect x="{x+dx-3}" y="{y-90}" width="6" height="70" fill="#c9ccc9"/>' for dx in (-14, 0, 14))
            + f'<rect x="{x-18}" y="{y-28}" width="36" height="12" rx="5" fill="#c9ccc9"/>')
def messer(x, y):
    return f'<rect x="{x-6}" y="{y+5}" width="12" height="85" rx="6" fill="#c9ccc9"/><path d="M{x-8} {y+5} L{x-8} {y-90} Q{x+14} {y-60} {x+8} {y+5} Z" fill="#dfe2df"/>'
def loeffel(x, y):
    return f'<rect x="{x-5}" y="{y-20}" width="10" height="110" rx="5" fill="#c9ccc9"/><ellipse cx="{x}" cy="{y-55}" rx="20" ry="36" fill="#dfe2df"/>'
def bild4():
    s = KOPF + f'<rect width="{W}" height="{H}" fill="#3a3f42"/>'
    s += ''.join(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="#2a2e30" stroke-width="6"/>' for y in (60, 140))
    s += ''.join(f'<circle cx="{x}" cy="{yy}" r="6" fill="#5c6266"/>' for x in range(40, 900, 80) for yy in (60, 140))
    s += f'<rect x="0" y="{Y(12)}" width="{W}" height="{Y(88)}" fill="#f2efe6"/><rect x="0" y="{Y(12)}" width="{W}" height="10" fill="#d6d1c2"/>'
    for z in SUCH4['ziele']:
        x, y = X(z['x']), Y(z['y'])
        if z['gruppe'] == 'teller': s += f'<circle cx="{x}" cy="{y}" r="{X(z["r"])}" fill="#fbfaf6" stroke="#b9b4a6" stroke-width="5"/><circle cx="{x}" cy="{y}" r="{X(z["r"])-28}" fill="none" stroke="#d8d3c5" stroke-width="3"/>'
        elif z['gruppe'] == 'gabel': s += gabel(x, y)
        elif z['gruppe'] == 'messer': s += messer(x, y)
        else: s += loeffel(x, y)
    for st in SUCH4['stoerer']:
        x, y = X(st['x']), Y(st['y'])
        if 'Glocke' in st['name']: s += f'<path d="M{x-80} {y+40} Q{x-80} {y-60} {x} {y-62} Q{x+80} {y-60} {x+80} {y+40} Z" fill="#b8bcbd" stroke="#7d8486" stroke-width="4"/><circle cx="{x}" cy="{y-70}" r="12" fill="#9aa0a2"/><rect x="{x-92}" y="{y+36}" width="184" height="12" rx="6" fill="#8d9395"/>'
        elif 'Karaffe' in st['name']: s += f'<path d="M{x-16} {y-80} L{x+16} {y-80} L{x+16} {y-40} Q{x+55} {y} {x+48} {y+60} L{x-48} {y+60} Q{x-55} {y} {x-16} {y-40} Z" fill="#d7e6ea" fill-opacity=".75" stroke="#8fa6ad" stroke-width="4"/>'
    return s + marke('k02_04', TITEL[4]) + '</svg>'
if __name__ == '__main__':
    os.makedirs(ZIEL, exist_ok=True)
    for nr, name in BILD.items():
        svg = bild2() if nr == 2 else bild4() if nr == 4 else allgemein(name.split('_')[0] + '_' + name.split('_')[1], TITEL[nr])
        open(os.path.join(ZIEL, name + '.svg'), 'w', encoding='utf-8').write(svg)
        print(name + '.svg')
