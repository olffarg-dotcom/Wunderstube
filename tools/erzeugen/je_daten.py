# Spieldaten für „Jane Eyre“ (Grundlage: drehbuch-kapitel-01.md … -14.md, freigegeben 22.12.2026). † = ohne Buchgrundlage.
# Fragen, Karten, Tafeln und Überzeugen-Runden liest jane_eyre.py direkt aus den Drehbüchern; hier steht nur, was dort fehlt:
#   ('fragen', Aufgabe, [Tipp je Frage]) · ('leiste', Aufgabe, Tipp) · ('brett', Aufgabe, Tipp) · ('ue', Aufgabe, Gegenüber, Anzeige, Stufen, [Antwort je Runde], Tipp, Reaktion)
#   fertige Schritte (dict) für Abfolge, Kurs und Suchbild.
from ts_daten import sperren, zeichen, FREI
from zm_mech import abfolge, kurs, suchbild, tippflaechen

SUCH = 'Hier ist nichts Gesuchtes.'
def reihe(aufgabe, wort, glieder, tipp, runden=(3, 4, 5)): return zeichen(abfolge(aufgabe, glieder, list(runden), tipp), wort)
def such(aufgabe, ziele, tipp): return suchbild(aufgabe, ziele, [], tipp, fehl=SUCH)
T = {}

# ---------------------------------------------------------------- 1
T[1, 1] = [such('Finde fünf Dinge in Janes Versteck und in ihrem Buch.', [('Roter Vorhang', 14, 30, 11), ('Bücherschrank', 86, 32, 11), ('Felsen im Meer', 36, 78, 7), ('Zerbrochenes Boot', 64, 82, 7), ('Mond', 58, 70, 5)],
  '† Zwei Dinge sind im Zimmer. Die anderen drei sind auf den Bildern im Buch.')]
T[1, 2] = [reihe('John zielt mit dem Buch. Merke dir, wohin, und weiche rechtzeitig aus.', 'Bewegungen', ['Links', 'Rechts', 'Oben', 'Unten', 'Mitte'], '† Sprich leise mit: links, rechts, oben, unten, Mitte.')]
T[1, 3] = [('fragen', 'Was weißt du über das rote Zimmer?', ['† Er hat Jane aufgenommen, als sie ein Baby war.', '† Es geht darum, wie es Jane im Haus gehen soll.', '† Wer steht vor dem Spiegel?'])]
T[1, 4] = [('fragen', 'Was erfährt Mr. Lloyd?', ['† Er kennt sich mit Medizin aus.', '† Es liegt nicht an der Kutsche.', '† Dort könnte sie lernen und neu anfangen.'])]
T[1, 5] = [('ue', 'Antworte so ehrlich wie Jane.', 'Mr. Brocklehurst', 'Janes Mut†', ('ängstlich†', 'aufrecht†', 'furchtlos†'),
  ['† Er zieht die buschigen Brauen hoch.', '† Er nickt kurz.', '† Er schnappt nach Luft.'], '† Jane hat sich vorgenommen, genau das zu sagen, was sie denkt.', '† Das glaubt er dir nicht.')]
T[1, 6] = [('ue', 'Hilf Jane, alles zu sagen.', 'Mrs. Reed', 'Mrs. Reed†', ('kalt†', 'unsicher†', 'sprachlos†'),
  ['† Mrs. Reed lässt die Nadel sinken.', '† Ihre Stimme wird leiser.', '† Sie steht hastig auf.'], '† In der Szene steht, was Jane ihrer Tante sagen will.', '† Mrs. Reed näht einfach weiter.')]
