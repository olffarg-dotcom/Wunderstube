# Erzeugt levels/k12_l01..06.json aus drehbuch-kapitel-12.md + Spieldaten. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 2, Kap. 15–16 (Hartleben).
from gemeinsam import leiste, brett, stroemung, zahl, schreibe
from k12_daten import BILD
BUCH = {1: 'Bd. 2, Kap. 15 (erster Teil)', 2: 'Bd. 2, Kap. 15 (Schluss)', 3: 'Bd. 2, Kap. 16 (erster Teil)', 4: 'Bd. 2, Kap. 16 (zweiter Teil)',
        5: 'Bd. 2, Kap. 16 (dritter Teil)', 6: 'Bd. 2, Kap. 16 (Schluss)'}
W, St = 'widerlegt', 'stuetzt'
S = {}
S[1] = dict(schritte=[leiste('Ein Unfall: Lege Nemos Erklärung in die richtige Reihenfolge. Eine Karte stimmt nicht.',
  ['Wärmeres Wasser und Stöße untergraben die Basis des Eisbergs', 'Sein Schwerpunkt verändert sich', 'Der ganze Berg stürzt um', 'Er fällt gegen den Nautilus',
   'Er gleitet darunter', 'Er hebt ihn in weniger dichte Schichten', 'Dort liegt der Nautilus auf der Seite fest'],
  ['Der Steuermann hat einen Fehler gemacht'], '† Erst unten weggeschmolzen, dann kippt der Berg, trifft, gleitet unter den Nautilus und hebt ihn. Ein Fehler der Menschen war es nicht.')])
S[2] = dict(schritte=[
 brett('Wo ist das Eis? Lege jede Beobachtung an ihren Ort.', [('oben', 'Über dem Nautilus'), ('unten', 'Unter dem Nautilus'), ('seiten', 'Zu beiden Seiten')],
  [('Die Unterseite der Eisdecke wie ein ungeheurer Plafond', 'oben'), ('Der umgestürzte Block, an zwei Stützpunkten festgeklemmt', 'unten'), ('Glänzende Eiswände in zehn Meter Abstand', 'seiten')],
  '† Plafond heißt Zimmerdecke: oben. Der umgestürzte Block liegt darunter.', art=St),
 leiste('Die Nacht im Eistunnel: Lege jedes Ereignis auf seine Uhrzeit.',
  ['Ein heftiger Stoß wirft Arronax aus dem Bett', 'Nemo kommt in den Salon', 'Stoß am Vorderteil, der Nautilus fährt rückwärts', 'Stoß am Hinterteil: auch im Süden versperrt'],
  [], '† Drei Uhr der Unfall, zwanzig Minuten später Nemo, um fünf vorne, um acht Uhr fünfundzwanzig hinten.', labels=['3.00 Uhr', '3.20 Uhr', '5.00 Uhr', '8.25 Uhr'])])
S[3] = dict(sternzeit=45, schritte=[
 stroemung('Gefahr oder Hilfe? Wische jede Karte – oder tippe das Fach an.', [('gefahr', 'Gefahr', '⚠'), ('hilfe', 'Hilfe', '⛏')],
  [(t, 'gefahr') for t in ['Erdrücken durch das Eis', 'Ersticken, wenn die Luft verbraucht ist', 'Das Wasser ringsum beginnt zu gefrieren', 'Kohlensäure in der Luft des Nautilus']]
  + [(t, 'hilfe') for t in ['Die Luftapparate mit reiner Luft aus den Behältern', 'Hacke und Schaufel', 'Ned bietet seine Hilfe an']],
  '† Was bedroht, ist Gefahr; was beim Graben und Atmen hilft, ist Hilfe.'),
 zahl('Unter dem Nautilus liegen zehn Meter Eis.', 'In zwölf Stunden schaffen sie einen Meter. Wie viele Stunden für alle zehn Meter?', '10 × 12 =', 'Stunden', 120, 'Zehnmal zwölf Stunden.')])
