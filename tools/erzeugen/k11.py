# Erzeugt levels/k11_l01..09.json aus drehbuch-kapitel-11.md + Spieldaten. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 2, Kap. 11–14 (Hartleben).
from gemeinsam import leiste, brett, stroemung, zahl, schreibe
from k11_daten import BILD, KURS6
from kurshilfe import min_zuege
BUCH = {1: 'Bd. 2, Kap. 11 (Anfang)', 2: 'Bd. 2, Kap. 11 (zweiter Teil)', 3: 'Bd. 2, Kap. 11 (Schluss)', 4: 'Bd. 2, Kap. 12 (erster Teil)',
        5: 'Bd. 2, Kap. 12 (zweiter Teil)', 6: 'Bd. 2, Kap. 13 (erster Teil)', 7: 'Bd. 2, Kap. 13 (Schluss)', 8: 'Bd. 2, Kap. 14 (erster Teil)', 9: 'Bd. 2, Kap. 14 (Schluss)'}
W, St = 'widerlegt', 'stuetzt'
S = {}
S[1] = dict(schritte=[
 dict(mechanik='sortieren-b', aufgabe='Maurys Versuch: Was entspricht im Atlantik dem Gefäß, der Kreisbewegung, der Mitte und den Korkstückchen?',
      tafeln=[dict(id='gefaess', name='Das Gefäß'), dict(id='kreis', name='Die Kreisbewegung'), dict(id='mitte', name='Der ruhigste Punkt in der Mitte'), dict(id='kork', name='Die Korkstückchen')],
      karten=[dict(text=t, passt=[dict(tafel=f, art=St)]) for t, f in [('Das Atlantische Meer', 'gefaess'), ('Der Golfstrom', 'kreis'), ('Das Tangmeer', 'mitte'),
                                                                     ('Algen und Meergras', 'kork'), ('Baumstämme und Strandgut', 'kork')]],
      minZuege=5, zuglimitPuffer=2, tipps=['† Das Meer ist das Gefäß, der Strom dreht es, in der ruhigen Mitte sammelt sich alles Schwimmende.']),
 zahl('Nach dem Tangmeer fährt der Nautilus ohne Pause.', 'Neunzehn Tage lang je hundert Lieues. Wie viele Lieues insgesamt?', '19 × 100 =', 'Lieues', 1900, 'Hänge an 19 zwei Nullen an.')])
S[2] = dict(sternzeit=40, schritte=[
 stroemung('Was weiß man über das Leben in der Tiefe? Wische jede Aussage – oder tippe das Fach an.', [('ja', 'Stimmt', '✔'), ('nein', 'Stimmt nicht', '✘')],
  [('Senkrechte Strömungen halten das Wasser in Bewegung', 'ja'), ('Der Sauerstoff im Meerwasser nimmt mit der Tiefe zu', 'ja'),
   ('Fische aus großer Tiefe haben mehr Sauerstoff in der Schwimmblase', 'ja'), ('Austern leben noch in zweitausend Meter Tiefe', 'ja'),
   ('Der Sauerstoff nimmt mit der Tiefe ab', 'nein'), ('Wo noch Tiere leben, wachsen auch Wasserpflanzen', 'nein')],
  '† Der Sauerstoff nimmt zu, nicht ab. Pflanzen verschwinden in der Tiefe vor den Tieren.'),
 zahl('Vier Lieues unter dem Meer.', '16 000 Meter Tiefe, 1600 Atmosphären Druck. Wie viele Meter Wasser ergeben eine Atmosphäre?', '16 000 : 1600 =', 'Meter', 10, 'Streiche bei beiden Zahlen zwei Nullen: 160 : 16.')])
S[3] = dict(schritte=[
 leiste('Die Photographie und der Aufstieg: Ordne, was geschieht. Eine Karte geschieht nicht.',
  ['Ein Objektiv wird in den Salon gebracht.', 'Die Läden stehen weit offen, das Wasser ist elektrisch erleuchtet.', 'Der Nautilus hält sich unbeweglich.',
   'In wenigen Sekunden entsteht ein reines Negativ.', '„Halten Sie sich fest!“', 'Schraube gehemmt, Flächen senkrecht.', 'Wie ein fliegender Fisch springt der Nautilus über die Oberfläche.'],
  ['Die Behälter werden gefüllt, um tiefer zu sinken.'], '† Erst das Bild in Ruhe, dann der Aufstieg. Mit den Behältern taucht Nemo hier nicht.'),
 zahl('Der Aufstieg dauert nur vier Minuten.', 'In vier Minuten steigt der Nautilus 16 000 Meter auf. Wie viele Meter in einer Minute?', '16 000 : 4 =', 'Meter', 4000, '16 geteilt durch 4, dann drei Nullen.')])
