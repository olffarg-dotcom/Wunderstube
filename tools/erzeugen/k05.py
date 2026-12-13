# Erzeugt levels/k05_l01..08.json aus drehbuch-kapitel-5.md + Spieldaten. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 1, Kap. 19–22 (Hartleben).
from gemeinsam import leiste, brett, stroemung, zahl, schreibe
from k05_daten import BILD, KURS4
from kurshilfe import min_zuege
BUCH = {1: 'Bd. 1, Kap. 19 (erster Teil)', 2: 'Bd. 1, Kap. 19 (zweiter Teil)', 3: 'Bd. 1, Kap. 20 (erster Teil)', 4: 'Bd. 1, Kap. 20 (zweiter Teil)',
        5: 'Bd. 1, Kap. 21 (erster Teil)', 6: 'Bd. 1, Kap. 21 (zweiter Teil)', 7: 'Bd. 1, Kap. 22 (erster Teil)', 8: 'Bd. 1, Kap. 22 (zweiter Teil)'}
S = {}
S[1] = dict(schritte=[
 leiste('Wie wurde aus nacktem Kalk eine grüne Insel? Ordne, was nacheinander geschah. Eine Karte gehört zu der Theorie, die Arronax ablehnt.',
  ['Ein Samenkorn fällt auf Kalkgrund mit Humus aus Fischen und Seepflanzen.', 'Eine Kokosnuss treibt an die Küste, der Keim wurzelt.',
   'Der Baum hemmt die Verdunstung, ein Bach entsteht.', 'Würmer und Insekten kommen auf Baumstämmen.', 'Schildkröten brüten ihre Eier aus.',
   'Vögel nisten im jungen Wald.', 'Der Mensch erscheint.'],
  ['Ein Vulkangipfel unter dem Meer trägt den Bau.'], '† Erst Boden und Pflanzen, dann Wasser, dann die Tiere vom kleinsten bis zu den Vögeln, zuletzt der Mensch.'),
 zahl('Conseil fragt, wie lange die Felswände gewachsen sind.', 'Die Gelehrten schätzen den Zuwachs auf ein Achtel Zoll in hundert Jahren. Wie viele Jahre braucht ein ganzer Zoll?',
      '8 × 100 =', 'Jahre', 800, 'Ein Zoll sind acht Achtel.')])
S[2] = dict(schritte=[
 leiste('Was jeder weiß: Lege jedes Ereignis der Suche nach La Pérouse auf sein Jahr.',
  ['La Pérouse fährt mit Boussole und Astrolabe ab.', 'D’Entrecasteaux sucht vergeblich und fährt an Vanikoro vorbei.',
   'Dillon kauft auf Tikopia einen silbernen Degengriff.', 'Dillon findet im Hafen Vanou die Glocke von Brest.', 'Dumont d’Urville errichtet ein Denkmal.'],
  [], '† Nach Nemo fuhr La Pérouse 1785 ab; Dillon kam zweimal, erst nach Tikopia, dann nach Vanikoro.', labels=['1785', '1791', '1824', '1827', '1828']),
 brett('Wer fand was? Lege jeden Fund zu dem, der ihn fand.', [('dillon', 'Kapitän Dillon'), ('durville', 'Dumont d’Urville'), ('nemo', 'Kapitän Nemo')],
  [('Silberner Degengriff mit Inschrift', 'dillon'), ('Bronzene Glocke: „Bazin hat mich verfertigt“', 'dillon'), ('Eine achtzehnpfündige Kugel', 'dillon'),
   ('Ein Anker von achtzehn Zentnern', 'durville'), ('Zwei kupferne Steinmörser', 'durville'),
   ('Blechbüchse mit dem Wappen Frankreichs', 'nemo'), ('Instruktionen mit Randbemerkungen Ludwigs XVI.', 'nemo')],
  '† Dillon: Degengriff, Glocke, Kugel. D’Urville: Anker und Mörser. Nemo: die Büchse mit den Papieren.', art='stuetzt')])
