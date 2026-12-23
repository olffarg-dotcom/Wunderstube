# Spieldaten für „Auf zwei Planeten“ (Grundlage: drehbuch-kapitel-01.md … -14.md, 22.12.2026). † = ohne Buchgrundlage.
# Fragen, Karten, Tafeln, Überzeugen-Runden und die Aufgabenzeile liest auf_zwei_planeten.py direkt aus den Drehbüchern; hier steht nur, was dort fehlt:
#   ('fragen', Aufgabe, [Tipp je Frage]) · ('leiste', Tipp) · ('brett', Tipp) · ('ue', Gegenüber, [Antwort je Runde], Tipp, Reaktion)
#   fertige Schritte (dict) für Abfolge, Kurs und Suchbild; Aufgabe None = erste Zeile des Minispiels im Drehbuch.
from ts_daten import sperren, zeichen, FREI
from zm_mech import abfolge, kurs, suchbild, tippflaechen

SUCH = 'Hier ist nichts Gesuchtes.'
L, R, O, U = 'Links', 'Rechts', 'Oben', 'Unten'
def reihe(wort, glieder, tipp='† Sprich leise mit: links, rechts, oben, unten.'): return zeichen(abfolge(None, glieder, [3, 4, 5], tipp), wort)
def such(aufgabe, ziele, tipp): return suchbild(aufgabe, ziele, [], tipp, fehl=SUCH)
def weg(punkte, zonen, puffer, tipp): return kurs(None, 7, 10, punkte, sperren(*zonen), puffer, tipp, FREI)
T = {}

# ---------------------------------------------------------------- 1 Zum Nordpol
T[1, 1] = [('brett', '† Torm leitet die Fahrt. Grunthe rechnet. Saltner lacht gern.')]
T[1, 2] = [('fragen', 'Denke nach wie Grunthe.', ['† Beides hilft sonst, die Richtung zu finden.', '† Grunthe erklärt, was beim Laufen nach Westen geschieht.', '† Hast du durch das Laufen wirklich Zeit gewonnen oder verloren?'])]
T[1, 3] = [such('Finde fünf Dinge auf der Insel.', [('Dunkles Loch', 50, 48, 10), ('Geländer', 28, 44, 8), ('Große Säule', 78, 36, 9), ('Metallspeichen', 66, 62, 9), ('Bunte Figuren am Boden', 34, 74, 11)],
  '† Das Loch ist genau in der Mitte. Die Figuren sind auf den Boden gemalt.')]
T[1, 4] = [('fragen', 'Was sehen die drei Männer?', ['† Saltner erkennt darauf Grönland und Europa.', '† Zähle mit, wie oft er abdrückt.', '† Wer so eine Insel bauen kann, kann noch viel mehr.'])]
T[1, 5] = [('leiste', '† Zuerst dürfen die Tauben fort. Dünn wird die Luft erst ganz oben.')]
T[1, 6] = [reihe('Richtungen', [L, R, O, U, L])]
# ---------------------------------------------------------------- 2 Die Insel der Martier
T[2, 1] = [('fragen', 'Wer ist La?', ['† Sie kommt von einem anderen Planeten.', '† Sie glaubt, dass alle Menschen so sprechen wie die Leute, die sie im Norden getroffen hat.', '† Sie muss beim Lesen nichts tun.'])]
T[2, 2] = [('brett', '† „Ba“ sagt Se, als ihre Hand auf der Erdkarte liegt. „Nu“ sagt sie erst beim anderen Planeten.')]
T[2, 3] = [such('Finde auf dem Gemälde fünf Dinge, die Grunthe auffallen.', [('Erster Mond', 26, 18, 7), ('Zweiter Mond', 68, 14, 6), ('Heller Stern', 48, 26, 5), ('Frau mit großen Augen', 38, 60, 12), ('Tafel mit dem Stern', 72, 64, 9)],
  '† Drei Dinge sind am Himmel. Die Tafel ist nicht weit von der Frau.')]
