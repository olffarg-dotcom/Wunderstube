import json, sys, re
import os
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from bildpfade import loesungsbild
from drehbuch import lies
D = lies('/mnt/project-files/buecher/nautilus/texte/drehbuch-kapitel-1.md')  # Pfad im Claude-Projekt
ZIEL = os.path.join(HIER, '..', '..', 'levels') + os.sep
BILD = {2:'k01_02_fuer-und-wider',4:'k01_04_ned-land-achterdeck',5:'k01_05_kap-hoorn',6:'k01_06_licht-auf-dem-meer',7:'k01_07_mit-vollem-dampf'}
BUCH = {2:'Bd. 1, Kap. 2',4:'Bd. 1, Kap. 4',5:'Bd. 1, Kap. 5 (erster Teil)',6:'Bd. 1, Kap. 5 Ende, Kap. 6 Nacht',7:'Bd. 1, Kap. 6'}
NED_FALSCH = 'Ned schüttelt den Kopf.†'
S = {}
S[2] = dict(schritte=[
 dict(mechanik='sortieren-b', aufgabe='Prüfe die Erklärungen wie Arronax: Lege jeden Befund auf eine Erklärung, gegen die (✗) oder für die (✓) er spricht. Oft passen mehrere.',
  tafeln=[dict(id='insel',name='Insel/Klippe oder Wrack'),dict(id='privat',name='Fahrzeug eines Privatmanns'),dict(id='staat',name='Kriegsmaschine eines Staates'),dict(id='ungeheuer',name='Ungeheuer')],
  # passt: jede sinnvolle Zuordnung zählt (Florian, 13.12.2026). ✗ = spricht dagegen, ✓ = spricht dafür.
  karten=[dict(text='Es wechselt viel zu schnell die Stelle',passt=[dict(tafel='insel',art='widerlegt'),dict(tafel='privat',art='stuetzt'),dict(tafel='staat',art='stuetzt'),dict(tafel='ungeheuer',art='stuetzt')]),
          dict(text='Der Bau eines solchen Fahrzeugs bliebe nicht geheim',passt=[dict(tafel='privat',art='widerlegt')]),
          dict(text='Die Regierungen bestreiten es, und die Staaten überwachen sich gegenseitig',passt=[dict(tafel='staat',art='widerlegt')]),
          dict(text='Ein Narwalzahn von 2,25 m im Pariser Museum',passt=[dict(tafel='ungeheuer',art='stuetzt')]),
          dict(text='Loch im Dampfschiff Scotia: ein hartes Werkzeug, das sich selbst wieder herauszog',passt=[dict(tafel='ungeheuer',art='stuetzt'),dict(tafel='privat',art='stuetzt'),dict(tafel='staat',art='stuetzt')])],
  zuglimitPuffer=3, tipps=['† Eine Insel oder ein Wrack kann sich nicht schnell bewegen. Ein Privatmann kann so etwas nicht heimlich bauen.']),
 dict(mechanik='wahl', keinTipp=True, aufgabe='Arronax steht vor einem Dilemma.',
  frage='Kennen wir alle Arten von Geschöpfen, die unseren Planeten bevölkern?',
  optionen=[dict(text='Nein – es ist eine unbekannte Art aus der Tiefe',folge='Wenn wir nicht alle kennen, dürfen wir neue Arten von Fischen oder Seesäugetieren annehmen. Sie bewohnen die Schichten, die keine Sonde erreicht, und kommen nur in langen Abständen durch irgendein Ereignis an die Oberfläche.'),
            dict(text='Ja – es muss eine bekannte Art sein',folge='Kennen wir alle Arten, muss man das Tier unter den bekannten Seegeschöpfen suchen. Dann neigt Arronax zu einem Riesen-Narwal.')])])
