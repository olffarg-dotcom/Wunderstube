# Buchpaket „Sturmhöhe“ (Emily Brontë): buecher/sturmhoehe/levels/*.json aus den Drehbüchern. Erklärung der Spieldaten in buchpaket.py.
# Die T-Einträge und Drehbücher entstehen aus Kurzformen: /mnt/project-files/buecher/sturmhoehe/werkzeuge/kurzform.py (Texte dort ändern, nicht hier).
from buchpaket import bauen
T = {}
# ---------------------------------------------------------------- 1 Das Haus im Sturm
T[1, 1] = [('such', 'Sieh dich vor Wuthering Heights um. Finde fünf Dinge.', ['Schiefer Baum', 'Stein über der Tür', 'Herr Heathcliff', 'Herrn Lockwoods Hut†', 'Heidekraut†'], '† Der Wind kommt immer von derselben Seite. Schau nach links zum Baum.'),
  ('fragen', 'Was ging drinnen schief?', ['† Er hielt es für einen Spaß. Die Hündin nicht.'])]
T[1, 2] = [('brett', '† Herr Lockwood rät falsch. Halte dich an das, was die Leute selbst sagen.')]
T[1, 3] = [('folge', 'Die Namen leuchten im Dunkeln auf. Merke dir die Reihenfolge.', 'Namen', ['Earnshaw', 'Heathcliff', 'Linton', 'Heathcliff', 'Earnshaw'], '† Die Reihe ist vorwärts und rückwärts gleich.')]
T[1, 4] = [('leiste', '† Der Name kommt, bevor die Bücher kommen.')]
T[1, 5] = [('kurs', 'Finde den Weg durch den tiefen Schnee von Stein zu Stein.', [(3, 0), (5, 1), (6, 4), (3, 4), (0, 6), (2, 9)], [('V', 'Verschneite Grube', [(3, 2), (4, 2), (4, 3)]), ('S', 'Sumpf', [(2, 7), (3, 7), (3, 6)])], '† Geh zuerst rechts um die Grube. Am Sumpf geht es links vorbei.'),
  ('fragen', 'Was weiß Herr Lockwood jetzt über die Leute auf dem Hügel?', ['† Ohne sie fällt man in eine Grube.', '† Er hat ihren Namen in den Sturm gerufen.', '† Es sind drei Namen, und Heathcliff gehört dazu.'])]
# ---------------------------------------------------------------- 2 Ein Kind aus Liverpool
T[2, 1] = [('brett', '† Das eine Haus steht im Wind, das andere im Park.')]
T[2, 2] = [('fragen', 'Was haben sich alle gewünscht, und was kommt nun?', ['† Sie reitet so gern.', '† Er ist die ganze Strecke gelaufen.', '† Es bewegt sich.'])]
T[2, 3] = [('ue', 'Heathcliff will das gesunde Pferd. Was sagt er zu Hindley?', 'Hindley', 'Hindley†', ('wütend†', 'unsicher†', 'gibt nach†'),
  ['† Er weiß genau, was er will.', '† Der Vater hört immer auf ihn.', '† Er bleibt ganz ruhig.'], '† Heathcliff schreit nicht. Er droht damit, die Wahrheit zu sagen.', '† Hindley ballt die Fäuste.')]
T[2, 4] = [('such', 'Alle sind noch einmal zusammen. Finde fünf Dinge in der Stube.', ['Josefs Bibel', 'Nellys Strickzeug', 'Vaters Lehnstuhl', 'Heathcliff am Boden', 'Kaminfeuer'], '† Schau zuerst zum Kamin. Dort sind drei der Dinge ganz nah beieinander.'),
  ('leiste', '† Erst das Lied, dann die Stille.')]
