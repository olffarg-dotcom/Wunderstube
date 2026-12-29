# Buchpaket „Der Seewolf“ (Jack London): buecher/seewolf/levels/*.json aus den Drehbüchern. Erklärung der Spieldaten in buchpaket.py.
# Die T-Einträge und Drehbücher entstehen aus Kurzformen: /mnt/project-files/buecher/seewolf/werkzeuge/kurzform.py (Texte dort ändern, nicht hier).
from buchpaket import bauen
T = {}
# ---------------------------------------------------------------- 1 Mann im Nebel
T[1, 1] = [('brett', '† Der Frosch gehört zum Schiff mit Motor. Wer klein ist, bläst selbst.')]
T[1, 2] = [('leiste', '† Erst hört man das andere Schiff, dann sieht man es.')]
T[1, 3] = [('fragen', 'Was geschieht im Nebel?', ['† Er versucht es ja.', '† Aus seinem Mund kommt Rauch.', '† Es war nur ein kurzer Blick.'])]
T[1, 4] = [('such', 'Humphrey sieht komisch aus! Finde fünf Dinge.', ['Winzige Mütze', 'Gestreifte Jacke', 'Kurzes Hosenbein', 'Schwere Seestiefel', 'Becher Kaffee'], '† Fang oben beim Kopf an und geh nach unten. Den Becher hält er in der Hand.')]
T[1, 5] = [('fragen', 'Was erlebt Humphrey an Deck?', ['† Er warnt die Schiffe vor den Felsen.', '† Er denkt an ein starkes Tier.', '† Der Mann auf der Luke hatte eine wichtige Aufgabe.'])]
# ---------------------------------------------------------------- 2 Hump, der Kajütsjunge
T[2, 1] = [('fragen', 'Was will Wolf Larsen von Humphrey?', ['† Er hat es nicht selbst verdient.', '† Sie sind ganz weich.', '† Er soll die Stelle von Leach bekommen.'])]
T[2, 2] = [('leiste', '† Gelacht wird erst, als Larsen von Seeschlangen erzählt.')]
T[2, 3] = [('kurs', 'Bring den Tee über das schwankende Deck in die Kajüte. Weiche den Wellen aus.', [(1, 0), (3, 1), (5, 3), (6, 5), (4, 7), (2, 9)], [('R', 'Riesenwelle', [(3, 3), (3, 4), (4, 4)]), ('N', 'Nasses Deck†', [(2, 6), (1, 6), (2, 7)])], '† Geh rechts an der großen Welle vorbei und dann schräg nach links unten.')]
T[2, 4] = [('fragen', 'Was ist mit dem Geld passiert?', ['† Die Zahl steht in der Geschichte. Sie ist wichtig für später.', '† Auf seiner Küche hingen die nassen Kleider.', '† Er findet, das sei nicht seine Sache.'])]
T[2, 5] = [('such', 'Sieh dich in der Kajüte des Kapitäns um. Finde fünf Dinge.', ['Volles Bücherregal', 'Buch im Bett', 'Blatt mit Figuren', 'Bleistift', 'Sternkarte†'], '† Drei Dinge haben mit dem Bett zu tun. Das Regal hängt daneben an der Wand.'),
  ('brett', '† Larsen denkt an Hefe und ans Fressen. Humphrey denkt an etwas, das bleibt.')]
# ---------------------------------------------------------------- 3 Macht ist Recht
T[3, 1] = [('fragen', 'Was erfährst du über die Ghost?', ['† Einer jagt, einer rudert, einer steuert.', '† Sie gehörte einem reichen Mann.', '† Er redet voller Liebe von den Segeln.'])]
T[3, 2] = [('leiste', '† Geholfen wird erst, als Harrison schon festhängt.')]
T[3, 3] = [('folge', 'Schau in die Nacht. Merke dir, was nacheinander aufleuchtet.', 'Lichter', ['Stern', 'Welle', 'Segel', 'Stern', 'Schaum'], '† Sprich leise mit: Stern, Welle, Segel, Stern, Schaum.')]
T[3, 4] = [('fragen', 'Was steckt hinter dem Kartenspiel?', ['† Denk an die Zahl 185.', '† Er will aus einer feinen Familie sein.', '† Er hat alles gewonnen.'])]
T[3, 5] = [('leiste', '† Ohne Dolch kann er nicht mitwetzen.'),
  ('ue', 'Bleib ruhig und lass dir keine Angst machen. Wähle, was Humphrey sagt.', 'Der Koch', 'Der Koch†', ('drohend†', 'unsicher†', 'gibt auf†'),
  ['† Er hört kurz auf zu wetzen.', '† Er sieht sich nach den anderen um.', '† Er steckt das Messer weg.'], '† Schrei nicht und lauf nicht weg. Aber werde auch nicht sein Freund.', '† Er grinst böse und wetzt schneller.')]
