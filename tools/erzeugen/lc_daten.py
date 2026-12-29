# Spieldaten für den Lovecraft-Band (Grundlage: drehbuch-cthulhu/-farbe/-dunwich/-innsmouth.md, freigegeben 21.12.2026). † = ohne Buchgrundlage.
# Schlüssel = Levelnummer im Drehbuch (je Geschichte durchgezählt). Rätselregeln: ein Rätsel je Level (nur Boss zwei), höchstens 6 Karten.
from zm_mech import *

def reihe(aufgabe, glieder, tipp, puffer=4):
    s = leiste(aufgabe, glieder, [], tipp, schluss=None); s['zuglimitPuffer'] = puffer
    return s

def tafeln(aufgabe, faecher, tipp, puffer=3):
    """Indizienbrett: faecher [(Name, [Karten])]."""
    s = brett(aufgabe, [(f't{i}', n) for i, (n, _) in enumerate(faecher, 1)],
              [(t, f't{i}') for i, (_, karten) in enumerate(faecher, 1) for t in karten], tipp, art=St)
    s['zuglimitPuffer'] = puffer
    return s

def sperren(*zonen):
    """[(Kürzel, Name, [(x, y), …])] → Liste für kurs()."""
    return [(x, y, kz, n) for kz, n, felder in zonen for x, y in felder]

SUCH = 'Hier ist nichts Gesuchtes.'
CT, FA, DU, IN = {}, {}, {}, {}

# ---------------------------------------------------------------- Der Ruf des Cthulhu
CT[1] = dict(schritte=[suchbild('Was lag in dem verschlossenen Kasten? Finde fünf Dinge.', [
  ('Flachrelief aus Ton', 48, 58, 9), ('Schlüsselring', 20, 78, 7), ('Dickes Manuskript', 76, 62, 10), ('Stapel Zeitungsausschnitte', 25, 60, 9), ('Lose Notizzettel', 62, 80, 9)], [],
  '† Alles liegt im Kasten oder dicht davor auf dem Schreibtisch.', fehl=SUCH)])
CT[2] = dict(schritte=[reihe('Wilcox blieb aus, weil er krank wurde: Tagelang lag er im Fieber. Bringe seine Geschichte in die richtige Reihenfolge.', [
  'Nachts bebt leicht die Erde', 'Wilcox träumt und formt das Relief', 'Er zeigt dem Professor die feuchte Tafel', 'Er kommt täglich und erzählt seine Träume',
  'Er liegt im Fieber und redet von einem riesigen Ding', 'Das Fieber ist fort, und er weiß von nichts mehr'],
  '† Der Ton war noch feucht, als der Professor ihn sah. Der Traum kam also in der Nacht davor.')])
CT[3] = dict(schritte=[tafeln('War alles nur Schwindel? Ordne die Hinweise.', [
  ('Thurstons Verdacht', ['Wilcox kannte vielleicht die alten Papiere des Professors', 'Der Professor fragte vielleicht so, dass die Leute antworteten, was er hören wollte', 'Die Briefe selbst fehlen']),
  ('Was dagegen spricht†', ['Viele Künstler träumten fast dasselbe wie Wilcox', 'Einige Träumer, die Thurston selbst fand, bestätigten alles', 'Zeitungen aus aller Welt melden Angst in denselben Wochen'])],
  '† Frage dich bei jeder Karte: Macht sie die Träume glaubhafter oder zweifelhafter?')])
CT[4] = dict(schritte=[abfolge('Zwei Völker, die sich nie begegnet sind, singen dasselbe. Merke dir die Wörter der Reihe nach.', [
  "Ph'nglui", "mglw'nafh", 'Cthulhu', "R'lyeh", "wgah'nagl", 'fhtagn'], [2, 4, 6],
  "† Die beiden Namen stehen in der Mitte: erst Cthulhu, dann seine Stadt R'lyeh. Fhtagn kommt ganz zum Schluss.")])
CT[5] = dict(schritte=[kurs('Führe den Trupp durch den Sumpf zum roten Schein.', 7, 10,
  [(0, 0, 'Ende der Straße'), (5, 4, 'Siedlung'), (2, 9, 'Grasinsel mit dem roten Schein')],
  sperren(('T', 'Tiefes Wasser', [(1, 1), (2, 1), (2, 2), (4, 6), (5, 6), (6, 6)]), ('W', 'Wurzeldickicht', [(4, 0), (4, 1), (4, 2), (0, 5), (1, 5)]),
          ('S', 'Der verborgene See der Sage', [(1, 7), (2, 7), (3, 7), (2, 8)])),
  4, '† Umgeht erst das tiefe Wasser. Hinter der Siedlung führt der Weg im Bogen um den See.', '† Sumpf frei gezeichnet')])
CT[6] = dict(schritte=[tafeln('Was geschieht, wenn die Sterne falsch stehen, und was, wenn sie richtig stehen?', [
  ('Die Sterne stehen falsch', ['Die Großen Alten liegen in ihren steinernen Häusern', 'Sie sprechen nur durch Träume zu den Menschen', 'Der Kult wartet im Geheimen']),
  ('Die Sterne stehen richtig', ['Sie stürzen sich durch den Himmel von Welt zu Welt', "Die Stadt R'lyeh steigt aus dem Meer", 'Der Kult holt Cthulhu aus seinem Grab'])],
  '† Falsche Sterne heißt: ruhen und warten. Richtige Sterne heißt: Alles gerät in Bewegung.', puffer=2)])
