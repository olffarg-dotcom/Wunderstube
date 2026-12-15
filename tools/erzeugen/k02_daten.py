# Gemeinsame Daten Kapitel 2: Bildnamen und Tippflächen der Suchbilder (in % des Bildes; r in % der Breite).
# Tippflächen gelten für die Platzhalter-SVGs. Für die echten Bilder neu eintragen.
BILD = {1: 'k02_01_conseil-im-meer', 2: 'k02_02_von-eisenblech', 3: 'k02_03_zwei-unbekannte', 4: 'k02_04_mobilis-in-mobile',
        5: 'k02_05_seeluft', 6: 'k02_06_ned-lands-zorn', 7: 'k02_07_der-mann-des-meeres'}
TITEL = {1: '„Wenn mein Herr die große Güte haben will“', 2: '„Von Eisenblech gemacht!“', 3: 'Zwei Unbekannte', 4: 'Mobilis in Mobile',
         5: 'Seeluft', 6: 'Ned Lands Zorn', 7: 'Der Mann des Meeres'}
# Tippflächen für die echten Bilder (13.12.2026, Bild 756×1344). r in % der Bildbreite.
SUCH2 = dict(
    ziele=[dict(id='fuss', name='Mit dem Fuß probieren', x=31.1, y=62.1, r=6.5, befund='hart, undurchdringlich – nicht der weiche Stoff der großen Seesäugetiere'),
           dict(id='glanz', name='Genau ansehen', x=52.9, y=71.4, r=10, befund='glatt, poliert, nicht schuppig'),
           dict(id='bolzen', name='Anklopfen', x=58.2, y=65.1, r=6.5, befund='ein Metallton – der Rücken scheint aus eingebolzten Platten'),],
    stoerer=[dict(name='Ned Land', x=31.7, y=33.5, r=13), dict(name='Ned Land', x=23, y=59.5, r=5), dict(name='Ned Land', x=30, y=48, r=7), dict(name='Conseil', x=76, y=44.6, r=10),
             dict(name='Conseil', x=82, y=58, r=5), dict(name='Arronax', x=51.6, y=47.6, r=7)],
    freiflaechen=[dict(x=0, y=63, w=100, h=27)],
    freiText='Hier verrät der Rumpf nichts Neues.', fehlText='Das ist das Meer.', ausschnitt=dict(x=0, y=25, w=100, h=70), toleranz=8)
SUCH4 = dict(ziele=[], stoerer=[dict(name='eine Glocke', x=38.4, y=59.9, r=8), dict(name='eine Glocke', x=75.7, y=50.7, r=6.5),
                                dict(name='die Wasserkaraffe', x=65.7, y=51.1, r=5)],
             freiflaechen=[dict(x=46, y=55.5, w=13, h=2.8)], freiText='Die Fischplatte.',
             fehlText='Darauf steht keine Aufschrift.', ausschnitt=dict(x=12, y=47, w=68, h=17))
P = lambda x, y: dict(x=round(x / 7.56, 1), y=round(y / 13.44, 1))
for i, (gruppe, name, x, y, r) in enumerate([
        ('teller', 'Teller', 210, 772, 6.5), ('teller', 'Teller', 400, 722, 6), ('teller', 'Teller', 512, 780, 6),
        ('gabel', 'Gabel', 205, 737, 4.5), ('gabel', 'Gabel', 375, 700, 4.5), ('gabel', 'Gabel', 525, 740, 4.5), ('gabel', 'Gabel', 475, 805, 5),
        ('messer', 'Messer', 170, 797, 5), ('messer', 'Messer', 335, 737, 4.5), ('loeffel', 'Löffel', 145, 812, 5)], 1):
    SUCH4['ziele'].append(dict(id=f'{gruppe}{i}', gruppe=gruppe, name=name, r=r, **P(x, y)))
