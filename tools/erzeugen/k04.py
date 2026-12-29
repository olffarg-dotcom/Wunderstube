# Erzeugt levels/k04_l01..07.json aus drehbuch-kapitel-4.md + Spieldaten unten. Danach: node tools/bundle.mjs
# † = ohne Buchgrundlage (im Spiel ausgeblendet). Buchstellen: Bd. 1, Kap. 15–18 (Hartleben).
import json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from drehbuch import lies
from k04_daten import BILD, KURS6, KURS7
from bildpfade import loesungsbild
from kurshilfe import min_zuege
QUELLE = sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/buecher/nautilus/texte/drehbuch-kapitel-4.md'
if not os.path.exists(QUELLE): QUELLE = '/mnt/project-files/buecher/nautilus/texte/drehbuch-kapitel-4.md'
APP = os.path.join(HIER, '..', '..'); ZIEL = os.path.join(APP, 'levels')
D = lies(QUELLE)
BUCH = {1: 'Bd. 1, Kap. 15 (erster Teil)', 2: 'Bd. 1, Kap. 15 (zweiter Teil)', 3: 'Bd. 1, Kap. 16 (erster Teil)', 4: 'Bd. 1, Kap. 16 (zweiter Teil)',
        5: 'Bd. 1, Kap. 17 (erster Teil)', 6: 'Bd. 1, Kap. 17 (zweiter Teil)', 7: 'Bd. 1, Kap. 18'}
K = lambda text, fach: dict(text=text, fach=fach)
def leiste(aufgabe, glieder, stoer, tipp, schluss='Schluss'):
    plaetze = [dict(id=f'g{i}', label=f'{i}.') for i in range(1, len(glieder) + 1)]
    if schluss: plaetze[-1]['label'] = schluss
    karten = [dict(id=f'k{i}', platz=f'g{i}', text=t) for i, t in enumerate(glieder, 1)] + [dict(id=f's{i}', platz=None, text=t) for i, t in enumerate(stoer, 1)]
    return dict(mechanik='sortieren-c', aufgabe=aufgabe, plaetze=plaetze, karten=karten, minZuege=len(glieder), zuglimitPuffer=2, tipps=[tipp])
S = {}
S[1] = dict(schritte=[
 dict(mechanik='abfolge', aufgabe='Jeden Morgen spricht der Lieutenant denselben Satz. Merke ihn dir Silbe für Silbe wie Arronax.', wort='Wörter',
      bewegungen=['Nautron', 'respoc', 'lorni', 'virch'], runden=[2, 3, 4], anzeigeMs=1200, tipps=['† Der Satz lautet: Nautron respoc lorni virch.']),
 dict(mechanik='sortieren-c', aufgabe='Arronax’ Tagebuch: Lege jedes Ereignis auf seinen Tag.',
      plaetze=[dict(id=d, label=l) for d, l in [('d9', '9. Nov.'), ('d10', '10. Nov.'), ('d11', '11. Nov.'), ('d16', '16. Nov.'), ('d17', '17. Nov.')]],
      karten=[dict(id='a', platz='d9', text='Der Salon ist leer, Nemo erscheint nicht.'), dict(id='b', platz='d10', text='Arronax beginnt sein Tagebuch auf Seegraspapier.'),
              dict(id='c', platz='d11', text='Der Lieutenant spricht zum ersten Mal seinen Satz.'), dict(id='d', platz='d16', text='Ein Brief liegt auf Arronax’ Tisch.'),
              dict(id='e', platz='d17', text='Der Nautilus liegt still, Nemo wartet im Salon.')],
      minZuege=5, zuglimitPuffer=2, tipps=['† Der Brief kommt am Abend vor dem Ausflug, das Tagebuch beginnt am zweiten Tag.'])])