S[4] = dict(schritte=[
 zahl('Conseils Idee: aus der Luft die Zahl der Männer berechnen.', 'Ein Mensch braucht in einer Stunde den Sauerstoff von 100 Litern Luft. Wie viele Liter in 24 Stunden?', '100 × 24 =', 'Liter', 2400, 'Hänge an 24 zwei Nullen an.'),
 zahl('Der Nautilus fasst 1500 Tonnen zu je 1000 Litern: 1 500 000 Liter Luft.', 'Jeder Mann braucht 2400 Liter am Tag. Für wie viele Männer reicht die Luft einen Tag lang?', '1 500 000 : 2400 =', 'Mann', 625,
      'Streiche zwei Nullen: 15 000 : 24. Probiere 600 × 24 = 14 400, dann den Rest.')])
S[5] = dict(schritte=[
 stroemung('Ned erzählt von Walen. Seemannsgarn oder wahr? Wische jede Karte – oder tippe das Fach an.', [('garn', 'Seemannsgarn', '🧶'), ('wahr', 'Wahr', '✔')],
  [('Pottfische, die man für Inseln hält und auf denen man Feuer macht', 'garn'), ('Wale, die in vierzehn Tagen um die ganze Erde schwimmen', 'garn'), ('Wale von dreihundert Fuß Länge', 'garn'),
   ('Die Südwale sind fast ebenso groß wie die im Norden', 'wahr'), ('Der Nordwal wagt sich nicht in die warmen Gewässer am Äquator', 'wahr')],
  '† Was Arronax übertrieben nennt, ist Seemannsgarn. Was er selbst sagt, ist wahr.'),
 dict(mechanik='sortieren-b', aufgabe='Ned bittet um eine Jagd. Lege jede Antwort Nemos auf die Tafel, zu der sie gehört.',
      tafeln=[dict(id='bitte', name='Neds Bitte: eine Jagd auf die Wale'), dict(id='dugong', name='Der Dugong im Roten Meer')],
      karten=[dict(text=t, passt=[dict(tafel='bitte', art=W)]) for t in ['„Wir brauchen an Bord keinen Tran.“', '„Hier wäre es töten, nur um zu töten.“',
                                                                       '„So hat man bereits die ganze Baffinsbai verödet.“', '„Die Wale haben an Pottfischen, Schwert- und Sägefischen Feinde genug.“']]
             + [dict(text='„Frisches Fleisch für die Mannschaft.“', passt=[dict(tafel='dugong', art=St)])],
      minZuege=5, zuglimitPuffer=2, tipps=['† Alles spricht gegen die Waljagd; nur das frische Fleisch erklärt den Dugong.'])])
S[6] = dict(schritte=[dict(mechanik='kurs', aufgabe='Durchs Packeis: Ziehe den Weg des Nautilus vom Treibeis durch alle Wegpunkte bis vor die Eisdecke. Eisberge versperren den Weg.',
  **KURS6, zuglimitPuffer=4, rasterHinweis='Oben Süden: die Eisdecke. Nemo findet immer eine Lücke.', tipps=['† Erst nach rechts zu den Süd-Orkneys, hinauf zum Polarkreis, nach links zum Eisfeld, dann zur Eisdecke.'],
  minZuege=min_zuege(KURS6))])
