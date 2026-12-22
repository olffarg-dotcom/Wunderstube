# Spieldaten für „Tom Sawyers Abenteuer“ (Grundlage: drehbuch-kapitel-01.md … -10.md, freigegeben 21. und 22.12.2026). † = ohne Buchgrundlage.
# Schlüssel = (Kapitel, Level). „drei Fragen“ aus dem Drehbuch = drei Auswahl-Schritte nacheinander.
# Die Abfolge zeigt in jeder Runde den Anfang derselben Reihe; bei vier Zeichen sind die Runden darum 2, 3 und 4 lang.
from zm_mech import *

def reihe(aufgabe, glieder, tipp, puffer):
    s = leiste(aufgabe, glieder, [], tipp, schluss=None); s['zuglimitPuffer'] = puffer
    return s

def tafeln(aufgabe, faecher, tipp, puffer):
    """Indizienbrett: faecher [(Name, [Karten])]."""
    s = brett(aufgabe, [(f't{i}', n) for i, (n, _) in enumerate(faecher, 1)],
              [(t, f't{i}') for i, (_, karten) in enumerate(faecher, 1) for t in karten], tipp, art=St)
    s['zuglimitPuffer'] = puffer
    return s

def sperren(*zonen):
    """[(Kürzel, Name, [(x, y), …])] → Liste für kurs()."""
    return [(x, y, kz, n) for kz, n, felder in zonen for x, y in felder]

def fragen(aufgabe, *liste):
    """Kurze Fragen nacheinander: [(Frage, richtig, [falsch, falsch], Tipp)] → je Frage ein Auswahl-Schritt."""
    return [wahl(f, r, fa, t, aufgabe=aufgabe) for f, r, fa, t in liste]

def zeichen(schritt, wort):
    schritt['wort'] = wort
    return schritt

SUCH = 'Hier ist nichts Gesuchtes.'
FREI = '† Lage frei gezeichnet'
T = {}

# ---------------------------------------------------------------- 1 Der Zaun
T[1, 1] = fragen('Antworte wie Tom.',
  ('„War es nicht heiß in der Schule? Hattest du keine Lust zu schwimmen?“', 'Nein, Tante, nicht viel.', ['Doch, das Wasser war herrlich!', 'Ich war heute gar nicht in der Schule.'],
   '† Tom will nicht verraten, dass er die Schule geschwänzt hat.'),
  ('Sie fühlt an seinem Hemd. Es ist trocken. Was sagt Tom schnell zu seinen nassen Haaren?', 'Ein paar von uns haben den Kopf unter die Pumpe gehalten.', ['Es hat geregnet.', 'Ich habe mich gründlich gewaschen.'],
   '† Lies die Szene noch einmal: Welche Ausrede hat sich Tom für die Haare ausgedacht?'),
  ('„Dann musstest du doch den Kragen abnehmen! Knöpf die Jacke auf!“', 'Tom öffnet die Jacke: Der Kragen ist fest angenäht.', ['Tom läuft weinend hinaus.', 'Tom sagt, er habe den Kragen verloren.'],
   '† Was hat Tom nach dem Baden mit dem Kragen gemacht?'))
T[1, 2] = [zeichen(abfolge('Der fremde Junge macht die Schritte vor. Mach sie wie Tom nach.', ['Schritt nach links', 'Schritt nach rechts', 'Schulter vor', 'Schritt zurück'], [2, 3, 4],
  '† Sprich die Schritte leise mit: links, rechts, Schulter, zurück.'), 'Schritte')]
T[1, 3] = [ue('Mach Ben neugierig. Antworte wie Tom.', 'Ben Rogers', [
  ('Na, Strafarbeit?', 'Was nennst du eigentlich Arbeit?', ['Ja, leider, den ganzen Tag.', 'Hilf mir bitte, ich schaffe es nicht.'], '† Ben bleibt stehen und schaut genauer hin.'),
  ('Du willst doch nicht sagen, dass dir das Spaß macht?', 'Darf man denn jeden Tag einen Zaun anstreichen?', ['Nein, es ist schrecklich.', 'Tante Polly zwingt mich.'], '† Ben hört auf, an seinem Apfel zu knabbern.'),
  ('Lass mich auch mal streichen!', 'Das geht nicht. Vielleicht einer von hundert Jungen kann es richtig.', ['Gern, hier hast du den Pinsel.', 'Es ist ganz leicht, das kann jeder.'], '† Jetzt will Ben unbedingt streichen.')],
  '† Ben soll glauben, dass Streichen etwas Seltenes ist, das nicht jeder darf.', anzeige='Bens Neugier†', stufen=('spöttisch†', 'neugierig†', 'will unbedingt streichen†'), reaktion='† Ben grinst nur.')]
