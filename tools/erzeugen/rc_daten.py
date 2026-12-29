# Spieldaten für „Robinson Crusoe“ (Grundlage: drehbuch-kapitel-01.md … -12.md, freigegeben 22.12.2026). † = ohne Buchgrundlage.
# Fragen, Karten, Tafeln und Überzeugen-Runden liest robinson.py direkt aus den Drehbüchern; hier steht nur, was dort fehlt:
#   ('fragen', Aufgabe, [Tipp je Frage]) · ('leiste', Aufgabe, Tipp) · ('brett', Aufgabe, Tipp) · ('ue', Aufgabe, Gegenüber, Anzeige, Stufen, [Antwort je Runde], Tipp, Reaktion)
#   fertige Schritte (dict) für Abfolge, Kurs und Suchbild.
from ts_daten import sperren, zeichen, FREI
from zm_mech import abfolge, kurs, suchbild, tippflaechen

SUCH = 'Hier ist nichts Gesuchtes.'
def reihe(aufgabe, wort, glieder, tipp): return zeichen(abfolge(aufgabe, glieder, [2, 3, 4], tipp), wort)
def such(aufgabe, ziele, stoerer, tipp): return suchbild(aufgabe, ziele, stoerer, tipp, fehl=SUCH)
T = {}

# ---------------------------------------------------------------- 1
T[1, 1] = [('ue', 'Du bist der Vater. Halte Robinson zu Hause.', 'Robinson', 'Robinson†', ('will fort†', 'nachdenklich†', 'gerührt†'),
  ['† Er schaut aus dem Fenster.', '† Er senkt den Blick.', '† Er sieht die Tränen in deinen Augen.'], '† Was wünscht sich der Vater, was lobt er, und um wen weint er?', '† Er schüttelt den Kopf.')]
T[1, 2] = [reihe('Halte das Schiff im Gleichgewicht. Merke dir, woher die Wellen kommen.', 'Wellen', ['Welle von links', 'Welle von rechts', 'Welle von vorn', 'Welle von hinten'], '† Sprich leise mit: links, rechts, vorn, hinten.')]
T[1, 3] = [('leiste', 'Bringe die Sturmnacht in die richtige Reihenfolge.', '† Die Masten fallen, bevor jemand das Leck bemerkt.')]
T[1, 4] = [('brett', 'Was spricht wofür?', '† Der Vater und sein Rat ziehen Robinson nach Hause. Geld und Scham ziehen ihn fort.')]
# ---------------------------------------------------------------- 2
T[2, 1] = [('leiste', 'Bringe Robinsons Weg in die richtige Reihenfolge.', '† Zuerst geht alles gut. Der Seeräuber kommt erst auf der zweiten Reise.')]
T[2, 2] = [('brett', 'Wer bringt was ins Boot?', '† Muley holt, was man zum Essen und Schießen braucht. Werkzeug nimmt Robinson selbst.')]
T[2, 3] = [('fragen', 'Was passiert auf dem Boot?', ['† Was ruft Robinson über die See, und wie gut kann Muley schwimmen?', '† Xury lächelt. Was sagt er dann?', '† Muley kann sie noch sehen. Was soll er denken?'])]
T[2, 4] = [such('Finde fünf Dinge am Ufer und im Boot.', [('Schlafender Löwe', 60, 34, 12), ('Tatze über der Schnauze', 40, 38, 6), ('Schatten des Hügelvorsprungs', 78, 22, 9), ('Wasserkrug', 28, 82, 8), ('Anker', 74, 80, 8)], [],
  '† Der Löwe liegt am Hügel. Krug und Anker sind vorn bei Robinson und Xury.')]
T[2, 5] = [kurs('Fahre an der Küste entlang nach Süden.', 7, 10, [(4, 0, 'Hügel des Löwen'), (5, 5, 'Ufer der hilfsbereiten Menschen'), (2, 9, 'Grünes Vorgebirge')],
  sperren(('K', 'Klippen†', [(4, 2), (5, 2), (6, 2)]), ('B', 'Brandung†', [(3, 7), (4, 7), (5, 7)])), 5, '† Weiche den Klippen zum Meer hin aus, also nach links. Danach geht es zurück ans Ufer.', FREI)]
