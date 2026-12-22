# Erzeugt das Buchpaket „poe“: buecher/poe/levels/*.json aus den Drehbüchern (entwuerfe/poe/ bzw. knowledge/claude/) + Spieldaten,
# dazu SVG-Platzhalter unter buecher/poe/bilder/. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Quelle: Poe, Übers. Gisela Etzel (knowledge/poe-band-etzel.md).
import json, os, re, sys, glob
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from drehbuch import lies
from gemeinsam import leiste, brett, stroemung, zahl
from kurshilfe import min_zuege
from platzhalter_k02 import allgemein, marke, KOPF, W, H, X, Y
APP = os.path.join(HIER, '..', '..'); ZIEL = os.path.join(APP, 'buecher', 'poe', 'levels'); BILDER = os.path.join(APP, 'buecher', 'poe', 'bilder')
St = 'stuetzt'

def drehbuch(name):
    for pfad in (f'/mnt/project-files/buecher/poe/texte/drehbuch-{name}.md',):
        if os.path.exists(pfad): return lies(pfad), open(pfad, encoding='utf-8').read()
    raise SystemExit(f'Drehbuch {name} fehlt')

def auswahl(aufgabe, frage, richtig, falsch, tipp, merktext=None, merkMs=8000):
    s = dict(mechanik='auswahl', aufgabe=aufgabe, frage=frage, optionen=[dict(text=richtig, richtig=True)] + [dict(text=t) for t in falsch], tipps=[tipp])
    if merktext: s.update(merktext=merktext, merkMs=merkMs)
    return s

def abfolge(aufgabe, schritte, runden, tipp, ms=1600):
    return dict(mechanik='abfolge', aufgabe=aufgabe, bewegungen=schritte, runden=runden, anzeigeMs=ms, tipps=[tipp])

def ueberzeugen(aufgabe, gegenueber, anzeige, stufen, reaktion, runden, tipp, feste=None):
    s = dict(mechanik='ueberzeugen', aufgabe=aufgabe, gegenueber=gegenueber, anzeige=anzeige, stufen=stufen, reaktion=reaktion,
             runden=[dict(einwand=e, karten=[dict(text=r, richtig=True)] + [dict(text='† ' + f) for f in fa], antwort=a) for e, r, fa, a in runden], tipps=[tipp])
    if feste: s['festeHaltung'] = feste
    return s

def kurs(aufgabe, breite, hoehe, wegpunkte, sperren, puffer, tipp, hinweis):
    k = dict(mechanik='kurs', aufgabe=aufgabe, breite=breite, hoehe=hoehe, wegpunkte=[dict(x=x, y=y, name=n) for x, y, n in wegpunkte],
             sperren=[dict(x=x, y=y, kurz=kz, name=n) for x, y, kz, n in sperren], zuglimitPuffer=puffer, rasterHinweis=hinweis, tipps=[tipp])
    k['minZuege'] = min_zuege(k)
    return k

def suchbild(aufgabe, ziele, stoerer, tipp, fehl='Hier ist nichts zu finden.', frei=None):
    return dict(mechanik='suchbild', aufgabe=aufgabe, ziele=[dict(id=f'z{i}', name=n, x=x, y=y, r=r) for i, (n, x, y, r) in enumerate(ziele, 1)],
                stoerer=[dict(name=n, x=x, y=y, r=r) for n, x, y, r in stoerer], freiflaechen=frei or [], freiText='Hier ist nichts Besonderes.', fehlText=fehl, tipps=[tipp])

# ------------------------------------------------------------------ Der Goldkäfer
GK = {}
GK[1] = dict(sternzeit=50, schritte=[
 stroemung('Wo liegt es? Wische jede Karte in ihr Fach – oder tippe das Fach an.', [('insel', 'Sullivans Insel', '🏝'), ('charleston', 'Charleston', '🏛'), ('orleans', 'Neu-Orleans', '⚜')],
  [('Myrtendickicht, 15 bis 20 Fuß hoch', 'insel'), ('Fort Moultrie am Westende', 'insel'), ('Stachlige Zwergpalme', 'insel'), ('Sommerhäuser von Charlestoner Bürgern', 'insel'),
   ('Harter weißer Strand', 'insel'), ('Legrands Hütte nahe der Ostküste', 'insel'), ('Die Wohnung des Freundes, neun Meilen entfernt', 'charleston'), ('Die Heimat von Legrands Vätern', 'orleans')],
  '† Fast alles gehört zur Insel. Der Freund wohnt in Charleston, Legrands Familie stammt aus Neu-Orleans.', tempo=4),
 auswahl('Präge dir Legrands Beschreibung ein. Gleich verschwindet sie.', 'Welcher Käfer ist es?', 'Zwei kleine schwarze Punkte an einem Ende des Rückens, ein größerer am anderen Ende',
  ['Drei gleich große schwarze Punkte in einer Reihe', 'Ein großer Punkt oben, zwei kleine Punkte unten an der Seite'],
  '† An einem Ende zwei kleine Punkte, am anderen ein einziger größerer.',
  merktext='„Er ist von leuchtender Goldfarbe, etwa so groß wie eine Walnuss, mit zwei schwarzen Punkten an einem Ende des Rückens und einem einzigen größeren am andern Ende.“')])
GK[2] = dict(schritte=[abfolge('Was geschah an jenem Abend? Merke dir die Abfolge.',
  ['Legrand findet kein Papier', 'Er zeichnet auf einem Fetzen aus der Westentasche', 'Er reicht das Blatt dem Freund am Feuer', 'Der Neufundländer springt den Freund an',
   'Der Freund sieht einen Totenkopf', 'Legrand will das Blatt ins Feuer werfen', 'Er wird rot und dann bleich', 'Er prüft das Blatt mit einer Kerze auf einem Schiffskoffer',
   'Er schließt es mit dem Notizbuch ins Schreibpult'], [3, 6, 9], '† Erst die Zeichnung, dann der Hund, dann der Totenkopf. Am Ende verschwindet das Blatt im Schreibpult.')])
GK[3] = dict(schritte=[brett('Wer berichtet es? Lege jede Karte auf Jupiters Bericht, auf Legrands Brief oder auf „beide“.',
  [('jupiter', 'Jupiter erzählt'), ('brief', 'Legrand schreibt'), ('beide', 'Beide berichten es')],
  [('Er spricht im Schlaf von Gold', 'jupiter'), ('Er macht Zeichen auf einer Tafel', 'jupiter'), ('Er geht mit gesenktem Kopf umher', 'jupiter'), ('Der Käfer hat ihn gebissen', 'jupiter'),
   ('Er hat nichts Neues für seine Sammlung gefunden', 'brief'), ('„Kommen Sie heute Abend, es ist von größter Wichtigkeit“', 'brief'),
   ('Er ist nicht ganz wohl', 'beide'), ('Er war einen ganzen Tag fort, allein in den Bergen', 'beide'), ('Jupiter wacht sorgsam über ihn', 'beide')],
  '† Was Jupiter beobachtet hat, steht nicht im Brief. Was beide sagen: krank, einen Tag fort, Jupiters Sorge.', art=St)])
