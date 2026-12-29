# Buchpaket „Sinn und Sinnlichkeit“ (Jane Austen): buecher/sinn-und-sinnlichkeit/levels/*.json aus den Drehbüchern. Erklärung der Spieldaten in buchpaket.py.
# Die T-Einträge und Drehbücher entstehen aus Kurzformen: /mnt/project-files/buecher/sinn-und-sinnlichkeit/werkzeuge/kurzform.py (Texte dort ändern, nicht hier).
from buchpaket import bauen
T = {}
# ---------------------------------------------------------------- 1 Abschied von Norland
T[1, 1] = [('leiste', '† Es wird mit jedem Satz weniger.')]
T[1, 2] = [('brett', '† Elinor denkt erst nach. Marianne fühlt alles ganz stark.')]
T[1, 3] = [('ue', 'Marianne versteht nicht, was Elinor an Edward mag. Was sagt Elinor?', 'Marianne', 'Marianne†', ('entsetzt†', 'neugierig†', 'versöhnt†'),
  ['† Gute Eigenschaften sieht man oft erst später.', '† So vorsichtig redet nur Elinor.', '† Jetzt versteht Marianne ein wenig.'], '† Bleib freundlich. Man darf verschieden sein.', '† Sie lässt sich in den Sessel fallen.')]
T[1, 4] = [('such', 'Hilf beim Packen. Finde fünf Dinge.', ['Klavier', 'Porzellan', 'Bücherkiste', 'Malkasten†', 'Kiste mit Bettwäsche'], '† Der Malkasten gehört Elinor. Das Klavier ist schon halb zugedeckt.'),
  ('fragen', 'Warum ziehen sie um?', ['† Er ist ein Verwandter und sehr herzlich.', '† Mrs. Dashwood reicht es.', '† Denk an das schrumpfende Versprechen.'])]
# ---------------------------------------------------------------- 2 Barton Cottage
T[2, 1] = [('brett', '† Sir John mag Lärm. Seine Frau mag Ruhe. Ihre Mutter mag Hochzeiten.')]
T[2, 2] = [('fragen', 'Ist Marianne gerecht?', ['† Er klatscht nicht laut. Er lauscht.', '† Dabei ist er erst Mitte dreißig.', '† Er mag ihre Musik mehr als alle anderen.'])]
T[2, 3] = [('kurs', 'Renn mit Marianne und Margaret den Hügel hinunter nach Hause.', [(5, 0), (3, 1), (1, 3), (0, 5), (2, 7), (4, 9)], [('S', 'Steiler Hang', [(3, 3), (3, 4), (2, 4)]), ('M', 'Matschloch†', [(4, 6), (5, 6), (4, 7)])], '† Bleib links vom steilen Hang.')]
T[2, 4] = [('fragen', 'Sei klug wie Elinor. Was weißt du wirklich über Willoughby?', ['† Vom Charakter hat er nichts gesagt.', '† Vielleicht zu gut?', '† Es fühlt sich nur länger an.']),
  ('folge', 'Merke dir, was Marianne und Willoughby alles gemeinsam lieben.', 'Dinge', ['Musik', 'Tanzen', 'Bücher', 'Gedichte', 'Reiten†'], '† Sie fangen mit der Musik an.')]
# ---------------------------------------------------------------- 3 Zu schnell verliebt
T[3, 1] = [('ue', 'Überzeuge Marianne, das Pferd nicht anzunehmen.', 'Marianne', 'Marianne†', ('begeistert†', 'trotzig†', 'einsichtig†'),
  ['† So viel Geld haben sie nicht.', '† Du sagst nichts gegen ihn. Das ist klug.', '† An die Mutter zu denken, wirkt bei Marianne immer.'], '† Schimpf nicht über Willoughby. Denk an die Mutter.', '† Sie wirbelt durch das Zimmer.')]