# ---------------------------------------------------------------- 3
T[3, 1] = [('fragen', 'Was geschieht auf dem fremden Schiff?', ['† Wer an Bord spricht Englisch?', '† Was antwortet der Kapitän auf Robinsons Angebot?', '† Der letzte Satz der Szene verrät es.'])]
T[3, 2] = [('leiste', 'Bringe Robinsons Jahre in Brasilien in die richtige Reihenfolge.', '† Zuerst muss er lernen, dann braucht er Land. Der Tabak kommt im dritten Jahr.')]
T[3, 3] = [('fragen', 'Worum geht es bei dieser Reise?', ['† Was wollen die Pflanzer aus Guinea holen?', '† Wer bestimmt, wer diesen Handel treiben darf?', '† Er hat Robinson aus dem Meer gerettet.'])]
T[3, 4] = [reihe('Merke dir, wo die Wellen auf das Deck schlagen.', 'Wellen', ['Vorn', 'Mitte', 'Hinten', 'Seitlich'], '† Sie wandern von vorn nach hinten. Zuletzt kommt eine von der Seite.')]
T[3, 5] = [kurs('Bring Robinson aus dem Wasser in Sicherheit.', 7, 10, [(1, 0, 'Welle'), (4, 3, 'Felsen'), (2, 5, 'Klippen'), (5, 7, 'Frisches Wasser'), (2, 9, 'Baum')],
  sperren(('B', 'Brandung', [(2, 1), (2, 2), (3, 2)]), ('W', 'Tiefes Wasser', [(5, 2), (6, 3), (0, 4), (1, 4)])), 5, '† Schwimm oben um die Brandung herum. Hinter dem Felsen geht es nach links zu den Klippen.', FREI)]
# ---------------------------------------------------------------- 4
T[4, 1] = [such('Finde vier Dinge am Strand und am Schiff.', [('Herabhängendes Seil', 40, 52, 8), ('Hoch aufragendes hinteres Ende', 74, 28, 13), ('Kleider am Strand', 24, 86, 10), ('Kasten mit Zwieback', 50, 38, 8)], [],
  '† Die Kleider liegen vorn im Sand. Die anderen drei Dinge gehören zum Schiff.')]
T[4, 2] = [('leiste', 'Baue das Floß in der richtigen Reihenfolge.', '† Erst schwimmt das Holz, dann wird es verbunden. Beladen wird ganz zum Schluss.')]
T[4, 3] = [('brett', 'Was hilft Robinson, was nicht?', '† Kann man damit bauen, schneiden oder satt werden?')]
T[4, 4] = [kurs('Steuere das Floß in die kleine Bucht.', 7, 10, [(1, 0, 'Wrack'), (5, 3, 'Strömung'), (2, 6, 'Flussmündung'), (5, 9, 'Kleine Bucht')],
  sperren(('F', 'Flache Stelle', [(3, 4), (4, 4), (5, 4)]), ('U', 'Steiles Ufer', [(3, 7), (3, 8), (4, 7)])), 5, '† Die flache Stelle lässt an beiden Seiten Platz. Von der Mündung geht es erst nach unten, dann nach rechts.', FREI)]
T[4, 5] = [('fragen', 'Warum baut Robinson so?', ['† Worauf hofft er jeden Tag?', '† Was ist direkt hinter der kleinen Wiese?', '† Eine Tür hat der Zaun nicht.'])]
T[4, 6] = [('brett', 'Was ist schlimm, was ist gut?', '† Zu jeder schlimmen Sache findet Robinson etwas Gutes, das sie leichter macht.')]
# ---------------------------------------------------------------- 5
T[5, 1] = [('fragen', 'Lies Robinsons Kalender.', ['† Das hat er in den Pfosten geschnitzt.', '† Diese Kerbe kommt an jedem siebten Tag.', '† Sechs und eins sind sieben. Was passiert an jedem siebten Tag?'])]
T[5, 2] = [('fragen', 'Löse das Rätsel um die Gerste.', ['† Wer pickt gern Körner?', '† Wofür brauchte er ein leeres Säckchen?', '† Was brauchen Körner zum Wachsen? Hier fiel es vom Himmel.'])]
T[5, 3] = [reihe('Merke dir, wo es bröckelt, und weiche aus.', 'Stellen', ['Links', 'Rechts', 'Oben', 'Am Boden'], '† Erst die beiden Seiten, dann oben, zuletzt unten.')]
T[5, 4] = [such('Was hat sich verändert, und was braucht Robinson? Finde fünf Dinge.', [('Hoch ragendes Vorderteil', 34, 32, 13), ('Umgekipptes hinteres Ende', 76, 40, 13), ('Sandhügel', 54, 56, 10), ('Angeschwemmtes Fass', 26, 78, 9), ('Brecheisen', 70, 84, 8)], [],
  '† Das Schiff liegt in zwei Teilen. Fass und Brecheisen sind vorn am Strand.')]
