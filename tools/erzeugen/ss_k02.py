# Silbersee Kapitel 2 „Die Tramps“: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(sternzeit=50, schritte=[stroemung('Harvesters oder Tramps? Wische jede Karte in ihr Fach – oder tippe das Fach an.',
  [('harv', 'Harvesters', '🌾'), ('tramp', 'Tramps', '⚠')],
  [('Nahmen Arbeit, wo sie sie fanden', 'harv'), ('Halfen auf Farmen bei der Ernte', 'harv'), ('Arbeiteten auch für wenig Lohn', 'harv'),
   ('Bildeten Banden bis zu dreihundert Mann', 'tramp'), ('Überfielen Farmen und kleine Städte', 'tramp'), ('Bemächtigten sich sogar der Eisenbahnzüge', 'tramp'),
   ('Gegen sie musste manchmal die Miliz anrücken', 'tramp'), ('Ihre Anführer flohen vor dem Gesetz', 'tramp')],
  '† Wer arbeitet, ist ein Harvester. Wer raubt, ist ein Tramp.', tempo=4)])
T[2] = dict(schritte=[brett('Tante Drolls Kleidung und der Junge: Lege jede Karte auf ihre Tafel.',
  [('kopf', 'Kopfbedeckung'), ('rock', 'Rock'), ('aermel', 'Ärmel'), ('junge', 'Der Junge')],
  [('Fünf verschieden geformte Lederstücke', 'kopf'), ('Oben wie ein umgestülpter Napf, dazu Schirm und zwei Ohrenklappen', 'kopf'),
   ('Lauter lederne Flicken, verschieden alt', 'rock'), ('Riemen statt Knöpfe', 'rock'), ('Hinten aufgeschnitten und um die Beine gebunden wie eine Pumphose', 'rock'),
   ('Vorn zugenäht, die Hände kommen aus zwei Löchern', 'aermel'), ('Hängen herab wie zwei Ledertaschen', 'aermel'),
   ('Blond und starkknochig', 'junge'), ('Hut, Jagdhemd, Hose, Strümpfe und Schuhe aus Leder', 'junge')],
  '† Von oben nach unten: Kopf, Rock, Ärmel – und zuletzt der Junge daneben.', art=St)])
T[3] = dict(schritte=[
 leiste('Drolls Fragen an den Cornel: Lege sie in die richtige Reihenfolge.',
  ['Haben wir uns schon gesehen?', 'Wart Ihr schon am Missouri?', 'Auch nicht in Fort Sully?', 'Darf ich Euren Namen erfahren?', '»Behaltet Euren Namen für Euch, ich mag ihn nicht haben.«'], [],
  '† Erst die allgemeine Frage, dann die Orte, dann der Name – und zuletzt Drolls Spott.'),
 wahl('Droll begrüßt die beiden Bären. In welcher Sprache?', 'Spanisch', ['Englisch', 'Deutsch'], '† Die Tonkawa verstehen sie besser als Englisch.')])
T[4] = dict(schritte=[brett('Der Heizer hat gehört: Butlers Geld steckt in einem Messer, Tom hat das Geld seiner Leute, Droll zahlt in Gold. Um wen geht es?',
  [('butler', 'Butler'), ('tom', 'Tom'), ('droll', 'Droll')],
  [('Ingenieur, Vater des geretteten Mädchens', 'butler'), ('Bringt seinem Bruder in Kansas das Geld für Vieh und Getreide', 'butler'), ('Neuntausend Dollar in Papier', 'butler'),
   ('Im hohlen Griff eines alten Bowiemessers', 'butler'), ('Hat Geld für seine Rafters', 'tom'), ('Seine Leute fällen Bäume am Black-bear-Fluss', 'tom'),
   ('Will lange in den Bergen bleiben und Blockhäuser bauen', 'butler'), ('Hat eine Menge Nuggets bei sich', 'droll'), ('Reist mit dem Jungen Fred', 'droll')],
  '† Das Messer gehört zu Butler, die Rafters zu Tom, die Nuggets und Fred zu Droll.', art=St)])