T[2, 4] = [reihe('Knöpfe', [R, U, L, O, R])]
T[2, 5] = [('fragen', 'Was hat es mit dem kleinen Buch auf sich?', ['† Darin lagen die Champagnerflaschen.', '† Eine Sprache kennst du. Die andere spricht La.', '† Er ist Torms Freund und hat die Reise bezahlt.'])]
# ---------------------------------------------------------------- 3 Zu Gast bei den Numen
T[3, 1] = [('brett', '† Auf der Marsseite ist alles leicht. Auf der Erdseite haben es die Martier schwer.')]
T[3, 2] = [weg([(1, 0, 'Steg'), (1, 3, 'Eiswand'), (3, 6, 'Felsblock mit La'), (5, 7, 'Rand der Spalte'), (5, 4, 'Aufzug'), (4, 0, 'Boot')],
  [('E', 'Lose Eiszacken†', [(2, 1), (2, 2), (3, 2)]), ('S', 'Tiefe Spalten†', [(4, 5), (4, 6), (3, 5)])], 4, '† Geh links an den Eiszacken vorbei hinunter und rechts wieder hinauf.')]
T[3, 3] = [('fragen', 'Was erklärt Se?', ['† Die Erde zieht an allem. Nur daran nicht.', '† Sein Name ist ganz kurz.', '† Dort stehen ihre Stationen: ganz im Norden und ganz im Süden.'])]
T[3, 4] = [('leiste', '† Erst müssen sie landen. Das Seil reißt ganz am Schluss.')]
T[3, 5] = [weg([(1, 9, 'Erde'), (2, 8, 'Mond'), (4, 7, 'Erdbahn'), (5, 4, 'Sonnennähe'), (2, 2, 'Leerer Weltraum'), (1, 0, 'Mars')],
  [('S', 'Die Sonne†', [(2, 4), (3, 4), (2, 5), (3, 5)]), ('G', 'Gluthitze†', [(4, 4), (4, 5), (3, 6)])], 4, '† Geh rechts um die Sonne herum.')]
# ---------------------------------------------------------------- 4 6356 Kilometer hoch
T[4, 1] = [reihe('Sprünge', [U, O, R, L, O])]
T[4, 2] = [('leiste', '† Erst muss alles dicht sein. Jo wartet auf die richtige Sekunde.')]
T[4, 3] = [such('Finde fünf Dinge auf dem großen Bild an der Wand.', [('Bavaria', 22, 40, 8), ('Dunkler Bergsee', 62, 52, 9), ('Berg voll Schnee', 70, 24, 12), ('Alte Burg', 36, 62, 8), ('Kleines weißes Haus', 58, 80, 7)],
  '† Die Bavaria ist eine riesige Statue. Das Haus ist klein und weiß.')]
T[4, 4] = [('fragen', 'Was sagt La?', ['† Er ist ein Planet und leuchtet rötlich.', '† Jeder soll frei bleiben, auch wer liebt.', '† Auf der Erde muss sie gebückt gehen.'])]
# ---------------------------------------------------------------- 5 Die Botschaft vom Mars
T[5, 1] = [('brett', '† Was lockt zum Mars? Und was erwartet Europa von den beiden?')]
T[5, 2] = [such('Finde fünf Dinge im Saal.', [('Fahne mit dem Kranz', 50, 14, 11), ('Ill', 50, 40, 9), ('Las Schreibmaschine', 24, 54, 8), ('Sprechapparat', 74, 54, 8), ('Zwei leere Stühle', 50, 78, 11)],
  '† Ill sitzt hinten im Saal, gleich vor der Fahne. Die Stühle sind für Grunthe und Saltner.')]
