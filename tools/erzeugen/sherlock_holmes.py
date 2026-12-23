# Spieldaten für „Sherlock Holmes, Band 1“ (Späte Rache, Das Zeichen der Vier; Übersetzung Margarethe Jacobi). Aufbau und Aufruf siehe buchpaket.py.
# Aufruf: python3 tools/erzeugen/sherlock_holmes.py && python3 tools/erzeugen/hoertexte.py && node tools/bundle.mjs   († = ohne Buchgrundlage)
from buchpaket import bauen
T = {}
# ---------------------------------------------------------------- 1 Bakerstraße 221b
T[1, 1] = [('ue', 'Antworte wie Watson. Finde mit Stamfords Hilfe eine Wohnung.', 'Stamford', 'Stamford†', ('mitleidig†', 'erstaunt†', 'hilfsbereit†'),
  ['† Er hebt überrascht den Kopf.', 'Ein Bekannter. Er arbeitet im Labor des Krankenhauses.', '† Gut, dann gehen wir zu ihm.'], '† Watson braucht ein billiges Zimmer, und er ist neugierig.', '† Er sieht dich fragend an.')]
T[1, 2] = [('leiste', '† Erst braucht Holmes einen Tropfen Blut. Die Kristalle kommen vor der klaren Flüssigkeit.')]
T[1, 3] = [('brett', '† Was Holmes für seine Arbeit braucht, weiß er. Alles andere vergisst er.')]
T[1, 4] = [('brett', '† Braun wird man in der Sonne. Wer krank war, sieht mager aus.')]
T[1, 5] = [('such', 'Finde fünf Dinge, die Holmes und Watson sehen.', ['Anker auf der Hand', 'Stock', 'Blauer Umschlag', 'Hausnummer', 'Hoch erhobener Kopf'], '† Vier Dinge sind bei dem Boten. Die Hausnummer ist an der Tür.')]
# ---------------------------------------------------------------- 2 Das leere Haus
T[2, 1] = [('such', 'Finde fünf Spuren vor dem Haus.', ['Radspuren', 'Scharfer Hufabdruck', 'Große Pfütze', 'Schmale Schuhabdrücke', 'Breite Stiefelabdrücke'], '† Räder und Hufe waren am Tor. Die Schuhe gingen den Weg entlang.')]
T[2, 2] = [('fragen', 'Was gibt es in dem leeren Zimmer?', ['† Man kann sie anzünden.', '† Der Tote hat keine Wunde.', '† Man trägt ihn am Finger.'])]
T[2, 3] = [('such', 'Finde fünf Dinge aus Drebbers Taschen.', ['Goldene Uhr', 'Nadel mit Hundekopf', 'Visitenkarten', 'Kleines Buch', 'Zwei Briefe'], '† Alles liegt auf dem Tuch im Flur.')]
T[2, 4] = [('folge', 'Buchstaben leuchten im Licht des Streichholzes auf. Merke dir ihre Reihenfolge und tippe sie nach.', 'Buchstaben', ['R', 'A', 'C', 'H', 'E'], '† Am Ende steht ein ganzes Wort da. Lies es leise mit.')]
T[2, 5] = [('brett', '† Lies die Schilder der Reihe nach: Größe, Droschke, Gift. Räder und Hufe gehören zusammen.'),
  ('fragen', 'Was hat Holmes entdeckt?', ['† Stell dir vor, du schreibst selbst an eine Wand.', '† Nur ein Abdruck war scharf.', '† Am Tor waren Räder und Hufe.'])]