GK[4] = dict(schritte=[ueberzeugen('Antworte Legrand so, wie sein Freund es tut. Antwortkarte antippen oder nach oben wischen.', 'Legrand', 'Fassung des Freundes†',
  ['besorgt†', 'ratlos†', 'Versprechen'], 'Legrand lächelt nur.†', [
  ('Ich schickte nach Ihnen, damit Sie mir auf dem Glücksweg helfen, den das Schicksal und der Käfer zeigen.', 'Sie sind leidend. Gehen Sie ins Bett, ich bleibe ein paar Tage bei Ihnen.',
   ['Wie viel Gold bekomme ich davon?', 'Dann gehen wir sofort, ohne Werkzeug.'], 'Fühlen Sie meinen Puls!'),
  ('Fühlen Sie meinen Puls! (Kein Fieber.)', 'Man kann krank sein, auch ohne Fieber zu haben.', ['Dann sind Sie gesund, und alles ist gut.', 'Ihr Puls ist viel zu schnell.'],
   'Ich fühle mich so wohl, wie es bei dieser Aufregung nur geht. Nehmen Sie mir die Aufregung ab.'),
  ('Jupiter und ich wandern in die Hügel. Wir brauchen einen Menschen, dem wir vertrauen. Sie sind der einzige.', 'Bei einem so unsinnigen Vorhaben übernehme ich keine Rolle.',
   ['Ich komme gern, ich liebe Wanderungen.', 'Nehmen Sie lieber Leutnant G. mit.'], 'Tut mir leid. Dann müssen wir es allein versuchen.'),
  ('Dann müssen wir es allein versuchen.', 'Wie lange? Versprechen Sie mir, danach heimzukehren und meinem Rat zu folgen.', ['Gut, dann warte ich hier.', 'Ich hole den Arzt aus Charleston.'],
   'Ja, ich verspreche es! Und nun lassen Sie uns gehen.')],
  '† Der Freund sorgt sich um Legrands Gesundheit. Er lehnt erst ab und verlangt dann ein Versprechen.', feste='Legrand: entschlossen')])
GK[5] = dict(schritte=[kurs('Zum Tulpenbaum: Ziehe den Weg von 1 bis 6 nach Nordwesten. Schluchten, Felsblöcke und Gestrüpp versperren den Weg.', 7, 11,
  [(6, 10, 'Landestelle am Ufer'), (5, 7, 'Höhe am Ufer'), (4, 5, 'Wegzeichen†'), (2, 6, 'Wegzeichen†'), (1, 3, 'Rand der Hochebene'), (0, 0, 'Tulpenbaum')],
  [(4, 9, 'S', 'Schlucht'), (4, 8, 'S', 'Schlucht'), (5, 6, 'F', 'Felsblock an einem Baum'), (3, 6, 'S', 'Schlucht'), (3, 5, 'S', 'Schlucht'),
   (1, 5, 'F', 'Felsblock an einem Baum'), (2, 3, 'B', 'Brombeergestrüpp'), (0, 2, 'B', 'Brombeergestrüpp'), (2, 1, 'B', 'Brombeergestrüpp')],
  5, '† Folge Legrand nach Nordwesten: von unten rechts nach oben links. Durch das Gestrüpp führt nur der Weg, den Jupiter mit der Sichel bahnt.', '† Wegzeichen und Lage der Hindernisse vereinfacht')])
GK[6] = dict(schritte=[
 zahl('Jupiter zählt die Hauptäste.', 'Fünf große Äste sind unter Jupiter. Er steigt noch einen Ast höher. Auf dem wievielten Ast ist er jetzt?', '5 + 1 + 1 =', '. Ast', 7, 'Er sitzt auf dem sechsten, darunter sind fünf. Einer höher …'),
 auswahl('Legrand ruft: „Suche das linke Auge des Schädels!“', 'Jupiter denkt an seine tägliche Arbeit. Woran findet er seine linke Seite?', 'Mit der linken Hand hackt er Holz.', ['An der Sonne, die links untergeht.', 'Am Käfer, der links hängt.'],
  '† Legrand fragt, ob er rechts und links unterscheiden kann. Jupiter denkt an seine Arbeit.')])
GK[7] = dict(schritte=[
 leiste('Legrands Messung: Lege die Schritte in die richtige Reihenfolge.',
  ['Der Käfer hängt durch das Auge des Schädels herab', 'Unter dem Käfer einen Kreis mähen', 'Einen Pflock dort einschlagen, wo der Käfer fiel', 'Bandmaß vom nächsten Punkt des Stammes zum Pflock spannen',
   'In derselben Richtung fünfzig Fuß weiter messen', 'Zweiter Pflock, Kreis von vier Fuß Durchmesser', 'Graben'], [], '† Erst der Käfer, dann die Messung vom Stamm durch den Pflock, ganz am Ende das Graben.'),
 zahl('Zwei Stunden graben.', 'Erst fünf Fuß, dann noch zwei Fuß tiefer. Wie tief ist die Grube?', '5 + 2 =', 'Fuß', 7, 'Zähle beides zusammen.')])
GK[8] = dict(schritte=[brett('Die Kiste: Lege jede Angabe auf ihre Tafel. Zwei Karten gehören nicht zur Kiste.',
  [('laenge', 'Länge'), ('breite', 'Breite'), ('tiefe', 'Tiefe'), ('ringe', 'Ringe'), ('verschluss', 'Verschluss')],
  [('Dreieinhalb Fuß', 'laenge'), ('Drei Fuß', 'breite'), ('Zweieinhalb Fuß', 'tiefe'), ('Sechs Eisenringe, drei auf jeder Seite', 'ringe'), ('Zwei Schiebebolzen', 'verschluss')],
  '† Die längste Angabe ist die Länge, die kürzeste die Tiefe.', art=St)])
GK[8]['schritte'][0]['karten'] += [dict(text=t, passt=[]) for t in ('Fünfzig Fuß', 'Vier Fuß')]
GK[8]['schritte'][0]['minZuege'] = 5
GK[9] = dict(schritte=[leiste('Zweimal durch die Nacht: Lege jedes Ereignis auf seine Uhrzeit.',
  ['Mit der Kiste in der Hütte angekommen', 'Rast und Nachtmahl', 'Mit drei Säcken wieder an der Grube', 'Mit dem Rest des Schatzes zurück in der Hütte'], [],
  '† Erst heim mit der Kiste, dann Rast, dann zurück mit den Säcken, am Ende das Morgenrot.', labels=['1 Uhr', 'bis 2 Uhr', 'kurz vor 4 Uhr', 'Sonnenaufgang'])])
