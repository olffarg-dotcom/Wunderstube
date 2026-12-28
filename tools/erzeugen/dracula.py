# Buchpaket „Dracula“ (Bram Stoker): buecher/dracula/levels/*.json aus den Drehbüchern. Erklärung der Spieldaten in buchpaket.py.
# Die T-Einträge und Drehbücher entstehen aus Kurzformen: /mnt/project-files/buecher/dracula/werkzeuge/kurzform.py (Texte dort ändern, nicht hier).
from buchpaket import bauen
T = {}
# ---------------------------------------------------------------- 1 Die Reise nach Transsilvanien
T[1, 1] = [('kurs', 'Reise mit Jonathan quer durch Europa bis zum Gasthaus „Goldene Krone“.', [(0, 0), (1, 3), (3, 4), (4, 6), (5, 8), (6, 9)], [('A', 'Alpen', [(1, 4), (2, 4), (2, 5)]), ('K', 'Karpaten', [(5, 6), (5, 7), (6, 6)])], '† Um die Alpen geht es oben herum, an den Karpaten links vorbei.')]
T[1, 2] = [('ue', 'Beruhige die Wirtin. Sei freundlich, auch wenn du nicht an Geister glaubst.', 'Die Wirtin', 'Die Wirtin†', ('verzweifelt†', 'besorgt†', 'gefasst†'),
  ['† Du nimmst sie ernst und bleibst doch dabei.', '† Das hört sie gern.', '† Ein Geschenk aus Sorge schlägt man nicht aus.'], '† Sie meint es gut. Mach dich nicht lustig.', '† Sie wischt sich mit der Schürze über die Augen.')]
T[1, 3] = [('folge', 'Was hört und sieht Jonathan nacheinander?', 'Zeichen', ['Hundegebell', 'Wolfsgeheul', 'Blaue Flamme', 'Mond', 'Wölfe im Kreis'], '† Die Wölfe sieht er erst im Mondlicht.')]
T[1, 4] = [('such', 'Schau dir den Grafen genau an. Finde fünf Dinge.', ['Weißer Schnurrbart', 'Spitze Ohren', 'Schwarzer Anzug', 'Silberne Lampe', 'Brathuhn'], '† Die Lampe trägt er in der Hand. Das Huhn steht auf dem Tisch.'),
  ('fragen', 'Was ist am Grafen merkwürdig?', ['† Jonathan zuckt zusammen.', '† Er entschuldigt sich dafür.', '† Denk an die Hand wie Stahl.'])]
# ---------------------------------------------------------------- 2 Gefangen im Schloss
T[2, 1] = [('fragen', 'Was hat Jonathan entdeckt?', ['† Dabei stand der Graf direkt hinter ihm.', '† Die Wirtin hat es ihm geschenkt.', '† Bücher gibt es sogar sehr viele.'])]
T[2, 2] = [('brett', '† Carfax ist das neue Haus bei London.')]
T[2, 3] = [('such', 'Finde fünf Dinge an der Burgmauer.', ['Kletternder Graf', 'Mantel wie Flügel', 'Vollmond', 'Fledermaus†', 'Fenster mit Kerze†'], '† Schau an der Mauer ganz nach unten. Die Fledermaus fliegt vor dem Mond.')]
T[2, 4] = [('leiste', '† Schau auf die Monate, dann auf die Tage.')]
T[2, 5] = [('kurs', 'Klettere an der Burgmauer hinunter in die Freiheit.', [(1, 0), (3, 1), (5, 3), (6, 5), (4, 7), (2, 9)], [('G', 'Glatte Wand', [(3, 3), (3, 4), (4, 4)]), ('T', 'Tiefe Schlucht', [(2, 6), (1, 6), (2, 7)])], '† Halte dich erst rechts. Unten geht es nach links zum Wald.'),
  ('fragen', 'Was hat Jonathan unten in der Kapelle gesehen?', ['† Das Gold lag oben im Zimmer.', '† Merk dir die Zahl. Sie wird noch wichtig.', '† Der Graf hat dort ein Haus gekauft.'])]
# ---------------------------------------------------------------- 3 Sturm über Whitby
T[3, 1] = [('brett', '† Der erste ist Arzt, der zweite kommt aus Amerika.')]
T[3, 2] = [('leiste', '† Jedes neue Tier frisst das vorige.')]
T[3, 3] = [('fragen', 'Was macht Mina Sorgen?', ['† Du weißt, wer ihn diktiert hat.', '† Mina schließt darum die Tür ab.', '† Das Meer hat sie behalten.'])]
T[3, 4] = [('folge', 'Was passiert in dieser Nacht nacheinander?', 'Ereignisse', ['Stille', 'Sturm', 'Nebel', 'Scheinwerfer', 'Hund'], '† Der Hund springt erst ganz zum Schluss heraus.')]
T[3, 5] = [('leiste', '† Erst Juli, dann August.'),
  ('fragen', 'Was ist auf dem Schiff geschehen?', ['† Er reiste in einer der Kisten mit.', '† In die Kisten schaute niemand.', '† Dafür nennen ihn alle einen Helden.'])]
