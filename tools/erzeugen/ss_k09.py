# Silbersee Kapitel 9: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[brett('Gewalt oder List: Lege jede Karte auf ihre Tafel.',
  [('charoy', 'Was Charoy vorschlägt'), ('einwand', 'Was Old Firehand einwendet'), ('statt', 'Was Old Firehand stattdessen verlangt')],
  [('Tausend Bahnarbeiter zusammenrufen', 'charoy'), ('Messer, Spaten und Schaufeln', 'charoy'), ('Bis zu hundert Soldaten aus Fort Wallace', 'charoy'),
   ('»Spaten und Schaufeln gegen zweihundert Flinten?«', 'einwand'), ('»Das gäbe ein Blutvergießen, das ich nicht verantworten möchte«', 'einwand'),
   ('»List ist stets besser als Gewalt«', 'statt'), ('Die Tramps dürfen nicht ahnen, dass Charoy gewarnt ist', 'statt'), ('Die Pferde verstecken, Hartley heimlich ins Bett', 'statt')],
  '† Charoy denkt an Gewalt, Old Firehand an List.', art=St)])
T[2] = dict(schritte=[abfolge('Winnetous Falle: Merke dir Old Firehands Plan.',
  ['Den Kundschafter als Schreiber anstellen', 'So tun, als schenke man ihm großes Vertrauen', 'Ihm von einem Zug mit viel Geld erzählen',
   'Ihm sagen, dass jedem Geldzug eine Probierlokomotive vorausfährt', 'Den Schreiber bis zum Schlafengehen im Haus festhalten', 'Einen Ort suchen, an dem die Falle geschlossen werden kann'], [3, 6],
  '† Erst Vertrauen, dann die Geschichte vom Geldzug, dann der Ort der Falle.')])
T[3] = dict(schritte=[brett('Haller und Faller: Lege jede Karte auf ihre Tafel.',
  [('sagen', 'Was die beiden sagen'), ('wahr', 'Was in Wahrheit dahintersteckt')],
  [('»Ich habe Master Haller unterwegs getroffen«', 'sagen'), ('Faller ist der Bote des Cornel', 'wahr'), ('»Ich war Cowboy bei Las Animas«', 'sagen'),
   ('»Ein Messer fuhr mir durch die Hand, in zwei, drei Tagen kann ich arbeiten«', 'sagen'), ('So hat er Zeit, zum Eagle-tail zu reiten', 'wahr'),
   ('»Ich wohne gern im Haus«', 'sagen'), ('Der Schreiber soll Charoy aushorchen', 'wahr'), ('Draußen am Fenster: »Alles gut! Wenn nur auch das Ende so wie der Anfang ist!«', 'wahr')],
  '† Was sie laut sagen, ist harmlos. Was dahintersteckt, dient dem Cornel.', art=St)])
T[3]['schritte'][0]['zuglimitPuffer'] = 1
T[4] = dict(schritte=[kurs('Auf dem Blechdach: Krieche von der Klappe zur Dachkante über dem Fenster. Hohle Platten knacken – meide sie.', 6, 7,
  [(0, 6, 'Dachklappe'), (2, 3, 'Nagelreihe – Bretter darunter'), (5, 0, 'Dachkante über dem Fenster')],
  [(1, 5, 'H', 'Hohle Platte'), (2, 4, 'H', 'Hohle Platte'), (3, 3, 'H', 'Hohle Platte'), (3, 1, 'H', 'Hohle Platte'), (4, 2, 'H', 'Hohle Platte'), (5, 1, 'H', 'Hohle Platte')],
  2, '† Wo Nagelreihen sind, liegen Bretter darunter – dort knackt nichts.', '† Dach frei gezeichnet')])