# ---------------------------------------------------------------- 3 Cathy und Heathcliff
T[3, 1] = [('such', 'Schau mit durchs Fenster. Finde fünf Dinge im feinen Zimmer.', ['Roter Teppich', 'Roter Sessel', 'Goldene Leiste', 'Leuchter aus Glas', 'Kleine Kerzen'], '† Zwei Dinge hängen oben, eins liegt unten. Die Kerzen sitzen im Leuchter.')]
T[3, 2] = [('leiste', '† Die Laterne kommt ganz zum Schluss.')]
T[3, 3] = [('fragen', 'Was hat sich in fünf Wochen verändert?', ['† Pfoten sind schmutzig.', '† Er vergleicht sich mit ihr.', '† Sie meint es nicht böse.'])]
T[3, 4] = [('ue', 'Mach Heathcliff Mut! Was sagt Nelly zu ihm?', 'Heathcliff', 'Heathcliff†', ('traurig†', 'hört zu†', 'lächelt†'),
  ['† Sie hat ihn vermisst.', '† Seine Augen sind dunkel. Lass sie fröhlich schauen.', '† Stell dir etwas Wunderbares vor.'], '† Schimpf nicht und mach keinen anderen schlecht. Zeig ihm, was an ihm selbst schön ist.', '† Er lässt den Kopf hängen.')]
T[3, 5] = [('leiste', '† Die Musik kommt erst am Abend.'),
  ('kurs', 'Klettere mit Cathy über das Dach zu Heathcliff. Halte dich vom Rand fern.', [(1, 9), (3, 8), (5, 6), (6, 4), (4, 2), (2, 0)], [('L', 'Lockere Ziegel†', [(3, 6), (3, 5), (4, 5)]), ('E', 'Eis†', [(2, 3), (1, 3), (2, 2)])], '† Geh rechts an den lockeren Ziegeln vorbei. Oben geht es nach links.')]
# ---------------------------------------------------------------- 4 Edgar oder Heathcliff
T[4, 1] = [('fragen', 'Hast du alles gesehen? Es ging sehr schnell.', ['† Sie will Hareton schützen.', '† Er beugt sich vor.', '† Er streckt die Arme aus, ohne nachzudenken.'])]
T[4, 2] = [('brett', '† Das eine vergeht im Winter, das andere bleibt immer.')]
T[4, 3] = [('leiste', '† Er hört nur den ersten Teil.')]
T[4, 4] = [('folge', 'Zähl beim Gewitter mit. Merke dir, was nacheinander kommt.', 'Gewitter', ['Blitz', 'Donner', 'Regen', 'Blitz', 'Wind'], '† Sprich leise mit: Blitz, Donner, Regen, Blitz, Wind.'),
  ('kurs', 'Such mit Cathy nach Heathcliff und bring sie wieder heim.', [(1, 0), (3, 1), (5, 3), (6, 5), (4, 7), (2, 9)], [('U', 'Umgestürzter Baum', [(3, 3), (3, 4), (4, 4)]), ('T', 'Tiefe Pfütze†', [(2, 6), (1, 6), (2, 7)])], '† Geh rechts um den Baum herum und dann nach links unten.')]
# ---------------------------------------------------------------- 5 Die Rückkehr
T[5, 1] = [('fragen', 'Wer steht da im Mondlicht?', ['† Nelly erkennt ihn an den schwarzen Augen.', '† Er war drei Jahre fort.', '† Schau in Nellys Korb.'])]
T[5, 2] = [('brett', '† Isabella träumt. Cathy und Nelly schauen genau hin.')]
T[5, 3] = [('leiste', '† Erst abschließen, dann werfen.')]
T[5, 4] = [('folge', 'Cathy legt die Federn der Reihe nach hin. Merke dir die Vögel.', 'Federn', ['Truthahn', 'Wildente', 'Taube', 'Kiebitz', 'Taube'], '† Sprich leise mit: Truthahn, Wildente, Taube, Kiebitz, Taube.')]
T[5, 5] = [('fragen', 'Was verrät Isabellas Brief?', ['† Sie weint auf der Treppe.', '† Er zeigt ihr eine Pistole.', '† Lies ihre letzte Frage.']),
  ('brett', '† Früher war sie in Thrushcross Grange. Jetzt ist sie in Wuthering Heights.')]
# ---------------------------------------------------------------- 6 Zwei Catherines
T[6, 1] = [('ue', 'Heathcliff will Nelly überreden. Wie antwortet sie ihm?', 'Heathcliff', 'Heathcliff†', ('drängend†', 'zornig†', 'bittend†'),
  ['† Nelly sagt die Wahrheit, ohne zu lügen.', '† Aufregung ist gefährlich für sie.', '† Ein Brief ist weniger schlimm als ein Kampf.'], '† Nelly denkt zuerst an die kranke Cathy und nicht an ihn.', '† Er versperrt die Tür.')]
