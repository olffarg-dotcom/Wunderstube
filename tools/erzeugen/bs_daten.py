# Spieldaten für „Blindsicht“ (Grundlage: drehbuch-kapitel-01.md … -12.md, freigegeben 22.12.2026). † = ohne Buchgrundlage.
# Fragen, Karten, Tafeln, Reihenfolgen und Überzeugen-Runden liest blindsicht.py aus den Drehbüchern; hier steht nur, was dort fehlt:
#   ('fragen', Aufgabe, [Tipp je Frage]) · ('leiste', Aufgabe, Tipp) · ('brett', Aufgabe, Tipp) · ('such', Aufgabe, Gegenstände, Tipp) · ('ue', Aufgabe, Gegenüber, [Antwort je Runde], Tipp, Reaktion)
#   fertige Schritte (dict) für Abfolge und Kurs.
from ts_daten import sperren, zeichen, FREI
from zm_mech import abfolge, kurs

def reihe(aufgabe, wort, glieder, tipp): return zeichen(abfolge(aufgabe, glieder, [3, 4, 5], tipp), wort)
def weg(aufgabe, punkte, zonen, tipp, puffer=4): return kurs(aufgabe, 7, 10, punkte, sperren(*zonen), puffer, tipp, FREI)
T = {}

# ---------------------------------------------------------------- 1
T[1, 1] = [('leiste', 'Denke wie Siri. Wie hilft jemand, der nichts fühlt? Ordne, was geschah, von der Operation an.', '† Zuerst müsste er etwas fühlen. Erst als da nichts ist, fallen ihm die Geschichten ein.')]
T[1, 2] = [('such', 'Finde fünf Dinge in der Gruft.', ['Handschuhe', 'Zusammengerollte Susan', 'Gummiball', 'Leerer Sarg', 'Dein Spiegelbild'],
  '† Die Särge liegen in einer Reihe. Dich selbst siehst du in der Wand gegenüber.')]
T[1, 3] = [weg('Zeichne den Weg der Theseus nach.', [(1, 9, 'Abflug von der Erde'), (2, 6, 'Abbiegen nach Norden'), (4, 3, 'Langer Gleitflug'), (2, 0, 'Wende und Bremsen')],
  [('J', 'Jupiter†', [(1, 7), (1, 6), (0, 6)]), ('K', 'Altes Ziel im Kuipergürtel†', [(4, 6), (5, 6), (5, 5)])], '† Von unten nach oben. Am alten Ziel fliegt das Schiff vorbei.')]
T[1, 4] = [('leiste', 'Ordne die Räume des Schiffs von hinten nach vorn.', '† Die Fab steht ganz hinten. Ganz vorn kann man die Sterne sehen.')]
# ---------------------------------------------------------------- 2
T[2, 1] = [('fragen', 'Was weißt du über den Besuch bei Helen?', ['† Ihr Körper liegt auf einem Bett. Und ihr Geist?', '† Es gibt fast nichts zu sehen.', '† Ein bestimmtes Wort benutzt sie nie.'])]
T[2, 2] = [('such', 'Finde fünf Dinge auf der Straße.', ['Gitter aus Lichtern', 'Vampirin', 'Inhalator des Vaters', 'Wachdrohne', 'Jemand mit offenem Mund'],
  '† Schau am Himmel, in der Luft und unter den Leuten.')]