T[3, 2] = [('such', 'Spiel Detektiv wie Margaret! Finde fünf Dinge.', ['Schere', 'Haarlocke', 'Weißes Papier', 'Teetassen', 'Margaret hinter dem Vorhang†'], '† Margaret schaut heimlich zu. Die Schere liegt neben dem Nähkorb.')]
T[3, 3] = [('leiste', '† Erst ist es lustig, dann kommt die Post.')]
T[3, 4] = [('fragen', 'Was ist hier merkwürdig?', ['† Dabei war er jeden Tag da.', '† Wer nichts zu verbergen hat, schaut nicht auf den Boden.', '† Niemand hat gefragt.']),
  ('ue', 'Die Mutter will nichts Böses glauben. Was sagt Elinor?', 'Mrs. Dashwood', 'Mrs. Dashwood†', ('empört†', 'nachdenklich†', 'unsicher†'),
  ['† Eine ruhige Antwort.', '† Darauf weiß auch die Mutter nichts.', '† Eine einfache Frage würde alles klären.'], '† Beschuldige ihn nicht. Stell nur gute Fragen.', '† Sie zupft an ihrem Taschentuch.')]
# ---------------------------------------------------------------- 4 Besuch in Barton
T[4, 1] = [('fragen', 'Was stimmt nicht mit Edward?', ['† Sie will dem Reiter gleich entgegen.', '† Er sieht nicht fröhlich aus und redet wenig.', '† Früher haben sie so viel geredet.'])]
T[4, 2] = [('such', 'Schau dir den Teetisch genau an. Finde fünf Dinge.', ['Ring', 'Teekanne', 'Zuckerdose†', 'Mariannes Notenheft†', 'Elinors Zeichnung†'], '† Der Ring steckt an Edwards Finger. Die Zeichnung lehnt an der Wand.')]
T[4, 3] = [('brett', '† Sie lacht. Er liest. Und Sir John bringt immer neue Gäste mit.')]
T[4, 4] = [('leiste', '† Erst toben alle Kinder, dann kommt die Nadel.')]
T[4, 5] = [('fragen', 'Elinor sucht nach einem Ausweg. Was beweist die Sache?', ['† Darum wurde Edward so rot.', '† Er war damals noch sehr jung.', '† Lucy hat scharfe kleine Augen.']),
  ('ue', 'Lucy beobachtet dich genau. Lass dir nichts anmerken!', 'Lucy', 'Lucy†', ('lauernd†', 'misstrauisch†', 'enttäuscht†'),
  ['† Lucy schaut noch genauer hin.', '† Lucy hat keinen Grund, sich zu freuen.', '† Dieses Versprechen wird noch schwer.'], '† Bleib höflich und ruhig. Verrate nichts von deinen Gefühlen.', '† Sie zieht die Augen zu schmalen Schlitzen.')]
# ---------------------------------------------------------------- 5 Briefe in London
T[5, 1] = [('kurs', 'Lenke die Kutsche von Barton bis nach London.', [(1, 9), (3, 8), (5, 6), (6, 4), (4, 2), (2, 0)], [('S', 'Schneewehe†', [(3, 6), (3, 5), (4, 5)]), ('Ü', 'Überschwemmte Straße†', [(2, 3), (1, 3), (2, 2)])], '† Fahr zuerst nach rechts zum Marktplatz.')]
T[5, 2] = [('folge', 'Merke dir, was Marianne an diesem Tag alles tut.', 'Taten', ['warten', 'lauschen', 'schreiben', 'seufzen', 'aus dem Fenster schauen'], '† Zuerst wartet sie.')]
T[5, 3] = [('fragen', 'Beobachte genau wie Elinor.', ['† Elinor kennt sie nicht.', '† Er hält ihre Hand nur einen Moment.', '† Sie wird blass und muss sich setzen.'])]
T[5, 4] = [('leiste', '† Alles beginnt am Hügel im Regen.')]
T[5, 5] = [('such', 'Womit will Mrs. Jennings trösten? Finde fünf Dinge.', ['Oliven', 'Süßigkeiten', 'Weinglas', 'Getrocknete Kirschen', 'Platz am Feuer'], '† Das Glas hält sie in der Hand. Vor dem Kamin steht ein Sessel.')]
T[5, 6] = [('fragen', 'Jetzt passt alles zusammen. Denk an das Frühstück in Barton!', ['† Darum ritt der Oberst sofort los.', '† Er hatte ihr die Heirat versprochen.', '† Er glaubte auch nicht, dass er etwas ändern kann.']),
  ('brett', '† Einer redet schön. Einer hilft wirklich.')]
