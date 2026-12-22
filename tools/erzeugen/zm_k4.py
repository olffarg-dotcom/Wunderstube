# Spieldaten Zeitmaschine Kapitel 4 „Weena und die Brunnen“ (Buchkapitel VIII). † = ohne Buchgrundlage.
from zm_mech import *
T = {}
T[1] = dict(schritte=[
 brett('Die Brunnen ohne Wasser: Was sah er, was hörte und spürte er, und was vermutete er?',
  [('sah', 'Was er sah'), ('hoerte', 'Was er hörte und spürte'), ('vermutete', 'Was er vermutete')], [
  ('Kein Wasser zu sehen', 'sah'), ('Ein brennendes Streichholz weckt keinen Widerschein', 'sah'),
  ('Ein Stück Papier flattert nicht hinunter, es ist sofort fort', 'sah'), ('Über hohen Türmen flimmert die Luft wie über einem heißen Strand', 'sah'),
  ('Bumm – Bumm – Bumm, wie eine große Maschine', 'hoerte'), ('Die Flamme zeigt: ein Luftstrom zieht in den Schacht hinunter', 'hoerte'),
  ('Ein großes System von Lüftungsschächten unter der Erde', 'vermutete'), ('Etwas für die Sauberkeit, wie eine Kanalisation', 'vermutete')],
  '† Vermutungen sind Erklärungen, keine Beobachtungen. Das Pochen hört man, den Luftzug spürt man.', art=St),
 wahl('Und was war mit den Toten, den Alten und den Kranken?', 'Er sah keine Gräber, und es gab keine Alten und keine Kranken',
  ['Es gab große Friedhöfe', 'Die Alten wohnten in den Türmen'], '† Auch das war ein Rätsel, das er nicht lösen konnte.')])
T[2] = dict(schritte=[
 kurs('Im Fluss: Wate stromabwärts zu der treibenden Kleinen und bring sie sicher ans Ufer. Tiefe Stellen und die starke Strömung meidest du.', 6, 8,
  [(0, 0, 'Ufer'), (4, 4, 'Die treibende Kleine'), (0, 7, 'Sicheres Ufer')],
  [(2, 0, 'S', 'Starke Strömung†'), (3, 0, 'S', 'Starke Strömung†'), (3, 1, 'S', 'Starke Strömung†'), (4, 1, 'S', 'Starke Strömung†'),
   (5, 2, 'S', 'Starke Strömung†'), (5, 3, 'S', 'Starke Strömung†'), (1, 2, 'T', 'Tiefe Stelle†'), (2, 3, 'T', 'Tiefe Stelle†'),
   (3, 5, 'T', 'Tiefe Stelle†'), (2, 6, 'T', 'Tiefe Stelle†'), (5, 5, 'S', 'Starke Strömung†')],
  3, '† Bleib nah am Ufer, bis du auf ihrer Höhe bist, dann geh hinüber und im Bogen zurück.', '† Fluss frei gezeichnet'),
 wahl('Die kleinen Leute schmückten einander gern mit Blumen. Was schenkte die Gerettete ihm am Nachmittag?', 'Eine große Blumengirlande, eigens für ihn gemacht', ['Eine Frucht', 'Ein Streichholz'],
  '† Die kleinen Leute schmückten sich gern mit Blumen.')])
T[3] = dict(schritte=[
 blitzbild('Das Wesen ist auf der sonnigen Fläche kurz zu sehen. Präge dir ein, wie es aussieht.', 'Präge dir das weiße Wesen ein.',
  [('passt', 'Das weiße Wesen')], [
   ('stumpfes Weiß', 'passt'), ('seltsam große, graurote Augen', 'passt'), ('flachsfarbenes Haar auf dem Kopf und den Rücken hinunter', 'passt'),
   ('hält den Kopf eigenartig gesenkt', 'passt'), ('rennt gegen einen Granitblock und taumelt', 'passt')],
  ['trägt eine purpurne Tunika†', 'lacht laut†', 'hat einen Bart†'], [3, 5],
  '† Es ist ganz anders als die kleinen Leute: weiß, scheu und vom Licht geblendet.', frage='Passt es zu dem Wesen?', nein='passt nicht'),
 wahl('Wohin verschwand es?', 'In einen der runden Brunnen, an einer Leiter aus Metall hinunter', ['In den Fluss', 'In die große Halle'],
  '† Denk an die Brunnen ohne Wasser.')])
T[4] = dict(schritte=[
 zuordnen('Das Rätsel – der Schlüssel: Lege zu jedem Rätsel seine Lösung.', [
  ('Die Brunnen ohne Wasser', 'Lüftungsschächte der Unterwelt'), ('Die flimmernden Türme', 'Dort kommt die Luft heraus'),
  ('Die weißen Gestalten im Zwielicht', 'Wesen aus der Unterwelt'), ('Gewänder und Sandalen ohne Werkstätten', 'Unter der Erde wird gearbeitet'),
  ('Die verschwundene Maschine', 'Die Unterirdischen haben sie in den Sockel geholt')],
  '† Unter der Erde liegt eine zweite Welt: Luft geht hinein und heraus, Arbeit geschieht dort, und die Wesen kommen nachts herauf.'),
 brett('Woran man sieht, dass sie lange im Dunkeln leben: Beweis oder Vergleich?', [('bew', 'Beweis'), ('ver', 'Vergleich')], [
  ('Sie sind bleich', 'bew'), ('Wie die weißen Fische der Kentucky-Höhlen', 'ver'), ('Große Augen, die das Licht stark zurückwerfen', 'bew'),
  ('Wie bei Eule und Katze', 'ver'), ('Verwirrung und linkische Flucht im Sonnenschein', 'bew'), ('Der gesenkte Kopf im Licht', 'bew')],
  '† Ein Vergleich nennt andere Tiere, ein Beweis etwas an den Wesen selbst.', art=St),
 wahl('Wie hießen die beiden Arten?', 'Oben die Eloi, unten die Morlocken', ['Oben die Morlocken, unten die Eloi', 'Beide heißen Weena'],
  '† Weena gehört zu den kleinen Leuten über der Erde.')])