T[2, 3] = [('leiste', 'Ordne, was die Sonde erlebt.', '† Zuerst tut sie nur ihre Arbeit. Erst nach der Antwort von zu Hause sucht sie.')]
T[2, 4] = [('fragen', 'Was verrät der Anruf?', ['† Der Funk braucht Zeit für den weiten Weg.', '† Er macht Schwieriges verständlich.', '† Lies seinen letzten Satz.'])]
# ---------------------------------------------------------------- 3
T[3, 1] = [('brett', 'Welche Karte gehört zu welcher Welle?', '† Die Ersten waren am schnellsten, die Letzten am langsamsten.')]
T[3, 2] = [('fragen', 'Was ist mit dem Kometen passiert?', ['† Drei Blicke zeigen mehr als einer.', '† Es geschieht im selben Augenblick.', '† Woher kommen auf einmal so viele Teilchen?'])]
T[3, 3] = [('brett', 'Wer will was? Ordne die Meinungen zu.', '† Die Soldatin ist vorsichtig. Die Sprachforscherin hofft. Der Vampir befiehlt.')]
T[3, 4] = [('fragen', 'Was erzählt Pag über Vampire?', ['† Für ihn ist das, was war, noch einmal da.', '† Denk an ein Kreuz.', '† Was haben Häuser, was Bäume nicht haben?'])]
T[3, 5] = [('fragen', 'Was erfährst du über Chelsea?', ['† Er bewegt die Flügel.', '† Den Bildschirm mag sie nicht.', '† Lies das Ende der Szene.'])]
# ---------------------------------------------------------------- 4
T[4, 1] = [('such', 'Finde fünf Dinge über Big Ben.', ['Gürtel aus Gestein', 'Helle Spur in den Wolken', 'Trichter wie ein Maul', 'Kurze Stummelflossen', 'Späher der Theseus'],
  '† Das fremde Ding ist groß im Vordergrund. Der Späher ist klein.')]
T[4, 2] = [('fragen', 'Was habt ihr herausgefunden?', ['† Es sind fast vierhunderttausend.', '† Es drückt sie in der Kurve zusammen.', '† Szpindel sieht es an den Zacken in der Kurve.'])]
T[4, 3] = [('ue', 'Sprich für Susan. Warum fragt sie keiner?', 'Szpindel und Bates', ['† Szpindel zuckt mit dem Augenlid und schweigt.', '† Bates lässt ihren Ball nicht mehr hüpfen.', '† Bates sieht zu Sarasti hinüber.'],
  '† Susan bleibt freundlich und beharrlich. Alle Gründe stehen in der Szene.', '† Die anderen schütteln den Kopf.')]
T[4, 4] = [('brett', 'Zwei Sorten Schwertwale. Welche Karte passt wohin?', '† Robben hören gut. Fische stört das Gerede nicht.')]
# ---------------------------------------------------------------- 5
T[5, 1] = [weg('Fliege wie die eine Sonde, die den Trick bemerkt hat.', [(0, 9, 'Start von der Theseus'), (1, 3, 'Weit nach außen'), (4, 1, 'Seitlich auf Ben zu'), (6, 3, 'Zerbrochene Spur')],
  [('B', 'Blinder Fleck', [(2, 7), (3, 6), (4, 5)]), ('G', 'Gesteinsgürtel†', [(3, 3), (3, 4), (4, 3)])], '† Bleib erst am linken Rand. Dann kommst du von oben.')]
T[5, 2] = [('fragen', 'Was weißt du über die Stimme?', ['† Mal klingt sie alt, mal jung.', '† „Dieser Ort ist gefährlich.“', '† Susan hat eine Vermutung: Es hat jahrelang zugehört.'])]
T[5, 3] = [('such', 'Finde fünf Dinge im Bild der Spiegel.', ['Ein Spiegel', 'Mulde in den Wolken', 'Spitze mit Kugel', 'Aufgeplatzter Stachel', 'Brücke zwischen zwei Türmen'],
  '† Die Mulde ist unten in den Wolken. Die Spiegel sind rund und dünn.')]
T[5, 4] = [('brett', 'Wer versteht, und wer folgt nur Regeln?', '† Wer nur Regeln folgt, merkt nicht, wenn etwas falsch oder gemein ist.')]
T[5, 5] = [weg('Bringe die Sonde Jack ans Ziel.', [(0, 0, 'Vom Schiff lösen'), (4, 2, 'Im Felsenstrom'), (5, 6, 'Bremsen'), (2, 8, 'Gerippte Haut')],
  [('E', 'Erster Magnetring', [(2, 4), (3, 4), (4, 4)]), ('Z', 'Zweiter Magnetring', [(3, 7), (4, 7), (4, 8)])], '† Rechts am ersten Ring vorbei. Danach links um den zweiten herum.')]