T[5, 5] = [('leiste', 'Bringe Robinsons Krankheit in die richtige Reihenfolge.', '† Es fängt mit dem Regen an und endet mit einem Traum.')]
T[5, 6] = [('fragen', 'Was hilft Robinson?', ['† In diesem Land hatte er eine Pflanzung.', '† In diesem Buch schlägt er etwas auf.', '† Er kniet nieder. Wozu?'])]
# ---------------------------------------------------------------- 6
T[6, 1] = [kurs('Führe Robinson durch die Insel ins grüne Tal.', 7, 10, [(1, 0, 'Kleine Bucht'), (4, 2, 'Bach'), (1, 5, 'Wiesen'), (5, 7, 'Wald mit Trauben'), (2, 9, 'Quelle im grünen Tal')],
  sperren(('F', 'Felsen†', [(2, 1), (2, 2), (2, 3)]), ('D', 'Dickicht†', [(3, 6), (3, 7), (4, 5)])), 5, '† An den Felsen kommst du ganz oben vorbei. Um das Dickicht geht es oben herum oder unten entlang.', FREI)]
T[6, 2] = [('leiste', 'Bringe die Traubenernte in die richtige Reihenfolge.', '† Der erste Versuch geht schief. Der Regen kommt erst, als alles in der Höhle ist.')]
T[6, 3] = [('brett', 'Was gehört in welche Zeit?', '† Im März und September ist es nass. Was macht man dann lieber drinnen?')]
T[6, 4] = [('fragen', 'Wie gelingt der Korb?', ['† Denk an York.', '† Was passierte mit den Zweigen, die er zuerst nahm?', '† Er hat sie selbst in den Boden gesteckt.'])]
T[6, 5] = [such('Finde fünf Dinge auf der anderen Seite der Insel.', [('Papagei', 74, 28, 9), ('Schildkröte', 70, 76, 10), ('Land am Horizont', 28, 20, 12), ('Ziegenlamm', 26, 74, 9), ('Hund', 46, 84, 9)], [],
  '† Zwei Dinge sind weit oben, die drei anderen Tiere sind am Boden.')]
# ---------------------------------------------------------------- 7
T[7, 1] = [('leiste', 'Brenne den Topf in der richtigen Reihenfolge.', '† Die Scherbe bringt ihn auf die Idee. Gekocht wird erst, wenn alles kalt ist.')]
T[7, 2] = [('leiste', 'Vom Korn zum Brot: Bring die Arbeit in die richtige Reihenfolge.', '† Vor dem Zerstoßen müssen die Körner aus den Ähren. Das Sieben kommt nach dem Zerstoßen.')]
T[7, 3] = [('fragen', 'Was ging beim Bootsbau schief?', ['† Womit fängt die Arbeit im Wald an?', '† Das Boot ist groß und schön, aber …', '† Es liegt im Wald. Wo müsste es sein?'])]
T[7, 4] = [such('Finde an Robinson fünf Dinge, die er bei sich trägt.', [('Hohe Fellmütze', 50, 20, 9), ('Sonnenschirm', 74, 14, 13), ('Kleine Säge am Gürtel', 38, 56, 7), ('Korb auf dem Rücken', 72, 42, 10), ('Weite Fellhose', 50, 68, 11)], [],
  '† Schau von oben nach unten: Kopf, Hand, Rücken, Gürtel, Beine.')]
