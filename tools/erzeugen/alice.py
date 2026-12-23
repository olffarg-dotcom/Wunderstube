# Buchpaket „Alice im Wunderland“ (Lewis Carroll): buecher/alice/levels/*.json aus den Drehbüchern. Erklärung der Spieldaten in buchpaket.py.
# Die T-Einträge und Drehbücher entstehen aus Kurzformen: /mnt/project-files/buecher/alice/werkzeuge/kurzform.py (Texte dort ändern, nicht hier).
from buchpaket import bauen
T = {}
# ---------------------------------------------------------------- 1 Hinunter in den Kaninchenbau
T[1, 1] = [('such', 'Schau dich beim Fallen um. Finde fünf Dinge an den Wänden.', ['Küchenschrank', 'Bücherbrett', 'Landkarte', 'Bild an einem Haken', 'Leeres Töpfchen'], '† Die Karte und das Bild hängen. Das Töpfchen steht auf einem Brett.')]
T[1, 2] = [('leiste', '† Den Garten sieht sie schon, bevor sie klein wird.')]
T[1, 3] = [('fragen', 'Was ist mit Alice los?', ['† Vom Trinken wurde sie klein.', '† Sie sollen zu Weihnachten ankommen.', '† Eines davon zieht man an.'])]
T[1, 4] = [('kurs', 'Schwimm mit Alice zu allen Tieren und dann ans Ufer.', [(0, 1), (3, 0), (6, 2), (4, 4), (1, 5), (3, 9)], [('S', 'Strudel†', [(2, 2), (3, 2), (2, 3)]), ('T', 'Treibholz†', [(3, 7), (4, 7), (4, 6)])], '† Oben entlang zur Maus und zur Ente. Vom Papagei aus geht es links am Treibholz vorbei.')]
# ---------------------------------------------------------------- 2 Alle haben gewonnen
T[2, 1] = [('fragen', 'Wie funktioniert dieses Rennen?', ['† Trocken kann auch langweilig heißen.', '† Niemand zählt.', '† Darum gibt es viele Preise.'])]
T[2, 2] = [('brett', '† Die Tür geht nach innen auf, darum kommt niemand herein. Der Rauchabzug ist unten offen.')]
T[2, 3] = [('leiste', '† Eine Leiter allein ist zu kurz.')]
T[2, 4] = [('kurs', 'Lauf vor dem verspielten Hund davon bis zum großen Pilz.', [(3, 0), (5, 1), (6, 4), (3, 4), (0, 6), (2, 9)], [('D', 'Der junge Hund', [(3, 2), (4, 2), (4, 3)]), ('P', 'Pfütze†', [(2, 7), (3, 7), (3, 6)])], '† Lauf rechts außen um den Hund herum. An der Pfütze geht es links vorbei.')]
# ---------------------------------------------------------------- 3 Ein Grinsen ohne Katze
T[3, 1] = [('fragen', 'Was hat die Raupe gesagt?', ['† Es ist ihre erste Frage.', '† Alice nannte diese Größe winzig.', '† Es kommt auf die Seite an.'])]
T[3, 2] = [('ue', 'Du bist Alice. Überzeuge die Taube, dass du ihren Eiern nichts tust.', 'die Taube', 'die Taube†', ('wütend†', 'misstrauisch†', 'beruhigt†'),
  ['† Sie legt den Kopf schief.', '† Sie schaut nach unten auf den Pilz.', '† Sie setzt sich auf ihr Nest.'], '† Bleib ehrlich. Am wichtigsten ist, was mit ihren Eiern geschieht.', '† Sie schlägt mit den Flügeln.')]
