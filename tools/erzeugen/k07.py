# Erzeugt levels/k07_l01..07.json aus drehbuch-kapitel-7.md + Spieldaten. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 2, Kap. 1–3 (Hartleben).
from gemeinsam import leiste, brett, stroemung, zahl, schreibe
from k07_daten import BILD, KURS6
from kurshilfe import min_zuege
BUCH = {1: 'Bd. 2, Kap. 1 (erster Teil)', 2: 'Bd. 2, Kap. 1 (zweiter Teil)', 3: 'Bd. 2, Kap. 1 (Schluss)', 4: 'Bd. 2, Kap. 2 (erster Teil)',
        5: 'Bd. 2, Kap. 2 (zweiter Teil)', 6: 'Bd. 2, Kap. 3 (erster Teil)', 7: 'Bd. 2, Kap. 3 (zweiter Teil)'}
W, St = 'widerlegt', 'stuetzt'
S = {}
S[1] = dict(schritte=[
 brett('Wer ist Kapitän Nemo? Lege jedes Zeichen zu der Meinung, die es stützt.', [('conseil', 'Conseil: ein verkanntes Genie'), ('arronax', 'Arronax: Er plant Vergeltung')],
  [('Er erwidert die Gleichgültigkeit der Menschen mit Verachtung', 'conseil'), ('Er ist der Täuschungen der Welt müde', 'conseil'), ('Im Meer hat sein Geist freies Wirken', 'conseil'),
   ('Die Nacht im Gefängnis, betäubt durch Schlaf', 'arronax'), ('Das Fernrohr, gewaltsam weggerissen', 'arronax'), ('Die tödliche Wunde, angeblich von einem Stoß des Nautilus', 'arronax')],
  '† Was nach Flucht vor den Menschen klingt, passt zu Conseil; die rätselhaften Ereignisse der letzten Tage zu Arronax.', art=St),
 zahl('Vom 21. bis 23. Januar fährt der Nautilus 540 Meilen in 24 Stunden.', 'Wie viele ganze Meilen sind das in einer Stunde (abgerundet)?', '540 : 24 ≈', 'Meilen', 22,
      '24 × 20 = 480; es bleiben 60, das reicht für zwei weitere Stunden-Portionen.')])
S[2] = dict(sternzeit=40, schritte=[
 stroemung('Über und unter dem Wasser: Wische jede Karte zu den Seevögeln oder zu den Meerestieren – oder tippe das Fach an.',
  [('voegel', 'Seevögel', '🕊'), ('meer', 'Meerestiere', '🐢')],
  [(t, 'voegel') for t in ['Albatros', 'Fregattvogel', 'Phaëton', 'Meerschwalbe']] + [(t, 'meer') for t in ['Karettschildkröte', 'Kofferfisch', 'Trigone', 'Argonaut']],
  '† Was fliegt und schreit, ist ein Vogel; Schildkröte, Fische und Argonaut leben im Wasser.'),
 leiste('Das Manöver der Argonauten: Ordne, was in einem Augenblick geschieht. Eine Karte stimmt nicht.',
  ['Sechs Fühlfäden schwimmen auf dem Wasser, zwei sind wie Segel aufgespannt.', 'Plötzlicher Schrecken, wie auf ein Signal.', 'Alle Segel verschwinden.',
   'Die Arme ziehen sich ein, die Körper schrumpfen.', 'Die Muscheln kehren sich um und ändern ihren Schwerpunkt.', 'Die ganze Flottille sinkt unter.'],
  ['Die Argonauten tauchen der Größe nach unter.'], '† Erst segeln, dann der Schrecken; Segel weg, Arme ein, Muschel umdrehen, sinken. Alle zugleich, nicht nach Größe.')])
S[3] = dict(schritte=[
 dict(mechanik='sortieren-b', aufgabe='Woher kommt das Weiß? Lege jede Beobachtung auf die Erklärung, die sie widerlegt oder stützt.',
      tafeln=[dict(id='mond', name='Mondlicht'), dict(id='milch', name='Milch'), dict(id='tiere', name='Winzige Tierchen')],
      karten=[dict(text='Der Mond steht noch unter dem Horizont', passt=[dict(tafel='mond', art=W)]),
              dict(text='Der Mond ist erst seit zwei Tagen im Wachsen', passt=[dict(tafel='mond', art=W)]),
              dict(text='Das Wasser hat sich nicht in Milch verwandelt', passt=[dict(tafel='milch', art=W)]),
              dict(text='Myriaden farbloser Tierchen, wie Gallerte', passt=[dict(tafel='tiere', art=St)]),
              dict(text='Haardünn und nicht länger als ein Fünftel Millimeter', passt=[dict(tafel='tiere', art=St)]),
              dict(text='Manche hängen meilenweit zusammen', passt=[dict(tafel='tiere', art=St)])],
      minZuege=6, zuglimitPuffer=2, tipps=['† Mondkarten gegen das Mondlicht, Conseils Satz gegen die Milch, alles über Tierchen für die Tierchen.']),
 zahl('Arronax erklärt Conseil die Tierchen des Milchmeers.', 'Ein Tierchen ist ein Fünftel Millimeter lang. Wie viele liegen hintereinander auf einem Zentimeter (10 mm)?', '10 × 5 =', 'Tierchen', 50,
      'Auf einen Millimeter passen fünf.')])
