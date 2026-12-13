# Erzeugt levels/k06_l01..06.json aus drehbuch-kapitel-6.md + Spieldaten. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 1, Kap. 23–24 (Hartleben).
from gemeinsam import leiste, brett, stroemung, zahl, schreibe
from k06_daten import BILD, KURS1, KURS6
from kurshilfe import min_zuege
BUCH = {1: 'Bd. 1, Kap. 23 (erster Teil)', 2: 'Bd. 1, Kap. 23 (zweiter Teil)', 3: 'Bd. 1, Kap. 23 (dritter Teil)', 4: 'Bd. 1, Kap. 23 (Schluss)',
        5: 'Bd. 1, Kap. 24 (erster Teil)', 6: 'Bd. 1, Kap. 24 (zweiter Teil)'}
def kurs(aufgabe, k, tipp, hinweis):
    return dict(mechanik='kurs', aufgabe=aufgabe, **k, zuglimitPuffer=4, rasterHinweis=hinweis, tipps=[tipp], minZuege=min_zuege(k))
S = {}
S[1] = dict(schritte=[
 kurs('Westwärts: Ziehe den Weg des Nautilus vom Kap Wassel durch alle Wegpunkte. Morny liegt links, Victoria rechts.', KURS1,
      '† Mitten zwischen Morny und Victoria hindurch, nördlich hoch Richtung Timor, dann an den Klippen vorbei nach Südwesten ins offene Meer.',
      '† Seekarte vereinfacht, Norden oben; das Buch nennt nur die Folge der Orte.'),
 zahl('Der Nautilus fährt mit fünfunddreißig Meilen in der Stunde.', 'Wie viele Meilen legt er so an einem ganzen Tag von 24 Stunden zurück?', '35 × 24 =', 'Meilen', 840,
      '30 × 24 = 720, dazu 5 × 24 = 120.')])
S[2] = dict(schritte=[
 dict(mechanik='sortieren-b', aufgabe='Wie misst man die Wärme der Tiefe? Lege jede Eigenschaft zu ihrer Methode. Eine Karte passt zu zwei Methoden.',
      tafeln=[dict(id='sonde', name='Thermometrische Sonden'), dict(id='widerstand', name='Widerstands-Apparate'), dict(id='nemo', name='Nemos Weg')],
      karten=[dict(text='Die Gläser zerbrechen oft unter dem Druck', passt=[dict(tafel='sonde', art='stuetzt')]),
              dict(text='Stützt sich auf den Widerstand der Metalle gegen elektrische Ströme', passt=[dict(tafel='widerstand', art='stuetzt')]),
              dict(text='Die Ergebnisse lassen sich nicht genug kontrollieren', passt=[dict(tafel='sonde', art='stuetzt'), dict(tafel='widerstand', art='stuetzt')]),
              dict(text='Er fährt selbst in die Tiefe hinab', passt=[dict(tafel='nemo', art='stuetzt')]),
              dict(text='Das Thermometer zeigt unmittelbar und sicher den Grad', passt=[dict(tafel='nemo', art='stuetzt')])],
      minZuege=5, zuglimitPuffer=2, tipps=['† Glas: Sonde. Metall und Strom: Widerstand. Selbst hinab und sicher: Nemo.']),
 leiste('Nemos Zahlen: Um wie viel ist jedes Meer dichter als Süßwasser? Lege jeden Wert zu seinem Meer.',
  ['1/28 000', '1/26 000', '1/30 000', '1/18 000', '1/29 000'], [],
  '† Atlantik 28, Stiller Ozean 26, Mittelmeer 30, Ionisches Meer 18, Adria 29 (jeweils Tausendstel).',
  labels=['Atlantisches Meer', 'Stiller Ozean', 'Mittelländisches Meer', 'Ionisches Meer', 'Adriatisches Meer'])])
S[3] = dict(sternzeit=40, schritte=[
 stroemung('Das lebendige Licht: Wer leuchtet selbst, wer spielt nur im Licht? Wische jede Karte – oder tippe das Fach an.',
  [('leuchten', 'Leuchten selbst', '✨'), ('spielen', 'Spielen im Licht', '🐬')],
  [(t, 'leuchten') for t in ['Infusionstierchen', 'Medusen', 'Asterien', 'Aurelien']] + [(t, 'spielen') for t in ['Delphine', 'Fächerfische', 'Hornfische', 'Klippfische']],
  '† Kleine Tierchen, Quallen und Sterne leuchten; Delphine und Fische tummeln sich darin.')])
S[4] = dict(schritte=[
 leiste('Der Morgen des 18. Januar: Ordne, was geschieht. Eine Karte geschieht nicht.',
  ['Der Lieutenant spricht einen anderen Satz.', 'Nemo sucht mit dem Fernrohr den Horizont ab.', 'Die Maschine verstärkt ihre Kraft, die Schraube dreht reißend schnell.',
   'Arronax holt sein eigenes Fernrohr aus dem Salon.', 'Nemo reißt es ihm aus der Hand.', '„Sie müssen sich einsperren lassen.“',
   'In der Zelle steht das Frühstück bereit.', 'Das Licht erlischt, alle schlafen ein.'],
  ['Nemo erklärt, was er am Horizont gesehen hat.'], '† Erst der fremde Satz, dann Nemos Blick, dann die Maschine. Erklären tut Nemo nichts.')])