# ---------------------------------------------------------------- 4 Lucy ist krank
T[4, 1] = [('kurs', 'Lauf durch die Stadt zu Lucy.', [(0, 0), (3, 1), (6, 3), (3, 5), (1, 7), (5, 9)], [('H', 'Hafenbecken', [(3, 2), (3, 3), (4, 3)]), ('S', 'Steiler Abgrund', [(2, 8), (3, 8), (3, 7)])], '† Über das Wasser kommst du nur auf der Brücke.')]
T[4, 2] = [('ue', 'Was sagst du dem kranken Jonathan?', 'Jonathan', 'Jonathan†', ('erschöpft†', 'unsicher†', 'erleichtert†'),
  ['† Zuerst braucht er Sicherheit.', '† So zeigt Mina, dass sie ihm vertraut.', '† Sie heiraten wirklich am selben Tag!'], '† Er braucht Ruhe und Vertrauen, keine Neugier.', '† Er hält das Heft mit beiden Händen fest.')]
T[4, 3] = [('such', 'Was ist im Krankenzimmer? Finde fünf Dinge.', ['Schwarze Arzttasche', 'Brille†', 'Wasserkrug†', 'Offenes Fenster', 'Samtband'], '† Das Samtband trägt Lucy um den Hals. Schau auch zum Vorhang.')]
T[4, 4] = [('leiste', '† Erst das Zimmer, dann Lucy.')]
T[4, 5] = [('folge', 'Was geschieht in dieser Nacht nacheinander?', 'Ereignisse', ['Geheul im Zoo', 'Verbogene Gitter', 'Flattern', 'Scherben', 'Wolfskopf'], '† Im Zoo beginnt es. Am Fenster endet es.'),
  ('fragen', 'Wer steckt hinter dem Ausbruch?', ['† Du kennst ihn schon.', '† Der Knoblauch hielt ihn selbst ab.', '† Der Wärter hat ihn gern.'])]
# ---------------------------------------------------------------- 5 Abschied von Lucy
T[5, 1] = [('brett', '† Der Professor ist Niederländer. Quincey hast du in Whitbys Kapitel kennengelernt.')]
T[5, 2] = [('fragen', 'Was hast du bemerkt?', ['† Er weiß mehr, als er sagt.', '† Sie dachte an Arthur, nicht an sich.', '† Dieses Versprechen wird noch wichtig.'])]
T[5, 3] = [('such', 'Schau dich auf der Straße um. Finde fünf Dinge.', ['Mann mit Spitzbart', 'Dame in der Kutsche', 'Riesiger Hut', 'Blumenmädchen†', 'Laterne†'], '† Der Hut sitzt auf dem Kopf der Dame.')]
T[5, 4] = [('ue', 'Erzähl dem Professor von Jonathans Heft. Was sagt Mina?', 'Van Helsing', 'Van Helsing†', ('neugierig†', 'aufmerksam†', 'begeistert†'),
  ['† Ein ehrlicher Anfang.', '† Mina bekommt endlich Hilfe.', '† Mina ist sehr mutig.'], '† Sei ehrlich. Er hört auch Seltsames ernst an.', '† Er rückt seinen Stuhl näher.')]
T[5, 5] = [('fragen', 'Was musst du jetzt verstehen?', ['† Der Graf hat sie gebissen.', '† Ihre Augen sind kalt und fremd.', '† Das war ihr letzter Wunsch.']),
  ('leiste', '† Das Kreuz hält sie auf, danach ist das Kind sicher.')]
# ---------------------------------------------------------------- 6 Der Rat der Freunde
T[6, 1] = [('leiste', '† Beginne in den Karpaten.')]
T[6, 2] = [('ue', 'Sprich mit Renfield. Was sagt Mina?', 'Renfield', 'Renfield†', ('misstrauisch†', 'höflich†', 'besorgt um dich†'),
  ['† Höflichkeit öffnet Türen.', '† Ehrlich und freundlich.', '† Er will Mina wirklich warnen.'], '† Rede mit ihm wie mit jedem anderen Menschen.', '† Er verbeugt sich ein wenig.')]
