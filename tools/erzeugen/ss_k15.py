# Silbersee Kapitel 15: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[
 brett('Spuren an der Furt: Lege jede Spur zu dem, was sie verrät.',
  [('weisse', 'Weiße, keine erfahrenen Westmänner'), ('dreissig', 'Rund dreißig Reiter – zu viele für Goldgräber'), ('graben', 'Sie wollen graben'), ('zeit', 'Vor etwa fünf Stunden')],
  [('Die Fährte ist breit, nicht hintereinander geritten', 'weisse'), ('Abdrücke von etwa vierzig Pferden, davon wohl zehn Packpferde', 'dreissig'),
   ('Im klaren Bachwasser der Abdruck eines Hackenstiels', 'graben'), ('Das Gras hat sich fast aufgerichtet', 'zeit')],
  '† Westmänner reiten hintereinander; Packpferde tragen keine Reiter; das Gras braucht Stunden.', art=St),
 wahl('Wer war es?', 'Der rote Cornel mit seinen Tramps', ['Die Utahs', 'Navajos'], '† Weiße, etwa dreißig, mit Hacken – und sie wollen zum Silbersee.')])
T[2] = dict(schritte=[abfolge('Das Gras richtet sich auf: Merke dir, wie die Spur verwischt wird.',
  ['Auf der Fährte etwa hundert Schritte zurückgehen', 'Das niedergetretene Gras mit Wasser aus den Hüten begießen', 'Das Gras aufheben',
   'Langsam rückwärts gehen und die Decken hinter sich herziehen', 'Über den Bach springen und aufsitzen', 'Den Rest tut die Sonne: Sie zieht das nasse Gras nach oben'], [3, 6],
  '† Zurückgehen, gießen, aufheben, glätten – den Rest macht die Sonne.')])
T[3] = dict(schritte=[
 wahl('Warum rasten sie hinter der Felsenenge?', 'Ein Wächter an der Enge sieht die Utahs von weitem, den Ort können sie nicht stürmen – und satte Pferde laufen später schneller.',
  ['Weil Winnetou müde ist', 'Weil die Utahs ohnehin nicht folgen'], '† Rast ist hier sicher und nützlich.', aufgabe='Rast hinter der Felsenenge: Entscheide wie Winnetou.'),
 wahl('Der Wächter pfeift: Die Utahs kommen. Worauf sollen die Schützen zielen?', 'Nur auf die Pferde, nicht auf die Reiter.', ['Auf die Häuptlinge', 'In die Luft'], '† Man will sie aufhalten, nicht töten.', aufgabe='Entscheide wie Old Shatterhand.'),
 wahl('Die Utahs sind geflohen. Was jetzt?', 'Sofort aufbrechen – sie könnten seitlich heranschleichen.', ['Hierbleiben und übernachten', 'Ihnen nachsetzen'], '† Jetzt folgen sie vorsichtig und langsam.', aufgabe='Entscheide wie Old Shatterhand.')])
T[4] = dict(schritte=[kurs('Der Weg, den keiner kennt: Ziehe den Weg vom Steinschutt bis zum Vorhang aus Schlingpflanzen. Rechts gähnt der Abgrund.', 7, 10,
  [(0, 9, 'Im Steinschutt links ab'), (1, 7, 'Steil hinauf'), (3, 5, 'Über die Hochfläche'), (4, 4, 'Zwischen zwei Felstrümmern'), (3, 2, 'Riss im Fels, steil abwärts'), (1, 1, 'Felsensaal ohne Decke'), (0, 0, 'Vorhang aus Schlingpflanzen')],
  [(6, y, 'A', 'Abgrund') for y in range(10)] + [(5, 3, 'A', 'Abgrund'), (5, 4, 'A', 'Abgrund'), (5, 5, 'A', 'Abgrund'), (4, 5, 'T', 'Felstrümmer'), (2, 3, 'F', 'Fels'), (2, 1, 'F', 'Fels')],
  3, '† Immer am Fels entlang, nie zum Abgrund hin.', '† Felsenkarte frei gezeichnet')])