T[1, 4] = [suchbild('Was gehört alles zu Toms Reichtum? Finde sechs Dinge.', [
  ('Drachen', 24, 48, 10), ('Mundharmonika', 60, 60, 8), ('Blaues Glas', 24, 68, 7), ('Alter Schlüssel', 50, 74, 7), ('Bleisoldat', 78, 72, 7), ('Kätzchen', 74, 86, 9)],
  [('Türgriff†', 24, 86, 7)], '† Alles liegt vor dem Zaun im Gras. Das Kätzchen hat nur ein Auge.', fehl=SUCH)]
T[1, 5] = [kurs('Führe Tom vom Stall über den Hauptplatz zum Garten des Bürgermeisters.', 6, 9,
  [(5, 0, 'Hinter dem Stall'), (1, 4, 'Hauptplatz'), (4, 8, 'Garten des Bürgermeisters')],
  sperren(('H', 'Tante Pollys Haustür', [(3, 1), (3, 2), (2, 2)]), ('S', 'Der Hof mit Sid', [(2, 6), (3, 6), (4, 6)])),
  6, '† Geh um Tante Pollys Haustür herum. Nach dem Hauptplatz führt der Weg am Rand entlang.', FREI)]
T[1, 6] = [reihe('Bringe den Abend in die richtige Reihenfolge.', [
  'Tom bekommt einen Klaps, weil er Zucker nascht', 'Tante Polly geht in die Küche', 'Sid greift nach der Zuckerdose', 'Die Dose fällt und zerbricht', 'Tante Polly packt den Falschen', 'Tom ruft, dass es Sid war'],
  '† Sid greift erst zu, als die Tante nicht im Zimmer ist.', 4)]

# ---------------------------------------------------------------- 2 Ein Sonntag in St. Petersburg
T[2, 1] = [reihe('Bringe Toms Sonntagmorgen in die richtige Reihenfolge.', [
  'Mary gibt ihm Schüssel und Seife', 'Tom gießt das Wasser aus', 'Mary füllt die Schüssel neu', 'Tom wäscht sich bis zum Kinn', 'Mary wäscht ihm Hals und Ohren', 'Tom muss in die Schuhe'],
  '† Die Schuhe sind das Schlimmste und kommen ganz zum Schluss.', 4)]
T[2, 2] = [tafeln('Zwei Wege zur Bibel. Was gehört zu wem?', [
  ('Marys Weg zur Bibel', ['Vers um Vers lernen', 'Es dauert zwei Jahre', 'Jeder Zettel ist selbst verdient']),
  ('Toms Weg zur Bibel', ['Süßholz und einen Angelhaken anbieten', 'Es dauert eine Viertelstunde', 'Mit den Schätzen vom Zaun bezahlen'])],
  '† Mary lernt geduldig, Tom tauscht.', 3)]
T[2, 3] = fragen('Reicht es für die Bibel? Rechne mit Toms Zetteln.',
  ('Zehn blaue Zettel tauscht der Vikar gegen …', 'einen roten', ['einen gelben', 'zehn rote'], '† Die Regel steht in der Szene: Aus zehn blauen wird ein roter.'),
  ('Neun rote hat Tom schon, einer kommt dazu. Was bekommt er dafür?', 'einen gelben', ['zehn blaue', 'zwei gelbe'], '† Neun und eins sind zehn rote. Wofür gelten zehn rote?'),
  ('Neun gelbe hat Tom schon, einer kommt dazu. Was heißt das?', 'Zehn gelbe: Tom bekommt die Bibel.', ['Es fehlt noch einer.', 'Es fehlen noch zehn.'], '† Für wie viele gelbe Zettel gibt es eine Bibel?'))
T[2, 4] = [abfolge('Merke dir, was der Pudel mit dem Käfer macht.', ['Schnuppern', 'Zurückspringen', 'Schnappen', 'Mit der Pfote stupsen'], [2, 3, 4],
  '† Erst ist der Pudel vorsichtig. Das Stupsen kommt zuletzt, als er sich hinlegt.')]

# ---------------------------------------------------------------- 3 Huck, Becky und Robin Hood
T[3, 1] = fragen('Hilf Tom, krank zu sein.',
  ('Welche Krankheit taugt für Toms Plan?', 'die wunde Zehe', ['das Bauchweh', 'der Wackelzahn'], '† Das Bauchweh ist schon fort, und den Zahn würde die Tante ziehen.'),
  ('Sid schnarcht weiter. Was muss Tom tun?', 'Sid wachrütteln', ['leiser stöhnen', 'selbst weiterschlafen'], '† Nur wenn Sid wach ist, kann er die Tante holen.'),
  ('Tante Polly kommt. Was darf Tom auf keinen Fall erwähnen?', 'den Wackelzahn', ['die Zehe', 'die Schmerzen'], '† Was würde die Tante sofort herausziehen?'))
