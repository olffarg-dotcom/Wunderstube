# Spieldaten Zeitmaschine Kapitel 2 „Ankunft im Jahr 802 701“ (Buchkapitel IV–V). † = ohne Buchgrundlage.
from zm_mech import *
T = {}
T[1] = dict(schritte=[
 leiste('Der Morgen der ersten Fahrt: Lege die Reihenfolge.',
  ['Neue Nickelstange machen lassen', 'Alle Schrauben nachsehen', 'Ein Tropfen Öl auf die Quarzstange', 'In den Sattel setzen', 'Beide Hebel kurz nacheinander drücken', 'Auf die Uhr sehen'],
  [], '† Erst die Maschine fertig machen, dann aufsitzen, dann losfahren.'),
 wahl('Die Uhr hatte eben noch etwa eine Minute nach zehn gezeigt. Jetzt war es fast halb vier. Wie weit war die Maschine gereist?',
  'Etwa fünfeinhalb Stunden in die Zukunft', ['Eine Minute', 'Einen ganzen Tag'], '† Rechne von zehn Uhr bis halb vier.')])
T[2] = dict(schritte=[stroemung('Tag und Nacht im Flug: Wo geschieht es? Lenke jede Karte ins richtige Fach.',
  [('himmel', 'Am Himmel', '☀'), ('erde', 'Auf der Erde', '🌳'), ('maschine', 'An der Maschine', '⚙')], [
  ('Die Sonne hüpft über den Himmel, jede Minute ein Tag', 'himmel'), ('Der Mond spinnt durch seine Viertel', 'himmel'),
  ('Die Sonne wird zu einem Feuerstreif, einem leuchtenden Bogen', 'himmel'),
  ('Bäume wachsen wie Dampfstrahlen, braun, dann grün', 'erde'), ('Große Gebäude steigen auf und schwinden wie Träume', 'erde'),
  ('Weißer Schnee blitzt über die Welt, dann das Grün des Frühlings', 'erde'),
  ('Die Zeiger auf den Zifferblättern rasen', 'maschine'), ('Der Sattel schwankt schwerfällig', 'maschine'), ('Die Maschine brummt', 'maschine')],
  '† Sonne und Mond gehören an den Himmel, Bäume, Häuser und Schnee auf die Erde.', tempo=1)])
T[3] = dict(schritte=[
 suchbild('Im Hagel: Finde die sechs Dinge.', [
  ('die weiße Sphinx', 50, 30, 14), ('die Silberbirke', 78, 32, 7), ('der Bronzesockel mit Grünspan', 50, 52, 9),
  ('Rhododendronbüsche mit violetten Blüten', 20, 58, 7), ('die umgestürzte Zeitmaschine', 45, 78, 9), ('die Hagelwolke', 30, 10, 8)],
  [('ein Weg', 80, 85, 5), ('eine Laterne', 12, 30, 5)], '† Die Sphinx ist riesig – such auch, worauf sie steht und was davor liegt.'),
 wahl('Warum war das Anhalten so gefährlich?', 'Die Maschine konnte sich in etwas hineinquetschen, das im Weg lag',
  ['Die Hebel konnten abbrechen', 'Der Zeitreisende konnte einschlafen'], '† Was geschieht, wenn an derselben Stelle schon etwas steht?')])
T[4] = dict(schritte=[
 blitzbild('Das erste kleine Geschöpf ist kurz zu sehen. Präge dir ein, wie es aussieht.', 'Präge dir das kleine Geschöpf ein.',
  [('kleid', 'Kleidung'), ('kopf', 'Gesicht und Kopf')], [
   ('purpurne Tunika', 'kleid'), ('Ledergürtel um die Hüften', 'kleid'), ('Sandalen oder Schuhe', 'kleid'), ('Beine bis zu den Knien nackt', 'kleid'),
   ('lockiges Haar, kein Bart', 'kopf'), ('merkwürdig kleine Ohren', 'kopf'), ('kleiner, roter Mund und spitzes Kinn', 'kopf'), ('große, milde Augen', 'kopf')],
  [], [4, 4], '† Was es trägt, gehört zur Kleidung – Haar, Ohren, Mund und Augen zum Kopf.'),
 wahl('Was tat der Zeitreisende, als die kleinen Hände nach der Maschine tasteten?', 'Er schraubte die kleinen Hebel ab und steckte sie in die Tasche',
  ['Er setzte sich in den Sattel', 'Er schob die Maschine ins Gebüsch'], '† Ohne Hebel kann niemand mit der Maschine fahren.'),
 leiste('Die erste Verständigung: Erst zeigt er, vom Nahen zum Fernen. Dann antworten die kleinen Leute. Sie schmücken ihn und nehmen ihn mit. Lege die Reihenfolge.',
  ['Er zeigt auf die Maschine und auf sich.', 'Er zeigt auf die Sonne.', 'Ein Geschöpf ahmt den Donner nach.', 'Man hängt ihm eine Blumenkette um.', 'Man führt ihn an der Sphinx vorbei in eine große Halle.'],
  [], '† Erst die Zeichen, dann die Blumen, zuletzt die Halle.')])
# Tippflächen nach dem echten Bild zm02_03_die-weisse-sphinx (Prozent, Rechtecke um die ganzen Gegenstände)
tippflaechen(T[3], [
  ('die weiße Sphinx', (8, 8, 62, 46)), ('die Silberbirke', [(62, 9, 100, 40), (90.5, 40, 98, 55)]),
  ('der Bronzesockel mit Grünspan', [(10, 46, 63, 50.9), (30.1, 50.9, 61.9, 66)]), ('Rhododendronbüsche mit violetten Blüten', [(0, 51, 30, 70), (62, 53, 76, 64)]),
  ('die umgestürzte Zeitmaschine', [(9, 70, 77, 92), (30, 66, 70, 70)]), ('die Hagelwolke', (0, 0, 100, 8))],
  [('ein Weg', (77, 64, 100, 80)), ('eine Laterne', (82, 42, 88.5, 62))])
