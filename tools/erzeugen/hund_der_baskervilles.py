# Buchpaket „Der Hund der Baskervilles“ (Arthur Conan Doyle): buecher/hund-der-baskervilles/levels/*.json aus den Drehbüchern. Erklärung der Spieldaten in buchpaket.py.
# Die T-Einträge und Drehbücher entstehen aus Kurzformen: /mnt/project-files/buecher/hund-der-baskervilles/werkzeuge/kurzform.py (Texte dort ändern, nicht hier).
from buchpaket import bauen
T = {}
# ---------------------------------------------------------------- 1 Ein Hund aus alten Zeiten
T[1, 1] = [('such', 'Werde selbst Detektiv! Finde fünf Dinge im Zimmer.', ['Silberband', 'Eisenspitze', 'Blanke Kaffeekanne', 'Kerze†', 'Kaffeetasse†'], '† Das Silberband sitzt oben am Stock, die Spitze unten.'),
  ('fragen', 'Was verrät dir der Stock?', ['† Eisen nutzt sich auf der Straße ab.', '† Sie tragen gern Stöcke im Maul.'])]
T[1, 2] = [('leiste', '† Erst flieht sie, dann jagt er.')]
T[1, 3] = [('brett', '† Eine Spur kann man sehen. Einen Geist hat niemand gesehen.')]
T[1, 4] = [('kurs', 'Reise mit dem Finger über die Karte vom Moor.', [(3, 0), (5, 1), (6, 4), (3, 4), (0, 6), (2, 9)], [('D', 'Dichter Wald', [(3, 2), (4, 2), (4, 3)]), ('M', 'Moor von Grimpen', [(2, 7), (3, 7), (3, 6)])], '† Geh rechts am Wald vorbei. Um das Moor herum geht es links.'),
  ('fragen', 'Was hat Holmes herausgefunden?', ['† Nur sein Geist war unterwegs.', '† Er erbt das Haus.', '† Mindestens fünf Minuten stand er dort.'])]
# ---------------------------------------------------------------- 2 Zwei verschwundene Stiefel
T[2, 1] = [('such', 'Hilf Holmes beim Untersuchen. Finde fünf Dinge auf dem Tisch.', ['Brief', 'Zeitung mit Löchern', 'Nagelschere', 'Klebstoff†', 'Tintenfass†'], '† Die Zeitung erkennst du an den kleinen Fenstern im Papier.')]
T[2, 2] = [('leiste', '† Erst wird leise verfolgt, dann wird es schnell.')]
T[2, 3] = [('fragen', 'Holmes lacht nicht. Was fällt dir auf?', ['† Der neue liegt unter dem Schrank.', '† Den neuen hatte er noch nie an.', '† Welches Tier braucht so etwas?'])]
T[2, 4] = [('fragen', 'Was hat der Kutscher verraten?', ['† Er hatte es sehr eilig.', '† Er macht sich über den Detektiv lustig.', '† Er kennt also Holmes\' Haus.']),
  ('brett', '† Der Brief war geklebt. Der Stiefel war alt. Der Bart fuhr Kutsche.')]
# ---------------------------------------------------------------- 3 Baskerville Hall
T[3, 1] = [('such', 'Schau aus der Kutsche. Finde fünf Dinge im Moor.', ['Soldat zu Pferd', 'Zwei Türme', 'Steinhütte', 'Moorpony', 'Krummer Baum'], '† Die Türme stehen ganz hinten über den Bäumen. Das Pony ist klein und braun.')]
T[3, 2] = [('fragen', 'Wer sagt hier nicht die Wahrheit?', ['† Schau auf die Augen.', '† Das passt nicht zu dem, was Watson sieht.', '† Das ist das Rätsel dieser Nacht.'])]
T[3, 3] = [('kurs', 'Finde den sicheren Weg ins Moor. Die hellgrünen Flecken sind gefährlich.', [(1, 0), (3, 1), (5, 3), (6, 5), (4, 7), (2, 9)], [('H', 'Hellgrüner Fleck', [(3, 3), (3, 4), (4, 4)]), ('T', 'Tiefer Schlamm', [(2, 6), (1, 6), (2, 7)])], '† Bleib rechts vom ersten Fleck und geh dann schräg nach links unten.')]
T[3, 4] = [('ue', 'Finde heraus, was die Frau weiß. Was sagt Watson?', 'Fräulein Stapleton', 'Fräulein Stapleton†', ('ängstlich†', 'erschrocken†', 'verschlossen†'),
  ['† Kläre zuerst, wer du bist.', '† Sie soll dir vertrauen können.', '† Eine klare Frage hilft weiter.'], '† Sei höflich und ehrlich. Dränge sie nicht zu sehr.', '† Sie schaut sich nach ihrem Bruder um.')]
T[3, 5] = [('brett', '† Lies Watsons Brief noch einmal. Das Fernrohr steht auf einem Dach.'),
  ('folge', 'Lausche auf das Moor. Merke dir die Geräusche der Reihe nach.', 'Geräusche', ['Murmeln', 'Brüllen', 'Murmeln', 'Wind', 'Stille'], '† Das Murmeln kommt vor und nach dem Brüllen.')]