S[4] = dict(schritte=[
 zahl('Im März kommen die Perlenfischer in den Golf von Manaar.', 'Dreihundert Boote, jedes mit zehn Ruderern und zehn Fischern. Wie viele Männer sind es zusammen?', '300 × 20 =', 'Männer', 6000,
      'Jedes Boot trägt zwanzig Männer.'),
 leiste('Wie lange halten die Taucher unter Wasser aus? Lege jede Zeit zu ihrer Gruppe.', ['30 Sekunden', '57 Sekunden', '87 Sekunden', '5 Minuten'], [],
  '† Durchschnitt am kürzesten, Parcevals Bericht am längsten (und wenig glaubhaft).',
  labels=['Im Durchschnitt', 'Manche Taucher', 'Sehr geschickte, aber selten', 'Parcevals Bericht (wenig glaubhaft)'])])
S[5] = dict(schritte=[
 brett('Was ist eine Perle? Lege jede Antwort zu dem, der die Perle so sieht.',
  [('dichter', 'Dichter'), ('orient', 'Orientalen'), ('frauen', 'Frauen'), ('chemiker', 'Chemiker'), ('natur', 'Naturkundige')],
  [('Eine Träne des Meeres', 'dichter'), ('Ein fest gewordener Tautropfen', 'orient'), ('Ein Kleinod für Finger, Hals oder Ohr', 'frauen'),
   ('Phosphorsaures und kohlensaures Salz mit etwas Leim', 'chemiker'), ('Eine krankhafte Ausscheidung des Perlmutter-Organs', 'natur')],
  '† Träne: Dichter. Tautropfen: Orient. Schmuck: Frauen. Salze: Chemiker. Ausscheidung: Naturkundige.', art=St),
 leiste('Die Siebe: Welche Perlen bleiben in welchem Sieb? Lege jedes Sieb zu seiner Sorte.',
  ['Sieb mit 20 bis 80 Löchern', 'Sieb mit 100 bis 800 Löchern', 'Sieb mit 900 bis 1000 Löchern'], [],
  '† Je weniger Löcher, desto größer die Löcher, desto größer die Perlen, die zurückbleiben.', labels=['Erste Sorte', 'Zweite Sorte', 'Saatperlen'])])
S[6] = dict(schritte=[
 dict(mechanik='kurs', aufgabe='Über die Perlenbank: Ziehe den Weg der Taucher vom Boot durch alle Wegpunkte bis zur Grotte. Felsen und festsitzende Muscheln versperren den Weg.',
      **KURS6, zuglimitPuffer=4, minZuege=min_zuege(KURS6), rasterHinweis='† Raster vereinfacht; das Buch nennt nur die Folge der Wegstücke.',
      tipps=['† Erst nach rechts auf den ebenen Boden, dann links zur Felsstraße, rechts zur Bank, rechts hinauf zum hohen Punkt, dann links hinab zur Grotte.'])])
S[7] = dict(schritte=[
 leiste('Ordne die Rettung des Perlentauchers. Eine Karte geschieht nicht.',
  ['Der Schwanz des Hais trifft den Taucher, er fällt zu Boden.', 'Nemo stellt sich dem Hai entgegen.', 'Ned Land kommt Nemo mit der Harpune zu Hilfe.',
   'Nemo schneidet den Strick zum Stein durch.', 'Ein Tritt mit der Ferse trägt beide zur Oberfläche.', 'Nemo und Conseil reiben den Taucher, bis er die Augen aufschlägt.',
   'Nemo drückt ihm ein Säckchen voll Perlen in die Hand.'],
  ['Nemo schenkt ihm die große Perle aus der Grotte.'], '† Erst die Gefahr, dann Nemo, dann Ned; danach der Strick, der Aufstieg, das Reiben und das Geschenk. Die große Perle bleibt in der Grotte.')])