T[5] = dict(schritte=[brett('Viermalhunderttausend Dollar: Was hat der Schreiber erfahren? Lege jede Karte auf ihre Tafel.',
  [('zug', 'Der Zug'), ('rolle', 'Die Rolle der beiden'), ('nachricht', 'Die Nachricht an den Cornel')],
  [('Über viermalhunderttausend Dollar', 'zug'), ('Von Kansas City nach Kit Carson, für die neue Strecke', 'zug'), ('Hält fünf Minuten in Sheridan, Punkt drei Uhr nachts', 'zug'),
   ('Kondukteur und Kassenbeamter mit einem Geldkoffer, beide bewaffnet', 'zug'), ('Der Schreiber ist der Extrabeamte ab Carlyle bis Wallace', 'rolle'),
   ('Er darf einen zweiten mitnehmen, also Faller', 'rolle'), ('Die Tramps warten heimlich an der Bahn', 'nachricht'),
   ('Faller reitet zum Cornel, Nachricht spätestens bis Mittag', 'nachricht'), ('Die Antwort als Zettel hinter das Regenfass neben der Haustür', 'nachricht')],
  '† Geld, Strecke und Zeit gehören zum Zug; der Schreiber und Faller fahren mit; der Rest geht an den Cornel. Alles ist von Charoy erfunden.', art=St)])
T[5]['schritte'][0]['zuglimitPuffer'] = 1
T[6] = dict(sternzeit=30, schritte=[suchbild('Faller war kurz am Regenfass. Finde das Versteck: Tippe die drei Stellen an.',
  [('Das Regenfass neben der Tür', 25, 60, 9), ('Der Stein dahinter', 18, 75, 6), ('Das gefaltete Papier darunter', 20, 80, 5)],
  [('Die Haustür', 55, 50, 10), ('Das Fenster', 80, 35, 8), ('Die Bank', 70, 75, 8)],
  '† Hinter dem Fass, unter dem Stein.', fehl='Hier liegt kein Zettel.')])
T[7] = dict(schritte=[
 abfolge('Die Falle im Haus: Merke dir die Schritte.',
  ['Faller im Büro festhalten', 'Ihn entwaffnen und an den Stuhl binden', 'Charoy sagt dem Schreiber nur, dass Faller da war',
   'Am Fenster warten, bis der Schreiber den Zettel holt', 'Ihn mit dem Zettel in der Hand hereinrufen'], [5],
  '† Erst Faller, dann der Schreiber mit dem Zettel.'),
 ue('Der Schreiber leugnet. Überführe ihn wie Old Firehand.', 'Der falsche Haller', [
  ('»Ich bin ja keinen Augenblick aus diesem Haus gekommen!«', '»Ich habe über Euch auf dem Dach gelegen und jedes Wort gehört.«', ['»Ihr seht aus wie ein Tramp.«', '»Faller hat alles verraten.«'], '† (Er sieht den Zettel in Old Firehands Hand.)'),
  ('† (Er sieht den Zettel in Old Firehands Hand.)', '»Auf diesem Zettel steht die Antwort, die Euch der rote Cornel sendet.«', ['»Ihr habt ein schlechtes Gesicht.«', '»Das ist nur eine alte Tüte.«'], '»Ich bin ein ehrlicher Mann!«'),
  ('»Ich bin ein ehrlicher Mann!«', '»Ein ehrlicher Mann mordet nicht. Haller wurde erschossen, weil Ihr seinen Brief brauchtet.«', ['»Ihr schreibt zu schlecht.«', '»Ihr seid zu jung.«'], '»Ich weiß kein – kein Wort von alledem!«')],
  '† Old Firehand hat gelauscht, den Zettel gefunden – und weiß, dass der echte Haller tot ist. Faller hat geschwiegen.', feste='Der Schreiber: leugnet'),
 wahl('Wer erkennt die beiden sicher wieder?', 'Hartley, der verwundet im Nebenzimmer liegt', ['Charoy', 'Bill'], '† Wer hat sie beim Überfall gesehen?')])
# Tippflächen nach dem echten Bild
tippflaechen(T[6],
  [('Das Regenfass neben der Tür', (69, 51, 92, 71)), ('Der Stein dahinter', (88.1, 71.1, 99, 75), (80, 71.1, 88.1, 73.7)), ('Das gefaltete Papier darunter', (76, 73.8, 88, 78))],
  [('die Haustür', (37, 24, 66, 70)), ('das Fenster', (0, 20, 20, 46)), ('die Bank', (0, 52, 40, 78))])
