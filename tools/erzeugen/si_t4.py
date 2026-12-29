# Schatzinsel Teil IV „Das Blockhaus“ (Buchkapitel 16–21): Spieldaten je Level.
from si_mech import *

T = {}
T[1] = dict(schritte=[brett('Kajüte oder Blockhaus? Lege jede Karte auf ihre Tafel.',
  [('kajuete', 'Kajüte der Hispaniola'), ('blockhaus', 'Blockhaus'), ('beide', 'Beide')],
  [('Ausgezeichnete Weine', 'kajuete'), ('Reichlich Waffen und Munition', 'kajuete'), ('Kein Wasser', 'kajuete'),
   ('Eine Süßwasserquelle', 'blockhaus'), ('Platz für etwa vierzig Mann', 'blockhaus'), ('Pfahlwerk von sechs Fuß ohne Tür', 'blockhaus'),
   ('Ringsum gerodet', 'blockhaus'), ('Gut zu verteidigen, wenn man Wache hält', 'beide')],
  '† Die Kajüte hat alles außer Wasser. Das Blockhaus hat die Quelle.', art=St)])

T[2] = dict(schritte=[ueberzeugen('Rufe Abraham Gray so, wie Kapitän Smollett es tut. Antwortkarte antippen oder nach oben wischen.', 'Abraham Gray', 'Zögern†',
  ['schweigt†', 'zaudert†', 'kommt'], 'Aus dem Vorderschiff kommt keine Antwort.†', [
  ('(Keine Antwort aus dem Vorderschiff.)', 'Gray, ich verlasse jetzt das Schiff und befehle Euch, Eurem Kapitän zu folgen.', ['Gray, Ihr seid ein Verräter!', 'Dann bleibt eben, wo Ihr seid.'],
   '(Wieder keine Antwort.)'),
  ('(Wieder keine Antwort.)', 'Ich weiß, Ihr seid im Grunde ein braver Mann. Ich gebe Euch dreißig Sekunden.', ['Ich gebe Euch einen Tag Bedenkzeit.', 'Ich zahle Euch hundert Pfund.'],
   '(Einen Augenblick ist alles still.)'),
  ('(Einen Augenblick ist alles still.)', 'Kommt, mein braver Junge! Ich riskiere mit jeder Sekunde mein Leben und das dieser Herren.', ['Bitte, bitte, kommt doch!', 'Wenn Ihr nicht kommt, sollt Ihr es büßen!'],
   '„Ich halte zu Ihnen, Herr!“')],
  '† Der Kapitän befiehlt, vertraut Gray und lässt ihm wenig Zeit.', feste='Kapitän Smollett: ruhig, die Uhr in der Hand')])

T[3] = dict(schritte=[kurs('Gegen den Strom: Ziehe den Weg der Jolle von 1 bis 4. Der Ebbstrom zieht nach Westen, an der Flussmündung liegen die Gigs.', 7, 11,
  [(3, 1, 'Hispaniola'), (6, 3, 'Nach Osten gegen den Strom'), (5, 8, 'Dicht am Strand zurück'), (3, 9, 'Landeplatz unter den Bäumen')],
  [(2, 3, 'E', 'Ebbstrom nach Westen'), (3, 4, 'E', 'Ebbstrom nach Westen'), (2, 5, 'E', 'Ebbstrom nach Westen'), (3, 6, 'E', 'Ebbstrom nach Westen'),
   (4, 5, 'E', 'Ebbstrom nach Westen'), (0, 9, 'G', 'Gigs an der Flussmündung'), (1, 9, 'G', 'Gigs an der Flussmündung'), (1, 10, 'G', 'Gigs an der Flussmündung')],
  2, '† Erst ganz nach Osten, wo der Strom schwächer wird, dann dicht am Ufer zurück.', '† Strömung und Ufer vereinfacht')])

T[4] = dict(sternzeit=50, schritte=[
 suchbild('Was holt der Kapitän aus seinen Taschen? Tippe alles an.',
  [('Britische Flagge', 30, 30, 9), ('Bibel', 64, 34, 6), ('Knäuel Bindfaden', 20, 56, 6), ('Tinte', 50, 52, 5), ('Federn', 58, 58, 5), ('Logbuch', 76, 56, 7), ('Tabakpakete', 42, 72, 7)],
  [('Musketen an der Wand', 88, 30, 7), ('Brennholz', 80, 80, 8)], '† Gesucht sind die Dinge aus den Taschen – nicht Musketen und Holz.', fehl='Das kommt nicht aus seinen Taschen.'),
 auswahl('Die Flagge bleibt', 'Der Kapitän ist stolz und will den Meuterern keine Schwäche zeigen. Warum streicht er die Flagge nicht, obwohl die Meuterer auf sie zielen?', 'Sie zeigt den Feinden, dass man ihre Kanonade verachtet.',
  ['Er hat vergessen, wie man sie einholt.', 'Ohne Flagge findet Jim nicht zurück.'], '† Der Doktor nennt es Seemannsmut und kluge Politik.')])