T[6, 2] = [('folge', 'Lausche mit Catherine am Fenster. Merke dir, was du nacheinander hörst.', 'Geräusche', ['Glocken', 'Bach', 'Glocken', 'Hund', 'Schritte'], '† Die Glocken kommen zweimal. Am Ende kommen die Schritte.')]
T[6, 3] = [('fragen', 'Findest du heraus, was in der Nacht geschehen ist?', ['† Wer hat schwarzes Haar?', '† Er ist blond und war ihr Mann.', '† Er war leise, aber er hat etwas liegen lassen.'])]
T[6, 4] = [('kurs', 'Hilf Isabella, nach Hause zu laufen, immer auf das Licht zu.', [(5, 0), (3, 1), (1, 3), (0, 5), (2, 7), (4, 9)], [('T', 'Tiefer Sumpf', [(3, 3), (3, 4), (2, 4)]), ('S', 'Schneewehe†', [(4, 6), (5, 6), (4, 7)])], '† Lauf links am tiefen Sumpf vorbei. Dann geht es schräg nach rechts unten.')]
T[6, 5] = [('leiste', '† Erst wird verloren, dann geliehen.'),
  ('fragen', 'Was meint Heathcliff mit dem Baum und dem Wind?', ['† Er ist noch klein und wächst erst.', '† So wurde Heathcliff selbst als Kind behandelt.', '† Das ist Heathcliffs Rache an Hindley.'])]
# ---------------------------------------------------------------- 7 Die junge Cathy
T[7, 1] = [('fragen', 'Was weiß Cathy über die Felsen, und was weiß sie nicht?', ['† Hinter dem Berg ist die Sonne noch nicht weg.', '† Im schwarzen Loch ist es immer kalt.', '† Der Weg zu den Felsen führt dort vorbei.'])]
T[7, 2] = [('kurs', 'Folge Cathys Spur vom Park bis zu den Felsen.', [(3, 9), (5, 8), (6, 5), (3, 5), (0, 3), (2, 0)], [('D', 'Dorniges Gestrüpp†', [(3, 7), (4, 7), (4, 6)]), ('S', 'Sumpfloch†', [(2, 2), (3, 2), (3, 3)])], '† Spring rechts über die Hecke. Oben geht es links am Sumpfloch vorbei.')]
T[7, 3] = [('brett', '† Hareton ist der Sohn von Hindley. Hindley war der Bruder von Cathys Mutter.')]
T[7, 4] = [('such', 'Der kleine Gast ist da. Finde fünf Dinge im Zimmer.', ['Sofa', 'Untertasse', 'Warmer Mantel', 'Mütze', 'Teekanne'], '† Mantel und Mütze hat Nelly ihm gerade abgenommen. Die Untertasse hält Cathy.')]
T[7, 5] = [('ue', 'Linton hat Angst. Was sagt Nelly unterwegs zu ihm?', 'Linton', 'Linton†', ('ängstlich†', 'weinerlich†', 'ruhiger†'),
  ['† Nelly bleibt bei ihm.', '† Es ist besser, wenn er vorbereitet ist.', '† Such etwas Gutes, das wahr ist.'], '† Lüg ihn nicht an, aber mach ihm auch nicht noch mehr Angst.', '† Er klammert sich an den Sattel.'),
  ('fragen', 'Was hat Heathcliff mit seinem Sohn vor?', ['† Er nennt ihn ein Küken.', '† Heathcliff will alles besitzen, was den Lintons gehört.', '† Edgar will nicht, dass sie weiß, wie nah Linton ist.'])]
# ---------------------------------------------------------------- 8 Heimliche Briefe
T[8, 1] = [('fragen', 'Was ist an diesem Treffen merkwürdig?', ['† Sie zeigt ihre leeren Hände.', '† Achte auf sein Lächeln.', '† Cathy glaubt, er sei weit weg.'])]
T[8, 2] = [('leiste', '† Erst die Schublade, dann der Junge.')]
T[8, 3] = [('ue', 'Heathcliff will Cathy ein schlechtes Gewissen machen. Was ruft Nelly über die Mauer?', 'Heathcliff', 'Heathcliff†', ('listig†', 'spöttisch†', 'ärgerlich†'),
  ['† Nelly weiß, dass er übertreibt.', '† Hier muss man ihn selbst ansprechen.', '† Reden hilft nicht mehr. Die Tür muss auf.'], '† Lass dich nicht auf seine Geschichte ein. Hol Cathy zurück.', '† Er beugt sich vom Pferd herunter.')]
