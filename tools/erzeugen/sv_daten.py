# Spieldaten für „Stolz und Vorurteil“ (Aufgaben, Tipps, Suchbild-Flächen, Kurse). Szenen, Fragen, Karten, Tafeln und Überzeugen-Runden liest stolz.py aus den Drehbüchern.
# Kurzformen je Minispiel des Levels, in der Reihenfolge des Drehbuchs:
#   ('fragen', Aufgabe, [Tipp je Frage]) · ('leiste', Tipp) (Aufgabe aus dem Drehbuch) · ('brett', Aufgabe, Tipp)
#   ('ue', [Antwort je Runde], Tipp, Reaktion) (Aufgabe, Gegenüber, Anzeige und Stufen aus dem Drehbuch) · fertiger Schritt (Suchbild, Abfolge, Kurs)
# Suchbild-Flächen passen zu den Platzhaltern; für echte Bilder unten in FLAECHEN nachtragen. Bezeichnungen der Rasterfelder und alles mit † ohne Buchgrundlage.
from ts_daten import sperren, zeichen, FREI
from zm_mech import abfolge, kurs, suchbild, tippflaechen
SUCH = 'Hier ist nichts Gesuchtes.'
def reihe(aufgabe, wort, glieder, tipp): return zeichen(abfolge(aufgabe, glieder, [2, 3, 4], tipp), wort)
def such(aufgabe, ziele, stoerer, tipp): return suchbild(aufgabe, ziele, stoerer, tipp, fehl=SUCH)
T = {}
# ---------------------------------------------------------------- 1
T[1, 1] = [('ue', ['† Mr. Bennet blättert um.', '† Mr. Bennet tut, als verstehe er nichts.', 'Das ist mehr, als ich versprechen kann.'], '† Mrs. Bennet denkt nur an eines: ihre fünf Töchter und den reichen, ledigen Nachbarn.', '† Mr. Bennet liest ungerührt weiter.')]
T[1, 2] = [('brett', 'Welche Schwester ist gemeint? Ordne die Hinweise.', '† Jane, Elizabeth und Mary sind die Älteren. Kitty und Lydia sind die Jüngsten.')]
T[1, 3] = [('ue', ['† Mrs. Bennet schnappt nach Luft.', '† Mary denkt nach und weiß keine Antwort.', '† Mrs. Bennet springt vor Freude auf.'], '† Lies noch einmal, was Mr. Bennet vorhat: erst vorstellen, dann Mary fragen, zuletzt die Wahrheit.', '† Mrs. Bennet schüttelt nur den Kopf.')]
T[1, 4] = [such('Finde fünf Dinge im Ballsaal.', [('Geiger', 20, 20, 9), ('Mr. Bingley tanzt mit Jane', 50, 48, 13), ('Zwei Schwestern in feinen Kleidern', 80, 40, 11), ('Mr. Darcy am Rand', 16, 48, 10), ('Elizabeth auf dem Stuhl', 74, 74, 11)], [],
  '† Mr. Darcy steht am Rand und tanzt nicht. Elizabeth sitzt.')]
T[1, 5] = [('fragen', 'Was hat Elizabeth gehört?', ['† Mr. Bingley meint die Schwester von Jane. Wer sitzt denn da?', '† Er findet sie nicht schlimm, aber auch nicht hübsch genug.', '† Sie ist zuerst gekränkt. Aber was tut sie gleich danach?'])]
# ---------------------------------------------------------------- 2
T[2, 1] = [('leiste', '† Es regnet erst, als Jane schon unterwegs ist. Der Brief kommt am nächsten Morgen.')]
T[2, 2] = [kurs('Führe Elizabeth nach Netherfield.', 7, 10, [(1, 9, 'Longbourn'), (5, 8, 'Meryton'), (2, 5, 'Zauntritt'), (5, 3, 'Feldweg'), (1, 0, 'Netherfield')],
  sperren(('P', 'Große Pfütze', [(3, 7), (4, 7), (3, 6)]), ('G', 'Tiefer Graben†', [(3, 4), (4, 4), (4, 5)]), ('S', 'Noch eine Pfütze', [(2, 2), (3, 2), (3, 1)])), 6, '† Um die erste Pfütze kommst du nur unten und dann links herum. Am Ende ist oben Platz.', FREI)]
