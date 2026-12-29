# Spieldaten Zeitmaschine Kapitel 6 „Der grüne Porzellanpalast“ (Buchkapitel XI–XII). † = ohne Buchgrundlage.
from zm_mech import *
T = {}
T[1] = dict(schritte=[
 suchbild('In der Galerie: Finde die sechs Dinge.', [
  ('das Skelett eines Riesenfaultiers', 25, 45, 10), ('sein Schädel im Staub', 30, 72, 5), ('das Skelett eines Brontosaurus', 65, 30, 14),
  ('ein schräger Glaskasten', 80, 65, 7), ('Rohrfäden mit Fossilien', 55, 60, 6), ('Weena mit einem versteinerten Seeigel', 45, 82, 7)],
  [('ein Stuhl', 12, 80, 5), ('ein Bild an der Wand', 88, 18, 5)], '† Die beiden Skelette sind groß – such auch, was im Staub liegt und was Weena in der Hand hält.'),
 wahl('Die Eloi wussten nichts mehr vom Lesen. Konnte Weena ihm die Inschrift an der Fassade vorlesen?', 'Nein, der bloße Gedanke an Schrift war ihr noch nie in den Kopf gekommen',
  ['Ja, aber nur die Hälfte', 'Ja, sie las sie laut vor'], '† Die Eloi hatten keine Bücher und keine Schrift mehr.')])
T[2] = dict(schritte=[
 brett('Die Galerie ins Dunkel: Was ist ein Warnzeichen?', [('warn', 'Warnzeichen'), ('ruhig', 'Kein Grund zur Sorge')], [
  ('Der Boden senkt sich in die Tiefe', 'warn'), ('Oben dringt nur noch eine schmale Linie Tageslicht herein', 'warn'),
  ('Der Staub ist weniger dick und uneben', 'warn'), ('Kleine, schmale Fußspuren im Staub', 'warn'), ('Ein sonderbares Klappern in der Ferne', 'warn'),
  ('Geräusche wie unten im Brunnen', 'warn'), ('Weiße Kugeln hängen von der Decke, früher Lampen', 'ruhig'), ('Die Maschinen sind alt und abgenagt', 'ruhig')],
  '† Alles, was auf Dunkel und auf Morlocken deutet, ist ein Warnzeichen.', art=St),
 wahl('Er brauchte eine Waffe gegen die Morlocken. Was machte er sich aus einer der Maschinen?', 'Er brach einen langen Hebel heraus, als Eisenstange',
  ['Er baute einen Wagen', 'Er nahm ein Zahnrad mit'], '† Er brauchte eine Waffe.')])
T[3] = dict(schritte=[
 stroemung('Fundstücke im Palast: Was ist brauchbar? Lenke jede Karte ins richtige Fach.',
  [('gut', 'Brauchbar', '✓'), ('schlecht', 'Unbrauchbar', '✗')], [
  ('Eine Schachtel Streichhölzer aus einem luftdichten Kasten, nicht einmal feucht', 'gut'), ('Kampfer in einer versiegelten Flasche', 'gut'),
  ('Die Eisenstange', 'gut'), ('Ein Schwefelblock, aber kein Salpeter für Pulver', 'schlecht'), ('Bücher, zu braunen Fetzen zerfallen', 'schlecht'),
  ('Flinten und Pistolen, aber Pulver und Patronen zu Staub zerfallen', 'schlecht'), ('Zwei Dynamitpatronen – nur Modelle', 'schlecht'),
  ('Verschrumpfte ausgestopfte Tiere', 'schlecht'), ('Eine lange Reihe von Götterbildern aus aller Welt', 'schlecht')],
  '† Brauchbar ist nur, was Feuer macht oder als Waffe taugt – und noch heil ist.', tempo=2),
 wahl('Wohin schrieb der Zeitreisende seinen Namen?', 'Auf die Nase eines südamerikanischen Ungeheuers aus Fettstein',
  ['An die Fassade', 'In den Staub vor der Sphinx'], '† Es stand in der langen Reihe der Götterbilder.')])