# ---------------------------------------------------------------- 6 Vornehme Leute
T[6, 1] = [('such', 'Schau dich beim Juwelier um. Finde fünf Dinge.', ['Etui aus Elfenbein', 'Perlen', 'Waage†', 'Handschuhe', 'Vergrößerungsglas†'], '† Das Etui hält der feine Herr hoch. Die Waage steht auf dem Ladentisch.')]
T[6, 2] = [('brett', '† Mrs. Ferrars will Fräulein Morton als Braut für Edward. Marianne hält zu Elinor.')]
T[6, 3] = [('fragen', 'Was für ein Durcheinander!', ['† Eine liebt er, der anderen gehört sein Versprechen.', '† Elinor durfte ihr nichts sagen.', '† Sie begrüßt ihn freundlich und redet für alle.'])]
T[6, 4] = [('leiste', '† Zuerst ist noch alles friedlich.')]
T[6, 5] = [('ue', 'Marianne glaubt, Elinor fühlt nichts. Erkläre es ihr!', 'Marianne', 'Marianne†', ('ungläubig†', 'erschrocken†', 'beschämt†'),
  ['† Daran hat Marianne nie gedacht.', '† Sie hat aus Liebe geschwiegen.', '† Jetzt versteht Marianne alles.'], '† Sag ehrlich, wie es dir ging. Mach ihr keine Vorwürfe.', '† Sie sieht Elinor mit großen Augen an.'),
  ('fragen', 'Was hat Marianne gelernt?', ['† Man sah es nur einer an.', '† Schau dir Elinor an.', '† Sie schämt sich sehr.'])]
# ---------------------------------------------------------------- 7 Ein Versprechen
T[7, 1] = [('ue', 'John findet Edward dumm. Verteidige ihn!', 'John', 'John†', ('empört†', 'verständnislos†', 'verlegen†'),
  ['† Das hat John noch nie so gesehen.', '† Darauf fällt John nichts ein.', '† John schaut auf seine Schuhspitzen.'], '† Bei John geht es immer um Geld. Rede über das Versprechen.', '† Er schüttelt den Kopf und seufzt.')]
T[7, 2] = [('fragen', 'Was erfährst du von Nancy, und wie?', ['† Er will sie nicht mit in die Armut ziehen.', '† Ob sie das ernst meint?', '† Sie stand hinter der Tür.'])]
T[7, 3] = [('leiste', '† Zuerst hört der Oberst davon, zuletzt kommt der Dank.')]
T[7, 4] = [('fragen', 'Kläre die Missverständnisse auf.', ['† Sie hat nur halbe Sätze gehört.', '† Er bekommt das Pfarrhaus.', '† Merk dir das. Es wird noch lustig!']),
  ('folge', 'Merke dir die Wörter, die Mrs. Jennings aufgeschnappt hat.', 'Wörter', ['Haus', 'schlecht', 'leider', 'nicht', 'bald'], '† Das erste Wort ist Haus.')]
# ---------------------------------------------------------------- 8 Regen in Cleveland
T[8, 1] = [('kurs', 'Begleite Marianne durch den Park zum Tempel.', [(0, 0), (3, 1), (6, 3), (3, 5), (1, 7), (5, 9)], [('T', 'Teich†', [(3, 2), (3, 3), (4, 3)]), ('D', 'Dornenhecke†', [(2, 8), (3, 8), (3, 7)])], '† Geh zuerst nach rechts zur weißen Bank.')]
T[8, 2] = [('fragen', 'Jetzt musst du schnell und klug sein.', ['† Bei hohem Fieber sieht und sagt man wirre Dinge.', '† Er kennt sich mit Krankheiten aus.', '† Marianne ruft nach ihr.'])]
T[8, 3] = [('leiste', '† Fang bei Mitternacht an und folge der Uhr.')]
T[8, 4] = [('ue', 'Willoughby will sich herausreden. Bleib gerecht und klar!', 'Willoughby', 'Willoughby†', ('aufgewühlt†', 'kleinlaut†', 'beschämt†'),
  ['† Er nickt und sieht zu Boden.', '† Darauf hat er keine Antwort.', '† Er wird rot und schweigt lange.'], '† Er darf bereuen. Aber Ausreden lässt du nicht gelten.', '† Er steht am Kamin und dreht seinen Hut.'),
  ('fragen', 'Was weißt du jetzt über Willoughby?', ['† Er sagt es selbst.', '† Er ist reich. Und er fährt durch die Sturmnacht.', '† Eliza und Marianne haben trotzdem gelitten.'])]