T[3, 3] = [('folge', 'Hatschi! Merke dir, in welcher Reihenfolge es scheppert, und tippe es nach.', 'Dinge', ['Feuerzange', 'Topf', 'Teller', 'Topf', 'Schüssel'], '† Sprich leise mit: Zange, Topf, Teller, Topf, Schüssel.')]
T[3, 4] = [('fragen', 'Was hat die Katze erklärt?', ['† Alice weiß nicht, wohin sie will.', '† Die Katze zeigt mit beiden Pfoten.', '† Das ist das Seltsamste daran.'])]
# ---------------------------------------------------------------- 4 Teezeit und Krocket
T[4, 1] = [('fragen', 'Was ist an diesem Teetisch los?', ['† Drei Leute sitzen an einer Ecke.', '† Sie geht zwei Tage falsch.', '† Es war die beste.'])]
T[4, 2] = [('brett', '† Jeder nimmt den Platz von dem, der vor ihm gerutscht ist.')]
T[4, 3] = [('leiste', '† Mit dem falschen Strauch hat alles angefangen.')]
T[4, 4] = [('brett', '† Mit dem Schläger trifft man die Kugel. Sie rollt durch das Tor.'),
  ('kurs', 'Roll den Igel durch die Tore bis zu Alices Freund, der Grinse-Katze.', [(0, 0), (3, 1), (6, 3), (3, 5), (1, 7), (5, 9)], [('S', 'Streitende Igel', [(3, 2), (3, 3), (4, 3)]), ('M', 'Maulwurfshügel†', [(2, 8), (3, 8), (3, 7)])], '† Am Anfang oben entlang. Zuletzt ganz unten nach rechts.')]
# ---------------------------------------------------------------- 5 Schule unter Wasser
T[5, 1] = [('fragen', 'Wie ist die Herzogin heute?', ['† Alice denkt an die Küche.', '† Senf brennt auf der Zunge.', '† Erst Mineral, dann Pflanze, und beides stimmt.'])]
T[5, 2] = [('fragen', 'Was erfährt Alice am Strand?', ['† Er findet sie lustig.', '† Darüber weint sie.', '† Schelten heißt schimpfen.'])]
T[5, 3] = [('brett', '† Sprich die Wörter laut. Zusehen klingt fast wie zusammenzählen, Zebräisch wie Hebräisch.')]
T[5, 4] = [('leiste', '† Ohne Hummer im Wasser gibt es keinen Grund zu schwimmen.')]
# ---------------------------------------------------------------- 6 Wer hat die Kuchen gestohlen?
T[6, 1] = [('such', 'Sieh dich im Gerichtssaal um. Finde fünf Dinge.', ['Krone auf der Perücke', 'Trompete', 'Schüssel mit Kuchen', 'Schiefertafel', 'Kette'], '† Zwei Dinge gehören zum König und zum Kaninchen. Eines trägt der Herzbube.')]
T[6, 2] = [('fragen', 'Was hast du im Saal mitbekommen?', ['† Der Mann ist Hutmacher von Beruf.', '† Jeder nennt eine andere Zahl.', '† Es sitzt genau neben Alice.'])]
T[6, 3] = [('ue', 'Du bist Alice. Überzeuge den König, dass du bleiben darfst.', 'Der König', 'Der König†', ('streng†', 'unsicher†', 'verlegen†'),
  ['† Er blinzelt zu dir hinauf.', '† Er hält schnell die Hand über die Seite.', '† Er klappt das Notizbuch zu.'], '† Hör genau hin. Mit Schreien kommst du nicht weiter, mit Nachdenken schon.', '† Er klopft auf sein Notizbuch.')]
T[6, 4] = [('leiste', '† Die Karten fliegen erst, als Alice keine Angst mehr hat.'),
  ('brett', '† Denk an das Fläschchen, den Fächer und die beiden Seiten vom Pilz.')]
FLAECHEN = {  # Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
 (1, 1): ([('Küchenschrank', (1, 11.5, 32, 37)), ('Bücherbrett', (68, 15, 100, 33)), ('Landkarte', (0, 50, 17, 70.5), (17.1, 60, 29, 69)), ('Bild an einem Haken', (75, 55.5, 100, 77)),
           ('Leeres Töpfchen', (5, 77, 27, 89))], []),
 (6, 1): ([('Krone auf der Perücke', (11, 1, 32, 12)), ('Trompete', (59, 18.5, 78, 33)), ('Schüssel mit Kuchen', (39, 49.5, 67, 61)),
           ('Schiefertafel', (10, 88, 22, 97.5), (27.5, 83, 38, 90.9), (58, 81.5, 71, 91), (16, 75, 24, 81), (33, 70, 39, 76), (42, 74, 48, 80), (20, 56.5, 26, 62.5), (5, 54, 12, 60), (8, 62.5, 15, 68)),
           ('Kette', (72, 59.5, 90, 68.5))], []),
}

if __name__ == '__main__': bauen('alice', 'Alice im Wunderland (Lewis Carroll)', 'aw', T, 6, FLAECHEN)