T[2, 3] = [('fragen', 'Worüber reden sie im Salon?', ['† Ein halbes Dutzend: Wie viele sind das?', '† Mr. Darcy schaut dabei auf Elizabeths Buch.', '† Musik, Zeichnen, Tanzen, Sprachen und viel lesen: Schafft das jemand alles?'])]
T[2, 4] = [such('Finde fünf Leute im Frühstückszimmer.', [('Mrs. Bennet mit erhobener Hand', 50, 46, 12), ('Caroline lächelt spöttisch', 82, 38, 9), ('Elizabeth mit roten Wangen', 22, 44, 10), ('Die flüsternde Kitty', 26, 74, 11), ('Mr. Darcy wendet sich ab', 80, 66, 11)], [],
  '† Kitty steckt den Kopf mit Lydia zusammen. Mr. Darcy hat genug gehört und dreht sich weg.')]
T[2, 5] = [('ue', ['† Mr. Darcy hebt die Augenbrauen.', '† Mr. Darcy schweigt einen Augenblick.', '† Mr. Darcy muss beinahe lächeln.'], '† Worüber lacht Elizabeth? Und welche zwei Schwächen nennt sie?', '† Mr. Darcy schaut wieder in sein Buch.')]
# ---------------------------------------------------------------- 3
T[3, 1] = [('fragen', 'Wer kommt da zu Besuch?', ['† In der Szene steht sein Beruf. Er hat mit der Kirche zu tun.', '† Sie ist reich und seine Gönnerin.', '† Mr. Bennet hofft, dass der Gast gerade nicht vernünftig ist.'])]
T[3, 2] = [('brett', 'Was ist festgelegt, und was hat Mr. Collins vor?', '† Festgelegt ist, wer das Haus bekommt. Der Rest ist die Idee von Mr. Collins.')]
T[3, 3] = [such('Finde fünf Dinge auf der Straße in Meryton.', [('Offizier im roten Rock', 30, 52, 10), ('Mr. Wickham ohne Uniform', 50, 54, 10), ('Mr. Darcy zu Pferd', 78, 36, 13), ('Mr. Collins mit dem Pfarrershut', 18, 78, 11), ('Schaufenster mit Hüten', 20, 26, 11)], [],
  '† Mr. Wickham trägt noch keinen roten Rock. Mr. Darcy kommt angeritten.')]
T[3, 4] = [('leiste', '† Das Versprechen kommt vom alten Herrn, also vor seinem Tod. Soldat wird Mr. Wickham zuletzt.')]
T[3, 5] = [('fragen', 'Wem soll man glauben?', ['† Jane denkt von niemandem schlecht.', '† Einen Beweis hat Elizabeth nicht. Worauf verlässt sie sich?', '† Am Dienstag wird in Netherfield getanzt.'])]
# ---------------------------------------------------------------- 4
T[4, 1] = [such('Mr. Wickham fehlt. Finde die fünf anderen!', [('Mr. Denny im roten Rock', 24, 44, 10), ('Die lachende Lydia', 44, 40, 9), ('Mr. Bingley an der Tür', 76, 28, 11), ('Mr. Collins mit ausgestreckter Hand', 62, 68, 12), ('Mr. Darcy', 86, 52, 10)], [],
  '† Mr. Bingley begrüßt die Gäste an der Tür. Mr. Collins kommt nach vorn auf Elizabeth zu.')]
