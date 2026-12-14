# Silbersee Kapitel 10: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[brett('Der Winter am Silbersee: Lege jede Karte auf ihre Tafel.',
  [('alte', 'Der alte Indianer'), ('winter', 'Der Winter in der Hütte'), ('zeich', 'Die Zeichnung')],
  [('Über hundert Sommer alt, abgezehrt wie ein Gerippe', 'alte'), ('Er nannte sich Hauey-kolakakho, eigentlich Ikhatschi-tatli – beides heißt „großer Vater“', 'alte'),
   ('Sein Enkel und Urenkel, der große und der kleine Bär, saßen in den Wahsatchbergen fest', 'alte'), ('Watson und Engel retteten sich vor dem ersten Schnee in seine Steinhütte', 'winter'),
   ('Wild gab es genug, aber die Kälte griff den Alten an', 'winter'), ('Im Frühjahr begruben sie ihn', 'winter'),
   ('Ein uraltes Lederstück mit einer genauen Zeichnung', 'zeich'), ('Engel durfte sie auf Papier abzeichnen', 'zeich'), ('Das Leder vergrub der Alte für die beiden Bären', 'zeich')],
  '† Wer der Alte war, wie der Winter verlief, und was aus der Zeichnung wurde.', art=St)])
s = brett('Wer war der Jäger? Lege Watsons Erlebnis und das, was man vom Cornel weiß, zum gleichen Merkmal.',
  [('name', 'Der Name'), ('raub', 'Der Raub'), ('zeich', 'Die Zeichnung'), ('haar', 'Das Haar')],
  [('Watson: Er nannte sich anders, hieß aber Brinkley', 'name'), ('Cornel: Er heißt Brinkley', 'name'),
   ('Watson: Er überfiel seinen Begleiter, um ihn zu berauben', 'raub'), ('Cornel: Er raubte Hartley aus', 'raub'),
   ('Watson: Er wollte die Zeichnung', 'zeich'), ('Cornel: Er sucht eine Zeichnung', 'zeich'),
   ('Watson: Rotes Haar, das sich als lose Perücke abziehen ließ', 'haar'), ('Cornel: Er färbte vor kurzem sein Haar', 'haar')],
  '† Zu jedem Merkmal gehört eine Karte von Watson und eine vom Cornel.', art=St)
s['zuglimitPuffer'] = 1
T[2] = dict(schritte=[s])
T[3] = dict(schritte=[kurs('Zwei Späher auf der Anhöhe: Umgehe die Anhöhe und krieche von hinten hinauf. Die Späher blicken nach Sheridan.', 6, 8,
  [(0, 7, 'Aufbruch'), (5, 5, 'Abgewandte Seite'), (3, 2, 'Hinter den Spähern')],
  [(0, 4, 'B', 'Blickfeld der Späher'), (1, 4, 'B', 'Blickfeld der Späher'), (2, 4, 'B', 'Blickfeld der Späher'), (1, 5, 'B', 'Blickfeld der Späher'), (2, 5, 'B', 'Blickfeld der Späher'),
   (3, 3, 'S', 'Die Späher'), (2, 3, 'S', 'Die Späher')],
  2, '† Nicht von vorn: erst um die Anhöhe herum, dann von hinten heran.', '† Anhöhe frei gezeichnet')])
T[4] = dict(schritte=[
 wahl('Wie kommen die Arbeiter in den Zug, ohne dass die Späher es sehen?', 'Sie schleichen einzeln fort, gehen eine Viertelstunde an der Strecke entlang und steigen hinter der Biegung zu.',
  ['Im Dunkeln am Bahnhof einsteigen', 'Die Späher gefangen nehmen'], '† Gefangene Späher würden den Cornel warnen.'),
 wahl('Wie beruhigt man den Späher wegen der Lokomotive?', 'Charoy ruft dem Maschinisten laut einen Gruß an den Ingenieur in Wallace nach.',
  ['Die Lokomotive stehen lassen', 'Gar nichts tun'], '† Der Späher soll glauben, der Zug bringe leere Wagen nach Wallace.')])
