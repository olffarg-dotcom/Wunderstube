# Spieldaten Zeitmaschine Kapitel 3 „Die verschwundene Maschine“ (Buchkapitel VI–VII). † = ohne Buchgrundlage.
from zm_mech import *
T = {}
T[1] = dict(schritte=[
 zuordnen('Was er sah – was er daraus schloss: Lege jeden Schluss zu seiner Beobachtung.', [
  ('Keine kleinen Häuser mehr, nur Paläste', '»Kommunismus«'),
  ('Alle tragen die gleichen Kleider und haben die gleichen weichen Gesichter', 'Männer und Frauen sind kaum zu unterscheiden'),
  ('Keine Hecken, kein Zeichen von Eigentum, kein Ackerbau', 'Die ganze Erde ist ein Garten'),
  ('Keine Mücken, kein Unkraut', 'Die Natur ist besiegt'),
  ('Keine Kranken zu sehen', 'Die Krankheiten sind ausgetilgt'),
  ('Kein Laden, keine Annonce, kein Handel', 'Kein Kampf ums Dasein mehr')],
  '† Jeder Schluss nimmt ein Wort der Beobachtung auf: Kranke – Krankheiten, Unkraut – Natur, Hecken – Garten.'),
 wahl('Welches Jahr zeigten die Zifferblätter der Maschine?', '802 701', ['8027', '80 270'],
  '† Achthundertundzweitausend siebenhundertundeins.')])
T[2] = dict(schritte=[
 leiste('Die Erklärung des Zeitreisenden: Lege die Gedanken in die richtige Reihenfolge.',
  ['Kraft ist das Ergebnis der Not.', 'Die Menschheit war stark, tatkräftig und klug.', 'Sie besiegte die Natur und machte das Leben sicher.',
   'In der Sicherheit wird Tatkraft zur Schwäche.', 'Die Energie wendet sich zur Kunst.', 'Dann kommen Mattheit und Verfall.'],
  [], '† Von der Not über die Sicherheit bis zum Verfall – wie ein Sonnenuntergang.'),
 wahl('Was hatten die kleinen Leute von der Kunst noch übrig?', 'Sie schmückten sich mit Blumen, tanzten und sangen im Sonnenschein',
  ['Sie bauten neue Paläste', 'Sie schrieben Bücher'], '† Die Paläste waren alt und verfallen, Bücher sah er nicht.')])
T[3] = dict(schritte=[
 kurs('Im Mondlicht: Lauf den Hang hinunter zum Rasen an der Sphinx. Dunkle Büsche, Trümmer und der Abhang versperren den Weg.', 6, 8,
  [(1, 0, 'Hügel'), (4, 3, 'Lichtung†'), (3, 7, 'Rasen an der Sphinx')],
  [(0, 2, 'B', 'Dunkle Büsche'), (1, 2, 'B', 'Dunkle Büsche'), (2, 2, 'B', 'Dunkle Büsche'), (3, 1, 'T', 'Trümmer'), (5, 1, 'T', 'Trümmer'),
   (2, 4, 'A', 'Abhang'), (3, 4, 'A', 'Abhang'), (4, 5, 'A', 'Abhang'), (5, 5, 'A', 'Abhang'), (1, 5, 'B', 'Dunkle Büsche'), (2, 6, 'T', 'Trümmer')],
  3, '† Erst rechts an den Büschen vorbei, dann links um den Abhang herum.', '† Hang frei gezeichnet'),
 wahl('Konnte jemand mit der Maschine in eine andere Zeit gefahren sein?', 'Nein, die Hebel steckten in seiner Tasche',
  ['Ja, mit einem anderen Hebel', 'Ja, aus Versehen'], '† Denk daran, was er nach der Ankunft mit den Hebeln gemacht hatte.')])
T[4] = dict(schritte=[
 brett('Spuren am Sockel: Wo hat er was entdeckt?', [('boden', 'Am Boden'), ('sockel', 'Am Sockel der Sphinx')], [
  ('Der Boden ist aufgerissen, zwischen Sockel und den Stellen, wo er mit der Maschine rang', 'boden'),
  ('Zeichen, dass etwas fortgeschleppt wurde', 'boden'), ('Schmale Fußspuren wie von einem Faultier', 'boden'),
  ('Der Sockel ist aus Bronze', 'sockel'), ('Tiefe, eingefasste Felder auf beiden Seiten', 'sockel'), ('Klingt hohl, wenn man klopft', 'sockel'),
  ('Die Felder hängen nicht mit dem Rahmen zusammen', 'sockel'), ('Keine Griffe und keine Schlüssellöcher', 'sockel')],
  '† Spuren und Fußabdrücke liegen im Gras, Bronze und Felder gehören zum Sockel.', art=St),
 wahl('Wo war die Zeitmaschine?', 'Im hohlen Sockel der Sphinx', ['Im Fluss', 'In der großen Halle'], '† Der Sockel klang hohl, und die Schleifspur führte dorthin.')])
T[5] = dict(schritte=[
 wahl('Wie sahen die kleinen Leute aus, als er auf den Sockel zeigte?', 'Wie jemand, dem man eine grobe, ungehörige Geste gemacht hat',
  ['Wie jemand, der lachen muss', 'Wie jemand, der nichts versteht'], '† Sie wandten sich ab – als hätte er etwas Unanständiges getan.'),
 ue('Mahne dich selbst zur Geduld – antworte wie der Zeitreisende.', 'Der Zeitreisende selbst†', [
  ('»Hämmere weiter, bis die Tür bricht!«', '»Wenn sie dir deine Maschine wegnehmen wollen, so nützt es wenig, wenn du ihnen die Bronzepaneele ruinierst.«',
   ['Ich schlage alles kurz und klein!', 'Ich packe einen der Kleinen und zwinge ihn, mir zu helfen.'], '† Er lässt den Stein sinken.'),
  ('»Setz dich davor und warte!«', '»Tritt dieser Welt entgegen. Lerne ihre Wege, beobachte sie.«',
   ['Ich bleibe hier sitzen, bis ich verhungere.', 'Ich gebe auf und lege mich schlafen.'], '† Er steht auf.'),
  ('»Rate schnell, was das alles bedeutet!«', '»Hüte dich vor zu übereiltem Erraten ihres Sinns.«',
   ['Die Kleinen sind schuld, das ist doch klar!', 'Es ist alles ein böser Traum.'], '† Er wird ruhiger.'),
  ('»Es ist hoffnungslos!«', '»Schließlich wirst du zu allem den Schlüssel finden.«',
   ['Ja, ich bin für immer verloren.', 'Dann sollen die Kleinen eben dafür büßen.'], '† Am Morgen hat er neuen Mut.')],
  '† Keine Gewalt, kein Aufgeben: beobachten, nicht raten, und den Schlüssel suchen.', anzeige='Mut†', stufen=('verzweifelt†', 'gefasst†', 'geduldig†')),
 wahl('Wie sprachen die kleinen Leute?', 'In Sätzen aus meist nur zwei Wörtern', ['In langen, schönen Reden', 'Gar nicht'],
  '† Ihre Sprache war sehr einfach.')])