T[7, 5] = [kurs('Bring Robinson zurück zur Insel.', 7, 10, [(6, 0, 'Offenes Meer'), (2, 3, 'Strudel an den Felsen'), (5, 6, 'Stilles Wasser'), (1, 9, 'Kleine Bucht')],
  sperren(('N', 'Nördliche Strömung', [(3, 1), (4, 1), (5, 1)]), ('F', 'Felsen', [(3, 4), (3, 5), (4, 4)]), ('S', 'Südliche Strömung', [(2, 7), (3, 7), (4, 7)])),
  4, '† Fahr außen an der ersten Strömung vorbei. Hinter den Felsen liegt das stille Wasser rechts.', FREI)]
T[7, 6] = [('fragen', 'Wer ruft da?', ['† Er sitzt auf der Hecke.', '† Wer hat in all den Jahren mit Pol gesprochen?', '† Wie lange ist Robinson schon allein?'])]
# ---------------------------------------------------------------- 8
T[8, 1] = [such('Untersuche den Strand. Finde fünf Dinge.', [('Zehen im Abdruck', 40, 70, 6), ('Ferse im Abdruck', 44, 86, 6), ('Hügel zum Ausschauhalten', 80, 24, 12), ('Robinsons Boot', 24, 36, 10), ('Busch, der wie ein Mann aussieht', 78, 48, 9)], [],
  '† Der Abdruck ist vorn im Sand. Boot, Hügel und Busch sind weiter hinten.')]
T[8, 2] = [('brett', 'Wessen Fuß war es? Ordne die Hinweise.', '† Drei Gedanken machen Robinson Hoffnung. Die drei anderen findet er erst heraus, als er genauer nachdenkt.')]
T[8, 3] = [('leiste', 'Baue die Festung in der richtigen Reihenfolge aus.', '† Erst die Löcher, dann die Erde, dann die Gewehre. Draußen wird zuletzt gearbeitet.')]
T[8, 4] = [('ue', 'Gib Robinsons Vernunft eine Stimme.', 'Robinsons Wut', 'Robinsons Wut†', ('wütend†', 'zögernd†', 'ruhig†'),
  ['† Robinson senkt langsam das Gewehr.', '† Robinson schaut lange aufs Meer.', '† Robinson atmet tief durch.'], '† In der Szene stehen drei Gründe: sein Recht, ihre Schuld und die Gefahr.', '† Robinson hört nicht hin.')]
T[8, 5] = [('fragen', 'Was steckt in der Höhle?', ['† Was sieht man bei einem Feuer schon von Weitem?', '† Was hilft gegen die Dunkelheit?', '† Er ist riesig, uralt und kann nicht mehr aufstehen.'])]
# ---------------------------------------------------------------- 9
T[9, 1] = [('fragen', 'Was geschieht da draußen?', ['† Es blitzt auf dem Meer, dann kracht es.', '† Warum würde jemand mitten im Sturm schießen?', '† Was hört Robinson, nachdem das Feuer brennt?'])]
T[9, 2] = [such('Finde fünf Dinge, die Robinson mitnimmt.', [('Hungriger Hund', 26, 74, 11), ('Feuerschaufel', 80, 60, 8), ('Messingkessel', 70, 82, 9), ('Schokoladentopf', 50, 70, 7), ('Hemden', 50, 50, 10)], [('Geldbeutel†', 32, 50, 6)],
  '† Das Geld nützt Robinson hier nichts. Die Hemden liegen in der offenen Kiste.')]
T[9, 3] = [reihe('Merke dir den Traum.', 'Bilder', ['Boote', 'Rennender Mann', 'Wald', 'Leiter'], '† Erzähle dir den Traum: Sie landen, er rennt, er versteckt sich, er steigt hinauf.')]
T[9, 4] = [kurs('Führe den Flüchtling in Sicherheit.', 7, 10, [(1, 0, 'Strand'), (4, 3, 'Durch die Bucht'), (1, 6, 'Anderes Ufer'), (5, 9, 'Robinson')],
  sperren(('B', 'Boote der Krieger', [(2, 1), (3, 1), (2, 2)]), ('V', 'Die beiden Verfolger', [(2, 4), (3, 4), (3, 7), (3, 8)])), 4, '† Lauf oben oder links an den Booten vorbei. Den Verfolgern weichst du außen aus.', FREI)]