S[3] = dict(sternzeit=40, schritte=[
 stroemung('Neujahr an Bord: Wer denkt so? Wische jede Aussage zu Conseil oder zu Ned – oder tippe das Fach an.',
  [('conseil', 'Conseil', '🙂'), ('ned', 'Ned Land', '⚓')],
  [(t, 'conseil') for t in ['Ein gutes Jahr ließe uns alles sehen', 'Eine solche Gelegenheit bekommen wir nie wieder', 'Denkt eifrig ans Hierbleiben', 'Richtet sich gern nach der Regel an Bord']]
  + [(t, 'ned') for t in ['Positiver Geist und gebieterischer Magen', 'Vermisst Wein, Brot und Fleisch', 'Denkt ans Entfliehen', 'Fische betrachten und essen genügt ihm nicht']],
  '† Conseil will sehen und bleiben, Ned will essen und fliehen.'),
 zahl('Von Vanikoro bis zur Südostspitze Papuasiens fährt der Nautilus sehr schnell.', 'Er legt 750 Lieues in drei Tagen zurück. Wie viele Lieues sind das an einem Tag?',
      '750 : 3 =', 'Lieues', 250, 'Teile 750 durch 3.')])
S[4] = dict(schritte=[
 dict(mechanik='kurs', aufgabe='Durch die Torres-Straße: Ziehe den Weg des Nautilus von der Einfahrt durch alle Wegpunkte. Inseln und Korallenspitzen versperren den Weg.',
      **KURS4, zuglimitPuffer=4, rasterHinweis='† Seekarte vereinfacht, Norden oben; das Buch nennt nur die Folge der Richtungen.',
      tipps=['† Erst nach Norden um Murray herum, dann nach Südwesten, dann nach Nordwesten, zuletzt gerade nach Westen.'])])
S[4]['schritte'][0]['minZuege'] = min_zuege(KURS4)
S[5] = dict(sternzeit=45, schritte=[
 stroemung('Conseil hält im Boot Plätze frei. Wische jede Ernte auf ihren Platz – oder tippe das Fach an.',
  [('brot', 'Brot und Mehl', '🍞'), ('obst', 'Obst', '🍌'), ('gemuese', 'Gemüse', '🥬')],
  [('Brotfrucht', 'brot'), ('Sago', 'brot'), ('Bananen', 'obst'), ('Jacks', 'obst'), ('Mangos', 'obst'), ('Ananas', 'obst'),
   ('Palmkohl', 'gemuese'), ('Kleine Bohnen', 'gemuese'), ('Yams', 'gemuese')],
  '† Brotfrucht und Sago geben Brot und Mehl; Bananen, Jacks, Mangos, Ananas sind Obst; Palmkohl, Bohnen und Yams sind Gemüse.'),
 leiste('Neds Brotpastete: Ordne die Zubereitung. Eine Karte gehört zum Sago.',
  ['Ned zündet mit einem Brennglas ein Feuer an.', 'Conseil bringt ein Dutzend Früchte.', 'Ned schneidet sie in dicke Schnitten.',
   'Die Schnitten kommen über das Kohlenfeuer.', 'Sie sind ganz von Kohle umgeben.', 'Darin: weißer Teig, zarte Krume wie Artischocke.'],
  ['Mehl durchsieben und in Formen hart werden lassen.'], '† Erst Feuer, dann Früchte holen, schneiden, rösten. Sieben und Formen gehören zum Sagomehl.')])
S[6] = dict(schritte=[
 leiste('Der große Smaragdvogel: Lege jede Farbe auf ihren Körperteil.',
  ['gelb', 'braun', 'nussfarbig mit purpurnen Spitzen', 'blassgelb', 'smaragden', 'kastanienbraun'],
  [], '† Gelb und blassgelb nicht verwechseln: blass ist der Kopf. Kastanienbraun sind Bauch und Brust.',
  labels=['Schnabel', 'Füße und Krallen', 'Flügel', 'Kopf und Hinterhals', 'Kehle', 'Bauch und Brust']),
 leiste('Wie man Paradiesvögel fälscht: Ordne, was die Fälscher tun. Eine Karte gehört zum Fang.',
  ['Zur Zeit der Ostpassatwinde verlieren die Vögel ihre Schwanzfedern.', 'Fälscher sammeln die Federn.', 'Sie passen sie einem zugestutzten Papagei an.',
   'Sie färben die Anfügung.', 'Sie firnissen den Vogel.', 'Versand an Museen und Liebhaber in Europa.'],
  ['Sie fangen den Vogel mit Leim.'], '† Federn sammeln, anpassen, färben, firnissen, verschicken. Mit Leim wird gefangen, nicht gefälscht.')])
