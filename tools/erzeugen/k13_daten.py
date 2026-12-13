# Gemeinsame Daten Kapitel 13: Bildnamen, Titel, Kurs L2 (an Südamerika entlang nach Norden).
BILD = {1: 'k13_01_luft', 2: 'k13_02_an-suedamerika-entlang', 3: 'k13_03_der-zitterrochen', 4: 'k13_04_die-seekuehe', 5: 'k13_05_kraken',
        6: 'k13_06_der-kalmar', 7: 'k13_07_der-golfstrom', 8: 'k13_08_die-frage', 9: 'k13_09_der-orkan'}
TITEL = {1: 'Luft!', 2: 'An Südamerika entlang', 3: 'Der Zitterrochen', 4: 'Die Seekühe', 5: 'Kraken', 6: 'Der Kalmar', 7: 'Der Golfstrom',
         8: 'Die Frage', 9: 'Der Orkan'}
# L2: unten Kap Horn, oben die Amazonasmündung; links das Land Südamerika.
_land = [(0, y) for y in range(0, 10)] + [(1, 0), (1, 1), (2, 1), (1, 2), (2, 2), (3, 2), (1, 3), (2, 3), (3, 3), (4, 3), (1, 4), (2, 4), (3, 4), (1, 5), (2, 5), (1, 6), (1, 7), (1, 8)]
KURS2 = dict(breite=6, hoehe=11,
    wegpunkte=[dict(x=1, y=10, name='Kap Horn (31. März)'), dict(x=2, y=9, name='Feuerland in Sicht (1. April)'), dict(x=3, y=8, name='Bei den Falkland-Inseln'),
               dict(x=2, y=6, name='Vor dem La Plata, Uruguay gegenüber'), dict(x=4, y=5, name='Wendekreis des Steinbocks bei Kap Frio'),
               dict(x=5, y=3, name='Kap San Roque in Sicht'), dict(x=2, y=0, name='Mündung des Amazonas (11. April)')],
    sperren=[dict(x=x, y=y, kurz='▒', name='Südamerika') for x, y in _land]
            + [dict(x=x, y=y, kurz='✳', name='Falkland-Inseln') for x, y in [(4, 8), (4, 9)]])