# ---------------------------------------------------------------- 3 Der Ring als Köder
T[3, 1] = [('leiste', '† Zuerst ist der Lärm im Wirtshaus. Gepfiffen wird ganz am Schluss.')]
T[3, 2] = [('fragen', 'Wer war der Betrunkene?', ['† Er hat die Farbe von Schokolade.', '† Lestrade hat es im Zimmer gefunden.', '† Ein Kutscher hat so etwas in der Hand.'])]
T[3, 3] = [('fragen', 'Was hat Holmes vor?', ['† Holmes steckt selbst nicht drin. Er hat sich einen anderen Namen geliehen.', '† Den echten hat die Polizei.', '† Rance hat ihn vor dem Haus gesehen.'])]
T[3, 4] = [('ue', 'Die Alte darf nichts merken. Wähle, was Watson sagt.', 'Die alte Frau', 'Die alte Frau†', ('misstrauisch†', 'ruhig†', 'ganz sicher†'),
  ['† Sie macht einen Knicks.', '† Sie nickt eifrig.', '† Sie wickelt den Ring ein und steckt ihn in die Tasche.'], '† Bleib freundlich und stell keine schwierigen Fragen.', '† Sie blinzelt dich misstrauisch an.')]
T[3, 5] = [('kurs', 'Folge der Droschke durch die Straßen von der Bakerstraße nach Houndsditch.', [(0, 1), (2, 0), (4, 2), (5, 5), (2, 6), (4, 9)],
  [('B', 'Baustelle†', [(2, 2), (2, 3), (3, 3)]), ('S', 'Sackgasse†', [(3, 7), (4, 7), (3, 6)])], '† Fahr oben an der Baustelle vorbei. Zum Ziel geht es ganz unten entlang.')]
# ---------------------------------------------------------------- 4 Falsche Fährten
T[4, 1] = [('folge', 'Die Jungen melden sich der Reihe nach. Merke dir, wer aufzeigt, und tippe sie nach.', 'Jungen', ['Der mit der Mütze', 'Der Kleinste', 'Der mit dem Schal', 'Der Barfüßige', 'Der mit dem Flicken'], '† Sprich leise mit: Mütze, Kleinster, Schal, barfuß, Flicken.')]
T[4, 2] = [('leiste', '† Ohne Hut kein Hutladen. Verhaftet wird erst ganz am Ende.')]
T[4, 3] = [('such', 'Finde fünf Dinge im Hotelzimmer.', ['Roman', 'Pfeife', 'Glas Wasser', 'Schachtel mit Pillen', 'Leiter am Fenster'], '† Der Roman ist auf dem Bett. Zwei Dinge sind am Fenster.')]
T[4, 4] = [('fragen', 'Was zeigt der Versuch mit den Pillen?', ['† Alle warten und warten.', '† Sie ist weiß.', '† Die erste Pille tat nichts. Die zweite schon.'])]
T[4, 5] = [('leiste', '† Zuerst muss die Droschke vor der Tür stehen. Es klickt ganz zum Schluss.'),
  ('fragen', 'Wie hat Holmes ihn gefangen?', ['† Er fährt eine Droschke.', '† Er bückt sich nach dem Riemen.', '† Holmes hatte sie vorher bereitgelegt.'])]
# ---------------------------------------------------------------- 5 Im Land am Salzsee
T[5, 1] = [('fragen', 'Was geschieht in der Wüste?', ['† Es ist etwa fünf Jahre alt.', '† In der Wüste gibt es fast keines.', '† Es ist rosa.'])]
T[5, 2] = [('folge', 'Die Herde macht kurz Platz. Merke dir, wo die Lücken aufgehen, und führe Poncho hindurch.', 'Lücken', ['Links', 'Vorn', 'Rechts', 'Zurück', 'Vorn'], '† Sprich leise mit: links, vorn, rechts, zurück.')]
T[5, 3] = [('leiste', '† Die Zahlen werden jeden Tag kleiner.')]
T[5, 4] = [('kurs', 'Führe die drei ungesehen vom Haus bis über den Pass. Weiche den Wachen aus.', [(1, 9), (3, 8), (5, 6), (3, 4), (1, 2), (4, 0)],
  [('V', 'Vordertür mit Wache†', [(3, 7), (3, 6), (4, 7)]), ('H', 'Hintertür mit Wache†', [(0, 7), (1, 7), (2, 2)])], '† Geh von unten nach oben. Um die Wachen musst du außen herum.')]
