# Erzeugt levels/k03_l01..08.json aus drehbuch-kapitel-3.md (Szene, Auflösung, Belohnung, Logbuch) + Spieldaten unten.
# Aufruf: python3 tools/erzeugen/k03.py [Pfad zum Drehbuch]; danach node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 1, Kap. 11–14 (Hartleben).
import json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from drehbuch import lies
from k03_daten import BILD, SUCH2, KURS4, KURS7
from bildpfade import loesungsbild
from kurshilfe import min_zuege
QUELLE = sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/buecher/nautilus/texte/drehbuch-kapitel-3.md'
if not os.path.exists(QUELLE): QUELLE = '/mnt/project-files/buecher/nautilus/texte/drehbuch-kapitel-3.md'
APP = os.path.join(HIER, '..', '..'); ZIEL = os.path.join(APP, 'levels')
D = lies(QUELLE)
BUCH = {1: 'Bd. 1, Kap. 11 (erster Teil)', 2: 'Bd. 1, Kap. 11 (zweiter Teil)', 3: 'Bd. 1, Kap. 12 (erster Teil)', 4: 'Bd. 1, Kap. 12 (zweiter Teil)',
        5: 'Bd. 1, Kap. 13 (erster Teil)', 6: 'Bd. 1, Kap. 13 (zweiter Teil)', 7: 'Bd. 1, Kap. 14 (erster Teil)', 8: 'Bd. 1, Kap. 14 (zweiter Teil)'}
K = lambda text, fach: dict(text=text, fach=fach)
S = {}
# ---------- L1 Regale + Schlusskette ----------
S[1] = dict(sternzeit=50, schritte=[
 dict(mechanik='sortieren-a', aufgabe='Stelle die Bände in Nemos Regale: Wische jeden Band zu seinem Sachgebiet – oder tippe das Fach an.', tempo=3,
      faecher=[dict(id='lit', name='Literatur und Moral', symbol='📜', richtung='links'), dict(id='wiss', name='Wissenschaften', symbol='⚙', richtung='rechts'),
               dict(id='nicht', name='kein einziger Band', symbol='∅', richtung='unten')],
      karten=[K('Homer', 'lit'), K('Meisterwerke der neueren Dichter', 'lit'), K('Schriften zur Moral', 'lit'),
              K('Mechanik', 'wiss'), K('Ballistik', 'wiss'), K('Meteorologie', 'wiss'), K('Geographie', 'wiss'), K('Geologie', 'wiss'),
              K('Naturgeschichte', 'wiss'), K('Arronax’ zwei Bände über die großen Meerestiefen', 'wiss'), K('Staatswirtschaft', 'nicht')],
      tipps=['† Dichter und Moral links, alles, was die Natur und die Technik erklärt, rechts. Eines fehlt an Bord ganz.']),
 dict(mechanik='sortieren-c', aufgabe='Wie lange lebt Nemo schon unter dem Meer? Ordne Arronax’ Schlusskette. Eine Karte gehört nicht hinein und bleibt liegen.',
      plaetze=[dict(id='g1', label='1.'), dict(id='g2', label='2.'), dict(id='g3', label='3.'), dict(id='g4', label='Schluss')],
      karten=[dict(id='kauf', platz='g1', text='Nemo kaufte seine letzten Bücher an dem Tag, an dem der Nautilus zum ersten Mal tauchte.'),
              dict(id='bertrand', platz='g2', text='Unter ihnen steht ein Werk von Joseph Bertrand, erschienen 1865.'),
              dict(id='nichtvor', platz='g3', text='Also tauchte der Nautilus nicht vor 1865 zum ersten Mal.'),
              dict(id='schluss', platz='g4', text='Nemo lebt höchstens seit drei Jahren unter dem Meer.'),
              dict(id='stoer', platz=None, text='Die Bücher stehen nach Sachgebieten, ohne Unterschied der Sprache.')],
      minZuege=4, zuglimitPuffer=2, tipps=['† Die Ordnung nach Sachgebieten zeigt nur, dass Nemo alle Sprachen liest – über die Zeit sagt sie nichts.'])])