# ---------------------------------------------------------------- 6
T[6, 1] = [('fragen', 'Was hast du im Dunkeln erlauscht?', ['† Rorschach musste ihn gar nicht herausfinden.', '† Der Wind trägt sie davon.', '† Rorschach weiß nicht, wer auf es wartet.'])]
T[6, 2] = [('fragen', 'Was erzählt Bates über die Grunts?', ['† Sie sind gepanzert und eiförmig.', '† Lies, was sie dazu sagt: „Ich bin nur die Sicherung.“', '† Wer einbricht, soll auch an sein Zuhause denken.'])]
T[6, 3] = [('leiste', 'Bringe Jacks Arbeit in die richtige Reihenfolge.', '† Erst das Zelt, sonst entweicht das Gas ins All.')]
T[6, 4] = [('brett', 'Was gilt für Roboter, was für Menschen?', '† Einen Roboter kann die Strahlung sofort zerstören. Ein Kopf kann sich dafür irren.')]
T[6, 5] = [('brett', 'Drei der vier Personen: Wer ist wer?', '† Susan ist die Chefin. Sascha ist laut. Michelle ist leise.')]
# ---------------------------------------------------------------- 7
T[7, 1] = [weg('Bringe die Scylla ans Ziel.', [(5, 0, 'Abflug von der Theseus'), (2, 4, 'Jacks Zelt'), (2, 6, 'Andocken'), (4, 9, 'Durch das Loch')],
  [('B', 'Blitze', [(3, 2), (4, 2), (5, 2)]), ('S', 'Strahlende Spalte', [(3, 7), (4, 7), (5, 7)])], '† Flieg links an den Blitzen vorbei. Um die Spalte musst du außen herum.')]
T[7, 2] = [('such', 'Was ist wirklich da? Finde fünf Dinge.', ['Roboter', 'Aufgeblähtes Schutzzelt', 'Fliegende Batterie', 'Leine', 'Bates vor dem Zelt'],
  '† Alles, was nur ein Schatten ist, zählt nicht.')]
T[7, 3] = [('fragen', 'Was legt Chelsea in Siris Erinnerung frei?', ['† Sie sagt es, bevor sie ihm das Netz aufsetzt.', '† Seine Mutter hat es ihm heimlich gegeben.', '† Es geht darum, was die Mutter mit ihm gemacht hat.'])]
T[7, 4] = [('fragen', 'Was ist mit Szpindel und Bates geschehen?', ['† Die Augen arbeiten, das Gehirn auch.', '† Er hat eine Hand ausgestreckt.', '† „Wo bist du?“ – „Nirgends.“'])]
T[7, 5] = [('brett', 'Wer hat was erlebt?', '† Eine sah etwas, einer sah nichts, und eine war sich sicher, dass sie nicht mehr da ist.')]
T[7, 6] = [('fragen', 'Was tut Bates in jener Nacht?', ['† Sie tragen dieselbe Uniform wie Bates.', '† Sie legt etwas auf den Tisch und schaut weg.', '† „Dann reden wir“, sagt sie.'])]
# ---------------------------------------------------------------- 8
T[8, 1] = [weg('Gehe die Runde und komm rechtzeitig zurück.', [(0, 0, 'Zelt'), (4, 2, 'Messgeräte'), (5, 7, 'Wülste an der Wand'), (1, 8, 'Schutzzelt')],
  [('D', 'Gang zum Dorn', [(6, 3), (6, 4), (6, 5)]), ('S', 'Fast geschlossene Scheidewand', [(3, 4), (4, 4), (2, 5)])], '† Geh in der Mitte zwischen den Sperren hindurch.')]
