# Gemeinsame Daten Kapitel 8: Bildnamen, Titel, Kurse L1 (Seekarte) und L7 (Tunnel), vereinfacht (†).
BILD = {1: 'k08_01_ins-rote-meer', 2: 'k08_02_die-schwaemme', 3: 'k08_03_der-kanal-der-alten', 4: 'k08_04_die-beringten-fische',
        5: 'k08_05_der-dugong', 6: 'k08_06_der-schwimmende-leuchtturm', 7: 'k08_07_der-arabische-tunnel'}
TITEL = {1: 'Ins Rote Meer', 2: 'Die Schwämme', 3: 'Der Kanal der Alten', 4: 'Die beringten Fische', 5: 'Der Dugong', 6: 'Der schwimmende Leuchtturm', 7: 'Der Arabische Tunnel'}
# L1: Norden oben, Osten rechts.
KURS1 = dict(breite=7, hoehe=9,
    wegpunkte=[dict(x=6, y=8, name='Lakkadiven, Insel Kittan'), dict(x=6, y=3, name='Meer von Oman'), dict(x=6, y=1, name='Maskat in Sicht'),
               dict(x=3, y=3, name='Küste von Mahra und Hadramaut'), dict(x=2, y=5, name='Vor Aden'), dict(x=0, y=3, name='Durch Bab-el-Mandeb ins Rote Meer')],
    sperren=[dict(x=x, y=y, kurz='A', name='Arabien') for x, y in [(0, 0), (1, 0), (2, 0), (3, 0), (4, 0), (2, 1), (3, 1), (4, 1), (6, 0), (2, 2), (3, 2), (1, 2), (1, 3)]]
            + [dict(x=x, y=y, kurz='Af', name='Afrika') for x, y in [(0, 5), (0, 6), (1, 6), (0, 7), (0, 8), (1, 8)]]
            + [dict(x=x, y=y, kurz='✳', name='Inselchen und Riffe') for x, y in [(5, 7), (6, 6), (4, 5), (4, 4)]])
# L7: unten Suez, oben das Mittelmeer.
KURS7 = dict(breite=5, hoehe=10,
    wegpunkte=[dict(x=3, y=9, name='Schwimmender Leuchtturm von Suez'), dict(x=0, y=7, name='An der steilen Felswand entlang'), dict(x=2, y=4, name='Eingang der Galerie: Nemo nimmt das Steuer'),
               dict(x=2, y=0, name='Golf von Pelusium: das Mittelmeer')],
    sperren=[dict(x=x, y=y, kurz='▒', name='Felsen') for x, y in [(0, 0), (1, 0), (3, 0), (4, 0), (0, 1), (1, 1), (3, 1), (4, 1), (0, 2), (1, 2), (3, 2), (4, 2), (0, 3), (1, 3), (3, 3), (4, 3), (0, 4), (4, 4), (4, 5), (4, 6), (2, 6), (2, 7), (1, 9), (0, 9)]]
            + [dict(x=x, y=y, kurz='✳', name='Korallengerüste') for x, y in [(3, 7), (4, 8)]])
