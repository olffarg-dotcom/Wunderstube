# Silbersee Kapitel 8: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=blitz('Der zweite Wanderer ist nur kurz zu sehen. Merke dir, wie er aussieht.',
  'Blauer Frack mit rotem Stehkragen und gelben Knöpfen. Rotsamtene Kniehosen, hohe Stiefel mit gelbledernen Stulpen. Ein blauseidenes Halstuch mit großer Doppelschleife über der ganzen Brust. Ein breitkrempiger Strohhut. An einem Riemen um den Hals ein Kasten.',
  [('Welche Farbe hat der Frack?', 'Blau', ['Grün', 'Schwarz']), ('Welche Farbe hat der Stehkragen?', 'Rot', ['Weiß', 'Gelb']),
   ('Wie sind die Knöpfe?', 'Gelb', ['Schwarz', 'Silbern']), ('Wie sind die Kniehosen?', 'Rot, aus Samt', ['Blau, aus Leder', 'Grau, aus Wolle']),
   ('Was trägt er auf dem Kopf?', 'Einen breitkrempigen Strohhut', ['Eine Pelzmütze', 'Einen Zylinder']), ('Was trägt er umgehängt?', 'Einen Kasten an einem Riemen', ['Eine Flinte', 'Einen Rucksack'])],
  '† Blau, rot, gelb – er ist so bunt wie ein Papagei.', ms=9000))
T[2] = dict(schritte=[brett('Der Brief an Charoy: Lege jede Karte auf ihre Tafel.',
  [('wer', 'Wer Haller ist'), ('warum', 'Warum er fliehen muss'), ('wohin', 'Wohin er will')],
  [('Seine Eltern waren Deutsche', 'wer'), ('Seit zwei Jahren Bahnschreiber', 'wer'), ('Acht Dollar die Woche', 'wer'),
   ('Ein Streit mit dem Redakteur in Kinsley', 'warum'), ('Ein Duell mit Flinten auf dreißig Schritt', 'warum'), ('Der Redakteur hatte viele einflussreiche Freunde', 'warum'),
   ('Nach Sheridan an der Eisenbahn', 'wohin'), ('Zum Ingenieur Charoy', 'wohin'), ('Ein offener Empfehlungsbrief von Bent Norton', 'wohin')],
  '† Herkunft und Arbeit, dann das Duell, dann das Ziel mit dem Brief.', art=St)])
T[3] = dict(schritte=[brett('Magister Doktor Hartley: Lege jede Karte auf ihre Tafel.',
  [('sagt', 'Was Hartley den Leuten sagt'), ('wahr', 'Was in Wahrheit stimmt')],
  [('»Magister und Doktor«', 'sagt'), ('Die Titel hat er sich selbst verliehen', 'wahr'), ('»Physician und Farrier«', 'sagt'),
   ('Er war Schneider, Friseur, Tanzlehrer und wandernder Musikant', 'wahr'), ('Aqua salamandra, Aqua peloponnesia, Aqua chimborassolaria', 'sagt'),
   ('Ein wenig Farbe und viel Wasser', 'wahr'), ('»Tausende verdanken mir Gesundheit und Leben«', 'sagt'), ('Das Honorar einziehen und verschwinden, ehe die Wirkung ausbleibt', 'wahr')],
  '† Große Namen und Titel sagt er; Wasser und Farbe sind die Wahrheit.', art=St)])
T[3]['schritte'][0]['zuglimitPuffer'] = 1
T[4] = dict(schritte=[brett('Hartley verteilt seine Wässer. Lege jedes Wasser zu dem, der es bekommt.',
  [('kuh', 'Die Kuh, die Bilsenkraut gefressen haben soll'), ('frau', 'Die Frau mit beginnendem Kropf'), ('farmer', 'Der Farmer mit Rheumatismus'),
   ('tochter', 'Die gesunde Tochter mit Sommersprossen'), ('knecht', 'Der Knecht, der seit Kindertagen hinkt')],
  [('Aqua sylvestropolia', 'kuh'), ('Aqua sumatralia', 'frau'), ('Aqua sensationia', 'farmer'), ('Aqua furonia', 'tochter'), ('Aqua ministerialia', 'knecht')],
  '† Die Namen klingen gelehrt, sind aber erfunden. Lies im Text nach, wer was bekam.', art=St)])