T[5] = dict(schritte=[ue('Der Maschinist ist misstrauisch. Wähle Drolls Beweis.', 'Der Maschinist', [
  ('»Wer seid Ihr? Gehört Ihr zu den Tramps?«', '»Ich bin Euch über die Brücke entgegengegangen. Also wusste ich, dass Ihr kommt, und kann nicht zu den Tramps gehören.«',
   ['»Ich bin die Tante!«', '»Old Firehand! Old Firehand!«'], '»Schön, jetzt glaube ich Euch.«')],
  '† Wer wusste, dass der Zug kommt? Nur die eigenen Leute.', feste='Der Maschinist: misstrauisch')])
T[6] = dict(schritte=[brett('Pam-pam-pampel: Wer ist Droll wirklich? Lege jede Karte auf ihre Tafel.',
  [('herkunft', 'Herkunft'), ('beruf', 'Beruf'), ('fred', 'Warum er Fred mitgenommen hat')],
  [('Er heißt Pampel', 'herkunft'), ('Aus Langenleuba im Altenburgischen', 'herkunft'), ('Sein Vater war Glöckner, Kirchner, Totengräber und noch viel mehr', 'herkunft'),
   ('Privatpolizeiagent für den fernen Westen', 'beruf'), ('Er arbeitet für das Büro Harris und Blother', 'beruf'), ('Zehntausend Dollar Belohnung, die Hälfte für den Detektiv', 'beruf'),
   ('Fred hat den Mörder gesehen und kann ihn erkennen', 'fred'), ('Der Mörder will mit der Zeichnung zum Silbersee', 'fred')],
  '† Name und Heimat, dann sein Amt als Detektiv, dann Fred als Zeuge.', art=St)])
T[7] = dict(schritte=[abfolge('Was aus Engel wurde: Merke dir seinen Weg.',
  ['Er folgt Watson aus Sorge und sieht den Überfall von weitem', 'Ohne Waffe flieht er, zuerst auf der alten Spur, dann nach Osten', 'Der Mörder verfolgt ihn über die Prairie',
   'Engel versteckt sich im Wasser des Flusses', 'Nach Einbruch der Dunkelheit schwimmt er hinüber und läuft die ganze Nacht',
   'Als Fuhrmann eines Handelszugs kommt er nach Kansas City', 'In Benton findet er seinen Bruder und zeichnet die Kopie neu'], [4, 7],
  '† Flucht, Versteck im Fluss, Nacht – und am Ende der Bruder in Benton.')])
T[8] = dict(schritte=[
 abfolge('Der Tunnel am Eagle-tail: Merke dir den Ablauf.',
  ['Der Zug hält am Feuer der Tramps', 'Der Cornel blickt auf die Lokomotive und wird getäuscht', 'Alle Tramps drängen in die Wagen',
   'Der Zug fährt ohne Pfiff schnell an', 'Vor der Brücke ein langer Pfiff', 'Im Tunnel wird die Lokomotive abgekuppelt, vorn und hinten brennen die Feuer'], [3, 6],
  '† Halt, Einsteigen, Abfahrt – und dann der Tunnel.'),
 wahl('Im Tunnel staut sich der Qualm, die Tramps geraten in Panik. Was tut Old Firehand?', 'Er springt allein hinein: Waffen ablegen, einzeln herauskommen.',
  ['Er wartet ab.', 'Er macht das Feuer größer.'], '† »Sie sind Menschen, und wir müssen sie schonen.«'),
 brett('Was die Spuren am Lagerplatz verraten: Lege jede Karte auf ihre Tafel.',
  [('wer', 'Wer entkam'), ('wie', 'Wie sie flohen'), ('wohin', 'Wohin sie wollen')],
  [('Etwa zwanzig sind entkommen', 'wer'), ('Einer schlich an der Brücke zum Gleis und sah alles', 'wer'),
   ('Sie nahmen die besten Pferde', 'wie'), ('Die anderen Pferde jagten sie auseinander', 'wie'),
   ('Ihre Spur führt zum Bush Creek', 'wohin'), ('Also nach Colorado und zum Silbersee', 'wohin')],
  '† Zahl, Pferde, Richtung.', art=St)])