CT[7] = dict(schritte=[ue('Widerlege Thurstons Verdacht gegen Wilcox.', 'Thurstons Verdacht', [
  ('Er will sich nur wichtigmachen.†', 'Seine Arbeiten zeigen eine tiefe, echte Begabung.', ['Er ist sehr höflich.', 'Er hat reiche Eltern.'], '† Thurston sieht sich die Tonfiguren genauer an.'),
  ('Er hat die Figur irgendwo abgeschaut.†', 'Er hat sie nur in seinem Traum gesehen, und sie entstand wie von selbst unter seinen Händen.', ['Er hat sie in einem Museum gesehen.', 'Er hat sie gekauft.'], '† Thurston wird nachdenklich.'),
  ('Er weiß alles über den Kult.†', 'Er weiß nur, was er aus den Fragen des Professors erraten hat.', ['Er will es nicht sagen.', 'Er hat ein Buch darüber.'], '† Thurston hält Wilcox nun für ehrlich.')],
  '† Achte darauf, was wirklich etwas über Wilcox’ Ehrlichkeit sagt.', anzeige='Thurstons Urteil†', stufen=('misstrauisch†', 'nachdenklich†', 'von Wilcox’ Ehrlichkeit überzeugt†'),
  reaktion='† Das überzeugt Thurston nicht.', feste='An Übernatürliches glaubt Thurston noch nicht')])
CT[8] = dict(schritte=[tafeln('Füge zusammen, was am selben Tag geschah.', [
  ('1. März', ['Ein Erdbeben und ein Sturm erschüttern das Meer', 'Wilcox zeigt dem Professor das feuchte Relief']),
  ('23. März', ['Seeleute betreten eine unbekannte Insel', 'Wilcox fällt ins Fieber']),
  ('2. April', ['Ein Sturm wirft Johansens Schiff umher', 'Wilcox ist plötzlich gesund'])],
  '† Denk an den Bildhauer Wilcox aus Kapitel 1: erst das Relief, dann das Fieber, dann die plötzliche Heilung.')])
CT[9] = dict(schritte=[reihe('Thurston fährt mit dem Zug nach San Francisco und dann mit dem Schiff über das Meer. Johansens alte Heimat ist Oslo. Bringe die Reise in die richtige Reihenfolge.', [
  'Mit dem Zug nach San Francisco', 'Gerüchte in Dunedin, dem Heimathafen der *Alert*', 'In Auckland erfährt er Johansens neue Adresse', 'Im Museum von Sydney steht die Figur',
  'Über London nach Oslo', 'Johansens Witwe gibt ihm ein Manuskript'],
  '† Von Amerika geht es übers Meer nach Neuseeland, dann nach Australien und zuletzt nach Europa.')])
CT[10] = dict(schritte=[suchbild('In dieser Stadt stimmt kein Winkel. Finde fünf Dinge.', [
  ('Hoher Monolith', 62, 22, 10), ('Geschnitzte Tür', 58, 52, 12), ('Kleines Boot am Ufer', 16, 88, 9), ('Seemann, der ruft', 40, 66, 7), ('Die Alert draußen auf dem Meer', 15, 46, 8)], [],
  '† Suche erst bei den Riesenblöcken, dann am Ufer und zuletzt weit draußen auf dem Wasser.', fehl=SUCH)])
CT[11] = dict(schritte=[kurs('Über die Felsen zum Wasser! Bring die Männer zur Alert.', 7, 10,
  [(3, 0, 'Tor'), (1, 4, 'Schlammbank'), (4, 7, 'Boot'), (6, 9, 'Die Alert')],
  sperren(('W', 'Falsche Winkel', [(2, 1), (3, 2), (2, 2), (5, 2), (5, 3)]), ('S', 'Schleimige Spalten', [(0, 6), (1, 6), (2, 6), (3, 5)]), ('T', 'Überhängende Blöcke†', [(4, 8), (5, 8), (6, 6)])),
  4, '† Vom Tor aus erst zur Seite, dann hinunter zur Schlammbank. Beim Boot geht es rechts herum weiter.', '† Felsen frei gezeichnet'),
 abfolge('Johansens Wagnis: Merke dir seine fünf Schritte.', ['Die Maschine auf volle Kraft stellen', 'An Deck rennen', 'Das Ruder umlegen', 'Mit dem Bug auf das Ding zuhalten', 'Unerbittlich weiterfahren'], [3, 5],
  '† Erst braucht das Schiff Kraft, dann dreht Johansen um, dann hält er darauf zu.')])

# ---------------------------------------------------------------- Die Farbe aus dem All
FA[1] = dict(schritte=[suchbild('Was ist von dem Hof übrig? Finde fünf Dinge.', [
  ('Eingestürzter Schornstein', 40, 46, 10), ('Verlassener Brunnen', 66, 52, 9), ('Umgestürzter toter Baum', 20, 64, 11), ('Reste der alten Straße', 78, 72, 9), ('Messgerät des Landvermessers†', 30, 86, 8)], [],
  '† Schornstein und Brunnen stehen mitten in der grauen Fläche, der Rest liegt am Rand.', fehl=SUCH)])