A4 = 'Das erste Feuer: Entscheide wie der Zeitreisende.'
T[4] = dict(schritte=[
 wahl('Warum ist in einem Land wie England Feuer so selten, wenn kein Mensch es macht?',
  'Die Sonne ist kaum stark genug, der Blitz versengt meist nur, und faules Laub glimmt selten zur Flamme', ['Es regnet jeden Tag', 'Es gibt kein Holz'],
  '† Er überlegt, was ohne Menschen ein Feuer entzünden könnte.', aufgabe=A4),
 wahl('Was wollte Weena tun, als sie die Flammen sah?', 'Hinlaufen und damit spielen', ['Weglaufen', 'Wasser holen'],
  '† Feuer war für sie etwas ganz Neues.', aufgabe=A4),
 wahl('Was sah der Zeitreisende, als er sich im Wald umdrehte?', 'Die Glut hatte die Büsche erfasst, und eine krumme Feuerlinie kroch den Hügel hinauf',
  ['Das Feuer war ausgegangen', 'Drei Morlocken löschten es'], '† Das trockene Laub brannte weiter.', aufgabe=A4)])
T[5] = dict(schritte=[
 abfolge('Die Nacht im Wald: Merke dir die Reihenfolge.',
  ['Streichholz – die Morlocken fliehen', 'Kampfer anzünden, Weena aufheben', 'Die Richtung ist verloren', 'Ein Feuer aus grünem Holz und trockenen Zweigen',
   'Im Rauch einnicken', 'Das Feuer ist aus, die Schachtel gestohlen', 'Er wehrt sich mit der Eisenstange und kommt frei'],
  [3, 5, 7], '† Erst Licht und Flucht, dann das zweite Feuer, dann der Schlaf – und das böse Erwachen.'),
 wahl('Warum flohen die Morlocken plötzlich alle in eine Richtung?', 'Hinter ihm brannte der Wald – sein erstes Feuer war ihm gefolgt',
  ['Der Morgen kam', 'Weena rief sie zurück'], '† Denk an die Feuerlinie, die den Hügel hinaufkroch.'),
 kurs('Vor den Flammen her: Lauf zur offenen Lichtung mit dem kleinen Hügel. Rechts kriecht das Feuer schnell vor – weich nach links aus.', 6, 9,
  [(3, 8, 'Im Wald'), (0, 4, 'Nach links ausweichen'), (3, 0, 'Lichtung mit kleinem Hügel')],
  [(4, 8, 'F', 'Feuer'), (5, 8, 'F', 'Feuer'), (4, 7, 'F', 'Feuer'), (5, 7, 'F', 'Feuer'), (3, 6, 'F', 'Feuer'), (4, 6, 'F', 'Feuer'), (2, 5, 'F', 'Feuer'),
   (3, 5, 'F', 'Feuer'), (2, 4, 'F', 'Feuer'), (1, 6, 'B', 'Dichte Bäume†'), (1, 2, 'B', 'Dichte Bäume†'), (2, 2, 'B', 'Dichte Bäume†'),
   (4, 3, 'F', 'Feuer'), (5, 3, 'F', 'Feuer'), (5, 1, 'F', 'Feuer')],
  2, '† Halte dich ganz links, bis die Flammen hinter dir liegen, dann geh zum Hügel.', '† Wald frei gezeichnet')])
# Tippflächen nach dem echten Bild zm06_01_das-museum
tippflaechen(T[1], [
  ('das Skelett eines Riesenfaultiers', [(0, 44, 55, 83), (38, 39, 55, 44)]), ('sein Schädel im Staub', (23, 83, 44, 93)),
  ('das Skelett eines Brontosaurus', [(43, 13, 85, 39), (56, 39, 85, 50), (56, 50, 74, 56)]), ('ein schräger Glaskasten', (82, 61, 100, 80)),
  ('Rohrfäden mit Fossilien', (91, 37, 100, 59)), ('Weena mit einem versteinerten Seeigel', (66, 64, 80, 92))],
  [('ein Stuhl', (77, 53, 88, 61)), ('ein Bild an der Wand', (17, 32, 26, 44))])