S[7] = dict(schritte=[
 brett('Arronax ist voller Sorgen. Lege jede Antwort auf die Sorge, die sie widerlegt.',
  [('viele', 'Es sind sehr viele'), ('kaehne', 'Sie kommen mit Kähnen heran'), ('luft', 'Die Luft wird schlecht'), ('strand', 'Der Nautilus ist gestrandet')],
  [('Wären alle Bewohner Papuasiens am Ufer, hätte der Nautilus nichts zu fürchten', 'viele'),
   ('Ein Druck auf einen elektrischen Knopf: Boot geborgen, Luken geschlossen', 'kaehne'),
   ('Eisenwände, denen die Kugeln der Fregatte nichts anhaben konnten', 'kaehne'),
   ('Gefüllte Behälter geben einige Kubikmeter Sauerstoff ab', 'luft'),
   ('Morgen um zwei Uhr vierzig hebt die Flut den Nautilus', 'strand'),
   ('Gebaut für den Meeresgrund, ohne d’Urvilles mühsame Manöver', 'strand')],
  '† Zahl: Nemos Satz über ganz Papuasien. Kähne: Knopf und Eisenwände. Luft: die Behälter. Strandung: Flut und Bauweise.')])
S[8] = dict(schritte=[
 leiste('Der Nachmittag des Aufbruchs: Ordne, was geschieht. Eine Karte geschieht nicht.',
  ['Die Wanduhr zeigt zwei Uhr dreißig.', 'Ein Zittern im Rumpf, Kalkstein kratzt an der Verkleidung.', 'Zwei Uhr fünfunddreißig: Nemo erscheint im Salon.',
   'Männer öffnen die Luken, draußen tobt Geschrei.', 'Der erste Eingeborene fasst das Geländer und wird zurückgeworfen.',
   'Ned packt das Geländer: „Ich bin vom Blitz getroffen!“', 'Genau um zwei Uhr vierzig hebt die Flut den Nautilus.'],
  ['Die Mannschaft treibt die Papuas mit Waffen zurück.'], '† Nach der Uhrzeit ordnen; Ned fasst das Geländer erst, nachdem er die anderen gesehen hat. Niemand greift zu Waffen.')])