T[4, 2] = [('ue', ['† Mr. Darcy lächelt kurz.', '† Mr. Darcy wird rot und schweigt.', '† Mr. Darcy denkt lange nach.'], '† Drei Dinge hat Elizabeth sich vorgenommen: der Saal, der verlorene Freund und das Vorurteil.', '† Mr. Darcy tanzt stumm weiter.')]
T[4, 3] = [('leiste', '† Die Rede kommt vor dem Essen, das Singen danach. Zuletzt wollen alle nach Hause.')]
T[4, 4] = [('leiste', '† Erstens, zweitens, drittens steht in der Szene. Das Wichtigste vergisst er bis zum Schluss.')]
T[4, 5] = [('ue', ['† Mr. Collins blinzelt.', '† Mr. Collins öffnet den Mund und schließt ihn wieder.', '† Mr. Collins weiß nicht mehr weiter.'], '† Elizabeth will klar, ernst und ehrlich antworten.', '† Mr. Collins lächelt nur und glaubt ihr nicht.')]
# ---------------------------------------------------------------- 5
T[5, 1] = [('fragen', 'Was steckt in Carolines Brief?', ['† Sie sind Mr. Bingley nachgereist.', '† Sie ist die Schwester von Mr. Darcy.', '† Caroline hat gemerkt, dass ihr Bruder Jane liebt. Freut sie das?'])]
T[5, 2] = [('brett', 'Zwei Freundinnen, zwei Meinungen. Wer denkt so?', '† Charlotte sagt ja, Elizabeth hat nein gesagt. Warum tun sie das?')]
T[5, 3] = [('fragen', 'Wer sagt was zu der Verlobung?', ['† Lydia platzt damit heraus, bevor sie nachdenkt.', '† Wer hat den Antrag von Mr. Collins abgelehnt?', '† Er vergleicht Charlotte mit jemandem aus seinem Haus.'])]
T[5, 4] = [('leiste', '† Zuerst wartet Jane, dann geht sie selbst hin. Der Gegenbesuch kommt viel später.')]
T[5, 5] = [('ue', ['† Die Tante nickt langsam.', '† Die Tante schaut sie prüfend an.', '† Die Tante muss lachen.'], '† Elizabeth verspricht nur, was sie auch halten kann.', '† Die Tante runzelt die Stirn.')]
# ---------------------------------------------------------------- 6
T[6, 1] = [such('Finde fünf Dinge am Pfarrhaus.', [('Mr. Collins mit ausgestrecktem Arm', 30, 62, 12), ('Charlotte an der Tür', 62, 46, 9), ('Rosings hinter den Bäumen', 24, 18, 12), ('Hühner', 74, 80, 10), ('Niedriger Wagen an der Pforte', 82, 60, 11)], [],
  '† Rosings ist weit weg und sehr groß. Die Hühner laufen im Hof.')]
T[6, 2] = [('fragen', 'Wie benehmen sich die Gäste?', ['† Er weiß sogar, was das Glas gekostet hat.', '† Es ist Charlottes kleine Schwester.', '† Mr. Collins lobt jedes Gericht. Und Sir William?'])]
T[6, 3] = [('ue', ['† Lady Catherine zieht die Augenbrauen hoch.', '† Lady Catherine stellt die Tasse ab.', '† Lady Catherine ist solche Antworten nicht gewohnt.'], '† Elizabeth bleibt höflich und ehrlich. Beim Alter scherzt sie.', '† Lady Catherine schaut streng.')]
T[6, 4] = [('fragen', 'Was geschieht am Klavier?', ['† Er ist fröhlich, plaudert gern und ist Mr. Darcys Vetter.', '† Auf dem Ball gab es viele Tänze. Wie oft hat er mitgemacht?', '† Sie übt nicht Klavier. Und was übt Mr. Darcy nicht?'])]
T[6, 5] = [('brett', 'Was weiß der Oberst, und was denkt sich Elizabeth?', '† Den Namen der Dame und die Gründe kennt der Oberst nicht.')]
# ---------------------------------------------------------------- 7
T[7, 1] = [reihe('Merke dir, was Mr. Darcy tut.', 'Bilder', ['Hinsetzen', 'Aufstehen', 'Umhergehen', 'Stehen bleiben'], '† Sprich leise mit: hin, auf, umher, stehen.')]
T[7, 2] = [('ue', ['† Mr. Darcy wird blass.', '† Mr. Darcy bleibt mitten im Zimmer stehen.', '† Mr. Darcy greift nach seinem Hut.'], '† Erst sagt sie, warum sie nicht dankt. Dann nennt sie Jane. Zuletzt sagt sie ihm, was sie von ihm hält.', '† Mr. Darcy wartet ungeduldig.')]
T[7, 3] = [('leiste', '† Er nimmt zuerst das Geld. Die Pfarrstelle will er erst, als nichts mehr übrig ist.')]
T[7, 4] = [('brett', 'Prüfe die Tatsachen wie Elizabeth.', '† Wer hat etwas verschwiegen? Und wer hat Zeugen?'),
 ('fragen', 'Warum hat sie sich so geirrt?', ['† Der eine war sehr nett zu ihr.', '† Denk an den ersten Ball in Meryton.', '† Er ist der Vetter von Mr. Darcy.'])]
