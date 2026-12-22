# Spieldaten Zeitmaschine Kapitel 7 „Bis ans Ende der Welt“ (Buchkapitel XIII–XVI, Epilog). † = ohne Buchgrundlage.
from zm_mech import *
T = {}
T[1] = dict(schritte=[
 leiste('Was in der Sphinx geschah: Die Türen standen offen, das Brecheisen brauchte er nicht mehr. Lege die Reihenfolge.',
  ['Er wirft die Eisenstange fort.', 'Er tritt durch den Bronzerahmen zur Maschine.', 'Er findet sie geölt und gesäubert.',
   'Die Bronzetüren gleiten hoch und schlagen zu.', 'Im Dunkeln kommt murmelndes Lachen näher.', 'Er setzt die Hebel ein und drückt sie hinüber.'],
  [], '† Erst hinein, dann schließt sich die Falle – und zuletzt die Hebel.'),
 wahl('Warum blieb er zuerst so ruhig, als die Türen zufielen?', 'Er hatte die Hebel in der Tasche und konnte wie ein Geist verschwinden',
  ['Er hatte eine Laterne', 'Die Morlocken schliefen'], '† Mit den Hebeln war die Maschine fahrbereit.'),
 wahl('Und was hatte er übersehen?', 'Seine Streichhölzer zündeten nur an der Reibfläche der Schachtel, und die Schachtel war fort',
  ['Die Hebel passten nicht', 'Die Maschine war kaputt'], '† Denk an die Nacht im Wald: Was hatten die Morlocken ihm gestohlen?')])
T[2] = dict(schritte=[
 zuordnen('Die vier Zifferblätter: Was zählt jedes?', [
  ('Erstes Zifferblatt', 'Tage'), ('Zweites Zifferblatt', 'Tausend Tage'), ('Drittes Zifferblatt', 'Millionen Tage'), ('Viertes Zifferblatt', 'Tausend Millionen Tage')],
  '† Jedes Zifferblatt zählt tausendmal so viel wie das vorige.'),
 leiste('Was am Himmel geschah: Der Mond verschwand, noch bevor die Sonne aufhörte unterzugehen. Danach wurde sie immer größer. Lege die Reihenfolge.',
  ['Tag und Nacht folgen wieder langsamer aufeinander', 'Der Mond verschwindet', 'Die Sonne geht nicht mehr unter, sie steigt und sinkt nur noch im Westen',
   'Sie wird immer breiter und röter', 'Sie bleibt riesig und reglos am Horizont stehen'],
  [], '† Die Tage werden länger und länger, bis die Sonne stillsteht.')])
T[3] = dict(schritte=[
 blitzbild('Das Krebswesen ist kurz zu sehen. Präge dir ein, wie es aussieht.', 'Präge dir das Krebswesen ein.',
  [('passt', 'Das Krebswesen')], [
   ('so groß wie ein Tisch', 'passt'), ('viele Beine, langsam und unsicher', 'passt'), ('große, schwankende Scheren', 'passt'),
   ('lange Fühler wie Fuhrmannspeitschen', 'passt'), ('Stielaugen an der metallischen Stirn', 'passt'), ('runzliger Rücken mit Buckeln und grünlicher Kruste', 'passt')],
  ['Flügel†', 'ein Panzer aus Gold†'], [4, 4], '† Es ist ein riesiger Krebs – ohne Flügel und ohne Gold.', frage='Passt es zu dem Krebswesen?', nein='passt nicht'),
 wahl('Was hatte er an seinem Ohr gepackt?', 'Den Fühler eines zweiten Krebses, der direkt hinter ihm stand', ['Eine Fliege', 'Ein Blatt'],
  '† Es waren mehr als ein Krebs am Strand.')])
T[4] = dict(schritte=[
 suchbild('Am letzten Strand: Finde die sechs Dinge.', [
  ('die riesige rote Sonne mit der Delle', 50, 25, 12), ('Schnee auf den fernen Hügeln', 20, 45, 7), ('ein Eissaum am Ufer', 30, 75, 7),
  ('treibende Eisblöcke', 70, 55, 6), ('eine seichte Sandbank', 60, 70, 7), ('ein schwarzes rundes Ding auf der Sandbank', 62, 66, 4)],
  [('ein Boot', 85, 60, 5), ('ein Baum', 10, 70, 5)], '† Such am Himmel, auf den Hügeln, am Ufer und draußen auf dem Wasser.'),
 wahl('Es war eine Sonnenfinsternis. Was schob sich vor die Sonne?', 'Er glaubte, es sei ein innerer Planet, der nahe an der Erde vorbeizog', ['Eine Wolke', 'Ein Vogel'],
  '† Es war etwas viel Größeres als eine Wolke.')])
T[5] = dict(schritte=[
 brett('Er kehrte nie zurück: Was spricht für die Reise, was dagegen?', [('fuer', 'Spricht für die Reise'), ('gegen', 'Spricht dagegen')], [
  ('Zwei welke weiße Blumen, die der Arzt nicht kennt', 'fuer'), ('Halb verheilte Narben auf den Knöcheln', 'fuer'),
  ('Die Maschine steht in einer anderen Ecke als vorher', 'fuer'), ('An ihr hängen Gras und Moos, eine Schiene ist verbogen', 'fuer'),
  ('Der Herausgeber: »Wie schade es ist, dass Sie kein Geschichtenerzähler sind!«', 'gegen'), ('Der Herausgeber hält alles für eine »lustige Lüge«', 'gegen'),
  ('Der Arzt meint, er sei überarbeitet', 'gegen'), ('Der Zeitreisende selbst: »Ich glaube es selber kaum.«', 'gegen')],
  '† Dinge, die man sehen und anfassen kann, sprechen für die Reise. Meinungen und Zweifel sprechen dagegen.', art=St),
 wahl('Er wollte Proben und Fotografien mitbringen. Was nahm er am nächsten Tag mit auf seine zweite Reise?', 'Eine kleine Kamera und einen Rucksack',
  ['Weenas Blumen', 'Die Eisenstange'], '† Diesmal wollte er Beweise mitbringen.'),
 wahl('Was trägt der Erzähler am Ende zum Trost bei sich?', 'Zwei fremdartige weiße Blumen, als Zeichen, dass Dankbarkeit und Liebe weiterlebten',
  ['Ein Modell der Zeitmaschine', 'Ein Foto aus der Zukunft'], '† Sie stammen von Weena.')])
# Tippflächen nach dem echten Bild zm07_04_das-grosse-dunkel
tippflaechen(T[4], [
  ('die riesige rote Sonne mit der Delle', (25, 3, 74, 21)), ('Schnee auf den fernen Hügeln', (55, 17, 78, 27)),
  ('ein Eissaum am Ufer', (56, 35, 100, 40)), ('treibende Eisblöcke', [(0, 40, 26, 48), (22, 38, 34, 41)]),
  ('eine seichte Sandbank', [(25, 33, 60, 37), (46, 30, 60, 33), (25, 30, 39, 33)]), ('ein schwarzes rundes Ding auf der Sandbank', (39, 29.5, 45, 33.5))],
  [('ein Boot', (64, 40, 94, 47)), ('ein Baum', (78, 16, 96, 34.5))])