T[4]['schritte'][0]['zuglimitPuffer'] = 1
T[5] = dict(sternzeit=30, schritte=[suchbild('Der Fremde schaut in den offenen Kasten. Was fällt ihm auf? Tippe die drei Stellen an.',
  [('Der Fachboden', 50, 55, 8), ('Die Kastenseite – höher als die Fächer', 15, 60, 7), ('Die Zwischenwände zum Herausheben', 50, 40, 8)],
  [('Die Fläschchen', 35, 45, 6), ('Der Deckel', 50, 15, 9), ('Der Riemen', 85, 25, 6)],
  '† Der Kasten ist tiefer als die Fächer. Wo ist der Rest?', fehl='Das ist nicht verdächtig.')])
T[6] = dict(schritte=[abfolge('Der Plan mit dem Brief: Merke dir die Schritte.',
  ['Auf Haller und Hartley warten und den Brief nehmen', 'Die beiden zum Schweigen bringen', 'Der Federkundige geht mit dem Brief als Schreiber nach Sheridan',
   'Er nimmt Faller mit, der angeblich Arbeit am Bahnbau sucht', 'In Sheridan Ort und Kasse erkunden', 'Faller bringt die Nachricht zu den Vorposten, die Bande wartet am Eagle-tail'], [3, 6],
  '† Erst der Brief, dann Sheridan, dann die Nachricht an die Bande.')])
T[7] = dict(schritte=[kurs('Allein in die Prairie: Führe Hartley durch das Gebüsch, ohne eine Fährte zu hinterlassen. Weiche Erde nimmt Fußeindrücke auf.', 6, 8,
  [(0, 7, 'Rand des Gebüschs'), (2, 5, 'Laub'), (4, 4, 'Wurzeln'), (3, 1, 'Stein'), (5, 0, 'Versteck im Dickicht')],
  [(1, 6, 'E', 'Weiche Erde'), (1, 5, 'E', 'Weiche Erde'), (3, 5, 'E', 'Weiche Erde'), (3, 4, 'E', 'Weiche Erde'), (4, 2, 'E', 'Weiche Erde'), (2, 2, 'E', 'Weiche Erde'), (1, 1, 'E', 'Weiche Erde')],
  2, '† Tritt nur auf Laub, Wurzeln, Stein und festes Gras.', '† Gebüsch frei gezeichnet')])
T[8] = dict(schritte=blitz('Ein Fremder steht vor Hartley. Merke dir, wie er aussieht.',
  'Leggins und Jagdhemd mit Fransen und Stickereien, Mokassins. Langes schwarzes Haar in einem helmartigen Schopf, ohne Adlerfeder. Eine dreifache Kette aus Bärenkrallen. Um den Hals Friedenspfeife und Medizinbeutel.',
  [('Wie trägt er sein Haar?', 'In einem helmartigen Schopf, ohne Adlerfeder', ['Kurz geschoren', 'Mit drei Adlerfedern']),
   ('Was trägt er um den Hals?', 'Eine dreifache Kette aus Bärenkrallen', ['Eine goldene Kette', 'Ein rotes Tuch']),
   ('Was hängt noch am Hals?', 'Friedenspfeife und Medizinbeutel', ['Ein Pulverhorn', 'Ein Fernrohr'])],
  '† Keine Feder im Haar, aber Krallen, Pfeife und Medizinbeutel.', ms=8000) + [
 nirgends(brett('Warum kehrten die Mörder um? Lege jede Karte auf ihre Tafel. Eine Karte passt nirgends.',
  [('findet', 'Was Winnetou findet'), ('schliesst', 'Was er daraus schließt')],
  [('Der Brief steckt nicht mehr in der Brusttasche', 'findet'), ('Sie brauchen den Brief', 'schliesst'),
   ('Niemand soll den Toten erkennen', 'findet'), ('Niemand soll wissen, dass der echte Haller tot ist', 'schliesst'),
   ('Zwei ritten nach Norden, Richtung Sheridan', 'findet'), ('Einer will sich dort als Haller ausgeben', 'schliesst')],
  '† Zu jedem Fund gehört ein Schluss. Ein Raub allein erklärt das Umkehren nicht.', art=St), '»Nur wegen des Raubes«'),
 wahl('Im Morgennebel jagt ein Reiter vorbei, man sieht nur den breitkrempigen Hut. Wer war es?', 'Old Firehand', ['Old Shatterhand', 'Der Cornel'],
  '† So reiten nur zwei Weiße – und Old Shatterhand trifft Winnetou erst am Silbersee.')])
# Tippflächen nach dem echten Bild
tippflaechen(T[5],
  [('Der Fachboden', (30, 47, 76, 62)), ('Die Kastenseite – höher als die Fächer', [(17, 62, 76, 86), (76, 45, 92, 82)]), ('Die Zwischenwände zum Herausheben', (43, 34, 76, 47))],
  [('der Deckel', (3, 17, 43, 47)), ('der Riemen', (4, 68, 17, 88))])