# ---------------------------------------------------------------- 4 Zwei Brüder
T[4, 1] = [('such', 'Wolf Larsen hat viel gearbeitet. Finde fünf Dinge auf seinem Tisch.', ['Zirkel', 'Winkel', 'Große Skala', 'Seekarte†', 'Bleistift†'], '† Die Skala ist rund und größer als alles andere. Der Zirkel hat zwei Beine.')]
T[4, 2] = [('brett', '† Der eine hat ein Regal voller Bücher. Der andere fährt mit Dampf.')]
T[4, 3] = [('leiste', '† Der Koch kann erst petzen, wenn Johnson geschimpft hat.')]
T[4, 4] = [('fragen', 'Warum ist der Koch so bitter?', ['† Er war hungrig, und keiner half ihm.', '† Er legt ihm die Hand auf die Schulter.', '† Es war sauber gekocht.'])]
# ---------------------------------------------------------------- 5 Die Nacht im Vorschiff
T[5, 1] = [('fragen', 'Was erzählt Johansen?', ['† Dort ging er mit achtzehn Jahren fort.', '† Er muss erst laut nachrechnen.', '† Seine Mutter soll nicht mehr arbeiten müssen.'])]
T[5, 2] = [('leiste', '† Erst die Hand, dann das Gesicht. Dann weiß er, wer es ist.')]
T[5, 3] = [('brett', '† Wer wirklich schläft, kann nicht heimlich zuschauen.'),
  ('folge', 'Zähle den Puls mit. Merke dir, wie das Herz schlägt.', 'Schläge', ['Langsam', 'Langsam', 'Schnell', 'Langsam', 'Stark'], '† Sprich leise mit: langsam, langsam, schnell, langsam, stark.')]
T[5, 4] = [('fragen', 'Was ändert sich für Humphrey?', ['† Johansen ist nicht mehr da.', '† Er ist eine Landratte.', '† Das klingt viel vornehmer.'])]
T[5, 5] = [('kurs', 'Rudere mit Harrison und Kelly vom Schiff um das Vorgebirge herum in Richtung Dorf.', [(6, 0), (4, 1), (4, 3), (1, 4), (1, 6), (3, 9)], [('B', 'Brandung am Strand', [(5, 4), (5, 5), (4, 5)]), ('F', 'Felsen†', [(3, 7), (4, 7), (4, 8)])], '† Halte dich weit links, sonst kommst du in die Brandung.')]
# ---------------------------------------------------------------- 6 Der große Sturm
T[6, 1] = [('leiste', '† Achte auf die Uhrzeiten: elf, Mittag, zwei Uhr.')]
T[6, 2] = [('such', 'Such das Meer ab. Finde fünf Dinge.', ['Schwarzer Punkt', 'Sonnenstrahl', 'Hohe Welle', 'Schaumstreifen†', 'Dunkle Wolke'], '† Der schwarze Punkt ist ein Boot. Er tanzt dort, wo das Licht hinfällt.')]
T[6, 3] = [('folge', 'Im Sturm zählt jeder Handgriff. Merke dir die Reihenfolge und mach sie nach.', 'Handgriffe', ['Festhalten', 'Ziehen', 'Sichern', 'Ziehen', 'Werfen'], '† Sprich leise mit: festhalten, ziehen, sichern, ziehen, werfen.')]
T[6, 4] = [('kurs', 'Steuere die Ghost durch die Wellen zum leeren Boot.', [(0, 0), (3, 1), (6, 3), (4, 5), (1, 6), (3, 9)], [('R', 'Riesenwelle', [(2, 3), (3, 3), (2, 4)]), ('S', 'Strudel†', [(4, 7), (5, 7), (3, 7)])], '† Fahr rechts um die Riesenwelle und danach weit nach links.'),
  ('leiste', '† Vor dem Sturm war es ganz still. Das leere Boot kam zum Schluss.')]