R4 = [dict(vorText='320 Fuß : 32 Fuß =',nachText='Atmosphären',loesung=10,stellen=2,frage='Eine Atmosphäre entspricht einer Wassersäule von 32 Fuß. Wie viele Atmosphären lasten in 320 Fuß Tiefe auf Ned?'),
      dict(vorText='17.568 kg × 10 =',nachText='kg',loesung=175680,stellen=6,frage='Neds Körper (ca. 17.000 cm²) trägt an der Oberfläche 17.568 kg. In 320 Fuß Tiefe ist der Druck zehnfach.'),
      dict(vorText='17.568 kg × 1.000 =',nachText='kg',loesung=17568000,stellen=8,frage='In 32.000 Fuß Tiefe ist der Druck tausendfach.')]
S[4] = dict(schritte=[dict(mechanik='ueberzeugen', aufgabe='Überzeuge Ned Land – so weit, wie es das Buch erlaubt. Antwortkarte antippen oder nach oben wischen.',
  gegenueber='Ned Land', anzeige='Neds Haltung', stufen=['ungläubig†','nachdenklich†','wankend'], reaktion=NED_FALSCH,
  runden=[
   dict(einwand='Kein Wal, den ich gejagt habe, hätte den Eisenplatten eines Dampfers etwas anhaben können.',
        karten=[dict(text='Man kennt doch Schiffe, die der Narwal mit seinem Zahn durch und durch gebohrt hat.',richtig=True),
                dict(text='† Sie haben eben noch nie einen großen genug gesehen.'),
                dict(text='† Eisenplatten rosten im Meerwasser schnell durch.')],
        antwort='Hölzerne, wohl möglich. Und dazu hab’ ich solche nie gesehen.'),
   dict(einwand='Ein Riesenpolyp vielleicht …?',
        karten=[dict(text='Noch weniger. Der Polyp (ein Krake†) ist ein Weichtier mit wenig festem Fleisch. Selbst fünfhundert Fuß lang wäre er für Schiffe wie die Scotia ungefährlich.',richtig=True),
                dict(text='† Ja, ein Polyp könnte das Schiff mit seinen Armen zerdrücken.'),
                dict(text='† Ein Polyp wäre zu langsam für so weite Reisen.')],
        antwort='Sie beharren also bei einem enormen Seesäugetier …?'),
   dict(einwand='Und weshalb dieser starke Organismus?',
        karten=[dict(text='Weil das Tier in der Tiefe einem ungeheuren Druck widerstehen muss. Einige Zahlen beweisen es.',richtig=True),
                dict(text='† Weil es im Kampf gegen andere Wale bestehen muss.'),
                dict(text='† Weil es so schnell schwimmt, dass es sonst zerfiele.')],
        rechnung=R4, antwort='Teufel!'),
   dict(einwand='Sie müssten wohl mit acht Zoll dickem Eisenblech beschlagen sein, wie die Panzerfregatten (gepanzerte Kriegsschiffe†).',
        karten=[dict(text='So ist’s. Und nun denken Sie, was eine solche Masse mit der Schnelligkeit eines Eilzugs an einem Schiffsrumpf anrichten kann.',richtig=True),
                dict(text='† Nein, einen Panzer bräuchte ein solches Tier nicht.'),
                dict(text='† Eisenblech würde es auf den Grund ziehen.')],
        antwort='Ja … wirklich … vielleicht.')],
  tipps=['† Arronax argumentiert wie ein Naturforscher: mit Belegen über Narwale, über Weichtiere und mit dem Wasserdruck. 1 Atmosphäre = 32 Fuß Wasser.'])])
S[5] = dict(schritte=[dict(mechanik='weichenkurs', aufgabe='Stelle die Weichen für Farraguts Kurs: Tippe ein Feld an, um es zu drehen. Der Kurs muss von 1 bis 6 durch alle Wegpunkte führen und die Sperrzonen meiden. Dann „Volle Fahrt!“.',
  breite=7, hoehe=11,
  wegpunkte=[dict(x=6,y=8,name='Falklands'),dict(x=5,y=10,name='Kap Hoorn'),dict(x=4,y=6,name='Wendekreis des Steinbocks, 105°'),
             dict(x=4,y=3,name='Äquator, 110°'),dict(x=4,y=1,name='Wendekreis des Krebses, 132°'),dict(x=0,y=1,name='Chinesische Meere')],
  sperren=[dict(x=5,y=9,kurz='Mg',name='Magellanstraße'),dict(x=3,y=5,kurz='Po',name='Pomotu-Inseln'),dict(x=3,y=4,kurz='Mq',name='Marquesas-Inseln'),dict(x=3,y=1,kurz='Sw',name='Sandwich-Inseln')],
  zuglimitPuffer=6, samen=11, rasterHinweis='† Lage der Felder vereinfacht (Raster ca. 30° × 9°)',
  tipps=['† Folge dem blauen Kurs vom Start: Wo er abbricht, muss das nächste Feld gedreht werden. Farragut fährt außen um Kap Hoorn, nicht durch die Magellanstraße.'])])