# ---------------------------------------------------------------- 4 Licht am Fenster
T[4, 1] = [('leiste', '† Das Licht geht ganz am Schluss aus.')]
T[4, 2] = [('fragen', 'Warum ist das seltsam? Denk nach wie ein Detektiv.', ['† Er hat ihr die Hand gehalten.', '† Er war ganz weiß.', '† Sie warnt ihn wie schon Watson.'])]
T[4, 3] = [('folge', 'Beobachte die Lichter zwischen Haus und Moor. Merke dir die Reihe.', 'Lichter', ['Kerze', 'Dunkel', 'Kerze', 'Moorlicht', 'Dunkel'], '† Das Moorlicht antwortet erst nach der zweiten Kerze.')]
T[4, 4] = [('ue', 'Frau Barrymore ist verzweifelt. Was antwortet Sir Henry?', 'Frau Barrymore', 'Frau Barrymore†', ('weinend†', 'hoffend†', 'dankbar†'),
  ['† Sie hat selbst nichts Böses getan.', '† Er hat sich selbst in Gefahr gebracht.', '† Sir Henry hat ein gutes Herz.'], '† Du musst Seldens Taten nicht gut finden. Aber du kannst sie verstehen.', '† Sie knetet ihren Schal.')]
T[4, 5] = [('kurs', 'Lauf mit Watson und Sir Henry durch die Nacht bis zum Licht im Moor.', [(5, 0), (3, 1), (1, 3), (0, 5), (2, 7), (4, 9)], [('S', 'Sumpfloch', [(3, 3), (3, 4), (2, 4)]), ('B', 'Brombeeren†', [(4, 6), (5, 6), (4, 7)])], '† Geh links am Sumpfloch vorbei. Unten geht es schräg nach rechts.'),
  ('fragen', 'Wer steht da vor dem Mond?', ['† Er steht ganz still mit verschränkten Armen.', '† Selden ist gerade erst davongelaufen.', '† Wie ein Geist, der über das Moor wacht.'])]
# ---------------------------------------------------------------- 5 Der Fremde in der Steinhütte
T[5, 1] = [('fragen', 'Was verrät dir der verbrannte Brief?', ['† Es war ein Treffen um zehn Uhr.', '† Warum wohl? Jemand hat etwas zu verbergen.', '† Mehr wissen wir noch nicht.'])]
T[5, 2] = [('ue', 'Bring Laura Lyons dazu, die Wahrheit zu sagen.', 'Laura Lyons', 'Laura Lyons†', ('abweisend†', 'erschrocken†', 'offener†'),
  ['† Ein Beweis ist stärker als ein Vorwurf.', '† Sir Charles hat sein Wort gehalten. Sag ihr das.', '† Eine offene Frage lässt sie erzählen.'], '† Bleib ruhig und nenne einen Beweis. Drohen macht sie nur stumm.', '† Sie tippt heftig auf eine Taste.')]
T[5, 3] = [('such', 'Schau durch Franklands Fernrohr. Finde fünf Dinge.', ['Junge', 'Bündel auf der Schulter', 'Steinhütte mit Dach', 'Schafe†', 'Großer Felsen'], '† Das Bündel trägt der Junge. Die Hütte liegt etwas versteckt zwischen den Hügeln.')]
T[5, 4] = [('such', 'Durchsuche die Steinhütte. Finde fünf Dinge.', ['Decken', 'Kalte Asche', 'Eimer mit Wasser', 'Bündel mit Essen', 'Zettel'], '† Das Bündel liegt auf einem flachen Stein. Der Zettel steckt darunter.'),
  ('leiste', '† Erst suchen, dann verstecken.')]
# ---------------------------------------------------------------- 6 Der Mann vom Felsen
T[6, 1] = [('fragen', 'Was hat Holmes heimlich gemacht?', ['† Er war der Mann vor dem Mond.', '† Wäre er im Haus gewesen, hätte es jeder gewusst.', '† Frankland hat ihn durch das Fernrohr gesehen.'])]
T[6, 2] = [('brett', '† Holmes hat in den Schulen im Norden nachgefragt.')]
T[6, 3] = [('folge', 'Lausche in die Nacht und merke dir die Reihenfolge.', 'Geräusche', ['Schrei', 'Knurren', 'Schrei', 'Schlag', 'Stille'], '† Nach dem letzten Schrei kommt ein dumpfer Schlag.')]
T[6, 4] = [('such', 'Schau dir Hugos Bild genau an. Finde fünf Dinge.', ['Breiter Hut', 'Lange Feder', 'Weißer Spitzenkragen', 'Lange Locken', 'Kerze'], '† Vier Dinge sind auf dem Gemälde. Die Kerze hält Holmes davor.')]
T[6, 5] = [('ue', 'Hilf Holmes, Sir Henry Mut zu machen.', 'Sir Henry', 'Sir Henry†', ('enttäuscht†', 'unsicher†', 'entschlossen†'),
  ['† Holmes hat einen Grund.', '† Nur Sir Henry kann diesen Teil übernehmen.', '† Seine Freunde warten genau an diesem Weg.'], '† Du darfst den ganzen Plan nicht verraten. Aber du kannst ihm vertrauen helfen.', '† Er runzelt die Stirn.'),
  ('leiste', '† Der Zug kommt vor dem Versteck.')]