T[9, 5] = [('leiste', 'Bringe Freitags erste Tage in die richtige Reihenfolge.', '† Den Namen bekommt er erst nach dem Aufwachen. Die Kleider gibt es am nächsten Tag.')]
# ---------------------------------------------------------------- 10
T[10, 1] = [('fragen', 'Was denkt Freitag über das Gewehr?', ['† Es hat furchtbar gekracht. Wovor hat er Angst?', '† Robinson hat vorher etwas hineingesteckt.', '† Er glaubt, darin wohnt ein Zauber.'])]
T[10, 2] = [('ue', 'Stell Freitags Fragen.', 'Robinson', 'Robinson†', ('sicher†', 'staunend†', 'sprachlos†'),
  ['† Robinson tut, als hätte er nichts gehört.', '† Robinson kratzt sich am Bart.', '† Robinson steht auf und sagt nichts mehr.'], '† Alle drei Fragen stehen in der Szene.', '† Robinson redet einfach weiter.')]
T[10, 3] = [('leiste', 'Baut das Boot in der richtigen Reihenfolge.', '† Mast und Segel kommen erst dazu, wenn das Boot schwimmt. Das Steuerruder ist das Letzte.')]
T[10, 4] = [kurs('Schleicht euch durch den Wald an.', 7, 10, [(5, 0, 'Wald'), (1, 3, 'Großer Baum'), (5, 6, 'Dichtes Gebüsch'), (2, 9, 'Kleiner Hügel')],
  sperren(('S', 'Offener Strand', [(3, 1), (3, 2), (3, 3), (2, 2)]), ('F', 'Feuer der Krieger', [(3, 7), (4, 7), (3, 8)])), 3, '† Geht ganz oben am offenen Strand entlang. Am Feuer kommt ihr nur außen vorbei.', FREI),
 ('brett', 'Was hilft euch, was ist gefährlich?', '† Freitag sieht viel, das Gebüsch versteckt euch. Wofür ist das Messer?')]
T[10, 5] = [('fragen', 'Warum freut sich Freitag so?', ['† Freitag sagt es selbst, als er wieder reden kann.', '† Er kann gar nicht aufhören, sich zu bewegen.', '† Freitag isst selbst nichts davon.'])]
# ---------------------------------------------------------------- 11
T[11, 1] = [such('Schau durchs Fernrohr. Finde fünf Dinge.', [('Englisches Schiff vor Anker', 66, 22, 12), ('Drei Gefangene', 30, 56, 11), ('Flehende Hände', 32, 44, 6), ('Boot auf dem Trockenen', 72, 66, 12), ('Schlafende Männer im Boot', 74, 58, 7)], [],
  '† Das Schiff liegt draußen. Die Schläfer sind im Boot auf dem Sand.')]
T[11, 2] = [('fragen', 'Was wird unter dem Baum verabredet?', ['† Was haben seine eigenen Leute getan?', '† Das ist die erste Bedingung.', '† Das ist die zweite Bedingung.'])]
T[11, 3] = [kurs('Locke die Seeleute mit Rufen tief in den Wald.', 7, 10, [(6, 0, 'Bucht'), (2, 2, 'Erster Hügel'), (5, 5, 'Zweiter Hügel'), (1, 9, 'Dichter Wald')],
  sperren(('F', 'Die Festung', [(3, 0), (3, 1), (4, 1)]), ('S', 'Der Sumpf†', [(2, 6), (2, 7), (3, 7), (4, 7)])), 3, '† Die Festung lässt unten Platz. Den Sumpf umgeht man rechts oder ganz links.', FREI)]
T[11, 4] = [('brett', 'Was ist wahr, was ist geschwindelt?', '† Zähle nach, wer wirklich im Gebüsch sitzt. Und wer ist der „Gouverneur“?')]
T[11, 5] = [('leiste', 'Hol das Schiff zurück! Bringe den Plan in die richtige Reihenfolge.', '† Die Wache wird abgelenkt, bevor jemand an Bord steigt. Die Kajüte kommt zuletzt.'),
 ('fragen', 'Hast du gut aufgepasst?', ['† Es ist die dunkelste Stunde.', '† Unter Deck sind noch mehr Leute.', '† Es ist ein verabredetes Zeichen für Robinson.'])]
