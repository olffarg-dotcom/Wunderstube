# Schatzinsel Teil I „Der alte Freibeuter“ (Buchkapitel 1–6): Spieldaten je Level. Texte stehen im Drehbuch.
from si_mech import *

T = {}
T[1] = dict(sternzeit=50, schritte=[stroemung('Was weißt du über den Kaptein? Wische jede Karte in ihr Fach – oder tippe das Fach an.',
  [('aussehen', 'Aussehen', '👁'), ('gewohnheit', 'Gewohnheiten', '⚓'), ('jim', 'Was er von Jim will', '🪙')],
  [('Teeriger Zopf über dem Rock', 'aussehen'), ('Schmutzig-weiße Säbelnarbe auf der Wange', 'aussehen'), ('Blauer Rock, bald nur noch aus Flicken', 'aussehen'),
   ('Schaut durchs Messingfernrohr über die See', 'gewohnheit'), ('Fragt jeden Tag nach Seeleuten auf der Landstraße', 'gewohnheit'),
   ('Späht durch das verhängte Fensterchen in der Tür', 'gewohnheit'), ('Lässt die ganze Schenkstube mitsingen', 'gewohnheit'),
   ('Ausguck halten nach einem Seemann mit einem Bein', 'jim'), ('Dafür jeden Monat ein silbernes Vier-Penny-Stück', 'jim')],
  '† Was man an ihm sieht, was er jeden Tag tut, und den Auftrag mit dem Vier-Penny-Stück.', tempo=4)])

T[2] = dict(schritte=[ueberzeugen('Antworte dem Kaptein so ruhig wie der Doktor. Antwortkarte antippen oder nach oben wischen.', 'Der Kaptein', 'Wut des Kapteins†',
  ['tobt†', 'zögert†', 'gibt klein bei'], 'Der Kaptein starrt den Doktor grimmig an.†', [
  ('Stille da unter Deck!', 'Sagten Sie etwas zu mir, Herr?', ['Verzeihung, ich bin schon still.', 'Selber still, alter Seehund!'],
   'Allerdings! (Er flucht.)'),
  ('Allerdings, Euch habe ich gemeint!', 'Wenn Sie mit dem Rumtrinken so weitermachen, wird die Welt bald von einem sehr dreckigen Schuft befreit sein.',
   ['Dann gehe ich lieber nach Hause.', 'Wollen Sie sich mit mir schlagen?'], '(Der Kaptein springt auf und zieht ein Klappmesser.)'),
  ('(Der Kaptein droht mit dem Messer.)', 'Steckt das Messer augenblicklich ein, sonst hängt Ihr nach der nächsten Gerichtssitzung am Galgen.',
   ['Hilfe! Holt die Nachbarn!', 'Ich habe auch ein Messer.'], '(Der Kaptein steckt das Messer ein und setzt sich knurrend.)'),
  ('(Der Kaptein knurrt wie ein geprügelter Hund.)', 'Ich bin nicht nur Arzt, ich bin auch Beamter. Ich habe Tag und Nacht ein Auge auf Euch.',
   ['Nun sind wir wieder Freunde.', 'Morgen komme ich mit Soldaten.'], '(Der Kaptein schweigt viele Abende lang.)')],
  '† Der Doktor bleibt gelassen. Er droht nie mit Gewalt, nur mit dem Gesetz.', feste='Doktor Livesey: ruhig')])

T[3] = dict(schritte=[abfolge('Der Januarmorgen: Merke dir, was nacheinander geschah.',
  ['Der Fremde tritt in die Schenkstube', 'Er fragt nach seinem Maat Bill', 'Er lauert an der Haustür wie eine Katze', 'Er zieht Jim hinter die offene Tür',
   'Er ruft: „Bill!“', 'Jim bringt Rum und muss hinaus', 'Die Stimmen werden laut', 'Der Schwarze Hund flieht'], [3, 6, 8],
  '† Erst die Fragen, dann das Versteck hinter der Tür, dann das Gespräch – und am Ende die Flucht.')])

T[4] = dict(schritte=[nirgends(brett('Das Geheimnis des Kapteins: Lege jede Karte auf ihre Tafel. Eine Karte passt nirgends.',
  [('wer', 'Wer er war'), ('was', 'Was die anderen wollen'), ('zeichen', 'Woran Jim die Gefahr erkennt'), ('tun', 'Was Jim dann tun soll')],
  [('Flints erster Steuermann', 'wer'), ('Der einzige, der die Stelle kennt', 'wer'), ('Die alte Schifferkiste', 'was'),
   ('Der schwarze Fleck', 'zeichen'), ('Der Schwarze Hund', 'zeichen'), ('Ein einbeiniger Seemann', 'zeichen'),
   ('Zum Doktor reiten', 'tun'), ('Behörden holen, um Flints Mannschaft zu fangen', 'tun')],
  '† Wer er war, worauf die anderen aus sind, drei Warnzeichen – und der Ritt zum Doktor.', art=St), 'Das Wirtshausschild abnehmen')])