T[7, 5] = [('fragen', 'Was versteht Elizabeth jetzt?', ['† Jane wirkte freundlich, aber ruhig.', '† Es war Elizabeths Freundin.', '† Lies den ersten Satz der Szene.'])]
# ---------------------------------------------------------------- 8
T[8, 1] = [such('Finde fünf Dinge im Gasthof.', [('Lydias neuer Hut', 28, 38, 10), ('Schüssel mit Gurkensalat', 40, 72, 9), ('Kaltes Fleisch', 66, 70, 9), ('Leerer Geldbeutel†', 24, 84, 8), ('Wachtposten vor dem Fenster', 78, 28, 11)], [],
  '† Das Essen steht auf dem Tisch. Der Wachtposten ist draußen.')]
T[8, 2] = [('fragen', 'Was erzählt Elizabeth, und was nicht?', ['† Jane denkt zuerst an den, der abgewiesen wurde.', '† Es würde Jane sehr traurig machen.', '† Würden die Nachbarn ihnen glauben?'])]
T[8, 3] = [('ue', ['† Mr. Bennet legt sein Buch weg.', '† Mr. Bennet hört auf zu schmunzeln.', '† Mr. Bennet nimmt ihre Hand.'], '† Drei Gründe: Es schadet allen, Brighton ist gefährlicher, und bald ist es zu spät.', '† Mr. Bennet blättert weiter in seinem Buch.')]
T[8, 4] = [('fragen', 'Was verraten Worte und Gesichter?', ['† Es ist Mr. Darcys Vetter.', '† Schau auf seinen Mund und auf seine Wangen.', '† Sie hat Mr. Darcys Brief gelesen.'])]
T[8, 5] = [kurs('Führe die Kutsche nach Norden.', 7, 10, [(5, 9, 'Longbourn'), (1, 8, 'Oxford'), (3, 6, 'Warwick'), (1, 4, 'Kenilworth'), (4, 3, 'Birmingham'), (5, 0, 'Lambton')],
  sperren(('S', 'Tiefer Schlamm†', [(3, 7), (4, 7), (5, 7)]), ('F', 'Fluss ohne Brücke†', [(1, 6), (1, 5), (2, 5)]), ('W', 'Dichter Wald†', [(4, 1), (5, 1), (4, 2)])), 5, '† Fahre unter dem Schlamm entlang. Den Wald vor Lambton umgehst du rechts.', FREI)]
# ---------------------------------------------------------------- 9
T[9, 1] = [such('Finde fünf Dinge in Pemberley.', [('Großes Haus aus Stein', 54, 40, 14), ('Breiter Bach', 30, 64, 11), ('Brücke', 62, 62, 10), ('Bewaldete Hügel', 50, 20, 13), ('Pförtnerhaus', 80, 82, 10)], [],
  '† Die Hügel stehen hinter dem Haus. Das Pförtnerhaus steht links am Tor.')]
T[9, 2] = [('brett', 'Zwei Meinungen über Mr. Darcy. Wer sagt was?', '† Mrs. Reynolds kennt ihn, seit er vier war. In Meryton kennt man ihn kaum.')]
T[9, 3] = [reihe('Merke dir die verlegenen Blicke.', 'Blicke', ['Sie schaut weg', 'Er schaut weg†', 'Beide schauen sich an', 'Beide schauen zu Boden'], '† Erst sie, dann er, dann beide.')]
T[9, 4] = [('fragen', 'Was merkt Elizabeth bei dem Besuch?', ['† Sie bringt kaum ein Wort heraus. Ist das Stolz?', '† Es geschah auf einem Ball.', '† Achte darauf, wie er Georgiana ansieht.'])]
T[9, 5] = [('ue', ['† Caroline beißt in eine Traube.', '† Georgiana atmet auf.', '† Mr. Darcy schaut Elizabeth dankbar an.'], '† Nenne den Namen nicht. Bleib freundlich und lenke ab.', '† Caroline lächelt spitz, und Georgiana wird noch verlegener.')]
# ---------------------------------------------------------------- 10
T[10, 1] = [('leiste', '† Alles beginnt in Brighton. Schottland ist nur eine Vermutung. Die Bitte steht ganz am Schluss.')]
T[10, 2] = [('fragen', 'Was denken die beiden?', ['† Elizabeth kannte die Wahrheit. Wem hat sie nichts gesagt?', '† Schau auf seine Füße und in sein Gesicht.', '† Sie glaubt, jetzt sei alles aus.'])]
T[10, 3] = [kurs('Folge der Spur bis nach London.', 7, 10, [(4, 9, 'Brighton'), (1, 6, 'Epsom'), (4, 5, 'Clapham'), (5, 3, 'Straße nach London'), (3, 1, 'London')],
  sperren(('N', 'Dichter Nebel†', [(2, 8), (3, 8), (3, 7)]), ('S', 'Falsche Fährte nach Schottland', [(1, 4), (2, 4), (2, 3)]), ('B', 'Falsche Fährte nach Barnet', [(4, 2), (4, 1)])), 4, '† Um den Nebel geht es unten links oder rechts herum. Zum Schluss führt der Weg an den falschen Fährten außen vorbei.', FREI)]