T[6, 3] = [('brett', '† Hör dem Professor genau zu. Einiges macht ihn stark, anderes hält ihn auf.')]
T[6, 4] = [('such', 'Was ist im Zimmer? Finde fünf Dinge.', ['Goldenes Kreuz', 'Minas Schreibheft', 'Lampe†', 'Landkarte†', 'Fledermaus am Fenster'], '† Die Fledermaus sitzt draußen auf dem Fensterbrett.'),
  ('fragen', 'Was bedeutet das alles?', ['† Er kann viele Gestalten annehmen.', '† Darum halten sie sich an den Händen.', '† Ohne seine Erde kann er nicht ruhen.'])]
# ---------------------------------------------------------------- 7 Das Haus nebenan
T[7, 1] = [('fragen', 'Denk genau nach! Warum will Renfield fort?', ['† Diesmal geht es ihm nicht um Tiere.', '† Vor wem hat er wohl Angst?', '† Seine Warnung ist echt.'])]
T[7, 2] = [('folge', 'Was passiert nacheinander in der Kapelle?', 'Ereignisse', ['Kisten zählen', 'Gesicht im Dunkeln', 'Ratten', 'Pfeife', 'Terrier'], '† Die Pfeife ruft die Hunde.')]
T[7, 3] = [('brett', '† Sechs und sechs und neun sind einundzwanzig. Genau so viele fehlen in Carfax!')]
T[7, 4] = [('leiste', '† Erst draußen, dann drinnen.')]
T[7, 5] = [('fragen', 'Was hat Renfield verraten?', ['† Ein Vampir braucht eine Einladung.', '† Darum war sie so müde.', '† Sie war freundlich zu ihm gewesen.']),
  ('folge', 'Lauf mit den Freunden zu Mina! Merke dir, was geschieht.', 'Ereignisse', ['Tür aufbrechen', 'Der Graf', 'Kreuz', 'Dunkle Wolke', 'Nebel'], '† Der Graf weicht vor dem Kreuz zurück und wird zu Nebel.')]
# ---------------------------------------------------------------- 8 Die Falle am Piccadilly
T[8, 1] = [('fragen', 'Was hat sich verändert?', ['† Das Schweigen hat allen geschadet.', '† Heilige Dinge tun jetzt auch ihr weh.', '† Darauf hoffen alle.'])]
T[8, 2] = [('leiste', '† Der Schlosser ist schon fort, wenn die anderen Freunde kommen.')]
T[8, 3] = [('folge', 'Alles geht blitzschnell! Merke dir die Reihenfolge.', 'Ereignisse', ['Telegramm', 'Schlüssel', 'Sprung', 'Goldstücke', 'Fenster'], '† Das Gold fällt, bevor die Scheibe zerbricht.'),
  ('such', 'Der Graf ist fort. Finde fünf Dinge im Zimmer.', ['Zerbrochenes Fenster', 'Goldstücke', 'Geldscheine', 'Telegramm', 'Kreuz'], '† Das Kreuz hält Doktor Seward in der Hand. Das Telegramm liegt auf dem Tisch.')]
# ---------------------------------------------------------------- 9 Die Jagd beginnt
T[9, 1] = [('folge', 'Schließ die Augen und höre, was Mina hört.', 'Geräusche', ['Wellen', 'Schritte', 'Kette', 'Klirren†', 'Stille'], '† Zuerst hört sie das Wasser, zuletzt gar nichts mehr.')]
T[9, 2] = [('such', 'Such den Grafen am Hafen! Finde fünf Dinge.', ['Strohhut', 'Große Kiste', 'Pferdewagen', 'Schimpfender Kapitän', 'Nebelbank'], '† Der Strohhut leuchtet hell über dem schwarzen Mantel.')]
T[9, 3] = [('kurs', 'Bring die Freunde mit der Eisenbahn von Varna nach Galatz.', [(3, 9), (1, 8), (0, 5), (3, 5), (6, 3), (4, 0)], [('B', 'Berge', [(3, 7), (2, 7), (2, 6)]), ('S', 'Sumpfland†', [(4, 2), (3, 2), (3, 3)])], '† Fahr links an den Bergen vorbei. Vor Galatz geht es rechts um den Sumpf.')]
T[9, 4] = [('fragen', 'Denk mit Mina! Warum gerade der Fluss?', ['† Auf dem Meer hört man keine Kühe.', '† Seine Verfolger sind ihm schon auf der Spur.', '† Dort ist er am stärksten.']),
  ('kurs', 'Folge dem Fluss auf der Karte bis zum Borgo-Pass.', [(6, 9), (3, 8), (0, 6), (3, 4), (5, 2), (1, 0)], [('B', 'Bergkette', [(3, 7), (3, 6), (2, 6)]), ('F', 'Fels und Wald', [(4, 1), (3, 1), (3, 2)])], '† Bleib links von der Bergkette. Oben geht es rechts um den Wald.')]