FA[2] = dict(schritte=[reihe('Bringe die Tage des Steins in die richtige Reihenfolge.', [
  'Eine weiße Wolke, dann Schläge am Himmel', 'Der Stein steckt neben Nahums Brunnen', 'Drei Professoren holen eine Probe im Eimer', 'Die Probe verschwindet samt ihrem Glas',
  'Die Professoren holen eine zweite, größere Probe', 'Ein Gewitter kommt, danach ist der Stein ganz fort'],
  '† Die Professoren kamen zweimal. Erst als die erste Probe weg war, brauchten sie eine neue.')])
FA[3] = dict(schritte=[tafeln('Was kannten die Professoren schon, und was gab es noch nie?', [
  ('Bekannt von Meteoriten', ['Er ist ein Metall', 'Er zieht einen Magneten an']),
  ('Gibt es auf der Erde nicht', ['Er bleibt tagelang heiß, ganz ohne Feuer', 'Er zeigt Farben, die keiner kennt', 'Er schwindet an der Luft und nimmt sein Glas mit'])],
  '† Viele Meteoriten bestehen aus Eisen. Welche Eigenschaften passen dazu?')])
FA[4] = dict(schritte=[wahl('Was, glaubt Nahum, hat die Früchte verdorben?', 'Der Stein hat den Boden rings um das Haus vergiftet.', ['Der Sommer war zu heiß.', 'Jemand hat die Bäume mit Gift bespritzt.'],
  '† Was war auf dem Hof neu seit dem Sommer?', aufgabe='Die Äpfel sind groß und glänzend, aber ungenießbar.')])
FA[5] = dict(schritte=[suchbild('Der Hof bei Nacht. Finde fünf Dinge, die nicht stimmen.', [
  ('Gras, das leuchtet', 50, 72, 9), ('Baum mit Blüten in der fremden Farbe', 20, 38, 12), ('Äste, die sich ohne Wind bewegen', 78, 32, 12), ('Riesige Pflanze im Schlamm', 28, 86, 10), ('Lichtfleck bei der Scheune', 62, 52, 7)], [],
  '† Sieh dir beide Bäume an, dann den Boden und die Scheune.', fehl=SUCH)])
FA[6] = dict(schritte=[reihe('Wie breitete die Farbe sich aus? Bringe es in die richtige Reihenfolge.', [
  'Der Stein liegt am Brunnen', 'Die Früchte schmecken bitter', 'Die Bäume blühen in fremden Farben', 'Das Gras wird grau und spröde', 'Alle Pflanzen zerfallen zu Staub'],
  '† Im Herbst nach dem Stein kam die Ernte, dann folgte der seltsame Frühling.', puffer=3)])
FA[7] = dict(schritte=[abfolge('Ammi steht auf der dunklen Treppe und horcht. Merke dir, was er nacheinander bemerkt.', [
  'Ein dumpfer Schlag in der Küche', 'Etwas schleift über den Boden', 'Das Holz der Treppe leuchtet', 'Das Pferd wiehert und läuft davon', 'Es platscht im Brunnen'], [3, 5],
  '† Erst kommen die Geräusche im Haus, dann das Leuchten, zuletzt die Geräusche von draußen.')])
FA[8] = dict(schritte=[ue('Überzeuge den Kutscher, im Haus zu bleiben.', 'Der Kutscher', [
  ('Ich muss zu den Pferden!†', 'Im Brunnen wohnt etwas, das einem das Leben aussaugt.', ['Die Pferde gehören dir doch gar nicht.', 'Es regnet draußen.'], '† Er lässt die Klinke los.'),
  ('Das ist doch nur ein bisschen Licht.†', 'Es ist eine Wolke aus Farbe, dieselbe wie in der Kugel im Stein.', ['Das ist nur der Mond.', 'Da hat jemand eine Laterne vergessen.'], '† Er starrt zum Brunnen hinaus.'),
  ('Wird es wieder schwächer?†', 'Nein. Es frisst von allem, was lebt, und wird immer stärker.', ['Ja, gleich ist es vorbei.', 'Das hängt vom Wetter ab.'], '† Er tritt von der Tür zurück.')],
  '† Ammi nimmt die Gefahr ernst und sagt, was er selbst gesehen hat.', anzeige='Der Kutscher†', stufen=('will hinaus†', 'zögert†', 'bleibt†'), reaktion='† Er greift wieder nach der Klinke.')])
FA[9] = dict(schritte=[wahl('Woran erkennen die Männer, dass nicht der Wind die Bäume bewegt?', 'Das trockene Gras und die Fransen am Wagen hängen ganz still.', ['Die Bäume sind zu dick für den Wind.', 'Der Arzt hat den Wind gemessen.'],
  '† Was müsste sich bei Wind noch alles bewegen?', aufgabe='Die Äste recken sich zum Himmel.')])