# ---------- L2 Suchbild ----------
S[2] = dict(sternzeit=40, schritte=[
 dict(mechanik='suchbild', aufgabe='Tippe alle Schätze an, die Nemo eigenhändig aus dem Meer geholt hat. Werke der Menschenhand kosten Fassung.', **SUCH2,
      fehlText='Daneben.', tipps=['† Gesucht: das Becken des Springbrunnens, zwei Glaskästen und zwei Perlenschnüre. Bilder, Statuen und das Orgel-Piano sind Kunst.'])])
# ---------- L3 Instrumente + Energiekette ----------
S[3] = dict(sternzeit=45, schritte=[
 dict(mechanik='sortieren-a', aufgabe='Wozu dient jedes Instrument an Nemos Wand? Wische es zu seinem Zweck – oder tippe das Fach an.', tempo=2.5,
      faecher=[dict(id='wetter', name='Wetter und Luft', symbol='☁', richtung='links'), dict(id='ort', name='Ort und Kurs', symbol='🧭', richtung='rechts'),
               dict(id='tiefe', name='Tiefe und Wasser', symbol='⚓', richtung='unten')],
      karten=[K('Thermometer', 'wetter'), K('Barometer', 'wetter'), K('Hygrometer', 'wetter'), K('Wetterglas', 'wetter'),
              K('Kompass', 'ort'), K('Sextant', 'ort'), K('Chronometer', 'ort'), K('Fernrohre für Tag und Nacht', 'ort'),
              K('Manometer', 'tiefe'), K('Thermometrische Sonden', 'tiefe')],
      tipps=['† Was Wärme, Gewicht, Trockenheit der Luft und Stürme misst, gehört zum Wetter. Richtung, Breite, Länge und Horizont zum Kurs.']),
 dict(mechanik='sortieren-c', aufgabe='Woher nimmt Nemo seine Kraft? Ordne die Kette vom Meer bis zur Elektrizität. Zwei Karten gehören nicht hinein.',
      plaetze=[dict(id='g1', label='1.'), dict(id='g2', label='2.'), dict(id='g3', label='3.'), dict(id='g4', label='4.'), dict(id='g5', label='Ergebnis')],
      karten=[dict(id='meer', platz='g1', text='Meerwasser enthält Chlorsodium.'),
              dict(id='kohle', platz='g2', text='Mit der Wärme der Meerkohle zieht Nemo daraus das Sodium.'),
              dict(id='merkur', platz='g3', text='Mit Merkur vermischt, bildet das Sodium ein Amalgam.'),
              dict(id='bunsen', platz='g4', text='Das Amalgam ersetzt das Zink in den Bunsen-Elementen.'),
              dict(id='kraft', platz='g5', text='Die Elektrizität gibt dem Nautilus Wärme, Licht und Bewegung.'),
              dict(id='zink', platz=None, text='Zink aus den Minen auf dem Meeresgrund.'),
              dict(id='saeule', platz=None, text='Das Sodium mit den Säulen selbst herstellen.')],
      minZuege=5, zuglimitPuffer=2, tipps=['† Nemo entleiht nichts von den Metallen der Erde, und mit den Säulen würde er mehr verbrauchen, als er gewinnt.'])])
# ---------- L4 Zahlenrad + Kurs Rundgang ----------
S[4] = dict(schritte=[
 dict(mechanik='zahlenrad', ohneZeit=True, aufgabe='Arronax rechnet den Vorderteil zusammen.',
      frage='Speisesaal 5 m, Bibliothek 5 m, Salon 10 m, Nemos Zimmer 5 m, Arronax’ Zimmer 2,5 m, Luftbehälter 7,5 m. Wie lang ist der Vorderteil?',
      vorText='5 + 5 + 10 + 5 + 2,5 + 7,5 =', nachText='m', loesung=35, stellen=2, tipps=['2,5 + 7,5 ergibt eine glatte Zahl.']),
 dict(mechanik='kurs', aufgabe='Folge Nemo auf dem Rundgang: Ziehe den Weg von 1 bis 7 durch die Wegpunkte. Durch die Scheidewände kommt man nur an den Türen; die Tür der Mannschaft bleibt verschlossen.',
      **KURS4, zuglimitPuffer=6, rasterHinweis='† Grundriss vereinfacht; das Buch nennt nur Reihenfolge und Längen der Räume.',
      tipps=['† Suche in jeder Scheidewand die Lücke. Am Mannschaftsposten führt nur der Gang am Rand vorbei.'])])