T[10, 4] = [('fragen', 'Was für ein Trost ist das?', ['† Es ist seine reiche Gönnerin.', '† Was geschah im November?', '† Es ist ein harter Rat. Jane und Elizabeth gefällt er nicht.'])]
T[10, 5] = [('brett', 'Wer bezahlt was?', '† Der Vater zahlt nur, was in den Bedingungen steht. Das ist nicht viel.')]
# ---------------------------------------------------------------- 11
T[11, 1] = [('fragen', 'Was rutscht Lydia heraus?', ['† Sie trägt ihn an der Hand.', '† Bei seinem Namen fährt Elizabeth hoch.', '† Warum schlägt sie die Hand vor den Mund?'])]
T[11, 2] = [('leiste', '† Er braucht zuerst die Adresse. Verhandelt wird erst, als Lydia nicht nach Hause will. Zum Onkel geht er zuletzt.')]
T[11, 3] = [such('Finde fünf Leute rund um das Fenster.', [('Mr. Bingley zu Pferd', 40, 26, 10), ('Mr. Darcy zu Pferd', 64, 26, 10), ('Mrs. Bennet am Fenster', 18, 48, 11), ('Kitty mit ausgestrecktem Finger', 82, 50, 11), ('Elizabeth mit ihrer Handarbeit', 50, 78, 12)], [],
  '† Die Herren sind draußen. Elizabeth beugt sich tief über ihre Stickerei.')]
T[11, 4] = [reihe('Merke dir Mrs. Bennets geheime Zeichen.', 'Zeichen', ['Elizabeth zuzwinkern', 'Kitty zuzwinkern', 'Zur Tür nicken†', 'Laut husten†'], '† Erst zweimal zwinkern, dann nicken, dann husten.')]
T[11, 5] = [('fragen', 'Wie kam das Glück zustande?', ['† Er will um Janes Hand bitten. Wen fragt er?', '† Wo war Jane im Winter?', '† Er hatte sich in Janes Gefühlen getäuscht.'])]
# ---------------------------------------------------------------- 12
T[12, 1] = [('ue', ['† Lady Catherine klopft mit dem Stock auf den Boden.', '† Lady Catherine atmet kurz auf.', '† Lady Catherine ist außer sich.'], '† Elizabeth sagt die Wahrheit. Aber versprechen will sie nichts.', '† Lady Catherine wird nur noch lauter.'),
 ('fragen', 'Worum geht es Lady Catherine?', ['† Es ist jemand aus ihrer eigenen Familie.', '† Elizabeth ist immer ehrlich.', '† Lies den letzten Satz der Szene.'])]
T[12, 2] = [('fragen', 'Warum lacht der Vater, und Elizabeth nicht?', ['† Es ist der Vetter, der so gern warnt und lobt.', '† Der Vater glaubt, die beiden können sich nicht leiden.', '† Eigentlich möchte sie weinen. Wen möchte sie nicht verlieren?'])]
T[12, 3] = [('leiste', '† Erst müssen die beiden allein sein. Dann dankt sie, dann spricht er, dann sie.')]
T[12, 4] = [('ue', ['† Mr. Bennet schaut sie überrascht an.', '† Mr. Bennet nickt langsam.', '† Mr. Bennet strahlt.'], '† Sie liebt ihn, sie kennt ihn jetzt, und er hat ein gutes Geheimnis.', '† Mr. Bennet schüttelt besorgt den Kopf.')]
T[12, 5] = [('brett', 'Wo sind am Ende alle zu Hause?', '† Jane wohnt ganz in der Nähe von Elizabeth. Nur ein Paar bleibt nirgends lange.')]