FA[10] = dict(schritte=[kurs('Führe die Männer vom Hof in Sicherheit.', 7, 10,
  [(3, 9, 'Hintertür'), (4, 4, 'Brücke über den Bach'), (1, 0, 'Hoch gelegene Weide')],
  sperren(('B', 'Brunnen', [(4, 8), (4, 9)]), ('S', 'Leuchtende Scheune', [(1, 6), (2, 6), (1, 7), (2, 7)]), ('O', 'Obstbäume', [(4, 6), (5, 6), (4, 7), (3, 5), (1, 2), (2, 2), (3, 2)])),
  4, '† Die Obstbäume stehen auch vor der Brücke. Dort müsst ihr einen Bogen machen.', '† Hof frei gezeichnet'),
 wahl('Die Farbe ist zum Himmel gefahren. Ammi blickt als Einziger noch einmal zurück: Etwas Schwaches steigt am Brunnen auf und sinkt wieder hinein. Was hat er gesehen?', 'Ein kleiner Rest der Farbe ist noch da.', ['Den toten Nahum.†', 'Den Stein vom Himmel.†'],
  '† Nicht alles von der Farbe ist fortgeflogen.', aufgabe='Die Farbe ist zum Himmel gefahren.')])

# ---------------------------------------------------------------- Das Grauen von Dunwich (Zwillingsbruder bis Level 13 verdeckt halten)
DU[1] = dict(schritte=[kurs('Du hast dich verfahren. Finde durch das fremde Land zurück zur Landstraße.', 7, 10,
  [(3, 9, 'Gabelung'), (5, 6, 'Überdachte Brücke'), (2, 4, 'Dorfstraße'), (4, 0, 'Landstraße nach Aylesbury')],
  sperren(('S', 'Sumpfland', [(4, 8), (5, 8), (0, 6), (1, 6)]), ('T', 'Tiefe Schlucht', [(3, 6), (3, 7), (4, 5), (4, 4)]), ('H', 'Steiler Hang', [(2, 2), (3, 2), (4, 2), (5, 2)])),
  5, '† Die Brücke ist der einzige Weg über die Schlucht. Hinter dem Dorf musst du den Hang ganz umgehen.', '† Gegend frei gezeichnet')])
DU[2] = dict(schritte=[reihe('Wilbur wächst viel zu schnell. Bringe seine Jahre in die richtige Reihenfolge.', [
  'Wilbur kommt auf die Welt', 'Er läuft ohne Hilfe, mit sieben Monaten', 'Er spricht, mit elf Monaten', 'Er ist so groß wie ein Vierjähriger, mit eineinhalb Jahren',
  'Er sieht aus wie zehn, mit gut drei Jahren', 'Er sieht aus wie fünfzehn, mit viereinhalb Jahren'], '† Achte auf Wilburs echtes Alter, nicht darauf, wie alt er aussieht.')])
DU[3] = dict(schritte=[tafeln('Bei den Whateleys stimmt etwas nicht. Ordne die Hinweise.', [
  ('Das stimmt mit dem Haus nicht', ['Alle oberen Fenster sind vernagelt', 'Es stampft im Obergeschoss', 'Es riecht wie bei den Steinkreisen']),
  ('Das stimmt mit dem Vieh nicht', ['Er kauft immer neue Kühe, aber die Herde wächst nie', 'Er bezahlt die Kühe mit uralten Goldstücken', 'Die Tiere sind blutarm und haben seltsame Wunden'])],
  '† Zum Vieh gehört auch, womit der Alte es bezahlt.')])
DU[4] = dict(schritte=[abfolge('Der Alte gibt Wilbur letzte Anweisungen. Merke dir die Reihenfolge.', [
  'Mach mehr Platz', 'Öffne die Tore mit dem langen Gesang', 'Such ihn auf Seite 751', 'Füttere es regelmäßig', 'Lass es nicht zu schnell wachsen'], [3, 5],
  '† Erst Platz, dann die Tore samt Seitenzahl, zuletzt das Füttern.')])
DU[5] = dict(schritte=[ue('Hilf Dr. Armitage, bei seinem Nein zu bleiben.', 'Wilbur Whateley', [
  ('Ich muss zu Hause etwas ausprobieren.†', 'Gerade das macht mir Sorgen. Was in diesem Buch steht, bedroht die ganze Welt.', ['Dann viel Spaß dabei!', 'Das geht nur mit einer Büchereikarte.'], '† Wilbur schiebt das Buch nur widerwillig zurück.'),
  ('Ich passe gut darauf auf.†', 'Es liegt aus gutem Grund unter Schloss und Riegel.', ['Dann nehmen Sie es ruhig mit.', 'Es ist sehr schwer.'], '† Wilbur überlegt.'),
  ('Dann frage ich eben in Harvard.†', 'Dann warne ich die Leute in Harvard.', ['Dort ist es bestimmt billiger.', 'Harvard hat heute geschlossen.'], '† Wilbur geht ohne das Buch.')],
  '† Armitage hat gelesen, was in dem Buch steht. Er darf es nicht hergeben.', anzeige='Armitages Entschluss†', stufen=('unsicher†', 'fester†', 'steht fest†'), reaktion='† Wilbur streckt schon die Hand nach dem Buch aus.')])
DU[6] = dict(schritte=[suchbild('Wer war nachts im Lesesaal? Finde fünf Dinge.', [
  ('Offenes Fenster', 74, 28, 11), ('Leerer Segeltuchsack', 78, 60, 8), ('Umgestürzter Stuhl', 24, 74, 9), ('Revolver, der nicht losging', 50, 84, 7), ('Wachhund', 46, 58, 10)], [],
  '† Der Eindringling kam von draußen. Sieh beim Fenster nach, dann auf dem Boden.', fehl=SUCH)])
