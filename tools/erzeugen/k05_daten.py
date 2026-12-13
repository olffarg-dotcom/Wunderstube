# Gemeinsame Daten Kapitel 5: Bildnamen, Titel, Seekarte Torres-Straße (L4, vereinfacht, †).
BILD = {1: 'k05_01_die-baumeister-der-inseln', 2: 'k05_02_vanikoro', 3: 'k05_03_ein-glueckliches-neues-jahr', 4: 'k05_04_die-torres-strasse',
        5: 'k05_05_einige-tage-auf-dem-lande', 6: 'k05_06_der-sonnenvogel', 7: 'k05_07_steine-aus-dem-wald', 8: 'k05_08_nemos-blitzstrahl'}
TITEL = {1: 'Die Baumeister der Inseln', 2: 'Vanikoro', 3: 'Ein glückliches Neues Jahr', 4: 'Die Torres-Straße',
         5: 'Einige Tage auf dem Lande', 6: 'Der Sonnenvogel', 7: 'Steine aus dem Wald', 8: 'Nemos Blitzstrahl'}
# Norden oben, Osten rechts.
KURS4 = dict(breite=8, hoehe=9,
    wegpunkte=[dict(x=7, y=5, name='Einfahrt im Osten'), dict(x=5, y=1, name='Nördlich an der Insel Murray vorbei'), dict(x=3, y=7, name='Vor der Cumberland-Straße'),
               dict(x=2, y=3, name='Vor Tound und dem Schlimmen Kanal'), dict(x=0, y=3, name='Vor der Insel Queboroar')],
    sperren=[dict(x=x, y=y, kurz='M', name='Insel Murray') for x, y in [(5, 2), (5, 3)]]
            + [dict(x=2, y=2, kurz='T', name='Insel Tound')]
            + [dict(x=x, y=y, kurz='Q', name='Insel Queboroar') for x, y in [(0, 1), (1, 1), (0, 2)]]
            + [dict(x=x, y=y, kurz='✳', name='Korallenspitzen') for x, y in [(6, 4), (6, 6), (3, 3), (3, 4), (5, 6), (0, 6), (1, 7), (3, 5), (1, 4), (1, 2), (6, 0), (3, 1)]])