T[8, 2] = [reihe('Folge Susans Muster. Merke dir die Zeichen und tippe sie nach.', 'Zeichen', ['Spirale', 'Gitter', 'Dreieck', 'Fischschuppe', 'Stern'], '† Sprich leise mit: Spirale, Gitter, Dreieck, Fischschuppe, Stern.')]
T[8, 3] = [('such', 'Finde fünf Dinge auf dem Standbild.', ['Licht der Kopflampe', 'Susans Umriss', 'Zweiter Umriss', 'Loch in der Wand', 'Kralle des Roboters'],
  '† Schau zuerst durch das Loch in der Wand. Dort steht Susan nicht allein.')]
T[8, 4] = [('leiste', 'Ordne den Versuch von Anfang bis Ende.', '† Erst warten sie. Ganz am Schluss wächst etwas zu.')]
# ---------------------------------------------------------------- 9
T[9, 1] = [('fragen', 'Worum streiten Chelsea und Siri?', ['† „Ich will doch nur, dass du …“', '† Einer gewinnt, einer verliert, denkt er.', '† Lies den letzten Satz der Szene.'])]
T[9, 2] = [('fragen', 'Wie sieht Sarastis Plan aus?', ['† Er nennt die Zahl im ersten Satz.', '† Was wir selbst nicht wissen, kann auch Rorschach nicht wissen.', '† Bates, Sascha und noch jemand.'])]
T[9, 3] = [('such', 'Du siehst mehr als Siri. Finde fünf Dinge.', ['Wesen mit vielen Armen', 'Roboter', 'Leine des Roboters', 'Glühende Striche', 'Licht von Bates’ Helm'],
  '† Das Wesen ist genau zwischen Siri und dem Roboter.')]
T[9, 4] = [('brett', 'Was ist sicher, was ist noch ein Rätsel?', '† Was man an dem toten Wesen sehen kann, ist sicher.')]
T[9, 5] = [('ue', 'Sprich für Pag und hilf deinem Freund.', 'Siri', ['† Siri dreht sein Glas in den Händen.', '† Siri schaut dich lange an.', '† Siri sagt eine Weile nichts.'],
  '† Pag kennt Siri seit der Kindheit. Er widerspricht ihm, aber er macht ihn nicht schlecht.', '† Siri verschränkt die Arme.')]
T[9, 6] = [weg('Flieht aus dem Bau!', [(0, 0, 'Seitengang'), (4, 1, 'Biegung'), (3, 5, 'Haupttunnel'), (5, 9, 'Loch')],
  [('G', 'Gewimmel', [(1, 2), (2, 2), (3, 3)]), ('E', 'Zackige Engstelle†', [(4, 7), (5, 7), (3, 7)])], '† Bleib oben, bis du an der Biegung bist. Um die Engstelle herum geht es außen.'),
  ('leiste', 'Jetzt muss alles stimmen. Ordne die Schritte der Falle.', '† Ohne Netz keine Falle. Ganz am Ende hebt ihr ab.')]
# ---------------------------------------------------------------- 10
T[10, 1] = [('such', 'Finde fünf Dinge in den Käfigen.', ['Streck mit ausgestreckten Armen', 'Klemm in der Ecke', 'Trennwand', 'Verhüllter Greifarm', 'Sensor an der Wand'],
  '† Der eine macht sich groß, der andere drückt sich an die Wand.')]