T[3, 2] = [reihe('Bringe Toms Zauber in die richtige Reihenfolge.', [
  'Um Mitternacht allein in den Wald gehen', 'Mit dem Rücken zum Stumpf stehen', 'Die Hand eintauchen und den Spruch sagen', 'Elf Schritte mit geschlossenen Augen gehen', 'Dreimal umdrehen', 'Schweigend heimgehen'],
  '† Erst kommt der Spruch, dann die elf Schritte, dann das Umdrehen.', 4)]
T[3, 3] = [suchbild('Tom sitzt endlich neben Becky. Finde fünf Dinge im Schulzimmer.', [
  ('Toms Hut am Nagel', 20, 24, 9), ('Rohrsessel des Lehrers', 66, 34, 11), ('Pfirsich', 38, 74, 7), ('Schiefertafel mit dem schiefen Haus', 62, 82, 10), ('Rute', 86, 44, 8)], [],
  '† Hut, Sessel und Rute sind weiter hinten im Raum, die anderen beiden Dinge auf der Bank.', fehl=SUCH)]
T[3, 4] = [reihe('Bringe die Mittagspause in die richtige Reihenfolge.', [
  'Sie malen auf der Tafel', 'Sie teilen sich Süßholz', 'Sie versprechen sich die Ehe', 'Tom erwähnt Anny Lorenz', 'Tom bietet den Messingknopf an', 'Tom läuft davon'],
  '† Alles ist schön, bis der Name Anny Lorenz fällt.', 3)]
T[3, 5] = [kurs('Führe Tom über Umwege in den Wald und zur großen Ulme.', 7, 10,
  [(0, 1, 'Bach'), (5, 2, 'Oberstes Haus'), (1, 5, 'Alte Eiche'), (5, 9, 'Große Ulme')],
  sperren(('S', 'Der Schulweg mit den Kindern', [(2, 0), (2, 1), (2, 2)]), ('N', 'Nesselbusch', [(3, 6), (3, 7), (4, 7), (2, 6)])),
  5, '† Geh unter dem Schulweg hindurch zum obersten Haus. Von der Eiche führt der Weg unten um die Nesseln.', FREI)]

# ---------------------------------------------------------------- 4 Nachts auf dem Friedhof
T[4, 1] = [suchbild('Wer kommt da durch die Nacht? Finde fünf Dinge.', [
  ('Blechlaterne', 50, 42, 8), ('Schaufeln', 66, 62, 9), ('Seil', 40, 66, 8), ('Mond hinter den Wolken', 74, 14, 10), ('Versteck hinter den Ulmen', 20, 82, 12)], [],
  '† Die Schaufeln und das Seil liegen auf der Trage. Das Versteck ist hinter den drei Bäumen.', fehl=SUCH)]
T[4, 2] = [tafeln('Was ist wirklich geschehen, und was behauptet Joe nur?', [
  ('Das haben Tom und Huck gesehen', ['Potter lässt sein Messer fallen', 'Potter wird mit dem Brett niedergeschlagen', 'Joe hebt das Messer auf']),
  ('Das behauptet Joe', ['Potter hat sich aufgerappelt', 'Potter hat nach dem Messer gegriffen', 'Potter hat zugestochen'])],
  '† Als Joe zustach, lag Potter ohnmächtig da. Was kann er dann nicht getan haben?', 3)]
T[4, 3] = [zeichen(abfolge('Unterschreibe den Schwur. Merke dir die Zeichen der Reihe nach.', ['T', 'S', 'H', 'F'], [2, 3, 4],
  '† Erst Tom Sawyer, dann Huck Finn.'), 'Zeichen')]
T[4, 4] = fragen('Was weiß die Stadt, und was wissen Tom und Huck?',
  ('Woran erkennt die Stadt angeblich den Täter?', 'am Messer', ['an einem Hut', 'an einem Brief'], '† Was lag neben dem Doktor?'),
  ('Was fiel nachts am Bach auf?', 'Potter wusch sich.', ['Potter angelte.', 'Potter schlief.'], '† Er tat etwas, das er sonst fast nie tut.'),
  ('Warum sagen Tom und Huck nichts?', 'Sie haben geschworen und fürchten Joe.', ['Sie halten Potter für schuldig.', 'Niemand glaubt an einen Mord.'], '† Denk an die Holzschindel aus der alten Gerberei.'))