S[7] = dict(schritte=[
 dict(mechanik='sortieren-b', aufgabe='Nemos Einwände: Lege jede Antwort auf den Einwand, den sie widerlegt.',
      tafeln=[dict(id='tief', name='Das Eis reicht tief hinab'), dict(id='luft', name='Mehrere Tage ohne frische Luft'), dict(id='zu', name='Das Meer am Pol könnte zugefroren sein')],
      karten=[dict(text='Eisberge reichen höchstens dreihundert Meter tief – nichts für den Nautilus', passt=[dict(tafel='tief', art=W)]),
              dict(text='Die großen Behälter mit Luft füllen', passt=[dict(tafel='luft', art=W)]),
              dict(text='Mit dem Sporn das Eis schräg durchbohren', passt=[dict(tafel='zu', art=W)]),
              dict(text='Kältepol und Erdpol fallen nicht zusammen: Freies Meer ist möglich', passt=[dict(tafel='zu', art=W)])],
      minZuege=4, zuglimitPuffer=2, tipps=['† Tiefe gegen Tiefe, Luft gegen Luft; Sporn und freies Meer gegen das Zufrieren.']),
 zahl('Auf einen Fuß Eis über dem Wasser kommen drei Fuß darunter.', 'Die Eisberge sind höchstens 100 Meter hoch. Wie tief reichen sie?', '100 × 3 =', 'Meter', 300, 'Dreimal so tief wie hoch.')])
S[8] = dict(sternzeit=40, schritte=[stroemung('Am Land des Pols: Vogel oder Robbe? Wische jedes Tier – oder tippe das Fach an.', [('vogel', 'Vögel', '🐧'), ('robbe', 'Robben und Walrosse', '🦭')],
  [(t, 'vogel') for t in ['Pinguine', 'Weiße Strandläufer mit rotem Augenring', 'Rußfarbige Albatrosse', 'Riesige Sturmvögel']]
  + [(t, 'robbe') for t in ['See-Elefanten mit kurzem Rüssel', 'Robben mit Bullenbeißerkopf', 'Walrosse mit langen Hauern']],
  '† Was fliegt oder watschelt und Federn hat, ist ein Vogel – auch der Pinguin.')])
S[9] = dict(schritte=[
 leiste('Wer kam wie weit nach Süden? Ordne von Nord nach Süd. Eine Karte stimmt nicht.',
  ['Gherrick 1600: 64°', 'Cook 1773: 67° 30\'', 'Cook 1774: 71° 15\'', 'Weddell 1825: 74° 15\'', 'James Ross: 78° 4\'', 'Kapitän Nemo, 21. März 1868: 90°'],
  ['Dumont d’Urville 1838: 80°'], '† Je größer der Breitengrad, desto weiter südlich. Dumont d’Urville musste schon bei 62° 57\' umkehren.'),
 zahl('„Lebe wohl, Sonne!“', 'Am 21. März (3. Monat) verschwindet die Sonne für sechs Monate. In welchem Monat kehrt sie zurück?', '3 + 6 =', '. Monat', 9, 'Zähle vom März sechs Monate weiter.')])