# ---------------------------------------------------------------- 7 Der Hund im Nebel
T[7, 1] = [('fragen', 'Was macht diese Nacht so gefährlich?', ['† Er kriecht langsam über den Weg.', '† Etwas scharrt dort.', '† Watson hat zwei Männer gesehen.'])]
T[7, 2] = [('leiste', '† Erst hört man den Hund, dann sieht man ihn.')]
T[7, 3] = [('brett', '† Alles, was man anfassen oder riechen kann, ist echt.')]
T[7, 4] = [('kurs', 'Am Morgen ist der Nebel weg. Folge den Stäben bis zur Insel.', [(3, 0), (1, 1), (0, 4), (3, 4), (6, 6), (4, 9)], [('G', 'Grüner Schlamm', [(3, 2), (2, 2), (2, 3)]), ('T', 'Tiefer Sumpf', [(4, 7), (3, 7), (3, 6)])], '† Geh links am grünen Schlamm vorbei. Beim Stiefel geht es rechts um den Sumpf.'),
  ('fragen', 'Was ist mit Stapleton geschehen?', ['† Den warf er auf der Flucht weg.', '† Im Nebel sieht man sie nicht.', '† Auf der Insel gab es keine Fußspur von ihm.'])]
# ---------------------------------------------------------------- 8 Alle Fäden in der Hand
T[8, 1] = [('brett', '† Sir Charles hatte zwei jüngere Brüder. Jeder von ihnen hatte einen Sohn.')]
T[8, 2] = [('fragen', 'Verstehst du jetzt Holmes\' Beweise?', ['† Sir Henry hatte ihn nie an.', '† Geister brauchen keine Nase.', '† Darum schwieg Holmes damals so geheimnisvoll.'])]
T[8, 3] = [('leiste', '† Alles beginnt, bevor Holmes den Fall bekommt.'),
  ('brett', '† Wer steckte hinter dem Brief, wer hinter dem Licht, wer hinter dem Bart?')]
FLAECHEN = {  # Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
 (1, 1): ([('Silberband', (82, 21, 95, 28)), ('Eisenspitze', (53, 52.5, 62, 58)), ('Blanke Kaffeekanne', (71, 55.5, 97, 72.5)), ('Kerze', (8, 26.5, 18, 39.5)), ('Kaffeetasse', (53, 64, 66, 70), (76, 73, 95, 81))], []),
 (2, 1): ([('Brief', (0, 70, 38.9, 84.5), (39, 69, 57, 79)), ('Zeitung mit Löchern', (39, 79.1, 57, 90), (57.1, 78.6, 74, 97), (74.1, 76, 100, 97)), ('Nagelschere', (57.1, 72.5, 74, 78.5)),
           ('Klebstoff', (3, 84.6, 19.5, 95.5)), ('Tintenfass', (20, 90, 36, 100))], []),
 (3, 1): ([('Soldat zu Pferd', (20, 13, 32, 20)), ('Zwei Türme', (71, 17, 86, 25)), ('Steinhütte', (69, 36.5, 99, 49)), ('Moorpony', (1, 49.5, 24, 59)), ('Krummer Baum', (16, 29, 55, 49))], []),
 (5, 3): ([('Junge', (33.1, 54.5, 47, 76), (24, 64.1, 33, 76)), ('Bündel auf der Schulter', (24, 55.5, 33, 64)), ('Steinhütte mit Dach', (59, 43, 94, 60)), ('Schafe', (26, 46.5, 51, 52.5)),
           ('Großer Felsen', (36, 22, 98, 42))], []),
 (5, 4): ([('Decken', (0, 70, 20, 80), (31, 61, 52, 69)), ('Kalte Asche', (0, 80.1, 49, 95)), ('Eimer mit Wasser', (84, 60, 100, 72.5)), ('Bündel mit Essen', (70, 75, 97, 86.4)), ('Zettel', (80, 86.5, 100, 91.5))], []),
 (6, 4): ([('Breiter Hut', (15, 16, 31.9, 26), (32, 22, 44, 24.9)), ('Lange Feder', (32, 15, 47, 21.9)), ('Weißer Spitzenkragen', (19, 32.1, 39.4, 37.5), (25.1, 30, 33.9, 32)),
           ('Lange Locken', (20, 26.1, 25, 32), (34, 25, 39.4, 32)), ('Kerze', (39.5, 27, 46, 38))], []),
}

if __name__ == '__main__': bauen('hund-der-baskervilles', 'Der Hund der Baskervilles (Arthur Conan Doyle)', 'hb', T, 8, FLAECHEN)