T[4, 5] = [reihe('Bringe Tante Pollys Kur in die richtige Reihenfolge.', [
  'Kaltes Wasser am Morgen', 'Heiße Bäder', 'Die Tante kauft den „Schmerzenstöter“', 'Tom gießt ihn in die Ritze', 'Peter bekommt einen Löffel', 'Peter saust aus dem Fenster'],
  '† Die Medizin kauft die Tante erst, als Wasser und Bäder nicht helfen.', 3)]

# ---------------------------------------------------------------- 5 Die Seeräuber
T[5, 1] = [tafeln('Wer ist wer, und wer bringt was mit?', [
  ('Tom', ['„Schwarzer Rächer“', 'Der gekochte Schinken']), ('Joe', ['„Schrecken der See“', 'Die Speckseite']), ('Huck', ['„Blutige Hand“', 'Der Kochkessel'])],
  '† Jeder Pirat hat einen Namen und bringt eine Sache mit.', 3)]
T[5, 2] = [kurs('Steuere das Floß zur Sandbank an der oberen Spitze der Insel.', 7, 10,
  [(3, 0, 'Mitte des Stroms'), (4, 4, 'Am Städtchen vorbei'), (2, 8, 'Sandbank')],
  sperren(('U', 'Ufer am Städtchen', [(3, 2), (4, 2), (5, 2), (5, 3), (6, 3), (6, 4)]), ('F', 'Fahrwasser hinter der Insel', [(3, 6), (4, 6), (4, 7), (4, 8)])),
  5, '† Halte dich vom Ufer mit dem Städtchen fern. Danach geht es links zur Sandbank.', FREI)]
T[5, 3] = fragen('Was bedeutet das „Bum“ über dem Wasser?',
  ('Woher kommt das „Bum“?', 'von einer Kanone auf der Fähre', ['von einem Gewitter', 'von einem Steinbruch'], '† Huck kennt das vom letzten Sommer.'),
  ('Was tun die Leute dort?', 'Sie suchen einen Ertrunkenen.', ['Sie feiern ein Fest.', 'Sie jagen Piraten.'], '† Warum schoss man damals wegen Bill Turner?'),
  ('Wen halten sie für ertrunken?', 'Tom, Joe und Huck', ['Bill Turner', 'den Fährmann'], '† Wer fehlt seit gestern Nacht im Städtchen?'))
T[5, 4] = [kurs('Bring Tom heimlich über den Fluss nach Hause.', 7, 10,
  [(6, 0, 'Ufer von Illinois'), (5, 5, 'Fähre'), (1, 6, 'Hinterer Zaun'), (2, 9, 'Tante Pollys Haus')],
  sperren(('T', 'Der tiefe Strom unterhalb der Insel', [(4, 2), (5, 2), (6, 2)]), ('S', 'Straße mit späten Spaziergängern', [(3, 5), (3, 6), (3, 7)])),
  4, '† Umgeh den tiefen Strom auf der linken Seite. Die Straße lässt sich oben umgehen.', FREI)]
T[5, 5] = [ue('Halte die Freunde auf. Antworte wie Tom.', 'Joe und Huck', [
  ('Lass mich, ich will heim.', 'Wartet, ich muss euch etwas sagen!', ['Denk doch an das Angeln!', 'Na geh doch, du Wickelkind!'], '† Joe bleibt im flachen Wasser stehen.'),
  ('Was gibt es denn noch?', 'Ich habe einen geheimen Plan.', ['Wir könnten wieder schwimmen.', 'Gar nichts. Ihr seid mir egal.'], '† Huck kommt neugierig näher.'),
  ('Warum sagst du das erst jetzt?', 'Ich wollte ihn bis zum Schluss aufheben.', ['Weil du sowieso nur heulst.', 'Weil mir Angeln wichtiger war.'], '† Joe strahlt und will bleiben.')],
  '† Angeln, Schwimmen und Spott haben nicht geholfen. Was hat Tom noch?', anzeige='Abenteuerlust†', stufen=('Heimweh†', 'neugierig†', 'begeistert†'), reaktion='† Die beiden waten weiter.')]

# ---------------------------------------------------------------- 6 Das eigene Begräbnis
T[6, 1] = [suchbild('Ein Gewitter über der Insel! Finde fünf Dinge.', [
  ('Blitz über dem Fluss', 40, 16, 12), ('Weiße Schaumköpfe', 50, 46, 10), ('Fliegendes Segel', 74, 30, 10), ('Große Eiche', 82, 60, 12), ('Glimmender Baumstamm', 22, 74, 11)], [],
  '† Die Eiche steht am Ufer, der Baumstamm glimmt im Lager zwischen den Bäumen.', fehl=SUCH)]
