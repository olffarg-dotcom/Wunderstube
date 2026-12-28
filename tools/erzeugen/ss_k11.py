# Silbersee Kapitel 11: Spieldaten je Level. Texte stehen im Drehbuch.
from ss_mech import *
T = {}
T[1] = dict(schritte=[brett('Vier Reiter auf der Hochebene: Lege jede Karte zu ihrem Reiter.',
  [('os', 'Old Shatterhand'), ('frank', 'Hobble-Frank'), ('davy', 'Der lange Davy'), ('jemmy', 'Der dicke Jemmy')],
  [('Rapphengst aus Apachenzucht', 'os'), ('Dunkelblonder Vollbart', 'os'), ('Kurzläufiges Gewehr mit kugelförmigem Schloss', 'os'),
   ('Blauer Frack mit gelben Knöpfen', 'frank'), ('Großer Damenhut mit riesiger Feder', 'frank'), ('Barfuß in alten Schuhen mit mexikanischen Sporen', 'frank'),
   ('Weit über sechs Fuß lang und hager', 'davy'), ('Altes, niedriges Maultier', 'davy'), ('Grauer Zylinder ohne Krempe', 'davy'),
   ('Sehr dick und klein', 'jemmy'), ('Pelz ohne ein einziges Haar, viel zu große Ärmel', 'jemmy'), ('Viel zu großer Panamahut', 'jemmy')],
  '† Der lange Davy reitet ein kleines Maultier; der dicke Jemmy trägt einen kahlen Pelz.', art=St)])
T[2] = dict(schritte=[leiste('Bellamadonna: Lege zu jedem Wort von Hobble-Frank, was er meint.',
  ['Belladonna, die Tollkirsche', 'In Morpheus’ Arme, also einschlafen', 'Grandezza, vornehme Haltung', 'Lapin, ein Kaninchen'],
  ['Eine schöne Dame†', 'Ein Sänger aus der Sage†'],
  '† Frank verdreht gelehrte Wörter. Hör auf den Klang.', labels=['»Bellamadonna«', '»In Orpheusens Arme werfen«', '»Grandifloria«', '»Lapäng«'])])
T[3] = dict(schritte=[abfolge('Wie der Krieg der Utahs entstand: Merke dir die Schritte.',
  ['Weiße Goldsucher brechen nachts in ein Utah-Lager ein, um Pferde zu rauben', 'Die Utahs wehren sich, viele von ihnen werden getötet', 'Die Weißen fliehen mit den Pferden',
   'Die Utahs schicken Gesandte und fordern Bestrafung und Ersatz', 'Man weist sie ab', 'Die Utahs graben das Kriegsbeil aus; die Navajos werden gegen sie gehetzt'], [3, 6],
  '† Erst der Raub, dann die Gesandten, dann der Krieg.')])
T[4] = dict(schritte=[brett('Pferde mit indianischer Dressur: Lege jede Karte auf ihre Tafel.',
  [('knox', 'Was Knox behauptet'), ('os', 'Was Old Shatterhand sieht')],
  [('»Wir sind Jäger«', 'knox'), ('»Die Pferde sind von Händlern gekauft«', 'knox'), ('Die Pferde haben indianische Dressur', 'os'),
   ('Sie meiden die Tiere der Jäger und halten sich zusammen', 'os'), ('Knox greift nach dem Messer, als man ihn durchschaut', 'os'),
   ('Die Pferde heben die Nüstern, wittern und rennen wiehernd zum Rand der Lichtung', 'os'), ('Sie wittern ihre früheren Herren', 'os'), ('Die Utahs sind ganz nah', 'os')],
  '† Knox redet, die Pferde verraten ihn.', art=St)])