# ---------------------------------------------------------------- 7 Fünf Schiffbrüchige
T[7, 1] = [('fragen', 'Was weißt du über die Flucht?', ['† Das ist eine Hafenstadt in Japan.', '† Ohne das hält man es im Boot nicht aus.', '† Vielleicht würde er sie absichtlich übersehen.'])]
T[7, 2] = [('such', 'Schau dir das Boot der Schiffbrüchigen an. Finde fünf Dinge.', ['Regenhut', 'Langer Mantel', 'Umgelegter Mast', 'Ruder', 'Wasserfass†'], '† Zwei Dinge gehören der Frau. Der Mast steht nicht mehr, er liegt.')]
T[7, 3] = [('ue', 'Setz dich für Leach und Johnson ein. Wähle, was Humphrey sagt.', 'Wolf Larsen', 'Wolf Larsen†', ('spöttisch†', 'neugierig†', 'verspricht etwas†'),
  ['† Er hebt eine Augenbraue.', '† Er lacht überrascht.', '† Er streckt dir die Hand hin.'], '† Bitte für die beiden. Sag mutig, wer schuld ist.', '† Er dreht sich weg und raucht.')]
T[7, 4] = [('brett', '† Maud dichtet. Humphrey schreibt über Bücher von anderen.')]
T[7, 5] = [('fragen', 'Was ist geschehen?', ['† Es geht gar nicht nur um die schmutzige Küche.', '† Er hält das Seil und schaut aufs Wasser.', '† Einen Hai hatte er nicht geplant.'])]
# ---------------------------------------------------------------- 8 Tod Larsen
T[8, 1] = [('fragen', 'Was macht Tod Larsen?', ['† Es sind viel mehr als bei uns.', '† Sie lassen nichts übrig.', '† Louis hat vor ihm gewarnt.'])]
T[8, 2] = [('leiste', '† Erst ist er freundlich. Die Falle schnappt in der Kajüte zu.')]
T[8, 3] = [('kurs', 'Steuere die Ghost in den Nebel, wende dort und entwische dem Dampfer.', [(6, 9), (5, 7), (3, 6), (1, 4), (1, 2), (5, 0)], [('M', 'Macedonia', [(4, 3), (5, 3), (4, 4)]), ('Z', 'Zweiter Kanonenschuss†', [(2, 8), (3, 8), (2, 7)])], '† Fahr von unten nach oben. An der Macedonia geht es links vorbei.')]
T[8, 4] = [('ue', 'Vertritt Humphreys Meinung. Wähle, was er sagt.', 'Wolf Larsen', 'Wolf Larsen†', ('überlegen†', 'nachdenklich†', 'beeindruckt†'),
  ['† Er beugt sich vor.', '† Er zieht die Stirn kraus.', '† Er nickt langsam.'], '† Denk an den Wind und das Feuer.', '† Er lächelt überlegen.')]
T[8, 5] = [('such', 'Schnell, packt das Boot! Finde fünf Dinge für die Reise.', ['Wasserfässer', 'Konserven', 'Decken', 'Handschuhe', 'Zusammengerolltes Segel'], '† Denk an Durst, Hunger, Kälte und Wind.'),
  ('leiste', '† Erst muss das Deck frei sein. Das Segel kommt ganz zuletzt.')]