GK[10] = dict(sternzeit=70, schritte=[
 stroemung('Sortiere den Schatz: Wische jede Karte in ihr Fach – oder tippe das Fach an. Was nicht in der Kiste war, gehört zu „nicht vorhanden“.',
  [('muenzen', 'Münzen', '🪙'), ('steine', 'Edelsteine', '💎'), ('gold', 'Goldschmuck und Gerät', '⚱'), ('nicht', 'Nicht vorhanden', '∅')],
  [('Französische, spanische und deutsche Goldmünzen', 'muenzen'), ('Englische Guineen', 'muenzen'), ('Spielmarken', 'muenzen'), ('110 Diamanten', 'steine'), ('18 Rubine', 'steine'),
   ('310 Smaragde', 'steine'), ('21 Saphire', 'steine'), ('Ein Opal', 'steine'), ('Etwa 200 Ringe und Ohrringe', 'gold'), ('83 Kruzifixe', 'gold'), ('5 goldene Weihrauchbecken', 'gold'),
   ('Eine goldene Punschbowle', 'gold'), ('197 goldene Uhren', 'gold'), ('Silbermünzen', 'nicht'), ('Amerikanisches Geld', 'nicht')],
  '† Silber und amerikanisches Geld waren nicht dabei. Spielmarken zählen zu den Münzen.', tempo=2.5),
 dict(zahl('Bonus†: Die Edelsteine', 'Wie viele Edelsteine sind es zusammen?', '110 + 18 + 310 + 21 + 1 =', 'Steine', 460, 'Diamanten, Rubine, Smaragde, Saphire und der Opal.'), bonus=True, perlen=1)])
GK[11] = dict(schritte=[
 leiste('Legrands Kette: Ordne, wie er zum Pergament kam und was es zeigte.',
  ['Am Festland zwickt der Käfer Legrand in den Finger', 'Jupiter hebt ein Stück aus dem Sand und wickelt den Käfer hinein', 'Daneben liegen die Reste eines alten Langbootes',
   'Leutnant G. nimmt den Käfer mit, das Pergament bleibt in Legrands Tasche', 'Am Abend zeichnet Legrand auf das Pergament', 'Der Hund springt, das Blatt kommt nahe ans Feuer',
   'Die Hitze macht den Totenkopf sichtbar', 'Weiter erhitzt: In der Gegenecke erscheint ein Zicklein'], [],
  '† Erst der Fund am Strand, dann der Abend am Feuer. Die Hitze macht sichtbar, was vorher unsichtbar war.'),
 auswahl('Kapitän Kidd', 'Warum steht das Zicklein für Kapitän Kidd?', 'Zicklein heißt auf Englisch kid.', ['Kidd hielt Ziegen an Bord.', 'Das Zicklein ist ein Piratenzeichen.'],
  '† Das Zeichen ist ein Wortspiel: Name und Bild klingen gleich.')])
GEHEIM = '53††+305))6*;4826)4†.)4†);806*;48+8II60))85;1†(;:†*8+83(88)5*+;46(;88*96*?;8)*†(;485);5*+2:*†(;4956*2(5*–4)8II8*;4069285);)6+8)4††;1(†9;48081;8:8†1;48+85;4)485+528806*81(†9;48;(88;4(†?34;48)4†;161;:188;†?;'
GK[12] = dict(sternzeit=180, schritte=[dict(mechanik='entziffern',
  aufgabe='Entziffere die Geheimschrift wie Legrand. Tippe ein Zeichen an, um es zu zählen.', geheim=GEHEIM,
  schritte=[
   dict(frage='Im Englischen ist e der häufigste Buchstabe. Welches Zeichen kommt am öftesten vor?', optionen=['8', ';', '4'], richtig=0, neu={'8': 'e'},
        erklaerung='Die 8 steht dreiunddreißigmal da. Sie ist das e.'),
   dict(frage='Die Folge ;48 steht siebenmal da und endet auf e. Welches häufige englische Wort ist es?', zeigen=';48', optionen=['the', 'she', 'tie'], richtig=0, neu={';': 't', '4': 'h'},
        erklaerung='; ist t, 4 ist h.'),
   dict(frage='Welches Wort passt?', zeigen=';(88', optionen=['tree', 'thee', 'tyre'], richtig=0, neu={'(': 'r'}, erklaerung='tree, Baum: ( ist r.'),
   dict(frage='Welches Wort passt?', zeigen=';4(†?34', optionen=['through', 'thought', 'thrush'], richtig=0, neu={'†': 'o', '?': 'u', '3': 'g'}, erklaerung='through, durch: † ist o, ? ist u, 3 ist g.'),
   dict(frage='Welches Wort passt?', zeigen='+83(88', optionen=['degree', 'agreed', 'decree'], richtig=0, neu={'+': 'd'}, erklaerung='degree, Grad: + ist d.'),
   dict(frage='Welches Wort passt?', zeigen=';46(;88*', optionen=['thirteen', 'thirties', 'fourteen'], richtig=0, neu={'6': 'i', '*': 'n'}, erklaerung='thirteen, dreizehn: 6 ist i, * ist n.'),
   dict(frage='Ganz am Anfang: Welcher Buchstabe fehlt?', zeigen='53††+', optionen=['a', 'i', 'o'], richtig=0, neu={'5': 'a'}, erklaerung='A good, ein gutes: 5 ist a.')],
  klartext='A good glass in the bishop\'s hostel in the devil\'s seat forty-one degrees and thirteen minutes northeast and by north main branch seventh limb east side shoot from the left eye of the death\'s-head a bee line from the tree through the shot fifty feet out.',
  deutsch='Ein gutes Glas in des Bischofs Haus in des Teufels Sitz einundvierzig Grad und dreizehn Minuten nordöstlich und gen Nord Hauptast siebenter Arm Ostseite schieße durch linkes Auge des Totenkopfes eine Meßschnur von dem Baum durch den Schuß fünfzig Fuß hinaus.',
  schluessel=None,
  tipps=['† Setze die schon bekannten Buchstaben ein und probiere jedes Wort: Nur eines passt an allen Stellen.'])])
def _schluessel(st):
    t = re.findall('II|.', st['geheim']); b = re.sub('[^a-z]', '', st['klartext'].lower()); k = {}
    assert len(t) == len(b), 'Geheimschrift und Klartext ungleich lang'
    for z, c in zip(t, b): assert k.setdefault(z, c) == c, f'Zeichen {z} doppelt belegt'
    for s in st['schritte']:
        for z, c in s['neu'].items(): assert k[z] == c, f'Schritt setzt {z}={c}, Schlüssel sagt {k[z]}'
    st['schluessel'] = k
_schluessel(GK[12]['schritte'][0])
GK[13] = dict(schritte=[brett('Was bedeutet es? Lege jede Erklärung auf ihren Teil der Botschaft.',
  [('glas', 'Ein gutes Glas'), ('haus', 'In des Bischofs Haus'), ('sitz', 'In des Teufels Sitz'), ('grad', '41 Grad 13 Minuten, nordöstlich und gen Nord'),
   ('ast', 'Hauptast, siebenter Arm, Ostseite'), ('schuss', 'Schieße durch linkes Auge, Linie fünfzig Fuß hinaus')],
  [('Ein Fernrohr (Seeleute sagen „Glas“)', 'glas'), ('Bessops Fels', 'haus'), ('Der schmale Vorsprung, auf dem man nur an einer Stelle sitzen kann', 'sitz'),
   ('Höhenwinkel über dem Horizont und Kompassrichtung', 'grad'), ('Der Platz des Schädels im Baum', 'ast'), ('Den Käfer durch das Auge fallen lassen und vom Stamm weitermessen', 'schuss')],
  '† Das Glas schaut man an, das Haus ist ein Ort, der Sitz ein Platz darauf. Gradzahlen richten das Fernrohr aus.', art=St)])

