# Schatzinsel Teil VI „Kapitän Silver“ (Buchkapitel 28–34): Spieldaten je Level.
from si_mech import *

T = {}
T[1] = dict(schritte=[nirgends(brett('Im feindlichen Lager: Lege jede Karte auf ihre Tafel. Eine Karte passt nirgends.',
  [('doktor', 'Was der Doktor den Piraten überließ'), ('jim', 'Was Jim getan hat')],
  [('Das Blockhaus', 'doktor'), ('Das Essen', 'doktor'), ('Den Branntwein', 'doktor'), ('Das Brennholz', 'doktor'),
   ('In der Apfeltonne gelauscht', 'jim'), ('Das Ankertau durchgeschnitten', 'jim'), ('Das Schiff versteckt', 'jim'), ('Alles dem Doktor berichtet', 'jim')],
  '† Der Doktor hat einen Tausch gemacht. Jim hat heimlich gehandelt: in der Tonne und auf dem Wasser.', art=St), 'Die Hispaniola')])

T[2] = dict(schritte=[nirgends(brett('Rücken gegen Rücken: Lege jede Karte auf ihre Tafel. Eine Karte passt nirgends.',
  [('gibt', 'Was Silver Jim verspricht'), ('will', 'Was Silver von Jim verlangt')],
  [('Ihn vor den anderen retten', 'gibt'), ('Keine Fragen über das Schiff', 'gibt'), ('Zu ihm halten durch dick und dünn', 'gibt'),
   ('Ihn vor dem Galgen retten', 'will'), ('Vor Gericht für ihn sprechen', 'will')],
  '† „Rette du deinen Zeugen, und er rettet dir deinen Hals.“', art=St), 'Einen Anteil am Schatz')])

T[3] = dict(schritte=[
 leiste('Der schwarze Fleck: Lege Georges Vorwürfe in die Reihenfolge, in der er sie nennt.',
  ['Die Kreuzfahrt verpfuscht', 'Den Feind aus der Falle gelassen', 'Den Überfall auf dem Marsch verboten', 'Der Junge'],
  ['Den Rum versteckt', 'Den Papagei mitgenommen'], '† George zählt: erstens, zweitens, drittens, viertens.', schluss='4.'),
 auswahl('Silvers Trumpf', 'Womit gewinnt Silver die Mannschaft zurück?', 'Er wirft ihnen Flints Karte hin.',
  ['Er schenkt allen Branntwein aus.', 'Er droht ihnen mit dem Doktor.'], '† Die Piraten stürzen sich darauf wie Katzen auf eine Maus.')])

T[4] = dict(schritte=[ueberzeugen('Antworte dem Doktor so, wie Jim es tut. Antwortkarte antippen oder nach oben wischen.', 'Doktor Livesey', 'Sorge des Doktors†',
  ['ernst†', 'drängend†', 'beruhigt†'], 'Der Doktor nickt langsam.†', [
  ('Komm rüber, Jim, und wir laufen, so schnell wir können!', 'Ich habe mein Wort gegeben.', ['Gut, ich springe!', 'Erst muss Silver schlafen.'],
   'Ich nehme alles auf meinen Buckel, Schimpf und Schande!'),
  ('Ich nehme alles auf meinen Buckel, Schimpf und Schande!', 'Sie würden Ihr Wort auch nicht brechen, Sie nicht und der Squire nicht und der Kapitän nicht.',
   ['Dann laufen wir eben doch.', 'Silver ist doch ein Pirat, dem schuldet man nichts.'], '(Der Doktor hört schweigend zu.)'),
  ('(Der Doktor hört schweigend zu.)', 'Das Schiff liegt in der Nordbucht auf dem Strand.', ['Sucht das Schiff am Ankerplatz.', 'Das Schiff ist untergegangen.'],
   'Immer wieder bist du es, der uns das Leben rettet.')],
  '† Jim bleibt bei seinem Wort, aber er sagt dem Doktor schnell, wo das Schiff ist.', feste='Jim: Ich habe mein Wort gegeben')])

T[5] = dict(schritte=[
 stroemung('Flints Zettel: Wische jede Karte in ihr Fach – oder tippe das Fach an.', [('ja', 'Steht auf Flints Zettel', '✔'), ('nein', 'Steht nicht darauf', '✖')],
  [('Großer Baum', 'ja'), ('Staffel des Fernrohrs', 'ja'), ('Nord-Nordost bei Nord', 'ja'), ('Skelettinsel', 'ja'), ('Ost-Südost bei Ost', 'ja'),
   ('Zehn Fuß', 'ja'), ('Weiße Klippe', 'nein'), ('Zwanzig Schritte nach Westen', 'nein')],
  '† Nur ein Baum, ein Berg, eine Insel, zwei Richtungen und eine Tiefe.', tempo=2.5),
 zahl('Zehn Fuß', 'Wie tief liegt der Schatz laut Flints Zettel?', '', 'Fuß', 10, 'Die letzte Zeile des Zettels.')])