T[6, 2] = [reihe('Bringe die beiden Tage in die richtige Reihenfolge.', [
  'Becky sucht den Messingknopf', 'Die Kinder streiten', 'Die Glocke schlägt dumpf', 'Die Familien kommen in Schwarz', 'Der Pfarrer predigt', 'Eine Tür knarrt'],
  '† Becky und die Kinder sind am Samstag bei der Schule, alles andere geschieht am Sonntag.', 2)]
T[6, 3] = fragen('Was steckt hinter Toms Traum?',
  ('Woher weiß Tom das alles wirklich?', 'Er lag unter dem Bett.', ['Er hat es geträumt.', 'Joe hat es ihm erzählt.'], '† Wo war Tom am Mittwochabend?'),
  ('Wer glaubt an den Traum?', 'Tante Polly', ['Sid', 'niemand'], '† Wer spricht von einem Wunder?'),
  ('Was macht Sid misstrauisch?', 'Der Traum hat keinen einzigen Fehler.', ['Der Traum ist zu kurz.', 'Tom lacht beim Erzählen.'], '† Echte Träume sind meist ein bisschen durcheinander.'))
T[6, 4] = [tafeln('Was hat Tom geschwindelt, und was ist wahr?', [
  ('Das war geschwindelt', ['Tom hat alles geträumt', 'Er sah das Licht im Schlaf flackern', 'Ein Engel hat gelauscht']),
  ('Das ist wahr', ['Tom war wirklich im Haus', 'Er wollte die Tante trösten', 'Er hat sie geküsst'])],
  '† Alles, was nur zum Traum gehört, ist erfunden.', 2)]

# ---------------------------------------------------------------- 7 Schule, Ferien, Prozess
T[7, 1] = fragen('Wie kommt Becky aus dieser Klemme?',
  ('Wer hat das Bild zerrissen?', 'Becky', ['Tom', 'Alfred'], '† Wer hatte das Buch in der Hand, als Tom hereinkam?'),
  ('Warum hilft Schweigen Becky nicht?', 'Man sieht ihr die Schuld an.', ['Der Lehrer hat zugeschaut.', 'Ihr Name steht im Buch.'], '† Der Lehrer schaut jedem Kind ins Gesicht.'),
  ('Wie kann Tom sie retten?', 'Er sagt, er sei es gewesen.', ['Er sagt, es war Alfred.', 'Er lenkt mit einer Frage zum Rechnen ab.'], '† Becky bleibt nur verschont, wenn ein anderer sich meldet.'))
T[7, 2] = [zeichen(abfolge('Buchstabiere mit. Merke dir die Buchstaben der Reihe nach.', ['F', 'E', 'R', 'I', 'E', 'N'], [3, 4, 6],
  '† Das Wort, an das alle Kinder denken, steht in der Szene. Das E kommt zweimal vor.'), 'Buchstaben')]
T[7, 3] = [reihe('Bringe Toms Ferien in die richtige Reihenfolge.', [
  'Tom wird Kadett', 'Tom tritt wieder aus', 'Die Kadetten marschieren ohne ihn', 'Tom bekommt die Masern', 'Die Freunde sind fromm geworden', 'Tom wird noch einmal krank'],
  '† Der Umzug kommt genau dann, als Tom gerade ausgetreten ist.', 2)]
T[7, 4] = [tafeln('Was reden die Leute, und was wissen Tom und Huck?', [
  ('Das reden die Leute', ['Potter ist der Mörder', 'Er ist blutdürstig', 'Joe sagt die Wahrheit']),
  ('Das wissen Tom und Huck', ['Er hat Drachen geflickt', 'Er hat Fischplätze gezeigt', 'Er hat seinen Fisch geteilt'])],
  '† Tom und Huck kennen Potter von seiner freundlichen Seite.', 2)]
T[7, 5] = fragen('Tom ist Zeuge. Antworte dem Verteidiger.',
  ('Wo warst du um Mitternacht?', 'auf dem Friedhof', ['im Bett', 'am Fluss'], '† Was hat Tom dem Verteidiger am Abend zuvor gestanden?'),
  ('Wo warst du versteckt?', 'hinter den Ulmen', ['hinter dem Zaun', 'in der Gerberei'], '† Es waren drei große Bäume.'),
  ('Konnte Potter zustechen?', 'Nein, er lag ohnmächtig da.', ['Ja, er hielt das Messer.', 'Nein, er war schon geflohen.'], '† Was geschah mit Potter, bevor Joe zustach?')) + [
 reihe('Erzähle dem Gericht der Reihe nach, was du gesehen hast.', [
  'Der Doktor schlägt Joe nieder', 'Potter lässt sein Messer fallen', 'Joe hebt das Messer auf', 'Der Doktor schlägt Potter nieder', 'Joe sticht zu'],
  '† Potter liegt schon ohnmächtig da, als Joe zusticht.', 2)]