T[5, 3] = [('ue', 'Die Martier', ['† Einige Martier nicken.', '† Im Saal wird es still.', '† Alle Gesichter wenden sich Grunthe zu.'], '† Grunthe bleibt höflich und ehrlich. Er sagt nur, was stimmt.', '† Im Saal wird gemurmelt.')]
T[5, 4] = [('ue', 'Ill', ['† Ill schaut Grunthe lange an.', '† Ill hebt die Augenbrauen.', '† Ill neigt langsam den Kopf.'], '† Für die Numen ist die Freiheit das Wichtigste. Darauf kann sich Grunthe berufen.', '† Ill schüttelt den Kopf.')]
T[5, 5] = [('fragen', 'Was entdecken Grunthe und Saltner?', ['† Das Fenster ist hoch oben, und sie haben Stricke.', '† Schau, was sich am Luftschiff verändert.', '† Es ist weniger als ein Tag.'])]
# ---------------------------------------------------------------- 6 Die Sternwarte in Friedau
T[6, 1] = [('leiste', '† Erst fliegt die Taube, dann geht es durch den Draht weiter. Ganz am Ende wird vorgelesen.')]
T[6, 2] = [('brett', '† Der Vater kam von weit her. Der Sohn kennt nur die Erde.')]
T[6, 3] = [reihe('Schritte', [R, O, L, U, O])]
T[6, 4] = [('ue', 'Ell', ['† Ell geht unruhig auf und ab.', '† Ell bleibt stehen.', '† Ell seufzt und nickt.'], '† Isma denkt nur an ihren Mann. Ihre Gründe stehen in der Szene.', '† Ell schüttelt den Kopf.')]
T[6, 5] = [weg([(0, 8, 'Felder'), (2, 9, 'Fluss†'), (5, 8, 'Dächer von Friedau'), (6, 5, 'Hügel'), (2, 3, 'Kuppel der Sternwarte'), (4, 0, 'Luftschiff')],
  [('W', 'Dichter Wald†', [(3, 8), (3, 7), (3, 6)]), ('D', 'Dunkler Wald†', [(3, 5), (3, 4), (3, 3)])], 4, '† Der erste Wald lässt sich unten umgehen, der zweite oben.')]
# ---------------------------------------------------------------- 7 Luftschiff gegen Kanonenboot
T[7, 1] = [('leiste', '† Am Anfang steht der Turm aus Steinen. Prim war nicht dabei und sieht nur das Ende.')]
T[7, 2] = [('fragen', 'Was geschieht an Bord?', ['† Sie können kaum stehen.', '† Er hat Mitleid mit ihnen.', '† Dort ist er selbst zu Hause.'])]
T[7, 3] = [weg([(1, 1, 'Kanonenboot'), (3, 2, 'Erste Welle'), (5, 3, 'Offenes Meer'), (4, 5, 'Zweite Welle'), (2, 6, 'Felsvorsprung'), (4, 9, 'Ruhige Bucht')],
  [('K', 'Klippen†', [(2, 7), (2, 8), (3, 8)]), ('E', 'Eisberge†', [(4, 3), (4, 4), (3, 4)])], 3, '† Fahr rechts um die Eisberge herum. Zur Bucht geht es zwischen den Klippen und dem Rand hindurch.'),
  ('fragen', 'Was geschieht im Kampf?', ['† Zwei Martier sind gefangen.', '† Sie kommt nie bei ihm an.', '† Er hätte die Macht dazu.'])]
T[7, 4] = [('fragen', 'Wie geht es weiter?', ['† Im Kampf wurde geschossen.', '† Dort ist Ill zu Hause.', '† Bald geht am Pol die Sonne unter.'])]
# ---------------------------------------------------------------- 8 Auf dem Mars
T[8, 1] = [('leiste', '† Den Schleier zieht sie vor, bevor sie unter die Leute geht. Am Ende hat sie genug davon.')]
T[8, 2] = [weg([(0, 9, 'Ills Haus'), (1, 7, 'Riesenbaum'), (3, 6, 'Langsamer Streifen'), (4, 4, 'Schneller Streifen'), (2, 2, 'Brücke†'), (5, 0, 'Museum')],
  [('B', 'Abgesperrter Baumstumpf†', [(2, 7), (2, 6), (3, 7)]), ('K', 'Kanal†', [(0, 2), (1, 2), (3, 2), (4, 2), (5, 2), (6, 2)])], 3, '† Über den Kanal kommst du nur auf der Brücke.')]