S[4] = dict(schritte=[
 dict(mechanik='sortieren-b', aufgabe='Zwei Gedanken: Lege jede Karte auf den Plan, den sie widerlegt.',
      tafeln=[dict(id='frost', name='Den Frost für sich arbeiten lassen'), dict(id='gefriert', name='Das Wasser ringsum gefriert')],
      karten=[dict(text='Der Nautilus würde platt wie ein Stück Blech', passt=[dict(tafel='frost', art=W)])]
             + [dict(text=t, passt=[dict(tafel='gefriert', art=W)]) for t in ['Siedende Wasserstrahlen aus den Pumpen', 'Die Destillierapparate der Küche erhitzen das Wasser auf hundert Grad',
                                                                           'Die Hitze der elektrischen Säulen läuft durch die Schlangenrohre']],
      minZuege=4, zuglimitPuffer=2, tipps=['† Der Druck des Frostes würde den Nautilus zerquetschen. Alles Heiße wirkt gegen das Gefrieren.']),
 zahl('Die Pumpen arbeiten die ganze Nacht.', 'Außen waren es sieben Grad unter Null, in der Nacht steigt das Wasser auf einen Grad unter Null. Um wie viele Grad ist es gestiegen?', '7 − 1 =', 'Grad', 6,
      'Von minus sieben bis minus eins.')])
S[5] = dict(schritte=[dict(mechanik='bahnenplan', aufgabe='Ein Luftapparat für zwei: Wähle eine Rolle und tippe die Felder an (oder ziehe die Karte). In jeder Schicht arbeitet genau einer, keiner bleibt zwei Schichten in derselben Rolle.',
  bahnen=[dict(id='erster', name='Erster Mann'), dict(id='zweiter', name='Zweiter Mann')], bloecke=['1. Schicht', '2. Schicht', '3. Schicht', '4. Schicht', '5. Schicht', '6. Schicht'],
  rollen=[dict(id='arbeitet', kurz='⛏ arbeitet', text='arbeitet draußen mit dem Luftapparat'), dict(id='bord', kurz='… an Bord', text='wartet an Bord in der schlechten Luft')],
  meldungen=dict(beide='{b}: zwei Männer, aber nur ein Apparat', keiner='{b}: niemand arbeitet', laenger='{n} bleibt länger als eine Schicht in derselben Rolle'),
  minZuege=12, zuglimitPuffer=4, abschluss='Richtig! So gibt jeder bei der Ablösung den Ranzen weiter – Nemo als Erster.',
  tipps=['† Wer in einer Schicht arbeitet, wartet in der nächsten an Bord – und umgekehrt.'])])
S[6] = dict(sternzeit=60, schritte=[
 leiste('Nemos Plan: Ordne die Schritte. Eine Karte gehört nicht dazu.',
  ['Der Nautilus wird leichter gemacht und hebt sich vom Eisboden', 'Man zieht ihn über die ausgehauene Grube', 'Die Behälter füllen sich, er senkt sich in die Grube',
   'Alle Männer an Bord, die Pforte geschlossen', 'Die Hähne weit offen: hundert Kubikmeter Wasser stürzen ein', 'Das Eis kracht und zerreißt wie Papier'],
  ['Ned sprengt das Eis mit Pulver'], '† Erst leicht, dann über die Grube, hinein, Männer an Bord, dann das schwere Wasser – und das Eis bricht.'),
 zahl('Ein letzter Wurf im Spiel um die Rettung.', 'Hundert Kubikmeter Wasser machen den Nautilus um 100 000 Kilogramm schwerer. Wie viele Kilogramm wiegt ein Kubikmeter Wasser?', '100 000 : 100 =', 'Kilogramm', 1000,
      'Streiche zwei Nullen.'),
 leiste('Hinauf! Ordne, wie der Nautilus die letzte Eisschicht durchbricht. Eine Karte stimmt nicht.',
  ['Die Pumpen leeren die Behälter', 'Die Schraube treibt nach Norden', 'Zwanzig Fuß unter der Oberfläche: nur noch ein Eisfeld', 'Wasser hinten hinein: Heck gesenkt, Bug nach oben',
   'Wie ein Widder gegen das Eis, zurück und wieder dagegen', 'Mit einem letzten Stoß auf das Eis hinauf'],
  ['Der Nautilus wartet, bis das Eis schmilzt'], '† Erst steigen und fahren, dann schräg stellen und rammen, bis er durch ist. Warten kann niemand mehr.')])