T[10, 2] = [reihe('Hör und schau genau hin. Klopfe nach, was durch die Wand kommt.', 'Klopfzeichen', ['Ein Punkt', 'Zwei Punkte', 'Drei Punkte', 'Strich', 'Kreis'], '† Sprich leise mit: eins, zwei, drei, Strich, Kreis.')]
T[10, 3] = [('brett', 'Du bist Zeuge. Wer sagt was?', '† Susan tut es leid. Cunningham glaubt nicht, dass sie klug sind.')]
T[10, 4] = [('fragen', 'Was befiehlt Sarasti?', ['† Sie brauchen Rorschachs Magnetfelder.', '† Bates sieht dabei zu.', '† So nah könnte Rorschach sie zerstören.'])]
T[10, 5] = [('fragen', 'Was fällt Susan auf?', ['† Drei nennt er. Eines fehlt.', '† Man sieht etwas und merkt es nicht.', '† „Es ist fast, als wüssten sie nicht, dass …“'])]
T[10, 6] = [('leiste', 'Wie wird der Scrambler unsichtbar? Ordne die Schritte.', '† Er bewegt sich nur, solange dein Bild abgeschaltet ist.')]
T[10, 7] = [('fragen', 'Was geschieht bei Chelseas Anruf?', ['† Sie ist sehr krank.', '† Er sucht und sucht und findet nichts Passendes.', '† Lies ihren letzten Satz.'])]
# ---------------------------------------------------------------- 11
T[11, 1] = [('fragen', 'Was geschieht in dieser Nacht?', ['† Das Schiff dreht sich um ihn herum.', '† Die Tanks sollen voll werden.', '† Seine Stimme klingt ganz nah.'])]
T[11, 2] = [('fragen', 'Was will Sarasti zeigen?', ['† Ihre Leistung ändert sich nicht.', '† Siri kann an nichts anderes mehr denken.', '† „Hören Sie zu, Keeton?“'])]
T[11, 3] = [('brett', 'Wer denkt was über das Bewusstsein?', '† Susan verteidigt es. Sarasti hält es für eine Bremse. Cunningham hält es für ein Versehen.')]
T[11, 4] = [('ue', 'Sprich für Cunningham.', 'Siri', ['† Siri ballt die geheilte Hand.', '† Siri will etwas sagen und lässt es.', '† Siri starrt in den Rauch.'],
  '† Lies nach, was Cunningham in den Aufzeichnungen gefunden hat.', '† Siri wird nur noch wütender.')]
T[11, 5] = [('leiste', 'Denke wie ein Scrambler. Ordne die Schritte.', '† Zuerst sieht das Signal nützlich aus. Der Schluss kommt erst, wenn die Kraft vergeudet ist.')]
# ---------------------------------------------------------------- 12
T[12, 1] = [('such', 'Finde fünf Dinge im All.', ['Aufgerissene Laborkammer', 'Zwei fliehende Gestalten', 'Kette aus Scramblern', 'Offener Mund im Rumpf', 'Geschütz'],
  '† Die Kette wächst aus Rorschachs Rumpf. Das Geschütz ist kantig wie ein Würfel.')]
T[12, 2] = [weg('Schwebe über den Rumpf zum Labor.', [(0, 1, 'Luftschleuse'), (2, 4, 'Rückenpanzer'), (5, 6, 'Rand des Labors'), (3, 9, 'Spalt im Gewebe')],
  [('T', 'Treibende Trümmer†', [(3, 7), (3, 6), (2, 7)]), ('K', 'Kante zu Rorschach†', [(5, 2), (5, 3), (4, 3)])], '† Halte dich zuerst links. Hinter dem Rand des Labors geht es rechts um die Trümmer herum.')]
T[12, 3] = [('fragen', 'Was plant Sarasti?', ['† „Statistik“, sagt er.', '† Alle Tanks sind voller Antimaterie.', '† Er soll „Zeugnis ablegen“.'])]
T[12, 4] = [weg('Hinunter zum Shuttle!', [(3, 0, 'Luke der Trommel'), (1, 3, 'Wartende Roboter'), (5, 5, 'Fab'), (3, 9, 'Schleuse der Charybdis')],
  [('N', 'Zuschnappendes Notschott', [(2, 2), (3, 2), (4, 2)]), ('L', 'Funkensprühende Leitungen†', [(3, 7), (4, 7), (2, 7)])], '† Weiche dem Schott links aus. An den Leitungen geht es rechts vorbei.'),
  reihe('Tippe die Zeichen nach, die der Tote dir zeigt.', 'Zeichen', ['Kreis', 'Dreieck', 'Stern', 'Welle', 'Punkt'], '† Sprich leise mit: Kreis, Dreieck, Stern, Welle, Punkt.')]
