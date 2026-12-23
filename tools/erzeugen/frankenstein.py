# Buchpaket „Frankenstein“ (Mary Shelley): buecher/frankenstein/levels/*.json aus den Drehbüchern. Erklärung der Spieldaten in buchpaket.py.
# Die T-Einträge und Drehbücher entstehen aus Kurzformen: /mnt/project-files/buecher/frankenstein/werkzeuge/kurzform.py (Texte dort ändern, nicht hier).
from buchpaket import bauen
T = {}
# ---------------------------------------------------------------- 1 Im ewigen Eis
T[1, 1] = [('fragen', 'Was erfährst du über Kapitän Walton?', ['† Dort war noch nie ein Mensch.', '† Es hat mit einer Nadel zu tun.', '† Er hat niemanden, mit dem er alles teilen kann.'])]
T[1, 2] = [('folge', 'Was geschah an diesem Tag nacheinander?', 'Ereignisse', ['Eis', 'Nebel', 'Hundeschlitten', 'Fernrohr', 'Krachen'], '† Zuerst waren wir eingeschlossen. Das Krachen kam in der Nacht.')]
T[1, 3] = [('kurs', 'Steuere die Scholle mit dem Fremden sicher zum Schiff.', [(0, 9), (3, 8), (6, 6), (3, 4), (1, 2), (5, 0)], [('E', 'Eisberg', [(3, 7), (3, 6), (4, 6)]), ('S', 'Spitze Schollen', [(2, 1), (3, 1), (3, 2)])], '† Fahr rechts um den Eisberg, dann links an den spitzen Schollen vorbei.'),
  ('ue', 'Der Fremde ist traurig. Wie sprichst du mit ihm?', 'Der Fremde', 'Der Fremde†', ('stumm†', 'dankbar†', 'vertrauensvoll†'),
  ['† So einfach ist das.', '† Jetzt will er wach bleiben und Ausschau halten!', '† Er wird dir alles erzählen.'], '† Dränge ihn nicht. Erst Wärme, dann Fragen.', '† Er wärmt die Hände an der Suppe.')]
# ---------------------------------------------------------------- 2 Viktors Geheimnis
T[2, 1] = [('brett', '† Henry denkt sich Geschichten aus. Viktor stellt Fragen.')]
T[2, 2] = [('folge', 'Was sieht und hört Viktor nacheinander?', 'Zeichen', ['Dunkle Wolken†', 'Donner', 'Blitz', 'Verkohlter Stumpf', 'Holzstreifen'], '† Die Holzstreifen findet er erst am Morgen.')]
T[2, 3] = [('ue', 'Sprich mit Professor Waldman. Was sagt Viktor?', 'Professor Waldman', 'Professor Waldman†', ('ernst†', 'freundlich†', 'begeistert†'),
  ['† Er lacht nicht über dich.', '† Das ist genau sein Rat.', '† Wer fragt, macht weniger kaputt.'], '† Er mag ehrliche und neugierige Schüler.', '† Er zeigt auf seine Geräte.')]
T[2, 4] = [('such', 'Sieh dich in der Werkstatt um. Finde fünf Dinge.', ['Glaskolben†', 'Fast abgebrannte Kerze', 'Zeichnung†', 'Dachfenster', 'Ungeöffnete Briefe†'], '† Die Briefe liegen unter den Büchern. Viktor hat sie vergessen.')]
T[2, 5] = [('leiste', '† Zuerst lebt es, dann läuft Viktor davon.'),
  ('fragen', 'Denk nach! Was hat Viktor falsch gemacht?', ['† Es lächelte und streckte die Hand aus.', '† Schon zum zweiten Mal.', '† Es ist gerade erst auf die Welt gekommen.'])]
# ---------------------------------------------------------------- 3 Blitze über dem See
T[3, 1] = [('fragen', 'Wie geht es Viktor wirklich?', ['† Henry weiß noch nichts.', '† Darum springt er vor Freude.', '† Es ist nur nicht mehr zu sehen.'])]
T[3, 2] = [('brett', '† Der Kleinste hat Grübchen. Justine arbeitet im Haus.')]
T[3, 3] = [('such', 'Schau genau hin, solange der Blitz leuchtet. Finde fünf Dinge.', ['Riesige Gestalt', 'Blitz', 'Ruderboot', 'Verschlossenes Stadttor', 'Schneeberg'], '† Die Gestalt steht zwischen den Bäumen. Der weiße Berg ist der Mont Blanc.')]
T[3, 4] = [('ue', 'Hilf Elizabeth, für Justine zu sprechen.', 'Die Richter', 'Die Richter†', ('streng†', 'unsicher†', 'nachdenklich†'),
  ['† Genau so war es wirklich.', '† Das zeigt, wie lieb sie ihn hatte.', '† Elizabeth spricht mit ganzem Herzen.'], '† Ruhige Gründe helfen mehr als Geschrei.', '† Sie flüstern miteinander.'),
  ('fragen', 'Was wäre jetzt richtig gewesen?', ['† Er hatte das Geschöpf am See gesehen.', '† Man hätte ihn für verrückt gehalten.', '† Vielleicht hätte es ihr geholfen.'])]