# ---------------------------------------------------------------- 8 Schatzgräber
T[8, 1] = [tafeln('Was wollen die beiden mit dem Schatz anfangen?', [
  ('Das will Tom', ['Eine neue Trommel', 'Ein richtiges Schwert', 'Eine junge Bulldogge']), ('Das will Huck', ['Jeden Tag Kuchen', 'Sodawasser', 'Jeden Zirkus besuchen'])],
  '† Huck denkt ans Essen und Vergnügen, Tom ans Abenteuer.', 2)]
T[8, 2] = [suchbild('Sieh dich im Spukhaus um. Finde fünf Dinge.', [
  ('Eingesunkener Kamin', 48, 46, 12), ('Morsche Treppe', 82, 48, 12), ('Spinnweben', 56, 12, 11), ('Leeres Fenster', 16, 36, 10), ('Hacke und Schaufel', 22, 82, 11)], [],
  '† Hacke und Schaufel haben die Jungen in eine Ecke geworfen. Die Spinnweben hängen oben.', fehl=SUCH)]
T[8, 3] = [reihe('Bringe alles in die richtige Reihenfolge.', [
  'Die Männer wollen ihr Silber vergraben', 'Joes Messer stößt auf eine Kiste', 'Der Freund holt die Hacke', 'Sie finden das Gold', 'Joe bemerkt die frische Erde', 'Joe steigt die Treppe hinauf'],
  '† Die Erde klebt an der Hacke. Joe wird also erst misstrauisch, als er sie genauer ansieht.', 2)]
T[8, 4] = [kurs('Führe Tom heimlich zur Hintertür von Zimmer zwei.', 7, 10,
  [(0, 0, 'Zuckerfass'), (5, 4, 'Enger Gang'), (1, 8, 'Hintertür von Zimmer zwei')],
  sperren(('S', 'Die Straße', [(2, 0), (2, 1), (2, 2), (3, 2)]), ('V', 'Vordertür des Gasthauses', [(2, 6), (3, 6), (4, 6)])),
  3, '† Geh unter der Straße hindurch in den Gang. Um die Vordertür führt auf beiden Seiten ein Weg.', FREI)]
T[8, 5] = [zeichen(abfolge('Ein Licht nach dem anderen geht aus. Merke dir die Reihenfolge der Fenster.', [
  'Beim Bäcker', 'Im Pfarrhaus', 'Beim Schmied', 'Bei Tante Polly', 'Beim Richter', 'Im Gasthaus'], [4, 5, 6],
  '† Das Gasthaus wird zuletzt dunkel.'), 'Fenster')]

# ---------------------------------------------------------------- 9 In der Höhle
T[9, 1] = [suchbild('Ein herrlicher Ausflug! Finde fünf Dinge.', [
  ('Dampffähre', 24, 50, 11), ('Vorratskorb', 30, 84, 9), ('Eingang in Form eines A', 54, 18, 10), ('Eichentür', 78, 22, 9), ('Bündel Kerzen', 70, 86, 9)], [],
  '† Der Eingang und die Tür sind oben am Hang, Korb und Kerzen liegen vorn auf der Wiese.', fehl=SUCH)]
T[9, 2] = [kurs('Folge den Männern leise den Berg hinauf.', 7, 10,
  [(0, 9, 'Flussstraße'), (5, 7, 'Haus von Herrn Jones'), (1, 4, 'Steinbruch'), (5, 0, 'Zaun der Witwe Douglas')],
  sperren(('M', 'Heller Mondfleck', [(2, 9), (2, 8), (2, 7)]), ('R', 'Trockenes Reisig', [(3, 4), (3, 3), (3, 2), (4, 2)])),
  3, '† Geh oberhalb des Mondflecks vorbei. Das Reisig umgehst du ganz oben.', '† Lage und Sperren frei gezeichnet')]
T[9, 3] = fragen('Was hat Huck auf dem Herzen?',
  ('Wer ist in Gefahr?', 'die Witwe Douglas', ['Herr Jones', 'Tante Polly'], '† An wessen Zaun sind die Männer stehen geblieben?'),
  ('Warum hilft Huck ihr?', 'Sie war oft gut zu ihm.', ['Er hofft auf eine Belohnung.', 'Tom hat es befohlen.'], '† Huck sagt selbst, warum er sprechen muss.'),
  ('Worum bittet Huck?', 'Niemand soll seinen Namen erfahren.', ['Er will mitkämpfen.', 'Er will den Schatz haben.'], '† Huck hat Angst vor Joe.'))