# ---------------------------------------------------------------- 2
T[2, 1] = [('leiste', 'Ordne Janes Reise, vom Morgen bis in die Nacht.', '† Es beginnt im Haus und endet an der offenen Kutschentür.')]
T[2, 2] = [('fragen', 'Was ist mit dem Frühstück los?', ['† Du kannst es riechen.', '† Beides kann man kalt essen.', '† „Ich nehme das auf mich“, sagt sie.'])]
T[2, 3] = [('leiste', 'Bring den Schultag in die richtige Reihenfolge.', '† Vor dem Frühstück wird schon gelesen. Der Kaffee kommt am Nachmittag.')]
T[2, 4] = [('brett', 'Wer denkt so? Ordne die Sätze den beiden Mädchen zu.', '† Jane will sich wehren. Helen will verzeihen.')]
T[2, 5] = [reihe('Mr. Brocklehursts Blick wandert. Halte die Tafel immer an die richtige Stelle.', 'Blicke', ['Links', 'Rechts', 'Oben', 'Unten', 'Mitte'], '† Sprich leise mit: links, rechts, oben, unten, Mitte.')]
# ---------------------------------------------------------------- 3
T[3, 1] = [such('Finde fünf Dinge in Miss Temples Zimmer.', [('Teekanne', 40, 62, 8), ('Porzellantassen', 62, 68, 8), ('Geröstetes Brot', 34, 78, 8), ('Offene Schublade', 82, 50, 10), ('Kuchen', 70, 82, 8)],
  '† Vier Dinge sind auf dem Tisch oder in Miss Temples Nähe. Die Schublade gehört zu einem Möbelstück.')]
T[3, 2] = [('leiste', 'Lege Janes Geschichte der Reihe nach hin, damit Miss Temple sie prüfen kann.', '† Ohne das Buch kein rotes Zimmer. Der Brief kommt am Schluss.')]
T[3, 3] = [('brett', 'Drinnen und draußen sind zwei Welten. Ordne zu.', '† Draußen wächst und blüht es. Drinnen wird gepflegt.')]
T[3, 4] = [('fragen', 'Was geschieht in dieser Nacht?', ['† Wem gehört das Zimmer mit dem kleinen Bett?', '† Janes Füße sind nackt und kalt.', '† Jane lässt ihre Freundin nicht allein.'])]
T[3, 5] = [('leiste', 'Wie kommt Jane zu ihrer neuen Stelle? Ordne die Schritte.', '† Erst geht Miss Temple fort. Dann braucht Jane eine Idee, einen Brief und Geduld.')]
# ---------------------------------------------------------------- 4
T[4, 1] = [('fragen', 'Wie kommt Jane nach Thornfield?', ['† Dort kann man essen und schlafen.', '† Sie klingelt nach jemandem.', '† Der Mann mit dem Wagen sagt es.'])]
T[4, 2] = [('brett', 'Wer ist wer in Thornfield? Ordne die Karten zu.', '† Mrs. Fairfax arbeitet im Haus. Nur einem gehört es.')]
T[4, 3] = [kurs('Zeichne den Weg durchs Haus, von ganz unten bis aufs Dach.', 7, 10, [(1, 9, 'Halle mit der Uhr'), (4, 7, 'Eichentreppe'), (1, 5, 'Dritter Stock'), (5, 4, 'Dachboden'), (3, 2, 'Leiter'), (3, 0, 'Dach')],
  sperren(('Z', 'Verschlossenes Zimmer†', [(2, 7), (2, 6), (3, 6)]), ('D', 'Dunkles Zimmer†', [(2, 3), (3, 3), (4, 3)])), 4, '† Geh von unten nach oben. Um die verschlossenen Zimmer musst du außen herum.', FREI)]
T[4, 4] = [('fragen', 'Was ist im dritten Stock los?', ['† Hört es sich froh an?', '† Mrs. Fairfax ruft gleich ihren Namen.', '† Mrs. Fairfax sagt, woran sie arbeitet.'])]
T[4, 5] = [('leiste', 'Was geschieht auf dem Weg nach Hay? Ordne die Karten.', '† Der Hund kommt vor dem Pferd. Die Peitsche kommt ganz am Schluss.')]
# ---------------------------------------------------------------- 5
T[5, 1] = [('fragen', 'Was wird beim Tee geredet?', ['† Mr. Rochester staunt: So lange!', '† Es sind Wesen aus alten Geschichten.', '† Jane bleibt ernst und spielt sein Spiel mit.'])]
T[5, 2] = [such('Finde fünf Dinge auf Janes drei Bildern.', [('Schwarzer Vogel', 24, 24, 8), ('Goldenes Armband', 32, 32, 5), ('Stern auf der Stirn', 64, 38, 5), ('Eisberg', 40, 78, 11), ('Nordlicht', 66, 66, 9)],
  '† Auf jedem der drei Bilder ist mindestens ein Fundstück.')]
