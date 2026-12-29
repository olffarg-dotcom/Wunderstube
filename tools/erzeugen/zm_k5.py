# Spieldaten Zeitmaschine Kapitel 5 „Die Morlocken“ (Buchkapitel IX–X). † = ohne Buchgrundlage.
from zm_mech import *
T = {}
T[1] = dict(schritte=[
 leiste('Die zwei Tage des Zögerns: Zuerst kam eine unruhige Nacht, in der ihm der Mond Sorgen machte. Am Tag darauf wanderte er los. Lege die Reihenfolge.',
  ['Eine unruhige Nacht – er schleicht in die Halle zu den Schlafenden', 'Er denkt an den abnehmenden Mond', 'Er wandert nach Südwesten',
   'Er entdeckt den grünen Bau', 'Er verschiebt das Abenteuer auf morgen', 'Am Morgen bricht er zu einem Brunnen bei den Granit- und Aluminiumtrümmern auf'],
  [], '† Nacht, Wanderung, Entdeckung – und erst am nächsten Morgen der Brunnen.'),
 wahl('Wie sah der grüne Bau aus?', 'Er glänzte blassgrün, bläulich-grün wie eine Art Porzellan, und die Fassade sah orientalisch aus',
  ['Er war aus rotem Ziegel', 'Er war aus Glas und Eisen'], '† Nicht umsonst heißt er später der grüne Porzellanpalast.')])
T[2] = dict(schritte=[
 kurs('Zweihundert Meter in die Tiefe: Klettere den Schacht hinunter und meide die Stangen, die sich biegen.', 5, 9,
  [(2, 0, 'Brunnenrand'), (0, 4, 'Feste Stangen†'), (3, 8, 'Seitliche Öffnung†')],
  [(1, 1, 'X', 'Stange biegt sich†'), (2, 2, 'X', 'Stange biegt sich†'), (3, 1, 'X', 'Stange biegt sich†'), (1, 3, 'X', 'Stange biegt sich†'),
   (1, 5, 'X', 'Stange biegt sich†'), (3, 4, 'X', 'Stange biegt sich†'), (2, 6, 'X', 'Stange biegt sich†'), (4, 6, 'X', 'Stange biegt sich†'), (0, 7, 'X', 'Stange biegt sich†')],
  3, '† Prüfe jede Stange, ehe du dein Gewicht darauf legst: erst nach links hinüber, dann wieder nach rechts.', '† Schacht frei gezeichnet'),
 wahl('Die Öffnung war schon weit weg und winzig, und Weena beugte sich über den Rand. Was sah er, als er nach oben blickte?', 'Eine kleine blaue Scheibe mit einem Stern darin und Weenas Kopf als schwarzen Fleck',
  ['Die Sonne', 'Gar nichts'], '† Von tief unten sieht der Himmel ganz klein aus.')])
T[3] = dict(schritte=[
 suchbild('Im Schein eines Streichholzes: Finde die sechs Dinge, bevor es abbrennt.', [
  ('riesige Maschinen', 30, 40, 12), ('ihre schwarzen Schatten', 70, 35, 9), ('ein kleiner Tisch aus weißem Metall', 50, 70, 8),
  ('leuchtende Augen in einem Tunnel', 85, 55, 5), ('ein fliehender Morlock', 15, 68, 6), ('die Öffnung des Gangs', 85, 75, 7)],
  [('eine Lampe', 50, 15, 5), ('ein Fenster', 15, 20, 5)], '† Sieh auch an den Rand des Lichts, dort, wo es dunkel wird.'),
 wahl('Er war aufgebrochen, als wären uns die Menschen der Zukunft in allem voraus. Was hatte er deshalb nicht mitgenommen?', 'Keine Waffen, keine Medizin, keinen Tabak, keinen Fotoapparat und nicht genug Streichhölzer',
  ['Keine Uhr', 'Keine Schuhe'], '† Er war ganz unvorbereitet in die Zukunft gereist.')])
T[4] = dict(schritte=[
 abfolge('Der Rückweg: Merke dir die Reihenfolge.',
  ['Erstes Streichholz an, mit einem Stück Papier verlängert', 'Rückzug bis in den engen Tunnel', 'Das Licht wird ausgeblasen',
   'Zweites Streichholz vor den geblendeten Gesichtern schwenken', 'Drittes Streichholz, fast abgebrannt an der Schachtöffnung',
   'Viertes Streichholz – es geht sofort aus', 'Die Hand an den Klettergriffen, losreißen und hinaufklettern'],
  [3, 5, 7], '† Vier Streichhölzer nacheinander – das letzte geht sofort aus.'),
 wahl('Beim Klettern griff ein kleiner Morlock nach seinem Fuß. Was hätte er fast als Beute davongetragen?', 'Seinen Stiefel', ['Seine Jacke', 'Seine Streichholzschachtel'],
  '† Ein kleines Geschöpf folgte ihm beim Hinaufklettern ein Stück weit.')])
T[5] = dict(schritte=[
 brett('Als die Nacht kam: Früher hielt er die Eloi für die Herren. Jetzt begriff er: Ihre Macht ist vorbei. Was dachte er früher, und was dachte er jetzt?', [('frueher', 'Was er früher dachte'), ('jetzt', 'Was er jetzt dachte')], [
  ('Die Eloi sind die Herren, die Morlocken ihre Diener', 'frueher'), ('Die Eloi leben von der Arbeit der Morlocken', 'frueher'),
  ('Die Eloi sind nur noch eine schöne Nichtigkeit', 'jetzt'), ('Die Morlocken dienen ihnen nur noch aus alter Gewohnheit', 'jetzt'),
  ('Die alte Ordnung hat sich umgekehrt', 'jetzt'), ('Die Eloi lernen wieder die Furcht kennen', 'jetzt')],
  '† Früher glaubte er an Herren und Diener. Jetzt sieht er, dass die Eloi Angst haben.', art=St),
 leiste('Sein Plan: Lege die Schritte in die richtige Reihenfolge.',
  ['Eine sichere Zuflucht finden', 'Waffen aus Metall oder Stein machen', 'Feuer machen, damit er eine Fackel hat',
   'Die Bronzetüren unter der Sphinx mit einer Art Mauerbrecher aufbrechen', 'Mit der Maschine fliehen und Weena mitnehmen'],
  [], '† Erst sicher sein, dann sich wappnen, dann die Maschine holen.'),
 wahl('Was legte der Zeitreisende in Richmond plötzlich schweigend auf den Tisch?', 'Zwei welke Blumen, großen weißen Malven ähnlich',
  ['Einen Stiefel', 'Ein Streichholz'], '† Weena hatte sie ihm in die Taschen gesteckt.')])
# Tippflächen nach dem echten Bild zm05_03_die-halle-der-maschinen
tippflaechen(T[3], [
  ('riesige Maschinen', [(0, 22, 50, 72), (0, 72, 26, 85), (37, 72, 50, 78)]), ('ihre schwarzen Schatten', (0, 8, 45, 22)),
  ('ein kleiner Tisch aus weißem Metall', (72, 79, 97, 97)), ('leuchtende Augen in einem Tunnel', (81, 51, 95, 59)),
  ('ein fliehender Morlock', (77, 59.5, 93, 74)), ('die Öffnung des Gangs', [(68, 46, 96, 51), (68, 51, 76.9, 75)])],
  [('eine Lampe', (26, 72, 37, 83)), ('ein Fenster', (63, 16, 86, 36))])