WISSEN = {
 1: 'Zwei Meinungen (Bd. 2, Kap. 1): Conseil hält Nemo für einen verkannten Gelehrten, der den Menschen ihre Gleichgültigkeit mit Verachtung erwidert, für ein unverstandenes Genie, das der Täuschungen der Welt müde ist und sich ins Meer geflüchtet hat, wo sein Geist frei wirken kann. Arronax denkt an das Geheimnis der letzten Nacht, als sie gefangen und durch Schlaf gefesselt waren, an das gewaltsam weggerissene Fernrohr und an die tödliche Wunde des Mannes, die von einem Stoß des Nautilus herrühren sollte. Er vermutet „fürchterliche Repressalien“, also Vergeltung.\n\nVom 21. bis 23. Januar fährt der Nautilus 250 Lieues in 24 Stunden, also 540 Meilen.',
 2: 'Tiere des Indischen Ozeans (Bd. 2, Kap. 1): Über dem Meer: Albatrosse, die schreien wie ein Esel, Fregattvögel, die Fische von der Oberfläche fangen, Phaëtons und Meerschwalben. Im Meer: Karettschildkröten, Kofferfische mit Knochenpanzer, Trigonen mit Stacheln, und am 25. Januar eine Schar von mehreren hundert Argonauten.\n\nDie Argonauten: Von ihren acht Fühlfäden schwimmen sechs oben auf dem Wasser, zwei sind wie ein Segel aufgespannt. Dann befällt sie ein plötzlicher Schrecken. Wie auf ein Signal verschwinden alle Segel, die Arme ziehen sich ein, die Körper schrumpfen, die Muscheln ändern durch Umkehren ihren Schwerpunkt, und die ganze Flottille sinkt unter, alle in einem Augenblick.',
 3: 'Das Milchmeer (Bd. 2, Kap. 1): Mondlicht kann es nicht sein, denn der Mond ist erst seit zwei Tagen im Wachsen und steht noch unter dem Horizont. Conseil sagt selbst: Das Wasser hat sich nicht in Milch verwandelt. Arronax erklärt: Die weiße Farbe kommt von Myriaden Infusionstierchen, farblos, wie Gallerte, haardünn und nicht länger als ein Fünftel Millimeter. Manche hängen meilenweit zusammen.',
 4: 'Die Perlenfischer von Ceylon (Bd. 2, Kap. 2): Im März kommen dreihundert Boote in den Golf von Manaar; jedes ist mit zehn Ruderern und zehn Fischern besetzt. Wie lange halten Taucher aus? Im Durchschnitt nach Nemo nur dreißig Sekunden. Manche Taucher bringen es auf siebenundfünfzig Sekunden, sehr geschickte auf siebenundachtzig, doch die sind selten. Der Engländer Parceval berichtet von einem Taucher, der fünf Minuten unter Wasser blieb; das hält Nemo für wenig glaubhaft.',
 5: 'Was ist eine Perle? (Bd. 2, Kap. 2): Für den Dichter eine Träne des Meeres; für die Orientalen ein fest gewordener Tautropfen; für die Frauen ein Kleinod, das sie am Finger, am Hals oder am Ohr tragen; für den Chemiker eine Mischung von phosphorsaurem und kohlensaurem Salz mit ein wenig Leim; für den Naturkundigen eine krankhafte Ausscheidung des Organs, das bei einigen Muscheln die Perlmutter erzeugt.\n\nDie Siebe: Perlen, die in den Sieben mit zwanzig bis achtzig Löchern zurückbleiben, sind ersten Ranges; die bei hundert bis achthundert Löchern nicht durchfallen, bilden die zweite Sorte; für die dritte Sorte, die Saatperlen, braucht man Siebe mit neunhundert bis tausend Löchern.',
 6: 'Der Weg (Bd. 2, Kap. 3): Vom Boot aus fassen sie anderthalb Meter tief Grund auf ebenem Sand. Nach zehn Minuten sind sie fünf Meter tief, der Boden wird fast eben. Dann wird aus dem Sand eine Straße mit runden Felsstücken. Gegen sieben Uhr betreten sie die Perlmuschelbank; die Muscheln sind mit braunem Byssus fest angeheftet. Danach steigt der Boden, bis Arronax’ Arm über den Meeresspiegel reicht. Zuletzt stoßen sie auf hohe, zugespitzte Felsen, und eine ungeheure Grotte öffnet sich.',
 7: 'Die Rettung (Bd. 2, Kap. 3): Ein großer Hai stürzt auf den Taucher; der weicht dem Biss aus, wird aber vom Schwanz auf die Brust getroffen und fällt zu Boden. Nemo springt auf und stellt sich dem Hai entgegen. Als Nemo unter dem Tier zu Boden gedrückt wird, kommt Ned Land mit seiner Harpune zu Hilfe. Nemo steht unverletzt auf, schneidet den Strick durch, mit dem der Taucher an seinen Stein gebunden ist, nimmt ihn in die Arme, und ein Tritt mit der Ferse bringt beide zur Oberfläche. Im Kanu reiben Conseil und Nemo den Taucher kräftig, bis er die Augen aufschlägt. Dann zieht Nemo ein Säckchen voll Perlen aus der Tasche und drückt es ihm in die Hand. Die große Perle aus der Grotte lässt Nemo weiter wachsen.'}
schreibe(7, 'Indischer Ozean und die Perle', BUCH, S, WISSEN, BILD, titel_belohnung={7: 'Freund der Perlentaucher'})