T[5, 3] = [('ue', 'Antworte so ehrlich wie Jane.', 'Mr. Rochester', 'Mr. Rochester†', ('spöttisch†', 'erstaunt†', 'beeindruckt†'),
  ['† Er zieht die dunklen Brauen hoch.', '† Er lacht leise.', '† Er sieht dich lange an.'], '† Lies nach, was Jane am Feuer denkt. Genau das sagt sie.', '† Er winkt ab: Das meinst du nicht ernst.')]
T[5, 4] = [('leiste', 'Bring Mr. Rochesters Geschichte in die richtige Reihenfolge.', '† Zuerst ist er verliebt. Auf dem Balkon merkt er, dass etwas nicht stimmt.')]
T[5, 5] = [reihe('Lösche das Feuer. Merke dir, wo die Flammen aufspringen, und gieße in derselben Reihenfolge.', 'Stellen', ['Links', 'Rechts', 'Oben', 'Unten', 'Mitte'], '† Sprich leise mit: links, rechts, oben, unten, Mitte.'),
  ('fragen', 'Was hat Jane in dieser Nacht bemerkt?', ['† Es klingt tief und kommt vom Schlüsselloch.', '† Sie führt in den dritten Stock.', '† Sie leuchtet noch.'])]
# ---------------------------------------------------------------- 6
T[6, 1] = [('brett', 'Was erzählt man im Haus, und was weiß Jane? Ordne zu.', '† Jane war dabei. Die anderen kennen nur, was man ihnen gesagt hat.')]
T[6, 2] = [('brett', 'Welche Karte gehört zu welchem Bild?', '† Jane malt sich ohne jeden Schmuck. Blanche malt sie so prächtig wie möglich.')]
T[6, 3] = [('leiste', 'Ordne die aufregenden Tage in Thornfield.', '† Erst wird geputzt, dann geschmückt. Umgezogen wird sich kurz vor der Ankunft.')]
T[6, 4] = [such('Finde fünf Dinge im Salon.', [('Kronleuchter', 50, 14, 12), ('Vase mit Blumen', 18, 56, 9), ('Lady Ingrams Turban', 62, 40, 7), ('Klavier', 82, 62, 12), ('Jane hinter dem Vorhang', 12, 34, 9)],
  '† Einer davon hängt an der Decke. Jane macht sich ganz klein.')]
T[6, 5] = [('fragen', 'Löse das Ratespiel der Gäste.', ['† Es gibt einen weißen Schleier und eine Braut.', '† Der Mann im zweiten Bild sitzt daran.', '† Im dritten Bild siehst du einen Mann in Ketten.'])]
# ---------------------------------------------------------------- 7
T[7, 1] = [('fragen', 'Wer ist der Fremde?', ['† Jane hört, wie er genannt wird.', '† Dort ist es immer heiß.', '† Er rückt auch ganz dicht ans Feuer.'])]
T[7, 2] = [('ue', 'Lass dir nichts entlocken.', 'Die Alte', 'Die Alte†', ('überlegen†', 'verblüfft†', 'beeindruckt†'),
  ['† Sie kichert unter ihrem Hut.', '† Sie beugt sich vor.', '† Sie schweigt einen Moment.'], '† Jane hat sich vorher überlegt, was sie sagt und was nicht.', '† Die Alte schüttelt den großen Hut.')]
T[7, 3] = [such('Woran verrät sich die Verkleidung? Finde fünf Hinweise.', [('Kräftige Hand', 40, 58, 7), ('Ring', 52, 60, 5), ('Stiefel unter dem Mantel†', 56, 88, 9), ('Verknotete Schnur', 50, 40, 6), ('Tief sitzender Hut', 50, 22, 11)],
  '† Schau von oben nach unten: Hut, Hals, Hand, Fuß.')]
