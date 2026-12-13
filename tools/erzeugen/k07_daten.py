# Gemeinsame Daten Kapitel 7: Bildnamen, Titel, Kurs L6 (Weg über die Perlenbank, vereinfacht, †).
BILD = {1: 'k07_01_der-indische-ozean', 2: 'k07_02_die-argonauten', 3: 'k07_03_das-milchmeer', 4: 'k07_04_ein-neuer-vorschlag',
        5: 'k07_05_was-ist-eine-perle', 6: 'k07_06_die-riesenmuschel', 7: 'k07_07_der-perlentaucher'}
TITEL = {1: 'Der Indische Ozean', 2: 'Die Argonauten', 3: 'Das Milchmeer', 4: 'Ein neuer Vorschlag', 5: 'Was ist eine Perle?', 6: 'Die Riesenmuschel', 7: 'Der Perlentaucher'}
# L6: oben das Boot, unten die Grotte.
KURS6 = dict(breite=6, hoehe=10,
    wegpunkte=[dict(x=0, y=0, name='Vom Boot auf ebenen Sand (1,5 m)'), dict(x=3, y=2, name='Fast ebener Boden (5 m)'), dict(x=1, y=4, name='Straße aus runden Felsstücken'),
               dict(x=4, y=5, name='Die Perlmuschelbank'), dict(x=5, y=7, name='Hoher Punkt: der Arm reicht über das Wasser'), dict(x=2, y=9, name='Die Grotte')],
    sperren=[dict(x=x, y=y, kurz='▲', name='zugespitzte Felsen') for x, y in [(1, 1), (2, 1), (4, 1), (2, 3), (3, 3), (0, 5), (2, 6), (3, 6), (4, 8), (1, 8)]]
            + [dict(x=x, y=y, kurz='◍', name='Perlmuscheln, fest angeheftet') for x, y in [(3, 5), (4, 6)]]
            + [dict(x=x, y=y, kurz='▒', name='Felsen der Grotte') for x, y in [(1, 9), (3, 9)]])