S[2] = dict(schritte=[
 dict(mechanik='sortieren-b', aufgabe='Wie löst Nemo diese Schwierigkeiten? Lege jede Antwort Nemos auf die Schwierigkeit, die sie beseitigt.',
      tafeln=[dict(id='pumpe', name='An die Pumpe gefesselt'), dict(id='luft', name='Die Luft verbraucht sich'),
              dict(id='druck', name='Der Druck auf dem Meeresgrund'), dict(id='licht', name='Dunkel in der Tiefe')],
      karten=[dict(text='Ein Behälter aus dickem Blech, mit Tragriemen wie ein Tornister auf dem Rücken', passt=[dict(tafel='pumpe', art='widerlegt')]),
              dict(text='Luft unter fünfzig Atmosphären, mit den Pumpen noch stärker gepresst: reicht neun bis zehn Stunden', passt=[dict(tafel='luft', art='widerlegt')]),
              dict(text='Der Kopf steckt in einer Hohlkugel aus Kupfer, darin enden die Röhren', passt=[dict(tafel='druck', art='widerlegt')]),
              dict(text='Rühmkorff-Apparat am Gürtel: eine Bunsen-Säule mit Sodium', passt=[dict(tafel='licht', art='widerlegt')]),
              dict(text='Eine gläserne Serpentine mit einem Rest Kohlensäure leuchtet weißlich', passt=[dict(tafel='licht', art='widerlegt')])],
      minZuege=5, zuglimitPuffer=2, tipps=['† Tornister: frei von der Pumpe. Stark gepresste Luft: reicht lange. Kupferkugel: gegen den Druck. Lampe und Serpentine: Licht.'])])
S[3] = dict(schritte=[leiste('Wie kommt man hinaus? Ordne die Schritte vom Anziehen bis zum Meeresgrund. Eine Karte gehört erst zum Rückweg.',
  ['Anzug aus Kautschuk mit Bleisohlen anziehen', 'Kopf in die Kugel, Helm auf das kupferne Halsband geschraubt', 'Der Apparat Rouquayrol arbeitet, Arronax atmet leicht',
   'In eine kleine Kammer geschoben, die Tür schließt sich, tiefes Dunkel', 'Zischen: Wasser strömt ein, Kälte steigt von den Füßen zur Brust',
   'Eine Tür in der Seitenwand öffnet sich: Meeresgrund unter den Füßen'],
  ['Pumpen leeren die Kammer, das Wasser sinkt'], '† Erst muss die Kammer voll Wasser sein, bevor sich die äußere Tür öffnen kann.', schluss='Draußen')])
S[4] = dict(schritte=[
 dict(mechanik='abfolge', aufgabe='Um zehn Uhr bricht sich das Licht wie in einem Prisma. Merke dir die Farben in ihrer Reihenfolge.', wort='Farben',
      bewegungen=['grüngelb', 'orange', 'violett', 'indigo', 'hellblau'], runden=[3, 4, 5], anzeigeMs=1100,
      tipps=['† grüngelb, orange, violett, indigo, hellblau.']),
 dict(mechanik='zahlenrad', ohneZeit=True, aufgabe='Der Boden senkt sich steil. Sie erreichen hundert Meter Tiefe.',
      frage='Je zehn Meter Wasser kommt eine Atmosphäre Druck hinzu. Wie viele Atmosphären drücken auf den Anzug?', vorText='100 m : 10 m =', nachText='Atmosphären',
      loesung=10, stellen=2, tipps=['Wie oft passen zehn Meter in hundert?'])])
S[5] = dict(sternzeit=40, schritte=[
 dict(mechanik='sortieren-a', aufgabe='Tier oder Pflanze? Arronax verwechselt sie selbst. Wische jede Karte ins richtige Reich – oder tippe das Fach an.', tempo=2,
      faecher=[dict(id='tier', name='Tierreich', symbol='🐚', richtung='links'), dict(id='pflanze', name='Pflanzenreich', symbol='🌿', richtung='rechts')],
      karten=[K(t, 'tier') for t in ['Korallen', 'Fongiten', 'Anemonen', 'Porpiten', 'Seesterne', 'Physalien', 'Medusen', 'Mückenfische']]
             + [K(t, 'pflanze') for t in ['Algen', 'Fucus', 'Bänder mit Farbsaum', 'Meergräser', 'Schlingpflanzen']],
      tipps=['† Alles, was Polyp, Stern, Qualle oder Fisch ist, gehört zum Tierreich – auch wenn es wie eine Blume aussieht.'])])