T[8, 4] = [('brett', '† Linton mag es still. Cathy mag es wild.')]
T[8, 5] = [('kurs', 'Reite mit Cathy heimlich im Schnee zu Linton und wieder nach Hause.', [(3, 9), (1, 8), (0, 5), (3, 5), (6, 3), (4, 0)], [('S', 'Schneewehe†', [(3, 7), (2, 7), (2, 6)]), ('Z', 'Zugefrorener Teich†', [(4, 2), (3, 2), (3, 3)])], '† Reite links um die Schneewehe herum. Danach geht es rechts am Teich vorbei.'),
  ('fragen', 'Warum war Hareton so wütend?', ['† Er schaute zur Schrift über der Tür.', '† Sie hatte sich früher über ihn lustig gemacht.', '† Wer übt, braucht Mut und kein Lachen.'])]
# ---------------------------------------------------------------- 9 Gefangen
T[9, 1] = [('fragen', 'Etwas stimmt hier nicht. Was hast du bemerkt?', ['† Er kann kaum stehen.', '† Er schreckt aus dem Schlaf hoch.', '† Edgar darf nicht merken, wie krank er ist.'])]
T[9, 2] = [('leiste', '† Linton ist der Köder. Der Schlüssel kommt am Ende.')]
T[9, 3] = [('ue', 'Cathy bittet Heathcliff, sie gehen zu lassen. Was sagt sie?', 'Heathcliff', 'Heathcliff†', ('hart†', 'unsicher†', 'wendet sich ab†'),
  ['† Denk an Edgar, der zu Hause wartet.', '† Eine Frage kann mehr bewegen als ein Vorwurf.', '† Er fürchtet ihre Augen. Es sind die ihrer Mutter.'], '† Bitte ehrlich und ruhig. Beschimpfe ihn nicht.', '† Er schüttelt den Kopf.'),
  ('folge', 'Nelly zählt in der Kammer die Schritte vor der Tür. Merke dir die Reihe.', 'Schritte', ['Hareton', 'Josef', 'Hareton', 'Zillah', 'Hareton'], '† Hareton kommt am häufigsten.')]
T[9, 4] = [('kurs', 'Klettere mit Cathy hinaus und lauf nach Hause, ohne die Hunde zu wecken.', [(3, 0), (1, 1), (0, 4), (3, 4), (6, 6), (4, 9)], [('S', 'Schlafende Hunde', [(3, 2), (2, 2), (2, 3)]), ('U', 'Sumpf†', [(4, 7), (3, 7), (3, 6)])], '† Lauf links um die Hunde herum. Am Sumpf geht es rechts vorbei.')]
# ---------------------------------------------------------------- 10 Im Haus des Siegers
T[10, 1] = [('brett', '† Er hat gewonnen, aber ist er glücklich? Sie hat verloren, aber was bleibt ihr?')]
T[10, 2] = [('fragen', 'Wer hätte helfen können?', ['† Linton ist sehr krank.', '† Sie hat Mitleid, aber sie traut sich nicht.', '† Sie sitzt jede Nacht bei ihm.'])]
T[10, 3] = [('such', 'Sonntag in der Stube. Finde fünf Dinge.', ['Bücher auf dem Schrank', 'Buch in Cathys Rock', 'Feuer', 'Freier Platz auf der Bank', 'Haretons Gewehr'], '† Das Gewehr hat Hareton schnell weggestellt. Schau in die Ecke.')]
T[10, 4] = [('leiste', '† Erst als sie weint, gibt er ihn her.')]
T[10, 5] = [('fragen', 'Was geht in Hareton vor?', ['† Er suchte Wörter im Wörterbuch.', '† Sie macht sein Stottern nach.', '† Es tut ihm selbst weh.']),
  ('brett', '† Denk daran, wie es dir selbst geht, wenn du etwas Neues übst.')]