T[7, 4] = [reihe('Geräusche in der Nacht! Merke dir, woher sie kommen.', 'Geräusche', ['Schrei von oben', 'Poltern über mir', 'Hilferuf', 'Türenschlagen', 'Schritte auf der Treppe'], '† Es beginnt mit dem Schrei. Ganz zuletzt kommt jemand die Treppe herunter.')]
T[7, 5] = [('leiste', 'Was geschieht in dieser langen Nacht? Ordne die Karten.', '† Ohne Schwamm kann Jane nicht helfen. Pilot bellt, weil jemand kommt.')]
# ---------------------------------------------------------------- 8
T[8, 1] = [('fragen', 'Was bringt der Besuch?', ['† Er ist mit jemandem verheiratet, den Jane lieb hat.', '† Sie hat Jane früher eingesperrt.', '† Eine Woche verspricht sie nicht. Aber etwas anderes.'])]
T[8, 2] = [('brett', 'Welche Karte gehört zu welcher Schwester?', '† Eliza ist streng mit sich. Georgiana hat es gern bequem.')]
T[8, 3] = [('leiste', 'Was hat Mrs. Reed getan? Ordne, was zuerst und was später geschah.', '† Das Versprechen ist am ältesten. Den Brief zeigt sie erst ganz am Ende.')]
T[8, 4] = [kurs('Zeichne Janes Heimweg über die Felder.', 7, 10, [(5, 0, 'Gasthaus in Millcote'), (2, 1, 'Felder'), (5, 4, 'Heuwiese'), (1, 5, 'Rosenhecke'), (4, 8, 'Dornenstrauch'), (2, 9, 'Steinstufen')],
  sperren(('W', 'Eingezäunte Weide†', [(3, 2), (3, 3), (4, 2)]), ('Z', 'Zweite Weide†', [(2, 6), (3, 6), (2, 7)])), 4, '† Die Weiden sind abgesperrt. Geh außen herum.', FREI)]
# ---------------------------------------------------------------- 9
T[9, 1] = [such('Finde fünf Dinge im abendlichen Garten.', [('Erster Stern', 68, 10, 7), ('Stachelbeeren', 18, 60, 9), ('Kirschen', 30, 28, 9), ('Nachtfalter', 54, 82, 8), ('Alte Kastanie mit Bank', 80, 44, 14)],
  '† Der Stern ist am Himmel. Der Falter sitzt am Boden.')]
T[9, 2] = [('ue', 'Hilf Jane, für sich selbst zu sprechen.', 'Mr. Rochester', 'Janes Mut†', ('traurig†', 'stolz†', 'glücklich†'),
  ['† Er schweigt und hört zu.', '† Er nimmt deine Hand.', '† Er dreht sein Gesicht ins Mondlicht.'], '† In der Szene steht, was Jane fühlt und was sie sehen will.', '† Er versteht dich nicht.')]
T[9, 3] = [('brett', 'Wer wünscht sich was für die Hochzeit?', '† Mr. Rochester mag es bunt und kostbar. Jane mag es schlicht.')]
T[9, 4] = [('fragen', 'Was spinnt sich Mr. Rochester zusammen?', ['† Du siehst ihn am Himmel.', '† Auch das findet man am Himmel.', '† Adele denkt praktisch: Wie soll man da hinkommen?'])]
# ---------------------------------------------------------------- 10
T[10, 1] = [such('Finde fünf Dinge in dieser Sturmnacht.', [('Gespaltener Baum', 34, 46, 15), ('Roter Mond', 38, 20, 8), ('Äpfel im Gras', 24, 86, 9), ('Parktor', 84, 48, 11), ('Hund Pilot', 66, 78, 9)],
  '† Der Mond scheint durch den Spalt im Baum. Pilot läuft vor dem Tor.')]
T[10, 2] = [reihe('Folge der Kerze durch das dunkle Zimmer. Merke dir ihren Weg.', 'Orte', ['Am Schrank', 'Am Spiegel', 'Am Fenster', 'An der Tür', 'An Janes Bett'], '† Es beginnt am Schrank. An Janes Bett geht die Kerze aus.')]
T[10, 3] = [kurs('Führe Jane und Mr. Rochester zur Kirche.', 7, 10, [(1, 0, 'Treppe'), (4, 1, 'Halle'), (2, 4, 'Fahrweg'), (5, 5, 'Parktor'), (2, 7, 'Friedhofstor'), (4, 9, 'Kirche')],
  sperren(('G', 'Alte Gräber†', [(3, 7), (3, 8), (2, 8)]), ('R', 'Rosenbeet†', [(3, 2), (3, 3), (4, 3)])), 3, '† Um das Rosenbeet geht es außen herum. Zwischen den Gräbern ist kein Weg.', FREI)]