T[5] = dict(schritte=[
 auswahl('Präge dir den Zettel ein. Gleich verschwindet er.', 'Bis wann hat der Kaptein Zeit?', 'Bis heute Abend zehn Uhr', ['Bis morgen früh', 'Bis sechs Uhr'],
  '† Die Uhrzeit steht auf der Rückseite des schwarzen Flecks.', merktext='„Du hast Zeit bis heute abend zehn Uhr.“'),
 zahl('Die alte Uhr schlägt.', 'Es schlägt sechs. Wie viele Stunden bleiben bis zehn Uhr?', '10 − 6 =', 'Stunden', 4, 'Von sechs bis zehn zählen.')])

T[6] = dict(sternzeit=50, schritte=[
 suchbild('Die offene Kiste: Tippe alles an, was du darin findest.',
  [('Tuchanzug', 50, 26, 9), ('Quadrant', 24, 40, 7), ('Zinnkännchen', 74, 40, 6), ('Silberbarren', 40, 52, 6), ('Spanische Taschenuhr', 62, 54, 5),
   ('Kompass', 28, 62, 6), ('Westindische Muscheln', 72, 64, 6), ('Wachstuchpaket', 48, 74, 8)],
  [('Kerze', 88, 20, 6), ('Fenstervorhang', 10, 14, 8)], '† Gesucht ist, was in der Kiste liegt – nicht die Kerze und nicht der Vorhang.', fehl='Das liegt nicht in der Kiste.'),
 stroemung('Die Mutter rechnet nur in Guineen. Wische jede Münze in ihr Fach – oder tippe das Fach an.', [('guinee', 'Guinee: zählen', '🇬🇧'), ('andere', 'Andere Münze: liegen lassen', '✋')],
  [('Guinee', 'guinee'), ('Dublone', 'andere'), ('Guinee', 'guinee'), ('Louisdor', 'andere'), ('Piaster', 'andere'), ('Guinee', 'guinee'),
   ('Dublone', 'andere'), ('Piaster', 'andere'), ('Guinee', 'guinee'), ('Louisdor', 'andere')], '† Nur die englische Goldmünze zählt.', tempo=2.5)])

T[7] = dict(schritte=[leiste('Die Nacht am Admiral Benbow: Lege die Ereignisse in die richtige Reihenfolge.',
  ['Ein leiser Pfiff vom Berg', 'Flucht bis zur kleinen Brücke', '„Schlagt die Tür ein!“', '„Bill ist tot!“', '„Ist Flints Schrift da?“',
   'Dirk pfeift zweimal', 'Pew schlägt mit dem Stock um sich', 'Hufschläge und ein Schuss von der Hecke'], [],
  '† Der einfache Pfiff kam beim Geldzählen, der Doppelpfiff erst nach der Suche. Zuletzt kamen die Reiter.')])

T[8] = dict(schritte=[
 brett('Die Rückseite der Karte: Lege jede Angabe zu dem, was man dort findet.',
  [('schatz', 'Hauptteil des Schatzes'), ('silber', 'Barrensilber'), ('waffen', 'Waffen')],
  [('Großer Baum, Staffel des Fernrohrs', 'schatz'), ('Skelettinsel Ost-Südost bei Ost', 'schatz'), ('Zehn Fuß', 'schatz'),
   ('In der nördlichen Grube', 'silber'), ('Zehn Faden südlich der schwarzen Klippe', 'silber'),
   ('Im Sandhügel', 'waffen'), ('Vom Vorsprung an der Flussmündung', 'waffen')],
  '† Die ersten drei Zeilen gehören zum Hauptschatz, dann kommt das Silber, zuletzt die Waffen.', art=St),
 auswahl('Kriegsrat in der Bibliothek', 'Der Schatz muss geheim bleiben. Doktor Livesey sagt einem Mann in der Bibliothek offen ins Gesicht, dass er Angst vor ihm hat. Vor wem?', 'Vor dem Squire: Er kann seinen Mund nicht halten.',
  ['Vor dem Schwarzen Hund: Er kennt das Versteck.', 'Vor Inspektor Dance: Er will die Karte.'], '† Der Doktor sagt es dem Squire ins Gesicht.')])

# Tippflächen nach dem echten Bild s1_06 (Gemini, 14.12.2026)
tippflaechen(T[6],
  [('Tuchanzug', (43.5, 65.7, 50, 69)), ('Quadrant', (50.2, 60.2, 63.8, 68.4)), ('Zinnkännchen', (13, 77, 29, 88.5)), ('Silberbarren', (64, 66, 75, 70.5)), ('Spanische Taschenuhr', (29, 73.5, 40, 81)), ('Kompass', (41, 74, 57, 84)), ('Westindische Muscheln', (57, 77, 95, 93.5)), ('Wachstuchpaket', (35.5, 60.5, 49.4, 65.4))],
  [('eine Kerze', (44, 42, 52, 52)), ('der Fenstervorhang', (36, 10, 50, 40))])