# ---------------------------------------------------------------- 11 Frühling auf der Sturmhöhe
T[11, 1] = [('such', 'Hier hat sich etwas verändert! Finde fünf Dinge.', ['Offenes Tor', 'Blumenbeet', 'Offenes Fenster', 'Kaminfeuer', 'Aufgeschlagenes Buch'], '† Drei Dinge siehst du draußen. Für zwei musst du durch das Fenster schauen.')]
T[11, 2] = [('ue', 'Bring Hareton das Geschenk. Wie sprichst du mit ihm?', 'Hareton', 'Hareton†', ('misstrauisch†', 'verlegen†', 'gerührt†'),
  ['† Sein Name steht darauf.', '† Cathy hat genau das versprochen.', '† Er darf frei entscheiden.'], '† Hareton wurde oft ausgelacht. Er muss merken, dass es diesmal ehrlich ist.', '† Er dreht den Kopf weg.')]
T[11, 3] = [('leiste', '† Der Haferbrei kommt vor Josefs Auftritt.')]
T[11, 4] = [('fragen', 'Was ist mit Heathcliff geschehen?', ['† Sie war Cathys Mutter und Haretons Tante.', '† Ihm gehört ja alles.', '† Er sagt es selbst.'])]
T[11, 5] = [('kurs', 'Geh mit Heathcliff auf seinen letzten Weg durchs Moor und zurück zum Fenster.', [(3, 9), (1, 8), (0, 5), (3, 5), (6, 3), (4, 0)], [('S', 'Sumpf', [(3, 7), (2, 7), (2, 6)]), ('T', 'Tiefe Gräben†', [(4, 2), (3, 2), (3, 3)])], '† Geh links am Sumpf vorbei. Zu den Felsen geht es nach rechts.')]
T[11, 6] = [('brett', '† Catherine war erst eine Earnshaw und heiratete dann Edgar. Heathcliff wäre sie nur im Traum geworden.'),
  ('leiste', '† Denk an die Reihenfolge der Kapitel.')]
FLAECHEN = {  # Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
 (1, 1): ([('Schiefer Baum', (0, 29, 26, 42.4), (0, 43, 15, 58.5)), ('Stein über der Tür', (78, 30, 100, 40)), ('Herr Heathcliff', (52, 42.5, 84, 93)), ('Herrn Lockwoods Hut', (21, 42.5, 37, 50)), ('Heidekraut', (0, 77, 17, 89), (84.1, 86, 100, 99), (7, 68.5, 18, 74))], []),
 (2, 4): ([('Josefs Bibel', (75, 45, 96, 50.5)), ('Nellys Strickzeug', (57, 50, 74, 60)), ('Vaters Lehnstuhl', (10.1, 42, 36, 57.9), (10.1, 58, 35, 84)),
           ('Heathcliff am Boden', (51, 65, 100, 87)), ('Kaminfeuer', (0, 38, 10, 70))], []),
 (3, 1): ([('Roter Teppich', (69, 67, 97, 73.9), (82, 74, 97, 85)), ('Roter Sessel', (57, 40, 95, 66.9)), ('Goldene Leiste', (20, 4, 37, 11), (37.1, 7, 52.9, 14), (79, 6, 97, 12.4)),
           ('Leuchter aus Glas', (63, 3, 78, 12.4), (52, 19.1, 90, 28)), ('Kleine Kerzen', (53, 12.5, 90, 19))], []),
 (7, 4): ([('Sofa', (0, 61, 19, 69.9), (14, 70, 52, 97), (36, 41, 50, 45.9)), ('Untertasse', (37, 46, 52, 53)), ('Warmer Mantel', (68, 76, 90, 92), (77, 59, 97, 69)),
           ('Mütze', (78, 69.1, 94, 75.9)), ('Teekanne', (0, 70, 13.5, 79))], []),
 (10, 3): ([('Bücher auf dem Schrank', (0, 14, 19, 26)), ('Buch in Cathys Rock', (45, 56.5, 62, 63.5)), ('Feuer', (71, 48, 90, 66)),
            ('Freier Platz auf der Bank', (65, 71, 100, 83)), ('Haretons Gewehr', (91, 53, 100, 69))], []),
 (11, 1): ([('Offenes Tor', (2, 68, 19, 91)), ('Blumenbeet', (32, 77, 50, 86), (50.1, 78.5, 87.9, 90), (88, 79, 100, 88)), ('Offenes Fenster', (44, 54, 59, 75), (88, 54, 99.5, 78)),
            ('Kaminfeuer', (59.1, 59, 69, 67)), ('Aufgeschlagenes Buch', (70, 68, 83, 73))], []),
}

if __name__ == '__main__': bauen('sturmhoehe', 'Sturmhöhe (Emily Brontë)', 'wh', T, 11, FLAECHEN)