S[6] = dict(schritte=[dict(mechanik='abfolge', aufgabe='Wie bewegt sich das Licht? Merke dir die Abfolge.',
  bewegungen=['Nähert sich doppelt so schnell wie die Fregatte','Umkreist die Fregatte','Entfernt sich 2–3 Meilen, leuchtender Streifen','Schießt auf die Fregatte zu','Stoppt 20 Fuß vor dem Schiff','Erlischt','Erscheint auf der anderen Seite'],
  runden=[3,5,7], anzeigeMs=1400, tipps=['† Erst kommt das Licht näher und kreist, dann entfernt es sich und greift an.'])])
S[7] = dict(sternzeit=45, schritte=[dict(mechanik='weichen', aufgabe='Ordne das Wesen ein wie Arronax: Stelle jede Weiche, bevor die Karte sie erreicht.',
  karte='Das Ungeheuer', tempo=4,
  weichen=[dict(name='Abteilung',beleg='Ein fester Körper, um dem Druck der Tiefe zu widerstehen. Der Polyp (Krake†) „gehört nicht zu den Wirbeltieren“ und hat weiches Fleisch. (Kap. 4)',ausgaenge=[dict(text='Wirbeltiere',richtig=True),dict(text='Weichtiere')]),
           dict(name='Klasse',beleg='Zwei Luftlöcher stoßen Strahlen von Dampf und Wasser aus, vierzig Meter hoch: „die Art seines Atmens“. (Kap. 6)',ausgaenge=[dict(text='Säugetiere',richtig=True),dict(text='Fische†'),dict(text='Reptilien†')]),
           dict(name='Gruppe',beleg='Arronax zu Ned (Kap. 4): ein Seesäugetier „wie der Wallfisch, Pottfisch und Delphin“ – „aus allen vorhin angeführten Gründen“.',ausgaenge=[dict(text='fischförmige',richtig=True),dict(text='andere†')]),
           dict(name='Ordnung',beleg='Wie Wallfisch, Pottfisch und Delphin (Kap. 4) – „aus allen vorhin angeführten Gründen“.',ausgaenge=[dict(text='walartige',richtig=True),dict(text='andere†')]),
           dict(name='Familie',beleg='„Über die Familie konnte ich mich noch nicht aussprechen.“',ausgaenge=[dict(text='Wal'),dict(text='Pottwal'),dict(text='Delphin'),dict(text='? – noch offen',richtig=True)])],
  tipps=['† Atmen durch Luftlöcher verrät ein Säugetier. Bei der Familie legt sich Arronax im Buch nicht fest.'])])
for nr, extra in S.items():
    d = D[nr]
    lv = dict(id=f'k01_l{nr:02d}', kapitel=1, kapitelTitel='Das Seeungeheuer', level=nr,
              titel=re.sub(r'\s*\(Kap\..*\)$', '', d['titel']), buch=BUCH[nr], bild=f'bilder/kap01/{BILD[nr]}.webp',
              szene=d['szene'], **{'sternzeit': None, **extra}, aufloesung=d['aufloesung'], belohnung=d['belohnung'], logbuch=d['logbuch'])
    lb = loesungsbild(1, nr)
    if lb: lv['bildLoesung'] = lb
    if lv['belohnung'] and not lv['belohnung']['gegenstand']: del lv['belohnung']['gegenstand']
    json.dump(lv, open(ZIEL + lv['id'] + '.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(lv['id'], lv['titel'], lv['belohnung'])
