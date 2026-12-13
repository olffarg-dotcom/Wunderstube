# Erzeugt levels/k10_l01..08.json aus drehbuch-kapitel-10.md + Spieldaten. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 2, Kap. 9–10 (Hartleben).
from gemeinsam import leiste, brett, stroemung, zahl, schreibe
from k10_daten import BILD, KURS3
from kurshilfe import min_zuege
BUCH = {1: 'Bd. 2, Kap. 9 (Anfang)', 2: 'Bd. 2, Kap. 9 (erster Teil)', 3: 'Bd. 2, Kap. 9 (zweiter Teil)', 4: 'Bd. 2, Kap. 9 (dritter Teil)',
        5: 'Bd. 2, Kap. 9 (Schluss)', 6: 'Bd. 2, Kap. 10 (erster Teil)', 7: 'Bd. 2, Kap. 10 (zweiter Teil)', 8: 'Bd. 2, Kap. 10 (Schluss)'}
St = 'stuetzt'
S = {}
S[1] = dict(schritte=[leiste('Der 19. Februar: Ordne, was geschieht. Eine Karte geschieht nicht.',
  ['Der Kompass zeigt Süd-Süd-West.', 'Gegen halb zwölf steigt der Nautilus auf.', 'Ned ist schon auf der Plattform.', 'Nur einige Segel am Horizont, kein Land.',
   'Um zwölf scheint kurz die Sonne, der Lieutenant nimmt die Höhe.', 'Das Meer wird unruhig, die Luke schließt sich.', 'Eine Stunde später steht die Lage auf der Karte.'],
  ['Im Nebel zeigt sich eine Küste.'], '† Nach der Uhr: Kompass am Morgen, halb zwölf auftauchen, zwölf Uhr Sonne, dann hinab und eine Stunde später die Karte. Land zeigt sich nicht.')])
S[2] = dict(sternzeit=45, schritte=[stroemung('Die Nacht auf dem Meeresgrund: Sieht, hört oder fühlt Arronax es? Wische jede Karte – oder tippe das Fach an.',
  [('sehen', 'Sehen', '👁'), ('hoeren', 'Hören', '👂'), ('fuehlen', 'Fühlen', '✋')],
  [('Der rötliche Schein in der Ferne', 'sehen'), ('Medusen und Seefedern leuchten schwach', 'sehen'), ('Die weißliche Leuchte des Nautilus, immer kleiner', 'sehen'),
   ('Über dem Kopf ein Nieseln und Knistern', 'hoeren'), ('Unter den Sohlen kracht es trocken wie Gebein', 'hoeren'),
   ('Die Füße bleiben im Schlamm stecken', 'fuehlen'), ('Der Fuß gleitet auf klebrigem Tang aus', 'fuehlen')],
  '† Licht und Schein: sehen. Nieseln und Krachen: hören. Schlamm und Tang unter den Füßen: fühlen.')])
S[3] = dict(schritte=[dict(mechanik='kurs', aufgabe='Hinauf auf den Berg: Ziehe den Weg vom Nautilus durch alle Wegpunkte bis zur Hochfläche. Abgrund, steinerne Bäume und Felsen versperren den Weg.',
  **KURS3, zuglimitPuffer=4, rasterHinweis='Über die Kluft führt nur der wankende Baumstamm.', tipps=['† Erst nach links zu den Steinfeldern, hinauf zu den Aufgängen, dann zum Baumstamm über der Kluft.'],
  minZuege=min_zuege(KURS3))])
S[4] = dict(schritte=[
 dict(mechanik='abfolge', aufgabe='Die versunkene Stadt: Merke dir, was Arronax sieht, in seiner Reihenfolge.', wort='Trümmer',
      bewegungen=['Eingestürzte Dächer', 'Zerfallene Tempel', 'Umgestürzte Säulen', 'Ein riesiger Aquädukt', 'Eine Akropolis wie ein Parthenon', 'Spuren eines Hafenkais', 'Mauern und Straßen'],
      runden=[3, 5, 7], anzeigeMs=1100, tipps=['† Dächer, Tempel, Säulen, Aquädukt, Akropolis, Hafenkai, Mauern und Straßen.']),
 zahl('Vom Gipfel blickt Arronax nach beiden Seiten.', 'Über die Ebene, von der sie kamen, erhebt sich der Berg etwa 800 Fuß. Auf der anderen Seite aus doppelter Höhe. Wie hoch dort?', '800 × 2 =', 'Fuß', 1600,
      'Doppelt heißt: mal zwei.')])