# ------------------------------------------------------------------ Der entwendete Brief
BR = {}
BR[1] = dict(schritte=[brett('Was weiß man? Lege jede Karte auf ihre Tafel. Eine Karte passt nirgends.',
  [('was', 'Gestohlen wurde'), ('wer', 'Der Dieb'), ('woher', 'Woher man weiß, dass er den Brief noch hat'), ('macht', 'Seine Macht')],
  [('Ein Brief von höchster Wichtigkeit aus den königlichen Gemächern', 'was'), ('Minister D., bei der Tat beobachtet', 'wer'),
   ('Folgen, die eintreten müssten, wenn er ihn aus der Hand gäbe, sind nicht eingetreten', 'woher'), ('Ein Übergewicht über eine erlauchte Person, deren Ehre auf dem Spiel steht', 'macht')],
  '† Der Präfekt sagt es diplomatisch: Gestohlen ist ein Brief, der Dieb ist bekannt, und weil nichts geschehen ist, hat er ihn noch.', art=St)])
BR[1]['schritte'][0]['karten'].append(dict(text='Eine Mordgeschichte', passt=[]))
BR[2] = dict(schritte=[abfolge('Der Diebstahl im Boudoir: Merke dir, wie der Minister vorging.',
  ['D. erblickt das Papier', 'Er erkennt die Handschrift der Adresse', 'Er bemerkt die Verwirrung und errät das Geheimnis', 'Er erledigt rasch einige Geschäfte',
   'Er zieht einen ähnlichen Brief hervor und tut, als lese er', 'Er legt ihn dicht neben den anderen', 'Er spricht eine Viertelstunde über Staatsangelegenheiten',
   'Er nimmt beim Abschied den fremden Brief mit', 'Sein eigener, unwichtiger Brief bleibt liegen'], [3, 6, 9], '† Erst sehen und erraten, dann der zweite Brief, dann Geduld, am Ende der Tausch.')])
BR[3] = dict(schritte=[brett('Womit wurde geprüft? Lege jede Karte auf das Werkzeug der Polizei.',
  [('nadel', 'Lange dünne Nadeln'), ('glas', 'Vergrößerungsglas und Mikroskop'), ('messen', 'Messen'), ('blaettern', 'Aufnehmen und durchblättern')],
  [('Stuhlsitze', 'nadel'), ('Frisch gebundene Bücher', 'nadel'), ('Stuhlleisten und Fugen der Möbel', 'glas'), ('Jeder Quadratzoll von Wand und Boden in nummerierten Feldern', 'glas'),
   ('Bodenbretter unter den Teppichen', 'glas'), ('Raum in Schreibtischen und Kommoden', 'messen'), ('Dicke der Buchdeckel', 'messen'), ('Jedes Buch, Seite um Seite', 'blaettern'),
   ('Alle Papierstöße und Päckchen', 'blaettern')], '† In Polster sticht man, Fugen braucht man vergrößert, Geheimfächer findet man durch Nachmessen.', art=St)])
BR[4] = dict(schritte=[ueberzeugen('Bringe den Präfekten dazu, zu zahlen, wie Dupin es tut. Antwortkarte antippen oder nach oben wischen.', 'Der Präfekt', 'Haltung des Präfekten†',
  ['ungeduldig†', 'betroffen†', 'unterschreibt'], 'Der Präfekt schnauft ungeduldig.†', [
  ('Ich habe, Ihrem Rat folgend, noch einmal alles durchsucht. Umsonst.', 'Wie groß, sagten Sie, ist die Belohnung?', ['Dann suchen Sie ein drittes Mal.', 'Dann ist der Brief verbrannt.'],
   'Sehr groß. Ich selbst würde dem, der ihn mir verschafft, fünfzigtausend Franken geben.'),
  ('Mehr als ich getan habe, kann ich nicht tun.', 'Sie haben noch nicht Ihr Äußerstes getan. Sie könnten Rat einholen.', ['Dann geben Sie den Fall ab.', 'Lassen Sie den Minister verhaften.'],
   'Wie, was meinen Sie denn?'),
  ('Zum Henker mit Abernethy!', 'Ein Geizhals wollte Abernethy umsonst befragen. „Was würden Sie verordnen?“ – „Ärztlichen Rat natürlich!“', ['Abernethy war ein berühmter Polizist.', 'Vergessen wir Abernethy.'],
   'Ich bin ja ganz willig, Rat zu nehmen und dafür zu bezahlen.'),
  ('Ich würde dem, der mir hilft, fünfzigtausend Franken geben.', 'Dann schreiben Sie mir die Summe hierher. Wenn Sie unterzeichnet haben, gebe ich Ihnen den Brief.',
   ['Das ist zu wenig für mich.', 'Dann suche ich ihn morgen für Sie.'], '(Der Präfekt unterschreibt sprachlos.)')],
  '† Dupin fragt nach dem Geld und erzählt eine Geschichte über Rat, der bezahlt werden muss.')])
BR[5] = dict(sternzeit=40, schritte=[
 auswahl('Gerade oder ungerade, Runde 1', 'Ein ganz einfältiger Gegner hatte eben eine gerade Zahl, und du hast verloren. Was rätst du jetzt?', 'Ungerade',
  ['Gerade'], '† Der Einfältige wechselt nur einmal: von gerade zu ungerade.'),
 auswahl('Gerade oder ungerade, Runde 2', 'Ein etwas schlauerer Gegner hat gehört, dass du ungerade gesagt hast. Wechseln hält er für zu einfach. Was rätst du?', 'Gerade',
  ['Ungerade'], '† Der Schlauere bleibt bei der geraden Zahl.'),
 auswahl('Das Spiel auf der Landkarte', 'Ein Spieler nennt einen Namen auf einer Landkarte, der andere muss ihn finden. Welchen Namen wählt ein Kenner?',
  'Ein Wort in großen Buchstaben, das sich über die ganze Karte zieht', ['Den Namen mit der kleinsten Schrift, den man kaum lesen kann', 'Einen Namen genau in der Mitte der Karte'],
  '† Anfänger wählen die kleinste Schrift. Der Kenner nimmt das große Wort, das gerade wegen seiner Größe übersehen wird.')])
BR[6] = dict(sternzeit=90, schritte=[
 suchbild('Dupins zweiter Blick: Tippe das Versteck an.', [('Kartenhalter über dem Kaminsims', 64, 31, 10)],
  [('Schreibtisch', 50, 58, 8), ('Musikinstrumente', 70, 44, 5), ('Bücher', 56, 44, 5), ('Briefstapel auf dem Schreibtisch', 43, 54, 5)],
  '† Gesucht ist etwas Unauffälliges: ein zerfetzter Pappständer an einem blauen Band über dem Kamin.', fehl='Hier hat Dupin schon genau hingesehen.'),
 brett('Beschreibung oder Kartenhalter? Der Präfekt sucht einen sauberen Brief ans Königshaus mit vornehmem Siegel. Im Kartenhalter ist alles anders, nur die Größe passt. Ordne die Karten zu.',
  [('praefekt', 'Beschreibung des Präfekten'), ('halter', 'Brief im Kartenhalter'), ('beide', 'Bei beiden gleich')],
  [('Kleines rotes Siegel mit dem Wappen der Familie V.', 'praefekt'), ('Kräftige, kühne Schrift, an ein Mitglied des Königshauses', 'praefekt'),
   ('Großes schwarzes Siegel mit dem Buchstaben D.', 'halter'), ('Zierliche Damenhandschrift, an den Minister selbst', 'halter'), ('Schmutzig, zerknittert, fast durchgerissen', 'halter'),
   ('Ränder nach der falschen Seite umgebrochen', 'halter'), ('Das Format', 'beide')],
  '† Der Brief im Kartenhalter ist in allem das Gegenteil, nur nicht im Format.', art=St)])