T[5, 5] = [('fragen', 'Was liest Jefferson aus den Spuren?', ['† Ein einzelnes Pferd macht nicht so viele Spuren.', '† Dort sind sie auch hergekommen.', '† Jefferson findet nur einen einzigen Hügel, den von John Ferrier.'])]
# ---------------------------------------------------------------- 6 Das letzte Glied der Kette
T[6, 1] = [('kurs', 'Folge der Spur um die halbe Welt.', [(0, 6), (1, 5), (6, 2), (5, 8), (4, 5), (3, 6)],
  [('S', 'Sturm auf dem Atlantik†', [(2, 5), (2, 6), (2, 4), (2, 3)]), ('P', 'Packeis im Norden†', [(2, 0), (3, 0), (4, 0)])], '† Fahr zwischen Sturm und Packeis hindurch nach rechts. London liegt am Ende in der Mitte.')]
T[6, 2] = [('leiste', '† Alles beginnt in der Droschke. Den Polizisten trifft er erst, als er zurückkommt.')]
T[6, 3] = [('brett', '† Ein Räuber lässt kein Geld liegen. Ein Ring gehört zu einer Hochzeit.')]
# ---------------------------------------------------------------- 7 Sechs Perlen
T[7, 1] = [('brett', '† W steht für den Namen. Beulen und Kratzer kommen, wenn man nicht achtgibt.')]
T[7, 2] = [('leiste', '† Es fängt mit dem Vater an. Die Perlen kommen erst, als jemand Marys Adresse kennt.')]
T[7, 3] = [('such', 'Finde fünf Dinge auf dem alten Plan.', ['Rotes Kreuz', 'Vier Kreuze', 'Vier Namen', 'Nadellöcher', 'Langer Gang'], '† Kreuze und Namen sind mit der Hand geschrieben. Die Löcher sind am Rand.')]
T[7, 4] = [('kurs', 'Folge der Kutsche durch den Nebel.', [(1, 0), (4, 1), (2, 3), (5, 5), (2, 7), (4, 9)],
  [('T', 'Themse abseits der Brücke†', [(0, 5), (1, 5), (2, 5), (3, 5), (4, 5)]), ('G', 'Gesperrte Gasse†', [(3, 8), (4, 8), (3, 7)])], '† Über die Themse kommst du nur auf der Brücke, rechts im Bild.')]
T[7, 5] = [('fragen', 'Was erzählt Thaddäus Scholto?', ['† Er wurde so aufgeregt, dass ihm die Hand an die Brust fuhr.', '† Er dachte, man würde ihm die Schuld geben.', '† Er wollte gerecht sein und teilen.'])]
# ---------------------------------------------------------------- 8 Pondicherry-Lodge
T[8, 1] = [('leiste', '† Im Garten war nichts. Erst messen, dann rechnen, dann hämmern.')]
T[8, 2] = [('ue', 'Bring den Türsteher dazu, dass er euch einlässt. Wähle, was Holmes sagt.', 'Mc. Murdo', 'Mc. Murdo†', ('stur†', 'neugierig†', 'begeistert†'),
  ['† Er hebt die Laterne und sieht genauer hin.', '† Er kratzt sich am Kopf.', '† Er strahlt über das ganze Gesicht.'], '† Holmes und der Türsteher haben einmal gegeneinander geboxt.', '† Er verschränkt die Arme.')]
T[8, 3] = [('such', 'Finde fünf Spuren im Zimmer.', ['Schwarzer Dorn', 'Trittleiter', 'Seil', 'Gesprungene Flasche', 'Zettel'], '† Zwei Dinge liegen auf dem Tisch. Die Leiter steht unter dem Loch in der Decke.')]
T[8, 4] = [('fragen', 'Wie kam der Täter ins Zimmer?', ['† Dort passt kein Mensch hindurch.', '† Durch die Klappe sieht man die Sterne.', '† Vergleiche sie mit Watsons Füßen.'])]
T[8, 5] = [('brett', '† Ein Holzbein macht einen runden Kreis. Der andere hatte keine Schuhe an.'),
  ('fragen', 'Was hat Holmes herausgefunden?', ['† Einer hat ein Holzbein, einer ist klein.', '† Es liegt dick zusammengerollt am Boden.', '† Holmes muss ihn trösten.'])]