# ---------------------------------------------------------------- 4 Das Geschöpf erzählt
T[4, 1] = [('ue', 'Gib dem Geschöpf eine Chance. Was sagst du?', 'Das Geschöpf', 'Das Geschöpf†', ('verzweifelt†', 'hoffnungsvoll†', 'dankbar†'),
  ['† Endlich sagt Viktor das Richtige.', '† Nur wer fragt, erfährt etwas.', '† Es ist seine erste richtige Unterhaltung mit Viktor.'], '† Zuhören heißt nicht, alles gut zu finden.', '† Es hält sich die großen Hände vor das Gesicht.')]
T[4, 2] = [('folge', 'Was entdeckt das Geschöpf nacheinander?', 'Entdeckungen', ['Kälte', 'Mond', 'Vögel', 'Feuer', 'Schmerz'], '† Erst wird es warm, dann tut es weh.')]
T[4, 3] = [('fragen', 'Versetz dich in das Geschöpf!', ['† Es war Winter.', '† Niemand fragte, wer es ist.', '† Es traut sich nicht mehr zu Menschen.'])]
T[4, 4] = [('leiste', '† Erst sehen, dann verstehen, dann helfen.'),
  ('brett', '† Der alte Mann ist blind und macht Musik.')]
# ---------------------------------------------------------------- 5 Worte
T[5, 1] = [('folge', 'Lerne die Wörter so, wie das Geschöpf sie lernt.', 'Wörter', ['Feuer', 'Milch', 'Brot', 'Holz', 'Vater'], '† Zuerst lernt es Dinge, dann Namen.')]
T[5, 2] = [('fragen', 'Was für ein Glück! Warum hilft Safie dem Geschöpf?', ['† Sie spricht noch eine andere Sprache.', '† Es sitzt hinter der Wand.', '† Schau, was passiert, als sie kommt.'])]
T[5, 3] = [('brett', '† Werther ist traurig. Plutarch erzählt von Helden. Das dritte beginnt bei Adam.')]
T[5, 4] = [('fragen', 'Was denkt das Geschöpf?', ['† Der Teich ist wie ein Spiegel.', '† Es will nicht nach dem Aussehen beurteilt werden.', '† Er kann nur auf die Stimme achten.'])]
T[5, 5] = [('ue', 'Sprich mit dem blinden Vater. Was sagt das Geschöpf?', 'Vater De Lacey', 'Vater De Lacey†', ('höflich†', 'gerührt†', 'hilfsbereit†'),
  ['† Du sprichst über das, was wirklich wichtig ist.', '† Damit meinst du ihn und seine Kinder.', '† Er würde dir helfen.'], '† Sag die Wahrheit, aber Schritt für Schritt.', '† Er legt die Gitarre zur Seite.'),
  ('leiste', '† Erst ist es schön. Dann kommen die Kinder zurück.')]
# ---------------------------------------------------------------- 6 Allein
T[6, 1] = [('fragen', 'Was ist hier schiefgelaufen?', ['† Es hatte ihnen immer geholfen.', '† Er kennt nicht die ganze Geschichte.', '† Der gute Geist und das Ungeheuer sind derselbe.'])]
T[6, 2] = [('kurs', 'Schwimm durch den Fluss und bring das Mädchen ans Ufer.', [(1, 0), (3, 1), (5, 3), (6, 5), (4, 7), (2, 9)], [('F', 'Felsen', [(3, 3), (3, 4), (4, 4)]), ('S', 'Strudel†', [(2, 6), (1, 6), (2, 7)])], '† Lass dich rechts um die Felsen treiben. Dann nach links ans Ufer.')]
T[6, 3] = [('leiste', '† Beginne ganz am Anfang, in der Werkstatt.')]
T[6, 4] = [('ue', 'Überlege gut, was Viktor antwortet.', 'Das Geschöpf', 'Das Geschöpf†', ('flehend†', 'unruhig†', 'erleichtert†'),
  ['† Beides ist wahr.', '† Daran hat das Geschöpf noch nicht gedacht.', '† Eine schwere Entscheidung braucht Zeit.'], '† Versprich nichts, ohne nachzudenken. Aber nimm seinen Kummer ernst.', '† Es schaut dich mit feuchten Augen an.'),
  ('fragen', 'Versteh beide Seiten!', ['† Das wollte es von Anfang an.', '† Niemand weiß, wie das zweite Wesen sein wird.', '† Er stimmt schließlich zu.'])]
