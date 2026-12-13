# Kürzester Kurs durch die Wegpunkte in Reihenfolge (wie Tipp 2 im Spiel: je Abschnitt Breitensuche, ohne schon belegte Felder).
from collections import deque
def min_zuege(k):
    w, h = k['breite'], k['hoehe']
    sperr = {(s['x'], s['y']) for s in k['sperren']}
    wp = [(p['x'], p['y']) for p in k['wegpunkte']]
    pfad = [wp[0]]; belegt = {wp[0]}
    for ziel in wp[1:]:
        q = deque([[pfad[-1]]]); gesehen = {pfad[-1]}; gefunden = None
        while q:
            weg = q.popleft(); x, y = weg[-1]
            if (x, y) == ziel: gefunden = weg; break
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                n = (x + dx, y + dy)
                if not (0 <= n[0] < w and 0 <= n[1] < h) or n in gesehen or n in sperr or n in belegt: continue
                if n in wp and n != ziel: continue
                gesehen.add(n); q.append(weg + [n])
        if not gefunden: raise SystemExit(f'Kurs nicht lösbar bis {ziel}')
        for c in gefunden[1:]: pfad.append(c); belegt.add(c)
    return len(pfad) - 1
