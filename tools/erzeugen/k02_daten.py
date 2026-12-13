# Gemeinsame Daten Kapitel 2: Bildnamen und Tippflächen der Suchbilder (in % des Bildes; r in % der Breite).
# Tippflächen gelten für die Platzhalter-SVGs. Für die echten Bilder neu eintragen.
BILD = {1: 'k02_01_conseil-im-meer', 2: 'k02_02_von-eisenblech', 3: 'k02_03_zwei-unbekannte', 4: 'k02_04_mobilis-in-mobile',
        5: 'k02_05_seeluft', 6: 'k02_06_ned-lands-zorn', 7: 'k02_07_der-mann-des-meeres'}
TITEL = {1: '„Wenn mein Herr die große Güte haben will“', 2: '„Von Eisenblech gemacht!“', 3: 'Zwei Unbekannte', 4: 'Mobilis in Mobile',
         5: 'Seeluft', 6: 'Ned Lands Zorn', 7: 'Der Mann des Meeres'}
SUCH2 = dict(
    ziele=[dict(id='fuss', name='Mit dem Fuß probieren', x=25, y=58, r=9, befund='hart, undurchdringlich – nicht der weiche Stoff der großen Seesäugetiere'),
           dict(id='glanz', name='Genau ansehen', x=50, y=65.5, r=9, befund='glatt, poliert, nicht schuppig'),
           dict(id='bolzen', name='Anklopfen', x=72, y=64, r=10, befund='ein Metallton – der Rücken scheint aus eingebolzten Platten'),],
    stoerer=[dict(name='Arronax', x=20, y=46, r=7), dict(name='Conseil', x=47, y=50, r=7), dict(name='Ned Land', x=80, y=42, r=8)],
    freiflaechen=[dict(x=3, y=55.5, w=94, h=17)],
    freiText='Hier verrät der Rumpf nichts Neues.', fehlText='Das ist das Meer.')
SUCH4 = dict(ziele=[], stoerer=[dict(name='eine Glocke', x=x, y=21, r=9) for x in (18, 42, 66)] + [dict(name='die Wasserkaraffe', x=88, y=20, r=6)],
             fehlText='Das ist das Tischtuch.')
for i, y in enumerate((39, 61, 83), 1):
    SUCH4['ziele'] += [dict(id=f'gabel{i}', gruppe='gabel', name='Gabel', x=15, y=y, r=6.5),
                       dict(id=f'teller{i}', gruppe='teller', name='Teller', x=39, y=y, r=11),
                       dict(id=f'messer{i}', gruppe='messer', name='Messer', x=63, y=y, r=6.5),
                       dict(id=f'loeffel{i}', gruppe='loeffel', name='Löffel', x=79, y=y, r=6.5)]