DU[7] = dict(schritte=[tafeln('Zwei Zeugen, zwei Berichte. Wer hat was gesehen?', [
  ('Luther sah es auf der Straße', ['Viel mehr Abdrücke, als vier Füße machen könnten', 'Runde Abdrücke, groß wie Fassböden', 'In jedem Abdruck Linien wie Palmblätter']),
  ('Chauncey sah es bei den Höfen', ['Das alte Haus ist in die Luft geflogen', 'Steinmauern liegen umgekippt', 'Auf der Weide fehlt die Hälfte der Kühe'])],
  '† Luther fand die Spur im Schlamm der Straße. Chauncey war bei den Höfen.')])
DU[8] = dict(schritte=[reihe('Bringe die Tage in die richtige Reihenfolge.', [
  'Das Haus der Whateleys zerplatzt', 'Luther findet die Spuren', 'Fryes Scheune stürzt ein', 'Neue Spuren führen auf den Sentinel Hill und zurück',
  'Nachts klingeln alle Telefone, jemand ruft um Hilfe', 'Am Morgen antworten nur die Fryes nicht'], '† Zuerst zerbricht das Haus, dann die Scheune, und erst zuletzt ruft jemand an.')])
# Geheimschrift†: griechische und kyrillische Buchstaben als Zeichen; Ausgangsstand = Buchstaben, die Armitage schon gefunden hat.
_K = dict(zip('ENDVFIOHLWRAUß', 'ΔΘΛΞΠΣΦΨΩΓЖЮЯЩ'))
_g = lambda wort: ''.join(_K[b] for b in wort)
DU[9] = dict(schritte=[dict(mechanik='entziffern', aufgabe='Entziffere einen Satz aus Wilburs Tagebuch. Einige Buchstaben hat Armitage schon gefunden.',
  geheim=' '.join(_g(w) for w in ('DIE', 'VON', 'DRAUßEN', 'WERDEN', 'HELFEN')), bekannt={_K[b]: b for b in 'IOHLWRAUß'},
  schritte=[
   dict(frage='Dieses Zeichen kommt am häufigsten vor, sechsmal. Welcher Buchstabe ist im Deutschen am häufigsten?', zeigen=_K['E'], optionen=['E', 'S', 'T'], richtig=0, neu={_K['E']: 'E'},
        erklaerung='Das E ist im Deutschen der häufigste Buchstabe.'),
   dict(frage='Vier der fünf Wörter enden mit demselben Zeichen. Welcher Buchstabe ist es?', zeigen=_g('HELFEN'), optionen=['N', 'R', 'S'], richtig=0, neu={_K['N']: 'N'},
        erklaerung='Es ist das N: Sehr viele deutsche Wörter enden auf „en“.'),
   dict(frage='Dieses Zeichen steht vor „ie“ und mitten im vierten Wort. Welcher Buchstabe passt an beiden Stellen?', zeigen=_g('DIE') + ' ' + _g('WERDEN'), optionen=['D', 'S', 'W'], richtig=0, neu={_K['D']: 'D'},
        erklaerung='Es ist das D: „die“ und „werden“.'),
   dict(frage='Welcher Buchstabe fehlt am Anfang?', zeigen=_g('VON'), optionen=['V', 'T', 'M'], richtig=0, neu={_K['V']: 'V'}, erklaerung='Es ist das V: „von“.'),
   dict(frage='Nur noch ein Zeichen ist unbekannt. Welcher Buchstabe passt in den Satz?', zeigen=_g('HELFEN'), optionen=['F', 'L', 'M'], richtig=0, neu={_K['F']: 'F'}, erklaerung='Es ist das F: „helfen“.')],
  klartext='„Die von draußen werden helfen“', schluessel={z: b for b, z in _K.items()}, tipps=['† Tippe ein Zeichen an, um es zu zählen. Probiere jeden Buchstaben an allen Stellen aus.'])])
DU[10] = dict(schritte=[wahl('Womit wollen die drei gegen das Ding antreten?', 'Mit einem Pulver, das es sichtbar macht, und einem Spruch aus den alten Büchern.', ['Mit einer Falle voller Kühe.', 'Mit einer Kanone der Staatspolizei.'],
  '† Das Ding ist unsichtbar. Was müssen die drei also zuerst ändern?', aufgabe='Die drei Gelehrten haben einen Plan.')])
DU[11] = dict(schritte=[kurs('Führe die Männer auf der Abkürzung zum Hof der Bishops.', 7, 10,
  [(0, 9, 'Untere Wiese'), (3, 7, 'Flache Stelle im Bach'), (1, 4, 'Mähwiese'), (4, 3, 'Waldstück'), (6, 0, 'Obere Straße')],
  sperren(('T', 'Tiefes Wasser', [(1, 7), (2, 7), (4, 7), (5, 7)]), ('S', 'Die Schlucht', [(3, 5), (4, 5), (5, 5), (2, 5)]), ('B', 'Umgestürzte Bäume', [(2, 3), (4, 1), (5, 1), (5, 2)])),
  4, '† Durch den Bach kommt ihr nur an der flachen Stelle. Danach haltet euch links, weg von der Schlucht.', '† Gegend frei gezeichnet')])
DU[12] = dict(schritte=[suchbild('Alle starren zum Gipfel hinauf. Finde fünf Dinge.', [
  ('Taschenfernrohr', 26, 60, 7), ('Altarstein auf dem Gipfel', 56, 14, 8), ('Metallener Zerstäuber', 52, 72, 8), ('Großer runder Abdruck', 74, 88, 10), ('Büsche, die sich gerade biegen', 66, 38, 9)], [],
  '† Drei Dinge sind unten bei den Männern. Dann folge der Schneise den Hang hinauf.', fehl=SUCH)])
