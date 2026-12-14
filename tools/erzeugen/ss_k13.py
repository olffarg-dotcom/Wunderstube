# Silbersee Kapitel 13: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[nirgends(brett('Was Winnetou gesehen hat: Lege jede Beobachtung zu dem, was sie bedeutet. Eine Karte passt nirgends.',
  [('krieg', 'Die Utahs sind im Krieg'), ('beil', 'Nur das Kriegsbeil vereint so viele'), ('schwimmen', 'Ein Schwimmen um das Leben'), ('os', 'Old Shatterhand ist bei den Gefangenen')],
  [('Kriegsfarben auf den Gesichtern', 'krieg'), ('Etwa dreihundert Krieger, aber keine Zeit der Büffelzüge', 'beil'),
   ('Die Menschen stehen still am See und blicken ins Wasser', 'schwimmen'), ('Ein Bäumchen auf der Lichtung voller Kugellöcher', 'os')],
  '† Die Kugellöcher kennst du aus dem Zaubergewehr-Level.', art=St), '»Ein großes Fischtreiben«')])
T[2] = dict(schritte=[
 wahl('Old Firehand will offen ins Lager reiten. Was rät Winnetou?', 'Hierbleiben – Old Shatterhand kennt die Lage und hat einen Plan, den man stören könnte.',
  ['Hinreiten', 'Winnetou allein hinschicken'], '† Winnetou weiß nicht, ob das Kriegsbeil auch gegen andere Völker geschliffen ist.', aufgabe='Der Wettlauf im Fernrohr: Entscheide wie Winnetou.'),
 wahl('Frank bringt die Pferde heimlich hinter das Zelt. Was tun?', 'Den Utahs, die die Fliehenden verfolgen, unbemerkt folgen.',
  ['Sich an den Weg stellen und die Flüchtenden aufnehmen', 'Ihnen entgegenreiten'], '† Die Verfolger sehen nach vorn, nicht nach hinten.', aufgabe='Entscheide wie Winnetou.'),
 wahl('Warum folgen, statt sich zu zeigen?', 'Gegen zwanzig bis dreißig Verfolger siegt man leicht; zeigt man sich, ist der ganze Stamm hinterher.',
  ['Weil Winnetou die Utahs fürchtet', 'Weil die Pferde müde sind'], '† »Und dann muss viel Blut fließen.«', aufgabe='Entscheide wie Winnetou.')])
T[3] = dict(schritte=[leiste('Auf Wiedersehen im Nachtcanon: Lege zu jedem Platz oder jeder Frage die richtige Karte.',
  ['Old Shatterhand und seine Gefährten', 'Die Utahs', 'Winnetou, Old Firehand und ihre Leute', 'Fünf Stunden', 'Sich ergeben'],
  ['Die Frauen der Utahs†'],
  '† Vorn die Fliehenden, in der Mitte die Utahs, dahinter Winnetou.',
  labels=['Jenseits des runden Platzes, wo kaum zwei Reiter Platz haben', 'Auf dem runden Platz zwischen Felswänden, die niemand ersteigen kann', 'Schnell hinter den Utahs', 'Wie weit ist es?', 'Was bleibt den Utahs dort?'])])
T[4] = dict(schritte=[leiste('Die Anglerinnen am Bach: Was hat Winnetou erlauscht? Lege zu jeder Gruppe, was sie tut.',
  ['Machen Old Shatterhands Fährte deutlicher', 'Folgen bald', 'Ziehen zu den Alten in die Berge', 'Jagen heute; morgen folgen sie dem großen Wolf zum Versammlungsort'],
  ['Der Versammlungsort liegt am Silbersee'],
  '† Die Frauen wussten nicht, wo der Versammlungsort liegt.',
  labels=['Die fünf Krieger', 'Fünfzig andere mit dem großen Wolf', 'Die Frauen und Kinder', 'Die übrigen Krieger'])])
T[5] = dict(schritte=[kurs('Hinab wie mit dem Schlitten: Führe die Pferde im Zickzack über die glatte Felsplatte hinab zum Spalt. Gerade hinunter rutscht man ab.', 6, 9,
  [(0, 0, 'Oben am Rand'), (5, 2, 'Kehre'), (0, 4, 'Kehre'), (5, 6, 'Kehre'), (2, 8, 'Der Spalt')],
  [(x, y, 'G', 'Glatt – gerade abwärts rutscht man') for x, y in ((1, 1), (2, 1), (3, 1), (2, 3), (3, 3), (4, 3), (1, 5), (2, 5), (3, 5), (4, 7), (3, 7))], 3,
  '† Immer herüber und hinüber, wie ein Schlitten ohne Hemmschuh.', '† Felsplatte frei gezeichnet')])