T[6] = dict(schritte=[
 brett('Die Stimme in den Bäumen: Lege jede Karte auf ihre Tafel.',
  [('geist', 'Spricht für Flints Geist'), ('mensch', 'Spricht für einen lebenden Menschen')],
  [('Sie singt Flints Lied „Fünfzehn Mann“', 'geist'), ('Sie ruft Flints letzte Worte', 'geist'), ('Von Darby wussten nur die sechs Piraten', 'geist'),
   ('Die Stimme hat ein Echo', 'mensch'), ('Sie klingt nicht ganz wie Flint', 'mensch'), ('Das Lied bricht ab wie unter einer Hand', 'mensch'),
   ('Ein Mann von Flints Schiff lebt auf der Insel', 'mensch')],
  '† Silver: Ein Geist hat keinen Schatten – wie käme er zu einem Echo?', art=St),
 auswahl('Wer ruft?', 'Wessen Stimme war es?', 'Ben Gunns', ['Flints Geist', 'Dick Johnsons'], '† Er war auf Flints Schiff und lebt seit drei Jahren auf der Insel.')])

T[7] = dict(sternzeit=50, schritte=[suchbild('Die leere Grube: Tippe alles an, was Jim in der Grube sieht.',
  [('Der zerbrochene Pickenschaft', 40, 62, 6), ('Bretter zerschlagener Kisten', 58, 66, 7), ('Das Brett mit „Walroß“', 50, 74, 6),
   ('Gras auf dem Grund', 46, 80, 6), ('Die eingesunkenen Ränder', 24, 56, 7), ('Die doppelte Guinee', 70, 52, 4)],
  [('Die Wurzeln der Fichte', 14, 40, 8), ('Ein Spaten der Piraten', 82, 64, 6)], '† Was liegt in der Grube und zeigt, dass sie alt ist?', fehl='Das gehört nicht in die Grube.')])

T[8] = dict(schritte=[
 brett('Das Geheimnis: Lege jede Karte auf ihre Tafel.',
  [('ben', 'Was Ben Gunn tat'), ('doktor', 'Was der Doktor tat')],
  [('Fand das Gerippe', 'ben'), ('Fand den Schatz', 'ben'), ('Schleppte das Gold in seine Höhle', 'ben'), ('Pökelte Ziegenfleisch ein', 'ben'),
   ('Gab Silver die Karte', 'doktor'), ('Gab Silver die Vorräte', 'doktor'), ('Zog zum zweigipfeligen Berg', 'doktor'), ('Lief mit Gray und Ben zur Grube', 'doktor')],
  '† Ben hat den Schatz längst geholt. Der Doktor gab dafür die nutzlose Karte her.', art=St),
 stroemung('Flints Münzen: Sortiere, was Jim aussucht.', [('eu', 'Mit Königskopf', '♔'), ('mo', 'Seltsame Form oder Stempel', '☾')],
  [('Guinee mit König George', 'eu'), ('Münze mit König Louis', 'eu'), ('Dublone', 'eu'), ('Moidor', 'eu'), ('Zechine', 'eu'),
   ('Stempel wie ein Spinnennetz', 'mo'), ('Viereckige Münze', 'mo'), ('Münze mit Loch in der Mitte', 'mo')],
  '† Dublonen, Moidore und Zechinen tragen die Köpfe europäischer Könige.', tempo=2.5),
 leiste('Die Heimfahrt: Lege alles in die richtige Reihenfolge.',
  ['Das Gold an Bord bringen', 'Die drei Meuterer zurücklassen', 'Den Anker lichten', 'Ein Hafen in Spanisch-Amerika', 'Silver entwischt mit einem Geldsack',
   'Neue Seeleute an Bord', 'Ankunft in Bristol'], ['Zurück zur Skelettinsel'], '† Erst laden, dann ablegen. Silver verschwindet im fremden Hafen.', schluss='Bristol')])

# Tippflächen nach dem echten Bild s6_07 (Gemini, 14.12.2026)
tippflaechen(T[7],
  [('Der zerbrochene Pickenschaft', (44, 85.1, 63.4, 93.5), (63.4, 85.1, 79, 88.9)), ('Bretter zerschlagener Kisten', [(4, 84, 40, 95.5), (37, 78.5, 54, 84.5)]), ('Das Brett mit „Walroß“', (64, 76.5, 96, 85)), ('Gras auf dem Grund', (20, 75, 36.9, 82.5), (54.1, 75, 62, 82.5)), ('Die eingesunkenen Ränder', (0, 65, 72, 75)), ('Die doppelte Guinee', (63.5, 89, 71.5, 93))],
  [('die Wurzeln der Fichte', (78, 42, 97, 56)), ('ein Spaten der Piraten', (74, 58, 92, 72))])