S[5] = dict(schritte=[
 leiste('Platons Bericht: Ordne die Geschichte. Eine Karte stimmt nicht.',
  ['Solon spricht mit weisen Greisen aus Saïs.', 'Ein Greis erzählt von einer viel älteren Stadt Athen.', 'Die Atlanten herrschen über ein riesiges Festland.',
   'Ihre Herrschaft reicht bis Ägypten.', 'Sie wollen auch Griechenland beherrschen.', 'Sie weichen vor den Hellenen zurück.',
   'Überschwemmung und Erdbeben: In einer Nacht und einem Tag verschwindet die Atlantis.'],
  ['Die Hellenen erobern die Atlantis.'], '† Erst Solon und der Greis, dann Größe und Macht der Atlanten, ihr Rückzug und zuletzt der Untergang. Erobert hat die Atlantis niemand.'),
 zahl('Das Festland der Atlanten war größer als Afrika und Asien zusammen.', 'Es reichte vom 12. bis zum 40. Grad nördlicher Breite. Über wie viele Breitengrade?', '40 − 12 =', 'Grad', 28,
      'Ziehe den südlichsten Grad vom nördlichsten ab.')])
fische = [('rochen', 'Riesenrochen', 'Fünf Meter lang, schnellt sich über die Wasserfläche'), ('hai', 'Blaugrüner Hai', 'Im Wasser fast unsichtbar durch seine Durchsichtigkeit'),
          ('makaira', 'Makaira', 'Schwärzlich, drei Meter, ein scharfer Degen am Oberkiefer'), ('schwert', 'Schwertfisch', 'Acht Meter lang, zieht truppweise, gehorcht seinem Weibchen auf einen Wink'),
          ('trompete', 'Trompetenfisch', 'Anderthalb Fuß lang, ohne Zähne noch Zunge')]
S[6] = dict(schritte=[
 brett('Conseils Notizen: Lege jede Beschreibung zu ihrem Fisch.', [(i, n) for i, n, _ in fische], [(t, i) for i, _, t in fische],
  '† Groß und springend: Rochen. Unsichtbar: Hai. Drei Meter mit Degen: Makaira. Acht Meter im Trupp: Schwertfisch. Ohne Zähne: Trompetenfisch.', art=St),
 zahl('Der Nautilus fährt über der Atlantis nach Süden.', 'Von elf Uhr bis vier Uhr nachmittags, zwanzig Meilen in der Stunde. Wie viele Meilen?', '5 × 20 =', 'Meilen', 100,
      'Von elf bis vier sind es fünf Stunden.')])
S[7] = dict(schritte=[leiste('Wozu ein Hafen? Lege Nemos Kette in die richtige Reihenfolge. Eine Karte gehört nicht dazu.',
  ['Elektrizität, um sich zu bewegen', 'Elemente, um Elektrizität zu erzeugen', 'Natrium (Sodium), um die Elemente zu nähren', 'Kohle, um das Natrium zu bereiten', 'Kohlenminen, um die Kohle zu gewinnen'],
  ['Segel, um bei Windstille zu fahren'], '† Jede Karte erklärt die vorige: Strom braucht Elemente, Elemente brauchen Natrium, Natrium braucht Kohle, Kohle braucht Minen.',
  labels=['Der Nautilus braucht …', '… dafür …', '… dafür …', '… dafür …', '… dafür …'])])
S[8] = dict(schritte=[
 leiste('Der Rundgang im Vulkan: Ordne, was geschieht. Eine Karte geschieht nicht.',
  ['Am sandigen Ufer entlang', 'Steiler Aufstieg über glasige Trachyte', 'In dreißig Meter Höhe: schwarze Basaltsäulen wie eine Kolonnade', 'Bei zweihundertfünfzig Fuß ist kein Weiterkommen',
   'Ned findet einen Bienenstock', 'Hinab zum Ufer: Meerfenchel und Muscheln', 'Schlaf in einer glitzernden Grotte'],
  ['Ned klettert durch den Krater ins Freie'], '† Erst unten am Ufer, dann hinauf bis zur Grenze, seitwärts zu den Bienen, wieder hinab und in die Grotte. Durch den Krater kommt niemand.'),
 stroemung('Pflanze oder Tier? Wische, was im Vulkan lebt – oder tippe das Fach an.', [('pflanze', 'Pflanzen', '🌿'), ('tier', 'Tiere', '🐝')],
  [(t, 'pflanze') for t in ['Euphorbien', 'Heliotropien', 'Meerfenchel']] + [(t, 'tier') for t in ['Bienen', 'Sperber', 'Hummer', 'Krabben']],
  '† Euphorbien, Heliotropien und Meerfenchel wachsen; Bienen, Sperber, Hummer und Krabben sind Tiere.')])