BR[6]['schritte'][1]['zuglimitPuffer'] = 1

# ------------------------------------------------------------------ Hinab in den Maelström
MS = {}
MS[1] = dict(schritte=[brett('Die Inseln vor dem Helseggen: Lege jeden Namen dorthin, wo der Fischer ihn zeigt.',
  [('fern', 'Weit draußen'), ('nah', 'Zwei Meilen näher am Land'), ('nord', 'Eine Meile nordwärts'), ('zwischen', 'Zwischen Moskoe und Vurrgh')],
  [('Vurrgh', 'fern'), ('Moskoe', 'nah'), ('Ambaaren', 'nord'), ('Otterholm', 'zwischen'), ('Flimen', 'zwischen'), ('Sandflesen', 'zwischen'), ('Stockholm', 'zwischen')],
  '† Vurrgh ist die ferne Insel, Moskoe die nähere. Vier Namen liegen dazwischen.', art=St)])
MS[2] = dict(schritte=[abfolge('Der Strudel erwacht: Merke dir, wie sich das Meer verändert.',
  ['Das Meer klatscht kurz und zornig nach allen Seiten', 'Es wird zu einer Strömung nach Osten', 'In fünf Minuten tobt der Ozean bis Vurrgh', 'Unzählige Wirbel zwischen Moskoe und der Küste',
   'Die Oberfläche wird glatter, die Wirbel verschwinden', 'Lange Schaumstreifen verbinden sich', 'Ein einziger Wirbel, über eine Meile breit', 'Seine schwarze Wand neigt sich und heult'],
  [3, 5, 8], '† Erst Unruhe, dann Strömung, dann viele kleine Wirbel – und am Ende ein einziger großer.')])
MS[3] = dict(schritte=[kurs('Überfahrt im Totwasser: Ziehe den Weg vom Ankerplatz weit oberhalb des Strudels zu den Fischplätzen. Nur eine Viertelstunde Zeit!', 7, 11,
  [(6, 9, 'Ankerplatz in der Bucht'), (4, 2, 'Über den Hauptkanal, weit oberhalb'), (0, 5, 'Fischplatz bei Otterholm')],
  [(2, 5, 'M', 'Strudel des Moskoeström'), (3, 5, 'M', 'Strudel des Moskoeström'), (2, 6, 'M', 'Strudel des Moskoeström'), (3, 6, 'M', 'Strudel des Moskoeström'),
   (2, 4, 'M', 'Strudel des Moskoeström'), (3, 4, 'M', 'Strudel des Moskoeström'), (4, 5, 'M', 'Strudel des Moskoeström'), (1, 5, 'M', 'Strudel des Moskoeström'),
   (0, 7, 'V', 'Klippen vor Vurrgh'), (1, 8, 'V', 'Klippen vor Vurrgh'), (0, 8, 'V', 'Klippen vor Vurrgh'), (5, 3, 'B', 'Brandung an den Felsen')],
  3, '† Fahre zuerst nach Norden über den Kanal, weit weg vom Strudel, und dann nach Westen zum Fischplatz.', '† Lage von Inseln und Strudel vereinfacht')])
MS[4] = dict(schritte=[
 leiste('Der zehnte Juli: Ordne, was nach dem Ankerlichten geschah.',
  ['Frischer Wind von Steuerbord, eilige Fahrt', 'Eine Brise vom Helseggen treibt sie zurück', 'Am Horizont eine kupferfarbene Wolke', 'Der Wind legt sich, Totenstille',
   'In einer Minute ist der Sturm da', 'In zwei Minuten ist der Himmel schwarz', 'Beim ersten Stoß gehen die Masten über Bord', 'Der ältere Bruder ruft: „Moskoeström!“'], [],
  '† Erst guter Wind, dann der seltsame Gegenwind, die Wolke, die Stille – und dann der Sturm.'),
 auswahl('Die Uhr im Mondlicht', 'Die Uhr ist stehengeblieben. Sie zeigt sieben. Was bedeutet das?', 'Es ist längst später. Das Totwasser ist vorbei.',
  ['Es ist sieben, sie haben noch eine Stunde.', 'Die Uhr ist nur nass geworden, sonst nichts.'], '† Um sieben lichteten sie den Anker. Seitdem ist viel Zeit vergangen.')])
MS[5] = dict(sternzeit=45, schritte=[suchbild('Im Trichter: Tippe alles an, was mit dem Boot kreist.',
  [('Schiffstrümmer', 82, 18, 8), ('Bauholz', 21, 34, 9), ('Baumstamm', 18, 84, 8), ('Hausrat', 64, 76, 5), ('Kiste', 22, 79, 7), ('Fass', 69, 29, 6), ('Fass', 82, 73, 7), ('Dauben', 68, 80, 6)],
  [('Regenbogen über dem Nebel', 55, 58, 10), ('euer eigenes Boot', 80, 41, 7)],
  '† Gesucht ist alles Treibgut an der Wand des Trichters – nicht das eigene Boot und nicht der Regenbogen in der Tiefe.', fehl='Das treibt nicht mit dem Boot.')])
MS[5]['schritte'][0]['bild'] = 'buecher/poe/bilder/ms_05b_der-trichter.webp'

# Tippflächen nach dem echten Bild: ganze Gegenstände als Rechtecke (x0, y0, x1, y1 in Bild-%)
def _flaechen(schritt, ziele, stoerer):
    def f(e):
        n, boxen = e
        boxen = boxen if isinstance(boxen, list) else [boxen]
        fl = [dict(x=a, y=b, w=round(c - a, 1), h=round(d - b, 1)) for a, b, c, d in boxen]
        r = round(max(3, min(fl[0]['w'] / 2, fl[0]['h'] / 2 * 16 / 9)), 1)  # Ersatzkreis für ältere Spielfassungen
        return dict(name=n, x=round(fl[0]['x'] + fl[0]['w'] / 2, 1), y=round(fl[0]['y'] + fl[0]['h'] / 2, 1), r=r, flaechen=fl)
    schritt['ziele'] = [dict(id=f'z{i}', **f(e)) for i, e in enumerate(ziele, 1)]
    schritt['stoerer'] = [f(e) for e in stoerer]

_flaechen(BR[6]['schritte'][0],
  [('Kartenhalter über dem Kaminsims', (54, 22, 74, 41))],
  [('der Schreibtisch', (35, 53, 62, 65)), ('Musikinstrumente', (63, 40, 76, 47)), ('Bücher', (50, 40, 62, 47)), ('der Briefstapel auf dem Schreibtisch', (37, 49, 47, 56))])