T[10, 4] = [('fragen', 'Was kommt in der Kirche heraus?', ['† Mr. Briggs nennt sogar ihren Namen.', '† Er kennt sich mit Gesetzen aus.', '† „Sie ist meine Schwester“, sagt er.']),
  ('leiste', 'Was passiert in der Kirche? Ordne die Karten.', '† Mr. Mason zeigt sich erst nach dem Anwalt. Mr. Rochester spricht zuletzt.')]
T[10, 5] = [('brett', 'Jetzt lösen sich alle Rätsel. Ordne sie den beiden Frauen zu.', '† Grace ist die Pflegerin. Alles Unheimliche kam von der anderen.')]
# ---------------------------------------------------------------- 11
T[11, 1] = [('leiste', 'Ordne Mr. Rochesters Leben.', '† Krank wird Bertha erst nach der Hochzeit. Jane trifft er ganz zuletzt.')]
T[11, 2] = [('ue', 'Hilf Jane, ihrem Herzen zu antworten.', 'Janes Herz', 'Janes Herz†', ('stürmisch†', 'zitternd†', 'fest†'),
  ['† Dein Herz klopft und klopft.', '† Dein Herz wird ruhiger.', '† Dein Herz tut weh, aber es gibt dir recht.'], '† Jane findet in der Szene drei Gründe: seine Frau, sich selbst und die schweren Tage.', '† Dein Herz hört nicht auf dich.')]
T[11, 3] = [reihe('Schleiche leise aus dem Haus. Merke dir den Weg.', 'Stationen', ['Mrs. Fairfax’ Tür', 'Adeles Tür', 'Mr. Rochesters Tür', 'Küche', 'Kleine Pforte'], '† Erst kommen die drei Schlafzimmer, dann die Küche. Zuletzt geht es hinaus.')]
T[11, 4] = [('fragen', 'Was geschieht am Kreuzweg?', ['† Es liegt noch in der Kutsche.', '† Er hat vier Arme.', '† Es wächst dort ganz hoch.'])]
T[11, 5] = [kurs('Führe Jane sicher durchs Moor zum Licht.', 7, 10, [(5, 9, 'Hügel'), (2, 8, 'Sumpf'), (4, 5, 'Heller Weg'), (1, 4, 'Mauer'), (3, 2, 'Pforte'), (5, 0, 'Fenster')],
  sperren(('M', 'Tiefes Moorloch†', [(3, 7), (3, 6), (4, 7)]), ('L', 'Zweites Moorloch†', [(2, 3), (3, 3), (4, 3)])), 3, '† Die Moorlöcher sind tief. Such dir einen Weg daran vorbei.', FREI)]
# ---------------------------------------------------------------- 12
T[12, 1] = [('fragen', 'Wer hilft Jane in der Regennacht?', ['† Essen kann man ihn nicht.', '† Sie fürchtet, dass draußen noch andere warten.', '† Er ist der Herr des Hauses.'])]
T[12, 2] = [('brett', 'Wer ist wer? Ordne die Karten den drei Geschwistern zu.', '† Diana gibt den Ton an, Mary ist die Stille.')]
T[12, 3] = [('fragen', 'Wie geht es mit Jane weiter?', ['† Sie hat ein Geheimnis.', '† St. John will eine Schule für Mädchen aufmachen.', '† Darin kann sie wohnen.'])]
T[12, 4] = [('leiste', 'Ordne Janes ersten Schultag.', '† Die Orange gibt es am Abend. Rosamond kommt nach St. John.')]
T[12, 5] = [such('Finde fünf Dinge in Janes Stube.', [('Bild von Rosamond', 48, 56, 9), ('Palette', 24, 72, 9), ('Neues Buch', 74, 74, 8), ('Taschenuhr', 54, 80, 6), ('Glänzender Herd', 82, 40, 12)],
  '† Vier Dinge liegen auf dem Tisch. Der Herd steht hinten im Raum.')]