S[4]['schritte'][1]['minZuege'] = min_zuege(KURS4)
# ---------- L5 Zahlenrad + Steuerstand ----------
S[5] = dict(sternzeit=45, schritte=[
 dict(mechanik='zahlenrad', ohneZeit=True, aufgabe='Wie viel Wasser braucht der Nautilus zum Untertauchen?',
      frage='Ganz untergetaucht verdrängt er 1500 Tonnen. Aufgetaucht ragt ein Zehntel heraus. Wie viele Tonnen Wasser müssen die Behälter fassen, damit er ganz untertaucht?',
      vorText='1500 t : 10 =', nachText='t (gerundet)', loesung=150, stellen=3, tipps=['Ein Zehntel: durch 10 teilen.']),
 dict(mechanik='zahlenrad', ohneZeit=True, aufgabe='Arronax’ Einwand: der Druck der Tiefe.',
      frage='Je dreißig Fuß, also rund zehn Meter Wasser, kommt eine Atmosphäre Druck hinzu. Wie viele Atmosphären drücken in tausend Metern Tiefe?',
      vorText='1000 m : 10 m =', nachText='Atmosphären', loesung=100, stellen=3, tipps=['Wie oft passen zehn Meter in tausend?']),
 dict(mechanik='sortieren-a', aufgabe='Am Steuerstand: Wische jedes Manöver zu der Vorrichtung, die es bewirkt – oder tippe das Fach an.', tempo=2.5,
      faecher=[dict(id='ruder', name='Steuerruder', symbol='⎈', richtung='links'), dict(id='flaechen', name='geneigte Seitenflächen', symbol='⟋', richtung='rechts'),
               dict(id='behaelter', name='Wasserbehälter', symbol='▤', richtung='unten'), dict(id='schraube', name='Schraube hemmen', symbol='✋', richtung='oben')],
      karten=[K('Nach rechts schwenken', 'ruder'), K('Nach links schwenken', 'ruder'),
              K('Schräg abwärts gleiten', 'flaechen'), K('Schräg aufwärts steigen', 'flaechen'), K('Flächen parallel: waagerecht fahren', 'flaechen'),
              K('Bis zum Meeresspiegel sinken', 'behaelter'), K('In 1500 bis 2000 m Tiefe gelangen', 'behaelter'), K('Leer gepumpt: ein Zehntel ragt hervor', 'behaelter'),
              K('Rasch senkrecht emporsteigen wie ein Ballon', 'schraube')],
      tipps=['† Rechts und links: Ruder. Schräg: Flächen. Sinken und Steigen durch Gewicht: Behälter. Senkrecht wie ein Ballon: Schraube anhalten.'])])
# ---------- L6 Blitzbild + Zahlenrad ----------
LAND = [('fr', 'Frankreich'), ('gb', 'Großbritannien'), ('ps', 'Preußen und Schweden'), ('am', 'Amerika')]
TEILE = [('der Kiel', 'fr', 'Creuzot'), ('die Behälter', 'fr', 'Cail & Cie., Paris'), ('die Welle der Schraube', 'gb', 'Pen & Cie., London'),
         ('die Platten des Rumpfes', 'gb', 'Leard, Liverpool'), ('die Schraube', 'gb', 'Scott, Glasgow'), ('die Maschine', 'ps', 'Krupp, Preußen'),
         ('der Schnabel', 'ps', 'Motala, Schweden'), ('die Instrumente', 'am', 'Gebrüder Hart, New York')]