S[6] = dict(schritte=[
 dict(mechanik='kurs', aufgabe='Der Rückweg: Ziehe den Weg von der Granitwand bis zur Leuchte des Nautilus durch alle Wegpunkte. Spitze Blöcke und dichtes Seegras versperren den Weg.',
      **KURS6, zuglimitPuffer=5, rasterHinweis='† Karte vereinfacht; das Buch nennt nur die Abfolge der Wegstücke.',
      tipps=['† Vom steilen Weg aus geht es links an den Blöcken vorbei zur Sandebene, dann rechts herum um das Seegras.'])])
S[6]['schritte'][0]['minZuege'] = min_zuege(KURS6)
S[7] = dict(schritte=[
 leiste('Nemos Kreislauf des Meeres: Ordne, was mit dem Wassertropfen geschieht. Eine Karte widerspricht Nemo.',
  ['Ein Tropfen an der Oberfläche nimmt das Salz auf, das die Verdunstung zurücklässt.', 'Er wird schwer und sinkt in die Tiefe.',
   'Infusionstierchen verzehren seine Salze und bauen daraus Korallen.', 'Leichter geworden, steigt der Tropfen wieder auf.',
   'Doppelte Strömung, aufwärts und abwärts: stets Bewegung, stets Leben.'],
  ['Das Meer gefriert vom Grund her.'], '† Salz macht schwer, ohne Salz wird der Tropfen leicht. Gefrieren kann das Meer nach Nemo nur an der Oberfläche.'),
 dict(mechanik='kurs', aufgabe='Nach Südosten: Ziehe die Fahrt des Nautilus von der Insel Crespo durch die Wegpunkte bis zu den Marquesas. Ans Land will Nemo nicht.',
      **KURS7, zuglimitPuffer=4, rasterHinweis='† Seekarte vereinfacht (ein Feld etwa 8 Längen- und 4,5 Breitengrade).',
      tipps=['† Erst nach Südwesten zum Wendekreis, dann südlich an Hawaii vorbei, über den Äquator zu den Marquesas.'])])