T[4]['schritte'][0]['zuglimitPuffer'] = 1
T[5] = dict(schritte=[ue('Der große Wolf ist zornig. Antworte wie Old Shatterhand.', 'Der große Wolf', [
  ('»Ihr habt unsere Pferde geraubt!«', '»Nur zwei der Räuber sind hier. Ich habe sie niedergeschlagen, ihr könnt sie holen.«', ['»Wir sind Weiße, uns dürft ihr nichts tun.«', '»Kommt nur, wir schießen euch nieder!«'], '»Ich glaube dir nicht.«'),
  ('»Ich glaube dir nicht.«', '»Seht unsere Tiere an: ein Maultier und mein Rapphengst. Haben die Utahs je so ein Pferd besessen?«', ['»Unsere Pferde gehen euch nichts an.«', '»Wir sind Weiße, uns dürft ihr nichts tun.«'], '»Dir hat die Angst den Mut genommen, dich uns zu zeigen.«'),
  ('»Old Shatterhand kennt keine Furcht; dir aber hat die Angst den Mut genommen, dich uns zu zeigen.«', 'Er tritt offen auf die höchste Stelle des Felsens, damit alle ihn sehen.', ['Er bleibt in Deckung und droht.', 'Er schießt in die Luft.'], '(Mehrere Krieger erkennen ihn.)'),
  ('»Du bist mit den Mördern geritten.«', '»Das ist nicht wahr. Sende einen deiner Leute auf unserer Spur zurück: Die beiden kamen erst nach uns.«', ['»Glaubt es oder lasst es.«', '»Dann kämpfen wir eben.«'], '»Das ändert nichts. Du bist ein Weißer.«')],
  '† Beweise statt Drohungen: die Gefangenen, die Pferde, die Spur – und Mut.', stufen=('zornig†', 'misstrauisch†', 'nachdenklich†'))])
ziele = [(f'Einschuss {i}', 50, 30 + 4 * i, 3) for i in range(1, 11)]
T[6] = dict(sternzeit=45, schritte=[suchbild('Das Zaubergewehr: Finde alle zehn Einschüsse im Ahornbäumchen.', ziele,
  [('Ein Astloch', 58, 22, 4), ('Ein Stein am Bach', 30, 85, 6), ('Ein Blatt', 65, 40, 4)],
  '† Jede Kugel sitzt genau einen Daumen breit über der vorigen.', fehl='Das ist kein Einschuss.')])
T[7] = dict(schritte=[
 brett('Was ist vereinbart? Lege jede Karte auf ihre Tafel.',
  [('behalten', 'Was die Weißen behalten'), ('versprechen', 'Was sie versprechen'), ('nicht', 'Was nicht dazugehört')],
  [('Ihre Waffen', 'behalten'), ('Ihre Pferde', 'behalten'), ('Keine Fesseln', 'behalten'),
   ('Keine Gegenwehr', 'versprechen'), ('Mit den Utahs ins Dorf reiten', 'versprechen'), ('Die Versammlung der Alten entscheidet', 'versprechen'), ('Knox und Hilton – sie sind vom Versprechen ausgenommen', 'nicht')],
  '† Waffen und Pferde bleiben bei ihnen; sie versprechen, mitzureiten und nicht zu kämpfen.', art=St),
 abfolge('Das Calumet: Merke dir, wie Old Shatterhand die Pfeife raucht.',
  ['Die Friedenspfeife von der Schnur lösen', 'Tabak in den Kopf', 'Mit dem Punk anzünden', 'Den Rauch gegen Himmel, Erde und die vier Richtungen blasen', 'Das Versprechen sprechen und die Pfeife dem Häuptling reichen'], [5],
  '† Lösen, stopfen, anzünden, blasen, sprechen.'),
 wahl('Warum reicht Old Shatterhand die Pfeife weiter?', 'Damit auch der Häuptling sein Versprechen besiegelt – nur das gerauchte Calumet bindet ihn.',
  ['Aus Höflichkeit', 'Weil der Tabak ausging'], '† Niemals hat ein Häuptling den Schwur gebrochen, bei dem er das Calumet rauchte.')])
# Tippflächen nach dem echten Bild
tippflaechen(T[6],
  [(f'Einschuss {i + 1}', x, y, 2.4) for i, (x, y) in enumerate([(65.1, 38.6), (65.3, 42.1), (65.9, 45.2), (66.6, 48.8), (67.0, 52.5), (67.4, 56.1), (68.2, 59.7), (68.7, 63.2), (69.9, 66.6), (70.9, 69.8)])],
  [('ein Astloch', 69.9, 41.7, 1.8), ('ein Astloch', 70.5, 53.5, 1.8), ('ein Astloch', 72.5, 58.4, 1.8), ('ein Astloch', 56.5, 20.5, 3), ('ein Stein am Bach', (40, 74, 58, 82))])
_s = T[6]['schritte'][0]
_s.update(toleranz=4, gruppen=[dict(id='e', name='Einschüsse')])
for _z in _s['ziele']:
    _z['gruppe'] = 'e'
