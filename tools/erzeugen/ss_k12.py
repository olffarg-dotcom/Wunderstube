# Silbersee Kapitel 12: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[ue('Gäste, nicht Gefangene: Wehre dich wie Old Shatterhand.', 'Der große Wolf', [
  ('(Die Frauen tanzen um euch wie um Gefangene.)', '»Sind wir gezwungen worden, mit euch zu reiten, oder haben wir es freiwillig getan?«', ['»Bitte, schont uns!«', '»Dann fliehen wir!«'], '† (Alle hören zu.)'),
  ('† Erinnere den großen Wolf an sein Versprechen.', '»Ich habe mit dem großen Wolf die Pfeife der Beratung geraucht.«', ['»Bitte, schont uns!«', '»Wir fliehen bei Nacht!«'], '»Der Häuptling achtet das Calumet der Beratung und weiß, was er versprochen hat.«'),
  ('»Bis zum Morgen sollt ihr in dem Zelt bleiben, das ich euch anweise. Ist Old Shatterhand einverstanden?«', '»Ja. Doch verlange ich, dass unsere Pferde in der Nähe unseres Zeltes bleiben.«', ['»Ja. Behaltet unsere Pferde.«', '»Nein, bindet uns lieber.«'], '»Auch das will ich erlauben.«')],
  '† Old Shatterhand bittet nicht. Er erinnert an die Pfeife der Beratung und verlangt, dass sie geachtet wird.', stufen=('ablehnend†', 'zögernd†', 'einverstanden†'))])
T[2] = dict(schritte=[abfolge('Elkbraten à la Moritzburg: Merke dir Franks Kochkunst.',
  ['Die Pfanne ans Feuer tragen', 'Das Feuer gerät in die Pfanne', 'Holzasche darüber, „denn Holzkohle ersetzt das Salz“', 'Die Asche an der Zeltwand abreiben',
   'Hineinbeißen: »Das schnorpst und prasselt wie gebratene Scheuerbürste!«', 'Ein paar noch essbare Stücke heraussuchen'], [3, 6],
  '† Erst brennt es, dann kommt Asche drauf – und am Ende bleibt wenig übrig.')])
T[3] = dict(schritte=[brett('Vier Gegner: Lege jede Karte zu dem, der kämpfen muss.',
  [('davy', 'Davy'), ('jemmy', 'Jemmy'), ('frank', 'Hobble-Frank'), ('os', 'Old Shatterhand')],
  [('Der „rote Fisch“, der beste Schwimmer', 'davy'), ('Um die Wette schwimmen', 'davy'), ('Der „große Fuß“, breit wie ein Fels', 'jemmy'), ('Rücken an Rücken gebunden ringen', 'jemmy'),
   ('Der „springende Hirsch“ mit Siebenmeilenbeinen', 'frank'), ('Um die Wette laufen', 'frank'), ('Der große Wolf selbst', 'os'), ('Mit Messer und Tomahawk, beide an einen Pfahl gebunden', 'os')],
  '† Jeder bekommt den Gegner, der ihm am meisten überlegen scheint.', art=St)])
see = [(x, y, 'E', 'Eingebogen – Weg abgekürzt') for x in (2, 3, 4) for y in (2, 3, 4, 5)]
T[4] = dict(schritte=[kurs('Mit der Strömung: Führe Davy rechts herum um den See, mit der Strömung. Halte eine Manneslänge Abstand vom Ufer – wer einbiegt, verliert.', 7, 8,
  [(3, 7, 'Start'), (6, 4, 'Rechtes Ufer – mit der Strömung'), (3, 0, 'Abflussstelle – drei kräftige Züge'), (0, 4, 'Linkes Ufer'), (2, 7, 'Ziel')],
  see + [(1, 1, 'G', 'Gegenströmung'), (5, 6, 'G', 'Gegenströmung')], 2,
  '† Rechts herum geht es mit der Strömung. Bleib außen herum, nicht durch die Mitte.', '† See frei gezeichnet')])
T[5] = dict(schritte=[
 wahl('Der große Fuß schiebt plötzlich den Fuß nach hinten, um Jemmy ein Bein zu stellen. Was tut Jemmy?', 'Er tritt kräftig gegen das andere, feststehende Bein.', ['Er springt hoch.', 'Er lässt sich fallen.'], '† Wer auf einem Bein steht, steht schlecht.', aufgabe='Rücken an Rücken: Kämpfe wie Jemmy.'),
 wahl('Der große Fuß tritt wütend nach hinten. Was tut Jemmy?', 'Er bleibt ruhig stehen – seine dicken Waden halten das aus.', ['Er tritt zurück.', 'Er ruft um Hilfe.'], '† Frank hat es vorhergesagt: »Das schadet dir gar nichts.«', aufgabe='Rücken an Rücken: Kämpfe wie Jemmy.'),
 wahl('Der große Fuß zieht am Lasso und dreht sich halb um. Was tut Jemmy?', 'Er bückt sich blitzschnell, reißt ihn empor und zieht die Schleife auf.', ['Er dreht sich mit.', 'Er hält das Lasso fest.'], '† Wer unten liegt, ist besiegt.', aufgabe='Rücken an Rücken: Kämpfe wie Jemmy.')])
T[6] = dict(schritte=[abfolge('Nach jener Fichte: Merke dir Franks Lauf.',
  ['Frank läuft nicht zur Buche, sondern auf die Fichte zu', 'Die Utahs lachen, weil er sich verlaufen hat', 'Der springende Hirsch ist an der Buche und läuft einmal herum',
   'Frank ruft ihm zu: »Intsch ovomb!«', 'Der Hirsch glaubt, er habe sich geirrt, und rennt zur Fichte', 'Frank kehrt um, läuft fünfmal um die Buche und gemütlich zurück'], [3, 6],
  '† Frank läuft absichtlich falsch – und lockt den Hirsch mit.')])
T[7] = dict(schritte=[
 brett('Old Shatterhands Vorbereitungen: Lege jede Karte zu ihrem Zweck.',
  [('ruecken', 'Niemand kann ihnen in den Rücken fallen'), ('flucht', 'Bereit zur Flucht'), ('sicher', 'Der Häuptling verliert die Sicherheit')],
  [('Alle Krieger bringen ihre Waffen in die Zelte', 'ruecken'), ('Frank schiebt die Gewehre unter der hinteren Zeltwand hinaus', 'flucht'),
   ('Die Pferde stehen beim Zelt', 'flucht'), ('Er hebt einen noch schwereren Stein über den Kopf', 'sicher')],
  '† Waffen weg, Gewehre und Pferde bereit, und eine Probe der Kraft.', art=St),
 wahl('Man gibt Old Shatterhand einen Tomahawk. Was tut er?', 'Er wirft ihn weg – er wäre beim ersten Hieb zersprungen. Er kämpft nur mit dem Messer.', ['Er behält den Tomahawk.', 'Er verlangt einen anderen.'], '† Der Tomahawk war absichtlich schlecht.'),
 wahl('Old Shatterhand sitzt ruhig, Minute um Minute. Warum?', 'Eine Kriegslist, die den Häuptling zur Unvorsichtigkeit reizt.', ['Er ist müde.', 'Er hat Angst.'], '† Der Häuptling hält es für Geringschätzung.')])