T[5] = dict(schritte=[leiste('Der Plan des Cornel: Lege die Schritte in die richtige Reihenfolge.',
  ['Im Kielraum unter der Wasserlinie bohren', 'Heimlich das Messer aus Kabine eins holen', 'Das Schiff zieht Wasser', 'Der Kapitän muss ans Ufer',
   'An Land verschwinden', 'Pferde besorgen und zum Black-bear-Fluss, um Tom das Geld abzunehmen', 'Später die Eisenbahnkasse'], [],
  '† Erst das Leck, dann der Diebstahl, dann die Flucht – und danach die nächsten Raubzüge.')])
T[6] = dict(schritte=[ue('Butler will dem kleinen Bären danken. Berate ihn wie Old Firehand.', 'Butler', [
  ('Ich biete ihm Geld an.', 'Nein, das wäre eine Beleidigung.', ['Ja, recht viel Geld.', 'Gebt ihm Schnaps.'], 'Was ehrt den Jungen dann?'),
  ('Was ehrt den Jungen dann?', 'Waffen, denn nur Männer erhalten Waffen.', ['Ein Spielzeug.', 'Gar nichts, er ist ein Indianer.'], 'Und meine Tochter?'),
  ('Und was schenkt meine Tochter?', 'Ein persönliches Andenken.', ['Geld aus ihrer Börse.', 'Nichts, das tut ein Mädchen nicht.'], 'Butler ist einverstanden.')],
  '† Geld beleidigt, Waffen ehren den Mann, ein Andenken kommt von Herzen.', feste='Old Firehand: freundlich')])
T[7] = dict(sternzeit=30, schritte=[suchbild('Auf dem dunklen Deck liegt einer mit offenen Augen und wacht. Tippe ihn an.',
  [('Die Augen des alten Bären', 38, 76, 6)],
  [('Laterne am Heck', 43, 11, 5), ('Laterne am Bug', 83, 37, 5), ('Der Ausguck an der Reling', 29, 33, 6), ('Der Offizier', 60, 50, 7)],
  '† Nicht die Laternen und nicht die Männer, die stehen: Gesucht ist einer, der wach liegt.', fehl='Der wacht nicht.')])
T[8] = dict(schritte=[
 brett('Wer hat das Schiff angebohrt? Lege jede Spur auf ihre Tafel.',
  [('leck', 'Das Leck'), ('dieb', 'Der Diebstahl'), ('flucht', 'Die Flucht')],
  [('Der Bohrer lag im Zwischendeck statt im Werkzeugkasten', 'leck'), ('Seine Spitze war an den Schiffsplatten umgebogen', 'leck'),
   ('Das Gazefenster von Kabine eins war zerschnitten', 'dieb'), ('Das Messer mit neuntausend Dollar fehlte, Uhr und Börse nicht', 'dieb'), ('Der alte Bär hatte einen Schleicher gesehen', 'dieb'),
   ('Der Heizer hatte mit dem Cornel getrunken und im Salon Fenster geputzt', 'leck'), ('Die Tramps waren zuerst an Land', 'flucht'), ('Ein großes Boot war hinten losgeschnitten', 'flucht')],
  '† Bohrer und Heizer gehören zum Leck, Fenster und Messer zum Diebstahl, das Boot zur Flucht.', art=St),
 wahl('Wer ist der Täter?', 'Der Cornel', ['Der Heizer', 'Ein Matrose'], '† Der Heizer hat nur geholfen. »Fragt den Heizer!«, ruft der alte Bär.'),
 wahl('Die Tramps wollen auch Toms Geld. Wer nimmt bei Tagesanbruch die Fährte auf?', 'Old Firehand, Tom, Droll und Fred', ['Der Kapitän und Butler', 'Nur die beiden Bären'], '† Die beiden Tonkawa sind schon voraus; die vier folgen bei Tagesanbruch.')])
tippflaechen(T[7],
  [('Der alte Bär mit offenen Augen', [(27, 72, 55, 88), (50, 78, 88, 92)])],
  [('die Laterne am Heck', (39, 7, 48, 16)), ('die Laterne am Bug', (79, 32, 87, 41)), ('der Ausguck an der Reling', (23, 25, 36, 40)), ('der Offizier', (54, 36, 70, 60)), ('ein Schläfer', (8, 47, 50, 57))])
