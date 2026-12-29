# Spieldaten Zeitmaschine Kapitel 1 „Der Abend beim Zeitreisenden“ (Buchkapitel I–III). † = ohne Buchgrundlage.
from zm_mech import *
T = {}
T[1] = dict(schritte=[ue('Antworte den Gästen wie der Zeitreisende.', 'Die Gäste', [
  ('Filby: »Natürlich kann ein fester Körper existieren.«', '»Kann ein Würfel existieren, der überhaupt keine Zeit dauert?«',
   ['Das verstehen Sie ohnehin nicht.', 'Da haben Sie recht, Filby.'], '† Filby wird nachdenklich.'),
  ('Der Arzt: »Warum können wir uns nicht in der Zeit umherbewegen wie im Raum?«', '»Sind Sie so sicher, dass wir uns im Raum frei bewegen können? Auf und ab beschränkt uns die Schwerkraft.«',
   ['Das weiß niemand.', 'Fragen Sie lieber den Psychologen.'], '† Der Arzt hat noch einen Einwand.'),
  ('Der Arzt: »Es gibt Ballons.«', '»Aber vor den Ballons hatte der Mensch keine Freiheit, sich nach oben zu bewegen.«',
   ['Ballons sind Unsinn.', 'Gut, dann fliegen wir eben alle Ballon.'], '† Nun meldet sich der Psychologe.'),
  ('Der Psychologe: »Sie können sich nicht in der Zeit hin und her bewegen.«', '»Wenn ich mich eines Ereignisses sehr lebhaft erinnere, springe ich für einen Moment dahin zurück.«',
   ['Doch, ich kann es, und damit basta.', 'Sie haben recht, es geht nicht.'], '† Die Gäste horchen auf.')],
  '† Antworte mit einer Frage oder einem Beispiel – nie grob und nie ausweichend.', anzeige='Zweifel der Gäste†', stufen=('zweifelnd†', 'nachdenklich†', 'neugierig†'))])
T[2] = dict(schritte=[
 abfolge('Wie das Modell verschwand: Merke dir die Reihenfolge.',
  ['Ein kleiner achteckiger Tisch vors Feuer', 'Das Modell auf den Tisch', 'Die kleine Lampe scheint voll auf das Modell', 'Die Gäste prüfen Tisch und Modell',
   'Der Finger des Psychologen am Hebel', 'Ein Windhauch, die Lampe flackert', 'Eine Kerze auf dem Kaminsims erlischt', 'Ein Wirbel aus Messing und Elfenbein – der Tisch ist leer'],
  [3, 6, 8], '† Erst wird alles aufgestellt und geprüft, dann kommt der Hebel, zuletzt der Wirbel.'),
 wahl('Wer schickte das Modell auf seine Reise?', 'Der Psychologe', ['Der Zeitreisende', 'Filby'],
  '† Der Zeitreisende führte nur den Finger eines anderen an den Hebel.')])
T[3] = dict(schritte=[
 brett('Wohin ist das Modell gereist? Ordne: Was spricht dagegen, und wie erklären es der Zeitreisende und der Psychologe?', [('ein', 'Einwand'), ('erk', 'Erklärung')], [
  ('Wäre es in die Zukunft gereist, stünde es noch hier, weil es diese Zeit hätte durchwandern müssen.', 'ein'),
  ('Wäre es in die Vergangenheit gereist, hätten wir es letzten Donnerstag sehen müssen.', 'ein'),
  ('… und schon, als wir ins Zimmer kamen.', 'ein'),
  ('Wir sehen auch die Speiche eines wirbelnden Rades nicht.', 'erk'),
  ('… und keine Kugel, die durch die Luft fliegt.', 'erk'),
  ('Das Modell reist fünfzig- oder hundertmal so schnell durch die Zeit wie wir.', 'erk'),
  ('Darum ist sein Eindruck auch nur ein Fünfzigstel oder Hundertstel so stark.', 'erk'),
  ('Eine Wahrnehmung unter der Schwelle.', 'erk')],
  '† Die Gäste fragen „Wo ist es dann?“ – der Psychologe vergleicht mit Dingen, die zu schnell sind, um sie zu sehen.', art=St),
 suchbild('Im Laboratorium: Finde die sechs Dinge.', [
  ('die große Maschine', 50, 55, 14), ('Teile aus Nickel', 36, 48, 5), ('Teile aus Elfenbein', 62, 50, 5),
  ('gewundene Kristallstangen', 22, 70, 6), ('Zeichnungen', 78, 72, 6), ('die hochgehaltene Lampe', 70, 20, 6)],
  [('Pfeife', 12, 40, 5), ('Weinglas', 88, 40, 5)], '† Sieh auf die Werkbank und auf die Hand mit der Lampe.')])
T[4] = dict(schritte=[
 blitzbild('Der Zeitreisende steht kurz in der Tür. Präge dir ein, wie er aussieht.', 'Präge dir den Heimkehrer ein.',
  [('kopf', 'Kopf'), ('kleid', 'Kleidung'), ('gang', 'Gang und Füße')], [
   ('Haar wirr und grauer', 'kopf'), ('gespenstisch bleiches Gesicht', 'kopf'), ('ein halb verheilter Schnitt am Kinn', 'kopf'),
   ('Rock staubig und schmutzig', 'kleid'), ('Ärmel grün beschmiert', 'kleid'),
   ('hinkt wie ein fußwunder Wanderer', 'gang'), ('keine Schuhe, nur zerrissene Socken', 'gang')],
  ['ein neuer Hut†'], [3, 5], '† Kopf, Kleidung, Füße: Alles an ihm ist mitgenommen – nichts ist neu.'),
 leiste('Was tat der Zeitreisende nach seinem Eintritt? Er brachte kein Wort heraus und musste erst trinken. Zum Essen kam er sauber zurück. Lege die Reihenfolge.',
  ['Er zeigt stumm auf den Wein.', 'Er trinkt ein Glas Sekt.', 'Er geht sich waschen und umziehen.', 'Er isst Hammelbraten mit dem Hunger eines Landstreichers.', 'Er führt alle ins Rauchzimmer.'],
  [], '† Erst trinken, dann waschen, dann essen – erzählt wird erst danach.'),
 wahl('Was verlangte er, bevor er erzählte?', 'Dass niemand ihn unterbricht', ['Dass niemand darüber schreibt', 'Dass alle bis zum Morgen bleiben'],
  '† Er war müde und wollte die Geschichte in einem Zug erzählen.')])
# Tippflächen nach dem echten Bild zm01_03_das-laboratorium (Prozent, Rechtecke um die ganzen Gegenstände)
tippflaechen(T[3], [
  ('die große Maschine', [(53, 52.1, 74, 61.9), (24, 58.6, 52.9, 66.7), (5, 72.3, 95, 94)]), ('Teile aus Nickel', (69, 62, 90, 66), (9, 64.5, 23.9, 72.2), (24, 66.8, 37, 72.2)), ('Teile aus Elfenbein', [(59, 64.3, 68.9, 69.5), (42.5, 66.8, 51, 70.4), (58, 47.6, 61.2, 51.8)]),
  ('gewundene Kristallstangen', [(69, 30, 87, 42.9), (48, 41.8, 68.9, 46)]), ('Zeichnungen', [(70.1, 43, 86.4, 52), (61.4, 46.1, 70.1, 50)]), ('die hochgehaltene Lampe', (56, 19, 67, 35))],
  [('Pfeife', (86.5, 47.1, 98.5, 50)), ('Weinglas', (91.1, 38.5, 97.5, 47))])
