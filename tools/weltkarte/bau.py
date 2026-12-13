"""Erzeugt js/weltkarte-daten.js aus Natural Earth 110m Land (gemeinfrei, naturalearthdata.com).
Aufruf: python3 tools/weltkarte/bau.py PFAD/ne_110m_land.geojson
Projektion: plattkartenartig, x = Länge + 150 (Karte beginnt bei 150° W), y = 84 − Breite."""
import json, sys
d = json.load(open(sys.argv[1]))
teile = []
for f in d['features']:
    g = f['geometry']
    polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    for poly in polys:
        for ring in poly:
            pts, letzte = [], None
            for lon, lat in ring:
                lat = max(lat, -80)
                p = (round(lon + 150, 1), round(84 - lat, 1))
                if p != letzte: pts.append(p); letzte = p
            if len(pts) < 3: continue
            teile.append('M' + 'L'.join(f'{x:g} {y:g}' for x, y in pts) + 'Z')
pfad = ''.join(teile)
out = '// AUTOMATISCH ERZEUGT von tools/weltkarte/bau.py aus Natural Earth 110m Land (gemeinfrei)\nwindow.WELTKARTE_LAND = ' + json.dumps(pfad) + ';\n'
open('js/weltkarte-daten.js', 'w').write(out)
print(len(out), 'Zeichen')
