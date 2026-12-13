# Gemeinsame Daten Kapitel 3: Bildnamen, Tippflächen des Suchbilds L2, Raster der Kurse L4 und L7.
# Tippflächen für das echte Bild k03_02_das-museum.webp (Gemini, 13.12.2026; x, y in % des Bildes, r in % der Breite).
# Das Bild zeigt nur zwei reine Glaskästen; die Perlenschnüre liegen in den Vitrinen links und rechts.
BILD = {1: 'k03_01_zwoelftausend-baende', 2: 'k03_02_das-museum', 3: 'k03_03_alles-durch-elektrizitaet', 4: 'k03_04_rundgang',
        5: 'k03_05_wie-der-nautilus-taucht', 6: 'k03_06_kapitaen-erbauer-ingenieur', 7: 'k03_07_der-schwarze-strom', 8: 'k03_08_vor-den-fenstern'}
TITEL = {1: 'Zwölftausend Bände', 2: 'Das Museum', 3: 'Alles durch Elektrizität', 4: 'Rundgang durch den Nautilus',
         5: 'Wie der Nautilus taucht', 6: 'Kapitän, Erbauer und Ingenieur', 7: 'Der schwarze Strom', 8: 'Vor den Fenstern'}

KUNST = 'ein Werk der Menschenhand – eine Erinnerung an die Erde'
SUCH2 = dict(
    ziele=[dict(id='muschel', gruppe='muschel', name='Muschelbecken', x=50, y=70, r=15, befund='eine einzige riesige Muschel, der Rand misst sechs Meter'),
           dict(id='glas1', gruppe='glas', name='Glaskasten', x=50, y=59, r=10, befund='Polypen und Echinodermen, mit Schildern geordnet'),
           dict(id='glas2', gruppe='glas', name='Glaskasten', x=50, y=87, r=13, befund='Mollusken, so kostbar, dass sie einen Muschelkenner außer sich bringen'),
           dict(id='perlen1', gruppe='perlen', name='Perlenschnüre', x=8, y=67, r=8, befund='rosenfarbene, grüne, gelbe Perlen'),
           dict(id='perlen2', gruppe='perlen', name='Perlenschnüre', x=92, y=67, r=8, befund='schwarze und blaue Perlen, manche so groß wie ein Taubenei')],
    gruppen=[dict(id='muschel', name='Muschelbecken'), dict(id='glas', name='Glaskästen'), dict(id='perlen', name='Perlenschnüre')],
    stoerer=[dict(name=KUNST, x=x, y=y, r=r) for x, y, r in [(6, 36, 5), (17, 36, 6), (32, 36, 7), (50, 36, 8), (68, 36, 7), (83, 36, 6), (94, 35, 5), (5, 52, 5), (94, 52, 5), (18, 46, 4), (50, 48, 10)]],
    freiflaechen=[dict(x=0, y=0, w=100, h=100)], freiText='Hier liegt nichts aus dem Meer.')

# Kurs L4 Rundgang: Bug oben. Lage der Räume, Wände und Türen vereinfacht (†); das Buch nennt Reihenfolge und Längen.
def _wand(y, tuer, breite=7):
    return [dict(x=x, y=y, kurz='▬', name='wasserdichte Scheidewand') for x in range(breite) if x != tuer]
KURS4 = dict(breite=7, hoehe=13,
    wegpunkte=[dict(x=1, y=0, name='Nemos Zimmer'), dict(x=3, y=7, name='Schacht zum Boot'), dict(x=1, y=8, name='Leiter zur Plattform'),
               dict(x=2, y=10, name='Kabine von Ned und Conseil'), dict(x=4, y=10, name='Küche'), dict(x=6, y=10, name='Badesaal'),
               dict(x=3, y=12, name='Maschinenzimmer')],
    sperren=_wand(1, 5) + _wand(4, 1) + _wand(6, 5) + _wand(9, 0)
            + [dict(x=x, y=11, kurz='M', name='Mannschaftsposten (Tür verschlossen)') for x in range(0, 6)])

# Kurs L7 Kuro-Scivo: Seekarte, Norden oben, Westen links; ein Feld ≈ 13 Längengrade × 5 Breitengrade (†).
KURS7 = dict(breite=7, hoehe=11,
    wegpunkte=[dict(x=0, y=8, name='Bengalischer Golf'), dict(x=1, y=10, name='Enge von Malakka'), dict(x=3, y=7, name='Küste Asiens'),
               dict(x=4, y=5, name='Nautilus vor Japan'), dict(x=6, y=1, name='Aleuten')],
    sperren=[dict(x=1, y=y, kurz='M', name='Malaiische Halbinsel') for y in (7, 8, 9)]
            + [dict(x=x, y=y, kurz='A', name='Festland Asien') for x, y in [(2, 6), (2, 5), (2, 4), (3, 4), (3, 3), (3, 2)]]
            + [dict(x=4, y=y, kurz='J', name='Japan') for y in (3, 4)])