# ---------------------------------------------------------------- 9 Toby auf der Fährte
T[9, 1] = [('fragen', 'Wie kommt Watson an den Hund?', ['† Er zählt, was in seinem Haus alles bellt.', '† Es ist der Name eines Freundes.', '† Er heißt Toby.'])]
T[9, 2] = [('kurs', 'Folge Toby durch das schlafende London.', [(1, 0), (3, 1), (5, 3), (3, 5), (1, 6), (3, 9)],
  [('F', 'Hauptstraße mit Fuhrwerken†', [(3, 2), (3, 3), (4, 4)]), ('H', 'Fremde Hunde†', [(2, 7), (2, 8), (3, 8)])], '† Weiche den Fuhrwerken nach rechts aus. An den fremden Hunden geht es außen vorbei.')]
T[9, 3] = [('fragen', 'Was ist mit Tobys Nase los?', ['† Es riecht genauso stark wie die Spur.', '† Am Knights-Platz wusste Toby nicht weiter.', '† Dort muss der richtige Weg noch zu finden sein.'])]
T[9, 4] = [('ue', 'Bring Frau Smith zum Reden, ohne dass sie etwas merkt.', 'Frau Smith', 'Frau Smith†', ('vorsichtig†', 'gesprächig†', 'plaudert alles aus†'),
  ['† Nein, sie hat es ganz genau gehört!', '† Sie schüttelt den Kopf.', '† Nein, er hat einen weißen Ring!'], '† Tu so, als wäre dir alles egal. Dann will sie dich verbessern.', '† Sie macht den Mund wieder zu.')]
T[9, 5] = [('folge', 'Die Farben der Aurora leuchten nacheinander auf. Merke sie dir und tippe sie nach.', 'Farben', ['Schwarzes Boot', 'Erster roter Streifen', 'Zweiter roter Streifen', 'Schwarzer Schornstein', 'Weißer Ring'], '† Von unten nach oben: Boot, zwei Streifen, Schornstein, Ring.')]
# ---------------------------------------------------------------- 10 Jagd auf der Themse
T[10, 1] = [('such', 'Sieh dir den alten Seemann genau an. Finde fünf Dinge.', ['Weißer Bart', 'Buschige Augenbrauen', 'Buntes Tuch', 'Knotenstock', 'Dicke Wolljacke'], '† Drei Dinge sind an Kopf und Hals.')]
T[10, 2] = [('fragen', 'Wie hat Holmes das Boot gefunden?', ['† Dort werden Schiffe gebaut und geflickt.', '† Fünfzehnmal hat er umsonst gefragt.', '† Der Werkführer wundert sich darüber.'])]
T[10, 3] = [('kurs', 'Hol die Aurora ein! Steuere das Polizeiboot die Themse hinunter.', [(0, 2), (2, 2), (5, 1), (4, 5), (1, 6), (5, 9)],
  [('K', 'Schlepper mit Kähnen', [(3, 2), (3, 3), (4, 3)]), ('H', 'Handelsschiff', [(2, 7), (3, 7), (3, 8)])], '† Am Schlepper fährst du oben vorbei, am Handelsschiff ganz unten.'),
  ('folge', 'Die Zeichen im Maschinenraum leuchten auf. Merke dir die Folge und gib sie weiter.', 'Zeichen', ['Kohle', 'Dampf', 'Links', 'Kohle', 'Rechts'], '† Sprich leise mit: Kohle, Dampf, links, Kohle, rechts.')]