DU[13] = dict(schritte=[abfolge('Was geschieht auf dem Hügel? Merke dir die Reihenfolge.', [
  'Eine Gestalt hebt die Arme', 'Die Ziegenmelker pfeifen wild', 'Das Sonnenlicht wird schwach', 'Der Himmel wird purpurn', 'Eine Stimme ruft vom Altarstein', 'Ein Blitz schlägt in den Stein'], [2, 4, 6],
  '† Erst wird es dunkler und dunkler, dann kommt die Stimme, ganz zuletzt der Blitz.'),
 wahl('»VATER! VATER!«, brüllt das Ding vom Berg. Der alte Whateley hatte einst prophezeit, dass ein Kind von Lavinia dort oben nach seinem Vater rufen würde. Was war das unsichtbare Ding?', 'Wilburs Zwillingsbruder.', ['Der Geist des alten Whateley.', 'Ein Tier aus dem Zoo von Arkham.'],
  '† Denk daran, wen Lavinia damals auf die Welt brachte und wer im vernagelten Haus wuchs.', aufgabe='Armitage kennt die Antwort.')])

# ---------------------------------------------------------------- Schatten über Innsmouth (Abstammung bis Level 15 verdeckt halten)
IN[1] = dict(schritte=[wahl('Warum entscheidet sich der Reisende für den Bus?', 'Er ist billig, und die unbeliebte Stadt macht ihn neugierig.', ['Ein Freund wartet dort auf ihn.', 'Der Bus ist schneller als der Zug.'],
  '† Er muss sparen, und er interessiert sich für alte Städte.', aufgabe='Zug oder Bus?')])
IN[2] = dict(schritte=[tafeln('Was ist belegt, und was ist nur Gerede?', [
  ('Das steht in den Geschichtsbüchern', ['Die Stadt wurde 1643 gegründet', '1846 gab es eine schwere Seuche', 'Eine Raffinerie verkauft Goldbarren']),
  ('Das erzählen sich die Leute', ['Käpt’n Marsh machte Geschäfte mit dem Teufel', 'Auf dem Riff tummeln sich Teufel', 'Das Gold kommt aus einem Piratenversteck'])],
  '† Jahreszahlen und Handel stehen in Büchern. Teufel und Piraten kommen eher im Gerede vor.')])
IN[3] = dict(schritte=[suchbild('Im Museum von Newburyport: Finde fünf Dinge.', [
  ('Diadem auf seinem Kissen', 60, 46, 11), ('Elektrische Lampe', 60, 22, 8), ('Schild mit der Beschriftung', 80, 58, 7), ('Miss Tiltons Schlüsselbund†', 24, 64, 7), ('Altes Schiffsmodell†', 20, 24, 10)], [],
  '† Drei Dinge sind im Eckschrank. Sieh auch auf Miss Tiltons Hand und auf das Regal.', fehl=SUCH)])
IN[4] = dict(schritte=[reihe('Bringe die Fahrt in die richtige Reihenfolge.', [
  'Sand und Riedgras am Meer', 'Vom Kamm aus liegt Innsmouth unten im Tal', 'Verlassene Höfe am Straßenrand', 'Die Halle des Dagon-Ordens', 'Der Bus rollt über die Brücke am Wasserfall', 'Halt vor dem Hotel Gilman House'],
  '† Erst die Küste, dann der Blick hinunter, dann die Stadt selbst mit ihrem Platz und der Brücke.')])
IN[5] = dict(schritte=[tafeln('Der Ladenjunge zeichnet eine Karte. Wo kannst du dich umsehen, und wo nicht?', [
  ('Hier kannst du dich umsehen', ['Die alten Wohnstraßen im Westen', 'Die Läden am großen Platz']),
  ('Hier bleibst du besser weg', ['Die Marsh-Raffinerie', 'Die Halle des Dagon-Ordens', 'Die Kirchen, in denen noch gesungen wird'])],
  '† Fremde sind überall unerwünscht, wo sich die Leute von Innsmouth treffen oder ihr Gold machen.')])
IN[6] = dict(schritte=[kurs('Führe den Reisenden durch die Stadt.', 7, 10,
  [(3, 5, 'Großer Platz'), (5, 8, 'Hafenstraße'), (1, 2, 'Herrenhäuser an der Washington Street'), (5, 0, 'Feuerwache')],
  sperren(('B', 'Eingestürzte Brücke', [(4, 6), (4, 7), (3, 7)]), ('K', 'Kirche mit der schwarzen Tür', [(2, 4), (2, 5), (1, 5)]), ('D', 'Halle des Dagon-Ordens', [(3, 1), (3, 2), (4, 2), (5, 2)])),
  4, '† Geh rechts hinunter zum Hafen und dann im großen Bogen zu den Herrenhäusern. Zur Feuerwache führt der Weg ganz oben entlang.', '† Stadtplan frei gezeichnet')])