_flaechen(MS[5]['schritte'][0],
  [('Schiffstrümmer', [(73, 15, 89, 21), (76.5, 82, 93, 90), (85, 26, 93, 34)]), ('Bauholz', [(9, 12, 40, 23.5), (11, 28, 31, 39.5), (50, 13.5, 63, 18.5)]),
   ('Baumstamm', [(4, 78, 16, 84), (14, 83, 31, 87.5)]), ('Hausrat', (63, 72, 69, 75.5)), ('Kiste', (15, 75.5, 30, 82)), ('Fass', (65.5, 27, 72.5, 31)),
   ('Fass', (76.5, 72, 87.5, 77)), ('Fass', (5, 63, 14.5, 68.5)), ('Dauben', [(59.5, 78.5, 75.5, 82.5), (43.5, 76, 59.5, 80), (77, 63, 90, 67.5), (87, 54, 95, 63.5)])],
  [('der Regenbogen über dem Nebel', (35, 50, 80, 62)), ('euer eigenes Boot', (74, 36, 89, 46))])
MS[6] = dict(sternzeit=60, schritte=[
 stroemung('Sinkt es schneller oder langsamer? Wische jede Karte – oder tippe das Fach an.', [('schnell', 'Schneller', '⬇'), ('langsam', 'Langsamer', '〰')],
  [('Der größere von zwei gleich geformten Gegenständen', 'schnell'), ('Der kleinere von zwei gleich geformten Gegenständen', 'langsam'), ('Eine Kugel neben einem gleich großen Ding anderer Form', 'schnell'),
   ('Ein Zylinder, z. B. ein Fass, neben einem gleich großen Ding anderer Form', 'langsam'), ('Das Wrack des holländischen Handelsschiffs neben der Fichte', 'schnell'),
   ('Fässer, Rahen und Masten, an denen das Boot jede Runde vorbeikommt', 'langsam')], '† Groß und kugelig sinkt schnell, klein und länglich wie ein Fass langsam.', tempo=2),
 auswahl('Die Entscheidung', 'Was tut der Fischer?', 'Er bindet sich an das Wasserfass, schneidet es los und springt ins Meer.',
  ['Er hält sich weiter am Boot fest.', 'Er klettert die Wand des Trichters hinauf.'], '† Was sinkt am langsamsten? Daran hält er sich.')])