T[6] = dict(schritte=blitz('Das Felsengemach im Dämmerlicht. Merke dir, wer wo steht.',
  'Drüben steht Old Shatterhand mit dem erhobenen Henrystutzen. Neben ihm kniet Hobble-Frank, damit Davy und Jemmy über ihn hinwegschießen können. Das Wasser fließt am linken Rand. Darin steht Tante Droll mit angeschlagenem Gewehr. Der Raum ist rund und bietet Platz für etwa hundert Reiter.',
  [('Wo steht Old Shatterhand?', 'Drüben, mit erhobenem Henrystutzen', ['Im Wasser', 'Am Eingang, ohne Waffe']),
   ('Warum kniet Hobble-Frank?', 'Damit Davy und Jemmy über ihn hinwegschießen können', ['Er ist verwundet', 'Er betet']),
   ('Wo fließt das Wasser?', 'Am linken Rand', ['Mitten hindurch', 'Am rechten Rand']),
   ('Wer steht mit dem Gewehr im Wasser?', 'Tante Droll', ['Der Lord', 'Winnetou']),
   ('Wie groß ist der Raum?', 'Platz für etwa hundert Reiter', ['Platz für zehn Reiter', 'Platz für tausend Reiter'])],
  '† Vorn Old Shatterhand mit Frank, im Wasser Droll.', ms=10000))
T[7] = dict(schritte=[
 leiste('Verkehrt im Sattel: Lege Franks Verwandtschaftskette in die richtige Reihenfolge.',
  ['Franks Vater', 'Dessen Pate', 'Dessen selige Schwiegertochter, wieder verheiratet in Langenleube', 'Ihr Stiefsohn', 'Dessen Schwager – Vetter Pampel', 'Dessen ältester Sohn Bastel'], [],
  '† Vom Vater über Pate, Schwiegertochter, Stiefsohn und Schwager bis zum Sohn.'),
 wahl('Wer ist Bastel?', 'Sebastian Melchior Pampel – die Tante Droll selbst', ['Franks Bruder', 'Ein Utah'], '† Wie heißt Droll mit richtigem Namen?')])
T[8] = dict(schritte=[
 brett('Edelmut: Lege zu jedem Vorschlag des Lords Old Shatterhands Einwand.',
  [('tod', 'Mit dem Tod bestrafen'), ('pruegel', 'Prügel'), ('geld', 'Eine Geldstrafe'), ('nehmen', 'Pferde und Waffen nehmen')],
  [('Nein – sie haben die Gelegenheit nicht gefunden und es nicht getan', 'tod'), ('Die größte Beleidigung – sie würden uns über den ganzen Kontinent verfolgen', 'pruegel'),
   ('Sie haben kein Geld', 'geld'), ('Grausam – sie müssten verhungern oder ihren Feinden in die Hände fallen', 'nehmen')],
  '† Jede Strafe hat einen Haken.', art=St),
 ue('Der große Wolf leugnet die Verfolgung. Setze jeder Ausrede den Gegenbeweis entgegen.', 'Der große Wolf', [
  ('»Wir wollten nur zum Versammlungsort.«', '»Warum hast du dann fünf Krieger auf unsere Fährte gesandt?«', ['»Das glauben wir dir.«', '»Dann reitet doch hin.«'], 'Er windet sich.'),
  ('»Die Wächter kannten mein Versprechen nicht.«', '»Warum stießen dann alle das Kriegsgeschrei aus? Sie kannten dein Versprechen genau.«', ['»Dann sind sie unschuldig.«', '»Das ist gleich.«'], 'Er schweigt kurz.'),
  ('»Das vermutet ihr nur.«', '»Wir haben eure Leute belauscht und wissen, dass das Lager morgen abgebrochen wird.«', ['»Ja, wir vermuten es.«', '»Wir haben es geträumt.«'], 'Er gibt auf.')],
  '† Fünf Krieger, das Kriegsgeschrei, das Belauschen.', feste='Der große Wolf: leugnet'),
 wahl('Was verlangt Old Shatterhand?', 'Freiheit und Waffen zurück – gegen den Schwur mit der Friedenspfeife, dass alle hier Brüder sind.',
  ['Die Pferde als Pfand', 'Die Utahs als Gefangene mitnehmen'], '† »Wir sind Christen. Wir wollen euch vergeben.«')])