S[6] = dict(schritte=[
 dict(mechanik='blitzbild', aufgabe='Nemos Lieferliste ist kurz zu sehen. Merke dir, woher jedes Bauteil kam.',
      merkText='Präge dir die Lieferliste ein.', kartenWort='Bauteil', frageText='Aus welchem Land kam es?',
      steckbriefe=[dict(titel=n, faecher=[i]) for i, n in LAND],
      faecher=[dict(id=i, name=n) for i, n in LAND] + [dict(id='keiner', name='nennt Nemo nicht')],
      karten=[dict(text=t, fach=f) for t, f, _ in TEILE] + [dict(text='das Boot', fach='keiner', distraktor=True), dict(text='die Gemälde', fach='keiner', distraktor=True)],
      durchgaenge=[4, 6], anzeigeMs=12000, tipps=['† Frankreich: Kiel und Behälter. Großbritannien: Welle, Platten, Schraube. Preußen und Schweden: Maschine und Schnabel. Amerika: Instrumente.']),
 dict(mechanik='zahlenrad', ohneZeit=True, aufgabe='„Ein eisernes Schiff kostet elfhundertfünfundzwanzig Francs die Tonne.“',
      frage='Der Nautilus wiegt 1500 Tonnen. Was kostet er ohne Einrichtung?', vorText='1125 Fr. × 1500 =', nachText='Francs', loesung=1687500, stellen=7,
      tipps=['1125 × 1000 = 1.125.000, dazu die Hälfte davon.'])])
# ---------- L7 Kurs Kuro-Scivo ----------
S[7] = dict(schritte=[
 dict(mechanik='kurs', aufgabe='Verfolge den Schwarzen Fluss auf der Seekarte, wie Arronax es mit dem Finger tut: Ziehe den Strom von 1 bis 5 durch die Wegpunkte, ohne über Land zu fahren.',
      **KURS7, zuglimitPuffer=4, rasterHinweis='† Seekarte vereinfacht (ein Feld etwa 13 Längen- und 5 Breitengrade).',
      tipps=['† Um die Malaiische Halbinsel geht es unten herum durch die Enge, dann an der Küste entlang nach Norden.'])])
S[7]['schritte'][0]['minZuege'] = min_zuege(KURS7)
# ---------- L8 Strömung zwei Runden ----------
S[8] = dict(sternzeit=60, schritte=[
 dict(mechanik='sortieren-a', aufgabe='Conseil ordnet: Wische jeden Fisch zu seiner Abteilung – oder tippe das Fach an.', tempo=2.5,
      faecher=[dict(id='knochen', name='Knochenfische', symbol='🦴', richtung='links'), dict(id='knorpel', name='Knorpelfische', symbol='◌', richtung='rechts')],
      karten=[K(t, 'knochen') for t in ['Barsch', 'Karpfen', 'Hecht', 'Butte', 'Meerzunge', 'Aal', 'Seepferd', 'Mondfisch']]
             + [K(t, 'knorpel') for t in ['Lamprete', 'Rochen', 'Hai', 'Stör']],
      tipps=['† Zu den Knorpelfischen zählt Conseil nur vier Beispiele: Lamprete, Rochen, Hai und Stör.']),
 dict(mechanik='sortieren-a', aufgabe='Ned urteilt: Wische jeden Fisch zu Neds Urteil über ihn.', tempo=2.5,
      faecher=[dict(id='gut', name='schmeckt', symbol='😋', richtung='links'), dict(id='mittel', name='mittelmäßig', symbol='😐', richtung='unten'),
               dict(id='pfui', name='pfui', symbol='🤢', richtung='rechts')],
      karten=[K('Barsch', 'gut'), K('Butte', 'gut'), K('Meerzunge', 'gut'), K('Lamprete', 'gut'), K('Stör', 'gut'), K('Aal', 'mittel'),
              K('Karpfen', 'pfui'), K('Seepferd', 'pfui'), K('Mondfisch', 'pfui')],
      tipps=['† Süßwasserfische mag Ned nicht. Den Stör hebt er sich als das Beste auf, der Aal ist ihm nur mittelmäßig.'])])
