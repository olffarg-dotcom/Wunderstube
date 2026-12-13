# Gemeinsame Daten Kapitel 10: Bildnamen, Titel, Kurs L3 (Nachtwanderung auf den Berg).
BILD = {1: 'k10_01_kein-land-in-sicht', 2: 'k10_02_der-rote-schein', 3: 'k10_03_der-versteinerte-wald', 4: 'k10_04_atlantis',
        5: 'k10_05_platons-bericht', 6: 'k10_06_ueber-der-atlantis', 7: 'k10_07_unter-der-erde', 8: 'k10_08_der-bienenstock'}
TITEL = {1: 'Kein Land in Sicht', 2: 'Der rote Schein', 3: 'Der versteinerte Wald', 4: 'Atlantis', 5: 'Platons Bericht',
         6: 'Über der Atlantis', 7: 'Unter der Erde', 8: 'Honig und Flut'}
# L3: unten der Nautilus, oben die Hochfläche mit den Ruinen.
KURS3 = dict(breite=6, hoehe=10,
    wegpunkte=[dict(x=4, y=9, name='Der Nautilus'), dict(x=0, y=8, name='Steinfelder mit leuchtenden Medusen'), dict(x=0, y=6, name='Die ersten Aufgänge (ein Uhr früh)'),
               dict(x=3, y=4, name='Der wankende Baumstamm über der Kluft'), dict(x=4, y=2, name='Über der Baumgrenze'), dict(x=1, y=0, name='Die Hochfläche mit den Ruinen')],
    sperren=[dict(x=x, y=y, kurz='▼', name='Abgrund') for x, y in [(0, 4), (1, 4), (2, 4), (4, 4), (5, 4)]]
            + [dict(x=x, y=y, kurz='♣', name='Versteinerte Bäume') for x, y in [(0, 5), (2, 5), (4, 5), (5, 5), (2, 6), (4, 6), (5, 3), (1, 3)]]
            + [dict(x=x, y=y, kurz='▒', name='Felsen') for x, y in [(2, 8), (3, 8), (5, 7), (2, 1), (3, 1), (5, 1), (3, 0), (0, 2)]])
