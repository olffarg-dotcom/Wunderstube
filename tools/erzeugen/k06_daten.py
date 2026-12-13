# Gemeinsame Daten Kapitel 6: Bildnamen, Titel, Kurse L1 (Seekarte) und L6 (Abstieg), vereinfacht (†).
BILD = {1: 'k06_01_westwaerts', 2: 'k06_02_nemos-messungen', 3: 'k06_03_das-lebendige-licht', 4: 'k06_04_das-fernrohr',
        5: 'k06_05_sind-sie-arzt', 6: 'k06_06_der-korallenfriedhof'}
TITEL = {1: 'Westwärts', 2: 'Nemos Messungen', 3: 'Das lebendige Licht', 4: 'Das Fernrohr', 5: 'Sind Sie Arzt?', 6: 'Der Korallenfriedhof'}
# L1 Seekarte: Norden oben, Osten rechts.
KURS1 = dict(breite=8, hoehe=7,
    wegpunkte=[dict(x=7, y=3, name='Kap Wassel (11. Jan.)'), dict(x=5, y=3, name='Zwischen Morny-Klippen und Victoria-Riffen'), dict(x=3, y=2, name='Timor in Sicht (13. Jan.)'),
               dict(x=1, y=3, name='Vorbei an den Klippen Cartier, Hibernia, Seringapatam, Scott'), dict(x=0, y=6, name='Über alle Länder hinaus (14. Jan.)')],
    sperren=[dict(x=5, y=y, kurz='V', name='Riffe Victoria (rechts)') for y in (1, 2)] + [dict(x=5, y=y, kurz='M', name='Klippen von Morny (links)') for y in (4, 5)]
            + [dict(x=x, y=0, kurz='T', name='Insel Timor') for x in (2, 3, 4)] + [dict(x=1, y=1, kurz='R', name='Insel Rotti')]
            + [dict(x=x, y=y, kurz='✳', name='Klippen') for x, y in [(2, 3), (1, 4), (2, 5), (0, 2), (6, 2), (6, 4), (3, 4)]])
# L6 Abstieg: oben der Nautilus (10 m), unten die Lichtung (300 m).
KURS6 = dict(breite=6, hoehe=10,
    wegpunkte=[dict(x=2, y=0, name='Nautilus auf festem Grund (10 m)'), dict(x=4, y=2, name='Fuß des sanften Abhangs (15 Klafter)'), dict(x=1, y=4, name='An der Korallenbank entlang'),
               dict(x=3, y=7, name='Durch die dunkle Galerie (100 m)'), dict(x=2, y=9, name='Lichtung mit dem Korallenkreuz (300 m)')],
    sperren=[dict(x=x, y=y, kurz='✳', name='Korallengebüsch') for x, y in [(3, 1), (3, 2), (2, 3), (4, 4), (0, 6), (1, 6), (2, 6), (4, 6), (5, 7), (1, 8), (4, 9)]]
            + [dict(x=x, y=y, kurz='▒', name='Felswand der Galerie') for x, y in [(2, 7), (4, 7), (4, 8)]])