WISSEN = {
 1: 'Der 19. Februar (Bd. 2, Kap. 9): Am Morgen zeigt der Kompass Süd-Süd-West. Gegen halb zwölf steigt der Nautilus auf; Ned ist schon auf der Plattform. Kein Land ist in Sicht, nur einige Segel am Horizont. Um zwölf scheint die Sonne einen Augenblick durch, und der Lieutenant nimmt die Höhe. Als das Meer unruhiger wird, steigen sie hinab und die Luke wird geschlossen. Eine Stunde danach ist die Lage auf der Karte eingetragen.',
 2: 'Der Weg zum Schein (Bd. 2, Kap. 9): In der Ferne leuchtet ein rötlicher Punkt. Die Füße bleiben oft in Schlamm stecken, der mit Algen durchknetet ist. Über dem Kopf hört Arronax ein Nieseln, das zu einem Knistern wird: Regen auf der Meeresoberfläche. Medusen und Seefedern beleuchten den Boden mit schwachem Schimmer. Der Fuß gleitet auf klebrigem Tang aus. Wendet er sich um, sieht er die weißliche Leuchte des Nautilus, die in der Ferne erblasst. Unter seinen Bleisohlen kracht es trocken, als zerträte er Gebein.',
 3: 'Der Aufstieg (Bd. 2, Kap. 9): Erst der schlammige Grund, dann Steinfelder, die Medusen schwach beleuchten. Um ein Uhr früh erreichen sie die ersten Aufgänge, durch einen Wald versteinerter Bäume. Arronax springt über einen tiefen Spalt und wagt sich über einen wankenden Baumstamm, der über eine Kluft führt. Zwei Stunden nach dem Aufbruch sind sie über der Baumgrenze, dann auf einer Hochfläche mit Ruinen.',
 4: 'Die versunkene Stadt (Bd. 2, Kap. 9): Arronax sieht eine Stadt in Trümmern: eingestürzte Dächer, zerfallene Tempel, umgestürzte Säulen, weiter hinaus einen riesigen Aquädukt, eine Akropolis mit den Formen eines Parthenon, die Spuren eines Hafenkais und lange Reihen zerfallener Mauern und verödeter Straßen.\n\nDer Berg erhebt sich nur sieben- bis achthundert Fuß über die Ebene, von der sie kamen; auf der anderen Seite aber aus doppelter Höhe.',
 5: 'Platons Bericht (Bd. 2, Kap. 9): Solon unterhielt sich mit weisen Greisen aus Saïs. Einer erzählte von einer viel älteren Stadt Athen, die von den Atlanten angegriffen worden war. Die Atlanten besaßen ein Festland, größer als Afrika und Asien zusammen, vom zwölften bis zum vierzigsten Grad nördlicher Breite. Ihre Herrschaft reichte bis Ägypten. Sie wollten sie auch über Griechenland ausdehnen, mussten aber vor dem Widerstand der Hellenen zurückweichen. Jahrhunderte vergingen. Dann kamen Überschwemmung und Erdbeben, und in einer Nacht und einem Tag verschwand die Atlantis.',
 6: 'Conseils Fische (Bd. 2, Kap. 10): Rochen von riesenhafter Größe, fünf Meter lang, die sich über die Wasserfläche emporschnellen; ein blaugrüner Hai, wegen seiner Durchsichtigkeit im Wasser fast unsichtbar; Trompetenfische, anderthalb Fuß lang, ohne Zähne noch Zunge; schwärzliche Makaira, drei Meter lang, mit einem scharfen Degen am Oberkiefer; acht Meter lange Schwertfische, die truppweise ziehen und ihren Weibchen auf einen Wink gehorchen.\n\nUm elf Uhr fährt der Nautilus zwanzig Meilen in der Stunde nach Süden; um vier Uhr nachmittags wird der Boden steinig. † Angenommen: Er fährt die ganze Zeit gleich schnell.',
 7: 'Nemos Kette (Bd. 2, Kap. 10): „Der Nautilus bedarf Elektrizität, um sich zu bewegen, Elemente zur Erzeugung seiner Elektrizität, Sodium, um die Elemente zu nähren, Kohle, um sein Sodium zu bereiten, und Kohlenminen, um seine Kohlen zu gewinnen.“ Sodium ist der alte Name für Natrium. Segel hat der Nautilus nicht.',
 8: 'Der Rundgang (Bd. 2, Kap. 10): Zuerst der sandige Uferrand. Dann steigen sie über glasige Trachyte auf. In etwa dreißig Meter Höhe treten schwarze Basalte als Säulen wie eine Kolonnade auf. Bei etwa zweihundertfünfzig Fuß hängt die Wölbung über; sie müssen seitwärts gehen. Dort wachsen Euphorbien und Heliotropien, und Ned findet in einem hohlen Baum einen Bienenstock. Sperber und Weihen fliegen im Dunkel. Wieder am Ufer wachsen Meerfenchel; Hummer, Krabben und Muscheln leben dort. Dann ruhen sie in einer glitzernden Grotte und schlafen ein. Über den Krater kann niemand hinaus: Oberhalb von hundert Fuß hängen die Wände über.'}
schreibe(10, 'Atlantis und die Kohlenminen', BUCH, S, WISSEN, BILD, titel_belohnung={8: 'Wanderer von Atlantis'})