S[5] = dict(schritte=[
 brett('Was bemerkt Arronax wo? Lege jede Beobachtung zu ihrem Ort.', [('morgen', 'Am Morgen'), ('salon', 'Nemo im Salon'), ('kranker', 'Beim Kranken')],
  [('Er erwacht in seinem eigenen Zimmer', 'morgen'), ('Die Luken sind wieder offen', 'morgen'), ('Der Lieutenant spricht wieder den gewohnten Satz', 'morgen'),
   ('Gerötete Augen, nicht vom Schlaf erquickt', 'salon'), ('Nimmt ein Buch und legt es gleich wieder hin', 'salon'), ('Befragt die Instrumente, ohne Notizen zu machen', 'salon'),
   ('Ein Mann von etwa vierzig Jahren, energische Züge', 'kranker'), ('Er versteht kein Französisch', 'kranker')],
  '† Morgen: Zimmer, Luken, Satz. Salon: Augen, Buch, Instrumente. Kranker: Alter und Sprache.', art='stuetzt')])
S[6] = dict(schritte=[
 kurs('Der Weg in die Tiefe: Ziehe den Weg der Taucher vom Nautilus durch alle Wegpunkte bis zur Lichtung.', KURS6,
      '† Erst rechts den Abhang hinunter, dann links zur Korallenbank, dann in die Galerie und hinab zur Lichtung.',
      '† Raster vereinfacht, oben flach, unten tief; das Buch nennt nur die Folge der Wegstücke.')])
WISSEN = {
 1: 'Die Fahrt (Kap. 23): Am 10. Januar fährt der Nautilus mit fünfunddreißig Meilen in der Stunde gerade nach Westen. Am 11. Januar fährt er am Kap Wassel vorbei. Er vermeidet die Klippen von Morny links und die Riffe Victoria rechts. Am 13. Januar ist die Insel Timor in Sicht, dann die kleine Insel Rotti. Danach fährt er an den Klippen Cartier, Hibernia, Seringapatam und Scott vorüber; am 14. Januar ist er über alle Länder hinaus.',
 2: 'Messen in der Tiefe (Kap. 23): Gewöhnlich nimmt man thermometrische Sonden, deren Gläser oft unter dem Druck zerbrechen, oder Apparate, die sich auf den Widerstand der Metalle gegen elektrische Ströme stützen. Die so gewonnenen Ergebnisse lassen sich nicht hinreichend kontrollieren. Nemo dagegen fährt selbst in die Tiefe; sein Thermometer zeigt ihm unmittelbar und sicher den Grad.\n\nNemos Dichtezahlen (Süßwasser = 1; so viel dichter ist das Meer): Atlantisches Meer ein Achtundzwanzigtausendstel, Stiller Ozean ein Sechsundzwanzigtausendstel, Mittelländisches Meer ein Dreißigtausendstel, Ionisches Meer ein Achtzehntausendstel, Adriatisches Meer ein Neunundzwanzigtausendstel.',
 3: 'Das Meeresleuchten (Kap. 23): Das Licht kommt von Myriaden leuchtender Tierchen, See-Infusionstierchen, durchsichtigen Gallertkügelchen mit fadenförmigen Fühlern. Ihr Leuchten wird verdoppelt durch den Schimmer der Medusen, Asterien, Aurelien und anderer leuchtender Pflanzentiere. Darin tummeln sich wie Salamander Delphine, drei Meter lange Fächerfische, bunte Hornfische, Klippfische und tausend andere.',
 4: 'Der 18. Januar (Kap. 23): Auf der Plattform spricht der Lieutenant statt des gewohnten Satzes einen anderen. Sofort kommt Nemo herauf und richtet sein Fernrohr auf den Horizont. Auf seinen Befehl verstärkt die Maschine ihre Kraft, die Schraube dreht sich reißend schnell. Arronax holt sein eigenes Fernrohr aus dem Salon; ehe er hindurchsehen kann, reißt Nemo es ihm aus der Hand. Nemo verlangt: „Sie müssen sich nebst Ihren Gefährten einsperren lassen.“ Eine Frage erlaubt er nicht, erklärt nichts. In der Zelle ist der Tisch zum Frühstück gedeckt. Nach dem Essen erlischt die Lichtkugel, und alle drei schlafen ein; den Speisen war ein Schlafmittel beigemischt.',
 5: 'Der 19. Januar (Kap. 24): Am Morgen erwacht Arronax in seinem eigenen Zimmer; die am Abend geschlossenen Luken sind offen. Der Lieutenant spricht auf der Plattform wieder den gewohnten Satz. Gegen zwei Uhr kommt Nemo in den Salon: Seine geröteten Augen sind nicht vom Schlaf erquickt; er nimmt ein Buch und legt es gleich wieder hin, befragt seine Instrumente, ohne wie gewöhnlich Notizen zu machen. Der Kranke ist ein Mann von etwa vierzig Jahren mit energischen Zügen. Nemo sagt: „Dieser Mann versteht nicht Französisch.“',
 6: 'Der Weg (Kap. 24): Sie verlassen den Nautilus, der in zehn Metern Tiefe auf festem Grund liegt. Ein sanfter Abhang endet an unebenem Grund, fünfzehn Klafter tief. Sie gehen an einer Korallenbank entlang, die sich gerade bildet. Dann führt Nemo sie durch eine dunkle Galerie hundert Meter tief hinab. Nach zwei Stunden erreichen sie dreihundert Meter Tiefe, einen Wald aus versteinerten Bäumen mit einer Lichtung; in ihrer Mitte steht ein Kreuz aus Korallen.'}
schreibe(6, 'Das Korallenreich', BUCH, S, WISSEN, BILD, titel_belohnung={6: 'Leser des ersten Bandes'})