IN[7] = dict(schritte=[ue('Bring Zadok zum Erzählen.', 'Zadok', [
  ('Die dürfen uns nicht zusammen sehen!†', 'Hier am alten Kai kann uns niemand beobachten.', ['Dann gehen wir doch auf den großen Platz.', 'Wer sind denn „die“? Ich rufe sie.'], '† Zadok setzt sich auf die Steine.'),
  ('Mir glaubt ja doch nie einer.†', 'Ich höre dir zu. Du hast alles selbst miterlebt.', ['Der Ladenjunge sagt auch, du spinnst.', 'Dann erzähl mir lieber einen Witz.'], '† Zadok rückt näher heran.'),
  ('Siehst du das Riff da draußen?†', 'Ja. Was hat dort angefangen?', ['Ich sehe nur Wasser.', 'Schönes Wetter heute.'], '† Zadok beginnt zu erzählen.')],
  '† Zadok hat Angst und möchte ernst genommen werden.', anzeige='Zadok†', stufen=('schweigt†', 'murmelt†', 'erzählt†'), reaktion='† Zadok brummt und sieht sich um.')])
IN[8] = dict(schritte=[reihe('Bringe Zadoks Bericht in die richtige Reihenfolge.', [
  'Obed sieht auf der Insel das seltsame Gold', 'Walakea verrät ihm das Geheimnis', 'Obed kauft auf der Insel Gold ein', 'Die Insel ist plötzlich menschenleer',
  'Obed rudert nachts zum Teufelsriff und singt', 'In Innsmouth gibt es wieder Fisch und Gold'], '† Erst als es auf der Insel nichts mehr zu holen gab, fuhr Obed zum Riff.')])
IN[9] = dict(schritte=[suchbild('Was sah Zadok als Junge vom Dach aus? Finde fünf Dinge.', [
  ('Schiffsfernrohr', 30, 66, 11), ('Teufelsriff', 56, 40, 10), ('Obeds Ruderboot', 78, 52, 8), ('Aufgehender Mond', 80, 22, 9), ('Gestalt, die ins Wasser taucht', 36, 46, 6)], [],
  '† Das Fernrohr steht beim Jungen. Alles andere ist draußen auf dem Meer.', fehl=SUCH)])
IN[10] = dict(schritte=[wahl('Wie macht der Reisende seine Tür sicher?', 'Er schraubt den Riegel vom Kleiderschrank ab und an die Tür.', ['Er bittet den Portier, vor der Tür zu wachen.', 'Er bindet die Tür mit seinem Schal zu.'],
  '† An der Tür fehlt ein Riegel. Wo im Zimmer gibt es noch einen?', aufgabe='Der Reisende traut diesem Hotel nicht.')])
IN[11] = dict(schritte=[abfolge('Merke dir, was der Reisende nacheinander hört.', [
  'Die Treppe knarrt', 'Ein Schlüssel tastet an seiner Tür', 'Es rüttelt an der Tür zum Zimmer im Norden', 'Es rüttelt an der Tür zum Zimmer im Süden', 'Die Schritte gehen die Treppe hinunter'], [3, 5],
  '† Jemand kommt herauf, probiert erst seine Tür, dann Norden, dann Süden, und geht wieder.')])
IN[12] = dict(schritte=[kurs('Führe den Reisenden aus dem Hotel hinaus.', 7, 10,
  [(1, 1, 'Zimmer 428'), (3, 2, 'Nachbarzimmer'), (5, 3, 'Drittes Zimmer'), (4, 6, 'Dach'), (1, 8, 'Dachluke')],
  sperren(('F', 'Flur mit den Verfolgern', [(2, 1), (3, 0), (4, 1), (5, 1), (4, 2)]), ('S', 'Zimmer im Süden', [(0, 3), (1, 3), (0, 4), (1, 4)]), ('H', 'Tiefer Hof', [(2, 6), (2, 7), (3, 8), (4, 4)])),
  4, '† Bleib unterhalb des Flurs. Vom dritten Zimmer geht es rechts hinunter aufs Dach.', '† Hotel frei gezeichnet')])
IN[13] = dict(schritte=[wahl('Wie kommt der Reisende über den hellen Platz?', 'Er schlurft langsam hinüber, so wie die Leute aus Innsmouth.', ['Er rennt, so schnell er kann.', 'Er ruft laut um Hilfe.'],
  '† Wer aus der Ferne zusieht, soll ihn für einen Einheimischen halten.', aufgabe='Der Mond scheint taghell.')])
IN[14] = dict(schritte=[kurs('Aus der Stadt hinaus, die alten Gleise entlang!', 7, 10,
  [(5, 9, 'Alter Bahnhof'), (3, 6, 'Überdachte Brücke'), (1, 3, 'Damm im Sumpf'), (4, 0, 'Einschnitt voller Büsche')],
  sperren(('S', 'Die Schlucht', [(4, 7), (5, 7), (6, 7), (2, 6), (1, 6)]), ('M', 'Sumpfland', [(2, 3), (2, 4), (0, 4), (0, 2)]), ('R', 'Bewachte Straße nach Rowley', [(3, 1), (3, 2), (5, 2), (6, 2)])),
  4, '† Über die Schlucht kommst du nur auf der Brücke. Danach bleib links und geh oben zum Einschnitt.', '† Strecke frei gezeichnet'),
 wahl('Halb Fisch, halb Frosch, so hüpfen die Wesen über die Straße. Wo hat er solche Gestalten schon einmal gesehen?', 'Auf dem goldenen Diadem in Newburyport.', ['Im Zoo von Boston.', 'In einem Buch des Ladenjungen.'],
  '† Denk an das Museum vom Anfang der Reise.', aufgabe='Aus den Brombeerranken blickt er auf die Straße.')])