WISSEN = {
 1: 'Maurys Erklärung (Bd. 2, Kap. 11): Tut man Korkstückchen in ein Gefäß und setzt das Wasser in Kreisbewegung, sammeln sie sich in der Mitte, am ruhigsten Punkt. Das Atlantische Meer ist das Gefäß, der Golfstrom die Kreisbewegung, das Tangmeer der Mittelpunkt, zu dem die schwimmenden Körper ziehen. Dort treiben Algen und Meergras, Baumstämme und Strandgut.\n\nVom 23. Februar bis 12. März, neunzehn Tage lang, fährt der Nautilus hundert Lieues in vierundzwanzig Stunden.',
 2: 'Leben in der Tiefe (Bd. 2, Kap. 11): Arronax sagt: Man weiß, dass in der Tiefe die Pflanzen schneller verschwinden als die Tiere; wo noch Tiere leben, wächst keine Wasserpflanze mehr. Austern leben in zweitausend Meter Tiefe. Leben ist dort möglich, erstens weil senkrechte Strömungen das Wasser bewegen, zweitens weil der Sauerstoff im Meerwasser mit der Tiefe zunimmt statt abzunehmen. Nemo fügt hinzu: Fische aus großer Tiefe haben mehr Sauerstoff als Stickstoff in der Schwimmblase.\n\nIn sechzehntausend Meter Tiefe trägt der Rumpf sechzehnhundert Atmosphären.',
 3: 'Photographie und Aufstieg (Bd. 2, Kap. 11): Nemo lässt ein Objektiv in den Salon bringen. Die Läden sind weit geöffnet, das Wasser ist elektrisch beleuchtet. Der Nautilus hält sich unbeweglich. In wenigen Sekunden entsteht ein reines Negativ. Dann: „Halten Sie sich fest.“ Die Schraube wird gehemmt, die Flächen senkrecht gestellt, und der Nautilus steigt wie ein Ballon. In vier Minuten legt er die vier Lieues (16 000 Meter) zurück und springt wie ein fliegender Fisch über die Oberfläche. Durch Füllen der Behälter zu tauchen, wäre hier nicht gegangen.',
 4: 'Die Rechnung (Bd. 2, Kap. 12): Jeder Mensch verbraucht in einer Stunde den Sauerstoff von hundert Litern Luft, in vierundzwanzig Stunden also so viel wie zweitausendvierhundert Liter. Der Nautilus fasst fünfzehnhundert Tonnen, die Tonne zu tausend Litern, also fünfzehnhunderttausend Liter Luft. Diese Zahl ist durch zweitausendvierhundert zu teilen.',
 5: 'Wale (Bd. 2, Kap. 12): Arronax sagt, die Südwale seien fast ebenso groß wie die nördlichen; der Nordwal wage sich nicht in die warmen Gewässer des Äquators. Ned erzählt, man halte Pottfische für Inseln und mache Feuer auf ihnen; Wale könnten in vierzehn Tagen um die Erde schwimmen; es gebe dreihundert Fuß lange Wale. Arronax nennt solches übertrieben, Ned selbst glaubt „nicht allzuviel“ daran.\n\nNemo zu Neds Bitte: „Wir brauchen an Bord keinen Tran. Hier wäre es töten, nur um zu töten. So hat man bereits die ganze Baffinsbai verödet. Lasst die armen Wale in Ruhe, die an Pottfischen, Schwert- und Sägefischen schon genug Feinde haben.“ Den Dugong im Roten Meer erlaubte er, um der Mannschaft frisches Fleisch zu verschaffen.',
 6: 'Ins Eis (Bd. 2, Kap. 13): 14. März: Treibeis unter dem 55. Breitengrad. 15. März: Die Breite der Süd-Shetland- und Süd-Orkney-Inseln liegt hinter ihnen. 16. März, acht Uhr früh: Der Nautilus kreuzt den südlichen Polarkreis. Am 16. März spaltet er ein Eisfeld wie ein Keil. 18. März: Eine endlose Schranke von Eisbergen, die Eisdecke, versperrt den Weg.',
 7: 'Einwände und Antworten (Bd. 2, Kap. 13): Auf einen Fuß Eis über dem Meer kommen drei darunter. Die Eisberge sind nicht über hundert Meter hoch, reichen also nicht über dreihundert Meter tief – nichts für den Nautilus. Für mehrere Tage ohne frische Luft schlägt Arronax vor, die großen Behälter mit Luft zu füllen. Wäre das Meer am Pol zugefroren, könnte der Nautilus mit seinem Sporn die Eisdecke schräg durchbohren. Außerdem fallen Kältepol und Erdpol nicht zusammen; dort kann freies Meer sein.',
 8: 'Tiere am Pol (Bd. 2, Kap. 14): Vögel: Pinguine, im Wasser flink, an Land schwerfällig; weiße Strandläufer mit kurzem Schnabel und rotem Ring ums Auge; rußfarbige Albatrosse mit vier Meter Flügelweite; riesige Sturmvögel. Robbenartige: Robben mit weißen Haaren und Bullenbeißerkopf; See-Elefanten mit kurzem, beweglichem Rüssel; Walrosse mit langen Hauern aus Elfenbein.',
 9: 'Nemos Liste (Bd. 2, Kap. 14): 1600 erreichte der Holländer Gherrick 64° südlicher Breite. 1773 kam Cook bis 67° 30\', 1774 bis 71° 15\'. 1825 drang Weddell bis 74° 15\'. 1838 musste Dumont d’Urville bei 62° 57\' vor der Eisdecke halten. James Ross kam zuletzt bis 78° 4\'. „Nun aber habe ich, Kapitän Nemo, am 21. März 1868 den Südpol unter dem 90. Grad erreicht.“\n\nAm 21. März verschwindet die Sonne am Pol für sechs Monate; die lange Polarnacht beginnt.'}
schreibe(11, 'Tangmeer und Südpol', BUCH, S, WISSEN, BILD, titel_belohnung={9: 'Zeuge am Südpol'})