T[12, 5] = [('leiste', 'Fädele die Geschichte auf. Was geschah wann?', '† Es beginnt am Himmel über der Erde. Am Ende ist Siri allein.')]

# ---------------------------------------------------------------- Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
FLAECHEN = {   # Rechtecke in Prozent, abgelesen am fertigen Bild (Zuschnitt 756×1344)
 (1, 2): ([('Handschuhe', (49, 52, 78, 70)), ('Zusammengerollte Susan', (21, 26, 47, 46)), ('Gummiball', (61, 24, 70, 30)), ('Leerer Sarg', (61, 12, 83, 23.9), (70.1, 23.9, 83, 40)), ('Dein Spiegelbild', (88, 20, 100, 48))], []),
 (2, 2): ([('Gitter aus Lichtern', (38, 0, 71, 20)), ('Vampirin', (69, 45, 90, 91)), ('Inhalator des Vaters', (47, 50, 58, 60)), ('Wachdrohne', (54, 29, 75, 41)), ('Jemand mit offenem Mund', (58, 53, 68, 66))], []),
 (4, 1): ([('Gürtel aus Gestein', (0, 41.1, 35, 49), (35, 47, 86, 57)), ('Helle Spur in den Wolken', (12, 21, 57, 41)), ('Trichter wie ein Maul', (18, 78, 46, 95)), ('Kurze Stummelflossen', (14, 70, 30, 77.9), (54, 79, 78, 88)), ('Späher der Theseus', (12, 1, 51, 15))], []),
 (5, 3): ([('Ein Spiegel', (4, 80, 30, 100)), ('Mulde in den Wolken', (34, 88, 70, 100)), ('Spitze mit Kugel', (17, 2, 31, 14)), ('Aufgeplatzter Stachel', (80, 9, 100, 31)), ('Brücke zwischen zwei Türmen', (31, 11, 66, 25))], []),
 (7, 2): ([('Roboter', (6, 57, 42, 87)), ('Aufgeblähtes Schutzzelt', (11, 31, 39, 50), (49, 34, 63, 50)), ('Fliegende Batterie', (66, 64, 79, 72)), ('Leine', (55, 50.1, 100, 58), (80, 45, 100, 50.1)), ('Bates vor dem Zelt', (39, 41, 49, 55))], []),
 (8, 3): ([('Licht der Kopflampe', (47, 25, 98, 48)), ('Susans Umriss', (34, 48, 51, 69)), ('Zweiter Umriss', (52, 52, 78, 67)), ('Loch in der Wand', (24, 30, 44, 46)), ('Kralle des Roboters', (55, 72, 100, 100))], []),
 (9, 3): ([('Wesen mit vielen Armen', (28, 11.1, 80, 43), (16, 24, 28, 42), (80, 33, 95, 43), (38, 43, 68, 56)), ('Roboter', (59, 57, 100, 87)), ('Leine des Roboters', (42, 90, 96, 100), (93, 88, 100, 92)), ('Glühende Striche', (12, 2, 30, 11), (66, 0, 90, 6), (20, 17, 28, 24), (3, 30, 14, 43), (84, 20, 99, 33)), ('Licht von Bates’ Helm', (73, 49, 86, 57))], []),
 (10, 1): ([('Streck mit ausgestreckten Armen', (2, 38, 54, 77)), ('Klemm in der Ecke', (69, 38, 99, 63)), ('Trennwand', (55, 29, 63, 91)), ('Verhüllter Greifarm', (56, 3, 76, 28)), ('Sensor an der Wand', (27, 19, 43, 28))], []),
 (12, 1): ([('Aufgerissene Laborkammer', (24, 10, 60, 34)), ('Zwei fliehende Gestalten', (6, 7, 24, 19), (68, 0, 98, 19)), ('Kette aus Scramblern', (60, 31, 92, 52), (50, 52, 82, 63)), ('Offener Mund im Rumpf', (32, 64, 62, 81)), ('Geschütz', (0, 23, 17, 34))], []),
}
