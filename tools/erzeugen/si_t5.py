# Schatzinsel Teil V „Mein Abenteuer zur See“ (Buchkapitel 22–27): Spieldaten je Level.
from si_mech import *

T = {}
T[1] = dict(sternzeit=50, schritte=[suchbild('Blick über den Ankerplatz: Tippe alles an, was Jim von der Landzunge aus sieht.',
  [('Die Hispaniola', 50, 50, 10), ('Der Jolly Roger am Mast', 52, 30, 6), ('Die Gig an der Schiffsseite', 30, 60, 7), ('Silver auf der Heckbank', 26, 58, 5),
   ('Der Mann mit der roten Mütze', 60, 52, 5), ('Der Papagei', 22, 54, 4), ('Die weiße Klippe', 82, 76, 7)],
  [('Nebelschwaden', 14, 22, 8), ('Das Fernrohr', 70, 12, 8)], '† Gesucht sind das Schiff, die Menschen, die Flagge, der Vogel und die Klippe.', fehl='Das sucht Jim nicht.')])

T[2] = dict(sternzeit=45, schritte=[stroemung('Ben Gunns Boot: Wische jede Karte in ihr Fach – oder tippe das Fach an.', [('ja', 'Gehört zum Korakel', '✔'), ('nein', 'Gehört nicht dazu', '✖')],
  [('Rahmen aus zähem Holz', 'ja'), ('Mit Ziegenfellen überzogen', 'ja'), ('Haare nach außen', 'ja'), ('Eine einzige Ruderbank', 'ja'), ('Ein Doppelruder', 'ja'),
   ('Sehr leicht und tragbar', 'ja'), ('Ein Segel', 'nein'), ('Ein Steuerruder', 'nein'), ('Zwei Ruderbänke', 'nein'), ('Platz für drei Männer', 'nein')],
  '† Das Boot ist winzig und ganz einfach: Fell, Holz, eine Bank und ein Doppelruder.', tempo=2.5)])

T[3] = dict(schritte=[leiste('Das Ankertau: Lege Jims Schritte in die richtige Reihenfolge.',
  ['Das Tau ist straff wie eine Bogensehne', 'Ein straffes Tau zu kappen wäre gefährlich', 'Ein Windstoß aus Südwest, das Tau wird locker', 'Strang um Strang durchschneiden, bis zwei bleiben',
   'Auf den nächsten Windstoß warten', 'Die letzten zwei Stränge durchschlagen', 'Der Strom treibt das Korakel zum Heck'], [],
  '† Erst als der Wind das Tau lockert, kann Jim schneiden – und für die letzten zwei Stränge wartet er noch einmal.')])

T[4] = dict(schritte=[kurs('Die Irrfahrt: Ziehe den Weg des Korakels von 1 bis 4. Norden ist oben. Brandung und Seelöwenfelsen versperren den Weg.', 7, 11,
  [(2, 10, 'Vor dem Südwestende'), (1, 6, 'Mit der Strömung nach Norden'), (2, 3, 'Nahe am Waldkap'), (5, 0, 'Die Hispaniola unter Segel')],
  [(3, 9, 'B', 'Brandung an den Felsblöcken'), (3, 8, 'S', 'Seelöwenfelsen'), (2, 7, 'B', 'Brandung an den Felsblöcken'), (0, 4, 'W', 'Sturzsee'),
   (3, 4, 'K', 'Waldkap'), (3, 3, 'K', 'Waldkap'), (4, 2, 'W', 'Sturzsee')],
  2, '† Nicht zur Küste, sondern mit dem Strom nach Norden – am Waldkap vorbei.', '† Küstenlinie vereinfacht')])

T[5] = dict(schritte=[abfolge('An Bord: Merke dir, wie Jim auf die Hispaniola kommt.',
  ['Jim setzt sich auf und paddelt', 'Der Wind setzt aus, das Heck dreht sich zu ihm', 'Er kommt bis auf hundert Yards heran', 'Ein Windstoß, das Schiff fliegt davon',
   'Es dreht sich und kommt auf ihn zu', 'Jim springt und packt den Klüverbaum', 'Der Schoner fährt über das Korakel'], [3, 5, 7],
  '† Erst das Heranpaddeln, dann der Windstoß – und das Schiff kommt von selbst zu ihm.')])