T[12, 6] = [('fragen', 'Was macht St. John da?', ['† Es ist nur ein schmaler Streifen.', '† Er trägt ihn an der Hand.', '† Jane malt mit bunten Farben.'])]
# ---------------------------------------------------------------- 13
T[13, 1] = [('leiste', 'St. John erzählt Janes Leben. Ordne es.', '† Nach der Tante kommt die Schule. Am Ende weiß niemand, wo sie ist.')]
T[13, 2] = [('fragen', 'Was bedeutet das Erbe für Jane?', ['† Seine Mutter war die Schwester von Janes Vater.', '† Zähle: Jane, St. John, Diana und Mary.', '† Teile 20.000 durch vier.'])]
T[13, 3] = [such('Finde fünf Dinge in der Küche von Moorhouse.', [('Bienenwachs', 22, 74, 7), ('Korb mit Torf', 82, 80, 10), ('Eier', 42, 62, 7), ('Rosinen', 60, 66, 7), ('Weihnachtskuchen', 74, 56, 9)],
  '† Der Torf steht am Boden. Die anderen Dinge liegen auf den Tischen.')]
T[13, 4] = [('ue', 'Hilf Jane, standhaft zu bleiben.', 'St. John', 'Janes Stimme†', ('leise†', 'deutlich†', 'klar†'),
  ['† Er schüttelt den Kopf.', '† Seine Lippen werden schmal.', '† Er schweigt eisig.'], '† Jane mag ihn wie einen Bruder. Sie weiß, was er fühlt und wer das alles will.', '† St. John hört darüber hinweg.')]
T[13, 5] = [('fragen', 'Was hört Jane in dieser Nacht?', ['† Es ist jedes Mal dasselbe Wort.', '† Jane kennt sie und hat sie nie vergessen.', '† Gleich danach rennt sie hinaus.'])]
# ---------------------------------------------------------------- 14
T[14, 1] = [such('Finde fünf Dinge an der Ruine.', [('Krähen', 72, 12, 9), ('Steinkugel am Tor', 16, 50, 9), ('Leeres Fensterloch', 50, 32, 8), ('Umgefallener Schornstein', 66, 68, 13), ('Gras zwischen den Steinen', 40, 84, 9)],
  '† Die Krähen fliegen oben. Die Steinkugel sitzt auf einem Pfeiler.')]
T[14, 2] = [('leiste', 'Was geschah in der Brandnacht? Ordne die Karten.', '† Ohne Schlüssel kommt niemand aus dem Zimmer. Das Haus stürzt erst ganz am Ende ein.')]
T[14, 3] = [kurs('Führe Jane durch den dunklen Wald nach Ferndean.', 7, 10, [(1, 9, 'Eisentor'), (4, 8, 'Graspfad'), (2, 5, 'Alte Bäume'), (5, 4, 'Gitter'), (2, 2, 'Kiesweg'), (4, 0, 'Haustür')],
  sperren(('G', 'Gestrüpp†', [(3, 7), (3, 6), (2, 7)]), ('D', 'Dichtes Gestrüpp†', [(2, 3), (3, 3), (4, 3)])), 3, '† Durch das Gestrüpp kommst du nicht. Bleib auf dem Weg außen herum.', FREI)]
T[14, 4] = [('fragen', 'Wer bringt das Wasser?', ['† „Geben Sie mir das Tablett“, sagt sie.', '† Er hat vier Pfoten.', '† Sehen kann er nicht. Aber er kann fühlen.'])]
T[14, 5] = [('brett', 'Was wurde aus wem? Ordne die Karten zu.', '† St. John ist weit weg. Diana und Mary reisen gern zu Jane.')]