# ------------------------------------------------------------------ Wissen (Feld „notiz“: Buchfakten zum Nachlesen)
WISSEN = {
 'gk': {1: 'Die Insel (Teil 1): Sullivans Insel liegt bei Charleston, ist etwa drei Meilen lang und nirgends breiter als eine Viertelmeile. Am Westende, wo Fort Moultrie steht, wächst die stachlige Zwergpalme. Dort stehen auch einige Holzhäuser, Sommerwohnungen von Charlestoner Bürgern. Der ganze übrige Teil der Insel, mit Ausnahme des harten weißen Strandes, ist von Myrte bewachsen, oft fünfzehn bis zwanzig Fuß hoch. Legrands Hütte steht im Myrtendickicht nahe der Ostküste. Er hat Neu-Orleans, die Heimat seiner Väter, verlassen. Der Freund wohnt in Charleston, neun Meilen von der Insel.',
        2: 'Der Abend (Teil 1): Legrand findet kein Papier und zeichnet auf einem Fetzen aus der Westentasche. Er reicht die Zeichnung dem Freund am Feuer. Da stürmt der Neufundländer herein und legt dem Freund die Pfoten auf die Schultern. Danach sieht der Freund auf dem Blatt einen Totenkopf. Legrand will das Blatt ins Feuer werfen, da fällt sein Blick darauf: Er wird glühend rot, dann bleich. Er setzt sich mit einer Kerze auf einen Schiffskoffer und prüft das Blatt. Dann legt er es ins Notizbuch und verschließt beides im Schreibpult.',
        3: 'Jupiter erzählt (Teil 1): Legrand geht mit gesenktem Kopf umher, ist weiß wie eine Gans, macht Figuren auf einer Tafel, ist einmal bei Sonnenaufgang fort und den ganzen Tag weg gewesen, spricht im Schlaf von Gold. Jupiter glaubt, der Käfer habe ihn gebissen. Jupiter wacht sorgsam über ihn.\n\nLegrands Brief: Er sei nicht ganz wohl. Der gute alte Jup quäle ihn mit seiner wohlgemeinten Überwachung. Er habe den Tag allein in den Bergen auf dem Festland verbracht. Für seine Sammlung habe er nichts Neues gefunden. „Kommen Sie … heute Abend … von größter Wichtigkeit.“',
        4: 'Das Gespräch (Teil 2): Legrand: „Ich schickte nach Ihnen, damit ich Ihren Rat und Beistand erhielte.“ Der Freund: Er sei leidend, solle ins Bett gehen, er bleibe ein paar Tage. Legrand: „Fühlen Sie meinen Puls!“ – kein Fieber. Der Freund: „Sie könnten krank sein, auch ohne Fieber zu haben.“ Legrand will mit Jupiter in die Hügel und braucht einen Menschen, dem er vertraut. Der Freund: „Bei einem so unsinnigen Vorhaben kann ich keine Rolle übernehmen.“ – „Dann müssen wir es allein versuchen.“ Der Freund: Wie lange? Ob er verspreche, danach heimzukehren und seinem Rat zu folgen. – „Ja, ich verspreche es!“',
        5: 'Der Weg (Teil 2): Sie setzen über die Bucht, steigen auf die Höhe am Ufer und gehen nach Nordwesten. Legrand prüft unterwegs Wegzeichen. Nach etwa zwei Stunden erreichen sie eine Hochebene nahe dem Gipfel: Felsblöcke lehnen an Bäumen, Schluchten ringsum, dichtes Brombeergestrüpp. Jupiter bahnt mit der Sichel einen Weg zum Tulpenbaum.',
        6: 'Im Baum (Teil 2): „Zähle die Hauptäste auf dieser Seite; wie viele hast du unter dir?“ – „Fünf große Äste unter mir.“ – „Dann geh noch einen Ast höher.“ Danach meldet Jupiter, dass der siebente Ast erreicht ist.\n\nLegrand: „Kannst du deine rechte Hand von der linken unterscheiden?“ Jupiter: Seine linke Hand ist die, mit der er Holz hackt. Legrand: „Du bist linkshändig. Und dein linkes Auge ist auf derselben Seite wie deine linke Hand.“',
        7: 'Die Messung (Teil 2): Legrand mäht unter dem herabhängenden Käfer einen Kreis. Wo der Käfer hinfiel, treibt er einen Pflock ein. Er spannt das Bandmaß vom nächsten Punkt des Stammes zum Pflock und in derselben Richtung fünfzig Fuß weiter. Dort ein zweiter Pflock und ein Kreis von etwa vier Fuß Durchmesser. Dann wird gegraben.\n\nNach zwei Stunden: fünf Fuß tief. Dann erweitert, noch zwei Fuß tiefer.',
        8: 'Die Kiste (Teil 3): drei und einen halben Fuß lang, drei Fuß breit, zwei und einen halben Fuß tief. Auf jeder Seite drei Eisenringe, im Ganzen sechs. Der einzige Verschluss: zwei Schiebebolzen.\n\nZur Messung (Teil 2): fünfzig Fuß weiter vom Pflock, Kreis von vier Fuß Durchmesser.',
        9: 'Die Nacht (Teil 3): Mit der leichteren Kiste kommen sie morgens um ein Uhr in der Hütte an. Sie ruhen bis zwei und halten ihr Nachtmahl. Mit drei großen Säcken treffen sie kurz vor vier wieder an der Grube ein. Als die ersten Strahlen der Morgensonne die Baumspitzen röten, sind sie zurück in der Hütte.',
        10: 'Der Schatz (Teil 3): Mehr als 150.000 Dollar in Münzen. Kein Silberstück, nur alte ausländische Goldmünzen: französisches, spanisches und deutsches Geld, ein paar englische Guineen, einige Spielmarken. Amerikanisches Geld war gar nicht vorhanden. Juwelen: 110 Diamanten, 18 Rubine, 310 Smaragde, 21 Saphire, ein Opal. Dazu etwa 200 Ringe und Ohrringe, etwa 30 Ketten, 83 Kruzifixe, 5 goldene Weihrauchbecken, eine goldene Punschbowle, zwei Schwertgriffe, 197 goldene Uhren.',
        11: 'Legrands Bericht (Teil 3): Der Käfer wurde an der Küste des Festlandes gefunden, etwa eine Meile östlich der Insel. Er kniff Legrand in den Finger. Jupiter hob ein Stück, das fast ganz im Sand lag, auf und wickelte den Käfer hinein. Nicht weit davon lagen die Reste eines Langbootes. Leutnant G. nahm den Käfer mit, das Pergament steckte Legrand ein. Am Abend zeichnete er darauf. Der Hund sprang den Freund an, die Hand mit dem Blatt lag nahe an der Glut. Hitze machte den Totenkopf sichtbar. Weiter erhitzt erschien in der Gegenecke ein Zicklein. Kid heißt auf Englisch Zicklein: Kapitän Kidd.',
        12: 'Legrands Verfahren (Teil 4): Das Wortspiel mit kid gibt es nur im Englischen, also ist die Schrift englisch. Im Englischen ist e der häufigste Buchstabe, the das häufigste Wort. Er zählte alle Zeichen: Die 8 kommt 33-mal vor, ; 26-mal, 4 19-mal. Die Folge ;48 steht siebenmal da. Damit fand er the, tree, through, degree, thirteen und am Anfang A good.',
        13: 'Die Deutung (Teil 4): „Glas“ heißt bei Seeleuten Fernrohr. Bishop’s Hostel: die alte Familie Bessop, vier Meilen nördlich; eine alte Frau führte ihn zu Bessops Fels. An dessen Ostseite ein schmaler Vorsprung wie ein Sessel, auf dem man nur an einer Stelle sitzen kann: des Teufels Sitz. 41 Grad und 13 Minuten ist die Höhe über dem Horizont, nordöstlich und gen Nord die Kompassrichtung. Hauptast, siebenter Arm, Ostseite: der Platz des Schädels im Baum. Durch das linke Auge eine Kugel (den Käfer) fallen lassen und vom Stamm durch den „Schuss“ fünfzig Fuß hinausmessen.'},
 'br': {1: 'Der Bericht des Präfekten: Ein Dokument von höchster Wichtigkeit wurde aus den königlichen Gemächern entwendet. Der Dieb ist bekannt, er wurde bei der Tat beobachtet: Minister D. Man weiß, dass er es noch hat, weil gewisse Folgen nicht eingetreten sind, die eintreten müssten, wenn er es aus der Hand gäbe. Das Papier gibt ihm ein Übergewicht über eine erlauchte Person, deren Ruhe und Ehre gefährdet sind. Der Freund fragte, ob es wieder eine Mordgeschichte sei. „O nein; nichts dergleichen.“',
        2: 'Der Diebstahl: Der Minister erblickt das Papier, erkennt die Handschrift der Adresse, bemerkt die Verwirrung und errät das Geheimnis. Er wickelt einige Geschäfte schnell ab, zieht einen ähnlichen Brief aus der Tasche, öffnet ihn, tut, als lese er, und legt ihn dicht neben den anderen. Er spricht noch etwa fünfzehn Minuten über öffentliche Angelegenheiten. Beim Abschied nimmt er den fremden Brief. Sein eigener, unwichtiger Brief bleibt auf dem Tisch.',
        3: 'Die Suche: Stuhlsitze mit dünnen langen Nadeln, frisch gebundene Bücher der Länge nach mit Nadeln. Stuhlleisten und Verbindungsstellen aller Möbel mit einem starken Vergrößerungsglas. Wände und Böden in nummerierte Felder eingeteilt, jeder Quadratzoll mit dem Mikroskop, auch die Bodenbretter unter den Teppichen. Bei Schreibtischen wird berechnet, ob die Fächer den Raum ausfüllen; die Dicke jedes Buchdeckels wird gemessen. Jedes Buch wird Seite um Seite umgewendet, jeder Stoß und jedes Päckchen geöffnet.',
        4: 'Das Gespräch: G. hat noch einmal alles durchsucht. Dupin fragt: „Wie groß, sagten Sie, ist die Belohnung?“ G. würde selbst fünfzigtausend Franken geben. Dupin: „Sie haben noch nicht Ihr Äußerstes getan … Sie könnten Rat einholen.“ Dann die Geschichte: Ein Geizhals wollte Abernethy umsonst befragen. „Was würden Sie ihm zu nehmen verordnen?“ – „Ärztlichen Rat natürlich!“ G.: Er sei willig, Rat zu nehmen und zu bezahlen. Dupin: „Schreiben Sie mir die Summe hierher. Wenn Sie unterzeichnet haben, werde ich Ihnen den Brief aushändigen.“',
        5: 'Dupins Beispiel: Ein ganz einfältiger Gegner hatte beim ersten Mal eine gerade Zahl; seine Pfiffigkeit reicht nur, jetzt eine ungerade zu nehmen. Also sagt der Junge „ungerade“. Ein etwas schlauerer Gegner hat gehört, dass der Junge „ungerade“ sagte. Wechseln hält er für zu einfach und nimmt wieder eine gerade Zahl. Also sagt der Junge „gerade“.\n\nDas Kartenspiel: Ein Neuling gibt Namen in kleinster Schrift auf. Der Erfahrene wählt Wörter, die in großen Lettern von einem Ende der Karte zum anderen laufen. Die übersieht man gerade wegen ihrer Größe. († Die Namen auf der Karte sind erfunden.)',
        6: 'Das Zimmer: Auf dem großen Schreibtisch lagen Briefe, Papiere, ein paar kleinere Musikinstrumente und Bücher; dort fand Dupin nichts Verdächtiges. Über dem sehr niedrigen Kaminsims hing an einem verstaubten blauen Band von einem Messingknopf ein zerfetzter Kartenhalter aus Pappe mit fünf oder sechs Visitenkarten und einem einzigen Brief.\n\nDer Brief im Kartenhalter: großes schwarzes Siegel mit der Chiffre D., zierliche Damenhandschrift, an den Minister selbst; schmutzig, zerknittert, fast durchgerissen; die Ränder nach der anderen Seite umgebrochen. Laut Beschreibung des Präfekten: kleines rotes Siegel mit dem herzoglichen Wappen der Familie V., kräftige, kühne Aufschrift an ein Mitglied des königlichen Hauses. Nur das Format war ähnlich.'},
 'ms': {1: 'Die Inseln: Fünf, sechs Meilen draußen liegt die ferne Insel Vurrgh. Etwa zwei Meilen näher am Land die kleinere Moskoe. Eine Meile nordwärts Ambaaren. Weiter draußen, zwischen Moskoe und Vurrgh: Otterholm, Flimen, Sandflesen und Stockholm.',
        2: 'Der Strudel erwacht: Das „Hacken“ des Meeres verwandelt sich in eine östliche Strömung, die immer schneller wird. In fünf Minuten tobt der ganze Ozean bis nach Vurrgh. Zwischen Moskoe und der Küste kreist das Wasser in zahllosen Wirbeln. Dann wird die Oberfläche glatter, die Strudel verschwinden einer nach dem anderen, Schaumstreifen breiten sich aus und verbinden sich. Plötzlich wird daraus ein einziger Wirbel von mehr als einer Meile Durchmesser, die schwarze Wand in etwa 45 Grad geneigt, mit heulender Stimme.',
        3: 'Die Fahrt: Der Ankerplatz lag in einer Bucht, fünf Meilen entfernt. Bei schönem Wetter nutzten sie die Viertelstunde Totwasser, um über den Hauptkanal des Moskoeström weit oberhalb des Strudels zu segeln, und ankerten in der Nähe von Otterholm oder Sandflesen.',
        4: 'Der zehnte Juli: Um sieben lichteten sie den Anker; das Totwasser kam nach ihrer Erfahrung um acht. Zuerst ein frischer Wind von Steuerbord und eilige Fahrt. Dann trieb sie eine Brise vom Helseggen zurück. Eine kupferfarbene Wolke stieg auf. Der Wind legte sich, Totenstille. In kaum einer Minute war der Sturm da, in kaum zweien der Himmel schwarz. Beim ersten Stoß flogen beide Masten über Bord. Der ältere Bruder schrie: „Moskoeström!“ Später im Mondlicht: Die Uhr war um sieben stehengeblieben. Die Zeit des Totwassers war vorüber.',
        5: 'Im Trichter: Über und unter dem Boot trieben Schiffstrümmer, mächtige Haufen Bauholz und Baumstämme, dazu Hausrat, Kisten, Fässer und Dauben. Oben schien der Vollmond durch eine runde Wolkenöffnung. Unten lag Nebel, über dem ein Regenbogen stand.',
        6: 'Die drei Beobachtungen: Je größer die Gegenstände, desto schneller sinken sie. Von zwei gleich großen Dingen sinkt das kugelige schneller. Von zwei gleich großen Dingen sinkt das zylindrische (längliche) langsamer. Das Wrack eines holländischen Handelsschiffs überholte die Fichte. Bei jeder Umdrehung kam das Boot an Fässern, Rahen und Masten vorbei, die kaum gesunken waren. Der Fischer band sich an das Wasserfass und sprang ins Meer.'}}