# ---------------------------------------------------------------- 7 Das Versprechen
T[7, 1] = [('such', 'Was entdeckt Henry am Rhein? Finde fünf Dinge.', ['Burgruine', 'Weinberg', 'Kirchturm', 'Weidenbaum', 'Dunkle Gestalt†'], '† Eine Ruine steht hoch auf dem Felsen. Die dunkle Gestalt versteckt sich unten am Ufer.')]
T[7, 2] = [('fragen', 'Hilf Viktor beim Nachdenken.', ['† Beim ersten Mal hat er das nicht getan.', '† Er denkt sogar an Kinder, die noch gar nicht geboren sind.', '† Es hat ihn die ganze Zeit beobachtet.'])]
T[7, 3] = [('kurs', 'Segle ohne Kompass bis zur fremden Küste.', [(0, 0), (3, 1), (6, 3), (3, 5), (1, 7), (5, 9)], [('S', 'Sturm†', [(3, 2), (3, 3), (4, 3)]), ('K', 'Klippen', [(2, 8), (3, 8), (3, 7)])], '† Weiche dem Sturm rechts aus und den Klippen links.')]
T[7, 4] = [('leiste', '† Erst die Krankheit, dann kommt Hilfe.'),
  ('ue', 'Der Richter will die Wahrheit wissen. Was sagt Viktor?', 'Richter Kirwin', 'Richter Kirwin†', ('vorsichtig†', 'mitfühlend†', 'überzeugt†'),
  ['† Dieser Beweis macht dich frei.', '† Ein wichtiger Unterschied.', '† Der Richter sieht, wie sehr du trauerst.'], '† Bleib bei dem, was du beweisen kannst.', '† Er schreibt etwas auf.')]
# ---------------------------------------------------------------- 8 Bis ans Ende der Welt
T[8, 1] = [('fragen', 'Welchen Fehler hat Viktor gemacht?', ['† Viktor dachte, er selbst sei gemeint.', '† Er wollte es erst am nächsten Tag erzählen.', '† Viktor hat ihm auch die Gefährtin genommen.'])]
T[8, 2] = [('kurs', 'Folge der Spur quer durch die Welt nach Norden.', [(0, 9), (3, 8), (6, 6), (3, 4), (1, 2), (5, 0)], [('H', 'Hohes Gebirge†', [(3, 7), (3, 6), (4, 6)]), ('S', 'Schneesturm†', [(2, 1), (3, 1), (3, 2)])], '† Um das Gebirge geht es rechts herum, am Schneesturm links vorbei.')]
T[8, 3] = [('ue', 'Du bist der Kapitän. Entscheide klug!', 'Die Matrosen', 'Die Matrosen†', ('ängstlich†', 'erwartungsvoll†', 'erleichtert†'),
  ['† Das hätte Viktor früher auch gebraucht.', '† Das vergessen sie dir nie.', '† So kommen alle lebend nach Hause.'], '† Denk an Viktors Geschichte: Wer zahlt für den Ruhm?', '† Sie drehen ihre Mützen in den Händen.')]
T[8, 4] = [('fragen', 'Was hast du verstanden?', ['† Er war wie ein Vater, auch wenn er keiner sein wollte.', '† Es bittet um Verzeihung.', '† Denk an den blinden Vater De Lacey.']),
  ('leiste', '† Zuerst war es gut. Erst danach wurde es böse.')]
FLAECHEN = {  # Suchbilder: Tippflächen nach den fertigen Bildern (Rechtecke x0, y0, x1, y1 in %)
 (2, 4): ([('Glaskolben', (0, 46, 17, 61)), ('Fast abgebrannte Kerze', (10, 61.1, 20, 69), (3, 69.1, 25, 78)), ('Zeichnung', (20.1, 62.5, 62, 69), (25.1, 69.1, 57, 75)), ('Dachfenster', (56, 7, 100, 31)),
           ('Ungeöffnete Briefe', (62, 88, 84, 100), (84.1, 93, 93, 100))], []),
 (3, 3): ([('Riesige Gestalt', (58, 10, 83, 47.5)), ('Blitz', (10, 3, 57.9, 23.9), (27, 24, 41, 31)), ('Ruderboot', (1, 70, 49, 83)), ('Verschlossenes Stadttor', (83.1, 33, 100, 64), (74, 47.6, 83, 60)),
           ('Schneeberg', (0, 24, 26.9, 41), (27, 31.1, 44, 41))], []),
 (7, 1): ([('Burgruine', (1, 11, 39, 30)), ('Weinberg', (0, 37.5, 45, 56)), ('Kirchturm', (51, 34, 59, 49)), ('Weidenbaum', (52, 1, 100, 33.9), (62, 34, 100, 42.3), (66, 42.4, 80, 50)),
           ('Dunkle Gestalt', (80.5, 42.4, 98, 68))], []),
}

if __name__ == '__main__': bauen('frankenstein', 'Frankenstein (Mary Shelley)', 'fr', T, 8, FLAECHEN)