T[8, 3] = [such('Finde fünf Dinge im Saal der Tastkunst.', [('Becken mit duftender Luft', 24, 74, 10), ('Uhrwerk am Kasten', 62, 46, 7), ('Leerer Stuhl†', 78, 72, 9), ('Dame mit den Armen im Kasten', 44, 50, 11), ('Schild mit dem Namen', 70, 32, 7)],
  '† Drei Dinge sind an oder bei den Kästen. Aus dem Becken riecht es gut.')]
T[8, 4] = [('fragen', 'Was machen Saltner und La im Wald?', ['† Bei uns tun das Familien jeden Tag.', '† Niemand soll sie sehen.', '† Es zeigt eine Tageszeit an.'])]
T[8, 5] = [('brett', '† Du hast in Kapitel 7 gesehen, was wirklich geschah.')]
# ---------------------------------------------------------------- 9 Der Blick in die Vergangenheit
T[9, 1] = [('fragen', 'Was steht in der Zeitung?', ['† Er wird rot vor Wut, als er das hört.', '† La nimmt die Zeitung nicht ernst.', '† Es hockt auf dem Bücherbrett und ist nicht groß.'])]
T[9, 2] = [('brett', '† Ell will den Menschen helfen, auch gegen ihren Willen. Saltner will das nicht.')]
T[9, 3] = [('leiste', '† Erst muss etwas geschehen. Das Bild an der Wand kommt ganz am Schluss.')]
T[9, 4] = [such('Finde fünf Dinge auf dem Bild aus der Vergangenheit.', [('Kriegsschiff', 30, 24, 12), ('Ruderboot mit acht Matrosen', 58, 40, 10), ('Großes Boot der Inuit', 40, 66, 11), ('Mann mit der Mütze', 48, 60, 5), ('Eisscholle', 80, 76, 10)],
  '† Der Mann mit der Mütze steht bei den Inuit im Boot.')]
# ---------------------------------------------------------------- 10 Durch die Wüste Gol
T[10, 1] = [('fragen', 'Was ist hier geschehen?', ['† Auf dem Mars nimmt man sein Haus einfach mit.', '† Er will sie zur Erde schicken, und niemand darf es wissen.', '† Er hört ihre Stimme, obwohl sie nicht da ist.'])]
T[10, 2] = [weg([(0, 1, 'Bahnhof'), (2, 0, 'Kanal'), (5, 2, 'Industriestraße'), (3, 5, 'Kreuzung'), (1, 7, 'Waldbezirk'), (5, 9, 'Mari')],
  [('W', 'Wüste ohne Gleise†', [(3, 2), (3, 3), (4, 3)]), ('G', 'Zweite Wüste ohne Gleise†', [(2, 8), (3, 8), (3, 7)])], 3, '† Um die erste Wüste geht es rechts herum. Zur Stadt Mari fährst du ganz unten entlang.')]
T[10, 3] = [weg([(1, 9, 'Bahnhof'), (3, 8, 'Schwebebahn'), (5, 6, 'Felsterrasse'), (3, 4, 'Schlucht'), (1, 3, 'Weißer Draht'), (3, 0, 'Haus auf Pfeilern')],
  [('H', 'Heißer Felshang†', [(3, 7), (3, 6), (4, 6)]), ('G', 'Glühender Felshang†', [(2, 2), (3, 2), (2, 1)])], 3, '† Geh erst rechts hinauf. Am weißen Draht entlang geht es links nach oben.')]