# ---------------------------------------------------------------- 10 Wettlauf mit der Sonne
T[10, 1] = [('brett', '† Drei Paare, drei Wege. Der Professor passt auf Mina auf.')]
T[10, 2] = [('kurs', 'Steuere das Dampfboot sicher den Fluss hinauf.', [(2, 9), (5, 8), (6, 5), (3, 5), (0, 3), (2, 0)], [('S', 'Stromschnellen', [(3, 7), (4, 7), (4, 6)]), ('P', 'Spitze Felsen', [(2, 2), (3, 2), (3, 3)])], '† Umfahre die Stromschnellen rechts und die Felsen links.')]
T[10, 3] = [('fragen', 'Warum freut sich der Professor?', ['† Es ist wie eine unsichtbare Wand.', '† Was sie nicht kann, können die anderen auch nicht.', '† Darin kann Mina nichts geschehen.'])]
T[10, 4] = [('leiste', '† Erst muss der Wagen stehen, dann kommt die Kiste dran.'),
  ('folge', 'Fünf Zeichen am Himmel und auf der Erde. Merke sie dir!', 'Zeichen', ['Schnee', 'Hufschlag', 'Wolfsgeheul', 'Rote Sonne', 'Stille'], '† Erst fällt Schnee, dann hört man die Pferde. Am Ende ist es ganz still.')]
T[10, 5] = [('fragen', 'Was ist aus allen geworden?', ['† So bleibt der tapfere Freund bei ihnen.', '† Es ragt hoch über der Einöde auf.', '† Er ist wie ein Großvater für ihn.'])]
FLAECHEN = {  # Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
 (1, 4): ([('Weißer Schnurrbart', (59, 34.6, 72, 39)), ('Spitze Ohren', (68.5, 30, 76, 34.5)), ('Schwarzer Anzug', (49, 39.1, 82.9, 60.5), (47, 60.6, 62, 78)), ('Silberne Lampe', (83, 28, 92, 50.5)),
           ('Brathuhn', (82, 60.6, 100, 68.5))], []),
 (2, 3): ([('Kletternder Graf', (35, 55, 53, 69), (47.1, 69.1, 53, 75.9), (47.1, 76, 62, 91)), ('Mantel wie Flügel', (11, 69.1, 47, 82), (53.1, 61, 76, 75.9)),
           ('Vollmond', (62, 1, 93, 5.9), (62, 14.1, 93, 19), (62, 6, 67.9, 14)), ('Fledermaus', (68, 6, 91, 14)), ('Fenster mit Kerze', (18, 7, 44, 30))], []),
 (4, 3): ([('Schwarze Arzttasche', (7, 79.5, 41, 99)), ('Brille', (6, 66, 19, 71)), ('Wasserkrug', (0, 57, 11, 65.9), (0, 66, 5.9, 69.5)), ('Offenes Fenster', (0, 4, 23, 42)), ('Samtband', (25, 51.5, 35, 55))], []),
 (5, 3): ([('Mann mit Spitzbart', (72, 28.5, 86.9, 57)), ('Dame in der Kutsche', (32, 33, 46, 52), (13, 38, 31.9, 52)), ('Riesiger Hut', (31, 26, 47, 32.9)), ('Blumenmädchen', (87, 38, 100, 64)),
           ('Laterne', (60, 2, 76, 21), (64, 21.1, 71.5, 59), (16, 17, 24, 29), (84, 20, 91, 28.4))], []),
 (6, 4): ([('Goldenes Kreuz', (37, 61.5, 57, 70.5)), ('Minas Schreibheft', (25, 66, 36.9, 74), (37, 70.6, 45, 73.5)), ('Lampe', (61, 55, 74, 69), (65, 16, 75, 27)),
           ('Landkarte', (37, 73.6, 45, 80), (45.1, 70.6, 76, 81)), ('Fledermaus am Fenster', (26, 17.5, 46, 25.5))], []),
 (8, 3): ([('Zerbrochenes Fenster', (10, 4, 36, 30), (30, 30.1, 42, 38)), ('Goldstücke', (18, 83, 49, 90.5)), ('Geldscheine', (49.1, 88, 80, 100), (46, 92, 49, 100)), ('Telegramm', (83, 66.5, 100, 76.5)), ('Kreuz', (65, 28.5, 74, 37))], []),
 (9, 2): ([('Strohhut', (30.5, 56.5, 43, 61)), ('Große Kiste', (51, 62.5, 88, 82)), ('Pferdewagen', (6, 51, 30.4, 78), (48, 82.1, 98, 97), (88.1, 72, 99, 82)), ('Schimpfender Kapitän', (76, 40.5, 99, 52)), ('Nebelbank', (0, 29, 47, 43))], []),
}

if __name__ == '__main__': bauen('dracula', 'Dracula (Bram Stoker)', 'dr', T, 10, FLAECHEN)