# ---------------------------------------------------------------- 9 Verstand und Gefühl
T[9, 1] = [('folge', 'Merke dir Mariannes Tagesplan.', 'Plan', ['aufstehen', 'lesen', 'Klavier spielen', 'spazieren gehen', 'lernen'], '† Zuerst muss sie aus dem Bett.')]
T[9, 2] = [('fragen', 'Hör genau hin. Was hat Thomas wirklich gesehen?', ['† Sie hat mit ihm geredet.', '† Er lehnte hinten und schaute nicht heraus.', '† Mr. Ferrars, so heißt Edward.'])]
T[9, 3] = [('such', 'Was siehst du in diesem aufregenden Augenblick? Finde fünf Dinge.', ['Schere', 'Zerschnittenes Etui', 'Edwards Hut†', 'Nähkorb†', 'Pferd am Gartentor'], '† Das Pferd siehst du durch das Fenster. Die Schere hat Edward in der Hand.')]
T[9, 4] = [('leiste', '† Erst muss Robert reich sein.')]
T[9, 5] = [('fragen', 'Was ist aus Mariannes Meinungen geworden?', ['† Denk an die Flanellweste.', '† Er fuhr sogar in der Nacht los.', '† Sie hat sich geirrt. Zum Glück!']),
  ('brett', '† Jede lernt etwas von der anderen. Edward ist der, der sein Wort hält.')]
FLAECHEN = {  # Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
 (1, 4): ([('Klavier', (0, 36, 42, 62.4)), ('Porzellan', (0, 62.5, 25, 76)), ('Bücherkiste', (1, 76.1, 47, 98)), ('Malkasten', (57, 61, 90, 75.5)), ('Kiste mit Bettwäsche', (64, 76, 100, 100))], []),
 (3, 2): ([('Schere', (35, 38, 48, 46)), ('Haarlocke', (48.1, 39, 58, 52)), ('Weißes Papier', (15, 64, 42, 71)), ('Teetassen', (22, 57, 35.5, 62), (36, 59.5, 49, 63.9)), ('Margaret hinter dem Vorhang', (81, 23, 100, 76))], []),
 (4, 2): ([('Ring', (48, 45, 58, 50)), ('Teekanne', (64.1, 46.5, 77, 55.5), (59, 46.5, 64, 51.9)), ('Zuckerdose', (54, 52, 64, 58.5)), ('Mariannes Notenheft', (53, 58.6, 86, 64.5), (65, 56.5, 86, 58.5)),
           ('Elinors Zeichnung', (51, 27, 76, 41))], []),
 (5, 5): ([('Oliven', (11, 74.5, 25, 80)), ('Süßigkeiten', (25.1, 76, 34, 80), (20, 80.1, 37, 84)), ('Weinglas', (37, 40.5, 46, 50)), ('Getrocknete Kirschen', (34.1, 75, 47, 80)), ('Platz am Feuer', (0, 60, 36, 74.4))], []),
 (6, 1): ([('Etui aus Elfenbein', (85, 28.5, 96, 37.5)), ('Perlen', (71, 72, 99, 79.5)), ('Waage', (84, 57, 100, 71.9)), ('Handschuhe', (50, 75.5, 70.9, 87), (71, 79.6, 80, 86)),
           ('Vergrößerungsglas', (80.1, 80, 100, 87), (75, 86.1, 80, 91), (80.1, 87.1, 90, 91))], []),
 (9, 3): ([('Schere', (69, 39.5, 78.9, 47)), ('Zerschnittenes Etui', (79, 39.5, 86, 47)), ('Edwards Hut', (39, 82, 64, 93)), ('Nähkorb', (2, 81, 33, 98)), ('Pferd am Gartentor', (88, 32.5, 99, 42))], []),
}

if __name__ == '__main__': bauen('sinn-und-sinnlichkeit', 'Sinn und Sinnlichkeit (Jane Austen)', 'sn', T, 9, FLAECHEN)