WISSEN = {
 1: 'Wie die Inseln entstehen (Kap. 19): Ein Samenkorn, vom Sturm hergetragen, fällt auf Kalkgrund, vermischt mit verwesten Fischen und Seepflanzen (Humus). Eine Kokosnuss treibt an die neue Küste; der Keim wurzelt. Der wachsende Baum hemmt die Verdunstung; es entsteht ein Bach. Die Pflanzen nehmen zu. Würmer und Insekten kommen auf Baumstämmen, die der Wind von anderen Inseln wegtrieb. Schildkröten brüten ihre Eier aus. Vögel nisten im jungen Wald. Zuletzt erscheint der Mensch.\n\nDie andere Theorie, die Arronax ablehnt: Grundlage der Bauten seien Gipfel von Bergen oder Vulkanen dicht unter dem Meeresspiegel.\n\nZuwachs der Felswände nach den Gelehrten: ein Achtel Zoll in hundert Jahren.',
 2: 'Die Suche nach La Pérouse (Kap. 19): Nach Nemo fuhr La Pérouse am 7. Dezember 1785 mit den Korvetten Boussole und Astrolabe ab. 1791 suchte d’Entrecasteaux mit Recherche und Espérance vergeblich und fuhr sogar an Vanikoro vorbei. 1824 kaufte Kapitän Dillon auf der Insel Tikopia einen silbernen Degengriff mit Inschrift. 1827 ankerte Dillon im Hafen Vanou auf Vanikoro und fand eiserne Geräte, Anker, eine achtzehnpfündige Kugel und eine bronzene Glocke mit der Inschrift „Bazin hat mich verfertigt“. 1828 holte Dumont d’Urville einen Anker von achtzehn Zentnern, eine Kanone, Bleiblöcke und zwei kupferne Steinmörser herauf und errichtete ein Denkmal. Nemo fand an der Stelle des zweiten Schiffbruchs eine blecherne Büchse mit dem Wappen Frankreichs; darin die Instruktionen des Marineministers mit Randbemerkungen Ludwigs XVI.',
 3: 'Neujahr 1863 (Kap. 20): Conseil meint, ein gutes Jahr wäre eines, das sie alles sehen lässt; eine solche Gelegenheit bekämen sie nie wieder. Er richtet sich gern nach der Regel an Bord und denkt so eifrig ans Hierbleiben wie Ned ans Entfliehen. Ned ist nach Conseil ein positiver Geist mit gebieterischem Magen: Fische betrachten und stets Fische essen genügt ihm nicht, ihm fehlen Wein, Brot und Fleisch.\n\nVon Vanikoro bis zur Südostspitze Papuasiens legt der Nautilus in drei Tagen 750 Lieues zurück.',
 4: 'Der Weg durch die Torres-Straße (Kap. 20): Der Nautilus hält sich nördlich, an der Insel Murray vorbei, dann wieder südwestlich auf die Cumberland-Straße zu. Dann fährt er nordwestlich durch viele Eilande auf die Insel Tound und den Schlimmen Kanal zu. Mit abermals veränderter Richtung fährt er schließlich gerade westlich auf die Insel Queboroar zu.',
 5: 'Die Ernte auf Queboroar (Kap. 21): Conseil will drei Plätze im Boot freihalten: für Obst, für Gemüse und für Wildbret. Brot liefert der Brotfruchtbaum; Mehl, der Sago, kommt aus dem Stamm der Sagopalme. Als Obst sammeln sie Bananen, riesige Jacks, Mangos und Ananas. Auf dem Heimweg holen sie Palmkohl, kleine Bohnen und Yams (Gemüse).\n\nNeds Brotfrucht: Er zündet mit einem Brennglas ein Feuer an. Conseil bringt ihm ein Dutzend Früchte. Ned zerlegt sie in dicke Schnitten und setzt sie über das Kohlenfeuer. Nach einigen Minuten sind sie völlig von Kohle umgeben; darin ein weißer Teig, eine zarte Krume wie Artischocke.\n\nDen Sago will Ned später aus dem Stamm klauben, durchsieben, an der Sonne trocknen und in Formen hart werden lassen.',
 6: 'Der große Smaragdvogel (Kap. 21): Der Schnabel ist gelb, Füße und Krallen braun, die Flügel nussfarbig mit purpurfarbenen Spitzen, Kopf und Hinterhals blassgelb, die Kehle smaragden, Bauch und Brust kastanienbraun.\n\nFalsche Paradiesvögel: Zur Zeit der Ostpassatwinde verlieren die Paradiesvögel ihre Schwanzfedern. Die Fälscher sammeln sie und passen sie einem zugestutzten Papagei geschickt an. Dann färben sie die Anfügung, firnissen den Vogel und schicken ihn an Museen und Liebhaber in Europa.\n\nGefangen werden Paradiesvögel dagegen mit Schlingen oder mit Leim.',
 7: 'Arronax’ Sorgen und die Antworten (Kap. 22): Zur Zahl der Eingeborenen sagt Nemo: Wären alle Bewohner Papuasiens am Ufer beisammen, hätte der Nautilus nichts von ihren Angriffen zu fürchten. Als die Kähne kommen, drückt er auf einen elektrischen Knopf: Das Boot ist geborgen, die Luken sind geschlossen; die Eisenwände hielten schon den Kugeln der Fregatte stand. Weil die Luken geschlossen bleiben, wird die Luft nicht erneuert; aber die für alle Fälle gefüllten Behälter geben einige Kubikmeter Sauerstoff ab. Zur Strandung sagt Nemo: Der Nautilus ist für den Meeresgrund gebaut und braucht keine mühseligen Manöver wie d’Urvilles Korvetten; morgen um zwei Uhr vierzig nachmittags hebt ihn die Flut.',
 8: 'Der Nachmittag (Kap. 22): Um zwei Uhr dreißig zeigt die Wanduhr im Salon die Zeit; in zehn Minuten ist die Flut am höchsten. Schon spürt man eine Erschütterung im Rumpf, der Kalkstein der Korallen kratzt an der Verkleidung. Um zwei Uhr fünfunddreißig erscheint Nemo im Salon und lässt die Luken öffnen. An der Treppe sehen Ned und Conseil Männer die Luken öffnen, draußen tobt Geschrei. Der erste Eingeborene, der die Hand an das Geländer legt, wird zurückgeworfen, zehn weitere ebenso. Dann stürzt Ned auf die Treppe, packt das Geländer und wird zurückgeschleudert: „Ich bin vom Blitz getroffen!“ In diesem Moment, genau in der vierzigsten Minute, hebt die Flut den Nautilus. Die Mannschaft greift nicht zu Waffen.'}
schreibe(5, 'Vanikoro und die Torres-Straße', BUCH, S, WISSEN, BILD, titel_belohnung={8: 'Durch die Torres-Straße'})