# ---------------------------------------------------------------- 9 Sechshundert Meilen
T[9, 1] = [('fragen', 'Wie teilen sich die beiden die Arbeit?', ['† Kochen können sie im Boot nicht.', '† Danach hält sie das Ruder.', '† Auf jedem Schiff gibt es einen.'])]
T[9, 2] = [('leiste', '† Ohne Leine wäre das Bündel weg. Also erst knoten, dann werfen.')]
T[9, 3] = [('kurs', 'Bring das Boot an den Klippen vorbei in die stille kleine Bucht.', [(0, 0), (3, 0), (5, 2), (4, 5), (2, 6), (3, 9)], [('K', 'Klippen', [(1, 2), (2, 2), (3, 2)]), ('B', 'Brandung', [(4, 7), (5, 7), (5, 6)])], '† Bleib oben, bis du rechts an den Klippen vorbei bist. Die stille Bucht ist ganz unten.')]
T[9, 4] = [('leiste', '† Das Zündhütchen liegt mitten im Pulver. Also muss das Pulver zuerst da sein.')]
# ---------------------------------------------------------------- 10 Die Mühsalinsel
T[10, 1] = [('kurs', 'Umsegle die Insel und such nach Menschen.', [(1, 8), (0, 5), (2, 0), (6, 2), (6, 6), (4, 9)], [('D', 'Die Insel', [(2, 3), (3, 3), (2, 4), (3, 4), (2, 5), (3, 5), (3, 6), (4, 5)]), ('R', 'Riffe†', [(5, 8), (4, 7), (5, 7)])], '† Fahr außen herum: links hinauf, oben nach rechts und rechts hinunter.')]
T[10, 2] = [('leiste', '† Ohne Wände braucht man kein Dach. Der erste Versuch ging schief.')]
T[10, 3] = [('such', 'Sieh dich in der Hütte um. Finde fünf Dinge.', ['Fettlampe', 'Räucherfleisch', 'Dosentöpfe', 'Moosbett', 'Moos in den Ritzen'], '† Moos kommt zweimal vor: einmal zum Schlafen und einmal in der Wand.')]
T[10, 4] = [('fragen', 'Was findet Humphrey am Strand?', ['† Darum kann sie nicht segeln.', '† Alle Boote sind fort.', '† Der Mann vor ihm hat keine Waffe.'])]
T[10, 5] = [('brett', '† Was man nicht sieht, muss man ertasten. Schnell und stark ist er immer noch.'),
  ('leiste', '† Während Larsen die Kiste holt, ist der Weg frei.')]
# ---------------------------------------------------------------- 11 Mit eigenen Händen
T[11, 1] = [('leiste', '† Solange die Stangen liegen, kommt man an alles gut heran. Aufgerichtet wird zuletzt.')]
T[11, 2] = [('kurs', 'Schleich mit Maud an Wolf Larsen vorbei bis zum Boot.', [(3, 1), (6, 2), (5, 5), (2, 5), (0, 7), (3, 9)], [('W', 'Wolf Larsen', [(3, 3), (4, 3), (3, 4)]), ('K', 'Knarrende Bretter†', [(2, 7), (3, 7), (2, 8)])], '† Erst rechts um Larsen herum, dann unten nach links.')]
T[11, 3] = [('ue', 'Du bist Maud. Überzeuge Humphrey, den Mast zu behalten.', 'Humphrey', 'Humphrey†', ('verzweifelt†', 'schwankt†', 'macht weiter†'),
  ['† Er lässt das Messer sinken.', '† Er sieht dich besorgt an.', '† Er seufzt und legt das Messer weg.'], '† Denk daran, wozu die Masten gut sind. Und du kennst ja Mauds stärkste Worte.', '† Er greift nach dem Messer.')]
T[11, 4] = [('leiste', '† Der normale Puls hätte Humphrey warnen müssen.')]
T[11, 5] = [('folge', 'Wolf Larsen antwortet mit der Hand. Merke dir, was er drückt, und gib es weiter.', 'Zeichen', ['Einmal', 'Zweimal', 'Einmal', 'Einmal', 'Zweimal'], '† Sprich leise mit: ja, nein, ja, ja, nein.')]
T[11, 6] = [('leiste', '† Erst wenn der Anker los ist, bewegt sich das Schiff. Dann muss schnell einer ans Steuer.'),
  ('brett', '† Der Koch nahm seine Rache an den Masten. Der Bruder kam mit dem Dampfer.')]