WISSEN = {
 1: 'Nemos Erklärung (Bd. 2, Kap. 15): „Ein ungeheurer Eisblock, ein ganzer Berg, hat sich umgewendet. Wenn die Eisberge durch wärmeres Wasser oder wiederholte Stöße an ihrer Basis untergraben sind, verändert sich ihr Schwerpunkt. Dann stürzen sie um. Ein solcher Block ist beim Umstürzen gegen den Nautilus gefallen. Dann glitt er darunter, hob ihn in minder dichte Schichten, wo er jetzt auf der Seite festliegt.“ Bei den Manövern ist kein Versehen vorgekommen: eine Laune der Natur, nicht die Unerfahrenheit der Menschen.',
 2: 'Der Eistunnel (Bd. 2, Kap. 15): Zehn Meter zu beiden Seiten ragt eine glänzende Eiswand. Über ihnen bildet die Unterseite der Eisdecke einen ungeheuren Plafond (eine Zimmerdecke). Unter ihnen liegt der umgestürzte Block, an zwei Stützpunkten festgehalten.\n\nDie Uhrzeiten: Um drei Uhr früh der heftige Stoß. Zwanzig Minuten später tritt Nemo ein. Um fünf Uhr stößt das Vorderteil an, der Nautilus fährt rückwärts. Um acht Uhr fünfundzwanzig ein Stoß am Hinterteil: Auch im Süden ist der Weg versperrt.',
 3: 'Die Lage (Bd. 2, Kap. 16): Nemo nennt zwei Arten zu sterben: das Erdrücken und das Ersticken. Die Behälter reichen nur noch zwei Tage. Die Arbeiter tragen Rouquayrol-Apparate mit reiner Luft aus den Behältern und führen Hacke und Schaufel. Ned bietet an, die Hacke zu führen. Später beginnt das Wasser ringsum zu gefrieren, und die Luft an Bord ist voll Kohlensäure.\n\nUnter dem Nautilus sind es zehn Meter Eis. Nach zwölf Stunden Arbeit ist ein Meter weggeschafft.',
 4: 'Zwei Gedanken (Bd. 2, Kap. 16): Nemo: Wäre der Nautilus stark genug, würde das Gefrieren das Eis sprengen. Arronax: Der Nautilus würde platt wie ein Stück Blech. Dann Nemos Idee: siedendes Wasser! Die Destillierapparate der Küche werden gefüllt, die Hitze der elektrischen Säulen läuft durch die Schlangenrohre, in Minuten hat das Wasser hundert Grad. Die Pumpen spritzen es siedend hinaus.\n\nAußen zeigt das Thermometer sieben Grad unter Null. Nach drei Stunden sechs, zwei Stunden später vier, in der Nacht ein Grad unter Null. Das Meerwasser gefriert erst bei zwei Grad unter Null.',
 5: 'Die Ablösung (Bd. 2, Kap. 16): Draußen bei der Arbeit atmet man reine Luft aus dem Apparat. Niemand bleibt länger als seine Zeit. Jeder gibt dem keuchenden Genossen, der ihn ablöst, den lebenspendenden Ranzen ab. Nemo geht mit dem Beispiel voran. † Im Spiel: zwei Männer, ein Apparat, sechs Schichten.',
 6: 'Nemos Plan (Bd. 2, Kap. 16): Der Nautilus wird leichter gemacht und hebt sich vom Eisboden. Man zieht ihn über die ausgehauene Grube. Seine Behälter werden gefüllt, er senkt sich in die Grube. Die ganze Mannschaft kommt an Bord, die doppelte Pforte wird geschlossen. Die Hähne werden weit geöffnet: hundert Kubikmeter Wasser stürzen ein und machen ihn um hunderttausend Kilogramm schwerer. Das Eis kracht und zerreißt wie Papier.\n\nDann treiben die Pumpen das Wasser hinaus, die Schraube treibt nach Norden. Zwanzig Fuß unter der Oberfläche trennt nur noch ein Eisfeld sie von der Luft. Mit Wasser im Heck senkt sich das Hinterteil, der Bug zeigt nach oben. Wie ein Widder greift der Nautilus das Eis an, zieht sich zurück, stößt wieder und gelangt mit einem letzten Stoß auf das Eis hinauf.'}
schreibe(12, 'Gefangen im Eis', BUCH, S, WISSEN, BILD, titel_belohnung={6: 'Durch das Eis'})
