# Kürzester Kurs durch die Wegpunkte in Reihenfolge, über alle Abschnitte zusammen gerechnet und ohne Kreuzung.
# (Je Abschnitt einzeln den kürzesten Weg zu nehmen, wie Tipp 2 im Spiel, kann den nächsten Abschnitt verbauen und ist dann zu lang.)
def min_zuege(k):
    w, h = k['breite'], k['hoehe']
    sperr = {(s['x'], s['y']) for s in k['sperren']}
    wp = [(p['x'], p['y']) for p in k['wegpunkte']]
    abstand = lambda a, b: abs(a[0] - b[0]) + abs(a[1] - b[1])
    rest = [sum(abstand(a, b) for a, b in zip(wp[i:], wp[i + 1:])) for i in range(len(wp))]  # Mindestlänge ab Wegpunkt i
    def suche(p, ziel, belegt, uebrig):
        if ziel == len(wp): return True
        if uebrig < abstand(p, wp[ziel]) + rest[ziel]: return False
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            n = (p[0] + dx, p[1] + dy)
            if not (0 <= n[0] < w and 0 <= n[1] < h) or n in sperr or n in belegt: continue
            if n in wp and n != wp[ziel]: continue
            if suche(n, ziel + (n == wp[ziel]), belegt | {n}, uebrig - 1): return True
        return False
    for laenge in range(rest[0], w * h):
        if suche(wp[0], 1, frozenset([wp[0]]), laenge): return laenge
    raise SystemExit('Kurs nicht lösbar')