T[10, 4] = [('fragen', 'Was ist mit der Truhe?', ['† Small hat ihn ins Wasser geworfen.', '† Damit stochert man sonst im Kamin.', '† Watson ruft: „Der Schatz ist fort!“'])]
# ---------------------------------------------------------------- 11 Jonathan Smalls Geschichte
T[11, 1] = [('leiste', '† Soldat war er zuerst. Das Tor bewacht er erst, als der Aufstand schon tobt.')]
T[11, 2] = [('brett', '† Am Tor standen drei Wächter. Die anderen hatten mit dem Kaufmann und seiner Reise zu tun.')]
T[11, 3] = [('brett', '† Verabredet war, fair zu teilen. Scholto behielt alles für sich.')]
T[11, 4] = [('leiste', '† Erst werden die beiden Freunde. England kommt ganz zum Schluss.')]
T[11, 5] = [('brett', '† Wer kam frei, wer wurde glücklich? Und was liegt für immer im Fluss?')]
FLAECHEN = {  # Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
 (1, 5): ([('Anker auf der Hand', (49, 46.5, 58, 52)), ('Stock', (52, 36.5, 64.5, 45), (64.5, 44, 76, 53), (71, 53.3, 84, 65)), ('Blauer Umschlag', (9, 52.2, 41, 66.5)),
           ('Hausnummer', (16.5, 22.5, 30, 28.5)), ('Hoch erhobener Kopf', (42, 18.5, 62, 30))], []),
 (2, 1): ([('Radspuren', (62, 51, 73, 61.8), (52, 60, 66.5, 71), (82, 50, 95, 70), (68, 84, 84, 100)), ('Scharfer Hufabdruck', (26, 87, 43, 95)), ('Große Pfütze', (57, 71.2, 100, 83), (42, 72, 56.9, 80.5)),
           ('Schmale Schuhabdrücke', (67, 62, 81.5, 69)), ('Breite Stiefelabdrücke', (46, 92, 61, 100), (10, 78, 24, 88), (29.5, 71.8, 41, 77))], []),
 (2, 3): ([('Goldene Uhr', (15, 87.3, 35.2, 93.5)), ('Nadel mit Hundekopf', (31, 83.3, 38, 87.1), (35.5, 87.2, 45, 92.5)), ('Visitenkarten', (38.3, 79, 59, 87)),
           ('Kleines Buch', (60.5, 81, 78, 88)), ('Zwei Briefe', (47.5, 88.2, 76, 96.5))], []),
 (4, 3): ([('Roman', (5.5, 62.5, 30, 70)), ('Pfeife', (51, 63.5, 64, 67.5)), ('Glas Wasser', (75, 58.3, 83, 65)), ('Schachtel mit Pillen', (64.5, 51.5, 77.5, 56.5)),
           ('Leiter am Fenster', (51.5, 31, 67.5, 51.3))], []),
 (7, 3): ([('Rotes Kreuz', (47, 52, 56, 57)), ('Vier Kreuze', (47, 31.5, 53.4, 35), (53.5, 29.3, 61, 32.4)), ('Vier Namen', (53.6, 32.6, 64, 38.5), (49, 35.2, 53.5, 39)),
           ('Nadellöcher', (0.5, 47.5, 10, 54), (9, 54.2, 16, 59), (86, 46, 100, 56), (77, 57.5, 90, 64)), ('Langer Gang', (24, 55, 46, 61), (57, 44.5, 71, 51.5))], []),
 (8, 3): ([('Schwarzer Dorn', (70, 56, 88.5, 60.5)), ('Trittleiter', (55, 32, 80, 50), (52, 50.1, 64, 62)), ('Seil', (0, 87, 10, 92.5), (10.1, 88.5, 42, 100)), ('Gesprungene Flasche', (78, 76, 98, 95.5)),
           ('Zettel', (88.7, 57.5, 100, 63))], []),
 (10, 1): ([('Weißer Bart', (31.5, 34.2, 46.5, 42)), ('Buschige Augenbrauen', (36, 30, 47, 33.8)), ('Buntes Tuch', (27.5, 37, 31.4, 42), (30, 42.2, 39.8, 48.5)), ('Knotenstock', (23, 60.5, 30.5, 82), (21, 82.1, 28, 98)),
            ('Dicke Wolljacke', (3, 36, 27.4, 53), (0, 53.1, 19, 67), (31, 49, 45, 62))], []),
}

if __name__ == '__main__': bauen('sherlock-holmes', 'Sherlock Holmes (Arthur Conan Doyle)', 'sh', T, 11, FLAECHEN)