IN[15] = dict(schritte=[reihe('Bringe die Familie in die richtige Reihenfolge, die Ältesten zuerst.', [
  'Kapitän Obed Marsh', 'Seine Tochter, in Frankreich erzogen', 'Großmutter Eliza', 'Die Mutter', 'Der Reisende'], '† Fang beim Kapitän an und geh eine Generation nach der anderen weiter.')])
IN[16] = dict(schritte=[wahl('Was sieht der Reisende im Spiegel?', 'Er bekommt selbst das Innsmouth-Aussehen.', ['Hinter ihm steht der alte Zadok.', 'Er sieht wieder ganz gesund aus.'],
  '† Denk an seinen Stammbaum.', aufgabe='Eines Morgens blickt er in den Spiegel.')])

# ---------------------------------------------------------------- Tippflächen nach den echten Bildern (Prozent: x0, y0, x1, y1)
tippflaechen(CT[1], [('Flachrelief aus Ton', (9, 70, 45, 73.9), (9, 73.9, 40.9, 81.9)), ('Schlüsselring', (30, 82, 49, 91)), ('Dickes Manuskript', (53, 61, 98, 77)),
  ('Stapel Zeitungsausschnitte', (41, 77, 92, 81.9), (49.1, 81.9, 92, 87), (41, 74, 52.9, 77)), ('Lose Notizzettel', (0, 65, 29, 70), (0, 70, 9, 74))], [('Die Schreibtischlampe', (0, 34, 38, 44)), ('Das Bücherregal', (0, 4, 30, 32))])
tippflaechen(CT[10], [('Hoher Monolith', (38, 6, 66, 42)), ('Geschnitzte Tür', (18, 39, 37, 68)), ('Kleines Boot am Ufer', (8, 80, 44, 93)), ('Seemann, der ruft', (37, 58, 48, 72)),
  ('Die Alert draußen auf dem Meer', (79, 52, 98, 61))], [('Andere Seeleute', (57, 58, 74, 70))])
tippflaechen(FA[1], [('Eingestürzter Schornstein', (34, 24, 58, 48)), ('Verlassener Brunnen', (63, 37, 90, 54)), ('Umgestürzter toter Baum', (52, 54, 100, 71)),
  ('Reste der alten Straße', (60, 72, 100, 91)), ('Messgerät des Landvermessers†', (36, 53, 51, 64), (36, 64, 51.9, 71), (36, 71, 58, 94))], [('Der Landvermesser', (10, 46, 34, 93))])
tippflaechen(FA[5], [('Gras, das leuchtet', (48, 60, 92, 69)), ('Baum mit Blüten in der fremden Farbe', (0, 11, 60, 44), (8, 44, 17.9, 62)), ('Äste, die sich ohne Wind bewegen', (62, 10, 100, 42), (89, 42, 100, 60)),
  ('Riesige Pflanze im Schlamm', (6, 69.5, 60, 91), (20, 60, 45, 69.5)), ('Lichtfleck bei der Scheune', (67, 48, 78, 55))], [('Das Wohnhaus', (18, 42, 45, 55))])
tippflaechen(DU[6], [('Offenes Fenster', (4, 9, 41, 47)), ('Leerer Segeltuchsack', (8, 49, 24, 59)), ('Umgestürzter Stuhl', (9, 59, 37, 71)), ('Revolver, der nicht losging', (42, 76, 55, 83)),
  ('Wachhund', (55.1, 64, 96, 84))], [('Die drei Gelehrten', (70, 29, 97, 46)), ('Ein Lesepult', (38, 55, 53, 75))])
tippflaechen(DU[12], [('Taschenfernrohr', (60, 36, 78, 42)), ('Altarstein auf dem Gipfel', (41, 9, 63, 17)), ('Metallener Zerstäuber', (39, 48, 52, 60)), ('Großer runder Abdruck', (25, 84, 76, 96)),
  ('Büsche, die sich gerade biegen', (43, 20, 83, 32))], [('Professor Rice', (10, 36, 37, 47)), ('Dr. Morgan', (70, 46, 90, 86))])
tippflaechen(IN[3], [('Diadem auf seinem Kissen', (4, 35, 27, 59)), ('Elektrische Lampe', (11, 19, 29, 31)), ('Schild mit der Beschriftung', (27.5, 52.5, 37, 58)), ('Miss Tiltons Schlüsselbund†', (71, 58, 83, 70)),
  ('Altes Schiffsmodell†', (63, 15, 100, 36))], [('Der Handkoffer', (59, 65, 69, 77)), ('Miss Tilton', (71, 37, 95, 57))])
tippflaechen(IN[9], [('Schiffsfernrohr', (63.1, 48, 89, 52.1), (43, 52.1, 89, 63), (50, 63, 88, 90)), ('Teufelsriff', (33, 29, 62, 44)), ('Obeds Ruderboot', (37, 45, 68, 48), (37, 45, 63, 52)), ('Aufgehender Mond', (73, 28, 87, 37)),
  ('Gestalt, die ins Wasser taucht', (64, 37.2, 82, 45))], [('Der kleine Zadok', (18, 55, 48, 92)), ('Eine Laterne', (36, 79, 47, 93))])