T[5] = dict(schritte=blitz('Das Häuptlingsfeuer ist nur kurz zu sehen. Merke dir, was du siehst.',
  'Am Feuer sitzen fünf Häuptlinge, Adlerfedern im Schopf. Einer hat den Kriegsmantel abgeworfen; Oberleib, Gesicht und Arme sind grellgelb bemalt. Er winkt einen zweiten, noch längeren Häuptling heran. Die beiden gehen vom Feuer weg, nahe an der Felswand vorbei.',
  [('Wie viele Häuptlinge sitzen am Feuer?', 'Fünf', ['Drei', 'Zehn']), ('Woran erkennt man sie?', 'An den Adlerfedern im Schopf', ['An roten Mänteln', 'An ihren Pferden']),
   ('Welche Farbe trägt T’ab-wahgare?', 'Grellgelb', ['Schwarz', 'Rot']), ('Wer steht mit ihm auf?', 'Ein zweiter, noch längerer Häuptling', ['Ein Knabe', 'Der große Wolf']),
   ('Wohin gehen die beiden?', 'Vom Feuer weg, nahe an der Felswand vorbei', ['Zum See', 'Zu den Pferden'])],
  '† Gelbe Sonne heißt er wegen der Farbe.', ms=10000))
T[6] = dict(schritte=[
 wahl('Ist die Zeichnung vernichtet?', 'Wohl kaum – die Utahs heben beschriebene Papiere der Weißen auf.', ['Ja, sie ist verbrannt', 'Der Cornel hat sie vergraben'], '† Die Utahs haben gelernt, wie wichtig solche Papiere sind.', aufgabe='Zu spät: Denke wie Old Shatterhand.'),
 wahl('Warum haben die Utahs nicht bis zum nächsten Tag gewartet?', 'Sie wollten Platz für Winnetou und seine Gefährten, deren Ankunft gemeldet war.', ['Aus Zorn über die Navajos', 'Aus Versehen'], '† Man erwartet die Weißen am Morgen.', aufgabe='Denke wie Old Shatterhand.'),
 wahl('Die Yampa-Utahs kommen mit Fackeln, der Wald wird hell. Wohin?', 'Auf die Bäume, ins dichte Laub.', ['Zurück zum Versteck rennen', 'Sich hinter einen Stein ducken'], '† Winnetou sitzt schon oben.', aufgabe='Entscheide schnell.')])
T[7] = dict(schritte=[abfolge('Der kleine Held: Merke dir Franks Bericht.',
  ['Geschrei „wie wenn die Cimbern in die Teutonen eingebrochen wären“', 'Schüsse, Angst um die Freunde', 'Gewehr nehmen und heimlich hinaus', 'Nach rechts gehen, wohin die drei wollten',
   'Der Häuptling steht am Baum „wie een marinierter Ölgötze“', 'Ein „vertikaler Klaps“, er fällt „horizontal“', 'Zu schwer zum Tragen – Frank setzt sich drauf',
   'Ein Krieger zielt, Frank schlägt die Flinte zur Seite'], [4, 8],
  '† Lärm, Angst, hinaus – dann der Häuptling, dann der Krieger.')])
T[8] = dict(schritte=[
 brett('Der Navajo: Wer sagt die Wahrheit? Lege jede Beobachtung zu ihrer Erklärung.',
  [('farbe', 'Er wollte nicht gleich als Feind erkannt werden'), ('rache', 'Er wollte seinen gefallenen Bruder rächen'), ('ziel', 'Er wollte einen Häuptling treffen, keinen Weißen'), ('verrat', 'Ein echter Gefährte würde ihn nicht verraten')],
  [('Keine Kriegsfarben im Gesicht', 'farbe'), ('Er war noch da, als die Navajos längst gewichen waren', 'rache'),
   ('Er sah Frank neben dem bewusstlosen Häuptling und wollte schießen', 'ziel'), ('T’ab-wahgare will ihn verderben', 'verrat')],
  '† Zu jeder Beobachtung gehört eine Erklärung. Am Ende steht: Er ist ein Navajo.', art=St),
 wahl('Der befreite Navajo will Rache an den Gefangenen. Was antwortet Old Shatterhand?', 'Nein – nur lebend nützen sie, ihr Tod würde schaden. Er darf sie bewachen.',
  ['Er bekommt sie.', 'Er soll allein heimreiten.'], '† »Nur wenn wir sie leben lassen, können sie uns Nutzen bringen.«'),
 leiste('Wie kommt man ohne die Zeichnung an das Geheimnis? Lege zu jeder Frage die Antwort.',
  ['Ist tot', 'Wohnen am Silbersee und kennen das Geheimnis', 'Der große und der kleine Bär', 'Auf dem Dampfer, ganz am Anfang', 'Kennt sie – sie sind seine Freunde'], ['Der rote Cornel†'],
  '† Watson erinnert an die beiden Bären vom Dampfer.',
  labels=['Ikhatschi-tatli, von dem Engel die Zeichnung hatte', 'Sein Sohn und sein Enkel', 'Ihre Namen', 'Wo man sie schon traf', 'Winnetou'])])