# ---------------------------------------------------------------- Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %), Form wie in rc_daten.py
FLAECHEN = {
  (1, 4): ([('Geiger', (0, 22, 25, 50)), ('Mr. Bingley tanzt mit Jane', (27, 28, 63, 73)), ('Zwei Schwestern in feinen Kleidern', (63.1, 40, 79, 98), (79, 43, 100, 100)), ('Mr. Darcy am Rand', (79, 27, 93, 42)), ('Elizabeth auf dem Stuhl', (0, 52, 27, 100), (27, 76, 49, 100))], []),
  (2, 4): ([('Mrs. Bennet mit erhobener Hand', (27, 35, 45, 50), (26.1, 48, 55, 55.1), (15, 55.1, 55, 96), (52, 49, 59, 57)), ('Caroline lächelt spöttisch', (84, 30, 100, 82)), ('Elizabeth mit roten Wangen', (59, 40, 82, 98)), ('Die flüsternde Kitty', (45, 29, 57, 48)), ('Mr. Darcy wendet sich ab', (3, 28, 26, 55))], [('Lydia hört Kitty zu.', (57, 30, 68, 40)), ('Mr. Bingley lacht freundlich.', (70, 23, 84, 40))]),
  (3, 3): ([('Offizier im roten Rock', (20, 43, 34, 77)), ('Mr. Wickham ohne Uniform', (34, 43, 43.9, 49.1), (34, 49.1, 49, 78)), ('Mr. Darcy zu Pferd', (66, 35, 81, 62), (66, 46, 95, 78)), ('Mr. Collins mit dem Pfarrershut', (44, 39, 56, 49)), ('Schaufenster mit Hüten', (2, 30, 29, 42.9), (2, 42.9, 19.9, 46))], [('Mr. Bingley grüßt mit dem Hut.', (83, 35, 100, 45))]),
  (4, 1): ([('Mr. Denny im roten Rock', (0, 34, 20, 88)), ('Die lachende Lydia', (74, 39, 100, 94)), ('Mr. Bingley an der Tür', (15, 23, 35, 33.9), (20.1, 33.9, 35, 50)), ('Mr. Collins mit ausgestreckter Hand', (42, 50, 56, 56), (60.1, 33, 74, 50.1), (55, 50.1, 74, 83)), ('Mr. Darcy', (46, 22, 60, 50))], [('Elizabeth sucht selbst nach Mr. Wickham.', (18, 40, 44, 98))]),
  (6, 1): ([('Mr. Collins mit ausgestrecktem Arm', (12, 39, 31, 72), (28, 43, 45, 50)), ('Charlotte an der Tür', (68, 39, 81, 55)), ('Rosings hinter den Bäumen', (14, 17, 46, 28)), ('Hühner', (54, 56, 100, 69)), ('Niedriger Wagen an der Pforte', (52, 69, 100, 98), (14, 79, 54, 100))], []),
  (8, 1): ([('Lydias neuer Hut', (55, 20, 82, 34)), ('Schüssel mit Gurkensalat', (65, 61, 85, 70)), ('Kaltes Fleisch', (85, 61, 100, 70)), ('Leerer Geldbeutel†', (72, 70, 91, 79)), ('Wachtposten vor dem Fenster', (82.1, 28, 91, 41))], [('Kitty lacht hinter der Hand.', (74, 41, 100, 60))]),
  (9, 1): ([('Großes Haus aus Stein', (43, 26, 100, 41)), ('Breiter Bach', (0, 39, 16, 50), (14, 46, 46.9, 53.9), (54, 57, 100, 63)), ('Brücke', (47, 49, 92, 57)), ('Bewaldete Hügel', (0, 11, 100, 26)), ('Pförtnerhaus', (0, 54, 26, 71))], []),
  (11, 3): ([('Mr. Bingley zu Pferd', (27, 25, 43, 46)), ('Mr. Darcy zu Pferd', (43, 25, 58, 46)), ('Mrs. Bennet am Fenster', (4, 28, 27, 47), (2, 46, 14.9, 58)), ('Kitty mit ausgestrecktem Finger', (59, 30, 79, 75)), ('Elizabeth mit ihrer Handarbeit', (15, 47, 35, 62), (7, 60, 46, 98))], [('Jane sitzt still da.', (78, 40, 100, 66))]),
}
for (kap, nr), (ziele, stoerer) in FLAECHEN.items(): tippflaechen(dict(schritte=T[kap, nr]), ziele, stoerer)
