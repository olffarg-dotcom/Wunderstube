# Gemeinsame Daten Kapitel 4: Bildnamen, Raster der Kurse L6 und L7 (vereinfacht, †).
BILD = {1: 'k04_01_nautron-respoc', 2: 'k04_02_eine-briefliche-einladung', 3: 'k04_03_die-taucherkammer', 4: 'k04_04_spaziergang-im-freien',
        5: 'k04_05_der-unterseeische-wald', 6: 'k04_06_im-licht-der-lampen', 7: 'k04_07_viertausend-meilen'}
TITEL = {1: '„Nautron respoc lorni virch“', 2: 'Eine briefliche Einladung', 3: 'Die Taucherkammer', 4: 'Spaziergang im Freien',
         5: 'Der unterseeische Wald', 6: 'Im Licht der Lampen', 7: 'Viertausend Meilen unter dem Stillen Ozean'}
# L6 Rückweg: Draufsicht, Nautilus oben, Granitwand unten.
KURS6 = dict(breite=7, hoehe=12,
    wegpunkte=[dict(x=3, y=11, name='Granitwand'), dict(x=6, y=8, name='Steiler Weg nach oben'), dict(x=1, y=6, name='Sandebene, 2 m unter dem Spiegel'),
               dict(x=5, y=3, name='Seegraswiese'), dict(x=3, y=0, name='Leuchte des Nautilus')],
    sperren=[dict(x=x, y=11, kurz='G', name='Granitwand und Grotten') for x in (0, 1, 2, 4, 5, 6)]
            + [dict(x=x, y=y, kurz='▲', name='spitze Blöcke') for x, y in [(2, 9), (3, 9), (4, 9), (5, 9), (2, 8), (4, 7), (3, 6), (3, 5)]]
            + [dict(x=x, y=y, kurz='≋', name='dichtes Seegras') for x, y in [(2, 3), (3, 3), (2, 2), (3, 2), (4, 1)]])
# L7 Seekarte: Norden oben, Osten rechts (etwa 8 Längen- × 4,5 Breitengrade je Feld).
KURS7 = dict(breite=6, hoehe=11,
    wegpunkte=[dict(x=1, y=0, name='Insel Crespo'), dict(x=0, y=3, name='Wendekreis des Krebses (26. Nov.)'), dict(x=3, y=5, name='Sandwich-Inseln in Sicht (27. Nov.)'),
               dict(x=4, y=8, name='Äquator (1. Dez.)'), dict(x=4, y=10, name='Marquesas in Sicht (4. Dez.)')],
    sperren=[dict(x=x, y=4, kurz='H', name='Hawaii') for x in (3, 4)] + [dict(x=5, y=y, kurz='N', name='Nukahiva') for y in (9, 10)])