# Was die Rätsel voraussetzen (Regel 12.12.2026: jede Lösung muss aus dem nachlesbaren Spieltext erschließbar sein).
WISSEN = {
 1: 'Die Bibliothek (Kap. 11): Schriften aus der Moral und Literatur und aus den exakten Wissenschaften, aus allen Sprachen. Die Meisterwerke alter und neuer Literatur, von Homer bis zu den lebenden Dichtern. Vor allem aber wissenschaftliche Werke: Mechanik, Ballistik, Meteorologie, Geographie, Geologie und die gesamte Naturgeschichte; darunter Arronax’ eigene zwei Bände über die großen Meerestiefen. Aus der Staatswirtschaft dagegen kein einziges Buch; sie scheint an Bord streng geächtet.\n\nAlle Bücher stehen nach Sachgebieten, ohne Unterschied der Sprache – ein Beweis, dass Nemo sie alle geläufig liest.\n\nNemo kaufte seine letzten Bücher an dem Tag, an dem der Nautilus zum ersten Mal tauchte. Ein Werk von Joseph Bertrand ist, wie Arronax weiß, 1865 erschienen. Daraus schließt er: Nemo führt sein Leben unter dem Meer seit höchstens drei Jahren.',
 2: 'Kunst und Natur im Salon (Kap. 11): Gemälde, Statuen aus Marmor und Bronze und die Partituren auf dem Orgel-Piano sind Werke der Menschenhand. Nemo sammelte sie früher – „meine letzten Erinnerungen an die Erde“.\n\nDie Schätze aus dem Meer hat er dagegen „alle eigenhändig gesammelt“: das Becken des Springbrunnens, eine einzige riesige Muschel; die Glaskästen mit Kupferbeschlag voller Meereserzeugnisse; die Perlenschnüre in eigenen Fächern.',
 3: 'Die Instrumente an Nemos Wand (Kap. 12):\n\nThermometer und Barometer zeigen Wärme und Gewicht der Luft, das Hygrometer ihre Trockenheit, das Wetterglas kündigt Stürme an.\n\nDer Kompass zeigt die Richtung der Fahrt, der Sextant aus der Sonnenhöhe den Breitengrad, mit dem Chronometer berechnet Nemo die Länge, mit den Fernrohren für Tag und Nacht durchforscht er den Horizont.\n\nNur der Nautilus braucht das Manometer (es zeigt den Druck des Wassers und damit die Tiefe) und die thermometrischen Sonden (Wärme der Wasserschichten).\n\nNemos Kraft: Meerwasser enthält Chlorsodium. Daraus zieht er das Sodium, und zwar mit der Wärme der Meerkohle. Mit Merkur vermischt, bildet es ein Amalgam, das in den Bunsen-Elementen das Zink ersetzt. Von den Metallen der Erde, auch von Zink aus Minen am Meeresgrund, hat er nichts entliehen. Arronax’ Einwand: Das Sodium mit den Säulen selbst herzustellen, würde mehr verbrauchen, als es erzeugt.',
 4: 'Der Vorderteil von der Mitte zum Bug (Kap. 12): Speisesaal 5 m, Bibliothek 5 m, Salon 10 m, Nemos Zimmer 5 m, Arronax’ Zimmer 2,5 m, Luftbehälter 7,5 m. Wasserdichte Scheidewände trennen die Abschnitte.\n\nNemos Rundgang nach hinten: von seinem Zimmer durch die Gänge zur Mitte, zum Schacht mit der Leiter zum Boot, vorbei an der Leiter zur Plattform, zur Kabine von Ned und Conseil, in die Küche, in den Badesaal daneben. Die Tür zum Posten der Mannschaft bleibt verschlossen. Dahinter liegt das Maschinenzimmer.',
 5: 'Nemos Zahlen (Kap. 13): Ganz untergetaucht verdrängt der Nautilus 1500 Tonnen; aufgetaucht ragt er mit einem Zehntel heraus. Je dreißig Fuß Wasser kommt eine Atmosphäre Druck hinzu; in tausend Metern Tiefe sind es hundert Atmosphären.\n\nSo lenkt Nemo: Nach rechts und links schwenkt er mit dem Steuerruder am Hintersteven (Rad und Taue). Mit zwei geneigten Flächen an den Seiten fährt er schräg abwärts oder aufwärts; stehen sie parallel zum Boot, fährt es waagerecht. Füllt er die Wasserbehälter, sinkt das Schiff bis zum Meeresspiegel; mit den Ergänzungsbehältern gelangt er in 1500 bis 2000 m Tiefe; pumpt er sie leer, ragt wieder ein Zehntel hervor. Hemmt er die Schraube, treibt ihn das Wasser senkrecht empor wie einen Ballon.',
 6: 'Nemos Lieferliste (Kap. 13): Kiel aus Creuzot, Behälter von Cail & Cie. in Paris (Frankreich). Welle der Schraube von Pen & Cie. in London, Platten des Rumpfes von Leard in Liverpool, Schraube von Scott in Glasgow (Großbritannien). Maschine von Krupp in Preußen, Schnabel aus Motala in Schweden. Instrumente von den Gebrüdern Hart in New York (Amerika). Woher Boot und Gemälde stammen, sagt Nemo nicht.\n\nEin eisernes Schiff kostet 1125 Francs je Tonne; der Nautilus wiegt 1500 Tonnen.',
 7: 'Der Schwarze Fluss (Kap. 14): Er kommt vom Bengalischen Golf, zieht durch die Enge von Malakka, läuft längs der Küste Asiens, an der Stelle vorbei, wo der Nautilus etwa dreihundert Meilen vor Japan liegt, und dann im Norden des Stillen Ozeans in runder Krümmung bis zu den Aleuten.',
 8: 'Conseils Einteilung (Kap. 14): Knochenfische (Rückgrat aus knochigen Wirbeln) in sechs Ordnungen, z. B. Barsch; Karpfen und Hecht; Butten, Plattfische, Meerzungen; Aal; Seepferd; Mondfisch. Knorpelfische in drei Ordnungen: Lampreten; Rochen und Hai; Stör.\n\nNeds Urteile: Barsch „schmeckt ziemlich gut“. Karpfen und Hecht: „Pfui, Süßwasserfische!“ Butten und Meerzungen: „Vortrefflich!“ Aal: „Mittelmäßig!“ Seepferd: „Nicht gut!“ Mondfisch: „Schande für eine Pfanne!“ Lampreten: „Die sind zu schätzen.“ Stör: „Das Beste bis zuletzt aufgehoben.“'}
for nr, extra in S.items():
    d = D[nr]
    webp = os.path.join(APP, 'bilder', 'kap03', BILD[nr] + '.webp')
    bild = f'bilder/kap03/{BILD[nr]}.' + ('webp' if os.path.exists(webp) else 'svg')
    lv = dict(id=f'k03_l{nr:02d}', kapitel=3, kapitelTitel='Das Wunderschiff', level=nr,
              titel=re.sub(r'\s*\(Kap\..*\)$', '', d['titel']), buch=BUCH[nr], bild=bild,
              szene=d['szene'], **{'sternzeit': None, **extra}, aufloesung=d['aufloesung'], belohnung=d['belohnung'], logbuch=d['logbuch'])
    if not lv['belohnung']['gegenstand']: del lv['belohnung']['gegenstand']
    lb = loesungsbild(3, nr)
    if lb: lv['bildLoesung'] = lb
    lv['schritte'][0]['notiz'] = WISSEN[nr]
    json.dump(lv, open(os.path.join(ZIEL, lv['id'] + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(lv['id'], lv['titel'], bild)