FLAECHEN = {  # Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
 (1, 4): ([('Winzige Mütze', (18.5, 19, 35, 24)), ('Gestreifte Jacke', (7, 31, 40, 60)), ('Kurzes Hosenbein', (11, 60.1, 25.5, 81.5)),
           ('Schwere Seestiefel', (10.5, 81.6, 25, 98), (25.6, 80, 45, 94)), ('Becher Kaffee', (46, 42.5, 57, 49.5))], []),
 (2, 5): ([('Volles Bücherregal', (22, 16, 59, 26), (50.5, 26.1, 66, 57), (22, 26.1, 29, 37)), ('Buch im Bett', (56, 68, 91, 76.9), (62, 77, 84, 79)),
           ('Blatt mit Figuren', (68, 79.1, 85.5, 84.5), (85.6, 77, 99, 82)), ('Bleistift', (85.6, 82.1, 100, 87.5)), ('Sternkarte', (74, 39, 100, 63))], []),
 (4, 1): ([('Zirkel', (21, 75.5, 47.9, 82.9), (36.1, 83, 48, 85)), ('Winkel', (8, 83, 36, 92)), ('Große Skala', (48, 67.5, 95.5, 81)),
           ('Seekarte', (49, 81.1, 80, 90), (33, 64, 58, 67.4), (20, 69.5, 47.5, 75.4), (2, 70.5, 19.5, 77.5)), ('Bleistift', (0, 77.6, 15, 82.9))], []),
 (6, 2): ([('Schwarzer Punkt', (70, 48.5, 83, 55)), ('Sonnenstrahl', (58, 21, 92, 48.4)), ('Hohe Welle', (72, 56, 100, 65)),
           ('Schaumstreifen', (63, 71, 100, 80), (60, 87, 80, 98)), ('Dunkle Wolke', (46, 10, 100, 20), (64, 0, 100, 9.9))], []),
 (7, 2): ([('Regenhut', (41.5, 39.2, 50, 43.9)), ('Langer Mantel', (43.5, 56.1, 61, 64), (45, 49, 57, 56), (40, 44, 58, 48.9)),
  ('Umgelegter Mast', (47, 71.5, 57.9, 76.3), (58, 73.5, 68.5, 76.3), (68.6, 75.5, 78, 79.8), (78.1, 78, 84.4, 81.5), (37, 69, 46.9, 73.6), (20, 65.5, 34, 71.5)),
  ('Ruder', (39, 77, 47.9, 83.2), (30, 74.5, 38.9, 81), (20, 71.6, 29.9, 77.5), (9, 68.2, 19.9, 73.8), (84.5, 78.8, 90, 81.6), (81.5, 81.7, 89.2, 93.5)),
  ('Wasserfass', (48, 76.4, 68.5, 84.2))], []),
 (8, 5): ([('Wasserfässer', (24.5, 75.5, 36.9, 84), (35.5, 73.5, 47, 80.5)), ('Konserven', (31, 60.5, 53.5, 73.4)), ('Decken', (33, 32.5, 58, 43.5)), ('Handschuhe', (74.5, 60.5, 85, 67)),
           ('Zusammengerolltes Segel', (37, 80.6, 56, 86), (56.1, 73.5, 70, 82), (70.1, 69.8, 87, 77))], []),
 (10, 3): ([('Fettlampe', (7, 61, 23, 69.8)), ('Räucherfleisch', (2, 20, 37, 38)), ('Dosentöpfe', (8, 75.5, 21.5, 89), (25, 79.5, 36, 87)),
            ('Moosbett', (24.5, 63, 40, 70.5), (92, 70, 100, 80), (42, 89, 100, 100)), ('Moos in den Ritzen', (85, 18.5, 100, 24), (50, 27, 64, 32.5), (82, 31, 98, 37), (91, 39.5, 100, 44), (24.5, 44.5, 32, 55), (15, 0, 27, 7))], []),
}

if __name__ == '__main__': bauen('seewolf', 'Der Seewolf (Jack London)', 'sw', T, 11, FLAECHEN)