T[6] = dict(schritte=[nirgends(brett('Der Handel: Lege jede Karte auf ihre Tafel. Eine Karte passt nirgends.',
  [('jim', 'Was Jim gibt'), ('hands', 'Was Hands gibt'), ('ziel', 'Wohin die Fahrt geht')],
  [('Essen', 'jim'), ('Trinken', 'jim'), ('Ein Tuch für die Wunde', 'jim'), ('Anweisungen zum Steuern', 'hands'), ('In die Nordbucht', 'ziel'), ('Den Schoner ruhig auf den Strand setzen', 'ziel')],
  '† Jim versorgt Hands, Hands sagt ihm, wie man steuert. Nicht zurück zu Flints Ankergrund.', art=St), 'Zurück zu Käpp\'n Kidds Ankergrund')])

T[7] = dict(schritte=[brett('List gegen List: Lege jede Karte auf ihre Tafel.',
  [('hands', 'Hands’ Täuschung'), ('jim', 'Jims Gegenlist')],
  [('Will plötzlich Wein statt Branntwein', 'hands'), ('Seine Augen weichen aus', 'hands'), ('Blickt zum Himmel und zum Toten', 'hands'), ('Lächelt und leckt sich die Lippen', 'hands'),
   ('Fragt freundlich: weiß oder rot?', 'jim'), ('Poltert laut die Treppe hinunter', 'jim'), ('Zieht die Schuhe aus', 'jim'), ('Späht leise aus der Vorderluke', 'jim')],
  '† Hands verrät sich durch Blicke und Lächeln. Jim tut, als gehe er nach unten, und schleicht nach vorn.', art=St)])

T[8] = dict(schritte=[
 kurs('In die Nordbucht: Steuere von der Mündung nach Westen zwischen den Landspitzen hindurch zum flachen Sand vor dem Wrack.', 7, 11,
  [(6, 2, 'Mündung der Nordbucht'), (3, 2, 'Zwischen den Landspitzen'), (2, 6, 'In der schmalen Bucht'), (2, 9, 'Flacher Sand vor dem Wrack')],
  [(4, 1, 'L', 'Landspitze'), (4, 3, 'L', 'Landspitze'), (5, 3, 'U', 'Untiefe'), (1, 4, 'U', 'Untiefe'), (3, 5, 'K', 'Klippe'), (1, 10, 'W', 'Das Wrack'), (2, 10, 'W', 'Das Wrack')],
  2, '† Die Einfahrt läuft von Osten nach Westen. Danach nach Süden zum Wrack.', '† Buchtform vereinfacht'),
 leiste('Flottmachen: Wie bekommt man den Schoner später wieder vom Strand? Erst wird bei Niedrigwasser die Leine gelegt, dann hilft die Flut.',
  ['Bei Niedrigwasser mit einer Leine an Land', 'Die Leine um eine große Fichte legen', 'Zurück an Bord, um die Ankerwinde', 'Auf die Flut warten', 'Bei Hochwasser ziehen alle'], [],
  '† Die Leine geht vom Baum zur Ankerwinde. Gezogen wird erst, wenn das Wasser hoch ist.')])

# Tippflächen nach dem echten Bild s5_01 (Gemini, 14.12.2026): Silver und die rote Mütze sind im Boot zu klein, darum nur die Gig
tippflaechen(T[1],
  [('Die Hispaniola', (45.1, 33, 95, 58)), ('Der Jolly Roger am Mast', (55, 26, 65, 32.5)), ('Die Gig an der Schiffsseite', (49, 58.5, 64, 66.5)), ('Der Papagei', (79, 68, 94, 83)), ('Die weiße Klippe', (4, 12, 45, 39.5))],
  [('Nebel', (0, 39, 16, 50)), ('das Fernrohr', (18, 70, 47, 80))])