S[7]['schritte'][1]['minZuege'] = min_zuege(KURS7)
WISSEN = {
 1: 'Arronax’ Tage (Kap. 15): Am 9. November erwacht er spät; der Salon ist leer, Nemo erscheint den ganzen Tag nicht. Am 10. November beginnt er sein Tagebuch auf Papier aus Seegras. Am 11. November steigt er zum ersten Mal morgens auf die Plattform; der Lieutenant spricht den Satz „Nautron respoc lorni virch“. Fünf Tage geht es so. Am 16. November findet er einen Brief auf seinem Tisch. Am 17. November liegt der Nautilus still, und Nemo erwartet ihn im Salon.',
 2: 'Nemos Antworten (Kap. 15): Der Apparat Rouquayrol-Denayrouze ist ein Behälter aus dickem Blech, mit Tragriemen wie ein Tornister auf dem Rücken – kein Schlauch zur Pumpe. Darin ist die Luft unter fünfzig Atmosphären gepresst; mit den Pumpen des Nautilus presst Nemo sie noch stärker, sodass sie neun bis zehn Stunden reicht. Wegen des großen Drucks auf dem Meeresgrund steckt der Kopf in einer Hohlkugel aus Kupfer, in der die Atemröhren enden. Licht gibt der Rühmkorff-Apparat am Gürtel: eine Bunsen-Säule mit Sodium; ihre Elektrizität bringt eine gläserne Serpentine mit einem Rest Kohlensäure zum weißlichen Leuchten.',
 3: 'So steigen sie aus (Kap. 16): Anzug aus Kautschuk mit Bleisohlen anziehen. Kopf in die Kugel; der Helm wird auf das kupferne Halsband geschraubt. Sofort arbeitet der Apparat Rouquayrol, und Arronax atmet leicht. Man schiebt sie in eine kleine Kammer; eine Tür schließt sich über ihnen, tiefes Dunkel. Ein Zischen: Wasser strömt ein, Kälte steigt von den Füßen zur Brust. Dann öffnet sich eine zweite Tür in der Seitenwand, und sie stehen auf dem Meeresgrund. (Erst beim Rückweg leeren Pumpen die Kammer.)',
 4: 'Um zehn Uhr bricht sich das Licht wie in einem Prisma (Kap. 16); die Ränder leuchten in den Farben grüngelb, orange, violett, indigo, hellblau. Am Abhang erreichen sie hundert Meter Tiefe. Nach dem Buch kommt je dreißig Fuß, also rund zehn Meter, eine Atmosphäre hinzu.',
 5: 'Tierreich und Pflanzenreich (Kap. 16–17): Zu den Pflanzentieren und Tieren gehören Korallen, die pilzförmigen Fongiten, Anemonen, Porpiten, Seesterne, die Physalien mit ihren blauen Fäden, die Medusen mit ihren Schirmen und die Mückenfische, die wie Kolibris von Zweig zu Zweig fliegen. Zum Pflanzenreich gehören die Algen, der riesige Fucus, die Bänder mit Farbsaum statt Blättern, Meergräser und Schlingpflanzen.',
 6: 'Der Rückweg (Kap. 17): Von der Granitwand mit ihren Grotten führt ein steiler Weg rasch nach oben. Dann folgt eine Sandebene, oft nur zwei Meter unter dem Wasserspiegel, danach Wiesen aus Seegras, auf denen man schwer vorankommt. Schließlich ist die Leuchte des Nautilus zu sehen. Der Waldboden ist mit spitzen Blöcken bedeckt.',
 7: 'Nemos Kreislauf (Kap. 18): Ein Wassertropfen an der Oberfläche verschlingt das Salz, das die Verdunstung zurücklässt, und wird schwer; er sinkt hinab. Dort verzehren Infusionstierchen die Meersalze und bauen Korallen und Madreporen. Ohne seine Salze wird der Tropfen leichter und steigt wieder zur Oberfläche: eine doppelte Strömung, stets Bewegung, stets Leben. Das Gefrieren kann nach Nemo nur an der Oberfläche vorgehen.\n\nDie Fahrt: von der Insel Crespo nach Südosten. 26. November über den Wendekreis des Krebses, 27. November die Sandwich-Inseln (Hawaii) in Sicht, 1. Dezember über den Äquator, 4. Dezember die Marquesas in Sicht (Nukahiva). Nemo will dem Land nicht näher kommen.'}
for nr, extra in S.items():
    d = D[nr]
    webp = os.path.join(APP, 'bilder', 'kap04', BILD[nr] + '.webp')
    bild = f'bilder/kap04/{BILD[nr]}.' + ('webp' if os.path.exists(webp) else 'svg')
    lv = dict(id=f'k04_l{nr:02d}', kapitel=4, kapitelTitel='Spaziergang unter Wasser', level=nr,
              titel=re.sub(r'\s*\(Kap\..*\)$', '', d['titel']), buch=BUCH[nr], bild=bild,
              szene=d['szene'], **{'sternzeit': None, **extra}, aufloesung=d['aufloesung'], belohnung=d['belohnung'], logbuch=d['logbuch'])
    if not lv['belohnung']['gegenstand']: del lv['belohnung']['gegenstand']
    lb = loesungsbild(4, nr)
    if lb: lv['bildLoesung'] = lb
    lv['schritte'][0]['notiz'] = WISSEN[nr]
    json.dump(lv, open(os.path.join(ZIEL, lv['id'] + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(lv['id'], lv['titel'], bild)