BUCH = {'gk': 'Der Goldkäfer', 'br': 'Der entwendete Brief', 'ms': 'Hinab in den Maelström'}
KAP = {'gk': (1, 'goldkaefer', GK, {12: None, 13: 'Schatzsucher von Sullivans Insel'}),
       'br': (2, 'brief', BR, {6: 'Dupins Gehilfe'}),
       'ms': (3, 'maelstroem', MS, {6: 'Der dem Strudel entkam'})}

def bildnamen(roh, nr):
    blk = re.split(r'\n## Level \d+ – ', roh)[nr]
    m = re.findall(r'`((?:gk|br|ms)_\d\db?_[a-z0-9-]+)\.png`', blk)
    return m[0], (m[1] if len(m) > 1 else None)

def pfad(name):
    for e in ('webp', 'jpg', 'png'):
        if os.path.exists(os.path.join(BILDER, f'{name}.{e}')): return f'buecher/poe/bilder/{name}.{e}'
    return f'buecher/poe/bilder/{name}.svg'

def such_platzhalter(name, titel, sd):
    s = KOPF + f'<rect width="{W}" height="{H}" fill="#2a2420"/>'
    for z in sd['stoerer']: s += f'<ellipse cx="{X(z["x"])}" cy="{Y(z["y"])}" rx="{X(z["r"])}" ry="{X(z["r"])}" fill="#4a3c30"/><text x="{X(z["x"])}" y="{Y(z["y"])+10}" font-family="Georgia,serif" font-size="26" fill="#d8c8a8" text-anchor="middle">{z["name"].replace("†","")}</text>'
    for z in sd['ziele']: s += f'<ellipse cx="{X(z["x"])}" cy="{Y(z["y"])}" rx="{X(z["r"])}" ry="{X(z["r"])}" fill="#5b4a33" stroke="#b08a2e" stroke-width="6"/><text x="{X(z["x"])}" y="{Y(z["y"])+10}" font-family="Georgia,serif" font-size="26" fill="#f0e0b8" text-anchor="middle">{z["name"].split(" (")[0].replace("†","")}</text>'
    return s + marke(name, titel) + '</svg>'

os.makedirs(ZIEL, exist_ok=True); os.makedirs(BILDER, exist_ok=True)
for f in glob.glob(os.path.join(ZIEL, '*.json')): os.remove(f)
for kz, (kap, datei, S, titelbel) in KAP.items():
    D, roh = drehbuch(datei)
    assert set(D) == set(S), (kz, sorted(D), sorted(S))
    for nr, extra in S.items():
        d = D[nr]
        titel = re.sub(r'\s*\(.*?\)\s*', ' ', d['titel'].split(' · ')[0]).strip()
        bn, lb = bildnamen(roh, nr)
        for n in (bn, lb):
            if n and not os.path.exists(os.path.join(BILDER, n + '.webp')):
                such = next((s for s in extra['schritte'] if s['mechanik'] == 'suchbild'), None) if n == bn else None
                open(os.path.join(BILDER, n + '.svg'), 'w', encoding='utf-8').write(such_platzhalter(n, titel, such) if such else allgemein(n, titel))
        lv = dict(id=f'{kz}_l{nr:02d}', kapitel=kap, kapitelTitel=BUCH[kz], level=nr, titel=titel, buch=f'{BUCH[kz]} (Übers. Gisela Etzel)', bild=pfad(bn),
                  szene=d['szene'], **{'sternzeit': None, **extra}, aufloesung=d['aufloesung'], belohnung=d['belohnung'], logbuch=d['logbuch'])
        if lb: lv['bildLoesung'] = pfad(lb)
        if not lv['belohnung']['gegenstand']: del lv['belohnung']['gegenstand']
        else: lv['belohnung']['gegenstand'] = lv['belohnung']['gegenstand'].rstrip('†')
        if titelbel.get(nr): lv['belohnung']['titel'] = titelbel[nr]
        lv['schritte'][0]['notiz'] = WISSEN[kz][nr]
        for s in lv['schritte']:
            if s['mechanik'] == 'sortieren-c': assert s['minZuege'] == sum(1 for k in s['karten'] if k['platz']), lv['id']
        json.dump(lv, open(os.path.join(ZIEL, lv['id'] + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(lv['id'], titel, lv['bild'])
