# Schatzinsel Teil III „Mein Abenteuer an Land“ (Buchkapitel 13–15): Spieldaten je Level.
from si_mech import *

T = {}
T[1] = dict(schritte=[kurs('In den Sund: Ziehe den Weg der schleppenden Boote von 1 bis 4. Brandung, Sandbänke und die Skelettinsel versperren den Weg.', 7, 11,
  [(6, 1, 'Vor der Ostküste'), (5, 8, 'Um die Südostecke der Insel'), (2, 9, 'In den Sund hinter der Skelettinsel'), (1, 7, 'Der Anker auf der Karte')],
  [(5, 3, 'B', 'Brandung an den Klippen'), (5, 4, 'B', 'Brandung an den Klippen'), (6, 6, 'S', 'Sandbank'), (3, 10, 'I', 'Skelettinsel'), (2, 10, 'I', 'Skelettinsel'),
   (1, 10, 'I', 'Skelettinsel'), (4, 7, 'B', 'Brandung an den Klippen')],
  3, '† Erst an der Ostküste nach Süden, um die Ecke herum und dann zwischen Hauptinsel und Skelettinsel zum Anker.', '† Küstenlinie vereinfacht')])

T[2] = dict(schritte=[
 brett('Der Plan des Kapitäns: Was geschieht in jedem Fall? Lege jede Karte auf ihre Tafel.',
  [('alle', 'Wenn alle an Land gehen'), ('keiner', 'Wenn keiner geht'), ('einige', 'Wenn einige gehen')],
  [('Dann können wir das Schiff verteidigen', 'alle'), ('Dann wehren wir uns in der Kajüte', 'keiner'), ('Dann bringt Silver sie sanft wie Lämmer zurück', 'einige')],
  '† Gehen alle, ist das Schiff frei. Bleiben alle, wird die Kajüte zur Festung. Gehen nur einige, beruhigt Silver sie.', art=St),
 zahl('In die Boote', 'Zur Mannschaft gehören neunzehn Mann. Sechs bleiben an Bord. Wie viele gehen an Land?', '19 − 6 =', 'Mann', 13, 'Ziehe die sechs von neunzehn ab.')])
T[2]['schritte'][0]['zuglimitPuffer'] = 1

T[3] = dict(sternzeit=50, schritte=[suchbild('Auf Entdeckung: Tippe alles an, was Jim auf seinem Weg sieht.',
  [('Binsen', 10, 86, 7), ('Weiden', 86, 77, 8), ('Fichte', 15, 37, 8), ('Lebenseiche', 86, 40, 8), ('Berg mit zwei Felsspitzen', 63, 25, 10)],
  [('Wolke', 45, 10, 8), ('Jim', 38, 74, 7)], '† Gesucht sind Pflanzen und der Berg – nicht der Himmel und nicht Jim selbst.', fehl='Das sieht Jim hier nicht.')])

T[4] = dict(schritte=[leiste('Wie Jim sich heranschleicht: Lege die Schritte in die richtige Reihenfolge.',
  ['Vögel steigen über der Fenne auf', 'Unter den Eichbusch kriechen und lauschen', 'Die Vögel lassen sich nieder, die Männer halten an',
   'Die Richtung nach Stimmen und Vögeln abschätzen', 'Auf allen vieren durchs Gestrüpp kriechen', 'Durch eine Öffnung im Laub spähen'], [],
  '† Erst verstecken und lauschen. Erst als die Männer stehenbleiben, kriecht Jim näher.')])

T[5] = dict(schritte=[
 leiste('Ben Gunns Geschichte: Lege sie in die richtige Reihenfolge.',
  ['Flint geht mit sechs Mann an Land', 'Fast eine Woche vergeht', 'Flint kommt allein zurück, ein blaues Tuch um den Kopf',
   'Ben sieht die Insel auf einem anderen Schiff wieder', 'Zwölf Tage suchen sie vergeblich', 'Ben bleibt mit Muskete, Spaten und Hacke zurück', 'Drei Jahre allein auf der Insel'], [],
  '† Erst Flint und seine sechs Mann, Jahre später Bens eigenes Schiff.'),
 auswahl('Bens Botschaft', 'Was soll Jim dem Squire von Ben Gunn ausrichten?', '„Er war es auch nicht“, und er vertraut einem geborenen Gentleman mehr als den Glücksgentlemen.',
  ['Er will Kapitän der Hispaniola werden.', 'Er schenkt dem Squire den ganzen Schatz.'], '† Ben zwinkert: Er ist kein gewöhnlicher Matrose. Und er vertraut lieber dem Squire als Silver.')])
tippflaechen(T[3],
  [('Binsen', [(0, 70, 28, 96), (55, 60, 78, 90)]), ('Weiden', (78, 62, 100, 92)), ('Fichte', (2, 24, 32, 46)), ('Lebenseiche', (76, 32, 100, 48)), ('Berg mit zwei Felsspitzen', (40, 20, 90, 31.9))],
  [('der Himmel', (0, 0, 100, 18)), ('Jim', (28, 57, 54, 93))])
