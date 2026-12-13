# Gemeinsame Daten Kapitel 11: Bildnamen, Titel, Kurs L6 (durchs Packeis zur Eisdecke).
BILD = {1: 'k11_01_das-tangmeer', 2: 'k11_02_sechzehntausend-meter', 3: 'k11_03_die-photographie', 4: 'k11_04_wie-viele-mann',
        5: 'k11_05_die-suedwale', 6: 'k11_06_ins-packeis', 7: 'k11_07_darunter-her', 8: 'k11_08_das-land-am-pol', 9: 'k11_09_zwoelf-uhr'}
TITEL = {1: 'Das Tangmeer', 2: 'Sechzehntausend Meter', 3: 'Die Photographie', 4: 'Wie viele Mann?', 5: 'Die Südwale',
         6: 'Ins Packeis', 7: 'Darunter her', 8: 'Das Land am Pol', 9: 'Zwölf Uhr'}
# L6: unten Norden (Treibeis), oben Süden (die Eisdecke).
KURS6 = dict(breite=6, hoehe=10,
    wegpunkte=[dict(x=1, y=9, name='Treibeis unter dem 55. Breitengrad (14. März)'), dict(x=4, y=8, name='Breite der Süd-Orkney-Inseln (15. März)'),
               dict(x=5, y=5, name='Der südliche Polarkreis (16. März, acht Uhr)'), dict(x=2, y=4, name='Ein Eisfeld: der Nautilus spaltet es wie ein Keil'),
               dict(x=3, y=1, name='Vor der Eisdecke (18. März)')],
    sperren=[dict(x=x, y=y, kurz='▲', name='Eisberg') for x, y in [(0, 8), (3, 8), (2, 7), (5, 7), (0, 6), (3, 6), (4, 5), (1, 4), (4, 3), (5, 3), (1, 2), (0, 1)]]
            + [dict(x=x, y=y, kurz='▬', name='Die Eisdecke') for x in range(6) for y in [0]])