# ---------------------------------------------------------------- Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
FLAECHEN = {
 (3, 1): ([('Teekanne', (32.4, 52.2, 53, 60.8)), ('Porzellantassen', (23, 58.4, 32.3, 63), (33.7, 62.6, 46.5, 66.2), (53.2, 56.5, 64, 60.8)),
           ('Geröstetes Brot', (48, 61, 72.8, 65)), ('Offene Schublade', (43.3, 45.8, 62.4, 52)), ('Kuchen', (43.4, 34, 72, 45.5))], []),
 (1, 1): ([('Roter Vorhang', (0, 0, 16, 30), (0, 30, 8, 66), (50, 0, 76, 28), (68, 28, 82, 68)), ('Bücherschrank', (77, 0, 100, 27), (83, 28, 100, 70)),
           ('Felsen im Meer', (30, 74.5, 50, 85.5), (30, 86.5, 45, 91.5), (50.5, 78.5, 60, 84)), ('Zerbrochenes Boot', (62, 82, 86.5, 91)), ('Mond', (71, 72.5, 83, 78.5))], []),
 (5, 2): ([('Schwarzer Vogel', (25, 8.5, 47, 20)), ('Goldenes Armband', (47.2, 9, 53.4, 15)), ('Stern auf der Stirn', (61.5, 38.5, 68, 43.5)),
           ('Eisberg', (46.2, 76, 80, 89)), ('Nordlicht', (23, 68, 46, 84), (46.2, 68, 62, 75.5))], []),
 (6, 4): ([('Kronleuchter', (48, 3, 85, 29)), ('Vase mit Blumen', (58, 54, 76, 69)), ('Lady Ingrams Turban', (91.5, 41.5, 100, 47.5)),
           ('Klavier', (72, 38, 91, 53.3), (76.5, 53.8, 88, 65)), ('Jane hinter dem Vorhang', (0, 45, 19, 75))], []),
 (7, 3): ([('Kräftige Hand', (48, 45.5, 68, 51.6), (48, 52, 55, 57)), ('Ring', (55.6, 52, 62, 56.5)), ('Stiefel unter dem Mantel†', (5, 82, 43, 99)),
           ('Verknotete Schnur', (55.5, 26.5, 71, 40.5)), ('Tief sitzender Hut', (45, 8, 89, 23.5))], []),
 (9, 1): ([('Erster Stern', (6, 0, 17, 8)), ('Stachelbeeren', (41, 62, 63, 88), (63.5, 77, 72, 84)), ('Kirschen', (0, 48, 20, 65), (0, 20, 28, 41)),
           ('Nachtfalter', (5, 87, 30, 97)), ('Alte Kastanie mit Bank', (60, 0, 100, 46), (30, 0, 59, 18))], []),
 (10, 1): ([('Gespaltener Baum', (30, 41.3, 58, 80), (62, 30, 100, 47), (0, 0, 70, 26)), ('Roter Mond', (36, 27, 60, 40.8)), ('Äpfel im Gras', (37, 86, 59.8, 100), (60, 90.7, 64, 100)),
            ('Parktor', (63, 51.5, 100, 71.5)), ('Hund Pilot', (60, 72.2, 95, 90.5))], []),
 (12, 5): ([('Bild von Rosamond', (55, 52, 67, 59.5)), ('Palette', (65.5, 60.2, 89.7, 65.3)), ('Neues Buch', (79.5, 55.2, 99, 59.8)), ('Taschenuhr', (90.2, 60.2, 100, 67)),
            ('Glänzender Herd', (88, 37, 100, 54.8))], []),
 (13, 3): ([('Bienenwachs', (10.5, 55.5, 27, 60.5)), ('Korb mit Torf', (1, 82, 31, 99)), ('Eier', (40, 42.3, 54, 47.2)), ('Rosinen', (90, 63.5, 100, 69.2)),
            ('Weihnachtskuchen', (83, 80.5, 100, 90.5))], []),
 (14, 1): ([('Krähen', (70, 1, 81, 6), (60, 8, 69, 11), (80, 11.5, 87, 15), (50, 6, 59, 12)), ('Steinkugel am Tor', (0, 51.5, 12, 60)),
            ('Leeres Fensterloch', (56, 25, 69, 37), (56, 42, 68, 55.5), (19, 16.5, 26, 23), (15, 27, 28, 38), (15, 41, 28, 54)), ('Umgefallener Schornstein', (51, 57, 91, 73)),
            ('Gras zwischen den Steinen', (48, 74, 66, 84), (76, 73.5, 90, 79), (14, 88, 30, 99), (80, 86, 100, 100))], []),
}
for nr, (ziele, stoerer) in FLAECHEN.items(): tippflaechen(dict(schritte=T[nr]), ziele, stoerer)