T[5] = dict(schritte=[nirgends(brett('Bens Bedingungen: Lege jede Karte auf ihre Tafel. Eine Karte passt nirgends.',
  [('wo', 'Wo'), ('wann', 'Wann'), ('wie', 'Wie'), ('sagen', 'Was man sagen muss')],
  [('Dort, wo Jim ihn zuerst traf', 'wo'), ('Von mittags bis sechs Glasen', 'wann'), ('Allein kommen', 'wie'), ('Etwas Weißes in der Hand', 'wie'),
   ('„Ben Gunn hat seine besonderen Gründe“', 'sagen')], '† Ort, Zeit, Zeichen und Losung.', art=St), 'Mit einer Flasche Rum')])

T[6] = dict(schritte=[
 brett('Die Wachen im Blockhaus: Lege jeden auf seine Wache.',
  [('doktor', 'Wache des Doktors'), ('squire', 'Wache des Squire')],
  [('Doktor Livesey', 'doktor'), ('Abraham Gray', 'doktor'), ('Jim Hawkins', 'doktor'), ('Squire Trelawney', 'squire'), ('Hunter', 'squire'), ('Joyce', 'squire')],
  '† Der Neue, Gray, kommt zum Doktor und zu Jim. Die beiden Diener bleiben beim Squire.', art=St),
 auswahl('Des Doktors Dose', 'Was trägt der Doktor in seiner Schnupftabaksdose?', 'Ein Stück Parmesankäse', ['Schnupftabak', 'Flints Karte'],
  '† Jim hat ihn nie schnupfen sehen.')])

T[7] = dict(schritte=[ueberzeugen('Antworte Silver so, wie Kapitän Smollett es tut. Antwortkarte antippen oder nach oben wischen.', 'Long John Silver', 'Silvers Wut†',
  ['lächelt†', 'gereizt†', 'außer sich'], 'Silver grinst breit.†', [
  ('Sie wollen mich nicht hereinlassen? Es ist ein verdammt kalter Morgen!', 'Wärt Ihr ein ehrlicher Mann geblieben, könntet Ihr in Eurer Kombüse sitzen.',
   ['Kommt herein und wärmt Euch.', 'Erfriert doch!'], 'Schön, Käpp\'n. Ich setze mich in den Sand.'),
  ('Wir wollen Ihre Karte haben!', 'Euer Reden hat keinen Zweck. Wir wissen, was Ihr vorhabt.', ['Wie viel bietet Ihr dafür?', 'Die Karte hat Jim.'],
   'Wenn Abe Gray –'),
  ('Wenn Abe Gray –', 'Gray hat mir nichts gesagt, und ich hab ihn nichts gefragt.', ['Gray hat mir alles verraten.', 'Fragt ihn doch selbst.'],
   '(Silver zündet sich ebenfalls eine Pfeife an.)'),
  ('Das ist mein allerletztes Wort: die Karte gegen Ihr Leben.', 'Kommt einzeln und unbewaffnet, dann bringe ich euch vor ein Gericht in England. Den Schatz findet ihr nicht.',
   ['Gut, dann teilen wir.', 'Ich ergebe mich.'], 'Reichen Sie mir eine Hand, dass ich aufstehen kann!')],
  '† Der Kapitän bleibt kalt. Er verhandelt nicht, er stellt Bedingungen.', feste='Kapitän Smollett: unbeugsam')])

T[8] = dict(schritte=[
 brett('Die Posten des Kapitäns: Lege jeden auf seinen Platz.',
  [('tuer', 'Tür und Vorbau'), ('ost', 'Ostseite'), ('west', 'Westseite'), ('nord', 'Nordseite, fünf Scharten'), ('laden', 'Musketen laden')],
  [('Doktor Livesey', 'tuer'), ('Hunter', 'ost'), ('Joyce', 'west'), ('Squire Trelawney', 'nord'), ('Abraham Gray', 'nord'), ('Jim Hawkins', 'laden'), ('Kapitän Smollett', 'laden')],
  '† Der beste Schütze und Gray kommen dorthin, wo die Gefahr am größten ist.', art=St),
 zahl('Schießscharten', 'Ost 2, West 2, Süd 2, Nord 5. Wie viele Schießscharten hat das Blockhaus?', '2 + 2 + 2 + 5 =', 'Scharten', 11, 'Zähle alle vier Seiten zusammen.'),
 auswahl('Woher kommt der Angriff?', 'Süden drei Schüsse, Norden sieben bis neun, Osten und Westen je einer. Von wo kommt der eigentliche Angriff?', 'Von Norden',
  ['Von Süden', 'Von allen Seiten gleich'], '† Wo die meisten Schüsse fallen, sammeln sich die Angreifer. Die übrigen Seiten sind nur Schein.')])

# Tippflächen nach dem echten Bild s4_04 (Gemini, 14.12.2026)
tippflaechen(T[4],
  [('Britische Flagge', (29, 7, 75, 30)), ('Bibel', (63, 58.5, 76, 65.5)), ('Knäuel Bindfaden', (14, 69, 27, 77)), ('Tinte', (33.5, 76.5, 40, 79.9)), ('Federn', (33, 80, 49.5, 84)), ('Logbuch', (40.5, 74.5, 67, 79.9), (49.6, 79.9, 67, 82.5)), ('Tabakpakete', (67, 71, 88, 80))],
  [('Musketen an der Wand', (76, 48, 97, 69)), ('Brennholz', (0, 60, 24, 69))])