T[9, 4] = [reihe('Bringe den Weg der beiden in die richtige Reihenfolge.', [
  'Namen an die Wand schreiben', 'Die Treppe hinabsteigen', 'Die Halle der Tropfsteine', 'Die Fledermäuse', 'Der dunkle See', 'Tom weiß den Rückweg nicht'],
  '† Vor den Fledermäusen laufen sie davon, bis sie an den See kommen.', 2)]
T[9, 5] = fragen('Was denkt sich Tom?',
  ('Warum bläst Tom Beckys Kerze aus?', 'um Licht zu sparen', ['wegen der Fledermäuse', 'damit sie schlafen kann'], '† Niemand weiß, wie lange die Kerzen reichen müssen.'),
  ('Warum bleiben sie an der Quelle?', 'Dort haben sie Wasser.', ['Dort ist es warm.', 'Dort ist ein Ausgang.'], '† Was sagt Tom selbst dazu?'),
  ('Warum vermisst Beckys Mutter sie nicht gleich?', 'Sie glaubt, Becky schläft bei Harpers.', ['Sie ist verreist.', 'Sie ist böse auf Becky.'], '† Wo sollte Becky nach dem Ausflug übernachten?'))
T[9, 6] = [kurs('Führe Tom an der Drachenschnur durch die Gänge zum Licht.', 7, 10,
  [(3, 0, 'Quelle'), (0, 4, 'Zweiter Gang'), (6, 5, 'Dritter Gang'), (3, 9, 'Heller Fleck')],
  sperren(('J', 'Joes Gang', [(1, 1), (1, 2), (2, 2)]), ('S', 'Tiefer Spalt', [(3, 7), (4, 7), (5, 7)])),
  3, '† In Joes Gang willst du nicht noch einmal. Am Spalt kommst du nur ganz außen vorbei.', FREI)]

# ---------------------------------------------------------------- 10 Der Schatz
T[10, 1] = fragen('Warum wird Tom so bleich?',
  ('Was hat der Richter getan?', 'Er hat die Höhle verschließen lassen.', ['Er hat Joe gefangen.', 'Er hat den Schatz gefunden.'], '† Was hat er mit der Tür machen lassen?'),
  ('Wer ist vielleicht noch in der Höhle?', 'Joe', ['Huck', 'Muff Potter'], '† Wen hat Tom dort mit einem Licht gesehen?'),
  ('Woher weiß Tom das?', 'Er hat ihn dort gesehen.', ['Huck hat es erzählt.', 'Es stand in der Zeitung.'], '† Denk an den ersten der drei Gänge.'))
T[10, 2] = [suchbild('Toms geheimer Weg. Finde fünf Dinge.', [
  ('Boot', 26, 76, 12), ('Kleine Säcke', 56, 88, 9), ('Knäuel Schnur', 80, 78, 8), ('Heller Fleck am Hang', 68, 24, 11), ('Loch hinter den Büschen', 30, 40, 10)], [],
  '† Boot, Säcke und Schnur sind unten am Wasser, die beiden anderen Dinge oben am Hang.', fehl=SUCH)]
T[10, 3] = [tafeln('Was führt zum Schatz, und was gehört nur zu Joes Lager?', [
  ('Das führt zum Schatz', ['Das Kreuz aus Rauch', 'Die Fußspuren', 'Die Wachstropfen']), ('Das ist nur Joes Lager', ['Die alten Decken', 'Der Hosenträger', 'Die Hühnerknochen'])],
  '† Drei Hinweise gibt es nur auf einer Seite des Felsens, die anderen Sachen liegen in der Ecke.', 2),
 kurs('Krieche mit Tom durch den Spalt zur Goldkiste.', 7, 10,
  [(3, 0, 'Bretter'), (6, 3, 'Biegung nach rechts'), (0, 6, 'Biegung nach links'), (4, 9, 'Goldkiste')],
  sperren(('A', 'Obere Felsnase', [(4, 1), (4, 2), (5, 2)]), ('B', 'Untere Felsnase', [(2, 7), (2, 8), (3, 7)])),
  3, '† Erst rechts, dann links. Die Felsnasen lassen immer eine Seite frei.', '† Lage und Sperren frei gezeichnet')]