T[10, 4] = [('fragen', 'Was sieht Saltner in der Wüste?', ['† Übrig bleibt nur Staub.', '† Er denkt an die Erde.', '† Du kennst sie von der Insel am Pol.'])]
T[10, 5] = [('ue', 'Saltner', ['† Saltner wendet sich ab.', '† Saltner senkt den Kopf.', '† Saltner schaut La lange an.'], '† La hält zu ihrem Volk, und trotzdem liebt sie Saltner. Beides stimmt.', '† Saltner versteht es nicht.')]
# ---------------------------------------------------------------- 11 Die Martier kommen
T[11, 1] = [('brett', '† England soll für den Kampf im Eis geradestehen. Der Rest gilt überall.')]
T[11, 2] = [('leiste', '† Zuerst kommt die Warnung. Um zwölf Uhr ist die Frist vorbei.')]
T[11, 3] = [('leiste', '† Aus dem Schiff kommt er nur am Wächter vorbei. Grunthes Tür ist das Ziel.')]
T[11, 4] = [('brett', '† Soldaten gibt es jetzt kaum noch. Dafür lernen auch die Großen.')]
# ---------------------------------------------------------------- 12 Flucht aus Bozen
T[12, 1] = [('fragen', 'Wie leben die Menschen jetzt?', ['† Er soll die Menschen klüger machen.', '† Auf dem Mars ist es trocken.', '† Man bekommt sie, damit man gar nicht erst krank wird.'])]
T[12, 2] = [reihe('Blicke', [O, L, U, R, L])]
T[12, 3] = [('leiste', '† Erst muss der Aufseher weg sein. Ohne den Pass lässt Doktor Frank niemanden gehen.')]
T[12, 4] = [weg([(6, 6, 'Bozen'), (5, 8, 'Landstraße'), (3, 7, 'Andrian'), (1, 6, 'Waldweg'), (2, 3, 'Felswand'), (4, 0, 'Bergrücken')],
  [('A', 'Abgrund†', [(3, 4), (3, 3), (3, 2)]), ('V', 'Straße mit den Verfolgern†', [(4, 7), (4, 6), (5, 6)])], 3, '† Unten herum kommst du nach Andrian. Am Abgrund geht es links vorbei.')]
# ---------------------------------------------------------------- 13 Las Luftyacht
T[13, 1] = [such('Finde fünf Dinge im Gewühl von Berlin.', [('Zwei Damen mit Riesenhüten', 42, 62, 13), ('Reiter auf dem Pferd', 70, 44, 10), ('Martier mit Glockenhelm', 24, 46, 9), ('Schutzmann', 60, 78, 8), ('Glitzerndes Schaufenster', 86, 62, 11)],
  '† Der Glockenhelm macht dem Martier das Gehen leichter. Das Schaufenster ist am Rand der Straße.')]
T[13, 2] = [('leiste', '† Erst hört man es nur von fern. Am Fenster steht La erst, als alle im Trockenen sind.')]
T[13, 3] = [('fragen', 'Was entdeckt Se?', ['† Alle suchen ihn.', '† Schau auf seine Finger.', '† La will wissen, wo sie landen kann.'])]
T[13, 4] = [weg([(6, 9, 'Waldwiese'), (5, 6, 'Wolken'), (6, 3, 'Gipfelhöhe'), (4, 1, 'Dünne Luft'), (2, 3, 'Frankreich'), (0, 5, 'Pyrenäen')],
  [('K', 'Kriegsschiff†', [(3, 5), (3, 6), (4, 5)]), ('S', 'Kleines Suchschiff†', [(5, 5), (5, 4), (5, 3)])], 2, '† Steig ganz rechts nach oben. Erst danach geht es nach links.')]
# ---------------------------------------------------------------- 14 Weltfrieden
T[14, 1] = [('fragen', 'Was bereden Isma und Torm?', ['† Sie hat ihn auf zwei Planeten gesucht.', '† Es geschah auf seiner Flucht aus Tibet.', '† Es ist der schwerste und der ehrlichste Weg.'])]
T[14, 2] = [('leiste', '† Ohne Luftschiffe geht nichts. Das falsche Telegramm lockt den obersten Martier an.')]
T[14, 3] = [('brett', '† Alles, was den Menschen die Freiheit nimmt, muss weg.')]
T[14, 4] = [reihe('Zeichen', [U, R, O, L, R]), ('fragen', 'Was tut Ell?', ['† Der Kapitän weiß noch nichts davon.', '† Die Station über dem Pol wird angegriffen.', '† Das Schiff fliegt sehr, sehr hoch.'])]

# Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
FLAECHEN = {
 (1, 3): ([('Dunkles Loch', (38.5, 44.5, 61, 50.5)), ('Geländer', (36.5, 41.5, 63.5, 44.5), (38, 50.5, 62, 53)), ('Große Säule', (47, 55.5, 53.5, 68.8)),
           ('Metallspeichen', (10.5, 47.8, 33.5, 49.1), (67, 47.7, 90, 49.1), (48.5, 36, 51.5, 41.5), (40, 55, 46, 62.5), (60, 53.5, 67, 58.5), (12, 45, 33, 46.2)),
           ('Bunte Figuren am Boden', (12, 46.3, 24, 47.7), (13.5, 49.2, 30, 51), (41.8, 62.7, 47, 65.3), (53.6, 62.6, 58.5, 65.4), (77, 49.2, 90, 51), (41.3, 36.5, 48.3, 40), (32, 53, 39.5, 64), (52, 37.5, 78, 44), (24, 38.5, 40, 44.5), (54, 56, 60, 62))], []),
 (2, 3): ([('Erster Mond', (31.5, 9.5, 45.5, 18)), ('Zweiter Mond', (80, 28, 90, 34.5)), ('Heller Stern', (55, 13, 75.5, 28.5)),
           ('Frau mit großen Augen', (27, 30, 45, 79), (45, 29, 60, 42)), ('Tafel mit dem Stern', (60.5, 49.5, 87.5, 72))], []),
 (4, 3): ([('Bavaria', (60, 57.5, 74.5, 84)), ('Dunkler Bergsee', (33, 53, 60, 58), (15, 58, 60, 65), (60, 53, 98, 57.3)), ('Berg voll Schnee', (28, 4, 98, 27.5), (0, 12, 50, 33)),
           ('Alte Burg', (53, 28, 84, 40), (49, 40, 83, 47)), ('Kleines weißes Haus', (31, 41, 41.5, 45.2))], []),
 (5, 2): ([('Fahne mit dem Kranz', (34.5, 19, 65, 37.5)), ('Ill', (40, 38, 60, 59.8)), ('Las Schreibmaschine', (29.5, 57.5, 41.5, 64), (23.5, 62, 42, 76.5)),
           ('Sprechapparat', (60.3, 50.5, 75, 59), (62.5, 59, 75, 77.8)), ('Zwei leere Stühle', (53.5, 78, 95, 99))], []),
 (8, 3): ([('Becken mit duftender Luft', (53.5, 60.5, 72.5, 66.8), (54, 66.8, 68.5, 78), (61, 49, 67.5, 60.5)), ('Uhrwerk am Kasten', (81, 44, 100, 64)), ('Leerer Stuhl†', (69.5, 67, 90, 84), (53, 78.5, 89, 100)),
           ('Dame mit den Armen im Kasten', (54, 45.8, 61, 60), (46, 51.5, 54, 57.5), (39.5, 60, 53, 71.5)), ('Schild mit dem Namen', (68, 53.5, 81.5, 60))], []),
 (9, 4): ([('Kriegsschiff', (14.5, 21.5, 55.5, 41.2)), ('Ruderboot mit acht Matrosen', (8, 42.2, 38.5, 49.8)), ('Großes Boot der Inuit', (44, 48.7, 91, 54.8), (51, 43, 60.5, 48.7), (72.8, 42, 90.5, 48.7)),
           ('Mann mit der Mütze', (59.5, 35.5, 72.5, 48.5)), ('Eisscholle', (11, 54, 49.5, 63.5))], []),
 (13, 1): ([('Zwei Damen mit Riesenhüten', (3, 47.7, 50, 99)), ('Reiter auf dem Pferd', (2, 23.5, 29, 46.5)), ('Martier mit Glockenhelm', (64.5, 34.5, 78.5, 43), (58, 43, 98, 73.5)),
            ('Schutzmann', (38.5, 30.5, 63, 47.5), (50.5, 47.5, 57.5, 60)), ('Glitzerndes Schaufenster', (69.5, 11.5, 100, 34), (78.7, 34, 100, 41.5))], []),
}
for nr, (ziele, stoerer) in FLAECHEN.items(): tippflaechen(dict(schritte=T[nr]), ziele, stoerer)