# ---------------------------------------------------------------- 12
T[12, 1] = [('fragen', 'Was hat sich in all den Jahren verändert?', ['† Drei Andenken, eines davon kann sprechen.', '† Er hat Robinson einst aus dem Meer geholt.', '† Der alte Kapitän hat gute Nachrichten.'])]
T[12, 2] = [reihe('Merke dir Freitags Kunststück.', 'Bilder', ['Stein', 'Baum', 'Wippender Ast', 'Sprung'], '† Erst ärgert Freitag den Bären, dann klettert er, dann wippt er, dann springt er.')]
T[12, 3] = [kurs('Bring die Reiter sicher ins Dorf.', 7, 10, [(5, 0, 'Ebene'), (1, 3, 'Gefällte Bäume'), (5, 6, 'Hohlweg'), (2, 9, 'Dorf')],
  sperren(('L', 'Rudel links', [(2, 1), (2, 2), (3, 1)]), ('H', 'Rudel hinten', [(3, 4), (3, 5), (4, 4)]), ('V', 'Rudel vorn', [(2, 7), (3, 7), (4, 7)])),
  3, '† Reitet dicht unter dem ersten Rudel hindurch. Die beiden anderen lassen außen eine Lücke.', FREI)]

# ---------------------------------------------------------------- Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
FLAECHEN = {
 (2, 4): ([('Schlafender Löwe', (53, 46, 82, 58), (79, 42.5, 100, 52)), ('Tatze über der Schnauze', (83, 52.2, 100, 58.5)), ('Schatten des Hügelvorsprungs', (52, 21, 100, 42)),
           ('Wasserkrug', (53, 82.5, 72, 100)), ('Anker', (8, 80, 42, 98.5))], []),
 (4, 1): ([('Herabhängendes Seil', (85, 41, 96, 61)), ('Hoch aufragendes hinteres Ende', (9, 25, 31, 51)), ('Kleider am Strand', (37, 82, 100, 100)), ('Kasten mit Zwieback', (49, 38.5, 68, 50))], []),
 (5, 4): ([('Hoch ragendes Vorderteil', (4, 17, 50, 53)), ('Umgekipptes hinteres Ende', (50, 45, 100, 67)), ('Sandhügel', (19, 53.5, 49, 69)),
           ('Angeschwemmtes Fass', (6, 75, 38.5, 91)), ('Brecheisen', (48, 83.5, 96, 99))], []),
 (6, 5): ([('Papagei', (75, 7, 95, 22), (90, 22, 99, 28)), ('Schildkröte', (0, 78, 27, 88)), ('Land am Horizont', (67, 24.5, 88, 32)), ('Ziegenlamm', (0, 62, 26, 76)), ('Hund', (62, 62, 96, 91))], []),
 (7, 4): ([('Hohe Fellmütze', (39, 0, 61, 12)), ('Sonnenschirm', (61.5, 0, 100, 21)), ('Kleine Säge am Gürtel', (55, 48.5, 69, 61.5)), ('Korb auf dem Rücken', (69, 21.5, 91, 45)),
           ('Weite Fellhose', (31, 62, 76, 79))], []),
 (8, 1): ([('Zehen im Abdruck', (8, 89, 33, 99)), ('Ferse im Abdruck', (37, 82.5, 58, 91)), ('Hügel zum Ausschauhalten', (0, 7, 38, 29)), ('Robinsons Boot', (8, 29.5, 36, 38.5)),
           ('Busch, der wie ein Mann aussieht', (84.5, 21, 100, 51))], []),
 (9, 2): ([('Hungriger Hund', (66, 51, 100, 60), (78, 60, 100, 72)), ('Feuerschaufel', (50, 73, 74, 94.5)), ('Messingkessel', (19, 76, 48, 91)), ('Schokoladentopf', (82, 86.5, 99, 100)), ('Hemden', (39, 66, 59, 73.5))],
          [('Geldbeutel†', (60, 63, 71, 71))]),
 (11, 1): ([('Englisches Schiff vor Anker', (50, 3, 100, 35)), ('Drei Gefangene', (12, 62.5, 44, 80)), ('Flehende Hände', (37, 57.5, 49, 62.4)),
           ('Boot auf dem Trockenen', (51, 60.2, 93, 68), (51, 47.5, 86, 53), (90, 47.5, 100, 60)), ('Schlafende Männer im Boot', (57, 53.2, 89.8, 60))], []),
}
for nr, (ziele, stoerer) in FLAECHEN.items(): tippflaechen(dict(schritte=T[nr]), ziele, stoerer)