T[10, 4] = [reihe('Bringe den Abend in die richtige Reihenfolge.', [
  'Herr Jones fängt die Jungen ab', 'Die Witwe gibt ihnen neue Anzüge', 'Huck will aus dem Fenster klettern', 'Sid kommt und spottet', 'Herr Jones hält eine Rede', 'Die Witwe bietet Huck ein Zuhause'],
  '† Fliehen will Huck, als er mit Tom allein ist. Sid stört sie dabei.', 1)]
T[10, 5] = [ue('Hol Huck zurück. Antworte wie Tom.', 'Huck', [
  ('Das dumme Geld hat uns das Räuberspielen verdorben.', 'Auch reiche Leute können Räuber sein.', ['Dann spielen wir eben Schule.', 'Dafür hast du jetzt feine Schuhe.'], '† Huck streckt den Kopf aus dem Fass.'),
  ('Du nimmst mich doch in deine Bande auf?', 'Nur wenn du anständig bist und bei der Witwe wohnst.', ['Nein, du bist mir zu schmutzig.', 'Ja, bleib ruhig im Fass.'], '† Huck kratzt sich am Kopf und überlegt.'),
  ('Aber sie ist so furchtbar streng!', 'Ich bitte sie, dich mehr in Ruhe zu lassen.', ['Daran gewöhnst du dich eben.', 'Dann nehme ich dein Geld.'], '† Huck will es noch einmal versuchen.')],
  '† Tom hat eine Bedingung und ein Versprechen. Beides steht in der Szene.', anzeige='Hucks Mut†', stufen=('mutlos†', 'nachdenklich†', 'bereit†'), reaktion='† Huck kriecht tiefer ins Fass.')]

# ---------------------------------------------------------------- Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
FLAECHEN = {
 (1, 4): ([('Drachen', (14, 53, 51, 72)), ('Mundharmonika', (17, 72.5, 53, 81.5)), ('Blaues Glas', (30, 82, 46.5, 88.5)), ('Alter Schlüssel', (8, 86, 50, 99.5)),
           ('Bleisoldat', (47, 80, 67, 91.5)), ('Kätzchen', (60, 50, 99, 74))], [('Türgriff†', (71, 75, 99, 86.5))]),
 (3, 3): ([('Toms Hut am Nagel', (24, 13, 40, 25)), ('Rohrsessel des Lehrers', (40, 25, 65, 46)), ('Pfirsich', (54.5, 63.5, 64, 69.5)),
           ('Schiefertafel mit dem schiefen Haus', (37, 52.5, 54, 68)), ('Rute', (88, 26, 100, 45))], []),
 (4, 1): ([('Blechlaterne', (66, 35.5, 76, 44)), ('Schaufeln', (74, 52.5, 88, 58), (67, 58.5, 77, 62)), ('Seil', (58, 54, 73, 58.5)), ('Mond hinter den Wolken', (65, 7, 83, 18)),
           ('Versteck hinter den Ulmen', (0, 46, 50, 97))], []),
 (6, 1): ([('Blitz über dem Fluss', (48, 18, 75, 40)), ('Weiße Schaumköpfe', (32, 40.5, 73, 50)), ('Fliegendes Segel', (17, 27, 45, 37)), ('Große Eiche', (76, 12, 100, 51), (30, 0, 100, 11)),
           ('Glimmender Baumstamm', (0, 38, 31, 52), (24, 50.5, 46, 57.5))], []),
 (8, 2): ([('Eingesunkener Kamin', (53, 28, 75, 67)), ('Morsche Treppe', (76, 27, 100, 82), (50, 17, 92, 25.5)), ('Spinnweben', (8, 0, 35, 11), (70, 0, 100, 16), (19, 19, 34, 30), (38, 26, 52, 33)),
           ('Leeres Fenster', (0, 25, 21, 60)), ('Hacke und Schaufel', (0, 62, 39, 98))], []),
 (9, 1): ([('Dampffähre', (0, 47, 26, 58)), ('Vorratskorb', (4, 73, 49, 97)), ('Eingang in Form eines A', (68, 23, 83, 40)), ('Eichentür', (83.5, 23, 98, 44)), ('Bündel Kerzen', (69, 86, 99, 98.5))], []),
 (10, 2): ([('Boot', (4, 78, 60, 96)), ('Kleine Säcke', (63, 78, 86, 89)), ('Knäuel Schnur', (53, 71, 63, 77)), ('Heller Fleck am Hang', (45, 23, 88, 47)), ('Loch hinter den Büschen', (60, 10, 81, 20))], []),
}
for nr, (ziele, stoerer) in FLAECHEN.items(): tippflaechen(dict(schritte=T[nr]), ziele, stoerer)
